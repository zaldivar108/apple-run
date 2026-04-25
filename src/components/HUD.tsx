import { FONT } from '../constants';

interface HUDProps {
  score: number;
  highScore: number;
}

export default function HUD({ score, highScore }: HUDProps) {
  return (
    <div style={{
      position: 'absolute',
      top: 14,
      right: 18,
      zIndex: 10,
      display: 'flex',
      gap: 18,
      fontFamily: FONT,
      fontWeight: 700,
      fontSize: 18,
      letterSpacing: 1,
      userSelect: 'none',
    }}>
      {highScore > 0 && (
        <span style={{ color: '#78909C' }}>
          HI {Math.floor(highScore).toString().padStart(5, '0')}
        </span>
      )}
      <span style={{ color: '#37474F' }}>
        {Math.floor(score).toString().padStart(5, '0')}
      </span>
    </div>
  );
}
