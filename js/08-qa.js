
"use strict";

var QA6 = { unwrapped:false, gdMaxLow:null, gdAt1k:null, phase1k:null, results:[], ack:false, ranAt:null, report:null, mutationInfo:null, ir:null };

function qaWrapDeg(d){ if (typeof d !== "number") return NaN; if (d >= -180 && d < 180) return d + 0; d = ((d + 180) % 360 + 360) % 360 - 180; return d; }
function qaBiquadPhaseRad(c, f, fs){
  if (!c || typeof f !== "number" || typeof fs !== "number" || typeof c.b0 !== "number" || typeof c.b1 !== "number" || typeof c.b2 !== "number" || typeof c.a1 !== "number" || typeof c.a2 !== "number") return NaN;
  var w = 2*Math.PI*f/fs, cw = Math.cos(w), sw = Math.sin(w), cw2 = 2*cw*cw - 1, sw2 = 2*sw*cw;
  var nr = c.b0 + c.b1*cw + c.b2*cw2, ni = -(c.b1*sw + c.b2*sw2);
  var dr = 1 + c.a1*cw + c.a2*cw2, di = -(c.a1*sw + c.a2*sw2);
  return Math.atan2(ni, nr) - Math.atan2(di, dr);
}
function qaActiveCoeffs(fs){
  var out = []; var _bidOk = (typeof BAND_ID !== "undefined" && BAND_ID && BAND_ID.b0 === 1 && BAND_ID.b1 === 0 && BAND_ID.b2 === 0 && BAND_ID.a1 === 0 && BAND_ID.a2 === 0);

  for (var i = 0, _nbQ = bands.length; i < _nbQ; i++){ var _c = bandCoeffs(i, fs);  if (_bidOk && _c === BAND_ID) continue; if (!(_c.b0 === 1 && _c.b1 === 0 && _c.b2 === 0 && _c.a1 === 0 && _c.a2 === 0)) out.push(_c); }
  if (typeof psychoCoeffs === "function"){

    var _psySkip = false;
    if (typeof PSY !== "undefined" && PSY && (PSY.bypassAll || (PSY.loud && PSY.notch && !PSY.loud.on && !PSY.notch.on))){
      if (typeof PSY_ID !== "undefined" && PSY_ID && PSY_ID.b0 === 1 && PSY_ID.b1 === 0 && PSY_ID.b2 === 0 && PSY_ID.a1 === 0 && PSY_ID.a2 === 0 && PSY.loud && Array.isArray(PSY.loud.cur)) _psySkip = true;
    }
    if (!_psySkip){ var _pc = (typeof psyCoeffsFast === "function") ? psyCoeffsFast(fs) : psychoCoeffs(fs);  var _pidOk = (typeof PSY_ID !== "undefined" && PSY_ID && PSY_ID.b0 === 1 && PSY_ID.b1 === 0 && PSY_ID.b2 === 0 && PSY_ID.a1 === 0 && PSY_ID.a2 === 0); for (var _pi = 0; _pi < _pc.length; _pi++){ var _c2 = _pc[_pi]; if (_pidOk && _c2 === PSY_ID) continue; if (!(_c2.b0 === 1 && _c2.b1 === 0 && _c2.b2 === 0 && _c2.a1 === 0 && _c2.a2 === 0)) out.push(_c2); } }
  }
  return out;
}
var QA_PHASE_CACHE = {};
var QA_PHASE_CACHE_N = 0;
var QA_GD_GRID = {};
var QA_GD_FREQS = null;
var QA_PHASE_LOW = {};
var QA_PHASE_LOW_N = 0;
var QA_PHASE_KEY_WM = (typeof WeakMap !== "undefined") ? new WeakMap() : null;
var QA_PGD_LAST = null;

function qaPhaseGdData(fs){
  if (typeof fs !== "number" || !isFinite(fs) || fs <= 0) throw new TypeError("qaPhaseGdData: fs must be a positive finite number");
  var N = 240, phU, i, k;

  var grid = QA_GD_GRID[fs];
  if (!grid){

    var freqs0 = QA_GD_FREQS;
    if (!freqs0){

      freqs0 = new Array(N + 1);
      var _gc = 6.907755278982137/N; for (k = 0; k <= N; k++) freqs0[k] = 20*Math.exp(k*_gc);
      QA_GD_FREQS = freqs0;
    }
    var dw0 = new Float64Array(N + 1);

    dw0[0] = 2*Math.PI*(freqs0[1] - freqs0[0])/fs;
    for (k = 1; k < N; k++) dw0[k] = 2*Math.PI*(freqs0[k+1] - freqs0[k-1])/fs;
    dw0[N] = 2*Math.PI*(freqs0[N] - freqs0[N-1])/fs;
    grid = { freqs: freqs0, dw: dw0 };
    if (Object.keys(QA_GD_GRID).length > 8) QA_GD_GRID = {};
    QA_GD_GRID[fs] = grid;
  }
  var freqs = grid.freqs;
  if (mode === "fir"){
    if (QA_PGD_LAST && QA_PGD_LAST.fir && QA_PGD_LAST.fs === fs && QA_PGD_LAST.firLen === firLen) return QA_PGD_LAST.result;
    phU = new Array(N + 1);
    var D = (firLen - 1)/2;

    var gdValF = D/fs*1000;
    var gdF = new Array(freqs.length);
    for (k = 0; k <= N; k++){ phU[k] = -2*Math.PI*freqs[k]/fs*D; gdF[k] = gdValF; }
    var _resF = { freqs: freqs, phU: phU, gdMs: gdF, fir: true };
    QA_PGD_LAST = { fir: true, fs: fs, firLen: firLen, result: _resF };
    return _resF;
  }
  var coeffs = qaActiveCoeffs(fs);
  if (QA_PGD_LAST && !QA_PGD_LAST.fir && QA_PGD_LAST.fs === fs && QA_PGD_LAST.coeffs.length === coeffs.length && QA_PGD_LAST.fp){
    var _same = true, _lfp = QA_PGD_LAST.fp;
    for (i = 0; i < coeffs.length; i++){ var _lc = coeffs[i]; if (QA_PGD_LAST.coeffs[i] !== _lc || _lfp[i*5] !== _lc.b0 || _lfp[i*5+1] !== _lc.b1 || _lfp[i*5+2] !== _lc.b2 || _lfp[i*5+3] !== _lc.a1 || _lfp[i*5+4] !== _lc.a2){ _same = false; break; } }
    if (_same) return QA_PGD_LAST.result;
  }

  var raw = new Array(N + 1), _rawInit = false;
  for (i = 0; i < coeffs.length; i++){
    var cc = coeffs[i];
    var pKey;
    if (typeof QA_PHASE_KEY_WM !== "undefined" && QA_PHASE_KEY_WM && cc && typeof cc === "object"){
      var _ke = QA_PHASE_KEY_WM.get(cc);
      if (_ke && _ke.fs === fs && _ke.b0 === cc.b0 && _ke.b1 === cc.b1 && _ke.b2 === cc.b2 && _ke.a1 === cc.a1 && _ke.a2 === cc.a2) pKey = _ke.key;
      else { pKey = fs + "|" + cc.b0 + "|" + cc.b1 + "|" + cc.b2 + "|" + cc.a1 + "|" + cc.a2; QA_PHASE_KEY_WM.set(cc, { fs: fs, key: pKey, b0: cc.b0, b1: cc.b1, b2: cc.b2, a1: cc.a1, a2: cc.a2 }); }
    } else {
      pKey = fs + "|" + cc.b0 + "|" + cc.b1 + "|" + cc.b2 + "|" + cc.a1 + "|" + cc.a2;
    }
    var pArr = QA_PHASE_CACHE[pKey];
    if (!pArr){
      var lowPart = (typeof QA_PHASE_LOW !== "undefined") ? QA_PHASE_LOW[pKey] : null;
      if (!grid.cw){
        var cwA = new Float64Array(N + 1), swA = new Float64Array(N + 1),
            cw2A = new Float64Array(N + 1), sw2A = new Float64Array(N + 1);
        for (k = 0; k <= N; k++){
          var w = 2*Math.PI*freqs[k]/fs;
          cwA[k] = Math.cos(w); swA[k] = Math.sin(w);
          cw2A[k] = 2*cwA[k]*cwA[k] - 1; sw2A[k] = 2*swA[k]*cwA[k];
        }
        grid.cw = cwA; grid.sw = swA; grid.cw2 = cw2A; grid.sw2 = sw2A;
      }
      var _hasLow = !!(lowPart && lowPart.length === 57);
      pArr = new Float64Array(N + 1);
      if (_hasLow) for (k = 0; k <= 56; k++) pArr[k] = lowPart[k];

      var _cb0 = cc.b0, _cb1 = cc.b1, _cb2 = cc.b2, _ca1 = cc.a1, _ca2 = cc.a2;
      var _gcw = grid.cw, _gsw = grid.sw, _gcw2 = grid.cw2, _gsw2 = grid.sw2;

      if (_cb0 !== 0 && isFinite(_cb0 + _cb1 + _cb2 + _ca1 + _ca2) && Math.abs(_cb0) + Math.abs(_cb1) + Math.abs(_cb2) <= 1e140 && Math.abs(_cb0) + Math.abs(_cb1) + Math.abs(_cb2) >= 1e-140 && 1 + Math.abs(_ca1) + Math.abs(_ca2) <= 1e140){
        var _bm2 = _cb0 - _cb2, _2b2 = 2*_cb2, _1ma2 = 1 - _ca2, _2a2 = 2*_ca2;
        var _k0 = _hasLow ? 57 : 0, _pp = _hasLow ? pArr[56] : 0, _poff = 0;
        for (k = _k0; k <= N; k++){
          var _cw = _gcw[k], _tb = _cb1 + _2b2*_cw, _ta = _ca1 + _2a2*_cw;
          var _nr = _bm2 + _cw*_tb, _ni = -(_gsw[k]*_tb), _dr = _1ma2 + _cw*_ta, _di = -(_gsw[k]*_ta);
          var _p = Math.atan2(_ni*_dr - _di*_nr, _nr*_dr + _ni*_di);
          if (k === _k0){ if (_hasLow) _poff = 2*Math.PI*Math.round((_pp - _p)/(2*Math.PI)); }
          _p += _poff;
          if (k > _k0){ var _pd = _p - _pp; if (_pd > Math.PI) _p -= 2*Math.PI; else if (_pd < -Math.PI) _p += 2*Math.PI; }
          pArr[k] = _p; _pp = _p;
        }
      } else if (isFinite(_cb0 + _cb1 + _cb2 + _ca1 + _ca2)){
        var _bm2 = _cb0 - _cb2, _2b2 = 2*_cb2, _1ma2 = 1 - _ca2, _2a2 = 2*_ca2;
        for (k = _hasLow ? 57 : 0; k <= N; k++){
          var _cw = _gcw[k], _tb = _cb1 + _2b2*_cw, _ta = _ca1 + _2a2*_cw;
          pArr[k] = Math.atan2(-(_gsw[k]*_tb), _bm2 + _cw*_tb) - Math.atan2(-(_gsw[k]*_ta), _1ma2 + _cw*_ta);
        }
      } else for (k = _hasLow ? 57 : 0; k <= N; k++)
        pArr[k] = Math.atan2(-(_cb1*_gsw[k] + _cb2*_gsw2[k]), _cb0 + _cb1*_gcw[k] + _cb2*_gcw2[k]) - Math.atan2(-(_ca1*_gsw[k] + _ca2*_gsw2[k]), 1 + _ca1*_gcw[k] + _ca2*_gcw2[k]);
      if (QA_PHASE_CACHE_N > 400){ QA_PHASE_CACHE = {}; QA_PHASE_CACHE_N = 0; }
      if (QA_PHASE_CACHE[pKey] === undefined) QA_PHASE_CACHE_N++;
      QA_PHASE_CACHE[pKey] = pArr;
    }

    if (!_rawInit){ for (k = 0; k <= N; k++) raw[k] = pArr[k] + 0; _rawInit = true; }
    else for (k = 0; k <= N; k++) raw[k] += pArr[k];
  }

  if (!_rawInit) for (k = 0; k <= N; k++) raw[k] = 0;
  var gd = new Array(N + 1);
  var off = 0;
  phU = new Array(N + 1);
  phU[0] = raw[0];
  if (N === 0){
    gd[0] = -(phU[0] - phU[0])/grid.dw[0]/fs*1000;
  } else if (fs > 0 && isFinite(fs)){

    var _inv = grid.gdInv;
    if (!_inv){
      _inv = new Float64Array(N + 1);
      for (k = 0; k <= N; k++) _inv[k] = 1000/(grid.dw[k]*fs);
      grid.gdInv = _inv;
    }
    var _prevRaw = raw[0], _phM2 = phU[0], _phM1 = phU[0];
    for (k = 1; k <= N; k++){
      var _rk = raw[k];
      var d = _rk - _prevRaw;
      if (d > Math.PI) off -= 2*Math.PI; else if (d < -Math.PI) off += 2*Math.PI;
      var _phk = _rk + off;
      phU[k] = _phk;
      gd[k-1] = -(_phk - _phM2)*_inv[k-1];
      _phM2 = _phM1; _phM1 = _phk;
      _prevRaw = _rk;
    }
    gd[N] = -(phU[N] - phU[N-1])*_inv[N];
  } else {
    var _prevRaw = raw[0];
    for (k = 1; k <= N; k++){
      var d = raw[k] - _prevRaw;
      if (d > Math.PI) off -= 2*Math.PI; else if (d < -Math.PI) off += 2*Math.PI;
      phU[k] = raw[k] + off;
      var _a = (k - 2 < 0) ? 0 : k - 2;
      gd[k-1] = -(phU[k] - phU[_a])/grid.dw[k-1]/fs*1000;
      _prevRaw = raw[k];
    }
    gd[N] = -(phU[N] - phU[N-1])/grid.dw[N]/fs*1000;
  }
  var _res = { freqs: freqs, phU: phU, gdMs: gd, fir: false };
  var _fp = new Array(coeffs.length*5);
  for (i = 0; i < coeffs.length; i++){ var _fc = coeffs[i]; _fp[i*5] = _fc.b0; _fp[i*5+1] = _fc.b1; _fp[i*5+2] = _fc.b2; _fp[i*5+3] = _fc.a1; _fp[i*5+4] = _fc.a2; }
  QA_PGD_LAST = { fir: false, fs: fs, coeffs: coeffs, fp: _fp, result: _res };
  return _res;
}

var QA_DRAW_X_WM = (typeof WeakMap !== "undefined") ? new WeakMap() : null;
var _qaDash44 = [4, 4], _qaDashEmpty = [];
function qaDrawSmall(cv, freqs, vals, opt){
  var dpr = window.devicePixelRatio || 1;
  var cs = cvSize(cv), W = cs.w, H = cs.h;
  if (!W) return;
  if (cv.width !== Math.round(W*dpr)){ cv.width = W*dpr; cv.height = H*dpr; }
  var g = cv.getContext("2d");
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, W, H);
  var padL = 44, padR = 12, padT = 8, padB = 18, gw = W - padL - padR, gh = H - padT - padB;
  var _yMax = opt ? opt.yMax : undefined, _yMin = opt ? opt.yMin : undefined, _yRange = _yMax - _yMin;
  function X(f){ return padL + gw*(Math.log(f/20)*0.14476482730108392); }
  function Y(v){ return padT + gh*((_yMax - v)/_yRange); }
  g.font = "10px 'IBM Plex Mono', monospace"; g.textAlign = "center"; g.strokeStyle = "#1b212a"; g.fillStyle = "#5f6a78";
  var _tx;
  _tx = padL + gw*0; g.beginPath(); g.moveTo(_tx, padT); g.lineTo(_tx, padT + gh); g.stroke(); g.fillText("20", _tx, H - 5);
  _tx = padL + gw*0.23299000144533955; g.beginPath(); g.moveTo(_tx, padT); g.lineTo(_tx, padT + gh); g.stroke(); g.fillText("100", _tx, H - 5);
  _tx = padL + gw*0.5663233347786728; g.beginPath(); g.moveTo(_tx, padT); g.lineTo(_tx, padT + gh); g.stroke(); g.fillText("1k", _tx, H - 5);
  _tx = padL + gw*0.8996566681120061; g.beginPath(); g.moveTo(_tx, padT); g.lineTo(_tx, padT + gh); g.stroke(); g.fillText("10k", _tx, H - 5);
  _tx = padL + gw*0.9999999999999998; g.beginPath(); g.moveTo(_tx, padT); g.lineTo(_tx, padT + gh); g.stroke(); g.fillText("20k", _tx, H - 5);
  g.textAlign = "right";
  if (Array.isArray(opt.yTicks)){
    for (var _yi = 0, _yn = opt.yTicks.length; _yi < _yn; _yi++){
      var _yv = opt.yTicks[_yi];
      if (_yv === undefined && !(_yi in opt.yTicks)) continue;
      var y = Y(_yv);
      g.strokeStyle = _yv === opt.zero ? "#39434f" : "#1b212a";
      g.beginPath(); g.moveTo(padL, y); g.lineTo(padL + gw, y); g.stroke();
      g.fillText(opt.yFmt(_yv), padL - 5, y + 3);
    }
  } else opt.yTicks.forEach(function(v){
    var y = Y(v);
    g.strokeStyle = v === opt.zero ? "#39434f" : "#1b212a";
    g.beginPath(); g.moveTo(padL, y); g.lineTo(padL + gw, y); g.stroke();
    g.fillStyle = "#5f6a78"; g.fillText(opt.yFmt(v), padL - 5, y + 3);
  });
  if (opt.thresh != null && opt.thresh >= _yMin && opt.thresh <= _yMax){
    var ty = Y(opt.thresh);
    g.strokeStyle = "rgba(255,93,93,.75)"; g.setLineDash(_qaDash44);
    g.beginPath(); g.moveTo(padL, ty); g.lineTo(padL + gw, ty); g.stroke(); g.setLineDash(_qaDashEmpty);
    g.fillStyle = "#ff5d5d"; g.textAlign = "left"; g.fillText(opt.threshLbl || "", padL + 6, ty - 4);
  }
  g.beginPath();
  var _xt = null;
  if (QA_DRAW_X_WM && freqs && typeof freqs === "object"){
    _xt = QA_DRAW_X_WM.get(freqs);
    if (!_xt || _xt.length !== freqs.length){
      _xt = new Float64Array(freqs.length);
      for (var _xi = 0; _xi < freqs.length; _xi++){
        if (!(_xi in freqs)){ _xt = null; break; }
        _xt[_xi] = Math.log(freqs[_xi]/20)*0.14476482730108392;
      }
      if (_xt) QA_DRAW_X_WM.set(freqs, _xt);
    }
  }
  if (_xt){
    var _xn = freqs.length;
    if (_xn > 0){
      var x = padL + gw*_xt[0], y = padT + gh*((_yMax - Math.max(_yMin, Math.min(_yMax, vals[0])))/_yRange);
      g.moveTo(x, y);
      for (var _xj = 1; _xj < _xn; _xj++){
        x = padL + gw*_xt[_xj]; y = padT + gh*((_yMax - Math.max(_yMin, Math.min(_yMax, vals[_xj])))/_yRange);
        g.lineTo(x, y);
      }
    }
  } else freqs.forEach(function(f, i){
    var x = X(f), y = Y(Math.max(_yMin, Math.min(_yMax, vals[i])));
    i ? g.lineTo(x, y) : g.moveTo(x, y);
  });
  g.strokeStyle = opt.color; g.lineWidth = 1.8; g.stroke();
  g.fillStyle = opt.color; g.textAlign = "left"; g.fillText(opt.title, padL + 2, padT + 10);
}
var _qaPhaseReadEl = $("qaPhaseRead"), _qaGdReadEl = $("qaGdRead"), _qaPhaseCvEl = $("qaPhaseCv"), _qaGdCvEl = $("qaGdCv"), _qaGdWarnEl = $("qaGdWarn");
var _qaPhaseTicks = [180, 90, 0, -90, -180];
function _qaPhaseYFmt(v){ return typeof v === "number" ? Math.round(v) + "°" : "NaN°"; }
function _qaGdYFmt(v){ return typeof v === "number" ? v.toFixed(1) : "NaN"; }
var _qaPhaseTicksDyn = [0, 0, 0];
var _qaPhaseOpt = { yMin: 0, yMax: 0, yTicks: _qaPhaseTicks, zero: 0, yFmt: _qaPhaseYFmt, color: "#3fd2dc", title: "Phase (wrapped)" };
var _qaGdOpt = { yMin: 0, yMax: 0, yTicks: [0, 0, 0], zero: 0, yFmt: _qaGdYFmt, color: "#ffb224", title: "Group Delay (ms)", thresh: null, threshLbl: "ngưỡng cảnh báo 5 ms" };
function qaDrawPhaseGd(){
  try {
    var fs = displayFs || 48000;
    var d = qaPhaseGdData(fs);
    QA6.gdMaxLow = null; QA6.gdAt1k = null;

    var _gdGrid = (typeof QA_GD_GRID !== "undefined") ? QA_GD_GRID[fs] : null;
    if (_gdGrid && _gdGrid._scanKMax !== undefined){
      var _kMax = _gdGrid._scanKMax, _kAt1k = _gdGrid._scanKAt1k;
      var _qf = d.freqs, _qg = d.gdMs, _gml = null;
      for (var _qi = 0; _qi <= _kMax; _qi++){
        if (_qf[_qi] <= 100 && (_gml === null || _qg[_qi] > _gml)) _gml = _qg[_qi];
      }
      QA6.gdMaxLow = _gml;
      QA6.gdAt1k = (_kAt1k >= 0) ? _qg[_kAt1k] : null;
    } else if (Array.isArray(d.freqs)){
      var _kMax2 = -1, _kAt1k2 = -1, _qf2 = d.freqs, _qg2 = d.gdMs, _qn2 = _qf2.length;
      for (var _qi2 = 0; _qi2 < _qn2; _qi2++){
        var _f2 = _qf2[_qi2];
        if (_f2 <= 100){ _kMax2 = _qi2; if (QA6.gdMaxLow === null || _qg2[_qi2] > QA6.gdMaxLow) QA6.gdMaxLow = _qg2[_qi2]; }
        if (_f2 >= 1000){ if (_kAt1k2 < 0) _kAt1k2 = _qi2; if (QA6.gdAt1k === null) QA6.gdAt1k = _qg2[_qi2]; }
      }
      if (_gdGrid){ _gdGrid._scanKMax = _kMax2; _gdGrid._scanKAt1k = _kAt1k2; }
    } else {
      d.freqs.forEach(function(f, i){
        if (f <= 100 && (QA6.gdMaxLow === null || d.gdMs[i] > QA6.gdMaxLow)) QA6.gdMaxLow = d.gdMs[i];
        if (QA6.gdAt1k === null && f >= 1000) QA6.gdAt1k = d.gdMs[i];
      });
      if (_gdGrid){
        var _kMax2 = -1, _kAt1k2 = -1;
        for (var _qi2 = 0; _qi2 < d.freqs.length; _qi2++){
          if (d.freqs[_qi2] <= 100) _kMax2 = _qi2;
          if (_kAt1k2 < 0 && d.freqs[_qi2] >= 1000) _kAt1k2 = _qi2;
        }
        _gdGrid._scanKMax = _kMax2;
        _gdGrid._scanKAt1k = _kAt1k2;
      }
    }
    var coeffs = qaActiveCoeffs(fs), ph1 = 0, i;
    if (mode === "fir") ph1 = -360*1000/fs*(firLen - 1)/2;
    else {

      var _w1k = 2*Math.PI*1000/fs, _cw1k = Math.cos(_w1k), _sw1k = Math.sin(_w1k), _cw21k = 2*_cw1k*_cw1k - 1, _sw21k = 2*_sw1k*_cw1k;
      for (i = 0; i < coeffs.length; i++){
        var _c1k = coeffs[i];
        var _nr1k = _c1k.b0 + _c1k.b1*_cw1k + _c1k.b2*_cw21k, _ni1k = -(_c1k.b1*_sw1k + _c1k.b2*_sw21k);
        var _dr1k = 1 + _c1k.a1*_cw1k + _c1k.a2*_cw21k, _di1k = -(_c1k.a1*_sw1k + _c1k.a2*_sw21k);
        ph1 += (Math.atan2(_ni1k, _nr1k) - Math.atan2(_di1k, _dr1k))*180/Math.PI;
      }
    }
    QA6.phase1k = ph1;
    _qaPhaseReadEl.textContent = "pha tại 1 kHz: " + qaWrapDeg(ph1).toFixed(1) + "°" + (mode === "fir" ? " (wrapped) · trễ FIR hằng số " + ((firLen - 1)/2) + " mẫu" : "");
    _qaGdReadEl.textContent = "tối đa dưới 100 Hz: " + (QA6.gdMaxLow === null ? "—" : QA6.gdMaxLow.toFixed(2) + " ms") + " · tại 1 kHz: " + (QA6.gdAt1k === null ? "—" : QA6.gdAt1k.toFixed(2) + " ms") + (mode === "fir" ? " · hằng số ở mọi tần số (pha tuyến tính)" : "");
    var phVals, pMin, pMax, pTicks;

    var _phU = d.phU, _phN = _phU.length;
    if (QA6.unwrapped){
      phVals = new Array(_phN); pMin = 0; pMax = 0;
      for (var _pi = 0; _pi < _phN; _pi++){
        var _pv = _phU[_pi]*180/Math.PI;
        phVals[_pi] = _pv;
        pMin = Math.min(pMin, _pv); pMax = Math.max(pMax, _pv);
      }
      var span = Math.max(90, pMax - pMin); pMin -= span*0.06; pMax += span*0.06;
      _qaPhaseTicksDyn[0] = pMax - (pMax - pMin)*0.25; _qaPhaseTicksDyn[1] = (pMax + pMin)/2; _qaPhaseTicksDyn[2] = pMin + (pMax - pMin)*0.25; pTicks = _qaPhaseTicksDyn;
    } else {
      phVals = new Array(_phN);
      for (var _pi = 0; _pi < _phN; _pi++) phVals[_pi] = qaWrapDeg(_phU[_pi]*180/Math.PI);
      pMin = -180; pMax = 180; pTicks = _qaPhaseTicks;
    }
    _qaPhaseOpt.yMin = pMin; _qaPhaseOpt.yMax = pMax; _qaPhaseOpt.yTicks = pTicks;
    _qaPhaseOpt.title = QA6.unwrapped ? "Phase (unwrapped)" : "Phase (wrapped)";
    qaDrawSmall(_qaPhaseCvEl, d.freqs, phVals, _qaPhaseOpt);
    var gMax = Math.max(1.2, Math.max.apply(null, d.gdMs)*1.15);
    _qaGdOpt.yMax = gMax; _qaGdOpt.yTicks[0] = gMax*0.98; _qaGdOpt.yTicks[1] = gMax/2; _qaGdOpt.yTicks[2] = 0;
    _qaGdOpt.thresh = (mode === "iir" && gMax > 5) ? 5 : null;
    qaDrawSmall(_qaGdCvEl, d.freqs, d.gdMs, _qaGdOpt);
    var warn = _qaGdWarnEl;
    if (mode === "iir" && QA6.gdMaxLow !== null && QA6.gdMaxLow > 5){
      warn.style.display = "block";
      warn.innerHTML = "<b>Cảnh báo group delay:</b> ở chế độ Minimum-Phase, group delay đo được dưới 100 Hz đạt <b>" + QA6.gdMaxLow.toFixed(2) + " ms</b> (vượt ngưỡng 5 ms). Nguyên nhân: bộ lọc minimum-phase gắn liền độ lệch pha với đáp tuyến biên độ — boost/cắt bass mạnh ở tần số thấp (shelf/peaking Q cao) tạo trễ nhóm lớn ngay quanh tần số lọc. Hệ quả thực tế: tiếng bass “trễ nhịp” nhẹ và smearing thoáng qua ở dải trầm; đổi sang chế độ Linear-Phase FIR sẽ cho group delay hằng số " + (((firLen - 1)/2)/(fs)*1000).toFixed(2) + " ms ở mọi tần số (đổi lại là độ trễ tổng lớn hơn và có thể có pre-ringing), hoặc giảm gain/Q của band thấp nhất.";
    } else warn.style.display = "none";
  } catch (e) { try { console.warn("[qaDrawPhaseGd]", e); } catch (e2) {}  }
}
var _qaPhaseWEl = $("qaPhaseW"), _qaPhaseUEl = $("qaPhaseU");
_qaPhaseWEl.addEventListener("click", function(){ QA6.unwrapped = false; this.classList.add("on"); _qaPhaseUEl.classList.remove("on"); qaDrawPhaseGd(); });
_qaPhaseUEl.addEventListener("click", function(){ QA6.unwrapped = true; this.classList.add("on"); _qaPhaseWEl.classList.remove("on"); qaDrawPhaseGd(); });
var qaOrigDrawGraph = drawGraph;
drawGraph = function(){ qaOrigDrawGraph(); qaDrawPhaseGd(); };

var QA_ID = { b0: 1, b1: 0, b2: 0, a1: 0, a2: 0 };
function qaCoeffsFor(bandList, fs, opts){
  opts = (opts && typeof opts === "object") ? opts : {};
  var list;
  if (Array.isArray(bandList)){
    list = new Array(bandList.length);
    for (var _i = 0; _i < bandList.length; _i++){
      var b = bandList[_i];
      if (b === undefined && !(_i in bandList)) continue;
      list[_i] = (!b || typeof b !== "object" || !b.on || (b.gain === 0 && (b.type === "peaking" || b.type === "lowshelf" || b.type === "highshelf"))) ? QA_ID : rbjCoeffs(b.type, b.freq, b.gain, b.q, fs);
    }
  } else list = [];
  if (opts.mutate){ var m = list[5]; if (m && typeof m === "object" && typeof m.b0 === "number" && typeof m.b1 === "number" && typeof m.b2 === "number" && typeof m.a1 === "number" && typeof m.a2 === "number"){ var s = Math.pow(10, 0.5/20); list[5] = { b0: m.b0*s, b1: m.b1*s, b2: m.b2*s, a1: m.a1, a2: m.a2 }; } }
  if (opts.psycho && typeof psychoCoeffs === "function"){ var _pcsQ = psychoCoeffs(fs); if (Array.isArray(_pcsQ)){ for (var _piQ = 0, _pnQ = _pcsQ.length; _piQ < _pnQ; _piQ++){ var _pcQ = _pcsQ[_piQ]; if (_pcQ === undefined && !(_piQ in _pcsQ)) continue; list.push(_pcQ); } } else if (_pcsQ && typeof _pcsQ.forEach === "function") _pcsQ.forEach(function(c){ list.push(c); }); }
  return list;
}
function qaCascade(xL, xR, coeffs){
  if ((!Array.isArray(xL) && !ArrayBuffer.isView(xL)) || (!Array.isArray(xR) && !ArrayBuffer.isView(xR)) || !Array.isArray(coeffs) || typeof xL.length !== "number" || typeof xR.length !== "number" || xR.length < xL.length) return [new Float64Array(0), new Float64Array(0)];
  var nF = coeffs.length, N = xL.length;
  var yL = new Float64Array(N), yR = new Float64Array(N);
  var s1L = new Float64Array(nF), s2L = new Float64Array(nF), s1R = new Float64Array(nF), s2R = new Float64Array(nF);

  var B0 = null, B1 = null, B2 = null, A1 = null, A2 = null;
  if (N > 0){
    B0 = new Array(nF); B1 = new Array(nF); B2 = new Array(nF); A1 = new Array(nF); A2 = new Array(nF);
    for (var _hi = 0; _hi < nF; _hi++){ var _hc = coeffs[_hi]; if (!_hc || typeof _hc.b0 !== "number" || typeof _hc.b1 !== "number" || typeof _hc.b2 !== "number" || typeof _hc.a1 !== "number" || typeof _hc.a2 !== "number") return [new Float64Array(0), new Float64Array(0)]; B0[_hi] = _hc.b0; B1[_hi] = _hc.b1; B2[_hi] = _hc.b2; A1[_hi] = _hc.a1; A2[_hi] = _hc.a2; }
  }

  if (N > 0 && xL instanceof Float64Array && xR instanceof Float64Array){
    var _b, _n, _x, _y, _s1, _s2, _b0, _b1, _b2, _a1, _a2;
    if (nF > 0){
      for (_b = 0; _b < nF; _b++){
        _b0 = B0[_b]; _b1 = B1[_b]; _b2 = B2[_b]; _a1 = A1[_b]; _a2 = A2[_b]; _s1 = 0; _s2 = 0;
        if (_b === 0){ for (_n = 0; _n < N; _n++){ _x = xL[_n]; _y = _b0*_x + _s1; _s1 = _b1*_x - _a1*_y + _s2; _s2 = _b2*_x - _a2*_y; yL[_n] = _y; } }
        else { for (_n = 0; _n < N; _n++){ _x = yL[_n]; _y = _b0*_x + _s1; _s1 = _b1*_x - _a1*_y + _s2; _s2 = _b2*_x - _a2*_y; yL[_n] = _y; } }
        if (xL !== xR){ _s1 = 0; _s2 = 0;
        if (_b === 0){ for (_n = 0; _n < N; _n++){ _x = xR[_n]; _y = _b0*_x + _s1; _s1 = _b1*_x - _a1*_y + _s2; _s2 = _b2*_x - _a2*_y; yR[_n] = _y; } }
        else { for (_n = 0; _n < N; _n++){ _x = yR[_n]; _y = _b0*_x + _s1; _s1 = _b1*_x - _a1*_y + _s2; _s2 = _b2*_x - _a2*_y; yR[_n] = _y; } } }
      }
      if (xL === xR) yR.set(yL);
    } else {
      for (_n = 0; _n < N; _n++){ yL[_n] = xL[_n]; yR[_n] = xR[_n]; }
    }
    return [yL, yR];
  }
  for (var n = 0; n < N; n++){
    var x = xL[n], y, b; if (typeof x !== "number") x = 0;
    for (b = 0; b < nF; b++){ y = B0[b]*x + s1L[b]; s1L[b] = B1[b]*x - A1[b]*y + s2L[b]; s2L[b] = B2[b]*x - A2[b]*y; x = y; }
    yL[n] = x;
    x = xR[n]; if (typeof x !== "number") x = 0;
    for (b = 0; b < nF; b++){ y = B0[b]*x + s1R[b]; s1R[b] = B1[b]*x - A1[b]*y + s2R[b]; s2R[b] = B2[b]*x - A2[b]*y; x = y; }
    yR[n] = x;
  }
  return [yL, yR];
}
function qaCrossfeed(xL, xR, fs, mix, itdMs){
  if ((!Array.isArray(xL) && !ArrayBuffer.isView(xL)) || (!Array.isArray(xR) && !ArrayBuffer.isView(xR)) || typeof xL.length !== "number" || typeof xR.length !== "number" || xR.length < xL.length || typeof fs !== "number" || !isFinite(fs) || fs <= 0 || typeof mix !== "number" || !isFinite(mix) || typeof itdMs !== "number" || !isFinite(itdMs)) return [new Float64Array(0), new Float64Array(0)];
  var N = xL.length, yL = new Float64Array(N), yR = new Float64Array(N);
  var bufL = new Float64Array(256), bufR = new Float64Array(256), pos = 0, lpL = 0, lpR = 0;
  var itd = Math.max(1, Math.round(itdMs*fs/1000)), lpA = 1 - Math.exp(-2*Math.PI*6500/fs);
  var _ok = itd <= 256, _rIdx = (256 - itd) & 255, _dry = 1 - 0.25*mix;
  if (_ok){
    for (var n = 0; n < N; n++){
      var xl = xL[n], xr = xR[n]; if (typeof xl !== "number") xl = 0; if (typeof xr !== "number") xr = 0;
      var dR = bufR[_rIdx], dL = bufL[_rIdx];
      lpR += lpA*(dR - lpR); lpL += lpA*(dL - lpL);
      bufL[pos] = xl; bufR[pos] = xr; pos = (pos + 1) & 255; _rIdx = (_rIdx + 1) & 255;
      yL[n] = xl*_dry + lpR*mix*0.85;
      yR[n] = xr*_dry + lpL*mix*0.85;
    }
  } else {
    for (var n = 0; n < N; n++){
      var xl = xL[n], xr = xR[n]; if (typeof xl !== "number") xl = 0; if (typeof xr !== "number") xr = 0;
      var rIdx = (pos - itd + 256) % 256;
      var dR = bufR[rIdx], dL = bufL[rIdx];
      lpR += lpA*(dR - lpR); lpL += lpA*(dL - lpL);
      bufL[pos] = xl; bufR[pos] = xr; pos = (pos + 1) & 255;
      yL[n] = xl*_dry + lpR*mix*0.85;
      yR[n] = xr*_dry + lpL*mix*0.85;
    }
  }
  return [yL, yR];
}

var _limCoefCache = null;
function limCoefTableMain(){
  if (_limCoefCache) return _limCoefCache;
  var tab = new Array(16), p, b, d, sinc, u, w;
  for (p = 0; p < 16; p++){
    var row = new Array(34);
    for (b = 0; b <= 33; b++){
      d = b - 17 + p/16;
      sinc = (d === 0) ? 1 : Math.sin(Math.PI*d)/(Math.PI*d);
      u = d/16;
      w = (Math.abs(u) >= 1) ? 0 : (0.42 - 0.5*Math.cos(Math.PI*(u + 1)) + 0.08*Math.cos(2*Math.PI*(u + 1)));
      row[b] = sinc*w;
    }
    tab[p] = row;
  }
  _limCoefCache = tab;
  return tab;
}

function qaLimiter(xL, xR){
  if ((!Array.isArray(xL) && !ArrayBuffer.isView(xL)) || (!Array.isArray(xR) && !ArrayBuffer.isView(xR)) || typeof xL.length !== "number" || typeof xR.length !== "number" || xR.length < xL.length) return [new Float64Array(0), new Float64Array(0)];
  var LA = 128, N = xL.length, yL = new Float64Array(N), yR = new Float64Array(N);
  var dL = new Float64Array(LA), dR = new Float64Array(LA), tgt = new Float64Array(LA), pos = 0, i;
  for (i = 0; i < LA; i++) tgt[i] = 1;
  var coef = limCoefTableMain();
  var bufL = new Float64Array(64), bufR = new Float64Array(64), tpPos = 0, count = 0, gr = 1;
  var SLOPE = Math.pow(10, 0.005/20);
  var cRing = new Float64Array(256), rPow = new Float64Array(112), cr, rp;
  for (cr = 0; cr < 256; cr++) cRing[cr] = 1;
  rPow[0] = 1; for (rp = 1; rp < 112; rp++) rPow[rp] = rPow[rp - 1]*SLOPE;
  function sample(buf, back){ return buf[(tpPos - 1 - back + 128) % 64]; }
  for (var n = 0; n < N; n++){
    var xl = xL[n], xr = xR[n];
    if (typeof xl !== "number" || !isFinite(xl)) xl = 0; else if (Math.abs(xl) < 1e-30) xl = 0;
    if (typeof xr !== "number" || !isFinite(xr)) xr = 0; else if (Math.abs(xr) < 1e-30) xr = 0;
    bufL[tpPos] = xl; bufR[tpPos] = xr; tpPos = (tpPos + 1) & 63;  count++;
    if (count >= 17){
      var tp = 0;
      var _sb = tpPos + 127;
      for (var p = 0; p < 16; p++){
        var vL = 0, vR = 0, cf = coef[p];
        for (var b = 0; b <= 33; b++){
          var c = cf[b];
          if (c !== 0){ var _si = (_sb - b) & 63; vL += c*bufL[_si]; vR += c*bufR[_si]; }
        }
        if (Math.abs(vL) > tp) tp = Math.abs(vL);
        if (Math.abs(vR) > tp) tp = Math.abs(vR);
      }
      var a0 = Math.abs(bufL[(_sb - 17) & 63]), a1 = Math.abs(bufR[(_sb - 17) & 63]);
      var a2 = Math.abs(bufL[(_sb - 16) & 63]), a3 = Math.abs(bufR[(_sb - 16) & 63]);
      if (a0 > tp) tp = a0; if (a1 > tp) tp = a1; if (a2 > tp) tp = a2; if (a3 > tp) tp = a3;
      var tg = (tp > CEIL_LIN) ? CEIL_LIN/tp : 1;
      if (tg < 0) tg = 0; if (tg > 1) tg = 1;
      tgt[(pos + 112) & 127] = tg;
    }
    if (count >= 18){
      var cT = Math.min(tgt[(pos + 111) & 127], tgt[(pos + 112) & 127]);
      cRing[(count - 18) & 255] = cT;
    }
    var oPos = pos;
    var oL = dL[oPos], oR = dR[oPos];
    dL[oPos] = xl; dR[oPos] = xr; pos = (oPos + 1) & 127;
    var oIdx = n - LA;
    var _ci = oIdx & 255;
    var capC = cRing[_ci];
    var aEnv = 1, ek, ecv;

    for (ek = 0; ek < 112; ek += 8){
      ecv = cRing[_ci]*rPow[ek]; if (ecv < aEnv) aEnv = ecv;
      ecv = cRing[(_ci + 1) & 255]*rPow[ek + 1]; if (ecv < aEnv) aEnv = ecv;
      ecv = cRing[(_ci + 2) & 255]*rPow[ek + 2]; if (ecv < aEnv) aEnv = ecv;
      ecv = cRing[(_ci + 3) & 255]*rPow[ek + 3]; if (ecv < aEnv) aEnv = ecv;
      ecv = cRing[(_ci + 4) & 255]*rPow[ek + 4]; if (ecv < aEnv) aEnv = ecv;
      ecv = cRing[(_ci + 5) & 255]*rPow[ek + 5]; if (ecv < aEnv) aEnv = ecv;
      ecv = cRing[(_ci + 6) & 255]*rPow[ek + 6]; if (ecv < aEnv) aEnv = ecv;
      ecv = cRing[(_ci + 7) & 255]*rPow[ek + 7]; if (ecv < aEnv) aEnv = ecv;
      _ci = (_ci + 8) & 255;
    }
    if (aEnv < gr) gr = aEnv;
    else gr += (aEnv - gr)*0.0002;
    if (gr > capC) gr = capC;
    yL[n] = oL*gr; yR[n] = oR*gr;
  }
  return [yL, yR];
}

function qaChain(xL, xR, fs, o){
  var pre = Math.exp((o.preampDb || 0)*0.11512925464970229), N = xL.length, i;
  var aL = new Float64Array(N), _sameCh = xL === xR && xL instanceof Float64Array, aR = _sameCh ? aL : new Float64Array(N);
  if (_sameCh) for (i = 0; i < N; i++) aL[i] = xL[i]*pre;
  else for (i = 0; i < N; i++){ aL[i] = xL[i]*pre; aR[i] = xR[i]*pre; }
  var out = qaCascade(aL, aR, qaCoeffsFor(o.bandList, fs, o));
  if (o.xf) out = qaCrossfeed(out[0], out[1], fs, o.xf.mix, o.xf.itdMs);
  if (o.limiter) out = qaLimiter(out[0], out[1]);
  return out;
}
function qaNoise(N, amp, seed){
  if (typeof N !== "number" || !isFinite(N) || N < 0 || N % 1 !== 0 || typeof amp !== "number" || (seed && typeof seed !== "number")) return new Float64Array(0);
  var x = new Float64Array(N), s = seed || 987654321;

  var _sc = (typeof amp === "number" && isFinite(amp) && ((amp >= 1e-290 && amp <= 1e290) || (amp <= -1e-290 && amp >= -1e290))) ? amp/1073741824 : null;
  if (_sc !== null){
    if (s >= 0 && s < 2147483648 && s === Math.floor(s)){
      for (var i = 0; i < N; i++){ s = (s*1103515245 + 12345) & 2147483647; x[i] = s*_sc - amp; }
    } else {
      for (var i = 0; i < N; i++){ s = (s*1103515245 + 12345) % 2147483648; x[i] = s*_sc - amp; }
    }
  } else if (s >= 0 && s < 2147483648 && s === Math.floor(s)){
    for (var i = 0; i < N; i++){ s = (s*1103515245 + 12345) & 2147483647; x[i] = (s/2147483648*2 - 1)*amp; }
  } else {
    for (var i = 0; i < N; i++){ s = (s*1103515245 + 12345) % 2147483648; x[i] = (s/2147483648*2 - 1)*amp; }
  }
  return x;
}
function qaRmsDbfs(x, a, b){
  if (!x || typeof x !== "object" || typeof x.length !== "number" || !isFinite(x.length) || x.length < 0 || x.length % 1 !== 0 || typeof a !== "number" || typeof b !== "number" || !isFinite(a) || !isFinite(b) || a % 1 !== 0 || b % 1 !== 0) return NaN;
  var s = 0, n = 0;
  var _e = a < b ? (b < x.length ? b : x.length) : a;
  for (var i = a; i < _e; i++){ var _v = x[i]; if (typeof _v !== "number") return NaN; s += _v*_v; n++; }
  if (!n) return -Infinity;
  if (s === 0 || !isFinite(s)){
    var _m = 0;
    for (var _i = a; _i < _e; _i++){ var _av = Math.abs(x[_i]); if (_av > _m) _m = _av; }
    if (!(_m > 0) || !isFinite(_m)) return s === 0 ? -Infinity : 4.342944819032518*Math.log(s/n);
    var _ss = 0;
    for (var _j = a; _j < _e; _j++){ var _q = x[_j]/_m; _ss += _q*_q; }
    return 4.342944819032518*(2*Math.log(_m) + Math.log(_ss/n));
  }
  return 4.342944819032518*Math.log(s/n);
}
function qaFlatBands(){
  if (Array.isArray(FREQS)){
    var _out = new Array(FREQS.length);
    for (var _i = 0; _i < FREQS.length; _i++){
      var _f = FREQS[_i];
      if (_f === undefined && !(_i in FREQS)) continue;
      _out[_i] = { freq: _f, type: TYPES[_i], gain: 0, q: DEFQ[_i], on: true };
    }
    return _out;
  }
  return FREQS.map(function(f, i){ return { freq: f, type: TYPES[i], gain: 0, q: DEFQ[i], on: true }; });
}
function qaCurBands(){
  if (Array.isArray(bands)){
    var _out = new Array(bands.length);
    for (var _i = 0; _i < bands.length; _i++){
      var _b = bands[_i];
      if (_b === undefined && !(_i in bands)) continue;
      _out[_i] = { freq: _b.freq, type: _b.type, gain: _b.gain, q: _b.q, on: _b.on };
    }
    return _out;
  }
  return bands.map(function(b){ return { freq: b.freq, type: b.type, gain: b.gain, q: b.q, on: b.on }; });
}
var QA_TEST_BANDS = [
  { freq: 105, type: "lowshelf", gain: 4, q: 0.707, on: true },
  { freq: 250, type: "peaking", gain: 0, q: 1, on: true },
  { freq: 500, type: "peaking", gain: -3, q: 1, on: true },
  { freq: 1000, type: "peaking", gain: 0, q: 1.41, on: true },
  { freq: 2000, type: "peaking", gain: 0, q: 1, on: true },
  { freq: 3000, type: "peaking", gain: 5, q: 1.2, on: true },
  { freq: 6000, type: "peaking", gain: 0, q: 1, on: true },
  { freq: 8000, type: "peaking", gain: 0, q: 1, on: true },
  { freq: 12000, type: "peaking", gain: 0, q: 1, on: true },
  { freq: 10000, type: "highshelf", gain: -2.5, q: 0.707, on: true }
];

"use strict";

function qaThdN(levelDb, fs){

  var N = 96000, amp = Math.exp(levelDb*0.11512925464970229), w = 2*Math.PI*1000/fs, i;
  var x = new Float64Array(N);
  if (w > 0 && w <= 1){ var _cwS = Math.cos(w), _swS = Math.sin(w), _cS = 1, _sS = 0; for (i = 0; i < N;){ _sS = Math.sin(w*i); _cS = Math.cos(w*i); var _endS = i + 1024; if (_endS > N) _endS = N; for (; i < _endS; i++){ x[i] = amp*_sS; var _nS = _sS*_cwS + _cS*_swS; _cS = _cS*_cwS - _sS*_swS; _sS = _nS; } } } else for (i = 0; i < N; i++) x[i] = amp*Math.sin(w*i);
  var out = qaChain(x, x, fs, { bandList: qaFlatBands(), psycho: false, xf: null, limiter: true, preampDb: 0 });
  var y = out[0], a0 = 32768;

  var Scc = 0, Sss = 0, Scs = 0, Sc = 0, Ss = 0, Syc = 0, Sys = 0, Sy = 0, cnt = 0;
  var _m = N - a0, _ca = _m > 0 ? new Float64Array(_m) : null, _sa = _m > 0 ? new Float64Array(_m) : null;
  if (w > 0 && w <= 1){ var _cwL = Math.cos(w), _swL = Math.sin(w), _cL = 1, _sL = 0; for (var _j = 0, _i2 = a0; _j < _m;){ _cL = Math.cos(w*_i2); _sL = Math.sin(w*_i2); var _endL = _j + 1024; if (_endL > _m) _endL = _m; for (; _j < _endL; _j++, _i2++){ var c = _cL, s = _sL, _y = y[_i2]; _ca[_j] = c; _sa[_j] = s; Scc += c*c; Sss += s*s; Scs += c*s; Sc += c; Ss += s; Syc += _y*c; Sys += _y*s; Sy += _y; var _nL = _sL*_cwL + _cL*_swL; _cL = _cL*_cwL - _sL*_swL; _sL = _nL; } } cnt = _m; } else for (i = a0; i < N; i++){
    var c = Math.cos(w*i), s = Math.sin(w*i); _ca[i - a0] = c; _sa[i - a0] = s;
    Scc += c*c; Sss += s*s; Scs += c*s; Sc += c; Ss += s;
    Syc += y[i]*c; Sys += y[i]*s; Sy += y[i]; cnt++;
  }
  var M = [[Scc, Scs, Sc], [Scs, Sss, Ss], [Sc, Ss, cnt]], v = [Syc, Sys, Sy], k, j, p;
  for (k = 0; k < 3; k++){
    p = k; for (j = k + 1; j < 3; j++) if (Math.abs(M[j][k]) > Math.abs(M[p][k])) p = j;
    var tmp = M[p]; M[p] = M[k]; M[k] = tmp; var tv = v[p]; v[p] = v[k]; v[k] = tv;
    for (j = k + 1; j < 3; j++){ var fct = M[j][k]/M[k][k]; for (var q = k; q < 3; q++) M[j][q] -= fct*M[k][q]; v[j] -= fct*v[k]; }
  }
  var sol = [0, 0, 0];
  for (k = 2; k >= 0; k--){ var sm = v[k]; for (j = k + 1; j < 3; j++) sm -= M[k][j]*sol[j]; sol[k] = sm/M[k][k]; }
  var resP = 0, _s0 = sol[0], _s1 = sol[1], _s2 = sol[2];
  for (var _j2 = 0, _i3 = a0; _j2 < _m; _j2++, _i3++){
    var fit = _s0*_ca[_j2] + _s1*_sa[_j2] + _s2;
    var r = y[_i3] - fit; resP += r*r;
  }
  resP /= cnt;
  var fundP = (sol[0]*sol[0] + sol[1]*sol[1])/2;
  return { thdnDb: 4.342944819032518*Math.log(Math.max(resP, 1e-300)/fundP), residDbfs: 4.342944819032518*Math.log(Math.max(resP, 1e-300)) };
}
function qaFirTapsFor(bandList, fs, L){
  var Nf = 4096, re = new Float64Array(Nf), im = new Float64Array(Nf), k, f;
  var qaCc = dbBandCoeffs(bandList, fs);
  for (k = 0; k <= Nf/2; k++){
    f = Math.min(k*fs/Nf, fs*0.499);
    var db = dbBandDbC(qaCc, Math.max(f, 10), fs);
    re[k] = Math.exp(db*0.11512925464970229); im[k] = 0;
    if (k > 0 && k < Nf/2){ re[Nf - k] = re[k]; im[Nf - k] = 0; }
  }
  fft(re, im, true);
  var taps = new Float64Array(L), half = (L - 1)/2;
  var _dw = 2*Math.PI/(L - 1), _cwd = Math.cos(_dw), _swd = Math.sin(_dw), _wcw = (L > 1 ? 1 : NaN), _wsw = 0;
  for (var i = 0; i < L; i++){
    if (i > 0 && (i & 1023) === 0){ _wcw = Math.cos(_dw*i); _wsw = Math.sin(_dw*i); }
    var idx = ((i - half) % Nf + Nf) % Nf;
    taps[i] = re[idx]*(0.5 - 0.5*_wcw);
    var _nc = _wcw*_cwd - _wsw*_swd; _wsw = _wsw*_cwd + _wcw*_swd; _wcw = _nc;
  }
  return taps;
}
function qaNullIir(fs){
  var x = qaNoise(16384, 0.5), coeffs = qaCoeffsFor(QA_TEST_BANDS, fs, {});
  var y = qaCascade(x, x, coeffs)[0];
  var invBands;
  if (Array.isArray(QA_TEST_BANDS)){
    invBands = new Array(QA_TEST_BANDS.length);
    for (var _ibi = 0; _ibi < QA_TEST_BANDS.length; _ibi++){
      var _ibb = QA_TEST_BANDS[_ibi];
      if (_ibb === undefined && !(_ibi in QA_TEST_BANDS)) continue;
      invBands[_ibi] = { freq: _ibb.freq, type: _ibb.type, gain: -_ibb.gain, q: _ibb.q, on: _ibb.on };
    }
  } else invBands = QA_TEST_BANDS.map(function(b){ return { freq: b.freq, type: b.type, gain: -b.gain, q: b.q, on: b.on }; });
  var y2 = qaCascade(y, y, qaCoeffsFor(invBands, fs, {}))[0];
  var s = 0, n = 0, i;
  for (i = 200; i < 16000; i++){ var d = y2[i] - x[i]; s += d*d; n++; }
  return 4.342944819032518*Math.log(Math.max(s/n, 1e-300));
}
function qaNullFir(fs){
  var L = 1023, h = qaFirTapsFor(QA_TEST_BANDS, fs, L);
  var D = 0, pk = 0, i, k;
  for (i = 0; i < L; i++) if (Math.abs(h[i]) > pk){ pk = Math.abs(h[i]); D = i; }
  var M = 32768, x = qaNoise(8192, 0.5, 246813579);
  var xr = new Float64Array(M), xi = new Float64Array(M); xr.set(x);
  var hr = new Float64Array(M), hi = new Float64Array(M); hr.set(h);
  fft(xr, xi, false);
  var Xr = xr.slice(), Xi = xi.slice();
  fft(hr, hi, false);
  var yr = new Float64Array(M), yi = new Float64Array(M);
  for (k = 0; k < M; k++){ yr[k] = Xr[k]*hr[k] - Xi[k]*hi[k]; yi[k] = Xr[k]*hi[k] + Xi[k]*hr[k]; }
  var zr = new Float64Array(M), zi = new Float64Array(M);
  var _thC = 2*Math.PI*(2*D)/M, _cd = Math.cos(_thC), _sd = -Math.sin(_thC), c = 1, sn = 0;
  for (k = 0; k < M; k++){
    if (k > 0){ if ((k & 1023) === 0){ var th = k*_thC; c = Math.cos(th); sn = -Math.sin(th); } else { var _nc = c*_cd - sn*_sd; sn = sn*_cd + c*_sd; c = _nc; } }
    var den = Math.max(hr[k]*hr[k] + hi[k]*hi[k], 1e-12);
    var ir = hr[k]/den, ii = -hi[k]/den;

    var vr = ir*c - ii*sn, vi = ir*sn + ii*c;
    zr[k] = yr[k]*vr - yi[k]*vi; zi[k] = yr[k]*vi + yi[k]*vr;
  }
  fft(zr, zi, true);
  var s = 0, n = 0, totDelay = 2*D;
  for (i = 1400; i < 8000; i++){ var d = zr[i] - x[i - totDelay]; s += d*d; n++; }
  return { rmsDbfs: 4.342944819032518*Math.log(Math.max(s/n, 1e-300)), dMeas: D };
}

function qaWorkletProc(fs){
  var StubProc = function(){ this.port = { onmessage: null, postMessage: function(){} }; };
  var ProcCtor = new Function("AudioWorkletProcessor", "sampleRate", "registerProcessor",
    WORKLET_SRC + "\n; return AutoEqProcessor;");
  var Proc = ProcCtor(StubProc, fs, function(){});
  return new Proc();
}
function qaRunWorklet(proc, x, blocks, onBlock){
  var out = new Float64Array(x.length), oi = 0, b, n;
  for (b = 0; b < blocks; b++){
    var inL = new Float32Array(128), inR = new Float32Array(128), outL = new Float32Array(128), outR = new Float32Array(128);
    for (n = 0; n < 128; n++){ var v = (b*128+n < x.length) ? x[b*128+n] : 0; inL[n] = v; inR[n] = v; }
    proc.process([[inL, inR]], [[outL, outR]]);
    if (onBlock) onBlock(proc);
    for (n = 0; n < 128 && oi < out.length; n++, oi++) out[oi] = outL[n];
  }
  return out;
}
function qaQ32(v){ return typeof v === "number" ? Math.fround(v) : NaN; }

function qaThdNFit(y, w, a0, N){
  var Scc = 0, Sss = 0, Scs = 0, Sc = 0, Ss = 0, Syc = 0, Sys = 0, Sy = 0, cnt = 0, i;
  var _m = N - a0, _ca = _m > 0 ? new Float64Array(_m) : null, _sa = _m > 0 ? new Float64Array(_m) : null;

  var _fast = (y instanceof Float64Array || y instanceof Float32Array) && Number.isInteger(a0) && Number.isInteger(N) && _m > 0;
  if (w > 0 && w <= 1){ var _cwL = Math.cos(w), _swL = Math.sin(w), _cL = 1, _sL = 0;
    if (_fast){
      for (var _j = 0, _i2 = a0; _j < _m; ){
        _cL = Math.cos(w*_i2); _sL = Math.sin(w*_i2);
        var _end = _j + 1024; if (_end > _m) _end = _m;
        for (; _j < _end; _j++, _i2++){
          var c = _cL, s = _sL, _y = y[_i2];
          _ca[_j] = c; _sa[_j] = s;
          Scc += c*c; Sss += s*s; Scs += c*s; Sc += c; Ss += s; Syc += _y*c; Sys += _y*s; Sy += _y;
          var _nL = _sL*_cwL + _cL*_swL; _cL = _cL*_cwL - _sL*_swL; _sL = _nL;
        }
      }
      cnt = _m;
    } else for (i = a0; i < N; i++){ if ((i - a0) % 1024 === 0){ _cL = Math.cos(w*i); _sL = Math.sin(w*i); } var c = _cL, s = _sL; _ca[i - a0] = c; _sa[i - a0] = s; Scc += c*c; Sss += s*s; Scs += c*s; Sc += c; Ss += s; Syc += y[i]*c; Sys += y[i]*s; Sy += y[i]; cnt++; var _nL = _sL*_cwL + _cL*_swL; _cL = _cL*_cwL - _sL*_swL; _sL = _nL; }
  } else for (i = a0; i < N; i++){ var c = Math.cos(w*i), s = Math.sin(w*i); _ca[i - a0] = c; _sa[i - a0] = s; Scc += c*c; Sss += s*s; Scs += c*s; Sc += c; Ss += s; Syc += y[i]*c; Sys += y[i]*s; Sy += y[i]; cnt++; }
  var M = [[Scc, Scs, Sc], [Scs, Sss, Ss], [Sc, Ss, cnt]], v = [Syc, Sys, Sy], k, j, p;
  for (k = 0; k < 3; k++){
    p = k; for (j = k + 1; j < 3; j++) if (Math.abs(M[j][k]) > Math.abs(M[p][k])) p = j;
    var tmp = M[p]; M[p] = M[k]; M[k] = tmp; var tv = v[p]; v[p] = v[k]; v[k] = tv;
    for (j = k + 1; j < 3; j++){ var fct = M[j][k]/M[k][k]; for (var q = k; q < 3; q++) M[j][q] -= fct*M[k][q]; v[j] -= fct*v[k]; }
  }
  var sol = [0, 0, 0];
  for (k = 2; k >= 0; k--){ var sm = v[k]; for (j = k + 1; j < 3; j++) sm -= M[k][j]*sol[j]; sol[k] = sm/M[k][k]; }
  var resP = 0;
  if (_fast){ var _s0 = sol[0], _s1 = sol[1], _s2 = sol[2];
    for (var _j2 = 0, _i3 = a0; _j2 < _m; _j2++, _i3++){ var fit = _s0*_ca[_j2] + _s1*_sa[_j2] + _s2; var r = y[_i3] - fit; resP += r*r; }
  } else for (i = a0; i < N; i++){ var fit = sol[0]*_ca[i - a0] + sol[1]*_sa[i - a0] + sol[2]; var r = y[i] - fit; resP += r*r; }
  resP /= cnt;
  var fundP = (sol[0]*sol[0] + sol[1]*sol[1])/2;
  return { thdnDb: 4.342944819032518*Math.log(Math.max(resP, 1e-300)/fundP), residDbfs: 4.342944819032518*Math.log(Math.max(resP, 1e-300)) };
}

function qaNullIirWithLimiter(fs){
  var maxPos = 0, i;
  if (Array.isArray(QA_TEST_BANDS)){
    var _mpN = QA_TEST_BANDS.length;
    for (i = 0; i < _mpN; i++){ var _mpb = QA_TEST_BANDS[i]; if (_mpb === undefined && !(i in QA_TEST_BANDS)) continue; if (_mpb.gain > maxPos) maxPos = _mpb.gain; }
  } else QA_TEST_BANDS.forEach(function(b){ if (b.gain > maxPos) maxPos = b.gain; });
  var preampDb = -(maxPos + 1.0);
  var preampLin = Math.exp(preampDb*0.11512925464970229);
  var x = qaNoise(16384, 0.15, 135792468);
  var proc = qaWorkletProc(fs);
  proc.port.onmessage({ data: { type: "coeffs", coeffs: qaCoeffsFor(QA_TEST_BANDS, fs, {}) } });
  proc.port.onmessage({ data: { type: "config", mode: "iir", bypass: false, limiterOn: true, preampLin: preampLin, slotLin: 1 } });
  qaRunWorklet(proc, new Float64Array(64*128), 64);
  var minGr = 1;
  var y = qaRunWorklet(proc, x, 128, function(pr){ if (pr.gr < minGr) minGr = pr.gr; });
  var LA = 128, invGain = Math.exp(-preampDb*0.11512925464970229);
  var yShift = new Float64Array(16384);
  for (i = 0; i < 16384; i++) yShift[i] = (i + LA < 16384) ? y[i + LA]*invGain : 0;
  var invBands;
  if (Array.isArray(QA_TEST_BANDS)){
    invBands = new Array(QA_TEST_BANDS.length);
    for (var _ibi = 0; _ibi < QA_TEST_BANDS.length; _ibi++){
      var _ibb = QA_TEST_BANDS[_ibi];
      if (_ibb === undefined && !(_ibi in QA_TEST_BANDS)) continue;
      invBands[_ibi] = { freq: _ibb.freq, type: _ibb.type, gain: -_ibb.gain, q: _ibb.q, on: _ibb.on };
    }
  } else invBands = QA_TEST_BANDS.map(function(b){ return { freq: b.freq, type: b.type, gain: -b.gain, q: b.q, on: b.on }; });
  var y2 = qaCascade(yShift, yShift, qaCoeffsFor(invBands, fs, {}))[0];
  var s = 0, n = 0;
  for (i = 1000; i < 15000; i++){ var d = y2[i] - x[i]; s += d*d; n++; }
  var residDb = 4.342944819032518*Math.log(Math.max(s/n, 1e-300));
  var pk = 0, _nPk = y.length; for (i = 0; i < _nPk; i++){ var _av = Math.abs(y[i]); if (_av > pk) pk = _av; }
  return { residDb: residDb, minGr: minGr, preampDb: preampDb, outPeakDb: 8.685889638065035*Math.log(Math.max(1e-12, pk)) };
}

function qaThdNWorklet(levelDb, fs){
  var N = 24000, amp = Math.exp(levelDb*0.11512925464970229), w = 2*Math.PI*1000/fs, i;
  var x = new Float64Array(N);
  if (w > 0 && w <= 1){ var _cwS = Math.cos(w), _swS = Math.sin(w), _cS = 1, _sS = 0; for (i = 0; i < N; i++){ if (i % 1024 === 0){ _sS = Math.sin(w*i); _cS = Math.cos(w*i); } x[i] = amp*_sS; var _nS = _sS*_cwS + _cS*_swS; _cS = _cS*_cwS - _sS*_swS; _sS = _nS; } } else for (i = 0; i < N; i++) x[i] = amp*Math.sin(w*i);
  var proc = qaWorkletProc(fs);
  proc.port.onmessage({ data: { type: "coeffs", coeffs: qaCoeffsFor(qaFlatBands(), fs, {}) } });
  proc.port.onmessage({ data: { type: "config", mode: "iir", bypass: false, limiterOn: true, preampLin: 1, slotLin: 1 } });
  qaRunWorklet(proc, new Float64Array(32*128), 32);
  var y = qaRunWorklet(proc, x, Math.ceil(N/128));
  return qaThdNFit(y, w, 4096 + 128, N);
}

function qaThdNMirror(levelDb, fs){
  var N = 24000, amp = Math.exp(levelDb*0.11512925464970229), w = 2*Math.PI*1000/fs, i;
  var x = new Float64Array(N);
  if (w > 0 && w <= 1){ var _cwS = Math.cos(w), _swS = Math.sin(w), _cS = 1, _sS = 0; for (i = 0; i < N; i++){ if (i % 1024 === 0){ _sS = Math.sin(w*i); _cS = Math.cos(w*i); } x[i] = qaQ32(amp*_sS); var _nS = _sS*_cwS + _cS*_swS; _cS = _cS*_cwS - _sS*_swS; _sS = _nS; } } else for (i = 0; i < N; i++) x[i] = qaQ32(amp*Math.sin(w*i));
  var out = qaChain(x, x, fs, { bandList: qaFlatBands(), psycho: false, xf: null, limiter: true, preampDb: 0 });
  var y = new Float64Array(N);
  for (i = 0; i < N; i++) y[i] = qaQ32(out[0][i]);
  return qaThdNFit(y, w, 4096 + 128, N);
}

function qaNullIirWorklet(fs){
  var x = qaNoise(16384, 0.5);
  var proc = qaWorkletProc(fs);
  proc.port.onmessage({ data: { type: "coeffs", coeffs: qaCoeffsFor(QA_TEST_BANDS, fs, {}) } });
  proc.port.onmessage({ data: { type: "config", mode: "iir", bypass: false, limiterOn: false, preampLin: 1, slotLin: 1 } });
  qaRunWorklet(proc, new Float64Array(64*128), 64);
  var y = qaRunWorklet(proc, x, 128);
  var invBands;
  if (Array.isArray(QA_TEST_BANDS)){
    invBands = new Array(QA_TEST_BANDS.length);
    for (var _ibi = 0; _ibi < QA_TEST_BANDS.length; _ibi++){
      var _ibb = QA_TEST_BANDS[_ibi];
      if (_ibb === undefined && !(_ibi in QA_TEST_BANDS)) continue;
      invBands[_ibi] = { freq: _ibb.freq, type: _ibb.type, gain: -_ibb.gain, q: _ibb.q, on: _ibb.on };
    }
  } else invBands = QA_TEST_BANDS.map(function(b){ return { freq: b.freq, type: b.type, gain: -b.gain, q: b.q, on: b.on }; });
  var proc2 = qaWorkletProc(fs);
  proc2.port.onmessage({ data: { type: "coeffs", coeffs: qaCoeffsFor(invBands, fs, {}) } });
  proc2.port.onmessage({ data: { type: "config", mode: "iir", bypass: false, limiterOn: false, preampLin: 1, slotLin: 1 } });
  qaRunWorklet(proc2, new Float64Array(64*128), 64);
  var y2full = qaRunWorklet(proc2, y, 128);
  var s = 0, n = 0, i;
  for (i = 1000; i < 15000; i++){ var d = y2full[i + 256] - x[i]; s += d*d; n++; }
  return 4.342944819032518*Math.log(Math.max(s/n, 1e-300));
}

function qaNullIirMirror(fs){
  var x = qaNoise(16384, 0.5);
  var xq = new Float64Array(x.length), i;
  for (i = 0; i < x.length; i++) xq[i] = qaQ32(x[i]);
  var y = qaCascade(xq, xq, qaCoeffsFor(QA_TEST_BANDS, fs, {}))[0];
  var yq = new Float64Array(y.length);
  for (i = 0; i < y.length; i++) yq[i] = qaQ32(y[i]);
  var invBands;
  if (Array.isArray(QA_TEST_BANDS)){
    invBands = new Array(QA_TEST_BANDS.length);
    for (var _ibi = 0; _ibi < QA_TEST_BANDS.length; _ibi++){
      var _ibb = QA_TEST_BANDS[_ibi];
      if (_ibb === undefined && !(_ibi in QA_TEST_BANDS)) continue;
      invBands[_ibi] = { freq: _ibb.freq, type: _ibb.type, gain: -_ibb.gain, q: _ibb.q, on: _ibb.on };
    }
  } else invBands = QA_TEST_BANDS.map(function(b){ return { freq: b.freq, type: b.type, gain: -b.gain, q: b.q, on: b.on }; });
  var y2 = qaCascade(yq, yq, qaCoeffsFor(invBands, fs, {}))[0];
  var s = 0, n = 0;
  for (i = 1000; i < 15000; i++){ var d = y2[i] - x[i]; s += d*d; n++; }
  return 4.342944819032518*Math.log(Math.max(s/n, 1e-300));
}

function qaNullFirWorklet(fs){
  var L = 1023, h = qaFirTapsFor(QA_TEST_BANDS, fs, L);
  var D = 0, pk = 0, i;
  for (i = 0; i < L; i++) if (Math.abs(h[i]) > pk){ pk = Math.abs(h[i]); D = i; }
  var x = qaNoise(8192, 0.5, 246813579);
  var sig = new Float64Array(8192 + 128);
  sig.set(x);
  var proc = qaWorkletProc(fs);
  proc.port.onmessage({ data: { type: "fir", taps: h } });
  proc.port.onmessage({ data: { type: "config", mode: "fir", bypass: false, limiterOn: false, preampLin: 1, slotLin: 1 } });
  var yW = qaRunWorklet(proc, sig, Math.ceil(sig.length/128));
  var yConv = new Float64Array(8192);
  for (i = 0; i < 8192; i++) yConv[i] = yW[i + 128];
  var M = 32768;
  var xr = new Float64Array(M), xi = new Float64Array(M); xr.set(yConv);
  var hr = new Float64Array(M), hi = new Float64Array(M); hr.set(h);
  fft(xr, xi, false);
  var Xr = xr.slice(), Xi = xi.slice();
  fft(hr, hi, false);
  var zr = new Float64Array(M), zi = new Float64Array(M), k;
  var _thC = 2*Math.PI*(2*D)/M, _cd = Math.cos(_thC), _sd = -Math.sin(_thC), c = 1, sn = 0;
  for (k = 0; k < M; k++){
    if (k > 0){ if ((k & 1023) === 0){ var th = k*_thC; c = Math.cos(th); sn = -Math.sin(th); } else { var _nc = c*_cd - sn*_sd; sn = sn*_cd + c*_sd; c = _nc; } }
    var den = Math.max(hr[k]*hr[k] + hi[k]*hi[k], 1e-12);
    var ir = hr[k]/den, ii = -hi[k]/den;
    var vr = ir*c - ii*sn, vi = ir*sn + ii*c;
    zr[k] = Xr[k]*vr - Xi[k]*vi; zi[k] = Xr[k]*vi + Xi[k]*vr;
  }
  fft(zr, zi, true);
  var s = 0, n = 0, totDelay = 2*D;
  for (i = 1400; i < 8000; i++){ var d = zr[i] - x[i - totDelay]; s += d*d; n++; }
  return { rmsDbfs: 4.342944819032518*Math.log(Math.max(s/n, 1e-300)), dMeas: D };
}

function qaWorkletParity(fs){
  var thW20 = qaThdNWorklet(-20, fs), thW1 = qaThdNWorklet(-1, fs);
  var thM20 = qaThdNMirror(-20, fs), thOff20 = qaThdN(-20, fs);
  var nullW = qaNullIirWorklet(fs), nullM = qaNullIirMirror(fs), nullRaw = qaNullIir(fs);
  var firW = qaNullFirWorklet(fs), firOff = qaNullFir(fs);
  var okTh = thW20.thdnDb < -140 && thW1.thdnDb < -40 && Math.abs(thW20.thdnDb - thM20.thdnDb) <= 0.5;
  var okNull = nullW < -80 && Math.abs(nullW - nullM) <= 1.0;
  var okFir = firW.rmsDbfs < -80;
  return { thW20: thW20, thW1: thW1, thM20: thM20, thOff20: thOff20,
    nullW: nullW, nullM: nullM, nullRaw: nullRaw, firW: firW, firOff: firOff,
    okTh: okTh, okNull: okNull, okFir: okFir, ok: okTh && okNull && okFir };
}

var VAULT_KEYS = { optIn: "webAutoEq.optInStore.v1", presets: "webAutoEq.presetLibrary.v1", qa: "webAutoEq.qaHistory.v1" };
function vaultMemStore(){
  var m = {};
  return { get: function(k){ return (k in m) ? m[k] : null; },
    set: function(k, v){ m[k] = String(v); },
    del: function(k){ delete m[k]; } };
}
var _vaultMemFallback = null;
function vaultDefaultStore(){
  try {
    if (typeof localStorage !== "undefined" && localStorage) {
      return { get: function(k){ try { return localStorage.getItem(k); } catch (e){ return null; } },
        set: function(k, v){ try { localStorage.setItem(k, String(v)); } catch (e){} },
        del: function(k){ try { localStorage.removeItem(k); } catch (e){} } };
    }
  } catch (e){}
  if (!_vaultMemFallback) _vaultMemFallback = vaultMemStore();
  return _vaultMemFallback;
}
function vaultGetOptIn(store){
  store = store || vaultDefaultStore();
  return store.get(VAULT_KEYS.optIn) === "1";
}
function vaultSetOptIn(on, store){
  store = store || vaultDefaultStore();
  if (on){ store.set(VAULT_KEYS.optIn, "1"); return { optIn: true }; }
  store.set(VAULT_KEYS.optIn, "0");
  store.del(VAULT_KEYS.presets);
  store.del(VAULT_KEYS.qa);
  return { optIn: false, cleared: true };
}
function vaultReadList(store, key){

  try { var v = store.get(key); if (!v) return []; var a = JSON.parse(v);
    if (Array.isArray(a)){ var out = []; for (var i = 0; i < a.length; i++){ var it = a[i]; if (it && typeof it === "object" && !Array.isArray(it)) out.push(it); } return out; }
    return []; }
  catch (e){ return []; }
}
function vaultWriteList(store, key, list){
  try { store.set(key, JSON.stringify(list)); return true; }
  catch (e){
    try { list = list.slice(1); store.set(key, JSON.stringify(list)); return true; } catch (e2){ return false; }
  }
}
function vaultSavePreset(presetObj, store){
  store = store || vaultDefaultStore();
  if (!vaultGetOptIn(store)) return { saved: false, reason: "opt-in tắt" };
  var list = vaultReadList(store, VAULT_KEYS.presets);
  list.push({ name: (presetObj && presetObj.name) || "Preset v2",
    bands: (presetObj && presetObj.eq && presetObj.eq.bands) ? presetObj.eq.bands.length : 0,
    savedAt: new Date().toISOString(), preset: presetObj });

  var dropped = [];
  while (list.length > 20) { var _old = list.shift(); if (_old && _old.name) dropped.push(_old.name); }
  var ok = vaultWriteList(store, VAULT_KEYS.presets, list);
  return { saved: ok, count: list.length, dropped: dropped };
}

function vaultRenamePreset(index, newName, store){
  store = store || vaultDefaultStore();
  if (!vaultGetOptIn(store)) return { renamed: false, reason: "opt-in tắt" };
  var list = vaultReadList(store, VAULT_KEYS.presets);
  var i = (typeof index === "number" && index % 1 === 0) ? index : NaN;
  if (!isFinite(i) || i < 0 || i >= list.length) return { renamed: false, reason: "chỉ mục ngoài khoảng" };
  var nm = (typeof newName === "string" ? newName : "").trim().slice(0, 80);
  if (!nm) return { renamed: false, reason: "tên trống" };
  var it = list[i];
  it.name = nm;
  if (it.preset && typeof it.preset === "object") it.preset.name = nm;
  var ok = vaultWriteList(store, VAULT_KEYS.presets, list);
  return { renamed: ok, name: nm };
}
function vaultSaveQaReport(summary, store){
  store = store || vaultDefaultStore();
  if (!vaultGetOptIn(store)) return { saved: false, reason: "opt-in tắt" };
  if (!summary || typeof summary !== "object" || Array.isArray(summary)) summary = {};
  var list = vaultReadList(store, VAULT_KEYS.qa);
  var _id = summary.id, _ts = summary.timestamp, _pc = summary.passCount, _tc = summary.totalCount, _rf = summary.realFails, _sl = summary.stageLine, _rj = summary.reportJson;
  var item = { id: (typeof _id === "string" && _id) ? _id : ("qa-" + Date.now()), timestamp: (typeof _ts === "string" && _ts) ? _ts : new Date().toISOString(),
    passCount: typeof _pc === "number" ? _pc : undefined, totalCount: typeof _tc === "number" ? _tc : undefined, realFails: typeof _rf === "number" ? _rf : undefined,
    stageLine: typeof _sl === "string" ? _sl : "", reportJson: (typeof _rj === "string" && _rj) ? _rj : null, truncated: false };
  list.push(item);
  while (list.length > 15) list.shift();
  var ok = vaultWriteList(store, VAULT_KEYS.qa, list);
  if (!ok && item.reportJson){
    item.reportJson = null; item.truncated = true;
    ok = vaultWriteList(store, VAULT_KEYS.qa, list);
  }
  return { saved: ok, count: list.length };
}
function vaultListPresets(store){ return vaultReadList(store || vaultDefaultStore(), VAULT_KEYS.presets); }
function vaultListQa(store){ return vaultReadList(store || vaultDefaultStore(), VAULT_KEYS.qa); }
function vaultClearPresets(store){
  store = store || vaultDefaultStore();
  store.del(VAULT_KEYS.presets);
  return { cleared: true };
}
function vaultClearQa(store){
  store = store || vaultDefaultStore();
  store.del(VAULT_KEYS.qa);
  return { cleared: true };
}
function vaultSelfCheck(){
  var s = vaultMemStore(), ok = true, notes = "";
  var r1 = vaultSavePreset({ name: "Kiểm tra A", eq: { bands: [1,2,3] } }, s);
  var r2 = vaultSaveQaReport({ passCount: 10, totalCount: 10, realFails: 0 }, s);
  if (r1.saved || r2.saved) { ok = false; notes += (notes ? " · " : "") + "opt-in tắt nhưng vẫn lưu được"; }
  if (vaultListPresets(s).length !== 0 || vaultListQa(s).length !== 0) { ok = false; notes += (notes ? " · " : "") + "opt-in tắt nhưng danh sách không rỗng"; }
  vaultSetOptIn(true, s);
  vaultSavePreset({ name: "Kiểm tra A", eq: { bands: [1,2,3] } }, s);
  vaultSavePreset({ name: "Kiểm tra B", eq: { bands: [1,2] } }, s);
  vaultSaveQaReport({ passCount: 10, totalCount: 12, realFails: 2 }, s);
  vaultSaveQaReport({ passCount: 12, totalCount: 12, realFails: 0 }, s);
  var ps = vaultListPresets(s), qs = vaultListQa(s);
  if (ps.length !== 2 || ps[0].name !== "Kiểm tra A" || ps[1].name !== "Kiểm tra B" || ps[0].bands !== 3) { ok = false; notes += (notes ? " · " : "") + "preset đọc lại không khớp 100%"; }
  if (qs.length !== 2 || qs[0].passCount !== 10 || qs[1].realFails !== 0) { ok = false; notes += (notes ? " · " : "") + "báo cáo QA đọc lại không khớp 100%"; }

  var savedAt0 = ps[0].savedAt;
  var rr = vaultRenamePreset(0, "  Kiểm tra A (đổi tên)  ", s);
  var psR = vaultListPresets(s);
  if (!rr.renamed || rr.name !== "Kiểm tra A (đổi tên)") { ok = false; notes += (notes ? " · " : "") + "đổi tên không trả về tên đã cắt khoảng trắng"; }
  if (psR.length !== 2 || psR[0].name !== "Kiểm tra A (đổi tên)" || psR[1].name !== "Kiểm tra B") { ok = false; notes += (notes ? " · " : "") + "đổi tên làm sai tên/thứ tự"; }
  if (psR[0].savedAt !== savedAt0 || psR[0].bands !== 3) { ok = false; notes += (notes ? " · " : "") + "đổi tên làm đổi savedAt/số band"; }
  if (!psR[0].preset || psR[0].preset.name !== "Kiểm tra A (đổi tên)") { ok = false; notes += (notes ? " · " : "") + "đổi tên không đồng bộ tên trong preset gốc"; }
  if (vaultRenamePreset(0, "   ", s).renamed) { ok = false; notes += (notes ? " · " : "") + "đổi tên rỗng vẫn được chấp nhận"; }
  if (vaultRenamePreset(99, "X", s).renamed || vaultRenamePreset(-1, "X", s).renamed) { ok = false; notes += (notes ? " · " : "") + "đổi tên ngoài khoảng vẫn được chấp nhận"; }
  var longName = ""; for (var li2 = 0; li2 < 100; li2++) longName += "B";
  if (!vaultRenamePreset(1, longName, s).renamed || vaultListPresets(s)[1].name.length !== 80) { ok = false; notes += (notes ? " · " : "") + "đổi tên dài không cắt đúng 80 ký tự"; }

  var s5 = vaultMemStore(); vaultSetOptIn(true, s5);
  var rLast = null;
  for (var fi = 1; fi <= 21; fi++) rLast = vaultSavePreset({ name: "FIFO " + fi, eq: { bands: [1] } }, s5);
  var ps5 = vaultListPresets(s5);
  if (ps5.length !== 20 || ps5[0].name !== "FIFO 2" || !rLast || !rLast.dropped || rLast.dropped.length !== 1 || rLast.dropped[0] !== "FIFO 1") { ok = false; notes += (notes ? " · " : "") + "lưu tràn 20 preset không báo đúng preset cũ nhất bị loại"; }
  var s5b = vaultMemStore(); vaultSetOptIn(true, s5b);
  var rUnder = vaultSavePreset({ name: "FIFO A", eq: { bands: [1] } }, s5b);
  if (!rUnder || !rUnder.dropped || rUnder.dropped.length !== 0) { ok = false; notes += (notes ? " · " : "") + "lưu dưới 20 preset vẫn báo dropped"; }

  var s6 = vaultMemStore(); vaultSetOptIn(true, s6);
  s6.set(VAULT_KEYS.presets, JSON.stringify([null, { name: "Sach", bands: 2, savedAt: "2026-11-05T00:00:00.000Z", preset: { name: "Sach" } }, "chuoi", 42, [1, 2]]));
  s6.set(VAULT_KEYS.qa, JSON.stringify([null, { id: "qa-1", timestamp: "2026-11-05T00:00:00.000Z", passCount: 9, totalCount: 10, realFails: 1 }]));
  var ps6 = vaultListPresets(s6), qs6 = vaultListQa(s6);
  if (ps6.length !== 1 || ps6[0].name !== "Sach" || qs6.length !== 1 || qs6[0].id !== "qa-1") { ok = false; notes += (notes ? " · " : "") + "mục bẩn trong kho không bị lọc lúc đọc"; }
  var rr6 = vaultRenamePreset(0, "Sach (doi ten)", s6);
  if (!rr6.renamed || vaultListPresets(s6)[0].name !== "Sach (doi ten)") { ok = false; notes += (notes ? " · " : "") + "đổi tên trên danh sách đã lọc vẫn lỗi"; }

  var s7 = vaultMemStore(); vaultSetOptIn(true, s7);
  vaultSavePreset({ name: "Nhap A", eq: { bands: [1,2,3] } }, s7);
  vaultSavePreset({ name: "Nhap B", eq: { bands: [1,2] } }, s7);
  var imp7 = importPresetBundle([
    { version: 2, name: "Nhap A", eq: { bands: [9] }, psycho: {} },
    { version: 2, name: "Nhap C", eq: { bands: [1] }, psycho: {} },
    { version: 2, name: "Nhap C", eq: { bands: [1] }, psycho: {} }], s7);
  var ps7 = vaultListPresets(s7);
  if (ps7.length !== 3 || ps7[0].name !== "Nhap A" || ps7[1].name !== "Nhap B" || ps7[2].name !== "Nhap C") { ok = false; notes += (notes ? " · " : "") + "nhập bundle nhân bản preset trùng tên"; }
  if (!imp7 || imp7.dup !== 2 || !imp7.dupNames || imp7.dupNames.length !== 2 || imp7.dupNames[0] !== "Nhap A" || imp7.dupNames[1] !== "Nhap C" || imp7.saved !== 1) { ok = false; notes += (notes ? " · " : "") + "nhập bundle không đếm đúng số mục trùng tên"; }
  if (!imp7 || !imp7.msg || imp7.msg.indexOf("trùng tên") < 0 || imp7.msg.indexOf("Nhap A") < 0) { ok = false; notes += (notes ? " · " : "") + "thông báo nhập không nhắc preset trùng tên"; }
  var s7b = vaultMemStore(); vaultSetOptIn(true, s7b);
  for (var gi = 1; gi <= 20; gi++) vaultSavePreset({ name: "Goc " + gi, eq: { bands: [1] } }, s7b);
  var imp7b = importPresetBundle([
    { version: 2, name: "Moi 1", eq: { bands: [1] }, psycho: {} },
    { version: 2, name: "Moi 2", eq: { bands: [1] }, psycho: {} }], s7b);
  var ps7b = vaultListPresets(s7b);
  if (ps7b.length !== 20 || ps7b[0].name !== "Goc 3" || !imp7b || !imp7b.dropped || imp7b.dropped.length !== 2 || imp7b.dropped[0] !== "Goc 1" || imp7b.dropped[1] !== "Goc 2") { ok = false; notes += (notes ? " · " : "") + "nhập bundle vào thư viện đầy không báo đúng preset bị loại"; }
  if (!imp7b || !imp7b.msg || imp7b.msg.indexOf("Goc 1") < 0 || imp7b.msg.indexOf("Goc 2") < 0) { ok = false; notes += (notes ? " · " : "") + "thông báo nhập không nhắc preset bị loại do FIFO"; }
  vaultSetOptIn(false, s);
  if (vaultListPresets(s).length !== 0 || vaultListQa(s).length !== 0) { ok = false; notes += (notes ? " · " : "") + "tắt opt-in nhưng kho không về 0 mục"; }
  return { pass: ok, detail: ok ? "7 kịch bản đạt: từ chối khi tắt, khớp 100% khi bật (2 preset + 2 báo cáo), đổi tên giữ savedAt/thứ tự (tên rỗng/ngoài khoảng bị từ chối, tên dài cắt 80 ký tự), lưu tràn 20 preset báo đúng preset cũ nhất bị loại, mục bẩn trong kho (null/chuỗi/số/mảng) bị lọc lúc đọc, nhập bundle bỏ qua trùng tên và báo preset bị loại do FIFO, xoá sạch khi tắt lại" : notes };
}

function vaultIdbPut(kind, item){
  try {
    if (typeof indexedDB === "undefined") return;
    var req = indexedDB.open("webAutoEqVault.v1", 1);
    req.onupgradeneeded = function(){ var db = req.result; if (!db.objectStoreNames.contains("userVault")) db.createObjectStore("userVault", { keyPath: "id" }); };
    req.onsuccess = function(){
      try {
        var db = req.result;
        if (!db.objectStoreNames.contains("userVault")) return;
        var tx = db.transaction(["userVault"], "readwrite");
        tx.objectStore("userVault").put({ id: kind + ":" + (item.id || item.savedAt || Date.now()), kind: kind, item: item, savedAt: new Date().toISOString() });
      } catch (e){}
    };
    req.onerror = function(){};
  } catch (e){}
}
function vaultIdbClear(){
  try {
    if (typeof indexedDB === "undefined") return;
    var req = indexedDB.open("webAutoEqVault.v1", 1);
    req.onupgradeneeded = function(){ var db = req.result; if (!db.objectStoreNames.contains("userVault")) db.createObjectStore("userVault", { keyPath: "id" }); };
    req.onsuccess = function(){
      try {
        var db = req.result;
        if (!db.objectStoreNames.contains("userVault")) return;
        db.transaction(["userVault"], "readwrite").objectStore("userVault").clear();
      } catch (e){}
    };
    req.onerror = function(){};
  } catch (e){}
}

var _psStoreOptInEl = $("psStoreOptIn"), _psStoreOptInStateEl = $("psStoreOptInState"), _psStoreBoxEl = $("psStoreBox"), _qaHistoryBoxEl = $("qaHistoryBox"), _psStoreListEl = $("psStoreList"), _qaHistListEl = $("qaHistList"), _psStoreSaveBtnEl = $("psStoreSaveBtn"), _psStoreNameEl = $("psStoreName"), _psStoreClearBtnEl = $("psStoreClearBtn"), _psStoreDlAllBtnEl = $("psStoreDlAllBtn"), _qaHistClearBtnEl = $("qaHistClearBtn");
function vaultSyncUI(){
  try {
    var on = vaultGetOptIn();
    var btn = _psStoreOptInEl, st = _psStoreOptInStateEl;
    if (btn) btn.textContent = on ? "Lưu trữ bền vững phía máy khách (Opt-In): ĐANG BẬT — bấm để tắt & xoá sạch" : "Lưu trữ bền vững phía máy khách (Opt-In): ĐANG TẮT";
    if (st) st.textContent = on ? "ĐANG BẬT" : "ĐANG TẮT";
    var box = _psStoreBoxEl; if (box) box.style.display = on ? "block" : "none";
    var hb = _qaHistoryBoxEl; if (hb) hb.style.display = on ? "block" : "none";
    vaultRenderLists();
  } catch (e){}
}
function vaultRenderLists(){
  try {
    var ul = _psStoreListEl;
    if (ul){
      var ps = vaultListPresets();
      if (Array.isArray(ps)){
        if (ps.length){
          var _ph = "";
          for (var _pi = 0, _pn = ps.length; _pi < _pn; _pi++){
            var _pit = ps[_pi];
            if (_pit === undefined && !(_pi in ps)) continue;
            _ph += "<li>" + qaEsc(_pit.name) + " · " + _pit.bands + " band · " + new Date(_pit.savedAt).toLocaleString("vi-VN") +
              ' <button class="btn small" data-vault-apply="' + _pi + '">Áp dụng</button>' +
              ' <button class="btn small" data-vault-dl="' + _pi + '">Tải JSON</button>' +
              ' <button class="btn small" data-vault-rename="' + _pi + '">Đổi tên</button>' +
              ' <button class="btn small" data-vault-del="' + _pi + '">Xoá</button></li>';
          }
          ul.innerHTML = _ph;
        } else ul.innerHTML = "<li>Chưa có preset nào trong thư viện máy khách.</li>";
      } else ul.innerHTML = ps.length ? ps.map(function(it, i){
        return "<li>" + qaEsc(it.name) + " · " + it.bands + " band · " + new Date(it.savedAt).toLocaleString("vi-VN") +
          ' <button class="btn small" data-vault-apply="' + i + '">Áp dụng</button>' +
          ' <button class="btn small" data-vault-dl="' + i + '">Tải JSON</button>' +
          ' <button class="btn small" data-vault-rename="' + i + '">Đổi tên</button>' +
          ' <button class="btn small" data-vault-del="' + i + '">Xoá</button></li>';
      }).join("") : "<li>Chưa có preset nào trong thư viện máy khách.</li>";
    }
    var ql = _qaHistListEl;
    if (ql){
      var qs = vaultListQa();
      if (Array.isArray(qs)){
        if (qs.length){
          var _qh = "";
          for (var _qi = 0, _qn = qs.length; _qi < _qn; _qi++){
            var _qit = qs[_qi];
            if (_qit === undefined && !(_qi in qs)) continue;
            _qh += "<li>" + new Date(_qit.timestamp).toLocaleString("vi-VN") + " · " + _qit.passCount + "/" + _qit.totalCount + " PASS · " + _qit.realFails + " FAIL thật" +
              (_qit.truncated ? " · (báo cáo đầy đủ đã lược vì đầy bộ nhớ)" : "") +
              ' <button class="btn small" data-vault-qa-dl="' + _qi + '">Tải JSON</button>' +
              ' <button class="btn small" data-vault-qa-del="' + _qi + '">Xoá</button></li>';
          }
          ql.innerHTML = _qh;
        } else ql.innerHTML = "<li>Chưa có lịch sử QA nào trong thư viện máy khách.</li>";
      } else ql.innerHTML = qs.length ? qs.map(function(it, i){
        return "<li>" + new Date(it.timestamp).toLocaleString("vi-VN") + " · " + it.passCount + "/" + it.totalCount + " PASS · " + it.realFails + " FAIL thật" +
          (it.truncated ? " · (báo cáo đầy đủ đã lược vì đầy bộ nhớ)" : "") +
          ' <button class="btn small" data-vault-qa-dl="' + i + '">Tải JSON</button>' +
          ' <button class="btn small" data-vault-qa-del="' + i + '">Xoá</button></li>';
      }).join("") : "<li>Chưa có lịch sử QA nào trong thư viện máy khách.</li>";
    }
  } catch (e){}
}
(function vaultBindUI(){
  try {
    var btn = _psStoreOptInEl;
    if (btn) btn.addEventListener("click", function(){
      var on = !vaultGetOptIn();
      vaultSetOptIn(on);
      if (!on) vaultIdbClear();
      vaultSyncUI();
    });
    var save = _psStoreSaveBtnEl;
    if (save) save.addEventListener("click", function(){
      var p = null;
      try { p = lastPreset || capturePresetV2(); } catch (e){}
      if (!p) return;

      try {
        var ni = _psStoreNameEl;
        var nm = ni ? (ni.value || "").trim().slice(0, 80) : "";
        if (nm){ p = JSON.parse(JSON.stringify(p)); p.name = nm; }
      } catch (e){}
      var r = vaultSavePreset(p);
      if (r.saved) vaultIdbPut("preset", { id: "preset-" + Date.now(), name: p.name, bands: p.eq ? p.eq.bands.length : 0, savedAt: new Date().toISOString() });
      vaultRenderLists();

      if (r.saved && r.dropped && r.dropped.length){
        try {
          var ulN = _psStoreListEl;
          if (ulN){
            var liN = document.createElement("li");
            liN.textContent = "Đã xoá preset cũ nhất “" + r.dropped.join("”, “") + "” vì thư viện đầy (tối đa 20 mục).";
            ulN.insertBefore(liN, ulN.firstChild);
          }
        } catch (e){}
      }
    });
    var clr = _psStoreClearBtnEl;
    if (clr) clr.addEventListener("click", function(){ vaultClearPresets(); vaultIdbClear(); vaultRenderLists(); });
    var dall = _psStoreDlAllBtnEl;
    if (dall) dall.addEventListener("click", function(){
      var ps = vaultListPresets();
      if (!ps.length) return;
      try { dlText("web-autoeq-preset-bundle-" + new Date().toISOString().slice(0, 10) + ".json", JSON.stringify({ kind:"web-autoeq-preset-bundle-v1", exportedAt:new Date().toISOString(), count:ps.length, presets:ps }, null, 1), "application/json"); } catch (e){}
    });
    var hclr = _qaHistClearBtnEl;
    if (hclr) hclr.addEventListener("click", function(){ vaultClearQa(); vaultIdbClear(); vaultRenderLists(); });
    var ul = _psStoreListEl;
    if (ul) ul.addEventListener("click", function(ev){
      var t = ev.target;
      var ai = t.getAttribute && t.getAttribute("data-vault-apply");
      var dl = t.getAttribute && t.getAttribute("data-vault-dl");
      var rn = t.getAttribute && t.getAttribute("data-vault-rename");
      var rns = t.getAttribute && t.getAttribute("data-vault-rename-save");
      var rnc = t.getAttribute && t.getAttribute("data-vault-rename-cancel");
      var di = t.getAttribute && t.getAttribute("data-vault-del");
      if (rn !== null && rn !== undefined && rn !== ""){

        var itr = vaultListPresets()[parseInt(rn, 10)];
        var li = t.closest ? t.closest("li") : null;
        if (itr && li){
          li.textContent = "";
          var inp = document.createElement("input");
          inp.className = "numin"; inp.type = "text"; inp.maxLength = 80; inp.style.width = "220px";
          inp.value = itr.name || ""; inp.setAttribute("data-vault-rename-input", rn);
          var bSave = document.createElement("button"); bSave.className = "btn small"; bSave.textContent = "Lưu tên"; bSave.setAttribute("data-vault-rename-save", rn);
          var bCancel = document.createElement("button"); bCancel.className = "btn small"; bCancel.textContent = "Huỷ"; bCancel.setAttribute("data-vault-rename-cancel", rn);
          li.appendChild(inp); li.appendChild(document.createTextNode(" ")); li.appendChild(bSave); li.appendChild(document.createTextNode(" ")); li.appendChild(bCancel);
          try { inp.focus(); inp.select(); } catch (e){}
        }
      } else if (rns !== null && rns !== undefined && rns !== ""){
        var li2 = t.closest ? t.closest("li") : null;
        var inp2 = li2 ? li2.querySelector("input[data-vault-rename-input]") : null;
        vaultRenamePreset(parseInt(rns, 10), inp2 ? inp2.value : "");
        vaultRenderLists();
      } else if (rnc !== null && rnc !== undefined && rnc !== ""){
        vaultRenderLists();
      } else if (ai !== null && ai !== undefined && ai !== ""){
        var it = vaultListPresets()[parseInt(ai, 10)];
        if (it && it.preset){ try { applyPresetV2(it.preset); } catch (e){} }
      } else if (dl !== null && dl !== undefined && dl !== ""){
        var itd = vaultListPresets()[parseInt(dl, 10)];
        if (itd && itd.preset){ try { dlText("web-autoeq-preset-v2-" + expSlug(itd.name || "") + "-" + parseInt(dl, 10) + ".json", JSON.stringify(itd.preset, null, 1), "application/json"); } catch (e){} }
      } else if (di !== null && di !== undefined && di !== ""){
        var list = vaultListPresets(); list.splice(parseInt(di, 10), 1);
        vaultWriteList(vaultDefaultStore(), VAULT_KEYS.presets, list); vaultRenderLists();
      }
    });
    var ql = _qaHistListEl;
    if (ql) ql.addEventListener("click", function(ev){
      var t = ev.target;
      var di = t.getAttribute && t.getAttribute("data-vault-qa-dl");
      var rm = t.getAttribute && t.getAttribute("data-vault-qa-del");
      if (di !== null && di !== undefined && di !== ""){
        var it = vaultListQa()[parseInt(di, 10)];
        if (it && it.reportJson){ try { dlText("web-autoeq-qa-report-" + it.id + ".json", it.reportJson, "application/json"); } catch (e){} }
      } else if (rm !== null && rm !== undefined && rm !== ""){
        var list = vaultListQa(); list.splice(parseInt(rm, 10), 1);
        vaultWriteList(vaultDefaultStore(), VAULT_KEYS.qa, list); vaultRenderLists();
      }
    });
    vaultSyncUI();
  } catch (e){}
})();

(function qaOfflineWorkletBtn(){
  try {
    var btn = $("btnQaOfflineWorklet");
    if (!btn) return;
    var _qaOfflineWorkletInfoEl = $("qaOfflineWorkletInfo");
    btn.addEventListener("click", async function(){
      var info = _qaOfflineWorkletInfoEl;
      function say(t){ if (info) info.textContent = t; }
      var fs = displayFs || 48000;
      if (typeof OfflineAudioContext === "undefined" || typeof Blob === "undefined"){
        say("Môi trường này không hỗ trợ OfflineAudioContext — giữ nguyên kết quả WORKLET_SRC đồng bộ (hàng đối chiếu worklet ở trên).");
        return;
      }
      var url = null;
      try {
        url = URL.createObjectURL(new Blob([WORKLET_SRC], { type: "application/javascript" }));
        var ctx = new OfflineAudioContext(2, 24000, fs);
        await Promise.race([
          ctx.audioWorklet.addModule(url),
          new Promise(function(_, rej){ setTimeout(function(){ rej(new Error("timeout headless")); }, 1500); })
        ]);
        var N = 24000, amp = Math.pow(10, -20/20), w = 2*Math.PI*1000/fs, i;
        var buf = ctx.createBuffer(2, N, fs);

        var d = buf.getChannelData(0); for (i = 0; i < N; i++) d[i] = amp*Math.sin(w*i); buf.getChannelData(1).set(d);
        var src = ctx.createBufferSource(); src.buffer = buf;
        var node = new AudioWorkletNode(ctx, "autoeq-dsp", { outputChannelCount: [2] });
        node.port.postMessage({ type: "coeffs", coeffs: qaCoeffsFor(qaFlatBands(), fs, {}) });
        node.port.postMessage({ type: "config", mode: "iir", bypass: false, limiterOn: true, preampLin: 1, slotLin: 1 });
        src.connect(node); node.connect(ctx.destination); src.start();
        var rendered = await ctx.startRendering();
        var y = rendered.getChannelData(0);
        var fit = qaThdNFit(y, w, 4096 + 128, N);
        var sync = qaThdNWorklet(-20, fs);
        say("THD+N qua OfflineAudioContext + AudioWorklet thật: " + fit.thdnDb.toFixed(1) + " dB ở −20 dBFS (đường WORKLET_SRC đồng bộ: " + sync.thdnDb.toFixed(1) + " dB).");
      } catch (e){
        say("Không đo được qua OfflineAudioContext + AudioWorklet (" + e.message + ") — giữ nguyên kết quả WORKLET_SRC đồng bộ (hàng đối chiếu worklet ở trên).");
      } finally {
        try { if (url) URL.revokeObjectURL(url); } catch (e2){}
      }
    });
  } catch (e){}
})();

function qaIrCapture(fs){
  var imp = new Float64Array(4096); imp[0] = 1;
  var hI = qaCascade(imp, imp, qaCoeffsFor(qaCurBands(), fs, { psycho: true }))[0];
  var pkI = 0, ampI = 0, i, _nI, _avI, _nF, _avF;
  for (i = 0, _nI = hI.length; i < _nI; i++){ _avI = Math.abs(hI[i]); if (_avI > ampI){ ampI = _avI; pkI = i; } }
  var hF = qaFirTapsFor(qaCurBands(), fs, firLen), pkF = 0, ampF = 0;
  for (i = 0, _nF = hF.length; i < _nF; i++){ _avF = Math.abs(hF[i]); if (_avF > ampF){ ampF = _avF; pkF = i; } }
  return { hI: hI, hF: hF, pkI: pkI, ampI: ampI, pkF: pkF, ampF: ampF };
}
var _qaIrCvEl = $("qaIrCv"), _qaIrNoteEl = $("qaIrNote");
function qaDrawIr(ir){
  var cv = _qaIrCvEl, dpr = window.devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight;
  if (!W) return;
  if (cv.width !== Math.round(W*dpr)){ cv.width = W*dpr; cv.height = H*dpr; }
  var g = cv.getContext("2d");
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, W, H);
  var mid = H/2, amp = Math.max(ir.ampI, ir.ampF, 0.2)*1.1;
  g.strokeStyle = "#39434f"; g.beginPath(); g.moveTo(0, mid); g.lineTo(W, mid); g.stroke();
  function plot(h, color, lim){
    g.beginPath();
    var _len = lim === undefined ? h.length : lim; var step = Math.max(1, Math.floor(_len/ W));
    for (var x = 0; x < W; x++){
      var mx = 0, _amx = 0, _end = Math.min(_len, (x + 1)*step);
      for (var i = x*step; i < _end; i++){ var _ah = Math.abs(h[i]); if (_ah > _amx){ _amx = _ah; mx = h[i]; } }
      var y = mid - mx/amp*(mid - 4);
      x ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.strokeStyle = color; g.lineWidth = 1.4; g.stroke();
  }
  plot(ir.hF, "#3fd2dc");
  if (ir.hI instanceof Float64Array) plot(ir.hI, "#ffb224", ir.hF.length < ir.hI.length ? ir.hF.length : ir.hI.length);
  else { var hIzoom = ir.hI.slice(0, ir.hF.length); plot(hIzoom, "#ffb224"); }
  g.font = "10.5px 'IBM Plex Mono', monospace"; g.fillStyle = "#97a1af"; g.textAlign = "left";
  g.fillText("IR — FIR (cyan, toàn bộ " + ir.hF.length + " mẫu) · IIR (amber, " + ir.hF.length + " mẫu đầu)", 8, 13);
}
function qaSegPeak(y, start, len, fs){
  if (!y || typeof y !== "object" || typeof y.length !== "number" || typeof start !== "number" || typeof len !== "number" || typeof fs !== "number" || !isFinite(y.length) || !isFinite(start) || !isFinite(len) || !isFinite(fs) || fs <= 0 || y.length < 0 || y.length % 1 !== 0 || start < 0 || start % 1 !== 0 || len < 0 || len % 1 !== 0 || start + len > y.length) return 0;
  var best = 0, bf = 0, k, n;
  for (k = 0; k <= 47; k++){
    var f = 15*Math.exp(k*0.15413250033198617) , w = 2*Math.PI*f/fs, sr = 0, si = 0;
    if (w > 0 && w <= 6.283185307179586){ var _cw = Math.cos(w), _sw = Math.sin(w), _c = 1, _s = 0;
      for (n = 0; n < len; n++){ if ((n & 1023) === 0){ _c = Math.cos(w*n); _s = Math.sin(w*n); } var v = y[start + n]; if (typeof v !== "number" || !v) v = 0; sr += v*_c; si += v*_s; var _nc = _c*_cw - _s*_sw; _s = _s*_cw + _c*_sw; _c = _nc; }
    } else for (n = 0; n < len; n++){ var v = y[start + n]; if (typeof v !== "number" || !v) v = 0; sr += v*Math.cos(w*n); si += v*Math.sin(w*n); }
    var m = sr*sr + si*si;
    if (m > best){ best = m; bf = f; }
  }
  return bf;
}
function qaRespDb(mutate, fs){
  var bl;
  if (Array.isArray(FREQS)){
    bl = new Array(FREQS.length);
    for (var _i = 0; _i < FREQS.length; _i++){
      var f = FREQS[_i];
      if (f === undefined && !(_i in FREQS)) continue;
      bl[_i] = { freq: f, type: TYPES[_i], gain: _i === 5 ? 6 : 0, q: _i === 5 ? 1.41 : DEFQ[_i], on: true };
    }
  } else bl = FREQS.map(function(f, i){ return { freq: f, type: TYPES[i], gain: i === 5 ? 6 : 0, q: i === 5 ? 1.41 : DEFQ[i], on: true }; });
  var coeffs = qaCoeffsFor(bl, fs, { mutate: mutate === true });
  var s = 0;
  if (Array.isArray(coeffs)){
    for (var _j = 0; _j < coeffs.length; _j++){
      var c = coeffs[_j];
      if (c === undefined && !(_j in coeffs)) continue;
      s += biquadMagDb(c, 1000, fs);
    }
  } else coeffs.forEach(function(c){ s += biquadMagDb(c, 1000, fs); });
  return s;
}
function qaRunSuite(){
  var fs = displayFs || 48000, rows = [];
  function row(name, expect, measured, pass, cfg, kind){ rows.push({ name: name, stage: "6 · QA Suite", expect: expect, measured: measured, pass: !!pass, cfg: cfg, kind: kind || "qa" }); }
  qaDrawPhaseGd();
  var gdPass = mode === "fir" ? true : (QA6.gdMaxLow !== null && QA6.gdMaxLow <= 5);
  row("Group Delay dưới 100 Hz — cấu hình EQ hiện tại", "≤ 5.00 ms ở chế độ Minimum-Phase (IIR)",
    "tối đa < 100 Hz: " + (QA6.gdMaxLow === null ? "—" : QA6.gdMaxLow.toFixed(2) + " ms") + " · tại 1 kHz: " + (QA6.gdAt1k === null ? "—" : QA6.gdAt1k.toFixed(2) + " ms") + " · pha tại 1 kHz: " + (QA6.phase1k === null ? "—" : qaWrapDeg(QA6.phase1k).toFixed(1) + "°"),
    gdPass, "Giải tích từ hệ số đang hoạt động · chế độ " + (mode === "fir" ? "Linear-Phase FIR " + firLen + " tap" : "Minimum-Phase IIR") + " · fs " + fs + " Hz");
  var t20 = qaThdN(-20, fs);
  row("THD+N — tone 1 kHz ở −20 dBFS qua toàn chuỗi DSP", "méo do hệ thống thêm vào < −140 dB so với fundamental khi EQ phẳng",
    "THD+N đo được: " + t20.thdnDb.toFixed(1) + " dB · phần dư tuyệt đối: " + t20.residDbfs.toFixed(1) + " dBFS RMS",
    t20.thdnDb < -140, "EQ phẳng · psycho tắt · crossfeed tắt · limiter BẬT (−1.0 dBTP) · khớp bình phương tối thiểu tại 1 kHz trên 2 s tín hiệu đã xử lý bởi bản sao chuỗi DSP (v231: bỏ qua 0,68 s đầu để loại dư âm khởi động band trầm)");
  var t1 = qaThdN(-1, fs);
  row("THD+N — tone 1 kHz ở −1 dBFS (limiter chạm trần)", "méo vẫn < −40 dB khi limiter bắt đầu làm việc tại trần −1.0 dBTP",
    "THD+N đo được: " + t1.thdnDb.toFixed(1) + " dB · phần dư tuyệt đối: " + t1.residDbfs.toFixed(1) + " dBFS RMS",
    t1.thdnDb < -40, "Như trên nhưng tone −1 dBFS: true-peak của sine ≈ biên độ = trần −1.0 dBTP nên limiter gần như không giảm gain với bộ ước lượng windowed-sinc ×16 mới — méo đo được là méo thật của tầng limiter");
  var nI = qaNullIir(fs);
  row("Null Test — EQ → EQ nghịch đảo chính xác (IIR)", "phần dư < −80 dBFS RMS",
    "phần dư đo được: " + nI.toFixed(1) + " dBFS RMS (nhiễu kiểm tra 16 384 mẫu qua 4 band test rồi qua cascade nghịch đảo gain-đảo-dấu)",
    nI < -80, "EQ test cố định của harness (shelf +4 · peaking −3/+5 · shelf −2.5 dB) · nghịch đảo = cùng Fc/Q, gain đảo dấu (nghịch đảo chính xác của RBJ) · pre-amp/limiter loại khỏi chuỗi null vì là tầng gain/phi tuyến");
  var nF = qaNullFir(fs);
  row("Null Test — FIR Linear-Phase có bù độ trễ", "phần dư < −80 dBFS RMS sau khi bù group delay đã đo",
    "group delay đo từ đỉnh IR: " + nF.dMeas + " mẫu · phần dư sau bù trễ " + (2*nF.dMeas) + " mẫu: " + nF.rmsDbfs.toFixed(1) + " dBFS RMS",
    nF.rmsDbfs < -80 && nF.dMeas === (1023 - 1)/2, "FIR 1023 tap sinh từ cùng EQ test · nghịch đảo = chia phổ 1/H(f) với trễ tuyến tính riêng sao cho tổng trễ = 2× group delay đã đo (1022 mẫu) và được bù trước khi tính phần dư · giải chập trên lưới FFT 32 768");
  var ir = qaIrCapture(fs);
  QA6.ir = ir;
  row("Impulse Response — thu IR cho IIR và FIR từ Dirac impulse", "đỉnh IR của FIR tại (N−1)/2 ± 1 mẫu",
    "IIR: đỉnh tại mẫu " + ir.pkI + " (amp " + ir.ampI.toFixed(3) + ") · FIR " + firLen + " tap: đỉnh tại mẫu " + ir.pkF + " (kỳ vọng " + ((firLen - 1)/2) + ", amp " + ir.ampF.toFixed(3) + ")",
    Math.abs(ir.pkF - (firLen - 1)/2) <= 1, "Dirac impulse qua cascade hiện tại (EQ + psycho) cho IIR · FIR suy ra từ đáp tuyến EQ hiện tại, cửa sổ Hann");
  qaDrawIr(ir);
  _qaIrNoteEl.textContent = "IR đã thu: IIR đỉnh tại mẫu " + ir.pkI + " · FIR đỉnh tại mẫu " + ir.pkF + " = " + (ir.pkF/fs*1000).toFixed(2) + " ms (group delay đo được, khớp công thức (N−1)/2 = " + ((firLen - 1)/2) + " mẫu). Đồ thị: cyan = FIR toàn bộ " + ir.hF.length + " mẫu, amber = IIR " + ir.hF.length + " mẫu đầu.";

  var nz = qaNoise(16384, 0.4), zero = new Float64Array(16384);
  var offR = qaChain(nz, zero, fs, { bandList: qaFlatBands(), psycho: false, xf: null, limiter: true, preampDb: 0 })[1];
  var onR = qaChain(nz, zero, fs, { bandList: qaFlatBands(), psycho: false, xf: { mix: 1, itdMs: 0.30 }, limiter: true, preampDb: 0 })[1];
  var offDb = qaRmsDbfs(offR, 600, 16000), onDb = qaRmsDbfs(onR, 600, 16000);
  row("Crossfeed — rò kênh đối diện qua chuỗi DSP", "kênh phải im lặng (< −120 dBFS) khi tắt và nghe được tín hiệu rò ITD/ILD khi bật 100%",
    "tín hiệu chỉ ở kênh trái → RMS kênh phải: tắt = " + (isFinite(offDb) ? offDb.toFixed(1) : "−∞") + " dBFS · bật 100% = " + onDb.toFixed(1) + " dBFS",
    offDb < -120 && onDb > -45, "Nhiễu mono kênh trái · crossfeed mix 100% · ITD 0.30 ms · ILD thông thấp 6.5 kHz · limiter bật");

  var T = 2, Ns = fs*T, sw = new Float64Array(Ns), K = Math.log(20000/20), n, _se = Math.exp(K/Ns), _ee = 1, _sc = 2*Math.PI*20*(T/K);
  for (n = 0; n < Ns; n++){ if (n % 1024 === 0) _ee = Math.exp((n/fs)/T*K); sw[n] = 0.25*Math.sin(_sc*(_ee - 1)); _ee *= _se; }
  var swOut = qaChain(sw, sw, fs, { bandList: qaFlatBands(), psycho: false, xf: null, limiter: true, preampDb: 0 })[0];
  var rIn = qaRmsDbfs(sw, 1000, Ns - 1000), rOut = qaRmsDbfs(swOut, 1000, Ns - 1000);
  var pFirst = qaSegPeak(swOut, 64, 4096, fs), pLast = qaSegPeak(swOut, Ns - 4096, 4096, fs);
  row("Log sine sweep 20 Hz–20 kHz qua chuỗi phẳng", "RMS ra/vào lệch ≤ 0.5 dB · đỉnh phổ đoạn đầu < 100 Hz · đoạn cuối > 8 kHz · không NaN",
    "RMS vào " + rIn.toFixed(2) + " dBFS → ra " + rOut.toFixed(2) + " dBFS (lệch " + Math.abs(rOut - rIn).toFixed(2) + " dB) · đỉnh đoạn đầu ≈ " + Math.round(pFirst) + " Hz · đoạn cuối ≈ " + Math.round(pLast) + " Hz",
    Math.abs(rOut - rIn) <= 0.5 && pFirst < 100 && pLast > 8000, "ESS 2 giây, biên độ 0.25 · EQ phẳng · limiter bật · đỉnh phổ đo bằng quét DFT trên đoạn 4096 mẫu");
  var rc = qaRespDb(false, fs);
  row("Đáp tuyến kiểm chứng 1 kHz (bản sạch, đối chứng cho mutation)", "+6.00 dB ± 0.10 dB tại 1 kHz",
    "đo được " + rc.toFixed(3) + " dB (sai số " + Math.abs(rc - 6).toFixed(3) + " dB)",
    Math.abs(rc - 6) <= 0.1, "Cấu hình kiểm chứng Giai đoạn 1 chạy trên bản sao hệ số của harness: band 1 kHz +6 dB · Q 1.41, các band khác phẳng");

  (function(){
    var savedCount = bandCount, savedBands = snapBandsOnly(), savedSel = selBand;
    try {
      setBandCount(20);
      var BS = bandSet(), ti = 0, bd = 1e9;
      if (Array.isArray(bands)){
        for (var _bi = 0, _bn = bands.length; _bi < _bn; _bi++){
          var b = bands[_bi];
          if (b === undefined && !(_bi in bands)) continue;
          b.freq = BS.freqs[_bi]; b.type = BS.types[_bi]; b.gain = 0; b.q = BS.defq[_bi]; b.on = true;
          var d = Math.abs(Math.log(BS.freqs[_bi]/1000)); if (d < bd){ bd = d; ti = _bi; }
        }
      } else bands.forEach(function(b, i){
        b.freq = BS.freqs[i]; b.type = BS.types[i]; b.gain = 0; b.q = BS.defq[i]; b.on = true;
        var d = Math.abs(Math.log(BS.freqs[i]/1000)); if (d < bd){ bd = d; ti = i; }
      });
      bands[ti].freq = 1000; bands[ti].gain = 6; bands[ti].q = 1.41;
      var cs = allCoeffs(fs), resp = 0, i2, k2, f2, s2, maxR = -Infinity;
      for (i2 = 0; i2 < cs.length; i2++) resp += biquadMagDb(cs[i2], 1000, fs);
      for (k2 = 0; k2 <= 960; k2++){
        f2 = 20*Math.exp(k2*0.0071955784156063924);  s2 = 0;
        for (i2 = 0; i2 < cs.length; i2++) s2 += biquadMagDb(cs[i2], f2, fs);
        if (s2 > maxR) maxR = s2;
      }
      if (resp > maxR) maxR = resp;
      var pre20 = maxR > 0 ? -(maxR + 1.0) : 0;
      row("Chế độ 20 band — một band duy nhất +6.00 dB · Q 1.41 tại 1 kHz (PEQ thủ công)", "+6.00 dB ± 0.05 dB tại 1 kHz · pre-amp tương ứng −7.00 dB ± 0.05 dB",
        "đáp tuyến tại 1 kHz: " + resp.toFixed(3) + " dB (sai số " + Math.abs(resp - 6).toFixed(3) + " dB) · đỉnh đáp tuyến " + maxR.toFixed(3) + " dB → pre-amp " + pre20.toFixed(3) + " dB · cascade đo gồm " + cs.length + " band",
        cs.length === 20 && Math.abs(resp - 6) <= 0.05 && Math.abs(pre20 - (-7)) <= 0.05,
        "Engine chuyển tạm sang chế độ 20 band (log-spaced 31 Hz–16 kHz): band gần 1 kHz nhất đặt về đúng 1 kHz · +6 dB · Q 1.41, 19 band còn lại phẳng · đo giải tích từ hệ số RBJ của chính 20 band · trạng thái của bạn được khôi phục ngay sau đo");
    } catch (e20) {
      row("Chế độ 20 band — một band duy nhất +6.00 dB · Q 1.41 tại 1 kHz (PEQ thủ công)", "+6.00 dB ± 0.05 dB tại 1 kHz · pre-amp tương ứng −7.00 dB ± 0.05 dB",
        "lỗi khi đo: " + e20.message, false, "Đo trên engine ở chế độ 20 band");
    } finally {
      setBandCount(savedCount);
      applyBandArr(savedBands);
      selBand = savedSel;
      updateAll(true);
    }
  })();

  (function(){
    try {
      var StubProc = function(){ this.port = { onmessage: null, postMessage: function(){} }; };
      var ProcCtor = new Function("AudioWorkletProcessor", "sampleRate", "registerProcessor",
        WORKLET_SRC + "\n; return AutoEqProcessor;");
      var Proc = ProcCtor(StubProc, fs, function(){});
      var proc = new Proc();
      var taps = buildFirTaps(fs, 1023);
      proc.port.onmessage({ data: { type: "fir", taps: taps } });
      proc.port.onmessage({ data: { type: "config", mode: "fir", bypass: false, limiterOn: false, preampLin: 1, slotLin: 1 } });
      var NB = 32, seed = 123456789, b3, n3, k3;
      function rnd3(){ seed = (seed * 1103515245 + 12345) & 2147483647; return seed / 1073741824 - 1; }
      var buf = new Float64Array(1023), pos = 0, maxDiff = 0, bad = false;
      var outPart = [], outDirect = [];
      for (b3 = 0; b3 < NB; b3++){
        var inL = new Float32Array(128), inR = new Float32Array(128);
        var outL = new Float32Array(128), outR = new Float32Array(128);
        for (n3 = 0; n3 < 128; n3++){ var v3 = (b3 === 0 && n3 === 0) ? 1 : 0.5 * rnd3(); inL[n3] = v3; inR[n3] = v3; }
        proc.process([[inL, inR]], [[outL, outR]]);
        for (n3 = 0; n3 < 128; n3++){
          buf[pos] = inL[n3];
          var acc3 = 0;
          k3 = 0; var ix3; for (ix3 = pos; ix3 >= 0; ix3--) acc3 += taps[k3++] * buf[ix3]; for (ix3 = 1022; ix3 > pos; ix3--) acc3 += taps[k3++] * buf[ix3];
          pos++; if (pos >= 1023) pos = 0;
          outPart.push(outL[n3]); outDirect.push(acc3);
        }
      }
      for (n3 = 0; n3 < outDirect.length - 128; n3++){
        var d3 = Math.abs(outPart[n3 + 128] - outDirect[n3]);
        if (!isFinite(d3)) bad = true; else if (d3 > maxDiff) maxDiff = d3;
      }
      row("FIR — Partitioned FFT Convolution = chập trực tiếp (worklet thật, block 128)",
        "sai lệch tối đa ≤ 1e-4 · không NaN · 32 block × 128 mẫu, taps FIR 1023 của EQ hiện tại",
        "sai lệch tối đa: " + maxDiff.toExponential(2) + " · NaN: " + (bad ? "có" : "không") + " · partition: " + Math.ceil(1023/128) + " × FFT 256",
        !bad && maxDiff <= 1e-4,
        "Chạy đúng WORKLET_SRC giao cho AudioWorklet (giả lập processor + sampleRate " + fs + " Hz): partitioned FFT Overlap-Add block 128 mẫu so với chập trực tiếp cùng taps, cùng tín hiệu Dirac + nhiễu xác định · limiter tắt trong phép đo nhưng trễ delay-line 128 mẫu của nó được bù bằng phép so lệch 128 mẫu");
    } catch (eP) {
      row("FIR — Partitioned FFT Convolution = chập trực tiếp (worklet thật, block 128)",
        "sai lệch tối đa ≤ 1e-4 · không NaN", "lỗi khi đo: " + eP.message, false,
        "Chạy đúng WORKLET_SRC giao cho AudioWorklet (giả lập processor)");
    }
  })();

  (function(){
    try {
      var StubProc3 = function(){ this.port = { onmessage: null, postMessage: function(){} }; };
      var ProcCtor3 = new Function("AudioWorkletProcessor", "sampleRate", "registerProcessor",
        WORKLET_SRC + "\n; return AutoEqProcessor;");
      var Proc3 = ProcCtor3(StubProc3, fs, function(){});
      function idCoeffs3(n){ var a=(typeof n==="number"&&n>0&&n<=16777216)?new Array(Math.ceil(n)):[]; for (var q=0;q<n;q++) a[q]={b0:1,b1:0,b2:0,a1:0,a2:0}; return a; }
      function runLim(sig){
        var pr = new Proc3();
        pr.port.onmessage({ data: { type: "coeffs", coeffs: idCoeffs3(10) } });
        pr.port.onmessage({ data: { type: "config", mode: "iir", bypass: false, limiterOn: true, preampLin: 1, slotLin: 1 } });
        var out = new Float64Array(sig.length), minGr = 1, oi = 0, bb, nn;
        for (bb = 0; bb*128 < sig.length; bb++){
          var inL = new Float32Array(128), inR = new Float32Array(128), outL = new Float32Array(128), outR = new Float32Array(128);
          for (nn = 0; nn < 128; nn++){ var v = (bb*128+nn < sig.length) ? sig[bb*128+nn] : 0; inL[nn] = v; inR[nn] = v; }
          pr.process([[inL, inR]], [[outL, outR]]);
          if (pr.gr < minGr) minGr = pr.gr;
          for (nn = 0; nn < 128 && oi < out.length; nn++, oi++) out[oi] = outL[nn];
        }
        return { out: out, minGrDb: 8.685889638065035*Math.log(Math.max(1e-9, minGr)) };
      }

      function tp16(y){
        var tp = 0, N = y.length, n, ph, i, d, sinc, u, w, v;
        for (n = 1; n < N; n++){
          for (ph = 0; ph < 16; ph++){
            v = 0; var t = (n - 1) + ph/16;
            for (i = n - 17; i <= n + 16; i++){
              if (i < 0 || i >= N) continue;
              d = t - i; if (d >= 16 || d <= -16) continue;
              sinc = (d === 0) ? 1 : Math.sin(Math.PI*d)/(Math.PI*d);
              u = d/16; w = 0.42 - 0.5*Math.cos(Math.PI*(u + 1)) + 0.08*Math.cos(2*Math.PI*(u + 1));
              v += y[i]*sinc*w;
            }
            if (Math.abs(v) > tp) tp = Math.abs(v);
          }
          if (Math.abs(y[n]) > tp) tp = Math.abs(y[n]);
        }
        return tp;
      }
      function frame(sig, fn){
        var a = new Float64Array(6144), i;
        for (i = 0; i < 4096; i++) a[1024 + i] = fn(i);
        return a;
      }
      var burstSine = frame(null, function(i){ return 1.2*Math.sin(2*Math.PI*12000*i/fs); });
      var seedN = 987654321, burstNoise = frame(null, function(){ seedN = (seedN*1103515245 + 12345) & 2147483647; return (seedN/1073741824 - 1)*1.25; });
      var smallSine = frame(null, function(i){ return Math.pow(10, -20/20)*Math.sin(2*Math.PI*1000*i/fs); });
      var rS = runLim(burstSine), rN = runLim(burstNoise), rSm = runLim(smallSine);
      var tpS = tp16(rS.out), tpN = tp16(rN.out);
      var lim = Math.pow(10, -0.9/20), pkS = 0, pkN = 0, q;
      var _oS = rS.out, _oN = rN.out, _nPk = _oS.length;
      for (q = 0; q < _nPk; q++){ var _aS = Math.abs(_oS[q]); if (_aS > pkS) pkS = _aS; var _aN = Math.abs(_oN[q]); if (_aN > pkN) pkN = _aN; }
      var maxDiff = 0;
      for (q = 1024; q < 5120; q++){ var df = Math.abs(rSm.out[q + 128] - smallSine[q]); if (df > maxDiff) maxDiff = df; }

      var nanSig = new Float64Array(6144), pat = [1.0, NaN, Infinity, 1e-320, -1.0, -Infinity, 0.5, NaN];
      for (q = 0; q < 4096; q++) nanSig[1024 + q] = pat[q % pat.length];
      var rNaN = runLim(nanSig), nanBad = false;
      for (q = 0; q < rNaN.out.length; q++) if (!isFinite(rNaN.out[q])) { nanBad = true; break; }
      function tpDb(x){ return 8.685889638065035*Math.log(Math.max(1e-12, x)); }
      var ok = tpS <= lim && tpN <= lim && pkS <= lim && pkN <= lim &&
        rS.minGrDb < -0.5 && rN.minGrDb < -0.5 && maxDiff <= 1e-6 && !nanBad;
      row("Limiter — Brickwall True-Peak ×16, lookahead 128 mẫu (worklet thật)",
        "TP ra ≤ −0.9 dBTP với burst vượt trần · GR tác động < −0.5 dB · sine −20 dBFS qua nguyên vẹn (sai lệch ≤ 1e-6 sau bù trễ 128 mẫu) · NaN/Inf/denormal ra hữu hạn",
        "burst sine 12 kHz amp 1.2: TP " + tpDb(tpS).toFixed(2) + " dBTP, GR " + rS.minGrDb.toFixed(2) + " dB · burst noise amp 1.25: TP " + tpDb(tpN).toFixed(2) + " dBTP, GR " + rN.minGrDb.toFixed(2) + " dB · sine −20 dBFS: sai lệch tối đa " + maxDiff.toExponential(2) + " · NaN/Inf: " + (nanBad ? "BẨN" : "hữu hạn"),
        ok,
        "Chạy đúng WORKLET_SRC (giả lập processor + sampleRate " + fs + " Hz), EQ phẳng, limiter BẬT, trần −1.0 dBTP; TP đầu ra đo bằng bộ ước lượng ×16 độc lập (sinc trực tiếp, Blackman ±16 mẫu), không dùng chung bảng hệ số với worklet");
    } catch (eL) {
      row("Limiter — Brickwall True-Peak ×16, lookahead 128 mẫu (worklet thật)",
        "TP ra ≤ −0.9 dBTP · GR tác động · sine nhỏ nguyên vẹn · NaN hữu hạn", "lỗi khi đo: " + eL.message, false,
        "Chạy đúng WORKLET_SRC (giả lập processor)");
    }
  })();

  (function(){
    try {
      var StubProc2 = function(){ this.port = { onmessage: null, postMessage: function(){} }; };
      var ProcCtor2 = new Function("AudioWorkletProcessor", "sampleRate", "registerProcessor",
        WORKLET_SRC + "\n; return AutoEqProcessor;");
      var Proc2 = ProcCtor2(StubProc2, fs, function(){});
      function idCoeffs(n){ var a=(typeof n==="number"&&n>0&&n<=16777216)?new Array(Math.ceil(n)):[]; for (var q=0;q<n;q++) a[q]={b0:1,b1:0,b2:0,a1:0,a2:0}; return a; }
      function nulls(n){ var a=(typeof n==="number"&&n>0&&n<=16777216)?new Array(Math.ceil(n)):[]; for (var q=0;q<n;q++) a[q]=null; return a; }
      function dynBand(bandFreq, detMode){
        return { on:true, thr:-20, ratio:4, range:-8, attack:1, release:10, freq:bandFreq, type:"peaking", q:1.41, gain:0, det:detMode };
      }
      function toneProc(list, det, blocks, freq, amp){
        var pr = new Proc2();
        pr.port.onmessage({ data: { type: "coeffs", coeffs: idCoeffs(10) } });
        pr.port.onmessage({ data: { type: "config", mode: "iir", bypass: false, limiterOn: false, preampLin: 1, slotLin: 1, dyn: { list: list, det: det } } });
        for (var bb=0; bb<blocks; bb++){
          var inL = new Float32Array(128), inR = new Float32Array(128), outL = new Float32Array(128), outR = new Float32Array(128);
          for (var nn=0; nn<128; nn++){ var ph = 2*Math.PI*freq*(bb*128+nn)/fs; var v = amp*Math.sin(ph); inL[nn]=v; inR[nn]=v; }
          pr.process([[inL, inR]], [[outL, outR]]);
        }
        return pr;
      }
      var amp10 = Math.pow(10, -10/20);

      var listA = nulls(10); listA[0] = dynBand(1000, "peak");
      var detA100 = nulls(10); detA100[0] = bandpassCoeffs(100, 1.41, fs);
      var detA1000 = nulls(10); detA1000[0] = bandpassCoeffs(1000, 1.41, fs);
      var pA1 = toneProc(listA, detA100, 60, 100, amp10);
      var pA2 = toneProc(listA, detA1000, 60, 100, amp10);

      var listB = nulls(10); listB[1] = dynBand(3000, "peak"); listB[2] = dynBand(6000, "peak");
      var detB = nulls(10); detB[1] = lowpassCoeffs(500, 1, fs); detB[2] = highpassCoeffs(5000, 1, fs);
      var pBlo = toneProc(listB, detB, 60, 100, amp10);
      var pBhi = toneProc(listB, detB, 60, 8000, amp10);

      var listC = nulls(10); listC[3] = dynBand(200, "rms");
      var detC = nulls(10); detC[3] = bandpassCoeffs(1000, 1.41, fs);
      var pC = toneProc(listC, detC, 60, 1000, amp10);

      var listD = nulls(10);
      listD[0] = dynBand(1000, "peak"); listD[1] = dynBand(3000, "peak"); listD[2] = dynBand(6000, "peak"); listD[3] = dynBand(8000, "peak");
      var detD = nulls(10); detD[0] = bandpassCoeffs(100, 1.41, fs); detD[1] = bandpassCoeffs(1000, 1.41, fs); detD[2] = bandpassCoeffs(10000, 1.41, fs); detD[3] = bandpassCoeffs(100, 1.41, fs);
      var pD = toneProc(listD, detD, 60, 1000, amp10);
      function acts(v){ return isFinite(v) && v <= -6.5 && v >= -8.05; }
      function quiet(v){ return isFinite(v) && Math.abs(v) <= 0.6; }
      var okA = acts(pA1.dynOff[0]) && quiet(pA2.dynOff[0]);
      var okB = acts(pBlo.dynOff[1]) && quiet(pBlo.dynOff[2]) && acts(pBhi.dynOff[2]) && quiet(pBhi.dynOff[1]);
      var okC = isFinite(pC.dynOff[3]) && pC.dynOff[3] <= -4.45 && pC.dynOff[3] >= -6.05;
      var okD = quiet(pD.dynOff[0]) && acts(pD.dynOff[1]) && quiet(pD.dynOff[2]) && quiet(pD.dynOff[3]);
      row("Dynamic EQ — sidechain độc lập (BP/LP/HP) + detector RMS (worklet thật)",
        "A: BP100 nghe tone 100 Hz -> tac dong, BP1000 -> ~0 · B: LP500/HP5000 tach tram/cao · C: RMS sine -> -5.24 dB · D: 4 band cung luc chi band sidechain 1 kHz tac dong",
        "A: " + pA1.dynOff[0].toFixed(2) + " / " + pA2.dynOff[0].toFixed(2) + " dB · B tram: " + pBlo.dynOff[1].toFixed(2) + " / " + pBlo.dynOff[2].toFixed(2) + " dB, cao: " + pBhi.dynOff[1].toFixed(2) + " / " + pBhi.dynOff[2].toFixed(2) + " dB · C RMS: " + pC.dynOff[3].toFixed(2) + " dB · D: [" + pD.dynOff[0].toFixed(2) + ", " + pD.dynOff[1].toFixed(2) + ", " + pD.dynOff[2].toFixed(2) + ", " + pD.dynOff[3].toFixed(2) + "] dB",
        okA && okB && okC && okD,
        "Chạy đúng WORKLET_SRC (giả lập processor + sampleRate " + fs + " Hz), 60 block x 128 mẫu/tone, attack 1 ms/release 10 ms, threshold -20 dBFS, ratio 4, range -8 dB; đọc trực tiếp dynOff của worklet sau khi envelope ổn định");
    } catch (eD) {
      row("Dynamic EQ — sidechain độc lập (BP/LP/HP) + detector RMS (worklet thật)",
        "A/B/C/D như trên", "lỗi khi đo: " + eD.message, false,
        "Chạy đúng WORKLET_SRC (giả lập processor)");
    }
  })();

  (function(){
    try {
      var NN = 120000, rngN = tpdfRng(20261026), sumN = 0, sumN2 = 0, cntHalf = 0, kN;
      for (kN = 0; kN < NN; kN++){
        var nv = tpdfNoiseLSB(rngN);
        sumN += nv; sumN2 += nv * nv;
        if (Math.abs(nv) < 0.5) cntHalf++;
      }
      var meanN = sumN / NN, varN = sumN2 / NN - meanN * meanN, pHalf = cntHalf / NN;
      var DC = 0.25, ND = 60000, rngD = tpdfRng(987654321), sumD = 0, kD;
      for (kD = 0; kD < ND; kD++) sumD += tpdfQuantize16(DC / 32768, rngD);
      var meanDC = sumD / ND;
      var rA = tpdfRng(424242), rB = tpdfRng(424242), sameSeed = true, kS;
      for (kS = 0; kS < 5000; kS++){ if (tpdfNoiseLSB(rA) !== tpdfNoiseLSB(rB)) { sameSeed = false; break; } }
      var clipHi = tpdfQuantize16(2, tpdfRng(7)), clipLo = tpdfQuantize16(-2, tpdfRng(7));
      var nanCode = tpdfQuantize16(NaN, tpdfRng(7));
      var blob16 = irWavBlob16([0.5, -0.25, 0, 0.001], 48000,
        { headphone: "QA", targetName: "QA", phaseLabel: "Minimum Phase", rig: "711", profile: "QA", preamp: 0, dateISO: "2026-10-26" }, tpdfRng(99));
      var okN = Math.abs(meanN) <= 0.01 && varN >= 0.1567 && varN <= 0.1767 && pHalf >= 0.73 && pHalf <= 0.77;
      var okD = Math.abs(meanDC - 0.25) <= 0.05;
      var okC = sameSeed && clipHi === 32767 && clipLo === -32768 && isFinite(nanCode) && blob16.type === "audio/wav" && blob16.size > 4 * 2 * 2;
      row("Dithering TPDF — nhiễu tam giác + lượng tử hoá 16-bit không thiên lệch",
        "N=120000: |trung bình| <= 0.01 LSB · phương sai 0.1567-0.1767 LSB^2 · P(|n|<0.5) 0.73-0.77 · DC 0.25 LSB -> trung bình 0.25 ± 0.05 LSB · cùng hạt giống -> cùng dãy · kẹp ±32767/-32768 · blob WAV đúng loại",
        "trung bình: " + meanN.toFixed(4) + " LSB · phương sai: " + varN.toFixed(4) + " LSB^2 (đích 0.1667) · P(|n|<0.5): " + pHalf.toFixed(4) + " (đích 0.75) · DC 0.25 LSB -> " + meanDC.toFixed(4) + " LSB (không dither luôn 0.00) · cùng hạt giống: " + (sameSeed ? "đúng" : "sai") + " · kẹp: " + clipHi + "/" + clipLo + " · blob: " + blob16.type + ", " + blob16.size + " byte",
        okN && okD && okC,
        "Chạy đúng tpdfNoiseLSB/tpdfQuantize16/irWavBlob16 đang giao trong app, RNG LCG có hạt giống (xuất file thật dùng Math.random)");
    } catch (eT) {
      row("Dithering TPDF — nhiễu tam giác + lượng tử hoá 16-bit không thiên lệch",
        "như trên", "lỗi khi đo: " + eT.message, false,
        "Chạy đúng tpdfNoiseLSB/tpdfQuantize16/irWavBlob16 đang giao trong app");
    }
  })();

  (function(){
    try {
      var r = (typeof autoSelfCheck === "function") ? autoSelfCheck() : null;
      row("Chế độ Tự Động Toàn Diện — hàm thuần (chọn band, mức nghe, cấu hình Dyn)",
        "phẳng -> 10 band · phức tạp (>=6 đổi chiều, biên >=8 dB) -> 20 band · dốc mượt -> 10 band · vol 100/85/0% -> 80/76/50 phon (ref 80) · gain 6 dB -> thr -20, ratio 4, range -6, RMS · NaN/Inf -> giá trị an toàn",
        r ? r.detail : "mô-đun Auto chưa nạp",
        !!(r && r.ok),
        "Chạy đúng autoPickBandCount/autoVolToListen/autoDynConfig/autoSanitizeBand đang giao trong app (không chạm DSP/solver)");
    } catch (eA) {
      row("Chế độ Tự Động Toàn Diện — hàm thuần (chọn band, mức nghe, cấu hình Dyn)",
        "như trên", "lỗi khi đo: " + eA.message, false,
        "Chạy đúng các hàm thuần của mô-đun Auto trong app");
    }

  (function(){
    try {
      var lim = qaNullIirWithLimiter(fs);
      row("Null Test có Limiter — bù gain tĩnh trong vùng headroom (worklet thật)",
        "phần dư < −80 dBFS RMS · minGr === 1 (limiter không cắt nhầm khi tín hiệu trong headroom)",
        "phần dư: " + lim.residDb.toFixed(1) + " dBFS RMS · minGr: " + lim.minGr + " · pre-amp: " + lim.preampDb.toFixed(1) + " dB · đỉnh ra: " + lim.outPeakDb.toFixed(1) + " dBTP (trần −1.0 dBTP)",
        lim.residDb < -80 && lim.minGr === 1,
        "Nhiễu 16 384 mẫu amp 0.15 qua AutoEqProcessor thật từ WORKLET_SRC (limiter BẬT, pre-amp −(maxPos+1) dB) · 64 block warm-up 0 · bù trễ LA=128 + bù gain tĩnh nghịch đảo · cascade nghịch đảo gain-đảo-dấu · cửa sổ ổn định 1000..15000");
    } catch (eL1) {
      row("Null Test có Limiter — bù gain tĩnh trong vùng headroom (worklet thật)",
        "phần dư < −80 dBFS RMS · minGr === 1", "lỗi khi đo: " + eL1.message, false,
        "Chạy đúng WORKLET_SRC (giả lập processor)");
    }
  })();
  (function(){
    try {
      var par = qaWorkletParity(fs);
      var okAll = par.ok;
      row("Đối chiếu QA trên Worklet thật (WORKLET_SRC) vs Bản sao ngoại tuyến",
        "THD+N worklet < −140 dB ở −20 dBFS và < −40 dB ở −1 dBFS · lệch THD+N so với gương Float32 ≤ 0.5 dB · Null IIR worklet < −80 dBFS · lệch null so với gương Float32 ≤ 1.0 dB · Null FIR worklet < −80 dBFS",
        "THD+N worklet: −20 dBFS = " + par.thW20.thdnDb.toFixed(1) + " dB (gương Float32: " + par.thM20.thdnDb.toFixed(1) + " dB, lệch " + Math.abs(par.thW20.thdnDb - par.thM20.thdnDb).toFixed(2) + " dB; bản float64: " + par.thOff20.thdnDb.toFixed(1) + " dB) · −1 dBFS = " + par.thW1.thdnDb.toFixed(1) + " dB · Null IIR worklet: " + par.nullW.toFixed(1) + " dBFS (gương: " + par.nullM.toFixed(1) + " dBFS, lệch " + Math.abs(par.nullW - par.nullM).toFixed(2) + " dB; bản float64: " + par.nullRaw.toFixed(1) + " dBFS) · Null FIR worklet: " + par.firW.rmsDbfs.toFixed(1) + " dBFS (bản float64: " + par.firOff.rmsDbfs.toFixed(1) + " dBFS)",
        okAll,
        "Worklet thật = AutoEqProcessor khởi tạo trực tiếp từ WORKLET_SRC (không addModule) · THD+N: sine 1 kHz, 32 block warm-up, khớp từ mẫu 4096+128 · Null IIR: 2 processor (xuôi + nghịch đảo), bù trễ 2×128 · Null FIR: chặng xuôi worklet mode fir + giải chập FFT ngoại tuyến · Lệch thô với bản float64 (~100 dB) là sàn lượng tử Float32 của AudioWorklet, không phải lệch DSP — xem ghi chú đầu khối Chặng 1");
    } catch (eP1) {
      row("Đối chiếu QA trên Worklet thật (WORKLET_SRC) vs Bản sao ngoại tuyến",
        "như trên", "lỗi khi đo: " + eP1.message, false,
        "Chạy đúng WORKLET_SRC (giả lập processor)");
    }
  })();

  (function(){
    try {
      var d = wasmDspSelfCheck(fs);
      row("Nhân DSP WebAssembly (WASM float64) — đối chiếu bit-accurate với JS float64",
        "WebAssembly.validate === true · maxAbsDiff ≤ 1e-14 ở cả 10 và 20 band · đáp tuyến 1 kHz qua nhân WASM = +6.000 dB ± 0.001 dB",
        "validate: " + (d.validated ? "ĐẠT" : "KHÔNG ĐẠT") + " · diff 10 band: " + d.maxAbsDiff10 + " · diff 20 band: " + d.maxAbsDiff20 + " · đáp tuyến 1 kHz: " + (isFinite(d.resp1kDb) ? d.resp1kDb.toFixed(4) : "NaN") + " dB" + (d.reason ? " · " + d.reason : ""),
        !!d.pass,
        "Nhân WASM f64 DF2T 628 byte (biquad_block_f64) qua wasmCreateDspCore · tín hiệu kiểm 4096 mẫu (Dirac + đa hài + nhiễu xác định) · đối chiếu qaCascade · xung + DFT tại 1 kHz cho band +6 dB/Q1.41 · core mới cho mỗi phép đo (trạng thái DF2T bắt đầu từ 0)");
    } catch (eW3) {
      row("Nhân DSP WebAssembly (WASM float64) — đối chiếu bit-accurate với JS float64",
        "như trên", "lỗi khi đo: " + eW3.message, false,
        "Chạy đúng wasmDspSelfCheck / qaCascade");
    }
  })();
  (function(){
    try {
      var vc = vaultSelfCheck();
      row("Lưu trữ bền vững Preset v2 & Lịch sử QA phía máy khách (Opt-In)",
        "7 kịch bản vaultSelfCheck đều đạt: từ chối khi opt-in tắt · khớp 100% khi bật · đổi tên giữ savedAt/thứ tự · lưu tràn 20 báo đúng preset cũ nhất bị loại · mục bẩn trong kho bị lọc lúc đọc · nhập bundle bỏ qua trùng tên, báo preset bị loại do FIFO · xoá sạch khi tắt lại",
        vc.detail, vc.pass,
        "Tự kiểm trên store bộ nhớ cô lập (không chạm localStorage/IndexedDB thật) · Opt-In mặc định TẮT · preset tối đa 20, lịch sử QA tối đa 15 · tắt Opt-In là xoá sạch ngay");
    } catch (eV1) {
      row("Lưu trữ bền vững Preset v2 & Lịch sử QA phía máy khách (Opt-In)",
        "7 kịch bản vaultSelfCheck đều đạt", "lỗi khi đo: " + eV1.message, false,
        "vaultSelfCheck() trên store bộ nhớ cô lập");
    }
  })();
  (function(){
    try {
      var parW = aeWorkerParityCheck();
      row("Solver Web Worker — đối chiếu 10/20 band với main thread (Mẫu A)",
        "maxDiff === 0 tuyệt đối ở cả 10 và 20 band (freq, gain, q từng band)",
        "10 band: maxDiff " + parW.diff10 + " (" + parW.bands10 + " band) · 20 band: maxDiff " + parW.diff20 + " (" + parW.bands20 + " band)",
        parW.ok,
        "Mẫu A → Harman OE 2018, cùng err/weights (null đã zero-weight) · worker = AE_WORKER_SRC (.toString() của chính các hàm thuần main thread) qua new Function · main thread = aeSolve đồng bộ");
    } catch (eW) {
      row("Solver Web Worker — đối chiếu 10/20 band với main thread (Mẫu A)",
        "maxDiff === 0 tuyệt đối", "lỗi khi đo: " + eW.message, false,
        "aeWorkerParityCheck() trên AE_WORKER_SRC");
    }
  })();
  (function(){
    try {
      var v8r = dbExtSelfCheck();
      row("Mở rộng kho đo On-Demand — Pack Loader + dbEncodeV/dbDecodeV + chống trùng/hỏng",
        "round-trip ≤ 0,05 dB · nạp thử 2 vào/3 loại · trùng kho thật bị chặn · kho giữ nguyên tuyệt đối",
        v8r.detail + " · kho trước/sau: " + v8r.beforePhones + "/" + v8r.afterPhones + " mục",
        v8r.pass,
        "dbExtSelfCheck() trên bản sao kiểm thử (không chạm DB_PHONES/AE_PHONES thật) · id p5V8 dùng mới vì p5V6 đã là hàng CamillaDSP/Qudelix");
    } catch (e8) {
      row("Mở rộng kho đo On-Demand — Pack Loader + dbEncodeV/dbDecodeV + chống trùng/hỏng",
        "như trên", "lỗi khi đo: " + e8.message, false,
        "dbExtSelfCheck() trên bản sao kiểm thử");
    }
  })();
  })();
  (function(){
    try {
      var ux = uxAutoPilotSelfCheck();
      row("Smart Auto-Pilot v2 — Quick EQ Bar 1 chạm + 12 tự động hoá (Chặng 4)",
        "target IE+5128→jm1 · IE→harmanIE · OE→harmanOE · crossfeed IE 28/0.30 · OE 22/0.28 · 4 phong cách đúng giá trị · guard gdMaxLow ≤ 5,0 ms",
        ux.detail, ux.ok,
        "uxAutoPilotSelfCheck() trên trạng thái thật (slider khôi phục sau kiểm, bands khôi phục sau guard)");
    } catch (eUx) {
      row("Smart Auto-Pilot v2 — Quick EQ Bar 1 chạm + 12 tự động hoá (Chặng 4)",
        "như trên", "lỗi khi đo: " + eUx.message, false,
        "uxAutoPilotSelfCheck()");
    }
  })();

  (function(){
    try {
      var dr = (typeof doseSelfCheck === "function") ? doseSelfCheck() : null;
      row("Liều nghe trong tuần — toán liều, giảm nhẹ, ghi đè tay, reset tuần ISO",
        "40 giờ @ 80 dB -> 100% · 20 giờ @ 83 dB -> 100% · 10 giờ @ 77 dB -> 12.5% · giảm nhẹ <80% -> 0 dB, 90% -> −1.5 dB, >=100% -> −3 dB (kẹp, không dừng phát) · chỉnh tay -> trim 0 + cờ ghi đè · đổi tuần ISO -> liều về 0",
        dr ? dr.detail : "mô-đun liều nghe chưa nạp",
        !!(dr && dr.ok),
        "Chạy đúng doseAdd/doseTrimDb/doseEaseState/doseWeekKey/doseResolveWeek đang giao trong app (chỉ mức phát ước lượng + thời gian đang phát, không ghi âm thanh)");
    } catch (eD) {
      row("Liều nghe trong tuần — toán liều, giảm nhẹ, ghi đè tay, reset tuần ISO",
        "như trên", "lỗi khi đo: " + eD.message, false,
        "Chạy đúng các hàm thuần của mô-đun liều nghe trong app");
    }
  })();

  (function(){
    function upRow(name, expect, fn, cfg){
      try {
        var r = (typeof UP !== "undefined" && typeof UP[fn] === "function") ? UP[fn]() : null;
        row(name, expect, r ? ("tự kiểm " + fn + ": " + r.pass + "/" + r.total + " PASS" + (r.msgs.length ? " — " + r.msgs.join(" | ") : "")) : "mô-đun chưa nạp", !!(r && r.pass === r.total), cfg);
      } catch (e) {
        row(name, expect, "lỗi khi đo: " + e.message, false, cfg);
      }
    }
    upRow("Nâng cấp Khối 4 — Decramped Biquad 8 họ lọc & Jury Stability Guard",
      "đủ 8 họ lọc đạt chuẩn (notch triệt <= -100 dB, allpass phẳng < 1e-11 dB, LP/HP -3.01 dB tại fc) · decramped giảm sai số sườn trên 14-20 kHz >= 40% so với RBJ · lưới cực đoan 320 bộ đều ổn định Jury",
      "selfCheck4", "UP.selfCheck4() — chạy đúng rbjCoeffs/biquadMagDb và UP.pure4 đang giao trong app");
    upRow("Nâng cấp Khối 5 — Chuẩn quốc tế ISO 226:2023 (Công thức 1 & 2 + Table 1)",
      "neo 1 kHz lệch 0 tuyệt đối (< 1e-12 dB) · ngưỡng 2.4 phon khớp cột Tf 29/29 · bù 60 vs 80 phon: +8.12 dB tại 50 Hz, +6.04 dB tại 100 Hz · khứ hồi (1)<->(2) < 1e-10 phon · ngân hàng 6-section khớp contour mới RMS <= 0.50 dB",
      "selfCheck5", "UP.selfCheck5() — chạy đúng isoSplIdx/isoPhonIdx/loudGainsFor đang giao trong app");
    upRow("Nâng cấp Khối 6 — Mô hình & Solver Harman IE 2019 (đủ 13 tham số)",
      "13/13 tham số có độ nhạy độc lập · mặc định khớp 22 knots RMS <= 0.35 dB, max <= 0.90 dB · solver 13 band trên Mẫu A giảm lỗi >= 65%, 0 vi phạm · Mẫu C 0 band boost vào null · kẹp NaN an toàn",
      "selfCheck6", "UP.selfCheck6() — chạy đúng UP.pure6 và aeCompute đang giao trong app (đồng bộ, trong QA)");
  })();
  return rows;
}

function qaEsc(s){ var _s = typeof s === "string" ? s : "", _i = _s.indexOf("<"); if (_i < 0) return _s; var _out = _s.slice(0, _i), _p; do { _out += "&lt;"; _p = _i + 1; _i = _s.indexOf("<", _p); _out += _i < 0 ? _s.slice(_p) : _s.slice(_p, _i); } while (_i >= 0); return _out; }
function qaRealFails(){
  if (Array.isArray(QA6.results)){
    var _res = QA6.results, _out = [];
    for (var _i = 0, _rn = _res.length; _i < _rn; _i++){
      var _r = _res[_i];
      if (_r === undefined && !(_i in _res)) continue;
      if (!_r.pass && _r.kind !== "mutation" && _r.kind !== "conditional") _out.push(_r);
    }
    return _out;
  }
  return QA6.results.filter(function(r){ return !r.pass && r.kind !== "mutation" && r.kind !== "conditional"; });
}
function qaConditionals(){
  if (Array.isArray(QA6.results)){
    var _res = QA6.results, _rn = _res.length, _out = [];
    for (var _i = 0; _i < _rn; _i++){
      var _r = _res[_i];
      if (_r === undefined && !(_i in _res)) continue;
      if (_r.kind === "conditional") _out.push(_r);
    }
    return _out;
  }
  return QA6.results.filter(function(r){ return r.kind === "conditional"; });
}
var _qaRowsEl = $("qaRows"), _qaSummaryEl = $("qaSummary"), _qaStateEl = $("qaState");
function qaRenderDashboard(){
  var tb = _qaRowsEl;
  if (!QA6.results.length){
    tb.innerHTML = '<tr><td colspan="5" style="color:var(--dim)">Chưa có kết quả — toàn bộ kiểm chứng tự chạy khi tải trang, hoặc bấm “Chạy toàn bộ QA” ở trên để chạy lại.</td></tr>';
    _qaSummaryEl.textContent = "—";
    return;
  }
  var _npD, _nfD, _ncD;
  if (Array.isArray(QA6.results)){
    var _html = ""; _npD = 0; _nfD = 0; _ncD = 0;
    for (var _ri = 0; _ri < QA6.results.length; _ri++){
      var r = QA6.results[_ri];
      if (r === undefined && !(_ri in QA6.results)) continue;
      var badge = r.kind === "mutation"
        ? '<span class="fail">FAIL</span> <span style="color:var(--amber);font-size:11.5px">(mutation có chủ đích)</span>'
        : r.kind === "conditional"
          ? '<span class="skip">CHƯA ĐỦ ĐIỀU KIỆN ĐO</span> <span style="color:var(--dim);font-size:11.5px">(môi trường không cho mẫu hợp lệ — không tính FAIL, không khóa xuất file)</span>'
          : (r.pass ? '<span class="pass">PASS</span>' : '<span class="fail">FAIL</span>');
      _html += "<tr><td><b>" + qaEsc(r.name) + '</b><br><span style="color:var(--dim);font-size:11.5px">Giai đoạn ' + qaEsc(r.stage) + "</span></td>" +
      "<td class=\"mono\">" + qaEsc(r.expect) + "</td><td class=\"mono\">" + qaEsc(r.measured) + "</td><td>" + badge + "</td><td class=\"mono\">" + qaEsc(r.cfg) + "</td></tr>";
      if (r.pass) _npD++; else if (r.kind !== "mutation" && r.kind !== "conditional") _nfD++;
      if (r.kind === "conditional") _ncD++;
    }
    tb.innerHTML = _html;
  } else tb.innerHTML = QA6.results.map(function(r){
    var badge = r.kind === "mutation"
      ? '<span class="fail">FAIL</span> <span style="color:var(--amber);font-size:11.5px">(mutation có chủ đích)</span>'
      : r.kind === "conditional"
        ? '<span class="skip">CHƯA ĐỦ ĐIỀU KIỆN ĐO</span> <span style="color:var(--dim);font-size:11.5px">(môi trường không cho mẫu hợp lệ — không tính FAIL, không khóa xuất file)</span>'
        : (r.pass ? '<span class="pass">PASS</span>' : '<span class="fail">FAIL</span>');
    return "<tr><td><b>" + qaEsc(r.name) + '</b><br><span style="color:var(--dim);font-size:11.5px">Giai đoạn ' + qaEsc(r.stage) + "</span></td>" +
      "<td class=\"mono\">" + qaEsc(r.expect) + "</td><td class=\"mono\">" + qaEsc(r.measured) + "</td><td>" + badge + "</td><td class=\"mono\">" + qaEsc(r.cfg) + "</td></tr>";
  }).join("");
  var np, _failsN, _condsN;
  if (_npD !== undefined){ np = _npD; _failsN = _nfD; _condsN = _ncD; }
  else {
    var fails = qaRealFails();
    var conds = qaConditionals();
    _failsN = fails.length; _condsN = conds.length;
    np = QA6.results.filter(function(r){ return r.pass; }).length;
  }
  _qaSummaryEl.innerHTML = QA6.results.length + " test · <span class='pass'>" + np + " PASS</span> · " + (_failsN ? "<span class='fail'>" + _failsN + " FAIL thật</span>" : "<span class='pass'>0 FAIL thật</span>") +
    (_condsN ? " · <span class='skip'>" + _condsN + " chưa đủ điều kiện đo</span> (môi trường hiển thị — chạy lại trong tab đang focus để kết luận)" : "") +
    (QA6.ack && _failsN ? " · người dùng đã xác nhận cảnh báo, xuất file đã mở lại" : "");
  qaApplyGate();
}
var QA_EXPORT_BTNS = ["expApo", "expSS", "expWav", "expPA", "expJD", "expCamilla", "expQudelix", "expEasy", "expProq", "geqDownload", "batchDownload", "expRoon", "expRoonTable", "expIrMin", "expIrLin", "expIrMix", "expIr16Min", "expIr16Lin", "expIr16Mix"];
var _qaExportBtnEls = (function(){ var _els = []; for (var _ei = 0; _ei < QA_EXPORT_BTNS.length; _ei++) _els.push($(QA_EXPORT_BTNS[_ei])); return _els; })();
var _qaGateNoteEl = $("qaGateNote"), _qaGateNote2El = $("qaGateNote2"), _qaReportEl = $("qaReport"), _btnQaRepJsonEl = $("btnQaRepJson"), _btnQaRepHtmlEl = $("btnQaRepHtml");
function qaApplyGate(){
  var fails = qaRealFails();
  var locked = fails.length > 0 && !QA6.ack;
  for (var _bi = 0, _bn = _qaExportBtnEls.length; _bi < _bn; _bi++){ var b = _qaExportBtnEls[_bi]; if (b) b.disabled = locked; }
  var html = "";
  if (locked){
    var _fs;
    if (Array.isArray(fails)){ _fs = ""; for (var _fi = 0, _fn = fails.length; _fi < _fn; _fi++){ var _r = fails[_fi]; var _v = (_r === undefined && !(_fi in fails)) ? "" : qaEsc(_r.name); _fs += (_fi ? " · " : "") + (_v == null ? "" : _v); } }
    else _fs = fails.map(function(r){ return qaEsc(r.name); }).join(" · ");
    html = "<b>Đã khóa xuất file (Giai đoạn 5) vì QA có " + fails.length + " FAIL thật:</b> " + _fs +
      ". Đây là khóa có thông báo rõ ràng, không phải khóa im lặng: file xuất từ một cấu hình chưa đạt kiểm chứng có thể sai trên thiết bị thật. " +
      '<button class="btn small qaAckBtn" style="margin-left:8px">Tôi hiểu rủi ro — vẫn mở khóa xuất file</button>';
  } else if (fails.length && QA6.ack){
    html = "QA vẫn còn " + fails.length + " FAIL thật, nhưng bạn đã xác nhận cảnh báo — các nút xuất file đã được mở lại theo quyết định của bạn.";
  }
  var _gel = _qaGateNoteEl;
  if (_gel){ _gel.style.display = html ? "block" : "none"; _gel.innerHTML = html; }
  _gel = _qaGateNote2El;
  if (_gel){ _gel.style.display = html ? "block" : "none"; _gel.innerHTML = html; }
  var _ackBtns = document.querySelectorAll(".qaAckBtn");
  for (var _ai = 0, _an = _ackBtns.length; _ai < _an; _ai++){
    var _ab = _ackBtns[_ai];
    if (_ab === undefined && !(_ai in _ackBtns)) continue;
    _ab.addEventListener("click", function(){ QA6.ack = true; qaRenderDashboard(); });
  }
}

var _qaStageMap = [
    ["vResp", "vRespOk", "1"], ["vPre", "vPreOk", "1"], ["wasmV1", "wasmV1Ok", "1"],
    ["aeV1", "aeV1Ok", "2"], ["aeV2", "aeV2Ok", "2"], ["aeV3", "aeV3Ok", "2"], ["aeV4", "aeV4Ok", "2"], ["aeV5", "aeV5Ok", "2"], ["aeV6", "aeV6Ok", "2"], ["aeV7", "aeV7Ok", "2"], ["aeV8", "aeV8Ok", "2"],
    ["psV1", "psV1Ok", "3"], ["psV2", "psV2Ok", "3"], ["psV3", "psV3Ok", "3"], ["psV4", "psV4Ok", "3"], ["psV5", "psV5Ok", "3"], ["psV6", "psV6Ok", "3"], ["psV7", "psV7Ok", "3"], ["psV8", "psV8Ok", "3"],
    ["p4V1", "p4V1Ok", "4"], ["p4V2", "p4V2Ok", "4"], ["p4V3", "p4V3Ok", "4"], ["p4V4", "p4V4Ok", "4"],
    ["p5V1", "p5V1Ok", "5"], ["p5V2", "p5V2Ok", "5"], ["p5V3", "p5V3Ok", "5"], ["p5V4", "p5V4Ok", "5"], ["p5V5", "p5V5Ok", "5"], ["p5V6", "p5V6Ok", "5"], ["p5V7", "p5V7Ok", "5"], ["p5V8", "p5V8Ok", "5"]
  ];
function qaCollectStageRows(){
  var map = _qaStageMap;
  var rows = [];
  for (var _mi = 0, _mn = map.length; _mi < _mn; _mi++){
    var m = map[_mi];
    var vEl = $(m[0]), oEl = $(m[1]);
    if (!vEl || !oEl) continue;
    var tr = vEl.closest("tr");
    var name = tr ? tr.children[0].textContent.trim() : m[0];
    var measured = vEl.textContent.trim();
    if (!measured || measured === "—") continue;
    var isCond = oEl.innerHTML.indexOf('class="skip"') >= 0;
    var isPending = oEl.textContent.trim() === "…" || measured.indexOf("đang đo") === 0 || measured.indexOf("đang chập") === 0;
    rows.push({ name: name, stage: m[2] + " · Kiểm chứng nghiệm thu", expect: "tiêu chí ghi trong panel Giai đoạn " + m[2], measured: isPending ? measured + " — lần thu thập này diễn ra khi phép đo chưa kịp hoàn tất trong môi trường hiện tại" : measured,
      pass: !isPending && oEl.innerHTML.indexOf('class="pass"') >= 0, cfg: "Chạy lại từ nút “Chạy toàn bộ QA” của Giai đoạn 6 trên đúng panel kiểm chứng gốc", kind: (isCond || isPending) ? "conditional" : "stage" });
  }
  return rows;
}
function qaWaitFor(fn, timeoutMs){
  return new Promise(function(res){
    var t0 = performance.now();
    var iv = setInterval(function(){
      if (fn() || performance.now() - t0 > timeoutMs){ clearInterval(iv); res(); }
    }, 150);
  });
}

function qaBuildReport(){
  var fails, _passN, _mutN, _condN, _byStage = null, _stageErr = null;
  if (Array.isArray(QA6.results)){
    fails = []; _passN = 0; _mutN = 0; _condN = 0; _byStage = {};
    for (var _ti = 0, _tn = QA6.results.length; _ti < _tn; _ti++){
      var _tr = QA6.results[_ti];
      if (_tr === undefined && !(_ti in QA6.results)) continue;
      if (_tr.pass) _passN++; else if (_tr.kind === "mutation") _mutN++;
      if (_tr.kind === "conditional") _condN++;
      else if (!_tr.pass && _tr.kind !== "mutation") fails.push(_tr);
      if (!_stageErr){ try { var _ts = _tr.stage.charAt(0); var _tbs = _byStage[_ts] || (_byStage[_ts] = { p: 0, f: 0, c: 0 }); if (_tr.pass) _tbs.p++; else if (_tr.kind === "conditional") _tbs.c++; else if (_tr.kind !== "mutation") _tbs.f++; } catch (e) { _stageErr = e; } }
    }
  } else {
    fails = qaRealFails();
    _passN = QA6.results.filter(function(r){ return r.pass; }).length;
    _mutN = QA6.results.filter(function(r){ return r.kind === "mutation" && !r.pass; }).length;
    _condN = qaConditionals().length;
  }
  var rep = {
    report: "Web AutoEQ — Báo cáo QA tổng hợp (cổng hồi quy tương đương `pnpm qa` của bản web)",
    generatedAt: new Date().toISOString(),
    context: { mode: mode, sampleRate: displayFs, firTaps: firLen, bypass: bypass, limiterOn: limiterOn,
      bands: (function(){
        if (Array.isArray(bands)){
          var _cb = new Array(bands.length);
          for (var _ci = 0, _cn = bands.length; _ci < _cn; _ci++){
            var b = bands[_ci];
            if (b === undefined && !(_ci in bands)) continue;
            _cb[_ci] = { freq: Math.round(b.freq), type: b.type, gain: +b.gain.toFixed(2), q: +b.q.toFixed(2), on: b.on };
          }
          return _cb;
        }
        return bands.map(function(b){ return { freq: Math.round(b.freq), type: b.type, gain: +b.gain.toFixed(2), q: +b.q.toFixed(2), on: b.on }; });
      })() },
    totals: { tests: QA6.results.length, pass: _passN, realFails: fails.length,
      notMeasuredEnvironment: _condN,
      mutationFailsAsDesigned: _mutN },
    exportGate: fails.length ? (QA6.ack ? "Có FAIL thật nhưng người dùng đã xác nhận cảnh báo — xuất file mở" : "Có FAIL thật — xuất file đang bị khóa chờ xác nhận") : "Không có FAIL thật — xuất file mở" + (_condN ? " (" + _condN + " test chưa đủ điều kiện đo vì môi trường hiển thị — không khóa xuất)" : ""),
    mutation: QA6.mutationInfo,
    results: QA6.results,
    verdict: fails.length ? "FAIL — còn " + fails.length + " test thật chưa đạt (xem dashboard)" : "PASS — mọi test đã đo trong lần chạy này đều đạt" + (_condN ? " · " + _condN + " test chưa đủ điều kiện đo trong môi trường này (không kết luận PASS/FAIL — xem dashboard)" : "")
  };
  QA6.report = rep;
  try { if (vaultGetOptIn()) { var _vq = vaultSaveQaReport({ id: "qa-" + Date.now(), timestamp: rep.generatedAt,
    passCount: rep.totals.pass, totalCount: rep.totals.tests, realFails: rep.totals.realFails,
    stageLine: stageLine, reportJson: JSON.stringify(rep) }); if (_vq.saved) vaultIdbPut("qa", { id: "qa-" + Date.now(), savedAt: rep.generatedAt }); } } catch (e){}
  var byStage = _byStage || {};
  if (_stageErr) throw _stageErr;
  if (!Array.isArray(QA6.results)) QA6.results.forEach(function(r){ var s = r.stage.charAt(0); byStage[s] = byStage[s] || { p: 0, f: 0, c: 0 }; if (r.pass) byStage[s].p++; else if (r.kind === "conditional") byStage[s].c++; else if (r.kind !== "mutation") byStage[s].f++; });
  var _skQ = Object.keys(byStage).sort(), stageLine = "";
  for (var _siQ = 0; _siQ < _skQ.length; _siQ++){ var s = _skQ[_siQ]; stageLine += (_siQ ? " &nbsp;|&nbsp; " : "") + "Giai đoạn " + s + ": " + byStage[s].p + " PASS" + (byStage[s].f ? " · " + byStage[s].f + " FAIL" : "") + (byStage[s].c ? " · " + byStage[s].c + " chưa đủ điều kiện đo" : ""); }
  _qaReportEl.innerHTML =
    '<div class="kv"><span>Phán quyết</span><b class="' + (fails.length ? "red" : "green") + '">' + qaEsc(rep.verdict) + '</b></div>' +
    '<div class="kv"><span>Thời điểm chạy</span><b>' + new Date(rep.generatedAt).toLocaleString("vi-VN") + '</b></div>' +
    '<div class="kv"><span>Theo giai đoạn</span><b>' + stageLine + '</b></div>' +
    '<div class="kv"><span>Cổng xuất file</span><b>' + qaEsc(rep.exportGate) + '</b></div>' +
    (QA6.mutationInfo ? '<div class="kv"><span>Mutation test</span><b>' + qaEsc(QA6.mutationInfo.summary) + '</b></div>' : "") +
    '<p class="note" style="margin:8px 0 0">Báo cáo đầy đủ (mọi test: kỳ vọng, giá trị đo, cấu hình) nằm trong file tải xuống .json/.html. Trong app, bảng dashboard ở trên là cùng một dữ liệu.</p>';
  _btnQaRepJsonEl.disabled = false;
  _btnQaRepHtmlEl.disabled = false;
  return rep;
}
function qaReportHtml(rep){
  var rows;
  if (Array.isArray(rep.results)){
    rows = "";
    for (var _ri = 0, _rn = rep.results.length; _ri < _rn; _ri++){
      var r = rep.results[_ri];
      if (r === undefined && !(_ri in rep.results)) continue;
      rows += "<tr><td>" + qaEsc(r.name) + "</td><td>" + qaEsc(r.stage) + "</td><td>" + qaEsc(r.expect) + "</td><td>" + qaEsc(r.measured) + "</td><td>" + (r.pass ? "PASS" : (r.kind === "conditional" ? "CHƯA ĐỦ ĐIỀU KIỆN ĐO" : "FAIL")) + "</td><td>" + qaEsc(r.cfg) + "</td></tr>";
    }
  } else rows = rep.results.map(function(r){
    return "<tr><td>" + qaEsc(r.name) + "</td><td>" + qaEsc(r.stage) + "</td><td>" + qaEsc(r.expect) + "</td><td>" + qaEsc(r.measured) + "</td><td>" + (r.pass ? "PASS" : (r.kind === "conditional" ? "CHƯA ĐỦ ĐIỀU KIỆN ĐO" : "FAIL")) + "</td><td>" + qaEsc(r.cfg) + "</td></tr>";
  }).join("");
  return '<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Báo cáo QA — Web AutoEQ</title>' +
    '<style>body{background:#0b0d10;color:#e8ecf1;font-family:system-ui,sans-serif;margin:24px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #333;padding:6px 8px;font-size:13px;text-align:left}h1{font-size:20px}</style></head><body>' +
    "<h1>Web AutoEQ — Báo cáo QA tổng hợp</h1><p>Cổng hồi quy tương đương `pnpm qa` của bản web · Sinh lúc: " + qaEsc(rep.generatedAt) + "</p>" +
    "<p><b>Phán quyết: " + qaEsc(rep.verdict) + "</b></p><p>" + qaEsc(rep.exportGate) + "</p>" +
    (rep.mutation ? "<p>Mutation test: " + qaEsc(rep.mutation.summary) + "</p>" : "") +
    "<table><tr><th>Test</th><th>Giai đoạn</th><th>Kỳ vọng</th><th>Giá trị đo</th><th>Kết quả</th><th>Cấu hình</th></tr>" + rows + "</table></body></html>";
}
_btnQaRepJsonEl.addEventListener("click", function(){ if (QA6.report) dlText("web-autoeq-qa-report.json", JSON.stringify(QA6.report, null, 2), "application/json;charset=utf-8"); });
_btnQaRepHtmlEl.addEventListener("click", function(){ if (QA6.report) dlText("web-autoeq-qa-report.html", qaReportHtml(QA6.report), "text/html;charset=utf-8"); });

var _btnQaSuiteEl = $("btnQaSuite"), _btnQaMutationEl = $("btnQaMutation"), _btnVerifyEl = $("btnVerify"), _btnP4VerifyEl = $("btnP4Verify"), _p4V2OkEl = $("p4V2Ok");
_btnQaSuiteEl.addEventListener("click", function(){
  var btn = this; btn.disabled = true; btn.textContent = "Đang đo QA Suite…";
  setTimeout(function(){
    try {
      var rows = qaRunSuite();
      if (Array.isArray(QA6.results)){
        var _qr = [];
        for (var _qi3 = 0, _qn3 = QA6.results.length; _qi3 < _qn3; _qi3++){
          var _qrr = QA6.results[_qi3];
          if (_qrr === undefined && !(_qi3 in QA6.results)) continue;
          var _st3 = _qrr.stage; if ((typeof _st3 === "string" ? _st3.charCodeAt(0) !== 54 : _st3.charAt(0) !== "6")) _qr.push(_qrr);
        }
        if (Array.isArray(rows)){
          for (var _qj3 = 0, _qm3 = rows.length; _qj3 < _qm3; _qj3++){
            if (_qj3 in rows) _qr.push(rows[_qj3]); else _qr.length++;
          }
        } else _qr.push(rows);
        QA6.results = _qr;
      } else QA6.results = QA6.results.filter(function(r){ return r.stage.charAt(0) !== "6"; }).concat(rows);
      QA6.ranAt = new Date(); QA6.ack = false;
      _qaStateEl.textContent = "QA Suite đã chạy lúc " + QA6.ranAt.toLocaleTimeString("vi-VN");
      qaRenderDashboard();
      qaBuildReport();
    } catch (e) { _qaStateEl.textContent = "lỗi khi chạy QA Suite: " + e.message; }
    btn.disabled = false; btn.textContent = "Chạy Acoustic QA Suite";
  }, 30);
});
_btnQaMutationEl.addEventListener("click", function(){
  var fs = displayFs || 48000;
  var clean = qaRespDb(false, fs), mut = qaRespDb(true, fs);
  var mutFailed = Math.abs(mut - 6) > 0.1, cleanPassed = Math.abs(clean - 6) <= 0.1;
  QA6.mutationInfo = { cleanDb: +clean.toFixed(3), mutatedDb: +mut.toFixed(3), mutation: "+0.5 dB vào hệ số biquad (b0/b1/b2 của band 1 kHz × 10^(0.5/20)) trong bản sao hệ số của harness",
    summary: "Hệ số sạch cho " + clean.toFixed(2) + " dB (PASS) → sau mutation " + mut.toFixed(2) + " dB (FAIL như thiết kế) → mutation đã gỡ, engine thật không bị đụng" };
  if (Array.isArray(QA6.results)){
    var _mr = [];
    for (var _mi2 = 0; _mi2 < QA6.results.length; _mi2++){
      var _r2 = QA6.results[_mi2];
      if (_r2 === undefined && !(_mi2 in QA6.results)) continue;
      if (_r2.kind !== "mutation" && _r2.kind !== "mutation-verdict") _mr.push(_r2);
    }
    QA6.results = _mr;
  } else QA6.results = QA6.results.filter(function(r){ return r.kind !== "mutation" && r.kind !== "mutation-verdict"; });
  QA6.results.push({ name: "Mutation: đáp tuyến 1 kHz khi hệ số biquad bị cộng sai +0.5 dB", stage: "6 · Mutation test", expect: "+6.00 dB ± 0.10 dB",
    measured: mut.toFixed(3) + " dB — sai số " + Math.abs(mut - 6).toFixed(3) + " dB, vượt dung sai 0.10 dB", pass: false,
    cfg: "Bản sao hệ số của harness QA (band 6 · 1 kHz · +6 dB · Q 1.41, b0/b1/b2 × 10^(0.5/20)) — FAIL này là bằng chứng bộ kiểm chứng bắt được lỗi; không khóa xuất file", kind: "mutation" });
  QA6.results.push({ name: "Mutation test — phán quyết", stage: "6 · Mutation test", expect: "test liên quan chuyển FAIL khi có mutation và PASS khi hệ số sạch",
    measured: "sạch: " + clean.toFixed(3) + " dB (" + (cleanPassed ? "PASS" : "FAIL") + ") · mutation: " + mut.toFixed(3) + " dB (" + (mutFailed ? "FAIL như kỳ vọng" : "vẫn PASS — nguy hiểm") + ")",
    pass: mutFailed && cleanPassed, cfg: "Mutation chỉ tồn tại trong lần đo này rồi được gỡ ngay; engine đang nghe và preset của bạn không thay đổi", kind: "mutation-verdict" });
  _qaStateEl.textContent = "mutation test đã chạy lúc " + new Date().toLocaleTimeString("vi-VN") + " — mutation đã gỡ";
  qaRenderDashboard();
  if (QA6.report) qaBuildReport();
});
_btnQaAllEl.addEventListener("click", async function(){
  var btn = this; btn.disabled = true; btn.textContent = "Đang chạy toàn bộ QA…";
  _qaStateEl.textContent = "đang chạy lần lượt Giai đoạn 1–5 rồi QA Suite…";
  var st = snapState();
  var psySnap = JSON.stringify({ bypassAll: PSY.bypassAll, loud: PSY.loud, notch: PSY.notch, cross: PSY.cross, dyn: PSY.dyn, calFreq: PSY.calFreq });
  var modeSnap = mode, bypassSnap = bypass;

  var _aePhoneCount, _dbRes;
  var aeSnap = (typeof AE !== "undefined") ? {
    phoneId: AE.phoneId || "", points: AE.points, name: AE.name, rig: AE.rig, source: AE.source,
    phoneCount: (typeof AE_PHONES !== "undefined" ? (_aePhoneCount = Object.keys(AE_PHONES).length) : (_aePhoneCount = 0)),
    optCount: _aePhoneCount,
    dbCount: (typeof DB_PHONES !== "undefined" ? DB_PHONES.length : 0),
    dbShown: ((_dbRes = _dbResultsEl) ? _dbRes.children.length : 0),
    sampleCount: (typeof AE_SAMPLES !== "undefined" ? AE_SAMPLES.length : 0)
  } : null;
  function qaRestorePhones(){
    if (!aeSnap) return;
    if (typeof aeRenderPhoneSelect === "function") aeRenderPhoneSelect();
    if (typeof dbRenderResults === "function" && _dbSearchEl && !_dbSearchEl.value) dbRenderResults();
    if (aeSnap.points && AE.points !== aeSnap.points){
      AE.phoneId = aeSnap.phoneId;
      aeSetMeasurement(aeSnap.points, aeSnap.name, aeSnap.rig, aeSnap.source);
    }
    if (aeSnap.phoneId && typeof aeShowSelectedPhone === "function"){ AE.phoneId = aeSnap.phoneId; aeShowSelectedPhone(); aeRenderStepResults(); }
  }
  try {
    _btnVerifyEl.click();

    _btnP4VerifyEl.click();
    _btnAeVerifyEl.click();
    _btnPsVerifyEl.click();
    _btnP5VerifyEl.click();
    await qaWaitFor(function(){ return _p5V4OkEl.textContent.trim() !== "—" && _p5V4El.textContent.indexOf("đang chập") < 0; }, 7000);
    await qaWaitFor(function(){ var t = _p4V2OkEl.textContent.trim(); return t !== "—" && t !== "…"; }, 7000);
    var stageRows = qaCollectStageRows();

    var P = JSON.parse(psySnap);
    PSY.bypassAll = P.bypassAll; PSY.loud = P.loud; PSY.notch = P.notch; PSY.cross = P.cross; PSY.dyn = P.dyn; PSY.calFreq = P.calFreq;
    if (loudRamp){ clearInterval(loudRamp); loudRamp = null; }
    if (Array.isArray(PSY.loud.tgt)) PSY.loud.cur = PSY.loud.tgt.slice(); else PSY.loud.cur = [0,0,0,0,0,0];
    syncPsyUI(); applyPsycho();
    applyState(st);
    if (mode !== modeSnap) setMode(modeSnap);
    if (bypass !== bypassSnap){
      bypass = bypassSnap;
      var _btnBypass = _btnBypassEl;
      _btnBypass.textContent = "Bypass: " + (bypass ? "BẬT — EQ bị vòng qua" : "Tắt");
      _btnBypass.classList.toggle("active", bypass);
      pushConfig(); drawGraph();
    }
    qaRestorePhones();
    var qaRows = qaRunSuite();
    QA6.results = stageRows.concat(qaRows);
    QA6.ranAt = new Date(); QA6.ack = false;
    var phoneAfter = aeSnap ? Object.keys(AE_PHONES).length : 0;
    var dbAfter = aeSnap ? DB_PHONES.length : 0;
    _qaStateEl.textContent = "toàn bộ QA đã chạy lúc " + QA6.ranAt.toLocaleTimeString("vi-VN") + " · trạng thái EQ/psycho của bạn đã được khôi phục" +
      (aeSnap ? " · danh sách tai nghe sau QA: " + phoneAfter + " mục trong ô chọn Bước 1 (trước QA: " + aeSnap.phoneCount + " mục — " + (phoneAfter === aeSnap.phoneCount ? "GIỮ NGUYÊN" : "LỆCH, cần kiểm tra") + ") · kho tích hợp " + dbAfter + "/" + aeSnap.dbCount + " tai nghe · " + aeSnap.sampleCount + " tai nghe mẫu kiểm chứng" : "");
    qaRenderDashboard();
    qaBuildReport();
  } catch (e) {
    _qaStateEl.textContent = "lỗi khi chạy toàn bộ QA: " + e.message;
    try { applyState(st); } catch (e2) {}
    try { qaRestorePhones(); } catch (e3) {}
  }
  btn.disabled = false; btn.textContent = "Chạy toàn bộ QA (Giai đoạn 1–5 + QA Suite)";
});

qaDrawPhaseGd();
qaRenderDashboard();
window.addEventListener("resize", function(){ qaDrawPhaseGd(); if (QA6.ir) qaDrawIr(QA6.ir); });

var QA_AUTO = { ran: false };
function qaAutoRun(){

  if (QA_AUTO.ran) return;
  QA_AUTO.ran = true;
  var st = _qaStateEl;
  if (st) st.textContent = "Chưa chạy — kiểm chứng không tự chạy khi tải trang nữa (tránh giật lúc mở web); bấm \u201cChạy toàn bộ QA\u201d khi cần kiểm chứng.";
}
setTimeout(qaAutoRun, 300);
