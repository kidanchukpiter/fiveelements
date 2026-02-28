// ─────────────────────────────────────────
// FIVE ELEMENTS — Calculation Engine
// Mirrors Bot.java showTestResults() exactly
// ─────────────────────────────────────────

import { ElementKey } from '../theme';

export interface Question {
  text: string;
  element: ElementKey;
  weight: number;
}

export interface ElementScore {
  element: ElementKey;
  score: number;
  percentage: number;       // score / 0.3  (same as bot)
  delta: number;            // ratio to average
  status: 'excess_clear' | 'excess_likely' | 'deficit_clear' | 'deficit_likely' | 'balanced';
}

export interface TestResult {
  scores: Record<ElementKey, number>;
  average: number;
  elements: ElementScore[];
  overallLevel: 'low' | 'normal' | 'high';
}

/**
 * Calculate results from 50 answers (0–3 each).
 * Implements the exact same algorithm as Bot.java showTestResults()
 */
export function calculateResults(
  questions: Question[],
  answers: number[]   // length 50, values 0–3
): TestResult {
  // Step 1: Sum weighted scores per element
  const scores: Record<ElementKey, number> = {
    space: 0, water: 0, fire: 0, earth: 0, wind: 0,
  };

  for (let i = 0; i < 50; i++) {
    const answer = answers[i] ?? 0;
    const weight = questions[i].weight;
    const element = questions[i].element;
    scores[element] += answer * weight;
  }

  // Step 2: Average across 5 elements
  const total = Object.values(scores).reduce((a, b) => a + b, 0);
  const average = total / 5;

  // Step 3: Overall level (based on 30 max possible per element)
  const overallRatio = average / 30;
  const overallLevel: TestResult['overallLevel'] =
    overallRatio < 0.25 ? 'low' :
    overallRatio > 0.75 ? 'high' : 'normal';

  // Step 4: Per-element classification
  const elements: ElementScore[] = (Object.keys(scores) as ElementKey[]).map(el => {
    const score = scores[el];
    const delta = average > 0 ? score / average : 0;
    const percentage = score / 0.3;   // same formula as bot: value / 0.3d

    let status: ElementScore['status'];
    if      (delta >= 1.5)  status = 'excess_clear';
    else if (delta >= 1.25) status = 'excess_likely';
    else if (delta <= 0.5)  status = 'deficit_clear';
    else if (delta <= 0.75) status = 'deficit_likely';
    else                    status = 'balanced';

    return { element: el, score, percentage, delta, status };
  });

  return { scores, average, elements, overallLevel };
}

/**
 * Normalised value for radar chart (0–1 scale)
 * Uses percentage capped at 100%
 */
export function radarValue(score: number): number {
  const maxPossible = 30;   // 3 * max_weight(1.5) * ~7 questions ≈ 30
  return Math.min(score / maxPossible, 1);
}
