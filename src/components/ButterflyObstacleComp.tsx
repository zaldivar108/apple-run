import ButterflyIcon from './ButterflyIcon';
import type { ButterflyObstacle } from '../types/game';

const DANGER_COLORS = { wing: '#FF5252', wingDark: '#B71C1C' };

interface Props {
  bf: ButterflyObstacle;
}

export default function ButterflyObstacleComp({ bf }: Props) {
  return (
    <div
      style={{
        position: 'absolute',
        left: bf.x,
        top: bf.y,
        width: bf.width,
        height: bf.height,
        zIndex: 5,
        pointerEvents: 'none',
        filter: 'drop-shadow(0 0 4px rgba(255,82,82,0.55))',
      }}
    >
      <ButterflyIcon
        colors={DANGER_COLORS}
        width={bf.width}
        height={bf.height}
        wingAnimDuration={0.35}
      />
    </div>
  );
}
