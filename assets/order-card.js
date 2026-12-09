// Draws the order as a picture with the WebNex logo.
// The page shows the picture, so customers keep a copy with the logo on it.
(function () {
  "use strict";

  var PLANS = {
    starter: { name: "Starter", price: 149, meta: "1–3 pages" },
    business: { name: "Business", price: 249, meta: "4–6 pages" },
    premium: { name: "Premium", price: 399, meta: "7–10 pages" }
  };

  var EMAIL = "webnex@gmail.com";
  var W = 1080;
  var H = 1350;
  var FONT = 'Archivo, "Helvetica Neue", Arial, sans-serif';
  var MONO = '"JetBrains Mono", "Courier New", monospace';

  // The WebNex mark as paths, so it draws without a picture file.
  var MARK = "M0 0 H30 L36 8 H44 L40 2 H52 L57 8 H66 V15 C66 23 61 30 52 31 V38 H40 V31 H24 V38 H12 V31 H0 Z";

  function money(value) {
    return "\u20AC" + value;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawMark(ctx, x, y, scale, fill) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale / 66, scale / 66);
    ctx.translate(-0, 0);
    ctx.fillStyle = fill;
    ctx.fill(new Path2D(MARK));
    ctx.restore();
  }

  function draw(canvas, data) {
    var ctx = canvas.getContext("2d");
    var pad = 72;
    var inner = W - pad * 2;

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0a0a0a";
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "#2a2a2a";
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, W - 2, H - 2);

    var y = 72;

    // Logo frame: the mark and the name, both in white.
    roundRect(ctx, pad, y, 280, 104, 16);
    ctx.fillStyle = "#151515";
    ctx.fill();
    ctx.strokeStyle = "#3a3a3a";
    ctx.lineWidth = 2;
    roundRect(ctx, pad, y, 280, 104, 16);
    ctx.stroke();

    drawMark(ctx, pad + 24, y + 32, 40, "#f4f4ee");
    ctx.fillStyle = "#f4f4ee";
    ctx.font = "italic 800 40px " + FONT;
    ctx.fillText("WEB NEX", pad + 78, y + 66);

    y += 104 + 34;

    ctx.fillStyle = "#8d8d86";
    ctx.font = "500 20px " + MONO;
    ctx.fillText("ORDER CONFIRMATION", pad, y + 20);
    y += 40;
    ctx.fillStyle = "#3a3a3a";
    ctx.fillRect(pad, y, inner, 2);
    y += 96;

    ctx.fillStyle = "#f4f4ee";
    ctx.font = "800 84px " + FONT;
    ctx.fillText(data.name, pad, y);
    y += 44;
    ctx.fillStyle = "#8d8d86";
    ctx.font = "400 28px " + FONT;
    ctx.fillText(data.meta + " \u00B7 average price", pad, y);
    y += 40;

    var rows = [[data.name + " package", money(data.price)]];
    data.extras.forEach(function (item) {
      rows.push([item.label, money(item.price)]);
    });

    ctx.strokeStyle = "#2a2a2a";
    rows.forEach(function (row) {
      y += 34;
      ctx.fillStyle = "#f4f4ee";
      ctx.font = "400 28px " + FONT;
      ctx.fillText(row[0], pad, y);
      ctx.fillStyle = "#8d8d86";
      ctx.font = "400 26px " + MONO;
      ctx.fillText(row[1], W - pad - ctx.measureText(row[1]).width, y);
      y += 22;
      ctx.beginPath();
      ctx.moveTo(pad, y);
      ctx.lineTo(W - pad, y);
      ctx.stroke();
      y += 10;
    });

    y += 56;
    ctx.fillStyle = "#8d8d86";
    ctx.font = "500 20px " + MONO;
    ctx.fillText("TOTAL, NEGOTIABLE", pad, y);
    y += 90;
    ctx.fillStyle = "#f4f4ee";
    ctx.font = "800 96px " + FONT;
    ctx.fillText(money(data.total), pad, y);
    y += 46;

    ctx.fillStyle = "#8d8d86";
    ctx.font = "400 22px " + FONT;
    ctx.fillText("50% upfront, 50% before delivery. Prices in EUR.", pad, y);
    y += 44;

    if (data.wish) {
      ctx.fillStyle = "#5d5d57";
      ctx.font = "500 20px " + MONO;
      ctx.fillText("YOUR WISH", pad, y);
      y += 34;
      ctx.fillStyle = "#f4f4ee";
      ctx.font = "400 26px " + FONT;
      var words = String(data.wish).split(" ");
      var line = "";
      words.forEach(function (word) {
        var next = line ? line + " " + word : word;
        if (ctx.measureText(next).width > inner && line) {
          ctx.fillText(line, pad, y);
          y += 36;
          line = word;
        } else {
          line = next;
        }
      });
      if (line) ctx.fillText(line, pad, y);
    }

    var footY = H - 150;
    ctx.strokeStyle = "#2a2a2a";
    ctx.beginPath();
    ctx.moveTo(pad, footY);
    ctx.lineTo(W - pad, footY);
    ctx.stroke();

    ctx.fillStyle = "#f4f4ee";
    ctx.font = "500 26px " + MONO;
    ctx.fillText(EMAIL, pad, footY + 52);

    ctx.fillStyle = "#5d5d57";
    ctx.font = "500 18px " + MONO;
    ctx.fillText("WebNex order \u00B7 " + data.id, pad, footY + 96);

    var markW = 26;
    ctx.fillStyle = "#f4f4ee";
    ctx.font = "800 20px " + FONT;
    ctx.fillText("WEB NEX", W - pad - 92, footY + 52);
    drawMark(ctx, W - pad - 186, footY + 34, markW, "#f4f4ee");

    ctx.fillStyle = "#5d5d57";
    ctx.font = "400 16px " + FONT;
    ctx.fillText("webnex", W - pad - ctx.measureText("webnex").width, footY + 78);
  }

  function makeOrderId(planKey) {
    var d = new Date();
    var code = planKey.slice(0, 2).toUpperCase();
    return code + "-" + (d.getFullYear() % 100) + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
  }

  // Reads the order from the page address: ?plan=&total=&extras=
  function readOrder(search) {
    var params = new URLSearchParams(search || "");
    var key = String(params.get("plan") || "").toLowerCase();
    var plan = PLANS[key];
    if (!plan) return null;

    var extras = [];
    (params.get("extras") || "").split(" \u00B7 ").forEach(function (part) {
      var text = part.trim();
      if (!text) return;
      var match = text.match(/^(.*) \u20AC(\d+)$/);
      if (match) extras.push({ label: match[1], price: Number(match[2]) });
    });

    var total = Number(params.get("total"));
    if (!total) {
      total = plan.price + extras.reduce(function (sum, item) { return sum + item.price; }, 0);
    }

    return {
      key: key,
      name: plan.name,
      meta: plan.meta,
      price: plan.price,
      extras: extras,
      total: total,
      id: makeOrderId(key)
    };
  }

  function makePicture(order) {
    var canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    draw(canvas, order);
    return canvas;
  }

  // Downloads the picture. Calls back when the file is ready or the browser said no.
  function save(canvas, name, next) {
    var done = false;

    function finish(ok) {
      if (done) return;
      done = true;
      if (next) next(ok);
    }

    try {
      if (canvas.toBlob) {
        canvas.toBlob(function (blob) {
          if (!blob) {
            finish(false);
            return;
          }
          var url = URL.createObjectURL(blob);
          var link = document.createElement("a");
          link.href = url;
          link.download = name;
          document.body.appendChild(link);
          link.click();
          link.remove();
          window.setTimeout(function () { URL.revokeObjectURL(url); }, 6000);
          finish(true);
        }, "image/png");
        return;
      }

      var link2 = document.createElement("a");
      link2.href = canvas.toDataURL("image/png");
      link2.download = name;
      document.body.appendChild(link2);
      link2.click();
      link2.remove();
      finish(true);
    } catch (error) {
      finish(false);
    }
  }

  window.webnexOrderCard = {
    plans: PLANS,
    readOrder: readOrder,
    makeOrderId: makeOrderId,
    makePicture: makePicture,
    save: save,
    draw: function (canvas, order) {
      draw(canvas, order);
    }
  };
})();
