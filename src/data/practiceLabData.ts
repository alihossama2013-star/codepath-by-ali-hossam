import { CodeQuizCheck, LocalizedText, PlaygroundStarter, SimulatorLanguage } from './types';

export interface SandboxChallengeSpec {
  id: string;
  kind: 'sandbox' | 'bughunt' | 'project';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  focusArea: 'html' | 'css' | 'js';
  runtimeLanguage?: SimulatorLanguage;
  targetLanguageId: 'html' | 'css' | 'javascript' | 'react' | 'backend';
  targetChapterIds: string[];
  targetLessonIds?: string[];
  unlockChapterId: string;
  relatedLessonId: string;
  title: LocalizedText;
  summary: LocalizedText;
  goalBrief: LocalizedText;
  symptomOrCriteria: LocalizedText[];
  starter: PlaygroundStarter;
  validate: (code: PlaygroundStarter, lang: 'en' | 'ar') => {
    passed: boolean;
    checks: CodeQuizCheck[];
  };
}

function cleanHtml(s: string | undefined): string {
  return (s || '').replace(/<!--[\s\S]*?-->/g, '').trim();
}

function cleanCss(s: string | undefined): string {
  return (s || '').replace(/\/\*[\s\S]*?\*\//g, '').trim();
}

function cleanJs(s: string | undefined): string {
  return (s || '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:])\/\/[^\n]*/g, '$1')
    .trim();
}

function parseDoc(html: string): Document {
  return new DOMParser().parseFromString(html || '', 'text/html');
}

const msg = (lang: 'en' | 'ar', en: string, ar: string) => (lang === 'ar' ? ar : en);

// ============================================================================
// 1. SANDBOX ASSERTION CHALLENGES (Used in Live Code Sandbox)
// ============================================================================
export const sandboxChallenges: SandboxChallengeSpec[] = [
  {
    id: 'sandbox-card',
    kind: 'sandbox',
    difficulty: 'beginner',
    focusArea: 'html',
    targetLanguageId: 'html',
    targetChapterIds: ['html-ch-03', 'html-ch-06', 'css-ch-02'],
    unlockChapterId: 'html-ch-03',
    relatedLessonId: 'html-06-01',
    title: { en: 'Profile Card · Semantic & Contrast', ar: 'بطاقة تعريف · البنية والتباين' },
    summary: {
      en: 'Structure a semantic <main> card with accessible headings, descriptive alt text, and crisp styling.',
      ar: 'صمّم بطاقة دلالية داخل <main> بعناوين واضحة ووصف alt وتنسيق متوازن.',
    },
    goalBrief: {
      en: 'Add an <article> inside <main>, include an accessible <img> with non-empty alt (or <svg aria-label>), a non-empty <h1>, and border-box padding.',
      ar: 'أضف <article> داخل <main> مع صورة تحمل alt وعنوان <h1> وتنسيق padding.',
    },
    symptomOrCriteria: [
      { en: 'Wrap content in <main> + <article> with <h1>', ar: 'استخدم <main> و <article> مع <h1>' },
      { en: 'Include descriptive alt text on visual media', ar: 'أضف سمة alt وصفية أو aria-label' },
      { en: 'Style the card in CSS with padding and border', ar: 'نسّق البطاقة بـ padding و border' },
    ],
    starter: {
      html: `<main>
  <article class="card">
    <h1>Nadia Karim</h1>
    <p>Frontend Developer building fast, accessible web interfaces.</p>
    <button type="button">Follow</button>
  </article>
</main>`,
      css: `body {
  font-family: system-ui, sans-serif;
  padding: 24px;
  color: #111111;
  background: #ffffff;
}
.card {
  max-width: 380px;
  border: 1px solid #e7e7e7;
  padding: 20px;
}
button {
  background: #111111;
  color: #ffffff;
  border: 0;
  padding: 8px 14px;
}`,
      js: `console.log('Sandbox ready');`,
    },
    validate: (code, lang) => {
      const doc = parseDoc(code.html);
      const css = cleanCss(code.css);
      const hasMedia =
        Boolean(doc.querySelector('img[alt]:not([alt=""])')) ||
        Boolean(doc.querySelector('svg[aria-label]'));
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'Uses <main> > <article> with <h1>', 'يحتوي على <main> و <article> و <h1>'),
          ok: Boolean(doc.querySelector('main article h1')?.textContent?.trim()),
        },
        {
          label: msg(lang, 'Has accessible visual media (<img alt="..."> or <svg aria-label="...">)', 'يحتوي على صورة بوصف alt أو رسم بـ aria-label'),
          ok: hasMedia,
        },
        {
          label: msg(lang, 'CSS applies border and padding on .card', 'تطبّق CSS حدوداً و padding على البطاقة'),
          ok: /padding\s*:/i.test(css) && /border\s*:/i.test(css),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
  {
    id: 'sandbox-counter',
    kind: 'sandbox',
    difficulty: 'beginner',
    focusArea: 'js',
    targetLanguageId: 'javascript',
    targetChapterIds: ['js-ch-01', 'js-ch-03', 'react-ch-02'],
    unlockChapterId: 'js-ch-03',
    relatedLessonId: 'js-03-01',
    title: { en: 'Interactive Counter + Guard', ar: 'عدّاد تفاعلي مع حماية' },
    summary: {
      en: 'Wire increment and decrement buttons that keep count at zero or above without mutating DOM directly in HTML.',
      ar: 'اربط أزرار الزيادة والنقصان لتحديث العداد ومنع النزول تحت الصفر.',
    },
    goalBrief: {
      en: 'Track count with let, attach click listeners to #incBtn and #decBtn, prevent negative numbers (< 0), and log state changes.',
      ar: 'استخدم let للعداد، واربط أزرار #incBtn و #decBtn مع منع القيم السالبة وطباعة الحالة.',
    },
    symptomOrCriteria: [
      { en: 'Wire both #incBtn and #decBtn with addEventListener', ar: 'اربط #incBtn و #decBtn عبر addEventListener' },
      { en: 'Prevent count from going below 0', ar: 'امنع نزول العداد تحت الصفر' },
      { en: 'Update #countEl textContent cleanly', ar: 'حدّث نص #countEl عبر textContent' },
    ],
    starter: {
      html: `<main class="counter-box">
  <h1 id="countEl">0</h1>
  <div class="actions">
    <button id="decBtn" type="button">-1</button>
    <button id="incBtn" type="button">+1</button>
  </div>
</main>`,
      css: `.counter-box { max-width: 280px; border: 1px solid #e7e7e7; padding: 20px; font-family: system-ui, sans-serif; }
.actions { display: flex; gap: 8px; }
button { padding: 8px 16px; border: 1px solid #111; background: #111; color: #fff; cursor: pointer; }`,
      js: `let count = 0;
const countEl = document.getElementById('countEl');

// TODO: Add click listeners on #incBtn and #decBtn (prevent < 0) and call console.log()`,
    },
    validate: (code, lang) => {
      const doc = parseDoc(code.html);
      const j = cleanJs(code.js);
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'HTML includes #countEl, #incBtn, #decBtn', 'يحتوي HTML على العناصر الثلاثة'),
          ok: Boolean(
            doc.querySelector('#countEl') &&
              doc.querySelector('#incBtn') &&
              doc.querySelector('#decBtn')
          ),
        },
        {
          label: msg(lang, 'Attaches click event listeners via addEventListener', 'يربط أحداث النقر عبر addEventListener'),
          ok: (j.match(/addEventListener\s*\(/g) || []).length >= 2,
        },
        {
          label: msg(lang, 'Guards against negative counts and updates textContent', 'يحمي من القيم السالبة ويحدّث textContent'),
          ok: /(>\s*0|<=\s*0|Math\.max\s*\(\s*0)/.test(j) && /\.textContent\s*=/.test(j),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
  {
    id: 'sandbox-grid-layout',
    kind: 'sandbox',
    difficulty: 'beginner',
    focusArea: 'css',
    targetLanguageId: 'css',
    targetChapterIds: ['css-ch-03', 'css-ch-04', 'css-ch-05'],
    unlockChapterId: 'css-ch-03',
    relatedLessonId: 'css-04-01',
    title: { en: 'Responsive CSS Grid Gallery', ar: 'شبكة CSS Grid متجاوبة' },
    summary: {
      en: 'Build a responsive card grid using box-sizing: border-box, display: grid, repeat(auto-fit, minmax(...)), and gap.',
      ar: 'صمّم شبكة بطاقات متجاوبة باستخدام display: grid و repeat(auto-fit, minmax(...)) و gap.',
    },
    goalBrief: {
      en: 'Style .catalog-grid with display: grid, repeat(auto-fit, minmax(180px, 1fr)), and gap, plus border-box sizing on .tile.',
      ar: 'نسّق .catalog-grid باستخدام display: grid و repeat(auto-fit, minmax(180px, 1fr)) و gap.',
    },
    symptomOrCriteria: [
      { en: 'Include at least 3 <article class="tile"> items inside .catalog-grid', ar: 'أضف 3 بطاقات <article class="tile"> داخل .catalog-grid' },
      { en: 'Apply display: grid and repeat(auto-fit, minmax(..., 1fr))', ar: 'استخدم display: grid مع repeat(auto-fit, minmax(..., 1fr))' },
      { en: 'Set gap and box-sizing: border-box', ar: 'اضبط gap و box-sizing: border-box' },
    ],
    starter: {
      html: `<main class="catalog-grid">
  <article class="tile"><h2>HTML5</h2><p>Structure</p></article>
  <article class="tile"><h2>CSS3</h2><p>Layout</p></article>
  <article class="tile"><h2>JavaScript</h2><p>Logic</p></article>
</main>`,
      css: `* { box-sizing: border-box; }
.catalog-grid {
  /* Add display: grid, grid-template-columns, and gap */
}`,
      js: ``,
    },
    validate: (code, lang) => {
      const doc = parseDoc(code.html);
      const css = cleanCss(code.css);
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'Contains >= 3 .tile items inside .catalog-grid', 'يحتوي على 3 عناصر .tile داخل .catalog-grid'),
          ok: doc.querySelectorAll('.catalog-grid .tile').length >= 3,
        },
        {
          label: msg(lang, 'Uses display: grid + repeat(auto-fit/auto-fill, minmax(...))', 'يستخدم display: grid و repeat(auto-fit, minmax(...))'),
          ok: /display\s*:\s*grid/i.test(css) && /repeat\s*\(\s*auto-(fit|fill)\s*,\s*minmax/i.test(css),
        },
        {
          label: msg(lang, 'Applies gap and box-sizing: border-box', 'يطبق gap و box-sizing: border-box'),
          ok: /gap\s*:/i.test(css) && /box-sizing\s*:\s*border-box/i.test(css),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
  {
    id: 'sandbox-react-counter',
    kind: 'sandbox',
    difficulty: 'intermediate',
    focusArea: 'js',
    runtimeLanguage: 'tsx',
    targetLanguageId: 'react',
    targetChapterIds: ['react-ch-01', 'react-ch-02', 'react-ch-03'],
    unlockChapterId: 'react-ch-01',
    relatedLessonId: 'react-02-01',
    title: { en: 'React TSX · Typed Stateful Counter', ar: 'React TSX · عدّاد بحالة وأنواع' },
    summary: {
      en: 'Build a typed React component using useState<number> with increment and reset handlers.',
      ar: 'ابنِ مكون React مكتوب بـ TypeScript يستخدم useState<number> مع أزرار الزيادة وإعادة الضبط.',
    },
    goalBrief: {
      en: 'Declare an interface or type for props, manage count via useState(0), and render interactive <button onClick={...}> controls.',
      ar: 'عرّف نوعاً للخصائص واستخدم useState(0) مع أزرار onClick تفاعلية.',
    },
    symptomOrCriteria: [
      { en: 'Define a TypeScript interface/type and function App()', ar: 'عرّف interface/type ومكون App()' },
      { en: 'Use useState(0) with functional update', ar: 'استخدم useState(0) لتحديث الحالة' },
      { en: 'Render <button onClick={...}> actions in JSX', ar: 'اعرض أزرار onClick في JSX' },
    ],
    starter: {
      html: ``,
      css: `.card { border: 1px solid #e7e7e7; padding: 18px; max-width: 320px; }`,
      js: `interface CounterProps {
  title?: string;
}

function App({ title = 'Lesson Reps' }: CounterProps) {
  const [count, setCount] = useState(0);

  return (
    <main className="card">
      <h1>{title}: {count}</h1>
      <button type="button" onClick={() => setCount((c) => c + 1)}>+1 Rep</button>
    </main>
  );
}`,
    },
    validate: (code, lang) => {
      const j = cleanJs(code.js);
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'Declares TypeScript interface/type and App component', 'يعرّف interface أو type ومكون App'),
          ok: /\b(interface|type)\s+\w+/.test(j) && /function\s+App\b/.test(j),
        },
        {
          label: msg(lang, 'Uses useState(...) hook cleanly', 'يستخدم خطاف useState(...)'),
          ok: /\buseState\s*(?:<[^>]+>)?\s*\(/.test(j),
        },
        {
          label: msg(lang, 'Handles onClick updates in JSX', 'يربط أحداث onClick في JSX'),
          ok: /onClick\s*=\s*\{/.test(j) && /return\s*\(/.test(j),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
];

// ============================================================================
// 2. BUG HUNT / DEBUG MODE CHALLENGES
// ============================================================================
export const bugHuntChallenges: SandboxChallengeSpec[] = [
  {
    id: 'bug-html-doc-foundation',
    kind: 'bughunt',
    difficulty: 'beginner',
    focusArea: 'html',
    targetLanguageId: 'html',
    targetChapterIds: ['html-ch-01', 'html-ch-02'],
    targetLessonIds: ['html-01-01', 'html-01-02', 'html-02-01', 'html-02-02'],
    unlockChapterId: 'html-ch-01',
    relatedLessonId: 'html-01-02',
    title: {
      en: 'Bug #00 · Missing DOCTYPE, Head Title & Broken Headings',
      ar: 'خطأ #00 · غياب DOCTYPE ووسم title وتسلسل العناوين',
    },
    summary: {
      en: 'The starter document skips <!DOCTYPE html>, leaves <title> empty, jumps straight to <h4>, and puts an unclosed emphasis tag.',
      ar: 'المستند يفتقد <!DOCTYPE html> ووسم <title>، ويبدأ بعنوان <h4> بدلاً من <h1>.',
    },
    goalBrief: {
      en: 'Add <!DOCTYPE html>, give <head> a non-empty <title>, promote the main headline to <h1> with an <h2> subheading, and wrap body copy in <p>.',
      ar: 'أضف <!DOCTYPE html>، واملأ <title> داخل <head>، وحوّل العنوان الرئيسي إلى <h1> مع عنوان فرعي <h2> وفقرة <p>.',
    },
    symptomOrCriteria: [
      { en: 'Begin the document with <!DOCTYPE html> and non-empty <title>', ar: 'ابدأ المستند بـ <!DOCTYPE html> وأضف عنوان <title> غير فارغ' },
      { en: 'Use a top-level <h1> followed by <h2> (do not skip levels)', ar: 'استخدم <h1> رئيسي يليه <h2> بدون قفز' },
      { en: 'Wrap explanatory copy cleanly inside <p> with closed <strong>', ar: 'اكتب الشرح داخل <p> مع إغلاق وسم <strong> بشكل سليم' },
    ],
    starter: {
      html: `<!-- BUG 1: Missing <!DOCTYPE html> and <title> inside <head> -->
<html lang="en">
  <head>
    <meta charset="UTF-8" />
  </head>
  <body>
    <!-- BUG 2: Skipped straight to <h4> instead of <h1> -> <h2> -->
    <h4>Web Document Basics</h4>
    <p>Every browser builds a clean DOM tree when tags are properly nested and closed.
    <strong>Tip: Keep headings sequential.</p>
  </body>
</html>`,
      css: `body { font-family: system-ui, sans-serif; padding: 20px; color: #111; }`,
      js: ``,
    },
    validate: (code, lang) => {
      const raw = cleanHtml(code.html);
      const doc = parseDoc(code.html);
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'Starts with <!DOCTYPE html> and non-empty <title>', 'يبدأ بـ <!DOCTYPE html> ويحتوي على <title> غير فارغ'),
          ok: /<!doctype\s+html>/i.test(raw) && Boolean(doc.querySelector('title')?.textContent?.trim()),
        },
        {
          label: msg(lang, 'Uses <h1> followed by <h2>', 'يستخدم عنوان <h1> متبوعاً بـ <h2>'),
          ok: Boolean(doc.querySelector('h1')?.textContent?.trim() && doc.querySelector('h2')?.textContent?.trim()),
        },
        {
          label: msg(lang, 'Properly closes <p> and <strong> tags', 'يغلق وسوم <p> و <strong> بشكل صحيح'),
          ok: Boolean(doc.querySelector('p')) && /<\/strong>/i.test(raw) && /<\/p>/i.test(raw),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
  {
    id: 'bug-html-semantics',
    kind: 'bughunt',
    difficulty: 'beginner',
    focusArea: 'html',
    targetLanguageId: 'html',
    targetChapterIds: ['html-ch-03', 'html-ch-04', 'html-ch-06'],
    targetLessonIds: ['html-03-01', 'html-03-02', 'html-04-01', 'html-06-01'],
    unlockChapterId: 'html-ch-03',
    relatedLessonId: 'html-03-02',
    title: {
      en: 'Bug #01 · Broken Semantic Hierarchy & Missing Alt',
      ar: 'خطأ #01 · تسلسل عناوين مكسور وغياب وصف alt',
    },
    summary: {
      en: 'The article starts with an <h4> instead of <h1>, omits the <main> and <article> landmarks, and drops image alt text.',
      ar: 'يبدأ المقال بوسم <h4> بدلاً من <h1> ويفتقد معلم <main> و <article> وسمة alt للصورة.',
    },
    goalBrief: {
      en: 'Wrap the article in <main><article>, promote the main title to <h1>, add descriptive alt="..." to <img>, and use a real <a href="..."> link.',
      ar: 'غلّف المحتوى داخل <main> و <article>، وحوّل العنوان الرئيسي إلى <h1>، وأضف alt="..." للصورة مع رابط <a href>.',
    },
    symptomOrCriteria: [
      { en: 'Wrap the primary article inside <main> and <article> with <h1>', ar: 'ضع المقال داخل <main> و <article> مع عنوان <h1>' },
      { en: 'Provide descriptive non-empty alt="..." text on the <img> element', ar: 'أضف سمة alt غير فارغة لوصف الصورة' },
      { en: 'Replace the placeholder span with a real <a href="..."> link', ar: 'استبدل العنصر الوهمي برابط <a href="..."> حقيقي' },
    ],
    starter: {
      html: `<div class="page-wrap">
  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='28'%3E%3Crect width='80' height='28' fill='%23111'/%3E%3C/svg%3E" />
  <!-- BUG 1: Skipped heading levels (h4 before h1) + missing <main>/<article> -->
  <h4>Web Accessibility Field Guide</h4>
  <p>Good markup gives assistive tools clear document structure.</p>
  <!-- BUG 2: Non-clickable span instead of <a href="..."> -->
  <span class="fake-link">Read W3C Spec</span>
</div>`,
      css: `.page-wrap { max-width: 460px; border: 1px solid #e7e7e7; padding: 20px; font-family: system-ui, sans-serif; }
.fake-link { text-decoration: underline; }`,
      js: `console.log('Run A11y Inspector to inspect landmarks, headings, and image alt attributes.');`,
    },
    validate: (code, lang) => {
      const doc = parseDoc(code.html);
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'Wraps content in <main> + <article> with non-empty <h1>', 'يغلف المحتوى داخل <main> و <article> مع عنوان <h1>'),
          ok: Boolean(doc.querySelector('main article h1')?.textContent?.trim()),
        },
        {
          label: msg(lang, 'Includes descriptive non-empty alt on <img>', 'يضيف سمة alt وصفية غير فارغة للصورة'),
          ok: Boolean(doc.querySelector('img[alt]:not([alt=""])')),
        },
        {
          label: msg(lang, 'Uses a real semantic <a href="..."> link', 'يستخدم رابطاً حقيقياً <a href="...">'),
          ok: Boolean(doc.querySelector('a[href]:not([href=""])')),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
  {
    id: 'bug-html-lists-tables',
    kind: 'bughunt',
    difficulty: 'beginner',
    focusArea: 'html',
    targetLanguageId: 'html',
    targetChapterIds: ['html-ch-05', 'html-ch-07', 'html-ch-08'],
    targetLessonIds: ['html-05-01', 'html-08-01', 'html-08-02'],
    unlockChapterId: 'html-ch-05',
    relatedLessonId: 'html-08-02',
    title: {
      en: 'Bug #01B · Fake Div List & Headerless Data Table',
      ar: 'خطأ #01B · قائمة div وهمية وجدول بلا رأس دلالي',
    },
    summary: {
      en: 'Bullet items are built from plain <div>s instead of <ul>/<li>, and the data table uses <td> inside the first row instead of <thead> and <th scope="col">.',
      ar: 'القائمة مبنية بوسوم <div> والجدول يستخدم <td> للعناوين بدلاً من <thead> و <th scope="col">.',
    },
    goalBrief: {
      en: 'Convert the bullet rows into a semantic <ul> with >= 2 <li> items, and add <thead> with <th scope="col"> column headers plus <tbody>.',
      ar: 'حوّل الأسطر لقائمة <ul> بعنصري <li> على الأقل، وأضف <thead> و <th scope="col"> و <tbody> للجدول.',
    },
    symptomOrCriteria: [
      { en: 'Use semantic <ul> with at least 2 <li> elements', ar: 'استخدم <ul> مع عنصري <li> على الأقل' },
      { en: 'Wrap column headers in <thead> with <th scope="col">', ar: 'ضع عناوين الأعمدة داخل <thead> بوسم <th scope="col">' },
      { en: 'Wrap data rows inside <tbody>', ar: 'ضع صفوف البيانات داخل <tbody>' },
    ],
    starter: {
      html: `<main>
  <h1>Track Schedule</h1>
  <!-- BUG 1: Fake div list -->
  <div class="fake-list">
    <div>• Semantic HTML5</div>
    <div>• Accessible Tables</div>
  </div>
  <!-- BUG 2: Missing <thead>, <th scope="col">, and <tbody> -->
  <table>
    <tr><td>Module</td><td>Duration</td></tr>
    <tr><td>HTML Tables</td><td>15 min</td></tr>
  </table>
</main>`,
      css: `table { border-collapse: collapse; width: 100%; margin-top: 12px; }
th, td { border: 1px solid #d4d4d4; padding: 6px 10px; text-align: left; }`,
      js: ``,
    },
    validate: (code, lang) => {
      const doc = parseDoc(code.html);
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'Uses semantic <ul> with >= 2 <li> items', 'يستخدم قائمة <ul> مع عنصري <li> على الأقل'),
          ok: doc.querySelectorAll('ul li').length >= 2,
        },
        {
          label: msg(lang, 'Uses <thead> with <th scope="col"> headers', 'يحتوي الجدول على <thead> و <th scope="col">'),
          ok: doc.querySelectorAll('thead th[scope="col"]').length >= 2,
        },
        {
          label: msg(lang, 'Wraps table data rows in <tbody>', 'يغلف صفوف البيانات داخل <tbody>'),
          ok: Boolean(doc.querySelector('tbody tr td')),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
  {
    id: 'bug-css-box-specificity',
    kind: 'bughunt',
    difficulty: 'beginner',
    focusArea: 'css',
    targetLanguageId: 'css',
    targetChapterIds: ['css-ch-01', 'css-ch-02'],
    targetLessonIds: ['css-01-02', 'css-01-03', 'css-02-01', 'css-02-02'],
    unlockChapterId: 'css-ch-01',
    relatedLessonId: 'css-02-02',
    title: {
      en: 'Bug #02A · Content-Box Overflow & ID Specificity Trap',
      ar: 'خطأ #02A · تمدد content-box وفخ أولوية المعرف #id',
    },
    summary: {
      en: 'The 320px card balloons beyond its container due to content-box padding, and #panel p overrides the .highlight class color.',
      ar: 'يتجاوز عرض البطاقة الحد بسبب content-box، ومُحدِّد #panel p يمنع تطبيق صنف .highlight.',
    },
    goalBrief: {
      en: 'Add box-sizing: border-box to .card, replace the heavy #panel p ID selector with a clean class selector so .highlight applies, and boost text contrast.',
      ar: 'أضف box-sizing: border-box للبطاقة، وأزل تعارض أولوية #panel p ليظهر لون .highlight بوضوح.',
    },
    symptomOrCriteria: [
      { en: 'Apply box-sizing: border-box on .card (or *)', ar: 'طبّق box-sizing: border-box على .card أو *' },
      { en: 'Remove the #panel p ID override so .highlight styles take effect', ar: 'أزل قاعدة #panel p الثقيلة لتعمل قاعدة .highlight' },
      { en: 'Set high-contrast #111111 text on light background', ar: 'اجعل لون النص داكناً #111111 على خلفية فاتحة لتباين واضح' },
    ],
    starter: {
      html: `<section id="panel">
  <article class="card">
    <h2>Box Model Card</h2>
    <p class="highlight">This summary should stand out clearly.</p>
  </article>
</section>`,
      css: `.card {
  /* BUG 1: content-box adds padding + border on top of width: 320px! */
  box-sizing: content-box;
  width: 320px;
  padding: 24px;
  border: 6px solid #111111;
}

/* BUG 2: High specificity (1,0,1) + low-contrast gray overrides .highlight! */
#panel p {
  color: #cccccc;
  font-weight: 400;
}

.highlight {
  color: #111111;
  font-weight: 700;
}`,
      js: `console.log('Compare total box width in Under the Hood -> Box Model & Specificity!');`,
    },
    validate: (code, lang) => {
      const css = cleanCss(code.css);
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'Applies box-sizing: border-box', 'يطبّق box-sizing: border-box'),
          ok: /box-sizing\s*:\s*border-box/i.test(css) && !/box-sizing\s*:\s*content-box/i.test(css),
        },
        {
          label: msg(lang, 'Removes #panel p ID selector override', 'يزيل قاعدة #panel p ذات الأولوية المرتفعة'),
          ok: !/#panel\s+p\s*\{/i.test(css),
        },
        {
          label: msg(lang, 'Keeps high-contrast color on .highlight', 'يحافظ على التباين العالي في .highlight'),
          ok: /\.highlight\s*\{[^}]*color\s*:\s*#(111|000)/i.test(css),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
  {
    id: 'bug-flexbox-nav',
    kind: 'bughunt',
    difficulty: 'beginner',
    focusArea: 'css',
    targetLanguageId: 'css',
    targetChapterIds: ['css-ch-01', 'css-ch-02', 'css-ch-03'],
    unlockChapterId: 'css-ch-03',
    relatedLessonId: 'css-03-02',
    title: {
      en: 'Bug #02 · Broken Flexbox Navigation & Invisible Button',
      ar: 'خطأ #02 · انهيار شريط Flexbox واختفاء نص الزر',
    },
    summary: {
      en: 'The header brand and links stack awkwardly on the left, overflow on mobile, and the CTA button text is nearly unreadable.',
      ar: 'يتكدس الشعار والروابط بشكل خاطئ دون محاذاة، والزر يعاني من تباين منخفض جداً.',
    },
    goalBrief: {
      en: 'Fix .topbar and .nav-links to align cleanly on one horizontal row with wrapping on narrow screens, and fix .cta-btn contrast.',
      ar: 'أصلح تخطيط Flexbox في .topbar و .nav-links وأضف flex-wrap مع تحسين تباين زر .cta-btn.',
    },
    symptomOrCriteria: [
      { en: 'Align .topbar items on one row (display: flex, justify-content: space-between, align-items: center)', ar: 'حاذي عناصر .topbar عبر display: flex و justify-content و align-items' },
      { en: 'Enable flex-wrap: wrap and gap on .nav-links so mobile does not overflow', ar: 'أضف flex-wrap: wrap و gap لمنع الفيض على الشاشات الضيقة' },
      { en: 'Ensure .cta-btn has high WCAG contrast (dark background with white text or vice versa)', ar: 'اجعل ألوان .cta-btn ذات تباين واضح (>= 4.5:1)' },
    ],
    starter: {
      html: `<header class="topbar">
  <strong class="logo">CodePath</strong>
  <nav class="nav-links" aria-label="Primary">
    <a href="#tracks">Tracks</a>
    <a href="#labs">Labs</a>
    <a href="#projects">Projects</a>
    <a href="#docs">Docs</a>
  </nav>
  <button class="cta-btn" type="button">Enroll Now</button>
</header>`,
      css: `.topbar {
  /* BUG 1: Missing display: flex, align-items, justify-content */
  display: block;
  border-bottom: 1px solid #e7e7e7;
  padding: 12px 16px;
}

.nav-links {
  display: flex;
  /* BUG 2: Missing gap and flex-wrap causes squished links on 375px Mobile! */
  white-space: nowrap;
}

.nav-links a {
  color: #111111;
  text-decoration: none;
}

.cta-btn {
  /* BUG 3: Light gray text on white background fails contrast! */
  background: #f5f5f5;
  color: #cccccc;
  border: 1px solid #e7e7e7;
  padding: 8px 14px;
  cursor: pointer;
}`,
      js: `console.log('Inspect Mobile (375px) + Accessibility Inspector to spot the layout and contrast bugs.');`,
    },
    validate: (code, lang) => {
      const css = cleanCss(code.css);
      const topbarBlock = css.match(/\.topbar\s*\{([^}]*)\}/)?.[1] || '';
      const navBlock = css.match(/\.nav-links\s*\{([^}]*)\}/)?.[1] || '';
      const ctaBlock = css.match(/\.cta-btn\s*\{([^}]*)\}/)?.[1] || '';
      const hasDarkBtn =
        (/#111|#000|black/i.test(ctaBlock) && /#fff|white/i.test(ctaBlock)) ||
        (!/#ccc|#d4d4|#e7e7/i.test(ctaBlock) && /color\s*:/i.test(ctaBlock) && /background/i.test(ctaBlock));
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, '.topbar uses Flexbox alignment (flex + justify-content + align-items)', '.topbar يستخدم display: flex و justify-content و align-items'),
          ok:
            /display\s*:\s*flex/i.test(topbarBlock) &&
            /justify-content\s*:/i.test(topbarBlock) &&
            /align-items\s*:/i.test(topbarBlock),
        },
        {
          label: msg(lang, '.nav-links allows wrapping (flex-wrap: wrap) with gap', '.nav-links يسمح بالالتفاف flex-wrap: wrap مع gap'),
          ok: /flex-wrap\s*:\s*wrap/i.test(navBlock) && /gap\s*:/i.test(navBlock),
        },
        {
          label: msg(lang, '.cta-btn passes readable high-contrast colors', 'زر .cta-btn يستخدم ألواناً ذات تباين واضح ومقروء'),
          ok: hasDarkBtn && !/color\s*:\s*#cccccc/i.test(ctaBlock),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
  {
    id: 'bug-js-arrays-logic',
    kind: 'bughunt',
    difficulty: 'beginner',
    focusArea: 'js',
    targetLanguageId: 'javascript',
    targetChapterIds: ['js-ch-01', 'js-ch-02'],
    targetLessonIds: ['js-01-01', 'js-02-01', 'js-02-02', 'js-02-03'],
    unlockChapterId: 'js-ch-01',
    relatedLessonId: 'js-02-02',
    title: {
      en: 'Bug #02B · Const Crash, Loose Equality & Broken Reduce',
      ar: 'خطأ #02B · تعديل const والمقارنة غير الصارمة وعطل reduce',
    },
    summary: {
      en: 'The discount total crashes on const reassignment, "0" == 0 passes loosely, and .reduce() returns NaN on empty carts without an initial 0.',
      ar: 'ينهار الحساب بسبب تعديل const، والمقارنة == تعطي نتائج خاطئة، و reduce تفشل مع السلة الفارغة.',
    },
    goalBrief: {
      en: 'Switch const total to let (or use .reduce(..., 0)), replace == with ===, and return items.map(...) values properly.',
      ar: 'استخدم let أو reduce بقيمة أولية 0، واستبدل == بـ ===، وأعد القيمة من .map() بشكل صحيح.',
    },
    symptomOrCriteria: [
      { en: 'Use strict equality === instead of loose ==', ar: 'استخدم المقارنة الصارمة === بدلاً من ==' },
      { en: 'Pass explicit initial value 0 as second argument to .reduce(..., 0)', ar: 'مرّر القيمة الأولية 0 كمعامل ثانٍ لـ .reduce()' },
      { en: 'Avoid reassigning const variables (use let or pure expressions)', ar: 'تجنب إعادة إسناد const واستخدم let أو تعبيراً صافياً' },
    ],
    starter: {
      html: `<main class="box">
  <h1>Cart Summary</h1>
  <pre id="summary">Running...</pre>
</main>`,
      css: `.box { max-width: 380px; border: 1px solid #e7e7e7; padding: 18px; font-family: system-ui, sans-serif; }`,
      js: `const prices = [12, 18, 25];
const mode = '0';

// BUG 1: Loose equality treats '0' == 0 as true!
const isFree = mode == 0;

// BUG 2: Reassigning const throws TypeError!
const total = 0;
total = prices.reduce((sum, p) => sum + p); // BUG 3: Missing initial value 0!

document.getElementById('summary').textContent = 'Total: $' + total + ' | Free: ' + isFree;
console.log('Computed:', total, isFree);`,
    },
    validate: (code, lang) => {
      const j = cleanJs(code.js);
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'Uses strict equality === instead of ==', 'يستخدم === بدلاً من =='),
          ok: /===/.test(j) && !/[^=!]==[^=]/.test(j),
        },
        {
          label: msg(lang, 'Passes initial 0 to .reduce(..., 0)', 'يمرّر القيمة الابتدائية 0 إلى .reduce()'),
          ok: /\.reduce\s*\([\s\S]*,\s*0\s*\)/.test(j),
        },
        {
          label: msg(lang, 'No const reassignment on total', 'لا يعيد تعيين متغير const'),
          ok: !/\bconst\s+total\s*=[\s\S]*\btotal\s*=/.test(j),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
  {
    id: 'bug-counter-form',
    kind: 'bughunt',
    difficulty: 'beginner',
    focusArea: 'js',
    targetLanguageId: 'javascript',
    targetChapterIds: ['js-ch-01', 'js-ch-02', 'js-ch-03'],
    unlockChapterId: 'js-ch-03',
    relatedLessonId: 'js-03-03',
    title: {
      en: 'Bug #03 · Page-Reloading Form & Broken Selector',
      ar: 'خطأ #03 · إعادة تحميل النموذج وفشل المحدد',
    },
    summary: {
      en: 'Submitting the note form wipes the preview page instead of adding an item, and the item counter never updates.',
      ar: 'إرسال النموذج يعيد تحميل الإطار ويمسح الملاحظات، والعدّاد يتعطل بسبب خطأ برمجي.',
    },
    goalBrief: {
      en: 'Fix the submit handler to call preventDefault(), repair the wrong element selector and const reassignment, and trim empty input.',
      ar: 'أضف e.preventDefault()، وأصلح المحدد الخاطئ وتعديل const، وتحقق من .trim().',
    },
    symptomOrCriteria: [
      { en: 'Call e.preventDefault() inside the submit event listener', ar: 'استدعِ preventDefault() داخل حدث الإرسال' },
      { en: 'Change const count to let count and target #noteCount accurately', ar: 'حوّل const count إلى let count وحدّد #noteCount بدقة' },
      { en: 'Trim input and ignore empty submissions', ar: 'نظّف الإدخال عبر .trim() وامنع الإرسال الفارغ' },
    ],
    starter: {
      html: `<main class="panel">
  <h2>Quick Notes (<span id="noteCount">0</span>)</h2>
  <form id="noteForm">
    <label for="noteInput">New Note</label>
    <input id="noteInput" type="text" placeholder="Write a note..." />
    <button type="submit">Add Note</button>
  </form>
  <ul id="noteList"></ul>
</main>`,
      css: `.panel { max-width: 420px; border: 1px solid #e7e7e7; padding: 18px; font-family: system-ui, sans-serif; }
form { display: flex; gap: 8px; margin: 12px 0; flex-wrap: wrap; }
input { flex: 1; padding: 8px; border: 1px solid #d4d4d4; }
button { background: #111; color: #fff; border: 0; padding: 8px 14px; cursor: pointer; }`,
      js: `const form = document.querySelector('#noteForm');
const input = document.querySelector('#noteInput');
// BUG 1: Wrong ID selector (#notes-count instead of #noteCount)
const countEl = document.querySelector('#notes-count');
const listEl = document.querySelector('#noteList');

// BUG 2: Trying to increment a const throws TypeError!
const count = 0;

form.addEventListener('submit', function(e) {
  // BUG 3: Missing e.preventDefault() + .trim() validation
  const text = input.value;
  const li = document.createElement('li');
  li.textContent = text;
  listEl.appendChild(li);
  count = count + 1;
  countEl.textContent = count;
  input.value = '';
});`,
    },
    validate: (code, lang) => {
      const j = cleanJs(code.js);
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'Uses #noteCount selector accurately', 'يستخدم المحدد الصحيح #noteCount'),
          ok: /#noteCount\b/.test(j) && !/#notes-count/.test(j),
        },
        {
          label: msg(lang, 'Declares count with let (mutable)', 'يعرّف count باستخدام let ليسمح بالتحديث'),
          ok: /\blet\s+count\s*=/.test(j),
        },
        {
          label: msg(lang, 'Calls preventDefault() and guards empty input with .trim()', 'يستدعي preventDefault() ويتحقق بـ .trim()'),
          ok: /\.preventDefault\s*\(\s*\)/.test(j) && /\.trim\s*\(\s*\)/.test(j) && /\bif\s*\(/.test(j),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
  {
    id: 'bug-async-fetch',
    kind: 'bughunt',
    difficulty: 'intermediate',
    focusArea: 'js',
    targetLanguageId: 'javascript',
    targetChapterIds: ['js-ch-04', 'js-ch-05', 'react-ch-05', 'backend-ch-01'],
    unlockChapterId: 'js-ch-04',
    relatedLessonId: 'js-04-03',
    title: {
      en: 'Bug #04 · Frozen Spinner & Unchecked fetch() Failure',
      ar: 'خطأ #04 · تجمد مؤشر التحميل وإهمال أخطاء fetch()',
    },
    summary: {
      en: 'When the API returns 500 or Slow 3G fails, the UI stays stuck on "Loading..." forever and throws an unhandled promise rejection.',
      ar: 'عند عودة خطأ 500 أو فشل الشبكة يتجمد مؤشر التحميل للأبد ولا يتم عرض رسالة خطأ واضحة.',
    },
    goalBrief: {
      en: 'Wrap fetch("/api/courses") inside try/catch/finally, throw if !res.ok, and test resilience with Network Throttle set to 500 Error!',
      ar: 'ضع fetch("/api/courses") داخل try/catch/finally وتحقق من !res.ok ثم اختبره عبر محاكي خطأ 500 في DevTools.',
    },
    symptomOrCriteria: [
      { en: 'Check if (!res.ok) and throw new Error(...) on HTTP 404/500', ar: 'افحص !res.ok وارمِ خطأ عند فشل الاستجابة' },
      { en: 'Wrap await fetch + res.json() inside try { ... } catch (err) { ... }', ar: 'احمِ الطلب بـ try { ... } catch لإظهار الخطأ' },
      { en: 'Reset loading indicator or status in catch / finally', ar: 'أوقف حالة التحميل في finally أو catch وأعد تفعيل الزر' },
    ],
    starter: {
      html: `<section class="widget">
  <h2>Course Status Feed</h2>
  <button id="loadBtn" type="button">Fetch Courses</button>
  <p id="statusText">Idle</p>
  <pre id="output"></pre>
</section>`,
      css: `.widget { max-width: 440px; border: 1px solid #e7e7e7; padding: 18px; font-family: system-ui, sans-serif; }
button { background: #111; color: #fff; border: 0; padding: 8px 14px; cursor: pointer; }
button:disabled { opacity: 0.5; cursor: wait; }
pre { background: #f5f5f5; border: 1px solid #e7e7e7; padding: 10px; font-size: 12px; }`,
      js: `const btn = document.getElementById('loadBtn');
const statusEl = document.getElementById('statusText');
const outEl = document.getElementById('output');

btn.addEventListener('click', async function() {
  btn.disabled = true;
  statusEl.textContent = 'Loading...';

  // BUG: No try/catch/finally and ignores !res.ok!
  // Switch DevTools Network Failure to "500 Error" and click "Fetch Courses" to reproduce.
  const res = await fetch('/api/courses');
  const data = await res.json();
  outEl.textContent = JSON.stringify(data, null, 2);
  statusEl.textContent = 'Loaded';
  btn.disabled = false;
});`,
    },
    validate: (code, lang) => {
      const j = cleanJs(code.js);
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'Guards HTTP status with if (!res.ok)', 'يتحقق من حالة الاستجابة عبر if (!res.ok)'),
          ok: /if\s*\(\s*!\s*res\.ok\s*\)/.test(j) && /throw\s+new\s+Error/.test(j),
        },
        {
          label: msg(lang, 'Catches network/HTTP errors cleanly inside try/catch', 'يعالج الأخطاء داخل try { ... } catch'),
          ok: /\btry\s*\{[\s\S]*await\s+fetch[\s\S]*\}\s*catch\s*\(/i.test(j),
        },
        {
          label: msg(lang, 'Restores button/loading state in finally or catch', 'يعيد تفعيل الزر وإنهاء التحميل في finally أو catch'),
          ok: /\bfinally\s*\{[\s\S]*disabled\s*=\s*false/.test(j) || /catch[\s\S]*disabled\s*=\s*false/.test(j),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
  {
    id: 'bug-grid-sticky',
    kind: 'bughunt',
    difficulty: 'intermediate',
    focusArea: 'css',
    targetLanguageId: 'css',
    targetChapterIds: ['css-ch-04', 'css-ch-05'],
    unlockChapterId: 'css-ch-04',
    relatedLessonId: 'css-04-02',
    title: {
      en: 'Bug #05 · Overflowing Fixed Grid & Broken Sticky Header',
      ar: 'خطأ #05 · فيض شبكة Grid وتعطل الشريط اللاصق Sticky',
    },
    summary: {
      en: 'The 3-column grid overflows mobile viewports horizontally, and overflow: hidden on .page-shell disables position: sticky.',
      ar: 'أعمدة الشبكة الثابتة بالبكسل تسبب تمرير أفقي على الهاتف، و overflow: hidden يعطل position: sticky.',
    },
    goalBrief: {
      en: 'Replace fixed 240px grid tracks with auto-fit minmax(), remove overflow: hidden from .page-shell, and ensure box-sizing: border-box.',
      ar: 'استبدل العرض الثابت بـ repeat(auto-fit, minmax(...))، وأزل overflow: hidden من .page-shell.',
    },
    symptomOrCriteria: [
      { en: 'Use responsive repeat(auto-fit, minmax(..., 1fr)) or media query on .grid', ar: 'استخدم repeat(auto-fit, minmax(..., 1fr)) للشبكة المتجاوبة' },
      { en: 'Remove overflow: hidden from .page-shell so sticky works', ar: 'أزل overflow: hidden عن الحاوية الأب حتى يعمل sticky' },
      { en: 'Set position: sticky; top: 0 on .sticky-bar', ar: 'اضبط position: sticky و top: 0 على .sticky-bar' },
    ],
    starter: {
      html: `<div class="page-shell">
  <header class="sticky-bar">Sticky Catalog Bar</header>
  <section class="grid">
    <article class="tile">Module 01</article>
    <article class="tile">Module 02</article>
    <article class="tile">Module 03</article>
    <article class="tile">Module 04</article>
  </section>
</div>`,
      css: `.page-shell {
  /* BUG 1: overflow: hidden breaks position: sticky descendants! */
  overflow: hidden;
  padding: 12px;
  font-family: system-ui, sans-serif;
}

.sticky-bar {
  position: sticky;
  top: 0;
  background: #111111;
  color: #ffffff;
  padding: 10px 14px;
  margin-bottom: 16px;
}

.grid {
  display: grid;
  /* BUG 2: Rigid 3x240px columns overflow Mobile (375px)! */
  grid-template-columns: 240px 240px 240px;
  gap: 12px;
}

.tile {
  border: 1px solid #d4d4d4;
  padding: 32px 14px;
  background: #f5f5f5;
}`,
      js: ``,
    },
    validate: (code, lang) => {
      const css = cleanCss(code.css);
      const shellBlock = css.match(/\.page-shell\s*\{([^}]*)\}/)?.[1] || '';
      const stickyBlock = css.match(/\.sticky-bar\s*\{([^}]*)\}/)?.[1] || '';
      const gridBlock = css.match(/\.grid\s*\{([^}]*)\}/)?.[1] || '';
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'Removes overflow: hidden from .page-shell', 'يزيل overflow: hidden من .page-shell'),
          ok: !/overflow\s*:\s*hidden/i.test(shellBlock),
        },
        {
          label: msg(lang, 'Keeps position: sticky and top: 0 on .sticky-bar', 'يحافظ على position: sticky و top: 0'),
          ok: /position\s*:\s*sticky/i.test(stickyBlock) && /top\s*:\s*0/i.test(stickyBlock),
        },
        {
          label: msg(lang, 'Uses responsive auto-fit/minmax or 1fr tracks in .grid', 'يستخدم أعمدة مرنة مثل auto-fit و minmax أو 1fr'),
          ok: /(auto-fit|auto-fill|1fr)/i.test(gridBlock) && !/240px\s+240px\s+240px/i.test(gridBlock),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
  {
    id: 'bug-a11y-modal',
    kind: 'bughunt',
    difficulty: 'intermediate',
    focusArea: 'html',
    targetLanguageId: 'html',
    targetChapterIds: ['html-ch-09', 'html-ch-10', 'html-ch-11', 'html-ch-12'],
    unlockChapterId: 'html-ch-09',
    relatedLessonId: 'html-09-02',
    title: {
      en: 'Bug #06 · Inaccessible Form & Non-Semantic Clickable Div',
      ar: 'خطأ #06 · نموذج غير متاح وزر مصمم بوسم div',
    },
    summary: {
      en: 'Screen readers skip the fake div button, images lack descriptions, and form fields have no associated labels.',
      ar: 'قارئات الشاشة تتجاهل الزر المبني بـ div، والصورة تفتقد alt، وحقول الإدخال بلا label مرتبط.',
    },
    goalBrief: {
      en: 'Replace the clickable <div onclick> with a native <button>, add alt="..." to <img>, pair <label for="..."> to <input id="...">, and wrap in <main>.',
      ar: 'استبدل div القابل للنقر بـ <button>، وأضف alt للصورة، واربط <label for> بحقل الإدخال داخل <main>.',
    },
    symptomOrCriteria: [
      { en: 'Replace <div onclick> with a real <button type="button">', ar: 'استبدل <div onclick> بـ <button> حقيقي' },
      { en: 'Pair <label for="userEmail"> with <input id="userEmail">', ar: 'اربط <label for="userEmail"> بحقل <input id="userEmail">' },
      { en: 'Add descriptive alt="..." to <img> inside <main>', ar: 'أضف سمة alt وصفية للصورة داخل <main>' },
    ],
    starter: {
      html: `<div class="box">
  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='24'%3E%3Crect width='64' height='24' fill='%23111'/%3E%3C/svg%3E" />
  <h4>Newsletter Signup</h4>
  <input id="userEmail" type="email" placeholder="you@domain.com" />
  <div class="fake-btn" onclick="console.log('Clicked div!')">Subscribe</div>
</div>`,
      css: `.box { max-width: 380px; border: 1px solid #e7e7e7; padding: 18px; font-family: system-ui, sans-serif; display: grid; gap: 10px; }
.fake-btn, button { background: #111; color: #fff; border: 0; padding: 8px 14px; text-align: center; cursor: pointer; }
input { padding: 8px; border: 1px solid #d4d4d4; }`,
      js: ``,
    },
    validate: (code, lang) => {
      const doc = parseDoc(code.html);
      const htmlClean = cleanHtml(code.html);
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'Wraps content inside semantic <main> with <h1> or <h2>', 'يغلف المحتوى داخل <main> مع عنوان صحيح'),
          ok: Boolean(doc.querySelector('main') && doc.querySelector('h1, h2')),
        },
        {
          label: msg(lang, 'Uses native <button> instead of <div onclick>', 'يستخدم <button> أصلياً بدلاً من <div onclick>'),
          ok: Boolean(doc.querySelector('button')?.textContent?.trim()) && !/<div[^>]*onclick/i.test(htmlClean),
        },
        {
          label: msg(lang, 'Has <img alt="..."> and paired <label for="...">', 'يضيف alt للصورة ويربط <label for="..."> بالحقل'),
          ok:
            Boolean(doc.querySelector('img[alt]:not([alt=""])')) &&
            Boolean(doc.querySelector('label[for]')) &&
            Boolean(doc.querySelector('input[id]')),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
  {
    id: 'bug-http-crud',
    kind: 'bughunt',
    difficulty: 'intermediate',
    focusArea: 'js',
    targetLanguageId: 'backend',
    targetChapterIds: ['backend-ch-01', 'backend-ch-02', 'backend-ch-05', 'react-ch-05'],
    unlockChapterId: 'backend-ch-01',
    relatedLessonId: 'backend-02-02',
    title: {
      en: 'Bug #07 · Malformed POST Request & Missing JSON Header',
      ar: 'خطأ #07 · طلب POST ناقص الترويسة وتحويل JSON',
    },
    summary: {
      en: 'The client submits a new record without specifying method: "POST", Content-Type: application/json, JSON.stringify body, or HTTP error checking.',
      ar: 'يرسل العميل بيانات جديدة دون تحديد method: "POST" أو ترويسة JSON أو JSON.stringify أو التحقق من res.ok.',
    },
    goalBrief: {
      en: 'Fix submitNote() to send method: "POST", set "Content-Type": "application/json", pass JSON.stringify({ title }), and check if (!res.ok).',
      ar: 'أصلح دالة submitNote لإرسال method: "POST" وترويسة Content-Type وتحويل البيانات عبر JSON.stringify وفحص !res.ok.',
    },
    symptomOrCriteria: [
      { en: 'Configure fetch("/api/notes", { method: "POST", ... })', ar: 'اضبط fetch("/api/notes", { method: "POST", ... })' },
      { en: 'Include "Content-Type": "application/json" header and JSON.stringify body', ar: 'أضف ترويسة Content-Type: application/json وجسم JSON.stringify' },
      { en: 'Check if (!res.ok) and wrap in try/catch error recovery', ar: 'تحقق من !res.ok وعالج الأخطاء داخل try/catch' },
    ],
    starter: {
      html: `<main class="api-form">
  <h1>Create Course Note</h1>
  <label for="noteTitle">Title</label>
  <input id="noteTitle" type="text" value="Express Middleware" />
  <button id="saveBtn" type="button">POST /api/notes</button>
  <p id="statusBox">Ready</p>
</main>`,
      css: `.api-form { max-width: 420px; border: 1px solid #e7e7e7; padding: 18px; font-family: system-ui, sans-serif; display: grid; gap: 10px; }
input { padding: 8px; border: 1px solid #d4d4d4; }
button { background: #111; color: #fff; border: 0; padding: 9px 14px; cursor: pointer; }`,
      js: `const btn = document.getElementById('saveBtn');
const input = document.getElementById('noteTitle');
const statusEl = document.getElementById('statusBox');

async function submitNote() {
  const title = input.value.trim();
  // BUG: Defaults to GET, sends raw object without JSON.stringify/headers, and ignores !res.ok
  const res = await fetch('/api/notes', {
    body: { title }
  });
  const data = await res.json();
  statusEl.textContent = 'Saved: ' + JSON.stringify(data);
}

btn.addEventListener('click', submitNote);`,
    },
    validate: (code, lang) => {
      const j = cleanJs(code.js);
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'Uses method: "POST" in fetch options', 'يحدد method: "POST" في خيارات fetch'),
          ok: /method\s*:\s*['"]POST['"]/i.test(j),
        },
        {
          label: msg(lang, 'Sends Content-Type: application/json and JSON.stringify()', 'يرسل ترويسة application/json ويستخدم JSON.stringify()'),
          ok: /application\/json/i.test(j) && /JSON\.stringify\s*\(/.test(j),
        },
        {
          label: msg(lang, 'Checks if (!res.ok) inside try/catch', 'يفحص !res.ok داخل try/catch'),
          ok: /!\s*res\.ok/.test(j) && /\btry\s*\{[\s\S]*\}\s*catch\b/.test(j),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
  {
    id: 'bug-react-props-state',
    kind: 'bughunt',
    difficulty: 'intermediate',
    focusArea: 'js',
    runtimeLanguage: 'tsx',
    targetLanguageId: 'react',
    targetChapterIds: ['react-ch-01', 'react-ch-02', 'react-ch-03'],
    targetLessonIds: ['react-01-02', 'react-02-01', 'react-02-04'],
    unlockChapterId: 'react-ch-01',
    relatedLessonId: 'react-02-01',
    title: {
      en: 'Bug #08 · React State Mutation & Missing Key Prop',
      ar: 'خطأ #08 · تعديل حالة React مباشرة وغياب key',
    },
    summary: {
      en: 'Calling tasks.push() mutates state in place so React skips re-rendering, and .map() omits the key prop and TypeScript interface.',
      ar: 'استخدام tasks.push() يعدّل المصفوفة مباشرة فلا يعيد React الرسم، وقائمة .map() تفتقد key والأنواع.',
    },
    goalBrief: {
      en: 'Define a TypeScript interface TaskItem, update state immutably via setTasks((prev) => [...prev, newItem]), and pass key={item.id} inside .map().',
      ar: 'عرّف interface TaskItem، وحدّث الحالة عبر [...prev, newItem] مع تمرير key={item.id} في .map().',
    },
    symptomOrCriteria: [
      { en: 'Define TypeScript interface/type for task items', ar: 'عرّف interface أو type لعناصر المهام' },
      { en: 'Replace .push() mutation with immutable array spread [...prev, ...]', ar: 'استبدل .push() بتحديث غير قابل للتعديل [...prev, ...]' },
      { en: 'Include key={...} on mapped <li> elements', ar: 'أضف سمة key={...} لعناصر <li> داخل .map()' },
    ],
    starter: {
      html: ``,
      css: `.board { max-width: 380px; border: 1px solid #e7e7e7; padding: 18px; }`,
      js: `// BUG 1: Add TypeScript interface TaskItem { id: number; label: string; }
function App() {
  const [tasks, setTasks] = useState([{ id: 1, label: 'Read JSX chapter' }]);

  function addTask() {
    // BUG 2: Mutating state directly with .push() breaks React re-render!
    tasks.push({ id: Date.now(), label: 'Practice hooks' });
    setTasks(tasks);
  }

  return (
    <main className="board">
      <h1>Sprint Board ({tasks.length})</h1>
      <button type="button" onClick={addTask}>Add Task</button>
      <ul>
        {/* BUG 3: Missing key prop on list items */}
        {tasks.map((item) => (
          <li>{item.label}</li>
        ))}
      </ul>
    </main>
  );
}`,
    },
    validate: (code, lang) => {
      const j = cleanJs(code.js);
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'Defines TypeScript interface or type', 'يعرّف interface أو type للبيانات'),
          ok: /\b(interface|type)\s+\w+/.test(j),
        },
        {
          label: msg(lang, 'Updates state immutably with spread [...prev, ...] (no .push)', 'يحدّث الحالة بـ [...prev, ...] دون .push()'),
          ok: !/\.push\s*\(/.test(j) && /\[\s*\.\.\./.test(j) && /setTasks\s*\(/.test(j),
        },
        {
          label: msg(lang, 'Provides key={...} inside .map()', 'يمرّر key={...} داخل .map()'),
          ok: /\.map\s*\([\s\S]*key\s*=\s*\{/.test(j),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
  {
    id: 'bug-react-effect-async',
    kind: 'bughunt',
    difficulty: 'intermediate',
    focusArea: 'js',
    runtimeLanguage: 'tsx',
    targetLanguageId: 'react',
    targetChapterIds: ['react-ch-04', 'react-ch-05'],
    targetLessonIds: ['react-03-02', 'react-05-01', 'react-05-03'],
    unlockChapterId: 'react-ch-04',
    relatedLessonId: 'react-05-01',
    title: {
      en: 'Bug #09 · Unbounded useEffect Loop & Missing Async Error State',
      ar: 'خطأ #09 · حلقة useEffect لا نهائية وغياب حالة الخطأ',
    },
    summary: {
      en: 'useEffect runs without a dependency array [] causing repeated execution on every render, and async loading omits error/res.ok state handling.',
      ar: 'يعمل useEffect بدون مصفوفة اعتماديات [] مما يسبب تكرار التنفيذ، ويغيب معالجة الخطأ و res.ok.',
    },
    goalBrief: {
      en: 'Add the dependency array [] to useEffect, guard !res.ok inside try/catch, and render a clear error or loading state in JSX.',
      ar: 'أضف مصفوفة الاعتماديات [] إلى useEffect، وافحص !res.ok داخل try/catch مع عرض حالة الخطأ والتحميل.',
    },
    symptomOrCriteria: [
      { en: 'Pass dependency array [] as second argument to useEffect(..., [])', ar: 'مرّر مصفوفة الاعتماديات [] كمعامل ثانٍ لـ useEffect' },
      { en: 'Check !res.ok inside try/catch for async fetch', ar: 'افحص !res.ok داخل try/catch' },
      { en: 'Store and render error state in JSX', ar: 'احفظ حالة error واعرضها في JSX' },
    ],
    starter: {
      html: ``,
      css: `.feed { max-width: 400px; border: 1px solid #e7e7e7; padding: 18px; }`,
      js: `type Status = 'loading' | 'ready' | 'error';

function App() {
  const [status, setStatus] = useState<Status>('loading');
  const [items, setItems] = useState<string[]>([]);

  useEffect(() => {
    async function load() {
      // BUG 1: Missing try/catch and !res.ok error handling
      const res = await fetch('/api/tracks');
      const data = await res.json();
      setItems(Array.isArray(data) ? data : ['HTML5', 'CSS3']);
      setStatus('ready');
    }
    load();
  }); // BUG 2: Missing dependency array []!

  return (
    <main className="feed">
      <h1>Tracks ({status})</h1>
      <ul>{items.map((x, i) => <li key={i}>{x}</li>)}</ul>
    </main>
  );
}`,
    },
    validate: (code, lang) => {
      const j = cleanJs(code.js);
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'Adds dependency array [...] to useEffect', 'يضيف مصفوفة اعتماديات [...] إلى useEffect'),
          ok: /useEffect\s*\([\s\S]*,\s*\[[^\]]*\]\s*\)/.test(j),
        },
        {
          label: msg(lang, 'Checks if (!res.ok) and wraps fetch in try/catch', 'يفحص !res.ok ويحمي fetch بـ try/catch'),
          ok: /!\s*res\.ok/.test(j) && /\btry\s*\{[\s\S]*\}\s*catch\b/.test(j),
        },
        {
          label: msg(lang, 'Sets error state in catch block', 'يحدّث حالة الخطأ داخل catch'),
          ok: /catch\s*\([^)]*\)\s*\{[\s\S]*set\w+\s*\(/.test(j),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
  {
    id: 'bug-sql-injection',
    kind: 'bughunt',
    difficulty: 'advanced',
    focusArea: 'js',
    runtimeLanguage: 'typescript',
    targetLanguageId: 'backend',
    targetChapterIds: ['backend-ch-03', 'backend-ch-04', 'backend-ch-05'],
    targetLessonIds: ['backend-03-02', 'backend-04-03', 'backend-05-01'],
    unlockChapterId: 'backend-ch-03',
    relatedLessonId: 'backend-04-03',
    title: {
      en: 'Bug #10 · SQL Injection Interpolation & Missing 404 Guard',
      ar: 'خطأ #10 · ثغرة حقن SQL وغياب حراسة 404',
    },
    summary: {
      en: 'The Express route interpolates req.params.id directly into SQL strings instead of $1 placeholders and never returns 404 when no row matches.',
      ar: 'يدمج المسار req.params.id مباشرة في نص SQL بدلاً من المعامل $1 ولا يعيد 404 عند عدم وجود السجل.',
    },
    goalBrief: {
      en: 'Replace template literal interpolation with parameterized db.query("SELECT * FROM courses WHERE id = $1", [req.params.id]) and return res.status(404) if rows.length === 0.',
      ar: 'استبدل دمج النص باستعلام معاملات $1 عبر db.query(..., [req.params.id]) وأعد 404 عند فراغ النتائج.',
    },
    symptomOrCriteria: [
      { en: 'Use parameterized $1 placeholder with [req.params.id] array argument', ar: 'استخدم المعامل $1 مع مصفوفة [req.params.id]' },
      { en: 'Remove unsafe ${req.params.id} template interpolation from SQL string', ar: 'أزل دمج ${req.params.id} من نص استعلام SQL' },
      { en: 'Return res.status(404).json(...) when no matching row exists', ar: 'أعد res.status(404).json(...) عند غياب الصف' },
    ],
    starter: {
      html: ``,
      css: ``,
      js: `const app = express();
db.query('CREATE TABLE IF NOT EXISTS courses (id INT PRIMARY KEY, title TEXT)');
db.query("INSERT INTO courses (id, title) VALUES (1, 'HTML5'), (2, 'SQL Safety')");

app.get('/api/courses/:id', async (req, res) => {
  // BUG 1: Direct string interpolation allows SQL Injection!
  const result = await db.query(\`SELECT * FROM courses WHERE id = \${req.params.id}\`);
  // BUG 2: Missing 404 check when result.rows.length === 0
  res.json(result.rows[0]);
});`,
    },
    validate: (code, lang) => {
      const j = cleanJs(code.js);
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'Removes ${...} interpolation from SQL query string', 'يزيل دمج المتغيرات ${...} من نص SQL'),
          ok: !/db\.query\s*\(\s*`[^`]*\$\{/.test(j),
        },
        {
          label: msg(lang, 'Uses parameterized $1 placeholder and [req.params.id]', 'يستخدم المعامل $1 ومصفوفة [req.params.id]'),
          ok: /\$1/.test(j) && /db\.query\s*\([^,]+,\s*\[[^\]]*req\.params\.id[^\]]*\]/.test(j),
        },
        {
          label: msg(lang, 'Returns 404 JSON when rows are empty', 'يعيد رمز 404 عند عدم العثور على السجل'),
          ok: /status\s*\(\s*404\s*\)/.test(j),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
];

// ============================================================================
// 3. BLANK-CANVAS MINI PROJECTS
// ============================================================================
export const miniProjectChallenges: SandboxChallengeSpec[] = [
  {
    id: 'proj-html-starter-bio',
    kind: 'project',
    difficulty: 'beginner',
    focusArea: 'html',
    targetLanguageId: 'html',
    targetChapterIds: ['html-ch-01', 'html-ch-02'],
    targetLessonIds: ['html-01-01', 'html-01-02', 'html-02-01', 'html-02-02'],
    unlockChapterId: 'html-ch-01',
    relatedLessonId: 'html-02-01',
    title: {
      en: 'Mini Project #00A · First Valid HTML5 Profile Document',
      ar: 'مشروع مصغر #00A · أول مستند HTML5 سليم ومنسق',
    },
    summary: {
      en: 'Author a valid HTML5 document from scratch with <!DOCTYPE html>, <title>, sequential headings <h1>/<h2>, and formatted <p> text.',
      ar: 'أنشئ مستند HTML5 صحيحاً من الصفر يحتوي على <!DOCTYPE html> و <title> وتسلسل عناوين <h1> و <h2>.',
    },
    goalBrief: {
      en: 'Write a complete document starting with <!DOCTYPE html>, a <head> with <title>, and a <body> with <h1>, <h2>, <p>, and <strong> or <em>.',
      ar: 'اكتب مستنداً كاملاً يبدأ بـ <!DOCTYPE html> مع <title> و <h1> و <h2> وفقرات <p> وتنسيق <strong> أو <em>.',
    },
    symptomOrCriteria: [
      { en: 'Include <!DOCTYPE html>, <head>, and non-empty <title>', ar: 'أضف <!DOCTYPE html> و <head> و <title> غير فارغ' },
      { en: 'Use <h1> for your name/title and <h2> for a section heading', ar: 'استخدم <h1> للعنوان الرئيسي و <h2> لعنوان القسم' },
      { en: 'Write at least two <p> paragraphs with <strong> or <em>', ar: 'اكتب فقرتي <p> على الأقل مع <strong> أو <em>' },
    ],
    starter: {
      html: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <!-- Add <title> -->
  </head>
  <body>
    <!-- Add <h1>, <h2>, and <p> paragraphs with <strong> or <em> -->
  </body>
</html>`,
      css: `body { max-width: 600px; margin: 0 auto; padding: 20px; font-family: system-ui, sans-serif; color: #111; }`,
      js: ``,
    },
    validate: (code, lang) => {
      const raw = cleanHtml(code.html);
      const doc = parseDoc(code.html);
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'Has <!DOCTYPE html> and non-empty <title>', 'يحتوي على <!DOCTYPE html> و <title> غير فارغ'),
          ok: /<!doctype\s+html>/i.test(raw) && Boolean(doc.querySelector('title')?.textContent?.trim()),
        },
        {
          label: msg(lang, 'Includes both <h1> and <h2> headings', 'يحتوي على عنواني <h1> و <h2>'),
          ok: Boolean(doc.querySelector('h1')?.textContent?.trim() && doc.querySelector('h2')?.textContent?.trim()),
        },
        {
          label: msg(lang, 'Contains >= 2 <p> tags and inline <strong> or <em>', 'يتضمن فقرتي <p> مع <strong> أو <em>'),
          ok: doc.querySelectorAll('p').length >= 2 && Boolean(doc.querySelector('strong, em')),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
  {
    id: 'proj-semantic-article',
    kind: 'project',
    difficulty: 'beginner',
    focusArea: 'html',
    targetLanguageId: 'html',
    targetChapterIds: ['html-ch-03', 'html-ch-04', 'html-ch-05', 'html-ch-06', 'html-ch-07', 'html-ch-08'],
    unlockChapterId: 'html-ch-03',
    relatedLessonId: 'html-06-03',
    title: {
      en: 'Mini Project #00 · Accessible Semantic Feature Page',
      ar: 'مشروع مصغر #00 · صفحة مقالة دلالية متاحة',
    },
    summary: {
      en: 'Build a clean HTML5 document with landmarks, navigation links, an illustrated figure with alt text, and a structured footer.',
      ar: 'صمّم صفحة HTML5 دلالية متكاملة بالمعالم والروابط وصورة داخل figure وتذييل منظم.',
    },
    goalBrief: {
      en: 'From a minimal starter, compose <header> with <nav> links, <main> containing <article> + <h1>, a <figure> with <img alt="..."> and <figcaption>, and <footer>.',
      ar: 'أنشئ <header> مع روابط <nav>، ومحتوى <main> يضم <article> و <h1>، مع <figure> و <img alt> و <figcaption> و <footer>.',
    },
    symptomOrCriteria: [
      { en: 'Include <header>, <nav> (>= 2 links), <main>, and <footer> landmarks', ar: 'أضف معالم <header> و <nav> و <main> و <footer>' },
      { en: 'Inside <main>, add <article> with a clear <h1> heading', ar: 'أضف <article> يحتوي على عنوان <h1> داخل <main>' },
      { en: 'Include <figure> with accessible <img alt="..."> and <figcaption>', ar: 'أضف <figure> مع صورة تحمل alt و <figcaption>' },
    ],
    starter: {
      html: `<!-- Build your semantic HTML5 article page from scratch -->
<header>
  <strong>FieldNotes</strong>
</header>`,
      css: `body { max-width: 640px; margin: 0 auto; padding: 20px; font-family: system-ui, sans-serif; color: #111; background: #fff; }
header, footer { border-bottom: 1px solid #e7e7e7; padding: 12px 0; }
footer { border-bottom: 0; border-top: 1px solid #e7e7e7; margin-top: 24px; color: #555; font-size: 13px; }
nav { display: flex; gap: 12px; margin-top: 8px; }
figure { margin: 16px 0; border: 1px solid #e7e7e7; padding: 12px; }`,
      js: ``,
    },
    validate: (code, lang) => {
      const doc = parseDoc(code.html);
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'Has <header>, <nav> (>= 2 links), <main>, and <footer>', 'يتضمن <header> و <nav> برابطين و <main> و <footer>'),
          ok:
            Boolean(doc.querySelector('header nav')) &&
            doc.querySelectorAll('nav a').length >= 2 &&
            Boolean(doc.querySelector('main')) &&
            Boolean(doc.querySelector('footer')),
        },
        {
          label: msg(lang, 'Uses <article> inside <main> with non-empty <h1>', 'يحتوي على <article> داخل <main> مع عنوان <h1>'),
          ok: Boolean(doc.querySelector('main article h1')?.textContent?.trim()),
        },
        {
          label: msg(lang, 'Includes <figure> with <img alt="..."> and <figcaption>', 'يضم <figure> مع صورة alt ووسم <figcaption>'),
          ok:
            Boolean(doc.querySelector('figure img[alt]:not([alt=""])')) &&
            Boolean(doc.querySelector('figure figcaption')?.textContent?.trim()),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
  {
    id: 'proj-todo-storage',
    kind: 'project',
    difficulty: 'beginner',
    focusArea: 'js',
    targetLanguageId: 'javascript',
    targetChapterIds: ['js-ch-02', 'js-ch-03', 'react-ch-02'],
    unlockChapterId: 'js-ch-02',
    relatedLessonId: 'js-02-04',
    title: {
      en: 'Mini Project #01 · Persistent LocalStorage To-Do App',
      ar: 'مشروع مصغر #01 · قائمة مهام محفوظة في LocalStorage',
    },
    summary: {
      en: 'Start from an almost-blank canvas and build a working task manager that survives refreshes via localStorage.',
      ar: 'ابدأ من لوحة شبه فارغة وابنِ تطبيق مهام يحفظ عناصره في localStorage.',
    },
    goalBrief: {
      en: 'Create a form (#todoForm, #todoInput), render tasks into #todoList with toggle/delete actions, and persist the JSON array in localStorage.',
      ar: 'أنشئ نموذجاً (#todoForm و #todoInput) واعرض المهام في #todoList مع التعديل والحذف وحفظ المصفوفة في localStorage.',
    },
    symptomOrCriteria: [
      { en: 'HTML includes <form id="todoForm">, <input id="todoInput">, and <ul id="todoList">', ar: 'يتضمن HTML العناصر #todoForm و #todoInput و #todoList' },
      { en: 'Load and save task array via localStorage.getItem/setItem + JSON.parse/stringify', ar: 'يقرأ ويحفظ المهام عبر localStorage و JSON.parse/stringify' },
      { en: 'Handle submit with preventDefault(), .trim(), and dynamic DOM rendering (createElement)', ar: 'يعالج الإرسال بـ preventDefault() و .trim() والرسم بـ createElement' },
    ],
    starter: {
      html: `<main class="todo-app">
  <h1>Task Checklist</h1>
  <!-- Add <form id="todoForm"> with <label>, <input id="todoInput">, <button> and <ul id="todoList"> -->
</main>`,
      css: `.todo-app { max-width: 440px; border: 1px solid #e7e7e7; padding: 20px; font-family: system-ui, sans-serif; }`,
      js: `const KEY = 'codepath_mini_todos';
// 1. Load saved items from localStorage
// 2. Render <li> items cleanly with toggle or delete buttons
// 3. Save updated array whenever items change`,
    },
    validate: (code, lang) => {
      const doc = parseDoc(code.html);
      const j = cleanJs(code.js);
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'HTML includes #todoForm, #todoInput, and #todoList', 'يحتوي HTML على #todoForm و #todoInput و #todoList'),
          ok: Boolean(
            doc.querySelector('#todoForm') &&
              doc.querySelector('#todoInput') &&
              doc.querySelector('#todoList')
          ),
        },
        {
          label: msg(lang, 'Persists state with localStorage + JSON.stringify/parse', 'يحفظ المهام في localStorage عبر JSON.stringify و JSON.parse'),
          ok:
            /localStorage\.setItem/.test(j) &&
            /localStorage\.getItem/.test(j) &&
            /JSON\.stringify/.test(j) &&
            /JSON\.parse/.test(j),
        },
        {
          label: msg(lang, 'Wires submit preventDefault(), .trim(), and createElement', 'يربط submit مع preventDefault() و .trim() و createElement'),
          ok:
            /preventDefault\s*\(/.test(j) &&
            /\.trim\s*\(/.test(j) &&
            /createElement\s*\(/.test(j),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
  {
    id: 'proj-fetch-widget',
    kind: 'project',
    difficulty: 'intermediate',
    focusArea: 'js',
    targetLanguageId: 'backend',
    targetChapterIds: ['js-ch-04', 'react-ch-05', 'backend-ch-01', 'backend-ch-05'],
    unlockChapterId: 'js-ch-04',
    relatedLessonId: 'backend-05-02',
    title: {
      en: 'Mini Project #02 · Resilient Fetch API Status Widget',
      ar: 'مشروع مصغر #02 · أداة جلب API المقاومة للأخطاء',
    },
    summary: {
      en: 'Build a live API data widget with loading state, error recovery UI, and retry button—testable via Network Throttle.',
      ar: 'أنشئ أداة جلب بيانات تعرض مؤشر التحميل ورسالة الخطأ مع زر إعادة المحاولة، واختبرها عبر محاكي بطء الشبكة.',
    },
    goalBrief: {
      en: 'Wire a button to fetch("/api/tracks"), show a Loading state while pending, check res.ok, catch errors into an alert banner, and render tracks cleanly.',
      ar: 'اربط زراً لجلب /api/tracks مع حالة تحميل وفحص res.ok و try/catch وعرض النتائج.',
    },
    symptomOrCriteria: [
      { en: 'Display a button and container elements for status + results list', ar: 'أضف زر جلب وعناصر لعرض الحالة والنتائج' },
      { en: 'Fetch "/api/tracks" with async/await and check if (!res.ok)', ar: 'استدعِ await fetch("/api/tracks") وتحقق من !res.ok' },
      { en: 'Handle network/HTTP failures inside try/catch and show clear error feedback', ar: 'التقط الأخطاء في try/catch واعرض رسالة خطأ واضحة' },
    ],
    starter: {
      html: `<section class="api-widget">
  <h2>Track Directory Widget</h2>
  <!-- Add #fetchBtn, #stateLabel, and #results -->
</section>`,
      css: `.api-widget { max-width: 460px; border: 1px solid #e7e7e7; padding: 20px; font-family: system-ui, sans-serif; }`,
      js: `// Implement async loadTracks() calling fetch('/api/tracks')
// Test your error UI by toggling Network Failure = 500 or Slow 3G in DevTools!`,
    },
    validate: (code, lang) => {
      const doc = parseDoc(code.html);
      const j = cleanJs(code.js);
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'HTML includes interactive trigger button and output container', 'يحتوي HTML على زر التفعيل وعنصر عرض النتائج'),
          ok: Boolean(doc.querySelector('button') && doc.querySelector('ul, pre, div[id], p[id]')),
        },
        {
          label: msg(lang, 'Calls async/await fetch("/api/...") with !res.ok guard', 'ينفّذ await fetch("/api/...") مع فحص !res.ok'),
          ok:
            /\basync\b/.test(j) &&
            /await\s+fetch\s*\(\s*['"]\/api\//.test(j) &&
            /!\s*res\.ok/.test(j),
        },
        {
          label: msg(lang, 'Uses try/catch and updates DOM status text', 'يعالج الأخطاء بـ try/catch ويحدّث نص الحالة في DOM'),
          ok: /\btry\s*\{[\s\S]*\}\s*catch\b/.test(j) && /textContent|innerHTML/.test(j),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
  {
    id: 'proj-responsive-nav',
    kind: 'project',
    difficulty: 'beginner',
    focusArea: 'css',
    targetLanguageId: 'css',
    targetChapterIds: ['css-ch-03', 'css-ch-05', 'html-ch-09'],
    unlockChapterId: 'css-ch-03',
    relatedLessonId: 'css-05-02',
    title: {
      en: 'Mini Project #03 · Responsive Accessible Navigation Bar',
      ar: 'مشروع مصغر #03 · شريط تنقل متجاوب ومتاح',
    },
    summary: {
      en: 'Craft a header bar with Flexbox, accessible aria-expanded mobile menu toggle, keyboard focus rings, and @media breakpoint.',
      ar: 'صمّم شريط تنقل متجاوب بـ Flexbox وزر قائمة متاح يحمل aria-expanded واستعلام @media.',
    },
    goalBrief: {
      en: 'Combine <header>, <nav>, and a <button aria-expanded> toggle in HTML, Flexbox + @media in CSS, and JS class/aria toggling on click.',
      ar: 'ادمج <header> و <nav> وزر toggle في HTML مع Flexbox و @media في CSS وتبديل الحالة في JS.',
    },
    symptomOrCriteria: [
      { en: 'Include <header>, <nav>, 3+ links, and a toggle <button>', ar: 'أضف <header> و <nav> مع 3 روابط وزر قائمة <button>' },
      { en: 'Style with Flexbox, :focus-visible outline, and @media query', ar: 'نسّق بـ Flexbox و :focus-visible واستعلام @media' },
      { en: 'Toggle menu class and aria-expanded attribute in JS', ar: 'بدّل صنف القائمة وقيمة aria-expanded عند النقر في JS' },
    ],
    starter: {
      html: `<header class="site-header">
  <a class="brand" href="#home">CodePath</a>
  <!-- Add toggle button + <nav> links -->
</header>`,
      css: `*, *::before, *::after { box-sizing: border-box; }
.site-header { border-bottom: 1px solid #e7e7e7; padding: 12px 16px; font-family: system-ui, sans-serif; }`,
      js: `// Toggle .open class and aria-expanded on mobile menu click`,
    },
    validate: (code, lang) => {
      const doc = parseDoc(code.html);
      const css = cleanCss(code.css);
      const j = cleanJs(code.js);
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'HTML has <header>, <nav> (>= 3 links), and toggle <button>', 'يحتوي HTML على <header> و <nav> و 3 روابط وزر <button>'),
          ok:
            Boolean(doc.querySelector('header nav')) &&
            doc.querySelectorAll('nav a').length >= 3 &&
            Boolean(doc.querySelector('header button')),
        },
        {
          label: msg(lang, 'CSS applies display: flex, :focus-visible, and @media', 'تطبّق CSS تخطيط flex وحالة :focus-visible واستعلام @media'),
          ok:
            /display\s*:\s*flex/i.test(css) &&
            /:focus-visible/i.test(css) &&
            /@media\s*\(/i.test(css),
        },
        {
          label: msg(lang, 'JS toggles classList and aria-expanded on button click', 'يبدّل JS الصنف عبر classList وسمة aria-expanded'),
          ok:
            /addEventListener\s*\(/.test(j) &&
            /classList\.(toggle|add|remove)/.test(j) &&
            /aria-expanded/.test(j),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
  {
    id: 'proj-debounced-search',
    kind: 'project',
    difficulty: 'intermediate',
    focusArea: 'js',
    targetLanguageId: 'javascript',
    targetChapterIds: ['js-ch-05', 'react-ch-03'],
    unlockChapterId: 'js-ch-05',
    relatedLessonId: 'js-05-02',
    title: {
      en: 'Mini Project #04 · Debounced Live Search Directory',
      ar: 'مشروع مصغر #04 · محرك بحث فوري مهدّأ (Debounced)',
    },
    summary: {
      en: 'Filter a catalog array with .filter(), debounce typing via setTimeout/clearTimeout, and display a clean empty state.',
      ar: 'صفِّ قائمة بيانات بـ .filter() وهدّئ البحث باستخدام setTimeout و clearTimeout مع معالجة غياب النتائج.',
    },
    goalBrief: {
      en: 'Listen to input events, debounce filtering by ~250ms with clearTimeout + setTimeout, match case-insensitively, and render an empty-state message when 0 match.',
      ar: 'استمع لحدث input وطبّق debounce عبر clearTimeout و setTimeout مع .filter() وعرض رسالة عند عدم وجود نتائج.',
    },
    symptomOrCriteria: [
      { en: 'HTML has <label for>, <input type="search|text">, and results container', ar: 'يحتوي HTML على <label> وحقل بحث وعنصر نتائج' },
      { en: 'Debounce input using clearTimeout + setTimeout', ar: 'يطبّق التهدئة عبر clearTimeout و setTimeout' },
      { en: 'Filter dataset via .filter() + toLowerCase() and render empty-state notice', ar: 'يصفي المصفوفة بـ .filter() و toLowerCase() ويعرض حالة الفراغ' },
    ],
    starter: {
      html: `<main class="search-app">
  <h1>Topic Finder</h1>
  <!-- Add paired <label> + <input id="searchInput"> and <ul id="matchList"> -->
</main>`,
      css: `.search-app { max-width: 440px; border: 1px solid #e7e7e7; padding: 20px; font-family: system-ui, sans-serif; }`,
      js: `const TOPICS = ['HTML5 Semantics', 'CSS Grid', 'Flexbox Alignment', 'Async Fetch', 'ARIA Landmarks', 'SQL Joins'];
// Implement debounced search with clearTimeout + setTimeout`,
    },
    validate: (code, lang) => {
      const doc = parseDoc(code.html);
      const j = cleanJs(code.js);
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'HTML pairs <label for> with search <input> and output element', 'يربط HTML وسوم <label> بحقل الإدخال وقائمة النتائج'),
          ok:
            Boolean(doc.querySelector('label[for]') && doc.querySelector('input[id]')) &&
            Boolean(doc.querySelector('ul, ol, div[id]')),
        },
        {
          label: msg(lang, 'Debounces input with clearTimeout and setTimeout', 'يستخدم clearTimeout و setTimeout لتهدئة الإدخال'),
          ok:
            /clearTimeout\s*\(/.test(j) &&
            /setTimeout\s*\(/.test(j) &&
            /addEventListener\s*\(\s*['"]input['"]/.test(j),
        },
        {
          label: msg(lang, 'Filters via .filter() + toLowerCase() with empty-state check', 'يصفّي بـ .filter() و toLowerCase() ويعالج غياب النتائج'),
          ok:
            /\.filter\s*\(/.test(j) &&
            /\.toLowerCase\s*\(/.test(j) &&
            /\.length\s*===?\s*0|!\w+\.length/.test(j),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
  {
    id: 'proj-html-data-form',
    kind: 'project',
    difficulty: 'beginner',
    focusArea: 'html',
    targetLanguageId: 'html',
    targetChapterIds: ['html-ch-07', 'html-ch-08', 'html-ch-09', 'html-ch-10', 'html-ch-11', 'html-ch-12'],
    unlockChapterId: 'html-ch-08',
    relatedLessonId: 'html-09-02',
    title: {
      en: 'Mini Project #00B · Accessible Enrollment Form & Schedule Table',
      ar: 'مشروع مصغر #00B · جدول مواعيد ونموذج تسجيل متاح',
    },
    summary: {
      en: 'Combine a semantic <table> (<thead>/<th scope="col">) with a validated <form> using <label for> and native <button type="submit">.',
      ar: 'ادمج جدولاً دلالياً مع نموذج تسجيل يربط <label for> بحقول الإدخال وزر إرسال.',
    },
    goalBrief: {
      en: 'Build a workshop schedule <table> with <thead> + <tbody>, followed by a <form> containing paired <label for> + required <input> and a submit <button>.',
      ar: 'ابنِ جدولاً بوسوم <thead> و <th scope="col"> و <tbody>، ثم نموذج <form> بحقول مرتبطة بـ <label for>.',
    },
    symptomOrCriteria: [
      { en: 'Build <table> with <thead>, <th scope="col">, and <tbody> rows', ar: 'أنشئ جدولاً يحتوي على <thead> و <th scope="col"> و <tbody>' },
      { en: 'Create <form> with paired <label for="..."> and <input id="...">', ar: 'أنشئ نموذج <form> يربط <label for> بحقل <input id>' },
      { en: 'Include native <button type="submit">', ar: 'أضف زر إرسال <button type="submit">' },
    ],
    starter: {
      html: `<main>
  <h1>Workshop Registration</h1>
  <!-- 1. Add schedule <table> with <thead> and <tbody> -->
  <!-- 2. Add <form> with paired <label for> + <input id> + <button type="submit"> -->
</main>`,
      css: `body { max-width: 560px; padding: 20px; font-family: system-ui, sans-serif; }
table { border-collapse: collapse; width: 100%; margin: 12px 0 20px; }
th, td { border: 1px solid #d4d4d4; padding: 8px; text-align: left; }
form { display: grid; gap: 10px; }
button { background: #111; color: #fff; border: 0; padding: 10px 14px; }`,
      js: ``,
    },
    validate: (code, lang) => {
      const doc = parseDoc(code.html);
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'Table uses <thead>, <th scope="col">, and <tbody>', 'يحتوي الجدول على <thead> و <th scope="col"> و <tbody>'),
          ok: doc.querySelectorAll('table thead th[scope="col"]').length >= 2 && Boolean(doc.querySelector('table tbody tr td')),
        },
        {
          label: msg(lang, 'Form pairs <label for> with <input id>', 'يربط النموذج <label for> بحقل <input id>'),
          ok: Boolean(doc.querySelector('form label[for]') && doc.querySelector('form input[id]')),
        },
        {
          label: msg(lang, 'Includes native submit <button>', 'يحتوي على زر إرسال <button>'),
          ok: Boolean(doc.querySelector('form button')),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
  {
    id: 'proj-css-card-system',
    kind: 'project',
    difficulty: 'beginner',
    focusArea: 'css',
    targetLanguageId: 'css',
    targetChapterIds: ['css-ch-01', 'css-ch-02'],
    unlockChapterId: 'css-ch-01',
    relatedLessonId: 'css-02-03',
    title: {
      en: 'Mini Project #00C · Precision CSS Box-Model Profile Card',
      ar: 'مشروع مصغر #00C · بطاقة ملف شخصي بنموذج الصندوق الدقيق',
    },
    summary: {
      en: 'Style a monochrome profile card using class selectors, box-sizing: border-box, rem typography, and accessible contrast.',
      ar: 'نسّق بطاقة ملف شخصي باستخدام محددات الأصناف و box-sizing: border-box وتباين واضح.',
    },
    goalBrief: {
      en: 'Set box-sizing: border-box, style .card with max-width, padding, and border, and style .action-btn with high-contrast colors.',
      ar: 'اضبط box-sizing: border-box ونسّق .card بـ padding و border وزر .action-btn بتباين عالٍ.',
    },
    symptomOrCriteria: [
      { en: 'Use box-sizing: border-box in CSS', ar: 'استخدم box-sizing: border-box في CSS' },
      { en: 'Style .card with padding, border, and readable line-height', ar: 'نسّق .card بـ padding و border و line-height' },
      { en: 'Style .action-btn with #111111 / #ffffff contrast', ar: 'نسّق زر .action-btn بألوان متباينة مثل #111111 و #ffffff' },
    ],
    starter: {
      html: `<main>
  <article class="card">
    <p class="role">Frontend Track</p>
    <h1>CSS3 Box Architecture</h1>
    <p class="summary">Predictable sizing keeps cards aligned across every screen.</p>
    <button class="action-btn" type="button">Inspect Styles</button>
  </article>
</main>`,
      css: `/* Add *, .card, and .action-btn rules using border-box and clean spacing */`,
      js: ``,
    },
    validate: (code, lang) => {
      const css = cleanCss(code.css);
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'Applies box-sizing: border-box', 'يطبّق box-sizing: border-box'),
          ok: /box-sizing\s*:\s*border-box/i.test(css),
        },
        {
          label: msg(lang, 'Styles .card with padding and border', 'ينسّق .card بـ padding و border'),
          ok: /\.card\s*\{[^}]*padding\s*:/i.test(css) && /\.card\s*\{[^}]*border\s*:/i.test(css),
        },
        {
          label: msg(lang, 'Styles .action-btn with background and color', 'ينسّق .action-btn بلون خلفية ونص متباين'),
          ok: /\.action-btn\s*\{[^}]*background/i.test(css) && /\.action-btn\s*\{[^}]*color\s*:/i.test(css),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
  {
    id: 'proj-react-task-board',
    kind: 'project',
    difficulty: 'intermediate',
    focusArea: 'js',
    runtimeLanguage: 'tsx',
    targetLanguageId: 'react',
    targetChapterIds: ['react-ch-01', 'react-ch-02', 'react-ch-03', 'react-ch-04', 'react-ch-05'],
    unlockChapterId: 'react-ch-01',
    relatedLessonId: 'react-02-04',
    title: {
      en: 'Mini Project #05 · React & TS Filterable Study Tracker',
      ar: 'مشروع مصغر #05 · متعقب دراسة تفاعلي بـ React و TypeScript',
    },
    summary: {
      en: 'Build a typed React TSX component with useState, controlled text input, immutable item creation, and keyed .filter()/.map() rendering.',
      ar: 'ابنِ مكون React TSX بأنواع TypeScript وحالة useState وإدخال مضبوط وتصفية .filter() وعرض .map() بمفتاح key.',
    },
    goalBrief: {
      en: 'Define an interface Topic, hold items + filter query in useState, add new items immutably, and render filtered items with key={item.id}.',
      ar: 'عرّف interface Topic، واستخدم useState للعناصر ونص البحث، وأضف العناصر بشكل غير قابل للتعديل مع key={item.id}.',
    },
    symptomOrCriteria: [
      { en: 'Define TypeScript interface/type for items', ar: 'عرّف interface أو type للعناصر' },
      { en: 'Manage state with useState and update immutably ([...prev, ...])', ar: 'أدر الحالة بـ useState والتحديث غير القابل للتعديل [...prev, ...]' },
      { en: 'Render filtered list using .filter() and .map() with key={...}', ar: 'اعرض القائمة المصفاة عبر .filter() و .map() مع key' },
    ],
    starter: {
      html: ``,
      css: `.tracker { max-width: 440px; border: 1px solid #e7e7e7; padding: 18px; }
.row { display: flex; gap: 8px; margin: 10px 0; }`,
      js: `interface Topic {
  id: number;
  name: string;
}

function App() {
  const [topics, setTopics] = useState<Topic[]>([
    { id: 1, name: 'TypeScript Interfaces' },
    { id: 2, name: 'Immutable State' },
  ]);
  const [query, setQuery] = useState('');

  // TODO: Filter topics by query and allow adding a new topic immutably
  return (
    <main className="tracker">
      <h1>Study Tracker</h1>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Filter topics..."
      />
      <ul>
        {topics.map((t) => (
          <li key={t.id}>{t.name}</li>
        ))}
      </ul>
    </main>
  );
}`,
    },
    validate: (code, lang) => {
      const j = cleanJs(code.js);
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'Defines TypeScript interface/type and App component', 'يعرّف interface أو type ومكون App'),
          ok: /\b(interface|type)\s+\w+/.test(j) && /function\s+App\b/.test(j),
        },
        {
          label: msg(lang, 'Uses .filter() before .map() with key={...}', 'يستخدم .filter() قبل .map() مع مفتاح key'),
          ok: /\.filter\s*\(/.test(j) && /\.map\s*\([\s\S]*key\s*=\s*\{/.test(j),
        },
        {
          label: msg(lang, 'Supports immutable item updates via setTopics([...])', 'يدعم الإضافة غير القابلة للتعديل عبر [...topics, ...] أو [...prev, ...]'),
          ok: /\[\s*\.\.\./.test(j) && /setTopics\s*\(/.test(j),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
  {
    id: 'proj-express-sql-api',
    kind: 'project',
    difficulty: 'advanced',
    focusArea: 'js',
    runtimeLanguage: 'typescript',
    targetLanguageId: 'backend',
    targetChapterIds: ['backend-ch-03', 'backend-ch-04', 'backend-ch-05'],
    unlockChapterId: 'backend-ch-03',
    relatedLessonId: 'backend-05-01',
    title: {
      en: 'Mini Project #06 · Express + Parameterized SQL Notes API',
      ar: 'مشروع مصغر #06 · واجهة Express مع استعلامات SQL محمية',
    },
    summary: {
      en: 'Build a SQL-backed Express API with CREATE TABLE, GET /api/notes, parameterized POST /api/notes ($1) returning 201, and input validation returning 400.',
      ar: 'ابنِ واجهة Express متصلة بـ SQL مع CREATE TABLE ومسار GET ومسار POST يستخدم $1 ويعيد 201.',
    },
    goalBrief: {
      en: 'Initialize a notes table with db.query, implement GET /api/notes, and implement POST /api/notes validating req.body.title (400 if empty) and inserting with $1 (201 on success).',
      ar: 'أنشئ جدول notes عبر db.query، ونفّذ مسار GET ومسار POST مع التحقق برمز 400 وإدراج البيانات بـ $1 برمز 201.',
    },
    symptomOrCriteria: [
      { en: 'Create table with CREATE TABLE IF NOT EXISTS via db.query', ar: 'ينشئ الجدول عبر CREATE TABLE IF NOT EXISTS' },
      { en: 'Implement GET and POST /api/notes with 400 validation guard', ar: 'ينفّذ GET و POST /api/notes مع حراسة 400' },
      { en: 'Use parameterized $1 SQL insert and return res.status(201).json(...)', ar: 'يستخدم معامل $1 في INSERT ويعيد 201' },
    ],
    starter: {
      html: ``,
      css: ``,
      js: `const app = express();
app.use(express.json());

db.query('CREATE TABLE IF NOT EXISTS notes (id INT PRIMARY KEY, title TEXT)');
db.query("INSERT INTO notes (id, title) VALUES (1, 'Parameterized SQL')");

app.get('/api/notes', async (_req, res) => {
  const result = await db.query('SELECT * FROM notes');
  res.json(result.rows);
});

// TODO: Add app.post('/api/notes', ...) validating title (400) and inserting with $1 (201)`,
    },
    validate: (code, lang) => {
      const j = cleanJs(code.js);
      const checks: CodeQuizCheck[] = [
        {
          label: msg(lang, 'Initializes table and implements app.get("/api/notes", ...)', 'يهيّئ الجدول وينفّذ app.get("/api/notes", ...)'),
          ok: /CREATE\s+TABLE/i.test(j) && /app\.get\s*\(\s*['"]\/api\/notes['"]/.test(j),
        },
        {
          label: msg(lang, 'Implements app.post("/api/notes", ...) with 400 validation', 'ينفّذ app.post("/api/notes", ...) مع تحقق 400'),
          ok: /app\.post\s*\(\s*['"]\/api\/notes['"]/.test(j) && /status\s*\(\s*400\s*\)/.test(j),
        },
        {
          label: msg(lang, 'Inserts via parameterized $1 and returns 201', 'يدرج البيانات عبر $1 ويعيد 201'),
          ok: /INSERT\s+INTO[\s\S]*\$1/i.test(j) && /status\s*\(\s*201\s*\)/.test(j),
        },
      ];
      return { passed: checks.every((c) => c.ok), checks };
    },
  },
];

export const allLabChallenges: SandboxChallengeSpec[] = [
  ...sandboxChallenges,
  ...bugHuntChallenges,
  ...miniProjectChallenges,
];
