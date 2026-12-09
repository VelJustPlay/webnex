"""Small Chromium driver that waits for each step. Test tool only."""
import json
import os
import shutil
import subprocess
import tempfile
import time
import urllib.request

import websocket


class Browser:
    def __init__(self, edge, port):
        self.port = port
        self.profile = tempfile.mkdtemp(prefix="edge-prof-")
        self.downloads = tempfile.mkdtemp(prefix="edge-dl-")
        self.proc = subprocess.Popen(
            [edge, "--headless=new", "--disable-gpu", "--window-size=1280,1000",
             "--remote-debugging-port=%d" % port, "--user-data-dir=" + self.profile,
             "--no-first-run", "about:blank"],
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
        self.ws = None
        self.n = 0
        for _ in range(80):
            try:
                info = json.load(urllib.request.urlopen("http://127.0.0.1:%d/json/version" % port, timeout=1))
                self.ws = websocket.create_connection(info["webSocketDebuggerUrl"], timeout=30)
                break
            except Exception:
                time.sleep(0.25)
        self.call("Browser.setDownloadBehavior", behavior="allow", downloadPath=self.downloads)

    def call(self, method, **params):
        self.n += 1
        mid = self.n
        self.ws.send(json.dumps({"id": mid, "method": method, "params": params}))
        while True:
            msg = json.loads(self.ws.recv())
            if msg.get("id") == mid:
                if "error" in msg:
                    raise RuntimeError(method + ": " + json.dumps(msg["error"]))
                return msg.get("result", {})

    def close(self):
        self.proc.terminate()
        try:
            self.proc.wait(timeout=10)
        except Exception:
            self.proc.kill()
        time.sleep(0.6)
        shutil.rmtree(self.profile, ignore_errors=True)
        shutil.rmtree(self.downloads, ignore_errors=True)


class Page:
    def __init__(self, browser, url):
        self.b = browser
        target = browser.call("Target.createTarget", url=url)["targetId"]
        self.ws = None
        for _ in range(60):
            entries = json.load(urllib.request.urlopen("http://127.0.0.1:%d/json/list" % browser.port, timeout=5))
            entry = [x for x in entries if x.get("id") == target]
            if entry:
                try:
                    ws = websocket.create_connection(entry[0]["webSocketDebuggerUrl"], timeout=30)
                except Exception:
                    time.sleep(0.25)
                    continue
                self.n = 0
                self.ws = ws
                break
            time.sleep(0.25)
        self.call("Runtime.enable")
        self.wait("location.href.indexOf('about:blank') === -1", 15)
        self.wait("document.readyState === 'complete'", 20)
        self.call("Runtime.evaluate", expression="1", returnByValue=True)  # sync point

    def call(self, method, **params):
        self.n += 1
        mid = self.n
        self.ws.send(json.dumps({"id": mid, "method": method, "params": params}))
        while True:
            msg = json.loads(self.ws.recv())
            if msg.get("id") == mid:
                if "error" in msg:
                    raise RuntimeError(method + ": " + json.dumps(msg["error"]))
                return msg.get("result", {})

    def js(self, expression):
        r = self.call("Runtime.evaluate", expression=expression, returnByValue=True)
        if "exceptionDetails" in r:
            return "ERROR " + json.dumps(r["exceptionDetails"])[:160]
        return r["result"].get("value")

    def wait(self, expression, timeout=10):
        end = time.time() + timeout
        while time.time() < end:
            value = self.js(expression)
            if value is True or value not in (False, None, "", "ERROR"):
                if value is not False:
                    return True
            time.sleep(0.25)
        return False

    def scroll_to(self, selector):
        return self.js("(() => { const e = document.querySelector('%s'); if (!e) return 'missing'; window.scrollTo(0, e.getBoundingClientRect().top + window.scrollY - 300); return 'scrolled'; })()" % selector)

    def click(self, selector):
        box = self.js("""(() => {
          const e = document.querySelector('%s');
          if (!e) return 'missing';
          const r = e.getBoundingClientRect();
          if (r.top < 0 || r.bottom > innerHeight) return 'off screen ' + Math.round(r.top);
          const hit = document.elementFromPoint(Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2));
          if (!hit || (hit !== e && !e.contains(hit))) return 'covered by ' + (hit ? hit.tagName + '.' + hit.className : 'nothing');
          return JSON.stringify({x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2)});
        })()""" % selector)
        if not str(box).startswith("{"):
            return box
        point = json.loads(box)
        for kind in ("mouseMoved", "mousePressed", "mouseReleased"):
            self.call("Input.dispatchMouseEvent", type=kind, x=point["x"], y=point["y"], button="left", clickCount=1)
            time.sleep(0.06)
        return box

    def files(self):
        out = []
        for name in os.listdir(self.b.downloads):
            raw = open(os.path.join(self.b.downloads, name), "rb").read()
            out.append((name, raw[:8] == b"\x89PNG\r\n\x1a\n", len(raw)))
        return out
