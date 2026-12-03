import { TrackExamQuestion } from './types';

export const htmlTrackExamQuestions: TrackExamQuestion[] = [
  {
    id: 'html-exam-01',
    languageId: 'html',
    topicTag: { en: 'Document Root & Quirks Mode', ar: 'جذر المستند ووضع التوافق' },
    difficulty: 'debug',
    codeSnippet: `<!-- Missing line 1 -->
<html lang="en">
  <head><title>Store</title></head>
  <body><div class="box">Catalog</div></body>
</html>`,
    question: {
      en: 'What happens in browsers when <!DOCTYPE html> is omitted before <html lang="en">?',
      ar: 'ماذا يحدث في المتصفحات عند حذف <!DOCTYPE html> قبل وسم <html lang="en">؟',
    },
    options: [
      { en: 'The browser refuses to render any CSS rules', ar: 'يرفض المتصفح تطبيق أي قواعد CSS تماماً' },
      { en: 'The browser switches to Quirks Mode, causing inconsistent legacy box-sizing and layout calculations', ar: 'ينتقل المتصفح إلى Quirks Mode مما يسبب حسابات أبعاد وتخطيط غير متسقة' },
      { en: 'The page defaults to XML strict parsing and throws a fatal error', ar: 'يفترض المتصفح صيغة XML صارمة ويوقف عرض الصفحة' },
      { en: 'Semantic tags like <main> become invisible on mobile viewports', ar: 'تصبح الوسوم الدلالية مثل <main> مخفية على شاشات الهاتف' },
    ],
    correctIndex: 1,
    explanation: {
      en: '<!DOCTYPE html> instructs the browser to render in Standards Mode. Without it, browsers fall back to Quirks Mode to support 1990s pages, breaking modern CSS box-model and table layout rules.',
      ar: 'تعليمة <!DOCTYPE html> توجه المتصفح للعمل في Standards Mode. بدونها يعود المتصفح إلى Quirks Mode القديم فتختل حسابات الأبعاد والهوامش.',
    },
  },
  {
    id: 'html-exam-02',
    languageId: 'html',
    topicTag: { en: 'Metadata & Encoding', ar: 'البيانات الوصفية والترميز' },
    difficulty: 'applied',
    codeSnippet: `<head>
  <title>لوحة التحكم</title>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>`,
    question: {
      en: 'Why is it best practice to place <meta charset="UTF-8"> near the very top of <head>—even before <title>?',
      ar: 'لماذا يُفضّل وضع <meta charset="UTF-8"> في بداية <head> وحتى قبل وسم <title>؟',
    },
    options: [
      { en: 'So the parser detects UTF-8 before reading non-ASCII characters in <title> or later metadata within the first 1024 bytes', ar: 'ليتعرّف المحلل على ترميز UTF-8 قبل قراءة أي حروف غير لاتينية في <title> أو البيانات التالية ضمن أول 1024 بايت' },
      { en: 'Because <title> cannot execute JavaScript unless UTF-8 appears earlier', ar: 'لأن <title> لا يعمل مع JavaScript إلا بعد تعريف UTF-8' },
      { en: 'Because search engines ignore <meta name="viewport"> if charset appears later', ar: 'لأن محركات البحث تتجاهل viewport إذا سبقه عنوان الصفحة' },
      { en: 'Because CSS files fail to download if charset is declared after <title>', ar: 'لأن ملفات CSS تفشل في التحميل إذا تأخر وسم charset' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'HTML parsers sniff the first 1024 bytes for charset; declaring UTF-8 first prevents mojibake (garbled Arabic/Unicode text) in <title> and avoids re-parsing the document.',
      ar: 'المتصفح يفحص أول 1024 بايت لتحديد الترميز؛ وضعه أولاً يمنع تشوّه النصوص العربية داخل <title> ويجنّب إعادة تحليل الصفحة.',
    },
  },
  {
    id: 'html-exam-03',
    languageId: 'html',
    topicTag: { en: 'VS Code HTML Workflow', ar: 'سير العمل في VS Code' },
    difficulty: 'applied',
    question: {
      en: 'In VS Code, what happens when you open a loose index.html file directly via file:/// instead of opening the project folder with Live Server?',
      ar: 'في VS Code، ماذا يحدث عند فتح ملف index.html منفرداً ببروتوكول file:/// بدلاً من فتح مجلد المشروع عبر Live Server؟',
    },
    options: [
      { en: 'HTML tags like <section> stop parsing in Chrome', ar: 'تتوقف وسوم HTML مثل <section> عن العمل في Chrome' },
      { en: 'Root-relative paths (/assets/logo.png), ES modules, and fetch requests fail due to file:// origin restrictions, and live reload is lost', ar: 'تفشل المسارات الجذرية (/assets/...) ووحدات ES وطلبات fetch بسبب قيود file:// وتفقد التحديث التلقائي' },
      { en: 'Emmet abbreviations stop expanding in VS Code', ar: 'يتوقف اختصار Emmet عن العمل داخل المحرر' },
      { en: 'The browser disables <form> submission completely', ar: 'يعطّل المتصفح إرسال أي نموذج <form> بالكامل' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Production sites run over HTTP/HTTPS origins. Opening via Live Server in VS Code serves from localhost so root paths, ES modules, and auto-refresh behave like a real host.',
      ar: 'المواقع الحقيقية تعمل عبر HTTP؛ استخدام Live Server في VS Code يشغّل خادماً محلياً فتعمل المسارات الجذرية ووحدات ES والتحديث التلقائي بشكل سليم.',
    },
  },
  {
    id: 'html-exam-04',
    languageId: 'html',
    topicTag: { en: 'Heading Outline', ar: 'تسلسل العناوين' },
    difficulty: 'debug',
    codeSnippet: `<header>
  <h1>CodePath</h1>
</header>
<main>
  <h3>Curriculum Tracks</h3>
  <h5>HTML Basics</h5>
</main>`,
    question: {
      en: 'Which accessibility defect exists in this heading hierarchy?',
      ar: 'ما الخلل المرتبط بإتاحة الوصول في تسلسل العناوين التالي؟',
    },
    options: [
      { en: '<h1> is not allowed inside <header>', ar: 'لا يُسمح بوضع <h1> داخل <header>' },
      { en: 'Heading levels skip from <h1> directly to <h3> and <h5> instead of stepping sequentially (<h1> -> <h2> -> <h3>)', ar: 'تم القفز في مستويات العناوين من <h1> إلى <h3> ثم <h5> دون التدرج المنطقي <h2> ثم <h3>' },
      { en: '<main> may only contain <p> elements', ar: 'وسم <main> يجب أن يحتوي على فقرات <p> فقط' },
      { en: 'Screen readers ignore <h5> elements completely', ar: 'قارئات الشاشة تتجاهل عناصر <h5> نهائياً' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Screen-reader users navigate pages by heading level. Skipping levels (h1 -> h3 -> h5) makes users think subsections are missing; always style size with CSS while keeping sequential HTML levels.',
      ar: 'مستخدمو قارئات الشاشة يتنقلون بين المستويات. تخطي <h2> أو <h4> يوهم القارئ بنقص أجزاء من المحتوى؛ غيّر الحجم بـ CSS وحافظ على تسلسل الأرقام في HTML.',
    },
  },
  {
    id: 'html-exam-05',
    languageId: 'html',
    topicTag: { en: 'Semantic Landmarks', ar: 'المعالم الدلالية' },
    difficulty: 'synthesis',
    question: {
      en: 'A blog page lists 6 independent post previews inside a category view, each with its own headline, summary, and "Read more" link. Which structure expresses the clearest HTML semantics?',
      ar: 'تحتوي صفحة مدونة على 6 بطاقات مقالات مستقلة، لكل منها عنوان وملخص ورابط قراءة المزيد. ما البنية الأدق دلالياً في HTML؟',
    },
    options: [
      { en: 'Wrap the primary list area in <main>, group the feed in <section>, and wrap each self-contained post card in <article>', ar: 'وضع المحتوى الرئيسي داخل <main>، وتجميع القائمة داخل <section>، ووضع كل بطاقة مقال مستقلة داخل <article>' },
      { en: 'Use <div> for every wrapper because <article> is reserved only for full single-post pages', ar: 'استخدام <div> للجميع لأن <article> مخصص لصفحة المقال الكاملة فقط' },
      { en: 'Put six <main> elements on the page—one for each blog post', ar: 'وضع ستة عناصر <main> على الصفحة، واحد لكل مقال' },
      { en: 'Use <aside> for the post list and <nav> around each headline', ar: 'استخدام <aside> لقائمة المقالات و <nav> حول كل عنوان' },
    ],
    correctIndex: 0,
    explanation: {
      en: '<main> marks the single dominant page content, <section> groups thematically related items, and <article> represents any self-contained entry (like a feed card or full post) that makes sense syndicated independently.',
      ar: 'يمثل <main> المحتوى الأساسي الوحيد، ويجمع <section> القسم المترابط، بينما يعبر <article> عن كل وحدة مستقلة يمكن إعادة نشرها أو قراءتها بذاتها.',
    },
  },
  {
    id: 'html-exam-06',
    languageId: 'html',
    topicTag: { en: 'Buttons vs Anchors', ar: 'الفرق بين button و a' },
    difficulty: 'synthesis',
    codeSnippet: `<div class="nav-actions">
  <button onclick="location.href='/pricing'">Pricing</button>
  <a href="#" onclick="openDeleteModal()">Delete Account</a>
</div>`,
    question: {
      en: 'Why are both elements in this snippet semantically inverted?',
      ar: 'لماذا يعتبر استخدام العنصرين في هذا الكود معكوساً دلالياً؟',
    },
    options: [
      { en: 'Both should be replaced with <span> elements with tabindex="0"', ar: 'يجب استبدالهما بعنصر <span> مع tabindex="0"' },
      { en: 'Navigation to /pricing should use <a href="/pricing"> (supports right-click/open-in-tab/SEO), while triggering an in-page modal action should use <button type="button">', ar: 'الانتقال لرابط /pricing يجب أن يكون بـ <a href> (يدعم فتح تبويب جديد)، بينما فتح نافذة إجراء داخل الصفحة يجب أن يكون بـ <button type="button">' },
      { en: '<button> cannot receive click events without a <form>', ar: 'لا يستقبل <button> أحداث النقر إلا داخل <form>' },
      { en: '<a href="#"> submits forms automatically', ar: 'الرابط <a href="#"> يرسل النماذج تلقائياً' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Rule of thumb: links (<a>) go somewhere (URLs, native browser link menu, Ctrl+Click); buttons (<button>) do something (open modal, toggle UI state, submit form).',
      ar: 'القاعدة الهندسية: الروابط <a> للانتقال إلى عنوان URL، والأزرار <button> لتنفيذ إجراء داخل الصفحة.',
    },
  },
  {
    id: 'html-exam-07',
    languageId: 'html',
    topicTag: { en: 'Link Security & Rel', ar: 'أمان الروابط الخارجية' },
    difficulty: 'applied',
    codeSnippet: `<a href="https://partner.example.com" target="_blank" rel="noopener noreferrer">
  Documentation
</a>`,
    question: {
      en: 'What security and privacy role does rel="noopener noreferrer" serve when opening an external link with target="_blank"?',
      ar: 'ما الدور الأمني والخصوصي لـ rel="noopener noreferrer" عند استخدام target="_blank" لرابط خارجي؟',
    },
    options: [
      { en: 'It encrypts the URL query parameters with HTTPS', ar: 'يشفر معاملات الرابط عبر بروتوكول HTTPS' },
      { en: 'It prevents the opened tab from accessing window.opener to manipulate your tab and hides the Referer header', ar: 'يمنع التبويب الجديد من الوصول لـ window.opener للتلاعب بصفحتك ويخفي ترويسة المرجع Referer' },
      { en: 'It stops the browser from caching the external stylesheet', ar: 'يمنع المتصفح من تخزين الصفحة مؤقتاً' },
      { en: 'It converts the link into a download trigger', ar: 'يحوّل الرابط إلى زر تحميل مباشر' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'noopener blocks reverse-tabnabbing via window.opener, and noreferrer prevents leaking sensitive internal URL paths (like tokens in URLs) via the HTTP Referer header.',
      ar: 'خاصية noopener تمنع الصفحة المفتوحة من استغلال window.opener، و noreferrer تمنع تسرب عنوان صفحتك في ترويسة Referer.',
    },
  },
  {
    id: 'html-exam-08',
    languageId: 'html',
    topicTag: { en: 'Image Alt & Layout Shift', ar: 'النص البديل وثبات التخطيط' },
    difficulty: 'applied',
    codeSnippet: `<img src="/icons/divider-wave.svg" alt="">
<img src="/team/sara.jpg" alt="Sara Hassan, Lead Engineer" width="400" height="400">`,
    question: {
      en: 'Why does the first image intentionally use an empty alt="" while the second includes width and height attributes alongside descriptive alt text?',
      ar: 'لماذا تستخدم الصورة الأولى alt="" فارغاً عمداً بينما تحتوي الثانية على نص وصفي مع width و height؟',
    },
    options: [
      { en: 'Empty alt="" tells screen readers to skip decorative graphics, while width/height let the browser reserve aspect-ratio space before download to prevent CLS', ar: 'النص الفارغ alt="" يخبر قارئات الشاشة بتخطي الزخرفة، بينما تحجز width/height نسبة الأبعاد لمنع قفز المحتوى CLS' },
      { en: 'Empty alt="" causes browsers to omit downloading the SVG on mobile', ar: 'النص الفارغ alt="" يمنع تحميل الصورة على الهواتف' },
      { en: 'Omitting alt completely has the exact same effect as alt="" for screen readers', ar: 'حذف alt تماماً يعطي نفس نتيجة alt="" في قارئات الشاشة' },
      { en: 'width and height lock the image pixels so CSS max-width: 100% stops working', ar: 'أبعاد width و height تمنع CSS من تصغير الصورة في الشاشات الصغيرة' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'If you omit alt entirely, screen readers often read out the raw filename ("divider-wave.svg"). Empty alt="" explicitly marks decorative assets as silent, and explicit width/height attributes prevent Cumulative Layout Shift.',
      ar: 'حذف alt يجعل قارئ الشاشة يقرأ اسم الملف. أما alt="" فيُصمت الصور الزخرفية، وتحديد width/height يحجز مساحة الصورة قبل اكتمال التحميل.',
    },
  },
  {
    id: 'html-exam-09',
    languageId: 'html',
    topicTag: { en: 'Responsive Images', ar: 'الصور المتجاوبة' },
    difficulty: 'synthesis',
    codeSnippet: `<picture>
  <source srcset="/hero-wide.avif" type="image/avif" media="(min-width: 800px)">
  <source srcset="/hero-mobile.webp" type="image/webp">
  <img src="/hero-fallback.jpg" alt="Studio workspace setup">
</picture>`,
    question: {
      en: 'How does the browser evaluate this <picture> block on a 1200px screen that supports WebP but does NOT support AVIF?',
      ar: 'كيف يتعامل المتصفح مع عنصر <picture> التالي على شاشة عرضها 1200px تدعم WebP ولا تدعم AVIF؟',
    },
    options: [
      { en: 'It falls straight back to /hero-fallback.jpg because the media query matched an unsupported type', ar: 'ينتقل فوراً إلى /hero-fallback.jpg لأن أول شرط media تطابق مع صيغة غير مدعومة' },
      { en: 'It skips the unsupported AVIF source, picks /hero-mobile.webp, and still renders using the single <img> element inside <picture>', ar: 'يتجاوز AVIF غير المدعوم ويختار /hero-mobile.webp ويعرضه عبر عنصر <img> الموجود بالداخل' },
      { en: 'It downloads all three images simultaneously and hides two with CSS', ar: 'يحمل الصور الثلاث معاً ويخفي اثنتين عبر CSS' },
      { en: 'Nothing renders unless <picture> has its own src attribute', ar: 'لا يظهر شيء لأن <picture> يحتاج سمة src خاصة به' },
    ],
    correctIndex: 1,
    explanation: {
      en: '<picture> scans <source> elements in order, choosing the first one whose both media query AND MIME type are supported; if the first fails type support, it moves to the next <source> and updates the required inner <img>.',
      ar: 'يمر المتصفح على عناصر <source> بالترتيب ويختار أول مصدر ينطبق شرطه ويدعم نوعه، ويُظهره داخل عنصر <img> الإلزامي.',
    },
  },
  {
    id: 'html-exam-10',
    languageId: 'html',
    topicTag: { en: 'Ordered vs Description Lists', ar: 'القوائم المرتبة والوصفية' },
    difficulty: 'applied',
    question: {
      en: 'You are marking up a glossary of 20 HTTP status codes with their definitions, plus a 4-step deployment checklist whose order matters. Which HTML elements fit best?',
      ar: 'تريد كتابة قاموس لـ 20 رمز HTTP مع تعريف كل رمز، بالإضافة إلى خطوات نشر من 4 مراحل يشترط فيها الترتيب. ما الوسوم الأنسب؟',
    },
    options: [
      { en: '<dl> (<dt>/<dd>) for the key-value glossary, and <ol> (<li>) for the sequential deployment steps', ar: 'قائمة <dl> (<dt>/<dd>) للقاموس، وقائمة <ol> (<li>) لخطوات النشر المتسلسلة' },
      { en: '<ul> for both, using <strong> tags for numbers', ar: 'استخدام <ul> لكليهما مع كتابة الأرقام يدوياً' },
      { en: '<table> for the steps and <ul> for the glossary', ar: 'جدول <table> للخطوات و <ul> للقاموس' },
      { en: '<menu> for the glossary and <dl> for the steps', ar: 'استخدام <menu> للقاموس و <dl> للخطوات' },
    ],
    correctIndex: 0,
    explanation: {
      en: '<dl> models name/term-to-description pairs (<dt> term, <dd> details), whereas <ol> conveys sequential ordering where step sequence carries meaning.',
      ar: 'قائمة التعريف <dl> مخصصة لأزواج المصطلح والشرح (<dt> و <dd>)، بينما <ol> تعبّر دلالياً عن خطوات مرتبة.',
    },
  },
  {
    id: 'html-exam-11',
    languageId: 'html',
    topicTag: { en: 'Accessible Data Tables', ar: 'جداول البيانات المتاحة' },
    difficulty: 'applied',
    codeSnippet: `<table>
  <caption>Q1 Server Latency</caption>
  <thead>
    <tr><th scope="col">Region</th><th scope="col">p95</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">EU-West</th><td>42ms</td></tr>
  </tbody>
</table>`,
    question: {
      en: 'What role do <caption> and scope="col" / scope="row" play together in this table?',
      ar: 'ما الوظيفة المشتركة لوسم <caption> والسمتين scope="col" و scope="row" في هذا الجدول؟',
    },
    options: [
      { en: '<caption> provides an announced table title, while scope binds header cells to their exact column or row for screen-reader navigation', ar: 'يوفر <caption> عنواناً للجدول وتحدد scope ارتباط خلايا الترويسة بالأعمدة والصفوف لقارئات الشاشة' },
      { en: 'They automatically make the table sortable when clicked', ar: 'تجعلان أعمدة الجدول قابلة للفرز تلقائياً عند النقر' },
      { en: 'scope="row" prevents table rows from wrapping across mobile screens', ar: 'تمنع scope="row" التفاف الصفوف على الهواتف' },
      { en: '<caption> hides the table border until hovered', ar: 'يخفي <caption> حدود الجدول حتى تمرير الفأرة' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'When navigating cell by cell in a screen reader, scope="col" and scope="row" let the user hear "EU-West, p95: 42ms", while <caption> summarizes what the table represents.',
      ar: 'عند تنقل قارئ الشاشة داخل الجدول، تسمح سمة scope بربط القيمة بعنوان صفها وعمودها، ويعرّف <caption> موضوع الجدول.',
    },
  },
  {
    id: 'html-exam-12',
    languageId: 'html',
    topicTag: { en: 'Form Label Binding', ar: 'ربط التسميات بالمدخلات' },
    difficulty: 'debug',
    codeSnippet: `<form>
  <span>Email Address</span>
  <input type="email" name="email" placeholder="you@example.com">
  <button>Subscribe</button>
</form>`,
    question: {
      en: 'Identify the two biggest usability and accessibility flaws in this form markup.',
      ar: 'ما الخطآن الأساسيان المتعلقان بتجربة المستخدم وإتاحة الوصول في هذا النموذج؟',
    },
    options: [
      { en: 'type="email" is deprecated in HTML5 and placeholder breaks mobile keyboards', ar: 'نوع type="email" ملغى في HTML5 و placeholder يعطل لوحة مفاتيح الهاتف' },
      { en: '<span> is not a <label for="..."> (so screen readers lack an accessible name and clicking text won’t focus the input), and placeholder disappears on typing', ar: 'استخدام <span> بدلاً من <label for="..."> يحرم الحقل من اسم مُعلَن ولا يركّز الإدخال عند النقر، والاعتماد على placeholder وحده يختفي بمجرد الكتابة' },
      { en: '<button> must always have href="#" to submit', ar: 'يجب إضافة href="#" للزر ليعمل الإرسال' },
      { en: '<form> requires action="" or it causes a syntax error', ar: 'يتطلب <form> سمة action="" وإلا يظهر خطأ برمجي' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Always associate a <label for="id"> (matching input id) or wrap the input inside <label>. Relying on <span> + placeholder leaves screen-reader users without a persistent accessible label.',
      ar: 'يجب ربط <label for="..."> بمعرّف الحقل id؛ فالنص داخل <span> لا يربطه برمجياً بالحقل وplaceholder يختفي أثناء الكتابة.',
    },
  },
  {
    id: 'html-exam-13',
    languageId: 'html',
    topicTag: { en: 'Button Type Pitfall', ar: 'خطأ نوع الزر داخل النموذج' },
    difficulty: 'debug',
    codeSnippet: `<form action="/checkout" method="POST">
  <input type="text" name="coupon">
  <button onclick="applyCoupon()">Apply</button>
  <button>Complete Purchase</button>
</form>`,
    question: {
      en: 'What unintended bug occurs when the user clicks the "Apply" button?',
      ar: 'ما الخطأ غير المقصود الذي يحدث عند النقر على زر "Apply"؟',
    },
    options: [
      { en: 'Nothing happens because buttons inside forms ignore onclick', ar: 'لا يحدث شيء لأن الأزرار داخل النماذج تتجاهل onclick' },
      { en: 'Because type defaults to "submit" inside a <form>, clicking "Apply" submits the entire /checkout form after applyCoupon()', ar: 'لأن النوع الافتراضي لـ <button> داخل <form> هو "submit"، فإن النقر على Apply يرسل نموذج الشراء بالكامل' },
      { en: 'Both buttons trigger applyCoupon() simultaneously', ar: 'يستدعي كلا الزرين الدالة applyCoupon() معاً' },
      { en: 'The coupon field value is cleared automatically before POST', ar: 'تُمسح قيمة حقل الكوبون تلقائياً قبل الإرسال' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Any <button> without an explicit type attribute defaults to type="submit". Action buttons inside forms must explicitly declare type="button".',
      ar: 'النوع الافتراضي لأي <button> بدون سمة type هو "submit". الأزرار المساعدة داخل النماذج يجب أن تحمل type="button".',
    },
  },
  {
    id: 'html-exam-14',
    languageId: 'html',
    topicTag: { en: 'GET vs POST Forms', ar: 'الفرق بين GET و POST' },
    difficulty: 'synthesis',
    question: {
      en: 'Why should a search filter form use method="GET", whereas a login or password change form MUST use method="POST"?',
      ar: 'لماذا يُستخدم method="GET" لنموذج البحث بينما يجب استخدام method="POST" لنموذج تسجيل الدخول؟',
    },
    options: [
      { en: 'GET appends form inputs to the URL query string (bookmarkable/shareable, never safe for passwords), while POST sends credentials in the HTTP request body', ar: 'يُلحق GET البيانات بالرابط (مناسب للمشاركة والبحث لكنه يكشف كلمات المرور)، بينما يرسل POST البيانات داخل جسم الطلب' },
      { en: 'GET bypasses HTML5 required validation attributes', ar: 'يتجاوز GET قيود التحقق مثل required' },
      { en: 'POST automatically encrypts fields even over plain HTTP', ar: 'يشفر POST الحقول تلقائياً حتى عبر HTTP غير المشفر' },
      { en: 'GET only works with <select> dropdowns', ar: 'يعمل GET مع القوائم المنسدلة <select> فقط' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'GET query parameters remain visible in browser history, server logs, and Referer headers—making GET ideal for shareable searches and unsafe for sensitive data or state mutations.',
      ar: 'بيانات GET تظهر في شريط العنوان وسجل المتصفح وسجلات الخادم، لذا تناسب البحث فقط وتشكّل خطراً أمنياً مع كلمات المرور.',
    },
  },
  {
    id: 'html-exam-15',
    languageId: 'html',
    topicTag: { en: 'Radio Grouping & Name Attribute', ar: 'تجميع أزرار الاختيار' },
    difficulty: 'debug',
    codeSnippet: `<fieldset>
  <legend>Billing Cycle</legend>
  <label><input type="radio" name="plan_m" value="monthly"> Monthly</label>
  <label><input type="radio" name="plan_y" value="yearly"> Yearly</label>
</fieldset>`,
    question: {
      en: 'Why can a user select BOTH "Monthly" and "Yearly" at the same time in this snippet?',
      ar: 'لماذا يمكن للمستخدم تحديد "Monthly" و "Yearly" معاً في هذا الكود؟',
    },
    options: [
      { en: '<fieldset> overrides mutually exclusive radio behavior', ar: 'وسم <fieldset> يلغي خاصية الاختيار الأحادي' },
      { en: 'Radio inputs only form a mutually exclusive group when they share the exact same name attribute (e.g., name="billing")', ar: 'لا تترابط أزرار radio كخيار واحد إلا إذا اشتركت جميعاً في نفس قيمة السمة name' },
      { en: 'Labels wrapped around <input> break mutual exclusion', ar: 'وضع <input> داخل <label> يكسر قاعدة الاختيار الواحد' },
      { en: 'type="radio" requires checked="false" on the second option', ar: 'يتطلب الخيار الثاني سمة checked="false"' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The browser groups radio buttons by matching name attributes; differing names (plan_m vs plan_y) treat them as two separate single-item groups.',
      ar: 'يعتمد المتصفح على تطابق سمة name لتشكيل مجموعة radio؛ اختلاف الاسم يعني مجموعتين منفصلتين.',
    },
  },
  {
    id: 'html-exam-16',
    languageId: 'html',
    topicTag: { en: 'Native Constraint Validation', ar: 'التحقق المدمج في النماذج' },
    difficulty: 'applied',
    codeSnippet: `<input id="sku" name="sku" required minlength="6" pattern="[A-Z]{2}-[0-9]{3}">`,
    question: {
      en: 'Without writing a single line of JavaScript, what happens when the user submits "ab-12" in this field?',
      ar: 'بدون كتابة أي سطر JavaScript، ماذا يحدث عند محاولة إرسال القيمة "ab-12" في هذا الحقل؟',
    },
    options: [
      { en: 'The browser submits anyway and appends ?error=pattern to the URL', ar: 'يرسل المتصفح النموذج ويضيف ?error=pattern للرابط' },
      { en: 'Native HTML5 validation blocks submission, focuses the input, and displays a validation tooltip because both minlength and the uppercase regex pattern fail', ar: 'يمنع التحقق المدمج الإرسال ويركز على الحقل ويعرض رسالة خطأ لفشل minlength ونمط pattern' },
      { en: 'The browser automatically converts "ab-12" to "AB-120"', ar: 'يحوّل المتصفح النص تلقائياً إلى أحرف كبيرة' },
      { en: 'pattern only runs if novalidate is added to <form>', ar: 'تعمل سمة pattern فقط عند إضافة novalidate' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'HTML5 constraint attributes (required, minlength, pattern, min/max) trigger built-in browser validation on submit unless novalidate is set on <form>. (Remember servers must STILL re-validate!)',
      ar: 'سمات التحقق المدمجة تمنع الإرسال وتُظهر رسالة للمستخدم مباشرة ما لم يُعطل النموذج بـ novalidate (مع بقاء التحقق على الخادم إلزامياً).',
    },
  },
  {
    id: 'html-exam-17',
    languageId: 'html',
    topicTag: { en: 'Audio & Video Media', ar: 'الوسائط المتعددة الصوت والفيديو' },
    difficulty: 'applied',
    codeSnippet: `<video autoplay muted loop playsinline width="640">
  <source src="/demo.webm" type="image/webm">
</video>`,
    question: {
      en: 'Notice two subtle details here: why is muted included with autoplay, AND what is wrong with the <source> type attribute?',
      ar: 'لاحظ تفصيلين مهمين: لماذا وُضعت muted مع autoplay، وما الخطأ في سمة type داخل <source>؟',
    },
    options: [
      { en: 'Browsers block unmuted autoplay; also type="image/webm" is a wrong MIME type and should be type="video/webm" (and fallback MP4 source is missing)', ar: 'المتصفحات تمنع التشغيل التلقائي بصوت؛ كما أن image/webm خاطئة ويجب أن تكون video/webm مع إتاحة بديل MP4' },
      { en: 'loop forces the video to stay muted forever regardless of user clicks', ar: 'سمة loop تمنع تشغيل الصوت نهائياً حتى لو فعل المستخدم ذلك' },
      { en: 'playsinline disables autoplay on desktop browsers', ar: 'سمة playsinline تعطل التشغيل التلقائي على أجهزة الكمبيوتر' },
      { en: 'video elements ignore width attributes in HTML5', ar: 'عنصر video يتجاهل سمة width في HTML5' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Modern browsers reject autoplay with sound by policy unless muted is present. Additionally, wrong MIME types like image/webm cause browsers to skip the <source> completely instead of decoding video.',
      ar: 'سياسات المتصفحات الحديثة تمنع التشغيل التلقائي المصحوب بصوت ما لم يُضف muted. ونوع MIME الخاطئ يجعل المتصفح يتجاهل الملف.',
    },
  },
  {
    id: 'html-exam-18',
    languageId: 'html',
    topicTag: { en: 'Native Interactive Dialogs', ar: 'العناصر التفاعلية الأصلية' },
    difficulty: 'applied',
    question: {
      en: 'What built-in behavior does <details><summary>FAQ</summary><p>Answer</p></details> provide out of the box without any JavaScript?',
      ar: 'ما السلوك المدمج الذي يقدمه <details> و <summary> تلقائياً دون كتابة أي سطر JavaScript؟',
    },
    options: [
      { en: 'An accessible, keyboard-operable disclosure toggle (Enter/Space) whose open state exposes aria-expanded natively', ar: 'زر كشف وإخفاء متاح يعمل بلوحة المفاتيح (Enter/Space) ويدير حالة الفتح والإغلاق لقارئات الشاشة تلقائياً' },
      { en: 'A full-screen modal backdrop that traps Tab focus', ar: 'نافذة منبثقة تملأ الشاشة وتحجز التركيز بداخلها' },
      { en: 'A tooltip that appears only on mouse hover', ar: 'تلميح يظهر فقط عند تمرير الفأرة' },
      { en: 'A form input that submits "FAQ" as a hidden value', ar: 'حقل نموذج يرسل كلمة FAQ كقيمة مخفية' },
    ],
    correctIndex: 0,
    explanation: {
      en: '<details> + <summary> gives you a native accordion/disclosure widget with built-in keyboard navigation and accessibility semantics zero-JS.',
      ar: 'يمنحك <details> مع <summary> آلية طي وفتح متاحة بالكامل تعمل بالفأرة ولوحة المفاتيح دون الحاجة لـ JavaScript.',
    },
  },
  {
    id: 'html-exam-19',
    languageId: 'html',
    topicTag: { en: 'Iframe Sandboxing', ar: 'عزل الإطارات المضمنة' },
    difficulty: 'synthesis',
    codeSnippet: `<iframe src="https://untrusted-widget.example/embed" sandbox="allow-scripts"></iframe>`,
    question: {
      en: 'With sandbox="allow-scripts" (and NOT allow-same-origin), what happens if the embedded script tries to read window.parent.localStorage or submit a top-level redirect?',
      ar: 'مع سمة sandbox="allow-scripts" (بدون allow-same-origin)، ماذا يحدث إذا حاول السكربت المضمن قراءة window.parent.localStorage أو إعادة توجيه الصفحة الأم؟',
    },
    options: [
      { en: 'It succeeds if both URLs use HTTPS', ar: 'ينجح إذا كان كلا الموقعين يعملان عبر HTTPS' },
      { en: 'The browser isolates the iframe into an opaque null origin and blocks parent storage access, form submission, and top-level navigation', ar: 'يعزل المتصفح الإطار في أصل فارغ ومستقل (opaque origin) ويمنع الوصول لتخزين الصفحة الأم أو إرسال النماذج أو إعادة توجيه النافذة الرئيسية' },
      { en: 'allow-scripts automatically grants allow-top-navigation too', ar: 'سمة allow-scripts تمنح تلقائياً صلاحية إعادة توجيه النافذة الأم' },
      { en: 'The iframe stops rendering HTML and turns into plain text', ar: 'يتحول محتوى الإطار إلى نص خام فقط' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The sandbox attribute enables least-privilege containment: scripts can execute inside the sandboxed box, yet remain blocked from parent DOM, cookies/storage, popups, and top-level redirects unless explicitly allowed.',
      ar: 'سمة sandbox تطبق مبدأ أقل صلاحية ممكنة؛ يُسمح بتشغيل السكربت مع حجب التخزين والنماذج وتوجيه الصفحة الأم.',
    },
  },
  {
    id: 'html-exam-20',
    languageId: 'html',
    topicTag: { en: 'Script Loading Attributes', ar: 'تحميل ملفات السكربت' },
    difficulty: 'synthesis',
    codeSnippet: `<head>
  <script src="/analytics.js" async></script>
  <script src="/app.js" defer></script>
</head>`,
    question: {
      en: 'Which statement accurately contrasts async vs defer for scripts placed inside <head>?',
      ar: 'ما الفرق الدقيق بين async و defer لملفات JavaScript الموضوعة داخل <head>؟',
    },
    options: [
      { en: 'async executes immediately upon download (pausing HTML parsing, unordered), while defer downloads in parallel and executes in document order right before DOMContentLoaded', ar: 'ينفَّذ async فور انتهاء تنزيله (ما قد يوقف التحليل وبترتيب غير مضمون)، بينما ينفَّذ defer بعد اكتمال تحليل HTML وبالترتيب قبل DOMContentLoaded' },
      { en: 'defer blocks HTML parsing while downloading the file, whereas async never blocks anything', ar: 'يوقف defer تحليل HTML أثناء التحميل بينما لا يوقف async شيئاً' },
      { en: 'async guarantees strict execution order across multiple scripts', ar: 'يضمن async الترتيب التسلسلي لعدة ملفات سكربت' },
      { en: 'defer only runs scripts when the user scrolls to the footer', ar: 'لا يشغّل defer الملف إلا بعد وصول المستخدم لنهاية الصفحة' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Use defer for application scripts that depend on the parsed DOM and script ordering; use async for independent scripts like analytics where execution order doesn’t matter.',
      ar: 'استخدم defer لملفات التطبيق المعتمدة على شجرة DOM وبالترتيب الصحيح، و async للسكربتات المستقلة مثل الإحصائيات.',
    },
  },
  {
    id: 'html-exam-21',
    languageId: 'html',
    topicTag: { en: 'ARIA Rules', ar: 'قواعد ARIA وإتاحة الوصول' },
    difficulty: 'synthesis',
    question: {
      en: 'According to the First Rule of ARIA, when should you reach for role="button" and aria-label on a <div> instead of a native <button>?',
      ar: 'وفق القاعدة الأولى لاستخدام ARIA، متى تستخدم role="button" و aria-label على <div> بدلاً من <button> الأصلي؟',
    },
    options: [
      { en: 'Whenever you want custom CSS borders, because <button> cannot be styled', ar: 'عند الرغبة في تصميم مخصص لأن <button> لا يقبل تنسيقات CSS' },
      { en: 'Only when a native HTML semantic element cannot achieve the required behavior—otherwise ALWAYS prefer native <button>', ar: 'فقط عندما يتعذر على أي عنصر HTML أصلي تقديم السلوك المطلوب؛ وإلا فالأولوية دائماً للعنصر الأصلي <button>' },
      { en: 'On every clickable element to double accessibility coverage', ar: 'على كل عنصر تفاعلي لمضاعفة دعم قارئات الشاشة' },
      { en: 'Whenever the page uses Arabic RTL direction', ar: 'عندما تكون الصفحة باللغة العربية من اليمين لليسار' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'A <div role="button"> does NOT automatically gain keyboard Tab focus, Enter/Space key activation, or disabled state handling—native <button> gives all of those free and reliably.',
      ar: 'إضافة role="button" لا تمنح <div> التركيز بلوحة المفاتيح ولا التفعيل بـ Enter/Space ولا دعم التعطيل كما يفعل <button> تلقائياً.',
    },
  },
  {
    id: 'html-exam-22',
    languageId: 'html',
    topicTag: { en: 'VS Code Emmet & Snippets', ar: 'اختصارات Emmet في VS Code' },
    difficulty: 'applied',
    question: {
      en: 'Inside VS Code, what HTML structure is produced when you type ul.nav-list>li*3>a and press Tab?',
      ar: 'داخل VS Code، ما البنية الناتجة عند كتابة الاختصار ul.nav-list>li*3>a ثم الضغط على Tab؟',
    },
    options: [
      { en: 'Three separate <ul> lists each with one <a>', ar: 'ثلاث قوائم <ul> منفصلة في كل منها رابط واحد' },
      { en: 'One <ul class="nav-list"> containing 3 <li> items, each wrapping an <a> link', ar: 'قائمة <ul class="nav-list"> واحدة وبداخلها 3 عناصر <li> داخل كل منها وسم <a>' },
      { en: 'An invalid nested tag error flagged by HTMLHint', ar: 'خطأ تداخل وسوم في HTMLHint' },
      { en: 'A <nav> container with a CSS class named li*3', ar: 'عنصر <nav> بفئة اسمها li*3' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In Emmet syntax, . sets class, > nests child elements, and *3 multiplies the preceding element (li>a) three times—a massive productivity booster in VS Code.',
      ar: 'في اختصارات Emmet، النقطة تحدد class و > للتداخل الداخلي و *3 للتكرار، مما يسرّع بناء قوالب HTML في VS Code.',
    },
  },
  {
    id: 'html-exam-23',
    languageId: 'html',
    topicTag: { en: 'Figure & Figcaption', ar: 'الوسائط التوضيحية والشرح' },
    difficulty: 'applied',
    codeSnippet: `<figure>
  <img src="/arch-diagram.png" alt="Request routing from CDN to API">
  <figcaption>Figure 2.1: Edge caching layer reduces origin hits by 64%.</figcaption>
</figure>`,
    question: {
      en: 'Why use <figure> + <figcaption> instead of a plain <div> + <p> here?',
      ar: 'لماذا نستخدم <figure> و <figcaption> بدلاً من <div> و <p> في هذه الحالة؟',
    },
    options: [
      { en: '<figure> programmatically associates the self-contained visual (image, chart, or code block) with its descriptive caption', ar: 'يربط <figure> العنصر البصري المستقل (صورة أو مخطط أو كود) بتسميته التوضيحية برمجياً ودلالياً' },
      { en: '<figcaption> replaces the need for an alt attribute on <img>', ar: 'يغني <figcaption> تماماً عن كتابة سمة alt داخل <img>' },
      { en: '<figure> floats the image to the right side automatically', ar: 'يقوم <figure> بمحاذاة الصورة لليمين تلقائياً' },
      { en: '<figcaption> can only appear above images', ar: 'لا يجوز وضع <figcaption> إلا أعلى الصورة' },
    ],
    correctIndex: 0,
    explanation: {
      en: '<figure> groups referenced media/diagrams with <figcaption>, while alt on <img> remains necessary for visually impaired users to know what is inside the graphic itself.',
      ar: 'عنصر <figure> يربط المحتوى التوضيحي بشرحه في <figcaption> مع بقاء سمة alt ضرورية لوصف الصورة نفسها.',
    },
  },
  {
    id: 'html-exam-24',
    languageId: 'html',
    topicTag: { en: 'HTML Entities & Escaping', ar: 'الرموز المحجوزة وتهريب الكود' },
    difficulty: 'debug',
    codeSnippet: `<p>Display a button using <button>Save</button> in HTML.</p>`,
    question: {
      en: 'What renders in the browser for the snippet above, and how do you fix it if you meant to show the literal text "<button>Save</button>"?',
      ar: 'ماذا يعرض المتصفح في السطر التالي، وكيف تصححه إذا أردت إظهار النص الحرفي "<button>Save</button>" للمستخدم؟',
    },
    options: [
      { en: 'The browser renders an actual clickable button; escape brackets as &lt;button&gt;Save&lt;/button&gt; (typically inside <code>)', ar: 'يعرض المتصفح زراً حقيقياً قابلاً للنقر؛ ويجب تهريب الأقواس عبر &lt;button&gt;Save&lt;/button&gt; داخل <code>' },
      { en: 'The browser prints the literal tag automatically inside <p>', ar: 'يطبع المتصفح الوسم كنص حرفي تلقائياً داخل <p>' },
      { en: 'Wrapping it in quotes "<button>" stops HTML parsing', ar: 'وضع علامتي تنصيص يوقف تحليل الوسوم' },
      { en: 'Using <pre> alone converts tags into escaped entities', ar: 'وسم <pre> وحده يحوّل الوسوم إلى نص مهرب' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'The HTML parser treats any raw <tag>—even inside <p> or <pre>—as a live element. Escaping < and > with &lt; and &gt; displays literal markup safely and also prevents XSS injection.',
      ar: 'المحلل يفسر أي <tag> خام كعنصر فعلي حتى داخل <p> و <pre>؛ لذا يجب استبدالها بـ &lt; و &gt; لإظهار الكود كنص وحمايته من XSS.',
    },
  },
  {
    id: 'html-exam-25',
    languageId: 'html',
    topicTag: { en: 'Select vs Datalist', ar: 'قائمة الاختيار المقيّدة والمرنة' },
    difficulty: 'synthesis',
    question: {
      en: 'When building an input where users should pick from suggested cities OR freely type a small town not on the list, which native HTML element fits best?',
      ar: 'عند بناء حقل يتيح اختيار مدينة من قائمة مقترحة مع السماح أيضاً بكتابة اسم بلدة غير موجودة بالقائمة، أي أسلوب HTML أنسب؟',
    },
    options: [
      { en: '<input list="cities"> paired with <datalist id="cities">', ar: 'عنصر <input list="cities"> مرتبطاً بـ <datalist id="cities">' },
      { en: '<select> because it automatically allows arbitrary custom typing', ar: 'عنصر <select> لأنه يسمح بالكتابة الحرة تلقائياً' },
      { en: '<input type="radio"> inside <select>', ar: 'عناصر radio داخل <select>' },
      { en: '<textarea list="cities">', ar: 'وسم <textarea list="cities">' },
    ],
    correctIndex: 0,
    explanation: {
      en: '<select> restricts choices strictly to its <option> list, whereas <input list="..."> + <datalist> gives autocomplete suggestions while still accepting free-form input.',
      ar: 'عنصر <select> يقيد المستخدم بالخيارات المحددة فقط، بينما <input list> مع <datalist> يوفر اقتراحات مع حرية الكتابة.',
    },
  },
  {
    id: 'html-exam-26',
    languageId: 'html',
    topicTag: { en: 'SVG vs Raster Images', ar: 'رسومات SVG مقابل الصور النقطية' },
    difficulty: 'applied',
    question: {
      en: 'Why are brand icons and architectural diagrams usually shipped as inline or linked <svg> rather than PNG, while photographs use WebP/AVIF/JPEG?',
      ar: 'لماذا تُستخدم صيغة SVG للأيقونات والمخططات الهندسية بينما تُستخدم WebP/AVIF/JPEG للصور الفوتوغرافية؟',
    },
    options: [
      { en: 'SVG stores mathematical vector paths that scale infinitely razor-sharp and can be styled with CSS; raster formats compress complex photographic pixels better', ar: 'تعتمد SVG على مسارات متجهة تحافظ على حدة الحواف عند أي تكبير وتُنسّق بـ CSS، بينما الصور النقطية تضغط تفاصيل التصوير الحقيقي بكفاءة أعلى' },
      { en: 'Browsers cannot display PNG files inside <header>', ar: 'لا تستطيع المتصفحات عرض صور PNG داخل <header>' },
      { en: 'SVG files cannot be cached by HTTP servers', ar: 'ملفات SVG غير قابلة للتخزين المؤقت' },
      { en: 'Photographs take fewer bytes when converted to raw SVG polygons', ar: 'الصور الفوتوغرافية تكون أصغر حجماً عند تحويلها إلى مضلعات SVG' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Vector graphics (SVG) stay crisp at 1x, 2x, and 4x Retina densities with tiny file sizes for geometric shapes, while photographic scenes belong in raster WebP/AVIF.',
      ar: 'الرسوم المتجهة SVG تبقى حادة على كل الشاشات بحجم صغير للأشكال والخطوط، أما الصور الطبيعية فتحتاج ضغطاً نقطياً.',
    },
  },
  {
    id: 'html-exam-27',
    languageId: 'html',
    topicTag: { en: 'Void Elements & Parsing', ar: 'العناصر المفردة وإغلاق الوسوم' },
    difficulty: 'debug',
    codeSnippet: `<div>
  <label for="bio">Bio</label>
  <input id="bio" type="text">
  <img src="/avatar.png" alt="User">
  <p>Saved status: <strong>Active</p></strong>
</div>`,
    question: {
      en: 'Identify the two HTML syntax facts in this snippet.',
      ar: 'أي جملة تصف بدقة صحة العناصر وبنية التداخل في هذا الكود؟',
    },
    options: [
      { en: '<input> and <img> are valid void elements needing no closing tag, whereas <p><strong>Active</p></strong> has improperly crossed/misnested closing tags', ar: 'عناصر <input> و <img> مفردة لا تحتاج وسم إغلاق، بينما <p><strong>Active</p></strong> متداخلة بشكل متقاطع خاطئ' },
      { en: '<img> must always have </img> in HTML5 or the image fails to load', ar: 'يجب إغلاق <img> بـ </img> وإلا تفشل الصورة في الظهور' },
      { en: '<input> cannot appear outside a <form>', ar: 'لا يُسمح بوجود <input> خارج <form>' },
      { en: '<strong> cannot exist inside <p>', ar: 'لا يصح وضع <strong> داخل <p>' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Void elements (<meta>, <link>, <img>, <input>, <br>, <hr>) never take closing tags. Regular elements must nest like LIFO brackets: <p><strong>Active</strong></p>.',
      ar: 'العناصر المفردة مثل img و input لا يُكتب لها وسم إغلاق. أما الوسوم العادية فيجب أن تُغلق بالعكس تماماً كما فُتحت.',
    },
  },
  {
    id: 'html-exam-28',
    languageId: 'html',
    topicTag: { en: 'Autocomplete & Mobile UX', ar: 'الإكمال التلقائي وتجربة الهاتف' },
    difficulty: 'applied',
    codeSnippet: `<label for="otp">One-time code</label>
<input id="otp" name="otp" type="text" inputmode="numeric" autocomplete="one-time-code">`,
    question: {
      en: 'What practical benefit does pairing type="text" + inputmode="numeric" + autocomplete="one-time-code" achieve over type="number"?',
      ar: 'ما الفائدة العملية من الجمع بين type="text" و inputmode="numeric" و autocomplete="one-time-code" بدلاً من type="number"؟',
    },
    options: [
      { en: 'It preserves leading zeros (like "048219"), avoids number spinner arrows, opens the numeric keypad on mobile, and enables SMS code autofill', ar: 'يحافظ على الأصفار البادئة مثل 048219 ويزيل أسهم الأرقام ويفتح لوحة الأرقام على الهاتف ويدعم تعبئة رمز الرسائل تلقائياً' },
      { en: 'It prevents JavaScript from reading .value', ar: 'يمنع JavaScript من قراءة قيمة الحقل' },
      { en: 'type="number" is disallowed in HTML5 forms', ar: 'نوع type="number" ممنوع في نماذج HTML5' },
      { en: 'autocomplete="one-time-code" hashes the code with SHA-256', ar: 'يشفر الرمز تلقائياً بخوارزمية SHA-256' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'type="number" is for quantities you do math on (not ZIP codes, phone numbers, or OTPs where leading zeros and scroll-wheel changes cause bugs). inputmode gives the numeric keypad safely.',
      ar: 'نوع number مخصص للأرقام الحسابية لا للرموز أو الهواتف؛ لأن الأصفار الأولى قد تُفقد وتظهر أسهم غير مناسبة، بينما inputmode يعطي لوحة أرقام نظيفة.',
    },
  },
  {
    id: 'html-exam-29',
    languageId: 'html',
    topicTag: { en: 'Time, Meter, Progress', ar: 'الوسوم الدلالية المتخصصة' },
    difficulty: 'applied',
    codeSnippet: `<article>
  <p>Published on <time datetime="2026-11-25">Nov 25, 2026</time></p>
  <label for="upload">Upload:</label>
  <progress id="upload" value="70" max="100">70%</progress>
</article>`,
    question: {
      en: 'Why do <time datetime="..."> and <progress> improve both machine readability and accessibility?',
      ar: 'لماذا يحسن استخدام <time datetime="..."> و <progress> الفهم الآلي وإتاحة الوصول؟',
    },
    options: [
      { en: '<time> provides an unambiguous ISO date for search engines while rendering localized text; <progress> exposes native progressbar semantics to assistive tech', ar: 'يوفر <time> تاريخ ISO واضحاً لمحركات البحث مع نص مقروء للبشر، ويعرض <progress> دوراً أصلياً لشريط التقدم لقارئات الشاشة' },
      { en: '<time> automatically converts timezones to the user’s clock', ar: 'يحوّل <time> المنطقة الزمنية تلقائياً لساعة المستخدم' },
      { en: '<progress> automatically uploads files via AJAX', ar: 'يرفع <progress> الملفات تلقائياً للخادم' },
      { en: 'Both tags only work inside <table> cells', ar: 'يعمل هذان الوسمان داخل خلايا الجداول فقط' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Machine-readable datetime="2026-11-25" lets crawlers and calendars parse dates reliably regardless of UI language, and <progress> natively announces completion percentage.',
      ar: 'سمة datetime تعطي تاريخاً معيارياً موثوقاً للأنظمة أياً كانت لغة العرض، و <progress> يعلن نسبة التقدم لقارئات الشاشة.',
    },
  },
  {
    id: 'html-exam-30',
    languageId: 'html',
    topicTag: { en: 'Full-Track Synthesis', ar: 'تكامل مسار HTML بالكامل' },
    difficulty: 'synthesis',
    question: {
      en: 'Before deploying a multi-page HTML site built in VS Code, which combination of checks proves the markup is production-grade?',
      ar: 'قبل نشر موقع HTML متعدد الصفحات أنشأته في VS Code، أي حزمة فحوصات تؤكد جودة البنية للاعتماد الإنتاجي؟',
    },
    options: [
      { en: 'Valid <!DOCTYPE html>, clean semantic landmarks (<header>/<nav>/<main>/<footer>), sequential headings, working relative links over Live Server, zero HTMLHint/W3C validator errors, labeled forms, and alt text on every informative image', ar: 'وجود <!DOCTYPE html> ومعالم دلالية سليمة وتدرج عناوين متسلسل وروابط نسبية تعمل عبر Live Server وخلو الصفحة من أخطاء W3C/HTMLHint وتسميات <label> للنماذج ونصوص alt للصور' },
      { en: 'Wrapping every block in <div> with inline style attributes and testing only via file://', ar: 'تغليف كل العناصر بـ <div> مع تنسيقات style مباشرة والاختبار عبر file:// فقط' },
      { en: 'Hiding validation errors with novalidate and placing CSS inside <title>', ar: 'إخفاء أخطاء التحقق بـ novalidate ووضع التنسيقات داخل <title>' },
      { en: 'Removing lang and dir attributes from <html> so browsers guess language dynamically', ar: 'حذف سمات lang و dir من <html> ليخمن المتصفح اللغة' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Production HTML combines valid syntax (W3C/HTMLHint), semantic structure, accessible labels/landmarks, and realistic HTTP testing via VS Code Live Server.',
      ar: 'كود HTML الاحترافي يجمع بين صحة البنية القياسية والدلالة السليمة وإتاحة الوصول الكاملة والاختبار عبر خادم محلي مثل Live Server.',
    },
  },
];

export const cssTrackExamQuestions: TrackExamQuestion[] = [
  {
    id: 'css-exam-01',
    languageId: 'css',
    topicTag: { en: 'Specificity Calculation', ar: 'حساب أولوية المحددات' },
    difficulty: 'debug',
    codeSnippet: `/* Rule A */ #sidebar .card a.btn { color: black; }
/* Rule B */ body main div section ul li a.btn.primary { color: gray; }`,
    question: {
      en: 'Which color applies to <a class="btn primary"> inside #sidebar .card, and why?',
      ar: 'أي لون يُطبَّق فعلياً على <a class="btn primary"> داخل #sidebar .card، ولماذا؟',
    },
    options: [
      { en: 'gray, because Rule B lists more total selectors (8 vs 4)', ar: 'gray، لأن القاعدة B تحتوي على عدد أكبر من العناصر (8 مقابل 4)' },
      { en: 'black, because Rule A has an ID selector (1, 2, 1), outranking Rule B (0, 2, 7)', ar: 'black، لأن القاعدة A تحتوي على محدّد معرّف ID بوزن (1,2,1) وهو أعلى من (0,2,7)' },
      { en: 'gray, because Rule B appears later in the stylesheet', ar: 'gray، لأن القاعدة B كُتبت لاحقاً في الملف' },
      { en: 'Neither—the browser averages conflicting colors', ar: 'لا يطبق أي منهما لأن المتصفح يمزج اللونين' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Specificity is compared lexicographically by (IDs, classes/attributes/pseudo-classes, elements). Even 1 ID (1,2,1) beats any number of classes/elements without an ID (0,2,7).',
      ar: 'تُقارن الأولوية بالأعمدة (IDs، الفئات، العناصر). وجود ID واحد (1,2,1) يتغلب على أي عدد من الفئات والعناصر (0,2,7).',
    },
  },
  {
    id: 'css-exam-02',
    languageId: 'css',
    topicTag: { en: 'Box Model Sizing', ar: 'نموذج الصندوق box-sizing' },
    difficulty: 'applied',
    codeSnippet: `.card {
  box-sizing: content-box;
  width: 300px;
  padding: 20px;
  border: 5px solid #111;
}`,
    question: {
      en: 'What is the total rendered width of .card on screen, and how does box-sizing: border-box change it?',
      ar: 'ما العرض الفعلي المرسوم للعنصر .card على الشاشة، وكيف يغيره box-sizing: border-box؟',
    },
    options: [
      { en: '300px currently; border-box expands it to 350px', ar: '300px حالياً؛ و border-box يزيده إلى 350px' },
      { en: '350px currently (300 + 20*2 + 5*2); switching to border-box keeps total rendered width at 300px', ar: '350px حالياً (300 + 40 + 10)؛ ومع border-box يصبح العرض الكلي 300px شاملاً الحشو والحدود' },
      { en: '325px currently because borders overlap padding', ar: '325px لأن الحدود تتداخل مع الحشو' },
      { en: '250px currently because padding shrinks content width', ar: '250px لأن الحشو يُقتطع من العرض' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Under default content-box, padding (40px) and border (10px) add onto width (300px -> 350px), often causing 100% layouts to overflow. border-box includes padding and border inside the declared 300px.',
      ar: 'في content-box الافتراضي تُضاف الهوامش الداخلية والحدود فوق العرض فتصبح 350px. أما border-box فيحفظ العرض الإجمالي 300px.',
    },
  },
  {
    id: 'css-exam-03',
    languageId: 'css',
    topicTag: { en: 'Margin Collapsing', ar: 'تداخل الهوامش العمودية' },
    difficulty: 'debug',
    codeSnippet: `h2 { margin-bottom: 24px; }
p  { margin-top: 16px; }`,
    question: {
      en: 'When <h2> sits directly above <p> in normal document flow, how much vertical space separates them?',
      ar: 'عندما يقع <h2> فوق <p> مباشرة في التدفق الطبيعي، ما المسافة العمودية بينهما؟',
    },
    options: [
      { en: '40px (24 + 16)', ar: '40px (مجموع 24 + 16)' },
      { en: '24px, because adjacent vertical margins in block flow collapse to the larger value', ar: '24px فقط، لأن الهوامش العمودية المتجاورة في التدفق العادي تندمج وتأخذ القيمة الأكبر' },
      { en: '16px, because the second element always wins', ar: '16px لأن العنصر الثاني يفرض هامشه' },
      { en: '8px (the difference between the two margins)', ar: '8px وهو الفرق بين القيمتين' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Block-level adjacent vertical margins collapse into max(24px, 16px) = 24px. Note: flex and grid children do NOT collapse margins!',
      ar: 'في التدفق الكتلي العادي تندمج الهوامش العمودية المتجاورة بأخذ الأكبر (24px)، بينما لا يحدث هذا الاندماج داخل Flex أو Grid.',
    },
  },
  {
    id: 'css-exam-04',
    languageId: 'css',
    topicTag: { en: 'Relative Units (rem vs em)', ar: 'الوحدات النسبية rem و em' },
    difficulty: 'debug',
    codeSnippet: `html { font-size: 16px; }
.menu { font-size: 1.5em; }
.menu-item { font-size: 1.5em; }`,
    question: {
      en: 'What font size does .menu-item compute to, and why do design systems prefer rem for nested components?',
      ar: 'كم يبلغ حجم الخط المحسوب لـ .menu-item، ولماذا تفضل أنظمة التصميم استخدام rem في المكونات المتداخلة؟',
    },
    options: [
      { en: '24px; rem and em behave identically', ar: '24px؛ فـ rem و em متطابقان تماماً' },
      { en: '36px (16 * 1.5 * 1.5) due to compounding em inheritance; rem always references root <html> (24px), avoiding runaway scaling', ar: '36px بسبب تضاعف em التراكمي عبر الآباء؛ بينما تقيس rem دائماً من الجذر html فتبقى 24px مستقرة' },
      { en: '16px because em only reads body', ar: '16px لأن em تقرأ من body فقط' },
      { en: '18px because nested em values average together', ar: '18px لأن المتصفح يحسب المتوسط' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'em compounds relative to each parent element’s font-size (16 -> 24 -> 36). rem always anchors to the root <html> font-size while still honoring user browser accessibility font zoom.',
      ar: 'وحدة em تتضاعف مع كل عنصر أب متداخل، بينما rem ترتبط دائماً بحجم الخط الجذري <html> مع احترام إعدادات التكبير للمستخدم.',
    },
  },
  {
    id: 'css-exam-05',
    languageId: 'css',
    topicTag: { en: 'Combinators & Pseudo-Classes', ar: 'المحدّدات المركبة' },
    difficulty: 'applied',
    codeSnippet: `ul li + li {
  border-top: 1px solid #e7e7e7;
}`,
    question: {
      en: 'In a 4-item list, which <li> elements receive the top border?',
      ar: 'في قائمة مكونة من 4 عناصر <li>، أي العناصر يحصل على border-top؟',
    },
    options: [
      { en: 'Only the first <li>', ar: 'العنصر الأول فقط' },
      { en: 'Items 2, 3, and 4—the adjacent sibling combinator (+) matches every <li> immediately preceded by another <li>', ar: 'العناصر 2 و 3 و 4؛ لأن محدّد الشقيق المجاور (+) يستهدف كل <li> يسبقه <li> مباشرة' },
      { en: 'Only the last <li>', ar: 'العنصر الأخير فقط' },
      { en: 'All 4 <li> elements equally', ar: 'جميع العناصر الأربعة بالتساوي' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'li + li (often called the "lobotomized owl" or adjacent sibling pattern) cleanly adds dividers *between* list items without adding an unwanted top border on item 1.',
      ar: 'المحدد li + li يضيف الفواصل بين العناصر فقط دون وضع حد علوي فوق العنصر الأول.',
    },
  },
  {
    id: 'css-exam-06',
    languageId: 'css',
    topicTag: { en: 'Positioning Context', ar: 'سياق التموضع absolute و relative' },
    difficulty: 'debug',
    codeSnippet: `.card { padding: 16px; }
.badge { position: absolute; top: 8px; right: 8px; }`,
    question: {
      en: 'Why does .badge fly off to the top-right corner of the entire browser page instead of staying inside .card?',
      ar: 'لماذا ينتقل .badge إلى الزاوية العليا اليمنى من الصفحة كلها بدلاً من البقاء داخل .card؟',
    },
    options: [
      { en: 'position: absolute ignores padding completely', ar: 'position: absolute يتجاهل الحشو' },
      { en: '.card still has default position: static, so .badge searches up to the nearest positioned ancestor (or viewport)', ar: 'العنصر .card يحمل القيمة الافتراضية static، لذا يبحث .badge عن أقرب أب متموضع مثل relative أو ينتهي إلى نافذة المتصفح' },
      { en: 'top and right cannot be combined with pixels', ar: 'لا يمكن جمع top و right بقيم px' },
      { en: 'position: absolute requires display: flex on the child', ar: 'يتطلب position: absolute وجود display: flex على الابن' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Absolute positioning anchors to the nearest ancestor with position other than static (typically position: relative on .card).',
      ar: 'التموضع المطلق absolute يتموضع نسبةً لأقرب أب يمتلك position غير static (وعادةً نضع position: relative على .card).',
    },
  },
  {
    id: 'css-exam-07',
    languageId: 'css',
    topicTag: { en: 'Stacking Context & Z-Index', ar: 'سياق التراكب z-index' },
    difficulty: 'debug',
    codeSnippet: `.header { position: relative; z-index: 10; }
.header .dropdown { position: absolute; z-index: 9999; }
.hero { position: relative; z-index: 20; }`,
    question: {
      en: 'Why does .hero cover .dropdown even though .dropdown has z-index: 9999?',
      ar: 'لماذا يغطي .hero على القائمة المنسدلة .dropdown رغم أن لها z-index: 9999؟',
    },
    options: [
      { en: 'z-index values above 1000 are ignored by CSS', ar: 'يتجاهل CSS أي قيمة z-index تتجاوز 1000' },
      { en: '.header creates its own stacking context with z-index: 10, so 9999 only orders children INSIDE .header—never above .hero (z-index: 20)', ar: 'عنصر .header أنشأ stacking context خاصاً برقم 10، لذا رقم 9999 يرتب الأبناء داخله فقط ولا يتفوق على .hero ذي الرقم 20' },
      { en: 'position: absolute cannot stack above position: relative', ar: 'العنصر absolute لا يمكن أن يعلو فوق relative' },
      { en: 'z-index requires opacity: 0.99 to activate', ar: 'لا يعمل z-index إلا مع opacity: 0.99' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Stacking contexts act like locked folders: a child’s z-index: 9999 cannot escape its parent’s z-index: 10 when competing against a sibling context (.hero at z-index: 20).',
      ar: 'كل سياق تراكب يقيّد أبناءه داخله؛ لا يمكن لابن داخل .header (10) أن يسبق شقيقاً خارجياً يملك (20) مهما كبر رقمه الداخلي.',
    },
  },
  {
    id: 'css-exam-08',
    languageId: 'css',
    topicTag: { en: 'Position Sticky Pitfall', ar: 'مشكلة position: sticky' },
    difficulty: 'debug',
    question: {
      en: 'You set .sidebar { position: sticky; top: 24px; }, yet it scrolls away with the page instead of sticking. What are the two most common causes?',
      ar: 'كتبت .sidebar { position: sticky; top: 24px; } لكنه يتحرك مع التمرير ولا يثبت. ما السببان الأكثر شيوعاً؟',
    },
    options: [
      { en: 'An ancestor has overflow: hidden / auto / scroll set, OR the grid/flex item defaults to align-self: stretch (leaving no room to slide inside its parent)', ar: 'وجود overflow: hidden أو auto على عنصر أب، أو بقاء ارتفاع العنصر ممتداً بـ align-self: stretch على كامل ارتفاع الشبكة/الصف' },
      { en: 'sticky only works with bottom: 0', ar: 'يعمل sticky مع bottom: 0 فقط' },
      { en: 'sticky is disabled inside <aside>', ar: 'يتعطل sticky داخل وسم <aside>' },
      { en: 'sticky requires position: relative on <body>', ar: 'يتطلب وجود position: relative على <body>' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Any overflow clipping ancestor breaks sticky viewport pinning, and inside Flex/Grid containers you often need align-self: flex-start so the sticky box is shorter than the row.',
      ar: 'أي overflow على عنصر أب يكسر sticky، كما يجب وضع align-self: start داخل Flex/Grid حتى يملك العنصر مساحة للانزلاق.',
    },
  },
  {
    id: 'css-exam-09',
    languageId: 'css',
    topicTag: { en: 'Flexbox Main vs Cross Axis', ar: 'محاور Flexbox' },
    difficulty: 'applied',
    codeSnippet: `.toolbar {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
}`,
    question: {
      en: 'Because flex-direction is column, what do justify-content and align-items control now?',
      ar: 'مع تعيين flex-direction: column، ماذا يتحكم كل من justify-content و align-items الآن؟',
    },
    options: [
      { en: 'justify-content remains horizontal and align-items remains vertical', ar: 'يبقى justify-content أفقياً و align-items عمودياً' },
      { en: 'justify-content distributes items vertically (main axis), and align-items centers them horizontally (cross axis)', ar: 'يتحكم justify-content بالتوزيع العمودي (المحور الرئيسي)، و align-items بالمحاذاة الأفقية (المحور المتقاطع)' },
      { en: 'Both properties center vertically when column is set', ar: 'تتحكم الخاصيتان معاً بالمحاذاة العمودية' },
      { en: 'align-items becomes disabled in column direction', ar: 'يتعطل عمل align-items في الاتجاه العمودي' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'justify-content ALWAYS works along the main axis (vertical when flex-direction: column), and align-items ALWAYS works along the perpendicular cross axis.',
      ar: 'تعمل justify-content دائماً على المحور الرئيسي (العمودي في column)، و align-items على المحور المتقاطع (الأفقي).',
    },
  },
  {
    id: 'css-exam-10',
    languageId: 'css',
    topicTag: { en: 'Flex Shorthand & Shrinking', ar: 'انكماش Flex ومنع قص النصوص' },
    difficulty: 'debug',
    codeSnippet: `.row { display: flex; }
.title { flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }`,
    question: {
      en: 'Often a flex child with long text stretches the .row wider than its container instead of truncating with "...". Which rule fixes this classic Flexbox bug?',
      ar: 'أحياناً يتمدد الابن في Flexbox مع النص الطويل متجاوزاً عرض الأب بدلاً من القص بـ "...". ما الخاصية التي تحل هذه المشكلة؟',
    },
    options: [
      { en: 'Set min-width: 0 on .title (overriding Flexbox’s default min-width: auto)', ar: 'إضافة min-width: 0 على .title لتجاوز القيمة الافتراضية min-width: auto في Flexbox' },
      { en: 'Set flex-grow: 100 on .title', ar: 'رفع flex-grow إلى 100' },
      { en: 'Replace display: flex with display: inline-block', ar: 'تحويل الأب إلى inline-block' },
      { en: 'Add z-index: 1 to .row', ar: 'إضافة z-index: 1 على الأب' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Flex items default to min-width: auto, preventing them from shrinking below their intrinsic text width. Adding min-width: 0 allows flex: 1 + text-overflow: ellipsis to work.',
      ar: 'عناصر Flex تأخذ min-width: auto افتراضياً مما يمنع تقلصها تحت عرض النص. إضافة min-width: 0 تسمح بقص النص بسلاسة.',
    },
  },
  {
    id: 'css-exam-11',
    languageId: 'css',
    topicTag: { en: 'CSS Grid Responsive Tracks', ar: 'شبكة CSS المتجاوبة بدون Media Queries' },
    difficulty: 'synthesis',
    codeSnippet: `.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
}`,
    question: {
      en: 'What layout behavior does repeat(auto-fit, minmax(240px, 1fr)) produce across phone, tablet, and desktop widths?',
      ar: 'ما السلوك التخطيطي الذي ينتجه repeat(auto-fit, minmax(240px, 1fr)) عبر شاشات الهاتف واللوحي وسطح المكتب؟',
    },
    options: [
      { en: 'Always forces 3 fixed 240px columns regardless of viewport width', ar: 'يفرض 3 أعمدة ثابتة بعرض 240px مهما كان حجم الشاشة' },
      { en: 'Automatically fits as many >=240px columns as fit the container, stretching columns evenly (1fr) and wrapping neatly on narrow screens without media queries', ar: 'يضع أكبر عدد ممكن من الأعمدة بعرض لا يقل عن 240px ويمددها بالتساوي (1fr) ويلتف تلقائياً في الشاشات الضيقة دون media queries' },
      { en: 'Stacks every item vertically until width > 1200px', ar: 'يرص العناصر عمودياً حتى يتجاوز العرض 1200px' },
      { en: 'Causes horizontal overflow when fewer than 3 cards exist', ar: 'يسبب تمرير أفقي إذا قل عدد البطاقات عن 3' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Combining repeat(auto-fit, minmax(min, 1fr)) creates a fluid, media-query-free responsive grid where tracks wrap as space shrinks and share leftover space cleanly.',
      ar: 'هذا النمط يبني شبكة مرنة تتكيف تلقائياً مع عرض الحاوية مع ضمان حد أدنى 240px وتوزيع المساحة المتبقية بالتساوي.',
    },
  },
  {
    id: 'css-exam-12',
    languageId: 'css',
    topicTag: { en: 'Auto-Fill vs Auto-Fit', ar: 'الفرق بين auto-fill و auto-fit' },
    difficulty: 'synthesis',
    question: {
      en: 'In a 1200px grid with minmax(250px, 1fr) and ONLY 2 cards inside, how does auto-fit differ visually from auto-fill?',
      ar: 'في شبكة عرضها 1200px باستخدام minmax(250px, 1fr) مع وجود بطاقتين فقط، ما الفرق البصري بين auto-fit و auto-fill؟',
    },
    options: [
      { en: 'auto-fit collapses empty tracks to 0 so the 2 cards stretch to fill the full row; auto-fill preserves empty column tracks on the end', ar: 'يقوم auto-fit بطي المسارات الفارغة فتتمدد البطاقتان لملء الصف، بينما يحتفظ auto-fill بأعمدة فارغة في نهاية الصف' },
      { en: 'auto-fill centers items while auto-fit left-aligns them', ar: 'يقوم auto-fill بالتوسيط و auto-fit بالمحاذاة لليسار' },
      { en: 'auto-fit adds extra rows automatically', ar: 'يضيف auto-fit صفوفاً إضافية تلقائياً' },
      { en: 'There is no difference when fewer than 4 items exist', ar: 'لا يوجد أي فرق إذا قلّت العناصر عن 4' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Both generate the same track count initially, then auto-fit collapses any empty tracks so existing items stretch via 1fr, whereas auto-fill keeps empty slots reserved.',
      ar: 'يبدأ الاثنان بنفس العدد، ثم يطوي auto-fit المسارات الخالية لتتمدد البطاقات، بينما يبقي auto-fill الخانات الفارغة محجوزة.',
    },
  },
  {
    id: 'css-exam-13',
    languageId: 'css',
    topicTag: { en: 'CSS Variables & Cascade', ar: 'متغيرات CSS والتوريث' },
    difficulty: 'applied',
    codeSnippet: `:root { --accent: #111111; }
.dark { --accent: #ffffff; }
.btn { background: var(--accent, #333333); }`,
    question: {
      en: 'Unlike Sass ($accent) variables, what dynamic capability do CSS Custom Properties (--accent) offer at runtime?',
      ar: 'على عكس متغيرات Sass ($accent)، ما الميزة الحية التي توفرها خصائص CSS المخصصة (--accent) وقت التشغيل؟',
    },
    options: [
      { en: 'They inherit through the DOM and can be scoped to .dark or updated live via media queries or JS without recompiling CSS', ar: 'تتورث عبر شجرة DOM ويمكن إعادة تعريفها داخل .dark أو تعديلها لحظياً بـ media queries أو JS دون إعادة بناء ملف CSS' },
      { en: 'They work inside @media (min-width: var(--bp)) breakpoint conditions', ar: 'تعمل داخل شروط @media (min-width: var(--bp))' },
      { en: 'They automatically persist across page reloads in localStorage', ar: 'تُحفظ تلقائياً في localStorage' },
      { en: 'They replace the need for CSS selectors', ar: 'تغني عن كتابة محددات CSS' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'CSS custom properties participate in the cascade and DOM inheritance (so toggling .dark updates every descendant automatically). Note: they cannot be used inside @media condition queries themselves.',
      ar: 'متغيرات CSS تخضع للتوريث والتسلسل الحي في المتصفح (فتبديل .dark يحدّث كل الأبناء فوراً)، لكنها لا تُستخدم داخل شرط @media نفسه.',
    },
  },
  {
    id: 'css-exam-14',
    languageId: 'css',
    topicTag: { en: 'Logical Properties & RTL', ar: 'الخصائص المنطقية ودعم العربية RTL' },
    difficulty: 'synthesis',
    codeSnippet: `.nav-badge {
  margin-inline-start: 0.75rem;
  border-inline-start: 2px solid currentColor;
  padding-inline-start: 0.5rem;
}`,
    question: {
      en: 'Why should bilingual English/Arabic apps use margin-inline-start and border-inline-start instead of margin-left and border-left?',
      ar: 'لماذا يُنصح في التطبيقات الثنائية اللغة (عربي/إنجليزي) باستخدام margin-inline-start و border-inline-start بدلاً من margin-left و border-left؟',
    },
    options: [
      { en: 'Logical properties automatically mirror from left in LTR (dir="ltr") to right in RTL (dir="rtl") without duplicating CSS overrides', ar: 'تنعكس الخصائص المنطقية تلقائياً من اليسار في LTR إلى اليمين في RTL دون الحاجة لكتابة قواعد CSS مكررة' },
      { en: 'Physical margin-left is invalid in CSS3 Grid layouts', ar: 'خاصية margin-left غير صالحة داخل CSS Grid' },
      { en: 'inline-start removes margins on mobile screens automatically', ar: 'تحذف inline-start الهوامش تلقائياً على الهاتف' },
      { en: 'currentColor only compiles with logical properties', ar: 'قيمة currentColor لا تعمل إلا مع الخصائص المنطقية' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'CSS Logical Properties (margin-inline-start/end, padding-inline, inset-inline-end) adapt effortlessly between English LTR and Arabic RTL documents.',
      ar: 'الخصائص المنطقية تتكيف تلقائياً مع اتجاه الصفحة dir="rtl" أو dir="ltr"، مما يحافظ على تناسق الواجهة باللغتين.',
    },
  },
  {
    id: 'css-exam-15',
    languageId: 'css',
    topicTag: { en: 'Mobile-First Media Queries', ar: 'استعلامات الوسائط Mobile-First' },
    difficulty: 'debug',
    codeSnippet: `.layout { display: grid; grid-template-columns: 1fr 1fr; }
@media (min-width: 768px) {
  .layout { grid-template-columns: 1fr 1fr 1fr; }
}`,
    question: {
      en: 'What happens on a 375px phone screen with this code, and how do you fix it for true Mobile-First styling?',
      ar: 'ماذا يحدث على شاشة هاتف بعرض 375px في هذا الكود، وكيف تصححه وفق منهج Mobile-First؟',
    },
    options: [
      { en: 'The phone is forced into 2 tight columns (1fr 1fr); fix by putting 1fr as the base mobile rule and 1fr 1fr inside @media (min-width: 640px)', ar: 'يُجبر الهاتف على عمودين ضيقين (1fr 1fr)؛ والحل جعل 1fr قاعدة أساسية ثم التوسع بـ min-width للشاشات الأكبر' },
      { en: 'The browser turns off Grid below 768px automatically', ar: 'يعطل المتصفح Grid تلقائياً تحت 768px' },
      { en: 'min-width: 768px applies ONLY to screens narrower than 768px', ar: 'الشرط min-width: 768px يُطبق فقط على الشاشات الأصغر من 768px' },
      { en: '1fr 1fr is ignored unless @media (max-width: 375px) is present', ar: 'يُهمل المتصفح القاعدة الأولى ما لم يوجد max-width' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Mobile-First starts with single-column base styles outside media queries (defaulting cleanly for phones) and layers multi-column upgrades up with progressive min-width breakpoints.',
      ar: 'منهج Mobile-First يضع التصميم البسيط للهاتف كقاعدة افتراضية، ثم يضيف الأعمدة تصاعدياً باستخدام min-width.',
    },
  },
  {
    id: 'css-exam-16',
    languageId: 'css',
    topicTag: { en: 'Clamp Fluid Typography', ar: 'الخطوط المرنة عبر clamp()' },
    difficulty: 'applied',
    codeSnippet: `h1 {
  font-size: clamp(1.75rem, 4vw + 0.5rem, 3.25rem);
}`,
    question: {
      en: 'What advantage does clamp(min, preferred, max) have over plain font-size: 4vw?',
      ar: 'ما الميزة التي تحققها دالة clamp(min, preferred, max) مقارنة بـ font-size: 4vw وحدها؟',
    },
    options: [
      { en: 'Plain 4vw becomes unreadably tiny on phones and huge on 4K monitors, while clamp() scales fluidly inside safe minimum and maximum bounds (and includes rem so browser zoom still works)', ar: 'وحدة 4vw وحدها تصبح صغيرة جداً على الهاتف وضخمة على الشاشات الكبيرة، بينما clamp() يتدرج بسلاسة بين حد أدنى وأقصى آمنين مع الحفاظ على التكبير' },
      { en: 'clamp() animates font-size smoothly without CSS transitions', ar: 'دالة clamp() تحرك حجم الخط تلقائياً بدون transition' },
      { en: 'clamp() loads custom Google Fonts faster', ar: 'تسرّع clamp() تحميل خطوط الويب' },
      { en: 'clamp() prevents text from wrapping to a second line', ar: 'تمنع clamp() التفاف النص على سطر ثانٍ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Pure vw ignores user zoom accessibility and swings to extremes; mixing rem + vw inside clamp() preserves zoom scaling while preventing unreadable extremes.',
      ar: 'استخدام vw وحدها يعطل التكبير ويسبب أحجاماً متطرفة؛ دمج rem مع vw داخل clamp() يحقق توازناً مرناً ومتاحاً.',
    },
  },
  {
    id: 'css-exam-17',
    languageId: 'css',
    topicTag: { en: 'Focus Visible Accessibility', ar: 'وضوح مؤشر التركيز focus-visible' },
    difficulty: 'synthesis',
    codeSnippet: `/* Anti-pattern: */
button:focus { outline: none; }

/* Better pattern: */
button:focus-visible { outline: 2px solid #111111; outline-offset: 2px; }`,
    question: {
      en: 'Why is removing outline via :focus { outline: none } without a :focus-visible replacement considered a severe accessibility bug?',
      ar: 'لماذا يُعد حذف outline عبر :focus { outline: none } بدون بديل :focus-visible خطأ إتاحة جسيماً؟',
    },
    options: [
      { en: 'Keyboard-only users navigating with Tab can no longer see which control is focused, while :focus-visible shows the ring for keyboard Tab without cluttering mouse clicks', ar: 'يفقد مستخدمو لوحة المفاتيح (Tab) أي مؤشر بصري لموضعهم، بينما يُظهر :focus-visible الإطار للوحة المفاتيح فقط دون إزعاج نقرات الفأرة' },
      { en: 'outline: none disables button click handlers in Safari', ar: 'إخفاء outline يعطل النقر في متصفح Safari' },
      { en: ':focus-visible makes elements unclickable with a touch screen', ar: 'محدد :focus-visible يعطل اللمس على الهواتف' },
      { en: 'outline-offset increases the element’s layout box width by 2px', ar: 'خاصية outline-offset تغير أبعاد العنصر وتدفع العناصر المجاورة' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Unlike borders, outlines never cause layout shift, and :focus-visible applies the focus ring specifically when keyboard focus heuristic triggers.',
      ar: 'الإطار outline لا يسبب إزاحة للتخطيط، و :focus-visible يظهره عند التنقل بلوحة المفاتيح ليحافظ على وضوح المسار.',
    },
  },
  {
    id: 'css-exam-18',
    languageId: 'css',
    topicTag: { en: 'Transitions & GPU Compositing', ar: 'الأداء في الحركات والانتقالات' },
    difficulty: 'synthesis',
    question: {
      en: 'When animating a sliding drawer or hover card lift, why should CSS animate transform and opacity instead of left, top, width, or height?',
      ar: 'عند تحريك قائمة منزلقة أو بطاقة عند التمرير، لماذا نفضّل تحريك transform و opacity بدلاً من left أو top أو width؟',
    },
    options: [
      { en: 'transform and opacity run on the GPU compositor thread without triggering expensive Layout (Reflow) and Paint recalculations every frame', ar: 'تُعالج transform و opacity مباشرة على طبقة المعالج الرسومي GPU دون إجبار المتصفح على إعادة حساب التخطيط والرسم في كل إطار' },
      { en: 'left and width cannot be placed inside transition:', ar: 'لا تقبل خصائص left و width العمل مع transition' },
      { en: 'opacity: 1 pauses all JavaScript timers', ar: 'تحريك opacity يوقف مؤقتات JavaScript' },
      { en: 'transform works without needing @media (prefers-reduced-motion)', ar: 'يعمل transform دون الحاجة لمراعاة تقليل الحركة' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Changing geometric properties like left/width triggers Layout + Paint on the main thread causing frame drops; transform/opacity skip directly to Composite.',
      ar: 'تعديل الأبعاد والمواضع يطلق مراحل Layout و Paint المكلفة كل إطار، بينما transform و opacity يكتفيان بمرحلة الدمج السريعة.',
    },
  },
  {
    id: 'css-exam-19',
    languageId: 'css',
    topicTag: { en: 'Transition vs Keyframes', ar: 'الفرق بين transition و @keyframes' },
    difficulty: 'applied',
    question: {
      en: 'Why can’t a simple CSS transition alone create a continuous looping pulse animation on page load?',
      ar: 'لماذا لا تكفي خاصية transition وحدها لصنع حركة نبض متكررة تلقائياً عند تحميل الصفحة؟',
    },
    options: [
      { en: 'transition only interpolates between two property states after a trigger (like :hover or class change), whereas @keyframes + animation supports multi-step timelines and infinite iteration on mount', ar: 'خاصية transition تنتقل بين حالتين استجابةً لحدث تغيير فقط، بينما @keyframes مع animation تدعم مراحل متعددة وتكراراً لا نهائياً تلقائياً' },
      { en: 'transition only supports color properties', ar: 'تدعم transition الألوان فقط' },
      { en: '@keyframes executes on the server before CSS parses', ar: 'تعمل @keyframes على الخادم قبل تحليل CSS' },
      { en: 'transition cannot run longer than 500ms', ar: 'لا تتجاوز مدة transition نصف ثانية' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Transitions need a state trigger (start -> end); @keyframes animations run autonomously on render, support intermediate stops (0% -> 50% -> 100%), and can repeat indefinitely.',
      ar: 'الانتقالات transition تتطلب تغيراً في الحالة لتعمل، أما @keyframes فتبدأ تلقائياً وتسمح بنسب مئوية متعددة وتكرار مستمر.',
    },
  },
  {
    id: 'css-exam-20',
    languageId: 'css',
    topicTag: { en: 'Reduced Motion Accessibility', ar: 'احترام تفضيل تقليل الحركة' },
    difficulty: 'applied',
    codeSnippet: `@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}`,
    question: {
      en: 'Who benefits from adding @media (prefers-reduced-motion: reduce), and why keep 0.01ms instead of omitting transition events altogether?',
      ar: 'من يستفيد من @media (prefers-reduced-motion: reduce)، ولماذا تُستخدم مدة 0.01ms بدلاً من إلغاء المدة تماماً في بعض التطبيقات؟',
    },
    options: [
      { en: 'Users with vestibular/motion sensitivity set OS Reduce Motion; keeping 0.01ms removes visual motion while still firing transitionend/animationend JS listeners cleanly', ar: 'المستخدمون الذين يعانون من حساسية الحركة ويفعّلون تقليل الحركة في النظام؛ والمدة الدقيقة تزيل الحركة البصرية مع إبقاء أحداث JS مثل transitionend تعمل' },
      { en: 'It throttles CSS to save battery only on iOS Safari', ar: 'يوفر البطارية فقط في متصفح Safari' },
      { en: 'It doubles frame rate from 60fps to 120fps', ar: 'يرفع سرعة الإطارات من 60 إلى 120 إطاراً' },
      { en: 'It prevents :hover styles from applying', ar: 'يمنع تطبيق أي تنسيقات :hover' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Respecting prefers-reduced-motion protects vestibular comfort, and a near-zero duration ensures JavaScript waiting on transitionend/animationend never hangs.',
      ar: 'مراعاة هذا الاستعلام تحمي المستخدمين ذوي حساسية الحركة وتضمن استمرار إطلاق أحداث نهاية الحركة في JavaScript.',
    },
  },
  {
    id: 'css-exam-21',
    languageId: 'css',
    topicTag: { en: 'Inheritance & inherit/currentColor', ar: 'الوراثة و currentColor' },
    difficulty: 'applied',
    codeSnippet: `.alert-btn {
  color: #111111;
  border: 1px solid currentColor;
}
.alert-btn:hover { color: #555555; }`,
    question: {
      en: 'Which CSS properties inherit by default from parent to child, and what does currentColor do on .alert-btn?',
      ar: 'أي خصائص CSS تُورَّث تلقائياً للأبناء، وماذا تفعل كلمة currentColor في .alert-btn؟',
    },
    options: [
      { en: 'Typography/color properties (color, font-family, line-height) inherit while box properties (border, padding, width) do not; currentColor binds the border color to the computed text color dynamically', ar: 'تُورَّث خصائص النصوص مثل color و font-family بينما لا تُورَّث خصائص الصندوق مثل border و padding؛ و currentColor يربط لون الحد تلقائياً بلون النص الحالي' },
      { en: 'border and margin inherit automatically by default', ar: 'تُورَّث خصائص border و margin تلقائياً' },
      { en: 'currentColor reads the parent’s background-color instead of color', ar: 'تأخذ currentColor لون الخلفية background-color لا لون النص' },
      { en: 'currentColor only works inside SVG icons', ar: 'تعمل currentColor داخل أيقونات SVG فقط' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Inheriting border/padding would break every child box; only typographic/text rules inherit naturally, and currentColor lets icons/borders stay automatically synced on :hover.',
      ar: 'توريث الحشو والحدود سيفسد التخطيط، لذا تنحدر خصائص الخطوط واللون فقط، وتسمح currentColor بتناسق لون الإطار والأيقونة مع لون النص عند التفاعل.',
    },
  },
  {
    id: 'css-exam-22',
    languageId: 'css',
    topicTag: { en: 'VS Code CSS Tooling', ar: 'أدوات CSS في VS Code' },
    difficulty: 'applied',
    question: {
      en: 'When inspecting why a CSS rule in styles.css isn’t taking effect, what combination of VS Code and Browser DevTools features diagnoses it fastest?',
      ar: 'عند ملاحظة عدم تطبيق قاعدة CSS كتبتها في styles.css، أي أسلوب يجمع بين VS Code و DevTools لتشخيص السبب بسرعة؟',
    },
    options: [
      { en: 'Hover the selector in VS Code to check its Specificity tuple, then check DevTools Styles/Computed panels for crossed-out overridden rules or typo warnings', ar: 'تمرير المؤشر فوق المحدد في VS Code لقراءة وزن Specificity، ثم فحص تبويب Styles و Computed في DevTools لرؤية القواعد المشطوبة أو أخطاء الكتابة' },
      { en: 'Add !important to every declaration blindly', ar: 'إضافة !important لكل الخصائص عشوائياً' },
      { en: 'Rename all CSS files to .html', ar: 'تغيير امتداد ملفات CSS إلى .html' },
      { en: 'Disable Live Server and edit minified CSS manually', ar: 'تعطيل Live Server وتعديل الكود المضغوط يدوياً' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'VS Code shows selector specificity on hover and catches syntax errors inline; DevTools shows exact winning declarations and crossed-out rules in cascade order.',
      ar: 'يعرض VS Code وزن المحدد على التمرير وأخطاء الصياغة، بينما يكشف تبويب Styles/Computed في DevTools القاعدة الفائزة والمشطوبة.',
    },
  },
  {
    id: 'css-exam-23',
    languageId: 'css',
    topicTag: { en: 'Pseudo-Elements ::before / ::after', ar: 'العناصر الزائفة ::before و ::after' },
    difficulty: 'debug',
    codeSnippet: `.badge::before {
  display: inline-block;
  width: 8px;
  height: 8px;
  background: #111;
}`,
    question: {
      en: 'Why does nothing appear before .badge in the rendered page?',
      ar: 'لماذا لا يظهر المربع الصغير قبل .badge في الصفحة؟',
    },
    options: [
      { en: '::before only works with single-colon :before syntax', ar: 'لا يعمل ::before إلا بنقطتين رأسيتين مفردتين :before' },
      { en: 'The content property (even content: "") is missing—pseudo-elements are never generated without content', ar: 'خاصية content (ولو فارغة content: "") مفقودة؛ فلا يُنشئ المتصفح العنصر الزائف بدونها' },
      { en: 'inline-block elements ignore width and height', ar: 'عناصر inline-block تتجاهل width و height' },
      { en: 'background cannot be applied to pseudo-elements', ar: 'لا تقبل العناصر الزائفة خاصية background' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Even for purely visual shapes/indicators, ::before and ::after require content: "" in CSS before the browser generates the pseudo-element box.',
      ar: 'حتى للأشكال الزخرفية البحتة، لا يتولد ::before أو ::after في الصفحة ما لم تُكتب خاصية content: "".',
    },
  },
  {
    id: 'css-exam-24',
    languageId: 'css',
    topicTag: { en: 'Inline vs Block vs Inline-Block', ar: 'سلوك inline و block و inline-block' },
    difficulty: 'applied',
    codeSnippet: `span.pill {
  display: inline;
  width: 140px;
  height: 44px;
  margin-top: 30px;
  padding-inline: 12px;
}`,
    question: {
      en: 'Which declarations on span.pill are ignored because display is still inline?',
      ar: 'أي خصائص في span.pill يتجاهلها المتصفح لأن القيمة لا تزال display: inline؟',
    },
    options: [
      { en: 'width, height, and vertical margins (margin-top/margin-bottom) are ignored on non-replaced inline elements', ar: 'يتجاهل المتصفح width و height والهوامش العمودية margin-top/bottom في العناصر السطرية inline' },
      { en: 'padding-inline is ignored on inline elements', ar: 'يتجاهل المتصفح padding-inline على العناصر السطرية' },
      { en: 'All five properties work identically to block', ar: 'تعمل جميع الخصائص الخمس تماماً مثل block' },
      { en: 'Only width is ignored; margin-top pushes neighboring lines down', ar: 'يُتجاهل width فقط بينما يدفع margin-top السطور المجاورة' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Non-replaced inline elements ignore width, height, and vertical margins (while horizontal margins and padding apply). Switching to inline-block enables explicit dimensions and vertical spacing.',
      ar: 'العناصر السطرية inline تتجاهل الطول والعرض والهوامش العمودية. للتحكم بأبعاد العنصر دون كسر السطر استخدم inline-block.',
    },
  },
  {
    id: 'css-exam-25',
    languageId: 'css',
    topicTag: { en: 'Object-Fit & Aspect Ratio', ar: 'ضبط نسب الصور object-fit و aspect-ratio' },
    difficulty: 'applied',
    codeSnippet: `.thumb {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}`,
    question: {
      en: 'What problem do aspect-ratio: 16 / 9 paired with object-fit: cover solve for user-uploaded images of varying dimensions?',
      ar: 'ما المشكلة التي يحلها الدمج بين aspect-ratio: 16 / 9 و object-fit: cover مع صور غير متساوية الأبعاد؟',
    },
    options: [
      { en: 'Every card maintains a consistent 16:9 frame while images fill the box proportionally and crop edges cleanly instead of stretching or squashing faces', ar: 'تحافظ كل بطاقة على إطار 16:9 ثابت مع ملء المساحة وقص الزوائد بتناسب طبيعي دون تمطيط الصورة أو تشويهها' },
      { en: 'object-fit: cover shrinks the raw file download size by half', ar: 'يقلل object-fit حجم الملف المحمل من الشبكة' },
      { en: 'aspect-ratio automatically converts PNG images to SVG', ar: 'يحوّل aspect-ratio الصور تلقائياً إلى SVG' },
      { en: 'It centers text inside <div> without Flexbox', ar: 'يوسّط النصوص داخل div بدون Flexbox' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Setting explicit box dimensions on <img> without object-fit distorts image proportions; object-fit: cover crops cleanly like background-size: cover.',
      ar: 'فرض أبعاد ثابتة على الصورة بدون object-fit يشوّه نسبها؛ بينما cover يملأ الإطار بقص متزن دون تشويه.',
    },
  },
  {
    id: 'css-exam-26',
    languageId: 'css',
    topicTag: { en: 'Modern :is() & :where() Selectors', ar: 'المحددات الحديثة :is() و :where()' },
    difficulty: 'synthesis',
    codeSnippet: `:is(header, footer) a { color: #111; }
:where(header, footer) a { color: #555; }`,
    question: {
      en: 'What is the critical specificity difference between :is(header, footer) a and :where(header, footer) a?',
      ar: 'ما الفرق الجوهري في حساب الأولوية بين :is(header, footer) a و :where(header, footer) a؟',
    },
    options: [
      { en: ':where() contributes ZERO specificity (0,0,0), making defaults easy to override later; :is() takes the highest specificity of its arguments', ar: 'دالة :where() تملك أولوية صفرية (0,0,0) لتسهيل تجاوزها لاحقاً، بينما :is() تأخذ أعلى أولوية بين عناصرها' },
      { en: ':is() cannot match nested descendants', ar: 'دالة :is() لا تقبل العناصر المتداخلة' },
      { en: ':where() has higher specificity than an ID selector', ar: 'دالة :where() أعلى أولوية من محدّد ID' },
      { en: 'They have identical specificity in all browsers', ar: 'يمتلكان نفس الأولوية بالضبط في كل المتصفحات' },
    ],
    correctIndex: 0,
    explanation: {
      en: ':where() is a game-changer for CSS architecture/resets because its zero specificity guarantees even a single utility class can override it cleanly.',
      ar: 'ميزة :where() في معمارية CSS أن أولويتها الصفرية تجعل من السهل تجاوز التنسيقات الافتراضية بأي class بسيط.',
    },
  },
  {
    id: 'css-exam-27',
    languageId: 'css',
    topicTag: { en: 'Grid Areas & Named Layout', ar: 'مناطق شبكة CSS' },
    difficulty: 'applied',
    codeSnippet: `.shell {
  display: grid;
  grid-template-columns: 240px 1fr;
  grid-template-areas:
    "nav main"
    "nav footer";
}`,
    question: {
      en: 'Which visual layout does this grid-template-areas map produce?',
      ar: 'ما الشكل البصري الذي ينتجه مخطط grid-template-areas هذا؟',
    },
    options: [
      { en: 'A 240px sidebar ("nav") spanning both rows vertically on the start side, with "main" above "footer" in the remaining fluid 1fr column', ar: 'شريط جانبي ("nav") بعرض 240px يمتد رأسياً على الصفين، وأمامه عمود مرن (1fr) يضم "main" وفوقه/تحته "footer"' },
      { en: 'Three equal horizontal columns', ar: 'ثلاثة أعمدة أفقية متساوية' },
      { en: 'A broken grid because "nav" appears twice', ar: 'خطأ في الشبكة بسبب تكرار كلمة "nav"' },
      { en: '"footer" renders beside "main" on row 1', ar: 'يظهر "footer" بجانب "main" في الصف الأول' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Repeating a contiguous rectangular area name ("nav") across rows/columns automatically spans that child across those cells cleanly, and can be rearranged effortlessly in media queries.',
      ar: 'تكرار اسم منطقة متجاورة بشكل مستطيل يمدد العنصر تلقائياً عبر تلك الخلايا مع سهولة إعادة ترتيبه على الشاشات الصغيرة.',
    },
  },
  {
    id: 'css-exam-28',
    languageId: 'css',
    topicTag: { en: 'Scrollbar & Overflow Safety', ar: 'منع التمرير الأفقي الزائد' },
    difficulty: 'debug',
    question: {
      en: 'A mobile preview exhibits unwanted horizontal scrolling (page wiggles left/right). Which diagnostic technique locates the overflowing element fastest?',
      ar: 'تظهر شاشة الهاتف تمرير أفقي مزعج للصفحة. ما أسرع طريقة هندسية لتحديد العنصر المسبب لتجاوز العرض؟',
    },
    options: [
      { en: 'Temporarily apply `* { outline: 1px solid red; }` or inspect computed widths in DevTools to spot fixed px widths, untransformed wide images, or flex children missing min-width: 0', ar: 'وضع `* { outline: 1px solid red; }` مؤقتاً أو فحص الأبعاد في DevTools لاكتشاف عرض px ثابت أو صور بلا max-width: 100% أو عنصر flex بلا min-width: 0' },
      { en: 'Set display: none on <body>', ar: 'وضع display: none على <body>' },
      { en: 'Delete all padding from the CSS file', ar: 'حذف جميع قيم padding من الملف' },
      { en: 'Change <!DOCTYPE html> to <!DOCTYPE css>', ar: 'تغيير سطر DOCTYPE إلى css' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Using outline (never border, which alters layout) highlights any box sticking past the viewport width so you can fix the root cause instead of blindly hiding overflow on body.',
      ar: 'تحديد الحواف بـ outline يكشف فوراً أي عنصر يخرج عن عرض الشاشة لعلاج سببه الجذري بدلاً من إخفاء الخطأ فقط.',
    },
  },
  {
    id: 'css-exam-29',
    languageId: 'css',
    topicTag: { en: 'Cascade Layers & !important', ar: 'مخاطر !important وترتيب التغليب' },
    difficulty: 'synthesis',
    question: {
      en: 'Why does relying on !important throughout an application stylesheet quickly turn into technical debt?',
      ar: 'لماذا يتحول الإكثار من !important داخل ملفات التنسيق إلى عبء تقني يصعب صيانته؟',
    },
    options: [
      { en: 'Once !important is used, ordinary higher-specificity selectors can no longer override it—forcing escalating chains of !important everywhere', ar: 'بمجرد استخدام !important تفشل المحددات الأعلى أولوية في التعديل عليه، مما يضطرك لتكرار !important في كل مكان وتدمير نظام الأولوية' },
      { en: '!important doubles CSS file download size', ar: 'تضاعف !important حجم تحميل ملف CSS' },
      { en: '!important only works in Chrome and fails in Firefox', ar: 'لا تعمل !important في متصفح Firefox' },
      { en: '!important blocks @media queries from ever applying', ar: 'تمنع !important عمل أي استعلام @media' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Reserve !important strictly for rare single-purpose accessibility overrides (like prefers-reduced-motion) or final utility overrides—never for normal component conflicts.',
      ar: 'احتفظ بـ !important للحالات الاستثنائية فقط مثل قواعد تقليل الحركة، وحل التعارضات العادية ببساطة المحددات وترتيبها.',
    },
  },
  {
    id: 'css-exam-30',
    languageId: 'css',
    topicTag: { en: 'Full-Track CSS Architecture', ar: 'معمارية CSS المتكاملة' },
    difficulty: 'synthesis',
    question: {
      en: 'Which architectural checklist reflects complete mastery of modern CSS3?',
      ar: 'أي قائمة معايير تعكس إتقاناً هندسياً شاملاً لمسار CSS3 الحديث؟',
    },
    options: [
      { en: 'Global border-box reset, CSS custom properties (--tokens), logical properties for LTR/RTL, low-specificity class styling, Flexbox for 1D + Grid for 2D, fluid mobile-first responsiveness, visible keyboard focus, and reduced-motion-safe GPU transitions', ar: 'إعادة ضبط border-box، متغيرات CSS للألوان والمسافات، خصائص منطقية لدعم RTL/LTR، محددات منخفضة الأولوية، Flexbox و Grid في مواضعهما، تصميم مرن للموبايل أولاً، مؤشر focus-visible، وحركات تحترم تقليل الحركة' },
      { en: 'Using ID selectors (#) everywhere with fixed pixel widths and float layouts', ar: 'الاعتماد على محددات # مع أبعاد px ثابتة وتخطيط float' },
      { en: 'Placing all CSS inline in HTML style attributes', ar: 'كتابة كل التنسيقات داخل سمة style في وسوم HTML' },
      { en: 'Disabling focus outlines and locking desktop-only breakpoints', ar: 'إخفاء حدود التركيز والاقتصار على شاشة سطح المكتب' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Modern CSS mastery unites maintainable tokens, predictable sizing, 1D/2D layout primitives, RTL/LTR logical symmetry, and inclusive accessibility.',
      ar: 'الاحتراف في CSS يجمع بين متغيرات التصميم، ثبات الصندوق، استخدام Flex و Grid بذكاء، التوافق مع الاتجاهين، وإتاحة الوصول.',
    },
  },
];

export const jsTrackExamQuestions: TrackExamQuestion[] = [
  {
    id: 'js-exam-01',
    languageId: 'javascript',
    topicTag: { en: 'Scope & Hoisting / TDZ', ar: 'النطاق والرفع والمنطقة الميتة' },
    difficulty: 'debug',
    codeSnippet: `let rate = 10;
function calc() {
  console.log(rate);
  let rate = 20;
}
calc();`,
    question: {
      en: 'What happens when calc() runs?',
      ar: 'ماذا يحدث عند استدعاء الدالة calc() في هذا الكود؟',
    },
    options: [
      { en: 'Logs 10 (from the outer scope)', ar: 'يطبع 10 من النطاق الخارجي' },
      { en: 'Logs undefined because let is hoisted', ar: 'يطبع undefined لأن let يُرفع' },
      { en: 'Throws ReferenceError because the inner let rate shadows the outer one and sits in the Temporal Dead Zone before initialization', ar: 'يرمي ReferenceError لأن let الداخلية تحجب الخارجية وتكون في المنطقة الميتة المؤقتة TDZ قبل السطر المهيئ لها' },
      { en: 'Logs 20 automatically', ar: 'يطبع 20 تلقائياً' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Inner let rate claims the name for the entire calc() block, creating a Temporal Dead Zone (TDZ) from block entry until the let rate = 20 line executes.',
      ar: 'تعريف let rate الداخلي يحجز الاسم داخل الدالة بأكملها، فتصبح قراءته قبل سطر التهيئة داخل TDZ وتطلق ReferenceError.',
    },
  },
  {
    id: 'js-exam-02',
    languageId: 'javascript',
    topicTag: { en: 'Strict Equality vs Coercion', ar: 'المساواة الصارمة والتحويل الضمني' },
    difficulty: 'debug',
    codeSnippet: `console.log(0 == false, 0 === false, "" == 0, null === undefined);`,
    question: {
      en: 'What four booleans are logged?',
      ar: 'ما القيم المنطقية الأربع المطبوعة بالترتيب؟',
    },
    options: [
      { en: 'true, false, true, false', ar: 'true, false, true, false' },
      { en: 'false, false, false, false', ar: 'false, false, false, false' },
      { en: 'true, true, true, true', ar: 'true, true, true, true' },
      { en: 'true, false, false, true', ar: 'true, false, false, true' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Loose == coerces operands to numbers (0 == 0, "" -> 0), causing subtle bugs. Strict === compares both type AND value with zero implicit coercion (0 !== false, null !== undefined).',
      ar: 'المقارنة المرنة == تحوّل القيم رقمياً وتنتج تطابقات خادعة، أما === فتتحقق من النوع والقيمة معاً.',
    },
  },
  {
    id: 'js-exam-03',
    languageId: 'javascript',
    topicTag: { en: 'Closures & Loop Variables', ar: 'الإغلاق (Closure) داخل الحلقات' },
    difficulty: 'debug',
    codeSnippet: `const fns = [];
for (var i = 0; i < 3; i++) {
  fns.push(() => i);
}
console.log(fns[0](), fns[2]());`,
    question: {
      en: 'What does console.log output, and how does changing var to let fix it?',
      ar: 'ماذا يطبع الكود، وكيف يؤدي تغيير var إلى let إلى إصلاحه؟',
    },
    options: [
      { en: 'Outputs 0, 2 immediately', ar: 'يطبع 0, 2 مباشرة' },
      { en: 'Outputs 3, 3 because var creates one shared function-scoped i; let creates a fresh per-iteration binding so it outputs 0, 2', ar: 'يطبع 3, 3 لأن var ينشئ متغيراً واحداً مشتركاً، بينما let ينشئ ربطاً مستقلاً لكل دورة فيطبع 0, 2' },
      { en: 'Outputs undefined, undefined', ar: 'يطبع undefined, undefined' },
      { en: 'Throws TypeError because arrows cannot capture loop counters', ar: 'يرمي TypeError لأن الدوال السهمية لا تحفظ عداد الحلقة' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Closures capture references to variables, not snapshots of values. Since var shares a single i across all iterations, by the time fns[0]() runs, i is 3; let creates a distinct lexical binding per iteration.',
      ar: 'الـ Closure يلتقط مرجع المتغير لا قيمته اللحظية. مع var يشترك الجميع في نفس المتغير الذي وصل إلى 3، أما let فيعطي كل دورة متغيراً خاصاً.',
    },
  },
  {
    id: 'js-exam-04',
    languageId: 'javascript',
    topicTag: { en: 'Reference vs Value Mutation', ar: 'النسخ بالمرجع مقابل القيمة' },
    difficulty: 'debug',
    codeSnippet: `const user = { name: "Ali", roles: ["student"] };
const copy = { ...user };
copy.name = "Omar";
copy.roles.push("mentor");
console.log(user.name, user.roles.length);`,
    question: {
      en: 'What does console.log print, and why?',
      ar: 'ماذا يطبع السطر الأخير، ولماذا؟',
    },
    options: [
      { en: '"Ali", 1 — because spread ({ ...user }) creates a full deep clone', ar: '"Ali", 1 — لأن الانتشار ينسخ الكائن بعمق كامل' },
      { en: '"Ali", 2 — because object spread is a SHALLOW copy, so copy.roles still references the exact same nested array', ar: '"Ali", 2 — لأن الانتشار نسخ سطحي؛ فتغيّر copy.name فقط بينما تشترك copy.roles و user.roles في نفس المصفوفة' },
      { en: '"Omar", 2', ar: '"Omar", 2' },
      { en: 'Throws TypeError because user is const', ar: 'يرمي TypeError لأن user معرّف بـ const' },
    ],
    correctIndex: 1,
    explanation: {
      en: '{ ...obj } copies only top-level properties. Nested arrays/objects share memory references unless cloned (e.g., structuredClone(user) or [...user.roles]).',
      ar: 'العامل {...user} ينسخ المستوى الأول فقط، أما المصفوفات والكائنات المتداخلة فتبقى مرتبطة بنفس المرجع ما لم تُنسخ صراحةً بـ structuredClone أو نسخ جديد.',
    },
  },
  {
    id: 'js-exam-05',
    languageId: 'javascript',
    topicTag: { en: 'Array Immutability', ar: 'معالجة المصفوفات دون تعديل الأصل' },
    difficulty: 'debug',
    codeSnippet: `const scores = [10, 3, 25];
const sorted = scores.sort();
console.log(scores[0], sorted[0]);`,
    question: {
      en: 'Identify BOTH surprises in this snippet.',
      ar: 'ما المفاجأتان في هذا الكود؟',
    },
    options: [
      { en: 'Array.prototype.sort() mutates the original scores array in place AND sorts elements lexicographically as strings unless given a comparator (a, b) => a - b, logging 10, 10!', ar: 'دالة sort() تعدّل المصفوفة الأصلية مباشرة كما تقارن العناصر كنصوص أبجدية ("10" قبل "3") ما لم نمرر (a, b) => a - b، فتطبع 10, 10' },
      { en: 'sort() returns a new array and leaves scores as [10, 3, 25]', ar: 'تُرجع sort() مصفوفة جديدة دون لمس scores' },
      { en: 'sorted[0] is 3 and scores[0] is 10', ar: 'القيمتان هما 10 و 3' },
      { en: 'sort() throws an error on numbers without a callback', ar: 'ترمي sort() خطأ عند استدعائها على أرقام' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Default .sort() converts numbers to strings ("10" < "25" < "3") and mutates scores directly! Use [...scores].sort((a, b) => a - b) or scores.toSorted((a, b) => a - b).',
      ar: 'افتراضياً ترتب sort() الأرقام كنصوص وتعدّل الأصل. لتفادي ذلك استخدم [...scores].sort((a, b) => a - b) أو toSorted().',
    },
  },
  {
    id: 'js-exam-06',
    languageId: 'javascript',
    topicTag: { en: 'Map / Filter / Reduce Pipeline', ar: 'سلاسل map و filter و reduce' },
    difficulty: 'applied',
    codeSnippet: `const items = [
  { name: 'A', price: 20, paid: true },
  { name: 'B', price: 50, paid: false },
  { name: 'C', price: 30, paid: true },
];
const total = items
  .filter((x) => x.paid)
  .map((x) => x.price)
  .reduce((sum, p) => sum + p, 0);`,
    question: {
      en: 'What is the value of total, and what bug happens if the initial accumulator 0 is omitted when items happens to have zero paid entries?',
      ar: 'ما قيمة total، وما الخطر عند حذف القيمة الابتدائية 0 في reduce إذا لم يوجد أي عنصر مدفوع؟',
    },
    options: [
      { en: 'total is 50; omitting 0 throws TypeError: Reduce of empty array with no initial value when the filtered list is empty', ar: 'القيمة 50؛ وحذف 0 يرمي TypeError عند تفريغ المصفوفة بعد filter' },
      { en: 'total is 100; omitting 0 defaults safely to 0', ar: 'القيمة 100؛ وحذف 0 يرجع 0 تلقائياً' },
      { en: 'total is "2030"', ar: 'القيمة نص "2030"' },
      { en: 'reduce mutates items in place', ar: 'دالة reduce تعدل المصفوفة الأصلية' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Calling .reduce(fn) on an empty array without an initial value crashes at runtime with TypeError; always pass the initial accumulator (e.g., 0, {}, []).',
      ar: 'استدعاء reduce على مصفوفة فارغة دون قيمة ابتدائية يطلق TypeError في وقت التشغيل؛ دائماً حدد القيمة الأولية.',
    },
  },
  {
    id: 'js-exam-07',
    languageId: 'javascript',
    topicTag: { en: 'Nullish Coalescing vs Logical OR', ar: 'الفرق بين ?? و ||' },
    difficulty: 'applied',
    codeSnippet: `const countA = 0 || 10;
const countB = 0 ?? 10;
const textA = "" || "Default";
const textB = "" ?? "Default";`,
    question: {
      en: 'What values do countA, countB, textA, and textB evaluate to?',
      ar: 'ما قيم المتغيرات الأربع بالترتيب؟',
    },
    options: [
      { en: '10, 0, "Default", ""', ar: '10, 0, "Default", ""' },
      { en: '0, 0, "", ""', ar: '0, 0, "", ""' },
      { en: '10, 10, "Default", "Default"', ar: '10, 10, "Default", "Default"' },
      { en: '0, 10, "", "Default"', ar: '0, 10, "", "Default"' },
    ],
    correctIndex: 0,
    explanation: {
      en: '|| treats ALL falsy values (0, "", false, NaN, null, undefined) as missing; ?? ONLY falls back for null or undefined, preserving legitimate 0 and "" values.',
      ar: 'العامل || يعتبر 0 والنص الفارغ "" قيماً مفقودة فيستبدلها، بينما ?? يستبدل فقط null أو undefined ويحفظ 0 و "".',
    },
  },
  {
    id: 'js-exam-08',
    languageId: 'javascript',
    topicTag: { en: 'Event Loop Order', ar: 'ترتيب حلقة الأحداث Event Loop' },
    difficulty: 'synthesis',
    codeSnippet: `console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');`,
    question: {
      en: 'In what exact sequence do the numbers print?',
      ar: 'بأي ترتيب دقيق تُطبع الأرقام في وحدة التحكم؟',
    },
    options: [
      { en: '1, 2, 3, 4', ar: '1, 2, 3, 4' },
      { en: '1, 4, 2, 3', ar: '1, 4, 2, 3' },
      { en: '1, 4, 3, 2 — synchronous logs run first, then the Microtask Queue (Promises), then the Macrotask Queue (setTimeout)', ar: '1, 4, 3, 2 — الكود المتزامن أولاً، ثم قائمة Microtask (Promises)، ثم قائمة المهام العادية (setTimeout)' },
      { en: '3, 1, 4, 2', ar: '3, 1, 4, 2' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'After the Call Stack clears ("1", "4"), the Event Loop drains the entire Microtask Queue (Promise .then -> "3") BEFORE pulling the next Timer/Macrotask ("2").',
      ar: 'بعد فراغ Call Stack، يفرغ محرك JS قائمة المهام الدقيقة Microtasks بالكامل (Promise) قبل أخذ المهمة التالية من المؤقت setTimeout.',
    },
  },
  {
    id: 'js-exam-09',
    languageId: 'javascript',
    topicTag: { en: 'Async/Await Error Handling', ar: 'التحقق من fetch ومعالجة الأخطاء' },
    difficulty: 'debug',
    codeSnippet: `async function loadUser() {
  try {
    const res = await fetch('/api/users/999');
    return await res.json();
  } catch (err) {
    return null;
  }
}`,
    question: {
      en: 'When the server returns HTTP 404 Not Found with an HTML error page, what happens inside this try/catch?',
      ar: 'عندما يرد الخادم برمز HTTP 404 مع صفحة خطأ HTML، ماذا يحدث داخل هذا الكود؟',
    },
    options: [
      { en: 'fetch() rejects automatically on 404 and jumps cleanly to catch', ar: 'ترفض fetch() تلقائياً عند 404 وتنتقل إلى catch' },
      { en: 'fetch() resolves cleanly on HTTP 404! You MUST check if (!res.ok) before calling res.json()', ar: 'تنجح fetch() عند استلام رد 404 من الخادم ولا تذهب إلى catch تلقائياً؛ لذلك يجب فحص if (!res.ok) قبل res.json()' },
      { en: 'res.json() automatically throws HTTPStatusError(404)', ar: 'ترمي res.json() خطأ 404 مخصصاً' },
      { en: 'await pauses forever on 4xx status codes', ar: 'يتوقف await للأبد عند رموز 4xx' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'fetch() only rejects on network failures (DNS error, offline). HTTP 404 and 500 still resolve the Promise—always guard with if (!res.ok) throw new Error(...).',
      ar: 'دالة fetch() ترفض فقط عند فشل الشبكة؛ أما ردود 404 و 500 فتُعد استجابة واصلة وتمر للسطر التالي ما لم تفحص res.ok.',
    },
  },
  {
    id: 'js-exam-10',
    languageId: 'javascript',
    topicTag: { en: 'Parallel vs Sequential Await', ar: 'التنفيذ المتوازي بـ Promise.all' },
    difficulty: 'synthesis',
    codeSnippet: `// A:
const user = await fetchUser();       // 400ms
const posts = await fetchPosts();     // 500ms

// B:
const [u, p] = await Promise.all([fetchUser(), fetchPosts()]);`,
    question: {
      en: 'Assuming fetchPosts() does NOT depend on fetchUser(), how do Version A and Version B compare?',
      ar: 'بافتراض عدم اعتماد fetchPosts() على fetchUser()، ما الفرق بين الأسلوب A والأسلوب B؟',
    },
    options: [
      { en: 'Version A takes ~900ms sequentially, whereas Version B runs both requests concurrently in ~500ms', ar: 'الأسلوب A يستغرق نحو 900ms بالتتابع، بينما الأسلوب B ينفذ الطلبين معاً في ~500ms' },
      { en: 'Version B executes fetchUser() before starting fetchPosts()', ar: 'ينتظر الأسلوب B انتهاء fetchUser() قبل بدء fetchPosts()' },
      { en: 'Promise.all ignores errors if one promise rejects', ar: 'يتجاهل Promise.all أي خطأ في أحد الوعود' },
      { en: 'Version A uses less network bandwidth', ar: 'يستهلك الأسلوب A بيانات شبكة أقل' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Awaiting independent async calls one after another creates an unnecessary waterfall. Promise.all (or Promise.allSettled for partial tolerance) runs independent requests in parallel.',
      ar: 'استخدام await المتتالي لطلبات مستقلة يضاعف زمن الانتظار؛ استخدام Promise.all يطلقها معاً ويختصر الزمن الإجمالي.',
    },
  },
  {
    id: 'js-exam-11',
    languageId: 'javascript',
    topicTag: { en: 'Event Delegation', ar: 'تفويض الأحداث Event Delegation' },
    difficulty: 'synthesis',
    codeSnippet: `document.querySelector('.todo-list').addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-delete]');
  if (!btn) return;
  removeItem(btn.dataset.delete);
});`,
    question: {
      en: 'Why is attaching one listener on .todo-list with e.target.closest(...) superior to attaching listeners to every delete button individually?',
      ar: 'لماذا يتفوق وضع مستمع واحد على .todo-list مع e.target.closest(...) على ربط مستمع بكل زر حذف على حدة؟',
    },
    options: [
      { en: 'It uses a single event listener in memory, automatically works for dynamically added future items, and handles clicks on nested icons inside the button via closest()', ar: 'يستهلك مستمعاً واحداً فقط، ويعمل تلقائياً للعناصر المضافة لاحقاً، ويلتقط النقرات فوق الأيقونات الداخلية عبر closest()' },
      { en: 'closest() prevents page reloads without calling preventDefault()', ar: 'تمنع closest() إعادة تحميل الصفحة دون preventDefault' },
      { en: 'e.target always points to .todo-list itself', ar: 'يشير e.target دائماً إلى .todo-list' },
      { en: 'Individually attached listeners cannot read dataset attributes', ar: 'المستمعات الفردية لا تقرأ سمات dataset' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Event bubbling + .closest() is the gold standard for dynamic lists: clicking an <svg> icon inside the <button> still finds the parent button via closest(), and new rows need zero re-binding.',
      ar: 'استغلال صعود الحدث (Bubbling) مع closest() يحل مشكلة النقر على الأيقونات داخل الزر ويدعم أي صفوف تضاف مستقبلاً.',
    },
  },
  {
    id: 'js-exam-12',
    languageId: 'javascript',
    topicTag: { en: 'this Binding in Arrow vs Regular Functions', ar: 'سلوك this في الدوال العادية والسهمية' },
    difficulty: 'debug',
    codeSnippet: `const counter = {
  value: 1,
  incRegular() { return this.value + 1; },
  incArrow: () => this.value + 1,
};
console.log(counter.incRegular(), counter.incArrow());`,
    question: {
      en: 'In strict/module mode, what happens when calling counter.incRegular() and counter.incArrow()?',
      ar: 'في الوضع الصارم أو الوحدات، ماذا يحدث عند استدعاء counter.incRegular() ثم counter.incArrow()؟',
    },
    options: [
      { en: 'Both return 2', ar: 'كلاهما يرجع 2' },
      { en: 'incRegular returns 2 (this === counter), while incArrow inherits outer lexical this (undefined in modules -> TypeError reading .value)', ar: 'ترجع incRegular القيمة 2 لأن this يشير إلى counter، بينما الدالة السهمية ترث this الخارجي (undefined) فترمي TypeError' },
      { en: 'incRegular throws TypeError while incArrow returns 2', ar: 'ترمي incRegular خطأ بينما incArrow ترجع 2' },
      { en: 'Both return NaN', ar: 'كلاهما يرجع NaN' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Arrow functions do NOT have their own dynamic this; they capture the enclosing lexical scope’s this. Use regular method shorthand on objects, and arrows inside callbacks that need to retain the outer this.',
      ar: 'الدوال السهمية لا تملك this خاصاً بها بل ترثه من النطاق المحيط؛ لذلك نستخدم الدوال العادية لتعريف أساليب الكائنات.',
    },
  },
  {
    id: 'js-exam-13',
    languageId: 'javascript',
    topicTag: { en: 'XSS Prevention in DOM Updates', ar: 'الحماية من XSS عبر textContent' },
    difficulty: 'debug',
    codeSnippet: `const comment = '<img src=x onerror="stealSession()">Hello';
commentBox.innerHTML = comment;`,
    question: {
      en: 'Why is setting .innerHTML with untrusted user input dangerous, and what safe property prevents script execution?',
      ar: 'لماذا يشكل تمرير مدخلات المستخدم عبر innerHTML خطراً أمنياً، وما البديل الآمن؟',
    },
    options: [
      { en: 'innerHTML parses HTML and executes inline event handlers like onerror; use commentBox.textContent = comment so text is rendered literally without HTML parsing', ar: 'يحول innerHTML النص إلى وسوم حية فينفذ كود onerror الضار؛ والحل استخدام textContent لعرضه كنص آمن' },
      { en: 'innerText executes scripts faster than innerHTML', ar: 'خاصية innerText تنفذ السكربتات بشكل أسرع' },
      { en: 'Using innerHTML inside a <p> tag automatically strips <img onerror>', ar: 'وضع innerHTML داخل وسم <p> يحذف السكربتات تلقائياً' },
      { en: 'Escape only spaces to make innerHTML safe', ar: 'استبدال المسافات فقط يكفي لتأمين innerHTML' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Cross-Site Scripting (XSS) happens when user strings become executable HTML. textContent treats any characters (<, >, quotes) strictly as harmless text nodes.',
      ar: 'ثغرة XSS تقع عند تفسير مدخلات المستخدم كـ HTML فعلي. استخدام textContent يعرض كل المحارف كنص بريء تماماً.',
    },
  },
  {
    id: 'js-exam-14',
    languageId: 'javascript',
    topicTag: { en: 'JSON Serialization Limits', ar: 'حدود JSON.stringify و localStorage' },
    difficulty: 'applied',
    codeSnippet: `const state = { count: 3, lastRun: undefined, reset: () => {} };
const restored = JSON.parse(JSON.stringify(state));`,
    question: {
      en: 'What keys exist on the restored object after round-tripping through JSON?',
      ar: 'ما الخصائص المتبقية في الكائن restored بعد التحويل عبر JSON؟',
    },
    options: [
      { en: 'Only { count: 3 } — JSON.stringify drops undefined values and functions completely', ar: 'تبقى { count: 3 } فقط — لأن JSON يحذف القيم undefined والدوال تماماً' },
      { en: 'All three properties including the reset function', ar: 'تبقى جميع الخصائص الثلاث بما فيها الدالة' },
      { en: 'JSON.stringify throws SyntaxError on functions', ar: 'يرمي JSON.stringify خطأ SyntaxError عند وجود دالة' },
      { en: 'lastRun becomes null while reset becomes "{}"', ar: 'تتحول lastRun إلى null و reset إلى "{}"' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'JSON is a pure data interchange format (strings, numbers, booleans, null, arrays, plain objects). Functions, undefined object keys, Maps, and Sets are dropped or converted.',
      ar: 'صيغة JSON لتبادل البيانات فقط ولا تحفظ الدوال أو قيم undefined في الكائنات أو كائنات Map/Set.',
    },
  },
  {
    id: 'js-exam-15',
    languageId: 'javascript',
    topicTag: { en: 'VS Code Debugging Workflow', ar: 'تصحيح أخطاء JS في VS Code' },
    difficulty: 'applied',
    question: {
      en: 'During a tricky state bug in JavaScript, what can a VS Code Breakpoint + Watch panel show you that a single console.log() often hides?',
      ar: 'عند تتبع خطأ خفي في حالة التطبيق، ماذا تكشف لك نقطة التوقف Breakpoint ولوحة Watch في VS Code مما قد يخفيه console.log()؟',
    },
    options: [
      { en: 'Freezes execution at that exact moment to inspect the live Call Stack, closure variables, step-by-step line transitions (F10/F11), and exact values before later mutations occur', ar: 'تجميد التنفيذ لحظياً لفحص Call Stack الكامل وقيم المتغيرات والـ Closures والتنقل سطراً بسطر قبل حدوث أي تعديلات لاحقة على المراجع' },
      { en: 'Breakpoints automatically rewrite broken algorithms', ar: 'تصلح نقاط التوقف الخوارزميات المكسورة تلقائياً' },
      { en: 'Breakpoints only work on CSS files', ar: 'تعمل نقاط التوقف مع ملفات CSS فقط' },
      { en: 'console.log pauses JavaScript execution until clicked', ar: 'توقف console.log تنفيذ الكود تلقائياً' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Because console.log(obj) in some browsers displays mutated reference state lazily, pausing at a VS Code Breakpoint shows the exact state snapshot and full call stack at the bug site.',
      ar: 'أحياناً يعرض console.log(obj) الحالة بعد تعديلها لاحقاً بالمرجع، بينما Breakpoint في VS Code يجمد اللحظة بدقة ويعرض مكدس الاستدعاءات.',
    },
  },
  {
    id: 'js-exam-16',
    languageId: 'javascript',
    topicTag: { en: 'Optional Chaining Safety', ar: 'الوصول الآمن بـ Optional Chaining' },
    difficulty: 'applied',
    codeSnippet: `const city = response?.user?.address?.city ?? 'Unknown';`,
    question: {
      en: 'What happens when response.user is null?',
      ar: 'ماذا يحدث عندما تكون قيمة response.user هي null؟',
    },
    options: [
      { en: 'Throws TypeError reading properties of null', ar: 'يرمي TypeError عند قراءة address من null' },
      { en: 'Short-circuits safely to undefined on ?. and falls back via ?? to "Unknown"', ar: 'يتوقف بأمان عند ?. مُرجعاً undefined ثم يختار ?? القيمة البديلة "Unknown"' },
      { en: 'Creates an empty address object automatically', ar: 'ينشئ كائن address فارغاً تلقائياً' },
      { en: 'Returns null instead of "Unknown"', ar: 'يُرجع null بدلاً من "Unknown"' },
    ],
    correctIndex: 1,
    explanation: {
      en: '?. short-circuits to undefined whenever the left side is null or undefined, and ?? catches that undefined cleanly without overwriting falsy strings.',
      ar: 'العامل ?. يختصر التقييم إلى undefined إذا كان الطرف الأيسر null أو undefined دون خطأ، ويلتقط ?? النتيجة لتقديم البديل.',
    },
  },
  {
    id: 'js-exam-17',
    languageId: 'javascript',
    topicTag: { en: 'Destructuring & Defaults', ar: 'التفكيك والقيم الافتراضية' },
    difficulty: 'applied',
    codeSnippet: `function greet({ name = 'Guest', role = 'Member' } = {}) {
  return \`\${name} (\${role})\`;
}
console.log(greet(), greet({ name: 'Nour' }));`,
    question: {
      en: 'Why is the trailing `= {}` default important on the function parameter, and what does console.log output?',
      ar: 'لماذا يُعد `= {}` في نهاية المعامل مهماً، وماذا يطبع هذا الكود؟',
    },
    options: [
      { en: 'Without `= {}`, calling greet() with no arguments crashes trying to destructure undefined; with it, outputs "Guest (Member)" and "Nour (Member)"', ar: 'بدون `= {}` ينهار استدعاء greet() بدون معاملات عند محاولة تفكيك undefined؛ ومعها يطبع "Guest (Member)" ثم "Nour (Member)"' },
      { en: 'Throws SyntaxError because defaults cannot be nested', ar: 'يرمي خطأ SyntaxError لتعشيش القيم الافتراضية' },
      { en: 'Outputs "undefined (Member)" on the first call', ar: 'يطبع "undefined (Member)" في الاستدعاء الأول' },
      { en: 'Overrides { name: "Nour" } back to "Guest"', ar: 'يستبدل "Nour" بالقيمة الافتراضية "Guest"' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Defaulting the entire options object (`= {}`) prevents TypeError when a caller omits options, while property defaults fill missing keys.',
      ar: 'تعيين قيمة افتراضية للكائن بأكمله `= {}` يحمي الدالة إذا استُدعيت بلا معاملات، بينما القيم الداخلية تملأ الحقول الناقصة.',
    },
  },
  {
    id: 'js-exam-18',
    languageId: 'javascript',
    topicTag: { en: 'ES Modules Export/Import', ar: 'وحدات ES Modules' },
    difficulty: 'debug',
    codeSnippet: `// math.js
export const add = (a, b) => a + b;
export default function multiply(a, b) { return a * b; }

// main.js
import mul, { add } from './math.js';`,
    question: {
      en: 'Which statement about named vs default imports in main.js is true?',
      ar: 'أي عبارة صحيحة حول الاستيراد الافتراضي والمسّمى في main.js؟',
    },
    options: [
      { en: 'This syntax fails unless mul is renamed to multiply', ar: 'يفشل الاستيراد ما لم يتطابق اسم mul مع multiply' },
      { en: 'Valid! Default exports (multiply) can be imported under any local name (mul) without braces, while named exports (add) require braces matching the exported name', ar: 'صحيح! التصدير الافتراضي (multiply) يُستورد بأي اسم بدون أقواس، بينما التصدير المسمّى (add) يتطلب أقواس {} مطابقة للاسم' },
      { en: 'A file can have multiple default exports', ar: 'يمكن وجود أكثر من export default في نفس الملف' },
      { en: 'Named imports run synchronously inside <script> without type="module"', ar: 'يعمل import داخل <script> عادي بدون type="module"' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Each module allows at most one default export (imported without braces under any alias) and unlimited named exports (matched inside `{}` or aliased via `{ add as sum }`).',
      ar: 'يسمح كل ملف بـ export default واحد فقط يُستورد بأي اسم، وعدد غير محدود من التصديرات المسماة داخل `{}`.',
    },
  },
  {
    id: 'js-exam-19',
    languageId: 'javascript',
    topicTag: { en: 'Debounce & Performance', ar: 'تقليل الاستدعاءات عبر Debounce' },
    difficulty: 'synthesis',
    codeSnippet: `function debounce(fn, delay) {
  let timerId;
  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delay);
  };
}`,
    question: {
      en: 'Suppose a user types 10 characters rapidly into a search box with a 300ms debounced handler (less than 100ms between keystrokes). How many times does fn execute?',
      ar: 'إذا كتب المستخدم 10 حروف متتالية بسرعة (بفاصل أقل من 100ms) داخل حقل بحث يستخدم debounce(fn, 300)، كم مرة تُنفَّذ fn؟',
    },
    options: [
      { en: '10 times, once per keystroke', ar: '10 مرات بمعدل مرة لكل حرف' },
      { en: '1 time — 300ms after the user stops typing the 10th character, because each keystroke clears the previous pending timer via the closure over timerId', ar: 'مرة واحدة فقط بعد توقف الكتابة بـ 300ms لأن كل ضغطة تمسح المؤقت السابق المحفوظ في الـ Closure' },
      { en: '0 times because clearTimeout cancels the closure permanently', ar: 'صفر مرة لأن clearTimeout يوقف الـ Closure للأبد' },
      { en: '3 times (every 300ms while typing)', ar: '3 مرات كل 300ms أثناء الكتابة' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Debounce waits for a pause of `delay` ms after the last event before firing—preventing 10 redundant search API requests when typing one word.',
      ar: 'آلية Debounce تؤخر التنفيذ حتى تمر فترة هدوء كاملة بعد آخر حدث، مما يمنع إرسال طلبات شبكة مكررة مع كل حرف.',
    },
  },
  {
    id: 'js-exam-20',
    languageId: 'javascript',
    topicTag: { en: 'Map & Set Data Structures', ar: 'هياكل Set و Map' },
    difficulty: 'applied',
    codeSnippet: `const tags = ['html', 'css', 'html', 'js', 'css'];
const unique = [...new Set(tags)];`,
    question: {
      en: 'What is unique, and why is Set.has(value) preferable to Array.includes(value) inside large lookup loops?',
      ar: 'ما قيمة unique، ولماذا يفضل Set.has() على Array.includes() في عمليات البحث المتكررة؟',
    },
    options: [
      { en: "['html', 'css', 'js'] preserving insertion order; Set.has() runs in O(1) average time vs O(n) linear scan for Array.includes()", ar: "['html', 'css', 'js'] مع الحفاظ على ترتيب الإدخال؛ وفحص Set.has() يعمل بزمن O(1) مقارنة بالمسح الخطي O(n) في المصفوفة" },
      { en: 'unique is sorted alphabetically automatically', ar: 'تُرتب المصفوفة أبجدياً تلقائياً' },
      { en: 'Set removes elements of different types even like 1 and "1"', ar: 'يحذف Set القيم 1 و "1" معتبراً إياها متطابقة' },
      { en: 'unique is still a Set object, not an Array', ar: 'يبقى unique من نوع Set وليس مصفوفة' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Set enforces uniqueness using SameValueZero equality while preserving insertion order; spreading [...new Set(arr)] produces a clean deduplicated Array.',
      ar: 'يحفظ Set العناصر الفريدة بترتيب إدخالها مع بحث فوري O(1)، وتفكيكه ينتج مصفوفة خالية من التكرار.',
    },
  },
  {
    id: 'js-exam-21',
    languageId: 'javascript',
    topicTag: { en: 'Form Submission & FormData', ar: 'اعتراض النماذج وقراءة FormData' },
    difficulty: 'applied',
    codeSnippet: `form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
});`,
    question: {
      en: 'What happens if an <input> inside the form has an id="email" attribute, yet is missing a name attribute?',
      ar: 'ماذا يحدث إذا كان حقل الإدخال داخل النموذج يمتلك id="email" لكنه يفتقد سمة name؟',
    },
    options: [
      { en: 'FormData falls back to using id as the key automatically', ar: 'يستخدم FormData سمة id كمفتاح تلقائياً' },
      { en: 'That input is completely omitted from FormData—HTTP/FormData keys come strictly from the name attribute', ar: 'لا يدخل الحقل ضمن FormData إطلاقاً؛ لأن مفاتيح النموذج تعتمد حصراً على سمة name' },
      { en: 'e.preventDefault() strips all input values', ar: 'تفرغ preventDefault() جميع الحقول' },
      { en: 'Object.fromEntries throws an error', ar: 'ترمي Object.fromEntries خطأ' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'id binds <label> and CSS/DOM queries, while name defines the payload key for FormData and native form submissions.',
      ar: 'السمة id مخصصة للربط مع label و DOM، بينما السمة name هي التي تحدد اسم الحقل داخل FormData وإرسال النموذج.',
    },
  },
  {
    id: 'js-exam-22',
    languageId: 'javascript',
    topicTag: { en: 'AbortController for Race Conditions', ar: 'منع تضارب الطلبات عبر AbortController' },
    difficulty: 'synthesis',
    question: {
      en: 'A user types "j", then immediately "js". If the slower response for "j" resolves AFTER "js", the UI shows stale results for "j". How do you prevent this race condition cleanly?',
      ar: 'كتب المستخدم "j" ثم سريعاً "js". إذا تأخر رد طلب "j" ووصل بعد رد "js"، فستعرض الواجهة نتائج قديمة! كيف تمنع هذا التضارب هندسياً؟',
    },
    options: [
      { en: 'Pass an AbortController signal to fetch(url, { signal }) and call controller.abort() when a newer search request starts', ar: 'تمرير signal من AbortController إلى fetch واستدعاء controller.abort() فور بدء طلب بحث أحدث' },
      { en: 'Always call setTimeout(..., 2000) before every fetch', ar: 'إضافة تأخير ثابت ثانيتين قبل كل fetch' },
      { en: 'Use var instead of const for the fetch response', ar: 'استخدام var بدلاً من const' },
      { en: 'Disable browser caching with method="POST"', ar: 'إرسال البحث عبر POST' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'AbortController cancels superseded in-flight fetch requests (raising AbortError which you safely ignore), guaranteeing stale network responses never overwrite newer UI state.',
      ar: 'إلغاء الطلب القديم بـ AbortController يمنع عودته لاحقاً وتغطيته على نتائج الطلب الأحدث.',
    },
  },
  {
    id: 'js-exam-23',
    languageId: 'javascript',
    topicTag: { en: 'typeof & Array.isArray Pitfalls', ar: 'فحص الأنواع و Array.isArray' },
    difficulty: 'debug',
    codeSnippet: `console.log(typeof null, typeof [], typeof NaN, Array.isArray([]));`,
    question: {
      en: 'What does this line log?',
      ar: 'ما المخرجات الدقيقة لهذا السطر؟',
    },
    options: [
      { en: '"null", "array", "NaN", true', ar: '"null", "array", "NaN", true' },
      { en: '"object", "object", "number", true', ar: '"object", "object", "number", true' },
      { en: '"undefined", "object", "number", false', ar: '"undefined", "object", "number", false' },
      { en: '"object", "array", "number", true', ar: '"object", "array", "number", true' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Because of historical JS quirks, typeof null === "object" and typeof [] === "object" (and typeof NaN === "number"). Always test arrays with Array.isArray(x), null with x === null, and NaN with Number.isNaN(x).',
      ar: 'يرجع typeof لكل من null والمصفوفة القيمة "object"، و NaN يرجع "number"؛ لذا نستخدم Array.isArray و Number.isNaN و === null.',
    },
  },
  {
    id: 'js-exam-24',
    languageId: 'javascript',
    topicTag: { en: 'Short-Circuit & Guard Clauses', ar: 'الحراسة المبكرة وتنظيف الشروط' },
    difficulty: 'applied',
    codeSnippet: `function processOrder(order) {
  if (!order) return 'No order';
  if (!order.items?.length) return 'Empty';
  return \`Processing \${order.items.length}\`;
}`,
    question: {
      en: 'Why do senior JS engineers prefer early guard clauses (as shown) over deeply nested if/else pyramids?',
      ar: 'لماذا يفضل المطورون نمط Guard Clauses المبكرة هذا على تداخل شروط if/else العميقة؟',
    },
    options: [
      { en: 'Edge/invalid cases exit immediately at shallow indentation, keeping the primary happy path flat, readable, and easier to debug', ar: 'تخرج الحالات الاستثنائية مبكراً بأقل إزاحة، فيبقى المسار الأساسي مسطحاً وواضح القراءة وسهل الصيانة' },
      { en: 'Early returns execute faster because JavaScript skips compiling else blocks', ar: 'لأن return المبكرة تلغي ترجمة بقية الدالة' },
      { en: 'else blocks cannot contain template literals', ar: 'لأن كتل else لا تقبل النصوص القالبية' },
      { en: 'Guard clauses automatically wrap exceptions in Promises', ar: 'تحول الأخطاء تلقائياً إلى Promises' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Early returns eliminate nested braces and cognitive load: handle invalid inputs first, then write clean unindented business logic.',
      ar: 'الخروج المبكر يزيل تعشيش الأقواس ويفصل فحص المدخلات الخاطئة عن منطق العمل الرئيسي.',
    },
  },
  {
    id: 'js-exam-25',
    languageId: 'javascript',
    topicTag: { en: 'Try / Catch / Finally Control Flow', ar: 'سلوك try / catch / finally' },
    difficulty: 'debug',
    codeSnippet: `function run() {
  try {
    throw new Error('fail');
  } catch (e) {
    return 'caught';
  } finally {
    console.log('cleanup');
  }
}
console.log(run());`,
    question: {
      en: 'In what order do "cleanup" and "caught" log?',
      ar: 'بأي ترتيب يُطبع كل من "cleanup" و "caught"؟',
    },
    options: [
      { en: '"caught" only—finally is skipped after return inside catch', ar: '"caught" فقط لأن return يوقف finally' },
      { en: '"cleanup" first, then "caught" — finally ALWAYS executes before run() finishes returning "caught"', ar: '"cleanup" أولاً ثم "caught" — كتلة finally تنفَّذ دائماً قبل إرجاع القيمة من catch' },
      { en: '"caught" first, then "cleanup"', ar: '"caught" أولاً ثم "cleanup"' },
      { en: 'Throws an unhandled Error', ar: 'ينفجر خطأ غير ملتقط' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'finally runs guaranteed cleanup (like closing loading spinners or DB handles) right before the return value from try or catch leaves the function.',
      ar: 'تُنفَّذ finally دائماً قبل تسليم نتيجة return النهائية؛ مما يجعلها مثالية لإيقاف مؤشر التحميل أو إغلاق الموارد.',
    },
  },
  {
    id: 'js-exam-26',
    languageId: 'javascript',
    topicTag: { en: 'String & Number Immutability', ar: 'عدم تغيّر النصوص والأرقام' },
    difficulty: 'debug',
    codeSnippet: `let title = "codepath";
title[0] = "C";
title.toUpperCase();
console.log(title);`,
    question: {
      en: 'What prints to the console?',
      ar: 'ماذا يطبع السطر الأخير في وحدة التحكم؟',
    },
    options: [
      { en: '"Codepath"', ar: '"Codepath"' },
      { en: '"CODEPATH"', ar: '"CODEPATH"' },
      { en: '"codepath" — primitives in JavaScript are immutable, so bracket assignment does nothing and toUpperCase() returns a new string that wasn’t assigned', ar: '"codepath" — لأن القيم الأولية كالنصوص غير قابلة للتعديل، ولم تُحفظ القيمة الجديدة من toUpperCase()' },
      { en: 'Throws SyntaxError', ar: 'يرمي خطأ SyntaxError' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Strings are immutable primitives: title[0] = "C" silently fails (or throws in strict mode!) and title.toUpperCase() returns a new string without mutating title.',
      ar: 'النصوص قيم غير قابلة للتغيير، لذا فالدوال النصية ترجع نصاً جديداً يجب إسناده لمتغير إذا أردت الاحتفاظ به.',
    },
  },
  {
    id: 'js-exam-27',
    languageId: 'javascript',
    topicTag: { en: 'Timers & Cleanup Memory Leaks', ar: 'تسرب الذاكرة في المؤقتات والمستمعات' },
    difficulty: 'applied',
    question: {
      en: 'If a single-page view starts `setInterval(pollData, 2000)` and registers `window.addEventListener("resize", onResize)` without storing IDs to clear/remove on teardown, what happens as users switch views?',
      ar: 'إذا بدأت صفحة بإطلاق `setInterval` و `window.addEventListener` دون حفظ المعرفات لإلغائها عند مغادرة الصفحة، ماذا يحدث؟',
    },
    options: [
      { en: 'JavaScript garbage-collects global listeners automatically when HTML nodes disappear', ar: 'يحذف محرك JS المستمعات العالمية تلقائياً بمجرد تغيير الواجهة' },
      { en: 'Duplicate timers and stale listeners pile up on every visit, causing memory leaks and phantom callbacks running on unmounted elements', ar: 'تتراكم المؤقتات والمستمعات المكررة مع كل انتقال، مسببة تسرباً للذاكرة وتكرار الاستدعاءات في الخلفية' },
      { en: 'The browser caps intervals to 1 per origin automatically', ar: 'يقصر المتصفح عدد المؤقتات إلى مؤقت واحد تلقائياً' },
      { en: 'setInterval stops automatically after 60 seconds', ar: 'يتوقف setInterval تلقائياً بعد دقيقة' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Global window listeners and active timers hold closure references alive forever until explicitly cleaned up via clearInterval(id) and removeEventListener().',
      ar: 'تُبقي المؤقتات والمستمعات العالمية المراجع حية في الذاكرة؛ لذا يجب تنظيفها دائماً عند الخروج بـ clearInterval و removeEventListener.',
    },
  },
  {
    id: 'js-exam-28',
    languageId: 'javascript',
    topicTag: { en: 'Higher-Order Functions & Currying', ar: 'الدوال ذات الرتبة الأعلى' },
    difficulty: 'synthesis',
    codeSnippet: `const hasRole = (allowed) => (user) => allowed.includes(user.role);
const isAdminOrEditor = hasRole(['admin', 'editor']);
console.log(isAdminOrEditor({ role: 'editor' }));`,
    question: {
      en: 'What pattern is demonstrated here and what does it log?',
      ar: 'ما النمط البرمجي المستخدم هنا وماذا يطبع الكود؟',
    },
    options: [
      { en: 'Higher-order function factory returning a closure predicate; logs true', ar: 'مصنع دوال ذات رتبة أعلى يُرجع دالة تعتمد على الـ Closure؛ يطبع true' },
      { en: 'Recursive generator; logs undefined', ar: 'مولد تكراري؛ يطبع undefined' },
      { en: 'Prototype inheritance; logs ["admin", "editor"]', ar: 'وراثة نماذج؛ يطبع المصفوفة' },
      { en: 'Throws ReferenceError because allowed goes out of scope after line 2', ar: 'يرمي ReferenceError لخروج allowed من النطاق بعد السطر الثاني' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'hasRole configures a reusable predicate function that remembers `allowed` via lexical closure—extremely useful for `.filter(isAdminOrEditor)` pipelines.',
      ar: 'الدالة الخارجية تضبط الإعدادات وتحفظ allowed داخل Closure، وتُرجع دالة فحص نظيفة قابلة للتمرير إلى .filter() بسهولة.',
    },
  },
  {
    id: 'js-exam-29',
    languageId: 'javascript',
    topicTag: { en: 'Async Error Propagation', ar: 'انتشار الأخطاء في الدوال غير المتزامنة' },
    difficulty: 'debug',
    codeSnippet: `async function save() {
  const res = await riskyCall();
  return res.id;
}
// Caller:
try {
  save();
} catch (err) {
  console.error('Handled!');
}`,
    question: {
      en: 'If riskyCall() rejects, will "Handled!" print in the caller’s catch block? Why?',
      ar: 'إذا رفضت riskyCall()، هل ستُطبع كلمة "Handled!" داخل كتلة catch هنا؟ ولماذا؟',
    },
    options: [
      { en: 'Yes, because synchronous try/catch captures rejections from all async functions automatically', ar: 'نعم، لأن try/catch تلتقط أخطاء أي دالة async تلقائياً' },
      { en: 'No! save() returns a Promise and wasn’t awaited (`await save()`), so the synchronous try/catch exits before rejection and causes an unhandled rejection', ar: 'لا! لأن save() تعيد Promise ولم تُسبق بـ await، فتنتهي try/catch قبل حدوث الرفض ويحدث خطأ غير معالج' },
      { en: 'Yes, because riskyCall has await inside save()', ar: 'نعم لوجود await داخل save()' },
      { en: 'No, because async functions cannot throw errors', ar: 'لا لأن دوال async لا تطلق أخطاء' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Calling an async function without await (or .catch) detaches the Promise from the caller’s try/catch block.',
      ar: 'استدعاء دالة async دون await أو .catch() يجعل الـ try/catch المتزامن يمر قبل رفض الوعد ولا يلتقط الخطأ.',
    },
  },
  {
    id: 'js-exam-30',
    languageId: 'javascript',
    topicTag: { en: 'Full-Track JS Synthesis', ar: 'تكامل مسار JavaScript الكامل' },
    difficulty: 'synthesis',
    question: {
      en: 'Which architectural approach represents clean, maintainable JavaScript application engineering?',
      ar: 'أي منهج معماري يمثل كتابة تطبيق JavaScript نظيف وقابل للصيانة والاختبار؟',
    },
    options: [
      { en: 'Pure data transformation modules (immutable arrays/objects), single-source-of-truth state, delegated DOM listeners, safe textContent updates, async/await with res.ok + AbortController + try/catch, and VS Code ESLint + Debugger breakpoints', ar: 'فصل الدوال النقية لتحويل البيانات، حالة مركزية واحدة، تفويض الأحداث، تحديث DOM الآمن بـ textContent، async/await مع فحص res.ok و AbortController، واستخدام ESLint ومصحح VS Code' },
      { en: 'Storing all data inside global var variables and rebuilding the page with document.write + innerHTML', ar: 'تخزين كل البيانات في متغيرات var عامة وإعادة البناء بـ innerHTML' },
      { en: 'Nesting 5 levels of setTimeout callbacks and using == for all comparisons', ar: 'تداخل 5 مستويات من callbacks واستخدام == في كل المقارنات' },
      { en: 'Suppressing all catch blocks with empty {} bodies', ar: 'تجاهل جميع الأخطاء بكتل catch فارغة' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Mastery of JavaScript blends functional immutability, safe DOM security, disciplined async error/race handling, and professional VS Code linting & debugging.',
      ar: 'إتقان JS يدمج ثبات البيانات، أمان DOM، إدارة التدفق غير المتزامن، والاعتماد على أدوات التحليل والتصحيح في VS Code.',
    },
  },
];
