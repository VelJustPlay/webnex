// Draws the order as a recipe card with the WebNex logo.
// Every part is drawn by code, so the file always has the logo and the details.
(function () {
  "use strict";

  var PLANS = {
    starter: { name: "Starter", price: 149, meta: "1–3 pages" },
    business: { name: "Business", price: 249, meta: "4–6 pages" },
    premium: { name: "Premium", price: 399, meta: "7–10 pages" }
  };

  var EMAIL = "webnex@gmail.com";
  var W = 1080;
  var H = 1600;
  var PAD = 80;
  var INK = "#f4f4ee";
  var MUTED = "#8d8d86";
  var FAINT = "#5d5d57";
  var RULE = "#2a2a2a";
  var FONT = 'Archivo, "Helvetica Neue", Arial, sans-serif';
  var MONO = '"JetBrains Mono", "Courier New", monospace';

  // The real logo file, carried inside this script, so the picture always has it.
  var LOGO_DATA = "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";
  var logo = new Image();
  logo.src = LOGO_DATA;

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

  function money(value) {
    return "\u20AC" + value;
  }

  function wrap(ctx, text, maxWidth) {
    var words = String(text).split(" ");
    var lines = [];
    var line = "";

    function pushWord(word) {
      var next = line ? line + " " + word : word;

      if (ctx.measureText(next).width <= maxWidth) {
        line = next;
        return;
      }

      if (line) lines.push(line);
      line = "";

      // A word that is wider than the line breaks letter by letter.
      var part = "";
      String(word).split("").forEach(function (letter) {
        if (paintedWidth(part + letter) > maxWidth) {
          lines.push(part);
          part = letter;
        } else {
          part += letter;
        }
      });
      line = part;
    }

    function paintedWidth(value) {
      return ctx.measureText(value).width;
    }

    words.forEach(pushWord);

    if (line) lines.push(line);
    return lines;
  }

  function dotRule(ctx, x1, x2, y) {
    ctx.save();
    ctx.strokeStyle = "#4a4a45";
    ctx.lineWidth = 2;
    ctx.setLineDash([2, 8]);
    ctx.beginPath();
    ctx.moveTo(x1, y);
    ctx.lineTo(x2, y);
    ctx.stroke();
    ctx.restore();
  }

  function draw(canvas, data) {
    var ctx = canvas.getContext("2d");
    var right = W - PAD;
    var inner = W - PAD * 2;
    var y = 72;

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0a0a0a";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = RULE;
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, W - 2, H - 2);

    // The WebNex logo file itself, in white on the dark card.
    var logoW = 300;
    var logoH = logo.naturalWidth
      ? Math.round((logoW * logo.naturalHeight) / logo.naturalWidth)
      : 92;

    if (logo.complete && logo.naturalWidth) {
      ctx.drawImage(logo, PAD, y, logoW, logoH);
    } else {
      ctx.fillStyle = INK;
      ctx.font = "italic 800 44px " + FONT;
      ctx.fillText("WEB NEX", PAD, y + 64);
    }

    // Label on the other side of the logo
    ctx.fillStyle = MUTED;
    ctx.font = "500 18px " + MONO;
    var label = "ORDER CARD";
    ctx.fillText(label, right - ctx.measureText(label).width, y + 44);
    ctx.fillStyle = FAINT;
    ctx.font = "500 15px " + MONO;
    var no = "No. " + data.id;
    ctx.fillText(no, right - ctx.measureText(no).width, y + 70);

    y += 106 + 62;

    // Title, recipe style
    ctx.fillStyle = INK;
    ctx.font = "800 80px " + FONT;
    ctx.fillText(data.name + " website", PAD, y);
    y += 40;

    ctx.fillStyle = MUTED;
    ctx.font = "400 24px " + FONT;
    ctx.fillText("Serves one business \u00B7 " + data.meta + " \u00B7 average price", PAD, y);
    y += 28;

    ctx.strokeStyle = RULE;
    ctx.beginPath();
    ctx.moveTo(PAD, y);
    ctx.lineTo(right, y);
    ctx.stroke();
    y += 56;

    // Ingredients
    ctx.fillStyle = MUTED;
    ctx.font = "500 18px " + MONO;
    ctx.fillText("INGREDIENTS", PAD, y);
    y += 46;

    var rows = [{ label: data.name + " package", price: data.price }].concat(data.extras);
    var rowGap = rows.length > 9 ? 38 : rows.length > 6 ? 44 : rows.length > 4 ? 54 : rows.length > 2 ? 62 : 74;
    var stepGap = rows.length > 9 ? 40 : rows.length > 6 ? 44 : rows.length > 4 ? 50 : rows.length > 2 ? 56 : 64;
    var footerTop = H - 130;

    rows.forEach(function (row) {
      ctx.fillStyle = INK;
      ctx.font = "400 28px " + FONT;
      ctx.fillText(row.label, PAD, y);
      var labelW = ctx.measureText(row.label).width;

      var priceText = money(row.price);
      ctx.font = "400 26px " + MONO;
      var priceW = ctx.measureText(priceText).width;
      ctx.fillStyle = MUTED;
      ctx.fillText(priceText, right - priceW, y);

      dotRule(ctx, PAD + labelW + 18, right - priceW - 18, y - 9);
      y += rowGap;
    });

    if (!data.extras.length) {
      ctx.fillStyle = FAINT;
      ctx.font = "400 24px " + FONT;
      ctx.fillText("No extras. Just the package.", PAD, y - 18);
      y += 22;
    }

    y += 12;
    ctx.strokeStyle = RULE;
    ctx.beginPath();
    ctx.moveTo(PAD, y);
    ctx.lineTo(right, y);
    ctx.stroke();
    y += 62;

    // Total
    ctx.fillStyle = MUTED;
    ctx.font = "500 20px " + MONO;
    ctx.fillText("TOTAL, NEGOTIABLE", PAD, y);
    ctx.fillStyle = INK;
    ctx.font = "800 88px " + FONT;
    var totalText = money(data.total);
    ctx.fillText(totalText, right - ctx.measureText(totalText).width, y + 8);
    y += 34;

    ctx.fillStyle = MUTED;
    ctx.font = "400 20px " + FONT;
    ctx.fillText("50% upfront, 50% before delivery. Prices in EUR.", PAD, y);
    y += 64;

    // Method
    ctx.fillStyle = MUTED;
    ctx.font = "500 18px " + MONO;
    ctx.fillText("METHOD \u2014 SEND US THIS WITH YOUR EMAIL", PAD, y);
    y += 46;

    var steps = [
      ["Logo", "A file if you have one, PNG or SVG."],
      ["Pictures", "Your best photos. Good to have, not required."],
      ["Colours and layout", "Colours you like, or a site you like."],
      ["Contact details", "Phone, email, opening hours."],
      ["Address", "Optional, if people come to your door."]
    ];

    steps.forEach(function (step, index) {
      ctx.fillStyle = FAINT;
      ctx.font = "500 18px " + MONO;
      ctx.fillText("0" + (index + 1), PAD, y);

      ctx.fillStyle = INK;
      ctx.font = "600 24px " + FONT;
      ctx.fillText(step[0], PAD + 52, y);

      ctx.fillStyle = MUTED;
      ctx.font = "400 22px " + FONT;
      ctx.fillText(step[1], PAD + 340, y);
      y += stepGap;
    });

    // Your note, only when the space is there
    var noteLines = [];
    if (data.wish) {
      ctx.font = "italic 400 24px " + FONT;
      noteLines = wrap(ctx, data.wish, inner).slice(0, 4);
    }

    var noteGap = 18;
    var noteLabel = 38 + 36;
    var goodHeight = 22 + 38 + 36 + 3 * 34;

    var allNoteLines = noteLines.length;

    while (noteLines.length > 0 && y + noteGap + noteLabel + noteLines.length * 32 > footerTop - 56) {
      noteLines.pop();
    }

    // A cut note ends with a mark, so it does not look like a typo.
    if (noteLines.length && noteLines.length < allNoteLines) {
      var last = noteLines[noteLines.length - 1];
      while (last.length > 4 && ctx.measureText(last + " \u2026").width > inner) {
        last = last.slice(0, -1);
      }
      noteLines[noteLines.length - 1] = last.replace(/[\s\u2026]+$/, "") + " \u2026";
    }

    if (noteLines.length) {
      y += noteGap;
      ctx.strokeStyle = RULE;
      ctx.beginPath();
      ctx.moveTo(PAD, y - 8);
      ctx.lineTo(right, y - 8);
      ctx.stroke();
      y += noteLabel;

      ctx.fillStyle = MUTED;
      ctx.font = "500 18px " + MONO;
      ctx.fillText("YOUR NOTE", PAD, y - 36);

      ctx.fillStyle = INK;
      ctx.font = "italic 400 24px " + FONT;
      noteLines.forEach(function (line) {
        ctx.fillText(line, PAD, y);
        y += 32;
      });
    }

    // Good to know, only when the space is there
    if (y + goodHeight < footerTop - 6) {
      y += 22;
      ctx.strokeStyle = RULE;
      ctx.beginPath();
      ctx.moveTo(PAD, y - 8);
      ctx.lineTo(right, y - 8);
      ctx.stroke();
      y += 38;

      ctx.fillStyle = MUTED;
      ctx.font = "500 18px " + MONO;
      ctx.fillText("GOOD TO KNOW", PAD, y);
      y += 36;

      [
        "One email starts the work. No forms, no accounts.",
        "Every price is negotiable, the package price too.",
        "You own the files at the end, with no monthly fee."
      ].forEach(function (line) {
        ctx.fillStyle = INK;
        ctx.fillRect(PAD, y - 9, 5, 5);
        ctx.fillStyle = MUTED;
        ctx.font = "400 22px " + FONT;
        ctx.fillText(line, PAD + 26, y);
        y += 34;
      });
    }

    // Footer
    var footY = H - 130;
    ctx.strokeStyle = RULE;
    ctx.beginPath();
    ctx.moveTo(PAD, footY);
    ctx.lineTo(right, footY);
    ctx.stroke();

    ctx.fillStyle = INK;
    ctx.font = "500 26px " + MONO;
    ctx.fillText(EMAIL, PAD, footY + 50);

    ctx.fillStyle = FAINT;
    ctx.font = "400 17px " + FONT;
    ctx.fillText("Ask us for a different plan, page or price. Everything is negotiable.", PAD, footY + 86);

    if (logo.complete && logo.naturalWidth) {
      var footW = 150;
      var footH = Math.round((footW * logo.naturalHeight) / logo.naturalWidth);
      ctx.drawImage(logo, right - footW, footY + 34, footW, footH);
    } else {
      ctx.fillStyle = INK;
      ctx.font = "italic 800 22px " + FONT;
      var mark = "WEB NEX";
      ctx.fillText(mark, right - ctx.measureText(mark).width, footY + 50);
    }

    canvas.setAttribute("data-end-y", String(Math.round(y)));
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

    var total = 0;

    // The total is always the sum of the lines that the card prints.
    total = plan.price + extras.reduce(function (sum, item) { return sum + item.price; }, 0);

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

  function whenReady(callback) {
    if (logo.complete && logo.naturalWidth) {
      callback();
      return;
    }

    if (logo.decode) {
      logo.decode().then(callback).catch(callback);
    } else {
      logo.onload = callback;
      logo.onerror = callback;
    }
  }

  function fileName(order) {
    return "WebNex-order-" + (order && order.id ? order.id : "card") + ".png";
  }

  // Makes the file data. A data link works even when blob links are blocked.
  function pictureURL(order) {
    try {
      return makePicture(order).toDataURL("image/png");
    } catch (error) {
      return "";
    }
  }

  function clickLink(href, name, revoke) {
    var link = document.createElement("a");
    link.href = href;
    link.download = name;
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    link.remove();
    if (revoke) {
      window.setTimeout(function () { URL.revokeObjectURL(href); }, 30000);
    }
  }

  function dataFallback(canvas, name) {
    try {
      var href = canvas.toDataURL("image/png");
      if (!href) return false;
      clickLink(href, name, false);
      return true;
    } catch (error) {
      return false;
    }
  }

  function isPhone() {
    return window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
  }

  // Saves the file as a PNG. Calls back with true when the file was handed to the browser.
  function save(canvas, name, next) {
    function done(ok) {
      if (next) next(ok);
    }

    if (!canvas.toBlob) {
      done(dataFallback(canvas, name));
      return;
    }

    try {
      canvas.toBlob(function (blob) {
        if (!blob) {
          done(dataFallback(canvas, name));
          return;
        }

        // Phones get the share sheet, which has "Save image" in it.
        if (isPhone() && window.File && navigator.canShare) {
          try {
            var file = new File([blob], name, { type: "image/png" });
            if (navigator.canShare({ files: [file] })) {
              navigator.share({ files: [file], title: "WebNex order" }).then(
                function () { done(true); },
                function () {
                  try {
                    var url = URL.createObjectURL(blob);
                    clickLink(url, name, true);
                    done(true);
                  } catch (error) {
                    done(dataFallback(canvas, name));
                  }
                }
              );
              return;
            }
          } catch (error) {}
        }

        try {
          var blobUrl = URL.createObjectURL(blob);
          clickLink(blobUrl, name, true);
          done(true);
        } catch (error) {
          done(dataFallback(canvas, name));
        }
      }, "image/png");
    } catch (error) {
      done(dataFallback(canvas, name));
    }
  }

  window.webnexOrderCard = {
    plans: PLANS,
    readOrder: readOrder,
    makeOrderId: makeOrderId,
    makePicture: makePicture,
    pictureURL: pictureURL,
    fileName: fileName,
    whenReady: whenReady,
    save: save,
    draw: function (canvas, order) {
      draw(canvas, order);
    }
  };
})();
