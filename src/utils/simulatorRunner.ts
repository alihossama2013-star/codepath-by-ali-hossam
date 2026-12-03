import { PlaygroundStarter } from '../data/types';

export interface ParsedHeadInfo {
  hasDoctype: boolean;
  htmlAttrs: string;
  title: string;
  metas: string[];
  links: string[];
  bases: string[];
}

export const BASE_SIMULATOR_CSS = `
*, *::before, *::after { box-sizing: border-box; }
body {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  margin: 0;
  padding: 16px 20px;
  line-height: 1.6;
  color: #111111;
  background: #ffffff;
  font-size: 14px;
}
h1, h2, h3, h4, h5, h6 { margin: 0 0 8px; line-height: 1.3; }
p { margin: 0 0 10px; }
ul, ol, dl { margin: 6px 0 10px; padding-inline-start: 20px; }
table { border-collapse: collapse; width: 100%; margin: 8px 0; font-size: 13px; }
th, td { border: 1px solid #d4d4d4; padding: 6px 10px; text-align: left; }
th { background: #f5f5f5; font-weight: 600; }
pre, code, kbd, samp, var { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
pre {
  background: #f5f5f5;
  padding: 10px 12px;
  border: 1px solid #e7e7e7;
  border-radius: 4px;
  overflow-x: auto;
  margin: 8px 0;
  font-size: 12.5px;
}
kbd {
  border: 1px solid #cccccc;
  background: #f5f5f5;
  border-radius: 3px;
  padding: 1px 5px;
  font-size: 12px;
}
mark { background: #fef08a; padding: 0 3px; }
blockquote {
  border-left: 3px solid #111111;
  margin: 8px 0;
  padding: 4px 12px;
  color: #444444;
}
button {
  cursor: pointer;
  font-family: inherit;
  font-size: 13px;
  padding: 6px 12px;
  border: 1px solid #111111;
  background: #111111;
  color: #ffffff;
  border-radius: 4px;
}
button:hover { background: #2b2b2b; }
input, select, textarea {
  font-family: inherit;
  font-size: 13px;
  padding: 5px 8px;
  border: 1px solid #cccccc;
  border-radius: 4px;
  background: #ffffff;
  color: #111111;
}
fieldset { border: 1px solid #d4d4d4; border-radius: 4px; padding: 10px 14px; }
details { border: 1px solid #e7e7e7; border-radius: 4px; padding: 8px 12px; }
summary { cursor: pointer; font-weight: 600; }
dialog[open] {
  border: 1px solid #111111;
  border-radius: 4px;
  padding: 12px 16px;
  position: static;
  margin: 8px 0;
}
a { color: #111111; text-decoration: underline; }
hr { border: 0; border-top: 1px solid #e7e7e7; margin: 12px 0; }
img, video, audio { max-width: 100%; }
`;

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function escapeScriptClose(jsCode: string): string {
  return jsCode.replace(/<\/(script)/gi, '<\\/$1');
}

export function extractTitleFromHtml(html: string): string {
  const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return match ? match[1].replace(/\s+/g, ' ').trim() : '';
}

export function parseHeadMetadata(html: string): ParsedHeadInfo {
  const hasDoctype = /<!doctype\s+html/i.test(html);
  const htmlAttrMatch = html.match(/<html([^>]*)>/i);
  const htmlAttrs = htmlAttrMatch ? htmlAttrMatch[1].trim() : '';
  const title = extractTitleFromHtml(html);

  const metas: string[] = [];
  const metaRegex = /<meta\s+([^>]+?)\s*\/?>/gi;
  let m: RegExpExecArray | null;
  while ((m = metaRegex.exec(html)) !== null) {
    metas.push(`<meta ${m[1].trim()}>`);
  }

  const links: string[] = [];
  const linkRegex = /<link\s+([^>]+?)\s*\/?>/gi;
  while ((m = linkRegex.exec(html)) !== null) {
    links.push(`<link ${m[1].trim()}>`);
  }

  const bases: string[] = [];
  const baseRegex = /<base\s+([^>]+?)\s*\/?>/gi;
  while ((m = baseRegex.exec(html)) !== null) {
    bases.push(`<base ${m[1].trim()}>`);
  }

  return { hasDoctype, htmlAttrs, title, metas, links, bases };
}

export function hasVisibleBodyContent(html: string): boolean {
  const stripped = html
    .replace(/<!doctype[^>]*>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<head[\s\S]*?<\/head>/gi, '')
    .replace(/<(title|meta|link|base|style|script)[\s\S]*?(?:\/>|<\/\1>)/gi, '')
    .replace(/<\/?(html|head|body)[^>]*>/gi, '')
    .trim();
  return stripped.length > 0;
}

export function renderMetadataPreviewHtml(info: ParsedHeadInfo, headingLabel: string): string {
  const rows: { key: string; value: string }[] = [];
  if (info.hasDoctype) rows.push({ key: '<!DOCTYPE>', value: 'html (HTML5 Standards Mode)' });
  if (info.htmlAttrs) rows.push({ key: '<html>', value: info.htmlAttrs });
  if (info.title) rows.push({ key: '<title>', value: info.title });
  info.metas.forEach((meta, i) => rows.push({ key: `<meta #${i + 1}>`, value: meta }));
  info.links.forEach((lnk, i) => rows.push({ key: `<link #${i + 1}>`, value: lnk }));
  info.bases.forEach((bs, i) => rows.push({ key: `<base #${i + 1}>`, value: bs }));

  if (rows.length === 0) {
    return `<div style="border:1px solid #e7e7e7;border-radius:4px;padding:12px 14px;background:#fafafa;font-size:13px;color:#555555;">
      ${escapeHtml(headingLabel)}: Document structure parsed successfully.
    </div>`;
  }

  return `<div style="border:1px solid #e7e7e7;border-radius:4px;background:#fafafa;overflow:hidden;">
    <div style="padding:8px 12px;border-bottom:1px solid #e7e7e7;background:#f5f5f5;font-size:11px;font-weight:600;color:#555555;">
      ${escapeHtml(headingLabel)}
    </div>
    <div style="padding:10px 12px;display:flex;flex-direction:column;gap:6px;font-family:ui-monospace,monospace;font-size:12px;">
      ${rows
        .map(
          (r) =>
            `<div style="display:flex;gap:10px;align-items:baseline;"><span style="color:#777777;min-width:96px;flex-shrink:0;">${escapeHtml(
              r.key
            )}</span><span style="color:#111111;word-break:break-word;">${escapeHtml(
              r.value
            )}</span></div>`
        )
        .join('')}
    </div>
  </div>`;
}

/**
 * Strips top-level TypeScript interfaces, type aliases, generic call args, and param/return annotations
 * cleanly while preserving strings and JavaScript/JSX semantics.
 */
function stripParamsList(paramsInner: string): string {
  // Split top-level comma-separated parameters while respecting nested (), [], {}, <>, and strings
  const parts: string[] = [];
  let cur = '';
  let paren = 0;
  let bracket = 0;
  let brace = 0;
  let angle = 0;
  let inStr: string | null = null;

  for (let i = 0; i < paramsInner.length; i++) {
    const ch = paramsInner[i];
    if (inStr) {
      cur += ch;
      if (ch === '\\' && i + 1 < paramsInner.length) {
        cur += paramsInner[++i];
      } else if (ch === inStr) {
        inStr = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      inStr = ch;
      cur += ch;
      continue;
    }
    if (ch === '(') paren++;
    else if (ch === ')') paren = Math.max(0, paren - 1);
    else if (ch === '[') bracket++;
    else if (ch === ']') bracket = Math.max(0, bracket - 1);
    else if (ch === '{') brace++;
    else if (ch === '}') brace = Math.max(0, brace - 1);
    else if (ch === '<') angle++;
    else if (ch === '>' && paramsInner[i - 1] !== '=') angle = Math.max(0, angle - 1);
    else if (ch === ',' && paren === 0 && bracket === 0 && brace === 0 && angle === 0) {
      parts.push(cur);
      cur = '';
      continue;
    }
    cur += ch;
  }
  if (cur.length > 0) parts.push(cur);

  return parts
    .map((part) => {
      // Find top-level ':' (type annotation) or '=' (default value) outside braces/brackets/strings
      let p = 0;
      let br = 0;
      let bc = 0;
      let ang = 0;
      let str: string | null = null;
      let colonIdx = -1;
      let eqIdx = -1;

      for (let i = 0; i < part.length; i++) {
        const c = part[i];
        if (str) {
          if (c === '\\') i++;
          else if (c === str) str = null;
          continue;
        }
        if (c === '"' || c === "'" || c === '`') {
          str = c;
          continue;
        }
        if (c === '(') p++;
        else if (c === ')') p = Math.max(0, p - 1);
        else if (c === '[') br++;
        else if (c === ']') br = Math.max(0, br - 1);
        else if (c === '{') bc++;
        else if (c === '}') bc = Math.max(0, bc - 1);
        else if (c === '<') ang++;
        else if (c === '>') ang = Math.max(0, ang - 1);
        else if (p === 0 && br === 0 && bc === 0 && ang === 0) {
          if (c === ':' && colonIdx === -1) colonIdx = i;
          else if (c === '=' && eqIdx === -1) eqIdx = i;
        }
      }

      if (colonIdx !== -1 && (eqIdx === -1 || colonIdx < eqIdx)) {
        const beforeColon = part.slice(0, colonIdx).replace(/\?\s*$/, '');
        const afterDefault = eqIdx !== -1 ? ' ' + part.slice(eqIdx) : '';
        return beforeColon + afterDefault;
      }
      return part;
    })
    .join(',');
}

function stripFunctionParamTypes(code: string): string {
  let out = '';
  let i = 0;
  let inStr: string | null = null;

  while (i < code.length) {
    const ch = code[i];
    if (inStr) {
      out += ch;
      if (ch === '\\' && i + 1 < code.length) {
        out += code[++i];
      } else if (ch === inStr) {
        inStr = null;
      }
      i++;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      inStr = ch;
      out += ch;
      i++;
      continue;
    }

    if (ch === '(') {
      // Find matching ')'
      let depth = 1;
      let j = i + 1;
      let s: string | null = null;
      while (j < code.length && depth > 0) {
        const c = code[j];
        if (s) {
          if (c === '\\') j++;
          else if (c === s) s = null;
        } else {
          if (c === '"' || c === "'" || c === '`') s = c;
          else if (c === '(') depth++;
          else if (c === ')') depth--;
        }
        j++;
      }

      if (depth === 0) {
        const inner = code.slice(i + 1, j - 1);
        const beforeTrim = out.trimEnd();
        const isNamedFn = /\bfunction(?:\s+[A-Za-z_$]\w*(?:<[^>\n]+>)?)?\s*$/.test(beforeTrim);
        const afterSlice = code.slice(j);
        const isArrowFollow = /^\s*(?::\s*[A-Za-z_$\{\[][^\n=>{]*?)?\s*=>/.test(afterSlice);
        const isFnDeclBody = isNamedFn && /^\s*(?::\s*[A-Za-z_$\{\[][^\n{]*?)?\s*\{/.test(afterSlice);

        if (isArrowFollow || isFnDeclBody) {
          out += '(' + stripParamsList(inner) + ')';
          i = j;
          continue;
        }
      }
    }

    out += ch;
    i++;
  }

  return out;
}

function stripVariableTypeAnnotations(code: string): string {
  let out = '';
  let i = 0;
  let inStr: string | null = null;

  while (i < code.length) {
    const ch = code[i];
    if (inStr) {
      out += ch;
      if (ch === '\\' && i + 1 < code.length) {
        out += code[++i];
      } else if (ch === inStr) {
        inStr = null;
      }
      i++;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      inStr = ch;
      out += ch;
      i++;
      continue;
    }
    if (ch === '/' && code[i + 1] === '/') {
      const nl = code.indexOf('\n', i);
      const end = nl === -1 ? code.length : nl + 1;
      out += code.slice(i, end);
      i = end;
      continue;
    }
    if (ch === '/' && code[i + 1] === '*') {
      const end = code.indexOf('*/', i + 2);
      const stop = end === -1 ? code.length : end + 2;
      out += code.slice(i, stop);
      i = stop;
      continue;
    }

    const slice = code.slice(i);
    const declMatch = slice.match(/^(const|let|var)(\s+)([A-Za-z_$][\w$]*)(\s*):/);
    const prevChar = i > 0 ? code[i - 1] : '';
    if (declMatch && !/[A-Za-z0-9_$]/.test(prevChar)) {
      out += declMatch[1] + declMatch[2] + declMatch[3];
      let k = i + declMatch[0].length;
      let paren = 0;
      let brace = 0;
      let bracket = 0;
      let angle = 0;
      let s: string | null = null;
      let foundEnd = -1;
      while (k < code.length) {
        const c = code[k];
        if (s) {
          if (c === '\\') k++;
          else if (c === s) s = null;
        } else {
          if (c === '"' || c === "'" || c === '`') s = c;
          else if (c === '(') paren++;
          else if (c === ')' && paren > 0) paren--;
          else if (c === '{') brace++;
          else if (c === '}' && brace > 0) brace--;
          else if (c === '[') bracket++;
          else if (c === ']' && bracket > 0) bracket--;
          else if (c === '<') angle++;
          else if (c === '>' && angle > 0 && code[k - 1] !== '=') angle--;
          else if (paren === 0 && brace === 0 && bracket === 0 && angle === 0) {
            if (c === '=' && code[k + 1] !== '>') {
              foundEnd = k;
              break;
            }
            if (c === ';') {
              foundEnd = k;
              break;
            }
            if (c === '\n') {
              foundEnd = k;
              break;
            }
          }
        }
        k++;
      }
      if (foundEnd !== -1) {
        if (code[foundEnd] === '=') out += ' ';
        i = foundEnd;
        continue;
      }
    }

    out += ch;
    i++;
  }
  return out;
}

function stripTypeScriptAnnotations(source: string): string {
  let code = source
    .replace(/\bexport\s+default\s+/g, '')
    .replace(/\bexport\s+/g, '')
    .replace(/\bimport\s+[\s\S]*?(?:;|(?=\n(?:const|let|var|function|interface|type|class|\/\*|\/\/|$)))/g, '');

  // Strip `interface Name { ... }` blocks (with nested braces)
  code = code.replace(/\binterface\s+[A-Za-z_]\w*(?:\s+extends\s+[^{]+)?\s*\{[\s\S]*?\}/g, '');
  // Strip `type Name = ...;` declarations
  code = code.replace(/\btype\s+[A-Za-z_]\w*(?:<[^>]+>)?\s*=\s*(?:\{[\s\S]*?\}|[^;\n]+);?/g, '');
  // Strip generic call parameters on hooks e.g. useState<string>(''), useRef<HTMLInputElement | null>(null)
  code = code.replace(/\b(useState|useRef|useMemo|useCallback|useReducer|Array)<[^()>\n]+>(?=\s*\()/g, '$1');
  // Strip parameter type annotations ONLY inside function/arrow parameter lists
  code = stripFunctionParamTypes(code);
  // Strip typed variable declarations e.g. const x: number = 1;
  code = stripVariableTypeAnnotations(code);
  // Strip `: React.FC<Props>` or `: JSX.Element` / `: ReactNode` on variable/function signatures
  code = code.replace(/\)\s*:\s*[A-Za-z_][\w.<>\[\]\s|]*(?=\s*\{|\s*=>)/g, ')');
  // Strip `as Type` assertions
  code = code.replace(/\s+as\s+(?:const|[A-Za-z_]\w*(?:<[^>]+>)?(?:\[\])?)/g, '');

  return code;
}

/**
 * Deterministic offline TSX/JSX -> h() compiler supporting fragments (<>...</>),
 * nested components, props, style objects, ternary expressions, and .map() arrow returns.
 */
export function compileSimpleTsxToJs(source: string): { js: string; componentName: string | null } {
  const defaultExportMatch =
    source.match(/\bexport\s+default\s+function\s+([A-Z]\w*)\s*\(/) ??
    source.match(/\bexport\s+default\s+([A-Z]\w*)\b/);
  const code = stripTypeScriptAnnotations(source);

  const hasAppFn = /\bfunction\s+App\s*\(/.test(code) || /\b(?:const|let|var)\s+App\s*=/.test(code);
  const fnMatch = code.match(/function\s+([A-Z]\w*)\s*\(/);
  const arrowMatch = code.match(/(?:const|let)\s+([A-Z]\w*)\s*=/);
  const componentName = defaultExportMatch
    ? defaultExportMatch[1]
    : hasAppFn
      ? 'App'
      : fnMatch
        ? fnMatch[1]
        : arrowMatch
          ? arrowMatch[1]
          : null;

  const isJsxStarter = (input: string, pos: number, emittedBefore: string): boolean => {
    if (input[pos] !== '<') return false;
    const next = input[pos + 1] ?? '';
    const isFragment = next === '>';
    const isTag = /[a-zA-Z]/.test(next);
    if (!isFragment && !isTag) return false;

    const trimmed = emittedBefore.trimEnd();
    const prevChar = trimmed.slice(-1);
    const endsWithArrow = trimmed.endsWith('=>');
    const prevWordMatch = trimmed.match(/([a-zA-Z0-9_$]+)$/);
    const prevWord = prevWordMatch ? prevWordMatch[1] : '';

    return (
      !prevChar ||
      endsWithArrow ||
      ['(', '=', ':', ',', '[', '?', ';', '&', '|', '!', '{'].includes(prevChar) ||
      prevWord === 'return'
    );
  };

  const findMatchingBrace = (input: string, start: number): number => {
    let depth = 1;
    let idx = start;
    let inStr: string | null = null;
    while (idx < input.length && depth > 0) {
      const ch = input[idx];
      if (inStr) {
        if (ch === '\\') {
          idx += 2;
          continue;
        }
        if (ch === inStr) inStr = null;
      } else {
        if (ch === '"' || ch === "'" || ch === '`') inStr = ch;
        else if (ch === '{') depth++;
        else if (ch === '}') depth--;
      }
      idx++;
    }
    return idx - 1;
  };

  const parseSegment = (input: string, start = 0): string => {
    let i = start;
    const len = input.length;

    const parseElement = (): string => {
      i++; // skip '<'
      let tag = '';
      if (input[i] === '>') {
        // React Fragment <>...</>
        tag = 'Fragment';
      } else {
        while (i < len && /[a-zA-Z0-9_.-]/.test(input[i])) {
          tag += input[i++];
        }
      }

      const propsParts: string[] = [];
      if (tag !== 'Fragment') {
        while (i < len) {
          while (i < len && /\s/.test(input[i])) i++;
          if (input.slice(i, i + 2) === '/>') {
            i += 2;
            const propsObj = propsParts.length > 0 ? `{${propsParts.join(',')}}` : 'null';
            const tagExpr = /^[A-Z]/.test(tag) ? tag : JSON.stringify(tag);
            return `h(${tagExpr},${propsObj})`;
          }
          if (input[i] === '>') {
            i++;
            break;
          }
          if (input.slice(i, i + 4) === '{...') {
            const end = findMatchingBrace(input, i + 1);
            const spreadExpr = input.slice(i + 1, end).trim();
            i = end + 1;
            propsParts.push(spreadExpr);
            continue;
          }
          let attrName = '';
          while (i < len && /[a-zA-Z0-9_-]/.test(input[i])) {
            attrName += input[i++];
          }
          while (i < len && /\s/.test(input[i])) i++;
          if (input[i] === '=') {
            i++;
            while (i < len && /\s/.test(input[i])) i++;
            if (input[i] === '"' || input[i] === "'") {
              const q = input[i++];
              let val = '';
              while (i < len && input[i] !== q) val += input[i++];
              i++;
              propsParts.push(`${JSON.stringify(attrName)}:${JSON.stringify(val)}`);
            } else if (input[i] === '{') {
              const end = findMatchingBrace(input, i + 1);
              const expr = input.slice(i + 1, end);
              i = end + 1;
              propsParts.push(`${JSON.stringify(attrName)}:${parseSegment(expr, 0)}`);
            }
          } else if (attrName) {
            propsParts.push(`${JSON.stringify(attrName)}:true`);
          } else {
            i++;
          }
        }
      } else {
        i++; // skip '>' of <>
      }

      const children: string[] = [];
      while (i < len) {
        if (input.slice(i, i + 2) === '</') {
          while (i < len && input[i] !== '>') i++;
          i++;
          break;
        }
        if (input[i] === '<' && (input[i + 1] === '>' || /[a-zA-Z]/.test(input[i + 1] ?? ''))) {
          children.push(parseElement());
          continue;
        }
        if (input[i] === '{') {
          const end = findMatchingBrace(input, i + 1);
          const expr = input.slice(i + 1, end).trim();
          i = end + 1;
          if (expr && !expr.startsWith('/*')) {
            children.push(parseSegment(expr, 0));
          }
          continue;
        }
        let rawText = '';
        while (i < len && input[i] !== '<' && input[i] !== '{') {
          rawText += input[i++];
        }
        const collapsed = rawText.replace(/\s+/g, ' ');
        if (collapsed.trim()) {
          children.push(JSON.stringify(collapsed));
        }
      }

      const propsObj = propsParts.length > 0 ? `{${propsParts.join(',')}}` : 'null';
      const tagExpr = /^[A-Z]/.test(tag) || tag === 'Fragment' ? tag : JSON.stringify(tag);
      const args = [tagExpr, propsObj, ...children].join(',');
      return `h(${args})`;
    };

    let result = '';
    let inStr: string | null = null;
    while (i < len) {
      const ch = input[i];
      if (inStr) {
        result += ch;
        if (ch === '\\' && i + 1 < len) {
          result += input[i + 1];
          i += 2;
          continue;
        }
        if (ch === inStr) inStr = null;
        i++;
        continue;
      }
      if (ch === '/' && input[i + 1] === '/') {
        while (i < len && input[i] !== '\n') result += input[i++];
        continue;
      }
      if (ch === '/' && input[i + 1] === '*') {
        while (i < len && !(input[i] === '*' && input[i + 1] === '/')) result += input[i++];
        if (i + 1 < len) {
          result += '*/';
          i += 2;
        }
        continue;
      }
      if (ch === '"' || ch === "'" || ch === '`') {
        inStr = ch;
        result += ch;
        i++;
        continue;
      }
      if (isJsxStarter(input, i, result)) {
        result += parseElement();
        continue;
      }
      result += ch;
      i++;
    }
    return result;
  };

  return { js: parseSegment(code, 0), componentName };
}

/**
 * In-browser deterministic SQL Engine + db.query helper injected into SQL/Backend simulator frames.
 */
const SQL_RUNTIME_SCRIPT = `
(function() {
  var defaultTables = {
    users: {
      columns: ['id', 'name', 'role', 'active'],
      rows: [
        { id: 1, name: 'Ali Hassan', role: 'student', active: 1 },
        { id: 2, name: 'Sara Nabil', role: 'mentor', active: 1 },
        { id: 3, name: 'Omar Tarek', role: 'student', active: 0 }
      ]
    },
    courses: {
      columns: ['id', 'title', 'track', 'lessons'],
      rows: [
        { id: 1, title: 'HTML5 Foundations', track: 'html', lessons: 42 },
        { id: 2, title: 'CSS3 Systems', track: 'css', lessons: 16 },
        { id: 3, title: 'JavaScript Core', track: 'javascript', lessons: 16 },
        { id: 4, title: 'React & TypeScript', track: 'react', lessons: 16 }
      ]
    },
    enrollments: {
      columns: ['id', 'user_id', 'course_id', 'score'],
      rows: [
        { id: 1, user_id: 1, course_id: 1, score: 92 },
        { id: 2, user_id: 1, course_id: 2, score: 88 },
        { id: 3, user_id: 2, course_id: 3, score: 95 },
        { id: 4, user_id: 3, course_id: 1, score: 76 }
      ]
    }
  };

  var dbState = JSON.parse(JSON.stringify(defaultTables));

  function splitCsv(str) {
    var out = [], cur = '', inQ = null, depth = 0;
    for (var i = 0; i < str.length; i++) {
      var ch = str[i];
      if (inQ) {
        if (ch === "\\\\" && i + 1 < str.length) { cur += ch + str[++i]; continue; }
        if (ch === inQ) inQ = null;
        cur += ch;
      } else {
        if (ch === "'" || ch === '"') inQ = ch;
        else if (ch === '(') depth++;
        else if (ch === ')') depth = Math.max(0, depth - 1);
        else if (ch === ',' && depth === 0) { out.push(cur.trim()); cur = ''; continue; }
        cur += ch;
      }
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  function parseLiteral(raw) {
    var s = raw.trim();
    if (/^null$/i.test(s)) return null;
    if (/^true$/i.test(s)) return true;
    if (/^false$/i.test(s)) return false;
    if ((s.startsWith("'") && s.endsWith("'")) || (s.startsWith('"') && s.endsWith('"'))) {
      return s.slice(1, -1);
    }
    if (/^-?\\d+(\\.\\d+)?$/.test(s)) return Number(s);
    return s;
  }

  function resolveField(row, expr) {
    var key = expr.trim();
    if (key in row) return row[key];
    var dotIdx = key.indexOf('.');
    if (dotIdx >= 0) {
      var shortKey = key.slice(dotIdx + 1);
      if (shortKey in row) return row[shortKey];
    }
    var lower = key.toLowerCase();
    var matched = Object.keys(row).find(function(k) { return k.toLowerCase() === lower; });
    return matched ? row[matched] : undefined;
  }

  function evalCondition(row, condStr) {
    if (!condStr || !condStr.trim()) return true;
    var orParts = condStr.split(/\\s+OR\\s+/i);
    return orParts.some(function(orExpr) {
      var andParts = orExpr.split(/\\s+AND\\s+/i);
      return andParts.every(function(term) {
        var t = term.trim().replace(/^\\((.*)\\)$/, '$1').trim();
        var mIsNull = t.match(/^([\\w.]+)\\s+IS\\s+(NOT\\s+)?NULL$/i);
        if (mIsNull) {
          var v = resolveField(row, mIsNull[1]);
          return mIsNull[2] ? v !== null && v !== undefined : v === null || v === undefined;
        }
        var mLike = t.match(/^([\\w.]+)\\s+I?LIKE\\s+(['"][\\s\\S]*['"])$/i);
        if (mLike) {
          var val = String(resolveField(row, mLike[1]) || '');
          var pattern = parseLiteral(mLike[2]).replace(/[-/\\\\^$*+?.()|[\\]{}]/g, '\\\\$&').replace(/%/g, '.*').replace(/_/g, '.');
          return new RegExp('^' + pattern + '$', 'i').test(val);
        }
        var mCmp = t.match(/^([\\w.]+)\\s*(=|!=|<>|>=|<=|>|<)\\s*([\\s\\S]+)$/);
        if (!mCmp) return true;
        var left = resolveField(row, mCmp[1]);
        var op = mCmp[2];
        var right = parseLiteral(mCmp[3]);
        if (op === '=') return String(left) === String(right) || left == right;
        if (op === '!=' || op === '<>') return String(left) !== String(right);
        var nL = Number(left), nR = Number(right);
        if (op === '>') return nL > nR;
        if (op === '<') return nL < nR;
        if (op === '>=') return nL >= nR;
        if (op === '<=') return nL <= nR;
        return true;
      });
    });
  }

  function executeSingleSql(rawStmt, params) {
    var stmt = rawStmt.trim().replace(/;+$/, '').trim();
    if (!stmt) return null;
    if (Array.isArray(params) && params.length) {
      stmt = stmt.replace(/\\$(\\d+)/g, function(_, num) {
        var idx = Number(num) - 1;
        var val = params[idx];
        if (val === null || val === undefined) return 'NULL';
        if (typeof val === 'number' || typeof val === 'boolean') return String(val);
        return "'" + String(val).replace(/'/g, "''") + "'";
      });
    }

    // CREATE TABLE
    var createMatch = stmt.match(/^CREATE\\s+TABLE\\s+(?:IF\\s+NOT\\s+EXISTS\\s+)?([a-zA-Z_]\\w*)\\s*\\(([\\s\\S]+)\\)$/i);
    if (createMatch) {
      var tbl = createMatch[1].toLowerCase();
      var defs = splitCsv(createMatch[2]).filter(function(d) {
        return !/^(PRIMARY\\s+KEY|FOREIGN\\s+KEY|UNIQUE|CONSTRAINT|CHECK)\\b/i.test(d);
      });
      var cols = defs.map(function(d) { return d.trim().split(/\\s+/)[0].replace(/["\`]/g, ''); });
      dbState[tbl] = { columns: cols, rows: [] };
      return { type: 'ddl', message: 'Table "' + tbl + '" created (' + cols.join(', ') + ')', rows: [] };
    }

    // INSERT INTO
    var insertMatch = stmt.match(/^INSERT\\s+INTO\\s+([a-zA-Z_]\\w*)(?:\\s*\\(([^)]+)\\))?\\s+VALUES\\s*([\\s\\S]+)$/i);
    if (insertMatch) {
      var tblName = insertMatch[1].toLowerCase();
      if (!dbState[tblName]) throw new Error('Table "' + tblName + '" does not exist');
      var tblObj = dbState[tblName];
      var colList = insertMatch[2]
        ? splitCsv(insertMatch[2]).map(function(c) { return c.replace(/["\`]/g, ''); })
        : tblObj.columns;
      var tupleMatches = insertMatch[3].match(/\\(([^)]+)\\)/g) || [];
      var inserted = 0;
      tupleMatches.forEach(function(tup) {
        var vals = splitCsv(tup.slice(1, -1)).map(parseLiteral);
        var row = {};
        tblObj.columns.forEach(function(c) { row[c] = null; });
        colList.forEach(function(c, idx) { row[c] = idx < vals.length ? vals[idx] : null; });
        if (('id' in row) && (row.id === null || row.id === undefined)) {
          row.id = tblObj.rows.length + 1;
        }
        tblObj.rows.push(row);
        inserted++;
      });
      return { type: 'dml', message: 'Inserted ' + inserted + ' row(s) into "' + tblName + '"', rows: [] };
    }

    // UPDATE
    var updateMatch = stmt.match(/^UPDATE\\s+([a-zA-Z_]\\w*)\\s+SET\\s+([\\s\\S]+?)(?:\\s+WHERE\\s+([\\s\\S]+))?$/i);
    if (updateMatch) {
      var uTbl = updateMatch[1].toLowerCase();
      if (!dbState[uTbl]) throw new Error('Table "' + uTbl + '" does not exist');
      var assignments = splitCsv(updateMatch[2]).map(function(part) {
        var eq = part.indexOf('=');
        return { col: part.slice(0, eq).trim(), val: parseLiteral(part.slice(eq + 1)) };
      });
      var count = 0;
      dbState[uTbl].rows.forEach(function(row) {
        if (evalCondition(row, updateMatch[3])) {
          assignments.forEach(function(a) { row[a.col] = a.val; });
          count++;
        }
      });
      return { type: 'dml', message: 'Updated ' + count + ' row(s) in "' + uTbl + '"', rows: [] };
    }

    // DELETE
    var deleteMatch = stmt.match(/^DELETE\\s+FROM\\s+([a-zA-Z_]\\w*)(?:\\s+WHERE\\s+([\\s\\S]+))?$/i);
    if (deleteMatch) {
      var dTbl = deleteMatch[1].toLowerCase();
      if (!dbState[dTbl]) throw new Error('Table "' + dTbl + '" does not exist');
      var before = dbState[dTbl].rows.length;
      dbState[dTbl].rows = deleteMatch[2]
        ? dbState[dTbl].rows.filter(function(r) { return !evalCondition(r, deleteMatch[2]); })
        : [];
      var removed = before - dbState[dTbl].rows.length;
      return { type: 'dml', message: 'Deleted ' + removed + ' row(s) from "' + dTbl + '"', rows: [] };
    }

    // SELECT
    var selMatch = stmt.match(/^SELECT\\s+(DISTINCT\\s+)?([\\s\\S]+?)\\s+FROM\\s+([a-zA-Z_]\\w*)(?:\\s+(?:AS\\s+)?([a-zA-Z_]\\w*))?(?:\\s+([\\s\\S]*))?$/i);
    if (selMatch) {
      var isDistinct = Boolean(selMatch[1]);
      var selectRaw = selMatch[2].trim();
      var baseName = selMatch[3].toLowerCase();
      var baseAlias = selMatch[4] && !/^(INNER|LEFT|RIGHT|JOIN|WHERE|GROUP|ORDER|LIMIT)$/i.test(selMatch[4])
        ? selMatch[4]
        : '';
      var rest = (baseAlias ? (selMatch[5] || '') : ((selMatch[4] || '') + ' ' + (selMatch[5] || ''))).trim();
      if (!dbState[baseName]) throw new Error('Table "' + baseName + '" does not exist');

      var workingRows = dbState[baseName].rows.map(function(r) {
        var copy = Object.assign({}, r);
        Object.keys(r).forEach(function(k) {
          copy[baseName + '.' + k] = r[k];
          if (baseAlias) copy[baseAlias + '.' + k] = r[k];
        });
        return copy;
      });
      var displayCols = dbState[baseName].columns.slice();

      // JOIN support
      var joinRegex = /(?:INNER\\s+|LEFT\\s+)?JOIN\\s+([a-zA-Z_]\\w*)(?:\\s+(?:AS\\s+)?([a-zA-Z_]\\w*))?\\s+ON\\s+([\\w.]+)\\s*=\\s*([\\w.]+)/gi;
      var jm;
      while ((jm = joinRegex.exec(rest)) !== null) {
        var jTable = jm[1].toLowerCase();
        var jAlias = jm[2] && !/^(ON|WHERE|ORDER|GROUP|LIMIT)$/i.test(jm[2]) ? jm[2] : '';
        var keyA = jm[3];
        var keyB = jm[4];
        var rightTbl = dbState[jTable];
        if (!rightTbl) throw new Error('Joined table "' + jTable + '" does not exist');
        var nextRows = [];
        workingRows.forEach(function(leftRow) {
          var matchedRight = rightTbl.rows.filter(function(rRow) {
            var enrichedR = Object.assign({}, rRow);
            Object.keys(rRow).forEach(function(k) {
              enrichedR[jTable + '.' + k] = rRow[k];
              if (jAlias) enrichedR[jAlias + '.' + k] = rRow[k];
            });
            var vA = resolveField(leftRow, keyA) !== undefined ? resolveField(leftRow, keyA) : resolveField(enrichedR, keyA);
            var vB = resolveField(enrichedR, keyB) !== undefined ? resolveField(enrichedR, keyB) : resolveField(leftRow, keyB);
            return String(vA) === String(vB);
          });
          matchedRight.forEach(function(rRow) {
            var merged = Object.assign({}, leftRow);
            Object.keys(rRow).forEach(function(k) {
              if (!(k in merged)) merged[k] = rRow[k];
              merged[jTable + '.' + k] = rRow[k];
              if (jAlias) merged[jAlias + '.' + k] = rRow[k];
            });
            nextRows.push(merged);
          });
        });
        workingRows = nextRows;
        rightTbl.columns.forEach(function(c) {
          if (displayCols.indexOf(c) === -1) displayCols.push(c);
        });
      }
      rest = rest.replace(joinRegex, '').trim();

      var limitMatch = rest.match(/\\s*LIMIT\\s+(\\d+)\\s*$/i);
      var limitN = limitMatch ? Number(limitMatch[1]) : null;
      if (limitMatch) rest = rest.slice(0, limitMatch.index).trim();

      var orderMatch = rest.match(/\\s*ORDER\\s+BY\\s+([\\w.]+)(?:\\s+(ASC|DESC))?\\s*$/i);
      var orderCol = orderMatch ? orderMatch[1] : null;
      var orderDir = orderMatch && orderMatch[2] ? orderMatch[2].toUpperCase() : 'ASC';
      if (orderMatch) rest = rest.slice(0, orderMatch.index).trim();

      var groupMatch = rest.match(/\\s*GROUP\\s+BY\\s+([\\w.,\\s]+)\\s*$/i);
      var groupCol = groupMatch ? groupMatch[1].trim() : null;
      if (groupMatch) rest = rest.slice(0, groupMatch.index).trim();

      var whereMatch = rest.match(/^WHERE\\s+([\\s\\S]+)$/i);
      if (whereMatch) {
        workingRows = workingRows.filter(function(r) { return evalCondition(r, whereMatch[1]); });
      }

      var exprs = selectRaw === '*' ? displayCols : splitCsv(selectRaw);
      var hasAggregate = exprs.some(function(e) { return /^(COUNT|SUM|AVG|MIN|MAX)\\s*\\(/i.test(e); });

      var outputRows = [];
      if (groupCol || hasAggregate) {
        var groups = {};
        workingRows.forEach(function(r) {
          var gKey = groupCol ? String(resolveField(r, groupCol)) : '__all__';
          if (!groups[gKey]) groups[gKey] = [];
          groups[gKey].push(r);
        });
        if (!groupCol && Object.keys(groups).length === 0) groups['__all__'] = [];
        Object.keys(groups).forEach(function(gKey) {
          var bucket = groups[gKey];
          var rowOut = {};
          exprs.forEach(function(rawExpr) {
            var asMatch = rawExpr.match(/^([\\s\\S]+?)\\s+AS\\s+([a-zA-Z_]\\w*)$/i);
            var cleanExpr = asMatch ? asMatch[1].trim() : rawExpr.trim();
            var label = asMatch ? asMatch[2] : cleanExpr;
            var aggMatch = cleanExpr.match(/^(COUNT|SUM|AVG|MIN|MAX)\\s*\\(([^)]+)\\)$/i);
            if (aggMatch) {
              var fn = aggMatch[1].toUpperCase();
              var arg = aggMatch[2].trim();
              if (fn === 'COUNT') rowOut[label] = bucket.length;
              else {
                var nums = bucket.map(function(x) { return Number(resolveField(x, arg)); }).filter(function(n) { return !isNaN(n); });
                if (fn === 'SUM') rowOut[label] = nums.reduce(function(a, b) { return a + b; }, 0);
                else if (fn === 'AVG') rowOut[label] = nums.length ? Number((nums.reduce(function(a, b) { return a + b; }, 0) / nums.length).toFixed(2)) : 0;
                else if (fn === 'MIN') rowOut[label] = nums.length ? Math.min.apply(null, nums) : null;
                else if (fn === 'MAX') rowOut[label] = nums.length ? Math.max.apply(null, nums) : null;
              }
            } else {
              rowOut[label] = bucket[0] ? resolveField(bucket[0], cleanExpr) : null;
            }
          });
          outputRows.push(rowOut);
        });
      } else {
        outputRows = workingRows.map(function(r) {
          var out = {};
          exprs.forEach(function(rawExpr) {
            var asMatch = rawExpr.match(/^([\\s\\S]+?)\\s+AS\\s+([a-zA-Z_]\\w*)$/i);
            var cleanExpr = asMatch ? asMatch[1].trim() : rawExpr.trim();
            var label = asMatch ? asMatch[2] : cleanExpr.replace(/^[a-zA-Z_]\\w*\\./, '');
            out[label] = resolveField(r, cleanExpr);
          });
          return out;
        });
      }

      if (isDistinct) {
        var seen = new Set();
        outputRows = outputRows.filter(function(r) {
          var k = JSON.stringify(r);
          if (seen.has(k)) return false;
          seen.add(k);
          return true;
        });
      }

      if (orderCol) {
        outputRows.sort(function(a, b) {
          var va = resolveField(a, orderCol);
          var vb = resolveField(b, orderCol);
          if (typeof va === 'number' && typeof vb === 'number') {
            return orderDir === 'DESC' ? vb - va : va - vb;
          }
          return orderDir === 'DESC'
            ? String(vb).localeCompare(String(va))
            : String(va).localeCompare(String(vb));
        });
      }

      if (limitN !== null) {
        outputRows = outputRows.slice(0, limitN);
      }

      var finalCols = outputRows.length > 0
        ? Object.keys(outputRows[0])
        : exprs.map(function(e) {
            var m = e.match(/\\s+AS\\s+([a-zA-Z_]\\w*)$/i);
            return m ? m[1] : e.replace(/^[a-zA-Z_]\\w*\\./, '');
          });

      return { type: 'select', columns: finalCols, rows: outputRows };
    }

    throw new Error('Unsupported or incomplete SQL syntax near: "' + stmt.slice(0, 36) + '"');
  }

  window.__codepathSql = {
    query: function(sql, params) {
      var clean = sql.replace(/--[^\\n]*/g, '').replace(/\\/\\*[\\s\\S]*?\\*\\//g, '');
      var statements = clean.split(';').map(function(s) { return s.trim(); }).filter(Boolean);
      var results = [];
      statements.forEach(function(st) {
        var r = executeSingleSql(st, params);
        if (r) results.push(r);
      });
      return results;
    },
    tables: function() { return dbState; }
  };

  window.db = {
    query: function(sql, params) {
      var res = window.__codepathSql.query(sql, params);
      var last = res[res.length - 1];
      return Promise.resolve({ rows: last && last.rows ? last.rows : [], rowCount: last && last.rows ? last.rows.length : 0 });
    }
  };
})();
`;

export type NetworkFailureMode = 'none' | '404' | '500' | 'network';

export interface NetworkThrottleConfig {
  latencyMs: number;
  failureMode: NetworkFailureMode;
}

export interface DevToolsDomNode {
  tag: string;
  id?: string;
  classes?: string;
  text?: string;
}

export interface DevToolsDomSnapshot {
  rootTag: string;
  nodeCount: number;
  interactiveCount: number;
  elements: DevToolsDomNode[];
}

export interface DevToolsNetworkLog {
  id: string;
  method: string;
  url: string;
  status: number | string;
  ok: boolean;
  durationMs: number;
  mode: NetworkFailureMode;
}

export interface ConsoleBridgeOptions {
  sourceTag?: string;
  networkConfig?: NetworkThrottleConfig;
  initialStorage?: Record<string, string>;
  enableDevTools?: boolean;
}

export interface BuildSimulatorDocOptions {
  language: string;
  code: string;
  starterBundle?: PlaygroundStarter;
  simId: string;
  token: number;
  headInfoLabel: string;
  isTableLesson?: boolean;
  sourceTag?: string;
  networkConfig?: NetworkThrottleConfig;
  initialStorage?: Record<string, string>;
  enableDevTools?: boolean;
}

export function buildConsoleBridgeScript(
  simId: string,
  token: number,
  sourceOrOptions: string | ConsoleBridgeOptions = 'codepath-simulator'
): string {
  const opts: ConsoleBridgeOptions =
    typeof sourceOrOptions === 'string'
      ? { sourceTag: sourceOrOptions }
      : sourceOrOptions;

  const sourceTag = opts.sourceTag ?? 'codepath-simulator';
  const networkConfig: NetworkThrottleConfig = opts.networkConfig ?? {
    latencyMs: 0,
    failureMode: 'none',
  };
  const initialStorage = opts.initialStorage ?? {};
  const enableDevTools = Boolean(opts.enableDevTools);

  return `<script>
(function() {
  var SIM_ID = ${JSON.stringify(simId)};
  var TOKEN = ${JSON.stringify(token)};
  var SOURCE_TAG = ${JSON.stringify(sourceTag)};
  var ENABLE_DEVTOOLS = ${JSON.stringify(enableDevTools)};
  var NET_CFG = ${JSON.stringify(networkConfig)};
  var STORE = Object.assign({}, ${JSON.stringify(initialStorage)});

  function postLog(prefix, args) {
    var text = Array.prototype.slice.call(args).map(function(a) {
      try { return typeof a === 'object' ? JSON.stringify(a) : String(a); }
      catch (e) { return String(a); }
    }).join(' ');
    window.parent.postMessage({ source: SOURCE_TAG, simId: SIM_ID, token: TOKEN, message: prefix + text }, '*');
  }

  function postDev(type, payload) {
    if (!ENABLE_DEVTOOLS) return;
    window.parent.postMessage({ source: 'codepath-devtools', simId: SIM_ID, token: TOKEN, type: type, payload: payload }, '*');
  }

  var origLog = console.log;
  var origWarn = console.warn;
  var origError = console.error;
  console.log = function() { postLog('', arguments); if (origLog) origLog.apply(console, arguments); };
  console.warn = function() { postLog('[warn] ', arguments); if (origWarn) origWarn.apply(console, arguments); };
  console.error = function() { postLog('[error] ', arguments); if (origError) origError.apply(console, arguments); };
  window.onerror = function(msg) { postLog('[error] ', [msg]); };
  window.addEventListener('unhandledrejection', function(ev) {
    var reason = ev && ev.reason ? (ev.reason.message || String(ev.reason)) : 'Unhandled rejection';
    postLog('[error] ', ['Unhandled Promise Rejection: ' + reason]);
  });

  // Virtual localStorage safe inside opaque-origin sandboxed iframes
  function emitStorage() {
    postDev('storage', Object.assign({}, STORE));
  }
  var virtualStorage = {
    getItem: function(key) {
      var k = String(key);
      return Object.prototype.hasOwnProperty.call(STORE, k) ? STORE[k] : null;
    },
    setItem: function(key, val) {
      STORE[String(key)] = String(val);
      emitStorage();
    },
    removeItem: function(key) {
      delete STORE[String(key)];
      emitStorage();
    },
    clear: function() {
      STORE = {};
      emitStorage();
    },
    key: function(index) {
      var keys = Object.keys(STORE);
      return index >= 0 && index < keys.length ? keys[index] : null;
    },
    get length() {
      return Object.keys(STORE).length;
    }
  };
  try {
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      get: function() { return virtualStorage; }
    });
  } catch (e) {}

  // Simulated /api/* mock responses & network throttle/failure harness
  var MOCK_API = {
    '/api/health': { ok: true, status: 'healthy', uptime: 99.98, region: 'sandbox-edge' },
    '/api/courses': [
      { id: 1, title: 'HTML5 Semantic Foundations', track: 'html', status: 'active' },
      { id: 2, title: 'CSS3 Layout Systems', track: 'css', status: 'active' },
      { id: 3, title: 'JavaScript & Async APIs', track: 'javascript', status: 'active' }
    ],
    '/api/tracks': [
      { id: 'html', name: 'HTML5', chapters: 12 },
      { id: 'css', name: 'CSS3', chapters: 5 },
      { id: 'javascript', name: 'JavaScript', chapters: 5 },
      { id: 'react', name: 'React & TS', chapters: 5 },
      { id: 'backend', name: 'Backend & SQL', chapters: 5 }
    ],
    '/api/users': [
      { id: 1, name: 'Ali Hassan', role: 'student' },
      { id: 2, name: 'Sara Nabil', role: 'mentor' }
    ]
  };

  function makeResponse(status, data) {
    var textVal = typeof data === 'string' ? data : JSON.stringify(data, null, 2);
    return {
      ok: status >= 200 && status < 300,
      status: status,
      statusText: status === 200 ? 'OK' : status === 404 ? 'Not Found' : 'Error',
      headers: { get: function(h) { return h && h.toLowerCase() === 'content-type' ? 'application/json' : null; } },
      json: function() { return Promise.resolve(typeof data === 'string' ? JSON.parse(data) : data); },
      text: function() { return Promise.resolve(textVal); }
    };
  }

  var origFetch = typeof window.fetch === 'function' ? window.fetch.bind(window) : null;
  window.fetch = function(url, options) {
    var started = Date.now();
    var urlStr = typeof url === 'string' ? url : (url && url.url ? url.url : String(url || ''));
    var method = (options && options.method ? options.method : 'GET').toUpperCase();
    var delay = Math.max(0, Number(NET_CFG.latencyMs || 0));
    var mode = NET_CFG.failureMode || 'none';

    return new Promise(function(resolve, reject) {
      setTimeout(function() {
        var elapsed = Math.max(delay, Date.now() - started);
        if (mode === 'network') {
          postDev('network', { id: String(started) + '-' + Math.random().toString(36).slice(2, 6), method: method, url: urlStr, status: 'ERR', ok: false, durationMs: elapsed, mode: mode });
          postLog('[error] ', ['NetworkError: Failed to fetch ' + urlStr + ' (simulated offline)']);
          reject(new TypeError('Failed to fetch'));
          return;
        }
        if (mode === '404' || mode === '500') {
          var code = Number(mode);
          var msg = code === 404 ? 'Simulated 404 Not Found' : 'Simulated 500 Internal Server Error';
          postDev('network', { id: String(started) + '-' + Math.random().toString(36).slice(2, 6), method: method, url: urlStr, status: code, ok: false, durationMs: elapsed, mode: mode });
          postLog('[warn] ', ['HTTP ' + code + ' on ' + method + ' ' + urlStr]);
          resolve(makeResponse(code, { error: msg, path: urlStr }));
          return;
        }
        if (urlStr.indexOf('/api') === 0) {
          var finishApi = function(r) {
            postDev('network', { id: String(started) + '-' + Math.random().toString(36).slice(2, 6), method: method, url: urlStr, status: r.status, ok: r.ok, durationMs: Math.max(elapsed, Date.now() - started), mode: mode });
            resolve(r);
          };
          if (typeof window.__codepathDispatch === 'function') {
            var readyP = window.__codepathBackendReady || Promise.resolve();
            readyP.then(function() { return window.__codepathDispatch(urlStr, options); }).then(finishApi).catch(reject);
            return;
          }
          var cleanPath = urlStr.split('?')[0];
          var payload = Object.prototype.hasOwnProperty.call(MOCK_API, cleanPath)
            ? MOCK_API[cleanPath]
            : { ok: true, endpoint: cleanPath, method: method, timestamp: new Date().toISOString() };
          finishApi(makeResponse(200, payload));
          return;
        }
        if (origFetch) {
          origFetch(url, options).then(function(res) {
            postDev('network', { id: String(started) + '-' + Math.random().toString(36).slice(2, 6), method: method, url: urlStr, status: res.status, ok: res.ok, durationMs: Date.now() - started, mode: mode });
            resolve(res);
          }).catch(function(err) {
            postDev('network', { id: String(started) + '-' + Math.random().toString(36).slice(2, 6), method: method, url: urlStr, status: 'ERR', ok: false, durationMs: Date.now() - started, mode: mode });
            reject(err);
          });
          return;
        }
        reject(new Error('Network unavailable in sandbox'));
      }, delay);
    });
  };

  window.addEventListener('message', function(ev) {
    if (!ev.data || ev.data.source !== 'codepath-devtools-cmd' || ev.data.simId !== SIM_ID) return;
    if (ev.data.type === 'set-network' && ev.data.payload) {
      NET_CFG = ev.data.payload;
    } else if (ev.data.type === 'clear-storage') {
      virtualStorage.clear();
    } else if (ev.data.type === 'probe-fetch' && ev.data.payload && ev.data.payload.url) {
      window.fetch(ev.data.payload.url)
        .then(function(r) { return r.json().then(function(d) { console.log('Probe ' + r.status + ':', d); }); })
        .catch(function(err) { console.error('Probe failed:', err && err.message ? err.message : String(err)); });
    }
  });

  if (ENABLE_DEVTOOLS) {
    var domTimer = null;
    function captureDom() {
      if (!document.body) return;
      var all = document.body.querySelectorAll('*');
      var interactive = document.body.querySelectorAll('button, a[href], input, select, textarea');
      var elements = [];
      for (var i = 0; i < Math.min(all.length, 36); i++) {
        var el = all[i];
        var txt = (el.childNodes.length === 1 && el.childNodes[0].nodeType === 3)
          ? String(el.textContent || '').trim().slice(0, 48)
          : '';
        elements.push({
          tag: el.tagName.toLowerCase(),
          id: el.id || undefined,
          classes: typeof el.className === 'string' && el.className.trim() ? el.className.trim() : undefined,
          text: txt || undefined
        });
      }
      postDev('dom', {
        rootTag: 'body',
        nodeCount: all.length,
        interactiveCount: interactive.length,
        elements: elements
      });
    }
    function scheduleDom() {
      if (domTimer) clearTimeout(domTimer);
      domTimer = setTimeout(captureDom, 80);
    }
    window.addEventListener('DOMContentLoaded', function() {
      captureDom();
      emitStorage();
      if (typeof MutationObserver === 'function' && document.body) {
        var obs = new MutationObserver(scheduleDom);
        obs.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true });
      }
    });
    window.addEventListener('load', function() {
      captureDom();
      emitStorage();
    });
  }
})();
<\/script>`;
}

function injectCssIntoHtmlDoc(docHtml: string, cssToInject: string, bridge: string): string {
  let out = docHtml;
  const headInject = `${bridge}<style>${cssToInject}</style>`;
  if (/<\/head>/i.test(out)) {
    out = out.replace(/<\/head>/i, () => `${headInject}</head>`);
  } else if (/<body[\s>]/i.test(out)) {
    out = out.replace(/<body/i, () => `${headInject}<body`);
  } else {
    out = `${headInject}${out}`;
  }
  return out;
}

export function buildSimulatorSrcDoc(opts: BuildSimulatorDocOptions): string {
  const {
    language,
    code,
    starterBundle,
    simId,
    token,
    headInfoLabel,
    isTableLesson,
    sourceTag = 'codepath-simulator',
    networkConfig,
    initialStorage,
    enableDevTools,
  } = opts;
  const normalizedLang = language.toLowerCase();
  const bridge = buildConsoleBridgeScript(simId, token, {
    sourceTag,
    networkConfig,
    initialStorage,
    enableDevTools,
  });

  // 1. HTML Simulation
  if (normalizedLang === 'html') {
    const trimmed = code.trim();
    const isFullDoc = /<!doctype/i.test(trimmed) || /<html[\s>]/i.test(trimmed);
    const headInfo = parseHeadMetadata(code);
    const hasBody = hasVisibleBodyContent(code);
    const headCard = !hasBody ? renderMetadataPreviewHtml(headInfo, headInfoLabel) : '';
    const extraCss = starterBundle?.css?.trim() || '';
    const tableCss = isTableLesson
      ? 'table{border-collapse:collapse;width:100%;}th,td{border:1px solid #111111;padding:6px 10px;text-align:left;}'
      : '';
    const combinedCss = `${BASE_SIMULATOR_CSS}\n${tableCss}\n${extraCss}`;

    if (isFullDoc) {
      let docHtml = injectCssIntoHtmlDoc(code, combinedCss, bridge);
      if (!hasBody && headCard) {
        docHtml = /<\/body>/i.test(docHtml)
          ? docHtml.replace(/<\/body>/i, () => `${headCard}</body>`)
          : `${docHtml}${headCard}`;
      }
      if (starterBundle?.js?.trim()) {
        const jsTag = `<script>try{${escapeScriptClose(starterBundle.js)}}catch(e){console.error(e&&e.message?e.message:String(e));}<\/script>`;
        docHtml = /<\/body>/i.test(docHtml)
          ? docHtml.replace(/<\/body>/i, () => `${jsTag}</body>`)
          : `${docHtml}${jsTag}`;
      }
      return docHtml;
    }

    return `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    ${bridge}
    <style>${combinedCss}</style>
  </head>
  <body>
    ${hasBody ? code : headCard}
    ${
      starterBundle?.js?.trim()
        ? `<script>try{${escapeScriptClose(starterBundle.js)}}catch(e){console.error(e&&e.message?e.message:String(e));}<\/script>`
        : ''
    }
  </body>
</html>`;
  }

  // 2. CSS Simulation
  if (normalizedLang === 'css') {
    let demoHtml = starterBundle?.html?.trim() || '';
    if (!demoHtml) {
      if (code.includes('.grid')) {
        demoHtml = `<div class="grid"><div>01</div><div>02</div><div>03</div></div>`;
      } else if (code.includes('.bar') || code.includes('.nav')) {
        demoHtml = `<header class="bar nav"><strong>CodePath</strong><nav>Docs</nav></header>`;
      } else if (code.includes('.card') || code.includes('.box')) {
        demoHtml = `<article class="card box"><h2>CSS Card</h2><p>Styled element inside container.</p></article>`;
      } else {
        demoHtml = `<section class="preview-box"><h2>CSS Preview</h2><p>Edit CSS rules to inspect live styling.</p><button>Action</button></section>`;
      }
    }
    const gridCellHelper = code.includes('.grid')
      ? `.grid > div { border: 1px solid #d4d4d4; padding: 14px; background: #f5f5f5; font-family: ui-monospace, monospace; text-align: center; }`
      : '';
    const fullCss = `${BASE_SIMULATOR_CSS}\n${gridCellHelper}\n${code}`;

    if (/<!doctype/i.test(demoHtml) || /<html[\s>]/i.test(demoHtml)) {
      let docHtml = injectCssIntoHtmlDoc(demoHtml, fullCss, bridge);
      if (starterBundle?.js?.trim()) {
        const jsTag = `<script>try{${escapeScriptClose(starterBundle.js)}}catch(e){console.error(e&&e.message?e.message:String(e));}<\/script>`;
        docHtml = /<\/body>/i.test(docHtml)
          ? docHtml.replace(/<\/body>/i, () => `${jsTag}</body>`)
          : `${docHtml}${jsTag}`;
      }
      return docHtml;
    }

    return `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    ${bridge}
    <style>${fullCss}</style>
  </head>
  <body>
    ${demoHtml}
    ${
      starterBundle?.js?.trim()
        ? `<script>try{${escapeScriptClose(starterBundle.js)}}catch(e){console.error(e&&e.message?e.message:String(e));}<\/script>`
        : ''
    }
  </body>
</html>`;
  }

  // 3. JavaScript Simulation
  if (normalizedLang === 'javascript' || normalizedLang === 'js') {
    let demoHtml = starterBundle?.html?.trim() || '';
    if (!demoHtml) {
      const idMatches = Array.from(
        code.matchAll(/#([a-zA-Z0-9_-]+)|getElementById\(\s*['"]([a-zA-Z0-9_-]+)['"]\s*\)/g)
      )
        .map((m) => m[1] || m[2])
        .filter(Boolean);
      const uniqueIds = Array.from(new Set(idMatches));
      if (uniqueIds.length > 0) {
        demoHtml = uniqueIds
          .map((id) =>
            /btn|button|inc|dec|submit|toggle|run|fetch/i.test(id)
              ? `<button id="${escapeHtml(id)}" type="button">${escapeHtml(id)}</button>`
              : `<div id="${escapeHtml(id)}" style="margin-top:8px;padding:8px 10px;border:1px solid #e7e7e7;">#${escapeHtml(
                  id
                )}</div>`
          )
          .join('\n');
      } else {
        demoHtml = `<div id="sim-js-status" style="font-size:12px;color:#555555;">Script executed. Inspect live Console output below.</div>`;
      }
    }
    const demoCss = starterBundle?.css?.trim() || '';

    return `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    ${bridge}
    <style>${BASE_SIMULATOR_CSS}\n${demoCss}</style>
  </head>
  <body>
    ${demoHtml}
    <script>
      try {
        ${escapeScriptClose(code)}
      } catch (err) {
        console.error(err && err.message ? err.message : String(err));
      }
    <\/script>
  </body>
</html>`;
  }

  // 4. TSX / React Simulation
  if (normalizedLang === 'tsx' || normalizedLang === 'react') {
    const compiled = compileSimpleTsxToJs(code);
    const targetComp = compiled.componentName || 'App';
    const defaultProps = /completed/.test(code) ? '{ completed: 4 }' : '{}';
    const customCss = starterBundle?.css?.trim() || '';
    const extraHtml = starterBundle?.html?.trim() || '';

    return `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    ${bridge}
    <style>${BASE_SIMULATOR_CSS}\n${customCss}</style>
  </head>
  <body>
    ${extraHtml && !/id=["']root["']/.test(extraHtml) ? extraHtml : ''}
    <div id="root"></div>
    <script>
      (function() {
        var states = [];
        var effects = [];
        var refs = [];
        var hookIdx = 0;
        var effectIdx = 0;
        var refIdx = 0;
        var rootEl = document.getElementById('root');
        var Fragment = function(props) { return props.children; };

        function useState(initial) {
          var idx = hookIdx++;
          if (states.length <= idx) {
            states[idx] = typeof initial === 'function' ? initial() : initial;
          }
          var setState = function(next) {
            states[idx] = typeof next === 'function' ? next(states[idx]) : next;
            console.log('State updated ->', states[idx]);
            mount();
          };
          return [states[idx], setState];
        }

        function useRef(initial) {
          var idx = refIdx++;
          if (refs.length <= idx) refs[idx] = { current: initial };
          return refs[idx];
        }

        function useEffect(fn, deps) {
          var idx = effectIdx++;
          var prev = effects[idx];
          var changed = !prev || !deps || deps.some(function(d, i) { return !Object.is(d, prev.deps[i]); });
          if (changed) {
            effects[idx] = { deps: deps, fn: fn, pending: true, cleanup: prev ? prev.cleanup : null };
          }
        }

        function h(type, props) {
          var children = Array.prototype.slice.call(arguments, 2);
          return { type: type, props: props || {}, children: children };
        }

        function createDom(vnode) {
          if (vnode === null || vnode === undefined || typeof vnode === 'boolean') {
            return document.createTextNode('');
          }
          if (typeof vnode === 'string' || typeof vnode === 'number') {
            return document.createTextNode(String(vnode));
          }
          if (Array.isArray(vnode)) {
            var frag = document.createDocumentFragment();
            vnode.forEach(function(item) { frag.appendChild(createDom(item)); });
            return frag;
          }
          if (typeof vnode.type === 'function') {
            return createDom(vnode.type(Object.assign({}, vnode.props, { children: vnode.children })));
          }
          var el = document.createElement(vnode.type);
          var props = vnode.props || {};
          Object.keys(props).forEach(function(key) {
            var val = props[key];
            if (key === 'children' || key === 'key' || val === undefined || val === null || val === false) return;
            if (key === 'className') {
              el.setAttribute('class', String(val));
            } else if (key === 'htmlFor') {
              el.setAttribute('for', String(val));
            } else if (key === 'style' && typeof val === 'object') {
              Object.assign(el.style, val);
            } else if (/^on[A-Z]/.test(key) && typeof val === 'function') {
              el.addEventListener(key.slice(2).toLowerCase(), val);
            } else if (key === 'value' && ('value' in el)) {
              el.value = String(val);
            } else if (key === 'checked' && ('checked' in el)) {
              el.checked = Boolean(val);
            } else if (key === 'ref' && val && typeof val === 'object') {
              val.current = el;
            } else {
              el.setAttribute(key, val === true ? '' : String(val));
            }
          });
          (vnode.children || []).forEach(function(child) {
            el.appendChild(createDom(child));
          });
          return el;
        }

        try {
          ${escapeScriptClose(compiled.js)}
          function mount() {
            hookIdx = 0;
            effectIdx = 0;
            refIdx = 0;
            rootEl.innerHTML = '';
            var Comp = typeof ${targetComp} !== 'undefined' ? ${targetComp} : null;
            if (typeof Comp === 'function') {
              var tree = Comp(${defaultProps});
              rootEl.appendChild(createDom(tree));
              effects.forEach(function(eff) {
                if (eff && eff.pending) {
                  eff.pending = false;
                  if (typeof eff.cleanup === 'function') eff.cleanup();
                  var c = eff.fn();
                  if (typeof c === 'function') eff.cleanup = c;
                }
              });
            } else {
              rootEl.innerHTML = '<div style="font-size:12px;color:#555;">Executed TSX module. Define a component function (e.g. App) to render JSX.</div>';
            }
          }
          mount();
        } catch (err) {
          console.error(err && err.message ? err.message : String(err));
        }
      })();
    <\/script>
  </body>
</html>`;
  }

  // 5. SQL Query Simulator
  if (normalizedLang === 'sql') {
    const integratedHtml = starterBundle?.html?.trim() || '';
    return `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    ${bridge}
    <style>
      ${BASE_SIMULATOR_CSS}
      .sql-card { border: 1px solid #e7e7e7; border-radius: 4px; background: #fafafa; overflow: hidden; margin-bottom: 10px; }
      .sql-head { padding: 8px 12px; border-bottom: 1px solid #e7e7e7; background: #f5f5f5; font-size: 11px; font-weight: 600; color: #555555; display: flex; justify-content: space-between; }
      .sql-body { padding: 10px 12px; overflow-x: auto; }
      .sql-badge { font-family: ui-monospace, monospace; font-size: 12px; color: #111111; }
      ${starterBundle?.css || ''}
    </style>
  </head>
  <body>
    ${integratedHtml ? `<div style="margin-bottom:12px;">${integratedHtml}</div>` : ''}
    <div id="sql-output"></div>
    <script>${SQL_RUNTIME_SCRIPT}<\/script>
    <script>
      (function() {
        var container = document.getElementById('sql-output');
        var rawSql = ${JSON.stringify(code)};
        try {
          var results = window.__codepathSql.query(rawSql);
          if (!results.length) {
            container.innerHTML = '<div class="sql-card"><div class="sql-body">No executable SQL statements found. Write CREATE TABLE, INSERT, SELECT, UPDATE, or DELETE.</div></div>';
            return;
          }
          var html = '';
          results.forEach(function(res, idx) {
            if (res.type === 'select') {
              console.log('SQL Query #' + (idx + 1) + ' -> ' + res.rows.length + ' row(s)', res.rows);
              var cols = res.columns || [];
              var rows = res.rows || [];
              var thead = '<tr>' + cols.map(function(c) { return '<th>' + c + '</th>'; }).join('') + '</tr>';
              var tbody = rows.length
                ? rows.map(function(r) {
                    return '<tr>' + cols.map(function(c) {
                      var v = r[c];
                      return '<td>' + (v === null || v === undefined ? '<em style="color:#888">NULL</em>' : String(v)) + '</td>';
                    }).join('') + '</tr>';
                  }).join('')
                : '<tr><td colspan="' + Math.max(1, cols.length) + '" style="color:#777;">0 rows returned</td></tr>';
              html += '<div class="sql-card"><div class="sql-head"><span>Query #' + (idx + 1) + ' Result</span><span>' + rows.length + ' row(s)</span></div>' +
                      '<div class="sql-body"><table><thead>' + thead + '</thead><tbody>' + tbody + '</tbody></table></div></div>';
            } else {
              console.log(res.message);
              html += '<div class="sql-card"><div class="sql-head"><span>Statement #' + (idx + 1) + '</span><span>OK</span></div>' +
                      '<div class="sql-body"><span class="sql-badge">' + res.message + '</span></div></div>';
            }
          });
          container.innerHTML = html;
        } catch (err) {
          var msg = err && err.message ? err.message : String(err);
          console.error(msg);
          container.innerHTML = '<div class="sql-card"><div class="sql-body" style="color:#b91c1c;font-family:monospace;font-size:12px;">SQL Error: ' + msg + '</div></div>';
        }
      })();
    <\/script>
  </body>
</html>`;
  }

  // 6. TypeScript / Express Backend Route Simulator (supports SQL db.query + Middleware + Frontend fetch integration!)
  const hasFrontendHarness = Boolean(starterBundle?.html?.trim());
  const cleanedTs = stripTypeScriptAnnotations(code);

  return `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    ${bridge}
    <style>
      ${BASE_SIMULATOR_CSS}
      ${starterBundle?.css || ''}
    </style>
    <script>
      (function() {
        var resolveReady;
        window.__codepathBackendReady = new Promise(function(resolve) { resolveReady = resolve; });
        window.__codepathResolveBackend = resolveReady;
      })();
    <\/script>
  </head>
  <body>
    ${hasFrontendHarness ? `<div id="frontend-stage" style="margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid #e7e7e7;">${starterBundle!.html}</div>` : ''}
    <div id="api-preview" style="border:1px solid #e7e7e7;border-radius:4px;background:#fafafa;overflow:hidden;">
      <div style="padding:8px 12px;border-bottom:1px solid #e7e7e7;background:#f5f5f5;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center;">
        <span style="font-size:11px;font-weight:600;color:#555555;">API &amp; Server Simulator</span>
        <div style="display:flex;gap:6px;align-items:center;">
          <select id="route-select" style="font-family:ui-monospace,monospace;font-size:11px;padding:3px 6px;"></select>
          <button id="retest-btn" type="button" style="padding:3px 10px;font-size:11px;">Send Request</button>
        </div>
      </div>
      <div id="api-result" style="padding:12px;font-family:ui-monospace,monospace;font-size:12px;"></div>
    </div>
    <script>${SQL_RUNTIME_SCRIPT}<\/script>
    <script>
      (function() {
        var db = window.__codepathSql;
        var routes = [];
        var middlewares = [];
        var process = { env: { PORT: '3000', DATABASE_URL: 'postgres://localhost/codepath', API_SECRET: '[hidden]' } };
        var express = function() { return app; };
        express.json = function() { return function(req, res, next) { next(); }; };

        function collectHandlers(args) {
          return Array.prototype.slice.call(args, 1).filter(function(fn) { return typeof fn === 'function'; });
        }

        var app = {
          use: function(fn) { if (typeof fn === 'function') middlewares.push(fn); },
          get: function(path) { routes.push({ method: 'GET', path: path, handlers: collectHandlers(arguments) }); },
          post: function(path) { routes.push({ method: 'POST', path: path, handlers: collectHandlers(arguments) }); },
          put: function(path) { routes.push({ method: 'PUT', path: path, handlers: collectHandlers(arguments) }); },
          delete: function(path) { routes.push({ method: 'DELETE', path: path, handlers: collectHandlers(arguments) }); },
          listen: function(port, cb) { console.log('Server listening on port ' + port); if (typeof cb === 'function') cb(); }
        };

        function matchRoute(pattern, urlPath) {
          var cleanUrl = urlPath.split('?')[0];
          var pParts = pattern.split('/').filter(Boolean);
          var uParts = cleanUrl.split('/').filter(Boolean);
          if (pParts.length !== uParts.length) return null;
          var params = {};
          for (var i = 0; i < pParts.length; i++) {
            if (pParts[i].startsWith(':')) {
              params[pParts[i].slice(1)] = decodeURIComponent(uParts[i]);
            } else if (pParts[i] !== uParts[i]) {
              return null;
            }
          }
          return params;
        }

        function parseQueryParams(urlPath) {
          var queryObj = {};
          var qIdx = urlPath.indexOf('?');
          if (qIdx === -1) return queryObj;
          var search = urlPath.slice(qIdx + 1);
          search.split('&').forEach(function(pair) {
            if (!pair) return;
            var eq = pair.indexOf('=');
            var k = eq === -1 ? pair : pair.slice(0, eq);
            var v = eq === -1 ? '' : pair.slice(eq + 1);
            queryObj[decodeURIComponent(k)] = decodeURIComponent(v);
          });
          return queryObj;
        }

        function dispatchRequest(method, urlPath, bodyObj) {
          return new Promise(function(resolve) {
            var matched = null, params = {};
            for (var i = 0; i < routes.length; i++) {
              if (routes[i].method === method.toUpperCase()) {
                var p = matchRoute(routes[i].path, urlPath);
                if (p) { matched = routes[i]; params = p; break; }
              }
            }
            if (!matched || !matched.handlers.length) {
              resolve({ status: 404, body: { error: 'Route not found: ' + method + ' ' + urlPath } });
              return;
            }
            var resStatus = 200;
            var resolved = false;
            var res = {
              status: function(c) { resStatus = c; return res; },
              setHeader: function() { return res; },
              json: function(d) { if (!resolved) { resolved = true; resolve({ status: resStatus, body: d }); } return res; },
              send: function(d) { if (!resolved) { resolved = true; resolve({ status: resStatus, body: d }); } return res; }
            };
            var req = {
              method: matched.method,
              path: urlPath,
              params: params,
              query: parseQueryParams(urlPath),
              headers: { authorization: 'Bearer demo-token' },
              body: bodyObj || { name: 'CodePath Item', title: 'Sample Record', email: 'student@codepath.dev' }
            };
            var stack = middlewares.concat(matched.handlers);
            var idx = 0;
            function next(err) {
              if (err) {
                res.status(500).json({ error: err && err.message ? err.message : String(err) });
                return;
              }
              if (idx < stack.length) {
                var fn = stack[idx++];
                try {
                  Promise.resolve(fn(req, res, next)).catch(function(e) {
                    res.status(500).json({ error: e && e.message ? e.message : String(e) });
                  });
                } catch (e) {
                  res.status(500).json({ error: e && e.message ? e.message : String(e) });
                }
              }
            }
            next();
          });
        }

        window.__codepathDispatch = function(url, options) {
          var method = (options && options.method) || 'GET';
          var parsedBody = {};
          if (options && options.body) {
            try { parsedBody = JSON.parse(options.body); } catch (e) {}
          }
          return dispatchRequest(method, url, parsedBody).then(function(r) {
            return {
              ok: r.status >= 200 && r.status < 300,
              status: r.status,
              json: function() { return Promise.resolve(r.body); },
              text: function() { return Promise.resolve(typeof r.body === 'string' ? r.body : JSON.stringify(r.body)); }
            };
          });
        };

        async function runSelectedRoute() {
          var sel = document.getElementById('route-select');
          var out = document.getElementById('api-result');
          if (!routes.length) {
            out.textContent = 'Server script executed cleanly. See Console output.';
            return;
          }
          var idx = Number(sel.value || 0);
          var r = routes[idx] || routes[0];
          var testPath = r.path.replace(/:([a-zA-Z0-9_]+)/g, '1');
          var response = await dispatchRequest(r.method, testPath);
          console.log(r.method + ' ' + testPath + ' -> ' + response.status, response.body);
          out.innerHTML =
            '<div style="margin-bottom:6px;"><strong>' + r.method + ' ' + testPath + '</strong> · Status ' + response.status + '</div>' +
            '<pre style="margin:0;">' + JSON.stringify(response.body, null, 2) + '</pre>';
        }

        try {
          ${escapeScriptClose(cleanedTs)}
          if (typeof window.__codepathResolveBackend === 'function') {
            window.__codepathResolveBackend();
          }
          var selectEl = document.getElementById('route-select');
          if (routes.length === 0) {
            selectEl.style.display = 'none';
          } else {
            routes.forEach(function(r, i) {
              var opt = document.createElement('option');
              opt.value = String(i);
              opt.textContent = r.method + ' ' + r.path;
              selectEl.appendChild(opt);
            });
          }
          runSelectedRoute();
          document.getElementById('retest-btn').onclick = runSelectedRoute;
          selectEl.onchange = runSelectedRoute;
        } catch (err) {
          if (typeof window.__codepathResolveBackend === 'function') {
            window.__codepathResolveBackend();
          }
          console.error(err && err.message ? err.message : String(err));
        }
      })();
    <\/script>
  </body>
</html>`;
}

export interface BuildSandboxDocOptions {
  code: PlaygroundStarter;
  simId: string;
  token: number;
  sourceTag?: string;
  networkConfig?: NetworkThrottleConfig;
  initialStorage?: Record<string, string>;
  enableDevTools?: boolean;
}

export function buildHtmlCssJsSandboxDoc(opts: BuildSandboxDocOptions): string {
  const {
    code,
    simId,
    token,
    sourceTag = 'codepath-sandbox',
    networkConfig,
    initialStorage,
    enableDevTools = true,
  } = opts;

  const bridge = buildConsoleBridgeScript(simId, token, {
    sourceTag,
    networkConfig,
    initialStorage,
    enableDevTools,
  });

  const baselineCss = `*, *::before, *::after { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; margin: 0; padding: 14px; color: #111111; background: #ffffff; }`;
  const combinedCss = `${baselineCss}\n${code.css || ''}`;
  const jsTag = code.js?.trim()
    ? `<script>try{${escapeScriptClose(code.js)}}catch(err){console.error(err&&err.message?err.message:String(err));}<\/script>`
    : '';

  const rawHtml = code.html || '';
  if (/<!doctype|<html[\s>]/i.test(rawHtml)) {
    let doc = injectCssIntoHtmlDoc(rawHtml, combinedCss, bridge);
    if (jsTag) {
      doc = /<\/body>/i.test(doc)
        ? doc.replace(/<\/body>/i, () => `${jsTag}</body>`)
        : `${doc}${jsTag}`;
    }
    return doc;
  }

  return `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    ${bridge}
    <style>${combinedCss}</style>
  </head>
  <body>
    ${rawHtml}
    ${jsTag}
  </body>
</html>`;
}
