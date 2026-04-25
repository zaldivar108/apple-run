import { useRef, useCallback, useEffect } from 'react';
import type { RefObject } from 'react';
import type { GameData, GameConfig, Worm, ButterflyObstacle } from '../types/game';

export const APPLE_X = 80;
export const APPLE_WIDTH = 56;
export const APPLE_HEIGHT = 60;
export const WORM_WIDTH = 44;
export const WORM_HEIGHT = 32;
export const BF_OBS_WIDTH = 50;
export const BF_OBS_HEIGHT = 34;

const SPAWN_INTERVAL_MIN = 900;
const SPAWN_INTERVAL_MAX = 2400;
const BF_SPAWN_MIN = 3000;
const BF_SPAWN_MAX = 6500;
const BF_SCORE_THRESHOLD = 150; // butterflies appear after this score

function groundY(gameAreaHeight: number, playerGroundOffset: number): number {
  return gameAreaHeight - APPLE_HEIGHT - 40 - playerGroundOffset;
}

function rectsOverlap(
  ax: number, ay: number, aw: number, ah: number,
  bx: number, by: number, bw: number, bh: number,
  margin = 8
): boolean {
  return (
    ax + margin < bx + bw - margin &&
    ax + aw - margin > bx + margin &&
    ay + margin < by + bh - margin &&
    ay + ah - margin > by + margin
  );
}

export function useGameLoop(
  gameAreaWidth: number,
  gameAreaHeight: number,
  configRef: RefObject<GameConfig>,
  onUpdate: (data: GameData) => void
) {
  const stateRef = useRef<GameData>({
    state: 'idle',
    score: 0,
    worms: [],
    bfObstacles: [],
    apple: { y: groundY(gameAreaHeight, 0), vy: 0, isJumping: false },
    speed: 0,
  });

  const rafRef      = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const lastWormSpawnRef = useRef<number>(0);
  const nextWormDelayRef = useRef<number>(SPAWN_INTERVAL_MIN);
  const lastBfSpawnRef   = useRef<number>(0);
  const nextBfDelayRef   = useRef<number>(BF_SPAWN_MIN);
  const wormIdRef   = useRef<number>(0);
  const bfIdRef     = useRef<number>(0);

  const onUpdateRef = useRef(onUpdate);
  useEffect(() => { onUpdateRef.current = onUpdate; });

  const tickRef = useRef<(ts: number) => void>(() => {});

  tickRef.current = (timestamp: number) => {
    if (!lastTimeRef.current) lastTimeRef.current = timestamp;
    const delta = Math.min(timestamp - lastTimeRef.current, 50);
    lastTimeRef.current = timestamp;

    const s = stateRef.current;
    if (s.state !== 'playing') return;

    const cfg = configRef.current!;
    const gY  = groundY(gameAreaHeight, cfg.playerGroundOffset);
    const ps  = cfg.playerScale;

    // Score & speed
    s.score += delta * 0.05;
    s.speed  = cfg.baseSpeed + Math.floor(s.score / 200) * cfg.speedScaling;

    // Apple physics
    s.apple.vy += s.apple.vy < 0 ? cfg.gravityUp : cfg.gravityDown;
    s.apple.y  += s.apple.vy;
    if (s.apple.y >= gY) {
      s.apple.y        = gY;
      s.apple.vy       = 0;
      s.apple.isJumping = false;
    }

    // Spawn worms (skip if a butterfly was just spawned within 1200ms)
    if (timestamp - lastWormSpawnRef.current >= nextWormDelayRef.current &&
        timestamp - lastBfSpawnRef.current > 1200) {
      const worm: Worm = { id: wormIdRef.current++, x: gameAreaWidth + 20, width: WORM_WIDTH, height: WORM_HEIGHT };
      s.worms.push(worm);
      lastWormSpawnRef.current = timestamp;
      nextWormDelayRef.current = SPAWN_INTERVAL_MIN + Math.random() * (SPAWN_INTERVAL_MAX - SPAWN_INTERVAL_MIN);
    }

    // Spawn butterfly obstacles (after score threshold)
    // Avoid spawning within 1200ms of a worm to prevent unavoidable stacked obstacles
    const bfClear = timestamp - lastWormSpawnRef.current > 1200 && timestamp - lastBfSpawnRef.current >= nextBfDelayRef.current;
    if (s.score >= BF_SCORE_THRESHOLD && bfClear) {
      const bf: ButterflyObstacle = {
        id: bfIdRef.current++,
        x: gameAreaWidth + 20,
        y: 60 + Math.random() * 100, // 60–160 px from top, well above ground/worm zone
        width: BF_OBS_WIDTH,
        height: BF_OBS_HEIGHT,
      };
      s.bfObstacles.push(bf);
      lastBfSpawnRef.current = timestamp;
      nextBfDelayRef.current = BF_SPAWN_MIN + Math.random() * (BF_SPAWN_MAX - BF_SPAWN_MIN);
    }


    // Move & cull
    s.worms       = s.worms      .map(w  => ({ ...w,  x: w.x  - s.speed })).filter(w  => w.x  + w.width  > -20);
    s.bfObstacles = s.bfObstacles.map(bf => ({ ...bf, x: bf.x - s.speed })).filter(bf => bf.x + bf.width > -20);

    // Scaled hitbox (anchored center-bottom)
    const hitX = APPLE_X + APPLE_WIDTH  * (1 - ps) / 2;
    const hitY = s.apple.y + APPLE_HEIGHT * (1 - ps);
    const hitW = APPLE_WIDTH  * ps;
    const hitH = APPLE_HEIGHT * ps;

    const wormFloorY = gameAreaHeight - WORM_HEIGHT - 40;

    const died =
      s.worms.some(w  => rectsOverlap(hitX, hitY, hitW, hitH, w.x,  wormFloorY, w.width,  w.height)) ||
      s.bfObstacles.some(bf => rectsOverlap(hitX, hitY, hitW, hitH, bf.x, bf.y, bf.width, bf.height));

    if (died) {
      s.state = 'gameover';
      onUpdateRef.current({ ...s, worms: [...s.worms], bfObstacles: [...s.bfObstacles], apple: { ...s.apple } });
      return;
    }

    onUpdateRef.current({ ...s, worms: [...s.worms], bfObstacles: [...s.bfObstacles], apple: { ...s.apple } });
    rafRef.current = requestAnimationFrame(ts => tickRef.current(ts));
  };

  const jump = useCallback(() => {
    const s = stateRef.current;
    if (s.state !== 'playing' || s.apple.isJumping) return;
    s.apple.vy        = -(configRef.current!.jumpForce);
    s.apple.isJumping = true;
  }, [configRef]);

  const start = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    const cfg = configRef.current!;
    stateRef.current = {
      state: 'playing',
      score: 0,
      worms: [],
      bfObstacles: [],
      apple: { y: groundY(gameAreaHeight, cfg.playerGroundOffset), vy: 0, isJumping: false },
      speed: cfg.baseSpeed,
    };
    lastTimeRef.current    = 0;
    lastWormSpawnRef.current = 0;
    lastBfSpawnRef.current   = 0;
    nextWormDelayRef.current = SPAWN_INTERVAL_MIN + Math.random() * (SPAWN_INTERVAL_MAX - SPAWN_INTERVAL_MIN);
    nextBfDelayRef.current   = BF_SPAWN_MIN + Math.random() * (BF_SPAWN_MAX - BF_SPAWN_MIN);
    onUpdateRef.current({ ...stateRef.current });
    rafRef.current = requestAnimationFrame(ts => tickRef.current(ts));
  }, [gameAreaHeight, configRef]);

  useEffect(() => { return () => cancelAnimationFrame(rafRef.current); }, []);

  return { jump, start, stateRef };
}
