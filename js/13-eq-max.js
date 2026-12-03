/* Web AutoEQ split module: 13-eq-max.js (nguon: khoi script L25316, L25390, L25423 cua ban 1 file) */

/* ---------- EQ chuan xac toi da - 1 lan bam (yeu cau nguoi dung 02/11/2026;
   cap nhat preset 07/11/2026 theo lab 6 o chuan; nang cap 26/11/2026: polish
   seeded cung so band) ----------
   Preset cau hinh + chay: dat moi o dieu khien solve-side ve cau hinh thuan
   nhat da kiem chung (target goc - tat tu dong Khối 6, lam muot psychoacoustic
   mac dinh, tat moi hau ky; BAT gioi han dai tan sua 20-10000 Hz va BAT trong
   so ERB cua tuy chon solver Khối 3) bang dung su kien change cua tung o
   (trang thai duoc luu nhu khi nguoi dung tu chinh), roi bam nut Buoc 3 goc.
   Sau khi giai xong, chay them 1 luot polish seeded tu dung band ket qua
   (cung so band, cung target — khong doi lua chon cua nguoi dung) va giu ban
   co RMS-after thap nhat. Lab 2026-11-07 tren ham that, tham chieu co dinh
   (target goc, duong psycho): RMS sau trung binh 6 o 0,12515 -> 0,10734 dB,
   6/6 o khong te hon (rieng range: 0,11159; rieng erbWeight: 0,12179).
   Khong them tang xu ly nao: solver, Worker va safety giu nguyen tuyet doi. */
(function(){
  var btn = document.getElementById("btnAeMaxAcc");
  if (!btn) return;
  function setVal(id, v){
    var el = document.getElementById(id);
    if (!el) return;
    if (String(el.value) !== String(v)){ el.value = String(v); el.dispatchEvent(new Event("change", { bubbles:true })); }
  }
  function setChk(id, v){
    var el = document.getElementById(id);
    if (!el) return;
    if (!!el.checked !== !!v){ el.checked = !!v; el.dispatchEvent(new Event("change", { bubbles:true })); }
  }
  btn.addEventListener("click", function(){
    /* ERB smoothing (Nang cap 1) ghi de muc lam muot cua solver: tat truoc,
       va neu no dang bat thi nap lai duong do ngay sau khi dat muc lam muot
       de AE.sm ve dung ban psychoacoustic (tat ERB khong tu nap lai). */
    var erbWasOn = false;
    var erbT = document.getElementById("upErbToggle");
    if (erbT && erbT.checked){ erbWasOn = true; erbT.checked = false; erbT.dispatchEvent(new Event("change", { bubbles:true })); }
    /* Tuy chon solver Khối 3: BAT trong so ERB (lab 2026-11-07: cung gioi han
       dai 20-10000 Hz cho RMS trung binh 6 o 0,12515 -> 0,10734 dB, 6/6 o khong
       te hon; rieng erbWeight: 0,12179, rieng range: 0,11159). Cap gain/Q giu
       mac dinh 12/10 (khong siet them). Ap dung qua nut Ap dung cua panel do
       neu trang thai chua dung — ke ca khi o tick da bat san nhung nguoi dung
       chua bam Ap dung (UP.solverOpts con cu). */
    var ew = document.getElementById("upErbWeightToggle"), gc = document.getElementById("upGainCap"), qc = document.getElementById("upQCap"), ap = document.getElementById("upSolverOptsApply");
    if (ew && gc && qc && ap){
      var needApply3 = !ew.checked || parseFloat(gc.value) !== 12 || parseFloat(qc.value) !== 10 ||
        !(typeof UP !== "undefined" && UP.solverOpts && UP.solverOpts.erbWeight === true && UP.solverOpts.gainCap === 12 && UP.solverOpts.qCap === 10);
      ew.checked = true; gc.value = "12"; qc.value = "10";
      if (needApply3) ap.click();
    }
    setVal("aeSmoothSel", "psycho");
    if (erbWasOn && typeof AE !== "undefined" && AE && AE.points && typeof aeSetMeasurement === "function"){
      try { aeSetMeasurement(AE.points, AE.name, AE.rig, AE.source); } catch (e) {}
    }
    /* So band: GIU NGUYEN lua chon cua nguoi dung (sua theo yeu cau 02/11/2026) - khong cham o aeBands. */
    setChk("aePreserveChar", false);
    /* Gioi han dai tan sua: BAT 20-10000 Hz (dung dai do RMS cua app) de solver
       tap trung toan bo band vao dai dang do — lab 2026-11-07 (xem ghi chu Khối 3
       o tren). Dat ro lo/hi ve mac dinh 20/10000 vi nguoi dung co the da doi
       chung truoc do. */
    setChk("aeRangeOn", true);
    setVal("aeRangeLo", "20");
    setVal("aeRangeHi", "10000");
    setVal("aeGainCapSel", "0");
    setChk("aeCutOnly", false);
    setVal("aeDeadbandSel", "0");
    setVal("aeRoundSel", "0");
    setChk("aeH13Auto", false);
    var info = document.getElementById("aeMaxAccInfo");
    var solve = document.getElementById("btnAutoEq");
    if (solve && !solve.disabled){
      /* Tôn trọng lựa chọn của người dùng: tắt best-of (tránh đổi số band áp dụng),
         vũ trang polish seeded cùng số band/target cho lần giải này. */
      if (typeof AUTO !== "undefined") AUTO.bestOfPending = false;
      var _tgtEl = document.getElementById("aeTarget"), _nbEl = document.getElementById("aeBands");
      if (typeof window.__aeMaxArmPolish === "function" && _tgtEl && _nbEl)
        window.__aeMaxArmPolish(_tgtEl.value, parseInt(_nbEl.value, 10));
      solve.click();
    } else if (info){
      info.textContent = "Đã đặt sẵn cấu hình chuẩn xác tối đa (target gốc · không hậu kỳ · giữ nguyên số band/target đang chọn, polish thêm để giữ RMS tốt nhất). Hãy chọn nguồn đo ở Bước 1 trước, rồi bấm nút này lần nữa để chạy.";
    }
  });
})();

/* --- EQ-max: polish seeded cung so band (2026-11-26) + ung vien band-locked #466 (2026-12-03) ---
   Sau khi giai chinh xong, chay them 1 luot polish seeded tu dung band ket qua
   (aeSolveSeeded qua Worker) va giu ban co RMS-after thap nhat. Cung so band,
   cung target, cung setup — khong doi lua chon cua nguoi dung. Chi kich hoat
   khi nut EQ-max vua bam (vu trang qua __aeMaxArmPolish kem targetId + so
   band mong doi); moi loi goi khac di thang qua ham goc. Loi polish khong bao
   gio lam hong duong chay goc: bat ky exception nao deu tra ket qua giai chinh.
   Them 2026-12-03: sau polish, chay ung vien band-locked (seed khoa fc theo dai con
   1/3-octave -> seeded solve -> polish tu ket qua) voi cung quy tac keep-best —
   RMS khong bao gio te hon duong cu, chi ton them thoi gian tren nut EQ-max.
   Lab 2026-12-03 (EQ-max config, 10 band): HD600xharmanOE 0,147417 -> 0,089581 dB,
   IE300xharmanIE 0,215095 -> 0,104055 dB; determinism IDENTICAL; chi ap dung 3<=nB<=10. */
(function(){
  try {
    if (typeof aeComputeAsync !== "function") return;
    var _origAeComputeAsync = aeComputeAsync;
    var _armed = null;
    window.__aeMaxArmPolish = function(targetId, nB){ _armed = { targetId: targetId, nB: nB }; };
    /* Seed band-locked (#466, viet lai thuan JS tu co che BiasNet/Deep Optimization):
       chia dai 200-8000 Hz thanh nB-2 dai con log-deu, moi band peaking dat o tam hinh hoc
       cua dai con (khoa fc), gain = errDb tai diem luoi gan nhat (kep +-gainMax), Q=1.1;
       kem 2 band neo lowshelf@105 / highshelf@10000 gain 0. Xac dinh, khong RNG. */
    function _aeMaxLockedSeed(freqs, errDb, nB){
      var nP = nB - 2, bands = [], i, j;
      for (i = 0; i < nP; ++i){
        var lo = 200 * Math.pow(8000/200, i / nP), hi = 200 * Math.pow(8000/200, (i+1) / nP);
        var fc = Math.sqrt(lo * hi);
        var bi = 0, bd = 1e9;
        for (j = 0; j < freqs.length; ++j){ var d = Math.abs(Math.log2(freqs[j] / fc)); if (d < bd){ bd = d; bi = j; } }
        var g = errDb[bi];
        g = Math.max(-AE_LIMITS.gainMax, Math.min(AE_LIMITS.gainMax, g));
        bands.push({ type:"peaking", freq:freqs[bi], gain:g, q:1.1 });
      }
      var seed = [ { type:"lowshelf", freq:105, gain:0, q:0.707 } ];
      for (var b = 0; b < bands.length; ++b) seed.push(bands[b]);
      seed.push({ type:"highshelf", freq:10000, gain:0, q:0.707 });
      return seed;
    }
    aeComputeAsync = function(prep, targetId, adj, nB, preserve, bestOf, fs, cb){
      if (typeof fs === "function"){ cb = fs; fs = undefined; }
      if (!_armed || _armed.targetId !== targetId || _armed.nB !== nB || bestOf){
        return _origAeComputeAsync(prep, targetId, adj, nB, preserve, bestOf, fs, cb);
      }
      _armed = null;
      _origAeComputeAsync(prep, targetId, adj, nB, preserve, bestOf, fs, function(out){
        try {
          var fsv = (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : AE_FS;
          var S = aeComputeSetup(prep, targetId, adj, preserve);
          aeSolveInWorker(AE.freqs, S.err, S.W, nB, fsv, function(res2){
            var out2 = null;
            try { out2 = aeComputeFinish(prep, S, res2, fsv); } catch(e2){}
            var best = out;
            if (out2 && out2.errAfter < out.errAfter){
              out2.res.ms = (out.res.ms||0) + (out2.res.ms||0);
              best = out2;
            }
            /* Ung vien them #466 (band-locked seed, 2026-12-03): seed khoa fc trong dai con
               1/3-octave -> giai seeded -> polish tu ket qua; giu ban RMS-after thap nhat
               (khong bao gio te hon duong hien tai). Chi chay khi 3<=nB<=10 (da kiem chung
               o lab); moi loi deu roi ve ket qua hien tai. */
            try {
              if (!(nB >= 3 && nB <= 10)) throw new Error("locked-candidate skipped");
              var seedL = _aeMaxLockedSeed(AE.freqs, S.err, nB);
              aeSolveInWorker(AE.freqs, S.err, S.W, nB, fsv, function(resL){
                var outL = null;
                try { outL = aeComputeFinish(prep, S, resL, fsv); } catch(eL){}
                if (!outL){ cb(best); return; }
                var bestL = best;
                if (outL.errAfter < best.errAfter){
                  outL.res.ms = (best.res.ms||0) + (outL.res.ms||0);
                  bestL = outL;
                }
                aeSolveInWorker(AE.freqs, S.err, S.W, nB, fsv, function(resL2){
                  var outL2 = null;
                  try { outL2 = aeComputeFinish(prep, S, resL2, fsv); } catch(eL2){}
                  if (outL2 && outL2.errAfter < bestL.errAfter){
                    outL2.res.ms = (bestL.res.ms||0) + (outL2.res.ms||0);
                    cb(outL2);
                  } else cb(bestL);
                }, outL.res.bands);
              }, seedL);
            } catch(eL0){ cb(best); }
          }, out.res.bands);
        } catch(e){ cb(out); }
      });
    };
  } catch(e){}
})();

/* --- Shim tuong thich 2026-11-04: cac ten duoc yeu cau nhung truoc day khong co dung ten trong file. Day la wrapper moi, khong sua cac ham goc. Giu nguyen: appliedPreDb, hwPreamp, qaRunSuite, wasmBenchmark, DB_RAW, hwSelfCheck. --- */
function computePreamp(bandList) {
  if (bandList && typeof hwPreamp === "function") return hwPreamp(bandList);
  if (typeof appliedPreDb === "function") return appliedPreDb();
  return 0;
}
function runValidationSuite() {
  if (typeof qaRunSuite === "function") return qaRunSuite();
  return [];
}
function runSelfBenchmark() {
  if (typeof wasmBenchmark === "function") return wasmBenchmark();
  return { enabled: false, reason: "wasmBenchmark khong co san" };
}
var INLINE_HEADPHONE_DB = (typeof DB_RAW !== "undefined" ? DB_RAW : []);
function hw15() {
  if (typeof hwSelfCheck === "function") return hwSelfCheck();
  return { pass: 0, total: 0 };
}
function preOk(bandList) {
  try {
    var v = (bandList && typeof hwPreamp === "function") ? hwPreamp(bandList) : appliedPreDb();
    return typeof v === "number" && isFinite(v) && v <= 0;
  } catch (e) { return false; }
}
function stOk() {
  try {
    var r = hwSelfCheck();
    return !!(r && r.pass === r.total);
  } catch (e) { return false; }
}

/* ---------- AEOPT v1 — Trinh toi uu Web AutoEQ (2026-11-05) ----------
   Muc dich: het lag/do khi chay AutoEQ ma KHONG doi ket qua solver.
   - Gop solve: neu mot solve dang chay ma nut AutoEQ bi bam lai (vi du
     handler cu tu bam lai khi sig doi giua chung), request trung signature
     se doi chung ket qua, request khac signature xep hang FIFO,
     va chay lan luot sau khi solve hien tai xong — khong con chuoi solve
     noi nhau vo han, khong solve song song tren cung Worker.
   - Panel bat/tat: nut noi o goc duoi-phai, khong dung id DOM moi nen
     khong doi so luong id; tat di thi moi wrapper tro ve hanh vi goc.
   - scheduleAeTarget (o tren) + bo drawGraph trung lap + cache spec la
     cac phan con lai cua v1. Tat ca deu co try/catch: loi toi uu khong
     bao gio lam hong duong chay goc. --- */
(function(){
  try {
    var OPT = { enabled: true, coalesced: 0, targetSkipped: 0 };
    try { var _sv = window.localStorage.getItem("webAutoEq.opt.v1"); if (_sv === "0") OPT.enabled = false; } catch (e) {}
    window.AEOPT = OPT;
    var _btnT = null, _stat = null;
    function render(){
      try {
        if (_btnT) _btnT.textContent = OPT.enabled ? "Tối ưu: BẬT" : "Tối ưu: TẮT";
        if (_stat) _stat.textContent = "gộp solve: " + OPT.coalesced + " · gộp vẽ target: " + OPT.targetSkipped;
        window.localStorage.setItem("webAutoEq.opt.v1", OPT.enabled ? "1" : "0");
      } catch (e) {}
    }
    try {
      var panel = document.createElement("div");
      panel.className = "aeopt-panel";
      panel.setAttribute("style", "position:fixed;right:12px;bottom:12px;z-index:9999;background:#10151c;border:1px solid #2e3745;border-radius:8px;padding:6px 10px;font:12px system-ui;color:#dbe2ea;opacity:0.92");
      _btnT = document.createElement("button");
      _btnT.className = "aeopt-toggle";
      _btnT.setAttribute("style", "background:#1d2733;color:#fff;border:1px solid #3a4757;border-radius:6px;padding:3px 8px;cursor:pointer");
      _stat = document.createElement("span");
      _stat.className = "aeopt-stat";
      _stat.setAttribute("style", "margin-left:8px;color:#8b95a3");
      _btnT.addEventListener("click", function(){ OPT.enabled = !OPT.enabled; render(); });
      panel.appendChild(_btnT); panel.appendChild(_stat);
      document.body.appendChild(panel); render();
    } catch (e) {}
    if (typeof aeComputeAsync !== "function") return;
    var orig = aeComputeAsync;
    var busy = false, currentKey = null, currentCbs = [], queue = [];
    function keyOf(prep, targetId, adj, nB, preserve, bestOf, fs){
      try {
        var a = adj || {};
        return [ (typeof AE !== "undefined" && AE && AE.name) || "", targetId, a.tilt, a.bass, a.ear, nB, !!preserve, !!bestOf, (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : 48000, (prep && prep.ptsN) || "" ].join("|");
      } catch (e) { return String(targetId) + "|" + nB; }
    }
    function startRun(key, args, cbs){
      busy = true; currentKey = key; currentCbs = cbs;
      try {
        orig(args[0], args[1], args[2], args[3], args[4], args[5], args[6], function(out){
          var done = currentCbs; currentCbs = [];
          for (var i = 0; i < done.length; i++){ try { done[i].cb(out); } catch (e) {} }
          if (queue.length){
            var p = queue.shift();
            startRun(p.key, p.args, p.cbs);
          } else if (currentCbs.length){
            var rc = currentCbs; currentCbs = [];
            startRun(currentKey, rc[0].args, rc);
          } else { busy = false; currentKey = null; }
        });
      } catch (e) { busy = false; currentKey = null; currentCbs = []; queue = []; throw e; }
    }
    aeComputeAsync = function(prep, targetId, adj, nB, preserve, bestOf, fs, cb){
      if (typeof fs === "function"){ cb = fs; fs = undefined; }
      if (!OPT.enabled) return orig(prep, targetId, adj, nB, preserve, bestOf, fs, cb);
      var key = keyOf(prep, targetId, adj, nB, preserve, bestOf, fs);
      var args = [prep, targetId, adj, nB, preserve, bestOf, fs];
      if (!busy){ startRun(key, args, [{ cb: cb, args: args }]); return; }
      if (key === currentKey){ currentCbs.push({ cb: cb, args: args }); OPT.coalesced++; render(); return; }
      for (var qi = 0; qi < queue.length; qi++){ if (queue[qi].key === key){ queue[qi].cbs.push({ cb: cb, args: args }); OPT.coalesced++; render(); return; } }
      queue.push({ key: key, args: args, cbs: [{ cb: cb, args: args }] }); render();
    };
  } catch (e) {}
})();
