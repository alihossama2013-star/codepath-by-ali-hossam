import { GraduationProject, PlaygroundStarter } from './types';

function cleanHtml(s: string | undefined): string {
  return (s || '').replace(/<!--[\s\S]*?-->/g, '').trim();
}

function cleanCss(s: string | undefined): string {
  return (s || '').replace(/\/\*[\s\S]*?\*\//g, '').trim();
}

function cleanJs(s: string | undefined): string {
  return (s || '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|\s)\/\/[^\n]*/g, '$1')
    .trim();
}

export const graduationProjects: GraduationProject[] = [
  // =========================================================================
  // 1. HTML5 GRADUATION PROJECT (Covers all 12 HTML5 Chapters)
  // =========================================================================
  {
    id: 'grad-html',
    languageId: 'html',
    title: {
      en: 'HTML5 Graduation Project: Developer Academy Portal',
      ar: 'مشروع تخرج HTML5: بوابة أكاديمية المطور المتكاملة',
    },
    subtitle: {
      en: 'Combine every semantic structure, media element, table, form, interactive control, and template from all 12 HTML5 chapters into one complete page.',
      ar: 'ادمج كل ما تعلمته في الفصول الـ 12 من HTML5—البنية الدلالية، الوسائط، الجداول، النماذج المتقدمة، العناصر التفاعلية، والقوالب—في صفحة ويب متكاملة.',
    },
    brief: {
      en: 'Build a complete, accessible, single-page HTML5 Developer Portal. Start from the skeleton in index.html and implement all 12 chapter milestones—from <!DOCTYPE html> and metadata in <head> down to semantic landmarks, accessible figures, video/canvas media, a syllabus table, a rich registration form, <details>/<dialog>, and a reusable <template>.',
      ar: 'قم ببناء صفحة بوابة مطور متكاملة في HTML5. ابدأ من الهيكل الأساسي في index.html وأكمل متطلبات الفصول الـ 12 كلها: من تصريح <!DOCTYPE html> وبيانات <head> مروراً بالوسوم الدلالية والروابط والقوائم والصور والوسائط والجدول والنموذج المتقدم، وصولاً إلى العناصر التفاعلية وقالب <template>.',
    },
    estimatedMinutes: 40,
    simLanguage: 'html',
    defaultTab: 'html',
    starter: {
      html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Developer Academy Portal</title>
</head>
<body>
  <header>
    <h1>Developer Academy Portal</h1>
    <p>Build your graduation portal covering all 12 HTML5 chapters.</p>
    <!-- TODO Ch 04: Add <nav> with internal/external <a href="..."> links -->
  </header>

  <main>
    <!-- TODO Ch 02-05: Add <section> with <h2>, <strong>/<em>, and <ul> or <ol> (>= 3 <li>) -->

    <!-- TODO Ch 06: Add <figure> with <img src="..." alt="..."> and <figcaption> (or <svg>) -->

    <!-- TODO Ch 07: Add <audio controls>, <video controls>, or <canvas> -->

    <!-- TODO Ch 08: Add <table> with <thead>, <tbody>, <th>, and <td> -->

    <!-- TODO Ch 09-10: Add <form> with <label for="...">, <input>, <select>/<textarea>, and <button type="submit"> -->

    <!-- TODO Ch 11: Add <details><summary>...</summary>...</details> -->

    <!-- TODO Ch 12: Add <template id="card-tpl">...</template> and <time datetime="2026-11-25"> -->
  </main>

  <footer>
    <p>CodePath HTML5 Capstone</p>
  </footer>
</body>
</html>`,
      css: `body {
  font-family: system-ui, sans-serif;
  line-height: 1.6;
  max-width: 860px;
  margin: 0 auto;
  padding: 24px;
  color: #111111;
  background: #ffffff;
}
header, section, footer {
  margin-bottom: 24px;
}
nav a {
  margin-inline-end: 12px;
  color: #111111;
  font-weight: 600;
}
table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 12px;
}
th, td {
  border: 1px solid #d4d4d4;
  padding: 8px 12px;
  text-align: start;
}
form {
  display: grid;
  gap: 10px;
  max-width: 440px;
}
input, select, textarea {
  padding: 8px 10px;
  border: 1px solid #d4d4d4;
}
button {
  background: #111111;
  color: #ffffff;
  border: none;
  padding: 10px 16px;
  cursor: pointer;
}`,
      js: '',
    },
    requirements: [
      {
        id: 'grad-html-ch01',
        chapterId: 'html-ch-01',
        chapterNumber: '01',
        chapterTitle: { en: 'HTML Document Foundation', ar: 'أساس مستند HTML' },
        requirement: {
          en: 'Include <!DOCTYPE html>, <html lang="...">, <head> with <meta charset="UTF-8">, <title>, and <body>.',
          ar: 'استخدم <!DOCTYPE html> و <html lang="..."> و <head> مع <meta charset> و <title> و <body>.',
        },
        hint: {
          en: 'Ensure your document starts with <!DOCTYPE html> and defines <html lang=...>, <meta charset=...>, and a non-empty <title>.',
          ar: 'تأكد من بدء المستند بـ <!DOCTYPE html> ووجود <html lang> و <meta charset> و <title>.',
        },
        check: (code: PlaygroundStarter) => {
          const h = cleanHtml(code.html);
          return (
            /<!doctype\s+html>/i.test(h) &&
            /<html\b[^>]*lang\s*=/i.test(h) &&
            /<head[\s>]/i.test(h) &&
            /<meta\b[^>]*charset/i.test(h) &&
            /<title>[^<]+<\/title>/i.test(h) &&
            /<body[\s>]/i.test(h)
          );
        },
      },
      {
        id: 'grad-html-ch02',
        chapterId: 'html-ch-02',
        chapterNumber: '02',
        chapterTitle: { en: 'Text & Formatting', ar: 'النصوص وتنسيق النصوص' },
        requirement: {
          en: 'Use an <h1>, at least one <h2> subheading, and <p> prose containing <strong> or <em> emphasis.',
          ar: 'استخدم عنوان <h1> وعنواناً فرعياً <h2> وفقرة <p> تحتوي على <strong> أو <em>.',
        },
        hint: {
          en: 'Add <h2>Curriculum Highlights</h2> and <p>Master <strong>semantic</strong> web structure.</p>.',
          ar: 'أضف وسم <h2> وفقرة تحتوي على <strong> أو <em>.',
        },
        check: (code: PlaygroundStarter) => {
          const h = cleanHtml(code.html);
          return (
            /<h1[\s>][\s\S]*?<\/h1>/i.test(h) &&
            /<h2[\s>][\s\S]*?<\/h2>/i.test(h) &&
            /<p[\s>][\s\S]*?<\/p>/i.test(h) &&
            /<(strong|em)\b[^>]*>[\s\S]*?<\/(strong|em)>/i.test(h)
          );
        },
      },
      {
        id: 'grad-html-ch03',
        chapterId: 'html-ch-03',
        chapterNumber: '03',
        chapterTitle: { en: 'Semantic Page Structure', ar: 'الهيكلة الدلالية للصفحة' },
        requirement: {
          en: 'Structure the page with <header>, <main>, at least one <section> or <article>, and <footer>.',
          ar: 'قسّم الصفحة دلالياً باستخدام <header> و <main> و <section> أو <article> و <footer>.',
        },
        hint: {
          en: 'Wrap your main blocks inside <section> or <article> elements inside <main>.',
          ar: 'ضع الأقسام الرئيسية داخل <section> أو <article> ضمن وسم <main>.',
        },
        check: (code: PlaygroundStarter) => {
          const h = cleanHtml(code.html);
          return (
            /<header[\s>]/i.test(h) &&
            /<main[\s>]/i.test(h) &&
            /<(section|article)[\s>]/i.test(h) &&
            /<footer[\s>]/i.test(h)
          );
        },
      },
      {
        id: 'grad-html-ch04',
        chapterId: 'html-ch-04',
        chapterNumber: '04',
        chapterTitle: { en: 'Links & Navigation', ar: 'الروابط والتنقل' },
        requirement: {
          en: 'Create a <nav> landmark containing at least 2 <a href="..."> navigation links.',
          ar: 'أنشئ شريط تنقل <nav> يحتوي على رابطين <a href="..."> على الأقل.',
        },
        hint: {
          en: 'Example: <nav aria-label="Primary"><a href="#tracks">Tracks</a><a href="#register">Register</a></nav>.',
          ar: 'مثال: <nav><a href="#tracks">المسارات</a><a href="#register">التسجيل</a></nav>.',
        },
        check: (code: PlaygroundStarter) => {
          const h = cleanHtml(code.html);
          const navMatch = h.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/i);
          if (!navMatch) return false;
          const links = navMatch[1].match(/<a\b[^>]*href\s*=\s*["'][^"']+["'][^>]*>/gi) || [];
          return links.length >= 2;
        },
      },
      {
        id: 'grad-html-ch05',
        chapterId: 'html-ch-05',
        chapterNumber: '05',
        chapterTitle: { en: 'Lists & Menus', ar: 'القوائم' },
        requirement: {
          en: 'Include a <ul> or <ol> list with at least 3 <li> items summarizing track topics.',
          ar: 'أضف قائمة <ul> أو <ol> تحتوي على 3 عناصر <li> على الأقل.',
        },
        hint: {
          en: 'Add <ul><li>Semantic Tags</li><li>Forms</li><li>Accessibility</li></ul>.',
          ar: 'أضف <ul> وبداخلها 3 وسوم <li> على الأقل.',
        },
        check: (code: PlaygroundStarter) => {
          const h = cleanHtml(code.html);
          const hasList = /<(ul|ol)\b[^>]*>[\s\S]*?<\/(ul|ol)>/i.test(h);
          const liMatches = h.match(/<li[\s>][\s\S]*?<\/li>/gi) || [];
          return hasList && liMatches.length >= 3;
        },
      },
      {
        id: 'grad-html-ch06',
        chapterId: 'html-ch-06',
        chapterNumber: '06',
        chapterTitle: { en: 'Images & Vector Graphics', ar: 'الصور والرسوم المتجهة' },
        requirement: {
          en: 'Add a <figure> with descriptive <figcaption> containing an accessible <img alt="..."> or inline <svg>.',
          ar: 'أضف <figure> مع <figcaption> ويحتوي على صورة <img alt="..."> أو رسم <svg>.',
        },
        hint: {
          en: 'Use <figure><svg viewBox="0 0 120 40" role="img" aria-label="Badge"><rect width="120" height="40"/></svg><figcaption>HTML5 Blueprint</figcaption></figure> or an <img> with non-empty alt.',
          ar: 'استخدم <figure> مع <img> يحمل سمة alt أو <svg> ومعه <figcaption>.',
        },
        check: (code: PlaygroundStarter) => {
          const h = cleanHtml(code.html);
          const hasFigure =
            /<figure[\s>][\s\S]*?<figcaption[\s>][\s\S]*?<\/figcaption>[\s\S]*?<\/figure>/i.test(h);
          const hasVisual =
            /<img\b[^>]*alt\s*=\s*["'][^"']+["'][^>]*>/i.test(h) || /<svg[\s>][\s\S]*?<\/svg>/i.test(h);
          return hasFigure && hasVisual;
        },
      },
      {
        id: 'grad-html-ch07',
        chapterId: 'html-ch-07',
        chapterNumber: '07',
        chapterTitle: { en: 'Audio, Video & Canvas', ar: 'الصوت والفيديو ولوحة الرسم' },
        requirement: {
          en: 'Embed an <audio controls>, <video controls>, or <canvas> element for interactive media.',
          ar: 'أضف عنصر وسائط <audio controls> أو <video controls> أو لوحة <canvas>.',
        },
        hint: {
          en: 'Example: <audio controls><source src="intro.mp3" type="audio/mpeg" /></audio> or <canvas width="240" height="80"></canvas>.',
          ar: 'مثال: <audio controls> أو <video controls> أو <canvas width="240" height="80"></canvas>.',
        },
        check: (code: PlaygroundStarter) => {
          const h = cleanHtml(code.html);
          return /<(audio|video|canvas)\b[^>]*>/i.test(h);
        },
      },
      {
        id: 'grad-html-ch08',
        chapterId: 'html-ch-08',
        chapterNumber: '08',
        chapterTitle: { en: 'Tables & Tabular Data', ar: 'الجداول والبيانات الجدولية' },
        requirement: {
          en: 'Build a structured <table> with <thead>, <tbody>, <th> header cells, and <td> data cells.',
          ar: 'أنشئ جدول بيانات <table> يحتوي على <thead> و <tbody> وخلايا <th> و <td>.',
        },
        hint: {
          en: 'Include <table><thead><tr><th>Module</th><th>Lessons</th></tr></thead><tbody><tr><td>Core</td><td>6</td></tr></tbody></table>.',
          ar: 'استخدم <table> وبداخله <thead> و <tbody> مع <th> و <td>.',
        },
        check: (code: PlaygroundStarter) => {
          const h = cleanHtml(code.html);
          return (
            /<table[\s>]/i.test(h) &&
            /<thead[\s>]/i.test(h) &&
            /<tbody[\s>]/i.test(h) &&
            /<th[\s>]/i.test(h) &&
            /<td[\s>]/i.test(h)
          );
        },
      },
      {
        id: 'grad-html-ch09',
        chapterId: 'html-ch-09',
        chapterNumber: '09',
        chapterTitle: { en: 'Forms & Inputs — Core', ar: 'النماذج والمدخلات — الأساسيات' },
        requirement: {
          en: 'Add a <form> with a <label for="..."> paired to an <input id="..."> and a submit <button>.',
          ar: 'أنشئ نموذج <form> يحتوي على <label for="..."> مرتبط بحقل <input id="..."> وزر إرسال <button>.',
        },
        hint: {
          en: 'Example: <form><label for="email">Email</label><input id="email" type="email" required /><button type="submit">Enroll</button></form>.',
          ar: 'اربط <label for="..."> بمعرف <input id="..."> وأضف <button type="submit">.',
        },
        check: (code: PlaygroundStarter) => {
          const h = cleanHtml(code.html);
          return (
            /<form[\s>]/i.test(h) &&
            /<label\b[^>]*for\s*=\s*["'][^"']+["'][^>]*>/i.test(h) &&
            /<input\b[^>]*id\s*=\s*["'][^"']+["'][^>]*>/i.test(h) &&
            /<button[\s>]/i.test(h)
          );
        },
      },
      {
        id: 'grad-html-ch10',
        chapterId: 'html-ch-10',
        chapterNumber: '10',
        chapterTitle: { en: 'Forms & Inputs — Controls', ar: 'النماذج والمدخلات — عناصر متقدمة' },
        requirement: {
          en: 'Include an advanced form control: <select> with <option> items or a <textarea>.',
          ar: 'أضف عنصر إدخال متقدماً داخل النموذج: <select> مع <option> أو <textarea>.',
        },
        hint: {
          en: 'Add <select id="track"><option value="html">HTML5</option><option value="css">CSS3</option></select> or <textarea>.',
          ar: 'أضف قائمة <select> مع <option> أو مربع نص <textarea>.',
        },
        check: (code: PlaygroundStarter) => {
          const h = cleanHtml(code.html);
          return (
            (/<select[\s>][\s\S]*?<option[\s>]/i.test(h) || /<textarea[\s>][\s\S]*?<\/textarea>/i.test(h)) &&
            /<form[\s>]/i.test(h)
          );
        },
      },
      {
        id: 'grad-html-ch11',
        chapterId: 'html-ch-11',
        chapterNumber: '11',
        chapterTitle: { en: 'Interactive & Embedded Content', ar: 'العناصر التفاعلية والتضمين' },
        requirement: {
          en: 'Add a native interactive disclosure using <details> with <summary> (or <dialog>).',
          ar: 'أضف عنصراً تفاعلياً أصلياً مثل <details> وبداخله <summary> (أو <dialog>).',
        },
        hint: {
          en: 'Example: <details><summary>Graduation Checklist</summary><p>All 12 chapters verified.</p></details>.',
          ar: 'مثال: <details><summary>الأسئلة الشائعة</summary><p>نص الجواب</p></details>.',
        },
        check: (code: PlaygroundStarter) => {
          const h = cleanHtml(code.html);
          return (
            /<details[\s>][\s\S]*?<summary[\s>][\s\S]*?<\/summary>[\s\S]*?<\/details>/i.test(h) ||
            /<dialog[\s>]/i.test(h)
          );
        },
      },
      {
        id: 'grad-html-ch12',
        chapterId: 'html-ch-12',
        chapterNumber: '12',
        chapterTitle: { en: 'Scripting & Templates', ar: 'البرمجة النصية والقوالب' },
        requirement: {
          en: 'Define a reusable <template> block (and a <time datetime="..."> or <script> hook).',
          ar: 'عرّف قالب <template> قابل لإعادة الاستخدام مع <time datetime="..."> أو <script>.',
        },
        hint: {
          en: 'Add <template id="badge-tpl"><article class="badge"></article></template> and <time datetime="2026-11-25">Nov 2026</time>.',
          ar: 'أضف <template id="tpl">...</template> ووسم <time datetime="...">.',
        },
        check: (code: PlaygroundStarter) => {
          const h = cleanHtml(code.html);
          return (
            /<template[\s>][\s\S]*?<\/template>/i.test(h) &&
            (/<time\b[^>]*datetime\s*=/i.test(h) || /<script[\s>]/i.test(h))
          );
        },
      },
    ],
  },

  // =========================================================================
  // 2. CSS3 GRADUATION PROJECT (Covers all 5 CSS3 Chapters + HTML)
  // =========================================================================
  {
    id: 'grad-css',
    languageId: 'css',
    title: {
      en: 'CSS3 Graduation Project: Responsive Editorial Layout System',
      ar: 'مشروع تخرج CSS3: نظام واجهات متجاوب ودقيق',
    },
    subtitle: {
      en: 'Combine cascade specificity, box-model discipline, Flexbox navigation, CSS Grid cards, sticky positioning, design tokens, and media queries across all 5 CSS3 chapters.',
      ar: 'اجمع بين أولوية المحددات، نموذج الصندوق، تخطيط Flexbox، شبكات CSS Grid، التموضع، المتغيرات، واستعلامات الوسائط المتجاوبة من فصول CSS3 الخمسة.',
    },
    brief: {
      en: 'Style the HTML architecture in index.html using styles.css so it passes every chapter milestone: custom properties in :root, hover/focus-visible states, strict border-box sizing, a Flexbox top bar, a responsive CSS Grid card section, sticky positioning, transitions, and a @media breakpoint.',
      ar: 'نسّق هيكل HTML في index.html عبر ملف styles.css لتحقيق جميع متطلبات الفصول الخمسة: متغيرات :root، حالات التفاعل :hover و :focus-visible، نموذج الصندوق border-box، شريط تنقل Flexbox، شبكة بطاقات CSS Grid، التموضع sticky، انتقالات motion، واستعلام @media.',
    },
    estimatedMinutes: 40,
    simLanguage: 'css',
    defaultTab: 'css',
    starter: {
      html: `<header class="topbar">
  <strong class="brand">CodePath Studio</strong>
  <nav class="nav">
    <a href="#grid">Modules</a>
    <a href="#tokens">Tokens</a>
    <a href="#contact">Contact</a>
  </nav>
</header>

<main class="container">
  <section class="hero">
    <h1>CSS3 Architecture System</h1>
    <p>From cascade rules to responsive multi-column grids.</p>
    <button class="btn">Explore Spec</button>
  </section>

  <section id="grid" class="grid">
    <article class="card"><h2>01. Cascade</h2><p>Specificity and inheritance.</p></article>
    <article class="card"><h2>02. Box Model</h2><p>Padding, border, margin.</p></article>
    <article class="card"><h2>03. Flexbox</h2><p>Single-axis alignment.</p></article>
    <article class="card"><h2>04. Grid</h2><p>Two-dimensional layout.</p></article>
  </section>
</main>`,
      css: `/* TODO Ch 05: Define :root custom properties (--ink, --surface, --border) */

/* TODO Ch 02: Set box-sizing: border-box and clean body typography (line-height, margin) */

/* TODO Ch 01 & 03: Style .topbar with display: flex, justify-content, align-items, and position: sticky */
/* TODO Ch 01: Style .nav > a and interactive .btn:hover / :focus-visible states */

/* TODO Ch 04: Style .grid with display: grid, grid-template-columns, and gap */

/* TODO Ch 02 & 05: Style .card with padding, border, and transition */

/* TODO Ch 05: Add a @media responsive rule for narrow viewports */`,
      js: '',
    },
    requirements: [
      {
        id: 'grad-css-ch01',
        chapterId: 'css-ch-01',
        chapterNumber: '01',
        chapterTitle: { en: 'Selectors, Cascade & Specificity', ar: 'المحددات والتعاقب والأولوية' },
        requirement: {
          en: 'Use combinator/class selectors (e.g. .nav > a or .nav a) plus :hover and :focus-visible interaction states.',
          ar: 'استخدم محددات مركبة (مثل .nav > a أو .nav a) مع حالتي :hover و :focus-visible.',
        },
        hint: {
          en: 'Style .nav > a { ... } and add both :hover and :focus-visible rules with outline or color.',
          ar: 'نسّق .nav > a وأضف قواعد :hover و :focus-visible.',
        },
        check: (code: PlaygroundStarter) => {
          const c = cleanCss(code.css);
          return (
            /(\.nav\s*>?\s*a|\.topbar\s+a)/i.test(c) &&
            /:hover\b/i.test(c) &&
            /:focus-visible\b/i.test(c)
          );
        },
      },
      {
        id: 'grad-css-ch02',
        chapterId: 'css-ch-02',
        chapterNumber: '02',
        chapterTitle: { en: 'Box Model, Units & Typography', ar: 'نموذج الصندوق والوحدات والطباعة' },
        requirement: {
          en: 'Apply box-sizing: border-box, explicit padding, border, margin, and typographic line-height.',
          ar: 'طبّق box-sizing: border-box مع padding و border و margin و line-height.',
        },
        hint: {
          en: 'Set *, *::before, *::after { box-sizing: border-box; } and style .card with padding, border, and margin.',
          ar: 'أضف box-sizing: border-box واضبط padding و border و line-height.',
        },
        check: (code: PlaygroundStarter) => {
          const c = cleanCss(code.css);
          return (
            /box-sizing\s*:\s*border-box/i.test(c) &&
            /padding\s*:/i.test(c) &&
            /border\s*:/i.test(c) &&
            /margin\s*:/i.test(c) &&
            /line-height\s*:/i.test(c)
          );
        },
      },
      {
        id: 'grad-css-ch03',
        chapterId: 'css-ch-03',
        chapterNumber: '03',
        chapterTitle: { en: 'Flexbox Layouts', ar: 'تخطيطات Flexbox المرنة' },
        requirement: {
          en: 'Build a Flexbox layout on .topbar / .nav with display: flex, justify-content, align-items, and gap.',
          ar: 'طبّق تخطيط Flexbox عبر display: flex و justify-content و align-items و gap.',
        },
        hint: {
          en: '.topbar { display: flex; justify-content: space-between; align-items: center; gap: 16px; }',
          ar: 'أضف display: flex مع justify-content و align-items و gap.',
        },
        check: (code: PlaygroundStarter) => {
          const c = cleanCss(code.css);
          return (
            /display\s*:\s*flex/i.test(c) &&
            /justify-content\s*:/i.test(c) &&
            /align-items\s*:/i.test(c) &&
            /gap\s*:/i.test(c)
          );
        },
      },
      {
        id: 'grad-css-ch04',
        chapterId: 'css-ch-04',
        chapterNumber: '04',
        chapterTitle: { en: 'CSS Grid Systems', ar: 'أنظمة شبكات CSS Grid' },
        requirement: {
          en: 'Arrange .grid cards using display: grid and grid-template-columns (e.g. repeat(...) or 1fr).',
          ar: 'نظّم البطاقات في .grid باستخدام display: grid و grid-template-columns.',
        },
        hint: {
          en: '.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }',
          ar: 'استخدم display: grid و grid-template-columns: repeat(...) مع gap.',
        },
        check: (code: PlaygroundStarter) => {
          const c = cleanCss(code.css);
          return /display\s*:\s*grid/i.test(c) && /grid-template-columns\s*:/i.test(c);
        },
      },
      {
        id: 'grad-css-ch05',
        chapterId: 'css-ch-05',
        chapterNumber: '05',
        chapterTitle: { en: 'Positioning, Responsive & Motion', ar: 'التموضع والتجاوب والحركة' },
        requirement: {
          en: 'Use :root custom properties (--var + var(--...)), position (sticky/relative/absolute), transition, and a @media query.',
          ar: 'استخدم متغيرات :root مع var()، وخاصية position، وانتقال transition، واستعلام @media.',
        },
        hint: {
          en: 'Declare :root { --ink: #111111; }, use var(--ink), add position: sticky, transition: transform 150ms ease, and @media (max-width: 640px) { ... }.',
          ar: 'أضف :root { --ink: #111; } و var(--ink) و position: sticky و transition و @media.',
        },
        check: (code: PlaygroundStarter) => {
          const c = cleanCss(code.css);
          return (
            /:root\s*\{[\s\S]*--[\w-]+\s*:/i.test(c) &&
            /var\(\s*--[\w-]+/i.test(c) &&
            /position\s*:\s*(sticky|relative|absolute|fixed)/i.test(c) &&
            /transition\s*:/i.test(c) &&
            /@media\s*\(/i.test(c)
          );
        },
      },
    ],
  },

  // =========================================================================
  // 3. JAVASCRIPT GRADUATION PROJECT (Covers all 5 JS Chapters + HTML/CSS)
  // =========================================================================
  {
    id: 'grad-javascript',
    languageId: 'javascript',
    title: {
      en: 'JavaScript Graduation Project: Persistent Task Tracker App',
      ar: 'مشروع تخرج JavaScript: تطبيق متابعة المهام التفاعلي',
    },
    subtitle: {
      en: 'Build a complete browser-run JavaScript app combining ES6 functions, array transformations, DOM events, async/await loading, and localStorage persistence across all 5 JS chapters.',
      ar: 'ابنِ تطبيق JavaScript تفاعلي متكامل يدمج الدوال والمتغيرات، تحويل المصفوفات، أحداث DOM، البرمجة غير المتزامنة Async/Await، والتخزين في localStorage عبر الفصول الخمسة.',
    },
    brief: {
      en: 'Complete script.js to power the HTML/CSS task board: manage task objects in an array, render filtered lists dynamically with createElement, handle form submission with preventDefault(), simulate async syncing with async/await + try/catch, and persist saved tasks in localStorage.',
      ar: 'أكمل ملف script.js لتشغيل لوحة المهام: خزّن المهام في مصفوفة كائنات، ارسم القائمة المفلترة ديناميكياً عبر createElement، عالج إرسال النموذج بـ preventDefault()، نفّذ جلب بيانات غير متزامن عبر async/await و try/catch، واحفظ البيانات في localStorage.',
    },
    estimatedMinutes: 45,
    simLanguage: 'javascript',
    defaultTab: 'js',
    starter: {
      html: `<main class="app">
  <h1>Task Workbench</h1>
  <form id="taskForm">
    <input id="taskInput" type="text" placeholder="Add a coding milestone..." />
    <button type="submit">Add Task</button>
  </form>
  <button id="syncBtn" type="button">Sync Recommended</button>
  <p id="statusText">Ready</p>
  <ul id="taskList"></ul>
</main>`,
      css: `body { font-family: system-ui, sans-serif; padding: 20px; background: #fff; color: #111; }
.app { max-width: 520px; border: 1px solid #e7e7e7; padding: 20px; }
form { display: flex; gap: 8px; margin-bottom: 12px; }
input { flex: 1; padding: 8px 10px; border: 1px solid #d4d4d4; }
button { background: #111; color: #fff; border: 0; padding: 8px 14px; cursor: pointer; }
#taskList { list-style: none; padding: 0; margin-top: 12px; }
#taskList li { padding: 8px 10px; border: 1px solid #e7e7e7; margin-bottom: 6px; }`,
      js: `const STORAGE_KEY = 'codepath_js_grad_tasks';

// TODO Ch 01: Write helper functions with const/let and conditional validation
// TODO Ch 02: Store task objects and transform/filter them with .map() and .filter()
// TODO Ch 03: Select DOM nodes with querySelector, listen to #taskForm submit + preventDefault(), and render <li> with createElement
// TODO Ch 04: Add an async function using await Promise.resolve(...) or fetch(...) to load recommended tasks
// TODO Ch 05: Wrap risky JSON/async operations in try { ... } catch and save/load tasks with localStorage`,
    },
    requirements: [
      {
        id: 'grad-js-ch01',
        chapterId: 'js-ch-01',
        chapterNumber: '01',
        chapterTitle: { en: 'Variables, Conditions & Functions', ar: 'المتغيرات والشروط والدوال' },
        requirement: {
          en: 'Declare state with const/let, write reusable functions (or arrow functions), and use if/else conditional logic.',
          ar: 'استخدم const/let، واكتب دوال قابلة لإعادة الاستخدام مع شروط if/else.',
        },
        hint: {
          en: 'Write functions like function renderTasks() { ... } or const saveTasks = () => { ... } with if checks.',
          ar: 'اكتب دوال واضحة مع جمل شرطية if.',
        },
        check: (code: PlaygroundStarter) => {
          const j = cleanJs(code.js);
          return (
            /\b(const|let)\b/.test(j) &&
            (/function\s+\w+\s*\(/.test(j) || /=>/.test(j)) &&
            /\bif\s*\(/.test(j)
          );
        },
      },
      {
        id: 'grad-js-ch02',
        chapterId: 'js-ch-02',
        chapterNumber: '02',
        chapterTitle: { en: 'Arrays, Objects & JSON Data', ar: 'المصفوفات والكائنات وبيانات JSON' },
        requirement: {
          en: 'Process task objects using .map() and .filter(), and serialize/parse data with JSON.stringify and JSON.parse.',
          ar: 'عالج المصفوفات باستخدام .map() و .filter() وحوّل البيانات عبر JSON.stringify و JSON.parse.',
        },
        hint: {
          en: 'Use tasks.filter(...) and tasks.map(...), plus JSON.stringify(tasks) / JSON.parse(raw).',
          ar: 'استخدم .map( و .filter( مع JSON.stringify و JSON.parse.',
        },
        check: (code: PlaygroundStarter) => {
          const j = cleanJs(code.js);
          return (
            /\.map\s*\(/.test(j) &&
            /\.filter\s*\(/.test(j) &&
            /JSON\.stringify\s*\(/.test(j) &&
            /JSON\.parse\s*\(/.test(j)
          );
        },
      },
      {
        id: 'grad-js-ch03',
        chapterId: 'js-ch-03',
        chapterNumber: '03',
        chapterTitle: { en: 'DOM Manipulation & User Events', ar: 'التحكم في DOM وأحداث المستخدم' },
        requirement: {
          en: 'Select elements via querySelector/getElementById, create <li> via createElement + append, and call preventDefault() on submit.',
          ar: 'حدّد العناصر عبر querySelector أو getElementById، وأنشئ <li> بـ createElement، واستدعِ preventDefault() في حدث submit.',
        },
        hint: {
          en: 'Attach form.addEventListener("submit", (e) => { e.preventDefault(); ... }) and render with document.createElement("li").',
          ar: 'اربط حدث submit مع e.preventDefault() وأنشئ العناصر بـ document.createElement.',
        },
        check: (code: PlaygroundStarter) => {
          const j = cleanJs(code.js);
          return (
            /(querySelector|getElementById)\s*\(/.test(j) &&
            /createElement\s*\(/.test(j) &&
            /\.(append|appendChild)\s*\(/.test(j) &&
            /addEventListener\s*\(/.test(j) &&
            /\.preventDefault\s*\(\s*\)/.test(j)
          );
        },
      },
      {
        id: 'grad-js-ch04',
        chapterId: 'js-ch-04',
        chapterNumber: '04',
        chapterTitle: { en: 'Promises, Async/Await & Fetch API', ar: 'الوعود و Async/Await وجلب البيانات' },
        requirement: {
          en: 'Implement an async function using await (with Promise or fetch) to load or sync tasks asynchronously.',
          ar: 'اكتب دالة async تستخدم await (مع Promise أو fetch) لمزامنة المهام غير المتزامنة.',
        },
        hint: {
          en: 'Example: async function syncTasks() { const data = await Promise.resolve([...]); ... }.',
          ar: 'استخدم async function و await مع Promise أو fetch.',
        },
        check: (code: PlaygroundStarter) => {
          const j = cleanJs(code.js);
          return (
            /\basync\b/.test(j) &&
            /\bawait\b/.test(j) &&
            /(new\s+Promise|Promise\.resolve|fetch\s*\()/.test(j)
          );
        },
      },
      {
        id: 'grad-js-ch05',
        chapterId: 'js-ch-05',
        chapterNumber: '05',
        chapterTitle: { en: 'Scope, Timers & Defensive Validation', ar: 'النطاق والمؤقتات والتحقق من الأخطاء' },
        requirement: {
          en: 'Validate trimmed input (.trim()), guard errors with try { ... } catch, and persist via localStorage.',
          ar: 'تحقق من الإدخال عبر .trim() واحمِ التنفيذ بـ try/catch واحفظ الحالة في localStorage.',
        },
        hint: {
          en: 'Use input.value.trim(), localStorage.getItem/setItem, and wrap parsing/async calls inside try { ... } catch (err) { ... }.',
          ar: 'استخدم .trim() و localStorage.getItem/setItem و try { ... } catch.',
        },
        check: (code: PlaygroundStarter) => {
          const j = cleanJs(code.js);
          return (
            /\.trim\s*\(\s*\)/.test(j) &&
            /\btry\s*\{[\s\S]*\}\s*catch\b/.test(j) &&
            /localStorage\.(getItem|setItem)\s*\(/.test(j)
          );
        },
      },
    ],
  },

  // =========================================================================
  // 4. REACT & TYPESCRIPT GRADUATION PROJECT (Covers all 5 React Chapters)
  // =========================================================================
  {
    id: 'grad-react',
    languageId: 'react',
    title: {
      en: 'React & TypeScript Graduation Project: Typed Course Studio',
      ar: 'مشروع تخرج React و TypeScript: استوديو إدارة المقررات',
    },
    subtitle: {
      en: 'Build a typed multi-component React interface uniting interfaces, union types, controlled forms, useEffect/useRef, custom hooks, composition, and CSS styling across all 5 React chapters.',
      ar: 'ابنِ تطبيق React و TypeScript متكامل يجمع بين الواجهات والأنواع الاتحادية والنماذج المتحكم بها و useEffect و useRef و Hook مخصص والتركيب عبر children وتنسيق CSS.',
    },
    brief: {
      en: 'Complete App.tsx and styles.css to deliver a typed Course Studio: define strict interfaces & union filters, build a reusable Card wrapper using children, create a custom use* hook, connect a controlled form with useRef focus, run a useEffect loader with loading/error states, and compute derived filtered items.',
      ar: 'أكمل ملف App.tsx و styles.css لبناء تطبيق إدارة المقررات: عرّف interface ونوع union للتصفية، أنشئ مكون تغليف يستقبل children، صمّم Hook مخصصاً يبدأ بـ use، اربط نموذجاً متحكماً به مع useRef و useEffect وحالتي loading و error وتصفية مشتقة.',
    },
    estimatedMinutes: 45,
    simLanguage: 'tsx',
    defaultTab: 'js',
    starter: {
      html: '',
      css: `.studio {
  max-width: 620px;
  padding: 20px;
  border: 1px solid #e7e7e7;
  font-family: system-ui, sans-serif;
}
.card {
  border: 1px solid #e7e7e7;
  padding: 12px 14px;
  margin-top: 10px;
}`,
      js: `interface CourseItem {
  id: number;
  title: string;
  done: boolean;
}

// TODO Ch 04: Define a TypeScript union type (e.g. type FilterMode = 'all' | 'done')
// TODO Ch 04: Create a custom hook (function useCourseFilter or useToggle) and a wrapper component accepting children

function App() {
  const [courses, setCourses] = useState<CourseItem[]>([
    { id: 1, title: 'TSX Foundations', done: true },
    { id: 2, title: 'State & Effects', done: false },
  ]);

  // TODO Ch 02-05: Add controlled input state, loading/error state, useRef, useEffect, and .filter() + .map(key=...)
  return (
    <div className="studio">
      <h1>Typed Course Studio</h1>
      <p>Complete all 5 React & TypeScript chapter milestones in App.tsx.</p>
    </div>
  );
}`,
    },
    requirements: [
      {
        id: 'grad-react-ch01',
        chapterId: 'react-ch-01',
        chapterNumber: '01',
        chapterTitle: { en: 'JSX, Components & TypeScript Props', ar: 'صياغة JSX والمكونات وخصائص TypeScript' },
        requirement: {
          en: 'Define typed component props with interface/type and render at least two components in JSX with props.',
          ar: 'عرّف أنواع خصائص المكونات بـ interface أو type واعرض مكونين على الأقل داخل JSX.',
        },
        hint: {
          en: 'Create a child component like function CourseCard({ item }: CourseCardProps) and render <CourseCard ... /> inside App.',
          ar: 'أنشئ مكوناً فرعياً بخصائص مكتوبة الأنواع واستدعه داخل App.',
        },
        check: (code: PlaygroundStarter) => {
          const j = cleanJs(code.js);
          const fnMatches =
            j.match(/(?:function\s+[A-Z]\w*\s*\(|(?:const|let)\s+[A-Z]\w*\s*(?::[^=]+)?=\s*(?:\([^)]*\)|[a-zA-Z_$]\w*)\s*=>)/g) ||
            [];
          return /(interface|type)\s+[A-Z]\w*Props/.test(j) && fnMatches.length >= 2 && /<[A-Z]\w+/.test(j);
        },
      },
      {
        id: 'grad-react-ch02',
        chapterId: 'react-ch-02',
        chapterNumber: '02',
        chapterTitle: { en: 'State, Forms, Conditionals & Lists', ar: 'الحالة والنماذج والشروط والقوائم' },
        requirement: {
          en: 'Use useState, render lists with .map() and key={...}, and wire a controlled input (value={...} + onChange) with onSubmit.',
          ar: 'استخدم useState، واعرض القوائم عبر .map() مع key، وأنشئ حقلاً متحكماً به (value و onChange) مع onSubmit.',
        },
        hint: {
          en: 'Add <form onSubmit={...}><input value={title} onChange={(e) => setTitle(e.target.value)} /></form> and render items with key={item.id}.',
          ar: 'استخدم useState و .map( مع key= وحقل إدخال عبر value و onChange و onSubmit.',
        },
        check: (code: PlaygroundStarter) => {
          const j = cleanJs(code.js);
          return (
            /useState/.test(j) &&
            /\.map\s*\(/.test(j) &&
            /key\s*=\s*\{/.test(j) &&
            /value\s*=\s*\{/.test(j) &&
            /onChange\s*=\s*\{/.test(j) &&
            /onSubmit\s*=\s*\{/.test(j)
          );
        },
      },
      {
        id: 'grad-react-ch03',
        chapterId: 'react-ch-03',
        chapterNumber: '03',
        chapterTitle: { en: 'Lifting State, useEffect & useRef', ar: 'رفع الحالة و useEffect و useRef' },
        requirement: {
          en: 'Lift a callback prop (on[Action]) to parent state, synchronize with useEffect(..., [...]), and focus/reference an input via useRef.',
          ar: 'ارفع دالة التحديث عبر خاصية callback (مثل onToggle)، واستخدم useEffect مع مصفوفة اعتماديات، وركّز الحقل عبر useRef.',
        },
        hint: {
          en: 'Pass an onToggle or onRemove callback to your child component, add useEffect(() => { ... }, [...]), and attach ref={inputRef} with useRef.',
          ar: 'استخدم دالة callback مثل onToggle و useEffect مع [] و useRef.',
        },
        check: (code: PlaygroundStarter) => {
          const j = cleanJs(code.js);
          return (
            /on[A-Z]\w*\s*=\s*\{/.test(j) &&
            /useEffect\s*\([\s\S]*,\s*\[[^\]]*\]\s*\)/.test(j) &&
            /useRef/.test(j)
          );
        },
      },
      {
        id: 'grad-react-ch04',
        chapterId: 'react-ch-04',
        chapterNumber: '04',
        chapterTitle: { en: 'TypeScript Unions, Custom Hooks & Composition', ar: 'الأنواع في TypeScript والـ Hooks المخصصة' },
        requirement: {
          en: 'Declare a TypeScript union type (a | b), implement a custom hook (function use[Name]), and compose UI with {children}.',
          ar: 'عرّف نوع Union في TypeScript (مثل a | b)، وأنشئ Hook مخصصاً يبدأ بـ use، ومكوّناً يقبل {children}.',
        },
        hint: {
          en: 'Define type FilterMode = "all" | "done";, function useToggle(...) or useFilter(...), and function Panel({ children }) { return <div>{children}</div>; }.',
          ar: 'أضف نوع union (|) ودالة Hook تبدأ بـ use ومكوّن يغلف {children}.',
        },
        check: (code: PlaygroundStarter) => {
          const j = cleanJs(code.js);
          return (
            /type\s+\w+\s*=\s*[^;]*\|/.test(j) &&
            /(?:function\s+use[A-Z]\w*\s*\(|(?:const|let)\s+use[A-Z]\w*\s*=)/.test(j) &&
            /(\{\s*children\s*\}|props\.children)/.test(j)
          );
        },
      },
      {
        id: 'grad-react-ch05',
        chapterId: 'react-ch-05',
        chapterNumber: '05',
        chapterTitle: { en: 'Async Data, CSS Styling & Derived State', ar: 'البيانات غير المتزامنة والتنسيق والحالة المشتقة' },
        requirement: {
          en: 'Manage loading/error UI states, derive filtered results via .filter(), and pair TSX className with styles in styles.css.',
          ar: 'أدر حالتي loading و error في الواجهة، واشتق النتائج عبر .filter()، وانسّق className في ملف CSS.',
        },
        hint: {
          en: 'Include loading and error conditional UI, compute filteredItems = courses.filter(...), and style custom classes in the CSS tab.',
          ar: 'اعرض حالات loading و error وصفِّ القائمة بـ .filter( وأضف تنسيقات CSS مناسبة.',
        },
        check: (code: PlaygroundStarter) => {
          const j = cleanJs(code.js);
          const c = cleanCss(code.css);
          return (
            /loading/i.test(j) &&
            /error/i.test(j) &&
            /\.filter\s*\(/.test(j) &&
            /className\s*=/.test(j) &&
            /\.[a-zA-Z_-]+\s*\{/.test(c)
          );
        },
      },
    ],
  },

  // =========================================================================
  // 5. BACKEND & SQL GRADUATION PROJECT (Covers all 5 Backend Chapters)
  // =========================================================================
  {
    id: 'grad-backend',
    languageId: 'backend',
    title: {
      en: 'Backend & SQL Graduation Project: Full-Stack Course Catalog API',
      ar: 'مشروع تخرج الخادم وقواعد البيانات: خادم وقاعدة بيانات متكاملة',
    },
    subtitle: {
      en: 'Build a complete Express + PostgreSQL-style API in server.ts and connect it to an interactive frontend in index.html—covering every route, middleware, SQL table, join, $1 parameter, and error guard from all 5 chapters.',
      ar: 'ابنِ خادم Express مع استعلامات SQL في server.ts واربطه بواجهة أمامية في index.html تشمل المسارات، الوسيط Middleware، إنشاء الجداول، الربط JOIN، المعاملات الآمنة $1، ومعالجة الأخطاء.',
    },
    brief: {
      en: 'Combine all 5 Backend & SQL chapters in one integrated project: configure Express + JSON middleware + process.env.PORT, protect mutating routes with validation (400) and auth (401) middleware, initialize relational SQL tables with CREATE TABLE & INSERT INTO via db.query(), query with JOIN + COUNT + GROUP BY + $1 parameters inside async try/catch handlers, and call fetch("/api/...") from index.html.',
      ar: 'ادمج الفصول الخمسة للخادم وقواعد البيانات: اضبط Express و process.env.PORT، احمِ المسارات بالتحقق (400) والمصادقة (401)، أنشئ الجداول والبيانات عبر CREATE TABLE و INSERT INTO، نفّذ استعلامات JOIN و COUNT و GROUP BY و $1 الآمنة داخل async و try/catch، واستدعِ fetch("/api/...") من index.html.',
    },
    estimatedMinutes: 45,
    simLanguage: 'typescript',
    defaultTab: 'js',
    starter: {
      html: `<section class="panel">
  <h2>Course Catalog Client</h2>
  <button id="loadCoursesBtn" type="button">Load Courses</button>
  <pre id="catalogOutput">Click "Load Courses" to call GET /api/courses</pre>
</section>
<script>
  // TODO Ch 05: Add click listener on #loadCoursesBtn calling fetch('/api/courses') and rendering JSON
</script>`,
      css: `.panel {
  border: 1px solid #e7e7e7;
  padding: 16px;
  font-family: system-ui, sans-serif;
}
button {
  background: #111111;
  color: #ffffff;
  border: none;
  padding: 8px 14px;
  cursor: pointer;
}
pre {
  margin-top: 12px;
  padding: 10px;
  background: #f5f5f5;
  border: 1px solid #e7e7e7;
  font-size: 12px;
}`,
      js: `const app = express();
app.use(express.json());

// TODO Ch 03: Initialize relational tables (tracks, courses) with db.query('CREATE TABLE ... PRIMARY KEY ...; INSERT INTO ...;')

// TODO Ch 02: Write auth/validation middleware checking authorization (401) or payload (400) and calling next()

// TODO Ch 04-05: Add async GET /api/courses (with JOIN / COUNT / GROUP BY or $1) and POST /api/courses inside try/catch (500/503)

// TODO Ch 01: Listen on process.env.PORT || 3000`,
    },
    requirements: [
      {
        id: 'grad-backend-ch01',
        chapterId: 'backend-ch-01',
        chapterNumber: '01',
        chapterTitle: { en: 'HTTP Server, Express Routes & Env Secrets', ar: 'خادم HTTP ومسارات Express ومتغيرات البيئة' },
        requirement: {
          en: 'Initialize express(), enable express.json(), read process.env.PORT, and call app.listen().',
          ar: 'هيّئ express() مع express.json() واقرأ process.env.PORT ثم شغّل الخادم بـ app.listen().',
        },
        hint: {
          en: 'Ensure const PORT = process.env.PORT || 3000; app.listen(PORT, ...); is present.',
          ar: 'استخدم express() و express.json() و process.env.PORT مع app.listen().',
        },
        check: (code: PlaygroundStarter) => {
          const j = cleanJs(code.js);
          return (
            /express\s*\(\s*\)/.test(j) &&
            /express\.json\s*\(\s*\)/.test(j) &&
            /process\.env\.PORT/.test(j) &&
            /app\.listen\s*\(/.test(j)
          );
        },
      },
      {
        id: 'grad-backend-ch02',
        chapterId: 'backend-ch-02',
        chapterNumber: '02',
        chapterTitle: { en: 'REST CRUD, Params, Middleware & Auth', ar: 'عمليات REST CRUD والوسيط Middleware والحماية' },
        requirement: {
          en: 'Define both app.get and app.post (or :id req.params), middleware calling next(), and 400 / 401 guard responses.',
          ar: 'عرّف مساري app.get و app.post، ودالة وسيط تستدعي next()، واستجابتي خطأ 400 و 401.',
        },
        hint: {
          en: 'Add a middleware function(req, res, next) checking auth (status(401)) and validate request inputs (status(400)).',
          ar: 'أضف app.get و app.post مع دالة next() وردود 400 و 401.',
        },
        check: (code: PlaygroundStarter) => {
          const j = cleanJs(code.js);
          return (
            /app\.get\s*\(/.test(j) &&
            /app\.post\s*\(/.test(j) &&
            /\bnext\s*\(\s*\)/.test(j) &&
            /\b400\b/.test(j) &&
            /\b401\b/.test(j)
          );
        },
      },
      {
        id: 'grad-backend-ch03',
        chapterId: 'backend-ch-03',
        chapterNumber: '03',
        chapterTitle: { en: 'Relational SQL Tables & Core Queries', ar: 'جداول SQL العلائقية والاستعلامات الأساسية' },
        requirement: {
          en: 'Create relational tables using CREATE TABLE (... PRIMARY KEY ...), seed rows with INSERT INTO, and query with SELECT ... FROM.',
          ar: 'أنشئ جداول عبر CREATE TABLE مع PRIMARY KEY وأدرج صفوفاً بـ INSERT INTO واستعلم عبر SELECT.',
        },
        hint: {
          en: 'Run db.query(`CREATE TABLE ... PRIMARY KEY ...; INSERT INTO ... VALUES ...;`) and query with SELECT.',
          ar: 'اكتب CREATE TABLE ... PRIMARY KEY و INSERT INTO و SELECT ... FROM.',
        },
        check: (code: PlaygroundStarter) => {
          const j = cleanJs(code.js);
          return (
            /CREATE\s+TABLE/i.test(j) &&
            /PRIMARY\s+KEY/i.test(j) &&
            /INSERT\s+INTO/i.test(j) &&
            /SELECT\s+[\s\S]+\s+FROM/i.test(j)
          );
        },
      },
      {
        id: 'grad-backend-ch04',
        chapterId: 'backend-ch-04',
        chapterNumber: '04',
        chapterTitle: { en: 'SQL Updates, Joins, Aggregates & $1 Safety', ar: 'التحديث والربط JOIN والتجميع وحماية المعاملات' },
        requirement: {
          en: 'Combine JOIN ... ON (or COUNT/GROUP BY) with parameterized $1 binding inside db.query(sql, [param]).',
          ar: 'استخدم JOIN ... ON أو COUNT/GROUP BY مع معامل $1 الآمن داخل db.query().',
        },
        hint: {
          en: 'Example: await db.query("SELECT ... FROM courses JOIN tracks ON ... WHERE tracks.id = $1", [id]) or use COUNT(*) ... GROUP BY.',
          ar: 'استخدم JOIN ... ON أو COUNT/GROUP BY مع تمرير المتغير عبر $1.',
        },
        check: (code: PlaygroundStarter) => {
          const j = cleanJs(code.js);
          return (
            (/JOIN\s+\w+[\s\S]*\bON\b/i.test(j) || (/COUNT\s*\(/i.test(j) && /GROUP\s+BY/i.test(j))) &&
            /\$1/.test(j)
          );
        },
      },
      {
        id: 'grad-backend-ch05',
        chapterId: 'backend-ch-05',
        chapterNumber: '05',
        chapterTitle: { en: 'Full-Stack API + SQL & Production Deployment', ar: 'الربط الكامل API + SQL ونشر الإنتاج' },
        requirement: {
          en: 'Handle async db.query inside try/catch (returning 500/503 or 404) AND connect index.html to call fetch("/api/...").',
          ar: 'نفّذ async/await db.query داخل try/catch واربط الواجهة في index.html باستدعاء fetch("/api/...").',
        },
        hint: {
          en: 'Wrap await db.query(...) in try { ... } catch (err) { res.status(503)... } and wire fetch("/api/courses") inside index.html.',
          ar: 'استخدم await db.query داخل try/catch وأضف fetch("/api/...") في ملف index.html.',
        },
        check: (code: PlaygroundStarter) => {
          const j = cleanJs(code.js);
          const h = cleanHtml(code.html);
          return (
            /\basync\b[\s\S]*await\s+db\.query\s*\(/.test(j) &&
            /\btry\s*\{[\s\S]*\}\s*catch\b/.test(j) &&
            /\b(404|500|503)\b/.test(j) &&
            /fetch\s*\(\s*['"]\/api\//i.test(h)
          );
        },
      },
    ],
  },
];

export function getGraduationProjectForLanguage(languageId: string): GraduationProject | undefined {
  return graduationProjects.find((p) => p.languageId === languageId);
}

export function getGraduationProjectById(projectId: string): GraduationProject | undefined {
  return graduationProjects.find((p) => p.id === projectId);
}
