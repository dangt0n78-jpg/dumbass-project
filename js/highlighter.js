const KEYWORDS = new Set([
  'int', 'long', 'void', 'return', 'for', 'while', 'if', 'else',
  'const', 'auto', 'struct', 'template', 'typename', 'using', 'namespace',
  'bool', 'char', 'double', 'float', 'short', 'unsigned', 'signed',
  'break', 'continue', 'do', 'switch', 'case', 'default', 'class',
  'public', 'private', 'protected', 'static', 'inline', 'constexpr',
  'sizeof', 'typedef', 'operator', 'new', 'delete', 'this', 'throw',
  'try', 'catch', 'noexcept', 'explicit', 'virtual', 'override', 'final',
  'enum', 'union', 'mutable', 'volatile', 'extern', 'friend',
  'static_cast', 'dynamic_cast', 'const_cast', 'reinterpret_cast',
  'decltype', 'alignas', 'alignof', '__int128'
]);

const STL_TYPES = new Set([
  'vector', 'set', 'multiset', 'map', 'unordered_map', 'unordered_set',
  'priority_queue', 'pair', 'tuple', 'string', 'stringstream',
  'deque', 'queue', 'stack', 'array', 'bitset', 'list',
  'll', 'ull', 'ld', 'pii', 'pll',
  'uint64_t', 'int64_t', 'uint32_t', 'int32_t', 'size_t',
  'greater', 'less', 'std'
]);

const CONSTANTS = new Set([
  'true', 'false', 'nullptr', 'NULL',
  'INF', 'MOD', 'MAXN',
  'INT_MAX', 'INT_MIN', 'LLONG_MAX', 'LLONG_MIN',
  'npos', 'cin', 'cout', 'cerr', 'endl', 'ws'
]);

const TOKEN_REGEX = new RegExp(
  [
    '(\\/\\*[\\s\\S]*?\\*\\/|\\/\\/[^\\n]*)',
    '(^[ \\t]*#include[ \\t]*)(&lt;(?:(?!&gt;)[^\\n])*&gt;|"[^"\\n]*")',
    '(^[ \\t]*#[a-zA-Z_]\\w*)',
    '("(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])*\')',
    '(&amp;|&lt;|&gt;)',
    '(\\b(?:0[xXbB][0-9a-fA-F\']+|(?:\\d+(?:\'\\d+)*(?:\\.\\d+)?|\\.\\d+)(?:[eE][+-]?\\d+)?)[uUlLfF]*\\b)',
    '(\\b[a-zA-Z_]\\w*\\b)'
  ].join('|'),
  'gm'
);

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function highlightCpp(code) {
  const escaped = escapeHtml(code);

  return escaped.replace(
    TOKEN_REGEX,
    (
      match,
      comment,
      incDirective,
      incHeader,
      preproc,
      strLit,
      entity,
      numLit,
      ident,
      offset
    ) => {
      if (comment !== undefined) {
        return `<span class="hl-comment">${comment}</span>`;
      }
      if (incDirective !== undefined) {
        return `<span class="hl-preproc">${incDirective}</span><span class="hl-string">${incHeader}</span>`;
      }
      if (preproc !== undefined) {
        return `<span class="hl-preproc">${preproc}</span>`;
      }
      if (strLit !== undefined) {
        return `<span class="hl-string">${strLit}</span>`;
      }
      if (entity !== undefined) {
        return entity;
      }
      if (numLit !== undefined) {
        return `<span class="hl-number">${numLit}</span>`;
      }
      if (ident !== undefined) {
        if (KEYWORDS.has(ident)) {
          return `<span class="hl-keyword">${ident}</span>`;
        }
        if (STL_TYPES.has(ident)) {
          return `<span class="hl-type">${ident}</span>`;
        }
        if (CONSTANTS.has(ident)) {
          return `<span class="hl-constant">${ident}</span>`;
        }
        const afterToken = escaped.slice(offset + match.length);
        if (/^[ \t]*\(/.test(afterToken)) {
          return `<span class="hl-function">${ident}</span>`;
        }
        return ident;
      }
      return match;
    }
  );
}
