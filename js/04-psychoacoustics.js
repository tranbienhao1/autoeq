
"use strict";

var ISO_FREQS = [20,25,31.5,40,50,63,80,100,125,160,200,250,315,400,500,630,800,1000,1250,1600,2000,2500,3150,4000,5000,6300,8000,10000,12500];
var ISO_AF = [0.635,0.602,0.569,0.537,0.509,0.482,0.456,0.433,0.412,0.391,0.373,0.357,0.343,0.330,0.320,0.311,0.303,0.300,0.295,0.292,0.290,0.290,0.289,0.289,0.289,0.293,0.303,0.323,0.354];
var ISO_LU = [-31.5,-27.2,-23.1,-19.3,-16.1,-13.1,-10.4,-8.2,-6.3,-4.6,-3.2,-2.1,-1.2,-0.5,0.0,0.4,0.5,0.0,-2.7,-4.2,-1.2,1.4,2.3,1.0,-2.3,-7.2,-11.2,-10.9,-3.5];
var ISO_TF = [78.1,68.7,59.5,51.1,44.0,37.5,31.5,26.5,22.1,17.9,14.4,11.4,8.6,6.2,4.4,3.0,2.2,2.4,3.5,1.7,-1.3,-4.2,-6.0,-5.4,-1.5,6.0,12.6,13.9,12.3];

var ISO_POW_A = [], ISO_POW_AINV = [], ISO_POW_B = [], ISO_POW_0072 = Math.pow(10, 0.072);
for (var _isoI = 0; _isoI < ISO_AF.length; _isoI++){
  ISO_POW_A[_isoI] = Math.pow(4e-10, 0.3 - ISO_AF[_isoI]);
  ISO_POW_AINV[_isoI] = Math.pow(4e-10, ISO_AF[_isoI] - 0.3);
  ISO_POW_B[_isoI] = Math.pow(10, ISO_AF[_isoI]*(ISO_TF[_isoI] + ISO_LU[_isoI])/10);
}

var ISO_LOG_FREQS = [], ISO_LOG_SPAN = [];
for (var _isoJ = 0; _isoJ < ISO_FREQS.length; _isoJ++){
  ISO_LOG_FREQS[_isoJ] = Math.log(ISO_FREQS[_isoJ]);
  if (_isoJ > 0) ISO_LOG_SPAN[_isoJ-1] = ISO_LOG_FREQS[_isoJ] - ISO_LOG_FREQS[_isoJ-1];
}
var ISO_LOG_SPAN_R = [];
for (var _isoK = 0; _isoK < ISO_FREQS.length - 1; _isoK++) ISO_LOG_SPAN_R[_isoK] = Math.log(ISO_FREQS[_isoK+1]/ISO_FREQS[_isoK]);

function isoSplIdx(i, phon){
  if (!Number.isInteger(i) || i < 0 || i >= ISO_AF.length || typeof phon !== "number" || !isFinite(phon)) return NaN;
  var af = ISO_AF[i], lu = ISO_LU[i];
  var Af = ISO_POW_A[i]*(Math.exp(phon*0.06907755278982138) - ISO_POW_0072) + ISO_POW_B[i];
  if (!isFinite(Af)) return NaN;
  if (!(Af > 0)) Af = 1e-12;
  return (4.3429448190325175/af)*Math.log(Af) - lu;
}
function isoPhonIdx(i, splDb){
  if (!Number.isInteger(i) || i < 0 || i >= ISO_AF.length || typeof splDb !== "number" || !isFinite(splDb)) return NaN;
  var af = ISO_AF[i], lu = ISO_LU[i];
  var Bf = ISO_POW_AINV[i]*(Math.exp(af*(splDb + lu)*0.23025850929940458) - ISO_POW_B[i]) + ISO_POW_0072;
  if (!isFinite(Bf)) return NaN;
  return 14.476482730108394*Math.log(Math.max(1e-12, Bf));
}

function isoSplIdxX(i, X){
  if (!Number.isInteger(i) || i < 0 || i >= ISO_AF.length || typeof X !== "number" || !isFinite(X) || X <= 0) return NaN;
  var af = ISO_AF[i], lu = ISO_LU[i];
  var Af = ISO_POW_A[i]*(X - ISO_POW_0072) + ISO_POW_B[i];
  if (!isFinite(Af)) return NaN;
  if (!(Af > 0)) Af = 1e-12;
  return (4.3429448190325175/af)*Math.log(Af) - lu;
}

function isoSpl(phon, f){
  if (typeof phon !== "number" || !isFinite(phon)) phon = 80; if (typeof f !== "number" || !isFinite(f)) f = 1000;
  phon = Math.max(0, Math.min(90, phon));
  f = Math.max(ISO_FREQS[0], Math.min(ISO_FREQS[ISO_FREQS.length-1], f));
  var fi = 0;
  { var _lo = 0, _hi = ISO_FREQS.length - 1;
    while (_lo < _hi){ var _m = (_lo + _hi) >> 1; if (ISO_FREQS[_m] < f) _lo = _m + 1; else _hi = _m; }
    fi = _lo - 1; if (fi < 0) fi = 0; if (fi > ISO_FREQS.length - 2) fi = ISO_FREQS.length - 2; }
  var ft = Math.log(f/ISO_FREQS[fi])/ISO_LOG_SPAN_R[fi];
  var _Xm = Math.exp(phon*0.06907755278982138) - ISO_POW_0072;
  if (ft === 0){
    var _Af0 = ISO_POW_A[fi]*_Xm + ISO_POW_B[fi];
    if (!(_Af0 > 0) || !isFinite(_Af0)) _Af0 = 1e-12;
    return (4.3429448190325175/ISO_AF[fi])*Math.log(_Af0) - ISO_LU[fi];
  }
  if (ft === 1){
    var _Af1 = ISO_POW_A[fi+1]*_Xm + ISO_POW_B[fi+1];
    if (!(_Af1 > 0) || !isFinite(_Af1)) _Af1 = 1e-12;
    return (4.3429448190325175/ISO_AF[fi+1])*Math.log(_Af1) - ISO_LU[fi+1];
  }
  var _Af0 = ISO_POW_A[fi]*_Xm + ISO_POW_B[fi];
  if (!(_Af0 > 0) || !isFinite(_Af0)) _Af0 = 1e-12;
  var _Af1 = ISO_POW_A[fi+1]*_Xm + ISO_POW_B[fi+1];
  if (!(_Af1 > 0) || !isFinite(_Af1)) _Af1 = 1e-12;
  return ((4.3429448190325175/ISO_AF[fi])*Math.log(_Af0) - ISO_LU[fi])*(1-ft) + ((4.3429448190325175/ISO_AF[fi+1])*Math.log(_Af1) - ISO_LU[fi+1])*ft;
}

function isoPhonFromSpl(splDb, f){
  if (typeof splDb !== "number" || !isFinite(splDb)) splDb = 60; if (typeof f !== "number" || !isFinite(f)) f = 1000;
  var _isoN = ISO_FREQS.length; f = Math.max(ISO_FREQS[0], Math.min(ISO_FREQS[_isoN-1], f));
  var fi = 0;
  { var _lo = 0, _hi = _isoN - 1;
    while (_lo < _hi){ var _m = (_lo + _hi) >> 1; if (ISO_FREQS[_m] < f) _lo = _m + 1; else _hi = _m; }
    fi = _lo - 1; if (fi < 0) fi = 0; if (fi > _isoN - 2) fi = _isoN - 2; }
  var ft = Math.log(f/ISO_FREQS[fi])/ISO_LOG_SPAN_R[fi];
  if (ft === 0) return isoPhonIdx(fi, splDb);
  if (ft === 1) return isoPhonIdx(fi+1, splDb);
  var af0 = ISO_AF[fi], af1 = ISO_AF[fi+1], lu0 = ISO_LU[fi], lu1 = ISO_LU[fi+1];
  var A0 = ISO_POW_A[fi], A1 = ISO_POW_A[fi+1], B0 = ISO_POW_B[fi], B1 = ISO_POW_B[fi+1];
  var omft = 1-ft;
  var _c0 = omft*(10/af0), _c1 = ft*(10/af1), _cLu = lu0*omft + lu1*ft;
  var _Bp0 = B0 - A0*ISO_POW_0072, _Bp1 = B1 - A1*ISO_POW_0072;
  var _d0 = _c0*0.4342944819032518, _d1 = _c1*0.4342944819032518;
  function splAt(p){
    var X = Math.exp(p*0.06907755278982138);
    var Af0 = A0*X+_Bp0; if (!(Af0>0)||!isFinite(Af0)) Af0=1e-12;
    var Af1 = A1*X+_Bp1; if (!(Af1>0)||!isFinite(Af1)) Af1=1e-12;
    return _d0*Math.log(Af0) + _d1*Math.log(Af1) - _cLu;
  }
  var lo = splAt(0), hi = splAt(90);
  if (splDb < lo || splDb > hi){

    var _a2 = -30, _b2 = 120, _sa2 = splAt(_a2), _sb2 = splAt(_b2);
    if (splDb >= _sa2 && splDb <= _sb2){
      var _a = _a2, _b = _b2, _m, _s, _sa = _sa2, _sb = _sb2;
      for (var _it = 0; _it < 60; _it++){
        _m = 0.5*(_a+_b);
        _s = splAt(_m);
        if (_s < splDb){ _a = _m; _sa = _s; } else { _b = _m; _sb = _s; }
        if (_b - _a < 1e-5) break;
      }
      var _r = _a + (splDb - _sa)*(_b - _a)/(_sb - _sa);
      if (!(_r >= _a && _r <= _b)) _r = 0.5*(_a+_b);
      return _r;
    }
    return isoPhonIdx(fi, splDb)*(1-ft) + isoPhonIdx(fi+1, splDb)*ft;
  }
  var a = 0, b = 90, m, s, sa = lo, sb = hi, _side = 0;
  for (var it = 0; it < 60; it++){
    m = a + (splDb - sa)*(b - a)/(sb - sa);
    if (!(m > a && m < b)) m = 0.5*(a+b);
    s = splAt(m);
    if (s < splDb){ a = m; sa = s; if (_side < 0) sb = 0.5*(sb + splDb); _side = -1; }
    else if (s > splDb){ b = m; sb = s; if (_side > 0) sa = 0.5*(sa + splDb); _side = 1; }
    else { a = m; b = m; sa = s; sb = s; break; }
    if (Math.abs(s - splDb) < 1e-12) { a = m; b = m; sa = s; sb = s; break; }
    if (b - a < 1e-5) break;
  }

  var r = a + (splDb - sa)*(b - a)/(sb - sa);
  if (!(r >= a && r <= b)) r = 0.5*(a+b);
  return r;
}

function isoValidityCheck(phon, f){
  if (typeof phon !== "number" || !isFinite(phon)) phon = 80; if (typeof f !== "number" || !isFinite(f)) f = 1000;
  if (phon < 20) return "Dưới 20 phon: vùng nội suy giữa ngưỡng nghe (2.4 phon tại 1 kHz) và contour 20 phon — độ tin cậy thấp hơn.";
  if (f >= 5000 && phon > 80) return "Trên 80 phon ở dải 5-12,5 kHz nằm ngoài miền định nghĩa của ISO 226:2023.";
  if (phon > 90) return "Trên 90 phon nằm ngoài miền định nghĩa của ISO 226:2023.";
  return "";
}

function isoCompDb(listen, ref, f){
  if (typeof listen !== "number") listen = 80; if (typeof ref !== "number") ref = 80; if (typeof f !== "number") f = 1000;
  if (listen === ref) return 0;
  listen = Math.max(0, Math.min(90, listen));
  ref = Math.max(0, Math.min(90, ref));
  if (listen !== listen) listen = 80;
  if (ref !== ref) ref = 80;
  if (listen === ref) return 0;

  if (!isFinite(f)) f = 1000;
  f = Math.max(ISO_FREQS[0], Math.min(ISO_FREQS[ISO_FREQS.length-1], f));
  var fi = 0;
  { var _lo = 0, _hi = ISO_FREQS.length - 1;
    while (_lo < _hi){ var _m = (_lo + _hi) >> 1; if (ISO_FREQS[_m] < f) _lo = _m + 1; else _hi = _m; }
    fi = _lo - 1; if (fi < 0) fi = 0; if (fi > ISO_FREQS.length - 2) fi = ISO_FREQS.length - 2; }
  var ft = Math.log(f/ISO_FREQS[fi])/ISO_LOG_SPAN_R[fi];

  var _Xml = Math.exp(listen*0.06907755278982138) - ISO_POW_0072, _Xmr = Math.exp(ref*0.06907755278982138) - ISO_POW_0072;
  var _sl, _sr, _Af;
  if (ft === 0){
    _Af = ISO_POW_A[fi]*_Xml + ISO_POW_B[fi]; if (!(_Af > 0) || !isFinite(_Af)) _Af = 1e-12;
    _sl = (4.3429448190325175/ISO_AF[fi])*Math.log(_Af) - ISO_LU[fi];
    _Af = ISO_POW_A[fi]*_Xmr + ISO_POW_B[fi]; if (!(_Af > 0) || !isFinite(_Af)) _Af = 1e-12;
    _sr = (4.3429448190325175/ISO_AF[fi])*Math.log(_Af) - ISO_LU[fi];
  } else if (ft === 1){
    _Af = ISO_POW_A[fi+1]*_Xml + ISO_POW_B[fi+1]; if (!(_Af > 0) || !isFinite(_Af)) _Af = 1e-12;
    _sl = (4.3429448190325175/ISO_AF[fi+1])*Math.log(_Af) - ISO_LU[fi+1];
    _Af = ISO_POW_A[fi+1]*_Xmr + ISO_POW_B[fi+1]; if (!(_Af > 0) || !isFinite(_Af)) _Af = 1e-12;
    _sr = (4.3429448190325175/ISO_AF[fi+1])*Math.log(_Af) - ISO_LU[fi+1];
  } else {
    _Af = ISO_POW_A[fi]*_Xml + ISO_POW_B[fi]; if (!(_Af > 0) || !isFinite(_Af)) _Af = 1e-12;
    _sl = ((4.3429448190325175/ISO_AF[fi])*Math.log(_Af) - ISO_LU[fi])*(1-ft);
    _Af = ISO_POW_A[fi+1]*_Xml + ISO_POW_B[fi+1]; if (!(_Af > 0) || !isFinite(_Af)) _Af = 1e-12;
    _sl += ((4.3429448190325175/ISO_AF[fi+1])*Math.log(_Af) - ISO_LU[fi+1])*ft;
    _Af = ISO_POW_A[fi]*_Xmr + ISO_POW_B[fi]; if (!(_Af > 0) || !isFinite(_Af)) _Af = 1e-12;
    _sr = ((4.3429448190325175/ISO_AF[fi])*Math.log(_Af) - ISO_LU[fi])*(1-ft);
    _Af = ISO_POW_A[fi+1]*_Xmr + ISO_POW_B[fi+1]; if (!(_Af > 0) || !isFinite(_Af)) _Af = 1e-12;
    _sr += ((4.3429448190325175/ISO_AF[fi+1])*Math.log(_Af) - ISO_LU[fi+1])*ft;
  }
  return (_sl - listen) - (_sr - ref);
}
function clampPsy(v, lo, hi){ if (typeof v !== "number" || typeof lo !== "number" || typeof hi !== "number" || lo !== lo || hi !== hi) return NaN; return v < lo ? lo : (v > hi ? hi : v); }

var LOUD_SECS = [
  { type:"lowshelf", freq:90, q:0.707 },
  { type:"peaking", freq:200, q:0.8 },
  { type:"peaking", freq:600, q:1.0 },
  { type:"peaking", freq:1500, q:1.0 },
  { type:"peaking", freq:4000, q:1.0 },
  { type:"highshelf", freq:9000, q:0.707 } ];
var LOUD_FIT_CC = { key:"", v:null, _l:null, _r:null, _fs:null };

var ISO_TRIG = { key: 0, v: null };
var LOUD_FIT_TRIG = { key: 0, v: null };

function loudTrigFor(cache, freqs, fs){
  if (cache.v && cache._f === freqs && Object.is(cache._fs, fs) && cache._snap && cache._snap.length === freqs.length){
    var _same = true, _j;
    for (_j=0;_j<freqs.length;_j++) if (!Object.is(cache._snap[_j], freqs[_j])){ _same = false; break; }
    if (_same) return cache.v;
  }
  var sig = fs + '|' + freqs.length + '|' + freqs.join(',');
  if (cache.key === sig && cache.v && cache._snap && cache._snap.length === freqs.length){ var _sigSame = true, _sj; for (_sj=0;_sj<freqs.length;_sj++) if (!Object.is(cache._snap[_sj], freqs[_sj])){ _sigSame = false; break; } if (_sigSame){ cache._f = freqs; cache._fs = fs; cache._snap = freqs.slice(); return cache.v; } }
  var v = new Float64Array(freqs.length*4), i;
  for (i=0;i<freqs.length;i++){
    var w = 2*Math.PI*freqs[i]/fs, cw = Math.cos(w), sw = Math.sin(w);
    v[4*i] = cw; v[4*i+1] = sw; v[4*i+2] = 2*cw*cw - 1; v[4*i+3] = 2*sw*cw;
  }
  cache.key = sig; cache.v = v; cache._f = freqs; cache._fs = fs; cache._snap = freqs.slice();
  return v;
}
function loudRespDb(gains, f, fs){
  if (!(Array.isArray(gains) || (ArrayBuffer.isView(gains) && !(gains instanceof DataView))) || typeof f !== "number" || typeof fs !== "number") return 0;
  var s = 0, i;
  for (i=0;i<LOUD_SECS.length;i++){ if (typeof gains[i] === "number" && gains[i] !== 0) s += biquadMagDb(rbjCoeffs(LOUD_SECS[i].type, LOUD_SECS[i].freq, gains[i], LOUD_SECS[i].q, fs), f, fs); }
  return s;
}

function loudRespDbT(cc, g, cw, sw, cw2, sw2){
  if (!Array.isArray(cc) || !(Array.isArray(g) || (ArrayBuffer.isView(g) && !(g instanceof DataView))) || typeof cw !== "number" || typeof sw !== "number" || typeof cw2 !== "number" || typeof sw2 !== "number" || !isFinite(cw) || !isFinite(sw) || !isFinite(cw2) || !isFinite(sw2)) return 0;
  var pr = 1, i, _ovf = false;
  for (i=0;i<LOUD_SECS.length;i++){
    if (typeof g[i] === "number" && g[i] !== 0 && isFinite(g[i])){
      var c = cc[i];
      if (!c || typeof c !== "object" || Array.isArray(c) || typeof c.b0 !== "number" || typeof c.b1 !== "number" || typeof c.b2 !== "number" || typeof c.a1 !== "number" || typeof c.a2 !== "number" || !isFinite(c.b0) || !isFinite(c.b1) || !isFinite(c.b2) || !isFinite(c.a1) || !isFinite(c.a2)) continue;
      var nr = c.b0 + c.b1*cw + c.b2*cw2, ni = -(c.b1*sw + c.b2*sw2);
      var dr = 1 + c.a1*cw + c.a2*cw2, di = -(c.a1*sw + c.a2*sw2);
      var _r = Math.max(1e-18,(nr*nr+ni*ni)/Math.max(1e-24,(dr*dr+di*di)));
      if (!isFinite(_r)) _ovf = true; else pr *= _r;
    }
  }
  if (_ovf || !isFinite(pr)){
    var _ls = 0;
    for (i=0;i<LOUD_SECS.length;i++){
      if (typeof g[i] === "number" && g[i] !== 0 && isFinite(g[i])){
        var _c2 = cc[i];
        if (!_c2 || typeof _c2 !== "object" || Array.isArray(_c2) || typeof _c2.b0 !== "number" || typeof _c2.b1 !== "number" || typeof _c2.b2 !== "number" || typeof _c2.a1 !== "number" || typeof _c2.a2 !== "number" || !isFinite(_c2.b0) || !isFinite(_c2.b1) || !isFinite(_c2.b2) || !isFinite(_c2.a1) || !isFinite(_c2.a2)) continue;
        var _sb = Math.max(Math.abs(_c2.b0), Math.abs(_c2.b1), Math.abs(_c2.b2));
        if (!(_sb > 0)){ _ls += Math.log(1e-18); continue; }
        var _sa = Math.max(1, Math.abs(_c2.a1), Math.abs(_c2.a2));
        var _nr2 = (_c2.b0/_sb) + (_c2.b1/_sb)*cw + (_c2.b2/_sb)*cw2, _ni2 = -((_c2.b1/_sb)*sw + (_c2.b2/_sb)*sw2);
        var _dr2 = (1/_sa) + (_c2.a1/_sa)*cw + (_c2.a2/_sa)*cw2, _di2 = -((_c2.a1/_sa)*sw + (_c2.a2/_sa)*sw2);
        var _num2 = _nr2*_nr2 + _ni2*_ni2, _den2 = _dr2*_dr2 + _di2*_di2;
        var _lr = Math.log(Math.max(1e-18, _num2)) + 2*Math.log(_sb) - Math.max(Math.log(1e-24), _den2 > 0 ? Math.log(_den2) + 2*Math.log(_sa) : -Infinity);
        _ls += Math.max(Math.log(1e-18), _lr);
      }
    }
    return 4.3429448190325175*_ls;
  }
  return pr === 1 ? 0 : 4.3429448190325175*Math.log(pr);
}

function loudSecRatio(c, cw, sw, cw2, sw2){
  if (!c || typeof c !== "object" || Array.isArray(c) || typeof c.b0 !== "number" || typeof c.b1 !== "number" || typeof c.b2 !== "number" || typeof c.a1 !== "number" || typeof c.a2 !== "number" || typeof cw !== "number" || typeof sw !== "number" || !isFinite(c.b0) || !isFinite(c.b1) || !isFinite(c.b2) || !isFinite(c.a1) || !isFinite(c.a2) || !isFinite(cw) || !isFinite(sw)) return 1;
  var _b2 = c.b2, _a2 = c.a2, _nb = c.b1 + 2*_b2*cw, _na = c.a1 + 2*_a2*cw;
  var nr = (c.b0 - _b2) + cw*_nb, ni = -sw*_nb, dr = (1 - _a2) + cw*_na, di = -sw*_na;
  var _num = nr*nr+ni*ni, _den = dr*dr+di*di;
  var _r = Math.max(1e-18,_num/Math.max(1e-24,_den));
  if (isFinite(_num) && isFinite(_den)) return isFinite(_r) ? _r : 1;
  if (cw > 1 || cw < -1 || sw > 1 || sw < -1) return isFinite(_r) ? _r : 1;
  var _sb = Math.max(Math.abs(c.b0),Math.abs(c.b1),Math.abs(_b2));
  if (!(_sb > 0)) return 1e-18;
  var _sa = Math.max(1,Math.abs(c.a1),Math.abs(_a2));
  var _nb2 = c.b1/_sb + 2*(_b2/_sb)*cw, _na2 = c.a1/_sa + 2*(_a2/_sa)*cw;
  var _nr2 = (c.b0/_sb - _b2/_sb) + cw*_nb2, _ni2 = -sw*_nb2;
  var _dr2 = (1/_sa - _a2/_sa) + cw*_na2, _di2 = -sw*_na2;
  var _num2 = _nr2*_nr2 + _ni2*_ni2, _den2 = _dr2*_dr2 + _di2*_di2;
  if (!(_num2 > 0)) return 1e-18;
  var _lr = Math.log(_num2) + 2*Math.log(_sb) - Math.max(Math.log(1e-24), _den2 > 0 ? Math.log(_den2) + 2*Math.log(_sa) : -Infinity);
  var _r2 = Math.exp(_lr);
  return isFinite(_r2) ? Math.max(1e-18,_r2) : 1;
}

function loudRespPrT(cc, g, cw, sw, cw2, sw2, rat){
  if (!Array.isArray(cc) || !(Array.isArray(g) || (ArrayBuffer.isView(g) && !(g instanceof DataView))) || typeof cw !== "number" || typeof sw !== "number" || typeof cw2 !== "number" || typeof sw2 !== "number" || !(Array.isArray(rat) || (ArrayBuffer.isView(rat) && !(rat instanceof DataView) && !(typeof BigInt64Array !== "undefined" && (rat instanceof BigInt64Array || rat instanceof BigUint64Array))))) return 1;
  var pr = 1, i;
  for (i=0;i<LOUD_SECS.length;i++){
    if (typeof g[i] === "number" && g[i] !== 0){ var _c = cc[i]; var _r = (_c && typeof _c === "object" && !Array.isArray(_c)) ? loudSecRatio(_c, cw, sw, cw2, sw2) : 1; rat[i] = _r; pr *= _r; }
    else rat[i] = 1;
  }
  return pr;
}

function loudGainsFor(listen, ref, fs){
  fs = fs || 48000;
  if (typeof listen === "number" && typeof ref === "number" && typeof fs === "number" && LOUD_FIT_CC.v && Object.is(LOUD_FIT_CC._l, listen) && Object.is(LOUD_FIT_CC._r, ref) && Object.is(LOUD_FIT_CC._fs, fs)) return LOUD_FIT_CC.v.slice();
  var key = listen + "|" + ref + "|" + fs;
  var n = LOUD_SECS.length, g = new Array(n), i, k;
  for (i=0;i<n;i++) g[i] = 0;
  var grid = ISO_FREQS, _gn = grid.length, target = new Array(_gn);
  var _Lc = Math.max(0, Math.min(90, listen)), _Rc = Math.max(0, Math.min(90, ref));
  var _Lp = Math.max(0, Math.min(90, isFinite(_Lc) ? _Lc : 80)), _Rp = Math.max(0, Math.min(90, isFinite(_Rc) ? _Rc : 80));
  var _Xl = Math.exp(_Lp*0.06907755278982138), _Xr = Math.exp(_Rp*0.06907755278982138);
  for (i=0;i<_gn;i++) target[i] = (isoSplIdxX(i, _Xl) - _Lp) - (isoSplIdxX(i, _Xr) - _Rp);
  var maxT = 0; for (i=0;i<_gn;i++){ var _at = Math.abs(target[i]); if (_at > maxT) maxT = _at; }
  if (maxT > 1e-9){
    var _ckA = [1,1,1,1,1,1];
    var _res = new Float64Array(grid.length), _J = new Float64Array(grid.length*n);
    var _ccBase = [null,null,null,null,null,null], _lccK = [null,null,null,null,null,null];
    var _A = new Float64Array(n*n), _b = new Float64Array(n), _M = new Float64Array(n*(n+1));
    var _lt = loudTrigFor(ISO_TRIG, grid, fs);
    for (var it=0; it<12; it++){
      for (k=0;k<n;k++) _ccBase[k] = g[k] !== 0 ? rbjCoeffs(LOUD_SECS[k].type, LOUD_SECS[k].freq, g[k], LOUD_SECS[k].q, fs) : null;

      for (k=0;k<n;k++){
        var _lg2 = g[k] + 0.05;
        _lccK[k] = _lg2 !== 0 ? rbjCoeffs(LOUD_SECS[k].type, LOUD_SECS[k].freq, _lg2, LOUD_SECS[k].q, fs) : null;
      }
      for (i=0;i<grid.length;i++){
        var _lcw = _lt[4*i], _lsw = _lt[4*i+1], _lcw2 = _lt[4*i+2], _lsw2 = _lt[4*i+3];
        var _prB = loudRespPrT(_ccBase, g, _lcw, _lsw, _lcw2, _lsw2, _ckA);
        var base = _prB === 1 ? 0 : 4.3429448190325175*Math.log(_prB);
        _res[i] = target[i] - base;
        for (k=0;k<n;k++){
          var _ck = _ckA[k];
          var _ckp = _lccK[k] ? loudSecRatio(_lccK[k], _lcw, _lsw, _lcw2, _lsw2) : 1;
          var _rr = _ckp / _ck;
          _J[i*n+k] = _rr === 1 ? 0 : 86.85889638065036*Math.log(_rr);
        }
      }
      for (var a=0;a<n;a++){
        var bv = 0, _cbv = 0;
        for (var bb=0;bb<n;bb++){
          var v;
          if (bb < a) v = _A[bb*n+a];
          else if (bb === a) { v = 0; var _ia = a; for (i=0;i<_gn;i++){ var _ja = _J[_ia]; _ia += n; v += _ja*_ja; var _t2 = _ja*_res[i]; var _ky2 = _t2 - _cbv; var _kt2 = bv + _ky2; _cbv = (_kt2 - bv) - _ky2; bv = _kt2; } v += 1e-6; }
          else { v = 0; var _ia2 = a, _ib = bb; for (i=0;i<_gn;i++){ v += _J[_ia2]*_J[_ib]; _ia2 += n; _ib += n; } }
          _A[a*n+bb] = v;
        }
        _b[a] = bv;
      }

      for (a=0;a<n;a++){ for (var cc=0;cc<n;cc++) _M[a*(n+1)+cc] = _A[a*n+cc]; _M[a*(n+1)+n] = _b[a]; }
      var ok = true;
      for (var c=0;c<n;c++){
        var p = c; for (var rr=c+1;rr<n;rr++) if (Math.abs(_M[rr*(n+1)+c]) > Math.abs(_M[p*(n+1)+c])) p = rr;
        if (p !== c) for (var cc2=0;cc2<=n;cc2++){ var _tmp = _M[c*(n+1)+cc2]; _M[c*(n+1)+cc2] = _M[p*(n+1)+cc2]; _M[p*(n+1)+cc2] = _tmp; }
        var d = _M[c*(n+1)+c]; if (Math.abs(d) < 1e-12){ ok = false; break; }
        for (rr=0;rr<n;rr++){ if (rr === c) continue; var fac = _M[rr*(n+1)+c]/d; for (var cc=c;cc<=n;cc++) _M[rr*(n+1)+cc] -= fac*_M[c*(n+1)+cc]; }
      }
      if (!ok) break;
      var maxStep = 0;
      for (k=0;k<n;k++){
        var dg = _M[k*(n+1)+n]/_M[k*(n+1)+k];
        if (!isFinite(dg)){ ok = false; break; }
        var _ng = clampPsy(g[k]+dg, -15, 15);
        var _pinned = (_ng === 15 && dg > 0) || (_ng === -15 && dg < 0);
        g[k] = _ng;
        if (!_pinned && Math.abs(dg) > maxStep) maxStep = Math.abs(dg);
      }
      if (!ok) break;
      if (maxStep < 0.01) break;
    }

    {
      var _pPinned = false;
      for (k=0;k<n;k++) if (g[k] === 15 || g[k] === -15){ _pPinned = true; break; }
      if (_pPinned){
        var _pSteps = [2,1,0.5,0.25,0.1,0.05];
        var _pLt = _lt;
        var _pSe = function(gg){
          var _cc = [null,null,null,null,null,null], _k2;
          for (_k2=0;_k2<n;_k2++) _cc[_k2] = gg[_k2] !== 0 ? rbjCoeffs(LOUD_SECS[_k2].type, LOUD_SECS[_k2].freq, gg[_k2], LOUD_SECS[_k2].q, fs) : null;
          var _se = 0;
          for (var _i2=0;_i2<grid.length;_i2++){
            var _e = loudRespDbT(_cc, gg, _pLt[4*_i2], _pLt[4*_i2+1], _pLt[4*_i2+2], _pLt[4*_i2+3]) - target[_i2];
            _se += _e*_e;
          }
          return _se;
        };
        var _pBest = _pSe(g);
        for (var _s2=0;_s2<_pSteps.length;_s2++){
          var _st=_pSteps[_s2], _imp=true, _gd=0;
          while (_imp && _gd++<20){
            _imp=false;
            for (var _k3=0;_k3<n;_k3++) for (var _d3=-1;_d3<=1;_d3+=2){
              var _old=g[_k3], _nv=_old+_d3*_st; if(_nv>15)_nv=15; if(_nv<-15)_nv=-15; if(_nv===_old)continue;
              g[_k3]=_nv; var _r=_pSe(g);
              if (_r<_pBest){ _pBest=_r; _imp=true; } else g[_k3]=_old;
            }
          }
        }
      }
    }
    for (k=0;k<n;k++) if (!isFinite(g[k])) g[k] = 0;
  }
  LOUD_FIT_CC.key = key; LOUD_FIT_CC.v = g.slice(); LOUD_FIT_CC._l = typeof listen === "number" ? listen : null; LOUD_FIT_CC._r = typeof ref === "number" ? ref : null; LOUD_FIT_CC._fs = typeof fs === "number" ? fs : null;
  return g.slice();
}

var LOUD_FIT_FREQS = [];
for (var _lffI = 0; _lffI < 49; _lffI++) LOUD_FIT_FREQS.push(20*Math.exp(_lffI*0.13411982603617503));
var LOUD_FIT_FI = [], LOUD_FIT_FT = [];
for (var _lffJ = 0; _lffJ < LOUD_FIT_FREQS.length; _lffJ++){
  var _lffF = LOUD_FIT_FREQS[_lffJ];
  if (!isFinite(_lffF)) _lffF = 1000;
  var _lffFc = Math.max(ISO_FREQS[0], Math.min(ISO_FREQS[ISO_FREQS.length-1], _lffF));
  var _lffFi = 0; while (_lffFi < ISO_FREQS.length-2 && ISO_FREQS[_lffFi+1] < _lffFc) _lffFi++;
  LOUD_FIT_FI[_lffJ] = _lffFi;
  LOUD_FIT_FT[_lffJ] = Math.log(_lffFc/ISO_FREQS[_lffFi])/ISO_LOG_SPAN_R[_lffFi];
}

var LOUD_FIT_COMP = { key: "", v: null, _l: null, _r: null };
var LOUD_FIT_TL = { k: null, v: null }, LOUD_FIT_TR = { k: null, v: null };
var LOUD_FIT_CS = { fs: 0, g: null, v: null };
var LOUD_FIT_RES = { fs: 0, listen: 0, ref: 0, g: null, rms: 0, max: 0, maxf: 0 };

function loudFitError(gains, listen, ref, fs){
  fs = (typeof fs === "number" && fs) ? fs : 48000;
  if (typeof listen !== "number") listen = NaN;
  if (typeof ref !== "number") ref = NaN;
  if (!Array.isArray(gains) && !(typeof ArrayBuffer !== "undefined" && ArrayBuffer.isView(gains))){ gains = new Array(LOUD_SECS.length); for (var _gz = 0; _gz < gains.length; _gz++) gains[_gz] = 0; }
  else { for (var _gk = 0; _gk < LOUD_SECS.length; _gk++) if (typeof gains[_gk] !== "number"){ var _gc = new Array(LOUD_SECS.length); for (var _gj = 0; _gj < LOUD_SECS.length; _gj++) _gc[_gj] = typeof gains[_gj] === "number" ? gains[_gj] : 0; gains = _gc; break; } }
  var se = 0, mx = 0, mxf = 0, i, k, _sec = 0;
  if (Array.isArray(gains) && LOUD_FIT_RES.g && LOUD_FIT_RES.fs === fs && LOUD_FIT_RES.listen === listen && LOUD_FIT_RES.ref === ref && LOUD_FIT_RES.g.length === gains.length){
    var _resSame = true;
    for (k=0;k<LOUD_SECS.length;k++) if (gains[k] !== LOUD_FIT_RES.g[k]){ _resSame = false; break; }
    if (_resSame) return { rms: LOUD_FIT_RES.rms, max: LOUD_FIT_RES.max, maxf: LOUD_FIT_RES.maxf };
  }

  var cs = null;
  if (Array.isArray(gains) && LOUD_FIT_CS.g && LOUD_FIT_CS.fs === fs && LOUD_FIT_CS.g.length === gains.length){
    var _csSame = true;
    for (k=0;k<LOUD_SECS.length;k++) if (gains[k] !== LOUD_FIT_CS.g[k]){ _csSame = false; break; }
    if (_csSame) cs = LOUD_FIT_CS.v;
  }
  if (!cs){
    cs = new Array(LOUD_SECS.length);
    for (k=0;k<LOUD_SECS.length;k++) cs[k] = gains[k] !== 0 ? rbjCoeffs(LOUD_SECS[k].type, LOUD_SECS[k].freq, gains[k], LOUD_SECS[k].q, fs) : null;
    if (Array.isArray(gains)){ LOUD_FIT_CS.fs = fs; LOUD_FIT_CS.g = gains.slice(); LOUD_FIT_CS.v = cs; }
  }

  var _comp = (Object.is(LOUD_FIT_COMP._l, listen) && Object.is(LOUD_FIT_COMP._r, ref) && LOUD_FIT_COMP.v) ? LOUD_FIT_COMP.v : null;
  if (!_comp){
    var _Lc = Math.max(0, Math.min(90, listen)), _Rc = Math.max(0, Math.min(90, ref));
    var _Lp = Math.max(0, Math.min(90, isFinite(_Lc) ? _Lc : 80));
    var _Rp = Math.max(0, Math.min(90, isFinite(_Rc) ? _Rc : 80));
    var _Xl = Math.exp(_Lp*0.06907755278982138), _Xr = Math.exp(_Rp*0.06907755278982138);
    var _tL, _tR, _ti;

    if (LOUD_FIT_TL.k === _Lp && LOUD_FIT_TL.v){ _tL = LOUD_FIT_TL.v; }
    else { _tL = new Array(ISO_FREQS.length); for (_ti=0; _ti<ISO_FREQS.length; _ti++) _tL[_ti] = isoSplIdxX(_ti, _Xl); LOUD_FIT_TL.k = _Lp; LOUD_FIT_TL.v = _tL; }
    if (LOUD_FIT_TR.k === _Rp && LOUD_FIT_TR.v){ _tR = LOUD_FIT_TR.v; }
    else { _tR = new Array(ISO_FREQS.length); for (_ti=0; _ti<ISO_FREQS.length; _ti++) _tR[_ti] = isoSplIdxX(_ti, _Xr); LOUD_FIT_TR.k = _Rp; LOUD_FIT_TR.v = _tR; }

    _comp = new Array(49);
    for (i=0;i<49;i++){
      var _fi = LOUD_FIT_FI[i], _ft = LOUD_FIT_FT[i], _sL, _sR;
      if (_ft === 0){ _sL = _tL[_fi]; _sR = _tR[_fi]; }
      else if (_ft === 1){ _sL = _tL[_fi+1]; _sR = _tR[_fi+1]; }
      else { _sL = _tL[_fi]*(1-_ft) + _tL[_fi+1]*_ft; _sR = _tR[_fi]*(1-_ft) + _tR[_fi+1]*_ft; }

      _comp[i] = (_sL - _Lp) - (_sR - _Rp);
    }
    LOUD_FIT_COMP._l = listen; LOUD_FIT_COMP._r = ref; LOUD_FIT_COMP.v = _comp;
  }
  var _lt = loudTrigFor(LOUD_FIT_TRIG, LOUD_FIT_FREQS, fs);

  var _zero = Array.isArray(gains);
  if (_zero){ for (k=0;k<LOUD_SECS.length;k++) if (gains[k] !== 0){ _zero = false; break; } }
  if (_zero){
    for (i=0;i<49;i++){
      var e = 0 - _comp[i];
      { var _sq = e*e; if (isFinite(_sq) && isFinite(se)){ var _ky = _sq - _sec; var _kt = se + _ky; _sec = (_kt - se) - _ky; se = _kt; } else se += _sq; } if (Math.abs(e) > mx){ mx = Math.abs(e); mxf = LOUD_FIT_FREQS[i]; }
    }
  } else {
    var _aB0 = new Array(LOUD_SECS.length), _aB1 = new Array(LOUD_SECS.length), _aB2 = new Array(LOUD_SECS.length), _aA1 = new Array(LOUD_SECS.length), _aA2 = new Array(LOUD_SECS.length), _aD0 = new Array(LOUD_SECS.length);
    var _na = 0;
    for (k=0;k<LOUD_SECS.length;k++) if (gains[k] !== 0){ var _c = cs[k]; _aB0[_na] = _c.b0 - _c.b2; _aB1[_na] = _c.b1; _aB2[_na] = 2*_c.b2; _aA1[_na] = _c.a1; _aA2[_na] = 2*_c.a2; _aD0[_na] = 1 - _c.a2; _na++; }
    for (i=0;i<49;i++){
      var f = LOUD_FIT_FREQS[i];
      var _fcw = _lt[4*i], _fsw = _lt[4*i+1];
      var _pr = 1; for (var _j=0;_j<_na;_j++){ var _nb = _aB1[_j] + _aB2[_j]*_fcw, _na2 = _aA1[_j] + _aA2[_j]*_fcw; var _nr = _aB0[_j] + _fcw*_nb, _ni = -_fsw*_nb; var _dr = _aD0[_j] + _fcw*_na2, _di = -_fsw*_na2; _pr *= Math.max(1e-18,(_nr*_nr+_ni*_ni)/Math.max(1e-24,(_dr*_dr+_di*_di))); } var s = _pr === 1 ? 0 : 4.3429448190325175*Math.log(_pr);
      var e = s - _comp[i];
      { var _sq = e*e; if (isFinite(_sq) && isFinite(se)){ var _ky = _sq - _sec; var _kt = se + _ky; _sec = (_kt - se) - _ky; se = _kt; } else se += _sq; } if (Math.abs(e) > mx){ mx = Math.abs(e); mxf = f; }
    }
  }
  var _res = { rms: Math.sqrt(se/49), max: mx, maxf: mxf };
  if (Array.isArray(gains)){ LOUD_FIT_RES.fs = fs; LOUD_FIT_RES.listen = listen; LOUD_FIT_RES.ref = ref; LOUD_FIT_RES.g = gains.slice(); LOUD_FIT_RES.rms = _res.rms; LOUD_FIT_RES.max = _res.max; LOUD_FIT_RES.maxf = _res.maxf; }
  return _res;
}

var PSY = {
  bypassAll: false,
  loud:  { on:false, ref:80, listen:80, cur:[0,0,0,0,0,0], tgt:[0,0,0,0,0,0] },
  notch: { on:false, freq:7200, depth:-5, q:4 },
  cross: { on:false, mix:35, itdMs:0.30, preset:"studio" },
  dyn:   {},
  calFreq: 7000
};
var PSY_ID = { b0:1, b1:0, b2:0, a1:0, a2:0 };

var PSY_CC = { key: "", v: null };
function psychoCoeffs(fs){
  if (!Array.isArray(PSY.loud.cur)) PSY.loud.cur = [0,0,0,0,0,0];
  var _pc = PSY.loud.cur, _by = PSY.bypassAll, _on = PSY.loud.on, _nt = PSY.notch, _non = (!_by && _nt) ? _nt.on : false, _nf = _non ? _nt.freq : 0, _nd = _non ? _nt.depth : 0, _nq = _non ? _nt.q : 0, _c0, _c1, _c2, _c3, _c4, _c5;
  if (_pc.length === 6){ _c0 = _pc[0]; _c1 = _pc[1]; _c2 = _pc[2]; _c3 = _pc[3]; _c4 = _pc[4]; _c5 = _pc[5];
    if (PSY_CC.v && PSY_CC.key === PSY_CC._skey && PSY_CC._fs === fs && PSY_CC._by === _by && PSY_CC._on === _on && PSY_CC._c0 === _c0 && PSY_CC._c1 === _c1 && PSY_CC._c2 === _c2 && PSY_CC._c3 === _c3 && PSY_CC._c4 === _c4 && PSY_CC._c5 === _c5 && PSY_CC._non === _non && PSY_CC._nf === _nf && PSY_CC._nd === _nd && PSY_CC._nq === _nq) return PSY_CC.v;
  }
  var key = fs + "|" + (_by ? 1 : 0) + "|" + (_on ? 1 : 0) + "|" + (_non ? 1 : 0) + "|" + _nf + "|" + _nd + "|" + _nq + "|";
  if (_pc.length === 6){
    key += (typeof _c0 === "number" ? _c0 : _c0 == null ? "" : (typeof _c0 === "object" || typeof _c0 === "function") ? String(_c0) : _c0) + "," + (typeof _c1 === "number" ? _c1 : _c1 == null ? "" : (typeof _c1 === "object" || typeof _c1 === "function") ? String(_c1) : _c1) + "," + (typeof _c2 === "number" ? _c2 : _c2 == null ? "" : (typeof _c2 === "object" || typeof _c2 === "function") ? String(_c2) : _c2) + "," + (typeof _c3 === "number" ? _c3 : _c3 == null ? "" : (typeof _c3 === "object" || typeof _c3 === "function") ? String(_c3) : _c3) + "," + (typeof _c4 === "number" ? _c4 : _c4 == null ? "" : (typeof _c4 === "object" || typeof _c4 === "function") ? String(_c4) : _c4) + "," + (typeof _c5 === "number" ? _c5 : _c5 == null ? "" : (typeof _c5 === "object" || typeof _c5 === "function") ? String(_c5) : _c5);
  } else key += _pc.join(",");
  if (PSY_CC.key === key && PSY_CC.v){ if (typeof fs === "number" && _pc.length === 6 && typeof _c0 === "number" && typeof _c1 === "number" && typeof _c2 === "number" && typeof _c3 === "number" && typeof _c4 === "number" && typeof _c5 === "number"){ PSY_CC._fs = fs; PSY_CC._by = _by; PSY_CC._on = _on; PSY_CC._c0 = _c0; PSY_CC._c1 = _c1; PSY_CC._c2 = _c2; PSY_CC._c3 = _c3; PSY_CC._c4 = _c4; PSY_CC._c5 = _c5; PSY_CC._non = _non; PSY_CC._nf = _nf; PSY_CC._nd = _nd; PSY_CC._nq = _nq; PSY_CC._skey = key; } return PSY_CC.v; }
  var out;
  if (PSY.bypassAll) out = [PSY_ID, PSY_ID, PSY_ID, PSY_ID, PSY_ID, PSY_ID, PSY_ID];
  else {
    var _ln = LOUD_SECS.length, cs = new Array(_ln + 1), i;
    for (i=0;i<_ln;i++){
      cs[i] = (PSY.loud.on && PSY.loud.cur[i] !== 0) ? rbjCoeffs(LOUD_SECS[i].type, LOUD_SECS[i].freq, PSY.loud.cur[i], LOUD_SECS[i].q, fs) : PSY_ID;
    }
    var notch = PSY.notch.on ? rbjCoeffs("peaking", PSY.notch.freq, PSY.notch.depth, PSY.notch.q, fs) : PSY_ID;
    cs[_ln] = notch;
    out = cs;
  }
  PSY_CC.key = key; PSY_CC.v = out; if (typeof fs === "number" && _pc.length === 6 && typeof _c0 === "number" && typeof _c1 === "number" && typeof _c2 === "number" && typeof _c3 === "number" && typeof _c4 === "number" && typeof _c5 === "number"){ PSY_CC._fs = fs; PSY_CC._by = _by; PSY_CC._on = _on; PSY_CC._c0 = _c0; PSY_CC._c1 = _c1; PSY_CC._c2 = _c2; PSY_CC._c3 = _c3; PSY_CC._c4 = _c4; PSY_CC._c5 = _c5; PSY_CC._non = _non; PSY_CC._nf = _nf; PSY_CC._nd = _nd; PSY_CC._nq = _nq; PSY_CC._skey = key; }
  return out;
}
function psychoDbAt(f, fs){
  if (typeof f !== "number" || typeof fs !== "number" || !isFinite(f) || !isFinite(fs) || fs <= 0) return 0;
  var cs = psychoCoeffs(fs), s = 0;

  var cw, sw, _td = false, _pr = 1;
  for (var i=0;i<cs.length;i++) if (cs[i] !== PSY_ID){ if (!_td){ var w = 2*Math.PI*f/fs; cw = Math.cos(w); sw = Math.sin(w); _td = true; } var c = cs[i]; var _nb = c.b1 + 2*c.b2*cw, _na = c.a1 + 2*c.a2*cw; var nr = (c.b0 - c.b2) + cw*_nb, ni = -sw*_nb; var dr = (1 - c.a2) + cw*_na, di = -sw*_na; _pr *= Math.max(1e-18,(nr*nr+ni*ni)/Math.max(1e-24,(dr*dr+di*di))); }
  return _pr === 1 ? 0 : 4.342944819032518*Math.log(_pr);
}

function dynOffsetDb(levelDb, cfg){
  if (typeof levelDb !== "number" || !cfg || typeof cfg !== "object" || typeof cfg.thr !== "number" || typeof cfg.ratio !== "number" || typeof cfg.range !== "number" || !isFinite(levelDb) || !isFinite(cfg.thr) || !isFinite(cfg.ratio) || !isFinite(cfg.range)) return 0;
  if (levelDb <= cfg.thr) return 0;
  var _fac = 1 - 1/Math.max(1, cfg.ratio);
  if (_fac === 0) return cfg.range < 0 ? -0 : 0;
  var amt = (levelDb - cfg.thr) * _fac;
  var cap = Math.abs(cfg.range);
  if (amt > cap) amt = cap;
  return cfg.range < 0 ? -amt : amt;
}

function bandpassCoeffs(freq, q, fs){
  if(typeof freq!=="number" || typeof q!=="number" || typeof fs!=="number" || !isFinite(freq) || !isFinite(q) || !isFinite(fs) || fs<=0)
    return { b0:1, b1:0, b2:0, a1:0, a2:0 };
  freq = Math.min(Math.min(22000, 0.495*fs), Math.max(10, freq));
  q = Math.max(0.1, Math.min(30, q));
  var w0 = 2*Math.PI*freq/fs, cw = Math.cos(w0), sw = Math.sin(w0), al = sw/(2*q), a0 = 1+al;
  var oc = { b0: al/a0, b1: 0, b2: -al/a0, a1: -2*cw/a0, a2: (1-al)/a0 };
  if(!isFinite(oc.b0 + oc.b1 + oc.b2 + oc.a1 + oc.a2))
    return { b0:1, b1:0, b2:0, a1:0, a2:0 };
  return oc;
}
function lowpassCoeffs(freq, q, fs){
  if(typeof freq!=="number" || typeof q!=="number" || typeof fs!=="number" || !isFinite(freq) || !isFinite(q) || !isFinite(fs) || fs<=0)
    return { b0:1, b1:0, b2:0, a1:0, a2:0 };
  freq = Math.min(Math.min(22000, 0.495*fs), Math.max(10, freq));
  q = Math.max(0.1, Math.min(30, q));
  var w0 = 2*Math.PI*freq/fs, cw = Math.cos(w0), sw = Math.sin(w0), al = sw/(2*q), a0 = 1+al;
  var oc = { b0: ((1-cw)/2)/a0, b1: (1-cw)/a0, b2: ((1-cw)/2)/a0, a1: -2*cw/a0, a2: (1-al)/a0 };
  if(!isFinite(oc.b0 + oc.b1 + oc.b2 + oc.a1 + oc.a2))
    return { b0:1, b1:0, b2:0, a1:0, a2:0 };
  return oc;
}
function highpassCoeffs(freq, q, fs){
  if(typeof freq!=="number" || typeof q!=="number" || typeof fs!=="number" || !isFinite(freq) || !isFinite(q) || !isFinite(fs) || fs<=0)
    return { b0:1, b1:0, b2:0, a1:0, a2:0 };
  freq = Math.min(Math.min(22000, 0.495*fs), Math.max(10, freq));
  q = Math.max(0.1, Math.min(30, q));
  var w0 = 2*Math.PI*freq/fs, cw = Math.cos(w0), sw = Math.sin(w0), al = sw/(2*q), a0 = 1+al;
  var oc = { b0: ((1+cw)/2)/a0, b1: -(1+cw)/a0, b2: ((1+cw)/2)/a0, a1: -2*cw/a0, a2: (1-al)/a0 };
  if(!isFinite(oc.b0 + oc.b1 + oc.b2 + oc.a1 + oc.a2))
    return { b0:1, b1:0, b2:0, a1:0, a2:0 };
  return oc;
}

function dynScFor(i){
  var _dyn = (typeof PSY !== "undefined" && PSY && typeof PSY === "object" && PSY.dyn && typeof PSY.dyn === "object" && !Array.isArray(PSY.dyn)) ? PSY.dyn : null;
  var _bands = (typeof bands !== "undefined" && Array.isArray(bands)) ? bands : null;
  var d = _dyn ? _dyn[i] : null; if (!d || typeof d !== "object" || Array.isArray(d)) d = {};
  var b = _bands ? _bands[i] : null; if (!b || typeof b !== "object" || Array.isArray(b)) b = {};
  var _sf = (typeof d.scFreq === "number" || typeof d.scFreq === "string") ? Number(d.scFreq) : NaN;
  var _bf = (typeof b.freq === "number" || typeof b.freq === "string") ? Number(b.freq) : NaN;
  var f = isFinite(_sf) ? Math.max(20, Math.min(20000, _sf)) : ((isFinite(_bf) && _bf > 0) ? _bf : 1000);
  var _sq = (typeof d.scQ === "number" || typeof d.scQ === "string") ? Number(d.scQ) : NaN;
  var _bq = (typeof b.q === "number" || typeof b.q === "string") ? Number(b.q) : NaN;
  var q = isFinite(_sq) ? Math.max(0.3, Math.min(10, _sq)) : (isFinite(_bq) ? ((_bq === 0 && typeof b.q === "number") ? 1 : Math.max(0.8, _bq)) : 1);
  var t = (d.scType === "lp" || d.scType === "hp") ? d.scType : "bp";
  return { freq: f, q: q, type: t, det: (d.det === "rms" ? "rms" : "peak") };
}
function dynScCoeffs(sc, fs){
  if (!sc || typeof sc !== "object" || Array.isArray(sc)) return bandpassCoeffs();
  if (sc.type === "lp") return lowpassCoeffs(sc.freq, sc.q, fs);
  if (sc.type === "hp") return highpassCoeffs(sc.freq, sc.q, fs);
  return bandpassCoeffs(sc.freq, sc.q, fs);
}
function normalizeDynEntry(d){

  if (!d || typeof d !== "object" || Array.isArray(d)) return { on:false, thr:-20, ratio:4, attack:10, release:120, range:-8, scFreq:null, scType:"bp", scQ:null, det:"peak" };
  if (d.scFreq !== null && d.scFreq !== undefined && !((typeof d.scFreq === "number" && isFinite(d.scFreq)) || (typeof d.scFreq === "string" && d.scFreq.trim() !== "" && isFinite(d.scFreq)))) d.scFreq = null;
  if (d.scType !== "lp" && d.scType !== "hp") d.scType = "bp";
  if (d.scQ !== null && d.scQ !== undefined && !((typeof d.scQ === "number" && isFinite(d.scQ)) || (typeof d.scQ === "string" && d.scQ.trim() !== "" && isFinite(d.scQ)))) d.scQ = null;
  if (d.det !== "rms") d.det = "peak";

  d.on = !!d.on;
  var _tv = (typeof d.thr === "number" || typeof d.thr === "string") ? parseFloat(d.thr) : NaN; d.thr = isFinite(_tv) ? clampN(_tv, -60, 0) : -20;
  var _rv = (typeof d.ratio === "number" || typeof d.ratio === "string") ? parseFloat(d.ratio) : NaN; d.ratio = isFinite(_rv) ? clampN(_rv, 1, 20) : 4;
  var _gv = (typeof d.range === "number" || typeof d.range === "string") ? parseFloat(d.range) : NaN; d.range = isFinite(_gv) ? clampN(_gv, -12, 12) : -8;
  var _av = (typeof d.attack === "number" || typeof d.attack === "string") ? parseFloat(d.attack) : NaN; d.attack = isFinite(_av) ? clampN(_av, 0, 100) : 10;
  var _ev = (typeof d.release === "number" || typeof d.release === "string") ? parseFloat(d.release) : NaN; d.release = isFinite(_ev) ? clampN(_ev, 20, 500) : 120;
  return d;
}
function dynConfigForWorklet(){
  if (PSY.bypassAll) return null;
  var _bn = bands.length, list = new Array(_bn), det = new Array(_bn), any = false;
  for (var i=0;i<_bn;i++){
    var d = PSY.dyn[i];
    if (d && d.on && bands[i].on){
      any = true;
      var sc = dynScFor(i);
      var entry = { on:true, thr:d.thr, ratio:d.ratio, range:d.range, attack:d.attack, release:d.release,
                   freq:bands[i].freq, type:bands[i].type, q:bands[i].q, gain:bands[i].gain, det:sc.det };
       if (typeof LR_MODE!=="undefined" && LR_MODE!=="linked" && LR_L && LR_R && LR_L[i] && LR_R[i]){
         entry.fL=LR_L[i].freq; entry.tL=LR_L[i].type; entry.qL=LR_L[i].q; entry.gL=LR_L[i].gain;
         entry.fR=LR_R[i].freq; entry.tR=LR_R[i].type; entry.qR=LR_R[i].q; entry.gR=LR_R[i].gain;
       } else if (typeof MS_MODE!=="undefined" && MS_MODE!=="linked" && MS_M && MS_S && MS_M[i] && MS_S[i]){
         entry.fL=MS_M[i].freq; entry.tL=MS_M[i].type; entry.qL=MS_M[i].q; entry.gL=MS_M[i].gain;
         entry.fR=MS_S[i].freq; entry.tR=MS_S[i].type; entry.qR=MS_S[i].q; entry.gR=MS_S[i].gain;
       }
       list[i] = entry;
      det[i] = dynScCoeffs(sc, displayFs);
    } else { list[i] = null; det[i] = null; }
  }
  return any ? { list:list, det:det } : null;
}
function dynCfgFor(i){

  if (!PSY.dyn[i] || typeof PSY.dyn[i] !== "object") PSY.dyn[i] = { on:false, thr:-20, ratio:4, attack:10, release:120, range:-8, scFreq:null, scType:"bp", scQ:null, det:"peak" };
  else PSY.dyn[i] = normalizeDynEntry(PSY.dyn[i]);
  return PSY.dyn[i];
}

var loudRamp = null;
function loudTargets(){
  if (!PSY.loud.on || PSY.bypassAll) return [0,0,0,0,0,0];
  var fs = (typeof displayFs !== "undefined" && displayFs) ? displayFs : 48000;
  return loudGainsFor(PSY.loud.listen, PSY.loud.ref, fs);
}
function startLoudRamp(){
  if (loudRamp) return;
  if (!Array.isArray(PSY.loud.cur)) PSY.loud.cur = [0,0,0,0,0,0];
  if (!Array.isArray(PSY.loud.tgt)) PSY.loud.tgt = [0,0,0,0,0,0];
  loudRamp = setInterval(function(){
    var done = true, i;
    for (i=0;i<6;i++){
      var d = PSY.loud.tgt[i] - PSY.loud.cur[i];
      if (Math.abs(d) < 0.02) PSY.loud.cur[i] = PSY.loud.tgt[i];
      else { PSY.loud.cur[i] += d*0.3; done = false; }
    }
    if (done){ clearInterval(loudRamp); loudRamp = null; }
    pushXCoeffs(); refreshDerived(); pushConfig(); drawGraph(); syncLoudReadouts();
  }, 30);
}
function applyPsycho(){
  var t = loudTargets();
  PSY.loud.tgt = t.slice();
  if (!Array.isArray(PSY.loud.cur)) PSY.loud.cur = [0,0,0,0,0,0];
  startLoudRamp();
  pushXCoeffs(); pushConfig();
  refreshDerived(); drawGraph();
  syncLoudReadouts();
}
var _psCompLowEl = $("psCompLow"), _psCompHighEl = $("psCompHigh"), _psCurLowEl = $("psCurLow"), _psCurHighEl = $("psCurHigh"), _psFitErrEl = $("psFitErr"), _psLoudSectionsEl = $("psLoudSections"), _psLoudStateEl = $("psLoudState");
function syncLoudReadouts(){
  var raw = isoCompDb(PSY.loud.listen, PSY.loud.ref, 50);
  var rawH = isoCompDb(PSY.loud.listen, PSY.loud.ref, 10000);
  _psCompLowEl.textContent = fmtDb(raw)+" dB";
  _psCompHighEl.textContent = fmtDb(rawH)+" dB";
  if (!Array.isArray(PSY.loud.cur)) PSY.loud.cur = [0,0,0,0,0,0];
  _psCurLowEl.textContent = fmtDb(PSY.loud.cur[0])+" dB";
  _psCurHighEl.textContent = fmtDb(PSY.loud.cur[5])+" dB";
  var fs = (typeof displayFs !== "undefined" && displayFs) ? displayFs : 48000;
  var fe = loudFitError(PSY.loud.cur, PSY.loud.listen, PSY.loud.ref, fs);
  _psFitErrEl.textContent = "RMS "+fe.rms.toFixed(2)+" dB · max "+fe.max.toFixed(2)+" dB @ "+Math.round(fe.maxf)+" Hz";
  var _cur = PSY.loud.cur, _secTxt = "", _curLen = _cur.length;
  for (var _si = 0; _si < _curLen; _si++){ if (_si) _secTxt += " · "; var _sv = _cur[_si]; if (_sv !== undefined || _si in _cur) _secTxt += fmtDb(_sv); }
  _psLoudSectionsEl.textContent = _secTxt;
  _psLoudStateEl.textContent = PSY.loud.on ? ("ĐANG BẬT · "+PSY.loud.listen+" / ref "+PSY.loud.ref+" phon") : "ĐANG TẮT";
}

var _psBypassEl=$("psBypass"),_psLoudToggleEl=$("psLoudToggle"),_psRefEl=$("psRef"),_psRefOutEl=$("psRefOut"),_psListenEl=$("psListen"),_psListenOutEl=$("psListenOut"),_psCalFreqEl=$("psCalFreq"),_psCalOutEl=$("psCalOut"),_psNotchToggleEl=$("psNotchToggle"),_psDepthEl=$("psDepth"),_psDepthOutEl=$("psDepthOut"),_psNotchQEl=$("psNotchQ"),_psQOutEl=$("psQOut"),_psNotchInfoEl=$("psNotchInfo"),_psNotchStateEl=$("psNotchState"),_psXfToggleEl=$("psXfToggle"),_psMixEl=$("psMix"),_psMixOutEl=$("psMixOut"),_psItdEl=$("psItd"),_psItdOutEl=$("psItdOut"),_psItdSamplesEl=$("psItdSamples"),_psXfStateEl=$("psXfState"),_psXfSegEl=$("psXfSeg");
function syncPsyUI(){

  var _psBypass = _psBypassEl; _psBypass.textContent = PSY.bypassAll ? "Bypass Psycho: BẬT (mọi mô-đun bị bỏ qua)" : "Bypass Psycho: Tắt (đang áp dụng)";
  _psBypass.classList.toggle("on", PSY.bypassAll);

  var _psLoudTgl = _psLoudToggleEl; _psLoudTgl.textContent = PSY.loud.on ? "Tắt bù loudness" : "Bật bù loudness";
  _psLoudTgl.classList.toggle("on", PSY.loud.on);
  _psRefEl.value = PSY.loud.ref; _psRefOutEl.textContent = PSY.loud.ref+" phon";
  _psListenEl.value = PSY.loud.listen; _psListenOutEl.textContent = PSY.loud.listen+" phon";

  _psCalFreqEl.value = PSY.calFreq; _psCalOutEl.textContent = Math.round(PSY.calFreq)+" Hz";
  var _psNotchTgl = _psNotchToggleEl; _psNotchTgl.textContent = PSY.notch.on ? "Tắt notch cá nhân" : "Bật notch cá nhân";
  _psNotchTgl.classList.toggle("on", PSY.notch.on);
  _psDepthEl.value = PSY.notch.depth; _psDepthOutEl.textContent = fmtDb(PSY.notch.depth,1)+" dB";
  _psNotchQEl.value = PSY.notch.q; _psQOutEl.textContent = PSY.notch.q.toFixed(1);
  _psNotchInfoEl.textContent = fmtFreq(PSY.notch.freq)+" · "+fmtDb(PSY.notch.depth,1)+" dB · Q "+PSY.notch.q.toFixed(1)+(PSY.notch.on ? "" : " (đang tắt)");
  _psNotchStateEl.textContent = PSY.notch.on ? ("ĐÃ ĐẶT · "+fmtFreq(PSY.notch.freq)) : "CHƯA BẬT";

  var _psXfTgl = _psXfToggleEl; _psXfTgl.textContent = PSY.cross.on ? "Tắt crossfeed" : "Bật crossfeed";
  _psXfTgl.classList.toggle("on", PSY.cross.on);
  _psMixEl.value = PSY.cross.mix; _psMixOutEl.textContent = PSY.cross.mix+"%";
  _psItdEl.value = PSY.cross.itdMs; _psItdOutEl.textContent = PSY.cross.itdMs.toFixed(2)+" ms";
  _psItdSamplesEl.textContent = Math.round(PSY.cross.itdMs*displayFs/1000)+" mẫu @ "+displayFs.toLocaleString("vi-VN")+" Hz";
  _psXfStateEl.textContent = PSY.cross.on ? ("ĐANG BẬT · mix "+PSY.cross.mix+"%") : "ĐANG TẮT";
  var _xc=_psXfSegEl.children, _xn=_xc.length, _xp=PSY.cross.preset; _xn=_xn>0?Math.floor(_xn):0;
  for(var _xi=0;_xi<_xn;_xi++){ if(_xi in _xc){ var _xb=_xc[_xi]; _xb.classList.toggle("on", _xb.dataset.xf === _xp); } }
  syncLoudReadouts();
  refreshDynPanel();
}
var _psDynBandEl=$("psDynBand"),_psDynToggleEl=$("psDynToggle"),_psThrEl=$("psThr"),_psThrOutEl=$("psThrOut"),_psRatioEl=$("psRatio"),_psRatioOutEl=$("psRatioOut"),_psAtkEl=$("psAtk"),_psAtkOutEl=$("psAtkOut"),_psRelEl=$("psRel"),_psRelOutEl=$("psRelOut"),_psRangeEl=$("psRange"),_psRangeOutEl=$("psRangeOut"),_psDyn30El=$("psDyn30"),_psDyn10El=$("psDyn10"),_psScFreqEl=$("psScFreq"),_psScFreqOutEl=$("psScFreqOut"),_psScQEl=$("psScQ"),_psScQOutEl=$("psScQOut"),_psScSegEl=$("psScSeg"),_psDetSegEl=$("psDetSeg"),_psDynScInfoEl=$("psDynScInfo"),_psDynStateEl=$("psDynState");
function refreshDynPanel(){
  var b = bands[selBand], d = dynCfgFor(selBand);
  if (!b) return;
  _psDynBandEl.textContent = "Band "+(selBand+1)+" · "+fmtFreq(b.freq)+" · "+TYPELBL[b.type]+" · gain tĩnh "+fmtDb(b.gain,1)+" dB";
  var _psDynTgl = _psDynToggleEl; _psDynTgl.textContent = d.on ? "Tắt Dynamic EQ cho band này" : "Bật Dynamic EQ cho band này";
  _psDynTgl.classList.toggle("on", d.on);
  _psThrEl.value = d.thr; _psThrOutEl.textContent = d.thr+" dBFS";
  _psRatioEl.value = d.ratio; _psRatioOutEl.textContent = d.ratio.toFixed(1)+" : 1";
  _psAtkEl.value = d.attack; _psAtkOutEl.textContent = d.attack+" ms";
  _psRelEl.value = d.release; _psRelOutEl.textContent = d.release+" ms";
  _psRangeEl.value = d.range; _psRangeOutEl.textContent = fmtDb(d.range,1)+" dB";
  _psDyn30El.textContent = fmtDb(dynOffsetDb(-30, d))+" dB";
  _psDyn10El.textContent = fmtDb(dynOffsetDb(-10, d))+" dB";
  var sc = dynScFor(selBand);
  _psScFreqEl.value = scSliderFromFreq(sc.freq);
  _psScFreqOutEl.textContent = fmtFreq(sc.freq) + ((d.scFreq !== null && d.scFreq !== undefined && isFinite(d.scFreq)) ? "" : " (theo band)");
  _psScQEl.value = sc.q;
  _psScQOutEl.textContent = sc.q.toFixed(1) + ((d.scQ !== null && d.scQ !== undefined && isFinite(d.scQ)) ? "" : " (theo band)");
  var _scc=_psScSegEl.children, _scn=_scc.length, _sct=sc.type; _scn=_scn>0?Math.floor(_scn):0;
  for(var _sci=0;_sci<_scn;_sci++){ if(_sci in _scc){ var _scb=_scc[_sci]; _scb.classList.toggle("on", _scb.dataset.sc === _sct); } }
  var _dtc=_psDetSegEl.children, _dtn=_dtc.length, _dtd=sc.det; _dtn=_dtn>0?Math.floor(_dtn):0;
  for(var _dti=0;_dti<_dtn;_dti++){ if(_dti in _dtc){ var _dtb=_dtc[_dti]; _dtb.classList.toggle("on", _dtb.dataset.det === _dtd); } }
  _psDynScInfoEl.textContent = (sc.type === "bp" ? "Band-pass" : sc.type === "lp" ? "Low-pass" : "High-pass") + " @ " + fmtFreq(sc.freq) + " · Q " + sc.q.toFixed(1) + " · detector " + (sc.det === "rms" ? "RMS (block 128 mẫu)" : "Peak");
  var onList = "", _onN = 0; for (var i=0;i<bands.length;i++) if (PSY.dyn[i] && PSY.dyn[i].on){ if (_onN) onList += ", "; onList += (i+1); _onN++; }
  _psDynStateEl.textContent = _onN ? (_onN+" band đang bật Dynamic EQ: Band "+onList) : "đang tắt";
}

_psBypassEl.addEventListener("click", function(){ PSY.bypassAll = !PSY.bypassAll; syncPsyUI(); applyPsycho(); });
_psLoudToggleEl.addEventListener("click", function(){ PSY.loud.on = !PSY.loud.on; syncPsyUI(); applyPsycho(); });
_psRefEl.addEventListener("input", function(){ PSY.loud.ref = parseInt(this.value,10); _psRefOutEl.textContent = PSY.loud.ref+" phon"; applyPsycho(); });
_psListenEl.addEventListener("input", function(){ PSY.loud.listen = parseInt(this.value,10); _psListenOutEl.textContent = PSY.loud.listen+" phon"; applyPsycho(); });
$("psNight").addEventListener("click", function(){
  PSY.loud.on = true; PSY.loud.listen = 45;
  syncPsyUI(); applyPsycho();
});

var calOsc = null, calGainNode = null, calOn = false, sweepOn = false, sweepTimer = null, sweepT0 = 0;
var _psSweepEl = $("psSweep"), _psToneEl = $("psTone");
function calSetFreq(f){
  if (typeof f !== "number" || !isFinite(f)) return;
  f = Math.max(5500, Math.min(9500, f));
  PSY.calFreq = f;
  _psCalFreqEl.value = f; _psCalOutEl.textContent = Math.round(f)+" Hz";
  if (calOsc && AC) calOsc.frequency.setTargetAtTime(f, AC.currentTime, 0.02);
}
function calStopSweep(){
  sweepOn = false;
  if (sweepTimer){ clearInterval(sweepTimer); sweepTimer = null; }
  _psSweepEl.classList.remove("active");
}
function calStopTone(){
  calStopSweep();
  if (calOsc && AC){
    var o = calOsc, g = calGainNode;
    try { g.gain.setTargetAtTime(0, AC.currentTime, 0.03); setTimeout(function(){ try{ o.stop(); }catch(e){} }, 180); } catch(e){}
    calOsc = null; calGainNode = null;
  }
  calOn = false;
  _psToneEl.textContent = "▶ Tone tại tần số đã chọn"; _psToneEl.classList.remove("active");
}
async function calStartTone(){
  var ok = await initEngine(); if (!ok) return false;
  if (earProbeOn) earProbeStop();
  if (calOsc) return true;
  calOsc = AC.createOscillator(); calOsc.type = "sine"; calOsc.frequency.value = PSY.calFreq;
  calGainNode = AC.createGain(); calGainNode.gain.value = 0;
  calOsc.connect(calGainNode); calGainNode.connect(inputBus);
  calOsc.start();
  calGainNode.gain.setTargetAtTime(0.12, AC.currentTime, 0.05);
  calOn = true;
  _psToneEl.textContent = "⏸ Dừng tone"; _psToneEl.classList.add("active");
  return true;
}
_psToneEl.addEventListener("click", async function(){ if (calOn) calStopTone(); else await calStartTone(); });
_psSweepEl.addEventListener("click", async function(){
  if (sweepOn){ calStopSweep(); return; }
  if (!calOn){ var ok = await calStartTone(); if (!ok) return; }
  sweepOn = true; sweepT0 = performance.now();
  this.classList.add("active");
  sweepTimer = setInterval(function(){
    var ph = ((performance.now()-sweepT0)/6000) % 1;
    calSetFreq(5500*Math.exp(ph*0.5465437063680699));
  }, 50);
});
_psCalFreqEl.addEventListener("input", function(){ calStopSweep(); calSetFreq(parseFloat(this.value)); });
$("psMark").addEventListener("click", function(){
  PSY.notch.freq = Math.round(PSY.calFreq);
  PSY.notch.on = true;
  earRes.sweep = Math.round(PSY.calFreq); earResRefresh();
  if (typeof autoSaveState === "function"){ try { autoSaveState(); } catch(e){} }
  syncPsyUI(); applyPsycho();
});

var EAR_FLO = 5500, EAR_FHI = 9500, EAR_PROBE_DEPTH = -12, EAR_PROBE_Q = 8, EAR_PROBE_MS = 12000, EAR_AGREE_SEMI = 2;
var earProbeNode = null, earProbeOn = false, earProbeTimer = null, earProbeT0 = 0, earProbeFreq = 7000;
var earRes = { sweep: null, noise: null };
var _earProbeInfoEl = $("earProbeInfo"), _earSweepMarkEl = $("earSweepMark"), _earNoiseMarkEl = $("earNoiseMark"), _earResInfoEl = $("earResInfo"), _earProbeBtnEl = $("earProbeBtn");
function earProbeFreqAt(ph){
  if (typeof ph !== "number" || !isFinite(ph)) ph = 0;
  ph = Math.max(0, Math.min(1, ph));
  return EAR_FLO * Math.exp(ph * 0.54654370636806993);
}
function earResCompare(fSweep, fNoise){
  if (typeof fSweep !== "number" || typeof fNoise !== "number" || !isFinite(fSweep) || !isFinite(fNoise) || fSweep <= 0 || fNoise <= 0) return null;
  var ratio = fNoise/fSweep;
  var semi = ((ratio > 0 && isFinite(ratio)) ? Math.log(ratio) : (Math.log(fNoise) - Math.log(fSweep)))*17.312340490667562;
  var _prod = fSweep*fNoise;
  return { ratio: ratio, semitones: semi, agree: Math.abs(semi) <= EAR_AGREE_SEMI + 1e-9, suggested: ((_prod >= 2.2250738585072014e-308 && isFinite(_prod)) ? Math.sqrt(_prod) : Math.sqrt(fSweep)*Math.sqrt(fNoise)) };
}
function earResRefresh(){
  _earProbeInfoEl.textContent = earProbeOn ? ("dang quet - notch do "+Math.round(earProbeFreq)+" Hz - -12 dB - Q 8") : "dang tat";
  _earSweepMarkEl.textContent = earRes.sweep ? (Math.round(earRes.sweep)+" Hz (quet tone, choi nhat)") : "chua co - bam \u201cDanh dau tan so choi nhat\u201d o tren";
  _earNoiseMarkEl.textContent = earRes.noise ? (Math.round(earRes.noise)+" Hz (nhac thuc te, em nhat)") : "chua co - quet notch do roi bam \u201cDanh dau diem em nhat\u201d";
  var c = (earRes.sweep && earRes.noise) ? earResCompare(earRes.sweep, earRes.noise) : null;
  if (!c) _earResInfoEl.textContent = "can ca hai danh dau moi ket luan";
  else if (c.agree) _earResInfoEl.textContent = "KHOP trong "+c.semitones.toFixed(2)+" ban am - de xuat notch "+Math.round(c.suggested)+" Hz (trung binh hinh hoc); bam \u201cAp dung notch da suy luan\u201d de dat (giu nguyen do sau/Q hien tai)";
  else _earResInfoEl.textContent = "CHUA KHOP: lech "+c.semitones.toFixed(2)+" ban am (> +-2) - giu ca hai danh dau, nghe lai va danh dau lai; app khong tu ap dung khi chua khop";
}
function earProbeStop(){
  earProbeOn = false;
  if (earProbeTimer){ clearInterval(earProbeTimer); earProbeTimer = null; }
  if (earProbeNode && AC){
    try { earProbeNode.gain.setTargetAtTime(0, AC.currentTime, 0.03); } catch(e){}
  }
  _earProbeBtnEl.textContent = "\u25b6 Quet notch do tren nhac dang phat"; _earProbeBtnEl.classList.remove("active");
  earResRefresh();
}
async function earProbeStart(){
  var ok = await initEngine(); if (!ok) return false;
  if (calOn) calStopTone();
  if (!earProbeNode) return false;
  try {
    earProbeNode.gain.setTargetAtTime(EAR_PROBE_DEPTH, AC.currentTime, 0.03);
    earProbeNode.Q.setTargetAtTime(EAR_PROBE_Q, AC.currentTime, 0.03);
  } catch(e){}
  earProbeOn = true; earProbeT0 = performance.now();
  _earProbeBtnEl.textContent = "\u23f8 Dung quet notch do"; _earProbeBtnEl.classList.add("active");
  earProbeTimer = setInterval(function(){
    var ph = ((performance.now()-earProbeT0)/EAR_PROBE_MS) % 1;
    earProbeFreq = earProbeFreqAt(ph);
    try { earProbeNode.frequency.setTargetAtTime(earProbeFreq, AC.currentTime, 0.02); } catch(e){}
    earResRefresh();
  }, 50);
  earResRefresh();
  return true;
}
_earProbeBtnEl.addEventListener("click", async function(){ if (earProbeOn) earProbeStop(); else await earProbeStart(); });
$("earMarkSmooth").addEventListener("click", function(){
  if (!earProbeOn){ _earResInfoEl.textContent = "hay bam \u201cQuet notch do\u201d truoc, nghe roi moi danh dau diem em nhat"; return; }
  earRes.noise = Math.round(earProbeFreq); earResRefresh();
  if (typeof autoSaveState === "function"){ try { autoSaveState(); } catch(e){} }
});
$("earApplyRes").addEventListener("click", function(){
  var c = (earRes.sweep && earRes.noise) ? earResCompare(earRes.sweep, earRes.noise) : null;
  if (!c || !c.agree){ _earResInfoEl.textContent = "chua ap dung: can ca hai danh dau va khop trong +-2 ban am"; return; }
  PSY.notch.freq = Math.round(c.suggested); PSY.notch.on = true;
  syncPsyUI(); applyPsycho(); earResRefresh();
  if (typeof autoSaveState === "function"){ try { autoSaveState(); } catch(e){} }
});
_psNotchToggleEl.addEventListener("click", function(){ PSY.notch.on = !PSY.notch.on; syncPsyUI(); applyPsycho(); });
_psDepthEl.addEventListener("input", function(){ PSY.notch.depth = parseFloat(this.value); _psDepthOutEl.textContent = fmtDb(PSY.notch.depth,1)+" dB"; syncPsyUI(); applyPsycho(); });
_psNotchQEl.addEventListener("input", function(){ PSY.notch.q = parseFloat(this.value); _psQOutEl.textContent = PSY.notch.q.toFixed(1); syncPsyUI(); applyPsycho(); });

var BLIND_MAX = 4;
var blind = { cands: [], order: [], pos: 0, ratings: {}, listened: {}, started: false, revealed: false, baseline: null, seq: 0, lufsOn: true, lufs: null, trims: null, audPos: null };
function blindSeededRng(seed){
  var s = ((typeof seed === "number" ? seed : 0) >>> 0) || 1;
  return function(){ s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
}
function blindShuffleIdx(n, rng){
  if (typeof n !== "number" || (n | 0) !== n || n < 0 || n > 4096) return [];
  var a = new Array(n); for (var i = 0; i < n; i++) a[i] = i;
  var r = (typeof rng === "function") ? rng : Math.random;
  for (var j = a.length - 1; j > 0; j--){ var _rv = r(); var k = (typeof _rv === "number" && isFinite(_rv)) ? Math.floor(_rv * (j + 1)) : 0; if (k < 0) k = 0; else if (k > j) k = j; var t = a[j]; a[j] = a[k]; a[k] = t; }
  return a;
}
function blindSanitizeCand(c){
  c = c || {};
  var src = Array.isArray(c.bands) ? c.bands : [];
  var bs = new Array(src.length);
  for (var i = 0; i < src.length; i++){
    var b = src[i] || {};
    var _bf = b.freq, _bt = b.type, _bg = b.gain, _bq = b.q, _bon = b.on;
    bs[i] = { freq: (typeof _bf === "number" && isFinite(_bf)) ? (_bf < 20 ? 20 : _bf > 20000 ? 20000 : +_bf) : 1000,
      type: (_bt === "lowshelf" || _bt === "highshelf") ? _bt : "peaking",
      gain: (typeof _bg === "number" && isFinite(_bg)) ? (_bg < -12 ? -12 : _bg > 12 ? 12 : +_bg) : 0,
      q: (typeof _bq === "number" && isFinite(_bq)) ? (_bq < 0.1 ? 0.1 : _bq > 10 ? 10 : +_bq) : 1, on: _bon !== false };
  }
  bs.length = i;
  return { name: (typeof c.name === "string" && c.name) ? c.name : "Cấu hình", count: (c.count === 20) ? 20 : 10, bands: bs };
}
function blindSanitizeRating(r){
  if (typeof r === "string"){ if (!/^[1-5]$/.test(r)) return null; r = +r; }
  else if (typeof r !== "number") return null;
  var v = Math.floor(r);
  if (!isFinite(v) || v < 1 || v > 5) return null;
  return v;
}
function blindRankPairs(pairs){
  var a = Array.isArray(pairs) ? pairs.slice() : [];
  a = a.filter(function(p){ return p && typeof p.rating === "number" && isFinite(p.rating) && p.rating >= 1 && p.rating <= 5 && typeof p.sample === "number" && isFinite(p.sample); });
  if (a.length <= 32){
    var _ok = true;
    for (var _i = 0; _i < a.length; _i++){ if (typeof a[_i].rating !== "number" || typeof a[_i].sample !== "number" || !isFinite(a[_i].sample)){ _ok = false; break; } }
    if (_ok){
      for (var _i2 = 1; _i2 < a.length; _i2++){
        var _cur = a[_i2], _j = _i2 - 1;
        while (_j >= 0 && (a[_j].rating !== _cur.rating ? _cur.rating - a[_j].rating : a[_j].sample - _cur.sample) > 0){ a[_j + 1] = a[_j]; _j--; }
        a[_j + 1] = _cur;
      }
      return a;
    }
  }
  a.sort(function(x, y){ if (y.rating !== x.rating) return y.rating - x.rating; return x.sample - y.sample; });
  return a;
}
function blindSnapCurrent(){
  if (Array.isArray(bands)){
    var _n = bands.length, _out = new Array(_n);
    for (var _i = 0; _i < _n; _i++){
      var b = bands[_i];
      if (b === undefined && !(_i in bands)) continue;
      _out[_i] = { freq: b.freq, type: b.type, gain: b.gain, q: b.q, on: b.on };
    }
    return { count: bandCount, bands: _out };
  }
  return { count: bandCount, bands: bands.map(function(b){ return { freq: b.freq, type: b.type, gain: b.gain, q: b.q, on: b.on }; }) };
}
function blindApplySnap(snap){
  if (!snap) return;
  if (snap.count !== bandCount) setBandCount(snap.count);
  for (var i = 0; i < bands.length && i < snap.bands.length; i++){
    bands[i].freq = snap.bands[i].freq; bands[i].type = snap.bands[i].type;
    bands[i].gain = snap.bands[i].gain; bands[i].q = snap.bands[i].q; bands[i].on = snap.bands[i].on;
  }
  updateAll(true);
}

function blindComputeLufs(){
  blind.lufs = null; blind.trims = null;
  if (typeof lufsFor !== "function" || blind.cands.length === 0) return;
  if (Array.isArray(blind.cands)){
    var _cn = blind.cands.length, _lufs = new Array(_cn), _trims = new Array(_cn), _ci2, _mn = Infinity;
    for (_ci2 = 0; _ci2 < _cn; _ci2++){ var _cc = blind.cands[_ci2]; if (_cc === undefined && !(_ci2 in blind.cands)){ _mn = NaN; continue; } var _lv = lufsFor(_cc.bands); _lufs[_ci2] = _lv; if (typeof _lv === "number"){ if (_lv < _mn) _mn = _lv; else if (_lv !== _lv) _mn = NaN; else if (_lv === 0 && _mn === 0 && 1 / _lv < 0) _mn = -0; } else _mn = Math.min(_mn, _lv); }
    blind.lufs = _lufs;
    for (_ci2 = 0; _ci2 < _cn; _ci2++){ var _v = _lufs[_ci2]; if (_v === undefined && !(_ci2 in _lufs)) continue; _trims[_ci2] = _mn - _v; }
    blind.trims = _trims;
    return;
  }
  blind.lufs = blind.cands.map(function(c){ return lufsFor(c.bands); });
  var mn = Math.min.apply(null, blind.lufs);
  blind.trims = blind.lufs.map(function(v){ return mn - v; });
}
function blindTrimDb(){
  if (!blind.started || !blind.lufsOn || blind.audPos == null || !Array.isArray(blind.trims) || !Array.isArray(blind.order)) return 0;
  var ci = blind.order[blind.audPos];
  var _t = blind.trims[ci];
  return (typeof _t === "number" && isFinite(_t)) ? _t : 0;
}
function blindSave(){
  try { window.localStorage.setItem("webAutoEq.blind.v1", JSON.stringify({ v: 1, seq: blind.seq, cands: blind.cands, lufsOn: blind.lufsOn })); } catch (e) {}
}
function blindLoad(){
  try {
    var raw = window.localStorage.getItem("webAutoEq.blind.v1"); if (!raw) return;
    var s = JSON.parse(raw); if (!s || s.v !== 1 || !Array.isArray(s.cands)) return;
    var _blN = s.cands.length, _blOut = [], _blOi = 0;
    for (var _bli = 0; _bli < _blN; _bli++){ var _blc = s.cands[_bli]; if (_blc === undefined && !(_bli in s.cands)) continue; var _blsc = blindSanitizeCand(_blc); if (_blsc.bands.length > 0 && _blOi < BLIND_MAX) _blOut[_blOi++] = _blsc; }
    blind.cands = _blOut;
    if (isFinite(s.seq)) blind.seq = Math.max(blind.seq, Math.floor(s.seq));
    if (typeof s.lufsOn === "boolean"){ blind.lufsOn = s.lufsOn; var tg = _blindLufsToggleEl; if (tg) tg.checked = s.lufsOn; }
  } catch (e) {}
}
function blindSoloOn(){ return (typeof SOLO !== "undefined" && SOLO && SOLO.on); }
var _blindCandsEl=$("blindCands"),_blindSampleInfoEl=$("blindSampleInfo"),_blindRateSegEl=$("blindRateSeg"),_blindInfoEl=$("blindInfo"),_blindResultEl=$("blindResult"),_blindLufsToggleEl=$("blindLufsToggle");
function blindRefresh(){
  var list = _blindCandsEl;
  list.innerHTML = "";
  if (blind.cands.length === 0){
    list.textContent = "chưa có ứng viên — chỉnh EQ rồi bấm “Thêm cấu hình hiện tại làm ứng viên” (tối đa 4)";
  } else {
    if (!blind.started && blind.cands.length && !blind.lufs) blindComputeLufs();
    blind.cands.forEach(function(c, i){
      var row = document.createElement("div"); row.className = "kv";
      var s = document.createElement("span"); s.textContent = "Ứng viên " + (i + 1) + ": " + c.name;
      var b = document.createElement("b"); b.textContent = c.count + " band · " + c.bands.length + " band đã lưu" +
        ((blind.lufs && isFinite(blind.lufs[i])) ? " · LUFS " + blind.lufs[i].toFixed(2) + (blind.lufsOn ? " · trim " + fmtDb(blind.trims[i]) + " dB" : "") : "");
      var del = document.createElement("button"); del.className = "btn small"; del.textContent = "Xoá"; del.setAttribute("data-blind-del", String(i));
      row.appendChild(s); row.appendChild(b); row.appendChild(del); list.appendChild(row);
    });
  }
  if (!blind.started){
    _blindSampleInfoEl.textContent = "chưa bắt đầu — cần ít nhất 2 ứng viên";
  } else {
    var cur = "Mẫu " + (blind.pos + 1) + "/" + blind.order.length;
    cur += blind.listened[blind.pos] ? " — đã nghe" : " — chưa nghe, bấm “Nghe mẫu này”";
    if (blind.ratings[blind.pos]) cur += " · đã chấm " + blind.ratings[blind.pos] + "/5";
    if (blind.lufsOn && blind.audPos != null && blind.audPos === blind.pos && blind.trims && isFinite(blind.trims[blind.order[blind.pos]])) cur += " · đã cân LUFS (trim " + fmtDb(blind.trims[blind.order[blind.pos]]) + " dB)";
    if (blind.revealed) cur += " · đã hiện kết quả";
    _blindSampleInfoEl.textContent = cur;
  }
  var seg = _blindRateSegEl; if (seg){
    var btns = seg.querySelectorAll("button");
    if (typeof NodeList !== "undefined" && btns instanceof NodeList){
      var _bn = btns.length;
      for (var _bi = 0; _bi < _bn; _bi++){ var btn = btns[_bi]; btn.classList.toggle("on", blind.started && blind.ratings[blind.pos] === parseInt(btn.getAttribute("data-rate"), 10)); }
    } else btns.forEach(function(btn){ btn.classList.toggle("on", blind.started && blind.ratings[blind.pos] === parseInt(btn.getAttribute("data-rate"), 10)); });
  }
}
function blindInfo(msg){ _blindInfoEl.textContent = msg; }
_blindCandsEl.addEventListener("click", function(e){
  var btn = e.target.closest("button[data-blind-del]"); if (!btn) return;
  if (blind.started){ blindInfo("đang chấm dở — không xoá ứng viên giữa chừng; bấm “Dừng / khôi phục” rồi xoá"); return; }
  blind.cands.splice(parseInt(btn.getAttribute("data-blind-del"), 10), 1);
  blindSave(); blindRefresh(); blindInfo("đã xoá ứng viên");
});
$("blindAddBtn").addEventListener("click", function(){
  if (blind.started){ blindInfo("đang chấm dở — không thêm ứng viên giữa chừng; bấm “Dừng / khôi phục” rồi thêm"); return; }
  if (blind.cands.length >= BLIND_MAX){ blindInfo("đã đủ tối đa 4 ứng viên — xoá bớt rồi thêm"); return; }
  blind.seq += 1;
  var snap = blindSnapCurrent();
  blind.cands.push(blindSanitizeCand({ name: "Cấu hình " + blind.seq, count: snap.count, bands: snap.bands }));
  blind.lufs = null; blind.trims = null;
  blindSave(); blindRefresh(); blindInfo("đã thêm ứng viên “Cấu hình " + blind.seq + "” (" + snap.count + " band)");
});
$("blindClearBtn").addEventListener("click", function(){
  if (blind.started){ blindInfo("đang chấm dở — không xoá giữa chừng; bấm “Dừng / khôi phục” rồi xoá"); return; }
  blind.cands = []; blind.lufs = null; blind.trims = null; blindSave(); blindRefresh(); blindInfo("đã xoá tất cả ứng viên");
});
$("blindStartBtn").addEventListener("click", function(){
  if (blind.started){ blindInfo("đang chấm dở — bấm “Dừng / khôi phục” rồi bắt đầu lại"); return; }
  if (blind.cands.length < 2){ blindInfo("cần ít nhất 2 ứng viên mới chấm mù được"); return; }
  if (blindSoloOn()){ blindInfo("đang bật Solo Band — tắt Solo Band trước khi chấm mù để kết quả không lệch"); return; }

  if (ABX.active !== "cur" || (typeof bypass !== "undefined" && bypass)){
    if (typeof abxDetach === "function") abxDetach();
    if (ABX.active === "off"){ ABX.active = "cur"; ABX.hidden = null; }
    if (typeof bypass !== "undefined" && bypass) setBypassSlot(false);
    syncAbxUI();
  }
  blind.baseline = blindSnapCurrent();
  blindComputeLufs();
  blind.order = blindShuffleIdx(blind.cands.length);
  blind.pos = 0; blind.ratings = {}; blind.listened = {}; blind.started = true; blind.revealed = false;
  _blindResultEl.textContent = "—";
  blindRefresh(); blindInfo("đã xáo trộn " + blind.order.length + " mẫu — tên ứng viên đang ẩn; bấm “Nghe mẫu này” cho Mẫu 1");
});
$("blindListenBtn").addEventListener("click", function(){
  if (!blind.started){ blindInfo("bấm “Bắt đầu chấm mù” trước"); return; }
  if (blindSoloOn()){ blindInfo("đang bật Solo Band — tắt Solo Band trước khi nghe mẫu để kết quả không lệch"); return; }
  blind.audPos = blind.pos;
  blindApplySnap(blind.cands[blind.order[blind.pos]]);
  blind.listened[blind.pos] = true;
  blindRefresh(); blindInfo("đang nghe Mẫu " + (blind.pos + 1) + " (ứng viên ẩn) — nghe xong chấm 1–5 sao; nếu engine chưa chạy, bấm nguồn phát trước");
});
$("blindPrevBtn").addEventListener("click", function(){
  if (!blind.started){ blindInfo("bấm “Bắt đầu chấm mù” trước"); return; }
  if (blind.pos <= 0){ blindInfo("đang ở Mẫu 1 rồi"); return; }
  blind.pos -= 1; blindRefresh(); blindInfo("quay lại Mẫu " + (blind.pos + 1) + " — nghe lại và chấm lại được");
});
$("blindNextBtn").addEventListener("click", function(){
  if (!blind.started){ blindInfo("bấm “Bắt đầu chấm mù” trước"); return; }
  if (blind.pos >= blind.order.length - 1){ blindInfo("đã ở mẫu cuối — chấm xong hết thì bấm “Hiện kết quả”"); return; }
  blind.pos += 1; blindRefresh(); blindInfo("sang Mẫu " + (blind.pos + 1) + " — bấm “Nghe mẫu này” rồi chấm");
});
_blindRateSegEl.addEventListener("click", function(e){
  var btn = e.target.closest("button[data-rate]"); if (!btn) return;
  if (!blind.started){ blindInfo("bấm “Bắt đầu chấm mù” trước"); return; }
  if (!blind.listened[blind.pos]){ blindInfo("hãy nghe mẫu này trước khi chấm"); return; }
  var r = blindSanitizeRating(btn.getAttribute("data-rate")); if (r === null) return;
  blind.ratings[blind.pos] = r;
  blindRefresh(); blindInfo("Mẫu " + (blind.pos + 1) + ": " + r + "/5 — chấm lại được trước khi hiện kết quả");
});
$("blindRevealBtn").addEventListener("click", function(){
  if (!blind.started){ blindInfo("bấm “Bắt đầu chấm mù” trước"); return; }
  var missing = "", _missingN = 0;
  for (var p = 0; p < blind.order.length; p++) if (!blind.ratings[p]){ if (_missingN) missing += ", "; missing += (p + 1); _missingN++; }
  if (_missingN){ blindInfo("chưa chấm đủ — còn thiếu Mẫu " + missing); return; }
  var pairs = new Array(blind.order.length);
  for (var q = 0; q < blind.order.length; q++) pairs[q] = { cand: blind.order[q], sample: q + 1, rating: blind.ratings[q] };
  var rank = blindRankPairs(pairs);
  var sum = 0, _rankTxt;
  if (Array.isArray(rank)){
    var _rn = rank.length;
    for (var _ri = 0; _ri < _rn; _ri++){ var _r = rank[_ri]; if (_r === undefined && !(_ri in rank)) continue; sum += _r.rating; }
    _rankTxt = "";
    for (var _rj = 0; _rj < _rn; _rj++){ if (_rj) _rankTxt += " · "; var _r2 = rank[_rj]; if (_r2 === undefined && !(_rj in rank)) continue; _rankTxt += "Hạng " + (_rj + 1) + ": " + blind.cands[_r2.cand].name + " (Mẫu " + _r2.sample + ") — " + _r2.rating + "/5"; }
  } else {
    rank.forEach(function(r){ sum += r.rating; });
    _rankTxt = rank.map(function(r, i){ return "Hạng " + (i + 1) + ": " + blind.cands[r.cand].name + " (Mẫu " + r.sample + ") — " + r.rating + "/5"; }).join(" · ");
  }
  _blindResultEl.textContent = _rankTxt + " · Điểm trung bình: " + (sum / rank.length).toFixed(2) + "/5";
  blind.revealed = true;
  blindRefresh(); blindInfo("đã hiện kết quả — cấu hình thắng là “" + blind.cands[rank[0].cand].name + "”; chỉ áp dụng khi bạn bấm tay nút bên dưới");
});
$("blindApplyBtn").addEventListener("click", function(){
  if (!blind.started || !blind.revealed){ blindInfo("chấm đủ và hiện kết quả trước, rồi mới áp dụng cấu hình thắng"); return; }
  var pairs = new Array(blind.order.length);
  for (var q = 0; q < blind.order.length; q++) pairs[q] = { cand: blind.order[q], sample: q + 1, rating: blind.ratings[q] };
  var rank = blindRankPairs(pairs);
  if (!rank.length) return;

  blind.audPos = null;
  blindApplySnap(blind.cands[rank[0].cand]);
  blindInfo("đã áp dụng cấu hình thắng “" + blind.cands[rank[0].cand].name + "” (bấm tay) — muốn về cấu hình trước khi chấm thì bấm “Dừng / khôi phục”");
});
$("blindStopBtn").addEventListener("click", function(){
  blind.audPos = null;
  if (blind.baseline) blindApplySnap(blind.baseline);
  blind.started = false; blind.revealed = false; blind.order = []; blind.pos = 0; blind.ratings = {}; blind.listened = {};
  blindRefresh(); blindInfo("đã dừng chấm mù và khôi phục cấu hình trước khi chấm");

  abxMsg("Đã dừng chấm mù — có thể nghe lại slot A/B/X hoặc bật chế độ X.");
});
_blindLufsToggleEl.addEventListener("change", function(){
  blind.lufsOn = !!this.checked;
  blindSave();
  if (blind.started) pushConfig();
  blindRefresh();
  blindInfo(blind.lufsOn ? "đã bật cân LUFS giữa các ứng viên (trim áp khi nghe mẫu)" : "đã tắt cân LUFS — ứng viên nghe ở mức gốc, chỉ có pre-amp tự động riêng");
});
blindLoad(); blindRefresh();

_psXfToggleEl.addEventListener("click", function(){ PSY.cross.on = !PSY.cross.on; PSY.cross.preset = PSY.cross.on ? (PSY.cross.mix>=50 ? "concert" : "studio") : "off"; syncPsyUI(); pushConfig(); });
_psXfSegEl.addEventListener("click", function(e){
  var btn = e.target.closest("button"); if (!btn) return;
  var p = btn.dataset.xf; PSY.cross.preset = p;
  if (p === "off"){ PSY.cross.on = false; }
  else if (p === "studio"){ PSY.cross.on = true; PSY.cross.mix = 35; PSY.cross.itdMs = 0.30; }
  else { PSY.cross.on = true; PSY.cross.mix = 65; PSY.cross.itdMs = 0.35; }
  syncPsyUI(); pushConfig();
});
_psMixEl.addEventListener("input", function(){ PSY.cross.mix = parseInt(this.value,10); PSY.cross.on = PSY.cross.mix > 0; PSY.cross.preset = "custom"; syncPsyUI(); pushConfig(); });
_psItdEl.addEventListener("input", function(){ PSY.cross.itdMs = parseFloat(this.value); PSY.cross.preset = "custom"; syncPsyUI(); pushConfig(); });

$("bands").addEventListener("click", function(){ refreshDynPanel(); });
_psDynToggleEl.addEventListener("click", function(){ var d = dynCfgFor(selBand); d.on = !d.on; refreshDynPanel(); pushConfig(); });
function dynSlider(id, outId, key, fmtFn){
  var _outEl = $(outId);
  $(id).addEventListener("input", function(){
    var d = dynCfgFor(selBand); d[key] = parseFloat(this.value);
    _outEl.textContent = fmtFn(d[key]);
    _psDyn30El.textContent = fmtDb(dynOffsetDb(-30, d))+" dB";
    _psDyn10El.textContent = fmtDb(dynOffsetDb(-10, d))+" dB";
    pushConfig();
  });
}
dynSlider("psThr", "psThrOut", "thr", function(v){ return v+" dBFS"; });
dynSlider("psRatio", "psRatioOut", "ratio", function(v){ return v.toFixed(1)+" : 1"; });
dynSlider("psAtk", "psAtkOut", "attack", function(v){ return v+" ms"; });
dynSlider("psRel", "psRelOut", "release", function(v){ return v+" ms"; });
dynSlider("psRange", "psRangeOut", "range", function(v){ return fmtDb(v,1)+" dB"; });

function scSliderFromFreq(f){ if (typeof f !== "number") return NaN; return Math.round(144.76482730108398*Math.log(Math.max(20, Math.min(20000, f))/20)); }
function scFreqFromSlider(v){ if (typeof v !== "number") return NaN; return 20*Math.exp(Math.max(0, Math.min(1000, v))*0.006907755278982137); }
_psScFreqEl.addEventListener("input", function(){
  var d = dynCfgFor(selBand); d.scFreq = scFreqFromSlider(parseFloat(this.value));
  refreshDynPanel(); pushConfig();
});
_psScQEl.addEventListener("input", function(){
  var d = dynCfgFor(selBand); d.scQ = parseFloat(this.value);
  refreshDynPanel(); pushConfig();
});
Array.prototype.forEach.call(_psScSegEl.children, function(b3){
  b3.addEventListener("click", function(){ var d = dynCfgFor(selBand); d.scType = this.dataset.sc; refreshDynPanel(); pushConfig(); });
});
Array.prototype.forEach.call(_psDetSegEl.children, function(b3){
  b3.addEventListener("click", function(){ var d = dynCfgFor(selBand); d.det = this.dataset.det; refreshDynPanel(); pushConfig(); });
});
$("psScFollow").addEventListener("click", function(){
  var d = dynCfgFor(selBand); d.scFreq = null; d.scQ = null; refreshDynPanel(); pushConfig();
});

var lastPreset = null;
function capturePresetV2(){

  var _created = new Date().toISOString();
  var _mode = mode, _preMode = preMode, _manualPreDb = manualPreDb, _extraHeadDb = extraHeadDb;
  var _bands;
  if (Array.isArray(bands)){
    var _n = bands.length; _bands = new Array(_n);
    for (var _i = 0; _i < _n; _i++){
      var b = bands[_i];
      if (b === undefined && !(_i in bands)) continue;
      _bands[_i] = { freq:b.freq, type:b.type, gain:b.gain, q:b.q, on:b.on };
    }
  } else _bands = bands.map(function(b){ return { freq:b.freq, type:b.type, gain:b.gain, q:b.q, on:b.on }; });
  return { version:2, name:"Web AutoEQ Preset", created:_created,
    eq:{ mode:_mode, preMode:_preMode, manualPreDb:_manualPreDb, extraHeadDb:_extraHeadDb,
      bands: _bands },
    autoeq:{ target:_pv2AeTargetEl.value, tilt:parseFloat(_pv2AeTiltEl.value), bass:parseFloat(_pv2AeBassEl.value),
      ear:parseFloat(_pv2AeEarEl.value), nBands:parseInt(_pv2AeBandsEl.value,10) },
    psycho:{ loudness:{ on:PSY.loud.on, refPhon:PSY.loud.ref, listenPhon:PSY.loud.listen },
      notch:{ on:PSY.notch.on, freq:PSY.notch.freq, depth:PSY.notch.depth, q:PSY.notch.q, label:"notch cá nhân (hiệu chuẩn cộng hưởng ống tai) — tách khỏi band AutoEQ" },
      crossfeed:{ on:PSY.cross.on, mix:PSY.cross.mix, itdMs:PSY.cross.itdMs, preset:PSY.cross.preset },
      dynEq: JSON.parse(JSON.stringify(PSY.dyn)) },
    h13: (window.UP && UP.pure6 && UP.pure6.h13GetState) ? UP.pure6.h13GetState() : null };
}

var APO_T = { PK:"peaking", PEAK:"peaking", LS:"lowshelf", LSC:"lowshelf", LOWSHELF:"lowshelf", HS:"highshelf", HSC:"highshelf", HIGHSHELF:"highshelf" };
function apoParseText(text){
  if (typeof text !== "string") throw new Error("File APO không phải text.");
  text = text.replace(/^\uFEFF/, "");
  var lines = text.split(/\r\n|\r|\n/);
  var preamp = null, bands = [], dropped = 0, off = 0;

  for (var i = 0; i < lines.length; i++){
    var ln = lines[i].trim();
    if (!ln || ln.charCodeAt(0) === 35) continue;
    var _lc = ln.charCodeAt(0) | 32;
    if (_lc === 112 && /^preamp\s*:/i.test(ln)){
      var pm = ln.match(/^preamp\s*:\s*([+-]?[0-9]*\.?[0-9]+(?:e[+-]?[0-9]+)?)\s*(?:dB)?\s*(?:#.*)?$/i);
      if (pm){ var pv = parseFloat(pm[1]); if (isFinite(pv)) preamp = pv; else dropped++; }
      else dropped++;
      continue;
    }
    var fm = _lc === 102 ? ln.match(/^filter\s+\d+\s*:\s*(on|off)\s+([A-Za-z]+)\s+Fc\s+([+-]?[0-9]*\.?[0-9]+(?:e[+-]?[0-9]+)?)\s*(?:Hz)?\s+Gain\s+([+-]?[0-9]*\.?[0-9]+(?:e[+-]?[0-9]+)?)\s*(?:dB)?(?:\s+Q\s+([+-]?[0-9]*\.?[0-9]+(?:e[+-]?[0-9]+)?))?\s*(?:#.*)?$/i) : null;
    if (!fm && /^filter\s+\d+\s*:/i.test(ln)){ dropped++; continue; }
    if (fm){
      if (fm[1].length === 3){ off++; continue; }
      var _ts = fm[2], ty; if (_ts.length === 2){ var _a = _ts.charCodeAt(0) | 32, _b = _ts.charCodeAt(1) | 32; ty = (_a === 112 && _b === 107) ? "peaking" : (_a === 108 && _b === 115) ? "lowshelf" : (_a === 104 && _b === 115) ? "highshelf" : undefined; } else if (_ts.length === 3){ var _a3 = _ts.charCodeAt(0) | 32, _b3 = _ts.charCodeAt(1) | 32, _c3 = _ts.charCodeAt(2) | 32; ty = (_a3 === 108 && _b3 === 115 && _c3 === 99) ? "lowshelf" : (_a3 === 104 && _b3 === 115 && _c3 === 99) ? "highshelf" : undefined; } else ty = APO_T[_ts.toUpperCase()];
      var fv = parseFloat(fm[3]), gv = parseFloat(fm[4]), qv = (fm[5] === undefined) ? 1 : parseFloat(fm[5]);
      if (!ty || !isFinite(fv) || !isFinite(gv) || !isFinite(qv)){ dropped++; continue; }
      bands.push({ freq: fv, type: ty, gain: gv, q: qv, on: true });
      continue;
    }

  }
  if (!bands.length) throw new Error("Không tìm thấy band Filter hợp lệ trong file APO (cần ít nhất 1 dòng 'Filter N: ON PK/LSC/HSC Fc ... Gain ... Q ...').");
  return { p: { version: 2, name: "Preset APO (nhập từ file .txt)",
    eq: { mode: (typeof mode !== "undefined" && mode === "fir") ? "fir" : "iir",
      preMode: (preamp === null) ? ((typeof preMode !== "undefined") ? preMode : "auto") : "manual",
      manualPreDb: (preamp === null) ? ((typeof manualPreDb !== "undefined") ? manualPreDb : 0) : preamp,
      extraHeadDb: (typeof extraHeadDb !== "undefined") ? extraHeadDb : 0,
      bands: bands } },
    dropped: dropped, off: off, preamp: preamp };
}
function migratePreset(p){
  if (!p || typeof p !== "object") throw new Error("JSON không phải là preset.");
  if (p.version === 2 && p.eq && p.psycho) return { p:p, migrated:false };
  if (p.version === 1 || Array.isArray(p.gains)){
    var _migName = (p.name || "Preset v1")+" (đã migrate)";
    var _migBands;
    if (Array.isArray(FREQS)){
      var _fn = FREQS.length; _migBands = new Array(_fn);
      for (var _fi = 0; _fi < _fn; _fi++){
        var _f = FREQS[_fi];
        if (_f === undefined && !(_fi in FREQS)) continue;
        var _gv = parseFloat(p.gains && p.gains[_fi]), _qv = parseFloat(p.qs && p.qs[_fi]);
        _migBands[_fi] = { freq:_f, type:TYPES[_fi],
          gain: isFinite(_gv) ? Math.round(clampN(_gv, -12, 12)*100)/100 : 0,
          q: isFinite(_qv) ? Math.round(clampN(_qv, 0.4, 10)*100)/100 : DEFQ[_fi], on:true };
      }
    } else _migBands = FREQS.map(function(f, i){
          var gv = parseFloat(p.gains && p.gains[i]), qv = parseFloat(p.qs && p.qs[i]);
          return { freq:f, type:TYPES[i],
            gain: isFinite(gv) ? Math.round(clampN(gv, -12, 12)*100)/100 : 0,
            q: isFinite(qv) ? Math.round(clampN(qv, 0.4, 10)*100)/100 : DEFQ[i], on:true }; });
    var v2 = { version:2, name:_migName, migratedFrom:1,
      eq:{ mode:"iir", preMode:"auto", manualPreDb:0, extraHeadDb:0,

        bands: _migBands },
      autoeq:{ target:"harmanOE", tilt:0, bass:0, ear:0, nBands:10 },
      psycho:{ loudness:{ on:false, refPhon:80, listenPhon:80 },
        notch:{ on:false, freq:7200, depth:-5, q:4, label:"notch cá nhân (hiệu chuẩn cộng hưởng ống tai) — tách khỏi band AutoEQ" },
        crossfeed:{ on:false, mix:35, itdMs:0.30, preset:"studio" }, dynEq:{} } };
    return { p:v2, migrated:true };
  }
  if (p.version === 2) return { p:p, migrated:false };
  throw new Error("Không nhận diện được phiên bản preset (cần version 1 hoặc 2).");
}
var _pv2ExtraHeadEl = $("extraHead"), _pv2ExtraOutEl = $("extraOut"), _pv2ManualPreEl = $("manualPre"), _pv2ManualOutEl = $("manualOut"), _pv2PreModeOutEl = $("preModeOut"), _pv2PreAutoEl = $("preAuto"), _pv2PreManualEl = $("preManual"), _pv2ManualWrapEl = $("manualWrap"), _pv2AeTargetEl = $("aeTarget"), _pv2AeTiltEl = $("aeTilt"), _pv2AeTiltOutEl = $("aeTiltOut"), _pv2AeBassEl = $("aeBass"), _pv2AeBassOutEl = $("aeBassOut"), _pv2AeEarEl = $("aeEar"), _pv2AeEarOutEl = $("aeEarOut"), _pv2AeBandsEl = $("aeBands");
function applyPresetV2(p){
  if (p.eq && p.eq.bands){
    if (Array.isArray(p.eq.bands)){
      var _pbs = p.eq.bands;
      for (var i = 0, _pn = _pbs.length; i < _pn; i++){
        var pb = _pbs[i];
        if (pb === undefined && !(i in _pbs)) continue;
        var b = bands[i];
        if (!b || !pb) continue;
        var fv = parseFloat(pb.freq), gv = parseFloat(pb.gain), qv = parseFloat(pb.q);
        if (isFinite(fv)) b.freq = Math.round(clampN(fv, 20, 20000)*10)/10;
        if (isFinite(gv)) b.gain = Math.round(clampN(gv, -12, 12)*100)/100;
        if (isFinite(qv)) b.q = Math.round(clampN(qv, 0.4, 10)*100)/100;
        var ty = pb.type;
        if (ty && TYPELBL[ty]) b.type = ty;
        b.on = pb.on !== false;
      }
    } else p.eq.bands.forEach(function(pb, i){
    if (!bands[i] || !pb) return;

    var fv = parseFloat(pb.freq), gv = parseFloat(pb.gain), qv = parseFloat(pb.q);
    if (isFinite(fv)) bands[i].freq = Math.round(clampN(fv, 20, 20000)*10)/10;
    if (isFinite(gv)) bands[i].gain = Math.round(clampN(gv, -12, 12)*100)/100;
    if (isFinite(qv)) bands[i].q = Math.round(clampN(qv, 0.4, 10)*100)/100;
    if (pb.type && TYPELBL[pb.type]) bands[i].type = pb.type;
    bands[i].on = pb.on !== false;
    });
  }
  if (p.eq){
    preMode = p.eq.preMode === "manual" ? "manual" : "auto";

    var mpv = parseFloat(p.eq.manualPreDb), ehv = parseFloat(p.eq.extraHeadDb);
    if (isFinite(mpv)) manualPreDb = clampN(mpv, -30, 6);
    if (isFinite(ehv)) extraHeadDb = clampN(ehv, 0, 6);
    _pv2ExtraHeadEl.value = extraHeadDb; _pv2ExtraOutEl.textContent = extraHeadDb.toFixed(1)+" dB";
    _pv2ManualPreEl.value = manualPreDb; _pv2ManualOutEl.textContent = manualPreDb.toFixed(1)+" dB";
    _pv2PreModeOutEl.textContent = preMode === "auto" ? "Tự động" : "Thủ công";
    _pv2PreAutoEl.classList.toggle("on", preMode === "auto");
    _pv2PreManualEl.classList.toggle("on", preMode === "manual");
    _pv2ManualWrapEl.style.display = preMode === "manual" ? "block" : "none";
    setMode(p.eq.mode === "fir" ? "fir" : "iir");
  }
  if (p.autoeq){
    if (AE_TARGETS[p.autoeq.target]) _pv2AeTargetEl.value = p.autoeq.target;

    var tv = parseFloat(p.autoeq.tilt), bv = parseFloat(p.autoeq.bass), ev = parseFloat(p.autoeq.ear);
    if (isFinite(tv)){ var _aeTiltEl = _pv2AeTiltEl; _aeTiltEl.value = clampN(tv, -1, 1); _pv2AeTiltOutEl.textContent = parseFloat(_aeTiltEl.value).toFixed(2)+" dB/oct"; }
    if (isFinite(bv)){ var _aeBassEl = _pv2AeBassEl; _aeBassEl.value = clampN(bv, -6, 6); _pv2AeBassOutEl.textContent = parseFloat(_aeBassEl.value).toFixed(1)+" dB"; }
    if (isFinite(ev)){ var _aeEarEl = _pv2AeEarEl; _aeEarEl.value = clampN(ev, -4, 4); _pv2AeEarOutEl.textContent = parseFloat(_aeEarEl.value).toFixed(1)+" dB"; }
    var nbv = parseInt(p.autoeq.nBands, 10);
    if (isFinite(nbv) && nbv >= 5 && nbv <= 31) _pv2AeBandsEl.value = String(nbv <= 10 ? 10 : nbv <= 20 ? 20 : 31);
    aeUpdateTarget();
  }
  if (p.psycho){
    var L = p.psycho.loudness || {}, N = p.psycho.notch || {}, X = p.psycho.crossfeed || {};

    PSY.loud.on = !!L.on;
    var rpv = parseFloat(L.refPhon), lpv = parseFloat(L.listenPhon);
    if (isFinite(rpv)) PSY.loud.ref = clampN(rpv, 40, 90);
    if (isFinite(lpv)) PSY.loud.listen = clampN(lpv, 20, 90);
    PSY.loud.cur = [0,0,0,0,0,0]; PSY.loud.tgt = [0,0,0,0,0,0];
    PSY.notch.on = !!N.on;
    var nfv = parseFloat(N.freq), ndv = parseFloat(N.depth), nqv = parseFloat(N.q);
    if (isFinite(nfv)) PSY.notch.freq = clampN(nfv, 20, 20000);
    if (isFinite(ndv)) PSY.notch.depth = clampN(ndv, -8, -3);
    if (isFinite(nqv)) PSY.notch.q = clampN(nqv, 1, 8);
    PSY.cross.on = !!X.on;
    var xmv = parseFloat(X.mix), xiv = parseFloat(X.itdMs);
    if (isFinite(xmv)) PSY.cross.mix = clampN(xmv, 0, 100);
    if (isFinite(xiv)) PSY.cross.itdMs = clampN(xiv, 0.25, 0.35);
    PSY.cross.preset = X.preset || "custom";
    PSY.dyn = (p.psycho.dynEq && typeof p.psycho.dynEq === "object") ? p.psycho.dynEq : {};

    var _dynKeys = Object.keys(PSY.dyn), _dynN = _dynKeys.length; for (var _dynI = 0; _dynI < _dynN; _dynI++){ var _dynK = _dynKeys[_dynI]; PSY.dyn[_dynK] = normalizeDynEntry(PSY.dyn[_dynK]); }
  }
  if (p.h13 && window.UP && UP.pure6 && UP.pure6.h13SetState){
    try { UP.pure6.h13SetState(p.h13); } catch (e) {}
  }
  PSY.bypassAll = false;

  selBand = Math.max(0, Math.min(5, bands.length - 1));
  syncPsyUI(); applyPsycho(); updateAll(true); pushXCoeffs();
}
var _psPresetJsonEl=$("psPresetJson"),_psPresetMsgEl=$("psPresetMsg"),_psDlEl=$("psDl");
$("psCap").addEventListener("click", function(){
  lastPreset = capturePresetV2();
  _psPresetJsonEl.textContent = JSON.stringify(lastPreset, null, 1);
  _psPresetMsgEl.textContent = "đã chụp v2 · "+new Date().toLocaleTimeString("vi-VN");
  _psDlEl.disabled = false;
});
_psDlEl.addEventListener("click", function(){
  if (!lastPreset) return;
  var blob = new Blob([JSON.stringify(lastPreset, null, 1)], { type:"application/json" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = "web-autoeq-preset-v2.json";
  document.body.appendChild(a); a.click();
  setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 400);
});

function importPresetBundle(items, store){
  var ok = 0, saved = 0, first = null, dup = 0, dupNames = [], dropped = [], _dupSeen = null;
  var seen = {};
  var _vl = vaultListPresets(store);
  if (Array.isArray(_vl)){ var _vn = _vl.length; for (var _vi = 0; _vi < _vn; _vi++){ var _vit = _vl[_vi]; if (_vit === undefined && !(_vi in _vl)) continue; if (_vit && _vit.name) seen[String(_vit.name).trim()] = true; } }
  else _vl.forEach(function(it){ if (it && it.name) seen[String(it.name).trim()] = true; });
  if (Array.isArray(items)){
    var _in = items.length;
    for (var _ii = 0; _ii < _in; _ii++){
      var it = items[_ii];
      if (it === undefined && !(_ii in items)) continue;
      var raw = (it && it.preset) || it;
      try {
        var mig = migratePreset(raw);
        if (!first) first = mig.p;
        ok++;
        var nm = String((mig.p && mig.p.name) || "Preset v2").trim();
        if (seen[nm]) { dup++; if (_dupSeen){ if (!_dupSeen[nm]){ _dupSeen[nm] = true; dupNames.push(nm); } } else if (dupNames.length < 32){ if (dupNames.indexOf(nm) < 0) dupNames.push(nm); } else { _dupSeen = Object.create(null); for (var _dsi = 0; _dsi < dupNames.length; _dsi++) _dupSeen[dupNames[_dsi]] = true; if (!_dupSeen[nm]){ _dupSeen[nm] = true; dupNames.push(nm); } } continue; }
        try {
          var r = vaultSavePreset(mig.p, store);
          if (r.saved){ saved++; seen[nm] = true; if (r.dropped){ if (Array.isArray(r.dropped) && r.dropped[Symbol.isConcatSpreadable] !== false){ var _rd = r.dropped, _rdn = _rd.length; if (_rdn){ var _dl = dropped.length; dropped.length = _dl + _rdn; for (var _di = 0; _di < _rdn; _di++) if (_di in _rd) dropped[_dl + _di] = _rd[_di]; } } else dropped = dropped.concat(r.dropped); } }
        } catch (e){}
      } catch (e){}
    }
  } else (items || []).forEach(function(it){
    var raw = (it && it.preset) || it;
    try {
      var mig = migratePreset(raw);
      if (!first) first = mig.p;
      ok++;
      var nm = String((mig.p && mig.p.name) || "Preset v2").trim();
      if (seen[nm]) { dup++; if (_dupSeen){ if (!_dupSeen[nm]){ _dupSeen[nm] = true; dupNames.push(nm); } } else if (dupNames.length < 32){ if (dupNames.indexOf(nm) < 0) dupNames.push(nm); } else { _dupSeen = Object.create(null); for (var _dsi = 0; _dsi < dupNames.length; _dsi++) _dupSeen[dupNames[_dsi]] = true; if (!_dupSeen[nm]){ _dupSeen[nm] = true; dupNames.push(nm); } } return; }
      try {
        var r = vaultSavePreset(mig.p, store);
        if (r.saved){ saved++; seen[nm] = true; if (r.dropped) dropped = dropped.concat(r.dropped); }
      } catch (e){}
    } catch (e){}
  });
  var msg;
  if (!items || !items.length) msg = "bundle rỗng — không có preset nào để nhập";
  else if (!ok) msg = "bundle không có preset hợp lệ — không nhập được preset nào";
  else {
    msg = "đã nhập " + ok + "/" + items.length + " preset từ bundle";
    if (dup) msg += " — " + dup + " trùng tên đã bỏ qua (" + dupNames.join(", ") + ")";
    if (ok - dup === 0) msg += " (không lưu thêm preset nào — tất cả đều trùng tên)";
    else msg += (saved < ok - dup) ? " (Opt-In tắt: không lưu vào thư viện)" : " vào thư viện";
    if (dropped.length) msg += " — đã loại preset cũ nhất vì thư viện đầy (" + dropped.join(", ") + ")";
    msg += " — đã áp dụng preset đầu tiên";
  }
  return { ok:ok, saved:saved, skipped:(items ? items.length : 0) - ok, dup:dup, dupNames:dupNames, dropped:dropped, first:first, msg:msg };
}
$("psImp").addEventListener("change", function(){
  var f = this.files && this.files[0]; if (!f) return;
  var rd = new FileReader();
  rd.onload = function(){
    try {
      var impText = String(rd.result || "");

      if (/(?:^|\n)\s*(?:preamp\s*:|filter\s+\d+\s*:)/i.test(impText)){
        var ap = apoParseText(impText);
        var _apoNm = f.name || "preset", _apoDot = typeof _apoNm === "string" ? _apoNm.lastIndexOf(".") : -1; ap.p.name = (typeof _apoNm === "string" ? (_apoDot >= 0 ? _apoNm.slice(0, _apoDot) : _apoNm) : _apoNm.replace(/\.[^.]*$/, "")) + " (APO)";
        applyPresetV2(ap.p);
        lastPreset = ap.p;
        _psPresetJsonEl.textContent = JSON.stringify(ap.p, null, 1);
        _psDlEl.disabled = false;
        var apOver = (typeof bands !== "undefined" && ap.p.eq.bands.length > bands.length) ? (ap.p.eq.bands.length - bands.length) : 0;
        _psPresetMsgEl.textContent = "đã nhập preset Equalizer APO: " + ap.p.eq.bands.length + " band" +
          (ap.preamp === null ? "" : " · preamp " + manualPreDb.toFixed(2) + " dB (đã kẹp theo khoảng preamp thủ công)") +
          (apOver ? " · đã bỏ " + apOver + " band vượt quá số band engine (" + bands.length + ")" : "") +
          (ap.off ? " · đã bỏ " + ap.off + " band OFF" : "") +
          (ap.dropped ? " · đã bỏ " + ap.dropped + " band hỏng" : "") +
          " — các band còn lại giữ nguyên, target/psycho giữ nguyên (giống nhập preset JSON)";
        return;
      }
      var parsed = JSON.parse(impText);
      if ((parsed && parsed.kind === "web-autoeq-preset-bundle-v1" && Array.isArray(parsed.presets)) || Array.isArray(parsed)){
        var impItems = Array.isArray(parsed) ? parsed : parsed.presets;
        var imp = importPresetBundle(impItems);
        if (imp.first){ try { applyPresetV2(imp.first); } catch (e){} lastPreset = imp.first; _psPresetJsonEl.textContent = JSON.stringify(imp.first, null, 1); _psDlEl.disabled = false; }
        _psPresetMsgEl.textContent = imp.msg;
        return;
      }
      var mig = migratePreset(parsed);
      applyPresetV2(mig.p);
      lastPreset = mig.p;
      _psPresetJsonEl.textContent = JSON.stringify(mig.p, null, 1);
      _psDlEl.disabled = false;
      _psPresetMsgEl.textContent = mig.migrated ? "đã MIGRATE v1 → v2 và áp dụng" : "đã nhập & áp dụng preset v2";
    } catch (err){ _psPresetMsgEl.textContent = "lỗi nhập preset: "+err.message; }
  };
  rd.readAsText(f);
});

function pearson(a, b){
  if (!a || !b || !(Array.isArray(a) || ArrayBuffer.isView(a)) || !(Array.isArray(b) || ArrayBuffer.isView(b)) || typeof a.length !== "number" || typeof b.length !== "number" || a.length !== b.length) return 0;
  var n = a.length, ma = 0, mb = 0, i;
  for (i=0;i<n;i++){ if (typeof a[i] !== "number" || typeof b[i] !== "number" || !isFinite(a[i]) || !isFinite(b[i])) return 0; }

  for (i=0;i+3<n;i+=4){ ma += a[i]; mb += b[i]; ma += a[i+1]; mb += b[i+1]; ma += a[i+2]; mb += b[i+2]; ma += a[i+3]; mb += b[i+3]; }
  for (;i<n;i++){ ma += a[i]; mb += b[i]; }
  ma /= n; mb /= n;
  var sab = 0, saa = 0, sbb = 0, da, db;
  for (i=0;i+3<n;i+=4){
    da = a[i]-ma; db = b[i]-mb; sab += da*db; saa += da*da; sbb += db*db;
    da = a[i+1]-ma; db = b[i+1]-mb; sab += da*db; saa += da*da; sbb += db*db;
    da = a[i+2]-ma; db = b[i+2]-mb; sab += da*db; saa += da*da; sbb += db*db;
    da = a[i+3]-ma; db = b[i+3]-mb; sab += da*db; saa += da*da; sbb += db*db;
  }
  for (;i<n;i++){ da = a[i]-ma; db = b[i]-mb; sab += da*db; saa += da*da; sbb += db*db; }
  var _p = saa*sbb;
  if (!isFinite(ma) || !isFinite(mb) || !isFinite(sab) || !isFinite(saa) || !isFinite(sbb) || !isFinite(_p) || _p === 0 || saa < 1e-300 || sbb < 1e-300){
    var _xa = 0, _xb = 0;
    for (i=0;i<n;i++){ if (Math.abs(a[i]) > _xa) _xa = Math.abs(a[i]); if (Math.abs(b[i]) > _xb) _xb = Math.abs(b[i]); }
    if (!(_xa > 0) || !(_xb > 0)) return 0;
    var _ma = 0, _mb = 0;
    for (i=0;i<n;i++){ _ma += a[i]/_xa; _mb += b[i]/_xb; }
    _ma /= n; _mb /= n;
    var _sab = 0, _saa = 0, _sbb = 0;
    for (i=0;i<n;i++){ da = a[i]/_xa - _ma; db = b[i]/_xb - _mb; _sab += da*db; _saa += da*da; _sbb += db*db; }
    return (_saa > 0 && _sbb > 0) ? _sab/Math.sqrt(_saa*_sbb) : 0;
  }
  return (saa > 0 && sbb > 0) ? sab/Math.sqrt(_p) : 0;
}
var _btnPsVerifyEl=$("btnPsVerify"),_psV1El=$("psV1"),_psV1OkEl=$("psV1Ok"),_psV2El=$("psV2"),_psV2OkEl=$("psV2Ok"),_psV3El=$("psV3"),_psV3OkEl=$("psV3Ok"),_psV4El=$("psV4"),_psV4OkEl=$("psV4Ok"),_psV5El=$("psV5"),_psV5OkEl=$("psV5Ok"),_psV6El=$("psV6"),_psV6OkEl=$("psV6Ok"),_psV7El=$("psV7"),_psV7OkEl=$("psV7Ok"),_psV8El=$("psV8"),_psV8OkEl=$("psV8Ok");
_btnPsVerifyEl.addEventListener("click", function(){
  var fs = displayFs || 48000;

  var notchSnap = JSON.stringify({ n: PSY.notch, c: PSY.calFreq });

  var g = loudGainsFor(60, 80, fs);
  var fe = loudFitError(g, 60, 80, fs);
  var gN = loudGainsFor(45, 80, fs);
  var feN = loudFitError(gN, 45, 80, fs);
  var _gTxt;
  if (Array.isArray(g)){ _gTxt = ""; var _gn = g.length; for (var _gi = 0; _gi < _gn; _gi++){ if (_gi) _gTxt += ", "; var _gx = g[_gi]; if (_gx === undefined && !(_gi in g)) continue; _gTxt += _gx.toFixed(2); } }
  else _gTxt = g.map(function(x){ return x.toFixed(2); }).join(", ");
  _psV1El.textContent = "60/80 phon: RMS "+fe.rms.toFixed(2)+" dB · max "+fe.max.toFixed(2)+" dB @ "+Math.round(fe.maxf)+" Hz · gains ["+_gTxt+"] · Night 45/80: RMS "+feN.rms.toFixed(2)+" dB · max "+feN.max.toFixed(2)+" dB @ "+Math.round(feN.maxf)+" Hz (kep +/-15 dB)";
  _psV1OkEl.innerHTML = (fe.rms <= 0.75 && fe.max <= 1.5) ? '<span class="pass">ĐẠT</span>' : '<span class="fail">CHƯA ĐẠT</span>';

  PSY.calFreq = 7200; PSY.notch.freq = 7200; PSY.notch.depth = -5; PSY.notch.q = 4; PSY.notch.on = true;
  syncPsyUI(); applyPsycho();
  var nc = rbjCoeffs("peaking", 7200, -5, 4, fs), minF = 0, minV = 1e9;
  for (var f = 5000; f <= 10000; f += 5){ var v = biquadMagDb(nc, f, fs); if (v < minV){ minV = v; minF = f; } }
  var errF = Math.abs(minF - 7200)/7200*100;
  var ok2 = errF <= 1 && minV <= -3.5;
  _psV2El.textContent = "đáy notch đo tại "+Math.round(minF)+" Hz (lệch "+errF.toFixed(2)+"%), sâu "+fmtDb(minV,1)+" dB — notch đã bật trên đồ thị tổng";
  _psV2OkEl.innerHTML = ok2 ? '<span class="pass">ĐẠT</span>' : '<span class="fail">CHƯA ĐẠT</span>';

  var N = 8192, seed = 123456789, s = new Float64Array(N), i;
  for (i=0;i<N;i++){ seed = (seed*1103515245 + 12345) % 2147483648; s[i] = seed/2147483648*2 - 1; }
  var corrBefore = pearson(s, s);
  var itdS = Math.max(1, Math.round(PSY.cross.itdMs*fs/1000));
  var lpA = 1 - Math.exp(-2*Math.PI*6500/fs), lp = 0, far = new Float64Array(N);
  for (i=0;i<N;i++){ var d = (i - itdS >= 0) ? s[i-itdS] : 0; lp += lpA*(d - lp); far[i] = lp*0.85; }
  var corrAfter = pearson(s, far);
  var ok3 = corrAfter < corrBefore - 0.3;
  _psV3El.textContent = "tương quan zero-lag: tai nghe thường (L=R) "+corrBefore.toFixed(3)+" → qua stage (tai xa trễ ITD "+PSY.cross.itdMs.toFixed(2)+" ms + ILD thông thấp) "+corrAfter.toFixed(3);
  _psV3OkEl.innerHTML = ok3 ? '<span class="pass">ĐẠT</span>' : '<span class="fail">CHƯA ĐẠT</span>';

  var cfg = { thr:-20, ratio:4, range:-8 };
  var o30 = dynOffsetDb(-30, cfg), o10 = dynOffsetDb(-10, cfg);
  var ok4 = Math.abs(o30) <= 0.5 && o10 <= -4;
  _psV4El.textContent = "tone −30 dBFS → offset "+fmtDb(o30)+" dB (gần như không tác động) · tone −10 dBFS → offset "+fmtDb(o10)+" dB (cắt rõ)";
  _psV4OkEl.innerHTML = ok4 ? '<span class="pass">ĐẠT</span>' : '<span class="fail">CHƯA ĐẠT</span>';

  var lp500 = lowpassCoeffs(500, 1, fs), hp5000 = highpassCoeffs(5000, 1, fs), bp100 = bandpassCoeffs(100, 1.41, fs);
  var lpLo = biquadMagDb(lp500, 100, fs), lpHi = biquadMagDb(lp500, 8000, fs);
  var hpLo = biquadMagDb(hp5000, 100, fs), hpHi = biquadMagDb(hp5000, 8000, fs);
  var bpAt = biquadMagDb(bp100, 100, fs), bpFar = biquadMagDb(bp100, 1000, fs);
  var oRms = dynOffsetDb(-13.01, { thr:-20, ratio:4, range:-8 });
  var ok5 = lpLo > -1 && lpHi < -20 && hpLo < -20 && hpHi > -1 && (bpAt - bpFar) > 10 && Math.abs(oRms - (-5.24)) <= 0.3;
  _psV5El.textContent = "LP500: 100 Hz " + fmtDb(lpLo) + " dB · 8 kHz " + fmtDb(lpHi) + " dB; HP5000: 100 Hz " + fmtDb(hpLo) + " dB · 8 kHz " + fmtDb(hpHi) + " dB; BP100: 100 Hz " + fmtDb(bpAt) + " dB · 1 kHz " + fmtDb(bpFar) + " dB; offset RMS sine " + fmtDb(oRms) + " dB";
  _psV5OkEl.innerHTML = ok5 ? '<span class="pass">ĐẠT</span>' : '<span class="fail">CHƯA ĐẠT</span>';

   var pf0 = earProbeFreqAt(0), pf1 = earProbeFreqAt(1), pfMid = earProbeFreqAt(0.5);
   var cA = earResCompare(7200, 7200*Math.pow(2, 1/12));
   var cB = earResCompare(7200, 9500);
   var cE = earResCompare(7200, 7200*Math.pow(2, 2/12));
   var ok6 = Math.abs(pf0-5500) < 1 && Math.abs(pf1-9500) < 1 && Math.abs(pfMid-Math.sqrt(5500*9500)) < 1
     && cA && cA.agree && Math.abs(cA.suggested-7200*Math.pow(2, 1/24)) < 1
     && cB && !cB.agree && cE && cE.agree && earResCompare(7200, NaN) === null && earResCompare(0, 7200) === null
     && Math.abs(earProbeFreqAt(NaN)-5500) < 1;
   _psV6El.textContent = "quet: 0% -> "+Math.round(pf0)+" Hz - 50% -> "+Math.round(pfMid)+" Hz - 100% -> "+Math.round(pf1)+" Hz; 7200 vs 7629 Hz (1 ban am): "+(cA ? "KHOP, de xuat "+Math.round(cA.suggested)+" Hz" : "loi")+" - 7200 vs 9500 Hz ("+(cB ? cB.semitones.toFixed(2) : "?")+" ban am): "+(cB && !cB.agree ? "CHUA KHOP, khong ap dung" : "loi");
   _psV6OkEl.innerHTML = ok6 ? '<span class="pass">ĐẠT</span>' : '<span class="fail">CHƯA ĐẠT</span>';

   var sh1 = blindShuffleIdx(4, blindSeededRng(7)), sh2 = blindShuffleIdx(4, blindSeededRng(7));
   var _shTxt; var shOk = sh1.length === 4 && sh1.slice().sort(function(a,b){ return a - b; }).join(",") === "0,1,2,3" && (_shTxt = sh1.join(",")) === sh2.join(",");
   var rk = blindRankPairs([{cand:0,sample:1,rating:5},{cand:1,sample:2,rating:3},{cand:2,sample:3,rating:5},{cand:3,sample:4,rating:2}]);
   var rkOk = rk.length === 4 && rk[0].cand === 0 && rk[1].cand === 2 && rk[2].cand === 1 && rk[3].cand === 3;
   var sc = blindSanitizeCand({name:"t", count:20, bands:[{freq:NaN,type:"peaking",gain:99,q:0,on:true}]});
   var scOk = sc.bands.length === 1 && sc.bands[0].freq === 1000 && sc.bands[0].gain === 12 && sc.bands[0].q === 0.1;
   var ok7 = shOk && rkOk && scOk && blindSanitizeRating(3) === 3 && blindSanitizeRating(0) === null && blindSanitizeRating(6) === null;
   var _rkTxt; if (_shTxt === undefined) _shTxt = sh1.join(",");
   if (Array.isArray(rk)){ _rkTxt = ""; var _rkn = rk.length; for (var _rki = 0; _rki < _rkn; _rki++){ if (_rki) _rkTxt += ","; var _rkx = rk[_rki]; if (_rkx === undefined && !(_rki in rk)) continue; var _rkc = _rkx.cand; if (_rkc !== null && _rkc !== undefined) _rkTxt += _rkc; } }
   else _rkTxt = rk.map(function(r){ return r.cand; }).join(",");
   _psV7El.textContent = "xao tron hat giong 7 (4 mau): [" + _shTxt + "] - xep hang diem 5/3/5/2 -> ung vien [" + _rkTxt + "] - sanitize: gain 99 -> 12, freq NaN -> 1000, q 0 -> 0.1";
   _psV7OkEl.innerHTML = ok7 ? '<span class="pass">ĐẠT</span>' : '<span class="fail">CHƯA ĐẠT</span>';

   var hSet = hrtfParseJson(JSON.stringify({ sampleRate: 48000, directions: [
     { azimuth: -30, elevation: 0, left: [1, 0.5], right: [0.5, 0.25] },
     { azimuth: 0, elevation: 0, left: [1], right: [1] },
     { azimuth: 30, elevation: 0, left: [0.5, 0.25], right: [1, 0.5] } ] }));
   var hSel25 = hrtfSelectDirection(hSet.directions, 25, 0);
   var hSelM = hrtfSelectDirection(hSet.directions, -25, 0);
   var hJsonBad = null; try { hrtfParseJson('{"directions":[]}'); } catch (e) { hJsonBad = e.message; }
   var hSrBad = null; try { hrtfParseJson(JSON.stringify({ sampleRate: 48, directions: [{ azimuth: 0, elevation: 0, left: [1], right: [1] }] })); } catch (e) { hSrBad = e.message; }
   var hSrOk = hrtfParseJson(JSON.stringify({ sampleRate: 48000, directions: [{ azimuth: 0, elevation: 0, left: [1], right: [1] }] })).sampleRate;
   var hSrNull = hrtfParseJson(JSON.stringify({ directions: [{ azimuth: 0, elevation: 0, left: [1], right: [1] }] })).sampleRate;
   var hWavBytes = (function(){
     var samplesL = [16384, -16384, 0, 8192], samplesR = [-8192, 8192, 16384, 0], i, out = [];
     function pushStr(s){ for (var k = 0; k < s.length; k++) out.push(s.charCodeAt(k)); }
     function push16(v){ out.push(v & 255); out.push((v >> 8) & 255); }
     function push32(v){ out.push(v & 255); out.push((v >> 8) & 255); out.push((v >> 16) & 255); out.push((v >> 24) & 255); }
     pushStr("RIFF"); push32(36 + 16); pushStr("WAVE");
     pushStr("fmt "); push32(16); push16(1); push16(2); push32(48000); push32(48000 * 4); push16(4); push16(16);
     pushStr("data"); push32(16);
     for (i = 0; i < 4; i++){ push16(samplesL[i] < 0 ? 65536 + samplesL[i] : samplesL[i]); push16(samplesR[i] < 0 ? 65536 + samplesR[i] : samplesR[i]); }
     return new Uint8Array(out);
   })();
   var hWav = hrtfParseWav(hWavBytes);
   var hSofaSet = null, hSofaErr = null, hSofaTruncErr = null, hSofaBadErr = null;
  try {
    var hSofaBin = atob("iUhERg0KGgoAAAAAAAgIAAQAEAAAAAAAAAAAAAAAAAD//////////xg6AAAAAAAA//////////8AAAAAAAAAAGAAAAAAAAAAAQAAAAAAAACIAAAAAAAAAKgCAAAAAAAAAQAFAAEAAAAYAAAAAAAAABAAEAAAAAAAIAMAAAAAAAAQAQAAAAAAAFRSRUUAAAEA/////////////////////wAAAAAAAAAAABgAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABIRUFQAAAAAFgAAAAAAAAAQAAAAAAAAADIAgAAAAAAAAAAAAAAAAAARGF0YQAAAABTb3VyY2UAAFJlY2VpdmVyAAAAAAAAAABMaXN0ZW5lcgAAAAAAAAAARW1pdHRlcgABAAAAAAAAABgAAAAAAAAAAAAAAAAAAAARABAAAAAAAIgAAAAAAAAAqAIAAAAAAAAMAEgAAAAAAAEAEAAUAAgAU09GQUNvbnZlbnRpb25zABkBAQAQAAAAEAAAAAEAAAAAAAgAAAAAAAEAAAAAAAAAEwAAAAAIAAAAAAAAAQAAAAwAUAAAAAAAAQAXABQACABTT0ZBQ29udmVudGlvbnNWZXJzaW9uAAAZAQEAEAAAABAAAAABAAAAAAAIAAAAAAABAAAAAAAAAAMAAAAACAAAAAAAAAIAAAAMAEgAAAAAAAEACQAUAAgARGF0YVR5cGUAAAAAAAAAABkBAQAQAAAAEAAAAAEAAAAAAAgAAAAAAAEAAAAAAAAAAwAAAAAIAAAAAAAAAwAAAAEAAQABAAAAGAAAAAAAAAARABAAAAAAAFgEAAAAAAAAeAYAAAAAAABUUkVFAAABAP////////////////////8AAAAAAAAAAEgZAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASEVBUAAAAABYAAAAAAAAADgAAAAAAAAAmAYAAAAAAAAAAAAAAAAAAERhdGEuSVIARGF0YS5TYW1wbGluZ1JhdGUAAAAAAAAARGF0YS5EZWxheQAAAAAAAAEAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAFAAEAAAAAAQAAAAAAAAEAOAAAAAAAAQMBAAAAAAADAAAAAAAAAAIAAAAAAAAABQAAAAAAAAADAAAAAAAAAAIAAAAAAAAABQAAAAAAAAADABgAAQAAABEgPwAIAAAAAABAADQLADT/AwAAAAAAAAUACAABAAAAAgICAQAAAAAIABgAAAAAAAMBACAAAAAAAADwAAAAAAAAAAAAAAAAAAAAaAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABHQ09MAQAAAAAQAAAAAAAAAQAAAAAAAAATAAAAAAAAAFNpbXBsZUZyZWVGaWVsZEhSSVIAAAAAAAIAAAAAAAAAAwAAAAAAAAAyLjEAAAAAAAMAAAAAAAAAAwAAAAAAAABGSVIAAAAAAAQAAAAAAAAACQAAAAAAAABzcGhlcmljYWwAAAAAAAAAAAAAAAAAAAB4DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAU05PRAEABQAIAAAAAAAAADAEAAAAAAAAAQAAAAAAAABYBAAAAAAAAHgGAAAAAAAAOAAAAAAAAAAANQAAAAAAAAEAAAAAAAAAKDUAAAAAAABINwAAAAAAACgAAAAAAAAA6C8AAAAAAAABAAAAAAAAABAwAAAAAAAAMDIAAAAAAAAYAAAAAAAAANAqAAAAAAAAAQAAAAAAAAD4KgAAAAAAABgtAAAAAAAAEAAAAAAAAACwHAAAAAAAAAEAAAAAAAAA2BwAAAAAAAD4HgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFNOT0QBAAMAKAAAAAAAAACgGwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAA8AYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAJAaAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAUAAQAAAAABAAAAAAAAAQAIAAAAAAABAAAAAAAAAAMAGAABAAAAESA/AAgAAAAAAEAANAsANP8DAAAAAAAABQAIAAEAAAACAgIBAAAAAAgAGAAAAAAAAwHwIAAAAAAAAAgAAAAAAAAAAAAAAAAAAACYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEABQABAAAAAAEAAAAAAAABACgAAAAAAAECAQAAAAAAAwAAAAAAAAACAAAAAAAAAAMAAAAAAAAAAgAAAAAAAAADABgAAQAAABEgPwAIAAAAAABAADQLADT/AwAAAAAAAAUACAABAAAAAgICAQAAAAAIABgAAAAAAAMB+CAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAFAAEAAAAYAAAAAAAAABAAEAAAAAAAcB8AAAAAAABwAAAAAAAAAFRSRUUAAAEA/////////////////////wAAAAAAAAAAECkAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABIRUFQAAAAAFgAAAAAAAAAGAAAAAAAAAAYHwAAAAAAAAAAAAAAAAAAU291cmNlUG9zaXRpb24AAAEAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAAAAAAFgqAAAAAAAAeAAAAAAAAAAMAFAAAAAAAAEAFAAUAAgAU291cmNlUG9zaXRpb25fVHlwZQAAAAAAGQEBABAAAAAQAAAAAQAAAAAACAAAAAAAAQAAAAAAAAAJAAAAAAgAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwPwAAAAAAAOA/AAAAAAAA0D8AAAAAAAAAAAAAAAAAAMC/AAAAAAAA4D8AAAAAAADQPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOg/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADoPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA0D8AAAAAAADgPwAAAAAAAPA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAPA/AAAAAAAA4D8AAAAAAADQPwAAAAAAAMA/AAAAAAAAAAAAAAAAAHDnQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD7AAAAAAAAAAAAAAAAAAADwPwAAAAAAAAAAAAAAAAAAAAAAAAAAAADwPwAAAAAAAD5AAAAAAAAAAAAAAAAAAADwPwAAAAAAAAAAZmZmZmZmtj8AAAAAAAAAAAAAAAAAAAAAZmZmZmZmtr8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEABQABAAAAAAEAAAAAAAABACgAAAAAAAECAQAAAAAAAwAAAAAAAAADAAAAAAAAAAMAAAAAAAAAAwAAAAAAAAADABgAAQAAABEgPwAIAAAAAABAADQLADT/AwAAAAAAAAUACAABAAAAAgICAQAAAAAIABgAAAAAAAMBKCEAAAAAAABIAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAU05PRAEAAQAIAAAAAAAAAAAoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABEAEAAAAAAA2BwAAAAAAAD4HgAAAAAAAAwAWAAAAAAAAQAVAAgAGABTb3VyY2VQb3NpdGlvbl9Vbml0cwAAAAATAQAABwAAAAEBAQAAAAAAAwAAAAAAAAADAAAAAAAAAGRlZ3JlZXNkZWdyZWVzbWV0cmUAAAAAAAEAAQABAAAAGAAAAAAAAAARABAAAAAAAPgqAAAAAAAAGC0AAAAAAABUUkVFAAABAP////////////////////8AAAAAAAAAAKAuAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASEVBUAAAAABYAAAAAAAAACAAAAAAAAAAOC0AAAAAAAAAAAAAAAAAAFJlY2VpdmVyUG9zaXRpb24AAAAAAAAAAAEAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAFAAEAAAAAAQAAAAAAAAEAKAAAAAAAAQIBAAAAAAACAAAAAAAAAAMAAAAAAAAAAgAAAAAAAAADAAAAAAAAAAMAGAABAAAAESA/AAgAAAAAAEAANAsANP8DAAAAAAAABQAIAAEAAAACAgIBAAAAAAgAGAAAAAAAAwFwIQAAAAAAADAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABTTk9EAQABAAgAAAAAAAAAkC0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAEAAAAYAAAAAAAAABEAEAAAAAAAEDAAAAAAAAAwMgAAAAAAAFRSRUUAAAEA/////////////////////wAAAAAAAAAAuDMAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABIRUFQAAAAAFgAAAAAAAAAIAAAAAAAAABQMgAAAAAAAAAAAAAAAAAATGlzdGVuZXJQb3NpdGlvbgAAAAAAAAAAAQAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAUAAQAAAAABAAAAAAAAAQAoAAAAAAABAgEAAAAAAAEAAAAAAAAAAwAAAAAAAAABAAAAAAAAAAMAAAAAAAAAAwAYAAEAAAARID8ACAAAAAAAQAA0CwA0/wMAAAAAAAAFAAgAAQAAAAICAgEAAAAACAAYAAAAAAADAaAhAAAAAAAAGAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFNOT0QBAAEACAAAAAAAAACoMgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQAAABgAAAAAAAAAEQAQAAAAAAAoNQAAAAAAAEg3AAAAAAAAVFJFRQAAAQD/////////////////////AAAAAAAAAADQOAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEhFQVAAAAAAWAAAAAAAAAAYAAAAAAAAAGg3AAAAAAAAAAAAAAAAAABFbWl0dGVyUG9zaXRpb24AAQAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEABQABAAAAAAEAAAAAAAABACgAAAAAAAECAQAAAAAAAQAAAAAAAAADAAAAAAAAAAEAAAAAAAAAAwAAAAAAAAADABgAAQAAABEgPwAIAAAAAABAADQLADT/AwAAAAAAAAUACAABAAAAAgICAQAAAAAIABgAAAAAAAMBuCEAAAAAAAAYAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAU05PRAEAAQAIAAAAAAAAAMA3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==");
    var hSofaBytes = new Uint8Array(hSofaBin.length);
    var hBi; for (hBi = 0; hBi < hSofaBin.length; hBi++) hSofaBytes[hBi] = hSofaBin.charCodeAt(hBi);
    hSofaSet = sofaExtractHrtf(hSofaBytes);
    try { sofaExtractHrtf(hSofaBytes.slice(0, 1000)); } catch (e2) { hSofaTruncErr = e2.message; }
    try { sofaExtractHrtf(new Uint8Array([78, 79, 84, 72, 68, 70, 53, 33])); } catch (e3) { hSofaBadErr = e3.message; }
  } catch (e) { hSofaErr = e.message; }
  var hSofaOk = !!hSofaSet && hSofaSet.sampleRate === 48000 && hSofaSet.directions.length === 3
    && hSofaSet.directions[0].azimuth === -30 && hSofaSet.directions[2].azimuth === 30
    && Math.abs(hSofaSet.directions[0].left[0] - 1) < 1e-12 && Math.abs(hSofaSet.directions[0].left[1] - 0.5) < 1e-12
    && Math.abs(hSofaSet.directions[2].left[2] - 1) < 1e-12 && hSofaTruncErr !== null && hSofaBadErr !== null;
   var hConv = hrtfConvolve([1, 0, 0], [0.5, 0.25]);
   var hRs = hrtfResample([0, 10, 20], 48000, 48000);
   var hPk = hrtfPeakScale([2, 0.5], [0.25]);
   var ok8 = hSet.directions.length === 3 && hSel25 && hSel25.index === 2 && Math.abs(hSel25.dist - 5) < 0.01
     && hSelM && hSelM.index === 0 && hJsonBad !== null
     && hSrBad !== null && hSrOk === 48000 && hSrNull === null
     && hWav.sampleRate === 48000 && Math.abs(hWav.left[0] - 0.5) < 1e-9 && Math.abs(hWav.left[1] + 0.5) < 1e-9 && Math.abs(hWav.right[2] - 0.5) < 1e-9
     && hSofaOk
     && hConv.length === 4 && Math.abs(hConv[0] - 0.5) < 1e-12 && Math.abs(hConv[1] - 0.25) < 1e-12 && hConv[2] === 0 && hConv[3] === 0
     && hRs.length === 3 && hRs[1] === 10 && Math.abs(hPk.factor - 0.5) < 1e-12
     && hrtfConvolve([], [1]).length === 0 && hrtfSelectDirection([], 0, 0) === null;
   _psV8El.textContent = "JSON 3 huong: muon 25° -> huong 30° (lech 5°), muon -25° -> -30°; WAV stereo 16-bit parse dung (L0 0.5, L1 -0.5, R2 0.5); SOFA HDF5 giai ma that tu fixture h5py nhung san (3 huong -30/0/30°, rate 48000, IR khop tuyet doi; file sai chu ky/cat ngan bi tu choi kem ly do); chập [1,0,0]x[0.5,0.25] = [0.5,0.25,0,0]; peak 2.0 -> he so 0.5; sampleRate JSON 48 bi tu choi, 48000 nhan, vang mat -> null (theo engine)";
   _psV8OkEl.innerHTML = ok8 ? '<span class="pass">ĐẠT</span>' : '<span class="fail">CHƯA ĐẠT</span>';
  var nsR = JSON.parse(notchSnap); PSY.notch = nsR.n; PSY.calFreq = nsR.c; syncPsyUI(); applyPsycho();
});

var HRTF = { on: false, set: null, srcName: "", az: 0, el: 0, sel: -1, nodes: null, graphOn: false, builtFor: "" };
function hrtfWrapAz(a){
  var v = typeof a === "number" ? a + 0 : (typeof a === "string" && /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(a.trim()) ? parseFloat(a) : NaN); if (!isFinite(v)) return 0;
  if (v > 7200 || v < -7200){
    var _r = v % 360;
    if (_r > 180) _r -= 360; else if (_r <= -180) _r += 360;
    return _r;
  }
  while (v > 180) v -= 360; while (v <= -180) v += 360; return v;
}

function hrtfAngDist(az1, el1, az2, el2){
  if (typeof az1 !== "number" || typeof el1 !== "number" || typeof az2 !== "number" || typeof el2 !== "number") return NaN;
  if (!isFinite(az1) || !isFinite(el1) || !isFinite(az2) || !isFinite(el2)) return NaN;
  if (az1 > 7200 || az1 < -7200) az1 %= 360;
  if (el1 > 7200 || el1 < -7200) el1 %= 360;
  if (az2 > 7200 || az2 < -7200) az2 %= 360;
  if (el2 > 7200 || el2 < -7200) el2 %= 360;
  var r = Math.PI / 180;
  var s1 = Math.sin(el1 * r), c1 = Math.cos(el1 * r), s2 = Math.sin(el2 * r), c2 = Math.cos(el2 * r);
  var dAz = (az1 - az2) * r, cosD = Math.cos(dAz), sinD = Math.sin(dAz);
  var y1 = c2 * sinD, y2 = c1 * s2 - s1 * c2 * cosD;
  var y = Math.sqrt(y1 * y1 + y2 * y2);
  var x = s1 * s2 + c1 * c2 * cosD;
  return Math.atan2(y, x) / r;
}

var HRTF_EL_TRIG = new WeakMap();

var HRTF_SEL_CACHE = new WeakMap();
function hrtfSelectDirection(dirs, az, el){
  if (!Array.isArray(dirs) || !dirs.length) return null;
  if (typeof az !== "number" || !isFinite(az)) az = 0;
  if (typeof el !== "number" || !isFinite(el)) el = 0;
  var r = Math.PI / 180;
  var s1 = Math.sin(el * r), c1 = Math.cos(el * r);
  var _azr = az * r, ux = c1 * Math.cos(_azr), uy = c1 * Math.sin(_azr), uz = s1;
  var _useCache = ((typeof dirs === "object" && dirs !== null) || typeof dirs === "function") && typeof dirs.length === "number" && isFinite(dirs.length) && dirs.length >= 0 && Math.floor(dirs.length) === dirs.length;
  var _ck = null;
  if (_useCache){
    _ck = HRTF_SEL_CACHE.get(dirs);
    if (!_ck || _ck.len !== dirs.length){ _ck = { len: dirs.length, ref: new Array(dirs.length), az: new Float64Array(dirs.length), el: new Float64Array(dirs.length), x: new Float64Array(dirs.length), y: new Float64Array(dirs.length), z: new Float64Array(dirs.length), s: new Float64Array(dirs.length), c: new Float64Array(dirs.length) }; HRTF_SEL_CACHE.set(dirs, _ck); }
  }
  var best = -1, bestC = -Infinity, _dn = dirs.length, i;
  for (i = 0; i < _dn; i++){
    var _dir = dirs[i], _dot;
    if (!_dir || (typeof _dir !== "object" && typeof _dir !== "function") || typeof _dir.azimuth !== "number" || !isFinite(_dir.azimuth) || typeof _dir.elevation !== "number" || !isFinite(_dir.elevation)) continue;
    if (_ck && _ck.ref[i] === _dir && _ck.az[i] === _dir.azimuth && _ck.el[i] === _dir.elevation){
      _dot = ux * _ck.x[i] + uy * _ck.y[i] + uz * _ck.z[i];
    } else {
      var _se = Math.sin(_dir.elevation * r), _coe = Math.cos(_dir.elevation * r), _dar = _dir.azimuth * r;
      var _x = _coe * Math.cos(_dar), _y = _coe * Math.sin(_dar);
      _dot = ux * _x + uy * _y + uz * _se;
      if (_ck && _dir && (typeof _dir === "object" || typeof _dir === "function")){ _ck.ref[i] = _dir; _ck.az[i] = _dir.azimuth; _ck.el[i] = _dir.elevation; _ck.x[i] = _x; _ck.y[i] = _y; _ck.z[i] = _se; _ck.s[i] = _se; _ck.c[i] = _coe; }
    }
    if (_dot > bestC){ bestC = _dot; best = i; }
  }
  if (best < 0) return null;
  var _bd = dirs[best], _seB, _coeB;
  if (_ck && _ck.ref[best] === _bd && _ck.az[best] === _bd.azimuth && _ck.el[best] === _bd.elevation){ _seB = _ck.s[best]; _coeB = _ck.c[best]; }
  else { _seB = Math.sin(_bd.elevation * r); _coeB = Math.cos(_bd.elevation * r); }
  var _da = (az - _bd.azimuth) * r, _cosD = Math.cos(_da), _sinD = Math.sin(_da);
  var c = s1 * _seB + c1 * _coeB * _cosD;
  if (c > 1) c = 1; if (c < -1) c = -1;
  var _y1 = _coeB * _sinD, _y2 = c1 * _seB - s1 * _coeB * _cosD;
  var bd = Math.atan2(Math.sqrt(_y1 * _y1 + _y2 * _y2), c) / r;
  return { index: best, dir: _bd, dist: bd };
}
function hrtfSanitizeDir(d){
  if (!d || typeof d !== "object") return null;
  var az = parseFloat(d.azimuth); if (!isFinite(az)) az = 0; if (az > 180 || az < -180){ var _r = az % 360; if (_r > 180) _r -= 360; else if (_r < -180) _r += 360; az = _r + 0; }
  var el = parseFloat(d.elevation); if (!isFinite(el)) el = 0; el = Math.max(-90, Math.min(90, el));
  function clean(arr){
    if (!Array.isArray(arr)) return null;

    var out = new Array(arr.length), i, v, x;
    for (i = 0; i < arr.length; i++){
      x = arr[i];
      if (typeof x === "number"){ if (!isFinite(x)) return null; v = x + 0; }
      else { v = parseFloat(x); if (!isFinite(v)) return null; }
      out[i] = v;
    }
    if (out.length < 1 || out.length > 65536) return null;
    return out;
  }
  var L = clean(d.left), R = clean(d.right);
  if (!L || !R) return null;
  return { azimuth: az, elevation: el, left: L, right: R };
}
function hrtfParseJson(text){
  var o;
  try { o = JSON.parse(text); } catch (e) { throw new Error("JSON không hợp lệ: " + e.message); }
  var sr = null;

  if (o && o.sampleRate !== undefined && o.sampleRate !== null){
    var srv = parseFloat(o.sampleRate);
    if (!isFinite(srv) || srv < 8000 || srv > 192000) throw new Error("sampleRate JSON ngoài 8–192 kHz (" + o.sampleRate + " Hz)");
    sr = Math.round(srv);
  }
  var list = null;
  if (o && Array.isArray(o.directions)) list = o.directions;
  else if (o && (Array.isArray(o.left) || Array.isArray(o.right))) list = [o];
  else throw new Error("JSON HRTF cần mảng directions hoặc một hướng {azimuth, elevation, left, right}");
  var dirs = [], i, d;
  for (i = 0; i < list.length; i++){ d = hrtfSanitizeDir(list[i]); if (d) dirs.push(d); }
  if (!dirs.length) throw new Error("không có hướng HRTF hợp lệ nào trong file (cần left/right là mảng số hữu hạn, dài 1..65536)");
  return { sampleRate: sr, directions: dirs };
}
function hrtfWavSample(dv, p, fmt){
  if (fmt.audio === 3){
    if (fmt.bits === 32) return dv.getFloat32(p, true);
    if (fmt.bits === 64) return dv.getFloat64(p, true);
    return NaN;
  }
  if (fmt.audio !== 1) return NaN;
  if (fmt.bits === 16) return dv.getInt16(p, true) / 32768;
  if (fmt.bits === 8) return (dv.getUint8(p) - 128) / 128;
  if (fmt.bits === 24){
    var v = dv.getUint8(p) | (dv.getUint8(p + 1) << 8) | (dv.getUint8(p + 2) << 16);
    if (v & 0x800000) v -= 0x1000000;
    return v / 8388608;
  }
  if (fmt.bits === 32) return dv.getInt32(p, true) / 2147483648;
  return NaN;
}

function hrtfParseWav(buf){
  var u = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  function str(o, n){ var s = "", i; for (i = 0; i < n; i++) s += String.fromCharCode(u[o + i]); return s; }
  if (u.length < 44 || str(0, 4) !== "RIFF" || str(8, 4) !== "WAVE") throw new Error("không phải file WAV RIFF/WAVE");
  var dv = new DataView(u.buffer, u.byteOffset, u.byteLength);
  var off = 12, fmt = null, data = null;
  while (off + 8 <= u.length){
    var id = str(off, 4), sz = dv.getUint32(off + 4, true);
    if (id === "fmt "){ fmt = { audio: dv.getUint16(off + 8, true), ch: dv.getUint16(off + 10, true), sr: dv.getUint32(off + 12, true), bits: dv.getUint16(off + 22, true) }; }
    else if (id === "data"){ data = { off: off + 8, len: sz }; }
    off += 8 + sz + (sz % 2);
  }
  if (!fmt || !data) throw new Error("WAV thiếu chunk fmt hoặc data");
  if (fmt.ch < 2) throw new Error("WAV mono không đủ cặp HRIR trái/phải — cần WAV stereo (kênh trái = HRIR trái, kênh phải = HRIR phải)");
  if (!isFinite(fmt.sr) || fmt.sr < 8000 || fmt.sr > 192000) throw new Error("sample rate WAV ngoài 8–192 kHz");
  var bytesPer = fmt.bits / 8;
  if (bytesPer !== Math.floor(bytesPer) || bytesPer < 1) throw new Error("độ sâu bit WAV không hỗ trợ");
  var frames = Math.floor(data.len / (bytesPer * fmt.ch));
  if (frames < 1) throw new Error("WAV không có mẫu nào");
  var L = new Array(frames), R = new Array(frames), i, p, a, b;

  var _step = bytesPer * fmt.ch, _rd;
  if (fmt.audio === 3 && fmt.bits === 32) _rd = function(dv, p){ return dv.getFloat32(p, true); };
  else if (fmt.audio === 3 && fmt.bits === 64) _rd = function(dv, p){ return dv.getFloat64(p, true); };
  else if (fmt.audio === 1 && fmt.bits === 16) _rd = function(dv, p){ return dv.getInt16(p, true) / 32768; };
  else if (fmt.audio === 1 && fmt.bits === 8) _rd = function(dv, p){ return (dv.getUint8(p) - 128) / 128; };
  else if (fmt.audio === 1 && fmt.bits === 24) _rd = function(dv, p){ var v = dv.getUint8(p) | (dv.getUint8(p + 1) << 8) | (dv.getUint8(p + 2) << 16); if (v & 0x800000) v -= 0x1000000; return v / 8388608; };
  else if (fmt.audio === 1 && fmt.bits === 32) _rd = function(dv, p){ return dv.getInt32(p, true) / 2147483648; };
  else _rd = function(dv, p){ return NaN; };
  if (fmt.audio === 1 && fmt.bits === 16 && fmt.ch === 2 && ((dv.byteOffset + data.off) % 2 === 0) && data.off + frames * 4 <= u.length && (new Uint8Array(new Uint16Array([1]).buffer)[0] === 1)){
    var _vw = new Int16Array(dv.buffer, dv.byteOffset + data.off, frames * 2);
    for (i = 0; i < frames; i++){ L[i] = _vw[2 * i] / 32768; R[i] = _vw[2 * i + 1] / 32768; }
    return { sampleRate: fmt.sr, left: L, right: R };
  }
  if (fmt.ch === 2 && ((dv.byteOffset + data.off) % 4 === 0) && data.off + frames * 8 <= u.length && (new Uint8Array(new Uint16Array([1]).buffer)[0] === 1)){
    if (fmt.audio === 1 && fmt.bits === 32){ var _vw32 = new Int32Array(dv.buffer, dv.byteOffset + data.off, frames * 2); for (i = 0; i < frames; i++){ L[i] = _vw32[2 * i] / 2147483648; R[i] = _vw32[2 * i + 1] / 2147483648; } return { sampleRate: fmt.sr, left: L, right: R }; }
    if (fmt.audio === 3 && fmt.bits === 32){ var _vwf = new Float32Array(dv.buffer, dv.byteOffset + data.off, frames * 2); for (i = 0; i < frames; i++){ a = _vwf[2 * i]; b = _vwf[2 * i + 1]; if (!isFinite(a) || !isFinite(b)) throw new Error("định dạng mẫu WAV không hỗ trợ (cần PCM 8/16/24/32-bit hoặc float 32/64-bit)"); L[i] = a; R[i] = b; } return { sampleRate: fmt.sr, left: L, right: R }; }
  }
  if (fmt.audio === 3 && fmt.bits === 64 && fmt.ch === 2 && ((dv.byteOffset + data.off) % 8 === 0) && data.off + frames * 16 <= u.length && (new Uint8Array(new Uint16Array([1]).buffer)[0] === 1)){
    var _vw64 = new Float64Array(dv.buffer, dv.byteOffset + data.off, frames * 2);
    for (i = 0; i < frames; i++){ a = _vw64[2 * i]; b = _vw64[2 * i + 1]; if (!isFinite(a) || !isFinite(b)) throw new Error("định dạng mẫu WAV không hỗ trợ (cần PCM 8/16/24/32-bit hoặc float 32/64-bit)"); L[i] = a; R[i] = b; }
    return { sampleRate: fmt.sr, left: L, right: R };
  }
  if (fmt.audio === 1 && fmt.bits === 24 && fmt.ch === 2 && data.off + frames * 6 <= u.length){
    for (i = 0, p = data.off; i < frames; i++, p += 6){
      var _v24 = u[p] | (u[p + 1] << 8) | (u[p + 2] << 16); if (_v24 & 0x800000) _v24 -= 0x1000000; L[i] = _v24 / 8388608;
      _v24 = u[p + 3] | (u[p + 4] << 8) | (u[p + 5] << 16); if (_v24 & 0x800000) _v24 -= 0x1000000; R[i] = _v24 / 8388608;
    }
    return { sampleRate: fmt.sr, left: L, right: R };
  }
  if (fmt.audio === 1 && fmt.bits === 8 && fmt.ch === 2 && data.off + frames * 2 <= u.length){
    for (i = 0, p = data.off; i < frames; i++, p += 2){ L[i] = (u[p] - 128) / 128; R[i] = (u[p + 1] - 128) / 128; }
    return { sampleRate: fmt.sr, left: L, right: R };
  }
  for (i = 0, p = data.off; i < frames; i++, p += _step){
    a = _rd(dv, p); b = _rd(dv, p + bytesPer);
    if (!isFinite(a) || !isFinite(b)) throw new Error("định dạng mẫu WAV không hỗ trợ (cần PCM 8/16/24/32-bit hoặc float 32/64-bit)");
    L[i] = a; R[i] = b;
  }
  return { sampleRate: fmt.sr, left: L, right: R };
}

function sofaFail(msg){ throw new Error(msg); }
function sofaU16(dv, o){
  if (!dv || typeof dv.getUint16 !== "function" || typeof dv.byteLength !== "number" || typeof o !== "number" || o % 1 !== 0 || o < 0 || o + 2 > dv.byteLength) sofaFail("file HDF5 bị cắt (đọc ngoài cuối file)");
  return dv.getUint16(o, true);
}
function sofaU32(dv, o){
  if (!dv || typeof dv.getUint32 !== "function" || typeof dv.byteLength !== "number" || typeof o !== "number" || o % 1 !== 0 || o < 0 || o + 4 > dv.byteLength) sofaFail("file HDF5 bị cắt (đọc ngoài cuối file)");
  return dv.getUint32(o, true);
}
function sofaU64(dv, o){
  if (!dv || typeof dv.getUint32 !== "function" || typeof dv.byteLength !== "number" || typeof o !== "number" || o % 1 !== 0 || o < 0 || o + 8 > dv.byteLength) sofaFail("file HDF5 bị cắt (đọc ngoài cuối file)");
  var lo = dv.getUint32(o, true), hi = dv.getUint32(o + 4, true);
  if (hi === 0xFFFFFFFF && lo === 0xFFFFFFFF) return -1;
  return hi * 4294967296 + lo;
}
function sofaReq(dv, o, n){
  if (!dv || typeof dv.byteLength !== "number" || typeof o !== "number" || typeof n !== "number" || o % 1 !== 0 || n % 1 !== 0 || o < 0 || n < 0 || o + n > dv.byteLength) sofaFail("file HDF5 bị cắt (đọc ngoài cuối file)");
}
function sofaSigOk(u){
  if (!u || !(Array.isArray(u) || ArrayBuffer.isView(u)) || typeof u.length !== "number") return false;
  return u.length >= 8 && u[0] === 0x89 && u[1] === 0x48 && u[2] === 0x44 && u[3] === 0x46 &&
    u[4] === 0x0D && u[5] === 0x0A && u[6] === 0x1A && u[7] === 0x0A;
}
function sofaBytesEq(u, o, sig){
  var i;
  if (!u || typeof sig !== "string" || typeof o !== "number" || o % 1 !== 0 || !(Array.isArray(u) || ArrayBuffer.isView(u)) || typeof u.length !== "number") return false;
  if (o < 0 || o + sig.length > u.length) return false;
  for (i = 0; i < sig.length; i++) if (u[o + i] !== sig.charCodeAt(i)) return false;
  return true;
}
function sofaReadOh1(u, dv, addr){
  var msgs = [], queue = [], seenCont = {}, i, t, b, sz, _qi = 0;
  function readBlock(start, len, isCont){
    var p = start, end = start + len, hdr;
    if (isCont){
      while (p < end){
        if (p + 8 > dv.byteLength) sofaFail("khối continuation của object header bị cắt");
        t = sofaU16(dv, p); sz = sofaU16(dv, p + 2);
        if (sz < 0 || p + 8 + sz > end) sofaFail("message trong khối continuation vượt quá khối");
        msgs.push({ type: t, off: p + 8, size: sz });
        if (t === 0x0010) queue.push({ off: p + 8, size: sz });
        p += 8 + sz; p = (p + 7) & ~7;
      }
    } else {
      sofaReq(dv, start, 16);
      if (u[start] !== 1) sofaFail("object header phiên bản " + u[start] + " chưa hỗ trợ (chỉ hỗ trợ v1, tức file superblock v0)");
      var hsize = sofaU32(dv, start + 8);
      p = start + 16; end = start + 16 + hsize;
      if (end > dv.byteLength) sofaFail("object header bị cắt");
      while (p < end){
        if (p + 8 > end) break;
        t = sofaU16(dv, p); sz = sofaU16(dv, p + 2);
        if (p + 8 + sz > end) sofaFail("message trong object header vượt quá header");
        msgs.push({ type: t, off: p + 8, size: sz });
        if (t === 0x0010) queue.push({ off: p + 8, size: sz });
        p += 8 + sz; p = (p + 7) & ~7;
      }
    }
  }
  readBlock(addr, 0, false);
  while (_qi < queue.length){
    var c = queue[_qi++];
    var off = sofaU64(dv, c.off), len = sofaU64(dv, c.off + 8);
    if (off < 0 || len < 0 || off + len > dv.byteLength) sofaFail("khối continuation của object header nằm ngoài file");
    var key = off + ":" + len;
    if (seenCont[key]) continue;
    seenCont[key] = true;
    readBlock(off, len, true);
  }
  return msgs;
}
function sofaMsg(msgs, type){
  var i;
  for (i = 0; i < msgs.length; i++) if (msgs[i].type === type) return msgs[i];
  return null;
}
function sofaHeapInfo(u, dv, heapAddr){
  sofaReq(dv, heapAddr, 32);
  if (!sofaBytesEq(u, heapAddr, "HEAP")) sofaFail("local heap không có chữ ký HEAP");
  if (u[heapAddr + 4] !== 0) sofaFail("local heap phiên bản " + u[heapAddr + 4] + " chưa hỗ trợ");
  var segSize = sofaU64(dv, heapAddr + 8);
  var segAddr = sofaU64(dv, heapAddr + 24);
  if (segAddr < 0 || segSize < 0 || segAddr + segSize > dv.byteLength) sofaFail("data segment của local heap nằm ngoài file");
  return { segAddr: segAddr, segSize: segSize };
}
function sofaHeapName(u, heap, linkOff){
  var s, e, out = "", i;
  if (linkOff < 0 || linkOff >= heap.segSize) sofaFail("offset tên link trong heap vượt quá data segment");
  s = heap.segAddr + linkOff;
  e = s;
  while (e < heap.segAddr + heap.segSize && u[e] !== 0) e++;
  if (e >= heap.segAddr + heap.segSize) sofaFail("tên link trong heap không có byte 0 kết thúc");
  for (i = s; i < e; i++) out += String.fromCharCode(u[i]);
  return out;
}
function sofaGroupChildren(u, dv, btreeAddr, heapAddr, depth){
  if (depth > 32) sofaFail("nhóm HDF5 lồng nhau quá sâu (>32)");
  var heap = sofaHeapInfo(u, dv, heapAddr);
  var out = {}, stack = [btreeAddr], seenTree = {}, seenSnod = {};
  while (stack.length){
    var node = stack.pop();
    if (seenTree[node]) continue;
    seenTree[node] = true;
    sofaReq(dv, node, 24);
    if (!sofaBytesEq(u, node, "TREE")) sofaFail("B-tree của nhóm không có chữ ký TREE");
    if (u[node + 4] !== 0) sofaFail("B-tree nhóm loại " + u[node + 4] + " chưa hỗ trợ (chỉ hỗ trợ nhóm, loại 0)");
    var level = u[node + 5], n = sofaU16(dv, node + 6), p = node + 24, i;
    if (n < 0 || n > 100000) sofaFail("B-tree nhóm có số mục bất thường");
    for (i = 0; i < n; i++){
      var child = sofaU64(dv, p + 8);
      if (child < 0 || child >= dv.byteLength) sofaFail("B-tree nhóm trỏ ra ngoài file");
      if (level > 0) stack.push(child);
      else {
        if (seenSnod[child]) { p += 16; continue; }
        seenSnod[child] = true;
        sofaReq(dv, child, 8);
        if (!sofaBytesEq(u, child, "SNOD")) sofaFail("symbol node không có chữ ký SNOD");
        if (u[child + 4] !== 1) sofaFail("symbol node phiên bản " + u[child + 4] + " chưa hỗ trợ");
        var nsym = sofaU16(dv, child + 6), q = child + 8, j;
        for (j = 0; j < nsym; j++){
          sofaReq(dv, q, 40);
          var linkOff = sofaU64(dv, q), ohAddr = sofaU64(dv, q + 8);
          var cacheType = sofaU32(dv, q + 16);
          var scrB = sofaU64(dv, q + 24), scrH = sofaU64(dv, q + 32);
          if (ohAddr < 0 || ohAddr >= dv.byteLength) sofaFail("symbol table trỏ tới object header ngoài file");
          var nm = sofaHeapName(u, heap, linkOff);
          out[nm] = { oh: ohAddr, cacheType: cacheType, btree: scrB, heap: scrH };
          q += 40;
        }
      }
      p += 16;
    }
  }
  return out;
}
function sofaGroupChildrenOf(u, dv, entry, depth){
  var msgs = sofaReadOh1(u, dv, entry.oh);
  var st = sofaMsg(msgs, 0x0011);
  if (st){
    var bt = sofaU64(dv, st.off), hp = sofaU64(dv, st.off + 8);
    if (bt < 0 || hp < 0 || bt >= dv.byteLength || hp >= dv.byteLength) sofaFail("symbol table của nhóm trỏ ra ngoài file");
    return sofaGroupChildren(u, dv, bt, hp, depth);
  }
  if (entry.cacheType === 1 && entry.btree >= 0 && entry.heap >= 0)
    return sofaGroupChildren(u, dv, entry.btree, entry.heap, depth);
  sofaFail("nhóm HDF5 không có bảng symbol (chỉ hỗ trợ nhóm superblock v0)");
}
var SOFA_F16_POW2 = (function(){
  var t = new Array(41);
  t[24] = 1;
  for (var i = 25; i < 41; i++) t[i] = t[i - 1] * 2;
  for (var j = 23; j >= 0; j--) t[j] = t[j + 1] / 2;
  return t;
})();
function sofaF16(bits){ if (typeof bits !== "number") return NaN;
  var exp = (bits >> 10) & 0x1F, mant = bits & 0x3FF;
  if (exp === 0){ var _v0 = mant * SOFA_F16_POW2[0]; return (bits & 0x8000) ? -_v0 : _v0; }
  if (exp === 31) return mant === 0 ? ((bits & 0x8000) ? -Infinity : Infinity) : NaN;
  var _v = (1024 + mant) * SOFA_F16_POW2[exp - 1];
  return (bits & 0x8000) ? -_v : _v;
}
function sofaReadDataset(u, dv, ohAddr, offSize, lenSize){
  var msgs = sofaReadOh1(u, dv, ohAddr);
  var i, flt = null;
  for (i = 0; i < msgs.length; i++){
    if (msgs[i].type === 0x000B){
      if (msgs[i].size >= 2 && u[msgs[i].off + 1] > 0)
        sofaFail("dataset dùng bộ lọc/nén (filter pipeline) — chỉ hỗ trợ dữ liệu không nén");
    }
    if (msgs[i].type === 0x0007) sofaFail("dataset dùng file dữ liệu ngoài (external storage) — chưa hỗ trợ");
  }
  var dsMsg = sofaMsg(msgs, 0x0001);
  var dtMsg = sofaMsg(msgs, 0x0003);
  var loMsg = sofaMsg(msgs, 0x0008);
  if (!dsMsg) sofaFail("dataset thiếu message dataspace");
  if (!dtMsg) sofaFail("dataset thiếu message datatype");
  if (!loMsg) sofaFail("dataset thiếu message layout");
  var dsb = dsMsg.off;
  var dsVer = u[dsb];
  if (dsVer !== 1 && dsVer !== 2 && dsVer !== 3) sofaFail("dataspace phiên bản " + dsVer + " chưa hỗ trợ");
  var ndims = u[dsb + 1], dsFlags = u[dsb + 2];
  if (dsFlags & 2) sofaFail("dataspace có hoán vị chiều (permutation) — chưa hỗ trợ");
  if (ndims > 8) sofaFail("dataspace có số chiều bất thường (" + ndims + ")");
  var p = dsb + 8, dims = [], k;
  for (k = 0; k < ndims; k++){
    var dsz = lenSize === 8 ? sofaU64(dv, p) : sofaU32(dv, p);
    if (dsz < 0 || dsz > 1000000000) sofaFail("dataspace có kích thước chiều bất thường");
    dims.push(dsz); p += lenSize;
  }
  if (dsFlags & 1) p += ndims * lenSize;
  var dtb = dtMsg.off;
  var dtVer = u[dtb] >> 4, dtClass = u[dtb] & 0x0F;
  if (dtVer !== 1) sofaFail("datatype phiên bản " + dtVer + " chưa hỗ trợ");
  var bitfield = u[dtb + 1] | (u[dtb + 2] << 8) | (u[dtb + 3] << 16);
  var typeSize = sofaU32(dv, dtb + 4);
  var be = (bitfield & 1) === 1;
  var kind, signed = false;
  if (dtClass === 0){
    if (typeSize !== 1 && typeSize !== 2 && typeSize !== 4 && typeSize !== 8)
      sofaFail("kiểu số nguyên có kích thước " + typeSize + " byte — chưa hỗ trợ");
    if (bitfield !== 0 && bitfield !== 1 && bitfield !== 8 && bitfield !== 9)
      sofaFail("kiểu số nguyên không chuẩn (bitfield 0x" + bitfield.toString(16) + ")");
    signed = (bitfield & 8) !== 0;
    var pr = dtMsg.off + 8;
    sofaReq(dv, pr, 8);
    if (u[pr] !== 0 || u[pr + 1] !== 0 || sofaU16(dv, pr + 2) !== typeSize * 8 ||
        u[pr + 4] !== 0 || u[pr + 5] !== 0 || u[pr + 6] !== 0 || u[pr + 7] !== 0)
      sofaFail("kiểu số nguyên không chuẩn (properties lệch khỏi số nguyên chuẩn)");
    kind = signed ? "int" : "uint";
  } else if (dtClass === 1){
    var wantBf = typeSize === 2 ? 0x0F20 : (typeSize === 4 ? 0x1F20 : (typeSize === 8 ? 0x3F20 : -1));
    if (wantBf < 0 || (bitfield & ~1) !== wantBf)
      sofaFail("kiểu float không chuẩn (không phải IEEE 754, bitfield 0x" + bitfield.toString(16) + ")");
    var props = dtMsg.off + 8;
    sofaReq(dv, props, 16);
    var wantProps = typeSize === 2 ? [0,0,16,0,10,5,0,10,15,0,0,0,0,0,0,0] :
      (typeSize === 4 ? [0,0,32,0,23,8,0,23,127,0,0,0,0,0,0,0] :
      [0,0,64,0,52,11,0,52,255,3,0,0,0,0,0,0]);
    for (k = 0; k < 16; k++) if (u[props + k] !== wantProps[k])
      sofaFail("kiểu float không chuẩn (properties lệch khỏi IEEE 754)");
    kind = "float";
  } else {
    sofaFail("datatype class " + dtClass + " chưa hỗ trợ (chỉ hỗ trợ số nguyên và float)");
  }
  var lob = loMsg.off, loVer = u[lob], addr = -1, alloc = -1;
  if (loVer === 3){
    var loClass = u[lob + 1];
    if (loClass === 1){
      addr = sofaU64(dv, lob + 2); alloc = sofaU64(dv, lob + 10);
    } else if (loClass === 2) sofaFail("dataset lưu dạng chunked — chỉ hỗ trợ contiguous");
    else if (loClass === 3) sofaFail("dataset lưu dạng compact — chỉ hỗ trợ contiguous");
    else sofaFail("layout class " + loClass + " (v3) chưa hỗ trợ");
  } else if (loVer === 1){
    var loDim = u[lob + 1];
    if (loDim !== ndims) sofaFail("layout v1 có số chiều lệch với dataspace");
    var loClass1 = u[lob + 2];
    if (loClass1 === 0){ addr = sofaU64(dv, lob + 8); alloc = sofaU64(dv, lob + 8 + offSize); }
    else if (loClass1 === 1) sofaFail("dataset lưu dạng chunked — chỉ hỗ trợ contiguous");
    else if (loClass1 === 2) sofaFail("dataset lưu dạng compact — chỉ hỗ trợ contiguous");
    else sofaFail("layout class " + loClass1 + " (v1) chưa hỗ trợ");
  } else if (loVer === 2){
    var loClass2 = u[lob + 1];
    if (loClass2 === 0){ addr = sofaU64(dv, lob + 2); alloc = sofaU64(dv, lob + 2 + offSize); }
    else if (loClass2 === 1) sofaFail("dataset lưu dạng chunked — chỉ hỗ trợ contiguous");
    else if (loClass2 === 2) sofaFail("dataset lưu dạng compact — chỉ hỗ trợ contiguous");
    else sofaFail("layout class " + loClass2 + " (v2) chưa hỗ trợ");
  } else {
    sofaFail("layout phiên bản " + loVer + " chưa hỗ trợ");
  }
  var count = 1, total = 1;
  for (k = 0; k < dims.length; k++){
    if (dims[k] === 0) sofaFail("dataset có chiều bằng 0 (không có dữ liệu)");
    total *= dims[k];
    if (total > 64000000) sofaFail("dataset quá lớn (>64 triệu phần tử)");
  }
  if (dims.length === 0) total = 1;
  var need = total * typeSize;
  if (addr < 0 || alloc < need || addr + need > dv.byteLength)
    sofaFail("vùng dữ liệu của dataset nằm ngoài file hoặc nhỏ hơn kích thước cần đọc");
  var values = new Array(total), idx, v, _o, _bg;
  if (kind === "float"){
    if (typeSize === 2){
      if (!be && ((dv.byteOffset + addr) % 2 === 0) && (new Uint8Array(new Uint16Array([1]).buffer)[0] === 1)){
        var _vw16 = new Uint16Array(dv.buffer, dv.byteOffset + addr, total);
        for (idx = 0; idx < total; idx++){
          var _bits = _vw16[idx], _exp = (_bits >> 10) & 0x1F;
          if (_exp === 31) sofaFail("dataset chứa giá trị không hữu hạn (NaN/Infinity)");
          var _mant = _bits & 0x3FF;
          v = _exp === 0 ? _mant * SOFA_F16_POW2[0] : (1024 + _mant) * SOFA_F16_POW2[_exp - 1];
          values[idx] = (_bits & 0x8000) ? -v : v;
        }
      } else {
        for (idx = 0, _o = addr; idx < total; idx++, _o += typeSize){
          v = sofaF16(dv.getUint16(_o, !be));
          if (!isFinite(v)) sofaFail("dataset chứa giá trị không hữu hạn (NaN/Infinity)");
          values[idx] = v;
        }
      }
    } else if (typeSize === 4){
      var _vw4 = (!be && ((dv.byteOffset + addr) % 4 === 0) &&
        (new Uint8Array(new Uint16Array([1]).buffer)[0] === 1)) ?
        new Float32Array(dv.buffer, dv.byteOffset + addr, total) : null;
      if (_vw4){
        for (idx = 0; idx + 3 < total; idx += 4){
          v = _vw4[idx]; if (!isFinite(v)) sofaFail("dataset chứa giá trị không hữu hạn (NaN/Infinity)"); values[idx] = v;
          v = _vw4[idx + 1]; if (!isFinite(v)) sofaFail("dataset chứa giá trị không hữu hạn (NaN/Infinity)"); values[idx + 1] = v;
          v = _vw4[idx + 2]; if (!isFinite(v)) sofaFail("dataset chứa giá trị không hữu hạn (NaN/Infinity)"); values[idx + 2] = v;
          v = _vw4[idx + 3]; if (!isFinite(v)) sofaFail("dataset chứa giá trị không hữu hạn (NaN/Infinity)"); values[idx + 3] = v;
        }
        for (; idx < total; idx++){
          v = _vw4[idx];
          if (!isFinite(v)) sofaFail("dataset chứa giá trị không hữu hạn (NaN/Infinity)");
          values[idx] = v;
        }
      } else {
        for (idx = 0, _o = addr; idx < total; idx++, _o += typeSize){
          v = dv.getFloat32(_o, !be);
          if (!isFinite(v)) sofaFail("dataset chứa giá trị không hữu hạn (NaN/Infinity)");
          values[idx] = v;
        }
      }
    } else {
      var _vw8 = (!be && ((dv.byteOffset + addr) % 8 === 0) &&
        (new Uint8Array(new Uint16Array([1]).buffer)[0] === 1)) ?
        new Float64Array(dv.buffer, dv.byteOffset + addr, total) : null;
      if (_vw8){
        for (idx = 0; idx + 3 < total; idx += 4){
          v = _vw8[idx]; if (!isFinite(v)) sofaFail("dataset chứa giá trị không hữu hạn (NaN/Infinity)"); values[idx] = v;
          v = _vw8[idx + 1]; if (!isFinite(v)) sofaFail("dataset chứa giá trị không hữu hạn (NaN/Infinity)"); values[idx + 1] = v;
          v = _vw8[idx + 2]; if (!isFinite(v)) sofaFail("dataset chứa giá trị không hữu hạn (NaN/Infinity)"); values[idx + 2] = v;
          v = _vw8[idx + 3]; if (!isFinite(v)) sofaFail("dataset chứa giá trị không hữu hạn (NaN/Infinity)"); values[idx + 3] = v;
        }
        for (; idx < total; idx++){
          v = _vw8[idx];
          if (!isFinite(v)) sofaFail("dataset chứa giá trị không hữu hạn (NaN/Infinity)");
          values[idx] = v;
        }
      } else {
        for (idx = 0, _o = addr; idx < total; idx++, _o += typeSize){
          v = dv.getFloat64(_o, !be);
          if (!isFinite(v)) sofaFail("dataset chứa giá trị không hữu hạn (NaN/Infinity)");
          values[idx] = v;
        }
      }
    }
  } else if (typeSize === 1){
    if (signed){
      for (idx = 0, _o = addr; idx < total; idx++, _o += typeSize){
        v = dv.getInt8(_o);
        values[idx] = v;
      }
    } else {
      for (idx = 0, _o = addr; idx < total; idx++, _o += typeSize){
        v = dv.getUint8(_o);
        values[idx] = v;
      }
    }
  } else if (typeSize === 2){
    if (signed){
      for (idx = 0, _o = addr; idx < total; idx++, _o += typeSize){
        v = dv.getInt16(_o, !be);
        values[idx] = v;
      }
    } else {
      for (idx = 0, _o = addr; idx < total; idx++, _o += typeSize){
        v = dv.getUint16(_o, !be);
        values[idx] = v;
      }
    }
  } else if (typeSize === 4){
    if (signed){
      for (idx = 0, _o = addr; idx < total; idx++, _o += typeSize){
        v = dv.getInt32(_o, !be);
        values[idx] = v;
      }
    } else {
      for (idx = 0, _o = addr; idx < total; idx++, _o += typeSize){
        v = dv.getUint32(_o, !be);
        values[idx] = v;
      }
    }
  } else {
    if (signed){
      for (idx = 0, _o = addr; idx < total; idx++, _o += typeSize){
        _bg = dv.getBigInt64(_o, !be);
        if (_bg > 9007199254740991n || _bg < -9007199254740991n)
          sofaFail("giá trị nguyên 64-bit vượt giới hạn số JS an toàn");
        v = Number(_bg);
        if (!isFinite(v)) sofaFail("dataset chứa giá trị không hữu hạn (NaN/Infinity)");
        values[idx] = v;
      }
    } else {
      for (idx = 0, _o = addr; idx < total; idx++, _o += typeSize){
        _bg = dv.getBigUint64(_o, !be);
        if (_bg > 9007199254740991n || _bg < -9007199254740991n)
          sofaFail("giá trị nguyên 64-bit vượt giới hạn số JS an toàn");
        v = Number(_bg);
        if (!isFinite(v)) sofaFail("dataset chứa giá trị không hữu hạn (NaN/Infinity)");
        values[idx] = v;
      }
    }
  }
  return { dims: dims, values: values, kind: kind, typeSize: typeSize };
}
function sofaExtractHrtf(u8){
  if (!(u8 instanceof Uint8Array) && !(u8 instanceof ArrayBuffer) && !(typeof SharedArrayBuffer !== "undefined" && u8 instanceof SharedArrayBuffer)){ var _sofaOk = Array.isArray(u8); if (_sofaOk) for (var _sofaI = 0; _sofaI < u8.length; _sofaI++) if (typeof u8[_sofaI] !== "number" || u8[_sofaI] % 1 !== 0 || u8[_sofaI] < 0 || u8[_sofaI] > 255){ _sofaOk = false; break; } if (!_sofaOk) sofaFail("sofaExtractHrtf: dữ liệu đầu vào phải là Uint8Array, ArrayBuffer hoặc mảng byte nguyên 0-255"); }
  var u = u8 instanceof Uint8Array ? u8 : new Uint8Array(u8);
  if (!sofaSigOk(u)) sofaFail("không phải file HDF5 (thiếu chữ ký \\x89HDF ở đầu file)");
  var dv = new DataView(u.buffer, u.byteOffset, u.byteLength);
  var sbVer = u[8];
  if (sbVer === 2 || sbVer === 3)
    sofaFail("superblock HDF5 v" + sbVer + " (nhóm Link Info/fractal heap) chưa hỗ trợ — hãy lưu lại bằng h5py libver='earliest' hoặc SOFA Toolbox để được superblock v0");
  if (sbVer !== 0 && sbVer !== 1)
    sofaFail("superblock HDF5 phiên bản " + sbVer + " chưa hỗ trợ");
  var offSize = u[13], lenSize = u[14];
  if (offSize !== 8 || lenSize !== 8)
    sofaFail("size of offsets/lengths khác 8 byte (" + offSize + "/" + lenSize + ") — chưa hỗ trợ");
  var ste = 32 + 3 * offSize;
  var rootOh = sofaU64(dv, ste + offSize);
  var rootBt = sofaU64(dv, ste + 2 * offSize + 8);
  var rootHp = sofaU64(dv, ste + 3 * offSize + 8);
  if (rootOh < 0 || rootOh >= dv.byteLength) sofaFail("object header của nhóm gốc nằm ngoài file");
  var rootMsgs = sofaReadOh1(u, dv, rootOh);
  var rootSt = sofaMsg(rootMsgs, 0x0011);
  var bt = rootBt, hp = rootHp;
  if (rootSt){
    bt = sofaU64(dv, rootSt.off); hp = sofaU64(dv, rootSt.off + 8);
  }
  if (bt < 0 || hp < 0 || bt >= dv.byteLength || hp >= dv.byteLength)
    sofaFail("bảng symbol của nhóm gốc trỏ ra ngoài file");
  var root = sofaGroupChildren(u, dv, bt, hp, 0);
  if (!root["Data"]) sofaFail("file SOFA thiếu nhóm Data");
  if (!root["Source"]) sofaFail("file SOFA thiếu nhóm Source");
  var dataCh = sofaGroupChildrenOf(u, dv, root["Data"], 1);
  var srcCh = sofaGroupChildrenOf(u, dv, root["Source"], 1);
  if (!dataCh["Data.IR"]) sofaFail("file SOFA thiếu dataset Data/Data.IR");
  if (!dataCh["Data.SamplingRate"]) sofaFail("file SOFA thiếu dataset Data/Data.SamplingRate");
  if (!srcCh["SourcePosition"]) sofaFail("file SOFA thiếu dataset Source/SourcePosition");
  var ir = sofaReadDataset(u, dv, dataCh["Data.IR"].oh, offSize, lenSize);
  var sr = sofaReadDataset(u, dv, dataCh["Data.SamplingRate"].oh, offSize, lenSize);
  var sp = sofaReadDataset(u, dv, srcCh["SourcePosition"].oh, offSize, lenSize);
  if (ir.dims.length !== 3) sofaFail("Data.IR phải có 3 chiều [số hướng, số receiver, số mẫu], nhận được " + ir.dims.length + " chiều");
  var M = ir.dims[0], R = ir.dims[1], N = ir.dims[2];
  if (R !== 2) sofaFail("Data.IR cần đúng 2 receiver (trái/phải), nhận được " + R);
  if (N < 1 || N > 65536) sofaFail("Data.IR có số mẫu/kênh bất thường (" + N + ")");
  if (sp.dims.length !== 2 || sp.dims[1] !== 3)
    sofaFail("SourcePosition phải có dạng [số hướng, 3] (azimuth độ, elevation độ, bán kính), nhận được [" + sp.dims.join(", ") + "]");
  if (sp.dims[0] !== M)
    sofaFail("SourcePosition có " + sp.dims[0] + " hướng, lệch với Data.IR (" + M + " hướng)");
  if (sr.values.length < 1) sofaFail("Data.SamplingRate rỗng");
  var sr0 = sr.values[0], si;
  for (si = 0; si < sr.values.length; si++)
    if (sr.values[si] !== sr0) sofaFail("Data.SamplingRate không đồng nhất trong file");
  if (!isFinite(sr0) || sr0 < 8000 || sr0 > 192000)
    sofaFail("Data.SamplingRate ngoài 8–192 kHz (" + sr0 + " Hz)");
  var delay = null, delayMax = 0;
  if (dataCh["Data.Delay"]){
    var dl = sofaReadDataset(u, dv, dataCh["Data.Delay"].oh, offSize, lenSize);
    if (dl.dims.length !== 2 || dl.dims[0] !== M || dl.dims[1] !== 2)
      sofaFail("Data.Delay phải có dạng [" + M + ", 2], nhận được [" + dl.dims.join(", ") + "]");
    delay = dl.values;
  }
  var _irVals = ir.values, _irTotal = Math.min(_irVals.length, M * 2 * N);
  for (si = 0; si < _irTotal; si++){ var _irV = _irVals[si]; if (typeof _irV !== "number" || _irV !== _irV || _irV === Infinity || _irV === -Infinity) sofaFail("Data.IR mẫu số " + si + " không hữu hạn (" + _irV + ")"); }
  var dirs = (M >= 0 && M <= 16777216) ? new Array(M) : [], m, r;
  for (m = 0; m < M; m++){
    var azRaw = sp.values[m * 3], elRaw = sp.values[m * 3 + 1];
    if (typeof azRaw !== "number" || typeof elRaw !== "number" || !isFinite(azRaw) || !isFinite(elRaw)) sofaFail("SourcePosition hàng " + m + " có azimuth/elevation không hữu hạn (" + azRaw + "/" + elRaw + ")");
    if (Math.abs(azRaw) > 360) sofaFail("SourcePosition hàng " + m + " có azimuth vượt ±360° (" + azRaw + ") — file này có thể không dùng hệ spherical (azimuth/elevation độ)");
    if (elRaw < -90 || elRaw > 90) sofaFail("SourcePosition hàng " + m + " có elevation ngoài ±90° (" + elRaw + ") — file này có thể không dùng hệ spherical (azimuth/elevation độ)");
    var base = (m * 2) * N;
    var dL = 0, dR = 0;
    if (delay){
      dL = Math.round(delay[m * 2]); dR = Math.round(delay[m * 2 + 1]);
      if (!isFinite(dL) || !isFinite(dR)) sofaFail("Data.Delay hàng " + m + " có giá trị không hữu hạn");
      if (dL < 0 || dR < 0) sofaFail("Data.Delay hàng " + m + " có giá trị âm");
      if (N + dL > 65536 || N + dR > 65536) sofaFail("HRIR sau khi cộng delay vượt 65536 mẫu ở hướng " + m);
      if (dL > delayMax) delayMax = dL;
      if (dR > delayMax) delayMax = dR;
    }
    var left, right;

    if (dL){
      left = new Array(dL + N);
      for (r = 0; r < dL; r++) left[r] = 0;
      for (r = 0; r < N; r++) left[dL + r] = ir.values[base + r] + 0;
    } else left = ir.values.slice(base, base + N);
    if (dR){
      right = new Array(dR + N);
      for (r = 0; r < dR; r++) right[r] = 0;
      for (r = 0; r < N; r++) right[dR + r] = ir.values[base + N + r] + 0;
    } else right = ir.values.slice(base + N, base + 2 * N);

    var az = (typeof hrtfWrapAz === "function") ? hrtfWrapAz(azRaw) : azRaw;
    var dir = null;
    if (typeof hrtfSanitizeDir === "function"){

      var _az = az + 0; if (!isFinite(_az)) _az = 0; _az = Math.max(-180, Math.min(180, _az));
      var _el = elRaw + 0; if (!isFinite(_el)) _el = 0; _el = Math.max(-90, Math.min(90, _el));

      if (!dL && !dR && left.length === right.length && left.length >= 128){ for (r = 0; r < left.length; r++){ left[r] = left[r] + 0; right[r] = right[r] + 0; } }
      else { if (!dL) for (r = 0; r < left.length; r++) left[r] = left[r] + 0; if (!dR) for (r = 0; r < right.length; r++) right[r] = right[r] + 0; }
      dir = { azimuth: _az, elevation: _el, left: left, right: right };
    } else
      dir = { azimuth: azRaw, elevation: elRaw, left: left, right: right };
    if (!dir) sofaFail("hướng SOFA số " + m + " không hợp lệ sau khi kiểm tra");
    dirs[m] = dir;
  }
  return { sampleRate: Math.round(sr0), directions: dirs, taps: N, delayMax: delayMax, measurements: M };
}

function hrtfResample(x, from, to){
  if (!x || !x.length) return [];
  if (!isFinite(from) || !isFinite(to) || from <= 0 || to <= 0 || Math.abs(from - to) < 1) return x.slice();
  var ratio = from / to, n = Math.max(1, Math.round(x.length / ratio)), out = new Array(n), i, p, i0, f, p0, p1, p2, p3;

  var xc = null;

  if (ratio === 1 && (n > x.length || 2 * n > x.length)){
    var _xn = x.length; xc = new Array(_xn);
    for (i = 0; i < _xn; i++){ var _xv = x[i]; xc[i] = isFinite(_xv) ? _xv : 0; }
  }
  if (ratio > 1){

    var _fc = 0.5 / ratio, _hw = ratio < 2 ? Math.max(32 * ratio, 64) : 32 * ratio, _hwi = Math.ceil(_hw), _xn2 = x.length, _xc = new Array(_xn2), _ai, _xcMax = 0;
    for (_ai = 0; _ai < _xn2; _ai++){ var _xv2 = x[_ai]; var _xcs = isFinite(_xv2) ? _xv2 : 0; _xc[_ai] = _xcs; if (typeof _xcs === 'number'){ var _xca = _xcs < 0 ? -_xcs : _xcs; if (_xca > _xcMax) _xcMax = _xca; } else _xcMax = Infinity; }
    var _kernCache = {};
    for (i = 0; i < n; i++){
      p = i * ratio;
      var _ip = Math.floor(p), _frac = p - _ip;
      var _kern = _kernCache[_frac];
      if (!_kern){
        _kern = new Array(2 * _hwi + 1);
        var _sinStep = Math.sin(Math.PI / ratio), _cosStep = Math.cos(Math.PI / ratio), _sSinc = Math.sin(Math.PI * (-_hwi - _frac) / ratio), _cSinc = Math.cos(Math.PI * (-_hwi - _frac) / ratio);
        var _winStepS = Math.sin(Math.PI / _hw), _winStepC = Math.cos(Math.PI / _hw), _cwt = Math.cos(Math.PI * (-_hwi - _frac) / _hw), _swt = Math.sin(Math.PI * (-_hwi - _frac) / _hw);
        for (var _m = -_hwi; _m <= _hwi; _m++){
          var _d = _m - _frac, _u = 2 * _fc * _d;
          if (Math.abs(_d) > _hw){ _kern[_m + _hwi] = 0; }
          else {
            var _sinc = _u === 0 ? 1 : (Math.abs(_u) < 0.25 ? Math.sin(Math.PI * _u) : _sSinc) / (Math.PI * _u);
            var _win = 0.34 + 0.5 * _cwt + 0.16 * _cwt * _cwt;
            _kern[_m + _hwi] = 2 * _fc * _sinc * _win;
          }
          var _ns = _sSinc * _cosStep + _cSinc * _sinStep;
          _cSinc = _cSinc * _cosStep - _sSinc * _sinStep;
          _sSinc = _ns;
          var _ncw = _cwt * _winStepC - _swt * _winStepS;
          _swt = _swt * _winStepC + _cwt * _winStepS;
          _cwt = _ncw;
        }
        _kernCache[_frac] = _kern;
      }
      var _m0 = Math.max(-_hwi, Math.ceil(_frac - _hw), -_ip), _m1 = Math.min(_hwi, Math.floor(_frac + _hw), x.length - 1 - _ip);

      var _s = 0, _wsum = 0, _cs = 0, _cw = 0;
      if (_xcMax <= 1e150 && _hwi <= 100000){
        for (var _mm = _m0; _mm <= _m1; _mm++){
          var _wk = _kern[_mm + _hwi];
          var _y = _wk * _xc[_ip + _mm];
          var _ky = _y - _cs; var _kt = _s + _ky; _cs = (_kt - _s) - _ky; _s = _kt;
          var _kw = _wk - _cw; var _ktw = _wsum + _kw; _cw = (_ktw - _wsum) - _kw; _wsum = _ktw;
        }
      } else {
        for (var _mm = _m0; _mm <= _m1; _mm++){
          var _wk = _kern[_mm + _hwi];
          var _y = _wk * _xc[_ip + _mm];
          if (isFinite(_s) && isFinite(_y)){ var _ky = _y - _cs; var _kt = _s + _ky; _cs = (_kt - _s) - _ky; _s = _kt; } else _s += _y;
          if (isFinite(_wsum) && isFinite(_wk)){ var _kw = _wk - _cw; var _ktw = _wsum + _kw; _cw = (_ktw - _wsum) - _kw; _wsum = _ktw; } else _wsum += _wk;
        }
      }
      out[i] = _wsum !== 0 ? _s / _wsum : 0;
    }
    return out;
  }
  if (ratio < 1){

    var _fcU = 0.5, _hwU = 64, _hwiU = Math.ceil(_hwU), _xnU = x.length, _xcUT = (typeof _xnU === 'number' && _xnU >= 0 && Math.floor(_xnU) === _xnU && _xnU <= 4294967295), _xcU = _xcUT ? new Float64Array(_xnU) : new Array(_xnU), _aiU, _xcMaxU = 0, _xcUBad = false;
    for (_aiU = 0; _aiU < _xnU; _aiU++){ var _xvU = x[_aiU]; var _xcsU = isFinite(_xvU) ? _xvU : 0; _xcU[_aiU] = _xcsU; if (typeof _xcsU === 'number'){ var _xcaU = _xcsU < 0 ? -_xcsU : _xcsU; if (_xcaU > _xcMaxU) _xcMaxU = _xcaU; } else { _xcMaxU = Infinity; _xcUBad = true; } } if (_xcUT && _xcUBad){ _xcU = new Array(_xnU); for (_aiU = 0; _aiU < _xnU; _aiU++) _xcU[_aiU] = isFinite(x[_aiU]) ? x[_aiU] : 0; }
    var _kernCacheU = {};
    for (i = 0; i < n; i++){
      p = i * ratio;
      var _ipU = Math.floor(p), _fracU = p - _ipU;
      var _kernU = _kernCacheU[_fracU];
      if (!_kernU){
        _kernU = new Array(2 * _hwiU + 1);
        var _sinFracU = Math.sin(Math.PI * _fracU);
        var _cosStepU = Math.cos(Math.PI / _hwU), _sinStepU = Math.sin(Math.PI / _hwU), _cwtU = -Math.cos(Math.PI * _fracU / _hwU), _swtU = Math.sin(Math.PI * _fracU / _hwU);
        for (var _mU = -_hwiU; _mU <= _hwiU; _mU++){
          var _dU = _mU - _fracU, _uU = 2 * _fcU * _dU;
          if (Math.abs(_dU) > _hwU){ _kernU[_mU + _hwiU] = 0; }
          else {
            var _sincU = _uU === 0 ? 1 : -((_mU & 1) ? -_sinFracU : _sinFracU) / (Math.PI * _uU);
            var _winU = 0.34 + 0.5 * _cwtU + 0.16 * _cwtU * _cwtU;
            _kernU[_mU + _hwiU] = 2 * _fcU * _sincU * _winU;
          }
          var _ncU = _cwtU * _cosStepU - _swtU * _sinStepU;
          _swtU = _swtU * _cosStepU + _cwtU * _sinStepU;
          _cwtU = _ncU;
        }
        _kernCacheU[_fracU] = _kernU;
      }
      var _m0U = Math.max(-_hwiU, Math.ceil(_fracU - _hwU), -_ipU), _m1U = Math.min(_hwiU, Math.floor(_fracU + _hwU), x.length - 1 - _ipU);
      var _sU = 0, _wsumU = 0, _csU = 0, _cwU = 0;
      if (_xcMaxU <= 1e150){
        for (var _mmU = _m0U; _mmU <= _m1U; _mmU++){
          var _wkU = _kernU[_mmU + _hwiU];
          var _yU = _wkU * _xcU[_ipU + _mmU];
          var _kyU = _yU - _csU; var _ktU = _sU + _kyU; _csU = (_ktU - _sU) - _kyU; _sU = _ktU;
          var _kwU = _wkU - _cwU; var _ktwU = _wsumU + _kwU; _cwU = (_ktwU - _wsumU) - _kwU; _wsumU = _ktwU;
        }
      } else {
        for (var _mmU = _m0U; _mmU <= _m1U; _mmU++){
          var _wkU = _kernU[_mmU + _hwiU];
          var _yU = _wkU * _xcU[_ipU + _mmU];
          if (isFinite(_sU) && isFinite(_yU)){ var _kyU = _yU - _csU; var _ktU = _sU + _kyU; _csU = (_ktU - _sU) - _kyU; _sU = _ktU; } else _sU += _yU;
          if (isFinite(_wsumU) && isFinite(_wkU)){ var _kwU = _wkU - _cwU; var _ktwU = _wsumU + _kwU; _cwU = (_ktwU - _wsumU) - _kwU; _wsumU = _ktwU; } else _wsumU += _wkU;
        }
      }
      out[i] = _wsumU !== 0 ? _sU / _wsumU : 0;
    }
    return out;
  }
  if (xc){
    for (i = 0; i < n; i++){
      p = i * ratio; i0 = Math.floor(p); f = p - i0;
      p0 = (i0 - 1 >= 0) ? xc[i0 - 1] : 0;
      p1 = xc[i0];
      p2 = (i0 + 1 < x.length) ? xc[i0 + 1] : 0;
      p3 = (i0 + 2 < x.length) ? xc[i0 + 2] : 0;
      out[i] = 0.5 * ((2 * p1) + (-p0 + p2) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f * f + (-p0 + 3 * p1 - 3 * p2 + p3) * f * f * f);
    }
  } else {
    for (i = 0; i < n; i++){
      p = i * ratio; i0 = Math.floor(p); f = p - i0;
      p0 = (i0 - 1 >= 0 && isFinite(x[i0 - 1])) ? x[i0 - 1] : 0;
      p1 = isFinite(x[i0]) ? x[i0] : 0;
      p2 = (i0 + 1 < x.length && isFinite(x[i0 + 1])) ? x[i0 + 1] : 0;
      p3 = (i0 + 2 < x.length && isFinite(x[i0 + 2])) ? x[i0 + 2] : 0;
      out[i] = 0.5 * ((2 * p1) + (-p0 + p2) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f * f + (-p0 + 3 * p1 - 3 * p2 + p3) * f * f * f);
    }
  }
  return out;
}
function hrtfPeakScale(l, r){
  if (!Array.isArray(l) && !(ArrayBuffer.isView(l) && !(l instanceof DataView))) l = [];
  if (!Array.isArray(r) && !(ArrayBuffer.isView(r) && !(r instanceof DataView))) r = [];
  var pk = 0, i, v, n;
  n = l.length;
  for (i = 0; i + 3 < n; i += 4){
    v = (typeof l[i] === "number" ? Math.abs(l[i]) : 0); if (v > pk && v !== Infinity) pk = v;
    v = (typeof l[i+1] === "number" ? Math.abs(l[i+1]) : 0); if (v > pk && v !== Infinity) pk = v;
    v = (typeof l[i+2] === "number" ? Math.abs(l[i+2]) : 0); if (v > pk && v !== Infinity) pk = v;
    v = (typeof l[i+3] === "number" ? Math.abs(l[i+3]) : 0); if (v > pk && v !== Infinity) pk = v;
  }
  for (; i < n; i++){ v = (typeof l[i] === "number" ? Math.abs(l[i]) : 0); if (v > pk && v !== Infinity) pk = v; }
  n = r.length;
  for (i = 0; i + 3 < n; i += 4){
    v = (typeof r[i] === "number" ? Math.abs(r[i]) : 0); if (v > pk && v !== Infinity) pk = v;
    v = (typeof r[i+1] === "number" ? Math.abs(r[i+1]) : 0); if (v > pk && v !== Infinity) pk = v;
    v = (typeof r[i+2] === "number" ? Math.abs(r[i+2]) : 0); if (v > pk && v !== Infinity) pk = v;
    v = (typeof r[i+3] === "number" ? Math.abs(r[i+3]) : 0); if (v > pk && v !== Infinity) pk = v;
  }
  for (; i < n; i++){ v = (typeof r[i] === "number" ? Math.abs(r[i]) : 0); if (v > pk && v !== Infinity) pk = v; }
  return { peak: pk, factor: (pk > 1 ? 1 / pk : 1) };
}

function hrtfConvolve(mono, h){
  var m = mono || [], hh = h || [], i, j, a, b;
  if (!m.length || !hh.length) return [];
  var hc = new Array(hh.length);
  for (j = 0; j < hh.length; j++) hc[j] = isFinite(hh[j]) ? hh[j] : 0;
  var out = new Array(m.length + hh.length - 1); out.fill(0);
  var hn = hh.length, hn4 = hn - (hn % 4);
  for (i = 0; i < m.length; i++){
    a = isFinite(m[i]) ? m[i] : 0; if (a === 0) continue;
    for (j = 0; j < hn4; j += 4){ out[i+j] += a*hc[j]; out[i+j+1] += a*hc[j+1]; out[i+j+2] += a*hc[j+2]; out[i+j+3] += a*hc[j+3]; }
    for (; j < hn; j++){ b = hc[j]; out[i + j] += a * b; }
  }
  return out;
}
var _hrtfStateEl=$("hrtfState"),_hrtfInfoEl=$("hrtfInfo"),_hrtfSelEl=$("hrtfSel"),_hrtfToggleEl=$("hrtfToggle"),_hrtfAzOutEl=$("hrtfAzOut"),_hrtfElOutEl=$("hrtfElOut"),_hrtfAzEl=$("hrtfAz"),_hrtfElEl=$("hrtfEl"),_hrtfFileEl=$("hrtfFile"),_hrtfClearEl=$("hrtfClear"),_hrtfWavAzEl=$("hrtfWavAz"),_hrtfWavElEl=$("hrtfWavEl");
function hrtfRefreshUI(){
  var st = _hrtfStateEl, info = _hrtfInfoEl, sel = _hrtfSelEl;
  var _ht = _hrtfToggleEl; if (_ht){ _ht.textContent = HRTF.on ? "Tắt HRTF" : "Bật HRTF"; _ht.classList.toggle("on", HRTF.on); }
  if (st) st.textContent = HRTF.on ? "ĐANG BẬT" : "ĐANG TẮT";
  var _haz = _hrtfAzOutEl; if (_haz) _haz.textContent = HRTF.az + "°";
  var _hel = _hrtfElOutEl; if (_hel) _hel.textContent = HRTF.el + "°";
  if (info){
    if (!HRTF.set) info.textContent = "Chưa nạp bộ HRTF nào — hãy chọn file JSON, WAV stereo hoặc SOFA của bạn.";
    else info.textContent = "Bộ: " + HRTF.srcName + " · " + HRTF.set.directions.length + " hướng · rate " + (HRTF.set.sampleRate || "theo engine") + " Hz" + (HRTF.set.sampleRate && typeof AC !== "undefined" && AC && HRTF.set.sampleRate !== AC.sampleRate ? " (sẽ resample về " + AC.sampleRate + " Hz khi phát)" : "");
  }
  if (sel){
    if (!HRTF.set || HRTF.sel < 0) sel.textContent = "—";
    else {
      var d = HRTF.set.directions[HRTF.sel];
      var s = hrtfSelectDirection(HRTF.set.directions, HRTF.az, HRTF.el);
      sel.textContent = "Muốn " + HRTF.az + "° / " + HRTF.el + "° → dùng hướng gần nhất " + d.azimuth + "° / " + d.elevation + "° (lệch " + s.dist.toFixed(1) + "°, HRIR " + d.left.length + "/" + d.right.length + " mẫu)" + (typeof PSY !== "undefined" && PSY.cross && PSY.cross.on ? " · CẢNH BÁO: crossfeed tham số đang bật — nên tắt để tránh xử lý không gian 2 lần." : "");
    }
  }
}
function hrtfMakeBuffer(arr, sr){
  var _an = arr.length, buf = AC.createBuffer(1, _an, sr), ch = buf.getChannelData(0), i;
  for (i = 0; i < _an; i++){ var _v = arr[i]; ch[i] = isFinite(_v) ? _v : 0; }
  return buf;
}
function hrtfRebuildBuffers(){
  if (typeof AC === "undefined" || !AC || !HRTF.nodes || !HRTF.set || HRTF.sel < 0) return false;
  var d = HRTF.set.directions[HRTF.sel], sr = AC.sampleRate;

  var from = d.sampleRate || HRTF.set.sampleRate || sr;
  var l = hrtfResample(d.left, from, sr), r = hrtfResample(d.right, from, sr);
  var pk = hrtfPeakScale(l, r), i;
  if (pk.factor !== 1){ for (i = 0; i < l.length; i++) l[i] *= pk.factor; for (i = 0; i < r.length; i++) r[i] *= pk.factor; }
  HRTF.nodes.convL.buffer = hrtfMakeBuffer(l, sr);
  HRTF.nodes.convR.buffer = hrtfMakeBuffer(r, sr);
  HRTF.builtFor = HRTF.sel + "@" + HRTF.srcName;
  return true;
}
function hrtfApplyGraph(){
  if (typeof AC === "undefined" || !AC || typeof masterGain === "undefined" || !masterGain) return false;
  try {
    masterGain.disconnect();
    if (HRTF.on && HRTF.set && HRTF.sel >= 0){
      if (!HRTF.nodes){
        var sp = AC.createChannelSplitter(2);
        var mono = AC.createGain(); mono.channelCount = 1; mono.channelInterpretation = "speakers";
        var cL = AC.createConvolver(), cR = AC.createConvolver();
        var mg = AC.createChannelMerger(2);
        sp.connect(mono, 0); sp.connect(mono, 1);
        mono.connect(cL); mono.connect(cR);
        cL.connect(mg, 0, 0); cR.connect(mg, 0, 1);
        HRTF.nodes = { splitter: sp, mono: mono, convL: cL, convR: cR, merger: mg };
      }
      if (HRTF.builtFor !== HRTF.sel + "@" + HRTF.srcName) hrtfRebuildBuffers();
      masterGain.connect(HRTF.nodes.splitter);
      HRTF.nodes.merger.connect(AC.destination);
      HRTF.graphOn = true;
    } else {
      masterGain.connect(AC.destination);
      HRTF.graphOn = false;
    }
    return true;
  } catch (e) {
    try { masterGain.connect(AC.destination); } catch (e2) {}
    HRTF.graphOn = false;
    return false;
  }
}
function hrtfLoadSet(set, name){
  HRTF.set = set; HRTF.srcName = name || "";
  HRTF.az = 0; HRTF.el = 0;
  if (_hrtfAzEl) _hrtfAzEl.value = 0;
  if (_hrtfElEl) _hrtfElEl.value = 0;
  var s = hrtfSelectDirection(set.directions, 0, 0);
  HRTF.sel = s ? s.index : -1;
  HRTF.builtFor = "";
  if (HRTF.on) hrtfApplyGraph();
  hrtfRefreshUI();
}
function hrtfHandleFile(file){
  if (!file) return;
  var name = file.name || "", lower, isJson, isWav, isSofa;
  if (typeof name === "string"){ var _hd = name.lastIndexOf("."), _he = _hd >= 0 ? name.slice(_hd + 1).toLowerCase() : "";
    isJson = _he === "json"; isWav = _he === "wav"; isSofa = _he === "sofa"; }
  else { lower = name.toLowerCase();
    isJson = /\.json$/i.test(lower); isWav = /\.wav$/i.test(lower); isSofa = /\.sofa$/i.test(lower); }
  var info = _hrtfInfoEl;
  file.arrayBuffer().then(function(ab){
    var u = new Uint8Array(ab);
    try {
      if (isSofa){
        try {
          var sSet = sofaExtractHrtf(u);
          hrtfLoadSet(sSet, name);
          if (info) info.textContent = "Đã nạp SOFA: " + name + " · " + sSet.directions.length + " hướng · rate " + sSet.sampleRate + " Hz · HRIR " + sSet.taps + " mẫu/kênh" + (sSet.delayMax > 0 ? " (đã cộng delay tối đa " + sSet.delayMax + " mẫu vào đầu HRIR)" : "") + " · tự chọn hướng gần phía trước nhất.";
        } catch (eSofa) {
          if (info) info.textContent = "Không nạp được file SOFA: " + eSofa.message + " — file không bị nạp, không tạo HRIR giả. Hãy lưu lại bằng h5py libver='earliest'/SOFA Toolbox hoặc chuyển sang JSON/WAV rồi nạp lại.";
        }
        return;
      }
      if (isJson){
        var txt = new TextDecoder().decode(u);
        var set = hrtfParseJson(txt);
        hrtfLoadSet(set, name);
        if (info) info.textContent = "Đã nạp JSON: " + name + " · " + set.directions.length + " hướng · tự chọn hướng gần phía trước nhất.";
        return;
      }
      var w = hrtfParseWav(u);
      var az = parseFloat(_hrtfWavAzEl.value); if (!isFinite(az)) az = 0; az = Math.max(-180, Math.min(180, az));
      var el = parseFloat(_hrtfWavElEl.value); if (!isFinite(el)) el = 0; el = Math.max(-90, Math.min(90, el));
      var dir = hrtfSanitizeDir({ azimuth: az, elevation: el, left: w.left, right: w.right });
      if (!dir) throw new Error("cặp HRIR WAV không hợp lệ");
      if (HRTF.set && HRTF.set.sampleRate && w.sampleRate !== HRTF.set.sampleRate){
        dir.left = hrtfResample(dir.left, w.sampleRate, HRTF.set.sampleRate);
        dir.right = hrtfResample(dir.right, w.sampleRate, HRTF.set.sampleRate);
      }

      dir.sampleRate = (HRTF.set && HRTF.set.sampleRate) ? HRTF.set.sampleRate : w.sampleRate;
      if (HRTF.set){
        HRTF.set.directions.push(dir); HRTF.srcName = HRTF.srcName + " + " + name;
        var s2 = hrtfSelectDirection(HRTF.set.directions, HRTF.az, HRTF.el);
        HRTF.sel = s2 ? s2.index : -1; HRTF.builtFor = "";
        if (HRTF.on) hrtfApplyGraph();
        hrtfRefreshUI();
      } else {
        hrtfLoadSet({ sampleRate: w.sampleRate, directions: [dir] }, name);
      }
      if (info) info.textContent = "Đã thêm WAV: " + name + " → hướng " + az + "° / " + el + "° (" + dir.left.length + " mẫu/kênh).";
    } catch (e) {
      if (info) info.textContent = "Không nạp được " + name + ": " + e.message;
    }
  }).catch(function(e){
    if (info) info.textContent = "Không đọc được file: " + (e && e.message ? e.message : e);
  });
}
_hrtfFileEl.addEventListener("change", function(){ if (this.files && this.files[0]) hrtfHandleFile(this.files[0]); });
_hrtfToggleEl.addEventListener("click", function(){
  if (!HRTF.on && (!HRTF.set || HRTF.sel < 0)){ if (_hrtfInfoEl) _hrtfInfoEl.textContent = "Chưa có bộ HRTF — hãy nạp file JSON, WAV hoặc SOFA trước rồi mới bật."; return; }
  HRTF.on = !HRTF.on;
  if (HRTF.on && typeof engineReady !== "undefined" && !engineReady){ if (_hrtfInfoEl) _hrtfInfoEl.textContent = "HRTF đã bật chờ — bấm phát để khởi tạo engine, graph binaural sẽ tự gắn sau masterGain."; }
  else hrtfApplyGraph();
  hrtfRefreshUI();
});
_hrtfClearEl.addEventListener("click", function(){
  HRTF.set = null; HRTF.srcName = ""; HRTF.sel = -1; HRTF.on = false; HRTF.builtFor = "";
  hrtfApplyGraph(); hrtfRefreshUI();
});
_hrtfAzEl.addEventListener("input", function(){
  HRTF.az = hrtfWrapAz(this.value);
  if (HRTF.set){ var s = hrtfSelectDirection(HRTF.set.directions, HRTF.az, HRTF.el); if (s) HRTF.sel = s.index; if (HRTF.on) hrtfApplyGraph(); }
  hrtfRefreshUI();
});
_hrtfElEl.addEventListener("input", function(){
  var v = parseFloat(this.value); if (!isFinite(v)) v = 0; HRTF.el = Math.max(-90, Math.min(90, v));
  if (HRTF.set){ var s = hrtfSelectDirection(HRTF.set.directions, HRTF.az, HRTF.el); if (s) HRTF.sel = s.index; if (HRTF.on) hrtfApplyGraph(); }
  hrtfRefreshUI();
});
hrtfRefreshUI();

syncPsyUI();
refreshDynPanel();
syncLoudReadouts();
