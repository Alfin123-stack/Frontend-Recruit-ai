"""Audit text contrast, blocks that do not match the theme, and elements stuck transparent.
Usage: python3 scripts/ui-audit/audit.py <hr|candidate|public> "route1,route2" <dark|light> [anon]
Dashboard routes: hr, hr/jobs, candidate/matches, etc. Threshold: 4.5:1 (3:1 for large text)."""
import sys,json,time,base64,os
BASE=os.environ.get('UI_AUDIT_BASE','http://localhost:3111')
TMP=os.environ.get('UI_AUDIT_TMP','/tmp')
OUT=os.environ.get('UI_AUDIT_OUT','ui-audit-out'); os.makedirs(OUT,exist_ok=True)
from playwright.sync_api import sync_playwright
role,routes,theme=sys.argv[1],sys.argv[2].split(','),sys.argv[3]
JS=r"""()=>{function parse(c){let m=c.match(/rgba?\(([^)]+)\)/);if(m){const a=m[1].split(',').map(x=>parseFloat(x));return {r:a[0],g:a[1],b:a[2],a:a.length>3?a[3]:1}}
m=c.match(/color\(srgb ([\d.\- ]+)(?:\/ ([\d.]+))?\)/);if(m){const a=m[1].trim().split(/\s+/).map(parseFloat);return {r:a[0]*255,g:a[1]*255,b:a[2]*255,a:m[2]===undefined?1:parseFloat(m[2])}}return null}
function lum(c){const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(c.r)+.7152*f(c.g)+.0722*f(c.b)}
function bgOf(el){let L=[];while(el){const c=parse(getComputedStyle(el).backgroundColor);if(c&&c.a>0){L.push(c);if(c.a>=.99)break}el=el.parentElement}
let base=parse(getComputedStyle(document.body).backgroundColor)||{r:255,g:255,b:255};if(L.length&&L[L.length-1].a>=.99)base={r:255,g:255,b:255};for(let i=L.length-1;i>=0;i--){const l=L[i];base={r:base.r*(1-l.a)+l.r*l.a,g:base.g*(1-l.a)+l.g*l.a,b:base.b*(1-l.a)+l.b*l.a}}return base}
const cls=e=>{let s=[],n=0;while(e&&n<3){s.push((e.className&&e.className.baseVal===undefined?e.className:'').toString().slice(0,50)||e.tagName);e=e.parentElement;n++}return s.join(' < ')};
const low=[],stuck=[],odd=[];const dark=document.documentElement.dataset.theme==='dark';
document.querySelectorAll('body *').forEach(el=>{if(['SCRIPT','STYLE'].includes(el.tagName))return;const cs=getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden')return;const r=el.getBoundingClientRect();
let op=1,e=el;while(e){op*=parseFloat(getComputedStyle(e).opacity);e=e.parentElement}
const t=[...el.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim().length>1).map(n=>n.textContent.trim()).join(' ');
if(t&&r.width>8&&r.height>8&&op<.05&&r.top<innerHeight*3){stuck.push(t.slice(0,24)+' :: '+cls(el));return}
if(r.width>=60&&r.height>=24){const c=parse(cs.backgroundColor);if(c&&c.a>=.8){const L=lum(c);if((dark&&L>.55&&r.width*r.height>8000)||(!dark&&L<.08&&r.width*r.height>60000))odd.push(Math.round(r.width)+'x'+Math.round(r.height)+' '+cls(el))}}
if(!t||r.width<2||r.height<2||op<.05)return;const fg=parse(cs.color);if(!fg)return;const bg=bgOf(el);const a=fg.a*op;const mix={r:fg.r*a+bg.r*(1-a),g:fg.g*a+bg.g*(1-a),b:fg.b*a+bg.b*(1-a)};
const L1=lum(mix),L2=lum(bg);const cr=(Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05);const fs=parseFloat(cs.fontSize),bold=parseInt(cs.fontWeight)>=700;const need=(fs>=24||(fs>=18.66&&bold))?3:4.5;
if(cr<need-0.3)low.push(cr.toFixed(1)+' "'+t.slice(0,24)+'" '+Math.round(fs)+'px :: '+cls(el))});
return {low,stuck,odd}}"""
tok=base64.urlsafe_b64encode(json.dumps({'sub':'u1','exp':int(time.time())+36000,'role':'authenticated'}).encode()).decode().rstrip('=')
sess={'access_token':'e30.'+tok+'.sig','token_type':'bearer','expires_in':36000,'expires_at':int(time.time())+36000,'refresh_token':'r','user':{'id':'u1','aud':'authenticated','email':'demo@recruitai.id','user_metadata':{'full_name':'Dewi Anggraini'},'app_metadata':{},'created_at':'2024-01-01T00:00:00Z'}}
ck='base64-'+base64.urlsafe_b64encode(json.dumps(sess).encode()).decode().rstrip('=')
open(TMP+'/role','w').write(role); open(TMP+'/delay','w').write('0')
tot=0
with sync_playwright() as p:
    b=p.chromium.launch(); ctx=b.new_context(viewport={'width':1440,'height':900})
    ctx.add_init_script(f"localStorage.setItem('theme','{theme}');localStorage.setItem('recruitai_dashboard_tour_seen_hr','1');localStorage.setItem('recruitai_dashboard_tour_seen','1')")
    if len(sys.argv)<5: ctx.add_cookies([{'name':'sb-localhost-auth-token','value':ck,'domain':'localhost','path':'/'}])
    for r in routes:
        url=f''+BASE+'/{r}' if not r.startswith(('hr','candidate')) else f''+BASE+'/dashboard/{r}'
        pg=ctx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)[:70]))
        try:
            pg.goto(url,wait_until='domcontentloaded',timeout=90000); pg.wait_for_timeout(4500)
            if '/login' in pg.url: print(r,'REDIRECT'); pg.close(); continue
            pg.screenshot(path=f'{OUT}/{theme}_{role}_{r.replace("/","_")}.png'); o=pg.evaluate(JS)
            tot+=len(o['low'])+len(o['odd'])+len(o['stuck'])
            print(f'[{theme}] {r}: low={len(o["low"])} odd={len(o["odd"])} stuck={len(o["stuck"])} err={errs[:1]}')
            for k in ('low','odd','stuck'):
                for x in o[k][:4]: print('    ',k,x)
        except Exception as e: print(r,'ERR',str(e)[:70])
        pg.close()
    b.close()
print('TOTAL',tot)
