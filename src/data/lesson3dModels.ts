import type { ClusterEmblemKind, GatewayIconKind } from '../utils/systemDesign3D';
import { Lesson, LocalizedText } from './types';

export type SystemDesignTopology =
  | 'api-cache-cluster'
  | 'sql-primary-replica'
  | 'browser-dom-tree'
  | 'cdn-media-edge'
  | 'form-validation-circuit'
  | 'css-box-grid-layout'
  | 'js-event-loop'
  | 'react-virtual-dom';

export type Lesson3DFocusId = 'overview' | 'partA' | 'partB' | 'partC';

export interface Lesson3DPartSpec {
  id: 'partA' | 'partB' | 'partC';
  label: LocalizedText;
  detail: LocalizedText;
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
}

export interface Lesson3DSpec {
  topology: SystemDesignTopology;
  systemDesignPattern: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  supportsFlow: boolean;
  gatewayTag: string;
  gatewayIcon: GatewayIconKind;
  clusterEmblem: ClusterEmblemKind;
  accentHex: string;
  accentNumber: number;
  lockColor: number;
  zoneATitle: string;
  zoneBTitle: string;
  middleHeading: string;
  clusterHeading: string;
  clusterAZa: string;
  clusterAZb: string;
  clusterBottomTag: string;
  bladeLabels: [string, string, string, string];
  centerpieceMode?: 'box' | 'grid' | 'queue';
  boxLabels?: [string, string, string, string];
  gridCells?: [string, string, string, string];
  queueBars?: [string, string, string];
  browserTitle: string;
  browserLines: string[];
  overviewCamera: {
    pos: [number, number, number];
    target: [number, number, number];
  };
  parts: [Lesson3DPartSpec, Lesson3DPartSpec, Lesson3DPartSpec];
}

// Isometric system-design camera framing aligned across all 8 topologies
const ISO_OVERVIEW_CAM = {
  pos: [4.55, 3.85, 4.75] as [number, number, number],
  target: [0.0, 0.22, -0.02] as [number, number, number],
};
const PART_A_CAM = {
  pos: [-0.45, 2.25, 3.05] as [number, number, number],
  target: [-1.55, 0.25, 0.55] as [number, number, number],
};
const PART_B_CAM = {
  pos: [1.35, 2.45, 2.65] as [number, number, number],
  target: [-0.05, 0.25, 0.05] as [number, number, number],
};
const PART_C_CAM = {
  pos: [3.2, 2.45, 2.35] as [number, number, number],
  target: [1.45, 0.3, -0.4] as [number, number, number],
};

function shortToken(raw: string | undefined, fallback: string): string {
  if (!raw) return fallback;
  const cleaned = raw
    .replace(/<!?\/?/g, '')
    .replace(/>/g, '')
    .replace(/[()]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return fallback;
  const firstWord = cleaned.split(',')[0]?.trim() || cleaned;
  return firstWord.slice(0, 7).toUpperCase();
}

function getBrowserLinesFromLesson(lesson: Lesson, fallback: string[]): string[] {
  const specs = lesson.tagSpecs?.slice(0, 3).map((s) => s.syntax.split('\n')[0].trim()) ?? [];
  if (specs.length >= 2) {
    return specs.slice(0, 4);
  }
  const tags = lesson.tags?.slice(0, 4) ?? [];
  if (tags.length >= 2) {
    return tags;
  }
  return fallback;
}

export function getLesson3DSpec(lesson: Lesson): Lesson3DSpec {
  const tags = lesson.tags ?? [];
  const t0 = shortToken(tags[0], 'IN');
  const t1 = shortToken(tags[1], 'CORE');
  const t2 = shortToken(tags[2], 'OUT');
  const t3 = shortToken(tags[3], 'SYNC');
  const primaryTag = tags[0] ?? lesson.title.en;
  const secondaryTag = tags[1] ?? '';

  // =====================================================================
  // 0. REVIEW CHECKPOINTS: Cross-Lesson Integration Architecture
  // =====================================================================
  if (lesson.isReview && lesson.reviewedLessonTitles) {
    const [titleA, titleB] = lesson.reviewedLessonTitles;
    const isSqlReview =
      lesson.languageId === 'backend' &&
      (titleA.en.includes('SQL') ||
        titleA.en.includes('TABLE') ||
        titleA.en.includes('SELECT') ||
        titleB.en.includes('JOIN'));
    const isApiReview = lesson.languageId === 'backend' && !isSqlReview;

    return {
      topology: isApiReview ? 'api-cache-cluster' : isSqlReview ? 'sql-primary-replica' : 'react-virtual-dom',
      systemDesignPattern: {
        en: 'System Integration · Cross-Module Bridge',
        ar: 'تكامل الأنظمة · جسر الربط بين الدروس',
      },
      title: {
        en: `3D System Review: ${titleA.en} → ${titleB.en}`,
        ar: `معمارية المراجعة 3D: ${titleA.ar} ← ${titleB.ar}`,
      },
      subtitle: {
        en: 'Trace how output contracts from the first lesson feed validated compute pipelines and sync into the second.',
        ar: 'تتبّع كيف تتدفق مخرجات الدرس الأول عبر بوابة التحقق ومنطقة المعالجة لتتزامن مع الدرس الثاني.',
      },
      supportsFlow: true,
      gatewayTag: isApiReview ? 'ELB' : isSqlReview ? 'SQL' : 'BRIDGE',
      gatewayIcon: isApiReview ? 'elb' : isSqlReview ? 'sql' : lesson.languageId === 'css' ? 'css' : 'react',
      clusterEmblem: isApiReview ? 'cache' : isSqlReview ? 'sql' : 'state',
      accentHex: isApiReview ? '#EA580C' : isSqlReview ? '#0284C7' : '#4F46E5',
      accentNumber: isApiReview ? 0xea580c : isSqlReview ? 0x0284c7 : 0x4f46e5,
      lockColor: 0x22c55e,
      zoneATitle: 'MOD A',
      zoneBTitle: 'BRIDGE',
      middleHeading: 'Pipeline Bridge',
      clusterHeading: isApiReview ? 'Cache Cluster' : isSqlReview ? 'SQL Cluster' : 'Synced Output',
      clusterAZa: 'AZ a',
      clusterAZb: 'AZ b',
      clusterBottomTag: 'Synced',
      bladeLabels: [t0, t1, t2, t3],
      centerpieceMode: 'queue',
      queueBars: [shortToken(titleA.en, 'STEP 1'), 'CONTRACT', shortToken(titleB.en, 'STEP 2')],
      browserTitle: 'Review Output',
      browserLines: getBrowserLinesFromLesson(lesson, [titleA.en.slice(0, 24), '-> Bridge Check', titleB.en.slice(0, 24)]),
      overviewCamera: ISO_OVERVIEW_CAM,
      parts: [
        {
          id: 'partA',
          label: { en: `Input: ${titleA.en}`, ar: `المدخل: ${titleA.ar}` },
          detail: {
            en: `Ingress guard validates the foundational syntax and constraints learned in "${titleA.en}".`,
            ar: `تتحقق بوابة الإدخال من صحة الأساسيات التي تعلمتها في "${titleA.ar}".`,
          },
          cameraPos: PART_A_CAM.pos,
          cameraTarget: PART_A_CAM.target,
        },
        {
          id: 'partB',
          label: { en: 'Integration Bus', ar: 'ناقل التكامل' },
          detail: {
            en: 'Paired compute blades and pipeline queue map Lesson 1 contracts cleanly into Lesson 2 execution.',
            ar: 'تربط وحدات المعالجة وطابور التنفيذ مخرجات الدرس الأول بالدرس الثاني بسلاسة.',
          },
          cameraPos: PART_B_CAM.pos,
          cameraTarget: PART_B_CAM.target,
        },
        {
          id: 'partC',
          label: { en: `Target: ${titleB.en}`, ar: `الهدف: ${titleB.ar}` },
          detail: {
            en: `Replicates state and commits the combined architecture for "${titleB.en}".`,
            ar: `يعالج ويخزّن الحالة المدمجة والناتج النهائي للدرس "${titleB.ar}".`,
          },
          cameraPos: PART_C_CAM.pos,
          cameraTarget: PART_C_CAM.target,
        },
      ],
    };
  }

  // =====================================================================
  // 1. BACKEND & SQL TRACK
  // =====================================================================
  if (lesson.languageId === 'backend') {
    const isSql =
      lesson.chapterId === 'backend-ch-03' ||
      lesson.chapterId === 'backend-ch-04' ||
      lesson.id === 'backend-05-01';

    if (isSql) {
      const isJoin = lesson.id === 'backend-04-02';
      const isSafeParam = lesson.id === 'backend-04-03';
      const isDdl = lesson.id === 'backend-03-01';
      return {
        topology: 'sql-primary-replica',
        systemDesignPattern: {
          en: isSafeParam
            ? 'SQL Security · Parameterized Bindings & Primary-Replica Storage'
            : isJoin
              ? 'Relational System Design · Foreign-Key Join & Read Replica'
              : 'Database Architecture · Query Planner, Index Matrix & Primary/Replica',
          ar: isSafeParam
            ? 'أمان SQL · الاستعلامات المعاملية ($1) وتخزين Primary-Replica'
            : isJoin
              ? 'تصميم العلاقات · ربط الجداول JOIN ونسخ القراءة'
              : 'معمارية قواعد البيانات · مخطط الاستعلام، مصفوفة الفهارس والنسخ المتماثل',
        },
        title: {
          en: `3D SQL System Design — ${primaryTag}`,
          ar: `تصميم نظام SQL ثلاثي الأبعاد — ${primaryTag}`,
        },
        subtitle: {
          en: 'Inspect how parameterized requests enter the SQL planner, join/filter tables, and replicate across Primary & Read Replicas.',
          ar: 'استكشف كيف تدخل الاستعلامات المحمية مخطط SQL وتُعالَج الجداول وتتزامن بين القاعدة الأساسية ونسخة القراءة.',
        },
        supportsFlow: true,
        gatewayTag: 'SQL',
        gatewayIcon: 'sql',
        clusterEmblem: 'sql',
        accentHex: '#0284C7',
        accentNumber: 0x0284c7,
        lockColor: isSafeParam ? 0x10b981 : 0x3b82f6,
        zoneATitle: 'PLANNER',
        zoneBTitle: 'RELATIONAL GRID',
        middleHeading: isJoin ? 'JOIN Engine' : isDdl ? 'Schema Engine' : 'SQL Planner',
        clusterHeading: 'Primary & Replica',
        clusterAZa: 'Primary',
        clusterAZb: 'Result',
        clusterBottomTag: 'Replica',
        bladeLabels: isSafeParam
          ? ['$1 BIND', 'PREPARE', 'ESCAPE', 'EXEC']
          : [t0, t1, t2 || 'INDEX', t3 || 'ROW'],
        centerpieceMode: 'grid',
        gridCells: isJoin
          ? ['users.id', 'orders', 'JOIN', 'COUNT()']
          : isDdl
            ? ['PK id', 'INT', 'TEXT', 'NOT NULL']
            : ['SELECT', 'FROM', 'WHERE', 'LIMIT'],
        browserTitle: 'pg-result.json',
        browserLines: getBrowserLinesFromLesson(lesson, ['SELECT * FROM items', 'WHERE active = true', '$1 => bound safely']),
        overviewCamera: ISO_OVERVIEW_CAM,
        parts: [
          {
            id: 'partA',
            label: { en: isSafeParam ? '$1 Param Guard' : 'SQL Query Gate', ar: isSafeParam ? 'درع المعاملات $1' : 'بوابة استعلام SQL' },
            detail: {
              en: isSafeParam
                ? 'Separates SQL command structure from untrusted user input using bound $1 placeholders to prevent injection.'
                : 'Authenticates the backend connection pool and parses incoming SQL syntax before touching disk storage.',
              ar: isSafeParam
                ? 'يفصل بنية أمر SQL عن مدخلات المستخدم عبر المعاملات المحمية $1 لمنع حقن SQL.'
                : 'يوثق الاتصال بقاعدة البيانات ويحلل صيغة استعلام SQL قبل الوصول للقرص.',
            },
            cameraPos: PART_A_CAM.pos,
            cameraTarget: PART_A_CAM.target,
          },
          {
            id: 'partB',
            label: { en: isJoin ? 'JOIN & Group Matrix' : 'Index & Filter Grid', ar: isJoin ? 'مصفوفة JOIN والتجميع' : 'مصفوفة الفهرسة والفرز' },
            detail: {
              en: 'Query optimizer scans B-Tree indexes, filters matching rows, or merges foreign keys across relational columns.',
              ar: 'يفحص مُحسِّن الاستعلام الفهارس ويصفي الصفوف أو يدمج العلاقات بين الجداول بدقة.',
            },
            cameraPos: PART_B_CAM.pos,
            cameraTarget: PART_B_CAM.target,
          },
          {
            id: 'partC',
            label: { en: 'Primary DB & Result', ar: 'القاعدة الأساسية والنتيجة' },
            detail: {
              en: 'Writes durable WAL pages on Primary storage, syncs read replicas, and streams typed JSON rows back to Express.',
              ar: 'يحفظ البيانات على القاعدة الأساسية ويزامن نسخ القراءة ثم يُرجع الصفوف إلى الخادم.',
            },
            cameraPos: PART_C_CAM.pos,
            cameraTarget: PART_C_CAM.target,
          },
        ],
      };
    }

    // REST API, Express Routing, Middleware, Auth Guards, CORS, Production Health Probes -> Matches iCraft Diagram!
    const isAuth = lesson.id === 'backend-02-04' || lesson.id === 'backend-01-03';
    const isDeploy = lesson.id === 'backend-05-03' || lesson.id === 'backend-05-02';
    return {
      topology: 'api-cache-cluster',
      systemDesignPattern: {
        en: isAuth
          ? 'Zero-Trust API Edge · Auth Guard (401/403) & Secret Vault'
          : isDeploy
            ? 'Production Cloud Topology · Load Balancer, Health Probes & Multi-AZ Cache'
            : 'Backend System Design · Load Balancer, Stateless API Servers & Cache Cluster',
        ar: isAuth
          ? 'حافة API الآمنة · بوابة الصلاحيات (401/403) وخزنة الأسرار'
          : isDeploy
            ? 'معمارية السحابة الإنتاجية · موزع الأحمال وفحوصات الجاهزية وعناقيد الكاش'
            : 'تصميم أنظمة الخادم · موزع الأحمال، خوادم API، وعنقود التخزين المؤقت',
      },
      title: {
        en: `3D Backend Architecture — ${primaryTag}`,
        ar: `معمارية الخادم ثلاثية الأبعاد — ${primaryTag}`,
      },
      subtitle: {
        en: 'Isometric cloud architecture: Client → Security Padlock → Load Balancer → Zone A/B API Servers → Sync Switch → AZ a/b Cluster.',
        ar: 'معمارية سحابية متكاملة: العميل ← قفل الأمان ← موزع الأحمال ← خوادم API ← مبدل المزامنة ← عناقيد التخزين.',
      },
      supportsFlow: true,
      gatewayTag: isDeploy ? 'ELB' : 'API GW',
      gatewayIcon: 'elb',
      clusterEmblem: 'cache',
      accentHex: '#2563EB',
      accentNumber: 0x2563eb,
      lockColor: isAuth ? 0xf59e0b : 0x22c55e,
      zoneATitle: 'A',
      zoneBTitle: 'B',
      middleHeading: 'API Servers',
      clusterHeading: isDeploy ? 'Prod Cluster' : 'Cache Cluster',
      clusterAZa: 'AZ a',
      clusterAZb: 'AZ b',
      clusterBottomTag: 'Replication Group',
      bladeLabels: isAuth
        ? ['401 CHK', '403 RBAC', '.ENV', 'NEXT()']
        : isDeploy
          ? ['HEALTH', 'CORS', 'GZIP', '200 OK']
          : [t0, t1, t2 || 'EXPRESS', t3 || 'JSON'],
      browserTitle: 'API Response',
      browserLines: getBrowserLinesFromLesson(lesson, ['GET /api/health', '200 OK', 'JSON payload']),
      overviewCamera: ISO_OVERVIEW_CAM,
      parts: [
        {
          id: 'partA',
          label: { en: isAuth ? 'TLS & Auth Lock' : 'Client → ELB Edge', ar: isAuth ? 'قفل التوثيق والصلاحيات' : 'العميل وبوابة ELB' },
          detail: {
            en: isAuth
              ? 'Verifies Bearer tokens and blocks unauthenticated (401) or unauthorized (403) callers before hitting API blades.'
              : 'Terminates HTTPS at the security padlock and distributes incoming HTTP requests across healthy availability zones.',
            ar: isAuth
              ? 'يفحص التوكن ويمنع الطلبات غير المصرح بها (401/403) قبل وصولها لخوادم المنطق.'
              : 'يؤمّن الاتصال عند البوابة ويوزع طلبات HTTP على خوادم المناطق المتاحة.',
          },
          cameraPos: PART_A_CAM.pos,
          cameraTarget: PART_A_CAM.target,
        },
        {
          id: 'partB',
          label: { en: 'Zone A & B API Servers', ar: 'خوادم API (منطقة A و B)' },
          detail: {
            en: 'Stateless Express blades run middleware, route handlers, req.params/req.body parsing, and health checks in parallel.',
            ar: 'تشغّل خوادم Express الموزعة البرمجيات الوسيطة ومعالجة المسارات والمدخلات بالتوازي.',
          },
          cameraPos: PART_B_CAM.pos,
          cameraTarget: PART_B_CAM.target,
        },
        {
          id: 'partC',
          label: { en: 'AZ a & AZ b Replication', ar: 'عنقود المزامنة AZ a و AZ b' },
          detail: {
            en: 'Sync switch mirrors hot cache and state across AZ a and AZ b replication groups for zero-downtime failover.',
            ar: 'يزامن المبدل البيانات بين مجموعتي AZ a و AZ b لضمان الجاهزية وعدم توقف الخدمة.',
          },
          cameraPos: PART_C_CAM.pos,
          cameraTarget: PART_C_CAM.target,
        },
      ],
    };
  }

  // =====================================================================
  // 2. REACT & TYPESCRIPT TRACK
  // =====================================================================
  if (lesson.languageId === 'react') {
    const isHooksOrAsync =
      lesson.chapterId === 'react-ch-03' ||
      lesson.chapterId === 'react-ch-04' ||
      lesson.chapterId === 'react-ch-05';
    return {
      topology: 'react-virtual-dom',
      systemDesignPattern: {
        en: isHooksOrAsync
          ? 'Reactive State Topology · Hooks Queue & Fiber Reconciliation'
          : 'Component Architecture · Typed Props Contract & Virtual DOM Tree',
        ar: isHooksOrAsync
          ? 'معمارية الحالة التفاعلية · طابور الخطافات ومحرك Fiber'
          : 'معمارية المكونات · عقود الأنواع Props وشجرة DOM الافتراضية',
      },
      title: {
        en: `3D React System Design — ${primaryTag}`,
        ar: `تصميم نظام React ثلاثي الأبعاد — ${primaryTag}`,
      },
      subtitle: {
        en: 'Follow unidirectional data flow: Typed Props → Component & Hook Pipeline → Virtual DOM Reconciliation → Browser Paint.',
        ar: 'تتبع تدفق البيانات أحادي الاتجاه: الخصائص المقيدة ← خطافات المكون ← مطابقة Virtual DOM ← واجهة المتصفح.',
      },
      supportsFlow: true,
      gatewayTag: 'JSX',
      gatewayIcon: 'react',
      clusterEmblem: 'state',
      accentHex: '#0EA5E9',
      accentNumber: 0x0ea5e9,
      lockColor: 0x38bdf8,
      zoneATitle: 'PROPS',
      zoneBTitle: 'HOOK QUEUE',
      middleHeading: isHooksOrAsync ? 'Hooks & Fiber' : 'Component Tree',
      clusterHeading: 'VDOM & Browser',
      clusterAZa: 'Fiber',
      clusterAZb: 'Viewport',
      clusterBottomTag: 'Commit',
      bladeLabels: [t0, t1, t2 || 'TSX', t3 || 'KEY'],
      centerpieceMode: 'queue',
      queueBars: isHooksOrAsync
        ? [t0 || 'useState', t1 || 'useEffect', 'RE-RENDER']
        : ['JSX', 'PROPS', 'COMMIT'],
      browserTitle: 'React App',
      browserLines: getBrowserLinesFromLesson(lesson, ['<Component props />', 'const [state, set]', 'Virtual DOM diff']),
      overviewCamera: ISO_OVERVIEW_CAM,
      parts: [
        {
          id: 'partA',
          label: { en: 'TS Interface & JSX Gate', ar: 'بوابة JSX وعقد TypeScript' },
          detail: {
            en: 'Enforces read-only TypeScript prop interfaces at compile time before dispatching data into component blades.',
            ar: 'يفرض قيود أنواع TypeScript للخصائص قبل تمريرها إلى شجرة المكونات.',
          },
          cameraPos: PART_A_CAM.pos,
          cameraTarget: PART_A_CAM.target,
        },
        {
          id: 'partB',
          label: { en: isHooksOrAsync ? 'Hooks & Effect Queue' : 'Component Render Bus', ar: isHooksOrAsync ? 'طابور الخطافات والتأثيرات' : 'منطقة تصيير المكونات' },
          detail: {
            en: 'Coordinates state updates, derived values, useEffect cleanups, or keyed list diffing in predictable order.',
            ar: 'ينسق تحديثات الحالة وتنظيف التأثيرات أو مفاتيح القوائم بترتيب ثابت ومتوقع.',
          },
          cameraPos: PART_B_CAM.pos,
          cameraTarget: PART_B_CAM.target,
        },
        {
          id: 'partC',
          label: { en: 'Fiber Diff & Live DOM', ar: 'محرك Fiber ونافذة المتصفح' },
          detail: {
            en: 'Diffs the Virtual DOM cluster and commits only the minimal changed nodes straight to the live browser screen.',
            ar: 'يقارن الشجرة الافتراضية ويطبّق التعديلات الضرورية فقط على شاشة المتصفح.',
          },
          cameraPos: PART_C_CAM.pos,
          cameraTarget: PART_C_CAM.target,
        },
      ],
    };
  }

  // =====================================================================
  // 3. JAVASCRIPT TRACK
  // =====================================================================
  if (lesson.languageId === 'javascript') {
    const isAsync = lesson.chapterId === 'js-ch-04' || lesson.id === 'js-05-02';
    const isDom = lesson.chapterId === 'js-ch-03';
    const isStorage = lesson.id === 'js-02-04';
    return {
      topology: 'js-event-loop',
      systemDesignPattern: {
        en: isAsync
          ? 'Concurrency Design · Call Stack, Microtask Queue & Non-Blocking I/O'
          : isDom
            ? 'Client Event Architecture · Event Listener, Guard & DOM Mutation'
            : 'Runtime Architecture · Lexical Scope, Transform Pipeline & Memory Store',
        ar: isAsync
          ? 'تصميم التزامن · مكدس الاستدعاءات وطابور المهام غير الحاجز'
          : isDom
            ? 'معمارية الأحداث · المستمع وبوابة الحماية وتحديث DOM'
            : 'معمارية التشغيل · النطاق، تحويل البيانات، ومخزن الذاكرة',
      },
      title: {
        en: `3D JS Runtime Architecture — ${primaryTag}`,
        ar: `معمارية JavaScript ثلاثية الأبعاد — ${primaryTag}`,
      },
      subtitle: {
        en: isAsync
          ? 'Visualize how synchronous frames clear the Call Stack while Promises and fetch() wait cleanly in the Event Loop queue.'
          : 'Trace how events and bindings flow through guard checks, JS compute frames, and live DOM/storage outputs.',
        ar: isAsync
          ? 'شاهد كيف تفرغ المهام المتزامنة في المكدس بينما تنتظر Promises وطلبات fetch في طابور حلقة الأحداث.'
          : 'تتبع مرور الأحداث والبيانات عبر بوابات الحماية ووحدات المعالجة وصولاً للواجهة أو التخزين.',
      },
      supportsFlow: true,
      gatewayTag: 'JS V8',
      gatewayIcon: 'js',
      clusterEmblem: isStorage ? 'cache' : 'dom',
      accentHex: '#CA8A04',
      accentNumber: 0xca8a04,
      lockColor: lesson.id === 'js-05-03' ? 0x10b981 : 0xf59e0b,
      zoneATitle: 'CALL STACK',
      zoneBTitle: isAsync ? 'MICROTASK QUEUE' : 'MEMORY HEAP',
      middleHeading: isAsync ? 'Event Loop' : 'JS Engine',
      clusterHeading: isStorage ? 'JSON & Storage' : 'DOM Output',
      clusterAZa: isStorage ? 'JSON' : 'DOM',
      clusterAZb: 'Browser',
      clusterBottomTag: isStorage ? 'localStorage' : 'Live UI',
      bladeLabels: [t0, t1, t2 || 'STACK', t3 || 'SCOPE'],
      centerpieceMode: 'queue',
      queueBars: isAsync
        ? ['CALL STACK', 'PROMISE', 'AWAIT/OK']
        : isDom
          ? ['EVENT', 'PREVENT', 'MUTATE']
          : [t0 || 'INPUT', t1 || 'TRANSFORM', 'RETURN'],
      browserTitle: isAsync ? 'fetch() Monitor' : 'DOM Runtime',
      browserLines: getBrowserLinesFromLesson(lesson, ['const data = await res.json()', 'if (!res.ok) throw', 'el.textContent = val']),
      overviewCamera: ISO_OVERVIEW_CAM,
      parts: [
        {
          id: 'partA',
          label: { en: 'Trigger & Defensive Guard', ar: 'نقطة التشغيل وبوابة الحماية' },
          detail: {
            en: 'Captures user events or function invocations and enforces type/nullish (?. / ??) or preventDefault() guards.',
            ar: 'يستقبل الأحداث أو استدعاءات الدوال ويطبق فحوصات الأمان قبل التنفيذ.',
          },
          cameraPos: PART_A_CAM.pos,
          cameraTarget: PART_A_CAM.target,
        },
        {
          id: 'partB',
          label: { en: isAsync ? 'Call Stack & Event Loop' : 'Stack & Transform Queue', ar: isAsync ? 'المكدس وحلقة الأحداث' : 'المكدس وطابور التحويل' },
          detail: {
            en: isAsync
              ? 'Executes synchronous frames immediately while scheduling Promises, timers, and network callbacks without blocking the UI.'
              : 'Evaluates immutable array transforms (.map/.filter/.reduce) or closures cleanly step-by-step.',
            ar: isAsync
              ? 'ينفذ المهام الفورية أولاً ويجدول الوعود والمؤقتات دون تجميد واجهة المستخدم.'
              : 'يعالج تحويلات المصفوفات أو الإغلاقات البرمجية بخطوات واضحة ومنظمة.',
          },
          cameraPos: PART_B_CAM.pos,
          cameraTarget: PART_B_CAM.target,
        },
        {
          id: 'partC',
          label: { en: isStorage ? 'JSON / localStorage' : 'DOM & Viewport', ar: isStorage ? 'تخزين JSON المحلي' : 'تحديث شجرة DOM' },
          detail: {
            en: isStorage
              ? 'Serializes objects with JSON.stringify and persists state reliably across browser reloads.'
              : 'Commits computed values directly into DOM nodes and renders instant feedback in the browser frame.',
            ar: isStorage
              ? 'يحول الكائنات إلى نص JSON ويحفظها محلياً لتبقى بعد إعادة تحميل الصفحة.'
              : 'يطبق القيم المحسوبة على عناصر DOM ويعرضها فوراً في المتصفح.',
          },
          cameraPos: PART_C_CAM.pos,
          cameraTarget: PART_C_CAM.target,
        },
      ],
    };
  }

  // =====================================================================
  // 4. CSS3 TRACK (Box Model Concentric Layers vs Grid/Flex Matrix)
  // =====================================================================
  if (lesson.languageId === 'css') {
    const isGridOrFlex =
      lesson.chapterId === 'css-ch-03' ||
      lesson.chapterId === 'css-ch-04' ||
      lesson.id === 'css-05-02' ||
      lesson.id === 'css-05-03';
    const isPositioning = lesson.id === 'css-05-01';
    const isVarsOrUnits = lesson.id === 'css-02-02' || lesson.id === 'css-02-04';

    return {
      topology: 'css-box-grid-layout',
      systemDesignPattern: {
        en: isGridOrFlex
          ? 'Layout Engine Design · Cascade Resolver & Multi-Track Geometry'
          : isPositioning
            ? 'Compositor Stacking · Stacking Context & z-index Elevation'
            : 'Rendering Pipeline · Specificity Shield & Concentric Box Model',
        ar: isGridOrFlex
          ? 'محرك التخطيط · محلل الأولوية وهندسة المسارات المرنة'
          : isPositioning
            ? 'طبقات الرسم · سياق التكديس وارتفاع z-index'
            : 'مسار الرسم · درع الأولوية وطبقات نموذج الصندوق المتداخلة',
      },
      title: {
        en: isGridOrFlex
          ? `3D CSS Layout Engine — ${primaryTag}`
          : `3D CSS Box & Cascade Architecture — ${primaryTag}`,
        ar: isGridOrFlex
          ? `محرك تخطيط CSS ثلاثي الأبعاد — ${primaryTag}`
          : `معمارية نموذج الصندوق وأولوية CSS 3D — ${primaryTag}`,
      },
      subtitle: isGridOrFlex
        ? {
            en: 'Inspect how CSS selector rules enter the Layout Prism, compute 2D tracks/flex axes, and paint responsive UI cells.',
            ar: 'شاهد كيف تدخل قواعد المحددات محرك التخطيط وتحسب المسارات المرنة لترسم البطاقات المتجاوبة.',
          }
        : {
            en: 'Explode concentric Margin, Border, Padding, and Content planes (or z-index stacking) from the outside in.',
            ar: 'فكّك طبقات الهامش والحدود والحشوة والمحتوى (أو طبقات z-index) من الخارج إلى الداخل.',
          },
      supportsFlow: true,
      gatewayTag: 'CSS3',
      gatewayIcon: 'css',
      clusterEmblem: 'dom',
      accentHex: '#2563EB',
      accentNumber: 0x2563eb,
      lockColor: 0x6366f1,
      zoneATitle: 'SELECTOR',
      zoneBTitle: isGridOrFlex ? '2D TRACKS' : '3D LAYERS',
      middleHeading: isGridOrFlex ? 'Track Engine' : 'Box Layers',
      clusterHeading: 'Browser Paint',
      clusterAZa: 'Style',
      clusterAZb: 'Viewport',
      clusterBottomTag: 'Composite',
      bladeLabels: [t0, t1, t2 || 'RULE', t3 || 'PAINT'],
      centerpieceMode: isGridOrFlex ? 'grid' : 'box',
      boxLabels: isPositioning
        ? ['base: 0', 'relative', 'sticky', 'z-index']
        : isVarsOrUnits
          ? [':root', '--token', 'rem / %', 'computed']
          : ['margin', 'border', 'padding', 'content'],
      gridCells:
        lesson.chapterId === 'css-ch-03'
          ? ['flex', 'row', 'align', 'gap']
          : lesson.chapterId === 'css-ch-05'
            ? ['@media', '375px', '768px', '1280px']
            : ['1fr', '1fr', 'span 2', 'gap'],
      browserTitle: 'Computed CSS',
      browserLines: getBrowserLinesFromLesson(lesson, ['display: grid', 'box-sizing: border-box', 'gap: 1rem']),
      overviewCamera: ISO_OVERVIEW_CAM,
      parts: [
        {
          id: 'partA',
          label: { en: 'Specificity Shield', ar: 'درع الأولوية Specificity' },
          detail: {
            en: 'Resolves cascade conflicts (#id > .class > element) before locking the winning style rules for geometry computation.',
            ar: 'يحسم تعارضات القواعد حسب الأولوية (#id > .class > element) قبل حساب الأبعاد.',
          },
          cameraPos: PART_A_CAM.pos,
          cameraTarget: PART_A_CAM.target,
        },
        {
          id: 'partB',
          label: isGridOrFlex
            ? { en: 'Track & Axis Matrix', ar: 'مصفوفة المسارات والمحاور' }
            : { en: 'Concentric Box Layers', ar: 'طبقات الصندوق المتداخلة' },
          detail: isGridOrFlex
            ? {
                en: 'Distributes flexible 1fr columns, flex axes, or responsive @media breakpoints across uniform gutters.',
                ar: 'يوزع الأعمدة المرنة أو محاور Flexbox أو نقاط التجاوب @media بتناسق تام.',
              }
            : {
                en: 'Stacks Margin clearance, Border edge, Padding cushion, and Content core (or z-index layers) in 3D elevation.',
                ar: 'يرتب الهامش الخارجي والحدود والحشوة والمحتوى (أو طبقات z-index) كطبقات مجسمة.',
              },
          cameraPos: PART_B_CAM.pos,
          cameraTarget: PART_B_CAM.target,
        },
        {
          id: 'partC',
          label: { en: 'Compositor & Paint Frame', ar: 'محرك الرسم وإطار العرض' },
          detail: {
            en: 'Combines computed styles with the DOM cluster and paints GPU-composited pixels onto the browser viewport.',
            ar: 'يدمج الأنماط المحسوبة مع شجرة العناصر ليرسم الواجهة النهائية داخل المتصفح.',
          },
          cameraPos: PART_C_CAM.pos,
          cameraTarget: PART_C_CAM.target,
        },
      ],
    };
  }

  // =====================================================================
  // 5. HTML5 TRACK (4 Specialized Topologies across 12 Chapters)
  // =====================================================================

  // 5A. HTML Ch 08 Tables -> Relational Column/Row Grid Topology
  if (lesson.chapterId === 'html-ch-08') {
    return {
      topology: 'sql-primary-replica',
      systemDesignPattern: {
        en: 'Structured Data Layout · Semantic Table Schema & Accessible Grid',
        ar: 'هيكلة البيانات · مخطط الجدول الدلالي وشبكة الأعمدة',
      },
      title: {
        en: `3D Table Architecture — ${primaryTag}`,
        ar: `معمارية الجداول ثلاثية الأبعاد — ${primaryTag}`,
      },
      subtitle: {
        en: 'Explore how <table> semantics bind <caption>, <thead>/<th> headers, <colgroup> tracks, and <tbody> data cells.',
        ar: 'استكشف كيف يربط الجدول الدلالي العنوان وترويسات الأعمدة ومجموعات البيانات بوضوح.',
      },
      supportsFlow: true,
      gatewayTag: 'TABLE',
      gatewayIcon: 'sql',
      clusterEmblem: 'sql',
      accentHex: '#0F766E',
      accentNumber: 0x0f766e,
      lockColor: 0x14b8a6,
      zoneATitle: 'HEADER',
      zoneBTitle: 'CELL MATRIX',
      middleHeading: 'Row & Col Bus',
      clusterHeading: 'Table Render',
      clusterAZa: '<tbody>',
      clusterAZb: 'Browser',
      clusterBottomTag: 'Accessible',
      bladeLabels: [t0, t1 || 'TR', t2 || 'TH', 'SCOPE'],
      centerpieceMode: 'grid',
      gridCells: ['<th> 1', '<th> 2', '<td> A', '<td> B'],
      browserTitle: 'Semantic Table',
      browserLines: getBrowserLinesFromLesson(lesson, ['<table><caption>...</caption>', '<thead><tr><th>...</th></tr>', '<tbody><tr><td>...</td></tr>']),
      overviewCamera: ISO_OVERVIEW_CAM,
      parts: [
        {
          id: 'partA',
          label: { en: `Table Root (${primaryTag})`, ar: `جذر الجدول (${primaryTag})` },
          detail: {
            en: 'Announces the table boundary, accessible <caption>, and column group structure to browsers and screen readers.',
            ar: 'يعلن حدود الجدول وعنوانه التوضيحي ومجموعات الأعمدة للمتصفحات وقارئات الشاشة.',
          },
          cameraPos: PART_A_CAM.pos,
          cameraTarget: PART_A_CAM.target,
        },
        {
          id: 'partB',
          label: { en: 'Row & Header Matrix', ar: 'مصفوفة الصفوف والترويسة' },
          detail: {
            en: 'Aligns <thead>, <tbody>, <tfoot>, and <colgroup> tracks so every <td> cell maps cleanly to its header.',
            ar: 'ينسق أجزاء الرأس والجسم والتذييل ومجموعات الأعمدة لترتبط كل خلية بعنوانها.',
          },
          cameraPos: PART_B_CAM.pos,
          cameraTarget: PART_B_CAM.target,
        },
        {
          id: 'partC',
          label: { en: 'Structured Data Output', ar: 'مخرجات الجدول المنظم' },
          detail: {
            en: 'Commits crisp, keyboard-navigable tabular records into the rendered document.',
            ar: 'يعرض صفوف البيانات المنظمة والواضحة للمستخدم داخل الصفحة.',
          },
          cameraPos: PART_C_CAM.pos,
          cameraTarget: PART_C_CAM.target,
        },
      ],
    };
  }

  // 5B. HTML Ch 09 & Ch 10 Forms/Controls + Ch 11-01 Disclosure -> Validation Circuit
  if (
    lesson.chapterId === 'html-ch-09' ||
    lesson.chapterId === 'html-ch-10' ||
    lesson.id === 'html-11-01'
  ) {
    return {
      topology: 'form-validation-circuit',
      systemDesignPattern: {
        en: 'Input & Validation Circuit · Accessible Binding, Constraint Gate & Submit Flow',
        ar: 'دائرة الإدخال والتحقق · ربط التسمية، بوابة القيود، وتدفق الإرسال',
      },
      title: {
        en: `3D Form & Control Architecture — ${primaryTag}`,
        ar: `معمارية النماذج والتحكم ثلاثية الأبعاد — ${primaryTag}`,
      },
      subtitle: {
        en: 'Trace user input through <label>/fieldset bindings, native HTML5 constraint validation queues, and submission output.',
        ar: 'تتبع مدخلات المستخدم عبر ربط التسميات وطابور التحقق المدمج وصولاً للإرسال النهائي.',
      },
      supportsFlow: true,
      gatewayTag: 'FORM',
      gatewayIcon: 'form',
      clusterEmblem: 'state',
      accentHex: '#7C3AED',
      accentNumber: 0x7c3aed,
      lockColor: 0x22c55e,
      zoneATitle: 'CONTROLS',
      zoneBTitle: 'VALIDATION',
      middleHeading: 'Input Pipeline',
      clusterHeading: 'Submit State',
      clusterAZa: 'STATE',
      clusterAZb: 'Browser',
      clusterBottomTag: 'Validated',
      bladeLabels: [t0, t1 || 'NAME', 'VALUE', 'CHECK'],
      centerpieceMode: 'queue',
      queueBars: [t0 || 'LABEL', 'VALIDATE', 'SUBMIT'],
      browserTitle: 'Interactive UI',
      browserLines: getBrowserLinesFromLesson(lesson, ['<form action="/submit">', '<label for="email">', '<button type="submit">']),
      overviewCamera: ISO_OVERVIEW_CAM,
      parts: [
        {
          id: 'partA',
          label: { en: `Input & Constraint Lock`, ar: 'المدخل وقفل التحقق' },
          detail: {
            en: 'User interaction enters through native browser constraints (type, required, min/max) before reaching submission.',
            ar: 'تدخل بيانات المستخدم عبر قيود التحقق المدمجة قبل السماح بالإرسال.',
          },
          cameraPos: PART_A_CAM.pos,
          cameraTarget: PART_A_CAM.target,
        },
        {
          id: 'partB',
          label: { en: `Control & Validation Queue`, ar: 'طابور الحقول والتحقق' },
          detail: {
            en: 'Pairs accessible <label>/<fieldset> controls with native validation checks and option/meter state evaluation.',
            ar: 'يربط الحقول بتسمياتها ومجموعاتها ويفحص القيم وحالات التقدم بدقة.',
          },
          cameraPos: PART_B_CAM.pos,
          cameraTarget: PART_B_CAM.target,
        },
        {
          id: 'partC',
          label: { en: 'Action & Viewport State', ar: 'حالة التنفيذ والواجهة' },
          detail: {
            en: 'Dispatches validated key=value payloads or updates live UI elements like <output>, <progress>, and <details>.',
            ar: 'يرسل البيانات الموثقة أو يحدث عناصر الواجهة التفاعلية مباشرة.',
          },
          cameraPos: PART_C_CAM.pos,
          cameraTarget: PART_C_CAM.target,
        },
      ],
    };
  }

  // 5C. HTML Ch 04 Links, Ch 06 Images/SVG, Ch 07 Audio/Video/Canvas, Ch 11-02/03 Dialog/Iframe/Embed -> CDN Media Edge
  if (
    lesson.chapterId === 'html-ch-04' ||
    lesson.chapterId === 'html-ch-06' ||
    lesson.chapterId === 'html-ch-07' ||
    lesson.id === 'html-11-02' ||
    lesson.id === 'html-11-03'
  ) {
    const isMedia = lesson.chapterId === 'html-ch-07';
    const isImages = lesson.chapterId === 'html-ch-06';
    return {
      topology: 'cdn-media-edge',
      systemDesignPattern: {
        en: isMedia
          ? 'Media Streaming Edge · Codec Selection, Tracks & Buffered Playback'
          : isImages
            ? 'Asset Delivery Topology · Responsive Breakpoints, Fallback & Edge Cache'
            : 'External Resource Routing · Origin Isolation, Sandbox & Navigation',
        ar: isMedia
          ? 'حافة البث المرئي · اختيار الصيغ والترجمة والتشغيل المتدفق'
          : isImages
            ? 'شبكة تسليم الصور · اختيار المقاسات المتجاوبة والكاش الطرفي'
            : 'توجيه الموارد الخارجية · عزل المصادر وحماية التنقل',
      },
      title: {
        en: `3D Asset & Delivery Topology — ${primaryTag}`,
        ar: `معمارية تسليم الموارد ثلاثية الأبعاد — ${primaryTag}`,
      },
      subtitle: {
        en: 'Follow how external URLs, responsive sources, and media tracks resolve through edge nodes into the browser viewport.',
        ar: 'تتبع كيف تُحلّل الروابط والمصادر المتجاوبة ومسارات الوسائط عبر عقد التوصيل إلى شاشة المتصفح.',
      },
      supportsFlow: true,
      gatewayTag: isMedia ? 'STREAM' : isImages ? 'CDN' : 'ROUTE',
      gatewayIcon: 'media',
      clusterEmblem: 'assets',
      accentHex: '#D97706',
      accentNumber: 0xd97706,
      lockColor: 0x10b981,
      zoneATitle: 'SOURCE',
      zoneBTitle: 'RESOLVER',
      middleHeading: isMedia ? 'Media Pipeline' : 'Asset Router',
      clusterHeading: 'Edge & Viewport',
      clusterAZa: 'Cache',
      clusterAZb: 'Viewport',
      clusterBottomTag: 'Edge Hit',
      bladeLabels: [t0, t1 || 'SRC', 'ALT/MIME', 'CACHE'],
      browserTitle: isMedia ? 'Player Frame' : 'Viewport Frame',
      browserLines: getBrowserLinesFromLesson(lesson, ['<picture><source ... />', '<img src="..." alt="..." />', '200 Edge Cached']),
      overviewCamera: ISO_OVERVIEW_CAM,
      parts: [
        {
          id: 'partA',
          label: { en: `Origin Request (${primaryTag})`, ar: `طلب المصدر (${primaryTag})` },
          detail: {
            en: 'Declares destination href/src, security sandbox/rel guards, and accessible fallback text before network fetch.',
            ar: 'يحدد مسار المصدر وسمات الأمان والنص البديل قبل بدء الجلب من الشبكة.',
          },
          cameraPos: PART_A_CAM.pos,
          cameraTarget: PART_A_CAM.target,
        },
        {
          id: 'partB',
          label: { en: 'Responsive & Codec Resolver', ar: 'محلل المقاسات والصيغ' },
          detail: {
            en: 'Selects optimal resolution (<picture>/<source>), vector paths (<svg>), or subtitle tracks (<track>) for the device.',
            ar: 'يختار الدقة الأنسب للشاشة أو الرسوم المتجهة SVG أو مسارات الترجمة تلقائياً.',
          },
          cameraPos: PART_B_CAM.pos,
          cameraTarget: PART_B_CAM.target,
        },
        {
          id: 'partC',
          label: { en: 'Edge Cache & Render Frame', ar: 'كاش الحافة وإطار العرض' },
          detail: {
            en: 'Serves cached bytes rapidly and paints crisp images, playable streams, or sandboxed frames inside the page.',
            ar: 'يقدم الملفات من أقرب عقدة تخزين ويعرض الصور أو الفيديو أو الإطار داخل الصفحة.',
          },
          cameraPos: PART_C_CAM.pos,
          cameraTarget: PART_C_CAM.target,
        },
      ],
    };
  }

  // 5D. HTML Ch 12 (Scripts / Templates / Slots) -> Component/Script Integration
  if (lesson.chapterId === 'html-ch-12') {
    return {
      topology: 'react-virtual-dom',
      systemDesignPattern: {
        en: 'Browser Execution & Shadow DOM · Script Deferral & Reusable Slots',
        ar: 'تنفيذ المتصفح والقوالب · تأجيل السكربت وحقن الفتحات <slot>',
      },
      title: {
        en: `3D Script & Template Architecture — ${primaryTag}`,
        ar: `معمارية السكربت والقوالب ثلاثية الأبعاد — ${primaryTag}`,
      },
      subtitle: {
        en: 'See how deferred scripts, inert <template> blueprints, and <slot> composition attach cleanly to the live DOM.',
        ar: 'شاهد كيف ترتبط السكربتات المؤجلة والقوالب القابلة للاستنساخ وفتحات <slot> بالشجرة الحية.',
      },
      supportsFlow: true,
      gatewayTag: 'DOM',
      gatewayIcon: 'js',
      clusterEmblem: 'dom',
      accentHex: '#6366F1',
      accentNumber: 0x6366f1,
      lockColor: 0x22c55e,
      zoneATitle: 'BLUEPRINT',
      zoneBTitle: 'HYDRATE',
      middleHeading: 'Template Bus',
      clusterHeading: 'Live DOM Tree',
      clusterAZa: 'DOM',
      clusterAZb: 'Browser',
      clusterBottomTag: 'Mounted',
      bladeLabels: [t0, t1 || 'DEFER', 'CLONE', 'MOUNT'],
      centerpieceMode: 'queue',
      queueBars: ['PARSE', t0 || 'TEMPLATE', 'ATTACH'],
      browserTitle: 'Mounted DOM',
      browserLines: getBrowserLinesFromLesson(lesson, ['<script defer src="app.js">', '<template id="card">', '<slot name="title">']),
      overviewCamera: ISO_OVERVIEW_CAM,
      parts: [
        {
          id: 'partA',
          label: { en: `Parser Gate (${primaryTag})`, ar: `بوابة التحليل (${primaryTag})` },
          detail: {
            en: 'Loads scripts without blocking HTML parsing (defer/module) or keeps <template> content inert until cloned.',
            ar: 'يحمل السكربت دون إيقاف بناء الصفحة أو يحتفظ بالقالب خاملاً حتى وقت الاستنساخ.',
          },
          cameraPos: PART_A_CAM.pos,
          cameraTarget: PART_A_CAM.target,
        },
        {
          id: 'partB',
          label: { en: 'Template & Slot Bus', ar: 'طابور القوالب والفتحات' },
          detail: {
            en: 'Clones reusable DOM fragments and projects light-DOM children cleanly into named <slot> outlets.',
            ar: 'يستنسخ القوالب المتكررة ويربط المحتوى المخصص داخل فتحات <slot>.',
          },
          cameraPos: PART_B_CAM.pos,
          cameraTarget: PART_B_CAM.target,
        },
        {
          id: 'partC',
          label: { en: 'Hydrated Document', ar: 'المستند التفاعلي النهائي' },
          detail: {
            en: 'Mounts live interactive behavior and fallback <noscript> states cleanly in the user viewport.',
            ar: 'يدمج السلوك التفاعلي أو بديل noscript مباشرة داخل نافذة المتصفح.',
          },
          cameraPos: PART_C_CAM.pos,
          cameraTarget: PART_C_CAM.target,
        },
      ],
    };
  }

  // 5E. HTML Ch 01, 02, 03, 05 (Document Shell, Text Semantics, Landmarks, Lists) -> Browser DOM Tree
  const isShell = lesson.chapterId === 'html-ch-01';
  const isLandmark = lesson.chapterId === 'html-ch-03';
  return {
    topology: 'browser-dom-tree',
    systemDesignPattern: {
      en: isShell
        ? 'Browser Bootstrapping · Standards Mode, Head Metadata & Body Mount'
        : isLandmark
          ? 'Information Architecture · Semantic Landmarks & Accessibility Tree'
          : 'Document Tree Design · Semantic Hierarchy & Screen-Reader Outline',
      ar: isShell
        ? 'إقلاع المتصفح · الوضع القياسي وبيانات <head> وبناء <body>'
        : isLandmark
          ? 'هندسة المعلومات · المعالم الدلالية وشجرة إمكانية الوصول'
          : 'تصميم شجرة المستند · التسلسل الدلالي وفهرس قارئات الشاشة',
    },
    title: {
      en: `3D DOM Tree Architecture — ${primaryTag}`,
      ar: `معمارية شجرة DOM ثلاثية الأبعاد — ${primaryTag}`,
    },
    subtitle: {
      en: isShell
        ? 'Trace how <!DOCTYPE html> unlocks Standards Mode, processes <head> metadata, and mounts the visible <body> DOM tree.'
        : 'Visualize how semantic HTML tags organize into Accessibility & DOM tree nodes before painting in the browser.',
      ar: isShell
        ? 'تتبع كيف يفعّل <!DOCTYPE html> الوضع القياسي ويعالج بيانات <head> ويبني شجرة <body> المرئية.'
        : 'شاهد كيف تنتظم الوسوم الدلالية في شجرة DOM وإمكانية الوصول قبل رسمها في المتصفح.',
    },
    supportsFlow: true,
    gatewayTag: 'HTML5',
    gatewayIcon: 'html',
    clusterEmblem: 'dom',
    accentHex: '#E11D48',
    accentNumber: 0xe11d48,
    lockColor: 0x22c55e,
    zoneATitle: isShell ? '<HEAD>' : 'LANDMARK',
    zoneBTitle: isShell ? '<BODY>' : 'CHILDREN',
    middleHeading: isShell ? 'Parser Pipeline' : 'DOM Nodes',
    clusterHeading: 'DOM & Viewport',
    clusterAZa: 'A11y Tree',
    clusterAZb: 'Browser',
    clusterBottomTag: 'Painted',
    bladeLabels: [t0, t1 || 'DOM', t2 || 'TREE', t3 || 'ARIA'],
    browserTitle: 'index.html',
    browserLines: getBrowserLinesFromLesson(lesson, [
      `<!DOCTYPE html>`,
      secondaryTag ? `${primaryTag} + ${secondaryTag}` : primaryTag,
      'A11y & DOM Tree Ready',
    ]),
    overviewCamera: ISO_OVERVIEW_CAM,
    parts: [
      {
        id: 'partA',
        label: { en: `HTML5 Parser (${primaryTag})`, ar: `محلل HTML5 (${primaryTag})` },
        detail: {
          en: isShell
            ? 'Validates Standards Mode and tokenizes the root document tree before any layout calculation.'
            : `Tokenizes ${primaryTag} and establishes its semantic role inside the browser document outline.`,
          ar: isShell
            ? 'يتحقق من الوضع القياسي ويحلل جذر المستند قبل بدء حساب التخطيط.'
            : `يحلل الوسم ${primaryTag} ويحدد دوره الدلالي داخل هيكل الصفحة.`,
        },
        cameraPos: PART_A_CAM.pos,
        cameraTarget: PART_A_CAM.target,
      },
      {
        id: 'partB',
        label: {
          en: isLandmark ? 'Semantic Landmark Zones' : 'Element Hierarchy Zones',
          ar: isLandmark ? 'مناطق المعالم الدلالية' : 'مناطق التسلسل الهرمي',
        },
        detail: {
          en: isShell
            ? 'Zone A configures metadata/links in <head> while Zone B structures visible <body> elements.'
            : 'Groups parent and child elements across structured compute zones so assistive tech navigates effortlessly.',
          ar: isShell
            ? 'تُعد المنطقة A البيانات الوصفية في <head> بينما تنظم المنطقة B محتوى <body> المرئي.'
            : 'يرتب العناصر الأبوية والفرعية بوضوح لتسهيل القراءة والوصول.',
        },
        cameraPos: PART_B_CAM.pos,
        cameraTarget: PART_B_CAM.target,
      },
      {
        id: 'partC',
        label: { en: 'DOM Tree & Live Browser', ar: 'شجرة DOM والمتصفح الحي' },
        detail: {
          en: 'Commits the parsed DOM cluster and renders semantic output directly inside the browser frame.',
          ar: 'يثبّت شجرة DOM المحللة ويعرض النتيجة الدلالية مباشرة داخل نافذة المتصفح.',
        },
        cameraPos: PART_C_CAM.pos,
        cameraTarget: PART_C_CAM.target,
      },
    ],
  };
}
