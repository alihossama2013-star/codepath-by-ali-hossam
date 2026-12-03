import { buildTenQuestionAssessment } from './assessmentBank';
import { backendChapters, backendLessons } from './backendCurriculum';
import { cssChapters, cssLessons } from './cssCurriculum';
import { Chapter, LanguageCourse, Lesson, PlaygroundStarter } from './types';
import { htmlChapters, htmlLessons } from './htmlCurriculum';
import { jsChapters, jsLessons } from './jsCurriculum';
import { lessonEnrichments } from './lessonExplanations';
import { reactChapters, reactLessons } from './reactCurriculum';
import { buildCurriculumWithReviews } from './reviewLessons';

export type {
  Chapter,
  CodeQuizCheck,
  CodeQuizQuestion,
  LanguageCourse,
  Lesson,
  LessonExercise,
  LessonSection,
  LocalizedText,
  PlaygroundStarter,
  QuizQuestion,
  SimulatorLanguage,
  TagSpec,
} from './types';

export const languages: LanguageCourse[] = [
  {
    id: 'html',
    number: '01',
    name: 'HTML5',
    title: { en: 'HTML5', ar: 'HTML5' },
    description: {
      en: '12 Chapters · 63 interactive lessons & reviews from document foundation to templates.',
      ar: '12 فصلاً · 63 درساً ومراجعة تفاعلية من أساس المستند إلى القوالب.',
    },
  },
  {
    id: 'css',
    number: '02',
    name: 'CSS3',
    title: { en: 'CSS3', ar: 'CSS3' },
    description: {
      en: '5 Chapters · 24 lessons & reviews covering selectors, box model, Flexbox, Grid, and responsive UI.',
      ar: '5 فصول · 24 درساً ومراجعة في المحددات ونموذج الصندوق و Flexbox و CSS Grid والتجاوب.',
    },
  },
  {
    id: 'javascript',
    number: '03',
    name: 'JavaScript',
    title: { en: 'JavaScript', ar: 'JavaScript' },
    description: {
      en: '5 Chapters · 24 lessons & reviews from fundamentals and DOM events to async fetch APIs.',
      ar: '5 فصول · 24 درساً ومراجعة من الأساسيات وأحداث DOM إلى الطلبات غير المتزامنة.',
    },
  },
  {
    id: 'react',
    number: '04',
    name: 'React & TypeScript',
    title: { en: 'React & TypeScript', ar: 'React و TypeScript' },
    description: {
      en: '5 Chapters · 24 lessons & reviews on TSX components, hooks, strict types, and stateful UI.',
      ar: '5 فصول · 24 درساً ومراجعة حول مكونات TSX والخطافات والأنواع الصارمة وإدارة الحالة.',
    },
  },
  {
    id: 'backend',
    number: '05',
    name: 'Backend & SQL',
    title: { en: 'Backend & SQL', ar: 'الخادم وقواعد البيانات' },
    description: {
      en: '5 Chapters · 24 lessons & reviews mastering Express APIs, SQL queries, parameterized safety & deployment.',
      ar: '5 فصول · 24 درساً ومراجعة لبناء واجهات Express واستعلامات SQL والأمان والنشر.',
    },
  },
];

export const chapters: Chapter[] = [
  ...htmlChapters,
  ...cssChapters,
  ...jsChapters,
  ...reactChapters,
  ...backendChapters,
];

const enrichedBaseLessons: Lesson[] = [
  ...htmlLessons,
  ...cssLessons,
  ...jsLessons,
  ...reactLessons,
  ...backendLessons,
].map((lesson) => {
  const enrichment = lessonEnrichments[lesson.id];
  const enrichedLesson: Lesson = enrichment
    ? {
        ...lesson,
        explanation: enrichment.explanation,
        imageUrl: enrichment.imageUrl,
        imageAlt: enrichment.imageAlt,
        imageCaption: enrichment.imageCaption,
      }
    : lesson;

  const assessment = buildTenQuestionAssessment(enrichedLesson);
  return {
    ...enrichedLesson,
    quiz: assessment.quiz,
    codeQuiz: assessment.codeQuiz,
  };
});

export const lessons: Lesson[] = buildCurriculumWithReviews(enrichedBaseLessons);

export const playgroundTemplates: Record<string, PlaygroundStarter> = {
  card: {
    html: `<main class="card">\n  <p class="kicker">HTML5 Foundations</p>\n  <h1>CodePath Student</h1>\n  <p class="bio">Building clean, accessible semantic HTML from first principles.</p>\n  <button id="actionBtn">Verify Setup</button>\n</main>`,
    css: `body {\n  margin: 0;\n  padding: 32px;\n  font-family: system-ui, sans-serif;\n  background: #f5f5f5;\n  color: #111111;\n}\n.card {\n  max-width: 380px;\n  background: #ffffff;\n  border: 1px solid #e7e7e7;\n  padding: 28px;\n}\n.kicker { font-size: 12px; color: #777777; margin: 0 0 8px; }\nh1 { margin: 0 0 10px; font-size: 22px; }\n.bio { color: #555555; line-height: 1.6; margin: 0 0 20px; }\nbutton {\n  background: #111111;\n  color: #ffffff;\n  border: none;\n  padding: 10px 18px;\n  font-size: 13px;\n  cursor: pointer;\n}`,
    js: `document.getElementById('actionBtn').addEventListener('click', () => {\n  console.log('Environment verified at ' + new Date().toLocaleTimeString());\n});`,
  },
  layout: {
    html: `<section class="grid">\n  <article class="cell"><strong>01.</strong> HTML5</article>\n  <article class="cell"><strong>02.</strong> CSS3</article>\n  <article class="cell"><strong>03.</strong> JavaScript</article>\n  <article class="cell"><strong>04.</strong> Backend</article>\n</section>`,
    css: `body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; background: #fff; color: #111; }\n.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));\n  gap: 12px;\n}\n.cell {\n  border: 1px solid #111111;\n  padding: 20px;\n  font-size: 14px;\n}`,
    js: `console.log('4-item responsive grid ready.');`,
  },
  counter: {
    html: `<div class="counter">\n  <span id="value">0</span>\n  <div class="actions">\n    <button id="dec">-1</button>\n    <button id="reset">Reset</button>\n    <button id="inc">+1</button>\n  </div>\n</div>`,
    css: `body { margin: 0; padding: 32px; font-family: system-ui, sans-serif; background: #fff; color: #111; }\n.counter { border: 1px solid #e7e7e7; padding: 24px; max-width: 280px; }\n#value { display: block; font-size: 40px; font-weight: 700; margin-bottom: 16px; }\n.actions { display: flex; gap: 8px; }\nbutton { flex: 1; padding: 8px 12px; border: 1px solid #111; background: #fff; cursor: pointer; }\n#inc { background: #111; color: #fff; }`,
    js: `let count = 0;\nconst el = document.getElementById('value');\nconst update = (v) => { count = v; el.textContent = count; console.log('Counter:', count); };\ndocument.getElementById('inc').onclick = () => update(count + 1);\ndocument.getElementById('dec').onclick = () => update(count - 1);\ndocument.getElementById('reset').onclick = () => update(0);`,
  },
  api: {
    html: `<div class="panel">\n  <button id="fetchBtn">Simulate GET /api/tracks</button>\n  <pre id="output">Press the button to run an async request.</pre>\n</div>`,
    css: `body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; }\nbutton { background: #111; color: #fff; border: 0; padding: 10px 16px; cursor: pointer; }\npre { margin-top: 16px; padding: 16px; background: #f5f5f5; border: 1px solid #e7e7e7; font-size: 12px; }`,
    js: `document.getElementById('fetchBtn').addEventListener('click', async () => {\n  const out = document.getElementById('output');\n  out.textContent = 'Requesting /api/tracks...';\n  await new Promise((r) => setTimeout(r, 450));\n  const payload = { status: 200, languages: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Backend'] };\n  out.textContent = JSON.stringify(payload, null, 2);\n  console.log('200 OK', payload);\n});`,
  },
};
