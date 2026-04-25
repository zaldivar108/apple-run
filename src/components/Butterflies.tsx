import ButterflyIcon from './ButterflyIcon';
import type { ButterflyColors } from './ButterflyIcon';

interface ButterflyDef {
  id: number;
  y: number;
  scale: number;
  colors: ButterflyColors;
  driftDuration: number;
  driftDelay: number;
  floatDuration: number;
  floatDelay: number;
  wingDuration: number;
}

const PALETTES: ButterflyColors[] = [
  { wing: '#F48FB1', wingDark: '#C2185B' },
  { wing: '#90CAF9', wingDark: '#1565C0' },
  { wing: '#FFF176', wingDark: '#F9A825' },
  { wing: '#CE93D8', wingDark: '#6A1B9A' },
  { wing: '#FFCC80', wingDark: '#E65100' },
  { wing: '#A5D6A7', wingDark: '#2E7D32' },
  { wing: '#80DEEA', wingDark: '#006064' },
];

function seeded(seed: number): number {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

const BUTTERFLIES: ButterflyDef[] = Array.from({ length: 7 }, (_, i) => {
  const r = (o: number) => seeded(i * 17 + o);
  return {
    id: i,
    y: 12 + Math.floor(r(0) * 115),
    scale: 0.55 + r(1) * 0.55,
    colors: PALETTES[i % PALETTES.length],
    driftDuration: 9 + r(2) * 14,
    driftDelay: -(r(3) * 23),
    floatDuration: 1.4 + r(4) * 1.8,
    floatDelay: -(r(5) * 3),
    wingDuration: 0.22 + r(6) * 0.28,
  };
});

export default function Butterflies() {
  return (
    <>
      {BUTTERFLIES.map(b => (
        <div
          key={b.id}
          style={{
            position: 'absolute',
            left: 0,
            top: b.y,
            zIndex: 3,
            pointerEvents: 'none',
            animation: `bfDrift ${b.driftDuration}s linear ${b.driftDelay}s infinite`,
          }}
        >
          <div style={{ animation: `bfFloat ${b.floatDuration}s ease-in-out ${b.floatDelay}s infinite` }}>
            <ButterflyIcon
              colors={b.colors}
              width={40 * b.scale}
              height={28 * b.scale}
              wingAnimDuration={b.wingDuration}
            />
          </div>
        </div>
      ))}
    </>
  );
}
