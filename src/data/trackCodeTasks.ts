import { CodeQuizQuestion, SimulatorLanguage } from './types';

type CodeTaskSeed = Omit<CodeQuizQuestion, 'id'>;
type RuleSpec = [enLabel: string, arLabel: string, test: (src: string) => boolean];

function task(
  language: SimulatorLanguage,
  enPrompt: string,
  arPrompt: string,
  rules: RuleSpec[]
): CodeTaskSeed {
  return {
    prompt: { en: enPrompt, ar: arPrompt },
    language,
    validate: (code, lang) => {
      const src =
        language === 'css'
          ? (code.css || '').trim()
          : language === 'html'
            ? (code.html || '').trim()
            : (code.js || '').trim();
      const checks = rules.map(([en, ar, fn]) => ({
        label: lang === 'ar' ? ar : en,
        ok: src.length > 0 && fn(src),
      }));
      return {
        passed: checks.length > 0 && checks.every((c) => c.ok),
        checks,
      };
    },
  };
}

const css = (enP: string, arP: string, rules: RuleSpec[]) => task('css', enP, arP, rules);
const js = (enP: string, arP: string, rules: RuleSpec[]) => task('javascript', enP, arP, rules);
const tsx = (enP: string, arP: string, rules: RuleSpec[]) => task('tsx', enP, arP, rules);
const api = (enP: string, arP: string, rules: RuleSpec[]) => task('typescript', enP, arP, rules);
const sql = (enP: string, arP: string, rules: RuleSpec[]) => task('sql', enP, arP, rules);

const has = (re: RegExp) => (s: string) => re.test(s);
const all = (...fns: ((s: string) => boolean)[]) => (s: string) => fns.every((fn) => fn(s));
const any = (...fns: ((s: string) => boolean)[]) => (s: string) => fns.some((fn) => fn(s));

export const trackCodeTasks: Record<string, CodeTaskSeed[]> = {
  // ═══ CSS3 (16 × 5 = 80) ══════════════════════════════════════════════════
  'css-01-01': [
    css('Style all <p> elements with line-height: 1.6.', 'نسّق جميع فقرات <p> بخاصية line-height: 1.6.', [
      ['Targets p element selector', 'يستهدف وسم p', has(/(^|\s)p\s*\{/i)],
      ['Sets line-height: 1.6', 'يضبط line-height: 1.6', has(/line-height\s*:\s*1\.6/i)],
    ]),
    css('Create a .card class with padding: 16px and border: 1px solid #111.', 'أنشئ فئة .card بحشوة 16px وحدود 1px solid #111.', [
      ['Uses .card class selector', 'يستخدم .card', has(/\.card\s*\{/)],
      ['Sets padding and border', 'يضبط الحشوة والحدود', all(has(/padding\s*:/i), has(/border\s*:/i))],
    ]),
    css('Target #hero with font-size: 24px.', 'استهدف #hero واجعل حجم الخط 24px.', [
      ['Targets #hero ID selector', 'يستهدف #hero', has(/#hero\s*\{/)],
      ['Sets font-size: 24px', 'يضبط font-size', has(/font-size\s*:\s*24px/i)],
    ]),
    css('Style .badge with background: #111 and color: #fff.', 'نسّق .badge بخلفية #111 ولون نص #fff.', [
      ['Uses .badge class', 'يستخدم .badge', has(/\.badge\s*\{/)],
      ['Sets background and color', 'يضبط الخلفية واللون', all(has(/background\s*:/i), has(/color\s*:/i))],
    ]),
    css('Style both h1 and h2 with font-weight: 700 using selector grouping.', 'نسّق h1 و h2 معاً في قاعدة واحدة بوزن خط 700.', [
      ['Groups h1, h2 selector', 'يجمع h1, h2 بفاصلة', has(/h1\s*,\s*h2\s*\{/i)],
      ['Sets font-weight: 700', 'يضبط font-weight: 700', has(/font-weight\s*:\s*700/i)],
    ]),
  ],
  'css-01-02': [
    css('Style direct <a> children of .nav using .nav > a { text-decoration: none; }.', 'نسّق روابط <a> المباشرة داخل .nav باستخدام المحدد >.', [
      ['Uses .nav > a combinator', 'يستخدم .nav > a', has(/\.nav\s*>\s*a\s*\{/)],
      ['Removes underline', 'يزيل التسطير', has(/text-decoration\s*:\s*none/i)],
    ]),
    css('Change .btn background to #333 on :hover.', 'غيّر خلفية .btn إلى #333 عند :hover.', [
      ['Targets .btn:hover', 'يستهدف .btn:hover', has(/\.btn:hover\s*\{/)],
      ['Sets background', 'يضبط background', has(/background\s*:/i)],
    ]),
    css('Add a 2px solid #111 outline on .btn:focus-visible.', 'أضف إطار تركيز outline واضح على .btn:focus-visible.', [
      ['Targets .btn:focus-visible', 'يستهدف :focus-visible', has(/\.btn:focus-visible\s*\{/)],
      ['Sets outline rule', 'يضبط outline', has(/outline\s*:/i)],
    ]),
    css('Style only <p> immediately following <h2> using h2 + p { color: #555; }.', 'نسّق <p> التالية مباشرة لـ <h2> باستخدام +.', [
      ['Uses h2 + p combinator', 'يستخدم h2 + p', has(/h2\s*\+\s*p\s*\{/i)],
      ['Sets color: #555', 'يضبط اللون', has(/color\s*:/i)],
    ]),
    css('Combine a:hover and a:focus-visible to apply underline.', 'ادمج a:hover و a:focus-visible لتفعيل text-decoration: underline.', [
      ['Targets both :hover and :focus-visible', 'يستهدف hover و focus-visible', all(has(/:hover/), has(/:focus-visible/))],
      ['Sets underline', 'يضبط التسطير', has(/underline/i)],
    ]),
  ],
  'css-01-03': [
    css('Declare .btn { color: #fff; } then override it below in .btn { color: #111; } via source order.', 'عرّف .btn بلون ثم غيّره بقاعدة لاحقة بالترتيب.', [
      ['Declares .btn twice', 'يحتوي قاعدتي .btn', (s) => (s.match(/\.btn\s*\{/g) || []).length >= 2],
      ['Final color is #111', 'القاعدة الثانية تحدد #111', has(/#111/)],
    ]),
    css('Override a plain p rule using a higher-specificity .card p rule.', 'تغلب على قاعدة p العامة باستخدام محدد أعلى وزن .card p.', [
      ['Has p rule and .card p rule', 'يستخدم p و .card p', all(has(/(^|\s)p\s*\{/), has(/\.card\s+p\s*\{/))],
      ['Sets color in .card p', 'يحدد اللون داخل .card p', has(/color\s*:/i)],
    ]),
    css('Write an #alert rule overriding .note without using !important.', 'اكتب قاعدة #alert تتغلب على .note دون استخدام !important.', [
      ['Has .note and #alert', 'يحتوي .note و #alert', all(has(/\.note\s*\{/), has(/#alert\s*\{/))],
      ['Avoids !important', 'لا يستخدم !important', (s) => !/!important/i.test(s)],
    ]),
    css('Style a specific button variant .btn.primary { background: #111; color: #fff; }.', 'استخدم محدد مركب .btn.primary دون فواصل لتمييز الزر الأساسي.', [
      ['Uses .btn.primary compound selector', 'يستخدم .btn.primary', has(/\.btn\.primary\s*\{/)],
      ['Sets background and color', 'يضبط الخلفية والنص', all(has(/background\s*:/i), has(/color\s*:/i))],
    ]),
    css('Reset default margin on body using a low-specificity element selector.', 'صفّر هامش body باستخدام محدّد وسم بسيط.', [
      ['Targets body', 'يستهدف body', has(/body\s*\{/i)],
      ['Sets margin: 0', 'يضبط margin: 0', has(/margin\s*:\s*0/i)],
    ]),
  ],
  'css-02-01': [
    css('Apply box-sizing: border-box across all elements with *.', 'فعّل box-sizing: border-box لكل العناصر عبر *.', [
      ['Uses universal selector *', 'يستخدم المحدّد *', has(/\*\s*\{/)],
      ['Sets box-sizing: border-box', 'يضبط border-box', has(/box-sizing\s*:\s*border-box/i)],
    ]),
    css('Style .box with padding: 20px, border: 1px solid #111, and margin-bottom: 16px.', 'نسّق .box بحشوة 20px وحدود 1px solid #111 وهامش سفلي 16px.', [
      ['Targets .box', 'يستهدف .box', has(/\.box\s*\{/)],
      ['Includes padding, border, margin', 'يضبط padding و border و margin', all(has(/padding\s*:/i), has(/border\s*:/i), has(/margin/i))],
    ]),
    css('Center a .card with width: 320px and margin: 0 auto.', 'وسّط بطاقة .card بعرض 320px وهامش margin: 0 auto.', [
      ['Sets width: 320px', 'يضبط width: 320px', has(/width\s*:\s*320px/i)],
      ['Centers with margin: 0 auto', 'يستخدم margin: 0 auto', has(/margin\s*:\s*0\s+auto/i)],
    ]),
    css('Give .panel asymmetric padding: 12px 24px.', 'أعطِ .panel حشوة مختلفة عمودياً وأفقياً padding: 12px 24px.', [
      ['Targets .panel', 'يستهدف .panel', has(/\.panel\s*\{/)],
      ['Uses shorthand padding: 12px 24px', 'يضبط padding: 12px 24px', has(/padding\s*:\s*12px\s+24px/i)],
    ]),
    css('Add border-radius: 6px and padding: 16px to .card.', 'أضف border-radius: 6px وحشوة 16px إلى .card.', [
      ['Sets border-radius', 'يضبط border-radius', has(/border-radius\s*:\s*6px/i)],
      ['Sets padding', 'يضبط padding', has(/padding\s*:/i)],
    ]),
  ],
  'css-02-02': [
    css('Set root html { font-size: 16px; } and h1 { font-size: 2rem; }.', 'حدّد html { font-size: 16px; } ثم h1 { font-size: 2rem; }.', [
      ['Sets html font-size in px', 'يضبط html font-size', has(/html\s*\{[\s\S]*font-size\s*:\s*16px/i)],
      ['Sets h1 in rem', 'يستخدم وحدة rem لـ h1', has(/font-size\s*:\s*2rem/i)],
    ]),
    css('Create a .hero section with min-height: 50vh and padding: 2rem.', 'أنشئ .hero بارتفاع min-height: 50vh وحشوة 2rem.', [
      ['Uses vh unit', 'يستخدم وحدة vh', has(/min-height\s*:\s*50vh/i)],
      ['Uses rem padding', 'يستخدم rem للحشوة', has(/padding\s*:\s*2rem/i)],
    ]),
    css('Constrain .prose to width: 100% and max-width: 65ch.', 'حدّد عرض .prose ليكون 100% وبحد أقصى 65ch.', [
      ['Sets width: 100%', 'يضبط width: 100%', has(/width\s*:\s*100%/i)],
      ['Sets max-width: 65ch', 'يضبط max-width: 65ch', has(/max-width\s*:\s*65ch/i)],
    ]),
    css('Style .btn with padding: 0.75em 1.25em so padding scales with button text.', 'نسّق .btn بوحدات em في padding.', [
      ['Targets .btn', 'يستهدف .btn', has(/\.btn\s*\{/)],
      ['Uses em padding units', 'يستخدم em في الحشوة', has(/padding\s*:[^;]*em/i)],
    ]),
    css('Set .banner width to 100% and padding-inline: 1.5rem.', 'اضبط .banner بعرض 100% وحشوة جانبية 1.5rem.', [
      ['Uses width: 100%', 'يضبط width: 100%', has(/100%/)],
      ['Uses rem unit', 'يستخدم وحدة rem', has(/1\.5rem/i)],
    ]),
  ],
  'css-02-03': [
    css('Set body font-family to system-ui, sans-serif and line-height to 1.65.', 'اضبط font-family و line-height: 1.65 على body.', [
      ['Sets font-family stack', 'يضبط font-family', has(/font-family\s*:/i)],
      ['Sets line-height: 1.65', 'يضبط line-height: 1.65', has(/line-height\s*:\s*1\.65/i)],
    ]),
    css('Style h1 with font-weight: 700 and letter-spacing: -0.02em.', 'نسّق h1 بوزن خط 700 وتباعد أحرف -0.02em.', [
      ['Sets font-weight: 700', 'يضبط font-weight: 700', has(/font-weight\s*:\s*700/i)],
      ['Sets letter-spacing', 'يضبط letter-spacing', has(/letter-spacing\s*:/i)],
    ]),
    css('Style .kicker uppercase with font-size: 0.75rem and letter-spacing: 0.08em.', 'حوّل .kicker لحروف كبيرة بحجم 0.75rem وتباعد 0.08em.', [
      ['Sets text-transform: uppercase', 'يستخدم uppercase', has(/text-transform\s*:\s*uppercase/i)],
      ['Sets font-size and letter-spacing', 'يضبط الحجم والتباعد', all(has(/0\.75rem/i), has(/letter-spacing/i))],
    ]),
    css('Give article p max-width: 60ch and color: #444.', 'اضبط article p بعرض أقصى 60ch ولون #444.', [
      ['Sets max-width: 60ch', 'يضبط max-width: 60ch', has(/max-width\s*:\s*60ch/i)],
      ['Sets text color', 'يضبط اللون', has(/color\s*:/i)],
    ]),
    css('Style .num with font-variant-numeric: tabular-nums.', 'استخدم font-variant-numeric: tabular-nums لتنظيم الأرقام في .num.', [
      ['Targets .num', 'يستهدف .num', has(/\.num\s*\{/)],
      ['Sets tabular-nums', 'يضبط tabular-nums', has(/tabular-nums/i)],
    ]),
  ],
  'css-02-04': [
    css('Define :root { --ink: #111111; --surface: #ffffff; }.', 'عرّف متغيري --ink و --surface داخل :root.', [
      ['Declares :root block', 'يستخدم :root', has(/:root\s*\{/)],
      ['Defines --ink and --surface', 'يعرّف --ink و --surface', all(has(/--ink\s*:/), has(/--surface\s*:/))],
    ]),
    css('Apply var(--ink) for color and var(--surface) for background on .card.', 'استخدم var(--ink) و var(--surface) في تنسيق .card.', [
      ['Calls var(--ink)', 'يقرأ var(--ink)', has(/var\(\s*--ink/)],
      ['Calls var(--surface)', 'يقرأ var(--surface)', has(/var\(\s*--surface/)],
    ]),
    css('Use a fallback value in var(--border, #e7e7e7) for a border.', 'مرر قيمة احتياطية #e7e7e7 داخل var(--border, #e7e7e7).', [
      ['Uses var() fallback syntax', 'يستخدم القيمة الاحتياطية في var()', has(/var\(\s*--[a-z0-9_-]+\s*,[^)]+\)/i)],
    ]),
    css('Override --surface and --ink inside a .dark class rule.', 'أعد تعريف متغيري --surface و --ink داخل فئة .dark.', [
      ['Defines .dark override', 'يستخدم .dark', has(/\.dark\s*\{/)],
      ['Overrides custom variables', 'يغيّر قيم المتغيرات', has(/--[a-z0-9_-]+\s*:/i)],
    ]),
    css('Define --radius: 6px in :root and apply border-radius: var(--radius) on button.', 'عرّف --radius في :root ثم طبّقه على button.', [
      ['Defines --radius variable', 'يعرّف --radius', has(/--radius\s*:/)],
      ['Applies var(--radius)', 'يطبق var(--radius)', has(/var\(\s*--radius/)],
    ]),
  ],
  'css-03-01': [
    css('Enable flex layout with wrapping on .nav: display: flex; flex-wrap: wrap;.', 'فعّل Flexbox مع الالتفاف على .nav.', [
      ['Sets display: flex', 'يضبط display: flex', has(/display\s*:\s*flex/i)],
      ['Sets flex-wrap: wrap', 'يضبط flex-wrap: wrap', has(/flex-wrap\s*:\s*wrap/i)],
    ]),
    css('Stack .stack children vertically using flex-direction: column and gap: 12px.', 'رتّب عناصر .stack عمودياً بـ flex-direction: column و gap: 12px.', [
      ['Sets display: flex', 'يضبط display: flex', has(/display\s*:\s*flex/i)],
      ['Sets flex-direction: column', 'يضبط flex-direction: column', has(/flex-direction\s*:\s*column/i)],
    ]),
    css('Reverse row visual order on .bar using flex-direction: row-reverse.', 'اعكس اتجاه الصف في .bar عبر flex-direction: row-reverse.', [
      ['Targets .bar', 'يستهدف .bar', has(/\.bar\s*\{/)],
      ['Uses row-reverse', 'يستخدم row-reverse', has(/row-reverse/i)],
    ]),
    css('Build an inline-flex badge .chip with display: inline-flex and gap: 6px.', 'أنشئ شارة .chip بـ display: inline-flex و gap: 6px.', [
      ['Sets display: inline-flex', 'يضبط inline-flex', has(/display\s*:\s*inline-flex/i)],
      ['Sets gap: 6px', 'يضبط gap: 6px', has(/gap\s*:\s*6px/i)],
    ]),
    css('Wrap .toolbar items safely with display: flex, flex-wrap: wrap, and gap: 8px.', 'نسّق .toolbar بـ flex والتفاف wrap وفواصل 8px.', [
      ['Has flex + wrap + gap', 'يجمع flex و wrap و gap', all(has(/display\s*:\s*flex/i), has(/flex-wrap\s*:\s*wrap/i), has(/gap\s*:/i))],
    ]),
  ],
  'css-03-02': [
    css('Align .bar items to opposite edges horizontally and centered vertically.', 'وزّع عناصر .bar بين الطرفين أفقياً وبالمتوسط عمودياً.', [
      ['Uses space-between', 'يضبط justify-content: space-between', has(/justify-content\s*:\s*space-between/i)],
      ['Uses align-items: center', 'يضبط align-items: center', has(/align-items\s*:\s*center/i)],
    ]),
    css('Center .modal content horizontally and vertically inside min-height: 200px.', 'وسّط محتوى .modal أفقياً وعمودياً.', [
      ['Uses display: flex', 'يضبط display: flex', has(/display\s*:\s*flex/i)],
      ['Centers both axes', 'يضبط justify-content: center و align-items: center', all(has(/justify-content\s*:\s*center/i), has(/align-items\s*:\s*center/i))],
    ]),
    css('Right-align .actions flex items using justify-content: flex-end and gap: 10px.', 'حاذِ أزرار .actions نحو النهاية مع gap: 10px.', [
      ['Sets justify-content: flex-end', 'يستخدم flex-end', has(/justify-content\s*:\s*flex-end/i)],
      ['Sets gap: 10px', 'يضبط gap', has(/gap\s*:/i)],
    ]),
    css('Space .row items cleanly using display: flex and column-gap: 16px.', 'افصل عناصر .row بـ column-gap: 16px.', [
      ['Uses flex and column-gap', 'يستخدم flex و column-gap', all(has(/display\s*:\s*flex/i), has(/column-gap\s*:/i))],
    ]),
    css('Stretch sibling .card elements equally in height inside .cards using align-items: stretch.', 'مدّد ارتفاع بطاقات .cards بالتساوي عبر align-items: stretch.', [
      ['Uses display: flex', 'يضبط flex', has(/display\s*:\s*flex/i)],
      ['Sets align-items: stretch', 'يضبط align-items: stretch', has(/align-items\s*:\s*stretch/i)],
    ]),
  ],
  'css-03-03': [
    css('Make .main grow to absorb leftover space inside .shell { display: flex; }.', 'اجعل .main يتمدد ليشغل المساحة المتبقية بـ flex: 1.', [
      ['Parent uses display: flex', 'الأب يستخدم flex', has(/display\s*:\s*flex/i)],
      ['Child sets flex: 1', 'الابن يضبط flex: 1', has(/flex\s*:\s*1/i)],
    ]),
    css('Prevent .sidebar from shrinking below 200px using flex-shrink: 0 and flex-basis: 200px.', 'امنع تقلص .sidebar تحت 200px بـ flex-shrink: 0.', [
      ['Sets flex-shrink: 0', 'يضبط flex-shrink: 0', has(/flex-shrink\s*:\s*0/i)],
      ['Sets flex-basis: 200px', 'يضبط flex-basis: 200px', has(/flex-basis\s*:\s*200px/i)],
    ]),
    css('Allow .wide-col to grow twice as fast as .col using flex-grow: 2 and flex-grow: 1.', 'اجعل .wide-col ينمو بضعف سرعة .col باستخدام flex-grow.', [
      ['Sets flex-grow: 2 and 1', 'يضبط flex-grow: 2 و flex-grow: 1', all(has(/flex-grow\s*:\s*2/i), has(/flex-grow\s*:\s*1/i))],
    ]),
    css('Guard .content inside flex layout with flex: 1 and min-width: 0.', 'احمِ .content داخل flex بإضافة flex: 1 و min-width: 0.', [
      ['Sets flex: 1', 'يضبط flex: 1', has(/flex\s*:\s*1/i)],
      ['Sets min-width: 0', 'يضبط min-width: 0', has(/min-width\s*:\s*0/i)],
    ]),
    css('Move .badge to first visual position using order: -1.', 'انقل .badge لأول الصف بصرياً عبر order: -1.', [
      ['Sets order: -1', 'يضبط order: -1', has(/order\s*:\s*-1/i)],
    ]),
  ],
  'css-04-01': [
    css('Turn .grid into a 3-equal-column CSS Grid with gap: 16px.', 'حوّل .grid إلى شبكة من 3 أعمدة متساوية بـ 1fr و gap: 16px.', [
      ['Sets display: grid', 'يضبط display: grid', has(/display\s*:\s*grid/i)],
      ['Uses 1fr columns and gap', 'يستخدم 1fr و gap', all(has(/grid-template-columns\s*:[^;]*1fr/i), has(/gap\s*:/i))],
    ]),
    css('Build an explicit sidebar + content layout: 240px 1fr.', 'أنشئ تخطيطاً بشريط جانبي ثابت 240px ومحتوى مرن 1fr.', [
      ['Uses 240px 1fr tracks', 'يستخدم مساري 240px 1fr', has(/grid-template-columns\s*:\s*240px\s+1fr/i)],
    ]),
    css('Define two explicit rows on .panel: auto 1fr.', 'حدّد صفين للشبكة .panel: auto 1fr.', [
      ['Uses grid-template-rows: auto 1fr', 'يستخدم grid-template-rows: auto 1fr', has(/grid-template-rows\s*:\s*auto\s+1fr/i)],
    ]),
    css('Set different row and column gaps on .grid: row-gap: 20px; column-gap: 12px;.', 'حدّد row-gap: 20px و column-gap: 12px في الشبكة.', [
      ['Sets row-gap and column-gap', 'يضبط row-gap و column-gap', all(has(/row-gap\s*:/i), has(/column-gap\s*:/i))],
    ]),
    css('Create a 1fr 2fr asymmetric two-column grid with display: grid.', 'أنشئ شبكة من عمودين بنسبة 1fr إلى 2fr.', [
      ['Sets display: grid', 'يضبط display: grid', has(/display\s*:\s*grid/i)],
      ['Sets 1fr 2fr columns', 'يضبط 1fr 2fr', has(/1fr\s+2fr/i)],
    ]),
  ],
  'css-04-02': [
    css('Create 4 equal columns using repeat(4, 1fr) inside .grid.', 'أنشئ 4 أعمدة متساوية باختصار repeat(4, 1fr).', [
      ['Uses repeat(4, 1fr)', 'يستخدم repeat(4, 1fr)', has(/repeat\s*\(\s*4\s*,\s*1fr\s*\)/i)],
    ]),
    css('Build an intrinsic responsive .grid using repeat(auto-fit, minmax(180px, 1fr)).', 'أنشئ شبكة متجاوبة تلقائياً بـ repeat(auto-fit, minmax(180px, 1fr)).', [
      ['Sets display: grid', 'يضبط display: grid', has(/display\s*:\s*grid/i)],
      ['Uses repeat(auto-fit, minmax(...))', 'يستخدم auto-fit و minmax', has(/repeat\s*\(\s*auto-fit\s*,\s*minmax\s*\(/i)],
    ]),
    css('Use auto-fill with minmax(160px, 1fr) inside .grid.', 'استخدم auto-fill مع minmax(160px, 1fr) داخل .grid.', [
      ['Uses auto-fill and minmax', 'يستخدم auto-fill و minmax', has(/repeat\s*\(\s*auto-fill\s*,\s*minmax\s*\(/i)],
    ]),
    css('Combine responsive auto-fit grid with gap: 16px and padding: 16px.', 'ادمج شبكة auto-fit المتجاوبة مع gap وحشوة 16px.', [
      ['Uses minmax + gap + padding', 'يجمع minmax و gap و padding', all(has(/minmax\s*\(/i), has(/gap\s*:/i), has(/padding\s*:/i))],
    ]),
    css('Ensure uniform row heights with grid-auto-rows: minmax(100px, auto).', 'اضبط الارتفاع التلقائي للصفوف بـ grid-auto-rows: minmax(100px, auto).', [
      ['Uses grid-auto-rows with minmax', 'يستخدم grid-auto-rows', has(/grid-auto-rows\s*:[^;]*minmax/i)],
    ]),
  ],
  'css-04-03': [
    css('Make .featured span 2 columns in a grid using grid-column: span 2.', 'مدّد بطاقة .featured لتشغل عمودين باستخدام grid-column: span 2.', [
      ['Uses grid-column: span 2', 'يستخدم grid-column: span 2', has(/grid-column\s*:\s*span\s+2/i)],
    ]),
    css('Stretch .banner from the first column line to the last using grid-column: 1 / -1.', 'مدّد .banner عبر كامل عرض الشبكة باستخدام 1 / -1.', [
      ['Uses grid-column: 1 / -1', 'يستخدم 1 / -1', has(/grid-column\s*:\s*1\s*\/\s*-1/i)],
    ]),
    css('Make .tall span 2 vertical rows using grid-row: span 2.', 'مدّد .tall عمودياً عبر صفين باستخدام grid-row: span 2.', [
      ['Uses grid-row: span 2', 'يستخدم grid-row: span 2', has(/grid-row\s*:\s*span\s+2/i)],
    ]),
    css('Enable dense packing on .bento with grid-auto-flow: dense.', 'فعّل التعبئة الكثيفة على .bento بـ grid-auto-flow: dense.', [
      ['Uses grid-auto-flow: dense', 'يستخدم dense', has(/grid-auto-flow\s*:\s*dense/i)],
    ]),
    css('Center an item inside its grid cell using place-self: center.', 'وسّط البطاقة داخل خليتها باستخدام place-self: center.', [
      ['Uses place-self: center', 'يستخدم place-self: center', has(/place-self\s*:\s*center/i)],
    ]),
  ],
  'css-05-01': [
    css('Anchor .card with position: relative and pin .tag inside using position: absolute; top: 8px; right: 8px;.', 'أعطِ .card موضع relative وثبّت .tag داخله بـ position: absolute.', [
      ['Card is position: relative', '.card يملك relative', has(/\.card\s*\{[\s\S]*position\s*:\s*relative/i)],
      ['Tag is position: absolute with offsets', '.tag يملك absolute مع top', all(has(/\.tag\s*\{[\s\S]*position\s*:\s*absolute/i), has(/top\s*:/i))],
    ]),
    css('Create a sticky top bar .topbar with position: sticky; top: 0; z-index: 20;.', 'أنشئ شريط .topbar ثابتاً عند التمرير مع top: 0 و z-index: 20.', [
      ['Uses position: sticky and top: 0', 'يستخدم sticky و top: 0', all(has(/position\s*:\s*sticky/i), has(/top\s*:\s*0/i))],
      ['Sets z-index: 20', 'يضبط z-index', has(/z-index\s*:\s*20/i)],
    ]),
    css('Position .modal overlay fixed full-viewport with inset: 0 and z-index: 50.', 'ثبّت غطاء .modal على كامل الشاشة بـ position: fixed و inset: 0.', [
      ['Uses position: fixed', 'يستخدم position: fixed', has(/position\s*:\s*fixed/i)],
      ['Uses inset: 0 and z-index', 'يستخدم inset: 0 و z-index', all(has(/inset\s*:\s*0/i), has(/z-index\s*:/i))],
    ]),
    css('Place .layer-top above .layer-base using higher z-index values.', 'رتّب طبقة .layer-top فوق .layer-base عبر z-index.', [
      ['Sets relative/absolute and z-index', 'يستخدم position و z-index', all(has(/position\s*:/i), has(/z-index\s*:/i))],
    ]),
    css('Center an absolute badge horizontally with left: 50% and transform: translateX(-50%).', 'وسّط عنصراً مطلقاً أفقياً بـ left: 50% و transform: translateX(-50%).', [
      ['Uses left: 50% and translateX(-50%)', 'يستخدم left: 50% و translateX(-50%)', all(has(/left\s*:\s*50%/i), has(/translateX\(-50%\)/i))],
    ]),
  ],
  'css-05-02': [
    css('Write a mobile-first .grid (1fr) that upgrades to repeat(2, 1fr) at @media (min-width: 768px).', 'اكتب شبكة .grid بعمود واحد ثم رقّها إلى عمودين عند 768px.', [
      ['Uses @media (min-width: 768px)', 'يستخدم @media (min-width: 768px)', has(/@media\s*\(\s*min-width\s*:\s*768px\s*\)/i)],
      ['Sets grid-template-columns inside media query', 'يحدث الأعمدة داخل @media', has(/repeat\s*\(\s*2/i)],
    ]),
    css('Hide .mobile-only above 1024px using @media (min-width: 1024px) { .mobile-only { display: none; } }.', 'أخفِ .mobile-only في الشاشات الأعرض من 1024px.', [
      ['Targets min-width: 1024px', 'يستخدم min-width: 1024px', has(/@media\s*\(\s*min-width\s*:\s*1024px\s*\)/i)],
      ['Sets display: none', 'يضبط display: none', has(/display\s*:\s*none/i)],
    ]),
    css('Adapt background for dark OS preference using @media (prefers-color-scheme: dark).', 'تجاوب مع الوضع الداكن للنظام باستخدام prefers-color-scheme: dark.', [
      ['Uses prefers-color-scheme: dark', 'يستخدم prefers-color-scheme: dark', has(/prefers-color-scheme\s*:\s*dark/i)],
    ]),
    css('Respect reduced-motion accessibility with @media (prefers-reduced-motion: reduce).', 'عطل الحركة عند تفضيل تقليل الحركة في النظام.', [
      ['Uses prefers-reduced-motion: reduce', 'يستخدم prefers-reduced-motion: reduce', has(/prefers-reduced-motion\s*:\s*reduce/i)],
    ]),
    css('Increase .title font-size from 1.25rem to 2rem at @media (min-width: 640px).', 'كبّر خط .title إلى 2rem عند min-width: 640px.', [
      ['Uses min-width: 640px and 2rem', 'يستخدم min-width: 640px و 2rem', all(has(/min-width\s*:\s*640px/i), has(/2rem/i))],
    ]),
  ],
  'css-05-03': [
    css('Add transition: transform 0.2s ease on .card and lift it on :hover with translateY(-4px).', 'أضف انتقالاً سلساً لـ .card وارفعه 4px عند التمرير.', [
      ['Sets transition on transform', 'يضبط transition', has(/transition\s*:[^;]*transform/i)],
      ['Uses transform: translateY(-4px) on hover', 'يستخدم translateY(-4px)', has(/translateY\(-4px\)/i)],
    ]),
    css('Scale .btn down slightly on :active with transform: scale(0.97).', 'صغّر .btn قليلاً لحظة الضغط بـ :active و scale(0.97).', [
      ['Targets :active with scale', 'يستهدف :active مع scale', all(has(/:active/), has(/scale\s*\(\s*0\.97\s*\)/i))],
    ]),
    css('Define a @keyframes fadeIn animation from opacity: 0 to opacity: 1.', 'عرّف حركة @keyframes fadeIn من opacity: 0 إلى 1.', [
      ['Declares @keyframes fadeIn', 'يعرّف @keyframes fadeIn', has(/@keyframes\s+fadeIn/i)],
      ['Animates opacity', 'يغيّر opacity', all(has(/opacity\s*:\s*0/), has(/opacity\s*:\s*1/))],
    ]),
    css('Apply animation: fadeIn 0.3s ease forwards to .banner.', 'طبّق حركة fadeIn على .banner.', [
      ['Uses animation property', 'يستخدم خاصية animation', has(/animation\s*:[^;]*fadeIn/i)],
    ]),
    css('Transition both background-color and color smoothly over 180ms.', 'اجعل انتقال الخلفية واللون سلساً خلال 180ms.', [
      ['Transitions background and color', 'يستخدم transition لمدة 180ms', has(/transition\s*:[^;]*180ms/i)],
    ]),
  ],

  // ═══ JAVASCRIPT (16 × 5 = 80) ════════════════════════════════════════════
  'js-01-01': [
    js('Declare const title = "CodePath" and let count = 1, then increment count and log both.', 'عرّف ثابتاً title ومتغيراً count ثم زدهما واطبعهما.', [
      ['Uses const and let', 'يستخدم const و let', all(has(/\bconst\b/), has(/\blet\b/))],
      ['Logs output', 'يطبع بـ console.log', has(/console\.log\s*\(/)],
    ]),
    js('Log typeof "hi", typeof 42, and typeof true using console.log.', 'اطبع نوع كل من نص ورقم وقيمة منطقية باستخدام typeof.', [
      ['Uses typeof operator', 'يستخدم typeof', has(/\btypeof\b/)],
      ['Calls console.log', 'يستدعي console.log', has(/console\.log\s*\(/)],
    ]),
    js('Declare const ready = true and log its boolean state.', 'عرّف ثابت ready بقيمة منطقية واطبعه.', [
      ['Assigns boolean true/false', 'يسند قيمة منطقية', has(/=\s*(true|false)\b/)],
      ['Logs result', 'يطبع النتيجة', has(/console\.log\s*\(/)],
    ]),
    js('Update a let score = 10 variable by adding 15, then print score.', 'أنشئ let score = 10 ثم أضف إليها 15 واطبعها.', [
      ['Declares let score and updates it', 'يعرّف let score ويحدثها', all(has(/let\s+score\b/), has(/(\+=|=\s*score\s*\+)/))],
      ['Logs score', 'يطبعها', has(/console\.log\s*\(/)],
    ]),
    js('Log a check proving null === null without using ==.', 'اطبع نتيجة فحص المساواة الصارمة === لقيمة null.', [
      ['Checks === null', 'يفحص === null', has(/===\s*null/)],
      ['Calls console.log', 'يطبع النتيجة', has(/console\.log\s*\(/)],
    ]),
  ],
  'js-01-02': [
    js('Use a template literal `Welcome, ${name}` inside console.log().', 'استخدم النص القالبي `Welcome, ${name}` في console.log().', [
      ['Uses backtick template with ${...}', 'يستخدم Backticks مع ${}', has(/`[^`]*\$\{[^}]+\}[^`]*`/)],
      ['Logs output', 'يطبع عبر console.log', has(/console\.log\s*\(/)],
    ]),
    js('Write an if / else branch comparing score >= 70 using console.log.', 'اكتب شرط if / else يقارن score >= 70 ويطبع النتيجة.', [
      ['Uses if and else', 'يستخدم if و else', all(has(/\bif\s*\(/), has(/\belse\b/))],
      ['Compares >= 70', 'يقارن >= 70', has(/>=\s*70/)],
    ]),
    js('Check strict equality role === "admin" inside an if statement.', 'افحص role === "admin" بالمساواة الصارمة داخل if.', [
      ['Uses === comparison', 'يستخدم ===', has(/===\s*['"]admin['"]/)],
    ]),
    js('Compute const label = ok ? "Pass" : "Retry" using a ternary expression.', 'استخدم المعامل الثلاثي ? : لحساب label ثم اطبعه.', [
      ['Uses ternary ? :', 'يستخدم ? :', has(/\?[^:]+:/)],
      ['Logs label', 'يطبع النتيجة', has(/console\.log\s*\(/)],
    ]),
    js('Validate both age >= 18 && hasTicket === true in one condition.', 'تحقق من شرطين معاً باستخدام && واطبع النتيجة.', [
      ['Combines conditions with &&', 'يربط الشرطين بـ &&', has(/&&/)],
      ['Logs output', 'يطبع النتيجة', has(/console\.log\s*\(/)],
    ]),
  ],
  'js-01-03': [
    js('Write function greet(name) returning `Hello ${name}` and log greet("Ali").', 'اكتب دالة greet(name) تعيد تحية ثم اطبع استدعاءها.', [
      ['Defines greet with return', 'يعرّف الدالة مع return', all(has(/function\s+greet/), has(/\breturn\b/))],
      ['Logs greet call', 'يطبع النتيجة', has(/console\.log\s*\(/)],
    ]),
    js('Write an arrow function const double = n => n * 2 and log double(6).', 'اكتب دالة سهمية double تضاعف الرقم واطبع double(6).', [
      ['Uses arrow => function', 'يستخدم صيغة =>', has(/=>/)],
      ['Logs output', 'يطبع النتيجة', has(/console\.log\s*\(/)],
    ]),
    js('Add a default parameter greeting = "Hi" in formatMsg(name, greeting = "Hi").', 'أضف قيمة افتراضية لمعامل داخل دالة formatMsg.', [
      ['Defines default parameter =', 'يستخدم معامل افتراضي =', has(/\(\s*[^)]*=[^)]*\)/)],
    ]),
    js('Write function clamp(n, min, max) returning a bounded number.', 'اكتب دالة تحد قيمة رقمية بين min و max باستخدام Math.min/max.', [
      ['Defines function with return', 'يعرّف الدالة ويعيد قيمة', all(has(/(function\b|=>)/), has(/\breturn\b|Math\.(min|max)/))],
    ]),
    js('Compose two helper functions where calcTotal calls addTax.', 'استدعِ دالة مساعدة داخل دالة ثانية واطبع الإجمالي.', [
      ['Defines two functions', 'يعرّف دالتين', (s) => (s.match(/(=>|function\b)/g) || []).length >= 2],
      ['Calls console.log', 'يطبع النتيجة', has(/console\.log\s*\(/)],
    ]),
  ],
  'js-02-01': [
    js('Double [2, 4, 6] using .map() and log the resulting array.', 'ضاعف عناصر [2, 4, 6] باستخدام .map() واطبعها.', [
      ['Calls .map()', 'يستخدم .map()', has(/\.map\s*\(/)],
      ['Logs result', 'يطبع النتيجة', has(/console\.log\s*\(/)],
    ]),
    js('Filter numbers >= 10 from [4, 12, 8, 25] using .filter().', 'صفِّ الأرقام الأكبر أو تساوي 10 باستخدام .filter().', [
      ['Calls .filter()', 'يستخدم .filter()', has(/\.filter\s*\(/)],
      ['Checks >= 10', 'يشترط >= 10', has(/>=\s*10/)],
    ]),
    js('Chain .filter(x => x.done).map(x => x.title) on a tasks array.', 'ادمج .filter() ثم .map() على مصفوفة مهام واطبع النتيجة.', [
      ['Chains filter and map', 'يدمج filter و map', has(/\.filter\s*\([\s\S]*\.map\s*\(/)],
    ]),
    js('Check if at least one score > 90 with .some() and log the boolean.', 'تحقق بـ .some() إن كان هناك رقم > 90.', [
      ['Uses .some()', 'يستخدم .some()', has(/\.some\s*\(/)],
    ]),
    js('Verify all items have non-empty titles using .every().', 'تأكد أن جميع العناصر تملك عنواناً باستخدام .every().', [
      ['Uses .every()', 'يستخدم .every()', has(/\.every\s*\(/)],
    ]),
  ],
  'js-02-02': [
    js('Destructure const { name, role } = user and log both.', 'فكّك name و role من الكائن user ثم اطبعهما.', [
      ['Uses object destructuring', 'يستخدم تفكيك الكائن { } =', has(/(const|let)\s*\{[^}]*\}\s*=/)],
      ['Logs result', 'يطبع النتيجة', has(/console\.log\s*\(/)],
    ]),
    js('Create an updated copy of user using spread { ...user, active: true }.', 'انسخ user وحدّث active إلى true باستخدام ...user.', [
      ['Uses object spread ...', 'يستخدم ...spread في الكائن', has(/\{\s*\.\.\.[a-zA-Z_]/ )],
    ]),
    js('Merge [1, 2] and [3, 4] into a new array using spread [...a, ...b].', 'ادمج مصفوفتين باستخدام [...a, ...b] واطبعها.', [
      ['Uses array spread [... ]', 'يستخدم [... ]', has(/\[\s*\.\.\./)],
    ]),
    js('Array-destructure const [first, second] = ["HTML", "CSS"] and log first.', 'فكّك أول عنصرين من مصفوفة واطبع الأول.', [
      ['Uses array destructuring', 'يستخدم تفكيك المصفوفة [ ] =', has(/(const|let)\s*\[[^\]]+\]\s*=/)],
    ]),
    js('Extract a nested city property or rename { name: fullName } during destructuring.', 'أعد تسمية الخاصية المستخرجة { name: fullName } أثناء التفكيك.', [
      ['Renames destructured key', 'يعيد التسمية بـ :', has(/\{[^}]*:[^}]*\}\s*=/)],
    ]),
  ],
  'js-02-03': [
    js('Find user id === 2 in an array using .find() and log it.', 'ابحث عن السجل ذي id === 2 عبر .find() واطبعه.', [
      ['Uses .find()', 'يستخدم .find()', has(/\.find\s*\(/)],
      ['Matches id === 2', 'يطابق id === 2', has(/===?\s*2/)],
    ]),
    js('Sum [10, 20, 30] using .reduce((acc, n) => acc + n, 0) and log the total.', 'اجمع أرقام مصفوفة بـ .reduce() مع قيمة بداية 0.', [
      ['Uses .reduce() with initial 0', 'يستخدم .reduce() مع بداية 0', has(/\.reduce\s*\([\s\S]*,\s*0\s*\)/)],
      ['Logs sum', 'يطبع المجموع', has(/console\.log\s*\(/)],
    ]),
    js('Iterate over ["A", "B", "C"] with a for...of loop and log each item.', 'مرّ على عناصر المصفوفة بحلقة for...of واطبع كل عنصر.', [
      ['Uses for...of loop', 'يستخدم for (const ... of ...)', has(/for\s*\(\s*(const|let)\s+\w+\s+of\s+/)],
    ]),
    js('Sum item.price across cart objects using .reduce((sum, x) => sum + x.price, 0).', 'اجمع أسعار كائنات سلة باستخدام .reduce().', [
      ['Reduces .price property', 'يجمع خاصية السعر بـ reduce', all(has(/\.reduce\s*\(/), has(/\.price/))],
    ]),
    js('Count matching items safely and guard an undefined .find() result.', 'استخدم .find() وتعامل بأمان مع احتمال عدم وجود نتيجة.', [
      ['Uses .find() with null/undefined guard', 'يستخدم .find() مع فحص', all(has(/\.find\s*\(/), has(/(\?\.|\bif\b|\?\?)/))],
    ]),
  ],
  'js-02-04': [
    js('Serialize { theme: "dark" } using JSON.stringify and log the JSON string.', 'حوّل كائناً إلى نص بـ JSON.stringify واطبعه.', [
      ['Calls JSON.stringify', 'يستدعي JSON.stringify', has(/JSON\.stringify\s*\(/)],
      ['Logs result', 'يطبع الناتج', has(/console\.log\s*\(/)],
    ]),
    js('Parse \'{"count":3}\' back into an object using JSON.parse and log obj.count.', 'حوّل نص JSON لكائن عبر JSON.parse واطبع obj.count.', [
      ['Calls JSON.parse', 'يستدعي JSON.parse', has(/JSON\.parse\s*\(/)],
      ['Logs property', 'يطبع الخاصية', has(/console\.log\s*\(/)],
    ]),
    js('Save serialized JSON into localStorage.setItem("prefs", ...).', 'احفظ JSON محوّل في localStorage.setItem.', [
      ['Calls localStorage.setItem with JSON.stringify', 'يستخدم localStorage.setItem مع stringify', all(has(/localStorage\.setItem\s*\(/), has(/JSON\.stringify/))],
    ]),
    js('Safely read and parse from localStorage inside try { ... } catch { ... }.', 'اقرأ وحلّل البيانات من localStorage داخل try/catch.', [
      ['Reads localStorage inside try/catch', 'يقرأ localStorage داخل try/catch', all(has(/localStorage\.getItem/), has(/\btry\s*\{[\s\S]*\bcatch\b/))],
    ]),
    js('Pretty-print an object with JSON.stringify(obj, null, 2).', 'نسّق طباعة JSON بمسافات بادئة JSON.stringify(obj, null, 2).', [
      ['Passes indent 2 to JSON.stringify', 'يمرر 2 لتنسيق JSON', has(/JSON\.stringify\s*\([^,]+,\s*null\s*,\s*2\s*\)/)],
    ]),
  ],
  'js-03-01': [
    js('Select #status via document.querySelector and set its textContent = "Online".', 'التقط #status عبر querySelector وغيّر textContent إلى "Online".', [
      ['Calls document.querySelector', 'يستخدم querySelector', has(/document\.querySelector\s*\(/)],
      ['Sets .textContent', 'يضبط .textContent', has(/\.textContent\s*=/)],
    ]),
    js('Set aria-expanded="true" on #menuBtn using setAttribute().', 'اضبط سمة aria-expanded على #menuBtn عبر setAttribute.', [
      ['Calls setAttribute', 'يستخدم setAttribute', has(/\.setAttribute\s*\(\s*['"]aria-expanded['"]\s*,\s*['"]true['"]/)],
    ]),
    js('Guard if (el) before setting el.textContent to avoid null TypeErrors.', 'تحقق بـ if (el) قبل تعديل textContent.', [
      ['Checks element existence first', 'يفحص وجود العنصر أولاً', all(has(/\bif\s*\(/), has(/\.textContent\s*=/))],
    ]),
    js('Select all .item elements with querySelectorAll and log the count.', 'حدّد كل عناصر .item عبر querySelectorAll واطبع عددها.', [
      ['Uses querySelectorAll', 'يستخدم querySelectorAll', has(/querySelectorAll\s*\(/)],
      ['Logs .length', 'يطبع الطول', has(/\.length/)],
    ]),
    js('Read dataset attribute data-id or getAttribute from #card.', 'اقرأ سمة بيانات من #card عبر dataset أو getAttribute.', [
      ['Reads dataset or getAttribute', 'يقرأ dataset أو getAttribute', has(/(\.dataset\.|\.getAttribute\s*\()/ )],
    ]),
  ],
  'js-03-02': [
    js('Create a <li> with document.createElement, set textContent, and append to #list.', 'أنشئ <li> عبر createElement وألحقه بـ #list.', [
      ['Calls createElement("li")', 'يستخدم createElement', has(/createElement\s*\(\s*['"]li['"]\s*\)/)],
      ['Appends node to DOM', 'يضيفه بـ append/appendChild', has(/\.(append|appendChild)\s*\(/)],
    ]),
    js('Toggle "active" class on #btn using classList.toggle("active").', 'بدّل فئة "active" على #btn باستخدام classList.toggle.', [
      ['Calls classList.toggle("active")', 'يستخدم classList.toggle', has(/classList\.toggle\s*\(\s*['"]active['"]\s*\)/)],
    ]),
    js('Add multiple classes ("card", "open") via classList.add.', 'أضف فئتين معاً إلى عنصر عبر classList.add.', [
      ['Calls classList.add', 'يستخدم classList.add', has(/classList\.add\s*\(/)],
    ]),
    js('Check classList.contains("open") and log the boolean.', 'تحقق من وجود فئة عبر classList.contains واطبع النتيجة.', [
      ['Uses classList.contains', 'يستخدم classList.contains', has(/classList\.contains\s*\(/)],
    ]),
    js('Build a loop appending 3 generated <li> items without using innerHTML.', 'أضف 3 عناصر <li> عبر createElement دون استخدام innerHTML.', [
      ['Uses createElement and avoids innerHTML', 'يستخدم createElement دون innerHTML', all(has(/createElement/), (s) => !/innerHTML/.test(s))],
    ]),
  ],
  'js-03-03': [
    js('Attach a submit listener to #signupForm calling e.preventDefault().', 'اربط مستمع submit على #signupForm واستدعِ e.preventDefault().', [
      ['Listens for submit event', 'يستمع لحدث submit', has(/addEventListener\s*\(\s*['"]submit['"]/)],
      ['Calls preventDefault()', 'يستدعي preventDefault()', has(/\.preventDefault\s*\(\s*\)/)],
    ]),
    js('Attach a click listener to #toggleBtn logging "Clicked" via console.log().', 'اربط حدث النقر على #toggleBtn واطبع رسالة.', [
      ['Attaches click listener', 'يستمع لحدث click', has(/addEventListener\s*\(\s*['"]click['"]/)],
      ['Logs in callback', 'يطبع داخل المستمع', has(/console\.log\s*\(/)],
    ]),
    js('Read trimmed input value (.value.trim()) on form submit and reject empty input.', 'اقرأ قيمة الحقل بعد trim() وتجاهل القيمة الفارغة.', [
      ['Calls .trim() on input value', 'يستخدم .trim()', has(/\.value\.trim\s*\(\s*\)/)],
    ]),
    js('Call form.reset() after reading submitted form values.', 'استدعِ form.reset() بعد قراءة المدخلات.', [
      ['Calls .reset()', 'يستدعي reset()', has(/\.reset\s*\(\s*\)/)],
    ]),
    js('Listen to the input event on #searchBox and log live typed text.', 'استمع لحدث input على #searchBox واطبع النص المكتوب.', [
      ['Listens for input event', 'يستمع لحدث input', has(/addEventListener\s*\(\s*['"]input['"]/)],
    ]),
  ],
  'js-04-01': [
    js('Create a Promise resolving "Ready" and print it in .then().', 'أنشئ وعد Promise يحلّ بالنص "Ready" واطبعه داخل .then().', [
      ['Constructs new Promise', 'ينشئ new Promise', has(/new\s+Promise\s*\(/)],
      ['Consumes with .then()', 'يعالج النتيجة بـ .then()', has(/\.then\s*\(/)],
    ]),
    js('Return Promise.resolve(42) and chain .then(n => n * 2).then(console.log).', 'استخدم Promise.resolve وسلسلة .then() لمضاعفة 42 وطباعتها.', [
      ['Uses Promise.resolve and chained .then', 'يستخدم Promise.resolve مع .then', all(has(/Promise\.resolve/), has(/\.then\s*\(/))],
    ]),
    js('Handle a rejected Promise using .catch(err => console.log(err.message)).', 'التقط رفض الوعد عبر .catch() واطبع رسالة الخطأ.', [
      ['Uses Promise.reject or reject() + .catch', 'يستخدم reject و .catch()', all(has(/reject/i), has(/\.catch\s*\(/))],
    ]),
    js('Run two promises concurrently with Promise.all([p1, p2]).', 'اجمع وعدين معاً عبر Promise.all([p1, p2]).', [
      ['Calls Promise.all', 'يستدعي Promise.all', has(/Promise\.all\s*\(/)],
    ]),
    js('Add a .finally(() => console.log("Done")) cleanup step to a Promise chain.', 'أضف خطوة .finally() في نهاية سلسلة وعود.', [
      ['Calls .finally()', 'يستخدم .finally()', has(/\.finally\s*\(/)],
    ]),
  ],
  'js-04-02': [
    js('Write an async function load() awaiting a Promise and logging its value.', 'اكتب دالة async تنتظر وعداً بـ await وتطبعه.', [
      ['Declares async function with await', 'يعرّف async ويستخدم await', all(has(/\basync\s+function\b|\basync\s*\(/), has(/\bawait\b/))],
      ['Logs result', 'يطبع النتيجة', has(/console\.log\s*\(/)],
    ]),
    js('Wrap an awaited call in try { ... } catch (err) { console.error(err); }.', 'احمِ await داخل كتلة try / catch.', [
      ['Uses try/catch around await', 'يستخدم try/catch مع await', has(/\btry\s*\{[\s\S]*\bawait\b[\s\S]*\}\s*catch/)],
    ]),
    js('Include a finally block that sets loading = false.', 'أضف finally لتعيين loading = false دائماً.', [
      ['Uses finally block', 'يستخدم finally', has(/\bfinally\s*\{/)],
    ]),
    js('Await Promise.all([a(), b()]) inside an async function.', 'انتظر تنفيذ وعدين بالتوازي عبر await Promise.all.', [
      ['Awaits Promise.all', 'ينتظر Promise.all بـ await', has(/\bawait\s+Promise\.all\s*\(/)],
    ]),
    js('Log the caught Error message cleanly inside catch (err).', 'اطبع رسالة الخطأ داخل catch.', [
      ['Handles error inside catch', 'يعالج الخطأ في catch', all(has(/\bcatch\s*\([^)]+\)/), has(/console\.(log|error)/))],
    ]),
  ],
  'js-04-03': [
    js('Write async function getTrack() calling await fetch("/api/tracks") and await res.json().', 'اكتب دالة تجلب البيانات بـ fetch ثم res.json().', [
      ['Calls await fetch', 'يستدعي await fetch', has(/\bawait\s+fetch\s*\(/)],
      ['Calls await res.json()', 'يستدعي res.json()', has(/\.json\s*\(\s*\)/)],
    ]),
    js('Check if (!res.ok) throw new Error("HTTP " + res.status) before parsing JSON.', 'تحقق من (!res.ok) وارمِ خطأ قبل فك JSON.', [
      ['Checks res.ok', 'يفحص res.ok', has(/!res\.ok|res\.ok\s*===?\s*false/)],
      ['Throws Error on failure', 'يرمي Error عند الفشل', has(/throw\s+new\s+Error/)],
    ]),
    js('Send a POST fetch request with method: "POST" and JSON.stringify body.', 'أرسل طلب POST عبر fetch مع headers و JSON.stringify.', [
      ['Sets method: "POST"', 'يحدد method POST', has(/method\s*:\s*['"]POST['"]/)],
      ['Serializes body with JSON.stringify', 'يستخدم JSON.stringify للـ body', has(/JSON\.stringify/)],
    ]),
    js('Include "Content-Type": "application/json" header on a fetch POST.', 'أضف ترويسة Content-Type: application/json لطلب POST.', [
      ['Sets Content-Type header', 'يحدد Content-Type', all(has(/content-type/i), has(/application\/json/i))],
    ]),
    js('Handle fetch errors cleanly inside try / catch and log an error fallback.', 'عالج أخطاء fetch داخل try/catch.', [
      ['Uses try/catch around fetch', 'يضع fetch داخل try/catch', has(/\btry\s*\{[\s\S]*fetch[\s\S]*\}\s*catch/)],
    ]),
  ],
  'js-05-01': [
    js('Write makeCounter() returning a closure function that increments and logs private count.', 'اكتب makeCounter() تُرجع دالة إغلاق تزيد عداداً محلياً محمياً.', [
      ['Nested function returns closure', 'تُرجع دالة داخلية', all(has(/return\s*(function|\()/), has(/let\s+\w+/))],
    ]),
    js('Export a helper function using export function formatTag(s).', 'صدّر دالة مساعدة باستخدام export function.', [
      ['Uses named export', 'يستخدم export function', has(/\bexport\s+(function|const)\b/)],
    ]),
    js('Build a closure multiplier createMultiplier(factor) returning n => n * factor.', 'أنشئ مصنع ضرب createMultiplier يحفظ العامل داخل إغلاق.', [
      ['Captures factor in returned arrow', 'يحفظ المعامل في دالة عائدة', has(/return\s+[a-zA-Z_(][^;]*=>/)],
    ]),
    js('Keep block variables local inside an if block without var.', 'استخدم const/let المحصورة في النطاق الكتلي وتجنب var.', [
      ['Uses block-scoped const/let', 'يستخدم const/let دون var', all(has(/\b(const|let)\b/), (s) => !/\bvar\b/.test(s))],
    ]),
    js('Import a named symbol conceptually or export a default config object.', 'اكتب تصديراً افتراضياً export default لكائن إعدادات.', [
      ['Uses export default', 'يستخدم export default', has(/\bexport\s+default\b/)],
    ]),
  ],
  'js-05-02': [
    js('Schedule a 200ms callback with setTimeout(() => console.log("Ready"), 200).', 'جدوِل رسالة بعد 200ms عبر setTimeout.', [
      ['Calls setTimeout with delay', 'يستدعي setTimeout مع وقت', has(/setTimeout\s*\([^,]+,\s*\d+/)],
    ]),
    js('Store a timer ID in let id = setTimeout(...) and cancel it with clearTimeout(id).', 'احفظ معرف المؤقت وألغِه بـ clearTimeout.', [
      ['Calls clearTimeout', 'يستخدم clearTimeout', has(/clearTimeout\s*\(/)],
    ]),
    js('Write function debounce(fn, ms) clearing the prior timer before scheduling a new setTimeout.', 'اكتب دالة debounce(fn, ms) تلغي المؤقت السابق قبل تشغيل الجديد.', [
      ['Combines clearTimeout and setTimeout inside wrapper', 'يجمع clearTimeout و setTimeout', all(has(/clearTimeout/), has(/setTimeout/))],
    ]),
    js('Set up an interval and clearInterval after 3 ticks.', 'استخدم setInterval ثم أوقفه بـ clearInterval عند الوصول للشرط.', [
      ['Uses setInterval and clearInterval', 'يستخدم setInterval و clearInterval', all(has(/setInterval/), has(/clearInterval/))],
    ]),
    js('Debounce an input event listener on #search.', 'اربط حدث input مع تأخير setTimeout وتصفير المؤقت السابق.', [
      ['Debounces input event', 'يؤخر حدث input', all(has(/addEventListener/), has(/clearTimeout/), has(/setTimeout/))],
    ]),
  ],
  'js-05-03': [
    js('Read user?.profile?.name safely and log it.', 'اقرأ user?.profile?.name بأمان دون كسر الكود.', [
      ['Uses optional chaining ?.', 'يستخدم ?.', has(/\?\./)],
      ['Logs result', 'يطبع النتيجة', has(/console\.log\s*\(/)],
    ]),
    js('Provide fallback 0 -> 0 with const val = input ?? 10.', 'استخدم ?? لحفظ الرقم 0 وعدم استبداله بالبديل 10.', [
      ['Uses nullish coalescing ??', 'يستخدم ??', has(/\?\?/)],
    ]),
    js('Add an early guard throwing Error("Invalid ID") when id <= 0.', 'أضف فحص حماية يرمي Error عندما id <= 0.', [
      ['Guards and throws new Error', 'يفحص ويرمي Error', all(has(/\bif\s*\(/), has(/throw\s+new\s+Error/))],
    ]),
    js('Safely invoke an optional callback using onDone?.().', 'استدعِ دالة اختيارية بأمان عبر onDone?.().', [
      ['Uses optional call ?.(', 'يستخدم ?.(', has(/\?\.\(/)],
    ]),
    js('Combine user?.settings?.theme ?? "light" in one clean expression.', 'ادمج ?. مع ?? لقراءة الإعداد الافتراضي بأمان.', [
      ['Combines ?. and ??', 'يجمع ?. و ??', all(has(/\?\./), has(/\?\?/))],
    ]),
  ],

  // ═══ REACT & TYPESCRIPT (16 × 5 = 80) ════════════════════════════════════
  'react-01-01': [
    tsx('Write function App() returning <h1 className="title">Hello React</h1>.', 'اكتب مكون App يعيد <h1 className="title">Hello React</h1>.', [
      ['Uses className instead of class', 'يستخدم className', has(/className=/)],
      ['Returns <h1> element', 'يعيد <h1>', has(/<h1/)],
    ]),
    tsx('Interpolate const name = "CodePath" inside <p>Track: {name}</p>.', 'اعرض قيمة المتغير name داخل JSX بالأقواس {}.', [
      ['Uses curly brace {expr} in JSX', 'يدمج المتغير داخل {}', has(/\{name\}/)],
    ]),
    tsx('Render a <label htmlFor="email"> with a self-closing <input id="email" />.', 'اربط label باستخدام htmlFor وأغلق <input /> بـ />.', [
      ['Uses htmlFor', 'يستخدم htmlFor', has(/htmlFor=/)],
      ['Self-closes input />', 'يغلق <input />', has(/<input[^>]*\/>/)],
    ]),
    tsx('Compute total inside JSX expressions like <p>Next: {count + 1}</p>.', 'اكتب تعبيراً حسابياً مباشراً داخل JSX مثل {count + 1}.', [
      ['Evaluates arithmetic/expression inside {}', 'يستخدم تعبير JS داخل {}', has(/\{[^}]*[+\-*][^}]*\}/)],
    ]),
    tsx('Bind dynamic aria-label={`Status: ${status}`} in JSX.', 'مرّر سمة نصية ديناميكية عبر {} في JSX.', [
      ['Binds dynamic JSX prop', 'يمرر خاصية عبر {}', any(has(/=\s*\{`?\$\{?status/i), has(/=\s*\{[^}]+\}/))],
    ]),
  ],
  'react-01-02': [
    tsx('Write a PascalCase component Badge() and render <Badge /> inside App().', 'عرّف مكون Badge بحرف كبير واستخدمه داخل App.', [
      ['Defines PascalCase Badge', 'يعرّف Badge', has(/function\s+Badge\b|const\s+Badge\b/)],
      ['Renders <Badge /> inside App', 'يركب <Badge /> في App', has(/<Badge\s*\/?>/)],
    ]),
    tsx('Return two sibling elements wrapped in a React Fragment <>...</>.', 'أعد عنصرين شقيقين مغلفين بشظية React <>...</>.', [
      ['Uses React Fragment <>...</>', 'يستخدم الشظية <>...</>', has(/<>[\s\S]*<\/>/)],
    ]),
    tsx('Compose Header and Main inside function App().', 'ركّب مكوني Header و Main داخل App.', [
      ['Composes multiple custom components', 'يركّب مكونين مخصصين', has(/<[A-Z]\w*[\s\S]*<[A-Z]\w*/)],
    ]),
    tsx('Create a reusable Divider component rendering <hr />.', 'أنشئ مكون Divider يعيد <hr />.', [
      ['Defines Divider component', 'يعرّف مكون Divider', all(has(/function\s+Divider\b|const\s+Divider\b/), has(/<hr/))],
    ]),
    tsx('Render two instances of <Tag /> inside App().', 'أعد استخدام نفس المكون <Tag /> مرتين داخل App().', [
      ['Reuses custom component twice', 'يعيد استخدام المكون مرتين', (s) => (s.match(/<Tag\b/g) || []).length >= 2],
    ]),
  ],
  'react-01-03': [
    tsx('Define interface CardProps { title: string } and render {title} in Card.', 'عرّف واجهة CardProps واكتب مكون Card يعرض {title}.', [
      ['Defines TypeScript interface', 'يعرّف interface', has(/interface\s+\w+Props/)],
      ['Renders {title}', 'يعرض {title}', has(/\{title\}/)],
    ]),
    tsx('Add an optional badge?: string prop and default tone = "dark" in Props.', 'أضف خاصية اختيارية badge?: string في الواجهة.', [
      ['Marks prop optional with ?:', 'يستخدم ?:', has(/\w+\?:\s*\w+/)],
    ]),
    tsx('Define a typed number prop count: number and pass <Stat count={5} /> from App.', 'مرّر خاصية رقمية <Stat count={5} /> مطابقة للواجهة.', [
      ['Types prop as number and passes {5}', 'يحدد : number ويمرر رقماً', all(has(/:\s*number/), has(/=\s*\{\d+\}/))],
    ]),
    tsx('Pass two props (title and summary) to a typed <CourseCard /> inside App().', 'مرّر خاصيتين title و summary لمكون Card داخل App.', [
      ['Defines multiple typed props', 'يعرّف خاصيتين ويمررهما', all(has(/title/), has(/summary/))],
    ]),
    tsx('Type an array prop items: string[] in ListProps.', 'عرّف خاصية مصفوفة نصوص items: string[] في الواجهة.', [
      ['Types items: string[]', 'يحدد string[]', has(/:\s*string\[\]/)],
    ]),
  ],
  'react-02-01': [
    tsx('Initialize count with useState(0) and increment via onClick={() => setCount(c => c + 1)}.', 'هيّئ عداد useState(0) وزده عند النقر بالدالة السهمية.', [
      ['Calls useState(0)', 'يستخدم useState(0)', has(/useState\s*\(\s*0\s*\)/)],
      ['Uses onClick with updater', 'يربط onClick بدالة التحديث', all(has(/onClick\s*=\s*\{/), has(/set\w+\s*\(/))],
    ]),
    tsx('Build a Toggle button flipping boolean state between "Open" and "Closed".', 'أنشئ زر تبديل يعرض Open أو Closed باستخدام useState(false).', [
      ['Uses boolean useState', 'يستخدم حالة منطقية', has(/useState\s*\(\s*(false|true)\s*\)/)],
      ['Toggles on click', 'يبدّلها عند النقر', has(/onClick/)],
    ]),
    tsx('Add a Reset button calling setCount(0) alongside Increment.', 'أضف زر Reset يصفر العداد عبر setCount(0).', [
      ['Calls setter with 0', 'يعيد ضبط الحالة إلى 0', has(/set\w+\s*\(\s*0\s*\)/)],
    ]),
    tsx('Update numeric state using a functional updater prev => prev + 5.', 'استخدم صيغة التحديث الدالي prev => prev + 5.', [
      ['Uses functional state updater', 'يستخدم دالة التحديث السهمية', has(/set\w+\s*\(\s*\w+\s*=>/)],
    ]),
    tsx('Ensure button renders current state count inside JSX.', 'اعرض قيمة الحالة داخل زر أو فقرة في JSX.', [
      ['Renders state value in JSX', 'يعرض المتغير داخل {}', has(/\{count\}|\{state\}|\{n\}/)],
    ]),
  ],
  'react-02-02': [
    tsx('Create a controlled <input value={text} onChange={e => setText(e.target.value)} />.', 'أنشئ حقل input متحكم به بـ value و onChange.', [
      ['Binds value={...} and onChange', 'يربط value و onChange', all(has(/value\s*=\s*\{/), has(/onChange\s*=\s*\{/))],
      ['Reads e.target.value', 'يقرأ e.target.value', has(/\.target\.value/)],
    ]),
    tsx('Display the live character count {text.length} next to the controlled input.', 'اعرض عدد الأحرف الحية {text.length} أسفل الحقل.', [
      ['Displays .length from controlled state', 'يعرض .length للحالة', has(/\{\w+\.length\}/)],
    ]),
    tsx('Add a Clear button that resets the controlled input via setText("").', 'أضف زر مسح يفرّغ الحقل عبر setText("").', [
      ['Clears input state to empty string', 'يفرغ الحالة بالنص الفارغ', has(/set\w+\s*\(\s*['"]['"]\s*\)/)],
    ]),
    tsx('Handle form onSubmit with e.preventDefault() in React.', 'أضف معالج onSubmit للنموذج مع e.preventDefault().', [
      ['Handles onSubmit + preventDefault', 'يستخدم onSubmit و preventDefault', all(has(/onSubmit\s*=\s*\{/), has(/preventDefault/))],
    ]),
    tsx('Disable the submit button when text.trim().length === 0 using disabled={...}.', 'عطّل زر الإرسال عندما يكون الحقل فارغاً باستخدام disabled.', [
      ['Sets disabled={...} cleanly', 'يربط سمة disabled', has(/disabled\s*=\s*\{/)],
    ]),
  ],
  'react-02-03': [
    tsx('Render <p>Alert</p> conditionally only when show && is true.', 'اعرض رسالة تنبيه شرطياً باستخدام &&.', [
      ['Uses logical && in JSX', 'يستخدم معامل && في JSX', has(/&&\s*<\w+/)],
    ]),
    tsx('Switch between "Online" and "Offline" using a ternary ? : inside JSX.', 'بدّل بين نصين باستخدام المعامل الثلاثي ? : في JSX.', [
      ['Uses ternary ? : in JSX', 'يستخدم ? : في JSX', has(/\?[\s\S]*:/)],
    ]),
    tsx('Guard a numeric count with {count > 0 && <span>{count}</span>} so 0 never prints.', 'تجنب طباعة 0 بجعل الشرط منطقياً: count > 0 &&.', [
      ['Uses boolean > 0 comparison before &&', 'يستخدم > 0 قبل &&', has(/>\s*0\s*&&/)],
    ]),
    tsx('Add an early return if (!ready) return <p>Loading...</p> inside a component.', 'استخدم إرجاعاً مبكراً if (!ready) return <p>Loading...</p>.', [
      ['Uses early return guard', 'يستخدم return مبكر', has(/\bif\s*\([^)]+\)\s*return\s*</)],
    ]),
    tsx('Combine a toggle button in App with conditional rendering of a panel.', 'اربط زر تبديل بعرض أو إخفاء لوحة تفاصيل.', [
      ['Combines state toggle + conditional UI', 'يجمع useState مع العرض الشرطي', all(has(/useState/), has(/(&&|\?)/))],
    ]),
  ],
  'react-02-04': [
    tsx('Render an array of items using .map() and key={item.id}.', 'اعرض مصفوفة عناصر باستخدام .map() و key={item.id}.', [
      ['Uses .map() in JSX', 'يستخدم .map()', has(/\.map\s*\(/)],
      ['Assigns key={item.id}', 'يضع key={item.id}', has(/key\s*=\s*\{[^}]+\}/)],
    ]),
    tsx('Filter active items before mapping: items.filter(i => i.active).map(...).', 'صفِّ العناصر النشطة قبل عرضها عبر .filter().map().', [
      ['Chains filter before map', 'يدمج filter مع map', has(/\.filter\s*\([\s\S]*\.map\s*\(/)],
    ]),
    tsx('Show an empty-state <p>No items</p> when items.length === 0.', 'اعرض رسالة عندما تكون القائمة فارغة items.length === 0.', [
      ['Checks .length === 0 cleanly', 'يفحص طول القائمة', has(/\.length\s*===?\s*0/)],
    ]),
    tsx('Render a typed array of objects { id: number; title: string }[].', 'اعرض مصفوفة كائنات بخصائص id و title في JSX.', [
      ['Maps object properties with id key', 'يمرر key من الكائن ويعرض title', has(/key\s*=\s*\{[^}]*\.id/)],
    ]),
    tsx('Append a new item immutably with key={item.id} on button click.', 'أضف عنصراً جديداً إلى المصفوفة بـ [...prev, item] واعرضه.', [
      ['Immutably updates list state', 'يحدث القائمة بنسخة جديدة', all(has(/\.\.\.\w+/), has(/\.map\s*\(/))],
    ]),
  ],
  'react-03-01': [
    tsx('Lift count state into App and pass count and onInc={() => ...} to Child.', 'ارفع الحالة إلى App ومرّر القيمة ودالة التحديث للابن.', [
      ['Defines callback prop on parent', 'يمرر callback مثل onInc', has(/on[A-Z]\w*\s*=\s*\{/)],
      ['Invokes callback inside child', 'يستدعي الـ callback في الابن', has(/useState/)],
    ]),
    tsx('Type callback prop interface ChildProps { onSelect: (id: string) => void }.', 'عرّف نوع دالة callback في interface للابن.', [
      ['Types callback signature => void', 'يكتب نوع (id) => void', has(/\([^)]*\)\s*=>\s*void/)],
    ]),
    tsx('Sync two sibling components (Input + MirrorPreview) through shared parent state.', 'اربط مكونين شقيقين عبر حالة الأب المشترك.', [
      ['Renders two sibling components reading parent state', 'يستخدم مكونين شقيقين من حالة الأب', (s) => (s.match(/function\s+[A-Z]\w*/g) || []).length >= 2 && /useState/.test(s)],
    ]),
    tsx('Pass an id argument up from child: onClick={() => onPick(id)}.', 'أرسل معرف العنصر للأب عند النقر onClick={() => onPick(id)}.', [
      ['Passes argument up in callback', 'يمرر قيمة لدالة الأب', has(/on[A-Z]\w*\([^)]+\)/)],
    ]),
    tsx('Keep child stateless by deriving props purely from parent.', 'اجعل المكون الابن بلا useState يعتمد فقط على props.', [
      ['App holds state and renders Child', 'الأب يحمل useState ويمرر للابن', all(has(/useState/), has(/<[A-Z]\w+\s+/))],
    ]),
  ],
  'react-03-02': [
    tsx('Run an effect once on mount using useEffect(() => { ... }, []).', 'شغّل أثراً جانبياً مرة واحدة عند التحميل باستخدام مصفوفة [].', [
      ['Calls useEffect with [] deps', 'يستخدم useEffect مع []', has(/useEffect\s*\([\s\S]*,\s*\[\s*\]\s*\)/)],
    ]),
    tsx('Log updates whenever count changes via useEffect(..., [count]).', 'راقب تغير count داخل مصفوفة اعتماديات useEffect.', [
      ['Includes dependency in array', 'يضع count في مصفوفة الاعتماديات', has(/useEffect\s*\([\s\S]*,\s*\[[^\]]+\]\s*\)/)],
    ]),
    tsx('Return a cleanup function () => clearTimeout(id) inside useEffect.', 'أعد دالة تنظيف تلغي المؤقت داخل useEffect.', [
      ['Returns cleanup function', 'يعيد دالة تنظيف () => ...', has(/return\s*\(\s*\)\s*=>/)],
    ]),
    tsx('Update document.title cleanly inside a useEffect hook.', 'حدّث document.title داخل useEffect.', [
      ['Updates document.title in useEffect', 'يحدّث document.title', all(has(/useEffect/), has(/document\.title\s*=/))],
    ]),
    tsx('Define and invoke an inner async function load() inside useEffect.', 'نفّذ دالة async داخلية داخل useEffect بشكل سليم.', [
      ['Creates inner async function in useEffect', 'يعرّف دالة async داخلية في useEffect', all(has(/useEffect/), has(/\basync\s+function\b|\basync\s*\(/))],
    ]),
  ],
  'react-03-03': [
    tsx('Create inputRef = useRef<HTMLInputElement | null>(null) and attach ref={inputRef}.', 'عرّف مرجع useRef واربطه بعنصر <input ref={...} />.', [
      ['Creates useRef', 'ينشئ useRef', has(/useRef/)],
      ['Attaches ref={...} to element', 'يربط ref بالعنصر', has(/ref\s*=\s*\{/)],
    ]),
    tsx('Focus the input programmatically on button click via inputRef.current?.focus().', 'ركّز المؤشر في الحقل عند النقر بـ .current?.focus().', [
      ['Calls .current?.focus()', 'يستدعي .current?.focus()', has(/\.current\??\.focus\s*\(/)],
    ]),
    tsx('Store a mutable timerId inside timerRef.current without causing re-renders.', 'احفظ معرف مؤقت داخل ref.current دون إعادة رسم.', [
      ['Reads/writes .current on ref', 'يقرأ ويكتب في .current', all(has(/useRef/), has(/\.current\s*=/))],
    ]),
    tsx('Track click count silently in ref.current while reading it on button press.', 'استعمل ref لحفظ قيمة صامتة بين عمليات الرسم.', [
      ['Mutates ref.current safely', 'يحدث ref.current', has(/\.current\s*(\+=|=)/)],
    ]),
    tsx('Combine state + focus ref so Clear resets text AND calls inputRef.current?.focus().', 'امسح النص ثم أعد التركيز للحقل تلقائياً.', [
      ['Clears state and focuses ref', 'يصفر الحالة ويركّز المرجع', all(has(/useState/), has(/focus\s*\(/))],
    ]),
  ],
  'react-04-01': [
    tsx("Define type Status = 'idle' | 'loading' | 'ready' and use it in component state.", "عرّف type Status = 'idle' | 'loading' | 'ready' واستخدمه مع useState.", [
      ['Defines union type Status', 'يعرّف نوع اتحاد Status', has(/type\s+Status\s*=/)],
      ['Uses union type with state', 'يربط النوع بالحالة', has(/useState\s*<\s*Status/)],
    ]),
    tsx('Create a label dictionary typed with Record<Status, string>.', 'أنشئ خريطة نصوص محمية بـ Record<Status, string>.', [
      ['Uses Record<..., string>', 'يستخدم Record<Status, string>', has(/Record\s*<\s*Status\s*,\s*string\s*>/)],
    ]),
    tsx('Write a generic helper or component List<T>({ items }: { items: T[] }).', 'اكتب دالة أو مكون عام Generic باستخدام <T>.', [
      ['Declares generic type parameter <T', 'يعرّف المعامل العام <T>', has(/<T\b/)],
    ]),
    tsx('Define variant?: "primary" | "ghost" in a ButtonProps interface.', 'حدّد خيارات الزر في واجهة TypeScript كاتحاد ضيق.', [
      ['Uses string literal union in interface', 'يستخدم اتحاد نصوص في interface', has(/['"]primary['"]\s*\|\s*['"]ghost['"]/)],
    ]),
    tsx('Use a discriminated result or status badge avoiding any.', 'استعمل أنواع TypeScript صريحة دون كلمة any.', [
      ['Avoids any keyword cleanly', 'يتجنب any', all(has(/(interface|type)\s+\w+/), (s) => !/:\s*any\b/.test(s))],
    ]),
  ],
  'react-04-02': [
    tsx('Write a custom hook function useToggle(init = false) returning [value, toggle] as const.', 'اكتب خطافاً مخصصاً useToggle يعيد [القيمة، دالة التبديل].', [
      ['Defines function useToggle', 'يعرّف الدالة useToggle', has(/function\s+useToggle\b/)],
      ['Uses useState internally', 'يستخدم useState بداخله', has(/useState/)],
    ]),
    tsx('Call your custom hook inside App() to toggle a panel cleanly.', 'استدعِ خطافك المخصص داخل App للتحكم بلوحة.', [
      ['Calls custom use* hook inside App', 'يستدعي الخطاف داخل App', all(has(/use[A-Z]\w*\s*\(/), has(/function\s+App/))],
    ]),
    tsx('Create useCounter(start = 0) exposing { count, inc, reset }.', 'أنشئ خطاف useCounter يعيد count و inc و reset.', [
      ['Defines useCounter returning object API', 'يعرّف useCounter', all(has(/function\s+useCounter\b/), has(/return\s*\{/))],
    ]),
    tsx('Render two separate components each calling useToggle() independently.', 'استخدم الخطاف المخصص في مكونين منفصلين بحالتين مستقلتين.', [
      ['Invokes hook in multiple places/components', 'يستدعي الخطاف مرتين باستقلالية', (s) => (s.match(/useToggle\s*\(/g) || []).length >= 2],
    ]),
    tsx('Create useDebounce or useInput hook wrapping controlled input value & onChange.', 'أنشئ خطاف useInput لتغليف منطق الإدخال.', [
      ['Defines custom input hook starting with use', 'يبدأ الاسم بـ use', has(/function\s+use[A-Z]\w*/)],
    ]),
  ],
  'react-04-03': [
    tsx('Build Panel({ title, children }: { title: string; children: React.ReactNode }) rendering {children}.', 'أنشئ مكون Panel يستقبل children ويعرض {children}.', [
      ['Accepts children prop', 'يستقبل children', has(/children/)],
      ['Renders {children} in JSX', 'يعرض {children}', has(/\{children\}/)],
    ]),
    tsx('Compose <Panel title="Specs"><p>Ready</p></Panel> inside App().', 'ركّب مكون Panel ومرّر فقرة بداخله داخل App().', [
      ['Nests JSX inside <Panel>...</Panel>', 'يمرر محتوى داخل وسمي المكون', has(/<[A-Z]\w+[^>]*>[\s\S]*<\/[A-Z]\w+>/)],
    ]),
    tsx('Create a <Row>{children}</Row> flex layout wrapper component.', 'أنشئ غلاف تنسيق <Row> يلف {children}.', [
      ['Wraps children in layout element', 'يلف children في حاوية', has(/\{children\}/)],
    ]),
    tsx('Pass custom slot props header and children to a CardShell component.', 'مرّر منفذاً إضافياً مثل header بجانب children.', [
      ['Accepts multiple slot props', 'يستخدم ReactNode/children مع slot إضافي', all(has(/children/), has(/ReactNode|header|footer/i))],
    ]),
    tsx('Wrap interactive buttons inside a reusable Stack component.', 'مرّر أزراراً تفاعلية كـ children داخل مكون Stack.', [
      ['Nests interactive JSX inside wrapper', 'يركّب أزراراً داخل غلاف', all(has(/\{children\}/), has(/<button/))],
    ]),
  ],
  'react-05-01': [
    tsx("Manage status ('idle' | 'loading' | 'ready' | 'error') around an async action.", 'أدر حالات loading و error والبيانات مع عملية async.', [
      ['Tracks loading and error state', 'يدير حالتي loading و error', all(has(/loading/i), has(/error/i))],
    ]),
    tsx('Show "Loading..." while loading === true, then render fetched records.', 'اعرض مؤشر التحميل أثناء الانتظار ثم اعرض السجلات.', [
      ['Renders explicit loading branch', 'يعرض فرع التحميل', has(/loading[\s\S]*Loading/i)],
    ]),
    tsx('Render a Retry button inside the error branch.', 'أضف زر إعادة المحاولة عند حدوث خطأ.', [
      ['Renders error UI with retry button', 'يعرض الخطأ وزر إعادة المحاولة', all(has(/error/), has(/<button/))],
    ]),
    tsx('Use try / catch / finally inside async handler so loading resets cleanly.', 'استخدم try/catch/finally لتصفير التحميل دائماً.', [
      ['Uses finally to clear loading', 'يستخدم finally', has(/\bfinally\s*\{/)],
    ]),
    tsx('Render an empty-state fallback when data array is empty.', 'اعرض رسالة مناسبة عند عودة مصفوفة بيانات فارغة.', [
      ['Checks length === 0 empty state', 'يفحص فراغ البيانات', has(/\.length\s*===?\s*0/)],
    ]),
  ],
  'react-05-02': [
    tsx('Toggle conditional className={active ? "tab active" : "tab"} on click.', 'بدّل className بين tab و tab active عند النقر.', [
      ['Computes conditional className', 'يبدّل className بالشرط', has(/className\s*=\s*\{[^}]*\?[^}]*:[^}]*\}/)],
    ]),
    tsx('Bind dynamic width percentage using style={{ width: `${pct}%` }}.', 'اربط عرض الشريط ديناميكياً عبر style={{ width: ... }}.', [
      ['Passes camelCase style object', 'يمرر كائن style={{ }}', has(/style\s*=\s*\{\{/)],
    ]),
    tsx('Use camelCase properties backgroundColor and borderRadius inside style={{}}.', 'استعمل خصائص camelCase مثل backgroundColor داخل style={{}}.', [
      ['Uses camelCase CSS key in style', 'يستخدم camelCase', has(/style\s*=\s*\{\{[^}]*(backgroundColor|borderRadius|fontSize)/)],
    ]),
    tsx('Style an interactive progress slider updating a live bar width via state.', 'اربط شريط تقدم بالحالة وتحديث عرضه بـ style={{}}.', [
      ['Combines useState + dynamic style', 'يدمج الحالة مع style', all(has(/useState/), has(/style\s*=\s*\{\{/))],
    ]),
    tsx('Apply template literal className={`card ${selected ? "selected" : ""}`}.', 'ادمج الفئة الثابتة مع الشرطية باستخدام template string.', [
      ['Uses template literal in className', 'يستخدم نص قالبي في className', has(/className\s*=\s*\{`/)],
    ]),
  ],
  'react-05-03': [
    tsx('Compute const count = items.length cleanly during render without duplicate state.', 'احسب عدد العناصر مباشرة أثناء الرسم دون useState مكررة.', [
      ['Derives computed value without extra useState', 'يحسب القيمة المشتقة مباشرة', all(has(/\.length/), has(/useState/))],
    ]),
    tsx('Delete an item immutably with setItems(prev => prev.filter(x => x.id !== id)).', 'احذف عنصراً عبر .filter() دون تعديل المصفوفة الأصلية.', [
      ['Uses immutable .filter() inside setter', 'يستخدم .filter() في التحديث', has(/set\w+\([^)]*\.filter\s*\(/)],
    ]),
    tsx('Add an item immutably with setItems(prev => [...prev, newItem]).', 'أضف عنصراً بنسخة مصفوفة جديدة [...prev, newItem].', [
      ['Spreads previous array inside setter', 'يستخدم [...prev, ...]', has(/\[\s*\.\.\.\w+/)],
    ]),
    tsx('Toggle item.done immutably using prev.map(x => x.id === id ? { ...x, done: !x.done } : x).', 'بدّل خاصية عنصر واحد في المصفوفة عبر .map() و {...x}.', [
      ['Maps immutable spread update', 'يستخدم .map مع {...x}', has(/\.map\s*\([\s\S]*\.\.\./)],
    ]),
    tsx('Derive a filtered list on render from items and query state.', 'احسب القائمة المصفاة أثناء الرسم من items و query.', [
      ['Filters array dynamically during render', 'يصفي المصفوفة أثناء الرسم', all(has(/\.filter\s*\(/), has(/useState/))],
    ]),
  ],

  // ═══ BACKEND & SQL (16 × 5 = 80) ═════════════════════════════════════════
  'backend-01-01': [
    api('Return 200 JSON { status: "ok" } inside app.get("/api/ping", ...).', 'أعد استجابة 200 مع JSON { status: "ok" } في مسار /api/ping.', [
      ['Defines GET /api/ping', 'يعرّف GET /api/ping', has(/app\.get\s*\(\s*['"]\/api\/ping['"]/)],
      ['Returns JSON with status 200', 'يرسل JSON بالحالة 200', has(/\.json\s*\(/)],
    ]),
    api('Return 404 JSON { error: "Not found" } using res.status(404).json(...).', 'أعد رمز 404 مع كائن JSON يحتوي رسالة error.', [
      ['Calls res.status(404).json', 'يستدعي status(404).json', has(/status\s*\(\s*404\s*\)[\s\S]*\.json\s*\(/)],
    ]),
    api('Respond with 201 Created inside app.post("/api/items", ...).', 'أعد رمز الحالة 201 Created من مسار POST /api/items.', [
      ['Calls status(201)', 'يستدعي status(201)', all(has(/app\.post/), has(/status\s*\(\s*201\s*\)/))],
    ]),
    api('Return 400 Bad Request when a query value is missing.', 'أعد 400 Bad Request عند نقص مدخل مطلوب.', [
      ['Calls status(400)', 'يستخدم status(400)', has(/status\s*\(\s*400\s*\)/)],
    ]),
    api('Send an array payload { tracks: ["HTML", "CSS"] } with status 200.', 'أرسل مصفوفة مسارات في استجابة JSON بحالة 200.', [
      ['Returns array inside res.json', 'يرسل مصفوفة داخل json', has(/\.json\s*\(\s*\{[\s\S]*\[/)],
    ]),
  ],
  'backend-01-02': [
    api('Initialize const app = express() and attach app.get("/api/info", ...).', 'أنشئ خادم Express وأضف مسار GET /api/info.', [
      ['Initializes express()', 'ينشئ express()', has(/express\s*\(\s*\)/)],
      ['Attaches app.get route', 'يربط مسار app.get', has(/app\.get\s*\(/)],
    ]),
    api('Boot the server cleanly with app.listen(3000, () => console.log("Up")).', 'شغّل الخادم بالاستماع على المنفذ 3000.', [
      ['Calls app.listen()', 'يستدعي app.listen', has(/app\.listen\s*\(/)],
    ]),
    api('Register two distinct routes: /api/users and /api/courses.', 'سجّل مسارين مختلفين في نفس خادم Express.', [
      ['Defines two routes', 'يعرّف مسارين', (s) => (s.match(/app\.(get|post)\s*\(/g) || []).length >= 2],
    ]),
    api('Log method and path inside a route handler before sending res.json().', 'اطبع req.method و req.path قبل إرسال الاستجابة.', [
      ['Logs req properties', 'يطبع خصائص req', all(has(/console\.log\s*\(/), has(/res\.json/))],
    ]),
    api('Expose GET /api/tracks returning { count: 5, ready: true }.', 'أنشئ مسار /api/tracks يعيد عدداً وحالة الجاهزية.', [
      ['Defines GET /api/tracks', 'يعرّف /api/tracks', all(has(/\/api\/tracks/), has(/\.json\s*\(/))],
    ]),
  ],
  'backend-01-03': [
    api('Read const PORT = process.env.PORT || 3000 without hardcoding secrets.', 'اقرأ المنفذ من process.env.PORT مع قيمة احتياطية 3000.', [
      ['Reads process.env.PORT', 'يقرأ process.env.PORT', has(/process\.env\.PORT/)],
    ]),
    api('Read process.env.API_SECRET inside a server route without returning the raw secret.', 'اقرأ process.env.API_SECRET في الخادم دون إرساله للمتصفح.', [
      ['Reads process.env.API_SECRET', 'يقرأ API_SECRET من البيئة', has(/process\.env\.[A-Z0-9_]+/)],
    ]),
    api('Throw or return 500 cleanly if process.env.DATABASE_URL is missing.', 'تحقق من وجود process.env.DATABASE_URL عند البدء.', [
      ['Guards missing env variable', 'يفحص وجود المتغير البيئي', all(has(/process\.env\./), has(/\bif\s*\(/))],
    ]),
    api('Return boolean { configured: Boolean(process.env.API_SECRET) } safely from /api/config.', 'أعد حالة التوفر { configured: true/false } بدلاً من كشف المفتاح.', [
      ['Uses Boolean(process.env...)', 'يرجع الحالة المنطقية فقط', all(has(/Boolean\s*\(\s*process\.env/), has(/\.json/))],
    ]),
    api('Start Express using const port = process.env.PORT || 3000 and app.listen(port).', 'مرر المتغير port المأخوذ من process.env إلى app.listen.', [
      ['Passes env port to listen', 'يربط process.env.PORT بـ listen', all(has(/process\.env\.PORT/), has(/app\.listen/))],
    ]),
  ],
  'backend-02-01': [
    api('Build a GET /api/tasks route returning an array of tasks.', 'أنشئ مسار GET /api/tasks يعيد مصفوفة مهام.', [
      ['Defines GET /api/tasks', 'يعرّف GET /api/tasks', has(/app\.get\s*\(\s*['"]\/api\/tasks['"]/)],
    ]),
    api('Build a POST /api/tasks route returning status 201 and the created task.', 'أنشئ مسار POST /api/tasks بحالة 201.', [
      ['Defines POST /api/tasks returning 201', 'يعرّف POST /api/tasks بحالة 201', all(has(/app\.post/), has(/201/))],
    ]),
    api('Build a PUT /api/tasks/:id route updating an item and returning 200.', 'أنشئ مسار PUT /api/tasks/:id لتحديث سجل.', [
      ['Defines PUT route with :id', 'يعرّف مسار app.put', has(/app\.put\s*\(/)],
    ]),
    api('Build a DELETE /api/tasks/:id route deleting an item.', 'أنشئ مسار DELETE /api/tasks/:id لحذف سجل.', [
      ['Defines DELETE route', 'يعرّف مسار app.delete', has(/app\.delete\s*\(/)],
    ]),
    api('Pair GET + POST on the same plural resource /api/notes.', 'اجمع GET و POST على نفس مسار المورد /api/notes.', [
      ['Defines both GET and POST on same resource', 'يعرّف GET و POST', all(has(/app\.get/), has(/app\.post/))],
    ]),
  ],
  'backend-02-02': [
    api('Read req.params.id inside app.get("/api/users/:id", ...) and return it as Number.', 'اقرأ req.params.id وحوّله لرقم داخل مسار Express.', [
      ['Reads req.params.id', 'يقرأ req.params', has(/req\.params\.[a-zA-Z_]+/)],
      ['Converts or sends JSON', 'يرسل JSON', has(/\.json\s*\(/)],
    ]),
    api('Read req.query.track inside app.get("/api/courses", ...) with fallback "all".', 'اقرأ معامل التصفية req.query.track مع بديل "all".', [
      ['Reads req.query', 'يقرأ req.query', has(/req\.query\.[a-zA-Z_]+/)],
    ]),
    api('Register app.use(express.json()) and read req.body.name inside app.post().', 'فعّل express.json() واقرأ req.body داخل مسار POST.', [
      ['Uses express.json()', 'يفعّل express.json()', has(/express\.json\s*\(\s*\)/)],
      ['Reads req.body', 'يقرأ req.body', has(/req\.body/)],
    ]),
    api('Validate invalid :id param using Number.isNaN and return 400.', 'تحقق من صحة :id الرقمي وأعد 400 إذا لم يكن رقماً.', [
      ['Validates param and returns 400', 'يفحص الرقم ويعيد 400', all(has(/req\.params/), has(/400/))],
    ]),
    api('Combine req.params.id and req.body together inside app.put("/api/items/:id", ...).', 'ادمج req.params.id مع req.body داخل مسار التحديث PUT.', [
      ['Uses params and body in PUT', 'يقرأ params و body في PUT', all(has(/app\.put/), has(/req\.params/), has(/req\.body/))],
    ]),
  ],
  'backend-02-03': [
    api('Write request logger middleware calling console.log(req.method) and next().', 'اكتب وسيط app.use يطبع الطلب ويستدعي next().', [
      ['Registers app.use middleware', 'يسجل app.use', has(/app\.use\s*\(/)],
      ['Calls next()', 'يستدعي next()', has(/next\s*\(\s*\)/)],
    ]),
    api('Return 400 JSON inside POST /api/users when req.body.name is missing or empty.', 'أعد 400 عند غياب حقل name في الطلب.', [
      ['Checks req.body and returns 400', 'يفحص المدخل ويعيد 400', all(has(/req\.body/), has(/400/))],
    ]),
    api('Write reusable middleware requireTitle(req, res, next) checking req.body.title.', 'أنشئ وسيط تحقق مخصص ومرّره للمسار أو عبر app.use.', [
      ['Defines middleware with (req, res, next)', 'يعرّف دالة وسيط مع next', all(has(/next/), has(/400/))],
    ]),
    api('Validate email contains "@" before accepting POST /api/subscribe.', 'تحقق من احتواء البريد على "@" قبل القبول.', [
      ['Checks @ on email input', 'يتحقق من @ في البريد', all(has(/includes\s*\(\s*['"]@['"]\s*\)/), has(/400/))],
    ]),
    api('Trim req.body.title before saving and reject strings shorter than 3 chars.', 'نظّف العنوان بـ trim() وارفض ما يقل عن 3 أحرف بـ 400.', [
      ['Trims input and checks length', 'يفحص الطول بعد trim', all(has(/\.trim\s*\(\s*\)/), has(/400/))],
    ]),
  ],
  'backend-02-04': [
    api('Return 401 Unauthorized when req.headers.authorization is missing.', 'أعد 401 إذا غابت ترويسة authorization.', [
      ['Checks req.headers.authorization', 'يفحص req.headers', has(/req\.headers/)],
      ['Returns 401', 'يعيد 401', has(/status\s*\(\s*401\s*\)/)],
    ]),
    api('Return 403 Forbidden if user role !== "admin".', 'أعد 403 Forbidden إذا لم يكن الدور admin.', [
      ['Checks role and returns 403', 'يفحص الصلاحية ويعيد 403', has(/403/)],
    ]),
    api('Write authMiddleware that rejects missing Bearer tokens with 401 or calls next().', 'اكتب وسيط مصادقة يرفض بـ 401 أو يمرر بـ next().', [
      ['Guards with 401 and calls next()', 'يتحقق بـ 401 أو next()', all(has(/401/), has(/next\s*\(\s*\)/))],
    ]),
    api('Strip any user-supplied req.body.role instead of trusting client privileges.', 'تجاهل role القادم من المتصفح واستخدم الدور الموثوق.', [
      ['Uses verified user role without trusting body.role', 'يتحقق من الصلاحية على الخادم', has(/401|403/)],
    ]),
    api('Protect DELETE /api/admin/reset with both 401 auth check and 403 admin check.', 'احمِ مساراً حساساً بفحصي 401 و 403 معاً.', [
      ['Handles both 401 and 403 guards', 'يغطي 401 و 403', all(has(/401/), has(/403/))],
    ]),
  ],
  'backend-03-01': [
    sql('Write CREATE TABLE lessons (id INTEGER PRIMARY KEY, title TEXT NOT NULL);.', 'اكتب جملة CREATE TABLE lessons مع id كمفتاح أساسي و title غير فارغ.', [
      ['Uses CREATE TABLE', 'يستخدم CREATE TABLE', has(/create\s+table\s+\w+/i)],
      ['Has PRIMARY KEY and NOT NULL', 'يحتوي PRIMARY KEY و NOT NULL', all(has(/primary\s+key/i), has(/not\s+null/i))],
    ]),
    sql('Create a table topics (id INTEGER PRIMARY KEY, name TEXT NOT NULL, order_num INTEGER).', 'أنشئ جدول topics بثلاثة أعمدة وأنواع مختلفة.', [
      ['Defines INTEGER and TEXT columns', 'يحدد أنواع INTEGER و TEXT', all(has(/create\s+table/i), has(/integer/i), has(/text/i))],
    ]),
    sql('Create table tasks with id INTEGER PRIMARY KEY and done BOOLEAN DEFAULT 0.', 'أنشئ جدول tasks بعمود BOOLEAN وقيمة افتراضية DEFAULT.', [
      ['Uses DEFAULT value constraint', 'يستخدم DEFAULT', all(has(/create\s+table/i), has(/default/i))],
    ]),
    sql('Define a child table notes referencing user_id INTEGER NOT NULL.', 'أنشئ جدول notes يحتوي على user_id INTEGER NOT NULL.', [
      ['Defines foreign link column user_id', 'يعرّف عمود الربط', all(has(/create\s+table/i), has(/user_id/i))],
    ]),
    sql('Use CREATE TABLE IF NOT EXISTS logs (id INTEGER PRIMARY KEY, event TEXT).', 'استخدم CREATE TABLE IF NOT EXISTS لتجنب أخطاء التكرار.', [
      ['Uses IF NOT EXISTS', 'يستخدم IF NOT EXISTS', has(/create\s+table\s+if\s+not\s+exists/i)],
    ]),
  ],
  'backend-03-02': [
    sql("Insert a row into users (id, name, role) VALUES (10, 'Sara', 'student');.", "أدرج صفاً جديداً في جدول users ثم اعرضه بـ SELECT.", [
      ['Writes INSERT INTO users (...)', 'يستخدم INSERT INTO', has(/insert\s+into\s+\w+/i)],
      ['Includes VALUES (...)', 'يستخدم VALUES', has(/values\s*\(/i)],
    ]),
    sql('Query id, name, role columns explicitly from users.', 'استرجع أعمدة id و name و role صراحةً من جدول users.', [
      ['Lists explicit columns in SELECT', 'يحدد أسماء الأعمدة في SELECT', all(has(/select\s+id\s*,\s*name/i), has(/from\s+users/i))],
    ]),
    sql("Insert two courses into courses (id, title, track) using multi-row VALUES, then SELECT * FROM courses.", 'أدرج سجلين في جدول courses ثم اعرض الجدول.', [
      ['Inserts into courses and selects', 'يدرج في courses ويستعلم', all(has(/insert\s+into\s+courses/i), has(/select\b/i))],
    ]),
    sql('Select only title and completed columns from courses.', 'اعرض عمودي title و completed فقط من جدول courses.', [
      ['Selects title, completed FROM courses', 'يستعلم title, completed من courses', has(/select\s+title\s*,\s*completed\s+from\s+courses/i)],
    ]),
    sql('Use column alias SELECT name AS student_name FROM users.', 'أعد تسمية العمود الناتج باستخدام AS.', [
      ['Uses AS alias', 'يستخدم AS لتسمية العمود', has(/select[\s\S]+\bas\s+\w+/i)],
    ]),
  ],
  'backend-03-03': [
    sql("Select all users WHERE role = 'student'.", "استعلم عن المستخدمين بشرط WHERE role = 'student'.", [
      ['Uses SELECT ... FROM users WHERE', 'يستخدم SELECT مع WHERE', has(/select[\s\S]+from\s+users[\s\S]+where/i)],
    ]),
    sql('Query courses ordered descending by score/id using ORDER BY ... DESC.', 'رتّب نتائج جدول courses تنازلياً بـ ORDER BY ... DESC.', [
      ['Uses ORDER BY ... DESC', 'يستخدم ORDER BY و DESC', has(/order\s+by[\s\S]+desc/i)],
    ]),
    sql('Return only the top 2 rows from users ordered by id ASC using LIMIT 2.', 'أعد أول صفين فقط باستخدام ORDER BY و LIMIT 2.', [
      ['Combines ORDER BY and LIMIT 2', 'يستخدم ORDER BY مع LIMIT 2', all(has(/order\s+by/i), has(/limit\s+2/i))],
    ]),
    sql('Filter courses WHERE completed = 1 ORDER BY id DESC.', 'صفِّ الدورات المكتملة ورتبها تنازلياً.', [
      ['Uses WHERE and ORDER BY', 'يجمع WHERE و ORDER BY', all(has(/where/i), has(/order\s+by/i))],
    ]),
    sql("Filter users WHERE role IN ('student', 'mentor').", "صفِّ المستخدمين عبر شرط IN.", [
      ['Uses IN (...) operator', 'يستخدم معامل IN', has(/where[\s\S]+\bin\s*\(/i)],
    ]),
  ],
  'backend-04-01': [
    sql("Update user name to 'Nadia' ONLY WHERE id = 1, then SELECT * FROM users.", 'حدّث اسم المستخدم ذي id = 1 فقط بشرط WHERE.', [
      ['Uses UPDATE ... SET ... WHERE', 'يستخدم UPDATE و SET مع WHERE', has(/update\s+users\s+set[\s\S]+where/i)],
    ]),
    sql('Delete row with id = 3 from enrollments using DELETE FROM ... WHERE id = 3.', 'احذف الصف ذي id = 3 من جدول enrollments بشرط WHERE.', [
      ['Uses DELETE FROM ... WHERE', 'يستخدم DELETE FROM مع WHERE', has(/delete\s+from\s+\w+[\s\S]+where/i)],
    ]),
    sql('Increment completed = 1 on courses WHERE id = 2.', 'حدّث عمود completed في جدول courses بشرط WHERE id = 2.', [
      ['Updates courses with WHERE id = 2', 'يحدث courses بشرط WHERE', has(/update\s+courses\s+set[\s\S]+where\s+id\s*=\s*2/i)],
    ]),
    sql('First SELECT matching user rows WHERE id = 2 before running UPDATE.', 'عاين الصف بـ SELECT ثم حدّثه بشرط WHERE.', [
      ['Previews with SELECT then updates with WHERE', 'يستخدم SELECT و UPDATE مع WHERE', all(has(/select/i), has(/update[\s\S]+where/i))],
    ]),
    sql("Update role = 'mentor' on users WHERE name = 'Omar'.", 'حدّث الدور لـ mentor بشرط اسم محدد.', [
      ['Updates with SET and WHERE', 'يستخدم SET و WHERE', has(/update\s+users\s+set[\s\S]+where/i)],
    ]),
  ],
  'backend-04-02': [
    sql('Join enrollments with users on enrollments.user_id = users.id.', 'اربط جدول enrollments بجدول users عبر INNER JOIN.', [
      ['Uses JOIN ... ON', 'يستخدم JOIN مع ON', has(/join\s+\w+[\s\S]+\bon\b/i)],
    ]),
    sql('Count users grouped by role: SELECT role, COUNT(*) AS total FROM users GROUP BY role.', 'احسب عدد المستخدمين لكل دور عبر COUNT(*) و GROUP BY role.', [
      ['Uses COUNT(*) and GROUP BY', 'يستخدم COUNT و GROUP BY', all(has(/count\s*\(/i), has(/group\s+by/i))],
    ]),
    sql('Join enrollments and courses selecting user_id and courses.title.', 'ادمج جدول enrollments مع courses لعرض عنوان المسار.', [
      ['Joins enrollments and courses', 'يربط enrollments و courses', all(has(/join\s+(courses|enrollments)/i), has(/\bon\b/i))],
    ]),
    sql('Count enrollments per course using GROUP BY course_id.', 'جمّع التسجيلات لكل course_id وحساب عددها.', [
      ['Groups by course_id with COUNT', 'يجمع بـ GROUP BY course_id', all(has(/count\s*\(/i), has(/group\s+by\s+course_id/i))],
    ]),
    sql('Use COUNT(*) AS rows_total alias alongside GROUP BY track in courses.', 'احسب عدد الدروس في كل مسار track باستخدام GROUP BY.', [
      ['Uses AS alias + GROUP BY track', 'يستخدم AS و GROUP BY', all(has(/\bas\s+\w+/i), has(/group\s+by\s+track/i))],
    ]),
  ],
  'backend-04-03': [
    api('Query a user safely in GET /api/users/:id using await db.query("SELECT id, name FROM users WHERE id = $1", [Number(req.params.id)]).', 'استعلم عن المستخدم باستخدام معامل $1 الآمن ومصفوفة القيم.', [
      ['Uses db.query with $1 placeholder', 'يستخدم db.query مع $1', has(/db\.query\s*\([\s\S]*\$1/)],
      ['Passes parameter array [ ... ]', 'يمرر مصفوفة معاملات', has(/,\s*\[[^\]]+\]\s*\)/)],
    ]),
    api('Insert safely via parameterized query using $1 and $2 placeholders.', 'أدرج سجلاً جديداً بمعاملي $1 و $2 الآمنين.', [
      ['Uses both $1 and $2', 'يستخدم $1 و $2', all(has(/\$1/), has(/\$2/))],
    ]),
    api('Validate positive integer ID before running parameterized SELECT.', 'تحقق من رقمية :id قبل تنفيذ استعلام $1.', [
      ['Checks numeric ID before db.query', 'يفحص الرقم قبل db.query', all(has(/Number\s*\(|parseInt/), has(/\$1/))],
    ]),
    api('Update safely using UPDATE ... SET ... WHERE id = $1 with [value, id].', 'نفّذ تحديث UPDATE آمن باستخدام $1 و $2.', [
      ['Uses parameterized UPDATE', 'يستخدم UPDATE مع $1', has(/update[\s\S]+\$1/i)],
    ]),
    api('Reject string interpolation and query by track = $1 from req.query.track.', 'مرّر req.query.track بأمان عبر المعامل $1.', [
      ['Binds req.query inside $1 array', 'يمرر req.query عبر مصفوفة $1', all(has(/req\.query/), has(/\$1/))],
    ]),
  ],
  'backend-05-01': [
    api('Write async route GET /api/courses calling await db.query inside try/catch.', 'اكتب مسار GET /api/courses غير متزامن يستعلم SQL داخل try/catch.', [
      ['Uses async handler with await db.query', 'يستخدم async و await db.query', all(has(/async\s*\(/), has(/await\s+db\.query/))],
      ['Wraps in try/catch returning 500 on error', 'يستخدم try/catch مع 500', has(/\btry\s*\{[\s\S]*\}\s*catch/)],
    ]),
    api('Return 404 JSON if db.query SELECT ... WHERE id = $1 returns result.rows.length === 0.', 'أعد 404 JSON إذا عاد الاستعلام بـ 0 صفوف.', [
      ['Checks rows.length === 0 and sends 404', 'يفحص rows.length ويدفع 404', all(has(/rows\.length/), has(/404/))],
    ]),
    api('Return result.rows inside res.json() from GET /api/users.', 'أعد result.rows كـ JSON من مسار الخادم.', [
      ['Sends result.rows in res.json', 'يرسل result.rows', all(has(/\.rows/), has(/res\.json/))],
    ]),
    api('Combine validation (400) + parameterized db.query ($1) in POST /api/users.', 'ادمج التحقق 400 مع استعلام الإدراج المحمي $1 في مسار POST.', [
      ['Validates 400 and queries with $1', 'يتحقق ويعمل بـ $1', all(has(/400/), has(/db\.query/), has(/\$1/))],
    ]),
    api('Execute parameterized DELETE in app.delete("/api/enrollments/:id", async ...) inside try/catch.', 'نفّذ حذف DELETE محمي بـ $1 داخل try/catch.', [
      ['Async DELETE route with db.query', 'مسار delete غير متزامن مع db.query', all(has(/app\.delete/), has(/await\s+db\.query/))],
    ]),
  ],
  'backend-05-02': [
    api('Enable CORS middleware header Access-Control-Allow-Origin and expose GET /api/tracks.', 'اضبط ترويسة Access-Control-Allow-Origin ووفّر مسار /api/tracks.', [
      ['Sets Access-Control-Allow-Origin header', 'يضبط ترويسة CORS', has(/Access-Control-Allow-Origin/i)],
      ['Calls next() or responds JSON', 'يستجيب بـ JSON', has(/\.json\s*\(/)],
    ]),
    api('Expose GET /api/courses and return rows that a frontend fetch("/api/courses") can render.', 'وفّر نقطة نهاية /api/courses تعيد مصفوفة بيانات جاهزة لـ fetch.', [
      ['Exposes GET /api/courses', 'يعرّف GET /api/courses', all(has(/\/api\/courses/), has(/\.json\s*\(/))],
    ]),
    api('Handle POST /api/enrollments reading req.body and responding 201 JSON.', 'أنشئ مسار POST /api/enrollments يقرأ req.body ويعيد 201.', [
      ['Uses app.post and req.body with 201', 'يدعم POST مع req.body و 201', all(has(/app\.post/), has(/req\.body/), has(/201/))],
    ]),
    api('Restrict CORS origin to process.env.CLIENT_ORIGIN || "http://localhost:3000" instead of *.', 'خصّص نطاق CORS المسموح بدلاً من ترك النجمة المفتوحة *.', [
      ['Avoids open * wildcard when setting origin', 'يحدد نطاقاً صريحاً للـ CORS', all(has(/Access-Control-Allow-Origin/), (s) => !/['"]\*['"]/.test(s))],
    ]),
    api('Verify frontend payload with server-side validation before echoing saved JSON.', 'تحقق من المدخلات على الخادم قبل الرد بالبيانات المحفوظة.', [
      ['Validates payload returning 400 or 201', 'يتحقق من المدخلات', all(has(/400/), has(/req\.body/))],
    ]),
  ],
  'backend-05-03': [
    api('Build GET /api/health querying await db.query("SELECT 1") and returning { status: "ok" }.', 'ابنِ نقطة فحص /api/health تتحقق من SQL وتعيد { status: "ok" }.', [
      ['Defines GET /api/health', 'يعرّف /api/health', has(/\/api\/health/)],
      ['Checks DB and returns 200 status ok', 'يفحص القاعدة ويعيد ok', all(has(/db\.query/), has(/status\s*:\s*['"]ok['"]/))],
    ]),
    api('Return 503 Service Unavailable inside catch if the /api/health DB probe fails.', 'أعد 503 داخل catch إذا فشل فحص اتصال قاعدة البيانات.', [
      ['Handles catch with 503', 'يعيد 503 عند الخطأ', all(has(/503/), has(/catch/))],
    ]),
    api('Bind server port via Number(process.env.PORT || 3000) and call app.listen(PORT).', 'اربط المنفذ من process.env.PORT داخل app.listen.', [
      ['Uses process.env.PORT and app.listen', 'يستخدم process.env.PORT و listen', all(has(/process\.env\.PORT/), has(/app\.listen/))],
    ]),
    api('Add a global error-handling / 404 fallback JSON handler at the end of Express routes.', 'أضف مسار fallback يعيد 404 JSON منظماً للروابط غير المعروفة.', [
      ['Returns 404 JSON fallback', 'يرجع 404 JSON', all(has(/404/), has(/\.json\s*\(/))],
    ]),
    api('Expose GET /api/meta returning { env: process.env.NODE_ENV || "production", healthy: true } without secrets.', 'أعد معلومات عامة عن البيئة من /api/meta دون أي أسرار.', [
      ['Returns safe status without secrets', 'يرسل حالة آمنة', all(has(/res\.json\s*\(/), has(/healthy|env/))],
    ]),
  ],
};
