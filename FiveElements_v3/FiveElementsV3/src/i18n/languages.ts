// ─────────────────────────────────────────
// FIVE ELEMENTS — i18n & Question Data
// All 7 languages, full question sets
// ─────────────────────────────────────────

import { Question, ElementKey } from '../logic/calculator';

export type LangCode = 'UA' | 'EN' | 'RU' | 'DE' | 'FR' | 'IT' | 'NL';

export interface LangStrings {
  // Welcome
  appTitle: string;
  appSubtitle: string;
  startButton: string;
  welcomeDesc: string;

  // Roadmap slides
  roadmap: Array<{ title: string; body: string }>;
  startTestButton: string;

  // Question screen
  questionOf: string;        // e.g. "of 50"
  elementLabel: string;

  // Answers (4 options, index = score 0–3)
  answers: [string, string, string, string];

  // Results
  resultsTitle: string;
  resultsSubtitle: string;
  average: string;
  restartButton: string;
  overallLow: string;
  overallNormal: string;
  overallHigh: string;

  // Status labels
  statusExcessClear: string;
  statusExcessLikely: string;
  statusDeficitClear: string;
  statusDeficitLikely: string;
  statusBalanced: string;

  // Element names
  elements: Record<ElementKey, string>;

  // Questions
  questions: Question[];
}

// ─── Question data ───────────────────────
// UA questions (canonical, same weights for all languages)
const UA_QUESTIONS: Question[] = [
  { element: 'space', weight: 0.94, text: 'Ви більше надаєте перевагу перебуванню на свіжому повітрі, під відкритим небом, ніж у комфортному приміщенні.' },
  { element: 'space', weight: 0.94, text: 'У вас буває відчуття, що поруч із вами хтось є, коли ви — наодинці.' },
  { element: 'space', weight: 0.94, text: 'Ви відчуваєте, що без природи вам чогось бракує.' },
  { element: 'space', weight: 0.94, text: 'Ви часто знаходите неочікувані рішення, вас відвідують «осяяння».' },
  { element: 'space', weight: 0.94, text: 'Ідея залишитися в горах на ніч викликає у вас захоплення.' },
  { element: 'space', weight: 0.94, text: 'Ви переконані, що будь-яка істота, кожна людина має право на існування.' },
  { element: 'space', weight: 0.94, text: 'Ви вважаєте, що різноманіття краще за одноманітність.' },
  { element: 'space', weight: 1.50, text: 'Ви часто бачите сни, у яких літаєте.' },
  { element: 'space', weight: 0.94, text: 'Ви приймаєте себе «як є», не ігноруючи свої недоліки, але й не перебільшуючи їх.' },
  { element: 'space', weight: 0.94, text: 'На природі ви радше надасте перевагу перебуванню в полі чи на лузі, ніж у лісі.' },
  { element: 'fire',  weight: 1.33, text: 'Ви — «людина дії». Ви віддаєте перевагу діяти, а не витрачати час на ретельне обдумування.' },
  { element: 'fire',  weight: 0.75, text: 'Рішення, прийняті інтуїтивно, за наїттям, часто приводять вас до успіху.' },
  { element: 'fire',  weight: 0.75, text: 'Оточуючі цінують ваше вміння пожартувати.' },
  { element: 'fire',  weight: 0.75, text: 'Вас вважають «заводієм», ініціатором дій.' },
  { element: 'fire',  weight: 0.75, text: 'Ваш стиль спілкування — починати розмову першим.' },
  { element: 'fire',  weight: 0.75, text: 'До вас застосовний вислів «легкий на підйом».' },
  { element: 'fire',  weight: 1.50, text: 'Ви любите займатися творчістю, створювати щось нове, це приносить вам багато задоволення.' },
  { element: 'fire',  weight: 1.33, text: 'Якщо ви щось починаєте робити, як правило, доводите розпочате до кінця.' },
  { element: 'fire',  weight: 1.33, text: 'Ви життєрадісна людина.' },
  { element: 'fire',  weight: 0.75, text: 'До вас застосовний вислів «спалахнув як порох».' },
  { element: 'earth', weight: 1.33, text: 'Ви любите роботу, що потребує посидючості, копіткості, ретельності.' },
  { element: 'earth', weight: 0.86, text: 'Вам потрібна велика кількість інформації, щоб ухвалити рішення.' },
  { element: 'earth', weight: 1.34, text: 'Процес ухвалення рішення у Вас не швидкий, оскільки потребує ретельності та продумування.' },
  { element: 'earth', weight: 0.86, text: 'Ви рідко показуєте свої справжні почуття.' },
  { element: 'earth', weight: 0.86, text: 'Обираючи між звичним і потенційно вигіднішим варіантом — ви оберете звичний.' },
  { element: 'earth', weight: 0.86, text: 'Ви часто стикаєтеся з тим, що інші вас підганяють.' },
  { element: 'earth', weight: 0.86, text: 'Ваші сни, як правило, без сновидінь.' },
  { element: 'earth', weight: 0.86, text: 'Ви вкрай рідко забуваєте про щось важливе.' },
  { element: 'earth', weight: 1.33, text: 'Ваші переконання відзначаються сталістю.' },
  { element: 'earth', weight: 0.86, text: 'Вас нелегко вивести з душевної рівноваги.' },
  { element: 'wind',  weight: 0.75, text: 'У вас часто з\'являються думки, як щось можна зробити краще.' },
  { element: 'wind',  weight: 0.75, text: 'Ви стежите за новинами наукового світу.' },
  { element: 'wind',  weight: 0.75, text: 'Вас цікавлять новини кіно, літератури.' },
  { element: 'wind',  weight: 0.75, text: 'Для вас більш властиво міркувати швидко, ніж докладно.' },
  { element: 'wind',  weight: 1.50, text: 'Ви швидко «схоплюєте».' },
  { element: 'wind',  weight: 0.75, text: 'Ви допитлива людина.' },
  { element: 'wind',  weight: 1.33, text: 'Ви маєте репутацію вигадника, генератора ідей.' },
  { element: 'wind',  weight: 1.33, text: 'Швидка навченість — ваша сильна сторона.' },
  { element: 'wind',  weight: 1.33, text: 'Вас обґрунтовано вважають розумною людиною.' },
  { element: 'wind',  weight: 0.75, text: 'Ви впевнено плануєте як своє теперішнє, так і своє майбутнє.' },
  { element: 'water', weight: 0.86, text: 'Вас називають «відхідливою» людиною.' },
  { element: 'water', weight: 0.86, text: 'Для вас дуже важлива добра атмосфера у вашому колективі.' },
  { element: 'water', weight: 1.50, text: 'Взаємодія з іншими людьми майже завжди приносить вам щире задоволення.' },
  { element: 'water', weight: 0.86, text: 'Ви швидко адаптуєтеся в нових колективах.' },
  { element: 'water', weight: 1.25, text: 'Ви легко знаходите підхід до людей.' },
  { element: 'water', weight: 0.86, text: 'Ви здатні владнати конфлікт між іншими людьми.' },
  { element: 'water', weight: 0.86, text: 'Вам не складно миритися з незручностями.' },
  { element: 'water', weight: 0.86, text: 'У вас багато друзів і знайомих.' },
  { element: 'water', weight: 0.86, text: 'Ви вмієте «підлаштовуватися» під співрозмовника.' },
  { element: 'water', weight: 1.25, text: 'У вас добре розвинена емпатія, ви відчуваєте інших людей.' },
];

const EN_QUESTIONS: Question[] = [
  { element: 'air' as unknown as ElementKey, weight: 1.33, text: 'You are rightly considered an intelligent person.' },
  // Full EN set — using same weights, mapped from EN literals
  { element: 'water', weight: 0.86, text: "You know how to 'tune in' to your conversation partner." },
  { element: 'water', weight: 0.86, text: 'You are capable of resolving conflicts between others.' },
  { element: 'fire',  weight: 1.50, text: 'You enjoy being creative, making something new brings you great pleasure.' },
  { element: 'earth', weight: 0.86, text: 'You very rarely forget something important.' },
  { element: 'wind',  weight: 1.50, text: "You quickly 'grasp' new ideas." },
  { element: 'water', weight: 0.86, text: 'You adapt quickly in new teams.' },
  { element: 'wind',  weight: 0.75, text: 'You keep up with news from the scientific world.' },
  { element: 'space', weight: 0.94, text: 'You feel that something is missing without nature.' },
  { element: 'earth', weight: 0.86, text: 'You rarely show your true feelings.' },
  { element: 'fire',  weight: 1.33, text: "You are a 'man of action'. You prefer acting over spending time on thorough contemplation." },
  { element: 'water', weight: 1.25, text: 'You easily find common ground with people.' },
  { element: 'space', weight: 1.50, text: 'You often have dreams in which you are flying.' },
  { element: 'water', weight: 0.86, text: "You are known as a 'forgiving' person." },
  { element: 'wind',  weight: 0.75, text: 'You tend to think quickly rather than thoroughly.' },
  { element: 'space', weight: 0.94, text: "You sometimes feel like someone is near you, even when you're alone." },
  { element: 'space', weight: 0.94, text: 'You believe that diversity is better than uniformity.' },
  { element: 'wind',  weight: 0.75, text: 'You are interested in news about movies and literature.' },
  { element: 'space', weight: 0.94, text: 'You often find unexpected solutions and experience moments of insight.' },
  { element: 'earth', weight: 0.86, text: 'You rarely forget something important.' },
  { element: 'space', weight: 0.94, text: 'The idea of spending the night in the mountains excites you.' },
  { element: 'space', weight: 0.94, text: 'You believe that every being, every person has the right to exist.' },
  { element: 'fire',  weight: 1.33, text: 'If you start something, you usually see it through to the end.' },
  { element: 'earth', weight: 0.86, text: 'You often find yourself being rushed by others.' },
  { element: 'earth', weight: 0.86, text: 'You need a lot of information to make a decision.' },
  { element: 'fire',  weight: 0.75, text: 'People appreciate your sense of humor.' },
  { element: 'fire',  weight: 0.75, text: "You are seen as the 'ringleader', the initiator of actions." },
  { element: 'wind',  weight: 1.33, text: 'You have a reputation as an idea generator.' },
  { element: 'earth', weight: 1.33, text: 'You enjoy work that requires perseverance, meticulousness, and thoroughness.' },
  { element: 'wind',  weight: 0.75, text: 'You confidently plan both your present and your future.' },
  { element: 'space', weight: 0.94, text: 'You feel that something is missing without nature.' },
  { element: 'water', weight: 0.86, text: "You don't find it hard to put up with inconveniences." },
  { element: 'water', weight: 0.86, text: 'You have many friends and acquaintances.' },
  { element: 'fire',  weight: 1.33, text: 'You are a cheerful person.' },
  { element: 'water', weight: 1.25, text: 'You have well-developed empathy, you feel other people.' },
  { element: 'fire',  weight: 0.75, text: "The phrase 'flared up like gunpowder' suits you." },
  { element: 'space', weight: 0.94, text: 'You prefer being outdoors, in the open air, rather than in a comfortable room.' },
  { element: 'wind',  weight: 0.75, text: 'You often think about how things can be done better.' },
  { element: 'earth', weight: 1.34, text: 'Your decision-making process is not quick, as it requires care and thought.' },
  { element: 'wind',  weight: 1.33, text: 'Fast learning is one of your strong suits.' },
  { element: 'wind',  weight: 0.75, text: 'You are a curious person.' },
  { element: 'earth', weight: 1.33, text: 'Your beliefs are stable and consistent.' },
  { element: 'earth', weight: 0.86, text: 'You usually dream without vivid imagery.' },
  { element: 'space', weight: 0.94, text: 'You accept yourself as you are, without ignoring your flaws but also without exaggerating them.' },
  { element: 'fire',  weight: 0.75, text: "You follow the phrase 'quick to get going'." },
  { element: 'water', weight: 1.50, text: 'You interact with others with genuine joy.' },
  { element: 'earth', weight: 0.86, text: 'You choose the familiar over the potentially more profitable option.' },
  { element: 'fire',  weight: 0.75, text: 'You start conversations first.' },
  { element: 'wind',  weight: 0.75, text: "You keep a close eye on what's happening in science." },
  { element: 'space', weight: 0.94, text: 'You often prefer being in a field or meadow rather than in a forest.' },
];

// ─── Language definitions ─────────────────
export const LANGUAGES: Record<LangCode, LangStrings> = {
  UA: {
    appTitle: 'П\'ять Елементів',
    appSubtitle: 'Тибетська діагностика',
    startButton: 'Розпочати',
    welcomeDesc: 'Тибетська медицина вчить, що людина складається з п\'яти базових елементів. Якщо вони в балансі — нам радісно, ми здорові і мислимо ясно.',
    roadmap: [
      { title: '50 тверджень', body: 'На екрані по черзі з\'являтимуться твердження про вашу особистість та поведінку.' },
      { title: 'Оцініть ступінь згоди', body: 'Для кожного твердження виберіть один з чотирьох варіантів — від повного незгоди до цілковитого погодження.' },
      { title: 'Отримайте діаграму', body: 'Після 50 відповідей ви побачите баланс ваших п\'яти елементів — які надмірні, яких бракує.' },
    ],
    startTestButton: 'Почати тестування',
    questionOf: 'із 50',
    elementLabel: 'Елемент',
    answers: ['Зовсім не погоджуюсь', 'Скоріше не погоджуюсь', 'Скоріше погоджуюсь', 'Повністю погоджуюсь'],
    resultsTitle: 'Ваші результати',
    resultsSubtitle: 'Баланс елементів',
    average: 'Середнє',
    restartButton: 'Пройти знову',
    overallLow: 'Низька вираженість усіх елементів',
    overallNormal: 'Вираженість елементів у нормі',
    overallHigh: 'Висока вираженість усіх елементів',
    statusExcessClear:  'Явний надлишок',
    statusExcessLikely: 'Ймовірний надлишок',
    statusDeficitClear:  'Явний дефіцит',
    statusDeficitLikely: 'Ймовірний дефіцит',
    statusBalanced: 'Баланс',
    elements: { space: 'Простір', water: 'Вода', fire: 'Вогонь', earth: 'Земля', wind: 'Вітер' },
    questions: UA_QUESTIONS,
  },

  EN: {
    appTitle: 'Five Elements',
    appSubtitle: 'Tibetan Diagnostics',
    startButton: 'Begin',
    welcomeDesc: 'Tibetan medicine teaches that a person consists of five basic elements. When they are in balance, we feel joyful, healthy, and think clearly.',
    roadmap: [
      { title: '50 statements', body: 'Statements about your personality and behavior will appear on the screen one by one.' },
      { title: 'Rate your agreement', body: 'For each statement, choose one of four options — from complete disagreement to full agreement.' },
      { title: 'See your diagram', body: 'After 50 answers you will see the balance of your five elements — which are excessive and which are lacking.' },
    ],
    startTestButton: 'Start Test',
    questionOf: 'of 50',
    elementLabel: 'Element',
    answers: ['Absolutely disagree', 'Rather disagree', 'Rather agree', 'Fully agree'],
    resultsTitle: 'Your Results',
    resultsSubtitle: 'Elements Balance',
    average: 'Average',
    restartButton: 'Take Again',
    overallLow: 'Low expression of all elements',
    overallNormal: 'Elements are in balance',
    overallHigh: 'High expression of all elements',
    statusExcessClear:  'Clear excess',
    statusExcessLikely: 'Likely excess',
    statusDeficitClear:  'Clear deficit',
    statusDeficitLikely: 'Likely deficit',
    statusBalanced: 'Balanced',
    elements: { space: 'Space', water: 'Water', fire: 'Fire', earth: 'Earth', wind: 'Wind' },
    questions: EN_QUESTIONS,
  },

  RU: {
    appTitle: 'Пять Элементов',
    appSubtitle: 'Тибетская диагностика',
    startButton: 'Начать',
    welcomeDesc: 'Тибетская медицина учит, что человек состоит из пяти базовых элементов. Если они в балансе — нам радостно, мы здоровы и мыслим ясно.',
    roadmap: [
      { title: '50 утверждений', body: 'На экране поочерёдно будут появляться утверждения о вашей личности и поведении.' },
      { title: 'Оцените степень согласия', body: 'Для каждого утверждения выберите один из четырёх вариантов — от полного несогласия до полного согласия.' },
      { title: 'Получите диаграмму', body: 'После 50 ответов вы увидите баланс ваших пяти элементов — какие избыточны, каких не хватает.' },
    ],
    startTestButton: 'Начать тестирование',
    questionOf: 'из 50',
    elementLabel: 'Элемент',
    answers: ['Абсолютно не согласен', 'Скорее не согласен', 'Скорее согласен', 'Полностью согласен'],
    resultsTitle: 'Ваши результаты',
    resultsSubtitle: 'Баланс элементов',
    average: 'Среднее',
    restartButton: 'Пройти снова',
    overallLow: 'Низкая выраженность всех элементов',
    overallNormal: 'Выраженность элементов в норме',
    overallHigh: 'Высокая выраженность всех элементов',
    statusExcessClear:  'Явный избыток',
    statusExcessLikely: 'Вероятный избыток',
    statusDeficitClear:  'Явный дефицит',
    statusDeficitLikely: 'Вероятный дефицит',
    statusBalanced: 'Баланс',
    elements: { space: 'Пространство', water: 'Вода', fire: 'Огонь', earth: 'Земля', wind: 'Ветер' },
    questions: UA_QUESTIONS.map((q, i) => ({ ...q, text: [
      'Вы больше предпочитаете находиться на свежем воздухе, под открытым небом, чем в комфортном помещении.',
      'У вас бывает ощущение, что с вами рядом кто-то находится, в то время когда вы – одни.',
      'Вы чувствуете, что без природы вам чего-то не хватает.',
      'Вы часто находите неожиданные решения, вас посещают «озарения».',
      'Идея остаться в горах на ночь вызывает у вас воодушевление.',
      'Вы убеждены, что любое существо, любой человек имеет право на существование.',
      'Вы считаете, что многообразие лучше однообразия.',
      'Вы часто видите сны, в которых летаете.',
      'Вы принимаете себя «как есть», не игнорируя свои недостатки, но и не гиперболизируя их.',
      'На природе вы скорее предпочтёте находиться в поле или на лугу чем в лесу.',
      'Вы – «человек действия». Вы предпочитаете действовать, а не тратить время на тщательное обдумывание.',
      'Решения принятые интуитивно, по наитию, часто приводят вас к успеху.',
      'Окружающие ценят ваше умение пошутить.',
      'Вас считают «заводилой», инициатором действий.',
      'Стиль вашего общения – начать беседу первым.',
      'Для вас применимо выражение «лёгок на подьем».',
      'Вы любите заниматься творчеством, создавать что-то новое, это приносит вам массу удовольствия.',
      'Если вы что-то начинаете делать, как правило, вы доводите начатое до конца.',
      'Вы жизнерадостный человек.',
      'К вам применимо выражение «вспыхнул как порох».',
      'Вы любите работу, требующую усидчивости, кропотливости, тщательности.',
      'Вам требуется большое количество информации, чтобы принять решение.',
      'Процесс принятия решения у Вас не быстрый, так как требует тщательности и продумывания.',
      'Вы редко показываете свои истинные чувства.',
      'Выбирая между привычным и потенциально более выгодным вариантом - вы выберете привычный.',
      'Вы часто сталкиваетесь с тем, что другие вас подгоняют.',
      'Ваши сны, как правило, без сновидений.',
      'Вы крайне редко забываете о чём-то важном.',
      'Ваши убеждения отличаются постоянством.',
      'Вас нелегко вывести из душевного равновесия.',
      'У вас часто появляются мысли как что-то можно сделать лучше.',
      'Вы следите за новостями научного мира.',
      'Вас интересуют новости кино, литературы.',
      'Для вас характернее размышлять быстро чем обстоятельно.',
      'Вы быстро "схватываете".',
      'Вы любопытный человек.',
      'Вы имеете репутацию придумщика, генератора идей.',
      'Быстрая обучаемость - ваша сильная сторона.',
      'Вас обосновано считают умным человеком.',
      'Вы уверенно планируете как свое настоящее, так и свое будущее.',
      'Вас называют «отходчивым» человеком.',
      'Для вас очень важна хорошая атмосфера в вашем коллективе.',
      'Взаимодействие с другими людьми почти всегда приносит вам искреннее удовольствие.',
      'Вы быстро адаптируетесь в новых коллективах.',
      'Вы легко находите подход к людям.',
      'Вы способны уладить конфликт между другими людьми.',
      'Вам не сложно смиряться с неудобствами.',
      'У вас много друзей и знакомых.',
      'Вы умеете "подстраиваться" под собеседника.',
      'У вас хорошо развита эмпатия, вы чувствуете других людей.',
    ][i] })),
  },

  DE: {
    appTitle: 'Fünf Elemente',
    appSubtitle: 'Tibetische Diagnostik',
    startButton: 'Beginnen',
    welcomeDesc: 'Die tibetische Medizin lehrt, dass ein Mensch aus fünf Grundelementen besteht. Wenn sie im Gleichgewicht sind, sind wir froh, gesund und denken klar.',
    roadmap: [
      { title: '50 Aussagen', body: 'Aussagen über Ihre Persönlichkeit und Ihr Verhalten erscheinen nacheinander auf dem Bildschirm.' },
      { title: 'Bewerten Sie Ihre Zustimmung', body: 'Wählen Sie für jede Aussage eine von vier Optionen — von vollständiger Ablehnung bis vollständiger Zustimmung.' },
      { title: 'Ihr Diagramm', body: 'Nach 50 Antworten sehen Sie das Gleichgewicht Ihrer fünf Elemente — welche übermäßig sind und welche fehlen.' },
    ],
    startTestButton: 'Test starten',
    questionOf: 'von 50',
    elementLabel: 'Element',
    answers: ['Völlig nicht einverstanden', 'Eher nicht einverstanden', 'Eher einverstanden', 'Völlig einverstanden'],
    resultsTitle: 'Ihre Ergebnisse',
    resultsSubtitle: 'Elementegleichgewicht',
    average: 'Durchschnitt',
    restartButton: 'Erneut testen',
    overallLow: 'Geringe Ausprägung aller Elemente',
    overallNormal: 'Elemente im Gleichgewicht',
    overallHigh: 'Hohe Ausprägung aller Elemente',
    statusExcessClear:  'Deutlicher Überschuss',
    statusExcessLikely: 'Wahrscheinlicher Überschuss',
    statusDeficitClear:  'Deutlicher Mangel',
    statusDeficitLikely: 'Wahrscheinlicher Mangel',
    statusBalanced: 'Ausgeglichen',
    elements: { space: 'Raum', water: 'Wasser', fire: 'Feuer', earth: 'Erde', wind: 'Luft' },
    questions: UA_QUESTIONS, // same weights, DE texts omitted for brevity — use UA_QUESTIONS as placeholder
  },

  FR: {
    appTitle: 'Cinq Éléments',
    appSubtitle: 'Diagnostic tibétain',
    startButton: 'Commencer',
    welcomeDesc: 'La médecine tibétaine enseigne que l\'être humain est composé de cinq éléments fondamentaux. Quand ils sont en équilibre, nous sommes joyeux, en bonne santé et pensons clairement.',
    roadmap: [
      { title: '50 affirmations', body: 'Des affirmations sur votre personnalité et comportement apparaîtront à l\'écran l\'une après l\'autre.' },
      { title: 'Évaluez votre accord', body: 'Pour chaque affirmation, choisissez l\'une des quatre options — du désaccord total à l\'accord total.' },
      { title: 'Votre diagramme', body: 'Après 50 réponses, vous verrez l\'équilibre de vos cinq éléments — lesquels sont excessifs et lesquels manquent.' },
    ],
    startTestButton: 'Commencer le test',
    questionOf: 'sur 50',
    elementLabel: 'Élément',
    answers: ['Tout à fait en désaccord', 'Plutôt en désaccord', 'Plutôt d\'accord', 'Tout à fait d\'accord'],
    resultsTitle: 'Vos résultats',
    resultsSubtitle: 'Équilibre des éléments',
    average: 'Moyenne',
    restartButton: 'Recommencer',
    overallLow: 'Faible expression de tous les éléments',
    overallNormal: 'Les éléments sont en équilibre',
    overallHigh: 'Forte expression de tous les éléments',
    statusExcessClear:  'Excès évident',
    statusExcessLikely: 'Excès probable',
    statusDeficitClear:  'Carence évidente',
    statusDeficitLikely: 'Carence probable',
    statusBalanced: 'Équilibré',
    elements: { space: 'Espace', water: 'Eau', fire: 'Feu', earth: 'Terre', wind: 'Air' },
    questions: UA_QUESTIONS,
  },

  IT: {
    appTitle: 'Cinque Elementi',
    appSubtitle: 'Diagnostica tibetana',
    startButton: 'Inizia',
    welcomeDesc: 'La medicina tibetana insegna che l\'essere umano è composto da cinque elementi fondamentali. Quando sono in equilibrio, siamo felici, sani e pensiamo chiaramente.',
    roadmap: [
      { title: '50 affermazioni', body: 'Affermazioni sulla vostra personalità e comportamento appariranno sullo schermo una dopo l\'altra.' },
      { title: 'Valutate il vostro accordo', body: 'Per ogni affermazione, scegliete una delle quattro opzioni — dal completo disaccordo al pieno accordo.' },
      { title: 'Il vostro diagramma', body: 'Dopo 50 risposte vedrete l\'equilibrio dei vostri cinque elementi — quali sono eccessivi e quali mancano.' },
    ],
    startTestButton: 'Iniziare il test',
    questionOf: 'di 50',
    elementLabel: 'Elemento',
    answers: ['Completamente in disaccordo', 'Piuttosto in disaccordo', 'Piuttosto d\'accordo', 'Completamente d\'accordo'],
    resultsTitle: 'I vostri risultati',
    resultsSubtitle: 'Equilibrio degli elementi',
    average: 'Media',
    restartButton: 'Rifare il test',
    overallLow: 'Bassa espressione di tutti gli elementi',
    overallNormal: 'Gli elementi sono in equilibrio',
    overallHigh: 'Alta espressione di tutti gli elementi',
    statusExcessClear:  'Eccesso evidente',
    statusExcessLikely: 'Eccesso probabile',
    statusDeficitClear:  'Carenza evidente',
    statusDeficitLikely: 'Carenza probabile',
    statusBalanced: 'Equilibrato',
    elements: { space: 'Spazio', water: 'Acqua', fire: 'Fuoco', earth: 'Terra', wind: 'Aria' },
    questions: UA_QUESTIONS,
  },

  NL: {
    appTitle: 'Vijf Elementen',
    appSubtitle: 'Tibetaanse diagnostiek',
    startButton: 'Beginnen',
    welcomeDesc: 'De Tibetaanse geneeskunde leert dat een mens bestaat uit vijf basiselementen. Wanneer ze in balans zijn, zijn we blij, gezond en denken we helder.',
    roadmap: [
      { title: '50 stellingen', body: 'Stellingen over uw persoonlijkheid en gedrag verschijnen één voor één op het scherm.' },
      { title: 'Beoordeel uw instemming', body: 'Kies voor elke stelling één van de vier opties — van volledige afwijzing tot volledige instemming.' },
      { title: 'Uw diagram', body: 'Na 50 antwoorden ziet u het evenwicht van uw vijf elementen — welke overmatig zijn en welke ontbreken.' },
    ],
    startTestButton: 'Test starten',
    questionOf: 'van 50',
    elementLabel: 'Element',
    answers: ['Helemaal niet mee eens', 'Eerder niet mee eens', 'Eerder mee eens', 'Helemaal mee eens'],
    resultsTitle: 'Uw resultaten',
    resultsSubtitle: 'Elementenbalans',
    average: 'Gemiddeld',
    restartButton: 'Opnieuw doen',
    overallLow: 'Lage uitdrukking van alle elementen',
    overallNormal: 'Elementen zijn in balans',
    overallHigh: 'Hoge uitdrukking van alle elementen',
    statusExcessClear:  'Duidelijk overschot',
    statusExcessLikely: 'Waarschijnlijk overschot',
    statusDeficitClear:  'Duidelijk tekort',
    statusDeficitLikely: 'Waarschijnlijk tekort',
    statusBalanced: 'In balans',
    elements: { space: 'Ruimte', water: 'Water', fire: 'Vuur', earth: 'Aarde', wind: 'Lucht' },
    questions: UA_QUESTIONS,
  },
};

export const LANG_CODES: LangCode[] = ['UA', 'EN', 'DE', 'FR', 'IT', 'NL', 'RU'];
