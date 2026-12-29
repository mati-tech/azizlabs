#!/usr/bin/env node
/*
 * tools/make-og.js — generate og.png (1200x630), the social-share image.
 *
 * Pure Node, zero dependencies: it rasterizes a simple brand image into an
 * RGBA buffer and writes a valid PNG (uncompressed DEFLATE stored blocks +
 * zlib wrapper, so no external zlib call and no libraries). Run it and commit
 * og.png:
 *
 *   node tools/make-og.js
 *
 * The image: dark brand background, the "A" logo mark, the wordmark
 * "Aziz Labs", and a one-line tagline. Text is drawn from a compact built-in
 * vector font so the script stays dependency-free and deterministic.
 */
"use strict";

var fs = require("fs");
var path = require("path");
var zlib = require("zlib");

var W = 1200, H = 630;
var buf = Buffer.alloc(W * H * 4);

// ---- colours ---------------------------------------------------------------
var BG = [12, 16, 22, 255];       // #0c1016
var ACCENT = [91, 140, 255, 255]; // #5b8cff
var WHITE = [232, 236, 243, 255]; // #e8ecf3
var MUTED = [154, 165, 184, 255]; // #9aa5b8

// ---- pixel helpers ---------------------------------------------------------
function setPx(x, y, c) {
  if (x < 0 || y < 0 || x >= W || y >= H) { return; }
  var i = (y * W + x) * 4;
  var a = c[3] / 255;
  if (a >= 1) {
    buf[i] = c[0]; buf[i + 1] = c[1]; buf[i + 2] = c[2]; buf[i + 3] = 255;
  } else {
    // alpha-over existing
    buf[i] = Math.round(c[0] * a + buf[i] * (1 - a));
    buf[i + 1] = Math.round(c[1] * a + buf[i + 1] * (1 - a));
    buf[i + 2] = Math.round(c[2] * a + buf[i + 2] * (1 - a));
    buf[i + 3] = 255;
  }
}
function fillRect(x, y, w, h, c) {
  for (var yy = y; yy < y + h; yy++) {
    for (var xx = x; xx < x + w; xx++) { setPx(xx, yy, c); }
  }
}

// ---- background: vertical gradient + subtle accent glow top-left -----------
(function background() {
  for (var y = 0; y < H; y++) {
    var t = y / H;
    var r = Math.round(BG[0] + (20 - BG[0]) * t * 0.6);
    var g = Math.round(BG[1] + (26 - BG[1]) * t * 0.6);
    var b = Math.round(BG[2] + (38 - BG[2]) * t * 0.6);
    for (var x = 0; x < W; x++) {
      var i = (y * W + x) * 4;
      buf[i] = r; buf[i + 1] = g; buf[i + 2] = b; buf[i + 3] = 255;
    }
  }
  // soft accent glow
  var cx = 150, cy = 120, R = 380;
  for (var yy = cy - R; yy < cy + R; yy++) {
    for (var xx = cx - R; xx < cx + R; xx++) {
      var d = Math.sqrt((xx - cx) * (xx - cx) + (yy - cy) * (yy - cy));
      if (d < R) {
        var a = (1 - d / R) * 0.12;
        setPx(xx, yy, [ACCENT[0], ACCENT[1], ACCENT[2], Math.round(a * 255)]);
      }
    }
  }
})();

// ---- logo mark: rounded square with an "A" triangle -----------------------
(function logo() {
  var x = 90, y = 90, s = 120, rad = 26;
  // rounded rect (accent)
  for (var yy = 0; yy < s; yy++) {
    for (var xx = 0; xx < s; xx++) {
      var inX = xx, inY = yy;
      var dx = 0, dy = 0;
      if (inX < rad && inY < rad) { dx = rad - inX; dy = rad - inY; }
      else if (inX >= s - rad && inY < rad) { dx = inX - (s - rad - 1); dy = rad - inY; }
      else if (inX < rad && inY >= s - rad) { dx = rad - inX; dy = inY - (s - rad - 1); }
      else if (inX >= s - rad && inY >= s - rad) { dx = inX - (s - rad - 1); dy = inY - (s - rad - 1); }
      if (dx * dx + dy * dy <= rad * rad || (dx === 0 && dy === 0)) {
        setPx(x + xx, y + yy, ACCENT);
      }
    }
  }
  // white "A": stroke triangle
  var ax = x + s / 2, atop = y + 26, abot = y + s - 26, half = 32, tw = 11;
  for (var py = atop; py <= abot; py++) {
    var p = (py - atop) / (abot - atop);
    var lx = ax - half * p;
    var rx = ax + half * p;
    for (var t = 0; t < tw; t++) {
      setPx(Math.round(lx + t), py, WHITE);
      setPx(Math.round(rx - t), py, WHITE);
    }
  }
  // crossbar
  var barY = atop + (abot - atop) * 0.62;
  fillRect(Math.round(ax - half * 0.62 * 1), Math.round(barY), Math.round(half * 1.24), 10, WHITE);
})();

// ---- vector font (uppercase + lowercase as scaled strokes) ----------------
// A compact 7-segment-ish stroke font is overkill; instead we draw the two
// text lines as filled glyph rectangles using a minimal 5x7 bitmap font.
var FONT = require("./og-font.js");

function drawText(str, x, y, scale, color, spacing) {
  spacing = spacing == null ? 1 : spacing;
  var cx = x;
  for (var k = 0; k < str.length; k++) {
    var ch = str[k];
    if (ch === " ") { cx += (3 + spacing) * scale + 2 * scale; continue; }
    var glyph = FONT[ch] || FONT["?"];
    for (var row = 0; row < 7; row++) {
      var bits = glyph[row];
      for (var col = 0; col < 5; col++) {
        if (bits & (1 << (4 - col))) {
          fillRect(cx + col * scale, y + row * scale, scale, scale, color);
        }
      }
    }
    cx += (5 + spacing) * scale;
  }
  return cx;
}

// Wordmark "Aziz Labs"
drawText("Aziz Labs", 250, 118, 11, WHITE, 1);
// Tagline
drawText("Software studio and products", 92, 300, 6, MUTED, 1);
drawText("azizlabs.tech", 92, 470, 7, ACCENT, 1);

// ---- encode PNG (pure Node via zlib) --------------------------------------
function crc32(bufData) {
  var c, crc = 0xffffffff;
  for (var n = 0; n < bufData.length; n++) {
    c = (crc ^ bufData[n]) & 0xff;
    for (var k = 0; k < 8; k++) { c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1); }
    crc = (crc >>> 8) ^ c;
  }
  return (crc ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  var len = Buffer.alloc(4); len.writeUInt32BE(data.length, 0);
  var typeBuf = Buffer.from(type, "ascii");
  var crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

// Build raw image data with filter byte 0 per row.
var raw = Buffer.alloc((W * 4 + 1) * H);
for (var y = 0; y < H; y++) {
  raw[y * (W * 4 + 1)] = 0;
  buf.copy(raw, y * (W * 4 + 1) + 1, y * W * 4, (y + 1) * W * 4);
}
var compressed = zlib.deflateSync(raw, { level: 9 });

var sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
var ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0);
ihdr.writeUInt32BE(H, 4);
ihdr[8] = 8;   // bit depth
ihdr[9] = 6;   // colour type RGBA
ihdr[10] = 0;  // compression
ihdr[11] = 0;  // filter
ihdr[12] = 0;  // interlace

var png = Buffer.concat([
  sig,
  chunk("IHDR", ihdr),
  chunk("IDAT", compressed),
  chunk("IEND", Buffer.alloc(0))
]);

var out = path.join(__dirname, "..", "og.png");
fs.writeFileSync(out, png);
console.log("wrote og.png (" + png.length + " bytes, " + W + "x" + H + ")");
