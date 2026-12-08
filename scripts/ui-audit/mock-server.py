"""Mock Supabase (:54321) and backend (:5000) server for UI audits. Fixtures: fixtures/<path>.json, e.g. api_applications_hr.json"""
import json,time,os
FIX=os.path.join(os.path.dirname(os.path.abspath(__file__)),'fixtures')
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
def rd(n,d=''):
    try: return open(os.path.join(os.environ.get('UI_AUDIT_TMP','/tmp'),n)).read().strip() or d
    except: return d
class H(BaseHTTPRequestHandler):
    def log_message(self,*a): pass
    def _send(self,code,obj):
        b=json.dumps(obj).encode(); self.send_response(code)
        for k,v in {'Content-Type':'application/json','Access-Control-Allow-Origin':'http://localhost:3111','Access-Control-Allow-Credentials':'true','Access-Control-Allow-Headers':'*, authorization, apikey, content-type, accept-profile, content-profile, prefer, x-client-info','Access-Control-Allow-Methods':'GET,POST,PATCH,PUT,DELETE,OPTIONS','Content-Length':str(len(b))}.items(): self.send_header(k,v)
        self.end_headers(); self.wfile.write(b)
    def do_OPTIONS(self): self._send(204,{})
    def handle_any(self):
        port=self.server.server_port; p=self.path.split('?')[0]; acc=self.headers.get('Accept','')
        if port==54321:
            if p.startswith('/rest/v1/users'):
                o={'id':'u1','role':rd('role','hr'),'full_name':'Dewi Anggraini'}
                return self._send(200,o if 'pgrst.object' in acc else [o])
            if p.startswith('/auth/v1'): return self._send(200,{'id':'u1','email':'demo@recruitai.id','user_metadata':{'full_name':'Dewi Anggraini'}})
            return self._send(200,{} if 'pgrst.object' in acc else [])
        time.sleep(float(rd('delay','0')))
        if p.startswith('/api/auth/me'): return self._send(200,{'id':'u1','email':'demo@recruitai.id','full_name':'Dewi Anggraini','role':rd('role','hr')})
        if p.startswith('/api/companies/me') or p=='/api/company': return self._send(200,{'id':'c1','name':'PT Contoh Karya','industry':'Teknologi','location':'Jakarta','description':'Perusahaan contoh.'})
        fx=os.path.join(FIX,p.strip('/').replace('/','_')+'.json')
        if os.path.exists(fx): return self._send(200,json.load(open(fx,encoding='utf8')))
        return self._send(200,[])
    do_GET=do_POST=do_PATCH=do_PUT=do_DELETE=handle_any
import threading
for port in (54321,5000):
    s=ThreadingHTTPServer(('127.0.0.1',port),H); threading.Thread(target=s.serve_forever,daemon=True).start()
while True: time.sleep(60)
