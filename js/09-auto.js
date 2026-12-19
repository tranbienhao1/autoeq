
var AUTO = { on: true, solving: false, restoring: false,
  manual: { band: false, pre: false, limiter: false, loud: false, listen: false },
  manualDynOff: {}, manualDynEdit: {}, last: "", bestOfPending: false };

function autoPickBandCount(err){
  if (!err || !err.length) return 10;
  var mn = Infinity, mx = -Infinity, i;
  for (i = 0; i < err.length; i++){
    if (!isFinite(err[i])) continue;
    if (err[i] < mn) mn = err[i];
    if (err[i] > mx) mx = err[i];
  }
  if (!isFinite(mn)) return 10;
  var pp = mx - mn, wiggles = 0, prev = 0;
  for (i = 1; i < err.length; i++){
    if (!isFinite(err[i]) || !isFinite(err[i - 1])) continue;
    var d = err[i] - err[i - 1];
    if (Math.abs(d) < 0.3) continue;
    var s = d > 0 ? 1 : -1;
    if (prev !== 0 && s !== prev) wiggles++;
    prev = s;
  }
  return (wiggles >= 6 && pp >= 8) ? 20 : 10;
}

function autoVolToListen(vol, ref){
  if (!isFinite(vol)) vol = 85;
  if (!isFinite(ref)) ref = 80;
  vol = Math.max(0, Math.min(100, vol));
  return Math.max(20, Math.min(90, Math.round(ref - (100 - vol) * 0.3)));
}

function autoDynConfig(gain){
  var a = Math.abs(gain);
  if (!isFinite(a)) a = 0;
  return { thr: -20, ratio: Math.min(8, Math.max(2, 1 + a / 2)),
           range: -Math.min(8, Math.max(2, a)), det: "rms" };
}

function autoSanitizeBand(b){
  b = b || {};

  var ff = parseFloat(b.freq), gf = parseFloat(b.gain), qf = parseFloat(b.q);
  var f = isFinite(ff) ? Math.max(20, Math.min(20000, ff)) : 1000;
  var t = (b.type === "lowshelf" || b.type === "highshelf") ? b.type : "peaking";
  var g = isFinite(gf) ? Math.max(-12, Math.min(12, gf)) : 0;
  var q = isFinite(qf) ? Math.max(0.1, Math.min(10, qf)) : 1;
  return { freq: f, type: t, gain: g, q: q, on: b.on !== false };
}

function autoSelfCheck(){
  var checks = [], ok = true, i, j;
  function ck(name, cond, detail){
    checks.push(name + ": " + (cond ? "ĐẠT" : "CHƯA ĐẠT") + " (" + detail + ")");
    if (!cond) ok = false;
  }
  var flat = []; for (i = 0; i < 24; i++) flat.push(0);
  ck("band phẳng", autoPickBandCount(flat) === 10, "phẳng 24 điểm -> 10");
  ck("band phức tạp", autoPickBandCount([0, 5, 0, -5, 0, 5, 0, -5, 0, 5, 0, -5, 0]) === 20, "nhiều đổi chiều + biên 10 dB -> 20");
  var ramp = []; for (j = 0; j < 24; j++) ramp.push(-6 + 12 * j / 23);
  ck("band dốc mượt", autoPickBandCount(ramp) === 10, "dốc tuyến tính −6..6 dB -> 10");
  ck("âm lượng 100%", autoVolToListen(100, 80) === 80, "100% -> 80 phon");
  ck("âm lượng 85%", autoVolToListen(85, 80) === 76, "85% -> 76 phon (80 − 4.5, làm tròn)");
  ck("âm lượng 0%", autoVolToListen(0, 80) === 50, "0% -> 50 phon");
  var dc = autoDynConfig(6);
  ck("dyn tự động", dc.thr === -20 && dc.ratio === 4 && dc.range === -6 && dc.det === "rms", "gain 6 dB -> thr −20, ratio 4, range −6, RMS");
  var sb = autoSanitizeBand({ freq: NaN, type: "bogus", gain: NaN, q: Infinity, on: true });
  ck("khử NaN", sb.freq === 1000 && sb.type === "peaking" && sb.gain === 0 && sb.q === 1, "NaN/Inf -> giá trị an toàn");
  return { ok: ok, detail: checks.join(" · ") };
}

function autoManualSummary(){
  var parts = [];
  if (AUTO.manual.band) parts.push("số band");
  if (AUTO.manual.pre) parts.push("pre-amp");
  if (AUTO.manual.limiter) parts.push("limiter");
  if (AUTO.manual.loud) parts.push("bù loudness");
  if (AUTO.manual.listen) parts.push("mức nghe");
  var offs = Object.keys(AUTO.manualDynOff).filter(function(k){ return AUTO.manualDynOff[k]; });
  if (offs.length) parts.push("Dynamic EQ tắt ở band " + offs.map(function(k){ return (parseInt(k, 10) + 1); }).join(", "));
  var edits = Object.keys(AUTO.manualDynEdit).filter(function(k){ return AUTO.manualDynEdit[k]; });
  if (edits.length) parts.push("Dynamic EQ chỉnh tay ở band " + edits.map(function(k){ return (parseInt(k, 10) + 1); }).join(", "));
  return parts.length ? parts.join(" · ") : "không có — mọi mục đang tự động";
}
function autoSyncUI(){
  var st = $("autoState");
  if (st) st.textContent = AUTO.on ? "ĐANG BẬT (mặc định)" : "ĐANG TẮT — chỉnh tay hoàn toàn";
  var tg = $("autoToggle");
  if (tg){ tg.textContent = AUTO.on ? "Tắt chế độ tự động" : "Bật chế độ tự động"; tg.classList.toggle("on", AUTO.on); }
  var last = $("autoLast");
  if (last) last.textContent = AUTO.last || "—";
  var bi = $("autoBandInfo");
  if (bi) bi.textContent = bandCount + " band · luật: ≥6 đổi chiều + biên ≥8 dB → 20 band, còn lại 10 band" + (AUTO.manual.band ? " · đang giữ theo chọn tay" : "");
  var mi = $("autoManualInfo");
  if (mi) mi.textContent = autoManualSummary();
}

function autoApplyLoudnessFromVol(){
  if (!AUTO.on || AUTO.manual.listen) return;
  if (!PSY.loud.on) return;
  var vol = parseInt($("vol").value, 10);
  if (!isFinite(vol)) return;
  var listen = autoVolToListen(vol, PSY.loud.ref);
  if (listen !== PSY.loud.listen){
    PSY.loud.listen = listen;
    syncPsyUI(); applyPsycho();
  }
}

function autoApplyDyn(){
  var changed = false;
  for (var i = 0; i < bands.length; i++){
    var b = bands[i];
    if (!b || !b.on) continue;
    if (AUTO.manualDynOff[i]) continue;
    var d = dynCfgFor(i);
    var cfg = autoDynConfig(b.gain);
    if (!d.on && b.gain >= 6){

      d.on = true; d.thr = cfg.thr; d.ratio = cfg.ratio; d.range = cfg.range; d.det = cfg.det;
      changed = true;
    } else if (d.on && !AUTO.manualDynEdit[i] && Math.abs(b.gain) >= 2){
      d.thr = cfg.thr; d.ratio = cfg.ratio; d.range = cfg.range; d.det = cfg.det;
      changed = true;
    }
  }
  if (changed){ refreshDynPanel(); pushConfig(); }
}

function autoMaybeSolve(reason){
  if (!AUTO.on || AUTO.solving || AUTO.restoring) return;
  var qaBtn = $("btnQaAll");
  if (qaBtn && qaBtn.disabled) return;
  if (typeof AE === "undefined" || !AE.points) return;
  var btn = $("btnAutoEq");
  if (!btn || btn.disabled) return;
  AUTO.solving = true;
  try {

    if (reason === "tai nghe" || reason === "bật lại chế độ tự động"){
      try {
        var _aeP = (typeof AE_PHONES !== "undefined" && AE.phoneId) ? AE_PHONES[AE.phoneId] : null;
        var _aeType = (_aeP && (_aeP.type || (_aeP.entry && _aeP.entry.type))) || "";
        var _aeRig = (_aeP && (_aeP.rig || (_aeP.entry && _aeP.entry.rig))) || (typeof AE !== "undefined" && AE.rig) || "";
        var _tgt = autoPickTarget({ type: _aeType, rig: _aeRig });
        if ($("aeTarget") && $("aeTarget").value !== _tgt){ $("aeTarget").value = _tgt; aeUpdateTarget(); }
      } catch (e) {}
      try {
        if (!AUTO.manual.cross && typeof PSY !== "undefined" && PSY.cross){
          var _cf = autoPickCrossfeed({ type: (_aeP && (_aeP.type || (_aeP.entry && _aeP.entry.type))) || "" });
          PSY.cross.mix = _cf.mix; PSY.cross.itdMs = _cf.itdMs;
          if (typeof syncPsyUI === "function") syncPsyUI();
          if (typeof pushConfig === "function") pushConfig();
        }
      } catch (e) {}
    }

    if (!AUTO.manual.pre && preMode !== "auto") $("preAuto").click();

    if (!AUTO.manual.limiter && !limiterOn) $("btnLimiter").click();

    if (!AUTO.manual.loud && !PSY.loud.on) $("psLoudToggle").click();

    var err = null;
    if (AE.tgtG && AE.sm && AE.tgtG.length === AE.sm.length){
      err = [];
      for (var i = 0; i < AE.tgtG.length; i++) err.push(AE.tgtG[i] - AE.sm[i]);
    }
    var pick = err ? autoPickBandCount(err) : bandCount;
    var bandTxt;
    if (!AUTO.manual.band && pick !== bandCount){
      setBandCount(pick);

      if ($("aeBands")) $("aeBands").value = String(pick);
      bandTxt = "tự chọn " + pick + " band · solver " + pick + " band";
    }
    else bandTxt = AUTO.manual.band ? ("giữ " + bandCount + " band theo chọn tay") : ("giữ " + bandCount + " band");

    if (!AUTO.manual.band && parseInt($("aeBands").value, 10) === 10) AUTO.bestOfPending = true;
    btn.click();
    if (AE.last && AE.last.bestOf) bandTxt += " · best-of → " + AE.last.bestOf.picked + " band";

    if (mode === "iir") autoApplyDyn();

    autoApplyLoudnessFromVol();

    if (mode === "iir"){
      try { autoGuardLowGroupDelay(displayFs || 48000); } catch (e) {}
    }
    refreshDerived(); updateAll(true); drawGraph();
    var rmsB = $("aeRmsB") ? $("aeRmsB").textContent : "—";
    var rmsA = $("aeRmsA") ? $("aeRmsA").textContent : "—";
    var pre = $("aePre") ? $("aePre").textContent : "—";
    AUTO.last = "đổi " + reason + " · " + bandTxt + " · solver RMS " + rmsB + " → " + rmsA + " dB · pre-amp " + pre;
    autoSyncUI();
    try { autoSaveState(); } catch (e) {}
    try { if (typeof shareRefreshIfBuilt === "function") shareRefreshIfBuilt(); } catch (e) {}
  } finally { AUTO.solving = false; }
}

function autoSaveState(){
  try {
    var snap = { v: 1, savedAt: new Date().toISOString(), autoMode: AUTO.on,
      phoneId: (typeof AE !== "undefined" && AE.phoneId) ? AE.phoneId : "",
      target: $("aeTarget").value,
      tilt: parseFloat($("aeTilt").value), bass: parseFloat($("aeBass").value), ear: parseFloat($("aeEar").value),
      preserveChar: !!$("aePreserveChar").checked,
      aeBands: parseInt($("aeBands").value, 10),
      bandCount: bandCount,
      bands10: BAND_STORE[10].map(autoSanitizeBand), bands20: BAND_STORE[20].map(autoSanitizeBand),
      bands31: BAND_STORE[31].map(autoSanitizeBand),
      mode: mode, preMode: preMode, manualPreDb: manualPreDb, extraHeadDb: extraHeadDb, limiterOn: limiterOn,
      roonMode: ($("roonModeBtn") && $("roonModeBtn").getAttribute("aria-pressed") === "true"),
      vol: parseInt($("vol").value, 10),
      loud: { on: PSY.loud.on, ref: PSY.loud.ref, listen: PSY.loud.listen },
      notch: { on: PSY.notch.on, freq: PSY.notch.freq, depth: PSY.notch.depth, q: PSY.notch.q },
      cross: { on: PSY.cross.on, mix: PSY.cross.mix, itdMs: PSY.cross.itdMs, preset: PSY.cross.preset },
      dyn: JSON.parse(JSON.stringify(PSY.dyn || {})), earRes: (typeof earRes !== "undefined") ? { sweep: earRes.sweep, noise: earRes.noise } : null };

    var _rB = $("aeRmsB") ? $("aeRmsB").textContent : "—";
    var _rA = $("aeRmsA") ? $("aeRmsA").textContent : "—";
    if (isFinite(parseFloat(_rB)) && isFinite(parseFloat(_rA))){
      snap.res = { rmsB: _rB, rmsA: _rA,
        red: $("aeRed") ? $("aeRed").textContent : "—",
        ms: $("aeMs") ? $("aeMs").textContent : "—",
        pre: $("aePre") ? $("aePre").textContent : "—",
        rmsW: $("aeRmsW") ? $("aeRmsW").textContent : "—",
        rmsRange: $("aeRmsRange") ? $("aeRmsRange").textContent : "—",
        usedMeas: $("aeUsedMeas") ? $("aeUsedMeas").textContent : "—",
        usedTgt: $("aeUsedTgt") ? $("aeUsedTgt").textContent : "—",
        preserveRes: $("aePreserveRes") ? $("aePreserveRes").textContent : "—",
        meta: $("aeResMeta") ? $("aeResMeta").textContent : "",
        bandRows: $("aeBandTable") ? $("aeBandTable").innerHTML : "",
        warnHtml: $("aeWarn") ? $("aeWarn").innerHTML : "" };
    }
    window.localStorage.setItem("webAutoEq.state.v1", JSON.stringify(snap));
    window.localStorage.setItem("webAutoEq.autoMode.v1", AUTO.on ? "1" : "0");
    var el = $("autoSavedInfo");
    if (el) el.textContent = "đã lưu " + new Date().toLocaleTimeString("vi-VN");
  } catch (e) {}
}

function autoApplySnapshot(s){
  var info = $("autoSavedInfo");
  if (!s || s.v !== 1){ if (info) info.textContent = "bản lưu không hợp lệ, bỏ qua"; return false; }
  AUTO.restoring = true;
  try {
    AUTO.on = (s.autoMode !== false);
    var phoneOk = false;
    if (s.phoneId && typeof AE_PHONES !== "undefined" && AE_PHONES[s.phoneId]){ aeSelectPhone(s.phoneId); phoneOk = true; }
    if (s.target && AE_TARGETS[s.target]) $("aeTarget").value = s.target;

    var stv = parseFloat(s.tilt); if (isFinite(stv)){ $("aeTilt").value = clampN(stv, -1, 1); $("aeTiltOut").textContent = parseFloat($("aeTilt").value).toFixed(2) + " dB/oct"; }
    var sbv = parseFloat(s.bass); if (isFinite(sbv)){ $("aeBass").value = clampN(sbv, -6, 6); $("aeBassOut").textContent = parseFloat($("aeBass").value).toFixed(1) + " dB"; }
    var sev = parseFloat(s.ear); if (isFinite(sev)){ $("aeEar").value = clampN(sev, -4, 4); $("aeEarOut").textContent = parseFloat($("aeEar").value).toFixed(1) + " dB"; }
    if (typeof s.preserveChar === "boolean"){ $("aePreserveChar").checked = s.preserveChar; }
    var sabv = parseInt(s.aeBands, 10); if (isFinite(sabv) && sabv >= 5 && sabv <= 31) $("aeBands").value = String(sabv <= 10 ? 10 : sabv <= 20 ? 20 : 31);
    aeUpdateTarget();

    if (Array.isArray(s.bands10) && s.bands10.length === 10) BAND_STORE[10] = s.bands10.map(autoSanitizeBand);
    if (Array.isArray(s.bands20) && s.bands20.length === 20) BAND_STORE[20] = s.bands20.map(autoSanitizeBand);

    if (Array.isArray(s.bands31) && s.bands31.length === 31) BAND_STORE[31] = s.bands31.map(autoSanitizeBand);
    var bc = (s.bandCount === 31) ? 31 : ((s.bandCount === 20) ? 20 : 10);
    bandCount = bc; bands = BAND_STORE[bc];
    if (selBand >= bands.length) selBand = bands.length - 1;
    buildBandStrips(); syncBandCountUI();
    if (s.mode === "fir" || s.mode === "iir") setMode(s.mode);

    if (typeof s.roonMode === "boolean" && typeof setRoonMode === "function") setRoonMode(s.roonMode);
    preMode = (s.preMode === "manual") ? "manual" : "auto";
    var smpv = parseFloat(s.manualPreDb); if (isFinite(smpv)) manualPreDb = clampN(smpv, -30, 6);
    var sehv = parseFloat(s.extraHeadDb); if (isFinite(sehv)) extraHeadDb = clampN(sehv, 0, 6);
    $("extraHead").value = extraHeadDb; $("extraOut").textContent = extraHeadDb.toFixed(1) + " dB";
    $("manualPre").value = manualPreDb; $("manualOut").textContent = manualPreDb.toFixed(1) + " dB";
    $("preModeOut").textContent = preMode === "auto" ? "Tự động" : "Thủ công";
    $("preAuto").classList.toggle("on", preMode === "auto");
    $("preManual").classList.toggle("on", preMode === "manual");
    $("manualWrap").style.display = preMode === "manual" ? "block" : "none";
    if (typeof s.limiterOn === "boolean"){
      limiterOn = s.limiterOn;
      $("btnLimiter").textContent = limiterOn ? "Tắt limiter" : "Bật limiter";
      $("kvLimState").textContent = limiterOn ? "Bật" : "Tắt";
    }
    var svv = parseFloat(s.vol);
    if (isFinite(svv)){
      svv = clampN(svv, 0, 100);
      $("vol").value = svv;
      if (typeof masterGain !== "undefined" && masterGain) masterGain.gain.value = svv / 100;
    }
    if (s.loud){
      PSY.loud.on = !!s.loud.on;
      var slrv = parseFloat(s.loud.ref); if (isFinite(slrv)) PSY.loud.ref = clampN(slrv, 40, 90);
      var sllv = parseFloat(s.loud.listen); if (isFinite(sllv)) PSY.loud.listen = clampN(sllv, 20, 90);
    }
    if (s.notch){
      PSY.notch.on = !!s.notch.on;
      var snfv = parseFloat(s.notch.freq); if (isFinite(snfv)) PSY.notch.freq = clampN(snfv, 20, 20000);
      var sndv = parseFloat(s.notch.depth); if (isFinite(sndv)) PSY.notch.depth = clampN(sndv, -8, -3);
      var snqv = parseFloat(s.notch.q); if (isFinite(snqv)) PSY.notch.q = clampN(snqv, 1, 8);
    }
    if (s.earRes && typeof earRes !== "undefined"){

      var sersv = parseFloat(s.earRes.sweep); if (isFinite(sersv)) earRes.sweep = clampN(Math.round(sersv), EAR_FLO, EAR_FHI);
      var sernv = parseFloat(s.earRes.noise); if (isFinite(sernv)) earRes.noise = clampN(Math.round(sernv), EAR_FLO, EAR_FHI);
      if (typeof earResRefresh === "function") earResRefresh();
    }
    if (s.cross){
      PSY.cross.on = !!s.cross.on;
      var scmv = parseFloat(s.cross.mix); if (isFinite(scmv)) PSY.cross.mix = clampN(scmv, 0, 100);
      var sciv = parseFloat(s.cross.itdMs); if (isFinite(sciv)) PSY.cross.itdMs = clampN(sciv, 0.25, 0.35);
      PSY.cross.preset = s.cross.preset || "custom";
    }
    if (s.dyn && typeof s.dyn === "object"){
      PSY.dyn = s.dyn;

      Object.keys(PSY.dyn).forEach(function(k){ PSY.dyn[k] = normalizeDynEntry(PSY.dyn[k]); });
    }
    PSY.loud.cur = [0, 0, 0, 0, 0, 0]; PSY.loud.tgt = [0, 0, 0, 0, 0, 0];
    syncPsyUI(); applyPsycho(); refreshDerived(); updateAll(true); drawGraph();

    if (s.res && typeof s.res === "object" && (phoneOk || !s.phoneId) && (!s.target || (typeof AE_TARGETS !== "undefined" && AE_TARGETS[s.target]))){
      var _rr = s.res;
      var _rb = parseFloat(_rr.rmsB), _ra = parseFloat(_rr.rmsA);
      if (isFinite(_rb) && isFinite(_ra) && typeof _rr.meta === "string" && _rr.meta && typeof _rr.bandRows === "string" && (_rr.bandRows.indexOf("<tr") === 0 || _rr.bandRows.indexOf("<tbody") === 0) && typeof _rr.warnHtml === "string" && _rr.warnHtml.indexOf("<li") !== -1){
        var _setT = function(id, v){ var _e = $(id); if (_e && typeof v === "string") _e.textContent = v; };
        _setT("aeRmsB", _rr.rmsB); _setT("aeRmsA", _rr.rmsA); _setT("aeRed", _rr.red);
        _setT("aeMs", _rr.ms); _setT("aePre", _rr.pre); _setT("aeRmsW", _rr.rmsW);
        _setT("aeRmsRange", _rr.rmsRange); _setT("aeUsedMeas", _rr.usedMeas);
        _setT("aeUsedTgt", _rr.usedTgt); _setT("aePreserveRes", _rr.preserveRes);
        _setT("aeResMeta", _rr.meta);
        var _bt = $("aeBandTable"); if (_bt) _bt.innerHTML = _rr.bandRows;
        var _wn = $("aeWarn"); if (_wn) _wn.innerHTML = _rr.warnHtml;
      }
    }
    if (info) info.textContent = "đã khôi phục lúc mở trang" +
      (s.savedAt ? " · bản lưu " + new Date(s.savedAt).toLocaleTimeString("vi-VN") : "") +
      (phoneOk ? "" : " · không tìm thấy tai nghe đã lưu, giữ tai nghe mặc định");
    return true;
  } catch (e) {
    if (info) info.textContent = "khôi phục lỗi: " + e.message;
    return false;
  } finally { AUTO.restoring = false; }
}

function autoRestore(){
  var info = $("autoSavedInfo"), raw = null;
  try { raw = window.localStorage.getItem("webAutoEq.state.v1"); } catch (e) { raw = null; }
  if (!raw){ if (info) info.textContent = "chưa có trạng thái đã lưu"; return false; }
  var s = null;
  try { s = JSON.parse(raw); } catch (e) { if (info) info.textContent = "bản lưu hỏng, bỏ qua"; return false; }
  return autoApplySnapshot(s);
}

var _autoOrigAeSetMeasurement = aeSetMeasurement;
aeSetMeasurement = function(pts, name, rig, source){
  var r = _autoOrigAeSetMeasurement(pts, name, rig, source);
  try { autoMaybeSolve("tai nghe"); } catch (e) {}
  return r;
};
$("aeTarget").addEventListener("change", function(){ try { autoMaybeSolve("target"); } catch (e) {} });
$("vol").addEventListener("input", function(){ try { autoApplyLoudnessFromVol(); } catch (e) {} });

if ($("bc10")) $("bc10").addEventListener("click", function(){ AUTO.manual.band = true; autoSyncUI(); });
if ($("bc20")) $("bc20").addEventListener("click", function(){ AUTO.manual.band = true; autoSyncUI(); });
$("preManual").addEventListener("click", function(){ AUTO.manual.pre = true; autoSyncUI(); });
$("preAuto").addEventListener("click", function(){ AUTO.manual.pre = false; autoSyncUI(); });
$("btnLimiter").addEventListener("click", function(){ AUTO.manual.limiter = !limiterOn; autoSyncUI(); });
$("psLoudToggle").addEventListener("click", function(){ AUTO.manual.loud = !PSY.loud.on; autoSyncUI(); });
$("psListen").addEventListener("input", function(){ AUTO.manual.listen = true; autoSyncUI(); });
$("psNight").addEventListener("click", function(){ AUTO.manual.listen = true; autoSyncUI(); });
$("psDynToggle").addEventListener("click", function(){
  var d = dynCfgFor(selBand);
  if (!d.on) AUTO.manualDynOff[selBand] = true; else delete AUTO.manualDynOff[selBand];
  autoSyncUI();
});
["psThr", "psRatio", "psRange"].forEach(function(id){
  $(id).addEventListener("input", function(){ AUTO.manualDynEdit[selBand] = true; autoSyncUI(); });
});
$("psDetSeg").addEventListener("click", function(){ AUTO.manualDynEdit[selBand] = true; autoSyncUI(); });

$("autoToggle").addEventListener("click", function(){
  AUTO.on = !AUTO.on;
  if (AUTO.on){
    AUTO.manual = { band: false, pre: false, limiter: false, loud: false, listen: false };
    AUTO.manualDynOff = {}; AUTO.manualDynEdit = {};
  }
  autoSyncUI();
  try { autoSaveState(); } catch (e) {}
  if (AUTO.on){ try { autoMaybeSolve("bật lại chế độ tự động"); } catch (e) {} }
});

var _waeqDone = false;
try { _waeqDone = waeqApplyFromUrl(); } catch (e) { _waeqDone = false; }
if (!_waeqDone){ try { autoRestore(); } catch (e) {} }
autoSyncUI();
try {
  var _ac = autoSelfCheck();
  $("autoCheck").textContent = _ac.ok ? "ĐẠT — " + _ac.detail : "CHƯA ĐẠT — " + _ac.detail;
} catch (e) { $("autoCheck").textContent = "lỗi tự kiểm: " + e.message; }
window.addEventListener("beforeunload", function(){ try { autoSaveState(); } catch (e) {} });
document.addEventListener("visibilitychange", function(){ if (document.hidden){ try { autoSaveState(); } catch (e) {} } });

function doseWeekKey(d){
  if (!(d instanceof Date) || !isFinite(d.getTime())) d = new Date();
  var t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  var day = (t.getUTCDay() + 6) % 7;
  t.setUTCDate(t.getUTCDate() - day + 3);
  var firstThu = new Date(Date.UTC(t.getUTCFullYear(), 0, 4));
  var fday = (firstThu.getUTCDay() + 6) % 7;
  firstThu.setUTCDate(firstThu.getUTCDate() - fday + 3);
  var week = 1 + Math.round((t.getTime() - firstThu.getTime()) / 6048e5);
  return t.getUTCFullYear() + "-W" + (week < 10 ? "0" : "") + week;
}
function doseRatePerHour(levelDb){
  if (!isFinite(levelDb)) return 0;
  return Math.pow(2, (levelDb - 80) / 3) / 40 * 100;
}
function doseAdd(pct, levelDb, hours){

  pct = parseFloat(pct);
  if (!isFinite(pct) || pct < 0) pct = 0;
  if (!isFinite(hours) || hours <= 0) return pct;
  return pct + doseRatePerHour(levelDb) * hours;
}
function doseTrimDb(pct){
  if (!isFinite(pct) || pct < 80) return 0;
  if (pct >= 100) return -3;
  return -3 * (pct - 80) / 20;
}
function doseEaseState(pct, override){
  if (override) return { trimDb: 0, override: true };
  return { trimDb: doseTrimDb(pct), override: false };
}
function doseResolveWeek(storedKey, storedPct, nowKey){
  if (storedKey !== nowKey) return { key: nowKey, pct: 0, reset: true };

  var p = parseFloat(storedPct);
  return { key: nowKey, pct: (isFinite(p) && p > 0) ? p : 0, reset: false };
}
function doseSelfCheck(){
  var ck = [];
  function eq(name, got, want){ ck.push({ name: name, ok: Math.abs(got - want) < 1e-9, got: got, want: want }); }
  eq("40 giờ @ 80 dB", doseAdd(0, 80, 40), 100);
  eq("20 giờ @ 83 dB", doseAdd(0, 83, 20), 100);
  eq("10 giờ @ 77 dB", doseAdd(0, 77, 10), 12.5);
  eq("giảm nhẹ ở 50%", doseTrimDb(50), 0);
  eq("giảm nhẹ ở 80%", doseTrimDb(80), 0);
  eq("giảm nhẹ ở 90%", doseTrimDb(90), -1.5);
  eq("giảm nhẹ ở 100%", doseTrimDb(100), -3);
  eq("giảm nhẹ ở 150% (kẹp)", doseTrimDb(150), -3);
  var es1 = doseEaseState(95, false), es2 = doseEaseState(95, true);
  ck.push({ name: "không ghi đè @95%", ok: Math.abs(es1.trimDb - (-2.25)) < 1e-9 && es1.override === false, got: es1.trimDb, want: -2.25 });
  ck.push({ name: "ghi đè tay @95% -> trim 0", ok: es2.trimDb === 0 && es2.override === true, got: es2.trimDb, want: 0 });
  ck.push({ name: "tuần ISO 2026-01-01", ok: doseWeekKey(new Date(2026, 0, 1)) === "2026-W01", got: doseWeekKey(new Date(2026, 0, 1)), want: "2026-W01" });
  ck.push({ name: "tuần ISO 2025-12-29", ok: doseWeekKey(new Date(2025, 11, 29)) === "2026-W01", got: doseWeekKey(new Date(2025, 11, 29)), want: "2026-W01" });
  var rw = doseResolveWeek("2026-W43", 55, "2026-W44"), rw2 = doseResolveWeek("2026-W44", 55, "2026-W44");
  ck.push({ name: "đổi tuần -> liều về 0", ok: rw.reset === true && rw.pct === 0, got: rw.pct, want: 0 });
  ck.push({ name: "cùng tuần -> giữ liều", ok: rw2.reset === false && rw2.pct === 55, got: rw2.pct, want: 55 });
  var rw3 = doseResolveWeek("2026-W44", "50", "2026-W44"), rw4 = doseResolveWeek("2026-W44", true, "2026-W44");
  ck.push({ name: "chuỗi \"50\" -> số 50", ok: rw3.reset === false && rw3.pct === 50 && typeof rw3.pct === "number", got: rw3.pct, want: 50 });
  ck.push({ name: "boolean true -> 0", ok: rw4.reset === false && rw4.pct === 0, got: rw4.pct, want: 0 });
  var bad = doseAdd(0, NaN, 5) + doseAdd(0, 80, -2) + doseTrimDb(NaN);
  ck.push({ name: "NaN/giờ âm -> an toàn", ok: isFinite(bad) && bad === 0, got: bad, want: 0 });
  var okAll = ck.every(function(c){ return c.ok; });
  return { ok: okAll, detail: ck.map(function(c){ return c.name + ": " + (typeof c.got === "number" ? (+c.got.toFixed(4)) : c.got) + (c.ok ? "" : " (muốn " + c.want + ")"); }).join(" · ") };
}
var DOSE = { on: true, pct: 0, key: "", override: false, trimDb: 0, sim: null, saveMark: -1 };
var DOSE_STORE_KEY = "webAutoEq.dose.v1";
function doseCurrentLevel(){
  var vol = 85;
  try { vol = parseInt($("vol").value, 10); } catch (e) {}
  if (!isFinite(vol)) vol = 85;
  var ref = 80;
  try { if (typeof PSY !== "undefined" && PSY.loud && isFinite(PSY.loud.ref)) ref = PSY.loud.ref; } catch (e) {}
  return autoVolToListen(vol, ref);
}
function doseSave(){
  try {
    localStorage.setItem(DOSE_STORE_KEY, JSON.stringify({ key: DOSE.key, pct: Math.round(DOSE.pct * 1000) / 1000, on: DOSE.on, override: DOSE.override }));
  } catch (e) {}
}
function doseLoad(){
  var nowKey = doseWeekKey(new Date());
  var st = null;
  try { st = JSON.parse(localStorage.getItem(DOSE_STORE_KEY) || "null"); } catch (e) { st = null; }
  DOSE.key = nowKey; DOSE.pct = 0;
  if (st){
    var r = doseResolveWeek(st.key, st.pct, nowKey);
    DOSE.key = r.key; DOSE.pct = r.pct;
    DOSE.override = r.reset ? false : !!st.override;
    if (typeof st.on === "boolean") DOSE.on = st.on;
  }
}
function doseApplyGain(){
  try {
    if (typeof masterGain === "undefined" || !masterGain) return;
    var vol = parseInt($("vol").value, 10); if (!isFinite(vol)) vol = 85;
    masterGain.gain.value = (vol / 100) * Math.pow(10, (DOSE.trimDb || 0) / 20);
  } catch (e) {}
}
function doseSyncUI(){
  var st = $("doseState");
  if (st) st.textContent = !DOSE.on ? "ĐANG TẮT" : DOSE.override ? "GHI ĐÈ THỦ CÔNG" : (DOSE.trimDb < 0 ? "ĐANG GIẢM NHẸ " + DOSE.trimDb.toFixed(1) + " dB" : "ĐANG BẬT (mặc định)");
  var tg = $("doseToggle");
  if (tg){ tg.textContent = DOSE.on ? "Tắt đồng hồ liều" : "Bật đồng hồ liều"; tg.classList.toggle("on", DOSE.on); }
  var fig = $("doseFigure");
  if (fig) fig.textContent = DOSE.pct.toFixed(1) + " % của mốc tuần (tương đương " + (DOSE.pct / 100 * 40).toFixed(1) + " giờ ở 80 dB)";
  var bar = $("doseBar");
  if (bar) bar.style.width = Math.max(0, Math.min(100, DOSE.pct)) + "%";
  var lv = $("doseLevel");
  if (lv) lv.textContent = doseCurrentLevel() + " dB (phon ước lượng từ thanh âm lượng — không phải SPL đo thật)";
  var tr = $("doseTrim");
  if (tr) tr.textContent = !DOSE.on ? "đồng hồ đang tắt — không giảm nhẹ" : DOSE.override ? "đang GHI ĐÈ THỦ CÔNG — giảm nhẹ đã huỷ ngay khi bạn chỉnh âm lượng, mức của bạn được giữ nguyên" : (DOSE.trimDb < 0 ? "đang giảm nhẹ " + DOSE.trimDb.toFixed(2) + " dB qua master gain — phát vẫn tiếp tục, không bao giờ dừng phát" : "chưa giảm — liều dưới 80% mốc tuần");
  var wk = $("doseWeek");
  if (wk) wk.textContent = "Tuần ISO " + DOSE.key + " · lưu localStorage ở máy này · tự về 0 khi sang tuần mới";
}
function doseTick(){
  var nowKey = doseWeekKey(new Date());
  if (nowKey !== DOSE.key){
    var r = doseResolveWeek(DOSE.key, DOSE.pct, nowKey);
    DOSE.key = r.key; DOSE.pct = r.pct; if (r.reset) DOSE.override = false;
  }
  var playing = false;
  try { playing = (typeof isPlaying === "function") && !!isPlaying() && (typeof AC === "undefined" || !AC || AC.state === "running"); } catch (e) { playing = false; }
  if (DOSE.on && playing) DOSE.pct = doseAdd(DOSE.pct, doseCurrentLevel(), 1 / 3600);
  var newTrim = DOSE.on ? doseEaseState(DOSE.pct, DOSE.override).trimDb : 0;
  if (newTrim !== DOSE.trimDb){ DOSE.trimDb = newTrim; doseApplyGain(); }
  doseSyncUI();
  var mark = Math.floor(DOSE.pct * 20);
  if (mark !== DOSE.saveMark){ DOSE.saveMark = mark; doseSave(); }
}
function doseSimRender(){
  var info = $("doseSimInfo");
  if (!info) return;
  if (!DOSE.sim){ info.textContent = "chưa chạy — xem trước chỉ mô phỏng bằng số, không phát tiếng và không tính là nghe thật"; return; }
  var s = DOSE.sim;
  info.textContent = "MÔ PHỎNG (không phải nghe thật): bắt đầu từ liều thật " + s.fromPct.toFixed(1) + "% · cộng " + s.hours + " giờ ở " + s.level + " dB -> liều mô phỏng " + s.pct.toFixed(1) + "% của mốc tuần · giảm nhẹ mô phỏng: " + (s.override ? "0 dB — ĐÃ GHI ĐÈ THỦ CÔNG, mức mô phỏng giữ nguyên dù liều trên 80%" : (s.trimDb.toFixed(2) + " dB" + (s.trimDb < 0 ? " (giảm nhẹ đã kích hoạt vì liều tới gần mốc)" : " (chưa tới 80% mốc nên chưa giảm)")));
}
function doseSimRun(){
  var level = parseFloat($("doseSimLevel").value), hours = parseFloat($("doseSimHours").value);
  if (!isFinite(level)) level = 83;
  if (!isFinite(hours) || hours < 0) hours = 0;
  var pct = doseAdd(DOSE.pct, level, hours);
  DOSE.sim = { fromPct: DOSE.pct, level: level, hours: hours, pct: pct, override: false, trimDb: doseTrimDb(pct) };
  doseSimRender();
}
function doseSimManual(){
  if (!DOSE.sim) doseSimRun();
  if (DOSE.sim){ DOSE.sim.override = true; DOSE.sim.trimDb = 0; }
  doseSimRender();
}
try {
  doseLoad();
  var _dc = doseSelfCheck();
  if ($("doseCheck")) $("doseCheck").textContent = _dc.ok ? "ĐẠT — " + _dc.detail : "CHƯA ĐẠT — " + _dc.detail;
} catch (e) { if ($("doseCheck")) $("doseCheck").textContent = "lỗi tự kiểm: " + e.message; }
if ($("doseToggle")) $("doseToggle").addEventListener("click", function(){ DOSE.on = !DOSE.on; if (!DOSE.on){ DOSE.trimDb = 0; doseApplyGain(); } doseSave(); doseSyncUI(); });
if ($("doseReenable")) $("doseReenable").addEventListener("click", function(){ DOSE.override = false; DOSE.trimDb = DOSE.on ? doseEaseState(DOSE.pct, false).trimDb : 0; doseApplyGain(); doseSave(); doseSyncUI(); });
if ($("doseResetWeek")) $("doseResetWeek").addEventListener("click", function(){ DOSE.pct = 0; DOSE.key = doseWeekKey(new Date()); DOSE.override = false; DOSE.trimDb = 0; doseApplyGain(); doseSave(); doseSyncUI(); });
if ($("doseSimRun")) $("doseSimRun").addEventListener("click", doseSimRun);
if ($("doseSimManual")) $("doseSimManual").addEventListener("click", doseSimManual);
if ($("doseSimReset")) $("doseSimReset").addEventListener("click", function(){ DOSE.sim = null; doseSimRender(); });
if ($("doseSimLevel")) $("doseSimLevel").addEventListener("input", function(){ if ($("doseSimLevelVal")) $("doseSimLevelVal").textContent = this.value; });
if ($("doseSimHours")) $("doseSimHours").addEventListener("input", function(){ if ($("doseSimHoursVal")) $("doseSimHoursVal").textContent = this.value; });
if ($("vol")) $("vol").addEventListener("input", function(e){
  if (!e.isTrusted) return;
  DOSE.override = true; DOSE.trimDb = 0; doseSave(); doseSyncUI();
});
doseSyncUI();
setInterval(function(){ try { doseTick(); } catch (e) {} }, 1000);
