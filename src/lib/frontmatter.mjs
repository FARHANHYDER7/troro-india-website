// Reads the YAML block at the top of a Markdown file, as written by the CMS:
//
//   ---
//   title: PPF or ceramic coating?
//   date: 2026-12-05
//   tags:
//     - PPF
//     - Care
//   draft: false
//   ---
//
// Supports strings (quoted or not), numbers, true/false, dates and simple lists. That is all the CMS writes.

function scalar(v) {
  v = v.trim();
  if (!v) return '';
  if ((v[0] === '"' && v.endsWith('"')) || (v[0] === "'" && v.endsWith("'"))) {
    const inner = v.slice(1, -1);
    return v[0] === '"' ? inner.replace(/\\"/g, '"').replace(/\\n/g, '\n') : inner.replace(/''/g, "'");
  }
  if (v === 'true') return true;
  if (v === 'false') return false;
  if (v === 'null' || v === '~') return null;
  if (/^-?\d+(\.\d+)?$/.test(v)) return Number(v);
  if (v.startsWith('[') && v.endsWith(']')) return v.slice(1, -1).split(',').map(x => scalar(x)).filter(x => x !== '');
  return v;
}

export function frontmatter(text) {
  const m = String(text).match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/);
  if (!m) return { data: {}, body: String(text) };
  const data = {};
  const lines = m[1].split('\n');
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!kv) continue;
    const [, key, rest] = kv;
    if (rest === '' || rest === '|' || rest === '>') {
      const list = [], block = [];
      while (i + 1 < lines.length && /^\s+/.test(lines[i + 1])) {
        const l = lines[++i];
        const item = l.match(/^\s*-\s+(.*)$/);
        if (item) list.push(scalar(item[1])); else block.push(l.trim());
      }
      data[key] = list.length ? list : rest === '>' ? block.join(' ') : block.join('\n');
    } else data[key] = scalar(rest);
  }
  return { data, body: m[2] };
}
