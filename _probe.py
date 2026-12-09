import json, shutil, subprocess, tempfile, time, urllib.request, websocket
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
prof = tempfile.mkdtemp(prefix="edge-p-")
p = subprocess.Popen([EDGE, "--headless=new", "--disable-gpu", "--remote-debugging-port=9375",
                      "--user-data-dir="+prof, "about:blank"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
try:
    info = None
    for _ in range(80):
        try:
            info = json.load(urllib.request.urlopen("http://127.0.0.1:9375/json/version", timeout=1)); break
        except Exception: time.sleep(0.25)
    ws = websocket.create_connection(info["webSocketDebuggerUrl"], timeout=30)
    n = [0]
    def call(method, **params):
        n[0] += 1; mid = n[0]
        ws.send(json.dumps({"id": mid, "method": method, "params": params}))
        while True:
            m = json.loads(ws.recv())
            if m.get("id") == mid:
                if "error" in m: raise RuntimeError(json.dumps(m["error"]))
                return m.get("result", {})
    t = call("Target.createTarget", url="http://127.0.0.1:4173/thanks.html?plan=premium")["targetId"]
    time.sleep(3)
    entry = [x for x in json.load(urllib.request.urlopen("http://127.0.0.1:9375/json/list", timeout=5)) if x.get("id") == t][0]
    w2 = websocket.create_connection(entry["webSocketDebuggerUrl"], timeout=30)
    m2 = [0]
    def js(expr):
        m2[0] += 1; mid = m2[0]
        w2.send(json.dumps({"id": mid, "method": "Runtime.evaluate", "params": {"expression": expr, "returnByValue": True, "awaitPromise": True}}))
        while True:
            m = json.loads(w2.recv())
            if m.get("id") == mid:
                r = m["result"]
                if "exceptionDetails" in r: return "JS ERROR " + json.dumps(r["exceptionDetails"])[:200]
                return r["result"].get("value")
    print("lib:", js("typeof window.webnexOrderCard"))
    print("script tag:", js("document.querySelector('script[src*=\"order-card\"]') ? document.querySelector('script[src*=\"order-card\"]').src : 'none'"))
    print("resources:", js("JSON.stringify(performance.getEntriesByType('resource').map(e => e.name.split('/').pop() + ' ' + e.transferSize).slice(-6))"))
    print("fetch status:", js("fetch('assets/order-card.js?v=8').then(r => r.status).catch(e => String(e))"))
    print("fetch defines:", js("new Promise(r => { const s = document.createElement('script'); s.src = 'assets/order-card.js?probe=1'; s.onload = () => r('loaded ' + typeof window.webnexOrderCard); s.onerror = () => r('load error'); document.body.appendChild(s); })"))
finally:
    p.terminate(); p.wait(timeout=10); time.sleep(0.5); shutil.rmtree(prof, ignore_errors=True)
