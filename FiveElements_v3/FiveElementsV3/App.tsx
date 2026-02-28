// ─────────────────────────────────────────
// App.tsx v3 — Five Elements
// ─────────────────────────────────────────

import React, { useState, useCallback } from 'react';
import { useFonts } from 'expo-font';
import {
  CormorantGaramond_300Light,
  CormorantGaramond_300Light_Italic,
  CormorantGaramond_400Regular,
  CormorantGaramond_400Regular_Italic,
  CormorantGaramond_600SemiBold,
} from '@expo-google-fonts/cormorant-garamond';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from '@expo-google-fonts/inter';
import AppLoading from 'expo-app-loading';

import { WelcomeScreen }  from './src/screens/WelcomeScreen';
import { RoadmapScreen }  from './src/screens/RoadmapScreen';
import { QuestionScreen } from './src/screens/QuestionScreen';
import { ResultScreen }   from './src/screens/ResultScreen';

import { LANGUAGES, LangCode } from './src/i18n/languages';
import { calculateResults, TestResult } from './src/logic/calculator';
import { ElementKey } from './src/theme';

type Screen = 'welcome' | 'roadmap' | 'questions' | 'result';

// Explanatory text shown below segmented control
const EXPLANATORY: Record<LangCode, string> = {
  UA: 'Кожний елемент має затертий вінок.\nБільше – значення 150% і вище від лічіка,\nДефіцит – менше 50% і менше.\nБаланс – саме серцевина.',
  EN: 'Each element has a weighted score.\nExcess – 150% or more above average.\nDeficit – 50% or less.\nBalance – right in the center.',
  RU: 'Каждый элемент имеет взвешенный счёт.\nИзбыток – 150% и выше среднего.\nДефицит – 50% и ниже.\nБаланс – самая середина.',
  DE: 'Jedes Element hat einen gewichteten Wert.\nÜberschuss – 150% oder mehr über dem Durchschnitt.\nDefizit – 50% oder weniger.\nBalance – genau in der Mitte.',
  FR: 'Chaque élément a un score pondéré.\nExcès – 150% ou plus au-dessus de la moyenne.\nDéficit – 50% ou moins.\nÉquilibre – juste au centre.',
  IT: 'Ogni elemento ha un punteggio ponderato.\nEccesso – 150% o più sopra la media.\nDeficit – 50% o meno.\nEquilibrio – proprio al centro.',
  NL: 'Elk element heeft een gewogen score.\nOverschot – 150% of meer boven het gemiddelde.\nTekort – 50% of minder.\nBalans – precies in het midden.',
};

const QUESTIONS_TIME: Record<LangCode, string> = {
  UA: '50 питань · ~7 хвилин',
  EN: '50 questions · ~7 minutes',
  RU: '50 вопросов · ~7 минут',
  DE: '50 Fragen · ~7 Minuten',
  FR: '50 questions · ~7 minutes',
  IT: '50 domande · ~7 minuti',
  NL: '50 vragen · ~7 minuten',
};

const ROADMAP_TITLE: Record<LangCode, string> = {
  UA: 'Як проходити тест',
  EN: 'How to take the test',
  RU: 'Как проходить тест',
  DE: 'Wie man den Test durchführt',
  FR: 'Comment passer le test',
  IT: 'Come fare il test',
  NL: 'Hoe de test te doen',
};

const DETAIL_LINK: Record<LangCode, string> = {
  UA: 'Детальніше про вашу конституцію',
  EN: 'Learn more about your constitution',
  RU: 'Подробнее о вашей конституции',
  DE: 'Mehr über Ihre Konstitution',
  FR: 'En savoir plus sur votre constitution',
  IT: 'Ulteriori informazioni sulla tua costituzione',
  NL: 'Meer over uw constitutie',
};

const QUESTION_OF: Record<LangCode, string> = {
  UA: '/', EN: '/', RU: '/', DE: '/', FR: '/', IT: '/', NL: '/',
};

export default function App() {
  const [fontsLoaded] = useFonts({
    CormorantGaramond_300Light,
    CormorantGaramond_300Light_Italic,
    CormorantGaramond_400Regular,
    CormorantGaramond_400Regular_Italic,
    CormorantGaramond_600SemiBold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  const [screen, setScreen]     = useState<Screen>('welcome');
  const [lang, setLang]         = useState<LangCode>('UA');
  const [answers, setAnswers]   = useState<(number | null)[]>(new Array(50).fill(null));
  const [currentQ, setCurrentQ] = useState(0);
  const [result, setResult]     = useState<TestResult | null>(null);

  if (!fontsLoaded) return <AppLoading />;

  const strings = LANGUAGES[lang];

  const handleAnswer = useCallback((index: number, value: number) => {
    const next = [...answers];
    next[index] = value;
    setAnswers(next);

    setTimeout(() => {
      if (index < strings.questions.length - 1) {
        setCurrentQ(index + 1);
      } else {
        const res = calculateResults(strings.questions, next.map(a => a ?? 0));
        setResult(res);
        setScreen('result');
      }
    }, 200);
  }, [answers, strings.questions]);

  const handleRestart = useCallback(() => {
    setAnswers(new Array(50).fill(null));
    setCurrentQ(0);
    setResult(null);
    setScreen('welcome');
  }, []);

  switch (screen) {
    case 'welcome':
      return (
        <WelcomeScreen
          lang={lang}
          onSelectLang={setLang}
          onStart={() => setScreen('roadmap')}
          onMethodology={() => {/* TODO: methodology screen */}}
          strings={{
            appTitle:    strings.appTitle,
            appSubtitle: strings.appSubtitle,
            startButton: strings.startButton,
          }}
        />
      );

    case 'roadmap':
      return (
        <RoadmapScreen
          onStart={() => setScreen('questions')}
          strings={{
            roadmapTitle:   ROADMAP_TITLE[lang],
            roadmap:        strings.roadmap,
            startTestButton: strings.startTestButton,
            questionsCount: QUESTIONS_TIME[lang],
          }}
        />
      );

    case 'questions':
      return (
        <QuestionScreen
          questions={strings.questions}
          answers={answers}
          currentIndex={currentQ}
          answerLabels={strings.answers}
          questionOfSeparator={QUESTION_OF[lang]}
          explanatoryText={EXPLANATORY[lang]}
          onAnswer={handleAnswer}
        />
      );

    case 'result':
      return result ? (
        <ResultScreen
          result={result}
          strings={{
            resultsTitle:        strings.resultsTitle,
            restartButton:       strings.restartButton,
            overallLow:          strings.overallLow,
            overallNormal:       strings.overallNormal,
            overallHigh:         strings.overallHigh,
            statusExcessClear:   strings.statusExcessClear,
            statusExcessLikely:  strings.statusExcessLikely,
            statusDeficitClear:  strings.statusDeficitClear,
            statusDeficitLikely: strings.statusDeficitLikely,
            statusBalanced:      strings.statusBalanced,
            detailLink:          DETAIL_LINK[lang],
            elements:            strings.elements as Record<ElementKey, string>,
          }}
          onRestart={handleRestart}
          onDetail={() => {/* TODO: detail screen */}}
        />
      ) : null;
  }
}
