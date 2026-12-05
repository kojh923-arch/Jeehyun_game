import base64
import json
from pathlib import Path

source = Path(__file__).resolve().parent
assets = source / 'assets'


def encoded(path):
    return base64.b64encode(path.read_bytes()).decode('ascii')


def image_url(name):
    return 'data:image/webp;base64,' + encoded(assets / f'{name}.webp')


template = (source / 'game_tpl.html').read_text(encoding='utf-8')
css = (source / 'style.css').read_text(encoding='utf-8')
for placeholder, name in [('__F14__', 'G14'), ('__F11__', 'G11B')]:
    css = css.replace(placeholder, encoded(assets / f'{name}.woff2'))

scripts = ['art_engine.js', 'art_sprites.js', 'art_battle.js', 'art_camp.js', 'snd.js']
engine = '\n'.join((source / name).read_text(encoding='utf-8') for name in scripts)
html = template.replace('/*__CSS__*/', css)
html = html.replace("<script>\n'use strict';", f"<script>\n{engine}\n</script>\n<script>\n'use strict';", 1)
html = html.replace('__TITLE_ART__', encoded(assets / 'title.webp'))
html = html.replace('__CAMP_ART__', encoded(assets / 'camp.webp'))
html = html.replace('__CHAPTER_ART__', json.dumps([image_url(f'chapter-{i}') for i in range(1, 7)]))
html = html.replace('__BATTLE_ART__', json.dumps([image_url(f'field-{i}') for i in range(1, 7)]))
characters = ['jihyeon', 'youngbae', 'junha', 'minjun', 'seokhun', 'seongmyeon', 'jooho',
              'bandit', 'archer', 'cav', 'guard', 'boss']
html = html.replace('__CHARACTER_ART__', json.dumps({key: image_url(key) for key in characters}))
(source.parent / 'index.html').write_text(html, encoding='utf-8')
