
(function(){
"use strict";
var UP = window.UP = window.UP || {};
function upInterp(pts, f){
  if (typeof f !== "number" || !isFinite(f)) return NaN;
  if (!Array.isArray(pts) || !pts.length) return 0;
  for (var _pi = 0; _pi < pts.length; _pi++){ var _p = pts[_pi]; if (!_p || typeof _p[0] !== "number" || typeof _p[1] !== "number" || !isFinite(_p[0]) || !isFinite(_p[1])) return NaN; }
  if (f <= pts[0][0]) return pts[0][1];
  if (f >= pts[pts.length-1][0]) return pts[pts.length-1][1];
  var lo = 0, hi = pts.length - 1;
  while (hi - lo > 1){ var m = (lo + hi) >> 1; if (pts[m][0] <= f) lo = m; else hi = m; }

  var _f0 = pts[lo][0], _f1 = pts[hi][0], _r0 = f / _f0, _r1 = _f1 / _f0, t;
  if (f > 0 && _f0 > 0 && _f1 > 0 && _r0 > 0 && _r1 > 0 && isFinite(_r0) && isFinite(_r1)) t = Math.log(_r0) / Math.log(_r1);
  else t = (Math.log(f) - Math.log(_f0)) / (Math.log(_f1) - Math.log(_f0));
  return pts[lo][1] + t * (pts[hi][1] - pts[lo][1]);
}
function upErbHz(f){ if (typeof f !== "number" || !isFinite(f) || f < 0) return NaN; var _e = 24.7 * (4.37 * f / 1000 + 1); return isFinite(_e) ? _e : 24.7 * (4.37 * (f / 1000) + 1); }
function upErbWidthOct(f){
  if (typeof f !== "number" || !isFinite(f) || f < 0) return NaN;
  var e = 24.7 * (4.37 * f / 1000 + 1), _lo = f - e / 2, lo = _lo < 10 ? 10 : _lo, hi = f + e / 2;
  var _w = Math.log(hi / lo) * 1.4426950408889634;
  if (isFinite(_w)) return _w;
  var _r = 24.7 * (4.37 / 1000 + 1 / f) / 2;
  return Math.log((1 + _r) / (1 - _r)) * 1.4426950408889634;
}
function upSmoothWidth(vals, freqs, widthFn){
  if ((!Array.isArray(vals) && !(ArrayBuffer.isView(vals) && !(vals instanceof DataView))) || (!Array.isArray(freqs) && !(ArrayBuffer.isView(freqs) && !(freqs instanceof DataView))) || typeof widthFn !== "function") return [];
  var _badEl = false;
  for (var _bi = 0; _bi < vals.length; _bi++){ if (typeof vals[_bi] !== "number" || typeof freqs[_bi] !== "number"){ _badEl = true; break; } }
  if (_badEl){ var _sv = new Array(vals.length), _sf = new Array(vals.length); for (var _si = 0; _si < vals.length; _si++){ _sv[_si] = typeof vals[_si] === "number" ? vals[_si] : NaN; _sf[_si] = typeof freqs[_si] === "number" ? freqs[_si] : NaN; } vals = _sv; freqs = _sf; }
  var n = vals.length, out = new Array(n), i, j;
  var logF = new Array(n);
  for (j = 0; j < n; j++) logF[j] = Math.log(freqs[j]);

  if (n >= 64 && Array.isArray(vals) && Array.isArray(freqs) && freqs.length >= n){
    var _sorted = true, _k;
    for (_k = 0; _k < n; _k++){ if (!isFinite(logF[_k])){ _sorted = false; break; } if (_k > 0 && !(logF[_k-1] <= logF[_k])){ _sorted = false; break; } }
    if (_sorted){
      var _halves = new Array(n);
      for (_k = 0; _k < n; _k++){ var _wv = widthFn(freqs[_k]); _halves[_k] = (typeof _wv === "number" ? _wv : NaN) / 2; }
      var _pLoB = null, _pHiB = null, _pL = 0, _pR = -1;
      for (i = 0; i < n; i++){
        var _halfEps = _halves[i] * Math.LN2 + 1e-12, _li = logF[i];
        if (!(_halfEps >= 0)){ _pLoB = null; _pHiB = null; out[i] = vals[i]; continue; }
        var _L, _R;
        if (_halfEps === Infinity){ _pLoB = null; _pHiB = null; _L = 0; _R = n - 1; }
        else {
          var _loB = _li - _halfEps, _hiB = _li + _halfEps, _a = (_pLoB !== null && _loB >= _pLoB) ? _pL : 0, _b = i + 1, _m;
          while (_a < _b){ _m = (_a + _b) >> 1; if (logF[_m] < _loB) _a = _m + 1; else _b = _m; }
          _L = _a; _a = i; _b = (_pHiB !== null && _hiB <= _pHiB) ? _pR + 1 : n;
          while (_a < _b){ _m = (_a + _b) >> 1; if (logF[_m] <= _hiB) _a = _m + 1; else _b = _m; }
          _R = _a - 1;
          while (_L > 0 && Math.abs(logF[_L-1] - _li) <= _halfEps) _L--;
          while (_L <= i && !(Math.abs(logF[_L] - _li) <= _halfEps)) _L++;
          while (_R + 1 < n && Math.abs(logF[_R+1] - _li) <= _halfEps) _R++;
          while (_R >= i && !(Math.abs(logF[_R] - _li) <= _halfEps)) _R--;
          _pLoB = _loB; _pHiB = _hiB; _pL = _L; _pR = _R;
        }
        var _s = 0, _kc = 0;
        for (j = _L; j <= _R; j++){ var _y = vals[j] - _kc; var _t = _s + _y; _kc = (_t - _s) - _y; _s = _t; }
        var _c = _R - _L + 1; out[i] = _c > 0 ? _s / _c : vals[i];
      }
      return out;
    }
  }
  for (i = 0; i < n; i++){
    var _wv2 = widthFn(freqs[i]), half = (typeof _wv2 === "number" ? _wv2 : NaN) / 2, s = 0, c = 0, li = logF[i], _kc2 = 0;
    var halfEps = half * Math.LN2 + 1e-12;
    for (j = 0; j < n; j++){
      if (Math.abs(logF[j] - li) <= halfEps){ var _ky2 = vals[j] - _kc2; var _kt2 = s + _ky2; _kc2 = (_kt2 - s) - _ky2; s = _kt2; c++; }
    }
    out[i] = c ? s / c : vals[i];
  }
  return out;
}
function upErbSmooth(vals, freqs){
  return upSmoothWidth(vals, freqs, function(f){ return Math.max(1 / 12, upErbWidthOct(f)); });
}
function upGuardIntervals(vals, freqs){
  if ((!Array.isArray(vals) && !(ArrayBuffer.isView(vals) && !(vals instanceof DataView))) || (!Array.isArray(freqs) && !(ArrayBuffer.isView(freqs) && !(freqs instanceof DataView))) || freqs.length < vals.length) return [];
  for (var _gi = 0; _gi < vals.length; _gi++){ if (typeof vals[_gi] !== "number" || typeof freqs[_gi] !== "number") return []; }
  var trend = upSmoothWidth(vals, freqs, function(){ return 1 / 3; });
  var out = [], i = 0, n = vals.length;
  while (i < n){
    var _d0 = trend[i] - vals[i];
    if (_d0 > 10){
      var j = i, pk = i, pkD = _d0;
      while (j < n){
        var _dj = trend[j] - vals[j];
        if (!(_dj > 10)) break;
        if (_dj > pkD){ pk = j; pkD = _dj; }
        j++;
      }
      out.push({ fLo: freqs[i], fHi: freqs[j - 1], fc: freqs[pk], depth: pkD });
      i = j;
    } else i++;
  }
  return out;
}
function upParseMicCal(text){
  if (typeof text !== "string") throw new TypeError("upParseMicCal: text phải là chuỗi");
  var lines = String(text).split(/\r?\n/), pts = new Array(lines.length), bad = new Array(lines.length), skipped = 0, _pn = 0, _badN = 0;
  for (var li = 0; li < lines.length; li++){
    var raw = lines[li].trim();
    if (!raw){ continue; }
    var first = raw.charCodeAt(0);
    if (first === 42 || first === 35 || first === 59){ skipped++; continue; }
    var f = NaN, v = NaN, _nt = 0, _ti = 0, _rl = raw.length;
    while (_ti < _rl && _nt < 2){
      while (_ti < _rl){ var _cc = raw.charCodeAt(_ti); if (_cc !== 44 && _cc !== 59 && _cc !== 9 && _cc !== 32) break; _ti++; }
      if (_ti >= _rl) break;
      var _ts = _ti;
      while (_ti < _rl){ var _cc2 = raw.charCodeAt(_ti); if (_cc2 === 44 || _cc2 === 59 || _cc2 === 9 || _cc2 === 32) break; _ti++; }
      if (_nt === 0) f = parseFloat(raw.slice(_ts, _ti)); else v = parseFloat(raw.slice(_ts, _ti));
      _nt++;
    }
    if (isFinite(f) && isFinite(v)){
      if (f >= 10 && f <= 24000 && v > -100 && v < 200){ pts[_pn++] = [f, v]; continue; }
      bad[_badN++] = li + 1; continue;
    }
    if (first >= 48 && first <= 57) bad[_badN++] = li + 1; else skipped++;
  }
  if (bad.length !== _badN) bad.length = _badN; if (pts.length !== _pn) pts.length = _pn;
  if (bad.length){ var _bs = "", _bn = bad.length < 8 ? bad.length : 8; for (var _bi = 0; _bi < _bn; _bi++){ if (_bi) _bs += ", "; _bs += bad[_bi]; } throw new Error("Dòng hiệu chuẩn không đọc được ở dòng: " + _bs + " — file cần 2 cột: tần số (Hz) và dB."); }
  if (pts.length < 8) throw new Error("Chỉ tìm thấy " + pts.length + " điểm hiệu chuẩn hợp lệ (cần tối thiểu 8).");
  var _ptsSorted = true;
  for (var _psi = 1; _psi < pts.length; _psi++){ if (!(pts[_psi - 1][0] <= pts[_psi][0])){ _ptsSorted = false; break; } }
  if (!_ptsSorted) pts.sort(function(a, b){ return a[0] - b[0]; });
  var ded = new Array(pts.length), _dedCnt = 0, _dn = 0;
  for (var i = 0; i < pts.length; i++){
    if (_dn && Math.abs(ded[_dn-1][0] - pts[i][0]) < 1e-9){
      var d = ded[_dn-1]; d[1] = (d[1] * _dedCnt + pts[i][1]) / (_dedCnt + 1); _dedCnt++;
    } else { ded[_dn++] = [pts[i][0], pts[i][1]]; _dedCnt = 1; }
  }
  if (ded.length !== _dn) ded.length = _dn;
  return { points: ded, skipped: skipped };
}
function upMicCalAt(calPts, f){ return upInterp(calPts, f) - upInterp(calPts, 1000); }

function upApplyMicCal(measPts, calPts){
  var ref1000, hasRef = false;

  if (Array.isArray(measPts) && Array.isArray(calPts) && measPts.length >= 128 && calPts.length >= 2 && calPts.length <= measPts.length * 2){
    var _sorted = true, _si;
    for (_si = 1; _si < measPts.length; _si++) if (!(measPts[_si-1][0] <= measPts[_si][0])){ _sorted = false; break; }
    if (_sorted) for (_si = 1; _si < calPts.length; _si++) if (!(calPts[_si-1][0] <= calPts[_si][0])){ _sorted = false; break; }
    if (_sorted){
      var _logCal = new Array(calPts.length), _li2;
      for (_li2 = 0; _li2 < _logCal.length; _li2++) _logCal[_li2] = Math.log(calPts[_li2][0]);
      var _logRatio = new Array(calPts.length);
      for (_li2 = 0; _li2 + 1 < calPts.length; _li2++){
        var _cf0 = calPts[_li2][0], _cf1 = calPts[_li2+1][0], _cr1 = _cf1 / _cf0;
        _logRatio[_li2] = (_cf0 > 0 && _cf1 > 0 && _cr1 > 0 && isFinite(_cr1)) ? Math.log(_cr1) : NaN;
      }
      ref1000 = upInterp(calPts, 1000); hasRef = true;
      var _out = new Array(measPts.length), _p = 0, _mi;
      for (_mi = 0; _mi < measPts.length; _mi++){
        var _f = measPts[_mi][0], _v = measPts[_mi][1], _calAt;
        if (_f <= calPts[0][0]) _calAt = calPts[0][1];
        else if (_f >= calPts[calPts.length-1][0]) _calAt = calPts[calPts.length-1][1];
        else {
          while (_p + 1 < calPts.length && calPts[_p+1][0] <= _f) _p++;
          var _ff0 = calPts[_p][0], _rr0 = _f / _ff0, _t;
          if (_f > 0 && _ff0 > 0 && _rr0 > 0 && isFinite(_rr0) && isFinite(_logRatio[_p])) _t = Math.log(_rr0) / _logRatio[_p];
          else _t = (Math.log(_f) - _logCal[_p]) / (_logCal[_p+1] - _logCal[_p]);
          _calAt = calPts[_p][1] + _t * (calPts[_p+1][1] - calPts[_p][1]);
        }
        _out[_mi] = [_f, _v - (_calAt - ref1000)];
      }
      return _out;
    }
  }
  if (Array.isArray(measPts)){
    var _mn = measPts.length, _mout = new Array(_mn), _mpi;
    for (_mpi = 0; _mpi < _mn; _mpi++){
      var _mp = measPts[_mpi];
      if (_mp === undefined && !(_mpi in measPts)) continue;
      if (!hasRef){ ref1000 = upInterp(calPts, 1000); hasRef = true; }
      _mout[_mpi] = [_mp[0], _mp[1] - (upInterp(calPts, _mp[0]) - ref1000)];
    }
    return _mout;
  }
  return measPts.map(function(p){ if (!hasRef){ ref1000 = upInterp(calPts, 1000); hasRef = true; } return [p[0], p[1] - (upInterp(calPts, p[0]) - ref1000)]; });
}

function upAverageRunsFast(runs, freqs, points, spreads){
  var _logF = new Array(freqs.length);
  for (var _fi = 0; _fi < freqs.length; _fi++) _logF[_fi] = Math.log(freqs[_fi]);
  var _runLog = new Array(runs.length), _runSegLR = new Array(runs.length);
  for (var _ri2 = 0; _ri2 < runs.length; _ri2++){
    var _rr = runs[_ri2], _lf = new Array(_rr.length);
    for (var _li = 0; _li < _lf.length; _li++) _lf[_li] = Math.log(_rr[_li][0]);
    _runLog[_ri2] = _lf;
    var _slr = new Array(_rr.length);
    for (var _lj = 0; _lj + 1 < _rr.length; _lj++){
      var _rf0 = _rr[_lj][0], _rf1 = _rr[_lj+1][0], _rr1v = _rf1 / _rf0;
      _slr[_lj] = (_rf0 > 0 && _rf1 > 0 && _rr1v > 0 && isFinite(_rr1v)) ? Math.log(_rr1v) : NaN;
    }
    _runSegLR[_ri2] = _slr;
  }
  var _valsByFreq = new Array(freqs.length);
  for (var _vi = 0; _vi < freqs.length; _vi++) _valsByFreq[_vi] = [];
  for (var _ri3 = 0; _ri3 < runs.length; _ri3++){
    var r = runs[_ri3], logR = _runLog[_ri3], segLR = _runSegLR[_ri3], p = 0;
    var r0 = r[0][0], rLast = r[r.length-1][0];
    for (var _fi2 = 0; _fi2 < freqs.length; _fi2++){
      var f = freqs[_fi2];
      if (f >= r0 && f <= rLast){
        if (f <= r0) _valsByFreq[_fi2].push(r[0][1]);
        else if (f >= rLast) _valsByFreq[_fi2].push(r[r.length-1][1]);
        else {
          while (p + 1 < r.length && r[p+1][0] <= f) p++;
          var _gf0 = r[p][0], _gr0 = f / _gf0, t;
          if (f > 0 && _gf0 > 0 && _gr0 > 0 && isFinite(_gr0) && isFinite(segLR[p])) t = Math.log(_gr0) / segLR[p];
          else t = (_logF[_fi2] - logR[p]) / (logR[p+1] - logR[p]);
          _valsByFreq[_fi2].push(r[p][1] + t * (r[p+1][1] - r[p][1]));
        }
      }
    }
  }
  for (var _fi3 = 0, _pnOut = 0; _fi3 < freqs.length; _fi3++){
    var f = freqs[_fi3], vals = _valsByFreq[_fi3];
    if (!vals.length) continue;

    var s = 0, mn = Infinity, mx = -Infinity, mean;
    for (var _eI = 0; _eI < vals.length; _eI++){ var _eV = +vals[_eI]; s += Math.exp(_eV * 0.23025850929940458); if (_eV < mn || (_eV === 0 && mn === 0 && 1 / _eV < 0)) mn = _eV; if (_eV > mx || (_eV === 0 && mx === 0 && 1 / _eV > 0)) mx = _eV; if (_eV !== _eV){ mn = NaN; mx = NaN; } }

    if (isFinite(s) && s >= 2.2250738585072014e-308) mean = 4.3429448190325175 * Math.log(s / vals.length);
    else if ((s < 2.2250738585072014e-308 || s === Infinity) && isFinite(mx)){ var _s2 = 0, _vi; for (_vi = 0; _vi < vals.length; _vi++) _s2 += Math.exp((vals[_vi] - mx) * 0.23025850929940458); mean = mx + 4.3429448190325175 * Math.log(_s2 / vals.length); }
    else mean = 4.3429448190325175 * Math.log(s / vals.length);
    points[_pnOut] = [f, mean]; spreads[_pnOut] = { f: f, spread: mx - mn, n: vals.length }; _pnOut++;
  }
  return _pnOut;
}
function upAverageRuns(runs){
  if (!runs || runs.length < 1) throw new Error("Cần ít nhất 1 lần đo.");
  var freqSet = {}, fi, _freqsNum = [], _freqsOk = Array.isArray(runs);
  if (Array.isArray(runs)){ var _rn = runs.length; for (var _ri4 = 0; _ri4 < _rn; _ri4++){ var _rr4 = runs[_ri4]; if (_rr4 === undefined && !(_ri4 in runs)) continue; if (Array.isArray(_rr4)){ var _pn = _rr4.length; for (var _pi4 = 0; _pi4 < _pn; _pi4++){ var _pp4 = _rr4[_pi4]; if (_pp4 === undefined && !(_pi4 in _rr4)) continue; var _pf4 = _pp4[0]; if (_freqsOk && typeof _pf4 === "number" && _pf4 === _pf4){ if (freqSet[_pf4] !== true){ freqSet[_pf4] = true; _freqsNum.push(_pf4 === 0 ? 0 : _pf4); } } else { _freqsOk = false; freqSet[_pf4] = true; } } } else { _freqsOk = false; _rr4.forEach(function(p){ freqSet[p[0]] = true; }); } } }
  else runs.forEach(function(r){ r.forEach(function(p){ freqSet[p[0]] = true; }); });
  var freqs;
  if (_freqsOk) freqs = _freqsNum;
  else { var _fks = Object.keys(freqSet); freqs = new Array(_fks.length);
    for (var _fki = 0; _fki < _fks.length; _fki++) freqs[_fki] = parseFloat(_fks[_fki]); }
  freqs.sort(function(a, b){ return a - b; });
  var points = new Array(freqs.length), spreads = new Array(freqs.length), warnings = [], _pnOut = 0;
  var _fast = freqs.length >= 64;
  if (_fast){
    for (var _si = 1; _si < freqs.length; _si++) if (!(freqs[_si-1] <= freqs[_si])){ _fast = false; break; }
  }
  if (_fast){
    for (var _ri = 0; _ri < runs.length; _ri++){
      var _r = runs[_ri];
      if (!_r || !_r.length){ _fast = false; break; }
      for (var _k = 1; _k < _r.length; _k++) if (!(_r[_k-1][0] <= _r[_k][0])){ _fast = false; break; }
      if (!_fast) break;
    }
  }
  if (_fast) _pnOut = upAverageRunsFast(runs, freqs, points, spreads);
  else for (var _fai = 0; _fai < freqs.length; _fai++){ var f = freqs[_fai];
    var vals = [];
    if (Array.isArray(runs)){ var _rn2 = runs.length; for (var _rai = 0; _rai < _rn2; _rai++){ var r = runs[_rai]; if (r === undefined && !(_rai in runs)) continue; if (f >= r[0][0] && f <= r[r.length-1][0]) vals.push(upInterp(r, f)); } }
    else runs.forEach(function(r){
      if (f >= r[0][0] && f <= r[r.length-1][0]) vals.push(upInterp(r, f));
    });
    if (!vals.length) continue;

    var s = 0, mn = Infinity, mx = -Infinity, mean;
    for (var _eI = 0; _eI < vals.length; _eI++){ var _eV = +vals[_eI]; s += Math.exp(_eV * 0.23025850929940458); if (_eV < mn || (_eV === 0 && mn === 0 && 1 / _eV < 0)) mn = _eV; if (_eV > mx || (_eV === 0 && mx === 0 && 1 / _eV > 0)) mx = _eV; if (_eV !== _eV){ mn = NaN; mx = NaN; } }

    if (isFinite(s) && s >= 2.2250738585072014e-308) mean = 4.3429448190325175 * Math.log(s / vals.length);
    else if ((s < 2.2250738585072014e-308 || s === Infinity) && isFinite(mx)){ var _s2 = 0, _vi; for (_vi = 0; _vi < vals.length; _vi++) _s2 += Math.exp((vals[_vi] - mx) * 0.23025850929940458); mean = mx + 4.3429448190325175 * Math.log(_s2 / vals.length); }
    else mean = 4.3429448190325175 * Math.log(s / vals.length);
    points[_pnOut] = [f, mean]; spreads[_pnOut] = { f: f, spread: mx - mn, n: vals.length }; _pnOut++;
  }
  if (points.length !== _pnOut){ points.length = _pnOut; spreads.length = _pnOut; }
  var maxSpread = 0, maxFreq = 0, sumSp = 0;
  for (var _spi = 0; _spi < spreads.length; _spi++){ var sp = spreads[_spi]; sumSp += sp.spread; if (sp.spread > maxSpread){ maxSpread = sp.spread; maxFreq = sp.f; } }
  var meanSpread = spreads.length ? sumSp / spreads.length : 0;
  if (runs.length < 2) warnings.push("Chỉ có 1 lần đo — chưa phải trung bình đo lặp.");
  if (maxSpread > 3) warnings.push("CẢNH BÁO: độ lệch lớn nhất giữa các lần đo là " + maxSpread.toFixed(2) + " dB tại " + Math.round(maxFreq) + " Hz (ngưỡng 3 dB) — nên đo lại / kiểm tra vị trí mic trước khi dùng trung bình.");
  if (meanSpread > 1.5) warnings.push("CẢNH BÁO: độ lệch trung bình giữa các lần đo là " + meanSpread.toFixed(2) + " dB (ngưỡng 1,5 dB).");
  return { points: points, spreads: spreads, maxSpread: maxSpread, maxSpreadFreq: maxFreq, meanSpread: meanSpread, warnings: warnings, nRuns: runs.length };
}
UP.pure1 = { interp: upInterp, erbHz: upErbHz, erbWidthOct: upErbWidthOct, erbSmooth: upErbSmooth,
  guardIntervals: upGuardIntervals, parseMicCal: upParseMicCal, micCalAt: upMicCalAt,
  applyMicCal: upApplyMicCal, averageRuns: upAverageRuns };
UP.micCal = UP.micCal || null;
UP.runs = UP.runs || [];
UP.erbOn = !!UP.erbOn;
function upApplyErbToCurrent(){
  try{
    if (typeof AE !== "undefined" && AE && AE.rawG && AE.freqs && typeof aeGridFn === "function"){
      AE.sm = upErbSmooth(AE.rawG, AE.freqs); AE.smFn = aeGridFn(AE.sm);
      if (typeof drawGraph === "function") drawGraph();
      return true;
    }
  }catch(e){}
  return false;
}
UP.applyErbToCurrent = upApplyErbToCurrent;

try{
  if (typeof aeSetMeasurement === "function" && !aeSetMeasurement._upWrapped){
    var origAeSet = aeSetMeasurement;
    var wrappedAeSet = function(pts, name, rig, source){
      var r = origAeSet(pts, name, rig, source);
      if (UP.erbOn) upApplyErbToCurrent();
      return r;
    };
    wrappedAeSet._upWrapped = true;
    aeSetMeasurement = wrappedAeSet;
  }
}catch(e){}
function upSelfCheck1(){
  var pass = 0, total = 0, msgs = [], _c;
  function ck(name, cond, detail){ total++; if (cond) pass++; else msgs.push(name + " FAIL: " + detail); }
  try{
    var corr = upApplyMicCal([[1000, 80], [3000, 80]], [[1000, 0], [3000, 2]]);
    _c = Math.abs(corr[1][1] - 78) < 1e-9; ck("bù mic", _c, _c ? "" : JSON.stringify(corr));
    var avg = upAverageRuns([[[1000, 80], [2000, 82]], [[1000, 82], [2000, 82]]]);
    _c = Math.abs(avg.points[0][1] - 81.1148) < 1e-3 && Math.abs(avg.maxSpread - 2) < 1e-9; ck("trung bình đo lặp (năng lượng)", _c, _c ? "" : JSON.stringify(avg.points));
    var avgBad = upAverageRuns([[[1000, 80]], [[1000, 84]]]);
    _c = avgBad.warnings.length > 0 && avgBad.maxSpread === 4; ck("cảnh báo lệch lớn", _c, _c ? "" : avgBad.warnings.join(" | "));
    var flat = upErbSmooth([5, 5, 5, 5, 5], [100, 200, 400, 800, 1600]);
    if (Array.isArray(flat)){ var _fn = flat.length; _c = true; for (var _fi = 0; _fi < _fn; _fi++){ var _fv = flat[_fi]; if (_fv === undefined && !(_fi in flat)) continue; if (!(Math.abs(_fv - 5) < 1e-9)){ _c = false; break; } } }
    else _c = flat.every(function(v){ return Math.abs(v - 5) < 1e-9; });
    ck("ERB giữ đường phẳng", _c, _c ? "" : JSON.stringify(flat));

    var gf = new Array(97), gv = new Array(97), gv2 = new Array(97);
    for (var gi = 0; gi <= 96; gi++){ gf[gi] = 100 * Math.exp(gi * 0.028881132523331052);  gv[gi] = 0; gv2[gi] = 0; }
    var gi400 = 0, _best400 = 1.3862943611198906;
    for (var gj = 0; gj < gf.length; gj++){ var _cur400 = Math.abs(gj * 0.028881132523331052 - 1.3862943611198906); if (_cur400 < _best400){ _best400 = _cur400; gi400 = gj; } }
    gv[gi400] = 20; gv2[gi400] = -15;
    var spike = upErbSmooth(gv, gf);
    _c = spike[gi400] < 20 && spike[gi400] > 0; ck("ERB làm mượt đỉnh nhọn", _c, _c ? "" : "spike@" + Math.round(gf[gi400]) + "=" + spike[gi400].toFixed(2));
    var guard = upGuardIntervals(gv2, gf);
    _c = guard.length >= 1; ck("guard phát hiện lõm sâu", _c, _c ? "" : JSON.stringify(guard));
    var cal = upParseMicCal("20 0.0\n100 0.5\n1000 0.0\n10000 -1.0\n20000 -2.0\n50 0.2\n500 0.1\n2000 0.3\n4000 -0.5\n8000 -0.8\n");
    _c = cal.points.length === 10 && cal.points[0][0] === 20; ck("parse file cal REW", _c, _c ? "" : "n=" + cal.points.length);
  }catch(e){ msgs.push("exception: " + e.message); }
  return { pass: pass, total: total, msgs: msgs };
}
UP.selfCheck1 = upSelfCheck1;
if (typeof document !== "undefined"){
  try{
    var panel = document.createElement("div");
    panel.className = "panel";
    panel.innerHTML = "<h2>Nâng cấp 1 — Mic calibration + đo lặp + ERB smoothing</h2>"
      + "<p class=\"note\">Bù mic theo file hiệu chuẩn REW (.txt/.csv), trung bình năng lượng (power-average) nhiều lần đo có cảnh báo lệch, và smoothing ERB cho đường đưa vào solver. Đường thô vẫn được giữ để kiểm tra guard (lõm sâu &gt; 10 dB).</p>"
      + "<div><label class=\"flabel\" for=\"upMicCalFile\">File hiệu chuẩn micro (.txt/.csv kiểu REW: tần số, dB)</label>"
      + "<input type=\"file\" id=\"upMicCalFile\" accept=\".txt,.csv\" /></div>"
      + "<div style=\"display:flex;flex-wrap:wrap;gap:8px;margin-top:8px\"><button class=\"btn small\" id=\"upMicCalApply\">Áp bù mic cho đường đo hiện tại</button>"
      + "<button class=\"btn small\" id=\"upMicCalClear\">Bỏ bù mic (về đường gốc đã lưu)</button></div>"
      + "<div class=\"kv\" style=\"margin-top:6px\"><span>Hiệu chuẩn mic</span><b id=\"upMicCalInfo\">Chưa nạp file hiệu chuẩn.</b></div>"
      + "<div style=\"margin-top:12px\"><label class=\"flabel\" for=\"upRunFiles\">Đo lặp: chọn nhiều file đo cùng một tai nghe (mỗi file = 1 lần đo)</label>"
      + "<input type=\"file\" id=\"upRunFiles\" accept=\".txt,.csv\" multiple /></div>"
      + "<div style=\"display:flex;flex-wrap:wrap;gap:8px;margin-top:8px\"><button class=\"btn small\" id=\"upRunAvg\">Tính trung bình + cảnh báo lệch</button>"
      + "<button class=\"btn small\" id=\"upRunApply\">Dùng trung bình làm đường đo</button></div>"
      + "<div class=\"kv\" style=\"margin-top:6px\"><span>Đo lặp</span><b id=\"upRunInfo\">Chưa có lần đo nào.</b></div>"
      + "<div style=\"margin-top:12px\"><label><input type=\"checkbox\" id=\"upErbToggle\" /> Dùng smoothing ERB cho đường đưa vào solver (thay bản 1/6–1/12 oct mặc định)</label></div>"
      + "<div style=\"display:flex;flex-wrap:wrap;gap:8px;margin-top:8px\"><button class=\"btn small\" id=\"upGuardBtn\">Kiểm tra guard trên đường thô</button>"
      + "<button class=\"btn small\" id=\"upSelfCheckBtn\">Tự kiểm Khối 1 (case tổng hợp)</button></div>"
      + "<div class=\"kv\" style=\"margin-top:6px\"><span>ERB / guard / tự kiểm</span><b id=\"upErbInfo\">ERB đang tắt.</b></div>";
    var anchor = document.getElementById("aePanel");
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(panel, anchor.nextSibling);
    else document.body.appendChild(panel);
    var _upMicCalFileEl = document.getElementById("upMicCalFile"), _upMicCalApplyEl = document.getElementById("upMicCalApply"), _upMicCalClearEl = document.getElementById("upMicCalClear"), _upMicCalInfoEl = document.getElementById("upMicCalInfo"), _upRunFilesEl = document.getElementById("upRunFiles"), _upRunAvgEl = document.getElementById("upRunAvg"), _upRunApplyEl = document.getElementById("upRunApply"), _upRunInfoEl = document.getElementById("upRunInfo"), _upErbToggleEl = document.getElementById("upErbToggle"), _upGuardBtnEl = document.getElementById("upGuardBtn"), _upSelfCheckBtnEl = document.getElementById("upSelfCheckBtn"), _upErbInfoEl = document.getElementById("upErbInfo");
    function upReadFile(file, cb){
      var rd = new FileReader();
      rd.onload = function(){ cb(null, String(rd.result || "")); };
      rd.onerror = function(){ cb(new Error("Không đọc được file.")); };
      rd.readAsText(file);
    }
    function upSetInfo(id, txt){ var el = id === "upMicCalInfo" ? _upMicCalInfoEl : id === "upRunInfo" ? _upRunInfoEl : id === "upErbInfo" ? _upErbInfoEl : document.getElementById(id); if (el) el.textContent = txt; }
    _upMicCalFileEl.addEventListener("change", function(e){
      var f = e.target.files && e.target.files[0]; if (!f) return;
      upReadFile(f, function(err, txt){
        if (err){ upSetInfo("upMicCalInfo", "Lỗi: " + err.message); return; }
        try{ UP.micCal = upParseMicCal(txt); upSetInfo("upMicCalInfo", "Đã nạp " + UP.micCal.points.length + " điểm hiệu chuẩn từ " + f.name + " (đã chuẩn hoá 0 dB @ 1 kHz khi áp bù)."); }
        catch(ex){ upSetInfo("upMicCalInfo", "Lỗi file hiệu chuẩn: " + ex.message); }
      });
    });
    _upMicCalApplyEl.addEventListener("click", function(){
      if (!UP.micCal){ upSetInfo("upMicCalInfo", "Chưa nạp file hiệu chuẩn — chọn file ở trên trước."); return; }
      if (typeof AE === "undefined" || !AE.points){ upSetInfo("upMicCalInfo", "Chưa có đường đo nào — chọn tai nghe ở Bước 1 trước."); return; }
      if (!UP.micOrig) UP.micOrig = AE.points;
      var corrected = upApplyMicCal(AE.points, UP.micCal.points);
      if (typeof aeSetMeasurement === "function") aeSetMeasurement(corrected, AE.name + " (đã bù mic)", AE.rig, (AE.source || "") + " · bù mic cal");
      upSetInfo("upMicCalInfo", "Đã áp bù mic cho đường đo hiện tại (trừ cal(f) - cal(1 kHz) tại mỗi tần số).");
    });
    _upMicCalClearEl.addEventListener("click", function(){
      if (!UP.micOrig){ upSetInfo("upMicCalInfo", "Chưa có đường gốc đã lưu."); return; }
      var orig = UP.micOrig; UP.micOrig = null;
      if (typeof aeSetMeasurement === "function"){ var _micNm = AE.name, _micOut; if (typeof _micNm === "string"){ var _micCut = _micNm.indexOf(" (đã bù mic)"); _micOut = _micCut < 0 ? _micNm : _micNm.slice(0, _micCut) + _micNm.slice(_micCut + 12); } else _micOut = _micNm.replace(" (đã bù mic)", ""); aeSetMeasurement(orig, _micOut, AE.rig, AE.source || ""); }
      upSetInfo("upMicCalInfo", "Đã về đường gốc (bỏ bù mic).");
    });
    _upRunFilesEl.addEventListener("change", function(e){
      var files = Array.prototype.slice.call(e.target.files || []);
      if (!files.length) return;
      var runs = [], done = 0, errs = [];
      if (Array.isArray(files)){
        var _fn = files.length;
        for (var _fi = 0; _fi < _fn; _fi++){
          let f = files[_fi];
          if (f === undefined && !(_fi in files)) continue;
        upReadFile(f, function(err, txt){
          done++;
          if (err){ errs.push(f.name + ": " + err.message); }
          else{
            try{
              var parsed = (typeof aeParseMeasurement === "function") ? aeParseMeasurement(txt) : upParseMicCal(txt);
              runs.push(parsed.points);
            }catch(ex){ errs.push(f.name + ": " + ex.message); }
          }
          if (done === files.length){
            UP.runs = runs; UP.lastAvg = null;
            upSetInfo("upRunInfo", "Đã nạp " + runs.length + "/" + files.length + " lần đo hợp lệ." + (errs.length ? " Lỗi: " + errs.join(" | ") : ""));
          }
        });
        }
      } else files.forEach(function(f){
        upReadFile(f, function(err, txt){
          done++;
          if (err){ errs.push(f.name + ": " + err.message); }
          else{
            try{
              var parsed = (typeof aeParseMeasurement === "function") ? aeParseMeasurement(txt) : upParseMicCal(txt);
              runs.push(parsed.points);
            }catch(ex){ errs.push(f.name + ": " + ex.message); }
          }
          if (done === files.length){
            UP.runs = runs; UP.lastAvg = null;
            upSetInfo("upRunInfo", "Đã nạp " + runs.length + "/" + files.length + " lần đo hợp lệ." + (errs.length ? " Lỗi: " + errs.join(" | ") : ""));
          }
        });
      });
    });
    _upRunAvgEl.addEventListener("click", function(){
      if (!UP.runs || !UP.runs.length){ upSetInfo("upRunInfo", "Chưa có lần đo nào — chọn file đo lặp ở trên."); return; }
      try{
        var avg = upAverageRuns(UP.runs); UP.lastAvg = avg;
        var txt = "Trung bình " + avg.nRuns + " lần đo, " + avg.points.length + " điểm; lệch lớn nhất " + avg.maxSpread.toFixed(2) + " dB tại " + Math.round(avg.maxSpreadFreq) + " Hz; lệch trung bình " + avg.meanSpread.toFixed(2) + " dB.";
        if (avg.warnings.length) txt += " " + avg.warnings.join(" ");
        upSetInfo("upRunInfo", txt);
      }catch(ex){ upSetInfo("upRunInfo", "Lỗi: " + ex.message); }
    });
    _upRunApplyEl.addEventListener("click", function(){
      if (!UP.lastAvg){ upSetInfo("upRunInfo", "Bấm “Tính trung bình” trước."); return; }
      var name = (typeof AE !== "undefined" && AE.name) ? AE.name : "Đo lặp";
      var rig = (typeof AE !== "undefined" && AE.rig) ? AE.rig : "other";
      if (typeof aeSetMeasurement === "function") aeSetMeasurement(UP.lastAvg.points, name + " (trung bình " + UP.lastAvg.nRuns + " lần đo)", rig, "Trung bình đo lặp (" + UP.lastAvg.nRuns + " lần)");
      upSetInfo("upRunInfo", "Đã dùng trung bình làm đường đo." + (UP.lastAvg.warnings.length ? " Lưu ý: " + UP.lastAvg.warnings.join(" ") : ""));
    });
    _upErbToggleEl.addEventListener("change", function(e){
      UP.erbOn = !!e.target.checked;
      if (UP.erbOn){
        if (upApplyErbToCurrent()) upSetInfo("upErbInfo", "ERB đang BẬT — đường solver hiện tại đã đổi sang smoothing ERB; đường thô không đổi, guard vẫn kiểm tra trên đường thô.");
        else upSetInfo("upErbInfo", "ERB đang BẬT — chưa có đường đo, sẽ áp khi nạp đường đo mới.");
      } else {
        upSetInfo("upErbInfo", "ERB đang TẮT — nạp lại đường đo để về bản làm mượt mặc định.");
      }
    });
    _upGuardBtnEl.addEventListener("click", function(){
      if (typeof AE === "undefined" || !AE.rawG || !AE.freqs){ upSetInfo("upErbInfo", "Chưa có đường đo để kiểm tra guard."); return; }
      var g = upGuardIntervals(AE.rawG, AE.freqs);
      if (!g.length) upSetInfo("upErbInfo", "Guard: không phát hiện lõm sâu > 10 dB so với xu hướng 1/3 oct trên đường thô.");
      else { var _gs = "", _gn = g.length; if (Array.isArray(g)){ for (var _gi = 0; _gi < _gn; _gi++){ if (_gi) _gs += "; "; var _gx = g[_gi]; if (_gx === undefined && !(_gi in g)) continue; _gs += "~" + Math.round(_gx.fc) + " Hz (sâu " + _gx.depth.toFixed(1) + " dB)"; } } else _gs = g.map(function(x){ return "~" + Math.round(x.fc) + " Hz (sâu " + x.depth.toFixed(1) + " dB)"; }).join("; "); upSetInfo("upErbInfo", "Guard: phát hiện " + g.length + " vùng lõm sâu trên đường thô: " + _gs + " — solver gốc đã loại null hẹp khỏi hiệu chỉnh, không boost vào các vùng này."); }
    });
    _upSelfCheckBtnEl.addEventListener("click", function(){
      var r = upSelfCheck1();
      upSetInfo("upErbInfo", "Tự kiểm Khối 1: " + r.pass + "/" + r.total + " PASS" + (r.msgs.length ? " — " + r.msgs.join(" | ") : " — tất cả case tổng hợp đều đạt."));
    });
  }catch(e){}
  }
})();

(function(){
"use strict";
var UP = window.UP = window.UP || {};
function up2Interp(pts, f){
  if (typeof f !== "number" || !isFinite(f)) return NaN;
  if (!Array.isArray(pts) || !pts.length) return 0;
  for (var _pi = 0; _pi < pts.length; _pi++){ var _p = pts[_pi]; if (!_p || typeof _p[0] !== "number" || typeof _p[1] !== "number" || !isFinite(_p[0]) || !isFinite(_p[1])) return NaN; }
  if (f <= pts[0][0]) return pts[0][1];
  if (f >= pts[pts.length-1][0]) return pts[pts.length-1][1];
  var lo = 0, hi = pts.length - 1;
  while (hi - lo > 1){ var m = (lo + hi) >> 1; if (pts[m][0] <= f) lo = m; else hi = m; }
  var _f0 = pts[lo][0], _f1 = pts[hi][0], _r0 = f / _f0, _r1 = _f1 / _f0, t;
  if (f > 0 && _f0 > 0 && _f1 > 0 && _r0 > 0 && _r1 > 0 && isFinite(_r0) && isFinite(_r1)) t = Math.log(_r0) / Math.log(_r1);
  else t = (Math.log(f) - Math.log(_f0)) / (Math.log(_f1) - Math.log(_f0));
  return pts[lo][1] + t * (pts[hi][1] - pts[lo][1]);
}
function up2Clamp(v, lo, hi){ if (typeof v !== "number" || typeof lo !== "number" || typeof hi !== "number" || lo !== lo || hi !== hi) return NaN; return v < lo ? lo : (v > hi ? hi : v); }
var UP_AUDIO_FREQS = [250, 500, 1000, 2000, 4000, 8000];
function upAudiogramBalance(L, R){
  function mean(a){ var s = 0, n = 0; if (Array.isArray(a)){ for (var _mi = 0; _mi < a.length; _mi++){ var v = a[_mi]; if (v === undefined && !(_mi in a)) continue; if (Number.isFinite(v)){ s += v; n++; } } } else return NaN; return n ? s / n : NaN; }
  var mL = mean(L), mR = mean(R);
  if (!isFinite(mL) || !isFinite(mR)) throw new Error("Cần nhập ngưỡng nghe (dB HL) cho cả hai tai.");
  var diff = mL - mR, maxDiff = 0;
  for (var i = 0; i < UP_AUDIO_FREQS.length; i++){
    var _li = L[i], _ri = R[i];
    if (Number.isFinite(_li) && Number.isFinite(_ri)){ var _d = Math.abs(_li - _ri); if (_d > maxDiff) maxDiff = _d; }
  }
  var offL = up2Clamp(0.25 * diff, -6, 6), offR = up2Clamp(-0.25 * diff, -6, 6);
  var flags = [];
  if (Math.abs(diff) >= 10) flags.push("Chênh lệch ngưỡng trung bình hai tai " + Math.abs(diff).toFixed(1) + " dB (>= 10 dB) — nên kiểm tra thính lực chuyên nghiệp, không tự kết luận.");
  if (maxDiff >= 15) flags.push("Chênh lệch lớn nhất tại một tần số là " + maxDiff.toFixed(1) + " dB (>= 15 dB) — nên kiểm tra thính lực chuyên nghiệp.");
  return { meanL: mL, meanR: mR, diff: diff, maxDiff: maxDiff, offL: offL, offR: offR, flags: flags };
}
function upBandProfileGain(bands){
  var sB = 0, nB = 0, sE = 0, nE = 0, sT = 0, nT = 0;
  if (Array.isArray(bands)){
    var _bgn = bands.length;
    for (var _bgi = 0; _bgi < _bgn; _bgi++){
      var b = bands[_bgi];
      if (b === undefined && !(_bgi in bands)) continue;
      if (!b || typeof b !== "object" || Array.isArray(b)) continue;
      var _bg = b.gain, _bf = b.freq, _bt = b.type, _bo = b.on;
      if ((_bo !== undefined && typeof _bo !== "boolean") || _bo === false || typeof _bg !== "number" || !isFinite(_bg) || typeof _bf !== "number" || !isFinite(_bf)) continue;
      if (_bf <= 250 || _bt === "lowshelf"){ sB += _bg; nB++; }
      if (_bf >= 2000 && _bf <= 4000){ sE += _bg; nE++; }
      if (_bf >= 6000 || _bt === "highshelf"){ sT += _bg; nT++; }
    }
  }
  return { bass: nB ? sB / nB : 0, treble: nT ? sT / nT : 0, ear: nE ? sE / nE : 0, counts: { bass: nB, ear: nE, treble: nT } };
}
var _upCandGrid = [50, 75, 100, 150, 2500, 3000, 3500, 8000, 10000, 12000];
function upCandidateProfile(bands){
  try{
    if (typeof aeTotalCurve === "function" && bands && bands.length){
      var grid = _upCandGrid;
      var _onBands;
      if (Array.isArray(bands)){ _onBands = []; for (var _bi = 0; _bi < bands.length; _bi++){ var _b = bands[_bi]; if (_b === undefined && !(_bi in bands)) continue; if (_b && _b.on !== false) _onBands.push(_b); } }
      else _onBands = bands.filter(function(b){ return b && b.on !== false; });
      var curve = aeTotalCurve(_onBands, grid);
      return { bass: (0 + curve[0] + curve[1] + curve[2] + curve[3]) / 4, treble: (0 + curve[7] + curve[8] + curve[9]) / 3, ear: (0 + curve[4] + curve[5] + curve[6]) / 3,
        counts: { bass: 4, ear: 3, treble: 3 }, method: "curve" };
    }
  }catch(e){}
  var g = upBandProfileGain(bands);
  g.method = "band-gain";
  return g;
}

function upPersonalFromRatings(items){
  var _items = Array.isArray(items) ? items : [], list = [], _outItems = [];
  var sWB = 0, sWT = 0, sWE = 0, wSum = 0, sUB = 0, sUT = 0, sUE = 0;
  if (Array.isArray(_items)){
    for (var _ii = 0; _ii < _items.length; _ii++){
      var it = _items[_ii];
      if (!(it && typeof it === "object" && !Array.isArray(it) && it.profile && typeof it.profile === "object" && !Array.isArray(it.profile) && typeof it.rating === "number" && isFinite(it.rating) && it.rating >= 1 && it.rating <= 5 && typeof it.profile.bass === "number" && typeof it.profile.treble === "number" && typeof it.profile.ear === "number")) continue;
      list.push(it);
      var r = it.rating, p = it.profile;
      sWB += r * p.bass; sWT += r * p.treble; sWE += r * p.ear; wSum += r;
      sUB += p.bass; sUT += p.treble; sUE += p.ear;
      _outItems.push({ name: it.name || "", rating: it.rating, profile: it.profile });
    }
    if (list.length < 2) throw new Error("Cần ít nhất 2 ứng viên đã chấm điểm (1–5) mới suy ra được target cá nhân.");
  } else {
    list = (items || []).filter(function(it){
      return it && it.profile && isFinite(it.rating) && it.rating >= 1 && it.rating <= 5;
    });
    if (list.length < 2) throw new Error("Cần ít nhất 2 ứng viên đã chấm điểm (1–5) mới suy ra được target cá nhân.");
    list.forEach(function(it){
      var r = it.rating, p = it.profile;
      sWB += r * p.bass; sWT += r * p.treble; sWE += r * p.ear; wSum += r;
      sUB += p.bass; sUT += p.treble; sUE += p.ear;
    });
    _outItems = list.map(function(it){ return { name: it.name || "", rating: it.rating, profile: it.profile }; });
  }
  var weighted = { bass: sWB / wSum, treble: sWT / wSum, ear: sWE / wSum };
  var unweighted = { bass: sUB / list.length, treble: sUT / list.length, ear: sUE / list.length };
  var deltas = {
    bass: up2Clamp(weighted.bass - unweighted.bass, -3, 3),
    treble: up2Clamp(weighted.treble - unweighted.treble, -3, 3),
    ear: up2Clamp(weighted.ear - unweighted.ear, -2, 2)
  };
  return { deltas: deltas, weighted: weighted, unweighted: unweighted, n: list.length,
    items: _outItems };
}
function upPersonalKnots(baseKnots, deltas){
  if (!Array.isArray(baseKnots)) return null;
  function adj(f){
    var _l180, _l3000, _l6000;
    if (f >= 1e-6){ var _lf = Math.log(f); _l180 = _lf - 5.19295685089021; _l3000 = _lf - 8.006367567650247; _l6000 = _lf - 8.699514748210192; }
    else { _l180 = Math.log(f / 180); _l3000 = Math.log(f / 3000); _l6000 = Math.log(f / 6000); }
    var bass = deltas.bass * 0.5 * (1 - Math.tanh(_l180 * 1.6029944898766262));
    var _e = _l3000 * 2.6230818925253883; var ear = deltas.ear * Math.exp(-0.5 * _e * _e);
    var treble = deltas.treble * 0.5 * (1 + Math.tanh(_l6000 * 1.6029944898766262));
    return bass + ear + treble;
  }
  var raw;
  if (Array.isArray(baseKnots)){
    var _kn = baseKnots.length; raw = new Array(_kn);
    var _db, _de, _dt, _init = false, _ki;
    for (_ki = 0; _ki < _kn; _ki++){
      if (!(_ki in baseKnots)) continue;
      var _k = baseKnots[_ki]; if (!Array.isArray(_k) || typeof _k[0] !== "number" || typeof _k[1] !== "number" || !isFinite(_k[0]) || !isFinite(_k[1]) || _k[0] <= 0) return null; var _f = _k[0], _g = _k[1];
      if (!_init){ if (!deltas || typeof deltas.bass !== "number" || typeof deltas.ear !== "number" || typeof deltas.treble !== "number" || !isFinite(deltas.bass) || !isFinite(deltas.ear) || !isFinite(deltas.treble)) return null; _db = deltas.bass * 0.5; _de = deltas.ear; _dt = deltas.treble * 0.5; _init = true; }
      var _l180, _l3000, _l6000;
      if (_f >= 1e-6){ var _lf = Math.log(_f); _l180 = _lf - 5.19295685089021; _l3000 = _lf - 8.006367567650247; _l6000 = _lf - 8.699514748210192; }
      else { _l180 = Math.log(_f / 180); _l3000 = Math.log(_f / 3000); _l6000 = Math.log(_f / 6000); }
      var _bass = _db * (1 - Math.tanh(_l180 * 1.6029944898766262));
      var _e = _l3000 * 2.6230818925253883; var _ear = _de * Math.exp(-0.5 * _e * _e);
      var _treble = _dt * (1 + Math.tanh(_l6000 * 1.6029944898766262));
      raw[_ki] = [_f, _g + (_bass + _ear + _treble)];
    }
  } else raw = baseKnots.map(function(k){ return [k[0], k[1] + adj(k[0])]; });
  var at1k = up2Interp(raw, 1000);
  for (var _ri = 0; _ri < raw.length; _ri++) if (_ri in raw) raw[_ri][1] -= at1k; return raw;
}
function upParseAbxScore(text){
  if (typeof text !== "string") return null;
  var m = text.match(/(\d+)\s*lượt thử[^0-9]*(\d+)/);
  if (!m) return null;
  var n = parseInt(m[1], 10), ok = parseInt(m[2], 10);
  if (!isFinite(n) || !isFinite(ok) || ok > n) return null;
  return { n: n, ok: ok, pct: n ? Math.round(ok / n * 100) : 0 };
}
UP.pure2 = { audioFreqs: UP_AUDIO_FREQS, audiogramBalance: upAudiogramBalance,
  bandProfileGain: upBandProfileGain, candidateProfile: upCandidateProfile,
  personalFromRatings: upPersonalFromRatings, personalKnots: upPersonalKnots,
  parseAbxScore: upParseAbxScore };
function upSelfCheck2(){
  var pass = 0, total = 0, msgs = [], _c;
  function ck(name, cond, detail){ total++; if (cond) pass++; else msgs.push(name + " FAIL: " + detail); }
  try{
    var bal = upAudiogramBalance([20, 20, 20, 20, 20, 20], [10, 10, 10, 10, 10, 10]);
    _c = Math.abs(bal.offL - 2.5) < 1e-9 && Math.abs(bal.offR + 2.5) < 1e-9 && Math.abs(bal.diff - 10) < 1e-9; ck("cân bằng L/R", _c, _c ? "" : JSON.stringify(bal));
    _c = bal.flags.length > 0; ck("cờ chênh lệch lớn", _c, _c ? "" : bal.flags.join(" | "));
    var pers = upPersonalFromRatings([
      { name: "A", rating: 5, profile: { bass: 2, treble: 1, ear: 0 } },
      { name: "B", rating: 1, profile: { bass: -2, treble: -1, ear: 0 } }
    ]);
    _c = Math.abs(pers.deltas.bass - 1.3333333) < 1e-6 && Math.abs(pers.deltas.treble - 0.6666667) < 1e-6; ck("target cá nhân có trọng số", _c, _c ? "" : JSON.stringify(pers.deltas));
    var persEq = upPersonalFromRatings([
      { name: "A", rating: 3, profile: { bass: 2, treble: 1, ear: 0 } },
      { name: "B", rating: 3, profile: { bass: -2, treble: -1, ear: 0 } }
    ]);
    _c = Math.abs(persEq.deltas.bass) < 1e-9 && Math.abs(persEq.deltas.treble) < 1e-9; ck("chấm bằng nhau thì lệch = 0", _c, _c ? "" : JSON.stringify(persEq.deltas));
    var knots = upPersonalKnots([[20, 5], [100, 4], [1000, 0], [3000, 8], [10000, 4]], { bass: 2, treble: 1, ear: 1 });
    var at1k = up2Interp(knots, 1000);
    _c = Math.abs(at1k) < 1e-9; ck("target cá nhân chuẩn hoá @1kHz", _c, _c ? "" : "at1k=" + at1k);
    _c = knots[0][1] > 5 && knots[4][1] > 4; ck("bass tăng, treble tăng", _c, _c ? "" : JSON.stringify(knots));
    var abx = upParseAbxScore("Điểm X: 12 lượt thử · đúng 9 · 75%");
    _c = abx && abx.n === 12 && abx.ok === 9 && abx.pct === 75; ck("đọc điểm ABX", _c, _c ? "" : JSON.stringify(abx));
    var prof = upBandProfileGain([{ freq: 100, type: "peaking", gain: 3, q: 1, on: true }, { freq: 3000, type: "peaking", gain: -1, q: 1, on: true }, { freq: 8000, type: "peaking", gain: 2, q: 1, on: true }]);
    _c = prof.bass === 3 && prof.ear === -1 && prof.treble === 2; ck("hồ sơ band", _c, _c ? "" : JSON.stringify(prof));
  }catch(e){ msgs.push("exception: " + e.message); }
  return { pass: pass, total: total, msgs: msgs };
}
UP.selfCheck2 = upSelfCheck2;
if (typeof document !== "undefined"){
  try{
    var panel = document.createElement("div");
    panel.className = "panel";
    var rows = "";
    if (Array.isArray(UP_AUDIO_FREQS)){
      var _afn = UP_AUDIO_FREQS.length;
      for (var _afi = 0; _afi < _afn; _afi++){
        var f = UP_AUDIO_FREQS[_afi];
        if (f === undefined && !(_afi in UP_AUDIO_FREQS)) continue;
        rows += "<tr><td>" + f + " Hz</td>"
          + "<td><input class=\"numin\" id=\"upAudL" + f + "\" type=\"number\" step=\"5\" placeholder=\"dB HL\" style=\"width:110px\" /></td>"
          + "<td><input class=\"numin\" id=\"upAudR" + f + "\" type=\"number\" step=\"5\" placeholder=\"dB HL\" style=\"width:110px\" /></td></tr>";
      }
    } else {
      UP_AUDIO_FREQS.forEach(function(f){
        rows += "<tr><td>" + f + " Hz</td>"
          + "<td><input class=\"numin\" id=\"upAudL" + f + "\" type=\"number\" step=\"5\" placeholder=\"dB HL\" style=\"width:110px\" /></td>"
          + "<td><input class=\"numin\" id=\"upAudR" + f + "\" type=\"number\" step=\"5\" placeholder=\"dB HL\" style=\"width:110px\" /></td></tr>";
      });
    }
    panel.innerHTML = "<h2>Nâng cấp 2 — Target cá nhân từ hearing test + Blind A/B/X</h2>"
      + "<p class=\"note\">Audiogram chỉ để tính cân bằng kênh (không chẩn đoán, không chữa thính lực). Target cá nhân suy từ điểm Preference Rating của Blind bằng trung bình có trọng số trừ trung bình không trọng số — xem phương pháp trong ghi chú dưới nút suy ra. Điểm ABX chỉ là ghi chú độ tin cậy, không trộn vào trọng số.</p>"
      + "<h3 style=\"margin:10px 0 6px\">Hearing test / audiogram (dB HL, từng tai)</h3>"
      + "<table><tr><th>Tần số</th><th>Tai trái (L)</th><th>Tai phải (R)</th></tr>" + rows + "</table>"
      + "<div style=\"display:flex;flex-wrap:wrap;gap:8px;margin-top:8px\"><button class=\"btn small\" id=\"upAudCalc\">Tính cân bằng L/R</button>"
      + "<button class=\"btn small\" id=\"upAudSave\">Lưu audiogram (máy này)</button></div>"
      + "<div class=\"kv\" style=\"margin-top:6px\"><span>Audiogram / cân bằng</span><b id=\"upAudInfo\">Chưa nhập audiogram.</b></div>"
      + "<h3 style=\"margin:14px 0 6px\">Suy target cá nhân từ Blind + ABX hiện có</h3>"
      + "<div style=\"display:flex;flex-wrap:wrap;gap:8px\"><button class=\"btn small\" id=\"upPersDerive\">Đọc kết quả Blind hiện tại + suy ra</button>"
      + "<button class=\"btn small\" id=\"upPersApply\">Tạo target cá nhân + chọn làm target hiện tại</button>"
      + "<button class=\"btn small\" id=\"upSelfCheck2Btn\">Tự kiểm Khối 2 (case tổng hợp)</button></div>"
      + "<div style=\"display:flex;flex-wrap:wrap;gap:12px;margin-top:8px\">"
      + "<label>Bass ưa thích (dB) <input class=\"numin\" id=\"upPersBass\" type=\"number\" step=\"0.5\" value=\"0\" style=\"width:90px\" /></label>"
      + "<label>Treble ưa thích (dB) <input class=\"numin\" id=\"upPersTreble\" type=\"number\" step=\"0.5\" value=\"0\" style=\"width:90px\" /></label>"
      + "<label>Ear-gain ưa thích (dB) <input class=\"numin\" id=\"upPersEar\" type=\"number\" step=\"0.5\" value=\"0\" style=\"width:90px\" /></label></div>"
      + "<div class=\"kv\" style=\"margin-top:6px\"><span>Target cá nhân</span><b id=\"upPersInfo\">Chưa suy ra — chạy Blind (chấm đủ các mẫu, hiện kết quả) rồi bấm “Đọc kết quả Blind hiện tại”.</b></div>"
      + "<p class=\"note\" id=\"upPersNote\" style=\"margin-top:6px\">Phương pháp: w = điểm 1–5 của từng ứng viên; lệch ưa thích = trung bình có trọng số − trung bình không trọng số; giới hạn bass/treble ±3 dB, ear ±2 dB. ABX không đổi trọng số.</p>";
    var panels = document.querySelectorAll(".panel"), anchor2 = null;
    for (var pi = 0; pi < panels.length; pi++){
      var h = panels[pi].querySelector("h2");
      if (h && h.textContent.indexOf("Nâng cấp 1") === 0){ anchor2 = panels[pi]; break; }
    }
    if (anchor2 && anchor2.parentNode) anchor2.parentNode.insertBefore(panel, anchor2.nextSibling);
    else { var aeP = document.getElementById("aePanel"); if (aeP && aeP.parentNode) aeP.parentNode.insertBefore(panel, aeP.nextSibling); else document.body.appendChild(panel); }
    var _upAudCalcEl = document.getElementById("upAudCalc"), _upAudSaveEl = document.getElementById("upAudSave"), _upAudInfoEl = document.getElementById("upAudInfo"), _upPersDeriveEl = document.getElementById("upPersDerive"), _upPersApplyEl = document.getElementById("upPersApply"), _upSelfCheck2BtnEl = document.getElementById("upSelfCheck2Btn"), _upPersBassEl = document.getElementById("upPersBass"), _upPersTrebleEl = document.getElementById("upPersTreble"), _upPersEarEl = document.getElementById("upPersEar"), _upPersInfoEl = document.getElementById("upPersInfo"), _upPersNoteEl = document.getElementById("upPersNote"), _upAeTargetEl = document.getElementById("aeTarget");
    function upSetInfo2(id, txt){ var el = id === "upAudInfo" ? _upAudInfoEl : id === "upPersInfo" ? _upPersInfoEl : document.getElementById(id); if (el) el.textContent = txt; }
    var _upAudLEls = [], _upAudREls = [];
    function upReadAud(){
      var L = [], R = [];
      if (Array.isArray(UP_AUDIO_FREQS)){
        var _audN = UP_AUDIO_FREQS.length; L = new Array(_audN); R = new Array(_audN); var _audK = 0;
        for (var _audi = 0; _audi < _audN; _audi++){
          var f = UP_AUDIO_FREQS[_audi];
          if (f === undefined && !(_audi in UP_AUDIO_FREQS)) continue;
          var l = _upAudLEls[_audi] || (_upAudLEls[_audi] = document.getElementById("upAudL" + f)), r = _upAudREls[_audi] || (_upAudREls[_audi] = document.getElementById("upAudR" + f));
          L[_audK] = l && l.value !== "" ? parseFloat(l.value) : NaN;
          R[_audK] = r && r.value !== "" ? parseFloat(r.value) : NaN;
          _audK++;
        }
        L.length = _audK; R.length = _audK;
      } else {
        UP_AUDIO_FREQS.forEach(function(f){
          var l = document.getElementById("upAudL" + f), r = document.getElementById("upAudR" + f);
          L.push(l && l.value !== "" ? parseFloat(l.value) : NaN);
          R.push(r && r.value !== "" ? parseFloat(r.value) : NaN);
        });
      }
      return { L: L, R: R };
    }
    _upAudCalcEl.addEventListener("click", function(){
      try{
        var a = upReadAud(), bal = upAudiogramBalance(a.L, a.R); UP.lastBalance = bal;
        var txt = "Ngưỡng trung bình L " + bal.meanL.toFixed(1) + " dB HL, R " + bal.meanR.toFixed(1) + " dB HL (chênh " + bal.diff.toFixed(1) + " dB). Cân bằng gợi ý (1/2 chênh lệch, chia đều): L " + (bal.offL >= 0 ? "+" : "") + bal.offL.toFixed(2) + " dB, R " + (bal.offR >= 0 ? "+" : "") + bal.offR.toFixed(2) + " dB — đặt trên DAC/thiết bị (app không có trim riêng từng kênh nên không tự áp trong engine).";
        if (bal.flags.length) txt += " " + bal.flags.join(" ");
        upSetInfo2("upAudInfo", txt);
      }catch(ex){ upSetInfo2("upAudInfo", "Lỗi: " + ex.message); }
    });
    _upAudSaveEl.addEventListener("click", function(){
      try{
        var a = upReadAud();
        window.localStorage.setItem("webAutoEq.audiogram.v1", JSON.stringify({ v: 1, freqs: UP_AUDIO_FREQS, L: a.L, R: a.R, savedAt: new Date().toISOString() }));
        upSetInfo2("upAudInfo", "Đã lưu audiogram vào máy này (localStorage, không gửi máy chủ). Bấm “Tính cân bằng L/R” để xem offset.");
      }catch(ex){ upSetInfo2("upAudInfo", "Không lưu được: " + ex.message); }
    });
    try{
      var savedAud = window.localStorage.getItem("webAutoEq.audiogram.v1");
      if (savedAud){
        var sa = JSON.parse(savedAud);
        if (sa && sa.L && sa.R){
          if (Array.isArray(UP_AUDIO_FREQS)){
            var _afn2 = UP_AUDIO_FREQS.length;
            for (var _afi2 = 0; _afi2 < _afn2; _afi2++){
              var f = UP_AUDIO_FREQS[_afi2];
              if (f === undefined && !(_afi2 in UP_AUDIO_FREQS)) continue;
              var l = _upAudLEls[_afi2] || (_upAudLEls[_afi2] = document.getElementById("upAudL" + f)), r = _upAudREls[_afi2] || (_upAudREls[_afi2] = document.getElementById("upAudR" + f));
              if (l && isFinite(sa.L[_afi2])) l.value = sa.L[_afi2];
              if (r && isFinite(sa.R[_afi2])) r.value = sa.R[_afi2];
            }
          } else {
            UP_AUDIO_FREQS.forEach(function(f, i){
              var l = document.getElementById("upAudL" + f), r = document.getElementById("upAudR" + f);
              if (l && isFinite(sa.L[i])) l.value = sa.L[i];
              if (r && isFinite(sa.R[i])) r.value = sa.R[i];
            });
          }
          upSetInfo2("upAudInfo", "Đã khôi phục audiogram đã lưu trên máy này.");
        }
      }
    }catch(e){}
    try{
      var savedPers = window.localStorage.getItem("webAutoEq.personalTarget.v1");
      if (savedPers){
        var sp = JSON.parse(savedPers);
        if (sp && sp.v === 1){
          var persBaseId = (typeof sp.base === "string" && sp.base !== "personal" && AE_TARGETS[sp.base]) ? sp.base : "harmanOE";
          var persBase = AE_TARGETS[persBaseId];
          var pd = sp.deltas || {};
          var persDeltas = {
            bass: up2Clamp(parseFloat(pd.bass) || 0, -6, 6),
            treble: up2Clamp(parseFloat(pd.treble) || 0, -6, 6),
            ear: up2Clamp(parseFloat(pd.ear) || 0, -4, 4)
          };
          var persKnots = [];
          var _pkSrc = Array.isArray(sp.knots) ? sp.knots : [];
          for (var _pki = 0; _pki < _pkSrc.length; _pki++){
            var k = _pkSrc[_pki];
            if (k === undefined && !(_pki in _pkSrc)) continue;
            if (k){
              var pf = parseFloat(k[0]);
              if (isFinite(pf)){
                var pg = parseFloat(k[1]);
                if (isFinite(pg) && pf >= 20 && pf <= 20000) persKnots.push([pf, pg]);
              }
            }
          }
          if (persKnots.length){
            var persBal = null;
            if (sp.balance){ var _offL = parseFloat(sp.balance.offL); if (isFinite(_offL)){ var _offR = parseFloat(sp.balance.offR); if (isFinite(_offR)) persBal = { offL: _offL, offR: _offR }; } }
            if (persBal) UP.lastBalance = persBal;
            var persBalNote = persBal ? (" Cân bằng L/R gợi ý: L " + persBal.offL.toFixed(2) + " dB, R " + persBal.offR.toFixed(2) + " dB (đặt trim trên thiết bị).") : "";
            var persBaseNote = (persBaseId === sp.base) ? "" : (typeof sp.base === "string" && sp.base !== "") ? (" Nền gốc đã lưu (" + sp.base + ") không còn hợp lệ, dùng Harman OE làm nền hiển thị; đường cong đã lưu được giữ nguyên.") : " Không lưu nền gốc hợp lệ kèm theo target, dùng Harman OE làm nền hiển thị; đường cong đã lưu được giữ nguyên.";
            AE_TARGETS.personal = { name: "Target cá nhân (Blind + kiểm thính)", rig: persBase.rig || null, base: persBaseId,
              note: "Target cá nhân suy từ Blind (bass " + persDeltas.bass.toFixed(1) + " dB, treble " + persDeltas.treble.toFixed(1) + " dB, ear " + persDeltas.ear.toFixed(1) + " dB) trên nền " + persBase.name + "." + persBalNote, knots: persKnots };
            var persSel = _upAeTargetEl;
            if (persSel && !persSel.querySelector("option[value=\"personal\"]")){
              var persOpt = document.createElement("option"); persOpt.value = "personal"; persOpt.textContent = "Target cá nhân (Blind + kiểm thính)"; persSel.appendChild(persOpt);
            }
            if (persSel) persSel.value = "personal";
            try{ if (typeof aeUpdateTarget === "function") aeUpdateTarget(); }catch(e){}
            upSetInfo2("upPersInfo", "Đã khôi phục target cá nhân đã lưu trên máy này (nền " + persBase.name + ", bass " + persDeltas.bass.toFixed(1) + " dB, treble " + persDeltas.treble.toFixed(1) + " dB, ear " + persDeltas.ear.toFixed(1) + " dB)." + persBaseNote);
          }
        }
      }
    }catch(e){}
    _upPersDeriveEl.addEventListener("click", function(){
      try{
        if (typeof blind === "undefined" || !blind.cands || !blind.cands.length) throw new Error("Chưa có ứng viên Blind nào — thêm ứng viên ở panel “Chấm điểm mù” trước.");
        if (!blind.order || !blind.order.length || !blind.ratings) throw new Error("Chưa có kết quả Blind trong phiên này — bấm “Bắt đầu chấm mù”, chấm đủ các mẫu rồi bấm “Hiện kết quả” ở panel Blind, sau đó quay lại đây.");
        var items = [];
        if (Array.isArray(blind.order)){
          var _boN = blind.order.length;
          for (var _bop = 0; _bop < _boN; _bop++){ var _boci = blind.order[_bop]; if (_boci === undefined && !(_bop in blind.order)) continue;
            var _bor = blind.ratings[_bop];
            if (!_bor) continue;
            var _boc = blind.cands[_boci];
            if (!_boc) continue;
            items.push({ name: _boc.name, rating: _bor, profile: upCandidateProfile(_boc.bands) });
          }
        } else blind.order.forEach(function(candIdx, pos){
          var rating = blind.ratings[pos];
          if (!rating) return;
          var cand = blind.cands[candIdx];
          if (!cand) return;
          items.push({ name: cand.name, rating: rating, profile: upCandidateProfile(cand.bands) });
        });
        if (items.length < 2) throw new Error("Mới chấm được " + items.length + " mẫu — cần ít nhất 2 mẫu đã chấm.");
        var pers = upPersonalFromRatings(items); UP.lastPersonal = pers;
        _upPersBassEl.value = pers.deltas.bass.toFixed(1);
        _upPersTrebleEl.value = pers.deltas.treble.toFixed(1);
        _upPersEarEl.value = pers.deltas.ear.toFixed(1);
        var txt = "Từ " + pers.n + " ứng viên Blind đã chấm: bass " + (pers.deltas.bass >= 0 ? "+" : "") + pers.deltas.bass.toFixed(2) + " dB, treble " + (pers.deltas.treble >= 0 ? "+" : "") + pers.deltas.treble.toFixed(2) + " dB, ear-gain " + (pers.deltas.ear >= 0 ? "+" : "") + pers.deltas.ear.toFixed(2) + " dB (trung bình có trọng số trừ trung bình không trọng số). Chi tiết: ";
        if (Array.isArray(items)){ var _itN = items.length; for (var _iti = 0; _iti < _itN; _iti++){ if (_iti) txt += "; "; var _it = items[_iti]; if (_it === undefined && !(_iti in items)) continue; txt += _it.name + " " + _it.rating + "/5 (bass " + _it.profile.bass.toFixed(1) + ", treble " + _it.profile.treble.toFixed(1) + ", ear " + _it.profile.ear.toFixed(1) + ")"; } } else txt += items.map(function(it){ return it.name + " " + it.rating + "/5 (bass " + it.profile.bass.toFixed(1) + ", treble " + it.profile.treble.toFixed(1) + ", ear " + it.profile.ear.toFixed(1) + ")"; }).join("; ");
        txt += ".";
        if (typeof ABX !== "undefined" && ABX.score){
          txt += " ABX: " + ABX.score.n + " lượt thử, đúng " + ABX.score.ok + " (" + (ABX.score.n ? Math.round(ABX.score.ok / ABX.score.n * 100) : 0) + "%) — chỉ ghi chú độ tin cậy, không đổi trọng số.";
          if (ABX.score.n >= 5 && ABX.score.ok / ABX.score.n < 0.5) txt += " Độ chính xác ABX dưới mức đoán mò nên target này chỉ là gợi ý, cần chấm Blind thêm.";
        }
        if (UP.lastBalance) txt += " Cân bằng L/R từ audiogram: L " + UP.lastBalance.offL.toFixed(2) + " dB, R " + UP.lastBalance.offR.toFixed(2) + " dB (lưu kèm target, đặt trim trên thiết bị).";
        upSetInfo2("upPersInfo", txt);
        var note = _upPersNoteEl;
        if (note) note.textContent = "Phương pháp đã dùng: w = điểm 1–5; lệch = trung bình có trọng số − trung bình không trọng số; giới hạn bass/treble ±3 dB, ear ±2 dB. Bấm “Tạo target cá nhân” để đăng ký target này như một target có sẵn.";
      }catch(ex){ upSetInfo2("upPersInfo", "Lỗi: " + ex.message); }
    });
    _upPersApplyEl.addEventListener("click", function(){
      try{
        if (typeof AE_TARGETS === "undefined") throw new Error("Chưa có thư viện target (AE_TARGETS).");
        var _aeTgtEl = _upAeTargetEl; var baseId = _aeTgtEl ? _aeTgtEl.value : "harmanOE";
        if (baseId === "personal"){
          var persBaseId = AE_TARGETS.personal && AE_TARGETS.personal.base;
          baseId = (typeof persBaseId === "string" && persBaseId !== "personal" && AE_TARGETS[persBaseId]) ? persBaseId : "harmanOE";
        }
        var base = AE_TARGETS[baseId]; if (!base) throw new Error("Target gốc không tồn tại: " + baseId);
        var deltas = {
          bass: up2Clamp(parseFloat(_upPersBassEl.value) || 0, -6, 6),
          treble: up2Clamp(parseFloat(_upPersTrebleEl.value) || 0, -6, 6),
          ear: up2Clamp(parseFloat(_upPersEarEl.value) || 0, -4, 4)
        };
        var knots = upPersonalKnots(base.knots, deltas);
        var balNote = UP.lastBalance ? (" Cân bằng L/R gợi ý: L " + UP.lastBalance.offL.toFixed(2) + " dB, R " + UP.lastBalance.offR.toFixed(2) + " dB (đặt trim trên thiết bị).") : "";
        AE_TARGETS.personal = { name: "Target cá nhân (Blind + kiểm thính)", rig: base.rig || null, base: baseId,
          note: "Target cá nhân suy từ Blind (bass " + deltas.bass.toFixed(1) + " dB, treble " + deltas.treble.toFixed(1) + " dB, ear " + deltas.ear.toFixed(1) + " dB) trên nền " + base.name + "." + balNote, knots: knots };
        var sel = _upAeTargetEl;
        if (sel && !sel.querySelector("option[value=\"personal\"]")){
          var opt = document.createElement("option"); opt.value = "personal"; opt.textContent = "Target cá nhân (Blind + kiểm thính)"; sel.appendChild(opt);
        }
        if (sel) sel.value = "personal";
        try{ window.localStorage.setItem("webAutoEq.personalTarget.v1", JSON.stringify({ v: 1, base: baseId, deltas: deltas, knots: knots, balance: UP.lastBalance || null, savedAt: new Date().toISOString() })); }catch(e){}
        if (typeof aeUpdateTarget === "function") aeUpdateTarget();
        upSetInfo2("upPersInfo", "Đã tạo “Target cá nhân (Blind + kiểm thính)” từ nền " + base.name + " (bass " + deltas.bass.toFixed(1) + " dB, treble " + deltas.treble.toFixed(1) + " dB, ear " + deltas.ear.toFixed(1) + " dB) và chọn làm target hiện tại — dùng được như mọi target có sẵn ở Bước 2.");
      }catch(ex){ upSetInfo2("upPersInfo", "Lỗi: " + ex.message); }
    });
    _upSelfCheck2BtnEl.addEventListener("click", function(){
      var r = upSelfCheck2();
      upSetInfo2("upPersInfo", "Tự kiểm Khối 2: " + r.pass + "/" + r.total + " PASS" + (r.msgs.length ? " — " + r.msgs.join(" | ") : " — tất cả case tổng hợp đều đạt."));
    });
  }catch(e){}
  }
})();

(function(){
"use strict";
var UP = window.UP = window.UP || {};
function up3Clamp(v, lo, hi){ if (typeof v !== "number" || typeof lo !== "number" || typeof hi !== "number" || lo !== lo || hi !== hi) return NaN; return v < lo ? lo : (v > hi ? hi : v); }
function upErbHz3(f){ if (typeof f !== "number" || !isFinite(f) || f < 0) return NaN; var _e = 24.7 * (4.37 * f / 1000 + 1); return isFinite(_e) ? _e : 24.7 * (4.37 * (f / 1000) + 1); }
function upErbWidthOct3(f){
  if (typeof f !== "number" || !isFinite(f) || f < 0) return NaN;
  var e = 24.7 * (4.37 * f / 1000 + 1), _lo = f - e / 2, lo = _lo < 10 ? 10 : _lo, hi = f + e / 2;
  var _w = Math.log(hi / lo) * 1.4426950408889634;
  if (isFinite(_w)) return _w;
  var _r = 24.7 * (4.37 / 1000 + 1 / f) / 2;
  return Math.log((1 + _r) / (1 - _r)) * 1.4426950408889634;
}
function upNormalizeRig(raw){
  var s = typeof raw === "string" ? raw : "";
  if (/(5128|type\s*4\.3|itu-t\s*p\.57|p\.57)/i.test(s)) return { code: "5128", label: "B&K 5128", confidence: "high", raw: s };
  if (/(711|60318-4|ra0045|43ag(?![\s\-]*5128))/i.test(s)) return { code: "711", label: "IEC 60318-4 (711)", confidence: "high", raw: s };
  if (s === "711" || s === "5128") return { code: s, label: s === "711" ? "IEC 60318-4 (711)" : "B&K 5128", confidence: "high", raw: s };
  return { code: "other", label: "Rig khác / chưa rõ", confidence: "low", raw: s };
}

function upExtractDate(text){
  var s = typeof text === "string" ? text : "";
  function _daysInMonth(y, mo){
    if (mo === 2) return ((y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0)) ? 29 : 28);
    return (mo === 4 || mo === 6 || mo === 9 || mo === 11) ? 30 : 31;
  }
  function _validYMD(y, mo, dd){
    return mo >= 1 && mo <= 12 && dd >= 1 && dd <= _daysInMonth(y, mo);
  }
  var _reIso = /(20\d{2}|19\d{2})-(\d{2})-(\d{2})/g, _m;
  while ((_m = _reIso.exec(s)) !== null){
    if (_validYMD(parseInt(_m[1], 10), parseInt(_m[2], 10), parseInt(_m[3], 10))) return _m[1] + "-" + _m[2] + "-" + _m[3];
  }
  var _reDmy = /(\d{1,2})\/(\d{1,2})\/(20\d{2}|19\d{2})/g, _d;
  while ((_d = _reDmy.exec(s)) !== null){
    var _dd = parseInt(_d[1], 10), _mm = parseInt(_d[2], 10), _yy = parseInt(_d[3], 10);
    if (_validYMD(_yy, _mm, _dd)){
      var _dds = ("0" + _d[1]).slice(-2), _mms = ("0" + _d[2]).slice(-2);
      return _d[3] + "-" + _mms + "-" + _dds;
    }
  }
  return null;
}
function upNormalizeMeasurement(m){
  if (!m || typeof m !== "object" || Array.isArray(m)) m = {};
  var _s = function(v){ return typeof v === "string" ? v : ""; };
  var rig = upNormalizeRig(_s(m.rig) || _s(m.rigRaw) || _s(m.rigLabel));
  var date = upExtractDate(_s(m.date) || _s(m.filename) || _s(m.source));
  return { headphone: _s(m.headphone) || _s(m.name), rig: rig.code, rigLabel: rig.label,
    rigRaw: rig.raw, source: _s(m.source), date: date, points: Array.isArray(m.points) ? m.points : [] };
}
var _upTargetRigMap = { harmanOE: "711", harmanIE: "711", ief: "711", ief2025: "711", jm1Delta711Tilt: "711", harmanOE2013: "711", harmanOE2015: "711", oratoryOptimum: "711",
    harmanIE2016: "711", harmanIE2017_1: "711", harmanIE2017_2: "711", oratoryInEar: "711",
    jm1: "5128", soundguys: "5128", diffuseField5128: "5128", diffuseField: "other", diffuseFieldKemar: "other", freeField: "other", rtings: "other",
    flat: "other", autoEqInEar: "711", crinacleHarmanOE2018: "711", diffuseField5128Tilt: "5128", harmanIE2019autoeq: "711", harmanOE2018autoeq: "711",
    hmsAutoEqInEar: "711", hmsHarmanIE2019: "711", hmsHarmanOE2018: "5128", jm1HarmanFilters: "5128", lmg5128: "5128" };
function upTargetRig(id, targets){
  var map = _upTargetRigMap;
  var _lk = function(k){ return typeof k === "string" && Object.prototype.hasOwnProperty.call(map, k) ? map[k] : null; };
  if (id === "personal" && targets && targets.personal){
    var _b = _lk(targets.personal.base);
    if (_b) return _b;
    var _pr = targets.personal.rig;
    if (_pr === "711" || _pr === "5128" || _pr === "other") return _pr;
    var _r = _lk(_pr);
    if (_r) return _r;
  }
  return _lk(id) || "other";
}
function upRigCheck(measRig, targetId, targets){
  var meas = upNormalizeRig(measRig).code;
  var tgt = upTargetRig(targetId, targets);
  var label = function(c){ return c === "711" ? "IEC 60318-4 (711)" : c === "5128" ? "B&K 5128" : "Rig khác / chưa rõ"; };
  if (meas === "other" || tgt === "other")
    return { status: "unknown", meas: meas, tgt: tgt,
      message: "Rig chưa xác định ở một phía (đo: " + label(meas) + ", target: " + label(tgt) + ") — không khẳng định được cùng rig, hãy ghi rõ rig trước khi so sánh tuyệt đối." };
  if (meas === tgt)
    return { status: "ok", meas: meas, tgt: tgt, message: "Cùng rig: " + label(meas) + " — đường đo và target so sánh được trực tiếp." };
  var sug = meas === "711" ? "harmanOE" : "jm1";
  return { status: "mismatch", meas: meas, tgt: tgt, suggestedTarget: sug,
    message: "CẢNH BÁO TRỘN RIG: đường đo rig " + label(meas) + " nhưng target rig " + label(tgt) + " — không so sánh tuyệt đối; target cùng rig gợi ý: " + sug + "." };
}

function upSolverReport(args){

  args = (args && typeof args === "object") ? args : {};
  var freqs = Array.isArray(args.freqs) ? args.freqs : [], sm = Array.isArray(args.sm) ? args.sm : [], tgt = Array.isArray(args.tgt) ? args.tgt : [], total = Array.isArray(args.total) ? args.total : [];
  var weights = Array.isArray(args.weights) ? args.weights : null;
  var sB = 0, sA = 0, cB = 0, sWB = 0, wsB = 0, sWA = 0, wsA = 0, mxB = 0, mfB = 0, mxA = 0, mfA = 0;
  var _cB = 0, _cA = 0, _cWB = 0, _cWA = 0;
  for (var i = 0; i < freqs.length; i++){
    var _fi = freqs[i], _sm = sm[i], _tg = tgt[i], _to = total[i];
    if (typeof _fi !== "number") continue;
    var eB = (typeof _tg === "number" && typeof _sm === "number") ? _tg - _sm : NaN, eA = (typeof _tg === "number" && typeof _sm === "number" && typeof _to === "number") ? _tg - (_sm + _to) : NaN;
    if (_fi > 10000) continue;
    { var _qB = eB*eB; var _kyB = _qB - _cB; var _ktB = sB + _kyB; _cB = (_ktB - sB) - _kyB; sB = _ktB; if (!(sB < Infinity)) _cB = 0; }
    { var _qA = eA*eA; var _kyA = _qA - _cA; var _ktA = sA + _kyA; _cA = (_ktA - sA) - _kyA; sA = _ktA; if (!(sA < Infinity)) _cA = 0; }
    cB++;
    if (weights){
      var wi = typeof weights[i] === "number" ? weights[i] : NaN;
      { var _qWB = wi*eB*eB; var _kyWB = _qWB - _cWB; var _ktWB = sWB + _kyWB; _cWB = (_ktWB - sWB) - _kyWB; sWB = _ktWB; if (!(sWB < Infinity)) _cWB = 0; }
      wsB += wi;
      { var _qWA = wi*eA*eA; var _kyWA = _qWA - _cWA; var _ktWA = sWA + _kyWA; _cWA = (_ktWA - sWA) - _kyWA; sWA = _ktWA; if (!(sWA < Infinity)) _cWA = 0; }
      wsA += wi;
    }
    var aB = Math.abs(eB); if (aB > mxB){ mxB = aB; mfB = _fi; }
    var aA = Math.abs(eA); if (aA > mxA){ mxA = aA; mfA = _fi; }
  }
  var deep = [];
  var _bands = Array.isArray(args.bands) ? args.bands : [];
  if (Array.isArray(_bands)){
    for (var _bi = 0; _bi < _bands.length; _bi++){
      var b = _bands[_bi];
      if (b === undefined && !(_bi in _bands)) continue;
      if (!b || typeof b.gain !== "number" || !(b.gain >= 6)) continue;
      var inGuard = false;
      var _guard = Array.isArray(args.guard) ? args.guard : [];
      if (Array.isArray(_guard)){
        for (var _gi = 0; _gi < _guard.length; _gi++){
          var g = _guard[_gi];
          if (g === undefined && !(_gi in _guard)) continue;
          if (g && typeof b.freq === "number" && typeof g.fLo === "number" && typeof g.fHi === "number" && b.freq >= g.fLo && b.freq <= g.fHi) inGuard = true;
        }
      } else _guard.forEach(function(g){ if (b.freq >= g.fLo && b.freq <= g.fHi) inGuard = true; });
      if (inGuard) deep.push({ freq: b.freq, gain: b.gain, reason: "boost >= 6 dB trong vùng guard lõm sâu của đường thô" });
    }
  } else _bands.forEach(function(b){
    if (!b || !(b.gain >= 6)) return;
    var inGuard = false;
    (args.guard || []).forEach(function(g){ if (b.freq >= g.fLo && b.freq <= g.fHi) inGuard = true; });
    if (inGuard) deep.push({ freq: b.freq, gain: b.gain, reason: "boost >= 6 dB trong vùng guard lõm sâu của đường thô" });
  });
  return { rmsBefore: cB ? Math.sqrt(sB / cB) : 0, rmsAfter: cB ? Math.sqrt(sA / cB) : 0,
    wrmsBefore: weights ? (cB ? Math.sqrt(sWB / wsB) : 0) : null, wrmsAfter: weights ? (cB ? Math.sqrt(sWA / wsA) : 0) : null,
    maxBefore: { v: mxB, f: mfB }, maxAfter: { v: mxA, f: mfA }, deepBoost: deep, clamped: Array.isArray(args.clamped) ? args.clamped : [] };
}
UP.pure3 = { normalizeRig: upNormalizeRig, extractDate: upExtractDate,
  normalizeMeasurement: upNormalizeMeasurement, targetRig: upTargetRig,
  rigCheck: upRigCheck, erbWidthOct: upErbWidthOct3, solverReport: upSolverReport };
UP.solverOpts = UP.solverOpts || { erbWeight: false, gainCap: 12, qCap: 10 };
UP.meta = UP.meta || null;
function upErbFactor(f){ return up3Clamp(0.19163891811060613 / upErbWidthOct3(f), 0.5, 1.5); }
UP.erbFactor = upErbFactor;

try{
  if (typeof aeWeight === "function" && !aeWeight._upWrapped){
    var origWeight = aeWeight;
    var wrappedWeight = function(f){
      var w = origWeight(f);
      if (UP.solverOpts && UP.solverOpts.erbWeight) w = w * upErbFactor(f);
      return w;
    };
    wrappedWeight._upWrapped = true; aeWeight = wrappedWeight;
  }
  if (typeof aeClampBand === "function" && !aeClampBand._upWrapped){
    var origClamp = aeClampBand;
    var wrappedClamp = function(b){
      var hit = origClamp(b);
      var o = UP.solverOpts || {};
      if (isFinite(o.gainCap) && o.gainCap < 12){
        if (b.gain > o.gainCap){ b.gain = o.gainCap; hit.push("GainCap"); }
        if (b.gain < -o.gainCap){ b.gain = -o.gainCap; hit.push("GainCap"); }
      }
      if (isFinite(o.qCap) && o.qCap < 10 && b.q > o.qCap){ b.q = o.qCap; hit.push("QCap"); }
      return hit;
    };
    wrappedClamp._upWrapped = true; aeClampBand = wrappedClamp;
  }
  if (typeof aeCompute === "function" && !aeCompute._upWrapped){
    var origCompute = aeCompute;
    var _upSolverInfoElW = null;
    var wrappedCompute = function(prep, targetId, adj, nB, preserve, bestOf){
      var out = origCompute(prep, targetId, adj, nB, preserve, bestOf);
      try{
        var freqs = (typeof AE !== "undefined" && AE.freqs) ? AE.freqs : [];
        var weights = null;
        if (UP.solverOpts && UP.solverOpts.erbWeight){
          weights = new Array(freqs.length);
          var _hasW = (typeof aeWeight === "function");
          for (var _wi = 0; _wi < freqs.length; _wi++){ var _fv = freqs[_wi]; if (_fv === undefined && !(_wi in freqs)) continue; weights[_wi] = _hasW ? aeWeight(_fv) : 1; }
        }
        var guard = [];
        if (typeof AE !== "undefined" && AE.rawG && AE.freqs && UP.pure1) guard = UP.pure1.guardIntervals(AE.rawG, AE.freqs);
        var clamped = [];
        var _cb = out.res.bands || [];
        if (Array.isArray(_cb)){
          var _o = UP.solverOpts || {}, _gCap = _o.gainCap, _qCap = _o.qCap;
          var _gOn = isFinite(_gCap) && _gCap < 12, _qOn = isFinite(_qCap) && _qCap < 10;
          if (_gOn || _qOn){
            for (var _ci = 0, _cn = _cb.length; _ci < _cn; _ci++){
              var b = _cb[_ci];
              if (b === undefined && !(_ci in _cb)) continue;
              if (_gOn && Math.abs(b.gain) >= _gCap - 1e-9) clamped.push({ freq: b.freq, gain: b.gain, note: "chạm cap gain " + _gCap + " dB của Khối 3" });
              if (_qOn && b.q >= _qCap - 1e-9) clamped.push({ freq: b.freq, q: b.q, note: "chạm cap Q " + _qCap + " của Khối 3" });
            }
          } else {
            for (var _cj = 0, _cm = _cb.length; _cj < _cm; _cj++){
              var _b2 = _cb[_cj];
              if (_b2 === undefined && !(_cj in _cb)) continue;
              if (_b2 === null || _b2 === undefined){ if (isFinite(_gCap)) _b2.gain; else if (isFinite(_qCap)) _b2.q; }
            }
          }
        } else _cb.forEach(function(b){
          var o = UP.solverOpts || {};
          if (isFinite(o.gainCap) && Math.abs(b.gain) >= o.gainCap - 1e-9 && o.gainCap < 12) clamped.push({ freq: b.freq, gain: b.gain, note: "chạm cap gain " + o.gainCap + " dB của Khối 3" });
          if (isFinite(o.qCap) && b.q >= o.qCap - 1e-9 && o.qCap < 10) clamped.push({ freq: b.freq, q: b.q, note: "chạm cap Q " + o.qCap + " của Khối 3" });
        });
        var rep = upSolverReport({ freqs: freqs, sm: prep.sm, tgt: out.tgtG, total: out.res.total,
          weights: weights, bands: out.res.bands, guard: guard, clamped: clamped });
        var rig = null;
        if (typeof AE !== "undefined"){
          var tgts = (typeof AE_TARGETS !== "undefined") ? AE_TARGETS : null;
          rig = upRigCheck(AE.rig, targetId, tgts);
        }
        UP.lastSolverReport = { report: rep, rig: rig, targetId: targetId };
        out.upReport = rep; out.upRig = rig;
        var el = _upSolverInfoElW || (_upSolverInfoElW = document.getElementById("upSolverInfo"));
        if (el){
          var txt = "RMS trước " + rep.rmsBefore.toFixed(2) + " dB → sau " + rep.rmsAfter.toFixed(2) + " dB; lỗi lớn nhất trước " + rep.maxBefore.v.toFixed(2) + " dB @" + Math.round(rep.maxBefore.f) + " Hz → sau " + rep.maxAfter.v.toFixed(2) + " dB @" + Math.round(rep.maxAfter.f) + " Hz.";
          if (rep.wrmsBefore !== null) txt += " RMS trọng số ERB: trước " + rep.wrmsBefore.toFixed(2) + " dB → sau " + rep.wrmsAfter.toFixed(2) + " dB.";
          if (rep.deepBoost.length){ var _dbTxt; if (Array.isArray(rep.deepBoost)){ _dbTxt = ""; var _dbN = rep.deepBoost.length, _dbFirst = true; for (var _dbi = 0; _dbi < _dbN; _dbi++){ var _db = rep.deepBoost[_dbi]; if (_db === undefined && !(_dbi in rep.deepBoost)){ if (!_dbFirst) _dbTxt += "; "; _dbFirst = false; continue; } if (!_dbFirst) _dbTxt += "; "; _dbFirst = false; _dbTxt += "+" + _db.gain.toFixed(1) + " dB @" + Math.round(_db.freq) + " Hz"; } } else _dbTxt = rep.deepBoost.map(function(d){ return "+" + d.gain.toFixed(1) + " dB @" + Math.round(d.freq) + " Hz"; }).join("; "); txt += " PHẠT BOOST SÂU: " + _dbTxt + "."; }
          if (rep.clamped.length) txt += " Band chạm cap Khối 3: " + rep.clamped.length + " band.";
          if (rig) txt += " Rig: " + rig.message;
          el.textContent = txt;
        }
      }catch(e){}
      return out;
    };
    wrappedCompute._upWrapped = true; aeCompute = wrappedCompute;
  }
}catch(e){}

function upSelfCheck3(){
  var pass = 0, total = 0, msgs = [], _c;
  function ck(name, cond, detail){ total++; if (cond) pass++; else msgs.push(name + " FAIL: " + detail); }
  try{

    var _nrA = upNormalizeRig("GRAS RA0045"), _nrB = upNormalizeRig("B&K 5128"), _nrC = upNormalizeRig("squiglink crinacle");
    var _dA = upExtractDate("đo ngày 2026-10-28"), _dB = upExtractDate("28/10/2026");
    var _trOE = upTargetRig("harmanOE"), _trJm = upTargetRig("jm1");
    var _rcA = upRigCheck("5128", "harmanOE"), _rcB = upRigCheck("711", "harmanOE");
    var _nm = upNormalizeMeasurement({ headphone: "HD 600", rig: "GRAS 711", source: "oratory1990 2026-10-28", points: [[1000, 80]] });
    _c = _nrA.code === "711"; ck("rig 711 từ RA0045", _c, _c ? "" : JSON.stringify(_nrA));
    _c = _nrB.code === "5128"; ck("rig 5128", _c, _c ? "" : JSON.stringify(_nrB));
    _c = _nrC.code === "other"; ck("rig không đoán từ Squig", _c, _c ? "" : JSON.stringify(_nrC));
    _c = _dA === "2026-10-28"; ck("ngày ISO", _c, _c ? "" : String(_dA));
    _c = _dB === "2026-10-28"; ck("ngày DD/MM/YYYY", _c, _c ? "" : String(_dB));
    _c = _trOE === "711" && _trJm === "5128"; ck("target rig harmanOE=711, jm1=5128", _c, _c ? "" : _trOE + "/" + _trJm);
    _c = _rcA.status === "mismatch" && _rcA.suggestedTarget === "jm1"; ck("phát hiện trộn rig", _c, _c ? "" : JSON.stringify(_rcA));
    _c = _rcB.status === "ok"; ck("cùng rig OK", _c, _c ? "" : JSON.stringify(_rcB));
    var rep = upSolverReport({ freqs: [100, 1000, 5000], sm: [0, 2, 0], tgt: [0, 0, 0], total: [0, -1, 0],
      weights: [1, 1, 1], bands: [{ freq: 3000, gain: 8, q: 1 }], guard: [{ fLo: 2500, fHi: 3500 }] });
    _c = Math.abs(rep.rmsBefore - Math.sqrt(4 / 3)) < 1e-9 && Math.abs(rep.rmsAfter - Math.sqrt(1 / 3)) < 1e-9; ck("báo cáo RMS trước/sau", _c, _c ? "" : JSON.stringify(rep));
    _c = rep.maxBefore.v === 2 && rep.maxAfter.v === 1; ck("báo cáo lỗi lớn nhất", _c, _c ? "" : JSON.stringify(rep.maxBefore) + "/" + JSON.stringify(rep.maxAfter));
    _c = rep.deepBoost.length === 1; ck("phạt boost sâu", _c, _c ? "" : JSON.stringify(rep.deepBoost));
    _c = _nm.rig === "711" && _nm.date === "2026-10-28" && _nm.headphone === "HD 600"; ck("chuẩn hoá measurement", _c, _c ? "" : JSON.stringify(_nm));
  }catch(e){ msgs.push("exception: " + e.message); }
  return { pass: pass, total: total, msgs: msgs };
}

UP.selfCheck3 = upSelfCheck3;
if (typeof document !== "undefined"){
  try{
    var panel = document.createElement("div");
    panel.className = "panel";
    panel.innerHTML = "<h2>Nâng cấp 3 — Kho đo 5128/711 chuẩn hoá + solver có trọng số</h2>"
      + "<p class=\"note\">Metadata rig được chuẩn hoá về 711 / 5128 / chưa rõ, kèm nguồn và ngày đo khi có. Solver: trọng số ERB (tuỳ chọn), cap gain/Q chỉ siết thêm, phạt boost sâu được báo cáo — không chặn cứng luồng tự động có sẵn, nhưng mọi lần chạy trộn rig đều bị gắn cờ trong báo cáo.</p>"
      + "<div style=\"display:flex;flex-wrap:wrap;gap:8px\"><button class=\"btn small\" id=\"upRigCheckBtn\">Kiểm tra rig đường đo vs target hiện tại</button>"
      + "<button class=\"btn small\" id=\"upRigSuggestBtn\">Chuyển sang target cùng rig gợi ý</button></div>"
      + "<div class=\"kv\" style=\"margin-top:6px\"><span>Rig / metadata</span><b id=\"upRigInfo\">Chưa kiểm tra rig.</b></div>"
      + "<div style=\"margin-top:10px\"><label class=\"flabel\">Nguồn đo</label><input class=\"numin\" id=\"upMetaSource\" type=\"text\" placeholder=\"vd: oratory1990 / file import\" style=\"width:100%\" />"
      + "<div style=\"display:flex;flex-wrap:wrap;gap:12px;margin-top:8px\">"
      + "<label>Ngày đo <input class=\"numin\" id=\"upMetaDate\" type=\"date\" /></label>"
      + "<label>Rig <select class=\"aesel\" id=\"upMetaRig\"><option value=\"auto\">Tự nhận diện từ nguồn</option><option value=\"711\">IEC 60318-4 (711)</option><option value=\"5128\">B&K 5128</option><option value=\"other\">Rig khác / chưa rõ</option></select></label></div>"
      + "<div style=\"display:flex;flex-wrap:wrap;gap:8px;margin-top:8px\"><button class=\"btn small\" id=\"upMetaSave\">Lưu metadata cho đường đo hiện tại</button></div></div>"
      + "<div style=\"margin-top:12px\"><label class=\"flabel\" for=\"upMeasFile\">Import đường đo kèm metadata chuẩn hoá (.txt/.csv)</label><input type=\"file\" id=\"upMeasFile\" accept=\".txt,.csv\" />"
      + "<div style=\"display:flex;flex-wrap:wrap;gap:8px;margin-top:8px\"><button class=\"btn small\" id=\"upMeasImport\">Import + chuẩn hoá metadata</button></div></div>"
      + "<h3 style=\"margin:14px 0 6px\">Tuỳ chọn solver (áp cho lần chạy AutoEQ tiếp theo)</h3>"
      + "<div><label><input type=\"checkbox\" id=\"upErbWeightToggle\" /> Trọng số ERB (nhân trọng số tri giác với hệ số ERB, kẹp 0,5–1,5)</label></div>"
      + "<div style=\"display:flex;flex-wrap:wrap;gap:12px;margin-top:8px\">"
      + "<label>Cap gain (dB, ≤ 12) <input class=\"numin\" id=\"upGainCap\" type=\"number\" min=\"1\" max=\"12\" step=\"0.5\" value=\"12\" style=\"width:90px\" /></label>"
      + "<label>Cap Q (≤ 10) <input class=\"numin\" id=\"upQCap\" type=\"number\" min=\"0.5\" max=\"10\" step=\"0.5\" value=\"10\" style=\"width:90px\" /></label></div>"
      + "<div style=\"display:flex;flex-wrap:wrap;gap:8px;margin-top:8px\"><button class=\"btn small\" id=\"upSolverOptsApply\">Áp dụng tuỳ chọn solver</button>"
      + "<button class=\"btn small\" id=\"upSelfCheck3Btn\">Tự kiểm Khối 3 (case tổng hợp)</button></div>"
      + "<div class=\"kv\" style=\"margin-top:6px\"><span>Báo cáo solver (lần chạy gần nhất)</span><b id=\"upSolverInfo\">Chưa chạy AutoEQ sau khi nâng cấp.</b></div>";
    var panels = document.querySelectorAll(".panel"), anchor3 = null;
    for (var pi = 0; pi < panels.length; pi++){
      var h = panels[pi].querySelector("h2");
      if (h && h.textContent.indexOf("Nâng cấp 2") === 0){ anchor3 = panels[pi]; break; }
    }
    if (anchor3 && anchor3.parentNode) anchor3.parentNode.insertBefore(panel, anchor3.nextSibling);
    else { var aeP = document.getElementById("aePanel"); if (aeP && aeP.parentNode) aeP.parentNode.insertBefore(panel, aeP.nextSibling); else document.body.appendChild(panel); }
    var _upRigCheckBtnEl = document.getElementById("upRigCheckBtn"), _upRigSuggestBtnEl = document.getElementById("upRigSuggestBtn"), _upRigInfoEl = document.getElementById("upRigInfo"), _upMetaSourceEl = document.getElementById("upMetaSource"), _upMetaDateEl = document.getElementById("upMetaDate"), _upMetaRigEl = document.getElementById("upMetaRig"), _upMetaSaveEl = document.getElementById("upMetaSave"), _upMeasFileEl = document.getElementById("upMeasFile"), _upMeasImportEl = document.getElementById("upMeasImport"), _upErbWeightToggleEl = document.getElementById("upErbWeightToggle"), _upGainCapEl = document.getElementById("upGainCap"), _upQCapEl = document.getElementById("upQCap"), _upSolverOptsApplyEl = document.getElementById("upSolverOptsApply"), _upSelfCheck3BtnEl = document.getElementById("upSelfCheck3Btn"), _upSolverInfoEl = document.getElementById("upSolverInfo"), _upAeTargetEl = document.getElementById("aeTarget");
    function upSetInfo3(id, txt){ var el = id === "upRigInfo" ? _upRigInfoEl : id === "upSolverInfo" ? _upSolverInfoEl : document.getElementById(id); if (el) el.textContent = txt; }
    function upCurrentRigText(){
      if (typeof AE === "undefined" || !AE.name) return "Chưa có đường đo — chọn tai nghe ở Bước 1 trước.";
      var _aeTgtEl = _upAeTargetEl; var tgtId = _aeTgtEl ? _aeTgtEl.value : "harmanOE";
      var tgts = (typeof AE_TARGETS !== "undefined") ? AE_TARGETS : null;
      var rc = upRigCheck(AE.rig, tgtId, tgts);
      var meta = UP.meta ? (" Nguồn: " + (UP.meta.source || "—") + "; ngày đo: " + (UP.meta.date || "—") + ".") : "";
      return "Đo: " + AE.name + " · rig " + upNormalizeRig(AE.rig).label + " · target " + tgtId + " (rig " + (rc.tgt === "711" ? "IEC 60318-4 (711)" : rc.tgt === "5128" ? "B&K 5128" : "chưa rõ") + "). " + rc.message + meta;
    }
    _upRigCheckBtnEl.addEventListener("click", function(){
      upSetInfo3("upRigInfo", upCurrentRigText());
    });
    _upRigSuggestBtnEl.addEventListener("click", function(){
      try{
        if (typeof AE === "undefined" || !AE.rig) throw new Error("Chưa có đường đo.");
        var _aeTgtEl = _upAeTargetEl; var tgtId = _aeTgtEl ? _aeTgtEl.value : "harmanOE";
        var rc = upRigCheck(AE.rig, tgtId, (typeof AE_TARGETS !== "undefined") ? AE_TARGETS : null);
        if (rc.status !== "mismatch"){ upSetInfo3("upRigInfo", "Không cần đổi: " + rc.message); return; }
        var sel = _upAeTargetEl;
        if (sel){ sel.value = rc.suggestedTarget; if (typeof aeUpdateTarget === "function") aeUpdateTarget(); }
        upSetInfo3("upRigInfo", "Đã chuyển target sang " + rc.suggestedTarget + " (cùng rig với đường đo). " + upCurrentRigText());
      }catch(ex){ upSetInfo3("upRigInfo", "Lỗi: " + ex.message); }
    });
    _upMetaSaveEl.addEventListener("click", function(){
      var rigSel = _upMetaRigEl.value;
      var src = _upMetaSourceEl.value || "";
      var rig = rigSel === "auto" ? upNormalizeRig(src).code : rigSel;
      UP.meta = { source: src, date: _upMetaDateEl.value || upExtractDate(src), rig: rig };
      if (typeof AE !== "undefined") AE.meta = UP.meta;
      upSetInfo3("upRigInfo", "Đã lưu metadata: nguồn “" + (src || "—") + "”, rig " + upNormalizeRig(rig).label + ", ngày đo " + (UP.meta.date || "—") + ". Metadata này đi kèm đường đo hiện tại (không ghi đè lên kho gốc).");
    });
    _upMeasImportEl.addEventListener("click", function(){
      var _upMeasEl = _upMeasFileEl; var _upFiles = _upMeasEl.files; var f = _upFiles && _upFiles[0];
      if (!f){ upSetInfo3("upRigInfo", "Chưa chọn file đo."); return; }
      var rd = new FileReader();
      rd.onload = function(){
        try{
          var parsed = (typeof aeParseMeasurement === "function") ? aeParseMeasurement(String(rd.result || "")) : null;
          if (!parsed) throw new Error("Không có parser đo (aeParseMeasurement).");
          var rigSel = _upMetaRigEl.value;
          var src = _upMetaSourceEl.value || ("File import: " + f.name);
          var _fn = f.name, _hn;
          if (typeof _fn === "string"){ var _ft = _fn.slice(-4).toLowerCase(); _hn = (_ft === ".csv" || _ft === ".txt") ? _fn.slice(0, -4) : _fn; }
          else _hn = _fn.replace(/\.(csv|txt)$/i, "");
          var nm = upNormalizeMeasurement({ headphone: _hn, rig: rigSel === "auto" ? src : rigSel, source: src, date: _upMetaDateEl.value || "", filename: f.name, points: parsed.points });
          UP.meta = { source: nm.source, date: nm.date, rig: nm.rig };
          if (typeof aeSetMeasurement === "function") aeSetMeasurement(nm.points, nm.headphone + " (rig " + nm.rigLabel + (nm.date ? ", " + nm.date : "") + ")", nm.rig, nm.source);
          upSetInfo3("upRigInfo", "Đã import " + nm.points.length + " điểm: rig " + nm.rigLabel + ", nguồn “" + nm.source + "”, ngày đo " + (nm.date || "— (không có trong file/nguồn)") + ".");
        }catch(ex){ upSetInfo3("upRigInfo", "Lỗi import: " + ex.message); }
      };
      rd.onerror = function(){ upSetInfo3("upRigInfo", "Không đọc được file đã chọn."); };
      rd.readAsText(f);
    });
    _upSolverOptsApplyEl.addEventListener("click", function(){
      var g = parseFloat(_upGainCapEl.value);
      var q = parseFloat(_upQCapEl.value);
      UP.solverOpts = {
        erbWeight: !!_upErbWeightToggleEl.checked,
        gainCap: isFinite(g) ? up3Clamp(g, 1, 12) : 12,
        qCap: isFinite(q) ? up3Clamp(q, 0.5, 10) : 10
      };
      upSetInfo3("upSolverInfo", "Đã áp tuỳ chọn solver: trọng số ERB " + (UP.solverOpts.erbWeight ? "BẬT" : "tắt") + ", cap gain " + UP.solverOpts.gainCap + " dB, cap Q " + UP.solverOpts.qCap + " (chỉ siết thêm so với giới hạn an toàn gốc). Chạy lại AutoEQ để xem báo cáo mới.");
    });
    _upSelfCheck3BtnEl.addEventListener("click", function(){
      var r = upSelfCheck3();
      upSetInfo3("upSolverInfo", "Tự kiểm Khối 3: " + r.pass + "/" + r.total + " PASS" + (r.msgs.length ? " — " + r.msgs.join(" | ") : " — tất cả case tổng hợp đều đạt."));
    });
  }catch(e){}
  }
})();

(function(){
"use strict";
var UP = window.UP = window.UP || {};
UP.pure4 = UP.pure4 || {};
var rbjOrig = rbjCoeffs;

function upIsBiquadStable(c){
  if (!c || typeof c.b0!=="number" || typeof c.b1!=="number" || typeof c.b2!=="number" || typeof c.a1!=="number" || typeof c.a2!=="number" || !isFinite(c.b0) || !isFinite(c.b1) || !isFinite(c.b2) || !isFinite(c.a1) || !isFinite(c.a2)) return false;
  return Math.abs(c.a2) < 1.0 - 1e-12 && Math.abs(c.a1) < (1.0 + c.a2) - 1e-12;
}

function upBiquadPhaseRad(c, f, fs){
  if (!c || typeof c.b0!=="number" || typeof c.b1!=="number" || typeof c.b2!=="number" || typeof c.a1!=="number" || typeof c.a2!=="number" || typeof f!=="number" || typeof fs!=="number") return NaN;
  var w = 2 * Math.PI * f / fs, cw = Math.cos(w), sw = Math.sin(w), c2 = 2*cw*cw-1, s2 = 2*sw*cw;
  var nr = c.b0 + c.b1 * cw + c.b2 * c2, ni = -(c.b1 * sw + c.b2 * s2);
  var dr = 1 + c.a1 * cw + c.a2 * c2, di = -(c.a1 * sw + c.a2 * s2);
  return Math.atan2(ni, nr) - Math.atan2(di, dr);
}
function upAnalogPeakingMagDb(f0, gainDb, Q, f){
  if (typeof f0 !== "number" || typeof gainDb !== "number" || typeof Q !== "number" || typeof f !== "number") return NaN;
  if (!(f > 0) || !(f0 > 0)) return 0;
  var A = Math.exp(gainDb * 0.05756462732485115);
  var x = (f / f0 - f0 / f) * Q;
  var mag2 = (x * x + A * A) / (x * x + 1 / (A * A));
  var _r = 4.3429448190325175 * Math.log(mag2);
  if (isFinite(_r)) return _r;
  if (Q !== Q || gainDb !== gainDb) return NaN;
  var _la = gainDb * 0.05756462732485115, _u = Math.log(f) - Math.log(f0), _au = Math.abs(_u);
  if (_u === 0 && !isFinite(Q)) return NaN;
  var _lx = (Q === 0 || _u === 0) ? -Infinity : Math.log(Math.abs(Q)) + (_au > 20 ? _au : Math.log(2 * Math.sinh(_au)));
  if (_lx === Infinity && isFinite(_la)) return 0;
  var _lse = function(a, b){ var m = Math.max(a, b); if (m === -Infinity || m === Infinity) return m; return m + Math.log(Math.exp(a - m) + Math.exp(b - m)); };
  return 4.3429448190325175 * (_lse(2 * _lx, 2 * _la) - _lse(2 * _lx, -2 * _la));
}
function upDecrampedPeakingCoeffs(freq, gainDb, Q, fs){
  var ID = { b0: 1, b1: 0, b2: 0, a1: 0, a2: 0 };
  if (typeof freq !== "number" || typeof gainDb !== "number" || typeof Q !== "number" || typeof fs !== "number" || !isFinite(freq) || !isFinite(gainDb) || !isFinite(Q) || !isFinite(fs) || fs <= 0) return ID;
  if (Math.abs(gainDb) < 1e-9) return ID;
  freq = Math.max(10, Math.min(freq, 0.495 * fs));
  Q = Math.max(0.1, Math.min(Q, 40));
  var w0 = 2 * Math.PI * freq / fs, G = Math.exp(gainDb * 0.1151292546497023);
  var rp = Math.exp(-w0 / (2 * Q * Math.sqrt(G)));
  var wp = w0 * Math.sqrt(Math.max(0, 1 - 1 / (4 * Q * Q * G)));
  var rz = Math.exp(-w0 * Math.sqrt(G) / (2 * Q));
  var wz = w0 * Math.sqrt(Math.max(0, 1 - G / (4 * Q * Q)));
  var a1 = -2 * rp * Math.cos(wp), a2 = rp * rp;
  var d1 = -2 * rz * Math.cos(wz), d2 = rz * rz;
  var cw = Math.cos(w0), c2 = 2*cw*cw-1, sw = Math.sin(w0), s2 = 2*sw*cw;
  var nr = 1 + d1 * cw + d2 * c2, ni = -(d1 * sw + d2 * s2);
  var dr = 1 + a1 * cw + a2 * c2, di = -(a1 * sw + a2 * s2);
  var mag = Math.sqrt((nr * nr + ni * ni) / Math.max(1e-18, dr * dr + di * di));
  if (!(mag > 0) || !isFinite(mag)) return rbjOrig("peaking", freq, gainDb, Q, fs);
  var k = G / mag;
  var c = { b0: k, b1: k * d1, b2: k * d2, a1: a1, a2: a2 };
  if (!upIsBiquadStable(c)) return rbjOrig("peaking", freq, gainDb, Q, fs);
  return c;
}
UP.pure4.upIsBiquadStable = upIsBiquadStable;
UP.pure4.upAnalogPeakingMagDb = upAnalogPeakingMagDb;
UP.pure4.upBiquadPhaseRad = upBiquadPhaseRad;
UP.pure4.upDecrampedPeakingCoeffs = upDecrampedPeakingCoeffs;
UP.upIsBiquadStable = upIsBiquadStable;

var decrampOn = false;
UP.setDecramp = function(on){
  decrampOn = !!on;
  try { if (typeof BAND_CC !== "undefined") BAND_CC.length = 0; } catch (e) {}

  try { if (typeof GRID_TOT !== "undefined") GRID_TOT = {}; } catch (e) {}
  try { if (typeof updateAll === "function" && typeof bands !== "undefined" && bands.length) updateAll(true); } catch (e) {}
};
try {
  rbjCoeffs = function(type, freq, gainDb, Q, fs, slopeS){
    if (decrampOn && type === "peaking" && freq > 6000)
      return upDecrampedPeakingCoeffs(freq, gainDb, Q, fs);
    return rbjOrig(type, freq, gainDb, Q, fs, slopeS);
  };
} catch (e) {}

function upSelfCheck4(){
  var pass = 0, total = 0, msgs = [];
  function ck(name, cond, detail){ total++; if (cond) pass++; else msgs.push(name + (detail ? " (" + detail + ")" : "")); }
  var FS = 48000;
  try {
    var types = ["peaking","lowshelf","highshelf","lowpass","highpass","bandpass","notch","allpass"];
    ck("đủ 8 họ lọc", types.every(function(ty){ var c = rbjCoeffs(ty, 1000, 3, 1, FS); return c && isFinite(c.b0 + c.a2); }));
    var cn = rbjCoeffs("notch", 1000, 0, 4, FS);
    var _cnMag = biquadMagDb(cn, 1000, FS);
    var _c = (_cnMag <= -100); ck("notch triệt sâu tại fc", _c, _c ? "" : _cnMag.toFixed(1) + " dB");
    ck("notch trong suốt ngoài dải", Math.abs(biquadMagDb(cn, 100, FS)) < 0.05 && Math.abs(biquadMagDb(cn, 10000, FS)) < 0.05);
    var ca = rbjCoeffs("allpass", 1000, 0, 2, FS), mx = 0;
    var _apF = [50, 500, 1000, 5000, 15000]; for (var _api = 0; _api < _apF.length; _api++){ mx = Math.max(mx, Math.abs(biquadMagDb(ca, _apF[_api], FS))); }
    _c = (mx < 1e-11); ck("allpass phẳng tuyệt đối", _c, _c ? "" : "max " + mx.toExponential(1) + " dB");
    ck("allpass pha -180 độ tại fc", Math.abs(upBiquadPhaseRad(ca, 1000, FS) + Math.PI) < 1e-9);
    var clp = rbjCoeffs("lowpass", 1000, 0, 0.7071, FS), chp = rbjCoeffs("highpass", 1000, 0, 0.7071, FS);
    var _clpMag = biquadMagDb(clp, 4000, FS), _chpMag = biquadMagDb(chp, 250, FS);
    _c = (Math.abs(biquadMagDb(clp, 1000, FS) + 3.01) < 0.05 && Math.abs(_clpMag + 24) < 0.6); ck("lowpass -3.01 dB tại fc, ~-24 dB tại 4 kHz", _c,
       _c ? "" : _clpMag.toFixed(2) + " dB");
    _c = (Math.abs(biquadMagDb(chp, 1000, FS) + 3.01) < 0.05 && Math.abs(_chpMag + 24) < 0.6); ck("highpass -3.01 dB tại fc, ~-24 dB tại 250 Hz", _c,
       _c ? "" : _chpMag.toFixed(2) + " dB");

    var _rmsRefCache = [];
    function rmsErr(c, f0, g, q){
      var _hit = null, _ci;
      for (_ci = 0; _ci < _rmsRefCache.length; _ci++){
        var _ce = _rmsRefCache[_ci];
        if (_ce.f0 === f0 && _ce.g === g && _ce.q === q){ _hit = _ce; break; }
      }
      if (!_hit){
        var _gf = new Array(61), _gr = new Array(61);
        for (var _gi = 0; _gi <= 60; _gi++){ var _f = 14000 * Math.exp(_gi * 0.005944582398978873); _gf[_gi] = _f; _gr[_gi] = upAnalogPeakingMagDb(f0, g, q, _f); }
        _hit = { f0: f0, g: g, q: q, gf: _gf, gr: _gr };
        _rmsRefCache.push(_hit);
      }
      var s = 0, n = 0;
      for (var i = 0; i <= 60; i++){ var e = biquadMagDb(c, _hit.gf[i], FS) - _hit.gr[i]; s += e * e; n++; }
      return Math.sqrt(s / n);
    }
    var eStd = rmsErr(rbjCoeffs("peaking", 14000, 8, 1.5, FS), 14000, 8, 1.5);
    var eDec = rmsErr(upDecrampedPeakingCoeffs(14000, 8, 1.5, FS), 14000, 8, 1.5);
    _c = (eDec <= 0.6 * eStd); ck("decramped giảm sai số sườn trên >= 40%", _c, _c ? "" : "RBJ " + eStd.toFixed(3) + " -> decramped " + eDec.toFixed(3) + " dB RMS");
    var bad = 0;

    var _juryGainFree = {}, _juryProbeA = {};
    var _juryTys = ["lowpass","highpass","bandpass","notch","allpass"];
    for (var _jyi = 0; _jyi < _juryTys.length; _jyi++){ var _ty = _juryTys[_jyi];
      var _a = rbjCoeffs(_ty, 1000, -12, 0.5, FS), _b = rbjCoeffs(_ty, 1000, 12, 0.5, FS);
      _juryGainFree[_ty] = (_a.b0 === _b.b0 && _a.b1 === _b.b1 && _a.b2 === _b.b2 && _a.a1 === _b.a1 && _a.a2 === _b.a2);
      _juryProbeA[_ty] = _a;
    }
    var _juryFcs = [20, 100, 1000, 16000, 20000], _juryQs = [0.5, 10];
    for (var _jti = 0; _jti < types.length; _jti++){ var ty = types[_jti];
      var _gf = _juryGainFree[ty];
      for (var _jfi = 0; _jfi < _juryFcs.length; _jfi++){ var fc = _juryFcs[_jfi]; for (var _jqi = 0; _jqi < _juryQs.length; _jqi++){ var q = _juryQs[_jqi];
        if (_gf){
          var _c = (fc === 1000 && q === 0.5) ? _juryProbeA[ty] : rbjCoeffs(ty, fc, -12, q, FS);
          if (!upIsBiquadStable(_c)) bad += 2;
        } else {
          if (!upIsBiquadStable(rbjCoeffs(ty, fc, -12, q, FS))) bad++;
          if (!upIsBiquadStable(rbjCoeffs(ty, fc, 12, q, FS))) bad++;
        }
      } }
    }
    _c = (bad === 0); ck("Jury: lưới cực đoan 8 họ lọc đều ổn định", _c, _c ? "" : bad + " bộ mất ổn định");
    ck("Jury: cực ngoài vòng tròn bị bắt", upIsBiquadStable({ b0: 1, b1: 0, b2: 0, a1: -2.1, a2: 1.05 }) === false);
    ck("decramped identity khi gain = 0", (function(){ var c = upDecrampedPeakingCoeffs(14000, 0, 1.5, FS); return c.b0 === 1 && c.b1 === 0 && c.a2 === 0; })());
  } catch (e) { msgs.push("exception: " + e.message); }
  return { pass: pass, total: total, msgs: msgs };
}
UP.selfCheck4 = upSelfCheck4;

if (typeof document !== "undefined"){
  try {
    var panel = document.createElement("div");
    panel.className = "panel";
    panel.id = "upBiquadPanel";
    panel.innerHTML = "<h2>Nâng cấp 4 — Decramped Biquad 8 họ lọc &amp; Jury Stability Guard</h2>"
      + "<p class=\"note\">rbjCoeffs đã mở rộng đủ 8 họ lọc (thêm Low/High/Band Pass, Notch, All Pass) và shelf có độ dốc S. Bộ lọc peaking khớp cực/zero tương tự (matched-z) khử méo nén băng thông gần Nyquist: sai số sườn trên 14–20 kHz giảm mạnh so với RBJ song tuyến tính, đo thực tế trong tự kiểm.</p>"
      + "<label style=\"display:block;margin:6px 0\"><input type=\"checkbox\" id=\"upDecrampToggle\"> Dùng Biquad bù méo Nyquist (Decramped) cho các band Peaking &gt; 6 kHz</label>"
      + "<p class=\"note\">Mặc định tắt để giữ nguyên parity Worker và mọi kết quả hiện tại. Khi bật, hệ số được tính lại ngay; kiểm chứng parity Worker giả định công tắc đang tắt.</p>"
      + "<div class=\"row\"><button class=\"btn\" id=\"upSelfCheck4Btn\">Tự kiểm Khối 4</button>"
      + "<span class=\"note\" id=\"upBiquadInfo\">Chưa chạy tự kiểm.</span></div>";
    var anchor = document.getElementById("aePanel");
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(panel, anchor.nextSibling);
    else document.body.appendChild(panel);
    var _upDecrampToggleEl = document.getElementById("upDecrampToggle"), _upSelfCheck4BtnEl = document.getElementById("upSelfCheck4Btn"), _upBiquadInfoEl = document.getElementById("upBiquadInfo");
    var tg = _upDecrampToggleEl;
    if (tg) tg.addEventListener("change", function(){ UP.setDecramp(tg.checked); });
    var btn = _upSelfCheck4BtnEl;
    if (btn) btn.addEventListener("click", function(){
      var r = upSelfCheck4(), el = _upBiquadInfoEl;
      if (el) el.textContent = "Tự kiểm Khối 4: " + r.pass + "/" + r.total + " PASS" + (r.msgs.length ? " — " + r.msgs.join(" | ") : " — tất cả đạt.");
    });
  } catch (e) {}
}
})();

(function(){
"use strict";
var UP = window.UP = window.UP || {};
UP.pure5 = UP.pure5 || {};
var AF03 = [0.532,0.506,0.480,0.455,0.432,0.409,0.387,0.367,0.349,0.330,0.315,0.301,0.288,0.276,0.267,0.259,0.253,0.250,0.246,0.244,0.243,0.243,0.243,0.242,0.242,0.245,0.254,0.271,0.301];
var LU03 = [-31.6,-27.2,-23.0,-19.1,-15.9,-13.0,-10.3,-8.1,-6.2,-4.5,-3.1,-2.0,-1.1,-0.4,0.0,0.3,0.5,0.0,-2.7,-4.1,-1.0,1.7,2.5,1.2,-2.1,-7.1,-11.2,-10.7,-3.1];
var TF03 = [78.5,68.7,59.5,51.1,44.0,37.5,31.5,26.5,22.1,17.9,14.4,11.4,8.6,6.2,4.4,3.0,2.2,2.4,3.5,1.7,-1.3,-4.2,-6.0,-5.4,-1.5,6.0,12.6,13.9,12.3];

var ISO03_POW = [];
for (var _iso03I = 0; _iso03I < AF03.length; _iso03I++){
  ISO03_POW[_iso03I] = Math.pow(0.4*Math.pow(10, (TF03[_iso03I]+LU03[_iso03I])/10 - 9), AF03[_iso03I]);
}
function iso2003SplIdx(i, phon){
  if (typeof i !== "number" || typeof phon !== "number") return NaN;
  var af = AF03[i], lu = LU03[i], tf = TF03[i];
  var Af = 4.47e-3*(Math.exp(phon*0.05756462732485115) - 1.15) + ISO03_POW[i];
  if (!(Af > 0) || !isFinite(Af)) Af = 1e-12;
  return (4.3429448190325175/af)*Math.log(Af) - lu + 94;
}
function iso2003SplIdxX(i, X){
  if (typeof i !== "number" || typeof X !== "number") return NaN;
  var af = AF03[i], lu = LU03[i];
  var Af = 4.47e-3*(X - 1.15) + ISO03_POW[i];
  if (!(Af > 0) || !isFinite(Af)) Af = 1e-12;
  return (4.3429448190325175/af)*Math.log(Af) - lu + 94;
}

var ISO_LOG_SPAN_R03 = [];
for (var _iso03k = 0; _iso03k < ISO_FREQS.length - 1; _iso03k++) ISO_LOG_SPAN_R03[_iso03k] = Math.log(ISO_FREQS[_iso03k+1]/ISO_FREQS[_iso03k]);

function iso2003Spl(phon, f){
  if (!isFinite(phon)) phon = 80; if (!isFinite(f)) f = 1000;
  phon = Math.max(0, Math.min(90, phon));
  f = Math.max(ISO_FREQS[0], Math.min(ISO_FREQS[ISO_FREQS.length-1], f));
  var fi = 0;
  { var _lo = 0, _hi = ISO_FREQS.length - 1;
    while (_lo < _hi){ var _m = (_lo + _hi) >> 1; if (ISO_FREQS[_m] < f) _lo = _m + 1; else _hi = _m; }
    fi = _lo - 1; if (fi < 0) fi = 0; if (fi > ISO_FREQS.length - 2) fi = ISO_FREQS.length - 2; }
  var ft = Math.log(f/ISO_FREQS[fi])/ISO_LOG_SPAN_R03[fi];

  var _Xm = 4.47e-3*(Math.exp(phon*0.05756462732485115) - 1.15);
  var _Af;
  if (ft === 0){
    _Af = _Xm + ISO03_POW[fi]; if (!(_Af > 0) || !isFinite(_Af)) _Af = 1e-12;
    return (4.3429448190325175/AF03[fi])*Math.log(_Af) - LU03[fi] + 94;
  }
  if (ft === 1){
    _Af = _Xm + ISO03_POW[fi+1]; if (!(_Af > 0) || !isFinite(_Af)) _Af = 1e-12;
    return (4.3429448190325175/AF03[fi+1])*Math.log(_Af) - LU03[fi+1] + 94;
  }
  _Af = _Xm + ISO03_POW[fi]; if (!(_Af > 0) || !isFinite(_Af)) _Af = 1e-12;
  var _s0 = ((4.3429448190325175/AF03[fi])*Math.log(_Af) - LU03[fi] + 94)*(1-ft);
  _Af = _Xm + ISO03_POW[fi+1]; if (!(_Af > 0) || !isFinite(_Af)) _Af = 1e-12;
  return _s0 + ((4.3429448190325175/AF03[fi+1])*Math.log(_Af) - LU03[fi+1] + 94)*ft;
}
UP.pure5.ISO_2003 = { AF: AF03, LU: LU03, TF: TF03 };
UP.pure5.iso2003SplIdx = iso2003SplIdx;
UP.pure5.iso2003Spl = iso2003Spl;
UP.pure5.isoDeltaDb = function(phon, f){ return isoSpl(phon, f) - iso2003Spl(phon, f); };

function upSelfCheck5(){
  var pass = 0, total = 0, msgs = [], _c;
  function ck(name, cond, detail){ total++; if (cond) pass++; else msgs.push(name + (detail ? " (" + detail + ")" : "")); }
  try {
    var maxA = 0;
    var _pA = [2.4, 10, 20, 40, 60, 80, 90]; for (var _ai = 0; _ai < 7; _ai++){ var _ap = _pA[_ai]; maxA = Math.max(maxA, Math.abs(isoSpl(_ap, 1000) - _ap)); }
    _c = maxA < 1e-12; ck("neo 1 kHz bằng 0 tuyệt đối", _c, _c ? "" : "max " + maxA.toExponential(1) + " dB");
    var maxT = 0, _x24 = Math.exp(2.4 * 0.06907755278982138);
    for (var i = 0; i < 29; i++) maxT = Math.max(maxT, Math.abs(isoSplIdxX(i, _x24) - ISO_TF[i]));
    _c = maxT < 1e-12; ck("ngưỡng 2.4 phon khớp cột Tf 29/29", _c, _c ? "" : "max " + maxT.toExponential(1) + " dB");
    var _s20a = isoSpl(20, 20), _s20b = isoSpl(60, 20), _s20c = isoSpl(80, 20);
    _c = Math.abs(_s20a - 89.54) <= 0.02 && Math.abs(_s20b - 109.37) <= 0.02 && Math.abs(_s20c - 118.86) <= 0.02; ck("điểm chuẩn 20 Hz", _c,
       _c ? "" : _s20a.toFixed(2) + "/" + _s20b.toFixed(2) + "/" + _s20c.toFixed(2));
    var _c50 = isoCompDb(60, 80, 50);
    _c = Math.abs(Math.abs(_c50) - 8.12) <= 0.02; ck("độ bù 50 Hz = +8.12 dB", _c, _c ? "" : _c50.toFixed(3));
    var _c100 = isoCompDb(60, 80, 100);
    _c = Math.abs(Math.abs(_c100) - 6.04) <= 0.02; ck("độ bù 100 Hz = +6.04 dB", _c, _c ? "" : _c100.toFixed(3));
    var maxR = 0, _pR = [10, 20, 40, 60, 80], _xPh = new Array(5);
    for (var _xi = 0; _xi < 5; _xi++) _xPh[_xi] = Math.exp(_pR[_xi] * 0.06907755278982138);
    for (var j = 0; j < 29; j++) for (var pi = 0; pi < 5; pi++){ var _rp = _pR[pi]; maxR = Math.max(maxR, Math.abs(isoPhonIdx(j, isoSplIdxX(j, _xPh[pi])) - _rp)); }
    _c = maxR < 1e-10; ck("khứ hồi Công thức (1)<->(2)", _c, _c ? "" : "max " + maxR.toExponential(1) + " phon");
    if (typeof loudGainsFor === "function" && typeof loudFitError === "function"){
      var fe = loudFitError(loudGainsFor(60, 80, 48000), 60, 80, 48000);
      _c = fe.rms <= 0.50 && fe.max <= 1.10; ck("ngân hàng 6-section khớp contour 2023", _c, _c ? "" : "RMS " + fe.rms.toFixed(3) + " · max " + fe.max.toFixed(3) + " dB");
    } else ck("ngân hàng 6-section khớp contour 2023", false, "thiếu loudGainsFor/loudFitError");
    ck("cảnh báo hiệu lực dưới 20 phon", isoValidityCheck(10, 1000).length > 0 && isoValidityCheck(60, 1000) === "");
  } catch (e) { msgs.push("exception: " + e.message); }
  return { pass: pass, total: total, msgs: msgs };
}
UP.selfCheck5 = upSelfCheck5;

if (typeof document !== "undefined"){
  try {
    var panel = document.createElement("div");
    panel.className = "panel";
    panel.id = "upIso2023Panel";
    panel.innerHTML = "<h2>Nâng cấp 5 — Chuẩn quốc tế ISO 226:2023(E) đầy đủ (Công thức 1 &amp; 2 + đối chiếu 2023 vs 2003)</h2>"
      + "<p class=\"note\">Toàn bộ mô-đun đẳng âm đã chuyển sang ISO 226:2023(E): Table 1 chính thức (α<sub>f</sub> tại 1 kHz = 0,300), Công thức (1) Mục 4.1 phon → SPL và Công thức (2) Mục 4.2 SPL → phon. Hệ 2003 cũ được giữ lại trong khối này chỉ để đối chiếu độ lệch.</p>"
      + "<div class=\"frow3\">"
      + "<div><label class=\"flabel\" for=\"upIsoF\">Tần số (Hz)</label><input class=\"numin\" id=\"upIsoF\" type=\"number\" min=\"20\" max=\"12500\" step=\"1\" value=\"50\"></div>"
      + "<div><label class=\"flabel\" for=\"upIsoPhon\">Mức độ to (phon)</label><input class=\"numin\" id=\"upIsoPhon\" type=\"number\" min=\"0\" max=\"90\" step=\"1\" value=\"60\"></div>"
      + "<div><label class=\"flabel\" for=\"upIsoSpl\">Mức áp suất (dB SPL)</label><input class=\"numin\" id=\"upIsoSpl\" type=\"number\" step=\"0.1\" value=\"89.93\"></div>"
      + "</div>"
      + "<div class=\"row\"><button class=\"btn\" id=\"upIsoCalcBtn\">Tra cứu 2 chiều</button>"
      + "<button class=\"btn\" id=\"upSelfCheck5Btn\">Tự kiểm Khối 5</button></div>"
      + "<p class=\"note\" id=\"upIsoInfo\">Nhập tần số + phon để tính SPL, hoặc tần số + SPL để tính phon; kết quả kèm độ lệch so với ISO 226:2003.</p>";
    var anchor = document.getElementById("upBiquadPanel") || document.getElementById("aePanel");
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(panel, anchor.nextSibling);
    else document.body.appendChild(panel);
    var _upIsoFEl = document.getElementById("upIsoF"), _upIsoPhonEl = document.getElementById("upIsoPhon"), _upIsoSplEl = document.getElementById("upIsoSpl"), _upIsoInfoEl = document.getElementById("upIsoInfo"), _upIsoCalcBtnEl = document.getElementById("upIsoCalcBtn"), _upSelfCheck5BtnEl = document.getElementById("upSelfCheck5Btn");
    var calc = _upIsoCalcBtnEl;
    if (calc) calc.addEventListener("click", function(){
      var f = parseFloat(_upIsoFEl.value);
      var phonEl = _upIsoPhonEl, splEl = _upIsoSplEl;
      var info = _upIsoInfoEl;
      var out = "";
      if (isFinite(f)){
        if (document.activeElement === splEl || !isFinite(parseFloat(phonEl.value))){
          var spl = parseFloat(splEl.value);
          if (isFinite(spl)) out = "SPL " + spl.toFixed(2) + " dB tại " + f + " Hz → " + isoPhonFromSpl(spl, f).toFixed(2) + " phon (ISO 226:2023).";
        } else {
          var phon = parseFloat(phonEl.value);
          if (isFinite(phon)){
            var s23 = isoSpl(phon, f), s03 = iso2003Spl(phon, f);
            out = phon + " phon tại " + f + " Hz → " + s23.toFixed(2) + " dB SPL (2023) · " + s03.toFixed(2) + " dB SPL (2003) · lệch " + (s23 - s03 >= 0 ? "+" : "") + (s23 - s03).toFixed(2) + " dB.";
            var warn = isoValidityCheck(phon, f);
            if (warn) out += " Lưu ý: " + warn;
          }
        }
      }
      if (info) info.textContent = out || "Số liệu chưa hợp lệ.";
    });
    var btn = _upSelfCheck5BtnEl;
    if (btn) btn.addEventListener("click", function(){
      var r = upSelfCheck5(), el = _upIsoInfoEl;
      if (el) el.textContent = "Tự kiểm Khối 5: " + r.pass + "/" + r.total + " PASS" + (r.msgs.length ? " — " + r.msgs.join(" | ") : " — tất cả đạt.");
    });
  } catch (e) {}
}
})();

(function(){
"use strict";
var UP = window.UP = window.UP || {};
UP.pure6 = UP.pure6 || {};
var HARMAN_IE_13_DEFAULTS = {
  f1_bassHz: 203.1, g1_bassDb: 10.00, q1_bassQ: 0.51,
  f2_lowMidHz: 372.8, g2_lowMidDb: 1.50, q2_lowMidQ: 0.83,
  f3_earGainHz: 3286.5, g3_earGainDb: 11.94, q3_earGainQ: 0.89,
  f4_couplerHz: 8600.0, g4_couplerDb: 6.31, q4_couplerQ: 1.00,
  g5_airShelfDb: -1.40
};
var H13_BOUNDS = {
  f1_bassHz: [60, 300], g1_bassDb: [-6, 15], q1_bassQ: [0.35, 1.40],
  f2_lowMidHz: [200, 800], g2_lowMidDb: [-6, 6], q2_lowMidQ: [0.40, 2.50],
  f3_earGainHz: [2200, 4600], g3_earGainDb: [0, 20], q3_earGainQ: [0.40, 2.50],
  f4_couplerHz: [6500, 13000], g4_couplerDb: [-6, 16], q4_couplerQ: [0.50, 4.00],
  g5_airShelfDb: [-12, 6]
};
var H13_KEYS = Object.keys(HARMAN_IE_13_DEFAULTS);
var H13_BND = []; for (var _h13bi = 0; _h13bi < H13_KEYS.length; _h13bi++) H13_BND[_h13bi] = H13_BOUNDS[H13_KEYS[_h13bi]];
function h13ClampParams(p){

  if (p){
    var _ok = true;
    if (H13_KEYS.length === 13 && H13_KEYS[0] === "f1_bassHz" && H13_KEYS[12] === "g5_airShelfDb"){
      var _v,_b; _ok = (_v=p.f1_bassHz,_b=H13_BND[0],typeof _v==="number"&&isFinite(_v)&&!(_v<_b[0]||_v>_b[1])) && (_v=p.g1_bassDb,_b=H13_BND[1],typeof _v==="number"&&isFinite(_v)&&!(_v<_b[0]||_v>_b[1])) && (_v=p.q1_bassQ,_b=H13_BND[2],typeof _v==="number"&&isFinite(_v)&&!(_v<_b[0]||_v>_b[1])) && (_v=p.f2_lowMidHz,_b=H13_BND[3],typeof _v==="number"&&isFinite(_v)&&!(_v<_b[0]||_v>_b[1])) && (_v=p.g2_lowMidDb,_b=H13_BND[4],typeof _v==="number"&&isFinite(_v)&&!(_v<_b[0]||_v>_b[1])) && (_v=p.q2_lowMidQ,_b=H13_BND[5],typeof _v==="number"&&isFinite(_v)&&!(_v<_b[0]||_v>_b[1])) && (_v=p.f3_earGainHz,_b=H13_BND[6],typeof _v==="number"&&isFinite(_v)&&!(_v<_b[0]||_v>_b[1])) && (_v=p.g3_earGainDb,_b=H13_BND[7],typeof _v==="number"&&isFinite(_v)&&!(_v<_b[0]||_v>_b[1])) && (_v=p.q3_earGainQ,_b=H13_BND[8],typeof _v==="number"&&isFinite(_v)&&!(_v<_b[0]||_v>_b[1])) && (_v=p.f4_couplerHz,_b=H13_BND[9],typeof _v==="number"&&isFinite(_v)&&!(_v<_b[0]||_v>_b[1])) && (_v=p.g4_couplerDb,_b=H13_BND[10],typeof _v==="number"&&isFinite(_v)&&!(_v<_b[0]||_v>_b[1])) && (_v=p.q4_couplerQ,_b=H13_BND[11],typeof _v==="number"&&isFinite(_v)&&!(_v<_b[0]||_v>_b[1])) && (_v=p.g5_airShelfDb,_b=H13_BND[12],typeof _v==="number"&&isFinite(_v)&&!(_v<_b[0]||_v>_b[1]));
    } else {
      for (var _ci2 = 0; _ci2 < H13_KEYS.length; _ci2++){
        var _k = H13_KEYS[_ci2], _v2 = p[_k], _b2 = H13_BOUNDS[_k];
        if (typeof _v2 !== "number" || !isFinite(_v2) || _v2 < _b2[0] || _v2 > _b2[1]){ _ok = false; break; }
      }
    }
    if (_ok) return p;
  }
  var out = {};

  if (H13_KEYS.length === 13 && H13_KEYS[0] === "f1_bassHz" && H13_KEYS[12] === "g5_airShelfDb"){
    if (p){
      for (var _ki = 0; _ki < 13; _ki++){
        var k = H13_KEYS[_ki];
        var _pv = p[k];
        var v = (typeof _pv === "number" && isFinite(_pv)) ? _pv : HARMAN_IE_13_DEFAULTS[k];
        var b = H13_BND[_ki];
        var _b0=b[0],_b1=b[1],_r=(_b0>_b1||_b0!==_b0||_b1!==_b1)?Math.max(_b0,Math.min(_b1,v)):(v<_b0?_b0:(v>_b1?_b1:v)); out[k]=(_r===0&&_b0===0&&1/_b0>0)?0:_r;
      }
    } else {
      for (var _kj = 0; _kj < 13; _kj++){
        var k2 = H13_KEYS[_kj];
        var b2 = H13_BND[_kj];
        var _d2=HARMAN_IE_13_DEFAULTS[k2],_b20=b2[0],_b21=b2[1],_r2=(_b20>_b21||_b20!==_b20||_b21!==_b21)?Math.max(_b20,Math.min(_b21,_d2)):(_d2<_b20?_b20:(_d2>_b21?_b21:_d2)); out[k2]=(_r2===0&&_b20===0&&1/_b20>0)?0:_r2;
      }
    }
  } else if (p){
    for (var _ki2 = 0; _ki2 < H13_KEYS.length; _ki2++){
      var k3 = H13_KEYS[_ki2];
      var _pv2 = p[k3];
      var v2 = (typeof _pv2 === "number" && isFinite(_pv2)) ? _pv2 : HARMAN_IE_13_DEFAULTS[k3];
      var b3 = H13_BOUNDS[k3];
      var _b30=b3[0],_b31=b3[1],_r3=(_b30>_b31||_b30!==_b30||_b31!==_b31)?Math.max(_b30,Math.min(_b31,v2)):(v2<_b30?_b30:(v2>_b31?_b31:v2)); out[k3]=(_r3===0&&_b30===0&&1/_b30>0)?0:_r3;
    }
  } else {
    for (var _kj2 = 0; _kj2 < H13_KEYS.length; _kj2++){
      var k4 = H13_KEYS[_kj2];
      var b4 = H13_BOUNDS[k4];
      var _d4=HARMAN_IE_13_DEFAULTS[k4],_b40=b4[0],_b41=b4[1],_r4=(_b40>_b41||_b40!==_b40||_b41!==_b41)?Math.max(_b40,Math.min(_b41,_d4)):(_d4<_b40?_b40:(_d4>_b41?_b41:_d4)); out[k4]=(_r4===0&&_b40===0&&1/_b40>0)?0:_r4;
    }
  }
  return out;
}
function harmanIe13Sections(p){
  var q = h13ClampParams(p);
  return [
    { type: "lowshelf",  freq: q.f1_bassHz,    gain: q.g1_bassDb,    q: q.q1_bassQ },
    { type: "peaking",   freq: q.f2_lowMidHz,  gain: q.g2_lowMidDb,  q: q.q2_lowMidQ },
    { type: "peaking",   freq: q.f3_earGainHz, gain: q.g3_earGainDb, q: q.q3_earGainQ },
    { type: "peaking",   freq: q.f4_couplerHz, gain: q.g4_couplerDb, q: q.q4_couplerQ },
    { type: "highshelf", freq: 11000.0,        gain: q.g5_airShelfDb, q: 0.707 }
  ];
}
function h13RawAt(p, f, fs){
  fs = (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : 48000;
  var secs = harmanIe13Sections(p), s = 0;
  for (var i = 0; i < secs.length; i++)
    s += biquadMagDb(rbjCoeffs(secs[i].type, secs[i].freq, secs[i].gain, secs[i].q, fs), f, fs);
  return s;
}
function harmanIe13EvalAt(p, f, fs){
  fs = fs || 48000;
  if (typeof f !== "number" || typeof fs !== "number") return NaN;

  var _q = h13ClampParams(p), s = 0, b = 0;
  var _w = 2*Math.PI*f/fs, _cw = Math.cos(_w), _sw = Math.sin(_w);
  var _cw2 = 2*_cw*_cw - 1, _sw2 = 2*_sw*_cw;
  var _wB = 2*Math.PI*1000/fs, _cwB = Math.cos(_wB), _swB = Math.sin(_wB);
  var _cw2B = 2*_cwB*_cwB - 1, _sw2B = 2*_swB*_cwB;
  { var cc = rbjCoeffs("lowshelf", _q.f1_bassHz, _q.g1_bassDb, _q.q1_bassQ, fs);
    var _nr = cc.b0 + cc.b1*_cw + cc.b2*_cw2, _ni = -(cc.b1*_sw + cc.b2*_sw2);
    var _dr = 1 + cc.a1*_cw + cc.a2*_cw2, _di = -(cc.a1*_sw + cc.a2*_sw2);
    s += Math.log(Math.max(1e-18,(_nr*_nr+_ni*_ni)/Math.max(1e-24,(_dr*_dr+_di*_di))))*4.342944819032518;
    var _nrB = cc.b0 + cc.b1*_cwB + cc.b2*_cw2B, _niB = -(cc.b1*_swB + cc.b2*_sw2B);
    var _drB = 1 + cc.a1*_cwB + cc.a2*_cw2B, _diB = -(cc.a1*_swB + cc.a2*_sw2B);
    b += Math.log(Math.max(1e-18,(_nrB*_nrB+_niB*_niB)/Math.max(1e-24,(_drB*_drB+_diB*_diB))))*4.342944819032518; }
  { var cc = rbjCoeffs("peaking", _q.f2_lowMidHz, _q.g2_lowMidDb, _q.q2_lowMidQ, fs);
    var _nr = cc.b0 + cc.b1*_cw + cc.b2*_cw2, _ni = -(cc.b1*_sw + cc.b2*_sw2);
    var _dr = 1 + cc.a1*_cw + cc.a2*_cw2, _di = -(cc.a1*_sw + cc.a2*_sw2);
    s += Math.log(Math.max(1e-18,(_nr*_nr+_ni*_ni)/Math.max(1e-24,(_dr*_dr+_di*_di))))*4.342944819032518;
    var _nrB = cc.b0 + cc.b1*_cwB + cc.b2*_cw2B, _niB = -(cc.b1*_swB + cc.b2*_sw2B);
    var _drB = 1 + cc.a1*_cwB + cc.a2*_cw2B, _diB = -(cc.a1*_swB + cc.a2*_sw2B);
    b += Math.log(Math.max(1e-18,(_nrB*_nrB+_niB*_niB)/Math.max(1e-24,(_drB*_drB+_diB*_diB))))*4.342944819032518; }
  { var cc = rbjCoeffs("peaking", _q.f3_earGainHz, _q.g3_earGainDb, _q.q3_earGainQ, fs);
    var _nr = cc.b0 + cc.b1*_cw + cc.b2*_cw2, _ni = -(cc.b1*_sw + cc.b2*_sw2);
    var _dr = 1 + cc.a1*_cw + cc.a2*_cw2, _di = -(cc.a1*_sw + cc.a2*_sw2);
    s += Math.log(Math.max(1e-18,(_nr*_nr+_ni*_ni)/Math.max(1e-24,(_dr*_dr+_di*_di))))*4.342944819032518;
    var _nrB = cc.b0 + cc.b1*_cwB + cc.b2*_cw2B, _niB = -(cc.b1*_swB + cc.b2*_sw2B);
    var _drB = 1 + cc.a1*_cwB + cc.a2*_cw2B, _diB = -(cc.a1*_swB + cc.a2*_sw2B);
    b += Math.log(Math.max(1e-18,(_nrB*_nrB+_niB*_niB)/Math.max(1e-24,(_drB*_drB+_diB*_diB))))*4.342944819032518; }
  { var cc = rbjCoeffs("peaking", _q.f4_couplerHz, _q.g4_couplerDb, _q.q4_couplerQ, fs);
    var _nr = cc.b0 + cc.b1*_cw + cc.b2*_cw2, _ni = -(cc.b1*_sw + cc.b2*_sw2);
    var _dr = 1 + cc.a1*_cw + cc.a2*_cw2, _di = -(cc.a1*_sw + cc.a2*_sw2);
    s += Math.log(Math.max(1e-18,(_nr*_nr+_ni*_ni)/Math.max(1e-24,(_dr*_dr+_di*_di))))*4.342944819032518;
    var _nrB = cc.b0 + cc.b1*_cwB + cc.b2*_cw2B, _niB = -(cc.b1*_swB + cc.b2*_sw2B);
    var _drB = 1 + cc.a1*_cwB + cc.a2*_cw2B, _diB = -(cc.a1*_swB + cc.a2*_sw2B);
    b += Math.log(Math.max(1e-18,(_nrB*_nrB+_niB*_niB)/Math.max(1e-24,(_drB*_drB+_diB*_diB))))*4.342944819032518; }
  { var cc = rbjCoeffs("highshelf", 11000.0, _q.g5_airShelfDb, 0.707, fs);
    var _nr = cc.b0 + cc.b1*_cw + cc.b2*_cw2, _ni = -(cc.b1*_sw + cc.b2*_sw2);
    var _dr = 1 + cc.a1*_cw + cc.a2*_cw2, _di = -(cc.a1*_sw + cc.a2*_sw2);
    s += Math.log(Math.max(1e-18,(_nr*_nr+_ni*_ni)/Math.max(1e-24,(_dr*_dr+_di*_di))))*4.342944819032518;
    var _nrB = cc.b0 + cc.b1*_cwB + cc.b2*_cw2B, _niB = -(cc.b1*_swB + cc.b2*_sw2B);
    var _drB = 1 + cc.a1*_cwB + cc.a2*_cw2B, _diB = -(cc.a1*_swB + cc.a2*_sw2B);
    b += Math.log(Math.max(1e-18,(_nrB*_nrB+_niB*_niB)/Math.max(1e-24,(_drB*_drB+_diB*_diB))))*4.342944819032518; }
  return s - b;
}
var _h13GridLastF = null, _h13GridLastE = null;
function harmanIe13EvalGrid(p, freqs, fs){
  if (!Array.isArray(freqs) && !(ArrayBuffer.isView(freqs) && !(freqs instanceof DataView))) throw new TypeError("harmanIe13EvalGrid: freqs phai la mang so");
  fs = (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : 48000;

  var _q = h13ClampParams(p), i, base = 0;
  var _f1 = _q.f1_bassHz, _g1 = _q.g1_bassDb, _q1 = _q.q1_bassQ;
  var _f2 = _q.f2_lowMidHz, _g2 = _q.g2_lowMidDb, _q2 = _q.q2_lowMidQ;
  var _f3 = _q.f3_earGainHz, _g3 = _q.g3_earGainDb, _q3 = _q.q3_earGainQ;
  var _f4 = _q.f4_couplerHz, _g4 = _q.g4_couplerDb, _q4 = _q.q4_couplerQ;
  var _g5 = _q.g5_airShelfDb;
  var _wB = 2*Math.PI*1000/fs, _cwB = Math.cos(_wB), _swB = Math.sin(_wB);
  var _cw2B = 2*_cwB*_cwB - 1, _sw2B = 2*_swB*_cwB;
  var _nc = 5;
  var _b0 = new Float64Array(_nc), _b1 = new Float64Array(_nc), _b2 = new Float64Array(_nc), _a1 = new Float64Array(_nc), _a2 = new Float64Array(_nc);
  { var _cB = rbjCoeffs("lowshelf", _f1, _g1, _q1, fs); _b0[0] = _cB.b0; _b1[0] = _cB.b1; _b2[0] = _cB.b2; _a1[0] = _cB.a1; _a2[0] = _cB.a2;
    var _nrB = _cB.b0 + _cB.b1*_cwB + _cB.b2*_cw2B, _niB = -(_cB.b1*_swB + _cB.b2*_sw2B);
    var _drB = 1 + _cB.a1*_cwB + _cB.a2*_cw2B, _diB = -(_cB.a1*_swB + _cB.a2*_sw2B);
    base += Math.log(Math.max(1e-18,(_nrB*_nrB+_niB*_niB)/Math.max(1e-24,(_drB*_drB+_diB*_diB))))*4.342944819032518; }
  { var _cB = rbjCoeffs("peaking", _f2, _g2, _q2, fs); _b0[1] = _cB.b0; _b1[1] = _cB.b1; _b2[1] = _cB.b2; _a1[1] = _cB.a1; _a2[1] = _cB.a2;
    var _nrB = _cB.b0 + _cB.b1*_cwB + _cB.b2*_cw2B, _niB = -(_cB.b1*_swB + _cB.b2*_sw2B);
    var _drB = 1 + _cB.a1*_cwB + _cB.a2*_cw2B, _diB = -(_cB.a1*_swB + _cB.a2*_sw2B);
    base += Math.log(Math.max(1e-18,(_nrB*_nrB+_niB*_niB)/Math.max(1e-24,(_drB*_drB+_diB*_diB))))*4.342944819032518; }
  { var _cB = rbjCoeffs("peaking", _f3, _g3, _q3, fs); _b0[2] = _cB.b0; _b1[2] = _cB.b1; _b2[2] = _cB.b2; _a1[2] = _cB.a1; _a2[2] = _cB.a2;
    var _nrB = _cB.b0 + _cB.b1*_cwB + _cB.b2*_cw2B, _niB = -(_cB.b1*_swB + _cB.b2*_sw2B);
    var _drB = 1 + _cB.a1*_cwB + _cB.a2*_cw2B, _diB = -(_cB.a1*_swB + _cB.a2*_sw2B);
    base += Math.log(Math.max(1e-18,(_nrB*_nrB+_niB*_niB)/Math.max(1e-24,(_drB*_drB+_diB*_diB))))*4.342944819032518; }
  { var _cB = rbjCoeffs("peaking", _f4, _g4, _q4, fs); _b0[3] = _cB.b0; _b1[3] = _cB.b1; _b2[3] = _cB.b2; _a1[3] = _cB.a1; _a2[3] = _cB.a2;
    var _nrB = _cB.b0 + _cB.b1*_cwB + _cB.b2*_cw2B, _niB = -(_cB.b1*_swB + _cB.b2*_sw2B);
    var _drB = 1 + _cB.a1*_cwB + _cB.a2*_cw2B, _diB = -(_cB.a1*_swB + _cB.a2*_sw2B);
    base += Math.log(Math.max(1e-18,(_nrB*_nrB+_niB*_niB)/Math.max(1e-24,(_drB*_drB+_diB*_diB))))*4.342944819032518; }
  { var _cB = rbjCoeffs("highshelf", 11000.0, _g5, 0.707, fs); _b0[4] = _cB.b0; _b1[4] = _cB.b1; _b2[4] = _cB.b2; _a1[4] = _cB.a1; _a2[4] = _cB.a2;
    var _nrB = _cB.b0 + _cB.b1*_cwB + _cB.b2*_cw2B, _niB = -(_cB.b1*_swB + _cB.b2*_sw2B);
    var _drB = 1 + _cB.a1*_cwB + _cB.a2*_cw2B, _diB = -(_cB.a1*_swB + _cB.a2*_sw2B);
    base += Math.log(Math.max(1e-18,(_nrB*_nrB+_niB*_niB)/Math.max(1e-24,(_drB*_drB+_diB*_diB))))*4.342944819032518; }

  var _b0m2 = new Float64Array(_nc), _2b2 = new Float64Array(_nc), _1ma2 = new Float64Array(_nc), _2a2 = new Float64Array(_nc), _fin = true;
  for (var _fj = 0; _fj < _nc; _fj++){
    _b0m2[_fj] = _b0[_fj] - _b2[_fj]; _2b2[_fj] = 2*_b2[_fj]; _1ma2[_fj] = 1 - _a2[_fj]; _2a2[_fj] = 2*_a2[_fj];
    if (!isFinite(_b0[_fj] + _b1[_fj] + _b2[_fj] + _a1[_fj] + _a2[_fj]) || !isFinite(_b0m2[_fj] + _2b2[_fj] + _1ma2[_fj] + _2a2[_fj])) _fin = false;
  }
  var out = new Array(freqs.length);
  if (_fin){

  var _sb10 = _b1[0], _s2b20 = _2b2[0], _sa10 = _a1[0], _s2a20 = _2a2[0], _sb0m20 = _b0m2[0], _s1ma20 = _1ma2[0];
  var _sb11 = _b1[1], _s2b21 = _2b2[1], _sa11 = _a1[1], _s2a21 = _2a2[1], _sb0m21 = _b0m2[1], _s1ma21 = _1ma2[1];
  var _sb12 = _b1[2], _s2b22 = _2b2[2], _sa12 = _a1[2], _s2a22 = _2a2[2], _sb0m22 = _b0m2[2], _s1ma22 = _1ma2[2];
  var _sb13 = _b1[3], _s2b23 = _2b2[3], _sa13 = _a1[3], _s2a23 = _2a2[3], _sb0m23 = _b0m2[3], _s1ma23 = _1ma2[3];
  var _sb14 = _b1[4], _s2b24 = _2b2[4], _sa14 = _a1[4], _s2a24 = _2a2[4], _sb0m24 = _b0m2[4], _s1ma24 = _1ma2[4];
    var _gt = null, _gb = null, _gEntry = null;
    if (Array.isArray(freqs) && freqs === _h13GridLastF){
      _gEntry = _h13GridLastE;
      if (_gEntry && _gEntry.cw){
        if (_gEntry.fs === fs && _gEntry.n === freqs.length){
          _gt = _gEntry;
          for (var _gi = 0; _gi < _gEntry.n; _gi++){ if (freqs[_gi] !== _gEntry.fr[_gi]){ _gt = null; break; } }
        }
        if (!_gt) _gb = { fs: fs, n: freqs.length, fr: new Array(freqs.length), cw: new Float64Array(freqs.length), sw: new Float64Array(freqs.length) };
      } else if (_gEntry && _gEntry.warm){
        var _gDense = true;
        for (var _gi2 = 0; _gi2 < freqs.length; _gi2++){ var _gf = freqs[_gi2]; if ((_gf === undefined && !(_gi2 in freqs)) || _gf !== _gf){ _gDense = false; break; } }
        if (_gDense) _gb = { fs: fs, n: freqs.length, fr: new Array(freqs.length), cw: new Float64Array(freqs.length), sw: new Float64Array(freqs.length) };
        else _h13GridLastE = { off: 1 };
      }
    }
    for (i = 0; i < freqs.length; i++){
      if (!(i in freqs)) continue;
      var f = freqs[i];
      var _cw, _sw;
      if (_gt){ _cw = _gt.cw[i]; _sw = _gt.sw[i]; }
      else { var _w = 2*Math.PI*f/fs; _cw = Math.cos(_w); _sw = Math.sin(_w); if (_gb){ _gb.fr[i] = f; _gb.cw[i] = _cw; _gb.sw[i] = _sw; } }
      var s = 0;
      { var _tb = _sb10 + _s2b20*_cw, _ta = _sa10 + _s2a20*_cw;
        var _nr = _sb0m20 + _cw*_tb, _ni = -(_sw*_tb);
        var _dr = _s1ma20 + _cw*_ta, _di = -(_sw*_ta);
        s += Math.log(Math.max(1e-18,(_nr*_nr+_ni*_ni)/Math.max(1e-24,(_dr*_dr+_di*_di))))*4.342944819032518; }
      { var _tb = _sb11 + _s2b21*_cw, _ta = _sa11 + _s2a21*_cw;
        var _nr = _sb0m21 + _cw*_tb, _ni = -(_sw*_tb);
        var _dr = _s1ma21 + _cw*_ta, _di = -(_sw*_ta);
        s += Math.log(Math.max(1e-18,(_nr*_nr+_ni*_ni)/Math.max(1e-24,(_dr*_dr+_di*_di))))*4.342944819032518; }
      { var _tb = _sb12 + _s2b22*_cw, _ta = _sa12 + _s2a22*_cw;
        var _nr = _sb0m22 + _cw*_tb, _ni = -(_sw*_tb);
        var _dr = _s1ma22 + _cw*_ta, _di = -(_sw*_ta);
        s += Math.log(Math.max(1e-18,(_nr*_nr+_ni*_ni)/Math.max(1e-24,(_dr*_dr+_di*_di))))*4.342944819032518; }
      { var _tb = _sb13 + _s2b23*_cw, _ta = _sa13 + _s2a23*_cw;
        var _nr = _sb0m23 + _cw*_tb, _ni = -(_sw*_tb);
        var _dr = _s1ma23 + _cw*_ta, _di = -(_sw*_ta);
        s += Math.log(Math.max(1e-18,(_nr*_nr+_ni*_ni)/Math.max(1e-24,(_dr*_dr+_di*_di))))*4.342944819032518; }
      { var _tb = _sb14 + _s2b24*_cw, _ta = _sa14 + _s2a24*_cw;
        var _nr = _sb0m24 + _cw*_tb, _ni = -(_sw*_tb);
        var _dr = _s1ma24 + _cw*_ta, _di = -(_sw*_ta);
        s += Math.log(Math.max(1e-18,(_nr*_nr+_ni*_ni)/Math.max(1e-24,(_dr*_dr+_di*_di))))*4.342944819032518; }
      out[i] = s - base;
    }
    if (_gb){ _h13GridLastF = freqs; _h13GridLastE = _gb; }
    else if (!_gEntry && Array.isArray(freqs)){ _h13GridLastF = freqs; _h13GridLastE = { warm: 1 }; }
  } else {
    for (i = 0; i < freqs.length; i++){
      if (!(i in freqs)) continue;
      var f = freqs[i];
      var _w = 2*Math.PI*f/fs, _cw = Math.cos(_w), _sw = Math.sin(_w);
      var _cw2 = 2*_cw*_cw - 1, _sw2 = 2*_sw*_cw;
      var s = 0;
      for (var j = 0; j < _nc; j++){
        var _nr = _b0[j] + _b1[j]*_cw + _b2[j]*_cw2, _ni = -(_b1[j]*_sw + _b2[j]*_sw2);
        var _dr = 1 + _a1[j]*_cw + _a2[j]*_cw2, _di = -(_a1[j]*_sw + _a2[j]*_sw2);
        s += Math.log(Math.max(1e-18,(_nr*_nr+_ni*_ni)/Math.max(1e-24,(_dr*_dr+_di*_di))))*4.342944819032518;
      }
      out[i] = s - base;
    }
  }
  return out;
}
function h13Fs(){ return (typeof displayFs !== "undefined" && typeof displayFs === "number" && isFinite(displayFs) && displayFs > 0) ? displayFs : 48000; }
var H13_TRIG_WM = (typeof WeakMap !== "undefined") ? new WeakMap() : null;
var H13_RBJ_CACHE = [
  { fs: 0, f: NaN, g: NaN, q: NaN, cc: null },
  { fs: 0, f: NaN, g: NaN, q: NaN, cc: null },
  { fs: 0, f: NaN, g: NaN, q: NaN, cc: null },
  { fs: 0, f: NaN, g: NaN, q: NaN, cc: null },
  { fs: 0, f: NaN, g: NaN, q: NaN, cc: null }
];
var H13_SEC_CACHE = [ { fs: 0, trig: null, n: 0, f: NaN, g: NaN, q: NaN, vals: null }, { fs: 0, trig: null, n: 0, f: NaN, g: NaN, q: NaN, vals: null }, { fs: 0, trig: null, n: 0, f: NaN, g: NaN, q: NaN, vals: null }, { fs: 0, trig: null, n: 0, f: NaN, g: NaN, q: NaN, vals: null }, { fs: 0, trig: null, n: 0, f: NaN, g: NaN, q: NaN, vals: null } ];
function h13RmsOnPts(p, pts){

  var se = 0, mx = 0, fs = h13Fs();

  if (pts.length < 2){
    pts.forEach(function(pt){ var e = harmanIe13EvalAt(p, pt[0], fs) - pt[1]; se += e * e; mx = Math.max(mx, Math.abs(e)); });
    return { rms: Math.sqrt(se / pts.length), max: mx };
  }
  var _te = null;
  if (H13_TRIG_WM && pts !== null && (typeof pts === "object" || typeof pts === "function")){
    _te = H13_TRIG_WM.get(pts) || null;
  }
  var _dense = true, _freqMatch = !!(_te && _te.fs === fs && _te.n === pts.length);
  for (var vi = 0; vi < pts.length; vi++){
    if (vi in pts){
      var _pt0 = pts[vi]; var _f0 = _pt0[0];
      if (_freqMatch && _f0 !== _te.fr[vi]) _freqMatch = false;
    } else _dense = false;
  }
  var _tc = (_te && _freqMatch && _dense && _te.cw) ? _te : null;
  var _isWarm = !!(_te && _te.warm);
  var _build = (!_tc && (_isWarm || (_te && _te.cw)) && H13_TRIG_WM && pts !== null && (typeof pts === "object" || typeof pts === "function") && _dense) ? { fs: fs, n: pts.length, fr: new Array(pts.length), cw: new Float64Array(pts.length), sw: new Float64Array(pts.length), cw2: new Float64Array(pts.length), sw2: new Float64Array(pts.length) } : null;

  var _q13 = h13ClampParams(p), cc, _cc0, _cc1, _cc2, _cc3, _cc4 , base = 0;
  var _wB = 2*Math.PI*1000/fs, _cwB = Math.cos(_wB), _swB = Math.sin(_wB);
  var _cw2B = 2*_cwB*_cwB - 1, _sw2B = 2*_swB*_cwB;
  var _re0 = H13_RBJ_CACHE[0], _rf0 = _q13.f1_bassHz, _rg0 = _q13.g1_bassDb, _rq0 = _q13.q1_bassQ;
  if (_re0.fs === fs && _re0.f === _rf0 && _re0.g === _rg0 && _re0.q === _rq0) _cc0 = _re0.cc;
  else { var _rc0 = rbjCoeffs("lowshelf", _rf0, _rg0, _rq0, fs); _re0.fs = fs; _re0.f = _rf0; _re0.g = _rg0; _re0.q = _rq0; _re0.cc = _rc0; _re0.bv = undefined; _cc0 = _rc0; }
  if (_re0.bv !== undefined) base += _re0.bv;
  else { var _cB = _cc0;
    var _nrB = _cB.b0 + _cB.b1*_cwB + _cB.b2*_cw2B, _niB = -(_cB.b1*_swB + _cB.b2*_sw2B);
    var _drB = 1 + _cB.a1*_cwB + _cB.a2*_cw2B, _diB = -(_cB.a1*_swB + _cB.a2*_sw2B);
    var _bv0 = Math.log(Math.max(1e-18,(_nrB*_nrB+_niB*_niB)/Math.max(1e-24,(_drB*_drB+_diB*_diB))))*4.342944819032518; _re0.bv = _bv0; base += _bv0; }
  var _re1 = H13_RBJ_CACHE[1], _rf1 = _q13.f2_lowMidHz, _rg1 = _q13.g2_lowMidDb, _rq1 = _q13.q2_lowMidQ;
  if (_re1.fs === fs && _re1.f === _rf1 && _re1.g === _rg1 && _re1.q === _rq1) _cc1 = _re1.cc;
  else { var _rc1 = rbjCoeffs("peaking", _rf1, _rg1, _rq1, fs); _re1.fs = fs; _re1.f = _rf1; _re1.g = _rg1; _re1.q = _rq1; _re1.cc = _rc1; _re1.bv = undefined; _cc1 = _rc1; }
  if (_re1.bv !== undefined) base += _re1.bv;
  else { var _cB = _cc1;
    var _nrB = _cB.b0 + _cB.b1*_cwB + _cB.b2*_cw2B, _niB = -(_cB.b1*_swB + _cB.b2*_sw2B);
    var _drB = 1 + _cB.a1*_cwB + _cB.a2*_cw2B, _diB = -(_cB.a1*_swB + _cB.a2*_sw2B);
    var _bv1 = Math.log(Math.max(1e-18,(_nrB*_nrB+_niB*_niB)/Math.max(1e-24,(_drB*_drB+_diB*_diB))))*4.342944819032518; _re1.bv = _bv1; base += _bv1; }
  var _re2 = H13_RBJ_CACHE[2], _rf2 = _q13.f3_earGainHz, _rg2 = _q13.g3_earGainDb, _rq2 = _q13.q3_earGainQ;
  if (_re2.fs === fs && _re2.f === _rf2 && _re2.g === _rg2 && _re2.q === _rq2) _cc2 = _re2.cc;
  else { var _rc2 = rbjCoeffs("peaking", _rf2, _rg2, _rq2, fs); _re2.fs = fs; _re2.f = _rf2; _re2.g = _rg2; _re2.q = _rq2; _re2.cc = _rc2; _re2.bv = undefined; _cc2 = _rc2; }
  if (_re2.bv !== undefined) base += _re2.bv;
  else { var _cB = _cc2;
    var _nrB = _cB.b0 + _cB.b1*_cwB + _cB.b2*_cw2B, _niB = -(_cB.b1*_swB + _cB.b2*_sw2B);
    var _drB = 1 + _cB.a1*_cwB + _cB.a2*_cw2B, _diB = -(_cB.a1*_swB + _cB.a2*_sw2B);
    var _bv2 = Math.log(Math.max(1e-18,(_nrB*_nrB+_niB*_niB)/Math.max(1e-24,(_drB*_drB+_diB*_diB))))*4.342944819032518; _re2.bv = _bv2; base += _bv2; }
  var _re3 = H13_RBJ_CACHE[3], _rf3 = _q13.f4_couplerHz, _rg3 = _q13.g4_couplerDb, _rq3 = _q13.q4_couplerQ;
  if (_re3.fs === fs && _re3.f === _rf3 && _re3.g === _rg3 && _re3.q === _rq3) _cc3 = _re3.cc;
  else { var _rc3 = rbjCoeffs("peaking", _rf3, _rg3, _rq3, fs); _re3.fs = fs; _re3.f = _rf3; _re3.g = _rg3; _re3.q = _rq3; _re3.cc = _rc3; _re3.bv = undefined; _cc3 = _rc3; }
  if (_re3.bv !== undefined) base += _re3.bv;
  else { var _cB = _cc3;
    var _nrB = _cB.b0 + _cB.b1*_cwB + _cB.b2*_cw2B, _niB = -(_cB.b1*_swB + _cB.b2*_sw2B);
    var _drB = 1 + _cB.a1*_cwB + _cB.a2*_cw2B, _diB = -(_cB.a1*_swB + _cB.a2*_sw2B);
    var _bv3 = Math.log(Math.max(1e-18,(_nrB*_nrB+_niB*_niB)/Math.max(1e-24,(_drB*_drB+_diB*_diB))))*4.342944819032518; _re3.bv = _bv3; base += _bv3; }
  var _re4 = H13_RBJ_CACHE[4], _rf4 = 11000.0, _rg4 = _q13.g5_airShelfDb, _rq4 = 0.707;
  if (_re4.fs === fs && _re4.f === _rf4 && _re4.g === _rg4 && _re4.q === _rq4) _cc4 = _re4.cc;
  else { var _rc4 = rbjCoeffs("highshelf", _rf4, _rg4, _rq4, fs); _re4.fs = fs; _re4.f = _rf4; _re4.g = _rg4; _re4.q = _rq4; _re4.cc = _rc4; _re4.bv = undefined; _cc4 = _rc4; }
  if (_re4.bv !== undefined) base += _re4.bv;
  else { var _cB = _cc4;
    var _nrB = _cB.b0 + _cB.b1*_cwB + _cB.b2*_cw2B, _niB = -(_cB.b1*_swB + _cB.b2*_sw2B);
    var _drB = 1 + _cB.a1*_cwB + _cB.a2*_cw2B, _diB = -(_cB.a1*_swB + _cB.a2*_sw2B);
    var _bv4 = Math.log(Math.max(1e-18,(_nrB*_nrB+_niB*_niB)/Math.max(1e-24,(_drB*_drB+_diB*_diB))))*4.342944819032518; _re4.bv = _bv4; base += _bv4; }

  cc = [_cc0, _cc1, _cc2, _cc3, _cc4];
  var _secOk = !!(_tc && _dense);
  var _sv0 = null, _sv1 = null, _sv2 = null, _sv3 = null, _sv4 = null;
  if (_secOk){
    var _secF = [_rf0, _rf1, _rf2, _rf3, _rf4], _secG = [_rg0, _rg1, _rg2, _rg3, _rg4], _secQ = [_rq0, _rq1, _rq2, _rq3, _rq4];
    for (var _sj = 0; _sj < 5; _sj++){
      var _se = H13_SEC_CACHE[_sj];
      var _sv;
      if (_se.fs === fs && _se.trig === _tc && _se.n === pts.length && _se.f === _secF[_sj] && _se.g === _secG[_sj] && _se.q === _secQ[_sj] && _se.vals){ _sv = _se.vals; }
      else {
        _sv = new Float64Array(pts.length);
        var _cS = cc[_sj];
        var _b0S = _cS.b0, _b1S = _cS.b1, _b2S = _cS.b2, _a1S = _cS.a1, _a2S = _cS.a2;
        var _b0m2S = _b0S - _b2S, _2b2S = 2 * _b2S, _1ma2S = 1 - _a2S, _2a2S = 2 * _a2S;
        if (isFinite(_b0S + _b1S + _b2S + _a1S + _a2S) && isFinite(_b0m2S + _2b2S + _1ma2S + _2a2S)){
          for (var _si = 0; _si < pts.length; _si++){
            var _cwS = _tc.cw[_si], _swS = _tc.sw[_si];
            var _tbS = _b1S + _2b2S * _cwS, _taS = _a1S + _2a2S * _cwS;
            var _nrS = _b0m2S + _cwS * _tbS, _niS = -(_swS * _tbS);
            var _drS = _1ma2S + _cwS * _taS, _diS = -(_swS * _taS);
            _sv[_si] = Math.log(Math.max(1e-18, (_nrS * _nrS + _niS * _niS) / Math.max(1e-24, (_drS * _drS + _diS * _diS)))) * 4.342944819032518;
          }
        } else {
          for (var _si = 0; _si < pts.length; _si++){
            var _cwS = _tc.cw[_si], _swS = _tc.sw[_si], _cw2S = _tc.cw2[_si], _sw2S = _tc.sw2[_si];
            var _nrS = _b0S + _b1S * _cwS + _b2S * _cw2S, _niS = -(_b1S * _swS + _b2S * _sw2S);
            var _drS = 1 + _a1S * _cwS + _a2S * _cw2S, _diS = -(_a1S * _swS + _a2S * _sw2S);
            _sv[_si] = Math.log(Math.max(1e-18, (_nrS * _nrS + _niS * _niS) / Math.max(1e-24, (_drS * _drS + _diS * _diS)))) * 4.342944819032518;
          }
        }
        _se.fs = fs; _se.trig = _tc; _se.n = pts.length; _se.f = _secF[_sj]; _se.g = _secG[_sj]; _se.q = _secQ[_sj]; _se.vals = _sv;
      }
      if (_sj === 0) _sv0 = _sv; else if (_sj === 1) _sv1 = _sv; else if (_sj === 2) _sv2 = _sv; else if (_sj === 3) _sv3 = _sv; else _sv4 = _sv;
    }
  }

  var _fbFin = false;
  var _fbB10 = 0, _fbA10 = 0, _fbB0m20 = 0, _fb2b20 = 0, _fb1ma20 = 0, _fb2a20 = 0;
  var _fbB11 = 0, _fbA11 = 0, _fbB0m21 = 0, _fb2b21 = 0, _fb1ma21 = 0, _fb2a21 = 0;
  var _fbB12 = 0, _fbA12 = 0, _fbB0m22 = 0, _fb2b22 = 0, _fb1ma22 = 0, _fb2a22 = 0;
  var _fbB13 = 0, _fbA13 = 0, _fbB0m23 = 0, _fb2b23 = 0, _fb1ma23 = 0, _fb2a23 = 0;
  var _fbB14 = 0, _fbA14 = 0, _fbB0m24 = 0, _fb2b24 = 0, _fb1ma24 = 0, _fb2a24 = 0;
  if (!_secOk){
    var _fc0 = cc[0], _fc1 = cc[1], _fc2 = cc[2], _fc3 = cc[3], _fc4 = cc[4];
    _fbB10 = _fc0.b1; _fbA10 = _fc0.a1; _fbB0m20 = _fc0.b0 - _fc0.b2; _fb2b20 = 2*_fc0.b2; _fb1ma20 = 1 - _fc0.a2; _fb2a20 = 2*_fc0.a2;
    _fbB11 = _fc1.b1; _fbA11 = _fc1.a1; _fbB0m21 = _fc1.b0 - _fc1.b2; _fb2b21 = 2*_fc1.b2; _fb1ma21 = 1 - _fc1.a2; _fb2a21 = 2*_fc1.a2;
    _fbB12 = _fc2.b1; _fbA12 = _fc2.a1; _fbB0m22 = _fc2.b0 - _fc2.b2; _fb2b22 = 2*_fc2.b2; _fb1ma22 = 1 - _fc2.a2; _fb2a22 = 2*_fc2.a2;
    _fbB13 = _fc3.b1; _fbA13 = _fc3.a1; _fbB0m23 = _fc3.b0 - _fc3.b2; _fb2b23 = 2*_fc3.b2; _fb1ma23 = 1 - _fc3.a2; _fb2a23 = 2*_fc3.a2;
    _fbB14 = _fc4.b1; _fbA14 = _fc4.a1; _fbB0m24 = _fc4.b0 - _fc4.b2; _fb2b24 = 2*_fc4.b2; _fb1ma24 = 1 - _fc4.a2; _fb2a24 = 2*_fc4.a2;
    _fbFin = (Math.abs(_fc0.b0) + Math.abs(_fc0.b1) + Math.abs(_fc0.b2) + Math.abs(_fc0.a1) + Math.abs(_fc0.a2) <= 1e4)
      && (Math.abs(_fc1.b0) + Math.abs(_fc1.b1) + Math.abs(_fc1.b2) + Math.abs(_fc1.a1) + Math.abs(_fc1.a2) <= 1e4)
      && (Math.abs(_fc2.b0) + Math.abs(_fc2.b1) + Math.abs(_fc2.b2) + Math.abs(_fc2.a1) + Math.abs(_fc2.a2) <= 1e4)
      && (Math.abs(_fc3.b0) + Math.abs(_fc3.b1) + Math.abs(_fc3.b2) + Math.abs(_fc3.a1) + Math.abs(_fc3.a2) <= 1e4)
      && (Math.abs(_fc4.b0) + Math.abs(_fc4.b1) + Math.abs(_fc4.b2) + Math.abs(_fc4.a1) + Math.abs(_fc4.a2) <= 1e4);
  }
  if (_secOk){
    for (var idx = 0; idx < pts.length; idx++){
      var s = 0; s += _sv0[idx]; s += _sv1[idx]; s += _sv2[idx]; s += _sv3[idx]; s += _sv4[idx];
      var e = (s - base) - pts[idx][1]; se += e * e; mx = Math.max(mx, Math.abs(e));
    }
  } else for (var idx = 0; idx < pts.length; idx++){
    if (!(idx in pts)) continue;
    var pt = pts[idx];
    var f = pt[0];
    var _cw, _sw, _cw2, _sw2;
    if (_tc && !_secOk){
      _cw = _tc.cw[idx]; _sw = _tc.sw[idx]; _cw2 = _tc.cw2[idx]; _sw2 = _tc.sw2[idx];
    } else if (!_tc) {
      var _w = 2*Math.PI*f/fs, _cwT = Math.cos(_w), _swT = Math.sin(_w);
      _cw = _cwT; _sw = _swT; _cw2 = 2*_cw*_cw - 1; _sw2 = 2*_sw*_cw;
      if (_build){ _build.fr[idx] = f; _build.cw[idx] = _cw; _build.sw[idx] = _sw; _build.cw2[idx] = _cw2; _build.sw2[idx] = _sw2; }
    }
    var s;
    if (_secOk){ s = 0; s += _sv0[idx]; s += _sv1[idx]; s += _sv2[idx]; s += _sv3[idx]; s += _sv4[idx]; }
    else if (_fbFin){
      s = 0;
      { var _tb = _fbB10 + _fb2b20*_cw, _ta = _fbA10 + _fb2a20*_cw;
        var _nr = _fbB0m20 + _cw*_tb, _ni = -(_sw*_tb);
        var _dr = _fb1ma20 + _cw*_ta, _di = -(_sw*_ta);
        s += Math.log(Math.max(1e-18,(_nr*_nr+_ni*_ni)/Math.max(1e-24,(_dr*_dr+_di*_di))))*4.342944819032518; }
      { var _tb = _fbB11 + _fb2b21*_cw, _ta = _fbA11 + _fb2a21*_cw;
        var _nr = _fbB0m21 + _cw*_tb, _ni = -(_sw*_tb);
        var _dr = _fb1ma21 + _cw*_ta, _di = -(_sw*_ta);
        s += Math.log(Math.max(1e-18,(_nr*_nr+_ni*_ni)/Math.max(1e-24,(_dr*_dr+_di*_di))))*4.342944819032518; }
      { var _tb = _fbB12 + _fb2b22*_cw, _ta = _fbA12 + _fb2a22*_cw;
        var _nr = _fbB0m22 + _cw*_tb, _ni = -(_sw*_tb);
        var _dr = _fb1ma22 + _cw*_ta, _di = -(_sw*_ta);
        s += Math.log(Math.max(1e-18,(_nr*_nr+_ni*_ni)/Math.max(1e-24,(_dr*_dr+_di*_di))))*4.342944819032518; }
      { var _tb = _fbB13 + _fb2b23*_cw, _ta = _fbA13 + _fb2a23*_cw;
        var _nr = _fbB0m23 + _cw*_tb, _ni = -(_sw*_tb);
        var _dr = _fb1ma23 + _cw*_ta, _di = -(_sw*_ta);
        s += Math.log(Math.max(1e-18,(_nr*_nr+_ni*_ni)/Math.max(1e-24,(_dr*_dr+_di*_di))))*4.342944819032518; }
      { var _tb = _fbB14 + _fb2b24*_cw, _ta = _fbA14 + _fb2a24*_cw;
        var _nr = _fbB0m24 + _cw*_tb, _ni = -(_sw*_tb);
        var _dr = _fb1ma24 + _cw*_ta, _di = -(_sw*_ta);
        s += Math.log(Math.max(1e-18,(_nr*_nr+_ni*_ni)/Math.max(1e-24,(_dr*_dr+_di*_di))))*4.342944819032518; }
    }
    else {
      s = 0;
      for (var j = 0; j < cc.length; j++){
        var _c = cc[j];
        var _nr = _c.b0 + _c.b1*_cw + _c.b2*_cw2, _ni = -(_c.b1*_sw + _c.b2*_sw2);
        var _dr = 1 + _c.a1*_cw + _c.a2*_cw2, _di = -(_c.a1*_sw + _c.a2*_sw2);
        s += Math.log(Math.max(1e-18,(_nr*_nr+_ni*_ni)/Math.max(1e-24,(_dr*_dr+_di*_di))))*4.342944819032518;
      }
    }
    var e = (s - base) - pt[1]; se += e * e; mx = Math.max(mx, Math.abs(e));
  }
  if (_build) H13_TRIG_WM.set(pts, _build);
  else if (!_te && H13_TRIG_WM && pts !== null && (typeof pts === "object" || typeof pts === "function") && _dense) H13_TRIG_WM.set(pts, { warm: 1 });
  return { rms: Math.sqrt(se / pts.length), max: mx };
}
var h13FitCache = {}; var h13FitCacheKeys = [];
function h13FitCacheKey(targetPts, p){
  if (!Array.isArray(targetPts) || !p || typeof p !== "object" || Array.isArray(p)) throw new TypeError("h13FitCacheKey: targetPts/p khong hop le");
  var base = "pts" + targetPts.length + ":";
  for (var ci = 0; ci < targetPts.length; ci++){
    var _pt = targetPts[ci];
    if (!_pt || typeof _pt !== "object" || typeof _pt[0] !== "number" || typeof _pt[1] !== "number") throw new TypeError("h13FitCacheKey: targetPts/p khong hop le");
    var _f = _pt[0], _d = _pt[1];
    base += (Object.is(_f, -0) ? "-0" : _f) + "," + (Object.is(_d, -0) ? "-0" : _d) + ";";
  }
  var ik = ""; for (var _ii = 0; _ii < H13_KEYS.length; _ii++){ var _v = p[H13_KEYS[_ii]]; if (_v !== null && _v !== undefined && typeof _v !== "number") throw new TypeError("h13FitCacheKey: targetPts/p khong hop le"); if (_ii) ik += ","; if (_v !== null && _v !== undefined) ik += Object.is(_v, -0) ? "-0" : _v; }
  return base + "|" + ik + "|" + h13Fs();
}
function h13FitResultCopy(r){
  return { params: Object.assign({}, r.params), rmsError: r.rmsError, maxError: r.maxError, knots22: r.knots22 };
}

function harmanIe13FitToCurve(targetPts, initP){

  if (!targetPts || typeof targetPts.length !== "number" || targetPts.length < 2) throw new TypeError("harmanIe13FitToCurve: targetPts must be an array with at least 2 points");
  for (var _h13gi = 0; _h13gi < targetPts.length; _h13gi++){
    var _h13gp = targetPts[_h13gi];
    if (!_h13gp) throw new TypeError("harmanIe13FitToCurve: targetPts[" + _h13gi + "] must be [freqHz>0 finite, db finite]");
    if (typeof _h13gp[0] !== "number" || !isFinite(_h13gp[0]) || _h13gp[0] <= 0) throw new TypeError("harmanIe13FitToCurve: targetPts[" + _h13gi + "] must be [freqHz>0 finite, db finite]");
    if (typeof _h13gp[1] !== "number" || !isFinite(_h13gp[1])) throw new TypeError("harmanIe13FitToCurve: targetPts[" + _h13gi + "] must be [freqHz>0 finite, db finite]");
  }
  var p0 = h13ClampParams(initP || HARMAN_IE_13_DEFAULTS);

  var cacheKey = h13FitCacheKey(targetPts, p0);
  if (h13FitCache[cacheKey]) return h13FitResultCopy(h13FitCache[cacheKey]);
  function onePass(pin){
    var _clone13 = Object.keys(pin).join(",") === "f1_bassHz,g1_bassDb,q1_bassQ,f2_lowMidHz,g2_lowMidDb,q2_lowMidQ,f3_earGainHz,g3_earGainDb,q3_earGainQ,f4_couplerHz,g4_couplerDb,q4_couplerQ,g5_airShelfDb";
    function _h13Clone(_cp){ return _clone13 ? { f1_bassHz:_cp.f1_bassHz, g1_bassDb:_cp.g1_bassDb, q1_bassQ:_cp.q1_bassQ, f2_lowMidHz:_cp.f2_lowMidHz, g2_lowMidDb:_cp.g2_lowMidDb, q2_lowMidQ:_cp.q2_lowMidQ, f3_earGainHz:_cp.f3_earGainHz, g3_earGainDb:_cp.g3_earGainDb, q3_earGainQ:_cp.q3_earGainQ, f4_couplerHz:_cp.f4_couplerHz, g4_couplerDb:_cp.g4_couplerDb, q4_couplerQ:_cp.q4_couplerQ, g5_airShelfDb:_cp.g5_airShelfDb } : Object.assign({}, _cp); }
    var p = _h13Clone(pin);
    var _pValid13 = _clone13 && H13_KEYS.join(",") === "f1_bassHz,g1_bassDb,q1_bassQ,f2_lowMidHz,g2_lowMidDb,q2_lowMidQ,f3_earGainHz,g3_earGainDb,q3_earGainQ,f4_couplerHz,g4_couplerDb,q4_couplerQ,g5_airShelfDb" && h13ClampParams(p) === p;
    var steps = new Array(H13_KEYS.length), _isHz13 = new Array(H13_KEYS.length);
    for (var _h13ki=0;_h13ki<H13_KEYS.length;_h13ki++){ var k=H13_KEYS[_h13ki]; if (k===undefined && !(_h13ki in H13_KEYS)) continue;
      _isHz13[_h13ki] = k.indexOf("Hz") >= 0;
      steps[_h13ki] = k.indexOf("Q") >= 0 ? 0.18 : (k === "g5_airShelfDb" || k.indexOf("Db") >= 0) ? 0.9 : _isHz13[_h13ki] ? 1.18 : k.indexOf("q") === 0 ? 0.18 : 0.9;
    }
    var best = h13RmsOnPts(p, targetPts).rms;
    for (var sweep = 0; sweep < 60; sweep++){
      var improved = false;
      for (var _h13ki2=0;_h13ki2<H13_KEYS.length;_h13ki2++){ var k=H13_KEYS[_h13ki2]; if (k===undefined && !(_h13ki2 in H13_KEYS)) continue;
        for (var _h13di=0;_h13di<2;_h13di++){ var dir=_h13di===0?1:-1;
          var trial = _h13Clone(p);
          if (_isHz13[_h13ki2]) trial[k] = dir > 0 ? p[k] * steps[_h13ki2] : p[k] / steps[_h13ki2];
          else trial[k] = p[k] + dir * steps[_h13ki2];
          if (_pValid13){ var _tv13 = trial[k], _tb13 = H13_BND[_h13ki2]; if (!(typeof _tv13 === "number" && isFinite(_tv13) && !(_tv13 < _tb13[0] || _tv13 > _tb13[1]))) trial = h13ClampParams(trial); }
          else trial = h13ClampParams(trial);
          var r = h13RmsOnPts(trial, targetPts).rms;
          if (r < best - 1e-9){ best = r; p = trial; improved = true; }
        }
      }
      if (!improved){
        var done = true;
        for (var _h13ki3=0;_h13ki3<H13_KEYS.length;_h13ki3++){ var k=H13_KEYS[_h13ki3]; if (k===undefined && !(_h13ki3 in H13_KEYS)) continue; steps[_h13ki3] = _isHz13[_h13ki3] ? 1 + (steps[_h13ki3] - 1) / 2 : steps[_h13ki3] / 2; if (steps[_h13ki3] > 0.01) done = false; }
        if (done) break;
      }
    }

    return h13NmPolish(p, targetPts);
  }
  var p = onePass(p0);
  var fin = h13RmsOnPts(p, targetPts);

  for (var extra = 0; extra < 5; extra++){
    var p2 = onePass(p);
    var fin2 = h13RmsOnPts(p2, targetPts);
    if (fin2.rms < fin.rms * 0.995){ p = p2; fin = fin2; } else break;
  }
  var result = { params: p, rmsError: fin.rms, maxError: fin.max, knots22: targetPts.length };
  h13FitCache[cacheKey] = h13FitResultCopy(result); h13FitCacheKeys.push(cacheKey);
  if (h13FitCacheKeys.length > 24) delete h13FitCache[h13FitCacheKeys.shift()];
  return result;
}
function h13NmPolish(p0, targetPts){
  var n = H13_KEYS.length;
  var _isHz = new Array(n); for (var _hi = 0; _hi < n; _hi++) _isHz[_hi] = H13_KEYS[_hi].indexOf("Hz") >= 0;
  function toU(p){ var u = new Array(n); for (var ui = 0; ui < n; ui++){ var uk = H13_KEYS[ui]; u[ui] = _isHz[ui] ? Math.log10(p[uk]) : p[uk]; } return u; }
  var _canon13 = n === 13 && H13_KEYS.join(",") === "f1_bassHz,g1_bassDb,q1_bassQ,f2_lowMidHz,g2_lowMidDb,q2_lowMidQ,f3_earGainHz,g3_earGainDb,q3_earGainQ,f4_couplerHz,g4_couplerDb,q4_couplerQ,g5_airShelfDb";
  function toP(u){ if (_canon13) return h13ClampParams({ f1_bassHz: Math.exp(u[0]*2.302585092994046), g1_bassDb: u[1], q1_bassQ: u[2], f2_lowMidHz: Math.exp(u[3]*2.302585092994046), g2_lowMidDb: u[4], q2_lowMidQ: u[5], f3_earGainHz: Math.exp(u[6]*2.302585092994046), g3_earGainDb: u[7], q3_earGainQ: u[8], f4_couplerHz: Math.exp(u[9]*2.302585092994046), g4_couplerDb: u[10], q4_couplerQ: u[11], g5_airShelfDb: u[12] }); var p = {}; for (var pi = 0; pi < n; pi++){ var pk = H13_KEYS[pi]; p[pk] = _isHz[pi] ? Math.pow(10, u[pi]) : u[pi]; } return h13ClampParams(p); }
  function obj(u){ return h13RmsOnPts(toP(u), targetPts).rms; }
  var u0 = toU(h13ClampParams(p0));
  var steps = new Array(n); for (var si = 0; si < n; si++){ var sk = H13_KEYS[si]; steps[si] = _isHz[si] ? Math.log10(1.10) : (sk.indexOf("Q") >= 0 || sk.indexOf("q") === 0) ? 0.15 : 0.7; }
  var simplex = [u0.slice()], vals = [obj(u0)], evals = 1;
  for (var i = 0; i < n; i++){ var u = u0.slice(); u[i] += steps[i]; simplex.push(u); vals.push(obj(u)); evals++; }

  function sortS(){
    var _sNan = false;
    for (var _sN = 0; _sN < vals.length; _sN++){ if (vals[_sN] !== vals[_sN]){ _sNan = true; break; } }
    if (_sNan){
      var idx = new Array(vals.length); for (var sI = 0; sI < vals.length; sI++) idx[sI] = sI;
      idx.sort(function(a, b){ return vals[a] - vals[b]; });
      var _ns = new Array(idx.length), _nv = new Array(idx.length);
      for (var sK = 0; sK < idx.length; sK++){ _ns[sK] = simplex[idx[sK]]; _nv[sK] = vals[idx[sK]]; }
      simplex = _ns; vals = _nv;
    } else {
      for (var _sI = 1; _sI < vals.length; _sI++){
        var _sRow = simplex[_sI], _sVal = vals[_sI], _sJ = _sI - 1;
        while (_sJ >= 0 && vals[_sJ] > _sVal){ simplex[_sJ+1] = simplex[_sJ]; vals[_sJ+1] = vals[_sJ]; _sJ--; }
        simplex[_sJ+1] = _sRow; vals[_sJ+1] = _sVal;
      }
    }
  }
  sortS();
  while (evals < 2200){
    var spread = 0;
    for (var j = 0; j < n; j++){
      var mn = Infinity, mx = -Infinity;
      for (var q = 0; q <= n; q++){ if (simplex[q][j] < mn) mn = simplex[q][j]; if (simplex[q][j] > mx) mx = simplex[q][j]; }
      if (mx - mn > spread) spread = mx - mn;
    }
    if (spread < 2e-5) break;
    var cen = new Array(n).fill(0), i3, j3;
    var _invN = 1 / n;
    for (i3 = 0; i3 < n; i3++){ var _cenRow = simplex[i3]; for (j3 = 0; j3 < n; j3++) cen[j3] += _cenRow[j3] * _invN; }
    var xr = new Array(n), _worst = simplex[n]; for (var j4 = 0; j4 < n; j4++){ var c4 = cen[j4]; xr[j4] = c4 + (c4 - _worst[j4]); }
    var fr = obj(xr); evals++;
    if (fr < vals[0]){
      var xe = new Array(n), _worst = simplex[n]; for (var j5 = 0; j5 < n; j5++){ var c5 = cen[j5]; xe[j5] = c5 + 2 * (c5 - _worst[j5]); }
      var fe = obj(xe); evals++;
      if (fe < fr){ simplex[n] = xe; vals[n] = fe; } else { simplex[n] = xr; vals[n] = fr; }
    } else if (fr < vals[n - 1]){ simplex[n] = xr; vals[n] = fr; }
    else {
      var xc = new Array(n), _worst = simplex[n]; for (var j6 = 0; j6 < n; j6++){ var c6 = cen[j6]; xc[j6] = c6 + 0.5 * (_worst[j6] - c6); }
      var fc = obj(xc); evals++;
      if (fc < vals[n]){ simplex[n] = xc; vals[n] = fc; }
      else {
        for (i3 = 1; i3 <= n; i3++){
          var _sr = simplex[i3], _s0 = simplex[0], _sn = new Array(_sr.length);
          for (var j7 = 0; j7 < _sr.length; j7++) _sn[j7] = _s0[j7] + 0.5 * (_sr[j7] - _s0[j7]);
          simplex[i3] = _sn;
          vals[i3] = obj(simplex[i3]); evals++;
        }
      }
    }
    sortS();
  }
  var bestP = toP(simplex[0]);
  return (h13RmsOnPts(bestP, targetPts).rms <= h13RmsOnPts(p0, targetPts).rms) ? bestP : h13ClampParams(p0);
}
function harmanIe13RegisterTarget(p, srcName){
  var _q13r = h13ClampParams(p), _fs13r = h13Fs();
  var _cc13r = [rbjCoeffs("lowshelf", _q13r.f1_bassHz, _q13r.g1_bassDb, _q13r.q1_bassQ, _fs13r),
    rbjCoeffs("peaking", _q13r.f2_lowMidHz, _q13r.g2_lowMidDb, _q13r.q2_lowMidQ, _fs13r),
    rbjCoeffs("peaking", _q13r.f3_earGainHz, _q13r.g3_earGainDb, _q13r.q3_earGainQ, _fs13r),
    rbjCoeffs("peaking", _q13r.f4_couplerHz, _q13r.g4_couplerDb, _q13r.q4_couplerQ, _fs13r),
    rbjCoeffs("highshelf", 11000.0, _q13r.g5_airShelfDb, 0.707, _fs13r)];
  var _wB13r = 2*Math.PI*1000/_fs13r, _cwB13r = Math.cos(_wB13r), _swB13r = Math.sin(_wB13r);
  var _cw2B13r = 2*_cwB13r*_cwB13r - 1, _sw2B13r = 2*_swB13r*_cwB13r, _b13r = 0;
  for (var _j13r = 0; _j13r < 5; _j13r++){ var _ccB13r = _cc13r[_j13r];
    var _nrB13r = _ccB13r.b0 + _ccB13r.b1*_cwB13r + _ccB13r.b2*_cw2B13r, _niB13r = -(_ccB13r.b1*_swB13r + _ccB13r.b2*_sw2B13r);
    var _drB13r = 1 + _ccB13r.a1*_cwB13r + _ccB13r.a2*_cw2B13r, _diB13r = -(_ccB13r.a1*_swB13r + _ccB13r.a2*_sw2B13r);
    _b13r += Math.log(Math.max(1e-18,(_nrB13r*_nrB13r+_niB13r*_niB13r)/Math.max(1e-24,(_drB13r*_drB13r+_diB13r*_diB13r))))*4.342944819032518; }
  var knots = new Array(25);
  for (var i = 0; i <= 24; i++){
    var f = 20 * Math.exp(i * 0.28782313662425568);
    var _w13r = 2*Math.PI*f/_fs13r, _cw13r = Math.cos(_w13r), _sw13r = Math.sin(_w13r);
    var _cw213r = 2*_cw13r*_cw13r - 1, _sw213r = 2*_sw13r*_cw13r, _s13r = 0;
    for (var _k13r = 0; _k13r < 5; _k13r++){ var _cc13 = _cc13r[_k13r];
      var _nr13r = _cc13.b0 + _cc13.b1*_cw13r + _cc13.b2*_cw213r, _ni13r = -(_cc13.b1*_sw13r + _cc13.b2*_sw213r);
      var _dr13r = 1 + _cc13.a1*_cw13r + _cc13.a2*_cw213r, _di13r = -(_cc13.a1*_sw13r + _cc13.a2*_sw213r);
      _s13r += Math.log(Math.max(1e-18,(_nr13r*_nr13r+_ni13r*_ni13r)/Math.max(1e-24,(_dr13r*_dr13r+_di13r*_di13r))))*4.342944819032518; }
    knots[i] = [Math.round(f * 10) / 10, Math.round((_s13r - _b13r) * 100) / 100];
  }
  AE_TARGETS.harmanIE13 = { name: srcName ? ("Mô hình 13 tham số khớp " + srcName + " (Khối 6)") : "Harman In-Ear 2019 v2 — mô hình 13 tham số (Khối 6)", note: "Target sinh từ mô hình tham số hoá 13 tham số của Nâng cấp Khối 6" + (srcName ? (" khớp đường cong đích: " + srcName) : "") + ", chuẩn hoá 0 dB tại 1 kHz", knots: knots };
  return knots;
}

function harmanIe13SolveAutoEq(measPts, params13, opts){

  if (!measPts || typeof measPts.length !== "number" || measPts.length < 2) throw new TypeError("harmanIe13SolveAutoEq: measPts must be an array with at least 2 points");
  for (var _h13si = 0; _h13si < measPts.length; _h13si++){
    var _h13sp = measPts[_h13si];
    if (!_h13sp || typeof _h13sp[0] !== "number" || !isFinite(_h13sp[0]) || _h13sp[0] <= 0 || typeof _h13sp[1] !== "number" || !isFinite(_h13sp[1])) throw new TypeError("harmanIe13SolveAutoEq: measPts[" + _h13si + "] must be [freqHz>0 finite, db finite]");
  }
  if (opts !== undefined && opts !== null && typeof opts !== "object") throw new TypeError("harmanIe13SolveAutoEq: opts must be an object when provided");
  if (opts && opts.nBands !== undefined && opts.nBands !== null && (typeof opts.nBands !== "number" || !isFinite(opts.nBands) || opts.nBands < 2)) throw new TypeError("harmanIe13SolveAutoEq: opts.nBands must be a finite number >= 2 when provided");
  opts = opts || {};
  var p = h13ClampParams(params13 || HARMAN_IE_13_DEFAULTS);
  harmanIe13RegisterTarget(p);
  var prep = aePrepare(measPts);
  var nB = opts.nBands || 13;
  var out = aeCompute(prep, "harmanIE13", { tilt: 0, bass: 0, ear: 0 }, nB, !!opts.preserve);
  var maxPos = 0;
  var _tot13 = out.res.total;
  if (Array.isArray(_tot13)){ var _tn13 = _tot13.length; for (var _ti13 = 0; _ti13 < _tn13; _ti13++){ var _tv13 = _tot13[_ti13]; if (_tv13 === undefined && !(_ti13 in _tot13)) continue; if (_tv13 > maxPos) maxPos = _tv13; } }
  else _tot13.forEach(function(v){ if (v > maxPos) maxPos = v; });
  return { targetGrid: harmanIe13EvalGrid(p, AE.freqs, h13Fs()), bands: out.res.bands,
           rmsBefore: out.errBefore, rmsAfter: out.errAfter,
           reductionPct: out.errBefore > 0 ? (1 - out.errAfter / out.errBefore) * 100 : 0,
           warnings: out.warnings, viol: out.viol, nullBoost: out.nullBoost, preAmpDb: -(maxPos + 1.0) };
}
UP.pure6.HARMAN_IE_13_DEFAULTS = HARMAN_IE_13_DEFAULTS;
UP.pure6.HARMAN_IE_13_BOUNDS = H13_BOUNDS;
UP.pure6.harmanIe13Sections = harmanIe13Sections;
UP.pure6.harmanIe13EvalAt = harmanIe13EvalAt;
UP.pure6.harmanIe13EvalGrid = harmanIe13EvalGrid;
UP.pure6.harmanIe13FitToCurve = harmanIe13FitToCurve;
UP.pure6.harmanIe13SolveAutoEq = harmanIe13SolveAutoEq;
UP.pure6.harmanIe13RegisterTarget = harmanIe13RegisterTarget;

var _upSc6Grid = null;
function upSelfCheck6(){
  var pass = 0, total = 0, msgs = [];
  function ck(name, cond, detail){ total++; if (cond) pass++; else msgs.push(name + (detail ? " (" + detail + ")" : "")); }
  try {
    ck("đủ 13 khóa tham số", H13_KEYS.length === 13, H13_KEYS.length + " khóa");
    ck("chuẩn hoá 1 kHz tuyệt đối", Math.abs(harmanIe13EvalAt(HARMAN_IE_13_DEFAULTS, 1000, 48000)) < 1e-12);
    var knots = AE_TARGETS.harmanIE.knots;
    var fit0 = h13RmsOnPts(HARMAN_IE_13_DEFAULTS, knots);
    ck("mặc định khớp 22 knots RMS <= 0.35", fit0.rms <= 0.35, "RMS " + fit0.rms.toFixed(4));
    ck("mặc định khớp 22 knots max <= 0.90", fit0.max <= 0.90, "max " + fit0.max.toFixed(4));
    var grid = _upSc6Grid;
    if (!grid){ grid = new Array(241); for (var gi = 0; gi <= 240; gi++) grid[gi] = 20 * Math.exp(gi * 6.907755278982137 / 240); _upSc6Grid = grid; }
    var base = harmanIe13EvalGrid(HARMAN_IE_13_DEFAULTS, grid, 48000), dead = [];
    H13_KEYS.forEach(function(k){
      var p2 = Object.assign({}, HARMAN_IE_13_DEFAULTS);
      if (k.indexOf("Hz") >= 0) p2[k] = p2[k] * 1.06;
      else if (k.indexOf("Q") >= 0 || k.indexOf("q") === 0) p2[k] = p2[k] + 0.15;
      else p2[k] = p2[k] + 0.6;
      var alt = harmanIe13EvalGrid(p2, grid, 48000), md = 0;
      for (var j = 0; j < grid.length; j++) md = Math.max(md, Math.abs(alt[j] - base[j]));
      if (!(md > 0.05)) dead.push(k + ":" + md.toFixed(3));
    });
    ck("13/13 tham số có độ nhạy độc lập", dead.length === 0, dead.join(","));
    var sA = harmanIe13SolveAutoEq(aeSamplePoints(AE_SAMPLES[0]), HARMAN_IE_13_DEFAULTS, { nBands: 13 });
    ck("solver 13 band trên Mẫu A", sA.bands.length === 13 && sA.reductionPct >= 65 && sA.viol === 0,
       "giảm " + sA.reductionPct.toFixed(1) + "% · RMS sau " + sA.rmsAfter.toFixed(3) + " · viol " + sA.viol);
    ck("pre-amp đúng luật -(maxPos + 1)", isFinite(sA.preAmpDb) && sA.preAmpDb <= -1.0, sA.preAmpDb.toFixed(2) + " dB");
    var prepC = aePrepare(aeSamplePoints(AE_SAMPLES[2]));
    var sC = harmanIe13SolveAutoEq(aeSamplePoints(AE_SAMPLES[2]), HARMAN_IE_13_DEFAULTS, { nBands: 13 });
    var inNull, _inBands = sC.bands;
    if (Array.isArray(_inBands)){
      inNull = false;
      var _inBn = _inBands.length;
      for (var _inBi = 0; _inBi < _inBn && !inNull; _inBi++){
        var _inB = _inBands[_inBi];
        if (_inB === undefined && !(_inBi in _inBands)) continue;
        if (_inB.gain > 0.5){
          var _inNulls = prepC.nulls;
          if (Array.isArray(_inNulls)){
            var _inNn = _inNulls.length;
            for (var _inNi = 0; _inNi < _inNn; _inNi++){
              var _inNl = _inNulls[_inNi];
              if (_inNl === undefined && !(_inNi in _inNulls)) continue;
              if (_inB.freq >= _inNl.fLo && _inB.freq <= _inNl.fHi){ inNull = true; break; }
            }
          } else if (_inNulls.some(function(nl){ return _inB.freq >= nl.fLo && _inB.freq <= nl.fHi; })) inNull = true;
        }
      }
    } else inNull = _inBands.some(function(b){ return b.gain > 0.5 && prepC.nulls.some(function(nl){ return b.freq >= nl.fLo && b.freq <= nl.fHi; }); });
    var _hasNullWarn = false;
    if (!inNull){
      var _inWarn = sC.warnings;
      if (Array.isArray(_inWarn)){
        var _wn2 = _inWarn.length;
        for (var _wi2 = 0; _wi2 < _wn2; _wi2++){
          var w = _inWarn[_wi2];
          if (w === undefined && !(_wi2 in _inWarn)) continue;
          if (w.indexOf("Null") === 0 || w.indexOf("null") >= 0){ _hasNullWarn = true; break; }
        }
      } else _hasNullWarn = _inWarn.some(function(w){ return w.indexOf("Null") === 0 || w.indexOf("null") >= 0; });
    }
    ck("Mẫu C: 0 band boost vào null + có cảnh báo", !inNull && _hasNullWarn);
    var garbage = {}; for (var _gi = 0, _gn = H13_KEYS.length; _gi < _gn; _gi++){ var _gk = H13_KEYS[_gi]; if (_gk === undefined && !(_gi in H13_KEYS)) continue; garbage[_gk] = [NaN, Infinity, -99999][_gk.length % 3]; }
    var secs = harmanIe13Sections(garbage), allStable = secs.every(function(sec){
      var c = rbjCoeffs(sec.type, sec.freq, sec.gain, sec.q, 48000);
      return isFinite(c.b0 + c.b1 + c.b2 + c.a1 + c.a2) && (!UP.upIsBiquadStable || UP.upIsBiquadStable(c));
    });
    ck("kẹp NaN/ngoại biên an toàn + ổn định Jury", allStable);
    var fit = harmanIe13FitToCurve(knots, HARMAN_IE_13_DEFAULTS);
    ck("fit lại hội tụ không tệ hơn mặc định", fit.rmsError <= fit0.rms + 1e-9, "RMS fit " + fit.rmsError.toFixed(4));
  } catch (e) { msgs.push("exception: " + e.message); }
  return { pass: pass, total: total, msgs: msgs };
}
UP.selfCheck6 = upSelfCheck6;

var H13_FIELDS = [
  ["f1_bassHz", "h13F1", "F1 · Bass shelf (Hz)"], ["g1_bassDb", "h13G1", "G1 · Bass (dB)"], ["q1_bassQ", "h13Q1", "Q1 · Bass Q"],
  ["f2_lowMidHz", "h13F2", "F2 · Low-mid (Hz)"], ["g2_lowMidDb", "h13G2", "G2 · Low-mid (dB)"], ["q2_lowMidQ", "h13Q2", "Q2 · Low-mid Q"],
  ["f3_earGainHz", "h13F3", "F3 · Ear-gain (Hz)"], ["g3_earGainDb", "h13G3", "G3 · Ear-gain (dB)"], ["q3_earGainQ", "h13Q3", "Q3 · Ear-gain Q"],
  ["f4_couplerHz", "h13F4", "F4 · Coupler 711 (Hz)"], ["g4_couplerDb", "h13G4", "G4 · Coupler (dB)"], ["q4_couplerQ", "h13Q4", "Q4 · Coupler Q"],
  ["g5_airShelfDb", "h13G5", "G5 · Air shelf 11 kHz (dB)"]
];
var h13TargetId = "harmanIE";
function h13TargetPts(){
  var t = (typeof AE_TARGETS !== "undefined" && AE_TARGETS && typeof AE_TARGETS === "object" && typeof h13TargetId === "string" && Object.prototype.hasOwnProperty.call(AE_TARGETS, h13TargetId)) ? AE_TARGETS[h13TargetId] : null;
  if (t && t.knots) return t.knots;
  return (typeof AE_TARGETS !== "undefined" && AE_TARGETS && typeof AE_TARGETS === "object" && AE_TARGETS.harmanIE && AE_TARGETS.harmanIE.knots) ? AE_TARGETS.harmanIE.knots : [];
}
function h13TargetName(){
  var t = (typeof AE_TARGETS !== "undefined" && AE_TARGETS && typeof AE_TARGETS === "object" && typeof h13TargetId === "string" && Object.prototype.hasOwnProperty.call(AE_TARGETS, h13TargetId)) ? AE_TARGETS[h13TargetId] : null;
  return (t && typeof t.name === "string") ? t.name : (typeof h13TargetId === "string" ? h13TargetId : "harmanIE");
}
var _h13TargetSelElF = null;
function h13FillTargets(){
  var sel = _h13TargetSelElF || (_h13TargetSelElF = document.getElementById("h13TargetSel"));
  if (!sel || typeof AE_TARGETS === "undefined") return;
  var cur = sel.value || h13TargetId;
  sel.innerHTML = "";
  var _ftKs = Object.keys(AE_TARGETS);
  for (var _ftKi = 0, _ftKn = _ftKs.length; _ftKi < _ftKn; _ftKi++){
    var _ftId = _ftKs[_ftKi];
    if (_ftId === "harmanIE13") continue;
    var _ftT = AE_TARGETS[_ftId];
    if (!_ftT.knots) continue;
    var o = document.createElement("option");
    o.value = _ftId; o.textContent = _ftT.name;
    sel.appendChild(o);
  }
  if (AE_TARGETS[cur] && cur !== "harmanIE13") sel.value = cur;
  h13TargetId = sel.value || "harmanIE";
}
var _h13ResetBtnElS = null, _h13ApplyEqBtnElS = null;
function h13SyncTargetUI(){
  var nm = h13TargetName();
  var rb = _h13ResetBtnElS || (_h13ResetBtnElS = document.getElementById("h13ResetBtn"));
  if (rb) rb.textContent = (h13TargetId === "harmanIE") ? "Khôi phục 13 tham số chuẩn Harman IE 2019 v2" : ("Khớp lại từ đầu cho " + nm);
  var ab = _h13ApplyEqBtnElS || (_h13ApplyEqBtnElS = document.getElementById("h13ApplyEqBtn"));
  if (ab) ab.textContent = "Chạy AutoEQ khớp " + nm + " (13 tham số / 13 band) → Áp xuống Engine";
  h13ShowFit();
}
function h13FitBest(pts){
  var fA = harmanIe13FitToCurve(pts, HARMAN_IE_13_DEFAULTS);
  var fB = harmanIe13FitToCurve(pts, h13ReadUI());
  return (fB.rmsError < fA.rmsError) ? fB : fA;
}
var _h13FieldEls = [];
function h13ReadUI(){
  var p = {};
  if (Array.isArray(H13_FIELDS)){
    var _hrn = H13_FIELDS.length;
    for (var _hri = 0; _hri < _hrn; _hri++){
      var _hrfd = H13_FIELDS[_hri];
      if (_hrfd === undefined && !(_hri in H13_FIELDS)) continue;
      var _hrel = _h13FieldEls[_hri] || (_h13FieldEls[_hri] = document.getElementById(_hrfd[1]));
      p[_hrfd[0]] = _hrel ? parseFloat(_hrel.value) : HARMAN_IE_13_DEFAULTS[_hrfd[0]];
    }
  } else H13_FIELDS.forEach(function(fd){
    var el = document.getElementById(fd[1]);
    p[fd[0]] = el ? parseFloat(el.value) : HARMAN_IE_13_DEFAULTS[fd[0]];
  });
  return h13ClampParams(p);
}
function h13WriteUI(p){
  if (Array.isArray(H13_FIELDS)){
    var _hwn = H13_FIELDS.length;
    for (var _hwi = 0; _hwi < _hwn; _hwi++){
      var _hwfd = H13_FIELDS[_hwi];
      if (_hwfd === undefined && !(_hwi in H13_FIELDS)) continue;
      var _hwel = _h13FieldEls[_hwi] || (_h13FieldEls[_hwi] = document.getElementById(_hwfd[1]));
      if (_hwel) _hwel.value = p[_hwfd[0]];
    }
  } else H13_FIELDS.forEach(function(fd){
    var el = document.getElementById(fd[1]);
    if (el) el.value = p[fd[0]];
  });
  h13ShowFit(p);
}
var _h13FitInfoEl = null;
function h13ShowFit(p){
  var el = _h13FitInfoEl || (_h13FitInfoEl = document.getElementById("h13FitInfo"));
  if (!el) return;
  var pts = h13TargetPts();
  var r = h13RmsOnPts(p || h13ReadUI(), pts);
  el.textContent = "Sai số mô hình so với " + pts.length + " knots của target " + h13TargetName() + ": RMS " + r.rms.toFixed(4) + " dB · max " + r.max.toFixed(4) + " dB.";
}
if (typeof document !== "undefined"){
  try {
    var panel = document.createElement("div");
    panel.className = "panel";
    panel.id = "upHarman13Panel";
    var inputs;
    if (Array.isArray(H13_FIELDS)){
      inputs = "";
      var _h13n = H13_FIELDS.length;
      for (var _h13i = 0; _h13i < _h13n; _h13i++){
        var _fd = H13_FIELDS[_h13i];
        if (_fd === undefined && !(_h13i in H13_FIELDS)) continue;
        inputs += "<div><label class=\"flabel\" for=\"" + _fd[1] + "\">" + _fd[2] + "</label><input class=\"numin\" id=\"" + _fd[1] + "\" type=\"number\" step=\"any\" value=\"" + HARMAN_IE_13_DEFAULTS[_fd[0]] + "\"></div>";
      }
    } else {
      inputs = H13_FIELDS.map(function(fd){
        return "<div><label class=\"flabel\" for=\"" + fd[1] + "\">" + fd[2] + "</label><input class=\"numin\" id=\"" + fd[1] + "\" type=\"number\" step=\"any\" value=\"" + HARMAN_IE_13_DEFAULTS[fd[0]] + "\"></div>";
      }).join("");
    }
    panel.innerHTML = "<h2>Nâng cấp 6 — Mô hình 13 tham số khớp mọi đường cong target</h2>"
      + "<p class=\"note\">Mô hình giải tích 13 tham số (4 biquad định hình + air shelf) khớp được MỌI target có trong app — chọn target ở ô dưới đây, mô hình tự tối ưu lại 13 tham số theo đường cong đích đó bằng bộ khớp hai tầng — leo dốc từng tham số rồi tinh chỉnh Nelder–Mead 13 chiều (chuẩn hoá 0 dB tại 1 kHz, tính theo sample rate thật của engine). Với Harman In-Ear 2019 v2, bộ mặc định khớp 22 knots gốc với RMS 0.3356 dB.</p>"
      + "<div class=\"row\"><label class=\"flabel\" for=\"h13TargetSel\">Target cần khớp</label><select class=\"aesel\" id=\"h13TargetSel\"></select></div>"
      + "<div class=\"frow3\">" + inputs + "</div>"
      + "<p class=\"note\" id=\"h13FitInfo\">—</p>"
      + "<div class=\"row\">"
      + "<button class=\"btn\" id=\"h13ResetBtn\">Khôi phục 13 tham số chuẩn Harman IE 2019 v2</button>"
      + "<button class=\"btn\" id=\"h13FitBtn\">Tối ưu lại 13 tham số khớp đường cong đích</button>"
      + "<button class=\"btn primary\" id=\"h13ApplyEqBtn\">Chạy AutoEQ khớp target (13 tham số / 13 band) → Áp xuống Engine</button>"
      + "<button class=\"btn\" id=\"upSelfCheck6Btn\">Tự kiểm Khối 6</button></div>"
      + "<p class=\"note\" id=\"upHarman13Info\">Chưa chạy tự kiểm.</p>";
    var anchor = document.getElementById("upIso2023Panel") || document.getElementById("aePanel");
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(panel, anchor.nextSibling);
    else document.body.appendChild(panel);
    var _upH13InfoEl = document.getElementById("upHarman13Info");
    var _h13TargetSelElP = document.getElementById("h13TargetSel"), _h13ResetBtnEl = document.getElementById("h13ResetBtn"), _h13FitBtnEl = document.getElementById("h13FitBtn"), _h13ApplyEqBtnElP = document.getElementById("h13ApplyEqBtn"), _upSelfCheck6BtnEl = document.getElementById("upSelfCheck6Btn"), _aeTargetElP = document.getElementById("aeTarget"), _btnAutoEqElP = document.getElementById("btnAutoEq");
    if (Array.isArray(H13_FIELDS)){
      var _hln = H13_FIELDS.length;
      for (var _hli = 0; _hli < _hln; _hli++){
        var _hlfd = H13_FIELDS[_hli];
        if (_hlfd === undefined && !(_hli in H13_FIELDS)) continue;
        var _hlel = document.getElementById(_hlfd[1]);
        if (_hlel) _hlel.addEventListener("input", function(){ h13ShowFit(); });
      }
    } else H13_FIELDS.forEach(function(fd){
      var el = document.getElementById(fd[1]);
      if (el) el.addEventListener("input", function(){ h13ShowFit(); });
    });
    h13FillTargets();
    h13ShowFit(HARMAN_IE_13_DEFAULTS);
    h13SyncTargetUI();
    var tSel = _h13TargetSelElP;
    if (tSel){
      tSel.addEventListener("focus", h13FillTargets);
      tSel.addEventListener("change", function(){
        h13TargetId = tSel.value;
        var fit = h13FitBest(h13TargetPts());
        h13WriteUI(fit.params);
        h13SyncTargetUI();
        var el = _upH13InfoEl;
        if (el) el.textContent = "Đã chuyển target sang " + h13TargetName() + " và tối ưu lại 13 tham số: RMS " + fit.rmsError.toFixed(4) + " dB · max " + fit.maxError.toFixed(4) + " dB trên " + fit.knots22 + " knots.";
      });
    }
    _h13ResetBtnEl.addEventListener("click", function(){
      if (h13TargetId === "harmanIE"){ h13WriteUI(HARMAN_IE_13_DEFAULTS); }
      else { var fit = harmanIe13FitToCurve(h13TargetPts(), HARMAN_IE_13_DEFAULTS); h13WriteUI(fit.params); }
      h13SyncTargetUI();
    });
    _h13FitBtnEl.addEventListener("click", function(){
      var fit = harmanIe13FitToCurve(h13TargetPts(), h13ReadUI());
      h13WriteUI(fit.params);
      h13SyncTargetUI();
      var el = _upH13InfoEl;
      if (el) el.textContent = "Đã tối ưu lại theo target " + h13TargetName() + ": RMS " + fit.rmsError.toFixed(4) + " dB · max " + fit.maxError.toFixed(4) + " dB trên " + fit.knots22 + " knots.";
    });
    _h13ApplyEqBtnElP.addEventListener("click", function(){
      var p = h13ReadUI();
      harmanIe13RegisterTarget(p, h13TargetId === "harmanIE" ? null : h13TargetName());
      var sel = _aeTargetElP;
      if (sel){
        var ex = sel.querySelector('option[value="harmanIE13"]');
        if (!ex){
          var opt = document.createElement("option");
          opt.value = "harmanIE13"; opt.textContent = AE_TARGETS.harmanIE13.name;
          sel.appendChild(opt);
        } else ex.textContent = AE_TARGETS.harmanIE13.name;
      }
      if (sel) sel.value = "harmanIE13";
      if (typeof aeUpdateTarget === "function") aeUpdateTarget();
      if (typeof AE !== "undefined" && !AE.points && typeof aeSelectPhone === "function" && typeof AE_SAMPLES !== "undefined")
        aeSelectPhone("sample:" + AE_SAMPLES[0].id);
      var btn = _btnAutoEqElP;
      if (btn) btn.click();
      var el = _upH13InfoEl;
      if (el) el.textContent = "Đã đăng ký target mô hình 13 tham số (khớp " + h13TargetName() + ") và chạy AutoEQ (solver chạy trong Web Worker qua nút Chạy AutoEQ).";
    });

    var _aeH13AutoEl = null;
    UP.pure6.h13GetState = function(){
      var chk = _aeH13AutoEl || (_aeH13AutoEl = document.getElementById("aeH13Auto"));
      return { target: h13TargetId, params: h13ReadUI(), autoInAutoEq: chk ? !!chk.checked : true };
    };
    UP.pure6.h13SetState = function(st){
      if (!st || typeof st !== "object") return;
      if (st.target && typeof AE_TARGETS !== "undefined" && AE_TARGETS[st.target] && st.target !== "harmanIE13"){
        h13TargetId = st.target;
        var ts = _h13TargetSelElP;
        if (ts) ts.value = st.target;
      }
      if (st.params) h13WriteUI(h13ClampParams(st.params));
      h13SyncTargetUI();
      if (typeof st.autoInAutoEq === "boolean"){
        var chk = _aeH13AutoEl || (_aeH13AutoEl = document.getElementById("aeH13Auto"));
        if (chk && chk.checked !== st.autoInAutoEq){
          chk.checked = st.autoInAutoEq;
          chk.dispatchEvent(new Event("change", { bubbles: true }));
        }
      }
    };
    _upSelfCheck6BtnEl.addEventListener("click", function(){
      var r = upSelfCheck6(), el = _upH13InfoEl;
      if (el) el.textContent = "Tự kiểm Khối 6: " + r.pass + "/" + r.total + " PASS" + (r.msgs.length ? " — " + r.msgs.join(" | ") : " — tất cả đạt.");
    });
  } catch (e) {}
}

if (typeof document !== "undefined"){
  try {
    var h13AutoOn = true;
    try { var savedH13 = window.localStorage.getItem("webAutoEq.h13auto.v1"); if (savedH13 !== null) h13AutoOn = (savedH13 === "1"); } catch (e) {}
    var btnH = document.getElementById("btnAutoEq");
    if (btnH && btnH.parentNode && typeof aeComputeAsync === "function" && !window.__h13AutoWrapped){
      window.__h13AutoWrapped = true;
      var ctlH = document.createElement("div");
      ctlH.className = "ctl";
      ctlH.innerHTML = "<label><input type=\"checkbox\" id=\"aeH13Auto\" /> Khối 6 — Tự động dùng mô hình 13 tham số khi tính AutoEQ</label>"
        + "<p class=\"note\" style=\"margin:4px 0 0\">Khi bật: mỗi lần chạy AutoEQ (nút Bước 3 hoặc Chế độ Tự Động Toàn Diện tự chạy khi đổi tai nghe/target), app tự khớp mô hình 13 tham số của Khối 6 với đúng target đang chọn ở Bước 2 — bộ 13 tham số khớp được đồng bộ sang panel Khối 6 — rồi solver giải trên đường mô hình đó thay cho đường target gốc. Sai số khớp của mô hình hiện ở dòng trạng thái dưới đây và ở ô “Target đang dùng” sau khi chạy. Tắt công tắc để AutoEQ chạy thẳng trên target gốc như trước. Khi bật, nút giải riêng trong panel Khối 6 được ẩn đi vì AutoEQ đã tự chạy phần đó.</p>"
        + "<p class=\"note\" id=\"aeH13Info\" style=\"margin:4px 0 0\">—</p>";
      btnH.parentNode.insertBefore(ctlH, btnH);
      var chkH = ctlH.children[0].children[0];
      var infoH = ctlH.children[2];
      var _h13ApplyEqBtnEl = document.getElementById("h13ApplyEqBtn"), _h13TargetSelEl = document.getElementById("h13TargetSel"), _aeTargetElH = document.getElementById("aeTarget"), _aeUsedTgtEl = document.getElementById("aeUsedTgt"), _upH13InfoElH = document.getElementById("upHarman13Info");
      chkH.checked = h13AutoOn;
      function h13AutoNote(){
        if (infoH) infoH.textContent = chkH.checked
          ? "Khối 6 trong AutoEQ: đang BẬT — lần chạy AutoEQ tới sẽ tự khớp mô hình 13 tham số với target đã chọn ở Bước 2."
          : "Khối 6 trong AutoEQ: đang TẮT — AutoEQ chạy thẳng trên target gốc.";
      }
      function h13SyncSolveBtn(){
        var sb = _h13ApplyEqBtnEl;
        if (sb) sb.style.display = chkH.checked ? "none" : "";
      }
      chkH.addEventListener("change", function(){
        try { window.localStorage.setItem("webAutoEq.h13auto.v1", chkH.checked ? "1" : "0"); } catch (e) {}
        h13AutoNote();
        h13SyncSolveBtn();
      });
      h13AutoNote();
      h13SyncSolveBtn();
      var origAeComputeAsync = aeComputeAsync;
      aeComputeAsync = function(prep, targetId, adj, nB, preserve, bestOf, fs, cb){
        if (typeof fs === "function"){ cb = fs; fs = undefined; }
        if (!chkH.checked || targetId === "harmanIE13" || typeof AE_TARGETS === "undefined" || !AE_TARGETS[targetId] || !AE_TARGETS[targetId].knots){
          return origAeComputeAsync(prep, targetId, adj, nB, preserve, bestOf, fs, cb);
        }
        var srcId = targetId, srcName = AE_TARGETS[srcId].name, fitH = null;
        try {
          var ptsH = AE_TARGETS[srcId].knots;
          var fA = harmanIe13FitToCurve(ptsH, HARMAN_IE_13_DEFAULTS);
          var fB = (h13TargetId === srcId) ? harmanIe13FitToCurve(ptsH, h13ReadUI()) : null;
          fitH = (fB && fB.rmsError < fA.rmsError) ? fB : fA;
          h13TargetId = srcId;
          var tSelH = _h13TargetSelEl;
          if (tSelH) tSelH.value = srcId;
          h13WriteUI(fitH.params);
          h13SyncTargetUI();
          harmanIe13RegisterTarget(fitH.params, srcId === "harmanIE" ? null : srcName);
          var selH = _aeTargetElH;
          if (selH){
            var exH = selH.querySelector('option[value="harmanIE13"]');
            if (!exH){
              var optH = document.createElement("option");
              optH.value = "harmanIE13"; optH.textContent = AE_TARGETS.harmanIE13.name;
              selH.appendChild(optH);
            } else exH.textContent = AE_TARGETS.harmanIE13.name;
          }
        } catch (e) { fitH = null; }
        if (!fitH) return origAeComputeAsync(prep, targetId, adj, nB, preserve, bestOf, fs, cb);
        return origAeComputeAsync(prep, "harmanIE13", adj, nB, preserve, bestOf, fs, function(out){
          out.h13Auto = { sourceId: srcId, sourceName: srcName, rms: fitH.rmsError, max: fitH.maxError };
          cb(out);
          var utH = _aeUsedTgtEl;
          if (utH) utH.textContent = AE_TARGETS.harmanIE13.name;
          if (!preserve && typeof aeTargetCurve === "function" && typeof AE !== "undefined"){
            try { AE.tgtFn = aeTargetCurve("harmanIE13", adj.tilt, adj.bass, adj.ear);

              if (Array.isArray(AE.freqs)){ var _fnH = AE.freqs.length, _tgH = new Array(_fnH); for (var _fiH = 0; _fiH < _fnH; _fiH++){ var _fvH = AE.freqs[_fiH]; if (_fvH === undefined && !(_fiH in AE.freqs)) continue; _tgH[_fiH] = AE.tgtFn(_fvH); } AE.tgtG = _tgH; }
              else AE.tgtG = AE.freqs.map(AE.tgtFn);
              if (typeof drawGraph === "function") drawGraph(); } catch (e) {}
          }
          if (infoH) infoH.textContent = "Khối 6 trong AutoEQ: lần chạy vừa rồi đã tự khớp mô hình 13 tham số với target " + srcName + " — sai số mô hình RMS " + fitH.rmsError.toFixed(4) + " dB · max " + fitH.maxError.toFixed(4) + " dB; solver đã giải trên đường mô hình.";
          var hiH = _upH13InfoElH;
          if (hiH) hiH.textContent = "AutoEQ vừa tự dùng mô hình này: đã khớp 13 tham số với target " + srcName + " (RMS " + fitH.rmsError.toFixed(4) + " dB · max " + fitH.maxError.toFixed(4) + " dB) và giải trên đường mô hình.";
        });
      };
    }
  } catch (e) {}
}
})();
