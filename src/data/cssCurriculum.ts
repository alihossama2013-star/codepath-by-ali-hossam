import { Chapter, Lesson } from './types';

export const cssChapters: Chapter[] = [
  {
    id: 'css-ch-01',
    languageId: 'css',
    number: '01',
    title: { en: 'Selectors, Cascade & Specificity', ar: 'المحددات والتعاقب والأولوية' },
    description: {
      en: 'Target HTML elements precisely using selectors, combinators, pseudo-classes, and cascade priority.',
      ar: 'استهداف عناصر HTML بدقة باستخدام المحددات والروابط والحالات التفاعلية وقواعد الأولوية.',
    },
  },
  {
    id: 'css-ch-02',
    languageId: 'css',
    number: '02',
    title: { en: 'Box Model, Units & Typography', ar: 'نموذج الصندوق والوحدات والطباعة' },
    description: {
      en: 'Master box-sizing, spacing layers, responsive CSS units, typography, and custom CSS variables.',
      ar: 'إتقان box-sizing وطبقات المسافات والوحدات النسبية والطباعة ومتغيرات CSS المخصصة.',
    },
  },
  {
    id: 'css-ch-03',
    languageId: 'css',
    number: '03',
    title: { en: 'Flexbox Layouts', ar: 'تخطيطات Flexbox المرنة' },
    description: {
      en: 'Align navigation bars, toolbars, and equal-height cards cleanly along flex axes.',
      ar: 'محاذاة أشرطة التنقل والأدوات والبطاقات بمرونة على المحاور الرئيسية والفرعية.',
    },
  },
  {
    id: 'css-ch-04',
    languageId: 'css',
    number: '04',
    title: { en: 'CSS Grid Systems', ar: 'أنظمة شبكات CSS Grid' },
    description: {
      en: 'Architect two-dimensional page grids with fr tracks, minmax(), and explicit row/column spans.',
      ar: 'تصميم شبكات ثنائية الأبعاد باستخدام وحدات fr ودالة minmax() وامتداد الأعمدة والصفوف.',
    },
  },
  {
    id: 'css-ch-05',
    languageId: 'css',
    number: '05',
    title: { en: 'Positioning, Responsive & Motion', ar: 'التموضع والتجاوب والحركة' },
    description: {
      en: 'Control sticky headers, overlays, @media breakpoints, transitions, and smooth CSS keyframes.',
      ar: 'إدارة العناصر المثبتة وطبقات z-index واستعلامات @media والانتقالات الحركية.',
    },
  },
];

const parseHtml = (html: string) => new DOMParser().parseFromString(html || '', 'text/html');

export const cssLessons: Lesson[] = [
  // ================= CHAPTER 01 =================
  {
    id: 'css-01-01',
    languageId: 'css',
    chapterId: 'css-ch-01',
    order: 1,
    durationMinutes: 14,
    tags: ['element', '.class', '#id'],
    tagSpecs: [
      {
        tag: '.class Selector',
        syntax: `.card {\n  border: 1px solid #111111;\n  padding: 16px;\n}`,
        attributes: { en: 'Reusable class name shared across any number of HTML elements', ar: 'اسم فئة قابل لإعادة الاستخدام على أي عدد من عناصر HTML' },
        description: {
          en: 'Targets every HTML element carrying class="card" with reusable styling rules.',
          ar: 'يستهدف جميع عناصر HTML التي تحمل السمة class="card" لتطبيق تنسيق موحد.',
        },
      },
      {
        tag: '#id Selector',
        syntax: `#hero-title {\n  font-size: 28px;\n  letter-spacing: -0.02em;\n}`,
        attributes: { en: 'Unique page identifier matching id="hero-title"', ar: 'معرّف فريد في الصفحة يطابق id="hero-title"' },
        description: {
          en: 'Targets a single unique element on the page using high specificity.',
          ar: 'يستهدف عنصراً واحداً فريداً في الصفحة بأولوية عالية.',
        },
      },
    ],
    title: { en: 'Type, Class & ID Selectors', ar: 'محددات العنصر والفئة والمعرّف' },
    summary: {
      en: 'Connect CSS rules to HTML tags using element names, reusable .class names, and unique #id selectors.',
      ar: 'اربط قواعد CSS بعناصر HTML عبر أسماء الوسوم أو الفئات المتكررة .class أو المعرفات الفريدة #id.',
    },
    sections: [
      {
        heading: { en: 'Targeting Elements Cleanly', ar: 'استهداف العناصر بدقة' },
        body: {
          en: 'Element selectors style broad defaults, .class selectors power reusable components, and #id selectors target unique landmarks.',
          ar: 'تضبط محددات العناصر الشكل العام، وتبني .class المكونات القابلة للتكرار، بينما يخص #id عنصراً فريداً.',
        },
        code: `h1 {\n  margin: 0 0 8px;\n}\n.badge {\n  display: inline-block;\n  border: 1px solid #111111;\n  padding: 4px 10px;\n  font-size: 12px;\n}\n#featured {\n  background: #f5f5f5;\n  padding: 16px;\n}`,
        codeLanguage: 'css',
      },
    ],
    challenge: {
      en: 'Style .badge and #featured in CSS, then build matching HTML + CSS profile card structure.',
      ar: 'نسّق الفئة .badge والمعرف #featured في CSS ثم اربطهما بعناصر HTML في تمرين الدمج.',
    },
    starterCode: {
      html: `<article id="featured">\n  <span class="badge">CSS Track</span>\n  <h1>Selector Fundamentals</h1>\n</article>`,
      css: `#featured {\n  border: 1px solid #111111;\n  padding: 16px;\n}\n.badge {\n  display: inline-block;\n  background: #111111;\n  color: #ffffff;\n  padding: 2px 8px;\n  font-size: 11px;\n}`,
      js: '',
    },
    exercises: [
      {
        id: 'css-01-01-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Pure CSS Selectors', ar: 'المهمة 01 · محددات CSS فقط' },
        prompt: {
          en: 'Write CSS rules only (HTML is pre-loaded): style #featured with padding and border, and give .badge a dark background (#111) with white text.',
          ar: 'اكتب كود CSS فقط (كود HTML جاهز مسبقاً): أضف لـ #featured حشوة padding وحدود border، واجعل .badge بخلفية داكنة ونص أبيض.',
        },
        language: 'css',
        defaultTab: 'css',
        starter: {
          html: `<section id="featured">\n  <span class="badge">CSS3</span>\n  <h2>Selectors Ready</h2>\n</section>`,
          css: `/* Style #featured and .badge below */\n`,
          js: '',
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            {
              label: msg('Defines #featured selector with padding or border', 'يعرّف محدد #featured مع padding أو border'),
              ok: /#featured\s*\{[^}]*(padding|border)\s*:/is.test(css),
            },
            {
              label: msg('Defines .badge selector with background and color', 'يعرّف محدد .badge مع background و color'),
              ok: /\.badge\s*\{[^}]*(background|background-color)\s*:[^}]*color\s*:/is.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'css-01-01-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Integrate CSS + HTML5 Markup', ar: 'المهمة 02 · دمج CSS مع HTML5' },
        prompt: {
          en: 'Build both HTML and CSS: create an <article class="card"> containing a <h2 id="title"> and a <span class="tag">, then style .card and #title in CSS.',
          ar: 'اكتب كود HTML و CSS معاً: أنشئ <article class="card"> بداخله <h2 id="title"> و <span class="tag"> ثم نسّقهما في CSS.',
        },
        language: 'css',
        defaultTab: 'html',
        starter: {
          html: `<article class="card">\n  <!-- Add #title heading and .tag span -->\n</article>`,
          css: `/* Style .card and #title */\n`,
          js: '',
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            {
              label: msg('HTML has article.card with #title and .tag', 'يحتوي HTML على article.card وبداخله #title و .tag'),
              ok: Boolean(doc.querySelector('article.card #title') && doc.querySelector('article.card .tag')),
            },
            {
              label: msg('CSS styles both .card and #title', 'تنسّق CSS كلاً من .card و #title'),
              ok: /\.card\s*\{[^}]+\}/s.test(css) && /#title\s*\{[^}]+\}/s.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'css-01-01-q1',
        question: {
          en: 'Which selector syntax should you choose for styling a reusable button component across multiple pages?',
          ar: 'أي محدد هو الأنسب لتنسيق زر متكرر في عدة صفحات؟',
        },
        options: [
          { en: 'A class selector (.btn)', ar: 'محدد الفئة (.btn)' },
          { en: 'An ID selector (#btn)', ar: 'محدد المعرف (#btn)' },
          { en: 'The universal selector (*)', ar: 'المحدد العام (*)' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Classes can appear on unlimited elements and keep CSS modular.',
          ar: 'يمكن تكرار الفئة class على أي عدد من العناصر مما يجعل التنسيق قابلاً لإعادة الاستخدام.',
        },
      },
    ],
  },

  {
    id: 'css-01-02',
    languageId: 'css',
    chapterId: 'css-ch-01',
    order: 2,
    durationMinutes: 14,
    tags: ['> combinator', ':hover', ':focus-visible'],
    tagSpecs: [
      {
        tag: 'Child & Descendant Combinators',
        syntax: `.menu > li {\n  border-bottom: 1px solid #e7e7e7;\n}`,
        attributes: { en: '> selects direct children; space selects any nested descendant', ar: '> يستهدف الأبناء المباشرين، والمسافة تستهدف كل الأحفاد' },
        description: {
          en: 'Scopes rules strictly to parent-child DOM relationships without leaking into nested submenus.',
          ar: 'يقصر القاعدة على العلاقة المباشرة بين الأب والابن دون تسرب للقوائم الفرعية.',
        },
      },
      {
        tag: ':hover & :focus-visible',
        syntax: `.btn:hover,\n.btn:focus-visible {\n  background: #2b2b2b;\n}`,
        attributes: { en: 'Interactive pseudo-classes for mouse hover and keyboard focus', ar: 'فئات زائفة للتفاعل بالماوس وتركيز لوحة المفاتيح' },
        description: {
          en: 'Gives immediate interactive feedback to both pointer and keyboard users.',
          ar: 'تمنح استجابة فورية للمستخدمين سواء بالفأرة أو بلوحة المفاتيح.',
        },
      },
    ],
    title: { en: 'Combinators & Pseudo-Classes', ar: 'المحددات المركبة والفئات الزائفة' },
    summary: {
      en: 'Target direct children with > combinators and style interactive :hover and :focus-visible states.',
      ar: 'استهدف الأبناء المباشرين عبر > وأضف حالات التفاعل باستخدام :hover و :focus-visible.',
    },
    sections: [
      {
        heading: { en: 'Interactive Navigation Rules', ar: 'قواعد تنسيق القوائم التفاعلية' },
        body: {
          en: 'Combine structural combinators with interactive states so navigation links highlight clearly on hover or keyboard tab.',
          ar: 'ادمج روابط التدرج البنيوي مع الفئات الزائفة لإبراز الروابط عند المرور أو التنقل بلوحة المفاتيح.',
        },
        code: `.nav > a {\n  color: #111111;\n  padding: 6px 10px;\n  text-decoration: none;\n}\n.nav > a:hover {\n  background: #111111;\n  color: #ffffff;\n}`,
        codeLanguage: 'css',
      },
    ],
    challenge: {
      en: 'Use child combinator > and :hover pseudo-class on interactive navigation links.',
      ar: 'استخدم محدد الابن المباشر > والحالة :hover لتنسيق روابط تنقل تفاعلية.',
    },
    starterCode: {
      html: `<nav class="nav">\n  <a href="#home">Home</a>\n  <a href="#docs">Docs</a>\n</nav>`,
      css: `.nav > a {\n  display: inline-block;\n  padding: 6px 12px;\n  border: 1px solid #111111;\n  text-decoration: none;\n}\n.nav > a:hover {\n  background: #111111;\n  color: #ffffff;\n}`,
      js: '',
    },
    exercises: [
      {
        id: 'css-01-02-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Combinators & Hover States', ar: 'المهمة 01 · الروابط التفاعلية في CSS' },
        prompt: {
          en: 'Write CSS targeting direct children .nav > a and add a .nav > a:hover state changing background and color.',
          ar: 'اكتب قاعدة CSS تستهدف .nav > a ثم أضف حالة .nav > a:hover لتغيير الخلفية واللون.',
        },
        language: 'css',
        defaultTab: 'css',
        starter: {
          html: `<nav class="nav">\n  <a href="#overview">Overview</a>\n  <a href="#lessons">Lessons</a>\n</nav>`,
          css: `/* Add .nav > a and .nav > a:hover */\n`,
          js: '',
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            {
              label: msg('Uses child combinator .nav > a', 'يستخدم محدد الابن المباشر .nav > a'),
              ok: /\.nav\s*>\s*a\s*\{[^}]+\}/s.test(css),
            },
            {
              label: msg('Defines :hover rule changing color or background', 'يعرّف قاعدة :hover تغيّر اللون أو الخلفية'),
              ok: /a:hover\s*\{[^}]*(background|color)\s*:/is.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'css-01-02-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Interactive List Menu (HTML + CSS)', ar: 'المهمة 02 · قائمة تفاعلية (HTML + CSS)' },
        prompt: {
          en: 'Create a <ul class="menu"> with at least 2 <li> items in HTML, then style .menu > li and .menu > li:first-child in CSS.',
          ar: 'أنشئ قائمة <ul class="menu"> بعنصري <li> على الأقل في HTML ثم نسّق .menu > li و .menu > li:first-child في CSS.',
        },
        language: 'css',
        defaultTab: 'html',
        starter: {
          html: `<ul class="menu">\n  <li>Dashboard</li>\n  <!-- Add second item -->\n</ul>`,
          css: `/* Style .menu > li and :first-child */\n`,
          js: '',
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            {
              label: msg('HTML has ul.menu with >= 2 li items', 'يحتوي HTML على ul.menu وبها عنصرا li على الأقل'),
              ok: doc.querySelectorAll('ul.menu > li').length >= 2,
            },
            {
              label: msg('CSS targets .menu > li and :first-child', 'تستهدف CSS كلاً من .menu > li و :first-child'),
              ok: /\.menu\s*>\s*li\s*\{/s.test(css) && /:first-child/s.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'css-01-02-q1',
        question: { en: 'What does the selector `.card > p` match?', ar: 'ما الذي يطابقه المحدد `.card > p`؟' },
        options: [
          { en: 'Only <p> elements that are direct children of .card', ar: 'فقرات <p> التي تكون أبناء مباشرين فقط لعنصر .card' },
          { en: 'Every <p> anywhere in the document', ar: 'جميع فقرات <p> في الصفحة' },
          { en: 'The element immediately after .card', ar: 'العنصر الذي يلي .card فقط' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'The > combinator restricts matching strictly to direct children.',
          ar: 'يقصر الرمز > المطابقة على الأبناء المباشرين من المستوى الأول فقط.',
        },
      },
    ],
  },

  {
    id: 'css-01-03',
    languageId: 'css',
    chapterId: 'css-ch-01',
    order: 3,
    durationMinutes: 14,
    tags: ['specificity', 'cascade', '!important'],
    tagSpecs: [
      {
        tag: 'Specificity Weights (ID > Class > Element)',
        syntax: `p { color: #777777; }       /* (0,0,1) */\n.lead { color: #333333; } /* (0,1,0) */\n#hero { color: #111111; } /* (1,0,0) */`,
        attributes: { en: 'Calculated as (IDs, Classes/Attrs/Pseudo-classes, Elements)', ar: 'تُحسب بالأوزان (المعرفات، الفئات/السمات، العناصر)' },
        description: {
          en: 'When two rules target the same element, the higher specificity score wins regardless of source order.',
          ar: 'عندما تتنافس قاعدتان على نفس العنصر، تفوز القاعدة ذات الوزن الأعلى بغض النظر عن الترتيب.',
        },
      },
      {
        tag: 'Cascade Source Order',
        syntax: `.alert { border-color: #cccccc; }\n.alert.primary { border-color: #111111; }`,
        attributes: { en: 'Last equal-specificity rule overrides earlier ones', ar: 'القاعدة الأخيرة عند تساوي الوزن تغلب ما قبلها' },
        description: {
          en: 'Equal-weight selectors resolve by source order, letting modifier classes override base styles cleanly.',
          ar: 'عند تساوي الأولوية تفوز القاعدة المكتوبة لاحقاً، مما يسهل بناء أصناف التعديل.',
        },
      },
    ],
    title: { en: 'Cascade & Specificity Rules', ar: 'قواعد التعاقب والأولوية (Specificity)' },
    summary: {
      en: 'Predict exactly which CSS rule wins when multiple selectors target the same HTML element.',
      ar: 'توقّع بدقة أي قاعدة CSS تُطبّق عند تعارض عدة محددات على العنصر نفسه.',
    },
    sections: [
      {
        heading: { en: 'Specificity Hierarchy', ar: 'هرم الأولويات' },
        body: {
          en: 'Inline styles beat IDs, IDs beat classes, and classes beat element selectors. Prefer clean class modifiers over !important.',
          ar: 'يتفوق المعرف #id على الفئة .class، وتتفوق الفئة على اسم الوسم. اعتمد على فئات التعديل بدلاً من !important.',
        },
        code: `.note { color: #777777; border: 1px solid #d4d4d4; padding: 12px; }\n.note.is-active { color: #111111; border-color: #111111; font-weight: 600; }`,
        codeLanguage: 'css',
      },
    ],
    challenge: {
      en: 'Override a base .note rule cleanly using higher specificity (.note.is-active) without !important.',
      ar: 'تجاوز قاعدة .note الأساسية باستخدام محدد أعلى أولوية (.note.is-active) دون !important.',
    },
    starterCode: {
      html: `<p class="note">Standard notice</p>\n<p class="note is-active">Highlighted notice</p>`,
      css: `.note { color: #777777; padding: 10px; border: 1px solid #d4d4d4; }\n.note.is-active { color: #111111; border-color: #111111; }`,
      js: '',
    },
    exercises: [
      {
        id: 'css-01-03-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Clean Specificity Override', ar: 'المهمة 01 · تجاوز الأولوية بنظافة' },
        prompt: {
          en: 'Define a base .note rule and override its color/border in .note.is-active without using !important.',
          ar: 'عرّف قاعدة .note الأساسية ثم غيّر لونها وحدودها داخل .note.is-active دون استخدام !important.',
        },
        language: 'css',
        defaultTab: 'css',
        starter: {
          html: `<div class="note">Default state</div>\n<div class="note is-active">Active state</div>`,
          css: `.note {\n  color: #777777;\n  border: 1px solid #d4d4d4;\n  padding: 10px;\n}\n/* Override with .note.is-active below */\n`,
          js: '',
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            {
              label: msg('Defines .note.is-active higher-specificity selector', 'يعرّف محدد .note.is-active الأعلى أولوية'),
              ok: /\.note\.is-active\s*\{[^}]*(color|border|background)\s*:/is.test(css),
            },
            {
              label: msg('Avoids !important hack', 'يتجنب استخدام !important'),
              ok: !/!important/i.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'css-01-03-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Status Cards (HTML + Specificity)', ar: 'المهمة 02 · بطاقات الحالة (HTML + الأولوية)' },
        prompt: {
          en: 'Write HTML with two <section class="panel"> blocks (give the second one an extra class "featured"), and style .panel vs .panel.featured in CSS.',
          ar: 'أنشئ عنصري <section class="panel"> في HTML مع إضافة فئة featured للثاني، ثم نسّق .panel و .panel.featured في CSS.',
        },
        language: 'css',
        defaultTab: 'html',
        starter: {
          html: `<section class="panel">Regular panel</section>\n<!-- Add featured panel -->`,
          css: `.panel { padding: 12px; border: 1px solid #d4d4d4; }\n/* Override .panel.featured */\n`,
          js: '',
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            {
              label: msg('HTML includes .panel and .panel.featured', 'يحتوي HTML على .panel و .panel.featured'),
              ok: Boolean(doc.querySelector('section.panel') && doc.querySelector('section.panel.featured')),
            },
            {
              label: msg('CSS overrides .panel with .panel.featured', 'تتجاوز CSS قاعدة .panel عبر .panel.featured'),
              ok: /\.panel\.featured\s*\{[^}]+\}/s.test(css) && !/!important/i.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'css-01-03-q1',
        question: { en: 'Which selector carries the highest specificity weight?', ar: 'أي محدد يمتلك أعلى وزن أولوية؟' },
        options: [
          { en: '#main-header', ar: '#main-header' },
          { en: '.header.active', ar: '.header.active' },
          { en: 'header nav a', ar: 'header nav a' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'An ID selector scores (1,0,0), which outranks any number of class or element selectors.',
          ar: 'المعرف #id يأخذ وزناً في خانة المئات (1,0,0) ويتفوق على أي عدد من الفئات أو الوسوم.',
        },
      },
    ],
  },

  // ================= CHAPTER 02 =================
  {
    id: 'css-02-01',
    languageId: 'css',
    chapterId: 'css-ch-02',
    order: 1,
    durationMinutes: 15,
    tags: ['box-sizing', 'padding', 'border', 'margin'],
    tagSpecs: [
      {
        tag: 'box-sizing: border-box',
        syntax: `*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}`,
        attributes: { en: 'content-box (default) | border-box (recommended)', ar: 'content-box (افتراضي) | border-box (موصى به)' },
        description: {
          en: 'Includes padding and border inside declared width and height instead of adding them outward.',
          ar: 'يضم الحشوة والحدود داخل العرض والارتفاع المحددين بدلاً من إضافتهما للخارج.',
        },
      },
      {
        tag: 'padding / border / margin',
        syntax: `.card {\n  padding: 20px;\n  border: 1px solid #111111;\n  margin-bottom: 16px;\n}`,
        attributes: { en: 'Inner cushion -> frame border -> outer clearance', ar: 'حشوة داخلية -> إطار الحدود -> هامش خارجي' },
        description: {
          en: 'Controls inner breathing room and outer distance separating boxes.',
          ar: 'يتحكم بالمساحة الداخلية للمحتوى والمسافة الخارجية بين الصناديق.',
        },
      },
    ],
    title: { en: 'The CSS Box Model & box-sizing', ar: 'نموذج الصندوق و box-sizing' },
    summary: {
      en: 'Control content width, padding, border, and margin layers accurately using box-sizing: border-box.',
      ar: 'اضبط أبعاد المحتوى والحشوة والحدود والهوامش بدقة باستخدام box-sizing: border-box.',
    },
    sections: [
      {
        heading: { en: 'Predictable Element Sizing', ar: 'حساب مقاسات متوقع' },
        body: {
          en: 'Applying box-sizing: border-box guarantees a 320px card stays 320px wide even after adding padding and borders.',
          ar: 'تضمن خاصية box-sizing: border-box بقاء عرض البطاقة ثابتاً كما حددته حتى مع زيادة الحشوة والحدود.',
        },
        code: `* { box-sizing: border-box; }\n.box {\n  width: 280px;\n  padding: 20px;\n  border: 2px solid #111111;\n  margin: 12px 0;\n}`,
        codeLanguage: 'css',
      },
    ],
    challenge: {
      en: 'Set box-sizing: border-box and apply padding, border, and margin on .box.',
      ar: 'طبّق box-sizing: border-box مع padding و border و margin على عنصر .box.',
    },
    starterCode: {
      html: `<div class="box">Box Model Card</div>`,
      css: `* { box-sizing: border-box; }\n.box {\n  width: 260px;\n  padding: 20px;\n  border: 1px solid #111111;\n  margin: 16px;\n}`,
      js: '',
    },
    exercises: [
      {
        id: 'css-02-01-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Box Layers in CSS', ar: 'المهمة 01 · طبقات الصندوق في CSS' },
        prompt: {
          en: 'Configure * { box-sizing: border-box; } and give .card explicit width, padding, border, and margin.',
          ar: 'اضبط * { box-sizing: border-box; } وأضف لـ .card خصائص width و padding و border و margin.',
        },
        language: 'css',
        defaultTab: 'css',
        starter: {
          html: `<div class="card">Box Content</div>`,
          css: `/* Add box-sizing and .card box model properties */\n`,
          js: '',
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            {
              label: msg('Sets box-sizing: border-box', 'يضبط box-sizing: border-box'),
              ok: /box-sizing\s*:\s*border-box/i.test(css),
            },
            {
              label: msg('.card declares padding, border, and margin', 'يحدد .card خصائص padding و border و margin'),
              ok: /\.card\s*\{[^}]*padding\s*:[^}]*border\s*:[^}]*margin\s*:/is.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'css-02-01-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Semantic Article + Box Model', ar: 'المهمة 02 · مقال دلالي + نموذج الصندوق' },
        prompt: {
          en: 'Write an <article class="summary"> with <h2> and <p> in HTML, then apply border-box, padding, border, and margin in CSS.',
          ar: 'اكتب <article class="summary"> وبداخله <h2> و <p> في HTML ثم طبّق نموذج الصندوق في CSS.',
        },
        language: 'css',
        defaultTab: 'html',
        starter: {
          html: `<!-- Create article.summary with h2 and p -->\n`,
          css: `/* Style article.summary box model */\n`,
          js: '',
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            {
              label: msg('HTML has article.summary with h2 and p', 'يحتوي HTML على article.summary وبداخله h2 و p'),
              ok: Boolean(doc.querySelector('article.summary h2') && doc.querySelector('article.summary p')),
            },
            {
              label: msg('CSS sets padding and border on .summary', 'يضبط CSS الحشوة والحدود على .summary'),
              ok: /padding\s*:/i.test(css) && /border\s*:/i.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'css-02-01-q1',
        question: { en: 'Which property adds space INSIDE an element between content and border?', ar: 'أي خاصية تضيف مساحة داخل العنصر بين المحتوى والحدود؟' },
        options: [
          { en: 'padding', ar: 'padding' },
          { en: 'margin', ar: 'margin' },
          { en: 'outline', ar: 'outline' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Padding adds internal space; margin adds external space outside the border.',
          ar: 'الحشوة padding تضيف فراغاً داخلياً، بينما الهامش margin يفصل العنصر خارجياً.',
        },
      },
    ],
  },

  {
    id: 'css-02-02',
    languageId: 'css',
    chapterId: 'css-ch-02',
    order: 2,
    durationMinutes: 14,
    tags: ['rem', 'em', '%', 'vw / vh'],
    tagSpecs: [
      {
        tag: 'rem & em Relative Units',
        syntax: `html { font-size: 16px; }\nh1 { font-size: 2rem; }\n.tag { padding: 0.25em 0.75em; }`,
        attributes: { en: 'rem scales from root <html>; em scales from local font-size', ar: 'rem يتبع جذر <html>؛ و em يتبع حجم خط العنصر نفسه' },
        description: {
          en: 'Respects user browser font zoom preferences far better than rigid px values.',
          ar: 'يحترم إعدادات تكبير الخط لدى المستخدمين بشكل أفضل من البكسل الثابت.',
        },
      },
      {
        tag: '% & vw/vh Viewport Units',
        syntax: `.container {\n  width: 90%;\n  max-width: 720px;\n  min-height: 40vh;\n}`,
        attributes: { en: '% relative to parent; vw/vh relative to viewport screen', ar: '% نسبة للأب؛ و vw/vh نسبة لمقاس الشاشة' },
        description: {
          en: 'Builds fluid containers that adapt smoothly across mobile and desktop screens.',
          ar: 'ينشئ حاويات مرنة تتكيّف بسلاسة مع الهواتف والشاشات الكبيرة.',
        },
      },
    ],
    title: { en: 'Responsive CSS Units (rem, em, %, vh)', ar: 'وحدات القياس المتجاوبة' },
    summary: {
      en: 'Replace brittle pixel dimensions with scalable rem typography and fluid percentage/viewport containers.',
      ar: 'استبدل القياسات الثابتة بالوحدات النسبية مثل rem و % و vh لواجهات متجاوبة.',
    },
    sections: [
      {
        heading: { en: 'Fluid Sizing Without Overflow', ar: 'أحجام مرنة بلا قص أو تمدد زائد' },
        body: {
          en: 'Pairing width: 100% with max-width in rem or px keeps text lines readable while preventing horizontal scrollbars.',
          ar: 'الجمع بين width: 100% و max-width يحفظ راحة القراءة ويمنع ظهور شريط التمرير الأفقي.',
        },
        code: `.hero-panel {\n  width: 90%;\n  max-width: 42rem;\n  padding: 1.5rem;\n  border: 1px solid #111111;\n}`,
        codeLanguage: 'css',
      },
    ],
    challenge: {
      en: 'Size typography with rem and constrain a responsive panel with width % and max-width.',
      ar: 'اضبط أحجام النصوص بوحدة rem وحدد عرض الحاوية بوحدة % مع max-width.',
    },
    starterCode: {
      html: `<section class="panel">\n  <h1>Fluid Layout</h1>\n  <p>Scaled with rem and percentage constraints.</p>\n</section>`,
      css: `.panel { width: 92%; max-width: 36rem; padding: 1.5rem; border: 1px solid #111111; }\nh1 { font-size: 1.75rem; }`,
      js: '',
    },
    exercises: [
      {
        id: 'css-02-02-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Relative Unit Refactor', ar: 'المهمة 01 · التحويل للوحدات النسبية' },
        prompt: {
          en: 'Write CSS for .panel using width in %, max-width, and padding/font-size in rem.',
          ar: 'اكتب تنسيق .panel باستخدام النسبة المئوية % للعرض مع max-width ووحدة rem للـ padding وحجم الخط.',
        },
        language: 'css',
        defaultTab: 'css',
        starter: {
          html: `<div class="panel"><h2>Adaptive Container</h2><p>Responsive unit sizing.</p></div>`,
          css: `/* Use %, max-width, and rem */\n`,
          js: '',
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            {
              label: msg('Uses percentage % width with max-width', 'يستخدم النسبة المئوية % للعرض مع max-width'),
              ok: /width\s*:\s*\d+%/i.test(css) && /max-width\s*:/i.test(css),
            },
            {
              label: msg('Uses rem unit for spacing or font-size', 'يستخدم وحدة rem للمسافات أو حجم الخط'),
              ok: /\d+(\.\d+)?rem/i.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'css-02-02-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Viewport Hero Banner (HTML + CSS)', ar: 'المهمة 02 · قسم رئيسي مرن (HTML + CSS)' },
        prompt: {
          en: 'Create a <main class="banner"> with <h1> and <p> in HTML, then apply min-height in vh and rem typography in CSS.',
          ar: 'أنشئ <main class="banner"> وبداخله <h1> و <p> في HTML، ثم استخدم min-height بوحدة vh والخط بوحدة rem في CSS.',
        },
        language: 'css',
        defaultTab: 'html',
        starter: {
          html: `<main class="banner">\n  <!-- Add h1 and p -->\n</main>`,
          css: `/* Use vh and rem */\n`,
          js: '',
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            {
              label: msg('HTML includes main.banner with h1 and p', 'يحتوي HTML على main.banner وبداخله h1 و p'),
              ok: Boolean(doc.querySelector('main.banner h1') && doc.querySelector('main.banner p')),
            },
            {
              label: msg('CSS uses vh height and rem sizing', 'يستخدم CSS وحدتي vh و rem'),
              ok: /\d+vh/i.test(css) && /\d+(\.\d+)?rem/i.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'css-02-02-q1',
        question: { en: 'What does 1rem reference by default in browsers?', ar: 'إلى ماذا تشير وحدة 1rem افتراضياً؟' },
        options: [
          { en: 'The font-size of the root <html> element', ar: 'حجم خط العنصر الجذري <html>' },
          { en: 'The width of the current div', ar: 'عرض العنصر الحالي' },
          { en: '100 pixels', ar: '100 بكسل' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'rem stands for root em and always scales relative to the root <html> font size.',
          ar: 'تشير rem دائماً إلى حجم الخط المعرّف في العنصر الجذري <html>.',
        },
      },
    ],
  },

  {
    id: 'css-02-03',
    languageId: 'css',
    chapterId: 'css-ch-02',
    order: 3,
    durationMinutes: 14,
    tags: ['font-family', 'line-height', 'font-weight'],
    tagSpecs: [
      {
        tag: 'Typographic Rhythm',
        syntax: `body {\n  font-family: system-ui, sans-serif;\n  line-height: 1.65;\n  letter-spacing: -0.01em;\n}`,
        attributes: { en: 'line-height 1.5–1.75 for body prose; tighter 1.2 for headings', ar: 'تباعد أسطر 1.5–1.75 للنصوص و 1.2 للعناوين' },
        description: {
          en: 'Makes paragraphs scannable and comfortable to read across screens.',
          ar: 'يجعل قراءة الفقرات مريحة وسهلة التصفح على جميع الشاشات.',
        },
      },
      {
        tag: 'Font Weight & Measure',
        syntax: `.prose {\n  max-width: 65ch;\n  font-weight: 400;\n}`,
        attributes: { en: 'ch unit limits line width to ~65 readable characters', ar: 'وحدة ch تضبط طول السطر لحوالي 65 حرفاً لقراءة مثالية' },
        description: {
          en: 'Prevents overly wide text lines that tire the reader’s eyes.',
          ar: 'يمنع امتداد الأسطر بشكل مفرط يرهق العين أثناء القراءة.',
        },
      },
    ],
    title: { en: 'Typography, Line Height & Readability', ar: 'الخطوط وتباعد الأسطر وسهولة القراءة' },
    summary: {
      en: 'Structure readable interfaces with font stacks, line-height rhythm, font weights, and character measure.',
      ar: 'أنشئ واجهات مقروءة عبر سلاسل الخطوط وتباعد الأسطر وأوزان الخطوط وطول السطر.',
    },
    sections: [
      {
        heading: { en: 'Setting Clean Editorial Type', ar: 'ضبط الطباعة الواضحة' },
        body: {
          en: 'Use system-ui sans-serif stacks, 1.6 line-height on paragraphs, and max-width: 60ch for clean editorial balance.',
          ar: 'اعتمد على الخطوط النظامية مع تباعد أسطر 1.6 وعرض أقصى 60ch لتوازن بصري مريح.',
        },
        code: `.article-title {\n  font-size: 1.75rem;\n  font-weight: 700;\n  line-height: 1.2;\n}\n.article-copy {\n  max-width: 60ch;\n  line-height: 1.7;\n}`,
        codeLanguage: 'css',
      },
    ],
    challenge: {
      en: 'Style a heading and paragraph with font-weight, line-height, and max-width: 60ch.',
      ar: 'نسّق عنواناً وفقرة باستخدام font-weight و line-height و max-width: 60ch.',
    },
    starterCode: {
      html: `<article>\n  <h1 class="article-title">Readable Web Copy</h1>\n  <p class="article-copy">Clear typographic rhythm guides readers effortlessly from heading to takeaway.</p>\n</article>`,
      css: `.article-title { font-weight: 700; line-height: 1.25; }\n.article-copy { line-height: 1.7; max-width: 60ch; }`,
      js: '',
    },
    exercises: [
      {
        id: 'css-02-03-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Typography Hierarchy', ar: 'المهمة 01 · تدرج الطباعة في CSS' },
        prompt: {
          en: 'Style .article-title with font-weight and line-height, and set .article-copy with line-height >= 1.5 and max-width in ch.',
          ar: 'نسّق .article-title بـ font-weight و line-height، واجعل .article-copy بتباعد أسطر >= 1.5 وعرض أقصى بوحدة ch.',
        },
        language: 'css',
        defaultTab: 'css',
        starter: {
          html: `<h1 class="article-title">Design Systems</h1>\n<p class="article-copy">Typography carries 90% of interface clarity before colors or icons appear.</p>`,
          css: `/* Set .article-title and .article-copy styles */\n`,
          js: '',
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            {
              label: msg('Sets font-weight on heading', 'يضبط font-weight للعنوان'),
              ok: /font-weight\s*:/i.test(css),
            },
            {
              label: msg('Sets line-height and ch max-width on copy', 'يضبط line-height و max-width بوحدة ch'),
              ok: /line-height\s*:/i.test(css) && /max-width\s*:\s*\d+ch/i.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'css-02-03-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Editorial Blockquote (HTML + CSS)', ar: 'المهمة 02 · اقتباس مقالي (HTML + CSS)' },
        prompt: {
          en: 'Build a <blockquote> with <cite> in HTML, then style typography (font-family, line-height, border-left) in CSS.',
          ar: 'أنشئ <blockquote> مع <cite> في HTML ثم نسّق خطه وتباعد أسطره وحدوده الجانبية في CSS.',
        },
        language: 'css',
        defaultTab: 'html',
        starter: {
          html: `<blockquote>\n  <!-- Add quote text and cite -->\n</blockquote>`,
          css: `blockquote {\n  /* Style font, line-height, and border */\n}\n`,
          js: '',
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            {
              label: msg('HTML has blockquote containing cite', 'يحتوي HTML على blockquote وبداخله cite'),
              ok: Boolean(doc.querySelector('blockquote') && doc.querySelector('blockquote cite')),
            },
            {
              label: msg('CSS sets line-height and font rule', 'يضبط CSS خاصيتي line-height و font'),
              ok: /line-height\s*:/i.test(css) && /font-/i.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'css-02-03-q1',
        question: { en: 'Which unit limits paragraph width directly by character count?', ar: 'أي وحدة تحدد عرض الفقرة استناداً إلى عدد الأحرف تقريباً؟' },
        options: [
          { en: 'ch', ar: 'ch' },
          { en: 'deg', ar: 'deg' },
          { en: 'ms', ar: 'ms' },
        ],
        correctIndex: 0,
        explanation: {
          en: '1ch matches the width of the "0" glyph, making 60ch–70ch ideal for readable text blocks.',
          ar: 'وحدة ch تساوي عرض حرف الصفر في الخط الحالي مما يجعل 60ch–70ch مثالياً للقراءة.',
        },
      },
    ],
  },

  {
    id: 'css-02-04',
    languageId: 'css',
    chapterId: 'css-ch-02',
    order: 4,
    durationMinutes: 14,
    tags: [':root', '--var', 'var()'],
    tagSpecs: [
      {
        tag: ':root Custom Properties',
        syntax: `:root {\n  --surface: #ffffff;\n  --ink: #111111;\n  --border: #e7e7e7;\n}`,
        attributes: { en: 'Global CSS variables declared at the document root', ar: 'متغيرات CSS عامة معرّفة على جذر المستند' },
        description: {
          en: 'Centralizes color palettes, spacing tokens, and typography scales in one single source of truth.',
          ar: 'توحّد ألوان المشروع والمسافات في مكان واحد سهل التعديل.',
        },
      },
      {
        tag: 'var(--token, fallback)',
        syntax: `.card {\n  background: var(--surface, #ffffff);\n  color: var(--ink, #111111);\n  border: 1px solid var(--border);\n}`,
        attributes: { en: 'Optional second argument provides a safe fallback value', ar: 'القيمة الثانية اختيارية كبديل احتياطي آمن' },
        description: {
          en: 'Reads dynamic CSS variable values at runtime—ideal for light/dark themes.',
          ar: 'تقرأ قيمة المتغير ديناميكياً وقت التشغيل مما يسهّل تطبيق المظهر الفاتح والداكن.',
        },
      },
    ],
    title: { en: 'Colors & CSS Custom Variables', ar: 'الألوان ومتغيرات CSS المخصصة' },
    summary: {
      en: 'Create theme-ready stylesheets using :root tokens and var() references with fallback values.',
      ar: 'أنشئ أنماطاً منظمة وقابلة للتخصيص باستخدام متغيرات :root ودالة var().',
    },
    sections: [
      {
        heading: { en: 'Design Tokens in CSS', ar: 'رموز التصميم داخل CSS' },
        body: {
          en: 'Define semantic tokens inside :root once, then reference them across cards, buttons, and borders.',
          ar: 'عرّف المتغيرات في :root مرة واحدة واستخدمها عبر البطاقات والأزرار والحدود.',
        },
        code: `:root {\n  --bg-card: #f5f5f5;\n  --text-main: #111111;\n}\n.token-card {\n  background: var(--bg-card);\n  color: var(--text-main);\n  padding: 16px;\n}`,
        codeLanguage: 'css',
      },
    ],
    challenge: {
      en: 'Declare color tokens in :root and apply them with var() to components.',
      ar: 'عرّف متغيرات الألوان في :root وطبقها عبر var() على العناصر.',
    },
    starterCode: {
      html: `<div class="token-card"><h2>Theme Token Card</h2><p>Powered by CSS variables.</p></div>`,
      css: `:root {\n  --bg-card: #f5f5f5;\n  --text-main: #111111;\n}\n.token-card {\n  background: var(--bg-card);\n  color: var(--text-main);\n  border: 1px solid var(--text-main);\n  padding: 16px;\n}`,
      js: '',
    },
    exercises: [
      {
        id: 'css-02-04-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Theme Tokens with var()', ar: 'المهمة 01 · متغيرات الألوان في CSS' },
        prompt: {
          en: 'Define at least two CSS custom properties inside :root and use var(--...) inside .token-card.',
          ar: 'عرّف متغيرين على الأقل داخل :root واستخدمهما بدالة var(--...) في .token-card.',
        },
        language: 'css',
        defaultTab: 'css',
        starter: {
          html: `<div class="token-card">Theme Ready</div>`,
          css: `:root {\n  /* Define --surface and --ink */\n}\n.token-card {\n  padding: 16px;\n}\n`,
          js: '',
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const customProps = css.match(/--[a-z0-9-]+\s*:/gi) ?? [];
          const checks = [
            {
              label: msg('Declares :root block with >= 2 custom properties', 'يعرّف :root وبداخله متغيران مخصصان على الأقل'),
              ok: /:root\s*\{/i.test(css) && customProps.length >= 2,
            },
            {
              label: msg('Uses var(--...) inside styling rules', 'يستخدم دالة var(--...) لتطبيق المتغيرات'),
              ok: /var\(\s*--[a-z0-9-]+/i.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'css-02-04-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Brand Button Pair (HTML + Variables)', ar: 'المهمة 02 · أزرار بهوية لونية (HTML + CSS)' },
        prompt: {
          en: 'Create primary and secondary <button> elements in HTML, then theme them using :root CSS variables.',
          ar: 'أنشئ زرين <button> رئيسي وثانوي في HTML ثم نسّقهما بالاعتماد على متغيرات :root في CSS.',
        },
        language: 'css',
        defaultTab: 'html',
        starter: {
          html: `<div class="actions">\n  <button class="btn-primary">Save</button>\n  <!-- Add secondary button -->\n</div>`,
          css: `:root {\n  --ink: #111111;\n  --paper: #ffffff;\n}\n/* Apply var() to buttons */\n`,
          js: '',
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            {
              label: msg('HTML contains at least two <button> elements', 'يحتوي HTML على زرّي <button> على الأقل'),
              ok: doc.querySelectorAll('button').length >= 2,
            },
            {
              label: msg('CSS defines :root tokens and applies var()', 'يعرّف CSS متغيرات :root ويستخدم var()'),
              ok: /:root\s*\{/i.test(css) && /var\(\s*--/i.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'css-02-04-q1',
        question: { en: 'How do you read a CSS custom property named --accent?', ar: 'كيف تقرأ قيمة متغير CSS اسمه --accent؟' },
        options: [
          { en: 'var(--accent)', ar: 'var(--accent)' },
          { en: '$accent', ar: '$accent' },
          { en: 'env(accent)', ar: 'env(accent)' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Native CSS custom properties always start with -- and are read via var().',
          ar: 'تبدأ متغيرات CSS دائماً بشرطتين -- وتُقرأ عبر الدالة var().',
        },
      },
    ],
  },

  // ================= CHAPTER 03 =================
  {
    id: 'css-03-01',
    languageId: 'css',
    chapterId: 'css-ch-03',
    order: 1,
    durationMinutes: 15,
    tags: ['display: flex', 'flex-direction', 'flex-wrap'],
    tagSpecs: [
      {
        tag: 'display: flex & flex-direction',
        syntax: `.row {\n  display: flex;\n  flex-direction: row;\n  flex-wrap: wrap;\n}`,
        attributes: { en: 'row | row-reverse | column | column-reverse', ar: 'row | row-reverse | column | column-reverse' },
        description: {
          en: 'Activates flexbox layout along a main axis and wraps overflowing items cleanly to the next line.',
          ar: 'يفعّل تخطيط Flexbox على المحور الرئيسي ويسمح بالتفاف العناصر عند ضيق المساحة.',
        },
      },
    ],
    title: { en: 'Flexbox Containers, Direction & Wrapping', ar: 'حاوية Flexbox والاتجاه والالتفاف' },
    summary: {
      en: 'Arrange elements horizontally or vertically and wrap responsive rows cleanly with flex-wrap.',
      ar: 'رتّب العناصر أفقياً أو عمودياً واسمح لها بالالتفاف المرن عند ضيق العرض.',
    },
    sections: [
      {
        heading: { en: 'Main Axis & Cross Axis', ar: 'المحور الرئيسي والمحور الفرعي' },
        body: {
          en: 'Setting display: flex places direct children side by side. Add flex-wrap: wrap so items drop to a new row instead of overflowing.',
          ar: 'تصف display: flex الأبناء جنباً إلى جنب، وتمنع flex-wrap: wrap خروجهم عن حدود الشاشة.',
        },
        code: `.chip-list {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}`,
        codeLanguage: 'css',
      },
    ],
    challenge: {
      en: 'Enable display: flex with flex-wrap: wrap and gap spacing.',
      ar: 'فعّل display: flex مع flex-wrap: wrap ومسافة gap بين العناصر.',
    },
    starterCode: {
      html: `<div class="chip-list"><span>HTML5</span><span>CSS3</span><span>JS</span><span>React</span></div>`,
      css: `.chip-list { display: flex; flex-wrap: wrap; gap: 8px; }\n.chip-list span { border: 1px solid #111; padding: 4px 10px; }`,
      js: '',
    },
    exercises: [
      {
        id: 'css-03-01-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Wrapping Flex Container', ar: 'المهمة 01 · حاوية Flex قابلة للالتفاف' },
        prompt: {
          en: 'Style .chip-list with display: flex, flex-wrap: wrap, and gap.',
          ar: 'نسّق .chip-list باستخدام display: flex و flex-wrap: wrap و gap.',
        },
        language: 'css',
        defaultTab: 'css',
        starter: {
          html: `<div class="chip-list"><span>One</span><span>Two</span><span>Three</span><span>Four</span></div>`,
          css: `.chip-list {\n  /* Add flex, wrap, and gap */\n}\n.chip-list span { border: 1px solid #111; padding: 6px 12px; }`,
          js: '',
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            {
              label: msg('Applies display: flex', 'يطبق display: flex'),
              ok: /display\s*:\s*flex/i.test(css),
            },
            {
              label: msg('Enables flex-wrap: wrap and gap', 'يفعّل flex-wrap: wrap و gap'),
              ok: /flex-wrap\s*:\s*wrap/i.test(css) && /gap\s*:/i.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'css-03-01-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Responsive Tag Bar (HTML + Flex)', ar: 'المهمة 02 · شريط وسوم مرن (HTML + Flex)' },
        prompt: {
          en: 'Create a <section class="tags"> containing at least 3 <span> items in HTML, then lay them out with display: flex and flex-direction or flex-wrap.',
          ar: 'أنشئ <section class="tags"> بداخله 3 وسوم <span> على الأقل في HTML، ثم رتبها باستخدام display: flex و flex-wrap.',
        },
        language: 'css',
        defaultTab: 'html',
        starter: {
          html: `<section class="tags">\n  <!-- Add 3+ span elements -->\n</section>`,
          css: `.tags {\n  /* Configure flexbox */\n}`,
          js: '',
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            {
              label: msg('HTML has section.tags with >= 3 spans', 'يحتوي HTML على section.tags و 3 عناصر span على الأقل'),
              ok: doc.querySelectorAll('section.tags span').length >= 3,
            },
            {
              label: msg('CSS uses display: flex and gap/wrap', 'يستخدم CSS خاصية display: flex'),
              ok: /display\s*:\s*flex/i.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'css-03-01-q1',
        question: { en: 'Which property allows flex items to flow onto multiple lines when space runs out?', ar: 'أي خاصية تسمح لعناصر Flex بالنزول لسطر جديد عند ضيق المساحة؟' },
        options: [
          { en: 'flex-wrap: wrap', ar: 'flex-wrap: wrap' },
          { en: 'overflow: hidden', ar: 'overflow: hidden' },
          { en: 'position: sticky', ar: 'position: sticky' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'flex-wrap: wrap enables multi-line wrapping along the cross axis.',
          ar: 'تتيح flex-wrap: wrap التفاف العناصر تلقائياً إلى السطر التالي.',
        },
      },
    ],
  },

  {
    id: 'css-03-02',
    languageId: 'css',
    chapterId: 'css-ch-03',
    order: 2,
    durationMinutes: 15,
    tags: ['justify-content', 'align-items', 'gap'],
    tagSpecs: [
      {
        tag: 'justify-content & align-items',
        syntax: `.topbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}`,
        attributes: { en: 'space-between | center | flex-start | flex-end', ar: 'space-between | center | flex-start | flex-end' },
        description: {
          en: 'Distributes items along the main axis (justify-content) and aligns vertically on the cross axis (align-items).',
          ar: 'يوزع العناصر على المحور الرئيسي ويضبط المحاذاة العمودية عبر align-items.',
        },
      },
    ],
    title: { en: 'Flex Alignment: justify-content & align-items', ar: 'المحاذاة في Flexbox' },
    summary: {
      en: 'Center elements effortlessly and build balanced navigation headers using justify-content and align-items.',
      ar: 'توسيط العناصر وبناء شريط تنقل متوازن باستخدام justify-content و align-items.',
    },
    sections: [
      {
        heading: { en: 'Header Bar Alignment', ar: 'محاذاة شريط الترويسة' },
        body: {
          en: 'Use justify-content: space-between to push brand and links apart while align-items: center aligns them vertically.',
          ar: 'استخدم justify-content: space-between للفصل بين الشعار والروابط مع align-items: center لمحاذاتها عمودياً.',
        },
        code: `.bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 12px 16px;\n  border: 1px solid #111111;\n}`,
        codeLanguage: 'css',
      },
    ],
    challenge: {
      en: 'Align a two-item header using display: flex, justify-content: space-between, and align-items: center.',
      ar: 'حاذي عناصر الترويسة باستخدام display: flex و justify-content: space-between و align-items: center.',
    },
    starterCode: {
      html: `<header class="bar"><strong>CodePath</strong><nav>Docs</nav></header>`,
      css: `.bar { display: flex; justify-content: space-between; align-items: center; padding: 14px 16px; border: 1px solid #111111; }`,
      js: '',
    },
    exercises: [
      {
        id: 'css-03-02-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Header Alignment Rules', ar: 'المهمة 01 · محاذاة شريط علوي في CSS' },
        prompt: {
          en: 'Style .bar with display: flex, justify-content: space-between, and align-items: center.',
          ar: 'نسّق .bar بخصائص display: flex و justify-content: space-between و align-items: center.',
        },
        language: 'css',
        defaultTab: 'css',
        starter: {
          html: `<header class="bar"><strong>CodePath</strong><span>Curriculum</span></header>`,
          css: `.bar {\n  padding: 12px;\n  border: 1px solid #111111;\n}\n`,
          js: '',
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            {
              label: msg('Uses display: flex', 'يستخدم display: flex'),
              ok: /display\s*:\s*flex/i.test(css),
            },
            {
              label: msg('Sets justify-content: space-between', 'يضبط justify-content: space-between'),
              ok: /justify-content\s*:\s*space-between/i.test(css),
            },
            {
              label: msg('Sets align-items: center', 'يضبط align-items: center'),
              ok: /align-items\s*:\s*center/i.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'css-03-02-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Navbar Brand + Links (HTML + CSS)', ar: 'المهمة 02 · شريط تنقل متكامل (HTML + CSS)' },
        prompt: {
          en: 'Build a semantic <header class="topbar"> with a brand <a> and a <nav> with 2 links, then align them horizontally with space-between and gap.',
          ar: 'ابنِ <header class="topbar"> يحتوي على رابط الشعار وعنصر <nav> برابطين، ثم وزعها أفقياً في CSS مع gap.',
        },
        language: 'css',
        defaultTab: 'html',
        starter: {
          html: `<header class="topbar">\n  <!-- Add brand and nav links -->\n</header>`,
          css: `.topbar, .topbar nav {\n  /* Add flex alignment */\n}`,
          js: '',
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            {
              label: msg('HTML has header.topbar containing nav with >= 2 links', 'يحتوي HTML على header.topbar وبداخله nav برابطين'),
              ok: Boolean(doc.querySelector('header.topbar')) && doc.querySelectorAll('header.topbar nav a').length >= 2,
            },
            {
              label: msg('CSS uses flex, space-between, and gap', 'يستخدم CSS خصائص flex و space-between و gap'),
              ok: /display\s*:\s*flex/i.test(css) && /space-between/i.test(css) && /gap\s*:/i.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'css-03-02-q1',
        question: { en: 'Which property centers flex children vertically in a standard row container?', ar: 'أي خاصية توسط العناصر عمودياً داخل صف Flexbox؟' },
        options: [
          { en: 'align-items: center', ar: 'align-items: center' },
          { en: 'text-align: center', ar: 'text-align: center' },
          { en: 'margin-left: auto', ar: 'margin-left: auto' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'align-items operates perpendicular to flex-direction (vertical in row layouts).',
          ar: 'تعمل align-items على المحور المتعامد أي العمودي عندما يكون الاتجاه أفقياً.',
        },
      },
    ],
  },

  {
    id: 'css-03-03',
    languageId: 'css',
    chapterId: 'css-ch-03',
    order: 3,
    durationMinutes: 14,
    tags: ['flex: 1', 'flex-grow', 'flex-shrink'],
    tagSpecs: [
      {
        tag: 'flex: 1 Shorthand',
        syntax: `.sidebar { width: 200px; flex-shrink: 0; }\n.main-pane { flex: 1; }`,
        attributes: { en: 'flex: grow shrink basis (flex: 1 expands cleanly into remaining space)', ar: 'flex: grow shrink basis (يتمدد flex: 1 في المساحة المتبقية)' },
        description: {
          en: 'Lets content columns expand proportionally while fixed sidebars retain their width.',
          ar: 'يسمح لمنطقة المحتوى بالتمدد تلقائياً بينما تحافظ القائمة الجانبية على عرضها.',
        },
      },
    ],
    title: { en: 'Flex Sizing: grow, shrink & flex: 1', ar: 'التمدد والتقلص وخاصية flex: 1' },
    summary: {
      en: 'Divide layouts into fixed sidebars and expanding main regions with flex-grow and flex: 1.',
      ar: 'قسّم التخطيط إلى أجزاء ثابتة وأخرى مرنة تتمدد تلقائياً عبر flex: 1.',
    },
    sections: [
      {
        heading: { en: 'Proportional Columns', ar: 'الأعمدة النسبية' },
        body: {
          en: 'Giving the main area flex: 1 tells Flexbox to absorb all leftover width cleanly.',
          ar: 'منح المنطقة الرئيسية flex: 1 يوجه Flexbox لاستغلال كامل المساحة الفارغة المتبقية.',
        },
        code: `.split { display: flex; gap: 12px; }\n.rail { width: 120px; flex-shrink: 0; border: 1px solid #111; padding: 10px; }\n.content { flex: 1; border: 1px solid #111; padding: 10px; }`,
        codeLanguage: 'css',
      },
    ],
    challenge: {
      en: 'Combine a fixed-width .rail (flex-shrink: 0) with an expanding .content (flex: 1).',
      ar: 'ادمج عمود .rail بعرض ثابت (flex-shrink: 0) مع منطقة .content مرنة (flex: 1).',
    },
    starterCode: {
      html: `<div class="split"><aside class="rail">Sidebar</aside><main class="content">Main Workspace</main></div>`,
      css: `.split { display: flex; gap: 12px; }\n.rail { width: 110px; flex-shrink: 0; border: 1px solid #111; padding: 10px; }\n.content { flex: 1; border: 1px solid #111; padding: 10px; }`,
      js: '',
    },
    exercises: [
      {
        id: 'css-03-03-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Sidebar + Expanding Main', ar: 'المهمة 01 · شريط جانبي ومحتوى متمدد' },
        prompt: {
          en: 'Style .split as display: flex, set .rail with flex-shrink: 0, and give .content flex: 1.',
          ar: 'اضبط .split كـ flex وامنح .rail خاصية flex-shrink: 0 واجعل .content يأخذ flex: 1.',
        },
        language: 'css',
        defaultTab: 'css',
        starter: {
          html: `<div class="split"><aside class="rail">Nav</aside><main class="content">Body</main></div>`,
          css: `.split { display: flex; gap: 12px; }\n/* Add .rail and .content flex sizing */\n`,
          js: '',
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            {
              label: msg('.rail sets flex-shrink: 0', 'يضبط .rail خاصية flex-shrink: 0'),
              ok: /flex-shrink\s*:\s*0/i.test(css),
            },
            {
              label: msg('.content sets flex: 1 or flex-grow: 1', 'يضبط .content خاصية flex: 1 أو flex-grow: 1'),
              ok: /(flex\s*:\s*1|flex-grow\s*:\s*1)/i.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'css-03-03-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Search Input + Button Bar (HTML + Flex)', ar: 'المهمة 02 · حقل بحث مع زر (HTML + Flex)' },
        prompt: {
          en: 'Build a <form class="search"> with an <input> and a <button> in HTML, then use flex: 1 on the input so it fills remaining space.',
          ar: 'أنشئ <form class="search"> يحتوي على <input> و <button> في HTML، ثم أعطِ <input> خاصية flex: 1 لملء المساحة.',
        },
        language: 'css',
        defaultTab: 'html',
        starter: {
          html: `<form class="search">\n  <!-- Add input and submit button -->\n</form>`,
          css: `.search { display: flex; gap: 8px; }\n/* Make input flex: 1 */\n`,
          js: '',
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            {
              label: msg('HTML has form.search containing input and button', 'يحتوي HTML على form.search وبداخله input و button'),
              ok: Boolean(doc.querySelector('form.search input') && doc.querySelector('form.search button')),
            },
            {
              label: msg('CSS applies display: flex and flex: 1 on input', 'يطبق CSS خاصيتي flex و flex: 1 على الحقل'),
              ok: /display\s*:\s*flex/i.test(css) && /flex\s*:\s*1/i.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'css-03-03-q1',
        question: { en: 'What does `flex: 1` allow a child element to do?', ar: 'ماذا تسمح خاصية `flex: 1` للعنصر الابن بفعله؟' },
        options: [
          { en: 'Grow and fill leftover space in the flex container', ar: 'التمدد لملء المساحة المتبقية داخل حاوية Flex' },
          { en: 'Fix the element to the browser top corner', ar: 'تثبيت العنصر في زاوية الشاشة' },
          { en: 'Hide overflow scrollbars', ar: 'إخفاء أشرطة التمرير' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'flex: 1 sets flex-grow: 1 so the item absorbs available free space.',
          ar: 'تعطي flex: 1 قيمة flex-grow: 1 ليتمدد العنصر ويستغل المساحة المتاحة.',
        },
      },
    ],
  },

  // ================= CHAPTER 04 =================
  {
    id: 'css-04-01',
    languageId: 'css',
    chapterId: 'css-ch-04',
    order: 1,
    durationMinutes: 15,
    tags: ['display: grid', 'grid-template-columns', '1fr'],
    tagSpecs: [
      {
        tag: 'display: grid & fr Tracks',
        syntax: `.grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 12px;\n}`,
        attributes: { en: '1fr divides remaining space proportionally across columns', ar: 'تقسم وحدة 1fr المساحة المتاحة بالتساوي أو النسبة بين الأعمدة' },
        description: {
          en: 'Establishes a true two-dimensional row/column layout system with clean gutter gaps.',
          ar: 'ينشئ نظام شبكة ثنائي الأبعاد للصفوف والأعمدة مع مسافات فصل منتظمة.',
        },
      },
    ],
    title: { en: 'CSS Grid Foundations & fr Units', ar: 'أساسيات CSS Grid ووحدات fr' },
    summary: {
      en: 'Divide interfaces into clean multi-column tracks using display: grid, fr units, and gap.',
      ar: 'قسّم الصفحة إلى أعمدة متناسقة باستخدام display: grid ووحدات fr المرنة.',
    },
    sections: [
      {
        heading: { en: 'Explicit Column Tracks', ar: 'تحديد مسارات الأعمدة' },
        body: {
          en: 'Unlike fixed pixels, fr shares leftover container width mathematically across columns without rounding errors.',
          ar: 'على عكس البكسل الثابت، توزع وحدة fr المساحة الحرة بنسبة رياضية دقيقة بين الأعمدة.',
        },
        code: `.grid {\n  display: grid;\n  grid-template-columns: 1fr 2fr;\n  gap: 12px;\n}`,
        codeLanguage: 'css',
      },
    ],
    challenge: {
      en: 'Create a 3-column grid layout with fr units and gap.',
      ar: 'أنشئ شبكة من 3 أعمدة باستخدام وحدة fr وخاصية gap.',
    },
    starterCode: {
      html: `<div class="grid"><div>01</div><div>02</div><div>03</div></div>`,
      css: `.grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; }`,
      js: '',
    },
    exercises: [
      {
        id: 'css-04-01-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Fractional Grid Tracks', ar: 'المهمة 01 · مسارات الشبكة بوحدة fr' },
        prompt: {
          en: 'Apply display: grid, grid-template-columns with fr units, and gap to .grid.',
          ar: 'طبّق display: grid و grid-template-columns باستخدام fr و gap على .grid.',
        },
        language: 'css',
        defaultTab: 'css',
        starter: {
          html: `<div class="grid"><div>A</div><div>B</div><div>C</div></div>`,
          css: `.grid {\n  /* Define grid columns in fr and gap */\n}`,
          js: '',
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Uses display: grid', 'يستخدم display: grid'), ok: /display\s*:\s*grid/i.test(css) },
            {
              label: msg('Defines grid-template-columns with fr unit', 'يحدد grid-template-columns بوحدة fr'),
              ok: /grid-template-columns\s*:[^;]*\b\d*\.?\d+fr/i.test(css),
            },
            { label: msg('Sets gap spacing', 'يحدد مسافة gap'), ok: /gap\s*:/i.test(css) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'css-04-01-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Feature Grid (HTML + CSS Grid)', ar: 'المهمة 02 · شبكة بطاقات (HTML + Grid)' },
        prompt: {
          en: 'Build a <section class="grid"> with 4 <article> cards in HTML, then create a 2-column grid (1fr 1fr) with padding and borders in CSS.',
          ar: 'أنشئ <section class="grid"> بـ 4 بطاقات <article> في HTML، ثم قسّمها لعمودين (1fr 1fr) مع حدود وحشوة في CSS.',
        },
        language: 'css',
        defaultTab: 'html',
        starter: {
          html: `<section class="grid">\n  <!-- Add 4 article cards -->\n</section>`,
          css: `.grid { /* 2-column fr grid */ }\n.grid article { border: 1px solid #111; padding: 12px; }`,
          js: '',
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            {
              label: msg('HTML has section.grid with >= 4 articles', 'يحتوي HTML على section.grid و 4 عناصر article'),
              ok: doc.querySelectorAll('section.grid article').length >= 4,
            },
            {
              label: msg('CSS configures grid-template-columns with fr', 'يضبط CSS الأعمدة باستخدام fr'),
              ok: /display\s*:\s*grid/i.test(css) && /grid-template-columns\s*:[^;]*fr/i.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'css-04-01-q1',
        question: { en: 'What does `1fr` represent in CSS Grid?', ar: 'ماذا تمثل وحدة `1fr` في CSS Grid؟' },
        options: [
          { en: 'One fractional share of the remaining free space', ar: 'حصة كسرية واحدة من المساحة المتبقية في الحاوية' },
          { en: 'One millimeter', ar: 'مليمتر واحد' },
          { en: 'A fixed 100px width', ar: 'عرض ثابت 100 بكسل' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'fr divides leftover free space proportionally among grid columns or rows.',
          ar: 'تقسم fr المساحة الفارغة بالتناسب بين أعمدة أو صفوف الشبكة.',
        },
      },
    ],
  },

  {
    id: 'css-04-02',
    languageId: 'css',
    chapterId: 'css-ch-04',
    order: 2,
    durationMinutes: 15,
    tags: ['repeat()', 'auto-fit', 'minmax()'],
    tagSpecs: [
      {
        tag: 'repeat(auto-fit, minmax())',
        syntax: `.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));\n  gap: 12px;\n}`,
        attributes: { en: 'Auto-wraps cards across breakpoints without extra media queries', ar: 'يعيد توزيع البطاقات تلقائياً على الشاشات دون استعلامات وسائط إضافية' },
        description: {
          en: 'Automatically fits as many minimum-width columns as possible per row and stretches leftovers.',
          ar: 'يضع أكبر عدد ممكن من الأعمدة بالحد الأدنى للعرض ثم يمددها بالتساوي.',
        },
      },
    ],
    title: { en: 'Responsive Auto Grids: repeat & minmax', ar: 'الشبكات التلقائية repeat و minmax' },
    summary: {
      en: 'Build self-adapting multi-column grids with repeat(auto-fit, minmax()) and zero media queries.',
      ar: 'ابنِ شبكات متجاوبة تلقائياً عبر دالتي repeat() و minmax() دون تعقيد.',
    },
    sections: [
      {
        heading: { en: 'Intrinsic Responsive Design', ar: 'التجاوب التلقائي المدمج' },
        body: {
          en: 'repeat(auto-fit, minmax(160px, 1fr)) guarantees cards never shrink below 160px and always fill 100% row width.',
          ar: 'تضمن repeat(auto-fit, minmax(160px, 1fr)) ألا تضيق البطاقات عن 160px مع ملء كامل عرض الصف.',
        },
        code: `.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: 12px;\n}`,
        codeLanguage: 'css',
      },
    ],
    challenge: {
      en: 'Write an intrinsic responsive grid using repeat(), auto-fit (or auto-fill), and minmax().',
      ar: 'اكتب شبكة متجاوبة تلقائياً باستخدام repeat() و auto-fit و minmax().',
    },
    starterCode: {
      html: `<div class="grid"><div>Track 01</div><div>Track 02</div><div>Track 03</div></div>`,
      css: `.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; }`,
      js: '',
    },
    exercises: [
      {
        id: 'css-04-02-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Responsive auto-fit Grid', ar: 'المهمة 01 · شبكة auto-fit المتجاوبة' },
        prompt: {
          en: 'Style .grid using display: grid and grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)).',
          ar: 'نسّق .grid باستخدام display: grid و grid-template-columns مع repeat(auto-fit, minmax(...)).',
        },
        language: 'css',
        defaultTab: 'css',
        starter: {
          html: `<div class="grid"><div>01</div><div>02</div><div>03</div><div>04</div></div>`,
          css: `.grid {\n  /* Add display: grid and repeat(auto-fit, minmax(...)) */\n}`,
          js: '',
        },
        validate: (code, lang) => {
          const css = (code.css || '').replace(/\/\*[\s\S]*?\*\//g, '');
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Uses display: grid', 'يستخدم display: grid'), ok: /display\s*:\s*grid/i.test(css) },
            {
              label: msg('Uses repeat(auto-fit/fill, minmax(..., 1fr))', 'يستخدم repeat(auto-fit, minmax(..., 1fr))'),
              ok: /repeat\s*\(\s*auto-(fit|fill)\s*,\s*minmax\s*\(/i.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'css-04-02-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Card Gallery (HTML + Auto Grid)', ar: 'المهمة 02 · معرض بطاقات (HTML + Grid)' },
        prompt: {
          en: 'Create a <div class="gallery"> with 3+ <figure> items in HTML, then make .gallery an auto-fit minmax() grid with gap in CSS.',
          ar: 'أنشئ <div class="gallery"> وبداخله 3 عناصر <figure> في HTML، ثم حوّله في CSS إلى شبكة repeat/minmax بمسافة gap.',
        },
        language: 'css',
        defaultTab: 'html',
        starter: {
          html: `<div class="gallery">\n  <!-- Add 3 figure items -->\n</div>`,
          css: `.gallery { /* responsive grid */ }\n.gallery figure { margin: 0; border: 1px solid #111; padding: 12px; }`,
          js: '',
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            {
              label: msg('HTML has div.gallery with >= 3 figure elements', 'يحتوي HTML على div.gallery وبها 3 عناصر figure'),
              ok: doc.querySelectorAll('.gallery figure').length >= 3,
            },
            {
              label: msg('CSS uses repeat() and minmax() with gap', 'يستخدم CSS دوال repeat() و minmax() مع gap'),
              ok: /minmax\s*\(/i.test(css) && /repeat\s*\(/i.test(css) && /gap\s*:/i.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'css-04-02-q1',
        question: { en: 'Why pair `repeat(auto-fit, minmax(220px, 1fr))`?', ar: 'لماذا ندمج `repeat(auto-fit, minmax(220px, 1fr))`؟' },
        options: [
          { en: 'Cards wrap responsively without ever shrinking below 220px', ar: 'تلتف البطاقات تلقائياً مع الحفاظ على حد أدنى 220px للعرض' },
          { en: 'To hide elements on phones', ar: 'لإخفاء العناصر على الهواتف' },
          { en: 'To disable CSS borders', ar: 'لتعطيل الحدود' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'minmax sets a safe minimum size while auto-fit calculates how many columns fit cleanly.',
          ar: 'تضمن minmax حداً أدنى آمناً وتوزع الأعمدة تلقائياً وفق مساحة الشاشة.',
        },
      },
    ],
  },

  {
    id: 'css-04-03',
    languageId: 'css',
    chapterId: 'css-ch-04',
    order: 3,
    durationMinutes: 15,
    tags: ['grid-column', 'grid-row', 'span'],
    tagSpecs: [
      {
        tag: 'grid-column & span',
        syntax: `.banner {\n  grid-column: 1 / -1;\n}\n.wide-card {\n  grid-column: span 2;\n}`,
        attributes: { en: '1 / -1 spans from first grid line to last line automatically', ar: '1 / -1 يمتد من أول خط عمود حتى الأخير تلقائياً' },
        description: {
          en: 'Allows hero headers, footers, or featured widgets to span multiple tracks inside a grid.',
          ar: 'يمكّن الترويسات أو البطاقات المميزة من الامتداد عبر عدة أعمدة داخل الشبكة.',
        },
      },
    ],
    title: { en: 'Grid Placement & Track Spans', ar: 'تحديد المواضع وامتداد الخلايا (Span)' },
    summary: {
      en: 'Span featured headers and dashboard widgets across multiple grid columns and rows using grid-column and span.',
      ar: 'مدّد العناصر والعناوين المميزة عبر عدة أعمدة أو صفوف باستخدام grid-column و span.',
    },
    sections: [
      {
        heading: { en: 'Full-Width Spanning in Grid', ar: 'الامتداد بعرض الشبكة بالكامل' },
        body: {
          en: 'Use grid-column: 1 / -1 on a header or grid-column: span 2 on a featured card inside a multi-column grid.',
          ar: 'استخدم grid-column: 1 / -1 ليمتد العنصر عبر كل الأعمدة أو span 2 لتوسيع بطاقة مميزة.',
        },
        code: `.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }\n.hero-cell { grid-column: 1 / -1; background: #111111; color: #ffffff; padding: 14px; }`,
        codeLanguage: 'css',
      },
    ],
    challenge: {
      en: 'Span a featured cell across columns with grid-column: span 2 or 1 / -1.',
      ar: 'مدّد عنصراً مميزاً عبر عدة أعمدة باستخدام grid-column: span 2 أو 1 / -1.',
    },
    starterCode: {
      html: `<div class="grid"><div class="hero-cell">Full Header</div><div>Card A</div><div>Card B</div><div>Card C</div></div>`,
      css: `.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }\n.hero-cell { grid-column: 1 / -1; background: #111; color: #fff; padding: 12px; }`,
      js: '',
    },
    exercises: [
      {
        id: 'css-04-03-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Multi-Column Spanning', ar: 'المهمة 01 · تمديد خلية عبر الأعمدة' },
        prompt: {
          en: 'Make .hero-cell span the full grid width (grid-column: 1 / -1 or span 2/3) inside .grid.',
          ar: 'اجعل .hero-cell يمتد عبر عدة أعمدة باستخدام grid-column: 1 / -1 أو span داخل .grid.',
        },
        language: 'css',
        defaultTab: 'css',
        starter: {
          html: `<div class="grid"><div class="hero-cell">Banner</div><div>01</div><div>02</div><div>03</div></div>`,
          css: `.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }\n.hero-cell {\n  /* Span across columns */\n}`,
          js: '',
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            {
              label: msg('Uses grid-column span or 1 / -1', 'يستخدم grid-column مع span أو 1 / -1'),
              ok: /grid-column\s*:\s*(1\s*\/\s*-1|span\s+\d+)/i.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'css-04-03-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Dashboard Shell (HTML + Grid Span)', ar: 'المهمة 02 · هيكل لوحة تحكم (HTML + Grid)' },
        prompt: {
          en: 'Create a <div class="dash"> containing a <header>, <aside>, and <main> in HTML, then arrange a 2-column grid in CSS where <header> spans 1 / -1.',
          ar: 'أنشئ <div class="dash"> بداخله <header> و <aside> و <main> في HTML، واجعل <header> يمتد بعرض الأعمدة عبر grid-column: 1 / -1 في CSS.',
        },
        language: 'css',
        defaultTab: 'html',
        starter: {
          html: `<div class="dash">\n  <!-- header, aside, main -->\n</div>`,
          css: `.dash { display: grid; grid-template-columns: 160px 1fr; gap: 12px; }\n/* Span header full width */\n`,
          js: '',
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            {
              label: msg('HTML has .dash with header, aside, and main', 'يحتوي HTML على .dash وبداخله header و aside و main'),
              ok: Boolean(doc.querySelector('.dash header') && doc.querySelector('.dash aside') && doc.querySelector('.dash main')),
            },
            {
              label: msg('CSS spans header across full grid', 'يمدد CSS عنصر header عبر كامل الشبكة'),
              ok: /grid-column\s*:\s*(1\s*\/\s*-1|span\s+2)/i.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'css-04-03-q1',
        question: { en: 'What does `grid-column: 1 / -1` do inside a CSS Grid?', ar: 'ماذا تفعل قاعدة `grid-column: 1 / -1`؟' },
        options: [
          { en: 'Spans the item across every column from start to end', ar: 'تمدد العنصر ليشغل جميع الأعمدة من الأول حتى الأخير' },
          { en: 'Rotates the grid 90 degrees', ar: 'تدوّر الشبكة 90 درجة' },
          { en: 'Hides the first column', ar: 'تخفي العمود الأول' },
        ],
        correctIndex: 0,
        explanation: {
          en: '-1 always targets the final explicit grid track boundary.',
          ar: 'يشير الرقم -1 دائماً إلى آخر خط حدودي في الشبكة.',
        },
      },
    ],
  },

  // ================= CHAPTER 05 =================
  {
    id: 'css-05-01',
    languageId: 'css',
    chapterId: 'css-ch-05',
    order: 1,
    durationMinutes: 14,
    tags: ['position: relative', 'position: absolute', 'sticky', 'z-index'],
    tagSpecs: [
      {
        tag: 'relative + absolute + z-index',
        syntax: `.card { position: relative; }\n.badge-corner {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n  z-index: 10;\n}`,
        attributes: { en: 'relative anchors the containing box; absolute positions inside it', ar: 'relative تثبّت الإطار المرجعي؛ و absolute تحدد الإحداثي بداخله' },
        description: {
          en: 'Pins floating badges, close buttons, and tooltips accurately inside parent cards.',
          ar: 'يثبّت الشارات وأزرار الإغلاق بدقة في زوايا البطاقة الأب.',
        },
      },
    ],
    title: { en: 'CSS Positioning & z-index Stacking', ar: 'التموضع وطبقات التراكم z-index' },
    summary: {
      en: 'Anchor corner badges with relative/absolute positioning and keep navbars fixed on scroll using sticky.',
      ar: 'ثبّت الشارات في الزوايا عبر relative و absolute وأبقِ الترويسات ثابتة باستخدام sticky.',
    },
    sections: [
      {
        heading: { en: 'Corner Pinning Pattern', ar: 'تثبيت العناصر داخل البطاقة' },
        body: {
          en: 'Always place position: relative on the parent wrapper so absolute children measure top/right from the card edges rather than the full viewport.',
          ar: 'ضع position: relative على العنصر الأب دائماً حتى تُحسب إحداثيات absolute بالنسبة للبطاقة لا للشاشة كلها.',
        },
        code: `.card { position: relative; border: 1px solid #111; padding: 24px 16px 16px; }\n.pill { position: absolute; top: 8px; right: 8px; background: #111; color: #fff; font-size: 11px; padding: 2px 6px; z-index: 2; }`,
        codeLanguage: 'css',
      },
    ],
    challenge: {
      en: 'Anchor .pill in the top corner of a relative .card using position: absolute and z-index.',
      ar: 'ثبّت .pill في الزاوية العليا داخل بطاقة .card نسبية التموضع مع z-index.',
    },
    starterCode: {
      html: `<div class="card"><span class="pill">NEW</span><h2>Product Card</h2><p>Relative parent + absolute badge.</p></div>`,
      css: `.card { position: relative; border: 1px solid #111; padding: 24px 16px 16px; }\n.pill { position: absolute; top: 8px; right: 8px; z-index: 5; background: #111; color: #fff; font-size: 11px; padding: 2px 8px; }`,
      js: '',
    },
    exercises: [
      {
        id: 'css-05-01-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Relative Anchor + Absolute Pin', ar: 'المهمة 01 · التثبيت النسبي والمطلق' },
        prompt: {
          en: 'Give .card position: relative and position .pill with position: absolute, top, right, and z-index.',
          ar: 'أعطِ .card خاصية position: relative وثبّت .pill باستخدام position: absolute و top و right و z-index.',
        },
        language: 'css',
        defaultTab: 'css',
        starter: {
          html: `<div class="card"><span class="pill">PRO</span><h3>Course</h3></div>`,
          css: `.card { border: 1px solid #111; padding: 24px 16px 16px; }\n.pill { background: #111; color: #fff; padding: 2px 8px; font-size: 11px; }\n`,
          js: '',
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('.card uses position: relative', 'يستخدم .card خاصية position: relative'), ok: /position\s*:\s*relative/i.test(css) },
            {
              label: msg('.pill uses position: absolute with coordinates and z-index', 'تستخدم .pill خاصية position: absolute مع z-index'),
              ok: /position\s*:\s*absolute/i.test(css) && /z-index\s*:\s*\d+/i.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'css-05-01-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Sticky Header & Content (HTML + CSS)', ar: 'المهمة 02 · ترويسة ثابتة عند التمرير (HTML + CSS)' },
        prompt: {
          en: 'Write a <header class="sticky-bar"> above a <main> section in HTML, then apply position: sticky; top: 0; z-index: 20 in CSS.',
          ar: 'أنشئ <header class="sticky-bar"> فوق <main> في HTML ثم طبّق position: sticky و top: 0 و z-index في CSS.',
        },
        language: 'css',
        defaultTab: 'html',
        starter: {
          html: `<header class="sticky-bar">Sticky Bar</header>\n<main style="height: 220px;">Scroll area</main>`,
          css: `.sticky-bar {\n  /* Apply sticky, top: 0, z-index */\n}`,
          js: '',
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            {
              label: msg('HTML has header.sticky-bar and main', 'يحتوي HTML على header.sticky-bar و main'),
              ok: Boolean(doc.querySelector('header.sticky-bar') && doc.querySelector('main')),
            },
            {
              label: msg('CSS sets position: sticky, top: 0, z-index', 'يضبط CSS خاصية position: sticky و top: 0 و z-index'),
              ok: /position\s*:\s*sticky/i.test(css) && /top\s*:\s*0/i.test(css) && /z-index\s*:/i.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'css-05-01-q1',
        question: { en: 'What role does `position: relative` on a parent card play for an `absolute` child?', ar: 'ما دور `position: relative` على العنصر الأب عند وجود ابن بـ `position: absolute`؟' },
        options: [
          { en: 'Establishes the positioning coordinate boundary for the child', ar: 'تحدد حدود الإحداثيات المرجعية التي يتموضع الابن داخلها' },
          { en: 'Makes the parent invisible', ar: 'تخفي العنصر الأب' },
          { en: 'Centers text vertically', ar: 'توسّط النص عمودياً' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Absolute children anchor themselves to the nearest ancestor with non-static positioning.',
          ar: 'يتموضع العنصر المطلق بالنسبة لأقرب أب يمتلك تموضعاً غير static مثل relative.',
        },
      },
    ],
  },

  {
    id: 'css-05-02',
    languageId: 'css',
    chapterId: 'css-ch-05',
    order: 2,
    durationMinutes: 14,
    tags: ['@media', 'min-width', 'prefers-color-scheme'],
    tagSpecs: [
      {
        tag: '@media Responsive Breakpoint',
        syntax: `.cols { display: grid; grid-template-columns: 1fr; gap: 12px; }\n@media (min-width: 640px) {\n  .cols { grid-template-columns: 1fr 1fr; }\n}`,
        attributes: { en: 'Mobile-first defaults upgraded cleanly via min-width queries', ar: 'تنسيق افتراضي للهواتف يتطور عبر min-width للشاشات الأكبر' },
        description: {
          en: 'Adapts layouts, font sizes, and spacing across phones, tablets, and desktops.',
          ar: 'يكيّف التخطيط والأحجام والمسافات بين الهواتف والأجهزة اللوحية وسطح المكتب.',
        },
      },
    ],
    title: { en: 'Media Queries & Mobile-First Design', ar: 'استعلامات الوسائط والتصميم للهاتف أولاً' },
    summary: {
      en: 'Write mobile-first default rules and scale layouts cleanly with @media (min-width: ...).',
      ar: 'ابدأ بتنسيق الهاتف أولاً ثم طوّر التخطيط للشاشات الأكبر باستخدام @media.',
    },
    sections: [
      {
        heading: { en: 'Mobile-First Breakpoints', ar: 'نقاط التوقف التصاعدية' },
        body: {
          en: 'Starting with a single column keeps phones fast and readable; @media (min-width: 640px) expands to two columns when space permits.',
          ar: 'البدء بعمود واحد يجعل عرض الهاتف مريحاً وسريعاً ثم ينتقل إلى عمودين عند اتساع الشاشة.',
        },
        code: `.cols { display: grid; grid-template-columns: 1fr; gap: 12px; }\n@media (min-width: 480px) {\n  .cols { grid-template-columns: 1fr 1fr; }\n}`,
        codeLanguage: 'css',
      },
    ],
    challenge: {
      en: 'Write mobile-first CSS for .cols and upgrade its columns inside an @media (min-width: ...) block.',
      ar: 'اكتب تنسيقاً للهاتف أولاً للفئة .cols ثم طوّر عدد الأعمدة داخل @media (min-width: ...).',
    },
    starterCode: {
      html: `<div class="cols"><div>Column 1</div><div>Column 2</div></div>`,
      css: `.cols { display: grid; grid-template-columns: 1fr; gap: 10px; }\n@media (min-width: 420px) {\n  .cols { grid-template-columns: 1fr 1fr; }\n}`,
      js: '',
    },
    exercises: [
      {
        id: 'css-05-02-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Mobile-First Media Query', ar: 'المهمة 01 · استعلام @media التصاعدي' },
        prompt: {
          en: 'Set 1-column default on .cols and add @media (min-width: ...) switching to 2 columns.',
          ar: 'اضبط عموداً واحداً افتراضياً لـ .cols وأضف @media (min-width: ...) للتحول إلى عمودين.',
        },
        language: 'css',
        defaultTab: 'css',
        starter: {
          html: `<div class="cols"><div>Left</div><div>Right</div></div>`,
          css: `.cols { display: grid; grid-template-columns: 1fr; gap: 10px; }\n/* Add @media (min-width: ...) */\n`,
          js: '',
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Includes @media (min-width: ...)', 'يحتوي على @media (min-width: ...)'), ok: /@media\s*\(\s*min-width\s*:/i.test(css) },
            { label: msg('Adjusts grid-template-columns or flex-direction inside media query', 'يعدّل الأعمدة أو الاتجاه داخل الاستعلام'), ok: /1fr\s+1fr|repeat\s*\(\s*2/i.test(css) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'css-05-02-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Responsive Viewport Card (HTML + Media)', ar: 'المهمة 02 · بطاقة متجاوبة (HTML + Media)' },
        prompt: {
          en: 'Include <meta name="viewport" content="width=device-width, initial-scale=1"> with <section class="cols"> in HTML, and style mobile vs desktop layout in CSS.',
          ar: 'أضف وسم <meta name="viewport"> مع <section class="cols"> في HTML، ثم صمم تنسيق الموبايل والديسكتوب في CSS.',
        },
        language: 'css',
        defaultTab: 'html',
        starter: {
          html: `<!DOCTYPE html>\n<html>\n<head>\n  <!-- Add viewport meta -->\n</head>\n<body>\n  <section class="cols"><div>A</div><div>B</div></section>\n</body>\n</html>`,
          css: `.cols { display: grid; grid-template-columns: 1fr; gap: 12px; }\n/* Add @media query */\n`,
          js: '',
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            {
              label: msg('HTML includes meta[name="viewport"] and .cols', 'يحتوي HTML على meta viewport و .cols'),
              ok: Boolean(doc.querySelector('meta[name="viewport"]') && doc.querySelector('.cols')),
            },
            {
              label: msg('CSS applies @media breakpoint', 'يطبق CSS نقطة توقف @media'),
              ok: /@media\s*\(/i.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'css-05-02-q1',
        question: { en: 'Why is mobile-first CSS built with `min-width` media queries?', ar: 'لماذا يُبنى نهج الهاتف أولاً باستخدام `min-width`؟' },
        options: [
          { en: 'Base styles load cleanly on small screens and progressively enhance on wider viewports', ar: 'تعمل القواعد الأساسية بسلاسة على الهواتف وتُضاف التحسينات تدريجياً للشاشات الأكبر' },
          { en: 'Desktops ignore CSS files without min-width', ar: 'لأن أجهزة سطح المكتب تتجاهل الملفات الأخرى' },
          { en: 'It removes the need for <head>', ar: 'يلغي الحاجة لوسم <head>' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Progressive enhancement keeps mobile styles lean and layers multi-column upgrades cleanly.',
          ar: 'التعزيز التدريجي يجعل الكود الأبسط للهواتف ثم يضيف تخطيط الأعمدة للشاشات الأوسع.',
        },
      },
    ],
  },

  {
    id: 'css-05-03',
    languageId: 'css',
    chapterId: 'css-ch-05',
    order: 3,
    durationMinutes: 14,
    tags: ['transition', 'transform', '@keyframes'],
    tagSpecs: [
      {
        tag: 'transition & transform',
        syntax: `.card-btn {\n  transition: transform 0.2s ease, background-color 0.2s ease;\n}\n.card-btn:hover {\n  transform: translateY(-2px);\n}`,
        attributes: { en: 'GPU-friendly transform & opacity keep animations at 60fps', ar: 'تحافظ خصائص transform و opacity على سلاسة الحركة بسرعة 60 إطاراً' },
        description: {
          en: 'Smoothly animates state transitions on hover, focus, or active presses.',
          ar: 'يجعل الانتقالات البصرية عند المرور أو النقر سلسة وممتعة.',
        },
      },
      {
        tag: '@keyframes & animation',
        syntax: `@keyframes pulseGlow {\n  0%, 100% { opacity: 1; }\n  50% { opacity: 0.55; }\n}\n.dot { animation: pulseGlow 2s infinite; }`,
        attributes: { en: 'Defines multi-step timeline animations', ar: 'يعرّف حركات متعددة المراحل على خط زمني' },
        description: {
          en: 'Runs continuous ambient indicators or entrance motion cleanly in CSS.',
          ar: 'يشغّل حركات مستمرة أو تأثيرات دخول دون كتابة سطر JavaScript واحد.',
        },
      },
    ],
    title: { en: 'Transitions, Transforms & Keyframes', ar: 'الانتقالات والتحويلات و @keyframes' },
    summary: {
      en: 'Add tactile micro-interactions with CSS transitions, GPU transforms, and keyframe animations.',
      ar: 'أضف تفاعلات حركية ناعمة باستخدام transition و transform و @keyframes.',
    },
    sections: [
      {
        heading: { en: '60fps GPU-Accelerated Motion', ar: 'حركة سلسة عبر المعالج الرسومي' },
        body: {
          en: 'Animate transform and opacity instead of layout properties like width or top so browsers composite frames smoothly.',
          ar: 'حرّك خصائص transform و opacity بدلاً من width أو top لضمان سلاسة العرض.',
        },
        code: `.lift-btn {\n  transition: transform 0.18s ease;\n}\n.lift-btn:hover {\n  transform: translateY(-3px);\n}`,
        codeLanguage: 'css',
      },
    ],
    challenge: {
      en: 'Create a smooth hover lift with transition and transform, plus a @keyframes pulse.',
      ar: 'أنشئ حركة ارتفاع ناعمة عبر transition و transform مع حركة @keyframes.',
    },
    starterCode: {
      html: `<button class="lift-btn">Hover Me</button>`,
      css: `.lift-btn { transition: transform 0.2s ease; padding: 10px 16px; }\n.lift-btn:hover { transform: translateY(-2px); }`,
      js: '',
    },
    exercises: [
      {
        id: 'css-05-03-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Smooth Hover Transition', ar: 'المهمة 01 · انتقال سلس عند التمرير' },
        prompt: {
          en: 'Add transition on .lift-btn and apply transform: translateY(-2px) (or scale) inside .lift-btn:hover.',
          ar: 'أضف transition إلى .lift-btn ثم طبّق transform داخل .lift-btn:hover.',
        },
        language: 'css',
        defaultTab: 'css',
        starter: {
          html: `<button class="lift-btn">Interact</button>`,
          css: `.lift-btn {\n  padding: 10px 18px;\n}\n`,
          js: '',
        },
        validate: (code, lang) => {
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Declares CSS transition', 'يعرّف خاصية transition'), ok: /transition\s*:/i.test(css) },
            { label: msg('Applies transform on :hover', 'يطبق transform داخل :hover'), ok: /:hover[\s\S]*transform\s*:/i.test(css) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'css-05-03-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Live Status Indicator (HTML + @keyframes)', ar: 'المهمة 02 · مؤشر حالة نابض (HTML + CSS)' },
        prompt: {
          en: 'Build a <div class="status"><span class="dot"></span>Online</div> in HTML, then create a @keyframes animation pulsing the .dot in CSS.',
          ar: 'أنشئ <div class="status"><span class="dot"></span>Online</div> في HTML، ثم حرّك .dot باستخدام @keyframes و animation في CSS.',
        },
        language: 'css',
        defaultTab: 'html',
        starter: {
          html: `<div class="status">\n  <!-- Add dot span and label -->\n</div>`,
          css: `.status { display: inline-flex; align-items: center; gap: 8px; }\n.dot { width: 10px; height: 10px; border-radius: 50%; background: #111; }\n/* Add @keyframes and animation */\n`,
          js: '',
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const css = code.css || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            {
              label: msg('HTML has .status with .dot element', 'يحتوي HTML على .status وبداخله .dot'),
              ok: Boolean(doc.querySelector('.status .dot')),
            },
            {
              label: msg('CSS defines @keyframes and applies animation', 'يعرّف CSS حركة @keyframes ويطبق animation'),
              ok: /@keyframes\s+\w+/i.test(css) && /animation\s*:/i.test(css),
            },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'css-05-03-q1',
        question: { en: 'Which two CSS properties animate smoothly on the GPU without triggering layout reflows?', ar: 'أي خاصيتين تتحركان بسلاسة عبر البطاقة الرسومية دون إعادة حساب التخطيط؟' },
        options: [
          { en: 'transform and opacity', ar: 'transform و opacity' },
          { en: 'margin-left and width', ar: 'margin-left و width' },
          { en: 'border-width and display', ar: 'border-width و display' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'transform and opacity run on the compositor thread at 60fps.',
          ar: 'تعمل transform و opacity على طبقة التركيب مباشرة بسرعة 60 إطاراً في الثانية.',
        },
      },
    ],
  },
];
