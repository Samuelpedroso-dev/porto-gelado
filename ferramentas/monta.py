"""Junta src/ e dados/ em um livre.html, a versão com modelos próprios.  Uso: npm install && npm run build"""
import json, gzip, base64, subprocess, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
subprocess.check_call(['npx', 'esbuild', 'src/jogo.js', '--bundle', '--minify', '--format=esm', '--target=es2022', '--outfile=b.js', '--log-level=error'], cwd=R)
le = lambda f: (R / 'dados' / f).read_bytes()
zip64 = lambda b: base64.b64encode(gzip.compress(b, 9)).decode()
b64 = lambda b: base64.b64encode(b).decode()
tex = {k: b64(le(k + x)) for k, x in [('atlas_01_A', '.webp'), ('emis', '.webp'), ('cont', '.webp'), ('chao', '.png')] + [(f'liv{i}', '.webp') for i in range(12)]}
dados = {'d-cena': zip64(le('cena.json')), 'd-cbin': zip64(le('cena.bin')), 'd-cars': zip64(le('cars.json')), 'd-kbin': zip64(le('cars.bin')), 'd-tex': json.dumps(tex)}
F = R / 'node_modules/@fontsource/saira-condensed/files'
fonte = ''.join('@font-face{font-family:Saira;font-weight:%s;font-display:block;src:url(data:font/woff2;base64,%s)}' % (w, b64((F / f'saira-condensed-latin-{w}-normal.woff2').read_bytes())) for w in (500, 700, 800))
h = (R / 'src/pagina.html').read_text().replace('@@FONTE@@', fonte)
h = h.replace('@@DADOS@@', ''.join(f'<script id="{k}" type="t">{v}</script>' for k, v in dados.items()), 1)
h = h.replace('@@JS@@', (R / 'b.js').read_text().replace('</script', '<\\/script'), 1)
(R / 'livre.html').write_text(h)
print(round(len(h) / 1e6, 1), 'MB')
