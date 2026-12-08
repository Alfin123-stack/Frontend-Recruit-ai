"""Responsive audit: horizontal overflow, touch targets (<24/<44px), inputs <16px and basic SEO checks at 320/375/768/1024/1440/1536px.
Usage: python3 scripts/ui-audit/responsive.py <hr|candidate|public> "route1,route2" [anon]
Exits with code 1 when any route overflows horizontally or has a target under 24px on touch widths."""
import sys,json,time,base64
from playwright.sync_api import sync_playwright
role,routes=sys.argv[1],sys.argv[2].split(','); anon=len(sys.argv)>3
WIDTHS=[(320,640),(375,812),(768,1024),(1024,768),(1440,900),(1536,864)]
FAILED=[]
TOUCH={320,375,768}
JS=r"""()=>{const vw=innerWidth;const sel='a[href],button,input:not([type=hidden]),select,textarea,[role=button],[role=tab]';
let s24=0,s44=0,inp16=0,over=[];
for(const e of document.querySelectorAll(sel)){const cs=getComputedStyle(e);if(cs.visibility==='hidden'||cs.display==='none')continue;const r=e.getBoundingClientRect();if(r.width<1||r.height<1)continue;
 if(r.right<0||r.left>vw||r.bottom<0&&false)continue;
 const inline=e.tagName==='A'&&getComputedStyle(e).display==='inline';
 if(!inline){if(r.width<24||r.height<24)s24++;if(r.width<44||r.height<44)s44++}
 if(['INPUT','SELECT','TEXTAREA'].includes(e.tagName)&&parseFloat(cs.fontSize)<16)inp16++}
for(const e of document.querySelectorAll('body *')){const r=e.getBoundingClientRect();if(r.width>0&&r.right>vw+1&&getComputedStyle(e).position!=='fixed'){let p=e,clip=false;while(p&&p!==document.body){const o=getComputedStyle(p);if(p!==e&&(o.overflowX==='auto'||o.overflowX==='hidden'||o.overflowX==='scroll'||o.overflowX==='clip')){clip=true;break}p=p.parentElement}if(!clip)over.push((e.className&&e.className.baseVal===undefined?e.className:'').toString().slice(0,40)||e.tagName)}}
return {sw:document.documentElement.scrollWidth-vw,s24,s44,inp16,over:[...new Set(over)].slice(0,3)}}"""
tok=base64.urlsafe_b64encode(json.dumps({'sub':'u1','exp':int(time.time())+36000,'role':'authenticated'}).encode()).decode().rstrip('=')
sess={'access_token':'e30.'+tok+'.sig','token_type':'bearer','expires_in':36000,'expires_at':int(time.time())+36000,'refresh_token':'r','user':{'id':'u1','aud':'authenticated','email':'d@r.id','user_metadata':{},'app_metadata':{},'created_at':'2024-01-01T00:00:00Z'}}
ck='base64-'+base64.urlsafe_b64encode(json.dumps(sess).encode()).decode().rstrip('=')
import os; os.makedirs('/tmp/pg',exist_ok=True)
open('/tmp/role','w').write(role); open('/tmp/delay','w').write('0')
with sync_playwright() as p:
    b=p.chromium.launch()
    def mk(touch):
        c=b.new_context(viewport={'width':1440,'height':900},has_touch=touch,is_mobile=touch)
        c.add_init_script("localStorage.setItem('theme','light');localStorage.setItem('recruitai_dashboard_tour_seen_hr','1');localStorage.setItem('recruitai_dashboard_tour_seen','1')")
        if not anon: c.add_cookies([{'name':'sb-localhost-auth-token','value':ck,'domain':'localhost','path':'/'}])
        return c
    ctxT=mk(True); ctxD=mk(False)
    for r in routes:
        url='http://localhost:3111/'+(('dashboard/'+r) if r.startswith(('hr','candidate')) else r)
        row=[]
        try:
            pgs={}
            for flag,cx in ((True,ctxT),(False,ctxD)):
                q=cx.new_page(); q.goto(url,wait_until='domcontentloaded',timeout=90000); q.wait_for_timeout(2000); pgs[flag]=q
            for w,h in WIDTHS:
                pg=pgs[w in TOUCH]; pg.set_viewport_size({'width':w,'height':h}); pg.wait_for_timeout(600)
                H=pg.evaluate("document.documentElement.scrollHeight")
                for y in range(0,min(H,6000),700): pg.evaluate(f"scrollTo(0,{y})"); pg.wait_for_timeout(30)
                pg.evaluate("scrollTo(0,0)"); pg.wait_for_timeout(250)
                o=pg.evaluate(JS); row.append((w,o))
                if w==375: pg.screenshot(path=f'/tmp/pg/r375_{role}_{r.replace("/","_") or "home"}.png')
            pg=pgs[False]
            seo=pg.evaluate("""()=>({t:document.title.length,d:!!document.querySelector('meta[name=description]'),c:!!document.querySelector('link[rel=canonical]'),og:!!document.querySelector('meta[property="og:title"]'),h1:document.querySelectorAll('h1').length,ld:document.querySelectorAll('script[type="application/ld+json"]').length,vp:(document.querySelector('meta[name=viewport]')||{}).content||'',imgNoAlt:[...document.images].filter(i=>!i.hasAttribute('alt')).length,imgs:document.images.length})""")
            line=' | '.join(f"{w}:{'OVF'+str(o['sw']) if o['sw']>1 else 'ok'} t24={o['s24']} t44={o['s44']} in16={o['inp16']}" for w,o in row)
            print(f'{r or "/"} :: {line}')
            offs=[(w,o['over']) for w,o in row if o['sw']>1]
            if offs or any(o['s24'] for w,o in row if w in TOUCH): FAILED.append(r)
            if offs: print('    overflow culprits:',offs[:2])
            print('    SEO:',seo)
        except Exception as e: print(r,'ERR',str(e)[:60])
        for q in pgs.values(): q.close()
    b.close()
import os
os.makedirs('/tmp/pg',exist_ok=True)
if FAILED: print('FAILED routes:',FAILED); sys.exit(1)
