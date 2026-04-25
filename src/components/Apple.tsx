import { APPLE_X, APPLE_WIDTH, APPLE_HEIGHT } from '../hooks/useGameLoop';

interface AppleProps {
  y: number;
  isJumping: boolean;
  iconUrl?: string | null;
  playerScale?: number;
}

export default function Apple({ y, isJumping, iconUrl, playerScale = 1 }: AppleProps) {
  const jumpStretch = isJumping ? ' scaleX(1.22)' : '';
  return (
    <div
      style={{
        position: 'absolute',
        left: APPLE_X,
        top: y,
        width: APPLE_WIDTH,
        height: APPLE_HEIGHT,
        background: 'transparent',
        transform: `scale(${playerScale})${jumpStretch}`,
        transformOrigin: 'center bottom',
        transition: 'transform 0.08s ease-out',
      }}
      aria-label="Apple character"
    >
      {iconUrl ? (
        <img
          src={iconUrl}
          alt="character"
          style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block', background: 'transparent' }}
        />
      ) : (
        <svg width={APPLE_WIDTH} height={APPLE_HEIGHT} viewBox="0 0 56 60" fill="none">
          {/* Leaf */}
          <ellipse cx="36" cy="7" rx="9" ry="5.5" fill="#4CAF50" transform="rotate(-30 36 7)" />
          {/* Stem */}
          <rect x="26" y="1" width="3" height="9" rx="1.5" fill="#5D4037" />
          {/* Apple body */}
          <path d="M6 24 C6 11 14 9 28 9 C42 9 50 11 50 24 C50 41 42 53 28 53 C14 53 6 41 6 24Z" fill="#E53935" />
          {/* Shine */}
          <ellipse cx="17" cy="22" rx="5" ry="6.5" fill="rgba(255,255,255,0.35)" transform="rotate(-20 17 22)" />
          {/* Indent */}
          <path d="M24 10 C24 10 21 8 28 8 C35 8 32 10 32 10" fill="#C62828" />
          {/* Left eye */}
          <circle cx="18" cy="27" r="7.5" fill="white" />
          <circle cx="38" cy="27" r="7.5" fill="white" />
          {/* Pupils */}
          <circle cx="18" cy="29.5" r="3.2" fill="#1a1a2e" className={isJumping ? 'pupil-jump' : 'pupil-run'} />
          <circle cx="38" cy="29.5" r="3.2" fill="#1a1a2e" className={isJumping ? 'pupil-jump' : 'pupil-run'} />
          {/* Smile */}
          <path d="M20 38 Q28 45 36 38" stroke="#C62828" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          {/* Legs */}
          {!isJumping ? (
            <>
              <ellipse cx="19" cy="56" rx="5.5" ry="3.5" fill="#C62828" className="leg-left" />
              <ellipse cx="37" cy="56" rx="5.5" ry="3.5" fill="#C62828" className="leg-right" />
            </>
          ) : (
            <>
              <ellipse cx="14" cy="54" rx="5.5" ry="3.5" fill="#C62828" transform="rotate(-25 14 54)" />
              <ellipse cx="42" cy="54" rx="5.5" ry="3.5" fill="#C62828" transform="rotate(25 42 54)" />
            </>
          )}
        </svg>
      )}
    </div>
  );
}
