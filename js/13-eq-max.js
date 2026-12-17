/* Radar EQ-max pattern31 sau LM 18/12/2026 Asia/Saigon: 31 band pattern min cap480 trial (fc 1/96->1/192 oct, Q x1,05->x1,025, B-lite GN) roi LM lai, keep-best viol=0, tat khi Roon/rangeHi khac 10000; lab 12 tai mean dRMS -0.007493 dB thang 12/12. */
/* Radar EQ-max LM restart 20b 18/12/2026 Asia/Saigon: 20 band chay them 2 luot LM tu bestLm (tong toi da 3), keep-best viol=0 thang nghiem ngat, tat khi Roon; lab 12 tai mean dRMS -0.005054 dB thang 12/12. */
/* Radar EQ-max LM-Ufc 05:12 18/12/2026 Asia/Saigon v1065: LM joint (log2fc,gain,log2Q) polish sau stage1+D+C, tat khi Roon, keep-best viol=0; lab 14 o mean dRMS -0.027265 dB thang 14/14. */
/* Radar EQ-max stage1 A+B 03:44 18/12/2026 Asia/Saigon: raw VarPro keep-best + gain refit BVLS/GN, tat khi Roon; lab 10b HD600 ΔRMS -0.005061 dB, IE300 -0.000854 dB. */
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
   IE300xharmanIE 0,215095 -> 0,104055 dB; determinism IDENTICAL; chi ap dung 3<=nB<=31
   (mo tu 10 len 31 o v215 07/12/2026, Phase 4: locked seed + VarPro deu tong quat
   theo nB — seed chia nB-3 dai con, VarPro xuong toa do moi band; quy tac keep-best
   giu nguyen nen khong bao gio te hon duong cu). */
(function(){
  try {
    if (typeof aeComputeAsync !== "function") return;
    var _origAeComputeAsync = aeComputeAsync;
    var _armed = null;
    window.__aeMaxArmPolish = function(targetId, nB){ _armed = { targetId: targetId, nB: nB }; };
    /* Tien trinh % solve ngay duoi nut EQ-max (yeu cau nguoi dung 05/12/2026):
       cap nhat theo tung giai doan cua luong armed (ban chinh -> polish ->
       ung vien band-locked -> polish -> Variable Projection). Chi la UI,
       khong doi ket qua solver. */
    function _aeMaxProgEl(){ return document.getElementById("aeMaxProgress"); }
    function _aeMaxProg(pct, label){
      try {
        var w = _aeMaxProgEl(); if (!w) return;
        w.style.display = "block";
        var bar = document.getElementById("aeMaxProgBar");
        if (bar) bar.style.width = pct + "%";
        var pc = document.getElementById("aeMaxProgPct");
        if (pc) pc.textContent = pct + "%";
        var lb = document.getElementById("aeMaxProgLabel");
        if (lb && label) lb.textContent = label;
        w.setAttribute("aria-valuenow", String(pct));
      } catch (e) {}
    }
    function _aeMaxProgDone(){
      try {
        _aeMaxProg(100, "Hoàn tất — đã áp kết quả tốt nhất");
        setTimeout(function(){ var w = _aeMaxProgEl(); if (w) w.style.display = "none"; }, 1200);
      } catch (e) {}
    }
    /* Seed band-locked (#466, viet lai thuan JS tu co che BiasNet/Deep Optimization):
       band peaking dau tien neo tai 31 Hz (yeu cau nguoi dung 05/12/2026: band 31 luon co
       trong ket qua EQ-max; freq dung 31 de neo NM giu nguyen), chia dai 200-8000 Hz thanh
       nB-3 dai con log-deu, moi band peaking dat o tam hinh hoc cua dai con (khoa fc),
       gain = errDb tai diem luoi gan nhat (kep +-gainMax), Q=1.1;
       kem 2 band neo lowshelf@105 / highshelf@10000 gain 0. Xac dinh, khong RNG. */
    function _aeMaxLockedSeed(freqs, errDb, nB){
      var nP = nB - 3, bands = [], i, j;
      var bi31 = 0, bd31 = 1e9, j31;
      for (j31 = 0; j31 < freqs.length; ++j31){ var d31 = Math.abs(Math.log2(freqs[j31] / 31)); if (d31 < bd31){ bd31 = d31; bi31 = j31; } }
      var _cap31 = AE_ROON_ON ? 24 : AE_LIMITS.gainMax; var g31 = Math.max(-_cap31, Math.min(_cap31, errDb[bi31]));
      bands.push({ type:"peaking", freq:31, gain:g31, q:1.1 });
      for (i = 0; i < nP; ++i){
        var lo = 200 * Math.pow(8000/200, i / nP), hi = 200 * Math.pow(8000/200, (i+1) / nP);
        var fc = Math.sqrt(lo * hi);
        var bi = 0, bd = 1e9;
        for (j = 0; j < freqs.length; ++j){ var d = Math.abs(Math.log2(freqs[j] / fc)); if (d < bd){ bd = d; bi = j; } }
        var g = errDb[bi];
        var _capG = AE_ROON_ON ? 24 : AE_LIMITS.gainMax; g = Math.max(-_capG, Math.min(_capG, g));
        bands.push({ type:"peaking", freq:freqs[bi], gain:g, q:1.1 });
      }
      var seed = [ { type:"lowshelf", freq:105, gain:0, q:0.707 } ];
      for (var b = 0; b < bands.length; ++b) seed.push(bands[b]);
      seed.push({ type:"highshelf", freq:10000, gain:0, q:0.707 });
      return seed;
    }
    /* Ung vien Variable Projection (#503, 2026-12-05): loai bien gain bang LS tuyen tinh
       (basis = dap ung unit-gain cua tung band), toi uu chi (fc, Q) bang xuong toa do;
       sau do polish seeded tu ket qua va giu ban RMS-after thap nhat. Xac dinh, khong RNG.
       Lab 2026-12-05 (EQ-max config, 10 band, 10 fixture): thang 10/10, delta -0.0019..-0.0348 dB;
       HD600xharmanOE 0,089581 -> 0,079864 dB, IE300xharmanIE 0,104055 -> 0,092901 dB. */
    function _aeMaxClampBand(b){
      var cap = AE_ROON_ON ? 24 : (b.freq > AE_LIMITS.trebleHz ? AE_LIMITS.trebleGainMax : AE_LIMITS.gainMax);
      if (b.gain > cap) b.gain = cap; else if (b.gain < -cap) b.gain = -cap;
      var _qCap = AE_ROON_ON ? 10 : AE_LIMITS.qMax; if (b.q < AE_LIMITS.qMin) b.q = AE_LIMITS.qMin; else if (b.q > _qCap) b.q = _qCap;
    }
    function _aeMaxGainOnlyLS(freqs, errDb, W, bandShapes, fs){
      var n = bandShapes.length, K = freqs.length, i, j, k;
      var A = [];
      for (k = 0; k < n; ++k){
        var u = { type: bandShapes[k].type, freq: bandShapes[k].freq, gain: 1, q: bandShapes[k].q };
        A.push(aeBandCurve(u, freqs, fs));
      }
      var AtA = [], Atb = [];
      for (i = 0; i < n; ++i){
        AtA.push(new Array(n).fill(0)); Atb.push(0);
        for (j = 0; j < n; ++j){
          var s = 0;
          for (k = 0; k < K; ++k){ var w = W ? W[k] : 1; s += w * A[i][k] * A[j][k]; }
          AtA[i][j] = s;
        }
        var sb = 0;
        for (k = 0; k < K; ++k){ var w2 = W ? W[k] : 1; sb += w2 * A[i][k] * errDb[k]; }
        Atb[i] = sb;
      }
      for (i = 0; i < n; ++i) AtA[i][i] += 1e-6;
      var M = AtA.map(function(r, ii){ return r.concat([Atb[ii]]); });
      for (i = 0; i < n; ++i){
        var piv = i, pv = Math.abs(M[i][i]);
        for (j = i + 1; j < n; ++j){ if (Math.abs(M[j][i]) > pv){ pv = Math.abs(M[j][i]); piv = j; } }
        if (piv !== i){ var tmp = M[i]; M[i] = M[piv]; M[piv] = tmp; }
        if (Math.abs(M[i][i]) < 1e-12) continue;
        for (j = i + 1; j < n; ++j){
          var fct = M[j][i] / M[i][i];
          for (var c = i; c <= n; ++c) M[j][c] -= fct * M[i][c];
        }
      }
      var x = new Array(n).fill(0);
      for (i = n - 1; i >= 0; --i){
        var s2 = M[i][n];
        for (j = i + 1; j < n; ++j) s2 -= M[i][j] * x[j];
        x[i] = Math.abs(M[i][i]) < 1e-12 ? 0 : s2 / M[i][i];
      }
      return x;
    }
    function _aeMaxVarPro(freqs, errDb, W, startBands, fs, rounds){
      var shapes = startBands.map(function(b){ return { type:b.type, freq:b.freq, q:b.q }; });
      function solveGains(sh){
        var gains = _aeMaxGainOnlyLS(freqs, errDb, W, sh, fs);
        return sh.map(function(s2, i){ var b = { type:s2.type, freq:s2.freq, gain:gains[i], q:s2.q }; _aeMaxClampBand(b); return b; });
      }
      function wRms(bands){
        var tot = aeTotalCurve(bands, freqs, fs);
        var ss = 0, sw = 0, i;
        for (i = 0; i < freqs.length; ++i){ var w = W ? W[i] : 1; var e = errDb[i] - tot[i]; ss += w * e * e; sw += w; }
        return Math.sqrt(ss / sw);
      }
      var bands = solveGains(shapes);
      var cur = wRms(bands);
      var fcSteps = [Math.pow(2, 1/48), Math.pow(2, -1/48), Math.pow(2, 1/24), Math.pow(2, -1/24)];
      var qSteps = [1.1, 1/1.1, 1.21, 1/1.21];
      for (var r = 0; r < (rounds || 6); ++r){
        var improved = false;
        for (var bi = 0; bi < shapes.length; ++bi){
          for (var fi = 0; shapes[bi].freq !== 31 && fi < fcSteps.length; ++fi){ /* Band 31 Hz: giu nguyen fc, chi toi uu Q */
            var sh2 = shapes.map(function(s2){ return { type:s2.type, freq:s2.freq, q:s2.q }; });
            sh2[bi].freq = shapes[bi].freq * fcSteps[fi];
            if (sh2[bi].freq < 20) sh2[bi].freq = 20; if (sh2[bi].freq > 20000) sh2[bi].freq = 20000;
            var b2 = solveGains(sh2);
            var rr = wRms(b2);
            if (rr < cur - 1e-12){ cur = rr; shapes = sh2; bands = b2; improved = true; }
          }
          for (var qi = 0; qi < qSteps.length; ++qi){
            var sh3 = shapes.map(function(s2){ return { type:s2.type, freq:s2.freq, q:s2.q }; });
            sh3[bi].q = shapes[bi].q * qSteps[qi];
            if (sh3[bi].q < 0.5) sh3[bi].q = 0.5; if (sh3[bi].q > 10) sh3[bi].q = 10;
            var b3 = solveGains(sh3);
            var rr3 = wRms(b3);
            if (rr3 < cur - 1e-12){ cur = rr3; shapes = sh3; bands = b3; improved = true; }
          }
        }
        if (!improved) break;
      }
      return bands;
    }
    /* Giai doan 1 A+B cum VarPro (lab varpro-cluster 2026-12-18, patch-proposal):
       A = raw VarPro qua aeComputeFinish vao keep-best (viol=0); B = gain-only
       refit tren shape bestFinal + vpBands (BVLS active-set quet ridge/trong so
       + Gauss-Newton relinearize 3 vong), moi ung vien qua Finish, keep-best,
       khong polish sau B. Chi chay khi !S.roon (lab chua do Roon). Toan BVLS/GN
       dung ban lab driver.js (bvls/gainRefitCandidates), chi doi ten noi bo
       _aeMaxBvls/_aeMaxSolveLin/_aeMaxGainRefit va FS_HZ lab -> tham so fs,
       S.W lab -> tham so W. Lab 14 o: B mean delta -0,0052 dB, thang 9/14
       (gom ca 2 o 31 band); A cuu HD600 20 band -0,0198 dB; them median ~0,1 s. */
    function _aeMaxCloneBands(bs){
      return bs.map(function(b){ return { type:b.type, freq:b.freq, gain:b.gain, q:b.q }; });
    }
    function _aeMaxSolveLin(Min, bin){
      var n = bin.length, M = Min.map(function(r, i){ return r.concat([bin[i]]); }), i, j, c;
      for (i = 0; i < n; i++){
        var piv = i, pv = Math.abs(M[i][i]);
        for (j = i + 1; j < n; j++) if (Math.abs(M[j][i]) > pv){ pv = Math.abs(M[j][i]); piv = j; }
        if (piv !== i){ var t = M[i]; M[i] = M[piv]; M[piv] = t; }
        if (Math.abs(M[i][i]) < 1e-14) continue;
        for (j = i + 1; j < n; j++){
          var fct = M[j][i] / M[i][i];
          for (c = i; c <= n; c++) M[j][c] -= fct * M[i][c];
        }
      }
      var x = new Array(n).fill(0);
      for (i = n - 1; i >= 0; i--){
        var s = M[i][n];
        for (j = i + 1; j < n; j++) s -= M[i][j] * x[j];
        x[i] = Math.abs(M[i][i]) < 1e-14 ? 0 : s / M[i][i];
      }
      return x;
    }
    /* min ||sqrt(W)(A x - y)||^2 + ridgeRel*meanDiag*||x||^2, lo<=x<=hi.
       A = mang cot. Active-set: co dinh bien vi pham bound nang nhat, giai
       lai; KKT release bien co dinh sai dau. Xac dinh, khong RNG. */
    function _aeMaxBvls(A, y, W, lo, hi, ridgeRel){
      var n = A.length, K = y.length, i, j, k;
      var AtA = [], Atb = new Array(n).fill(0);
      for (i = 0; i < n; i++){
        AtA.push(new Array(n).fill(0));
        for (j = 0; j < n; j++){
          var s = 0;
          for (k = 0; k < K; k++){ var w = W[k]; if (w) s += w * A[i][k] * A[j][k]; }
          AtA[i][j] = s;
        }
        var sb = 0;
        for (k = 0; k < K; k++){ var w2 = W[k]; if (w2) sb += w2 * A[i][k] * y[k]; }
        Atb[i] = sb;
      }
      var meanDiag = 0;
      for (i = 0; i < n; i++) meanDiag += AtA[i][i];
      meanDiag /= Math.max(1, n);
      var lam = (ridgeRel || 0) * meanDiag;
      for (i = 0; i < n; i++) AtA[i][i] += lam;
      var fixed = {}; /* idx -> gia tri bound */
      var x = new Array(n).fill(0);
      for (var iter = 0; iter < 6 * n + 20; iter++){
        var free = [];
        for (i = 0; i < n; i++) if (!(i in fixed)) free.push(i);
        if (free.length){
          var M = free.map(function(fi){
            return free.map(function(fj){ return AtA[fi][fj]; });
          });
          var rhs = free.map(function(fi){
            var r = Atb[fi];
            for (var fj2 in fixed) r -= AtA[fi][fj2] * fixed[fj2];
            return r;
          });
          var xf = _aeMaxSolveLin(M, rhs);
          free.forEach(function(fi, t){ x[fi] = xf[t]; });
        }
        for (var fk in fixed) x[fk] = fixed[fk];
        /* vi pham bound nang nhat trong bien tu do */
        var worst = -1, worstV = 1e-12, worstBound = 0;
        free.forEach(function(fi){
          if (x[fi] > hi[fi] + 1e-12 && x[fi] - hi[fi] > worstV){ worst = fi; worstV = x[fi] - hi[fi]; worstBound = hi[fi]; }
          if (x[fi] < lo[fi] - 1e-12 && lo[fi] - x[fi] > worstV){ worst = fi; worstV = lo[fi] - x[fi]; worstBound = lo[fi]; }
        });
        if (worst >= 0){ fixed[worst] = worstBound; x[worst] = worstBound; continue; }
        /* KKT release */
        var rel = -1, relV = 1e-10;
        for (var gi in fixed){
          var g = -Atb[gi];
          for (j = 0; j < n; j++) g += AtA[gi][j] * x[j];
          var bad = (fixed[gi] === lo[gi]) ? -g : g; /* >0 nghia la release co loi */
          if (bad > relV){ relV = bad; rel = +gi; }
        }
        if (rel >= 0){ delete fixed[rel]; continue; }
        break;
      }
      for (i = 0; i < n; i++) x[i] = Math.max(lo[i], Math.min(hi[i], x[i]));
      return x;
    }
    /* B: danh sach ung vien band gain-refit tren shape co dinh (type/freq giu
       nguyen — band 31 Hz giu fc; Q kep ve [qMin, treble?trebleQMax:qMax],
       gain trong cap +-(treble?trebleGainMax:gainMax)). 23 ung vien/shape:
       15 BVLS (ridge x trong so) + 8 GN. Chon theo errAfter sau Finish o noi goi. */
    function _aeMaxGainRefit(freqs, errDb, W, srcBands, fs){
      var shapes = srcBands.map(function(b){ return { type:b.type, freq:b.freq, q:b.q }; });
      var g0 = srcBands.map(function(b){ return b.gain; });
      var lo = shapes.map(function(s){ return -(AE_ROON_ON ? 24 : (s.freq > AE_LIMITS.trebleHz ? AE_LIMITS.trebleGainMax : AE_LIMITS.gainMax)); });
      var hi = shapes.map(function(s){ return (AE_ROON_ON ? 24 : (s.freq > AE_LIMITS.trebleHz ? AE_LIMITS.trebleGainMax : AE_LIMITS.gainMax)); });
      /* sua kep Q treble: _aeMaxClampBand kep Q<=qMax bat ke treble */
      var shapesQ = shapes.map(function(s){
        return { type:s.type, freq:s.freq, q: Math.min(Math.max(s.q, AE_LIMITS.qMin), AE_ROON_ON ? 10 : (s.freq > AE_LIMITS.trebleHz ? AE_LIMITS.trebleQMax : AE_LIMITS.qMax)) };
      });
      var Wcur = W;
      var W1gate = freqs.map(function(f, i){ return (f >= 20 && f <= 10000 && W[i] > 0) ? 1 : 0; });
      var W1pure = freqs.map(function(f){ return (f <= 10000) ? 1 : 0; });
      var unitBasis = shapesQ.map(function(s){
        return aeBandCurve({ type:s.type, freq:s.freq, gain:1, q:s.q }, freqs, fs);
      });
      var out = [];
      function push(gains){
        out.push(shapesQ.map(function(s, i){ return { type:s.type, freq:s.freq, gain:gains[i], q:s.q }; }));
      }
      var ridges = [0, 1e-5, 1e-4, 1e-3, 1e-2];
      [Wcur, W1gate, W1pure].forEach(function(Wv){
        ridges.forEach(function(r){
          push(_aeMaxBvls(unitBasis, errDb, Wv, lo, hi, r));
        });
      });
      /* Gauss-Newton relinearize: Jacobian dcurve/dgain tai gain hien tai,
         buoc BVLS co bound, chi nhan khi RMS that (f<=10 kHz) giam. */
      function gn(gStart, Wg, ridgeRel, rounds){
        var g = gStart.map(function(v, i){ return Math.max(lo[i], Math.min(hi[i], v)); });
        function trueRms(gg){
          var bands = shapesQ.map(function(s, i){ return { type:s.type, freq:s.freq, gain:gg[i], q:s.q }; });
          var tot = aeTotalCurve(bands, freqs, fs);
          var e = errDb.map(function(v, i){ return v - tot[i]; });
          return { rms: aeRms(e, freqs), tot: tot };
        }
        var cur = trueRms(g);
        for (var rd = 0; rd < rounds; rd++){
          var J = shapesQ.map(function(s, i){
            var bp = { type:s.type, freq:s.freq, gain:g[i] + 0.5, q:s.q };
            var bm = { type:s.type, freq:s.freq, gain:g[i] - 0.5, q:s.q };
            var cp = aeBandCurve(bp, freqs, fs), cm = aeBandCurve(bm, freqs, fs);
            return cp.map(function(v, k){ return v - cm[k]; }); /* /(2*0.5)=/1 */
          });
          var resid = errDb.map(function(v, i){ return v - cur.tot[i]; });
          var dlo = g.map(function(v, i){ return lo[i] - v; });
          var dhi = g.map(function(v, i){ return hi[i] - v; });
          var delta = _aeMaxBvls(J, resid, Wg, dlo, dhi, ridgeRel);
          var step = 1, improved = false;
          for (var h = 0; h < 5; h++){
            var g2 = g.map(function(v, i){ return v + step * delta[i]; });
            var t2 = trueRms(g2);
            if (t2.rms < cur.rms - 1e-12){ g = g2; cur = t2; improved = true; break; }
            step /= 2;
          }
          if (!improved) break;
        }
        push(g);
        return g;
      }
      [Wcur, W1pure].forEach(function(Wg){
        [0, 1e-4, 1e-3].forEach(function(r){
          gn(g0, Wg, r, 3);
        });
        var gBv = _aeMaxBvls(unitBasis, errDb, Wg, lo, hi, 1e-4);
        gn(gBv, Wg, 1e-4, 3);
      });
      return out;
    }
    /* D relocate weakest (lab phase2/relocate-splice-stage1 2026-12-18,
       patch-proposal): dời band peaking |gain| nhỏ nhất của incumbent (không
       band 31 Hz, không shelf) tới đỉnh |residual| 50-10000 Hz (W>0, cách
       peaking khác >= 1/12 octave), gain = residual kẹp cap (treble 8/12),
       Q theo lobe -3 dB kẹp [1,5; 4] đúng công thức lab (lab luôn chạm 4,0 —
       giữ nguyên hành vi đã đo). Sàng lọc raw vs gain-LS refit
       (_aeMaxGainOnlyLS + _aeMaxClampBand), bản RMS thô (20 Hz-10 kHz) thấp
       hơn là seed polish ở nơi gọi; keep-best cả bản sàng lọc (qua
       aeComputeFinish, viol=0) lẫn sau polish. Đúng bản lab driver.js mechD
       (FS_HZ lab -> tham số fs, S.err/S.W lab -> errDb/W); chỉ thêm gác shape
       suy biến (không band yếu/đỉnh residual/band phi hữu hạn -> null, nơi
       gọi giữ incumbent) — fixture lab không chạm các gác này. Lab thứ tự DC:
       D incremental mean -0,004866 dB/12 ô (10 band -0,005759, 4/10 thắng
       >= 0,005), viol=0; cổng nơi gọi !S.roon && nB<=10 (nB>=20 polish
       10-18 s cho mean -0,0004/ô nên tắt hẳn). */
    function _aeMaxRelocateWeakest(freqs, errDb, W, bands, fs){
      if (!freqs || !errDb || !W || !bands || !bands.length) return null;
      var winBands = _aeMaxCloneBands(bands), i;
      for (i = 0; i < winBands.length; i++){
        var b0 = winBands[i];
        if (!b0 || typeof b0.type !== "string" || !isFinite(b0.freq) || !(b0.freq > 0) ||
            !isFinite(b0.gain) || !isFinite(b0.q)) return null;
      }
      function lsRefit(bandsIn){
        var shapes = bandsIn.map(function(b){ return { type:b.type, freq:b.freq, q:b.q }; });
        var gains = _aeMaxGainOnlyLS(freqs, errDb, W, shapes, fs);
        return shapes.map(function(s2, ii){
          var b = { type:s2.type, freq:s2.freq, gain:gains[ii], q:s2.q };
          _aeMaxClampBand(b); return b;
        });
      }
      function errOfBands(bandsIn){
        var tot = aeTotalCurve(_aeMaxCloneBands(bandsIn), freqs, fs);
        return aeRms(errDb.map(function(e, ii){ return e - tot[ii]; }), freqs);
      }
      var totW = aeTotalCurve(_aeMaxCloneBands(winBands), freqs, fs);
      var resid = errDb.map(function(e, ii){ return e - totW[ii]; });
      var weakIdx = -1, weakGain = 1e18;
      winBands.forEach(function(b, ii){
        if (b.type === "peaking" && b.freq !== 31 && Math.abs(b.gain) < weakGain){
          weakGain = Math.abs(b.gain); weakIdx = ii;
        }
      });
      if (weakIdx < 0) return null;
      var others = winBands.filter(function(b, ii){ return ii !== weakIdx && b.type === "peaking"; });
      var bi = -1, bv = -1;
      for (i = 0; i < freqs.length; i++){
        var f = freqs[i];
        if (f < 50 || f > 10000 || !(W[i] > 0) || !isFinite(resid[i])) continue;
        var ok = others.every(function(b){ return Math.abs(Math.log2(f / b.freq)) >= 1 / 12; });
        if (ok && Math.abs(resid[i]) > bv){ bv = Math.abs(resid[i]); bi = i; }
      }
      if (bi < 0) return null;
      var peak = resid[bi], thr = Math.abs(peak) / Math.SQRT2, sgn = peak >= 0 ? 1 : -1;
      var il = bi, ir = bi;
      while (il > 0 && (resid[il - 1] >= 0 ? 1 : -1) === sgn && Math.abs(resid[il - 1]) >= thr) il--;
      while (ir < resid.length - 1 && ir < freqs.length - 1 &&
             (resid[ir + 1] >= 0 ? 1 : -1) === sgn && Math.abs(resid[ir + 1]) >= thr) ir++;
      var widthOct = Math.max(Math.log2(freqs[ir] / freqs[il]), 1 / 24);
      var qMoved = 1 / (2 * Math.sinh(0.34657359 * widthOct));
      qMoved = Math.max(1.5, Math.min(4, qMoved));
      var capMoved = freqs[bi] > AE_LIMITS.trebleHz ? AE_LIMITS.trebleGainMax : AE_LIMITS.gainMax;
      var moved = { type:"peaking", freq:freqs[bi],
        gain: Math.max(-capMoved, Math.min(capMoved, resid[bi])), q:qMoved };
      var rawBands = _aeMaxCloneBands(winBands);
      rawBands[weakIdx] = _aeMaxCloneBands([moved])[0];
      /* Gác shape suy biến: incumbent thật viol=0 nên clamp là identity;
         incumbent gain/Q vượt cap (fuzz) bị kẹp về cap thay vì lọt seed. */
      rawBands.forEach(function(b){ _aeMaxClampBand(b); });
      var refitBands = lsRefit(rawBands);
      var rawErr = errOfBands(rawBands), refitErr = errOfBands(refitBands);
      if (!isFinite(rawErr)) return isFinite(refitErr) ? refitBands : null;
      return (isFinite(refitErr) && refitErr <= rawErr) ? refitBands : rawBands;
    }
    /* C archive splice (lab phase2/relocate-splice-stage1 2026-12-18,
       patch-proposal): archive = bands từng chặng stage1 (main, polish,
       lockedSeeded, lockedPolish, vpBands, A-raw, B-best, varproPolish) +
       D-screened + D-polish, dedupe theo bands nguyên văn (giữ thứ tự
       chặng); splice theo slot peaking sắp fc — mọi cặp parent có thứ tự x
       điểm cắt 1..slotCount-1, không componentwise; shelf + band 31 Hz của
       incumbent; parent thừa slot bỏ peaking gần 31 Hz nhất (ca ATH-M50x);
       dedupe con theo (type,freq,q). Gain-LS refit (_aeMaxGainOnlyLS +
       _aeMaxClampBand) sàng lọc mọi con theo RMS thô 20 Hz-10 kHz, con tốt
       nhất là seed polish ở nơi gọi; keep-best cả bản sàng lọc (qua
       aeComputeFinish, viol=0) lẫn sau polish, không ngưỡng cắt polish theo
       screenDelta (tránh overfit 10 ô). Đúng bản lab driver.js mechC
       (FS_HZ lab -> tham số fs, S.err/S.W lab -> errDb/W, archive lab
       {name,bands} -> mảng bands, incumbent lab {err,bands,stage} -> bands;
       xếp hạng con bằng quét strict < giữ con đầu tiên khi hòa = sort ổn
       định của lab); chỉ thêm gác shape suy biến (archive <2 parent khác
       nhau/không con/band phi hữu hạn -> null, nơi gọi giữ incumbent) —
       fixture lab không chạm các gác này. Lab sau D: C incremental mean
       -0,001379 dB/12 ô (10 band -0,001655, thắng bất kỳ 5/10), tổng DC
       -0,006245/12 ô, viol=0; cổng nơi gọi !S.roon && nB<=10 (nB>10 screen
       0/8 lượt thắng tốn 0,5-4,4 s nên tắt hẳn, không screen). */
    function _aeMaxArchiveSplice(freqs, errDb, W, incumbent, archive, fs){
      if (!freqs || !errDb || !W || !incumbent || !incumbent.length ||
          !archive || !archive.length) return null;
      var incB = _aeMaxCloneBands(incumbent), i;
      for (i = 0; i < incB.length; i++){
        var b0 = incB[i];
        if (!b0 || typeof b0.type !== "string" || !isFinite(b0.freq) || !(b0.freq > 0) ||
            !isFinite(b0.gain) || !isFinite(b0.q)) return null;
      }
      function lsRefit(bandsIn){
        var shapes = bandsIn.map(function(b){ return { type:b.type, freq:b.freq, q:b.q }; });
        var gains = _aeMaxGainOnlyLS(freqs, errDb, W, shapes, fs);
        return shapes.map(function(s2, ii){
          var b = { type:s2.type, freq:s2.freq, gain:gains[ii], q:s2.q };
          _aeMaxClampBand(b); return b;
        });
      }
      function errOfBands(bandsIn){
        var tot = aeTotalCurve(_aeMaxCloneBands(bandsIn), freqs, fs);
        return aeRms(errDb.map(function(e, ii){ return e - tot[ii]; }), freqs);
      }
      var incLo = incB.filter(function(b){ return b.type === "lowshelf"; })[0];
      var incHi = incB.filter(function(b){ return b.type === "highshelf"; })[0];
      var inc31 = incB.filter(function(b){ return b.type === "peaking" && b.freq === 31; })[0];
      var slotCount = incB.length - (incLo ? 1 : 0) - (incHi ? 1 : 0) - (inc31 ? 1 : 0);
      if (slotCount < 2) return null;
      function slots(bandsIn){
        var pk = bandsIn.filter(function(b){ return b.type === "peaking"; })
          .slice().sort(function(a, b){ return a.freq - b.freq; });
        if (pk.length > slotCount){
          var dropI = 0, dropD = 1e18;
          pk.forEach(function(b, ii){
            var d = Math.abs(Math.log2(b.freq / 31));
            if (d < dropD){ dropD = d; dropI = ii; }
          });
          pk.splice(dropI, 1);
        }
        return pk;
      }
      function childFromSlots(sl){
        var bs = [];
        if (incLo) bs.push(_aeMaxCloneBands([incLo])[0]);
        if (inc31) bs.push(_aeMaxCloneBands([inc31])[0]);
        sl.forEach(function(b){ bs.push(_aeMaxCloneBands([b])[0]); });
        if (incHi) bs.push(_aeMaxCloneBands([incHi])[0]);
        return bs;
      }
      var seenParent = {}, parents = [];
      archive.forEach(function(pBands){
        if (!pBands || pBands.length !== incB.length) return;
        for (var ii = 0; ii < pBands.length; ii++){
          var pb = pBands[ii];
          if (!pb || typeof pb.type !== "string" || !isFinite(pb.freq) || !(pb.freq > 0) ||
              !isFinite(pb.gain) || !isFinite(pb.q)) return;
        }
        var k = JSON.stringify(pBands);
        if (seenParent[k]) return;
        seenParent[k] = true;
        parents.push(_aeMaxCloneBands(pBands));
      });
      if (parents.length < 2) return null;
      var children = {}, childList = [];
      parents.forEach(function(pa, pai){
        parents.forEach(function(pb, pbi){
          if (pai === pbi) return;
          var sa = slots(pa), sb = slots(pb);
          if (sa.length !== slotCount || sb.length !== slotCount) return;
          for (var k = 1; k < slotCount; k++){
            var bs = childFromSlots(sa.slice(0, k).concat(sb.slice(k)));
            var kk = bs.map(function(b){
              return b.type + ":" + b.freq.toFixed(2) + ":" + b.q.toFixed(4);
            }).join("|");
            if (children[kk]) continue;
            children[kk] = true;
            childList.push(bs);
          }
        });
      });
      if (!childList.length) return null;
      var bestChild = null, bestScreenErr = Infinity;
      childList.forEach(function(bs){
        var refitBands = lsRefit(bs);
        var screenErr = errOfBands(refitBands);
        if (isFinite(screenErr) && screenErr < bestScreenErr){
          bestScreenErr = screenErr; bestChild = refitBands;
        }
      });
      return bestChild;
    }
    /* LM joint polish LM-Ufc (lab phase3/gradient-lm 2026-12-18, Radar
       #23/#597/#1034/#3391): bien joint (log2fc, gain, log2Q) moi band, fc
       peaking dung 31 Hz khoa; residual KHONG trong so tren diem f<=rangeHi
       (dung tap errAfter khi range 20-10000), Jacobian so trung tam qua
       aeBandCurve (h_fc=0,005 oct, h_gain=0,05 dB, h_log2Q=0,01, band nhieu
       khong kep), Nielsen LM lambda0=1e-3, A=JtJ+lambda*diag(JtJ) san
       1e-10*maxDiag, Cholesky he rut gon, active-set dong bang bien cham
       bound bi gradient day ra ngoai. Bounds clamp-reproject moi trial:
       fc [max(AE_FMIN, rangeLo/2^(1/24)), rangeHi*2^(1/24)] (mep
       aeComputeFinish, tranh zero hoa gain), gain cap AE_LIMITS theo freq
       moi (12; 8 khi >6 kHz), Q [0,5; 10] (6 khi >6 kHz). Nhan buoc chi khi
       errAfter giam that + viol=0; tran 50 vong Jacobian, 30 retry/vong,
       dung relRed<1e-13 / lambda>1e13. Trajectory keep-best o noi goi: moi
       iterate duoc nhan qua onAccept -> aeComputeFinish, giu snapshot
       viol=0 tot nhat, keep-best thang nghiem ngat voi incumbent; khong
       seeded polish sau LM (lab: keo nguoc moi o 10b). Lab tren incumbent
       stage1: mean -0,030093/14 o, thang 14/14; cong noi goi !S.roon
       (chua do Roon/range khac/target khac), W giu trong chu ky cho ban
       LM-W sau (hien khong dung: residual khong trong so thang LM-W).
       Loi bat ky -> noi goi giu incumbent. */
    function _aeMaxLmGainCap(f){ return f > AE_LIMITS.trebleHz ? AE_LIMITS.trebleGainMax : AE_LIMITS.gainMax; }
    function _aeMaxLmQCap(f){ return f > AE_LIMITS.trebleHz ? AE_LIMITS.trebleQMax : AE_LIMITS.qMax; }
    function _aeMaxLmClampBand(b, fcMin, fcMax){
      if (b.freq < fcMin) b.freq = fcMin; else if (b.freq > fcMax) b.freq = fcMax;
      var gc = _aeMaxLmGainCap(b.freq), qc = _aeMaxLmQCap(b.freq);
      if (b.gain > gc) b.gain = gc; else if (b.gain < -gc) b.gain = -gc;
      if (b.q < AE_LIMITS.qMin) b.q = AE_LIMITS.qMin; else if (b.q > qc) b.q = qc;
      return b;
    }
    function _aeMaxLmViol(bs, nB){
      var v = 0;
      if (bs.length !== nB) v++;
      bs.forEach(function(b){
        if (!isFinite(b.gain) || !isFinite(b.q) || !isFinite(b.freq)) v++;
        else {
          if (Math.abs(b.gain) > _aeMaxLmGainCap(b.freq) + 1e-9) v++;
          if (b.q < AE_LIMITS.qMin - 1e-9 || b.q > _aeMaxLmQCap(b.freq) + 1e-9) v++;
          if (!(b.freq >= AE_FMIN && b.freq <= AE_FMAX)) v++;
        }
      });
      return v;
    }
    function _aeMaxLmCholesky(A, rhs){
      var n = rhs.length, L = [], i, j, k;
      for (i = 0; i < n; i++) L.push(new Array(n).fill(0));
      for (i = 0; i < n; i++){
        for (j = 0; j <= i; j++){
          var s = A[i][j];
          for (k = 0; k < j; k++) s -= L[i][k] * L[j][k];
          if (i === j){ if (!(s > 0) || !isFinite(s)) return null; L[i][j] = Math.sqrt(s); }
          else L[i][j] = s / L[j][j];
        }
      }
      var y = new Array(n).fill(0), x = new Array(n).fill(0);
      for (i = 0; i < n; i++){ var s2 = rhs[i]; for (k = 0; k < i; k++) s2 -= L[i][k] * y[k]; y[i] = s2 / L[i][i]; }
      for (i = n - 1; i >= 0; i--){ var s3 = y[i]; for (k = i + 1; k < n; k++) s3 -= L[k][i] * x[k]; x[i] = s3 / L[i][i]; }
      return x;
    }
    function _aeMaxLmPolish(freqs, errDb, W, startBands, fs, rangeLo, rangeHi, onAccept){
      var fcMin = Math.max(AE_FMIN, rangeLo / Math.pow(2, 1 / 24));
      var fcMax = rangeHi * Math.pow(2, 1 / 24);
      var nB = startBands.length;
      var pts = [];
      for (var i = 0; i < freqs.length; i++) if (freqs[i] <= rangeHi) pts.push(i);
      var K = pts.length;
      if (!K || !nB) return null;
      var vars = [];
      startBands.forEach(function(b, bi){
        if (!(b.type === "peaking" && b.freq === 31)) vars.push({ bi: bi, kind: "fc" });
        vars.push({ bi: bi, kind: "gain" });
        vars.push({ bi: bi, kind: "q" });
      });
      var p = vars.length;
      function bandsFromX(x, base){
        var bs = _aeMaxCloneBands(base);
        vars.forEach(function(v, vi){
          var b = bs[v.bi];
          if (v.kind === "fc") b.freq = Math.pow(2, x[vi]);
          else if (v.kind === "gain") b.gain = x[vi];
          else b.q = Math.pow(2, x[vi]);
        });
        bs.forEach(function(b){ _aeMaxLmClampBand(b, fcMin, fcMax); });
        return bs;
      }
      function xFromBands(bs){
        return vars.map(function(v){
          var b = bs[v.bi];
          return v.kind === "fc" ? Math.log2(b.freq) : v.kind === "gain" ? b.gain : Math.log2(b.q);
        });
      }
      function boundsOf(bs){
        return vars.map(function(v){
          var b = bs[v.bi];
          if (v.kind === "fc") return [Math.log2(fcMin), Math.log2(fcMax)];
          if (v.kind === "gain"){ var c = _aeMaxLmGainCap(b.freq); return [-c, c]; }
          return [Math.log2(AE_LIMITS.qMin), Math.log2(_aeMaxLmQCap(b.freq))];
        });
      }
      function evalBands(bs){
        var tot = aeTotalCurve(_aeMaxCloneBands(bs), freqs, fs);
        var r = new Array(K), sse = 0;
        for (var k = 0; k < K; k++){
          var rk = errDb[pts[k]] - tot[pts[k]];
          r[k] = rk; sse += rk * rk;
        }
        return { r: r, cost: 0.5 * sse, errAfter: Math.sqrt(sse / K) };
      }
      var cur = _aeMaxCloneBands(startBands);
      cur.forEach(function(b){ _aeMaxLmClampBand(b, fcMin, fcMax); });
      var x = xFromBands(cur);
      var ev = evalBands(cur);
      if (!isFinite(ev.errAfter)) return null;
      var lambda = 1e-3, nu = 2, acceptedCount = 0;
      for (var iter = 0; iter < 50; iter++){
        var J = [];
        vars.forEach(function(v){
          var b = cur[v.bi];
          var h = v.kind === "fc" ? 0.005 : v.kind === "gain" ? 0.05 : 0.01;
          var bp = { type: b.type, freq: b.freq, gain: b.gain, q: b.q };
          var bm = { type: b.type, freq: b.freq, gain: b.gain, q: b.q };
          if (v.kind === "fc"){ bp.freq = b.freq * Math.pow(2, h); bm.freq = b.freq * Math.pow(2, -h); }
          else if (v.kind === "gain"){ bp.gain = b.gain + h; bm.gain = b.gain - h; }
          else { bp.q = b.q * Math.pow(2, h); bm.q = b.q * Math.pow(2, -h); }
          var cp = aeBandCurve(bp, freqs, fs), cm = aeBandCurve(bm, freqs, fs);
          var col = new Float64Array(K);
          for (var k = 0; k < K; k++) col[k] = (cp[pts[k]] - cm[pts[k]]) / (2 * h);
          J.push(col);
        });
        var JTJ = [], JTr = new Array(p).fill(0), a, b2, k2;
        for (a = 0; a < p; a++){
          JTJ.push(new Array(p).fill(0));
          var s = 0; for (k2 = 0; k2 < K; k2++) s += J[a][k2] * ev.r[k2];
          JTr[a] = s;
        }
        for (a = 0; a < p; a++) for (b2 = a; b2 < p; b2++){
          var s2 = 0, Ja = J[a], Jb = J[b2];
          for (k2 = 0; k2 < K; k2++) s2 += Ja[k2] * Jb[k2];
          JTJ[a][b2] = s2; JTJ[b2][a] = s2;
        }
        var maxDiag = 0;
        for (a = 0; a < p; a++) if (JTJ[a][a] > maxDiag) maxDiag = JTJ[a][a];
        var D = [];
        for (a = 0; a < p; a++) D.push(Math.max(JTJ[a][a], 1e-10 * maxDiag, 1e-300));
        var bnds = boundsOf(cur), frozen = new Array(p).fill(false);
        for (a = 0; a < p; a++){
          var grad = -JTr[a];
          if (x[a] >= bnds[a][1] - 1e-12 && grad < 0) frozen[a] = true;
          else if (x[a] <= bnds[a][0] + 1e-12 && grad > 0) frozen[a] = true;
        }
        var free = [];
        for (a = 0; a < p; a++) if (!frozen[a]) free.push(a);
        var accepted = false, relRed = 0;
        for (var retry = 0; retry < 30; retry++){
          var nf = free.length, A = [], rhs = [];
          for (var ii = 0; ii < nf; ii++){
            A.push(new Array(nf));
            for (var jj = 0; jj < nf; jj++)
              A[ii][jj] = JTJ[free[ii]][free[jj]] + (ii === jj ? lambda * D[free[ii]] : 0);
            rhs.push(JTr[free[ii]]);
          }
          var dxf = nf ? _aeMaxLmCholesky(A, rhs) : [];
          if (!dxf){ lambda *= nu; nu *= 2; if (lambda > 1e13) break; continue; }
          var dx = new Array(p).fill(0);
          free.forEach(function(vi, ii2){ dx[vi] = dxf[ii2]; });
          var xTrial = x.map(function(xv, vi){ return xv + dx[vi]; });
          var trialBands = bandsFromX(xTrial, cur);
          var evT = evalBands(trialBands);
          var pred = 0;
          for (a = 0; a < p; a++) pred += 0.5 * dx[a] * (JTr[a] + lambda * D[a] * dx[a]);
          var actual = ev.cost - evT.cost;
          var rho = pred > 0 ? actual / pred : (actual > 0 ? 1 : -1);
          if (evT.errAfter < ev.errAfter && _aeMaxLmViol(trialBands, nB) === 0 && isFinite(evT.errAfter)){
            relRed = ev.cost > 0 ? actual / ev.cost : 0;
            cur = trialBands; x = xFromBands(cur); ev = evT;
            lambda = lambda * Math.max(1 / 3, 1 - Math.pow(2 * rho - 1, 3));
            if (!(lambda > 0) || !isFinite(lambda)) lambda = 1e-12;
            nu = 2; accepted = true; acceptedCount++;
            if (onAccept) onAccept(_aeMaxCloneBands(cur), ev.errAfter, iter);
            break;
          } else {
            lambda *= nu; nu *= 2;
            if (lambda > 1e13) break;
          }
        }
        if (!accepted) break;
        if (relRed < 1e-13) break;
      }
      return { bands: cur, errAfter: ev.errAfter, accepted: acceptedCount };
    }
    /* B-lite gain refit (lab lm-20-31-after-lm driver.js gainRefitBLite,
       nguyen van toan: GN cua _aeMaxGainRefit, W1pure f<=10000, ridge 1e-4,
       3 vong, buoc halving chi nhan khi RMS tho giam >1e-12; FS_HZ lab ->
       tham so fs, S.err lab -> errDb). Tra {bands, err} RMS tho 20-10000. */
    function _aeMaxGainRefitLite(freqs, errDb, srcBands, fs){
      var shapesQ = srcBands.map(function(b){
        return { type: b.type, freq: b.freq,
          q: Math.min(Math.max(b.q, AE_LIMITS.qMin),
            b.freq > AE_LIMITS.trebleHz ? AE_LIMITS.trebleQMax : AE_LIMITS.qMax) };
      });
      var lo = shapesQ.map(function(sh){ return -(sh.freq > AE_LIMITS.trebleHz ? AE_LIMITS.trebleGainMax : AE_LIMITS.gainMax); });
      var hi = shapesQ.map(function(sh){ return (sh.freq > AE_LIMITS.trebleHz ? AE_LIMITS.trebleGainMax : AE_LIMITS.gainMax); });
      var W1pure = freqs.map(function(f){ return (f <= 10000) ? 1 : 0; });
      var g = srcBands.map(function(b, i){ return Math.max(lo[i], Math.min(hi[i], b.gain)); });
      function trueRms(gg){
        var bands = shapesQ.map(function(sh, i){ return { type: sh.type, freq: sh.freq, gain: gg[i], q: sh.q }; });
        var tot = aeTotalCurve(bands, freqs, fs);
        var e = errDb.map(function(v, i){ return v - tot[i]; });
        return { rms: aeRms(e, freqs), tot: tot };
      }
      var cur = trueRms(g);
      for (var rd = 0; rd < 3; rd++){
        var J = shapesQ.map(function(sh, i){
          var bp = { type: sh.type, freq: sh.freq, gain: g[i] + 0.5, q: sh.q };
          var bm = { type: sh.type, freq: sh.freq, gain: g[i] - 0.5, q: sh.q };
          var cp = aeBandCurve(bp, freqs, fs), cm = aeBandCurve(bm, freqs, fs);
          return cp.map(function(v, k){ return v - cm[k]; });
        });
        var resid = errDb.map(function(v, i){ return v - cur.tot[i]; });
        var dlo = g.map(function(v, i){ return lo[i] - v; });
        var dhi = g.map(function(v, i){ return hi[i] - v; });
        var delta = _aeMaxBvls(J, resid, W1pure, dlo, dhi, 1e-4);
        var step = 1, improved = false;
        for (var h = 0; h < 5; h++){
          var g2 = g.map(function(v, i){ return v + step * delta[i]; });
          var t2 = trueRms(g2);
          if (t2.rms < cur.rms - 1e-12){ g = g2; cur = t2; improved = true; break; }
          step /= 2;
        }
        if (!improved) break;
      }
      return { bands: shapesQ.map(function(sh, i){ return { type: sh.type, freq: sh.freq, gain: g[i], q: sh.q }; }),
               err: cur.rms };
    }
    /* Pattern polish min sau LM (lab lm-20-31-after-lm driver.js runPattern,
       nguyen van co che: 2 muc fc 1/96 -> 1/192 oct, Q x1,05 -> x1,025,
       band peaking 31 Hz khoa fc, moi trial gain-refit B-lite, chi nhan khi
       RMS tho 20-10000 Hz giam >1e-12, tran cap trial chia nua ngan sach
       moi muc, toi da 12 vong/muc, dung muc khi 1 vong khong accept).
       Tra {bands, err, trials, accepts} — noi goi admit qua aeComputeFinish
       viol=0 thang nghiem ngat roi LM lai; loi -> noi goi giu incumbent.
       Lab 12 tai 31b cap480 -> LM lai: mean -0,007493 dB thang 12/12,
       +3159 ms median VM (dong bo); pattern don doc/20b da bi bac. */
    function _aeMaxPatternPolish(freqs, errDb, startBands, fs, cap){
      var levels = [{ fcOct: 1 / 96, qMul: 1.05 }, { fcOct: 1 / 192, qMul: 1.025 }];
      var curBands = _aeMaxCloneBands(startBands);
      var tot0 = aeTotalCurve(_aeMaxCloneBands(curBands), freqs, fs);
      var curErr = aeRms(errDb.map(function(v, i){ return v - tot0[i]; }), freqs);
      var trials = 0, accepts = 0;
      var levelCap = cap;
      function trial(candBands){
        if (trials >= levelCap) return false;
        trials++;
        var r = _aeMaxGainRefitLite(freqs, errDb, candBands, fs);
        if (r.err < curErr - 1e-12){
          curErr = r.err; curBands = r.bands; accepts++;
          return true;
        }
        return false;
      }
      trial(_aeMaxCloneBands(curBands));
      levels.forEach(function(lv, li){
        levelCap = Math.floor(cap * (li + 1) / levels.length);
        for (var rd = 0; rd < 12 && trials < levelCap; rd++){
          var accBefore = accepts;
          [1, -1].forEach(function(dir){
            var order = curBands.map(function(_, i){ return i; });
            if (dir < 0) order.reverse();
            order.forEach(function(bi){
              if (trials >= levelCap) return;
              var b0 = curBands[bi];
              if (!(b0.type === "peaking" && b0.freq === 31)){
                [1, -1].forEach(function(sgn){
                  if (trials >= levelCap) return;
                  var cand = _aeMaxCloneBands(curBands);
                  cand[bi].freq = Math.max(20, Math.min(10000,
                    curBands[bi].freq * Math.pow(2, sgn * lv.fcOct)));
                  if (cand[bi].freq === curBands[bi].freq) return;
                  trial(cand);
                });
              }
              [lv.qMul, 1 / lv.qMul].forEach(function(qm){
                if (trials >= levelCap) return;
                var cand = _aeMaxCloneBands(curBands);
                var qCap = cand[bi].freq > AE_LIMITS.trebleHz ? AE_LIMITS.trebleQMax : AE_LIMITS.qMax;
                cand[bi].q = Math.max(AE_LIMITS.qMin, Math.min(qCap, curBands[bi].q * qm));
                if (cand[bi].q === curBands[bi].q) return;
                trial(cand);
              });
            });
          });
          if (accepts === accBefore) break;
        }
      });
      return { bands: curBands, err: curErr, trials: trials, accepts: accepts };
    }
    aeComputeAsync = function(prep, targetId, adj, nB, preserve, bestOf, fs, cb){
      if (typeof fs === "function"){ cb = fs; fs = undefined; }
      if (!_armed || _armed.targetId !== targetId || _armed.nB !== nB || bestOf){
        return _origAeComputeAsync(prep, targetId, adj, nB, preserve, bestOf, fs, cb);
      }
      _armed = null;
      _aeMaxProg(5, "Đang tính bản chính…");
      _origAeComputeAsync(prep, targetId, adj, nB, preserve, bestOf, fs, function(out){
        try {
          var fsv = (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : AE_FS;
          var S = aeComputeSetup(prep, targetId, adj, preserve);
          /* Cổng D relocate (+ C splice ở version sau): chỉ !Roon && nB<=10
             (lab: nB>=20 D polish 10-18 s/mean -0,0004, C screen 0/8 thắng).
             Lưu bands từng chặng (clone sâu ngay khi chặng xong, vì
             aeComputeFinish đột biến band) phục vụ archive C; version D lưu
             sẵn cả D-screened/D-polish, chưa dùng. Cổng tắt: không lưu,
             không progress 96/98, đường chạy như stage1. */
          var _aeMaxGateDC = !S.roon && nB <= 10;
          var _aeMaxArchiveBands = [];
          if (_aeMaxGateDC && out.res.bands && out.res.bands.length === nB)
            _aeMaxArchiveBands.push(_aeMaxCloneBands(out.res.bands));
          _aeMaxProg(35, "Bản chính xong — đang polish theo band đã chọn…");
          /* V-CF1c (05:53 08/12/2026): truyen S.roon -> Worker chay CF2 khi Roon BAT. */
          aeSolveInWorker(AE.freqs, S.err, S.W, nB, fsv, function(res2){
            var out2 = null;
            try { out2 = aeComputeFinish(prep, S, res2, fsv); } catch(e2){}
            if (_aeMaxGateDC && out2 && out2.res.bands && out2.res.bands.length === nB)
              _aeMaxArchiveBands.push(_aeMaxCloneBands(out2.res.bands));
            var best = out;
            if (out2 && out2.errAfter < out.errAfter){
              out2.res.ms = (out.res.ms||0) + (out2.res.ms||0);
              best = out2;
            }
            /* Ung vien them #466 (band-locked seed, 2026-12-03): seed khoa fc trong dai con
               1/3-octave -> giai seeded -> polish tu ket qua; giu ban RMS-after thap nhat
               (khong bao gio te hon duong hien tai). Chi chay khi 3<=nB<=31 (mo tu 10 len 31
               o v215 07/12/2026, Phase 4); moi loi deu roi ve ket qua hien tai. */
            _aeMaxProg(55, "Đang thử ứng viên band-locked…");
            try {
              if (!(nB >= 3 && nB <= 31)) throw new Error("locked-candidate skipped");
              var _prevRoonL = AE_ROON_ON; AE_ROON_ON = !!S.roon;
              var seedL; try { seedL = _aeMaxLockedSeed(AE.freqs, S.err, nB); } finally { AE_ROON_ON = _prevRoonL; }
              aeSolveInWorker(AE.freqs, S.err, S.W, nB, fsv, function(resL){
                var outL = null;
                try { outL = aeComputeFinish(prep, S, resL, fsv); } catch(eL){}
                if (!outL){ _aeMaxProgDone(); cb(best); return; }
                if (_aeMaxGateDC && outL.res.bands && outL.res.bands.length === nB)
                  _aeMaxArchiveBands.push(_aeMaxCloneBands(outL.res.bands));
                var bestL = best;
                if (outL.errAfter < best.errAfter){
                  outL.res.ms = (best.res.ms||0) + (outL.res.ms||0);
                  bestL = outL;
                }
                _aeMaxProg(75, "Đang polish ứng viên band-locked…");
                aeSolveInWorker(AE.freqs, S.err, S.W, nB, fsv, function(resL2){
                  var outL2 = null;
                  try { outL2 = aeComputeFinish(prep, S, resL2, fsv); } catch(eL2){}
                  if (_aeMaxGateDC && outL2 && outL2.res.bands && outL2.res.bands.length === nB)
                    _aeMaxArchiveBands.push(_aeMaxCloneBands(outL2.res.bands));
                  var bestFinal = bestL;
                  if (outL2 && outL2.errAfter < bestL.errAfter){
                    outL2.res.ms = (bestL.res.ms||0) + (outL2.res.ms||0);
                    bestFinal = outL2;
                  }
                  /* Ung vien them Variable Projection (#503, 2026-12-05): xuat phat tu band
                     tot nhat hien tai, toi uu (fc, Q) voi gain giai bang LS, roi polish seeded;
                     giu ban RMS-after thap nhat (khong bao gio te hon duong hien tai).
                     Chi chay khi 3<=nB<=31 (mo tu 10 len 31 o v215 07/12/2026, Phase 4);
                     moi loi deu roi ve ket qua hien tai. */
                  _aeMaxProg(90, "Đang chạy Variable Projection…");
                  try {
                    if (!(nB >= 3 && nB <= 31)) throw new Error("varpro-candidate skipped");
                    var _prevRoonV = AE_ROON_ON; AE_ROON_ON = !!S.roon;
                    var vpBands; try { vpBands = _aeMaxVarPro(AE.freqs, S.err, S.W, bestFinal.res.bands, fsv, 6); } finally { AE_ROON_ON = _prevRoonV; }
                    if (_aeMaxGateDC && vpBands && vpBands.length === nB)
                      _aeMaxArchiveBands.push(_aeMaxCloneBands(vpBands));
                    /* Giai doan 1 A+B (lab varpro-cluster 2026-12-18): A raw VarPro +
                       B gain refit (shape bestFinal + vpBands) cham qua aeComputeFinish
                       tren clone sau (Finish dot bien band; vpBands giu nguyen lam seed
                       polish), chi nhan viol=0 va errAfter huu han, keep-best
                       min(bestFinal, outRaw, bestB, outV). Chi khi !S.roon. Loi A/B
                       rieng -> bo qua A/B, van polish VarPro nhu duong cu. */
                    var bestAB = bestFinal;
                    if (!S.roon){
                      _aeMaxProg(93, "Đang thử raw VarPro + gain refit (BVLS/GN)…");
                      try {
                        var _tAB = Date.now();
                        var _finishBandsAB = function(bandsIn){
                          var bs = _aeMaxCloneBands(bandsIn);
                          return aeComputeFinish(prep, S, { bands: bs, total: aeTotalCurve(bs, AE.freqs, fsv), ms: 0 }, fsv);
                        };
                        var outRaw = _finishBandsAB(vpBands);
                        if (_aeMaxGateDC && outRaw && outRaw.res.bands && outRaw.res.bands.length === nB)
                          _aeMaxArchiveBands.push(_aeMaxCloneBands(outRaw.res.bands));
                        var bestB = null;
                        [bestFinal.res.bands, vpBands].forEach(function(srcBands){
                          _aeMaxGainRefit(AE.freqs, S.err, S.W, _aeMaxCloneBands(srcBands), fsv).forEach(function(candBands){
                            var outB = _finishBandsAB(candBands);
                            if (outB && outB.viol === 0 && isFinite(outB.errAfter) && (!bestB || outB.errAfter < bestB.errAfter)) bestB = outB;
                          });
                        });
                        if (_aeMaxGateDC && bestB && bestB.res.bands && bestB.res.bands.length === nB)
                          _aeMaxArchiveBands.push(_aeMaxCloneBands(bestB.res.bands));
                        var _msAB = Date.now() - _tAB;
                        if (outRaw && outRaw.viol === 0 && isFinite(outRaw.errAfter) && outRaw.errAfter < bestAB.errAfter){
                          outRaw.res.ms = (bestFinal.res.ms||0) + _msAB;
                          bestAB = outRaw;
                        }
                        if (bestB && bestB.errAfter < bestAB.errAfter){
                          bestB.res.ms = (bestFinal.res.ms||0) + _msAB;
                          bestAB = bestB;
                        }
                      } catch(eAB){}
                      _aeMaxProg(95, "Đang polish Variable Projection…");
                    }
                    aeSolveInWorker(AE.freqs, S.err, S.W, nB, fsv, function(resV){
                      var outV = null;
                      try { outV = aeComputeFinish(prep, S, resV, fsv); } catch(eV){}
                      if (_aeMaxGateDC && outV && outV.res.bands && outV.res.bands.length === nB)
                        _aeMaxArchiveBands.push(_aeMaxCloneBands(outV.res.bands));
                      var bestStage1 = bestAB;
                      if (outV && outV.errAfter < bestStage1.errAfter){
                        outV.res.ms = (bestAB.res.ms||0) + (outV.res.ms||0);
                        bestStage1 = outV;
                      }
                      /* LM joint polish cuoi chuoi (lab phase3/gradient-lm):
                         tren incumbent hien tai (stage1+D+C o 10b, stage1 o
                         20/31b), trajectory keep-best qua aeComputeFinish
                         viol=0 thang nghiem ngat; cong !S.roon (chua do
                         Roon), loi rieng -> giu incumbent. */
                      var _aeMaxFinishLm = function(bestIn, done){
                        if (S.roon || !(nB >= 3 && nB <= 31) || !bestIn || !bestIn.res ||
                            !bestIn.res.bands || bestIn.res.bands.length !== nB){ done(bestIn); return; }
                        _aeMaxProg(99, "Đang LM joint polish…");
                        try {
                          var _tLm = Date.now();
                          var bestLm = bestIn;
                          var _rangeLo = (S.range && S.range.lo) || 20;
                          var _rangeHi = (S.range && S.range.hi) || 10000;
                          /* LM restart (lab lm-20-31-after-lm 2026-12-18):
                             20 band chay tong toi da 3 luot LM, luot sau
                             xuat phat tu bestLm hien tai (trajectory
                             keep-best viol=0 thang nghiem ngat nhu luot
                             dau); band khac 1 luot nhu cu. Lab 12 tai 20b:
                             restart x2 mean -0,005054 dB thang 12/12,
                             +175 ms median VM; nang tran vong LM kem hon
                             cung ngan sach nen khong doi tran 50. */
                          var _lmRounds = (nB === 20) ? 3 : 1;
                          for (var _lmRound = 0; _lmRound < _lmRounds; _lmRound++){
                            _aeMaxLmPolish(AE.freqs, S.err, S.W, _aeMaxCloneBands(bestLm.res.bands),
                              fsv, _rangeLo, _rangeHi, function(candBands){
                                try {
                                  var bsLm = _aeMaxCloneBands(candBands);
                                  var outLm = aeComputeFinish(prep, S,
                                    { bands: bsLm, total: aeTotalCurve(bsLm, AE.freqs, fsv), ms: 0 }, fsv);
                                  if (outLm && outLm.viol === 0 && isFinite(outLm.errAfter) &&
                                      outLm.errAfter < bestLm.errAfter){
                                    outLm.res.ms = (bestIn.res.ms || 0) + (Date.now() - _tLm);
                                    bestLm = outLm;
                                  }
                                } catch(eLm1){}
                              });
                          }
                          /* Pattern cap480 -> LM lai o 31 band (lab
                             lm-20-31-after-lm): chi rangeHi mac dinh
                             10000 (lab do dung dai nay), loi rieng ->
                             giu incumbent LM dau. Pattern admit raw qua
                             Finish viol=0 thang >1e-12; khong thang thi
                             LM lai tu incumbent nhu lab. */
                          if (nB === 31 && _rangeHi === 10000){
                            try {
                              _aeMaxProg(99, "Đang pattern polish 31 band + LM lại…");
                              var _patStart = bestLm;
                              var _pat = _aeMaxPatternPolish(AE.freqs, S.err,
                                _aeMaxCloneBands(_patStart.res.bands), fsv, 480);
                              var _patBands = _patStart.res.bands;
                              if (_pat && _pat.bands && _pat.bands.length === nB){
                                var _patBs = _aeMaxCloneBands(_pat.bands);
                                var outPat = aeComputeFinish(prep, S,
                                  { bands: _patBs, total: aeTotalCurve(_patBs, AE.freqs, fsv), ms: 0 }, fsv);
                                if (outPat && outPat.viol === 0 && isFinite(outPat.errAfter) &&
                                    outPat.errAfter < _patStart.errAfter - 1e-12){
                                  outPat.res.ms = (bestIn.res.ms || 0) + (Date.now() - _tLm);
                                  bestLm = outPat;
                                  _patBands = outPat.res.bands;
                                }
                              }
                              _aeMaxLmPolish(AE.freqs, S.err, S.W, _aeMaxCloneBands(_patBands),
                                fsv, _rangeLo, _rangeHi, function(candBands){
                                  try {
                                    var bsPat = _aeMaxCloneBands(candBands);
                                    var outPatLm = aeComputeFinish(prep, S,
                                      { bands: bsPat, total: aeTotalCurve(bsPat, AE.freqs, fsv), ms: 0 }, fsv);
                                    if (outPatLm && outPatLm.viol === 0 && isFinite(outPatLm.errAfter) &&
                                        outPatLm.errAfter < bestLm.errAfter){
                                      outPatLm.res.ms = (bestIn.res.ms || 0) + (Date.now() - _tLm);
                                      bestLm = outPatLm;
                                    }
                                  } catch(ePat1){}
                                });
                            } catch(ePat){}
                          }
                          done(bestLm);
                        } catch(eLm){ done(bestIn); }
                      };
                      if (!_aeMaxGateDC){
                        _aeMaxFinishLm(bestStage1, function(bestLmDone){ _aeMaxProgDone(); cb(bestLmDone); });
                        return;
                      }
                      /* D relocate weakest trên incumbent stage1 (lab
                         relocate-splice-stage1, thứ tự DC): sàng lọc qua
                         Finish (viol=0, thắng nghiêm ngặt <) + polish seeded
                         qua aeSolveInWorker như varproPolish, keep-best cả
                         hai; lỗi riêng -> giữ incumbent stage1. res.ms cộng
                         dồn: screened thắng +ms sàng lọc, polish thắng
                         +ms sàng lọc +ms polish. Archive lưu D-screened
                         (trước Finish) + D-polish cho C ở version sau. */
                      /* C archive splice trên incumbent sau D (lab thứ tự
                         DC): archive gồm cả D-screened/D-polish đã lưu;
                         sàng lọc qua Finish (viol=0, thắng nghiêm ngặt <) +
                         polish seeded qua aeSolveInWorker như varproPolish,
                         keep-best cả hai; lỗi riêng -> giữ incumbent sau D
                         (kể cả khi D lỗi/bỏ qua, C vẫn chạy trên archive
                         stage1). res.ms cộng dồn như D. Progress 98 chỉ
                         khi cổng bật (hàm này chỉ gọi khi cổng bật). */
                      var _aeMaxRunSplice = function(bestD){
                        _aeMaxProg(98, "Đang thử archive splice…");
                        try {
                          var _tC = Date.now();
                          var _cScreenedBands = _aeMaxArchiveSplice(AE.freqs, S.err, S.W,
                            _aeMaxCloneBands(bestD.res.bands), _aeMaxArchiveBands, fsv);
                          if (!_cScreenedBands) throw new Error("splice skipped");
                          var _cBs = _aeMaxCloneBands(_cScreenedBands);
                          var outCScreened = aeComputeFinish(prep, S,
                            { bands:_cBs, total:aeTotalCurve(_cBs, AE.freqs, fsv), ms:0 }, fsv);
                          var _msC = Date.now() - _tC;
                          var bestC = bestD;
                          if (outCScreened && outCScreened.viol === 0 && isFinite(outCScreened.errAfter) &&
                              outCScreened.errAfter < bestC.errAfter){
                            outCScreened.res.ms = (bestD.res.ms||0) + _msC;
                            bestC = outCScreened;
                          }
                          aeSolveInWorker(AE.freqs, S.err, S.W, nB, fsv, function(resC){
                            var outC = null;
                            try { outC = aeComputeFinish(prep, S, resC, fsv); } catch(eC2){}
                            if (outC && outC.viol === 0 && isFinite(outC.errAfter) &&
                                outC.errAfter < bestC.errAfter){
                              outC.res.ms = (bestD.res.ms||0) + _msC + (outC.res.ms||0);
                              _aeMaxFinishLm(outC, function(bestLmC){ _aeMaxProgDone(); cb(bestLmC); });
                            } else {
                              _aeMaxFinishLm(bestC, function(bestLmC2){ _aeMaxProgDone(); cb(bestLmC2); });
                            }
                          }, _cScreenedBands, S.roon);
                        } catch(eC){
                          _aeMaxFinishLm(bestD, function(bestLmC3){ _aeMaxProgDone(); cb(bestLmC3); });
                        }
                      };
                      _aeMaxProg(96, "Đang thử relocate band yếu nhất…");
                      try {
                        var _tD = Date.now();
                        var _dScreenedBands = _aeMaxRelocateWeakest(AE.freqs, S.err, S.W,
                          _aeMaxCloneBands(bestStage1.res.bands), fsv);
                        if (!_dScreenedBands) throw new Error("relocate skipped");
                        if (_dScreenedBands.length === nB)
                          _aeMaxArchiveBands.push(_aeMaxCloneBands(_dScreenedBands));
                        var _dBs = _aeMaxCloneBands(_dScreenedBands);
                        var outDScreened = aeComputeFinish(prep, S,
                          { bands:_dBs, total:aeTotalCurve(_dBs, AE.freqs, fsv), ms:0 }, fsv);
                        var _msD = Date.now() - _tD;
                        var bestD = bestStage1;
                        if (outDScreened && outDScreened.viol === 0 && isFinite(outDScreened.errAfter) &&
                            outDScreened.errAfter < bestD.errAfter){
                          outDScreened.res.ms = (bestStage1.res.ms||0) + _msD;
                          bestD = outDScreened;
                        }
                        aeSolveInWorker(AE.freqs, S.err, S.W, nB, fsv, function(resD){
                          var outD = null;
                          try { outD = aeComputeFinish(prep, S, resD, fsv); } catch(eD2){}
                          if (outD && outD.res.bands && outD.res.bands.length === nB)
                            _aeMaxArchiveBands.push(_aeMaxCloneBands(outD.res.bands));
                          if (outD && outD.viol === 0 && isFinite(outD.errAfter) &&
                              outD.errAfter < bestD.errAfter){
                            outD.res.ms = (bestStage1.res.ms||0) + _msD + (outD.res.ms||0);
                            bestD = outD;
                          }
                          _aeMaxRunSplice(bestD);
                        }, _dScreenedBands, S.roon);
                      } catch(eD){ _aeMaxRunSplice(bestStage1); }
                    }, vpBands, S.roon);
                  } catch(eV0){ _aeMaxProgDone(); cb(bestAB || bestFinal); }
                }, outL.res.bands, S.roon);
              }, seedL, S.roon);
            } catch(eL0){ _aeMaxProgDone(); cb(best); }
          }, out.res.bands, S.roon);
        } catch(e){ _aeMaxProgDone(); cb(out); }
      });
    };
  } catch(e){}
})();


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
