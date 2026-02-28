// ─────────────────────────────────────────
// ElementSphere — soft gradient 3D sphere
// Matches the reference image spheres exactly
// Uses SVG radial gradient for 3D feel
// ─────────────────────────────────────────

import React from 'react';
import Svg, { Defs, RadialGradient, Stop, Circle, Ellipse } from 'react-native-svg';
import { Colors, ElementKey } from '../theme';

interface ElementSphereProps {
  element: ElementKey;
  size?: number;
}

// Gradient color pairs per element
const GRADIENTS: Record<ElementKey, { light: string; mid: string; dark: string; shine: string }> = {
  fire:  { light: '#FAB870', mid: '#E87830', dark: '#B84810', shine: '#FDE0B8' },
  water: { light: '#90C8F0', mid: '#4890D0', dark: '#1858A0', shine: '#D0ECFC' },
  wind:  { light: '#C8A8E8', mid: '#9868C8', dark: '#6038A0', shine: '#EAD8F8' },
  earth: { light: '#EDD070', mid: '#C89030', dark: '#906010', shine: '#FBF0C0' },
  space: { light: '#D0D8EC', mid: '#9098BC', dark: '#505878', shine: '#EEF0F8' },
};

export const ElementSphere: React.FC<ElementSphereProps> = ({ element, size = 56 }) => {
  const g = GRADIENTS[element];
  const id = `sphere_${element}`;
  const shineId = `shine_${element}`;
  const cx = size / 2;
  const cy = size / 2;
  const r  = size * 0.44;

  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <Defs>
        {/* Main sphere gradient — offset light source top-left */}
        <RadialGradient
          id={id}
          cx="35%" cy="32%"
          r="65%"
          gradientUnits="objectBoundingBox"
        >
          <Stop offset="0%"   stopColor={g.light} stopOpacity="1" />
          <Stop offset="45%"  stopColor={g.mid}   stopOpacity="1" />
          <Stop offset="100%" stopColor={g.dark}   stopOpacity="1" />
        </RadialGradient>
        {/* Specular highlight */}
        <RadialGradient
          id={shineId}
          cx="30%" cy="28%"
          r="35%"
          gradientUnits="objectBoundingBox"
        >
          <Stop offset="0%"   stopColor={g.shine} stopOpacity="0.9" />
          <Stop offset="100%" stopColor={g.shine} stopOpacity="0" />
        </RadialGradient>
      </Defs>

      {/* Shadow */}
      <Ellipse
        cx={cx + 1} cy={cy + r * 0.55}
        rx={r * 0.7} ry={r * 0.18}
        fill="rgba(0,0,0,0.12)"
      />

      {/* Main sphere */}
      <Circle cx={cx} cy={cy} r={r} fill={`url(#${id})`} />

      {/* Specular highlight */}
      <Circle cx={cx} cy={cy} r={r} fill={`url(#${shineId})`} />
    </Svg>
  );
};
