// ─────────────────────────────────────────
// QuestionScreen v3
// Matches reference exactly:
// - "12 / 50" large centered counter
// - Question text large and centered
// - Segmented control: 0  1  2  3
//                   Зовсім ні  Рідко  Часто  Завжди
// - Small explanatory text at bottom
// - Auto-advance after 200ms
// ─────────────────────────────────────────

import React, { useRef, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, StatusBar, Animated, ScrollView,
} from 'react-native';
import { Colors, Spacing, Layout, Typography, Animation, ElementKey } from '../theme';
import { Question } from '../logic/calculator';

interface QuestionScreenProps {
  questions: Question[];
  answers: (number | null)[];
  currentIndex: number;
  answerLabels: [string, string, string, string];
  questionOfSeparator: string;
  explanatoryText?: string;
  onAnswer: (index: number, value: number) => void;
}

export const QuestionScreen: React.FC<QuestionScreenProps> = ({
  questions, answers, currentIndex,
  answerLabels, questionOfSeparator,
  explanatoryText, onAnswer,
}) => {
  const fadeAnim   = useRef(new Animated.Value(1)).current;
  const slideAnim  = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Slide + fade in on question change
    slideAnim.setValue(20);
    fadeAnim.setValue(0);
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1, duration: Animation.normal, useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0, duration: Animation.normal, useNativeDriver: true,
      }),
    ]).start();
  }, [currentIndex]);

  const selected = answers[currentIndex];
  const total    = questions.length;
  const q        = questions[currentIndex];

  const handleSelect = (val: number) => {
    onAnswer(currentIndex, val);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.bgPrimary} />

      {/* Thin progress line at very top */}
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${((currentIndex) / total) * 100}%` }]} />
      </View>

      <View style={styles.container}>

        {/* Counter — large, centered */}
        <Text style={styles.counter}>
          {currentIndex + 1} {questionOfSeparator} {total}
        </Text>

        {/* Question text — large, centered, animated */}
        <Animated.View style={[
          styles.questionWrap,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}>
          <Text style={styles.questionText}>{q.text}</Text>
        </Animated.View>

        <View style={{ flex: 1 }} />

        {/* Segmented control — 0 1 2 3 */}
        <View style={styles.segmentWrap}>
          <View style={styles.segmentRow}>
            {[0, 1, 2, 3].map(val => {
              const isSelected = selected === val;
              return (
                <TouchableOpacity
                  key={val}
                  style={[styles.segmentBtn, isSelected && styles.segmentBtnSelected]}
                  onPress={() => handleSelect(val)}
                  activeOpacity={0.7}
                  accessibilityLabel={answerLabels[val]}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: isSelected }}
                >
                  <Text style={[styles.segmentNum, isSelected && styles.segmentNumSelected]}>
                    {val}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Answer labels below segments */}
          <View style={styles.labelRow}>
            {answerLabels.map((label, i) => (
              <Text key={i} style={[styles.answerLabel, i === selected && styles.answerLabelSelected]}>
                {label}
              </Text>
            ))}
          </View>
        </View>

        {/* Explanatory text */}
        {explanatoryText && (
          <Text style={styles.explanatoryText}>{explanatoryText}</Text>
        )}

      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bgPrimary,
  },

  // Progress bar — 2px at very top
  progressBar: {
    height: 2,
    backgroundColor: Colors.divider,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.accent,
  },

  container: {
    flex: 1,
    paddingHorizontal: Layout.paddingH,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xl,
    alignItems: 'center',
  },

  // Counter
  counter: {
    ...Typography.titleLarge,
    color: Colors.textPrimary,
    marginBottom: Spacing.xl,
    textAlign: 'center',
    letterSpacing: 0.5,
  },

  // Question
  questionWrap: {
    width: '100%',
  },
  questionText: {
    ...Typography.displaySmall,
    color: Colors.textPrimary,
    textAlign: 'center',
    lineHeight: 36,
    fontSize: 26,
  },

  // Segmented control
  segmentWrap: {
    width: '100%',
    marginBottom: Spacing.lg,
  },
  segmentRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  segmentBtn: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: Layout.buttonRadius,
    backgroundColor: Colors.bgCard,
    borderWidth: 1,
    borderColor: Colors.divider,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentBtnSelected: {
    backgroundColor: Colors.textPrimary,
    borderColor: Colors.textPrimary,
  },
  segmentNum: {
    ...Typography.titleLarge,
    color: Colors.textSecondary,
    fontSize: 22,
  },
  segmentNumSelected: {
    color: Colors.bgPrimary,
  },

  // Labels under segments
  labelRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  answerLabel: {
    flex: 1,
    ...Typography.caption,
    color: Colors.textMuted,
    textAlign: 'center',
    fontSize: 10,
    lineHeight: 13,
  },
  answerLabelSelected: {
    color: Colors.textSecondary,
    fontFamily: 'Inter_500Medium',
  },

  // Explanatory text
  explanatoryText: {
    ...Typography.caption,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 18,
    maxWidth: 280,
    fontStyle: 'italic',
  },
});
