// Daily pitch ballot for Instance-1419 — no framework, no backend.
// A page sets <body data-page="day|hub|report">; data comes from JSON next to the page.
// Submitting a ballot opens a prefilled GitHub issue (label: pitch-reply) with the picks.
(() => {
  'use strict';
  const OWNERS = { storyteller: 'Storyteller', ux: 'UX & feel', art: 'Art', audio: 'Audio & voice', architect: 'Architect', qa: 'QA & playtest', producer: 'Producer' };
  const ownerName = (id) => OWNERS[id] || id;
  const REPO = 'https://github.com/s-soltys/instance-1419';
  const REPLY_LABEL = 'pitch-reply';
  const MAX_URL = 7600; // GitHub truncates very long issue URLs; above this we copy to clipboard instead.

  // ---------- tiny helpers ----------
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const inline = (s) => esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*(?!\s)(.+?)\*(?!\*)/g, '$1<em>$2</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|\.{0,2}\/[^)\s]*)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  // Markdown-lite: paragraphs, "- " bullets, **bold**, *italic*, `code`, [links](url).
  const md = (text) => {
    if (!text) return '';
    const out = [];
    for (const para of String(text).split(/\n{2,}/)) {
      const lines = para.split('\n');
      if (lines.every((l) => /^\s*[-•]\s+/.test(l))) {
        out.push('<ul class="bullets">' + lines.map((l) => `<li>${inline(l.replace(/^\s*[-•]\s+/, ''))}</li>`).join('') + '</ul>');
      } else {
        out.push(`<p>${lines.map(inline).join('<br>')}</p>`);
      }
    }
    return out.join('');
  };
  const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const getJSON = async (url) => { const r = await fetch(url, { cache: 'no-cache' }); if (!r.ok) throw new Error(`${url}: ${r.status}`); return r.json(); };
  const cap = (c) => (c ? `<figcaption>${inline(c)}</figcaption>` : '');

  // ---------- rich blocks ----------
  function renderBlock(b) {
    switch (b.type) {
      case 'text': return h(`<div class="text">${md(b.text)}</div>`);
      case 'callout': return h(`<div class="callout">${md(b.text)}</div>`);
      case 'image': return h(`<figure><img loading="lazy" src="${esc(b.src)}" alt="${esc(b.alt || b.caption || '')}">${cap(b.caption)}</figure>`);
      case 'video': return h(`<figure><video src="${esc(b.src)}" ${b.poster ? `poster="${esc(b.poster)}"` : ''} muted loop playsinline ${b.autoplay === false ? 'controls' : 'autoplay controls'} preload="metadata"></video>${cap(b.caption)}</figure>`);
      case 'frame': return h(`<figure><iframe class="frame" loading="lazy" src="${esc(b.src)}" style="aspect-ratio:${esc(b.aspect || '16/10')}" title="${esc(b.caption || 'animation')}"></iframe>${cap(b.caption)}</figure>`);
      case 'svg': {
        const fig = h(`<figure><div class="svgwrap"></div>${cap(b.caption)}</figure>`);
        if (b.inline) fig.firstElementChild.innerHTML = b.inline; // authored by the pitch writer, same-origin
        else fetch(b.src).then((r) => r.text()).then((t) => { fig.firstElementChild.innerHTML = t; });
        return fig;
      }
      case 'compare': {
        const [l, r] = b.labels || ['Now', 'Proposed'];
        const fig = h(`<figure><div class="compare">
            <img src="${esc(b.before)}" alt="${esc(l)}">
            <div class="after"><img src="${esc(b.after)}" alt="${esc(r)}"></div>
            <div class="handle"></div><span class="tagl">${esc(l)}</span><span class="tagr">${esc(r)}</span>
            <input type="range" min="0" max="100" value="50" aria-label="Slide to compare">
          </div>${cap(b.caption)}</figure>`);
        const after = fig.querySelector('.after'); const handle = fig.querySelector('.handle');
        fig.querySelector('input').addEventListener('input', (e) => {
          const v = e.target.value; after.style.clipPath = `inset(0 0 0 ${v}%)`; handle.style.left = `${v}%`;
        });
        return fig;
      }
      case 'html': return h(`<div>${b.html}</div>`);
      default: return h(`<div class="muted">[unknown block ${esc(b.type)}]</div>`);
    }
  }
  const renderBlocks = (blocks, cls = 'blocks') => {
    const wrap = h(`<div class="${cls}"></div>`);
    for (const b of blocks || []) wrap.appendChild(renderBlock(b));
    return wrap;
  };

  // ---------- day ballot ----------
  async function dayPage() {
    const day = await getJSON('./day.json');
    const key = `pitch-ballot:${day.date}`;
    let answers = {};
    try { answers = JSON.parse(localStorage.getItem(key) || '{}'); } catch { answers = {}; }
    const save = () => { localStorage.setItem(key, JSON.stringify(answers)); update(); };
    document.title = `Pitches · ${day.date}`;

    const root = document.querySelector('main');
    document.querySelector('header.top').innerHTML = `
      <div class="kicker">Instance-1419 · daily pitches · ${esc(day.date)}</div>
      <h1>${inline(day.title || 'Today’s pitches')}</h1>${md(day.intro)}
      <p class="muted" style="margin-top:8px"><a href="../">All days</a></p>`;

    if (day.outcomes) root.appendChild(renderOutcomes(day));
    if (day.team?.length) root.appendChild(renderTeam(day.team));

    const toc = h('<nav class="toc"></nav>');
    root.appendChild(toc);
    const tocLinks = {};

    day.pitches.forEach((p, i) => {
      p.n = i + 1;
      const a = h(`<a href="#${esc(p.id)}">${p.n}. ${esc(p.short || p.title)}</a>`);
      tocLinks[p.id] = a; toc.appendChild(a);
      root.appendChild(renderPitch(p));
    });

    const general = h(`<section class="general"><div class="label">Anything else for tomorrow?</div>
      <textarea placeholder="Steer me: areas you’re certain of, things to look at next, tone…"></textarea></section>`);
    const gta = general.querySelector('textarea');
    gta.value = answers._general?.note || '';
    gta.addEventListener('input', () => { answers._general = { note: gta.value }; save(); });
    root.appendChild(general);

    const bar = h(`<div class="submitbar"><span class="count"></span>
      <button class="btn secondary" data-act="reset" type="button">Clear</button>
      <button class="btn" data-act="submit" type="button">Send picks</button></div>`);
    document.body.appendChild(bar);
    const prog = h('<div class="progress"><span class="pc"></span><div class="bar"><i></i></div></div>');
    document.body.insertBefore(prog, document.body.firstChild);
    bar.querySelector('[data-act=submit]').addEventListener('click', () => submit(day, answers));
    bar.querySelector('[data-act=reset]').addEventListener('click', () => {
      if (confirm('Clear all picks on this page?')) { localStorage.removeItem(key); location.reload(); }
    });

    function isAnswered(p) {
      const a = answers[p.id];
      if (!a) return false;
      return Boolean(a.choice || (a.multi && a.multi.length) || a.rank || (a.note && a.note.trim()));
    }
    function update() {
      const n = day.pitches.filter(isAnswered).length;
      bar.querySelector('.count').textContent = `${n}/${day.pitches.length} answered`;
      prog.querySelector('.pc').textContent = `${n}/${day.pitches.length}`;
      prog.querySelector('i').style.width = `${(100 * n) / day.pitches.length}%`;
      for (const p of day.pitches) tocLinks[p.id].classList.toggle('done', isAnswered(p));
    }

    function renderTeam(team) {
      const sec = h('<section class="team"><div class="label">Team status</div><ul></ul></section>');
      const ul = sec.querySelector('ul');
      for (const t of team) {
        ul.appendChild(h(`<li><span class="who">${esc(ownerName(t.owner))}</span>
          <span class="st ${esc(t.status || 'on-track')}">${esc((t.status || 'on-track').replace('-', ' '))}</span>
          <span class="note">${inline(t.note || '')}</span></li>`));
      }
      return sec;
    }

    function renderPitch(p) {
      const kind = p.kind || 'choice';
      const a = (answers[p.id] ||= {});
      const sec = h(`<section class="pitch" id="${esc(p.id)}"><div class="head">
          <div class="tags"><span class="tag">#${p.n}</span>${p.owner ? `<span class="tag owner">${esc(ownerName(p.owner))}</span>` : ''}${p.area ? `<span class="tag area">${esc(p.area)}</span>` : ''}
            ${p.effort ? `<span class="tag effort">effort ${esc(p.effort)}</span>` : ''}
            ${p.status && p.status !== 'open' ? `<span class="status ${esc(p.status)}">${esc(p.status)}</span>` : ''}</div>
          <h2>${inline(p.title)}</h2><div class="why">${md(p.why)}</div></div></section>`);
      const body = h('<div class="body"></div>');
      body.appendChild(renderBlocks(p.blocks));
      if (p.question) body.appendChild(h(`<div class="label">${inline(p.question)}</div>`));
      sec.appendChild(body);

      const opts = p.variants || [];
      if (kind === 'rank') {
        const order = a.rank || opts.map((v) => v.key);
        const list = h('<div class="variants"><div class="rank"></div></div>');
        const draw = () => {
          const r = list.firstElementChild; r.innerHTML = '';
          order.forEach((k, i) => {
            const v = opts.find((o) => o.key === k);
            const row = h(`<div class="row"><b>${i + 1}</b><span>${inline(v.label)}</span>
              <button type="button" aria-label="Up">↑</button><button type="button" aria-label="Down">↓</button></div>`);
            const [up, down] = row.querySelectorAll('button');
            up.onclick = () => { if (i > 0) { [order[i - 1], order[i]] = [order[i], order[i - 1]]; a.rank = [...order]; save(); draw(); } };
            down.onclick = () => { if (i < order.length - 1) { [order[i + 1], order[i]] = [order[i], order[i + 1]]; a.rank = [...order]; save(); draw(); } };
            r.appendChild(row);
          });
        };
        draw();
        sec.appendChild(list);
      } else if (kind !== 'open') {
        const grid = h(`<div class="variants ${opts.length === 2 ? 'two' : ''}"></div>`);
        const buttons = [];
        for (const v of opts) {
          const btn = h(`<div role="button" tabindex="0" class="variant" data-k="${esc(v.key)}">
              <div><span class="vk">${esc(v.key)}</span><span class="vt">${inline(v.label)}</span></div>
              ${v.summary ? `<div class="vs">${md(v.summary)}</div>` : ''}</div>`);
          if (v.blocks) btn.appendChild(renderBlocks(v.blocks, 'vblocks'));
          btn.addEventListener('click', (e) => {
            if (e.target.closest('a, input, video, iframe, .compare')) return;
            if (p.multi) {
              const m = new Set(a.multi || []); m.has(v.key) ? m.delete(v.key) : m.add(v.key); a.multi = [...m]; a.choice = undefined;
            } else a.choice = a.choice === v.key ? undefined : v.key;
            save(); sync();
          });
          btn.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); btn.click(); } });
          buttons.push(btn); grid.appendChild(btn);
        }
        const alts = p.alts || (kind === 'quiz' ? [] : [['later', 'Not now'], ['no', 'Drop it'], ['other', 'Different idea ↓']]);
        if (alts.length) {
          const row = h('<div class="alt-row"></div>');
          for (const [k, label] of alts) {
            const b = h(`<button type="button" class="alt" data-k="${esc(k)}">${esc(label)}</button>`);
            b.onclick = () => { a.choice = a.choice === k ? undefined : k; a.multi = undefined; save(); sync(); };
            buttons.push(b); row.appendChild(b);
          }
          grid.appendChild(row);
        }
        const sync = () => buttons.forEach((b) => b.classList.toggle('picked',
          a.choice === b.dataset.k || (a.multi || []).includes(b.dataset.k)));
        sync();
        sec.appendChild(grid);
      }
      const nw = h(`<div class="note-wrap"><textarea placeholder="${esc(p.notePrompt || 'Notes, tweaks, a third option… (optional)')}"></textarea></div>`);
      const ta = nw.querySelector('textarea');
      ta.value = a.note || '';
      ta.addEventListener('input', () => { a.note = ta.value; save(); });
      sec.appendChild(nw);
      return sec;
    }
    update();
  }

  function describe(p, a) {
    const opts = p.variants || [];
    const lbl = (k) => { const v = opts.find((o) => o.key === k); return v ? `${k} · ${v.label}` : ({ later: 'Not now', no: 'Drop it', other: 'Different idea (see note)' }[k] || k); };
    if (a.rank) return 'Ranked: ' + a.rank.map((k, i) => `${i + 1}. ${opts.find((o) => o.key === k)?.label ?? k}`).join(' · ');
    if (a.multi && a.multi.length) return a.multi.map(lbl).join(' + ');
    if (a.choice) return lbl(a.choice);
    return '';
  }

  function buildBody(day, answers) {
    const lines = [`Ballot: ${location.href.split('#')[0]}`, ''];
    const machine = { date: day.date, picks: {} };
    for (const p of day.pitches) {
      const a = answers[p.id] || {};
      const pick = describe(p, a);
      const note = (a.note || '').trim();
      if (!pick && !note) { lines.push(`### ${p.n}. ${p.title}`, '_no answer_', ''); continue; }
      lines.push(`### ${p.n}. ${p.title}`, pick ? `**${pick}**` : '_note only_');
      if (note) lines.push('', ...note.split('\n').map((l) => `> ${l}`));
      lines.push('');
      machine.picks[p.id] = { choice: a.choice, multi: a.multi, rank: a.rank, note: note || undefined };
    }
    const g = (answers._general?.note || '').trim();
    if (g) { lines.push('### General steering', ...g.split('\n').map((l) => `> ${l}`), ''); machine.general = g; }
    lines.push('<details><summary>machine-readable</summary>', '', '```json', JSON.stringify(machine), '```', '</details>');
    return lines.join('\n');
  }

  function submit(day, answers) {
    const answered = day.pitches.filter((p) => { const a = answers[p.id] || {}; return describe(p, a) || (a.note || '').trim(); }).length;
    if (!answered && !(answers._general?.note || '').trim()) { alert('Pick at least one option first.'); return; }
    const title = `Pitch reply ${day.date} (${answered}/${day.pitches.length})`;
    const body = buildBody(day, answers);
    const base = `${REPO}/issues/new?labels=${encodeURIComponent(REPLY_LABEL)}&title=${encodeURIComponent(title)}`;
    const full = `${base}&body=${encodeURIComponent(body)}`;
    if (full.length <= MAX_URL) { window.open(full, '_blank', 'noopener'); return; }
    // Too long for a URL: copy to clipboard and open a short issue to paste into.
    const dlg = h(`<dialog><h3 style="margin-top:0">Long reply — paste it</h3>
      <p>Your answers are too long for a link. They’re copied to your clipboard; paste them into the issue body.</p>
      <pre></pre><div style="display:flex;gap:8px;justify-content:flex-end">
      <button class="btn secondary" type="button" data-x>Close</button><button class="btn" type="button" data-go>Copy &amp; open issue</button></div></dialog>`);
    dlg.querySelector('pre').textContent = body;
    document.body.appendChild(dlg);
    dlg.querySelector('[data-x]').onclick = () => dlg.close();
    dlg.querySelector('[data-go]').onclick = async () => {
      try { await navigator.clipboard.writeText(body); } catch { /* user can copy from the box */ }
      window.open(`${base}&body=${encodeURIComponent('(paste here)')}`, '_blank', 'noopener');
    };
    dlg.showModal();
  }

  function renderOutcomes(day) {
    const o = day.outcomes;
    const sec = h(`<section class="shipped" id="shipped"><h2>${inline(o.title || 'Shipped')}</h2>${md(o.summary)}</section>`);
    for (const it of o.items || []) {
      const row = h(`<div class="outcome"><div class="tags"><span class="status ${esc(it.status || 'shipped')}">${esc(it.status || 'shipped')}</span>
        ${it.pitch ? `<a class="tag" href="#${esc(it.pitch)}">pitch</a>` : ''}</div>
        <strong>${inline(it.title)}</strong>${md(it.text)}
        <div class="muted">${it.pr ? `<a href="${esc(it.pr)}" target="_blank" rel="noopener">Pull request</a>` : ''}
        ${it.try ? ` · <a href="${esc(it.try)}" target="_blank" rel="noopener">Try it</a>` : ''}</div></div>`);
      if (it.blocks) row.appendChild(renderBlocks(it.blocks));
      sec.appendChild(row);
    }
    return sec;
  }

  // ---------- hub (list of days) ----------
  async function hubPage() {
    const ledger = await getJSON('./ledger.json');
    const root = document.querySelector('main');
    const open = ledger.days.reduce((n, d) => n + (d.counts?.open || 0), 0);
    root.appendChild(h(`<p class="muted">${open} pitch${open === 1 ? '' : 'es'} waiting for your answer.</p>`));
    if (ledger.weeks?.length) {
      root.appendChild(h('<div class="label">Weekly reports</div>'));
      const ul = h('<ul class="daylist"></ul>');
      for (const w of [...ledger.weeks].reverse()) ul.appendChild(h(`<li><a class="day" href="${esc(w.path)}">${esc(w.title)}</a><div class="meta">${esc(w.summary || '')}</div></li>`));
      root.appendChild(ul);
    }
    root.appendChild(h('<div class="label">Days</div>'));
    const ul = h('<ul class="daylist"></ul>');
    for (const d of [...ledger.days].reverse()) {
      const c = d.counts || {};
      const chips = ['open', 'answered', 'building', 'shipped', 'blocked', 'parked', 'declined'].filter((k) => c[k]).map((k) => `<span class="status ${k}">${c[k]} ${k}</span>`).join(' ');
      ul.appendChild(h(`<li><a class="day" href="./${esc(d.date)}/">${esc(d.date)} · ${inline(d.title || '')}</a>
        <div class="meta">${chips}${d.reply ? ` · <a href="${esc(d.reply)}">your reply</a>` : ''}${d.shipped ? ` · <a href="./${esc(d.date)}/#shipped">what shipped</a>` : ''}</div></li>`));
    }
    root.appendChild(ul);
  }

  // ---------- report (weekly what-changed) ----------
  async function reportPage() {
    const r = await getJSON('./report.json');
    document.title = r.title;
    document.querySelector('header.top').innerHTML = `<div class="kicker">Instance-1419 · weekly report</div><h1>${inline(r.title)}</h1>${md(r.intro)}
      <p class="muted" style="margin-top:8px"><a href="../../">All days</a></p>`;
    const root = document.querySelector('main');
    for (const s of r.sections || []) {
      const sec = h(`<section class="pitch"><div class="head"><h2>${inline(s.heading)}</h2>${md(s.text)}</div></section>`);
      const body = h('<div class="body"></div>'); body.appendChild(renderBlocks(s.blocks)); sec.appendChild(body);
      root.appendChild(sec);
    }
  }

  const page = document.body.dataset.page;
  const run = { day: dayPage, hub: hubPage, report: reportPage }[page];
  if (run) run().catch((e) => { document.querySelector('main').appendChild(h(`<p class="callout">Could not load: ${esc(e.message)}</p>`)); });
})();
