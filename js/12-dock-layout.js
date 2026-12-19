
(function(){
"use strict";
function panelByHeading(txt){
  var hs = document.querySelectorAll("h2"), i;
  for (i = 0; i < hs.length; i++)
    if (hs[i].textContent.indexOf(txt) >= 0) return hs[i].closest(".panel");
  return null;
}
try {
  var center = document.querySelector(".st-center");
  var graph = document.getElementById("graph");
  if (!center || !graph) return;
  var graphPanel = graph.closest(".panel");
  var graphbox = graph.closest(".graphbox") || graph.parentElement;
  var legend = graphPanel ? graphPanel.querySelector(":scope > .legend") : null;

  var wrap = document.createElement("div");
  wrap.className = "panel";
  wrap.id = "graphPinWrap";
  var head = document.createElement("div");
  head.id = "graphPinHead";
  head.innerHTML = "<span class=\"gpt\">ĐỒ THỊ TỔNG — GHIM KHI CUỘN</span>"
    + "<label><input type=\"checkbox\" id=\"graphPinToggle\" checked> Ghim đồ thị</label>";
  wrap.appendChild(head);
  if (graphbox) wrap.appendChild(graphbox);
  if (legend) wrap.appendChild(legend);
  var note = document.createElement("div");
  note.id = "graphPinNote";
  note.textContent = "Đồ thị đang hiển thị ở thanh bên trái — cuộn về đầu cột này để đồ thị trở về đây.";
  wrap.appendChild(note);
  center.insertBefore(wrap, center.firstChild);
  var tg = document.getElementById("graphPinToggle");
  if (tg) tg.addEventListener("change", function(){

    wrap.style.position = (tg.checked && !docked) ? "sticky" : "static";
  });

  var anchor = graphPanel;
  function moveAfter(el){
    if (!el || el === anchor) return;
    anchor.parentNode.insertBefore(el, anchor.nextSibling);
    anchor = el;
  }
  moveAfter(panelByHeading("Quick EQ Bar"));
  moveAfter(document.getElementById("aePanel"));
  ["Nâng cấp 1", "Nâng cấp 2", "Nâng cấp 3", "Nâng cấp 4", "Nâng cấp 5", "Nâng cấp 6"].forEach(function(h){
    moveAfter(panelByHeading(h));
  });

  moveAfter(document.getElementById("tpPanel"));

  moveAfter(panelByHeading("Bù Loudness ISO 226"));
  moveAfter(panelByHeading("Hiệu chuẩn cộng hưởng ống tai"));
  moveAfter(panelByHeading("Natural Crossfeed"));
  (function(){
    var hs = document.querySelectorAll("h2"), i, p = null;
    for (i = 0; i < hs.length; i++) {
      if (hs[i].textContent.indexOf("Dynamic EQ") >= 0) {
        var cand = hs[i].closest(".panel");
        if (cand && cand.textContent.indexOf("Threshold detector") >= 0) { p = cand; break; }
      }
    }
    moveAfter(p);
  })();

  var dock = document.createElement("div");
  dock.className = "panel";
  dock.id = "graphDock";
  dock.innerHTML = "<div id=\"graphDockHead\"><span class=\"gpt\">ĐỒ THỊ TỔNG</span>"
    + "<button type=\"button\" id=\"graphDockHide\" title=\"Ẩn đồ thị\">✕ Tắt</button></div>"
    + "<div id=\"graphDockBody\"></div>"
    + "<div id=\"graphDockResize\" title=\"Kéo để đổi kích thước — nhấp đúp để về mặc định\"></div>";
  document.body.appendChild(dock);
  var dockBody = dock.querySelector("#graphDockBody");
  var dockHead = dock.querySelector("#graphDockHead");
  var showBtn = document.createElement("button");
  showBtn.type = "button";
  showBtn.id = "graphDockShow";
  showBtn.textContent = "📈 Hiện đồ thị";
  document.body.appendChild(showBtn);

  var docked = false, manualHide = false, homeH = 0, overlayMode = false;

  var DOCK_SIZE_KEY = "webAutoEq.dockSize.v1";
  var DOCK_MIN_W = 260, DOCK_MAX_W = 720, DOCK_MIN_H = 260;
  function clampDockSize(w, h){
    var maxW = Math.max(DOCK_MIN_W, Math.min(DOCK_MAX_W, window.innerWidth - 40));
    var maxH = Math.max(DOCK_MIN_H, window.innerHeight - 140);
    return { w: Math.max(DOCK_MIN_W, Math.min(maxW, Math.round(w))),
             h: Math.max(DOCK_MIN_H, Math.min(maxH, Math.round(h))) };
  }
  var dockCustom = null;
  try {
    var _ds = JSON.parse(window.localStorage.getItem(DOCK_SIZE_KEY) || "null");
    if (_ds && isFinite(_ds.w) && isFinite(_ds.h)) dockCustom = clampDockSize(_ds.w, _ds.h);
  } catch (e) {}
  function saveDockSize(){
    try { window.localStorage.setItem(DOCK_SIZE_KEY, JSON.stringify(dockCustom)); } catch (e) {}
  }
  function dockHeight(){

    if (!dockCustom) return null;
    return clampDockSize(dockCustom.w, dockCustom.h).h;
  }
  function fitCanvasHeight(){

    if (!docked || !dockCustom) { graph.style.height = ""; return; }
    if (!dock.offsetHeight) return;
    var legH = legend ? legend.offsetHeight : 0;
    var ch = dock.clientHeight - (dockHead ? dockHead.offsetHeight : 0) - legH - 37;
    ch = Math.max(200, Math.min(ch, window.innerHeight - 200));
    graph.style.height = ch + "px";
  }
  function refreshCanvasSize(){

    try { if (typeof CV_SIZE !== "undefined" && CV_SIZE && CV_SIZE.delete) CV_SIZE.delete(graph); } catch (e) {}
  }
  function positionGrip(){

    if (!grip) return;
    var r = dock.getBoundingClientRect();
    if (!r.width) return;
    grip.style.left = (r.left + r.width - 22) + "px";
    grip.style.top = (r.top + r.height - 22) + "px";
  }
  function applyDockSize(){
    refreshCanvasSize();
    dock.style.width = dockWidth() + "px";
    var dh = dockHeight();
    dock.style.height = dh ? dh + "px" : "";
    fitCanvasHeight();
    positionGrip();
  }
  function leftSpace(){

    var pageWrap = document.querySelector(".wrap");
    return pageWrap ? pageWrap.getBoundingClientRect().left : center.getBoundingClientRect().left;
  }
  function dockWidth(){

    if (dockCustom) return clampDockSize(dockCustom.w, dockCustom.h).w;

    var ls = leftSpace();
    return (ls < 280)
      ? Math.max(260, Math.min(360, window.innerWidth - 20))
      : Math.max(260, Math.min(560, ls - 20));
  }
  function redraw(){
    if (typeof requestAnimationFrame === "function")
      requestAnimationFrame(function(){ try { if (typeof updateAll === "function") updateAll(true); } catch (e) {} });
  }
  function toDock(){
    homeH = wrap.offsetHeight;
    wrap.style.minHeight = homeH + "px";

    wrap.style.position = "static";
    note.style.display = "block";
    if (graphbox) dockBody.appendChild(graphbox);
    if (legend) dockBody.appendChild(legend);
    docked = true;
    overlayMode = leftSpace() < 280;
    dock.style.display = manualHide ? "none" : "block";
    showBtn.style.display = manualHide ? "block" : "none";
    applyDockSize();
    redraw();
  }
  function toHome(){
    wrap.style.minHeight = "";
    wrap.style.position = (tg && tg.checked) ? "sticky" : "static";
    note.style.display = "none";
    if (graphbox) wrap.appendChild(graphbox);
    if (legend) wrap.appendChild(legend);
    dock.style.display = "none";
    showBtn.style.display = "none";
    docked = false;
    fitCanvasHeight();
    redraw();
  }
  dock.querySelector("#graphDockHide").addEventListener("click", function(){
    manualHide = true;
    dock.style.display = "none";
    showBtn.style.display = "block";
  });
  showBtn.addEventListener("click", function(){
    manualHide = false;
    dock.style.display = "block";
    showBtn.style.display = "none";
    applyDockSize();
    redraw();
  });

  var grip = dock.querySelector("#graphDockResize");
  var dragRaf = 0;
  function dragRedraw(){
    if (dragRaf) return;
    dragRaf = requestAnimationFrame(function(){ dragRaf = 0; redraw(); });
  }

  var gripLastUp = 0;
  function resetDockSize(){
    dockCustom = null;
    try { window.localStorage.removeItem(DOCK_SIZE_KEY); } catch (e) {}
    applyDockSize();
    redraw();
  }
  if (grip) grip.addEventListener("pointerdown", function(ev){
    if (!docked) return;
    ev.preventDefault(); ev.stopPropagation();
    try { if (grip.setPointerCapture) grip.setPointerCapture(ev.pointerId); } catch (e) {}
    var startX = ev.clientX, startY = ev.clientY;
    var startW = dock.offsetWidth, startH = dock.offsetHeight;
    var moved = false;
    function onMove(e){
      if (Math.abs(e.clientX - startX) > 3 || Math.abs(e.clientY - startY) > 3) moved = true;
      dockCustom = clampDockSize(startW + (e.clientX - startX), startH + (e.clientY - startY));
      applyDockSize();
      dragRedraw();
    }
    function onUp(e){
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      saveDockSize();
      redraw();
      if (e && e.type === "pointercancel") { gripLastUp = 0; return; }
      var now = Date.now();
      if (!moved && gripLastUp && (now - gripLastUp) < 500) { gripLastUp = 0; resetDockSize(); }
      else if (!moved) { gripLastUp = now; }
      else { gripLastUp = 0; }
    }
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  });
  if (grip) grip.addEventListener("dblclick", function(ev){

    ev.preventDefault(); ev.stopPropagation();
    resetDockSize();
  });
  var ticking = false, homeTopCache = null;
  function currentHomeTop(){
    var r = wrap.getBoundingClientRect();

    if (window.pageYOffset < 50 || r.top > 9) homeTopCache = r.top + window.pageYOffset;
    return homeTopCache !== null ? homeTopCache : r.top + window.pageYOffset;
  }
  function evaluate(){
    ticking = false;

    var ov = leftSpace() < 280;
    if (docked && ov !== overlayMode) { overlayMode = ov; applyDockSize(); redraw(); }
    var threshold = currentHomeTop() + 150;
    if (!docked && window.pageYOffset > threshold + 60) toDock();
    else if (docked && window.pageYOffset < threshold - 60) toHome();
  }
  window.addEventListener("scroll", function(){
    if (!ticking) { ticking = true; requestAnimationFrame(evaluate); }
  }, { passive: true });
  window.addEventListener("resize", function(){
    evaluate();

    if (docked && dockCustom) { applyDockSize(); redraw(); }
  });

  window.addEventListener("load", function(){
    evaluate();
    setTimeout(evaluate, 150);
    setTimeout(evaluate, 500);
  });
  window.addEventListener("pageshow", function(){
    evaluate();
    setTimeout(evaluate, 150);
  });
  evaluate();
  redraw();
} catch (e) {}
})();
