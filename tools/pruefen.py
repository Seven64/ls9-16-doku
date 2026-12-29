#!/usr/bin/env python3
"""Prüft die Doku im Browser: jeder Schritt wird vorher/nachher gezeichnet, alle Links und Tasten
werden kontrolliert, Lesezeichen und Suche getestet.   pip install playwright && playwright install chromium"""
import pathlib, sys
from playwright.sync_api import sync_playwright
W = pathlib.Path(__file__).resolve().parent.parent
aus = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(viewport={'width': 1300, 'height': 900}); f = []
    g.on('pageerror', lambda e: f.append('Fehler: ' + str(e)))
    g.goto((W / 'index.html').as_uri()); g.wait_for_timeout(500)
    r = g.evaluate('''() => { const f = []; let n = 0, ab = 0; const adr = new Set(Object.keys(NACH)); if (adr.size !== FLACH.length) f.push('doppelte Adressen');
      KAPITEL.forEach(k => ab += k.ab.length);
      for (const q of FLACH) { const x = q.x; for (const m of JSON.stringify(x).matchAll(/href=\\\\"#([^"\\\\]+)/g)) if (!adr.has(m[1])) f.push(q.adr + ': toter Link #' + m[1]);
        if (x.html) continue; n++; const p = { ...(q.a.p || {}), ...(x.p || {}) };
        for (const t of [...x.k.flatMap(s => s.split('+')), ...(p.lit || []), ...(p.blink || []), ...(p.aus || [])]) if (!TASTE[t]) f.push(q.adr + ': Taste ' + t);
        if (!x.sehen) f.push(q.adr + ': Text fehlt'); if (x.v) for (const [a, t] of [[false, 0], [true, 3.3]]) { try { const s = x.v(a, t); if (/NaN|undefined|Infinity/.test(s)) f.push(q.adr + ': NaN/undefined'); if (!x.sch && x.k.includes('enter') && x.k.includes('cursor') && !a && !s.includes('class="cur"') && !x.v(true, 1).includes('class="cur"')) f.push(q.adr + ': kein Cursor'); } catch (e) { f.push(q.adr + ': ' + e.message); } } }
      return { kapitel: KAPITEL.length, abschnitte: ab, schritte: n, seiten: FLACH.length, f }; }''')
    print({k: v for k, v in r.items() if k != 'f'}); f += r['f']
    g.goto((W / 'index.html').as_uri() + '#k05/mix/5'); g.wait_for_timeout(400); g.click('#stern'); g.reload(); g.wait_for_timeout(400)
    if g.get_attribute('#stern', 'aria-pressed') != 'true': f.append('Lesezeichen überlebt Neuladen nicht')
    g.fill('#suche', 'phantom'); n = g.locator('#treffer a').count(); print('Suche Phantom:', n)
    if not n: f.append('Suche ohne Treffer')
    g.fill('#suche', '')
    if aus:
        aus.mkdir(exist_ok=True); g.set_viewport_size({'width': 1500, 'height': 900}); N = r['seiten']
        for i in range(0, N, 24):
            g.evaluate('''i => { document.getElementById('bogen')?.remove(); const d = document.createElement('div'); d.id = 'bogen'; d.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:6px;position:absolute;top:0;left:0;width:1500px;background:#777;z-index:99'; FLACH.slice(i, i + 24).forEach(q => { if (!q.x.v) return; d.insertAdjacentHTML('beforeend', '<div style="color:#fff;font-size:14px">' + q.adr + '<svg width="100%" viewBox="0 0 564 424" style="display:block;background:#000"><g class="sf">' + q.x.v(true, 3.3) + '</g></svg></div>'); }); document.body.append(d); }''', i)
            g.locator('#bogen').screenshot(path=str(aus / f'bogen{i // 24:02d}.png'))
    print('\n'.join(f) or 'Alles in Ordnung'); b.close(); sys.exit(bool(f))
