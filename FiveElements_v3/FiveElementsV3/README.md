# 🔥💧🌿🌌💨 Five Elements — React Native App

Мобільний додаток для тесту балансу п'яти тибетських елементів.
**Apple-структура × Тибетська душа.**

---

## Архітектура

```
FiveElements/
│
├── App.tsx                          # Головний файл, навігація, стан
│
├── src/
│   ├── theme/
│   │   └── index.ts                 # Дизайн-система: кольори, шрифти, spacing
│   │
│   ├── logic/
│   │   └── calculator.ts            # Алгоритм підрахунку (точна копія Bot.java)
│   │
│   ├── i18n/
│   │   └── languages.ts             # 7 мов: UA, EN, RU, DE, FR, IT, NL
│   │
│   ├── components/
│   │   ├── RadarChart.tsx           # Кругова SVG радар-діаграма
│   │   └── ElementIcon.tsx          # SVG іконки у стилі тханок
│   │
│   └── screens/
│       ├── WelcomeScreen.tsx        # Вітання + вибір мови
│       ├── RoadmapScreen.tsx        # 3 слайди-інструкції
│       ├── QuestionScreen.tsx       # 50 питань з авто-переходом
│       └── ResultScreen.tsx         # Результати + радар + список
│
└── package.json
```

---

## Потік додатку

```
Welcome → Roadmap (3 slides) → Questions (50) → Result
                                     ↑                ↓
                                     └── Restart ←────┘
```

---

## Алгоритм підрахунку

Точно відповідає `Bot.java → showTestResults()`:

```
score[element] = Σ (answer[i] × weight[i])   // де answer ∈ {0,1,2,3}
average = Σ score[element] / 5

δ (delta) = score[element] / average

δ ≥ 1.5   → Явний надлишок
δ ≥ 1.25  → Ймовірний надлишок
δ ≤ 0.5   → Явний дефіцит
δ ≤ 0.75  → Ймовірний дефіцит
інакше    → Баланс

percentage = score / 0.3   // формула бота
```

---

## Дизайн-система

| Токен | Значення |
|-------|----------|
| Фон основний | `#FAF7F2` (теплий білий) |
| Фон вторинний | `#F0EBE1` (пергамент) |
| Текст основний | `#2A1F0E` (чорнило) |
| Текст мутований | `#7A6A52` |
| Простір | `#5B8FAB` |
| Вода | `#2C5F8A` |
| Вогонь | `#C4472A` |
| Земля | `#C89B3C` |
| Вітер | `#4A7C59` |

**Шрифти:**
- `Cormorant Garamond` (300, italic) — заголовки екранів
- `Inter` (400, 500, 600) — весь UI текст

**Spacing:** 8pt сітка (4, 8, 16, 24, 32, 48, 64)

---

## Запуск

```bash
# Встановити залежності
npm install

# Запустити
npx expo start

# iOS симулятор
npx expo start --ios

# Android емулятор
npx expo start --android
```

### Вимоги
- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- Для iOS: Xcode + симулятор
- Для Android: Android Studio + емулятор

---

## Компоненти

### `RadarChart`
Кругова SVG радар-діаграма з 5 осями.
```tsx
<RadarChart
  points={[
    { element: 'space', value: 0.62, label: 'Простір' },
    { element: 'fire',  value: 0.45, label: 'Вогонь' },
    // ...
  ]}
  size={220}
/>
```

### `ElementIcon`
SVG іконки у стилі тханок (thangka), масштабовані.
```tsx
<ElementIcon element="fire" size={28} color="#C4472A" />
```

### `calculateResults(questions, answers)`
```tsx
const result = calculateResults(questions, [2,1,3,0,2, ...]);
// result.elements[].status: 'balanced' | 'excess_clear' | ...
// result.average: number
// result.overallLevel: 'low' | 'normal' | 'high'
```

---

## Наступні кроки

- [ ] Додати опис кожного елемента на екрані результатів
- [ ] Зберігання історії тестів (AsyncStorage)
- [ ] Анімація переходу між питаннями
- [ ] Haptic feedback при виборі відповіді
- [ ] Share результатів
- [ ] Темна тема
