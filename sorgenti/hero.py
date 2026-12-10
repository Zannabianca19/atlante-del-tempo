import json,math,random
W,H=1600,560;G=470
N,K=2026,150
f=lambda y:-math.log(N+K-y)
u0,u1=f(-13000),f(2030)
X=lambda y:60+(f(y)-u0)/(u1-u0)*(W-120)
ev=json.load(open('ev.json'))
import re
lanes=[]
for line in open('lanes.txt'): lanes+=line.split(':')[1].split()
col={'S':'#86a0ff','A':'#ff8d70','P':'#f0c25a','T':'#55d6bb'}
rnd=random.Random(7)
o=[]
o.append(f'<svg class="sky" viewBox="0 0 {W} {H}" preserveAspectRatio="xMaxYMax slice" role="img" aria-label="Un cielo notturno in cui ogni stella è una data della cronologia, più fitte verso l\'alba di oggi; sull\'orizzonte i profili di Göbekli Tepe, Stonehenge, la piramide, il Partenone, il Colosseo, Santa Sofia, Notre-Dame, la cupola di Brunelleschi, una fabbrica, la Torre Eiffel, i grattacieli e un razzo.">')
o.append('''<defs>
<linearGradient id="gsky" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#0a0f24"/><stop offset=".62" stop-color="#121a44"/><stop offset=".88" stop-color="#3a2f5e"/><stop offset="1" stop-color="#7a4a5a"/></linearGradient>
<linearGradient id="gv" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#0a0f24"/><stop offset="1" stop-color="#0a0f24" stop-opacity="0"/></linearGradient>
<radialGradient id="dawn" cx="1600" cy="470" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffc77a" stop-opacity=".85"/><stop offset=".25" stop-color="#ff8d70" stop-opacity=".45"/><stop offset=".6" stop-color="#7a4a8a" stop-opacity=".18"/><stop offset="1" stop-color="#121a44" stop-opacity="0"/></radialGradient>
<linearGradient id="gland" x1="0" x2="1"><stop offset="0" stop-color="#05081a"/><stop offset="1" stop-color="#140f24"/></linearGradient>
<filter id="glow" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="2.2"/></filter>
</defs>''')
o.append(f'<rect width="{W}" height="{H}" fill="url(#gsky)"/><rect width="{W}" height="{H}" fill="url(#dawn)"/><rect width="{W}" height="260" fill="url(#gv)"/>')
# background stars
bs=[]
for i in range(260):
  x=rnd.uniform(0,W);y=rnd.uniform(10,G-20);r=rnd.choice([.6,.8,.8,1,1.2]);op=rnd.uniform(.25,.8)*(1-max(0,(x-1250)/500))
  bs.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r}" opacity="{op:.2f}"/>')
o.append('<g fill="#fff">'+''.join(bs)+'</g>')
# event stars
glow=[];core=[]
for i,e in enumerate(ev):
  s,en=e['s'],e['e']; m=(s+en)/2
  if m<-13000: x=40+ (math.log(-m)-math.log(13000))/(math.log(3.3e6)-math.log(13000))*-0+ rnd.uniform(0,70)
  else: x=X(m)+rnd.uniform(-4,4)
  t=x/W
  y=rnd.uniform(60+ (1-t)*140, G-70-(t>0.6)*20)
  c=col[lanes[i]]; r=2.6 if en>s else 2
  glow.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r*2.6:.1f}" fill="{c}" opacity=".45"/>')
  core.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{c}"/><circle cx="{x:.1f}" cy="{y:.1f}" r="{r*.45:.1f}" fill="#fff"/>')
o.append('<g filter="url(#glow)">'+''.join(glow)+'</g><g>'+''.join(core)+'</g>')
# skyline
def shapes():
  g=G
  p=[]
  # Gobekli T pillars
  for x in (128,150): p.append(f'<path d="M{x-3} {g}V{g-30}h-6v-8h24v8h-6V{g}z"/>')
  # Stonehenge
  for x in (318,348,378): p.append(f'<rect x="{x-12}" y="{g-34}" width="8" height="34"/><rect x="{x+4}" y="{g-34}" width="8" height="34"/><rect x="{x-14}" y="{g-41}" width="28" height="7"/>')
  # pyramid with shading
  p.append(f'<path d="M380 {g}L470 {g-118}L560 {g}z"/>')
  # Parthenon
  x0=575;p.append(f'<path d="M{x0} {g-50}L{x0+60} {g-72}L{x0+120} {g-50}z"/><rect x="{x0}" y="{g-50}" width="120" height="7"/><rect x="{x0-6}" y="{g-8}" width="132" height="8"/>'+''.join(f'<rect x="{x0+4+k*14.6}" y="{g-43}" width="8" height="35"/>' for k in range(8)))
  # Colosseum
  x0=690;p.append(f'<path d="M{x0} {g}V{g-60}q55 -10 110 0V{g}z"/>')
  # Hagia Sophia
  x0=812;p.append(f'<path d="M{x0} {g}V{g-40}h14v-10a42 30 0 0 1 84 0v10h14V{g}z"/><rect x="{x0+54}" y="{g-92}" width="4" height="12"/><rect x="{x0-14}" y="{g-88}" width="6" height="88"/><path d="M{x0-15} {g-88}l4 -14 4 14z"/><rect x="{x0+120}" y="{g-88}" width="6" height="88"/><path d="M{x0+119} {g-88}l4 -14 4 14z"/>')
  # Notre-Dame
  x0=950;p.append(f'<path d="M{x0} {g}V{g-92}h26V{g-58}h44V{g-92}h26V{g}z"/><path d="M{x0+40} {g-58}l3 -60 3 60z"/>')
  # Brunelleschi dome
  x0=1060;p.append(f'<path d="M{x0} {g}V{g-40}h16V{g-58}h8c4 -40 30 -52 36 -56c6 4 32 16 36 56h8v18h16V{g}z"/><rect x="{x0+56}" y="{g-122}" width="8" height="12"/><path d="M{x0+55} {g-122}l5 -10 5 10z"/>')
  # factory
  x0=1170;p.append(f'<path d="M{x0} {g}V{g-40}l22 -16v16l22 -16v16l22 -16v16l22 -16v{56}z"/><rect x="{x0+14}" y="{g-120}" width="10" height="90"/><rect x="{x0+70}" y="{g-104}" width="10" height="70"/>')
  # Eiffel
  x0=1305;p.append(f'<path d="M{x0-42} {g}C{x0-20} {g-60} {x0-8} {g-150} {x0-3} {g-222}h6C{x0+8} {g-150} {x0+20} {g-60} {x0+42} {g}h-14c-6 -16 -18 -24 -28 -24s-22 8 -28 24z"/><rect x="{x0-1}" y="{g-238}" width="2" height="18"/><rect x="{x0-24}" y="{g-72}" width="48" height="5"/><rect x="{x0-13}" y="{g-142}" width="26" height="4"/>')
  # skyscrapers
  x0=1370
  for dx,w,h in [(0,26,120),(30,30,190),(64,22,150),(90,34,250),(128,24,170)]:
    p.append(f'<rect x="{x0+dx}" y="{g-h}" width="{w}" height="{h}"/>')
  p.append(f'<rect x="{x0+90+12}" y="{g-282}" width="10" height="32"/><rect x="{x0+90+16}" y="{g-300}" width="2" height="20"/>')
  # rocket
  x0=1540;p.append(f'<path d="M{x0} {g-300}c8 10 10 22 10 40v46l8 12h-36l8 -12v-46c0 -18 2 -30 10 -40z"/>')
  return ''.join(p)
s=shapes()
o.append('<path d="M1540 %d q-10 60 0 200" stroke="#ffc77a" stroke-width="3" fill="none" opacity=".35" stroke-dasharray="2 7"/>'%(G-196))
o.append(f'<g fill="#ffb27a" opacity=".55" transform="translate(2.5 -1.5)">{s}</g><g fill="url(#gland)">{s}</g>')
o.append(f'<path d="M0 {G}H{W}V{H}H0z" fill="#070a1a"/><path d="M0 {G}H{W}" stroke="#ffb27a" stroke-opacity=".35"/>')
# axis
ticks=[(-10000,'10.000 a.C.'),(-3000,'3000 a.C.'),(1,'anno 1'),(1000,'1000'),(1500,'1500'),(1800,'1800'),(1900,'1900'),(2026,'oggi')]
for y,l in ticks:
  x=X(y); o.append(f'<path d="M{x:.0f} {G}v8" stroke="#a9adbf"/><text x="{x:.0f}" y="{G+28}" text-anchor="middle">{l}</text>')
o.append('</svg>')
open('hero.svg','w').write(''.join(o)); print(len(''.join(o)))
