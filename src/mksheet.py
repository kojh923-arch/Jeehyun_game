r=lambda p:open(p,encoding='utf-8').read()
js=r('art_engine.js')+r('art_sprites.js')
html='<!DOCTYPE html><meta charset=utf-8><body style="margin:0;background:#4a6a3a"><div id=a style="display:flex;flex-wrap:wrap;gap:4px;padding:6px"></div><script>'+js+'''
const a=document.getElementById('a');
for(const k of ['jihyeon','youngbae','junha','minjun','seokhun','seongmyeon','bandit','archer','cav','boss','guard','jooho']){
 const c=ART.spriteCanvas(k); c.style.cssText='width:'+c.width*4+'px;image-rendering:pixelated;background:#587a42'; a.appendChild(c);}
</script>'''
open('sheet_hd.html','w',encoding='utf-8').write(html)
