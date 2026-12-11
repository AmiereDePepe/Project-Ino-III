(() => {
  'use strict';
  function parseCSVRow(row) {
    const res = [];
    let cur = '';
    let inQ = false;
    for (let i = 0; i < row.length; i++) {
      const ch = row[i];
      if (ch === '\x22') {
        if (inQ && row[i + 1] === '\x22') { cur += '\x22'; i++; }
        else inQ = !inQ;
      } else if (ch === ',' && !inQ) {
        res.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    res.push(cur.trim());
    return res;
  }

  window.syncGoogleSheetCsv = async function syncGoogleSheetCsv(url, bank, onSaved) {
    const res = await fetch(url);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const text = await res.text();
    const rows = text.split(/\r?\n/).slice(1).filter(l => l.trim()).map(parseCSVRow);
    const nextBank = { math: [], science: [] };
    let count = 0;

    rows.forEach(cols => {
      const [rawSubj, q, a, b, c, d, rawAns, exp, step1, step2] = cols;
      const subj = (rawSubj || '').toLowerCase().includes('sci') ? 'science' : 'math';
      if (!q || !a || !b) return;
      const opts = [a, b, c, d].filter(Boolean);
      const map = { A: a, B: b, C: c, D: d };
      const ans = map[(rawAns || '').toUpperCase()] || rawAns || a;
      const item = {
        q: { en: q, ms: q },
        opts: { en: opts, ms: opts },
        ans: { en: ans, ms: ans },
        exp: { en: exp || 'Great job!', ms: exp || 'Syabas!' }
      };
      if (subj === 'math') {
        const s1 = (step1 || '').split('|').map(x => x.trim()).filter(Boolean);
        const s2 = (step2 || '').split('|').map(x => x.trim()).filter(Boolean);
        const steps = [];
        if (s1.length) steps.push(s1);
        if (s2.length) steps.push(s2);
        if (!steps.length) steps.push([ans.replace(/[^0-9a-zA-Z./]/g, '')]);
        item.steps = steps;
        item.need = steps.length;
        item.tip = { en: 'Tip: Show your calculation steps to unlock the choices.', ms: 'Tip: Tunjukkan langkah pengiraan anda.' };
      }
      nextBank[subj].push(item);
      count++;
    });

    if (nextBank.math.length) bank.math = nextBank.math;
    if (nextBank.science.length) bank.science = nextBank.science;
    if (typeof onSaved === 'function') onSaved();
    return `Synced ${bank.math.length} Math & ${bank.science.length} Science questions (${count} rows read).`;
  };
})();
