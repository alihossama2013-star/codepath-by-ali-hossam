import { TrackVideoSpec } from './types';

/**
 * Curated open/public full-length YouTube courses (>= 3 hours each) in BOTH English and Arabic
 * covering every track's complete codebase plus VS Code environment setup & workflows.
 */
export const trackVideos: TrackVideoSpec[] = [
  {
    id: 'video-html',
    languageId: 'html',
    title: {
      en: 'HTML5 Full Track + VS Code Workflow Masterclass',
      ar: 'الدورة الشاملة لمسار HTML5 واستخدام VS Code',
    },
    subtitle: {
      en: 'Watch the complete 4+ hour HTML & VS Code walkthrough inside CodePath before starting the HTML Graduation Project.',
      ar: 'شاهد الشرح الكامل لمسار HTML5 وإعداد بيئة VS Code (أكثر من 4 ساعات) داخل المنصة قبل بدء مشروع التخرج.',
    },
    enVideo: {
      videoId: 'kUMe1FH4CHE',
      watchUrl: 'https://www.youtube.com/watch?v=kUMe1FH4CHE',
      title: {
        en: 'Learn HTML – Full Tutorial for Beginners (freeCodeCamp / Dave Gray · 4h 07m)',
        ar: 'دورة HTML الكاملة بالإنجليزية (freeCodeCamp / Dave Gray · 4 ساعات و7 دقائق)',
      },
      creator: 'freeCodeCamp.org · Dave Gray',
      fallbackDurationSeconds: 14820,
      summary: {
        en: 'Covers VS Code setup, extensions, semantic HTML5 structure, text, links, images, tables, forms, accessibility validation, and building a complete multi-section HTML site.',
        ar: 'يغطي إعداد VS Code والإضافات، البنية الدلالية لـ HTML5، النصوص والروابط والصور والجداول والنماذج، التحقق من الكود، وبناء موقع HTML متكامل.',
      },
    },
    arVideo: {
      videoId: 'qfPUMV9J5yw',
      watchUrl: 'https://www.youtube.com/watch?v=qfPUMV9J5yw',
      title: {
        en: 'Learn HTML In One Video — Arabic Full Course (Elzero Web School · 4h 03m)',
        ar: 'تعلم HTML في فيديو واحد — كورس كامل (Elzero Web School · 4 ساعات و3 دقائق)',
      },
      creator: 'Elzero Web School · Osama Elzero',
      fallbackDurationSeconds: 14621,
      summary: {
        en: 'Full Arabic walkthrough of installing VS Code, using Emmet abbreviations, document structure, semantic elements, media tags, tables, accessible forms, and ARIA attributes.',
        ar: 'شرح عربي شامل من الصفر لتثبيت VS Code واختصارات Emmet، هيكل الصفحة، الوسوم الدلالية، الوسائط، الجداول، النماذج المتاحة، وخصائص الوصول ARIA.',
      },
    },
    trackCoveragePoints: {
      en: [
        'Setting up a clean workspace folder and index.html entry point in VS Code',
        'Document <head> metadata, character encoding, viewport tags, and semantic landmarks',
        'Hyperlinks, responsive <img> attributes, SVG, audio/video embedding, and structured tables',
        'Accessible HTML5 <form> controls, native constraint validation, and W3C markup checks',
      ],
      ar: [
        'إنشاء مجلد المشروع وملف index.html داخل VS Code بشكل احترافي',
        'تهيئة وسم <head> والبيانات الوصفية والترميز وتقسيم الصفحة الدلالي (Landmarks)',
        'الروابط والصور المتجاوبة وملفات الصوت والفيديو والجداول المنظمة',
        'بناء نماذج <form> متاحة مع التحقق المدمج ومراجعة أخطاء البنية',
      ],
    },
    vsCodeWorkflowSteps: {
      en: [
        'Open your project root folder with File -> Open Folder (never open loose single files) so relative paths match production.',
        'Type ! + Tab in an empty .html file to trigger VS Code built-in Emmet and generate the HTML5 boilerplate instantly.',
        'Launch Live Server from the bottom status bar to preview DOM updates automatically in the browser on every save.',
        'Enable Format On Save (Alt+Shift+F) so nested tags stay consistently indented and unclosed elements are spotted early.',
      ],
      ar: [
        'افتح مجلد المشروع بالكامل عبر File -> Open Folder حتى تعمل المسارات النسبية للصور والصفحات بشكل صحيح.',
        'اكتب ! ثم اضغط Tab داخل ملف .html لتوليد هيكل HTML5 الأساسي فوراً عبر Emmet المدمج في VS Code.',
        'شغّل إضافة Live Server من الشريط السفلي لمعاينة التعديلات تلقائياً في المتصفح مع كل حفظ.',
        'فعّل خيار Format On Save لاكتشاف الوسوم غير المغلقة والحفاظ على نظافة التداخل.',
      ],
    },
    vsCodeExtensions: [
      {
        id: 'ritwickdey.LiveServer',
        name: 'Live Server',
        purpose: {
          en: 'Serves local HTML over HTTP with automatic browser reload on save.',
          ar: 'تشغيل الصفحات عبر خادم محلي مع إعادة تحميل تلقائية عند الحفظ.',
        },
      },
      {
        id: 'formulahendry.auto-rename-tag',
        name: 'Auto Rename Tag',
        purpose: {
          en: 'Renames paired closing HTML tags automatically when editing opening tags.',
          ar: 'تعديل وسم الإغلاق تلقائياً بمجرد تعديل وسم الفتح.',
        },
      },
      {
        id: 'mkaufman.HTMLHint',
        name: 'HTMLHint',
        purpose: {
          en: 'Flags missing alt text, duplicate IDs, and unclosed elements inline.',
          ar: 'تنبيهك مباشرة داخل المحرر عند نسيان alt أو تكرار id أو ترك وسم مفتوحاً.',
        },
      },
    ],
    vsCodeShortcuts: [
      {
        keys: '! + Tab',
        action: {
          en: 'Generate full HTML5 document skeleton with Emmet',
          ar: 'توليد هيكل صفحة HTML5 الكامل عبر Emmet',
        },
      },
      {
        keys: 'Alt + Shift + F',
        action: {
          en: 'Auto-format and indent nested HTML markup',
          ar: 'تنسيق وترتيب وسوم HTML المتداخلة تلقائياً',
        },
      },
      {
        keys: 'Ctrl + /',
        action: {
          en: 'Toggle HTML comment <!-- ... --> on selected lines',
          ar: 'تحويل الأسطر المحددة إلى تعليق HTML أو إلغاؤه',
        },
      },
    ],
  },
  {
    id: 'video-css',
    languageId: 'css',
    title: {
      en: 'CSS3 Full Track + VS Code Workflow Masterclass',
      ar: 'الدورة الشاملة لمسار CSS3 واستخدام VS Code',
    },
    subtitle: {
      en: 'Watch the complete CSS3 & VS Code full-length course inside CodePath before starting the CSS Graduation Project.',
      ar: 'شاهد الكورس الشامل لتصميم الواجهات بـ CSS3 واستخدام VS Code (أكثر من 10 ساعات) داخل المنصة قبل مشروع التخرج.',
    },
    enVideo: {
      videoId: 'OXGznpKZ_sA',
      watchUrl: 'https://www.youtube.com/watch?v=OXGznpKZ_sA',
      title: {
        en: 'CSS Full Course for Beginners | Complete All-in-One Tutorial (freeCodeCamp / Dave Gray · 11h 08m)',
        ar: 'دورة CSS الكاملة بالإنجليزية (freeCodeCamp / Dave Gray · 11 ساعة و8 دقائق)',
      },
      creator: 'freeCodeCamp.org · Dave Gray',
      fallbackDurationSeconds: 40090,
      summary: {
        en: 'End-to-end CSS architecture inside VS Code: selectors, specificity, colors, units, box model, typography, Flexbox, CSS Grid, media queries, variables, transitions, and responsive layouts.',
        ar: 'تغطية كاملة للغة CSS داخل VS Code: المحددات والأولوية، الألوان والوحدات، نموذج الصندوق، الخطوط، Flexbox و CSS Grid، الاستجابة للشاشات، المتغيرات والحركات.',
      },
    },
    arVideo: {
      videoId: 'hXQh4TF9QPU',
      watchUrl: 'https://www.youtube.com/watch?v=hXQh4TF9QPU',
      title: {
        en: 'Complete HTML & CSS Master Course in Arabic (Saad Al-Sattouf · 10h 00m)',
        ar: 'كورس HTML و CSS كامل من الصفر للاحتراف (سعد السطوف · 10 ساعات)',
      },
      creator: 'Saad Al-Sattouf · سعد السطوف',
      fallbackDurationSeconds: 36000,
      summary: {
        en: 'Comprehensive 10-hour Arabic course explaining VS Code styling workflow, selectors, box model, positioning, Flexbox, Grid, custom properties, and responsive UI projects.',
        ar: 'دورة عربية متكاملة لمدة 10 ساعات تشرح كتابة التنسيقات في VS Code، المحددات، Box Model، التموضع، Flexbox و Grid، والتصميم المتجاوب بمشاريع عملية.',
      },
    },
    trackCoveragePoints: {
      en: [
        'Linking external stylesheets, selector specificity scoring, and cascade resolution',
        'Border-box sizing, margins, padding, positioning contexts, and stacking z-index layers',
        'One-dimensional Flexbox alignment vs two-dimensional CSS Grid layout tracks',
        'Mobile-first @media queries, CSS custom properties (--tokens), transitions, and keyframe motion',
      ],
      ar: [
        'ربط ملفات الأنماط الخارجية وحساب أولوية المحددات (Specificity) وحل تعارضات التوريث',
        'إدارة نموذج الصندوق (border-box) والهوامش والتموضع وطبقات التراكب z-index',
        'تخطيط Flexbox أحادي البعد وتخطيط CSS Grid ثنائي البعد للشبكات المعقدة',
        'استعلامات الوسائط @media وتصميم الهاتف أولاً ومتغيرات CSS والحركات التفاعلية',
      ],
    },
    vsCodeWorkflowSteps: {
      en: [
        'Hover over any CSS selector in VS Code to inspect its exact Specificity tuple (a, b, c) directly in the editor tooltip.',
        'Use the built-in Color Picker swatch next to hex/rgb/hsl values to adjust contrast without leaving styles.css.',
        'Split your VS Code editor side-by-side (Ctrl+\\) with index.html on the left and styles.css on the right.',
        'Pair VS Code Live Server with Browser DevTools (Box Model + Computed tabs) to verify spacing & grid tracks live.',
      ],
      ar: [
        'مرّر المؤشر فوق أي محدّد CSS داخل VS Code لقراءة وزن الأولوية Specificity (a, b, c) مباشرة.',
        'استفد من أداة اختيار الألوان المدمجة بجانب قيم Hex و HSL لضبط التباين بصرياً داخل الملف.',
        'قسّم نافذة VS Code إلى لوحتين (Ctrl+\\) بوضع index.html يساراً و styles.css يميناً لربط الفئات بسرعة.',
        'استخدم Live Server مع DevTools في المتصفح لفحص خطوط Grid و Flexbox ونموذج الصندوق لحظياً.',
      ],
    },
    vsCodeExtensions: [
      {
        id: 'pranaygp.vscode-css-peek',
        name: 'CSS Peek',
        purpose: {
          en: 'Ctrl+Click any class or ID in HTML to jump directly to its CSS rule definition.',
          ar: 'الانتقال مباشرة من اسم الـ class في HTML إلى قاعدته في CSS بالضغط على Ctrl+Click.',
        },
      },
      {
        id: 'ecmel.vscode-html-css',
        name: 'HTML CSS Support',
        purpose: {
          en: 'Provides class & ID autocompletion inside HTML attributes from your workspace CSS files.',
          ar: 'إكمال تلقائي لأسماء الـ classes والمعرّفات الموجودة في ملفات CSS أثناء كتابة HTML.',
        },
      },
      {
        id: 'esbenp.prettier-vscode',
        name: 'Prettier',
        purpose: {
          en: 'Enforces clean, consistent property ordering and CSS formatting across files.',
          ar: 'توحيد تنسيق خصائص CSS والفواصل والمسافات تلقائياً عند الحفظ.',
        },
      },
    ],
    vsCodeShortcuts: [
      {
        keys: 'Ctrl + \\',
        action: {
          en: 'Split editor side-by-side to view HTML alongside CSS',
          ar: 'تقسيم المحرر جنباً إلى جنب لمشاهدة HTML مع CSS',
        },
      },
      {
        keys: 'Ctrl + Space',
        action: {
          en: 'Trigger CSS property and custom variable (--var) IntelliSense',
          ar: 'إظهار الاقتراحات الذكية لخصائص CSS والمتغيرات المخصصة',
        },
      },
      {
        keys: 'Ctrl + Click',
        action: {
          en: 'Peek or jump to CSS rule definition from HTML class name',
          ar: 'الانتقال الفوري إلى تعريف القاعدة في ملف التنسيق',
        },
      },
    ],
  },
  {
    id: 'video-javascript',
    languageId: 'javascript',
    title: {
      en: 'JavaScript Full Track + VS Code Debugging Masterclass',
      ar: 'الدورة الشاملة لمسار JavaScript وتصحيح الأخطاء في VS Code',
    },
    subtitle: {
      en: 'Watch the complete 6+ hour JavaScript & VS Code course inside CodePath before starting the JavaScript Graduation Project.',
      ar: 'شاهد الكورس الشامل للغة JavaScript وبيئة VS Code (6+ ساعات) داخل المنصة قبل بدء مشروع التخرج.',
    },
    enVideo: {
      videoId: 'EerdGm-ehJQ',
      watchUrl: 'https://www.youtube.com/watch?v=EerdGm-ehJQ',
      title: {
        en: 'JavaScript Tutorial Full Course — Beginner to Pro (SuperSimpleDev · 22h)',
        ar: 'كورس JavaScript الكامل من المبتدئ للاحتراف بالإنجليزية (SuperSimpleDev · 22 ساعة)',
      },
      creator: 'SuperSimpleDev',
      fallbackDurationSeconds: 79200,
      summary: {
        en: 'Builds real interactive apps from VS Code + Live Server setup through variables, control flow, functions, objects, arrays, DOM events, modules, async promises, fetch APIs, and testing.',
        ar: 'بناء تطبيقات حقيقية بدءاً من إعداد VS Code و Live Server مروراً بالمتغيرات والدوال والكائنات والمصفوفات، DOM والأحداث، الوحدات، البرمجة غير المتزامنة و fetch.',
      },
    },
    arVideo: {
      videoId: '1XeIENDlSzg',
      watchUrl: 'https://www.youtube.com/watch?v=1XeIENDlSzg',
      title: {
        en: 'Complete JavaScript Course for Beginners in 6 Hours — Arabic',
        ar: 'كورس جافاسكريبت كامل للمبتدئين في 6 ساعات فقط',
      },
      creator: 'Arabic Full-Length JS Bootcamp',
      fallbackDurationSeconds: 21600,
      summary: {
        en: 'Focused 6-hour Arabic course covering VS Code workflow, data types, operators, loops, scope & closures, array methods, DOM manipulation, events, and practical browser apps.',
        ar: 'دورة عربية مركزة لمدة 6 ساعات تشرح العمل في VS Code، أنواع البيانات، الشروط والحلقات، النطاق والدوال، دوال المصفوفات، التحكم في DOM والأحداث، وتطبيقات عملية.',
      },
    },
    trackCoveragePoints: {
      en: [
        'Variables (let/const), lexical scope, closures, pure functions, and arrow syntax',
        'Object destructuring, immutable array pipelines (.map, .filter, .reduce), and JSON',
        'DOM querying, event delegation, state-driven rendering, and Web Storage persistence',
        'Microtasks, Promises, async/await error handling, and Fetch API request lifecycles',
      ],
      ar: [
        'المتغيرات (let/const) والنطاق المعجمي والإغلاق (Closures) والدوال السهمية',
        'تفكيك الكائنات ومعالجة المصفوفات بـ map و filter و reduce والتعامل مع JSON',
        'التحكم بشجرة DOM وتفويض الأحداث (Event Delegation) والتخزين في المتصفح',
        'البرمجة غير المتزامنة عبر Promises و async/await وجلب البيانات بـ Fetch API',
      ],
    },
    vsCodeWorkflowSteps: {
      en: [
        'Click in the editor gutter to set red breakpoints and use the Run & Debug panel instead of relying only on console.log.',
        'Open VS Code Integrated Terminal (Ctrl+`) to run standalone scripts directly via node script.js.',
        'Hover over variables and JSDoc hints to catch type mismatches, undefined properties, and missing await keywords early.',
        'Configure ESLint in VS Code so unused variables, unreachable branches, and implicit globals appear immediately.',
      ],
      ar: [
        'ضع نقاط التوقف Breakpoints بجانب أرقام الأسطر واستخدم لوحة Run & Debug لتتبع القيم لحظياً بدلاً من console.log فقط.',
        'افتح الطرفية المدمجة في VS Code عبر (Ctrl+`) لتشغيل ملفات الجافاسكريبت مباشرة بأمر node.',
        'اعتمد على فحص IntelliSense لاكتشاف الأخطاء المبكرة مثل المتغيرات غير المعرّفة أو نسيان await.',
        'فعّل إضافة ESLint لرصد الأخطاء المنطقية والمتغيرات غير المستخدمة أثناء الكتابة.',
      ],
    },
    vsCodeExtensions: [
      {
        id: 'dbaeumer.vscode-eslint',
        name: 'ESLint',
        purpose: {
          en: 'Catches bugs, shadowed variables, and unsafe patterns in JavaScript as you type.',
          ar: 'اكتشاف الأخطاء الشائعة والمتغيرات غير المستخدمة أثناء كتابة كود JavaScript.',
        },
      },
      {
        id: 'esbenp.prettier-vscode',
        name: 'Prettier - Code formatter',
        purpose: {
          en: 'Automatically formats JS expressions, semicolons, and chained array pipelines.',
          ar: 'تنسيق الدوال وسلاسل المصفوفات وتوحيد أسلوب الكود تلقائياً.',
        },
      },
      {
        id: 'usernamehw.errorlens',
        name: 'Error Lens',
        purpose: {
          en: 'Surfaces syntax and lint warnings inline right beside the offending line.',
          ar: 'عرض رسائل الأخطاء والتحذيرات مباشرة بجانب السطر داخل المحرر لتصحيحها فوراً.',
        },
      },
    ],
    vsCodeShortcuts: [
      {
        keys: 'Ctrl + `',
        action: {
          en: 'Toggle VS Code integrated terminal for running node commands',
          ar: 'فتح أو إخفاء الطرفية المدمجة في VS Code لتشغيل أوامر Node',
        },
      },
      {
        keys: 'F5 / F9',
        action: {
          en: 'Toggle breakpoint (F9) and start JS debugger (F5)',
          ar: 'إضافة نقطة توقف (F9) وتشغيل مصحح الأخطاء Debugger (F5)',
        },
      },
      {
        keys: 'F2',
        action: {
          en: 'Safely rename a variable or function across every file reference',
          ar: 'إعادة تسمية المتغير أو الدالة بأمان في جميع مواضع استخدامها',
        },
      },
    ],
  },
  {
    id: 'video-react',
    languageId: 'react',
    title: {
      en: 'React & TypeScript Full Track + VS Code Tooling Masterclass',
      ar: 'الدورة الشاملة لمسار React و TypeScript وأدوات VS Code',
    },
    subtitle: {
      en: 'Watch the complete 8+ hour React & TypeScript + VS Code course inside CodePath before starting the React Graduation Project.',
      ar: 'شاهد الكورس الشامل لمسار React و TypeScript داخل VS Code (أكثر من 8 ساعات) قبل بدء مشروع التخرج.',
    },
    enVideo: {
      videoId: 'gieEQFIfgYc',
      watchUrl: 'https://www.youtube.com/watch?v=gieEQFIfgYc',
      title: {
        en: 'TypeScript & React Full Course for Beginners (freeCodeCamp / Dave Gray · 8h+)',
        ar: 'دورة TypeScript و React الكاملة بالإنجليزية (freeCodeCamp / Dave Gray · 8+ ساعات)',
      },
      creator: 'freeCodeCamp.org · Dave Gray',
      fallbackDurationSeconds: 28800,
      summary: {
        en: 'Complete TypeScript + React masterclass in VS Code: Vite setup, tsconfig rules, interfaces, generics, typed props, useState, useEffect, useReducer, custom hooks, and type-safe UI architecture.',
        ar: 'دورة شاملة في VS Code تجمع TypeScript مع React: تهيئة Vite، إعدادات tsconfig، الواجهات والأنواع العامة، تمرير props الموثقة، وخطافات الحالة والتأثيرات.',
      },
    },
    arVideo: {
      videoId: 'Irl-SwccVUA',
      watchUrl: 'https://www.youtube.com/watch?v=Irl-SwccVUA',
      title: {
        en: 'Complete React Course From Zero to Mastery in Arabic (Saad Al-Sattouf · 17h)',
        ar: 'كورس رياكت كامل من الصفر للاحتراف (سعد السطوف · 17 ساعة)',
      },
      creator: 'Saad Al-Sattouf · سعد السطوف',
      fallbackDurationSeconds: 61200,
      summary: {
        en: 'Extensive 17-hour Arabic React course using VS Code and Vite: component composition, JSX, props, state updates, lists & keys, hooks, API fetching, routing, and real production deployments.',
        ar: 'كورس عربي ضخم لمدة 17 ساعة باستخدام VS Code و Vite: بناء المكونات، JSX، الخصائص، إدارة الحالة، القوائم والمفاتيح، الـ Hooks، الربط مع APIs وبناء مشاريع كاملة.',
      },
    },
    trackCoveragePoints: {
      en: [
        'Strict TypeScript interfaces, union types, discriminated state, and event handler types',
        'Declarative JSX rendering, stable list keys, lifted state, and derived computations',
        'Hooks lifecycle: immutable useState updates, useEffect cleanup, useRef, and custom hooks',
        'Component composition patterns, Context state sharing, and compile-time TSX diagnostics',
      ],
      ar: [
        'واجهات TypeScript الصارمة والأنواع الاتحادية وتوثيق خصائص المكونات وأحداث الإدخال',
        'التصيير التفاعلي بـ JSX والمفاتيح الثابتة للقوائم ورفع الحالة والحسابات المشتقة',
        'دورة حياة Hooks: تحديثات useState غير المتغيرة وتنظيف useEffect وخطافات مخصصة',
        'أنماط تركيب المكونات ومشاركة الحالة عبر Context واكتشاف أخطاء TSX قبل التشغيل',
      ],
    },
    vsCodeWorkflowSteps: {
      en: [
        'Use VS Code built-in TypeScript Language Server (TSServer) to inspect inferred prop types and squiggles before running Vite.',
        'Ctrl+Click any imported component or hook name to navigate immediately across src/components and src/hooks.',
        'Watch the Problems panel (Ctrl+Shift+M) after refactors to fix every broken prop signature workspace-wide.',
        'Use Auto-Import quick fixes (Ctrl+.) to import React hooks and local TypeScript interfaces cleanly.',
      ],
      ar: [
        'اعتمد على محرك TypeScript المدمج في VS Code لقراءة الأنواع المستنتجة وكشف أخطاء الـ Props قبل تشغيل Vite.',
        'اضغط Ctrl+Click على أي مكون أو Hook مستورد للانتقال فوراً إلى ملف تعريفه.',
        'راقب تبويب Problems عبر (Ctrl+Shift+M) بعد أي تعديل لضمان عدم كسر أي مكون آخر في المشروع.',
        'استخدم اختصار الإصلاح السريع (Ctrl+.) لاستيراد Hooks والواجهات تلقائياً.',
      ],
    },
    vsCodeExtensions: [
      {
        id: 'dsznajder.es7-react-js-snippets',
        name: 'ES7+ React/Redux/React-Native snippets',
        purpose: {
          en: 'Quickly scaffolds typed React function components and hook imports.',
          ar: 'توليد قوالب مكونات React والـ Hooks بسرعة وبصيغة TypeScript نظيفة.',
        },
      },
      {
        id: 'bradlc.vscode-tailwindcss',
        name: 'Tailwind CSS IntelliSense',
        purpose: {
          en: 'Autocompletes utility classes, previews exact CSS output, and warns on conflicts.',
          ar: 'إكمال تلقائي لفئات Tailwind داخل className مع عرض كود CSS الفعلي.',
        },
      },
      {
        id: 'yoavbls.pretty-ts-errors',
        name: 'Pretty TypeScript Errors',
        purpose: {
          en: 'Translates nested TypeScript/JSX type mismatch errors into readable diagnostics.',
          ar: 'تبسيط رسائل أخطاء TypeScript المعقدة داخل VS Code إلى صيغة سهلة القراءة.',
        },
      },
    ],
    vsCodeShortcuts: [
      {
        keys: 'Ctrl + .',
        action: {
          en: 'Open Quick Fix menu to auto-import hooks or implement interface props',
          ar: 'فتح قائمة الإصلاح السريع لاستيراد الـ Hooks أو إكمال خصائص الواجهة',
        },
      },
      {
        keys: 'Ctrl + Shift + M',
        action: {
          en: 'Open Problems drawer showing all TypeScript & ESLint errors',
          ar: 'فتح لوحة المشاكل لعرض كل أخطاء TypeScript في المشروع',
        },
      },
      {
        keys: 'Ctrl + P',
        action: {
          en: 'Quickly jump between .tsx components and .ts data modules',
          ar: 'التنقل السريع بين ملفات المكونات .tsx ووحدات البيانات .ts',
        },
      },
    ],
  },
  {
    id: 'video-backend',
    languageId: 'backend',
    title: {
      en: 'Backend API & SQL Full Track + VS Code Server Masterclass',
      ar: 'الدورة الشاملة لمسار Backend وقواعد البيانات داخل VS Code',
    },
    subtitle: {
      en: 'Watch the complete 3+ hour Node.js, Express & Backend VS Code course inside CodePath before starting the Backend Graduation Project.',
      ar: 'شاهد الكورس الشامل لبناء الخوادم وقواعد البيانات والعمل في VS Code (3+ ساعات) قبل بدء مشروع التخرج.',
    },
    enVideo: {
      videoId: 'Oe421EPjeBE',
      watchUrl: 'https://www.youtube.com/watch?v=Oe421EPjeBE',
      title: {
        en: 'Node.js and Express.js Full Course (freeCodeCamp / John Smilga · 8h 16m)',
        ar: 'دورة Node.js و Express.js الكاملة بالإنجليزية (freeCodeCamp / John Smilga · 8 ساعات و16 دقيقة)',
      },
      creator: 'freeCodeCamp.org · John Smilga',
      fallbackDurationSeconds: 29760,
      summary: {
        en: 'Full backend engineering workflow in VS Code: Node runtime, Express routers, middleware chains, REST API CRUD endpoints, error handling, JWT authentication, environment secrets, and database integration.',
        ar: 'شرح متكامل لهندسة الخادم في VS Code: بيئة Node.js، مسارات Express، سلاسل Middleware، نقاط نهاية REST CRUD، معالجة الأخطاء، توثيق JWT، متغيرات البيئة، وقواعد البيانات.',
      },
    },
    arVideo: {
      videoId: 'LG7ff9TVWjM',
      watchUrl: 'https://www.youtube.com/watch?v=LG7ff9TVWjM',
      title: {
        en: 'Node.js & Express Backend Full Course in 3 Hours — Arabic (Tarmeez Academy)',
        ar: 'كورس Node.js و Express وبناء APIs كامل في 3 ساعات (أكاديمية ترميز)',
      },
      creator: 'Tarmeez Academy · أكاديمية ترميز',
      fallbackDurationSeconds: 10800,
      summary: {
        en: 'Comprehensive 3-hour Arabic backend masterclass in VS Code covering Express server setup, routing, JSON request parsing, HTTP status codes, CRUD API design, database persistence, and endpoint testing.',
        ar: 'دورة عربية شاملة لمدة 3 ساعات في VS Code لبناء خادم Express، التوجيه، معالجة طلبات JSON، رموز حالة HTTP، تصميم واجهات CRUD، الربط بقاعدة البيانات، واختبار الطلبات.',
      },
    },
    trackCoveragePoints: {
      en: [
        'Client-Server HTTP request/response anatomy, headers, JSON payloads, and status codes',
        'Express routing, ordered middleware pipelines (express.json, auth, error handler)',
        'Relational SQL modeling: PRIMARY/FOREIGN KEY constraints, JOINs, indexes, and aggregations',
        'Parameterized queries ($1, $2) against SQL injection, password hashing, and .env secrets',
      ],
      ar: [
        'بنية طلبات واستجابات HTTP والترويسات وبيانات JSON ورموز الحالة (200/201/400/401/404/500)',
        'توجيه Express وترتيب طبقات Middleware لتحليل الطلبات والتحقق والتقاط الأخطاء',
        'تصميم قواعد البيانات العلائقية SQL: المفاتيح الأساسية والأجنبية والربط JOIN والفهارس',
        'الاستعلامات المعلمية لمنع حقن SQL وتشفير كلمات المرور وحماية أسرار .env',
      ],
    },
    vsCodeWorkflowSteps: {
      en: [
        'Keep .env in .gitignore and expose only placeholders in .env.example while inspecting environment loading in server.ts.',
        'Run your API server in VS Code split terminal alongside an HTTP client tab (REST Client .http file or Thunder Client) to test POST/PATCH/DELETE payloads.',
        'Attach the VS Code Node debugger to pause inside Express route handlers and inspect req.params, req.body, and SQL query parameters.',
        'Use SQLTools inside VS Code sidebar to verify table schemas, foreign keys, and live query plans.',
      ],
      ar: [
        'احفظ ملف .env خارج Git عبر .gitignore ووفّر فقط القالب في .env.example وتحقق من تحميل المتغيرات في الخادم.',
        'شغّل الخادم في الطرفية المدمجة بجانب أداة REST Client أو Thunder Client داخل VS Code لاختبار طلبات GET/POST/PATCH/DELETE.',
        'استخدم مصحح Node Debugger في VS Code لإيقاف التنفيذ داخل المسارات وفحص req.params و req.body ونتائج الاستعلام.',
        'اعرض الجداول والعلاقات داخل VS Code عبر إضافة SQLTools للتأكد من سلامة المفاتيح والفهارس.',
      ],
    },
    vsCodeExtensions: [
      {
        id: 'humao.rest-client',
        name: 'REST Client',
        purpose: {
          en: 'Send raw GET/POST/PATCH/DELETE HTTP requests directly from .http files inside VS Code.',
          ar: 'إرسال طلبات HTTP مباشرة من ملفات .http داخل VS Code ومشاهدة الرؤوس والـ JSON.',
        },
      },
      {
        id: 'mtxr.sqltools',
        name: 'SQLTools',
        purpose: {
          en: 'Browse database tables, run parameterized SQL queries, and inspect schemas from the sidebar.',
          ar: 'تصفح الجداول وتشغيل استعلامات SQL وفحص المخططات مباشرة من الشريط الجانبي.',
        },
      },
      {
        id: 'mikestead.dotenv',
        name: 'DotENV',
        purpose: {
          en: 'Provides syntax highlighting and validation for .env and .env.example config files.',
          ar: 'تلوين وتنسيق ملفات متغيرات البيئة .env و .env.example وتجنب أخطاء الصياغة.',
        },
      },
    ],
    vsCodeShortcuts: [
      {
        keys: 'Ctrl + Shift + 5',
        action: {
          en: 'Split integrated terminal to run server logs next to curl/db commands',
          ar: 'تقسيم الطرفية المدمجة لتشغيل الخادم بجانب أوامر الاختبار',
        },
      },
      {
        keys: 'Ctrl + Alt + R',
        action: {
          en: 'Send active HTTP request from a .http file in VS Code REST Client',
          ar: 'إرسال طلب HTTP المحدد مباشرة عبر إضافة REST Client',
        },
      },
      {
        keys: 'Ctrl + Shift + P',
        action: {
          en: 'Open Command Palette to attach Node.js debugger or inspect database connections',
          ar: 'فتح لوحة الأوامر لربط مصحح Node أو إدارة اتصال قاعدة البيانات',
        },
      },
    ],
  },
];

export function getTrackVideoForLanguage(languageId: string): TrackVideoSpec | undefined {
  return trackVideos.find((v) => v.languageId === languageId);
}
