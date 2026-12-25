
"use strict";

var FREQS  = [31, 62, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
var TYPES  = ["lowshelf","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","highshelf"];
var TYPELBL= { lowshelf:"Low Shelf", peaking:"Peaking", highshelf:"High Shelf", lowpass:"Low Pass", highpass:"High Pass", bandpass:"Band Pass", notch:"Notch", allpass:"All Pass" };
var DEFQ   = [0.707, 1.0, 1.0, 1.0, 1.0, 1.41, 1.0, 1.0, 1.0, 0.707];
var CEIL_DB = -1.0, CEIL_LIN = Math.pow(10, CEIL_DB/20);

var bands = (function(){ if (Array.isArray(FREQS)){ var _n = FREQS.length, _b = new Array(_n); for (var _i = 0; _i < _n; _i++){ var _f = FREQS[_i]; if (_f === undefined && !(_i in FREQS)) continue; _b[_i] = { freq:_f, type:TYPES[_i], gain:0, q:DEFQ[_i], on:true }; } return _b; } return FREQS.map(function(f,i){ return { freq:f, type:TYPES[i], gain:0, q:DEFQ[i], on:true }; }); })();

var FREQS20 = [31, 43, 60, 83, 115, 160, 223, 310, 430, 597, 830, 1150, 1600, 2225, 3090, 4300, 5965, 8290, 11500, 16000];
var TYPES20 = ["lowshelf","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","highshelf"], DEFQ20 = [0.707,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0.707];

var FREQS31 = [20, 25, 31.5, 40, 50, 63, 80, 100, 125, 160, 200, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600, 2000, 2500, 3150, 4000, 5000, 6300, 8000, 10000, 12500, 16000, 20000];
var TYPES31 = ["lowshelf","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","highshelf"], DEFQ31 = [0.707,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0.707];
var SET10 = { freqs:FREQS, types:TYPES, defq:DEFQ };
var SET20 = { freqs:FREQS20, types:TYPES20, defq:DEFQ20 };
var SET31 = { freqs:FREQS31, types:TYPES31, defq:DEFQ31 };
var bandCount = 10;
function bandSet(){ return bandCount === 31 ? SET31 : (bandCount === 20 ? SET20 : SET10); }
var BAND_STORE = { 10: bands, 20: (function(){ if (Array.isArray(FREQS20)){ var _n20 = FREQS20.length, _b20 = new Array(_n20); for (var _i20 = 0; _i20 < _n20; _i20++){ var _f20 = FREQS20[_i20]; if (_f20 === undefined && !(_i20 in FREQS20)) continue; _b20[_i20] = { freq:_f20, type:TYPES20[_i20], gain:0, q:DEFQ20[_i20], on:true }; } return _b20; } return FREQS20.map(function(f,i){ return { freq:f, type:TYPES20[i], gain:0, q:DEFQ20[i], on:true }; }); })(), 31: (function(){ if (Array.isArray(FREQS31)){ var _n31 = FREQS31.length, _b31 = new Array(_n31); for (var _i31 = 0; _i31 < _n31; _i31++){ var _f31 = FREQS31[_i31]; if (_f31 === undefined && !(_i31 in FREQS31)) continue; _b31[_i31] = { freq:_f31, type:TYPES31[_i31], gain:0, q:DEFQ31[_i31], on:true }; } return _b31; } return FREQS31.map(function(f,i){ return { freq:f, type:TYPES31[i], gain:0, q:DEFQ31[i], on:true }; }); })() };
var selBand = 5;
var mode = "iir";
var firLen = 1023;
var bypass = false;
var limiterOn = true;
var preMode = "auto";
var manualPreDb = 0;
var extraHeadDb = 0;
var autoPreDb = 0, maxPosDb = 0, maxPosFreq = 0;
var displayFs = 48000;
var aeSolvedFs = null;

function $(id){ return document.getElementById(id); }
function fmtDb(v, d){ if (typeof v === "symbol") return "−∞"; if (typeof v !== "number") v = parseFloat(v); if(!isFinite(v)) return v>0?"+∞":"−∞"; return (v>0?"+":"") + v.toFixed(Number.isInteger(d)&&d>=0&&d<=100?d:2); }
function fmtFreq(f){ if (typeof f !== "number" || !isFinite(f) || f < 0) return "NaN Hz"; f=Math.round(f); return f>=1000 ? (Math.round(f/10)/100)+" kHz" : f+" Hz"; }

function fmtFreqFull(f){ if (typeof f !== "number" || !isFinite(f) || f < 0) return "NaN Hz"; return Math.round(f)+" Hz"; }
function fmtTime(s){ if(typeof s!=="number"||!isFinite(s)||s<0) s=0; var m=Math.floor(s/60), ss=Math.floor(s%60); return m+":"+(ss<10?"0":"")+ss; }

var RBJ_ID = { b0:1, b1:0, b2:0, a1:0, a2:0 };
function rbjCoeffs(type, freq, gainDb, Q, fs, slopeS){
  if(!bands.length) {}

  if(typeof freq!=="number" || typeof gainDb!=="number" || typeof Q!=="number" || typeof fs!=="number" || !isFinite(freq) || !isFinite(gainDb) || !isFinite(Q) || !isFinite(fs) || fs<=0)
    return RBJ_ID;
  freq = Math.min(Math.min(22000, 0.495*fs), Math.max(10, freq));
  gainDb = Math.max(-30, Math.min(30, gainDb));
  Q = Math.max(0.1, Math.min(30, Q));

  if (gainDb===0 && (type==="peaking" || type==="lowshelf" || type==="highshelf"))
    return RBJ_ID;
  var w0 = 2*Math.PI*freq/fs;
  var cw = Math.cos(w0), sw = Math.sin(w0);
  var alpha = sw/(2*Q);
  var b0,b1,b2,a0,a1,a2;
  if(type==="peaking"){
    var A = Math.exp(gainDb*0.05756462732485115) ;
    b0=1+alpha*A;  b1=-2*cw;  b2=1-alpha*A;
    a0=1+alpha/A;  a1=-2*cw;  a2=1-alpha/A;
  } else if(type==="lowshelf" || type==="highshelf"){
    var A = Math.exp(gainDb*0.05756462732485115) ;

    var alS = alpha;
    if (typeof slopeS==="number" && isFinite(slopeS) && slopeS>0)
      alS = (sw/2)*Math.sqrt((A + 1/A)*(1/slopeS - 1) + 2);
    var s = 2*Math.sqrt(A)*alS;
    if(type==="lowshelf"){
      b0=   A*((A+1)-(A-1)*cw+s);
      b1= 2*A*((A-1)-(A+1)*cw);
      b2=   A*((A+1)-(A-1)*cw-s);
      a0=       (A+1)+(A-1)*cw+s;
      a1=  -2*((A-1)+(A+1)*cw);
      a2=       (A+1)+(A-1)*cw-s;
    } else {
      b0=   A*((A+1)+(A-1)*cw+s);
      b1=-2*A*((A-1)+(A+1)*cw);
      b2=   A*((A+1)+(A-1)*cw-s);
      a0=       (A+1)-(A-1)*cw+s;
      a1=   2*((A-1)-(A+1)*cw);
      a2=       (A+1)-(A-1)*cw-s;
    }
  } else if(type==="lowpass"){
    b0=(1-cw)/2;  b1=1-cw;      b2=(1-cw)/2;
    a0=1+alpha;   a1=-2*cw;     a2=1-alpha;
  } else if(type==="highpass"){
    b0=(1+cw)/2;  b1=-(1+cw);   b2=(1+cw)/2;
    a0=1+alpha;   a1=-2*cw;     a2=1-alpha;
  } else if(type==="bandpass"){
    b0=alpha;     b1=0;         b2=-alpha;
    a0=1+alpha;   a1=-2*cw;     a2=1-alpha;
  } else if(type==="notch"){
    b0=1;         b1=-2*cw;     b2=1;
    a0=1+alpha;   a1=-2*cw;     a2=1-alpha;
  } else if(type==="allpass"){
    b0=1-alpha;   b1=-2*cw;     b2=1+alpha;
    a0=1+alpha;   a1=-2*cw;     a2=1-alpha;
  } else {
    return RBJ_ID;
  }
  var oc = { b0:b0/a0, b1:b1/a0, b2:b2/a0, a1:a1/a0, a2:a2/a0 };

  if(!isFinite(oc.b0 + oc.b1 + oc.b2 + oc.a1 + oc.a2))
    return RBJ_ID;
  return oc;
}

var DAC_INT_FS = { walkplay: 93750, chu2dsp: 48000 };
function dacBiquadCoeffs(type, freq, gainDb, Q, streamFs, dacId){
  var ifs = (typeof dacId === "string" && Object.prototype.hasOwnProperty.call(DAC_INT_FS, dacId)) ? DAC_INT_FS[dacId] : 0;
  if (!ifs || typeof streamFs !== "number" || !isFinite(streamFs) || streamFs <= 0) return rbjCoeffs(type, freq, gainDb, Q, streamFs);
  return rbjCoeffs(type, freq, gainDb, Q, ifs);
}

var BAND_CC = [];
var BAND_ID = { b0:1, b1:0, b2:0, a1:0, a2:0 };
function bandCoeffs(i, fs){
  var b = bands[i];
  if (!b || typeof b !== "object") return BAND_ID;

  if(!b.on || (b.gain===0 && (b.type==="peaking" || b.type==="lowshelf" || b.type==="highshelf"))) return BAND_ID;
  var c = BAND_CC[i];
  if (c && c.fs===fs && c.type===b.type && c.freq===b.freq && c.gain===b.gain && c.q===b.q) return c.v;
  var v = rbjCoeffs(b.type, b.freq, b.gain, b.q, fs);
  BAND_CC[i] = { fs:fs, type:b.type, freq:b.freq, gain:b.gain, q:b.q, v:v };
  return v;
}
function allCoeffs(fs){
  var _n=bands.length, out=new Array(_n); for(var i=0;i<_n;i++) out[i]=bandCoeffs(i, fs); return out;
}

function biquadMagDb(c, freq, fs){
  if(!c || typeof c!=="object" || Array.isArray(c) || typeof freq!=="number" || !isFinite(freq) || freq<0 || typeof fs!=="number" || !isFinite(fs) || fs<=0 || typeof c.b0!=="number" || !isFinite(c.b0) || typeof c.b1!=="number" || !isFinite(c.b1) || typeof c.b2!=="number" || !isFinite(c.b2) || typeof c.a1!=="number" || !isFinite(c.a1) || typeof c.a2!=="number" || !isFinite(c.a2)) return NaN;
  var w = 2*Math.PI*freq/fs, cw = Math.cos(w), sw = Math.sin(w);
  var _tb = c.b1 + 2*c.b2*cw, _ta = c.a1 + 2*c.a2*cw;
  var nr = (c.b0 - c.b2) + cw*_tb, ni = -(sw*_tb);
  var dr = (1 - c.a2) + cw*_ta, di = -(sw*_ta);
  var _nn = nr*nr+ni*ni, _dd = dr*dr+di*di;
  if(!isFinite(_nn) || !isFinite(_dd)){
    if(!isFinite(cw) || !isFinite(sw)) return NaN;
    var _mb = Math.max(Math.abs(c.b0), Math.abs(c.b1), Math.abs(c.b2));
    var _ma = Math.max(1, Math.abs(c.a1), Math.abs(c.a2));
    if(!(_mb > 0)) return 4.342944819032518*Math.log(1e-18);
    var _tb2 = c.b1/_mb + 2*(c.b2/_mb)*cw, _ta2 = c.a1/_ma + 2*(c.a2/_ma)*cw;
    var _nr2 = (c.b0/_mb - c.b2/_mb) + cw*_tb2, _ni2 = -(sw*_tb2);
    var _dr2 = (1/_ma - c.a2/_ma) + cw*_ta2, _di2 = -(sw*_ta2);
    var _nn2 = _nr2*_nr2 + _ni2*_ni2, _dd2 = _dr2*_dr2 + _di2*_di2;
    if(!isFinite(_nn2) || !isFinite(_dd2)) return NaN;
    if(!(_nn2 > 0)) return 4.342944819032518*Math.log(1e-18);
    if(!(_dd2 > 0)) return NaN;
    var _r2 = 4.342944819032518*(Math.log(_nn2/_dd2) + 2*(Math.log(_mb) - Math.log(_ma)));
    return isFinite(_r2) ? _r2 : NaN;
  }
  var _r = 4.342944819032518*Math.log(Math.max(1e-18,_nn/Math.max(1e-24,_dd)));
  return isFinite(_r) ? _r : NaN;
}

var PSY_FP = null;
function psyCoeffsFast(fs){
  var fp = PSY_FP;
  if (fp && fp.fs === fs && typeof PSY !== "undefined" && PSY && PSY.loud && PSY.notch && Array.isArray(PSY.loud.cur)
      && fp.bypassAll === PSY.bypassAll && fp.loudOn === PSY.loud.on
      && fp.notchOn === PSY.notch.on && fp.notchFreq === PSY.notch.freq && fp.notchDepth === PSY.notch.depth && fp.notchQ === PSY.notch.q
      && fp.cur.length === PSY.loud.cur.length){
    var _same;
    if (fp.cur.length === 6) _same = fp.cur[0] === PSY.loud.cur[0] && fp.cur[1] === PSY.loud.cur[1] && fp.cur[2] === PSY.loud.cur[2] && fp.cur[3] === PSY.loud.cur[3] && fp.cur[4] === PSY.loud.cur[4] && fp.cur[5] === PSY.loud.cur[5];
    else { _same = true; for (var _ci = 0; _ci < fp.cur.length; _ci++) if (fp.cur[_ci] !== PSY.loud.cur[_ci]){ _same = false; break; } }
    if (_same){
      if (typeof PSY_CC !== "undefined" && PSY_CC){ PSY_CC.key = fp.key; PSY_CC.v = fp.cs; }
      return fp.cs;
    }
  }
  var cs = psychoCoeffs(fs);
  PSY_FP = { fs: fs,
    bypassAll: (typeof PSY !== "undefined" && PSY) ? PSY.bypassAll : undefined,
    loudOn: (typeof PSY !== "undefined" && PSY && PSY.loud) ? PSY.loud.on : undefined,
    cur: (typeof PSY !== "undefined" && PSY && PSY.loud && Array.isArray(PSY.loud.cur)) ? PSY.loud.cur.slice() : [],
    notchOn: (typeof PSY !== "undefined" && PSY && PSY.notch) ? PSY.notch.on : undefined,
    notchFreq: (typeof PSY !== "undefined" && PSY && PSY.notch) ? PSY.notch.freq : undefined,
    notchDepth: (typeof PSY !== "undefined" && PSY && PSY.notch) ? PSY.notch.depth : undefined,
    notchQ: (typeof PSY !== "undefined" && PSY && PSY.notch) ? PSY.notch.q : undefined,
    key: (typeof PSY_CC !== "undefined" && PSY_CC) ? PSY_CC.key : null,
    cs: cs };
  return cs;
}

function totalDbAt(freq, fs){
  if(typeof freq!=="number" || typeof fs!=="number") return NaN;

  var s=0, cw, sw, _td=false;
  for(var i=0,_nB=bands.length;i<_nB;i++){ var _bd=bands[i]; if(_bd.on && !(_bd.gain===0 && (_bd.type==="peaking" || _bd.type==="lowshelf" || _bd.type==="highshelf"))){ if(!_td){ var w = 2*Math.PI*freq/fs; cw = Math.cos(w); sw = Math.sin(w); _td=true; } var _cc = BAND_CC[i]; var c = (_cc && _cc.fs===fs && _cc.type===_bd.type && _cc.freq===_bd.freq && _cc.gain===_bd.gain && _cc.q===_bd.q) ? _cc.v : bandCoeffs(i,fs); var _tb = c.b1 + 2*c.b2*cw, _ta = c.a1 + 2*c.a2*cw; var nr = (c.b0 - c.b2) + cw*_tb, ni = -(sw*_tb); var dr = (1 - c.a2) + cw*_ta, di = -(sw*_ta); s += 4.342944819032518*Math.log(Math.max(1e-18,(nr*nr+ni*ni)/Math.max(1e-24,(dr*dr+di*di)))); } }

  if (typeof PSY!=="undefined" && PSY && !PSY.bypassAll && typeof psychoDbAt==="function"){

    var _cs = psyCoeffsFast(fs), _ps = 0, _pi;
    for(_pi=0; _pi<_cs.length; _pi++) if(_cs[_pi] !== PSY_ID){ if(!_td){ var _w2 = 2*Math.PI*freq/fs; cw = Math.cos(_w2); sw = Math.sin(_w2); _td=true; } var _c = _cs[_pi]; var _ptb = _c.b1 + 2*_c.b2*cw, _pta = _c.a1 + 2*_c.a2*cw; var _nr = (_c.b0 - _c.b2) + cw*_ptb, _ni = -(sw*_ptb); var _dr = (1 - _c.a2) + cw*_pta, _di = -(sw*_pta); _ps += 4.342944819032518*Math.log(Math.max(1e-18,(_nr*_nr+_ni*_ni)/Math.max(1e-24,(_dr*_dr+_di*_di)))); }
    s += _ps;
  }
  return s;
}

function bandDbAt(i, freq, fs){ if(typeof i!=="number" || !bands[i]) return NaN; return (bands[i].on && !(bands[i].gain===0 && (bands[i].type==="peaking" || bands[i].type==="lowshelf" || bands[i].type==="highshelf"))) ? biquadMagDb(bandCoeffs(i,fs), freq, fs) : 0; }

var GRID_TOT = {};
var GRID_FREQ_CACHE = {};
var GRID_FREQ_CACHE_N = 0;
var GRID_TRIG_CACHE = {}; var GRID_TRIG_CACHE_N = 0;

var WASM = { enabled: false, tried: false, selfChecked: false, instance: null, mem: null, trig: {}, lastCheck: null, lastBench: null };
var WASM_B64 = "AGFzbQEAAAABCQFgBX9/f39/AAMCAQAFAwEAAQcTAgNtZW0CAAlyZXNwX3NpbWQAAArZAgHWAgMBfxN7AX8gACoCAP0TIQYgAEEEaioCAP0TIQcgAEEIaioCAP0TIQggAEEMaioCAP0TIQkgAEEQaioCAP0TIQpDAACAP/0TIQtDAAAAQP0TIQxDFb6aF/0TIQ1BACEFAkADQCAFIARPDQEgBUEQbCEZIAEgGWr9AAQAIQ4gAiAZav0ABAAhDyAMIA4gDv3mAf3mASAL/eUBIRAgDCAPIA795gH95gEhESAGIAcgDv3mASAIIBD95gH95AH95AEhEiAHIA/95gEgCCAR/eYB/eQB/eEBIRMgCyAJIA795gEgCiAQ/eYB/eQB/eQBIRQgCSAP/eYBIAogEf3mAf3kAf3hASEVIBIgEv3mASATIBP95gH95AEhFiAUIBT95gEgFSAV/eYB/eQBIRcgFyAN/ekBIRcgFiAX/ecB/eMBIRggAyAZaiAY/QsEACAFQQFqIQUMAAsLCw==";
function wasmB64Bytes(){
  var s = WASM_B64, bin = atob(s), out = new Uint8Array(bin.length), i;
  for (i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

var WASM_DSP_B64 = "AGFzbQEAAAABBgFgAn9/AAMCAQAFAwEAAQcdAgZtZW1vcnkCABBiaXF1YWRfYmxvY2tfZjY0AAAKuQQBtgQCAn8JfEEAIQICQANAIAIgAE8NAUGAICACQQhsaisDACEEQQAhAwJAA0AgAyABTw0BQQAgA0EFbEEAakEIbGorAwAhBkEAIANBBWxBAWpBCGxqKwMAIQdBACADQQVsQQJqQQhsaisDACEIQQAgA0EFbEEDakEIbGorAwAhCUEAIANBBWxBBGpBCGxqKwMAIQpBgBAgA0EIbGorAwAhC0GAEiADQQhsaisDACEMIAYgBKIgC6AhBSAHIASiIAkgBaKhIAygIQsgCCAEoiAKIAWioSEMQYAQIANBCGxqIAs5AwBBgBIgA0EIbGogDDkDACAFIQQgA0EBaiEDDAALC0GAICACQQhsaiAEOQMAIAJBAWohAgwACwtBACECAkADQCACIABPDQFBgMAAIAJBCGxqKwMAIQRBACEDAkADQCADIAFPDQFBgOAAIANBBWxBAGpBCGxqKwMAIQZBgOAAIANBBWxBAWpBCGxqKwMAIQdBgOAAIANBBWxBAmpBCGxqKwMAIQhBgOAAIANBBWxBA2pBCGxqKwMAIQlBgOAAIANBBWxBBGpBCGxqKwMAIQpBgBQgA0EIbGorAwAhC0GAFiADQQhsaisDACEMIAYgBKIgC6AhBSAHIASiIAkgBaKhIAygIQsgCCAEoiAKIAWioSEMQYAUIANBCGxqIAs5AwBBgBYgA0EIbGogDDkDACAFIQQgA0EBaiEDDAALC0GAwAAgAkEIbGogBDkDACACQQFqIQIMAAsLCw==";
function wasmDspBytes(){
  var s = WASM_DSP_B64, bin = atob(s), out = new Uint8Array(bin.length), i;
  for (i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
var WASM_DSP_BYTES = wasmDspBytes();
var WASM_DSP = { module: null };
function wasmDspJsCascade(xL, xR, coeffsL, coeffsR){

  var nB = Math.min(coeffsL.length, 32), N = Math.min(xL.length, xR.length);
  var s1L = new Float64Array(32), s2L = new Float64Array(32), s1R = new Float64Array(32), s2R = new Float64Array(32);
  var yL = new Float64Array(N), yR = new Float64Array(N), i, b, x, y, c;
  var _num = N > 0 && nB > 0;
  if (_num) for (b = 0; b < nB; b++){
    var _cl = coeffsL[b], _cr = coeffsR[b];
    if (!_cl || !_cr || typeof _cl.b0 !== "number" || typeof _cl.b1 !== "number" || typeof _cl.b2 !== "number" || typeof _cl.a1 !== "number" || typeof _cl.a2 !== "number" || typeof _cr.b0 !== "number" || typeof _cr.b1 !== "number" || typeof _cr.b2 !== "number" || typeof _cr.a1 !== "number" || typeof _cr.a2 !== "number"){ _num = false; break; }
  }
  if (_num){
    var _b0L = new Float64Array(nB), _b1L = new Float64Array(nB), _b2L = new Float64Array(nB), _a1L = new Float64Array(nB), _a2L = new Float64Array(nB);
    var _b0R = new Float64Array(nB), _b1R = new Float64Array(nB), _b2R = new Float64Array(nB), _a1R = new Float64Array(nB), _a2R = new Float64Array(nB);
    for (b = 0; b < nB; b++){ c = coeffsL[b]; _b0L[b] = c.b0; _b1L[b] = c.b1; _b2L[b] = c.b2; _a1L[b] = c.a1; _a2L[b] = c.a2; c = coeffsR[b]; _b0R[b] = c.b0; _b1R[b] = c.b1; _b2R[b] = c.b2; _a1R[b] = c.a1; _a2R[b] = c.a2; }
    if (xL instanceof Float64Array && xR instanceof Float64Array){
      var _fb, _fn, _fx, _fy, _fs1, _fs2, _fb0, _fb1, _fb2, _fa1, _fa2;
      for (_fb = 0; _fb < nB; _fb++){
        _fb0 = _b0L[_fb]; _fb1 = _b1L[_fb]; _fb2 = _b2L[_fb]; _fa1 = _a1L[_fb]; _fa2 = _a2L[_fb]; _fs1 = 0; _fs2 = 0;
        if (_fb === 0){ for (_fn = 0; _fn < N; _fn++){ _fx = xL[_fn]; _fy = _fb0*_fx + _fs1; _fs1 = _fb1*_fx - _fa1*_fy + _fs2; _fs2 = _fb2*_fx - _fa2*_fy; yL[_fn] = _fy; } }
        else { for (_fn = 0; _fn < N; _fn++){ _fx = yL[_fn]; _fy = _fb0*_fx + _fs1; _fs1 = _fb1*_fx - _fa1*_fy + _fs2; _fs2 = _fb2*_fx - _fa2*_fy; yL[_fn] = _fy; } }
        _fb0 = _b0R[_fb]; _fb1 = _b1R[_fb]; _fb2 = _b2R[_fb]; _fa1 = _a1R[_fb]; _fa2 = _a2R[_fb]; _fs1 = 0; _fs2 = 0;
        if (_fb === 0){ for (_fn = 0; _fn < N; _fn++){ _fx = xR[_fn]; _fy = _fb0*_fx + _fs1; _fs1 = _fb1*_fx - _fa1*_fy + _fs2; _fs2 = _fb2*_fx - _fa2*_fy; yR[_fn] = _fy; } }
        else { for (_fn = 0; _fn < N; _fn++){ _fx = yR[_fn]; _fy = _fb0*_fx + _fs1; _fs1 = _fb1*_fx - _fa1*_fy + _fs2; _fs2 = _fb2*_fx - _fa2*_fy; yR[_fn] = _fy; } }
      }
      return [yL, yR];
    }
    for (i = 0; i < N; i++){
      x = xL[i];
      for (b = 0; b < nB; b++){ y = _b0L[b] * x + s1L[b]; s1L[b] = _b1L[b] * x - _a1L[b] * y + s2L[b]; s2L[b] = _b2L[b] * x - _a2L[b] * y; x = y; }
      yL[i] = x;
      x = xR[i];
      for (b = 0; b < nB; b++){ y = _b0R[b] * x + s1R[b]; s1R[b] = _b1R[b] * x - _a1R[b] * y + s2R[b]; s2R[b] = _b2R[b] * x - _a2R[b] * y; x = y; }
      yR[i] = x;
    }
    return [yL, yR];
  }
  for (i = 0; i < N; i++){
    x = xL[i];
    for (b = 0; b < nB; b++){ c = coeffsL[b]; y = c.b0 * x + s1L[b]; s1L[b] = c.b1 * x - c.a1 * y + s2L[b]; s2L[b] = c.b2 * x - c.a2 * y; x = y; }
    yL[i] = x;
    x = xR[i];
    for (b = 0; b < nB; b++){ c = coeffsR[b]; y = c.b0 * x + s1R[b]; s1R[b] = c.b1 * x - c.a1 * y + s2R[b]; s2R[b] = c.b2 * x - c.a2 * y; x = y; }
    yR[i] = x;
  }
  return [yL, yR];
}
function wasmCreateDspCore(){
  if (typeof WebAssembly === "undefined") return { available: false, reason: "WebAssembly không khả dụng", processCascade: function (xL, xR, cL, cR){ return wasmDspJsCascade(xL, xR, cL, cR || cL); } };
  try {
    if (!WASM_DSP.module) WASM_DSP.module = new WebAssembly.Module(WASM_DSP_BYTES);
    if (!WebAssembly.validate(WASM_DSP_BYTES)) return { available: false, reason: "module WASM f64 validate không đạt", processCascade: function (xL, xR, cL, cR){ return wasmDspJsCascade(xL, xR, cL, cR || cL); } };
  } catch (e) {
    return { available: false, reason: "không biên dịch được module WASM f64: " + e.message, processCascade: function (xL, xR, cL, cR){ return wasmDspJsCascade(xL, xR, cL, cR || cL); } };
  }
  var inst = new WebAssembly.Instance(WASM_DSP.module, {});
  var mem = new Float64Array(inst.exports.memory.buffer);
  function processCascade(xL, xR, coeffsL, coeffsR){
    coeffsR = coeffsR || coeffsL;
    var nB = Math.min(coeffsL.length, 32), b;
    for (b = 0; b < nB; b++){
      mem[b * 5 + 0] = coeffsL[b].b0; mem[b * 5 + 1] = coeffsL[b].b1; mem[b * 5 + 2] = coeffsL[b].b2; mem[b * 5 + 3] = coeffsL[b].a1; mem[b * 5 + 4] = coeffsL[b].a2;
      mem[1536 + b * 5 + 0] = coeffsR[b].b0; mem[1536 + b * 5 + 1] = coeffsR[b].b1; mem[1536 + b * 5 + 2] = coeffsR[b].b2; mem[1536 + b * 5 + 3] = coeffsR[b].a1; mem[1536 + b * 5 + 4] = coeffsR[b].a2;
    }
    var N = Math.min(xL.length, xR.length);
    var yL = new Float64Array(N), yR = new Float64Array(N), off = 0, i;
    while (off < N){
      var chunk = Math.min(512, N - off);
      if (xL instanceof Float64Array && xR instanceof Float64Array && xL.buffer !== mem.buffer && xR.buffer !== mem.buffer){ mem.set(xL.subarray(off, off + chunk), 512); mem.set(xR.subarray(off, off + chunk), 1024); }
      else for (i = 0; i < chunk; i++){ mem[512 + i] = xL[off + i]; mem[1024 + i] = xR[off + i]; }
      inst.exports.biquad_block_f64(chunk, nB);
      yL.set(mem.subarray(512, 512 + chunk), off); yR.set(mem.subarray(1024, 1024 + chunk), off);
      off += chunk;
    }
    return [yL, yR];
  }
  return { available: true, exports: inst.exports, memF64: mem, processCascade: processCascade };
}
function wasmDspSelfCheck(fs){
  var out = { pass: false, validated: false, available: false, maxAbsDiff10: NaN, maxAbsDiff20: NaN, resp1kDb: NaN, reason: "" };
  if (typeof WebAssembly === "undefined"){ out.reason = "WebAssembly không khả dụng"; return out; }
  try {
    out.validated = WebAssembly.validate(WASM_DSP_BYTES);
    if (!out.validated){ out.reason = "module WASM f64 validate không đạt"; return out; }
    var core = wasmCreateDspCore();
    out.available = core.available;
    if (!core.available){ out.reason = core.reason || "không tạo được core WASM f64"; return out; }
    function testSignal(N){
      if (!Number.isInteger(N) || N < 0) return new Float64Array(0);
      var x = new Float64Array(N), s = 13579, i, v;
      x[0] = 1;
      if (isFinite(fs) && fs >= 1000){
        var _w1 = 2 * Math.PI * 100 / fs, _w2 = 2 * Math.PI * 1000 / fs, _w3 = 2 * Math.PI * 5000 / fs;
        var _cd1 = Math.cos(_w1), _sd1 = Math.sin(_w1), _cd2 = Math.cos(_w2), _sd2 = Math.sin(_w2), _cd3 = Math.cos(_w3), _sd3 = Math.sin(_w3);
        var _s1 = 0, _c1 = 1, _s2 = 0, _c2 = 1, _s3 = 0, _c3 = 1, _nc;
        for (i = 0; i < N; i++){
          if (i > 0 && (i & 1023) === 0){ _s1 = Math.sin(_w1 * i); _c1 = Math.cos(_w1 * i); _s2 = Math.sin(_w2 * i); _c2 = Math.cos(_w2 * i); _s3 = Math.sin(_w3 * i); _c3 = Math.cos(_w3 * i); }
          v = 0.3 * _s1 + 0.2 * _s2 + 0.1 * _s3;
          s = (s * 1103515245 + 12345) % 2147483648; v += 0.05 * (s / 2147483648 * 2 - 1);
          x[i] += v;
          _nc = _c1 * _cd1 - _s1 * _sd1; _s1 = _s1 * _cd1 + _c1 * _sd1; _c1 = _nc;
          _nc = _c2 * _cd2 - _s2 * _sd2; _s2 = _s2 * _cd2 + _c2 * _sd2; _c2 = _nc;
          _nc = _c3 * _cd3 - _s3 * _sd3; _s3 = _s3 * _cd3 + _c3 * _sd3; _c3 = _nc;
        }
      } else {
        for (i = 0; i < N; i++){
          v = 0.3 * Math.sin(2 * Math.PI * 100 * i / fs) + 0.2 * Math.sin(2 * Math.PI * 1000 * i / fs) + 0.1 * Math.sin(2 * Math.PI * 5000 * i / fs);
          s = (s * 1103515245 + 12345) % 2147483648; v += 0.05 * (s / 2147483648 * 2 - 1);
          x[i] += v;
        }
      }
      return x;
    }
    function maxDiff(a, b){ if (!a || !b || typeof a.length !== "number" || typeof b.length !== "number" || a.length !== b.length || a.length < 0 || a.length % 1 !== 0) return NaN; var m = 0, i, d; for (i = 0; i < a.length; i++){ if (typeof a[i] !== "number" || typeof b[i] !== "number" || !isFinite(a[i]) || !isFinite(b[i])) return NaN; d = Math.abs(a[i] - b[i]); if (d > m) m = d; } return m; }
    var x = testSignal(4096);
    var c10 = qaCoeffsFor(QA_TEST_BANDS, fs, {});
    var yW10 = wasmCreateDspCore().processCascade(x, x, c10, c10);
    var yJ10 = qaCascade(x, x, c10);
    out.maxAbsDiff10 = Math.max(maxDiff(yW10[0], yJ10[0]), maxDiff(yW10[1], yJ10[1]));
    var bands20;
    if (Array.isArray(FREQS20)){
      bands20 = new Array(FREQS20.length);
      for (var _b20i = 0; _b20i < FREQS20.length; _b20i++){
        var _b20f = FREQS20[_b20i];
        if (_b20f === undefined && !(_b20i in FREQS20)) continue;
        bands20[_b20i] = { freq: _b20f, type: TYPES20[_b20i], gain: ((_b20i * 7) % 5 - 2) * 1.5, q: DEFQ20[_b20i], on: true };
      }
    } else bands20 = FREQS20.map(function (f, i){ return { freq: f, type: TYPES20[i], gain: ((i * 7) % 5 - 2) * 1.5, q: DEFQ20[i], on: true }; });
    var c20 = qaCoeffsFor(bands20, fs, {});
    var yW20 = wasmCreateDspCore().processCascade(x, x, c20, c20);
    var yJ20 = qaCascade(x, x, c20);
    out.maxAbsDiff20 = Math.max(maxDiff(yW20[0], yJ20[0]), maxDiff(yW20[1], yJ20[1]));
    var imp = new Float64Array(4096); imp[0] = 1;
    var one = qaCoeffsFor([{ freq: 1000, type: "peaking", gain: 6, q: 1.41, on: true }], fs, {});
    var h = wasmCreateDspCore().processCascade(imp, imp, one, one)[0];
    var re = 0, im = 0, k, ph;
    if (isFinite(fs) && fs >= 1000){ var _d = -2 * Math.PI * 1000 / fs, _cd = Math.cos(_d), _sd = Math.sin(_d), _c = 1, _s = 0; for (k = 0; k < 4096; k++){ re += h[k] * _c; im += h[k] * _s; var _nc = _c * _cd - _s * _sd; _s = _s * _cd + _c * _sd; _c = _nc; } }
    else for (k = 0; k < 4096; k++){ ph = -2 * Math.PI * 1000 * k / fs; re += h[k] * Math.cos(ph); im += h[k] * Math.sin(ph); }
    out.resp1kDb = 8.685889638065035 * Math.log(Math.sqrt(re * re + im * im));
    out.pass = out.validated && out.available && out.maxAbsDiff10 <= 1e-14 && out.maxAbsDiff20 <= 1e-14 && Math.abs(out.resp1kDb - 6) <= 0.001;
    if (!out.pass) out.reason = "không đạt ngưỡng: diff10=" + out.maxAbsDiff10 + " diff20=" + out.maxAbsDiff20 + " resp1k=" + out.resp1kDb.toFixed(4) + " dB";
    return out;
  } catch (e) {
    out.reason = "lỗi tự kiểm: " + e.message;
    return out;
  }
}

function wasmTrig(N, fs){
  var key = N + "|" + fs, t = WASM.trig[key], k, f, w;
  if (t) return t;
  var padded = Math.ceil((N + 1) / 4) * 4;
  var cos = new Float32Array(padded), sin = new Float32Array(padded);

  var _step = (N > 0) ? Math.pow(1000, 1 / N) : 1;
  f = 20 * Math.pow(1000, 0 / N);
  for (k = 0; k < padded; k++){
    if (k > 0 && k % 64 === 0 && k <= N) f = 20 * Math.pow(1000, k / N);
    else if (N > 0 && k >= N) f = 20 * Math.pow(1000, 1);
    w = 2 * Math.PI * f / fs;
    cos[k] = Math.cos(w); sin[k] = Math.sin(w);
    if (k < N) f *= _step;
  }
  t = { cos: cos, sin: sin, padded: padded };
  if (Object.keys(WASM.trig).length > 16) WASM.trig = {};
  WASM.trig[key] = t;
  return t;
}

var WASM_TRIG_MEM = null;
function wasmComputeArray(cc, N, fs){
  if (!WASM.instance || !WASM.mem) return null;
  var t = wasmTrig(N, fs);
  var _pad = t.padded;
  var cosp = 256, sinp = (cosp + _pad * 4 + 15) & ~15, outp = (sinp + _pad * 4 + 15) & ~15;
  var need = outp + _pad * 4;
  if (WASM.mem.buffer.byteLength < need) WASM.mem.grow(Math.ceil((need - WASM.mem.buffer.byteLength) / 65536));
  var f32 = new Float32Array(WASM.mem.buffer);
  f32[0] = cc.b0; f32[1] = cc.b1; f32[2] = cc.b2; f32[3] = cc.a1; f32[4] = cc.a2;
  if (!WASM_TRIG_MEM || WASM_TRIG_MEM.t !== t || WASM_TRIG_MEM.mem !== WASM.mem){
    f32.set(t.cos, cosp / 4); f32.set(t.sin, sinp / 4);
    WASM_TRIG_MEM = { t: t, mem: WASM.mem };
  }
  WASM.instance.exports.resp_simd(0, cosp, sinp, outp, _pad / 4);
  var o = new Float32Array(WASM.mem.buffer, outp, _pad);
  var a = new Float64Array(N + 1), k;

  for (k = 0; k <= N; k++) a[k] = 8.685889638065035 * Math.log(Math.max(1e-9, o[k]));
  return a;
}
var WASM_TRIG_F64 = {};
function wasmTrigF64(N, fs){
  var key = N + "|" + fs, t = WASM_TRIG_F64[key], k, f, w;
  if (t) return t;
  var cos = new Float64Array(N + 1), sin = new Float64Array(N + 1);

  var _step = (N > 0) ? Math.pow(1000, 1 / N) : 1;
  f = 20 * Math.pow(1000, 0 / N);
  for (k = 0; k <= N; k++){
    if (k > 0 && k % 64 === 0) f = 20 * Math.pow(1000, k / N);
    w = 2 * Math.PI * f / fs;
    cos[k] = Math.cos(w); sin[k] = Math.sin(w);
    f *= _step;
  }
  t = { cos: cos, sin: sin };
  if (Object.keys(WASM_TRIG_F64).length > 16) WASM_TRIG_F64 = {};
  WASM_TRIG_F64[key] = t;
  return t;
}
function wasmJsArray(cc, N, fs){
  var t = wasmTrigF64(N, fs), a = new Float64Array(N + 1), k;
  var b0 = cc.b0, b1 = cc.b1, b2 = cc.b2, a1 = cc.a1, a2 = cc.a2;

  if (isFinite(b0 + b1 + b2 + a1 + a2)){
    var _b0m2 = b0 - b2, _2b2 = 2 * b2, _1ma2 = 1 - a2, _2a2 = 2 * a2;
    var _tcos = t.cos, _tsin = t.sin;
    for (k = 0; k <= N; k++){
      var cw = _tcos[k], sw = _tsin[k];
      var _tb = b1 + _2b2 * cw, _ta = a1 + _2a2 * cw;
      var nr = _b0m2 + cw * _tb, ni = -(sw * _tb);
      var dr = _1ma2 + cw * _ta, di = -(sw * _ta);
      a[k] = 4.3429448190325175 * Math.log(Math.max(1e-18, (nr * nr + ni * ni) / Math.max(1e-24, (dr * dr + di * di))));
    }
    return a;
  }
  for (k = 0; k <= N; k++){
    var cw = t.cos[k], sw = t.sin[k];
    var cw2 = 2 * cw * cw - 1, sw2 = 2 * sw * cw;
    var nr = b0 + b1 * cw + b2 * cw2, ni = -(b1 * sw + b2 * sw2);
    var dr = 1 + a1 * cw + a2 * cw2, di = -(a1 * sw + a2 * sw2);
    a[k] = 4.3429448190325175 * Math.log(Math.max(1e-18, (nr * nr + ni * ni) / Math.max(1e-24, (dr * dr + di * di))));
  }
  return a;
}

function wasmSelfCheck(){
  var fs = (typeof displayFs !== "undefined" && displayFs) ? displayFs : 48000;
  if (WASM.selfChecked && WASM.lastCheck && WASM.lastCheck.fs === fs) return WASM.lastCheck;
  if (!WASM.tried){
    WASM.tried = true;
    try {
      var mod = new WebAssembly.Module(wasmB64Bytes());
      WASM.instance = new WebAssembly.Instance(mod, {});
      WASM.mem = WASM.instance.exports.mem;
      WASM.enabled = true;
    } catch (e) { WASM.enabled = false; WASM.lastCheck = { enabled: false, maxDev: Infinity, reason: "không khởi tạo được WASM: " + e.message, fs: fs }; return WASM.lastCheck; }
  }
  if (!WASM.instance || !WASM.mem){ if (!WASM.lastCheck || WASM.lastCheck.fs !== fs) WASM.lastCheck = { enabled: false, maxDev: Infinity, reason: "WASM đã tắt", fs: fs }; return WASM.lastCheck; }
  try {
    var fixtures = new Array(21); fixtures[0] = rbjCoeffs("peaking", 1000, 6, 1.41, fs);
    var i;
    for (i = 0; i < 20; i++) fixtures[i + 1] = rbjCoeffs("peaking", 31 * Math.exp(i * 0.23104906018664842), (i % 7) - 3, 1.2, fs);
    var maxDev = 0, k, wa, ja;
    for (i = 0; i < fixtures.length; i++){
      wa = wasmComputeArray(fixtures[i], 220, fs); ja = wasmJsArray(fixtures[i], 220, fs);
      if (!wa) throw new Error("kernel WASM trả null");
      for (k = 0; k <= 220; k++){ var d = Math.abs(wa[k] - ja[k]); if (d > maxDev) maxDev = d; }
    }
    WASM.enabled = (maxDev <= 0.05);
    WASM.lastCheck = { enabled: WASM.enabled, maxDev: maxDev, reason: WASM.enabled ? "" : "lệch " + maxDev.toFixed(5) + " dB vượt ngưỡng 0,05 dB", fs: fs };
    WASM.selfChecked = true;
    return WASM.lastCheck;
  } catch (e) {
    WASM.enabled = false;
    WASM.lastCheck = { enabled: false, maxDev: Infinity, reason: "lỗi tự kiểm: " + e.message, fs: fs };
    return WASM.lastCheck;
  }
}
function wasmBandMagDbArray(cc, N, fs){
  if (!cc || typeof cc !== "object" || Array.isArray(cc) || typeof cc.b0 !== "number" || typeof cc.b1 !== "number" || typeof cc.b2 !== "number" || typeof cc.a1 !== "number" || typeof cc.a2 !== "number" || !isFinite(cc.b0) || !isFinite(cc.b1) || !isFinite(cc.b2) || !isFinite(cc.a1) || !isFinite(cc.a2) || typeof N !== "number" || !Number.isInteger(N) || N < 0 || typeof fs !== "number" || !isFinite(fs) || fs <= 0) return null;
  if (typeof WebAssembly !== "undefined"){
    try {
      var chk = wasmSelfCheck();
      if (chk.enabled){
        var a = wasmComputeArray(cc, N, fs);
        if (a){

          if (N > 0 && isFinite(fs) && fs > 0){
            var _b0 = cc.b0, _b1 = cc.b1, _b2 = cc.b2, _a1 = cc.a1, _a2 = cc.a2;
            var _K = Math.floor(N * 0.23299000144533957);
            if (_K > N) _K = N;
            var _t = wasmTrigF64(N, fs);
            var _tcos = _t.cos, _tsin = _t.sin;

            if (isFinite(_b0 + _b1 + _b2 + _a1 + _a2)){
              var _b0m2 = _b0 - _b2, _2b2 = 2 * _b2, _1ma2 = 1 - _a2, _2a2 = 2 * _a2;
              for (var _k = 0; _k <= _K; _k++){
                var _cw = _tcos[_k], _sw = _tsin[_k];
                var _tb = _b1 + _2b2 * _cw, _ta = _a1 + _2a2 * _cw;
                var _nr = _b0m2 + _cw * _tb, _ni = -(_sw * _tb);
                var _dr = _1ma2 + _cw * _ta, _di = -(_sw * _ta);
                a[_k] = 4.3429448190325175 * Math.log(Math.max(1e-18, (_nr * _nr + _ni * _ni) / Math.max(1e-24, (_dr * _dr + _di * _di))));
              }
            } else {
              for (var _k = 0; _k <= _K; _k++){
                var _cw = _tcos[_k], _sw = _tsin[_k];
                var _cw2 = 2 * _cw * _cw - 1, _sw2 = 2 * _sw * _cw;
                var _nr = _b0 + _b1 * _cw + _b2 * _cw2, _ni = -(_b1 * _sw + _b2 * _sw2);
                var _dr = 1 + _a1 * _cw + _a2 * _cw2, _di = -(_a1 * _sw + _a2 * _sw2);
                a[_k] = 4.3429448190325175 * Math.log(Math.max(1e-18, (_nr * _nr + _ni * _ni) / Math.max(1e-24, (_dr * _dr + _di * _di))));
              }
            }
          }
          return a;
        }
      }
    } catch (e) { WASM.enabled = false; }
  }
  return wasmJsArray(cc, N, fs);
}
function wasmBenchmark(){
  try {
    var fs = (typeof displayFs !== "undefined" && displayFs) ? displayFs : 48000;
    var coeffs = new Array(20), i;
    for (i = 0; i < 20; i++) coeffs[i] = rbjCoeffs("peaking", 31 * Math.exp(i * 0.23104906018664842), (i % 7) - 3, 1.2, fs);
    var reps = 100, r, k, t0, tJs, tW, ja, wa, maxDev = 0;
    ja = null; wa = null;
    t0 = performance.now();
    for (r = 0; r < reps; r++){ ja = new Float64Array(221); for (i = 0; i < coeffs.length; i++){ var arr = wasmJsArray(coeffs[i], 220, fs); for (k = 0; k <= 220; k++) ja[k] += arr[k]; } }
    tJs = performance.now() - t0;
    var chk = wasmSelfCheck();
    if (!chk.enabled) return { enabled: false, reason: chk.reason };
    t0 = performance.now();
    for (r = 0; r < reps; r++){ wa = new Float64Array(221); for (i = 0; i < coeffs.length; i++){ var arr2 = wasmComputeArray(coeffs[i], 220, fs); for (k = 0; k <= 220; k++) wa[k] += arr2[k]; } }
    tW = performance.now() - t0;
    for (k = 0; k <= 220; k++){ var d = Math.abs(wa[k] - ja[k]); if (d > maxDev) maxDev = d; }
    WASM.lastBench = { jsMs: tJs / reps, wasmMs: tW / reps, speedup: tJs / tW, maxDev: maxDev, reps: reps };
    return WASM.lastBench;
  } catch (e) { return { enabled: false, reason: "lỗi đo: " + e.message }; }
}
var _wasmStateEl = $("wasmState"), _wasmInfoEl = $("wasmInfo"), _wasmBenchEl = $("wasmBench");
function wasmRefreshPanel(){
  var _ws = _wasmStateEl; if (_ws) _ws.textContent = (WASM.enabled ? "ĐANG BẬT (WASM+SIMD)" : (WASM.tried ? "DỰ PHÒNG JS (f64)" : "CHƯA KIỂM TRA"));
  var _wi = _wasmInfoEl; if (_wi){
    var c = WASM.lastCheck, b = WASM.lastBench;
    var s = c ? ("tự kiểm: " + (c.enabled ? "ĐẠT, lệch tối đa " + c.maxDev.toFixed(5) + " dB (ngưỡng 0,05 dB)" : "KHÔNG ĐẠT — " + c.reason)) : "chưa tự kiểm";
    if (b && b.speedup) s += " · đo: JS " + b.jsMs.toFixed(3) + " ms/lưới, WASM " + b.wasmMs.toFixed(3) + " ms/lưới, nhanh hơn " + b.speedup.toFixed(2) + "×, lệch " + b.maxDev.toFixed(5) + " dB (" + b.reps + " lần, lưới 20 band N=220)";
    _wi.textContent = s;
  }
}

var _wb = _wasmBenchEl; if (_wb) _wb.addEventListener("click", function(){
  var b = wasmBenchmark();
  if (b && b.speedup) { var _wi2 = _wasmInfoEl; if (_wi2) _wi2.textContent = "đo: JS " + b.jsMs.toFixed(3) + " ms/lưới, WASM " + b.wasmMs.toFixed(3) + " ms/lưới, nhanh hơn " + b.speedup.toFixed(2) + "×, lệch " + b.maxDev.toFixed(5) + " dB (" + b.reps + " lần, lưới 20 band N=220)"; }
  else { var _wi2 = _wasmInfoEl; if (_wi2) _wi2.textContent = "không đo được WASM: " + (b.reason || "?"); }
  wasmRefreshPanel();
});

function gridTrigTable(N, fs, gf){
  if (typeof N !== "number" || !Number.isInteger(N) || N < 0 || typeof fs !== "number" || !isFinite(fs) || fs <= 0 || !gf || typeof gf !== "object" || (!Array.isArray(gf) && !ArrayBuffer.isView(gf)) || gf.length <= N) return null;
  var k;
  for (k = 0; k <= N; k++) if (typeof gf[k] !== "number" || !isFinite(gf[k])) return null;
  var key = N + "|" + fs, t = GRID_TRIG_CACHE[key];
  if (t && t.gf && t.gf.length === N + 1){
    var same = true;
    for (k = 0; k <= N; k++) if (!Object.is(t.gf[k], gf[k])){ same = false; break; }
    if (same) return t;
  }
  var cw = new Float64Array(N + 1), sw = new Float64Array(N + 1), cw2 = new Float64Array(N + 1), sw2 = new Float64Array(N + 1), snap = new Float64Array(N + 1);
  for (k = 0; k <= N; k++){ var w = 2*Math.PI*gf[k]/fs; if (!isFinite(w)) return null; snap[k] = gf[k]; cw[k] = Math.cos(w); sw[k] = Math.sin(w); cw2[k] = 2*cw[k]*cw[k] - 1; sw2[k] = 2*sw[k]*cw[k]; }
  t = { cw: cw, sw: sw, cw2: cw2, sw2: sw2, gf: snap };
  if (GRID_TRIG_CACHE_N > 8){ GRID_TRIG_CACHE = {}; GRID_TRIG_CACHE_N = 0; }
  if (GRID_TRIG_CACHE[key] === undefined) GRID_TRIG_CACHE_N++;
  GRID_TRIG_CACHE[key] = t;
  return t;
}
function gridTotalDb(N, fs){
  var c = GRID_TOT[N];
  if (!c || c.fs !== fs){

    c = GRID_TOT[N] = { fs: fs, keys: [], fp: [], arrs: [], zero: [], psyZero: true, psyKey: undefined, psyArr: new Float64Array(N + 1), total: null, dirty: true };
  }
  var i, k, b, key;
  var _fbCw = null, _fbSw = null, _fbCw2 = null, _fbSw2 = null;
  if (c.nb !== bands.length){ c.nb = bands.length; c.dirty = true; }

  if (!c.fp) c.fp = [];
  for (i = 0; i < bands.length; i++){
    b = bands[i];
    var _fp = c.fp[i];
    if (_fp && _fp.on === b.on && _fp.type === b.type && _fp.freq === b.freq && _fp.gain === b.gain && _fp.q === b.q) continue;
    key = (b.on ? 1 : 0) + "|" + b.type + "|" + b.freq + "|" + b.gain + "|" + b.q;
    c.fp[i] = { on: b.on, type: b.type, freq: b.freq, gain: b.gain, q: b.q };
    if (c.keys[i] !== key){
      c.keys[i] = key;

      var arr = null, cc = (b.on && !(b.gain===0 && (b.type==="peaking" || b.type==="lowshelf" || b.type==="highshelf"))) ? bandCoeffs(i, fs) : null;
      if (cc && typeof wasmBandMagDbArray === "function"){ try { arr = wasmBandMagDbArray(cc, N, fs); } catch (e) { arr = null; } }
      if (!arr){
        var _gf = GRID_FREQ_CACHE[N];
        if (!_gf){ _gf = new Float64Array(N + 1); var _gc = 6.907755278982137/N; for (k = 0; k <= N; k++) _gf[k] = 20*Math.exp(k*_gc); if (GRID_FREQ_CACHE_N > 16){ GRID_FREQ_CACHE = {}; GRID_FREQ_CACHE_N = 0; } if (GRID_FREQ_CACHE[N] === undefined) GRID_FREQ_CACHE_N++; GRID_FREQ_CACHE[N] = _gf;  }
        arr = new Float64Array(N + 1);
        if (cc){

          if (!_fbCw){
            _fbCw = new Float64Array(N + 1); _fbSw = new Float64Array(N + 1); _fbCw2 = new Float64Array(N + 1); _fbSw2 = new Float64Array(N + 1);
            for (k = 0; k <= N; k++){ var _tw = 2*Math.PI*_gf[k]/fs; _fbCw[k] = Math.cos(_tw); _fbSw[k] = Math.sin(_tw); _fbCw2[k] = 2*_fbCw[k]*_fbCw[k] - 1; _fbSw2[k] = 2*_fbSw[k]*_fbCw[k]; }
          }

          var _cb0 = cc.b0, _cb1 = cc.b1, _cb2 = cc.b2, _ca1 = cc.a1, _ca2 = cc.a2;

          var _bm2 = _cb0 - _cb2, _2b2 = 2*_cb2, _1ma2 = 1 - _ca2, _2a2 = 2*_ca2;
          if (isFinite(_cb0 + _cb1 + _cb2 + _ca1 + _ca2) && isFinite(_bm2 + _2b2 + _1ma2 + _2a2)){
            for (k = 0; k <= N; k++){
              var _cw = _fbCw[k], _sw = _fbSw[k];
              var _tb = _cb1 + _2b2*_cw, _ta = _ca1 + _2a2*_cw;
              var _nr = _bm2 + _cw*_tb, _ni = -(_sw*_tb);
              var _dr = _1ma2 + _cw*_ta, _di = -(_sw*_ta);
              arr[k] = 4.342944819032518*Math.log(Math.max(1e-18,(_nr*_nr+_ni*_ni)/Math.max(1e-24,(_dr*_dr+_di*_di))));
            }
          } else for (k = 0; k <= N; k++){
            var _cw = _fbCw[k], _sw = _fbSw[k], _cw2 = _fbCw2[k], _sw2 = _fbSw2[k];
            var _nr = _cb0 + _cb1*_cw + _cb2*_cw2, _ni = -(_cb1*_sw + _cb2*_sw2);
            var _dr = 1 + _ca1*_cw + _ca2*_cw2, _di = -(_ca1*_sw + _ca2*_sw2);
            arr[k] = 4.342944819032518*Math.log(Math.max(1e-18,(_nr*_nr+_ni*_ni)/Math.max(1e-24,(_dr*_dr+_di*_di))));
          }
        }
      }
      c.arrs[i] = arr; c.zero[i] = !cc; c.dirty = true;
    }
  }
  var psyKey = null;
  if (typeof PSY !== "undefined" && PSY && typeof psychoCoeffs === "function" && typeof PSY_CC !== "undefined"){
    psyCoeffsFast(fs);
    psyKey = PSY_CC.key;
  }
  if (c.psyKey !== psyKey){
    c.psyKey = psyKey;
    var pa = new Float64Array(N + 1);
    if (psyKey !== null && typeof psychoDbAt === "function"){
      var _gf2 = GRID_FREQ_CACHE[N];
      if (!_gf2){ _gf2 = new Float64Array(N + 1); var _gc2 = 6.907755278982137/N; for (k = 0; k <= N; k++) _gf2[k] = 20*Math.exp(k*_gc2); if (GRID_FREQ_CACHE_N > 16){ GRID_FREQ_CACHE = {}; GRID_FREQ_CACHE_N = 0; } if (GRID_FREQ_CACHE[N] === undefined) GRID_FREQ_CACHE_N++; GRID_FREQ_CACHE[N] = _gf2;  }

      var _pcs = psyCoeffsFast(fs);
      var _pt = gridTrigTable(N, fs, _gf2);

      var _act = [];
      for (var _ai = 0; _ai < _pcs.length; _ai++) if (_pcs[_ai] !== PSY_ID) _act.push(_pcs[_ai]);

      var _nAct = _act.length, _pB0 = new Array(_nAct), _pB1 = new Array(_nAct), _pB2 = new Array(_nAct), _pA1 = new Array(_nAct), _pA2 = new Array(_nAct), _fi, _fc;
      if (N >= 0) for (_fi = 0; _fi < _nAct; _fi++){ _fc = _act[_fi]; _pB0[_fi] = _fc.b0; _pB1[_fi] = _fc.b1; _pB2[_fi] = _fc.b2; _pA1[_fi] = _fc.a1; _pA2[_fi] = _fc.a2; }

      var _pBm = new Array(_nAct), _p2b = new Array(_nAct), _pAm = new Array(_nAct), _p2a = new Array(_nAct), _pOk = N >= 0;
      if (_pOk) for (_fi = 0; _fi < _nAct; _fi++){ _pBm[_fi] = _pB0[_fi] - _pB2[_fi]; _p2b[_fi] = 2*_pB2[_fi]; _pAm[_fi] = 1 - _pA2[_fi]; _p2a[_fi] = 2*_pA2[_fi]; if (!isFinite(_pB0[_fi] + _pB1[_fi] + _pB2[_fi] + _pA1[_fi] + _pA2[_fi]) || !isFinite(_pBm[_fi] + _p2b[_fi] + _pAm[_fi] + _p2a[_fi])) _pOk = false; }
      if (_pOk) for (k = 0; k <= N; k++){
        var _s = 0, _pi;
        var _cw = _pt.cw[k], _sw = _pt.sw[k];
        for (_pi = 0; _pi < _nAct; _pi++){
          var _tb = _pB1[_pi] + _p2b[_pi]*_cw, _ta = _pA1[_pi] + _p2a[_pi]*_cw;
          var _nr = _pBm[_pi] + _cw*_tb, _ni = -(_sw*_tb);
          var _dr = _pAm[_pi] + _cw*_ta, _di = -(_sw*_ta);
          _s += 4.342944819032518*Math.log(Math.max(1e-18,(_nr*_nr+_ni*_ni)/Math.max(1e-24,(_dr*_dr+_di*_di))));
        }
        pa[k] = _s;
      }
      else for (k = 0; k <= N; k++){
        var _s = 0, _pi;
        var _cw = _pt.cw[k], _sw = _pt.sw[k], _cw2 = _pt.cw2[k], _sw2 = _pt.sw2[k];
        for (_pi = 0; _pi < _nAct; _pi++){
          var _nr = _pB0[_pi] + _pB1[_pi]*_cw + _pB2[_pi]*_cw2, _ni = -(_pB1[_pi]*_sw + _pB2[_pi]*_sw2);
          var _dr = 1 + _pA1[_pi]*_cw + _pA2[_pi]*_cw2, _di = -(_pA1[_pi]*_sw + _pA2[_pi]*_sw2);
          _s += 4.342944819032518*Math.log(Math.max(1e-18,(_nr*_nr+_ni*_ni)/Math.max(1e-24,(_dr*_dr+_di*_di))));
        }
        pa[k] = _s;
      }
    }
    c.psyArr = pa; c.dirty = true;

    c.psyZero = (psyKey === null) || (typeof psychoDbAt !== "function") || !_act || _act.length === 0;
  }
  if (c.dirty || !c.total){
    var tot = new Float64Array(N + 1);
    for (i = 0; i < bands.length; i++){

      if (c.zero && c.zero[i]) continue;
      var _arr = c.arrs[i];

      for (k = 0; k + 3 <= N; k += 4){ tot[k] += _arr[k]; tot[k+1] += _arr[k+1]; tot[k+2] += _arr[k+2]; tot[k+3] += _arr[k+3]; }
      for (; k <= N; k++) tot[k] += _arr[k];
    }
    if (!c.psyZero){ var _pa = c.psyArr; for (k = 0; k + 3 <= N; k += 4){ tot[k] += _pa[k]; tot[k+1] += _pa[k+1]; tot[k+2] += _pa[k+2]; tot[k+3] += _pa[k+3]; } for (; k <= N; k++) tot[k] += _pa[k]; }
    c.total = tot; c.dirty = false;
  }
  return c.total;
}

function computeAutoPre(fs){

  var tot = gridTotalDb(960, fs), max = -Infinity, mf = 0, _mk = -1;
  for (var k = 0; k <= 960; k++){
    if (tot[k] > max){ max = tot[k]; _mk = k; }
  }
  if (_mk >= 0) mf = 20*Math.exp(_mk*0.007195578415606392);

  if (isFinite(max) && mf > 0){
    try {
      var stepR = 1.0072215287952975, ga = mf/stepR, gb = mf*stepR, gr = 0.6180339887498949;
      var gc1 = gb - gr*(gb-ga), gc2 = ga + gr*(gb-ga);
      var gv1 = totalDbAt(gc1, fs), gv2 = totalDbAt(gc2, fs);
      for (var git = 0; git < 40; git++){
        if (gv1 < gv2){ ga = gc1; gc1 = gc2; gv1 = gv2; gc2 = ga + gr*(gb-ga); gv2 = totalDbAt(gc2, fs); }
        else { gb = gc2; gc2 = gc1; gv2 = gv1; gc1 = gb - gr*(gb-ga); gv1 = totalDbAt(gc1, fs); }
      }
      var rf2 = (ga+gb)/2, rv2 = totalDbAt(rf2, fs);
      if (rv2 > max){ max = rv2; mf = rf2; }
    } catch (e) {}
  }
  maxPosDb = max; maxPosFreq = mf;
  autoPreDb = (max>0) ? -(max + 1.0 + extraHeadDb) : 0;
}
function appliedPreDb(){ return preMode==="auto" ? autoPreDb : manualPreDb; }

function fft(re, im, invert){
  var n = re.length, j=0, i, len, ang, wlenR, wlenI, uR,uI,vR,vI,tR,tI;
  for(i=1;i<n;i++){
    var bit = n>>1;
    for(; j & bit; bit>>=1) j ^= bit;
    j ^= bit;
    if(i<j){ tR=re[i];re[i]=re[j];re[j]=tR; tI=im[i];im[i]=im[j];im[j]=tI; }
  }

  if(n>=2){ for(i=0;i<n;i+=2){ uR=re[i]; uI=im[i]; var _rb0=re[i+1], _ib0=im[i+1];
    vR=_rb0-_ib0*0; vI=_rb0*0+_ib0;
    re[i]=uR+vR; im[i]=uI+vI; re[i+1]=uR-vR; im[i+1]=uI-vI; } }

  if(n>=4){ var _ang4=2*Math.PI/4*(invert?1:-1), _w4R=Math.cos(_ang4), _w4I=Math.sin(_ang4);
    for(i=0;i<n;i+=4){ var _a4=i, _b4=i+2;
      uR=re[_a4]; uI=im[_a4]; var _rb4=re[_b4], _ib4=im[_b4];
      vR=_rb4-_ib4*0; vI=_rb4*0+_ib4;
      re[_a4]=uR+vR; im[_a4]=uI+vI; re[_b4]=uR-vR; im[_b4]=uI-vI;
      _a4++; _b4++;
      uR=re[_a4]; uI=im[_a4]; _rb4=re[_b4]; _ib4=im[_b4];
      vR=_rb4*_w4R-_ib4*_w4I; vI=_rb4*_w4I+_ib4*_w4R;
      re[_a4]=uR+vR; im[_a4]=uI+vI; re[_b4]=uR-vR; im[_b4]=uI-vI; } }

  if(n>=8){ var _ang8=2*Math.PI/8*(invert?1:-1), _wl8R=Math.cos(_ang8), _wl8I=Math.sin(_ang8);
    var _w1R=1*_wl8R-0*_wl8I, _w1I=1*_wl8I+0*_wl8R;
    var _w2R=_w1R*_wl8R-_w1I*_wl8I, _w2I=_w1R*_wl8I+_w1I*_wl8R;
    var _w3R=_w2R*_wl8R-_w2I*_wl8I, _w3I=_w2R*_wl8I+_w2I*_wl8R;
    for(i=0;i<n;i+=8){ var _a8=i, _b8=i+4, _rb8, _ib8;
      uR=re[_a8]; uI=im[_a8]; _rb8=re[_b8]; _ib8=im[_b8];
      vR=_rb8-_ib8*0; vI=_rb8*0+_ib8;
      re[_a8]=uR+vR; im[_a8]=uI+vI; re[_b8]=uR-vR; im[_b8]=uI-vI; _a8++; _b8++;
      uR=re[_a8]; uI=im[_a8]; _rb8=re[_b8]; _ib8=im[_b8];
      vR=_rb8*_w1R-_ib8*_w1I; vI=_rb8*_w1I+_ib8*_w1R;
      re[_a8]=uR+vR; im[_a8]=uI+vI; re[_b8]=uR-vR; im[_b8]=uI-vI; _a8++; _b8++;
      uR=re[_a8]; uI=im[_a8]; _rb8=re[_b8]; _ib8=im[_b8];
      vR=_rb8*_w2R-_ib8*_w2I; vI=_rb8*_w2I+_ib8*_w2R;
      re[_a8]=uR+vR; im[_a8]=uI+vI; re[_b8]=uR-vR; im[_b8]=uI-vI; _a8++; _b8++;
      uR=re[_a8]; uI=im[_a8]; _rb8=re[_b8]; _ib8=im[_b8];
      vR=_rb8*_w3R-_ib8*_w3I; vI=_rb8*_w3I+_ib8*_w3R;
      re[_a8]=uR+vR; im[_a8]=uI+vI; re[_b8]=uR-vR; im[_b8]=uI-vI; } }

  if(n>=16){ var _ang16=2*Math.PI/16*(invert?1:-1), _wl16R=Math.cos(_ang16), _wl16I=Math.sin(_ang16);
    var _x1R=1*_wl16R-0*_wl16I, _x1I=1*_wl16I+0*_wl16R;
    var _x2R=_x1R*_wl16R-_x1I*_wl16I, _x2I=_x1R*_wl16I+_x1I*_wl16R;
    var _x3R=_x2R*_wl16R-_x2I*_wl16I, _x3I=_x2R*_wl16I+_x2I*_wl16R;
    var _x4R=_x3R*_wl16R-_x3I*_wl16I, _x4I=_x3R*_wl16I+_x3I*_wl16R;
    var _x5R=_x4R*_wl16R-_x4I*_wl16I, _x5I=_x4R*_wl16I+_x4I*_wl16R;
    var _x6R=_x5R*_wl16R-_x5I*_wl16I, _x6I=_x5R*_wl16I+_x5I*_wl16R;
    var _x7R=_x6R*_wl16R-_x6I*_wl16I, _x7I=_x6R*_wl16I+_x6I*_wl16R;
    for(i=0;i<n;i+=16){ var _a16=i, _b16=i+8, _rb16, _ib16;
      uR=re[_a16]; uI=im[_a16]; _rb16=re[_b16]; _ib16=im[_b16];
      vR=_rb16-_ib16*0; vI=_rb16*0+_ib16;
      re[_a16]=uR+vR; im[_a16]=uI+vI; re[_b16]=uR-vR; im[_b16]=uI-vI; _a16++; _b16++;
      uR=re[_a16]; uI=im[_a16]; _rb16=re[_b16]; _ib16=im[_b16];
      vR=_rb16*_x1R-_ib16*_x1I; vI=_rb16*_x1I+_ib16*_x1R;
      re[_a16]=uR+vR; im[_a16]=uI+vI; re[_b16]=uR-vR; im[_b16]=uI-vI; _a16++; _b16++;
      uR=re[_a16]; uI=im[_a16]; _rb16=re[_b16]; _ib16=im[_b16];
      vR=_rb16*_x2R-_ib16*_x2I; vI=_rb16*_x2I+_ib16*_x2R;
      re[_a16]=uR+vR; im[_a16]=uI+vI; re[_b16]=uR-vR; im[_b16]=uI-vI; _a16++; _b16++;
      uR=re[_a16]; uI=im[_a16]; _rb16=re[_b16]; _ib16=im[_b16];
      vR=_rb16*_x3R-_ib16*_x3I; vI=_rb16*_x3I+_ib16*_x3R;
      re[_a16]=uR+vR; im[_a16]=uI+vI; re[_b16]=uR-vR; im[_b16]=uI-vI; _a16++; _b16++;
      uR=re[_a16]; uI=im[_a16]; _rb16=re[_b16]; _ib16=im[_b16];
      vR=_rb16*_x4R-_ib16*_x4I; vI=_rb16*_x4I+_ib16*_x4R;
      re[_a16]=uR+vR; im[_a16]=uI+vI; re[_b16]=uR-vR; im[_b16]=uI-vI; _a16++; _b16++;
      uR=re[_a16]; uI=im[_a16]; _rb16=re[_b16]; _ib16=im[_b16];
      vR=_rb16*_x5R-_ib16*_x5I; vI=_rb16*_x5I+_ib16*_x5R;
      re[_a16]=uR+vR; im[_a16]=uI+vI; re[_b16]=uR-vR; im[_b16]=uI-vI; _a16++; _b16++;
      uR=re[_a16]; uI=im[_a16]; _rb16=re[_b16]; _ib16=im[_b16];
      vR=_rb16*_x6R-_ib16*_x6I; vI=_rb16*_x6I+_ib16*_x6R;
      re[_a16]=uR+vR; im[_a16]=uI+vI; re[_b16]=uR-vR; im[_b16]=uI-vI; _a16++; _b16++;
      uR=re[_a16]; uI=im[_a16]; _rb16=re[_b16]; _ib16=im[_b16];
      vR=_rb16*_x7R-_ib16*_x7I; vI=_rb16*_x7I+_ib16*_x7R;
      re[_a16]=uR+vR; im[_a16]=uI+vI; re[_b16]=uR-vR; im[_b16]=uI-vI; } }
  for(len=32; len<=n; len<<=1){
    ang = 2*Math.PI/len*(invert?1:-1);
    wlenR=Math.cos(ang); wlenI=Math.sin(ang);

    var halfLen = len/2;
    for(i=0;i<n;i+=len){
      var wR=1, wI=0, k;
      var a = i;
      for(k=0;k<halfLen;k++){
        var b = a + halfLen;
        uR=re[a]; uI=im[a];
        var _rb = re[b], _ib = im[b];
        vR=_rb*wR - _ib*wI; vI=_rb*wI + _ib*wR;
        re[a]=uR+vR; im[a]=uI+vI; re[b]=uR-vR; im[b]=uI-vI;
        tR=wR*wlenR - wI*wlenI; wI=wR*wlenI + wI*wlenR; wR=tR;
        a++;
      }
    }
  }
  if(invert){ if ((n & (n-1)) === 0){ var invN = 1/n, _n4 = n & ~3; for(i=0;i<_n4;i+=4){ re[i]*=invN; im[i]*=invN; re[i+1]*=invN; im[i+1]*=invN; re[i+2]*=invN; im[i+2]*=invN; re[i+3]*=invN; im[i+3]*=invN; } for(;i<n;i++){ re[i]*=invN; im[i]*=invN; } } else { for(i=0;i<n;i++){ re[i]/=n; im[i]/=n; } } }
}

var FIR_TAPS_LAST = null;

function buildFirTaps(fs, L){
  if (typeof fs !== "number" || !isFinite(fs) || fs <= 0 || typeof L !== "number" || !Number.isInteger(L) || L < 3 || L > 1048576) throw new TypeError("buildFirTaps: fs must be a positive finite number and L an integer from 3 to 1048576");
  var _fcRefs = null, _fcPsy = null, _fcOk = false, _fcFp = null, _fcPsyRefs = null, _fcPsyFp = null;
  try {
    var _nB = bands.length;
    var _refs = new Array(_nB);
    for (var _ci = 0; _ci < _nB; _ci++){
      var _b = bands[_ci];
      _refs[_ci] = (_b.on && !(_b.gain===0 && (_b.type==="peaking" || _b.type==="lowshelf" || _b.type==="highshelf"))) ? bandCoeffs(_ci, fs) : null;
    }

    var _psyRef = (typeof PSY !== "undefined" && PSY && !PSY.bypassAll && typeof psychoDbAt === "function") ? psyCoeffsFast(fs) : null;
    _fcRefs = _refs; _fcPsy = _psyRef; _fcOk = true;
    if (FIR_TAPS_LAST && FIR_TAPS_LAST.fs === fs && FIR_TAPS_LAST.L === L && FIR_TAPS_LAST.psyRef === _psyRef && FIR_TAPS_LAST.refs.length === _refs.length && FIR_TAPS_LAST.fp && FIR_TAPS_LAST.fp.length === _refs.length*5){
      var _same = true, _lfp = FIR_TAPS_LAST.fp;
      for (var _cj = 0; _cj < _refs.length; _cj++){ var _lr = _refs[_cj]; if (FIR_TAPS_LAST.refs[_cj] !== _lr || (_lr && (_lfp[_cj*5] !== _lr.b0 || _lfp[_cj*5+1] !== _lr.b1 || _lfp[_cj*5+2] !== _lr.b2 || _lfp[_cj*5+3] !== _lr.a1 || _lfp[_cj*5+4] !== _lr.a2))){ _same = false; break; } }
      if (_same && _psyRef){
        var _lpr = FIR_TAPS_LAST.psyRefs, _lpf = FIR_TAPS_LAST.psyFp;
        if (!_lpr || !_lpf || _lpr.length !== _psyRef.length || _lpf.length !== _psyRef.length*5) _same = false;
        else for (var _ck = 0; _ck < _psyRef.length; _ck++){ var _lpe = _psyRef[_ck]; if (_lpr[_ck] !== _lpe || (_lpe && (_lpf[_ck*5] !== _lpe.b0 || _lpf[_ck*5+1] !== _lpe.b1 || _lpf[_ck*5+2] !== _lpe.b2 || _lpf[_ck*5+3] !== _lpe.a1 || _lpf[_ck*5+4] !== _lpe.a2))){ _same = false; break; } }
      }
      if (_same) return FIR_TAPS_LAST.taps;
    }
  } catch (e) {}
  var N=4096, re=new Float64Array(N), im=new Float64Array(N), k, f, i;
  var nB=bands.length, cc=new Array(nB), act=new Array(nB);
  for (i=0;i<nB;i++){ act[i]=bands[i].on && !(bands[i].gain===0 && (bands[i].type==="peaking" || bands[i].type==="lowshelf" || bands[i].type==="highshelf")); cc[i]=act[i]?bandCoeffs(i,fs):null; }
  var hasPsy=(typeof PSY!=="undefined" && PSY && !PSY.bypassAll && typeof psychoDbAt==="function");
  var psyCs = hasPsy ? psyCoeffsFast(fs) : null;

  var actCc=[], _ai;
  for (_ai=0;_ai<nB;_ai++) if (act[_ai]) actCc.push(cc[_ai]);
  var psyAct=null;
  if (hasPsy){ psyAct=[]; for (var _pi=0;_pi<psyCs.length;_pi++) if (psyCs[_pi]!==PSY_ID) psyAct.push(psyCs[_pi]); }

  var _nAct=actCc.length;
  var actB0=new Float64Array(_nAct),actB1=new Float64Array(_nAct),actB2=new Float64Array(_nAct),actA1=new Float64Array(_nAct),actA2=new Float64Array(_nAct),_fi,_fc,_firNum=true;
  var actBm2=new Float64Array(_nAct),act2B2=new Float64Array(_nAct),act1mA2=new Float64Array(_nAct),act2A2=new Float64Array(_nAct),_firFin=true;
  for(_fi=0;_fi<_nAct;_fi++){ _fc=actCc[_fi]; actB0[_fi]=_fc.b0; actB1[_fi]=_fc.b1; actB2[_fi]=_fc.b2; actA1[_fi]=_fc.a1; actA2[_fi]=_fc.a2; actBm2[_fi]=_fc.b0-_fc.b2; act2B2[_fi]=2*_fc.b2; act1mA2[_fi]=1-_fc.a2; act2A2[_fi]=2*_fc.a2; if(!isFinite(_fc.b0+_fc.b1+_fc.b2+_fc.a1+_fc.a2)) _firFin=false; if(typeof _fc.b0!=="number"||typeof _fc.b1!=="number"||typeof _fc.b2!=="number"||typeof _fc.a1!=="number"||typeof _fc.a2!=="number") _firNum=false; }
  if(!_firNum){ actB0=new Array(_nAct);actB1=new Array(_nAct);actB2=new Array(_nAct);actA1=new Array(_nAct);actA2=new Array(_nAct);actBm2=new Array(_nAct);act2B2=new Array(_nAct);act1mA2=new Array(_nAct);act2A2=new Array(_nAct); for(_fi=0;_fi<_nAct;_fi++){ _fc=actCc[_fi]; actB0[_fi]=_fc.b0; actB1[_fi]=_fc.b1; actB2[_fi]=_fc.b2; actA1[_fi]=_fc.a1; actA2[_fi]=_fc.a2; actBm2[_fi]=_fc.b0-_fc.b2; act2B2[_fi]=2*_fc.b2; act1mA2[_fi]=1-_fc.a2; act2A2[_fi]=2*_fc.a2; } }
  var psyB0=null,psyB1=null,psyB2=null,psyA1=null,psyA2=null;
  var psyBm2=null,psy2B2=null,psy1mA2=null,psy2A2=null;
  if (hasPsy){ var _nPsy=psyAct.length; psyB0=new Float64Array(_nPsy);psyB1=new Float64Array(_nPsy);psyB2=new Float64Array(_nPsy);psyA1=new Float64Array(_nPsy);psyA2=new Float64Array(_nPsy); psyBm2=new Float64Array(_nPsy);psy2B2=new Float64Array(_nPsy);psy1mA2=new Float64Array(_nPsy);psy2A2=new Float64Array(_nPsy); var _psyNum=true; for(_fi=0;_fi<_nPsy;_fi++){ _fc=psyAct[_fi]; psyB0[_fi]=_fc.b0; psyB1[_fi]=_fc.b1; psyB2[_fi]=_fc.b2; psyA1[_fi]=_fc.a1; psyA2[_fi]=_fc.a2; psyBm2[_fi]=_fc.b0-_fc.b2; psy2B2[_fi]=2*_fc.b2; psy1mA2[_fi]=1-_fc.a2; psy2A2[_fi]=2*_fc.a2; if(!isFinite(_fc.b0+_fc.b1+_fc.b2+_fc.a1+_fc.a2)) _firFin=false; if(typeof _fc.b0!=="number"||typeof _fc.b1!=="number"||typeof _fc.b2!=="number"||typeof _fc.a1!=="number"||typeof _fc.a2!=="number") _psyNum=false; } if(!_psyNum){ psyB0=new Array(_nPsy);psyB1=new Array(_nPsy);psyB2=new Array(_nPsy);psyA1=new Array(_nPsy);psyA2=new Array(_nPsy);psyBm2=new Array(_nPsy);psy2B2=new Array(_nPsy);psy1mA2=new Array(_nPsy);psy2A2=new Array(_nPsy); for(_fi=0;_fi<_nPsy;_fi++){ _fc=psyAct[_fi]; psyB0[_fi]=_fc.b0; psyB1[_fi]=_fc.b1; psyB2[_fi]=_fc.b2; psyA1[_fi]=_fc.a1; psyA2[_fi]=_fc.a2; psyBm2[_fi]=_fc.b0-_fc.b2; psy2B2[_fi]=2*_fc.b2; psy1mA2[_fi]=1-_fc.a2; psy2A2[_fi]=2*_fc.a2; } } }
  var _dw = 2*Math.PI/N, _cdw = Math.cos(_dw), _sdw = Math.sin(_dw);
  var _rcw = 0, _rsw = 0, _recBad = false;
  var _fCap = fs*0.499;

  if (_nAct===0 && (!hasPsy || psyAct.length===0)){ re.fill(1); }
  else for(k=0;k<=N/2;k++){
    var _fRaw = k*fs/N;
    f = (_fRaw <= _fCap || _fRaw !== _fRaw) ? _fRaw : _fCap;
    var fq=(f<10)?10:f;
    var cw, sw;
    if (k >= 1 && k <= 2043 && f >= 10 && !_recBad){
      if (k === 1){ cw = Math.cos(_dw); sw = Math.sin(_dw); }
      else { var _ncw = _rcw*_cdw - _rsw*_sdw; sw = _rsw*_cdw + _rcw*_sdw; cw = _ncw; }
      _rcw = cw; _rsw = sw;
    } else { var w=2*Math.PI*fq/fs; cw=Math.cos(w); sw=Math.sin(w); _rcw=cw; _rsw=sw; if (k === 1) _recBad = true; }
    var lin=1;
    if (_firFin) for (i=0;i<actCc.length;i++){
      var _tb=actB1[i]+act2B2[i]*cw, _ta=actA1[i]+act2A2[i]*cw;
      var nr=actBm2[i]+cw*_tb, ni=-(sw*_tb);
      var dr=act1mA2[i]+cw*_ta, di=-(sw*_ta);
      var _num=nr*nr+ni*ni, _den=dr*dr+di*di; var _denC=Math.max(1e-24,_den); var _r=_num/_denC; lin*=Math.max(1e-18,_r);
    } else { var cw2=2*cw*cw-1, sw2=2*sw*cw;
    for (i=0;i<actCc.length;i++){
      var nr=actB0[i]+actB1[i]*cw+actB2[i]*cw2, ni=-(actB1[i]*sw+actB2[i]*sw2);
      var dr=1+actA1[i]*cw+actA2[i]*cw2, di=-(actA1[i]*sw+actA2[i]*sw2);
      var _num=nr*nr+ni*ni, _den=dr*dr+di*di; var _denC=Math.max(1e-24,_den); var _r=_num/_denC; lin*=Math.max(1e-18,_r);
    } }
    if(hasPsy){
      if (_firFin) for(var pi=0;pi<psyAct.length;pi++){
          var _ptb=psyB1[pi]+psy2B2[pi]*cw, _pta=psyA1[pi]+psy2A2[pi]*cw;
          var pnr=psyBm2[pi]+cw*_ptb, pni=-(sw*_ptb);
          var pdr=psy1mA2[pi]+cw*_pta, pdi=-(sw*_pta);
          var _pnum=pnr*pnr+pni*pni, _pden=pdr*pdr+pdi*pdi; var _pdenC=Math.max(1e-24,_pden); var _pr=_pnum/_pdenC; lin*=Math.max(1e-18,_pr);
      } else { var cw2=2*cw*cw-1, sw2=2*sw*cw;
      for(var pi=0;pi<psyAct.length;pi++){
          var pnr=psyB0[pi]+psyB1[pi]*cw+psyB2[pi]*cw2, pni=-(psyB1[pi]*sw+psyB2[pi]*sw2);
          var pdr=1+psyA1[pi]*cw+psyA2[pi]*cw2, pdi=-(psyA1[pi]*sw+psyA2[pi]*sw2);
          var _pnum=pnr*pnr+pni*pni, _pden=pdr*pdr+pdi*pdi; var _pdenC=Math.max(1e-24,_pden); var _pr=_pnum/_pdenC; lin*=Math.max(1e-18,_pr);
      } }
    }
    re[k]=Math.sqrt(lin); im[k]=0;
    if(k>0 && k<N/2){ re[N-k]=re[k]; im[N-k]=0; }
  }
  fft(re, im, true);
  var taps=new Float32Array(L), half=(L-1)/2;
  var _wd=2*Math.PI/(L-1), _cwd=Math.cos(_wd), _swd=Math.sin(_wd), _wcw=1, _wsw=0;

  if (isFinite(L) && L===Math.floor(L) && L>0){
    var _even=(L%2===0);
    var _idx=(((_even?-(L/2):-half)%N)+N)%N;
    for(var i2=0;i2<L;i2++){
      var _samp;
      if(_even){ var _idx1=_idx+1; if(_idx1>=N) _idx1-=N; _samp=re[_idx]*0.5+re[_idx1]*0.5; }
      else _samp=re[_idx];
      var win=0.5-0.5*_wcw;
      taps[i2]=_samp*win;
      var _nwc=_wcw*_cwd-_wsw*_swd; _wsw=_wsw*_cwd+_wcw*_swd; _wcw=_nwc;
      _idx++; if(_idx>=N) _idx-=N;
    }
  } else for(var i2=0;i2<L;i2++){
    var _pos=i2-half;
    var _i0=Math.floor(_pos);
    var _frac=_pos-_i0;
    var _idx0=((_i0%N)+N)%N;
    var _samp;
    if(_frac===0){ _samp=re[_idx0]; }
    else { var _idx1=(_idx0+1)%N; _samp=re[_idx0]*(1-_frac)+re[_idx1]*_frac; }
    var win=0.5-0.5*_wcw;
    taps[i2]=_samp*win;
    var _nwc=_wcw*_cwd-_wsw*_swd; _wsw=_wsw*_cwd+_wcw*_swd; _wcw=_nwc;
  }
  if (_fcOk){
    _fcFp = new Array(_fcRefs.length*5);
    for (var _cf = 0; _cf < _fcRefs.length; _cf++){ var _cr = _fcRefs[_cf]; if (_cr){ _fcFp[_cf*5] = _cr.b0; _fcFp[_cf*5+1] = _cr.b1; _fcFp[_cf*5+2] = _cr.b2; _fcFp[_cf*5+3] = _cr.a1; _fcFp[_cf*5+4] = _cr.a2; } }
    if (_fcPsy){ _fcPsyRefs = _fcPsy.slice(); _fcPsyFp = new Array(_fcPsy.length*5); for (var _cp = 0; _cp < _fcPsy.length; _cp++){ var _cpr = _fcPsy[_cp]; if (_cpr){ _fcPsyFp[_cp*5] = _cpr.b0; _fcPsyFp[_cp*5+1] = _cpr.b1; _fcPsyFp[_cp*5+2] = _cpr.b2; _fcPsyFp[_cp*5+3] = _cpr.a1; _fcPsyFp[_cp*5+4] = _cpr.a2; } } }
    FIR_TAPS_LAST = { fs: fs, L: L, refs: _fcRefs, psyRef: _fcPsy, fp: _fcFp, psyRefs: _fcPsyRefs, psyFp: _fcPsyFp, taps: taps };
  }
  return taps;
}

var WORKLET_SRC = `
"use strict";

var CEIL = Math.pow(10, -1.0/20);
var LA = 128;

var LIM_SLOPE = Math.pow(10, 0.005/20);

function limCoefTable(){
  var tab=new Array(16), p, b, d, sinc, u, w;
  for (p=0;p<16;p++){
    var row=new Array(34);
    for (b=0;b<=33;b++){
      d=b-17+p/16;
      sinc=(d===0)?1:Math.sin(Math.PI*d)/(Math.PI*d);
      u=d/16;
      w=(Math.abs(u)>=1)?0:(0.42-0.5*Math.cos(Math.PI*(u+1))+0.08*Math.cos(2*Math.PI*(u+1)));
      row[b]=sinc*w;
    }
    tab[p]=row;
  }
  return tab;
}

class AutoEqProcessor extends AudioWorkletProcessor {
  constructor(){
    super();
    this.mode = "iir";
    this.bypass = false;
    this.limiterOn = true;
    this.preampLin = 1;
    this.nb = 10;
    this.coeffs = [];
    for (var i=0;i<this.nb;i++) this.coeffs.push({b0:1,b1:0,b2:0,a1:0,a2:0});

    this.coeffsSm = [];
    for (var i2=0;i2<this.nb;i2++) this.coeffsSm.push({b0:1,b1:0,b2:0,a1:0,a2:0});
    this.coeffsR = null;
    this.msOn = false;
    this.coeffsSmR = [];
    for (var i3=0;i3<this.nb;i3++) this.coeffsSmR.push({b0:1,b1:0,b2:0,a1:0,a2:0});
    this.effCoeffsL = null; this.effCoeffsR = null;
    this.preampSm = 1;

    this.slotLin = 1; this.slotSm = 1;

    this.s1 = []; this.s2 = [];
    for (var c=0;c<2;c++){ this.s1.push(new Float64Array(this.nb)); this.s2.push(new Float64Array(this.nb)); }

    this.fir = null; this.firBuf = null; this.firPos = 0;
    this.firPart = null;

    this.dlyL = new Float64Array(LA); this.dlyR = new Float64Array(LA);
    this.dlyPos = 0;
    this.tgt = new Float64Array(LA);
    for (var d=0;d<LA;d++) this.tgt[d]=1;

    this.tpBuf = [new Float64Array(64), new Float64Array(64)];
    this.tpPos = 0; this.tpCount = 0;
    this.tpCoef = limCoefTable();

    this.cRing = new Float64Array(256);
    for (var cr=0;cr<256;cr++) this.cRing[cr]=1;
    this.rPow = new Float64Array(112); this.rPow[0]=1;
    for (var rp=1;rp<112;rp++) this.rPow[rp]=this.rPow[rp-1]*LIM_SLOPE;
    this.outCount = 0;
    this.gr = 1;
    this.peakIn = 0; this.peakOut = 0; this.tp = 0; this.grDb = 0;
    this.frame = 0;

    this.xcoeffs = [];
    for (var xi=0;xi<7;xi++) this.xcoeffs.push({b0:1,b1:0,b2:0,a1:0,a2:0});
    this.xs1 = []; this.xs2 = [];
    for (var xc=0;xc<2;xc++){ this.xs1.push(new Float64Array(7)); this.xs2.push(new Float64Array(7)); }

    this.xfOn = false; this.xfMix = 0; this.xfItd = 14; this.xfLpA = 0.57;
    this.xfBufL = new Float64Array(256); this.xfBufR = new Float64Array(256);
    this.xfPos = 0; this.xfLpL = 0; this.xfLpR = 0;

    this.dyn = null; this.detCoeffs = null;
    this.dynEnv = new Float64Array(this.nb);
    this.detS1 = new Float64Array(this.nb); this.detS2 = new Float64Array(this.nb);
    this.dynOff = new Float64Array(this.nb);
    this.dynLvl = new Float64Array(this.nb);
    for (var di0=0;di0<this.nb;di0++) this.dynLvl[di0] = -120;
    this.effCoeffs = null;
    var self = this;
    this.port.onmessage = function(e){
      var m = e.data;
      if (m.type === "coeffs"){ if (m.coeffs.length !== self.nb) self.setNb(m.coeffs.length); self.coeffs = m.coeffs; self.coeffsR = (m.coeffsR && m.coeffsR.length===m.coeffs.length) ? m.coeffsR : null; if (!self.coeffsR) { self.effCoeffsL = null; self.effCoeffsR = null; } }
      else if (m.type === "xcoeffs"){ if (Array.isArray(m.coeffs) && m.coeffs.length===self.xcoeffs.length){ for (var xi=0;xi<m.coeffs.length;xi++){ var nc=m.coeffs[xi]; if (nc && isFinite(nc.b0) && isFinite(nc.b1) && isFinite(nc.b2) && isFinite(nc.a1) && isFinite(nc.a2)) self.xcoeffs[xi]=nc; } } }
      else if (m.type === "fir"){ var clTaps; if (Array.isArray(m.taps)){ clTaps=new Array(m.taps.length); for (var ti=0;ti<m.taps.length;ti++){ var tv=m.taps[ti]; clTaps[ti]=((!isFinite(tv)||Math.abs(tv)<1e-30)?0:tv); } } else { clTaps=[]; for (var ti2=0;ti2<m.taps.length;ti2++){ var tv2=m.taps[ti2]; clTaps.push((!isFinite(tv2)||Math.abs(tv2)<1e-30)?0:tv2); } } self.fir = clTaps; self.firBuf = [new Float64Array(clTaps.length), new Float64Array(clTaps.length)]; self.firPos = 0; self.firPart = self.buildFirPartitions(clTaps); }
      else if (m.type === "config"){
        self.mode = m.mode; self.bypass = m.bypass;
        self.limiterOn = m.limiterOn; self.preampLin = m.preampLin;
        if (typeof m.msOn === "boolean") self.msOn = m.msOn;
        if (m.slotLin !== undefined) self.slotLin = m.slotLin;
        if (m.crossfeed){ self.xfOn = m.crossfeed.on; var cfMix=m.crossfeed.mix; if (isFinite(cfMix)) self.xfMix=Math.min(1,Math.max(0,cfMix)); var cfItd=m.crossfeed.itd; if (isFinite(cfItd)) self.xfItd=Math.min(255,Math.max(1,Math.round(cfItd))); var cfLpA=m.crossfeed.lpA; if (isFinite(cfLpA)&&cfLpA>0&&cfLpA<1) self.xfLpA=cfLpA; }
        if (m.dyn !== undefined){ var clDyn=null; if (m.dyn && Array.isArray(m.dyn.list)){ var clL=[], clD=[], anyD=false; for (var di=0;di<m.dyn.list.length;di++){ var de=m.dyn.list[di], dd=(m.dyn.det&&m.dyn.det[di])||null, okD=false; if (de && de.on && dd && isFinite(de.thr) && isFinite(de.ratio) && isFinite(de.range) && isFinite(de.attack) && isFinite(de.release) && isFinite(de.freq) && de.freq>=10 && de.freq<=22000 && isFinite(de.q) && de.q>0 && de.q<=30 && isFinite(de.gain) && isFinite(dd.b0) && isFinite(dd.b1) && isFinite(dd.b2) && isFinite(dd.a1) && isFinite(dd.a2)){ okD=true; if (de.fL!==undefined && (!isFinite(de.fL)||de.fL<10||de.fL>22000)) okD=false; if (de.fR!==undefined && (!isFinite(de.fR)||de.fR<10||de.fR>22000)) okD=false; if (de.qL!==undefined && (!isFinite(de.qL)||de.qL<=0||de.qL>30)) okD=false; if (de.qR!==undefined && (!isFinite(de.qR)||de.qR<=0||de.qR>30)) okD=false; if (de.gL!==undefined && !isFinite(de.gL)) okD=false; if (de.gR!==undefined && !isFinite(de.gR)) okD=false; } if (okD){ clL.push(de); clD.push(dd); anyD=true; } else { clL.push(null); clD.push(null); } } if (anyD) clDyn={list:clL, det:clD}; } self.dyn = clDyn ? clDyn.list : null; self.detCoeffs = clDyn ? clDyn.det : null; if (!self.dyn) { self.effCoeffs = null; self.effCoeffsL = null; self.effCoeffsR = null; } }
      }
    };
  }

  setNb(n){
    this.nb = n;
    this.coeffs = []; this.coeffsSm = []; this.coeffsR = null; this.coeffsSmR = [];
    for (var i=0;i<n;i++){ this.coeffs.push({b0:1,b1:0,b2:0,a1:0,a2:0}); this.coeffsSm.push({b0:1,b1:0,b2:0,a1:0,a2:0}); this.coeffsSmR.push({b0:1,b1:0,b2:0,a1:0,a2:0}); }
    this.s1 = []; this.s2 = [];
    for (var c=0;c<2;c++){ this.s1.push(new Float64Array(n)); this.s2.push(new Float64Array(n)); }
    this.dynEnv = new Float64Array(n); this.detS1 = new Float64Array(n); this.detS2 = new Float64Array(n);
    this.dynOff = new Float64Array(n); this.dynLvl = new Float64Array(n);
    for (var di1=0;di1<n;di1++) this.dynLvl[di1] = -120;
    this.effCoeffs = null; this.effCoeffsL = null; this.effCoeffsR = null;
  }

  tpSample(ch, back){
    return this.tpBuf[ch][(this.tpPos-1-back+128)%64];
  }

  tpInterval(){
    var tp=0, p, b, vL, vR, cf, c, aL, aR;
    for (p=0;p<16;p++){
      vL=0; vR=0; cf=this.tpCoef[p];
      for (b=0;b<=33;b++){
        c=cf[b];
        if (c!==0){ vL+=c*this.tpSample(0,b); vR+=c*this.tpSample(1,b); }
      }
      aL=Math.abs(vL); aR=Math.abs(vR);
      if (aL>tp) tp=aL; if (aR>tp) tp=aR;
    }
    var s0=Math.abs(this.tpSample(0,17)), s1=Math.abs(this.tpSample(1,17));
    var s2=Math.abs(this.tpSample(0,16)), s3=Math.abs(this.tpSample(1,16));
    if (s0>tp) tp=s0; if (s1>tp) tp=s1; if (s2>tp) tp=s2; if (s3>tp) tp=s3;
    return tp;
  }
  rbjW(type, freq, gainDb, Q){
    var fs = sampleRate;
    var A = Math.exp(gainDb*0.05756462732485115);
    var w0 = 2*Math.PI*freq/fs, cw = Math.cos(w0), sw = Math.sin(w0);
    var alpha = sw/(2*Q), b0,b1,b2,a0,a1,a2;
    if (type==="peaking"){
      b0=1+alpha*A; b1=-2*cw; b2=1-alpha*A; a0=1+alpha/A; a1=-2*cw; a2=1-alpha/A;
    } else if (type==="lowshelf"){
      var s=2*Math.sqrt(A)*alpha;
      b0=A*((A+1)-(A-1)*cw+s); b1=2*A*((A-1)-(A+1)*cw); b2=A*((A+1)-(A-1)*cw-s);
      a0=(A+1)+(A-1)*cw+s; a1=-2*((A-1)+(A+1)*cw); a2=(A+1)+(A-1)*cw-s;
    } else {
      var s2=2*Math.sqrt(A)*alpha;
      b0=A*((A+1)+(A-1)*cw+s2); b1=-2*A*((A-1)+(A+1)*cw); b2=A*((A+1)+(A-1)*cw-s2);
      a0=(A+1)-(A-1)*cw+s2; a1=2*((A-1)-(A+1)*cw); a2=(A+1)-(A-1)*cw-s2;
    }
    return { b0:b0/a0, b1:b1/a0, b2:b2/a0, a1:a1/a0, a2:a2/a0 };
  }
  dynCurveW(levelDb, cfg){
    if (levelDb <= cfg.thr) return 0;
    var amt = (levelDb - cfg.thr) * (1 - 1/Math.max(1, cfg.ratio));
    var cap = Math.abs(cfg.range);
    if (amt > cap) amt = cap;
    return cfg.range < 0 ? -amt : amt;
  }
  updateDyn(input, frames){
    if (!this.dyn || !this.detCoeffs){
      this.effCoeffs = null; this.effCoeffsL = null; this.effCoeffsR = null;
      for (var z=0;z<this.nb;z++){ this.dynOff[z]=0; this.dynLvl[z]=-120; }
      return;
    }
    var inL = input[0], inR = input.length>1 ? input[1] : input[0];
    var any = false, eff = this.coeffsSm.slice(), effR = (this.coeffsSmR || this.coeffsSm).slice();
    var blockSec = frames/sampleRate;
    for (var b=0;b<this.nb;b++){
      var cfg = this.dyn[b], dc = this.detCoeffs[b];
      if (!cfg || !cfg.on || !dc){ this.dynOff[b]=0; this.dynLvl[b]=-120; continue; }
      any = true;
      var s1 = this.detS1[b], s2 = this.detS2[b], peak = 0, sumSq = 0;
      for (var n=0;n<frames;n++){
        var mono = (inL[n]+inR[n])*0.5;
        if (!isFinite(mono)) mono = 0;
        var y = dc.b0*mono + s1;
        if (!isFinite(y)) y = 0;
        s1 = dc.b1*mono - dc.a1*y + s2;
        s2 = dc.b2*mono - dc.a2*y;
        if (!isFinite(s1)) s1 = 0;
        if (!isFinite(s2)) s2 = 0;
        var ay = Math.abs(y); if (ay>peak) peak = ay;
        sumSq += y*y;
      }
      this.detS1[b]=s1; this.detS2[b]=s2;

      var blkLvl = (cfg.det === "rms" && frames > 0) ? Math.sqrt(sumSq/frames) : peak;
      if (!isFinite(blkLvl)) blkLvl = 0;
      var tau = (blkLvl > this.dynEnv[b] ? cfg.attack : cfg.release)/1000;
      var coef = 1 - Math.exp(-blockSec/Math.max(0.001, tau));
      this.dynEnv[b] += (blkLvl - this.dynEnv[b])*coef;
      if (!isFinite(this.dynEnv[b]) || this.dynEnv[b] < 0) this.dynEnv[b] = 0;
      if (this.dynEnv[b] < 1e-12) this.dynEnv[b] = 0;
      var lvl = 8.685889638065035*Math.log(Math.max(1e-6, this.dynEnv[b]));
      var off = this.dynCurveW(lvl, cfg);
      this.dynOff[b] = off; this.dynLvl[b] = lvl;
      if (cfg.gL !== undefined && cfg.gR !== undefined){
        var egL = +(cfg.gL + off); egL = egL < -12 ? -12 : (egL > 12 ? 12 : egL);
        var egR = +(cfg.gR + off); egR = egR < -12 ? -12 : (egR > 12 ? 12 : egR);
        eff[b] = this.rbjW(cfg.tL || cfg.type, cfg.fL || cfg.freq, egL, cfg.qL || cfg.q);
        effR[b] = this.rbjW(cfg.tR || cfg.type, cfg.fR || cfg.freq, egR, cfg.qR || cfg.q);
      } else {
        var eg = +(cfg.gain + off); eg = eg < -12 ? -12 : (eg > 12 ? 12 : eg);
        eff[b] = this.rbjW(cfg.type, cfg.freq, eg, cfg.q);
        effR[b] = eff[b];
      }
    }
    this.effCoeffs = any ? eff : null;
    this.effCoeffsL = any ? eff : null;
    this.effCoeffsR = any ? effR : null;
  }
  processIIR(input, output, frames){
    var inL=input[0], inR=input.length>1?input[1]:input[0];
    var outL=output[0], outR=output.length>1?output[1]:output[0];

    if (this.msOn){
      for (var mn=0;mn<frames;mn++){
        var mIn=(inL[mn]+inR[mn])*0.5*this.preampSm;
        var sIn=(inL[mn]-inR[mn])*0.5*this.preampSm;
        if (!isFinite(mIn)) mIn=0; else if (Math.abs(mIn)<1e-30) mIn=0;
        if (!isFinite(sIn)) sIn=0; else if (Math.abs(sIn)<1e-30) sIn=0;
        var mX=mIn, sX=sIn;
        var mc=(this.effCoeffsL || this.coeffsSm);
        var sc=(this.effCoeffsR || this.coeffsSmR || this.coeffsSm);
        var s1M=this.s1[0], s2M=this.s2[0], s1S=this.s1[1], s2S=this.s2[1];
        for (var mb=0;mb<this.nb;mb++){
          var cm=mc[mb];
          var ym=cm.b0*mX + s1M[mb];
          if (!isFinite(ym)) ym=0; else if (Math.abs(ym)<1e-30) ym=0;
          s1M[mb]=cm.b1*mX - cm.a1*ym + s2M[mb];
          if (!isFinite(s1M[mb])) s1M[mb]=0; else if (Math.abs(s1M[mb])<1e-30) s1M[mb]=0;
          s2M[mb]=cm.b2*mX - cm.a2*ym;
          if (!isFinite(s2M[mb])) s2M[mb]=0; else if (Math.abs(s2M[mb])<1e-30) s2M[mb]=0;
          mX=ym;
          var cs=sc[mb];
          var ys=cs.b0*sX + s1S[mb];
          if (!isFinite(ys)) ys=0; else if (Math.abs(ys)<1e-30) ys=0;
          s1S[mb]=cs.b1*sX - cs.a1*ys + s2S[mb];
          if (!isFinite(s1S[mb])) s1S[mb]=0; else if (Math.abs(s1S[mb])<1e-30) s1S[mb]=0;
          s2S[mb]=cs.b2*sX - cs.a2*ys;
          if (!isFinite(s2S[mb])) s2S[mb]=0; else if (Math.abs(s2S[mb])<1e-30) s2S[mb]=0;
          sX=ys;
        }
        var lO=mX+sX, rO=mX-sX;
        if (!isFinite(lO)) lO=0; else if (Math.abs(lO)<1e-30) lO=0;
        if (!isFinite(rO)) rO=0; else if (Math.abs(rO)<1e-30) rO=0;
        var xs1L=this.xs1[0], xs2L=this.xs2[0], xs1R=this.xs1[1], xs2R=this.xs2[1];
        for (var xb=0;xb<this.xcoeffs.length;xb++){
          var xc=this.xcoeffs[xb];
          if (xc.b0===1 && xc.b1===0 && xc.b2===0 && xc.a1===0 && xc.a2===0) continue;
          var xyL=xc.b0*lO + xs1L[xb];
          if (!isFinite(xyL)) xyL=0; else if (Math.abs(xyL)<1e-30) xyL=0;
          xs1L[xb]=xc.b1*lO - xc.a1*xyL + xs2L[xb];
          if (!isFinite(xs1L[xb])) xs1L[xb]=0; else if (Math.abs(xs1L[xb])<1e-30) xs1L[xb]=0;
          xs2L[xb]=xc.b2*lO - xc.a2*xyL;
          if (!isFinite(xs2L[xb])) xs2L[xb]=0; else if (Math.abs(xs2L[xb])<1e-30) xs2L[xb]=0;
          lO=xyL;
          var xyR=xc.b0*rO + xs1R[xb];
          if (!isFinite(xyR)) xyR=0; else if (Math.abs(xyR)<1e-30) xyR=0;
          xs1R[xb]=xc.b1*rO - xc.a1*xyR + xs2R[xb];
          if (!isFinite(xs1R[xb])) xs1R[xb]=0; else if (Math.abs(xs1R[xb])<1e-30) xs1R[xb]=0;
          xs2R[xb]=xc.b2*rO - xc.a2*xyR;
          if (!isFinite(xs2R[xb])) xs2R[xb]=0; else if (Math.abs(xs2R[xb])<1e-30) xs2R[xb]=0;
          rO=xyR;
        }
        outL[mn]=lO; outR[mn]=rO;
      }
      return;
    }
    for (var n=0;n<frames;n++){
      for (var ch=0;ch<2;ch++){
        var x = (ch===0?inL[n]:inR[n]) * this.preampSm;
        var coefs = (ch===0) ? (this.effCoeffsL || this.coeffsSm) : (this.effCoeffsR || this.coeffsSmR || this.coeffsSm);

        if (!isFinite(x)) x=0; else if (Math.abs(x)<1e-30) x=0;
        var s1=this.s1[ch], s2=this.s2[ch];
        for (var b=0;b<this.nb;b++){
          var c=coefs[b];
          var y = c.b0*x + s1[b];

          if (!isFinite(y)) y = 0; else if (Math.abs(y) < 1e-30) y = 0;
          s1[b] = c.b1*x - c.a1*y + s2[b];
          if (!isFinite(s1[b])) s1[b] = 0; else if (Math.abs(s1[b]) < 1e-30) s1[b] = 0;
          s2[b] = c.b2*x - c.a2*y;
          if (!isFinite(s2[b])) s2[b] = 0; else if (Math.abs(s2[b]) < 1e-30) s2[b] = 0;
          x = y;
        }

        var xs1=this.xs1[ch], xs2=this.xs2[ch];
        for (var xb=0;xb<this.xcoeffs.length;xb++){
          var xc=this.xcoeffs[xb];
          if (xc.b0===1 && xc.b1===0 && xc.b2===0 && xc.a1===0 && xc.a2===0) continue;
          var xy = xc.b0*x + xs1[xb];
          if (!isFinite(xy)) xy = 0; else if (Math.abs(xy) < 1e-30) xy = 0;
          xs1[xb] = xc.b1*x - xc.a1*xy + xs2[xb];
          if (!isFinite(xs1[xb])) xs1[xb] = 0; else if (Math.abs(xs1[xb]) < 1e-30) xs1[xb] = 0;
          xs2[xb] = xc.b2*x - xc.a2*xy;
          if (!isFinite(xs2[xb])) xs2[xb] = 0; else if (Math.abs(xs2[xb]) < 1e-30) xs2[xb] = 0;
          x = xy;
        }
        if (ch===0) outL[n]=x; else outR[n]=x;
      }
    }
  }

  fftW(re, im, invert){
    var n = re.length, j=0, i, len, ang, wlenR, wlenI, uR,uI,vR,vI,tR,tI;
    for(i=1;i<n;i++){
      var bit = n>>1;
      for(; j & bit; bit>>=1) j ^= bit;
      j ^= bit;
      if(i<j){ tR=re[i];re[i]=re[j];re[j]=tR; tI=im[i];im[i]=im[j];im[j]=tI; }
    }
    for(len=2; len<=n; len<<=1){
      ang = 2*Math.PI/len*(invert?1:-1);
      wlenR=Math.cos(ang); wlenI=Math.sin(ang);
      for(i=0;i<n;i+=len){
        var wR=1, wI=0, k;
        for(k=0;k<len/2;k++){
          var a=i+k, b=i+k+len/2;
          uR=re[a]; uI=im[a];
          vR=re[b]*wR - im[b]*wI; vI=re[b]*wI + im[b]*wR;
          re[a]=uR+vR; im[a]=uI+vI; re[b]=uR-vR; im[b]=uI-vI;
          tR=wR*wlenR - wI*wlenI; wI=wR*wlenI + wI*wlenR; wR=tR;
        }
      }
    }
    if(invert){ for(i=0;i<n;i++){ re[i]/=n; im[i]/=n; } }
  }

  buildFirPartitions(taps){
    var B=128, N=256, nPart=Math.ceil(taps.length/B);
    var specR=[], specI=[];
    for (var p=0;p<nPart;p++){
      var re=new Float64Array(N), im=new Float64Array(N);
      for (var i=0;i<B;i++){
        var idx=p*B+i, v=0;
        if (idx<taps.length){ v=taps[idx]; if (!isFinite(v)) v=0; else if (Math.abs(v)<1e-30) v=0; }
        re[i]=v;
      }
      this.fftW(re, im, false);
      specR.push(re); specI.push(im);
    }
    return { nPart:nPart, specR:specR, specI:specI, tailL:new Float64Array(B), tailR:new Float64Array(B), hist:[[],[]] };
  }

  processFIRPartitioned(input, output, frames){
    var P=this.firPart, B=128, N=256;
    var inL=input[0], inR=input.length>1?input[1]:input[0];
    var outL=output[0], outR=output.length>1?output[1]:output[0];
    for (var ch=0; ch<2; ch++){
      var inp = (ch===0?inL:inR), outp=(ch===0?outL:outR);
      var tail = (ch===0?P.tailL:P.tailR);
      var hist = P.hist[ch];
      var re=new Float64Array(N), im=new Float64Array(N);
      for (var n=0;n<B;n++){ var pv=inp[n]*this.preampSm; if (!isFinite(pv)) pv=0; else if (Math.abs(pv)<1e-30) pv=0; re[n]=pv; }
      this.fftW(re, im, false);
      hist.unshift([re, im]);
      if (hist.length>P.nPart) hist.pop();
      var accR=new Float64Array(N), accI=new Float64Array(N);
      for (var p=0;p<hist.length;p++){
        var hR=hist[p][0], hI=hist[p][1], sR=P.specR[p], sI=P.specI[p];
        for (var k=0;k<N;k++){ accR[k]+=hR[k]*sR[k]-hI[k]*sI[k]; accI[k]+=hR[k]*sI[k]+hI[k]*sR[k]; }
      }
      this.fftW(accR, accI, true);
      for (var m=0;m<B;m++){ outp[m]=accR[m]+tail[m]; tail[m]=accR[B+m]; }
    }
  }
  processFIR(input, output, frames){

    if (this.firPart && frames===128){ this.processFIRPartitioned(input, output, frames); return; }
    var taps=this.fir, N=taps.length;
    var inL=input[0], inR=input.length>1?input[1]:input[0];
    var outL=output[0], outR=output.length>1?output[1]:output[0];
    for (var n=0;n<frames;n++){
      for (var ch=0;ch<2;ch++){
        var buf=this.firBuf[ch];
        var fv=(ch===0?inL[n]:inR[n])*this.preampSm; if (!isFinite(fv)) fv=0; else if (Math.abs(fv)<1e-30) fv=0; buf[this.firPos]=fv;
        var acc=0;
        for (var k=0;k<N;k++){
          var idx=this.firPos-k; if(idx<0) idx+=N;
          acc+=taps[k]*buf[idx];
        }
        if (ch===0) outL[n]=acc; else outR[n]=acc;
      }
      this.firPos++; if(this.firPos>=N) this.firPos=0;
    }
  }
  process(input, output){
    var inp = input[0], out = output[0];
    if (!inp || !inp.length) return true;
    var frames = inp[0].length;

    for (var si=0;si<this.nb;si++){
      var ct=this.coeffs[si], cs=this.coeffsSm[si];
      cs.b0+=(ct.b0-cs.b0)*0.35; cs.b1+=(ct.b1-cs.b1)*0.35; cs.b2+=(ct.b2-cs.b2)*0.35;
      cs.a1+=(ct.a1-cs.a1)*0.35; cs.a2+=(ct.a2-cs.a2)*0.35;
      if (this.coeffsR && this.coeffsR[si]){
        var ctr=this.coeffsR[si], csr=this.coeffsSmR[si];
        csr.b0+=(ctr.b0-csr.b0)*0.35; csr.b1+=(ctr.b1-csr.b1)*0.35; csr.b2+=(ctr.b2-csr.b2)*0.35;
        csr.a1+=(ctr.a1-csr.a1)*0.35; csr.a2+=(ctr.a2-csr.a2)*0.35;
      } else {
        var csl=this.coeffsSmR[si]; csl.b0=cs.b0; csl.b1=cs.b1; csl.b2=cs.b2; csl.a1=cs.a1; csl.a2=cs.a2;
      }
    }
    this.preampSm += (this.preampLin-this.preampSm)*0.30;

    for (var si2=0;si2<this.nb;si2++){
      var ct2=this.coeffs[si2], cs2=this.coeffsSm[si2];
      if (ct2 && cs2 && !isFinite(cs2.b0+cs2.b1+cs2.b2+cs2.a1+cs2.a2)){
        cs2.b0=isFinite(ct2.b0)?ct2.b0:1; cs2.b1=isFinite(ct2.b1)?ct2.b1:0;
        cs2.b2=isFinite(ct2.b2)?ct2.b2:0; cs2.a1=isFinite(ct2.a1)?ct2.a1:0;
        cs2.a2=isFinite(ct2.a2)?ct2.a2:0;
      }
      var csr2=this.coeffsSmR[si2];
      if (csr2 && !isFinite(csr2.b0+csr2.b1+csr2.b2+csr2.a1+csr2.a2)){
        var ctr2=(this.coeffsR&&this.coeffsR[si2])?this.coeffsR[si2]:null;
        csr2.b0=(ctr2&&isFinite(ctr2.b0))?ctr2.b0:(cs2?cs2.b0:1);
        csr2.b1=(ctr2&&isFinite(ctr2.b1))?ctr2.b1:(cs2?cs2.b1:0);
        csr2.b2=(ctr2&&isFinite(ctr2.b2))?ctr2.b2:(cs2?cs2.b2:0);
        csr2.a1=(ctr2&&isFinite(ctr2.a1))?ctr2.a1:(cs2?cs2.a1:0);
        csr2.a2=(ctr2&&isFinite(ctr2.a2))?ctr2.a2:(cs2?cs2.a2:0);
      }
    }
    if (!isFinite(this.preampSm)) this.preampSm = isFinite(this.preampLin)?this.preampLin:1;
    if (this.bypass){
      for (var ch=0;ch<out.length;ch++) out[ch].set(inp[Math.min(ch,inp.length-1)]);
    } else if (this.mode==="fir" && this.fir && this.firBuf){
      for (var fz=0;fz<this.nb;fz++){ this.dynOff[fz]=0; this.dynLvl[fz]=-120; }
      this.processFIR(inp, out, frames);
    } else {
      this.updateDyn(inp, frames);
      this.processIIR(inp, out, frames);
    }

    this.slotSm += (this.slotLin - this.slotSm)*0.30;
    if (!isFinite(this.slotSm)) this.slotSm = isFinite(this.slotLin)?this.slotLin:1;
    if (Math.abs(this.slotSm - 1) > 1e-4 || this.slotLin !== 1){
      for (var sc2=0; sc2<out.length; sc2++){
        var oc = out[sc2];
        for (var sn=0; sn<frames; sn++) oc[sn] *= this.slotSm;
      }
    }

    if (!this.bypass && this.xfOn && this.xfMix>0){
      var cL=out[0], cR=out.length>1?out[1]:out[0], m=this.xfMix;
      for (var cn=0;cn<frames;cn++){
        var xl=cL[cn], xr=cR[cn];
        var rIdx=(this.xfPos - this.xfItd + 256)%256;
        var dR=this.xfBufR[rIdx], dL=this.xfBufL[rIdx];
        this.xfLpR += this.xfLpA*(dR - this.xfLpR);
        this.xfLpL += this.xfLpA*(dL - this.xfLpL);
        if (!isFinite(this.xfLpR)) this.xfLpR=0; else if (Math.abs(this.xfLpR)<1e-30) this.xfLpR=0;
        if (!isFinite(this.xfLpL)) this.xfLpL=0; else if (Math.abs(this.xfLpL)<1e-30) this.xfLpL=0;
        this.xfBufL[this.xfPos]=xl; this.xfBufR[this.xfPos]=xr;
        this.xfPos=(this.xfPos+1)%256;
        cL[cn] = xl*(1-0.25*m) + this.xfLpR*m*0.85;
        if (cR!==cL) cR[cn] = xr*(1-0.25*m) + this.xfLpL*m*0.85;
      }
    }

    var inL=out[0], inR=out.length>1?out[1]:out[0];
    var pkIn=0, pkOut=0, tpBlk=0;
    for (var n=0;n<frames;n++){
      var xl=inL[n], xr=inR[n];

      if (!isFinite(xl)) xl=0; else if (Math.abs(xl)<1e-30) xl=0;
      if (!isFinite(xr)) xr=0; else if (Math.abs(xr)<1e-30) xr=0;

      this.tpBuf[0][this.tpPos]=xl; this.tpBuf[1][this.tpPos]=xr;
      this.tpPos=(this.tpPos+1)%64; this.tpCount++;

      if (this.tpCount>=17){
        var tp = this.tpInterval();
        if (tp>tpBlk) tpBlk=tp;
        var tgt = (tp>CEIL) ? CEIL/tp : 1;
        if (tgt<0) tgt=0; if (tgt>1) tgt=1;
        this.tgt[(this.dlyPos-16+LA)%LA]=tgt;
      }

      if (this.tpCount>=18){
        var cT = Math.min(this.tgt[(this.dlyPos-17+LA)%LA], this.tgt[(this.dlyPos-16+LA)%LA]);
        this.cRing[(this.tpCount-18+256)%256]=cT;
      }

      var pos=this.dlyPos;
      var oldL=this.dlyL[pos], oldR=this.dlyR[pos];
      this.dlyL[pos]=xl; this.dlyR[pos]=xr;
      this.dlyPos=(pos+1)%LA;
      var oIdx = this.outCount-128; this.outCount++;

      var _cIdx = ((oIdx%256)+256)%256;
      var capC = this.cRing[_cIdx];
      var aEnv = 1;
      if (typeof oIdx === "number" && oIdx > -9007199254740992 && oIdx < 9007199254740992){
        for (var ek=0;ek<112;ek++){
          var _ei = _cIdx+ek; if (_ei>=256) _ei-=256;
          var ecv = this.cRing[_ei]*this.rPow[ek];
          if (ecv<aEnv) aEnv=ecv;
        }
      } else {
        for (var ek=0;ek<112;ek++){
          var ecv = this.cRing[((oIdx+ek)%256+256)%256]*this.rPow[ek];
          if (ecv<aEnv) aEnv=ecv;
        }
      }
      if (aEnv<this.gr) this.gr = aEnv;
      else this.gr += (aEnv-this.gr)*0.0002;
      if (this.gr>capC) this.gr = capC;
      var g = this.limiterOn ? this.gr : 1;
      var yl=oldL*g, yr=oldR*g;
      inL[n]=yl; if (inR!==inL) inR[n]=yr;
      var a=Math.abs(xl), b2=Math.abs(xr); if(a>pkIn)pkIn=a; if(b2>pkIn)pkIn=b2;
      var c2=Math.abs(yl), d2=Math.abs(yr); if(c2>pkOut)pkOut=c2; if(d2>pkOut)pkOut=d2;
      if(tp>tpBlk)tpBlk=tp;
    }
    if (pkIn>this.peakIn)this.peakIn=pkIn;
    if (pkOut>this.peakOut)this.peakOut=pkOut;
    if (tpBlk>this.tp)this.tp=tpBlk;
    this.grDb = 8.685889638065035*Math.log(Math.max(1e-6,this.gr));
    this.frame++;
    if (this.frame%24===0){
      this.port.postMessage({ type:"meter",
        peakIn:this.peakIn, peakOut:this.peakOut, tp:this.tp,
        grDb:this.grDb, active:(this.limiterOn && this.grDb<-0.1) });
      this.peakIn=0; this.peakOut=0; this.tp=0;
      if (this.dyn){
        var offArr=[], lvlArr=[];
        for (var mi=0;mi<this.nb;mi++){ offArr.push(this.dynOff[mi]); lvlArr.push(this.dynLvl[mi]); }
        this.port.postMessage({ type:"dynMeter", off:offArr, lvl:lvlArr });
      }
    }
    return true;
  }
}
registerProcessor("autoeq-dsp", AutoEqProcessor);
`;
$("workletSrc").textContent = WORKLET_SRC;

var AC=null, workletNode=null, analyser=null, masterGain=null, inputBus=null;
var mediaSrc=null, engineReady=false, engineError=false;
var meter = { peakOut:0, tp:0, grDb:0, active:false };
var dynMeter = null;
var bufSrc=null, bufPlaying=false, bufKind=null, fileDur=0;

var _errBoxEl = $("errBox"), _stEngineEl = $("stEngine"), _dotEngineEl = $("dotEngine"), _stFsEl = $("stFs"), _stLatencyEl = $("stLatency"), _vGdEl = $("vGd"), _btnBypassEl = $("btnBypass"), _volInitEl = $("vol"), _audioElInit = $("audioEl"), _btnAutoEqInitEl = $("btnAutoEq"), _btnPlayInitEl = $("btnPlay");
function showErr(msg){ var e=_errBoxEl; e.textContent=msg; e.style.display="block"; }
function hideErr(){ _errBoxEl.style.display="none"; }

var _initVer = "v208";
var _initTrace = [];
var _ctlSeq = 0;
function _trace(s){ _initTrace.push(s); }
function _errName(e){ if (!e) return "?"; return (e.name ? e.name+": " : "") + (e.message || e); }
function _acInfo(c){ return "state="+(c?c.state:"?")+" sr="+(c?c.sampleRate:"?")+" baseLat="+(c&&typeof c.baseLatency==="number"?c.baseLatency.toFixed(3):"—")+" outLat="+(c&&typeof c.outputLatency==="number"?c.outputLatency.toFixed(3):"—"); }
function _wkTry(p, ms){
  var t0 = performance.now();
  if (p && p.catch) p.catch(function(){});
  return Promise.race([
    Promise.resolve(p).then(function(){ return { ok:true, ms:Math.round(performance.now()-t0) }; },
      function(e){ return { ok:false, ms:Math.round(performance.now()-t0), err:e }; }),
    new Promise(function(res){ setTimeout(function(){ res({ ok:false, ms:Math.round(performance.now()-t0), err:new Error("timeout "+ms+"ms") }); }, ms); })
  ]);
}

var initBusy = false;
async function initEngine(){
  if (engineReady) { if (AC && AC.state==="suspended") { try{ await AC.resume(); }catch(e){} } return true; }
  if (initBusy) return false;
  initBusy = true;
  _initTrace = [];
  _trace(_initVer+" init "+new Date().toLocaleTimeString("vi-VN"));
  _stEngineEl.textContent = "Đang khởi tạo…";
  _dotEngineEl.className = "dot warn";
  try{

    if (!AC){
      var _t0 = performance.now();
      AC = new (window.AudioContext||window.webkitAudioContext)({ latencyHint:"interactive" });
      displayFs = AC.sampleRate;
      _stFsEl.textContent = displayFs.toLocaleString("vi-VN")+" Hz";
      inputBus = AC.createGain();
      _trace("AC#1 new: "+_acInfo(AC)+" ("+Math.round(performance.now()-_t0)+"ms)");
    } else {
      _trace("AC reuse: "+_acInfo(AC));
    }
    if (!workletNode){

      var _st0 = AC.state;
      var _r = await _wkTry(AC.resume(), 3000);
      _trace("resume: "+_st0+"->"+AC.state+" ("+_r.ms+"ms"+(_r.ok ? "" : " "+_errName(_r.err))+")");

      var _ctlSrc = "class P extends AudioWorkletProcessor{process(){return true}}registerProcessor('ae-ctl"+(++_ctlSeq)+"',P)";
      var _ctlUrl = URL.createObjectURL(new Blob([_ctlSrc], { type:"application/javascript" }));
      try{
        var _c = await _wkTry(AC.audioWorklet.addModule(_ctlUrl), 2000);
        _trace("control blob 2s: "+(_c.ok ? "OK ("+_c.ms+"ms)" : "FAIL "+_errName(_c.err)+" ("+_c.ms+"ms)"));
      } finally { URL.revokeObjectURL(_ctlUrl); }

      var _loaded = false, _loadedVia = "";
      var _f = await _wkTry(AC.audioWorklet.addModule("js/worklet.js"), 15000);
      if (_f.ok){ _loaded = true; _loadedVia = "file"; }
      _trace("file js/worklet.js 15s: "+(_f.ok ? "OK ("+_f.ms+"ms)" : "FAIL "+_errName(_f.err)+" ("+_f.ms+"ms)"));
      if (!_loaded){

        try{ var _oldAC = AC; var _cl = _oldAC.close(); if (_cl && _cl.catch) _cl.catch(function(){}); }catch(_e){}
        var _t1 = performance.now();
        AC = new (window.AudioContext||window.webkitAudioContext)({ latencyHint:"interactive" });
        displayFs = AC.sampleRate;
        _stFsEl.textContent = displayFs.toLocaleString("vi-VN")+" Hz";
        inputBus = AC.createGain();
        earProbeNode = null;
        _trace("AC#2 fresh: "+_acInfo(AC)+" ("+Math.round(performance.now()-_t1)+"ms)");
        var _st2 = AC.state;
        var _r2 = await _wkTry(AC.resume(), 3000);
        _trace("resume#2: "+_st2+"->"+AC.state+" ("+_r2.ms+"ms"+(_r2.ok ? "" : " "+_errName(_r2.err))+")");
        var _f2 = await _wkTry(AC.audioWorklet.addModule("js/worklet.js"), 15000);
        if (_f2.ok){ _loaded = true; _loadedVia = "file#2"; }
        _trace("file#2 js/worklet.js 15s: "+(_f2.ok ? "OK ("+_f2.ms+"ms)" : "FAIL "+_errName(_f2.err)+" ("+_f2.ms+"ms)"));

        if (!_loaded){
          var blob = new Blob([WORKLET_SRC], { type:"application/javascript" });
          var url = URL.createObjectURL(blob);
          try{
            var _b = await _wkTry(AC.audioWorklet.addModule(url), 8000);
            if (_b.ok){ _loaded = true; _loadedVia = "blob#2"; }
            _trace("blob AC#2 8s: "+(_b.ok ? "OK ("+_b.ms+"ms)" : "FAIL "+_errName(_b.err)+" ("+_b.ms+"ms)"));
          } finally { URL.revokeObjectURL(url); }
        }
      }
      if (!_loaded) throw new Error("hết thời gian chờ nạp module AudioWorklet — thiết bị/trình duyệt hiện tại có thể không chạy được luồng worklet âm thanh");
      _trace("loaded via "+_loadedVia);
      workletNode = new AudioWorkletNode(AC, "autoeq-dsp", { numberOfInputs:1, numberOfOutputs:1, outputChannelCount:[2] });
      workletNode.port.onmessage = function(e){
        if (e.data && e.data.type==="meter"){ meter = e.data; }
        else if (e.data && e.data.type==="dynMeter"){ dynMeter = e.data; }
      };
      analyser = AC.createAnalyser(); analyser.fftSize = 2048; analyser.smoothingTimeConstant = 0.75;
      masterGain = AC.createGain(); masterGain.gain.value = _volInitEl.value/100;

      if (typeof earProbeNode === "undefined" || !earProbeNode){
        earProbeNode = AC.createBiquadFilter(); earProbeNode.type = "peaking";
        earProbeNode.frequency.value = 5500; earProbeNode.Q.value = 8; earProbeNode.gain.value = 0;
      }

      if (!mediaSrc){ mediaSrc = AC.createMediaElementSource(_audioElInit); mediaSrc.connect(inputBus); }
      inputBus.connect(earProbeNode);
      earProbeNode.connect(workletNode);
      workletNode.connect(analyser);
      analyser.connect(masterGain);
      masterGain.connect(AC.destination);
      if (typeof hrtfApplyGraph === "function") { try { hrtfApplyGraph(); } catch (e) {} }
    }
    engineReady = true;

    if (typeof AE !== "undefined" && AE && AE.points && typeof aeSolvedFs === "number" && aeSolvedFs !== displayFs){
      try { var _fsBtn = _btnAutoEqInitEl; if (_fsBtn && !_fsBtn.disabled) _fsBtn.click(); } catch (e) {}
    }
    hideErr();
    _dotEngineEl.className = "dot on";
    _stEngineEl.textContent = "Đang chạy · AudioWorklet";
    _btnPlayInitEl.disabled = false;
    _btnBypassEl.disabled = false;
    pushConfig(); pushCoeffs(); pushXCoeffs(); pushFir();
    updateLatency();
    if (AC.state==="suspended") { try{ await AC.resume(); }catch(e){} }
    if (typeof refreshDerived==="function"){ refreshDerived(); drawGraph(); }
    if (typeof startMeterLoop==="function") startMeterLoop();
    return true;
  }catch(err){
    engineError = true;
    _dotEngineEl.className = "dot warn";
    _stEngineEl.textContent = "Lỗi khởi tạo — bấm nguồn phát để thử lại";
    showErr("Không khởi tạo được AudioWorklet ("+err.message+"). DSP Core cần trình duyệt hỗ trợ AudioWorklet (Chrome/Edge/Firefox/Safari bản mới) và ngữ cảnh bảo mật HTTPS. Đồ thị đáp tuyến vẫn xem/chỉnh được, nhưng không phát/xử lý âm thanh được. Bấm lại nút nguồn phát để thử lại. ["+_initTrace.join(" · ")+"]");
    return false;
  } finally {
    initBusy = false;
  }
}
function pushCoeffs(){
  if (!workletNode) return;
  var soloOn = (typeof SOLO!=="undefined" && SOLO.on);
  var base = (typeof soloCoeffs==="function" && soloCoeffs(displayFs)) || allCoeffs(displayFs);
  var msg = { type:"coeffs", coeffs: base };
  if (!soloOn && typeof LR_MODE!=="undefined" && LR_MODE!=="linked" && LR_L && LR_R){
    msg.coeffs = lrCoeffsFor(LR_L, displayFs);
    msg.coeffsR = lrCoeffsFor(LR_R, displayFs);
  } else if (!soloOn && typeof MS_MODE!=="undefined" && MS_MODE!=="linked" && MS_M && MS_S){
    msg.coeffs = lrCoeffsFor(MS_M, displayFs);
    msg.coeffsR = lrCoeffsFor(MS_S, displayFs);
  }
  workletNode.port.postMessage(msg);
}
var firTimer=null;
function pushFir(){
  if (!workletNode) return;
  clearTimeout(firTimer);
  firTimer = setTimeout(function(){

    if (typeof mode !== "undefined" && mode !== "fir") return;
    var taps = buildFirTaps(displayFs, firLen);
    workletNode.port.postMessage({ type:"fir", taps: taps });
  }, 40);
}
function pushConfig(){
  if (!workletNode) return;
  var msg = { type:"config", mode: ((typeof SOLO!=="undefined" && SOLO.on) ? "iir" : mode), bypass:bypass, limiterOn:limiterOn,
    msOn: (typeof MS_MODE!=="undefined" && MS_MODE!=="linked" && !(typeof SOLO!=="undefined" && SOLO.on)),
    slotLin: (typeof abxTrimLin==="function" ? abxTrimLin() : 1),
    preampLin: Math.exp(appliedPreDb()*0.11512925464970229)
      * ((typeof SOLO!=="undefined" && SOLO.on) ? Math.exp(-appliedPreDb()*0.11512925464970229) : 1) };

  if (typeof PSY!=="undefined" && PSY){
    msg.crossfeed = { on: PSY.cross.on && !PSY.bypassAll, mix: PSY.cross.mix/100,
      itd: Math.max(1, Math.round(PSY.cross.itdMs*displayFs/1000)),
      lpA: 1-Math.exp(-2*Math.PI*6500/displayFs) };
    msg.dyn = (typeof dynConfigForWorklet==="function") ? dynConfigForWorklet() : null;
    if (!msg.dyn) dynMeter = null;
  }
  workletNode.port.postMessage(msg);
}
function pushXCoeffs(){
  if (!workletNode || typeof psychoCoeffs!=="function") return;

  workletNode.port.postMessage({ type:"xcoeffs", coeffs: (typeof psyCoeffsFast === "function") ? psyCoeffsFast(displayFs) : psychoCoeffs(displayFs) });
}
function dspLatencySamples(){
  var la = 128;
  return mode==="fir" && typeof firLen==="number" && isFinite(firLen) && firLen>=1 ? (firLen-1)/2 + la : la;
}
function updateLatency(){
  var s = dspLatencySamples();
  _stLatencyEl.textContent = engineReady ? (s+" samples ≈ "+(s/displayFs*1000).toFixed(2)+" ms") : "—";
  _vGdEl.textContent = ((firLen-1)/2)+" samples ≈ "+(((firLen-1)/2)/displayFs*1000).toFixed(2)+" ms";
}

function makePinkBuffer(){
  var len = AC.sampleRate*8, buf = AC.createBuffer(2, len, AC.sampleRate);
  for (var ch=0; ch<2; ch++){
    var d = buf.getChannelData(ch), b0=0,b1=0,b2=0;
    for (var i=0;i<len;i++){
      var w = Math.random()*2-1;
      b0 = 0.99765*b0 + w*0.0990460;
      b1 = 0.96300*b1 + w*0.2965164;
      b2 = 0.57000*b2 + w*1.0526913;
      d[i] = (b0+b1+b2+w*0.1848)*0.16;
    }
  }
  return buf;
}

function makeSweepBuffer(){
  var dur=8, len=AC.sampleRate*dur, buf=AC.createBuffer(2, len, AC.sampleRate);
  var f0=20, f1=20000;
  var _lr=Math.log(f1/f0), _c=2*Math.PI*f0/(_lr/dur), _d0=null;
  for (var ch=0; ch<2; ch++){
    var d = buf.getChannelData(ch);
    if (_d0){ d.set(_d0); }
    else {
      var _sr=AC.sampleRate, _i1=Math.ceil(_sr/4), _i2=Math.floor(_sr*7.5);
      if (_i1<0) _i1=0; if (_i1>len) _i1=len;
      if (_i2>=len) _i2=len-1;
      for (var i=0;i<_i1;i++){
        var t=i/_sr, k=t/dur;
        var ph=_c*(Math.exp(k*_lr)-1);
        d[i]=Math.sin(ph)*0.35*Math.min(1,t*4)*Math.min(1,(dur-t)*2);
      }
      for (var i=_i1;i<=_i2;i++){
        var t=i/_sr, k=t/dur;
        var ph=_c*(Math.exp(k*_lr)-1);
        d[i]=Math.sin(ph)*0.35;
      }
      for (var i=_i2+1;i<len;i++){
        var t=i/_sr, k=t/dur;
        var ph=_c*(Math.exp(k*_lr)-1);
        d[i]=Math.sin(ph)*0.35*Math.min(1,t*4)*Math.min(1,(dur-t)*2);
      }
      _d0=d;
    }
  }
  return buf;
}
function stopBuffer(){
  if (bufSrc){ try{ bufSrc.onended=null; bufSrc.stop(); }catch(e){} bufSrc=null; }
  bufPlaying=false;
}
var _srcKindEl = $("srcKind"), _trackNameEl = $("trackName");
function playBuffer(buf, kind, loop){
  stopBuffer();
  bufSrc = AC.createBufferSource();
  bufSrc.buffer = buf; bufSrc.loop = !!loop;
  bufSrc.connect(inputBus);
  bufSrc.onended = function(){ if (bufKind===kind){ bufPlaying=false; bufKind=null; syncPlayBtn(); } };
  bufSrc.start();
  bufPlaying = true; bufKind = kind;
  fileDur = buf.duration;
  _srcKindEl.textContent = kind==="pink" ? "demo · pink noise (loop)" : "demo · quét sin log (8 giây)";
  _trackNameEl.innerHTML = kind==="pink"
    ? "<b>Pink noise tích hợp</b> — băng rộng, thay đổi gain bass/treble nghe rõ nhất."
    : "<b>Quét sin logarit 20 Hz → 20 kHz</b> trong 8 giây — nghe đáp tuyến trượt theo tần số.";
  syncPlayBtn();
}

var sourceKind = null;
$("fileInput").addEventListener("change", function(){ tpHandleFiles(this.files, { playNew:true }); this.value=""; });
$("btnDemo").addEventListener("click", async function(){
  var ok = await initEngine(); if (!ok) return;
  if (typeof tpStopBufferTrack==="function") tpStopBufferTrack();
  if (typeof sysStop==="function") sysStop();
  if (typeof micStop==="function") micStop();
  _audioElPlay.pause(); sourceKind="pink"; tpMode=null;
  playBuffer(makePinkBuffer(), "pink", true);
});
$("btnSweep").addEventListener("click", async function(){
  var ok = await initEngine(); if (!ok) return;
  if (typeof tpStopBufferTrack==="function") tpStopBufferTrack();
  if (typeof sysStop==="function") sysStop();
  if (typeof micStop==="function") micStop();
  _audioElPlay.pause(); sourceKind="sweep"; tpMode=null;
  playBuffer(makeSweepBuffer(), "sweep", false);
});
var _btnPlayEl = $("btnPlay"), _tDurEl = $("tDur"), _audioElPlay = $("audioEl");
function isPlaying(){
  if (sourceKind==="sys") return (typeof sysPlaying!=="undefined") ? sysPlaying : false;
  if (sourceKind==="file") return (typeof tpMode!=="undefined" && tpMode==="buffer") ? tpIsPlaying() : !_audioElPlay.paused;
  return bufPlaying;
}
function syncPlayBtn(){
  _btnPlayEl.textContent = isPlaying() ? "⏸ Tạm dừng" : "▶ Phát";
  if (sourceKind==="file") _tDurEl.textContent = fmtTime((typeof tpMode!=="undefined" && tpMode==="buffer") ? tpDurCurrent() : (_audioElPlay.duration||0));
  else if (bufKind) _tDurEl.textContent = fmtTime(fileDur);
}
_btnPlayEl.addEventListener("click", async function(){
  var ok = await initEngine(); if (!ok) return;
  if (AC.state==="suspended") await AC.resume();
  var el = _audioElPlay;
  if (sourceKind==="sys"){ await sysToggle(); syncPlayBtn(); return; }
  if (sourceKind==="mic"){ if (typeof micStop==="function") micStop(false); syncPlayBtn(); return; }
  if (sourceKind==="file"){
    if (typeof tpMode!=="undefined" && tpMode==="buffer") tpToggleBuffer();
    else if (el.paused) el.play(); else el.pause();
  } else if (sourceKind==="pink"){
    if (bufPlaying) stopBuffer(); else playBuffer(makePinkBuffer(), "pink", true);
  } else if (sourceKind==="sweep"){
    if (bufPlaying) stopBuffer(); else playBuffer(makeSweepBuffer(), "sweep", false);
  } else {
    sourceKind="pink"; playBuffer(makePinkBuffer(), "pink", true);
  }
  syncPlayBtn();
});
var _audioElReg = _audioElPlay; _audioElReg.addEventListener("play", syncPlayBtn); _audioElReg.addEventListener("pause", syncPlayBtn);
var _seekEl = $("seek"); _seekEl.addEventListener("input", function(){
  if (sourceKind==="file" && typeof tpMode!=="undefined" && tpMode==="buffer" && tpIndex>=0) tpSeekBuffer(this.value/1000*tpDurCurrent());
  else if (sourceKind==="file" && fileDur) _audioElPlay.currentTime = this.value/1000*fileDur;
});
_volInitEl.addEventListener("input", function(){ if (masterGain) masterGain.gain.value = this.value/100; });
var _tCurEl = $("tCur"), _audioElTick = _audioElPlay;
setInterval(function(){
  if (sourceKind==="file" && typeof tpMode!=="undefined" && tpMode==="buffer" && tpIndex>=0){
    var pos = tpBufPos(), dur = tpDurCurrent();
    _tCurEl.textContent = fmtTime(pos);
    if (dur) _seekEl.value = Math.round(pos/dur*1000);
  } else if (sourceKind==="file"){
    var el=_audioElTick;
    _tCurEl.textContent = fmtTime(el.currentTime);
    if (el.duration) _seekEl.value = Math.round(el.currentTime/el.duration*1000);
    if (tpAB.loop && tpAB.a!==null && tpAB.b!==null && el.currentTime>=tpAB.b) el.currentTime = tpAB.a;
  } else if (bufPlaying && bufKind==="sweep"){

  }
}, 250);

var tpTracks=[], tpIndex=-1, tpMode=null;
var tpAB={a:null,b:null,loop:false};
var tpBuf=null, tpBufToken=0, tpPausedPos=0, tpBufPlaying=false;
var tpElUrl=null;
function tpRevokeElUrl(){ if(tpElUrl){ try{ URL.revokeObjectURL(tpElUrl); }catch(e){} tpElUrl=null; } }
function tpGuessFormat(name, mime){
  var n = String(name||""), m;
  if (typeof mime !== "string" && mime) m = String(mime||"").toLowerCase();
  var ext = "";
  if (n.length > 16){ var _d = n.lastIndexOf("."); if (_d>=0) ext = n.slice(_d+1).toLowerCase(); }
  else { var _nl = n.toLowerCase(); var _d2 = _nl.lastIndexOf("."); if (_d2>=0) ext = _nl.slice(_d2+1); }
  if (ext==="wav" || ext==="wave") return "WAV";
  if (ext==="flac") return "FLAC";
  if (ext==="mp3") return "MP3";
  if (ext==="m4a" || ext==="aac") return "AAC";
  if (ext==="ogg" || ext==="oga") return "OGG";
  if (ext==="opus") return "Opus";
  if (m === undefined) m = String(mime||"").toLowerCase();
  if (m==="audio/wav" || m==="audio/x-wav") return "WAV";
  if (m==="audio/flac" || m==="audio/x-flac") return "FLAC";
  if (m==="audio/mpeg") return "MP3";
  if (m==="audio/mp4" || m==="audio/aac") return "AAC";
  if (m==="audio/ogg") return "OGG";
  return "Âm thanh";
}
function tpClampAB(a, b, dur){
  if (typeof a!=="number" || typeof b!=="number" || typeof dur!=="number" || !isFinite(a) || !isFinite(b) || !isFinite(dur) || dur<=0) return { valid:false };
  a = Math.max(0, Math.min(dur, a)); b = Math.max(0, Math.min(dur, b));
  if (!(b>a)) return { valid:false };
  return { valid:true, a:a, b:b };
}
function tpWrapPos(raw, a, b){
  if (typeof raw!=="number" || typeof a!=="number" || typeof b!=="number" || !isFinite(raw) || !isFinite(a) || !isFinite(b) || !(b>a)) return raw;
  if (raw<b) return raw;
  return a + (raw-a)%(b-a);
}
function tpNextIndex(i, n){ if (typeof n!=="number" || !isFinite(n) || n<=0) return -1; if (typeof i!=="number" || !isFinite(i) || i<0) return 0; return (i+1)%n; }
function tpPrevIndex(i, n){ if (typeof n!=="number" || !isFinite(n) || n<=0) return -1; if (typeof i!=="number" || !isFinite(i) || i<0) return 0; return (i-1+n)%n; }
function tpDurCurrent(){
  if (tpIndex>=0 && tpTracks[tpIndex] && isFinite(tpTracks[tpIndex].dur) && tpTracks[tpIndex].dur>0) return tpTracks[tpIndex].dur;
  return fileDur||0;
}
function tpBufPos(){
  if (!tpBuf || !tpBufPlaying) return tpPausedPos;
  var raw = tpBuf.offset + (AC.currentTime - tpBuf.ctx);
  if (tpAB.loop){ var c = tpClampAB(tpAB.a, tpAB.b, tpDurCurrent()); if (c.valid) raw = tpWrapPos(raw, c.a, c.b); }
  return Math.min(raw, tpDurCurrent());
}
function tpIsPlaying(){ return tpBufPlaying; }
function tpStopBufferTrack(){
  if (tpBuf && tpBuf.src){ try{ tpBuf.src.onended=null; tpBuf.src.stop(); }catch(e){} }
  tpBuf=null; tpBufPlaying=false; tpBufToken++;
}
var _tpInfoEl = $("tpInfo"), _tpABInfoEl = $("tpABInfo"), _tpLoopEl = $("tpLoop"), _tpListEl = $("tpList");
function tpSetInfo(msg){ var el=_tpInfoEl; if (el) el.textContent = msg; }
function tpRenderAB(){
  var el=_tpABInfoEl; if (!el) return;
  var c = tpClampAB(tpAB.a, tpAB.b, tpDurCurrent());
  el.textContent = c.valid
    ? ("A–B: " + fmtTime(c.a) + " – " + fmtTime(c.b) + " · Loop " + (tpAB.loop ? "BẬT" : "TẮT"))
    : (tpAB.a!==null ? ("A–B: A=" + fmtTime(tpAB.a) + " (chưa có B hợp lệ)") : "A–B: chưa đặt");
  var lb=_tpLoopEl; if (lb){ lb.textContent = "Loop A–B: " + (tpAB.loop ? "Bật" : "Tắt"); lb.className = tpAB.loop ? "btn small tog on" : "btn small tog"; }
}
function tpRenderList(){
  var box=_tpListEl; if (!box) return;
  box.innerHTML="";
  for (var i=0;i<tpTracks.length;i++){
    (function(idx){
      var t=tpTracks[idx], b=document.createElement("button");
      b.className = "btn small"; b.textContent = (idx===tpIndex ? "▶ " : "") + (idx+1) + ". " + t.name + " · " + t.format + (t.decoded ? " · giải mã " + t.sr + " Hz/" + t.ch + "ch" : (t.dur ? "" : " · chờ giải mã"));
      if (idx===tpIndex) b.style.borderColor = "#e8b84b";
      b.addEventListener("click", function(){ tpPlayTrack(idx, 0, true); });
      box.appendChild(b);
    })(i);
  }
}
function tpStartBufferAt(offset){
  var t = tpTracks[tpIndex]; if (!t || !t.buffer || !AC) return;
  tpStopBufferTrack();
  var dur = tpDurCurrent();
  if (!isFinite(offset) || offset<0) offset=0; if (offset>dur) offset=dur;
  var c = tpClampAB(tpAB.a, tpAB.b, dur);
  if (tpAB.loop && c.valid && offset>=c.b) offset = c.a;
  var src = AC.createBufferSource(); src.buffer = t.buffer;
  if (tpAB.loop && c.valid){ src.loop=true; src.loopStart=c.a; src.loopEnd=c.b; }
  src.connect(inputBus);
  var tok = ++tpBufToken;
  src.onended = function(){
    if (tok!==tpBufToken) return;
    tpBufPlaying=false; tpBuf=null;
    if (tpAB.loop) return;
    tpNextTrack();
  };
  tpBuf = { src:src, offset:offset, ctx:AC.currentTime }; tpBufPlaying=true; tpPausedPos=offset;
  src.start(0, offset);
  tpRenderList(); syncPlayBtn();
}
function tpPlayElementTrack(t){

  if (!t || !t.file) return;
  tpStopBufferTrack(); stopBuffer();
  var el=_audioElPlay;
  if (!el) return;
  tpRevokeElUrl();
  tpElUrl = URL.createObjectURL(t.file);
  el.src = tpElUrl;
  el.onloadedmetadata = function(){ t.dur = el.duration; fileDur = el.duration; _tDurEl.textContent = fmtTime(fileDur); tpRenderList(); };
  el.onended = function(){ if (!tpAB.loop) tpNextTrack(); else syncPlayBtn(); };
  var _p = el.play();
  if (_p && typeof _p.catch === "function") _p.catch(function(){});
  tpMode="element"; syncPlayBtn();
}
function tpPlayTrack(i, offset, autoplay){
  if (i<0 || i>=tpTracks.length) return;
  if (typeof sysStop==="function") sysStop();
  if (typeof micStop==="function") micStop();
  tpIndex=i; var t=tpTracks[i];
  stopBuffer(); _audioElPlay.pause(); sourceKind="file";
  _srcKindEl.textContent = "file local · " + t.format;
  var _tn = String(t.name); _trackNameEl.innerHTML = "<b>"+(_tn.indexOf("<")<0?_tn:_tn.replace(/</g,"&lt;"))+"</b> · "+(t.size/1048576).toFixed(1)+" MB · "+t.format+" — phát qua engine DSP theo thời gian thực.";
  if (t.buffer){
    tpMode="buffer"; tpPausedPos = offset||0; fileDur = t.dur||0;
    if (autoplay!==false) tpStartBufferAt(offset||0); else { tpBuf=null; tpBufPlaying=false; }
    tpSetInfo(t.format + " · đã giải mã " + t.sr + " Hz · " + t.ch + " kênh · " + fmtTime(t.dur) + " · đường AudioBuffer (seek + Loop A–B chính xác)");
  } else {
    tpMode="element"; fileDur = t.dur||0;
    tpSetInfo(t.format + " · đang chờ giải mã — phát tạm bằng đường <audio> (seek + Loop A–B bằng tua lại); khi giải mã xong, bài sẽ dùng đường AudioBuffer ở lần phát sau");
    if (autoplay!==false) tpPlayElementTrack(t);
  }
  tpRenderList(); tpRenderAB(); syncPlayBtn();
}
function tpNextTrack(){ if (!tpTracks.length) return; tpPlayTrack(tpNextIndex(tpIndex, tpTracks.length), 0, true); }
function tpPrevTrack(){ if (!tpTracks.length) return; tpPlayTrack(tpPrevIndex(tpIndex, tpTracks.length), 0, true); }
function tpToggleBuffer(){
  if (tpBufPlaying){
    tpPausedPos = tpBufPos(); tpStopBufferTrack(); syncPlayBtn();
  } else if (tpIndex>=0 && tpTracks[tpIndex] && tpTracks[tpIndex].buffer){
    tpStartBufferAt(tpPausedPos);
  }
  syncPlayBtn();
}
function tpSeekBuffer(t){
  var dur = tpDurCurrent(); if (!isFinite(t) || t<0) t=0; if (t>dur) t=dur;
  if (tpBufPlaying) tpStartBufferAt(t);
  else { tpPausedPos=t; _tCurEl.textContent = fmtTime(t); if (dur) _seekEl.value = Math.round(t/dur*1000); }
  syncPlayBtn();
}
function tpCurrentPos(){
  if (sourceKind==="file" && tpMode==="buffer") return tpBufPos();
  if (sourceKind==="file") return _audioElPlay.currentTime||0;
  return 0;
}
async function tpDecodeTrack(tr, idx){
  if (!AC || !tr.file) return false;
  try{
    var ab = await tr.file.arrayBuffer();
    var buf = await AC.decodeAudioData(ab);
    tr.buffer=buf; tr.decoded=true; tr.dur=buf.duration; tr.sr=buf.sampleRate; tr.ch=buf.numberOfChannels;
    if (idx===tpIndex){ fileDur=buf.duration; _tDurEl.textContent = fmtTime(fileDur); tpSetInfo(tr.format + " · đã giải mã " + tr.sr + " Hz · " + tr.ch + " kênh · " + fmtTime(tr.dur) + " · đường AudioBuffer (seek + Loop A–B chính xác)"); }
    tpRenderList(); return true;
  }catch(e){
    tr.decoded=false;
    if (idx===tpIndex && tpMode==="element") tpSetInfo(tr.format + " · trình duyệt không giải mã được bằng decodeAudioData — đang phát bằng đường <audio> (vẫn qua engine DSP)");
    tpRenderList(); return false;
  }
}
async function tpHandleFiles(fileList, opts){
  if (!fileList || !fileList.length) return;
  var ok = await initEngine(); if (!ok) return;
  var playNew = !!(opts && opts.playNew);
  var firstNew = tpTracks.length, added = 0;
  var _fln = fileList.length;
  var list = (typeof _fln === "number" && _fln >= 0 && _fln <= 16777216 && Math.floor(_fln) === _fln) ? new Array(_fln) : [];
  for (var k=0;k<fileList.length;k++) list[k] = fileList[k];
  if (list.length !== k) list.length = k;
  for (var j=0;j<list.length;j++){
    var f=list[j];
    var tr={ name:f.name, size:f.size, file:f, buffer:null, decoded:false, format:tpGuessFormat(f.name, f.type), dur:0, sr:0, ch:0 };
    tpTracks.push(tr); added++;
  }
  tpRenderList();
  if (playNew || tpIndex<0){
    await tpDecodeTrack(tpTracks[firstNew], firstNew);
    tpPlayTrack(firstNew, 0, true);
    for (var m=firstNew+1;m<tpTracks.length;m++) tpDecodeTrack(tpTracks[m], m);
  } else {
    for (var m2=firstNew;m2<tpTracks.length;m2++) tpDecodeTrack(tpTracks[m2], m2);
  }
}
$("tpPrev").addEventListener("click", function(){ tpPrevTrack(); });
$("tpNext").addEventListener("click", function(){ tpNextTrack(); });
$("tpSetA").addEventListener("click", function(){
  if (tpIndex<0){ tpSetInfo("Chưa có bài nào — chọn file trước rồi mới đặt điểm A."); return; }
  tpAB.a = tpCurrentPos();
  if (tpAB.b!==null && tpAB.b<=tpAB.a) tpAB.b=null;
  if (tpMode==="buffer" && tpBufPlaying) tpStartBufferAt(tpBufPos());
  tpRenderAB();
});
$("tpSetB").addEventListener("click", function(){
  if (tpIndex<0){ tpSetInfo("Chưa có bài nào — chọn file trước rồi mới đặt điểm B."); return; }
  if (tpAB.a===null){ tpSetInfo("Đặt điểm A trước rồi mới đặt điểm B."); return; }
  var pos = tpCurrentPos(), c = tpClampAB(tpAB.a, pos, tpDurCurrent());
  if (!c.valid){ tpSetInfo("Điểm B phải sau điểm A — vị trí hiện tại không hợp lệ, giữ nguyên A."); return; }
  tpAB.b = pos;
  if (tpMode==="buffer" && tpBufPlaying) tpStartBufferAt(tpBufPos());
  tpRenderAB();
});
_tpLoopEl.addEventListener("click", function(){
  tpAB.loop = !tpAB.loop;
  if (tpMode==="buffer" && tpBufPlaying) tpStartBufferAt(tpBufPos());
  tpRenderAB();
});
$("tpClearAB").addEventListener("click", function(){
  var wasLoop = tpAB.loop; tpAB.a=null; tpAB.b=null; tpAB.loop=false;
  if (wasLoop && tpMode==="buffer" && tpBufPlaying) tpStartBufferAt(tpBufPos());
  tpRenderAB();
});
var _tpPanelEl = $("tpPanel"); _tpPanelEl.addEventListener("dragover", function(e){ e.preventDefault(); });
_tpPanelEl.addEventListener("drop", function(e){
  e.preventDefault();
  if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) tpHandleFiles(e.dataTransfer.files, { playNew: tpTracks.length===0 });
});
function tpSelfCheck(){
  var pass=0, total=0;
  function ck(cond){ total++; if (cond) pass++; }
  ck(tpGuessFormat("song.flac","")==="FLAC");
  ck(tpGuessFormat("A.MP3","")==="MP3");
  ck(tpGuessFormat("x.wav","")==="WAV");
  ck(tpGuessFormat("x.m4a","")==="AAC");
  ck(tpGuessFormat("noext","audio/mpeg")==="MP3");
  ck(tpGuessFormat("noext","")==="Âm thanh");
  var c1=tpClampAB(10,50,120); ck(c1.valid && c1.a===10 && c1.b===50);
  var c2=tpClampAB(-5,200,120); ck(c2.valid && c2.a===0 && c2.b===120);
  ck(!tpClampAB(50,50,120).valid);
  ck(!tpClampAB(80,30,120).valid);
  ck(!tpClampAB(NaN,50,120).valid);
  ck(!tpClampAB(10,50,0).valid);
  ck(tpWrapPos(130,10,50)===10);
  ck(tpWrapPos(49,10,50)===49);
  ck(tpWrapPos(50,10,50)===10);
  ck(tpWrapPos(5,10,50)===5);
  ck(tpNextIndex(2,3)===0);
  ck(tpNextIndex(0,1)===0);
  ck(tpNextIndex(-1,0)===-1);
  ck(tpPrevIndex(0,3)===2);
  ck(tpPrevIndex(0,1)===0);
  ck(tpPrevIndex(-1,0)===-1);
  var el=$("tpCheck"); if (el) el.textContent = "PASS " + pass + "/" + total + " — đoán định dạng, kẹp A–B, wrap vị trí loop, chỉ số playlist";
  return { pass:pass, total:total };
}
tpSelfCheck();

var sysStream=null, sysSrc=null, sysPlaying=false;
function sysHasAudioTrack(kinds){
  if (!Array.isArray(kinds) || !kinds.length) return false;
  for (var i=0;i<kinds.length;i++) if (kinds[i]==="audio") return true;
  return false;
}
function sysCountAudioTracks(kinds){
  var n=0; if (!Array.isArray(kinds)) return 0;
  for (var i=0;i<kinds.length;i++) if (kinds[i]==="audio") n++;
  return n;
}
var _sysInfoEl = $("sysInfo"), _micInfoEl = $("micInfo"), _micResultEl = $("micResult");
function sysSetInfo(msg){ var el=_sysInfoEl; if (el) el.textContent = msg; }
function sysStop(){
  if (sysSrc){ try{ sysSrc.disconnect(); }catch(e){} sysSrc=null; }
  if (sysStream){ var tr=sysStream.getTracks(); for (var i=0;i<tr.length;i++){ try{ tr[i].stop(); }catch(e){} } sysStream=null; }
  if (sysPlaying || sourceKind==="sys"){ sysPlaying=false; if (sourceKind==="sys") sourceKind=null; syncPlayBtn(); }
  sysSetInfo("Đã dừng âm thanh hệ thống.");
}
function sysOnEnded(){
  sysSrc=null; sysStream=null; sysPlaying=false;
  if (sourceKind==="sys") sourceKind=null;
  sysSetInfo("Trình duyệt đã dừng chia sẻ — nguồn hệ thống đã ngắt.");
  syncPlayBtn();
}
async function sysStart(){
  if (typeof navigator==="undefined" || !navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia){
    sysSetInfo("Trình duyệt này không hỗ trợ getDisplayMedia — dùng Chrome trên máy tính để lấy âm thanh hệ thống/tab.");
    return false;
  }
  var ok = await initEngine(); if (!ok) return false;
  if (typeof tpStopBufferTrack==="function") tpStopBufferTrack();
  if (typeof micStop==="function") micStop();
  stopBuffer(); _audioElPlay.pause();
  try{
    var stream = await navigator.mediaDevices.getDisplayMedia({ video:true, audio:true });
    var audioTracks = stream.getAudioTracks();
    if (!audioTracks || !audioTracks.length){
      var all = stream.getTracks(); for (var i=0;i<all.length;i++){ try{ all[i].stop(); }catch(e){} }
      sysSetInfo("Luồng chia sẻ không có track âm thanh — khi chọn, nhớ tick “Chia sẻ âm thanh” (tab audio / system audio tuỳ trình duyệt).");
      return false;
    }
    sysStream=stream;
    sysSrc=AC.createMediaStreamSource(stream);
    sysSrc.connect(inputBus);
    sysPlaying=true; sourceKind="sys";
    _srcKindEl.textContent = "âm thanh hệ thống (getDisplayMedia)";
    _trackNameEl.innerHTML = "<b>Âm thanh hệ thống / tab đang chia sẻ</b> — chạy qua engine DSP theo thời gian thực (video của luồng chia sẻ không hiển thị).";
    var at = audioTracks[0];
    if (at && at.addEventListener) at.addEventListener("ended", sysOnEnded);
    sysSetInfo("Đang nhận âm thanh hệ thống · " + audioTracks.length + " track âm thanh · qua engine DSP.");
    syncPlayBtn(); return true;
  }catch(e){
    if (e && e.name==="NotAllowedError") sysSetInfo("Bạn đã huỷ hộp thoại chia sẻ — nguồn hệ thống chưa kết nối.");
    else sysSetInfo("Không lấy được âm thanh hệ thống (" + (e && e.message ? e.message : "lỗi không rõ") + ").");
    return false;
  }
}
async function sysToggle(){ if (sysPlaying) sysStop(); else await sysStart(); }
$("sysAudioBtn").addEventListener("click", function(){ sysToggle(); });
function sysSelfCheck(){
  var pass=0, total=0;
  function ck(cond){ total++; if (cond) pass++; }
  ck(sysHasAudioTrack(["video","audio"])===true);
  ck(sysHasAudioTrack(["video"])===false);
  ck(sysHasAudioTrack([])===false);
  ck(sysHasAudioTrack(null)===false);
  ck(sysCountAudioTracks(["audio","video","audio"])===2);
  ck(sysCountAudioTracks([])===0);
  var sup = (typeof navigator!=="undefined" && navigator.mediaDevices && !!navigator.mediaDevices.getDisplayMedia);
  sysSetInfo("Chưa kết nối · Tự kiểm: PASS " + pass + "/" + total + " · getDisplayMedia " + (sup ? "được hỗ trợ trong trình duyệt này" : "không được hỗ trợ trong trình duyệt này") + " · bấm nút để chọn tab/cửa sổ và tick chia sẻ âm thanh.");
  return { pass:pass, total:total, supported:sup };
}
sysSelfCheck();

var micStream=null, micSrc=null, micAnalyser=null, micSweepSrc=null, micTimer=null;
var _micFd=null, _micTd=null;
var micMeasuring=false, micMeasured=[], micSweepDur=8, micStartCtx=0, micSweepBuf=null;
var micTargets=[20,25,31,40,50,63,80,100,125,160,200,250,315,400,500,630,800,1000,1250,1600,2000,2500,3150,4000,5000,6300,8000,10000,12500,16000,20000];
function micSweepFreq(t, dur, f0, f1){
  if (typeof t!=="number" || !isFinite(t) || t<0) t=0; if (typeof dur!=="number" || !isFinite(dur) || dur<=0) dur=8;
  if (typeof f0!=="number" || !isFinite(f0) || f0<=0) f0=20; if (typeof f1!=="number" || !isFinite(f1) || f1<=f0) f1=20000;
  if (!(t/dur>0)) return f0;
  if (t>=dur) return f1;
  var _r=f1/f0, _v=f0*Math.exp((t/dur)*Math.log(_r));
  if (isFinite(_r) && isFinite(_v)) return _v;
  return Math.exp(Math.log(f0)+(t/dur)*(Math.log(f1)-Math.log(f0)));
}
function micBinForFreq(freq, fftSize, sampleRate){
  if (typeof freq!=="number" || !isFinite(freq) || freq<0) freq=0;
  if (typeof fftSize!=="number" || !isFinite(fftSize) || fftSize<2 || fftSize>1048576 || fftSize%1!==0) fftSize=2048;
  if (typeof sampleRate!=="number" || !isFinite(sampleRate) || sampleRate<=0) sampleRate=48000;
  var bin=Math.round(freq*fftSize/sampleRate);
  var max=Math.floor(fftSize/2)-1;
  if (bin<0) bin=0; if (bin>max) bin=max;
  return bin;
}
function micRmsDb(samples){
  if (!samples || !samples.length) return -100;
  var sum=0, mx=0; for (var i=0;i<samples.length;i++){ var _s=samples[i]; if (typeof _s!=="number" || !isFinite(_s)) return -100; var v=(_s-128)/128; sum+=v*v; var av=Math.abs(v); if (av>mx) mx=av; }
  var rms=Math.sqrt(sum/samples.length);
  if (isFinite(rms) && rms>0){ var db=8.685889638065035*Math.log(rms); return db<-100 ? -100 : db; }
  if (!(mx>0) || !isFinite(mx)) return -100;
  var ss=0; for (var j=0;j<samples.length;j++){ var w=((samples[j]-128)/128)/mx; ss+=w*w; }
  var db2=8.685889638065035*(Math.log(mx)+0.5*Math.log(ss/samples.length)); return db2<-100 ? -100 : db2;
}
function micDbRel(points){
  if (!points || typeof points.length !== "number" || !isFinite(points.length) || points.length < 0 || points.length % 1 !== 0) return [];
  var ref=null, best=1e9;
  for (var i=0;i<points.length;i++){
    var _p=points[i];
    if (!_p || typeof _p.db !== "number" || !isFinite(_p.db) || typeof _p.f !== "number" || !isFinite(_p.f) || _p.f <= 0) continue;
    var d=Math.abs(Math.log(_p.f/1000));
    if (d<best){ best=d; ref=_p.db; }
  }
  var out=new Array(points.length);
  for (var j=0;j<points.length;j++){ var _q=points[j]; out[j]={ f:_q ? _q.f : undefined, db:_q ? _q.db : undefined, rel:(ref===null || !_q || typeof _q.db !== "number" || !isFinite(_q.db) || typeof _q.f !== "number" || !isFinite(_q.f) || _q.f <= 0) ? null : _q.db-ref }; }
  return out;
}
function micSetInfo(msg){ var el=_micInfoEl; if (el) el.textContent = msg; }
function micRenderResult(){
  var el=_micResultEl; if (!el) return;
  if (!micMeasured.length){ el.textContent="—"; return; }
  var rel=micDbRel(micMeasured), parts="";
  for (var i=0;i<rel.length;i++){
    if (rel[i].rel===null) continue;
    parts += (parts ? " · " : "") + ((rel[i].f>=1000 ? (rel[i].f/1000)+" kHz" : rel[i].f+" Hz") + ": " + (rel[i].rel>=0 ? "+" : "") + rel[i].rel.toFixed(1) + " dB");
  }
  el.textContent = parts + (micMeasured.length<micTargets.length ? " (chỉ bắt được " + micMeasured.length + "/" + micTargets.length + " điểm)" : "");
}
function micSave(){
  try{ if (typeof localStorage!=="undefined") localStorage.setItem("webAutoEq.mic.v1", JSON.stringify(micMeasured)); }catch(e){}
}
function micLoad(){
  try{
    if (typeof localStorage==="undefined") return;
    var raw=localStorage.getItem("webAutoEq.mic.v1"); if (!raw) return;
    var arr=JSON.parse(raw);
    if (!arr || !arr.length) return;

    var good=[];
    for (var i=0;i<arr.length;i++){
      var it=arr[i]; if (!it || typeof it!=="object") continue;
      var fv=parseFloat(it.f), dv=parseFloat(it.db);
      if (!isFinite(fv) || !isFinite(dv)) continue;
      if (fv<20 || fv>20000 || dv<-200 || dv>50) continue;
      good.push({ f:fv, db:dv });
    }
    if (!good.length){ micSetInfo("Dữ liệu đo mic đã lưu không hợp lệ — đã bỏ qua, bấm nút đo để đo lại."); return; }
    micMeasured=good; micRenderResult();
    micSetInfo("Đã khôi phục kết quả đo lần trước (" + good.length + " điểm" + (good.length<arr.length ? ", đã bỏ " + (arr.length-good.length) + " điểm hỏng" : "") + ") — bấm nút đo để đo lại.");
  }catch(e){}
}
function micCaptureUpTo(freqNow){
  if (!micAnalyser || !micSweepBuf) return;
  var _nFd=micAnalyser.frequencyBinCount;
  if (!_micFd || _micFd.length!==_nFd) _micFd=new Float32Array(_nFd);
  var freqData=_micFd;
  try{ micAnalyser.getFloatFrequencyData(freqData); }catch(e){ return; }
  var _micDoneSorted = null;
  for (var i=0;i<micTargets.length;i++){
    var f=micTargets[i], done=false;
    if (_micDoneSorted === null){
      _micDoneSorted = true;
      for (var _di=0;_di<micMeasured.length;_di++){ var _de=micMeasured[_di]; if (!_de || typeof _de.f !== "number" || _de.f !== _de.f || (_di>0 && micMeasured[_di-1].f > _de.f)){ _micDoneSorted=false; break; } }
    }
    if (_micDoneSorted && typeof f === "number"){
      for (var j=0;j<micMeasured.length;j++){ var _mf=micMeasured[j].f; if (_mf===f){ done=true; break; } if (_mf>f) break; }
    } else for (var j=0;j<micMeasured.length;j++) if (micMeasured[j].f===f) done=true;
    if (done || f>freqNow) continue;
    var bin=micBinForFreq(f, micAnalyser.fftSize, displayFs||48000);
    var v=freqData[bin];
    if (isFinite(v)){ var _lastF = (_micDoneSorted && micMeasured.length) ? micMeasured[micMeasured.length-1].f : null; micMeasured.push({ f:f, db:v }); if (_micDoneSorted && _lastF !== null && _lastF > f) _micDoneSorted=false; }
  }
  var _micSorted = true;
  for (var _mi = 1; _mi < micMeasured.length; _mi++){ var _mp = micMeasured[_mi-1], _me = micMeasured[_mi]; if (!_mp || !_me || typeof _mp.f !== "number" || typeof _me.f !== "number" || _mp.f - _me.f > 0 || _mp.f !== _mp.f || _me.f !== _me.f){ _micSorted = false; break; } }
  if (!_micSorted) micMeasured.sort(function(a,b){ return a.f-b.f; });
}
function micStop(finished){
  if (micTimer){ clearInterval(micTimer); micTimer=null; }
  if (micSweepSrc){ try{ micSweepSrc.onended=null; micSweepSrc.stop(); }catch(e){} micSweepSrc=null; }
  if (micSrc){ try{ micSrc.disconnect(); }catch(e){} micSrc=null; }
  if (micStream){ var tr=micStream.getTracks(); for (var i=0;i<tr.length;i++){ try{ tr[i].stop(); }catch(e){} } micStream=null; }
  var was=micMeasuring; micMeasuring=false;
  if (was){
    if (finished) micCaptureUpTo(20000);
    micRenderResult(); micSave();
    micSetInfo(finished ? ("Đo xong — bắt được " + micMeasured.length + "/" + micTargets.length + " điểm, đã chuẩn hoá về 0 dB tại 1 kHz (điểm gần 1 kHz nhất nếu thiếu đúng 1 kHz).") : ("Đã dừng đo giữa chừng — giữ " + micMeasured.length + " điểm đã bắt được."));
    syncPlayBtn();
  }
}
async function micStart(){
  if (micMeasuring){ micStop(false); return false; }
  if (typeof navigator==="undefined" || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){
    micSetInfo("Trình duyệt này không hỗ trợ getUserMedia — không đo được bằng microphone.");
    return false;
  }
  var ok = await initEngine(); if (!ok) return false;
  if (typeof tpStopBufferTrack==="function") tpStopBufferTrack();
  if (typeof sysStop==="function") sysStop();
  stopBuffer(); _audioElPlay.pause();
  try{
    var stream = await navigator.mediaDevices.getUserMedia({ audio:{ echoCancellation:false, noiseSuppression:false, autoGainControl:false }, video:false });
    micStream=stream;
    micAnalyser=AC.createAnalyser(); micAnalyser.fftSize=2048; micAnalyser.smoothingTimeConstant=0.3;
    micSrc=AC.createMediaStreamSource(stream); micSrc.connect(micAnalyser);
    micMeasured=[]; micMeasuring=true; sourceKind="mic";
    _srcKindEl.textContent = "đo bằng microphone";
    _trackNameEl.innerHTML = "<b>Đang đo đáp tuyến bằng microphone</b> — sweep 20 Hz → 20 kHz phát thẳng ra loa (không qua EQ), microphone thu và bắt điểm theo tần số quét.";
    micSweepBuf = (typeof makeSweepBuffer==="function") ? makeSweepBuffer() : null;
    if (!micSweepBuf){ micStop(false); micSetInfo("Không tạo được sweep đo — thử lại."); return false; }
    micSweepSrc=AC.createBufferSource(); micSweepSrc.buffer=micSweepBuf;
    var g=AC.createGain(); g.gain.value=0.35;
    micSweepSrc.connect(g); g.connect(AC.destination);
    micStartCtx=AC.currentTime;
    micSweepSrc.start();
    micSetInfo("Đang đo… 0% · chờ sweep.");
    micTimer=setInterval(function(){
      if (!micMeasuring) return;
      var el=AC.currentTime-micStartCtx;
      var fNow=micSweepFreq(el, micSweepDur, 20, 20000);
      micCaptureUpTo(fNow);
      var _nTd=micAnalyser.fftSize;
      if (!_micTd || _micTd.length!==_nTd) _micTd=new Uint8Array(_nTd);
      var td=_micTd;
      try{ micAnalyser.getByteTimeDomainData(td); }catch(e){ td.fill(0); }
      var lvl=micRmsDb(td);
      micSetInfo("Đang đo… " + Math.min(100, Math.round(el/micSweepDur*100)) + "% · quét tới " + (fNow>=1000 ? (fNow/1000).toFixed(1)+" kHz" : Math.round(fNow)+" Hz") + " · mức mic " + lvl.toFixed(0) + " dBFS · đã bắt " + micMeasured.length + "/" + micTargets.length + " điểm.");
      if (el>=micSweepDur+0.3) micStop(true);
    }, 50);
    syncPlayBtn(); return true;
  }catch(e){
    if (e && e.name==="NotAllowedError") micSetInfo("Bạn đã từ chối quyền microphone — đo chưa bắt đầu.");
    else micSetInfo("Không mở được microphone (" + (e && e.message ? e.message : "lỗi không rõ") + ").");
    return false;
  }
}
$("micBtn").addEventListener("click", function(){ if (micMeasuring) micStop(false); else micStart(); });
$("micClearBtn").addEventListener("click", function(){
  micStop(false); micMeasured=[];
  try{ if (typeof localStorage!=="undefined") localStorage.removeItem("webAutoEq.mic.v1"); }catch(e){}
  micRenderResult(); micSetInfo("Đã xoá kết quả đo.");
});
function micSelfCheck(){
  var pass=0, total=0;
  function ck(cond){ total++; if (cond) pass++; }
  ck(micSweepFreq(0,8,20,20000)===20);
  ck(Math.abs(micSweepFreq(8,8,20,20000)-20000)<1e-9);
  ck(Math.abs(micSweepFreq(4,8,20,20000)-632.4555)<0.01);
  ck(micSweepFreq(-1,8,20,20000)===20);
  ck(micSweepFreq(99,8,20,20000)===20000);
  ck(micBinForFreq(1000,2048,48000)===43);
  ck(micBinForFreq(20000,2048,48000)===853);
  ck(micBinForFreq(0,2048,48000)===0);
  ck(micBinForFreq(999999,2048,48000)===1023);
  var rel=micDbRel([{f:100,db:-50},{f:1000,db:-40},{f:10000,db:-45}]);
  ck(rel[0].rel===-10 && rel[1].rel===0 && rel[2].rel===-5);
  ck(micDbRel([{f:100,db:-50}])[0].rel===0);
  var silent=new Uint8Array(1024); silent.fill(128);
  ck(micRmsDb(silent)===-100);
  var loud=new Uint8Array(4); loud[0]=0; loud[1]=255; loud[2]=0; loud[3]=255;
  ck(Math.abs(micRmsDb(loud)-0)<0.05);
  var el=$("micCheck"); if (el) el.textContent = "PASS " + pass + "/" + total + " — ánh xạ sweep, bin analyser, chuẩn hoá 1 kHz, mức RMS";
  return { pass:pass, total:total };
}
micSelfCheck();
micLoad();

var hwTransport=null, hwSimSent=[];
function hwTypeCode(t){
  if (t==="peaking") return 0;
  if (t==="lowshelf") return 1;
  if (t==="highshelf") return 2;
  if (t==="lowpass") return 3;
  if (t==="highpass") return 4;
  if (t==="notch") return 5;
  if (t==="bandpass") return 6;
  return 0;
}
function hwTypeName(c){
  if (c===0) return "peaking";
  if (c===1) return "lowshelf";
  if (c===2) return "highshelf";
  if (c===3) return "lowpass";
  if (c===4) return "highpass";
  if (c===5) return "notch";
  if (c===6) return "bandpass";
  return null;
}
function hwClampInt(v, lo, hi, def){
  if (typeof v!=="number" || typeof lo!=="number" || typeof hi!=="number" || !isFinite(v) || !isFinite(lo) || !isFinite(hi)) return def;
  v=Math.round(v); if (v<lo) return lo; if (v>hi) return hi; return v;
}
function hwBuildFrame(bandList){
  var list = Array.isArray(bandList) ? bandList : [];
  var n = Math.min(list.length, 31);
  var out = new Uint8Array(3 + 8*n + 1);
  out[0]=0xAA; out[1]=0x55; out[2]=n;
  for (var i=0;i<n;i++){
    var b=(list[i] && typeof list[i]==="object") ? list[i] : {};
    var freq=hwClampInt(b.freq, 20, 20000, 1000);
    var gain=hwClampInt((typeof b.gain==="number" && isFinite(b.gain) ? b.gain : 0)*100, -3000, 3000, 0);
    var q=hwClampInt((typeof b.q==="number" && isFinite(b.q) ? b.q : 1)*100, 10, 2000, 100);
    var o=3+8*i;
    out[o]=freq&0xFF; out[o+1]=(freq>>8)&0xFF;
    var g=gain<0 ? gain+65536 : gain;
    out[o+2]=g&0xFF; out[o+3]=(g>>8)&0xFF;
    out[o+4]=q&0xFF; out[o+5]=(q>>8)&0xFF;
    out[o+6]=hwTypeCode(b.type); out[o+7]=b.on===true ? 1 : 0;
  }
  var sum=0; for (var k=0;k<out.length-1;k++) sum=(sum+out[k])&0xFF;
  out[out.length-1]=sum;
  return out;
}
function hwParseFrame(bytes){
  if ((!Array.isArray(bytes) && !(ArrayBuffer.isView(bytes) && !(bytes instanceof DataView))) || bytes.length<4) return null;
  for (var e=0;e<bytes.length;e++) if (!Number.isInteger(bytes[e]) || bytes[e]<0 || bytes[e]>255) return null;
  if (bytes[0]!==0xAA || bytes[1]!==0x55) return null;
  var n=bytes[2];
  if (bytes.length!==3+8*n+1) return null;
  var sum=0; for (var i=0;i<bytes.length-1;i++) sum=(sum+bytes[i])&0xFF;
  if (sum!==bytes[bytes.length-1]) return null;
  var bands=new Array(n);
  for (var j=0;j<n;j++){
    var o=3+8*j;
    var freq=bytes[o]|(bytes[o+1]<<8);
    var gr=bytes[o+2]|(bytes[o+3]<<8); if (gr>=32768) gr-=65536;
    var q=bytes[o+4]|(bytes[o+5]<<8);
    var type=hwTypeName(bytes[o+6]); if (type===null) return null;
    if (bytes[o+7]!==0 && bytes[o+7]!==1) return null;
    bands[j]={ freq:freq, gain:gr/100, q:q/100, type:type, on:bytes[o+7]===1 };
  }
  return bands;
}
function hwCurrentFrame(){ return hwBuildFrame((typeof bands!=="undefined") ? bands : []); }
var _hwInfoEl=$("hwInfo"), _hwCheckEl=$("hwCheck"), _hwUsbBtnEl=$("hwUsbBtn"), _hwSerBtnEl=$("hwSerBtn"), _hwHidBtnEl=$("hwHidBtn"), _hwSimBtnEl=$("hwSimBtn"), _hwSendBtnEl=$("hwSendBtn"), _hwDiscBtnEl=$("hwDiscBtn");
function hwSetInfo(msg){ var el=_hwInfoEl; if (el) el.textContent = msg; }
function hwDisconnect(){
  if (hwTransport && hwTransport.close){ try{ hwTransport.close(); }catch(e){} }
  hwTransport=null; hwSetInfo("Đã ngắt kết nối thiết bị.");
}
async function hwSendCurrent(){
  if (!hwTransport){ hwSetInfo("Chưa kết nối thiết bị — bấm kết nối (USB/Serial/HID) hoặc dùng thiết bị mô phỏng trước."); return false; }
  var frame=hwCurrentFrame();
  var back=hwParseFrame(frame);
  if (!back){ hwSetInfo("Lỗi nội bộ: khung vừa dựng không qua được kiểm tra parse-back — không gửi."); return false; }
  try{
    var ok=await hwTransport.send(frame);
    if (ok) hwSetInfo("Đã gửi " + back.length + " band (" + frame.length + " byte, checksum OK) qua " + hwTransport.label + ".");
    else hwSetInfo("Thiết bị từ chối khung — chưa gửi thành công qua " + hwTransport.label + ".");
    return !!ok;
  }catch(e){
    hwSetInfo("Gửi thất bại qua " + hwTransport.label + " (" + (e && e.message ? e.message : "lỗi không rõ") + ").");
    return false;
  }
}
async function hwConnectUsb(){
  if (typeof navigator==="undefined" || !navigator.usb){ hwSetInfo("Trình duyệt này không hỗ trợ WebUSB — dùng Chrome trên máy tính."); return false; }
  try{
    var dev=await navigator.usb.requestDevice({ filters:[] });
    await dev.open();
    if (dev.configuration===null) await dev.selectConfiguration(1);
    var ep=null, ifaceNum=null;
    var ifaces=dev.configuration.interfaces;
    for (var i=0;i<ifaces.length && !ep;i++){
      var alt=ifaces[i].alternate;
      if (!alt || !alt.endpoints) continue;
      for (var j=0;j<alt.endpoints.length;j++){
        if (alt.endpoints[j].direction==="out"){ ep=alt.endpoints[j].endpointNumber; ifaceNum=ifaces[i].interfaceNumber; break; }
      }
    }
    if (!ep){ hwSetInfo("Thiết bị USB không có endpoint OUT — không gửi được EQ qua USB."); return false; }
    await dev.claimInterface(ifaceNum);
    hwTransport={ kind:"usb", label:"WebUSB (" + (dev.productName||"thiết bị USB") + ")",
      send: async function(frame){ await dev.transferOut(ep, frame); return true; },
      close: function(){ try{ dev.close(); }catch(e){} } };
    hwSetInfo("Đã kết nối WebUSB: " + (dev.productName||"thiết bị USB") + " — bấm “Gửi EQ hiện tại” để đồng bộ.");
    return true;
  }catch(e){
    if (e && e.name==="NotFoundError") hwSetInfo("Bạn đã huỷ hộp thoại chọn thiết bị USB.");
    else hwSetInfo("Không kết nối được WebUSB (" + (e && e.message ? e.message : "lỗi không rõ") + ").");
    return false;
  }
}
async function hwConnectSerial(){
  if (typeof navigator==="undefined" || !navigator.serial){ hwSetInfo("Trình duyệt này không hỗ trợ WebSerial — dùng Chrome trên máy tính."); return false; }
  try{
    var port=await navigator.serial.requestPort();
    await port.open({ baudRate:115200 });
    var writer=port.writable.getWriter();
    hwTransport={ kind:"serial", label:"WebSerial (115200 baud)",
      send: async function(frame){ await writer.write(frame); return true; },
      close: function(){ try{ writer.releaseLock(); }catch(e){} try{ port.close(); }catch(e2){} } };
    hwSetInfo("Đã kết nối WebSerial (115200 baud) — bấm “Gửi EQ hiện tại” để đồng bộ.");
    return true;
  }catch(e){
    if (e && e.name==="NotFoundError") hwSetInfo("Bạn đã huỷ hộp thoại chọn cổng Serial.");
    else hwSetInfo("Không kết nối được WebSerial (" + (e && e.message ? e.message : "lỗi không rõ") + ").");
    return false;
  }
}
async function hwConnectHid(){
  if (typeof navigator==="undefined" || !navigator.hid){ hwSetInfo("Trình duyệt này không hỗ trợ WebHID — dùng Chrome trên máy tính."); return false; }
  try{
    var devs=await navigator.hid.requestDevice({ filters:[] });
    if (!devs || !devs.length){ hwSetInfo("Bạn đã huỷ hộp thoại chọn thiết bị HID."); return false; }
    var dev=devs[0]; await dev.open();
    hwTransport={ kind:"hid", label:"WebHID (" + (dev.productName||"thiết bị HID") + ")",
      send: async function(frame){ await dev.sendReport(0, frame); return true; },
      close: function(){ try{ dev.close(); }catch(e){} } };
    hwSetInfo("Đã kết nối WebHID: " + (dev.productName||"thiết bị HID") + " — bấm “Gửi EQ hiện tại” để đồng bộ (khung dài hơn giới hạn report của thiết bị có thể bị từ chối).");
    return true;
  }catch(e){
    if (e && e.name==="NotFoundError") hwSetInfo("Bạn đã huỷ hộp thoại chọn thiết bị HID.");
    else hwSetInfo("Không kết nối được WebHID (" + (e && e.message ? e.message : "lỗi không rõ") + ").");
    return false;
  }
}
function hwConnectSim(){
  hwSimSent=[];
  hwTransport={ kind:"sim", label:"thiết bị mô phỏng",
    send: async function(frame){ var back=hwParseFrame(frame); if (!back) return false; hwSimSent.push(frame); return true; },
    close: function(){} };
  hwSetInfo("Đã kết nối thiết bị mô phỏng — bấm “Gửi EQ hiện tại” để kiểm tra khung giao thức (không gửi ra phần cứng thật).");
  return true;
}
_hwUsbBtnEl.addEventListener("click", function(){ hwConnectUsb(); });
_hwSerBtnEl.addEventListener("click", function(){ hwConnectSerial(); });
_hwHidBtnEl.addEventListener("click", function(){ hwConnectHid(); });
_hwSimBtnEl.addEventListener("click", function(){ hwConnectSim(); });
_hwSendBtnEl.addEventListener("click", function(){ hwSendCurrent(); });
_hwDiscBtnEl.addEventListener("click", function(){ hwDisconnect(); });
function hwSelfCheck(){
  var pass=0, total=0;
  function ck(cond){ total++; if (cond) pass++; }
  var src=[{freq:31,type:"lowshelf",gain:2.5,q:0.71,on:true},{freq:1000,type:"peaking",gain:-3.25,q:1.41,on:true},{freq:16000,type:"highshelf",gain:0,q:0.71,on:false}];
  var fr=hwBuildFrame(src), back=hwParseFrame(fr);
  ck(!!back && back.length===3);
  ck(back[0].freq===31 && back[0].gain===2.5 && back[0].q===0.71 && back[0].type==="lowshelf" && back[0].on===true);
  ck(back[1].freq===1000 && back[1].gain===-3.25 && back[1].q===1.41 && back[1].type==="peaking");
  ck(back[2].freq===16000 && back[2].gain===0 && back[2].on===false);
  ck(fr[0]===0xAA && fr[1]===0x55 && fr[2]===3);
  ck(fr.length===3+8*3+1);
  var ten=[]; for (var i=0;i<10;i++) ten.push({freq:1000+i,type:"peaking",gain:0,q:1,on:true});
  ck(hwBuildFrame(ten).length===3+8*10+1);
  var edge=hwParseFrame(hwBuildFrame([{freq:999999,type:"peaking",gain:NaN,q:0.001,on:true}]));
  ck(!!edge && edge[0].freq===20000 && edge[0].gain===0 && edge[0].q===0.1);
  ck(hwTypeCode("lowshelf")===1 && hwTypeCode("highshelf")===2 && hwTypeCode("peaking")===0 && hwTypeCode("khong-co")===0);
  var bad=new Uint8Array(fr); bad[5]=(bad[5]+1)&0xFF;
  ck(hwParseFrame(bad)===null);
  ck(hwParseFrame(fr.slice(0, fr.length-1))===null);
  var badH=new Uint8Array(fr); badH[0]=0x00;
  ck(hwParseFrame(badH)===null);
  var badT=new Uint8Array(fr); badT[3+6]=99; var s2=0; for (var k=0;k<badT.length-1;k++) s2=(s2+badT[k])&0xFF; badT[badT.length-1]=s2;
  ck(hwParseFrame(badT)===null);
  ck(hwParseFrame(new Uint8Array(0))===null);
  ck(hwParseFrame(hwBuildFrame([]))!==null && hwParseFrame(hwBuildFrame([])).length===0);
  var el=_hwCheckEl; if (el) el.textContent = "PASS " + pass + "/" + total + " — dựng/parse khung, kẹp biên, checksum, loại band, độ dài khung";
  return { pass:pass, total:total };
}
hwSelfCheck();

var specOn=false, specMode="spec", specRaf=0;

var _specCenters=null;
function specBandCenters(){
  if (_specCenters) return _specCenters;
  var out=[];
  for (var k=-135;k<=103;k++){
    var f=1000*Math.exp(k*0.028881132523331052);
    if (f>=20 && f<=20000) out.push(f);
  }
  _specCenters=Object.freeze(out);
  return _specCenters;
}
function specNormDb(db){
  if (typeof db !== "number" || !isFinite(db)) return 0;
  var v=(db+90)/90;
  if (v<0) return 0; if (v>1) return 1; return v;
}
var _specBinCache = {}, _specBinCount = 0;
function specBandDb(freqData, fftSize, sampleRate, fc){
  if (!freqData || typeof freqData !== "object" || typeof freqData.length !== "number" || !isFinite(freqData.length) || freqData.length < 0 || freqData.length % 1 !== 0 || !freqData.length) return null;
  if (typeof fc !== "number" || !isFinite(fc) || fc <= 0) return null;
  if (typeof fftSize !== "number" || !isFinite(fftSize) || fftSize<=0) fftSize=2048;
  if (typeof sampleRate !== "number" || !isFinite(sampleRate) || sampleRate<=0) sampleRate=48000;
  var _bk = fftSize + "|" + sampleRate + "|" + fc;
  var _br = _specBinCache[_bk];
  var i0, i1;
  if (_br){ i0 = _br[0]; i1 = Math.min(freqData.length-1, _br[1]); }
  else {
    var lo=fc*Math.pow(2, -1/48), hi=fc*Math.pow(2, 1/48);
    var binHz=sampleRate/fftSize;
    i0=Math.max(0, Math.floor(lo/binHz));
    i1=Math.ceil(hi/binHz);
    if (_specBinCount > 8192){ _specBinCache = {}; _specBinCount = 0; }
    _specBinCache[_bk] = [i0, i1]; _specBinCount++;
    i1=Math.min(freqData.length-1, i1);
  }
  if (i1<i0) return null;
  var sum=0, n=0;
  for (var i=i0;i<=i1;i++){
    var _v = freqData[i];
    if (typeof _v !== "number" || !isFinite(_v)) continue;
    sum+=Math.exp(_v*0.23025850929940458); n++;
  }
  if (!n) return null;
  if (sum>0 && isFinite(sum)) return 4.342944819032518*Math.log(sum/n);
  var _mx=-Infinity;
  for (var _i=i0;_i<=i1;_i++){ var _w=freqData[_i]; if (typeof _w==="number" && isFinite(_w) && _w>_mx) _mx=_w; }
  var _ss=0;
  for (var _j=i0;_j<=i1;_j++){ var _u=freqData[_j]; if (typeof _u==="number" && isFinite(_u)) _ss+=Math.exp((_u-_mx)*0.23025850929940458); }
  return _mx+4.342944819032518*Math.log(_ss/n);
}

var _specBandRanges = {};
function specBandRanges(fftSize, sampleRate){
  if (typeof fftSize !== "number" || !isFinite(fftSize) || fftSize<=0) fftSize=2048;
  if (typeof sampleRate !== "number" || !isFinite(sampleRate) || sampleRate<=0) sampleRate=48000;
  var k = fftSize + "|" + sampleRate;
  var r = _specBandRanges[k];
  if (r) return r;
  var centers = specBandCenters();
  var binHz = sampleRate/fftSize;
  r = new Array(centers.length);
  for (var i=0;i<centers.length;i++){
    var fc=centers[i];
    var lo=fc*Math.pow(2, -1/48), hi=fc*Math.pow(2, 1/48);
    r[i]=[Math.max(0, Math.floor(lo/binHz)), Math.ceil(hi/binHz)];
  }
  _specBandRanges[k]=r;
  return r;
}
function specYForFreq(f, h){
  if (typeof h!=="number") return NaN;
  if (typeof f!=="number" || !isFinite(f) || f<=0) return h;
  var t=Math.log(f/20)/Math.log(1000);
  if (t<0) t=0; if (t>1) t=1;
  return h*(1-t);
}
function specColor(db){
  var v=specNormDb(db);
  var hue=240*(1-v);
  return "hsl(" + hue.toFixed(0) + ",90%," + (20+40*v).toFixed(0) + "%)";
}
var _specInfoEl = $("specInfo"), _specStateEl = $("specState"), _specToggleEl = $("specToggle"), _specModeBtnEl = $("specModeBtn"), _specClearBtnEl = $("specClearBtn"), _specCanvasEl = $("specCanvas"), _specCheckEl = $("specCheck");
function specSetInfo(){
  var el=_specInfoEl; if (!el) return;
  el.textContent = (specMode==="spec" ? "Spectrogram" : "RTA 1/24-octave (239 band)") + " · dải 20 Hz – 20 kHz · analyser FFT 2048 · " + (specOn ? "đang vẽ" : "đang tắt");
}
function specSetState(on){
  specOn=on;
  var st=_specStateEl, tg=_specToggleEl;
  if (on && (typeof analyser==="undefined" || !analyser)){
    specOn=false;
    if (st) st.textContent="Cần engine đang chạy — bấm nguồn phát trước rồi bật lại";
    if (tg) tg.textContent="Bật Spectrogram";
    specSetInfo(); return;
  }
  if (st) st.textContent = on ? ((specMode==="spec" ? "Spectrogram" : "RTA") + " đang chạy") : "Đang tắt";
  if (tg) tg.textContent = on ? "Tắt Spectrogram/RTA" : "Bật Spectrogram";
  if (on){ if (specRaf) cancelAnimationFrame(specRaf); specRaf=requestAnimationFrame(specDraw); }
  else if (specRaf){ cancelAnimationFrame(specRaf); specRaf=0; }
  specSetInfo();
}
var _specCtx=null, _specCv=null, _specFd=null, _specLut=null, _specLutFlat=null, _specCol=null, _specColCtx=null, _specImg=null, _specRowBins=null;
function specColorLut(){
  if (_specLut) return _specLut;
  var lut=new Array(256);
  for (var i=0;i<256;i++){
    var v=i/255, hue=240*(1-v), li=(20+40*v)/100;
    var c=(1-Math.abs(2*li-1))*0.9, x=c*(1-Math.abs(((hue/60)%2)-1)), m=li-c/2, r=0, g=0, b=0;
    if (hue<60){ r=c; g=x; } else if (hue<120){ r=x; g=c; } else if (hue<180){ g=c; b=x; }
    else if (hue<240){ g=x; b=c; } else if (hue<300){ r=x; b=c; } else { r=c; b=x; }
    lut[i]=[Math.round((r+m)*255), Math.round((g+m)*255), Math.round((b+m)*255)];
  }

  var _flat=new Uint8Array(768);
  for (var _fi=0;_fi<256;_fi++){ var _rgb=lut[_fi]; _flat[_fi*3]=_rgb[0]; _flat[_fi*3+1]=_rgb[1]; _flat[_fi*3+2]=_rgb[2]; }
  _specLutFlat=_flat;
  _specLut=lut; return lut;
}

var _specFillLut=null;
function specFillLut(){
  if (_specFillLut) return _specFillLut;
  var lut=specColorLut(), out=new Array(256);
  for (var i=0;i<256;i++){ var rgb=lut[i]; out[i]="rgb("+rgb[0]+","+rgb[1]+","+rgb[2]+")"; }
  _specFillLut=out; return out;
}

var _specPowLut=null;
function specPowLut(){
  if (_specPowLut) return _specPowLut;
  var lut=new Float64Array(4001);
  for (var i=0;i<=4000;i++) lut[i]=Math.exp((-120+i*0.05)*0.23025850929940458);
  _specPowLut=lut; return lut;
}

var _specBinBands = {}, _specBinBandsLast = null;
function specBinBands(fftSize, sampleRate, nbins){
  if (typeof fftSize !== "number" || !isFinite(fftSize) || fftSize<=0) fftSize=2048;
  if (typeof sampleRate !== "number" || !isFinite(sampleRate) || sampleRate<=0) sampleRate=48000;
  if (typeof nbins !== "number" || !isFinite(nbins) || nbins<=0 || nbins>1048576 || Math.floor(nbins)!==nbins) nbins=1024;
  var _last = _specBinBandsLast;
  if (_last && _last.fftSize === fftSize && _last.sampleRate === sampleRate && _last.nbins === nbins) return _last.m;
  var k = fftSize + "|" + sampleRate + "|" + nbins;
  var m = _specBinBands[k];
  if (m){ _specBinBandsLast = { fftSize: fftSize, sampleRate: sampleRate, nbins: nbins, m: m }; return m; }
  var ranges = specBandRanges(fftSize, sampleRate);
  var lists = new Array(nbins);
  for (var j=0;j<nbins;j++) lists[j]=[];
  for (var i=0;i<ranges.length;i++){
    var rg=ranges[i], i1=Math.min(nbins-1, rg[1]);
    if (i1<rg[0]) continue;
    for (var j=rg[0];j<=i1;j++) lists[j].push(i);
  }
  var _tot=0;
  for (var j=0;j<nbins;j++) _tot+=lists[j].length;
  var _flat=new Int32Array(_tot), _starts=new Int32Array(nbins+1), _fp=0;
  for (var j=0;j<nbins;j++){
    _starts[j]=_fp;
    var _lj=lists[j];
    for (var q=0;q<_lj.length;q++) _flat[_fp++]=_lj[q];
  }
  _starts[nbins]=_fp;
  var _lo=0; while (_lo<nbins && _starts[_lo]===_starts[_lo+1]) _lo++;
  var _hi=nbins; while (_hi>_lo && _starts[_hi-1]===_starts[_hi]) _hi--;
  m = { lists:lists, flat:_flat, starts:_starts, lo:_lo, hi:_hi, nb:nbins, sums:new Float64Array(ranges.length), cnts:new Uint16Array(ranges.length) };
  _specBinBands[k]=m;
  _specBinBandsLast = { fftSize: fftSize, sampleRate: sampleRate, nbins: nbins, m: m };
  return m;
}
function specDraw(){
  if (!specOn) return;
  if (!_specCv) _specCv=$("specCanvas");
  var cv=_specCv;
  if (cv){
    if (!_specCtx) _specCtx=cv.getContext("2d");
    var ctx=_specCtx;
    if (ctx && typeof analyser!=="undefined" && analyser){
      var W=cv.width, H=cv.height;
      if (!_specFd || _specFd.length!==analyser.frequencyBinCount) _specFd=new Float32Array(analyser.frequencyBinCount);
      var fd=_specFd;
      try{ analyser.getFloatFrequencyData(fd); }catch(e){ fd=null; }
      if (fd){
        if (specMode==="spec"){
          ctx.drawImage(cv, -1, 0);
          if (!_specCol){ _specCol=document.createElement("canvas"); _specCol.width=1; _specColCtx=_specCol.getContext("2d"); }
          if (_specCol.height!==H){ _specCol.height=H; _specImg=_specColCtx.createImageData(1, H); }
          var lut=specColorLut(), data=_specImg.data;
          var _sfs = (displayFs||48000);
          if (!_specRowBins || _specRowBins.H!==H || _specRowBins.fs!==_sfs || _specRowBins.n!==analyser.fftSize){
            var _rb = new Int32Array(H);
            for (var _ry=0;_ry<H;_ry++){
              var _rf=20*Math.exp((1-_ry/H)*6.907755278982137);
              var _rbin=Math.round(_rf*analyser.fftSize/_sfs);
              if (_rbin<0) _rbin=0; if (_rbin>=fd.length) _rbin=fd.length-1;
              _rb[_ry]=_rbin;
            }
            _specRowBins = { H:H, fs:_sfs, n:analyser.fftSize, bins:_rb };
          }

          var _lutFlat=_specLutFlat, _o=0;
          for (var y=0;y<H;y++){
            var bin=_specRowBins.bins[y];
            var _sv=fd[bin];
            var _nv=(_sv+90)/90;
            var _qi;
            if (_nv<0) _qi=0;
            else if (_nv>1) _qi=255;
            else _qi=(_nv*255+0.5)|0;
            if (_sv===Infinity) _qi=0;
            var _q3=_qi*3;
            data[_o]=_lutFlat[_q3]; data[_o+1]=_lutFlat[_q3+1]; data[_o+2]=_lutFlat[_q3+2]; data[_o+3]=255; _o+=4;
          }
          _specColCtx.putImageData(_specImg, 0, 0);
          ctx.drawImage(_specCol, W-1, 0);
        } else {
          ctx.fillStyle="#0a0c0f"; ctx.fillRect(0, 0, W, H);
          var centers=specBandCenters(), bw=W/centers.length, fillLut=specFillLut();
          var powLut=specPowLut();
          var bb=specBinBands(analyser.fftSize, (displayFs||48000), fd.length);
          var sums=bb.sums, cnts=bb.cnts, flat=bb.flat, starts=bb.starts;
          sums.fill(0); cnts.fill(0);

          for (var j=bb.lo;j<bb.hi;j++){
            var _s0=starts[j], _s1=starts[j+1];
            if (_s0===_s1) continue;
            var pv=fd[j];
            if (!isFinite(pv)) continue;
            var qi=((pv+120)*20+0.5)|0;
            if (qi<0) qi=0; else if (qi>4000) qi=4000;
            var pw=powLut[qi];
            for (var q=_s0;q<_s1;q++){ var bi=flat[q]; sums[bi]+=pw; cnts[bi]++; }
          }

          var bw1=Math.max(1, bw), lastCi=-1;
          for (var i=0;i<centers.length;i++){
            if (!cnts[i]) continue;
            var db=10*Math.log10(sums[i]/cnts[i]);
            var nv=(db+90)/90; if (!isFinite(db)) nv=0; else if (nv<0) nv=0; else if (nv>1) nv=1;
            var hgt=nv*H;
            var ci=(nv*255+0.5)|0;
            if (ci!==lastCi){ ctx.fillStyle=fillLut[ci]; lastCi=ci; }
            ctx.fillRect(i*bw, H-hgt, bw1, hgt);
          }
        }
      }
    }
  }
  if (specOn) specRaf=requestAnimationFrame(specDraw);
}
_specToggleEl.addEventListener("click", function(){ specSetState(!specOn); });
_specModeBtnEl.addEventListener("click", function(){
  specMode = (specMode==="spec") ? "rta" : "spec";
  var mb=_specModeBtnEl; if (mb) mb.textContent = "Chế độ: " + (specMode==="spec" ? "Spectrogram" : "RTA 1/24-octave");
  if (specOn){ var st=_specStateEl; if (st) st.textContent = (specMode==="spec" ? "Spectrogram" : "RTA") + " đang chạy"; }
  specSetInfo();
});
_specClearBtnEl.addEventListener("click", function(){
  var cv=_specCanvasEl; if (!cv) return;
  var ctx=cv.getContext("2d"); if (!ctx) return;
  ctx.fillStyle="#0a0c0f"; ctx.fillRect(0, 0, cv.width, cv.height);
});
function specSelfCheck(){
  var pass=0, total=0;
  function ck(cond){ total++; if (cond) pass++; }
  var c=specBandCenters();
  ck(c.length===239);
  ck(c[0]>=20 && c[0]<21);
  ck(c[c.length-1]>19000 && c[c.length-1]<=20000);
  ck(Math.abs(c[1]/c[0]-Math.pow(2, 1/24))<1e-9);
  var flat=new Float32Array(1024); flat.fill(-60);
  ck(Math.abs(specBandDb(flat, 2048, 48000, 1000)+60)<1e-9);
  ck(specBandDb(new Float32Array(0), 2048, 48000, 1000)===null);
  ck(specNormDb(-90)===0 && specNormDb(0)===1 && specNormDb(-45)===0.5 && specNormDb(NaN)===0 && specNormDb(-200)===0 && specNormDb(50)===1);
  ck(specYForFreq(20000, 260)===0 && specYForFreq(20, 260)===260);
  ck(Math.abs(specYForFreq(632.4555, 260)-130)<1);
  ck(typeof specColor(-60)==="string" && specColor(-60).indexOf("hsl(")===0);
  var fl=specFillLut(), lut2=specColorLut();
  ck(fl.length===256 && fl[0]==="rgb("+lut2[0][0]+","+lut2[0][1]+","+lut2[0][2]+")" && fl[255]==="rgb("+lut2[255][0]+","+lut2[255][1]+","+lut2[255][2]+")");
  ck(specFillLut()===fl);
  var el=_specCheckEl; if (el) el.textContent = "PASS " + pass + "/" + total + " — band 1/24-octave, trung bình band, chuẩn hoá dB, trục tần logarit";
  specSetInfo();
  return { pass:pass, total:total };
}
specSelfCheck();

var LR_MODE="linked", LR_L=null, LR_R=null;
function lrCopyStore(store){
  if (!Array.isArray(store)) return [];
  var out=new Array(store.length);
  for (var i=0;i<store.length;i++){ var b=store[i]; if (!b || (typeof b!=="object" && typeof b!=="function")) b={}; out[i]={ freq:b.freq, type:b.type, gain:b.gain, q:b.q, on:!!b.on }; }
  return out;
}
function lrCoeffsFor(store, fs){
  if (!Array.isArray(store)) return [];
  var out=new Array(store.length);
  for (var i=0;i<store.length;i++){
    var b=store[i];
    if (!b || typeof b!=="object" || b.on!==true || (b.gain===0 && (b.type==="peaking" || b.type==="lowshelf" || b.type==="highshelf"))) out[i]=BAND_ID;
    else out[i]=rbjCoeffs(b.type, b.freq, b.gain, b.q, fs);
  }
  return out;
}
var _lrInfoEl=$("lrInfo"), _lrLinkedEl=$("lrLinked"), _lrLEl=$("lrL"), _lrREl=$("lrR"), _msMEl=$("msM"), _msSEl=$("msS"), _lrCheckEl=$("lrCheck"), _msCheckEl=$("msCheck");
function lrSetInfo(msg){ var el=_lrInfoEl; if (el) el.textContent = msg; }
function lrSyncUI(){
  var map={ linked:_lrLinkedEl, L:_lrLEl, R:_lrREl };
  for (var k in map){ var el=map[k]; if (el) el.className = ((k==="linked" ? (LR_MODE==="linked" && (typeof MS_MODE==="undefined" || MS_MODE==="linked")) : LR_MODE===k)) ? "on" : ""; }
  var mMap={ M:_msMEl, S:_msSEl };
  for (var k2 in mMap){ var el2=mMap[k2]; if (el2) el2.className = (typeof MS_MODE!=="undefined" && MS_MODE===k2) ? "on" : ""; }
  if (typeof MS_MODE!=="undefined" && MS_MODE!=="linked") lrSetInfo("Đang tách kênh Mid/Side: bạn đang chỉnh kênh " + (MS_MODE==="M" ? "Giữa (M)" : "Bên (S)") + " — kênh còn lại giữ nguyên; về Liên kết để lấy bộ đang xem làm bộ chung cho cả hai kênh. Tách kênh chỉ áp dụng ở chế độ IIR; Dynamic EQ (nếu bật) dùng cùng cấu hình theo band nhưng gain/Q/tần số theo từng kênh (Mid = kênh L, Side = kênh R của detector, detector vẫn đọc mono L/R); đổi số band và chuyển FIR bị chặn khi đang tách. Xuất preset/file vẫn theo bộ đang xem (stereo).");
  else if (LR_MODE==="linked") lrSetInfo("Liên kết: cả hai kênh dùng chung một bộ band (hành vi cũ).");
  else lrSetInfo("Đang tách kênh: bạn đang chỉnh kênh " + (LR_MODE==="L" ? "Trái (L)" : "Phải (R)") + " — kênh còn lại giữ nguyên; về Liên kết để lấy bộ đang xem làm bộ chung cho cả hai kênh. Tách kênh chỉ áp dụng ở chế độ IIR; Dynamic EQ (nếu bật) dùng cùng cấu hình theo band nhưng gain/Q/tần số theo từng kênh; đổi số band và chuyển FIR bị chặn khi đang tách.");
}
function lrSetMode(m){
  if (m===LR_MODE){ lrSyncUI(); return; }
  if (m!=="linked" && typeof MS_MODE!=="undefined" && MS_MODE!=="linked"){ lrSetInfo("Đang tách kênh Mid/Side — về Liên kết trước khi tách kênh L/R."); return; }
  if (m!=="linked" && typeof mode!=="undefined" && mode==="fir"){ lrSetInfo("Chế độ FIR dùng một bộ taps chung — chuyển sang IIR trước khi tách kênh L/R."); return; }
  if (LR_MODE==="linked" && m!=="linked"){
    LR_L=bands; LR_R=lrCopyStore(bands);
    bands = (m==="R") ? LR_R : LR_L;
  } else if (m==="linked" && LR_MODE!=="linked"){
    var cur=(typeof BAND_STORE!=="undefined") ? BAND_STORE[bandCount] : null;
    if (cur && bands!==cur){
      for (var i=0;i<cur.length && i<bands.length;i++){
        cur[i].freq=bands[i].freq; cur[i].type=bands[i].type; cur[i].gain=bands[i].gain; cur[i].q=bands[i].q; cur[i].on=bands[i].on;
      }
      bands=cur;
    }
    LR_L=null; LR_R=null;
  } else if (m==="L" && LR_MODE!=="linked"){
    bands=LR_L;
  } else if (m==="R" && LR_MODE!=="linked"){
    bands=LR_R;
  }
  LR_MODE=m;
  if (typeof selBand!=="undefined" && selBand>=bands.length) selBand=bands.length-1;
  if (typeof BAND_CC!=="undefined") BAND_CC=[];
  if (typeof GRID_TOT!=="undefined") GRID_TOT={};
  if (typeof buildBandStrips==="function") buildBandStrips();
  if (typeof updateAll==="function") updateAll(true);
  lrSyncUI();
}
_lrLinkedEl.addEventListener("click", function(){ lrSetMode("linked"); });
_lrLEl.addEventListener("click", function(){ lrSetMode("L"); });
_lrREl.addEventListener("click", function(){ lrSetMode("R"); });

function lrStoreChecks(ck){
  var store=[{freq:31,type:"lowshelf",gain:0,q:0.707,on:true},{freq:1000,type:"peaking",gain:6,q:1.41,on:true},{freq:1000,type:"peaking",gain:-6,q:1.41,on:true},{freq:2000,type:"peaking",gain:3,q:1,on:false}];
  var cp=lrCopyStore(store);
  ck(cp.length===4 && cp[1].gain===6 && cp[1]!==store[1]);
  store[1].gain=99;
  ck(cp[1].gain===6);
  var co=lrCoeffsFor(cp, 48000);
  ck(co.length===4);
  ck(co[0].b0===1 && co[0].b1===0 && co[0].b2===0);
  ck(co[3].b0===1 && co[3].b1===0);
  ck(co[1].b0>co[2].b0);
  var flat=lrCoeffsFor(lrCopyStore([{freq:1000,type:"peaking",gain:0,q:1,on:true}]), 48000);
  ck(flat[0].b0===1 && flat[0].b1===0 && flat[0].b2===0 && flat[0].a1===0 && flat[0].a2===0);
}
function lrSelfCheck(){
  var pass=0, total=0;
  function ck(cond){ total++; if (cond) pass++; }
  lrStoreChecks(ck);
  var el=_lrCheckEl; if (el) el.textContent = "PASS " + pass + "/" + total + " — sao chép bộ band độc lập, hệ số identity, hệ số L/R khác nhau theo gain";
  lrSyncUI();
  return { pass:pass, total:total };
}
lrSelfCheck();

var MS_MODE="linked", MS_M=null, MS_S=null;
function msSyncUI(){ lrSyncUI(); }
function msSetMode(m){
  if (m===MS_MODE){ msSyncUI(); return; }
  if (m!=="linked" && typeof LR_MODE!=="undefined" && LR_MODE!=="linked"){ lrSetInfo("Đang tách kênh L/R — về Liên kết trước khi tách kênh Mid/Side."); return; }
  if (m!=="linked" && typeof mode!=="undefined" && mode==="fir"){ lrSetInfo("Chế độ FIR dùng một bộ taps chung — chuyển sang IIR trước khi tách kênh Mid/Side."); return; }
  if (MS_MODE==="linked" && m!=="linked"){
    MS_M=bands; MS_S=lrCopyStore(bands);
    bands = (m==="S") ? MS_S : MS_M;
  } else if (m==="linked" && MS_MODE!=="linked"){
    var cur=(typeof BAND_STORE!=="undefined") ? BAND_STORE[bandCount] : null;
    if (cur && bands!==cur){
      for (var i=0;i<cur.length && i<bands.length;i++){
        cur[i].freq=bands[i].freq; cur[i].type=bands[i].type; cur[i].gain=bands[i].gain; cur[i].q=bands[i].q; cur[i].on=bands[i].on;
      }
      bands=cur;
    }
    MS_M=null; MS_S=null;
  } else if (m==="M" && MS_MODE!=="linked"){
    bands=MS_M;
  } else if (m==="S" && MS_MODE!=="linked"){
    bands=MS_S;
  }
  MS_MODE=m;
  if (typeof selBand!=="undefined" && selBand>=bands.length) selBand=bands.length-1;
  if (typeof BAND_CC!=="undefined") BAND_CC=[];
  if (typeof GRID_TOT!=="undefined") GRID_TOT={};
  if (typeof buildBandStrips==="function") buildBandStrips();
  if (typeof updateAll==="function") updateAll(true);
  msSyncUI();
}
_msMEl.addEventListener("click", function(){ msSetMode("M"); });
_msSEl.addEventListener("click", function(){ msSetMode("S"); });
function msSelfCheck(){
  var pass=0, total=0;
  function ck(cond){ total++; if (cond) pass++; }
  lrStoreChecks(ck);

  var savedBands=bands;
  try{
    msSetMode("M");
    ck(MS_MODE==="M" && bands===MS_M && MS_S!==null && MS_S!==MS_M);
    lrSetMode("L");
    ck(LR_MODE==="linked");
    msSetMode("S");
    ck(MS_MODE==="S" && bands===MS_S);
    lrSetMode("R");
    ck(LR_MODE==="linked");
    msSetMode("M");
    ck(MS_MODE==="M" && bands===MS_M);
  } finally {
    msSetMode("linked");
  }
  ck(MS_MODE==="linked" && MS_M===null && MS_S===null && bands===savedBands);

  lrSetMode("L");
  ck(LR_MODE==="L");
  lrSetMode("linked");
  ck(LR_MODE==="linked");
  var el=_msCheckEl; if (el) el.textContent = "PASS " + pass + "/" + total + " — sao chép bộ band độc lập, hệ số identity, hệ số Mid/Side khác nhau theo gain, 3 nấc loại trừ nhau";
  msSyncUI();
  return { pass:pass, total:total };
}
msSelfCheck();
