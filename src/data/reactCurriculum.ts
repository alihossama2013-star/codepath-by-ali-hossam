import { Chapter, Lesson } from './types';

export const reactChapters: Chapter[] = [
  {
    id: 'react-ch-01',
    languageId: 'react',
    number: '01',
    title: { en: 'JSX, Components & TypeScript Props', ar: 'صياغة JSX والمكونات وخصائص TypeScript' },
    description: {
      en: 'Author declarative JSX, compose pure functional components, and type props strictly with TypeScript interfaces.',
      ar: 'اكتب واجهات JSX وصفية، وابنِ مكونات وظيفية، وحدد أنواع props بـ TypeScript.',
    },
  },
  {
    id: 'react-ch-02',
    languageId: 'react',
    number: '02',
    title: { en: 'State, Forms, Conditionals & Lists', ar: 'الحالة والنماذج والشروط والقوائم' },
    description: {
      en: 'Drive dynamic UI updates with useState, controlled form inputs, ternary guards, and keyed .map() lists.',
      ar: 'تحكم بالواجهة المتغيرة عبر useState والحقول المتحكَّم بها والعرض الشرطي والقوائم.',
    },
  },
  {
    id: 'react-ch-03',
    languageId: 'react',
    number: '03',
    title: { en: 'Lifting State, useEffect & useRef', ar: 'رفع الحالة ودورة الحياة useEffect و useRef' },
    description: {
      en: 'Share state via parent callbacks, synchronize external side effects with cleanup, and manage DOM refs.',
      ar: 'شارك الحالة بين المكونات، ونفّذ التأثيرات الجانبية في useEffect، وتفاعل مع العناصر عبر useRef.',
    },
  },
  {
    id: 'react-ch-04',
    languageId: 'react',
    number: '04',
    title: { en: 'TypeScript Unions, Custom Hooks & Composition', ar: 'الأنواع في TypeScript والـ Hooks المخصصة' },
    description: {
      en: 'Model union variants cleanly, reuse stateful hooks, and compose flexible UI shells with children props.',
      ar: 'صمّم أنواع Unions، وأعد استخدام المنطق بـ Custom Hooks مع تمرير children.',
    },
  },
  {
    id: 'react-ch-05',
    languageId: 'react',
    number: '05',
    title: { en: 'Async Data, CSS Styling & Derived State', ar: 'البيانات غير المتزامنة والتنسيق والحالة المشتقة' },
    description: {
      en: 'Manage loading/error/success async states, toggle semantic CSS classes in JSX, and derive computed state cleanly.',
      ar: 'أدر حالات التحميل والأخطاء، واربط تنسيقات CSS3 بالمكونات، واستنتج القيم المحسوبة بكفاءة.',
    },
  },
];

export const reactLessons: Lesson[] = [
  // ================= CHAPTER 01 =================
  {
    id: 'react-01-01',
    languageId: 'react',
    chapterId: 'react-ch-01',
    order: 1,
    durationMinutes: 14,
    tags: ['JSX', '{expression}', 'className'],
    tagSpecs: [
      {
        tag: 'JSX Expressions & className',
        syntax: `function App() {\n  const title = 'CodePath UI';\n  return <h1 className="hero">{title}</h1>;\n}`,
        attributes: { en: 'Use className instead of class; embed JS expressions inside {}', ar: 'استخدم className بدلاً من class وأدرج تعبيرات JS داخل {}' },
        description: {
          en: 'Compiles declarative UI markup directly into lightweight React elements.',
          ar: 'يحول وصف الواجهة التصريحي إلى عناصر React خفيفة.',
        },
      },
    ],
    title: { en: 'JSX Syntax & Dynamic Expressions', ar: 'صياغة JSX والتعبيرات الديناميكية' },
    summary: {
      en: 'Write clean JSX elements, bind dynamic JavaScript expressions in curly braces {}, and use className.',
      ar: 'اكتب عناصر JSX نظيفة وادمج التعبيرات البرمجية داخل {} مع سمة className.',
    },
    sections: [
      {
        heading: { en: 'HTML-Like Markup Inside Functions', ar: 'كتابة الواجهة داخل دوال TypeScript' },
        body: {
          en: 'JSX lets you describe UI directly inside TypeScript functions. Attributes use camelCase (className, htmlFor), and dynamic values live inside {}.',
          ar: 'يتيح JSX كتابة الواجهة داخل الدوال مع استخدام className بدل class وحصر التعبيرات المتغيرة داخل {}.',
        },
        code: `function App() {\n  const track = 'React & TS';\n  return (\n    <section className="box">\n      <h2>{track}</h2>\n    </section>\n  );\n}`,
        codeLanguage: 'tsx',
      },
    ],
    challenge: {
      en: 'Render an App component using dynamic {} JSX expressions and a styled className.',
      ar: 'أنشئ مكون App يستخدم تعبيرات {} في JSX مع فئة CSS عبر className.',
    },
    starterCode: {
      html: ``,
      css: `.box { border: 1px solid #111; padding: 14px; }`,
      js: `function App() {\n  const student = 'CodePath Builder';\n  return <div className="box"><strong>Welcome, {student}</strong></div>;\n}`,
    },
    exercises: [
      {
        id: 'react-01-01-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Pure JSX Expression Component', ar: 'المهمة 01 · مكون JSX مع تعبيرات {}' },
        prompt: {
          en: 'Write `function App()` returning a `<main>` containing an `<h1>` that interpolates `const title` inside `{title}`.',
          ar: 'اكتب `function App()` تُعيد `<main>` وبداخله `<h1>` يعرض متغير `const title` داخل `{title}`.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `function App() {\n  const title = 'JSX Ready';\n  // Return JSX interpolating {title}\n}`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Defines App component returning JSX', 'يعرّف مكون App يُرجع JSX'), ok: /function\s+App|const\s+App\s*=/.test(js) && /return\s*\(?[\s\n]*</.test(js) },
            { label: msg('Interpolates expression using {...}', 'يدمج متغيراً داخل الأقواس {...}'), ok: /\{[a-zA-Z_$][\w.]*\}/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'react-01-01-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Integrate React className + CSS3 Card', ar: 'المهمة 02 · ربط className في React مع CSS3' },
        prompt: {
          en: 'Style `.badge-card` in the CSS tab (border + padding), then apply `className="badge-card"` on a JSX card with `{label}` in App.tsx.',
          ar: 'نسّق `.badge-card` في تبويب CSS، ثم طبّق `className="badge-card"` في مكون JSX لعرض `{label}`.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: `/* Style .badge-card in CSS */\n`,
          js: `function App() {\n  const label = 'Track 04';\n  return <div>{/* Add className="badge-card" and {label} */}</div>;\n}`,
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('CSS styles .badge-card', 'تنسّق CSS الفئة .badge-card'), ok: /\.badge-card\s*\{[^}]+\}/s.test(css) },
            { label: msg('TSX binds className="badge-card" and {...}', 'يربط TSX السمة className="badge-card" مع {...}'), ok: /className\s*=\s*["']badge-card["']/.test(js) && /\{[a-zA-Z_$]/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'react-01-01-q1',
        question: { en: 'Which JSX attribute assigns CSS classes to an element?', ar: 'ما السمة الصحيحة لإضافة فئات CSS لعناصر JSX؟' },
        options: [
          { en: 'className', ar: 'className' },
          { en: 'cssClass', ar: 'cssClass' },
          { en: 'styleName', ar: 'styleName' },
        ],
        correctIndex: 0,
        explanation: { en: 'Because class is a reserved JavaScript keyword, JSX uses className.', ar: 'لأن class كلمة محجوزة في JavaScript، تستخدم JSX كلمة className.' },
      },
    ],
  },

  {
    id: 'react-01-02',
    languageId: 'react',
    chapterId: 'react-ch-01',
    order: 2,
    durationMinutes: 14,
    tags: ['<Component />', '<>Fragment</>', 'compose'],
    tagSpecs: [
      {
        tag: 'Reusable Components & <>Fragments</>',
        syntax: `function Tag({ text }) {\n  return <span className="tag">{text}</span>;\n}\nfunction App() {\n  return (<><Tag text="React" /><Tag text="TS" /></>);\n}`,
        attributes: { en: 'Component names must start with Capital letters; <> wraps siblings', ar: 'أسماء المكونات تبدأ بحرف كبير؛ و <> يجمع العناصر دون div زائد' },
        description: {
          en: 'Lets you break large pages into small, readable, testable building blocks.',
          ar: 'يقسّم الواجهات الكبيرة إلى وحدات مستقلة يسهل صيانتها وإعادة استخدامها.',
        },
      },
    ],
    title: { en: 'Functional Components & React Fragments', ar: 'المكونات الوظيفية ووسوم Fragment' },
    summary: {
      en: 'Compose multiple PascalCase child components cleanly inside <>...</> React Fragments.',
      ar: 'ركّب مكونات فرعية متعددة تبدأ بحرف كبير داخل <>...</> دون إضافة وسوم DOM زائدة.',
    },
    sections: [
      {
        heading: { en: 'PascalCase Component Tree', ar: 'شجرة المكونات' },
        body: {
          en: 'React treats lowercase `<div />` as HTML and capitalized `<Card />` as your custom component function. Use `<>...</>` fragments to group siblings cleanly.',
          ar: 'تُميز React المكونات المخصصة ببدئها بحرف كبير مثل `<Card />`، وتجمع `<>...</>` عدة عناصر متجاورة دون تلويث شجرة DOM.',
        },
        code: `function Header() { return <h2>Module 01</h2>; }\nfunction App() {\n  return (<><Header /><p>Composed cleanly.</p></>);\n}`,
        codeLanguage: 'tsx',
      },
    ],
    challenge: {
      en: 'Create a child component and render two instances of it inside a React Fragment <>...</>.',
      ar: 'أنشئ مكوناً فرعياً واعرضه مرتين داخل React Fragment <>...</>.',
    },
    starterCode: {
      html: ``,
      css: `.chip { display: inline-block; border: 1px solid #111; padding: 4px 10px; margin-right: 6px; }`,
      js: `function Chip() {\n  return <span className="chip">Skill</span>;\n}\nfunction App() {\n  return (<><Chip /><Chip /></>);\n}`,
    },
    exercises: [
      {
        id: 'react-01-02-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Child Component + Fragment', ar: 'المهمة 01 · مكون فرعي مع Fragment' },
        prompt: {
          en: 'Define a PascalCase child component (e.g. `function Header()`) and render it inside `App()` wrapped in `<>...</>`.',
          ar: 'أنشئ مكوناً فرعياً بحرف كبير مثل `Header` واستدعه داخل `App()` مغلفاً بـ `<>...</>`.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `// Define Header component and wrap inside <>...</> in App\nfunction App() {\n  return <></>;\n}`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Defines a custom child component rendered in JSX', 'يعرّف مكوناً فرعياً ويستخدمه في JSX'), ok: /<[A-Z][A-Za-z0-9]*/.test(js) },
            { label: msg('Uses React Fragment <>...</>', 'يستخدم React Fragment <>...</>'), ok: /<>[\s\S]*<\/>/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'react-01-02-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Flex Toolbar of Components (CSS + TSX)', ar: 'المهمة 02 · شريط مكونات بـ Flexbox و TSX' },
        prompt: {
          en: 'Style `.row { display: flex; gap: 8px; }` in CSS and render two custom `<Badge />` components inside `<div className="row">` in App.tsx.',
          ar: 'نسّق `.row` باستخدام Flexbox في CSS واعرض مكوني `<Badge />` داخل `<div className="row">` في App.tsx.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: `.row { display: flex; gap: 8px; }\n.badge { border: 1px solid #111; padding: 6px 10px; }`,
          js: `function Badge() {\n  return <span className="badge">React</span>;\n}\nfunction App() {\n  return <div className="row"></div>;\n}`,
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('CSS uses display: flex on .row', 'تطبّق CSS خاصية display: flex على .row'), ok: /display\s*:\s*flex/i.test(css) },
            { label: msg('TSX renders child component inside .row', 'يعرض TSX المكون الفرعي داخل .row'), ok: /<[A-Z]\w*/.test(js) && /className\s*=\s*["']row["']/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'react-01-02-q1',
        question: { en: 'Why must custom React component names start with a capital letter?', ar: 'لماذا يجب أن يبدأ اسم مكون React بحرف كبير؟' },
        options: [
          { en: 'So JSX distinguishes custom components from built-in lowercase HTML tags', ar: 'لتمييز المكونات المخصصة عن وسوم HTML القياسية الصغيرة' },
          { en: 'TypeScript bans lowercase functions', ar: 'لأن TypeScript يمنع الحروف الصغيرة' },
          { en: 'For faster CSS downloads', ar: 'لتسريع تحميل CSS' },
        ],
        correctIndex: 0,
        explanation: { en: 'Lowercase tags compile to DOM strings like "div", while PascalCase resolves your component function.', ar: 'الأسماء بحرف صغير تُعتبر وسوم HTML، بينما الحرف الكبير يشير إلى مكون مخصص.' },
      },
    ],
  },

  {
    id: 'react-01-03',
    languageId: 'react',
    chapterId: 'react-ch-01',
    order: 3,
    durationMinutes: 15,
    tags: ['interface Props', 'props', 'readonly'],
    tagSpecs: [
      {
        tag: 'interface Props',
        syntax: `interface CardProps {\n  title: string;\n  lessons?: number;\n}\nfunction Card({ title, lessons = 16 }: CardProps) {\n  return <div>{title} ({lessons})</div>;\n}`,
        attributes: { en: 'interface enforces prop types at compile time; ? marks optional props', ar: 'interface تضمن أنواع الخصائص؛ و ? تحدد الخصائص الاختيارية' },
        description: {
          en: 'Catches missing or mistyped props immediately before code even runs in the browser.',
          ar: 'يكتشف نقص الخصائص أو أخطاء أنواعها أثناء الكتابة قبل تشغيل المتصفح.',
        },
      },
    ],
    title: { en: 'TypeScript Interfaces & Component Props', ar: 'واجهات TypeScript وتمرير الخصائص Props' },
    summary: {
      en: 'Type every component input cleanly with TypeScript interfaces, optional fields (?), and default values.',
      ar: 'حدّد أنواع مدخلات كل مكون بدقة عبر interface مع الحقول الاختيارية والقيم الافتراضية.',
    },
    sections: [
      {
        heading: { en: 'Strict Props Contracts', ar: 'عقود الخصائص الصارمة' },
        body: {
          en: 'Define an `interface` for each reusable component so callers always supply exact data types, while keeping props strictly read-only inside the child.',
          ar: 'أنشئ interface لكل مكون ليضمن المطورون تمرير البيانات بالنوع الصحيح مع بقاء props للقراءة فقط.',
        },
        code: `interface LessonCardProps {\n  title: string;\n  minutes: number;\n}\nfunction LessonCard({ title, minutes }: LessonCardProps) {\n  return <div className="card"><strong>{title}</strong> · {minutes}m</div>;\n}\nfunction App() {\n  return <LessonCard title="TSX Props" minutes={15} />;\n}`,
        codeLanguage: 'tsx',
      },
    ],
    challenge: {
      en: 'Declare a TypeScript interface for props, destructure them, and pass values from App.',
      ar: 'عرّف interface في TypeScript للخصائص ومرر القيم من مكون App.',
    },
    starterCode: {
      html: ``,
      css: `.card { border: 1px solid #111; padding: 12px; }`,
      js: `interface CardProps {\n  title: string;\n  level: string;\n}\nfunction Card({ title, level }: CardProps) {\n  return <div className="card"><h3>{title}</h3><p>{level}</p></div>;\n}\nfunction App() {\n  return <Card title="TypeScript" level="Chapter 01" />;\n}`,
    },
    exercises: [
      {
        id: 'react-01-03-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Typed Props Interface', ar: 'المهمة 01 · تعريف interface للخصائص' },
        prompt: {
          en: 'Declare `interface BadgeProps { label: string; }` and render `<Badge label="Typed" />` inside `App()`.',
          ar: 'عرّف `interface BadgeProps` ثم أنشئ مكون `Badge` يستقبل `label` ويعرضه داخل `App()`.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `// Define interface BadgeProps and Badge component\nfunction App() {\n  return <main></main>;\n}`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Declares TypeScript interface', 'يعرّف واجهة TypeScript interface'), ok: /\binterface\s+[A-Z]\w*/.test(js) },
            { label: msg('Passes prop from App to child component', 'يمرر الخاصية من App للمكون الفرعي'), ok: /<[A-Z]\w+\s+[a-zA-Z]+=\{?['"]/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'react-01-03-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Styled Stat Card with Typed Props (CSS + TSX)', ar: 'المهمة 02 · بطاقة إحصائية منسقة مع Props' },
        prompt: {
          en: 'Style `.stat-card` in CSS, define `interface StatProps { title: string; value: number }` in TSX, and render `<StatCard />` inside `App()`.',
          ar: 'نسّق `.stat-card` في CSS، وعرّف `interface StatProps` في TSX لعرض بطاقة `<StatCard />` داخل `App()`.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: `.stat-card { border: 1px solid #111; padding: 14px; display: inline-block; }`,
          js: `interface StatProps {\n  title: string;\n  value: number;\n}\n// Build StatCard and render inside App\nfunction App() {\n  return <div></div>;\n}`,
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('CSS styles .stat-card', 'تنسّق CSS الفئة .stat-card'), ok: /\.stat-card\s*\{[^}]+\}/s.test(css) },
            { label: msg('TSX uses interface + StatCard with className="stat-card"', 'يستخدم TSX الواجهة ويعرض StatCard بالفئة .stat-card'), ok: /interface\s+\w+/.test(js) && /stat-card/.test(js) && /<[A-Z]\w*/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'react-01-03-q1',
        question: { en: 'What does the `?` in `subtitle?: string` mean inside a TypeScript props interface?', ar: 'ماذا تعني علامة `?` في `subtitle?: string` داخل interface؟' },
        options: [
          { en: 'The subtitle prop is optional when rendering the component', ar: 'أن الخاصية subtitle اختيارية عند استخدام المكون' },
          { en: 'The prop is deleted at runtime', ar: 'تُحذف الخاصية تلقائياً' },
          { en: 'It converts strings into numbers', ar: 'تحول النص إلى رقم' },
        ],
        correctIndex: 0,
        explanation: { en: 'Optional properties let parents omit non-required props cleanly.', ar: 'الخاصية الاختيارية تسمح بتجاهل تمريرها دون خطأ TypeScript.' },
      },
    ],
  },

  // ================= CHAPTER 02 =================
  {
    id: 'react-02-01',
    languageId: 'react',
    chapterId: 'react-ch-02',
    order: 1,
    durationMinutes: 15,
    tags: ['useState', 'onClick', 'setState(c => c + 1)'],
    tagSpecs: [
      {
        tag: 'useState Hook & Functional Updates',
        syntax: `const [count, setCount] = useState(0);\n<button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>`,
        attributes: { en: 'Functional updater (c => c + 1) reads the freshest state safely', ar: 'دالة التحديث (c => c + 1) تقرأ أحدث قيمة للحالة بأمان' },
        description: {
          en: 'Triggers a deterministic React re-render whenever state changes.',
          ar: 'تعيد رسم المكون تلقائياً فور تحديث الحالة.',
        },
      },
    ],
    title: { en: 'useState Hook & Event Handlers', ar: 'إدارة الحالة بـ useState وأحداث النقر' },
    summary: {
      en: 'Track interactive state with useState and update values reliably using functional updater callbacks.',
      ar: 'تتبّع الحالة التفاعلية عبر useState وحدّثها بأمان باستخدام دوال التحديث.',
    },
    sections: [
      {
        heading: { en: 'State Triggers Re-Renders', ar: 'تحديث الحالة يعيد رسم الواجهة' },
        body: {
          en: 'React ignores direct variable mutations; always invoke the setter function returned by useState so React knows to refresh the screen.',
          ar: 'تعديل المتغير مباشرة لا يعيد رسم الشاشة؛ استخدم دائماً دالة التحديث مثل setCount.',
        },
        code: `function App() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(c => c + 1)}>Clicks: {count}</button>;\n}`,
        codeLanguage: 'tsx',
      },
    ],
    challenge: {
      en: 'Implement a working counter in React using useState and onClick.',
      ar: 'ابنِ عدّاداً تفاعلياً في React باستخدام useState وحدث onClick.',
    },
    starterCode: {
      html: ``,
      css: `button { background: #111; color: #fff; border: 0; padding: 8px 16px; cursor: pointer; }`,
      js: `function App() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>;\n}`,
    },
    exercises: [
      {
        id: 'react-02-01-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Pure useState Counter', ar: 'المهمة 01 · عدّاد useState' },
        prompt: {
          en: 'Use `useState(0)` inside `App()` and render a `<button onClick={...}>` that increments the count.',
          ar: 'استخدم `useState(0)` داخل `App()` وأضف زر `<button onClick={...}>` يزيد العدّاد.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `function App() {\n  // const [count, setCount] = useState(0);\n  return <button>0</button>;\n}`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Calls useState()', 'يستدعي useState()'), ok: /\buseState\s*\(/.test(js) },
            { label: msg('Wires onClick handler updating state', 'يربط onClick بتحديث الحالة'), ok: /onClick\s*=/.test(js) && /set[A-Z]\w*\s*\(/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'react-02-01-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Interactive Toggle Card (CSS + TSX State)', ar: 'المهمة 02 · بطاقة تبديل منسقة (CSS + useState)' },
        prompt: {
          en: 'Style `.card` and `.card.active` in CSS, then toggle `className={active ? "card active" : "card"}` via `useState(false)` in TSX.',
          ar: 'نسّق `.card` و `.card.active` في CSS ثم بدّل الفئة حسب حالة `useState(false)` عند النقر في TSX.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: `.card { border: 1px solid #ccc; padding: 14px; }\n.card.active { border-color: #111; background: #111; color: #fff; }`,
          js: `function App() {\n  const [active, setActive] = useState(false);\n  return <div><button onClick={() => setActive(a => !a)}>Toggle</button></div>;\n}`,
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('CSS defines .card.active', 'تنسّق CSS حالة .card.active'), ok: /\.card\.active|\.active\s*\{/s.test(css) },
            { label: msg('TSX binds className dynamically with useState', 'يربط TSX السمة className ديناميكياً عبر useState'), ok: /useState/.test(js) && /className\s*=\s*\{/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'react-02-01-q1',
        question: { en: 'Why prefer `setCount(prev => prev + 1)` over `setCount(count + 1)`?', ar: 'لماذا نفضّل `setCount(prev => prev + 1)` على `setCount(count + 1)`؟' },
        options: [
          { en: 'Guarantees each queued update computes from the latest pending state', ar: 'يضمن الحساب بناءً على أحدث قيمة متتالية للحالة' },
          { en: 'Avoids re-rendering', ar: 'يمنع إعادة الرسم' },
          { en: 'Turns numbers into booleans', ar: 'يحوّل الرقم لقيمة منطقية' },
        ],
        correctIndex: 0,
        explanation: { en: 'Functional updates prevent stale closure bugs during batched updates.', ar: 'تحمي دالة التحديث من استخدام قيمة قديمة للحالة عند تكرار النقرات السريعة.' },
      },
    ],
  },

  {
    id: 'react-02-02',
    languageId: 'react',
    chapterId: 'react-ch-02',
    order: 2,
    durationMinutes: 14,
    tags: ['value={val}', 'onChange', 'controlled'],
    tagSpecs: [
      {
        tag: 'Controlled Inputs',
        syntax: `<input\n  value={name}\n  onChange={(e) => setName(e.target.value)}\n/>`,
        attributes: { en: 'React state acts as the single source of truth for the input value', ar: 'تكون حالة React هي المرجع الوحيد لقيمة الحقل' },
        description: {
          en: 'Keeps UI previews, validation, and form submission tightly synchronized.',
          ar: 'يبقي المعاينة الحية والتحقق من الإدخال متزامنين مع كل حرف.',
        },
      },
    ],
    title: { en: 'Controlled Inputs & Live Form State', ar: 'الحقول المتحكَّم بها وإدارة النماذج' },
    summary: {
      en: 'Bind input value and onChange listeners to React state for instant validation and live preview.',
      ar: 'اربط قيمة الحقل وحدث onChange بحالة React للتحقق والمعاينة الفورية.',
    },
    sections: [
      {
        heading: { en: 'Single Source of Truth', ar: 'مصدر الحقيقة الواحد' },
        body: {
          en: 'By wiring both `value={text}` and `onChange={e => setText(e.target.value)}`, clearing or validating inputs requires only calling `setText("")`.',
          ar: 'بربط value و onChange معاً، يصبح التحقق من الحقل أو تفريغه محكوماً عبر setText فقط.',
        },
        code: `function App() {\n  const [name, setName] = useState('Sara');\n  return (<><input value={name} onChange={(e) => setName(e.target.value)} /><p>Hello, {name}</p></>);\n}`,
        codeLanguage: 'tsx',
      },
    ],
    challenge: {
      en: 'Create a controlled input bound via value and onChange, displaying live character count.',
      ar: 'أنشئ حقل إدخال متحكماً به عبر value و onChange مع عرض طول النص فورياً.',
    },
    starterCode: {
      html: ``,
      css: `input { padding: 8px; border: 1px solid #111; width: 100%; }`,
      js: `function App() {\n  const [text, setText] = useState('');\n  return (<><input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type..." /><p>Chars: {text.length}</p></>);\n}`,
    },
    exercises: [
      {
        id: 'react-02-02-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Controlled Input Binding', ar: 'المهمة 01 · ربط حقل متحكم به' },
        prompt: {
          en: 'Hold `const [query, setQuery] = useState("")` and connect `<input value={query} onChange={(e) => setQuery(e.target.value)} />`.',
          ar: 'استخدم `useState("")` واربط `<input>` عبر `value` و `onChange` مع عرض القيمة أسفله.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `function App() {\n  const [query, setQuery] = useState('');\n  return <div>{/* Controlled input + live preview */}</div>;\n}`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Binds value={...} and onChange={...}', 'يربط value و onChange بالحالة'), ok: /value\s*=\s*\{/.test(js) && /onChange\s*=\s*\{/.test(js) },
            { label: msg('Reads e.target.value', 'يقرأ e.target.value'), ok: /target\.value/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'react-02-02-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Styled Controlled Form (CSS + TSX)', ar: 'المهمة 02 · نموذج متحكم به منسق (CSS + TSX)' },
        prompt: {
          en: 'Style `.field` with `:focus` border in CSS and build a controlled `<form onSubmit={...}>` with `<label htmlFor="...">` in TSX.',
          ar: 'نسّق `.field` في CSS وابنِ `<form onSubmit>` متحكماً به مع `<label htmlFor>` في TSX.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: `.field { padding: 8px 10px; border: 1px solid #999; }\n.field:focus { outline: none; border-color: #111; }`,
          js: `function App() {\n  const [email, setEmail] = useState('');\n  return <form>{/* label htmlFor + controlled .field input */}</form>;\n}`,
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('CSS styles .field and focus state', 'تنسّق CSS حقل .field'), ok: /\.field/.test(css) },
            { label: msg('TSX includes htmlFor, controlled value, and onChange', 'يتضمن TSX سمة htmlFor و value و onChange'), ok: /htmlFor/.test(js) && /value\s*=/.test(js) && /onChange\s*=/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'react-02-02-q1',
        question: { en: 'What makes a React `<input>` a "controlled component"?', ar: 'ما الذي يجعل `<input>` مكوناً متحكَّماً به في React؟' },
        options: [
          { en: 'Its value prop is driven by React state and updated via onChange', ar: 'تحكم حالة React في خاصية value وتحديثها عبر onChange' },
          { en: 'It has disabled="true"', ar: 'تعطيله بـ disabled' },
          { en: 'It has no name attribute', ar: 'عدم وجود سمة name' },
        ],
        correctIndex: 0,
        explanation: { en: 'React state stays the single source of truth for controlled form controls.', ar: 'تبقى حالة React هي المرجع المتحكم في قيمة الحقل دائماً.' },
      },
    ],
  },

  {
    id: 'react-02-03',
    languageId: 'react',
    chapterId: 'react-ch-02',
    order: 3,
    durationMinutes: 14,
    tags: ['condition && <UI />', '? : ternary', 'early return'],
    tagSpecs: [
      {
        tag: 'Conditional JSX Rendering',
        syntax: `{isOpen && <Panel />}\n{hasItems ? <List /> : <EmptyState />}`,
        attributes: { en: 'Use Boolean guards (items.length > 0 &&) to avoid rendering 0', ar: 'استخدم شرطاً منطقياً صريحاً مثل items.length > 0 لتفادي طباعة 0' },
        description: {
          en: 'Shows loading banners, error alerts, or empty states cleanly from boolean expressions.',
          ar: 'يعرض رسائل التحميل أو الفراغ أو النجاح مباشرة من الشروط المنطقية.',
        },
      },
    ],
    title: { en: 'Conditional Rendering (? : & &&)', ar: 'العرض الشرطي في React' },
    summary: {
      en: 'Render alternative views cleanly with ternary ? : branches, logical && guards, and early returns.',
      ar: 'بدّل عرض الواجهات بوضوح باستخدام الشروط الثلاثية ? : ومعامل &&.',
    },
    sections: [
      {
        heading: { en: 'Avoiding Accidental 0 in JSX', ar: 'تجنب طباعة الصفر في &&' },
        body: {
          en: 'Because `0 && <List />` renders the digit `0` on screen, always write `items.length > 0 && <List />` or use a ternary `items.length > 0 ? <List /> : <Empty />`.',
          ar: 'إذا كانت قيمة الطرف الأيسر `0` فسيطبع React الرقم 0 على الشاشة، لذا اكتب `items.length > 0 &&` أو استخدم `? :`.',
        },
        code: `function App() {\n  const [open, setOpen] = useState(true);\n  return (<><button onClick={() => setOpen(v => !v)}>Toggle</button>{open ? <p>Visible</p> : <p>Hidden</p>}</>);\n}`,
        codeLanguage: 'tsx',
      },
    ],
    challenge: {
      en: 'Switch between two UI states using ternary ? : or logical && conditional rendering.',
      ar: 'بدّل بين حالتي عرض في JSX باستخدام ? : أو && بناءً على useState.',
    },
    starterCode: {
      html: ``,
      css: `.banner { border: 1px solid #111; padding: 10px; margin-top: 8px; }`,
      js: `function App() {\n  const [show, setShow] = useState(true);\n  return (<><button onClick={() => setShow(s => !s)}>{show ? 'Hide' : 'Show'}</button>{show && <div className="banner">Details Active</div>}</>);\n}`,
    },
    exercises: [
      {
        id: 'react-02-03-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Ternary & Guarded Conditional JSX', ar: 'المهمة 01 · العرض الشرطي في JSX' },
        prompt: {
          en: 'Use `useState(false)` for `open` and render conditional JSX using `? :` or `&&` when toggled by a button.',
          ar: 'استخدم `useState(false)` وبدّل المحتوى المعروض باستخدام `? :` أو `&&` عند نقر الزر.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `function App() {\n  const [open, setOpen] = useState(false);\n  return <div>{/* Button + conditional JSX */}</div>;\n}`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Uses conditional JSX (? : or &&)', 'يستخدم العرض الشرطي (? : أو &&)'), ok: /\{[^}]*(\?|&&)[^}]*</.test(js) || /return\s+[\s\S]*\?/.test(js) },
            { label: msg('Toggles boolean state with useState', 'يبدّل الحالة المنطقية عبر useState'), ok: /useState/.test(js) && /onClick/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'react-02-03-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Tabbed View Switcher (CSS + Conditional TSX)', ar: 'المهمة 02 · مبدّل تبويبات (CSS + TSX)' },
        prompt: {
          en: 'Style `.tab.selected` in CSS and render two tab buttons in TSX that conditionally switch between panels.',
          ar: 'نسّق `.tab.selected` في CSS وأنشئ زري تبويب في TSX يبدّلان اللوحة المعروضة بالشرط.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: `.tabs { display: flex; gap: 6px; margin-bottom: 10px; }\n.tab { border: 1px solid #111; padding: 6px 12px; background: #fff; }\n.tab.selected { background: #111; color: #fff; }`,
          js: `function App() {\n  const [tab, setTab] = useState('a');\n  return <div>{/* Render tabs + conditional view */}</div>;\n}`,
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('CSS styles .tab.selected', 'تنسّق CSS حالة .tab.selected'), ok: /\.tab\.selected|\.selected/.test(css) },
            { label: msg('TSX switches view conditionally with useState', 'يبدّل TSX اللوحة شرطياً عبر useState'), ok: /useState/.test(js) && /(\?|&&)/.test(js) && /selected/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'react-02-03-q1',
        question: { en: 'What renders if you write `{count && <Badge />}` when `count` is `0`?', ar: 'ماذا يظهر على الشاشة عند كتابة `{count && <Badge />}` إذا كانت `count` تساوي `0`؟' },
        options: [
          { en: 'The number 0 is rendered on screen', ar: 'يُطبع الرقم 0 نفسه على الشاشة' },
          { en: 'Nothing renders', ar: 'لا يظهر شيء' },
          { en: 'It throws a crash', ar: 'ينهار التطبيق' },
        ],
        correctIndex: 0,
        explanation: { en: 'Convert numbers explicitly (`count > 0 && <Badge />`) so 0 never leaks into JSX.', ar: 'حوّل الأرقام لقيمة منطقية (`count > 0 &&`) حتى لا يطبع 0 في الواجهة.' },
      },
    ],
  },

  {
    id: 'react-02-04',
    languageId: 'react',
    chapterId: 'react-ch-02',
    order: 4,
    durationMinutes: 15,
    tags: ['.map()', 'key={id}', 'list'],
    tagSpecs: [
      {
        tag: 'Rendering Keyed Lists',
        syntax: `{items.map((item) => (\n  <li key={item.id}>{item.title}</li>\n))}`,
        attributes: { en: 'Every mapped element needs a stable unique key prop', ar: 'كل عنصر ناتج عن map يحتاج سمة key فريدة وثابتة' },
        description: {
          en: 'Lets React reconcile inserts, reorders, and deletions cleanly without losing state.',
          ar: 'يمكّن React من تتبع الإضافات وإعادة الترتيب بدقة.',
        },
      },
    ],
    title: { en: 'Rendering Lists with .map() & Stable Keys', ar: 'عرض القوائم بـ map والمفاتيح الثابتة key' },
    summary: {
      en: 'Render dynamic data arrays using .map() paired with stable unique ID keys rather than array indexes.',
      ar: 'اعرض المصفوفات عبر .map() مع مفتاح key فريد لكل عنصر بدلاً من الفهرس index.',
    },
    sections: [
      {
        heading: { en: 'Why Stable Keys Matter', ar: 'أهمية المفتاح الفريد key' },
        body: {
          en: 'Using `item.id` as the `key` ensures React updates or removes the exact list row when items reorder, avoiding stale input values.',
          ar: 'استخدام معرف العنصر `item.id` كمفتاح `key` يمنع اختلاط العناصر عند الإضافة أو الحذف.',
        },
        code: `function App() {\n  const courses = [{ id: 'h', name: 'HTML5' }, { id: 'c', name: 'CSS3' }];\n  return <ul>{courses.map((c) => <li key={c.id}>{c.name}</li>)}</ul>;\n}`,
        codeLanguage: 'tsx',
      },
    ],
    challenge: {
      en: 'Map an array of objects to JSX elements with a stable `key={item.id}` prop.',
      ar: 'اعرض مصفوفة كائنات في JSX باستخدام .map() وتمرير `key={item.id}`.',
    },
    starterCode: {
      html: ``,
      css: `ul { list-style: none; padding: 0; display: grid; gap: 6px; } li { border: 1px solid #111; padding: 8px; }`,
      js: `function App() {\n  const items = [{ id: 1, label: 'React' }, { id: 2, label: 'TypeScript' }];\n  return <ul>{items.map((item) => <li key={item.id}>{item.label}</li>)}</ul>;\n}`,
    },
    exercises: [
      {
        id: 'react-02-04-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Pure Keyed Array .map()', ar: 'المهمة 01 · رسم قائمة بـ .map() و key' },
        prompt: {
          en: 'Map an array `tasks` with `{ id, title }` objects into `<li>` elements specifying `key={t.id}`.',
          ar: 'اعرض مصفوفة `tasks` داخل `<ul>` باستخدام `.map()` مع تحديد `key={t.id}` لكل عنصر.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `function App() {\n  const tasks = [{ id: 'a', title: 'Components' }, { id: 'b', title: 'Keys' }];\n  return <ul>{/* Map tasks with key */}</ul>;\n}`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Maps array inside JSX using .map()', 'يحول المصفوفة بـ .map() في JSX'), ok: /\.map\s*\(/.test(js) },
            { label: msg('Provides key={...} attribute on mapped JSX', 'يحدد key={...} داخل العنصر المتكرر'), ok: /\bkey\s*=\s*\{/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'react-02-04-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Grid of Keyed Cards (CSS Grid + TSX .map)', ar: 'المهمة 02 · شبكة بطاقات منسقة (CSS Grid + .map)' },
        prompt: {
          en: 'Define `.card-grid` using CSS Grid (`display: grid`), then `.map()` 3 items into `<article key={...} className="item-card">` in TSX.',
          ar: 'صمّم `.card-grid` في CSS عبر `display: grid` ثم ارسم 3 بطاقات باستخدام `.map()` و `key` في TSX.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: `.card-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 10px; }\n.item-card { border: 1px solid #111; padding: 10px; }`,
          js: `function App() {\n  const modules = [{ id: 1, t: 'HTML' }, { id: 2, t: 'CSS' }, { id: 3, t: 'React' }];\n  return <section className="card-grid">{/* Map modules */}</section>;\n}`,
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('CSS uses display: grid on .card-grid', 'تطبّق CSS خاصية display: grid'), ok: /display\s*:\s*grid/i.test(css) },
            { label: msg('TSX maps items with key and className="item-card"', 'يرسم TSX البطاقات بـ .map() و key و item-card'), ok: /\.map\s*\(/.test(js) && /\bkey\s*=/.test(js) && /item-card/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'react-02-04-q1',
        question: { en: 'Why avoid array index `key={index}` when a list can be reordered or filtered?', ar: 'لماذا نتجنب `key={index}` عند إمكانية إعادة ترتيب القائمة أو تصفيتها؟' },
        options: [
          { en: 'Indexes shift when items insert/delete, causing React to mis-match component state', ar: 'يتغير الفهرس عند الحذف أو الإضافة مما يربك مطابقة React لعناصر القائمة' },
          { en: 'Indexes are not allowed in JavaScript', ar: 'الفهارس ممنوعة' },
          { en: 'It removes CSS borders', ar: 'تحذف حدود CSS' },
        ],
        correctIndex: 0,
        explanation: { en: 'Use persistent item IDs so React tracks each element identity accurately.', ar: 'المعرف الثابت item.id يحافظ على هوية كل عنصر عند التحديث.' },
      },
    ],
  },

  // ================= CHAPTER 03 =================
  {
    id: 'react-03-01',
    languageId: 'react',
    chapterId: 'react-ch-03',
    order: 1,
    durationMinutes: 15,
    tags: ['lift state', 'onAction()', 'parent-child'],
    tagSpecs: [
      {
        tag: 'Lifting State Up + Callback Props',
        syntax: `function Child({ onSelect }: { onSelect: (v: string) => void }) {\n  return <button onClick={() => onSelect('React')}>Pick</button>;\n}`,
        attributes: { en: 'State lives in common parent; child triggers updates via callback props', ar: 'تُسكن الحالة في الأب المشترك وتُحدث عبر دوال callbacks تُمرر للابن' },
        description: {
          en: 'Keeps sibling components in sync through one shared source of truth.',
          ar: 'يوحّد الحالة المشتركة بين المكونات الشقيقة عبر الأب.',
        },
      },
    ],
    title: { en: 'Lifting State Up & Callback Props', ar: 'رفع الحالة المشتركة وتمرير دوال الـ Callback' },
    summary: {
      en: 'Share dynamic state across sibling components by holding useState in their parent and passing callback props.',
      ar: 'ارفع الحالة المشتركة إلى المكون الأب ومرّر دوال التحديث للأبناء عبر props.',
    },
    sections: [
      {
        heading: { en: 'Data Down, Events Up', ar: 'البيانات للأسفل والأحداث للأعلى' },
        body: {
          en: 'Props flow downward to children while user actions notify the parent via callback props such as `onIncrement` or `onSelect`.',
          ar: 'تتدفق البيانات للأسفل عبر props بينما ترسل المكونات الأبناء الإشعارات للأعلى عبر دوال callback.',
        },
        code: `function Controls({ onAdd }: { onAdd: () => void }) {\n  return <button onClick={onAdd}>Add +1</button>;\n}\nfunction App() {\n  const [n, setN] = useState(0);\n  return (<><p>Count: {n}</p><Controls onAdd={() => setN(v => v + 1)} /></>);\n}`,
        codeLanguage: 'tsx',
      },
    ],
    challenge: {
      en: 'Keep state in App and pass a callback prop down to a child control component.',
      ar: 'احفظ الحالة في مكون App ومرّر دالة التحديث كـ prop إلى مكون ابن.',
    },
    starterCode: {
      html: ``,
      css: `button { padding: 8px 14px; border: 1px solid #111; }`,
      js: `function StepButton({ onStep }: { onStep: () => void }) {\n  return <button onClick={onStep}>Step</button>;\n}\nfunction App() {\n  const [step, setStep] = useState(1);\n  return (<><strong>Step {step}</strong> <StepButton onStep={() => setStep(s => s + 1)} /></>);\n}`,
    },
    exercises: [
      {
        id: 'react-03-01-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Parent State + Child Callback', ar: 'المهمة 01 · رفع الحالة وتمرير Callback' },
        prompt: {
          en: 'Create a child `<ActionBtn onReset={...} />` that receives a callback prop from `App` to update parent `useState`.',
          ar: 'أنشئ مكوناً فرعياً يستقبل دالة callback من `App` لتحديث حالة `useState` في الأب.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `// Child receives callback prop, App owns useState\nfunction App() {\n  const [count, setCount] = useState(0);\n  return <div>{count}</div>;\n}`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Child component accepts callback prop', 'يستقبل المكون الفرعي دالة callback عبر props'), ok: /<[A-Z]\w+\s+on[A-Z]\w*=/.test(js) },
            { label: msg('App updates useState via child callback', 'يحدّث App الحالة عبر استدعاء الابن'), ok: /useState/.test(js) && /set[A-Z]\w*/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'react-03-01-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Sibling Picker + Display (CSS + Lifted State)', ar: 'المهمة 02 · مشاركة الاختيار بين المكونات' },
        prompt: {
          en: 'Style `.panel` in CSS, lift `choice` state in `App`, and pass `onPick` down to `<Picker />`.',
          ar: 'نسّق `.panel` في CSS، وارفع حالة الاختيار في `App` لمشاركتها عبر `onPick`.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: `.panel { border: 1px solid #111; padding: 12px; display: flex; gap: 10px; align-items: center; }`,
          js: `function Picker({ onPick }: { onPick: (v: string) => void }) {\n  return <button onClick={() => onPick('React')}>Select React</button>;\n}\nfunction App() {\n  const [choice, setChoice] = useState('None');\n  return <div className="panel">{/* Use Picker and display choice */}</div>;\n}`,
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('CSS styles .panel with flex', 'تنسّق CSS الحاوية .panel'), ok: /\.panel/.test(css) },
            { label: msg('TSX passes callback prop from App and displays choice', 'يمرر TSX دالة callback ويعرض الاختيار'), ok: /<Picker/.test(js) && /onPick=/.test(js) && /\{choice\}/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'react-03-01-q1',
        question: { en: 'How do two sibling React components share and synchronize state?', ar: 'كيف يتشارك مكونان شقيقان في React نفس الحالة؟' },
        options: [
          { en: 'Lift the useState up to their nearest common parent and pass props + callbacks down', ar: 'رفع useState إلى المكون الأب المشترك وتمرير القيم والـ callbacks للأسفل' },
          { en: 'Mutate window variables inside CSS', ar: 'بتعديل متغيرات CSS' },
          { en: 'Duplicate useState inside each sibling', ar: 'بتكرار useState منفصلاً في كل شقيق' },
        ],
        correctIndex: 0,
        explanation: { en: 'A single lifted state guarantees both siblings never drift out of sync.', ar: 'الحالة المرفوعة في الأب تضمن تزامن المكونين دائماً.' },
      },
    ],
  },

  {
    id: 'react-03-02',
    languageId: 'react',
    chapterId: 'react-ch-03',
    order: 2,
    durationMinutes: 15,
    tags: ['useEffect', 'deps []', 'cleanup'],
    tagSpecs: [
      {
        tag: 'useEffect(fn, deps)',
        syntax: `useEffect(() => {\n  const id = setInterval(() => setSec(s => s + 1), 1000);\n  return () => clearInterval(id);\n}, []);`,
        attributes: { en: '[] runs once on mount; returning a function cleans up timers/listeners', ar: 'المصفوفة الفارغة [] تشغّله مرة واحدة؛ وإرجاع دالة ينظف المؤقتات عند الإزالة' },
        description: {
          en: 'Synchronizes external APIs, timers, or subscriptions safely with component lifecycle.',
          ar: 'يزامن المكون مع المؤقتات أو المستمعات أو الخادم مع تنظيف آمن.',
        },
      },
    ],
    title: { en: 'useEffect Lifecycle & Cleanup Functions', ar: 'التأثيرات الجانبية useEffect ودالة التنظيف' },
    summary: {
      en: 'Synchronize side effects with dependency arrays [] and prevent memory leaks via cleanup return functions.',
      ar: 'نفّذ المؤقتات والربط الخارجي في useEffect مع مصفوفة الاعتماديات ودالة التنظيف.',
    },
    sections: [
      {
        heading: { en: 'Dependency Arrays & Cleanup', ar: 'الاعتماديات وتنظيف الذاكرة' },
        body: {
          en: 'Pass `[value]` when an effect depends on state, `[]` to run once on mount, and always return a cleanup callback whenever registering timers or listeners.',
          ar: 'مرّر `[value]` لإعادة التنفيذ عند تغيّرها، أو `[]` للتشغيل مرة واحدة، وأرجع دالة تنظيف عند حجز مؤقت أو مستمع حدث.',
        },
        code: `function App() {\n  const [ticks, setTicks] = useState(0);\n  useEffect(() => {\n    console.log('Effect ran -> ticks:', ticks);\n    return () => console.log('Cleanup');\n  }, [ticks]);\n  return <button onClick={() => setTicks(t => t + 1)}>Tick {ticks}</button>;\n}`,
        codeLanguage: 'tsx',
      },
    ],
    challenge: {
      en: 'Run a side effect with useEffect, specify a dependency array, and return a cleanup function.',
      ar: 'استخدم useEffect مع مصفوفة اعتماديات وأرجع دالة تنظيف بداخلها.',
    },
    starterCode: {
      html: ``,
      css: `p { font-family: monospace; }`,
      js: `function App() {\n  const [count, setCount] = useState(0);\n  useEffect(() => {\n    console.log('Synced count:', count);\n    return () => console.log('Cleaned up count:', count);\n  }, [count]);\n  return <button onClick={() => setCount(c => c + 1)}>Sync ({count})</button>;\n}`,
    },
    exercises: [
      {
        id: 'react-03-02-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Effect + Dependency Array + Cleanup', ar: 'المهمة 01 · useEffect مع الاعتماديات والتنظيف' },
        prompt: {
          en: 'Add `useEffect(() => { ... return () => ...; }, [count])` inside `App` that logs changes.',
          ar: 'أضف `useEffect` بمصفوفة اعتماديات `[...]` ودالة تنظيف `return () => ...` داخل `App`.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `function App() {\n  const [count, setCount] = useState(0);\n  // Add useEffect with cleanup + [count] deps\n  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;\n}`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Calls useEffect with dependency array', 'يستدعي useEffect مع مصفوفة اعتماديات'), ok: /useEffect\s*\([\s\S]*,\s*\[[^\]]*\]\s*\)/.test(js) },
            { label: msg('Returns cleanup callback inside useEffect', 'يُعيد دالة تنظيف داخل useEffect'), ok: /useEffect[\s\S]*return\s*\(\s*\)\s*=>/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'react-03-02-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Live Synced Status Box (CSS + useEffect)', ar: 'المهمة 02 · صندوق حالة متزامن عبر useEffect و CSS' },
        prompt: {
          en: 'Style `.sync-box` in CSS, toggle `active` state in TSX, and log status transitions inside `useEffect` with `[active]` and a cleanup return.',
          ar: 'نسّق `.sync-box` في CSS، واستخدم `useEffect` بمصفوفة `[active]` ودالة تنظيف لمراقبة الحالة.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: `.sync-box { border: 1px solid #111; padding: 12px; display: inline-flex; gap: 10px; align-items: center; }`,
          js: `function App() {\n  const [active, setActive] = useState(true);\n  // Add useEffect syncing active state + cleanup\n  return <div className="sync-box"><button onClick={() => setActive(a => !a)}>{active ? 'Live' : 'Paused'}</button></div>;\n}`,
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('CSS styles .sync-box', 'تنسّق CSS الفئة .sync-box'), ok: /\.sync-box/.test(css) },
            { label: msg('TSX implements useEffect with deps and cleanup', 'ينفذ TSX دالة useEffect مع اعتماديات وتنظيف'), ok: /useEffect/.test(js) && /\[[^\]]*active[^\]]*\]/.test(js) && /return\s*\(\s*\)\s*=>/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'react-03-02-q1',
        question: { en: 'When does a cleanup function returned from `useEffect` execute?', ar: 'متى تُنفَّذ دالة التنظيف المرجَعة من `useEffect`؟' },
        options: [
          { en: 'Before the effect runs again on dependency change and when the component unmounts', ar: 'قبل إعادة تشغيل التأثير عند تغيّر الاعتماديات وعند إزالة المكون من الشاشة' },
          { en: 'Only once at app startup', ar: 'مرة واحدة عند بدء التطبيق فقط' },
          { en: 'Only when CSS changes', ar: 'عند تغير CSS فقط' },
        ],
        correctIndex: 0,
        explanation: { en: 'Cleanup tears down previous subscriptions/timers before running the next effect or unmounting.', ar: 'تحمي دالة التنظيف من تراكم المؤقتات والمستمعات في الذاكرة.' },
      },
    ],
  },

  {
    id: 'react-03-03',
    languageId: 'react',
    chapterId: 'react-ch-03',
    order: 3,
    durationMinutes: 14,
    tags: ['useRef', 'ref={elRef}', '.focus()'],
    tagSpecs: [
      {
        tag: 'useRef<HTMLInputElement | null>(null)',
        syntax: `const inputRef = useRef<HTMLInputElement | null>(null);\n<input ref={inputRef} />\n<button onClick={() => inputRef.current?.focus()}>Focus</button>`,
        attributes: { en: 'Mutating ref.current does NOT trigger a component re-render', ar: 'تعديل ref.current لا يسبب إعادة رسم المكون' },
        description: {
          en: 'Ideal for direct DOM focus, scrolling, or storing mutable timer handles.',
          ar: 'مثالي للتركيز المباشر على حقل الإدخال أو حفظ معرفات المؤقتات.',
        },
      },
    ],
    title: { en: 'useRef & Imperative DOM Focus', ar: 'المراجع useRef والتركيز المباشر على DOM' },
    summary: {
      en: 'Access real DOM elements directly for .focus() or scroll control without causing unnecessary re-renders.',
      ar: 'تصل مباشرة لعناصر DOM للتركيز أو التمرير عبر useRef دون إثارة إعادة رسم إضافية.',
    },
    sections: [
      {
        heading: { en: 'State vs Ref', ar: 'الفرق بين useState و useRef' },
        body: {
          en: 'Choose `useState` for values shown in UI, and `useRef` when holding an underlying DOM node reference or non-visual timer ID.',
          ar: 'استخدم `useState` للبيانات المعروضة بالواجهة، و `useRef` للإشارة إلى عنصر DOM أو متغير لا يحتاج لإعادة رسم.',
        },
        code: `function App() {\n  const ref = useRef<HTMLInputElement | null>(null);\n  return (<><input ref={ref} placeholder="Target" /> <button onClick={() => ref.current?.focus()}>Focus Input</button></>);\n}`,
        codeLanguage: 'tsx',
      },
    ],
    challenge: {
      en: 'Attach a useRef to an <input> element and call .focus() inside a button click handler.',
      ar: 'اربط useRef بعنصر <input> واستدعِ .focus() عند النقر على زر.',
    },
    starterCode: {
      html: ``,
      css: `input { padding: 8px; border: 1px solid #111; } button { padding: 8px 14px; background: #111; color: #fff; border: 0; }`,
      js: `function App() {\n  const inputRef = useRef<HTMLInputElement | null>(null);\n  return (<><input ref={inputRef} placeholder="Click button to focus" /> <button onClick={() => inputRef.current?.focus()}>Focus</button></>);\n}`,
    },
    exercises: [
      {
        id: 'react-03-03-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Pure useRef Input Focus', ar: 'المهمة 01 · التركيز على حقل بـ useRef' },
        prompt: {
          en: 'Create `const inputRef = useRef<HTMLInputElement | null>(null)`, attach `ref={inputRef}`, and call `inputRef.current?.focus()` on click.',
          ar: 'أنشئ مرجعاً بـ `useRef` واربطه بـ `<input ref={...} />` لاستدعاء `.focus()` عند النقر.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `function App() {\n  // Create inputRef with useRef and wire ref + focus()\n  return <div><input /><button>Focus</button></div>;\n}`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Declares useRef and attaches ref={...}', 'ينشئ useRef ويربط ref={...}'), ok: /useRef/.test(js) && /\bref\s*=\s*\{/.test(js) },
            { label: msg('Calls .current?.focus() on click', 'يستدعي .current?.focus() عند النقر'), ok: /\.current\??\.focus\s*\(/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'react-03-03-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Search Focus Shortcut (CSS :focus + useRef)', ar: 'المهمة 02 · تركيز البحث مع تنسيق :focus' },
        prompt: {
          en: 'Add a high-contrast `.search:focus` ring in CSS and wire a React `useRef` button in TSX to focus `.search` on click.',
          ar: 'أضف تنسيق `.search:focus` في CSS واربط زر `useRef` في TSX لتوجيه التركيز إلى الحقل.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: `.search { padding: 8px; border: 1px solid #999; }\n.search:focus { outline: 2px solid #111; }`,
          js: `function App() {\n  const boxRef = useRef<HTMLInputElement | null>(null);\n  return <div>{/* Wire ref={boxRef} to .search input and Focus button */}</div>;\n}`,
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('CSS styles .search:focus', 'تنسّق CSS حالة .search:focus'), ok: /\.search:focus/.test(css) },
            { label: msg('TSX binds useRef + .focus() on .search', 'يربط TSX المرجع useRef مع focus()'), ok: /useRef/.test(js) && /search/.test(js) && /\.focus\s*\(/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'react-03-03-q1',
        question: { en: 'How does updating `ref.current` differ from calling `setState()`?', ar: 'بماذا يختلف تعديل `ref.current` عن استدعاء `setState()`؟' },
        options: [
          { en: 'Updating ref.current mutates silently without triggering a React re-render', ar: 'يعدّل القيمة في الصمت دون إعادة رسم المكون' },
          { en: 'ref.current reloads the browser', ar: 'يعيد تحميل الصفحة' },
          { en: 'setState deletes DOM nodes', ar: 'يحذف عناصر DOM' },
        ],
        correctIndex: 0,
        explanation: { en: 'Use refs for mutable handles and DOM access that do not require UI re-render.', ar: 'المراجع تُستخدم للعناصر والمؤقتات التي لا تتطلب إعادة رسم الشاشة.' },
      },
    ],
  },

  // ================= CHAPTER 04 =================
  {
    id: 'react-04-01',
    languageId: 'react',
    chapterId: 'react-ch-04',
    order: 1,
    durationMinutes: 15,
    tags: ['type Status =', 'T generic', 'Record<K, V>'],
    tagSpecs: [
      {
        tag: 'Discriminated Unions & Type Aliases',
        syntax: `type Status = 'idle' | 'loading' | 'ready';\ninterface BannerProps { status: Status; }`,
        attributes: { en: 'Restricts string props strictly to valid state names', ar: 'يحصر القيم النصية المسموحة في الحالات الصحيحة فقط' },
        description: {
          en: 'Eliminates impossible typos like `status="loadng"` at compile time.',
          ar: 'يمنع الأخطاء الإملائية في أسماء الحالات وقت الكتابة.',
        },
      },
    ],
    title: { en: 'TypeScript Unions & Strict Variants', ar: 'الأنواع المجمّعة Unions في TypeScript و TSX' },
    summary: {
      en: 'Restrict component variants with TypeScript union types so props only accept valid states.',
      ar: 'احصر خيارات المكونات بأنواع Union في TypeScript لتفادي الأخطاء الإملائية.',
    },
    sections: [
      {
        heading: { en: 'Type-Safe Component Variants', ar: 'متغيرات آمنة بالأنواع' },
        body: {
          en: 'Union types (`type Tone = "default" | "solid"`) give TypeScript autocomplete and reject invalid strings immediately.',
          ar: 'تمنحك أنواع Union مثل `"default" | "solid"` إكمالاً تلقائياً ومنعاً فورياً للقيم الخاطئة.',
        },
        code: `type Status = 'idle' | 'active';\nfunction StatusPill({ status }: { status: Status }) {\n  return <span className={status}>{status}</span>;\n}\nfunction App() {\n  return <StatusPill status="active" />;\n}`,
        codeLanguage: 'tsx',
      },
    ],
    challenge: {
      en: 'Define a TypeScript union `type Variant = ...` and bind it to a styled component prop.',
      ar: 'عرّف نوع Union في TypeScript واربطه بخصائص ومظهر مكون React.',
    },
    starterCode: {
      html: ``,
      css: `.pill-solid { background: #111; color: #fff; padding: 6px 12px; } .pill-outline { border: 1px solid #111; padding: 6px 12px; }`,
      js: `type Variant = 'solid' | 'outline';\nfunction Pill({ variant }: { variant: Variant }) {\n  return <span className={'pill-' + variant}>{variant}</span>;\n}\nfunction App() {\n  return <Pill variant="solid" />;\n}`,
    },
    exercises: [
      {
        id: 'react-04-01-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Union Type Variant Prop', ar: 'المهمة 01 · نوع Union لمتغيرات المكون' },
        prompt: {
          en: 'Declare `type Status = "idle" | "ready" | "done"` and render a typed `<Badge status="ready" />` inside `App`.',
          ar: 'عرّف `type Status = "idle" | "ready" | "done"` واستخدمه في مكون `<Badge />` داخل `App`.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `// Declare union type Status and Badge component\nfunction App() {\n  return <div></div>;\n}`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Declares TypeScript union type (type ... = ... | ...)', 'يعرّف نوع Union باستخدام |'), ok: /\btype\s+[A-Z]\w*\s*=[^;]+\|/.test(js) },
            { label: msg('Renders typed component with prop', 'يعرض المكون مع تمرير الخاصية'), ok: /<[A-Z]\w+/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'react-04-01-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Variant Button System (CSS Variants + TS Union)', ar: 'المهمة 02 · نظام أزرار متعدد الأنماط (CSS + TS Union)' },
        prompt: {
          en: 'Style `.btn-primary` and `.btn-ghost` in CSS, define `type BtnVariant = "primary" | "ghost"` in TSX, and render both variants.',
          ar: 'نسّق `.btn-primary` و `.btn-ghost` في CSS وعرّف `type BtnVariant` في TSX لعرض الزرين.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: `.btn-primary { background: #111; color: #fff; border: 1px solid #111; padding: 8px 14px; }\n.btn-ghost { background: #fff; color: #111; border: 1px solid #111; padding: 8px 14px; }`,
          js: `type BtnVariant = 'primary' | 'ghost';\n// Create ActionBtn and render primary + ghost in App\nfunction App() {\n  return <div></div>;\n}`,
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('CSS defines both .btn-primary and .btn-ghost', 'تنسّق CSS كلا الفئتين'), ok: /\.btn-primary/.test(css) && /\.btn-ghost/.test(css) },
            { label: msg('TSX maps BtnVariant union to className', 'يربط TSX نوع BtnVariant مع className'), ok: /\btype\s+BtnVariant/.test(js) && /btn-/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'react-04-01-q1',
        question: { en: 'Why define `type Size = "sm" | "md" | "lg"` instead of `size: string`?', ar: 'لماذا نفضّل `type Size = "sm" | "md" | "lg"` على `string`؟' },
        options: [
          { en: 'Prevents typos and enables strict autocomplete for valid variant options', ar: 'يمنع الأخطاء الإملائية ويوفر إكمالاً تلقائياً للخيارات الصحيحة فقط' },
          { en: 'Makes runtime CSS smaller', ar: 'يصغر حجم ملف CSS' },
          { en: 'Replaces HTML tags', ar: 'يستبدل وسوم HTML' },
        ],
        correctIndex: 0,
        explanation: { en: 'String literal unions enforce exact allowed values at compile time.', ar: 'تحصر أنواع Union القيم المسموحة وقت الترجمة وتمنع الأخطاء.' },
      },
    ],
  },

  {
    id: 'react-04-02',
    languageId: 'react',
    chapterId: 'react-ch-04',
    order: 2,
    durationMinutes: 15,
    tags: ['useToggle()', 'custom hook', 'reuse'],
    tagSpecs: [
      {
        tag: 'Custom Hook Naming (use...)',
        syntax: `function useToggle(initial = false) {\n  const [on, setOn] = useState(initial);\n  return [on, () => setOn(v => !v)] as const;\n}`,
        attributes: { en: 'Must start with "use" so React validates Hook rules safely', ar: 'يجب أن يبدأ بـ "use" ليتحقق React من قواعد الـ Hooks' },
        description: {
          en: 'Extracts shared state + effects out of UI components into clean reusable helpers.',
          ar: 'يستخرج منطق الحالة المتكرر في دوال قابلة لإعادة الاستخدام بين المكونات.',
        },
      },
    ],
    title: { en: 'Custom Hooks & Reusable Logic', ar: 'بناء Hooks مخصصة وإعادة استخدام المنطق' },
    summary: {
      en: 'Package repetitive useState/useEffect logic into clean `use*` custom hooks shared across components.',
      ar: 'اجمع منطق الحالة المتكرر داخل دالة تبدأ بـ `use` لإعادة استخدامه عبر المكونات.',
    },
    sections: [
      {
        heading: { en: 'Extracting Reusable State Logic', ar: 'استخراج منطق الحالة' },
        body: {
          en: 'Any function starting with `use` can call `useState` and `useEffect`, keeping presentational components crisp and focused on JSX.',
          ar: 'أي دالة تبدأ بـ `use` يمكنها استدعاء `useState` و `useEffect` لتجريد المنطق وإبقاء المكونات نظيفة.',
        },
        code: `function useCounter(start = 0) {\n  const [n, setN] = useState(start);\n  return { n, inc: () => setN(x => x + 1) };\n}\nfunction App() {\n  const { n, inc } = useCounter(1);\n  return <button onClick={inc}>Step {n}</button>;\n}`,
        codeLanguage: 'tsx',
      },
    ],
    challenge: {
      en: 'Write a custom hook `useToggle` (or `useCounter`) and consume it inside App.',
      ar: 'أنشئ Hook مخصصاً يبدأ بـ `use` واستهلكه داخل مكون App.',
    },
    starterCode: {
      html: ``,
      css: `button { border: 1px solid #111; padding: 8px 14px; }`,
      js: `function useToggle(init = false) {\n  const [on, setOn] = useState(init);\n  return { on, toggle: () => setOn(v => !v) };\n}\nfunction App() {\n  const { on, toggle } = useToggle();\n  return <button onClick={toggle}>{on ? 'ON' : 'OFF'}</button>;\n}`,
    },
    exercises: [
      {
        id: 'react-04-02-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Write a Custom use* Hook', ar: 'المهمة 01 · كتابة Hook مخصص' },
        prompt: {
          en: 'Define `function useToggle()` (calling `useState`) and call it inside `App()` to render an interactive toggle button.',
          ar: 'عرّف دالة `useToggle` تستدعي `useState` ثم استخدمها داخل `App()`.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `// Define function useToggle() and use it inside App\nfunction App() {\n  return <button>Toggle</button>;\n}`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Defines custom hook starting with use', 'يعرّف دالة Hook تبدأ بـ use'), ok: /function\s+use[A-Z]\w*|const\s+use[A-Z]\w*\s*=/.test(js) },
            { label: msg('Calls custom hook inside App with useState', 'يستخدم الـ Hook المخصص داخل App'), ok: /useState/.test(js) && /use[A-Z]\w*\s*\(/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'react-04-02-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Reusable Accordion via Custom Hook (CSS + TSX)', ar: 'المهمة 02 · قائمة منسدلة عبر Custom Hook و CSS' },
        prompt: {
          en: 'Style `.panel.open` in CSS, write `useToggle` in TSX, and bind it to an interactive expandable `.panel`.',
          ar: 'نسّق `.panel.open` في CSS، واكتب `useToggle` في TSX للتحكم بفتح وإغلاق اللوحة.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: `.panel { border: 1px solid #ccc; padding: 10px; margin-top: 8px; }\n.panel.open { border-color: #111; background: #f5f5f5; }`,
          js: `// Create useToggle and bind to .panel\nfunction App() {\n  return <div></div>;\n}`,
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('CSS styles .panel.open', 'تنسّق CSS حالة .panel.open'), ok: /\.panel\.open|\.open/.test(css) },
            { label: msg('TSX implements custom use* hook driving .panel class', 'يستخدم TSX دالة use* للتحكم في فئة .panel'), ok: /function\s+use[A-Z]|const\s+use[A-Z]/.test(js) && /panel/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'react-04-02-q1',
        question: { en: 'Why must custom React Hooks begin with the prefix `use` (e.g. `useAuth`)?', ar: 'لماذا يجب أن يبدأ اسم أي Hook مخصص بكلمة `use`؟' },
        options: [
          { en: 'Allows React and linters to enforce Hook call-order rules automatically', ar: 'ليتمكن React وأداة الفحص من التحقق من قواعد استدعاء الـ Hooks' },
          { en: 'Required for CSS animations', ar: 'مطلوب لحركات CSS' },
          { en: 'Converts TSX into SQL', ar: 'يحوّل الكود إلى SQL' },
        ],
        correctIndex: 0,
        explanation: { en: 'The `use` naming convention tells React linters to verify hook rules inside the function.', ar: 'البادئة `use` تخبر React بأن الدالة تستدعي Hooks وتخضع لقواعدها.' },
      },
    ],
  },

  {
    id: 'react-04-03',
    languageId: 'react',
    chapterId: 'react-ch-04',
    order: 3,
    durationMinutes: 14,
    tags: ['children', 'ReactNode', 'composition'],
    tagSpecs: [
      {
        tag: 'Component Composition & children',
        syntax: `function Panel({ title, children }: { title: string; children: any }) {\n  return <section className="panel"><h3>{title}</h3>{children}</section>;\n}`,
        attributes: { en: 'children renders whatever JSX you nest inside <Panel>...</Panel>', ar: 'children تعرض أي محتوى JSX يتم وضعه بين وسوم الفتح والإغلاق' },
        description: {
          en: 'Avoids massive prop drilling by letting parents slot flexible UI blocks directly.',
          ar: 'يتجنب تمرير الخصائص الطويل عبر السماح بوضع المكونات الفرعية مباشرة بالداخل.',
        },
      },
    ],
    title: { en: 'Component Composition & children Slots', ar: 'تركيب المكونات وتمرير الأبناء children' },
    summary: {
      en: 'Design flexible container components with the `children` prop instead of rigid multi-prop wrappers.',
      ar: 'صمّم حاويات مرنة تقبل أي محتوى داخلي عبر خاصية `children`.',
    },
    sections: [
      {
        heading: { en: 'Slots via children', ar: 'الفتحات المرنة عبر children' },
        body: {
          en: 'Wrapping JSX inside `<Card>...</Card>` automatically populates the `children` prop inside `Card`, letting the container focus purely on layout and borders.',
          ar: 'أي عنصر تضعه داخل `<Card>...</Card>` يمر تلقائياً إلى خاصية `children`، مما يمنحك مرونة كبيرة في التصميم.',
        },
        code: `function Box({ children }) {\n  return <div className="box">{children}</div>;\n}\nfunction App() {\n  return <Box><strong>Nested</strong> Slot</Box>;\n}`,
        codeLanguage: 'tsx',
      },
    ],
    challenge: {
      en: 'Build a wrapper component accepting `{ children }` and nest rich JSX content inside it in App.',
      ar: 'أنشئ مكون حاوية يستقبل `{ children }` وضع بداخله محتوى JSX داخل App.',
    },
    starterCode: {
      html: ``,
      css: `.frame { border: 1px solid #111; padding: 14px; }`,
      js: `function Frame({ title, children }) {\n  return <section className="frame"><h3>{title}</h3>{children}</section>;\n}\nfunction App() {\n  return <Frame title="Composed Box"><p>Inner paragraph</p></Frame>;\n}`,
    },
    exercises: [
      {
        id: 'react-04-03-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Pure children Wrapper', ar: 'المهمة 01 · مكون حاوية children' },
        prompt: {
          en: 'Create `function Card({ children })` rendering `{children}`, and wrap inner JSX inside `<Card>...</Card>` in `App()`.',
          ar: 'أنشئ `function Card({ children })` يعرض `{children}` واستخدمه لتغليف عناصر داخل `App()`.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `// Define Card accepting { children } and wrap elements inside App\nfunction App() {\n  return <div></div>;\n}`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Uses {children} prop in wrapper component', 'يستخدم خاصية children داخل المكون'), ok: /\bchildren\b/.test(js) && /\{children\}/.test(js) },
            { label: msg('Nests JSX children inside custom component tag', 'يضع عناصر متداخلة داخل وسم المكون'), ok: /<[A-Z]\w+[^>]*>[\s\S]*<\/[A-Z]\w+>/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'react-04-03-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Grid Shell Component (CSS Grid + children)', ar: 'المهمة 02 · حاوية شبكة بالـ Composition (CSS + TSX)' },
        prompt: {
          en: 'Style `.shell` with CSS Grid and padding, then create `<Shell>{children}</Shell>` in TSX wrapping two `<article>` cards.',
          ar: 'نسّق `.shell` بـ CSS Grid، وأنشئ مكون `<Shell>` يستقبل `children` ويضم بطاقتي `<article>` بداخله.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: `.shell { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }\narticle { border: 1px solid #111; padding: 10px; }`,
          js: `function Shell({ children }) {\n  return <div className="shell">{children}</div>;\n}\nfunction App() {\n  return <Shell>{/* Nest two articles */}</Shell>;\n}`,
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('CSS sets display: grid on .shell', 'تطبّق CSS الشبكة display: grid على .shell'), ok: /display\s*:\s*grid/i.test(css) },
            { label: msg('TSX passes nested <article> elements as children', 'يمرر TSX عناصر <article> كـ children'), ok: /children/.test(js) && /<article/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'react-04-03-q1',
        question: { en: 'What does `props.children` contain inside `<Modal><h1>Hi</h1></Modal>`?', ar: 'ماذا تحتوي `props.children` داخل `<Modal><h1>Hi</h1></Modal>`؟' },
        options: [
          { en: 'The nested `<h1>Hi</h1>` JSX element', ar: 'عنصر `<h1>Hi</h1>` المتداخل' },
          { en: 'An empty string', ar: 'نصاً فارغاً' },
          { en: 'Only CSS styles', ar: 'تنسيقات CSS فقط' },
        ],
        correctIndex: 0,
        explanation: { en: 'React places everything between opening and closing JSX tags into props.children.', ar: 'تضع React أي محتوى بين وسمي البداية والنهاية تلقائياً داخل props.children.' },
      },
    ],
  },

  // ================= CHAPTER 05 =================
  {
    id: 'react-05-01',
    languageId: 'react',
    chapterId: 'react-ch-05',
    order: 1,
    durationMinutes: 16,
    tags: ['loading', 'error state', 'fetch'],
    tagSpecs: [
      {
        tag: 'Async Loading / Error / Data Pattern',
        syntax: `const [loading, setLoading] = useState(true);\nconst [error, setError] = useState('');\nconst [data, setData] = useState<string | null>(null);`,
        attributes: { en: 'Covers all three async UI branches cleanly: loading, error, data', ar: 'يغطي بوضوح حالات الشبكة الثلاث: التحميل والخطأ والبيانات' },
        description: {
          en: 'Ensures users always see feedback while data loads and clear recovery if requests fail.',
          ar: 'يضمن رؤية المستخدم لمؤشر التحميل أو رسالة الخطأ المناسبة دائماً.',
        },
      },
    ],
    title: { en: 'Async Data Fetching & Loading/Error States', ar: 'جلب البيانات غير المتزامن وحالات التحميل والخطأ' },
    summary: {
      en: 'Manage loading spinners, error alerts, and resolved server payloads deterministically inside React components.',
      ar: 'أدر حالات التحميل والأخطاء واستقبال البيانات في React دون فوضى في الواجهة.',
    },
    sections: [
      {
        heading: { en: 'Three-State UI Guard', ar: 'حراسة الحالات الثلاث للواجهة' },
        body: {
          en: 'Reset error before each fetch, toggle loading to true, catch HTTP/network failures into error state, and always turn loading off in a `finally` block.',
          ar: 'صفّر الخطأ قبل كل طلب وفعّل التحميل ثم أطفئه في كتلة `finally` لتجنب بقاء شاشة التحميل معلقة.',
        },
        code: `function App() {\n  const [status, setStatus] = useState('idle');\n  async function run() {\n    setStatus('loading');\n    await new Promise(r => setTimeout(r, 250));\n    setStatus('loaded');\n  }\n  return <button onClick={run}>Status: {status}</button>;\n}`,
        codeLanguage: 'tsx',
      },
    ],
    challenge: {
      en: 'Track loading and data states with useState inside an async handler with try/catch/finally.',
      ar: 'تتبّع حالتي التحميل والبيانات بـ useState داخل دالة async مع try/catch/finally.',
    },
    starterCode: {
      html: ``,
      css: `.box { border: 1px solid #111; padding: 12px; }`,
      js: `function App() {\n  const [loading, setLoading] = useState(false);\n  const [items, setItems] = useState(['HTML5']);\n  async function loadMore() {\n    setLoading(true);\n    await new Promise(r => setTimeout(r, 200));\n    setItems(prev => [...prev, 'React']);\n    setLoading(false);\n  }\n  return <div className="box"><button onClick={loadMore}>{loading ? 'Loading...' : 'Load'}</button><p>{items.join(', ')}</p></div>;\n}`,
    },
    exercises: [
      {
        id: 'react-05-01-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Loading + Data Async Component', ar: 'المهمة 01 · مكون التحميل والبيانات غير المتزامنة' },
        prompt: {
          en: 'Manage `loading` and `data` via `useState`, run an `async` loader with `try / finally`, and display loading vs loaded output.',
          ar: 'أدر حالتي `loading` و `data` عبر `useState` داخل دالة `async` تستخدم `try` مع عرض الحالة المناسبة.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `function App() {\n  const [loading, setLoading] = useState(false);\n  const [data, setData] = useState('None');\n  // Write async load() with try / catch\n  return <div>{loading ? 'Loading...' : data}</div>;\n}`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Tracks loading and data with useState', 'يتتبع loading و data باستخدام useState'), ok: /useState/.test(js) && /loading/.test(js) },
            { label: msg('Uses async/await inside try block', 'يستخدم async/await داخل try'), ok: /\basync\b/.test(js) && /\bawait\b/.test(js) && /\btry\b/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'react-05-01-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Styled Async Fetch Card (CSS + TSX)', ar: 'المهمة 02 · بطاقة جلب بيانات منسقة (CSS + TSX)' },
        prompt: {
          en: 'Style `.status-pill` and `.error-box` in CSS, then build an async loader in TSX rendering loading, error, or data states.',
          ar: 'نسّق `.status-pill` و `.error-box` في CSS، ثم ابنِ مكون جلب البيانات في TSX لعرض التحميل أو الخطأ أو النتيجة.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: `.status-pill { border: 1px solid #111; padding: 8px 12px; }\n.error-box { border: 1px solid #991b1b; color: #991b1b; padding: 8px; }`,
          js: `function App() {\n  const [loading, setLoading] = useState(false);\n  const [error, setError] = useState('');\n  const [text, setText] = useState('Ready');\n  return <div className="status-pill">{error ? <span className="error-box">{error}</span> : text}</div>;\n}`,
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('CSS styles .status-pill and .error-box', 'تنسّق CSS الفئات .status-pill و .error-box'), ok: /\.status-pill/.test(css) && /\.error-box/.test(css) },
            { label: msg('TSX uses async fetch/await with loading & error states', 'يستخدم TSX دالة async وحالات loading و error'), ok: /\basync\b/.test(js) && /loading/.test(js) && /error/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'react-05-01-q1',
        question: { en: 'Why place `setLoading(false)` inside a `finally` block?', ar: 'لماذا نضع `setLoading(false)` داخل كتلة `finally`؟' },
        options: [
          { en: 'Guarantees the loading spinner stops whether the fetch succeeds or throws an error', ar: 'يضمن إيقاف مؤشر التحميل سواء نجح الطلب أو حدث خطأ' },
          { en: 'Skips try/catch', ar: 'يتجاوز try/catch' },
          { en: 'Runs before fetch starts', ar: 'يعمل قبل بدء الطلب' },
        ],
        correctIndex: 0,
        explanation: { en: 'finally always executes after try/catch finishes, preventing stuck loaders.', ar: 'تُنفذ finally دائماً بعد انتهاء try أو catch لمنع تعليق شاشة التحميل.' },
      },
    ],
  },

  {
    id: 'react-05-02',
    languageId: 'react',
    chapterId: 'react-ch-05',
    order: 2,
    durationMinutes: 14,
    tags: ['className toggle', 'style={{}}', 'transition'],
    tagSpecs: [
      {
        tag: 'Dynamic Styling & CSS Transitions in React',
        syntax: `<div className={expanded ? 'drawer open' : 'drawer'} style={{ transition: 'all 0.2s ease' }}>`,
        attributes: { en: 'Use CSS classes for complex responsive styles and inline objects for dynamic values', ar: 'استخدم فئات CSS للتنسيق المتجاوب و style={{}} للقيم المتغيرة رقمياً' },
        description: {
          en: 'Combines React state directly with smooth CSS transitions.',
          ar: 'يدمج حالة React مباشرة مع انتقالات CSS السلسة.',
        },
      },
    ],
    title: { en: 'Styling Components & Smooth State Transitions', ar: 'تنسيق المكونات والانتقالات الحركية في React' },
    summary: {
      en: 'Bridge React state cleanly with CSS class switches and dynamic camelCase inline style objects.',
      ar: 'اربط حالة React بتبديل فئات CSS وخصائص style={{}} بسلاسة.',
    },
    sections: [
      {
        heading: { en: 'Classes + Dynamic Style Values', ar: 'دمج الفئات مع القيم الديناميكية' },
        body: {
          en: 'Use CSS classes (`.open`, `.active`) for structural styles and media queries, and reserve `style={{ width: percent + "%" }}` for truly continuous runtime values.',
          ar: 'اعتمد على فئات CSS للتنسيقات الثابتة والمتجاوبة، واحتفظ بـ `style={{ width: pct + "%" }}` للقيم المحسوبة كأشرطة التقدم.',
        },
        code: `function App() {\n  const [pct, setPct] = useState(40);\n  return (<><div className="track"><div className="fill" style={{ width: pct + '%' }} /></div><button onClick={() => setPct(p => (p >= 100 ? 20 : p + 20))}>+20%</button></>);\n}`,
        codeLanguage: 'tsx',
      },
    ],
    challenge: {
      en: 'Drive an animated progress bar width via inline `style={{ width: ... }}` and CSS transition.',
      ar: 'تحكم بعرض شريط التقدم عبر `style={{ width: ... }}` مع انتقال CSS سلس.',
    },
    starterCode: {
      html: ``,
      css: `.bar-track { border: 1px solid #111; height: 12px; margin-bottom: 8px; }\n.bar-fill { background: #111; height: 100%; transition: width 0.2s ease; }`,
      js: `function App() {\n  const [pct, setPct] = useState(50);\n  return (<><div className="bar-track"><div className="bar-fill" style={{ width: pct + '%' }} /></div><button onClick={() => setPct(p => p >= 100 ? 25 : p + 25)}>{pct}%</button></>);\n}`,
    },
    exercises: [
      {
        id: 'react-05-02-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Dynamic Inline Style Object', ar: 'المهمة 01 · تنسيق ديناميكي عبر style={{}}' },
        prompt: {
          en: 'Use `useState` for progress percentage and pass `style={{ width: pct + "%" }}` on a `<div>` element in TSX.',
          ar: 'استخدم `useState` لنسبة التقدم ومرّر `style={{ width: pct + "%" }}` لعنصر في TSX.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `function App() {\n  const [pct, setPct] = useState(40);\n  return <div>{/* Render bar with dynamic style={{ width: ... }} */}</div>;\n}`,
        },
        validate: (code, lang) => {
          const js = (code.js || '')
            .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
            .replace(/\/\*[\s\S]*?\*\//g, '')
            .replace(/(^|\s)\/\/[^\n]*/g, '$1');
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Uses JSX style={{ ... }} object', 'يستخدم كائن style={{ ... }} في JSX'), ok: /style\s*=\s*\{\{/.test(js) },
            { label: msg('Drives style dynamically from useState', 'يربط التنسيق بمتغير useState'), ok: /useState/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'react-05-02-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Animated Progress Meter (CSS transition + TSX)', ar: 'المهمة 02 · عدّاد تقدم متحرك (CSS + TSX)' },
        prompt: {
          en: 'Add `transition: width 0.25s ease` on `.fill` in CSS and wire `style={{ width: ... }}` + interactive step button in TSX.',
          ar: 'أضف `transition` على `.fill` في CSS واربط العرض الديناميكي وزر التحديث في TSX.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: `.meter { border: 1px solid #111; height: 14px; }\n.fill { height: 100%; background: #111; /* Add transition */ }`,
          js: `function App() {\n  const [pct, setPct] = useState(30);\n  return <div><div className="meter"><div className="fill" style={{ width: pct + '%' }} /></div></div>;\n}`,
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('CSS adds transition on .fill', 'تضيف CSS خاصية transition على .fill'), ok: /transition\s*:/i.test(css) && /\.fill/.test(css) },
            { label: msg('TSX sets style={{ width: ... }} and updates pct on click', 'يحدّث TSX العرض عبر style و onClick'), ok: /style\s*=\s*\{\{/.test(js) && /onClick/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'react-05-02-q1',
        question: { en: 'Why are there double curly braces in `style={{ backgroundColor: "#111" }}`?', ar: 'ما سبب وجود قوسين متداخلين `{{ }}` في `style={{ backgroundColor: "#111" }}`؟' },
        options: [
          { en: 'Outer {} opens a JSX expression, inner {} defines a JavaScript style object', ar: 'الخارجي يفتح تعبير JSX والداخلي يمثل كائن JavaScript للتنسيق' },
          { en: 'Required for HTML5 doctype', ar: 'مطلوب لتصريح DOCTYPE' },
          { en: 'Runs CSS on the server', ar: 'يشغّل CSS على الخادم' },
        ],
        correctIndex: 0,
        explanation: { en: 'JSX props wrap any JavaScript object literal inside curly braces {}.', ar: 'أي كائن JS يُمرر داخل قوسي تعبير JSX فتظهر الأقواس مزدوجة.' },
      },
    ],
  },

  {
    id: 'react-05-03',
    languageId: 'react',
    chapterId: 'react-ch-05',
    order: 3,
    durationMinutes: 15,
    tags: ['derived state', 'immutable update', '.filter()'],
    tagSpecs: [
      {
        tag: 'Derived State vs Duplicate State',
        syntax: `const [query, setQuery] = useState('');\nconst visible = items.filter((i) => i.toLowerCase().includes(query.toLowerCase()));`,
        attributes: { en: 'Compute filtered/sorted/total values directly during render instead of extra useState', ar: 'احسب القيم المشتقة مباشرة أثناء الرسم بدلاً من تكرار useState إضافي' },
        description: {
          en: 'Prevents state synchronization bugs and keeps components simpler and faster.',
          ar: 'يمنع تعارض الحالات المتكررة ويبسّط منطق المكون.',
        },
      },
    ],
    title: { en: 'Derived State & Immutable List Updates', ar: 'الحالة المشتقة وتحديث القوائم دون تعديل الأصل' },
    summary: {
      en: 'Compute filtered views directly from source state during render and update arrays/objects immutably.',
      ar: 'اشتق القوائم المصفّاة والمجاميع أثناء الرسم مباشرة وحدّث المصفوفات بأسلوب غير مدمّر.',
    },
    sections: [
      {
        heading: { en: 'Compute Instead of Syncing', ar: 'احسب ولا تكرر الحالة' },
        body: {
          en: 'Never store both `items` and `filteredItems` in separate `useState` calls; compute `filteredItems` inline from `items` and `query` on every render.',
          ar: 'لا تخزّن `items` و `filteredItems` في `useState` منفصلين؛ اشتق المصفوفة المصفاة مباشرة أثناء الرسم لتبقى متزامنة دائماً.',
        },
        code: `function App() {\n  const [items, setItems] = useState(['HTML', 'CSS', 'React']);\n  const [q, setQ] = useState('');\n  const shown = items.filter(i => i.toLowerCase().includes(q.toLowerCase()));\n  return (<><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search" /><p>{shown.length} shown</p></>);\n}`,
        codeLanguage: 'tsx',
      },
    ],
    challenge: {
      en: 'Derive filtered results from source state and implement immutable add/remove updates.',
      ar: 'اشتق النتائج المصفّاة مباشرة من الحالة مع تحديث القوائم بإضافة/حذف غير مدمّر.',
    },
    starterCode: {
      html: ``,
      css: `input { padding: 6px 10px; border: 1px solid #111; margin-bottom: 8px; } li { margin-bottom: 4px; }`,
      js: `function App() {\n  const [items, setItems] = useState(['HTML5', 'CSS3', 'JavaScript', 'React']);\n  const [q, setQ] = useState('');\n  const filtered = items.filter((item) => item.toLowerCase().includes(q.toLowerCase()));\n  return (<><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter..." /><ul>{filtered.map((x) => <li key={x}>{x}</li>)}</ul></>);\n}`,
    },
    exercises: [
      {
        id: 'react-05-03-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Derived Filter Calculation', ar: 'المهمة 01 · حساب التصفية كحالة مشتقة' },
        prompt: {
          en: 'Hold `items` and `query` in `useState`, derive `filtered = items.filter(...)` during render, and display the filtered list.',
          ar: 'احفظ `items` و `query` في `useState` واشتق `filtered` بـ `.filter()` أثناء الرسم ثم اعرض النتيجة.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `function App() {\n  const [items] = useState(['Alpha', 'Beta', 'Gamma']);\n  const [q, setQ] = useState('');\n  // Derive filtered with .filter() and render\n  return <div></div>;\n}`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Derives filtered list using .filter()', 'يشتق القائمة عبر .filter()'), ok: /\.filter\s*\(/.test(js) },
            { label: msg('Maps derived list into keyed JSX', 'يعرض القائمة المشتقة بـ .map() و key'), ok: /\.map\s*\(/.test(js) && /\bkey\s*=/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'react-05-03-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Immutable Task Board (CSS + Derived + Keyed)', ar: 'المهمة 02 · لوحة مهام متكاملة (CSS + React)' },
        prompt: {
          en: 'Style `.task-row` in CSS, add/delete items immutably (`[...items, newItem]` or `.filter`), and display derived count.',
          ar: 'نسّق `.task-row` في CSS وأضف/احذف المهام بأسلوب غير مدمّر في TSX مع عرض العدد الإجمالي المشتق.',
        },
        language: 'tsx',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: `.task-row { display: flex; justify-content: space-between; border: 1px solid #111; padding: 8px; margin-top: 6px; }`,
          js: `function App() {\n  const [tasks, setTasks] = useState([{ id: 1, title: 'Learn Derived State' }]);\n  // Support adding or removing tasks immutably with .filter or [...tasks]\n  return <div>{tasks.map(t => <div className="task-row" key={t.id}>{t.title}</div>)}</div>;\n}`,
        },
        validate: (code, lang) => {
          const css = (code.css || '').replace(/\/\*[\s\S]*?\*\//g, '');
          const js = (code.js || '')
            .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
            .replace(/\/\*[\s\S]*?\*\//g, '')
            .replace(/(^|\s)\/\/[^\n]*/g, '$1');
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('CSS styles .task-row with flex', 'تنسّق CSS الفئة .task-row'), ok: /\.task-row/.test(css) },
            {
              label: msg('TSX updates tasks immutably with spread or .filter via setTasks(...)', 'يحدث TSX القائمة بـ spread أو filter عبر setTasks(...)'),
              ok: /(\.\.\.|filter)/.test(js) && /setTasks\s*\(/.test(js),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'react-05-03-q1',
        question: { en: 'Which operation updates an item list immutably in React state?', ar: 'أي طريقة تحدّث قائمة المهام في React بأسلوب غير مدمّر (Immutable)؟' },
        options: [
          { en: 'setItems(prev => [...prev, nextItem]) or prev.filter(...)', ar: 'setItems(prev => [...prev, nextItem]) أو prev.filter(...)' },
          { en: 'items.push(nextItem)', ar: 'items.push(nextItem)' },
          { en: 'items.sort() without copy', ar: 'items.sort() مباشرة على الأصل' },
        ],
        correctIndex: 0,
        explanation: { en: 'Creating a fresh array reference lets React detect changes cleanly.', ar: 'إنشاء مصفوفة جديدة يخبر React بتغير الحالة لإعادة الرسم.' },
      },
    ],
  },
];
