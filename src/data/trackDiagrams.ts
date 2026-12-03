import { LessonDiagramSpec } from './lessonDiagrams';

export const trackDiagrams: Record<string, LessonDiagramSpec> = {
  // ═══ CSS3 (16) ═══════════════════════════════════════════════════════════
  'css-01-01': {
    archetype: 'tree',
    heading: { en: 'Selector Targeting Hierarchy', ar: 'تسلسل استهداف المحددات' },
    badge: 'element · .class · #id',
    nodes: [
      { tag: 'p { ... }', label: { en: 'Broad Tag Rule', ar: 'قاعدة عامة بالوسم' }, sub: 'Low weight (0,0,1)' },
      { tag: '.card { ... }', label: { en: 'Reusable Class', ar: 'فئة قابلة للتكرار' }, sub: 'Medium (0,1,0)' },
      { tag: '#hero { ... }', label: { en: 'Unique ID Hook', ar: 'معرّف فريد' }, sub: 'High (1,0,0)' },
    ],
    footerNote: {
      en: 'Prefer .class selectors for styling components and reserve #id for unique anchors.',
      ar: 'فضّل محدّدات .class لتنسيق المكونات القابلة لإعادة الاستخدام.',
    },
  },
  'css-01-02': {
    archetype: 'flow',
    heading: { en: 'Combinator & Interactive Pseudo-State', ar: 'المحدّدات المركبة وحالات التفاعل' },
    badge: '> · :hover · :focus-visible',
    nodes: [
      { tag: '.nav > a', label: { en: 'Direct Child Only', ar: 'الابن المباشر فقط' }, sub: 'Shallow Scope' },
      { tag: ':hover', label: { en: 'Pointer Hover State', ar: 'حالة تمرير المؤشر' }, sub: 'Mouse Visual Feedback' },
      { tag: ':focus-visible', label: { en: 'Keyboard Focus Ring', ar: 'تركيز لوحة المفاتيح' }, sub: 'Accessible Outline' },
    ],
    footerNote: {
      en: 'Pair :hover with :focus-visible so mouse and keyboard users get equal visual clarity.',
      ar: 'ادمج :hover مع :focus-visible ليحصل مستخدمو الفأرة ولوحة المفاتيح على وضوح متساوٍ.',
    },
  },
  'css-01-03': {
    archetype: 'layout',
    heading: { en: 'Cascade & Specificity Resolution', ar: 'أولوية التعاقب وتنافس المحدّدات' },
    badge: 'Origin · Specificity · Order',
    nodes: [
      { tag: '(0,0,1) p', label: { en: 'Element Weight', ar: 'وزن الوسم' } },
      { tag: '(0,1,0) .btn', label: { en: 'Class Weight', ar: 'وزن الفئة' } },
      { tag: '(1,0,0) #cta', label: { en: 'ID Overrides Class', ar: 'المعرّف يغلب الفئة' } },
      { tag: 'Later Source', label: { en: 'Tie-Breaker Wins', ar: 'القاعدة الأحدث تفوز' } },
    ],
    footerNote: {
      en: 'Keep specificity flat with single classes instead of reaching for !important.',
      ar: 'حافظ على بساطة الأوزان باستخدام فئات مفردة بدلاً من الإفراط في !important.',
    },
  },
  'css-02-01': {
    archetype: 'layout',
    heading: { en: 'Four Concentric Box Model Layers', ar: 'طبقات نموذج الصندوق الأربع' },
    badge: 'box-sizing: border-box',
    nodes: [
      { tag: 'margin', label: { en: 'Outer Gap', ar: 'الهامش الخارجي' }, sub: 'Separates Siblings' },
      { tag: 'border', label: { en: 'Element Frame', ar: 'إطار الحدود' }, sub: '1px solid' },
      { tag: 'padding', label: { en: 'Inner Cushion', ar: 'الحشوة الداخلية' }, sub: 'Breathing Space' },
      { tag: 'content', label: { en: 'Text & Media Core', ar: 'المحتوى الفعلي' }, sub: 'box-sizing locked' },
    ],
    footerNote: {
      en: 'box-sizing: border-box keeps width inclusive of padding and border.',
      ar: 'تجعل border-box العرض الكلي ثابتاً بحيث يشمل الحشوة والحدود.',
    },
  },
  'css-02-02': {
    archetype: 'pair',
    heading: { en: 'Fluid Sizing Units & Viewport Anchors', ar: 'وحدات القياس المرنة والشاشة' },
    badge: 'rem · em · % · vw/vh',
    nodes: [
      { tag: '1.5rem', label: { en: 'Root Font Scale', ar: 'نسبي لحجم html' }, sub: 'Scales predictably' },
      { tag: '100% / 80ch', label: { en: 'Parent & Measure', ar: 'نسبة الأب وطول السطر' } },
      { tag: '100dvh', label: { en: 'Viewport Height', ar: 'ارتفاع نافذة العرض' } },
    ],
    footerNote: {
      en: 'Use rem for type and spacing so user browser font preferences scale harmoniously.',
      ar: 'استخدم rem للخطوط والمسافات كي تتجاوب الواجهة مع إعدادات قراءة المستخدم.',
    },
  },
  'css-02-03': {
    archetype: 'layout',
    heading: { en: 'Typographic Rhythm & Measure', ar: 'إيقاع النصوص وسهولة القراءة' },
    badge: 'font-family · line-height · font-weight',
    nodes: [
      { tag: 'font-family', label: { en: 'Readable Font Stack', ar: 'سلسلة الخطوط' } },
      { tag: 'line-height: 1.65', label: { en: 'Vertical Air', ar: 'تباعد الأسطر المريح' } },
      { tag: 'max-width: 65ch', label: { en: 'Optimal Line Width', ar: 'أفضل عرض للسطر' } },
    ],
    footerNote: {
      en: 'Body prose needs unitless line-height (1.5–1.75) and restrained line length.',
      ar: 'تحتاج الفقرات إلى line-height بدون وحدة (1.6) وطول سطر متوازن.',
    },
  },
  'css-02-04': {
    archetype: 'flow',
    heading: { en: 'Design Tokens via CSS Custom Properties', ar: 'متغيرات التصميم المركزية' },
    badge: ':root · --token · var()',
    nodes: [
      { tag: ':root { --bg }', label: { en: 'Global Token Source', ar: 'مصدر المتغيرات العام' } },
      { tag: 'var(--bg, #fff)', label: { en: 'Reactive Lookup', ar: 'قراءة المتغير مع بديل' } },
      { tag: '[data-theme]', label: { en: 'Instant Theme Swap', ar: 'تبديل المظهر الفوري' } },
    ],
    footerNote: {
      en: 'Define palette and spacing variables once in :root to theme the entire UI cleanly.',
      ar: 'عرّف الألوان والمسافات في :root مرة واحدة لتغيير المظهر عبر الصفحة كلها بسطر واحد.',
    },
  },
  'css-03-01': {
    archetype: 'flow',
    heading: { en: 'Flexbox Main & Cross Axis Flow', ar: 'تدفق المحور الرئيسي والعرضي في Flexbox' },
    badge: 'display: flex · direction · wrap',
    nodes: [
      { tag: 'display: flex', label: { en: 'Flex Formatting', ar: 'تفعيل الحاوية المرنة' } },
      { tag: 'flex-direction', label: { en: 'Row or Column Axis', ar: 'تحديد اتجاه المحور' } },
      { tag: 'flex-wrap: wrap', label: { en: 'Safe Line Wrapping', ar: 'التفاف العناصر تلقائياً' } },
    ],
    footerNote: {
      en: 'Adding flex-wrap: wrap prevents overflowing rows on narrow mobile screens.',
      ar: 'يمنع flex-wrap: wrap خروج البطاقات أو الأزرار عن عرض الشاشات الصغيرة.',
    },
  },
  'css-03-02': {
    archetype: 'pair',
    heading: { en: 'Two-Axis Flex Alignment & Gutters', ar: 'المحاذاة الثنائية وفواصل Flexbox' },
    badge: 'justify-content · align-items · gap',
    nodes: [
      { tag: 'justify-content', label: { en: 'Main Axis Spacing', ar: 'توزيع المحور الرئيسي' }, sub: 'space-between / center' },
      { tag: 'align-items', label: { en: 'Cross Axis Align', ar: 'محاذاة المحور العمودي' }, sub: 'center / stretch' },
      { tag: 'gap: 16px', label: { en: 'Clean Item Gutters', ar: 'فواصل نظيفة بين العناصر' } },
    ],
    footerNote: {
      en: 'Use gap instead of uneven child margins to space flex items symmetrically.',
      ar: 'استخدم gap بدلاً من الهوامش المتكررة لتوزيع فراغات متساوية بين الأبناء.',
    },
  },
  'css-03-03': {
    archetype: 'layout',
    heading: { en: 'Flex Item Growth & Shrink Allocation', ar: 'تمدد وتقلص عناصر Flex' },
    badge: 'flex: 1 · flex-grow · flex-shrink',
    nodes: [
      { tag: 'flex: 0 0 auto', label: { en: 'Fixed Sidebar / Icon', ar: 'عنصر ثابت الحجم' } },
      { tag: 'flex: 1', label: { en: 'Absorb Free Space', ar: 'يمتص المساحة المتبقية' } },
      { tag: 'min-width: 0', label: { en: 'Prevent Overflow', ar: 'يسمح بالتقلص النظيف' } },
    ],
    footerNote: {
      en: 'Shorthand flex: 1 expands the fluid content panel while fixed controls stay crisp.',
      ar: 'الاختصار flex: 1 يمدد المحتوى المرن بينما تحافظ الأزرار الثابتة على مقاسها.',
    },
  },
  'css-04-01': {
    archetype: 'layout',
    heading: { en: 'CSS Grid Explicit Columns & fr Tracks', ar: 'أعمدة CSS Grid ووحدات fr' },
    badge: 'display: grid · grid-template-columns · fr',
    nodes: [
      { tag: 'display: grid', label: { en: '2D Grid Context', ar: 'شبكة ثنائية الأبعاد' } },
      { tag: '220px 1fr', label: { en: 'Fixed + Fluid Track', ar: 'عمود ثابت + عمود مرن' } },
      { tag: 'gap: 20px', label: { en: 'Row & Column Gutters', ar: 'فواصل الصفوف والأعمدة' } },
    ],
    footerNote: {
      en: '1fr divides whatever leftover horizontal space remains after fixed tracks.',
      ar: 'تقسم وحدة fr المساحة المتبقية بعد حجز الأعمدة الثابتة بدقة.',
    },
  },
  'css-04-02': {
    archetype: 'flow',
    heading: { en: 'Intrinsic Auto-Wrapping Responsive Grid', ar: 'الشبكة المتجاوبة التلقائية' },
    badge: 'repeat(auto-fit, minmax())',
    nodes: [
      { tag: 'repeat(auto-fit)', label: { en: 'Fluid Column Count', ar: 'عدد أعمدة تلقائي' } },
      { tag: 'minmax(200px, 1fr)', label: { en: 'Minimum Safe Width', ar: 'أدنى عرض آمن + تمدد' } },
      { tag: 'Zero Breakpoints', label: { en: 'Self-Adapting Grid', ar: 'تجاوب ذاتي بلا Media Queries' } },
    ],
    footerNote: {
      en: 'Cards wrap onto new rows automatically whenever container width drops below minmax.',
      ar: 'تلتف البطاقات لسطر جديد تلقائياً عندما يضيق العرض دون الحاجة لاستعلامات شاشة معقدة.',
    },
  },
  'css-04-03': {
    archetype: 'pair',
    heading: { en: 'Explicit Grid Line Placement & Spans', ar: 'تموضع العناصر وتمديدها في الشبكة' },
    badge: 'grid-column · grid-row · span',
    nodes: [
      { tag: 'grid-column: span 2', label: { en: 'Wide Featured Tile', ar: 'بطاقة عريضة على عمودين' } },
      { tag: 'grid-row: 1 / 3', label: { en: 'Tall Spanning Block', ar: 'امتداد رأسي على صفين' } },
      { tag: 'grid-auto-flow: dense', label: { en: 'Gap Packing', ar: 'ملء الفراغات الذكي' } },
    ],
    footerNote: {
      en: 'Combine auto grids with span classes for clean Bento dashboards.',
      ar: 'ادمج الشبكة التلقائية مع span لبناء لوحات بطاقات عصرية متناسقة.',
    },
  },
  'css-05-01': {
    archetype: 'tree',
    heading: { en: 'Positioning Anchors & Stacking Context', ar: 'التموضع النسبي والمطلق وطبقات z-index' },
    badge: 'relative · absolute · sticky · z-index',
    nodes: [
      { tag: 'position: relative', label: { en: 'Parent Coordinate Origin', ar: 'مرجع الإحداثيات للأب' } },
      { tag: 'position: absolute', label: { en: 'Pinned Corner Badge', ar: 'عنصر مثبت بدقة' } },
      { tag: 'position: sticky + z-index', label: { en: 'Pinned Top Header', ar: 'شريط يثبت عند التمرير' } },
    ],
    footerNote: {
      en: 'Always place position: relative on the parent wrapper before positioning an absolute badge.',
      ar: 'ضع position: relative على العنصر الأب دائماً لتقيد العنصر المطلق بداخله.',
    },
  },
  'css-05-02': {
    archetype: 'flow',
    heading: { en: 'Mobile-First Breakpoint Progression', ar: 'التدرج المتجاوب من الهاتف لسطح المكتب' },
    badge: '@media · min-width · prefers-color-scheme',
    nodes: [
      { tag: 'Base Mobile CSS', label: { en: 'Single-Column Stack', ar: 'عمود واحد افتراضي للهاتف' } },
      { tag: '@media (min-width: 768px)', label: { en: 'Tablet / Desktop Upgrade', ar: 'ترقية الشاشات الأكبر' } },
      { tag: 'prefers-color-scheme', label: { en: 'OS Theme Respect', ar: 'مراعاة وضع النظام' } },
    ],
    footerNote: {
      en: 'Start with simple mobile styles first and progressively enhance wider viewports.',
      ar: 'ابدأ بتصميم بسيط للهواتف ثم أضف الأعمدة الإضافية كلما اتسعت الشاشة.',
    },
  },
  'css-05-03': {
    archetype: 'flow',
    heading: { en: 'GPU-Friendly Motion & Keyframes', ar: 'الحركة السلسة والتحولات الزمنية' },
    badge: 'transition · transform · @keyframes',
    nodes: [
      { tag: 'transform: translateY()', label: { en: 'Compositor Move', ar: 'تحريك خفيف بدون إعادة تخطيط' } },
      { tag: 'transition: 180ms ease', label: { en: 'Smooth State Morph', ar: 'انتقال ناعم بين الحالات' } },
      { tag: '@keyframes pulse', label: { en: 'Multi-Step Timeline', ar: 'حركة متكررة متعددة الخطوات' } },
    ],
    footerNote: {
      en: 'Animate transform and opacity rather than width/top to stay silky at 60fps.',
      ar: 'حرّك transform و opacity للحفاظ على سلاسة 60 إطاراً دون إرهاق المتصفح.',
    },
  },

  // ═══ JAVASCRIPT (16) ═════════════════════════════════════════════════════
  'js-01-01': {
    archetype: 'pair',
    heading: { en: 'Immutable Bindings vs Reassignable State', ar: 'الثوابت والمتغيرات وأنواع البيانات' },
    badge: 'const · let · typeof',
    nodes: [
      { tag: 'const API = "..."', label: { en: 'Locked Reference', ar: 'مرجع ثابت لا يتغير' } },
      { tag: 'let count = 0', label: { en: 'Mutable Counter', ar: 'متغير قابل للتحديث' } },
      { tag: 'typeof val', label: { en: 'Runtime Type Check', ar: 'فحص نوع القيمة' } },
    ],
    footerNote: {
      en: 'Default to const everywhere and switch to let only when a variable genuinely changes.',
      ar: 'استخدم const دائماً كخيار افتراضي، ولا تستعمل let إلا عند تغيّر القيمة فعلاً.',
    },
  },
  'js-01-02': {
    archetype: 'flow',
    heading: { en: 'Template Interpolation & Strict Branching', ar: 'النصوص القالبية والشروط الصارمة' },
    badge: '=== · `template` · if / else',
    nodes: [
      { tag: '`Hello ${user}`', label: { en: 'Template Literal', ar: 'دمج المتغيرات في النص' } },
      { tag: 'score >= 70 && ok', label: { en: 'Strict Condition (===)', ar: 'فحص صارم للقيمة والنوع' } },
      { tag: 'if / else', label: { en: 'Control Flow Branch', ar: 'توجيه مسار التنفيذ' } },
    ],
    footerNote: {
      en: 'Always prefer === over == to avoid unexpected type coercion bugs.',
      ar: 'استعمل === بدلاً من == لتجنب أخطاء التحويل الضمني للأنواع.',
    },
  },
  'js-01-03': {
    archetype: 'flow',
    heading: { en: 'Pure Functions: Input -> Output', ar: 'الدوال النقية: مدخلات ثم مخرجات' },
    badge: 'function · => · return',
    nodes: [
      { tag: '(price, tax = 0.1)', label: { en: 'Typed Parameters', ar: 'معاملات بقيم افتراضية' } },
      { tag: 'computeTotal()', label: { en: 'Encapsulated Logic', ar: 'منطق قابل لإعادة الاستخدام' } },
      { tag: 'return result', label: { en: 'Explicit Value Back', ar: 'إرجاع النتيجة بوضوح' } },
    ],
    footerNote: {
      en: 'Always remember return inside block-bodied arrow functions { ... }.',
      ar: 'لا تنس كلمة return داخل أقواس الدالة السهمية إذا فتحت قوسي المجموعة {}.',
    },
  },
  'js-02-01': {
    archetype: 'flow',
    heading: { en: 'Immutable Array Pipeline', ar: 'سلسلة معالجة المصفوفات' },
    badge: '.filter() · .map() · new Array',
    nodes: [
      { tag: 'items[]', label: { en: 'Source Array', ar: 'المصفوفة الأصلية' } },
      { tag: '.filter(x => x.ok)', label: { en: 'Keep Matching Rows', ar: 'تصفية العناصر المطابقة' } },
      { tag: '.map(x => x.name)', label: { en: 'Transform Each Item', ar: 'تحويل كل عنصر دون تعديل الأصل' } },
    ],
    footerNote: {
      en: 'map and filter return brand-new arrays without mutating your original data.',
      ar: 'تُنشئ .filter() و .map() مصفوفات جديدة دون تشويه البيانات الأصلية.',
    },
  },
  'js-02-02': {
    archetype: 'pair',
    heading: { en: 'Destructuring Extraction & Immutable Spread', ar: 'تفكيك الكائنات وتحديثها بالنسخ' },
    badge: '{ a, b } · ...spread',
    nodes: [
      { tag: 'const { name, role } = user', label: { en: 'Unpack Keys Cleanly', ar: 'استخراج الخصائص مباشرة' } },
      { tag: '{ ...user, active: true }', label: { en: 'Clone & Override', ar: 'نسخ الكائن مع تحديث خاصية' } },
      { tag: '[...list, newItem]', label: { en: 'Immutable Append', ar: 'إضافة عنصر لمصفوفة جديدة' } },
    ],
    footerNote: {
      en: 'Spread copying preserves previous object keys while safely overriding updated fields.',
      ar: 'النسخ عبر ... يحافظ على بقية الخصائص ويساعد على تحديث الحالة بأمان.',
    },
  },
  'js-02-03': {
    archetype: 'flow',
    heading: { en: 'Single-Item Lookup & Array Aggregation', ar: 'البحث عن سجل وتجميع القيم' },
    badge: 'for...of · .find() · .reduce()',
    nodes: [
      { tag: '.find(u => u.id === 2)', label: { en: 'First Matching Object', ar: 'أول عنصر يطابق الشرط' } },
      { tag: '.reduce((acc, n) => ...)', label: { en: 'Fold Into Single Total', ar: 'دمج العناصر في قيمة واحدة' } },
      { tag: 'for (const item of arr)', label: { en: 'Readable Iteration', ar: 'تكرار واضح وسهل القراءة' } },
    ],
    footerNote: {
      en: 'Always supply an explicit initial accumulator (like 0) as the second argument to reduce.',
      ar: 'مرّر قيمة بداية واضحة مثل 0 كمعامل ثانٍ لدالة .reduce() لتفادي الأخطاء.',
    },
  },
  'js-02-04': {
    archetype: 'flow',
    heading: { en: 'Browser Persistence Round-Trip', ar: 'دورة حفظ البيانات في المتصفح' },
    badge: 'JSON.stringify · JSON.parse · localStorage',
    nodes: [
      { tag: 'JS Object', label: { en: 'In-Memory State', ar: 'كائن في الذاكرة' } },
      { tag: 'JSON.stringify()', label: { en: 'Serialize to Text', ar: 'تحويل إلى نص JSON' } },
      { tag: 'localStorage + JSON.parse', label: { en: 'Persist & Restore', ar: 'تخزين واسترجاع عند التحديث' } },
    ],
    footerNote: {
      en: 'Wrap JSON.parse in try/catch when reading localStorage in case stored text is malformed.',
      ar: 'احمِ JSON.parse داخل try/catch عند القراءة من المتصفح لتفادي توقف التطبيق.',
    },
  },
  'js-03-01': {
    archetype: 'flow',
    heading: { en: 'Safe DOM Selection & Mutation', ar: 'اختيار عناصر الصفحة وتعديلها بأمان' },
    badge: 'querySelector · setAttribute · textContent',
    nodes: [
      { tag: 'document.querySelector()', label: { en: 'Locate DOM Node', ar: 'التقاط العنصر من الصفحة' } },
      { tag: 'el.textContent = ...', label: { en: 'XSS-Safe Text Update', ar: 'تحديث النص دون حقن HTML' } },
      { tag: 'el.setAttribute()', label: { en: 'Sync ARIA / Attrs', ar: 'تحديث السمات والخصائص' } },
    ],
    footerNote: {
      en: 'Use textContent instead of innerHTML for user strings to prevent XSS injection.',
      ar: 'استعمل textContent بدل innerHTML عند عرض نصوص المستخدم لمنع ثغرات XSS.',
    },
  },
  'js-03-02': {
    archetype: 'tree',
    heading: { en: 'Dynamic DOM Construction & Class Toggles', ar: 'إنشاء العناصر وتبديل الفئات برمجياً' },
    badge: 'createElement · append · classList.toggle',
    nodes: [
      { tag: 'document.createElement("li")', label: { en: 'Construct Fresh Node', ar: 'إنشاء وسم جديد في الذاكرة' } },
      { tag: 'list.append(node)', label: { en: 'Mount Into Live DOM', ar: 'إلحاقه بشجرة الصفحة' } },
      { tag: 'el.classList.toggle("open")', label: { en: 'Flip CSS State Class', ar: 'تبديل فئة CSS التفاعلية' } },
    ],
    footerNote: {
      en: 'Separate visual styling in CSS classes and toggle those classes cleanly from JS.',
      ar: 'اجعل التنسيقات داخل فئات CSS وبدّلها عبر classList.toggle بدلاً من كتابة أنماط متناثرة.',
    },
  },
  'js-03-03': {
    archetype: 'flow',
    heading: { en: 'Form Submission Interception Lifecycle', ar: 'اعتراض إرسال النموذج ومعالجته في المتصفح' },
    badge: 'addEventListener("submit") · preventDefault()',
    nodes: [
      { tag: 'submit event', label: { en: 'User Submits Form', ar: 'المستخدم يرسل النموذج' } },
      { tag: 'e.preventDefault()', label: { en: 'Stop Page Reload', ar: 'منع إعادة تحميل الصفحة' } },
      { tag: 'new FormData() / UI Update', label: { en: 'Validate & Render', ar: 'التحقق وعرض النتيجة فوراً' } },
    ],
    footerNote: {
      en: 'Attach submit listeners to the <form> element rather than the button click.',
      ar: 'اربط مستمع submit بوسم <form> نفسه ليعمل أيضاً عند الضغط على مفتاح Enter.',
    },
  },
  'js-04-01': {
    archetype: 'flow',
    heading: { en: 'Promise State Machine', ar: 'مراحل حياة الوعود البرمجية' },
    badge: 'Promise · .then() · .catch()',
    nodes: [
      { tag: 'Pending', label: { en: 'Async Task Running', ar: 'عملية غير متزامنة جارية' } },
      { tag: 'resolve(data) -> .then()', label: { en: 'Success Handler', ar: 'نجاح وتمرير النتيجة' } },
      { tag: 'reject(err) -> .catch()', label: { en: 'Failure Recovery', ar: 'التقاط الأخطاء ومعالجتها' } },
    ],
    footerNote: {
      en: 'Every Promise chain should handle rejections cleanly so errors never vanish silently.',
      ar: 'احرص على معالجة حالة الرفض (.catch) كي لا تضيع الأخطاء في صمت.',
    },
  },
  'js-04-02': {
    archetype: 'flow',
    heading: { en: 'Linear Async/Await with try/catch', ar: 'كتابة الكود المتزامن المظهر بـ async/await' },
    badge: 'async · await · try / catch',
    nodes: [
      { tag: 'async function load()', label: { en: 'Returns a Promise', ar: 'دالة تعيد وعداً تلقائياً' } },
      { tag: 'const x = await step()', label: { en: 'Pause Until Settled', ar: 'انتظار النتيجة بوضوح' } },
      { tag: 'catch (err) { ... }', label: { en: 'Structured Recovery', ar: 'معالجة الخطأ في مكان واحد' } },
    ],
    footerNote: {
      en: 'Wrap awaited I/O inside try/catch/finally so loading flags always clear on error.',
      ar: 'ضع await داخل try/catch/finally لتصفير حالة التحميل سواء نجح الطلب أو فشل.',
    },
  },
  'js-04-03': {
    archetype: 'flow',
    heading: { en: 'Browser fetch() Status & JSON Decoding', ar: 'دورة جلب البيانات عبر fetch() والتحقق من res.ok' },
    badge: 'fetch() · res.ok · res.json()',
    nodes: [
      { tag: 'await fetch("/api/...")', label: { en: 'HTTP Network Request', ar: 'إرسال طلب HTTP' } },
      { tag: 'if (!res.ok) throw ...', label: { en: 'Catch 4xx / 5xx Errors', ar: 'اكتشاف أخطاء الخادم الصامتة' } },
      { tag: 'await res.json()', label: { en: 'Parse Response Body', ar: 'فك تشفير جسم JSON' } },
    ],
    footerNote: {
      en: 'Remember: fetch() only rejects on network failure — HTTP 404/500 requires checking res.ok.',
      ar: 'تذكّر: لا ترفض fetch الوعد عند رمز 404 أو 500، لذا يجب فحص res.ok يدوياً.',
    },
  },
  'js-05-01': {
    archetype: 'tree',
    heading: { en: 'Lexical Closure & Module Boundary', ar: 'الإغلاق المعجمي وعزل الوحدات' },
    badge: 'scope · closure · export',
    nodes: [
      { tag: 'Outer Factory Fn', label: { en: 'Private Local State', ar: 'حالة محلية محمية' } },
      { tag: 'Returned Inner Fn', label: { en: 'Remembers Lexical Env', ar: 'تحتفظ بالوصول للمتغير الخاص' } },
      { tag: 'export / import', label: { en: 'Clean Module Contract', ar: 'تصدير واجهة نظيفة فقط' } },
    ],
    footerNote: {
      en: 'Closures protect private counters or caches without polluting global variables.',
      ar: 'تحمي الإغلاقات الحالة الداخلية دون تلويث النطاق العام للمتصفح.',
    },
  },
  'js-05-02': {
    archetype: 'flow',
    heading: { en: 'Debouncing Rapid User Input', ar: 'تهدئة الإدخال المتسارع بالمؤقتات' },
    badge: 'setTimeout · clearTimeout · debounce',
    nodes: [
      { tag: 'Keystroke Event', label: { en: 'Rapid Input Burst', ar: 'ضغطات متلاحقة سريعة' } },
      { tag: 'clearTimeout(id)', label: { en: 'Cancel Pending Run', ar: 'إلغاء المؤقت السابق' } },
      { tag: 'setTimeout(fn, 300)', label: { en: 'Run Once After Pause', ar: 'تنفيذ الطلب مرة واحدة بعد التوقف' } },
    ],
    footerNote: {
      en: 'Debouncing search inputs cuts redundant API calls down to a single clean request.',
      ar: 'تهدئة حقل البحث توفر عشرات الطلبات المكررة وتنطلق فقط عند توقف الكتابة.',
    },
  },
  'js-05-03': {
    archetype: 'pair',
    heading: { en: 'Null-Safe Property Access & Fallbacks', ar: 'القراءة الآمنة والقيم البديلة الدقيقة' },
    badge: '?. · ?? · throw new Error',
    nodes: [
      { tag: 'user?.profile?.name', label: { en: 'Optional Chaining', ar: 'عبور آمن دون كسر الكود' } },
      { tag: 'val ?? "Default"', label: { en: 'Nullish Only (not 0)', ar: 'بديل لـ null/undefined فقط' } },
      { tag: 'if (!ok) throw Error', label: { en: 'Fail-Fast Guard', ar: 'فحص مبكر يمنع استمرار الخطأ' } },
    ],
    footerNote: {
      en: 'Use ?? instead of || when 0 or false are valid non-empty user values.',
      ar: 'استخدم ?? بدلاً من || عندما تكون القيمة 0 أو false صالحة ولا تعني غياب البيانات.',
    },
  },

  // ═══ REACT & TYPESCRIPT (16) ═════════════════════════════════════════════
  'react-01-01': {
    archetype: 'flow',
    heading: { en: 'JSX Compilation into Browser DOM', ar: 'تحويل JSX إلى عناصر صفحة' },
    badge: 'JSX · {expr} · className',
    nodes: [
      { tag: '<div className="box">', label: { en: 'JSX Markup', ar: 'صيغة JSX القريبة من HTML' } },
      { tag: '{userName.toUpperCase()}', label: { en: 'Embedded JS Expression', ar: 'تعبير JS ديناميكي' } },
      { tag: 'Rendered DOM Tree', label: { en: 'Real Browser UI', ar: 'واجهة مستخدم حقيقية' } },
    ],
    footerNote: {
      en: 'JSX uses className and htmlFor and evaluates any JavaScript expression inside {}.',
      ar: 'يستخدم JSX اسم className بدلاً من class ويقيم أي تعبير برمجي داخل {}.',
    },
  },
  'react-01-02': {
    archetype: 'tree',
    heading: { en: 'Composable Functional Components', ar: 'تركيب المكونات الوظيفية والشظايا' },
    badge: '<Component /> · <>Fragment</> · compose',
    nodes: [
      { tag: '<App />', label: { en: 'Root Page Shell', ar: 'المكون الجذري' } },
      { tag: '<> ... </>', label: { en: 'Zero-Wrapper Fragment', ar: 'شظية بلا وسم إضافي' } },
      { tag: '<Badge /> + <Card />', label: { en: 'Reusable UI Blocks', ar: 'وحدات قابلة لإعادة الاستخدام' } },
    ],
    footerNote: {
      en: 'Component names must start with an uppercase letter so JSX treats them as custom UI blocks.',
      ar: 'يجب أن يبدأ اسم أي مكون بحرف كبير كي يميّزه JSX عن وسوم HTML القياسية.',
    },
  },
  'react-01-03': {
    archetype: 'pair',
    heading: { en: 'Typed Parent-to-Child Props Flow', ar: 'تدفق الخصائص المحمية بـ TypeScript' },
    badge: 'interface Props · props · readonly',
    nodes: [
      { tag: 'interface CardProps', label: { en: 'Compile-Time Contract', ar: 'عقد أنواع الخصائص' } },
      { tag: '<Card title="CSS" />', label: { en: 'Parent Passes Props', ar: 'الأب يمرر البيانات' } },
      { tag: '({ title }: CardProps)', label: { en: 'Read-Only Reception', ar: 'الابن يستقبلها للقراءة فقط' } },
    ],
    footerNote: {
      en: 'TypeScript interfaces catch missing or mistyped props before your code even runs.',
      ar: 'تكشف واجهات TypeScript أخطاء تمرير الخصائص قبل تشغيل التطبيق في المتصفح.',
    },
  },
  'react-02-01': {
    archetype: 'flow',
    heading: { en: 'Reactive State Render Cycle', ar: 'دورة تحديث الواجهة عبر useState' },
    badge: 'useState · onClick · setState(c => c + 1)',
    nodes: [
      { tag: 'const [n, setN] = useState(0)', label: { en: 'State Initialization', ar: 'تهيئة الحالة المحلية' } },
      { tag: 'onClick={() => setN(c => c + 1)}', label: { en: 'Immutable Setter Call', ar: 'استدعاء دالة التحديث' } },
      { tag: 'Clean Re-Render', label: { en: 'UI Reflects New Value', ar: 'إعادة رسم الجزء المتغير فقط' } },
    ],
    footerNote: {
      en: 'Never mutate state directly; pass the next value or functional updater to the setter.',
      ar: 'لا تعدل متغير الحالة مباشرة؛ استعمل دائماً دالة التحديث التي توفرها useState.',
    },
  },
  'react-02-02': {
    archetype: 'flow',
    heading: { en: 'Controlled Input Single Source of Truth', ar: 'الحقل المتحكّم به ومصدر الحقيقة الواحد' },
    badge: 'value={val} · onChange · controlled',
    nodes: [
      { tag: 'state: text', label: { en: 'React Owns Input Text', ar: 'React تمتلك قيمة الحقل' } },
      { tag: 'onChange={e => set(e.target.value)}', label: { en: 'Sync Every Keystroke', ar: 'مزامنة كل ضغطة حرف' } },
      { tag: 'value={text}', label: { en: 'UI Driven by State', ar: 'الحقل يعكس الحالة دائماً' } },
    ],
    footerNote: {
      en: 'Controlled inputs let you validate, format, or reset form fields instantaneously.',
      ar: 'الحقول المتحكّم بها تتيح التحقق الفوري أو مسح النموذج بضغطة زر واحدة.',
    },
  },
  'react-02-03': {
    archetype: 'pair',
    heading: { en: 'Declarative UI Branching', ar: 'التفريع التصريحي داخل الواجهة' },
    badge: '&& · ? : ternary · early return',
    nodes: [
      { tag: 'if (!user) return <Empty />', label: { en: 'Early Return Guard', ar: 'عائد مبكر للحالات الفارغة' } },
      { tag: 'isOpen && <Panel />', label: { en: 'Boolean Toggle Render', ar: 'عرض شرطي مختصر' } },
      { tag: 'ok ? "Ready" : "Wait"', label: { en: 'Two-Way Ternary Branch', ar: 'اختيار بين فرعين' } },
    ],
    footerNote: {
      en: 'Use Boolean(count) && ... so numeric 0 does not accidentally print into the UI.',
      ar: 'تجنب طباعة الرقم 0 في JSX باستخدام count > 0 && بدلاً من count &&.',
    },
  },
  'react-02-04': {
    archetype: 'flow',
    heading: { en: 'Stable List Reconciliation with Keys', ar: 'عرض القوائم وتثبيت المفاتيح' },
    badge: '.map() · key={item.id} · list',
    nodes: [
      { tag: 'items.map(item => ...)', label: { en: 'Data-to-JSX Mapping', ar: 'تحويل كل عنصر لمكون' } },
      { tag: 'key={item.id}', label: { en: 'Unique Stable Identity', ar: 'مفتاح فريد ثابت لكل سجل' } },
      { tag: 'Targeted DOM Patch', label: { en: 'Preserves Focus & Order', ar: 'يحافظ على الترتيب والتركيز' } },
    ],
    footerNote: {
      en: 'Use stable record IDs as keys — avoid array index keys when lists can reorder or delete.',
      ar: 'استخدم معرف السجل الفريد في key بدلاً من رقم الفهرس عند الحذف أو الفرز.',
    },
  },
  'react-03-01': {
    archetype: 'tree',
    heading: { en: 'Lifting Shared State to Common Parent', ar: 'رفع الحالة المشتركة للأب وإعادة الأحداث' },
    badge: 'lift state · onAction() · parent-child',
    nodes: [
      { tag: 'Parent State Owner', label: { en: 'Single Source State', ar: 'المكون الأب يملك الحالة' } },
      { tag: 'Props Down (value)', label: { en: 'Read-Only Display', ar: 'القيمة تتدفق للأسفل' } },
      { tag: 'Callbacks Up (onSelect)', label: { en: 'Events Flow Upward', ar: 'إشعار التغيير يصعد للأب' } },
    ],
    footerNote: {
      en: 'When two sibling panels must stay in sync, lift their shared state into the nearest parent.',
      ar: 'عندما يتشارك مكونان شقيقان نفس البيانات، ارفع الحالة للمكون الأب المشترك.',
    },
  },
  'react-03-02': {
    archetype: 'flow',
    heading: { en: 'Effect Execution & Cleanup Lifecycle', ar: 'دورة تنفيذ useEffect والتنظيف' },
    badge: 'useEffect · deps [] · cleanup',
    nodes: [
      { tag: 'Render Committed', label: { en: 'DOM Painted First', ar: 'الواجهة تُرسم أولاً' } },
      { tag: 'useEffect(..., [dep])', label: { en: 'Sync External Side-Effect', ar: 'تشغيل الأثر الجانبي الخارجي' } },
      { tag: 'return () => cleanup()', label: { en: 'Cancel Timers / Listeners', ar: 'تنظيف المؤقتات قبل الإعادة' } },
    ],
    footerNote: {
      en: 'Always return a cleanup function for intervals, timeouts, and event listeners.',
      ar: 'أعد دالة تنظيف دائماً لإلغاء المؤقتات أو المستمعات عند تفكيك المكون.',
    },
  },
  'react-03-03': {
    archetype: 'pair',
    heading: { en: 'Imperative DOM Handle via useRef', ar: 'الوصول المباشر للعنصر عبر useRef' },
    badge: 'useRef · ref={elRef} · .focus()',
    nodes: [
      { tag: 'const ref = useRef(null)', label: { en: 'Mutable Container', ar: 'مرجع صامت لا يسبب إعادة رسم' } },
      { tag: '<input ref={ref} />', label: { en: 'Attach to Real DOM Node', ar: 'ربطه بعنصر الإدخال الفعلي' } },
      { tag: 'ref.current?.focus()', label: { en: 'Call Browser DOM Method', ar: 'استدعاء دالة المتصفح مباشرة' } },
    ],
    footerNote: {
      en: 'Unlike useState, mutating ref.current never triggers an extra UI re-render.',
      ar: 'على عكس useState، تعديل ref.current لا يُعيد رسم الواجهة.',
    },
  },
  'react-04-01': {
    archetype: 'pair',
    heading: { en: 'Strict TypeScript Variants & Generics', ar: 'أنواع الاتحاد الضيقة والقوالب العامة' },
    badge: 'type Status · <T> · Record<K, V>',
    nodes: [
      { tag: "type Status = 'idle' | 'ok'", label: { en: 'Locked String Union', ar: 'تقييد القيم المسموحة' } },
      { tag: 'function List<T>()', label: { en: 'Reusable Generic Prop', ar: 'مكون عام لأي نوع سجل' } },
      { tag: 'Record<Status, string>', label: { en: 'Exhaustive Label Map', ar: 'خريطة شاملة لكل الحالات' } },
    ],
    footerNote: {
      en: 'Record<Union, Value> forces TypeScript to verify every single status variant is handled.',
      ar: 'تجبرك أداة Record<K, V> على تغطية جميع الحالات الممكنة دون نسيان أي حالة.',
    },
  },
  'react-04-02': {
    archetype: 'tree',
    heading: { en: 'Extracting Reusable Logic into Custom Hooks', ar: 'استخلاص المنطق المتكرر في خطافات مخصصة' },
    badge: 'useToggle() · custom hook · reuse',
    nodes: [
      { tag: 'function useToggle()', label: { en: 'Stateful Hook Logic', ar: 'منطق الحالة والحدث معاً' } },
      { tag: '[open, toggle] return', label: { en: 'Clean Component API', ar: 'واجهة استخدام مختصرة' } },
      { tag: 'Multiple Components', label: { en: 'Isolated State Per Call', ar: 'حالة مستقلة لكل مكون' } },
    ],
    footerNote: {
      en: 'Always prefix custom hooks with "use" so React enforces Hook rules reliably.',
      ar: 'ابدأ اسم الخطاف المخصص بكلمة use دائماً ليتمكن React من فحص قواعد الخطافات.',
    },
  },
  'react-04-03': {
    archetype: 'tree',
    heading: { en: 'Slot-Based Composition with children', ar: 'التركيب المرن للمكونات عبر children' },
    badge: 'children · ReactNode · composition',
    nodes: [
      { tag: '<Panel title="...">', label: { en: 'Reusable Layout Shell', ar: 'إطار التنسيق القابل للتكرار' } },
      { tag: '{children}', label: { en: 'Open JSX Content Slot', ar: 'منفذ مفتوح لأي محتوى داخلي' } },
      { tag: '<Badge />, <p>, <Button />', label: { en: 'Flexible Nested UI', ar: 'تمرير أي مكونات دون تقييد' } },
    ],
    footerNote: {
      en: 'Use React.ReactNode for children props instead of hardcoding complex prop flags.',
      ar: 'استخدم React.ReactNode لتمرير أي واجهة داخلية بسلاسة بدلاً من خصائص معقدة.',
    },
  },
  'react-05-01': {
    archetype: 'flow',
    heading: { en: 'Three-State Async UI Pattern', ar: 'الأنماط الثلاثة لحالات الجلب غير المتزامن' },
    badge: 'loading · error · data',
    nodes: [
      { tag: 'status === "loading"', label: { en: 'Show Loading State', ar: 'عرض مؤشر الانتظار' } },
      { tag: 'error !== null', label: { en: 'Friendly Retry Banner', ar: 'رسالة خطأ واضحة للمستخدم' } },
      { tag: 'data Ready', label: { en: 'Render Fetched Records', ar: 'عرض السجلات بعد النجاح' } },
    ],
    footerNote: {
      en: 'Always render explicit loading and error branches so users are never stuck on a blank screen.',
      ar: 'اعرض حالات التحميل والخطأ بوضوح كي لا يواجه المستخدم شاشة بيضاء صامتة.',
    },
  },
  'react-05-02': {
    archetype: 'pair',
    heading: { en: 'State-Driven Classes & Inline Styles', ar: 'ربط الفئات والتنسيق بحالة المكون' },
    badge: 'className toggle · style={{}} · transition',
    nodes: [
      { tag: '`tab ${active ? "on" : ""}`', label: { en: 'Conditional CSS Class', ar: 'تبديل الفئة حسب الحالة' } },
      { tag: "style={{ width: pct + '%' }}", label: { en: 'Dynamic Numeric Values', ar: 'خصائص رقمية ديناميكية' } },
      { tag: 'transition: all 200ms', label: { en: 'Smooth Visual Response', ar: 'استجابة بصرية ناعمة' } },
    ],
    footerNote: {
      en: 'Combine CSS classes for static look-and-feel with style={{}} for live computed values.',
      ar: 'اعتمد فئات CSS للتنسيقات الثابتة و style={{}} للقيم المحسوبة لحظياً كالنسب المئوية.',
    },
  },
  'react-05-03': {
    archetype: 'flow',
    heading: { en: 'Derived Values & Immutable List Edits', ar: 'القيم المشتقة وتعديل المصفوفات دون تغيير الأصل' },
    badge: 'derived state · .filter() · immutable',
    nodes: [
      { tag: 'Primary items[] State', label: { en: 'Single Source Array', ar: 'مصفوفة المصدر الوحيدة' } },
      { tag: 'const count = items.length', label: { en: 'Computed On Render', ar: 'حساب مشتق تلقائياً أثناء الرسم' } },
      { tag: 'set(xs => xs.filter(...))', label: { en: 'Pure Immutable Update', ar: 'حذف وتحديث بنسخة جديدة' } },
    ],
    footerNote: {
      en: 'Never store redundant counts or filtered copies in separate useState hooks if they derive directly.',
      ar: 'لا تخزّن الإجمالي أو القائمة المفلترة في useState منفصلة طالما يمكن حسابها مباشرة.',
    },
  },

  // ═══ BACKEND & SQL (16) ══════════════════════════════════════════════════
  'backend-01-01': {
    archetype: 'flow',
    heading: { en: 'HTTP Request / Status / JSON Contract', ar: 'دورة طلب HTTP ورمز الحالة والاستجابة' },
    badge: 'GET /api · res.status(200) · res.json()',
    nodes: [
      { tag: 'GET /api/info', label: { en: 'Client Request Line', ar: 'طلب العميل على المسار' } },
      { tag: 'res.status(200 / 404)', label: { en: 'Machine Status Code', ar: 'رمز الحالة الدقيق' } },
      { tag: 'res.json({ ok: true })', label: { en: 'Structured JSON Body', ar: 'استجابة JSON منظمة' } },
    ],
    footerNote: {
      en: 'Pair clear HTTP status codes (200, 201, 400, 404) with consistent JSON response shapes.',
      ar: 'استخدم رموز الحالة المناسبة مع بنية JSON موحدة في كافة استجابات الخادم.',
    },
  },
  'backend-01-02': {
    archetype: 'tree',
    heading: { en: 'Express App & Route Table', ar: 'بنية تطبيق Express وتوجيه المسارات' },
    badge: 'express() · app.get · app.listen',
    nodes: [
      { tag: 'const app = express()', label: { en: 'Server Instance', ar: 'إنشاء خادم Express' } },
      { tag: 'app.get("/api/...")', label: { en: 'Route Handler Map', ar: 'ربط المسار بدالة التنفيذ' } },
      { tag: 'app.listen(PORT)', label: { en: 'Bind Network Port', ar: 'تشغيل الاستماع على المنفذ' } },
    ],
    footerNote: {
      en: 'Each route matches both HTTP method (GET/POST) and URL path to its handler function.',
      ar: 'يطابق كل مسار كلاً من نوع الطلب (GET/POST) وعنوان URL لتوجيهه للدالة الصحيحة.',
    },
  },
  'backend-01-03': {
    archetype: 'pair',
    heading: { en: 'Server-Only Environment Secrets Isolation', ar: 'عزل المتغيرات السرية في الخادم فقط' },
    badge: 'process.env · PORT · .env',
    nodes: [
      { tag: '.env (Git-Ignored)', label: { en: 'Local Secret Store', ar: 'ملف محلي مستبعد من Git' } },
      { tag: 'process.env.API_SECRET', label: { en: 'Server Runtime Read', ar: 'قراءة آمنة داخل الخادم' } },
      { tag: 'Client Receives Only Safe Data', label: { en: 'Zero Key Leakage', ar: 'لا تصل المفاتيح للمتصفح أبداً' } },
    ],
    footerNote: {
      en: 'Private API keys and database URLs live strictly in process.env on the backend.',
      ar: 'تبقى المفاتيح السرية وروابط قواعد البيانات في process.env على الخادم فقط.',
    },
  },
  'backend-02-01': {
    archetype: 'layout',
    heading: { en: 'REST Resource CRUD Verbs', ar: 'أفعال REST القياسية للموارد' },
    badge: 'GET · POST · PUT · DELETE',
    nodes: [
      { tag: 'GET /api/items', label: { en: 'Read Collection', ar: 'قراءة السجلات (200)' } },
      { tag: 'POST /api/items', label: { en: 'Create New Record', ar: 'إنشاء سجل جديد (201)' } },
      { tag: 'PUT / DELETE /:id', label: { en: 'Update or Remove', ar: 'تحديث أو حذف محدد' } },
    ],
    footerNote: {
      en: 'Use plural noun resource URLs and distinguish actions by HTTP method instead of verb URLs.',
      ar: 'سمّ المسارات بأسماء جمع واضحة واعتمد أفعال HTTP للتمييز بين القراءة والإنشاء والحذف.',
    },
  },
  'backend-02-02': {
    archetype: 'pair',
    heading: { en: 'Three Express Request Input Channels', ar: 'مصادر المدخلات الثلاثة في طلب Express' },
    badge: 'req.params · req.query · req.body',
    nodes: [
      { tag: 'req.params.id', label: { en: 'URL Path Segment', ar: 'معامل المسار الثابت' }, sub: '/users/:id' },
      { tag: 'req.query.track', label: { en: 'Optional Filter', ar: 'معامل التصفية بعد ؟' }, sub: '?track=sql' },
      { tag: 'req.body', label: { en: 'JSON Request Payload', ar: 'جسم البيانات المرسلة' }, sub: 'needs express.json()' },
    ],
    footerNote: {
      en: 'Register app.use(express.json()) before routes so req.body parses incoming JSON cleanly.',
      ar: 'أضف app.use(express.json()) قبل المسارات ليتمكن الخادم من قراءة req.body.',
    },
  },
  'backend-02-03': {
    archetype: 'flow',
    heading: { en: 'Express Middleware Validation Pipeline', ar: 'سلسلة الوسائط وفحص المدخلات' },
    badge: 'app.use() · next() · 400 Bad Request',
    nodes: [
      { tag: 'Logger / Parser', label: { en: 'Middleware runs first', ar: 'تنفيذ الوسيط أولاً' } },
      { tag: 'next()', label: { en: 'Pass to Route Handler', ar: 'تمرير الطلب للخطوة التالية' } },
      { tag: '400 Bad Request', label: { en: 'Reject Invalid Payload', ar: 'رفض المدخلات الناقصة مبكراً' } },
    ],
    footerNote: {
      en: 'Always return 400 early when required fields fail server-side validation.',
      ar: 'أعد الرمز 400 فوراً وتوقف عند اكتشاف نقص أو خطأ في مدخلات المستخدم.',
    },
  },
  'backend-02-04': {
    archetype: 'flow',
    heading: { en: 'Authentication (401) vs Authorization (403)', ar: 'المصادقة (401) مقابل الصلاحية (403)' },
    badge: '401 Unauthorized · 403 Forbidden',
    nodes: [
      { tag: 'Missing / Bad Token', label: { en: '401 Unauthenticated', ar: '401 هوية غير مثبتة' } },
      { tag: 'Valid User, Wrong Role', label: { en: '403 Forbidden', ar: '403 لا يملك صلاحية' } },
      { tag: 'Admin Verified', label: { en: '200 Protected Access', ar: '200 السماح بالوصول' } },
    ],
    footerNote: {
      en: '401 means "who are you?"; 403 means "I know who you are, but you lack permission."',
      ar: '401 تعني يجب تسجيل الدخول، بينما 403 تعني أن حسابك لا يملك صلاحية هذا الإجراء.',
    },
  },
  'backend-03-01': {
    archetype: 'tree',
    heading: { en: 'Relational Table Schema Blueprint', ar: 'تصميم هيكل الجدول العلائقي' },
    badge: 'CREATE TABLE · PRIMARY KEY · NOT NULL',
    nodes: [
      { tag: 'id INTEGER PRIMARY KEY', label: { en: 'Unique Row Key', ar: 'المفتاح الأساسي الفريد' } },
      { tag: 'title TEXT NOT NULL', label: { en: 'Enforced Column Type', ar: 'عمود بنوع وإلزام محدد' } },
      { tag: 'FOREIGN KEY', label: { en: 'Links Related Tables', ar: 'ربط الجدول بجدول آخر' } },
    ],
    footerNote: {
      en: 'Every relational table needs a stable PRIMARY KEY and explicit column constraints.',
      ar: 'كل جدول علائقي يحتاج إلى PRIMARY KEY فريد وقيود واضحة تحمي جودة البيانات.',
    },
  },
  'backend-03-02': {
    archetype: 'flow',
    heading: { en: 'SQL Write & Read Cycle', ar: 'دورة الإدراج والاسترجاع في SQL' },
    badge: 'INSERT INTO · VALUES · SELECT',
    nodes: [
      { tag: 'INSERT INTO tbl (...)', label: { en: 'Target Columns', ar: 'تحديد الأعمدة المستهدفة' } },
      { tag: 'VALUES (...)', label: { en: 'New Row Tuple', ar: 'قيم الصف الجديد' } },
      { tag: 'SELECT col FROM tbl', label: { en: 'Query Stored Rows', ar: 'استرجاع الصفوف المخزنة' } },
    ],
    footerNote: {
      en: 'Explicitly listing column names in INSERT and SELECT prevents schema drift bugs.',
      ar: 'كتابة أسماء الأعمدة صراحة في INSERT و SELECT يحمي التطبيق عند تعديل الجداول مستقبلاً.',
    },
  },
  'backend-03-03': {
    archetype: 'flow',
    heading: { en: 'SQL Query Execution Clause Pipeline', ar: 'ترتيب تصفية وترتيب نتائج SQL' },
    badge: 'FROM -> WHERE -> ORDER BY -> LIMIT',
    nodes: [
      { tag: 'WHERE condition', label: { en: 'Filter Matching Rows', ar: 'تصفية الصفوف بالشرط' } },
      { tag: 'ORDER BY col DESC', label: { en: 'Sort Output Rows', ar: 'ترتيب النتائج تصاعدياً أو تنازلياً' } },
      { tag: 'LIMIT 5', label: { en: 'Cap Result Window', ar: 'تحديد عدد الصفوف العائدة' } },
    ],
    footerNote: {
      en: 'Always write WHERE before ORDER BY and LIMIT in a standard SQL SELECT query.',
      ar: 'في جملة SELECT يأتي شرط WHERE أولاً ثم ORDER BY ثم LIMIT في النهاية.',
    },
  },
  'backend-04-01': {
    archetype: 'flow',
    heading: { en: 'Guarded Row Updates & Deletions', ar: 'حماية التعديل والحذف بشرط WHERE' },
    badge: 'UPDATE ... SET · DELETE FROM · WHERE',
    nodes: [
      { tag: 'UPDATE tbl SET col = x', label: { en: 'Target Mutation', ar: 'تحديد الحقل المراد تعديله' } },
      { tag: 'DELETE FROM tbl', label: { en: 'Remove Obsolete Row', ar: 'حذف سجل محدد' } },
      { tag: 'WHERE id = 2', label: { en: 'Mandatory Safety Guard', ar: 'صمام الأمان لمنع مسح الكل' } },
    ],
    footerNote: {
      en: 'Never execute UPDATE or DELETE without a specific WHERE guard unless intentionally wiping the table.',
      ar: 'لا تنفذ UPDATE أو DELETE أبداً بدون شرط WHERE دقيق وإلا تأثرت جميع صفوف الجدول.',
    },
  },
  'backend-04-02': {
    archetype: 'pair',
    heading: { en: 'Cross-Table JOIN & Grouped Aggregates', ar: 'ربط الجداول وتلخيص الإحصائيات' },
    badge: 'INNER JOIN · GROUP BY · COUNT()',
    nodes: [
      { tag: 'INNER JOIN ... ON', label: { en: 'Connect Foreign Keys', ar: 'دمج صفين عبر المفتاح الأجنبي' } },
      { tag: 'GROUP BY category', label: { en: 'Bucket Matching Rows', ar: 'تجميع الصفوف في فئات' } },
      { tag: 'COUNT(*) / SUM()', label: { en: 'Compute Metrics Per Group', ar: 'حساب الإجمالي لكل مجموعة' } },
    ],
    footerNote: {
      en: 'Every non-aggregated column in SELECT must also appear in the GROUP BY clause.',
      ar: 'أي عمود غير مجمّع في SELECT يجب أن يُدرج داخل جملة GROUP BY.',
    },
  },
  'backend-04-03': {
    archetype: 'flow',
    heading: { en: 'Parameterized Query Injection Shield', ar: 'حماية الاستعلام من حقن SQL' },
    badge: '$1 Parameter · [values] · db.query',
    nodes: [
      { tag: 'SELECT ... WHERE id = $1', label: { en: 'Static SQL Blueprint', ar: 'قالب استعلام ثابت آمن' } },
      { tag: '[Number(req.params.id)]', label: { en: 'Isolated Data Binding', ar: 'ربط المدخلات كبيانات فقط' } },
      { tag: 'Zero SQL Injection', label: { en: 'Untrusted Text Neutralized', ar: 'تحييد أي أكواد SQL خبيثة' } },
    ],
    footerNote: {
      en: 'Pass untrusted values exclusively through $1/$2 parameter arrays rather than string templates.',
      ar: 'مرّر مدخلات المستخدم عبر مصفوفة المعاملات [$1] فقط ولا تدمجها أبداً في النص.',
    },
  },
  'backend-05-01': {
    archetype: 'flow',
    heading: { en: 'Async Express Route -> Database Flow', ar: 'ربط مسار Express غير المتزامن بقاعدة البيانات' },
    badge: 'async route · await db.query · try / catch',
    nodes: [
      { tag: 'app.get / app.post', label: { en: 'HTTP Request Entry', ar: 'استقبال الطلب' } },
      { tag: 'await db.query(...)', label: { en: 'Query Relational Store', ar: 'تنفيذ الاستعلام وانتظاره' } },
      { tag: '200 JSON / 500 catch', label: { en: 'Safe Error Recovery', ar: 'إعادة البيانات أو 500 بأمان' } },
    ],
    footerNote: {
      en: 'Wrap database calls inside try/catch so query failures return clean JSON errors instead of crashing.',
      ar: 'أحط استعلامات قاعدة البيانات بـ try/catch ليعيد الخادم 500 JSON بدلاً من الانهيار.',
    },
  },
  'backend-05-02': {
    archetype: 'flow',
    heading: { en: 'Browser Fetch -> Express API -> SQL', ar: 'الربط الكامل بين الواجهة والخادم والبيانات' },
    badge: 'fetch("/api") · CORS · Full-Stack',
    nodes: [
      { tag: 'Browser fetch("/api/courses")', label: { en: 'Frontend Async Call', ar: 'طلب غير متزامن من المتصفح' } },
      { tag: 'Express Route + CORS', label: { en: 'Cross-Origin Allowed API', ar: 'خادم Express مهيأ للاتصال' } },
      { tag: 'UI DOM Updates from JSON', label: { en: 'Live Data Rendered', ar: 'تحديث الصفحة بالبيانات الحية' } },
    ],
    footerNote: {
      en: 'Enable CORS only for trusted frontend origins and keep mutations authenticated on the server.',
      ar: 'فعّل CORS للنطاقات المصرح بها فقط وحافظ على التحقق من الصلاحية في الخادم.',
    },
  },
  'backend-05-03': {
    archetype: 'layout',
    heading: { en: 'Production Readiness & Health Probe', ar: 'فحص الجاهزية ونشر التطبيق للإنتاج' },
    badge: 'GET /api/health · ENV · Checklist',
    nodes: [
      { tag: 'GET /api/health', label: { en: 'Live Probe Endpoint', ar: 'نقطة فحص نبض الخادم' }, sub: '200 { status: "ok" }' },
      { tag: 'process.env.PORT', label: { en: 'Dynamic Cloud Port', ar: 'منفذ السحابة المتغير' } },
      { tag: 'npm run build -> start', label: { en: 'Production Bundle', ar: 'حزمة الإنتاج النهائية' } },
    ],
    footerNote: {
      en: 'Read process.env.PORT dynamically and expose /api/health so deployment monitors verify uptime.',
      ar: 'اقرأ المنفذ من process.env.PORT ووفّر مسار /api/health لمراقبة استقرار الخادم.',
    },
  },
};
