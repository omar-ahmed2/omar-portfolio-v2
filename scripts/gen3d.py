import re, json, colorsys, pathlib, xml.dom.minidom as minidom

ROOT = pathlib.Path.home()/'proto-v4'
data = json.load(open('/tmp/si-data.json'))['icons']
by_title = {i['title']: i['hex'] for i in data}
src = (ROOT/'src/data/icons.ts').read_text()

TECHS = [('react','React'),('typescript','TypeScript'),('javascript','JavaScript'),('html5','HTML5'),
 ('css3','CSS3'),('tailwindcss','Tailwind CSS'),('redux','Redux'),('framer','Framer'),
 ('gsap','GreenSock'),('supabase','Supabase'),('express','Express'),('socketdotio','Socket.io'),
 ('firebase','Firebase'),('googlegemini','Google Gemini'),('vite','Vite'),('git','Git'),
 ('github','GitHub'),('vercel','Vercel'),('netlify','Netlify'),('capacitor','Capacitor')]

def body_of(key):
    m = re.search(r'"%s": \{\s*"body": "(.*?)",\s*"fill": (true|false)' % key, src, re.S)
    if not m: return None
    return m.group(1).replace('\\"', '"')

def hx(h):
    h = h.lstrip('#'); return tuple(int(h[i:i+2],16) for i in (0,2,4))
def hexs(t): return '#%02x%02x%02x' % tuple(max(0,min(255,int(c))) for c in t)
def shade(h, f):
    r,g,b = [c/255 for c in hx(h)]
    hh,l,s = colorsys.rgb_to_hls(r,g,b)
    l = l*f if f < 1 else l + (1-l)*(f-1)
    return hexs(tuple(c*255 for c in colorsys.hls_to_rgb(hh, max(0,min(1,l)), s)))

out = ROOT/'public/assets/3d'; out.mkdir(parents=True, exist_ok=True)
made, missing = [], []
for key, title in TECHS:
    body = body_of(key); hexv = by_title.get(title)
    if not body or not hexv:
        missing.append((key, 'body' if not body else 'colour')); continue
    inner = re.sub(r'\s*fill="[^"]*"', '', body)
    base = '#'+hexv
    r,g,b = [c/255 for c in hx(base)]
    lum = 0.2126*r + 0.7152*g + 0.0722*b
    if lum < 0.30:   # black / near-black brands: chrome ramp so the glyph reads on dark bg
        light, base2, dark = '#ffffff', '#d3d7dc', '#8b9198'
        side, deep = '#6a6f77', '#474b51'
    else:
        base2 = base
        light, dark = shade(base,1.42), shade(base,0.60)
        side, deep = shade(base,0.40), shade(base,0.26)
    steps = 8
    off = 1.45
    layers = ''.join(
        '<g transform="translate(%.2f,%.2f)" fill="url(#s)">%s</g>' % (off*i/steps, off*i/steps, inner)
        for i in range(steps, 0, -1))
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="256" height="256">
<defs>
<linearGradient id="f" x1="0.15" y1="0" x2="0.85" y2="1"><stop offset="0" stop-color="{light}"/><stop offset="0.45" stop-color="{base2}"/><stop offset="1" stop-color="{dark}"/></linearGradient>
<linearGradient id="s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{side}"/><stop offset="1" stop-color="{deep}"/></linearGradient>
<linearGradient id="h" x1="0.1" y1="0" x2="0.62" y2="0.9"><stop offset="0" stop-color="#ffffff" stop-opacity="0.5"/><stop offset="0.5" stop-color="#ffffff" stop-opacity="0.05"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
<filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.6"/></filter>
</defs>
<ellipse cx="16.6" cy="27.6" rx="6.8" ry="1.6" fill="#000000" opacity="0.5" filter="url(#b)"/>
<g transform="translate(4,2.6)">{layers}</g>
<g transform="translate(4,2.6)" fill="url(#f)">{inner}</g>
<g transform="translate(4,2.6)" fill="url(#h)">{inner}</g>
</svg>'''
    p = out/(key+'.svg')
    p.write_text(svg)
    minidom.parse(str(p))  # validate
    made.append(key)
print('made', len(made), 'missing', missing)
