
"use strict";

function setTxt(id, v){ var el = $(id); if (el.textContent !== v) el.textContent = v; }
var _preMemoSig = null;
function _preSigHit(pm, bands, fs, wf, pk){
  if (!pm || pm.length !== 1 + bands.length*5 + 3) return false;
  for (var i = 0; i < bands.length; i++){
    var b = bands[i], o = 1 + i*5, v;
    v = pm[o]; if (v !== (b.on ? 1 : 0)) return false;
    v = pm[o+1]; if (v !== b.type) return false;
    v = pm[o+2]; if (v !== b.freq && !(v !== v && b.freq !== b.freq)) return false;
    v = pm[o+3]; if (v !== b.gain && !(v !== v && b.gain !== b.gain)) return false;
    v = pm[o+4]; if (v !== b.q && !(v !== v && b.q !== b.q)) return false;
  }
  var t = 1 + bands.length*5;
  return pm[t] === fs && pm[t+1] === wf && pm[t+2] === pk;
}
function _preSigMake(bands, fs, wf, pk){
  var a = new Array(1 + bands.length*5 + 3);
  a[0] = bands.length;
  for (var i = 0; i < bands.length; i++){
    var b = bands[i], o = 1 + i*5;
    a[o] = b.on ? 1 : 0; a[o+1] = b.type; a[o+2] = b.freq; a[o+3] = b.gain; a[o+4] = b.q;
  }
  var t = 1 + bands.length*5;
  a[t] = fs; a[t+1] = wf; a[t+2] = pk;
  return a;
}
var _kvMaxPosEl = $("kvMaxPos"), _kvMaxFreqEl = $("kvMaxFreq"), _kvPreampEl = $("kvPreamp"), _readout1kEl = $("readout1k"), _r31El = $("r31"), _r250El = $("r250"), _r1kEl = $("r1k"), _r4kEl = $("r4k"), _r16kEl = $("r16k");
function refreshDerived(){

  var _pk = null, _wf = 0, _sigOk = true, _hit = false;
  try {
    if (typeof psychoCoeffs === "function"){  (typeof psyCoeffsFast === "function") ? psyCoeffsFast(displayFs) : psychoCoeffs(displayFs); _pk = (typeof PSY_CC !== "undefined" && PSY_CC) ? PSY_CC.key : null; }
    _wf = (typeof WASM !== "undefined" && WASM && WASM.enabled) ? 1 : 0;
    _hit = _preSigHit(_preMemoSig, bands, displayFs, _wf, _pk);
  } catch (e) { _sigOk = false; _hit = false; }
  if (_hit){
    autoPreDb = (maxPosDb > 0) ? -(maxPosDb + 1.0 + extraHeadDb) : 0;
  } else {
    computeAutoPre(displayFs);
    if (_sigOk){ try { _preMemoSig = _preSigMake(bands, displayFs, _wf, _pk); } catch (e) {} }
  }
  var _rdT;
  _rdT = fmtDb(maxPosDb)+" dB"; if (_kvMaxPosEl.textContent !== _rdT) _kvMaxPosEl.textContent = _rdT;
  _rdT = fmtFreq(Math.round(maxPosFreq)); if (_kvMaxFreqEl.textContent !== _rdT) _kvMaxFreqEl.textContent = _rdT;
  _rdT = fmtDb(appliedPreDb())+" dB"; if (_kvPreampEl.textContent !== _rdT) _kvPreampEl.textContent = _rdT;
  var r1k = totalDbAt(1000, displayFs);
  _rdT = "tại 1 kHz: "+fmtDb(r1k)+" dB"; if (_readout1kEl.textContent !== _rdT) _readout1kEl.textContent = _rdT;
  _rdT = fmtDb(totalDbAt(31,displayFs)); if (_r31El.textContent !== _rdT) _r31El.textContent = _rdT;
  _rdT = fmtDb(totalDbAt(250,displayFs)); if (_r250El.textContent !== _rdT) _r250El.textContent = _rdT;
  _rdT = fmtDb(r1k); if (_r1kEl.textContent !== _rdT) _r1kEl.textContent = _rdT;
  _rdT = fmtDb(totalDbAt(4000,displayFs)); if (_r4kEl.textContent !== _rdT) _r4kEl.textContent = _rdT;
  _rdT = fmtDb(totalDbAt(16000,displayFs)); if (_r16kEl.textContent !== _rdT) _r16kEl.textContent = _rdT;
  updateVerify(false);
  updateCoeffPanel();
}
function updateAll(pushAudio){
  refreshDerived();
  drawGraph();
  syncBandUI();
  syncAeBandTable();
  if (pushAudio){ pushCoeffs(); pushFir(); pushConfig(); updateLatency(); }
}

var AE_BAND_SIG = "";
var _aeBandTableEl = $("aeBandTable");

function syncAeBandTable(){
  var t = _aeBandTableEl;
  if (!t || !AE.lastIdx) return;
  var n = bands.length;
  var vals = AE_BAND_SIG;
  var idx0 = AE.lastIdx, sameLen0 = (n === idx0.length);
  var same = vals && vals.length === 1 + n*5;
  if (same){
    for (var k=0;k<n;k++){
      var b = bands[k];
      var o = 1 + k*5;
      var v;
      v = vals[o]; if (v !== b.type && !(v !== v && b.type !== b.type)){ same = false; break; }
      v = vals[o+1]; if (v !== b.freq && !(v !== v && b.freq !== b.freq)){ same = false; break; }
      v = vals[o+2]; if (v !== b.gain && !(v !== v && b.gain !== b.gain)){ same = false; break; }
      v = vals[o+3]; if (v !== b.q && !(v !== v && b.q !== b.q)){ same = false; break; }
      v = vals[o+4]; var ek0 = sameLen0 ? idx0[k] : k; if (v !== ek0 && !(v !== v && ek0 !== ek0)){ same = false; break; }
    }
  }
  if (same) return;
  var idx = AE.lastIdx, sameLen = (bands.length === idx.length);
  var rows = '<tr><th>Band → Engine</th><th>Loại</th><th>Fc</th><th>Gain</th><th>Q</th></tr>';
  var newVals = new Array(1 + n*5);
  newVals[0] = n;
  for (var k2=0;k2<bands.length;k2++){
    var b2 = bands[k2];
    var ek = sameLen ? idx[k2] : k2;

    rows += "<tr><td>Band "+(k2+1)+" → #"+(ek+1)+"</td><td>"+AE_TYPLBL[b2.type]+"</td><td>"+fmtFreqFull(b2.freq)+"</td><td>"+fmtDb(b2.gain)+" dB</td><td>"+b2.q.toFixed(2)+"</td></tr>";
    var o2 = 1 + k2*5;
    newVals[o2] = b2.type; newVals[o2+1] = b2.freq; newVals[o2+2] = b2.gain; newVals[o2+3] = b2.q; newVals[o2+4] = ek;
  }
  AE_BAND_SIG = newVals;
  t.innerHTML = rows;
}

var _updRaf = 0, _updPush = false;
function scheduleUpdateAll(pushAudio){
  if (pushAudio) _updPush = true;
  if (_updRaf) return;
  _updRaf = requestAnimationFrame(function(){
    _updRaf = 0;
    var p = _updPush; _updPush = false;
    updateAll(p);
  });
}
function flushScheduleUpdateAll(){
  if (_updRaf){ cancelAnimationFrame(_updRaf); _updRaf = 0; }
  if (_updPush){ _updPush = false; updateAll(true); return true; }
  return false;
}

var _aeTgtRaf = 0;
function scheduleAeTarget(){
  if (_aeTgtRaf){
    try { if (typeof AEOPT !== "undefined" && AEOPT) AEOPT.targetSkipped++; } catch (e) {}
    return;
  }
  _aeTgtRaf = requestAnimationFrame(function(){ _aeTgtRaf = 0; aeUpdateTarget(); });
}

var bandEls = [];
var _bandsEl = $("bands"), _bc10El = $("bc10"), _bc20El = $("bc20");
function buildBandStrips(){
  var host = _bandsEl;
  host.innerHTML = "";
  bandEls = [];
  bands.forEach(function(b, i){
    var d = document.createElement("div");
    d.className = "band"+(i===selBand?" sel":"");

    var _ff = fmtFreqFull(b.freq);
    d.innerHTML =
      '<div class="freq">'+_ff+'</div>'+
      '<div class="type">'+TYPELBL[b.type]+'</div>'+
      '<input class="vgain" type="range" min="-12" max="12" step="0.1" value="0" aria-label="Gain '+_ff+'"/>'+
      '<div class="gval"><input type="number" min="-12" max="12" step="0.1" value="0" aria-label="Gain '+_ff+' (nhập số)"/><span>dB</span></div>'+
      '<div class="qrow"><label><span>Q</span><span class="qv">1.00</span></label>'+
      '<input class="qslider" type="range" min="0.4" max="8" step="0.01" value="'+b.q+'" aria-label="Q '+_ff+'"/></div>'+
      '<button class="onoff on" aria-pressed="true">BẬT</button>'+
      '<button class="dbl">nhấp đôi slider: về 0 dB</button>';
    host.appendChild(d);
    var _ch = d.children;
    var vg = _ch[2], gn = _ch[3].children[0],
        qs = _ch[4].children[1], qv = _ch[4].children[0].children[1],
        tg = _ch[5];
    vg.addEventListener("input", function(){ bands[i].gain = parseFloat(vg.value); scheduleUpdateAll(true); });
    vg.addEventListener("change", function(){ bands[i].gain = parseFloat(vg.value); if (!flushScheduleUpdateAll()) updateAll(true); });
    vg.addEventListener("dblclick", function(){ bands[i].gain = 0; updateAll(true); });
    gn.addEventListener("change", function(){
      var v = Math.max(-12, Math.min(12, parseFloat(gn.value)||0));
      bands[i].gain = v; updateAll(true);
    });
    qs.addEventListener("input", function(){ bands[i].q = parseFloat(qs.value); scheduleUpdateAll(true); });
    qs.addEventListener("change", function(){ bands[i].q = parseFloat(qs.value); if (!flushScheduleUpdateAll()) updateAll(true); });
    tg.addEventListener("click", function(ev){ ev.stopPropagation(); bands[i].on = !bands[i].on; updateAll(true); });
    d.addEventListener("click", function(){ selBand = i; updateAll(false); });
    bandEls.push({ root:d, vg:vg, gn:gn, qs:qs, qv:qv, tg:tg, fq:_ch[0], tp:_ch[1] });
  });
}
buildBandStrips();

function syncBandCountUI(){
  if (_bc10El) _bc10El.classList.toggle("on", bandCount === 10);
  if (_bc20El) _bc20El.classList.toggle("on", bandCount === 20);
  _bandsEl.classList.toggle("n20", bandCount === 20);
}
function setBandCount(n){
  if (typeof LR_MODE!=="undefined" && LR_MODE!=="linked"){ if (typeof lrSetInfo==="function") lrSetInfo("Đang tách kênh L/R ở " + bandCount + " band — về Liên kết trước khi đổi số band."); return; }
  if (typeof MS_MODE!=="undefined" && MS_MODE!=="linked"){ if (typeof lrSetInfo==="function") lrSetInfo("Đang tách kênh Mid/Side ở " + bandCount + " band — về Liên kết trước khi đổi số band."); return; }
  if (n !== 10 && n !== 20 && n !== 31) return;
  if (n === bandCount){ syncBandCountUI(); return; }
  bandCount = n;
  bands = BAND_STORE[n];
  BAND_CC = [];
  GRID_TOT = {};
  if (selBand >= bands.length) selBand = bands.length - 1;
  buildBandStrips();
  syncBandCountUI();
  updateAll(true);
}
if (_bc10El) _bc10El.addEventListener("click", function(){ setBandCount(10); });
if (_bc20El) _bc20El.addEventListener("click", function(){ setBandCount(20); });

var _aeBandsEl = $("aeBands"); if (_aeBandsEl) _aeBandsEl.addEventListener("change", function(){
  var v = parseInt(_aeBandsEl.value, 10);
  if (isFinite(v)) setBandCount(v > 20 ? 31 : v > 10 ? 20 : 10);
});

function syncBandUI(){

  if (Array.isArray(bandEls)){
    for (var _sbi = 0, _sbn = bandEls.length; _sbi < _sbn; _sbi++){
      var e = bandEls[_sbi];
      if (e === undefined && !(_sbi in bandEls)) continue;
      var i = _sbi;
    var b = bands[i];

    var fqs = fmtFreqFull(b.freq); if (e.fq.textContent !== fqs) e.fq.textContent = fqs;
    var tps = TYPELBL[b.type]; if (e.tp.textContent !== tps) e.tp.textContent = tps;

    var _vgv = e.vg.value; if (((typeof _vgv === "string" && e._vgv === _vgv) ? e._vgp : (e._vgp = parseFloat(_vgv), e._vgv = (typeof _vgv === "string" ? _vgv : undefined), e._vgp)) !== b.gain) e.vg.value = b.gain;

    var gns; if (document.activeElement !== e.gn && e.gn.value !== (gns = (e._gng === b.gain && e._gns !== undefined) ? e._gns : (gns = b.gain.toFixed(1), e._gng = b.gain, e._gns = gns))) e.gn.value = gns;
    var _qsv = e.qs.value; if (((typeof _qsv === "string" && e._qsv === _qsv) ? e._qsp : (e._qsp = parseFloat(_qsv), e._qsv = (typeof _qsv === "string" ? _qsv : undefined), e._qsp)) !== b.q) e.qs.value = b.q;
    var qvs = (e._qvq === b.q && e._qvs !== undefined) ? e._qvs : (qvs = b.q.toFixed(2), e._qvq = b.q, e._qvs = qvs); if (e.qv.textContent !== qvs) e.qv.textContent = qvs;
    var tgs = b.on ? "BẬT" : "TẮT"; if (e.tg.textContent !== tgs) e.tg.textContent = tgs;
    var tgc = "onoff"+(b.on?" on":""); if (e.tg.className !== tgc) e.tg.className = tgc;
    var tgp = String(b.on); if (e._tgp !== tgp){ e.tg.setAttribute("aria-pressed", tgp); e._tgp = tgp; }

    var _off = !b.on;
    if (e._off !== _off){ e.root.classList.toggle("off", _off); e._off = _off; }
    var _sel = (i===selBand);
    if (e._sel !== _sel){ e.root.classList.toggle("sel", _sel); e._sel = _sel; }
    }
  } else bandEls.forEach(function(e, i){
    var b = bands[i];

    var fqs = fmtFreqFull(b.freq); if (e.fq.textContent !== fqs) e.fq.textContent = fqs;
    var tps = TYPELBL[b.type]; if (e.tp.textContent !== tps) e.tp.textContent = tps;
    var _vgv = e.vg.value; if (((typeof _vgv === "string" && e._vgv === _vgv) ? e._vgp : (e._vgp = parseFloat(_vgv), e._vgv = (typeof _vgv === "string" ? _vgv : undefined), e._vgp)) !== b.gain) e.vg.value = b.gain;
    var gns; if (document.activeElement !== e.gn && e.gn.value !== (gns = (e._gng === b.gain && e._gns !== undefined) ? e._gns : (gns = b.gain.toFixed(1), e._gng = b.gain, e._gns = gns))) e.gn.value = gns;
    var _qsv = e.qs.value; if (((typeof _qsv === "string" && e._qsv === _qsv) ? e._qsp : (e._qsp = parseFloat(_qsv), e._qsv = (typeof _qsv === "string" ? _qsv : undefined), e._qsp)) !== b.q) e.qs.value = b.q;
    var qvs = (e._qvq === b.q && e._qvs !== undefined) ? e._qvs : (qvs = b.q.toFixed(2), e._qvq = b.q, e._qvs = qvs); if (e.qv.textContent !== qvs) e.qv.textContent = qvs;
    var tgs = b.on ? "BẬT" : "TẮT"; if (e.tg.textContent !== tgs) e.tg.textContent = tgs;
    var tgc = "onoff"+(b.on?" on":""); if (e.tg.className !== tgc) e.tg.className = tgc;
    var tgp = String(b.on); if (e._tgp !== tgp){ e.tg.setAttribute("aria-pressed", tgp); e._tgp = tgp; }

    var _off = !b.on;
    if (e._off !== _off){ e.root.classList.toggle("off", _off); e._off = _off; }
    var _sel = (i===selBand);
    if (e._sel !== _sel){ e.root.classList.toggle("sel", _sel); e._sel = _sel; }
  });

  if (typeof syncPrecise==="function") syncPrecise();
  if (typeof refreshDynPanel==="function") refreshDynPanel();
}

var _coefTitleEl = $("coefTitle"), _hzLineEl = $("hzLine"), _cB0El = $("cB0"), _cB1El = $("cB1"), _cB2El = $("cB2"), _cA1El = $("cA1"), _cA2El = $("cA2");
var COEF_SIG = "";
function updateCoeffPanel(){
  var b = bands[selBand];
  if (!b) return;

  var _cs = COEF_SIG;
  if (_cs.length === 7 && _cs[0] === selBand && (_cs[1] === b.freq || (_cs[1] !== _cs[1] && b.freq !== b.freq)) && (_cs[2] === b.type || (_cs[2] !== _cs[2] && b.type !== b.type)) && (_cs[3] === b.gain || (_cs[3] !== _cs[3] && b.gain !== b.gain)) && (_cs[4] === b.q || (_cs[4] !== _cs[4] && b.q !== b.q)) && (_cs[5] === b.on || (_cs[5] !== _cs[5] && b.on !== b.on)) && (_cs[6] === displayFs || (_cs[6] !== _cs[6] && displayFs !== displayFs))) return;
  COEF_SIG = [selBand, b.freq, b.type, b.gain, b.q, b.on, displayFs];
  var c = bandCoeffs(selBand, displayFs);
  _coefTitleEl.textContent = "Band "+(selBand+1)+" · "+fmtFreq(b.freq)+" · "+TYPELBL[b.type]+" · "+fmtDb(b.gain,1)+" dB · Q "+b.q.toFixed(2);
  _hzLineEl.innerHTML = "H(z) = ( <b>"+c.b0.toFixed(6)+"</b> "+(c.b1<0?"−":"+")+" <b>"+Math.abs(c.b1).toFixed(6)+"</b>·z⁻¹ "+(c.b2<0?"−":"+")+" <b>"+Math.abs(c.b2).toFixed(6)+"</b>·z⁻² ) / ( 1 "+(c.a1<0?"−":"+")+" <b>"+Math.abs(c.a1).toFixed(6)+"</b>·z⁻¹ "+(c.a2<0?"−":"+")+" <b>"+Math.abs(c.a2).toFixed(6)+"</b>·z⁻² ) · fs = "+displayFs+" Hz";
  _cB0El.textContent = c.b0.toFixed(10);
  _cB1El.textContent = c.b1.toFixed(10);
  _cB2El.textContent = c.b2.toFixed(10);
  _cA1El.textContent = c.a1.toFixed(10);
  _cA2El.textContent = c.a2.toFixed(10);
}

var VERIFY1_LAST = null;
var _vRespEl = $("vResp"), _vRespOkEl = $("vRespOk"), _vPreEl = $("vPre"), _vPreOkEl = $("vPreOk"), _wasmV1El = $("wasmV1"), _wasmV1OkEl = $("wasmV1Ok");
var _uvRespT = null, _uvRespOkT = null, _uvPreT = null, _uvPreOkT = null, _uvWasmT = null, _uvWasmOkT = null;
function updateVerify(fromButton){ var _uvS;
  var r = totalDbAt(1000, displayFs);

  var ti = -1;
  if (Array.isArray(bands)){
    for (var _uvI = 0, _uvN = bands.length; _uvI < _uvN; _uvI++){
      var _uvB = bands[_uvI];
      if (_uvB === undefined && !(_uvI in bands)) continue;
      if (Math.abs(_uvB.freq-1000) < 0.6) ti = _uvI;
    }
  } else bands.forEach(function(b, i){ if (Math.abs(b.freq-1000) < 0.6) ti = i; });
  var isTest = ti >= 0 && Math.abs(bands[ti].gain-6)<0.001 && Math.abs(bands[ti].q-1.41)<0.001;
  if (isTest){
    if (Array.isArray(bands)){
      for (var _uvJ = 0, _uvM = bands.length; _uvJ < _uvM; _uvJ++){
        if (_uvJ === ti) continue;
        var _uvC = bands[_uvJ];
        if (_uvC === undefined && !(_uvJ in bands)) continue;
        if (!(Math.abs(_uvC.gain) < 0.001)){ isTest = false; break; }
      }
    } else isTest = bands.every(function(b,i){ return i===ti || Math.abs(b.gain)<0.001; });
  }
  if (isTest){
    var err = Math.abs(r-6);
    VERIFY1_LAST = { resp:r, err:err, pre:autoPreDb, at:new Date() };
    _uvS = fmtDb(r)+" dB (sai số "+err.toFixed(3)+" dB)"; if (_uvS !== _uvRespT){ _vRespEl.textContent = _uvS; _uvRespT = _uvS; }
    _uvS = err<=0.1 ? '<span class="pass">ĐẠT ±0.1 dB</span>' : '<span class="fail">CHƯA ĐẠT</span>'; if (_uvS !== _uvRespOkT){ _vRespOkEl.innerHTML = _uvS; _uvRespOkT = _uvS; }
    _uvS = fmtDb(autoPreDb)+" dB"; if (_uvS !== _uvPreT){ _vPreEl.textContent = _uvS; _uvPreT = _uvS; }
    _uvS = Math.abs(autoPreDb-(-7))<=0.15 ? '<span class="pass">ĐẠT</span>' : '<span class="fail">KIỂM TRA LẠI</span>'; if (_uvS !== _uvPreOkT){ _vPreOkEl.innerHTML = _uvS; _uvPreOkT = _uvS; }
  } else if (VERIFY1_LAST){
    var L = VERIFY1_LAST;
    _uvS = "lần đo kiểm chứng gần nhất ("+L.at.toLocaleTimeString("vi-VN")+"): "+fmtDb(L.resp)+" dB (sai số "+L.err.toFixed(3)+" dB) · đáp tuyến 1 kHz hiện tại: "+fmtDb(r)+" dB"; if (_uvS !== _uvRespT){ _vRespEl.textContent = _uvS; _uvRespT = _uvS; }
    _uvS = (L.err<=0.1 ? '<span class="pass">ĐẠT ±0.1 dB</span>' : '<span class="fail">CHƯA ĐẠT</span>')+' <span style="color:var(--dim);font-weight:400">(lần đo gần nhất)</span>'; if (_uvS !== _uvRespOkT){ _vRespOkEl.innerHTML = _uvS; _uvRespOkT = _uvS; }
    _uvS = "lần đo kiểm chứng gần nhất: "+fmtDb(L.pre)+" dB · pre-amp theo đáp tuyến hiện tại: "+fmtDb(autoPreDb)+" dB"; if (_uvS !== _uvPreT){ _vPreEl.textContent = _uvS; _uvPreT = _uvS; }
    _uvS = (Math.abs(L.pre-(-7))<=0.15 ? '<span class="pass">ĐẠT</span>' : '<span class="fail">KIỂM TRA LẠI</span>')+' <span style="color:var(--dim);font-weight:400">(lần đo gần nhất)</span>'; if (_uvS !== _uvPreOkT){ _vPreOkEl.innerHTML = _uvS; _uvPreOkT = _uvS; }
  } else {
    _uvS = "chưa ở cấu hình kiểm chứng — đáp tuyến 1 kHz hiện tại: "+fmtDb(r)+" dB"; if (_uvS !== _uvRespT){ _vRespEl.textContent = _uvS; _uvRespT = _uvS; }
    if ("—" !== _uvRespOkT){ _vRespOkEl.textContent = "—"; _uvRespOkT = "—"; }
    _uvS = fmtDb(autoPreDb)+" dB (theo đáp tuyến hiện tại)"; if (_uvS !== _uvPreT){ _vPreEl.textContent = _uvS; _uvPreT = _uvS; }
    if ("—" !== _uvPreOkT){ _vPreOkEl.textContent = "—"; _uvPreOkT = "—"; }
  }
  try {
    var wc = (typeof wasmSelfCheck === "function") ? wasmSelfCheck() : null;
    if (wc && _wasmV1El){
      _uvS = wc.enabled ? ("WASM SIMD đang bật · lệch tối đa " + wc.maxDev.toFixed(5) + " dB (ngưỡng 0,05 dB)") : ("JS dự phòng (WASM không khả dụng hoặc tự kiểm không đạt: " + (wc.reason || "?") + ")"); if (_uvS !== _uvWasmT){ _wasmV1El.textContent = _uvS; _uvWasmT = _uvS; }
      _uvS = (wc.enabled && wc.maxDev <= 0.05) ? '<span class="pass">ĐẠT</span>' : (wc.enabled ? '<span class="fail">VƯỢT NGƯỠNG</span>' : '<span class="pass">DỰ PHÒNG</span>'); if (_uvS !== _uvWasmOkT){ _wasmV1OkEl.innerHTML = _uvS; _uvWasmOkT = _uvS; }
    }
  } catch (e) { if (_wasmV1El){ _uvS = "lỗi tự kiểm: " + e.message; if (_uvS !== _uvWasmT){ _wasmV1El.textContent = _uvS; _uvWasmT = _uvS; } } }
}
$("btnVerify").addEventListener("click", function(){
  var BS = bandSet(), ti = 0, bd = 1e9;

  if (Array.isArray(bands)){
    for (var i = 0, bl = bands.length; i < bl; i++){
      var b = bands[i];
      if (b === undefined && !(i in bands)) continue;
      b.gain = 0; b.on = true; b.freq = BS.freqs[i]; b.type = BS.types[i]; b.q = BS.defq[i];
      var d = Math.abs(Math.log(BS.freqs[i]/1000)); if (d < bd){ bd = d; ti = i; }
    }
  } else bands.forEach(function(b,i){
    b.gain = 0; b.on = true; b.freq = BS.freqs[i]; b.type = BS.types[i]; b.q = BS.defq[i];
    var d = Math.abs(Math.log(BS.freqs[i]/1000)); if (d < bd){ bd = d; ti = i; }
  });

  bands[ti].freq = 1000; bands[ti].gain = 6; bands[ti].q = 1.41;
  selBand = ti;
  updateAll(true);
  updateVerify(true);
});

var _modeIirEl = $("modeIir"), _modeFirEl = $("modeFir"), _firCtlEl = $("firCtl"), _stModeEl = $("stMode"), _firInfoEl = $("firInfo");
function setMode(m){
  if (m==="fir" && typeof LR_MODE!=="undefined" && LR_MODE!=="linked"){ if (typeof lrSetInfo==="function") lrSetInfo("Đang tách kênh L/R — về Liên kết trước khi chuyển sang chế độ FIR (FIR dùng một bộ taps chung)."); return; }
  if (m==="fir" && typeof MS_MODE!=="undefined" && MS_MODE!=="linked"){ if (typeof lrSetInfo==="function") lrSetInfo("Đang tách kênh Mid/Side — về Liên kết trước khi chuyển sang chế độ FIR (FIR dùng một bộ taps chung)."); return; }
  mode = m;
  _modeIirEl.classList.toggle("on", m==="iir");
  _modeFirEl.classList.toggle("on", m==="fir");
  _firCtlEl.style.display = (m==="fir") ? "block" : "none";
  _stModeEl.textContent = (m==="iir") ? "Minimum Phase · IIR" : "Linear Phase · FIR";
  var gd = (firLen-1)/2;
  _firInfoEl.innerHTML = "Group delay = (N−1)/2 = <b>"+gd+" samples</b> ≈ "+(gd/displayFs*1000).toFixed(2)+" ms @ "+displayFs+" Hz — hằng số ở mọi tần số (pha tuyến tính). IR được suy ra từ đáp tuyến EQ: lấy mẫu biên độ → IFFT 4096 → cửa sổ Hann → FIR đối xứng." + " Chập bằng Partitioned FFT Convolution (Overlap-Add, block 128 mẫu, FFT 256, " + Math.ceil(firLen/128) + " partition) — chập trực tiếp chỉ là dự phòng khi quantum khác 128 mẫu.";
  pushConfig(); updateLatency(); drawGraph();
}
_modeIirEl.addEventListener("click", function(){ setMode("iir"); });
_modeFirEl.addEventListener("click", function(){ setMode("fir"); });

var _roonModeBtnEl = $("roonModeBtn"), _firLenSegEl = $("firLenSeg"), _firLenOutEl = $("firLenOut"), _btnBypassEl = $("btnBypass"), _blindInfoBypEl = $("blindInfo");
function setRoonMode(on){
  var b = _roonModeBtnEl; if (!b) return;
  b.setAttribute("aria-pressed", on ? "true" : "false");
  b.textContent = on ? "Chế độ Roon: Bật" : "Chế độ Roon: Tắt";
}
_roonModeBtnEl.addEventListener("click", function(){
  var b = _roonModeBtnEl;
  setRoonMode(b.getAttribute("aria-pressed") !== "true");
});
_firLenSegEl.addEventListener("click", function(e){
  var btn = e.target.closest("button"); if(!btn) return;
  firLen = parseInt(btn.dataset.n, 10);

  var _flc = _firLenSegEl.children;
  for (var _fli = 0, _fll = _flc.length; _fli < _fll; _fli++){ var _flx = _flc[_fli]; if (_flx === undefined && !(_fli in _flc)) continue; _flx.classList.toggle("on", _flx === btn); }
  _firLenOutEl.textContent = firLen+" tap";
  pushFir(); setMode("fir");
});
_btnBypassEl.addEventListener("click", function(){

  if (typeof blind !== "undefined" && blind && blind.started){ blindInfo("Đang chấm mù — bấm “Dừng / khôi phục” trước khi bật/tắt Bypass, để các mẫu không nghe giống nhau (phẳng)."); _blindInfoBypEl.scrollIntoView({block:"nearest"}); return; }
  bypass = !bypass;
  this.textContent = "Bypass: "+(bypass?"BẬT — EQ bị vòng qua":"Tắt");
  this.classList.toggle("active", bypass);
  pushConfig(); drawGraph();
});
function resetEq(){
  var BS = bandSet();

  if (Array.isArray(bands)){
    for (var _reI = 0, _reN = bands.length; _reI < _reN; _reI++){
      var _reB = bands[_reI];
      if (_reB === undefined && !(_reI in bands)) continue;
      _reB.gain=0; _reB.q=BS.defq[_reI]; _reB.on=true; _reB.freq=BS.freqs[_reI]; _reB.type=BS.types[_reI];
    }
  } else bands.forEach(function(b,i){ b.gain=0; b.q=BS.defq[i]; b.on=true; b.freq=BS.freqs[i]; b.type=BS.types[i]; });
  selBand=5; updateAll(true);
}
$("btnReset").addEventListener("click", resetEq);
var PRESETS = {
  flat:   [0,0,0,0,0,0,0,0,0,0],
  bass:   [5,4.5,3.5,2,0.5,0,0,0,0,0],
  vocal:  [-2,-1,0,1,2.5,3,2.5,1.5,0.5,0],
  treble: [0,0,0,0,0,0.5,1.5,3,4.5,5.5],
  loud:   [4,3,1.5,0,0,0,0,1,2.5,4]
};

var _presetBtns = document.querySelectorAll(".preset");
for (var _pri = 0, _prn = _presetBtns.length; _pri < _prn; _pri++){
  let btn = _presetBtns[_pri];
  if (btn === undefined && !(_pri in _presetBtns)) continue;
  btn.addEventListener("click", function(){
    var p = PRESETS[btn.dataset.p], BS = bandSet();

    if (Array.isArray(bands)){
      for (var _prI = 0, _prN = bands.length; _prI < _prN; _prI++){
        var _prB = bands[_prI];
        if (_prB === undefined && !(_prI in bands)) continue;
        _prB.gain = _prI < p.length ? p[_prI] : 0; _prB.on = true; _prB.freq=BS.freqs[_prI]; _prB.type=BS.types[_prI];
      }
    } else bands.forEach(function(b,i){ b.gain = i < p.length ? p[i] : 0; b.on = true; b.freq=BS.freqs[i]; b.type=BS.types[i]; });
    updateAll(true);
  });
}

var _preRaf = 0;
function schedulePreUpdate(){
  if (_preRaf) return;
  _preRaf = requestAnimationFrame(function(){ _preRaf = 0; refreshDerived(); pushConfig(); drawGraph(); });
}
function flushSchedulePreUpdate(){
  if (_preRaf){ cancelAnimationFrame(_preRaf); _preRaf = 0; refreshDerived(); pushConfig(); drawGraph(); return true; }
  return false;
}
var _extraHeadEl = $("extraHead"), _extraOutEl = $("extraOut"), _preAutoEl = $("preAuto"), _preManualEl = $("preManual"), _preModeOutEl = $("preModeOut"), _manualWrapEl = $("manualWrap"), _manualPreEl = $("manualPre"), _manualOutEl = $("manualOut"), _btnLimiterEl = $("btnLimiter"), _kvLimStateEl = $("kvLimState");
_extraHeadEl.addEventListener("input", function(){
  extraHeadDb = parseFloat(this.value);
  _extraOutEl.textContent = extraHeadDb.toFixed(1)+" dB";
  schedulePreUpdate();
});
_extraHeadEl.addEventListener("change", function(){ if (!flushSchedulePreUpdate()){ refreshDerived(); pushConfig(); drawGraph(); } });
_preAutoEl.addEventListener("click", function(){
  preMode="auto"; _preModeOutEl.textContent="Tự động";
  _preAutoEl.classList.add("on"); _preManualEl.classList.remove("on");
  _manualWrapEl.style.display="none";
  refreshDerived(); pushConfig(); drawGraph();
});
_preManualEl.addEventListener("click", function(){
  preMode="manual"; _preModeOutEl.textContent="Thủ công";
  _preManualEl.classList.add("on"); _preAutoEl.classList.remove("on");
  _manualWrapEl.style.display="block";
  refreshDerived(); pushConfig(); drawGraph();
});
_manualPreEl.addEventListener("input", function(){
  manualPreDb = parseFloat(this.value);
  _manualOutEl.textContent = manualPreDb.toFixed(1)+" dB";
  schedulePreUpdate();
});
_manualPreEl.addEventListener("change", function(){ if (!flushSchedulePreUpdate()){ refreshDerived(); pushConfig(); drawGraph(); } });
_btnLimiterEl.addEventListener("click", function(){
  limiterOn = !limiterOn;
  this.textContent = limiterOn ? "Tắt limiter" : "Bật limiter";
  _kvLimStateEl.textContent = limiterOn ? "Bật" : "Tắt";
  pushConfig();
});

var graph = $("graph"), gtx = graph.getContext("2d");
var _emptyDash = [], _dash54 = [5,4], _dash23 = [2,3], _dash74 = [7,4], _dash35 = [3,5], _dash34 = [3,4];
var hoverF = null;

var CV_SIZE = new Map();
var CV_RO = ("ResizeObserver" in window) ? new ResizeObserver(function(entries){

  if (Array.isArray(entries)){
    for (var _cvi = 0, _cvn = entries.length; _cvi < _cvn; _cvi++){
      var _cve = entries[_cvi];
      if (_cve === undefined && !(_cvi in entries)) continue;
      CV_SIZE.set(_cve.target, { w: Math.round(_cve.contentRect.width), h: Math.round(_cve.contentRect.height) });
    }
  } else entries.forEach(function(en){ CV_SIZE.set(en.target, { w: Math.round(en.contentRect.width), h: Math.round(en.contentRect.height) }); });
}) : null;
function cvSize(el){
  var s = CV_SIZE.get(el);
  if (!s){
    s = { w: el.clientWidth, h: el.clientHeight };
    CV_SIZE.set(el, s);
    if (CV_RO) CV_RO.observe(el);
  }
  return s;
}

var GRAPH_N = 880;
var AE_GRID_CACHE = null;
var _fftSpecGrid=null;

var _drawGridF=null, _drawGridX=null, _drawGridW=-1;

var _drawTickT=[0,0.1326466695573459,0.2329900014453396,0.33333333333333337,0.4659800028906792,0.5663233347786729,0.6666666666666667,0.7993133362240125,0.8996566681120063,1];
var _drawTickL=["20","50","100","200","500","1k","2k","5k","10k","20k"];

function drawGraph(){
  var dpr = window.devicePixelRatio||1;
  var gs = cvSize(graph), W = gs.w, H = gs.h;
  if (graph.width !== W*dpr){ graph.width=W*dpr; graph.height=H*dpr; }
  gtx.setTransform(dpr,0,0,dpr,0,0);
  gtx.clearRect(0,0,W,H);
  var padL=44, padR=12, padT=12, padB=24;
  var gw=W-padL-padR, gh=H-padT-padB;
  var fMin=20, fMax=20000, dbMax=16, dbMin=-16;

  var _yScale = gh/(dbMax-dbMin);
  function X(f){ return padL + gw*(Math.log(f/fMin)*0.14476482730108395); }
  function Y(db){ return padT + gh*((dbMax-db)/(dbMax-dbMin)); }

  if (!_drawGridF){ _drawGridF=new Array(GRAPH_N+1); for (var _qk=0; _qk<=GRAPH_N; _qk++) _drawGridF[_qk]=fMin*Math.exp(_qk*6.907755278982137/GRAPH_N); }
  if (_drawGridW!==W || !_drawGridX){ _drawGridX=new Array(GRAPH_N+1); for (var _qk=0; _qk<=GRAPH_N; _qk++) _drawGridX[_qk]=X(_drawGridF[_qk]); _drawGridW=W; }
  var _gridF=_drawGridF, _gridX=_drawGridX;

  gtx.font="10.5px 'IBM Plex Mono', monospace"; gtx.textAlign="center"; gtx.fillStyle="#5f6a78";
  for (var _ti=0; _ti<10; _ti++){
    var x=padL+gw*_drawTickT[_ti];
    gtx.strokeStyle = (_ti===5)?"#2e3745":"#1b212a";
    gtx.beginPath(); gtx.moveTo(x,padT); gtx.lineTo(x,padT+gh); gtx.stroke();
    gtx.fillText(_drawTickL[_ti], x, H-8);
  }

  gtx.textAlign="right";
  for (var db=-12; db<=12; db+=3){
    var y=Y(db);
    gtx.strokeStyle = db===0 ? "#39434f" : "#1b212a";
    gtx.beginPath(); gtx.moveTo(padL,y); gtx.lineTo(padL+gw,y); gtx.stroke();
    gtx.fillText((db>0?"+":"")+db, padL-6, y+3.5);
  }
  gtx.textAlign="left"; gtx.fillText("dB", 6, padT+4);
  var pre = appliedPreDb() + (typeof abxTrimDb==="function" ? abxTrimDb() : 0);

  var totalArr = gridTotalDb(GRAPH_N, displayFs), totalMap = null;
  function totalOnGrid(f, k){
    if (typeof k==="number" && k>=0 && k<=GRAPH_N) return totalArr[k];
    if (!totalMap){
      totalMap = new Map();
      for (var tk=0; tk<=GRAPH_N; tk++){ totalMap.set(_gridF[tk], totalArr[tk]); }
    }
    var v = totalMap.get(f);
    return v === undefined ? totalDbAt(f, displayFs) : v;
  }

  function curve(fn, color, width, dash, fill){
    gtx.beginPath();
    var N=GRAPH_N, pts=null;
    if (fill){ if (!curve._pts || curve._pts.length < 2*(N+1)) curve._pts = new Float64Array(2*(N+1)); pts = curve._pts; }

    if (N>=0){
      var f=_gridF[0];
      var _v=fn(f, 0);
      if (_v<dbMin) _v=dbMin; else if (_v>dbMax) _v=dbMax;
      var x=_gridX[0], y=padT + (dbMax-_v)*_yScale;
      if (pts){ pts[0]=x; pts[1]=y; }
      gtx.moveTo(x,y);
    }
    for (var k=1;k<=N;k++){
      var f=_gridF[k];
      var _v=fn(f, k);
      if (_v<dbMin) _v=dbMin; else if (_v>dbMax) _v=dbMax;
      var x=_gridX[k], y=padT + (dbMax-_v)*_yScale;
      if (pts){ pts[2*k]=x; pts[2*k+1]=y; }
      gtx.lineTo(x,y);
    }

    if (fill){
      gtx.save(); gtx.lineTo(padL+gw, Y(0)); gtx.lineTo(padL, Y(0)); gtx.closePath();
      gtx.fillStyle=fill; gtx.fill(); gtx.restore();
      gtx.beginPath(); if (N>=0) gtx.moveTo(pts[0],pts[1]); for (var _pi=1; _pi<=N; _pi++) gtx.lineTo(pts[2*_pi],pts[2*_pi+1]);
    }
    gtx.setLineDash(dash||_emptyDash);
    gtx.strokeStyle=color; gtx.lineWidth=width; gtx.stroke();
    gtx.setLineDash(_emptyDash);
  }

  if (typeof LYR!=="undefined" && LYR.fft){
    gtx.save();
    gtx.beginPath(); gtx.rect(padL, padT, gw, gh); gtx.clip();
    var hasSpec = !!(analyser && engineReady && typeof specData!=="undefined" && specData);
    if (hasSpec){

      if (!_fftSpecGrid || _fftSpecGrid.W!==W || _fftSpecGrid.fs!==displayFs || _fftSpecGrid.n!==analyser.fftSize){
        var _fgx=new Float64Array(141), _fgb=new Float64Array(141);
        for (var _fk=0;_fk<=140;_fk++){
          var _fsf=fMin*Math.exp(_fk*6.907755278982137/140);
          _fgx[_fk]=X(_fsf); _fgb[_fk]=Math.floor(_fsf/displayFs*analyser.fftSize);
        }
        _fftSpecGrid={W:W, fs:displayFs, n:analyser.fftSize, xs:_fgx, bins:_fgb};
      }

      if (!drawGraph._specPts || drawGraph._specPts.length < 282) drawGraph._specPts = new Float64Array(282);
      var specPts = drawGraph._specPts;
      var _sl1=specData.length-1, _fgx2=_fftSpecGrid.xs, _fgb2=_fftSpecGrid.bins;
      for (var sk=0; sk<=140; sk++){

        var _fb=_fgb2[sk]; var sv=(specData[_fb>_sl1?_sl1:_fb]||0)/255;
        specPts[2*sk]=_fgx2[sk]; specPts[2*sk+1]=Y(-26 + sv*34);
      }
      gtx.beginPath(); gtx.moveTo(specPts[0], specPts[1]); for (var _spi=1; _spi<=140; _spi++) gtx.lineTo(specPts[2*_spi], specPts[2*_spi+1]);
      gtx.lineTo(padL+gw,padT+gh); gtx.lineTo(padL,padT+gh); gtx.closePath();
      gtx.fillStyle="rgba(240,228,66,0.10)"; gtx.fill();
      gtx.beginPath(); gtx.moveTo(specPts[0], specPts[1]); for (var _spi2=1; _spi2<=140; _spi2++) gtx.lineTo(specPts[2*_spi2], specPts[2*_spi2+1]);
      gtx.strokeStyle="rgba(240,228,66,0.55)"; gtx.lineWidth=1.2; gtx.stroke();
    } else {
      gtx.strokeStyle="rgba(240,228,66,0.35)"; gtx.setLineDash(_dash35);
      gtx.beginPath(); gtx.moveTo(padL, Y(-26)); gtx.lineTo(padL+gw, Y(-26)); gtx.stroke(); gtx.setLineDash(_emptyDash);
      gtx.fillStyle="rgba(240,228,66,0.6)"; gtx.font="10.5px 'IBM Plex Mono', monospace"; gtx.textAlign="left";
      gtx.fillText("Phổ FFT: chưa có tín hiệu — khởi tạo engine & phát nhạc để xem phổ trực tiếp", padL+8, Y(-26)-6);
    }
    gtx.restore();
  }
  var dim = bypass ? 0.25 : 1;

  gtx.globalAlpha = 0.8*dim;

  var _bArr = (selBand >= 0 && selBand < bands.length && typeof GRID_TOT !== "undefined" && GRID_TOT[GRAPH_N] && GRID_TOT[GRAPH_N].arrs) ? GRID_TOT[GRAPH_N].arrs[selBand] : null;
  curve(function(f, k){ var ix = (typeof k === "number" && k >= 0 && k <= GRAPH_N) ? k : -1; return (ix >= 0 && _bArr) ? _bArr[ix] : bandDbAt(selBand, f, displayFs); }, "#8b95a3", 1.2, _dash54, null);

  if (typeof AE!=="undefined" && AE && AE.rawFn){
    gtx.globalAlpha = 1;

    if (!AE_GRID_CACHE || AE_GRID_CACHE.rawFn !== AE.rawFn || AE_GRID_CACHE.smFn !== AE.smFn || AE_GRID_CACHE.tgtFn !== AE.tgtFn){
      var _gRaw = new Array(GRAPH_N+1), _gSm = new Array(GRAPH_N+1), _gTgt = new Array(GRAPH_N+1);
      for (var _gk = 0; _gk <= GRAPH_N; _gk++){
        var _gf = _gridF[_gk];
        _gRaw[_gk] = AE.rawFn(_gf); _gSm[_gk] = AE.smFn ? AE.smFn(_gf) : 0; _gTgt[_gk] = AE.tgtFn ? AE.tgtFn(_gf) : 0;
      }
      AE_GRID_CACHE = { rawFn: AE.rawFn, smFn: AE.smFn, tgtFn: AE.tgtFn, raw: _gRaw, sm: _gSm, tgt: _gTgt };
    }
    var _gc = AE_GRID_CACHE;
    if (AE.show.raw) curve(function(f, k){ return _gc.raw[k]; }, "#d7dee8", 1.3, _dash23, null);
    if (AE.show.target && AE.tgtFn) curve(function(f, k){ return _gc.tgt[k]; }, "#3ddc84", 1.8, _dash74, null);
    if (AE.show.eq && AE.tgtFn) curve(function(f, k){ return _gc.sm[k] + (bypass ? 0 : totalArr[k]); }, "#ff8c42", 2.0, null, null);
  }

  if (typeof LYR==="undefined" || LYR.filter){
    gtx.globalAlpha = 0.75*dim;
    curve(function(f, k){ return totalArr[k]+pre; }, "#ffb224", 1.3, null, null);
    gtx.globalAlpha = dim;
    curve(function(f, k){ return totalArr[k]; }, "#3fd2dc", 2.4, null, "rgba(63,210,220,0.10)");
  }
  gtx.globalAlpha = 1;

  if (maxPosDb>0.05 && !bypass){
    var mx=X(Math.max(fMin,Math.min(fMax,maxPosFreq))), my=Y(maxPosDb);
    gtx.fillStyle="#ffb224"; gtx.beginPath(); gtx.arc(mx,my,3.5,0,7); gtx.fill();
  }

  if (hoverF){
    var hx=X(hoverF);
    gtx.strokeStyle="#4a5566"; gtx.beginPath(); gtx.moveTo(hx,padT); gtx.lineTo(hx,padT+gh); gtx.stroke();
    var hv=totalDbAt(hoverF, displayFs);
    gtx.fillStyle="#3fd2dc"; gtx.beginPath(); gtx.arc(hx,Y(hv),4,0,7); gtx.fill();
  }

  if (typeof PSY!=="undefined" && PSY && PSY.notch.on && !PSY.bypassAll){
    var nx=X(Math.max(fMin,Math.min(fMax,PSY.notch.freq)));
    gtx.strokeStyle="rgba(255,93,93,.6)"; gtx.setLineDash(_dash34);
    gtx.beginPath(); gtx.moveTo(nx,padT); gtx.lineTo(nx,padT+gh); gtx.stroke(); gtx.setLineDash(_emptyDash);
    gtx.fillStyle="#ff5d5d"; gtx.font="10.5px 'IBM Plex Mono', monospace"; gtx.textAlign="center";
    gtx.fillText("notch cá nhân "+Math.round(PSY.notch.freq)+" Hz", nx, padT+11);
  }

  if (typeof dynMeter !== "undefined" && dynMeter && dynMeter.off && typeof PSY !== "undefined" && PSY && !PSY.bypassAll && !bypass){
    for (var di2=0; di2<bands.length; di2++){
      var dd = PSY.dyn[di2];
      if (!dd || !dd.on || !bands[di2].on) continue;
      var off2 = dynMeter.off[di2];
      if (!isFinite(off2)) continue;
      var bf = Math.max(fMin, Math.min(fMax, bands[di2].freq));
      var bx = X(bf), yStatic = Y(Math.max(dbMin, Math.min(dbMax, bands[di2].gain))), yOff = Y(Math.max(dbMin, Math.min(dbMax, bands[di2].gain + off2)));
      gtx.strokeStyle = "rgba(244,114,182,0.9)"; gtx.lineWidth = 1.5;
      gtx.beginPath(); gtx.moveTo(bx, yStatic); gtx.lineTo(bx, yOff); gtx.stroke();
      gtx.fillStyle = "#f472b6"; gtx.beginPath(); gtx.arc(bx, yOff, 3.5, 0, 7); gtx.fill();
      if (di2 === selBand){
        gtx.fillStyle = "#f472b6"; gtx.font = "10.5px 'IBM Plex Mono', monospace"; gtx.textAlign = "center";
        gtx.fillText("dyn " + (off2 >= 0 ? "+" : "") + off2.toFixed(1) + " dB", bx, yOff - 8);
      }
    }
  }

  if (typeof drawEqNodes==="function") drawEqNodes(gtx, X, Y);
  graph._X=X; graph._Y=Y; graph._dims={padL:padL,padT:padT,gw:gw,gh:gh,fMin:fMin,fMax:fMax,dbMin:dbMin,dbMax:dbMax};
}
var _gtipEl = $("gtip"), _hoverReadEl = $("hoverRead");
graph.addEventListener("mousemove", function(e){
  var r=graph.getBoundingClientRect(), d=graph._dims; if(!d) return;
  var x=e.clientX-r.left;
  var t=(x-d.padL)/d.gw;
  if (t<0||t>1){ hoverF=null; _gtipEl.style.display="none"; _hoverReadEl.textContent=""; drawGraph(); return; }
  var f=d.fMin*Math.exp(t*6.907755278982137);
  hoverF=f;
  var v=totalDbAt(f, displayFs);
  var tip=_gtipEl;
  tip.style.display="block";
  tip.style.left=Math.min(r.width-140, x+14)+"px"; tip.style.top="10px";
  var _hf=fmtFreq(f), _hd=fmtDb(v);
  tip.innerHTML='<span class="f">'+_hf+'</span> · '+_hd+' dB';
  _hoverReadEl.textContent = "Con trỏ: "+_hf+" → "+_hd+" dB";
  drawGraph();
});
graph.addEventListener("mouseleave", function(){ hoverF=null; _gtipEl.style.display="none"; _hoverReadEl.textContent=""; drawGraph(); });
window.addEventListener("resize", drawGraph);

$("ceilMark").style.left = "calc("+(( (0-(-18))/18 )*0 + 91.7)+"%)";
function dbBar(v){
  if (typeof v !== "number" || !isFinite(v)) return 0;
  var _dbx = (v+60)*1.5873015873015872;
  return _dbx < 0 ? 0 : (_dbx > 100 ? 100 : _dbx);
}
var specData = null;
var meterRunning = false;
function startMeterLoop(){
  if (meterRunning) return;
  meterRunning = true;
  requestAnimationFrame(meterLoop);
}
function meterLoop(){

  var po = meter.peakOut>0 ? 8.685889638065035*Math.log(meter.peakOut) : -Infinity;
  var tp = meter.tp>0 ? 8.685889638065035*Math.log(meter.tp) : -Infinity;

  if (!meterLoop._els) meterLoop._els = { po:$("mPeakOut"), tp:$("mTp"), pb:$("mPeakBar"), tb:$("mTpBar"), b:$("limBadge"), gr:$("kvGr"), dyn:$("psDynLive"), sc:$("spec"), last:{} };
  var _me = meterLoop._els, _ml = _me.last;

  var _mHit = _ml._poK===po && _ml._tpK===tp && _ml._grK===meter.grDb && _ml._grL===limiterOn && typeof meter.grDb==="number" && _ml.poT!==undefined;
  if (!_mHit){
  var _poT = (isFinite(po)? po.toFixed(1):"−∞")+" dBFS"; if (_ml.poT!==_poT){ _ml.poT=_poT; _me.po.textContent=_poT; }
  var _tpT = (isFinite(tp)? tp.toFixed(1):"−∞")+" dBTP"; if (_ml.tpT!==_tpT){ _ml.tpT=_tpT; _me.tp.textContent=_tpT; }
  var _pbW = dbBar(po)+"%"; if (_ml.pbW!==_pbW){ _ml.pbW=_pbW; _me.pb.style.width=_pbW; }
  var _tbW = dbBar(tp)+"%"; if (_ml.tbW!==_tbW){ _ml.tbW=_tbW; _me.tb.style.width=_tbW; }
  }
  var b=_me.b, _bS = !limiterOn ? 0 : (meter.active ? 1 : 2);
  if (_ml.bS!==_bS){ _ml.bS=_bS;
    if (_bS===0){ b.textContent="ĐÃ TẮT"; b.className="limbadge"; }
    else if (_bS===1){ b.textContent="ĐANG GIẢM GAIN"; b.className="limbadge on"; }
    else { b.textContent="ĐANG NGHỈ"; b.className="limbadge"; }
  }
  if (!_mHit){ var _grT = (limiterOn? meter.grDb.toFixed(1):"0.0")+" dB"; if (_ml.grT!==_grT){ _ml.grT=_grT; _me.gr.textContent=_grT; } _ml._poK=po; _ml._tpK=tp; _ml._grK=meter.grDb; _ml._grL=limiterOn; }

  if (typeof dynMeter !== "undefined" && dynMeter && dynMeter.off){
    var dSel = (typeof PSY !== "undefined" && PSY && PSY.dyn) ? PSY.dyn[selBand] : null;
    if (dSel && dSel.on && bands[selBand] && bands[selBand].on && isFinite(dynMeter.off[selBand]) && isFinite(dynMeter.lvl[selBand])){
      _me.dyn.textContent = "offset " + fmtDb(dynMeter.off[selBand], 1) + " dB · detector " + fmtDb(dynMeter.lvl[selBand], 1) + " dBFS";
    } else {
      _me.dyn.textContent = "—";
    }
    var nowDyn = (typeof performance !== "undefined" && performance.now) ? performance.now() : 0;
    if (dSel && dSel.on && (!meterLoop._lastDynDraw || nowDyn - meterLoop._lastDynDraw > 120)){
      meterLoop._lastDynDraw = nowDyn;
      if (typeof drawGraph === "function") drawGraph();
    }
  }

  if (!_me.sx) _me.sx = _me.sc.getContext("2d");
  var sc=_me.sc, sx=_me.sx;
  var dpr=window.devicePixelRatio||1;
  var W=sc.clientWidth, H=74;
  if (sc.width !== W*dpr){ sc.width=W*dpr; sc.height=74*dpr; }
  sx.setTransform(dpr,0,0,dpr,0,0);
  sx.clearRect(0,0,W,H);
  if (analyser && engineReady){
    if (!specData) specData=new Uint8Array(analyser.frequencyBinCount);
    analyser.getByteFrequencyData(specData);
    var bars=56;

    if (!meterLoop._specBins || meterLoop._specBins.fs!==displayFs || meterLoop._specBins.n!==analyser.fftSize){
      var _sb=new Int32Array(bars);
      for (var _si=0;_si<bars;_si++){ var _sf=20*Math.exp(_si*6.907755278982137/bars); _sb[_si]=Math.floor(_sf/displayFs*analyser.fftSize); }
      meterLoop._specBins={fs:displayFs,n:analyser.fftSize,bins:_sb};
    }
    var _sbins=meterLoop._specBins.bins;

    var _sbw=W/bars, _sl1=specData.length-1, _hm8=H-8;
    var _lastFill=null;
    for (var i=0;i<bars;i++){
      var bin=_sbins[i];
      var v=(specData[bin>_sl1?_sl1:bin]||0)/255;
      var _bh=v*_hm8, bh=_bh<2?2:_bh;
      var _fc = v>0.85 ? "#ff5d5d" : (v>0.6 ? "#ffb224" : "#2f7f86");
      if (_fc!==_lastFill){ sx.fillStyle=_fc; _lastFill=_fc; }
      sx.fillRect(i*_sbw+1, H-bh, _sbw-2, bh);
    }
  } else {
    sx.fillStyle="#3a4350"; sx.font="11px 'IBM Plex Mono',monospace";
    sx.fillText("Phổ tín hiệu — khởi tạo engine để xem", 10, H/2);
  }

  if (engineReady) requestAnimationFrame(meterLoop);
  else meterRunning = false;
}

refreshDerived();
syncBandUI();
drawGraph();
updateLatency();
meterLoop();
setTimeout(function(){ drawGraph(); }, 350);
