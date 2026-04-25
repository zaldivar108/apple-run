import type { Worm as WormType } from '../types/game';
import { WORM_WIDTH, WORM_HEIGHT } from '../hooks/useGameLoop';

interface WormProps {
  worm: WormType;
  groundY: number;
}

export default function Worm({ worm, groundY }: WormProps) {
  return (
    <div
      style={{
        position: 'absolute',
        left: worm.x,
        top: groundY,
        width: WORM_WIDTH,
        height: WORM_HEIGHT,
        willChange: 'transform',
      }}
    >
      <svg width={WORM_WIDTH} height={WORM_HEIGHT} viewBox="0 0 44 32" fill="none">
        {/* Body segments */}
        <circle cx="10" cy="20" r="10" fill="#E91E63" />
        <circle cx="22" cy="18" r="10" fill="#F06292" />
        <circle cx="34" cy="20" r="10" fill="#E91E63" />
        {/* Head */}
        <circle cx="38" cy="14" r="9" fill="#F48FB1" />
        {/* Eyes */}
        <circle cx="41" cy="11" r="2.2" fill="white" />
        <circle cx="41.8" cy="11" r="1.1" fill="#1a1a2e" />
        {/* Smile */}
        <path d="M35 16 Q38 19 41 16" stroke="#C2185B" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        {/* Antennae */}
        <line x1="37" y1="6" x2="34" y2="1" stroke="#F48FB1" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="34" cy="1" r="1.5" fill="#E91E63" />
        <line x1="41" y1="6" x2="44" y2="1" stroke="#F48FB1" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="44" cy="1" r="1.5" fill="#E91E63" />
      </svg>
    </div>
  );
}
