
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
      else if (m.type === "fir"){ var clTaps=[]; for (var ti=0;ti<m.taps.length;ti++){ var tv=m.taps[ti]; clTaps.push((!isFinite(tv)||Math.abs(tv)<1e-30)?0:tv); } self.fir = clTaps; self.firBuf = [new Float64Array(clTaps.length), new Float64Array(clTaps.length)]; self.firPos = 0; self.firPart = self.buildFirPartitions(clTaps); }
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

      var capC = this.cRing[((oIdx%256)+256)%256];
      var aEnv = 1;
      for (var ek=0;ek<112;ek++){
        var ecv = this.cRing[((oIdx+ek)%256+256)%256]*this.rPow[ek];
        if (ecv<aEnv) aEnv=ecv;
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
