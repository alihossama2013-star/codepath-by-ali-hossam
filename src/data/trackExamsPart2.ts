import { TrackExamQuestion } from './types';

export const reactTrackExamQuestions: TrackExamQuestion[] = [
  {
    id: 'react-exam-01',
    languageId: 'react',
    topicTag: { en: 'TypeScript Interfaces & Unions', ar: 'واجهات TypeScript والأنواع الاتحادية' },
    difficulty: 'applied',
    codeSnippet: `type AsyncState<T> =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; data: T };`,
    question: {
      en: 'Why is this discriminated union pattern superior to `{ loading: boolean; error?: string; data?: T }`?',
      ar: 'لماذا يتفوق نمط Discriminated Union هذا على كتابة `{ loading: boolean; error?: string; data?: T }`؟',
    },
    options: [
      { en: 'It prevents impossible states (like loading: true AND error set at the same time) and narrows TypeScript automatically inside switch(state.status)', ar: 'يمنع الحالات المستحيلة منطقياً (مثل تزامن loading: true مع error) ويمكّن TypeScript من تضييق النوع تلقائياً داخل switch(state.status)' },
      { en: 'Unions automatically cache API calls in React', ar: 'الأنواع الاتحادية تخزن طلبات API مؤقتاً' },
      { en: 'It converts runtime objects into immutable frozen arrays', ar: 'يحوّل الكائنات إلى مصفوفات مجمدة في وقت التشغيل' },
      { en: 'Optional booleans are disallowed in tsconfig strict mode', ar: 'القيم الاختيارية ممنوعة في الوضع الصارم' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Discriminated unions make invalid states unrepresentable at compile time: inside `if (state.status === "ready")`, `state.data` is guaranteed to exist without `!` non-null assertions.',
      ar: 'تمنع الأنواع المميزة وجود حالات متعارضة وتضمن وجود state.data بأمان تام عند فحص state.status في وقت الترجمة.',
    },
  },
  {
    id: 'react-exam-02',
    languageId: 'react',
    topicTag: { en: 'React State Batching & Functional Updates', ar: 'التحديث الدالي لحالة useState' },
    difficulty: 'debug',
    codeSnippet: `const [count, setCount] = useState(0);
function addThree() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}`,
    question: {
      en: 'When count is 0 and addThree() executes once, what value does count render next, and how do you fix it?',
      ar: 'إذا كانت count صفراً وتم استدعاء addThree() مرة واحدة، كم تصبح count في العرض التالي وكيف تصلح الكود؟',
    },
    options: [
      { en: 'Renders 3 immediately', ar: 'تصبح 3 فوراً' },
      { en: 'Renders 1 because all three calls read the same stale snapshot (0 + 1); fix with functional updates `setCount((prev) => prev + 1)`', ar: 'تصبح 1 فقط لأن الاستدعاءات الثلاثة تقرأ نفس القيمة القديمة (0+1)؛ والحل استخدام التحديث الدالي `setCount(prev => prev + 1)`' },
      { en: 'Throws an infinite re-render error', ar: 'يطلق خطأ إعادة تصيير لانهائية' },
      { en: 'Renders 2 because React skips the middle update', ar: 'تصبح 2 لأن React يتجاهل التحديث الأوسط' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Inside a single render’s event handler, `count` stays fixed until the next render. Passing an updater function `(prev) => prev + 1` queues updates sequentially on the latest state.',
      ar: 'تبقى قيمة المتغير ثابتة طوال دورة العرض الحالية؛ تمرير دالة التحديث `(prev) => prev + 1` يضمن البناء على أحدث قيمة مخزنة في الطابور.',
    },
  },
  {
    id: 'react-exam-03',
    languageId: 'react',
    topicTag: { en: 'List Keys & Reconciliation', ar: 'مفاتيح القوائم وإعادة التصيير' },
    difficulty: 'debug',
    codeSnippet: `{tasks.map((task, index) => (
  <TaskRow key={index} task={task} />
))}`,
    question: {
      en: 'Why does using the array index as `key` break component state (like checkboxes or text inputs) when a new item is prepended or deleted at the top of `tasks`?',
      ar: 'لماذا يسبب استخدام فهرس المصفوفة `index` كمفتاح `key` خللاً في حالة الحقول عند إضافة عنصر أو حذفه من بداية القائمة؟',
    },
    options: [
      { en: 'React ties DOM/state identity to the key; prepending shifts every item’s index, causing React to attach old row state (index 0) to the wrong new task!', ar: 'يربط React حالة المكون بالمفتاح key؛ وعند إضافة عنصر للأعلى تتزحزح الفهارس فتنتقل حالة الإدخال القديمة للعنصر الخطأ' },
      { en: 'Array indices are not valid numbers in JSX', ar: 'الأرقام غير صالحة كمفاتيح في JSX' },
      { en: 'Using key={index} stops onClick handlers from firing', ar: 'يوقف key={index} عمل أزرار onClick' },
      { en: 'key={index} forces React to re-fetch from the API', ar: 'يجبر React على إعادة طلب البيانات' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Keys must be stable, unique record IDs (e.g., `key={task.id}`). Index keys only work safely if the list is completely static and never reordered, filtered, or prepended.',
      ar: 'يجب أن يكون المفتاح معرّفاً ثابتاً وفريداً مثل `task.id`، لأن تغير الفهرس يخلط الحالة الداخلية بين الصفوف.',
    },
  },
  {
    id: 'react-exam-04',
    languageId: 'react',
    topicTag: { en: 'Derived State vs Redundant State', ar: 'الحالة المشتقة مقابل تكرار State' },
    difficulty: 'synthesis',
    codeSnippet: `const [items, setItems] = useState<CartItem[]>([]);
// Approach A: store filteredItems in a second useState + sync with useEffect
// Approach B: const filteredItems = items.filter(...);`,
    question: {
      en: 'Why is Approach B (computing `filteredItems` directly during render, or with useMemo if expensive) vastly preferred over Approach A?',
      ar: 'لماذا يُعد الأسلوب B (حساب `filteredItems` مباشرة أثناء التصيير) أفضل هندسياً من تخزينها في useState ثانٍ مع useEffect؟',
    },
    options: [
      { en: 'Derived values stay 100% in sync with zero extra render cycles, zero stale-effect bugs, and half the state complexity', ar: 'تبقى القيمة المشتقة متزامنة 100% بدون دورة تصيير إضافية أو أخطاء تأخر useEffect وببساطة أكبر' },
      { en: 'useState cannot hold arrays of objects', ar: 'لا يستطيع useState تخزين مصفوفة كائنات' },
      { en: 'Approach A runs faster on large arrays', ar: 'الأسلوب A أسرع في المصفوفات الكبيرة' },
      { en: 'filter() throws an error inside useEffect', ar: 'تطلق filter() خطأ داخل useEffect' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'If value X can be computed from existing state/props, do NOT mirror it into a second useState! Computing during render eliminates synchronization drift and extra re-renders.',
      ar: 'أي قيمة يمكن اشتقاقها من state أو props لا يجب تخزينها في state منفصل؛ حسابها أثناء العرض يمنع عدم التزامن.',
    },
  },
  {
    id: 'react-exam-05',
    languageId: 'react',
    topicTag: { en: 'Immutable State Updates', ar: 'تحديث الكائنات والمصفوفات دون تعديل مباشر' },
    difficulty: 'debug',
    codeSnippet: `const [todos, setTodos] = useState([{ id: 1, done: false }]);
function toggleFirst() {
  todos[0].done = !todos[0].done;
  setTodos(todos);
}`,
    question: {
      en: 'Why does React ignore `setTodos(todos)` and fail to re-render the UI?',
      ar: 'لماذا يتجاهل React استدعاء `setTodos(todos)` ولا يعيد رسم الواجهة؟',
    },
    options: [
      { en: 'React compares state by Object.is reference identity—since the same mutated array reference is passed back, React thinks nothing changed', ar: 'يقارن React الحالة بمرجع الذاكرة عبر Object.is؛ وبما أن المرجع لم يتغير بعد التعديل المباشر يظن React أن الحالة مطابقة ولا يعيد الرسم' },
      { en: 'setTodos only runs inside async functions', ar: 'يعمل setTodos داخل async فقط' },
      { en: 'Booleans cannot flip inside arrays', ar: 'لا يمكن عكس القيم المنطقية داخل المصفوفات' },
      { en: 'TypeScript blocks array indexing inside React', ar: 'يمنع TypeScript الفهرسة داخل React' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Always produce a new array/object reference: `setTodos(prev => prev.map((t, i) => i === 0 ? { ...t, done: !t.done } : t))`.',
      ar: 'يجب إنشاء مرجع جديد عبر map/filter/spread: مثل `prev.map(...)` ليلاحظ React تغير الحالة ويعيد التصيير.',
    },
  },
  {
    id: 'react-exam-06',
    languageId: 'react',
    topicTag: { en: 'useEffect Cleanup & StrictMode', ar: 'تنظيف useEffect و StrictMode' },
    difficulty: 'applied',
    codeSnippet: `useEffect(() => {
  const id = setInterval(() => setTick((t) => t + 1), 1000);
  return () => clearInterval(id);
}, []);`,
    question: {
      en: 'In React development StrictMode, React intentionally mounts -> unmounts -> remounts effects once. How does returning `() => clearInterval(id)` expose bugs if forgotten?',
      ar: 'في وضع StrictMode أثناء التطوير، يشغّل React التأثير ثم ينظفه ثم يعيد تشغيله. ماذا يحدث إذا نسيت إرجاع `() => clearInterval(id)`؟',
    },
    options: [
      { en: 'Two concurrent intervals run at once, ticking twice per second (proving you leaked a subscription/timer on unmount)', ar: 'يعمل مؤقتان معاً في الوقت نفسه فيتضاعف العداد مرتين كل ثانية، مما يكشف تسرباً حقيقياً عند إزالة المكون' },
      { en: 'StrictMode blocks setInterval completely', ar: 'يمنع StrictMode تشغيل setInterval' },
      { en: 'The cleanup function only runs on browser tab close', ar: 'تعمل دالة التنظيف فقط عند إغلاق التبويب' },
      { en: 'Missing cleanup causes a TypeScript compiler error', ar: 'نسيان التنظيف يوقف ترجمة TypeScript' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'StrictMode double-invocation is specifically designed to catch missing effect cleanups (timers, WebSockets, event listeners, AbortControllers) before production.',
      ar: 'التشغيل المزدوج في StrictMode أداة مقصودة لكشف تسرب المؤقتات أو المستمعات أو الطلبات قبل النشر.',
    },
  },
  {
    id: 'react-exam-07',
    languageId: 'react',
    topicTag: { en: 'useEffect Dependency Stale Closure', ar: 'توابع الاعتماديات والتغلق القديم' },
    difficulty: 'debug',
    codeSnippet: `useEffect(() => {
  const timer = setTimeout(() => {
    saveDraft(formText);
  }, 1500);
  return () => clearTimeout(timer);
}, []); // <-- eslint-plugin-react-hooks warns here`,
    question: {
      en: 'What bug happens if the empty `[]` dependency array is kept despite `formText` changing while the user types?',
      ar: 'ما الخطأ الذي يقع إذا أبقينا مصفوفة الاعتماديات فارغة `[]` بينما يتغير `formText` مع كتابة المستخدم؟',
    },
    options: [
      { en: 'The effect never re-schedules on edits and saveDraft always sees the initial empty formText via stale closure; `[formText]` fixes both', ar: 'لا يُعاد جدولة المؤقت وتقرأ saveDraft القيمة الابتدائية الفارغة دائماً بسبب الإغلاق القديم؛ إضافة `[formText]` تحل المشكلة' },
      { en: 'The component crashes after 1500ms', ar: 'ينهار المكون بعد 1.5 ثانية' },
      { en: 'useEffect automatically tracks reactive values without arrays', ar: 'يتتبع useEffect كل القيم تلقائياً بدون المصفوفة' },
      { en: 'Adding [formText] causes an infinite loop even though saveDraft doesn’t call setFormText', ar: 'إضافة formText تسبب حلقة لانهائية حتى بدون تعديل الحالة' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Never silence `exhaustive-deps` warnings blindly! Including `[formText]` clears the previous timeout and schedules `saveDraft` with the freshest text.',
      ar: 'لا تتجاهل تحذيرات مصفوفة الاعتماديات؛ إدراج `[formText]` يلغي المؤقت القديم ويعيد جدولته بأحدث نص.',
    },
  },
  {
    id: 'react-exam-08',
    languageId: 'react',
    topicTag: { en: 'VS Code TypeScript Diagnostics', ar: 'فحص أنواع TSX في VS Code' },
    difficulty: 'applied',
    codeSnippet: `interface ButtonProps {
  variant?: 'primary' | 'secondary';
  onClick: () => void;
  children: React.ReactNode;
}`,
    question: {
      en: 'In VS Code, what immediate developer benefit do you get when writing `<ActionButton varient="primary" />` against this TypeScript interface?',
      ar: 'في VS Code، ما الفائدة المباشرة التي تحصل عليها بمجرد كتابة `<ActionButton varient="primary" />` مع هذه الواجهة؟',
    },
    options: [
      { en: 'TSServer underlines `varient` (typo) AND flags missing required `onClick`/`children` inline with red squiggles before ever running the browser', ar: 'يكتشف خادم TypeScript خطأ الهجاء في `varient` ونقص `onClick` و `children` فوراً بخطوط حمراء داخل المحرر قبل فتح المتصفح' },
      { en: 'VS Code compiles TSX directly to raw SQL', ar: 'يترجم VS Code كود TSX إلى SQL' },
      { en: 'variant silently falls back to "secondary" without warning', ar: 'يتحول variant تلقائياً إلى secondary دون تنبيه' },
      { en: 'TypeScript removes unused props only at runtime', ar: 'يعمل فحص الواجهات في المتصفح وقت التشغيل فقط' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Strict TypeScript prop contracts give VS Code instant autocomplete (`Ctrl+Space`), typo rejection, and safe workspace-wide refactoring (`F2`).',
      ar: 'عقود Props الصارمة في TypeScript تمنح VS Code إكمالاً تلقائياً فورياً وصيداً مبكراً لأخطاء الكتابة والخصائص المفقودة.',
    },
  },
  {
    id: 'react-exam-09',
    languageId: 'react',
    topicTag: { en: 'Controlled vs Uncontrolled Inputs', ar: 'الحقول المتحكم بها مقابل غير المتحكم بها' },
    difficulty: 'applied',
    question: {
      en: 'What makes a React `<input value={email} onChange={(e) => setEmail(e.target.value)} />` "controlled", and why do you choose it when live validation or instant Reset is needed?',
      ar: 'ما الذي يجعل حقل `<input value={email} onChange={...} />` متحكماً به (Controlled)، ومتى نفضله؟',
    },
    options: [
      { en: 'React state is the single source of truth for the input’s display value, enabling instant formatting, live error indicators, disabled Submit buttons, and programmatic clearing', ar: 'حالة React هي المصدر الوحيد لقيمة الحقل؛ مما يتيح التحقق الفوري وتعطيل زر الإرسال ومسح الحقول برمجياً بدقة' },
      { en: 'Uncontrolled inputs cannot fire onSubmit events', ar: 'الحقول غير المتحكم بها لا تطلق حدث الإرسال' },
      { en: 'Controlled inputs store passwords automatically in Context', ar: 'تخزن الحقول المتحكم بها كلمات المرور في Context تلقائياً' },
      { en: 'Controlled inputs never cause re-renders on keystrokes', ar: 'لا تسبب الحقول المتحكم بها أي إعادة تصيير أثناء الكتابة' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Controlled inputs tie `value` strictly to state (`onChange` updates state); uncontrolled inputs (`defaultValue` + `ref`/`FormData`) suit simple one-shot forms where live per-keystroke feedback isn’t required.',
      ar: 'الحقل المتحكم به يربط قيمة العرض بحالة React مباشرة عند كل ضغطة، بينما غير المتحكم به يناسب النماذج البسيطة التي تُقرأ عند الإرسال فقط.',
    },
  },
  {
    id: 'react-exam-10',
    languageId: 'react',
    topicTag: { en: 'Rules of Hooks', ar: 'قواعد استدعاء الـ Hooks' },
    difficulty: 'debug',
    codeSnippet: `function Profile({ userId }: { userId: string | null }) {
  if (!userId) return <p>Select a user</p>;
  const [user, setUser] = useState(null);
  return <div>{userId}</div>;
}`,
    question: {
      en: 'Why does React forbid calling `useState` AFTER `if (!userId) return ...`?',
      ar: 'لماذا يمنع React استدعاء `useState` بعد جملة `if (!userId) return` الشرطية؟',
    },
    options: [
      { en: 'React relies on hooks being called in the EXACT same top-level order every render to match internal hook state slots—conditional hooks shift slot indices and corrupt state', ar: 'يعتمد React على استدعاء الـ Hooks بنفس الترتيب الدقيق في كل تصيير لمطابقة مواقع الذاكرة الداخلية؛ وضع شرط يكسر الترتيب' },
      { en: 'TypeScript forbids JSX before const declarations', ar: 'يمنع TypeScript كتابة JSX قبل تعريف المتغيرات' },
      { en: 'useState cannot accept null as initial state', ar: 'لا يقبل useState القيمة null' },
      { en: 'Because return statements wipe localStorage', ar: 'لأن return تمسح localStorage' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Call ALL hooks unconditionally at the very top of your component (or custom hook), BEFORE any early return statements.',
      ar: 'يجب استدعاء جميع الـ Hooks في أعلى المكون دائماً قبل أي جمل شرطية أو return مبكر.',
    },
  },
  {
    id: 'react-exam-11',
    languageId: 'react',
    topicTag: { en: 'Typed Event Handlers in TSX', ar: 'أنواع الأحداث في TypeScript' },
    difficulty: 'applied',
    codeSnippet: `function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
  setQuery(e.target.value);
}`,
    question: {
      en: 'Why type `e` as `React.ChangeEvent<HTMLInputElement>` rather than `any`?',
      ar: 'لماذا نكتب النوع `React.ChangeEvent<HTMLInputElement>` للمعامل e بدلاً من `any`؟',
    },
    options: [
      { en: 'It proves at compile time that e.target is an <input> (safely exposing .value, .checked, .selectionStart) and flags mismatches if attached to a <select> or <button>', ar: 'يثبت وقت الترجمة أن الهدف عنصر <input> فيكشف .value و .checked بأمان وينبهك إذا ربطت الدالة بـ <select> أو <button> بالخطأ' },
      { en: 'any breaks event bubbling in Vite', ar: 'استخدام any يعطل صعود الأحداث في Vite' },
      { en: 'React strips event types from production bundles unless explicitly typed', ar: 'يحذف React الأحداث في الإنتاج بدون هذا النوع' },
      { en: 'ChangeEvent<HTMLInputElement> prevents form reloads automatically', ar: 'يمنع إعادة تحميل النموذج تلقائياً' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Specific DOM element generics (`HTMLInputElement`, `HTMLFormElement`, `HTMLButtonElement`) give full VS Code IntelliSense and catch wrong-element wiring immediately.',
      ar: 'تحديد نوع العنصر الدقيق يمنح إكمالاً ذكياً لخصائصه ويمنع توصيل الدالة بعنصر DOM خاطئ.',
    },
  },
  {
    id: 'react-exam-12',
    languageId: 'react',
    topicTag: { en: 'Lifting State Up vs Context', ar: 'رفع الحالة مقابل استخدام Context' },
    difficulty: 'synthesis',
    question: {
      en: 'Two sibling panels (<FilterBar> and <ProductGrid>) inside <CatalogPage> need to share `searchQuery`. Should you reach for React Context immediately or lift state to <CatalogPage>?',
      ar: 'يحتاج مكونان شقيقان (<FilterBar> و <ProductGrid>) داخل <CatalogPage> لمشاركة `searchQuery`. هل تستخدم React Context فوراً أم ترفع الحالة إلى <CatalogPage>؟',
    },
    options: [
      { en: 'Lift `searchQuery` up to the closest common parent (<CatalogPage>) and pass via explicit props—reserve Context for genuinely app-wide cross-tree concerns like theme, auth, or i18n language', ar: 'ارفع الحالة لأقرب أب مشترك (<CatalogPage>) ومررها عبر Props الصريحة؛ واحتفظ بـ Context للبيانات العامة عبر الشجرة مثل المظهر واللغة والمستخدم' },
      { en: 'Always wrap every pair of siblings in its own ContextProvider', ar: 'ضع ContextProvider خاصاً لكل شقيقين' },
      { en: 'Synchronize them via window.localStorage polling', ar: 'اربطهما بقراءة دورية من localStorage' },
      { en: 'Duplicate useState inside both components', ar: 'كرر useState داخل كلا المكونين' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Props keep data flow explicit, reusable, and easy to trace in VS Code; Context shines for global cross-cutting state where prop-drilling spans many intermediate layers.',
      ar: 'تمرير Props عبر الأب المشترك أوضح في التتبع وأسهل في الاختبار، بينما Context مخصص للحالة العابرة لطبقات عديدة كاللغة والمظهر.',
    },
  },
  {
    id: 'react-exam-13',
    languageId: 'react',
    topicTag: { en: 'Custom Hooks Reusability', ar: 'بناء Custom Hooks لإعادة الاستخدام' },
    difficulty: 'applied',
    question: {
      en: 'If Component A and Component B both call `const [open, setOpen] = useToggle(false)`, do they share the same `open` boolean state?',
      ar: 'إذا استدعى المكون A والمكون B نفس الدالة `const [open, setOpen] = useToggle(false)`، فهل يتشاركان نفس قيمة open؟',
    },
    options: [
      { en: 'No—custom hooks share stateful LOGIC, not state itself; each component call gets its own independent useState instance', ar: 'لا — الـ Custom Hook يشارك المنطق القابل لإعادة الاستخدام فقط، ويحصل كل مكون على نسخة حالة مستقلة تماماً' },
      { en: 'Yes—all callers of a custom hook share global singleton state', ar: 'نعم، يشترك الجميع في حالة واحدة عامة' },
      { en: 'Only if they sit inside the same parent', ar: 'فقط إذا كانا داخل نفس الأب' },
      { en: 'Yes, unless useMemo wraps the hook', ar: 'نعم ما لم نستخدم useMemo' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Custom hooks reuse state logic cleanly, while each mounted caller owns completely isolated hook memory slots.',
      ar: 'كل استدعاء لـ Custom Hook ينشئ حالة معزولة للمكون المستدعي مع توحيد منطق التعامل معها.',
    },
  },
  {
    id: 'react-exam-14',
    languageId: 'react',
    topicTag: { en: 'useRef vs useState', ar: 'الفرق بين useRef و useState' },
    difficulty: 'synthesis',
    question: {
      en: 'When should you store a value in `useRef` rather than `useState`?',
      ar: 'متى يجب تخزين قيمة داخل `useRef` بدلاً من `useState`؟',
    },
    options: [
      { en: 'When holding a DOM node reference (`inputRef.current.focus()`) OR a mutable timer/instance ID whose update should NOT trigger a UI re-render', ar: 'عند حفظ مرجع لعنصر DOM (مثل focus) أو معرف مؤقت/كائن خارجي لا يتطلب تغييره إعادة رسم الواجهة' },
      { en: 'For form error banners that must appear immediately on screen', ar: 'لعرض رسائل الخطأ التي يجب ظهورها في الواجهة فوراً' },
      { en: 'Whenever storing arrays of JSX elements', ar: 'عند تخزين مصفوفات نصوص للعرض' },
      { en: 'Because useRef persists across full browser page reloads', ar: 'لأن useRef يحفظ القيمة بعد إعادة تحميل الصفحة' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Mutating `.current` on a ref preserves data across renders WITHOUT triggering a re-render; any value rendered into JSX belongs in `useState`.',
      ar: 'تعديل ref.current يحافظ على القيمة بين دورات التصيير دون إعادة رسم؛ أما كل ما يُعرض في JSX فمكانه useState.',
    },
  },
  {
    id: 'react-exam-15',
    languageId: 'react',
    topicTag: { en: 'useReducer Complex State', ar: 'تنظيم الحالة المعقدة بـ useReducer' },
    difficulty: 'applied',
    codeSnippet: `type Action =
  | { type: 'ADD'; item: CartItem }
  | { type: 'REMOVE'; id: string }
  | { type: 'CLEAR' };`,
    question: {
      en: 'What architectural advantages does `useReducer` bring over 5 separate `useState` setters for a multi-step checkout or exam engine?',
      ar: 'ما الميزة المعمارية لاستخدام `useReducer` بدلاً من 5 متغيرات `useState` منفصلة في نموذج معقد أو محرك اختبارات؟',
    },
    options: [
      { en: 'Centralizes all state transitions in a pure, unit-testable reducer function where discriminated TypeScript actions forbid impossible partial transitions', ar: 'يجمع كل انتقالات الحالة في دالة نقية سهلة الاختبار، وتمنع أنواع Actions المميزة حدوث تحديثات ناقصة أو متضاربة' },
      { en: 'Automatically persists state to a backend database', ar: 'يحفظ الحالة تلقائياً في قاعدة بيانات الخادم' },
      { en: 'Avoids re-rendering child components completely', ar: 'يمنع إعادة تصيير المكونات الفرعية نهائياً' },
      { en: 'Allows direct mutation of state inside dispatch()', ar: 'يسمح بتعديل state مباشرة داخل dispatch' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Reducers turn scattered setter sequences into explicit domain events (`dispatch({ type: "CLEAR" })`) with exhaustive TypeScript checking.',
      ar: 'يحوّل useReducer تعديلات الحالة المتفرقة إلى أحداث واضحة ومحددة الأنواع يسهل اختبارها منفردة.',
    },
  },
  {
    id: 'react-exam-16',
    languageId: 'react',
    topicTag: { en: 'Component Composition & Children', ar: 'تركيب المكونات عبر children' },
    difficulty: 'applied',
    question: {
      en: 'Why does React favor passing `children` or render slots (`<Card header={...}>{content}</Card>`) instead of class inheritance (`class PrimaryCard extends BaseCard`)?',
      ar: 'لماذا يعتمد React على التركيب عبر `children` و props بدلاً من وراثة الأصناف (Inheritance)؟',
    },
    options: [
      { en: 'Composition keeps wrapper components generic, avoids fragile deep class hierarchies, and naturally prevents unnecessary re-renders of passed children when wrapper state changes', ar: 'يحافظ التركيب على مرونة الحاويات ويمنع هرميات الوراثة الهشة، كما يمنع إعادة تصيير الأبناء الممررين كـ children عند تغير حالة الغلاف' },
      { en: 'JavaScript ES6 does not support the extends keyword', ar: 'لغة JavaScript لا تدعم كلمة extends' },
      { en: 'children cannot contain TypeScript components', ar: 'لا تقبل children مكونات TypeScript' },
      { en: 'Inheritance doubles bundle CSS output', ar: 'الوراثة تضاعف حجم CSS' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Composition via `children` and specialized props solves every UI reuse scenario cleanly—and is one of React’s strongest performance & architectural idioms.',
      ar: 'التركيب يمنح مرونة قصوى لتخصيص القوالب ويفصل حالة الإطار الخارجي عن محتوى الأبناء.',
    },
  },
  {
    id: 'react-exam-17',
    languageId: 'react',
    topicTag: { en: 'TypeScript Generics in Components', ar: 'الأنواع العامة Generics في المكونات' },
    difficulty: 'synthesis',
    codeSnippet: `interface SelectListProps<T> {
  items: T[];
  getKey: (item: T) => string;
  renderLabel: (item: T) => React.ReactNode;
}`,
    question: {
      en: 'What does making `SelectListProps<T>` generic achieve when reused for both `Course[]` and `User[]`?',
      ar: 'ما الفائدة من جعل الواجهة `SelectListProps<T>` عامة (Generic) عند استخدامها مع `Course[]` و `User[]`؟',
    },
    options: [
      { en: 'TypeScript infers `T` automatically from `items` so `getKey(item)` and `renderLabel(item)` give exact autocomplete for `Course` or `User` properties with zero `any`', ar: 'يستنتج TypeScript نوع `T` تلقائياً من `items` فيوفر إكمالاً دقيقاً لخصائص `Course` أو `User` داخل الدوال دون استخدام `any`' },
      { en: 'It makes React render arrays 10x faster in the DOM', ar: 'يسرّع تصيير المصفوفات 10 مرات في المتصفح' },
      { en: 'Generics force every array item to have an `.id` property even if not needed', ar: 'تجبر كل عنصر على امتلاك `.id` حتى لو لم يكن مطلوباً' },
      { en: 'Generics convert objects to JSON strings', ar: 'تحول الكائنات إلى نصوص JSON' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Generic React components deliver true type-safe reusability across domain models without sacrificing IntelliSense.',
      ar: 'المكونات العامة تمنحك قابلية إعادة استخدام عالية مع حفظ الأمان الكامل للأنواع والإكمال الذكي.',
    },
  },
  {
    id: 'react-exam-18',
    languageId: 'react',
    topicTag: { en: 'JSX Conditional Rendering Gotcha', ar: 'فخ التصيير الشرطي بـ && مع الرقم 0' },
    difficulty: 'debug',
    codeSnippet: `function InboxBadge({ unreadCount }: { unreadCount: number }) {
  return <div>{unreadCount && <span>{unreadCount} new</span>}</div>;
}`,
    question: {
      en: 'What renders inside `<div>` when `unreadCount` is `0`?',
      ar: 'ماذا يظهر حرفياً داخل `<div>` عندما تكون قيمة `unreadCount` هي `0`؟',
    },
    options: [
      { en: 'Nothing at all (empty div)', ar: 'لا يظهر شيء (div فارغ)' },
      { en: 'The literal character "0" renders on screen! Fix with `{unreadCount > 0 && ...}` or a ternary', ar: 'يظهر الرقم الحرفي "0" على الشاشة! والحل كتابة `{unreadCount > 0 && ...}` أو معامل شرطي ثلاثي' },
      { en: 'The <span>0 new</span> badge renders', ar: 'تظهر شارة 0 new' },
      { en: 'Throws ReactChildError', ar: 'يرمي خطأ React' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'JSX ignores `false`, `null`, and `undefined`, but it DOES render the number `0`! Always convert numeric conditions to true booleans (`count > 0 && ...`).',
      ar: 'يتجاهل JSX القيم false و null و undefined لكنه يطبع الرقم `0` في الصفحة! حوّل الشرط دائماً إلى قيمة منطقية واضحة مثل `unreadCount > 0`.',
    },
  },
  {
    id: 'react-exam-19',
    languageId: 'react',
    topicTag: { en: 'Error Boundaries & Lazy Suspense', ar: 'حدود الأخطاء والتحميل الكسول' },
    difficulty: 'applied',
    question: {
      en: 'Why pair `React.lazy(() => import("./HeavyView"))` with `<Suspense fallback={...}>` inside an `<ErrorBoundary>`?',
      ar: 'لماذا ندمج `React.lazy` مع `<Suspense fallback={...}>` داخل `<ErrorBoundary>`؟',
    },
    options: [
      { en: 'lazy splits the bundle into on-demand chunks, Suspense shows loading fallback while downloading, and ErrorBoundary catches runtime/chunk-load crashes gracefully instead of white-screening the app', ar: 'يقسم lazy الحزمة لتحميلها عند الحاجة، ويعرض Suspense واجهة الانتظار، ويلتقط ErrorBoundary أي تعطل لمنع الشاشة البيضاء الكاملة' },
      { en: 'ErrorBoundary automatically catches async errors inside event handlers like onClick', ar: 'يلتقط ErrorBoundary أخطاء onClick غير المتزامنة تلقائياً' },
      { en: 'Suspense eliminates the need for API loading states everywhere', ar: 'يلغي Suspense الحاجة لحالات التحميل في API' },
      { en: 'React.lazy slows down initial page load deliberately', ar: 'يبطئ React.lazy التحميل الأولي' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Code splitting shrinks initial JavaScript download size, Suspense handles pending chunk status, and ErrorBoundary isolates render/chunk failures.',
      ar: 'تقسيم الكود يسرّع الإقلاع الأولي، و Suspense يدير حالة الانتظار، و ErrorBoundary يحمي بقية التطبيق عند وقوع خطأ تصيير.',
    },
  },
  {
    id: 'react-exam-20',
    languageId: 'react',
    topicTag: { en: 'Inline Arrow Props & useCallback', ar: 'استقرار المراجع بـ useCallback و memo' },
    difficulty: 'synthesis',
    question: {
      en: 'When is wrapping a handler in `useCallback` actually beneficial vs unnecessary premature overhead?',
      ar: 'متى يكون استخدام `useCallback` مفيداً فعلاً، ومتى يكون تعقيداً بلا فائدة؟',
    },
    options: [
      { en: 'Beneficial when passing the callback to a React.memo-wrapped expensive child OR using it in a useEffect dependency array; unnecessary for ordinary cheap DOM buttons', ar: 'مفيد عند تمريره لابن ثقيل مغلف بـ React.memo أو إدراجه في اعتماديات useEffect؛ وغير ضروري للأزرار العادية الخفيفة' },
      { en: 'Always wrap 100% of functions in useCallback to stop JavaScript GC', ar: 'يجب تغليف كل دوال التطبيق دائماً بـ useCallback' },
      { en: 'useCallback prevents re-renders even without React.memo on the child', ar: 'يمنع useCallback إعادة رسم الابن حتى بدون React.memo' },
      { en: 'useCallback executes functions inside a Web Worker', ar: 'ينفذ الدالة داخل Web Worker' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Unless the consumer checks referential equality (`React.memo` or `[fn]` in `useEffect`), `useCallback` adds extra memory/closure allocations with zero render savings.',
      ar: 'بدون مقارنة المرجع عبر React.memo أو useEffect، لا يمنع useCallback إعادة تصيير الأبناء.',
    },
  },
  {
    id: 'react-exam-21',
    languageId: 'react',
    topicTag: { en: 'Type Narrowing & Utility Types', ar: 'أنواع Utility المساعدة في TypeScript' },
    difficulty: 'applied',
    codeSnippet: `interface Lesson { id: string; title: string; duration: number; secretKey: string; }
type PublicLesson = Omit<Lesson, 'secretKey'>;
type LessonPatch = Partial<Pick<Lesson, 'title' | 'duration'>>;`,
    question: {
      en: 'What shape does `LessonPatch` allow?',
      ar: 'ما شكل الكائن الذي يقبل به النوع `LessonPatch`؟',
    },
    options: [
      { en: 'An object with optional `title?: string` and/or `duration?: number`—rejecting `id` or `secretKey`', ar: 'كائن يضم `title` و/أو `duration` بشكل اختياري مع رفض `id` أو `secretKey`' },
      { en: 'All four properties required', ar: 'جميع الخصائص الأربع إلزامية' },
      { en: 'Only `id` and `secretKey`', ar: 'فقط `id` و `secretKey`' },
      { en: 'A tuple of two strings', ar: 'مصفوفة ثنائية من النصوص' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Pick extracts safe editable fields (`title`, `duration`) and Partial makes each optional—a clean pattern for PATCH forms without duplicating interfaces.',
      ar: 'تنتقي Pick الحقول المسموح بتعديلها وتجعلها Partial اختيارية للتحديثات دون تكرار الواجهات.',
    },
  },
  {
    id: 'react-exam-22',
    languageId: 'react',
    topicTag: { en: 'Event Handler Invocation Bug', ar: 'خطأ استدعاء الدالة فوراً داخل onClick' },
    difficulty: 'debug',
    codeSnippet: `<button onClick={deleteItem(item.id)}>Delete</button>`,
    question: {
      en: 'What happens immediately during render with this JSX?',
      ar: 'ماذا يحدث فوراً أثناء التصيير بسبب هذا السطر؟',
    },
    options: [
      { en: 'Nothing until clicked', ar: 'لا شيء حتى يتم النقر' },
      { en: 'deleteItem(item.id) executes IMMEDIATELY during render (and passes its return value to onClick); it should be `onClick={() => deleteItem(item.id)}`', ar: 'تُنفَّذ deleteItem(item.id) فوراً أثناء التصيير بدلاً من انتظار النقر؛ والصحيح كتابة `onClick={() => deleteItem(item.id)}`' },
      { en: 'React converts the call automatically to a deferred listener', ar: 'يؤجل React التنفيذ تلقائياً' },
      { en: 'Throws a warning only if item.id is a number', ar: 'يظهر تحذير فقط إذا كان id رقماً' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Writing parentheses `fn(arg)` invokes the function immediately while constructing JSX. Wrap with an arrow `() => fn(arg)` so React receives a function reference.',
      ar: 'كتابة الأقواس تستدعي الدالة في لحظة الرسم؛ نغلفها بدالة سهمية لتسليم المرجع إلى حدث onClick.',
    },
  },
  {
    id: 'react-exam-23',
    languageId: 'react',
    topicTag: { en: 'Key Prop to Reset Component State', ar: 'إعادة تهيئة حالة مكون بتغيير key' },
    difficulty: 'synthesis',
    codeSnippet: `<LessonEditor key={activeLessonId} initialCode={lesson.starterCode} />`,
    question: {
      en: 'Why is passing `key={activeLessonId}` on `<LessonEditor />` cleaner than writing a `useEffect` to manually reset local editor state whenever `activeLessonId` changes?',
      ar: 'لماذا يُعد تمرير `key={activeLessonId}` للمكون `<LessonEditor />` أنظف من كتابة `useEffect` لتصفير حالة المحرر عند تغيير الدرس؟',
    },
    options: [
      { en: 'When `key` changes, React automatically unmounts the old instance and mounts a fresh `<LessonEditor>` with clean initial state in one pass', ar: 'عند تغير key، يفصل React المكون القديم ويركب نسخة جديدة بحالة ابتدائية نظيفة مباشرة في دورة واحدة' },
      { en: 'key preserves old typed text across lesson switches', ar: 'يحافظ key على النص المكتوب القديم عند تغيير الدرس' },
      { en: 'React forbids passing non-string props without a key', ar: 'يمنع تمرير خصائص غير نصية بدون key' },
      { en: 'It stops initialCode from updating', ar: 'يمنع تحديث initialCode' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Changing `key` resets an entire component subtree cleanly and atomically—recommended by the React docs over cascading reset Effects.',
      ar: 'تغيير مفتاح key يُعيد ضبط حالة المكون وأبنائه بضربة واحدة نظيفة دون تعقيد Effects التصفير.',
    },
  },
  {
    id: 'react-exam-24',
    languageId: 'react',
    topicTag: { en: 'Strict Null Checks & Exhaustiveness', ar: 'الفحص الصارم للقيم الفارغة' },
    difficulty: 'applied',
    codeSnippet: `const lesson = lessons.find((l) => l.id === id);
// TypeScript infers: Lesson | undefined`,
    question: {
      en: 'Under TypeScript `"strict": true`, why does accessing `lesson.title` directly trigger a compiler error, and what is the cleanest fix?',
      ar: 'في وضع TypeScript الصارم، لماذا يظهر خطأ عند قراءة `lesson.title` مباشرة بعد `find()`، وما الحل الأنسب؟',
    },
    options: [
      { en: '`.find()` may return `undefined`; guard with `if (!lesson) return <NotFound />;` so TypeScript narrows `lesson` safely to `Lesson`', ar: 'دالة `.find()` قد تُرجع `undefined`؛ ضع حارساً `if (!lesson) return ...` ليضيق TypeScript النوع بأمان إلى `Lesson`' },
      { en: 'Use `lesson!.title` everywhere as standard practice', ar: 'استخدام `lesson!.title` دائماً' },
      { en: 'Turn off strict mode in tsconfig.json', ar: 'تعطيل الوضع الصارم في tsconfig.json' },
      { en: 'Cast `(lesson as any).title`', ar: 'تحويل النوع إلى any' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Unlike `!` or `as any` (which silence checks and risk runtime crashes), narrowing with `if (!lesson)` handles the missing state in UI and gives 100% type safety afterward.',
      ar: 'بدلاً من إجبار المحرر بـ ! أو any، يوفر الفحص الشرطي الحماية الفعلية في وقت التشغيل والتضييق التلقائي للنوع.',
    },
  },
  {
    id: 'react-exam-25',
    languageId: 'react',
    topicTag: { en: 'Context Re-render Optimization', ar: 'تحسين أداء React Context' },
    difficulty: 'synthesis',
    question: {
      en: 'If a single giant Context Provider holds fast-changing mouse coordinates AND rare auth user data in one unmemoized object literal, what happens across the component tree?',
      ar: 'إذا وضعنا إحداثيات الفأرة سريعة التغير مع بيانات المستخدم الثابتة في كائن جديد داخل Context واحد، ماذا يحدث للشجرة؟',
    },
    options: [
      { en: 'Every consumer calling useContext—even components reading only the auth user—re-renders on every mouse move! Split fast vs slow contexts and memoize values', ar: 'كل مكون يقرأ ذلك الـ Context يعيد التصيير مع كل حركة فأرة حتى لو احتاج بيانات المستخدم فقط! والحل فصل السياقات السريعة عن البطيئة' },
      { en: 'React automatically diffs properties inside useContext and skips auth consumers', ar: 'يتحقق React من كل حقل داخل Context ولا يعيد رسم غير المهتمين' },
      { en: 'Only components rendering SVG icons re-render', ar: 'المكونات التي تعرض SVG فقط هي التي تعيد الرسم' },
      { en: 'Context blocks mousemove events from bubbling', ar: 'يمنع Context أحداث mousemove' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Context notifies every subscriber whenever its provider value identity changes. Separating high-frequency state from stable contexts + memoizing provider value keeps renders crisp.',
      ar: 'يُعلم Context كل المستهلكين عند تغير الكائن؛ لذا فصل السياقات عالية التردد وتغليف القيمة بـ useMemo يمنع الهدر.',
    },
  },
  {
    id: 'react-exam-26',
    languageId: 'react',
    topicTag: { en: 'Fetching Inside React Components', ar: 'جلب البيانات بأمان داخل React' },
    difficulty: 'debug',
    codeSnippet: `useEffect(() => {
  const controller = new AbortController();
  fetch(\`/api/tracks/\${trackId}\`, { signal: controller.signal })
    .then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(setData)
    .catch((err) => { if (err.name !== 'AbortError') setError(err.message); });
  return () => controller.abort();
}, [trackId]);`,
    question: {
      en: 'What two real-world bugs does returning `() => controller.abort()` prevent when a user clicks quickly between tracks?',
      ar: 'ما المشكلتان اللتان يمنعهما إرجاع `() => controller.abort()` عند تنقل المستخدم بسرعة بين المسارات؟',
    },
    options: [
      { en: 'Prevents stale out-of-order responses from overwriting the latest track AND ignores intentional AbortError instead of flashing a false error message', ar: 'يمنع استجابة الطلب القديم البطيء من طمس بيانات المسار الأحدث، كما يتجاهل AbortError المقصود دون إظهار رسالة خطأ كاذبة' },
      { en: 'Automatically retries failed POST mutations 3 times', ar: 'يعيد محاولة الطلبات الفاشلة 3 مرات' },
      { en: 'Caches JSON payloads permanently on disk', ar: 'يحفظ JSON دائماً على القرص' },
      { en: 'Turns fetch into a synchronous blocking call', ar: 'يحول fetch إلى استدعاء متزامن' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Aborting the previous fetch in the effect cleanup cleanly eliminates race conditions when `trackId` changes rapidly.',
      ar: 'إلغاء الطلب السابق عند تبديل trackId يضمن أن الواجهة تعرض دائماً نتائج الاختيار الأخير للمستخدم.',
    },
  },
  {
    id: 'react-exam-27',
    languageId: 'react',
    topicTag: { en: 'Pure Render Rule in React', ar: 'نقاء دالة المكون أثناء التصيير' },
    difficulty: 'debug',
    codeSnippet: `let globalCounter = 0;
function Card() {
  globalCounter += 1;
  return <span>#{globalCounter}</span>;
}`,
    question: {
      en: 'Why does mutating `globalCounter` directly during component render break React?',
      ar: 'لماذا يكسر تعديل متغير خارجي مثل `globalCounter` مباشرةً داخل جسم المكون مبادئ React؟',
    },
    options: [
      { en: 'Component render functions must be pure—React may invoke render multiple times (StrictMode, concurrent features), producing inconsistent mismatched numbers', ar: 'يجب أن تكون دالة التصيير نقية لا تُحدث آثاراً جانبية خارجية؛ لأن React قد يستدعيها أكثر من مرة فتنتج أرقاماً متناقضة' },
      { en: 'React components cannot read module variables at all', ar: 'لا تستطيع المكونات قراءة متغيرات الملف' },
      { en: 'Numbers must always be passed as string props', ar: 'الأرقام يجب تمريرها كنصوص' },
      { en: 'TypeScript forbids += inside TSX', ar: 'يمنع TypeScript العامل += داخل TSX' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Rendering must be a pure computation from props, state, and context; external side effects belong inside event handlers or `useEffect`.',
      ar: 'مرحلة التصيير يجب أن تبقى نقية تعتمد على المدخلات فقط، أما الآثار الجانبية فمكانها المعالجات أو useEffect.',
    },
  },
  {
    id: 'react-exam-28',
    languageId: 'react',
    topicTag: { en: 'Vite Client Env Variables', ar: 'متغيرات البيئة في React و Vite' },
    difficulty: 'applied',
    question: {
      en: 'In a Vite + React project, why do only `VITE_*` variables appear in `import.meta.env`, and why must secret API keys NEVER use `VITE_`?',
      ar: 'في مشروع Vite + React، لماذا تظهر فقط المتغيرات المسبوقة بـ `VITE_` في الواجهة، ولماذا يُمنع وضع مفاتيح API السرية بها؟',
    },
    options: [
      { en: 'Vite explicitly guards against accidental secret leaks by exposing only `VITE_*` into the public browser bundle—any `VITE_` value is visible to every user in DevTools', ar: 'تحمي Vite الأسرار بتضمين متغيرات `VITE_*` فقط في حزمة المتصفح العامة؛ لأن أي متغير `VITE_` يصبح مكشوفاً تماماً لكل زائر في المتصفح' },
      { en: 'Because Node.js encrypts VITE_ strings inside CSS files', ar: 'لأن Node.js يشفر متغيرات VITE_ داخل CSS' },
      { en: 'Vite blocks process.env inside server.ts too', ar: 'تمنع Vite قراءة process.env في الخادم أيضاً' },
      { en: 'VITE_ variables run exclusively inside SQLite', ar: 'تعمل متغيرات VITE_ في SQLite فقط' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Client bundles ship to untrusted browsers. Keep private secrets (Gemini/DB keys) on the Node/Express backend and only put public configuration in `VITE_*`.',
      ar: 'كود الواجهة الأمامية مكشوف للمستخدم؛ لذا تبقى المفاتيح السرية على الخادم وتقتصر `VITE_*` على الإعدادات العامة.',
    },
  },
  {
    id: 'react-exam-29',
    languageId: 'react',
    topicTag: { en: 'Unknown vs Any in TypeScript', ar: 'الفرق بين unknown و any عند فحص API' },
    difficulty: 'synthesis',
    question: {
      en: 'When parsing external JSON from `fetch` or `localStorage`, why is typing parsed input as `unknown` safer than `any`?',
      ar: 'عند استقبال JSON خارجي من `fetch` أو `localStorage`، لماذا يُعد استخدام `unknown` أكثر أماناً من `any`؟',
    },
    options: [
      { en: '`any` disables type checking everywhere it touches; `unknown` forces you to write runtime validation/type guards before accessing fields', ar: 'النوع `any` يعطل الفحص تماماً؛ بينما يجبرك `unknown` على التحقق من شكل البيانات في وقت التشغيل قبل قراءة أي حقل' },
      { en: 'unknown converts JSON strings into TypeScript interfaces automatically at runtime', ar: 'يحول unknown النصوص إلى واجهات TypeScript تلقائياً وقت التشغيل' },
      { en: 'unknown throws a syntax error if JSON contains arrays', ar: 'يرفض unknown المصفوفات' },
      { en: 'unknown is deprecated in modern TypeScript', ar: 'أُوقف دعم unknown حديثاً' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'TypeScript types erase at runtime; validating `unknown` external payloads prevents silent crashes when an API or stale storage shape changes.',
      ar: 'أنواع TypeScript تختفي بعد الترجمة؛ فحص `unknown` يحمي تطبيقك إذا تغير شكل استجابة الشبكة أو التخزين.',
    },
  },
  {
    id: 'react-exam-30',
    languageId: 'react',
    topicTag: { en: 'Full-Track React & TS Synthesis', ar: 'تكامل مسار React و TypeScript' },
    difficulty: 'synthesis',
    question: {
      en: 'Which engineering standard demonstrates complete mastery of the React & TypeScript track in VS Code?',
      ar: 'أي منظومة عمل تعبر عن الإتقان الكامل لمسار React و TypeScript في بيئة VS Code؟',
    },
    options: [
      { en: 'Strict typed props/discriminated unions, single-source-of-truth state with derived computation, stable record IDs as keys, clean effect cleanups + AbortController, accessible semantic JSX, and zero TSServer/ESLint errors before build', ar: 'عقود Props صارمة وأنواع اتحادية، مصدر واحد للحالة مع اشتقاق مباشر، مفاتيح IDs ثابتة، تنظيف التأثيرات و AbortController، JSX متاح دلالياً، وخلو لوحة Problems في VS Code من أي أخطاء قبل البناء' },
      { en: 'Using `any` on every prop, index keys on mutable lists, and mirroring every prop into useState via useEffect', ar: 'استخدام any للخصائص وفهرس المصفوفة كمفتاح ونسخ كل prop إلى useState عبر useEffect' },
      { en: 'Putting `VITE_SECRET_KEY` in client components and ignoring cleanup functions', ar: 'وضع المفاتيح السرية بـ VITE_ وإهمال تنظيف الـ Effects' },
      { en: 'Replacing all components with direct DOM `document.getElementById` calls', ar: 'تعديل DOM يدوياً بـ document.getElementById داخل المكونات' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Production React + TypeScript combines type-driven design in VS Code, pure unidirectional data flow, and defensive async/effect cleanup.',
      ar: 'تطوير React + TypeScript الاحترافي يجمع صرامة الأنواع في VS Code مع تدفق البيانات أحادي الاتجاه ونظافة دورة حياة المكونات.',
    },
  },
];

export const backendTrackExamQuestions: TrackExamQuestion[] = [
  {
    id: 'backend-exam-01',
    languageId: 'backend',
    topicTag: { en: 'Client-Server Boundary & Trust', ar: 'حدود الثقة بين العميل والخادم' },
    difficulty: 'synthesis',
    question: {
      en: 'Your React UI hides the "Delete Course" button for non-admin users AND runs HTML5 validation. Why must the Express backend STILL authenticate and check `req.user.role === "admin"` plus re-validate `req.body`?',
      ar: 'واجهة React تخفي زر الحذف عن غير المديرين وتتحقق من الحقول. لماذا يجب على خادم Express التحقق مجدداً من الهوية والصلاحية والمدخلات؟',
    },
    options: [
      { en: 'Any attacker can bypass the React UI completely using curl, Postman, or REST Client in VS Code and send forged JSON requests directly to your API endpoint', ar: 'لأن أي شخص يمكنه تجاوز واجهة المتصفح وإرسال طلبات HTTP مزورة مباشرة عبر curl أو Postman أو REST Client إلى الخادم' },
      { en: 'Because React deletes validation rules in production mode', ar: 'لأن React تحذف قواعد التحقق في الإنتاج' },
      { en: 'Only to speed up SQL queries', ar: 'لتسريع استعلامات SQL فقط' },
      { en: 'Express drops POST bodies unless role validation runs', ar: 'يحذف Express جسم الطلب إذا لم نفحص الدور' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Frontend checks improve UX only—the backend API is the true security boundary for authentication, authorization, pricing, and input sanitization.',
      ar: 'فحوصات الواجهة لتحسين التجربة فقط؛ أما الأمان الحقيقي فيُفرض دائماً على الخادم عند استلام كل طلب.',
    },
  },
  {
    id: 'backend-exam-02',
    languageId: 'backend',
    topicTag: { en: 'HTTP Methods & Idempotency', ar: 'أفعال HTTP وخصائصها' },
    difficulty: 'applied',
    question: {
      en: 'Which HTTP method & status code pair accurately models creating a new resource (`POST /api/courses`) vs partially updating a field (`PATCH /api/courses/42`) vs deleting (`DELETE /api/courses/42`)?',
      ar: 'أي تطابق صحيح لأفعال HTTP ورموز الحالة عند إنشاء عنصر ثم تعديل حقل جزئي فيه ثم حذفه؟',
    },
    options: [
      { en: 'POST -> 201 Created, PATCH -> 200 OK (partial update), DELETE -> 204 No Content (or 200 OK)', ar: 'POST يعيد 201 Created، و PATCH للتعديل الجزئي يعيد 200 OK، و DELETE يعيد 204 No Content أو 200 OK' },
      { en: 'GET for creating items, POST for deleting, and 404 for success', ar: 'GET للإنشاء و POST للحذف و 404 للنجاح' },
      { en: 'PUT always creates duplicates and returns 500', ar: 'PUT ينشئ تكراراً ويعيد 500' },
      { en: 'All endpoints should return 200 OK with `{ error: true }` on server crashes', ar: 'كل النهايات يجب أن ترجع 200 دائماً حتى عند الأعطال' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Semantic REST conventions (`201` on creation, `400/422` bad input, `401` unauthenticated, `403` forbidden, `404` missing, `204` deleted) make APIs predictable for every frontend and HTTP client.',
      ar: 'الالتزام بأفعال REST ورموز الحالة القياسية يوضح معنى كل استجابة للتطبيقات وأدوات الاختبار دون غموض.',
    },
  },
  {
    id: 'backend-exam-03',
    languageId: 'backend',
    topicTag: { en: 'Express Middleware Execution Order', ar: 'ترتيب طبقات Middleware في Express' },
    difficulty: 'debug',
    codeSnippet: `app.post('/api/tasks', (req, res) => {
  res.json({ title: req.body.title });
});
app.use(express.json());`,
    question: {
      en: 'Why does `POST /api/tasks` throw `TypeError: Cannot read properties of undefined (reading "title")`?',
      ar: 'لماذا يطلق المسار `POST /api/tasks` الخطأ `Cannot read properties of undefined` عند قراءة `req.body.title`؟',
    },
    options: [
      { en: 'express.json() middleware was registered AFTER the route handler, so req.body is still undefined when /api/tasks runs', ar: 'تم تسجيل `express.json()` بعد تعريف المسار؛ فيصل الطلب إلى الدالة قبل تحليل جسم الـ JSON وتبقى req.body غير معرفة' },
      { en: 'POST routes in Express use req.query instead of req.body', ar: 'طلبات POST تقرأ من req.query لا req.body' },
      { en: 'res.json() clears req.body automatically', ar: 'دالة res.json() تفرغ req.body' },
      { en: 'Express requires GET before POST', ar: 'يشترط Express وجود GET قبل POST' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Express executes middleware and routes strictly top-to-bottom in registration order. Body parsers (`express.json()`) MUST come before route handlers, and 4-arg error handlers `(err, req, res, next)` MUST come last.',
      ar: 'ينفذ Express الطبقات والمسارات بالترتيب من الأعلى للأسفل؛ محلل JSON يجب أن يسبق المسارات ومعالج الأخطاء يكون في النهاية.',
    },
  },
  {
    id: 'backend-exam-04',
    languageId: 'backend',
    topicTag: { en: 'Next() & Double Response Bug', ar: 'خطأ إرسال استجابتين في Express' },
    difficulty: 'debug',
    codeSnippet: `function requireAuth(req, res, next) {
  if (!req.headers.authorization) {
    res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}`,
    question: {
      en: 'What fatal Express bug occurs when a request arrives WITHOUT an Authorization header?',
      ar: 'ما الخطأ الفادح الذي يقع في Express عند وصول طلب بدون ترويسة Authorization؟',
    },
    options: [
      { en: 'Execution falls through after sending 401 and calls `next()`, causing the route handler to try sending a second response -> `ERR_HTTP_HEADERS_SENT`!', ar: 'يكمل الكود بعد إرسال 401 ويستدعي `next()` فينفذ المسار ويرسل استجابة ثانية مسبباً انهيار ERR_HTTP_HEADERS_SENT؛ الحل كتابة `return res.status(401)...`' },
      { en: 'res.status(401) automatically stops JS execution without return', ar: 'توقف res.status(401) الدالة تلقائياً بدون return' },
      { en: 'next() cancels the 401 response silently', ar: 'تلغي next() رد 401' },
      { en: 'Express converts it cleanly to 200 OK', ar: 'يحوله Express إلى 200 OK' },
    ],
    correctIndex: 0,
    explanation: {
      en: '`res.json()` sends the HTTP packet, it does NOT exit your JavaScript function! Always prefix early error responses with `return res.status(...).json(...)`.',
      ar: 'إرسال الاستجابة عبر res.json() لا يوقف تنفيذ بقية الدالة؛ استخدم دائماً `return res.status(...).json(...)`.',
    },
  },
  {
    id: 'backend-exam-05',
    languageId: 'backend',
    topicTag: { en: 'Express 4-Argument Error Middleware', ar: 'معالج الأخطاء المركزي في Express' },
    difficulty: 'applied',
    codeSnippet: `app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: 'Internal server error' });
});`,
    question: {
      en: 'Why MUST an Express central error handler keep all 4 parameters `(err, req, res, next)`—even if `next` isn’t called inside—and omit `err.stack` in the production JSON response?',
      ar: 'لماذا يشترط وجود المعاملات الأربعة `(err, req, res, next)` في معالج الأخطاء حتى لو لم نستخدم `next`، ولماذا لا نُرجع `err.stack` للمستخدم في الإنتاج؟',
    },
    options: [
      { en: 'Express identifies error middleware strictly by checking `fn.length === 4`; and leaking stack traces/SQL internals helps attackers map your filesystem and database', ar: 'يميز Express دالة معالجة الأخطاء بعدد معاملاتها الأربعة؛ وإخفاء stack trace يمنع كشف مسارات الخادم وبنية قاعدة البيانات للمهاجمين' },
      { en: 'Express deletes any middleware with 3 arguments', ar: 'يحذف Express أي دالة بثلاثة معاملات' },
      { en: 'Sending err.stack crashes JSON.stringify', ar: 'إرسال stack يوقف JSON.stringify' },
      { en: '4 parameters make routes run in parallel', ar: '4 معاملات تشغل المسارات بالتوازي' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Express checks `function.length === 4` to treat middleware as an error catcher. Log full stack traces internally on the server, and send clean safe error summaries to clients.',
      ar: 'يتعرف Express على معالج الأخطاء بفحص عدد المعاملات الأربعة. نسجل التفاصيل في الخادم ونرسل رسالة آمنة ومختصرة للعميل.',
    },
  },
  {
    id: 'backend-exam-06',
    languageId: 'backend',
    topicTag: { en: 'SQL Injection Prevention', ar: 'منع حقن SQL بالاستعلامات المعلمية' },
    difficulty: 'debug',
    codeSnippet: `// Vulnerable:
const q = \`SELECT * FROM users WHERE email = '\${req.body.email}'\`;

// Safe:
const result = await db.query('SELECT id, name FROM users WHERE email = $1', [req.body.email]);`,
    question: {
      en: 'How does passing `$1` + `[req.body.email]` stop SQL injection when an attacker submits `"\' OR 1=1 --"`?',
      ar: 'كيف يمنع الاستعلام المعلمي (`$1` مع مصفوفة القيم) ثغرة SQL Injection لو أرسل مهاجم `"\' OR 1=1 --"`؟',
    },
    options: [
      { en: 'The database driver separates SQL command syntax from bound parameter data—treating the payload strictly as literal text, never executable SQL logic', ar: 'يفصل محرك قاعدة البيانات بنية أمر SQL عن القيم المربوطة؛ فيعامل الإدخال كنص حرفي بحثاً لا كأوامر SQL قابلة للتنفيذ' },
      { en: 'PostgreSQL strips quotes from every string column', ar: 'تحذف PostgreSQL علامات التنصيص تلقائياً' },
      { en: '$1 automatically encrypts email addresses with bcrypt', ar: 'تشفر $1 البريد تلقائياً' },
      { en: 'Template literals run safely if wrapped in try/catch', ar: 'النصوص القالبية آمنة إذا وُضعت داخل try/catch' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Parameterized/prepared queries bind parameters separately from the SQL parse tree, neutralizing every SQL injection vector completely.',
      ar: 'تربط الاستعلامات المعلمية المتغير خارج شجرة تحليل SQL؛ مما يبطل أي محاولة لحقن شروط أو أوامر خبيثة.',
    },
  },
  {
    id: 'backend-exam-07',
    languageId: 'backend',
    topicTag: { en: 'SQL SELECT Projection & Passwords', ar: 'أمان أعمدة الجداول وكلمات المرور' },
    difficulty: 'debug',
    codeSnippet: `app.get('/api/users', async (req, res) => {
  const { rows } = await db.query('SELECT * FROM users');
  res.json(rows);
});`,
    question: {
      en: 'Aside from missing pagination, what serious security leak happens if the `users` table stores `password_hash` or `reset_token`?',
      ar: 'بغض النظر عن غياب تقسيم الصفحات، ما التسرب الأمني الخطير في `SELECT * FROM users`؟',
    },
    options: [
      { en: 'SELECT * leaks sensitive columns like `password_hash` and tokens straight into public API JSON responses; always explicitly project safe columns (`SELECT id, name, role`)', ar: 'يُسرّب SELECT * الأعمدة الحساسة مثل `password_hash` والرموز في رد الـ JSON؛ لذا حدد دائماً الأعمدة الآمنة فقط' },
      { en: 'SELECT * locks the entire database permanently', ar: 'يقفل SELECT * قاعدة البيانات للأبد' },
      { en: 'PostgreSQL refuses to return password columns in SELECT *', ar: 'ترفض PostgreSQL إرجاع أعمدة كلمات المرور' },
      { en: 'SELECT * returns columns in random order every millisecond', ar: 'يعيد الأعمدة بترتيب عشوائي' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Always whitelist explicit columns in SQL projections (`SELECT id, display_name, email FROM users`)—never trust `SELECT *` on tables containing credentials.',
      ar: 'حدّد الأعمدة المسموح بعرضها صراحةً في كل استعلام، ولا تعتمد على `SELECT *` مع جداول تحوي أسراراً أو رموز تحقق.',
    },
  },
  {
    id: 'backend-exam-08',
    languageId: 'backend',
    topicTag: { en: 'Primary & Foreign Keys', ar: 'المفاتيح الأساسية والأجنبية' },
    difficulty: 'applied',
    codeSnippet: `CREATE TABLE enrollments (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id INTEGER NOT NULL REFERENCES courses(id),
  UNIQUE (user_id, course_id)
);`,
    question: {
      en: 'What three data integrity guarantees does this schema enforce inside the database itself?',
      ar: 'ما الضمانات الثلاث التي يفرضها هذا التصميم على مستوى قاعدة البيانات نفسها؟',
    },
    options: [
      { en: 'Every enrollment points to real existing user & course IDs (Foreign Keys), deleting a user cleans up their enrollments (CASCADE), and a user cannot enroll twice in the same course (composite UNIQUE)', ar: 'كل تسجيل يرتبط بمستخدم ومسار موجودين فعلاً (Foreign Key)، وحذف المستخدم يزيل تسجيلاته تلقائياً (CASCADE)، ويُمنع تسجيل نفس المستخدم مرتين في نفس المسار (UNIQUE)' },
      { en: 'CASCADE deletes the parent course whenever a student leaves', ar: 'يحذف CASCADE المسار كاملاً عند انسحاب طالب' },
      { en: 'UNIQUE allows null user_ids to bypass constraints', ar: 'يسمح UNIQUE بتكرار نفس الطالب والمسار' },
      { en: 'SERIAL PRIMARY KEY disables JOIN queries', ar: 'يمنع المفتاح الأساسي استعلامات JOIN' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Enforcing foreign keys, cascade rules, and composite unique constraints in SQL protects your data integrity even if multiple services or scripts write to the DB.',
      ar: 'فرض القيود والعلاقات في مخطط SQL نفسه يحمي صحة البيانات ومنع الأيتام والتكرار مهما تعددت مصادر الكتابة.',
    },
  },
  {
    id: 'backend-exam-09',
    languageId: 'backend',
    topicTag: { en: 'INNER JOIN vs LEFT JOIN', ar: 'الفرق بين INNER JOIN و LEFT JOIN' },
    difficulty: 'applied',
    codeSnippet: `SELECT c.title, COUNT(e.id) AS enrolled_count
FROM courses c
LEFT JOIN enrollments e ON e.course_id = c.id
GROUP BY c.id, c.title;`,
    question: {
      en: 'What changes if you switch `LEFT JOIN` to `INNER JOIN` when a newly published course has 0 enrollments?',
      ar: 'ما الذي يتغير إذا استبدلت `LEFT JOIN` بـ `INNER JOIN` عندما يوجد مسار جديد عدد المسجلين فيه 0؟',
    },
    options: [
      { en: 'With LEFT JOIN the new course still appears with `enrolled_count = 0`; with INNER JOIN it disappears completely from the result!', ar: 'مع LEFT JOIN يظهر المسار الجديد برقم 0، أما مع INNER JOIN فيختفي تماماً من النتائج لعدم وجود صفوف مطابقة!' },
      { en: 'INNER JOIN shows NULL instead of 0', ar: 'يعرض INNER JOIN القيمة NULL بدلاً من 0' },
      { en: 'COUNT(e.id) returns 1 for empty courses under LEFT JOIN', ar: 'يرجع COUNT(e.id) القيمة 1 للمسار الفارغ' },
      { en: 'GROUP BY fails with LEFT JOIN', ar: 'يفشل GROUP BY مع LEFT JOIN' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'LEFT JOIN preserves every row from the left table (`courses`) even with zero matches; `COUNT(e.id)` counts only non-null matches -> `0` cleanly (`COUNT(*)` would mistakenly count the NULL row as 1!).',
      ar: 'يحفظ LEFT JOIN كل صفوف الجدول الأيسر حتى بلا تطابق؛ واستخدام `COUNT(e.id)` يُرجع 0 بدقة بينما `COUNT(*)` كان سيحسب الصف كـ 1.',
    },
  },
  {
    id: 'backend-exam-10',
    languageId: 'backend',
    topicTag: { en: 'WHERE vs HAVING in SQL', ar: 'الفرق بين WHERE و HAVING' },
    difficulty: 'debug',
    codeSnippet: `SELECT category, COUNT(*) AS total
FROM lessons
WHERE COUNT(*) > 5
GROUP BY category;`,
    question: {
      en: 'Why does SQL reject `WHERE COUNT(*) > 5` with a syntax/grouping error, and how do you fix it?',
      ar: 'لماذا ترفض قاعدة البيانات `WHERE COUNT(*) > 5` بخطأ تجميع، وكيف تصحح الاستعلام؟',
    },
    options: [
      { en: 'WHERE filters individual rows BEFORE GROUP BY runs; filter aggregated group totals AFTER grouping using `HAVING COUNT(*) > 5`', ar: 'تقوم WHERE بتصفية الصفوف الفردية قبل التجميع؛ لتصفية نتائج دوال التجميع بعد GROUP BY نستخدم `HAVING COUNT(*) > 5`' },
      { en: 'Move GROUP BY before FROM', ar: 'نقل GROUP BY قبل FROM' },
      { en: 'Wrap COUNT(*) inside parentheses', ar: 'وضع COUNT(*) داخل أقواس' },
      { en: 'Replace COUNT(*) with SUM(*)', ar: 'استبدال COUNT(*) بـ SUM(*)' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'SQL logical execution order is: FROM -> JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT. Aggregate conditions belong in HAVING.',
      ar: 'ترتيب التنفيذ المنطقي في SQL هو: FROM ثم WHERE ثم GROUP BY ثم HAVING ثم SELECT ثم ORDER BY.',
    },
  },
  {
    id: 'backend-exam-11',
    languageId: 'backend',
    topicTag: { en: 'SQL Transactions & ACID', ar: 'المعاملات البنكية والذرية Transactions' },
    difficulty: 'synthesis',
    codeSnippet: `BEGIN;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;`,
    question: {
      en: 'Suppose power fails or a CHECK constraint rejects the second UPDATE after the first succeeds. What does wrapping both inside `BEGIN ... COMMIT` (with `ROLLBACK` on error) guarantee?',
      ar: 'إذا حدث عطل أو رُفض التحديث الثاني بعد نجاح الأول، ماذا يضمن تغليف العمليتين داخل `BEGIN ... COMMIT` مع `ROLLBACK` عند الخطأ؟',
    },
    options: [
      { en: 'Atomicity—either BOTH balance updates commit together or the entire transaction rolls back cleanly so $100 never vanishes into thin air', ar: 'الذرية (Atomicity) — إما أن تنجح العمليتان معاً أو تُلغى المعاملة كاملة عبر ROLLBACK فلا يضيع المبلغ' },
      { en: 'The second UPDATE skips balance checks automatically', ar: 'يتجاوز التحديث الثاني قيود الرصيد' },
      { en: 'Transactions disable foreign keys temporarily', ar: 'تعطل المعاملات المفاتيح الأجنبية' },
      { en: 'COMMIT turns two queries into a single cached GET endpoint', ar: 'يحول COMMIT الاستعلامين إلى نقطة GET مخبأة' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Database transactions (ACID) ensure multi-step financial, inventory, or enrollment state changes succeed completely or leave zero partial mutations.',
      ar: 'تضمن المعاملات أن التعديلات المترابطة تنجح ككتلة واحدة أو تتراجع بالكامل دون ترك بيانات نصف مكتملة.',
    },
  },
  {
    id: 'backend-exam-12',
    languageId: 'backend',
    topicTag: { en: 'Database Indexes & Trade-offs', ar: 'فهارس قواعد البيانات وموازنة الأداء' },
    difficulty: 'synthesis',
    question: {
      en: 'Adding `CREATE INDEX idx_orders_user ON orders(user_id)` dramatically speeds up lookups by `user_id`. Why shouldn’t you slap an index on EVERY column in a write-heavy table?',
      ar: 'إضافة فهرس على `user_id` يسرّع الاستعلام جداً. لماذا لا نضيف فهرساً على كل عمود في جدول يشهد كتابة وتحديثاً مستمرين؟',
    },
    options: [
      { en: 'Every INSERT, UPDATE, and DELETE must also maintain/update every index structure—slowing down writes and increasing disk/RAM usage', ar: 'لأن كل عملية INSERT أو UPDATE أو DELETE تضطر لتحديث بنية كل فهرس، مما يبطئ الكتابة ويستهلك تخزيناً وذاكرة إضافية' },
      { en: 'PostgreSQL allows maximum 2 indexes per database', ar: 'تسمح PostgreSQL بفهرسين فقط في كل قاعدة' },
      { en: 'Indexes break PRIMARY KEY uniqueness', ar: 'الفهارس تكسر فرادة المفتاح الأساسي' },
      { en: 'Indexes prevent SELECT * queries from returning all rows', ar: 'تمنع الفهارس إرجاع كل الصفوف' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Index selectively based on real `WHERE`, `JOIN`, and `ORDER BY` query patterns (verified via `EXPLAIN ANALYZE`).',
      ar: 'أنشئ الفهارس بذكاء على الأعمدة التي تُفلتر أو تُربط بكثرة (وبعد فحصها بـ EXPLAIN ANALYZE) لتوازن بين سرعة القراءة والكتابة.',
    },
  },
  {
    id: 'backend-exam-13',
    languageId: 'backend',
    topicTag: { en: 'Password Hashing vs Encryption', ar: 'تجزئة كلمات المرور بمولّد ملح' },
    difficulty: 'synthesis',
    question: {
      en: 'Why must user passwords be stored using a slow salted adaptive hash (`bcrypt` or `argon2id`) instead of plain SHA-256 or reversible AES encryption?',
      ar: 'لماذا يجب حفظ كلمات المرور بخوارزمية تجزئة بطيئة مع Salt مثل `bcrypt` أو `argon2id` بدلاً من SHA-256 العادي أو التشفير العكسي AES؟',
    },
    options: [
      { en: 'AES is reversible if the key leaks, and fast SHA-256 can be brute-forced at billions/sec on GPUs; salted bcrypt/argon2 resists rainbow tables and slows brute force exponentially', ar: 'تشفير AES قابل لفك التشفير عند تسرب المفتاح، و SHA-256 السريع يسهل كسره بتجريب المليارات؛ بينما bcrypt/argon2 مع Salt تبطئ التخمين وتمنع جداول القوس قزح' },
      { en: 'Passwords hashed with bcrypt can be decrypted cleanly for "Forgot Password" emails', ar: 'يمكن فك تشفير bcrypt لإرسال كلمة المرور بالبريد' },
      { en: 'PostgreSQL cannot store hex strings from SHA-256', ar: 'لا تحفظ PostgreSQL مخرجات SHA-256' },
      { en: 'bcrypt compresses passwords into shorter strings for faster login', ar: 'تضغط bcrypt كلمة المرور لتسريع الدخول' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Hashing is strictly one-way (verify via `bcrypt.compare`, reset via time-limited random token). Unique per-user salts + intentional work factor defeat leaked database dumps.',
      ar: 'التجزئة أحادية الاتجاه لا تُعكس أبداً، وإضافة Salt فريد ومعامل كلفة زمني تحمي المستخدمين حتى لو تسرّب جدول المستخدمين.',
    },
  },
  {
    id: 'backend-exam-14',
    languageId: 'backend',
    topicTag: { en: 'JWT vs HttpOnly Cookies & Secrets', ar: 'أمان رموز الجلسة و HttpOnly Cookies' },
    difficulty: 'synthesis',
    question: {
      en: 'Why is storing an authentication JWT inside an `HttpOnly; Secure; SameSite=Lax` cookie safer against XSS token theft than storing it in `localStorage`?',
      ar: 'لماذا يُعد حفظ رمز التوثيق داخل Cookie مضبوط بـ `HttpOnly; Secure; SameSite=Lax` أكثر أماناً ضد سرقة الجلسة بـ XSS مقارنة بحفظه في `localStorage`؟',
    },
    options: [
      { en: 'JavaScript cannot read `HttpOnly` cookies via `document.cookie`, whereas any injected XSS script can read and exfiltrate `localStorage` instantly', ar: 'لأن JavaScript لا يستطيع قراءة ملفات تعريف الارتباط `HttpOnly`، بينما أي سكربت XSS يسرق `localStorage` بسطر واحد' },
      { en: 'HttpOnly cookies cannot be sent to the backend server', ar: 'ملفات HttpOnly لا تُرسل إلى الخادم' },
      { en: 'localStorage resets automatically every 15 minutes', ar: 'يُمسح localStorage كل 15 دقيقة' },
      { en: 'SameSite=Lax disables HTTPS requirement', ar: 'يعطل SameSite=Lax حاجة HTTPS' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'HttpOnly blocks client JS access completely while browsers attach cookies automatically over HTTPS (`Secure`) and mitigate CSRF via `SameSite`.',
      ar: 'خاصية HttpOnly تحجب الكوكيز عن قراءة الجافاسكريبت مع إرسالها تلقائياً عبر HTTPS وضبط SameSite.',
    },
  },
  {
    id: 'backend-exam-15',
    languageId: 'backend',
    topicTag: { en: 'CORS Browser Security Model', ar: 'آلية CORS بين الواجهة والخادم' },
    difficulty: 'debug',
    question: {
      en: 'Your frontend at `http://localhost:3000` calls your API at `http://localhost:5000`, and the browser blocks the response with a CORS error—yet `curl` and VS Code REST Client succeed with `200 OK`! Why?',
      ar: 'تطبيقك على `localhost:3000` يطلب `localhost:5000` فيرفضه المتصفح برسالة CORS، بينما ينجح الطلب بـ `200 OK` من `curl` و REST Client في VS Code! لماذا؟',
    },
    options: [
      { en: 'CORS is enforced strictly by web browsers (Same-Origin Policy), not by Node/curl; the API server must emit `Access-Control-Allow-Origin` headers (or serve via same-origin proxy)', ar: 'سياسة CORS يفرضها المتصفح فقط (Same-Origin Policy) لحماية المستخدم، بينما curl يتصل مباشرة؛ لذا يجب أن يرسل الخادم ترويسات `Access-Control-Allow-Origin` أو يخدم من نفس الأصل' },
      { en: 'REST Client disables TCP port checks', ar: 'يتجاوز REST Client فحص المنافذ' },
      { en: 'CORS errors mean the database crashed', ar: 'خطأ CORS يعني توقف قاعدة البيانات' },
      { en: 'Add `Access-Control-Allow-Origin: *` inside React index.html `<meta>`', ar: 'تضاف ترويسة CORS داخل وسم meta في index.html' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Browsers protect users by enforcing Same-Origin Policy unless the server explicitly opts in via CORS response headers for allowed origins.',
      ar: 'المتصفح هو من يحجب الرد لعدم تطابق المنفذ/الأصل ما لم يصرح الخادم بـ CORS للأصول الموثوقة (أو نستخدم خادم Proxy موحد).',
    },
  },
  {
    id: 'backend-exam-16',
    languageId: 'backend',
    topicTag: { en: 'VS Code Backend Workflow (.env & REST Client)', ar: 'بيئة عمل Backend في VS Code' },
    difficulty: 'applied',
    question: {
      en: 'In a full-stack repository inside VS Code, which combination keeps credentials safe while giving fast API & DB debugging?',
      ar: 'في مشروع Backend داخل VS Code، أي أسلوب يجمع بين حماية الأسرار وسرعة اختبار نقاط النهاية؟',
    },
    options: [
      { en: 'Put real keys in `.env` (gitignored), commit only placeholders in `.env.example`, test endpoints inside VS Code using `.http` REST Client / Thunder Client files, and set breakpoints in Express route handlers', ar: 'حفظ المفاتيح الفعلية في `.env` (المُدرج في `.gitignore`)، ومشاركة القوالب فقط في `.env.example`، واختبار الطلبات داخل VS Code عبر ملفات `.http`/Thunder Client مع نقاط توقف Debugger في المسارات' },
      { en: 'Commit `.env` to GitHub so teammates save time', ar: 'رفع `.env` إلى GitHub لتوفير الوقت' },
      { en: 'Hardcode DB passwords inside `src/App.tsx`', ar: 'كتابة كلمة مرور القاعدة داخل App.tsx' },
      { en: 'Restart the entire OS after changing every route', ar: 'إعادة تشغيل الجهاز بعد تعديل كل مسار' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Separating `.env` (secret, untracked) from `.env.example` (template, tracked) plus VS Code REST Client & Node Debugger creates a fast, leak-free engineering workflow.',
      ar: 'عزل `.env` عن Git، مع اختبار `.http` و Node Debugger داخل VS Code، يحمي المفاتيح ويسرّع التطوير.',
    },
  },
  {
    id: 'backend-exam-17',
    languageId: 'backend',
    topicTag: { en: 'Express Static vs API Route Precedence', ar: 'تعارض مسارات API والملفات الثابتة' },
    difficulty: 'debug',
    codeSnippet: `app.use(express.static('dist'));
app.get('*', (req, res) => res.sendFile('dist/index.html'));
app.get('/api/courses', (req, res) => res.json(courses));`,
    question: {
      en: 'When `GET /api/courses` is requested in production, why does the browser receive HTML (`<!doctype html>`) instead of JSON?',
      ar: 'عند طلب `GET /api/courses` في الإنتاج، لماذا يستلم المتصفح صفحة HTML بدلاً من JSON؟',
    },
    options: [
      { en: 'The SPA wildcard `app.get("*", ...)` sits BEFORE `/api/courses` and intercepts every unmatched route first—API routes must always be mounted BEFORE the SPA catch-all!', ar: 'مسار الجوكر `app.get("*")` مسجّل قبل `/api/courses` فيلتقط كل الطلبات أولاً! يجب دائماً تعريف جميع مسارات `/api/*` قبل مسار الواجهة العام' },
      { en: 'express.static blocks JSON serialization', ar: 'تعطل express.static صيغة JSON' },
      { en: 'app.get("*") only matches images', ar: 'يطابق * الصور فقط' },
      { en: 'res.json() converts arrays into HTML automatically', ar: 'تحول res.json المصفوفات إلى HTML' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Every full-stack Express + React/Vite server must register `/api/*` routes first, static assets, and finally the SPA fallback `index.html` last (ideally guarding `/api/*` from falling back to HTML).',
      ar: 'في الخوادم التي تخدم React و Express معاً، تُعرّف مسارات `/api/*` أولاً ثم الملفات الثابتة وأخيراً مسار SPA الافتراضي.',
    },
  },
  {
    id: 'backend-exam-18',
    languageId: 'backend',
    topicTag: { en: 'Parameterized LIMIT/OFFSET Pagination', ar: 'تقسيم الصفحات الآمن في SQL' },
    difficulty: 'applied',
    codeSnippet: `SELECT id, title, created_at
FROM lessons
ORDER BY created_at DESC, id DESC
LIMIT $1 OFFSET $2;`,
    question: {
      en: 'Why include `, id DESC` as a tie-breaker in `ORDER BY created_at DESC, id DESC` when paginating?',
      ar: 'لماذا يُضاف `, id DESC` مع `ORDER BY created_at DESC` عند تقسيم الصفحات بـ LIMIT و OFFSET؟',
    },
    options: [
      { en: 'If multiple rows share the exact same `created_at` timestamp, SQL order is non-deterministic without a unique tie-breaker—causing rows to duplicate or vanish between Page 1 and Page 2', ar: 'إذا تساوى صفان في توقيت `created_at` يصبح الترتيب غير حتمي دون مفتاح فريد كـ `id`، ما يسبب تكرار أو اختفاء صفوف بين الصفحة الأولى والثانية' },
      { en: 'PostgreSQL forbids LIMIT without two ORDER BY columns', ar: 'تمنع PostgreSQL استخدام LIMIT بعمود ترتيب واحد' },
      { en: 'id DESC removes duplicate rows automatically', ar: 'يحذف id DESC التكرارات من الجدول' },
      { en: 'OFFSET cannot exceed 10 without id DESC', ar: 'لا يتجاوز OFFSET الرقم 10 بدون id DESC' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Deterministic sorting (`timestamp + unique primary key`) ensures consistent pagination pages (and keyset/cursor pagination scales even better on huge tables).',
      ar: 'إضافة العمود الفريد id للترتيب يضمن ثبات صفحات النتائج ومنع القفز أو التكرار عند التصفح.',
    },
  },
  {
    id: 'backend-exam-19',
    languageId: 'backend',
    topicTag: { en: 'N+1 Query Problem', ar: 'مشكلة استعلامات N+1 في الخادم' },
    difficulty: 'synthesis',
    codeSnippet: `const courses = (await db.query('SELECT * FROM courses')).rows;
for (const c of courses) {
  c.lessons = (await db.query('SELECT * FROM lessons WHERE course_id = $1', [c.id])).rows;
}`,
    question: {
      en: 'Suppose there are 200 courses. How many database round-trips does this code perform, and how do you eliminate the N+1 bottleneck?',
      ar: 'لنفترض وجود 200 مسار. كم رحلة استعلام ينفذها هذا الكود لقاعدة البيانات، وكيف تعالج مشكلة N+1؟',
    },
    options: [
      { en: '201 queries (1 + 200 inside the loop)! Replace with a single JOIN or batch `WHERE course_id = ANY($1)` query and group in memory', ar: '201 استعلاماً (1 + 200 داخل الحلقة)! الحل استخدام JOIN واحد أو استعلام دفعة `WHERE course_id = ANY($1)` ثم التجميع في الذاكرة' },
      { en: '1 query because Node.js batches loops automatically', ar: 'استعلام واحد لأن Node.js يدمج الحلقات تلقائياً' },
      { en: '2 queries maximum', ar: 'استعلامان كحد أقصى' },
      { en: 'Use setTimeout inside the for loop', ar: 'وضع setTimeout داخل الحلقة' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Executing a SQL query inside a `for` loop triggers linear latency explosion (N+1). Fetch related records in 1–2 set-based SQL queries instead.',
      ar: 'وضع الاستعلام داخل حلقة يضاعف زمن الشبكة بعدد السجلات؛ استخدم JOIN أو تصفية المصفوفة `ANY($1)` لاختصارها لاستعلامين كحد أقصى.',
    },
  },
  {
    id: 'backend-exam-20',
    languageId: 'backend',
    topicTag: { en: 'Graceful Async Route Errors', ar: 'التقاط أخطاء async في Express' },
    difficulty: 'debug',
    codeSnippet: `app.get('/api/stats', async (req, res, next) => {
  try {
    const data = await loadStats();
    res.json(data);
  } catch (err) {
    next(err);
  }
});`,
    question: {
      en: 'In Express 4, what happens if you remove try/catch + `next(err)` and `loadStats()` throws/rejects?',
      ar: 'في Express 4، ماذا يحدث إذا حذفت try/catch و `next(err)` وحدث خطأ داخل `loadStats()`؟',
    },
    options: [
      { en: 'The rejected Promise isn’t forwarded to your central error middleware—leaving the HTTP request hanging forever until timeout (or crashing the process)!', ar: 'لا يصل الخطأ غير المتزامن إلى معالج الأخطاء المركزي في Express 4، فيبقى طلب المستخدم معلقاً حتى ينتهي الوقت أو يتعطل الخادم!' },
      { en: 'Express 4 catches async rejections automatically without next(err)', ar: 'يلتقط Express 4 كل الأخطاء غير المتزامنة تلقائياً' },
      { en: 'res.json() sends 500 automatically on unhandled rejections', ar: 'ترسل res.json رمز 500 تلقائياً' },
      { en: 'next(err) skips the central error handler', ar: 'يتخطى next(err) معالج الأخطاء المركزي' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Express 4 does not catch Promise rejections from async route callbacks automatically (Express 5 adds this). Always wrap with `try { ... } catch (err) { next(err); }` or an `asyncHandler` wrapper.',
      ar: 'في Express 4 يجب تمرير أخطاء async صراحةً إلى `next(err)` كي لا يبقى الطلب معلقاً بلا استجابة.',
    },
  },
  {
    id: 'backend-exam-21',
    languageId: 'backend',
    topicTag: { en: 'Rate Limiting & Input Bounds', ar: 'تحديد المعدل وفحص حدود المدخلات' },
    difficulty: 'applied',
    question: {
      en: 'Why should endpoints like `POST /api/login` enforce rate limiting AND endpoints accepting `limit` enforce strict upper bounds (e.g., `Math.min(Math.max(1, limit), 100)`)?',
      ar: 'لماذا نطبق تحديد معدل الطلبات (Rate Limiting) على `/api/login` وحدوداً قصوى لمعامل `limit` في نقاط القراءة؟',
    },
    options: [
      { en: 'Rate limiting blocks automated credential-stuffing/brute-force attacks, while capping `limit` prevents `?limit=10000000` from exhausting server RAM/DB CPU (DoS)', ar: 'يصد Rate Limiting هجمات التخمين المتكررة على تسجيل الدخول، وتقييد `limit` يمنع إغراق الذاكرة وقاعدة البيانات بطلب مليون سجل دفعة واحدة' },
      { en: 'Rate limiting improves CSS rendering speed', ar: 'يسرع Rate Limiting رسم CSS' },
      { en: 'Unbounded LIMIT queries are faster than LIMIT 50', ar: 'الاستعلام بلا حد أسرع من تحديد 50' },
      { en: 'SQL automatically caps all queries to 20 rows', ar: 'تقيد SQL كل النتائج بـ 20 صفاً تلقائياً' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Defensive API design guards every public route against brute-force abuse and resource-exhaustion payloads.',
      ar: 'الواجهات الخلفية الآمنة تحدّ من محاولات الهجوم المتكررة وتضبط أحجام الاستجابة لحماية موارد الخادم.',
    },
  },
  {
    id: 'backend-exam-22',
    languageId: 'backend',
    topicTag: { en: 'Null Handling in SQL (`IS NULL`)', ar: 'التعامل مع NULL في شروط SQL' },
    difficulty: 'debug',
    codeSnippet: `SELECT id, title FROM tasks WHERE deleted_at = NULL;`,
    question: {
      en: 'Why does this query ALWAYS return 0 rows even when `deleted_at` is empty/null across the whole table?',
      ar: 'لماذا يرجع هذا الاستعلام صفراً من الصفوف دائماً حتى عندما تكون `deleted_at` فارغة تماماً؟',
    },
    options: [
      { en: 'In SQL three-valued logic, anything compared with `= NULL` evaluates to UNKNOWN (falsy); you MUST write `WHERE deleted_at IS NULL`', ar: 'في منطق SQL الثلاثي، أي مقارنة بـ `= NULL` تعطي UNKNOWN وليست TRUE؛ الصحيح كتابة `WHERE deleted_at IS NULL`' },
      { en: 'deleted_at is a reserved SQL keyword', ar: 'كلمة deleted_at محجوزة في SQL' },
      { en: 'You must write `== NULL` with double equals', ar: 'يجب كتابة `== NULL` بعلامتي يساوي' },
      { en: 'NULL equals empty string `""` in SQL', ar: 'القيمة NULL تساوي النص الفارغ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'NULL represents unknown/missing state—even `NULL = NULL` is UNKNOWN in SQL. Always use `IS NULL` / `IS NOT NULL` (or `COALESCE`).',
      ar: 'تمثل NULL غياب القيمة، وحتى `NULL = NULL` لا تعطي TRUE في SQL؛ نستخدم دائماً `IS NULL` أو `IS NOT NULL`.',
    },
  },
  {
    id: 'backend-exam-23',
    languageId: 'backend',
    topicTag: { en: 'Connection Pooling (`pg.Pool`)', ar: 'مجمع الاتصالات Connection Pool' },
    difficulty: 'applied',
    question: {
      en: 'Why do production Node.js APIs instantiate a shared `Pool` once at startup rather than opening and closing a brand-new TCP/TLS database connection per HTTP request?',
      ar: 'لماذا تستخدم خوادم Node.js الإنتاجية `Pool` مشتركاً عند بدء التشغيل بدلاً من فتح اتصال جديد وإغلاقه مع كل طلب HTTP؟',
    },
    options: [
      { en: 'Opening/authenticating new DB connections per request adds huge latency and quickly hits the database `max_connections` ceiling under concurrent traffic; a Pool reuses warm connections safely', ar: 'فتح اتصال جديد والمصادقة مع كل طلب يضيف بطئاً كبيراً ويستنفد الحد الأقصى للاتصالات في القاعدة؛ بينما يعيد الـ Pool تدوير اتصالات جاهزة بأمان' },
      { en: 'Pool encrypts SQL queries into GraphQL', ar: 'يحوّل Pool الاستعلامات إلى GraphQL' },
      { en: 'PostgreSQL allows only 1 Client connection per machine', ar: 'لا تسمح PostgreSQL إلا باتصال واحد فقط' },
      { en: 'Pool stores database tables inside browser cookies', ar: 'يخزن الجداول في الكوكيز' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Connection pooling bounds active DB sockets, eliminates handshake overhead per request, and protects PostgreSQL under traffic spikes.',
      ar: 'مجمع الاتصالات يوفر تكلفة التأسيس المتكرر ويضبط سقف الاتصالات المفتوحة مع قاعدة البيانات.',
    },
  },
  {
    id: 'backend-exam-24',
    languageId: 'backend',
    topicTag: { en: 'Content-Type & Status Codes', ar: 'ترويسات المحتوى ورموز الاستجابة' },
    difficulty: 'debug',
    codeSnippet: `// Client:
fetch('/api/notes', {
  method: 'POST',
  body: JSON.stringify({ text: 'Hello' }),
});`,
    question: {
      en: 'Why does Express `express.json()` parse `req.body` as `{}` (empty!) when this `fetch` reaches the server?',
      ar: 'لماذا يقرأ Express حقل `req.body` ككائن فارغ `{}` عند وصول طلب `fetch` هذا إلى الخادم؟',
    },
    options: [
      { en: 'The `Content-Type: application/json` header is missing (browser defaults string bodies to `text/plain`), so `express.json()` skips parsing it!', ar: 'ترويسة `Content-Type: application/json` مفقودة (فيرسلها المتصفح كـ `text/plain`)، فيتجاهلها محلل `express.json()` وتبقى req.body فارغة!' },
      { en: 'JSON.stringify strips the `text` key in POST requests', ar: 'تحذف JSON.stringify الحقل في POST' },
      { en: 'fetch cannot send JSON over localhost', ar: 'لا يرسل fetch بيانات JSON على localhost' },
      { en: 'Express only accepts XML payloads by default', ar: 'يقبل Express صيغة XML فقط' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Middleware `express.json()` only parses requests whose `Content-Type` matches `application/json`. Always set `headers: { "Content-Type": "application/json" }` on JSON requests.',
      ar: 'لا يحلّل `express.json()` الطلب إلا إذا حمل الترويسة `Content-Type: application/json`.',
    },
  },
  {
    id: 'backend-exam-25',
    languageId: 'backend',
    topicTag: { en: 'Server Port Binding & Process Lifecycle', ar: 'منفذ الخادم ومتغير PORT' },
    difficulty: 'applied',
    codeSnippet: `const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, '0.0.0.0', () => console.log(\`Listening on \${PORT}\`));`,
    question: {
      en: 'Why read `process.env.PORT` with a fallback AND bind to `0.0.0.0` (instead of hardcoding `3000` on `127.0.0.1` only) when deploying containerized/cloud apps?',
      ar: 'لماذا نستخدم `process.env.PORT` مع قيمة احتياطية ونربط بـ `0.0.0.0` بدلاً من حصر الخادم في `127.0.0.1` عند النشر؟',
    },
    options: [
      { en: 'Cloud hosts dynamically inject `PORT`, and binding `0.0.0.0` accepts incoming traffic routed through container/reverse-proxy network interfaces (whereas 127.0.0.1 rejects external container traffic)', ar: 'منصات الاستضافة تحدد المنفذ عبر `PORT`، والربط على `0.0.0.0` يسمح باستقبال الطلبات عبر شبكة الحاوية والوكيل العكسي بدلاً من رفضها' },
      { en: '0.0.0.0 disables HTTPS requirements', ar: 'يعطل 0.0.0.0 الحاجة لـ HTTPS' },
      { en: 'process.env.PORT runs the server inside the browser tab', ar: 'يشغل الخادم داخل تبويب المتصفح' },
      { en: '127.0.0.1 cannot serve HTML files', ar: 'لا يستطيع 127.0.0.1 تقديم ملفات HTML' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Cloud platforms assign `process.env.PORT` and forward external requests across the container interface (`0.0.0.0`), while local dev falls back smoothly to `3000`.',
      ar: 'تعتمد خدمات النشر على تمرير المنفذ في `process.env.PORT` والوصول عبر واجهة الشبكة `0.0.0.0`.',
    },
  },
  {
    id: 'backend-exam-26',
    languageId: 'backend',
    topicTag: { en: 'Schema Normalization vs Duplication', ar: 'تطبيع الجداول وتفادي التكرار' },
    difficulty: 'synthesis',
    question: {
      en: 'Storing `author_name` and `author_email` repeated across 50,000 rows in `articles` causes update anomalies when an author changes their email. What relational schema fix resolves this cleanly?',
      ar: 'تكرار `author_name` و `author_email` داخل 50,000 صف في جدول `articles` يسبب تضارباً عند تحديث بريد المؤلف. ما التصميم العلائقي الصحيح؟',
    },
    options: [
      { en: 'Normalize authors into a separate `authors` table with primary key `id`, keep only `author_id` foreign key in `articles`, and JOIN when querying', ar: 'فصل المؤلفين في جدول `authors` بمفتاح أساسي `id`، والاكتفاء بوضع `author_id` كمفتاح أجنبي في `articles` مع استخدام JOIN عند القراءة' },
      { en: 'Store all 50,000 articles inside a single JSON string cell', ar: 'حفظ جميع المقالات في خلية نصية واحدة' },
      { en: 'Duplicate the email into three more tables for safety', ar: 'نسخ البريد إلى ثلاثة جداول إضافية' },
      { en: 'Drop primary keys from both tables', ar: 'حذف المفاتيح الأساسية' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Relational normalization puts each entity in its own table with a single source of truth—updating an email in 1 row updates every linked article immediately.',
      ar: 'التطبيع يجعل كل كيان في جدوله الخاص كمصدر وحيد للحقيقة، فيكفي تحديث البريد في صف واحد ليظهر في كل المقالات.',
    },
  },
  {
    id: 'backend-exam-27',
    languageId: 'backend',
    topicTag: { en: 'Health Checks & Structured Logs', ar: 'مسارات فحص الجاهزية والسجلات' },
    difficulty: 'applied',
    codeSnippet: `app.get('/api/health', async (req, res) => {
  await db.query('SELECT 1');
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});`,
    question: {
      en: 'Why do production APIs include a lightweight `/api/health` endpoint checking database reachability (`SELECT 1`)?',
      ar: 'لماذا تضم الخوادم الإنتاجية مسار فحص مثل `/api/health` يتحقق من اتصال قاعدة البيانات عبر `SELECT 1`؟',
    },
    options: [
      { en: 'Load balancers, uptime monitors, and deployment pipelines ping `/api/health` to verify the process AND its DB connection are live before routing user traffic', ar: 'تستخدمه موازنات الحمل ومنصات النشر للتأكد من أن الخادم متصل فعلياً بقاعدة البيانات قبل توجيه زيارات المستخدمين إليه' },
      { en: 'SELECT 1 rebuilds corrupted table indexes', ar: 'يعيد SELECT 1 بناء فهارس الجداول' },
      { en: 'It clears expired cookies in users’ browsers', ar: 'يمسح الكوكيز المنتهية من المتصفحات' },
      { en: 'Express refuses to start without /api/health', ar: 'يرفض Express الإقلاع بدونه' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A process listening on port 3000 isn’t truly healthy if its database socket failed; `/api/health` verifies end-to-end readiness cleanly.',
      ar: 'فحص العملية وحدها لا يكفي إذا انقطع الاتصال بقاعدة البيانات؛ مسار الصحة يثبت الجاهزية الكاملة.',
    },
  },
  {
    id: 'backend-exam-28',
    languageId: 'backend',
    topicTag: { en: 'REST Idempotency & Double-Submit', ar: 'الاستقرار عند إعادة المحاولة Idempotency' },
    difficulty: 'synthesis',
    question: {
      en: 'Why are `GET`, `PUT`, and `DELETE` defined as idempotent in HTTP, whereas `POST` is NOT—and how does that affect retrying a failed payment request?',
      ar: 'لماذا تُعد `GET` و `PUT` و `DELETE` عمليات Idempotent في HTTP بينما `POST` ليست كذلك، وكيف يؤثر ذلك عند إعادة إرسال طلب دفع؟',
    },
    options: [
      { en: 'Repeating PUT/DELETE leaves the target resource in the same state, whereas blindly retrying POST `/charge` charges the card twice unless guarded by an Idempotency-Key + UNIQUE DB constraint', ar: 'تكرار PUT أو DELETE يبقي الحالة النهائية واحدة، بينما تكرار POST دون `Idempotency-Key` وقيد فريد في القاعدة قد يخصم المبلغ مرتين!' },
      { en: 'POST requests cannot fail over Wi-Fi', ar: 'طلبات POST لا تفشل أبداً على الشبكة' },
      { en: 'GET creates new rows on every refresh', ar: 'ينشئ GET صفاً جديداً عند كل تحديث' },
      { en: 'HTTP automatically blocks duplicate POST calls across the internet', ar: 'يحجب HTTP تكرار POST تلقائياً' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Idempotency keys stored with a UNIQUE index let backends recognize retried requests safely and return the original receipt instead of charging twice.',
      ar: 'حفظ مفتاح Idempotency مع قيد فريد في قاعدة البيانات يمنع تكرار الخصم أو إنشاء سجلات مكررة عند تقطع الشبكة.',
    },
  },
  {
    id: 'backend-exam-29',
    languageId: 'backend',
    topicTag: { en: 'Validation & Type Coercion on Params', ar: 'التحقق من معاملات الرابط req.params' },
    difficulty: 'debug',
    codeSnippet: `app.get('/api/lessons/:id', async (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid lesson id' });
  }
  const { rows } = await db.query('SELECT id, title FROM lessons WHERE id = $1', [id]);
  if (!rows[0]) return res.status(404).json({ error: 'Not found' });
  return res.json(rows[0]);
});`,
    question: {
      en: 'What happens cleanly when a client requests `/api/lessons/abc` instead of letting `"abc"` hit PostgreSQL as an integer parameter?',
      ar: 'ما السلوك النظيف الذي يحققه التحقق المبكر في هذا المسار عند طلب `/api/lessons/abc` بدلاً من تمرير `"abc"` إلى قاعدة البيانات؟',
    },
    options: [
      { en: 'Returns an explicit `400 Bad Request` immediately instead of wasting a DB round-trip and throwing a 500 PostgreSQL integer-syntax error', ar: 'يرد فوراً برمز `400 Bad Request` واضح بدلاً من إهدار استعلام قاعدة البيانات وتسببه في خطأ 500 لتعذر تحويل النص لرقم' },
      { en: 'PostgreSQL converts "abc" to id 0 silently', ar: 'تحول PostgreSQL النص "abc" إلى 0 تلقائياً' },
      { en: 'Returns 200 OK with empty array', ar: 'يعيد 200 مع مصفوفة فارغة' },
      { en: 'Number("abc") evaluates to 1', ar: 'تتحول "abc" رقمياً إلى 1' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Validating route params and bodies at the Express edge catches malformed input early as `400`, keeping `500` strictly for unexpected server failures.',
      ar: 'التحقق من المعاملات والمدخلات عند بوابة Express يعيد 400 واضحة للعميل ويجعل 500 مقتصراً على الأعطال الحقيقية.',
    },
  },
  {
    id: 'backend-exam-30',
    languageId: 'backend',
    topicTag: { en: 'Full-Stack Backend & SQL Synthesis', ar: 'تكامل مسار الخادم وقواعد البيانات' },
    difficulty: 'synthesis',
    question: {
      en: 'Which checklist best reflects production-grade Backend & SQL mastery in VS Code?',
      ar: 'أي قائمة معايير تثبت إتقاناً متكاملاً لمسار Backend و SQL في بيئة VS Code؟',
    },
    options: [
      { en: 'Ordered Express middleware (`express.json` -> validated `/api/*` routes -> 4-arg error handler), parameterized SQL (`$1`) with explicit column projections, normalized tables with PK/FK/Indexes & Transactions, bcrypt/HttpOnly auth, `.env` kept out of Git, and tested via VS Code REST Client + SQLTools + Node Debugger', ar: 'ترتيب طبقات Express بدقة، استعلامات SQL معلمية (`$1`) مع تحديد الأعمدة الآمنة، جداول مطبعة بمفاتيح وعلاقات ومعاملات ACID، تجزئة bcrypt وكوكيز HttpOnly، عزل أسرار `.env`، والاختبار في VS Code بـ REST Client و SQLTools ومصحح Node' },
      { en: 'Interpolating `req.body` into raw SQL strings with `SELECT *` and returning stack traces to the UI', ar: 'دمج المدخلات مباشرة في نصوص SQL مع SELECT * وكشف تفاصيل الأخطاء للمستخدم' },
      { en: 'Putting database secrets in `VITE_DB_PASS` and omitting all foreign key constraints', ar: 'وضع كلمة مرور القاعدة في متغيرات الواجهة وإلغاء القيود العلائقية' },
      { en: 'Handling every error with 200 OK and opening a new DB client without closing on every route', ar: 'إرجاع 200 عند كل خطأ وفتح اتصال قاعدة جديد لكل طلب دون Pool' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Backend engineering mastery unifies secure server boundaries, clean REST contracts, relational integrity in SQL, and disciplined VS Code testing & secrets hygiene.',
      ar: 'إتقان هندسة الخادم يجمع بين أمان الحدود، وضوح عقود REST، سلامة العلاقات في SQL، واحترافية أدوات الاختبار والأسرار في VS Code.',
    },
  },
];
