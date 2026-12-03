import { Chapter, Lesson } from './types';

function stripJsComments(raw: string | undefined): string {
  return (raw || '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/[^\n]*/g, '$1');
}

export const jsChapters: Chapter[] = [
  {
    id: 'js-ch-01',
    languageId: 'javascript',
    number: '01',
    title: { en: 'Variables, Conditions & Functions', ar: 'المتغيرات والشروط والدوال' },
    description: {
      en: 'Store runtime state with const/let, write expressions and conditionals, and encapsulate logic in functions.',
      ar: 'احفظ القيم باستخدام const و let واكتب الشروط والتعبيرات القالبية والدوال.',
    },
  },
  {
    id: 'js-ch-02',
    languageId: 'javascript',
    number: '02',
    title: { en: 'Arrays, Objects & JSON Data', ar: 'المصفوفات والكائنات وبيانات JSON' },
    description: {
      en: 'Transform lists with map/filter, destructure structured objects, iterate with reduce, and persist JSON.',
      ar: 'حوّل القوائم باستخدام map/filter واستخلص الكائنات وتدرّب على reduce و JSON.',
    },
  },
  {
    id: 'js-ch-03',
    languageId: 'javascript',
    number: '03',
    title: { en: 'DOM Manipulation & User Events', ar: 'التحكم في DOM وأحداث المستخدم' },
    description: {
      en: 'Query HTML elements, toggle CSS classes dynamically, build new DOM nodes, and validate interactive forms.',
      ar: 'استهدف عناصر HTML، بدّل فئات CSS ديناميكياً، أنشئ عقد DOM، وتعامل مع النماذج.',
    },
  },
  {
    id: 'js-ch-04',
    languageId: 'javascript',
    number: '04',
    title: { en: 'Promises, Async/Await & Fetch API', ar: 'الوعود و Async/Await وجلب البيانات Fetch' },
    description: {
      en: 'Handle non-blocking operations cleanly using Promises, async/await error guards, and HTTP fetch calls.',
      ar: 'تعامل مع العمليات غير المتزامنة عبر Promises و async/await وجلب البيانات عبر fetch.',
    },
  },
  {
    id: 'js-ch-05',
    languageId: 'javascript',
    number: '05',
    title: { en: 'Scope, Timers & Defensive Validation', ar: 'النطاق والمؤقتات والتحقق من الأخطاء' },
    description: {
      en: 'Control lexical closures, schedule timers, debounce user input, and guard edge cases safely.',
      ar: 'افهم الإغلاق البرمجي Closures والمؤقتات والـ debounce والتحقق الآمن من المدخلات.',
    },
  },
];

const parseHtml = (html: string) => new DOMParser().parseFromString(html || '', 'text/html');

export const jsLessons: Lesson[] = [
  // ================= CHAPTER 01 =================
  {
    id: 'js-01-01',
    languageId: 'javascript',
    chapterId: 'js-ch-01',
    order: 1,
    durationMinutes: 14,
    tags: ['const', 'let', 'typeof'],
    tagSpecs: [
      {
        tag: 'const & let',
        syntax: `const course = 'JavaScript';\nlet progress = 0;\nprogress += 25;`,
        attributes: { en: 'const locks the binding; let permits reassignment', ar: 'const تمنع إعادة التعيين؛ و let تسمح بتحديث القيمة' },
        description: {
          en: 'Stores primitive values and references with block-level scoping.',
          ar: 'يحفظ القيم والمراجع مع نطاق محصور داخل الكتلة البرمجية.',
        },
      },
      {
        tag: 'typeof Operator',
        syntax: `console.log(typeof 'JS'); // "string"\nconsole.log(typeof 42);   // "number"\nconsole.log(typeof true); // "boolean"`,
        attributes: { en: 'Inspects the runtime primitive type of any expression', ar: 'يكشف النوع البرمجي الفعلي لأي قيمة وقت التشغيل' },
        description: {
          en: 'Returns strings like "string", "number", "boolean", or "object".',
          ar: 'يعيد نوع القيمة كنص مثل string أو number أو boolean.',
        },
      },
    ],
    title: { en: 'const, let & Primitive Data Types', ar: 'المتغيرات const و let والأنواع الأساسية' },
    summary: {
      en: 'Declare block-scoped bindings with const and let and inspect strings, numbers, and booleans.',
      ar: 'عرّف المتغيرات باستخدام const و let وتعرّف على النصوص والأرقام والقيم المنطقية.',
    },
    sections: [
      {
        heading: { en: 'Choosing const vs let', ar: 'الاختيار بين const و let' },
        body: {
          en: 'Start every variable declaration with const so references never change unexpectedly; switch to let only when a counter or state variable must be reassigned.',
          ar: 'ابدأ دائماً بـ const لحماية المرجع من التعديل غير المقصود، واستخدم let فقط عندما تتغير القيمة فعلياً كعداد.',
        },
        code: `const trackName = 'JavaScript';\nlet lessonCount = 1;\nlessonCount += 1;\nconsole.log(trackName, lessonCount, typeof lessonCount);`,
        codeLanguage: 'javascript',
      },
    ],
    challenge: {
      en: 'Declare a const string and a let counter, increment it, and update a status HTML badge.',
      ar: 'عرّف ثابت const وعدّاد let وزد قيمته ثم اعرض النتيجة داخل عنصر HTML.',
    },
    starterCode: {
      html: `<p id="out">Waiting...</p>`,
      css: `p { font-family: ui-monospace, monospace; padding: 10px; border: 1px solid #111; }`,
      js: `const lang = 'JS';\nlet step = 1;\nstep += 1;\ndocument.getElementById('out').textContent = lang + ' Step ' + step;\nconsole.log(lang, step);`,
    },
    exercises: [
      {
        id: 'js-01-01-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Pure JS Bindings & Types', ar: 'المهمة 01 · المتغيرات والأنواع فقط' },
        prompt: {
          en: 'In JS only: declare `const course = "JavaScript"`, `let points = 10`, add 5 to points, and print both with `console.log()`.',
          ar: 'في JavaScript فقط: عرّف `const course` و `let points = 10` ثم أضف 5 واطبع النتيجة عبر `console.log()`.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<div class="note">Check console log output below.</div>`,
          css: `.note { font-size: 13px; color: #555; }`,
          js: `// Declare const course and let points\n`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Declares a const variable', 'يعرّف ثابتاً باستخدام const'), ok: /\bconst\s+[a-zA-Z_$]\w*\s*=/.test(js) },
            { label: msg('Declares a let variable', 'يعرّف متغيراً باستخدام let'), ok: /\blet\s+[a-zA-Z_$]\w*\s*=/.test(js) },
            { label: msg('Logs output with console.log()', 'يطبع النتيجة عبر console.log()'), ok: /console\.log\s*\(/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'js-01-01-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Render JS Variables into HTML + CSS', ar: 'المهمة 02 · ربط متغيرات JS مع HTML و CSS' },
        prompt: {
          en: 'Create `<div id="badge" class="pill"></div>` in HTML, style `.pill` in CSS, and inject text built from a `const` and `let` variable in JS.',
          ar: 'أنشئ `<div id="badge" class="pill"></div>` في HTML، نسّق `.pill` في CSS، وحدّث محتواه من متغيرات `const` و `let` في JS.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<div id="badge" class="pill">Loading...</div>`,
          css: `.pill { display: inline-block; padding: 8px 14px; border: 1px solid #111; font-weight: 600; }`,
          js: `// Query #badge and update textContent\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML has #badge.pill element', 'يحتوي HTML على عنصر #badge.pill'), ok: Boolean(doc.querySelector('#badge.pill')) },
            { label: msg('CSS styles .pill', 'تنسّق CSS الفئة .pill'), ok: /\.pill\s*\{[^}]+\}/s.test(css) },
            { label: msg('JS updates #badge textContent using const/let', 'يحدّث JS نص #badge باستخدام const/let'), ok: /\b(const|let)\b/.test(js) && /querySelector|getElementById/.test(js) && /textContent/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'js-01-01-q1',
        question: { en: 'When should you declare a binding with `const` instead of `let`?', ar: 'متى يجب استخدام `const` بدلاً من `let`؟' },
        options: [
          { en: 'Whenever the variable binding will not be reassigned', ar: 'كلما لم تكن هناك حاجة لإعادة تعيين قيمة المتغير' },
          { en: 'Only for boolean values', ar: 'للقيم المنطقية فقط' },
          { en: 'Never inside functions', ar: 'ممنوع داخل الدوال' },
        ],
        correctIndex: 0,
        explanation: { en: 'const protects bindings from accidental reassignment and clarifies intent.', ar: 'تحمي const المتغير من التعديل العرضي وتوضح نية المبرمج.' },
      },
    ],
  },

  {
    id: 'js-01-02',
    languageId: 'javascript',
    chapterId: 'js-ch-01',
    order: 2,
    durationMinutes: 14,
    tags: ['===', '`template`', 'if / else'],
    tagSpecs: [
      {
        tag: 'Strict Equality (===) & Ternary',
        syntax: `const passed = score >= 80;\nconst label = passed ? 'Pass' : 'Retry';`,
        attributes: { en: '=== compares both value and type without coercion', ar: '=== تقارن القيمة والنوع معاً دون تحويل تلقائي مضلل' },
        description: {
          en: 'Avoids subtle bugs caused by loose == type coercion in JavaScript.',
          ar: 'يتجنب أخطاء التحويل الضمني للمقارنة غير الصارمة ==.',
        },
      },
      {
        tag: 'Template Literals',
        syntax: 'const msg = `Score: ${score}%`;',
        attributes: { en: 'Uses backticks ` ` and ${expr} interpolation', ar: 'تستخدم علامات التنصيص المائلة ` ` و ${expr}' },
        description: {
          en: 'Formats readable dynamic strings cleanly across expressions.',
          ar: 'تنسّق النصوص المتغيرة بوضوح بدلاً من جمع النصوص بالعلامة +.',
        },
      },
    ],
    title: { en: 'Template Literals & Conditionals', ar: 'النصوص القالبية والشروط المنطقية' },
    summary: {
      en: 'Format dynamic text with backtick templates and branch reliably using === and if/else.',
      ar: 'كوّن نصوصاً ديناميكية بالقوالب واتخذ قرارات منطقية دقيقة عبر === و if/else.',
    },
    sections: [
      {
        heading: { en: 'Strict Comparisons First', ar: 'المقارنة الصارمة أولاً' },
        body: {
          en: 'Always prefer === over == so numbers and strings never silently coerce. Combine conditions with template literals to produce clear status messages.',
          ar: 'استخدم === دائماً بدلاً من == لتجنب التساوي الخادع بين النص والرقم، وادمجها مع القوالب النصية لبناء رسائل واضحة.',
        },
        code: `const score = 92;\nconst status = score >= 80 ? 'Passed' : 'Review';\nconsole.log(\`Result: \${status} (\${score}%)\`);`,
        codeLanguage: 'javascript',
      },
    ],
    challenge: {
      en: 'Evaluate a score with if/else or ternary === and render a template string message.',
      ar: 'قيّم درجة عبر شرط منطقي واعرض رسالة منسقة باستخدام Template Literal.',
    },
    starterCode: {
      html: `<p id="status"></p>`,
      css: `#status { padding: 10px; border: 1px solid #111; }`,
      js: `const score = 88;\nconst status = score >= 80 ? 'Passed' : 'Retry';\ndocument.getElementById('status').textContent = \`Score \${score}: \${status}\`;`,
    },
    exercises: [
      {
        id: 'js-01-02-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Strict Conditions & Template Strings', ar: 'المهمة 01 · الشروط الصارمة والقوالب' },
        prompt: {
          en: 'Check `const role = "admin"` with `===` or `if/else`, and log a template literal backtick message.',
          ar: 'تحقق من `role === "admin"` عبر `if/else` أو `? :` واطبع رسالة باستخدام Template Literal.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<p>Inspect console output.</p>`,
          css: ``,
          js: `const role = 'admin';\n// Use === and backtick template literal\n`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Uses strict equality === or ternary/if', 'يستخدم المقارنة الصارمة === أو if/else'), ok: /===|if\s*\(/.test(js) },
            { label: msg('Uses backtick template literal with ${...}', 'يستخدم قالب نصي بالعلامات ` مع ${...}'), ok: /`[^`]*\$\{[^}]+\}[^`]*`/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'js-01-02-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Status Banner (HTML + CSS + JS)', ar: 'المهمة 02 · لافتة الحالة (HTML + CSS + JS)' },
        prompt: {
          en: 'Create `<div id="banner" class="alert"></div>` in HTML, style `.alert.ok` in CSS, and add `.ok` + template message in JS when `score >= 80`.',
          ar: 'أنشئ `#banner.alert` في HTML، نسّق `.alert.ok` في CSS، وأضف الفئة `.ok` مع رسالة قالبية عندما تكون `score >= 80`.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<div id="banner" class="alert">Pending</div>`,
          css: `.alert { padding: 12px; border: 1px solid #ccc; }\n.alert.ok { border-color: #111; font-weight: 700; }`,
          js: `const score = 95;\nconst banner = document.getElementById('banner');\n// Conditionally add 'ok' class and set textContent\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML has #banner.alert', 'يحتوي HTML على #banner.alert'), ok: Boolean(doc.querySelector('#banner.alert')) },
            { label: msg('CSS styles .ok state', 'تنسّق CSS حالة .ok'), ok: /\.ok\s*\{[^}]+\}/s.test(css) },
            { label: msg('JS uses if/?: and classList + template string', 'يستخدم JS شرطاً و classList مع نص قالبي'), ok: /(if\s*\(|\?)/.test(js) && /classList/.test(js) && /`/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'js-01-02-q1',
        question: { en: 'What does `"5" === 5` evaluate to in JavaScript?', ar: 'ما ناتج `"5" === 5` في JavaScript؟' },
        options: [
          { en: 'false (different types: string vs number)', ar: 'false لاختلاف النوع بين النص والرقم' },
          { en: 'true', ar: 'true' },
          { en: 'SyntaxError', ar: 'خطأ صياغي' },
        ],
        correctIndex: 0,
        explanation: { en: 'Strict equality requires both value and data type to match.', ar: 'المقارنة الصارمة === تشترط تطابق القيمة والنوع معاً.' },
      },
    ],
  },

  {
    id: 'js-01-03',
    languageId: 'javascript',
    chapterId: 'js-ch-01',
    order: 3,
    durationMinutes: 14,
    tags: ['function', '=>', 'return'],
    tagSpecs: [
      {
        tag: 'Arrow Functions & Return',
        syntax: `const calcTotal = (price, tax = 0.1) => {\n  return price + price * tax;\n};`,
        attributes: { en: 'Parameters accept defaults; return sends a computed value back', ar: 'المعاملات تقبل قيماً افتراضية و return تُعيد الناتج' },
        description: {
          en: 'Arrow functions offer concise syntax and lexical `this` binding for callbacks.',
          ar: 'توفر الدوال السهمية صياغة مختصرة ونظيفة للدوال والكولباك.',
        },
      },
    ],
    title: { en: 'Functions, Parameters & Arrow Syntax', ar: 'الدوال والمعاملات والدوال السهمية' },
    summary: {
      en: 'Package reusable logic into named functions and concise arrow functions with return values.',
      ar: 'غلّف المنطق المتكرر داخل دوال قياسية أو سهمية تعيد قيماً واضحة.',
    },
    sections: [
      {
        heading: { en: 'Pure Reusable Functions', ar: 'دوال نقية قابلة لإعادة الاستخدام' },
        body: {
          en: 'Functions that take inputs as parameters and return a new output without hidden side effects are easiest to test and compose.',
          ar: 'الدوال التي تستقبل المدخلات عبر المعاملات وتعيد النتيجة عبر return يسهل اختبارها وإعادة استخدامها.',
        },
        code: `const formatCurrency = (amount) => \`$\${amount.toFixed(2)}\`;\nconsole.log(formatCurrency(24.5));`,
        codeLanguage: 'javascript',
      },
    ],
    challenge: {
      en: 'Write an arrow function with parameters and a return value, then connect it to a button click.',
      ar: 'اكتب دالة سهمية بمعاملات وقيمة return ثم اربطها بزر تفاعلي في الصفحة.',
    },
    starterCode: {
      html: `<button id="calc">Run Discount</button><p id="price"></p>`,
      css: `button { padding: 8px 14px; background: #111; color: #fff; border: 0; }`,
      js: `const applyDiscount = (price, off) => price - off;\ndocument.getElementById('calc').onclick = () => {\n  document.getElementById('price').textContent = '$' + applyDiscount(100, 20);\n};`,
    },
    exercises: [
      {
        id: 'js-01-03-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Pure Arrow Function', ar: 'المهمة 01 · دالة سهمية نقية' },
        prompt: {
          en: 'Define an arrow function `multiply(a, b)` that returns `a * b`, call it, and log the result.',
          ar: 'أنشئ دالة سهمية `multiply(a, b)` تُعيد ناتج الضرب واطبع استدعاءها عبر `console.log`.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<p>Test your function in the console.</p>`,
          css: ``,
          js: `// Define arrow function multiply and console.log it\n`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Defines an arrow function (=>)', 'يعرّف دالة سهمية باستخدام =>'), ok: /=>/.test(js) },
            { label: msg('Calls multiply() and logs with console.log', 'يستدعي الدالة ويطبع النتيجة عبر console.log'), ok: /console\.log\s*\(/.test(js) && /\*/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'js-01-03-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Calculator Button (HTML + CSS + JS Function)', ar: 'المهمة 02 · زر الحساب التفاعلي (HTML + CSS + JS)' },
        prompt: {
          en: 'Provide a `<button id="btn">` and `<span id="result">` in HTML, style button hover in CSS, and attach a named function handler in JS.',
          ar: 'أنشئ `<button id="btn">` و `<span id="result">` في HTML، نسّق الزر في CSS، واربط دالة حساب في JS لتحديث `#result`.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<button id="btn">Calculate</button> <span id="result">0</span>`,
          css: `#btn { padding: 8px 14px; border: 1px solid #111; background: #fff; cursor: pointer; }`,
          js: `// Write formatResult function and attach onclick/addEventListener\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const js = stripJsComments(code.js);
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML has #btn and #result', 'يحتوي HTML على #btn و #result'), ok: Boolean(doc.querySelector('#btn') && doc.querySelector('#result')) },
            { label: msg('CSS styles #btn or button', 'تنسّق CSS الزر #btn'), ok: /(#btn|button)\s*\{[^}]+\}/s.test(css) },
            { label: msg('JS defines a function and wires click event', 'يعرّف JS دالة ويربط حدث النقر'), ok: /(function\s+|=>)/.test(js) && /(addEventListener|\.onclick)/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'js-01-03-q1',
        question: { en: 'What does a function return if it omits a `return` statement?', ar: 'ماذا تُعيد الدالة إذا خلت من تعليمة `return`؟' },
        options: [
          { en: 'undefined', ar: 'undefined' },
          { en: '0', ar: '0' },
          { en: 'null', ar: 'null' },
        ],
        correctIndex: 0,
        explanation: { en: 'Functions without an explicit return implicitly evaluate to undefined.', ar: 'تُعيد الدوال قيمة undefined افتراضياً عند غياب return.' },
      },
    ],
  },

  // ================= CHAPTER 02 =================
  {
    id: 'js-02-01',
    languageId: 'javascript',
    chapterId: 'js-ch-02',
    order: 1,
    durationMinutes: 15,
    tags: ['.map()', '.filter()', 'Array'],
    tagSpecs: [
      {
        tag: 'Array.map() & Array.filter()',
        syntax: `const active = items.filter((item) => item.done);\nconst titles = active.map((item) => item.title);`,
        attributes: { en: 'Non-mutating helpers returning fresh derived arrays', ar: 'دوال لا تعدّل المصفوفة الأصلية بل تُنتج مصفوفة جديدة' },
        description: {
          en: 'Filters items matching a condition and transforms each element cleanly.',
          ar: 'تُصفّي العناصر حسب شرط ثم تحوّل كل عنصر إلى شكل جديد.',
        },
      },
    ],
    title: { en: 'Arrays, .map() & .filter()', ar: 'المصفوفات ودوال map و filter' },
    summary: {
      en: 'Transform lists immutably with Array.map() and select subsets with Array.filter().',
      ar: 'حوّل قوائم البيانات دون تعديل الأصل عبر map واستخلص المجموعات الفرعية عبر filter.',
    },
    sections: [
      {
        heading: { en: 'Immutable Array Pipelines', ar: 'سلاسل معالجة المصفوفات' },
        body: {
          en: 'Chaining .filter() into .map() keeps your original array untouched while preparing exact display data for lists or React UIs.',
          ar: 'دمج filter مع map يترك المصفوفة الأصلية سليمة ويجهز البيانات مباشرة للعرض.',
        },
        code: `const nums = [1, 2, 3, 4];\nconst doubledEvens = nums.filter(n => n % 2 === 0).map(n => n * 2);\nconsole.log(doubledEvens);`,
        codeLanguage: 'javascript',
      },
    ],
    challenge: {
      en: 'Filter and map an array in JS, then render the mapped items into an HTML <ul> list.',
      ar: 'صفِّ المصفوفة وحوّلها بـ map ثم اعرض عناصرها داخل قائمة <ul> في HTML.',
    },
    starterCode: {
      html: `<ul id="list"></ul>`,
      css: `ul { list-style: none; padding: 0; } li { border: 1px solid #111; padding: 6px 10px; margin-bottom: 6px; }`,
      js: `const tracks = ['HTML', 'CSS', 'JS'];\ndocument.getElementById('list').innerHTML = tracks.map(t => \`<li>\${t}</li>\`).join('');`,
    },
    exercises: [
      {
        id: 'js-02-01-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Pure Array filter + map', ar: 'المهمة 01 · تصفية وتحويل المصفوفة' },
        prompt: {
          en: 'Filter an array with `.filter()` and double/format items with `.map()`, then log the new array.',
          ar: 'استخدم `.filter()` ثم `.map()` على مصفوفة أرقام أو نصوص واطبع النتيجة بـ `console.log`.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<p>Check console output.</p>`,
          css: ``,
          js: `const scores = [50, 82, 94, 65];\n// Filter >= 70 then map\n`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Uses .filter()', 'يستخدم الدالة .filter()'), ok: /\.filter\s*\(/.test(js) },
            { label: msg('Uses .map() and logs result', 'يستخدم .map() ويطبع الناتج'), ok: /\.map\s*\(/.test(js) && /console\.log\s*\(/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'js-02-01-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Render Array into HTML List + CSS', ar: 'المهمة 02 · عرض المصفوفة في قائمة HTML + CSS' },
        prompt: {
          en: 'Keep `<ul id="skills">` in HTML, style `#skills li` in CSS, and populate it in JS using `.map()` + `.join("")`.',
          ar: 'أنشئ `<ul id="skills">` في HTML، نسّق `#skills li` في CSS، واملأ القائمة في JS باستخدام `.map()`.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<ul id="skills"></ul>`,
          css: `#skills { padding: 0; list-style: none; display: grid; gap: 6px; }\n/* Style #skills li */\n`,
          js: `const skills = ['HTML5', 'CSS3', 'JavaScript'];\n// Map into <li> tags\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML has ul#skills', 'يحتوي HTML على ul#skills'), ok: Boolean(doc.querySelector('ul#skills')) },
            { label: msg('CSS styles li items', 'تنسّق CSS عناصر li'), ok: /li\s*\{[^}]+\}/s.test(css) },
            { label: msg('JS maps array into DOM innerHTML/append', 'يحوّل JS المصفوفة بـ .map() لداخل القائمة'), ok: /\.map\s*\(/.test(js) && /(innerHTML|append)/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'js-02-01-q1',
        question: { en: 'Which statement is true about `Array.prototype.map()`?', ar: 'أي عبارة صحيحة عن الدالة `map()` في المصفوفات؟' },
        options: [
          { en: 'It always returns a new array of the same length without mutating the original', ar: 'تُعيد دائماً مصفوفة جديدة بنفس الطول دون تغيير المصفوفة الأصلية' },
          { en: 'It deletes elements from the original array', ar: 'تحذف العناصر من المصفوفة الأصلية' },
          { en: 'It returns a single number', ar: 'تُعيد رقماً واحداً فقط' },
        ],
        correctIndex: 0,
        explanation: { en: 'map creates a 1-to-1 transformed copy of the source array.', ar: 'تُنشئ map نسخة جديدة محوّلة بنفس عدد العناصر.' },
      },
    ],
  },

  {
    id: 'js-02-02',
    languageId: 'javascript',
    chapterId: 'js-ch-02',
    order: 2,
    durationMinutes: 14,
    tags: ['{ destructure }', '...spread', 'Object'],
    tagSpecs: [
      {
        tag: 'Destructuring & Spread',
        syntax: `const user = { name: 'Sara', level: 3 };\nconst { name, level } = user;\nconst updated = { ...user, level: level + 1 };`,
        attributes: { en: 'Extracts keys concisely and clones objects immutably', ar: 'تستخلص الخصائص باختصار وتنسخ الكائن دون تعديل الأصل' },
        description: {
          en: 'Essential syntax used daily in modern JavaScript, React props, and API payloads.',
          ar: 'صياغة أساسية في JavaScript الحديثة ومكونات React وبيانات API.',
        },
      },
    ],
    title: { en: 'Objects, Destructuring & Spread (...)', ar: 'الكائنات والاستخلاص ومعامل النسخ' },
    summary: {
      en: 'Read nested properties cleanly with object destructuring and create immutable updates with spread.',
      ar: 'استخلص خصائص الكائنات باختصار وانسخها لتحديثها بأمان عبر {...obj}.',
    },
    sections: [
      {
        heading: { en: 'Destructuring & Immutable Updates', ar: 'الاستخلاص والتحديث غير المدمّر' },
        body: {
          en: 'Spread ({ ...obj, key: value }) lets you override single fields while leaving existing state intact.',
          ar: 'يتيح {...obj, key: val} تعديل خاصية واحدة داخل نسخة جديدة مع بقاء الكائن الأصلي سليماً.',
        },
        code: `const profile = { name: 'Ali', track: 'JS' };\nconst { name, track } = profile;\nconst nextProfile = { ...profile, badge: 'Pro' };\nconsole.log(name, track, nextProfile);`,
        codeLanguage: 'javascript',
      },
    ],
    challenge: {
      en: 'Destructure an object, clone/update it with spread ..., and display its fields in an HTML card.',
      ar: 'استخلص خصائص كائن وحدثه بـ ...spread ثم اعرضه داخل بطاقة HTML.',
    },
    starterCode: {
      html: `<div id="card"></div>`,
      css: `#card { border: 1px solid #111; padding: 12px; }`,
      js: `const user = { name: 'Noor', track: 'JavaScript' };\nconst { name, track } = user;\ndocument.getElementById('card').textContent = \`\${name} · \${track}\`;`,
    },
    exercises: [
      {
        id: 'js-02-02-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Destructuring & Spread Copy', ar: 'المهمة 01 · الاستخلاص والنسخ بـ Spread' },
        prompt: {
          en: 'Destructure `{ name, role }` from an object and create a new copy with `{ ...user, active: true }`. Log both.',
          ar: 'استخلص `{ name, role }` من كائن، ثم أنشئ نسخة محدثة باستخدام `{ ...user, active: true }` واطبعها.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<p>Check console output.</p>`,
          css: ``,
          js: `const user = { name: 'Omar', role: 'Builder' };\n// Destructure and spread below\n`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Uses object destructuring { ... } =', 'يستخدم الاستخلاص { ... } ='), ok: /(?:const|let)\s*\{[^}]+\}\s*=/.test(js) },
            { label: msg('Uses spread syntax ... and logs', 'يستخدم ...spread ويطبع النتيجة'), ok: /\.\.\./.test(js) && /console\.log\s*\(/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'js-02-02-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Object Profile Card (HTML + CSS + JS)', ar: 'المهمة 02 · بطاقة ملف شخصي من كائن' },
        prompt: {
          en: 'Build `<article id="profile">` in HTML, style it in CSS, and render destructured object properties inside it via JS.',
          ar: 'أنشئ `<article id="profile">` في HTML، نسّقه في CSS، واعرض بداخله خصائص الكائن المستخلصة من JS.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<article id="profile"></article>`,
          css: `#profile { border: 1px solid #111; padding: 14px; font-family: system-ui; }`,
          js: `const member = { name: 'Lina', track: 'CSS + JS', level: 4 };\n// Destructure and render into #profile\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML includes article#profile', 'يحتوي HTML على article#profile'), ok: Boolean(doc.querySelector('article#profile')) },
            { label: msg('CSS styles #profile', 'تنسّق CSS بطاقة #profile'), ok: /#profile\s*\{[^}]+\}/s.test(css) },
            { label: msg('JS destructures object and renders to #profile', 'يستخلص JS الكائن ويعرضه داخل #profile'), ok: /\{[^}]+\}\s*=/.test(js) && /(textContent|innerHTML)/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'js-02-02-q1',
        question: { en: 'What does `const next = { ...prev, count: 2 }` accomplish?', ar: 'ما وظيفة `const next = { ...prev, count: 2 }`؟' },
        options: [
          { en: 'Creates a shallow copy of prev with count updated to 2', ar: 'تنشئ نسخة جديدة من prev مع تحديث قيمة count إلى 2' },
          { en: 'Deletes all keys in prev', ar: 'تحذف كل مفاتيح prev' },
          { en: 'Converts prev into an array', ar: 'تحوّل الكائن إلى مصفوفة' },
        ],
        correctIndex: 0,
        explanation: { en: 'Spread copies enumerable properties into a fresh object literal.', ar: 'ينسخ معامل الانتشار ... الخصائص إلى كائن جديد دون تغيير الأصل.' },
      },
    ],
  },

  {
    id: 'js-02-03',
    languageId: 'javascript',
    chapterId: 'js-ch-02',
    order: 3,
    durationMinutes: 14,
    tags: ['for...of', '.reduce()', '.find()'],
    tagSpecs: [
      {
        tag: 'Array.reduce() & for...of',
        syntax: `const total = prices.reduce((sum, p) => sum + p, 0);`,
        attributes: { en: 'Folds an array down to a single summary value (sum, count, map)', ar: 'تختزل المصفوفة في قيمة ملخصة واحدة مثل المجموع' },
        description: {
          en: 'Always supply an initial accumulator value (e.g. 0) as the second argument.',
          ar: 'مرّر دائماً قيمة ابتدائية للمراكم مثل 0 كمعامل ثانٍ.',
        },
      },
    ],
    title: { en: 'Loops, .find() & .reduce() Totals', ar: 'الحلقات و find و حساب المجموع بـ reduce' },
    summary: {
      en: 'Iterate cleanly with for...of, locate specific records with .find(), and compute totals with .reduce().',
      ar: 'تجوّل في القوائم عبر for...of وابحث بـ find واحسب المجاميع بـ reduce.',
    },
    sections: [
      {
        heading: { en: 'Summarizing Data Cleanly', ar: 'تلخيص البيانات بدقة' },
        body: {
          en: 'reduce takes an accumulator callback and an initial value, returning totals, averages, or grouped objects in one pass.',
          ar: 'تستقبل reduce دالة التراكم وقيمة البداية وتعيد المجموع الكلي أو التجميعات في دورة واحدة.',
        },
        code: `const cart = [{ qty: 2, price: 15 }, { qty: 1, price: 30 }];\nconst sum = cart.reduce((acc, item) => acc + item.qty * item.price, 0);\nconsole.log('Total:', sum);`,
        codeLanguage: 'javascript',
      },
    ],
    challenge: {
      en: 'Compute a total using .reduce() and display the formatted summary inside HTML.',
      ar: 'احسب مجموع عناصر مصفوفة عبر .reduce() واعرضه داخل عنصر HTML.',
    },
    starterCode: {
      html: `<p id="total">Total: $0</p>`,
      css: `#total { font-weight: 700; }`,
      js: `const prices = [12, 18, 25];\nconst sum = prices.reduce((acc, n) => acc + n, 0);\ndocument.getElementById('total').textContent = 'Total: $' + sum;`,
    },
    exercises: [
      {
        id: 'js-02-03-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Sum Array with .reduce()', ar: 'المهمة 01 · حساب المجموع بـ reduce' },
        prompt: {
          en: 'Use `.reduce((acc, item) => ..., 0)` to sum an array of numbers and log the final total.',
          ar: 'استخدم `.reduce((acc, n) => ..., 0)` لحساب مجموع مصفوفة أرقام واطبعه بـ `console.log`.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<p>Check console output.</p>`,
          css: ``,
          js: `const minutes = [15, 20, 10, 25];\n// Sum minutes with reduce\n`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Calls .reduce() with accumulator logic', 'يستخدم .reduce() مع دالة التجميع'), ok: /\.reduce\s*\(/.test(js) },
            { label: msg('Logs calculated total', 'يطبع المجموع عبر console.log'), ok: /console\.log\s*\(/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'js-02-03-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Summary Invoice Table (HTML + CSS + JS)', ar: 'المهمة 02 · ملخص الفاتورة (HTML + CSS + JS)' },
        prompt: {
          en: 'Create a `<table>` with a `<td id="sum">` cell in HTML, style table borders in CSS, and calculate the sum in JS with `.reduce()`.',
          ar: 'أنشئ جدول `<table>` وبداخله `<td id="sum">` في HTML، نسّق الجدول في CSS، واحسب المجموع عبر `.reduce()` في JS.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<table><tr><td>Total</td><td id="sum">$0</td></tr></table>`,
          css: `table { border-collapse: collapse; } td { border: 1px solid #111; padding: 8px 12px; }`,
          js: `const costs = [20, 35, 15];\n// Calculate sum and write into #sum\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML contains table and #sum cell', 'يحتوي HTML على table و #sum'), ok: Boolean(doc.querySelector('table #sum')) },
            { label: msg('CSS styles table/td', 'تنسّق CSS الجدول'), ok: /(table|td)\s*\{[^}]+\}/s.test(css) },
            { label: msg('JS updates #sum via .reduce()', 'يحدّث JS الخلية #sum باستخدام .reduce()'), ok: /\.reduce\s*\(/.test(js) && /textContent/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'js-02-03-q1',
        question: { en: 'Why pass `0` as the second argument to `[10, 20].reduce((a, b) => a + b, 0)`?', ar: 'لماذا نمرر `0` كمعامل ثانٍ للدالة `reduce`؟' },
        options: [
          { en: 'Sets a safe numeric initial accumulator even if the array is empty', ar: 'يضبط قيمة ابتدائية رقمية آمنة حتى لو كانت المصفوفة فارغة' },
          { en: 'Skips index 0', ar: 'يتخطى العنصر الأول' },
          { en: 'Sorts descending', ar: 'يرتب تنازلياً' },
        ],
        correctIndex: 0,
        explanation: { en: 'An explicit initialValue prevents TypeErrors on empty arrays.', ar: 'تمنع القيمة الابتدائية الأخطاء عندما تكون المصفوفة فارغة.' },
      },
    ],
  },

  {
    id: 'js-02-04',
    languageId: 'javascript',
    chapterId: 'js-ch-02',
    order: 4,
    durationMinutes: 14,
    tags: ['JSON.stringify', 'JSON.parse', 'localStorage'],
    tagSpecs: [
      {
        tag: 'JSON Serialization',
        syntax: `const raw = JSON.stringify({ theme: 'dark' });\nconst parsed = JSON.parse(raw);`,
        attributes: { en: 'Converts JS objects to portable JSON strings and back', ar: 'تحول كائنات JS إلى نصوص JSON قياسية والعكس' },
        description: {
          en: 'Powers API bodies and browser persistence via localStorage.',
          ar: 'تُستخدم لإرسال البيانات عبر API وحفظها في localStorage.',
        },
      },
    ],
    title: { en: 'JSON Serialization & localStorage', ar: 'تنسيق JSON والتخزين المحلي' },
    summary: {
      en: 'Serialize structured data with JSON.stringify(), parse safely with JSON.parse(), and store preferences locally.',
      ar: 'حوّل الكائنات إلى JSON عبر JSON.stringify() واستعدها عبر JSON.parse() واحفظها محلياً.',
    },
    sections: [
      {
        heading: { en: 'Saving Structured Data', ar: 'حفظ البيانات المنظمة' },
        body: {
          en: 'localStorage only accepts strings, so wrap structured arrays and objects in JSON.stringify() before saving and JSON.parse() when reading.',
          ar: 'لا يقبل localStorage إلا النصوص، لذا نغلّف الكائنات بـ JSON.stringify() عند الحفظ ونعيدها بـ JSON.parse() عند القراءة.',
        },
        code: `const payload = { user: 'Ali', completed: 12 };\nconst text = JSON.stringify(payload);\nconst restored = JSON.parse(text);\nconsole.log(restored.user, restored.completed);`,
        codeLanguage: 'javascript',
      },
    ],
    challenge: {
      en: 'Serialize an object with JSON.stringify, parse it back with JSON.parse, and display it in the DOM.',
      ar: 'حوّل كائناً باستخدام JSON.stringify ثم أعد تحليله عبر JSON.parse واعرضه في DOM.',
    },
    starterCode: {
      html: `<pre id="json-out"></pre>`,
      css: `pre { background: #f5f5f5; padding: 12px; border: 1px solid #111; }`,
      js: `const data = { track: 'JS', lesson: 7 };\nconst raw = JSON.stringify(data, null, 2);\ndocument.getElementById('json-out').textContent = raw;`,
    },
    exercises: [
      {
        id: 'js-02-04-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Round-Trip JSON Serialization', ar: 'المهمة 01 · التحويل ذهاباً وإياباً بـ JSON' },
        prompt: {
          en: 'Convert an object to a JSON string using `JSON.stringify()`, parse it back with `JSON.parse()`, and console.log a property.',
          ar: 'حوّل كائناً إلى نص بـ `JSON.stringify()` ثم أعده بكائن بـ `JSON.parse()` واطبع إحدى خصائصه.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<p>Check console output.</p>`,
          css: ``,
          js: `const prefs = { lang: 'ar', theme: 'light' };\n// Use JSON.stringify and JSON.parse\n`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Calls JSON.stringify()', 'يستخدم JSON.stringify()'), ok: /JSON\.stringify\s*\(/.test(js) },
            { label: msg('Calls JSON.parse()', 'يستخدم JSON.parse()'), ok: /JSON\.parse\s*\(/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'js-02-04-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Persisted Theme Note (HTML + CSS + JSON)', ar: 'المهمة 02 · حفظ الإعدادات وعرضها (HTML + CSS + JSON)' },
        prompt: {
          en: 'Render `<pre id="state"></pre>` in HTML, style it in CSS, and stringify an object (and optionally save to localStorage) into `#state` in JS.',
          ar: 'أنشئ `<pre id="state"></pre>` في HTML، نسّقه في CSS، واكتب كود JS يحفظ الكائن بصيغة JSON ويعرضه داخل `#state`.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<pre id="state">{}</pre>`,
          css: `#state { border: 1px solid #111; padding: 12px; font-family: monospace; }`,
          js: `const state = { saved: true, track: 'JavaScript' };\n// Write JSON stringified state into #state\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML has #state element', 'يحتوي HTML على #state'), ok: Boolean(doc.querySelector('#state')) },
            { label: msg('CSS styles #state', 'تنسّق CSS عنصر #state'), ok: /#state\s*\{[^}]+\}/s.test(css) },
            { label: msg('JS calls JSON.stringify and updates #state', 'يستخدم JS دالة JSON.stringify ويحدث #state'), ok: /JSON\.stringify/.test(js) && /textContent/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'js-02-04-q1',
        question: { en: 'Which method converts a JSON string back into a JavaScript object?', ar: 'أي دالة تُحوّل نص JSON إلى كائن JavaScript؟' },
        options: [
          { en: 'JSON.parse()', ar: 'JSON.parse()' },
          { en: 'JSON.stringify()', ar: 'JSON.stringify()' },
          { en: 'JSON.encode()', ar: 'JSON.encode()' },
        ],
        correctIndex: 0,
        explanation: { en: 'JSON.parse() reads JSON text into live JavaScript values.', ar: 'تقرأ JSON.parse() النص وتعيده كبيانات JavaScript حية.' },
      },
    ],
  },

  // ================= CHAPTER 03 =================
  {
    id: 'js-03-01',
    languageId: 'javascript',
    chapterId: 'js-ch-03',
    order: 1,
    durationMinutes: 14,
    tags: ['querySelector', 'setAttribute', 'textContent'],
    tagSpecs: [
      {
        tag: 'document.querySelector()',
        syntax: `const el = document.querySelector('.title');\nel.textContent = 'Updated Safe Text';`,
        attributes: { en: 'Accepts any CSS selector (.class, #id, tag[attr])', ar: 'تقبل أي محدد CSS مثل .class أو #id' },
        description: {
          en: 'Returns the first matching DOM Element or null if missing.',
          ar: 'تُعيد أول عنصر مطابق في الشجرة أو null إن لم يوجد.',
        },
      },
    ],
    title: { en: 'Selecting Elements & Updating Attributes', ar: 'اختيار العناصر وتحديث السمات في DOM' },
    summary: {
      en: 'Grab any DOM node using CSS selectors, read/update attributes, and insert safe text via textContent.',
      ar: 'حدّد عناصر الصفحة بمحددات CSS وعدّل سماتها ونصوصها بأمان عبر textContent.',
    },
    sections: [
      {
        heading: { en: 'Safe DOM Text vs Attributes', ar: 'تحديث النص والسمات بأمان' },
        body: {
          en: 'Always prefer textContent over innerHTML for dynamic user text, and use setAttribute/getAttribute to update accessible properties like aria-expanded or disabled.',
          ar: 'استخدم textContent بدلاً من innerHTML للنصوص المتغيرة، و setAttribute لتحديث السمات مثل aria-expanded.',
        },
        code: `const btn = document.querySelector('#save');\nbtn.setAttribute('aria-pressed', 'true');\nbtn.textContent = 'Saved';`,
        codeLanguage: 'javascript',
      },
    ],
    challenge: {
      en: 'Query a DOM element with querySelector, set an attribute, and update its textContent.',
      ar: 'اختر عنصراً عبر querySelector وعدّل سمة فيه ونصه باستخدام textContent.',
    },
    starterCode: {
      html: `<button id="save" aria-pressed="false">Save Draft</button>`,
      css: `button { padding: 8px 14px; border: 1px solid #111; }`,
      js: `const btn = document.querySelector('#save');\nbtn.setAttribute('aria-pressed', 'true');\nbtn.textContent = 'Saved';`,
    },
    exercises: [
      {
        id: 'js-03-01-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Query & Update Attributes', ar: 'المهمة 01 · الاختيار وتعديل السمات' },
        prompt: {
          en: 'Use `document.querySelector()` to grab `#status`, call `setAttribute("data-state", "ready")`, and update its `textContent`.',
          ar: 'استخدم `document.querySelector("#status")` وأضف له سمة عبر `setAttribute` وحدّث `textContent`.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<div id="status" data-state="idle">Idle</div>`,
          css: `#status { padding: 10px; border: 1px solid #111; }`,
          js: `// Query #status and update attribute + textContent\n`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Uses document.querySelector', 'يستخدم document.querySelector'), ok: /querySelector/.test(js) },
            { label: msg('Calls setAttribute and updates textContent', 'يستدعي setAttribute ويحدث textContent'), ok: /setAttribute\s*\(/.test(js) && /textContent/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'js-03-01-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Accessible State Card (HTML + CSS [data-state] + JS)', ar: 'المهمة 02 · بطاقة حالة تفاعلية (HTML + CSS + JS)' },
        prompt: {
          en: 'Create `<div id="box" data-state="idle">` in HTML, style `[data-state="ready"]` in CSS, and update `data-state` via JS.',
          ar: 'أنشئ `<div id="box" data-state="idle">` في HTML، نسّق `[data-state="ready"]` في CSS، وحدّث السمة عبر JS.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<div id="box" data-state="idle">Idle</div>`,
          css: `#box { padding: 12px; border: 1px solid #ccc; }\n#box[data-state="ready"] { border-color: #111; background: #f5f5f5; }`,
          js: `// Select #box and set data-state="ready"\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML has #box', 'يحتوي HTML على #box'), ok: Boolean(doc.querySelector('#box')) },
            { label: msg('CSS styles data-state="ready"', 'تنسّق CSS سمة data-state="ready"'), ok: /data-state\s*=\s*["']?ready/i.test(css) },
            { label: msg('JS updates attribute and text', 'يحدث JS السمة والنص'), ok: /(setAttribute|dataset)/.test(js) && /ready/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'js-03-01-q1',
        question: { en: 'Which DOM property inserts user text safely without interpreting HTML tags?', ar: 'أي خاصية تُدرج النص بأمان دون تنفيذ أي وسوم HTML بداخله؟' },
        options: [
          { en: 'textContent', ar: 'textContent' },
          { en: 'innerHTML', ar: 'innerHTML' },
          { en: 'outerHTML', ar: 'outerHTML' },
        ],
        correctIndex: 0,
        explanation: { en: 'textContent treats its value strictly as plain text, preventing XSS.', ar: 'تتعامل textContent مع القيمة كنص خالص وتحمي من حقن HTML.' },
      },
    ],
  },

  {
    id: 'js-03-02',
    languageId: 'javascript',
    chapterId: 'js-ch-03',
    order: 2,
    durationMinutes: 14,
    tags: ['classList.toggle', 'createElement', 'append'],
    tagSpecs: [
      {
        tag: 'classList.toggle & createElement',
        syntax: `panel.classList.toggle('open');\nconst item = document.createElement('li');\nitem.textContent = 'New Step';\nlist.append(item);`,
        attributes: { en: 'Decouples JS state transitions from visual CSS styling', ar: 'يفصل منطق التبديل في JS عن قواعد المظهر في CSS' },
        description: {
          en: 'Toggles CSS utility classes and dynamically appends fresh DOM elements.',
          ar: 'يبدّل فئات CSS وينشئ عناصر جديدة في الشجرة بسلاسة.',
        },
      },
    ],
    title: { en: 'Creating DOM Nodes & classList Toggles', ar: 'إنشاء عناصر DOM وتبديل الفئات' },
    summary: {
      en: 'Keep styling inside CSS by toggling classes with classList, and build new nodes via createElement + append.',
      ar: 'أبقِ التصميم في CSS عبر تبديل الفئات بـ classList، وأنشئ العناصر برمجياً عبر createElement.',
    },
    sections: [
      {
        heading: { en: 'JS Logic + CSS Classes', ar: 'فصل المنطق عن التنسيق' },
        body: {
          en: 'Instead of assigning inline styles like el.style.background = "...", toggle a semantic CSS class like .active so CSS manages theme transitions cleanly.',
          ar: 'بدلاً من كتابة الألوان داخل JS، بدّل فئة مثل .active واترك مهمة التنسيق لملف CSS.',
        },
        code: `const card = document.querySelector('.panel');\ndocument.querySelector('#toggle').onclick = () => card.classList.toggle('active');`,
        codeLanguage: 'javascript',
      },
    ],
    challenge: {
      en: 'Append a new <li> with createElement and toggle an .active CSS class on click.',
      ar: 'أضف عنصر <li> عبر createElement وبدّل الفئة .active عند النقر.',
    },
    starterCode: {
      html: `<button id="toggle">Toggle Active</button><div class="panel">Panel Content</div>`,
      css: `.panel { margin-top: 8px; padding: 12px; border: 1px solid #ddd; }\n.panel.active { border-color: #111; background: #111; color: #fff; }`,
      js: `const panel = document.querySelector('.panel');\ndocument.getElementById('toggle').addEventListener('click', () => panel.classList.toggle('active'));`,
    },
    exercises: [
      {
        id: 'js-03-02-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Create & Append DOM Node', ar: 'المهمة 01 · إنشاء وإضافة عنصر DOM' },
        prompt: {
          en: 'Use `document.createElement("li")`, set its `textContent`, and add it to `#items` via `.append()` or `.appendChild()`.',
          ar: 'أنشئ `li` عبر `document.createElement("li")` وحدّد نصه وأضفه إلى `#items`.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<ul id="items"><li>First Item</li></ul>`,
          css: `li { padding: 4px 0; }`,
          js: `const list = document.getElementById('items');\n// Create new <li> and append\n`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Calls document.createElement', 'يستدعي document.createElement'), ok: /createElement\s*\(/.test(js) },
            { label: msg('Appends element with .append or .appendChild', 'يضيف العنصر عبر append أو appendChild'), ok: /\.(append|appendChild)\s*\(/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'js-03-02-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Interactive Drawer (HTML + CSS .open + JS)', ar: 'المهمة 02 · درج تفاعلي (HTML + CSS + JS)' },
        prompt: {
          en: 'Keep `#drawer-btn` and `.drawer` in HTML, style `.drawer.open` in CSS, and wire `classList.toggle("open")` in JS.',
          ar: 'أنشئ `#drawer-btn` و `.drawer` في HTML، نسّق `.drawer.open` في CSS، وبدّل الفئة `open` في JS.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<button id="drawer-btn">Toggle Drawer</button>\n<div class="drawer">Drawer Details</div>`,
          css: `.drawer { margin-top: 8px; padding: 12px; border: 1px solid #ddd; opacity: 0.45; }\n.drawer.open { opacity: 1; border-color: #111; font-weight: 600; }`,
          js: `// Toggle 'open' class on .drawer when #drawer-btn is clicked\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML has #drawer-btn and .drawer', 'يحتوي HTML على #drawer-btn و .drawer'), ok: Boolean(doc.querySelector('#drawer-btn') && doc.querySelector('.drawer')) },
            { label: msg('CSS styles .drawer.open', 'تنسّق CSS حالة .drawer.open'), ok: /\.drawer\.open|\.open\s*\{/s.test(css) },
            { label: msg('JS calls classList.toggle inside click listener', 'يستخدم JS دالة classList.toggle عند النقر'), ok: /classList\.toggle/.test(js) && /(addEventListener|onclick)/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'js-03-02-q1',
        question: { en: 'Why toggle CSS classes with `classList` instead of hardcoding inline styles in JS?', ar: 'لماذا نفضّل تبديل فئات CSS عبر `classList` بدلاً من كتابة التنسيقات داخل JS؟' },
        options: [
          { en: 'Keeps styling centralized in CSS and supports dark mode / hover states cleanly', ar: 'يبقي التنسيق منظماً داخل CSS ويسهّل الصيانة والوضع الليلي' },
          { en: 'Inline styles cannot change colors', ar: 'الألوان لا تتغير عبر style' },
          { en: 'classList creates HTML tags', ar: 'classList ينشئ وسوماً' },
        ],
        correctIndex: 0,
        explanation: { en: 'Separating behavior (JS) from presentation (CSS) keeps code clean and maintainable.', ar: 'فصل السلوك عن التصميم يحافظ على نظافة الكود وقابليته للتطوير.' },
      },
    ],
  },

  {
    id: 'js-03-03',
    languageId: 'javascript',
    chapterId: 'js-ch-03',
    order: 3,
    durationMinutes: 14,
    tags: ['addEventListener', 'submit', 'preventDefault'],
    tagSpecs: [
      {
        tag: 'event.preventDefault() & Form Handling',
        syntax: `form.addEventListener('submit', (e) => {\n  e.preventDefault();\n  const val = input.value.trim();\n});`,
        attributes: { en: 'Stops default page reload so JS handles the submission cleanly', ar: 'يمنع إعادة تحميل الصفحة الافتراضية ليعالج JS النموذج فوراً' },
        description: {
          en: 'Captures input values, trims whitespace, and renders inline confirmation.',
          ar: 'يقرأ المدخلات ويزيل الفراغات ويعرض رسالة التأكيد فوراً.',
        },
      },
    ],
    title: { en: 'Form Events & preventDefault()', ar: 'أحداث النماذج ومنع التحديث التلقائي' },
    summary: {
      en: 'Intercept form submit events with e.preventDefault(), read trimmed input values, and show instant feedback.',
      ar: 'التقط حدث إرسال النموذج بـ e.preventDefault() واقرأ قيمة الحقل وأظهر النتيجة فوراً.',
    },
    sections: [
      {
        heading: { en: 'SPA Form Submissions', ar: 'معالجة النماذج دون إعادة تحميل' },
        body: {
          en: 'Calling e.preventDefault() prevents the browser from reloading the frame so JavaScript can validate inputs and update UI seamlessly.',
          ar: 'استدعاء e.preventDefault() يمنع المتصفح من إعادة التحميل لتتمكن من التحقق وتحديث الواجهة فوراً.',
        },
        code: `document.getElementById('f').addEventListener('submit', (e) => {\n  e.preventDefault();\n  console.log('Submitted!');\n});`,
        codeLanguage: 'javascript',
      },
    ],
    challenge: {
      en: 'Handle form submit with e.preventDefault(), validate input.value, and display the submitted text.',
      ar: 'عالج حدث submit عبر e.preventDefault() وتحقق من قيمة الحقل واعرضها في الصفحة.',
    },
    starterCode: {
      html: `<form id="signup"><input id="email" placeholder="you@codepath.dev" /><button>Join</button></form><p id="msg"></p>`,
      css: `form { display: flex; gap: 8px; } input { padding: 8px; border: 1px solid #111; } button { background: #111; color: #fff; border: 0; padding: 8px 14px; }`,
      js: `document.getElementById('signup').addEventListener('submit', (e) => {\n  e.preventDefault();\n  const v = document.getElementById('email').value.trim();\n  document.getElementById('msg').textContent = v ? 'Joined: ' + v : 'Enter email';\n});`,
    },
    exercises: [
      {
        id: 'js-03-03-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Prevent Default Form Submit', ar: 'المهمة 01 · منع تحديث النموذج الافتراضي' },
        prompt: {
          en: 'Listen for `submit` on `#note-form`, call `e.preventDefault()`, read `#note-input.value.trim()`, and log it.',
          ar: 'استمع لحدث `submit` على `#note-form` واستدعِ `e.preventDefault()` واطبع قيمة `#note-input`.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<form id="note-form"><input id="note-input" value="JS Event" /><button>Add</button></form>`,
          css: ``,
          js: `// Attach submit listener and call preventDefault()\n`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Listens for submit event', 'يستمع لحدث submit'), ok: /addEventListener\s*\(\s*['"]submit['"]|onsubmit/.test(js) },
            { label: msg('Calls preventDefault() and reads .value', 'يستدعي preventDefault() ويقرأ .value'), ok: /preventDefault\s*\(/.test(js) && /\.value/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'js-03-03-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Interactive Comment Box (HTML Form + CSS + JS)', ar: 'المهمة 02 · نموذج تعليقات حي (HTML + CSS + JS)' },
        prompt: {
          en: 'Keep a `<form id="f">` with `<input id="txt">` and `<p id="out">` in HTML, style flex form in CSS, and display trimmed input on submit.',
          ar: 'أنشئ `<form id="f">` مع `<input id="txt">` و `<p id="out">` في HTML، نسّق النموذج في CSS، واعرض النص المرسل عند `submit`.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<form id="f"><input id="txt" placeholder="Write..." /><button type="submit">Send</button></form><p id="out"></p>`,
          css: `#f { display: flex; gap: 8px; } input { flex: 1; padding: 8px; border: 1px solid #111; }`,
          js: `// Prevent reload and output trimmed input into #out\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML has form#f, input#txt, and #out', 'يحتوي HTML على form#f و input#txt و #out'), ok: Boolean(doc.querySelector('form#f #txt') && doc.querySelector('#out')) },
            { label: msg('CSS styles form or input', 'تنسّق CSS النموذج'), ok: /(#f|form|input)\s*\{[^}]+\}/s.test(css) },
            { label: msg('JS calls preventDefault and renders to #out', 'يمنع JS إعادة التحميل ويحدث #out'), ok: /preventDefault/.test(js) && /textContent/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'js-03-03-q1',
        question: { en: 'Why call `event.preventDefault()` inside a form `submit` listener?', ar: 'لماذا نستدعي `event.preventDefault()` داخل مستمع `submit`؟' },
        options: [
          { en: 'Stops the browser from performing a full page reload so JavaScript handles the data', ar: 'يمنع إعادة تحميل الصفحة بالكامل ليتولى JavaScript المعالجة' },
          { en: 'Clears localStorage', ar: 'يمسح التخزين المحلي' },
          { en: 'Locks all input fields', ar: 'يقفل حقول الإدخال' },
        ],
        correctIndex: 0,
        explanation: { en: 'preventDefault() cancels default navigation so single-page apps stay responsive.', ar: 'يوقف الإجراء الافتراضي للمتصفح للحفاظ على سلاسة الواجهة.' },
      },
    ],
  },

  // ================= CHAPTER 04 =================
  {
    id: 'js-04-01',
    languageId: 'javascript',
    chapterId: 'js-ch-04',
    order: 1,
    durationMinutes: 15,
    tags: ['Promise', '.then()', '.catch()'],
    tagSpecs: [
      {
        tag: 'new Promise((resolve, reject) => ...)',
        syntax: `const loadTask = () => new Promise((resolve) => {\n  setTimeout(() => resolve('Done'), 300);\n});\nloadTask().then(console.log);`,
        attributes: { en: 'Represents a future value: pending -> fulfilled or rejected', ar: 'يمثل قيمة مستقبلية: قيد الانتظار ثم نجاح أو رفض' },
        description: {
          en: 'Forms the foundation behind fetch(), timers, and asynchronous pipelines.',
          ar: 'يمثل الأساس الذي تقوم عليه fetch والمؤقتات والعمليات غير المتزامنة.',
        },
      },
    ],
    title: { en: 'Asynchronous JavaScript & Promises', ar: 'البرمجة غير المتزامنة والوعود Promises' },
    summary: {
      en: 'Understand non-blocking execution using Promise objects, .then() handlers, and .catch() recovery.',
      ar: 'افهم التنفيذ غير المتزامن باستخدام Promises و .then() و .catch().',
    },
    sections: [
      {
        heading: { en: 'Promise States & Chaining', ar: 'حالات الوعد وتسلسل المعالجة' },
        body: {
          en: 'A Promise begins as pending and settles once as either resolved (.then) or rejected (.catch), preventing callback pyramids.',
          ar: 'يبدأ الوعد في حالة انتظار وينتهي إما بالنجاح عبر .then أو بالفشل عبر .catch.',
        },
        code: `const ping = () => Promise.resolve({ ok: true });\nping().then(res => console.log('Resolved:', res));`,
        codeLanguage: 'javascript',
      },
    ],
    challenge: {
      en: 'Construct a Promise using resolve() and consume it via .then() and .catch().',
      ar: 'أنشئ Promise باستخدام resolve واستهلكه عبر .then() و .catch().',
    },
    starterCode: {
      html: `<p id="p-out">Pending...</p>`,
      css: `p { padding: 10px; border: 1px solid #111; }`,
      js: `const task = new Promise((resolve) => setTimeout(() => resolve('Promise Resolved!'), 250));\ntask.then((msg) => { document.getElementById('p-out').textContent = msg; console.log(msg); });`,
    },
    exercises: [
      {
        id: 'js-04-01-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Create & Consume a Promise', ar: 'المهمة 01 · إنشاء Promise واستهلاكه' },
        prompt: {
          en: 'Return or create `new Promise((resolve) => ...)` and chain `.then(...)` and `.catch(...)` to log the result.',
          ar: 'أنشئ `new Promise((resolve) => ...)` ثم اربط معه `.then()` و `.catch()` لطباعة النتيجة.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<p>Check console output.</p>`,
          css: ``,
          js: `// Create new Promise and consume with .then / .catch\n`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Creates Promise with resolve', 'ينشئ new Promise أو Promise.resolve'), ok: /(new\s+Promise|Promise\.resolve)/.test(js) },
            { label: msg('Consumes result with .then()', 'يعالج النتيجة عبر .then()'), ok: /\.then\s*\(/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'js-04-01-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Async Loading Indicator (HTML + CSS + Promise)', ar: 'المهمة 02 · مؤشر تحميل بالوعد (HTML + CSS + Promise)' },
        prompt: {
          en: 'Render `<div id="loader" class="loading">Loading...</div>`, define `.ready` style in CSS, and resolve a Promise in JS to swap to `.ready`.',
          ar: 'أنشئ `#loader.loading` في HTML، نسّق `.ready` في CSS، وحوّل العنصر إليها بعد نجاح Promise في JS.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<div id="loader" class="loading">Loading data...</div>`,
          css: `.loading { color: #777; border: 1px dashed #999; padding: 10px; }\n.ready { color: #111; border: 1px solid #111; font-weight: 700; }`,
          js: `// Resolve a Promise and update #loader class + textContent\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML has #loader', 'يحتوي HTML على #loader'), ok: Boolean(doc.querySelector('#loader')) },
            { label: msg('CSS defines .ready style', 'تنسّق CSS حالة .ready'), ok: /\.ready\s*\{[^}]+\}/s.test(css) },
            { label: msg('JS resolves Promise and updates DOM', 'ينهي JS الـ Promise ويحدث DOM'), ok: /Promise/.test(js) && /\.then/.test(js) && /(className|classList)/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'js-04-01-q1',
        question: { en: 'Which method handles an error or rejected state on a Promise chain?', ar: 'أي دالة تتعامل مع الأخطاء وحالة الرفض في سلسلة Promise؟' },
        options: [
          { en: '.catch()', ar: '.catch()' },
          { en: '.map()', ar: '.map()' },
          { en: '.filter()', ar: '.filter()' },
        ],
        correctIndex: 0,
        explanation: { en: '.catch() intercepts rejected promises anywhere earlier in the chain.', ar: 'يلتقط .catch() أي رفض أو خطأ وقع في المراحل السابقة.' },
      },
    ],
  },

  {
    id: 'js-04-02',
    languageId: 'javascript',
    chapterId: 'js-ch-04',
    order: 2,
    durationMinutes: 15,
    tags: ['async', 'await', 'try / catch'],
    tagSpecs: [
      {
        tag: 'async function + await + try/catch',
        syntax: `async function run() {\n  try {\n    const data = await getItem();\n    console.log(data);\n  } catch (err) {\n    console.error(err.message);\n  }\n}`,
        attributes: { en: 'Reads asynchronous code sequentially like synchronous lines', ar: 'يجعل الكود غير المتزامن مقروءاً بترتيب تسلسلي واضح' },
        description: {
          en: 'Always wrap await calls in try/catch blocks to handle rejections gracefully.',
          ar: 'غلّف دائماً أوامر await داخل try/catch لالتقاط الأخطاء ومعالجتها بأمان.',
        },
      },
    ],
    title: { en: 'Async / Await & try/catch Error Handling', ar: 'الدوال غير المتزامنة async/await ومعالجة الأخطاء' },
    summary: {
      en: 'Write clean sequential async workflows using async/await paired with try/catch error guards.',
      ar: 'اكتب تدفقات غير متزامنة واضحة باستخدام async/await محمية بكتلة try/catch.',
    },
    sections: [
      {
        heading: { en: 'Guarding Async Steps', ar: 'حماية الخطوات غير المتزامنة' },
        body: {
          en: 'Every async function returns a Promise. Await pauses only that function without freezing the browser UI.',
          ar: 'كل دالة async تُعيد Promise وتنتظر await نتيجتها دون تجميد واجهة المستخدم.',
        },
        code: `async function loadProfile() {\n  try {\n    const user = await Promise.resolve({ name: 'CodePath' });\n    console.log(user);\n  } catch (err) {\n    console.error(err);\n  }\n}\nloadProfile();`,
        codeLanguage: 'javascript',
      },
    ],
    challenge: {
      en: 'Write an async function using await inside a try/catch block and invoke it.',
      ar: 'اكتب دالة async تستخدم await داخل try/catch ثم استدعها.',
    },
    starterCode: {
      html: `<p id="async-out">Running...</p>`,
      css: `p { padding: 10px; border: 1px solid #111; }`,
      js: `async function load() {\n  try {\n    const msg = await Promise.resolve('Async Loaded!');\n    document.getElementById('async-out').textContent = msg;\n  } catch (e) {\n    console.error(e);\n  }\n}\nload();`,
    },
    exercises: [
      {
        id: 'js-04-02-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Async Function + try/catch', ar: 'المهمة 01 · دالة async مع try/catch' },
        prompt: {
          en: 'Write `async function run()` with `try { const res = await ... } catch (err) { ... }` and invoke `run()`.',
          ar: 'اكتب دالة `async` تحتوي على `await` داخل `try / catch` واطبع النتيجة عبر `console.log`.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<p>Check console output.</p>`,
          css: ``,
          js: `// Write async function with try/catch + await\n`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Declares async function and uses await', 'يعرّف async ويستخدم await'), ok: /\basync\b/.test(js) && /\bawait\b/.test(js) },
            { label: msg('Wraps logic in try / catch', 'يغلف التنفيذ بـ try و catch'), ok: /\btry\s*\{/.test(js) && /\bcatch\s*\(/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'js-04-02-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Async Button State (HTML + CSS + async/await)', ar: 'المهمة 02 · زر async تفاعلي (HTML + CSS + async)' },
        prompt: {
          en: 'Include `<button id="run">` and `<p id="out">` in HTML, style disabled button in CSS, and toggle async execution inside click listener.',
          ar: 'أنشئ `<button id="run">` و `<p id="out">` في HTML، نسّق حالة `:disabled` في CSS، ونفّذ دالة `async/await` عند النقر.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<button id="run">Fetch Task</button><p id="out">Idle</p>`,
          css: `#run { padding: 8px 14px; background: #111; color: #fff; border: 0; }\n#run:disabled { opacity: 0.5; }`,
          js: `// Async click handler with try/catch\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML has #run and #out', 'يحتوي HTML على #run و #out'), ok: Boolean(doc.querySelector('#run') && doc.querySelector('#out')) },
            { label: msg('CSS styles #run', 'تنسّق CSS الزر #run'), ok: /#run/.test(css) },
            { label: msg('JS uses async/await inside click handler with try/catch', 'يستخدم JS دالة async/await مع try/catch عند النقر'), ok: /\basync\b/.test(js) && /\bawait\b/.test(js) && /\btry\b/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'js-04-02-q1',
        question: { en: 'Where is the `await` keyword valid?', ar: 'أين يمكن استخدام الكلمة المفتاحية `await`؟' },
        options: [
          { en: 'Inside an `async` function (or top-level ES module)', ar: 'داخل دالة معرّفة بـ `async`' },
          { en: 'Inside CSS @keyframes', ar: 'داخل حركات CSS' },
          { en: 'Only inside `for` loops', ar: 'داخل حلقات for فقط' },
        ],
        correctIndex: 0,
        explanation: { en: 'await pauses an async function until its Promise settles.', ar: 'تُستخدم await داخل الدوال المعرفة بـ async لانتظار نتيجة الوعد.' },
      },
    ],
  },

  {
    id: 'js-04-03',
    languageId: 'javascript',
    chapterId: 'js-ch-04',
    order: 3,
    durationMinutes: 16,
    tags: ['fetch()', 'res.json()', 'res.ok'],
    tagSpecs: [
      {
        tag: 'fetch() + Response Check',
        syntax: `const res = await fetch('/api/tracks');\nif (!res.ok) throw new Error('HTTP ' + res.status);\nconst data = await res.json();`,
        attributes: { en: 'fetch() only rejects on network loss; always check res.ok', ar: 'تحقق دائماً من res.ok لأن fetch لا ترفض استجابة 404 تلقائياً' },
        description: {
          en: 'Performs browser HTTP requests and parses JSON payloads cleanly.',
          ar: 'ينفذ طلبات الشبكة من المتصفح ويقرأ بيانات JSON الناتجة.',
        },
      },
    ],
    title: { en: 'HTTP fetch() API & Checking res.ok', ar: 'طلبات الشبكة بـ fetch وفحص res.ok' },
    summary: {
      en: 'Send network requests with fetch(), guard HTTP status codes via res.ok, and parse JSON payloads safely.',
      ar: 'أرسل طلبات HTTP عبر fetch() وتحقق من res.ok قبل استخراج بيانات JSON.',
    },
    sections: [
      {
        heading: { en: 'Always Check res.ok', ar: 'فحص حالة الاستجابة أولاً' },
        body: {
          en: '404 and 500 responses still resolve fetch()! Checking `if (!res.ok) throw new Error(...)` ensures HTTP failures jump straight into your catch block.',
          ar: 'استجابات 404 و 500 لا ترفع خطأ تلقائياً في fetch، لذا يجب فحص `if (!res.ok)` قبل استدعاء `res.json()`.',
        },
        code: `async function getTracks() {\n  const res = await fetch('data:application/json,{"ok":true}');\n  if (!res.ok) throw new Error('Request failed');\n  return res.json();\n}\ngetTracks().then(console.log);`,
        codeLanguage: 'javascript',
      },
    ],
    challenge: {
      en: 'Fetch JSON data asynchronously, check res.ok, and render the parsed result into an HTML container.',
      ar: 'اجلب بيانات JSON بـ fetch مع فحص res.ok واعرضها في حاوية HTML.',
    },
    starterCode: {
      html: `<pre id="api-out">Fetching...</pre>`,
      css: `pre { border: 1px solid #111; padding: 12px; }`,
      js: `async function load() {\n  const res = await fetch('data:application/json,{"track":"JS","ready":true}');\n  if (!res.ok) throw new Error('Failed');\n  const data = await res.json();\n  document.getElementById('api-out').textContent = JSON.stringify(data, null, 2);\n}\nload();`,
    },
    exercises: [
      {
        id: 'js-04-03-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Guarded fetch() Request', ar: 'المهمة 01 · طلب fetch محمي بـ res.ok' },
        prompt: {
          en: 'Write an async function calling `await fetch(...)`, verify `res.ok`, await `res.json()`, and log the result.',
          ar: 'اكتب دالة `async` تستدعي `fetch(...)` وتتحقق من `res.ok` وتقرأ `res.json()` ثم تطبع النتيجة.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<p>Check console output.</p>`,
          css: ``,
          js: `async function loadData() {\n  // fetch('data:application/json,{"course":"CodePath"}')\n}\nloadData();`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Calls fetch() with await', 'يستخدم await fetch()'), ok: /await\s+fetch\s*\(/.test(js) },
            { label: msg('Checks .ok and calls .json()', 'يفحص .ok ويستدعي .json()'), ok: /\.ok/.test(js) && /\.json\s*\(/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'js-04-03-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Live Feed Renderer (HTML + CSS Grid + fetch)', ar: 'المهمة 02 · عرض البيانات المجلوبة (HTML + CSS + fetch)' },
        prompt: {
          en: 'Create `<button id="load">` and `<div id="cards" class="grid">` in HTML, style `.grid` in CSS, and fetch + render cards on click in JS.',
          ar: 'أنشئ `<button id="load">` و `<div id="cards" class="grid">` في HTML، نسّق `.grid` في CSS، واجلب البيانات وعرضها في JS.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<button id="load">Load Feed</button>\n<div id="cards" class="grid"></div>`,
          css: `.grid { display: grid; gap: 10px; margin-top: 10px; } .card { border: 1px solid #111; padding: 10px; }`,
          js: `// Wire #load click -> fetch -> res.ok -> res.json() -> render into #cards\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML has #load and #cards.grid', 'يحتوي HTML على #load و #cards.grid'), ok: Boolean(doc.querySelector('#load') && doc.querySelector('#cards.grid')) },
            { label: msg('CSS styles .grid or .card', 'تنسّق CSS الشبكة والبطاقة'), ok: /\.(grid|card)\s*\{[^}]+\}/s.test(css) },
            { label: msg('JS uses fetch, .ok, and .json()', 'يستخدم JS دالة fetch و .ok و .json()'), ok: /fetch\s*\(/.test(js) && /\.ok/.test(js) && /\.json\s*\(/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'js-04-03-q1',
        question: { en: 'What happens when `fetch()` receives an HTTP `404 Not Found` response?', ar: 'ماذا يحدث عندما تتلقى `fetch()` استجابة خطأ `404 Not Found`؟' },
        options: [
          { en: 'The Promise resolves with res.ok === false, so you must check res.ok manually', ar: 'ينجح الوعد مع res.ok = false لذا يجب فحص res.ok يدوياً' },
          { en: 'It automatically enters catch() without checking res.ok', ar: 'يدخل في catch() تلقائياً' },
          { en: 'It retries forever', ar: 'يعيد المحاولة للأبد' },
        ],
        correctIndex: 0,
        explanation: { en: 'fetch only rejects on network failure; HTTP error status codes set res.ok to false.', ar: 'ترفض fetch فقط عند انقطاع الشبكة، أما رموز 404/500 فتُشير إليها عبر res.ok === false.' },
      },
    ],
  },

  // ================= CHAPTER 05 =================
  {
    id: 'js-05-01',
    languageId: 'javascript',
    chapterId: 'js-ch-05',
    order: 1,
    durationMinutes: 14,
    tags: ['closure', 'scope', 'export'],
    tagSpecs: [
      {
        tag: 'Lexical Closures',
        syntax: `function createCounter(start = 0) {\n  let count = start;\n  return () => ++count;\n}`,
        attributes: { en: 'Inner function retains private access to outer variables', ar: 'تحتفظ الدالة الداخلية بوصول خاص إلى متغيرات الدالة الخارجية' },
        description: {
          en: 'Encapsulates private state safely without leaking globals onto window.',
          ar: 'يحمي الحالة الخاصة داخل الدالة دون تلويث النطاق العام.',
        },
      },
    ],
    title: { en: 'Lexical Scope, Closures & Modules', ar: 'النطاق والإغلاق البرمجي والوحدات' },
    summary: {
      en: 'Protect private state using lexical closures and organize clean reusable helper functions.',
      ar: 'احمِ الحالة الخاصة عبر Closures ونظّم دوال مساعدة نظيفة.',
    },
    sections: [
      {
        heading: { en: 'Private State via Closures', ar: 'الحالة الخاصة عبر Closures' },
        body: {
          en: 'When an outer function returns an inner function, that inner function remembers the outer variables even after the outer function finishes.',
          ar: 'عندما تُرجع دالة دالةً داخلية، تبقى المتغيرات الخارجية محفوظة بخصوصية للدالة الداخلية فقط.',
        },
        code: `function makeAdder(step) {\n  let total = 0;\n  return () => (total += step);\n}\nconst next = makeAdder(5);\nconsole.log(next(), next());`,
        codeLanguage: 'javascript',
      },
    ],
    challenge: {
      en: 'Write a closure factory function that maintains private state and wire it to a button.',
      ar: 'اكتب دالة مصنعية تستخدم Closure لحفظ حالة خاصة واربطها بزر في الصفحة.',
    },
    starterCode: {
      html: `<button id="inc">Step +1</button> <span id="val">0</span>`,
      css: `button { padding: 8px 14px; border: 1px solid #111; }`,
      js: `function makeCounter() {\n  let n = 0;\n  return () => ++n;\n}\nconst inc = makeCounter();\ndocument.getElementById('inc').onclick = () => { document.getElementById('val').textContent = inc(); };`,
    },
    exercises: [
      {
        id: 'js-05-01-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Private Closure Factory', ar: 'المهمة 01 · مصنع Closure خاص' },
        prompt: {
          en: 'Create `makeCounter()` holding a private `let count = 0` and returning an inner function that increments and returns `count`. Log two calls.',
          ar: 'أنشئ دالة `makeCounter()` تحوي `let count = 0` وتُعيد دالة داخلية تزيد العداد وتُرجع قيمته، ثم اطبع نداءين.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<p>Check console output.</p>`,
          css: ``,
          js: `// Implement closure factory makeCounter()\n`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Returns an inner closure function', 'تُعيد الدالة دالة داخلية (Closure)'), ok: /return\s*(\(|function)/.test(js) },
            { label: msg('Tracks private state and logs calls', 'تحفظ الحالة وتطبع النتائج'), ok: /\b(let|var)\b/.test(js) && /console\.log\s*\(/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'js-05-01-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Encapsulated Widget Counter (HTML + CSS + Closure)', ar: 'المهمة 02 · عدّاد معزول بالـ Closure' },
        prompt: {
          en: 'Provide `<button id="step">` and `<strong id="num">0</strong>` in HTML, style both in CSS, and wire a closure counter in JS.',
          ar: 'أنشئ `#step` و `#num` في HTML، نسّقهما في CSS، واربط عدّاد Closure خاص بهما في JS.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<div class="widget"><button id="step">+1</button> <strong id="num">0</strong></div>`,
          css: `.widget { display: inline-flex; gap: 10px; align-items: center; border: 1px solid #111; padding: 10px; }`,
          js: `// Build closure factory and bind #step click\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML has #step and #num', 'يحتوي HTML على #step و #num'), ok: Boolean(doc.querySelector('#step') && doc.querySelector('#num')) },
            { label: msg('CSS styles .widget or buttons', 'تنسّق CSS الحاوية .widget'), ok: /\.widget\s*\{[^}]+\}/s.test(css) },
            { label: msg('JS creates closure returning function and updates #num', 'ينشئ JS دالة Closure ويحدث #num'), ok: /return\s*(\(|function)/.test(js) && /textContent/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'js-05-01-q1',
        question: { en: 'What is a closure in JavaScript?', ar: 'ما هو الإغلاق البرمجي (Closure) في JavaScript؟' },
        options: [
          { en: 'An inner function retaining access to its outer function scope after the outer function finishes', ar: 'دالة داخلية تحتفظ بالوصول لمتغيرات نطاقها الخارجي حتى بعد انتهاء الدالة الأم' },
          { en: 'Closing a browser tab', ar: 'إغلاق نافذة المتصفح' },
          { en: 'A CSS border property', ar: 'خاصية حدود CSS' },
        ],
        correctIndex: 0,
        explanation: { en: 'Closures bind lexical scope to returned callbacks so state stays private.', ar: 'يربط الإغلاق البرمجي النطاق المحيط بالدالة المرجَعة لحفظ الحالة الخاصة.' },
      },
    ],
  },

  {
    id: 'js-05-02',
    languageId: 'javascript',
    chapterId: 'js-ch-05',
    order: 2,
    durationMinutes: 14,
    tags: ['setTimeout', 'clearTimeout', 'debounce'],
    tagSpecs: [
      {
        tag: 'setTimeout & Debounce Pattern',
        syntax: `let timer;\ninput.addEventListener('input', () => {\n  clearTimeout(timer);\n  timer = setTimeout(() => runSearch(input.value), 300);\n});`,
        attributes: { en: 'Delays rapid repeated actions until the user pauses typing', ar: 'يؤخر التنفيذ المتكرر حتى يتوقف المستخدم لحظة عن الكتابة' },
        description: {
          en: 'Prevents flooding servers with unnecessary API calls on every keystroke.',
          ar: 'يمنع إرسال عشرات الطلبات للخادم مع كل ضغطة حرف.',
        },
      },
    ],
    title: { en: 'Timers, Cleanup & Input Debouncing', ar: 'المؤقتات والتنظيف والـ Debounce للبحث' },
    summary: {
      en: 'Schedule delayed work with setTimeout, cancel pending runs with clearTimeout, and debounce input listeners.',
      ar: 'نظّم التأخير عبر setTimeout وألغِ المؤقتات السابقة بـ clearTimeout لتنفيذ البحث بكفاءة.',
    },
    sections: [
      {
        heading: { en: 'Why Debounce Matters', ar: 'أهمية تقنية Debounce' },
        body: {
          en: 'Without clearTimeout(timer), typing 10 characters triggers 10 rapid fetches. Clearing the previous timer ensures only the final search runs.',
          ar: 'بدون clearTimeout ينطلق 10 طلبات مع كل كلمة، بينما يضمن مسح المؤقت السابق تنفيذ الطلب الأخير فقط.',
        },
        code: `let timerId;\nfunction schedule(fn) {\n  clearTimeout(timerId);\n  timerId = setTimeout(fn, 250);\n}\nschedule(() => console.log('Executed once!'));`,
        codeLanguage: 'javascript',
      },
    ],
    challenge: {
      en: 'Combine clearTimeout + setTimeout in a debounce handler connected to an input element.',
      ar: 'ادمج clearTimeout مع setTimeout لتأخير البحث المرتبط بحقل إدخال.',
    },
    starterCode: {
      html: `<input id="q" placeholder="Type query..." /><p id="preview"></p>`,
      css: `input { padding: 8px; border: 1px solid #111; }`,
      js: `let t;\ndocument.getElementById('q').addEventListener('input', (e) => {\n  clearTimeout(t);\n  t = setTimeout(() => { document.getElementById('preview').textContent = 'Searching: ' + e.target.value; }, 250);\n});`,
    },
    exercises: [
      {
        id: 'js-05-02-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Debounce Helper', ar: 'المهمة 01 · دالة Debounce' },
        prompt: {
          en: 'Write a timer variable with `clearTimeout(id)` and `id = setTimeout(..., 200)` that logs a message cleanly.',
          ar: 'استخدم `clearTimeout` ثم `setTimeout` لتأجيل طباعة رسالة عبر `console.log`.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<p>Check console output.</p>`,
          css: ``,
          js: `let timerId;\n// Call clearTimeout then setTimeout\n`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Calls clearTimeout()', 'يستدعي clearTimeout()'), ok: /clearTimeout\s*\(/.test(js) },
            { label: msg('Schedules callback with setTimeout()', 'يجدول التنفيذ عبر setTimeout()'), ok: /setTimeout\s*\(/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'js-05-02-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Debounced Search Box (HTML + CSS + JS)', ar: 'المهمة 02 · مربع بحث محسّن (HTML + CSS + JS)' },
        prompt: {
          en: 'Provide `<input id="search">` and `<p id="hint">` in HTML, style `#search` in CSS, and debounce the `input` listener in JS.',
          ar: 'أنشئ `#search` و `#hint` في HTML، نسّق حقل البحث في CSS، وأضف Debounce لحدث `input` في JS.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<input id="search" placeholder="Filter lessons..." /><p id="hint">Ready</p>`,
          css: `#search { width: 100%; padding: 8px 12px; border: 1px solid #111; }`,
          js: `let timer;\n// Debounce input event on #search and update #hint\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML has #search and #hint', 'يحتوي HTML على #search و #hint'), ok: Boolean(doc.querySelector('#search') && doc.querySelector('#hint')) },
            { label: msg('CSS styles #search', 'تنسّق CSS حقل #search'), ok: /#search\s*\{[^}]+\}/s.test(css) },
            { label: msg('JS clears and sets timeout on input', 'يستخدم JS clearTimeout و setTimeout على حدث input'), ok: /clearTimeout/.test(js) && /setTimeout/.test(js) && /input/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'js-05-02-q1',
        question: { en: 'Why call `clearTimeout(timer)` before setting a new `setTimeout` on keystrokes?', ar: 'لماذا نستدعي `clearTimeout` قبل تعيين مؤقت جديد عند الكتابة؟' },
        options: [
          { en: 'Cancels earlier pending timers so only the final pause executes', ar: 'يلغي المؤقتات السابقة المعلقة ليعمل التنفيذ الأخير فقط بعد التوقف' },
          { en: 'Speeds up CSS animations', ar: 'يسرّع حركة CSS' },
          { en: 'Deletes input text', ar: 'يمسح النص المكتوب' },
        ],
        correctIndex: 0,
        explanation: { en: 'Resetting the timer batches rapid keystrokes into a single execution.', ar: 'إلغاء المؤقت السابق يدمج النقرات السريعة في استدعاء واحد فقط.' },
      },
    ],
  },

  {
    id: 'js-05-03',
    languageId: 'javascript',
    chapterId: 'js-ch-05',
    order: 3,
    durationMinutes: 14,
    tags: ['throw new Error', '?. optional chaining', '?? nullish'],
    tagSpecs: [
      {
        tag: 'Optional Chaining (?.) & Nullish Coalescing (??)',
        syntax: `const city = user?.address?.city ?? 'Remote';`,
        attributes: { en: '?. avoids TypeError on null; ?? defaults only null/undefined', ar: '?. تمنع أخطاء null؛ و ?? تعوّض فقط null و undefined' },
        description: {
          en: 'Unlike `||`, `??` preserves valid falsy values like `0` and `false`.',
          ar: 'على عكس `||`، يحافظ `??` على القيم الصالحة مثل `0` و `false`.',
        },
      },
    ],
    title: { en: 'Defensive Guards, ?. & Nullish ??', ar: 'الحماية من الأخطاء ومعاملات ?. و ??' },
    summary: {
      en: 'Safely navigate optional objects with ?., preserve zero values with ??, and validate errors explicitly.',
      ar: 'اقرأ الحقول الاختيارية بأمان عبر ?. واحفظ القيمة 0 عبر ?? وارمِ أخطاء واضحة.',
    },
    sections: [
      {
        heading: { en: 'Safe Property Access', ar: 'قراءة آمنة للكائنات' },
        body: {
          en: 'Combining optional chaining `?.` with nullish coalescing `??` keeps UI rendering resilient even when API fields arrive missing.',
          ar: 'الجمع بين `?.` و `??` يمنع انهيار الواجهة عند غياب بعض الحقول من استجابة API.',
        },
        code: `const payload = { stats: { score: 0 } };\nconst score = payload?.stats?.score ?? 100;\nconsole.log('Safe score:', score);`,
        codeLanguage: 'javascript',
      },
    ],
    challenge: {
      en: 'Read a nested field safely with ?. and ?? and validate bad inputs with throw new Error.',
      ar: 'اقرأ حقلاً متداخلاً بأمان عبر ?. و ?? وتحقق من المدخلات عبر throw new Error.',
    },
    starterCode: {
      html: `<p id="guard-out"></p>`,
      css: `p { border: 1px solid #111; padding: 10px; }`,
      js: `const user = { profile: null };\nconst bio = user?.profile?.bio ?? 'No bio set';\ndocument.getElementById('guard-out').textContent = bio;`,
    },
    exercises: [
      {
        id: 'js-05-03-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Optional Chaining & Nullish Guard', ar: 'المهمة 01 · القراءة الآمنة بـ ?. و ??' },
        prompt: {
          en: 'Extract `config?.retries ?? 3` using `?.` and `??`, and include a validation helper using `throw new Error(...)`.',
          ar: 'استخدم `?.` و `??` لاستخراج قيمة افتراضية واكتب فحصاً يرمي `throw new Error(...)` عند الخطأ.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<p>Check console output.</p>`,
          css: ``,
          js: `const cfg = { retries: 0 };\n// Read with ?. and ?? and validate\n`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Uses optional chaining ?. and nullish ??', 'يستخدم ?. و ??'), ok: /\?\./.test(js) && /\?\?/.test(js) },
            { label: msg('Includes explicit throw new Error guard', 'يتضمن حماية throw new Error'), ok: /throw\s+new\s+Error\s*\(/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'js-05-03-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Validated Error Banner (HTML + CSS + JS)', ar: 'المهمة 02 · شريط التحقق من الأخطاء (HTML + CSS + JS)' },
        prompt: {
          en: 'Create `<div id="err" class="msg"></div>` in HTML, style `.msg.error` in CSS, and catch thrown validation errors into `#err` in JS.',
          ar: 'أنشئ `#err.msg` في HTML، نسّق `.msg.error` في CSS، والتقط الخطأ في JS عبر `try/catch` لعرضه.',
        },
        language: 'javascript',
        defaultTab: 'js',
        starter: {
          html: `<div id="err" class="msg">OK</div>`,
          css: `.msg { padding: 10px; border: 1px solid #111; }\n.msg.error { border-color: #991b1b; color: #991b1b; }`,
          js: `// Validate with try { ... throw new Error(...) } catch (e) { ... }\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const js = stripJsComments(code.js);
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML has #err.msg', 'يحتوي HTML على #err.msg'), ok: Boolean(doc.querySelector('#err.msg')) },
            { label: msg('CSS styles .error', 'تنسّق CSS حالة .error'), ok: /\.error\s*\{[^}]+\}/s.test(css) },
            { label: msg('JS validates via try/catch and throw new Error', 'يتحقق JS عبر try/catch و throw new Error'), ok: /\btry\b/.test(js) && /\bthrow\s+new\s+Error\b/.test(js) && /\bcatch\b/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'js-05-03-q1',
        question: { en: 'What does `0 ?? 10` evaluate to in JavaScript?', ar: 'ما ناتج `0 ?? 10` في JavaScript؟' },
        options: [
          { en: '0 (because ?? only falls back on null or undefined)', ar: '0 (لأن ?? يعوّض فقط null أو undefined)' },
          { en: '10', ar: '10' },
          { en: 'undefined', ar: 'undefined' },
        ],
        correctIndex: 0,
        explanation: { en: 'Unlike logical OR ||, nullish coalescing ?? preserves numeric 0 and empty strings.', ar: 'على عكس || يحترم ?? الرقم 0 ولا يستبدله بالقيمة البديلة.' },
      },
    ],
  },
];
