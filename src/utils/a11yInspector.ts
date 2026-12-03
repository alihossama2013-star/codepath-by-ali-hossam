import { LocalizedText, PlaygroundStarter } from '../data/types';

export type A11ySeverity = 'error' | 'warning' | 'pass';

export interface A11yFinding {
  id: string;
  rule: string;
  severity: A11ySeverity;
  title: LocalizedText;
  detail: LocalizedText;
}

export interface A11yReport {
  errorCount: number;
  warningCount: number;
  passCount: number;
  score: number;
  findings: A11yFinding[];
}

function parseHexColor(raw: string): [number, number, number] | null {
  const s = raw.trim().toLowerCase();
  if (s === 'black') return [0, 0, 0];
  if (s === 'white') return [255, 255, 255];
  const hex = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hex) {
    let h = hex[1];
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    return [
      parseInt(h.slice(0, 2), 16),
      parseInt(h.slice(2, 4), 16),
      parseInt(h.slice(4, 6), 16),
    ];
  }
  const rgb = s.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
  if (rgb) {
    return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
  }
  return null;
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const toLinear = (c: number) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function computeContrastRatio(fg: string, bg: string): number | null {
  const c1 = parseHexColor(fg);
  const c2 = parseHexColor(bg);
  if (!c1 || !c2) return null;
  const l1 = relativeLuminance(c1);
  const l2 = relativeLuminance(c2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

function detectCssContrastIssues(css: string): { selector: string; fg: string; bg: string; ratio: number }[] {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const results: { selector: string; fg: string; bg: string; ratio: number }[] = [];
  const blockRegex = /([^{}]+)\{([^{}]*)\}/g;
  let m: RegExpExecArray | null;
  while ((m = blockRegex.exec(clean)) !== null) {
    const selector = m[1].trim();
    const body = m[2];
    const fgMatch = body.match(/(?:^|;)\s*color\s*:\s*([^;]+)/i);
    const bgMatch = body.match(/(?:^|;)\s*background(?:-color)?\s*:\s*([^;]+)/i);
    if (!fgMatch && !bgMatch) continue;
    const fg = (fgMatch?.[1] || '#111111').trim();
    const bg = (bgMatch?.[1] || '#ffffff').trim();
    const ratio = computeContrastRatio(fg, bg);
    if (ratio !== null && ratio < 4.5) {
      results.push({ selector, fg, bg, ratio });
    }
  }
  return results;
}

export function runA11yInspection(code: PlaygroundStarter): A11yReport {
  const findings: A11yFinding[] = [];
  const html = code.html || '';
  const css = code.css || '';

  if (typeof DOMParser === 'undefined') {
    return { errorCount: 0, warningCount: 0, passCount: 0, score: 100, findings: [] };
  }

  const doc = new DOMParser().parseFromString(html, 'text/html');
  const body = doc.body;
  const trimmedHtml = html.trim();

  // 1. Image alt attribute check
  const imgs = Array.from(doc.querySelectorAll('img'));
  if (imgs.length > 0) {
    const missingAlt = imgs.filter((img) => {
      const hasAlt = img.hasAttribute('alt');
      const altVal = (img.getAttribute('alt') || '').trim();
      const hidden = img.getAttribute('aria-hidden') === 'true';
      return !hasAlt || (!altVal && !hidden);
    });
    if (missingAlt.length > 0) {
      findings.push({
        id: 'img-alt',
        rule: 'img-alt',
        severity: 'error',
        title: {
          en: `${missingAlt.length} <img> element(s) missing descriptive alt text`,
          ar: `${missingAlt.length} صورة تفتقد نصاً بديلاً وصفياً alt`,
        },
        detail: {
          en: 'Add a meaningful alt="..." description (or aria-hidden="true" alt="" for purely decorative icons).',
          ar: 'أضف سمة alt="..." توضح محتوى الصورة لقارئات الشاشة.',
        },
      });
    } else {
      findings.push({
        id: 'img-alt-ok',
        rule: 'img-alt',
        severity: 'pass',
        title: { en: 'All images include accessible alt text', ar: 'جميع الصور تحتوي على سمة alt صالحة' },
        detail: { en: 'Screen readers can describe every image cleanly.', ar: 'كل الصور موصوفة لقارئات الشاشة.' },
      });
    }
  }

  // 2. Form inputs missing paired <label>
  const controls = Array.from(doc.querySelectorAll('input, select, textarea')).filter(
    (el) => (el.getAttribute('type') || '').toLowerCase() !== 'hidden'
  );
  if (controls.length > 0) {
    const labels = Array.from(doc.querySelectorAll('label'));
    const unlabeled = controls.filter((ctrl) => {
      const id = ctrl.getAttribute('id');
      const hasForLabel = Boolean(id && labels.some((l) => l.getAttribute('for') === id));
      const hasParentLabel = Boolean(ctrl.closest('label'));
      const hasAria = Boolean(ctrl.getAttribute('aria-label') || ctrl.getAttribute('aria-labelledby'));
      return !hasForLabel && !hasParentLabel && !hasAria;
    });
    if (unlabeled.length > 0) {
      findings.push({
        id: 'form-label',
        rule: 'label',
        severity: 'error',
        title: {
          en: `${unlabeled.length} form control(s) missing an associated <label>`,
          ar: `${unlabeled.length} حقل إدخال بدون وسم <label> مرتبط`,
        },
        detail: {
          en: 'Pair each <input id="x"> with <label for="x">...</label> or wrap it inside <label>.',
          ar: 'اربط كل حقل بوسم <label for="..."> أو ضع aria-label.',
        },
      });
    } else {
      findings.push({
        id: 'form-label-ok',
        rule: 'label',
        severity: 'pass',
        title: { en: 'All form controls have accessible labels', ar: 'جميع حقول النماذج مرتبطة بتسميات واضحة' },
        detail: { en: 'Labels and inputs are properly associated.', ar: 'الحقول والتسميات مترابطة بشكل سليم.' },
      });
    }
  }

  // 3. Non-semantic clickable elements (<div onclick> / <span onclick>)
  const clickableNonSemantic = Array.from(doc.querySelectorAll('div[onclick], span[onclick], p[onclick]')).filter(
    (el) => el.getAttribute('role') !== 'button'
  );
  if (clickableNonSemantic.length > 0) {
    findings.push({
      id: 'clickable-div',
      rule: 'interactive-element',
      severity: 'error',
      title: {
        en: `${clickableNonSemantic.length} non-semantic clickable <div>/<span> detected`,
        ar: `تم رصد ${clickableNonSemantic.length} عنصر <div>/<span> يستخدم onclick بدلاً من <button>`,
      },
      detail: {
        en: 'Replace clickable divs with native <button type="button"> so keyboard Tab/Enter works automatically.',
        ar: 'استبدل <div> بوسم <button> أصلي لدعم التنقل بلوحة المفاتيح.',
      },
    });
  }

  // 4. Empty buttons or links
  const emptyInteractives = Array.from(doc.querySelectorAll('button, a[href]')).filter((el) => {
    const text = (el.textContent || '').trim();
    const aria = (el.getAttribute('aria-label') || '').trim();
    const imgAlt = el.querySelector('img[alt]:not([alt=""])');
    return !text && !aria && !imgAlt;
  });
  if (emptyInteractives.length > 0) {
    findings.push({
      id: 'empty-interactive',
      rule: 'button-name',
      severity: 'error',
      title: {
        en: `${emptyInteractives.length} button or link has no accessible name`,
        ar: `${emptyInteractives.length} زر أو رابط لا يحتوي على نص واضح`,
      },
      detail: {
        en: 'Add visible text or an aria-label="..." so screen readers announce the action.',
        ar: 'أضف نصاً مرئياً أو سمة aria-label للزر أو الرابط.',
      },
    });
  }

  // 5. Landmark (<main>) & Heading Hierarchy
  if (trimmedHtml.length > 0) {
    const hasMain = Boolean(doc.querySelector('main'));
    const headings = Array.from(body?.querySelectorAll('h1, h2, h3, h4, h5, h6') || []);
    if (!hasMain) {
      findings.push({
        id: 'missing-main',
        rule: 'landmark-one-main',
        severity: 'warning',
        title: { en: 'No <main> landmark found in HTML', ar: 'لا يوجد معلم <main> في المستند' },
        detail: {
          en: 'Wrap primary page content inside a <main> landmark for assistive navigation.',
          ar: 'استخدم وسم <main> لتحديد المحتوى الرئيسي في الصفحة.',
        },
      });
    } else {
      findings.push({
        id: 'main-ok',
        rule: 'landmark-one-main',
        severity: 'pass',
        title: { en: 'Semantic <main> landmark present', ar: 'المعلم الدلالي <main> موجود' },
        detail: { en: 'Primary content region is clearly marked.', ar: 'المحتوى الرئيسي محدد دلالياً.' },
      });
    }

    if (headings.length > 0) {
      let skipped = false;
      let prevLevel = 0;
      for (const h of headings) {
        const level = Number(h.tagName.slice(1));
        if (prevLevel > 0 && level - prevLevel > 1) skipped = true;
        if (prevLevel === 0 && level > 2) skipped = true;
        prevLevel = level;
      }
      if (skipped) {
        findings.push({
          id: 'heading-order',
          rule: 'heading-order',
          severity: 'warning',
          title: { en: 'Skipped heading hierarchy detected', ar: 'تم رصد قفزة في تسلسل العناوين' },
          detail: {
            en: 'Descend headings sequentially (e.g. <h1> -> <h2> -> <h3>) without skipping levels.',
            ar: 'تدرّج بالعناوين بالتسلسل (<h1> ثم <h2> ثم <h3>) دون تخطي.',
          },
        });
      }
    }
  }

  // 6. Full-document meta checks (lang + viewport)
  if (/<!doctype|<html[\s>]/i.test(html)) {
    if (!/<html[^>]*\blang\s*=/i.test(html)) {
      findings.push({
        id: 'html-lang',
        rule: 'html-has-lang',
        severity: 'warning',
        title: { en: '<html> element is missing lang attribute', ar: 'وسم <html> يفتقد سمة lang' },
        detail: {
          en: 'Add lang="en" or lang="ar" on <html> for screen reader pronunciation.',
          ar: 'أضف lang="ar" أو lang="en" على وسم <html>.',
        },
      });
    }
    if (!doc.querySelector('meta[name="viewport"]')) {
      findings.push({
        id: 'meta-viewport',
        rule: 'meta-viewport',
        severity: 'warning',
        title: { en: 'Missing responsive viewport <meta> tag', ar: 'وسم viewport مفقود من الرأس' },
        detail: {
          en: 'Include <meta name="viewport" content="width=device-width, initial-scale=1.0" /> inside <head>.',
          ar: 'أضف <meta name="viewport"> لضمان التجاوب على الهواتف.',
        },
      });
    }
  }

  // 7. CSS WCAG contrast check
  const lowContrasts = detectCssContrastIssues(css);
  if (lowContrasts.length > 0) {
    for (const issue of lowContrasts.slice(0, 3)) {
      findings.push({
        id: `contrast-${issue.selector}`,
        rule: 'color-contrast',
        severity: 'error',
        title: {
          en: `Low contrast (${issue.ratio}:1) on "${issue.selector}"`,
          ar: `تباين ألوان منخفض (${issue.ratio}:1) في "${issue.selector}"`,
        },
        detail: {
          en: `${issue.fg} on ${issue.bg} falls below the WCAG AA 4.5:1 threshold.`,
          ar: `اللون ${issue.fg} على خلفية ${issue.bg} أقل من معيار WCAG AA (4.5:1).`,
        },
      });
    }
  } else if (/(^|;|\s)color\s*:/i.test(css)) {
    findings.push({
      id: 'contrast-ok',
      rule: 'color-contrast',
      severity: 'pass',
      title: { en: 'Detected CSS color pairs meet >= 4.5:1 contrast', ar: 'ألوان CSS المقروءة تحقق تباين >= 4.5:1' },
      detail: { en: 'Text and background contrast ratio is accessible.', ar: 'نسبة التباين كافية ومريحة للقراءة.' },
    });
  }

  // 8. CSS focus suppression check
  if (/outline\s*:\s*(none|0)\b/i.test(css) && !/:focus-visible\b/i.test(css)) {
    findings.push({
      id: 'focus-outline',
      rule: 'focus-visible',
      severity: 'warning',
      title: { en: 'outline: none without :focus-visible replacement', ar: 'تم إخفاء outline بدون بديل :focus-visible' },
      detail: {
        en: 'Provide a :focus-visible outline style so keyboard users can see focus position.',
        ar: 'أضف نمطاً واضحاً لحالة :focus-visible لدعم التنقل بلوحة المفاتيح.',
      },
    });
  }

  const errorCount = findings.filter((f) => f.severity === 'error').length;
  const warningCount = findings.filter((f) => f.severity === 'warning').length;
  const passCount = findings.filter((f) => f.severity === 'pass').length;
  const rawScore = 100 - errorCount * 22 - warningCount * 8;
  const score = trimmedHtml.length === 0 && css.trim().length === 0 ? 100 : Math.max(0, Math.min(100, rawScore));

  return { errorCount, warningCount, passCount, score, findings };
}
