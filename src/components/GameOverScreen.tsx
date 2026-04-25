import { FONT } from '../constants';

interface GameOverScreenProps {
  score: number;
  highScore: number;
  onRestart: () => void;
  onOptions: () => void;
  canRestart: boolean;
  countdown: number;
}

export default function GameOverScreen({ score, highScore, onRestart, onOptions, canRestart, countdown }: GameOverScreenProps) {
  const isNewHigh = Math.floor(score) >= Math.floor(highScore) && score > 0;

  return (
    <div style={{
      position: 'absolute', inset: 0,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      zIndex: 20, background: 'rgba(255,255,255,0.6)', backdropFilter: 'blur(3px)',
      gap: 14, fontFamily: FONT,
    }}>
      <div style={{ fontSize: 52, lineHeight: 1 }}>💥</div>

      <h2 style={{ margin: 0, fontSize: 'clamp(22px, 5vw, 34px)', fontFamily: FONT, fontWeight: 800, color: '#C62828', letterSpacing: 1 }}>
        Game Over!
      </h2>

      {isNewHigh && (
        <p style={{ margin: 0, fontSize: 14, fontWeight: 700, fontFamily: FONT, color: '#F57F17', background: '#FFF9C4', padding: '4px 16px', borderRadius: 20, letterSpacing: 0.5 }}>
          🏆 New High Score!
        </p>
      )}

      <div style={{ display: 'flex', gap: 32, fontFamily: FONT, fontWeight: 700 }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 13, color: '#78909C', letterSpacing: 1 }}>SCORE</div>
          <div style={{ fontSize: 28, color: '#37474F' }}>{Math.floor(score).toString().padStart(5, '0')}</div>
        </div>
        {highScore > 0 && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 13, color: '#78909C', letterSpacing: 1 }}>BEST</div>
            <div style={{ fontSize: 28, color: '#37474F' }}>{Math.floor(highScore).toString().padStart(5, '0')}</div>
          </div>
        )}
      </div>

      <button
        onClick={canRestart ? onRestart : undefined}
        disabled={!canRestart}
        style={{
          marginTop: 4, padding: '14px 44px',
          fontSize: 'clamp(15px, 3vw, 19px)', fontWeight: 700, fontFamily: FONT,
          background: canRestart
            ? 'linear-gradient(135deg, #E53935 0%, #FF7043 100%)'
            : '#BDBDBD',
          color: 'white', border: 'none', borderRadius: 50,
          cursor: canRestart ? 'pointer' : 'default',
          boxShadow: canRestart ? '0 4px 16px rgba(229,57,53,0.35)' : 'none',
          letterSpacing: 1, transition: 'background 0.3s, box-shadow 0.3s',
        }}
        onMouseDown={e => canRestart && (e.currentTarget.style.transform = 'scale(0.96)')}
        onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
        aria-label="Restart game"
      >
        {canRestart ? '🔄 Play Again' : `⏳ Wait ${countdown}s…`}
      </button>

      <button
        onClick={onOptions}
        style={{
          position: 'absolute', top: 10, right: 12,
          padding: '7px 16px', fontSize: 13, fontWeight: 700, fontFamily: FONT,
          background: 'rgba(255,255,255,0.88)', color: '#546E7A',
          border: '1.5px solid #CFD8DC', borderRadius: 50, cursor: 'pointer',
          letterSpacing: 0.5, transition: 'transform 0.1s',
          boxShadow: '0 2px 8px rgba(0,0,0,0.10)', backdropFilter: 'blur(4px)',
        }}
        onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.96)')}
        onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
        aria-label="Open options"
      >
        ⚙️ Options
      </button>
    </div>
  );
}
