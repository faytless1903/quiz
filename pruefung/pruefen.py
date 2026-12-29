#!/usr/bin/env python3
"""Prüft Quizless vor dem Veröffentlichen. Aufruf: python3 pruefung/pruefen.py [spiel,spiel]
Braucht: pip install playwright websockets und einen Chrome (oder: playwright install chromium). Endet mit Fehlercode 1, wenn etwas nicht stimmt.
Spielt nicht über den echten Server: Ein kleiner Vermittler auf diesem Rechner ersetzt ihn."""
import asyncio,functools,glob,http.server,json,os,re,shutil,subprocess,sys,threading
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
ORT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(ORT)
WEB,WS=8871,8872;R=f'http://127.0.0.1:{WEB}/';fehler=[]
def f(t):
    if t not in fehler:fehler.append(t);print('  FEHLER',t,flush=True)

# ---------- 1. Dateien ----------
def lies(p):return open(p,encoding='utf-8').read()
def dateien():
    seiten=[p for p in glob.glob('**/index.html',recursive=True)];stand={}
    for s in seiten:
        for z,v in re.findall(r'(?:src|href)="([^":#?]+\.(?:js|css))(?:\?v=(\d+))?"',lies(s)):
            ziel=os.path.normpath(os.path.join(os.path.dirname(s),z))
            if not os.path.exists(ziel):f(f'{s}: {z} fehlt')
            stand.setdefault(ziel,{}).setdefault(v,[]).append(s)
    for z,v in stand.items():
        if len(v)>1:f(f'{z} hat verschiedene Versionsnummern: {", ".join(v)}')
    if shutil.which('node'):
        for p in glob.glob('**/*.js',recursive=True):
            r=subprocess.run(['node','--check',p],capture_output=True,text=True)
            if r.returncode:f(f'{p}: {r.stderr.strip().splitlines()[0] if r.stderr else "Syntaxfehler"}')
    # Geänderte Skripte brauchen eine höhere Nummer hinter ?v=, sonst sehen Spieler die alte Fassung
    git=lambda *a:subprocess.run(['git',*a],capture_output=True,text=True)
    if git('rev-parse','origin/main').returncode==0:
        for p in git('diff','--name-only','origin/main').stdout.split('\n'):
            for v,ss in stand.get(p,{}).items():
                alt=git('show',f'origin/main:{ss[0]}').stdout;m=re.search(re.escape(os.path.basename(p))+r'\?v=(\d+)',alt)
                if m and v==m[1]:f(f'{p} ist geändert, aber die Nummer ?v={v} ist gleich geblieben')
    # Gleiche Namen für Animationen überschreiben sich gegenseitig
    kf=lambda p:re.findall(r'@keyframes\s+([\w-]+)',lies(p));gem={n:p for p in glob.glob('gemeinsam/*.js')+glob.glob('gemeinsam/*.css') for n in kf(p)}
    for s in seiten:
        for n in kf(s):
            if n in gem:f(f'{s}: Animation „{n}“ gibt es schon in {gem[n]}')

# ---------- 2. Server ----------
class Still(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
def server():
    http.server.ThreadingHTTPServer.allow_reuse_address=True
    s=http.server.ThreadingHTTPServer(('127.0.0.1',WEB),functools.partial(Still,directory=ORT));threading.Thread(target=s.serve_forever,daemon=True).start()
    bereit=threading.Event()
    async def vermittler():
        import websockets
        offen={}
        async def einer(ws):
            try:
                async for m in ws:
                    d=json.loads(m)
                    if d['event']=='broadcast':
                        for o,t in list(offen.items()):
                            if o is not ws and t==d['topic']:
                                try:await o.send(json.dumps(dict(topic=d['topic'],event='broadcast',payload=d['payload'])))
                                except Exception:pass
                    else:
                        if d['event']=='phx_join':offen[ws]=d['topic']
                        await ws.send(json.dumps(dict(topic=d['topic'],event='phx_reply',ref=d.get('ref'),payload=dict(status='ok',response={}))))
            except Exception:pass
            finally:offen.pop(ws,None)
        async with websockets.serve(einer,'127.0.0.1',WS,max_size=None):bereit.set();await asyncio.Future()
    threading.Thread(target=lambda:asyncio.run(vermittler()),daemon=True).start();bereit.wait(10)

# ---------- 3. Spiele ----------
BREITEN=[(1024,700),(1366,650),(1440,900),(1707,850),(1920,950),(2560,1300)]
# Was liegt unter den festen Knöpfen, sitzen sie richtig, ragt etwas aus dem Bild?
BLICK=r"""()=>{const o=[],da=b=>b&&b.getClientRects().length&&b.getBoundingClientRect().width;
const re=[...document.querySelectorAll('.mbox>button,.ecke>button')].filter(da),li=[...document.querySelectorAll('.bar>.zur,.zur.fest,.oben .zur,#nav #b-exit')].filter(da);
const pos=b=>{const r=b.getBoundingClientRect();return[Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)].join()};
for(const gr of[re,li]){if(!gr.length)continue;const k=gr.map(b=>b.getBoundingClientRect()),L=Math.min(...k.map(r=>r.left))-3,T=Math.min(...k.map(r=>r.top)),B=Math.max(...k.map(r=>r.bottom)),X=Math.max(...k.map(r=>r.right))+(gr===li?3:0);
 if(X>innerWidth+3||L<-3)o.push('Knopf ragt aus dem Bild');
 for(const e of document.querySelectorAll('body *')){if(e.closest('.mbox,.ecke,.zur,#b-exit,#lautfeld,dialog,.konf,style,script,.deko,.fenster,.brett>svg,#blasen,canvas,.mehr')||gr.some(b=>e.contains(b)))continue;const c=getComputedStyle(e);if(c.visibility==='hidden'||c.display==='none'||c.opacity==='0'||c.clipPath!=='none'||c.clip!=='auto'||e.getBoundingClientRect().width<2)continue;
  const rs=[];for(const n of e.childNodes)if(n.nodeType===3&&n.textContent.trim()){const r=document.createRange();r.selectNodeContents(n);rs.push(...r.getClientRects())}
  if(e.matches('button,input,.chip,.zl,.av,svg,img,.sp,.spk,.barb,.info,.wurf,.tm,.pp,.feld,.ka'))rs.push(e.getBoundingClientRect());
  if(rs.some(r=>r.width&&r.right>L+1&&r.left<X-1&&r.bottom>T+1&&r.top<B-1))o.push('„'+(e.textContent.trim().slice(0,30)||e.className?.baseVal||e.className||e.tagName)+'“ liegt unter '+(gr===re?'den Knöpfen oben rechts':'„Zur Lobby“'))}}
return{o:[...new Set(o)].slice(0,3),re:Object.fromEntries(re.map(b=>[b.className.split(' ')[0],pos(b)])),li:li[0]?pos(li[0]):''}}"""
QUER="()=>document.documentElement.scrollWidth-innerWidth"
# Knöpfe und Bauplätze dürfen leuchten, aber nicht wandern
WANDERT="""async()=>{const x=[...document.querySelectorAll('.ort .puls,#app button')].slice(0,80),m=x.map(()=>[1e9,-1e9]),t=performance.now();while(performance.now()-t<1300){x.forEach((e,i)=>{const r=e.getBoundingClientRect(),c=r.top+r.height/2+(r.left+r.width/2)*3;m[i]=[Math.min(m[i][0],c),Math.max(m[i][1],c)]});await new Promise(requestAnimationFrame)}
return x.map((e,i)=>[m[i][1]-m[i][0],e.id||e.getAttribute('class')||e.tagName]).filter(a=>a[0]>4&&a[0]<1e8).slice(0,2)}"""
soll={}
def pruefe_gruppe(spiele,erst):
    with sync_playwright() as p:
        weg=next((x for x in('/usr/bin/google-chrome','/usr/bin/chromium') if os.path.exists(x)),None)
        br=p.chromium.launch(**(dict(executable_path=weg) if weg else {}),args=['--no-sandbox','--autoplay-policy=no-user-gesture-required']);wo=['Start']
        def neu(wer,w=1440,h=900,**k):
            c=br.new_context(viewport=dict(width=w,height=h),**k);c.add_init_script(f"window.QUIZ_WS=window.HOL_WS='ws://127.0.0.1:{WS}/'")
            c.route(lambda u:not u.startswith(R),lambda r:r.abort());g=c.new_page()
            g.on('pageerror',lambda e:f(f'{wo[0]} ({wer}): {str(e)[:160]}'));return g
        rahmen=lambda g:next((x for x in g.frames if x!=g.main_frame),None)
        def warte(g,ja=True):
            for _ in range(80):
                x=rahmen(g)
                if (x is not None)==ja:return x
                g.wait_for_timeout(100)
            raise Exception('Spiel lädt nicht' if ja else 'Spiel schließt nicht')
        def blick(g,x,n,links=True):
            for b,h in BREITEN:
                g.set_viewport_size(dict(width=b,height=h));g.wait_for_timeout(70);r=x.evaluate(BLICK)
                for t in r['o']:f(f'{n} bei {b}x{h}: {t}')
                if not links:continue
                # überall dieselbe Stelle; Schach hat auf schmalen Bildschirmen eine eigene Leiste
                for k,v in[*r['re'].items(),*([('zur',r['li'])] if r['li'] and not(n.startswith('schach') and b<1181) else [])]:
                    if soll.setdefault((k,b,h),(v,n))[0]!=v:f(f'{n} bei {b}x{h}: Knopf „{k}“ sitzt bei {v}, in {soll[(k,b,h)][1]} bei {soll[(k,b,h)][0]}')
        a=neu('Admin');a.goto(R);a.fill('#name','Anna');
        if erst:blick(a,a,'Startseite')
        a.click('#b-new');code=a.inner_text('.code strong');g=[a]
        for n in('Ben','Cem','Dana'):
            m=neu(n,390,760,has_touch=True,is_mobile=True) if n=='Ben' else neu(n);m.goto(R+'#'+code);m.fill('#myname',n);m.click('#f-name button');g.append(m)
        a.wait_for_function("S.pl.length===4&&S.pl.every(p=>p.name!=='Gast')")
        if erst:
            wo[0]='Lobby';blick(a,a,'Lobby')
            # Spieleabend: zwei Spiele planen, starten, wieder beenden
            a.click('#b-plan');[a.click(f'[data-spiel="{o}/"]') for o in('gedanke','spuren')];a.click('#b-abend0');a.wait_for_selector('.atab');blick(a,a,'Spieleabend');a.click('#b-abendweg');a.click('#b-abendweg');a.wait_for_selector('#b-plan')
        for o in spiele:
            wo[0]=o
            try:
                a.click(f'[data-spiel="{o}/"]')
                if a.query_selector('#b-los:disabled'):f(f'{o}: lässt sich zu viert nicht starten');continue
                a.click('#b-los');x=warte(a);y=warte(g[1]);x.wait_for_selector('#b-make,.btn.go',timeout=8000);x.wait_for_function("typeof S==='undefined'||S.pl.filter(p=>p.on).length>=4",timeout=8000);blick(a,x,o+' Einstellungen')
                a.set_viewport_size(dict(width=1440,height=900));(x.query_selector('#b-make') or x.query_selector('.btn.go')).click();a.wait_for_timeout(700)
                if x.query_selector('#b-start'):x.click('#b-start');a.wait_for_timeout(500)
                if x.evaluate("typeof S==='undefined'?'play':S.phase")!='play' and o!='song-quiz':f(f'{o}: startet nicht');continue
                for w,n in x.evaluate(WANDERT):f(f'{o}: „{n}“ wandert um {round(w)} Pixel')
                blick(a,x,o+' Spiel')
                q=y.evaluate(QUER)
                if q>1:f(f'{o}: am Handy {q} Pixel zu breit')
                if x.evaluate("typeof schluss==='function'") and o!='schach':
                    x.evaluate('()=>{schluss();push()}');x.wait_for_selector('.podest',timeout=3000);blick(a,x,o+' Endstand')
            except Exception as e:f(f'{o}: {str(e).splitlines()[0][:160]}')
            a.evaluate('LOBBY.zurLobby()');warte(a,False);a.wait_for_timeout(250)
        br.close()
if __name__=='__main__':
    print('Dateien …',flush=True);dateien();server()
    alle=re.findall(r"ordner:'([\w-]+)/'",lies('spiele.js'));wahl=[s for s in alle if len(sys.argv)<2 or s in sys.argv[1].split(',')];n=min(3,len(wahl))
    print(f'{len(wahl)} Spiele …',flush=True)
    with ThreadPoolExecutor(n) as ex:list(ex.map(lambda k:pruefe_gruppe(wahl[k::n],k==0),range(n)))
    print(f'\n{len(fehler)} Fehler, nicht veröffentlichen.' if fehler else '\nAlles in Ordnung.');sys.exit(bool(fehler))
