interface GroundProps {
  gameWidth: number;
  gameHeight: number;
  offset: number;
}

const TILE = 40;

export default function Ground({ gameWidth, gameHeight, offset }: GroundProps) {
  const groundTop = gameHeight - 40;
  const tileCount = Math.ceil(gameWidth / TILE) + 2;
  const shift = (-(offset % TILE) + TILE) % TILE;

  return (
    <>
      {/* Sky gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, #87CEEB 0%, #E0F4FF 60%, #C8F0A8 100%)',
          zIndex: 0,
        }}
      />
      {/* Clouds */}
      <div style={{ position: 'absolute', top: 30, left: (200 - offset * 0.15) % (gameWidth + 200) - 100, zIndex: 1, opacity: 0.85 }}>
        <svg width="120" height="50" viewBox="0 0 120 50"><ellipse cx="60" cy="35" rx="55" ry="22" fill="white" /><ellipse cx="40" cy="28" rx="30" ry="22" fill="white" /><ellipse cx="80" cy="25" rx="28" ry="20" fill="white" /></svg>
      </div>
      <div style={{ position: 'absolute', top: 55, left: (500 - offset * 0.1) % (gameWidth + 200) - 100, zIndex: 1, opacity: 0.7 }}>
        <svg width="90" height="38" viewBox="0 0 90 38"><ellipse cx="45" cy="26" rx="40" ry="16" fill="white" /><ellipse cx="28" cy="20" rx="22" ry="16" fill="white" /><ellipse cx="62" cy="18" rx="20" ry="14" fill="white" /></svg>
      </div>

      {/* Ground surface */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: groundTop,
          width: gameWidth,
          height: 40,
          background: 'linear-gradient(180deg, #66BB6A 0%, #388E3C 40%, #2E7D32 100%)',
          zIndex: 2,
          overflow: 'hidden',
        }}
      >
        {/* Scrolling ground dashes */}
        <div style={{ position: 'relative', height: '100%' }}>
          {Array.from({ length: tileCount }).map((_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: i * TILE + shift,
                top: 4,
                width: 24,
                height: 4,
                borderRadius: 2,
                background: 'rgba(255,255,255,0.2)',
              }}
            />
          ))}
        </div>
      </div>
    </>
  );
}
