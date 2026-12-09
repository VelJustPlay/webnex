import sys
from _cdp import Browser, Page

EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
BASE = "http://127.0.0.1:4173/"


def report(name, page, wait=6):
    import time
    time.sleep(wait)
    print("[%s]" % name)
    print("  files:", page.files())
    print("  page:", page.js("location.pathname + location.search"))
    print("  note:", page.js("(() => { const n = document.querySelector('[data-save-note]'); return n ? (n.hidden ? 'hidden' : n.textContent.trim()) : 'no note'; })()"))
    print("  errors:", page.js("window.__errs || 'none'"))


import random
browser = Browser(EDGE, random.randint(9400, 9599))
try:
    case = sys.argv[1]

    if case == "order":
        page = Page(browser, BASE + "order.html?plan=business")
        page.call("Page.enable")
        page.wait("document.querySelector('[data-total]') && document.querySelector('[data-total]').textContent !== '0'", 10)
        page.js("window.__errs = []; window.addEventListener('error', e => window.__errs.push(String(e.message)));")
        print("  total:", page.js("document.querySelector('[data-total]').textContent"))
        print("  scroll:", page.scroll_to("[data-continue]"))
        page.wait("document.querySelector('[data-continue]').getBoundingClientRect().top < 900", 5)
        import time; time.sleep(2)
        print("  click:", page.click("[data-continue]"))
        report("order + plan", page)

    elif case == "order-error":
        page = Page(browser, BASE + "order.html?plan=business")
        page.call("Page.enable")
        page.wait("document.querySelector('[data-total]') && document.querySelector('[data-total]').textContent !== '0'", 10)
        page.js("window.__errs = []; window.addEventListener('error', e => window.__errs.push(String(e.message)));")
        page.js("window.webnexOrderCard.makePicture = function () { throw new Error('test failure'); };")
        page.scroll_to("[data-continue]")
        page.wait("document.querySelector('[data-continue]').getBoundingClientRect().top < 900", 5)
        import time; time.sleep(2)
        print("  click:", page.click("[data-continue]"))
        report("order forced error", page, 4)

    elif case == "order-noplan":
        page = Page(browser, BASE + "order.html")
        page.call("Page.enable")
        page.scroll_to("[data-continue]")
        page.wait("document.querySelector('[data-continue]').getBoundingClientRect().top < 900", 5)
        import time; time.sleep(2)
        print("  click:", page.click("[data-continue]"))
        report("order no plan", page, 3)

    elif case == "thanks":
        page = Page(browser, BASE + "thanks.html?plan=premium&total=399")
        page.call("Page.enable")
        page.js("window.__errs = []; window.addEventListener('error', e => window.__errs.push(String(e.message)));")
        page.wait("document.querySelector('[data-order-link]') && document.querySelector('[data-order-link]').href.indexOf('data:image/png') === 0", 8)
        print("  link:", page.js("document.querySelector('[data-order-link]').getAttribute('download')"))
        page.scroll_to("[data-order-link]")
        page.wait("document.querySelector('[data-order-link]').getBoundingClientRect().top < 900", 5)
        import time; time.sleep(2)
        print("  click:", page.click("[data-order-link]"))
        report("thanks picture", page, 9)

    elif case == "thanks-button":
        page = Page(browser, BASE + "thanks.html?plan=premium&total=399")
        page.call("Page.enable")
        page.js("window.__errs = []; window.addEventListener('error', e => window.__errs.push(String(e.message)));")
        page.wait("document.querySelector('[data-order-link]') && document.querySelector('[data-order-link]').href.indexOf('data:image/png') === 0", 8)
        page.scroll_to("[data-order-download]")
        page.wait("document.querySelector('[data-order-download]').getBoundingClientRect().top < 900", 5)
        import time; time.sleep(2)
        print("  click:", page.click("[data-order-download]"))
        report("thanks button", page, 9)

finally:
    browser.close()
