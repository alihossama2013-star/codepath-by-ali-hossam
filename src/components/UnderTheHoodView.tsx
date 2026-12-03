import { useEffect, useMemo, useRef, useState } from 'react';
import { Box, Cpu, Pause, Play, RotateCcw, Send, SkipForward, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { VisualizerId } from '../data/learningPaths';
import { LocalizedText } from '../data/types';
import { getPracticeLabContext, PracticeLabContext } from '../utils/labAdaptation';
import { SPRING_SNAPPY } from './MotionPrimitives';

interface EventLoopStep {
  line: number;
  callStack: string[];
  webApis: string[];
  microtasks: string[];
  taskQueue: string[];
  consoleOut: string[];
  note: LocalizedText;
}

interface EventLoopScenario {
  id: string;
  title: LocalizedText;
  codeLines: string[];
  steps: EventLoopStep[];
}

const EVENT_LOOP_SCENARIOS: EventLoopScenario[] = [
  {
    id: 'promise-vs-timeout',
    title: {
      en: 'Promise.then vs setTimeout(0)',
      ar: 'مقارنة Promise.then مع setTimeout(0)',
    },
    codeLines: [
      `console.log('1. Sync start');`,
      `setTimeout(() => console.log('4. Timeout macrotask'), 0);`,
      `Promise.resolve().then(() => console.log('3. Promise microtask'));`,
      `console.log('2. Sync end');`,
    ],
    steps: [
      {
        line: 1,
        callStack: ["main()", "console.log('1. Sync start')"],
        webApis: [],
        microtasks: [],
        taskQueue: [],
        consoleOut: ['1. Sync start'],
        note: {
          en: 'Synchronous call runs immediately on the Call Stack.',
          ar: 'ينفذ الأمر المتزامن فوراً داخل مكدس الاستدعاءات Call Stack.',
        },
      },
      {
        line: 2,
        callStack: ['main()', 'setTimeout(cb, 0)'],
        webApis: ['Timer (0ms) -> cb'],
        microtasks: [],
        taskQueue: [],
        consoleOut: ['1. Sync start'],
        note: {
          en: 'setTimeout hands the timer off to Web APIs and pops off the stack.',
          ar: 'يسلّم setTimeout المؤقت إلى Web APIs ويخرج من المكدس.',
        },
      },
      {
        line: 2,
        callStack: ['main()'],
        webApis: [],
        microtasks: [],
        taskQueue: ['cb: log("4. Timeout macrotask")'],
        consoleOut: ['1. Sync start'],
        note: {
          en: 'Timer expires and queues its callback in the Callback / Task Queue (waiting for stack + microtasks).',
          ar: 'ينتهي المؤقت فتنتقل الدالة إلى قائمة المهام العادية Task Queue وتنتظر.',
        },
      },
      {
        line: 3,
        callStack: ['main()', 'Promise.resolve().then(...)'],
        webApis: [],
        microtasks: ['then: log("3. Promise microtask")'],
        taskQueue: ['cb: log("4. Timeout macrotask")'],
        consoleOut: ['1. Sync start'],
        note: {
          en: 'Resolved Promise schedules its .then callback inside the high-priority Microtask Queue.',
          ar: 'يضع الوعد المحلول دالة .then في قائمة المهام الدقيقة Microtask Queue عالية الأولوية.',
        },
      },
      {
        line: 4,
        callStack: ["main()", "console.log('2. Sync end')"],
        webApis: [],
        microtasks: ['then: log("3. Promise microtask")'],
        taskQueue: ['cb: log("4. Timeout macrotask")'],
        consoleOut: ['1. Sync start', '2. Sync end'],
        note: {
          en: 'Remaining synchronous code finishes before any queued task runs.',
          ar: 'يكتمل بقية الكود المتزامن قبل تنفيذ أي مهمة في الطوابير.',
        },
      },
      {
        line: 3,
        callStack: ['microtask()', "console.log('3. Promise microtask')"],
        webApis: [],
        microtasks: [],
        taskQueue: ['cb: log("4. Timeout macrotask")'],
        consoleOut: ['1. Sync start', '2. Sync end', '3. Promise microtask'],
        note: {
          en: 'Call Stack is empty! Event Loop drains ALL Microtasks BEFORE checking the Task Queue.',
          ar: 'بعد فراغ المكدس، تفرغ حلقة الأحداث كل المهام الدقيقة Microtasks أولاً قبل قائمة المهام العادية.',
        },
      },
      {
        line: 2,
        callStack: ['cb()', "console.log('4. Timeout macrotask')"],
        webApis: [],
        microtasks: [],
        taskQueue: [],
        consoleOut: [
          '1. Sync start',
          '2. Sync end',
          '3. Promise microtask',
          '4. Timeout macrotask',
        ],
        note: {
          en: 'Microtask Queue is empty, so Event Loop finally moves the setTimeout callback onto the Call Stack.',
          ar: 'تفرغ قائمة المهام الدقيقة تماماً، فتسحب حلقة الأحداث دالة setTimeout إلى المكدس أخيراً.',
        },
      },
    ],
  },
  {
    id: 'async-await-flow',
    title: {
      en: 'Async / Await Suspension',
      ar: 'إيقاف async / await واستئنافه',
    },
    codeLines: [
      `async function load() {`,
      `  console.log('A. Inside async');`,
      `  await Promise.resolve();`,
      `  console.log('C. Resumed microtask');`,
      `}`,
      `load();`,
      `console.log('B. Caller continues');`,
    ],
    steps: [
      {
        line: 6,
        callStack: ['load()'],
        webApis: [],
        microtasks: [],
        taskQueue: [],
        consoleOut: [],
        note: {
          en: 'load() is pushed onto the Call Stack.',
          ar: 'يتم دفع الدالة load() إلى مكدس الاستدعاءات.',
        },
      },
      {
        line: 2,
        callStack: ['load()', "console.log('A. Inside async')"],
        webApis: [],
        microtasks: [],
        taskQueue: [],
        consoleOut: ['A. Inside async'],
        note: {
          en: 'Code before the first await runs synchronously!',
          ar: 'كل الكود قبل أول await يعمل بشكل متزامن تماماً!',
        },
      },
      {
        line: 3,
        callStack: ['load() -> suspended at await'],
        webApis: [],
        microtasks: ['resume load(): line 4'],
        taskQueue: [],
        consoleOut: ['A. Inside async'],
        note: {
          en: 'await pauses load(), schedules continuation as a Microtask, and returns control to the caller.',
          ar: 'توقف await الدالة وتضع استئنافها في Microtask Queue ثم تعيد التحكم للكود المستدعي.',
        },
      },
      {
        line: 7,
        callStack: ["console.log('B. Caller continues')"],
        webApis: [],
        microtasks: ['resume load(): line 4'],
        taskQueue: [],
        consoleOut: ['A. Inside async', 'B. Caller continues'],
        note: {
          en: 'Caller finishes line 7 while load() waits in the Microtask Queue.',
          ar: 'يكمل السطر 7 تنفيذه المتزامن بينما ينتظر استئناف load() في طابور المهام الدقيقة.',
        },
      },
      {
        line: 4,
        callStack: ['load() [resumed]', "console.log('C. Resumed microtask')"],
        webApis: [],
        microtasks: [],
        taskQueue: [],
        consoleOut: ['A. Inside async', 'B. Caller continues', 'C. Resumed microtask'],
        note: {
          en: 'Stack clears -> Event Loop runs the awaited continuation microtask.',
          ar: 'يفرغ المكدس فتستكمل حلقة الأحداث بقية الدالة بعد await.',
        },
      },
    ],
  },
  {
    id: 'react-state-effect',
    title: {
      en: 'React setState + useEffect',
      ar: 'تحديث الحالة و useEffect في React',
    },
    codeLines: [
      `function Counter() {`,
      `  const [count, setCount] = useState(0);`,
      `  useEffect(() => console.log('3. Effect:', count), [count]);`,
      `  function handleClick() {`,
      `    setCount((c) => c + 1); // schedules re-render`,
      `    console.log('1. Stale count in handler:', count);`,
      `  }`,
      `  console.log('2. Render pass:', count);`,
      `}`,
    ],
    steps: [
      {
        line: 5,
        callStack: ['onClick -> handleClick()', 'setCount(c => c + 1)'],
        webApis: [],
        microtasks: ['React batch queue: state -> 1'],
        taskQueue: [],
        consoleOut: [],
        note: {
          en: 'Calling setCount queues a state update for the next render; the current variable count stays 0 in this closure.',
          ar: 'استدعاء setCount يجدول التحديث للتصيير القادم، بينما تبقى قيمة count الحالية 0 داخل الدالة الحالية.',
        },
      },
      {
        line: 6,
        callStack: ['handleClick()', "console.log('1. Stale count:', 0)"],
        webApis: [],
        microtasks: ['React batch queue: state -> 1'],
        taskQueue: [],
        consoleOut: ['1. Stale count in handler: 0'],
        note: {
          en: 'Remaining handler lines execute synchronously and still read the snapshot count = 0.',
          ar: 'تستكمل الدالة تنفيذها المتزامن وتقرأ اللقطة السابقة count = 0.',
        },
      },
      {
        line: 8,
        callStack: ['Counter() [re-render]', "console.log('2. Render pass:', 1)"],
        webApis: [],
        microtasks: [],
        taskQueue: ['Post-commit useEffect(count=1)'],
        consoleOut: ['1. Stale count in handler: 0', '2. Render pass: 1'],
        note: {
          en: 'React re-runs Counter() with count = 1, commits DOM changes, and schedules useEffect after paint.',
          ar: 'يعيد React استدعاء Counter بقيمة 1 ويحدّث DOM ثم يجدول useEffect بعد الرسم.',
        },
      },
      {
        line: 3,
        callStack: ['useEffect callback()', "console.log('3. Effect:', 1)"],
        webApis: [],
        microtasks: [],
        taskQueue: [],
        consoleOut: [
          '1. Stale count in handler: 0',
          '2. Render pass: 1',
          '3. Effect: 1',
        ],
        note: {
          en: 'After browser paint, useEffect executes cleanly and observes the committed count = 1.',
          ar: 'بعد رسم الشاشة ينفذ useEffect ويقرأ القيمة المحدثة count = 1.',
        },
      },
    ],
  },
];

function parseSpecificityTuple(selector: string): [number, number, number] {
  const s = selector.replace(/::[\w-]+/g, ' div ').trim();
  if (!s) return [0, 0, 0];
  const ids = (s.match(/#[A-Za-z_-][\w-]*/g) || []).length;
  const classes = (s.match(/\.[A-Za-z_-][\w-]*/g) || []).length;
  const attrs = (s.match(/\[[^\]]+\]/g) || []).length;
  const pseudos = (s.match(/:(?!not\()[A-Za-z_-][\w-]*/g) || []).length;
  const stripped = s
    .replace(/#[A-Za-z_-][\w-]*/g, ' ')
    .replace(/\.[A-Za-z_-][\w-]*/g, ' ')
    .replace(/\[[^\]]+\]/g, ' ')
    .replace(/:[A-Za-z_-][\w-]*(?:\([^)]*\))?/g, ' ')
    .replace(/[>+~*,]/g, ' ');
  const elements = stripped
    .split(/\s+/)
    .filter((tok) => /^[A-Za-z][A-Za-z0-9-]*$/.test(tok)).length;
  return [ids, classes + attrs + pseudos, elements];
}

function compareSpecificity(a: [number, number, number], b: [number, number, number]): number {
  for (let i = 0; i < 3; i++) {
    if (a[i] !== b[i]) return a[i] > b[i] ? 1 : -1;
  }
  return 0;
}

interface UnderTheHoodViewProps {
  initialVisualizer?: VisualizerId;
  labContext?: PracticeLabContext;
}

export function UnderTheHoodView({
  initialVisualizer,
  labContext: providedContext,
}: UnderTheHoodViewProps) {
  const { t, lang, activeLessonId, completedLessons } = useApp();

  const labContext = useMemo(
    () => providedContext ?? getPracticeLabContext(activeLessonId, completedLessons),
    [providedContext, activeLessonId, completedLessons]
  );

  const recommendedVis = labContext.recommendedVisualizer;
  const [activeVis, setActiveVis] = useState<VisualizerId>(
    initialVisualizer ?? recommendedVis.id
  );

  useEffect(() => {
    setActiveVis(initialVisualizer ?? recommendedVis.id);
  }, [initialVisualizer, recommendedVis.id]);

  // 1. Box Model & Specificity State
  const [boxWidth, setBoxWidth] = useState(220);
  const [boxPadding, setBoxPadding] = useState(16);
  const [boxBorder, setBoxBorder] = useState(4);
  const [boxMargin, setBoxMargin] = useState(16);
  const [boxSizing, setBoxSizing] = useState<'content-box' | 'border-box'>(
    recommendedVis.boxSizing
  );
  const [selectorA, setSelectorA] = useState(
    recommendedVis.specificityPair?.[0] ?? '#nav a.active'
  );
  const [selectorB, setSelectorB] = useState(
    recommendedVis.specificityPair?.[1] ?? 'header nav ul li a.active'
  );

  const specA = useMemo(() => parseSpecificityTuple(selectorA), [selectorA]);
  const specB = useMemo(() => parseSpecificityTuple(selectorB), [selectorB]);
  const specCmp = compareSpecificity(specA, specB);

  const renderedBoxWidth =
    boxSizing === 'border-box' ? boxWidth : boxWidth + boxPadding * 2 + boxBorder * 2;
  const contentBoxWidth =
    boxSizing === 'border-box' ? Math.max(40, boxWidth - boxPadding * 2 - boxBorder * 2) : boxWidth;

  // 2. Event Loop State
  const [scenarioIdx, setScenarioIdx] = useState(recommendedVis.eventLoopScenarioIdx);
  const [loopStep, setLoopStep] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  // 3. HTTP Lifecycle State
  const [httpMethod, setHttpMethod] = useState<'GET' | 'POST' | 'DELETE'>(
    recommendedVis.httpMethod
  );
  const [httpPath, setHttpPath] = useState(recommendedVis.httpPath);
  const [httpBody, setHttpBody] = useState('{\n  "title": "TypeScript Basics"\n}');
  const [httpStatusSim, setHttpStatusSim] = useState<'200' | '400' | '404' | '500'>('200');
  const [httpStage, setHttpStage] = useState(0);
  const httpTimersRef = useRef<number[]>([]);

  const clearHttpTimers = () => {
    httpTimersRef.current.forEach((id) => window.clearTimeout(id));
    httpTimersRef.current = [];
  };

  useEffect(() => {
    return () => clearHttpTimers();
  }, []);

  useEffect(() => {
    clearHttpTimers();
    setBoxSizing(recommendedVis.boxSizing);
    setScenarioIdx(recommendedVis.eventLoopScenarioIdx);
    setLoopStep(0);
    setAutoPlay(false);
    setHttpMethod(recommendedVis.httpMethod);
    setHttpPath(recommendedVis.httpPath);
    setHttpStage(0);
    if (recommendedVis.specificityPair) {
      setSelectorA(recommendedVis.specificityPair[0]);
      setSelectorB(recommendedVis.specificityPair[1]);
    }
  }, [
    labContext.currentLesson.id,
    recommendedVis.boxSizing,
    recommendedVis.eventLoopScenarioIdx,
    recommendedVis.httpMethod,
    recommendedVis.httpPath,
    recommendedVis.specificityPair,
  ]);

  const scenario = EVENT_LOOP_SCENARIOS[scenarioIdx] ?? EVENT_LOOP_SCENARIOS[0];
  const currentFrame = scenario.steps[loopStep] ?? scenario.steps[0];

  useEffect(() => {
    if (!autoPlay) return;
    if (loopStep >= scenario.steps.length - 1) {
      setAutoPlay(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setLoopStep((s) => Math.min(scenario.steps.length - 1, s + 1));
    }, 1150);
    return () => window.clearTimeout(timer);
  }, [autoPlay, loopStep, scenario.steps.length]);

  const effectiveStatus =
    httpMethod === 'POST' && httpStatusSim === '200' ? '201' : httpStatusSim;
  const httpStages: { title: LocalizedText; detail: LocalizedText }[] = [
    {
      title: { en: '1. DNS & TLS Connection', ar: '1. ربط النطاق و TLS' },
      detail: {
        en: 'Browser resolves host & opens encrypted HTTPS socket before transmitting bytes.',
        ar: 'يحوّل المتصفح العنوان إلى IP ويفتح قناة HTTPS مشفرة.',
      },
    },
    {
      title: { en: '2. HTTP Request Packet', ar: '2. إرسال حزمة الطلب' },
      detail: {
        en: `${httpMethod} ${httpPath} · Headers: Content-Type: application/json${httpMethod === 'POST' ? ' + JSON payload' : ''}`,
        ar: `${httpMethod} ${httpPath} مع الترويسات ${httpMethod === 'POST' ? 'وجسم JSON' : ''}`,
      },
    },
    {
      title: { en: '3. Server Middleware & Validation', ar: '3. فحص الوسيط في الخادم' },
      detail: {
        en: 'Express parses req.body, verifies auth header, and routes to matching handler.',
        ar: 'يحلل الخادم المدخلات ويتحقق من الصلاحيات ثم يوجّه المسار.',
      },
    },
    {
      title: { en: `4. HTTP ${effectiveStatus} Response`, ar: `4. استجابة الخادم ${effectiveStatus}` },
      detail: {
        en:
          Number(effectiveStatus) < 400
            ? 'Server queries database with parameterized $1 and returns JSON + ok: true.'
            : 'Server rejects/fails cleanly with structured error JSON and non-2xx status.',
        ar:
          Number(effectiveStatus) < 400
            ? 'ينفذ الاستعلام بأمان ويعيد JSON مع حالة نجاح.'
            : 'يعيد الخادم رمز خطأ دلالي مع رسالة JSON منظمة.',
      },
    },
    {
      title: { en: '5. Client !res.ok Guard & UI Update', ar: '5. فحص !res.ok وتحديث الواجهة' },
      detail: {
        en:
          Number(effectiveStatus) < 400
            ? 'res.ok === true -> await res.json() updates DOM cleanly.'
            : 'res.ok === false -> throw new Error() enters catch() and shows recovery UI.',
        ar:
          Number(effectiveStatus) < 400
            ? 'res.ok صحيحة -> يتم تحليل JSON وتحديث الواجهة.'
            : 'res.ok تساوي false -> يلتقط catch الخطأ ويعرض تنبيهاً بدلاً من تجمد الصفحة.',
      },
    },
  ];

  const runHttpSimulation = () => {
    clearHttpTimers();
    setHttpStage(1);
    httpTimersRef.current = [2, 3, 4, 5].map((stepNum, i) =>
      window.setTimeout(() => setHttpStage(stepNum), (i + 1) * 420)
    );
  };

  return (
    <div className="space-y-6">
      {/* Contextual Lesson Insight */}
      <div className="rounded border border-[#E7E7E7] bg-white px-4 py-3 dark:border-[#262626] dark:bg-[#191919]">
        <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase text-[#111111] dark:text-white">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          <span>{t.visualizers.whyNowLabel}</span>
        </p>
        <p className="mt-1 text-xs leading-relaxed text-[#555555] dark:text-[#D4D4D4]">
          {recommendedVis.reason[lang]}
        </p>
      </div>

      {/* Visualizer Selector Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#E7E7E7] pb-4 dark:border-[#262626]">
        {(
          [
            { id: 'box-model', label: t.visualizers.boxModelTab, Icon: Box },
            { id: 'event-loop', label: t.visualizers.eventLoopTab, Icon: Cpu },
            { id: 'http-lifecycle', label: t.visualizers.httpTab, Icon: Send },
          ] as const
        ).map(({ id, label, Icon }) => {
          const active = activeVis === id;
          const isMatch = recommendedVis.id === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveVis(id)}
              className={`relative inline-flex items-center gap-2 rounded border px-4 py-2 text-xs font-medium transition-colors ${
                active
                  ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                  : 'border-[#E7E7E7] bg-white text-[#555555] hover:text-[#111111] dark:border-[#262626] dark:bg-[#191919] dark:text-[#A3A3A3] dark:hover:text-white'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{label}</span>
              {isMatch && (
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                    active
                      ? 'bg-white/20 text-white dark:bg-[#111111]/15 dark:text-[#111111]'
                      : 'bg-[#F5F5F5] text-[#111111] dark:bg-[#262626] dark:text-white'
                  }`}
                >
                  {t.lab.fitCurrentChapterBadge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* 1. CSS BOX MODEL & SPECIFICITY */}
      {activeVis === 'box-model' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Box Model Controls */}
          <div className="space-y-5 rounded border border-[#E7E7E7] bg-white p-5 lg:col-span-6 dark:border-[#262626] dark:bg-[#191919]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-[#111111] dark:text-white">
                CSS Box Model
              </h2>
              <div className="flex items-center gap-1" dir="ltr">
                {(['border-box', 'content-box'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setBoxSizing(mode)}
                    className={`rounded border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                      boxSizing === mode
                        ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                        : 'border-[#E7E7E7] text-[#777777] dark:border-[#333333] dark:text-[#A3A3A3]'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs" dir="ltr">
              <label className="space-y-1">
                <span className="flex justify-between font-mono text-[#777777] dark:text-[#A3A3A3]">
                  <span>width</span>
                  <strong className="text-[#111111] dark:text-white">{boxWidth}px</strong>
                </span>
                <input
                  type="range"
                  min={140}
                  max={280}
                  value={boxWidth}
                  onChange={(e) => setBoxWidth(Number(e.target.value))}
                  className="w-full accent-[#111111] dark:accent-white"
                />
              </label>

              <label className="space-y-1">
                <span className="flex justify-between font-mono text-[#777777] dark:text-[#A3A3A3]">
                  <span>padding</span>
                  <strong className="text-[#111111] dark:text-white">{boxPadding}px</strong>
                </span>
                <input
                  type="range"
                  min={0}
                  max={36}
                  value={boxPadding}
                  onChange={(e) => setBoxPadding(Number(e.target.value))}
                  className="w-full accent-[#111111] dark:accent-white"
                />
              </label>

              <label className="space-y-1">
                <span className="flex justify-between font-mono text-[#777777] dark:text-[#A3A3A3]">
                  <span>border</span>
                  <strong className="text-[#111111] dark:text-white">{boxBorder}px</strong>
                </span>
                <input
                  type="range"
                  min={0}
                  max={14}
                  value={boxBorder}
                  onChange={(e) => setBoxBorder(Number(e.target.value))}
                  className="w-full accent-[#111111] dark:accent-white"
                />
              </label>

              <label className="space-y-1">
                <span className="flex justify-between font-mono text-[#777777] dark:text-[#A3A3A3]">
                  <span>margin</span>
                  <strong className="text-[#111111] dark:text-white">{boxMargin}px</strong>
                </span>
                <input
                  type="range"
                  min={0}
                  max={32}
                  value={boxMargin}
                  onChange={(e) => setBoxMargin(Number(e.target.value))}
                  className="w-full accent-[#111111] dark:accent-white"
                />
              </label>
            </div>

            {/* Live Concentric Diagram */}
            <div
              className="flex min-h-[220px] items-center justify-center overflow-auto rounded border border-[#E7E7E7] bg-[#F5F5F5] p-4 dark:border-[#262626] dark:bg-[#141414]"
              dir="ltr"
            >
              <div
                style={{ padding: `${boxMargin}px` }}
                className="relative border border-dashed border-[#888888] bg-[#EAEAEA] text-center dark:bg-[#1E1E1E]"
              >
                <span className="block font-mono text-[10px] text-[#555555] dark:text-[#A3A3A3]">
                  margin: {boxMargin}px
                </span>
                <div
                  style={{
                    borderWidth: `${boxBorder}px`,
                    padding: `${boxPadding}px`,
                    width: `${renderedBoxWidth}px`,
                  }}
                  className="mt-1 box-border border-solid border-[#111111] bg-[#D4D4D4] dark:border-white dark:bg-[#2A2A2A]"
                >
                  <span className="block font-mono text-[10px] text-[#111111] dark:text-white">
                    padding: {boxPadding}px · border: {boxBorder}px
                  </span>
                  <div className="mt-1 border border-[#111111] bg-white px-2 py-3 font-mono text-xs font-semibold text-[#111111] dark:border-white dark:bg-[#111111] dark:text-white">
                    content ({contentBoxWidth}px)
                  </div>
                </div>
              </div>
            </div>

            <div
              className="rounded border border-[#E7E7E7] bg-[#FAFAFA] px-3 py-2 font-mono text-xs text-[#111111] dark:border-[#262626] dark:bg-[#141414] dark:text-white"
              dir="ltr"
            >
              Total Rendered Border-Box Width = <strong>{renderedBoxWidth}px</strong>
              {boxSizing === 'content-box'
                ? ` (${boxWidth} + 2×${boxPadding} + 2×${boxBorder})`
                : ` (locked by border-box)`}
            </div>
          </div>

          {/* Specificity Comparator */}
          <div className="space-y-4 rounded border border-[#E7E7E7] bg-white p-5 lg:col-span-6 dark:border-[#262626] dark:bg-[#191919]">
            <h2 className="text-base font-semibold text-[#111111] dark:text-white">
              {t.visualizers.specificityHeading}
            </h2>

            <div className="flex flex-wrap gap-1.5" dir="ltr">
              {[
                ['#nav a', 'header nav ul li a.active'],
                ['.btn.primary', 'button#submit'],
                ['div > p:first-child', '.article p'],
              ].map(([a, b], i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setSelectorA(a);
                    setSelectorB(b);
                  }}
                  className="rounded border border-[#E7E7E7] bg-[#F5F5F5] px-2.5 py-1 font-mono text-[11px] text-[#111111] hover:bg-[#EAEAEA] dark:border-[#333333] dark:bg-[#141414] dark:text-white"
                >
                  {a} vs {b}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2" dir="ltr">
              {(
                [
                  {
                    label: t.visualizers.selectorALabel,
                    val: selectorA,
                    setVal: setSelectorA,
                    tuple: specA,
                    wins: specCmp > 0,
                  },
                  {
                    label: t.visualizers.selectorBLabel,
                    val: selectorB,
                    setVal: setSelectorB,
                    tuple: specB,
                    wins: specCmp < 0,
                  },
                ] as const
              ).map((side, idx) => (
                <div
                  key={idx}
                  className={`rounded border p-4 transition-colors ${
                    side.wins
                      ? 'border-[#111111] bg-[#F5F5F5] dark:border-white dark:bg-[#141414]'
                      : 'border-[#E7E7E7] bg-white dark:border-[#262626] dark:bg-[#191919]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#111111] dark:text-white">
                      {side.label}
                    </span>
                    {side.wins && (
                      <span className="rounded bg-[#111111] px-2 py-0.5 font-mono text-[10px] font-semibold text-white dark:bg-white dark:text-[#111111]">
                        {t.visualizers.winnerLabel}
                      </span>
                    )}
                  </div>
                  <input
                    type="text"
                    value={side.val}
                    onChange={(e) => side.setVal(e.target.value)}
                    className="mt-2 w-full rounded border border-[#E7E7E7] bg-white px-2.5 py-1.5 font-mono text-xs text-[#111111] dark:border-[#333333] dark:bg-[#111111] dark:text-white"
                  />
                  <div className="mt-3 grid grid-cols-3 gap-1.5 text-center font-mono">
                    <div className="rounded border border-[#E7E7E7] bg-white py-1.5 dark:border-[#262626] dark:bg-[#111111]">
                      <div className="text-base font-bold text-[#111111] tabular-nums dark:text-white">
                        {side.tuple[0]}
                      </div>
                      <div className="text-[10px] text-[#777777]">IDs (a)</div>
                    </div>
                    <div className="rounded border border-[#E7E7E7] bg-white py-1.5 dark:border-[#262626] dark:bg-[#111111]">
                      <div className="text-base font-bold text-[#111111] tabular-nums dark:text-white">
                        {side.tuple[1]}
                      </div>
                      <div className="text-[10px] text-[#777777]">Class (b)</div>
                    </div>
                    <div className="rounded border border-[#E7E7E7] bg-white py-1.5 dark:border-[#262626] dark:bg-[#111111]">
                      <div className="text-base font-bold text-[#111111] tabular-nums dark:text-white">
                        {side.tuple[2]}
                      </div>
                      <div className="text-[10px] text-[#777777]">Tag (c)</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded border border-[#E7E7E7] bg-[#FAFAFA] px-4 py-3 text-xs text-[#333333] dark:border-[#262626] dark:bg-[#141414] dark:text-[#D4D4D4]">
              {specCmp === 0
                ? t.visualizers.tieLabel
                : specCmp > 0
                  ? `${t.visualizers.selectorALabel} (${specA.join(', ')}) > ${t.visualizers.selectorBLabel} (${specB.join(', ')})`
                  : `${t.visualizers.selectorBLabel} (${specB.join(', ')}) > ${t.visualizers.selectorALabel} (${specA.join(', ')})`}
            </div>
          </div>
        </div>
      )}

      {/* 2. JS EVENT LOOP STEPPER */}
      {activeVis === 'event-loop' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {EVENT_LOOP_SCENARIOS.map((sc, idx) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => {
                    setAutoPlay(false);
                    setScenarioIdx(idx);
                    setLoopStep(0);
                  }}
                  className={`rounded border px-3 py-1.5 text-xs font-medium transition-colors ${
                    scenarioIdx === idx
                      ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                      : 'border-[#E7E7E7] bg-white text-[#555555] dark:border-[#262626] dark:bg-[#191919] dark:text-[#A3A3A3]'
                  }`}
                >
                  {sc.title[lang]}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setAutoPlay(false);
                  setLoopStep(0);
                }}
                className="inline-flex h-8 items-center gap-1 rounded border border-[#E7E7E7] bg-white px-3 text-xs font-medium text-[#111111] dark:border-[#333333] dark:bg-[#191919] dark:text-white"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>{t.visualizers.resetBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => setAutoPlay((p) => !p)}
                className="inline-flex h-8 items-center gap-1 rounded border border-[#E7E7E7] bg-white px-3 text-xs font-medium text-[#111111] dark:border-[#333333] dark:bg-[#191919] dark:text-white"
              >
                {autoPlay ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                <span>{autoPlay ? t.visualizers.pauseBtn : t.visualizers.playBtn}</span>
              </button>
              <button
                type="button"
                disabled={loopStep >= scenario.steps.length - 1}
                onClick={() => {
                  setAutoPlay(false);
                  setLoopStep((s) => Math.min(scenario.steps.length - 1, s + 1));
                }}
                className="inline-flex h-8 items-center gap-1 rounded bg-[#111111] px-3.5 text-xs font-medium text-white disabled:opacity-45 dark:bg-white dark:text-[#111111]"
              >
                <SkipForward className="h-3 w-3" aria-hidden="true" />
                <span>
                  {t.visualizers.stepBtn} ({loopStep + 1}/{scenario.steps.length})
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Source Trace */}
            <div
              className="overflow-hidden rounded border border-[#E7E7E7] bg-[#111111] p-4 font-mono text-xs text-[#E7E7E7] lg:col-span-5 dark:border-[#262626]"
              dir="ltr"
            >
              {scenario.codeLines.map((ln, idx) => {
                const isActive = currentFrame.line === idx + 1;
                return (
                  <div
                    key={idx}
                    className={`flex items-center gap-3 rounded px-2 py-1.5 transition-colors ${
                      isActive ? 'bg-white font-semibold text-[#111111]' : 'text-[#CCCCCC]'
                    }`}
                  >
                    <span className="w-5 shrink-0 opacity-55 tabular-nums">{idx + 1}</span>
                    <span>{ln}</span>
                  </div>
                );
              })}

              <div className="mt-4 border-t border-[#262626] pt-3 font-sans text-xs leading-relaxed text-[#E7E7E7]">
                {currentFrame.note[lang]}
              </div>
            </div>

            {/* Queues & Stack */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7" dir="ltr">
              {(
                [
                  { label: t.visualizers.callStackLabel, items: currentFrame.callStack },
                  { label: t.visualizers.webApisLabel, items: currentFrame.webApis },
                  { label: t.visualizers.microtasksLabel, items: currentFrame.microtasks },
                  { label: t.visualizers.taskQueueLabel, items: currentFrame.taskQueue },
                ] as const
              ).map((box) => (
                <div
                  key={box.label}
                  className="flex min-h-[110px] flex-col rounded border border-[#E7E7E7] bg-white p-3 dark:border-[#262626] dark:bg-[#191919]"
                >
                  <p className="border-b border-[#E7E7E7] pb-1.5 font-mono text-[11px] font-semibold text-[#777777] dark:border-[#262626] dark:text-[#A3A3A3]">
                    {box.label}
                  </p>
                  <div className="mt-2 flex flex-1 flex-col gap-1.5">
                    {box.items.length === 0 ? (
                      <span className="font-mono text-[11px] text-[#A3A3A3]">empty</span>
                    ) : (
                      box.items.map((it, idx) => (
                        <motion.div
                          key={`${box.label}-${it}-${idx}`}
                          layout
                          transition={SPRING_SNAPPY}
                          className="rounded border border-[#111111] bg-[#F5F5F5] px-2.5 py-1 font-mono text-[11px] text-[#111111] dark:border-white dark:bg-[#141414] dark:text-white"
                        >
                          {it}
                        </motion.div>
                      ))
                    )}
                  </div>
                </div>
              ))}

              <div className="rounded border border-[#E7E7E7] bg-[#111111] p-3 font-mono text-xs text-white sm:col-span-2 dark:border-[#262626]">
                <p className="text-[11px] text-[#A3A3A3]">{t.visualizers.consoleOutputLabel}</p>
                <div className="mt-1.5 space-y-1">
                  {currentFrame.consoleOut.length === 0 ? (
                    <span className="text-[#666666]">—</span>
                  ) : (
                    currentFrame.consoleOut.map((c, i) => (
                      <div key={i} className="text-[#E7E7E7]">
                        &gt; {c}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. HTTP REQUEST / RESPONSE LIFECYCLE */}
      {activeVis === 'http-lifecycle' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 rounded border border-[#E7E7E7] bg-white p-5 lg:col-span-5 dark:border-[#262626] dark:bg-[#191919]">
            <div className="grid grid-cols-3 gap-2" dir="ltr">
              {(['GET', 'POST', 'DELETE'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setHttpMethod(m)}
                  className={`h-8 rounded border font-mono text-xs font-semibold transition-colors ${
                    httpMethod === m
                      ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                      : 'border-[#E7E7E7] text-[#555555] dark:border-[#333333] dark:text-[#A3A3A3]'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>

            <div dir="ltr" className="space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-mono text-[11px] text-[#777777]">Endpoint</label>
                <input
                  type="text"
                  value={httpPath}
                  onChange={(e) => setHttpPath(e.target.value)}
                  className="w-full rounded border border-[#E7E7E7] bg-[#F5F5F5] px-3 py-1.5 font-mono text-[#111111] dark:border-[#333333] dark:bg-[#141414] dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1 block font-mono text-[11px] text-[#777777]">
                  Simulated Server Outcome
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {(['200', '400', '404', '500'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setHttpStatusSim(st)}
                      className={`h-7 rounded border font-mono text-[11px] ${
                        httpStatusSim === st
                          ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                          : 'border-[#E7E7E7] text-[#555555] dark:border-[#333333] dark:text-[#A3A3A3]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {httpMethod === 'POST' && (
                <div>
                  <label className="mb-1 block font-mono text-[11px] text-[#777777]">
                    JSON Request Body
                  </label>
                  <textarea
                    rows={3}
                    value={httpBody}
                    onChange={(e) => setHttpBody(e.target.value)}
                    className="w-full rounded border border-[#E7E7E7] bg-[#111111] p-2.5 font-mono text-xs text-white"
                  />
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={runHttpSimulation}
              className="inline-flex h-9 w-full items-center justify-center gap-2 rounded bg-[#111111] text-xs font-medium text-white hover:bg-[#2B2B2B] dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.visualizers.sendRequestBtn}</span>
            </button>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {httpStages.map((st, idx) => {
              const stepNum = idx + 1;
              const active = httpStage === stepNum;
              const completed = httpStage > stepNum;
              return (
                <div
                  key={stepNum}
                  className={`rounded border p-3.5 transition-colors ${
                    active
                      ? 'border-[#111111] bg-[#F5F5F5] dark:border-white dark:bg-[#191919]'
                      : completed
                        ? 'border-[#111111]/40 bg-white dark:border-white/30 dark:bg-[#191919]'
                        : 'border-[#E7E7E7] bg-white opacity-60 dark:border-[#262626] dark:bg-[#141414]'
                  }`}
                >
                  <p className="text-xs font-semibold text-[#111111] dark:text-white">
                    {st.title[lang]}
                  </p>
                  <p className="mt-1 text-xs text-[#555555] dark:text-[#A3A3A3]">
                    {st.detail[lang]}
                  </p>
                </div>
              );
            })}

            {httpStage >= 4 && (
              <pre
                dir="ltr"
                className="overflow-x-auto rounded border border-[#262626] bg-[#111111] p-3 font-mono text-xs text-[#E7E7E7]"
              >
                {JSON.stringify(
                  Number(effectiveStatus) < 400
                    ? {
                        status: Number(effectiveStatus),
                        ok: true,
                        method: httpMethod,
                        path: httpPath,
                        data: [{ id: 1, title: 'HTML5 Foundations' }],
                      }
                    : {
                        status: Number(effectiveStatus),
                        ok: false,
                        error:
                          effectiveStatus === '400'
                            ? 'Validation failed'
                            : effectiveStatus === '404'
                              ? 'Resource not found'
                              : 'Unexpected database error',
                      },
                  null,
                  2
                )}
              </pre>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
