"""Real clicks and downloads in Chromium. Errors are recorded from the first byte."""
import json
import os
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.request

import websocket

EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
PORT = 9362
BASE = "http://127.0.0.1:4173/"

HOOK = """
window.__errs = [];
window.addEventListener('error', function (e) { window.__errs.push(String(e.message || e.error)); });
window.addEventListener('unhandledrejection', function (e) { window.__errs.push('promise: ' + String(e.reason)); });
"""


class Conn:
    def __init__(self, url):
        self.ws = websocket.create_connection(url, timeout=30)
        self.n = 0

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

    def js(self, expr):
        r = self.call("Runtime.evaluate", expression=expr, returnByValue=True)
        if "exceptionDetails" in r:
            return "JS ERROR " + json.dumps(r["exceptionDetails"])[:160]
        return r["result"].get("value")

    def click_at(self, selector):
        box = json.loads(self.js("""(() => {
          const e = document.querySelector('%s');
          if (!e) return 'null';
          const r = e.getBoundingClientRect();
          return JSON.stringify({x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2)});
        })()""" % selector))
        for kind in ("mouseMoved", "mousePressed", "mouseReleased"):
            self.call("Input.dispatchMouseEvent", type=kind, x=box["x"], y=box["y"], button="left", clickCount=1)
            time.sleep(0.05)
        return box

    def scroll_to(self, selector):
        return self.js("(() => { const e = document.querySelector('%s'); if (!e) return 'missing'; window.scrollTo(0, e.getBoundingClientRect().top + window.scrollY - 320); return 'ok'; })()" % selector)


def run(name, url, before, selector, settle=7, phone=False):
    prof = tempfile.mkdtemp(prefix="edge-t-")
    down = tempfile.mkdtemp(prefix="edge-dl-")
    proc = subprocess.Popen(
        [EDGE, "--headless=new", "--disable-gpu", "--window-size=1280,1000",
         "--remote-debugging-port=%d" % PORT, "--user-data-dir=" + prof, "--no-first-run", "about:blank"],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    try:
        info = None
        for _ in range(80):
            try:
                info = json.load(urllib.request.urlopen("http://127.0.0.1:%d/json/version" % PORT, timeout=1))
                break
            except Exception:
                time.sleep(0.25)

        root = Conn(info["webSocketDebuggerUrl"])
        root.call("Browser.setDownloadBehavior", behavior="allow", downloadPath=down)
        target = root.call("Target.createTarget", url=url)["targetId"]
        time.sleep(0.6)
        entry = [x for x in json.load(urllib.request.urlopen("http://127.0.0.1:%d/json/list" % PORT, timeout=5)) if x.get("id") == target][0]
        page = Conn(entry["webSocketDebuggerUrl"])
        page.call("Page.enable")
        page.call("Runtime.enable")
        if phone:
            page.call("Emulation.setTouchEmulationEnabled", enabled=True, maxTouchPoints=5)
            page.call("Emulation.setUserAgentOverride", userAgent="Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Mobile Safari/537.36")
        page.call("Page.reload", ignoreCache=True)
        time.sleep(2.8)

        print("  ready:", page.js("document.readyState"), "| picture lib:", page.js("typeof window.webnexOrderCard"))
        print("  load errors:", page.js("window.__errs || 'none'"))

        if before:
            print("  setup:", before(page))
            time.sleep(1.2)

        print("  target rect:", page.click_at(selector))
        time.sleep(settle)

        files = []
        for f in os.listdir(down):
            raw = open(os.path.join(down, f), "rb").read()
            files.append((f, raw[:8] == b"\x89PNG\r\n\x1a\n", len(raw)))
        print("[%s] files: %s" % (name, files))
        print("  note:", page.js("(() => { const n = document.querySelector('[data-save-note]'); return n ? (n.hidden ? 'hidden' : n.textContent.trim()) : 'no note here'; })()"))
        print("  card note:", page.js("(() => { const n = document.querySelector('.order-card-note'); return n ? n.textContent.trim() : 'none'; })()"))
        print("  page:", page.js("location.pathname + location.search"))
        print("  errors now:", page.js("window.__errs || 'none'"))
    finally:
        proc.terminate()
        try:
            proc.wait(timeout=10)
        except Exception:
            proc.kill()
        time.sleep(0.8)
        shutil.rmtree(prof, ignore_errors=True)
        shutil.rmtree(down, ignore_errors=True)


if __name__ == "__main__":
    case = sys.argv[1]

    if case == "order":
        run("order + plan", BASE + "order.html?plan=business",
            lambda p: p.scroll_to("[data-continue]"), "[data-continue]")

    elif case == "order-error":
        def setup(p):
            p.scroll_to("[data-continue]")
            return p.js("window.webnexOrderCard.makePicture = function () { throw new Error('test failure'); }; 'broken'")
        run("order forced error", BASE + "order.html?plan=business", setup, "[data-continue]")

    elif case == "thanks":
        run("thanks desktop", BASE + "thanks.html?plan=premium&total=399",
            lambda p: p.scroll_to("[data-order-link]"), "[data-order-link]")

    elif case == "thanks-phone":
        def setup(p):
            p.scroll_to("[data-order-download]")
            return p.js("""
              navigator.canShare = function () { return true; };
              navigator.share = function (data) {
                const f = data.files && data.files[0];
                window.__shared = f ? (f.name + ' | ' + f.type + ' | ' + f.size) : 'no file';
                return Promise.resolve();
              };
              'share stubbed';
            """)
        run("thanks phone share", BASE + "thanks.html?plan=premium&total=399", setup, "[data-order-download]", settle=4, phone=True)
