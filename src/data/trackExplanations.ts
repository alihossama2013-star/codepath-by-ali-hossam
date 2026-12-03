import type { LessonEnrichment } from './lessonExplanations';
import type { LocalizedList, LocalizedText } from './types';

const IMG_CSS = '/src/assets/images/concept_css_layout_grid_1795352329786.jpg';
const IMG_JS_REACT = '/src/assets/images/concept_js_react_components_1795352329663.jpg';
const IMG_FULLSTACK = '/src/assets/images/diagram_fullstack_layers_1795205594996.jpg';

interface TrackExplanationSeed {
  titleEn: string;
  titleAr: string;
  imageUrl: string;
  captionEn: string;
  captionAr: string;
  overview: LocalizedText;
  howItWorks: LocalizedText;
  keyPoints: LocalizedList;
  commonMistake: LocalizedText;
}

const SEEDS: Record<string, TrackExplanationSeed> = {
  // ---------------- CSS3 (16 lessons) ----------------
  'css-01-01': {
    titleEn: 'Type, Class & ID Selectors',
    titleAr: 'محددات العنصر والفئة والمعرّف',
    imageUrl: IMG_CSS,
    captionEn: 'Element defaults set the baseline, .class powers reusable components, and #id hooks unique anchors.',
    captionAr: 'تضبط محددات العناصر القواعد العامة، وتبني .class المكونات المتكررة، ويستهدف #id العناصر الفريدة.',
    overview: {
      en: 'CSS connects design rules to HTML markup through selectors. Mastering element selectors, reusable .class names, and unique #id targets keeps stylesheets modular and easy to scale.',
      ar: 'يربط CSS قواعد التصميم بوسوم HTML عبر المحددات. إتقان محددات العناصر والفئات المتكررة .class والمعرفات #id يجعل ملفات التنسيق منظمة وقابلة للتوسع.',
    },
    howItWorks: {
      en: 'The browser scans your DOM tree from right to left against each selector: bare tag names match every tag of that kind, .class selectors match any element sharing that class token, and #id selectors target one unique node.',
      ar: 'يقرأ المتصفح شجرة الصفحة ويطابق المحددات: اسم الوسم يستهدف جميع العناصر المشابهة، أما .class فيستهدف أي عنصر يحمل نفس الفئة، بينما يختص #id بعنصر وحيد في الصفحة.',
    },
    keyPoints: {
      en: [
        'Prefer .class selectors for cards, buttons, and reusable layout blocks.',
        'Reserve #id for JavaScript hooks or in-page anchor targets rather than repeated styles.',
        'Always verify class spellings match your HTML class attribute identically.',
      ],
      ar: [
        'فضّل محدد .class للبطاقات والأزرار والمكونات القابلة للتكرار.',
        'احتفظ بـ #id للربط الفريد أو روابط الانتقال بدلاً من تنسيق العناصر المتكررة.',
        'تأكد من تطابق حروف الفئة بين HTML و CSS تماماً.',
      ],
    },
    commonMistake: {
      en: 'Forgetting the leading dot on .class or prefixing class names with # so the rule never matches any HTML element.',
      ar: 'نسيان النقطة قبل اسم الفئة .class أو الخلط بينها وبين علامة # فتتعطل القاعدة بصمت.',
    },
  },
  'css-01-02': {
    titleEn: 'Combinators & Pseudo-Classes',
    titleAr: 'المحددات المركبة والحالات التفاعلية',
    imageUrl: IMG_CSS,
    captionEn: 'Direct-child combinators (>) and :hover / :focus-visible keep interaction feedback sharp.',
    captionAr: 'تمنع روابط الأبناء المباشرين (>) تسرب التنسيق بينما توفر :hover و :focus-visible استجابة واضحة.',
    overview: {
      en: 'Combinators express parent-child relationships in the DOM while pseudo-classes style interactive states such as mouse hover, keyboard focus, and structural positions.',
      ar: 'تعبر الروابط عن العلاقة البنيوية بين الأب والابن في DOM بينما تنسق الفئات الزائفة حالات التفاعل مثل المرور بالماوس وتركيز لوحة المفاتيح.',
    },
    howItWorks: {
      en: 'Using `.menu > li` stops nested sub-lists from inheriting parent borders accidentally. Pairing `:hover` with `:focus-visible` ensures keyboard users see the same focus feedback as mouse users.',
      ar: 'استخدام `.menu > li` يقصر التنسيق على الأبناء المباشرين فقط. ودمج `:hover` مع `:focus-visible` يضمن تجربة واضحة لمستخدمي الفأرة ولوحة المفاتيح معاً.',
    },
    keyPoints: {
      en: [
        'Use direct child (>) when styling top-level nav rows or card headers.',
        'Always pair :hover styles with :focus-visible for full keyboard accessibility.',
        'Chain pseudo-classes cleanly without extra spaces before the colon.',
      ],
      ar: [
        'استخدم > عندما تريد استهداف الأبناء المباشرين دون المستويات العميقة.',
        'اقرن دائماً :hover مع :focus-visible لدعم التنقل بلوحة المفاتيح.',
        'لا تضع مسافة بين اسم الفئة والنقطتين في :hover.',
      ],
    },
    commonMistake: {
      en: 'Adding a space in `.btn :hover`, which targets hovered children instead of the button itself.',
      ar: 'إضافة مسافة قبل النقطتين مثل `.btn :hover` مما يستهدف الأبناء بدلاً من الزر نفسه.',
    },
  },
  'css-01-03': {
    titleEn: 'The Cascade, Inheritance & Specificity',
    titleAr: 'التعاقب والوراثة وأولوية المحددات',
    imageUrl: IMG_CSS,
    captionEn: 'Specificity scores (ID > Class > Element) decide which rule wins when multiple declarations target the same node.',
    captionAr: 'يحدد ميزان الأولوية (ID > Class > Element) القاعدة الفائزة عند تعارض التنسيقات.',
    overview: {
      en: 'When several rules set color or margin on one element, CSS resolves conflicts deterministically via the Cascade: origin, specificity weight, and source order.',
      ar: 'عندما تستهدف عدة قواعد نفس العنصر، يحسم CSS التعارض بنظام التعاقب: وزن المحدد ثم ترتيب الكتابة.',
    },
    howItWorks: {
      en: 'CSS calculates a three-column weight: IDs count highest (1,0,0), classes/attributes/pseudo-classes count in the middle (0,1,0), and element tags count lowest (0,0,1). Equal specificity breaks ties by whichever rule appears last.',
      ar: 'تحسب الأولوية بثلاث مراتب: المعرفات #id هي الأقوى، تليها الفئات .class، ثم الوسوم العادية. وعند التساوي تفوز القاعدة المكتوبة أخيراً.',
    },
    keyPoints: {
      en: [
        'Keep selector specificity low and flat so overrides remain predictable.',
        'Avoid `!important` unless overriding third-party styles.',
        'Inherited properties like font-family flow down naturally without repeating selectors.',
      ],
      ar: [
        'حافظ على انخفاض تعقيد المحددات ليسهل تعديلها لاحقاً.',
        'تجنب استخدام `!important` إلا للضرورة القصوى.',
        'تنتقل خصائص الخطوط والألوان وراثياً للأبناء تلقائياً.',
      ],
    },
    commonMistake: {
      en: 'Overusing nested `#id .wrapper ul li a` selectors and getting trapped in specificity wars requiring `!important`.',
      ar: 'كتابة سلاسل محددات طويلة جداً مع #id مما يصعّب تعديلها ويدفع لاستخدام `!important`.',
    },
  },
  'css-02-01': {
    titleEn: 'Box Model & box-sizing: border-box',
    titleAr: 'نموذج الصندوق وخاصية border-box',
    imageUrl: IMG_CSS,
    captionEn: 'Every rendered element nests Content inside Padding, Border, and outer Margin.',
    captionAr: 'يتكون كل عنصر من المحتوى محاطاً بالحشوة padding ثم الحدود border ثم الهامش الخارجي margin.',
    overview: {
      en: 'Every visible HTML element occupies a rectangular CSS box. Understanding padding, border, and margin prevents clipped cards and broken multi-column widths.',
      ar: 'يمثل كل عنصر HTML صندوقاً مستطيلاً في CSS. فهم الحشوة والحدود والهامش يمنع تشوه الأبعاد وانهيار الأعمدة.',
    },
    howItWorks: {
      en: 'By default (`content-box`), adding padding expands an element beyond its declared width. Setting `* { box-sizing: border-box; }` forces width and height to absorb padding and border cleanly inside the budget.',
      ar: 'الوضع الافتراضي يضيف padding فوق العرض المحدد، بينما يجبر `box-sizing: border-box` الحشوة والحدود على البقاء داخل العرض الكلي.',
    },
    keyPoints: {
      en: [
        'Always include `*, *::before, *::after { box-sizing: border-box; }` in resets.',
        'Use padding for inner breathing room and margin for separation outside the border.',
        'Vertical margins between adjacent siblings can collapse to the larger margin.',
      ],
      ar: [
        'ابدأ ملف CSS دائماً بـ `box-sizing: border-box`.',
        'استخدم padding للمسافة الداخلية و margin للمسافة الخارجية.',
        'تذكّر أن الهوامش العمودية المتجاورة قد تندمج لتأخذ الأكبر منهما.',
      ],
    },
    commonMistake: {
      en: 'Setting `width: 50%` plus `padding: 24px` without `border-box`, causing two side-by-side cards to wrap.',
      ar: 'إعطاء عنصرين `width: 50%` مع `padding` دون `border-box` فينزل العنصر الثاني لسطر جديد.',
    },
  },
  'css-02-02': {
    titleEn: 'Responsive Units: px, rem & clamp()',
    titleAr: 'الوحدات المتجاوبة: px و rem و clamp()',
    imageUrl: IMG_CSS,
    captionEn: 'rem respects user font-size settings while clamp() scales typography smoothly between viewports.',
    captionAr: 'تحترم وحدة rem إعدادات المستخدم بينما يدرّج clamp() الأحجام بسلاسة بين الشاشات.',
    overview: {
      en: 'Hardcoding fixed pixel sizes locks out accessibility zoom and breaks tight mobile layouts. Relative units like rem, vw, and clamp() build fluid interfaces effortlessly.',
      ar: 'اعتماد البكسل الثابت وحده يعيق تكبير النصوص في المتصفح؛ بينما تصنع الوحدات النسبية مثل rem و clamp() تصميمات مرنة لكل الشاشات.',
    },
    howItWorks: {
      en: '1rem equals the root `<html>` font-size (typically 16px). `clamp(min, preferred, max)` acts as a self-adjusting formula that never shrinks below min or grows past max.',
      ar: 'تعادل `1rem` حجم خط العنصر الجذري `<html>`. ودالة `clamp(الأدنى, المفضل, الأقصى)` تغير القيمة تلقائياً بين الحدين.',
    },
    keyPoints: {
      en: [
        'Use rem for font sizes, gaps, and spacing so user zoom preferences scale gracefully.',
        'Use 1px for crisp hairline borders and shadows that should stay razor-thin.',
        'Apply `clamp(1.25rem, 3vw, 2.5rem)` for fluid headlines without extra media queries.',
      ],
      ar: [
        'استخدم rem لأحجام الخطوط والمسافات لضمان توافقها مع تكبير المتصفح.',
        'أبقِ 1px للحدود الدقيقة الثابتة.',
        'اعتمد على `clamp()` للعناوين المتدرجة تلقائياً.',
      ],
    },
    commonMistake: {
      en: 'Confusing `em` (compounding parent font sizes) with `rem` (consistent root font size).',
      ar: 'الخلط بين `em` التراكمية التي تتضاعف مع التداخل و `rem` الثابتة المرتبطة بالجذر.',
    },
  },
  'css-02-03': {
    titleEn: 'Typography, Line-Height & Contrast',
    titleAr: 'الطباعة وارتفاع السطر وتباين الألوان',
    imageUrl: IMG_CSS,
    captionEn: 'Readable prose pairs balanced measure (~65ch) with 1.5–1.7 line-height and WCAG AA contrast.',
    captionAr: 'القراءة المريحة تجمع بين طول سطر متوازن وارتفاع سطر 1.6 وتباين لوني واضح.',
    overview: {
      en: 'Great interfaces communicate through typography long before decoration. Proper font stacks, line spacing, and contrast ratios turn dense documentation into effortless reading.',
      ar: 'تعتمد الواجهات الاحترافية على جودة الطباعة قبل الزخرفة. اختيار الخطوط وتباعد الأسطر والتباين يحوّل النصوص إلى تجربة قراءة مريحة.',
    },
    howItWorks: {
      en: 'Unitless `line-height: 1.6` scales proportionally with any font size, while `max-width: 65ch` keeps lines short enough for the eye to track easily.',
      ar: 'القيمة المجردة `line-height: 1.6` تتناسب تلقائياً مع أي حجم خط، وتمنح `max-width: 65ch` طول سطر مثالياً للعين.',
    },
    keyPoints: {
      en: [
        'Write unitless `line-height: 1.5` or `1.65` for body copy.',
        'Keep body text contrast at least 4.5:1 against its background surface.',
        'Use `max-width: 65ch` on article paragraphs for comfortable scanning.',
      ],
      ar: [
        'استخدم `line-height` بدون وحدة مثل 1.6 لتناسب كل الأحجام.',
        'حافظ على تباين واضح بين النص والخلفية لا يقل عن 4.5:1.',
        'حدّد عرض الفقرات بـ `65ch` لتسهيل تتبع الأسطر.',
      ],
    },
    commonMistake: {
      en: 'Giving `line-height` a fixed pixel value like `18px` when headings grow to `32px`, causing text lines to collide.',
      ar: 'كتابة `line-height` بوحدة بكسل ثابتة مثل `18px` مع عناوين كبيرة ف تتداخل الأسطر.',
    },
  },
  'css-02-04': {
    titleEn: 'CSS Variables (--tokens) & Themes',
    titleAr: 'متغيرات CSS المخصصة والسمات',
    imageUrl: IMG_CSS,
    captionEn: 'Design tokens declared on :root flow cleanly down and switch themes inside .dark.',
    captionAr: 'تعريف المتغيرات داخل `:root` يسمح بتبديل الثيم الداكن والفاتح بمكان واحد.',
    overview: {
      en: 'Repeating `#111111` or `#e7e7e7` across hundreds of lines makes theme updates painful. CSS Custom Properties (`--surface`, `--ink`) store reusable values natively in CSS.',
      ar: 'تكرار الألوان نفسها في مئات الأسطر يصعّب صيانة التصميم. متغيرات CSS مثل `--surface` تحفظ القيم في مكان مركزي واحد.',
    },
    howItWorks: {
      en: 'Define tokens inside `:root { --accent: #111111; }` and reference them anywhere using `color: var(--accent, #000)`. Overriding those tokens under `.dark` switches the whole UI theme in one step.',
      ar: 'تُعرّف المتغيرات في `:root` وتُستدعى بـ `var(--name)`، وبإعادة تعريفها تحت `.dark` يتغير مظهر الموقع بالكامل لحظياً.',
    },
    keyPoints: {
      en: [
        'Prefix custom property names with two dashes (`--card-bg`).',
        'Supply fallback values inside `var(--token, #111)` when helpful.',
        'Group surface, border, and ink variables in `:root` for clean Light/Dark theme support.',
      ],
      ar: [
        'تبدأ أسماء المتغيرات دائماً بشرطتين `--`.',
        'يمكنك تمرير قيمة بديلة احتياطية مثل `var(--bg, #fff)`.',
        'اجمع متغيرات السطوح والحدود والنصوص في `:root` لدعم الوضع الليلي بسهولة.',
      ],
    },
    commonMistake: {
      en: 'Writing `var(bg)` without `--` prefix, which browsers ignore.',
      ar: 'نسيان الشرطتين `--` داخل دالة `var(--bg)` فتتجاهل المتصفحات القاعدة.',
    },
  },
  'css-03-01': {
    titleEn: 'Flex Containers, Axes & Wrap',
    titleAr: 'حاويات Flexbox والمحاور والالتفاف',
    imageUrl: IMG_CSS,
    captionEn: 'display: flex activates flex alignment along the main axis (row/column) and supports wrap.',
    captionAr: 'يُنشئ display: flex محوراً رئيسياً أفقياً أو عمودياً مع دعم التفاف العناصر عبر flex-wrap.',
    overview: {
      en: 'Flexbox turns one-dimensional navigation bars, button rows, and card headers into clean responsive alignments without brittle floats or hacks.',
      ar: 'يجعل Flexbox محاذاة الأشرطة والأزرار والبطاقات أحادية البعد سهلة ودقيقة دون الحاجة لحيل قديمة.',
    },
    howItWorks: {
      en: '`display: flex` applies on the parent container. `flex-direction` chooses the main axis (`row` or `column`), and `flex-wrap: wrap` allows children to flow smoothly onto new lines on narrow viewports.',
      ar: 'تُضاف `display: flex` للأب لتنظيم أبنائه على المحور المختار مع `flex-wrap: wrap` لمنع تكدس العناصر في الشاشات الضيقة.',
    },
    keyPoints: {
      en: [
        'Apply `display: flex` on the parent container wrapping your items.',
        'Always add `gap` rather than messy right margins on siblings.',
        'Enable `flex-wrap: wrap` so toolbars never overflow horizontally on phones.',
      ],
      ar: [
        'ضع `display: flex` على الحاوية الأب المباشرة.',
        'استخدم `gap` للفراغات بدلاً من الهوامش المتكررة.',
        'فعّل `flex-wrap: wrap` لتفادي الفيض الأفقي على الهاتف.',
      ],
    },
    commonMistake: {
      en: 'Applying `justify-content` on child items instead of their parent `display: flex` container.',
      ar: 'وضع `justify-content` على العناصر الأبناء بدلاً من الحاوية الأب.',
    },
  },
  'css-03-02': {
    titleEn: 'Flex Alignment: Justify, Align & Gap',
    titleAr: 'المحاذاة في Flexbox: justify و align و gap',
    imageUrl: IMG_CSS,
    captionEn: 'justify-content distributes space along the main axis while align-items centers along the cross axis.',
    captionAr: 'توزع justify-content العناصر على المحور الرئيسي بينما توازنها align-items على المحور العمودي.',
    overview: {
      en: 'Once an element is a flex container, two properties handle virtually every 1D alignment need: `justify-content` and `align-items`, paired cleanly with `gap`.',
      ar: 'مع حاوية Flex، تغطي خاصيتا `justify-content` و `align-items` مع `gap` معظم احتياجات المحاذاة أحادية البعد.',
    },
    howItWorks: {
      en: '`justify-content: space-between` pushes brand and nav links to opposite edges, while `align-items: center` vertically aligns icons and labels cleanly to the middle.',
      ar: 'تدفع `space-between` العناصر نحو الطرفين وتوسط `align-items: center` الأيقونات والنصوص عمودياً بدقة.',
    },
    keyPoints: {
      en: [
        'In `flex-direction: row`, `justify-content` is horizontal and `align-items` is vertical.',
        'In `flex-direction: column`, their directions swap along the column axis.',
        'Combine `justify-content: center; align-items: center;` to center any child in 2 lines.',
      ],
      ar: [
        'في الاتجاه الأفقي row تتحكم justify أفقياً و align عمودياً.',
        'في الاتجاه العمودي column ينعكس دور المحورين.',
        'استخدم `gap` للحفاظ على تباعد منتظم بين كل العناصر.',
      ],
    },
    commonMistake: {
      en: 'Expecting `align-items` to distribute items along the main axis when `justify-content` controls the main axis.',
      ar: 'توقع قيام `align-items` بتوزيع العناصر على المحور الرئيسي بدل `justify-content`.',
    },
  },
  'css-03-03': {
    titleEn: 'Flex Sizing: flex-grow, shrink & basis',
    titleAr: 'تحجيم العناصر المرنة: grow و shrink و basis',
    imageUrl: IMG_CSS,
    captionEn: 'flex: 1 lets cards share equal width while flex-shrink: 0 protects fixed icons or avatars.',
    captionAr: 'تمنح `flex: 1` العناصر مساحات متساوية بينما تمنع `flex-shrink: 0` انكماش الأيقونات.',
    overview: {
      en: 'Flex children do not have to stay rigid widths. Controlling `flex-grow`, `flex-shrink`, and `flex-basis` creates equal-width split cards and flexible search bars.',
      ar: 'تمنح خصائص `grow` و `shrink` و `basis` مرونة كاملة لتمدد البطاقات أو منع انضغاط الأزرار والأيقونات.',
    },
    howItWorks: {
      en: '`flex: 1` expands items proportionally to consume leftover container space (`flex: 1 1 0%`). `flex-shrink: 0` stops narrow screens from squishing circular avatars or badges.',
      ar: 'توسع `flex: 1` العناصر لملء الفراغ بالتساوي، بينما تحمي `flex-shrink: 0` العناصر الثابتة من التقلص.',
    },
    keyPoints: {
      en: [
        'Use `flex: 1` on main content or equal-width flex cards.',
        'Add `flex-shrink: 0` on icons, avatars, and fixed sidebars.',
        'Set `min-width: 0` on flex children with long text or code blocks to prevent overflow.',
      ],
      ar: [
        'استخدم `flex: 1` لجعل البطاقات تتقاسم المساحة بالتساوي.',
        'أضف `flex-shrink: 0` للأيقونات والصور الدائرية.',
        'أضف `min-width: 0` لمنع النصوص الطويلة من توسيع الحاوية قسراً.',
      ],
    },
    commonMistake: {
      en: 'Forgetting `min-width: 0` on a flex child holding a long `<pre>` block, causing the flex row to blow past the viewport.',
      ar: 'نسيان `min-width: 0` داخل عنصر flex يحتوي على نص طويل لا يلتف مما يوسع الصفحة أفقياً.',
    },
  },
  'css-04-01': {
    titleEn: 'Grid Containers, fr Tracks & Gap',
    titleAr: 'أساسيات شبكات CSS Grid ووحدة fr',
    imageUrl: IMG_CSS,
    captionEn: 'display: grid and fractional fr tracks divide two-dimensional spaces effortlessly.',
    captionAr: 'يقسّم display: grid ووحدات fr المساحة ثنائية الأبعاد بدقة متناهية.',
    overview: {
      en: 'While Flexbox excels at single rows or columns, CSS Grid architects complete two-dimensional layouts—controlling columns, rows, and gutters simultaneously from the parent.',
      ar: 'تبرع Flexbox في بعد واحد، بينما تمنحك CSS Grid سيطرة كاملة على الصفوف والأعمدة معاً من الحاوية الأب.',
    },
    howItWorks: {
      en: '`grid-template-columns: 220px 1fr` creates a fixed 220px sidebar alongside a flexible `1fr` area that absorbs all remaining space without calculating percentages.',
      ar: 'تصنع `grid-template-columns: 220px 1fr` شريطاً جانبياً ثابتاً بجانب مساحة `1fr` تتمدد لملء الباقي تلقائياً.',
    },
    keyPoints: {
      en: [
        'Prefer `fr` units over `%` so CSS Grid handles `gap` cleanly with zero math overflow.',
        'Use `repeat(3, 1fr)` as clean shorthand for equal columns.',
        'Use `gap` to space both rows and columns cleanly.',
      ],
      ar: [
        'فضّل `fr` على النسبة المئوية `%` لأنها تحسب `gap` دون أي زيادة بالعرض.',
        'استخدم `repeat(3, 1fr)` لاختصار الأعمدة المتساوية.',
        'استخدم `gap` لضبط الفراغات بين الصفوف والأعمدة معاً.',
      ],
    },
    commonMistake: {
      en: 'Writing `repeat(3, 33.33%)` plus `gap: 16px`, which adds up to more than 100% and overflows horizontally.',
      ar: 'استخدام `33.33%` مع `gap` مما يرفع المجموع فوق 100% ويسبب تمرير أفقي.',
    },
  },
  'css-04-02': {
    titleEn: 'Responsive Grids: auto-fit & minmax()',
    titleAr: 'الشبكات المتجاوبة التلقائية مع auto-fit و minmax()',
    imageUrl: IMG_CSS,
    captionEn: 'repeat(auto-fit, minmax(180px, 1fr)) reflows grids across every screen size automatically.',
    captionAr: 'تعيد auto-fit مع minmax() توزيع البطاقات تلقائياً من الهاتف حتى الشاشات الكبيرة.',
    overview: {
      en: 'By combining `repeat(auto-fit, minmax(180px, 1fr))`, a single line of CSS Grid adapts from 4 columns on desktop down to 2 on tablets and 1 on phones.',
      ar: 'بسطر واحد من `repeat(auto-fit, minmax(180px, 1fr))` تتكيف شبكتك تلقائياً بين الهاتف والتابلت وسطح المكتب دون media queries.',
    },
    howItWorks: {
      en: 'The browser packs as many `>=180px` tracks as fit the current container width, wrapping excess cards cleanly to the next row and stretching tracks equally via `1fr`.',
      ar: 'يحسب المتصفح عدد الأعمدة التي تتسع بحد أدنى 180px ثم يوزع الباقي بالتساوي بفضل `1fr`.',
    },
    keyPoints: {
      en: [
        'Always specify a sensible minimum width like `160px`–`240px` inside `minmax()`.',
        'Pair with `gap` for clean uniform card spacing on every screen width.',
        'Ideal for product grids, lesson catalogs, and feature card galleries.',
      ],
      ar: [
        'اختر عرضاً أدنى مناسباً داخل `minmax()` مثل `180px`.',
        'أضف `gap` لضمان تناسق الفراغات في كل الأحجام.',
        'مثالي لمعارض البطاقات ولوحات الدروس.',
      ],
    },
    commonMistake: {
      en: 'Using a minimum width larger than narrow mobile screens (e.g. `minmax(360px, 1fr)`), causing horizontal overflow on 320px viewports.',
      ar: 'تحديد حد أدنى أكبر من شاشة الهاتف مثل `360px` مما يسبب قصّاً أفقياً على الهواتف الصغيرة.',
    },
  },
  'css-04-03': {
    titleEn: 'Grid Spans & Page Dashboard Regions',
    titleAr: 'امتداد العناصر وتخطيط لوحات التحكم بـ Grid',
    imageUrl: IMG_CSS,
    captionEn: 'grid-column: 1 / -1 spans full headers/footers cleanly above sidebar + main regions.',
    captionAr: 'يمدّد `grid-column: 1 / -1` الترويسة عبر كامل الأعمدة فوق الشريط الجانبي والمحتوى.',
    overview: {
      en: 'Full dashboards combine multi-column tracks with items that span full rows or multiple columns—such as spanning a top bar across sidebar + main content.',
      ar: 'تدمج لوحات التحكم أعمدة متجاورة مع عناصر تمتد عبر كامل الصف مثل الترويسة أو التذييل.',
    },
    howItWorks: {
      en: '`grid-column: 1 / -1` tells an item to start at column line 1 and stretch all the way to the very last grid line (`-1`), regardless of how many columns exist.',
      ar: 'القاعدة `grid-column: 1 / -1` تمد العنصر من الخط الأول حتى الخط الأخير `-1` مهما كان عدد الأعمدة.',
    },
    keyPoints: {
      en: [
        'Use `1 / -1` for full-bleed headers or banners inside multi-column grids.',
        'Use `span 2` for highlighted feature cards inside uniform grids.',
        'Remember `-1` works seamlessly only on explicit grid column definitions.',
      ],
      ar: [
        'استخدم `1 / -1` لتمديد الترويسة أو الإعلانات بعرض الشبكة كله.',
        'استخدم `span 2` لتمييز بطاقة رئيسية عبر عمودين.',
        'يشير `-1` دائماً لآخر خط عمودي صريح في الشبكة.',
      ],
    },
    commonMistake: {
      en: 'Expecting `-1` to span implicitly auto-created columns when only `grid-auto-columns` is set.',
      ar: 'استخدام `-1` في شبكات أعمدتها ضمنية غير محددة صراحةً في `grid-template-columns`.',
    },
  },
  'css-05-01': {
    titleEn: 'CSS Positioning & z-index Stacking',
    titleAr: 'التموضع وطبقات التراكم z-index',
    imageUrl: IMG_CSS,
    captionEn: 'relative parents anchor absolute children cleanly while sticky headers lock during scroll.',
    captionAr: 'يثبّت الأب ذو `relative` أبناءه بـ `absolute` بدقة، بينما تثبت `sticky` الترويسات عند التمرير.',
    overview: {
      en: 'Sometimes elements need to step outside normal document flow—corner badges on cards, floating tooltips, or navbars that remain pinned while scrolling.',
      ar: 'أحياناً نحتاج لوضع شارة في زاوية بطاقة أو تثبيت شريط التنقل عند التمرير عبر خصائص التموضع وطبقات التراكم z-index.',
    },
    howItWorks: {
      en: 'Placing `position: relative` on a card turns its edges into the coordinate origin `(0, 0)` for any `position: absolute` child inside it. `z-index` controls overlap order along the depth axis.',
      ar: 'جعل الأب `position: relative` يحول حوافه إلى نقطة المرجع `(0,0)` للابن ذي `position: absolute`، بينما يرتب `z-index` الأولوية الأمامية.',
    },
    keyPoints: {
      en: [
        'Pair parent `position: relative` with child `position: absolute` for corner badges.',
        'Set `position: sticky; top: 0` with explicit background & `z-index` for sticky navbars.',
        'Remember `z-index` only affects positioned elements (non-static) or flex/grid items.',
      ],
      ar: [
        'ضع `position: relative` على البطاقة الأب عند استخدام `absolute` للشارة.',
        'استخدم `position: sticky; top: 0` للترويسة المثبتة عند التمرير.',
        'لا يعمل `z-index` على العناصر ذات التموضع الافتراضي static.',
      ],
    },
    commonMistake: {
      en: 'Using `position: absolute` without `position: relative` on its parent card, making the badge fly to the page corner instead.',
      ar: 'نسيان وضع `position: relative` على البطاقة الأب فتطير الشارة إلى زاوية الصفحة كلها.',
    },
  },
  'css-05-02': {
    titleEn: 'Media Queries & Mobile-First Design',
    titleAr: 'استعلامات الوسائط والتصميم للهاتف أولاً',
    imageUrl: IMG_CSS,
    captionEn: 'Base mobile styles flow into progressive multi-column upgrades at @media (min-width: ...).',
    captionAr: 'تبدأ القواعد الأساسية للهاتف ثم تتدرج إلى عدة أعمدة عبر `@media (min-width)`.',
    overview: {
      en: 'Mobile-first styling starts with crisp single-column readability for phones and progressively unlocks sidebars and multi-column grids as viewport width expands.',
      ar: 'نهج الهاتف أولاً يبدأ بتصميم عمود واحد خفيف ثم يضيف التخطيطات المتعددة للشاشات الأوسع تدريجياً.',
    },
    howItWorks: {
      en: 'Combine `<meta name="viewport" content="width=device-width, initial-scale=1">` in HTML with `@media (min-width: 640px)` in CSS so browsers measure true device width and trigger clean breakpoints.',
      ar: 'ادمج وسم `meta viewport` في HTML مع `@media (min-width)` في CSS لقياس العرض الحقيقي وتفعيل نقاط التوقف بدقة.',
    },
    keyPoints: {
      en: [
        'Always include `<meta name="viewport">` in `<head>` or mobile browsers zoom out the page.',
        'Write base rules for mobile first, then layer `min-width` media queries upward.',
        'Keep breakpoints anchored to layout needs (e.g., 640px, 768px, 1024px).',
      ],
      ar: [
        'لا تنسَ وسم `<meta name="viewport">` في رأس الصفحة.',
        'ابنِ القواعد الافتراضية للهاتف ثم طوّرها تصاعدياً بـ `min-width`.',
        'اختر نقاط التوقف حيث يحتاج التصميم فعلاً للتحول.',
      ],
    },
    commonMistake: {
      en: 'Writing `max-width` overrides everywhere and fighting specificity instead of cleanly layering `min-width` upgrades.',
      ar: 'كتابة تنسيق سطح المكتب أولاً ثم محاولة إلغائه بعشرات قواعد `max-width`.',
    },
  },
  'css-05-03': {
    titleEn: 'Transitions, Transforms & Keyframes',
    titleAr: 'الانتقالات والتحويلات و @keyframes',
    imageUrl: IMG_CSS,
    captionEn: 'GPU-composited transform and opacity keep UI micro-interactions smooth at 60fps.',
    captionAr: 'تعمل خصائص `transform` و `opacity` على المعالج الرسومي لسلاسة فائقة 60fps.',
    overview: {
      en: 'Subtle motion clarifies interaction state—lifting hovered cards smoothly or pulsing status dots—without blocking layout performance.',
      ar: 'الحركة المدروسة توضح التفاعل للمستخدم كارتفاع طفيف عند التمرير دون إبطاء المتصفح.',
    },
    howItWorks: {
      en: '`transition` smoothly interpolates changes triggered by `:hover` or class toggles, whereas `@keyframes` + `animation` drive repeating timeline loops purely in CSS.',
      ar: 'تدرّج `transition` التغيرات عند `:hover`، بينما تنفذ `@keyframes` حركات متعددة المراحل على خط زمني.',
    },
    keyPoints: {
      en: [
        'Animate `transform` and `opacity` instead of `width`, `height`, or `top/left`.',
        'Keep UI transitions crisp around `150ms`–`250ms` with `ease` curves.',
        'Respect `@media (prefers-reduced-motion: reduce)` for accessibility.',
      ],
      ar: [
        'حرّك `transform` و `opacity` بدلاً من خصائص العرض والموضع المباشر.',
        'حافظ على سرعة الانتقالات بين 150 و 250 ملي ثانية.',
        'احترم تفضيل تقليل الحركة عند المستخدمين.',
      ],
    },
    commonMistake: {
      en: 'Using `transition: all 1s` or animating layout properties that stutter on mobile devices.',
      ar: 'تحريك خصائص مثل `margin` أو `width` بمدة طويلة فتتقطع الحركة على الهاتف.',
    },
  },

  // ---------------- JAVASCRIPT (16 lessons) ----------------
  'js-01-01': {
    titleEn: 'const, let & Primitive Data Types',
    titleAr: 'المتغيرات const و let والأنواع الأساسية',
    imageUrl: IMG_JS_REACT,
    captionEn: 'const locks variable bindings by default while let supports intentional updates.',
    captionAr: 'تحمي const الربط الافتراضي للمتغيرات بينما تسمح let بالتحديث المتعمد.',
    overview: {
      en: 'JavaScript powers interactivity by holding dynamic data in variables. Modern code uses `const` and `let` instead of legacy `var` for predictable block scoping.',
      ar: 'تبدأ برمجة JavaScript بحفظ البيانات في المتغيرات. نعتمد حديثاً على `const` و `let` بدلاً من `var` القديمة لضمان وضوح النطاق.',
    },
    howItWorks: {
      en: '`const` prevents reassigning the variable identifier, catching accidental bugs immediately. `let` allows reassignment for counters or loop variables. `typeof` inspects the runtime primitive type.',
      ar: 'تمنع `const` إعادة التعيين الخاطئة وتكشف الأخطاء مبكراً، بينما تسمح `let` بتغيير القيم كالعدادات، وتفحص `typeof` نوع البيانات.',
    },
    keyPoints: {
      en: [
        'Default to `const`; switch to `let` only when reassignment is genuinely required.',
        'Never use legacy `var`, which leaks across `if` and `for` blocks.',
        'Core primitive types include string, number, boolean, undefined, and null.',
      ],
      ar: [
        'ابدأ دائماً بـ `const` ولا تنتقل لـ `let` إلا عند الحاجة للتغيير.',
        'تجنب `var` لأنها تتسرب خارج الكتل البرمجية.',
        'تعرّف على الأنواع الأساسية: string و number و boolean و null و undefined.',
      ],
    },
    commonMistake: {
      en: 'Trying to reassign a `const` counter (`const count = 0; count++`), throwing a runtime TypeError.',
      ar: 'محاولة زيادة متغير معرّف بـ `const` مما يسبب خطأ وقت التشغيل.',
    },
  },
  'js-01-02': {
    titleEn: 'Template Literals & Conditionals',
    titleAr: 'النصوص القالبية والشروط المنطقية',
    imageUrl: IMG_JS_REACT,
    captionEn: 'Strict === equality paired with backtick template strings eliminates coercion surprises.',
    captionAr: 'تجمع المقارنة الصارمة === مع القوالب النصية ` لتفادي مفاجآت التحويل التلقائي.',
    overview: {
      en: 'Conditionals let programs choose paths cleanly while template literals format readable dynamic messages directly inside backticks.',
      ar: 'تمكّنك الشروط من توجيه مسار البرنامج وتتيح القوالب النصية تنسيق الرسائل بوضوح دون تجميع معقد.',
    },
    howItWorks: {
      en: '`===` compares value AND data type (`"5" === 5` is `false`), unlike loose `==`. Backticks `` `Score: ${score}` `` evaluate embedded JS expressions cleanly.',
      ar: 'تفحص `===` القيمة والنوع معاً بعكس `==`، وتدرج علامات القالب المائلة تعبيرات `${...}` مباشرة في النص.',
    },
    keyPoints: {
      en: [
        'Always use `===` and `!==` instead of `==` and `!=`.',
        'Use backticks with `${expr}` for dynamic strings and multi-line output.',
        'Use ternary `? :` for concise inline choices and `if/else` for multi-step branches.',
      ],
      ar: [
        'استخدم دائماً `===` و `!==` للمقارنات الدقيقة.',
        'اعتمد على القوالب النصية `${expr}` بدل الجمع المتكرر بـ `+`.',
        'استخدم `? :` للاختيارات السريعة و `if/else` للمنطق المتشعب.',
      ],
    },
    commonMistake: {
      en: 'Writing single `=` inside an `if (x = 5)` condition, which assigns instead of comparing.',
      ar: 'كتابة `=` واحدة داخل شرط `if` مما ينفذ تعييناً بدلاً من المقارنة.',
    },
  },
  'js-01-03': {
    titleEn: 'Functions, Parameters & Arrow Syntax',
    titleAr: 'الدوال والمعاملات والدوال السهمية',
    imageUrl: IMG_JS_REACT,
    captionEn: 'Arrow functions package repeatable computations into clean inputs -> return outputs.',
    captionAr: 'تغلّف الدوال السهمية العمليات المتكررة في مدخلات واضحة ومخرجات return.',
    overview: {
      en: 'Functions avoid duplicating logic across your codebase by accepting arguments, running calculations, and returning crisp values.',
      ar: 'تمنع الدوال تكرار الكود بتجميع العمليات في وحدة تستقبل مدخلات وتعيد نتيجة محددة.',
    },
    howItWorks: {
      en: 'Arrow syntax `const add = (a, b) => a + b` offers concise callbacks for array helpers and event listeners while returning values cleanly.',
      ar: 'تمنح الصياغة السهمية `=>` كتابة مختصرة ونظيفة خاصة مع مستمعي الأحداث ودوال المصفوفات.',
    },
    keyPoints: {
      en: [
        'Functions without `return` evaluate to `undefined`.',
        'Provide sensible default parameters like `(rate = 0.15)` when helpful.',
        'Keep each function focused on one clear responsibility.',
      ],
      ar: [
        'تُرجع الدالة `undefined` تلقائياً عند نسيان `return`.',
        'استخدم القيم الافتراضية للمعاملات لتبسيط الاستدعاء.',
        'اجعل كل دالة تؤدي مهمة واضحة ومحددة.',
      ],
    },
    commonMistake: {
      en: 'Writing curly braces in an arrow function `(x) => { x * 2 }` without the `return` keyword.',
      ar: 'فتح أقواس `{}` في الدالة السهمية دون كتابة كلمة `return` مما يرجع `undefined`.',
    },
  },
  'js-02-01': {
    titleEn: 'Arrays, .map() & .filter()',
    titleAr: 'المصفوفات ودوال map و filter',
    imageUrl: IMG_JS_REACT,
    captionEn: 'Immutable pipelines filter matching items and transform each element into fresh arrays.',
    captionAr: 'تُنشئ map و filter مصفوفات جديدة دون تعديل البيانات الأصلية.',
    overview: {
      en: 'Lists of lessons, users, and tasks drive nearly every web app. `.filter()` and `.map()` express transformations clearly without manual index counters.',
      ar: 'تعتمد كل تطبيقات الويب على القوائم. دوال `.filter()` و `.map()` تعالج القوائم بوضوح تام دون حلقات `for` معقدة.',
    },
    howItWorks: {
      en: '`.filter(fn)` returns a new array containing only items where the predicate returns true. `.map(fn)` converts every item 1-for-1 into a new transformed array.',
      ar: 'تنتقي `filter` العناصر التي تحقق الشرط، بينما تحوّل `map` كل عنصر إلى شكل جديد بنفس الترتيب.',
    },
    keyPoints: {
      en: [
        'Never mutate original state arrays inside React or shared helpers.',
        'Always `return` the transformed value from `.map()` callbacks.',
        'Chain `.filter().map()` cleanly for readable data pipelines.',
      ],
      ar: [
        'لا تعدّل المصفوفة الأصلية مباشرة؛ اعتمد على المخرجات الجديدة.',
        'تأكد من إرجاع القيمة في كل خطوة داخل `.map()`.',
        'ادمج `.filter().map()` لقراءة نظيفة لتدفق البيانات.',
      ],
    },
    commonMistake: {
      en: 'Forgetting `return` inside multi-line `.map(item => { ... })` blocks, resulting in `[undefined, undefined]`.',
      ar: 'نسيان `return` داخل دالة `.map()` متعددة الأسطر فتمتلئ المصفوفة بـ `undefined`.',
    },
  },
  'js-02-02': {
    titleEn: 'Objects, Destructuring & Spread (...)',
    titleAr: 'الكائنات والاستخلاص ومعامل النسخ',
    imageUrl: IMG_JS_REACT,
    captionEn: 'Destructuring reads properties cleanly while {...obj, key} clones without mutating.',
    captionAr: 'يستخرج التفكيك الخصائص باختصار بينما ينسخ {...obj} الكائن دون المساس بالأصل.',
    overview: {
      en: 'Structured records live in JavaScript objects. Destructuring extracts needed keys in one line and spread (`...`) enables safe immutable updates.',
      ar: 'تُحفظ السجلات في كائنات؛ ويتيح التفكيك قراءتها بسهولة بينما يتيح الانتشار `...` تحديثها بأمان.',
    },
    howItWorks: {
      en: '`const { name, role } = user` unpacks matching keys into local variables. `{ ...user, role: "admin" }` copies all existing keys into a new object with one override.',
      ar: 'يفكّ `{ name, role } = user` الخصائص لمتغيرات مباشرة، بينما يبني `{ ...user, role: "admin" }` نسخة محدثة.',
    },
    keyPoints: {
      en: [
        'Destructure function parameters (`({ name, id })`) for self-documenting signatures.',
        'Remember object spread creates a shallow copy of top-level keys.',
        'Matches React props & state update patterns directly.',
      ],
      ar: [
        'فكّك معاملات الدوال لتوضيح الخصائص المتوقعة.',
        'تذكّر أن `{...obj}` يصنع نسخة سطحية للمفاتيح المباشرة.',
        'هذه الصياغة أساسية جداً لكتابة React و TypeScript.',
      ],
    },
    commonMistake: {
      en: 'Mutating a shared object directly (`user.name = "x"`) when immutable state comparison expects a fresh object reference.',
      ar: 'تعديل خصائص الكائن الأصلي مباشرة عندما يتوقع النظام نسخة جديدة للمقارنة.',
    },
  },
  'js-02-03': {
    titleEn: 'Loops, .find() & .reduce() Totals',
    titleAr: 'الحلقات و find و حساب المجموع بـ reduce',
    imageUrl: IMG_JS_REACT,
    captionEn: '.reduce((acc, item) => ..., 0) folds entire arrays into totals or grouped maps cleanly.',
    captionAr: 'تختزل `.reduce()` المصفوفة كاملة في مجموع أو ملخص رقمي واحد.',
    overview: {
      en: 'Beyond transforming items, apps need to locate single matches (`.find()`), loop sequentially (`for...of`), and summarize totals (`.reduce()`).',
      ar: 'تحتاج التطبيقات للبحث عن عنصر واحد بـ `.find()` وحساب المجاميع والإجماليات بـ `.reduce()`.',
    },
    howItWorks: {
      en: '`.reduce(fn, initial)` threads an accumulator (`acc`) through every element, returning the final accumulated total once iteration finishes.',
      ar: 'يمرر `reduce` متغير المراكم `acc` عبر كل عنصر ليُرجع النتيجة النهائية المجمعة.',
    },
    keyPoints: {
      en: [
        'Always supply an initial value (`0`, `[]`, or `{}`) to `.reduce()`.',
        'Prefer `.find()` over `.filter()[0]` when looking up one unique record.',
        'Always `return acc` at the end of every `.reduce()` callback.',
      ],
      ar: [
        'مرّر دائماً قيمة ابتدائية مثل `0` كمعامل ثانٍ لـ `.reduce()`.',
        'استخدم `.find()` بدلاً من `.filter()[0]` للبحث عن سجل وحيد.',
        'لا تنسَ إرجاع المراكم في كل دورة.',
      ],
    },
    commonMistake: {
      en: 'Omitting the initial `0` argument in `.reduce()` on an empty cart array, throwing a TypeError.',
      ar: 'نسيان القيمة الابتدائية `0` مع مصفوفة فارغة مما يسبب خطأ وقت التشغيل.',
    },
  },
  'js-02-04': {
    titleEn: 'JSON Serialization & localStorage',
    titleAr: 'تنسيق JSON والتخزين المحلي',
    imageUrl: IMG_JS_REACT,
    captionEn: 'JSON.stringify encodes objects for storage or APIs; JSON.parse restores live values.',
    captionAr: 'تحوّل JSON.stringify الكائن لنص قابل للحفظ أو الإرسال وتعيده JSON.parse.',
    overview: {
      en: 'Networks and `localStorage` only transport text strings. JSON bridges live JavaScript structures with portable cross-platform text safely.',
      ar: 'الشبكات و `localStorage` تتعامل مع النصوص فقط؛ ولذا يربط تنسيق JSON بين كائنات الكود والتخزين أو الخوادم.',
    },
    howItWorks: {
      en: '`JSON.stringify(obj)` converts objects/arrays to valid JSON text (stripping functions/undefined). `JSON.parse(str)` reverses it cleanly—wrap untrusted reads in `try/catch`.',
      ar: 'تُحوّل `JSON.stringify` الكائن لنص، وتفكّ `JSON.parse` النص إلى كائن داخل `try/catch` لحماية التطبيق من البيانات التالفة.',
    },
    keyPoints: {
      en: [
        'Always wrap `JSON.parse()` on external/localStorage data in `try/catch`.',
        'JSON requires double quotes on property keys and strings.',
        'Pass `JSON.stringify(obj, null, 2)` when pretty-printing logs.',
      ],
      ar: [
        'احمِ `JSON.parse()` دائماً بكتلة `try/catch`.',
        'يشترط تنسيق JSON علامات تنصيص مزدوجة `" "` للمفاتيح والنصوص.',
        'استخدم `(obj, null, 2)` لتنسيق الطباعة بشكل مقروء.',
      ],
    },
    commonMistake: {
      en: 'Storing `[object Object]` into `localStorage` by forgetting `JSON.stringify()` first.',
      ar: 'حفظ الكائن مباشرة في `localStorage` دون `JSON.stringify` فتتحول قيمته إلى `"[object Object]"`.',
    },
  },
  'js-03-01': {
    titleEn: 'Selecting Elements & Attributes in DOM',
    titleAr: 'اختيار العناصر وتحديث السمات في DOM',
    imageUrl: IMG_JS_REACT,
    captionEn: 'querySelector locates DOM nodes via CSS selectors while textContent safely updates text.',
    captionAr: 'يجد querySelector العناصر بمحددات CSS ويحدّث textContent النص بأمان.',
    overview: {
      en: 'The DOM is the live object tree browsers construct from HTML. JavaScript queries nodes in that tree to inspect attributes and update rendered content.',
      ar: 'شجرة DOM هي التمثيل الحي لصفحة HTML، ومن خلالها تستخرج JavaScript العناصر لتحديث نصوصها وسماتها.',
    },
    howItWorks: {
      en: '`document.querySelector("#id")` accepts any valid CSS selector. `setAttribute()` updates HTML/ARIA flags while `textContent` updates text safely without HTML injection.',
      ar: 'تقبل `querySelector` أي محدد CSS، بينما تحدّث `setAttribute` السمات ويغير `textContent` النص دون تفسير وسوم ضارة.',
    },
    keyPoints: {
      en: [
        'Use `textContent` instead of `innerHTML` for untrusted user text.',
        'Check for `null` if an element may not exist yet.',
        'Toggle `aria-*` and `data-*` attributes cleanly with `setAttribute()`.',
      ],
      ar: [
        'اعتمد على `textContent` بدلاً من `innerHTML` لحماية الصفحة من XSS.',
        'تحقق من وجود العنصر قبل تعديله لتجنب أخطاء null.',
        'حدّث سمات الوصول `aria-*` عبر `setAttribute()`.',
      ],
    },
    commonMistake: {
      en: 'Passing an ID name without `#` inside `document.querySelector("badge")` when `getElementById` was intended.',
      ar: 'نسيان علامة `#` أو `.` داخل `querySelector` فتعجز الدالة عن إيجاد العنصر.',
    },
  },
  'js-03-02': {
    titleEn: 'Creating DOM Nodes & classList Toggles',
    titleAr: 'إنشاء عناصر DOM وتبديل الفئات',
    imageUrl: IMG_JS_REACT,
    captionEn: 'classList.toggle hands visual states back to CSS while createElement builds dynamic lists.',
    captionAr: 'تفوض classList.toggle المظهر لـ CSS بينما تبني createElement العناصر ديناميكياً.',
    overview: {
      en: 'Clean frontend engineering separates visual styles in CSS from behavior in JavaScript. Toggling CSS classes via `classList` keeps state changes effortless.',
      ar: 'الهندسة النظيفة تفصل التصميم في CSS عن المنطق في JS عبر تبديل الفئات باستخدام `classList`.',
    },
    howItWorks: {
      en: '`el.classList.toggle("open")` adds or removes a CSS class cleanly in one line. `document.createElement("li")` builds secure DOM elements before appending them.',
      ar: 'تضيف `classList.toggle` الفئة أو تزيلها بسطر واحد، وتنشئ `createElement` عناصر آمنة لإضافتها عبر `append()`.',
    },
    keyPoints: {
      en: [
        'Prefer `classList.add/remove/toggle` over manual `el.style.*` edits.',
        'Build dynamic list nodes safely with `createElement` + `textContent`.',
        'Keep transition animations inside CSS classes.',
      ],
      ar: [
        'فضّل `classList` على تعديل الألوان والحدود مباشرة من JS.',
        'أنشئ العناصر الجديدة بأمان عبر `createElement` و `textContent`.',
        'دع الانتقالات الحركية تعمل تلقائياً من ملف CSS.',
      ],
    },
    commonMistake: {
      en: 'Overwriting `el.className = "open"` directly and accidentally erasing existing component classes.',
      ar: 'الكتابة فوق `className` مباشرة مما يمسح الفئات الأخرى الموجودة مسبقاً.',
    },
  },
  'js-03-03': {
    titleEn: 'Form Events & preventDefault()',
    titleAr: 'أحداث النماذج ومنع التحديث التلقائي',
    imageUrl: IMG_JS_REACT,
    captionEn: 'event.preventDefault() captures form submissions smoothly in single-page apps.',
    captionAr: 'توقف `event.preventDefault()` إعادة التحميل الافتراضية لمعالجة النموذج بسلاسة.',
    overview: {
      en: 'Standard HTML forms reload the entire browser page on submit. In interactive apps, JavaScript intercepts the `submit` event to validate and update inline.',
      ar: 'تعيد النماذج الافتراضية تحميل الصفحة عند الإرسال، لذا تلتقط JS حدث `submit` للتحقق الفوري دون إعادة تحميل.',
    },
    howItWorks: {
      en: 'Attaching `form.addEventListener("submit", (e) => { e.preventDefault(); ... })` intercepts clicks AND Enter key presses, then reads trimmed `.value` inputs cleanly.',
      ar: 'يعمل مستمع `submit` عند النقر أو ضغط Enter، وبمجرد استدعاء `e.preventDefault()` تبقى الصفحة ثابتة لقراءة القيم.',
    },
    keyPoints: {
      en: [
        'Listen to `submit` on the `<form>` rather than only `click` on the button.',
        'Always call `e.preventDefault()` as the first line in SPA form handlers.',
        'Use `.value.trim()` so whitespace-only submissions are caught.',
      ],
      ar: [
        'استمع لحدث `submit` على النموذج نفسه لا لحدث `click` على الزر فقط.',
        'استدعِ `e.preventDefault()` أولاً لتعطيل التحديث التلقائي.',
        'استخدم `.value.trim()` لإزالة المسافات الزائدة.',
      ],
    },
    commonMistake: {
      en: 'Attaching `click` only on the submit button, which misses users pressing the Enter key inside inputs.',
      ar: 'الاعتماد على نقرة الزر فقط مما يفوّت الإرسال عند ضغط مفتاح Enter داخل الحقل.',
    },
  },
  'js-04-01': {
    titleEn: 'Asynchronous JS & Promises',
    titleAr: 'البرمجة غير المتزامنة والوعود Promises',
    imageUrl: IMG_JS_REACT,
    captionEn: 'Promises model pending async operations settling cleanly into .then() or .catch().',
    captionAr: 'تمثّل الوعود العمليات غير المتزامنة التي تنتهي بالنجاح في .then() أو الفشل في .catch().',
    overview: {
      en: 'Browsers run JavaScript on a single main thread. Promises allow network calls and timers to run in the background without freezing scrolling or clicks.',
      ar: 'يعمل المتصفح بخيط تنفيذ رئيسي واحد؛ لذا تتيح الوعود تنفيذ الطلبات والمؤقتات دون تجميد استجابة الصفحة.',
    },
    howItWorks: {
      en: 'A `new Promise((resolve, reject) => ...)` transitions once from pending to fulfilled (`.then()`) or rejected (`.catch()`).',
      ar: 'ينتقل الوعد من حالة الانتظار إلى التنفيذ عبر `resolve` فيستقبله `.then()`، أو الفشل عبر `reject` فيلتقطه `.catch()`.',
    },
    keyPoints: {
      en: [
        'Always attach `.catch()` on Promise chains so errors never fail silently.',
        'Return the next Promise inside `.then()` to keep chains flat.',
        'Async/await is clean syntactic sugar built directly atop Promises.',
      ],
      ar: [
        'أرفق دائماً `.catch()` لتفادي ضياع الأخطاء غير المعالجة.',
        'أعد الوعد داخل `.then()` للحفاظ على تسلسل مسطح واضح.',
        'صياغة async/await مبنية بالكامل فوق نظام Promises.',
      ],
    },
    commonMistake: {
      en: 'Nesting Promises inside `.then()` callbacks instead of returning and chaining cleanly.',
      ar: 'تداخل وعود جديدة داخل `.then()` دون إرجاعها مما يعيد مشكلة تداخل الأكواد.',
    },
  },
  'js-04-02': {
    titleEn: 'Async / Await & try/catch Error Handling',
    titleAr: 'الدوال غير المتزامنة async/await ومعالجة الأخطاء',
    imageUrl: IMG_JS_REACT,
    captionEn: 'async/await reads sequentially top-to-bottom while try/catch guards rejections.',
    captionAr: 'تُقرأ async/await بتسلسل واضح من الأعلى للأسفل مع حماية try/catch للأخطاء.',
    overview: {
      en: '`async` and `await` turn asynchronous Promise steps into clean, top-to-bottom statements that pair naturally with standard `try/catch` blocks.',
      ar: 'تحول `async` و `await` الخطوات غير المتزامنة إلى أسطر واضحة ومرتبة تتكامل طبيعياً مع `try/catch`.',
    },
    howItWorks: {
      en: '`await` pauses only its surrounding `async` function until the awaited Promise resolves; if it rejects, control jumps straight to `catch (err)`.',
      ar: 'توقف `await` الدالة الحالية فقط لحين اكتمال الوعد، وإذا رُفض الوعد ينتقل التنفيذ فوراً إلى كتلة `catch`.',
    },
    keyPoints: {
      en: [
        'An `async` function always wraps its return value in a Promise.',
        'Use `Promise.all([...])` when independent awaits can run in parallel.',
        'Wrap `await` steps in `try/catch` (and `finally` for loading indicators).',
      ],
      ar: [
        'تُعيد أي دالة `async` وعداً Promise تلقائياً.',
        'استخدم `Promise.all` لتشغيل طلبات مستقلة بالتوازي.',
        'غلّف خطوات `await` داخل `try/catch` لحماية الواجهة.',
      ],
    },
    commonMistake: {
      en: 'Forgetting `await` before an async helper call, leaving a `[object Promise]` instead of resolved data.',
      ar: 'نسيان كتابة `await` قبل الدالة فيحصل الكود على كائن الوعد نفسه بدلاً من النتيجة.',
    },
  },
  'js-04-03': {
    titleEn: 'HTTP fetch() API & Checking res.ok',
    titleAr: 'طلبات الشبكة بـ fetch وفحص res.ok',
    imageUrl: IMG_JS_REACT,
    captionEn: 'fetch() -> check res.ok -> parse res.json() handles real HTTP API calls safely.',
    captionAr: 'طلب fetch ثم فحص res.ok ثم تحليل res.json() يضمن قراءة البيانات من الخادم بأمان.',
    overview: {
      en: '`fetch()` is the native browser API for loading JSON data from REST backends and submitting forms without reloading pages.',
      ar: 'تُعد `fetch()` الأداة القياسية بالمتصفح للاتصال بواجهات API وإرسال البيانات دون تحديث الصفحة.',
    },
    howItWorks: {
      en: 'Notice `fetch()` resolves even on HTTP 404 or 500! Checking `if (!res.ok) throw new Error(...)` before `await res.json()` prevents crashing on HTML error pages.',
      ar: 'تنجح `fetch()` حتى مع رموز الخطأ 404/500، لذا يجب فحص `if (!res.ok)` قبل استدعاء `res.json()`.',
    },
    keyPoints: {
      en: [
        'Always verify `res.ok` before parsing `await res.json()`.',
        'Set `Content-Type: application/json` when sending JSON POST bodies.',
        'Surface friendly error UI when requests fail.',
      ],
      ar: [
        'تحقق دائماً من `res.ok` قبل استدعاء `res.json()`.',
        'أرفق ترويسة `Content-Type: application/json` عند إرسال بيانات POST.',
        'اعرض رسالة خطأ واضحة للمستخدم عند تعطل الاتصال.',
      ],
    },
    commonMistake: {
      en: 'Calling `res.json()` twice or without `await`, or assuming 404 automatically throws into `catch`.',
      ar: 'نسيان فحص `res.ok` ظناً أن حالة 404 تدخل تلقائياً إلى `catch`.',
    },
  },
  'js-05-01': {
    titleEn: 'Lexical Scope, Closures & Modules',
    titleAr: 'النطاق والإغلاق البرمجي والوحدات',
    imageUrl: IMG_JS_REACT,
    captionEn: 'Closures bind inner callbacks to outer variables privately without polluting window scope.',
    captionAr: 'تحتفظ الدالة الداخلية بالوصول الخاص لنطاقها الخارجي دون تلويث النطاق العام.',
    overview: {
      en: 'Understanding lexical scope and closures explains how factory helpers, React hooks, and debounced callbacks preserve private state across time.',
      ar: 'فهم النطاق والإغلاق البرمجي يكشف كيف تحتفظ الدوال والـ Hooks بحالة خاصة ومستقلة عبر الزمن.',
    },
    howItWorks: {
      en: 'Every function carries a closure reference to variables declared in its surrounding parent scope, keeping private counters protected from external code.',
      ar: 'تحتفظ الدالة المرجَعة برابط سري إلى المتغيرات المحيطة بها فتمنع العبث بها من الخارج.',
    },
    keyPoints: {
      en: [
        'Closures eliminate global state collisions across independent widgets.',
        'ES modules isolate top-level variables per file automatically.',
        'Beware of stale values if a closure captures an outdated primitive snapshot.',
      ],
      ar: [
        'تمنع الـ Closures تصادم المتغيرات العامة بين مكونات الصفحة.',
        'تعزل وحدات ES Modules ملفات المشروع تلقائياً.',
        'انتبه لاحتمال احتفاظ الإغلاق بلقطة قيمة قديمة عند استخدام المؤقتات.',
      ],
    },
    commonMistake: {
      en: 'Accidental globals created by assigning to undeclared variables (`x = 5` without const/let).',
      ar: 'إنشاء متغير عام بالخطأ عبر التعيين بدون `const` أو `let`.',
    },
  },
  'js-05-02': {
    titleEn: 'Timers, Cleanup & Input Debouncing',
    titleAr: 'المؤقتات والتنظيف والـ Debounce للبحث',
    imageUrl: IMG_JS_REACT,
    captionEn: 'clearTimeout(id) before setTimeout(...) batches rapid keystrokes into one clean search.',
    captionAr: 'مسح المؤقت السابق قبل ضبط الجديد يدمج ضغطات البحث السريعة في طلب واحد فقط.',
    overview: {
      en: 'Firing heavy search filters or API calls on every keystroke slows apps down. Debouncing with `clearTimeout` + `setTimeout` waits cleanly for a pause.',
      ar: 'إرسال طلب مع كل ضغطة مفتاح يرهق الخادم؛ تقنية Debounce تنتظر توقف المستخدم لحظة قبل التنفيذ.',
    },
    howItWorks: {
      en: 'Each event cancels the pending timer (`clearTimeout(timerId)`) and schedules a fresh timer (`timerId = setTimeout(fn, 250)`). Only the final timer fires.',
      ar: 'يلغي كل حدث المؤقت السابق ويعيد جدولة مؤقت جديد فلا ينطلق التنفيذ إلا بعد هدوء الإدخال.',
    },
    keyPoints: {
      en: [
        'Store timer handles cleanly so `clearTimeout` / `clearInterval` can cancel them.',
        'Debounce live search inputs around 250–350ms.',
        'Always clear intervals when components or views unmount.',
      ],
      ar: [
        'احفظ معرف المؤقت دائماً لإمكانية إلغائه عبر `clearTimeout`.',
        'المدة المثالية لتأخير البحث هي 250 إلى 350 ملي ثانية.',
        'نظّف المؤقتات المتكررة عند إغلاق المكون.',
      ],
    },
    commonMistake: {
      en: 'Calling `setTimeout(fn(), 300)` with parentheses, which executes `fn` immediately at 0ms.',
      ar: 'إضافة أقواس التنفيذ `fn()` داخل `setTimeout` فينفذ فوراً بدلاً من الانتظار.',
    },
  },
  'js-05-03': {
    titleEn: 'Defensive Guards, ?. & Nullish ??',
    titleAr: 'الحماية من الأخطاء ومعاملات ?. و ??',
    imageUrl: IMG_JS_REACT,
    captionEn: 'Optional chaining (?.) avoids null crashes while nullish coalescing (??) preserves numeric 0.',
    captionAr: 'تمنع ?. انهيار قراءة null وتحفظ ?? القيمة الرقمية 0 بأمان.',
    overview: {
      en: 'Real-world API responses occasionally omit optional nested objects. Optional chaining `?.`, nullish `??`, and explicit `throw new Error` guards prevent white-screen crashes.',
      ar: 'أحياناً تغيب بعض الحقول عن البيانات؛ تحمي معاملات `?.` و `??` و `throw new Error` تطبيقك من الانهيار المفاجئ.',
    },
    howItWorks: {
      en: '`a?.b?.c` returns `undefined` instead of crashing if `a` or `b` is nullish. `val ?? fallback` only falls back on `null` or `undefined`, preserving `0` and `false`.',
      ar: 'تتوقف `?.` بأمان عند غياب الكائن وتعيد `undefined`، بينما لا تعوض `??` إلا `null` و `undefined` فتحافظ على الصفر.',
    },
    keyPoints: {
      en: [
        'Prefer `??` over `||` when `0`, `""`, or `false` are valid values.',
        'Throw descriptive `new Error("...")` early when invariants fail.',
        'Guard DOM queries (`if (!el) return`) cleanly.',
      ],
      ar: [
        'فضّل `??` على `||` عندما يكون الصفر `0` قيمة صالحة.',
        'ارمِ أخطاء واضحة مبكراً عند فشل الشروط الأساسية.',
        'تحقق من عدم وجود `null` قبل استخدام عناصر الصفحة.',
      ],
    },
    commonMistake: {
      en: 'Using `count || 10` when `count` is validly `0`, accidentally displaying `10` instead.',
      ar: 'استخدام `count || 10` عندما يكون العدّاد صفراً فتظهر القيمة `10` بالخطأ.',
    },
  },

  // ---------------- REACT & TYPESCRIPT (16 lessons) ----------------
  'react-01-01': {
    titleEn: 'JSX Syntax & Dynamic Expressions',
    titleAr: 'صياغة JSX والتعبيرات الديناميكية',
    imageUrl: IMG_JS_REACT,
    captionEn: 'JSX embeds JS values directly inside {} while using camelCase props like className.',
    captionAr: 'يدمج JSX متغيرات JavaScript داخل الأقواس {} مع خصائص camelCase مثل className.',
    overview: {
      en: 'React replaces fragile manual DOM strings with JSX—a crisp declarative syntax right inside TypeScript functions.',
      ar: 'تستبدل React تعديلات DOM اليدوية المتعبة بصياغة JSX الوصفية النظيفة داخل دوال TypeScript.',
    },
    howItWorks: {
      en: 'Curly braces `{...}` evaluate any JavaScript expression directly inside markup. HTML reserved attributes rename to camelCase (`className`, `htmlFor`, `onClick`).',
      ar: 'تحسب الأقواس المعقوفة `{...}` أي تعبير برمجي داخل الواجهة، وتتحول السمات لصيغة camelCase مثل `className`.',
    },
    keyPoints: {
      en: [
        'Always close every JSX tag (`<img />`, `<input />`, `<div></div>`).',
        'Use `className` instead of HTML `class`.',
        'Return a single root element or Fragment `<>...</>` from every component.',
      ],
      ar: [
        'أغلق كل وسم في JSX حتى الوسوم المفردة مثل `<input />`.',
        'استخدم `className` بدلاً من `class`.',
        'أعد عنصراً جذرياً واحداً أو Fragment من كل مكون.',
      ],
    },
    commonMistake: {
      en: 'Returning two sibling JSX tags side-by-side without wrapping them in a parent or `<>...</>`.',
      ar: 'إرجاع عنصرين متجاورين مباشرة من المكون دون تغليفهما بحاوية أو `<>...</>`.',
    },
  },
  'react-01-02': {
    titleEn: 'Functional Components & React Fragments',
    titleAr: 'المكونات الوظيفية ووسوم Fragment',
    imageUrl: IMG_JS_REACT,
    captionEn: 'Capitalized components compose cleanly inside <>...</> without adding extra wrapper divs.',
    captionAr: 'تتركب المكونات ذات الحرف الأول الكبير بسلاسة داخل <>...</> دون div زائد.',
    overview: {
      en: 'React encourages splitting interfaces into focused, reusable PascalCase functions that render clean DOM trees via Fragments.',
      ar: 'تشجع React على تقسيم الواجهات إلى مكونات وظيفية مستقلة تبدأ بحرف كبير مع تجميعها بـ Fragments.',
    },
    howItWorks: {
      en: 'JSX compiles `<Header />` as a component function call and `<div>` as a native DOM tag. `<>...</>` groups siblings in JSX while emitting zero wrapper nodes into the DOM.',
      ar: 'يميز JSX المكونات المخصصة ببدئها بحرف كبير، بينما يجمع `<>...</>` العناصر دون إضافة وسم إضافي في الصفحة.',
    },
    keyPoints: {
      en: [
        'Name every React component in PascalCase (`Card`, `NavBar`).',
        'Use `<>...</>` fragments inside Flexbox/Grid parents to avoid breaking layout structure.',
        'Reuse components rather than copy-pasting JSX blocks.',
      ],
      ar: [
        'سمِّ كل مكوناتك بحرف كبير في البداية مثل `Card`.',
        'استخدم `<>...</>` داخل Flexbox/Grid للحفاظ على صحة الأبناء المباشرين.',
        'أعد استخدام المكونات بدل نسخ الكود.',
      ],
    },
    commonMistake: {
      en: 'Naming a component `function badge()` in lowercase, which renders an unknown `<badge>` HTML tag instead.',
      ar: 'تسمية المكون بحرف صغير فيعتبره المتصفح وسماً عشوائياً لا دالة مكون.',
    },
  },
  'react-01-03': {
    titleEn: 'TypeScript Interfaces & Component Props',
    titleAr: 'واجهات TypeScript وتمرير الخصائص Props',
    imageUrl: IMG_JS_REACT,
    captionEn: 'TypeScript interfaces verify component prop contracts before code runs.',
    captionAr: 'تتحقق واجهات TypeScript من أنواع الخصائص قبل تشغيل التطبيق.',
    overview: {
      en: 'Props pass read-only inputs downward from parent to child components. Pairing props with a TypeScript `interface` prevents missing fields and typos instantly.',
      ar: 'تمرر props البيانات للقراءة فقط من الأب للابن؛ وتضمن واجهات TypeScript سلامة كل خاصية.',
    },
    howItWorks: {
      en: 'Declare `interface CardProps { title: string; count?: number }` and destructure `{ title, count = 0 }: CardProps` in the component parameter list.',
      ar: 'عرّف `interface` للخصائص وفكّكها مباشرة في معامل المكون مع قيم افتراضية للخصائص الاختيارية `?`.',
    },
    keyPoints: {
      en: [
        'Never mutate incoming props inside a child component.',
        'Mark optional props cleanly with `?` and supply defaults.',
        'Destructure props for crisp readable JSX.',
      ],
      ar: [
        'لا تعدّل قيم props داخل المكون الابن أبداً.',
        'ميّز الخصائص الاختيارية بـ `?` وحدد لها قيماً افتراضية.',
        'فكّك الخصائص عند المعاملات لوضوح القراءة.',
      ],
    },
    commonMistake: {
      en: 'Passing a raw number unquoted as `count="5"` instead of `count={5}`.',
      ar: 'تمرير الأرقام كنص `"5"` بدلاً من `{5}` داخل أقواس JSX.',
    },
  },
  'react-02-01': {
    titleEn: 'useState Hook & Event Handlers',
    titleAr: 'إدارة الحالة بـ useState وأحداث النقر',
    imageUrl: IMG_JS_REACT,
    captionEn: 'Calling setState triggers targeted React DOM re-renders cleanly.',
    captionAr: 'استدعاء دالة تحديث useState يعيد رسم المكون بالبيانات الجديدة تلقائياً.',
    overview: {
      en: 'When UI needs to remember user clicks, counters, or open panels, React provides the `useState` hook so state updates trigger clean DOM refreshes automatically.',
      ar: 'لحفظ النقرات والعدادات والحالات المتغيرة في الواجهة، يوفر React خطاف `useState` لتحديث العرض تلقائياً.',
    },
    howItWorks: {
      en: '`const [val, setVal] = useState(init)` returns the current snapshot and a setter. Passing an updater `setVal(v => v + 1)` ensures multiple rapid updates never drop increments.',
      ar: 'تعيد `useState` القيمة الحالية ودالة التحديث، وباستخدام دالة التحديث السهمية `v => v + 1` نضمن حساب أحدث قيمة دائماً.',
    },
    keyPoints: {
      en: [
        'Never call `setState` directly inside the main render body without an event/effect.',
        'Pass a callback function to `onClick={() => ...}`, never invoke it on render.',
        'Use functional updaters `prev => ...` when next state depends on prior state.',
      ],
      ar: [
        'لا تستدعِ `setState` مباشرة أثناء الرسم دون حدث أو useEffect.',
        'مرّر دالة لـ `onClick` ولا تنادها بالأقواس فورياً.',
        'استخدم `prev => ...` عند الاعتماد على القيمة السابقة.',
      ],
    },
    commonMistake: {
      en: 'Writing `onClick={setCount(count + 1)}` instead of `onClick={() => setCount(c => c + 1)}`, triggering an infinite re-render loop.',
      ar: 'كتابة `onClick={setCount(...)}` بدون دالة سهمية مما يدخل التطبيق في حلقة لا نهائية.',
    },
  },
  'react-02-02': {
    titleEn: 'Controlled Inputs & Live Form State',
    titleAr: 'الحقول المتحكَّم بها وإدارة النماذج',
    imageUrl: IMG_JS_REACT,
    captionEn: 'React state drives input value while onChange pushes every keystroke back cleanly.',
    captionAr: 'تقود حالة React قيمة الحقل وتحدثها فوريّاً مع كل ضغطة via onChange.',
    overview: {
      en: 'Controlled form inputs synchronize React state with every character typed, enabling live search filters, character counters, and instant field resets.',
      ar: 'تربط الحقول المتحكَّم بها قيمة الحقل بحالة React مما يتيح البحث الفوري والتحقق ومسح الحقل برمجياً.',
    },
    howItWorks: {
      en: 'Set `value={text}` and `onChange={(e) => setText(e.target.value)}` on `<input>`. React remains the single source of truth.',
      ar: 'اربط `value={text}` و `onChange` معاً لتبقى حالة React هي المصدر الوحيد لقيمة الحقل.',
    },
    keyPoints: {
      en: [
        'Use `htmlFor` on `<label>` matching the input `id` for accessibility.',
        'Reset controlled inputs simply via `setText("")` after submit.',
        'Combine with `<form onSubmit={(e) => { e.preventDefault(); ... }}>`.',
      ],
      ar: [
        'استخدم `htmlFor` على التسمية `<label>` لربطها بالحقل.',
        'صفّر الحقل ببساطة باستدعاء `setText("")` بعد الإرسال.',
        'لا تنسَ `e.preventDefault()` داخل `onSubmit`.',
      ],
    },
    commonMistake: {
      en: 'Setting `value={state}` without an `onChange` handler, locking the input field as read-only.',
      ar: 'تحديد `value` دون `onChange` مما يجمد الحقل ويمنع الكتابة فيه.',
    },
  },
  'react-02-03': {
    titleEn: 'Conditional Rendering (? : & &&)',
    titleAr: 'العرض الشرطي في React',
    imageUrl: IMG_JS_REACT,
    captionEn: 'Ternary branches and explicit Boolean && guards keep loading and error views crisp.',
    captionAr: 'تعرض التفرعات الثلاثية ? : والشروط المنطقية الصريحة && حالات الواجهة بوضوح.',
    overview: {
      en: 'Real UIs show loaders while waiting, empty banners when data is missing, and detail cards when toggled open.',
      ar: 'تبدّل الواجهات الحقيقية بين شاشة التحميل وحالة الفراغ والتفاصيل بناءً على شروط الحالة.',
    },
    howItWorks: {
      en: 'Use `cond ? <A /> : <B />` for two-branch swaps and `Boolean(items.length) && <List />` when either showing or hiding an element cleanly.',
      ar: 'استخدم `? :` للاختيار بين مكونين، و `items.length > 0 &&` لإظهار عنصر أو إخفائه.',
    },
    keyPoints: {
      en: [
        'Convert numbers strictly (`count > 0 && <Tag />`) so `0` never prints on screen.',
        'Use early `return <ErrorView />` checks at the top of components for clean nesting.',
        'Bind conditional CSS classes cleanly alongside conditional content.',
      ],
      ar: [
        'حوّل الأرقام لشرط واضح (`count > 0`) حتى لا يظهر الرقم 0 في الشاشة.',
        'استخدم الإرجاع المبكر لتقليل تداخل الشروط.',
        'ادمج العرض الشرطي مع تبديل الفئات التفاعلية.',
      ],
    },
    commonMistake: {
      en: 'Writing `{items.length && <List />}` when `items` is empty, rendering a stray digit `0`.',
      ar: 'كتابة `{items.length && ...}` عندما تكون القائمة فارغة فيطبع `0`.',
    },
  },
  'react-02-04': {
    titleEn: 'Rendering Lists with .map() & Stable Keys',
    titleAr: 'عرض القوائم بـ map والمفاتيح الثابتة key',
    imageUrl: IMG_JS_REACT,
    captionEn: 'Stable ID keys help React track list additions, edits, and deletions deterministically.',
    captionAr: 'تساعد مفاتيح `key={item.id}` مكتبة React على تتبع عناصر القائمة بدقة عند التعديل والحذف.',
    overview: {
      en: 'Data collections render dynamically in JSX using JavaScript `.map()` paired with unique `key` props on every returned element.',
      ar: 'تُعرض المصفوفات في JSX باستخدام `.map()` مع إرفاق مفتاح `key` فريد لكل عنصر ناتج.',
    },
    howItWorks: {
      en: 'Place `key={item.id}` on the outermost JSX tag returned inside `.map()`. Avoid array indexes on lists that filter, sort, or insert at the top.',
      ar: 'ضع `key={item.id}` على العنصر الخارجي مباشرة داخل `.map()` وتجنب الفهرس `index` في القوائم القابلة للتعديل.',
    },
    keyPoints: {
      en: [
        'Use stable database/record IDs as keys (`key={row.id}`).',
        'Keys must be unique among siblings in the same list.',
        'Remember `key` lives on the outermost element returned by `.map()`.',
      ],
      ar: [
        'استخدم المعرف الفريد للسجل كمفتاح `key`.',
        'يكفي أن يكون المفتاح فريداً بين العناصر الشقيقة في نفس القائمة.',
        'يجب وضع `key` على العنصر الجذري الخارجي داخل `.map()`.',
      ],
    },
    commonMistake: {
      en: 'Putting `key` inside a child component instead of the element returned directly from `.map()`.',
      ar: 'وضع `key` داخل العنصر الداخلي بدلاً من العنصر المباشر المرجَع من `.map()`.',
    },
  },
  'react-03-01': {
    titleEn: 'Lifting State Up & Callback Props',
    titleAr: 'رفع الحالة المشتركة وتمرير دوال الـ Callback',
    imageUrl: IMG_JS_REACT,
    captionEn: 'Shared state sits in the nearest common parent while children notify via callback props.',
    captionAr: 'تُسكن الحالة المشتركة في الأب وتُبلغ المكونات الأبناء بالتغييرات عبر دوال callback.',
    overview: {
      en: 'When a sidebar filter and a results grid need the same selection value, duplicating `useState` breaks sync. Lifting state into their parent restores one source of truth.',
      ar: 'عندما يحتاج مكونان متجاوران لنفس الحالة، رفع `useState` إلى الأب المشترك يضمن تزامنهما دائماً.',
    },
    howItWorks: {
      en: 'Parent holds `[choice, setChoice]`, passes `choice` as data to `<Preview />`, and passes `onSelect={setChoice}` callback down to `<Controls />`.',
      ar: 'يحتفظ الأب بالحالة ويمرر القيمة للعرض ودالة التحديث كـ callback للمتحكمات.',
    },
    keyPoints: {
      en: [
        'Follow "data flows down, events flow up".',
        'Prefix callback props clearly with `on*` (e.g. `onSelect`, `onDelete`).',
        'Keep state as close as possible to the components that need it.',
      ],
      ar: [
        'اتبع قاعدة: البيانات تتدفق للأسفل والأحداث تصعد للأعلى.',
        'سمِّ دوال الـ callback ببادئة `on*` مثل `onSelect`.',
        'لا ترفع الحالة أعلى مما يلزم فعلاً.',
      ],
    },
    commonMistake: {
      en: 'Copying a prop into local child `useState(props.value)` so parent updates stop reflecting in the child.',
      ar: 'نسخ الخاصية إلى `useState` منفصل في الابن فينفصل عن تحديثات الأب.',
    },
  },
  'react-03-02': {
    titleEn: 'useEffect Lifecycle & Cleanup Functions',
    titleAr: 'التأثيرات الجانبية useEffect ودالة التنظيف',
    imageUrl: IMG_JS_REACT,
    captionEn: 'Dependency arrays control when effects re-run while cleanup callbacks prevent leaks.',
    captionAr: 'تتحكم مصفوفة الاعتماديات في توقيت التشغيل وتمنع دالة التنظيف تسرب الذاكرة.',
    overview: {
      en: 'While rendering should remain pure, apps also start timers, listen to window events, and sync external APIs—the exact job of `useEffect`.',
      ar: 'بينما يبقى رسم المكون نقياً، يدير `useEffect` المهام الجانبية كالمؤقتات والاشتراكات والربط الخارجي.',
    },
    howItWorks: {
      en: 'Pass `[]` to run once on mount, `[id]` to re-sync whenever `id` changes, and `return () => clearInterval(t)` to tear down active resources cleanly.',
      ar: 'مرّر `[]` للتنفيذ عند التركيب الأول، أو `[id]` لإعادة المزامنة عند تغيّرها، وأرجع دالة تنظيف لإغلاق المؤقت.',
    },
    keyPoints: {
      en: [
        'Include every reactive variable read inside the effect in its dependency array.',
        'Always return a cleanup callback for timers, listeners, or WebGL frames.',
        'Do not use `useEffect` for values you can compute directly during render.',
      ],
      ar: [
        'أدرج كل المتغيرات المستخدمة داخل المصفوفة الثانية.',
        'أرجع دالة تنظيف دائماً مع المؤقتات والمستمعات.',
        'لا تستخدم `useEffect` لحساب قيم يمكن اشتقاقها مباشرة بالرسم.',
      ],
    },
    commonMistake: {
      en: 'Calling `setState` inside an effect without a dependency array, creating an infinite fetch/render storm.',
      ar: 'تحديث الحالة داخل `useEffect` دون مصفوفة اعتماديات مما يشعل حلقة تحديث لا نهائية.',
    },
  },
  'react-03-03': {
    titleEn: 'useRef & Imperative DOM Focus',
    titleAr: 'المراجع useRef والتركيز المباشر على DOM',
    imageUrl: IMG_JS_REACT,
    captionEn: 'useRef connects imperatively to DOM elements like input.focus() without triggering re-renders.',
    captionAr: 'يربط useRef الكود مباشرة بعنصر DOM كالتركيز `focus()` دون إعادة رسم المكون.',
    overview: {
      en: 'Occasionally you need direct access to a real DOM node—focusing a search box, measuring scroll position, or holding a canvas reference.',
      ar: 'أحياناً نحتاج الوصول لعنصر DOM الحقيقي لتوجيه التركيز أو التحكم بلوحة Canvas، وهذا دور `useRef`.',
    },
    howItWorks: {
      en: '`const ref = useRef<HTMLInputElement | null>(null)` keeps `.current` persistent across renders; attaching `ref={ref}` lets handlers call `ref.current?.focus()`.',
      ar: 'يحفظ `useRef` الكائن `{ current }` ثابتاً عبر الدورات وبربطه بسمة `ref` نصل للعنصر الفعلي مباشرة.',
    },
    keyPoints: {
      en: [
        'Use optional chaining `ref.current?.focus()` because `.current` starts as `null`.',
        'Never use `useRef` to store state that UI needs to re-render when changed.',
        'Ideal for keyboard shortcuts, modal focus management, and timers.',
      ],
      ar: [
        'استخدم `?.` عند قراءة `ref.current` لأنها تبدأ بقيمة `null`.',
        'لا تستخدم `useRef` لبيانات تتطلب تحديث العرض على الشاشة.',
        'ممتاز لتوجيه التركيز عند فتح البحث أو النوافذ.',
      ],
    },
    commonMistake: {
      en: 'Reading `ref.current` inside the render body before React mounts the DOM node.',
      ar: 'قراءة `ref.current` مباشرة أثناء الرسم الأولي قبل تركيب العنصر في الصفحة.',
    },
  },
  'react-04-01': {
    titleEn: 'TypeScript Unions & Strict Variants',
    titleAr: 'الأنواع المجمّعة Unions في TypeScript و TSX',
    imageUrl: IMG_JS_REACT,
    captionEn: 'Literal union types catch invalid variant strings immediately at compile time.',
    captionAr: 'تكشف أنواع Union أي خطأ إملائي في أسماء الحالات قبل تشغيل التطبيق.',
    overview: {
      en: 'Accepting loose `string` props invites typos (`variant="primray"`). TypeScript union types lock component props cleanly to exact allowed variants.',
      ar: 'قبول النصوص المفتوحة يسبب أخطاء إملائية خفية، بينما تقيد أنواع Union الخصائص بالخيارات الصحيحة فقط.',
    },
    howItWorks: {
      en: 'Declare `type BtnVariant = "primary" | "ghost"` or `type Status = "idle" | "loading" | "error"` so TypeScript autocompletes valid options everywhere.',
      ar: 'عرّف `type Variant = "primary" | "ghost"` ليمنحك المحرر إكمالاً تلقائياً ومنعاً فورياً للقيم الخطأ.',
    },
    keyPoints: {
      en: [
        'Model finite UI variants with string literal unions instead of bare `string`.',
        'Pair discriminated unions with TypeScript `switch` narrowing.',
        'Eliminates runtime CSS class mismatches.',
      ],
      ar: [
        'استخدم Union للنصوص المحددة بدلاً من `string` المفتوح.',
        'استفد من تضييق الأنواع التلقائي في TypeScript.',
        'يمنع كتابة أسماء فئات CSS خاطئة.',
      ],
    },
    commonMistake: {
      en: 'Using `any` or untyped `string` everywhere and losing TypeScript refactor safety.',
      ar: 'استخدام `any` وإلغاء فائدة TypeScript في اكتشاف الأخطاء مبكراً.',
    },
  },
  'react-04-02': {
    titleEn: 'Custom Hooks & Reusable Logic',
    titleAr: 'بناء Hooks مخصصة وإعادة استخدام المنطق',
    imageUrl: IMG_JS_REACT,
    captionEn: 'Custom use* hooks extract repeatable state/effect behavior out of UI components cleanly.',
    captionAr: 'تستخلص Custom Hooks منطق الحالة المتكرر في دوال تبدأ بـ use لتقليل تكرار الكود.',
    overview: {
      en: 'Instead of copying toggle state or debounced fetch logic across ten components, extract that stateful recipe into a reusable custom hook starting with `use`.',
      ar: 'بدلاً من نسخ نفس منطق الحالة أو المؤقتات بين المكونات، استخلصه في دالة Hook مخصصة تبدأ بـ `use`.',
    },
    howItWorks: {
      en: 'Custom hooks are ordinary TypeScript functions named `use*` that call built-in hooks (`useState`, `useEffect`) and return clean values/helpers to components.',
      ar: 'الـ Custom Hook دالة تبدأ بـ `use` تستدعي Hooks داخلية وتعيد الحالة ودوال التحكم للمكون المستدعي.',
    },
    keyPoints: {
      en: [
        'Always prefix custom hook names with `use` (e.g. `useToggle`, `useDebounce`).',
        'Each component calling a custom hook gets its own isolated independent state.',
        'Call hooks strictly at the top level—never inside conditionals or loops.',
      ],
      ar: [
        'يجب أن يبدأ الاسم دائماً بـ `use`.',
        'كل مكون يستدعي الـ Hook يحصل على حالة مستقلة خاصة به.',
        'استدعِ الـ Hooks في المستوى الأعلى للدالة فقط لا داخل الشروط.',
      ],
    },
    commonMistake: {
      en: 'Calling a hook conditionally inside an `if` statement, violating React hook call-order guarantees.',
      ar: 'استدعاء `useState` أو Custom Hook داخل جملة شرطية `if` مما يفسد تتبع React.',
    },
  },
  'react-04-03': {
    titleEn: 'Component Composition & children Slots',
    titleAr: 'تركيب المكونات وتمرير الأبناء children',
    imageUrl: IMG_JS_REACT,
    captionEn: 'Passing inner JSX via children keeps container shells reusable and avoids prop bloat.',
    captionAr: 'تمرير المحتوى عبر `children` يجعل الحاويات مرنة للغاية دون تضخم في الخصائص.',
    overview: {
      en: 'Rigid components with 15 props (`headerText`, `bodyIcon`, `footerLink`) become hard to maintain. The `children` prop lets wrappers frame any nested JSX cleanly.',
      ar: 'المكونات المثقلة بعشرات الخصائص يصعب تطويرها، أما خاصية `children` فتسمح بتغليف أي محتوى داخلي بسلاسة.',
    },
    howItWorks: {
      en: 'Whatever JSX you nest between `<Panel>...</Panel>` automatically arrives inside `props.children`, ready to drop straight into the wrapper layout.',
      ar: 'كل ما يوضع بين وسم الفتح والإغلاق يمر تلقائياً داخل `children` ليُعرض في الموضع المحدد داخل الحاوية.',
    },
    keyPoints: {
      en: [
        'Use `{ children }` for cards, modals, layout grids, and section wrappers.',
        'Eliminates multi-level prop drilling when composing nested views.',
        'Pair with named slot props (`header?: ReactNode`) for multi-zone layouts.',
      ],
      ar: [
        'استخدم `children` للبطاقات والنوافذ والحاويات الشبكية.',
        'يقلل تمرير الخصائص عبر مستويات كثيرة بلا داعٍ.',
        'تمنحك مرونة تركيب مكونات متداخلة بنظافة عالية.',
      ],
    },
    commonMistake: {
      en: 'Accepting `{ children }` in function props but forgetting to render `{children}` inside the returned JSX.',
      ar: 'استقبال `children` في المعاملات ونسيان وضع `{children}` داخل JSX المرجَع.',
    },
  },
  'react-05-01': {
    titleEn: 'Async Fetching & Loading/Error States',
    titleAr: 'جلب البيانات غير المتزامن وحالات التحميل والخطأ',
    imageUrl: IMG_JS_REACT,
    captionEn: 'Explicit loading, error, and data state machines prevent blank or stuck interfaces.',
    captionAr: 'فصل حالات التحميل والخطأ والبيانات يمنع تعليق الواجهة أو بقاءها فارغة.',
    overview: {
      en: 'Network requests are never instant and can fail. Modeling `loading`, `error`, and `data` explicitly guarantees users always see accurate live feedback.',
      ar: 'طلبات الشبكة تحتاج وقتاً وقد تفشل؛ لذا نمذجة حالات التحميل والخطأ والبيانات تضمن تجربة مستخدم متكاملة.',
    },
    howItWorks: {
      en: 'Before starting fetch: `setError("")`, `setLoading(true)`. Inside `try`, check `res.ok` and update data; inside `catch`, store message; inside `finally`, always call `setLoading(false)`.',
      ar: 'صفّر الخطأ وفعّل التحميل قبل البدء، ثم حدّث البيانات في `try` أو سجل الخطأ في `catch` وأوقف التحميل دائماً في `finally`.',
    },
    keyPoints: {
      en: [
        'Always pair loading + error + empty/data UI states.',
        'Reset `error` when retrying a failed request.',
        'Disable double-submit buttons while `loading` is true.',
      ],
      ar: [
        'غطِّ حالات التحميل والخطأ والنجاح بوضوح في JSX.',
        'أعد تصفير الخطأ عند إعادة المحاولة.',
        'عطّل زر الإرسال أثناء التحميل لمنع تكرار الطلبات.',
      ],
    },
    commonMistake: {
      en: 'Only setting `setLoading(false)` in the success path so errors leave the spinner spinning forever.',
      ar: 'وضع إيقاف التحميل في حالة النجاح فقط فيبقى المؤشر يدور للأبد عند حدوث خطأ.',
    },
  },
  'react-05-02': {
    titleEn: 'Styling & Smooth State Transitions',
    titleAr: 'تنسيق المكونات والانتقالات الحركية في React',
    imageUrl: IMG_JS_REACT,
    captionEn: 'Combine semantic CSS transition rules with dynamic React className or style={{}} values.',
    captionAr: 'ادمج قواعد `transition` في CSS مع التبديل الديناميكي لـ `className` أو `style={{}}` في React.',
    overview: {
      en: 'React pairs seamlessly with CSS3: toggle classes for theme/open states while binding continuous computed measurements (like progress %) via inline `style` objects.',
      ar: 'تتكامل React بسلاسة مع CSS3 عبر تبديل الفئات للحالات الثابتة و `style={{}}` للنسب المحسوبة كشريط التقدم.',
    },
    howItWorks: {
      en: 'JSX expects a JavaScript object inside double braces (`style={{ width: pct + "%" }}`) with camelCase CSS property names (`backgroundColor`, `borderRadius`).',
      ar: 'يأخذ `style` كائن JavaScript بأسماء خصائص camelCase مثل `backgroundColor` داخل قوسي JSX.',
    },
    keyPoints: {
      en: [
        'Keep layout, hover, and responsive `@media` rules inside CSS files.',
        'Use `style={{ ... }}` specifically for dynamic runtime numbers like progress widths.',
        'Combine with CSS `transition` for smooth 60fps feedback.',
      ],
      ar: [
        'اترك التنسيقات المتجاوبة وحالات `:hover` داخل CSS.',
        'خصص `style={{}}` للقيم الرقمية المتغيرة ديناميكياً.',
        'ادمجها مع `transition` لحركة سلسة.',
      ],
    },
    commonMistake: {
      en: 'Writing kebab-case (`background-color`) or string styles (`style="color: red"`) in JSX.',
      ar: 'كتابة `style="color: red"` كنص أو استخدام الشرطة بدل camelCase داخل JSX.',
    },
  },
  'react-05-03': {
    titleEn: 'Derived State & Immutable Updates',
    titleAr: 'الحالة المشتقة وتحديث القوائم دون تعديل الأصل',
    imageUrl: IMG_JS_REACT,
    captionEn: 'Compute filtered/sorted results inline from source state rather than syncing duplicate arrays.',
    captionAr: 'احسب القوائم المصفّاة مباشرة أثناء الرسم دون حفظ نسخة مكررة في useState إضافي.',
    overview: {
      en: 'Redundant state causes subtle drift bugs. Computing derived values directly during render and updating arrays immutably keeps React fast and predictable.',
      ar: 'تكرار تخزين بيانات يمكن اشتقاقها يسبب تناقض الواجهة؛ حسابها أثناء الرسم والتحديث غير المدمّر يحفظ استقرار التطبيق.',
    },
    howItWorks: {
      en: 'Given `[items, setItems]` and `[query, setQuery]`, compute `const filtered = items.filter(...)` directly in the render function, and add/remove items via `[...prev, item]` or `prev.filter(...)`.',
      ar: 'اشتق `filtered` مباشرة بالـ `filter` أثناء الرسم، وأضف أو احذف العناصر بإنشاء مصفوفة جديدة عبر النسخ `...` أو `filter`.',
    },
    keyPoints: {
      en: [
        'Never duplicate derivable counts or filtered arrays in separate `useState` variables.',
        'Update arrays immutably using spread `[...arr, item]`, `.filter()`, or `.map()`.',
        'Avoid `.push()`, `.pop()`, or `.splice()` directly on React state arrays.',
      ],
      ar: [
        'لا تنشئ `useState` ثانياً لقيم مشتقة من حالة أصلية موجودة.',
        'حدّث المصفوفات بـ `[...prev]` و `.filter()` و `.map()`.',
        'تجنب `.push()` أو `.splice()` المباشر على مصفوفات الحالة.',
      ],
    },
    commonMistake: {
      en: 'Calling `tasks.push(item); setTasks(tasks);`—because the array reference stays identical, React skips re-rendering.',
      ar: 'استدعاء `tasks.push` ثم تمرير نفس المرجع إلى `setTasks` فتتجاهل React إعادة الرسم.',
    },
  },

  // ---------------- BACKEND & SQL (16 lessons) ----------------
  'backend-01-01': {
    titleEn: 'HTTP Request/Response & Status Codes',
    titleAr: 'دورة الطلب والاستجابة ورموز حالة HTTP',
    imageUrl: IMG_FULLSTACK,
    captionEn: 'Clients issue HTTP requests while backend routes return semantic status codes and JSON payloads.',
    captionAr: 'يرسل العميل طلب HTTP فترد نقطة النهاية برمز حالة قياسي مع بيانات JSON.',
    overview: {
      en: 'Every interaction between browser and backend follows HTTP request/response cycles carrying methods, paths, headers, status codes, and JSON payloads.',
      ar: 'كل تواصل بين المتصفح والخادم يمر عبر طلب واستجابة HTTP تتضمن المسار والطريقة ورمز الحالة وبيانات JSON.',
    },
    howItWorks: {
      en: 'Your route handler inspects `req` and finishes the request by calling `res.status(code).json(payload)`. Standard codes (200, 201, 400, 401, 404, 500) tell clients exactly how the operation ended.',
      ar: 'يفحص المعالج كائن الطلب `req` ثم يغلق الدورة بـ `res.status(code).json(...)` برموز قياسية مفهومة للمتصفح.',
    },
    keyPoints: {
      en: [
        'Return `200` for successful reads, `201` for created records, `400` for bad inputs, and `404` when missing.',
        'Always send exactly one response per incoming request.',
        'Keep error responses structured consistently (`{ error: "..." }`).',
      ],
      ar: [
        'استخدم 200 للقراءة، 201 للإنشاء، 400 للمدخل الخاطئ، و 404 عند عدم الوجود.',
        'أرسل استجابة واحدة فقط لكل طلب وارد.',
        'وحّد هيكل رسائل الخطأ ككائن JSON واضح.',
      ],
    },
    commonMistake: {
      en: 'Returning `200 OK` even when validation failed or records were missing, confusing client error checks (`res.ok`).',
      ar: 'إرجاع رمز 200 مع رسالة خطأ مما يخدع `res.ok` في المتصفح.',
    },
  },
  'backend-01-02': {
    titleEn: 'Express Server & Routing Architecture',
    titleAr: 'هيكلة خادم Express وتوجيه المسارات',
    imageUrl: IMG_FULLSTACK,
    captionEn: 'Express maps incoming HTTP endpoints cleanly onto typed TypeScript server handlers.',
    captionAr: 'يوجه Express طلبات الروابط الواردة نحو دوال المعالجة المناسبة على الخادم.',
    overview: {
      en: 'Express turns Node.js HTTP sockets into structured route tables so your application serves JSON APIs alongside frontend assets from one port.',
      ar: 'ينظم Express الخادم في مسارات واضحة تقدم نقاط API منظمة بالتكامل مع ملفات الواجهة الأمامية.',
    },
    howItWorks: {
      en: 'Initialize `const app = express()`, register routes via `app.get("/api/...", handler)`, and bind the network port with `app.listen(port)`.',
      ar: 'تُنشئ `app` ثم تُسجل المسارات حسب الفعل والمسار وأخيراً تبدأ الاستماع عبر `app.listen()`.',
    },
    keyPoints: {
      en: [
        'Namespace backend endpoints cleanly under `/api/*` so they never collide with SPA pages.',
        'Keep route handlers small and modular.',
        'Bind `app.listen()` on a configurable port.',
      ],
      ar: [
        'جمّع مسارات الخادم تحت `/api/*` لتفادي تعارضها مع صفحات الواجهة.',
        'أبقِ دوال المسارات مركزة ومنظمة.',
        'اربط الخادم بمنفذ قابل للضبط عبر البيئة.',
      ],
    },
    commonMistake: {
      en: 'Sending two responses inside one route by forgetting `return` on early validation checks (`res.status(400).json(...); res.json(...)`).',
      ar: 'نسيان `return` قبل الرد المبكر بالخطأ مما يحاول إرسال استجابتين لنفس الطلب.',
    },
  },
  'backend-01-03': {
    titleEn: 'Environment Variables & Secrets Hygiene',
    titleAr: 'متغيرات البيئة process.env وحماية الأسرار',
    imageUrl: IMG_FULLSTACK,
    captionEn: 'process.env holds ports, DB credentials, and API keys safely on the server.',
    captionAr: 'يحفظ `process.env` المنافذ وكلمات مرور قواعد البيانات ومفاتيح الربط في الخادم بأمان.',
    overview: {
      en: 'Production apps run across development laptops and cloud servers using different databases and API keys. `process.env` separates secrets cleanly from source code.',
      ar: 'تختلف مفاتيح الربط وقواعد البيانات بين التطوير والإنتاج؛ ولذا يفصل `process.env` الأسرار تماماً عن الكود المصدري.',
    },
    howItWorks: {
      en: 'Server code reads `process.env.PORT` or `process.env.DATABASE_URL`. Only non-secret placeholder templates belong in `.env.example`, never real credentials in Git or client bundles.',
      ar: 'يقرأ الخادم القيم من `process.env` بينما يحتوي `.env.example` على الأسماء فقط دون قيم سرية.',
    },
    keyPoints: {
      en: [
        'Never hardcode private keys, tokens, or database passwords in TypeScript files.',
        'Never import server secrets into React/Vite `VITE_*` browser variables.',
        'Proxy protected external API requests through your `/api/*` server routes.',
      ],
      ar: [
        'لا تكتب أي مفتاح سري أو كلمة مرور مباشرة في الكود.',
        'لا تضع أسراراً في متغيرات المتصفح `VITE_*`.',
        'استخدم مسار وسيط `/api/*` على الخادم عند استدعاء خدمات بمفاتيح خاصة.',
      ],
    },
    commonMistake: {
      en: 'Putting a secret API key into frontend `fetch()` code where any visitor can inspect it in DevTools.',
      ar: 'وضع مفتاح API سري في كود المتصفح فيسهل سرقته عبر أدوات المطور.',
    },
  },
  'backend-02-01': {
    titleEn: 'REST Endpoints: GET, POST, PUT & DELETE',
    titleAr: 'مسارات REST: GET و POST و PUT و DELETE',
    imageUrl: IMG_FULLSTACK,
    captionEn: 'HTTP verbs pair cleanly with plural resource paths across full CRUD APIs.',
    captionAr: 'ترتبط أفعال HTTP بمسارات الجمع للموارد لتشكيل واجهة CRUD قياسية.',
    overview: {
      en: 'RESTful APIs unify how clients create, list, update, and remove server records using standard HTTP methods.',
      ar: 'توحّد واجهات REST طريقة قراءة وإنشاء وتعديل وحذف السجلات باستخدام أفعال HTTP القياسية.',
    },
    howItWorks: {
      en: 'Mount `app.get("/api/tasks")` to list, `app.post("/api/tasks")` returning `201` to create, and `app.put`/`app.delete("/api/tasks/:id")` to modify or remove.',
      ar: 'تُستخدم `GET` للقراءة، و `POST` مع 201 للإنشاء، و `PUT`/`DELETE` على `/:id` للتعديل والحذف.',
    },
    keyPoints: {
      en: [
        'Keep GET routes strictly read-only without mutating server state.',
        'Use HTTP status `201` when POST inserts a new resource.',
        'Name paths after plural nouns (`/api/courses`), not verbs (`/api/getCourses`).',
      ],
      ar: [
        'اترك مسارات GET للقراءة فقط دون تعديل البيانات.',
        'أعد حالة `201` عند نجاح `POST` في إنشاء عنصر.',
        'سمِّ المسارات بأسماء جمع واضحة مثل `/api/courses`.',
      ],
    },
    commonMistake: {
      en: 'Using GET endpoints to delete or insert rows, letting browser pre-fetching accidentally mutate data.',
      ar: 'تنفيذ الحذف أو الإنشاء عبر طلبات GET مما يعرض البيانات لتعديلات عرضية.',
    },
  },
  'backend-02-02': {
    titleEn: 'Route Params (:id), Query & JSON Bodies',
    titleAr: 'معاملات المسار :id والاستعلامات وجسم الطلب',
    imageUrl: IMG_FULLSTACK,
    captionEn: 'req.params reads :id segments, req.query handles ?filters, and req.body receives JSON payloads.',
    captionAr: 'يقرأ req.params معرفات `:id` و req.query فلاتر البحث و req.body جسم JSON.',
    overview: {
      en: 'Dynamic endpoints look up specific IDs, filter collections, and accept structured payloads across three clean properties on `req`.',
      ar: 'تعتمد نقاط النهاية على ثلاثة مصادر إدخال واضحة في `req` لجلب السجلات أو فلترتها أو إنشائها.',
    },
    howItWorks: {
      en: 'Colon syntax (`/api/users/:id`) binds into `req.params.id`, query parameters (`?role=mentor`) parse into `req.query`, and `express.json()` parses POST JSON into `req.body`.',
      ar: 'يملأ `:id` قيمة `req.params.id`، وتُفك معايير `?key=val` في `req.query`، ويفسّر الوسيط `express.json()` جسم الطلب في `req.body`.',
    },
    keyPoints: {
      en: [
        'Convert numeric route params explicitly (`Number(req.params.id)`).',
        'Return `404` when a looked-up `:id` record does not exist.',
        'Register `app.use(express.json())` before routes reading `req.body`.',
      ],
      ar: [
        'حوّل معرف `:id` لرقم صراحة عند مقارنته بأرقام.',
        'أعد `404` إذا لم يُعثر على السجل المطلوب.',
        'أضف `express.json()` قبل قراءة `req.body`.',
      ],
    },
    commonMistake: {
      en: 'Comparing string `req.params.id` ("1") against numeric IDs (`1`) with strict `===` without converting with `Number()`.',
      ar: 'مقارنة النص القادم من `req.params.id` بالرقم عبر `===` دون تحويله بـ `Number()`.',
    },
  },
  'backend-02-03': {
    titleEn: 'Express Middleware & Input Validation',
    titleAr: 'وسائط Express والـ Middleware والتحقق من المدخلات',
    imageUrl: IMG_FULLSTACK,
    captionEn: 'Middleware inspects requests cleanly, logs or validates early, and hands off via next().',
    captionAr: 'يفحص الـ Middleware الطلبات أولاً ويمرر الصالح منها عبر `next()`.',
    overview: {
      en: 'Repeating auth, logging, and validation inside 20 routes wastes effort. Express middleware pipelines share pre-processing cleanly before handlers run.',
      ar: 'يمنع نظام Middleware تكرار كود التحقق والتسجيل في كل مسار بتجميعه في طبقات متسلسلة.',
    },
    howItWorks: {
      en: 'Middleware takes `(req, res, next)`. It either stops invalid requests immediately (`return res.status(400).json(...)`) or calls `next()` to advance down the chain.',
      ar: 'تستقبل الدالة `(req, res, next)` وتوقف الطلب غير الصالح برمز 400 أو تستدعي `next()` للمتابعة.',
    },
    keyPoints: {
      en: [
        'Never trust client-only form validation—always validate `req.body` on the server.',
        'Always return `400 Bad Request` on missing/invalid fields.',
        'Every middleware path must either reply or invoke `next()`.',
      ],
      ar: [
        'لا تكتفِ بتحقق الواجهة الأمامية؛ تحقّق دائماً من المدخلات في الخادم.',
        'أعد `400` عند غياب حقول مطلوبة.',
        'لا تترك أي مسار داخل الوسيط دون رد أو `next()`.',
      ],
    },
    commonMistake: {
      en: 'Forgetting `next()` inside a logging middleware, hanging every endpoint request indefinitely.',
      ar: 'نسيان استدعاء `next()` داخل وسيط التسجيل فتتجمد جميع الطلبات.',
    },
  },
  'backend-02-04': {
    titleEn: 'Server-Side Auth Guards (401 & 403)',
    titleAr: 'حماية الصلاحيات على الخادم (401 و 403)',
    imageUrl: IMG_FULLSTACK,
    captionEn: 'Enforce 401 authentication and 403 role authorization strictly on backend routes.',
    captionAr: 'افرض تحقق الهوية 401 والصلاحيات 403 على الخادم قبل أي عملية حساسة.',
    overview: {
      en: 'Protecting UI buttons in React is convenience, not security. Real access control verifies user identity and ownership on every protected backend endpoint.',
      ar: 'إخفاء الأزرار في الواجهة ليس أماناً؛ الأمان الحقيقي يفرض التحقق من التوكن والصلاحية على كل مسار في الخادم.',
    },
    howItWorks: {
      en: 'An auth middleware inspects the session/Authorization header, returns `401 Unauthorized` when missing, checks role/ownership (`403 Forbidden`), and calls `next()` only when authorized.',
      ar: 'يفحص الحارس وجود التوكن (401 عند الغياب) ثم الصلاحية (403 عند عدم التخويل) قبل تمرير الطلب.',
    },
    keyPoints: {
      en: [
        'Use `401` when credentials are missing or expired; `403` when signed-in role lacks permission.',
        'Verify record ownership against the authenticated user ID, not a user-supplied body ID.',
        'Mount guards cleanly per protected route (`app.get("/api/admin", requireAuth, handler)`).',
      ],
      ar: [
        'فرّق بين `401` (غير مسجل) و `403` (مسجل بلا صلاحية).',
        'اعتمد على معرف المستخدم الموثق على الخادم لا على معرف مرسل من المتصفح.',
        'اربط دالة الحماية مباشرة بالمسارات الخاصة.',
      ],
    },
    commonMistake: {
      en: 'Checking `if (req.body.isAdmin)` sent by the browser instead of checking verified server session claims.',
      ar: 'الوثوق بقيمة `isAdmin` المرسلة من جسم طلب العميل بدلاً من جلسة الخادم الموثوقة.',
    },
  },
  'backend-03-01': {
    titleEn: 'Relational Tables & CREATE TABLE',
    titleAr: 'الجداول العلائقية وتصميم CREATE TABLE',
    imageUrl: IMG_FULLSTACK,
    captionEn: 'Relational schemas lock column types and unique PRIMARY KEY constraints cleanly.',
    captionAr: 'تحدد جداول SQL أنواع الأعمدة بدقة وتفرض فرادة كل صف عبر PRIMARY KEY.',
    overview: {
      en: 'SQL databases store critical application records in structured relational tables enforcing types, non-null rules, and primary keys.',
      ar: 'تحفظ قواعد بيانات SQL البيانات الحساسة في جداول منظمة بأعمدة محددة النوع ومفاتيح رئيسية فريدة.',
    },
    howItWorks: {
      en: '`CREATE TABLE name (id INTEGER PRIMARY KEY, title TEXT NOT NULL)` defines exact columns so every inserted row guarantees consistent structure.',
      ar: 'تنشئ `CREATE TABLE` هيكل الجدول وقواعد عدم ترك الحقول المهمة فارغة قبل إدخال أي صف.',
    },
    keyPoints: {
      en: [
        'Always give every relational table an explicit `PRIMARY KEY`.',
        'Choose accurate data types (`INTEGER`, `TEXT`, `BOOLEAN`, `TIMESTAMP`).',
        'Enforce `NOT NULL` on mandatory fields at the database layer.',
      ],
      ar: [
        'اجعل لكل جدول مفتاحاً رئيسياً `PRIMARY KEY`.',
        'اختر النوع المناسب لكل عمود (`INTEGER`, `TEXT`, `BOOLEAN`).',
        'اضبط `NOT NULL` على الأعمدة الإلزامية.',
      ],
    },
    commonMistake: {
      en: 'Creating tables without a primary key, making targeted row updates and joins unreliable.',
      ar: 'إنشاء جدول بلا مفتاح رئيسي مما يعقد التحديث الدقيق وربط الجداول لاحقاً.',
    },
  },
  'backend-03-02': {
    titleEn: 'INSERT INTO & SELECT Queries',
    titleAr: 'إدراج السجلات INSERT والاستعلام SELECT',
    imageUrl: IMG_FULLSTACK,
    captionEn: 'INSERT INTO adds typed rows cleanly while explicit SELECT projections read only needed columns.',
    captionAr: 'تدرج INSERT صفوفاً جديدة بينما تختار SELECT الأعمدة اللازمة فقط.',
    overview: {
      en: 'Writing data into SQL tables and projecting exact columns back out forms the core read/write loop of backend persistence.',
      ar: 'إدراج السجلات واسترجاع الأعمدة المطلوبة يمثلان دورة القراءة والكتابة الأساسية في قواعد البيانات.',
    },
    howItWorks: {
      en: 'Specify exact target columns in `INSERT INTO table (col1, col2) VALUES (...)`, and query explicitly with `SELECT col1, col2 FROM table` so sensitive columns stay excluded.',
      ar: 'حدد الأعمدة بوضوح في `INSERT INTO` وعند القراءة بـ `SELECT` لتجنب جلب أعمدة حساسة أو غير مطلوبة.',
    },
    keyPoints: {
      en: [
        'Use single quotes `\'text\'` for SQL string literals.',
        'List explicit columns in `INSERT` and production `SELECT` statements.',
        'End SQL statements cleanly with semicolons `;`.',
      ],
      ar: [
        'استخدم علامات التنصيص المفردة للنصوص في SQL.',
        'اذكر أسماء الأعمدة صراحةً في الاستعلامات الإنتاجية.',
        'انهِ كل تعليمة SQL بفاصلة منقوطة `;`.',
      ],
    },
    commonMistake: {
      en: 'Using double quotes around string literals in SQL (which many engines parse as column identifiers).',
      ar: 'استخدام علامات تنصيص مزدوجة `" "` حول القيم النصية في SQL بدل المفردة `\' \'.',
    },
  },
  'backend-03-03': {
    titleEn: 'Filtering & Sorting: WHERE, ORDER BY & LIMIT',
    titleAr: 'التصفية والترتيب: WHERE و ORDER BY و LIMIT',
    imageUrl: IMG_FULLSTACK,
    captionEn: 'Database-level filtering, sorting, and LIMIT pagination avoid transferring huge arrays into Node.js.',
    captionAr: 'التصفية والترتيب والاقتطاع في SQL أسرع بكثير من جلب كل الصفوف إلى الذاكرة.',
    overview: {
      en: 'Instead of fetching 10,000 rows and filtering with JavaScript `.filter()`, let the SQL engine filter, sort, and slice rows inside the database.',
      ar: 'بدلاً من جلب آلاف الصفوف وتصفيتها في JavaScript، دع محرك SQL ينفذ التصفية والترتيب والحد مباشرة.',
    },
    howItWorks: {
      en: '`WHERE` narrows matching rows first, `ORDER BY col DESC` sorts them, and `LIMIT N` caps the final result size cleanly.',
      ar: 'تنتقي `WHERE` الصفوف المطابقة ثم ترتبها `ORDER BY` ثم تحدّها `LIMIT` بعدد مطلوب.',
    },
    keyPoints: {
      en: [
        'Always write SQL clauses in order: `SELECT -> FROM -> WHERE -> ORDER BY -> LIMIT`.',
        'SQL uses single `=` inside `WHERE` conditions (not `===`).',
        'Pair `LIMIT` with `ORDER BY` for deterministic pagination.',
      ],
      ar: [
        'التزم بالترتيب: `SELECT` ثم `FROM` ثم `WHERE` ثم `ORDER BY` ثم `LIMIT`.',
        'تستخدم SQL علامة يساوي مفردة `=` لا `===`.',
        'ادمج `LIMIT` مع `ORDER BY` لثبات التصفح المقسّم.',
      ],
    },
    commonMistake: {
      en: 'Putting `WHERE` after `ORDER BY` or writing `===` instead of single `=` in SQL.',
      ar: 'وضع `WHERE` بعد `ORDER BY` أو كتابة `===` في SQL مما يسبب خطأ صياغي.',
    },
  },
  'backend-04-01': {
    titleEn: 'Safe UPDATE & DELETE Operations',
    titleAr: 'تحديث السجلات وحذفها بأمان',
    imageUrl: IMG_FULLSTACK,
    captionEn: 'Always test and anchor UPDATE / DELETE statements with a strict primary-key WHERE condition.',
    captionAr: 'اربط دائماً عمليات التعديل والحذف بشرط WHERE محدد لحماية بقية السجلات.',
    overview: {
      en: 'Modifying or deleting persistent user records demands caution because one missing WHERE clause affects an entire production table.',
      ar: 'تعديل البيانات الدائمة أو حذفها يتطلب حذراً شديداً لأن غياب شرط WHERE يطال الجدول كله.',
    },
    howItWorks: {
      en: '`UPDATE table SET col = val WHERE id = 1` edits only matched rows; `DELETE FROM table WHERE id = 1` removes only matched rows.',
      ar: 'تحدث `UPDATE ... SET ... WHERE` صفوف الشرط فقط، وتحذف `DELETE FROM ... WHERE` المطابقة للشرط فقط.',
    },
    keyPoints: {
      en: [
        'Always target updates/deletes via unique `id` inside `WHERE`.',
        'Preview impacted rows with a `SELECT` using the exact same `WHERE` clause first.',
        'Consider soft-delete flags (`active = false`) for audit trails.',
      ],
      ar: [
        'استهدف دائماً المعرف الفريد `id` داخل `WHERE`.',
        'اختبر الشرط عبر `SELECT` أولاً قبل تنفيذ الحذف.',
        'يمكنك تعطيل السجل عبر `active = false` للحفاظ على السجل التاريخي.',
      ],
    },
    commonMistake: {
      en: 'Running `DELETE FROM users` without `WHERE` during debugging and wiping every record.',
      ar: 'تشغيل `DELETE FROM` دون `WHERE` مما يمسح جميع صفوف الجدول دفعة واحدة.',
    },
  },
  'backend-04-02': {
    titleEn: 'Relational JOINs & GROUP BY Aggregates',
    titleAr: 'ربط الجداول JOIN ودوال التجميع GROUP BY',
    imageUrl: IMG_FULLSTACK,
    captionEn: 'JOIN connects foreign keys across tables while GROUP BY summarizes COUNT/SUM metrics.',
    captionAr: 'يربط JOIN الجداول عبر المفاتيح الأجنبية ويحسب GROUP BY إحصائيات COUNT و SUM.',
    overview: {
      en: 'Relational databases stay clean by storing each entity in its own table and joining related rows dynamically on demand.',
      ar: 'تحافظ قواعد البيانات العلائقية على نظافتها بفصل الكيانات في جداول مستقلة وربطها عند الاستعلام بـ JOIN.',
    },
    howItWorks: {
      en: '`JOIN users ON enrollments.user_id = users.id` merges matching columns from both tables. `GROUP BY` collapses rows by category for `COUNT(*)`, `SUM()`, or `AVG()`.',
      ar: 'يدمج `JOIN ... ON` الصفوف المتطابقة بين الجدولين، بينما يلخص `GROUP BY` القيم في إجماليات لكل مجموعة.',
    },
    keyPoints: {
      en: [
        'Qualify shared column names with table prefixes (`users.id`, `courses.title`).',
        'Every non-aggregated `SELECT` column must appear inside `GROUP BY`.',
        'Use `COUNT(*)` or `SUM(col)` for dashboard analytics.',
      ],
      ar: [
        'انسب الأعمدة المتشابهة لاسم الجدول مثل `users.id`.',
        'أي عمود غير مجمّع في `SELECT` يجب أن يرد داخل `GROUP BY`.',
        'استخدم `COUNT(*)` و `SUM()` لبناء إحصائيات لوحات التحكم.',
      ],
    },
    commonMistake: {
      en: 'Forgetting the `ON` join condition, creating a Cartesian product that multiplies every row against every row.',
      ar: 'نسيان شرط `ON` مما يضرب جميع الصفوف في بعضها بشكل خاطئ.',
    },
  },
  'backend-04-03': {
    titleEn: 'Parameterized Queries ($1) & SQL Safety',
    titleAr: 'الاستعلامات المحمية بالمعاملات ($1) ومنع الحقن',
    imageUrl: IMG_FULLSTACK,
    captionEn: 'Parameterized placeholders ($1, [arg]) neutralize SQL injection at the protocol level.',
    captionAr: 'تمنع المعاملات المحمية `$1` مع مصفوفة القيم ثغرات حقن SQL جذرياً.',
    overview: {
      en: 'Interpolating user inputs directly into SQL query strings is one of the most dangerous web vulnerabilities (SQL Injection). Parameterized placeholders fix it completely.',
      ar: 'دمج مدخلات المستخدم مباشرة في نص استعلام SQL يفتح ثغرة خطيرة، وتعالجها المعاملات المرقمة `$1` نهائياً.',
    },
    howItWorks: {
      en: 'Pass SQL syntax with `$1, $2` placeholders as the first argument to `db.query(sql, [val1, val2])`, keeping untrusted input isolated strictly as typed data parameters.',
      ar: 'أرسل نص الاستعلام محتوياً على `$1` كمعامل أول ومصفوفة القيم كمعامل ثانٍ ليُعامل المدخل كبيانات بحتة لا أوامر SQL.',
    },
    keyPoints: {
      en: [
        'Never build SQL strings with `${userInput}` or `+ userInput`.',
        'Always pass bound parameter arrays to `db.query(sql, [params])`.',
        'Validate parameter types (`Number(id)`) before querying.',
      ],
      ar: [
        'يُمنع تماماً دمج المدخلات عبر `${input}` داخل استعلام SQL.',
        'مرّر القيم دائماً داخل المصفوفة الثانية لـ `db.query`.',
        'تحقق من نوع المعامل كرقم قبل الاستعلام.',
      ],
    },
    commonMistake: {
      en: 'Wrapping `$1` in single quotes (`WHERE id = \'$1\'`) which turns the placeholder into literal text.',
      ar: 'وضع المعامل `$1` بين علامتي تنصيص فتقرأه القاعدة كنص حرفي لا كمتغير.',
    },
  },
  'backend-05-01': {
    titleEn: 'Connecting Express Routes to SQL Queries',
    titleAr: 'ربط مسارات Express باستعلامات SQL',
    imageUrl: IMG_FULLSTACK,
    captionEn: 'Async Express handlers await db.query() safely inside try/catch blocks.',
    captionAr: 'تنتظر معالجات Express غير المتزامنة `db.query()` داخل حماية `try/catch`.',
    overview: {
      en: 'Real web applications wire HTTP REST routes directly to relational SQL tables so updates persist permanently across restarts and users.',
      ar: 'تربط التطبيقات الحقيقية مسارات HTTP مباشرة بجداول SQL لحفظ البيانات واسترجاعها بشكل دائم.',
    },
    howItWorks: {
      en: 'Declare routes as `async (req, res) => { ... }`, `await db.query(...)` inside `try`, reply with `res.status(200).json(result.rows)`, and handle DB exceptions with status `500`.',
      ar: 'عرّف المعالج بـ `async` ونفّذ `await db.query()` داخل `try` مع إرجاع 500 عند فشل القاعدة.',
    },
    keyPoints: {
      en: [
        'Always wrap async database calls in `try/catch` inside Express handlers.',
        'Never leak raw SQL stack traces in production 500 JSON errors.',
        'Combine `$1` placeholders with `db.query()` on every parameterized route.',
      ],
      ar: [
        'غلّف دائماً أوامر القاعدة داخل `try/catch`.',
        'لا تُرجع تفاصيل أخطاء قاعدة البيانات الحساسة للمستخدم في حالة 500.',
        'استخدم معاملات `$1` مع كل مدخل في المسار.',
      ],
    },
    commonMistake: {
      en: 'Forgetting `await` on `db.query(...)` and sending `{}` Promise objects in `res.json()`.',
      ar: 'نسيان `await` أمام `db.query()` فيتم إرسال كائن فارغ للمتصفح.',
    },
  },
  'backend-05-02': {
    titleEn: 'Full-Stack Client Fetch & CORS Integration',
    titleAr: 'تكامل الواجهة مع الخادم وإعداد CORS',
    imageUrl: IMG_FULLSTACK,
    captionEn: 'Same-origin /api proxies avoid CORS preflights while cross-origin servers emit Access-Control headers.',
    captionAr: 'العمل على نفس الأصل يتجنب تعقيدات CORS بينما تتطلب النطاقات المنفصلة ترويسات `Access-Control`.',
    overview: {
      en: 'Connecting your HTML/React frontend to Express requires aligned routes, matching HTTP methods/JSON bodies, and clear understanding of Browser Same-Origin Policy & CORS.',
      ar: 'يتطلب ربط الواجهة بالخادم تطابق المسارات وتنسيق JSON مع فهم سياسة المتصفح للأصل الموحد و CORS.',
    },
    howItWorks: {
      en: 'Same-origin `/api/*` fetches succeed automatically. Cross-origin calls require the backend middleware to return explicit `Access-Control-Allow-Origin` headers before route logic.',
      ar: 'الطلبات على نفس المنفذ `/api/*` تمر تلقائياً؛ أما اختلاف النطاقات فيستلزم ترويسة `Access-Control-Allow-Origin` من الخادم.',
    },
    keyPoints: {
      en: [
        'Prefer serving frontend + backend from one Express/Vite origin using relative `/api/*` paths.',
        'Configure explicit allowed origins in CORS rather than permissive wildcards on private auth routes.',
        'Verify both client `fetch()` method and server `app.post`/`app.get` match.',
      ],
      ar: [
        'فضّل خدمة الواجهة والخادم على نفس المنفذ واستدعاء `/api/*` نسبياً.',
        'حدّد النطاقات المسموحة بدقة في ترويسات CORS بالأنظمة المحمية.',
        'تأكد من تطابق نوع الطلب ورابط المسار بين المتصفح والخادم.',
      ],
    },
    commonMistake: {
      en: 'Calling `fetch("http://localhost:3000/api/...")` inside deployed production instead of relative `/api/...`.',
      ar: 'كتابة `localhost` داخل كود الواجهة الأمامية فتتعطل الطلبات بعد النشر.',
    },
  },
  'backend-05-03': {
    titleEn: 'Production Deployment & Health Probes',
    titleAr: 'النشر الإنتاجي وفحوصات الجاهزية النهائية',
    imageUrl: IMG_FULLSTACK,
    captionEn: '/api/health probes verify live server and SQL readiness on process.env.PORT.',
    captionAr: 'تفحص `/api/health` سلامة الخادم واتصاله بالقاعدة على المنفذ البيئي `PORT`.',
    overview: {
      en: 'Shipping to production requires binding dynamic environment ports, verifying build bundles cleanly, protecting secrets, and exposing `/api/health` readiness probes.',
      ar: 'يتطلب إطلاق التطبيق قراءة المنفذ من البيئة وفحص البناء الإنتاجي وتوفير مسار فحص الصحة `/api/health`.',
    },
    howItWorks: {
      en: 'Bind `process.env.PORT || 3000`, expose `GET /api/health` running a lightweight `SELECT 1` DB check, and confirm `npm run build` exits with zero errors.',
      ar: 'استمع على `process.env.PORT` ووفر نقطة فحص تختبر القاعدة عبر `SELECT 1` قبل استقبال المستخدمين.',
    },
    keyPoints: {
      en: [
        'Bind `Number(process.env.PORT || 3000)`—never hardcode deployment ports exclusively.',
        'Include an unauthenticated `/api/health` route checking database connectivity.',
        'Keep `.env` out of Git and document required keys safely in `.env.example`.',
      ],
      ar: [
        'اقرأ المنفذ من `process.env.PORT` لضمان العمل على أي منصة سحابية.',
        'أضف `/api/health` لاختبار الخادم وقاعدة البيانات.',
        'تأكد من نظافة مستودع الكود وخلوه من أي مفاتيح سرية.',
      ],
    },
    commonMistake: {
      en: 'Leaving dev-only hardcoded URLs or uncommitted `.env` secrets behind before deploying.',
      ar: 'ترك روابط محلية ثابتة أو أسرار غير محمية في الملفات المرفوعة للإنتاج.',
    },
  },
};

export const trackEnrichments: Record<string, LessonEnrichment> = Object.fromEntries(
  Object.entries(SEEDS).map(([id, seed]) => [
    id,
    {
      imageUrl: seed.imageUrl,
      imageAlt: {
        en: `${seed.titleEn} architecture diagram and mental model`,
        ar: `مخطط توضيحي لمفهوم ${seed.titleAr}`,
      },
      imageCaption: {
        en: seed.captionEn,
        ar: seed.captionAr,
      },
      explanation: {
        overview: seed.overview,
        howItWorks: seed.howItWorks,
        keyPoints: seed.keyPoints,
        commonMistake: seed.commonMistake,
      },
    },
  ])
);
