export interface ButterflyColors {
  wing: string;
  wingDark: string;
}

interface ButterflyIconProps {
  colors: ButterflyColors;
  width: number;
  height: number;
  wingAnimDuration?: number; // omit for no wing animation
}

export default function ButterflyIcon({ colors, width, height, wingAnimDuration }: ButterflyIconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 40 28"
      fill="none"
      style={{
        display: 'block',
        transformOrigin: 'center center',
        ...(wingAnimDuration != null
          ? { animation: `bfWing ${wingAnimDuration}s ease-in-out infinite` }
          : {}),
      }}
    >
      {/* Upper wings */}
      <ellipse cx="14" cy="11" rx="12" ry="9"  fill={colors.wing}     opacity="0.90" />
      <ellipse cx="26" cy="11" rx="12" ry="9"  fill={colors.wing}     opacity="0.90" />
      {/* Lower wings */}
      <ellipse cx="13" cy="22" rx="8"  ry="6"  fill={colors.wingDark} opacity="0.75" />
      <ellipse cx="27" cy="22" rx="8"  ry="6"  fill={colors.wingDark} opacity="0.75" />
      {/* Body */}
      <ellipse cx="20" cy="16" rx="2"  ry="8"  fill="#3E2723" />
      {/* Head */}
      <circle  cx="20" cy="7"  r="2.5"         fill="#3E2723" />
      {/* Antennae */}
      <line x1="20" y1="6" x2="14" y2="1" stroke="#3E2723" strokeWidth="1" strokeLinecap="round" />
      <circle cx="13.5" cy="1" r="1.5" fill={colors.wing} stroke="#3E2723" strokeWidth="0.5" />
      <line x1="20" y1="6" x2="26" y2="1" stroke="#3E2723" strokeWidth="1" strokeLinecap="round" />
      <circle cx="26.5" cy="1" r="1.5" fill={colors.wing} stroke="#3E2723" strokeWidth="0.5" />
      {/* Shimmer */}
      <ellipse cx="11" cy="9"  rx="4" ry="3" fill="white" opacity="0.22" transform="rotate(-20 11 9)" />
      <ellipse cx="29" cy="9"  rx="4" ry="3" fill="white" opacity="0.22" transform="rotate(20 29 9)" />
    </svg>
  );
}
