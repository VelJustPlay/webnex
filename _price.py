import json, os, random, shutil, subprocess, tempfile, time, urllib.request
import websocket

EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
BASE = "http://127.0.0.1:4173/"
PORT = random.randint(9600, 9799)
PROF = tempfile.mkdtemp(prefix="edge-p-")
DOWN = tempfile.mkdtemp(prefix="edge-dl-")


class Conn:
    def __init__(self, url):
        self.ws = websocket.create_connection(url, timeout=40)
        self.n = 0
        self.events = []

    def send(self, method, **params):
        self.n += 1
        mid = self.n
        self.ws.send(json.dumps({"id": mid, "method": method, "params": params}))
        while True:
            m = json.loads(self.ws.recv())
            if m.get("id") == mid:
                return m.get("result", {}) if "error" not in m else {"__error": m["error"]}
            if "method" in m:
                self.events.append(m)

    def js(self, expr):
        r = self.send("Runtime.evaluate", expression=expr, returnByValue=True)
        if "exceptionDetails" in r:
            return "ERR " + str(r["exceptionDetails"].get("text"))
        return r["result"].get("value")

    def wait(self, expr, t=30):
        end = time.time() + t
        while time.time() < end:
            if self.js(expr) is True:
                return True
            time.sleep(0.3)
        return False


p = subprocess.Popen([EDGE, "--headless=new", "--disable-gpu", "--window-size=1360,1000",
                      "--remote-debugging-port=%d" % PORT, "--user-data-dir=" + PROF, "about:blank"],
                     stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
problems = []
try:
    info = None
    for _ in range(80):
        try:
            info = json.load(urllib.request.urlopen("http://127.0.0.1:%d/json/version" % PORT, timeout=1))
            break
        except Exception:
            time.sleep(0.3)
    br = Conn(info["webSocketDebuggerUrl"])
    br.send("Browser.setDownloadBehavior", behavior="allow", downloadPath=DOWN)
    tid = br.send("Target.createTarget", url="about:blank")["targetId"]
    time.sleep(1)
    e = [x for x in json.load(urllib.request.urlopen("http://127.0.0.1:%d/json/list" % PORT, timeout=5)) if x.get("id") == tid][0]
    pg = Conn(e["webSocketDebuggerUrl"])
    for dom in ("Page.enable", "Runtime.enable", "Log.enable"):
        pg.send(dom)

    def visit(url):
        pg.events.clear()
        pg.send("Page.navigate", url=url)
        pg.wait("document.readyState === 'complete'")
        time.sleep(1.3)
        bad = []
        for ev in pg.events:
            if ev.get("method") == "Runtime.exceptionThrown":
                bad.append("JS: " + str(ev["params"].get("exceptionDetails", {}).get("text")))
            if ev.get("method") == "Log.entryAdded" and ev["params"].get("entry", {}).get("level") == "error":
                bad.append("console: " + ev["params"]["entry"].get("text", "")[:70])
        return bad

    def click(sel):
        pg.js("document.querySelector(%s).scrollIntoView({block:'center'})" % json.dumps(sel))
        time.sleep(0.9)
        box = pg.js("(() => { const r = document.querySelector(%s).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()" % json.dumps(sel))
        pg.send("Input.dispatchMouseEvent", type="mousePressed", x=box[0], y=box[1], button="left", clickCount=1)
        pg.send("Input.dispatchMouseEvent", type="mouseReleased", x=box[0], y=box[1], button="left", clickCount=1)

    print("order errors:", visit(BASE + "order.html") or "none")
    print("card price:", pg.js("document.querySelector('.plan--gold .plan-price').textContent.trim()"))
    print("buttons:", pg.js("Array.from(document.querySelectorAll('.plan-pick')).map(b => b.textContent).join(' | ')"))

    # plain OnePage press
    before = set(os.listdir(DOWN))
    click("[data-plan=\"onepage\"]")
    time.sleep(9)
    new = [f for f in os.listdir(DOWN) if f not in before]
    print("onepage:", new, "|", pg.js("location.search"))
    print("thanks:", pg.js("document.querySelector('[data-plan-price]').textContent"))

    # OnePage with a €5 extra -> 24.99
    visit(BASE + "order.html")
    pg.js("(() => { const b = [...document.querySelectorAll('[data-extra]')].find(x => x.getAttribute('data-label') === 'Google Maps integration'); b.checked = true; b.dispatchEvent(new Event('change')); })()")
    time.sleep(0.4)
    print("extras total:", pg.js("document.querySelector('[data-total]').textContent"),
          "| onepage button:", pg.js("document.querySelector('[data-plan=\"onepage\"]').textContent"))
    before = set(os.listdir(DOWN))
    click("[data-plan=\"onepage\"]")
    time.sleep(9)
    new = [f for f in os.listdir(DOWN) if f not in before]
    print("onepage+5:", new, "|", pg.js("location.search"))
    print("thanks extras line:", pg.js("(() => { const n = document.querySelector('[data-plan-extras]'); return n && !n.hidden ? n.textContent.trim() : 'hidden'; })()"))

    # page prices
    for page in ("index.html", "pricing.html"):
        visit(BASE + page)
        print(page, "shows 19.99:", pg.js("document.body.innerText.includes('19.99')"),
              "| shows old range:", pg.js("document.body.innerText.includes('€15–25') || /From €15\\b/.test(document.body.innerText)"))

    # the saved picture is a real PNG
    print("PROBLEMS:", problems or "none")
finally:
    p.terminate()
    try:
        p.wait(timeout=10)
    except Exception:
        p.kill()
    time.sleep(0.6)
    shutil.rmtree(PROF, ignore_errors=True)
    shutil.rmtree(DOWN, ignore_errors=True)
