import { useState, useEffect, useRef, useCallback } from 'react';
import type { GameData, GameConfig } from '../types/game';
import { DEFAULT_CONFIG } from '../types/game';
import { useGameLoop, WORM_HEIGHT } from '../hooks/useGameLoop';
import { FONT } from '../constants';
import {
  resumeAudio, playJump, playLand, playGameOver, playMilestone,
  startMusic, stopMusic, setMuted, getMuted,
} from '../audio/sounds';
import Apple from './Apple';
import Worm from './Worm';
import Ground from './Ground';
import HUD from './HUD';
import StartScreen from './StartScreen';
import GameOverScreen from './GameOverScreen';
import OptionsMenu from './OptionsMenu';
import Butterflies from './Butterflies';
import ButterflyObstacleComp from './ButterflyObstacleComp';

const GAME_WIDTH  = 700;
const GAME_HEIGHT = 300;

const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

export default function Game() {
  const [renderData, setRenderData] = useState<GameData>({
    state: 'idle',
    score: 0,
    worms: [],
    bfObstacles: [],
    apple: { y: GAME_HEIGHT - 60 - 40, vy: 0, isJumping: false },
    speed: DEFAULT_CONFIG.baseSpeed,
  });
  const [highScore,   setHighScore]   = useState(0);
  const [showOptions, setShowOptions] = useState(false);
  const [config,      setConfig]      = useState<GameConfig>({ ...DEFAULT_CONFIG });
  const [iconUrl,     setIconUrl]     = useState<string | null>(null);
  const [gameTitle,   setGameTitle]   = useState('Apple Run');
  const [muted,       setMutedState]  = useState(getMuted);
  const [canRestart,  setCanRestart]  = useState(true);
  const [countdown,   setCountdown]   = useState(0);
  const [scale,       setScale]       = useState(1);

  const configRef       = useRef<GameConfig>(config);
  const countdownTimer  = useRef<ReturnType<typeof setInterval> | null>(null);
  const gameContainerRef = useRef<HTMLDivElement>(null);

  // Compute scale from the actual available container size via ResizeObserver
  useEffect(() => {
    const el = gameContainerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) {
        setScale(Math.min(width / GAME_WIDTH, height / GAME_HEIGHT));
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const handleConfigChange = useCallback((cfg: GameConfig) => {
    setConfig(cfg);
    configRef.current = cfg;
  }, []);

  const toggleMute = useCallback(() => {
    const next = !getMuted();
    setMuted(next);
    setMutedState(next);
  }, []);

  const groundOffsetRef = useRef(0);
  const [groundOffset, setGroundOffset] = useState(0);

  const prevJumpingRef = useRef(false);
  const prevStateRef   = useRef(renderData.state);
  const prevScoreRef   = useRef(0);

  const handleUpdate = useCallback((data: GameData) => {
    setRenderData(data);

    if (data.state === 'playing') {
      groundOffsetRef.current += data.speed;
      setGroundOffset(groundOffsetRef.current);
    }
    if (data.state === 'gameover') {
      setHighScore(prev => Math.max(prev, Math.floor(data.score)));
      setCanRestart(false);
      let c = 2;
      setCountdown(c);
      if (countdownTimer.current) clearInterval(countdownTimer.current);
      countdownTimer.current = setInterval(() => {
        c--;
        setCountdown(c);
        if (c <= 0) {
          clearInterval(countdownTimer.current!);
          countdownTimer.current = null;
          setCanRestart(true);
        }
      }, 1000);
    }
  }, []);

  useEffect(() => {
    const isJumping = renderData.apple.isJumping;
    if (isJumping  && !prevJumpingRef.current) playJump();
    if (!isJumping &&  prevJumpingRef.current) playLand();
    prevJumpingRef.current = isJumping;
  }, [renderData.apple.isJumping]);

  useEffect(() => {
    const prev = prevStateRef.current;
    const cur  = renderData.state;
    if (cur === 'playing' && prev !== 'playing') startMusic();
    if (cur === 'gameover' && prev === 'playing') { stopMusic(); playGameOver(); }
    prevStateRef.current = cur;
  }, [renderData.state]);

  useEffect(() => {
    const prev500 = Math.floor(prevScoreRef.current / 500);
    const cur500  = Math.floor(renderData.score / 500);
    if (cur500 > prev500 && renderData.score > 0) playMilestone();
    prevScoreRef.current = renderData.score;
  }, [renderData.score]);

  useEffect(() => {
    return () => { if (countdownTimer.current) clearInterval(countdownTimer.current); };
  }, []);

  const { jump, start, stateRef } = useGameLoop(GAME_WIDTH, GAME_HEIGHT, configRef, handleUpdate);

  const handleStart = useCallback(() => {
    resumeAudio();
    groundOffsetRef.current = 0;
    setGroundOffset(0);
    setShowOptions(false);
    start();
  }, [start]);

  const handleOpenOptions  = useCallback(() => setShowOptions(true),  []);
  const handleCloseOptions = useCallback(() => setShowOptions(false), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        if (showOptions) return;
        const state = stateRef.current.state;
        if (state === 'idle' || (state === 'gameover' && canRestart)) handleStart();
        else jump();
      }
      if (e.code === 'Escape') handleCloseOptions();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [jump, handleStart, handleCloseOptions, stateRef, showOptions, canRestart]);

  // Unified pointer/touch handler — starts, restarts, or jumps
  const handleInteract = useCallback(() => {
    resumeAudio();
    if (showOptions) return;
    const state = stateRef.current.state;
    if (state === 'idle' || (state === 'gameover' && canRestart)) {
      handleStart();
    } else if (state === 'playing') {
      jump();
    }
  }, [jump, handleStart, stateRef, showOptions, canRestart]);

  const wormFloorY = GAME_HEIGHT - WORM_HEIGHT - 40;

  return (
    <div
      className="game-shell"
      style={{
        display: 'flex', flexDirection: 'column',
        height: '100dvh',
        background: 'linear-gradient(135deg, #e0f7fa 0%, #f3f4f6 100%)',
        gap: 8,
        overflow: 'hidden',
      }}
    >
      {/* Title row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
        <h1 style={{
          margin: 0,
          fontSize: 'clamp(22px, 5vw, 52px)',
          fontFamily: FONT, fontWeight: 800,
          color: '#C62828', letterSpacing: 1,
          textShadow: '0 2px 6px rgba(0,0,0,0.10)',
          flex: 1, lineHeight: 1.1,
        }}>
          🍎 {gameTitle}
        </h1>
        <button
          onClick={toggleMute}
          title={muted ? 'Unmute' : 'Mute'}
          style={{
            background: 'rgba(255,255,255,0.7)', border: '1.5px solid #CFD8DC',
            borderRadius: '50%', width: 42, height: 42, fontSize: 18,
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 2px 6px rgba(0,0,0,0.10)', flexShrink: 0,
            touchAction: 'manipulation',
          }}
          aria-label={muted ? 'Unmute' : 'Mute'}
        >
          {muted ? '🔇' : '🔊'}
        </button>
      </div>

      {/* Game container — takes all remaining vertical space */}
      <div
        ref={gameContainerRef}
        style={{
          flex: 1,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          minHeight: 0, overflow: 'hidden',
        }}
      >
        <div style={{ width: GAME_WIDTH * scale, height: GAME_HEIGHT * scale, flexShrink: 0 }}>
          <div
            onClick={handleInteract}
            onTouchStart={e => { e.preventDefault(); handleInteract(); }}
            style={{
              position: 'relative',
              width: GAME_WIDTH, height: GAME_HEIGHT,
              transform: `scale(${scale})`, transformOrigin: 'top left',
              borderRadius: 18, overflow: 'hidden',
              boxShadow: '0 8px 40px rgba(0,0,0,0.18)',
              cursor: renderData.state === 'playing' && !showOptions ? 'pointer' : 'default',
              userSelect: 'none', touchAction: 'none',
            }}
            role="application"
            aria-label="Apple Run game"
          >
            <Ground gameWidth={GAME_WIDTH} gameHeight={GAME_HEIGHT} offset={groundOffset} />
            <Butterflies />
            <Apple
              y={renderData.apple.y}
              isJumping={renderData.apple.isJumping}
              iconUrl={iconUrl}
              playerScale={config.playerScale}
            />
            {renderData.worms.map(worm => (
              <Worm key={worm.id} worm={worm} groundY={wormFloorY} />
            ))}
            {renderData.bfObstacles.map(bf => (
              <ButterflyObstacleComp key={bf.id} bf={bf} />
            ))}
            <HUD score={renderData.score} highScore={highScore} />

            {renderData.state === 'idle' && <StartScreen onStart={handleStart} />}
            {renderData.state === 'gameover' && (
              <GameOverScreen
                score={renderData.score}
                highScore={highScore}
                onRestart={handleStart}
                onOptions={handleOpenOptions}
                canRestart={canRestart}
                countdown={countdown}
              />
            )}
          </div>
        </div>
      </div>

      {renderData.state === 'playing' && (
        <p style={{ margin: 0, flexShrink: 0, textAlign: 'center', fontSize: 13, color: '#78909C', fontFamily: FONT }}>
          {isTouchDevice ? 'Tap to jump' : 'Tap or press Space / ↑ to jump'}
        </p>
      )}

      {showOptions && (
        <OptionsMenu
          config={config}
          onChange={handleConfigChange}
          onClose={handleCloseOptions}
          iconUrl={iconUrl}
          onIconChange={setIconUrl}
          gameTitle={gameTitle}
          onTitleChange={setGameTitle}
        />
      )}
    </div>
  );
}
