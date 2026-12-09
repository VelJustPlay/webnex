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

  function money(value) {
    return "\u20AC" + value;
  }

  function wrapText(ctx, text, maxWidth) {
    var words = String(text).split(" ");
    var lines = [];
    var line = "";

    words.forEach(function (word) {
      var next = line ? line + " " + word : word;
      if (ctx.measureText(next).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = next;
      }
    });

    if (line) lines.push(line);
    return lines;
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

    var lw = 260;
    var lh = data.logo && data.logo.naturalWidth
      ? Math.round((lw * data.logo.naturalHeight) / data.logo.naturalWidth)
      : 80;

    if (data.logo && data.logo.complete && data.logo.naturalWidth) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(pad, y, lw, lh);
      ctx.clip();
      ctx.drawImage(data.logo, pad, y, lw, lh);
      ctx.restore();
    }

    // The logo file has a light plate behind the letters. Paint the name in white on a black frame.
    ctx.save();
    ctx.fillStyle = "#1c1c1c";
    roundRect(ctx, pad, y, lw, lh, 16);
    ctx.fill();
    ctx.strokeStyle = "#3a3a3a";
    ctx.lineWidth = 2;
    roundRect(ctx, pad, y, lw, lh, 16);
    ctx.stroke();
    ctx.fillStyle = "#f4f4ee";
    ctx.font = "italic 800 46px Archivo, Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("WEB NEX", pad + lw / 2, y + lh / 2 + 16);
    ctx.textAlign = "left";
    ctx.fillStyle = "#f4f4ee";
    ctx.beginPath();
    ctx.arc(pad + 22, y + 20, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    y += lh + 18;

    ctx.fillStyle = "#8d8d86";
    ctx.font = "500 20px 'JetBrains Mono', monospace";
    ctx.textBaseline = "alphabetic";
    ctx.fillText("ORDER CONFIRMATION", pad, y + 20);
    y += 40;
    ctx.fillStyle = "#3a3a3a";
    ctx.fillRect(pad, y, inner, 2);
    y += 96;

    ctx.fillStyle = "#f4f4ee";
    ctx.font = "800 84px Archivo, Arial, sans-serif";
    ctx.fillText(data.name, pad, y);
    y += 44;
    ctx.fillStyle = "#8d8d86";
    ctx.font = "400 28px Archivo, Arial, sans-serif";
    ctx.fillText(data.meta + " \u00B7 average price", pad, y);
    y += 40;

    var rows = [[data.name + " package", data.price]];
    data.extras.forEach(function (item) {
      rows.push([item.label, item.price]);
    });

    ctx.strokeStyle = "#2a2a2a";
    rows.forEach(function (row) {
      y += 34;
      ctx.fillStyle = "#f4f4ee";
      ctx.font = "400 28px Archivo, Arial, sans-serif";
      ctx.fillText(row[0], pad, y);
      ctx.fillStyle = "#8d8d86";
      ctx.font = "400 26px 'JetBrains Mono', monospace";
      var priceText = money(row[1]);
      ctx.fillText(priceText, W - pad - ctx.measureText(priceText).width, y);
      y += 22;
      ctx.beginPath();
      ctx.moveTo(pad, y);
      ctx.lineTo(W - pad, y);
      ctx.stroke();
      y += 10;
    });

    y += 56;
    ctx.fillStyle = "#8d8d86";
    ctx.font = "500 20px 'JetBrains Mono', monospace";
    ctx.fillText("TOTAL, NEGOTIABLE", pad, y);
    y += 90;
    ctx.fillStyle = "#f4f4ee";
    ctx.font = "800 96px Archivo, Arial, sans-serif";
    ctx.fillText(money(data.total), pad, y);
    y += 46;

    ctx.fillStyle = "#8d8d86";
    ctx.font = "400 22px Archivo, Arial, sans-serif";
    ctx.fillText("50% upfront, 50% before delivery. Prices in EUR.", pad, y);

    var footY = H - 150;
    ctx.strokeStyle = "#2a2a2a";
    ctx.beginPath();
    ctx.moveTo(pad, footY);
    ctx.lineTo(W - pad, footY);
    ctx.stroke();

    ctx.fillStyle = "#f4f4ee";
    ctx.font = "500 26px 'JetBrains Mono', monospace";
    ctx.fillText(EMAIL, pad, footY + 52);

    var stamp = "WebNex order \u00B7 " + data.id;
    ctx.fillStyle = "#5d5d57";
    ctx.font = "500 18px 'JetBrains Mono', monospace";
    ctx.fillText(stamp, pad, footY + 96);

    ctx.fillStyle = "#f4f4ee";
    ctx.font = "800 20px Archivo, Arial, sans-serif";
    var mark = "WEB NEX.";
    ctx.fillText(mark, W - pad - ctx.measureText(mark).width, footY + 52);
    ctx.fillStyle = "#5d5d57";
    ctx.font = "400 16px Archivo, Arial, sans-serif";
    var line = "webnex";
    ctx.fillText(line, W - pad - ctx.measureText(line).width, footY + 78);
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

  window.webnexOrderCard = {
    plans: PLANS,
    readOrder: readOrder,
    makeOrderId: makeOrderId,
    draw: function (canvas, order, logo) {
      draw(canvas, {
        name: order.name,
        meta: order.meta,
        price: order.price,
        extras: order.extras,
        total: order.total,
        id: order.id,
        logo: logo
      });
    }
  };
})();
