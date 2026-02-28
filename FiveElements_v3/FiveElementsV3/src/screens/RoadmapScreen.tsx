// ─────────────────────────────────────────
// RoadmapScreen v3
// Matches reference:
// - "Як проходити тест" title (Cormorant italic)
// - 3 items with golden circular icon badges
// - "50 питань · ~7 хвилин" footer text
// - Single "Почати" button
// ─────────────────────────────────────────

import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar,
} from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { Colors, Spacing, Layout, Typography } from '../theme';

interface RoadmapScreenProps {
  onStart: () => void;
  strings: {
    roadmapTitle: string;
    roadmap: Array<{ title: string; body: string }>;
    startTestButton: string;
    questionsCount: string;  // "50 питань · ~7 хвилин"
  };
}

// Minimal golden SVG icons for each step
const StepIcon: React.FC<{ index: number; color: string }> = ({ index, color }) => {
  const icons = [
    // Step 1: lotus / intuition — simplified petal shape
    <Svg width={28} height={28} viewBox="0 0 28 28" key="1">
      <Path d="M14 22 C14 22 7 18 7 12 C7 8 10 6 14 8 C18 6 21 8 21 12 C21 18 14 22 14 22Z"
        fill="none" stroke={color} strokeWidth={1.4} strokeLinejoin="round" />
      <Path d="M14 8 C14 8 12 12 14 15 C16 12 14 8 14 8Z"
        fill="none" stroke={color} strokeWidth={1.2} opacity={0.6} />
      <Circle cx="14" cy="15" r="1.5" fill={color} opacity={0.7} />
    </Svg>,
    // Step 2: hourglass — time
    <Svg width={28} height={28} viewBox="0 0 28 28" key="2">
      <Path d="M9 5 H19 L14 14 L19 23 H9 L14 14 Z"
        fill="none" stroke={color} strokeWidth={1.4} strokeLinejoin="round" />
      <Path d="M9 5 H19" stroke={color} strokeWidth={1.4} strokeLinecap="round" />
      <Path d="M9 23 H19" stroke={color} strokeWidth={1.4} strokeLinecap="round" />
      <Path d="M11 19 L17 19" stroke={color} strokeWidth={1} strokeLinecap="round" opacity={0.5} />
    </Svg>,
    // Step 3: segmented scale 0-3
    <Svg width={28} height={28} viewBox="0 0 28 28" key="3">
      <Path d="M6 20 C6 20 8 14 14 14 C20 14 22 20 22 20"
        fill="none" stroke={color} strokeWidth={1.4} strokeLinecap="round" />
      <Circle cx="8" cy="18" r="1.8" fill="none" stroke={color} strokeWidth={1.2} />
      <Circle cx="14" cy="14.5" r="1.8" fill="none" stroke={color} strokeWidth={1.2} />
      <Circle cx="20" cy="18" r="1.8" fill="none" stroke={color} strokeWidth={1.2} />
      <Path d="M14 8 L14 11" stroke={color} strokeWidth={1.2} strokeLinecap="round" />
      <Path d="M10 9 L11.5 11.5" stroke={color} strokeWidth={1.2} strokeLinecap="round" />
      <Path d="M18 9 L16.5 11.5" stroke={color} strokeWidth={1.2} strokeLinecap="round" />
    </Svg>,
  ];
  return <>{icons[index]}</>;
};

export const RoadmapScreen: React.FC<RoadmapScreenProps> = ({ onStart, strings }) => {
  const iconColor = Colors.accentDark;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.bgPrimary} />

      <View style={styles.container}>

        {/* Title */}
        <Text style={styles.title}>{strings.roadmapTitle}</Text>

        {/* Thin ornamental divider */}
        <View style={styles.ornamentRow}>
          <View style={styles.ornamentLine} />
          <Text style={styles.ornamentDot}>◆</Text>
          <View style={styles.ornamentLine} />
        </View>

        {/* Steps */}
        <View style={styles.steps}>
          {strings.roadmap.map((step, i) => (
            <View key={i} style={styles.step}>
              {/* Golden badge */}
              <View style={styles.iconBadge}>
                <StepIcon index={i} color={iconColor} />
              </View>
              {/* Text */}
              <View style={styles.stepText}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                {step.body ? <Text style={styles.stepBody}>{step.body}</Text> : null}
              </View>
            </View>
          ))}
        </View>

        <View style={{ flex: 1 }} />

        {/* Footer info */}
        <Text style={styles.footerInfo}>{strings.questionsCount}</Text>

        {/* Start button */}
        <TouchableOpacity style={styles.startBtn} onPress={onStart} activeOpacity={0.85}>
          <Text style={styles.startBtnText}>{strings.startTestButton}</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bgPrimary,
  },
  container: {
    flex: 1,
    paddingHorizontal: Layout.paddingH,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xl,
  },

  title: {
    ...Typography.displayMedium,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },

  // Ornament
  ornamentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xl,
    gap: Spacing.sm,
  },
  ornamentLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.divider,
  },
  ornamentDot: {
    fontSize: 8,
    color: Colors.accent,
    opacity: 0.6,
  },

  // Steps
  steps: {
    gap: Spacing.xl,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
  },
  iconBadge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.bgCard,
    borderWidth: 1,
    borderColor: `rgba(200,168,72,0.3)`,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    // Very subtle gold tint
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 1,
  },
  stepText: {
    flex: 1,
  },
  stepTitle: {
    ...Typography.titleMedium,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  stepBody: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    lineHeight: 18,
  },

  // Footer
  footerInfo: {
    ...Typography.bodySmall,
    color: Colors.textMuted,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },

  // Button
  startBtn: {
    paddingVertical: Spacing.md + 2,
    backgroundColor: Colors.bgCard,
    borderRadius: Layout.buttonRadius,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.divider,
  },
  startBtnText: {
    ...Typography.titleMedium,
    color: Colors.textPrimary,
    letterSpacing: 0.1,
  },
});
