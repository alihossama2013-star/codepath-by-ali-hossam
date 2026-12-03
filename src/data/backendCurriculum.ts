import { Chapter, Lesson } from './types';

function stripJsComments(raw: string | undefined): string {
  return (raw || '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/[^\n]*/g, '$1');
}

function stripSqlComments(raw: string | undefined): string {
  return (raw || '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/--[^\n]*/g, '');
}

export const backendChapters: Chapter[] = [
  {
    id: 'backend-ch-01',
    languageId: 'backend',
    number: '01',
    title: { en: 'HTTP Server, Express Routes & Env Secrets', ar: 'خادم HTTP ومسارات Express ومتغيرات البيئة' },
    description: {
      en: 'Respond to HTTP methods cleanly, return semantic status codes, and protect server secrets in process.env.',
      ar: 'استجب لطلبات HTTP برموز الحالة الصحيحة وابنِ مسارات Express واحمِ الأسرار في process.env.',
    },
  },
  {
    id: 'backend-ch-02',
    languageId: 'backend',
    number: '02',
    title: { en: 'REST CRUD, Params, Middleware & Auth', ar: 'عمليات REST CRUD والوسيط Middleware والحماية' },
    description: {
      en: 'Read route params and JSON request bodies, chain Express middleware, validate input, and enforce auth guards.',
      ar: 'اقرأ المعاملات وجسم الطلب JSON وربط Middleware والتحقق من الصلاحيات.',
    },
  },
  {
    id: 'backend-ch-03',
    languageId: 'backend',
    number: '03',
    title: { en: 'Relational SQL Tables & Core Queries', ar: 'جداول SQL العلائقية والاستعلامات الأساسية' },
    description: {
      en: 'Design typed SQL schemas, insert rows reliably, and query sorted/filtered result sets cleanly.',
      ar: 'صمّم جداول SQL بأنواعها وأضف السجلات واستخرج البيانات مع التصفية والترتيب.',
    },
  },
  {
    id: 'backend-ch-04',
    languageId: 'backend',
    number: '04',
    title: { en: 'SQL Updates, Joins, Aggregates & $1 Safety', ar: 'التحديث والربط JOIN والتجميع وحماية المعاملات' },
    description: {
      en: 'Update/delete guarded rows, join related tables, aggregate totals, and prevent SQL injection with $1 parameters.',
      ar: 'حدّث الصفوف واحذفها بأمان واربط الجداول بـ JOIN واجمع الإحصائيات بمعاملات $1 المحمية.',
    },
  },
  {
    id: 'backend-ch-05',
    languageId: 'backend',
    number: '05',
    title: { en: 'Full-Stack API + SQL & Production Deployment', ar: 'الربط الكامل API + SQL ونشر الإنتاج' },
    description: {
      en: 'Wire Express endpoints to SQL queries, connect frontend fetch() calls, add health checks, and ship securely.',
      ar: 'اربط مسارات Express باستعلامات SQL مع واجهة fetch ونقاط الفحص الصحية للنشر الإنتاجي.',
    },
  },
];

const parseHtml = (html: string) => new DOMParser().parseFromString(html || '', 'text/html');

export const backendLessons: Lesson[] = [
  // ================= CHAPTER 01 =================
  {
    id: 'backend-01-01',
    languageId: 'backend',
    chapterId: 'backend-ch-01',
    order: 1,
    durationMinutes: 14,
    tags: ['GET /api', 'res.status(200)', 'res.json()'],
    tagSpecs: [
      {
        tag: 'HTTP Route & Status Code',
        syntax: `app.get('/api/status', (req, res) => {\n  res.status(200).json({ ok: true, service: 'codepath' });\n});`,
        attributes: { en: '200 OK, 201 Created, 400 Bad Request, 404 Not Found', ar: '200 نجاح، 201 إنشاء، 400 مدخل خاطئ، 404 غير موجود' },
        description: {
          en: 'Returns structured JSON responses alongside standard HTTP status codes.',
          ar: 'يعيد بيانات JSON منظمة مع رمز حالة HTTP القياسي.',
        },
      },
    ],
    title: { en: 'HTTP Request/Response & Status Codes', ar: 'دورة الطلب والاستجابة ورموز حالة HTTP' },
    summary: {
      en: 'Register an API GET handler returning structured JSON and semantic HTTP status codes like 200 and 404.',
      ar: 'سجّل مسار GET يعيد استجابة JSON منظمة مع رموز الحالة القياسية مثل 200 و 404.',
    },
    sections: [
      {
        heading: { en: 'Server-Side Request Lifecycle', ar: 'دورة الطلب على الخادم' },
        body: {
          en: 'Every backend route receives a `req` object (method, path, headers, body) and replies once via `res.status(code).json(data)`.',
          ar: 'كل نقطة نهاية تستقبل كائن الطلب req وترد مرة واحدة عبر res.status(code).json(data).',
        },
        code: `app.get('/api/health', (req, res) => {\n  res.status(200).json({ ok: true, version: '1.0' });\n});`,
        codeLanguage: 'typescript',
      },
    ],
    challenge: {
      en: 'Define an app.get route returning status 200 JSON, and test it via frontend fetch.',
      ar: 'عرّف مسار app.get يعيد JSON بحالة 200 واختبره عبر استدعاء fetch.',
    },
    starterCode: {
      html: ``,
      css: ``,
      js: `app.get('/api/health', (req, res) => {\n  res.status(200).json({ ok: true, status: 'healthy' });\n});`,
    },
    exercises: [
      {
        id: 'backend-01-01-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Pure Express Status Route', ar: 'المهمة 01 · مسار حالة HTTP فقط' },
        prompt: {
          en: 'Register `app.get("/api/ping", (req, res) => ...)` returning `res.status(200).json({ ok: true })`.',
          ar: 'سجّل مسار `app.get("/api/ping", ...)` يعيد `res.status(200).json({ ok: true })`.',
        },
        language: 'typescript',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `// Define GET /api/ping route below\n`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Registers app.get route', 'يسجل مسار app.get'), ok: /app\.get\s*\(\s*['"]\/api\//i.test(js) },
            { label: msg('Replies with res.status(200).json(...)', 'يرد عبر res.status(200).json(...)'), ok: /status\s*\(\s*200\s*\)/.test(js) && /\.json\s*\(/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'backend-01-01-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Client UI + Server API (HTML + API Route)', ar: 'المهمة 02 · واجهة HTML متصلة بمسار API' },
        prompt: {
          en: 'Keep `<div id="app"><button id="check" onclick="ping()">Ping Server</button><pre id="res"></pre></div>` in HTML and define matching `app.get("/api/ping", ...)` in server.ts.',
          ar: 'أنشئ واجهة زر في HTML تستدعي `/api/ping` وعرف المسار المطابق في `server.ts`.',
        },
        language: 'typescript',
        defaultTab: 'js',
        starter: {
          html: `<button id="check" onclick="fetch('/api/ping').then(r=>r.json()).then(d=>document.getElementById('res').textContent=JSON.stringify(d))">Call /api/ping</button><pre id="res">Click to call</pre>`,
          css: `button { padding: 6px 12px; background: #111; color: #fff; border: 0; }`,
          js: `// Define matching GET /api/ping endpoint\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML contains interactive button & output element', 'يحتوي HTML على زر وعنصر لعرض النتيجة'), ok: Boolean(doc.querySelector('button') && (doc.querySelector('#res') || doc.querySelector('pre'))) },
            { label: msg('Server registers matching GET /api/ping returning JSON', 'يسجل الخادم مسار GET /api/ping يعيد JSON'), ok: /app\.get\s*\(\s*['"]\/api\/ping['"]/i.test(js) && /\.json\s*\(/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'backend-01-01-q1',
        question: { en: 'Which HTTP status code indicates a new resource was successfully created?', ar: 'أي رمز حالة HTTP يدل على نجاح إنشاء مورد جديد؟' },
        options: [
          { en: '201 Created', ar: '201 Created' },
          { en: '404 Not Found', ar: '404 Not Found' },
          { en: '500 Internal Server Error', ar: '500 Internal Server Error' },
        ],
        correctIndex: 0,
        explanation: { en: '201 Created signals successful POST creation, whereas 200 OK fits standard reads.', ar: 'يدل 201 على نجاح الإنشاء بينما 200 للقراءة العادية.' },
      },
    ],
  },

  {
    id: 'backend-01-02',
    languageId: 'backend',
    chapterId: 'backend-ch-01',
    order: 2,
    durationMinutes: 14,
    tags: ['express()', 'app.get', 'app.listen'],
    tagSpecs: [
      {
        tag: 'Express App & Multi-Route Server',
        syntax: `const app = express();\napp.get('/api/tracks', (req, res) => {\n  res.json(['HTML', 'CSS', 'JS', 'React', 'Backend']);\n});\napp.listen(3000);`,
        attributes: { en: 'Maps clean URL endpoints cleanly onto TypeScript handler callbacks', ar: 'يربط مسارات الروابط بدوال معالجة واضحة في الخادم' },
        description: {
          en: 'Organizes server endpoints modularly and listens on the configured port.',
          ar: 'ينظّم نقاط نهاية الخادم ويشغّل الاستماع على المنفذ المحدد.',
        },
      },
    ],
    title: { en: 'Express Server & Routing Architecture', ar: 'هيكلة خادم Express وتوجيه المسارات' },
    summary: {
      en: 'Initialize an Express application, wire multiple API routes, and handle 404/list endpoints cleanly.',
      ar: 'أنشئ تطبيق Express واربط عدة مسارات برمجية وتعرّف على الاستماع عبر المنفذ.',
    },
    sections: [
      {
        heading: { en: 'Express Route Table', ar: 'جدول مسارات Express' },
        body: {
          en: 'Each route binds an HTTP verb (`get`, `post`, `delete`) and URL path to an explicit handler function returning JSON.',
          ar: 'كل مسار يربط فعل HTTP مثل get أو post بعنوان المسار ودالة التنفيذ.',
        },
        code: `app.get('/api/courses', (req, res) => {\n  res.status(200).json([{ id: 1, name: 'HTML5' }, { id: 2, name: 'CSS3' }]);\n});\napp.listen(3000);`,
        codeLanguage: 'typescript',
      },
    ],
    challenge: {
      en: 'Configure an Express route returning an array of JSON items and call app.listen(3000).',
      ar: 'أنشئ مسار Express يعيد مصفوفة JSON وشغّل app.listen(3000).',
    },
    starterCode: {
      html: ``,
      css: ``,
      js: `app.get('/api/tracks', (req, res) => {\n  res.status(200).json({ tracks: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Backend'] });\n});\napp.listen(3000);`,
    },
    exercises: [
      {
        id: 'backend-01-02-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Express Route + Listen', ar: 'المهمة 01 · مسار Express وتشغيل المنفذ' },
        prompt: {
          en: 'Add `app.get("/api/tracks", ...)` returning an array or object in `res.json(...)`, plus `app.listen(3000)`.',
          ar: 'أنشئ مسار `app.get("/api/tracks", ...)` مع `res.json(...)` واستدعِ `app.listen(3000)`.',
        },
        language: 'typescript',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `// Register GET /api/tracks and call app.listen(3000)\n`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Defines /api/tracks GET route', 'يعرّف مسار GET /api/tracks'), ok: /app\.get\s*\(\s*['"]\/api\/tracks['"]/.test(js) },
            { label: msg('Calls res.json() and app.listen()', 'يستدعي res.json و app.listen'), ok: /\.json\s*\(/.test(js) && /app\.listen\s*\(/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'backend-01-02-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Frontend Button Calling Express Route', ar: 'المهمة 02 · واجهة زر تستعلم من Express' },
        prompt: {
          en: 'Add a button calling `fetch("/api/tracks")` in HTML and register `/api/tracks` returning JSON tracks in server.ts.',
          ar: 'أضف زراً يطلب `/api/tracks` في HTML وسجّل المسار المطابق في `server.ts`.',
        },
        language: 'typescript',
        defaultTab: 'js',
        starter: {
          html: `<button onclick="fetch('/api/tracks').then(r=>r.json()).then(d=>document.getElementById('out').textContent=JSON.stringify(d))">Load Tracks</button><pre id="out"></pre>`,
          css: ``,
          js: `// Define GET /api/tracks returning { count: 5, items: ['HTML5', 'CSS3'] }\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML includes fetch trigger & #out container', 'يحتوي HTML على زر الجلب وعنصر #out'), ok: Boolean(doc.querySelector('button') && doc.querySelector('#out')) },
            { label: msg('Server handles GET /api/tracks with res.json', 'يعالج الخادم المسار /api/tracks عبر res.json'), ok: /app\.get\s*\(\s*['"]\/api\/tracks['"]/.test(js) && /\.json\s*\(/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'backend-01-02-q1',
        question: { en: 'Which Express method registers a handler for HTTP GET requests?', ar: 'أي دالة في Express تسجّل معالج طلبات HTTP GET؟' },
        options: [
          { en: 'app.get(path, handler)', ar: 'app.get(path, handler)' },
          { en: 'app.fetch(path)', ar: 'app.fetch(path)' },
          { en: 'app.style(path)', ar: 'app.style(path)' },
        ],
        correctIndex: 0,
        explanation: { en: 'app.get matches incoming GET requests on the specified URL path.', ar: 'تربط app.get طلبات GET الواردة بالمسار المحدد.' },
      },
    ],
  },

  {
    id: 'backend-01-03',
    languageId: 'backend',
    chapterId: 'backend-ch-01',
    order: 3,
    durationMinutes: 14,
    tags: ['process.env', 'PORT', '.env'],
    tagSpecs: [
      {
        tag: 'Environment Variables (process.env)',
        syntax: `const port = Number(process.env.PORT || 3000);\nconst dbUrl = process.env.DATABASE_URL;`,
        attributes: { en: 'Read configuration/secrets strictly on the server; never ship secrets to client JS', ar: 'اقرأ الأسرار والإعدادات على الخادم فقط ولا ترسلها للمتصفح' },
        description: {
          en: 'Separates portable source code from environment-specific keys and ports.',
          ar: 'يفصل الكود المصدري عن كلمات المرور ومفاتيح الإنتاج الخاصة بكل بيئة.',
        },
      },
    ],
    title: { en: 'Environment Variables & Secrets Hygiene', ar: 'متغيرات البيئة process.env وحماية الأسرار' },
    summary: {
      en: 'Read ports and API credentials from process.env on the server and never expose secrets to browsers.',
      ar: 'اقرأ الإعدادات والمفاتيح السرية عبر process.env على الخادم دون تسريبها للواجهة الأمامية.',
    },
    sections: [
      {
        heading: { en: 'Server-Only Secrets Rule', ar: 'قاعدة بقاء الأسرار على الخادم' },
        body: {
          en: 'Client JavaScript is public to every user. Always store database passwords and secret API tokens in server environment variables (`process.env`) and expose only safe proxy routes.',
          ar: 'أي كود يصل للمتصفح يصبح مرئياً للجميع؛ لذا احتفظ بأسرار قاعدة البيانات والمفاتيح داخل `process.env` على الخادم فقط.',
        },
        code: `const port = process.env.PORT || 3000;\napp.get('/api/config', (req, res) => {\n  res.json({ port, hasSecret: Boolean(process.env.API_SECRET) });\n});`,
        codeLanguage: 'typescript',
      },
    ],
    challenge: {
      en: 'Read process.env.PORT with a default fallback and return safe server status without leaking secrets.',
      ar: 'اقرأ process.env.PORT مع قيمة افتراضية وأعد حالة آمنة دون كشف المفاتيح السرية.',
    },
    starterCode: {
      html: ``,
      css: ``,
      js: `const port = process.env.PORT || 3000;\napp.get('/api/env-check', (req, res) => {\n  res.json({ port, configured: Boolean(process.env.DATABASE_URL) });\n});\napp.listen(port);`,
    },
    exercises: [
      {
        id: 'backend-01-03-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Server Config from process.env', ar: 'المهمة 01 · قراءة الإعدادات من process.env' },
        prompt: {
          en: 'Read `process.env.PORT || 3000` into `const port`, pass it to `app.listen(port)`, and check `Boolean(process.env.API_SECRET)` inside a route.',
          ar: 'اقرأ `process.env.PORT || 3000` ومرّرها إلى `app.listen(port)` وتحقق من وجود `process.env.API_SECRET` دون إرجاع قيمته.',
        },
        language: 'typescript',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `// Read process.env.PORT and check Boolean(process.env.API_SECRET)\n`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Reads process.env.PORT with fallback', 'يقرأ process.env.PORT مع قيمة بديلة'), ok: /process\.env\.PORT/.test(js) },
            { label: msg('Checks secret presence safely via process.env', 'يتحقق من سر process.env بأمان'), ok: /process\.env\.[A-Z_]+/.test(js) && /app\.listen/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'backend-01-03-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Safe Proxy Endpoint for Frontend UI', ar: 'المهمة 02 · نقطة نهاية وسيطة آمنة للواجهة' },
        prompt: {
          en: 'Keep frontend UI button fetching `/api/proxy-status` in HTML, and read `process.env` on server returning `{ configured: true }` without raw secrets.',
          ar: 'اربط زر الواجهة بـ `/api/proxy-status` في HTML وأعد حالة الإعداد في الخادم عبر `process.env` دون كشف المفاتيح.',
        },
        language: 'typescript',
        defaultTab: 'js',
        starter: {
          html: `<button onclick="fetch('/api/proxy-status').then(r=>r.json()).then(d=>document.getElementById('out').textContent=JSON.stringify(d))">Check Proxy</button><pre id="out"></pre>`,
          css: ``,
          js: `// Implement GET /api/proxy-status using process.env\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const js = stripJsComments(code.js);
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML has button + #out element', 'يحتوي HTML على زر وعنصر #out'), ok: Boolean(doc.querySelector('button') && doc.querySelector('#out')) },
            { label: msg('Server reads process.env cleanly inside /api/proxy-status', 'يقرأ الخادم process.env داخل /api/proxy-status'), ok: /\/api\/proxy-status/.test(js) && /process\.env/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'backend-01-03-q1',
        question: { en: 'Why return `{ hasKey: Boolean(process.env.API_SECRET) }` instead of sending the key to React?', ar: 'لماذا نُعيد `{ hasKey: Boolean(...) }` بدلاً من إرسال قيمة المفتاح السري لمتصفح React؟' },
        options: [
          { en: 'Browsers inspect all network responses; secrets must never leave the server', ar: 'يمكن لأي مستخدم فحص استجابات المتصفح؛ الأسرار يجب أن تبقى على الخادم' },
          { en: 'JSON cannot serialize strings', ar: 'JSON لا يدعم النصوص' },
          { en: 'Boolean runs faster than string', ar: 'القيم المنطقية أسرع' },
        ],
        correctIndex: 0,
        explanation: { en: 'Expose only non-sensitive readiness flags to clients while keeping keys server-side.', ar: 'أرسل فقط مؤشرات الجاهزية وأبقِ المفاتيح الحقيقية داخل الخادم.' },
      },
    ],
  },

  // ================= CHAPTER 02 =================
  {
    id: 'backend-02-01',
    languageId: 'backend',
    chapterId: 'backend-ch-02',
    order: 1,
    durationMinutes: 15,
    tags: ['GET', 'POST', 'DELETE'],
    tagSpecs: [
      {
        tag: 'REST Verbs (GET / POST / PUT / DELETE)',
        syntax: `app.get('/api/items', ...)\napp.post('/api/items', ...)\napp.delete('/api/items/:id', ...)`,
        attributes: { en: 'Maps HTTP methods cleanly onto Create, Read, Update, and Delete', ar: 'يربط أفعال HTTP بعمليات القراءة والإنشاء والتعديل والحذف' },
        description: {
          en: 'Keeps API endpoints predictable and aligned with web standards.',
          ar: 'يبقي تصميم المسارات متسقاً ومفهوماً وفق معايير REST.',
        },
      },
    ],
    title: { en: 'REST Endpoints: GET, POST, PUT & DELETE', ar: 'مسارات REST: GET و POST و PUT و DELETE' },
    summary: {
      en: 'Design standard REST CRUD endpoints sharing clean resource paths across HTTP methods.',
      ar: 'صمّم مسارات CRUD متسقة تستخدم أفعال HTTP القياسية.',
    },
    sections: [
      {
        heading: { en: 'RESTful Resource Naming', ar: 'تسمية الموارد وفق REST' },
        body: {
          en: 'Use plural nouns (`/api/notes`) paired with GET to list, POST (201) to create, PUT/PATCH to edit, and DELETE to remove.',
          ar: 'استخدم أسماء جمع للموارد مثل `/api/notes` مع أفعال GET و POST و PUT و DELETE بدلاً من أفعال في الرابط.',
        },
        code: `const notes = [{ id: 1, text: 'First note' }];\napp.get('/api/notes', (req, res) => res.json(notes));\napp.post('/api/notes', (req, res) => {\n  const item = { id: notes.length + 1, text: req.body.text };\n  notes.push(item);\n  res.status(201).json(item);\n});`,
        codeLanguage: 'typescript',
      },
    ],
    challenge: {
      en: 'Implement both a GET and POST handler on `/api/notes` returning 200 and 201 JSON.',
      ar: 'أنشئ مساري GET و POST لـ `/api/notes` يعيدان JSON بحالة 200 و 201.',
    },
    starterCode: {
      html: ``,
      css: ``,
      js: `const items = [{ id: 1, name: 'HTML5' }];\napp.get('/api/items', (req, res) => res.status(200).json(items));\napp.post('/api/items', (req, res) => {\n  const next = { id: items.length + 1, name: req.body.name || 'New Item' };\n  items.push(next);\n  res.status(201).json(next);\n});`,
    },
    exercises: [
      {
        id: 'backend-02-01-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Pure REST GET + POST Handlers', ar: 'المهمة 01 · مساري GET و POST وفق REST' },
        prompt: {
          en: 'Implement both `app.get("/api/tasks", ...)` and `app.post("/api/tasks", ...)` returning `res.status(201).json(...)` on POST.',
          ar: 'أنشئ `app.get("/api/tasks", ...)` و `app.post("/api/tasks", ...)` مع إرجاع حالة 201 عند الإنشاء.',
        },
        language: 'typescript',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `const tasks = [{ id: 1, title: 'Ship REST' }];\n// Add GET and POST /api/tasks\n`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Defines app.get("/api/tasks")', 'يعرّف app.get("/api/tasks")'), ok: /app\.get\s*\(\s*['"]\/api\/tasks['"]/.test(js) },
            { label: msg('Defines app.post("/api/tasks") returning 201 JSON', 'يعرّف app.post("/api/tasks") بحالة 201'), ok: /app\.post\s*\(\s*['"]\/api\/tasks['"]/.test(js) && /201/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'backend-02-01-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Interactive Task Creator (HTML POST + Express)', ar: 'المهمة 02 · إنشاء مهام كامل (HTML POST + Express)' },
        prompt: {
          en: 'Provide a form/button in HTML sending `fetch("/api/tasks", { method: "POST", body: JSON.stringify(...) })` and handle POST /api/tasks on the server.',
          ar: 'ارسل طلب `POST /api/tasks` من واجهة HTML عبر `fetch` واستقبله وأنشئ السجل في الخادم.',
        },
        language: 'typescript',
        defaultTab: 'js',
        starter: {
          html: `<button onclick="fetch('/api/tasks',{method:'POST',body:JSON.stringify({title:'Live Task'})}).then(r=>r.json()).then(d=>document.getElementById('out').textContent=JSON.stringify(d))">Create Task</button><pre id="out"></pre>`,
          css: ``,
          js: `const tasks = [];\n// Implement POST /api/tasks reading req.body\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML has trigger + #out', 'يحتوي HTML على زر إرسال وعنصر #out'), ok: Boolean(doc.querySelector('button') && doc.querySelector('#out')) },
            { label: msg('Server handles app.post("/api/tasks")', 'يعالج الخادم POST /api/tasks'), ok: /app\.post\s*\(\s*['"]\/api\/tasks['"]/.test(js) && /req\.body/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'backend-02-01-q1',
        question: { en: 'Which HTTP method follows REST best practices for creating a new record?', ar: 'أي فعل HTTP يُتبع حسب معايير REST لإنشاء سجل جديد؟' },
        options: [
          { en: 'POST', ar: 'POST' },
          { en: 'GET', ar: 'GET' },
          { en: 'HEAD', ar: 'HEAD' },
        ],
        correctIndex: 0,
        explanation: { en: 'GET must remain safe and read-only; POST submits data to create resources.', ar: 'GET للقراءة الآمنة فقط، بينما POST لإنشاء الموارد الجديدة.' },
      },
    ],
  },

  {
    id: 'backend-02-02',
    languageId: 'backend',
    chapterId: 'backend-ch-02',
    order: 2,
    durationMinutes: 14,
    tags: ['req.params', 'req.query', 'req.body'],
    tagSpecs: [
      {
        tag: 'Reading Params, Query & Body',
        syntax: `app.get('/api/users/:id', (req, res) => {\n  const id = req.params.id;\n  res.json({ id });\n});`,
        attributes: { en: 'req.params.id reads :id URL segments; req.body holds parsed POST JSON', ar: 'req.params يقرأ :id من المسار؛ و req.body يحتوي جسم JSON المرسل' },
        description: {
          en: 'Extracts dynamic identifiers, filters, and payloads from incoming HTTP requests.',
          ar: 'يستخرج المعرفات والفلاتر وبيانات النماذج من طلبات HTTP.',
        },
      },
    ],
    title: { en: 'Route Params (:id), Query & JSON Bodies', ar: 'معاملات المسار :id والاستعلامات وجسم الطلب' },
    summary: {
      en: 'Parse URL path parameters (`:id`), optional query parameters, and JSON payloads cleanly inside Express routes.',
      ar: 'اقرأ معرفات المسار (:id) ومعاملات البحث وبيانات req.body في مسارات Express.',
    },
    sections: [
      {
        heading: { en: 'Three Input Sources on req', ar: 'مصادر المدخلات الثلاثة في req' },
        body: {
          en: 'Identify specific items via `req.params.id`, filter lists with `req.query`, and read creation payloads from `req.body` (after `express.json()`).',
          ar: 'حدّد السجل عبر `req.params.id`، وصفِّ القوائم عبر `req.query`، واقرأ بيانات الإنشاء عبر `req.body`.',
        },
        code: `app.get('/api/lessons/:id', (req, res) => {\n  const id = Number(req.params.id);\n  res.json({ id, found: id > 0 });\n});`,
        codeLanguage: 'typescript',
      },
    ],
    challenge: {
      en: 'Define a parameterized route `/api/users/:id` reading `req.params.id` and returning matching data or 404.',
      ar: 'أنشئ مسار `/api/users/:id` يقرأ `req.params.id` ويعيد النتيجة أو حالة 404.',
    },
    starterCode: {
      html: ``,
      css: ``,
      js: `const users = [{ id: 1, name: 'Ali' }, { id: 2, name: 'Sara' }];\napp.get('/api/users/:id', (req, res) => {\n  const user = users.find(u => u.id === Number(req.params.id));\n  if (!user) return res.status(404).json({ error: 'Not found' });\n  res.json(user);\n});`,
    },
    exercises: [
      {
        id: 'backend-02-02-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Dynamic :id Lookup with 404 Guard', ar: 'المهمة 01 · قراءة req.params.id وحراسة 404' },
        prompt: {
          en: 'Implement `app.get("/api/users/:id", ...)` reading `req.params.id`, finding the user, and returning 404 if missing.',
          ar: 'أنشئ `app.get("/api/users/:id", ...)` لقراءة `req.params.id` وإعادة 404 إذا لم يُوجد المستخدم.',
        },
        language: 'typescript',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `const users = [{ id: 1, name: 'Noor' }];\n// Lookup req.params.id and return 404 when missing\n`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Uses parameterized :id route path', 'يستخدم معامل المسار :id'), ok: /\/api\/[\w-]+\/:id/.test(js) },
            { label: msg('Reads req.params.id and handles 404', 'يقرأ req.params.id ويتحقق من حالة 404'), ok: /req\.params\.id/.test(js) && /404/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'backend-02-02-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Fetch Item by ID (HTML Button + :id Endpoint)', ar: 'المهمة 02 · جلب عنصر بالمعرف (HTML + Express :id)' },
        prompt: {
          en: 'Keep `<button>` calling `/api/users/1` in HTML and define `app.get("/api/users/:id", ...)` reading `req.params.id` on the server.',
          ar: 'استعلم من HTML عن `/api/users/1` وعرّف المسار الديناميكي `/api/users/:id` في الخادم.',
        },
        language: 'typescript',
        defaultTab: 'js',
        starter: {
          html: `<button onclick="fetch('/api/users/1').then(r=>r.json()).then(d=>document.getElementById('u').textContent=JSON.stringify(d))">Load User #1</button><pre id="u"></pre>`,
          css: ``,
          js: `const users = [{ id: 1, name: 'CodePath Student' }];\n// Add GET /api/users/:id handler\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML has button + #u output', 'يحتوي HTML على زر وعنصر #u'), ok: Boolean(doc.querySelector('button') && doc.querySelector('#u')) },
            { label: msg('Server implements /api/users/:id with req.params', 'يعالج الخادم /api/users/:id عبر req.params'), ok: /\/api\/users\/:id/.test(js) && /req\.params/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'backend-02-02-q1',
        question: { en: 'Where does Express store `:slug` from `app.get("/api/posts/:slug", ...)`?', ar: 'أين يخزّن Express قيمة `:slug` في المسار `/api/posts/:slug`؟' },
        options: [
          { en: 'req.params.slug', ar: 'req.params.slug' },
          { en: 'req.body.slug', ar: 'req.body.slug' },
          { en: 'res.headers.slug', ar: 'res.headers.slug' },
        ],
        correctIndex: 0,
        explanation: { en: 'Named route segments prefixed with `:` populate `req.params`.', ar: 'المقاطع المسبوقة بنقطتين `:` تُحفظ داخل `req.params`.' },
      },
    ],
  },

  {
    id: 'backend-02-03',
    languageId: 'backend',
    chapterId: 'backend-ch-02',
    order: 3,
    durationMinutes: 14,
    tags: ['app.use()', 'next()', '400 validation'],
    tagSpecs: [
      {
        tag: 'Express Middleware & next()',
        syntax: `app.use((req, res, next) => {\n  console.log(req.method, req.path);\n  next();\n});`,
        attributes: { en: 'next() passes control to the next middleware or route handler', ar: 'next() تنقل التحكم للخطوة أو المسار التالي' },
        description: {
          en: 'Runs logging, JSON parsing, rate limiting, and validation cleanly before route logic.',
          ar: 'ينفذ التسجيل وفحص JSON والتحقق من المدخلات قبل الوصول للمسارات.',
        },
      },
    ],
    title: { en: 'Express Middleware & Input Validation', ar: 'وسائط Express والـ Middleware والتحقق من المدخلات' },
    summary: {
      en: 'Intercept requests cleanly with app.use() + next() and reject invalid payloads using HTTP 400 checks.',
      ar: 'اعتراض الطلبات عبر app.use() و next() ورفض المدخلات غير الصالحة برمز الحالة 400.',
    },
    sections: [
      {
        heading: { en: 'Always Call next() or Reply', ar: 'إما استدعاء next() أو الرد على الطلب' },
        body: {
          en: 'A middleware either sends a response (like 400 Bad Request on invalid input) or calls `next()` so the request continues to the matching route.',
          ar: 'كل Middleware إما أن يرسل استجابة خطأ مباشرة مثل 400، أو يستدعي `next()` ليمر الطلب للمسار.',
        },
        code: `app.use((req, res, next) => {\n  console.log('LOG:', req.method, req.path);\n  next();\n});\napp.post('/api/comments', (req, res) => {\n  if (!req.body?.text) return res.status(400).json({ error: 'text required' });\n  res.status(201).json({ ok: true });\n});`,
        codeLanguage: 'typescript',
      },
    ],
    challenge: {
      en: 'Register an app.use() logging middleware calling next(), and guard a POST route with a 400 check.',
      ar: 'سجّل وسيط app.use() يستدعي next() وأضف تحقق 400 في مسار POST.',
    },
    starterCode: {
      html: ``,
      css: ``,
      js: `app.use((req, res, next) => {\n  console.log('Middleware:', req.method, req.path);\n  next();\n});\napp.post('/api/items', (req, res) => {\n  if (!req.body?.name) return res.status(400).json({ error: 'Name required' });\n  res.status(201).json({ created: req.body.name });\n});`,
    },
    exercises: [
      {
        id: 'backend-02-03-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Logging Middleware + 400 Validation', ar: 'المهمة 01 · وسيط التسجيل والتحقق 400' },
        prompt: {
          en: 'Add `app.use((req, res, next) => { ... next(); })` and check input inside a POST handler returning `res.status(400)` when invalid.',
          ar: 'أضف `app.use((req, res, next) => ...)` يستدعي `next()` وتحقق من المدخلات لإرجاع `400` عند النقص.',
        },
        language: 'typescript',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `// Add app.use middleware with next() and validate POST /api/submit\n`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Registers app.use middleware calling next()', 'يسجل app.use مع استدعاء next()'), ok: /app\.use\s*\(/.test(js) && /next\s*\(\s*\)/.test(js) },
            { label: msg('Returns 400 status on invalid body', 'يعيد حالة 400 عند نقص المدخلات'), ok: /400/.test(js) && /app\.post/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'backend-02-03-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Form + Middleware Guard (HTML + Express)', ar: 'المهمة 02 · نموذج محمي بوسيط التحقق (HTML + Express)' },
        prompt: {
          en: 'Wire a button posting `{ title }` in HTML, and enforce `app.use` middleware + 400 validation in server.ts.',
          ar: 'اربط زراً يرسل بيانات من HTML وتحقق منها على الخادم عبر Middleware وحالة 400.',
        },
        language: 'typescript',
        defaultTab: 'js',
        starter: {
          html: `<button onclick="fetch('/api/submit',{method:'POST',body:JSON.stringify({title:'Valid'})}).then(r=>r.json()).then(d=>document.getElementById('out').textContent=JSON.stringify(d))">Submit</button><pre id="out"></pre>`,
          css: ``,
          js: `// Add app.use() logging middleware + POST /api/submit with 400 guard\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML has interactive trigger + #out', 'يحتوي HTML على زر وعنصر #out'), ok: Boolean(doc.querySelector('button') && doc.querySelector('#out')) },
            { label: msg('Server wires app.use + next() + 400 guard', 'يربط الخادم app.use و next() وحراسة 400'), ok: /app\.use/.test(js) && /next\s*\(/.test(js) && /400/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'backend-02-03-q1',
        question: { en: 'What happens if an Express middleware neither sends a response nor calls `next()`?', ar: 'ماذا يحدث إذا لم يرسل الـ Middleware استجابة ولم يستدعِ `next()`؟' },
        options: [
          { en: 'The request hangs indefinitely and times out', ar: 'يتوقف الطلب معلقاً بلا استجابة حتى ينفد الوقت' },
          { en: 'Express skips straight to SQL', ar: 'ينتقل لـ SQL تلقائياً' },
          { en: 'It sends 200 OK automatically', ar: 'يرسل 200 تلقائياً' },
        ],
        correctIndex: 0,
        explanation: { en: 'Every middleware must either terminate the response or call next() to continue.', ar: 'يجب على كل وسيط إما الرد أو تمرير التنفيذ بـ next().' },
      },
    ],
  },

  {
    id: 'backend-02-04',
    languageId: 'backend',
    chapterId: 'backend-ch-02',
    order: 4,
    durationMinutes: 15,
    tags: ['401 Unauthorized', '403 Forbidden', 'auth guard'],
    tagSpecs: [
      {
        tag: 'Authentication & Authorization Guard',
        syntax: `function requireAuth(req, res, next) {\n  if (!req.headers?.authorization) return res.status(401).json({ error: 'Unauthorized' });\n  next();\n}`,
        attributes: { en: '401 = missing/invalid identity; 403 = authenticated but lacks permission', ar: '401 تعني غير مسجل الدخول؛ و 403 تعني لا يملك الصلاحية' },
        description: {
          en: 'Enforces security checks strictly on the server before protected data leaves the database.',
          ar: 'يفرض التحقق الأمني على الخادم قبل الوصول لأي بيانات محمية.',
        },
      },
    ],
    title: { en: 'Server-Side Auth Guards (401 & 403)', ar: 'حماية الصلاحيات على الخادم (401 و 403)' },
    summary: {
      en: 'Protect private endpoints on the server using reusable auth middleware checking credentials cleanly.',
      ar: 'احمِ المسارات الخاصة على الخادم عبر Middleware يتحقق من التوكن قبل السماح بالوصول.',
    },
    sections: [
      {
        heading: { en: 'Never Trust Client Flags Alone', ar: 'لا تثق أبداً بشيكات الواجهة وحدها' },
        body: {
          en: 'Even if your React UI hides a button, attackers can send direct curl/fetch requests. Always guard sensitive endpoints server-side with 401/403 checks.',
          ar: 'إخفاء الزر في الواجهة لا يحمي البيانات؛ يجب أن يتحقق الخادم دائماً من الهوية والصلاحية قبل تنفيذ العملية.',
        },
        code: `function requireAuth(req, res, next) {\n  const token = req.headers?.authorization;\n  if (!token) return res.status(401).json({ error: 'Sign in required' });\n  next();\n}\napp.get('/api/private', requireAuth, (req, res) => res.json({ secret: 'granted' }));`,
        codeLanguage: 'typescript',
      },
    ],
    challenge: {
      en: 'Create an auth guard checking req.headers.authorization and returning 401 when missing.',
      ar: 'أنشئ دالة حماية تتحقق من req.headers.authorization وتعيد 401 عند الغياب.',
    },
    starterCode: {
      html: ``,
      css: ``,
      js: `function requireAuth(req, res, next) {\n  if (!req.headers?.authorization) return res.status(401).json({ error: 'Unauthorized' });\n  next();\n}\napp.get('/api/profile', requireAuth, (req, res) => {\n  res.json({ role: 'member', access: 'granted' });\n});`,
    },
    exercises: [
      {
        id: 'backend-02-04-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Pure 401 Auth Guard', ar: 'المهمة 01 · حارس التحقق 401' },
        prompt: {
          en: 'Write an auth middleware checking `req.headers?.authorization`, returning `res.status(401)` if missing, and attach it to a route.',
          ar: 'اكتب دالة تحقق تفحص `req.headers?.authorization` وتعيد `401` عند النقص ثم اربطها بمسار محمي.',
        },
        language: 'typescript',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `// Implement requireAuth middleware (401) and mount on GET /api/admin\n`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Checks req.headers.authorization', 'يفحص req.headers.authorization'), ok: /authorization/i.test(js) },
            { label: msg('Returns 401 status and protects route', 'يعيد 401 ويحمي المسار'), ok: /401/.test(js) && /app\.get/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'backend-02-04-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Client Bearer Call + Guarded Route (HTML + Auth)', ar: 'المهمة 02 · إرسال التوكن من الواجهة والتحقق في الخادم' },
        prompt: {
          en: 'Send a `fetch("/api/secret", { headers: { Authorization: "Bearer demo" } })` from HTML and protect `/api/secret` with 401 guard in server.ts.',
          ar: 'أرسل ترويسة `Authorization` من الواجهة وتحقق منها في مسار `/api/secret` على الخادم.',
        },
        language: 'typescript',
        defaultTab: 'js',
        starter: {
          html: `<button onclick="fetch('/api/secret',{headers:{authorization:'Bearer ok'}}).then(r=>r.json()).then(d=>document.getElementById('out').textContent=JSON.stringify(d))">Access Protected</button><pre id="out"></pre>`,
          css: ``,
          js: `// Guard /api/secret with 401 check\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML sends request and renders to #out', 'يرسل HTML الطلب ويعرض في #out'), ok: Boolean(doc.querySelector('button') && doc.querySelector('#out')) },
            { label: msg('Server guards /api/secret with 401 authorization check', 'يحمي الخادم /api/secret بفحص 401'), ok: /authorization/i.test(js) && /401/.test(js) && /\/api\/secret/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'backend-02-04-q1',
        question: { en: 'What is the semantic difference between HTTP `401` and `403`?', ar: 'ما الفرق بين رمزي الحالة `401` و `403`؟' },
        options: [
          { en: '401 means unauthenticated (not signed in); 403 means authenticated but forbidden role/access', ar: '401 يعني غير مسجل الهوية؛ و 403 يعني مسجل لكنه لا يملك الصلاحية' },
          { en: 'Both mean page missing', ar: 'كلاهما يعني الصفحة غير موجودة' },
          { en: '403 means success', ar: '403 يعني نجاح' },
        ],
        correctIndex: 0,
        explanation: { en: '401 prompts login; 403 denies access for an insufficient user role.', ar: '401 يطلب المصادقة، أما 403 فيرفض صلاحية الحساب الحالي.' },
      },
    ],
  },

  // ================= CHAPTER 03 =================
  {
    id: 'backend-03-01',
    languageId: 'backend',
    chapterId: 'backend-ch-03',
    order: 1,
    durationMinutes: 14,
    tags: ['CREATE TABLE', 'PRIMARY KEY', 'INTEGER / TEXT'],
    tagSpecs: [
      {
        tag: 'CREATE TABLE Schema',
        syntax: `CREATE TABLE projects (\n  id INTEGER PRIMARY KEY,\n  title TEXT NOT NULL,\n  active BOOLEAN\n);`,
        attributes: { en: 'Defines explicit column names, data types, and PRIMARY KEY uniqueness', ar: 'يحدد أسماء الأعمدة وأنواعها والمفتاح الأساسي الفريد PRIMARY KEY' },
        description: {
          en: 'Establishes relational structure and integrity constraints before storing rows.',
          ar: 'يؤسس بنية الجدول وقواعد سلامة البيانات قبل تخزين الصفوف.',
        },
      },
    ],
    title: { en: 'Relational Tables & CREATE TABLE', ar: 'الجداول العلائقية وتصميم CREATE TABLE' },
    summary: {
      en: 'Define typed SQL schemas using CREATE TABLE with PRIMARY KEY and NOT NULL constraints.',
      ar: 'صمّم جداول SQL بأنواع بيانات صريحة باستخدام CREATE TABLE و PRIMARY KEY.',
    },
    sections: [
      {
        heading: { en: 'Structured Relational Schemas', ar: 'بنية الجدول الصارمة' },
        body: {
          en: 'Unlike loose JSON blobs, SQL tables enforce strict columns (`id`, `title`, `created_at`) and primary keys so every row stays uniquely addressable.',
          ar: 'تفرض جداول SQL أعمدة وأنواعاً محددة ومفتاحاً أساسياً يضمن تمييز كل سجل بدقة.',
        },
        code: `CREATE TABLE tasks (\n  id INTEGER PRIMARY KEY,\n  title TEXT NOT NULL,\n  done BOOLEAN\n);`,
        codeLanguage: 'sql',
      },
    ],
    challenge: {
      en: 'Create a SQL table with id INTEGER PRIMARY KEY and typed columns, then inspect it.',
      ar: 'أنشئ جدول SQL يحتوي على id INTEGER PRIMARY KEY وأعمدة بأنواعها.',
    },
    starterCode: {
      html: ``,
      css: ``,
      js: `CREATE TABLE notes (\n  id INTEGER PRIMARY KEY,\n  title TEXT NOT NULL,\n  priority INTEGER\n);\nSELECT * FROM users;`,
    },
    exercises: [
      {
        id: 'backend-03-01-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Pure SQL CREATE TABLE', ar: 'المهمة 01 · إنشاء جدول SQL فقط' },
        prompt: {
          en: 'Write `CREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT, lessons INTEGER);` in the SQL editor.',
          ar: 'اكتب تعليمة `CREATE TABLE courses` تحتوي على `id INTEGER PRIMARY KEY` وأعمدة أخرى.',
        },
        language: 'sql',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `-- Define CREATE TABLE courses below\n`,
        },
        validate: (code, lang) => {
          const sql = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Contains CREATE TABLE statement', 'يحتوي على تعليمة CREATE TABLE'), ok: /CREATE\s+TABLE\s+[a-zA-Z_]\w*/i.test(sql) },
            { label: msg('Declares id INTEGER PRIMARY KEY and columns', 'يحدد PRIMARY KEY وأعمدة الجدول'), ok: /PRIMARY\s+KEY/i.test(sql) && /(TEXT|VARCHAR|INTEGER|INT)/i.test(sql) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'backend-03-01-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Documented Schema Header + Table DDL (HTML + SQL)', ar: 'المهمة 02 · توثيق واجهة الجدول مع SQL' },
        prompt: {
          en: 'Include a descriptive HTML schema banner (`<section class="schema"><h2>...</h2></section>`) paired with a live `CREATE TABLE` + `SELECT` statement.',
          ar: 'أضف ترويسة توثيق في HTML مع تعليمة `CREATE TABLE` في SQL.',
        },
        language: 'sql',
        defaultTab: 'js',
        starter: {
          html: `<section class="schema"><h2>Relational Table Designer</h2></section>`,
          css: `.schema { border: 1px solid #111; padding: 8px 12px; }`,
          js: `-- Write CREATE TABLE projects (id INTEGER PRIMARY KEY, name TEXT) and SELECT * FROM projects;\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const sql = stripSqlComments(code.js);
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML documents the schema with heading', 'يوثّق HTML المخطط بعنوان واضح'), ok: Boolean(doc.querySelector('h1, h2, h3')) },
            { label: msg('SQL executes CREATE TABLE with PRIMARY KEY', 'ينفّذ SQL تعليمة CREATE TABLE مع PRIMARY KEY'), ok: /CREATE\s+TABLE/i.test(sql) && /PRIMARY\s+KEY/i.test(sql) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'backend-03-01-q1',
        question: { en: 'What does `PRIMARY KEY` guarantee for a column in SQL?', ar: 'ماذا تضمن خاصية `PRIMARY KEY` في SQL؟' },
        options: [
          { en: 'Every row has a unique non-null identifier', ar: 'تمتلك كل صفوف الجدول معرفاً فريداً غير فارغ' },
          { en: 'Automatic alphabetical sorting', ar: 'ترتيباً أبجدياً تلقائياً' },
          { en: 'Deletes duplicate tables', ar: 'حذف الجداول المكررة' },
        ],
        correctIndex: 0,
        explanation: { en: 'Primary keys uniquely identify every record for reliable joins and updates.', ar: 'يميز المفتاح الأساسي كل صف بدقة لربط الجداول والتعديل الآمن.' },
      },
    ],
  },

  {
    id: 'backend-03-02',
    languageId: 'backend',
    chapterId: 'backend-ch-03',
    order: 2,
    durationMinutes: 14,
    tags: ['INSERT INTO', 'VALUES', 'SELECT'],
    tagSpecs: [
      {
        tag: 'INSERT INTO & SELECT',
        syntax: `INSERT INTO users (id, name, role, active) VALUES (4, 'Noor', 'student', true);\nSELECT id, name, role FROM users;`,
        attributes: { en: 'Matches explicit column list 1-to-1 with VALUES', ar: 'يطابق قائمة الأعمدة صراحةً مع القيم في VALUES' },
        description: {
          en: 'Persists new records and queries tabular results cleanly.',
          ar: 'يحفظ صفوفاً جديدة ويستعلم عنها كجداول منظمة.',
        },
      },
    ],
    title: { en: 'INSERT INTO & SELECT Queries', ar: 'إدراج السجلات INSERT والاستعلام SELECT' },
    summary: {
      en: 'Insert new rows with explicit column lists and project specific fields via SELECT.',
      ar: 'أضف صفوفاً جديدة عبر INSERT INTO واختر الأعمدة المطلوبة عبر SELECT.',
    },
    sections: [
      {
        heading: { en: 'Inserting & Querying Live Data', ar: 'الإدراج والاسترجاع' },
        body: {
          en: 'Always specify column names in `INSERT INTO table (col1, col2) VALUES (...)` and avoid relying on hidden column positions.',
          ar: 'اذكر أسماء الأعمدة صراحةً في `INSERT INTO` لضمان عدم اختلاط القيم عند تطور الجدول.',
        },
        code: `INSERT INTO users (id, name, role, active) VALUES (5, 'Tariq', 'student', true);\nSELECT id, name, role FROM users;`,
        codeLanguage: 'sql',
      },
    ],
    challenge: {
      en: 'Insert a new row into `courses` (or `users`) and query it back with SELECT.',
      ar: 'أدرج صفاً جديداً عبر INSERT INTO ثم استعلم عنه عبر SELECT.',
    },
    starterCode: {
      html: ``,
      css: ``,
      js: `INSERT INTO courses (id, title, lessons) VALUES (4, 'SQL Mastery', 12);\nSELECT id, title, lessons FROM courses;`,
    },
    exercises: [
      {
        id: 'backend-03-02-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Insert Row & Select Columns', ar: 'المهمة 01 · إدراج سجل والاستعلام عنه' },
        prompt: {
          en: 'Run an `INSERT INTO courses (id, title, lessons) VALUES (...)` statement followed by `SELECT id, title FROM courses;`.',
          ar: 'نفّذ `INSERT INTO courses ... VALUES (...)` ثم `SELECT id, title FROM courses;`.',
        },
        language: 'sql',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `-- Pre-seeded tables: users, courses, enrollments\n`,
        },
        validate: (code, lang) => {
          const sql = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Includes INSERT INTO ... VALUES (...)', 'يحتوي على INSERT INTO و VALUES'), ok: /INSERT\s+INTO\s+\w+[\s\S]*VALUES\s*\(/i.test(sql) },
            { label: msg('Queries rows with SELECT ... FROM', 'يستعلم عن الصفوف عبر SELECT ... FROM'), ok: /SELECT\s+[\s\S]+\s+FROM\s+\w+/i.test(sql) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'backend-03-02-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Catalog Report Header + SQL Seed & Read (HTML + SQL)', ar: 'المهمة 02 · تقرير البيانات (HTML + SQL)' },
        prompt: {
          en: 'Add an HTML header banner (`<header><h1>Course Seed Report</h1></header>`) and write `CREATE TABLE` + `INSERT INTO` + `SELECT` in SQL.',
          ar: 'أضف ترويسة `<header>` في HTML مع `CREATE TABLE` و `INSERT INTO` و `SELECT` في SQL.',
        },
        language: 'sql',
        defaultTab: 'js',
        starter: {
          html: `<header><h1>Seed Report</h1></header>`,
          css: `header { border-bottom: 1px solid #111; padding-bottom: 6px; }`,
          js: `-- Create/insert into a table and SELECT rows\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const sql = stripSqlComments(code.js);
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML has <header> banner', 'يحتوي HTML على <header>'), ok: Boolean(doc.querySelector('header')) },
            { label: msg('SQL inserts data and selects results', 'يدرج SQL صفوفاً ويستعلم عنها'), ok: /INSERT\s+INTO/i.test(sql) && /SELECT\s+/i.test(sql) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'backend-03-02-q1',
        question: { en: 'Why list explicit columns in `SELECT id, name FROM users` instead of always writing `SELECT *`?', ar: 'لماذا نفضّل تحديد الأعمدة `SELECT id, name` على `SELECT *`؟' },
        options: [
          { en: 'Reduces payload size and avoids accidentally exposing sensitive columns like password_hash', ar: 'يقلل حجم البيانات المنقولة ويمنع إرجاع أعمدة حساسة ككلمة المرور' },
          { en: 'SELECT * is invalid SQL', ar: 'SELECT * غير صالحة' },
          { en: 'Makes rows unsorted', ar: 'تمنع الترتيب' },
        ],
        correctIndex: 0,
        explanation: { en: 'Explicit projections transfer only required fields and protect sensitive columns.', ar: 'تحديد الأعمدة يحمي البيانات الحساسة ويحسن الأداء.' },
      },
    ],
  },

  {
    id: 'backend-03-03',
    languageId: 'backend',
    chapterId: 'backend-ch-03',
    order: 3,
    durationMinutes: 14,
    tags: ['WHERE', 'ORDER BY', 'LIMIT'],
    tagSpecs: [
      {
        tag: 'WHERE + ORDER BY + LIMIT',
        syntax: `SELECT id, title, lessons\nFROM courses\nWHERE lessons >= 16\nORDER BY lessons DESC\nLIMIT 2;`,
        attributes: { en: 'WHERE filters rows; ORDER BY sorts DESC/ASC; LIMIT caps returned count', ar: 'WHERE تصفي الصفوف؛ ORDER BY ترتب تصاعدياً/تنازلياً؛ و LIMIT تحدد العدد الأقصى' },
        description: {
          en: 'Powers paginated APIs, leaderboards, and filtered search endpoints efficiently.',
          ar: 'يشغّل البحث والتصفح المقسم Pages وقوائم الصدارة بكفاءة عالية.',
        },
      },
    ],
    title: { en: 'Filtering & Sorting: WHERE, ORDER BY & LIMIT', ar: 'التصفية والترتيب: WHERE و ORDER BY و LIMIT' },
    summary: {
      en: 'Filter matching SQL rows with WHERE, sort outputs with ORDER BY DESC/ASC, and paginate via LIMIT.',
      ar: 'صفِّ السجلات بـ WHERE، ورتّب النتائج عبر ORDER BY، وحدّد عددها عبر LIMIT.',
    },
    sections: [
      {
        heading: { en: 'Clause Order in SQL', ar: 'الترتيب القياسي لعبارات SQL' },
        body: {
          en: 'Remember SQL syntax sequence: `SELECT` columns → `FROM` table → `WHERE` filter → `ORDER BY` sort → `LIMIT` count.',
          ar: 'اتبع الترتيب الدقيق: `SELECT` ثم `FROM` ثم `WHERE` ثم `ORDER BY` وأخيراً `LIMIT`.',
        },
        code: `SELECT id, name, role\nFROM users\nWHERE active = true\nORDER BY id DESC\nLIMIT 2;`,
        codeLanguage: 'sql',
      },
    ],
    challenge: {
      en: 'Query rows with WHERE filtering, ORDER BY sorting, and LIMIT capping.',
      ar: 'اكتب استعلام SELECT يتضمن WHERE و ORDER BY و LIMIT.',
    },
    starterCode: {
      html: ``,
      css: ``,
      js: `SELECT id, name, role\nFROM users\nWHERE active = true\nORDER BY name ASC\nLIMIT 2;`,
    },
    exercises: [
      {
        id: 'backend-03-03-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Filtered & Sorted Query', ar: 'المهمة 01 · استعلام مصفى ومرتب' },
        prompt: {
          en: 'Select from `courses` using `WHERE` (e.g. `lessons >= 16`), `ORDER BY` (`DESC` or `ASC`), and `LIMIT`.',
          ar: 'استعلم من جدول `courses` مستخدماً `WHERE` و `ORDER BY` و `LIMIT`.',
        },
        language: 'sql',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `-- Pre-seeded table: courses (id, title, lessons)\n`,
        },
        validate: (code, lang) => {
          const sql = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Uses SELECT ... FROM ... WHERE', 'يستخدم SELECT و FROM و WHERE'), ok: /SELECT[\s\S]+FROM[\s\S]+WHERE/i.test(sql) },
            { label: msg('Sorts with ORDER BY and caps with LIMIT', 'يرتب بـ ORDER BY ويحدد العدد بـ LIMIT'), ok: /ORDER\s+BY/i.test(sql) && /LIMIT\s+\d+/i.test(sql) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'backend-03-03-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Leaderboard Summary UI + SQL Top Query', ar: 'المهمة 02 · واجهة لوحة الصدارة + استعلام Top' },
        prompt: {
          en: 'Provide an HTML section explaining top active courses and run a `SELECT ... WHERE ... ORDER BY ... LIMIT` query in SQL.',
          ar: 'أضف عنوان لوحة الصدارة في HTML واكتب استعلام `SELECT ... WHERE ... ORDER BY ... LIMIT` في SQL.',
        },
        language: 'sql',
        defaultTab: 'js',
        starter: {
          html: `<div class="board"><h3>Top Active Records</h3></div>`,
          css: `.board { border: 1px solid #111; padding: 8px 12px; }`,
          js: `-- Select active users sorted by id DESC LIMIT 2\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const sql = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML has .board heading', 'يحتوي HTML على .board'), ok: Boolean(doc.querySelector('.board')) },
            { label: msg('SQL uses WHERE, ORDER BY, and LIMIT', 'يستخدم SQL عبارات WHERE و ORDER BY و LIMIT'), ok: /WHERE/i.test(sql) && /ORDER\s+BY/i.test(sql) && /LIMIT/i.test(sql) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'backend-03-03-q1',
        question: { en: 'Which clause filters individual table rows before sorting?', ar: 'أي عبارة تصفي صفوف الجدول قبل ترتيبها؟' },
        options: [
          { en: 'WHERE', ar: 'WHERE' },
          { en: 'LIMIT', ar: 'LIMIT' },
          { en: 'ORDER BY', ar: 'ORDER BY' },
        ],
        correctIndex: 0,
        explanation: { en: 'WHERE filters matching records first, then ORDER BY sorts and LIMIT slices.', ar: 'تقوم WHERE بتصفية الصفوف أولاً ثم ORDER BY بالترتيب و LIMIT بالاقتطاع.' },
      },
    ],
  },

  // ================= CHAPTER 04 =================
  {
    id: 'backend-04-01',
    languageId: 'backend',
    chapterId: 'backend-ch-04',
    order: 1,
    durationMinutes: 14,
    tags: ['UPDATE ... SET', 'DELETE FROM', 'WHERE guard'],
    tagSpecs: [
      {
        tag: 'Guarded UPDATE & DELETE',
        syntax: `UPDATE users SET active = false WHERE id = 2;\nDELETE FROM enrollments WHERE id = 4;\nSELECT * FROM users;`,
        attributes: { en: 'Always pair UPDATE/DELETE with a specific WHERE condition', ar: 'اربط دائماً UPDATE و DELETE بشرط WHERE دقيق' },
        description: {
          en: 'Modifies or removes exact target rows without accidentally wiping the entire table.',
          ar: 'يعدل أو يحذف الصفوف المقصودة بدقة دون مسح الجدول بأكمله بالخطأ.',
        },
      },
    ],
    title: { en: 'Safe UPDATE & DELETE Operations', ar: 'تحديث السجلات وحذفها بأمان' },
    summary: {
      en: 'Modify existing records with UPDATE ... SET and remove stale rows via DELETE FROM with strict WHERE guards.',
      ar: 'حدّث الصفوف عبر UPDATE ... SET واحذفها عبر DELETE FROM مع شرط WHERE دائماً.',
    },
    sections: [
      {
        heading: { en: 'Never Omit WHERE', ar: 'تحذير مهم: لا تنسَ WHERE' },
        body: {
          en: 'Running `DELETE FROM users;` without a WHERE clause erases every row in the table! Always test your WHERE condition with SELECT first.',
          ar: 'تشغيل `DELETE` أو `UPDATE` بدون `WHERE` يعدّل أو يمسح الجدول بالكامل؛ لذا اقرنها بشرط واضح دائماً.',
        },
        code: `UPDATE users SET role = 'mentor' WHERE id = 1;\nDELETE FROM users WHERE id = 3;\nSELECT id, name, role FROM users;`,
        codeLanguage: 'sql',
      },
    ],
    challenge: {
      en: 'Write a guarded UPDATE ... SET ... WHERE statement and verify changes with SELECT.',
      ar: 'اكتب تعليمة UPDATE مع WHERE ثم تحقق من النتيجة باستعلام SELECT.',
    },
    starterCode: {
      html: ``,
      css: ``,
      js: `UPDATE users SET role = 'mentor' WHERE id = 1;\nSELECT id, name, role FROM users;`,
    },
    exercises: [
      {
        id: 'backend-04-01-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Guarded UPDATE & SELECT Verify', ar: 'المهمة 01 · تعديل محمي بالشرط والتحقق' },
        prompt: {
          en: 'Run `UPDATE users SET active = true WHERE id = 3;` (or update a column) and then `SELECT * FROM users;` to inspect.',
          ar: 'نفّذ `UPDATE ... SET ... WHERE ...` متبوعاً بـ `SELECT` للتحقق من الصف المحدث.',
        },
        language: 'sql',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `-- Pre-seeded table: users (id, name, role, active)\n`,
        },
        validate: (code, lang) => {
          const sql = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Uses UPDATE/DELETE with a strict WHERE clause', 'يستخدم UPDATE أو DELETE مع شرط WHERE'), ok: /(UPDATE\s+\w+\s+SET|DELETE\s+FROM\s+\w+)[\s\S]+WHERE/i.test(sql) },
            { label: msg('Verifies state using SELECT', 'يتحقق من النتيجة باستعلام SELECT'), ok: /SELECT\s+/i.test(sql) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'backend-04-01-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Audit Log View + SQL Mutation', ar: 'المهمة 02 · سجل التدقيق (HTML + SQL UPDATE/DELETE)' },
        prompt: {
          en: 'Create a semantic HTML notice for record maintenance and execute both a guarded `UPDATE` and a `SELECT` verification query.',
          ar: 'أضف بطاقة سجل الصيانة في HTML ونفّذ تعليمة `UPDATE ... WHERE` مع `SELECT` في SQL.',
        },
        language: 'sql',
        defaultTab: 'js',
        starter: {
          html: `<aside class="audit"><strong>Audit Trail:</strong> Row maintenance verified.</aside>`,
          css: `.audit { border: 1px solid #111; padding: 8px 12px; }`,
          js: `-- Guarded UPDATE + SELECT check\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const sql = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML has .audit block', 'يحتوي HTML على .audit'), ok: Boolean(doc.querySelector('.audit')) },
            { label: msg('SQL runs guarded UPDATE/DELETE + SELECT', 'ينفذ SQL التعديل المحمي بـ WHERE مع SELECT'), ok: /(UPDATE|DELETE)[\s\S]+WHERE/i.test(sql) && /SELECT/i.test(sql) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'backend-04-01-q1',
        question: { en: 'What happens if you execute `UPDATE users SET active = false;` with no WHERE clause?', ar: 'ماذا يحدث عند تنفيذ `UPDATE users SET active = false;` دون عبارة WHERE؟' },
        options: [
          { en: 'Every single row in the users table gets updated to false', ar: 'تتغير قيمة active في جميع صفوف الجدول بالكامل إلى false' },
          { en: 'Only row 1 updates', ar: 'يُحدّث الصف الأول فقط' },
          { en: 'Nothing happens', ar: 'لا يتغير شيء' },
        ],
        correctIndex: 0,
        explanation: { en: 'Without WHERE, UPDATE and DELETE apply to all rows in the table.', ar: 'بدون شرط WHERE، يُطبَّق التحديث والحذف على كل صفوف الجدول.' },
      },
    ],
  },

  {
    id: 'backend-04-02',
    languageId: 'backend',
    chapterId: 'backend-ch-04',
    order: 2,
    durationMinutes: 15,
    tags: ['INNER JOIN', 'GROUP BY', 'COUNT()'],
    tagSpecs: [
      {
        tag: 'JOIN & GROUP BY Aggregates',
        syntax: `SELECT users.name, COUNT(enrollments.id) AS total\nFROM users\nJOIN enrollments ON users.id = enrollments.user_id\nGROUP BY users.name;`,
        attributes: { en: 'JOIN links foreign keys; GROUP BY summarizes metrics via COUNT/SUM/AVG', ar: 'يربط JOIN المفاتيح الخارجية؛ ويجمع GROUP BY الإحصائيات عبر COUNT/SUM' },
        description: {
          en: 'Combines normalized relational tables into rich summary analytics queries.',
          ar: 'يدمج الجداول العلائقية المترابطة لاستخراج تقارير إحصائية دقيقة.',
        },
      },
    ],
    title: { en: 'Relational JOINs & GROUP BY Aggregates', ar: 'ربط الجداول JOIN ودوال التجميع GROUP BY' },
    summary: {
      en: 'Connect related tables across foreign keys with JOIN and compute group totals using COUNT() and GROUP BY.',
      ar: 'اربط الجداول المتصلة بالمفاتيح الخارجية عبر JOIN واحسب المجاميع بـ COUNT و GROUP BY.',
    },
    sections: [
      {
        heading: { en: 'Normalized Tables Work Together', ar: 'تكامل الجداول العلائقية' },
        body: {
          en: 'Instead of duplicating user names inside enrollments, store `user_id` as a foreign key and join `users` with `enrollments` dynamically at query time.',
          ar: 'بدلاً من تكرار اسم المستخدم داخل جدول التسجيلات، نخزّن `user_id` ونربطه عند الاستعلام بـ JOIN.',
        },
        code: `SELECT users.name, courses.title\nFROM enrollments\nJOIN users ON enrollments.user_id = users.id\nJOIN courses ON enrollments.course_id = courses.id;`,
        codeLanguage: 'sql',
      },
    ],
    challenge: {
      en: 'Join `enrollments` with `users` (or `courses`) using ON, or summarize counts with GROUP BY.',
      ar: 'اربط جدول `enrollments` بـ `users` باستخدام JOIN ... ON أو احسب الإحصاء بـ GROUP BY.',
    },
    starterCode: {
      html: ``,
      css: ``,
      js: `SELECT users.name, enrollments.progress\nFROM enrollments\nJOIN users ON enrollments.user_id = users.id;`,
    },
    exercises: [
      {
        id: 'backend-04-02-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Relational JOIN Query', ar: 'المهمة 01 · استعلام JOIN علائقي' },
        prompt: {
          en: 'Write a `SELECT ... FROM enrollments JOIN users ON enrollments.user_id = users.id` query (optionally with `GROUP BY` / `COUNT()`).',
          ar: 'اكتب استعلام `SELECT` يربط `enrollments` مع `users` باستخدام `JOIN ... ON`.',
        },
        language: 'sql',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `-- Pre-seeded: users(id,name), courses(id,title), enrollments(id,user_id,course_id,progress)\n`,
        },
        validate: (code, lang) => {
          const sql = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Uses JOIN ... ON relational condition', 'يستخدم JOIN مع شرط ON'), ok: /JOIN\s+\w+\s+ON\s+/i.test(sql) },
            { label: msg('Selects joined fields cleanly', 'يستخرج الحقول عبر SELECT'), ok: /SELECT\s+[\s\S]+FROM/i.test(sql) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'backend-04-02-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Analytics Dashboard Header + SQL Aggregate', ar: 'المهمة 02 · ملخص التحليلات (HTML + JOIN/GROUP BY)' },
        prompt: {
          en: 'Pair an HTML analytics caption card with a `SELECT ... COUNT(...) ... GROUP BY` or `JOIN` query in SQL.',
          ar: 'أضف بطاقة ملخص تحليلات في HTML واستعلام `JOIN` أو `GROUP BY` مع `COUNT` في SQL.',
        },
        language: 'sql',
        defaultTab: 'js',
        starter: {
          html: `<div class="analytics"><h3>Enrollment Analytics</h3></div>`,
          css: `.analytics { border: 1px solid #111; padding: 8px 12px; }`,
          js: `-- Group enrollments by user_id with COUNT(*) or JOIN users\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const sql = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML has .analytics panel', 'يحتوي HTML على .analytics'), ok: Boolean(doc.querySelector('.analytics')) },
            { label: msg('SQL uses JOIN or GROUP BY + aggregate', 'يستخدم SQL عبارة JOIN أو GROUP BY'), ok: /(JOIN|GROUP\s+BY)/i.test(sql) && /SELECT/i.test(sql) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'backend-04-02-q1',
        question: { en: 'Which SQL keyword pairs rows across two tables based on matching IDs?', ar: 'أي كلمة في SQL تربط الصفوف بين جدولين عبر المعرفات؟' },
        options: [
          { en: 'JOIN ... ON', ar: 'JOIN ... ON' },
          { en: 'LIMIT', ar: 'LIMIT' },
          { en: 'INSERT', ar: 'INSERT' },
        ],
        correctIndex: 0,
        explanation: { en: 'JOIN ... ON combines rows from two tables wherever foreign and primary keys match.', ar: 'يربط JOIN ... ON بين صفوف الجدولين عند تطابق المفاتيح.' },
      },
    ],
  },

  {
    id: 'backend-04-03',
    languageId: 'backend',
    chapterId: 'backend-ch-04',
    order: 3,
    durationMinutes: 15,
    tags: ['$1 parameter', 'SQL injection', 'db.query'],
    tagSpecs: [
      {
        tag: 'Parameterized SQL ($1, [values])',
        syntax: `const result = await db.query(\n  'SELECT id, name FROM users WHERE id = $1',\n  [userId]\n);`,
        attributes: { en: 'Separates SQL structure from untrusted user values cleanly', ar: 'يفصل بنية استعلام SQL عن مدخلات المستخدم تماماً' },
        description: {
          en: 'Completely eliminates SQL injection vulnerabilities on backend routes.',
          ar: 'يقضي نهائياً على ثغرات حقن SQL في نقاط النهاية.',
        },
      },
    ],
    title: { en: 'Parameterized Queries ($1) & SQL Safety', ar: 'الاستعلامات المحمية بالمعاملات ($1) ومنع الحقن' },
    summary: {
      en: 'Replace dangerous string interpolation in SQL with safe $1 parameterized queries inside backend handlers.',
      ar: 'استبدل دمج النصوص الخطر في SQL بالمعاملات الآمنة `$1` لمنع ثغرات حقن SQL.',
    },
    sections: [
      {
        heading: { en: 'Why String Interpolation Fails', ar: 'خطر دمج النصوص في SQL' },
        body: {
          en: 'Never write `SELECT * FROM users WHERE name = "${input}"` — malicious input can alter your SQL syntax. Always pass `$1` placeholders plus a parameters array `[input]`.',
          ar: 'لا تدمج مدخلات المستخدم مباشرة في نص SQL؛ استخدم دائماً علامة المعامل `$1` ومرّر القيمة في المصفوفة `[input]`.',
        },
        code: `app.get('/api/users/:id', async (req, res) => {\n  const result = await db.query('SELECT id, name, role FROM users WHERE id = $1', [Number(req.params.id)]);\n  res.json(result.rows);\n});`,
        codeLanguage: 'typescript',
      },
    ],
    challenge: {
      en: 'Query the SQL engine via `db.query("... WHERE id = $1", [id])` inside an Express route.',
      ar: 'نفّذ استعلام `db.query` باستخدام المعامل الآمن `$1` ومصفوفة القيم داخل مسار Express.',
    },
    starterCode: {
      html: ``,
      css: ``,
      js: `app.get('/api/user/:id', async (req, res) => {\n  const data = await db.query('SELECT id, name, role FROM users WHERE id = $1', [Number(req.params.id)]);\n  res.json(data.rows[0] || null);\n});`,
    },
    exercises: [
      {
        id: 'backend-04-03-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Parameterized $1 Query Route', ar: 'المهمة 01 · مسار استعلام بمعامل $1' },
        prompt: {
          en: 'Inside `app.get("/api/users/:id", async (req, res) => ...)`, query `await db.query("SELECT id, name FROM users WHERE id = $1", [Number(req.params.id)])`.',
          ar: 'استخدم `db.query` مع `$1` ومصفوفة القيم `[Number(req.params.id)]` داخل مسار Express.',
        },
        language: 'typescript',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `// Implement safe $1 parameterized db.query in GET /api/users/:id\n`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Calls db.query with $1 placeholder', 'يستدعي db.query مع معامل $1'), ok: /db\.query\s*\([\s\S]*\$1/.test(js) },
            { label: msg('Passes bound parameter array [...]', 'يمرر مصفوفة القيم المعاملية [...]'), ok: /\$1[\s\S]*,\s*\[/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'backend-04-03-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Safe Frontend Lookup + $1 Backend Query', ar: 'المهمة 02 · بحث آمن من الواجهة حتى SQL $1' },
        prompt: {
          en: 'Wire a button calling `/api/users/2` in HTML, and satisfy it with a `$1` parameterized `db.query` route in server.ts.',
          ar: 'استعلم عن `/api/users/2` من HTML واستجب له في الخادم باستعلام `db.query` محمي بـ `$1`.',
        },
        language: 'typescript',
        defaultTab: 'js',
        starter: {
          html: `<button onclick="fetch('/api/users/2').then(r=>r.json()).then(d=>document.getElementById('out').textContent=JSON.stringify(d))">Safe Lookup</button><pre id="out"></pre>`,
          css: ``,
          js: `// Implement GET /api/users/:id using db.query(..., [Number(req.params.id)])\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML includes fetch button + #out', 'يحتوي HTML على زر الجلب و #out'), ok: Boolean(doc.querySelector('button') && doc.querySelector('#out')) },
            { label: msg('Server uses $1 parameterized db.query', 'يستخدم الخادم استعلام db.query مع $1'), ok: /db\.query/.test(js) && /\$1/.test(js) && /\[/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'backend-04-03-q1',
        question: { en: 'Why use `db.query("... WHERE email = $1", [email])` instead of template string interpolation?', ar: 'لماذا نستخدم `$1` ومصفوفة القيم بدلاً من دمج المتغير نصياً داخل استعلام SQL؟' },
        options: [
          { en: 'Prevents SQL injection by treating parameters strictly as data values, not SQL code', ar: 'يمنع حقن SQL لأن قاعدة البيانات تعامل المعامل كقيمة بيانات بحتة لا كأمر برمجي' },
          { en: 'Converts numbers to HTML', ar: 'يحول الأرقام إلى HTML' },
          { en: 'Bypasses database permissions', ar: 'يتخطى صلاحيات القاعدة' },
        ],
        correctIndex: 0,
        explanation: { en: 'Parameterized binding makes user strings incapable of altering query structure.', ar: 'المعاملات المحمية تجعل مدخلات المستخدم غير قادرة على تغيير بنية أمر SQL.' },
      },
    ],
  },

  // ================= CHAPTER 05 =================
  {
    id: 'backend-05-01',
    languageId: 'backend',
    chapterId: 'backend-ch-05',
    order: 1,
    durationMinutes: 16,
    tags: ['async route', 'db.query', 'try / catch'],
    tagSpecs: [
      {
        tag: 'Async Express Route + SQL Store',
        syntax: `app.get('/api/courses', async (req, res) => {\n  try {\n    const data = await db.query('SELECT id, title, lessons FROM courses');\n    res.status(200).json(data.rows);\n  } catch (err) {\n    res.status(500).json({ error: 'Database error' });\n  }\n});`,
        attributes: { en: 'Combines async/await, db.query, and 500 error recovery', ar: 'يجمع async/await مع db.query ومعالجة الأخطاء 500' },
        description: {
          en: 'Powers real production REST APIs backed by persistent SQL tables.',
          ar: 'يمثل النمط الأساسي لنقاط النهاية المرتبطة بقاعدة بيانات حقيقية.',
        },
      },
    ],
    title: { en: 'Connecting Express Routes to SQL Queries', ar: 'ربط مسارات Express باستعلامات SQL' },
    summary: {
      en: 'Wire async Express handlers directly to db.query() calls wrapped inside clean try/catch blocks.',
      ar: 'اربط دوال Express غير المتزامنة باستعلامات db.query داخل try/catch لحماية الخادم.',
    },
    sections: [
      {
        heading: { en: 'Database-Backed API Endpoints', ar: 'نقاط نهاية متصلة بقاعدة البيانات' },
        body: {
          en: 'Inside async route handlers, await `db.query(...)` and return `result.rows`, while catching unexpected DB failures with HTTP `500`.',
          ar: 'انتظر `db.query` بـ `await` وأعد `result.rows` للعميل مع التقاط أخطاء القاعدة برمز `500`.',
        },
        code: `app.get('/api/courses', async (req, res) => {\n  try {\n    const result = await db.query('SELECT id, title FROM courses ORDER BY id ASC');\n    res.json({ courses: result.rows });\n  } catch (err) {\n    res.status(500).json({ error: 'DB unavailable' });\n  }\n});`,
        codeLanguage: 'typescript',
      },
    ],
    challenge: {
      en: 'Build an async GET handler calling `await db.query(...)` with try/catch returning JSON rows.',
      ar: 'ابنِ مسار GET غير متزامن يستدعي `await db.query` داخل try/catch ويعيد الصفوف كـ JSON.',
    },
    starterCode: {
      html: ``,
      css: ``,
      js: `app.get('/api/courses', async (req, res) => {\n  try {\n    const result = await db.query('SELECT id, title, lessons FROM courses');\n    res.status(200).json(result.rows);\n  } catch (e) {\n    res.status(500).json({ error: 'Query failed' });\n  }\n});`,
    },
    exercises: [
      {
        id: 'backend-05-01-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Async DB Route with try/catch', ar: 'المهمة 01 · مسار async متصل بالقاعدة' },
        prompt: {
          en: 'Write an `async (req, res)` GET route calling `await db.query("SELECT ...")` inside `try { ... } catch { res.status(500)... }`.',
          ar: 'اكتب مسار GET `async` يستعلم عبر `await db.query` داخل `try / catch`.',
        },
        language: 'typescript',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `// Implement GET /api/courses using async + db.query + try/catch\n`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Uses async route handler and await db.query', 'يستخدم async و await db.query'), ok: /\basync\b/.test(js) && /await\s+db\.query/.test(js) },
            { label: msg('Includes try/catch with 500 status fallback', 'يحتوي على try/catch وحالة 500 عند الخطأ'), ok: /\btry\b/.test(js) && /\bcatch\b/.test(js) && /500/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'backend-05-01-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · End-to-End Frontend + Express + SQL', ar: 'المهمة 02 · دمج الواجهة مع Express و SQL' },
        prompt: {
          en: 'Render fetched courses into `#list` from HTML via `fetch("/api/courses")`, backed by `await db.query("SELECT ... FROM courses")` in server.ts.',
          ar: 'اجلب الكورسات في HTML عبر `fetch("/api/courses")` وأنشئ المسار في `server.ts` مستعلماً من جدول `courses`.',
        },
        language: 'typescript',
        defaultTab: 'js',
        starter: {
          html: `<button onclick="fetch('/api/courses').then(r=>r.json()).then(d=>document.getElementById('list').textContent=JSON.stringify(d,null,2))">Load DB Courses</button><pre id="list"></pre>`,
          css: ``,
          js: `// Handle GET /api/courses with await db.query\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML fetches /api/courses into #list', 'يستعلم HTML من /api/courses ويعرض في #list'), ok: Boolean(doc.querySelector('button') && doc.querySelector('#list')) },
            { label: msg('Server runs async db.query for /api/courses', 'ينفذ الخادم استعلام db.query لمسار /api/courses'), ok: /\/api\/courses/.test(js) && /db\.query/.test(js) && /\basync\b/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'backend-05-01-q1',
        question: { en: 'Why wrap `await db.query(...)` inside `try/catch` in an Express route?', ar: 'لماذا نضع `await db.query(...)` داخل `try/catch` في مسار Express؟' },
        options: [
          { en: 'Returns a clean HTTP 500 JSON error instead of crashing the request handler unhandled', ar: 'يعيد رسالة خطأ 500 منظمة للعميل دون تعليق الخادم' },
          { en: 'Skips SQL execution', ar: 'يتخطى تنفيذ SQL' },
          { en: 'Disables HTTPS', ar: 'يعطّل HTTPS' },
        ],
        correctIndex: 0,
        explanation: { en: 'Uncaught async rejections hang responses; try/catch guarantees a proper error response.', ar: 'بدون try/catch قد يفشل الطلب بصمت أو يعلق المتصفح.' },
      },
    ],
  },

  {
    id: 'backend-05-02',
    languageId: 'backend',
    chapterId: 'backend-ch-05',
    order: 2,
    durationMinutes: 16,
    tags: ['fetch(/api)', 'CORS', 'full-stack'],
    tagSpecs: [
      {
        tag: 'Frontend Fetch <-> Express API Contract',
        syntax: `// Client: fetch('/api/enroll', { method: 'POST', body: JSON.stringify({ courseId: 1 }) })\n// Server: app.post('/api/enroll', (req, res) => res.status(201).json({ enrolled: true }))`,
        attributes: { en: 'Relative /api/* paths avoid CORS headaches when frontend and backend share origin', ar: 'المسارات النسبية /api/* تتفادى تعقيدات CORS عندما يعمل الطرفان على نفس المنفذ' },
        description: {
          en: 'Connects React/JS UI actions seamlessly with validated backend persistence.',
          ar: 'يربط تفاعلات المستخدم في الواجهة الأمامية مباشرة بمسارات الخادم.',
        },
      },
    ],
    title: { en: 'Full-Stack Client Fetch & CORS Integration', ar: 'تكامل الواجهة مع الخادم وإعداد CORS' },
    summary: {
      en: 'Bridge frontend fetch() requests with matching Express JSON endpoints and understand same-origin vs CORS.',
      ar: 'اربط طلبات fetch في المتصفح بمسارات Express مع فهم سياسة Same-Origin و CORS.',
    },
    sections: [
      {
        heading: { en: 'Same-Origin /api Proxy vs CORS', ar: 'Same-Origin مقابل CORS' },
        body: {
          en: 'Serving your SPA and Express routes from the same origin lets you call relative paths (`/api/items`). When hosting them separately, the server must send explicit `Access-Control-Allow-Origin` headers.',
          ar: 'عند تقديم الواجهة والخادم من نفس الأصل نستدعي `/api/items` مباشرة، أما عند اختلاف النطاق فيجب ضبط ترويسات CORS على الخادم.',
        },
        code: `app.use((req, res, next) => {\n  res.setHeader('Access-Control-Allow-Origin', '*');\n  next();\n});\napp.post('/api/enroll', (req, res) => res.status(201).json({ ok: true, item: req.body }));`,
        codeLanguage: 'typescript',
      },
    ],
    challenge: {
      en: 'Set CORS headers cleanly in Express middleware and connect a frontend POST request to an Express endpoint.',
      ar: 'اضبط ترويسة CORS في وسيط Express واربط طلب POST من الواجهة بالخادم.',
    },
    starterCode: {
      html: `<button id="enrollBtn" onclick="fetch('/api/enroll',{method:'POST',body:JSON.stringify({track:'FullStack'})}).then(r=>r.json()).then(d=>document.getElementById('status').textContent=JSON.stringify(d))">Enroll</button><p id="status">Not enrolled</p>`,
      css: `button { padding: 8px 14px; background: #111; color: #fff; border: 0; }`,
      js: `app.use((req, res, next) => {\n  res.setHeader('Access-Control-Allow-Origin', '*');\n  next();\n});\napp.post('/api/enroll', (req, res) => {\n  res.status(201).json({ ok: true, payload: req.body });\n});`,
    },
    exercises: [
      {
        id: 'backend-05-02-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · CORS Header Middleware + POST Route', ar: 'المهمة 01 · ترويسة CORS ومسار POST' },
        prompt: {
          en: 'Add `res.setHeader("Access-Control-Allow-Origin", ...)` in `app.use()` and register `app.post("/api/enroll", ...)` returning 201 JSON.',
          ar: 'أضف ترويسة `Access-Control-Allow-Origin` داخل `app.use` ثم عرّف مسار `app.post("/api/enroll", ...)`.',
        },
        language: 'typescript',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `// Configure Access-Control-Allow-Origin + POST /api/enroll\n`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Sets Access-Control-Allow-Origin header', 'يضبط ترويسة Access-Control-Allow-Origin'), ok: /Access-Control-Allow-Origin/i.test(js) && /next\s*\(\s*\)/.test(js) },
            { label: msg('Handles POST /api/enroll with 201 JSON', 'يعالج POST /api/enroll بحالة 201'), ok: /app\.post\s*\(\s*['"]\/api\/enroll['"]/.test(js) && /201/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'backend-05-02-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Interactive Full-Stack Form (HTML + CSS + Express)', ar: 'المهمة 02 · نموذج متكامل (HTML + CSS + Express)' },
        prompt: {
          en: 'Build a styled HTML `<form>` or button sending `fetch("/api/enroll", { method: "POST" })` and implement matching CORS + POST route on the server.',
          ar: 'أنشئ واجهة HTML ترسل `POST /api/enroll` عبر `fetch` واستقبل الطلب على الخادم مع ترويسة CORS.',
        },
        language: 'typescript',
        defaultTab: 'js',
        starter: {
          html: `<div class="panel"><button onclick="fetch('/api/enroll',{method:'POST',body:JSON.stringify({name:'Ali'})}).then(r=>r.json()).then(d=>document.getElementById('out').textContent=JSON.stringify(d))">Submit Enrollment</button><pre id="out"></pre></div>`,
          css: `.panel { border: 1px solid #111; padding: 12px; }`,
          js: `// Configure CORS middleware + POST /api/enroll\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML includes interactive trigger + #out', 'يحتوي HTML على زر التفعيل و #out'), ok: Boolean(doc.querySelector('button') && doc.querySelector('#out')) },
            { label: msg('Server sends CORS header and handles POST /api/enroll', 'يرسل الخادم ترويسة CORS ويعالج /api/enroll'), ok: /Access-Control-Allow-Origin/i.test(js) && /\/api\/enroll/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'backend-05-02-q1',
        question: { en: 'Why do browsers block cross-origin API fetches unless the server returns `Access-Control-Allow-Origin`?', ar: 'لماذا يمنع المتصفح طلبات fetch لنطاق مختلف ما لم يُرجع الخادم ترويسة CORS؟' },
        options: [
          { en: 'Same-Origin Policy protects users by preventing unauthorized third-party sites from reading private responses', ar: 'سياسة Same-Origin تحمي المستخدمين من قراءة مواقع غريبة لبياناتهم دون إذن الخادم' },
          { en: 'Browsers cannot parse JSON over HTTPS', ar: 'المتصفح لا يدعم JSON' },
          { en: 'SQL rejects cross-origin strings', ar: 'SQL يرفضها' },
        ],
        correctIndex: 0,
        explanation: { en: 'CORS opt-in headers tell the browser which external frontend origins may read the API response.', ar: 'تحدد ترويسات CORS أي نطاقات واجهة مسموح لها بقراءة استجابة الخادم.' },
      },
    ],
  },

  {
    id: 'backend-05-03',
    languageId: 'backend',
    chapterId: 'backend-ch-05',
    order: 3,
    durationMinutes: 15,
    tags: ['/api/health', 'production', 'deploy'],
    tagSpecs: [
      {
        tag: 'Production Health & Graceful Startup',
        syntax: `app.get('/api/health', async (req, res) => {\n  await db.query('SELECT 1');\n  res.status(200).json({ ok: true, env: 'production' });\n});\napp.listen(Number(process.env.PORT || 3000));`,
        attributes: { en: 'Health checks verify both HTTP server and DB connectivity for cloud load balancers', ar: 'تفحص نقطة الصحة جاهزية الخادم وقاعدة البيانات لمنصات الاستضافة' },
        description: {
          en: 'Final production checklist: PORT env, /api/health probe, clean build scripts, and zero leaked secrets.',
          ar: 'قائمة الإنتاج النهائية: منفذ متغير البيئة، فحص الصحة، بناء نظيف، وعدم تسريب أسرار.',
        },
      },
    ],
    title: { en: 'Production Deployment, Health Probes & Checklist', ar: 'النشر الإنتاجي وفحوصات الجاهزية النهائية' },
    summary: {
      en: 'Ship resilient full-stack apps with `/api/health` readiness checks, dynamic PORT binding, and verified DB probes.',
      ar: 'انشر تطبيقك بثقة باستخدام نقطة فحص `/api/health` والربط الديناميكي للمنفذ وفحص قاعدة البيانات.',
    },
    sections: [
      {
        heading: { en: 'Launch Readiness Checklist', ar: 'قائمة جاهزية الإطلاق' },
        body: {
          en: 'Cloud platforms route live traffic only after `/api/health` responds `200 OK` on `process.env.PORT`. Pair that probe with `.env.example` (never real `.env` secrets) and `npm run build` verification.',
          ar: 'لا توجّه منصات النشر الزوار قبل استجابة `/api/health` برمز 200 على `process.env.PORT` مع التأكد من وجود `.env.example` بدلاً من الأسرار الحقيقية.',
        },
        code: `const PORT = Number(process.env.PORT || 3000);\napp.get('/api/health', async (req, res) => {\n  const check = await db.query('SELECT COUNT(*) FROM users');\n  res.status(200).json({ ok: true, users: check.rows[0] });\n});\napp.listen(PORT, () => console.log('Live on', PORT));`,
        codeLanguage: 'typescript',
      },
    ],
    challenge: {
      en: 'Implement a production `/api/health` probe verifying database status and binding to `process.env.PORT`.',
      ar: 'أنشئ مسار `/api/health` الإنتاجي الذي يفحص قاعدة البيانات ويعمل على `process.env.PORT`.',
    },
    starterCode: {
      html: `<button onclick="fetch('/api/health').then(r=>r.json()).then(d=>document.getElementById('probe').textContent=JSON.stringify(d))">Run Health Probe</button><pre id="probe"></pre>`,
      css: `button { padding: 8px 14px; background: #111; color: #fff; border: 0; }`,
      js: `const port = Number(process.env.PORT || 3000);\napp.get('/api/health', async (req, res) => {\n  await db.query('SELECT 1');\n  res.status(200).json({ ok: true, port });\n});\napp.listen(port);`,
    },
    exercises: [
      {
        id: 'backend-05-03-ex-1',
        kind: 'isolated',
        title: { en: 'Task 01 · Readiness Probe + Dynamic PORT', ar: 'المهمة 01 · نقطة الفحص ومنفذ الإنتاج' },
        prompt: {
          en: 'Read `process.env.PORT || 3000`, implement `GET /api/health` verifying `await db.query(...)` with 200 JSON, and call `app.listen()`.',
          ar: 'اقرأ `process.env.PORT || 3000` وأنشئ مسار `GET /api/health` يفحص `db.query` ثم استدعِ `app.listen()`.',
        },
        language: 'typescript',
        defaultTab: 'js',
        starter: {
          html: ``,
          css: ``,
          js: `// Bind process.env.PORT and create async /api/health endpoint\n`,
        },
        validate: (code, lang) => {
          const js = code.js || '';
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('Uses process.env.PORT and app.listen()', 'يستخدم process.env.PORT مع app.listen()'), ok: /process\.env\.PORT/.test(js) && /app\.listen/.test(js) },
            { label: msg('Implements /api/health probing db.query', 'ينفذ /api/health لفحص db.query'), ok: /\/api\/health/.test(js) && /db\.query/.test(js) && /200/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
      {
        id: 'backend-05-03-ex-2',
        kind: 'integrated',
        title: { en: 'Task 02 · Full-Stack Live Monitor (HTML + API + SQL)', ar: 'المهمة 02 · مراقب النشر المتكامل (HTML + API + SQL)' },
        prompt: {
          en: 'Keep the health probe HTML UI calling `/api/health`, and fulfill it on the server with `db.query`, `process.env.PORT`, and 200 JSON response.',
          ar: 'اربط زر الفحص في HTML بمسار `/api/health` الذي يفحص `db.query` ويعيد حالة 200 مع `process.env.PORT`.',
        },
        language: 'typescript',
        defaultTab: 'js',
        starter: {
          html: `<div class="monitor"><button onclick="fetch('/api/health').then(r=>r.json()).then(d=>document.getElementById('out').textContent=JSON.stringify(d))">Verify Production</button><pre id="out">Idle</pre></div>`,
          css: `.monitor { border: 1px solid #111; padding: 12px; }`,
          js: `// Implement /api/health checking db.query and listening on process.env.PORT\n`,
        },
        validate: (code, lang) => {
          const doc = parseHtml(code.html);
          const js = stripJsComments(code.js);
          const msg = (en: string, ar: string) => (lang === 'ar' ? ar : en);
          const checks = [
            { label: msg('HTML has .monitor button and #out display', 'يحتوي HTML على زر وعنصر #out'), ok: Boolean(doc.querySelector('.monitor button') && doc.querySelector('#out')) },
            { label: msg('Server exposes /api/health with db.query + process.env.PORT', 'يعرف الخادم /api/health مع db.query و process.env.PORT'), ok: /\/api\/health/.test(js) && /db\.query/.test(js) && /process\.env\.PORT/.test(js) },
          ];
          return { passed: checks.every((c) => c.ok), checks };
        },
      },
    ],
    quiz: [
      {
        id: 'backend-05-03-q1',
        question: { en: 'Why does a production `/api/health` endpoint run a lightweight query like `SELECT 1`?', ar: 'لماذا ينفذ مسار `/api/health` استعلاماً خفيفاً مثل `SELECT 1`؟' },
        options: [
          { en: 'Confirms both the Node/Express server and its database connection are live before routing user traffic', ar: 'يتأكد من جاهزية الخادم واتصاله بقاعدة البيانات معاً قبل استقبال الزوار' },
          { en: 'Deletes unused rows', ar: 'يحذف الصفوف غير المستخدمة' },
          { en: 'Resets CSS variables', ar: 'يعيد ضبط متغيرات CSS' },
        ],
        correctIndex: 0,
        explanation: { en: 'Deep health probes catch database outages immediately before serving broken pages.', ar: 'يكتشف فحص الصحة العميق أعطال قاعدة البيانات قبل توجيه المستخدمين.' },
      },
    ],
  },
];
