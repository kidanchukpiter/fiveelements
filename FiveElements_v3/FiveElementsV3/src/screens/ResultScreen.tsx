// ─────────────────────────────────────────
// ResultScreen v3
// Matches reference exactly:
// - "Ваш Баланс Елементів" (Cormorant italic)
// - Gradient radar chart centered
// - List: sphere icon + name + colored bar + status
// - "Детальніше про вашу конституцію ›" link
// ─────────────────────────────────────────

import React from 'react';
import {
  View, Text, TouchableOpacity, ScrollView,
  StyleSheet, SafeAreaView, StatusBar,
} from 'react-native';
import { Colors, Spacing, Layout, Typography, ElementKey } from '../theme';
import { TestResult, ElementScore } from '../logic/calculator';
import { GradientRadarChart } from '../components/GradientRadarChart';
import { ElementSphere } from '../components/ElementSphere';

interface ResultStrings {
  resultsTitle: string;
  restartButton: string;
  overallLow: string;
  overallNormal: string;
  overallHigh: string;
  statusExcessClear: string;
  statusExcessLikely: string;
  statusDeficitClear: string;
  statusDeficitLikely: string;
  statusBalanced: string;
  detailLink: string;
  elements: Record<ElementKey, string>;
}

interface ResultScreenProps {
  result: TestResult;
  strings: ResultStrings;
  onRestart: () => void;
  onDetail?: () => void;
}

// Status → display label + color
function statusDisplay(
  status: ElementScore['status'],
  strings: ResultStrings,
): { label: string; color: string } {
  switch (status) {
    case 'excess_clear':   return { label: strings.statusExcessClear,   color: Colors.statusHigh };
    case 'excess_likely':  return { label: strings.statusExcessLikely,  color: Colors.statusHigh };
    case 'deficit_clear':  return { label: strings.statusDeficitClear,  color: Colors.statusLow };
    case 'deficit_likely': return { label: strings.statusDeficitLikely, color: Colors.statusLow };
    default:               return { label: strings.statusBalanced,      color: Colors.statusBalanced };
  }
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  result, strings, onRestart, onDetail,
}) => {
  const radarPoints = result.elements.map(el => ({
    element: el.element,
    value: Math.min(el.score / 28, 1),
    label: strings.elements[el.element],
  }));

  const overallText =
    result.overallLevel === 'low'  ? strings.overallLow :
    result.overallLevel === 'high' ? strings.overallHigh :
    strings.overallNormal;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.bgPrimary} />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Title */}
        <Text style={styles.title}>{strings.resultsTitle}</Text>

        {/* Ornament */}
        <View style={styles.ornamentRow}>
          <View style={styles.ornamentLine} />
          <Text style={styles.ornamentDot}>◆</Text>
          <View style={styles.ornamentLine} />
        </View>

        {/* Gradient radar chart */}
        <View style={styles.radarWrap}>
          <GradientRadarChart points={radarPoints} size={240} />
        </View>

        {/* Overall verdict */}
        <Text style={styles.verdict}>{overallText}</Text>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Element list */}
        {result.elements.map((el, i) => {
          const { label: statusLabel, color: statusColor } = statusDisplay(el.status, strings);
          const barWidth = Math.min((el.score / 28) * 100, 100);

          return (
            <View
              key={el.element}
              style={[styles.elRow, i < result.elements.length - 1 && styles.elRowBorder]}
            >
              {/* Sphere icon */}
              <ElementSphere element={el.element} size={36} />

              {/* Name + bar */}
              <View style={styles.elInfo}>
                <Text style={styles.elName}>{strings.elements[el.element]}</Text>
                <View style={styles.barTrack}>
                  <View style={[
                    styles.barFill,
                    { width: `${barWidth}%`, backgroundColor: Colors.elements[el.element] },
                  ]} />
                </View>
              </View>

              {/* Status */}
              <Text style={[styles.statusLabel, { color: statusColor }]}>
                {statusLabel}
              </Text>
            </View>
          );
        })}

        {/* Divider */}
        <View style={styles.divider} />

        {/* Detail link */}
        <TouchableOpacity style={styles.detailLink} onPress={onDetail} activeOpacity={0.6}>
          <Text style={styles.detailText}>{strings.detailLink}</Text>
          <Text style={styles.detailChevron}> ›</Text>
        </TouchableOpacity>

        {/* Restart */}
        <TouchableOpacity style={styles.restartBtn} onPress={onRestart} activeOpacity={0.7}>
          <Text style={styles.restartText}>{strings.restartButton}</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bgPrimary,
  },
  scroll: {
    paddingHorizontal: Layout.paddingH,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xxxl,
  },

  // Title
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
    marginBottom: Spacing.lg,
    gap: Spacing.sm,
  },
  ornamentLine: {
    flex: 1, height: 1,
    backgroundColor: Colors.divider,
  },
  ornamentDot: {
    fontSize: 8, color: Colors.accent, opacity: 0.5,
  },

  // Radar
  radarWrap: {
    alignItems: 'center',
    marginBottom: Spacing.md,
  },

  // Verdict
  verdict: {
    ...Typography.bodySmall,
    color: Colors.textMuted,
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: Spacing.lg,
  },

  divider: {
    height: 1,
    backgroundColor: Colors.divider,
    marginBottom: Spacing.lg,
  },

  // Element rows
  elRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.md - 2,
  },
  elRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  elInfo: {
    flex: 1,
  },
  elName: {
    ...Typography.bodyMedium,
    color: Colors.textPrimary,
    marginBottom: 6,
    fontFamily: 'Inter_500Medium',
  },
  barTrack: {
    height: 3,
    backgroundColor: Colors.divider,
    borderRadius: 2,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 2,
  },
  statusLabel: {
    ...Typography.bodySmall,
    fontFamily: 'Inter_500Medium',
    minWidth: 72,
    textAlign: 'right',
  },

  // Detail link
  detailLink: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  detailText: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },
  detailChevron: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },

  // Restart
  restartBtn: {
    paddingVertical: Spacing.md + 2,
    backgroundColor: Colors.bgCard,
    borderRadius: Layout.buttonRadius,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.divider,
  },
  restartText: {
    ...Typography.bodyMedium,
    color: Colors.textSecondary,
    fontFamily: 'Inter_500Medium',
  },
});
