import { FONT } from '../constants';

interface StartScreenProps {
  onStart: () => void;
}

export default function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 20,
      background: 'rgba(255,255,255,0.55)',
      backdropFilter: 'blur(2px)',
      gap: 16,
      fontFamily: FONT,
    }}>
      <svg width="72" height="78" viewBox="0 0 56 60" fill="none" style={{ filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.15))' }}>
        <ellipse cx="36" cy="7" rx="9" ry="5.5" fill="#4CAF50" transform="rotate(-30 36 7)" />
        <rect x="26" y="1" width="3" height="9" rx="1.5" fill="#5D4037" />
        <path d="M6 24 C6 11 14 9 28 9 C42 9 50 11 50 24 C50 41 42 53 28 53 C14 53 6 41 6 24Z" fill="#E53935" />
        <ellipse cx="17" cy="22" rx="5" ry="6.5" fill="rgba(255,255,255,0.35)" transform="rotate(-20 17 22)" />
        <circle cx="18" cy="27" r="7.5" fill="white" />
        <circle cx="38" cy="27" r="7.5" fill="white" />
        <circle cx="18" cy="30" r="3.2" fill="#1a1a2e" />
        <circle cx="38" cy="30" r="3.2" fill="#1a1a2e" />
      </svg>

      <h1 style={{
        margin: 0,
        fontSize: 'clamp(24px, 5vw, 38px)',
        fontFamily: FONT,
        fontWeight: 800,
        color: '#C62828',
        textShadow: '0 2px 4px rgba(0,0,0,0.12)',
        letterSpacing: 1,
      }}>
        Apple Run!
      </h1>

      <p style={{
        margin: 0,
        fontSize: 'clamp(13px, 2.5vw, 16px)',
        fontFamily: FONT,
        color: '#455A64',
        textAlign: 'center',
        maxWidth: 280,
        lineHeight: 1.5,
      }}>
        Jump over the worms to survive!<br />
        <strong>Tap / Space / ↑</strong> to jump
      </p>

      <button
        onClick={onStart}
        style={{
          marginTop: 8,
          padding: '14px 40px',
          fontSize: 'clamp(15px, 3vw, 19px)',
          fontWeight: 700,
          fontFamily: FONT,
          background: 'linear-gradient(135deg, #E53935 0%, #FF7043 100%)',
          color: 'white',
          border: 'none',
          borderRadius: 50,
          cursor: 'pointer',
          boxShadow: '0 4px 16px rgba(229,57,53,0.4)',
          letterSpacing: 1,
          transition: 'transform 0.1s',
        }}
        onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.96)')}
        onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
        onTouchStart={e => (e.currentTarget.style.transform = 'scale(0.96)')}
        onTouchEnd={e => (e.currentTarget.style.transform = 'scale(1)')}
        aria-label="Start game"
      >
        🍎 Start Game
      </button>

      <p style={{ fontSize: 12, color: '#90A4AE', fontFamily: FONT, margin: 0 }}>
        Speed increases as you score!
      </p>
    </div>
  );
}
