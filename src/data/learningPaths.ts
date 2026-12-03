import { LocalizedText } from './types';

export type GoalPathId =
  | 'all'
  | 'frontend-fundamentals'
  | 'ui-responsive'
  | 'js-apis'
  | 'a11y-performance'
  | 'fullstack-deploy';

export type VisualizerId = 'box-model' | 'event-loop' | 'http-lifecycle';

export type FlashcardCategory =
  | 'js-arrays-async'
  | 'css-layout-specificity'
  | 'react-typescript'
  | 'http-apis'
  | 'browser-dom-a11y';

export interface LearningPathSpec {
  id: GoalPathId;
  code: string;
  title: LocalizedText;
  summary: LocalizedText;
  outcome: LocalizedText;
  targetLanguages: string[];
  chapterIds: string[];
  recommendedBugHunts: string[];
  recommendedMiniProjects: string[];
  recommendedVisualizers: VisualizerId[];
  recommendedFlashcardCategory: FlashcardCategory | 'all';
}

export const learningPaths: LearningPathSpec[] = [
  {
    id: 'all',
    code: 'PATH-00',
    title: {
      en: 'Complete Curriculum Mastery',
      ar: 'المسار الشامل الكامل',
    },
    summary: {
      en: 'Follow all 5 sequential languages, 32 chapters, and 5 graduation projects from HTML5 through Backend & SQL.',
      ar: 'اتبع المسار التسلسلي الكامل عبر 5 لغات و 32 شابتراً و 5 مشاريع تخرج من HTML5 حتى الخادم وقواعد البيانات.',
    },
    outcome: {
      en: 'Full-stack fluency across markup, layout, client logic, React + TypeScript, and APIs.',
      ar: 'إتقان متكامل لبنية الويب والتنسيق ومنطق المتصفح و React و APIs وقواعد البيانات.',
    },
    targetLanguages: ['html', 'css', 'javascript', 'react', 'backend'],
    chapterIds: [],
    recommendedBugHunts: ['bug-html-semantics', 'bug-flexbox-nav', 'bug-counter-form', 'bug-async-fetch'],
    recommendedMiniProjects: ['proj-semantic-article', 'proj-todo-storage', 'proj-fetch-widget', 'proj-responsive-nav'],
    recommendedVisualizers: ['box-model', 'event-loop', 'http-lifecycle'],
    recommendedFlashcardCategory: 'all',
  },
  {
    id: 'frontend-fundamentals',
    code: 'PATH-01',
    title: {
      en: 'Frontend Fundamentals',
      ar: 'أساسيات تطوير الواجهات',
    },
    summary: {
      en: 'Focus on semantic HTML5 structure, CSS core styling, DOM events, and local browser state.',
      ar: 'ركّز على بنية HTML5 الدلالية، أساسيات CSS، أحداث DOM، وحفظ البيانات في المتصفح.',
    },
    outcome: {
      en: 'Build accessible semantic pages powered by clean DOM JavaScript.',
      ar: 'بناء صفحات دلالية متاحة وتفاعلية باستخدام JavaScript النظيفة.',
    },
    targetLanguages: ['html', 'css', 'javascript'],
    chapterIds: [
      'html-ch-01',
      'html-ch-02',
      'html-ch-03',
      'html-ch-04',
      'html-ch-05',
      'html-ch-09',
      'css-ch-01',
      'css-ch-02',
      'js-ch-01',
      'js-ch-03',
    ],
    recommendedBugHunts: ['bug-html-doc-foundation', 'bug-html-semantics', 'bug-counter-form', 'bug-a11y-modal'],
    recommendedMiniProjects: ['proj-html-starter-bio', 'proj-semantic-article', 'proj-todo-storage'],
    recommendedVisualizers: ['box-model'],
    recommendedFlashcardCategory: 'browser-dom-a11y',
  },
  {
    id: 'ui-responsive',
    code: 'PATH-02',
    title: {
      en: 'UI & Responsive Design',
      ar: 'تصميم الواجهات والتجاوب',
    },
    summary: {
      en: 'Master specificity, border-box sizing, Flexbox alignment, CSS Grid layouts, and viewport breakpoints.',
      ar: 'أتقن أولوية المحددات، نموذج الصندوق، Flexbox، شبكات CSS Grid، واستعلامات الشاشة المتجاوبة.',
    },
    outcome: {
      en: 'Engineer multi-device layouts without overflow, collapsed sticky bars, or specificity wars.',
      ar: 'تصميم واجهات متجاوبة لكل الشاشات دون تداخل أو أخطاء تموضع.',
    },
    targetLanguages: ['html', 'css'],
    chapterIds: [
      'html-ch-03',
      'html-ch-06',
      'html-ch-08',
      'css-ch-01',
      'css-ch-02',
      'css-ch-03',
      'css-ch-04',
      'css-ch-05',
    ],
    recommendedBugHunts: ['bug-css-box-specificity', 'bug-flexbox-nav', 'bug-grid-sticky'],
    recommendedMiniProjects: ['proj-css-card-system', 'proj-responsive-nav'],
    recommendedVisualizers: ['box-model'],
    recommendedFlashcardCategory: 'css-layout-specificity',
  },
  {
    id: 'js-apis',
    code: 'PATH-03',
    title: {
      en: 'JavaScript & APIs',
      ar: 'برمجة JavaScript والـ APIs',
    },
    summary: {
      en: 'Deep dive into ES6 array transforms, Event Loop microtasks, async/await, res.ok guards, and React hooks.',
      ar: 'تعمق في دوال المصفوفات، حلقة الأحداث Event Loop، البرمجة غير المتزامنة، و Fetch API.',
    },
    outcome: {
      en: 'Write resilient asynchronous interfaces that handle slow networks and HTTP failures cleanly.',
      ar: 'كتابة واجهات غير متزامنة موثوقة تتعامل بذكاء مع البطء وأخطاء الشبكة.',
    },
    targetLanguages: ['javascript', 'react'],
    chapterIds: [
      'js-ch-01',
      'js-ch-02',
      'js-ch-03',
      'js-ch-04',
      'js-ch-05',
      'react-ch-02',
      'react-ch-03',
      'react-ch-05',
    ],
    recommendedBugHunts: ['bug-js-arrays-logic', 'bug-counter-form', 'bug-async-fetch', 'bug-react-props-state'],
    recommendedMiniProjects: ['proj-todo-storage', 'proj-react-task-board', 'proj-fetch-widget', 'proj-debounced-search'],
    recommendedVisualizers: ['event-loop', 'http-lifecycle'],
    recommendedFlashcardCategory: 'js-arrays-async',
  },
  {
    id: 'a11y-performance',
    code: 'PATH-04',
    title: {
      en: 'Accessibility & Performance',
      ar: 'إتاحة الوصول والأداء',
    },
    summary: {
      en: 'Audit semantic landmarks, form labels, WCAG contrast, keyboard focus states, and debounced rendering.',
      ar: 'راجع المعالم الدلالية، تسميات النماذج، تباين الألوان، التركيز عبر لوحة المفاتيح، وتهدئة البحث.',
    },
    outcome: {
      en: 'Ship inclusive, keyboard-friendly interfaces with crisp Lighthouse/A11y hygiene.',
      ar: 'إطلاق واجهات شاملة وسريعة الاستجابة ومطابقة لمعايير إتاحة الوصول.',
    },
    targetLanguages: ['html', 'css', 'javascript'],
    chapterIds: [
      'html-ch-03',
      'html-ch-06',
      'html-ch-09',
      'html-ch-10',
      'html-ch-11',
      'css-ch-01',
      'css-ch-05',
      'js-ch-05',
    ],
    recommendedBugHunts: ['bug-html-semantics', 'bug-a11y-modal', 'bug-flexbox-nav'],
    recommendedMiniProjects: ['proj-semantic-article', 'proj-responsive-nav', 'proj-debounced-search'],
    recommendedVisualizers: ['box-model'],
    recommendedFlashcardCategory: 'browser-dom-a11y',
  },
  {
    id: 'fullstack-deploy',
    code: 'PATH-05',
    title: {
      en: 'Full-Stack & Deployment Basics',
      ar: 'أساسيات الخادم والنشر المتكامل',
    },
    summary: {
      en: 'Connect typed React frontends to Express APIs, middleware, parameterized SQL ($1), and health probes.',
      ar: 'اربط واجهات React بمسارات Express والوسيط واستعلامات SQL المحمية بـ $1 ونقاط الفحص.',
    },
    outcome: {
      en: 'Design secure end-to-end data flows with proper HTTP status codes and env secrets.',
      ar: 'بناء تدفق بيانات متكامل بين العميل والخادم وقاعدة البيانات بأمان كامل.',
    },
    targetLanguages: ['react', 'backend'],
    chapterIds: [
      'react-ch-01',
      'react-ch-04',
      'react-ch-05',
      'backend-ch-01',
      'backend-ch-02',
      'backend-ch-03',
      'backend-ch-04',
      'backend-ch-05',
    ],
    recommendedBugHunts: ['bug-react-effect-async', 'bug-http-crud', 'bug-sql-injection'],
    recommendedMiniProjects: ['proj-react-task-board', 'proj-fetch-widget', 'proj-express-sql-api'],
    recommendedVisualizers: ['http-lifecycle', 'event-loop'],
    recommendedFlashcardCategory: 'http-apis',
  },
];

export function getLearningPathById(id: string | undefined): LearningPathSpec {
  return learningPaths.find((p) => p.id === id) ?? learningPaths[0];
}
