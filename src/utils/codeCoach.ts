import { A11yReport } from './a11yInspector';
import { CodeQuizCheck, PlaygroundStarter, SimulatorLanguage } from '../data/types';

export interface CoachTierHint {
  tier: 1 | 2 | 3;
  heading: string;
  body: string;
}

export interface CoachContextInput {
  lang: 'en' | 'ar';
  code: PlaygroundStarter;
  checks?: CodeQuizCheck[];
  consoleLogs?: string[];
  a11yReport?: A11yReport | null;
  focusArea?: SimulatorLanguage | 'js';
}

export function buildProgressiveHints(input: CoachContextInput): CoachTierHint[] {
  const { lang, code, checks = [], consoleLogs = [], a11yReport, focusArea = 'js' } = input;
  const isAr = lang === 'ar';
  const failedChecks = checks.filter((c) => !c.ok);
  const errorLogs = consoleLogs.filter((line) => line.startsWith('[error]'));
  const a11yErrors = a11yReport?.findings.filter((f) => f.severity === 'error') ?? [];
  const allPassed = checks.length > 0 && failedChecks.length === 0;

  if (allPassed) {
    return [
      {
        tier: 1,
        heading: isAr ? 'توجيه 01 · مراجعة الجودة' : 'Tier 01 · Quality Check',
        body: isAr
          ? 'جميع متطلبات التحقق ناجحة! يمكنك الآن اختبار الكود على مقاس الهاتف (375px) أو محاكاة بطء الشبكة للتأكد من ثبات التجربة.'
          : 'Every automated check is passing. Try stress-testing your UI on Mobile (375px) or Slow 3G in DevTools next.',
      },
      {
        tier: 2,
        heading: isAr ? 'توجيه 02 · إتاحة الوصول والأداء' : 'Tier 02 · Accessibility & Polish',
        body:
          a11yErrors.length > 0
            ? isAr
              ? `رغم نجاح الاختبار، رصد مدقق الوصول ملاحظة: "${a11yErrors[0].title.ar}". إصلاحها يرفع جودة مشروعك.`
              : `Your logic passed, though the A11y Inspector spotted: "${a11yErrors[0].title.en}". Cleaning that up makes it production-ready.`
            : isAr
              ? 'فحص الوصول نظيف وبنية الكود واضحة.'
              : 'Your accessibility posture and semantic structure look clean.',
      },
      {
        tier: 3,
        heading: isAr ? 'توجيه 03 · الخطوة التالية' : 'Tier 03 · Next Challenge',
        body: isAr
          ? 'جرّب إضافة حالة فارغة أو انتقال حركة لطيف ثم انتقل للتحدي التالي.'
          : 'Consider adding keyboard focus polish or an edge-case guard before moving to your next challenge.',
      },
    ];
  }

  // Analyze common root causes across code + failed checks + runtime errors
  const firstFailLabel = failedChecks[0]?.label || '';
  const lowerFail = firstFailLabel.toLowerCase();
  const hasRuntimeError = errorLogs.length > 0;
  const joinedCode = `${code.html}\n${code.css}\n${code.js}`;
  const isBarelyEdited = joinedCode.replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, '').trim().length < 25;

  // Tier 1: Gentle Nudge
  let tier1Body = '';
  if (hasRuntimeError) {
    tier1Body = isAr
      ? `تظهر رسالة خطأ تشغيلية في Console: "${errorLogs[0].replace('[error] ', '')}". ابدأ بتتبّع السطر أو المتغير المذكور قبل فحص بقية المتطلبات.`
      : `There is a runtime error in Console: "${errorLogs[0].replace('[error] ', '')}". Trace that variable or selector name first before debugging other rules.`;
  } else if (isBarelyEdited) {
    tier1Body = isAr
      ? 'المحرر لا يزال شبه فارغ. اقرأ أول متطلب في القائمة وابدأ ببناء الهيكل الأساسي خطوة بخطوة.'
      : 'Your workspace is still minimal. Pick the first failing requirement above and scaffold just that element or function first.';
  } else if (failedChecks.length > 0) {
    const focusLabel = focusArea === 'javascript' ? 'JS' : focusArea.toUpperCase();
    tier1Body = isAr
      ? `اقتربت من الحل! ركّز أولاً على الشرط غير المكتمل: "${firstFailLabel}". تفقد الملف المناسب (${focusLabel}) وابحث عن تعليقات TODO.`
      : `You are close — focus first on the remaining requirement: "${firstFailLabel}". Inspect the active code tab and check any remaining TODO comments.`;
  } else {
    tier1Body = isAr
      ? 'اضغط "تشغيل والتحقق" بعد تعديل الكود ليتمكن المدرب الذكي من تحليل الفحوصات المحددة وإرشادك.'
      : 'Click Run & Verify after editing so the Code Coach can inspect exact check results and guide your next step.';
  }

  // Tier 2: Concept Reminder (Never dumps full answer)
  let tier2Body = '';
  if (/flex|justify|align|wrap/.test(lowerFail) || focusArea === 'css' && /flex/.test(code.css)) {
    tier2Body = isAr
      ? 'تذكير بالمفهوم: خاصية display: flex تُوضع على العنصر الأب، وتتحكم justify-content بالتوزيع الأفقي و align-items بالمحاذاة العمودية، بينما يمنع flex-wrap: wrap خروج الروابط في الشاشات الضيقة.'
      : 'Concept reminder: display: flex lives on the parent container; justify-content spaces children along the main axis, align-items centers crosswise, and flex-wrap: wrap lets items break onto a second line on narrow screens.';
  } else if (/grid|sticky|overflow/.test(lowerFail)) {
    tier2Body = isAr
      ? 'تذكير بالمفهوم: القيم الثابتة بالبكسل في grid-template-columns تمنع التجاوب—استخدم repeat(auto-fit, minmax(200px, 1fr)). وتذكّر أن overflow: hidden على أي حاوية أب يعطل position: sticky!'
      : 'Concept reminder: Fixed pixel tracks cause horizontal overflow—use repeat(auto-fit, minmax(..., 1fr)) instead. Also remember any ancestor with overflow: hidden breaks position: sticky.';
  } else if (/preventdefault|submit|trim|count|let/.test(lowerFail)) {
    tier2Body = isAr
      ? 'تذكير بالمفهوم: في نماذج المتصفح يعيد الحدث submit تحميل الصفحة ما لم نستدعِ e.preventDefault()، كما أن المتغيرات التي تتزايد مثل العداد يجب تعريفها بـ let وليس const، وتنظيف الإدخال بـ .trim().'
      : 'Concept reminder: Browser forms reload the page unless event.preventDefault() runs first. Mutable counters need let instead of const, and user strings should be cleaned with .trim() before checking emptiness.';
  } else if (/fetch|res\.ok|try|catch|finally|async/.test(lowerFail)) {
    tier2Body = isAr
      ? 'تذكير بالمفهوم: دالة fetch() لا ترفض الوعد عند أخطاء 404 أو 500؛ يجب فحص if (!res.ok) throw new Error(...) داخل كتلة try، ثم إعادة تفعيل الزر وإنهاء التحميل داخل finally حتى عند الفشل.'
      : 'Concept reminder: fetch() resolves even on HTTP 404 or 500! Always check if (!res.ok) throw new Error(...) inside try { ... }, handle the failure message in catch, and reset disabled/loading inside finally.';
  } else if (/localstorage|json/.test(lowerFail)) {
    tier2Body = isAr
      ? 'تذكير بالمفهوم: لا يخزن localStorage إلا نصوصاً، لذا استخدم JSON.stringify() عند الحفظ عبر setItem و JSON.parse() عند الاسترجاع عبر getItem مع معالجة حالة null.'
      : 'Concept reminder: localStorage accepts strings only. Serialize arrays with JSON.stringify() in setItem, and read safely with JSON.parse(localStorage.getItem(KEY) || "[]").';
  } else if (/alt|label|button|main|contrast|aria/.test(lowerFail) || a11yErrors.length > 0) {
    tier2Body = isAr
      ? 'تذكير بالإتاحة: الأزرار يجب أن تستخدم <button> الأصلي وليس <div onclick>، وكل <input id> يرتبط بـ <label for>، والصور تحتاج alt، كما يجب أن يكون تباين النص مع الخلفية >= 4.5:1.'
      : 'Accessibility reminder: Interactive actions belong in native <button> elements (not <div onclick>), form controls pair with <label for="...">, images need descriptive alt attributes, and text needs >= 4.5:1 WCAG contrast.';
  } else if (/usestate|useeffect|on[A-Z]|props|type|sql|select|join|db\.query/.test(lowerFail)) {
    tier2Body = isAr
      ? 'تذكير بالمفهوم: تأكد من كتابة اسم الخاصية أو استعلام SQL بصيغة دقيقة وخارج التعليقات البرمجية، لأن المفسر والتدقيق يتجاهلان التعليقات.'
      : 'Concept reminder: Double-check exact hook/prop/SQL spelling outside code comments (validators ignore commented-out TODO lines) and verify matching JSX tags or SQL clauses.';
  } else {
    tier2Body = isAr
      ? 'تذكير بالمفهوم: راجع التبويبات الثلاثة (HTML و CSS و JS) وتأكد من تطابق أسماء المعرفات (#id) والأصناف (.class) بين ملف HTML وكود CSS أو JS.'
      : 'Concept reminder: Cross-check IDs and class names between index.html and styles.css / script.js—mismatched selectors or spelling typos are the most common silent failure.';
  }

  // Tier 3: Targeted Diagnostic (pinpoints exact fix pattern without giving verbatim full copy-paste)
  const diagParts: string[] = [];
  if (hasRuntimeError) {
    diagParts.push(
      isAr
        ? `الخطأ المسجل في Console (${errorLogs[0].replace('[error] ', '')}) يشير غالباً إلى استدعاء متغير غير موجود أو null في querySelector.`
        : `Console logged (${errorLogs[0].replace('[error] ', '')}), which usually happens when querySelector returns null or a const variable is reassigned.`
    );
  }
  if (failedChecks.length > 0) {
    const remainingList = failedChecks.map((c) => c.label).slice(0, 2).join(' · ');
    diagParts.push(
      isAr
        ? `المعايير المتبقية: [${remainingList}]. راجع موقع كل شرط وأضف العنصر أو الدالة المطلوبة دون مسح العناصر الموجودة.`
        : `Remaining criteria: [${remainingList}]. Target these exact conditions one by one—verify selectors, guard clauses, and closing braces match.`
    );
  }
  if (a11yErrors.length > 0) {
    diagParts.push(
      isAr
        ? `فحص الوصول رصد: ${a11yErrors[0].detail.ar}`
        : `A11y audit notes: ${a11yErrors[0].detail.en}`
    );
  }

  return [
    {
      tier: 1,
      heading: isAr ? 'التلميح 01 · توجيه أولي لطيف' : 'Hint 01 · Gentle Nudge',
      body: tier1Body,
    },
    {
      tier: 2,
      heading: isAr ? 'التلميح 02 · تذكير بالمفهوم الأساسي' : 'Hint 02 · Concept Reminder',
      body: tier2Body,
    },
    {
      tier: 3,
      heading: isAr ? 'التلميح 03 · تشخيص دقيق دون كشف الحل الكامل' : 'Hint 03 · Targeted Diagnostic',
      body:
        diagParts.join(' ') ||
        (isAr
          ? 'تحقق من كل متطلب في القائمة العلوية وتأكد من أن الكود الفعلي مكتوب خارج التعليقات.'
          : 'Inspect each unchecked item in the checklist above and make sure your implementation is written outside comments.'),
    },
  ];
}
