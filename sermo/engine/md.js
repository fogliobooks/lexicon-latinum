/* Lite markdown used by grammar notes and intros: paragraphs, **bold**, *italic*, `code`, "- " lists,
   "| a | b |" tables (first row = header), "> " tips. Output is escaped HTML. */
(function (root) {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function inline(s) {
    return esc(s)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<b class="l2">$1</b>')
      .replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<i>$2</i>')
      .replace(/→/g, '<span class="arr">→</span>');
  }
  function render(src) {
    if (!src) return '';
    const blocks = String(src).replace(/\r/g, '').split(/\n\s*\n/);
    return blocks.map(b => {
      const lines = b.split('\n').map(l => l.replace(/\s+$/, '')).filter(l => l.trim() !== '');
      if (!lines.length) return '';
      if (lines.every(l => /^\s*[-•]\s+/.test(l))) return '<ul>' + lines.map(l => '<li>' + inline(l.replace(/^\s*[-•]\s+/, '')) + '</li>').join('') + '</ul>';
      if (lines.every(l => /^\s*\|/.test(l))) {
        const rows = lines.map(l => l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim()));
        const body = rows.filter(r => !r.every(c => /^:?-{2,}:?$/.test(c)));
        if (!body.length) return '';
        const head = body[0], rest = body.slice(1);
        return '<div class="tblwrap"><table class="gram"><thead><tr>' + head.map(c => '<th>' + inline(c) + '</th>').join('') + '</tr></thead><tbody>' + rest.map(r => '<tr>' + r.map((c, i) => (i === 0 ? '<th scope="row">' : '<td>') + inline(c) + (i === 0 ? '</th>' : '</td>')).join('') + '</tr>').join('') + '</tbody></table></div>';
      }
      if (lines.every(l => /^\s*>\s?/.test(l))) return '<div class="tip">' + inline(lines.map(l => l.replace(/^\s*>\s?/, '')).join(' ')) + '</div>';
      if (/^#{1,3}\s/.test(lines[0]) && lines.length === 1) return '<h4>' + inline(lines[0].replace(/^#+\s/, '')) + '</h4>';
      return '<p>' + inline(lines.join(' ')) + '</p>';
    }).join('');
  }
  root.MD = { render, inline, esc };
})(typeof window !== 'undefined' ? window : globalThis);
