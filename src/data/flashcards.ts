import { FlashcardCategory } from './learningPaths';
import { LocalizedText } from './types';

export type FlashcardRating = 'again' | 'hard' | 'good' | 'easy';

export interface FlashcardSpec {
  id: string;
  category: FlashcardCategory;
  categoryLabel: LocalizedText;
  languageId: 'html' | 'css' | 'javascript' | 'react' | 'backend';
  chapterId: string;
  lessonIds?: string[];
  chapterLabel: LocalizedText;
  front: LocalizedText;
  codeSnippet?: string;
  back: LocalizedText;
  takeaway: LocalizedText;
}

export interface FlashcardReviewState {
  cardId: string;
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
  dueAt: number; // epoch ms
  lastRating: FlashcardRating;
  totalReviews: number;
}

const DAY_MS = 24 * 60 * 60 * 1000;
const MINUTE_MS = 60 * 1000;

export function scheduleFlashcardReview(
  prev: FlashcardReviewState | undefined,
  cardId: string,
  rating: FlashcardRating,
  now = Date.now()
): FlashcardReviewState {
  const ease = prev?.easeFactor ?? 2.5;
  const reps = prev?.repetitions ?? 0;
  const prevInterval = prev?.intervalDays ?? 0;

  let nextEase = ease;
  let nextIntervalDays = 1;
  let nextReps = reps;
  let dueOffsetMs = DAY_MS;

  if (rating === 'again') {
    nextReps = 0;
    nextIntervalDays = 0;
    nextEase = Math.max(1.3, ease - 0.2);
    dueOffsetMs = 1 * MINUTE_MS;
  } else if (rating === 'hard') {
    nextReps = reps + 1;
    nextIntervalDays = prevInterval <= 0 ? 0.5 : Math.max(1, Math.round(prevInterval * 1.2 * 10) / 10);
    nextEase = Math.max(1.3, ease - 0.15);
    dueOffsetMs = nextIntervalDays * DAY_MS;
  } else if (rating === 'good') {
    nextReps = reps + 1;
    if (reps === 0) nextIntervalDays = 1;
    else if (reps === 1) nextIntervalDays = 3;
    else nextIntervalDays = Math.round(Math.max(1, prevInterval) * ease);
    dueOffsetMs = nextIntervalDays * DAY_MS;
  } else {
    nextReps = reps + 1;
    nextEase = Math.min(3.2, ease + 0.15);
    if (reps === 0) nextIntervalDays = 4;
    else nextIntervalDays = Math.round(Math.max(2, prevInterval) * nextEase * 1.3);
    dueOffsetMs = nextIntervalDays * DAY_MS;
  }

  return {
    cardId,
    intervalDays: nextIntervalDays,
    easeFactor: Number(nextEase.toFixed(2)),
    repetitions: nextReps,
    dueAt: now + dueOffsetMs,
    lastRating: rating,
    totalReviews: (prev?.totalReviews ?? 0) + 1,
  };
}

export function previewIntervalLabel(
  prev: FlashcardReviewState | undefined,
  rating: FlashcardRating,
  lang: 'en' | 'ar'
): string {
  const next = scheduleFlashcardReview(prev, prev?.cardId ?? 'tmp', rating, 0);
  if (next.dueAt < 60 * MINUTE_MS) {
    return lang === 'ar' ? '1 د' : '1m';
  }
  if (next.intervalDays < 1) {
    return lang === 'ar' ? '12 س' : '12h';
  }
  return lang === 'ar' ? `${next.intervalDays} ي` : `${next.intervalDays}d`;
}

export const flashcardsDeck: FlashcardSpec[] = [
  // JS Arrays & Async
  {
    id: 'fc-js-map-vs-foreach',
    category: 'js-arrays-async',
    categoryLabel: { en: 'JS Arrays & Async', ar: 'مصفوفات JS واللا تزامن' },
    languageId: 'javascript',
    chapterId: 'js-ch-02',
    chapterLabel: { en: 'JS · Ch 02', ar: 'JS · شابتر 02' },
    front: {
      en: 'When should you use Array.prototype.map() instead of forEach()?',
      ar: 'متى نستخدم Array.prototype.map() بدلاً من forEach()؟',
    },
    codeSnippet: `const titles = courses.map((c) => c.title);`,
    back: {
      en: 'map() returns a brand-new transformed array of the same length without mutating the original array. forEach() always returns undefined and is only for side effects.',
      ar: 'تُعيد map() مصفوفة جديدة محوّلة بنفس الطول دون تعديل الأصل، بينما forEach() تعيد undefined وتُستخدم للتنفيذ الجانبي فقط.',
    },
    takeaway: { en: 'Use map() whenever transforming data into UI lists or JSX.', ar: 'استخدم map() عند تحويل البيانات إلى قوائم واجهة.' },
  },
  {
    id: 'fc-js-filter-reduce',
    category: 'js-arrays-async',
    categoryLabel: { en: 'JS Arrays & Async', ar: 'مصفوفات JS واللا تزامن' },
    languageId: 'javascript',
    chapterId: 'js-ch-02',
    chapterLabel: { en: 'JS · Ch 02', ar: 'JS · شابتر 02' },
    front: {
      en: 'What does items.reduce((sum, x) => sum + x.price, 0) return?',
      ar: 'ماذا تُرجع الدالة items.reduce((sum, x) => sum + x.price, 0)؟',
    },
    codeSnippet: `const total = cart.reduce((acc, item) => acc + item.price, 0);`,
    back: {
      en: 'A single accumulated value computed across all elements, starting from the explicit initial accumulator 0 (which prevents crashes on empty arrays).',
      ar: 'قيمة واحدة متراكمة ناتجة عن جمع أسعار كل العناصر بدءاً من القيمة الأولية 0 التي تحمي من الخطأ مع المصفوفات الفارغة.',
    },
    takeaway: { en: 'Always pass the initial value as the second argument to reduce().', ar: 'مرّر القيمة الابتدائية دائماً كمعامل ثانٍ لـ reduce().' },
  },
  {
    id: 'fc-js-fetch-resok',
    category: 'js-arrays-async',
    categoryLabel: { en: 'JS Arrays & Async', ar: 'مصفوفات JS واللا تزامن' },
    languageId: 'javascript',
    chapterId: 'js-ch-04',
    chapterLabel: { en: 'JS · Ch 04', ar: 'JS · شابتر 04' },
    front: {
      en: 'Why does try/catch around await fetch() NOT automatically catch an HTTP 404 or 500?',
      ar: 'لماذا لا يلتقط try/catch حول await fetch() استجابات 404 و 500 تلقائياً؟',
    },
    codeSnippet: `if (!res.ok) throw new Error(\`HTTP \${res.status}\`);`,
    back: {
      en: 'fetch() only rejects on network loss or aborted requests. Valid HTTP responses (even 404/500) resolve with res.ok === false, so you must check !res.ok explicitly.',
      ar: 'ترفض fetch() الوعد فقط عند انقطاع الشبكة، أما استجابة 404 أو 500 فتصل كاستجابة ناجحة بـ res.ok = false لذا يجب فحصها يدوياً.',
    },
    takeaway: { en: 'Always guard: if (!res.ok) throw new Error(...).', ar: 'تحقق دائماً من if (!res.ok) قبل تحليل JSON.' },
  },
  {
    id: 'fc-js-nullish',
    category: 'js-arrays-async',
    categoryLabel: { en: 'JS Arrays & Async', ar: 'مصفوفات JS واللا تزامن' },
    languageId: 'javascript',
    chapterId: 'js-ch-05',
    chapterLabel: { en: 'JS · Ch 05', ar: 'JS · شابتر 05' },
    front: {
      en: 'What is the difference between nullish coalescing (??) and logical OR (||)?',
      ar: 'ما الفرق بين معامل الدمج (??) ومعامل الاختيار المنطقي (||)؟',
    },
    codeSnippet: `0 || 10  // 10\n0 ?? 10  // 0`,
    back: {
      en: '?? falls back ONLY when the left side is null or undefined, preserving valid falsy values like 0, "", or false. || replaces all falsy values.',
      ar: 'يعوّض ?? فقط عندما تكون القيمة null أو undefined ويحفظ 0 و ""، بينما يستبدل || جميع القيم السالبة منطقياً.',
    },
    takeaway: { en: 'Prefer ?? for numeric counters, empty search strings, and config defaults.', ar: 'فضّل ?? للأرقام والنصوص الفارغة.' },
  },
  {
    id: 'fc-js-debounce',
    category: 'js-arrays-async',
    categoryLabel: { en: 'JS Arrays & Async', ar: 'مصفوفات JS واللا تزامن' },
    languageId: 'javascript',
    chapterId: 'js-ch-05',
    chapterLabel: { en: 'JS · Ch 05', ar: 'JS · شابتر 05' },
    front: {
      en: 'How does debouncing an input listener prevent redundant API calls?',
      ar: 'كيف يمنع الـ Debounce تكرار طلبات البحث مع كل ضغطة حرف؟',
    },
    codeSnippet: `clearTimeout(timer);\ntimer = setTimeout(() => runSearch(q), 300);`,
    back: {
      en: 'Each keystroke cancels the previous pending timer via clearTimeout and starts a fresh delay, so the handler runs once only after the user pauses typing.',
      ar: 'كل ضغطة تلغي المؤقت السابق بـ clearTimeout وتبدأ مؤقتاً جديداً، فلا يعمل البحث إلا بعد توقف المستخدم قليلاً.',
    },
    takeaway: { en: 'Use clearTimeout + setTimeout for live search bars.', ar: 'ادمج clearTimeout مع setTimeout للبحث الحي.' },
  },
  {
    id: 'fc-js-promise-all',
    category: 'js-arrays-async',
    categoryLabel: { en: 'JS Arrays & Async', ar: 'مصفوفات JS واللا تزامن' },
    languageId: 'javascript',
    chapterId: 'js-ch-04',
    chapterLabel: { en: 'JS · Ch 04', ar: 'JS · شابتر 04' },
    front: {
      en: 'When should you prefer Promise.all([reqA, reqB]) over sequential awaits?',
      ar: 'متى يُفضّل استخدام Promise.all على التتابع عبر await؟',
    },
    codeSnippet: `const [user, stats] = await Promise.all([fetchUser(), fetchStats()]);`,
    back: {
      en: 'When two or more async operations are independent of each other—running them concurrently cuts total latency from sum(t1 + t2) down to max(t1, t2).',
      ar: 'عندما تكون الطلبات مستقلة لا تعتمد على بعضها؛ تشغيلها معاً يختصر الوقت من المجموع إلى أبطأ طلب فقط.',
    },
    takeaway: { en: 'Avoid sequential await waterfalls for unrelated fetches.', ar: 'تجنب الانتظار المتسلسل للطلبات المستقلة.' },
  },

  // CSS Layout & Specificity
  {
    id: 'fc-css-border-box',
    category: 'css-layout-specificity',
    categoryLabel: { en: 'CSS Layout & Specificity', ar: 'تخطيط CSS والأولوية' },
    languageId: 'css',
    chapterId: 'css-ch-02',
    chapterLabel: { en: 'CSS · Ch 02', ar: 'CSS · شابتر 02' },
    front: {
      en: 'How does box-sizing: border-box change width and height calculations?',
      ar: 'كيف يغيّر box-sizing: border-box طريقة حساب العرض والارتفاع؟',
    },
    codeSnippet: `*, *::before, *::after { box-sizing: border-box; }`,
    back: {
      en: 'In border-box, padding and border are included inside the declared width/height instead of expanding total element size outward (which prevents surprise overflow).',
      ar: 'يتم تضمين الـ padding والـ border داخل العرض المحدد بدلاً من إضافتهما للخارج، مما يمنع فيض العناصر.',
    },
    takeaway: { en: 'Always start stylesheets with box-sizing: border-box.', ar: 'ابدأ ملف CSS دائماً بـ box-sizing: border-box.' },
  },
  {
    id: 'fc-css-specificity',
    category: 'css-layout-specificity',
    categoryLabel: { en: 'CSS Layout & Specificity', ar: 'تخطيط CSS والأولوية' },
    languageId: 'css',
    chapterId: 'css-ch-01',
    chapterLabel: { en: 'CSS · Ch 01', ar: 'CSS · شابتر 01' },
    front: {
      en: 'Which selector has higher CSS specificity: #nav a (1,0,1) or header nav ul li a.active (0,1,5)?',
      ar: 'أيهما أعلى أولوية في CSS: (#nav a) أم (header nav ul li a.active)؟',
    },
    codeSnippet: `#nav a        /* (1, 0, 1) -> WINS */\nheader a.btn  /* (0, 1, 1) */`,
    back: {
      en: '#nav a wins! Specificity compares tuples left-to-right (IDs, Classes/Attributes/Pseudo-classes, Elements). A single ID (1,0,0) beats any number of classes or element tags.',
      ar: 'يفوز #nav a لأن المقارنة تبدأ بالمعرفات (IDs) أولاً؛ معرف واحد يتغلب على أي عدد من الأصناف والوسوم.',
    },
    takeaway: { en: 'Prefer reusable class selectors (.card) over ID selectors to keep specificity predictable.', ar: 'استخدم الأصناف لتفادي صعوبة تجاوز أولوية ID.' },
  },
  {
    id: 'fc-css-flex-align',
    category: 'css-layout-specificity',
    categoryLabel: { en: 'CSS Layout & Specificity', ar: 'تخطيط CSS والأولوية' },
    languageId: 'css',
    chapterId: 'css-ch-03',
    chapterLabel: { en: 'CSS · Ch 03', ar: 'CSS · شابتر 03' },
    front: {
      en: 'In Flexbox (flex-direction: row), what do justify-content and align-items control?',
      ar: 'في Flexbox الأفقي، بمَ يتحكم كل من justify-content و align-items؟',
    },
    codeSnippet: `.row { display: flex; justify-content: space-between; align-items: center; }`,
    back: {
      en: 'justify-content aligns along the Main Axis (horizontal in row), while align-items aligns along the Cross Axis (vertical in row). When flex-direction flips to column, their axes swap!',
      ar: 'justify-content للمحور الرئيسي (أفقي في row) و align-items للمحور المتعامد (عمودي)، وينعكسان عند التحويل إلى column.',
    },
    takeaway: { en: 'Remember: Main Axis = justify-content, Cross Axis = align-items.', ar: 'المحور الرئيسي لـ justify-content والمتعامد لـ align-items.' },
  },
  {
    id: 'fc-css-grid-minmax',
    category: 'css-layout-specificity',
    categoryLabel: { en: 'CSS Layout & Specificity', ar: 'تخطيط CSS والأولوية' },
    languageId: 'css',
    chapterId: 'css-ch-04',
    chapterLabel: { en: 'CSS · Ch 04', ar: 'CSS · شابتر 04' },
    front: {
      en: 'What does grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)) accomplish?',
      ar: 'ماذا يحقق السطر grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))؟',
    },
    codeSnippet: `.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }`,
    back: {
      en: 'It automatically fits as many >=220px columns as possible per row, stretches leftover space evenly (1fr), and wraps cleanly down to 1 column on narrow screens with zero media queries.',
      ar: 'يرتّب أكبر عدد من الأعمدة بحد أدنى 220px ويوزع المساحة المتبقية بالتساوي ويلتف تلقائياً على الجوال دون استعلامات @media.',
    },
    takeaway: { en: 'Use auto-fit + minmax for responsive card grids.', ar: 'أقوى صيغة لشبكات البطاقات المتجاوبة.' },
  },
  {
    id: 'fc-css-sticky-trap',
    category: 'css-layout-specificity',
    categoryLabel: { en: 'CSS Layout & Specificity', ar: 'تخطيط CSS والأولوية' },
    languageId: 'css',
    chapterId: 'css-ch-05',
    chapterLabel: { en: 'CSS · Ch 05', ar: 'CSS · شابتر 05' },
    front: {
      en: 'Why does position: sticky; top: 0 often fail inside a wrapper?',
      ar: 'لماذا تفشل خاصية position: sticky; top: 0 أحياناً؟',
    },
    codeSnippet: `.parent { /* overflow: hidden BREAKS child sticky! */ }`,
    back: {
      en: 'Two common reasons: missing an inset threshold like top: 0, or an ancestor element having overflow: hidden / auto / scroll which traps the sticky scroll context.',
      ar: 'غالباً بسبب غياب قيمة مثل top: 0 أو وجود overflow: hidden على أحد الآباء مما يمنع الالتصاق.',
    },
    takeaway: { en: 'Use overflow-x: clip if needed, never overflow: hidden above sticky.', ar: 'تجنب overflow: hidden فوق العناصر اللاصقة.' },
  },
  {
    id: 'fc-css-focus-visible',
    category: 'css-layout-specificity',
    categoryLabel: { en: 'CSS Layout & Specificity', ar: 'تخطيط CSS والأولوية' },
    languageId: 'css',
    chapterId: 'css-ch-05',
    chapterLabel: { en: 'CSS · Ch 05', ar: 'CSS · شابتر 05' },
    front: {
      en: 'Why use :focus-visible instead of removing outline: none everywhere?',
      ar: 'لماذا نستخدم :focus-visible بدلاً من إزالة الإطار بـ outline: none؟',
    },
    codeSnippet: `button:focus-visible { outline: 2px solid #111; outline-offset: 2px; }`,
    back: {
      en: 'Removing focus outlines breaks keyboard-only and assistive navigation. :focus-visible renders clear outlines on Tab keyboard focus while staying quiet on mouse clicks.',
      ar: 'حذف الإطار يحرم مستخدمي لوحة المفاتيح من معرفة موقعهم، بينما :focus-visible يُظهر الإطار للوحة المفاتيح فقط.',
    },
    takeaway: { en: 'Never write outline: none without replacing it with :focus-visible styling.', ar: 'لا تحذف إطار التركيز دون بديل واضح.' },
  },

  // HTTP Status & APIs
  {
    id: 'fc-http-200-201',
    category: 'http-apis',
    categoryLabel: { en: 'HTTP & APIs', ar: 'بروتوكول HTTP و APIs' },
    languageId: 'backend',
    chapterId: 'backend-ch-02',
    chapterLabel: { en: 'Backend · Ch 02', ar: 'Backend · شابتر 02' },
    front: {
      en: 'When do REST APIs return 200 OK vs 201 Created vs 204 No Content?',
      ar: 'متى نعيد الرمز 200 و 201 و 204 في واجهات REST؟',
    },
    codeSnippet: `res.status(201).json(newRecord);`,
    back: {
      en: '200 OK for successful reads/updates returning a body, 201 Created when a POST creates a new server resource, and 204 No Content for deletions with an empty body.',
      ar: '200 لنجاح القراءة والتحديث مع جسم، و 201 عند إنشاء سجل جديد عبر POST، و 204 عند الحذف بدون محتوى عائد.',
    },
    takeaway: { en: 'Use semantic 2xx status codes matching the operation.', ar: 'اختر رمز 2xx المطابق لنوع العملية.' },
  },
  {
    id: 'fc-http-401-403',
    category: 'http-apis',
    categoryLabel: { en: 'HTTP & APIs', ar: 'بروتوكول HTTP و APIs' },
    languageId: 'backend',
    chapterId: 'backend-ch-02',
    chapterLabel: { en: 'Backend · Ch 02', ar: 'Backend · شابتر 02' },
    front: {
      en: 'What is the exact difference between HTTP 401 Unauthorized and 403 Forbidden?',
      ar: 'ما الفرق الدقيق بين 401 Unauthorized و 403 Forbidden؟',
    },
    codeSnippet: `if (!req.user) return res.status(401).end();\nif (!req.user.isAdmin) return res.status(403).end();`,
    back: {
      en: '401 means "Unauthenticated" (who are you? — missing/invalid login token). 403 means "Forbidden" (we know who you are, but your role lacks permission).',
      ar: '401 يعني عدم تسجيل الدخول أو فشل المصادقة، أما 403 فيعني أنك مسجل دخول ولكن صلاحيتك لا تسمح بهذه العملية.',
    },
    takeaway: { en: '401 = Identity needed; 403 = Permission denied.', ar: '401 لغياب الهوية و 403 لغياب الصلاحية.' },
  },
  {
    id: 'fc-http-400-404',
    category: 'http-apis',
    categoryLabel: { en: 'HTTP & APIs', ar: 'بروتوكول HTTP و APIs' },
    languageId: 'backend',
    chapterId: 'backend-ch-01',
    chapterLabel: { en: 'Backend · Ch 01', ar: 'Backend · شابتر 01' },
    front: {
      en: 'When should a server return 400 Bad Request vs 404 Not Found?',
      ar: 'متى يعيد الخادم 400 Bad Request مقابل 404 Not Found؟',
    },
    codeSnippet: `if (!body.title) return res.status(400).json({ error: 'Title required' });`,
    back: {
      en: '400 Bad Request rejects malformed syntax or invalid client validation fields; 404 Not Found means the endpoint or requested record ID does not exist.',
      ar: '400 يعني خطأً في مدخلات أو تحقق العميل، و 404 يعني عدم وجود المسار أو السجل المطلوب.',
    },
    takeaway: { en: 'Validate payload inputs early and return 400 before hitting the database.', ar: 'تحقق من صحة المدخلات باكراً برمز 400.' },
  },
  {
    id: 'fc-http-500-503',
    category: 'http-apis',
    categoryLabel: { en: 'HTTP & APIs', ar: 'بروتوكول HTTP و APIs' },
    languageId: 'backend',
    chapterId: 'backend-ch-01',
    chapterLabel: { en: 'Backend · Ch 01', ar: 'Backend · شابتر 01' },
    front: {
      en: 'What do HTTP 500 Internal Server Error and 503 Service Unavailable indicate?',
      ar: 'علامَ يدل الرمزان 500 و 503؟',
    },
    codeSnippet: `} catch (err) { res.status(503).json({ error: 'Database unavailable' }); }`,
    back: {
      en: '5xx codes mean server-side failure: 500 indicates an unexpected unhandled server crash/exception, while 503 signals an upstream dependency (like DB or external API) is temporarily down.',
      ar: '500 يشير لعطل غير متوقع في كود الخادم، بينما 503 يعني أن الخدمة أو قاعدة البيانات غير متاحة مؤقتاً.',
    },
    takeaway: { en: 'Log full 5xx stack details server-side, never leak raw secrets to the browser.', ar: 'سجل تفاصيل العطل على الخادم ولا تكشف أسراراً للعميل.' },
  },
  {
    id: 'fc-sql-params',
    category: 'http-apis',
    categoryLabel: { en: 'HTTP & APIs', ar: 'بروتوكول HTTP و APIs' },
    languageId: 'backend',
    chapterId: 'backend-ch-04',
    chapterLabel: { en: 'Backend · Ch 04', ar: 'Backend · شابتر 04' },
    front: {
      en: 'Why must dynamic SQL values ALWAYS use placeholders ($1, $2) instead of template literals?',
      ar: 'لماذا يجب استخدام معاملات SQL ($1, $2) دائماً بدلاً من دمج المتغيرات بالنص؟',
    },
    codeSnippet: `await db.query('SELECT * FROM users WHERE id = $1', [req.params.id]);`,
    back: {
      en: 'String interpolation allows attackers to inject malicious SQL commands (SQL Injection). Parameterized placeholders bind user values strictly as data, never executable SQL.',
      ar: 'دمج النصوص يفتح ثغرة حقن SQL خطيرة، بينما المعاملات $1 تفصل البيانات عن أوامر الاستعلام كلياً.',
    },
    takeaway: { en: 'Never interpolate user input directly into SQL strings.', ar: 'لا تدمج مدخلات المستخدم في نص SQL أبداً.' },
  },
  {
    id: 'fc-http-secrets',
    category: 'http-apis',
    categoryLabel: { en: 'HTTP & APIs', ar: 'بروتوكول HTTP و APIs' },
    languageId: 'backend',
    chapterId: 'backend-ch-01',
    chapterLabel: { en: 'Backend · Ch 01', ar: 'Backend · شابتر 01' },
    front: {
      en: 'Where must API keys and database credentials live in a web application?',
      ar: 'أين يجب أن تُحفظ مفاتيح API وكلمات مرور قاعدة البيانات؟',
    },
    codeSnippet: `// Server route only:\nconst key = process.env.API_SECRET;`,
    back: {
      en: 'Exclusively in server-side environment variables (process.env.*) read inside backend routes or server proxies. Anything bundled into client JS or VITE_* is publicly inspectable.',
      ar: 'في متغيرات البيئة على الخادم فقط (process.env) خلف مسارات الخادم، لأن أي قيمة تصل للمتصفح يمكن لأي زائر قراءتها.',
    },
    takeaway: { en: 'Keep secrets on the server; proxy third-party calls via /api/*.', ar: 'أبقِ الأسرار داخل الخادم عبر نقاط /api/*.' },
  },

  // Browser, DOM & Accessibility
  {
    id: 'fc-dom-event-loop',
    category: 'browser-dom-a11y',
    categoryLabel: { en: 'Browser, DOM & A11y', ar: 'المتصفح و DOM والإتاحة' },
    languageId: 'javascript',
    chapterId: 'js-ch-04',
    chapterLabel: { en: 'JS · Ch 04', ar: 'JS · شابتر 04' },
    front: {
      en: 'In what order do synchronous code, Promise.then microtasks, and setTimeout(fn, 0) callbacks run?',
      ar: 'ما ترتيب تنفيذ الكود المتزامن و Promise.then و setTimeout(fn, 0)؟',
    },
    codeSnippet: `console.log('1');\nsetTimeout(() => console.log('3'), 0);\nPromise.resolve().then(() => console.log('2'));`,
    back: {
      en: '1) All synchronous Call Stack frames finish first ("1"). 2) The Microtask Queue drains completely ("2"). 3) Only then does the Event Loop pull the next Macrotask ("3").',
      ar: 'ينفذ المكدس المتزامن أولاً ("1")، ثم تُفرَّغ قائمة المهام الدقيقة Microtasks بالكامل ("2")، وأخيراً المهام العادية Macrotasks مثل setTimeout ("3").',
    },
    takeaway: { en: 'Microtasks (Promises) always preempt setTimeout callbacks.', ar: 'الوعود تسبق دائماً مؤقتات setTimeout.' },
  },
  {
    id: 'fc-dom-preventdefault',
    category: 'browser-dom-a11y',
    categoryLabel: { en: 'Browser, DOM & A11y', ar: 'المتصفح و DOM والإتاحة' },
    languageId: 'javascript',
    chapterId: 'js-ch-03',
    chapterLabel: { en: 'JS · Ch 03', ar: 'JS · شابتر 03' },
    front: {
      en: 'What happens if a form submit listener forgets event.preventDefault()?',
      ar: 'ماذا يحدث إذا نسينا event.preventDefault() داخل حدث إرسال النموذج submit؟',
    },
    codeSnippet: `form.addEventListener('submit', (e) => {\n  e.preventDefault();\n});`,
    back: {
      en: 'The browser performs a full HTTP form submission and reloads the entire page, wiping in-memory JavaScript state and canceling async calls.',
      ar: 'يعيد المتصفح إرسال الصفحة وتحديثها بالكامل، مما يمسح حالة JavaScript في الذاكرة فوراً.',
    },
    takeaway: { en: 'Always call e.preventDefault() in SPA / interactive form handlers.', ar: 'استدعِ preventDefault() في جميع النماذج التفاعلية.' },
  },
  {
    id: 'fc-dom-textcontent',
    category: 'browser-dom-a11y',
    categoryLabel: { en: 'Browser, DOM & A11y', ar: 'المتصفح و DOM والإتاحة' },
    languageId: 'javascript',
    chapterId: 'js-ch-03',
    chapterLabel: { en: 'JS · Ch 03', ar: 'JS · شابتر 03' },
    front: {
      en: 'Why should user-provided strings use element.textContent instead of element.innerHTML?',
      ar: 'لماذا نستخدم element.textContent بدلاً من element.innerHTML لنصوص المستخدم؟',
    },
    codeSnippet: `li.textContent = userInput; // Safe!`,
    back: {
      en: 'innerHTML parses strings as executable HTML, enabling Cross-Site Scripting (XSS) if untrusted text includes <script> or <img onerror=...>. textContent renders literal text safely.',
      ar: 'تفسّر innerHTML النص كوسوم HTML مما يفتح ثغرة XSS، بينما تعامل textContent الإدخال كنص آمن فقط.',
    },
    takeaway: { en: 'Default to textContent + document.createElement for dynamic UI.', ar: 'اعتمد على textContent و createElement للأمان.' },
  },
  {
    id: 'fc-dom-localstorage',
    category: 'browser-dom-a11y',
    categoryLabel: { en: 'Browser, DOM & A11y', ar: 'المتصفح و DOM والإتاحة' },
    languageId: 'javascript',
    chapterId: 'js-ch-02',
    chapterLabel: { en: 'JS · Ch 02', ar: 'JS · شابتر 02' },
    front: {
      en: 'What data type does localStorage accept, and how should you guard JSON.parse reads?',
      ar: 'ما نوع البيانات التي يقبلها localStorage وكيف نحمي قراءته بـ JSON.parse؟',
    },
    codeSnippet: `try {\n  return JSON.parse(localStorage.getItem(KEY) || '[]');\n} catch { return []; }`,
    back: {
      en: 'localStorage stores strings only. Serialize objects/arrays with JSON.stringify() before saving, check for null, and wrap JSON.parse() in try/catch against corrupted text.',
      ar: 'يحفظ localStorage نصوصاً فقط؛ لذا حوّل الكائنات بـ JSON.stringify واحمِ JSON.parse داخل try/catch.',
    },
    takeaway: { en: 'Never store passwords or secret auth tokens in localStorage.', ar: 'لا تحفظ كلمات المرور أو الأسرار في localStorage.' },
  },
  {
    id: 'fc-a11y-landmarks',
    category: 'browser-dom-a11y',
    categoryLabel: { en: 'Browser, DOM & A11y', ar: 'المتصفح و DOM والإتاحة' },
    languageId: 'html',
    chapterId: 'html-ch-03',
    chapterLabel: { en: 'HTML · Ch 03', ar: 'HTML · شابتر 03' },
    front: {
      en: 'How do <main>, <nav>, <button>, and paired <label for> help screen reader users?',
      ar: 'كيف تساعد <main> و <nav> و <button> و <label for> مستخدمي قارئات الشاشة؟',
    },
    codeSnippet: `<label for="email">Email</label>\n<input id="email" type="email" />`,
    back: {
      en: 'Landmarks let assistive tech jump directly to main content or navigation, native <button> gives Enter/Space activation for free, and <label for> announces what an input expects.',
      ar: 'تتيح المعالم القفز السريع بين أقسام الصفحة، ويوفر <button> دعم لوحة المفاتيح تلقائياً، ويقرأ <label for> وصف الحقل بوضوح.',
    },
    takeaway: { en: 'Use native semantic HTML first before adding custom ARIA attributes.', ar: 'الوسم الدلالي الأصلي أفضل دائماً من div.' },
  },
  {
    id: 'fc-html-headings-order',
    category: 'browser-dom-a11y',
    categoryLabel: { en: 'Browser, DOM & A11y', ar: 'المتصفح و DOM والإتاحة' },
    languageId: 'html',
    chapterId: 'html-ch-02',
    chapterLabel: { en: 'HTML · Ch 02', ar: 'HTML · شابتر 02' },
    front: {
      en: 'Why should an HTML document start with a single <h1> and never skip heading levels (like <h1> -> <h4>)?',
      ar: 'لماذا يجب أن تبدأ الصفحة بعنوان <h1> دون القفز بين المستويات مثل <h1> ثم <h4>؟',
    },
    codeSnippet: `<h1>Course Guide</h1>\n<h2>Chapter Overview</h2>`,
    back: {
      en: 'Screen readers build an outline from <h1>–<h6> tags. Skipping levels or picking headings just for font size breaks outline navigation and semantics.',
      ar: 'تعتمد قارئات الشاشة على تسلسل <h1>–<h6> لبناء فهرس الصفحة؛ القفز العشوائي أو اختيار الوسم لمجرد حجم الخط يربك التنقل الدلالي.',
    },
    takeaway: { en: 'Use HTML headings for structure and CSS for font size.', ar: 'استخدم العناوين للهيكلة و CSS لتحديد الحجم.' },
  },
  {
    id: 'fc-html-figure-alt',
    category: 'browser-dom-a11y',
    categoryLabel: { en: 'Browser, DOM & A11y', ar: 'المتصفح و DOM والإتاحة' },
    languageId: 'html',
    chapterId: 'html-ch-06',
    chapterLabel: { en: 'HTML · Ch 06', ar: 'HTML · شابتر 06' },
    front: {
      en: 'What is the difference between <img alt="..."> and <figcaption> inside <figure>?',
      ar: 'ما الفرق بين سمة alt داخل <img> ووسم <figcaption> داخل <figure>؟',
    },
    codeSnippet: `<figure>\n  <img src="chart.png" alt="Quarterly traffic bar chart" />\n  <figcaption>Figure 1: Q1–Q4 Traffic</figcaption>\n</figure>`,
    back: {
      en: 'alt describes what the image visually conveys (read if image fails or by screen readers), whereas <figcaption> provides visible editorial context or caption for the self-contained figure.',
      ar: 'تصف alt محتوى الصورة نفسه عند تعذر التحميل أو لقارئات الشاشة، بينما يضيف <figcaption> شرحاً مرئياً مكملاً للشكل.',
    },
    takeaway: { en: 'Always write meaningful alt text on informative images, and use alt="" only for pure decoration.', ar: 'اكتب وصف alt واضحاً لكل صورة معلوماتية.' },
  },
  {
    id: 'fc-a11y-contrast',
    category: 'browser-dom-a11y',
    categoryLabel: { en: 'Browser, DOM & A11y', ar: 'المتصفح و DOM والإتاحة' },
    languageId: 'css',
    chapterId: 'css-ch-02',
    chapterLabel: { en: 'CSS · Ch 02', ar: 'CSS · شابتر 02' },
    front: {
      en: 'What is the minimum WCAG AA contrast ratio required for normal body text?',
      ar: 'ما أقل نسبة تباين ألوان مطلوبة حسب معيار WCAG AA للنصوص العادية؟',
    },
    codeSnippet: `color: #111111; background: #ffffff; /* Contrast = 18.8:1 */`,
    back: {
      en: 'At least 4.5:1 for normal text (and 3:1 for large headings >= 18pt / 24px). Light gray like #cccccc on white falls around 1.6:1 and fails accessibility audits.',
      ar: 'على الأقل 4.5:1 للنص العادي و 3:1 للعناوين الكبيرة؛ أما الرمادي الفاتح على الأبيض فيفشل بسبب ضعف الوضوح.',
    },
    takeaway: { en: 'Test foreground/background pairs with contrast checking early.', ar: 'افحص تباين الألوان مبكراً لضمان القراءة.' },
  },
  {
    id: 'fc-html-doctype-head',
    category: 'browser-dom-a11y',
    categoryLabel: { en: 'Browser, DOM & A11y', ar: 'المتصفح و DOM والإتاحة' },
    languageId: 'html',
    chapterId: 'html-ch-01',
    chapterLabel: { en: 'HTML · Ch 01', ar: 'HTML · شابتر 01' },
    front: {
      en: 'Why must <!DOCTYPE html> sit on line 1, and what belongs in <head> vs <body>?',
      ar: 'لماذا نضع <!DOCTYPE html> في السطر الأول، وما الفرق بين <head> و <body>؟',
    },
    codeSnippet: `<!DOCTYPE html>\n<html lang="en">\n  <head><title>Page</title></head>\n  <body><h1>Visible</h1></body>\n</html>`,
    back: {
      en: '<!DOCTYPE html> forces Standards Mode so browsers render CSS box sizing reliably instead of legacy Quirks Mode. <head> holds metadata (<title>, <meta>) while <body> holds visible page content.',
      ar: 'يمنع <!DOCTYPE html> وضع التوافق القديم Quirks Mode. يحمل <head> البيانات الوصفية والعنوان بينما يعرض <body> المحتوى المرئي.',
    },
    takeaway: { en: 'Always open HTML documents with <!DOCTYPE html> and a descriptive <title>.', ar: 'ابدأ كل مستند بـ <!DOCTYPE html> وعنوان <title> واضح.' },
  },
  {
    id: 'fc-html-links-lists',
    category: 'browser-dom-a11y',
    categoryLabel: { en: 'Browser, DOM & A11y', ar: 'المتصفح و DOM والإتاحة' },
    languageId: 'html',
    chapterId: 'html-ch-04',
    chapterLabel: { en: 'HTML · Ch 04', ar: 'HTML · شابتر 04' },
    front: {
      en: 'When opening an external link in a new tab (target="_blank"), why add rel="noopener noreferrer"?',
      ar: 'عند فتح رابط خارجي في تبويب جديد بـ target="_blank"، لماذا نضيف rel="noopener noreferrer"؟',
    },
    codeSnippet: `<a href="https://example.com" target="_blank" rel="noopener noreferrer">Docs</a>`,
    back: {
      en: 'It isolates the newly opened tab from accessing window.opener on your page and prevents leaking sensitive referrer context.',
      ar: 'يعزل التبويب الجديد عن الوصول إلى نافذة صفحتك الأصلية ويحمي خصوصية الإحالة.',
    },
    takeaway: { en: 'Pair target="_blank" with rel="noopener noreferrer" for external links.', ar: 'اربط target="_blank" دائماً بـ rel="noopener noreferrer".' },
  },
  {
    id: 'fc-html-table-scope',
    category: 'browser-dom-a11y',
    categoryLabel: { en: 'Browser, DOM & A11y', ar: 'المتصفح و DOM والإتاحة' },
    languageId: 'html',
    chapterId: 'html-ch-08',
    chapterLabel: { en: 'HTML · Ch 08', ar: 'HTML · شابتر 08' },
    front: {
      en: 'Why use <thead>, <tbody>, and <th scope="col"> instead of plain <td> cells for table headers?',
      ar: 'لماذا نستخدم <thead> و <tbody> و <th scope="col"> بدلاً من خلايا <td> لعناوين الجدول؟',
    },
    codeSnippet: `<thead><tr><th scope="col">Course</th><th scope="col">Hours</th></tr></thead>`,
    back: {
      en: 'Screen readers announce the <th scope="col"> column header automatically as users move cell-by-cell through <tbody>.',
      ar: 'تقرأ قارئات الشاشة عنوان العمود <th scope="col"> تلقائياً مع كل خلية بيانات داخل <tbody>.',
    },
    takeaway: { en: 'Always mark column headers with <th scope="col"> inside <thead>.', ar: 'استخدم دائماً <th scope="col"> داخل <thead>.' },
  },
  {
    id: 'fc-js-const-strict',
    category: 'js-arrays-async',
    categoryLabel: { en: 'JS Arrays & Async', ar: 'مصفوفات JS واللا تزامن' },
    languageId: 'javascript',
    chapterId: 'js-ch-01',
    chapterLabel: { en: 'JS · Ch 01', ar: 'JS · شابتر 01' },
    front: {
      en: 'Why prefer const by default over let, and === over ==?',
      ar: 'لماذا نفضل const افتراضياً على let، و === على ==؟',
    },
    codeSnippet: `const taxRate = 0.15;\n'5' === 5 // false (no surprise coercion)`,
    back: {
      en: 'const prevents accidental variable reassignment (use let only when a binding must change). === compares both type and value without hidden type coercion bugs.',
      ar: 'يمنع const إعادة التعيين غير المقصودة، ويفحص === القيمة والنوع معاً دون تحويل ضمني مفاجئ.',
    },
    takeaway: { en: 'Default to const and strict === equality.', ar: 'اعتمد const والمقارنة الصارمة ===.' },
  },

  // React & TypeScript
  {
    id: 'fc-react-props-interface',
    category: 'react-typescript',
    categoryLabel: { en: 'React & TypeScript', ar: 'React و TypeScript' },
    languageId: 'react',
    chapterId: 'react-ch-01',
    chapterLabel: { en: 'React · Ch 01', ar: 'React · شابتر 01' },
    front: {
      en: 'What benefit does typing component props with a TypeScript interface give you?',
      ar: 'ما فائدة تعريف خصائص المكون عبر TypeScript interface؟',
    },
    codeSnippet: `interface BadgeProps {\n  label: string;\n  count?: number;\n}`,
    back: {
      en: 'TypeScript catches missing required props, wrong value types, and misspelled prop names at compile time before the browser ever runs.',
      ar: 'يكتشف TypeScript الخصائص الناقصة أو الخاطئة في وقت الكتابة قبل تشغيل المتصفح.',
    },
    takeaway: { en: 'Mark optional props with ? and never mutate props inside a component.', ar: 'حدّد الخصائص الاختيارية بـ ? ولا تعدّل props داخل المكون.' },
  },
  {
    id: 'fc-react-immutable-state',
    category: 'react-typescript',
    categoryLabel: { en: 'React & TypeScript', ar: 'React و TypeScript' },
    languageId: 'react',
    chapterId: 'react-ch-02',
    chapterLabel: { en: 'React · Ch 02', ar: 'React · شابتر 02' },
    front: {
      en: 'Why does mutating a state array with items.push(x) fail to trigger a React re-render?',
      ar: 'لماذا يفشل items.push(x) في تحديث واجهة React؟',
    },
    codeSnippet: `setItems((prev) => [...prev, newItem]); // New reference!`,
    back: {
      en: 'React checks state equality by object reference (Object.is). Mutating the same array keeps the identical reference, so React bails out. Spreading [...prev, x] creates a new array reference.',
      ar: 'يقارن React الحالة بالمرجع؛ التعديل المباشر يبقي نفس المرجع فلا يحدث إعادة رسم، بينما [...prev, x] ينشئ مصفوفة جديدة.',
    },
    takeaway: { en: 'Use spread [...prev, item], .filter(), and .map() for immutable state updates.', ar: 'استخدم النسخ غير القابل للتعديل عند تحديث الحالة.' },
  },
  {
    id: 'fc-react-key-prop',
    category: 'react-typescript',
    categoryLabel: { en: 'React & TypeScript', ar: 'React و TypeScript' },
    languageId: 'react',
    chapterId: 'react-ch-02',
    chapterLabel: { en: 'React · Ch 02', ar: 'React · شابتر 02' },
    front: {
      en: 'Why should mapped JSX elements use a stable item.id as key rather than the array index?',
      ar: 'لماذا نستخدم معرفاً مستقراً item.id في key بدلاً من رقم الفهرس index؟',
    },
    codeSnippet: `{tasks.map((task) => <li key={task.id}>{task.title}</li>)}`,
    back: {
      en: 'When items are inserted, sorted, or deleted, array indices shift—causing React to mismatch component state and DOM nodes. Stable IDs preserve identity across renders.',
      ar: 'عند الإضافة أو الحذف يتغير رقم الفهرس فيربك React حالة العناصر، بينما المعرف الثابت يحفظ هوية كل عنصر.',
    },
    takeaway: { en: 'Always assign a unique, stable key from your data ID.', ar: 'اختر مفتاح key فريداً وثابتاً من بيانات العنصر.' },
  },
  {
    id: 'fc-react-useeffect-deps',
    category: 'react-typescript',
    categoryLabel: { en: 'React & TypeScript', ar: 'React و TypeScript' },
    languageId: 'react',
    chapterId: 'react-ch-03',
    chapterLabel: { en: 'React · Ch 03', ar: 'React · شابتر 03' },
    front: {
      en: 'What is the difference between useEffect(fn), useEffect(fn, []), and useEffect(fn, [id])?',
      ar: 'ما الفرق بين useEffect(fn) و useEffect(fn, []) و useEffect(fn, [id])؟',
    },
    codeSnippet: `useEffect(() => {\n  const timer = setInterval(tick, 1000);\n  return () => clearInterval(timer);\n}, []);`,
    back: {
      en: 'No array runs after EVERY render; [] runs once on mount (and cleans up on unmount); [id] runs on mount and whenever id changes.',
      ar: 'بدون مصفوفة يعمل بعد كل رسم؛ [] يعمل مرة عند التركيب فقط؛ [id] يعاد تشغيله كلما تغيرت قيمة id.',
    },
    takeaway: { en: 'Always return a cleanup function for timers, listeners, or subscriptions.', ar: 'أعد دالة تنظيف cleanup للمؤقتات والمستمعين.' },
  },
  {
    id: 'fc-react-union-derived',
    category: 'react-typescript',
    categoryLabel: { en: 'React & TypeScript', ar: 'React و TypeScript' },
    languageId: 'react',
    chapterId: 'react-ch-04',
    chapterLabel: { en: 'React · Ch 04', ar: 'React · شابتر 04' },
    front: {
      en: 'Why compute filtered/count values during render instead of storing them in a second useState?',
      ar: 'لماذا نحسب القيم المشتقة أثناء الرسم بدلاً من حفظها في useState إضافي؟',
    },
    codeSnippet: `const completedCount = tasks.filter((t) => t.done).length;`,
    back: {
      en: 'Duplicating state causes sync bugs and extra render passes. Derived values computed straight from existing state stay automatically consistent.',
      ar: 'تكرار الحالة يسبب تضارباً وتأخراً في المزامنة، أما الحساب المباشر من الحالة الأصلية فيبقى متطابقاً دائماً.',
    },
    takeaway: { en: 'Derive values inline during render whenever possible.', ar: 'احسب القيم المشتقة مباشرة دون state مكرر.' },
  },
  {
    id: 'fc-backend-sql-schema',
    category: 'http-apis',
    categoryLabel: { en: 'HTTP & APIs', ar: 'بروتوكول HTTP و APIs' },
    languageId: 'backend',
    chapterId: 'backend-ch-03',
    chapterLabel: { en: 'Backend · Ch 03', ar: 'Backend · شابتر 03' },
    front: {
      en: 'In relational SQL tables, what role do PRIMARY KEY and FOREIGN KEY constraints play?',
      ar: 'ما دور PRIMARY KEY و FOREIGN KEY في جداول SQL العلائقية؟',
    },
    codeSnippet: `CREATE TABLE lessons (\n  id INT PRIMARY KEY,\n  course_id INT REFERENCES courses(id)\n);`,
    back: {
      en: 'PRIMARY KEY uniquely identifies every row in a table, while FOREIGN KEY enforces valid references to a parent row so orphaned records cannot be inserted.',
      ar: 'يميز PRIMARY KEY كل صف بشكل فريد، بينما يضمن FOREIGN KEY صحة الارتباط بصف موجود في الجدول الأب.',
    },
    takeaway: { en: 'Model relationships with explicit keys and query with JOIN + WHERE.', ar: 'اربط الجداول بالمفاتيح الأساسية والأجنبية بوضوح.' },
  },
];
