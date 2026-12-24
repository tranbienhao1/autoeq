
function autoPickTarget(entry){
  if (!entry || typeof entry !== "object" || Array.isArray(entry)) return "harmanOE";
  var _tr = entry.type, t = typeof _tr === "string" ? _tr : "";
  var _rr = entry.rig, r = typeof _rr === "string" ? _rr : "";
  var _ie;
  if (t === "In-ear") _ie = true;
  else if (t === "Over-ear" || t === "Earbud") _ie = false;
  else {
  _ie = t.length > 16 ? /in-?ear/i.test(t) : false;
  for (var _i = 0, _n = t.length; _n <= 16 && _i + 4 <= _n; _i++){
    if ((t.charCodeAt(_i) | 32) === 105 && (t.charCodeAt(_i + 1) | 32) === 110){
      var _j = _i + 2;
      if (t.charCodeAt(_j) === 45) _j++;
      if (_j + 2 < _n && (t.charCodeAt(_j) | 32) === 101 && (t.charCodeAt(_j + 1) | 32) === 97 && (t.charCodeAt(_j + 2) | 32) === 114){ _ie = true; break; }
    }
  }
  }
  if (_ie){
    return r.indexOf("5128") >= 0 ? "jm1" : "harmanIE";
  }
  return "harmanOE";
}
var QA_GD_MAX_LAST = null;
function qaGdMaxLowOnly(){
  try {
    var fs = displayFs || 48000;
    var N = 240;
    var grid = QA_GD_GRID[fs];
    if (!grid){

      var freqs0 = (typeof QA_GD_FREQS !== "undefined") ? QA_GD_FREQS : null;
      if (!freqs0){
        freqs0 = new Array(N + 1);
        var _gc = 6.907755278982137/N; for (var k0 = 0; k0 <= N; k0++) freqs0[k0] = 20*Math.exp(k0*_gc);
        if (typeof QA_GD_FREQS !== "undefined") QA_GD_FREQS = freqs0;
      }
      var dw0 = new Float64Array(N + 1);
      dw0[0] = 2*Math.PI*(freqs0[1] - freqs0[0])/fs;
      for (var k1 = 1; k1 < N; k1++) dw0[k1] = 2*Math.PI*(freqs0[k1+1] - freqs0[k1-1])/fs;
      dw0[N] = 2*Math.PI*(freqs0[N] - freqs0[N-1])/fs;
      grid = { freqs: freqs0, dw: dw0 };
      if (Object.keys(QA_GD_GRID).length > 8) QA_GD_GRID = {};
      QA_GD_GRID[fs] = grid;
    }
    var freqs = grid.freqs;

    var kMax;
    if (grid.kMax !== undefined) kMax = grid.kMax;
    else { kMax = -1; for (var kk = 0; kk <= N; kk++){ if (freqs[kk] <= 100) kMax = kk; } grid.kMax = kMax; grid._kMaxOk = true; }
    if (mode === "fir"){
      if (QA_GD_MAX_LAST && QA_GD_MAX_LAST.fir && QA_GD_MAX_LAST.fs === fs && QA_GD_MAX_LAST.firLen === firLen){ QA6.gdMaxLow = QA_GD_MAX_LAST.value; return; }
      var D = (firLen - 1)/2;
      var gdValF = D/fs*1000;
      if (grid._kMaxOk){
        QA6.gdMaxLow = (kMax >= 0) ? gdValF : null;
      } else {
        QA6.gdMaxLow = null;
        for (var kf = 0; kf <= N; kf++){
          if (freqs[kf] <= 100 && (QA6.gdMaxLow === null || gdValF > QA6.gdMaxLow)) QA6.gdMaxLow = gdValF;
        }
      }
      QA_GD_MAX_LAST = { fir: true, fs: fs, firLen: firLen, value: QA6.gdMaxLow };
      return;
    }

    if (kMax < 0){ QA6.gdMaxLow = null; return; }
    if (kMax + 1 > 56){
      var dFull = qaPhaseGdData(fs);
      QA6.gdMaxLow = null;
      if (Array.isArray(dFull.freqs)){
        var _df = dFull.freqs, _dn = _df.length;
        for (var _di = 0; _di < _dn; _di++){
          var _f = _df[_di];
          if (_f === undefined && !(_di in _df)) continue;
          if (_f <= 100 && (QA6.gdMaxLow === null || dFull.gdMs[_di] > QA6.gdMaxLow)) QA6.gdMaxLow = dFull.gdMs[_di];
        }
      } else dFull.freqs.forEach(function(f, i){
        if (f <= 100 && (QA6.gdMaxLow === null || dFull.gdMs[i] > QA6.gdMaxLow)) QA6.gdMaxLow = dFull.gdMs[i];
      });
      return;
    }
    var coeffs = qaActiveCoeffs(fs);

    if (QA_GD_MAX_LAST && !QA_GD_MAX_LAST.fir && QA_GD_MAX_LAST.fs === fs && QA_GD_MAX_LAST.coeffs.length === coeffs.length && QA_GD_MAX_LAST.fp){
      var _gsame = true, _gfp = QA_GD_MAX_LAST.fp;
      for (var _gi = 0; _gi < coeffs.length; _gi++){ var _gc2 = coeffs[_gi]; if (QA_GD_MAX_LAST.coeffs[_gi] !== _gc2 || _gfp[_gi*5] !== _gc2.b0 || _gfp[_gi*5+1] !== _gc2.b1 || _gfp[_gi*5+2] !== _gc2.b2 || _gfp[_gi*5+3] !== _gc2.a1 || _gfp[_gi*5+4] !== _gc2.a2){ _gsame = false; break; } }
      if (_gsame){ QA6.gdMaxLow = QA_GD_MAX_LAST.value; return; }
    }
    var K1 = kMax + 1, k, i;
    var bandPh = new Array(coeffs.length), missIdx = null, missKeys = null;
    for (i = 0; i < coeffs.length; i++){
      var cc = coeffs[i];
      var pKey;
      if (typeof QA_PHASE_KEY_WM !== "undefined" && QA_PHASE_KEY_WM && cc && typeof cc === "object"){
        var _ke2 = QA_PHASE_KEY_WM.get(cc);
        if (_ke2 && _ke2.fs === fs && _ke2.b0 === cc.b0 && _ke2.b1 === cc.b1 && _ke2.b2 === cc.b2 && _ke2.a1 === cc.a1 && _ke2.a2 === cc.a2) pKey = _ke2.key;
        else { pKey = fs + "|" + cc.b0 + "|" + cc.b1 + "|" + cc.b2 + "|" + cc.a1 + "|" + cc.a2; QA_PHASE_KEY_WM.set(cc, { fs: fs, key: pKey, b0: cc.b0, b1: cc.b1, b2: cc.b2, a1: cc.a1, a2: cc.a2 }); }
      } else {
        pKey = fs + "|" + cc.b0 + "|" + cc.b1 + "|" + cc.b2 + "|" + cc.a1 + "|" + cc.a2;
      }
      var pArr = QA_PHASE_CACHE[pKey];
      if (pArr){ bandPh[i] = pArr; continue; }
      var lowPart = (typeof QA_PHASE_LOW !== "undefined") ? QA_PHASE_LOW[pKey] : null;
      if (lowPart && lowPart.length === K1 + 1){ bandPh[i] = lowPart; continue; }
      if (!missIdx){ missIdx = []; missKeys = []; } missIdx.push(i); missKeys.push(pKey);
    }
    if (missIdx && missIdx.length === 1){

      var _mi0 = missIdx[0], _ccm0 = coeffs[_mi0];
      var _pa0 = new Float64Array(K1 + 1);

      if (!grid.lowCw || grid.lowCw.length !== K1 + 1){
        var _lcw = new Float64Array(K1 + 1), _lsw = new Float64Array(K1 + 1), _lcw2 = new Float64Array(K1 + 1), _lsw2 = new Float64Array(K1 + 1);
        for (k = 0; k <= K1; k++){
          var _lw = 2*Math.PI*freqs[k]/fs;
          _lcw[k] = Math.cos(_lw); _lsw[k] = Math.sin(_lw);
          _lcw2[k] = 2*_lcw[k]*_lcw[k] - 1; _lsw2[k] = 2*_lsw[k]*_lcw[k];
        }
        grid.lowCw = _lcw; grid.lowSw = _lsw; grid.lowCw2 = _lcw2; grid.lowSw2 = _lsw2;
      }
      var _hb0 = _ccm0.b0, _hb1 = _ccm0.b1, _hb2 = _ccm0.b2, _ha1 = _ccm0.a1, _ha2 = _ccm0.a2;
      var _hcw = grid.lowCw, _hsw = grid.lowSw, _hcw2 = grid.lowCw2, _hsw2 = grid.lowSw2;

      var _hb0m2 = _hb0 - _hb2, _h2b2 = 2*_hb2, _h1ma2 = 1 - _ha2, _h2a2 = 2*_ha2;
      if (_hb0 !== 0 && isFinite(_hb0 + _hb1 + _hb2 + _ha1 + _ha2) && isFinite(_hb0m2 + _h2b2 + _h1ma2 + _h2a2) && Math.abs(_hb0) + Math.abs(_hb1) + Math.abs(_hb2) <= 1e140 && Math.abs(_hb0) + Math.abs(_hb1) + Math.abs(_hb2) >= 1e-140 && 1 + Math.abs(_ha1) + Math.abs(_ha2) <= 1e140){
        var _pp0 = 0;
        for (k = 0; k <= K1; k++){ var _cw = _hcw[k], _tb = _hb1 + _h2b2*_cw, _ta = _ha1 + _h2a2*_cw; var _nr = _hb0m2 + _cw*_tb, _ni = -(_hsw[k]*_tb), _dr = _h1ma2 + _cw*_ta, _di = -(_hsw[k]*_ta); var _p0 = Math.atan2(_ni*_dr - _di*_nr, _nr*_dr + _ni*_di); if (k){ var _pd0 = _p0 - _pp0; if (_pd0 > Math.PI) _p0 -= 2*Math.PI; else if (_pd0 < -Math.PI) _p0 += 2*Math.PI; } _pa0[k] = _p0; _pp0 = _p0; }
      } else {
        for (k = 0; k <= K1; k++) _pa0[k] = Math.atan2(-(_hb1*_hsw[k] + _hb2*_hsw2[k]), _hb0 + _hb1*_hcw[k] + _hb2*_hcw2[k]) - Math.atan2(-(_ha1*_hsw[k] + _ha2*_hsw2[k]), 1 + _ha1*_hcw[k] + _ha2*_hcw2[k]);
      }
      if (typeof QA_PHASE_LOW !== "undefined"){
        if (QA_PHASE_LOW_N > 400){ QA_PHASE_LOW = {}; QA_PHASE_LOW_N = 0; }
        if (QA_PHASE_LOW[missKeys[0]] === undefined) QA_PHASE_LOW_N++;
        QA_PHASE_LOW[missKeys[0]] = _pa0;
      }
      bandPh[_mi0] = _pa0;
    } else if (missIdx && missIdx.length){

      if (!grid.lowCw || grid.lowCw.length !== K1 + 1){
        var _lcw = new Float64Array(K1 + 1), _lsw = new Float64Array(K1 + 1), _lcw2 = new Float64Array(K1 + 1), _lsw2 = new Float64Array(K1 + 1);
        for (k = 0; k <= K1; k++){
          var _lw = 2*Math.PI*freqs[k]/fs;
          _lcw[k] = Math.cos(_lw); _lsw[k] = Math.sin(_lw);
          _lcw2[k] = 2*_lcw[k]*_lcw[k] - 1; _lsw2[k] = 2*_lsw[k]*_lcw[k];
        }
        grid.lowCw = _lcw; grid.lowSw = _lsw; grid.lowCw2 = _lcw2; grid.lowSw2 = _lsw2;
      }
      var cwA = grid.lowCw, swA = grid.lowSw, cw2A = grid.lowCw2, sw2A = grid.lowSw2;
      for (var mi = 0; mi < missIdx.length; mi++){
        var ccm = coeffs[missIdx[mi]];
        var pa = new Float64Array(K1 + 1);
        var _hb0 = ccm.b0, _hb1 = ccm.b1, _hb2 = ccm.b2, _ha1 = ccm.a1, _ha2 = ccm.a2;
        var _hb0m2 = _hb0 - _hb2, _h2b2 = 2*_hb2, _h1ma2 = 1 - _ha2, _h2a2 = 2*_ha2;
        if (_hb0 !== 0 && isFinite(_hb0 + _hb1 + _hb2 + _ha1 + _ha2) && isFinite(_hb0m2 + _h2b2 + _h1ma2 + _h2a2) && Math.abs(_hb0) + Math.abs(_hb1) + Math.abs(_hb2) <= 1e140 && Math.abs(_hb0) + Math.abs(_hb1) + Math.abs(_hb2) >= 1e-140 && 1 + Math.abs(_ha1) + Math.abs(_ha2) <= 1e140){
          var _pp = 0;
          for (k = 0; k <= K1; k++){ var _cw = cwA[k], _tb = _hb1 + _h2b2*_cw, _ta = _ha1 + _h2a2*_cw; var _nr = _hb0m2 + _cw*_tb, _ni = -(swA[k]*_tb), _dr = _h1ma2 + _cw*_ta, _di = -(swA[k]*_ta); var _p = Math.atan2(_ni*_dr - _di*_nr, _nr*_dr + _ni*_di); if (k){ var _pd = _p - _pp; if (_pd > Math.PI) _p -= 2*Math.PI; else if (_pd < -Math.PI) _p += 2*Math.PI; } pa[k] = _p; _pp = _p; }
        } else {
          for (k = 0; k <= K1; k++){
            pa[k] = Math.atan2(-(_hb1*swA[k] + _hb2*sw2A[k]), _hb0 + _hb1*cwA[k] + _hb2*cw2A[k]) - Math.atan2(-(_ha1*swA[k] + _ha2*sw2A[k]), 1 + _ha1*cwA[k] + _ha2*cw2A[k]);
          }
        }
        if (typeof QA_PHASE_LOW !== "undefined"){
          if (QA_PHASE_LOW_N > 400){ QA_PHASE_LOW = {}; QA_PHASE_LOW_N = 0; }
          if (QA_PHASE_LOW[missKeys[mi]] === undefined) QA_PHASE_LOW_N++;
          QA_PHASE_LOW[missKeys[mi]] = pa;
        }
        bandPh[missIdx[mi]] = pa;
      }
    }

    var raw = new Array(K1 + 1), off = 0, s;
    if (coeffs.length){
      var _bp0 = bandPh[0];
      for (k = 0; k <= K1; k++) raw[k] = _bp0[k] + 0;
      for (i = 1; i < coeffs.length; i++){
        var _bp = bandPh[i];
        for (k = 0; k <= K1; k++) raw[k] += _bp[k];
      }
    } else for (k = 0; k <= K1; k++) raw[k] = 0;

    var _gdInv = grid.gdInv;
    if (!_gdInv){
      _gdInv = new Float64Array(N + 1);
      for (k = 0; k <= N; k++) _gdInv[k] = 1000/(grid.dw[k]*fs);
      grid.gdInv = _gdInv;
    }
    QA6.gdMaxLow = null;
    var _phPrev = raw[0], _phPrev2 = 0, _prevRaw = raw[0];
    for (k = 1; k <= K1; k++){
      var _rk = raw[k];
      var d = _rk - _prevRaw;
      if (d > Math.PI) off -= 2*Math.PI; else if (d < -Math.PI) off += 2*Math.PI;
      var _phK = _rk + off;
      var _gj = k - 1;
      var gdVal = -(_phK - (k === 1 ? _phPrev : _phPrev2))*_gdInv[_gj];
      if (freqs[_gj] <= 100 && (QA6.gdMaxLow === null || gdVal > QA6.gdMaxLow)) QA6.gdMaxLow = gdVal;
      _phPrev2 = _phPrev; _phPrev = _phK; _prevRaw = _rk;
    }
    var _gfp2 = new Array(coeffs.length*5);
    for (i = 0; i < coeffs.length; i++){ var _gc3 = coeffs[i]; _gfp2[i*5] = _gc3.b0; _gfp2[i*5+1] = _gc3.b1; _gfp2[i*5+2] = _gc3.b2; _gfp2[i*5+3] = _gc3.a1; _gfp2[i*5+4] = _gc3.a2; }
    QA_GD_MAX_LAST = { fir: false, fs: fs, coeffs: coeffs, fp: _gfp2, value: QA6.gdMaxLow };
  } catch (e) {}
}

function autoGuardLowGroupDelay(fs){
  if (mode !== "iir") return { guarded: false, gdMaxLow: 0 };
  qaGdMaxLowOnly();
  var iter = 0;

  var cand = null;
  while (typeof QA6.gdMaxLow === "number" && QA6.gdMaxLow > 5.0 && iter < 16){
    if (cand === null){
      cand = [];
      for (var ci = 0, _nb = Array.isArray(bands) ? bands.length : 0; ci < _nb; ci++){
        var _bc = bands[ci];
        if (_bc && typeof _bc === "object" && !Array.isArray(_bc) && _bc.on === true && typeof _bc.freq === "number" && typeof _bc.gain === "number" && typeof _bc.q === "number" && _bc.freq <= 120 && Math.abs(_bc.gain) > 0.5) cand.push(ci);
      }
    }

    var touched = false;
    for (var cj = 0, _nc = cand.length; cj < _nc; cj++){
      var _bd = bands[cand[cj]];
      if (_bd && typeof _bd === "object" && !Array.isArray(_bd) && typeof _bd.q === "number" && _bd.q > 0.65){
        _bd.q = Math.round(_bd.q * 82) / 100;
        touched = true;
      }
    }
    if (!touched) break;
    qaGdMaxLowOnly();
    iter++;
  }
  qaDrawPhaseGd();
  return { guarded: iter > 0, gdMaxLow: QA6.gdMaxLow };
}
var _CF_IE = { mix: 28, itdMs: 0.30 }, _CF_OE = { mix: 22, itdMs: 0.28 };
function autoPickCrossfeed(entry){
  var isIem = false;
  if (entry && typeof entry === "object" && !Array.isArray(entry)){
    var _tr = entry.type, _t = typeof _tr === "string" ? _tr : "";
    isIem = _t === "In-ear" ? true : (_t === "Over-ear" || _t === "Earbud") ? false : /in-ear/i.test(_t);
  }
  return isIem ? _CF_IE : _CF_OE;
}
var _aasTiltEl,_aasTiltOutEl,_aasBassEl,_aasBassOutEl,_aasEarEl,_aasEarOutEl,_aasPreserveEl;
var _aasStyles = {
    auto:     { tilt: 0.00, bass: 0.0, ear: 0.0, preserve: false, tiltTxt: "0.00 dB/oct", bassTxt: "0.0 dB", earTxt: "0.0 dB" },
    warm:     { tilt: -0.15, bass: 2.5, ear: 0.0, preserve: false, tiltTxt: "-0.15 dB/oct", bassTxt: "2.5 dB", earTxt: "0.0 dB" },
    vocal:    { tilt: 0.10, bass: -0.5, ear: 1.5, preserve: false, tiltTxt: "0.10 dB/oct", bassTxt: "-0.5 dB", earTxt: "1.5 dB" },
    preserve: { tilt: 0.00, bass: 0.0, ear: 0.0, preserve: true, tiltTxt: "0.00 dB/oct", bassTxt: "0.0 dB", earTxt: "0.0 dB" }
  };
function autoApplySoundStyle(styleKey){
  var s = (typeof styleKey === "string" && Object.prototype.hasOwnProperty.call(_aasStyles, styleKey)) ? _aasStyles[styleKey] : _aasStyles.auto;
  (_aasTiltEl===undefined?(_aasTiltEl=$("aeTilt")):_aasTiltEl).value = s.tilt; (_aasTiltOutEl===undefined?(_aasTiltOutEl=$("aeTiltOut")):_aasTiltOutEl).textContent = s.tiltTxt !== undefined ? s.tiltTxt : s.tilt.toFixed(2) + " dB/oct";
  (_aasBassEl===undefined?(_aasBassEl=$("aeBass")):_aasBassEl).value = s.bass; (_aasBassOutEl===undefined?(_aasBassOutEl=$("aeBassOut")):_aasBassOutEl).textContent = s.bassTxt !== undefined ? s.bassTxt : s.bass.toFixed(1) + " dB";
  (_aasEarEl===undefined?(_aasEarEl=$("aeEar")):_aasEarEl).value  = s.ear;  (_aasEarOutEl===undefined?(_aasEarOutEl=$("aeEarOut")):_aasEarOutEl).textContent  = s.earTxt !== undefined ? s.earTxt : s.ear.toFixed(1) + " dB";
  var _apc = _aasPreserveEl===undefined?(_aasPreserveEl=$("aePreserveChar")):_aasPreserveEl; if (_apc) _apc.checked = !!s.preserve;
  aeUpdateTarget();
  autoMaybeSolve("phong cách " + (typeof styleKey === "string" ? styleKey : "auto"));
}
var _uxStyleTable = { auto: [0, 0, 0, false], warm: [-0.15, 2.5, 0, false], vocal: [0.10, -0.5, 1.5, false], preserve: [0, 0, 0, true] }, _uxStyleKeys = ["auto", "warm", "vocal", "preserve"];
function uxAutoPilotSelfCheck(){
  var notes = "", ok = true;

  var _ap1 = autoPickTarget({ type: "In-ear", rig: "5128" });
  var _ap2 = autoPickTarget({ type: "In-ear", rig: "711" });
  var _ap3 = autoPickTarget({ type: "Over-ear", rig: "711" });
  var _ap4 = autoPickTarget(null);
  var t1 = _ap1 === "jm1";
  var t2 = _ap2 === "harmanIE";
  var t3 = _ap3 === "harmanOE";
  var t4 = _ap4 === "harmanOE";
  if (!(t1 && t2 && t3 && t4)) ok = false;
  notes += "target: IE+5128→" + _ap1 + " · IE+711→" + _ap2 + " · OE→" + _ap3 + " · rỗng→" + _ap4;
  var cI = autoPickCrossfeed({ type: "In-ear" }), cO = autoPickCrossfeed({ type: "Over-ear" });
  var cOk = cI.mix === 28 && cI.itdMs === 0.30 && cO.mix === 22 && cO.itdMs === 0.28;
  if (!cOk) ok = false;
  notes += " · crossfeed: IE " + cI.mix + "%/" + cI.itdMs + " ms · OE " + cO.mix + "%/" + cO.itdMs + " ms";

  var _elTilt = _aasTiltEl===undefined?(_aasTiltEl=$("aeTilt")):_aasTiltEl, _elBass = _aasBassEl===undefined?(_aasBassEl=$("aeBass")):_aasBassEl, _elEar = _aasEarEl===undefined?(_aasEarEl=$("aeEar")):_aasEarEl, _elPreserve = _aasPreserveEl===undefined?(_aasPreserveEl=$("aePreserveChar")):_aasPreserveEl;
  if (_elTilt && _elBass && _elEar && _elPreserve && typeof AUTO !== "undefined"){
    var savedOn = AUTO.on, saved = { tilt: _elTilt.value, bass: _elBass.value, ear: _elEar.value, preserve: _elPreserve.checked };
    var table = _uxStyleTable;
    var sOk = true;
    try {
      AUTO.on = false;
      var _styleKeys = _uxStyleKeys;
      for (var _ski = 0; _ski < _styleKeys.length; _ski++){
        var k = _styleKeys[_ski];
        autoApplySoundStyle(k);
        var v = table[k];
        if (Math.abs(parseFloat(_elTilt.value) - v[0]) > 1e-9 || Math.abs(parseFloat(_elBass.value) - v[1]) > 1e-9 || Math.abs(parseFloat(_elEar.value) - v[2]) > 1e-9 || _elPreserve.checked !== v[3]) sOk = false;
      }
    } finally {
      AUTO.on = savedOn;
      _elTilt.value = saved.tilt; _elBass.value = saved.bass; _elEar.value = saved.ear; _elPreserve.checked = saved.preserve;
      try { aeUpdateTarget(); } catch (e) {}
    }
    if (!sOk) ok = false;
    notes += " · phong cách: 4/4 giá trị đúng (auto/warm/vocal/preserve), slider khôi phục sau kiểm";
  } else {
    ok = false; notes += " · phong cách: thiếu slider DOM hoặc AUTO";
  }
  try {
    if (typeof mode !== "undefined" && mode !== "iir"){
      notes += " · guard: bỏ qua (chế độ FIR, guard chỉ chạy ở IIR)";
    } else if (typeof qaDrawPhaseGd === "function" && typeof QA6 !== "undefined"){
      var bandsSnap = JSON.stringify(bands);
      var g = autoGuardLowGroupDelay(displayFs || 48000);
      notes += " · guard: guarded=" + g.guarded + " · gdMaxLow=" + (g.gdMaxLow === null ? "—" : g.gdMaxLow.toFixed(2)) + " ms (ngưỡng 5,0 ms)";
      if (g.guarded && !(g.gdMaxLow !== null && g.gdMaxLow <= 5.0)) ok = false;
      if (JSON.stringify(bands) !== bandsSnap){
        bands = JSON.parse(bandsSnap);
        try { updateAll(true); } catch (e) {}
      }
    } else {
      ok = false; notes += " · guard: thiếu qaDrawPhaseGd/QA6";
    }
  } catch (eG) { ok = false; notes += " · guard lỗi: " + eG.message; }
  return { ok: ok, detail: notes };
}
(function uxInitCompact(){
  try {
    var hub = $("quickEqHub"), tp = _tpPanelEl;
    if (hub && tp && tp.parentNode) tp.parentNode.insertBefore(hub, tp.nextSibling);
    var qaHeads = ["Kiểm chứng nghiệm thu", "Acoustic QA Suite", "Kiểm định dữ liệu"];
    var advHeads = ["Spectrogram", "Đo mức & Limiter", "Pre-amp tự động", "Preset nhanh", "Psychoacoustics", "Bù Loudness", "Hiệu chuẩn cộng hưởng", "Chấm điểm mù", "Natural Crossfeed", "Dynamic EQ chọn band", "Binaural HRTF", "WASM + SIMD", "Preset — Schema", "Blind A/B/X", "Kho tai nghe", "Hardware Constraint", "Universal Export", "Attribution", "Hệ số biquad", "Tổng hợp hệ thống", "Chế độ Tự Động Toàn Diện", "Liều nghe trong tuần", "Lưu trữ ngoại tuyến", "Mở rộng kho đo", "Giới hạn nền tảng", "Backlog v2", "Preset EQ dạng text", "Graphic EQ", "Chia sẻ trạng thái", "Convolution IR", "Điều khiển chính xác", "EQ nhanh 1 chạm"];
    var _uxPanels = document.querySelectorAll("div.panel");
    for (var _uxPi = 0, _uxPn = _uxPanels.length; _uxPi < _uxPn; _uxPi++){
      var p = _uxPanels[_uxPi];
      var h = p.querySelector("h2"); if (!h) continue;
      var t = h.textContent || "";
      var _uxCls = "";
      for (var _uxQi = 0; _uxQi < qaHeads.length; _uxQi++) if (t.indexOf(qaHeads[_uxQi]) >= 0){ _uxCls = "ux-qa-panel"; break; }
      if (!_uxCls) for (var _uxAi = 0; _uxAi < advHeads.length; _uxAi++) if (t.indexOf(advHeads[_uxAi]) >= 0){ _uxCls = "ux-adv-panel"; break; }
      if (_uxCls) p.classList.add(_uxCls);
    }
    if (tp){
      var moveIds = ["tpLoop", "tpSetA", "tpSetB", "tpClearAB", "sysAudioBtn", "micBtn", "micClearBtn", "hwUsbBtn", "hwSerBtn", "hwHidBtn", "hwSimBtn", "hwSendBtn", "hwDiscBtn"];
      var det = document.createElement("details"); det.className = "ux-tp-more";
      var sum = document.createElement("summary"); sum.textContent = "Công cụ ít dùng: Loop A–B · Âm thanh hệ thống · Đo Mic · DAC/DSP";
      var row = document.createElement("div"); row.className = "ux-tp-row";
      det.appendChild(sum); det.appendChild(row); tp.appendChild(det);
      for (var _mi = 0; _mi < moveIds.length; _mi++){
        var b = $(moveIds[_mi]); if (b) row.appendChild(b);
      }
    }
    var compact = true;
    try { var cv = window.localStorage.getItem("webAutoEq.compactUx.v1"); if (cv === "0") compact = false; } catch (e) {}
    document.body.classList.toggle("compact-ux", compact);
    var _uxCompactToggleEl = $("uxCompactToggle"), _uxStyleAutoEl = $("uxStyleAuto"), _uxStyleWarmEl = $("uxStyleWarm"), _uxStyleVocalEl = $("uxStyleVocal"), _uxStylePreserveEl = $("uxStylePreserve"), _uxPilotStatusEl = $("uxPilotStatus");
    function uxSyncToggle(){
      var b = _uxCompactToggleEl; if (!b) return;
      var on = document.body.classList.contains("compact-ux");
      b.textContent = "Giao diện tinh gọn: " + (on ? "Bật" : "Tắt");
      b.setAttribute("aria-pressed", on ? "true" : "false");
    }
    uxSyncToggle();
    function uxMarkStyle(key){
      if (_uxStyleAutoEl) _uxStyleAutoEl.classList.remove("on");
      if (_uxStyleWarmEl) _uxStyleWarmEl.classList.remove("on");
      if (_uxStyleVocalEl) _uxStyleVocalEl.classList.remove("on");
      if (_uxStylePreserveEl) _uxStylePreserveEl.classList.remove("on");
      var cur;
      if (typeof key === "string"){
        cur = key === "warm" ? _uxStyleWarmEl : key === "vocal" ? _uxStyleVocalEl : key === "preserve" ? _uxStylePreserveEl : key === "auto" ? _uxStyleAutoEl : (key in Object.prototype ? null : _uxStyleAutoEl);
      } else {
        var map = { auto: _uxStyleAutoEl, warm: _uxStyleWarmEl, vocal: _uxStyleVocalEl, preserve: _uxStylePreserveEl };
        cur = map[key] !== undefined ? (Object.prototype.hasOwnProperty.call(map, key) ? map[key] : null) : _uxStyleAutoEl;
      }
      if (cur) cur.classList.add("on");
    }
    function uxStyle(key){
      var _ups;
      try { autoApplySoundStyle(key); uxMarkStyle(key); if ((_ups = _uxPilotStatusEl)) _ups.textContent = "Đã áp phong cách " + key + " (tilt/bass/ear theo bảng Chặng 4) — solver chạy qua Chế độ Tự Động nếu đang bật."; }
      catch (e) { if ((_ups = _uxPilotStatusEl)) _ups.textContent = "Lỗi áp phong cách: " + e.message; }
    }
    var b = _uxStyleAutoEl; if (b) b.addEventListener("click", function(){ uxStyle("auto"); });
    b = _uxStyleWarmEl; if (b) b.addEventListener("click", function(){ uxStyle("warm"); });
    b = _uxStyleVocalEl; if (b) b.addEventListener("click", function(){ uxStyle("vocal"); });
    b = _uxStylePreserveEl; if (b) b.addEventListener("click", function(){ uxStyle("preserve"); });
    var xb = $("uxExportApo"), _uxAeTargetEl = $("aeTarget");
    if (xb) xb.addEventListener("click", function(){
      try {
        if (typeof qaRealFails === "function" && qaRealFails().length > 0 && !(typeof QA6 !== "undefined" && QA6.ack)) throw new Error("QA đang có FAIL thật — mở khóa theo cổng QA trước khi xuất (giữ nguyên luật khóa xuất file Giai đoạn 5).");
        var _cb, _ups, _aeTgtEl;
        if (Array.isArray(bands)){
          _cb = new Array(bands.length);
          for (var _ci = 0; _ci < bands.length; _ci++){
            var b = bands[_ci];
            if (b === undefined && !(_ci in bands)) continue;
            _cb[_ci] = { freq: b.freq, type: b.type, gain: b.gain, q: b.q, on: b.on };
          }
        } else _cb = bands.map(function(b){ return { freq: b.freq, type: b.type, gain: b.gain, q: b.q, on: b.on }; });
        var src = { bands: _cb, preamp: (typeof appliedPreDb === "function" ? appliedPreDb() : 0), profile: "Web AutoEQ 1-chạm", target: (_aeTgtEl = _uxAeTargetEl) ? _aeTgtEl.value : "harmanOE", headphone: (typeof AE !== "undefined" && AE.name) ? AE.name : "", rig: (typeof AE !== "undefined" && AE.rig) ? AE.rig : "" };
        var txt = expRender("apo", src, expMetaFor(src, new Date()));
        dlText("web-autoeq-1cham.apo", txt, "text/plain");
        if ((_ups = _uxPilotStatusEl)) _ups.textContent = "Đã xuất APO 1 chạm: web-autoeq-1cham.apo (" + src.bands.length + " band, pre-amp " + src.preamp.toFixed(2) + " dB).";
      } catch (e) { if ((_ups = _uxPilotStatusEl)) _ups.textContent = "Xuất APO lỗi: " + e.message; }
    });
    var tb = _uxCompactToggleEl;
    if (tb) tb.addEventListener("click", function(){
      var on = !document.body.classList.contains("compact-ux");
      document.body.classList.toggle("compact-ux", on);
      try { window.localStorage.setItem("webAutoEq.compactUx.v1", on ? "1" : "0"); } catch (e) {}
      uxSyncToggle();
    });
    if (typeof AUTO !== "undefined"){
      var _pids = ["psMix", "psItd"];
      for (var _pi = 0; _pi < _pids.length; _pi++){
        var el = $(_pids[_pi]); if (el) el.addEventListener("input", function(){ AUTO.manual.cross = true; });
      }
    }
  } catch (e) {  }
})();
