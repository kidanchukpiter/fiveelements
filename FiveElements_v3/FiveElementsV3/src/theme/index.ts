// ─────────────────────────────────────────
// FIVE ELEMENTS v3 — Design System
// Matches reference image exactly
// ─────────────────────────────────────────

export const Colors = {
  // Backgrounds — warm parchment
  bgPrimary:   '#F5F0E8',
  bgSecondary: '#EDE5D8',
  bgCard:      '#F8F4ED',
  bgInput:     '#EEEAD F',

  // Text
  textPrimary:   '#2C2416',
  textSecondary: '#7A6E5F',
  textMuted:     '#B0A898',
  textLight:     '#C8BFB0',

  // Dividers
  divider:    '#E0D8CC',
  dividerMed: '#CFC6B8',

  // Five elements — gradient sphere colors (matching reference)
  elements: {
    fire:  '#E07830',   // warm orange
    water: '#6098C8',   // soft blue
    wind:  '#9878C0',   // muted violet/purple
    earth: '#C8A848',   // golden
    space: '#B0B8D0',   // soft lavender-grey
  },

  // Gradient pairs for each element sphere
  elementGradients: {
    fire:  ['#F09050', '#C85820'],
    water: ['#78B8E0', '#3878B0'],
    wind:  ['#B898D8', '#7858A8'],
    earth: ['#E0C060', '#A87830'],
    space: ['#C8D0E0', '#8890A8'],
  },

  // Status colors — from reference list
  statusHigh:     '#E07830',
  statusBalanced: '#C8A848',
  statusLow:      '#9878C0',

  // Accent
  accent:  '#C8A848',
  accentDark: '#8A7030',

  // Button
  btnPrimary: '#3A3228',
  btnText:    '#F5F0E8',

  white: '#FFFFFF',
  black: '#000000',
} as const;

export const Spacing = {
  xs:   4,
  sm:   8,
  md:   16,
  lg:   24,
  xl:   32,
  xxl:  48,
  xxxl: 64,
} as const;

export const Layout = {
  paddingH:      24,
  cardRadius:    16,
  buttonRadius:  14,
  pillRadius:    100,
  inputRadius:   12,
} as const;

export const Typography = {
  // Screen titles — Cormorant Garamond italic
  displayLarge: {
    fontFamily: 'CormorantGaramond_400Regular_Italic',
    fontSize: 36,
    lineHeight: 42,
    letterSpacing: 0.2,
  },
  displayMedium: {
    fontFamily: 'CormorantGaramond_400Regular_Italic',
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: 0.1,
  },
  displaySmall: {
    fontFamily: 'CormorantGaramond_400Regular',
    fontSize: 22,
    lineHeight: 28,
  },

  // UI — Inter
  titleLarge: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 20,
    lineHeight: 26,
    letterSpacing: -0.3,
  },
  titleMedium: {
    fontFamily: 'Inter_500Medium',
    fontSize: 17,
    lineHeight: 24,
    letterSpacing: -0.2,
  },
  bodyLarge: {
    fontFamily: 'Inter_400Regular',
    fontSize: 17,
    lineHeight: 26,
    letterSpacing: -0.1,
  },
  bodyMedium: {
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    lineHeight: 22,
  },
  bodySmall: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    lineHeight: 18,
  },
  label: {
    fontFamily: 'Inter_500Medium',
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0.5,
    textTransform: 'uppercase' as const,
  },
  caption: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    lineHeight: 16,
  },
} as const;

export const Animation = {
  fast:   150,
  normal: 200,
  slow:   350,
} as const;

export type ElementKey = 'fire' | 'water' | 'wind' | 'earth' | 'space';
