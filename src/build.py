import base64, re, sys
r = lambda p: open(p, encoding='utf-8').read()
b64 = lambda p: base64.b64encode(open(p,'rb').read()).decode()
tpl = r('game_tpl.html')
css = r('style.css').replace('__F14__', b64('/tmp/font/g14_ks.woff2')).replace('__F11__', b64('/tmp/font/g11b_ks.woff2'))
art = '\n'.join(r(f) for f in ['art_engine.js','art_sprites.js','art_tiles.js','art_title.js','art_camp.js','snd.js'])
out = tpl.replace('/*__CSS__*/', css).replace('<script>\n\'use strict\';', '<script>\n' + art + '\n</script>\n<script>\n\'use strict\';', 1)
open('../index.html','w',encoding='utf-8').write(out)
# glyph check
try:
    from fontTools.ttLib import TTFont
    for fn in ['/tmp/font/g14_ks.woff2','/tmp/font/g11b_ks.woff2']:
        cm = TTFont(fn).getBestCmap()
        txt = set(re.sub(r'<[^>]+>','',tpl))
        miss = sorted(c for c in txt if ord(c)>127 and ord(c) not in cm and not c.isspace())
        print(fn.split('/')[-1], 'missing:', ''.join(miss))
except Exception as e: print('glyph check skipped', e)
print(len(out))
