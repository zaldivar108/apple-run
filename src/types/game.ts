export type GameState = 'idle' | 'playing' | 'gameover';

export interface Worm {
  id: number;
  x: number;
  width: number;
  height: number;
}

export interface ButterflyObstacle {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface AppleState {
  y: number;
  vy: number;
  isJumping: boolean;
}

export interface GameData {
  state: GameState;
  score: number;
  worms: Worm[];
  bfObstacles: ButterflyObstacle[];
  apple: AppleState;
  speed: number;
}

export interface GameConfig {
  jumpForce: number;
  gravityUp: number;
  gravityDown: number;
  baseSpeed: number;
  speedScaling: number;
  playerGroundOffset: number;
  playerScale: number;
}

export const DEFAULT_CONFIG: GameConfig = {
  jumpForce: 13.8,
  gravityUp: 0.6,
  gravityDown: 0.096,
  baseSpeed: 2.5,
  speedScaling: 0.8,
  playerGroundOffset: 0,
  playerScale: 1,
};
