// ─────────────────────────────────────────
// GradientRadarChart
// Matches reference: gradient-filled polygon,
// subtle circular grid, glowing center dot
// ─────────────────────────────────────────

import React from 'react';
import { View } from 'react-native';
import Svg, {
  Defs, RadialGradient, LinearGradient,
  Stop, Circle, Line, Polygon, G,
  Text as SvgText,
} from 'react-native-svg';
import { Colors, ElementKey } from '../theme';

interface RadarPoint {
  element: ElementKey;
  value: number;   // 0–1
  label: string;
}

interface GradientRadarChartProps {
  points: RadarPoint[];
  size?: number;
}

const SIZE = 240;
const CX = SIZE / 2;
const CY = SIZE / 2;
const R  = 86;
const RINGS = 5;

// 5 axes: fire(top), water(upper-right), earth(lower-right), space(lower-left), wind(upper-left)
// Clockwise from top: 270°, 342°, 54°, 126°, 198°
const ELEMENT_ORDER: ElementKey[] = ['fire', 'water', 'earth', 'space', 'wind'];

function axisPoint(index: number, radius: number) {
  const angle = (270 + index * 72) * (Math.PI / 180);
  return { x: CX + radius * Math.cos(angle), y: CY + radius * Math.sin(angle) };
}

function polyStr(pts: RadarPoint[]) {
  return pts.map((p, i) => {
    const pt = axisPoint(i, p.value * R);
    return `${pt.x},${pt.y}`;
  }).join(' ');
}

const LABEL_CONFIG: Record<ElementKey, { dx: number; dy: number; anchor: 'start'|'middle'|'end' }> = {
  fire:  { dx: 0,    dy: -12, anchor: 'middle' },
  water: { dx: 14,  dy: -2,  anchor: 'start'  },
  earth: { dx: 10,  dy: 14,  anchor: 'start'  },
  space: { dx: -10, dy: 14,  anchor: 'end'    },
  wind:  { dx: -14, dy: -2,  anchor: 'end'    },
};

export const GradientRadarChart: React.FC<GradientRadarChartProps> = ({
  points, size = SIZE,
}) => {
  const ordered = ELEMENT_ORDER.map(el => points.find(p => p.element === el)!).filter(Boolean);

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} viewBox={`0 0 ${SIZE} ${SIZE}`}>
        <Defs>
          {/* Radial gradient fill for the data polygon — warm gold center fading to element colors */}
          <RadialGradient id="radarFill" cx="50%" cy="50%" r="50%">
            <Stop offset="0%"   stopColor="#E8C860" stopOpacity="0.5" />
            <Stop offset="35%"  stopColor="#D09040" stopOpacity="0.35" />
            <Stop offset="70%"  stopColor="#9878C0" stopOpacity="0.25" />
            <Stop offset="100%" stopColor="#4890D0" stopOpacity="0.15" />
          </RadialGradient>

          {/* Center glow */}
          <RadialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
            <Stop offset="0%"   stopColor="#F0D880" stopOpacity="1" />
            <Stop offset="60%"  stopColor="#E8C040" stopOpacity="0.6" />
            <Stop offset="100%" stopColor="#E8C040" stopOpacity="0" />
          </RadialGradient>
        </Defs>

        {/* Concentric grid rings */}
        {Array.from({ length: RINGS }).map((_, i) => (
          <Circle
            key={i}
            cx={CX} cy={CY}
            r={R * ((i + 1) / RINGS)}
            fill="none"
            stroke={Colors.divider}
            strokeWidth={0.7}
            opacity={0.6}
          />
        ))}

        {/* Axis lines */}
        {ELEMENT_ORDER.map((el, i) => {
          const outer = axisPoint(i, R);
          return (
            <Line
              key={el}
              x1={CX} y1={CY}
              x2={outer.x} y2={outer.y}
              stroke={Colors.divider}
              strokeWidth={0.7}
              opacity={0.5}
            />
          );
        })}

        {/* Data polygon — gradient filled */}
        {ordered.length === 5 && (
          <Polygon
            points={polyStr(ordered)}
            fill="url(#radarFill)"
            stroke="none"
          />
        )}

        {/* Polygon outline — subtle */}
        {ordered.length === 5 && (
          <Polygon
            points={polyStr(ordered)}
            fill="none"
            stroke="rgba(200,160,60,0.5)"
            strokeWidth={1.2}
            strokeLinejoin="round"
          />
        )}

        {/* Center glow */}
        <Circle cx={CX} cy={CY} r={18} fill="url(#centerGlow)" />
        <Circle cx={CX} cy={CY} r={4}  fill="#F0E060" opacity={0.9} />

        {/* Data dots + labels */}
        {ordered.map((p, i) => {
          const dot   = axisPoint(i, p.value * R);
          const lbl   = axisPoint(i, R + 16);
          const cfg   = LABEL_CONFIG[p.element];

          return (
            <G key={p.element}>
              {/* Dot halo */}
              <Circle
                cx={dot.x} cy={dot.y} r={6}
                fill={Colors.elements[p.element]}
                opacity={0.2}
              />
              {/* Dot */}
              <Circle
                cx={dot.x} cy={dot.y} r={3.5}
                fill={Colors.elements[p.element]}
                stroke="#F5F0E8"
                strokeWidth={1.2}
              />
              {/* Label */}
              <SvgText
                x={lbl.x + cfg.dx}
                y={lbl.y + cfg.dy}
                textAnchor={cfg.anchor}
                fontSize={9}
                fill={Colors.textSecondary}
                fontFamily="Inter-Medium"
                letterSpacing={0.2}
              >
                {p.label}
              </SvgText>
            </G>
          );
        })}
      </Svg>
    </View>
  );
};
