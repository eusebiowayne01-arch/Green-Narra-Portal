import React from "react";
import Svg, { Rect, G } from "react-native-svg";
import { useColors } from "@/hooks/useColors";

interface QRPlaceholderProps {
  size?: number;
  seed?: string;
}

/**
 * Pure-SVG QR-code-looking placeholder. Deterministic from a seed string so
 * each booking renders a stable pattern. Not a real QR — just a beautiful
 * placeholder that reads as one at a glance.
 */
export function QRPlaceholder({ size = 220, seed = "green-narra" }: QRPlaceholderProps) {
  const colors = useColors();
  const grid = 21;
  const margin = 4;
  const inner = size - margin * 2;
  const cell = inner / grid;

  // Deterministic PRNG from seed
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  const rng = () => {
    h = (h * 1664525 + 1013904223) >>> 0;
    return h / 0xffffffff;
  };

  const isFinder = (x: number, y: number) => {
    const inTL = x < 7 && y < 7;
    const inTR = x >= grid - 7 && y < 7;
    const inBL = x < 7 && y >= grid - 7;
    return inTL || inTR || inBL;
  };

  const dots: { x: number; y: number }[] = [];
  for (let y = 0; y < grid; y++) {
    for (let x = 0; x < grid; x++) {
      if (isFinder(x, y)) continue;
      if (rng() > 0.52) dots.push({ x, y });
    }
  }

  const Finder = ({ x, y }: { x: number; y: number }) => (
    <G x={margin + x * cell} y={margin + y * cell}>
      <Rect width={cell * 7} height={cell * 7} rx={cell * 1.4} fill={colors.foreground} />
      <Rect
        x={cell}
        y={cell}
        width={cell * 5}
        height={cell * 5}
        rx={cell}
        fill={colors.card}
      />
      <Rect
        x={cell * 2}
        y={cell * 2}
        width={cell * 3}
        height={cell * 3}
        rx={cell * 0.6}
        fill={colors.foreground}
      />
    </G>
  );

  return (
    <Svg width={size} height={size}>
      <Rect width={size} height={size} rx={size * 0.06} fill={colors.card} />
      {dots.map((d, i) => (
        <Rect
          key={i}
          x={margin + d.x * cell}
          y={margin + d.y * cell}
          width={cell * 0.85}
          height={cell * 0.85}
          rx={cell * 0.25}
          fill={colors.foreground}
        />
      ))}
      <Finder x={0} y={0} />
      <Finder x={grid - 7} y={0} />
      <Finder x={0} y={grid - 7} />
    </Svg>
  );
}
