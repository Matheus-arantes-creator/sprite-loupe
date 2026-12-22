"use strict";
const $ = id => document.getElementById(id);
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
let image, cellW, cellH, total, cols, fps, frame = 0, timer, request = 0, label;

function pause() {
  clearInterval(timer);
  timer = undefined;
  $("play").textContent = "Play";
}
function draw(i) {
  frame = i;
  ctx.clearRect(0, 0, cellW, cellH);
  ctx.drawImage(image, i % cols * cellW, Math.floor(i / cols) * cellH,
    cellW, cellH, 0, 0, cellW, cellH);
  $("scrub").value = i + 1;
  $("pos").textContent = (i + 1) + " / " + total;
}
function lock(reason) {
  pause();
  for (const key of ["play","back","next","scrub","copy"]) $(key).disabled = !!reason;
  $("note").className = reason ? "bad" : "";
  $("note").textContent = reason;
  $("code").textContent = "";
  if (reason) {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    $("pos").textContent = "—";
  }
}
function configure(resetCount = false) {
  if (!image) return;
  const values = ["cols","rows","fps","count"].map(k => Number($(k).value));
  const rows = values[1];
  [cols,,fps,total] = values;
  if (![cols,rows,fps].every(v => Number.isInteger(v) && v > 0 && v <= 4096) || fps > 120)
    return lock("Use whole numbers. Grid limit 4096 per side, speed 1–120 fps.");
  if (resetCount) $("count").value = total = cols * rows;
  if (image.width % cols || image.height % rows)
    return lock(label + " · " + image.width + " × " + image.height + " px. Choose an evenly divisible grid.");
  if (!Number.isInteger(total) || total < 1 || total > cols * rows)
    return lock("Choose between 1 and " + cols * rows + " frames.");
  lock("");
  canvas.width = cellW = image.width / cols;
  canvas.height = cellH = image.height / rows;
  $("scrub").max = total;
  $("note").textContent = label + " · " + image.width + " × " + image.height + " px · " +
    cellW + " × " + cellH + " per frame · " + (total / fps).toFixed(2) + " s";
  $("code").textContent = [
    "// " + total + " frames at " + fps + " fps",
    "function drawFrame(ctx, sheet, i) {",
    "  if (!Number.isInteger(i) || i < 0 || i >= " + total + ") return;",
    "  const x = (i % " + cols + ") * " + cellW + ";",
    "  const y = Math.floor(i / " + cols + ") * " + cellH + ";",
    "  ctx.clearRect(0, 0, " + cellW + ", " + cellH + ");",
    "  ctx.drawImage(sheet, x, y, " + [cellW,cellH,0,0,cellW,cellH].join(", ") + ");",
    "}"
  ].join("\n");
  draw(0);
}
function load(file) {
  const current = ++request;
  image = null;
  lock("Loading…");
  if (file && (!["image/png","image/webp"].includes(file.type) || file.size > 16777216))
    return lock("Choose a PNG or WebP up to 16 MiB.");
  const img = new Image();
  const url = file ? URL.createObjectURL(file) : "starling-mini.png";
  const cleanup = () => { if (file) URL.revokeObjectURL(url); };
  img.onerror = () => { cleanup(); if (current === request) lock("Image unavailable. Try another sheet."); };
  img.onload = () => {
    cleanup();
    if (current !== request) return;
    if (img.width * img.height > 16777216 || Math.max(img.width,img.height) > 8192)
      return lock("Use a sheet up to 16 megapixels and 8192 px per side.");
    image = img;
    label = file ? file.name : "Starling Mini";
    $("cols").value = file ? 1 : 13;
    $("rows").value = file ? 1 : 6;
    $("fps").value = 30;
    configure(true);
  };
  img.src = url;
}
$("file").onchange = e => { if (e.target.files.length) load(e.target.files[0]); e.target.value = ""; };
$("reset").onclick = () => load();
for (const key of ["cols","rows","count","fps"]) {
  $(key).oninput = () => configure(key === "cols" || key === "rows");
}
$("bg").onchange = () => $("stage").style.background = $("bg").value;
$("scrub").oninput = () => { pause(); draw(Number($("scrub").value) - 1); };
$("back").onclick = () => { pause(); draw((frame + total - 1) % total); };
$("next").onclick = () => { pause(); draw((frame + 1) % total); };
$("play").onclick = () => {
  if (timer) return pause();
  if (frame === total - 1) draw(0);
  const start = performance.now(), initial = frame;
  $("play").textContent = "Pause";
  timer = setInterval(() => {
    const n = initial + Math.floor((performance.now() - start) * fps / 1000);
    if (n >= total && $("loop").value === "once") { pause(); draw(total - 1); }
    else draw(n % total);
  }, Math.max(8, 500 / fps));
};
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("code").textContent);
    $("copy").textContent = "Copied";
  } catch {
    const range = document.createRange();
    range.selectNodeContents($("code"));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    $("copy").textContent = "Copy selection";
  }
  setTimeout(() => $("copy").textContent = "Copy code", 2000);
};
load();
