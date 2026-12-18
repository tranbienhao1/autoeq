/* Radar EQ-max MBH #8602 mo gate 31 band 18/12/2026 Asia/Saigon: 31 band MBH don doc sau pattern480->LM (bo qua R&R nhu 20b; seq treble xau hon), !Roon, keep-best viol=0; lab phase8 12 tai mean dRMS -0,027146 dB thang 12/12. */
/* Radar EQ-max Monotonic Basin Hopping #8602 18/12/2026 Asia/Saigon: sau R&R #8603, chi !Roon && 10 band, nhieu 2-4 band peaking (dlog2fc +-0,15 oct, dgain +-1,5 dB, dlog2Q +-0,3, shelf co dinh, fc 31 Hz khoa) + LM trajectory, chi nhan khi MSE giam >=1e-6 dB2 (T=0), dung 40 that bai lien tiep/cap 80 trial, seed co dinh, keep-best viol=0; lab R&R->MBH mean dRMS -0,010666 dB thang 9/10. */
/* Radar EQ-max Ruin-and-Recreate #8603 18/12/2026 Asia/Saigon: sau LM+lib64, chi !Roon && 10 band, 20 vong pha k=3 band (ngau nhien seed co dinh/|gain| nho/marginal thap, tru shelf+31 Hz) dung lai greedy dinh residual Q=1,5 + LM, threshold tau 0,02->0 dB, keep-best viol=0 thang nghiem ngat; lab 10 tai mean dRMS -0,008678 dB thang 9/10. */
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
    /* Thu vien tham so 64 entry (#8366, lab phase5 2026-12-18): entry =
       incumbent bands 10b/20b cua 64 tai DB that + khoa err-curve z
       decimate x4 int8 scale16; dong goi nhi phan 274 B/entry (hash ten
       FNV-1a 4 B + khoa 60 B + bands luong tu freq Hz/gain 0,01 dB/
       Q 0,001: 10b 70 B + 20b 140 B) = 17536 B base64. Arm sau
       incumbent LM, chi khi !Roon, 10/20 band, target harmanIE/harmanOE,
       rangeHi=10000 va errAfter incumbent >0,10 dB (10b) / >0,08 dB
       (20b); 31b tat. NN top-3 theo khoa compact, loai entry trung hash
       ten tai nghe dang chon (LOO nhu lab). 10b union: seeded polish
       -> LM + cheap LM-direct tu seed; 20b cheap LM-direct (3 luot LM
       nhu restart). Keep-best viol=0 thang nghiem ngat, loi bat ky ->
       giu incumbent. Lab-verify dung cau hinh compact/lib64: xem
       hidden_files/radar-eqmax-sweep/phase5-library128/patches/. */
    var _aeMaxLib64B64 = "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";
    var _aeMaxLib64Cache = null;
    function _aeMaxLib64NameHash(name){
      var h = 0x811c9dc5;
      for (var i = 0; i < name.length; i++){
        h ^= name.charCodeAt(i);
        h = Math.imul(h, 0x01000193);
      }
      return h >>> 0;
    }
    function _aeMaxLib64Decode(){
      if (_aeMaxLib64Cache) return _aeMaxLib64Cache;
      var bin = atob(_aeMaxLib64B64), buf = new Uint8Array(bin.length), i;
      for (i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
      if (buf.length !== 17536) throw new Error("lib64 size");
      var types = ["peaking", "lowshelf", "highshelf"], out = [];
      function u16(p){ return buf[p] | (buf[p + 1] << 8); }
      function i16(p){ var v = u16(p); return v >= 32768 ? v - 65536 : v; }
      function bandsAt(off, n){
        var bs = [];
        for (var j = 0; j < n; j++){
          var p = off + j * 7;
          bs.push({ type: types[buf[p]], freq: u16(p + 1),
            gain: i16(p + 3) / 100, q: u16(p + 5) / 1000 });
        }
        return bs;
      }
      for (var e = 0; e < 64; e++){
        var o = e * 274, key = new Int8Array(60);
        for (i = 0; i < 60; i++) key[i] = buf[o + 4 + i] >= 128 ? buf[o + 4 + i] - 256 : buf[o + 4 + i];
        out.push({
          hash: (buf[o] | (buf[o + 1] << 8) | (buf[o + 2] << 16) | (buf[o + 3] << 24)) >>> 0,
          key: key, bands10: bandsAt(o + 64, 10), bands20: bandsAt(o + 134, 20)
        });
      }
      _aeMaxLib64Cache = out;
      return out;
    }
    function _aeMaxLib64Top3(errDb, name){
      var m = 0, i, j;
      for (i = 0; i < errDb.length; i++) m += errDb[i];
      m /= errDb.length;
      var s = 0;
      for (i = 0; i < errDb.length; i++) s += (errDb[i] - m) * (errDb[i] - m);
      var rms = Math.sqrt(s / errDb.length) || 1, qk = new Int8Array(60);
      for (i = 0; i < 60; i++){
        var v = Math.round(((errDb[i * 4] - m) / rms) * 16);
        qk[i] = v > 127 ? 127 : (v < -127 ? -127 : v);
      }
      var qh = _aeMaxLib64NameHash(name || "");
      var scored = [];
      _aeMaxLib64Decode().forEach(function(entry, ei){
        if (entry.hash === qh) return;
        var d = 0;
        for (j = 0; j < 60; j++){ var dd = qk[j] - entry.key[j]; d += dd * dd; }
        scored.push({ ei: ei, dist: d, entry: entry });
      });
      scored.sort(function(a, b){ return a.dist - b.dist || a.ei - b.ei; });
      return scored.slice(0, 3);
    }
    /* Ruin-and-Recreate #8603 (lab phase6-mbh-rr): 20 vong, k=3 o 10
       band, pha luan phien ngau nhien (mulberry32 seed co dinh theo ten
       tai) / |gain| nho nhat / marginal MSE thap nhat (tru shelf + band
       peaking 31 Hz), dung lai greedy dinh |residual| trong dai sua
       (<=10 kHz) Q=1,5 gain=residual kep tran, LM trajectory keep-best
       qua Finish viol=0, tam dich chuyen theo threshold tau 0,02->0 dB,
       best toan cuc chi nhan thang nghiem ngat. Loi -> incumbent. */
    function _aeMaxRuinRecreate(freqs, errDb, W, bestIn, fs, rangeLo, rangeHi, seed, finishBands){
      var nB = bestIn.res.bands.length;
      var k = Math.max(2, Math.round(0.3 * nB));
      var a = seed >>> 0;
      function rng(){
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        var t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      }
      function residOf(bands){
        var tot = aeTotalCurve(_aeMaxCloneBands(bands), freqs, fs);
        return errDb.map(function(e, i){ return e - tot[i]; });
      }
      function errOf(bands){ return aeRms(residOf(bands), freqs); }
      var center = bestIn, best = bestIn;
      for (var round = 0; round < 20; round++){
        var tau = 0.02 * (1 - round / 19);
        var poolAll = [];
        center.res.bands.forEach(function(b, i){ if (b.type === "peaking") poolAll.push(i); });
        if (poolAll.length < 2) poolAll = center.res.bands.map(function(_, i){ return i; });
        var pool = poolAll.filter(function(i){
          return !(center.res.bands[i].type === "peaking" && center.res.bands[i].freq === 31);
        });
        var mode = round % 3, destroy;
        if (mode === 0){
          var pp = pool.slice(); destroy = [];
          for (var j = 0; j < k && pp.length; j++)
            destroy.push(pp.splice(Math.floor(rng() * pp.length), 1)[0]);
        } else if (mode === 1){
          destroy = pool.slice().sort(function(x, y){
            return Math.abs(center.res.bands[x].gain) - Math.abs(center.res.bands[y].gain);
          }).slice(0, k);
        } else {
          var baseErr = errOf(center.res.bands);
          destroy = pool.map(function(i){
            var bs = _aeMaxCloneBands(center.res.bands); bs[i].gain = 0;
            return { i: i, marg: errOf(bs) - baseErr };
          }).sort(function(x, y){ return x.marg - y.marg; })
            .slice(0, k).map(function(x){ return x.i; });
        }
        var cand = _aeMaxCloneBands(center.res.bands);
        destroy.forEach(function(i){ cand[i].gain = 0; });
        var fLo = Math.max(20, rangeLo), fHi = Math.min(10000, rangeHi);
        destroy.forEach(function(i){
          var resid = residOf(cand), pk = -1, pv = -1;
          for (var q = 0; q < freqs.length; q++){
            if (freqs[q] < fLo || freqs[q] > fHi) continue;
            if (Math.abs(resid[q]) > pv){ pv = Math.abs(resid[q]); pk = q; }
          }
          if (pk < 0) return;
          var cap = freqs[pk] > AE_LIMITS.trebleHz ? AE_LIMITS.trebleGainMax : AE_LIMITS.gainMax;
          cand[i] = { type: "peaking", freq: freqs[pk],
                      gain: Math.max(-cap, Math.min(cap, resid[pk])), q: 1.5 };
        });
        var raw = finishBands(cand);
        if (!raw || !isFinite(raw.errAfter)) continue;
        var lmBest = raw;
        _aeMaxLmPolish(freqs, errDb, W, _aeMaxCloneBands(raw.res.bands),
          fs, rangeLo, rangeHi, function(candBands){
            try {
              var outLm = finishBands(candBands);
              if (outLm && outLm.viol === 0 && isFinite(outLm.errAfter) &&
                  outLm.errAfter < lmBest.errAfter) lmBest = outLm;
            } catch(eRr1){}
          });
        if (lmBest.viol !== 0 || _aeMaxLmViol(lmBest.res.bands, nB) !== 0) continue;
        if (lmBest.errAfter < best.errAfter) best = lmBest;
        if (lmBest.errAfter <= center.errAfter + tau) center = lmBest;
      }
      return best;
    }
    /* Monotonic Basin Hopping #8602 (lab phase6-mbh-rr): tam = incumbent
       sau R&R, moi trial nhieu 2-4 band peaking (shelf co dinh; band
       peaking 31 Hz khong nhieu fc) dlog2fc U+-0,15 oct, dgain U+-1,5 dB,
       dlog2Q U+-0,3 (mulberry32 seed co dinh theo ten tai), kep
       _aeMaxLmClampBand, Finish + LM trajectory keep-best viol=0; chi
       chuyen tam khi MSE giam >=1e-6 dB2 (T=0, khong nhan buoc len doc);
       dung sau 40 that bai lien tiep, cap 80 trial (determinism, khong
       ngan sach tuong). LM production tran 50 vong (lab cap30, trajectory
       keep-best nen chi tot hon/bang moi trial). Loi -> incumbent. */
    function _aeMaxMbh(freqs, errDb, W, bestIn, fs, rangeLo, rangeHi, seed, finishBands){
      var nB = bestIn.res.bands.length;
      var a = seed >>> 0;
      function rng(){
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        var t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      }
      var fcMin = Math.max(AE_FMIN, rangeLo / Math.pow(2, 1 / 24));
      var fcMax = rangeHi * Math.pow(2, 1 / 24);
      var center = bestIn, fails = 0, trials = 0;
      while (fails < 40 && trials < 80){
        trials++;
        var cand = _aeMaxCloneBands(center.res.bands);
        var pool = [];
        cand.forEach(function(b, i){ if (b.type === "peaking") pool.push(i); });
        if (pool.length < 2) pool = cand.map(function(_, i){ return i; });
        var m = 2 + Math.floor(rng() * 3);
        for (var j = 0; j < m && pool.length; j++){
          var bi = pool.splice(Math.floor(rng() * pool.length), 1)[0];
          var b = cand[bi];
          if (!(b.type === "peaking" && b.freq === 31))
            b.freq *= Math.pow(2, (rng() * 2 - 1) * 0.15);
          b.gain += (rng() * 2 - 1) * 1.5;
          b.q *= Math.pow(2, (rng() * 2 - 1) * 0.3);
          _aeMaxLmClampBand(b, fcMin, fcMax);
        }
        var raw = finishBands(cand);
        if (!raw || !isFinite(raw.errAfter)){ fails++; continue; }
        var lmBest = raw;
        _aeMaxLmPolish(freqs, errDb, W, _aeMaxCloneBands(raw.res.bands),
          fs, rangeLo, rangeHi, function(candBands){
            try {
              var outLm = finishBands(candBands);
              if (outLm && outLm.viol === 0 && isFinite(outLm.errAfter) &&
                  outLm.errAfter < lmBest.errAfter) lmBest = outLm;
            } catch(eMbh1){}
          });
        if (lmBest.viol === 0 && _aeMaxLmViol(lmBest.res.bands, nB) === 0 &&
            lmBest.errAfter * lmBest.errAfter <
              center.errAfter * center.errAfter - 1e-6){
          center = lmBest; fails = 0;
        } else fails++;
      }
      return center;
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
                          /* Arm thu vien 64 entry (#8366): sau LM, truoc
                             done. Cong: 10/20 band, target harmanIE/OE,
                             rangeHi=10000, errAfter incumbent qua nguong
                             0,10/0,08 dB (!Roon da o cong FinishLm).
                             Keep-best viol=0 thang nghiem ngat; loi ->
                             done(incumbent). done goi dung 1 lan. */
                          var _aeMaxLib64Arm = function(bestIn2, done2){
                            var gate = (nB === 10) ? 0.10 : (nB === 20) ? 0.08 : null;
                            if (gate === null || _rangeHi !== 10000 ||
                                (targetId !== "harmanIE" && targetId !== "harmanOE") ||
                                !bestIn2 || !isFinite(bestIn2.errAfter) ||
                                !(bestIn2.errAfter > gate)){ done2(bestIn2); return; }
                            var top3;
                            try {
                              top3 = _aeMaxLib64Top3(S.err,
                                (typeof AE !== "undefined" && AE && AE.name) || "");
                            } catch(eLib0){ done2(bestIn2); return; }
                            _aeMaxProg(99, "Đang thử thư viện tham số 64 entry…");
                            var _tLib = Date.now(), bestLib = bestIn2, finished = false;
                            function finishLib(){
                              if (finished) return;
                              finished = true;
                              done2(bestLib);
                            }
                            function considerLib(outC){
                              if (outC && outC.viol === 0 && isFinite(outC.errAfter) &&
                                  outC.errAfter < bestLib.errAfter){
                                outC.res.ms = (bestIn2.res.ms || 0) + (Date.now() - _tLib);
                                bestLib = outC;
                              }
                            }
                            function finishBandsLib(bandsIn){
                              var bs = _aeMaxCloneBands(bandsIn);
                              return aeComputeFinish(prep, S,
                                { bands: bs, total: aeTotalCurve(bs, AE.freqs, fsv), ms: 0 }, fsv);
                            }
                            function lmFromLib(outStart, rounds){
                              var cur = outStart;
                              for (var rd = 0; rd < rounds; rd++){
                                _aeMaxLmPolish(AE.freqs, S.err, S.W,
                                  _aeMaxCloneBands(cur.res.bands), fsv, _rangeLo, _rangeHi,
                                  function(candBands){
                                    try {
                                      var outLm2 = finishBandsLib(candBands);
                                      if (outLm2 && outLm2.viol === 0 &&
                                          isFinite(outLm2.errAfter) &&
                                          outLm2.errAfter < cur.errAfter) cur = outLm2;
                                    } catch(eLib1){}
                                  });
                              }
                              return cur;
                            }
                            try {
                              /* Cheap LM-direct tu seed (10b x1, 20b x3 luot LM). */
                              top3.forEach(function(t){
                                try {
                                  var seed = (nB === 20) ? t.entry.bands20 : t.entry.bands10;
                                  var raw = finishBandsLib(seed);
                                  if (raw && raw.viol === 0 && isFinite(raw.errAfter))
                                    considerLib(lmFromLib(raw, nB === 20 ? 3 : 1));
                                } catch(eLib2){}
                              });
                              if (nB !== 10){ finishLib(); return; }
                              /* 10b union: seeded polish -> LM, tuan tu qua Worker. */
                              var si = 0;
                              (function nextSeeded(){
                                if (si >= top3.length){ finishLib(); return; }
                                var seed2 = top3[si++].entry.bands10;
                                try {
                                  aeSolveInWorker(AE.freqs, S.err, S.W, nB, fsv,
                                    function(resS){
                                      try {
                                        var outS = aeComputeFinish(prep, S, resS, fsv);
                                        if (outS && outS.viol === 0 && isFinite(outS.errAfter))
                                          considerLib(lmFromLib(outS, 1));
                                      } catch(eLib3){}
                                      nextSeeded();
                                    }, _aeMaxCloneBands(seed2), false);
                                } catch(eLib4){ nextSeeded(); }
                              })();
                            } catch(eLib){ finishLib(); }
                          };
                          _aeMaxLib64Arm(bestLm, function(bestLibDone){
                            /* R&R #8603 sau lib64: chi 10 band (!Roon o
                               cong FinishLm), keep-best viol=0 thang
                               nghiem ngat, loi -> incumbent lib64.
                               MBH #8602: 10 band sau R&R, 20/31 band
                               don doc sau lib64/pattern->LM (bo qua
                               R&R o 20/31 band — lab phase7/8: seq
                               khong hon MBH don doc va treble xau
                               hon). */
                            if (nB !== 10 && nB !== 20 && nB !== 31){ done(bestLibDone); return; }
                            try {
                              var _incMbh = bestLibDone;
                              if (nB === 10){
                              _aeMaxProg(99, "Đang thử Ruin-and-Recreate…");
                              var _tRr = Date.now();
                              var _rrSeed = (860300000 ^
                                _aeMaxLib64NameHash((typeof AE !== "undefined" && AE && AE.name) || "")) >>> 0;
                              var bestRr = _aeMaxRuinRecreate(AE.freqs, S.err, S.W,
                                bestLibDone, fsv, _rangeLo, _rangeHi, _rrSeed,
                                function(bandsIn){
                                  var bsRr = _aeMaxCloneBands(bandsIn);
                                  return aeComputeFinish(prep, S,
                                    { bands: bsRr, total: aeTotalCurve(bsRr, AE.freqs, fsv), ms: 0 }, fsv);
                                });
                              if (bestRr && bestRr !== bestLibDone &&
                                  bestRr.viol === 0 && isFinite(bestRr.errAfter) &&
                                  bestRr.errAfter < bestLibDone.errAfter)
                                bestRr.res.ms = (bestLibDone.res.ms || 0) + (Date.now() - _tRr);
                              _incMbh = bestRr || bestLibDone;
                              }
                              /* MBH #8602: 10 band sau R&R / 20/31 band
                                 don doc (!Roon o cong FinishLm), keep-best
                                 viol=0 thang nghiem ngat, loi -> incumbent. */
                              try {
                                _aeMaxProg(99, "Đang thử Monotonic Basin Hopping…");
                                var _tMbh = Date.now();
                                var _mbhSeed = (860200000 ^
                                  _aeMaxLib64NameHash((typeof AE !== "undefined" && AE && AE.name) || "")) >>> 0;
                                var bestMbh = _aeMaxMbh(AE.freqs, S.err, S.W,
                                  _incMbh, fsv, _rangeLo, _rangeHi, _mbhSeed,
                                  function(bandsIn){
                                    var bsMbh = _aeMaxCloneBands(bandsIn);
                                    return aeComputeFinish(prep, S,
                                      { bands: bsMbh, total: aeTotalCurve(bsMbh, AE.freqs, fsv), ms: 0 }, fsv);
                                  });
                                if (bestMbh && bestMbh !== _incMbh &&
                                    bestMbh.viol === 0 && isFinite(bestMbh.errAfter) &&
                                    bestMbh.errAfter < _incMbh.errAfter)
                                  bestMbh.res.ms = (_incMbh.res.ms || 0) + (Date.now() - _tMbh);
                                done(bestMbh || _incMbh);
                              } catch(eMbh){ done(_incMbh); }
                            } catch(eRr){ done(bestLibDone); }
                          });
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
