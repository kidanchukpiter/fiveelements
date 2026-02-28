// ─────────────────────────────────────────
// WelcomeScreen v3
// Matches reference exactly:
// - Large italic title
// - 5 gradient spheres in cluster
// - Language as scrollable list (not pills)
// - "Про методологію тесту" link at bottom
// ─────────────────────────────────────────

import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView,
  StyleSheet, SafeAreaView, StatusBar,
} from 'react-native';
import { Colors, Spacing, Layout, Typography } from '../theme';
import { LangCode, LANG_CODES } from '../i18n/languages';
import { ElementSphere } from '../components/ElementSphere';

interface WelcomeScreenProps {
  lang: LangCode;
  onSelectLang: (lang: LangCode) => void;
  onStart: () => void;
  onMethodology: () => void;
  strings: {
    appTitle: string;
    appSubtitle: string;
    startButton: string;
  };
}

const LANG_LABELS: Record<LangCode, string> = {
  UA: 'Українська',
  EN: 'English',
  RU: 'Русский',
  DE: 'Deutsch',
  FR: 'Français',
  IT: 'Italiano',
  NL: 'Nederlands',
};

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  lang, onSelectLang, onStart, onMethodology, strings,
}) => {
  const [langOpen, setLangOpen] = useState(false);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.bgPrimary} />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Title */}
        <View style={styles.titleBlock}>
          <Text style={styles.title}>{strings.appTitle}</Text>
          <Text style={styles.subtitle}>{strings.appSubtitle}</Text>
        </View>

        {/* Sphere cluster — matching reference layout */}
        <View style={styles.sphereCluster}>
          {/* Top row: fire center-left, wind center-right */}
          <View style={styles.sphereRow}>
            <View style={styles.sphereWrap}>
              <ElementSphere element="fire" size={64} />
            </View>
            <View style={styles.sphereWrap}>
              <ElementSphere element="wind" size={64} />
            </View>
          </View>
          {/* Bottom row: earth left, water right, space center */}
          <View style={[styles.sphereRow, styles.sphereRowBottom]}>
            <View style={styles.sphereWrap}>
              <ElementSphere element="earth" size={58} />
            </View>
            <View style={[styles.sphereWrap, styles.sphereCenter]}>
              <ElementSphere element="space" size={52} />
            </View>
            <View style={styles.sphereWrap}>
              <ElementSphere element="water" size={58} />
            </View>
          </View>
        </View>

        {/* Language selector — dropdown list style */}
        <View style={styles.langSection}>
          {/* Header row */}
          <TouchableOpacity
            style={styles.langHeader}
            onPress={() => setLangOpen(!langOpen)}
            activeOpacity={0.7}
          >
            <Text style={styles.langHeaderLabel}>Language</Text>
            <Text style={styles.langChevron}>{langOpen ? '∧' : '∨'}</Text>
          </TouchableOpacity>

          {/* Language list */}
          <View style={styles.langList}>
            {LANG_CODES.map((code, i) => (
              <TouchableOpacity
                key={code}
                style={[
                  styles.langRow,
                  lang === code && styles.langRowActive,
                  i < LANG_CODES.length - 1 && styles.langRowBorder,
                ]}
                onPress={() => onSelectLang(code)}
                activeOpacity={0.6}
              >
                <Text style={[
                  styles.langLabel,
                  lang === code && styles.langLabelActive,
                ]}>
                  {LANG_LABELS[code]}
                </Text>
                {lang === code && (
                  <Text style={styles.langCheck}>✓</Text>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Start button */}
        <TouchableOpacity style={styles.startBtn} onPress={onStart} activeOpacity={0.85}>
          <Text style={styles.startBtnText}>{strings.startButton}</Text>
        </TouchableOpacity>

        {/* Methodology link */}
        <TouchableOpacity style={styles.methodLink} onPress={onMethodology} activeOpacity={0.6}>
          <Text style={styles.methodChevron}>‹</Text>
          <Text style={styles.methodText}>Про методологію тесту</Text>
          <Text style={styles.methodChevron}>›</Text>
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
    paddingBottom: Spacing.xxl,
    alignItems: 'stretch',
  },

  // Title
  titleBlock: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  title: {
    ...Typography.displayLarge,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitle: {
    ...Typography.bodyMedium,
    color: Colors.textSecondary,
    textAlign: 'center',
    letterSpacing: 0.2,
  },

  // Sphere cluster
  sphereCluster: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  sphereRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.md,
    marginBottom: -Spacing.sm,
  },
  sphereRowBottom: {
    marginTop: Spacing.sm,
  },
  sphereWrap: {
    // slight overlap for organic cluster feel
  },
  sphereCenter: {
    marginTop: -Spacing.md,
  },

  // Language list
  langSection: {
    marginBottom: Spacing.lg,
    borderRadius: Layout.cardRadius,
    backgroundColor: Colors.bgCard,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.divider,
  },
  langHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md - 2,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
    backgroundColor: Colors.bgSecondary,
  },
  langHeaderLabel: {
    ...Typography.label,
    color: Colors.textMuted,
    fontSize: 11,
  },
  langChevron: {
    ...Typography.bodySmall,
    color: Colors.textMuted,
    fontSize: 11,
  },
  langList: {},
  langRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md - 2,
  },
  langRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  langRowActive: {
    backgroundColor: `rgba(200,168,72,0.07)`,
  },
  langLabel: {
    ...Typography.bodyMedium,
    color: Colors.textSecondary,
  },
  langLabelActive: {
    color: Colors.textPrimary,
    fontFamily: 'Inter_500Medium',
  },
  langCheck: {
    ...Typography.bodyMedium,
    color: Colors.accent,
  },

  // Start button
  startBtn: {
    paddingVertical: Spacing.md + 2,
    backgroundColor: Colors.bgCard,
    borderRadius: Layout.buttonRadius,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.divider,
    marginBottom: Spacing.lg,
  },
  startBtnText: {
    ...Typography.titleMedium,
    color: Colors.textPrimary,
    letterSpacing: 0.2,
  },

  // Methodology link
  methodLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    paddingVertical: Spacing.sm,
  },
  methodText: {
    ...Typography.bodySmall,
    color: Colors.textMuted,
    textAlign: 'center',
  },
  methodChevron: {
    ...Typography.bodySmall,
    color: Colors.textMuted,
    fontSize: 11,
  },
});
