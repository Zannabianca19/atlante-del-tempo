# confronto dall'alto: mappa (sinistra) e foto aerea (destra)
import subprocess,time,sys,io,base64,json
from PIL import Image;Image.MAX_IMAGE_PIXELS=None
from playwright.sync_api import sync_playwright
S=subprocess.Popen(['python3','-m','http.server','8152','--bind','127.0.0.1','-d','/home/claude/atlante-del-tempo'],stdout=-3,stderr=-3);time.sleep(.6)
P=eval(sys.argv[1]);W=float(sys.argv[2]);I=Image.open('/home/claude/atlante-del-tempo/mantova/orto/orto-centro.jpg').convert('RGB');n=len(P);O=Image.new('RGB',(1400,700*n))
try:
  with sync_playwright() as p:
    g=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']).new_page(viewport={'width':700,'height':700});g.set_default_timeout(90000);g.goto('http://127.0.0.1:8152/mantova/');g.wait_for_function('window._m')
    g.add_style_tag(content='header,#tools,#time,#labs,#card{visibility:hidden!important}')
    g.evaluate("()=>{const r=document.getElementById('yr');r.value=8;r.dispatchEvent(new Event('input',{bubbles:true}))}");g.wait_for_timeout(2200)
    for i,(x,z) in enumerate(P):
      f=g.evaluate("()=>_m.C.fov");import math;h=W/math.tan(math.radians(f/2))
      g.evaluate(f"()=>{{_m.C.position.set({x},{h},{z}+.5);_m.O.target.set({x},0,{z});_m.O.update()}}");g.wait_for_timeout(1500)
      u=g.evaluate("new Promise(ok=>{let n=0;const f=()=>{n++;if(n>3)ok(_m.R.domElement.toDataURL('image/jpeg',.9));else requestAnimationFrame(f)};requestAnimationFrame(f)})");a=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB');s=min(a.size);a=a.crop(((a.width-s)//2,(a.height-s)//2,(a.width+s)//2,(a.height+s)//2)).resize((700,700))
      O.paste(a,(0,700*i));O.paste(I.crop((int((x-W+960)*2),int((z-W+940)*2),int((x+W+960)*2),int((z+W+940)*2))).resize((700,700),3),(700,700*i))
finally:S.kill()
O.save('/tmp/cmp.png')
