
"use strict";

var APP5_NAME = "Web AutoEQ — Giai đoạn 5/6 (Database & Universal Export)";

function dlText(name, text, mime){
  var blob = new Blob([text], { type: mime || "text/plain;charset=utf-8" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
function dlBlob(name, blob){
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
function dbNormStr(s){

  var _str = typeof s === "string" ? s : "", _out = "", _lastSpace = true;
  for (var _i = 0; _i < _str.length; _i++){
    var _c = _str.charCodeAt(_i);
    if (_c >= 128) return _str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\u0111/g, "d").replace(/[^a-z0-9]+/g, " ").trim();
    if (_c >= 65 && _c <= 90) _c += 32;
    if ((_c >= 97 && _c <= 122) || (_c >= 48 && _c <= 57)){ _out += String.fromCharCode(_c); _lastSpace = false; }
    else if (!_lastSpace){ _out += " "; _lastSpace = true; }
  }
  if (_lastSpace && _out.length) _out = _out.slice(0, -1);
  return _out;
}
function expSlug(s){ var r = dbNormStr(s).replace(/ /g, "-").slice(0, 42); return r || "web-autoeq-preset"; }
function dbBandDb(bandList, f, fs){
  if (!Array.isArray(bandList) || typeof f !== "number" || typeof fs !== "number" || !isFinite(f) || !isFinite(fs) || f <= 0 || fs <= 0) return NaN;
  var s = 0;
  for (var i = 0; i < bandList.length; i++){
    var b = bandList[i];
    if (!b || typeof b !== "object" || Array.isArray(b)) return NaN;
    if (b.on === false) continue;
    s += biquadMagDb(rbjCoeffs(b.type, b.freq, b.gain, b.q, fs), f, fs);
  }
  return s;
}

function dbBandCoeffs(bandList, fs){
  if (!Array.isArray(bandList) || typeof fs !== "number" || !isFinite(fs) || fs <= 0) return [];
  var cc = [];
  for (var i = 0; i < bandList.length; i++){
    var b = bandList[i];
    if (!b || typeof b !== "object" || Array.isArray(b) || b.on === false) continue;
    if (b.on !== undefined && typeof b.on !== "boolean") continue;
    if (b.type !== "peaking" && b.type !== "lowshelf" && b.type !== "highshelf" && b.type !== "lowpass" && b.type !== "highpass" && b.type !== "bandpass" && b.type !== "notch" && b.type !== "allpass") continue;
    if (typeof b.freq !== "number" || typeof b.gain !== "number" || typeof b.q !== "number" || !isFinite(b.freq) || !isFinite(b.gain) || !isFinite(b.q)) continue;
    cc.push(rbjCoeffs(b.type, b.freq, b.gain, b.q, fs));
  }
  return cc;
}
function dbBandDbC(cc, f, fs){
  if (!Array.isArray(cc) || typeof f !== "number" || typeof fs !== "number" || !isFinite(f) || !isFinite(fs) || f <= 0 || fs <= 0) return NaN;
  var s = 0;
  for (var i = 0; i < cc.length; i++){ if (cc[i] == null) return NaN; s += biquadMagDb(cc[i], f, fs); }
  return s;
}

var DB_FMTLBL = { rew:"REW TXT", squiglink:"Squig.link CSV", autoeq:"AutoEQ CSV", generic:"CSV/TXT 2 cột (freq, SPL)" };
var DB_FMTATTR = {
  rew:"Định dạng xuất của REW (Room EQ Wizard) — file do người dùng cung cấp, attribution thuộc về người đo.",
  squiglink:"Định dạng CSV của Squig.link — file do người dùng cung cấp, attribution thuộc về người đo trên Squig.link.",
  autoeq:"Định dạng CSV kiểu AutoEQ (Frequency, Raw) — file do người dùng cung cấp, attribution thuộc về người đo.",
  generic:"File đo 2 cột freq/SPL do người dùng cung cấp, attribution thuộc về người đo."
};

function _dbTokClean(_tok){
  if (typeof _tok !== "string") return "";
  var _tl = _tok.length;
  if (_tl){
    var _c0 = _tok.charCodeAt(0), _c1 = _tok.charCodeAt(_tl - 1);
    if (((_c1 >= 48 && _c1 <= 57) || _c1 === 46) && ((_c0 >= 48 && _c0 <= 57) || _c0 === 46 || _c0 === 45 || _c0 === 43)) return _tok;
  }
  return _tok.replace(/^"+|"+$/g, "").trim();
}
function dbParseMeasurement(text, filename){
  var lines = (typeof text === "string" ? text : "").split(/\r?\n/);
  var pts = [], bad = [], skipped = 0;
  var sawStar = false, headerKind = null, nameGuess = null, headText = [];
  for (var li = 0; li < lines.length; li++){
    var raw = lines[li].trim();
    if (!raw) continue;
    if (li < 60) headText.push(raw);
    var first = raw.charAt(0);
    if (first === "*" || first === "#" || first === ";"){
      skipped++;
      if (first === "*") sawStar = true;
      var mm = raw.match(/(?:measurement|headphone|model|name)\s*:\s*(.+)$/i);
      if (mm && !nameGuess && !/exported|data/i.test(mm[1])) nameGuess = mm[1].trim();
      continue;
    }
    var delim = raw.indexOf("\t") >= 0 ? "\t" : (raw.indexOf(";") >= 0 ? ";" : (raw.indexOf(",") >= 0 ? "," : " "));

    var _t0 = "", _t1 = "", _tn = 0;
    if (delim === " "){
      var _parts = raw.split(/\s+/);
      for (var _pi = 0; _pi < _parts.length && _tn < 2; _pi++){
        var _tok = _dbTokClean(_parts[_pi]);
        if (_tok.length > 0){ if (_tn === 0) _t0 = _tok; else _t1 = _tok; _tn++; }
      }
    } else {

      var _start = 0, _dc = delim.charCodeAt(0);
      for (var _ci = 0; _ci <= raw.length && _tn < 2; _ci++){
        if (_ci === raw.length || raw.charCodeAt(_ci) === _dc){
          var _tok2 = _dbTokClean(raw.slice(_start, _ci));
          if (_tok2.length > 0){ if (_tn === 0) _t0 = _tok2; else _t1 = _tok2; _tn++; }
          _start = _ci + 1;
        }
      }
    }
    if (_tn < 2){ if (/[0-9]/.test(first)) bad.push(li + 1); else skipped++; continue; }

    var f = parseFloat(((delim === ";" || delim === "\t" || delim === " ") && /^-?\d+,\d+$/.test(_t0)) ? _t0.replace(",", ".") : _t0), v = parseFloat(((delim === ";" || delim === "\t" || delim === " ") && /^-?\d+,\d+$/.test(_t1)) ? _t1.replace(",", ".") : _t1);
    if (isFinite(f) && isFinite(v)){
      if (f >= 10 && f <= 24000 && v > -100 && v < 200){ pts.push([f, v]); continue; }
      bad.push(li + 1); continue;
    }
    var low = raw.toLowerCase();

    var _hasSpl = low.indexOf("spl") >= 0;
    if (low.indexOf("freq") >= 0 || _hasSpl){
      if (low.indexOf("raw") >= 0) headerKind = "autoeq";
      else if (_hasSpl) headerKind = "squiglink";
      skipped++; continue;
    }
    if (/[0-9]/.test(first)) bad.push(li + 1); else skipped++;
  }

  if (bad.length){
    var _bl = bad.length, _bs = "", _bn = _bl < 8 ? _bl : 8;
    for (var _bi = 0; _bi < _bn; _bi++){ if (_bi) _bs += ", "; _bs += bad[_bi]; }
    throw new Error("Dòng dữ liệu không đọc được ở dòng: " + _bs + (_bl > 8 ? "…" : "") + " — file đo phải có 2 cột đầu là tần số (Hz) và SPL (dB).");
  }
  if (pts.length < 8) throw new Error("Chỉ tìm thấy " + pts.length + " điểm đo hợp lệ (cần tối thiểu 8) — không nhận diện được dữ liệu đo trong file này.");
  pts.sort(function(a, b){ return a[0] - b[0]; });

  var ded = [], _dedLast = null, _dedCnt = 0;
  for (var i = 0; i < pts.length; i++){
    var _pf = pts[i][0];
    if (_dedLast && Math.abs(_dedLast[0] - _pf) < 1e-9){ _dedLast[1] = (_dedLast[1] * _dedCnt + pts[i][1]) / (_dedCnt + 1); _dedCnt++; }
    else { _dedLast = [_pf, pts[i][1]]; _dedCnt = 1; ded.push(_dedLast); }
  }
  var format = sawStar ? "rew" : (headerKind || ((typeof filename === "string" ? filename : "").toLowerCase().slice(-4) === ".txt" ? "rew" : "generic"));
  var head = headText.join(" ");
  var rigGuess = /5128/.test(head) ? "5128" : (/\b711\b|60318|gras/i.test(head) ? "711" : null);
  return { points: ded, format: format, rigGuess: rigGuess, nameGuess: nameGuess, skipped: skipped };
}

function p5FixVal(f){
  if (typeof f !== "number") return NaN;
  var x = Math.log(f / 1000) * 1.4426950408889634;
  function g(c, w, a){ var d = (x - c) / w; return a * Math.exp(-0.5 * d * d); }
  return 74
    + g(-3.3, 1.25, 7.5)
    + g(-0.75, 0.9, -2.2)
    + g(1.68, 0.60, 11.0)
    + g(3.0, 0.45, 3.2)
    + g(3.55, 0.5, -4.5)
    - 9.0 / (1 + Math.exp(-(x - 4.15) / 0.30));
}
function p5FixtureRew(){
  var L = ["* Measurement data exported by REW V5.20.14", "* Measurement: Web AutoEQ P5 Fixture", "* Source: generated fixture (Prompt 5)", "*"];
  for (var k = 0; k <= 120; k++){
    var f = 20 * Math.exp(k * 0.05776226504666211); if (f > 20000) break;
    L.push(f.toFixed(2) + " " + p5FixVal(f).toFixed(2) + " " + (-((f / 37) % 160)).toFixed(1));
  }
  return L.join("\n") + "\n";
}
function p5FixtureSquig(){
  var L = ['"Frequency","SPL"'];
  for (var k = 0; k <= 240; k++){
    var f = 20 * Math.exp((k + 0.5) * 0.028881132523331055); if (f > 20000) break;
    L.push(f.toFixed(1) + "," + p5FixVal(f).toFixed(1));
  }
  return L.join("\n") + "\n";
}
function p5FixtureAutoeq(){
  var L = ["Frequency, Raw"];
  for (var k = 0; k <= 120; k++){
    var f = 20 * Math.exp((k + 0.5) * 0.05776226504666211); if (f > 20000) break;
    L.push(f.toFixed(2) + ", " + p5FixVal(f).toFixed(2));
  }
  return L.join("\n") + "\n";
}
$("dbFxRew").addEventListener("click", function(){ dlText("web-autoeq-fixture-rew.txt", p5FixtureRew()); });
$("dbFxSquig").addEventListener("click", function(){ dlText("web-autoeq-fixture-squiglink.csv", p5FixtureSquig(), "text/csv;charset=utf-8"); });
$("dbFxAutoeq").addEventListener("click", function(){ dlText("web-autoeq-fixture-autoeq.csv", p5FixtureAutoeq(), "text/csv;charset=utf-8"); });

var DB_GRID = new Array(121);
for (var _gk = 0; _gk < 120; _gk++) DB_GRID[_gk] = 20 * Math.exp(_gk * 0.05776226504666211);
DB_GRID[120] = 20000;

var _dbDecTab = null;
var _dbDecPairTab = null;

function dbDecodeV(s){
  if (typeof s !== "string") return [];
  var out = new Array(Math.max(0, s.length >> 1));
  var _isStr = typeof s === "string";
  var _oi = 0;
  if (!_dbDecTab){
    _dbDecTab = new Array(128);
    for (var _ci = 0; _ci < 128; _ci++) _dbDecTab[_ci] = -1;
    for (var _d = 0; _d < 10; _d++) _dbDecTab[48 + _d] = _d;
    for (var _l = 0; _l < 26; _l++) _dbDecTab[97 + _l] = 10 + _l;
  }

  var _tab = _dbDecTab;
  if (_isStr){
    if (!_dbDecPairTab){
      _dbDecPairTab = new Float64Array(16384);
      for (var _p1 = 0; _p1 < 128; _p1++){
        var _pd1 = _tab[_p1], _pb = _p1 << 7;
        for (var _p2 = 0; _p2 < 128; _p2++){
          var _pd2 = _tab[_p2];
          _dbDecPairTab[_pb | _p2] = (_pd1 >= 0 && _pd2 >= 0) ? (_pd1 * 36 + _pd2 - 600) / 10 : NaN;
        }
      }
    }
    var _ptab = _dbDecPairTab;
    var _n = s.length;
    for (var i = 0; i + 1 < _n; i += 2){
      var _c1 = s.charCodeAt(i), _c2 = s.charCodeAt(i + 1);
      var _pv = (_c1 < 128 && _c2 < 128) ? _ptab[(_c1 << 7) | _c2] : NaN;
      out[_oi++] = _pv === _pv ? _pv : (parseInt(s.substr(i, 2), 36) - 600) / 10;
    }
  } else {
    for (var i = 0; i + 1 < s.length; i += 2){
      out[_oi++] = (parseInt(s.substr(i, 2), 36) - 600) / 10;
    }
  }
  return out;
}

function dbValidateEntry(e){
  if (!e || typeof e !== "object" || Array.isArray(e) || typeof e.n !== "string" || !e.n.trim() || typeof e.v !== "string") return "thiếu trường dữ liệu";
  if (e.v.length % 2) return "chuỗi dữ liệu lệch cặp ký tự (độ dài lẻ)";
  return dbValidateVals(dbDecodeV(e.v));
}

function dbValidateVals(vals){
  if (!Array.isArray(vals)) return "dữ liệu phi-mảng (không phải mảng điểm đo)";
  if (vals.length !== DB_GRID.length) return "lệch lưới tần (" + vals.length + " điểm ≠ " + DB_GRID.length + " điểm của lưới 1/12 octave)";
  var mn = vals[0], mx = vals[0];
  for (var i = 0; i < vals.length; i++){
    var _v = vals[i];
    if (typeof _v !== "number" || !isFinite(_v)) return "chứa NaN/Infinity tại điểm " + i;
    if (_v < mn) mn = _v;
    if (_v > mx) mx = _v;
  }
  if (mn < -70 || mx > 40) return "dải động bất thường (" + mn.toFixed(1) + ".." + mx.toFixed(1) + " dB)";
  return null;
}

var _dbEncTab = null;
function dbEncodeV(vals){

  var s = "", i, code;
  if (!vals || typeof vals.length !== "number") throw new Error("dbEncodeV: đầu vào phi-mảng (" + typeof vals + ")");
  if (!_dbEncTab){
    _dbEncTab = new Array(1296);
    for (var _ci = 0; _ci < 1296; _ci++){
      var _cs = _ci.toString(36);
      _dbEncTab[_ci] = _cs.length < 2 ? "0" + _cs : _cs;
    }
  }

  var _tab = _dbEncTab, _n = vals.length;
  for (i = 0; i < _n; i++){
    if (typeof vals[i] !== "number") throw new Error("dbEncodeV: giá trị phi-số tại điểm " + i + ": " + typeof vals[i]);
    code = Math.round(vals[i]*10 + 600);
    if (!(code >= 0 && code <= 1295)) throw new Error("dbEncodeV: giá trị ngoài dải codec [-60, 69,5] dB tại điểm " + i + ": " + vals[i]);
    s += _tab[code];
  }
  return s;
}

var DB_EXT_SOURCES = [
  { key: "hi-end-portable", label: "Hi End Portable" },
  { key: "fahryst", label: "Fahryst" },
  { key: "filk", label: "Filk" },
  { key: "harpo", label: "Harpo" },
  { key: "dhrme", label: "DHRME" },
  { key: "auriculares-argentina", label: "Auriculares Argentina" },
  { key: "crinacle", label: "Crinacle (chỉ khi nguồn công bố file đáp tuyến thô kèm attribution)" }
];
var DB_EXT_STORE_KEY = "webAutoEq.extPacks.v1";
function dbExtReadStore(){
  try {
    if (typeof localStorage === "undefined") return [];
    var v = localStorage.getItem(DB_EXT_STORE_KEY);
    if (!v) return [];
    var a = JSON.parse(v);
    if (!Array.isArray(a)) return [];

    var _an = a.length;
    var _out = new Array(_an);
    var _on = 0;
    for (var _ai = 0; _ai < _an; _ai++){
      var _it = a[_ai];
      if (_it === undefined && !(_ai in a)) continue;
      if (_it && typeof _it === "object" && !Array.isArray(_it) && typeof _it.v === "string") _out[_on++] = _it;
    }
    _out.length = _on;
    return _out;
  } catch (e){ return []; }
}
function dbExtWriteStore(list){
  try {
    if (typeof localStorage === "undefined") return false;
    localStorage.setItem(DB_EXT_STORE_KEY, JSON.stringify(list));
    return true;
  } catch (e){ return false; }
}

var _dbGridRounded = null;
function dbMakeKnots(vals){
  if (!Array.isArray(vals)) vals = [];
  var rg = _dbGridRounded;
  if (!rg){
    rg = new Array(DB_GRID.length);
    for (var _gi = 0; _gi < DB_GRID.length; _gi++) rg[_gi] = Math.round(DB_GRID[_gi] * 10) / 10;
    _dbGridRounded = rg;
  }

  var _n = DB_GRID.length;
  var out = new Array(_n);

  var i = 0;
  for (; i + 3 < _n; i += 4){ out[i] = [rg[i], typeof vals[i] === "number" && isFinite(vals[i]) ? vals[i] : 0]; out[i+1] = [rg[i+1], typeof vals[i+1] === "number" && isFinite(vals[i+1]) ? vals[i+1] : 0]; out[i+2] = [rg[i+2], typeof vals[i+2] === "number" && isFinite(vals[i+2]) ? vals[i+2] : 0]; out[i+3] = [rg[i+3], typeof vals[i+3] === "number" && isFinite(vals[i+3]) ? vals[i+3] : 0]; }
  for (; i < _n; i++) out[i] = [rg[i], typeof vals[i] === "number" && isFinite(vals[i]) ? vals[i] : 0];
  return out;
}
function dbExtEntryToPhoneVals(e, vals){
  return { name: e.n, brand: e.b || "", type: e.t || "", rig: e.r || "other", rigLabel: e.rl || "Rig khác / chưa xác định",
    source: (e.src === "Squiglink" ? "Squiglink · " : "AutoEq · ") + e.s, srcKey: e.s,
    knots: dbMakeKnots(vals),
    attribution: dbAttribution(e) };
}
function dbExtEntryToPhone(e){
  return dbExtEntryToPhoneVals(e, dbDecodeV(e.v));
}

function dbExtAddEntries(entries, targetList, seen, opts){
  var added = [], rejected = [];
  var bulk = !!(opts && opts.register);
  if (bulk) AE_REG_BULK = true;
  try {
    if (Array.isArray(entries)){
      var _en = entries.length;
      for (var _ei = 0; _ei < _en; _ei++){
        var e = entries[_ei];
        if (e === undefined && !(_ei in entries)) continue;
        var err, vals;
        if (!e || !e.n || typeof e.v !== "string") err = "thiếu trường dữ liệu";
        else if (e.v.length % 2) err = "chuỗi dữ liệu lệch cặp ký tự (độ dài lẻ)";
        else { vals = dbDecodeV(e.v); err = dbValidateVals(vals); }
        if (err){ rejected.push({ n: (e && e.n) || "(không tên)", s: (e && e.s) || "?", r: err }); continue; }
        var key = ((e.n || "") + "|" + (e.s || "")).toLowerCase();
        if (seen[key]){ rejected.push({ n: e.n, s: e.s, r: "trùng tên + nguồn" }); continue; }
        seen[key] = 1;
        var p = dbExtEntryToPhoneVals(e, vals);
        targetList.push(p);
        added.push(p);
        if (opts && opts.register && typeof aeRegisterPhone === "function"){
          aeRegisterPhone({ id: "db:" + p.srcKey + "|" + p.name, name: p.name, rig: p.rig, group: "db", entry: p });
        }
      }
    } else entries.forEach(function(e){
      var err, vals;
      if (!e || !e.n || typeof e.v !== "string") err = "thiếu trường dữ liệu";
      else if (e.v.length % 2) err = "chuỗi dữ liệu lệch cặp ký tự (độ dài lẻ)";
      else { vals = dbDecodeV(e.v); err = dbValidateVals(vals); }
      if (err){ rejected.push({ n: (e && e.n) || "(không tên)", s: (e && e.s) || "?", r: err }); return; }
      var key = ((e.n || "") + "|" + (e.s || "")).toLowerCase();
      if (seen[key]){ rejected.push({ n: e.n, s: e.s, r: "trùng tên + nguồn" }); return; }
      seen[key] = 1;
      var p = dbExtEntryToPhoneVals(e, vals);
      targetList.push(p);
      added.push(p);
      if (opts && opts.register && typeof aeRegisterPhone === "function"){
        aeRegisterPhone({ id: "db:" + p.srcKey + "|" + p.name, name: p.name, rig: p.rig, group: "db", entry: p });
      }
    });
  } finally {
    if (bulk){
      AE_REG_BULK = false;
      try { if (typeof aeRenderPhoneSelect === "function") aeRenderPhoneSelect(); } catch (e2){}
      try { if (typeof dbRenderResults === "function") dbRenderResults(); } catch (e3){}
    }
  }
  return { added: added, rejected: rejected };
}

function dbExtSeenFromPhones(list){
  var seen = {};

  if (Array.isArray(list)){
    for (var _i=0, _n=list.length; _i<_n; _i++){ var p=list[_i]; if (p===undefined && !(_i in list)) continue; seen[((p.name || "") + "|" + (p.srcKey || "")).toLowerCase()] = 1; }
  } else list.forEach(function(p){ seen[((p.name || "") + "|" + (p.srcKey || "")).toLowerCase()] = 1; });
  return seen;
}

function dbExtPointWhy(pt, i){
  if (!Array.isArray(pt)) return "Pack points: điểm " + i + " không phải cặp [tần số, dB].";
  var f = pt[0], v = pt[1];
  if (typeof f !== "number") return "Pack points: điểm " + i + " tần số không phải số (" + (f === null ? "null" : (f === undefined ? "thiếu" : "loại " + typeof f)) + ").";
  if (f !== f) return "Pack points: điểm " + i + " tần số là NaN.";
  if (!isFinite(f)) return "Pack points: điểm " + i + " tần số vô hạn (" + f + ").";
  if (f <= 0) return "Pack points: điểm " + i + " tần số phải > 0 (nhận " + f + ").";
  if (typeof v !== "number") return "Pack points: điểm " + i + " dB không phải số (" + (v === null ? "null" : (v === undefined ? "thiếu" : "loại " + typeof v)) + ").";
  if (v !== v) return "Pack points: điểm " + i + " dB là NaN.";
  if (!isFinite(v)) return "Pack points: điểm " + i + " dB vô hạn (" + v + ").";
  return "";
}

var _dbGridLog = null;

function dbExtNormalizePoints(points){

  if (!Array.isArray(points) || points.length < 2) throw new Error("Pack points cần ít nhất 2 điểm [tần số, dB].");

  var _pn = points.length;
  for (var _vi = 0; _vi < _pn; _vi++){
    var _pt = points[_vi];
    if (_pt === undefined && !(_vi in points)) continue;
    var _why = dbExtPointWhy(_pt, _vi);
    if (_why) throw new Error(_why);
  }

  var pts = points.slice();

  var _sorted = true;
  var _pf = (pts.length > 1 && (0 in pts)) ? pts[0][0] : 0;
  for (var _si = 1; _si < pts.length; _si++){
    if (!((_si - 1) in pts) || !(_si in pts)){ _sorted = false; break; }
    var _cf = pts[_si][0];
    if (_pf > _cf){ _sorted = false; break; }
    _pf = _cf;
  }
  if (!_sorted) pts.sort(function(a, b){ return a[0] - b[0]; });
  if (!_dbGridLog){ _dbGridLog = new Array(DB_GRID.length); for (var _gl = 0; _gl < DB_GRID.length; _gl++) _dbGridLog[_gl] = Math.log(DB_GRID[_gl]); }
  var logPts = new Array(pts.length);
  function lg(i){ var v = logPts[i]; if (v === undefined){ v = Math.log(pts[i][0]); logPts[i] = v; } return v; }
  var _pl = pts.length - 1;
  var _pf0 = pts[0][0], _pv0 = pts[0][1], _pfL = pts[_pl][0], _pvL = pts[_pl][1];
  var at1k;
  if (1000 <= _pf0) at1k = _pv0;
  else if (1000 >= _pfL) at1k = _pvL;
  else {
    var _lo = 0, _hi = _pl;
    while (_hi - _lo > 1){ var _m = (_lo + _hi) >> 1; if (pts[_m][0] <= 1000) _lo = _m; else _hi = _m; }
    var _t1 = (Math.log(1000) - lg(_lo)) / (lg(_hi) - lg(_lo));
    at1k = pts[_lo][1] + _t1 * (pts[_hi][1] - pts[_lo][1]);
  }
  var out = new Array(DB_GRID.length);
  var _glog = _dbGridLog, _glen = DB_GRID.length;
  var _p = 0, _lgP = 0, _lgP1 = 0, _pvP = 0, _pvP1 = 0, _lgFor = -1;
  for (var _gi = 0; _gi < _glen; _gi++){
    var _f = DB_GRID[_gi];
    var _v;
    if (_f <= _pf0) _v = _pv0;
    else if (_f >= _pfL) _v = _pvL;
    else {
      while (_p + 1 <= _pl && pts[_p + 1][0] <= _f) _p++;
      if (_lgFor !== _p){ _lgP = lg(_p); _lgP1 = lg(_p + 1); _pvP = pts[_p][1]; _pvP1 = pts[_p + 1][1]; _lgFor = _p; }
      var _t = (_glog[_gi] - _lgP) / (_lgP1 - _lgP);
      _v = _pvP + _t * (_pvP1 - _pvP);
    }
    out[_gi] = _v - at1k;
  }
  return out;
}
function dbExtParseCsv(text){

  var pts = [];
  var _lines = text.split(/\r?\n/);
  for (var _li = 0; _li < _lines.length; _li++){
    var raw = _lines[_li].trim();
    if (!raw) continue;
    var first = raw.charAt(0);
    if (first === "*" || first === "#" || first === ";") continue;
    var delim = raw.indexOf("\t") >= 0 ? "\t" : (raw.indexOf(";") >= 0 ? ";" : (raw.indexOf(",") >= 0 ? "," : " "));
    var _t0, _t1, _tn = 0;
    if (delim === " "){
      var _parts = raw.split(/\s+/);
      for (var _pi = 0; _pi < _parts.length && _tn < 2; _pi++){
        var _tok = _dbTokClean(_parts[_pi]);
        if (_tok.length > 0){ if (_tn === 0) _t0 = _tok; else _t1 = _tok; _tn++; }
      }
    } else {

      var _start = 0, _dc = delim.charCodeAt(0);
      for (var _ci = 0; _ci <= raw.length && _tn < 2; _ci++){
        if (_ci === raw.length || raw.charCodeAt(_ci) === _dc){
          var _tok2 = _dbTokClean(raw.slice(_start, _ci));
          if (_tok2.length > 0){ if (_tn === 0) _t0 = _tok2; else _t1 = _tok2; _tn++; }
          _start = _ci + 1;
        }
      }
    }
    if (_tn < 2) continue;
    if ((delim === ";" || delim === "\t" || delim === " ") && /^-?\d+,\d+$/.test(_t0)) _t0 = _t0.replace(",", ".");
    if ((delim === ";" || delim === "\t" || delim === " ") && /^-?\d+,\d+$/.test(_t1)) _t1 = _t1.replace(",", ".");
    var f = parseFloat(_t0), v = parseFloat(_t1);
    if (isFinite(f) && isFinite(v) && f > 0 && f <= 100000) pts.push([f, v]);
  }
  pts.sort(function(a, b){ return a[0] - b[0]; });
  return pts;
}

function dbExtPackFromJson(obj){

  var raw = Array.isArray(obj) ? obj : (obj && Array.isArray(obj.entries) ? obj.entries : null);
  if (!raw) throw new Error("Pack JSON cần là mảng entries hoặc { entries: [...] }.");
  var out = [], rejected = [];
  raw.forEach(function(e){
    try {
      var name = (e && (e.n || e.name)) || "(không tên)";
      if (e && e.v && typeof e.v === "string"){
        out.push({ n: e.n || e.name, b: e.b || e.brand || "", t: e.t || e.type || "",
          r: e.r || e.rig || "other", rl: e.rl || e.rigLabel || "Rig khác / chưa xác định",
          s: e.s || e.source || "pack", src: e.src || "", v: e.v });
        return;
      }
      var vals = null;
      if (e && e.points && e.points.length >= 2) vals = dbExtNormalizePoints(e.points);
      else if (e && e.values && e.values.length === DB_GRID.length){
        vals = e.values.slice();

        for (var _vi = 0, _vn = vals.length; _vi < _vn; _vi++){
          var _vv = vals[_vi];
          if (_vv === undefined && !(_vi in vals)) continue;
          if (typeof _vv !== "number" || !isFinite(_vv)) throw new Error("Pack values: điểm " + _vi + " không phải số dB hữu hạn.");
        }
      }
      if (!vals) throw new Error("Mục pack thiếu v / points / values (121 điểm): " + name);
      out.push({ n: e.n || e.name, b: e.b || e.brand || "", t: e.t || e.type || "",
        r: e.r || e.rig || "other", rl: e.rl || e.rigLabel || "Rig khác / chưa xác định",
        s: e.s || e.source || "pack", src: e.src || "", v: dbEncodeV(vals) });
    } catch (err){
      rejected.push({ n: (e && (e.n || e.name)) || "(không tên)", s: (e && e.s) || "?", r: err && err.message ? err.message : String(err) });
    }
  });
  return { entries: out, rejected: rejected };
}
function dbExtSaveImported(entries){
  var store = dbExtReadStore();
  var seen = {};
  store.forEach(function(e){ seen[((e.n || "") + "|" + (e.s || "")).toLowerCase()] = 1; });
  entries.forEach(function(e){
    var key = ((e.n || "") + "|" + (e.s || "")).toLowerCase();
    if (!seen[key]){ seen[key] = 1; store.push(e); }
  });
  dbExtWriteStore(store);
  return store.length;
}
function dbExtLoadCached(){
  var store = dbExtReadStore();
  if (!store.length) return { added: [], rejected: [], stored: 0, note: "empty" };
  var res = dbExtAddEntries(store, DB_PHONES, dbExtSeenFromPhones(DB_PHONES), { register: true });
  return { added: res.added, rejected: res.rejected, stored: store.length, note: "loaded" };
}

function dbExtRejText(rejected){
  if (!Array.isArray(rejected) || !rejected.length) return "";

  var out = "";
  for (var i = 0, _rjN = rejected.length; i < _rjN; i++){
    var r = rejected[i];
    if (r === undefined && !(i in rejected)){ out += (i ? "; " : ""); continue; }
    var n = (r && typeof r.n === "string" && r.n) ? r.n : "(không tên)";
    var s = (r && typeof r.s === "string" && r.s) ? r.s : "?";
    var why = (r && typeof r.r === "string" && r.r) ? r.r : "?";
    out += (i ? "; " : "") + n + " (" + s + "): " + why;
  }
  return out;
}
function dbExtSelfCheck(){
  var notes = [], ok = true;
  var beforePhones = DB_PHONES.length;
  var beforeAe = (typeof AE_PHONES !== "undefined") ? Object.keys(AE_PHONES).length : 0;

  var hd = null;
  for (var hi = 0; hi < DB_PHONES.length; hi++) if (DB_PHONES[hi].name === "Sennheiser HD 600"){ hd = DB_PHONES[hi]; break; }
  if (!hd) hd = DB_PHONES[0];

  var vals;
  if (Array.isArray(hd.knots)){
    var _kn = hd.knots.length;
    vals = new Array(_kn);
    for (var _ki = 0; _ki < _kn; _ki++){ var _k = hd.knots[_ki]; if (_k === undefined && !(_ki in hd.knots)) continue; vals[_ki] = _k[1]; }
  } else vals = hd.knots.map(function(k){ return k[1]; });
  var enc = dbEncodeV(vals), dec = dbDecodeV(enc), maxErr = 0, i;
  for (i = 0; i < vals.length; i++){ var d = Math.abs(dec[i] - vals[i]); if (d > maxErr) maxErr = d; }
  if (dec.length !== DB_GRID.length || maxErr > 0.05){ ok = false; notes.push("round-trip HD 600 lệch " + maxErr.toFixed(3) + " dB (ngưỡng 0,05)"); }

  try { dbEncodeV([-65]); ok = false; notes.push("dbEncodeV(-65) không throw"); } catch (e) {}
  try { dbEncodeV([NaN]); ok = false; notes.push("dbEncodeV(NaN) không throw"); } catch (e) {}
  try { dbEncodeV([69.5]); } catch (e) { ok = false; notes.push("dbEncodeV(69,5) throw sai: " + e.message); }

  var testList = [], testSeen = {};
  var validA = { n: "Kiểm tra On-Demand A", b: "", t: "", r: "other", rl: "Rig khác / chưa xác định", s: "selfcheck", v: enc };
  var _vals1;
  if (Array.isArray(vals)){
    var _vn = vals.length;
    _vals1 = new Array(_vn);
    for (var _vi = 0; _vi < _vn; _vi++){ var _v = vals[_vi]; if (_v === undefined && !(_vi in vals)) continue; _vals1[_vi] = _v + 1; }
  } else _vals1 = vals.map(function(v){ return v + 1; });
  var validB = { n: "Kiểm tra On-Demand B", b: "", t: "", r: "other", rl: "Rig khác / chưa xác định", s: "selfcheck", v: dbEncodeV(_vals1) };
  var badGrid = { n: "Hỏng lưới", b: "", t: "", r: "other", rl: "Rig khác / chưa xác định", s: "selfcheck", v: dbEncodeV(vals.slice(0, 100)) };
  var badNaN = { n: "Hỏng NaN", b: "", t: "", r: "other", rl: "Rig khác / chưa xác định", s: "selfcheck", v: new Array(121 + 1).join("!!") };
  var dup = { n: "Kiểm tra On-Demand A", b: "", t: "", r: "other", rl: "Rig khác / chưa xác định", s: "selfcheck", v: enc };
  var trial = dbExtAddEntries([validA, validB, badGrid, badNaN, dup], testList, testSeen, {});
  if (trial.added.length !== 2 || trial.rejected.length !== 3){ ok = false; notes.push("nạp thử: thêm " + trial.added.length + " (cần 2), loại " + trial.rejected.length + " (cần 3)"); }

  var rejText = dbExtRejText(trial.rejected);
  if (rejText.indexOf("Hỏng lưới") < 0 || rejText.indexOf("Hỏng NaN") < 0 || rejText.indexOf("trùng tên + nguồn") < 0){ ok = false; notes.push("dbExtRejText thiếu tên/lý do mục loại: " + rejText); }
  if (dbExtRejText([]) !== ""){ ok = false; notes.push("dbExtRejText([]) phải trả chuỗi rỗng"); }

  var whyNull = dbExtPointWhy([4000, null], 2), whyInf = dbExtPointWhy([4000, Infinity], 2);
  if (whyNull.indexOf("null") < 0 || whyInf.indexOf("vô hạn") < 0 || whyNull === whyInf){ ok = false; notes.push("dbExtPointWhy chưa phân biệt null/Infinity: " + whyNull + " / " + whyInf); }
  if (dbExtPointWhy([4000, -4], 2) !== ""){ ok = false; notes.push("dbExtPointWhy([4000,-4]) phải trả chuỗi rỗng"); }

  var dirtyList = [], dirtySeen = {};
  var arrV = []; for (var avi = 0; avi < 242; avi++) arrV.push("aa");
  var trialD = dbExtAddEntries([null, { n: "Ban mang", b: "", t: "", r: "other", rl: "", s: "selfcheck", v: arrV },
    { n: "Ban object", b: "", t: "", r: "other", rl: "", s: "selfcheck", v: { length: 242 } },
    { n: "Kiểm tra On-Demand C", b: "", t: "", r: "other", rl: "Rig khác / chưa xác định", s: "selfcheck", v: enc }], dirtyList, dirtySeen, {});
  if (trialD.added.length !== 1 || trialD.rejected.length !== 3){ ok = false; notes.push("muc ban kho pack: thêm " + trialD.added.length + " (cần 1), loại " + trialD.rejected.length + " (cần 3)"); }

  var seenCopy = dbExtSeenFromPhones(DB_PHONES);
  var realDup = { n: DB_PHONES[0].name, b: "", t: "", r: "other", rl: "Rig khác / chưa xác định", s: DB_PHONES[0].srcKey, v: enc };
  var trial2 = dbExtAddEntries([realDup], [], seenCopy, {});
  if (trial2.added.length !== 0 || trial2.rejected.length !== 1){ ok = false; notes.push("trùng kho thật không bị chặn"); }

  var afterPhones = DB_PHONES.length;
  var afterAe = (typeof AE_PHONES !== "undefined") ? Object.keys(AE_PHONES).length : 0;
  if (afterPhones !== beforePhones || afterAe !== beforeAe){ ok = false; notes.push("số lượng kho lệch sau self-check"); }
  return { pass: ok, maxErr: maxErr, hdName: hd.name, added: trial.added.length, rejected: trial.rejected.length,
    beforePhones: beforePhones, afterPhones: afterPhones,
    detail: ok ? ("round-trip " + hd.name + ": sai số " + maxErr.toFixed(3) + " dB trên 121 điểm · nạp thử: 2 hợp lệ vào, 3 hỏng bị loại (lệch lưới/NaN/trùng) · trùng kho thật bị chặn · kho giữ nguyên " + beforePhones + " mục · mục bẩn (null/v-mảng) bị loại không ném")
      : notes.join(" · ") };
}

var _dbExtInfoEl = $("dbExtInfo"), _dbFetchGhPathEl = $("dbFetchGhPath");
function dbExtSetInfo(t){ try { var el = _dbExtInfoEl; if (el) el.textContent = t; } catch (e){} }
(function dbExtBindUI(){
  try {
    var loadBtn = $("dbLoadExtBtn");
    if (loadBtn) loadBtn.addEventListener("click", function(){
      var r = dbExtLoadCached();
      if (r.note === "empty") dbExtSetInfo("Chưa có gói nào được lưu — nhập file pack hoặc tải từ GitHub rồi bấm lại (gói sẽ được lưu vào localStorage của trình duyệt này, không gửi máy chủ).");
      else {

        var _an = "";
        if (Array.isArray(r.added)){
          for (var _ai = 0, _an2 = r.added.length; _ai < _an2; _ai++){
            var _ap = r.added[_ai];
            var _as = (_ap === undefined && !(_ai in r.added)) ? "" : _ap.name;
            _an += (_ai ? ", " : "") + (_as == null ? "" : _as);
          }
        } else _an = r.added.map(function(p){ return p.name; }).join(", ");
        dbExtSetInfo("Đã nạp gói mở rộng từ bộ nhớ máy khách: thêm " + r.added.length + " tai nghe mới vào kho (" + _an + ") · bỏ qua " + (r.stored - r.added.length - r.rejected.length) + " mục đã có · loại " + r.rejected.length + " mục hỏng." + (r.rejected.length ? " (" + dbExtRejText(r.rejected) + ")" : ""));
      }
    });
    var fileInput = $("dbPackFileInput");
    if (fileInput) fileInput.addEventListener("change", function(){
      var files = this.files || [];
      if (!files.length) return;
      var pending = files.length, addedAll = 0, rejAll = 0, msgs = [];
      Array.prototype.forEach.call(files, function(f){
        var rd = new FileReader();
        rd.onload = function(){
          try {
            var text = String(rd.result || "");
            var entries, packRejected = [];

            var _tc = "";
            for (var _ti = 0; _ti < text.length; _ti++){
              var _cc = text.charCodeAt(_ti);
              if (_cc === 32 || (_cc >= 9 && _cc <= 13) || _cc === 160 || _cc === 65279 || _cc === 5760 || (_cc >= 8192 && _cc <= 8202) || _cc === 8232 || _cc === 8233 || _cc === 8239 || _cc === 8287 || _cc === 12288) continue;
              _tc = text[_ti]; break;
            }
            if (_tc === "{" || _tc === "["){
              var pack = dbExtPackFromJson(JSON.parse(text));
              entries = pack.entries; packRejected = pack.rejected;
            }
            else {
              var pts = dbExtParseCsv(text);
              if (pts.length < 2) throw new Error("CSV không đọc được điểm đo (cần ít nhất 2 dòng tần số, dB).");
              var vals = dbExtNormalizePoints(pts);

              var _pfFn = f.name; var _pfT = typeof _pfFn === "string" ? _pfFn.slice(-4).toLowerCase() : "";
              entries = [{ n: (_pfT === ".csv" || _pfT === ".txt") ? _pfFn.slice(0, -4) : (typeof _pfFn === "string" ? (_pfFn.slice(-5).toLowerCase() === ".json" ? _pfFn.slice(0, -5) : _pfFn) : _pfFn.replace(/\.(csv|txt|json)$/i, "")), b: "", t: "", r: "other", rl: "Rig khác / chưa xác định", s: "pack-file", v: dbEncodeV(vals) }];
            }
            var res = dbExtAddEntries(entries, DB_PHONES, dbExtSeenFromPhones(DB_PHONES), { register: true });
            dbExtSaveImported(entries.filter(function(e){ return dbValidateEntry(e) === null; }));
            addedAll += res.added.length; rejAll += res.rejected.length + packRejected.length;
            var allRej = res.rejected.concat(packRejected);
            if (allRej.length) msgs.push(f.name + ": loại " + allRej.length + " (" + dbExtRejText(allRej) + ")");
          } catch (e){ msgs.push(f.name + ": lỗi " + e.message); }
          if (--pending === 0) dbExtSetInfo("Nhập gói mở rộng: thêm " + addedAll + " tai nghe mới · loại " + rejAll + " mục." + (msgs.length ? " " + msgs.join(" ") : ""));
        };
        rd.readAsText(f);
      });
    });
    var fetchBtn = $("dbFetchGhBtn");
    if (fetchBtn) fetchBtn.addEventListener("click", async function(){
      var pathEl = _dbFetchGhPathEl;
      var path = pathEl ? pathEl.value.trim() : "";
      if (!path){ dbExtSetInfo("Nhập đường dẫn results/... của file CSV trên GitHub AutoEq trước (ví dụ: results/<nguồn>/<target>/<tên>.csv — xem cấu trúc trong repo AutoEq)."); return; }
      var url = path;
      if (url.indexOf("https://raw.githubusercontent.com/") !== 0){
        url = "https://raw.githubusercontent.com/jaakkopasanen/AutoEq/master/results/" + url.replace(/^\/+/, "");
      }
      dbExtSetInfo("Đang tải " + url + " …");
      try {
        var resp = await fetch(url);
        if (!resp.ok) throw new Error("HTTP " + resp.status);
        var text = await resp.text();
        var pts = dbExtParseCsv(text);
        if (pts.length < 2) throw new Error("CSV tải về không đọc được điểm đo.");
        var vals = dbExtNormalizePoints(pts);

        var _bs = url.slice(url.lastIndexOf("/") + 1), _bt = _bs.slice(-4).toLowerCase();
        var base = (_bt === ".csv" || _bt === ".txt") ? _bs.slice(0, -4) : _bs;
        var entry = { n: decodeURIComponent(base), b: "", t: "", r: "other", rl: "Rig khác / chưa xác định", s: "github-autoeq", v: dbEncodeV(vals) };
        var res = dbExtAddEntries([entry], DB_PHONES, dbExtSeenFromPhones(DB_PHONES), { register: true });
        if (res.added.length) dbExtSaveImported([entry]);

        if (res.added.length) dbExtSetInfo("Đã tải từ GitHub AutoEq: thêm “" + entry.n + "” vào kho (chuẩn hoá 0 dB @ 1 kHz, nội suy lên lưới 121 điểm, đã qua dbValidateEntry).");
        else {
          var _rjEn = entry.n, _rj = "";
          if (Array.isArray(res.rejected)){
            for (var _rjI = 0, _rjN = res.rejected.length; _rjI < _rjN; _rjI++){
              if (_rjI) _rj += "; ";
              var _rjX = res.rejected[_rjI];
              if (_rjX === undefined && !(_rjI in res.rejected)) continue;
              var _rjV = _rjX.r;
              _rj += (_rjV === null || _rjV === undefined) ? "" : _rjV;
            }
          } else _rj = res.rejected.map(function(r){ return r.r; }).join("; ");
          dbExtSetInfo("Không thêm được “" + _rjEn + "”: " + _rj);
        }
      } catch (e){
        dbExtSetInfo("Tải từ GitHub thất bại (" + e.message + ") — kiểm tra lại đường dẫn results/... hoặc mạng/CORS, kho không đổi.");
      }
    });
  } catch (e){}
})();

function dbAttribution(e){
  if (!e || typeof e !== "object" || Array.isArray(e) || typeof e.s !== "string" || typeof e.rl !== "string") return "Đường cong đáp tuyến từ cơ sở dữ liệu tai nghe tích hợp; nguồn đo và rig chưa xác định. Dữ liệu thuộc về nguồn đo.";
  if (e.src === "Squiglink") return "Đường cong đáp tuyến từ cơ sở dữ liệu Squiglink của " + e.s + ", rig " + e.rl + ". Lấy dữ liệu ngày 2026-10-28 từ mạng Squiglink (squig.link); đã resample về lưới 1/12 octave (121 điểm, chuẩn hoá 0 dB @ 1 kHz) khi đóng gói app. Dữ liệu thuộc về nguồn đo.";
  return "Đường cong đáp tuyến GỐC từ dự án AutoEq (github.com/jaakkopasanen/AutoEq, thư mục results/), nguồn đo: " + e.s + ", rig " + e.rl + ". Lấy dữ liệu ngày " + (typeof DB_BUILD !== "undefined" ? DB_BUILD.date : "—") + "; đã resample về lưới 1/12 octave (121 điểm, chuẩn hoá 0 dB @ 1 kHz) khi đóng gói app. Dữ liệu thuộc về nguồn đo và dự án AutoEq (MIT).";
}
var DB_PHONES = [];
var DB_RUNTIME_REJECTED = [];
(function dbBuildPhones(){
  var raw = (typeof DB_RAW !== "undefined") ? DB_RAW : [];
  var seen = {};
  raw.forEach(function(e){
    var err, vals;
    if (!e || !e.n || typeof e.v !== "string") err = "thiếu trường dữ liệu";
    else if (e.v.length % 2) err = "chuỗi dữ liệu lệch cặp ký tự (độ dài lẻ)";
    else { vals = dbDecodeV(e.v); err = dbValidateVals(vals); }
    if (err){ DB_RUNTIME_REJECTED.push({ n: (e && e.n) || "(không tên)", s: (e && e.s) || "?", r: err }); return; }
    var key = (e.n + "|" + e.s).toLowerCase();
    if (seen[key]){ DB_RUNTIME_REJECTED.push({ n: e.n, s: e.s, r: "trùng tên + nguồn trong dữ liệu đã nhúng" }); return; }
    seen[key] = 1;
    DB_PHONES.push({ name: e.n, brand: e.b, type: e.t, rig: e.r, rigLabel: e.rl,
      source: (e.src === "Squiglink" ? "Squiglink · " : "AutoEq · ") + e.s, srcKey: e.s,
      knots: dbMakeKnots(vals),
      attribution: dbAttribution(e) });
  });
})();
var DB = { cur: null };
function dbLev(a, b){
  if (typeof a !== "string" || typeof b !== "string") return NaN;
  var m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  var prev = [], cur = [], i, j;
  for (j = 0; j <= n; j++) prev[j] = j;
  for (i = 1; i <= m; i++){
    cur[0] = i;
    for (j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    var t = prev; prev = cur; cur = t;
  }
  return prev[n];
}

var _levPrev = [], _levCur = [];

function dbLevCap8(a, b){
  if (typeof a !== "string" || typeof b !== "string") return 8;
  var m = a.length, n = b.length;
  if (m < n){ var _ta = a; a = b; b = _ta; var _tm = m; m = n; n = _tm; }
  if (!m) return n > 8 ? 8 : n;
  if (!n) return m > 8 ? 8 : m;
  var K = 7, INF = 8;
  var prev = _levPrev, cur = _levCur, i, j;
  if (prev.length < n + 1){ prev.length = n + 1; cur.length = n + 1; }
  for (j = 0; j <= n && j <= K + 1; j++) prev[j] = j <= K ? j : INF;
  for (i = 1; i <= m; i++){
    var jLow = Math.max(0, i - K), jHigh = Math.min(n, i + K);
    var _ai = a.charCodeAt(i - 1);
    cur[jLow === 0 ? 0 : jLow - 1] = jLow === 0 ? (i <= K ? i : INF) : INF;
    for (j = Math.max(1, jLow); j <= jHigh; j++){
      var cost = _ai === b.charCodeAt(j - 1) ? 0 : 1;
      var del = prev[j] + 1;
      var ins = cur[j - 1] + 1;
      var sub = prev[j - 1] + cost;
      var v = del < ins ? del : ins; if (sub < v) v = sub; if (v > INF) v = INF;
      cur[j] = v;
    }
    if (jHigh < n) cur[jHigh + 1] = INF;
    var _allInf = true;
    for (var _cj = jLow; _cj <= jHigh; _cj++){ if (cur[_cj] !== INF){ _allInf = false; break; } }
    if (_allInf) return INF;
    var t = prev; prev = cur; cur = t;
  }
  return prev[n];
}

function dbLevCapN(a, b, cap){
  var _capOk = typeof cap === "number" && isFinite(cap) && cap >= 0 && Math.floor(cap) === cap;
  if (typeof a !== "string" || typeof b !== "string") return _capOk ? cap + 1 : NaN;
  var m = a.length, n = b.length;
  if (!_capOk) return (m > n ? m : n) + 1;
  if (m < n){ var _ta = a; a = b; b = _ta; var _tm = m; m = n; n = _tm; }
  if (!m) return n > cap ? cap + 1 : n;
  if (!n) return m > cap ? cap + 1 : m;
  var K = cap, INF = cap + 1;
  var prev = _levPrev, cur = _levCur, i, j;
  if (prev.length < n + 1){ prev.length = n + 1; cur.length = n + 1; }
  for (j = 0; j <= n && j <= K + 1; j++) prev[j] = j <= K ? j : INF;
  for (i = 1; i <= m; i++){
    var jLow = Math.max(0, i - K), jHigh = Math.min(n, i + K);
    var _ai = a.charCodeAt(i - 1);
    cur[jLow === 0 ? 0 : jLow - 1] = jLow === 0 ? (i <= K ? i : INF) : INF;
    for (j = Math.max(1, jLow); j <= jHigh; j++){
      var cost = _ai === b.charCodeAt(j - 1) ? 0 : 1;
      var del = prev[j] + 1;
      var ins = cur[j - 1] + 1;
      var sub = prev[j - 1] + cost;
      var v = del < ins ? del : ins; if (sub < v) v = sub; if (v > INF) v = INF;
      cur[j] = v;
    }
    if (jHigh < n) cur[jHigh + 1] = INF;
    var _allInf = true;
    for (var _cj = jLow; _cj <= jHigh; _cj++){ if (cur[_cj] !== INF){ _allInf = false; break; } }
    if (_allInf) return INF;
    var t = prev; prev = cur; cur = t;
  }
  return prev[n];
}

var _dbScoreCache = new Map();

var _dbScoreQCache = new Map();

function dbScoreBase(q, name){
  var _qe;
  if (typeof q === "string"){
    _qe = _dbScoreQCache.get(q);
    if (!_qe){
      var _Q0 = dbNormStr(q);
      _qe = { Q: _Q0, qc: _Q0.replace(/ /g, ""), qtoks: _Q0.split(" ") };
      _dbScoreQCache.set(q, _qe);
      if (_dbScoreQCache.size > 1024) _dbScoreQCache.delete(_dbScoreQCache.keys().next().value);
    }
  } else {
    var _Qn = dbNormStr(q);
    _qe = { Q: _Qn, qc: _Qn.replace(/ /g, ""), qtoks: _Qn.split(" ") };
  }
  var Q = _qe.Q;
  var _nk = typeof name === "string" ? name : "";
  var _ce = _dbScoreCache.get(_nk);
  if (!_ce){
    var _N0 = dbNormStr(name);
    _ce = { N: _N0, nc: _N0.replace(/ /g, ""), toks: _N0.split(" ") };
    _dbScoreCache.set(_nk, _ce);
    if (_dbScoreCache.size > 8192) _dbScoreCache.delete(_dbScoreCache.keys().next().value);
  }
  var N = _ce.N, nc = _ce.nc;
  if (!Q) return 1;
  var qc = _qe.qc, score = 0;
  if (N.indexOf(Q) >= 0) score += 100;
  if (nc.indexOf(qc) >= 0) score += 80;
  var _qt = _qe.qtoks, _nt = _ce.toks;
  for (var _ti = 0; _ti < _qt.length; _ti++){
    var tok = _qt[_ti];
    if (!tok) continue;
    if (_nt.indexOf(tok) >= 0) score += 30;
    else if (nc.indexOf(tok) >= 0) score += 18;
    else {

      var _sp = -1, _sok = true;
      for (var _si = 0; _si < tok.length; _si++){ _sp = nc.indexOf(tok[_si], _sp + 1); if (_sp < 0){ _sok = false; break; } }
      if (_sok) score += 8;
    }
  }
  return score;
}
function dbScore(q, name){
  var sc = dbScoreBase(q, name);
  var _qe = (typeof q === "string") ? _dbScoreQCache.get(q) : null;
  var Qv, qcv;
  if (_qe){ Qv = _qe.Q; qcv = _qe.qc; }
  else { Qv = dbNormStr(q); qcv = Qv.replace(/ /g, ""); }
  if (!Qv) return sc;
  var _ce = _dbScoreCache.get(typeof name === "string" ? name : "");
  var nc = _ce ? _ce.nc : dbNormStr(name).replace(/ /g, "");
  if (Math.abs(qcv.length - nc.length) < 8) sc += Math.max(0, 24 - dbLevCap8(qcv, nc) * 3);
  return sc;
}
var _dbSearchEl = $("dbSearch"), _dbCountEl = $("dbCount"), _dbResultsEl = $("dbResults"), _expMsgEl = $("expMsg"), _aeTargetEl = $("aeTarget"), _hwProfileEl = $("hwProfile"), _geqTextEl = $("geqText"), _geqInfoEl = $("geqInfo"), _shareMsgEl = $("shareMsg"), _batchListEl = $("batchList"), _batchInfoEl = $("batchInfo"), _batchRunEl = $("batchRun"), _batchTextEl = $("batchText"), _batchTableEl = $("batchTable"), _tgtCmpInfoEl = $("tgtCmpInfo"), _tgtCmpRunEl = $("tgtCmpRun"), _tgtCmpTableEl = $("tgtCmpTable"), _aePreserveCharEl = $("aePreserveChar"), _dbErrEl = $("dbErr"), _dbInfoEl = $("dbInfo"), _dbRigSelEl = $("dbRigSel"), _batchSelInfoEl = $("batchSelInfo"), _batchSelAllEl = $("batchSelAll"), _batchSelNoneEl = $("batchSelNone"), _batchDownloadEl = $("batchDownload");
function dbRenderResults(){
  var q = _dbSearchEl.value;

  var list;
  if (!dbNormStr(q)){

    if (q.trim()) list = [];
    else if (Array.isArray(DB_PHONES)){
      var _dpLen = DB_PHONES.length;
      var _dpN = _dpLen < 24 ? _dpLen : 24;
      list = new Array(_dpN);
      for (var _dpi = 0; _dpi < _dpN; _dpi++){
        var _dp = DB_PHONES[_dpi];
        if (_dp === undefined && !(_dpi in DB_PHONES)) continue;
        list[_dpi] = { p: _dp, s: 1 };
      }
    } else list = DB_PHONES.slice(0, 24).map(function(p){ return { p: p, s: 1 }; });
  } else {

    var _n = DB_PHONES.length;
    var _base = new Array(_n);
    var _cnt = 0;
    for (var _di = 0; _di < _n; _di++){
      if (!(_di in DB_PHONES)) continue;
      _base[_di] = dbScoreBase(q, DB_PHONES[_di].name);
      _cnt++;
    }
    var _K = q.trim() ? 8 : 24;
    var _thresh = -Infinity;
    if (_cnt >= _K){

      var _top = [];
      for (var _vi = 0; _vi < _n; _vi++){
        if (!(_vi in _base)) continue;
        var _bv = _base[_vi];
        if (_top.length < _K || _bv > _top[_top.length - 1]){
          var _ip = _top.length;
          while (_ip > 0 && _top[_ip - 1] < _bv) _ip--;

          if (_K < 24){
            var _tl = _top.length, _nl = _tl < _K ? _tl + 1 : _K;
            for (var _sh = _nl - 1; _sh > _ip; _sh--) _top[_sh] = _top[_sh - 1];
            _top[_ip] = _bv; _top.length = _nl;
          } else {
            _top.splice(_ip, 0, _bv);
            if (_top.length > _K) _top.length = _K;
          }
        }
      }
      _thresh = _top[_K - 1];
    }

    var _qe2 = _dbScoreQCache.get(q);
    var _Qv2 = _qe2 ? _qe2.Q : dbNormStr(q);
    var _qc2 = _qe2 ? _qe2.qc : _Qv2.replace(/ /g, "");
    var _qclen2 = _qc2.length;
    var scored = [], _kSmall = _K < 24;
    for (var _di2 = 0; _di2 < _n; _di2++){
      var _bv2 = _base[_di2];
      if (_bv2 === undefined && !(_di2 in _base)) continue;
      if (_bv2 + 24 < _thresh) continue;
      var _dp2 = DB_PHONES[_di2];
      var _ds2 = _bv2;
      if (_Qv2){
        var _nm2 = _dp2.name; var _ce2 = _dbScoreCache.get(typeof _nm2 === "string" ? _nm2 : String(_nm2 || ""));
        var _nc2 = _ce2 ? _ce2.nc : dbNormStr(_dp2.name).replace(/ /g, "");

        var _cap2 = _ds2 >= 8 ? 7 : Math.floor((13 + _ds2) / 3);
        if (Math.abs(_qclen2 - _nc2.length) <= _cap2) _ds2 += Math.max(0, 24 - dbLevCapN(_qc2, _nc2, _cap2) * 3);
      }

      if (_ds2 > 10 && (scored.length < _K || _ds2 > scored[scored.length - 1].s)){
        var _ip2 = scored.length;
        while (_ip2 > 0 && scored[_ip2 - 1].s < _ds2) _ip2--;

        if (_kSmall){
          var _sl2 = scored.length, _sn2 = _sl2 < _K ? _sl2 + 1 : _K;
          for (var _sh2 = _sn2 - 1; _sh2 > _ip2; _sh2--) scored[_sh2] = scored[_sh2 - 1];
          scored[_ip2] = { p: _dp2, s: _ds2 }; scored.length = _sn2;
        } else {
          scored.splice(_ip2, 0, { p: _dp2, s: _ds2 });
          if (scored.length > _K) scored.length = _K;
        }
      }
    }
    list = scored;
  }
  var cnt = _dbCountEl;
  if (cnt) cnt.textContent = q.trim()
    ? "Tìm thấy "+list.length+" tai nghe khớp trong kho dữ liệu thật ("+DB_PHONES.length+" tai nghe — toàn bộ cũng có sẵn ở ô tìm kiếm Bước 1 của AutoEQ)."
    : "Kho dữ liệu thật: "+DB_PHONES.length+" tai nghe — hiển thị "+list.length+"/"+DB_PHONES.length+" đầu tiên (gõ để tìm nhanh trong toàn bộ kho; mọi tai nghe cũng có sẵn ở ô tìm kiếm Bước 1 của AutoEQ).";
  var box = _dbResultsEl;
  box.innerHTML = "";
  if (!list.length){

    box.innerHTML = '<p class="note" style="margin:4px 0">Không thấy tai nghe khớp “' + (q.indexOf("<") < 0 ? q : q.replace(/</g, "&lt;")) + '” trong kho tích hợp — hãy import file đo của bạn ở mục dưới.</p>';
    return;
  }

  if (Array.isArray(list)){
    for (var _dri = 0, _drn = list.length; _dri < _drn; _dri++){
      var _drx = list[_dri];
      if (_drx === undefined && !(_dri in list)) continue;
      let x = _drx;
    var b = document.createElement("button");
    b.className = "dbitem"; b.type = "button";
    b.innerHTML = '<span><span class="nm">' + x.p.name + '</span><span class="mt">' + x.p.brand + " · " + x.p.type + " · " + x.p.source + " · rig " + x.p.rigLabel + '</span></span><span class="rigbadge">' + (x.p.rig === "5128" ? "B&K 5128" : x.p.rig === "711" ? "711" : "rig khác") + '</span>';
    b.addEventListener("click", function(){ dbLoadPhone(x.p); });
    box.appendChild(b);
    }
  } else list.forEach(function(x){
    var b = document.createElement("button");
    b.className = "dbitem"; b.type = "button";
    b.innerHTML = '<span><span class="nm">' + x.p.name + '</span><span class="mt">' + x.p.brand + " · " + x.p.type + " · " + x.p.source + " · rig " + x.p.rigLabel + '</span></span><span class="rigbadge">' + (x.p.rig === "5128" ? "B&K 5128" : x.p.rig === "711" ? "711" : "rig khác") + '</span>';
    b.addEventListener("click", function(){ dbLoadPhone(x.p); });
    box.appendChild(b);
  });
}
function dbLoadMeasurement(m){
  DB.cur = m;
  aeSetMeasurement(m.points, m.headphone, m.rig, "db5");

  if (typeof aeRegisterPhone === "function"){
    var isDb = m.format === "database";
    var pid = isDb ? ("db:" + (m.srcKey || "?") + "|" + m.headphone) : ("user:" + m.headphone);
    aeRegisterPhone({ id: pid, name: m.headphone, rig: m.rig, group: isDb ? "db" : "user", points: m.points });
    AE.phoneId = pid;
    if (typeof aeShowSelectedPhone === "function") aeShowSelectedPhone();
    if (typeof aeRenderStepResults === "function") aeRenderStepResults();
  }
  _dbErrEl.style.display = "none";

  var _dbH, _dbS, _dbA;
  _dbInfoEl.innerHTML = "Đã chọn tai nghe cho AutoEQ: <b>" + ((_dbH = String(m.headphone)).indexOf("<") < 0 ? _dbH : _dbH.replace(/</g, "&lt;")) + "</b> · rig <b>" + (AE_RIGLBL[m.rig] || m.rig) + "</b> · " + m.points.length + " điểm đo" +
    (m.format ? " · định dạng: <b>" + (DB_FMTLBL[m.format] || m.format) + "</b>" : "") +
    "<br>Nguồn: " + ((_dbS = String(m.source)).indexOf("<") < 0 ? _dbS : _dbS.replace(/</g, "&lt;")) +
    "<br>Attribution: " + ((_dbA = String(m.attribution || "—")).indexOf("<") < 0 ? _dbA : _dbA.replace(/</g, "&lt;")) +
    "<br>Tai nghe này đã xuất hiện và đang được chọn trong danh sách Bước 1 của panel AutoEQ. Giờ bạn có thể bấm “Bước 3 — Chạy AutoEQ” ở panel AutoEQ, chạy Hardware Constraint Solver, hoặc xuất file ở panel Universal Export.";
  expMetaLine();
}
function dbLoadPhone(entry){
  var m = { headphone: entry.name, rig: entry.rig, source: entry.source, attribution: entry.attribution, points: aeSamplePoints(entry), format: "database", srcKey: entry.srcKey };
  dbLoadMeasurement(m);
}

if (typeof aeRegisterPhone === "function"){
  AE_REG_BULK = true;
  DB_PHONES.forEach(function(p){
    aeRegisterPhone({ id: "db:" + p.srcKey + "|" + p.name, name: p.name, rig: p.rig, group: "db", entry: p });
  });
  AE_REG_BULK = false;
  aeRenderPhoneSelect();
}

if (typeof aeSelectPhone === "function" && typeof AE !== "undefined" && !AE.phoneId){
  aeSelectPhone("db:oratory1990|Sennheiser HD 600");
}

var DB_IDB_NAME = "webAutoEqDb";
var DB_IDB_VER = 1;
var DB_IDB_CHUNK = 200;
var DB_IDB_META_ID = "headphones-v1";
function dbIdbSig(phones){
  if (!Array.isArray(phones) || !phones.length) return null;
  var first = phones[0] && phones[0].name, last = phones[phones.length - 1] && phones[phones.length - 1].name;
  if (typeof first !== "string" || typeof last !== "string" || !first || !last) return null;
  var _h = 2166136261, _fv = new Float64Array(1), _uv = new Uint32Array(_fv.buffer);
  for (var _i = 0; _i < phones.length; _i++){
    var _p = phones[_i], _s = ((_p && _p.name) || "") + "|" + ((_p && _p.srcKey) || "") + "|" + ((_p && _p.brand) || "") + "|" + ((_p && _p.type) || "") + "|" + ((_p && _p.rig) || "") + "|" + ((_p && _p.rigLabel) || "") + "|" + ((_p && _p.source) || "") + "|" + ((_p && _p.attribution) || "") + "\n";
    for (var _j = 0; _j < _s.length; _j++){ _h ^= _s.charCodeAt(_j); _h = Math.imul(_h, 16777619); }
    var _ks = _p && _p.knots;
    if (_ks && _ks.length){
      _h ^= _ks.length; _h = Math.imul(_h, 16777619);
      for (var _k = 0; _k < _ks.length; _k++){
        var _kp = _ks[_k];
        if (!_kp){ _h ^= 2654435769; _h = Math.imul(_h, 16777619); continue; }
        _fv[0] = _kp[0]; _h ^= _uv[0]; _h = Math.imul(_h, 16777619); _h ^= _uv[1]; _h = Math.imul(_h, 16777619);
        _fv[0] = _kp[1]; _h ^= _uv[0]; _h = Math.imul(_h, 16777619); _h ^= _uv[1]; _h = Math.imul(_h, 16777619);
      }
    } else { _h ^= 2246822519; _h = Math.imul(_h, 16777619); }
  }
  return { count: phones.length, first: first, last: last, hash: _h >>> 0 };
}

function dbIdbChunkPhones(phones, size){
  var sz = typeof size === "number" ? Math.floor(size) : NaN;
  if (!isFinite(sz) || sz < 1) sz = DB_IDB_CHUNK;
  if (sz > 1000) sz = 1000;
  var items = [];
  (Array.isArray(phones) ? phones : []).forEach(function(p){
    if (!p || typeof p !== "object" || Array.isArray(p) || typeof p.name !== "string" || !p.name) return;
    if (!Array.isArray(p.knots) || !p.knots.length) return;
    var _knots = p.knots, _nk;
    _nk = new Array(_knots.length);
    for (var _ki = 0; _ki < _knots.length; _ki++){
      if (_ki in _knots){ var _k = _knots[_ki]; _nk[_ki] = Array.isArray(_k) ? [_k[0], _k[1]] : [undefined, undefined]; }
    }
    items.push({ name: p.name, brand: typeof p.brand === "string" ? p.brand : "", type: typeof p.type === "string" ? p.type : "", rig: typeof p.rig === "string" ? p.rig : "",
      rigLabel: typeof p.rigLabel === "string" ? p.rigLabel : "", source: typeof p.source === "string" ? p.source : "", srcKey: typeof p.srcKey === "string" ? p.srcKey : "",
      knots: _nk, attribution: typeof p.attribution === "string" ? p.attribution : "" });
  });
  var chunks = [];
  for (var i = 0; i < items.length; i += sz) chunks.push({ i: chunks.length, items: items.slice(i, i + sz) });
  return chunks;
}
function dbIdbRestorePhones(chunks, meta){
  var gridLen = (typeof DB_GRID !== "undefined" && DB_GRID.length) ? DB_GRID.length : 121;
  var phones = [], rejected = 0;
  if (!Array.isArray(chunks) || !chunks.length) return { phones: phones, rejected: rejected };
  var sorted = [];
  for (var _ci = 0; _ci < chunks.length; _ci++){
    var _ch = chunks[_ci];
    if (_ch === undefined && !(_ci in chunks)) continue;
    if (!_ch || typeof _ch !== "object" || Array.isArray(_ch)){ rejected++; continue; }
    sorted.push(_ch);
  }
  sorted.sort(function(a, b){
    var _ai = (typeof a.i === "number" && isFinite(a.i)) ? a.i : 0;
    var _bi = (typeof b.i === "number" && isFinite(b.i)) ? b.i : 0;
    return _ai - _bi;
  });
  for (var _si = 0, _sn = sorted.length; _si < _sn; _si++){
    var _items = sorted[_si].items;
    if (_items == null) continue;
    if (!Array.isArray(_items)){ rejected++; continue; }
    for (var _ii = 0, _in = _items.length; _ii < _in; _ii++){
      var it = _items[_ii];
      if (it === undefined && !(_ii in _items)) continue;
      var ok = it && typeof it.name === "string" && it.name && it.knots && it.knots.length === gridLen;
      if (ok) for (var k = 0; k < it.knots.length; k++){
        var kp = it.knots[k];
        if (!kp || kp.length !== 2 || typeof kp[0] !== "number" || !isFinite(kp[0]) || typeof kp[1] !== "number" || !isFinite(kp[1])){ ok = false; break; }
      }
      if (ok) phones.push(it); else rejected++;
    }
  }
  return { phones: phones, rejected: rejected };
}
function dbIdbVerifyCache(meta, phones){
  if (!meta) return { ok: false, why: "chưa có cache" };
  if (typeof meta !== "object" || Array.isArray(meta)) return { ok: false, why: "cache không hợp lệ" };
  var sig = dbIdbSig(phones);
  if (!sig) return { ok: false, why: "kho hiện tại rỗng" };
  if (meta.count !== sig.count) return { ok: false, why: "số lượng lệch (cache " + meta.count + " ≠ kho " + sig.count + ")" };
  if (meta.first !== sig.first || meta.last !== sig.last) return { ok: false, why: "tên đầu/cuối lệch" };
  if (meta.hash !== undefined && meta.hash !== sig.hash) return { ok: false, why: "danh sách tai nghe lệch (hash cache ≠ kho)" };
  if (typeof meta.chunks !== "number" || !isFinite(meta.chunks) || Math.floor(meta.chunks) !== meta.chunks || meta.chunks < 1) return { ok: false, why: "cache không có chunk" };
  return { ok: true, why: "khớp " + sig.count + " tai nghe" };
}
function dbIdbManifest(){
  return { name: "Web AutoEQ — DSP Core", short_name: "Web AutoEQ", start_url: ".", scope: ".",
    display: "standalone", background_color: "#0b0e13", theme_color: "#0b0e13",
    description: "Web AutoEQ — DSP Core: PEQ 10/20 band, AutoEQ, psychoacoustics, database tai nghe và export.",
    icons: [] };
}
function dbIdbSwSource(){
  return ["/* Web AutoEQ — Service Worker (sinh từ app, Nhóm 5 v2) */",
    "var CACHE = 'web-autoeq-v1';",
    "self.addEventListener('install', function(e){",
    "  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(['./', './manifest.json']); }).catch(function(){ }));",
    "  self.skipWaiting();",
    "});",
    "self.addEventListener('activate', function(e){",
    "  e.waitUntil(caches.keys().then(function(keys){ return Promise.all(keys.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); })); }));",
    "  self.clients.claim();",
    "});",
    "self.addEventListener('fetch', function(e){",
    "  if (e.request.method !== 'GET') return;",
    "  try { if (new URL(e.request.url).origin !== self.location.origin) return; } catch (err) { return; }",
    "  e.respondWith(caches.match(e.request).then(function(r){ return r || fetch(e.request); }));",
    "});"].join("\n");
}
function dbIdbOpen(cb, eb){
  if (typeof indexedDB === "undefined"){ eb(new Error("trình duyệt không hỗ trợ IndexedDB")); return; }
  var req;
  try { req = indexedDB.open(DB_IDB_NAME, DB_IDB_VER); }
  catch (e){ eb(e); return; }
  req.onupgradeneeded = function(){
    var db = req.result;
    if (!db.objectStoreNames.contains("meta")) db.createObjectStore("meta", { keyPath: "id" });
    if (!db.objectStoreNames.contains("chunks")) db.createObjectStore("chunks", { keyPath: "i" });
  };
  req.onsuccess = function(){ cb(req.result); };
  req.onerror = function(){ eb(req.error || new Error("không mở được IndexedDB")); };
}
function dbIdbSave(phones, cb, eb){
  var chunks = dbIdbChunkPhones(phones, DB_IDB_CHUNK);
  var sig = dbIdbSig(phones);
  if (!sig){ eb(new Error("kho hiện tại rỗng, không lưu cache")); return; }
  dbIdbOpen(function(db){
    var tx;
    try { tx = db.transaction(["meta", "chunks"], "readwrite"); }
    catch (e){ eb(e); return; }
    tx.objectStore("meta").put({ id: DB_IDB_META_ID, count: sig.count, first: sig.first, last: sig.last, hash: sig.hash,
      chunks: chunks.length, savedAt: new Date().toISOString() });
    var cs = tx.objectStore("chunks");
    cs.clear();
    chunks.forEach(function(ch){ cs.put(ch); });
    tx.oncomplete = function(){ cb({ count: sig.count, chunks: chunks.length }); };
    tx.onerror = function(){ eb(tx.error || new Error("ghi cache thất bại")); };
  }, eb);
}
function dbIdbLoad(cb, eb){
  dbIdbOpen(function(db){
    var tx;
    try { tx = db.transaction(["meta", "chunks"], "readonly"); }
    catch (e){ eb(e); return; }
    var metaReq = tx.objectStore("meta").get(DB_IDB_META_ID);
    var chunkReq = tx.objectStore("chunks").getAll();
    tx.oncomplete = function(){
      var meta = metaReq.result || null;
      if (!meta){ cb({ meta: null, phones: [], rejected: 0 }); return; }
      var restored = dbIdbRestorePhones(chunkReq.result || [], meta);
      cb({ meta: meta, phones: restored.phones, rejected: restored.rejected });
    };
    tx.onerror = function(){ eb(tx.error || new Error("đọc cache thất bại")); };
  }, eb);
}
function dbIdbClear(cb, eb){
  dbIdbOpen(function(db){
    var tx;
    try { tx = db.transaction(["meta", "chunks"], "readwrite"); }
    catch (e){ eb(e); return; }
    tx.objectStore("meta").clear();
    tx.objectStore("chunks").clear();
    tx.oncomplete = function(){ cb(); };
    tx.onerror = function(){ eb(tx.error || new Error("xoá cache thất bại")); };
  }, eb);
}
var _dbIdbStatusEl, _dbIdbSwStatusEl;
function dbIdbSetStatus(t){
  var el = _dbIdbStatusEl===undefined?(_dbIdbStatusEl=$("dbIdbStatus")):_dbIdbStatusEl; if (el) el.textContent = t;
}
function dbIdbSetSwStatus(t){
  var el = _dbIdbSwStatusEl===undefined?(_dbIdbSwStatusEl=$("dbIdbSwStatus")):_dbIdbSwStatusEl; if (el) el.textContent = t;
}
function dbIdbSelfCheck(){
  var gridLen = (typeof DB_GRID !== "undefined" && DB_GRID.length) ? DB_GRID.length : 121;
  var mk = function(name, base){
    var ks = [];
    for (var i = 0; i < gridLen; i++) ks.push([20 * Math.exp(i * 0.05776226504666211), base + Math.sin(i) * 0.5]);
    return { name: name, brand: "Test", type: "Over-ear", rig: "711", rigLabel: "711",
      source: "test", srcKey: "test", knots: ks, attribution: "test" };
  };
  var syn = [mk("A", 0), mk("B", 1), mk("C", -1), mk("D", 2), mk("E", 0.5)];
  var ch = dbIdbChunkPhones(syn, 2);
  if (ch.length !== 3) return { ok: false, text: "chunk 5 mục/size 2 phải ra 3 chunk, được " + ch.length };
  var rs = dbIdbRestorePhones(ch, null);
  if (rs.phones.length !== 5 || rs.rejected !== 0) return { ok: false, text: "khôi phục tổng hợp phải đủ 5 mục, 0 loại — được " + rs.phones.length + " mục, loại " + rs.rejected };
  var maxD = 0;
  for (var i = 0; i < 5; i++){
    if (rs.phones[i].name !== syn[i].name) return { ok: false, text: "thứ tự tên sau khôi phục lệch tại mục " + i };
    for (var k = 0; k < gridLen; k++) maxD = Math.max(maxD, Math.abs(rs.phones[i].knots[k][1] - syn[i].knots[k][1]));
  }
  if (maxD !== 0) return { ok: false, text: "knots sau khôi phục lệch tối đa " + maxD + " dB, phải bằng 0" };
  var sig = dbIdbSig(syn);
  var meta = { count: sig.count, first: sig.first, last: sig.last, chunks: 3 };
  if (!dbIdbVerifyCache(meta, syn).ok) return { ok: false, text: "verify phải ĐẠT với meta khớp" };
  var bad = { count: sig.count + 1, first: sig.first, last: sig.last, chunks: 3 };
  if (dbIdbVerifyCache(bad, syn).ok) return { ok: false, text: "verify phải BẮT được meta lệch số lượng" };
  var realTxt = "";
  if (typeof DB_PHONES !== "undefined" && DB_PHONES.length){
    var real = DB_PHONES.slice(0, 300);
    var chR = dbIdbChunkPhones(real, 200);
    var rsR = dbIdbRestorePhones(chR, null);
    if (rsR.phones.length !== real.length || rsR.phones[0].name !== real[0].name || rsR.phones[real.length - 1].name !== real[real.length - 1].name)
      return { ok: false, text: "kho thật: khôi phục " + rsR.phones.length + "/" + real.length + " mục, tên đầu/cuối lệch" };
    realTxt = " · kho thật: " + real.length + " mục qua " + chR.length + " chunk, khôi phục đủ, tên đầu/cuối khớp";
  }
  var man = dbIdbManifest();
  try { if (JSON.parse(JSON.stringify(man)).name !== man.name) return { ok: false, text: "manifest JSON round-trip lệch" }; }
  catch (e){ return { ok: false, text: "manifest JSON không hợp lệ: " + e.message }; }
  var sw = dbIdbSwSource();
  if (sw.indexOf("install") < 0 || sw.indexOf("fetch") < 0 || sw.indexOf("web-autoeq-v1") < 0)
    return { ok: false, text: "sw.js thiếu install/fetch/cache web-autoeq-v1" };
  return { ok: true, text: "chunk/restore tổng hợp 5 mục qua 3 chunk, lệch knots tối đa 0 dB, verify bắt được meta lệch" + realTxt + " · manifest JSON hợp lệ · sw.js chứa install/fetch/cache web-autoeq-v1" };
}

(function dbIdbWire(){
  var saveBtn = $("dbIdbSaveBtn"), verBtn = $("dbIdbVerifyBtn"), clrBtn = $("dbIdbClearBtn"),
      swBtn = $("dbSwBtn"), manBtn = $("dbManifestBtn");
  if (saveBtn) saveBtn.addEventListener("click", function(){
    dbIdbSave(DB_PHONES, function(r){ dbIdbSetStatus("Đã lưu cache IndexedDB: " + r.count + " tai nghe qua " + r.chunks + " chunk."); },
      function(e){ dbIdbSetStatus("Lưu cache thất bại: " + e.message); });
  });
  if (verBtn) verBtn.addEventListener("click", function(){
    dbIdbLoad(function(r){
      if (!r.meta){ dbIdbSetStatus("Chưa có cache IndexedDB — bấm “Lưu kho vào IndexedDB” để tạo."); return; }
      var v = dbIdbVerifyCache(r.meta, DB_PHONES);
      dbIdbSetStatus(v.ok ? ("Cache IndexedDB khớp: " + v.why + " · khôi phục được " + r.phones.length + " mục, loại " + r.rejected + " mục hỏng.")
        : ("Cache IndexedDB LỆCH: " + v.why + " — bấm “Lưu kho vào IndexedDB” để cập nhật (kho nhúng trong file vẫn là nguồn chính, không bị ảnh hưởng)."));
    }, function(e){ dbIdbSetStatus("Kiểm tra cache thất bại: " + e.message); });
  });
  if (clrBtn) clrBtn.addEventListener("click", function(){
    dbIdbClear(function(){ dbIdbSetStatus("Đã xoá cache IndexedDB (kho nhúng trong file không đổi)."); },
      function(e){ dbIdbSetStatus("Xoá cache thất bại: " + e.message); });
  });
  if (swBtn) swBtn.addEventListener("click", function(){
    dlText("sw.js", dbIdbSwSource(), "application/javascript");
    dbIdbSetSwStatus("Đã tải sw.js — đặt file này cạnh file app và mở app qua https, Service Worker mới đăng ký được (file:// và xem trước Drive không cho đăng ký SW).");
  });
  if (manBtn) manBtn.addEventListener("click", function(){
    dlText("manifest.json", JSON.stringify(dbIdbManifest(), null, 2), "application/json");
    dbIdbSetSwStatus("Đã tải manifest.json — đặt cạnh file app; manifest chưa có icon nên trình duyệt có thể chưa đề xuất cài đặt cho tới khi thêm icon 192/512 px.");
  });

  setTimeout(function(){
    try {
      if (typeof indexedDB === "undefined"){
        dbIdbSetStatus("IndexedDB không khả dụng trên trình duyệt này — kho vẫn dùng bản nhúng trong file (không đổi hành vi).");
      } else {
        dbIdbLoad(function(r){
          if (!r.meta){
            dbIdbSave(DB_PHONES, function(s){ dbIdbSetStatus("Đã tự lưu cache IndexedDB: " + s.count + " tai nghe qua " + s.chunks + " chunk."); },
              function(e){ dbIdbSetStatus("Tự lưu cache thất bại: " + e.message); });
          } else {
            var v = dbIdbVerifyCache(r.meta, DB_PHONES);
            dbIdbSetStatus(v.ok ? ("Cache IndexedDB khớp: " + v.why + " (tự kiểm tra khi mở app).")
              : ("Cache IndexedDB lệch (" + v.why + ") — đang tự lưu lại…"));
            if (!v.ok) dbIdbSave(DB_PHONES, function(s){ dbIdbSetStatus("Đã tự lưu lại cache IndexedDB: " + s.count + " tai nghe qua " + s.chunks + " chunk."); },
              function(e){ dbIdbSetStatus("Tự lưu lại cache thất bại: " + e.message); });
          }
        }, function(e){ dbIdbSetStatus("Tự kiểm tra cache thất bại: " + e.message); });
      }
      if (typeof navigator !== "undefined" && "serviceWorker" in navigator && /^https?:/.test(location.protocol)){
        navigator.serviceWorker.register("sw.js").then(function(){
          dbIdbSetSwStatus("Service Worker đã đăng ký (sw.js cạnh app, qua https).");
        }, function(e){
          dbIdbSetSwStatus("Service Worker chưa đăng ký được (" + e.message + ") — tải sw.js và đặt cạnh file app rồi mở qua https.");
        });
      } else {
        dbIdbSetSwStatus("Service Worker chưa đăng ký: chỉ đăng ký được khi mở app qua http(s) với sw.js đặt cạnh file (file:// và xem trước Drive không cho đăng ký).");
      }
    } catch (e){ dbIdbSetStatus("Tự kiểm tra cache gặp lỗi: " + e.message); }
  }, 0);
})();

_dbSearchEl.addEventListener("input", function(){ var el=this; clearTimeout(el._srT); el._srT=setTimeout(dbRenderResults, 80); });
$("dbFile").addEventListener("change", function(){
  var f = this.files && this.files[0]; if (!f) return;
  var rd = new FileReader();
  rd.onload = function(){
    try {
      var parsed = dbParseMeasurement(String(rd.result || ""), f.name);
      var rigSel = _dbRigSelEl.value;
      var rig = rigSel !== "auto" ? rigSel : (parsed.rigGuess || "other");

      var name = parsed.nameGuess;
      if (!name){ var _dbFn = f.name; var _dbFt = typeof _dbFn === "string" ? _dbFn.slice(-4).toLowerCase() : "";
        name = (_dbFt === ".csv" || _dbFt === ".txt") ? _dbFn.slice(0, -4) : (typeof _dbFn === "string" ? _dbFn : _dbFn.replace(/\.(csv|txt)$/i, "")); }
      dbLoadMeasurement({ headphone: name, rig: rig, source: "File import của người dùng: " + f.name + " (" + DB_FMTLBL[parsed.format] + ")", attribution: DB_FMTATTR[parsed.format], points: parsed.points, format: parsed.format });
    } catch (err) {
      var eb = _dbErrEl; eb.textContent = "Không đọc được file đo: " + err.message; eb.style.display = "block";
    }
  };
  rd.onerror = function(){ var eb = _dbErrEl; eb.textContent = "Không đọc được file đã chọn."; eb.style.display = "block"; };
  rd.readAsText(f);
});
dbRenderResults();

function dvRender(){
  var B = (typeof DB_BUILD !== "undefined") ? DB_BUILD : null;
  var _dvCand; if (!B || !(_dvCand = $("dvCand"))) return;
  _dvCand.textContent = B.candidates;
  $("dvPass").textContent = B.passed;
  $("dvRej").textContent = B.rejected;
  $("dvTargets").textContent = Object.keys(AE_TARGETS).length + " target";
  $("dvRuntime").textContent = DB_PHONES.length + " đạt / " + DB_RUNTIME_REJECTED.length + " bị loại thêm";
  var rows = "<tr><th>Nguồn đo (trong AutoEq)</th><th>Đạt &amp; đã nhúng</th><th>Bị loại lúc đóng gói</th></tr>";

  var _dvKeys = Object.keys(B.perSource).sort();
  for (var _dvI = 0, _dvN = _dvKeys.length; _dvI < _dvN; _dvI++){
    var k = _dvKeys[_dvI];
    rows += "<tr><td style=\"text-align:left\">" + k + "</td><td>" + B.perSource[k].pass + "</td><td>" + B.perSource[k].reject + "</td></tr>";
  }
  $("dvPerSource").innerHTML = rows;
  var rk = Object.keys(B.rejectReasons);
  var rj = "<b>Lý do loại lúc đóng gói:</b> ";
  if (rk.length){
    for (var _dvJ = 0, _dvM = rk.length; _dvJ < _dvM; _dvJ++){
      var _dvK = rk[_dvJ];
      rj += (_dvJ ? " · " : "") + _dvK + ": " + B.rejectReasons[_dvK] + " mục";
    }
  } else rj += "không có mục nào bị loại";
  if (B.quotaCut) rj += "<br>Ngoài ra " + B.quotaCut + " mục đã ĐẠT kiểm định nhưng không nhúng vì giới hạn dung lượng trang (quota 1.600 mục — ưu tiên toàn bộ oratory1990, các nguồn còn lại lấy dàn trải khắp danh mục của nguồn).";
  if (DB_RUNTIME_REJECTED.length){
    var _dvRt = DB_RUNTIME_REJECTED.slice(0, 8);
    rj += "<br><b>Loại thêm khi app kiểm định lại lúc nạp:</b> ";
    if (Array.isArray(_dvRt)){
      for (var _dvA = 0, _dvAN = _dvRt.length; _dvA < _dvAN; _dvA++){
        if (_dvA) rj += " · ";
        var _dvX = _dvRt[_dvA];
        if (_dvX === undefined && !(_dvA in _dvRt)) continue;
        rj += _dvX.n + " (" + _dvX.r + ")";
      }
    } else rj += _dvRt.map(function(x){ return x.n + " (" + x.r + ")"; }).join(" · ");
  }
  var _dvEx = B.rejectExamples.slice(0, 10);
  rj += "<br><b>Ví dụ mục bị loại:</b> ";
  if (Array.isArray(_dvEx)){
    for (var _dvB = 0, _dvBN = _dvEx.length; _dvB < _dvBN; _dvB++){
      if (_dvB) rj += " · ";
      var _dvY = _dvEx[_dvB];
      if (_dvY === undefined && !(_dvB in _dvEx)) continue;
      rj += _dvY.n + " — " + _dvY.s + ": " + _dvY.r;
    }
  } else rj += _dvEx.map(function(x){ return x.n + " — " + x.s + ": " + x.r; }).join(" · ");
  $("dvRejects").innerHTML = rj;
  $("dvNote").innerHTML = "Nguồn dữ liệu: <b>" + B.repo + "</b> · ngày lấy dữ liệu: <b>" + B.date + "</b> · " + B.gridNote + ". Đây là <b>toàn bộ phần dữ liệu đo công khai mà app đã lấy được từ các nguồn trên</b> tại ngày lấy (sau kiểm định và quota dung lượng) — <b>không phải mọi tai nghe từng sản xuất trên thị trường</b>: nhiều mẫu không có dữ liệu đo công khai, và thư mục crinacle trong repo AutoEq không kèm file đáp tuyến thô (chỉ có preset EQ / IR) nên dữ liệu đo của Crinacle không nằm trong kho này.";
}
dvRender();

var HW_PROFILES = {
  generic: { name:"Generic — Không giới hạn", maxBands:32, types:["lowshelf","peaking","highshelf"], fcMin:10, fcMax:24000, fcStep:null, gainMin:-24, gainMax:24, gainStep:null, qMin:0.10, qMax:20, qStep:null,
    note:"Không ràng buộc phần cứng — dùng làm mốc đối chiếu delta error." },
  qudelix5k: { name:"Qudelix-5K", maxBands:20, types:["lowshelf","peaking","highshelf"], fcMin:10, fcMax:20000, fcStep:1, gainMin:-12, gainMax:12, gainStep:0.1, qMin:0.25, qMax:15, qStep:null,
    note:"PEQ 20 band của Qudelix-5K (khai báo trong registry của app). 20 band xử lý ở tầng preset/xuất file; nghe thử trong app áp đủ 20 band khi engine ở chế độ 20 band, hoặc 10 band đầu ở chế độ 10 band mặc định." },
  fioBtr15: { name:"FiiO BTR15", maxBands:10, types:["lowshelf","peaking","highshelf"], fcMin:20, fcMax:20000, fcStep:1, gainMin:-12, gainMax:12, gainStep:0.1, qMin:0.5, qMax:10, qStep:null,
    note:"PEQ 10 band của FiiO BTR15 qua FiiO Control (khai báo trong registry của app) — cùng số band với engine nên nghe thử khớp 1:1." },
  moondropDsp: { name:"Moondrop DSP", maxBands:8, types:["peaking"], fcMin:20, fcMax:20000, fcStep:1, gainMin:-12, gainMax:12, gainStep:0.1, qMin:0.5, qMax:8, qStep:null,
    note:"Moondrop DSP chỉ chấp nhận filter peaking, tối đa 8 band (khai báo trong registry của app) — shelf của bản gốc được solver tối ưu lại thành peaking, không bị cắt bỏ." }
};
var HW = { last: null };
function hwClampBand(b, P){

  var _ty = P.types, _bt = b.type;
  if (typeof _bt === "string" && Array.isArray(_ty)){
    var _ok = false;
    for (var _ti2 = 0, _tn = _ty.length; _ti2 < _tn; _ti2++){ if (_ty[_ti2] === _bt){ _ok = true; break; } }
    if (!_ok){ var _pk = false; for (var _ti3 = 0; _ti3 < _tn; _ti3++){ if (_ty[_ti3] === "peaking"){ _pk = true; break; } } b.type = _pk ? "peaking" : _ty[0]; }
  } else if (_ty.indexOf(_bt) < 0) b.type = _ty.indexOf("peaking") >= 0 ? "peaking" : _ty[0];
  var fLo = AE_FMIN > P.fcMin ? AE_FMIN : P.fcMin, fHi = AE_FMAX < P.fcMax ? AE_FMAX : P.fcMax, _f = b.freq, _g = b.gain, _q = b.q;
  b.freq = _f < fLo ? fLo : (_f > fHi ? fHi : _f);
  b.gain = _g < P.gainMin ? P.gainMin : (_g > P.gainMax ? P.gainMax : _g);
  b.q = _q < P.qMin ? P.qMin : (_q > P.qMax ? P.qMax : _q);
  aeClampBand(b);
  if (P.fcStep) b.freq = Math.round(b.freq / P.fcStep) * P.fcStep;
  if (P.gainStep) b.gain = Math.round(b.gain / P.gainStep) * P.gainStep;
  if (P.qStep) b.q = Math.round(b.q / P.qStep) * P.qStep;
  _f = b.freq; _g = b.gain; _q = b.q;
  b.freq = _f < fLo ? fLo : (_f > fHi ? fHi : _f);
  b.gain = _g < P.gainMin ? P.gainMin : (_g > P.gainMax ? P.gainMax : _g);
  b.q = _q < P.qMin ? P.qMin : (_q > P.qMax ? P.qMax : _q);
  return b;
}
function hwInitBands(P, nB){
  var out = [], hasLS = P.types.indexOf("lowshelf") >= 0, hasHS = P.types.indexOf("highshelf") >= 0, hasPK = P.types.indexOf("peaking") >= 0;
  var lo = hasLS && nB >= 2, hi = hasHS && nB >= 2;
  if (lo && hi && nB < 3) hi = false;
  var nMid = nB - (lo ? 1 : 0) - (hi ? 1 : 0), i;
  if (lo) out.push({ type:"lowshelf", freq:105, gain:0, q:0.707 });
  for (i = 0; i < nMid; i++){
    var ff = nMid === 1 ? 1000 : 150 * Math.exp(4.199705077879927 * i / (nMid - 1));
    out.push({ type: hasPK ? "peaking" : P.types[0], freq: ff, gain: 0, q: 1.1 });
  }
  if (hi) out.push({ type:"highshelf", freq:10000, gain:0, q:0.707 });
  if (!out.length) out.push({ type: P.types[0], freq:1000, gain:0, q:1 });
  out.forEach(function(b){ hwClampBand(b, P); });
  return out;
}

function hwSolve(freqs, errDb, W, P){

  if (!freqs || typeof freqs.length !== "number" || !errDb || typeof errDb.length !== "number" || !W || typeof W.length !== "number")
    throw new TypeError("hwSolve: freqs/errDb/W phai la mang co thuoc tinh length");
  if (errDb.length < freqs.length || W.length < freqs.length)
    throw new TypeError("hwSolve: errDb/W ngan hon freqs (thieu du lieu luoi)");
  if (!P || typeof P !== "object")
    throw new TypeError("hwSolve: P phai la object profile HW_PROFILES");
  if (!(P.maxBands >= 1) || !Array.isArray(P.types) || !P.types.length)
    throw new TypeError("hwSolve: P.maxBands phai >= 1 va P.types phai la mang khong rong");
  var _pf = ["fcMin", "fcMax", "gainMin", "gainMax", "qMin", "qMax"];
  for (var _pk = 0; _pk < _pf.length; _pk++)
    if (typeof P[_pf[_pk]] !== "number" || !isFinite(P[_pf[_pk]]))
      throw new TypeError("hwSolve: P." + _pf[_pk] + " phai la so huu han");
  var t0 = performance.now();

  var nB = Math.min(P.maxBands, 31);
  var bands = hwInitBands(P, nB);
  var n = freqs.length, i, k, sumW = 0, sumW2 = 0;

  for (i = 0; i < n - 1; i += 2){ sumW += W[i]; sumW += W[i + 1]; sumW2 += W[i]; }
  if (i < n){ sumW += W[i]; sumW2 += W[i]; }
  var tot;

  var _hwInitZero = Array.isArray(freqs) && bands.length > 0;
  if (_hwInitZero){
    for (var _zi = 0; _zi < bands.length; _zi++){
      var _zb = bands[_zi];
      if (!_zb || _zb.gain !== 0 || (_zb.type !== "peaking" && _zb.type !== "lowshelf" && _zb.type !== "highshelf")){ _hwInitZero = false; break; }
    }
  }
  if (_hwInitZero){
    for (var _zf = 0; _zf < n; _zf++){ if (!isFinite(freqs[_zf])){ _hwInitZero = false; break; } }
  }
  tot = _hwInitZero ? new Array(n).fill(0) : aeTotalCurve(bands, freqs);

  function lsGainStep(relLambda){
    var m = bands.length;

    if (m && (!freqs._cw || freqs._cw.length !== n || freqs._cwFs !== AE_FS)) aeBandCurve(bands[0], freqs);
    var C1 = freqs._cw, S1 = freqs._sw, C2 = freqs._cw2, S2 = freqs._sw2;

    var _anyZero = false;
    for (var _bi0 = 0; _bi0 < m; _bi0++){ var _b0 = bands[_bi0]; if (_b0 && _b0.gain === 0 && (_b0.type === "peaking" || _b0.type === "lowshelf" || _b0.type === "highshelf")){ _anyZero = true; break; } }
    var _rFin = !_anyZero || !!C1;
    for (var _fi2 = 0; _anyZero && _rFin && _fi2 < n; _fi2++){ if (!isFinite(C1[_fi2]) || !isFinite(S1[_fi2]) || !isFinite(C2[_fi2]) || !isFinite(S2[_fi2])){ _rFin = false; break; } }

    var Jm = new Array(m);
    for (var bi = 0; bi < m; bi++){
      var b = bands[bi];
      var cp = rbjCoeffs(b.type, b.freq, b.gain + 1, b.q, AE_FS);
      var cb = rbjCoeffs(b.type, b.freq, b.gain, b.q, AE_FS);
      var _zero = _anyZero && _rFin && b.gain === 0 && (b.type === "peaking" || b.type === "lowshelf" || b.type === "highshelf");
      var row = new Array(n);

      var _pb0m2 = cp.b0-cp.b2, _p2b2 = 2*cp.b2, _p1ma2 = 1-cp.a2, _p2a2 = 2*cp.a2;
      var _bb0m2 = cb.b0-cb.b2, _b2b2 = 2*cb.b2, _b1ma2 = 1-cb.a2, _b2a2 = 2*cb.a2;
      var _jmFin = isFinite(cp.b0+cp.b1+cp.b2+cp.a1+cp.a2) && isFinite(cb.b0+cb.b1+cb.b2+cb.a1+cb.a2) && isFinite(_pb0m2+_p2b2+_p1ma2+_p2a2) && isFinite(_bb0m2+_b2b2+_b1ma2+_b2a2);
      if (_jmFin && _zero){
        for (var k = 0; k < n; k++){
          var _cw = C1[k], _tb = cp.b1+_p2b2*_cw, _ta = cp.a1+_p2a2*_cw;
          var nrp = _pb0m2+_cw*_tb, nip = S1[k]*_tb;
          var drp = _p1ma2+_cw*_ta, dip = S1[k]*_ta;
          row[k] = Math.log((nrp*nrp+nip*nip)/Math.max(1e-30, drp*drp+dip*dip))*4.342944819032518;
        }
      } else if (_jmFin){
        for (var k = 0; k < n; k++){
          var _cw = C1[k], _sw = S1[k], _tb = cp.b1+_p2b2*_cw, _ta = cp.a1+_p2a2*_cw;
          var nrp = _pb0m2+_cw*_tb, nip = _sw*_tb;
          var drp = _p1ma2+_cw*_ta, dip = _sw*_ta;
          var cvp = Math.log((nrp*nrp+nip*nip)/Math.max(1e-30, drp*drp+dip*dip))*4.342944819032518;
          var _tb2 = cb.b1+_b2b2*_cw, _ta2 = cb.a1+_b2a2*_cw;
          var nrb = _bb0m2+_cw*_tb2, nib = _sw*_tb2;
          var drb = _b1ma2+_cw*_ta2, dib = _sw*_ta2;
          var cvb = Math.log((nrb*nrb+nib*nib)/Math.max(1e-30, drb*drb+dib*dib))*4.342944819032518;
          row[k] = cvp - cvb;
        }
      } else if (_zero){
        for (var k = 0; k < n; k++){
          var nrp = cp.b0 + cp.b1*C1[k] + cp.b2*C2[k], nip = cp.b1*S1[k] + cp.b2*S2[k];
          var drp = 1 + cp.a1*C1[k] + cp.a2*C2[k], dip = cp.a1*S1[k] + cp.a2*S2[k];
          var cvp = Math.log((nrp*nrp+nip*nip)/Math.max(1e-30, drp*drp+dip*dip))*4.342944819032518;
          row[k] = cvp;
        }
      } else {
        for (var k = 0; k < n; k++){
          var nrp = cp.b0 + cp.b1*C1[k] + cp.b2*C2[k], nip = cp.b1*S1[k] + cp.b2*S2[k];
          var drp = 1 + cp.a1*C1[k] + cp.a2*C2[k], dip = cp.a1*S1[k] + cp.a2*S2[k];
          var cvp = Math.log((nrp*nrp+nip*nip)/Math.max(1e-30, drp*drp+dip*dip))*4.342944819032518;
          var nrb = cb.b0 + cb.b1*C1[k] + cb.b2*C2[k], nib = cb.b1*S1[k] + cb.b2*S2[k];
          var drb = 1 + cb.a1*C1[k] + cb.a2*C2[k], dib = cb.a1*S1[k] + cb.a2*S2[k];
          var cvb = Math.log((nrb*nrb+nib*nib)/Math.max(1e-30, drb*drb+dib*dib))*4.342944819032518;
          row[k] = cvp - cvb;
        }
      }
      Jm[bi] = row;
    }

    var A = [], rhs = new Array(m).fill(0);
    for (i = 0; i < m; i++) A.push(new Array(m).fill(0));

    if (m >= 8) {
      var _Jt = new Array(n);
      for (var _tk = 0; _tk < n; _tk++) {
        var _trow = new Array(m);
        for (var _ti = 0; _ti < m; _ti++) _trow[_ti] = Jm[_ti][_tk];
        _Jt[_tk] = _trow;
      }
      for (k = 0; k < n; k++){
        var r = errDb[k] - tot[k], wk = W[k]; if (wk <= 0) continue;
        var _Jk = _Jt[k];
        for (i = 0; i < m; i++){
          var _wji = wk * _Jk[i];
          rhs[i] += _wji * r;
          var _Ai = A[i]; for (var j2 = i; j2 < m; j2++) _Ai[j2] += _wji * _Jk[j2];
        }
      }
    } else {
      for (k = 0; k < n; k++){
        var r = errDb[k] - tot[k], wk = W[k]; if (wk <= 0) continue;
        for (i = 0; i < m; i++){
          var _wji = wk * Jm[i][k];
          rhs[i] += _wji * r;
          var _Ai = A[i]; for (var j2 = i; j2 < m; j2++) _Ai[j2] += _wji * Jm[j2][k];
        }
      }
    }

    var meanDiag = 0;
    for (i = 0; i < m; i++){ for (var j3 = 0; j3 < i; j3++) A[i][j3] = A[j3][i]; meanDiag += A[i][i]; }
    meanDiag /= Math.max(1, m);
    var lambda = Math.max(0.35, relLambda * meanDiag);
    for (i = 0; i < m; i++) A[i][i] += lambda;

    var x = new Array(m).fill(0), aug = A;
    for (var _augI = 0; _augI < m; _augI++) A[_augI][m] = rhs[_augI];
    for (var col = 0, row2 = 0; col < m && row2 < m; col++, row2++){
      var piv = row2; for (var r2 = row2 + 1; r2 < m; r2++) if (Math.abs(aug[r2][col]) > Math.abs(aug[piv][col])) piv = r2;
      var tmp = aug[piv]; aug[piv] = aug[row2]; aug[row2] = tmp;
      var d0 = aug[row2][col]; if (Math.abs(d0) < 1e-12) continue;
      var _prow = aug[row2];
      for (var r3 = 0; r3 < m; r3++){ if (r3 !== row2){ var _rrow = aug[r3]; var fac = _rrow[col] / d0; for (var c2 = col + 1; c2 <= m; c2++) _rrow[c2] -= fac * _prow[c2]; _rrow[col] = 0; } }
      x[col] = _prow[m] / d0;
    }

    var changed = false;
    bands.forEach(function(b, bi){ var ng = b.gain + Math.max(-6, Math.min(6, x[bi] || 0)); if (Math.abs(ng - b.gain) > 0.01) changed = true; b.gain = ng; hwClampBand(b, P); });

    tot = new Array(n).fill(0);
    for (var ti = 0; ti < m; ti++){
      var bt = bands[ti];
      var ct = rbjCoeffs(bt.type, bt.freq, bt.gain, bt.q, AE_FS);
      var _tb0m2 = ct.b0-ct.b2, _t2b2 = 2*ct.b2, _t1ma2 = 1-ct.a2, _t2a2 = 2*ct.a2;
      if (isFinite(ct.b0+ct.b1+ct.b2+ct.a1+ct.a2) && isFinite(_tb0m2+_t2b2+_t1ma2+_t2a2)){
        for (var tk = 0; tk < n; tk++){
          var _tcw = C1[tk], _ttb = ct.b1+_t2b2*_tcw, _tta = ct.a1+_t2a2*_tcw;
          var tnr = _tb0m2+_tcw*_ttb, tni = S1[tk]*_ttb;
          var tdr = _t1ma2+_tcw*_tta, tdi = S1[tk]*_tta;
          tot[tk] += Math.log((tnr*tnr+tni*tni)/Math.max(1e-30, tdr*tdr+tdi*tdi))*4.342944819032518;
        }
      } else {
        for (var tk = 0; tk < n; tk++){
          var tnr = ct.b0 + ct.b1*C1[tk] + ct.b2*C2[tk], tni = ct.b1*S1[tk] + ct.b2*S2[tk];
          var tdr = 1 + ct.a1*C1[tk] + ct.a2*C2[tk], tdi = ct.a1*S1[tk] + ct.a2*S2[tk];
          tot[tk] += Math.log((tnr*tnr+tni*tni)/Math.max(1e-30, tdr*tdr+tdi*tdi))*4.342944819032518;
        }
      }
    }
    return changed;
  }
  for (var iter = 0; iter < 3; iter++){ if (!lsGainStep(0.3)) break; }
  var curves = bands.map(function(b){ return aeBandCurve(b, freqs); });

  var hwBase = null, hwBi = -1;
  function objective(bi, trial){
    if (hwBi !== bi || !hwBase){
      hwBase = new Array(n);
      for (var kb=0;kb<n;kb++) hwBase[kb] = tot[kb]-curves[bi][kb];
      hwBi = bi;
    }
    if (!freqs._cw || freqs._cw.length !== n || freqs._cwFs !== AE_FS) aeBandCurve(trial, freqs);
    var b0, b1, b2, a1, a2;
    var _tt = trial.type;
    if (_tt === "peaking" || _tt === "lowshelf" || _tt === "highshelf") {
      var _tf = trial.freq, _tg = trial.gain, _tq = trial.q;
      if (!isFinite(_tf) || !isFinite(_tg) || !isFinite(_tq) || !isFinite(AE_FS) || AE_FS <= 0) { b0=1;b1=0;b2=0;a1=0;a2=0; }
      else {
        _tf = Math.min(Math.min(22000, 0.495*AE_FS), Math.max(10, _tf));
        _tg = Math.max(-30, Math.min(30, _tg));
        _tq = Math.max(0.1, Math.min(30, _tq));
        if (_tg === 0) { b0=1;b1=0;b2=0;a1=0;a2=0; }
        else {
          var _w0 = 2*Math.PI*_tf/AE_FS, _cw0 = Math.cos(_w0), _sw0 = Math.sin(_w0);
          var _alpha = _sw0/(2*_tq);
          var _A = Math.exp(_tg*0.05756462732485115);
          var _b0, _b1, _b2, _a0, _a1, _a2;
          if (_tt === "peaking") {
            _b0=1+_alpha*_A; _b1=-2*_cw0; _b2=1-_alpha*_A; _a0=1+_alpha/_A; _a1=-2*_cw0; _a2=1-_alpha/_A;
          } else {
            var _s = 2*Math.sqrt(_A)*_alpha;
            if (_tt === "lowshelf") {
              _b0=_A*((_A+1)-(_A-1)*_cw0+_s); _b1=2*_A*((_A-1)-(_A+1)*_cw0); _b2=_A*((_A+1)-(_A-1)*_cw0-_s);
              _a0=(_A+1)+(_A-1)*_cw0+_s; _a1=-2*((_A-1)+(_A+1)*_cw0); _a2=(_A+1)+(_A-1)*_cw0-_s;
            } else {
              _b0=_A*((_A+1)+(_A-1)*_cw0+_s); _b1=-2*_A*((_A-1)+(_A+1)*_cw0); _b2=_A*((_A+1)+(_A-1)*_cw0-_s);
              _a0=(_A+1)-(_A-1)*_cw0+_s; _a1=2*((_A-1)-(_A+1)*_cw0); _a2=(_A+1)-(_A-1)*_cw0-_s;
            }
          }
          var _nb0=_b0/_a0, _nb1=_b1/_a0, _nb2=_b2/_a0, _na1=_a1/_a0, _na2=_a2/_a0;
          if (!isFinite(_nb0+_nb1+_nb2+_na1+_na2)) { b0=1;b1=0;b2=0;a1=0;a2=0; }
          else { b0=_nb0;b1=_nb1;b2=_nb2;a1=_na1;a2=_na2; }
        }
      }
    } else {
      var _ccFb = rbjCoeffs(trial.type, trial.freq, trial.gain, trial.q, AE_FS);
      b0=_ccFb.b0; b1=_ccFb.b1; b2=_ccFb.b2; a1=_ccFb.a1; a2=_ccFb.a2;
    }
    var C1=freqs._cw, S1=freqs._sw, C2=freqs._cw2, S2=freqs._sw2;
    var s = 0;

    var _b0m2=b0-b2, _2b2=2*b2, _1ma2=1-a2, _2a2=2*a2;
    if (isFinite(b0+b1+b2+a1+a2) && isFinite(_b0m2+_2b2+_1ma2+_2a2)){
      for (var k2 = 0; k2 + 1 < n; k2 += 2){
        var _c1=C1[k2], _tb=b1+_2b2*_c1, _ta=a1+_2a2*_c1;
        var nr = _b0m2 + _c1*_tb, ni = S1[k2]*_tb;
        var dr = _1ma2 + _c1*_ta, di = S1[k2]*_ta;
        var _c1b=C1[k2+1], _tbb=b1+_2b2*_c1b, _tab=a1+_2a2*_c1b;
        var nrb = _b0m2 + _c1b*_tbb, nib = S1[k2+1]*_tbb;
        var drb = _1ma2 + _c1b*_tab, dib = S1[k2+1]*_tab;
        var cv = Math.log((nr*nr+ni*ni)/Math.max(1e-30, dr*dr+di*di))*4.342944819032518;
        var e = errDb[k2] - (hwBase[k2] + cv); s += W[k2] * e * e;
        var cvb = Math.log((nrb*nrb+nib*nib)/Math.max(1e-30, drb*drb+dib*dib))*4.342944819032518;
        var eb = errDb[k2+1] - (hwBase[k2+1] + cvb); s += W[k2+1] * eb * eb;
      }
      for (var k2r = k2; k2r < n; k2r++){
        var _c1r=C1[k2r], _tbr=b1+_2b2*_c1r, _tar=a1+_2a2*_c1r;
        var nrr = _b0m2 + _c1r*_tbr, nir = S1[k2r]*_tbr;
        var drr = _1ma2 + _c1r*_tar, dir2 = S1[k2r]*_tar;
        var cvr = Math.log((nrr*nrr+nir*nir)/Math.max(1e-30, drr*drr+dir2*dir2))*4.342944819032518;
        var er = errDb[k2r] - (hwBase[k2r] + cvr); s += W[k2r] * er * er;
      }
    } else {
      for (var k2 = 0; k2 + 1 < n; k2 += 2){
        var nr = b0 + b1*C1[k2] + b2*C2[k2], ni = b1*S1[k2] + b2*S2[k2];
        var dr = 1 + a1*C1[k2] + a2*C2[k2], di = a1*S1[k2] + a2*S2[k2];
        var nrb = b0 + b1*C1[k2+1] + b2*C2[k2+1], nib = b1*S1[k2+1] + b2*S2[k2+1];
        var drb = 1 + a1*C1[k2+1] + a2*C2[k2+1], dib = a1*S1[k2+1] + a2*S2[k2+1];
        var cv = Math.log((nr*nr+ni*ni)/Math.max(1e-30, dr*dr+di*di))*4.342944819032518;
        var e = errDb[k2] - (hwBase[k2] + cv); s += W[k2] * e * e;
        var cvb = Math.log((nrb*nrb+nib*nib)/Math.max(1e-30, drb*drb+dib*dib))*4.342944819032518;
        var eb = errDb[k2+1] - (hwBase[k2+1] + cvb); s += W[k2+1] * eb * eb;
      }
      for (var k2r = k2; k2r < n; k2r++){
        var nrr = b0 + b1*C1[k2r] + b2*C2[k2r], nir = b1*S1[k2r] + b2*S2[k2r];
        var drr = 1 + a1*C1[k2r] + a2*C2[k2r], dir2 = a1*S1[k2r] + a2*S2[k2r];
        var cvr = Math.log((nrr*nrr+nir*nir)/Math.max(1e-30, drr*drr+dir2*dir2))*4.342944819032518;
        var er = errDb[k2r] - (hwBase[k2r] + cvr); s += W[k2r] * er * er;
      }
    }
    var reg = 0;
    for (var bj = 0; bj < bands.length; bj++){ var g = (bj === bi) ? trial.gain : bands[bj].gain; reg += (g / 12) * (g / 12); }
    var qPen = Math.max(0, trial.q - 4); reg += 0.15 * qPen * qPen;
    return s / Math.max(1e-9, sumW) + 0.02 * reg;
  }
function objectiveS(bi, trial){
    if (hwBi !== bi || !hwBase){
      hwBase = new Array(n);
      for (var kb=0;kb<n;kb++) hwBase[kb] = tot[kb]-curves[bi][kb];
      hwBi = bi;
    }
    if (!freqs._cw || freqs._cw.length !== n || freqs._cwFs !== AE_FS) aeBandCurve(trial, freqs);
    var b0, b1, b2, a1, a2;
    var _tt = trial.type;
    if (_tt === "peaking" || _tt === "lowshelf" || _tt === "highshelf") {
      var _tf = trial.freq, _tg = trial.gain, _tq = trial.q;
      if (!isFinite(_tf) || !isFinite(_tg) || !isFinite(_tq) || !isFinite(AE_FS) || AE_FS <= 0) { b0=1;b1=0;b2=0;a1=0;a2=0; }
      else {
        _tf = Math.min(Math.min(22000, 0.495*AE_FS), Math.max(10, _tf));
        _tg = Math.max(-30, Math.min(30, _tg));
        _tq = Math.max(0.1, Math.min(30, _tq));
        if (_tg === 0) { b0=1;b1=0;b2=0;a1=0;a2=0; }
        else {
          var _w0 = 2*Math.PI*_tf/AE_FS, _cw0 = Math.cos(_w0), _sw0 = Math.sin(_w0);
          var _alpha = _sw0/(2*_tq);
          var _A = Math.exp(_tg*0.05756462732485115);
          var _b0, _b1, _b2, _a0, _a1, _a2;
          if (_tt === "peaking") {
            _b0=1+_alpha*_A; _b1=-2*_cw0; _b2=1-_alpha*_A; _a0=1+_alpha/_A; _a1=-2*_cw0; _a2=1-_alpha/_A;
          } else {
            var _s = 2*Math.sqrt(_A)*_alpha;
            if (_tt === "lowshelf") {
              _b0=_A*((_A+1)-(_A-1)*_cw0+_s); _b1=2*_A*((_A-1)-(_A+1)*_cw0); _b2=_A*((_A+1)-(_A-1)*_cw0-_s);
              _a0=(_A+1)+(_A-1)*_cw0+_s; _a1=-2*((_A-1)+(_A+1)*_cw0); _a2=(_A+1)+(_A-1)*_cw0-_s;
            } else {
              _b0=_A*((_A+1)+(_A-1)*_cw0+_s); _b1=-2*_A*((_A-1)+(_A+1)*_cw0); _b2=_A*((_A+1)+(_A-1)*_cw0-_s);
              _a0=(_A+1)-(_A-1)*_cw0+_s; _a1=2*((_A-1)-(_A+1)*_cw0); _a2=(_A+1)-(_A-1)*_cw0-_s;
            }
          }
          var _nb0=_b0/_a0, _nb1=_b1/_a0, _nb2=_b2/_a0, _na1=_a1/_a0, _na2=_a2/_a0;
          if (!isFinite(_nb0+_nb1+_nb2+_na1+_na2)) { b0=1;b1=0;b2=0;a1=0;a2=0; }
          else { b0=_nb0;b1=_nb1;b2=_nb2;a1=_na1;a2=_na2; }
        }
      }
    } else {
      var _ccFb = rbjCoeffs(trial.type, trial.freq, trial.gain, trial.q, AE_FS);
      b0=_ccFb.b0; b1=_ccFb.b1; b2=_ccFb.b2; a1=_ccFb.a1; a2=_ccFb.a2;
    }
    var C1=freqs._cw, S1=freqs._sw, C2=freqs._cw2, S2=freqs._sw2;
    var s = 0;

    var _b0m2=b0-b2, _2b2=2*b2, _1ma2=1-a2, _2a2=2*a2;
    if (isFinite(b0+b1+b2+a1+a2) && isFinite(_b0m2+_2b2+_1ma2+_2a2)){
    for (var k2 = 0; k2 + 2 < n; k2 += 4){
      var _c1=C1[k2], _tb=b1+_2b2*_c1, _ta=a1+_2a2*_c1;
      var nr = _b0m2 + _c1*_tb, ni = S1[k2]*_tb;
      var dr = _1ma2 + _c1*_ta, di = S1[k2]*_ta;
      var cv = Math.log((nr*nr+ni*ni)/Math.max(1e-30, dr*dr+di*di))*4.342944819032518;
      var e = errDb[k2] - (hwBase[k2] + cv); s += W[k2] * e * e;
      var k2b = k2 + 2;
      var _c1b=C1[k2b], _tbb=b1+_2b2*_c1b, _tab=a1+_2a2*_c1b;
      var nr2 = _b0m2 + _c1b*_tbb, ni2 = S1[k2b]*_tbb;
      var dr2 = _1ma2 + _c1b*_tab, di2 = S1[k2b]*_tab;
      var cv2 = Math.log((nr2*nr2+ni2*ni2)/Math.max(1e-30, dr2*dr2+di2*di2))*4.342944819032518;
      var e2 = errDb[k2b] - (hwBase[k2b] + cv2); s += W[k2b] * e2 * e2;
    }
    for (var k2r = k2; k2r < n; k2r += 2){
      var _c1r=C1[k2r], _tbr=b1+_2b2*_c1r, _tar=a1+_2a2*_c1r;
      var nrr = _b0m2 + _c1r*_tbr, nir = S1[k2r]*_tbr;
      var drr = _1ma2 + _c1r*_tar, dir2 = S1[k2r]*_tar;
      var cvr = Math.log((nrr*nrr+nir*nir)/Math.max(1e-30, drr*drr+dir2*dir2))*4.342944819032518;
      var er = errDb[k2r] - (hwBase[k2r] + cvr); s += W[k2r] * er * er;
    }
    } else {
    for (var k2 = 0; k2 + 2 < n; k2 += 4){
      var nr = b0 + b1*C1[k2] + b2*C2[k2], ni = b1*S1[k2] + b2*S2[k2];
      var dr = 1 + a1*C1[k2] + a2*C2[k2], di = a1*S1[k2] + a2*S2[k2];
      var cv = Math.log((nr*nr+ni*ni)/Math.max(1e-30, dr*dr+di*di))*4.342944819032518;
      var e = errDb[k2] - (hwBase[k2] + cv); s += W[k2] * e * e;
      var k2b = k2 + 2;
      var nr2 = b0 + b1*C1[k2b] + b2*C2[k2b], ni2 = b1*S1[k2b] + b2*S2[k2b];
      var dr2 = 1 + a1*C1[k2b] + a2*C2[k2b], di2 = a1*S1[k2b] + a2*S2[k2b];
      var cv2 = Math.log((nr2*nr2+ni2*ni2)/Math.max(1e-30, dr2*dr2+di2*di2))*4.342944819032518;
      var e2 = errDb[k2b] - (hwBase[k2b] + cv2); s += W[k2b] * e2 * e2;
    }
    for (var k2r = k2; k2r < n; k2r += 2){
      var nrr = b0 + b1*C1[k2r] + b2*C2[k2r], nir = b1*S1[k2r] + b2*S2[k2r];
      var drr = 1 + a1*C1[k2r] + a2*C2[k2r], dir2 = a1*S1[k2r] + a2*S2[k2r];
      var cvr = Math.log((nrr*nrr+nir*nir)/Math.max(1e-30, drr*drr+dir2*dir2))*4.342944819032518;
      var er = errDb[k2r] - (hwBase[k2r] + cvr); s += W[k2r] * er * er;
    }
    }
    var reg = 0;
    for (var bj = 0; bj < bands.length; bj++){ var g = (bj === bi) ? trial.gain : bands[bj].gain; reg += (g / 12) * (g / 12); }
    var qPen = Math.max(0, trial.q - 4); reg += 0.15 * qPen * qPen;
    return s / Math.max(1e-9, sumW2) + 0.02 * reg;
  }
  function nmBand(bi){
    hwBase = null; hwBi = -1;
    var b = bands[bi];
    function toBand(xx){ var t = { type: b.type, freq: Math.exp(xx[0] * 0.6931471805599453), gain: xx[1], q: Math.exp(xx[2] * 0.6931471805599453) }; hwClampBand(t, P); return t; }
    function fromBand(t){ return [Math.log(t.freq) * 1.4426950408889634, t.gain, Math.log(t.q) * 1.4426950408889634]; }
    var x0 = fromBand(b), steps = [0.35, 1.5, 0.30];
    var simp = [x0, [x0[0] + steps[0], x0[1], x0[2]], [x0[0], x0[1] + steps[1], x0[2]], [x0[0], x0[1], x0[2] + steps[2]]];
    var vals = new Array(simp.length); for (var vi0 = 0; vi0 < simp.length; vi0++) vals[vi0] = objectiveS(bi, toBand(simp[vi0]));
    for (var it = 0; it < 110; it++){
      var idx=[0,1,2,3];

      var _srtRun = 2;
      var _srtD = vals[1]-vals[0]; if (_srtD !== _srtD) _srtD = 0;
      if (_srtD < 0){
        while (_srtRun < 4){ _srtD = vals[idx[_srtRun]]-vals[idx[_srtRun-1]]; if (_srtD !== _srtD) _srtD = 0; if (_srtD < 0) _srtRun++; else break; }
        var _srtLo = 0, _srtHi = _srtRun-1;
        while (_srtLo < _srtHi){ var _srtT = idx[_srtLo]; idx[_srtLo] = idx[_srtHi]; idx[_srtHi] = _srtT; _srtLo++; _srtHi--; }
      } else {
        while (_srtRun < 4){ _srtD = vals[idx[_srtRun]]-vals[idx[_srtRun-1]]; if (_srtD !== _srtD) _srtD = 0; if (_srtD >= 0) _srtRun++; else break; }
      }
      if (_srtRun < 4){
        for (var _srtI = _srtRun; _srtI < 4; _srtI++){
          var _srtPiv = idx[_srtI], _srtLeft = 0, _srtRight = _srtI;
          while (_srtLeft < _srtRight){
            var _srtMid = (_srtLeft+_srtRight)>>>1;
            _srtD = vals[_srtPiv]-vals[idx[_srtMid]]; if (_srtD !== _srtD) _srtD = 0;
            if (_srtD < 0) _srtRight = _srtMid; else _srtLeft = _srtMid+1;
          }
          for (var _srtJ = _srtI; _srtJ > _srtLeft; _srtJ--) idx[_srtJ] = idx[_srtJ-1];
          idx[_srtLeft] = _srtPiv;
        }
      }
      var tS0=simp[idx[0]], tS1=simp[idx[1]], tS2=simp[idx[2]], tS3=simp[idx[3]];
      var tV0=vals[idx[0]], tV1=vals[idx[1]], tV2=vals[idx[2]], tV3=vals[idx[3]];
      simp[0]=tS0; simp[1]=tS1; simp[2]=tS2; simp[3]=tS3;
      vals[0]=tV0; vals[1]=tV1; vals[2]=tV2; vals[3]=tV3;
      if (Math.abs(vals[3] - vals[0]) < 1e-5) break;
      var cen = [(simp[0][0] + simp[1][0] + simp[2][0]) / 3, (simp[0][1] + simp[1][1] + simp[2][1]) / 3, (simp[0][2] + simp[1][2] + simp[2][2]) / 3];
      var xr = new Array(3); for (var d1 = 0; d1 < 3; d1++){ var c1 = cen[d1]; xr[d1] = c1 + (c1 - simp[3][d1]); } var vr = objectiveS(bi, toBand(xr));
      if (vr < vals[0]){
        var xe = new Array(3); for (var d2 = 0; d2 < 3; d2++){ var c2 = cen[d2]; xe[d2] = c2 + 2 * (c2 - simp[3][d2]); } var ve = objectiveS(bi, toBand(xe));
        if (ve < vr){ simp[3] = xe; vals[3] = ve; } else { simp[3] = xr; vals[3] = vr; }
      } else if (vr < vals[2]){ simp[3] = xr; vals[3] = vr; }
      else {
        var xc = new Array(3); for (var d3 = 0; d3 < 3; d3++){ var c3 = cen[d3]; xc[d3] = c3 + 0.5 * (simp[3][d3] - c3); } var vc = objectiveS(bi, toBand(xc));
        if (vc < vals[3]){ simp[3] = xc; vals[3] = vc; }
        else { for (var si = 1; si < 4; si++){ var _sr = simp[si], _s0 = simp[0], _sn = new Array(_sr.length); for (var d4 = 0; d4 < _sr.length; d4++) _sn[d4] = _s0[d4] + 0.5 * (_sr[d4] - _s0[d4]); simp[si] = _sn; vals[si] = objectiveS(bi, toBand(simp[si])); } }
      }
    }
    var bi2 = 0; for (var vi = 1; vi < 4; vi++) if (vals[vi] < vals[bi2]) bi2 = vi;
    var best = toBand(simp[bi2]);
    if (objective(bi, best) <= objective(bi, b) + 1e-9){ bands[bi] = best; curves[bi] = aeBandCurve(best, freqs); }
    tot = new Array(n); for (var k0 = 0; k0 < n; k0++) tot[k0] = 0; for (var ci = 0; ci < curves.length; ci++){ var cv = curves[ci]; for (var k3 = 0; k3 < n; k3++) tot[k3] += cv[k3]; }
  }
  function totalObjective(){
    var s = 0;
    for (var k4 = 0; k4 < n; k4++){ var e4 = errDb[k4] - tot[k4]; s += W[k4] * e4 * e4; }
    var reg = 0;

    for (var bi = 0; bi < bands.length; bi++){ var b = bands[bi]; if (b === undefined && !(bi in bands)) continue; reg += (b.gain / 12) * (b.gain / 12); var qp = Math.max(0, b.q - 4); reg += 0.15 * qp * qp; }
    return s / Math.max(1e-9, sumW) + 0.02 * reg;
  }
  function lsRebalance(){
    var before = totalObjective();

    var saved;
    if (Array.isArray(bands)){
      saved = new Array(bands.length);
      for (var _svBi = 0, _svBn = bands.length; _svBi < _svBn; _svBi++){
        var _svBb = bands[_svBi];
        if (_svBb === undefined && !(_svBi in bands)) continue;
        saved[_svBi] = { type: _svBb.type, freq: _svBb.freq, gain: _svBb.gain, q: _svBb.q };
      }
    } else saved = bands.map(function(b){ return { type: b.type, freq: b.freq, gain: b.gain, q: b.q }; });

    var _svTot = tot, _svCurves = curves;
    lsGainStep(0.6);
    if (totalObjective() <= before + 1e-12){
      curves = bands.map(function(b){ return aeBandCurve(b, freqs); });
      return true;
    }
    bands.forEach(function(b, bi){ b.type = saved[bi].type; b.freq = saved[bi].freq; b.gain = saved[bi].gain; b.q = saved[bi].q; });
    tot = _svTot;
    curves = _svCurves;
    return false;
  }
  for (var pass = 0; pass < 3; pass++){
    for (var bi3 = 0; bi3 < bands.length; bi3++) nmBand(bi3);
    if (pass < 2) lsRebalance();
  }

  var _hwSnap;
  if (Array.isArray(bands)){
    _hwSnap = new Array(bands.length);
    for (var _hwSi = 0, _hwSn = bands.length; _hwSi < _hwSn; _hwSi++){
      var _hwSb = bands[_hwSi];
      if (_hwSb === undefined && !(_hwSi in bands)) continue;
      _hwSnap[_hwSi] = [_hwSb.type, _hwSb.freq, _hwSb.gain, _hwSb.q];
    }
  } else _hwSnap = bands.map(function(b){ return [b.type, b.freq, b.gain, b.q]; });
  bands.forEach(function(b){ hwClampBand(b, P); });
  var _hwClamped = false;
  for (var _hci = 0; _hci < bands.length; _hci++){
    if (!(_hci in bands)) continue;
    var _hb = bands[_hci], _hs = _hwSnap[_hci];
    if (_hb.type !== _hs[0] || _hb.freq !== _hs[1] || _hb.gain !== _hs[2] || _hb.q !== _hs[3]){ _hwClamped = true; break; }
  }
  if (_hwClamped) tot = aeTotalCurve(bands, freqs);
  return { bands: bands, total: tot, ms: performance.now() - t0 };
}
function hwPreamp(bandList){
  var tot = aeTotalCurve(bandList, AE.freqs), mx = 0;
  for (var i = 0; i < tot.length; i++) if (tot[i] > mx) mx = tot[i];
  return mx > 0 ? -(mx + 1.0) : 0;
}

function hwValidate(bandList, P){
  var v = [];
  if (bandList.length > P.maxBands) v.push("Số band " + bandList.length + " vượt tối đa " + P.maxBands + " của profile.");
  if (Array.isArray(bandList)){
    var _bn = bandList.length;
    for (var i = 0; i < _bn; i++){
      var b = bandList[i];
      if (b === undefined && !(i in bandList)) continue;
      if (P.types.indexOf(b.type) < 0) v.push("Band " + (i + 1) + ": loại filter “" + b.type + "” không được profile cho phép.");
      if (!(b.freq >= P.fcMin - 1e-9 && b.freq <= P.fcMax + 1e-9)) v.push("Band " + (i + 1) + ": Fc " + Math.round(b.freq) + " Hz ngoài khoảng [" + P.fcMin + ", " + P.fcMax + "].");
      if (P.fcStep && Math.abs(b.freq / P.fcStep - Math.round(b.freq / P.fcStep)) > 1e-6) v.push("Band " + (i + 1) + ": Fc lệch bước " + P.fcStep + " Hz.");
      if (!(b.gain >= P.gainMin - 1e-9 && b.gain <= P.gainMax + 1e-9)) v.push("Band " + (i + 1) + ": gain " + (typeof b.gain === "number" ? b.gain : NaN).toFixed(2) + " dB ngoài [" + P.gainMin + ", " + P.gainMax + "].");
      if (P.gainStep && Math.abs(b.gain / P.gainStep - Math.round(b.gain / P.gainStep)) > 1e-6) v.push("Band " + (i + 1) + ": gain lệch bước " + P.gainStep + " dB.");
      if (!(b.q >= P.qMin - 1e-9 && b.q <= P.qMax + 1e-9)) v.push("Band " + (i + 1) + ": Q " + (typeof b.q === "number" ? b.q : NaN).toFixed(2) + " ngoài [" + P.qMin + ", " + P.qMax + "].");
      if (P.qStep && Math.abs(b.q / P.qStep - Math.round(b.q / P.qStep)) > 1e-6) v.push("Band " + (i + 1) + ": Q lệch bước " + P.qStep + ".");
    }
  } else {
    bandList.forEach(function(b, i){
      var tag = "Band " + (i + 1);
      if (P.types.indexOf(b.type) < 0) v.push(tag + ": loại filter “" + b.type + "” không được profile cho phép.");
      if (!(b.freq >= P.fcMin - 1e-9 && b.freq <= P.fcMax + 1e-9)) v.push(tag + ": Fc " + Math.round(b.freq) + " Hz ngoài khoảng [" + P.fcMin + ", " + P.fcMax + "].");
      if (P.fcStep && Math.abs(b.freq / P.fcStep - Math.round(b.freq / P.fcStep)) > 1e-6) v.push(tag + ": Fc lệch bước " + P.fcStep + " Hz.");
      if (!(b.gain >= P.gainMin - 1e-9 && b.gain <= P.gainMax + 1e-9)) v.push(tag + ": gain " + (typeof b.gain === "number" ? b.gain : NaN).toFixed(2) + " dB ngoài [" + P.gainMin + ", " + P.gainMax + "].");
      if (P.gainStep && Math.abs(b.gain / P.gainStep - Math.round(b.gain / P.gainStep)) > 1e-6) v.push(tag + ": gain lệch bước " + P.gainStep + " dB.");
      if (!(b.q >= P.qMin - 1e-9 && b.q <= P.qMax + 1e-9)) v.push(tag + ": Q " + (typeof b.q === "number" ? b.q : NaN).toFixed(2) + " ngoài [" + P.qMin + ", " + P.qMax + "].");
      if (P.qStep && Math.abs(b.q / P.qStep - Math.round(b.q / P.qStep)) > 1e-6) v.push(tag + ": Q lệch bước " + P.qStep + ".");
    });
  }
  return v;
}

function hwErrAndWeights(prep, targetId, adj){
  var tf = aeTargetCurve(targetId, adj.tilt, adj.bass, adj.ear);
  if (typeof AE.freqs.map !== "function") throw new TypeError("AE.freqs.map is not a function");
  var _nf = AE.freqs.length, err = new Array(_nf), W = new Array(_nf);
  for (var _ei = 0; _ei < _nf; _ei++){ var _ef = AE.freqs[_ei]; if (_ef === undefined && !(_ei in AE.freqs)) continue; err[_ei] = tf(_ef) - prep.sm[_ei]; }
  for (var _wi = 0; _wi < _nf; _wi++){ var _wf = AE.freqs[_wi]; if (_wf === undefined && !(_wi in AE.freqs)) continue; W[_wi] = aeWeight(_wf); }
  if (typeof prep.nulls.forEach !== "function") throw new TypeError("prep.nulls.forEach is not a function");
  var _nn = prep.nulls.length;
  for (var _ni = 0; _ni < _nn; _ni++){ var nl = prep.nulls[_ni]; if (nl === undefined && !(_ni in prep.nulls)) continue;
    for (var i = 0; i < AE.freqs.length; i++) if (AE.freqs[i] >= nl.fLo && AE.freqs[i] <= nl.fHi) W[i] = 0;
  }
  return { err: err, W: W };
}
function hwRenderSpec(){
  var P = HW_PROFILES[_hwProfileEl.value];
  function step(v, unit){ return v ? " · bước " + v + " " + unit : " · liên tục"; }

  var _hwTy;
  if (Array.isArray(P.types)){
    _hwTy = "";
    for (var _hwTi = 0, _hwTn = P.types.length; _hwTi < _hwTn; _hwTi++){
      if (_hwTi) _hwTy += ", ";
      var _hwT = P.types[_hwTi];
      if (_hwT === undefined && !(_hwTi in P.types)) continue;
      var _hwL = AE_TYPLBL[_hwT] || _hwT;
      if (_hwL !== null && _hwL !== undefined) _hwTy += _hwL;
    }
  } else _hwTy = P.types.map(function(t){ return AE_TYPLBL[t] || t; }).join(", ");
  _hwSpecEl.innerHTML =
    '<div class="kv"><span>Số band tối đa</span><b>' + P.maxBands + '</b></div>' +
    '<div class="kv"><span>Loại filter cho phép</span><b>' + _hwTy + '</b></div>' +
    '<div class="kv"><span>Fc</span><b>' + P.fcMin + " – " + P.fcMax + " Hz" + step(P.fcStep, "Hz") + '</b></div>' +
    '<div class="kv"><span>Gain</span><b>' + P.gainMin + " … +" + P.gainMax + " dB" + step(P.gainStep, "dB") + '</b></div>' +
    '<div class="kv"><span>Q</span><b>' + P.qMin + " – " + P.qMax + step(P.qStep, "") + '</b></div>' +
    '<p class="note" style="margin:8px 0 0">' + P.note + '</p>';
}
var _btnHwSolveEl = $("btnHwSolve"), _hwSpecEl = $("hwSpec"), _hwWarnEl = $("hwWarn"), _hwOutEl = $("hwOut"), _btnHwPreviewEl = $("btnHwPreview"), _expSrcEl = $("expSrc"), _expMetaEl = $("expMeta");
(function hwInit(){
  var sel = _hwProfileEl;

  var _hwKeys = Object.keys(HW_PROFILES);
  for (var _hwI = 0, _hwN = _hwKeys.length; _hwI < _hwN; _hwI++){
    var k = _hwKeys[_hwI];
    var o = document.createElement("option"); o.value = k; o.textContent = HW_PROFILES[k].name + " — tối đa " + HW_PROFILES[k].maxBands + " band";
    sel.appendChild(o);
  }
  sel.value = "moondropDsp";
  sel.addEventListener("change", hwRenderSpec);
  hwRenderSpec();
  _btnHwSolveEl.disabled = false;
})();
_btnHwSolveEl.addEventListener("click", function(){
  var wl = _hwWarnEl, out = _hwOutEl;
  if (!AE.points){
    out.innerHTML = "";
    wl.innerHTML = "<li>Hãy chọn tai nghe trước ở Bước 1 của panel AutoEQ (tai nghe tích hợp, tai nghe mẫu kiểm chứng, hoặc tai nghe bạn thêm qua file đo) — rồi mới chạy Hardware Solver.</li>";
    return;
  }
  var P = HW_PROFILES[_hwProfileEl.value];
  var btn = this; btn.disabled = true; btn.textContent = "Đang chạy lại bộ tối ưu với ràng buộc " + P.name + "…";
  setTimeout(function(){
    try {
      var prep = { ptsN: AE.ptsN, rawG: AE.rawG, sm: AE.sm, nulls: AE.nulls };
      var adj = aeAdj(), targetId = _aeTargetEl.value;
      aeComputeAsync(prep, targetId, adj, 10, false, false, undefined, function(unc){
      try {
      var ew = hwErrAndWeights(prep, targetId, adj);
      var sol = hwSolve(AE.freqs, ew.err, ew.W, P);
      sol = expQuantHwGuard(sol, ew, P);

      var errAfterArr;
      if (Array.isArray(ew.err)){
        errAfterArr = new Array(ew.err.length);
        for (var _ei = 0, _en = ew.err.length; _ei < _en; _ei++){ var _e = ew.err[_ei]; if (_e === undefined && !(_ei in ew.err)) continue; errAfterArr[_ei] = _e - sol.total[_ei]; }
      } else errAfterArr = ew.err.map(function(e, i){ return e - sol.total[i]; });
      var rmsAfter = aeRms(errAfterArr, AE.freqs);
      var delta = rmsAfter - unc.errAfter;
      var pre = hwPreamp(sol.bands);
      var viol = hwValidate(sol.bands, P);
      HW.last = { profileId: _hwProfileEl.value, profile: P, bands: sol.bands, preamp: pre,
                  rmsBefore: unc.errBefore, rmsUnc: unc.errAfter, rmsAfter: rmsAfter, delta: delta,
                  ms: sol.ms, target: targetId, headphone: AE.name, rig: AE.rig };
      out.innerHTML =
        '<div class="kv" style="margin-top:8px"><span>RMS error gốc (đường đo vs target)</span><b>' + unc.errBefore.toFixed(2) + ' dB</b></div>' +
        '<div class="kv"><span>RMS sau tối ưu không giới hạn (10 band, Giai đoạn 2)</span><b class="green">' + unc.errAfter.toFixed(2) + ' dB</b></div>' +
        '<div class="kv"><span>RMS sau tối ưu theo ' + P.name + ' (' + sol.bands.length + ' band)</span><b class="cyan">' + rmsAfter.toFixed(2) + ' dB</b></div>' +
        '<div class="kv"><span>Delta RMS so với bản không giới hạn (âm = bản theo profile còn khớp hơn)</span><b class="' + (delta > 0.05 ? "amber" : "green") + '">' + (delta >= 0 ? "+" : "") + delta.toFixed(2) + ' dB</b></div>' +
        '<div class="kv"><span>Pre-amp của preset theo profile (luật Giai đoạn 1)</span><b class="amber">' + fmtDb(pre) + ' dB</b></div>' +
        '<div class="kv"><span>Thời gian chạy lại solver</span><b>' + Math.round(sol.ms) + ' ms</b></div>' +
        '<div class="kv"><span>Validator của profile</span><b class="' + (viol.length ? "red" : "green") + '">' + (viol.length ? viol.length + " vi phạm" : "HỢP LỆ — 0 vi phạm") + '</b></div>';

      if (viol.length){
        if (Array.isArray(viol)){
          var _violHtml = "";
          for (var _vi = 0, _vn = viol.length; _vi < _vn; _vi++){
            var s = viol[_vi];
            if (s === undefined && !(_vi in viol)) continue;

            _violHtml += "<li>" + (typeof s === "string" && s.indexOf("<") < 0 ? s : s.replace(/</g, "&lt;")) + "</li>";
          }
          wl.innerHTML = _violHtml;
        } else wl.innerHTML = viol.map(function(s){ return "<li>" + s.replace(/</g, "&lt;") + "</li>"; }).join("");
      } else wl.innerHTML = '<li class="ok">Preset ' + sol.bands.length + ' band cho ' + P.name + ' hợp lệ 100% qua validator: đúng số band, đúng loại filter, Fc/gain/Q trong khoảng và đúng bước của profile. Nguồn band để xuất đã tự chuyển sang kết quả solver này.</li>';
      _btnHwPreviewEl.disabled = false;
      _expSrcEl.value = "hw";
      expMetaLine();
      } catch (err) {
        wl.innerHTML = "<li>Lỗi khi chạy Hardware Solver: " + String(err.message || err).replace(/</g, "&lt;") + "</li>";
      }
      btn.disabled = false; btn.textContent = "Chạy lại bộ tối ưu với ràng buộc của thiết bị này";
      });
    } catch (err) {
      wl.innerHTML = "<li>Lỗi khi chạy Hardware Solver: " + String(err.message || err).replace(/</g, "&lt;") + "</li>";
      btn.disabled = false; btn.textContent = "Chạy lại bộ tối ưu với ràng buộc của thiết bị này";
    }
  }, 30);
});
_btnHwPreviewEl.addEventListener("click", function(){
  if (!HW.last) return;
  var srcB = HW.last.bands, BS = bandSet();
  bands.forEach(function(b, i){
    var sb = srcB[i];
    if (sb){ b.type = sb.type; b.freq = sb.freq; b.gain = sb.gain; b.q = sb.q; b.on = true; }
    else { b.freq = BS.freqs[i]; b.type = BS.types[i]; b.gain = 0; b.q = BS.defq[i]; b.on = true; }
  });
  selBand = 0;
  updateAll(true);
  _hwWarnEl.innerHTML = '<li class="ok">Đã áp ' + Math.min(bands.length, srcB.length) + ' band đầu của kết quả ' + HW.last.profile.name + ' vào engine (' + bands.length + ' band) để nghe thử' + (srcB.length > bands.length ? ' — preset đầy đủ ' + srcB.length + ' band nằm trong file xuất (panel Universal Export, nguồn “Kết quả Hardware Solver”); muốn nghe thử đủ ' + srcB.length + ' band, chuyển engine sang chế độ 20 band ở khu vực EQ rồi áp lại.' : '.') + '</li>';
});

function expSource(){
  if (_expSrcEl.value === "hw"){
    if (!HW.last) return null;
    return { bands: HW.last.bands.map(function(b){ return { type: b.type, freq: b.freq, gain: b.gain, q: b.q, on: true }; }),
             preamp: HW.last.preamp, profile: HW.last.profile.name, target: HW.last.target, headphone: HW.last.headphone, rig: HW.last.rig };
  }

  var _esB;
  if (Array.isArray(bands)){
    _esB = new Array(bands.length);
    for (var _esI = 0, _esN = bands.length; _esI < _esN; _esI++){
      var _esBand = bands[_esI];
      if (_esBand === undefined && !(_esI in bands)) continue;
      _esB[_esI] = { type: _esBand.type, freq: _esBand.freq, gain: _esBand.gain, q: _esBand.q, on: _esBand.on };
    }
  } else _esB = bands.map(function(b){ return { type: b.type, freq: b.freq, gain: b.gain, q: b.q, on: b.on }; });
  return { bands: _esB,
           preamp: appliedPreDb(), profile: "Engine trực tiếp — " + bands.length + " band, không qua Hardware Solver",
           target: _aeTargetEl.value, headphone: AE.name || (DB.cur ? DB.cur.headphone : ""), rig: AE.rig || "other" };
}
function expMetaFor(src, date){
  return { headphone: src.headphone || "Preset EQ hiện tại (chưa gắn đường đo)", rig: src.rig || "other",
    targetName: (AE_TARGETS[src.target] ? AE_TARGETS[src.target].name : String(src.target || "—")),
    profile: src.profile, dateISO: (date || new Date()).toISOString(), app: APP5_NAME, preamp: src.preamp };
}
function expMetaLine(){
  var s = expSource(), el = _expMetaEl;
  if (!s){ el.textContent = "Chưa có kết quả Hardware Solver — hãy chạy solver ở panel trên, hoặc đổi nguồn về “EQ hiện tại của engine”."; return; }
  var m = expMetaFor(s);
  el.textContent = m.headphone + " · rig " + (AE_RIGLBL[m.rig] || m.rig) + " · target " + m.targetName + " · pre-amp " + fmtDb(s.preamp) + " dB · " + s.bands.length + " band · " + m.profile;
}

var GEQ_SETS = {
  "10": [31, 62, 125, 250, 500, 1000, 2000, 4000, 8000, 16000],
  "31": [20, 25, 31.5, 40, 50, 63, 80, 100, 125, 160, 200, 250, 315, 400, 500,
         630, 800, 1000, 1250, 1600, 2000, 2500, 3150, 4000, 5000, 6300,
         8000, 10000, 12500, 16000, 20000]
};
function geqBandDbAt(b, freq, fs){
  if (typeof freq !== "number" || typeof fs !== "number" || !isFinite(freq) || !isFinite(fs) || freq <= 0 || fs <= 0) return NaN;
  if (!b || typeof b !== "object" || Array.isArray(b)) return NaN;
  if (b.on === false) return 0;
  if (typeof b.freq !== "number" || typeof b.gain !== "number" || typeof b.q !== "number" || !isFinite(b.freq) || !isFinite(b.gain) || !isFinite(b.q)) return NaN;
  if (b.type !== "peaking" && b.type !== "lowshelf" && b.type !== "highshelf" && b.type !== "lowpass" && b.type !== "highpass" && b.type !== "bandpass" && b.type !== "notch" && b.type !== "allpass") return NaN;
  if (b.gain === 0 && (b.type === "peaking" || b.type === "lowshelf" || b.type === "highshelf")) return 0;
  return biquadMagDb(rbjCoeffs(b.type, b.freq, b.gain, b.q, fs), freq, fs);
}
function geqTargetDb(bands, freq, fs){
  if (!Array.isArray(bands) || typeof freq !== "number" || typeof fs !== "number" || !isFinite(freq) || !isFinite(fs) || freq <= 0 || fs <= 0) return NaN;
  var s = 0, i;
  for (i = 0; i < bands.length; i++) s += geqBandDbAt(bands[i], freq, fs);
  return s;
}
function geqWeights(freqs, freq){
  if (!(Array.isArray(freqs) || (ArrayBuffer.isView(freqs) && !(freqs instanceof DataView) && !(freqs instanceof BigInt64Array) && !(freqs instanceof BigUint64Array)))) return [];
  var m = freqs.length, w = new Array(m), i;
  for (i = 0; i < m; i++) w[i] = 0;
  for (i = 0; i < m; i++) if (typeof freqs[i] !== "number" || !isFinite(freqs[i]) || freqs[i] <= 0 || (i > 0 && freqs[i] <= freqs[i - 1])) return w;
  if (typeof freq !== "number" || !isFinite(freq) || freq <= 0) return w;
  if (freq <= freqs[0]){ w[0] = 1; return w; }
  if (freq >= freqs[m - 1]){ w[m - 1] = 1; return w; }
  for (i = 0; i < m - 1; i++){
    if (freq >= freqs[i] && freq <= freqs[i + 1]){
      var t = (Math.log2(freq) - Math.log2(freqs[i])) / (Math.log2(freqs[i + 1]) - Math.log2(freqs[i]));
      w[i] = 1 - t; w[i + 1] = t; return w;
    }
  }
  return w;
}
var GEQ_WS = [0, 0, 0, 0];

function geqWeightsSparse(freqs, freq){
  if (typeof freq !== "number" || !isFinite(freq) || freq <= 0 || !(Array.isArray(freqs) || (ArrayBuffer.isView(freqs) && !(freqs instanceof DataView) && !(freqs instanceof BigInt64Array) && !(freqs instanceof BigUint64Array)))) return 0;
  var m = freqs.length, i, t;
  if (!m) return 0;
  for (i = 0; i < m; i++) if (typeof freqs[i] !== "number" || !isFinite(freqs[i]) || freqs[i] <= 0 || (i > 0 && freqs[i] <= freqs[i - 1])) return 0;
  if (freq <= freqs[0]){ GEQ_WS[0] = 0; GEQ_WS[1] = 1; return 1; }
  if (freq >= freqs[m - 1]){ GEQ_WS[0] = m - 1; GEQ_WS[1] = 1; return 1; }
  for (i = 0; i < m - 1; i++){
    if (freq >= freqs[i] && freq <= freqs[i + 1]){
      var _l0 = Math.log(freqs[i]);
      t = (Math.log(freq) - _l0) / (Math.log(freqs[i + 1]) - _l0);
      if (t === 0){ GEQ_WS[0] = i; GEQ_WS[1] = 1; return 1; }
      if (t === 1){ GEQ_WS[0] = i + 1; GEQ_WS[1] = 1; return 1; }
      GEQ_WS[0] = i; GEQ_WS[1] = 1 - t; GEQ_WS[2] = i + 1; GEQ_WS[3] = t; return 2;
    }
  }
  return 0;
}
function geqInterp(freqs, gains, freq){
  if (typeof freq !== "number" || !(Array.isArray(freqs) || (ArrayBuffer.isView(freqs) && !(freqs instanceof DataView) && !(freqs instanceof BigInt64Array) && !(freqs instanceof BigUint64Array))) || !(Array.isArray(gains) || (ArrayBuffer.isView(gains) && !(gains instanceof DataView) && !(gains instanceof BigInt64Array) && !(gains instanceof BigUint64Array)))) return NaN;
  if (gains.length > freqs.length) return NaN;
  var n = geqWeightsSparse(freqs, freq), s = 0, k;
  if (!n) return NaN;
  for (k = 0; k < n; k++){ if (GEQ_WS[2*k] >= gains.length || typeof gains[GEQ_WS[2*k]] !== "number" || !isFinite(gains[GEQ_WS[2*k]])) return NaN; s += GEQ_WS[2*k+1] * gains[GEQ_WS[2*k]]; }
  return s;
}

function geqSolveGauss(A, y){
  if (!Array.isArray(A) || !Array.isArray(y) || A.length !== y.length) return null;
  var n = y.length, M = [], i, j, k, piv, tmp, f;
  for (i = 0; i < n; i++){
    if (!Array.isArray(A[i]) || A[i].length !== n || typeof y[i] !== "number") return null;
    for (j = 0; j < n; j++) if (typeof A[i][j] !== "number") return null;
  }
  for (i = 0; i < n; i++){ M.push(A[i].slice()); M[i].push(y[i]); }
  for (k = 0; k < n; k++){
    piv = k;
    for (i = k + 1; i < n; i++) if (Math.abs(M[i][k]) > Math.abs(M[piv][k])) piv = i;
    if (Math.abs(M[piv][k]) < 1e-14) return null;
    if (piv !== k){ tmp = M[k]; M[k] = M[piv]; M[piv] = tmp; }
    var _prow = M[k];
    for (i = k + 1; i < n; i++){
      var _rrow = M[i];
      f = _rrow[k] / _prow[k];

      for (j = k + 1; j <= n; j++) _rrow[j] -= f * _prow[j];
    }
  }
  var x = new Array(n);
  for (i = n - 1; i >= 0; i--){
    var s = M[i][n];
    for (j = i + 1; j < n; j++) s -= M[i][j] * x[j];
    x[i] = s / M[i][i];
  }
  return x;
}

function geqFit(bands, fixedFreqs, fs){

  if (!bands || typeof bands.length !== "number" || !fixedFreqs || typeof fixedFreqs.length !== "number" || fixedFreqs.length < 1)
    throw new TypeError("geqFit: bands/fixedFreqs phai la mang co thuoc tinh length, fixedFreqs it nhat 1 tan so");
  for (var _gf = 0; _gf < fixedFreqs.length; _gf++)
    if (!isFinite(fixedFreqs[_gf]) || fixedFreqs[_gf] <= 0)
      throw new TypeError("geqFit: fixedFreqs[" + _gf + "] khong phai tan so huu han > 0");
  if (typeof fs !== "number" || !isFinite(fs) || fs <= 0)
    throw new TypeError("geqFit: fs phai la so huu han > 0");
  var grid = aeGridFreqs(), m = fixedFreqs.length, i, j, g;
  var AtA = [], AtY = [];
  for (i = 0; i < m; i++){ AtA.push(new Array(m).fill(0)); AtY.push(0); }

  var co = new Array(bands.length);
  for (i = 0; i < bands.length; i++){
    var _b = bands[i];
    co[i] = (!_b || _b.on === false || (!_b.gain && _b.gain !== 0) || (_b.gain === 0 && (_b.type === "peaking" || _b.type === "lowshelf" || _b.type === "highshelf"))) ? null : rbjCoeffs(_b.type, _b.freq, _b.gain, _b.q, fs);
  }
  var targets = new Array(grid.length).fill(0);
  var _gwFast = fixedFreqs.length >= 2 && grid.length > 0 && fixedFreqs[0] > 0;
  if (_gwFast){
    for (var _wfi = 0; _wfi < fixedFreqs.length; _wfi++){
      if (!isFinite(fixedFreqs[_wfi]) || (_wfi > 0 && !(fixedFreqs[_wfi] > fixedFreqs[_wfi-1]))){ _gwFast = false; break; }
    }
  }
  if (_gwFast){
    for (var _wgi = 0; _wgi < grid.length; _wgi++){
      if (!isFinite(grid[_wgi]) || (_wgi > 0 && !(grid[_wgi] >= grid[_wgi-1]))){ _gwFast = false; break; }
    }
  }

  var _gwLogF = null;
  if (_gwFast){
    if (Array.isArray(fixedFreqs)){
      _gwLogF = new Array(fixedFreqs.length);
      for (var _gwLi = 0, _gwLn = fixedFreqs.length; _gwLi < _gwLn; _gwLi++){
        var _gwLf = fixedFreqs[_gwLi];
        if (_gwLf === undefined && !(_gwLi in fixedFreqs)) continue;
        _gwLogF[_gwLi] = Math.log(_gwLf);
      }
    } else _gwLogF = fixedFreqs.map(function(_f){ return Math.log(_f); });
  }
  var _gwGridLog = _gwFast ? new Array(grid.length) : null;
  var _gwP = 0, _gwM = fixedFreqs.length;
  var _tgCw = new Float64Array(grid.length), _tgSw = new Float64Array(grid.length), _tgCw2 = null, _tgSw2 = null;
  for (g = 0; g < grid.length; g++){
    var _tw = 2*Math.PI*grid[g]/fs, _tcw = Math.cos(_tw), _tsw = Math.sin(_tw);
    _tgCw[g] = _tcw; _tgSw[g] = _tsw;
  }
  for (i = 0; i < bands.length; i++) if (co[i]) {
    var _c = co[i];
    var _b0 = _c.b0, _b1 = _c.b1, _b2 = _c.b2, _a1 = _c.a1, _a2 = _c.a2;

    var _b0m2 = _b0-_b2, _2b2 = 2*_b2, _1ma2 = 1-_a2, _2a2 = 2*_a2;
    if (isFinite(_b0+_b1+_b2+_a1+_a2) && isFinite(_b0m2+_2b2+_1ma2+_2a2)){
      for (g = 0; g < grid.length; g++){
        var _cw = _tgCw[g], _tb = _b1+_2b2*_cw, _ta = _a1+_2a2*_cw;
        var _nr = _b0m2+_cw*_tb, _ni = -(_tgSw[g]*_tb);
        var _dr = _1ma2+_cw*_ta, _di = -(_tgSw[g]*_ta);
        targets[g] += 4.342944819032518*Math.log(Math.max(1e-18,(_nr*_nr+_ni*_ni)/Math.max(1e-24,(_dr*_dr+_di*_di))));
      }
    } else {
      if (!_tgCw2){ _tgCw2 = new Float64Array(grid.length); _tgSw2 = new Float64Array(grid.length); for (var _tgj = 0; _tgj < grid.length; _tgj++){ var _tgc = _tgCw[_tgj]; _tgCw2[_tgj] = 2*_tgc*_tgc - 1; _tgSw2[_tgj] = 2*_tgSw[_tgj]*_tgc; } }
      for (g = 0; g < grid.length; g++){
        var _cw = _tgCw[g], _sw = _tgSw[g], _cw2 = _tgCw2[g], _sw2 = _tgSw2[g];
        var _nr = _b0 + _b1*_cw + _b2*_cw2, _ni = -(_b1*_sw + _b2*_sw2);
        var _dr = 1 + _a1*_cw + _a2*_cw2, _di = -(_a1*_sw + _a2*_sw2);
        targets[g] += 4.342944819032518*Math.log(Math.max(1e-18,(_nr*_nr+_ni*_ni)/Math.max(1e-24,(_dr*_dr+_di*_di))));
      }
    }
  }
  for (g = 0; g < grid.length; g++){
    var t = targets[g];
    var nw;
    if (_gwFast){
      var _fg2 = grid[g];
      if (_fg2 <= fixedFreqs[0]){ GEQ_WS[0] = 0; GEQ_WS[1] = 1; nw = 1; }
      else if (_fg2 >= fixedFreqs[_gwM-1]){ GEQ_WS[0] = _gwM-1; GEQ_WS[1] = 1; nw = 1; }
      else {
        while (_gwP < _gwM - 2 && _fg2 > fixedFreqs[_gwP+1]) _gwP++;
        var _lg2 = Math.log(_fg2); _gwGridLog[g] = _lg2;
        var _t2 = (_lg2 - _gwLogF[_gwP]) / (_gwLogF[_gwP+1] - _gwLogF[_gwP]);
        if (_t2 === 0){ GEQ_WS[0] = _gwP; GEQ_WS[1] = 1; nw = 1; }
        else if (_t2 === 1){ GEQ_WS[0] = _gwP+1; GEQ_WS[1] = 1; nw = 1; }
        else { GEQ_WS[0] = _gwP; GEQ_WS[1] = 1-_t2; GEQ_WS[2] = _gwP+1; GEQ_WS[3] = _t2; nw = 2; }
      }
    } else {
      nw = geqWeightsSparse(fixedFreqs, grid[g]);
    }
    if (nw === 1){
      var _w1 = GEQ_WS[1];
      if (_w1){
        var _i1 = GEQ_WS[0];
        AtY[_i1] += _w1 * t;
        AtA[_i1][_i1] += _w1 * _w1;
      }
    } else if (nw === 2){
      var _w0 = GEQ_WS[1], _w2 = GEQ_WS[3];
      var _i0 = GEQ_WS[0], _i2 = GEQ_WS[2];
      if (_w0){
        AtY[_i0] += _w0 * t;
        if (_w0) AtA[_i0][_i0] += _w0 * _w0;
        if (_w2) AtA[_i0][_i2] += _w0 * _w2;
      }
      if (_w2){
        AtY[_i2] += _w2 * t;
        if (_w0) AtA[_i2][_i0] += _w2 * _w0;
        if (_w2) AtA[_i2][_i2] += _w2 * _w2;
      }
    } else {
      for (var k = 0; k < nw; k++){
        var wi = GEQ_WS[2*k+1];
        if (!wi) continue;
        var ii = GEQ_WS[2*k];
        AtY[ii] += wi * t;
        for (var k2 = 0; k2 < nw; k2++){
          var wj = GEQ_WS[2*k2+1];
          if (!wj) continue;
          AtA[ii][GEQ_WS[2*k2]] += wi * wj;
        }
      }
    }
  }

  for (i = 0; i < m; i++) AtA[i][i] += 1e-12;
  var gains = geqSolveGauss(AtA, AtY);
  if (!gains) return null;
  var se = 0, mx = 0, mxF = grid[0];

  var _geqFast = gains.length <= fixedFreqs.length && fixedFreqs.length >= 1 && grid.length > 0 && fixedFreqs[0] > 0;
  if (_geqFast){
    for (var _fi = 0; _fi < fixedFreqs.length; _fi++){
      if (!isFinite(fixedFreqs[_fi]) || (_fi > 0 && !(fixedFreqs[_fi] > fixedFreqs[_fi-1]))){ _geqFast = false; break; }
    }
  }
  if (_geqFast){
    for (var _gi = 0; _gi < grid.length; _gi++){
      if (!isFinite(grid[_gi]) || (_gi > 0 && !(grid[_gi] >= grid[_gi-1]))){ _geqFast = false; break; }
    }
  }
  if (_geqFast){
    var _logF = _gwLogF;
    if (!_logF){
      if (Array.isArray(fixedFreqs)){
        _logF = new Array(fixedFreqs.length);
        for (var _lgLi = 0, _lgLn = fixedFreqs.length; _lgLi < _lgLn; _lgLi++){
          var _lgLf = fixedFreqs[_lgLi];
          if (_lgLf === undefined && !(_lgLi in fixedFreqs)) continue;
          _logF[_lgLi] = Math.log(_lgLf);
        }
      } else _logF = fixedFreqs.map(function(_f){ return Math.log(_f); });
    }
    var _p = 0, _m = fixedFreqs.length;
    for (g = 0; g < grid.length; g++){
      var _fg = grid[g], _interp;
      if (_fg <= fixedFreqs[0]){
        _interp = 0; if (0 < gains.length) _interp += gains[0];
      } else if (_fg >= fixedFreqs[_m-1]){
        _interp = 0; if ((_m-1) < gains.length) _interp += gains[_m-1];
      } else {
        while (_p < _m - 2 && _fg > fixedFreqs[_p+1]) _p++;
        var _t = ((_gwGridLog ? _gwGridLog[g] : Math.log(_fg)) - _logF[_p]) / (_logF[_p+1] - _logF[_p]);
        if (_t === 0){ _interp = 0; if (_p < gains.length) _interp += gains[_p]; }
        else if (_t === 1){ _interp = 0; if ((_p+1) < gains.length) _interp += gains[_p+1]; }
        else { _interp = 0; if (_p < gains.length) _interp += (1 - _t) * gains[_p]; if ((_p+1) < gains.length) _interp += _t * gains[_p+1]; }
      }
      var e = _interp - targets[g];
      se += e * e;
      if (Math.abs(e) > mx){ mx = Math.abs(e); mxF = grid[g]; }
    }
  } else {
    for (g = 0; g < grid.length; g++){
      var e = geqInterp(fixedFreqs, gains, grid[g]) - targets[g];
      se += e * e;
      if (Math.abs(e) > mx){ mx = Math.abs(e); mxF = grid[g]; }
    }
  }
  return { freqs: fixedFreqs.slice(), gains: gains,
           rms: Math.sqrt(se / grid.length), max: mx, maxFreq: mxF, points: grid.length };
}

var EXP_PROFILES = {
  dawnPro2: { id: "dawnPro2", name: "Moondrop Dawn Pro 2", bands: 8,
    types: ["peaking", "lowshelf", "highshelf", "lowpass", "highpass"],
    gainMin: -18, gainMax: 12, qMin: 0.1, qMax: 10, fMin: 20, fMax: 20000,
    preMin: null, preMax: 0, preInt: false, padTo: 0, qComp: null, maxCascade: null },
  boseQcUltra: { id: "boseQcUltra", name: "Bose QC Ultra (QCC5181) — host 10-band", bands: 10,
    types: ["peaking", "lowshelf", "highshelf"],
    gainMin: -6, gainMax: 6, qMin: 0.5, qMax: 4, fMin: 20, fMax: 15000,
    preMin: null, preMax: 0, preInt: false, padTo: 0, qComp: null, maxCascade: null },
  streamMagic: { id: "streamMagic", name: "Cambridge Audio StreamMagic (CXN 100)", bands: 7,
    types: ["peaking", "lowshelf", "highshelf", "lowpass", "highpass"],
    gainMin: -6, gainMax: 3, qMin: 0.64, qMax: 1.49, fMin: 80, fMax: 8000,
    preMin: null, preMax: 0, preInt: false, padTo: 0, qComp: null, maxCascade: null },
  melody: { id: "melody", name: "FiiO Snowsky Melody", bands: 10,
    types: ["peaking", "lowshelf", "highshelf", "lowpass", "highpass", "bandpass", "allpass"],
    gainMin: -12, gainMax: 12, qMin: 0.1, qMax: 10, fMin: 20, fMax: 20000,
    preMin: -24, preMax: 0, preInt: true, padTo: 10,
    qComp: { shelf: 1.4142135623730951 }, maxCascade: null },
  k13r2r: { id: "k13r2r", name: "FiiO K13 R2R", bands: 10,
    types: ["peaking", "lowshelf", "highshelf", "lowpass", "highpass", "bandpass", "allpass"],
    gainMin: -24, gainMax: 12, qMin: 0.1, qMax: 10, fMin: 20, fMax: 20000,
    preMin: -24, preMax: 12, preInt: true, padTo: 10,
    qComp: { peak: 1.4142135623730951 }, maxCascade: null },
  epzTp65: { id: "epzTp65", name: "EPZ TP65 (preamp-locked)", bands: 10,
    types: ["peaking", "lowshelf", "highshelf"],
    gainMin: -10, gainMax: 10, qMin: 0.1, qMax: 10, fMin: 20, fMax: 20000,
    preMin: 0, preMax: 0, preInt: true, padTo: 10, qComp: null, maxCascade: 0 }
};
function expProfileValidate(pid, bands, preamp){
  var P = EXP_PROFILES[pid], errs = [];
  if (!P) return { ok: false, errs: ["Thiết bị chưa hỗ trợ: " + pid] };
  if (!Array.isArray(bands)) return { ok: false, errs: ["bands phải là mảng"] };
  if (bands.length > P.bands) errs.push("Quá số band: " + bands.length + "/" + P.bands + " band cho phép");
  for (var i = 0; i < bands.length; i++){
    var b = bands[i], n = "Band " + (i + 1);
    if (!b || typeof b !== "object"){ errs.push(n + ": không phải band"); continue; }
    if (P.types.indexOf(b.type) < 0) errs.push(n + ": loại " + b.type + " không hỗ trợ (" + P.types.join("/") + ")");
    if (typeof b.freq !== "number" || !isFinite(b.freq) || b.freq < P.fMin || b.freq > P.fMax) errs.push(n + ": Fc " + b.freq + " Hz ngoài [" + P.fMin + ", " + P.fMax + "] Hz");
    if (typeof b.gain !== "number" || !isFinite(b.gain) || b.gain < P.gainMin || b.gain > P.gainMax) errs.push(n + ": gain " + b.gain + " dB ngoài [" + P.gainMin + ", " + P.gainMax + "] dB");
    if (typeof b.q !== "number" || !isFinite(b.q) || b.q < P.qMin || b.q > P.qMax) errs.push(n + ": Q " + b.q + " ngoài [" + P.qMin + ", " + P.qMax + "]");
  }
  if (typeof preamp !== "number" || !isFinite(preamp)) errs.push("Preamp không hữu hạn");
  else {
    if (P.preMin !== null && P.preMin !== undefined && preamp < P.preMin) errs.push("Preamp " + preamp + " dB dưới mức tối thiểu " + P.preMin + " dB");
    if (P.preMax !== null && P.preMax !== undefined && preamp > P.preMax) errs.push("Preamp " + preamp + " dB trên mức tối đa " + P.preMax + " dB");
    if (P.preInt && Math.round(preamp) !== preamp) errs.push("Preamp " + preamp + " dB phải là số nguyên dB");
  }
  if (P.maxCascade !== null && P.maxCascade !== undefined){
    var peak = -Infinity;
    var grid = (typeof aeGridFreqs === "function") ? aeGridFreqs() : [];
    var _pvCc = grid.length ? dbBandCoeffs(bands, 48000) : [];
    for (var g = 0; g < grid.length; g++){
      var v = dbBandDbC(_pvCc, grid[g], 48000);
      if (v > peak) peak = v;
    }
    if (peak > P.maxCascade) errs.push("Đỉnh cascade " + peak.toFixed(2) + " dB vượt giới hạn " + P.maxCascade + " dB — dùng cut thay boost");
  }
  return { ok: errs.length === 0, errs: errs };
}
function expProfilePad(pid, bands){
  var P = EXP_PROFILES[pid];
  if (!P || !P.padTo) return bands.slice();
  var out = bands.slice();
  while (out.length < P.padTo) out.push({ type: "peaking", freq: 1000, gain: 0, q: 1, on: true });
  return out;
}
function expProfilePreamp(pid, bands){
  var P = EXP_PROFILES[pid];
  var maxPos = -Infinity;
  for (var i = 0; i < bands.length; i++){
    if (bands[i].on === false) continue;
    var _g = bands[i].gain; if (typeof _g === "number" && isFinite(_g) && _g > maxPos) maxPos = _g;
  }
  if (!isFinite(maxPos)) maxPos = 0;
  var pre = -(maxPos + 0.5);
  if (P){
    if (P.preMin !== null && P.preMin !== undefined && pre < P.preMin) pre = P.preMin;
    if (P.preMax !== null && P.preMax !== undefined && pre > P.preMax) pre = P.preMax;
    if (P.preInt) pre = Math.floor(pre);
  }
  return pre;
}
function expProfileApoText(pid, bands, preamp){
  var P = EXP_PROFILES[pid];
  if (!P) return { ok: false, errs: ["Thiết bị chưa hỗ trợ: " + pid], text: "" };
  var v = expProfileValidate(pid, bands, preamp);
  if (!v.ok) return { ok: false, errs: v.errs, text: "" };
  var T = { peaking: "PK", lowshelf: "LSC", highshelf: "HSC", lowpass: "LPF", highpass: "HPF", notch: "NOTCH", bandpass: "BPF" };

  var _epS = "# Web AutoEQ — " + P.name + " export\nPreamp: " + preamp.toFixed(2) + " dB";
  for (var _epI = 0, _epN = bands.length; _epI < _epN; _epI++){
    var b = bands[_epI];
    if (b === undefined && !(_epI in bands)) continue;
    _epS += "\nFilter " + (_epI + 1) + ": " + (b.on === false ? "OFF" : "ON") + " " + (T[b.type] || "PK") + " Fc " + Math.round(b.freq) + " Hz Gain " + b.gain.toFixed(2) + " dB Q " + b.q.toFixed(2);
  }
  return { ok: true, errs: [], text: _epS + "\n" };
}

function expQuantClamp(v, lo, hi){ if (typeof v !== "number" || typeof lo !== "number" || typeof hi !== "number" || lo > hi) return NaN; return Math.max(lo, Math.min(hi, v)); }
function expQuantSolveLin(Min, bin){
  var n = bin.length, M, i, j, c;

  var _ok = Array.isArray(Min) && Min.length === n && !Object.isFrozen(Min);
  if (_ok) for (i = 0; i < n; i++){
    var _r = Min[i];
    if (!Array.isArray(_r) || _r.length !== n || Object.isFrozen(_r)){ _ok = false; break; }
  }
  if (_ok){ M = Min; for (i = 0; i < n; i++) M[i][n] = bin[i]; }
  else M = Min.map(function(r, i2){ return r.concat([bin[i2]]); });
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
function expQuantBvls(A, y, W, lo, hi, ridgeRel){
  var n = A.length, K = y.length, i, j, k;
  var AtA = [], Atb = new Array(n).fill(0);

  for (i = 0; i < n; i++) AtA.push(new Array(n).fill(0));
  for (i = 0; i < n; i++){
    var _Ai = A[i];
    for (j = i; j < n; j++){
      var _Aj = A[j], s = 0;
      for (k = 0; k < K; k++){ var w = W[k]; if (w) s += w * _Ai[k] * _Aj[k]; }
      AtA[i][j] = s; AtA[j][i] = s;
    }
    var sb = 0;
    for (k = 0; k < K; k++){ var w2 = W[k]; if (w2) sb += w2 * _Ai[k] * y[k]; }
    Atb[i] = sb;
  }
  var meanDiag = 0;
  for (i = 0; i < n; i++) meanDiag += AtA[i][i];
  meanDiag /= Math.max(1, n);
  var lam = (ridgeRel || 0) * meanDiag;
  for (i = 0; i < n; i++) AtA[i][i] += lam;
  var fixed = {};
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
      var xf = expQuantSolveLin(M, rhs);
      free.forEach(function(fi, t){ x[fi] = xf[t]; });
    }
    for (var fk in fixed) x[fk] = fixed[fk];
    var worst = -1, worstV = 1e-12, worstBound = 0;
    free.forEach(function(fi){
      if (x[fi] > hi[fi] + 1e-12 && x[fi] - hi[fi] > worstV){ worst = fi; worstV = x[fi] - hi[fi]; worstBound = hi[fi]; }
      if (x[fi] < lo[fi] - 1e-12 && lo[fi] - x[fi] > worstV){ worst = fi; worstV = lo[fi] - x[fi]; worstBound = lo[fi]; }
    });
    if (worst >= 0){ fixed[worst] = worstBound; x[worst] = worstBound; continue; }
    var rel = -1, relV = 1e-10;
    for (var gi in fixed){
      var g = -Atb[gi];
      for (j = 0; j < n; j++) g += AtA[gi][j] * x[j];
      var bad = (fixed[gi] === lo[gi]) ? -g : g;
      if (bad > relV){ relV = bad; rel = +gi; }
    }
    if (rel >= 0){ delete fixed[rel]; continue; }
    break;
  }
  for (i = 0; i < n; i++) x[i] = Math.max(lo[i], Math.min(hi[i], x[i]));
  return x;
}

function expQuantGainRefit(freqs, errDb, W, srcBands, fs, lo, hi, qLo, qHi){

  var shapes, g0, shapesQ;
  if (Array.isArray(srcBands)){
    var _sn = srcBands.length;
    shapes = new Array(_sn); g0 = new Array(_sn); shapesQ = new Array(_sn);
    for (var _si = 0; _si < _sn; _si++){
      var _sb = srcBands[_si];
      if (_sb === undefined && !(_si in srcBands)) continue;
      shapes[_si] = { type:_sb.type, freq:_sb.freq, q:_sb.q };
    }
    for (var _sj = 0; _sj < _sn; _sj++){
      var _sc = srcBands[_sj];
      if (_sc === undefined && !(_sj in srcBands)) continue;
      g0[_sj] = _sc.gain;
    }
    for (var _sk = 0; _sk < _sn; _sk++){
      var _ss = shapes[_sk];
      if (_ss === undefined && !(_sk in shapes)) continue;
      shapesQ[_sk] = { type:_ss.type, freq:_ss.freq, q: Math.min(Math.max(_ss.q, qLo[_sk]), qHi[_sk]) };
    }
  } else {
    shapes = srcBands.map(function(b){ return { type:b.type, freq:b.freq, q:b.q }; });
    g0 = srcBands.map(function(b){ return b.gain; });
    shapesQ = shapes.map(function(s, i){
      return { type:s.type, freq:s.freq, q: Math.min(Math.max(s.q, qLo[i]), qHi[i]) };
    });
  }
  var Wcur = W;

  var W1gate, W1pure;
  if (Array.isArray(freqs)){
    var _wn = freqs.length;
    W1gate = new Array(_wn); W1pure = new Array(_wn);
    for (var _wi = 0; _wi < _wn; _wi++){
      var _wf = freqs[_wi];
      if (_wf === undefined && !(_wi in freqs)) continue;
      W1gate[_wi] = (_wf >= 20 && _wf <= 10000 && W[_wi] > 0) ? 1 : 0;
      W1pure[_wi] = (_wf <= 10000) ? 1 : 0;
    }
  } else {
    W1gate = freqs.map(function(f, i){ return (f >= 20 && f <= 10000 && W[i] > 0) ? 1 : 0; });
    W1pure = freqs.map(function(f){ return (f <= 10000) ? 1 : 0; });
  }
  var unitBasis = shapesQ.map(function(s){
    return aeBandCurve({ type:s.type, freq:s.freq, gain:1, q:s.q }, freqs, fs);
  });
  var out = [];
  function push(gains){
    var _pb;
    if (Array.isArray(shapesQ)){
      _pb = new Array(shapesQ.length);
      for (var _pi = 0, _pn = shapesQ.length; _pi < _pn; _pi++){
        var _ps = shapesQ[_pi];
        if (_ps === undefined && !(_pi in shapesQ)) continue;
        _pb[_pi] = { type:_ps.type, freq:_ps.freq, gain:gains[_pi], q:_ps.q };
      }
    } else _pb = shapesQ.map(function(s, i){ return { type:s.type, freq:s.freq, gain:gains[i], q:s.q }; });
    out.push(_pb);
  }
  var ridges = [0, 1e-5, 1e-4, 1e-3, 1e-2];
  [Wcur, W1gate, W1pure].forEach(function(Wv){
    ridges.forEach(function(r){
      push(expQuantBvls(unitBasis, errDb, Wv, lo, hi, r));
    });
  });
  function gn(gStart, Wg, ridgeRel, rounds){

    var g;
    if (Array.isArray(gStart)){
      g = new Array(gStart.length);
      for (var _gk = 0; _gk < gStart.length; _gk++){
        var _gv0 = gStart[_gk];
        if (_gv0 === undefined && !(_gk in gStart)) continue;
        g[_gk] = Math.max(lo[_gk], Math.min(hi[_gk], _gv0));
      }
    } else g = gStart.map(function(v, i){ return Math.max(lo[i], Math.min(hi[i], v)); });
    function trueRms(gg){
      var bands = shapesQ.map(function(s, i){ return { type:s.type, freq:s.freq, gain:gg[i], q:s.q }; });
      var tot = aeTotalCurve(bands, freqs, fs);

      if (Array.isArray(errDb) && Array.isArray(freqs)){
        var _s = 0, _c = 0;
        for (var _ii = 0; _ii < errDb.length; _ii++){
          if (freqs[_ii] <= 10000){ var _e = errDb[_ii] - tot[_ii]; _s += _e * _e; _c++; }
        }
        return { rms: _c ? Math.sqrt(_s / _c) : 0, tot: tot };
      }
      var e = errDb.map(function(v, i){ return v - tot[i]; });
      return { rms: aeRms(e, freqs), tot: tot };
    }
    var cur = trueRms(g);
    for (var rd = 0; rd < rounds; rd++){
      var J = shapesQ.map(function(s, i){
        var bp = { type:s.type, freq:s.freq, gain:g[i] + 0.5, q:s.q };
        var bm = { type:s.type, freq:s.freq, gain:g[i] - 0.5, q:s.q };
        var cp = aeBandCurve(bp, freqs, fs), cm = aeBandCurve(bm, freqs, fs);

        if (Array.isArray(cp)){
          for (var _jk = 0; _jk < cp.length; _jk++){
            var _jv = cp[_jk];
            if (_jv === undefined && !(_jk in cp)) continue;
            cp[_jk] = _jv - cm[_jk];
          }
          return cp;
        }
        return cp.map(function(v, k){ return v - cm[k]; });
      });

      var resid;
      if (Array.isArray(errDb)){
        resid = new Array(errDb.length);
        for (var _rk = 0; _rk < errDb.length; _rk++){
          var _rv = errDb[_rk];
          if (_rv === undefined && !(_rk in errDb)) continue;
          resid[_rk] = _rv - cur.tot[_rk];
        }
      } else resid = errDb.map(function(v, i){ return v - cur.tot[i]; });
      var dlo, dhi;
      if (Array.isArray(g)){
        dlo = new Array(g.length); dhi = new Array(g.length);
        for (var _dk = 0; _dk < g.length; _dk++){
          var _gv = g[_dk];
          if (_gv === undefined && !(_dk in g)) continue;
          dlo[_dk] = lo[_dk] - _gv;
        }
        for (var _ek = 0; _ek < g.length; _ek++){
          var _gw = g[_ek];
          if (_gw === undefined && !(_ek in g)) continue;
          dhi[_ek] = hi[_ek] - _gw;
        }
      } else {
        dlo = g.map(function(v, i){ return lo[i] - v; });
        dhi = g.map(function(v, i){ return hi[i] - v; });
      }
      var delta = expQuantBvls(J, resid, Wg, dlo, dhi, ridgeRel);
      var step = 1, improved = false;
      for (var h = 0; h < 5; h++){
        var g2;
        if (Array.isArray(g)){
          g2 = new Array(g.length);
          for (var _fk = 0; _fk < g.length; _fk++){
            var _gx = g[_fk];
            if (_gx === undefined && !(_fk in g)) continue;
            g2[_fk] = _gx + step * delta[_fk];
          }
        } else g2 = g.map(function(v, i){ return v + step * delta[i]; });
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
    var gBv = expQuantBvls(unitBasis, errDb, Wg, lo, hi, 1e-4);
    gn(gBv, Wg, 1e-4, 3);
  });
  return out;
}

function expQuantRefit(bands, errDb, freqs, W, gainStep, opts){
  try {
    opts = opts || {};
    var fcStep = opts.fcStep > 0 ? opts.fcStep : 1;
    var qStep = opts.qStep > 0 ? opts.qStep : 0.01;
    var fMin = isFinite(opts.fMin) ? opts.fMin : 20;
    var fMax = isFinite(opts.fMax) ? opts.fMax : 20000;
    var fs = opts.fs > 0 ? opts.fs : 48000;
    if (!Array.isArray(bands) || !bands.length) return null;
    if (!freqs || !errDb || !W || errDb.length < freqs.length || W.length < freqs.length) return null;
    if (!(gainStep > 0) || !isFinite(gainStep)) return null;
    var i;
    for (i = 0; i < bands.length; i++){
      var b0 = bands[i];
      if (!b0 || typeof b0.type !== "string" || b0.on === false ||
          !isFinite(b0.freq) || !isFinite(b0.gain) || !isFinite(b0.q)) return null;
    }

    function capGainAt(f){
      var cap = f > AE_LIMITS.trebleHz ? AE_LIMITS.trebleGainMax : AE_LIMITS.gainMax;
      return isFinite(opts.gainHi) ? Math.min(opts.gainHi, cap) : cap;
    }
    function capGainLoAt(f){
      var cap = f > AE_LIMITS.trebleHz ? AE_LIMITS.trebleGainMax : AE_LIMITS.gainMax;
      return isFinite(opts.gainLo) ? Math.max(opts.gainLo, -cap) : -cap;
    }
    function capQAt(f){
      var cap = f > AE_LIMITS.trebleHz ? AE_LIMITS.trebleQMax : AE_LIMITS.qMax;
      return isFinite(opts.qHi) ? Math.min(opts.qHi, cap) : cap;
    }
    function capQLoAt(){
      return isFinite(opts.qLo) ? Math.max(opts.qLo, AE_LIMITS.qMin) : AE_LIMITS.qMin;
    }

    function clone(bs){
      if (Array.isArray(bs)){
        var _cn = bs.length, _out = new Array(_cn);
        for (var _ci = 0; _ci < _cn; _ci++){
          var _cb = bs[_ci];
          if (_cb === undefined && !(_ci in bs)) continue;
          _out[_ci] = { type:_cb.type, freq:_cb.freq, gain:_cb.gain, q:_cb.q };
        }
        return _out;
      }
      return bs.map(function(b){ return { type:b.type, freq:b.freq, gain:b.gain, q:b.q }; });
    }
    function quantizeBand(b){
      var fc = expQuantClamp(Math.round(b.freq / fcStep) * fcStep, fMin, fMax);
      var q = expQuantClamp(Math.round(b.q / qStep) * qStep, capQLoAt(), capQAt(fc));
      var g = expQuantClamp(Math.round(b.gain / gainStep) * gainStep, capGainLoAt(fc), capGainAt(fc));
      return { type: b.type, freq: fc, gain: g, q: q };
    }
    function errOfBands(bs){
      var tot = aeTotalCurve(clone(bs), freqs, fs);

      if (Array.isArray(errDb) && Array.isArray(freqs)){
        var _s = 0, _c = 0;
        for (var _ii = 0; _ii < errDb.length; _ii++){
          if (freqs[_ii] <= 10000){ var _e = errDb[_ii] - tot[_ii]; _s += _e * _e; _c++; }
        }
        return _c ? Math.sqrt(_s / _c) : 0;
      }
      return aeRms(errDb.map(function(e, ii){ return e - tot[ii]; }), freqs);
    }

    var _bn = bands.length, straight = new Array(_bn), _bi, _bb;
    for (_bi = 0; _bi < _bn; _bi++){
      _bb = bands[_bi];
      if (_bb === undefined && !(_bi in bands)) continue;
      straight[_bi] = quantizeBand(_bb);
    }
    var straightErr = errOfBands(straight);
    var qShapeBands = new Array(_bn);
    for (_bi = 0; _bi < _bn; _bi++){
      _bb = bands[_bi];
      if (_bb === undefined && !(_bi in bands)) continue;
      qShapeBands[_bi] = { type: _bb.type, freq: straight[_bi].freq, gain: _bb.gain, q: straight[_bi].q };
    }
    var lo = new Array(_bn), hi = new Array(_bn), qLo = new Array(_bn), qHi = new Array(_bn), _bs;
    for (_bi = 0; _bi < _bn; _bi++){
      _bs = qShapeBands[_bi];
      if (_bs === undefined && !(_bi in qShapeBands)) continue;
      lo[_bi] = capGainLoAt(_bs.freq);
    }
    for (_bi = 0; _bi < _bn; _bi++){
      _bs = qShapeBands[_bi];
      if (_bs === undefined && !(_bi in qShapeBands)) continue;
      hi[_bi] = capGainAt(_bs.freq);
    }
    for (_bi = 0; _bi < _bn; _bi++){
      _bs = qShapeBands[_bi];
      if (_bs === undefined && !(_bi in qShapeBands)) continue;
      qLo[_bi] = capQLoAt();
    }
    for (_bi = 0; _bi < _bn; _bi++){
      _bs = qShapeBands[_bi];
      if (_bs === undefined && !(_bi in qShapeBands)) continue;
      qHi[_bi] = capQAt(_bs.freq);
    }
    var contCands = expQuantGainRefit(freqs, errDb, W, clone(qShapeBands), fs, lo, hi, qLo, qHi);
    var contBands = null, contErr = Infinity;
    contCands.forEach(function(cb){
      var e = errOfBands(cb);
      if (e < contErr){ contErr = e; contBands = clone(cb); }
    });
    if (!contBands || !isFinite(contErr)) return null;
    var refit;
    if (Array.isArray(contBands)){
      var _rn = contBands.length;
      refit = new Array(_rn);
      for (var _ri = 0; _ri < _rn; _ri++){
        var _rb = contBands[_ri];
        if (_rb === undefined && !(_ri in contBands)) continue;
        refit[_ri] = quantizeBand(_rb);
      }
    } else refit = contBands.map(quantizeBand);
    var refitErr = errOfBands(refit);
    var flipStart = refitErr <= straightErr ? refit : straight;
    var flip = clone(flipStart), flipErr = Math.min(refitErr, straightErr);
    var flipMoves = 0, evals = 0;
    for (var round = 0; round < 4; round++){
      var improved = false;
      for (i = 0; i < flip.length; i++){

        var _flipB = flip[i], tries = new Array(_flipB.freq !== 31 ? 6 : 4), _tn = 0, _tb;
        _tb = { type:_flipB.type, freq:_flipB.freq, gain:_flipB.gain, q:_flipB.q };
        _tb.gain = expQuantClamp(Math.round((_tb.gain - gainStep) / gainStep) * gainStep, capGainLoAt(_tb.freq), capGainAt(_tb.freq));
        tries[_tn++] = _tb;
        _tb = { type:_flipB.type, freq:_flipB.freq, gain:_flipB.gain, q:_flipB.q };
        _tb.gain = expQuantClamp(Math.round((_tb.gain + gainStep) / gainStep) * gainStep, capGainLoAt(_tb.freq), capGainAt(_tb.freq));
        tries[_tn++] = _tb;
        if (_flipB.freq !== 31){
          _tb = { type:_flipB.type, freq:_flipB.freq, gain:_flipB.gain, q:_flipB.q };
          _tb.freq = expQuantClamp(_tb.freq - fcStep, fMin, fMax);
          _tb.q = expQuantClamp(_tb.q, capQLoAt(), capQAt(_tb.freq));
          _tb.gain = expQuantClamp(_tb.gain, capGainLoAt(_tb.freq), capGainAt(_tb.freq));
          tries[_tn++] = _tb;
          _tb = { type:_flipB.type, freq:_flipB.freq, gain:_flipB.gain, q:_flipB.q };
          _tb.freq = expQuantClamp(_tb.freq + fcStep, fMin, fMax);
          _tb.q = expQuantClamp(_tb.q, capQLoAt(), capQAt(_tb.freq));
          _tb.gain = expQuantClamp(_tb.gain, capGainLoAt(_tb.freq), capGainAt(_tb.freq));
          tries[_tn++] = _tb;
        }
        _tb = { type:_flipB.type, freq:_flipB.freq, gain:_flipB.gain, q:_flipB.q };
        _tb.q = expQuantClamp(Math.round((_tb.q - qStep) / qStep) * qStep, capQLoAt(), capQAt(_tb.freq));
        tries[_tn++] = _tb;
        _tb = { type:_flipB.type, freq:_flipB.freq, gain:_flipB.gain, q:_flipB.q };
        _tb.q = expQuantClamp(Math.round((_tb.q + qStep) / qStep) * qStep, capQLoAt(), capQAt(_tb.freq));
        tries[_tn++] = _tb;
        for (var t = 0; t < tries.length; t++){

          var _tb = tries[t], _fb = flip[i];
          if (_tb.type === _fb.type && _tb.freq === _fb.freq &&
              _tb.gain === _fb.gain && _tb.q === _fb.q) continue;
          var trial = clone(flip); trial[i] = tries[t];
          var e = errOfBands(trial); evals++;
          if (e < flipErr - 1e-12){ flip = trial; flipErr = e; flipMoves++; improved = true; }
        }
      }
      if (!improved) break;
    }
    if (!isFinite(flipErr) || flipErr > straightErr) return null;
    return { bands: flip, rms: flipErr, straightBands: straight,
             straightRms: straightErr, refitRms: refitErr,
             moves: flipMoves, evals: evals };
  } catch (err) {
    return null;
  }
}

function expQuantHwGuard(sol, ew, P){
  try {
    if (!sol || !P || !(P.gainStep > 0)) return sol;
    var tot0 = sol.total;

    var rms0;
    if (Array.isArray(ew.err) && Array.isArray(AE.freqs)){
      var _s0 = 0, _c0 = 0;
      for (var _ii0 = 0; _ii0 < ew.err.length; _ii0++){
        if (AE.freqs[_ii0] <= 10000){ var _e0 = ew.err[_ii0] - tot0[_ii0]; _s0 += _e0 * _e0; _c0++; }
      }
      rms0 = _c0 ? Math.sqrt(_s0 / _c0) : 0;
    } else rms0 = aeRms(ew.err.map(function(e, ii){ return e - tot0[ii]; }), AE.freqs);
    var out = expQuantRefit(sol.bands, ew.err, AE.freqs, ew.W, P.gainStep, {
      fcStep: P.fcStep > 0 ? P.fcStep : 1,
      qStep: P.qStep > 0 ? P.qStep : 0.01,
      fMin: Math.max(20, P.fcMin), fMax: Math.min(20000, P.fcMax),
      gainLo: P.gainMin, gainHi: P.gainMax, qLo: P.qMin, qHi: P.qMax
    });
    if (!out || !(out.rms < rms0 - 1e-12)) return sol;
    if (hwValidate(out.bands, P).length) return sol;
    return { bands: out.bands, total: aeTotalCurve(out.bands, AE.freqs), ms: sol.ms };
  } catch (err) {
    return sol;
  }
}

var EXP_QUIRKS = {
  ka15: { id: "ka15", name: "FiiO KA15", preampOffsetDb: 12, shelfMul: 1, autoDropDb: 0, autoDropBoostAboveDb: null },
  ember01: { id: "ember01", name: "AFUL EMBER-01", preampOffsetDb: 0, shelfMul: 0.5, autoDropDb: 5, autoDropBoostAboveDb: 1 }
};
function expQuirkAdjust(pid, bands, preamp){
  var Q = EXP_QUIRKS[pid];
  if (!Q) return { bands: bands.slice(), preamp: preamp, notes: ["Không có quirk gain cho thiết bị: " + pid] };
  var out = [], notes = [], i, b;
  for (i = 0; i < bands.length; i++){
    b = bands[i];
    var nb = { type: b.type, freq: b.freq, gain: b.gain, q: b.q, on: b.on };
    if ((b.type === "lowshelf" || b.type === "highshelf") && Q.shelfMul !== 1) nb.gain = b.gain * Q.shelfMul;
    out.push(nb);
  }
  var pre = preamp;
  if (Q.preampOffsetDb){ pre += Q.preampOffsetDb; notes.push("Bù " + (Q.preampOffsetDb > 0 ? "+" : "") + Q.preampOffsetDb + " dB preamp (preset USER phát thấp hơn EQ-off " + Q.preampOffsetDb + " dB)"); }
  if (Q.autoDropDb && Q.autoDropBoostAboveDb !== null && Q.autoDropBoostAboveDb !== undefined){
    var maxBoost = -Infinity;
    for (i = 0; i < out.length; i++) if (out[i].on !== false && isFinite(out[i].gain) && out[i].gain > maxBoost) maxBoost = out[i].gain;
    if (maxBoost > Q.autoDropBoostAboveDb){
      pre += Q.autoDropDb;
      notes.push("Bù +" + Q.autoDropDb + " dB preamp (DAC tự hạ " + Q.autoDropDb + " dB khi có band boost > " + Q.autoDropBoostAboveDb + " dB; max boost đã ghi " + maxBoost.toFixed(2) + " dB)");
    }
  }
  return { bands: out, preamp: pre, notes: notes };
}

var BOSE_CHIP_ANCHORS = [
  { type: "lowshelf", freq: 120, q: 0.7 },
  { type: "peaking", freq: 1600, q: 1 },
  { type: "highshelf", freq: 8000, q: 0.7 }
];
function expBoseTwoLayer(errDb, freqs, weights, fs){
  var n = freqs.length, i, j, g;
  var wSum = 0;
  for (i = 0; i < n; i++) wSum += (weights && weights[i] > 0) ? weights[i] : 0;
  if (!(wSum > 0)) wSum = n;

  var curves = [];
  for (var a = 0; a < 3; a++){
    curves.push([]);
    for (g = -10; g <= 10; g++){
      var cc = rbjCoeffs(BOSE_CHIP_ANCHORS[a].type, BOSE_CHIP_ANCHORS[a].freq, g, BOSE_CHIP_ANCHORS[a].q, fs);
      var row = new Array(n);
      for (i = 0; i < n; i++) row[i] = biquadMagDb(cc, freqs[i], fs);
      curves[a].push(row);
    }
  }

  var _bW = new Array(n);
  for (i = 0; i < n; i++) _bW[i] = (weights && weights[i] > 0) ? weights[i] : 1;
  function wrms(c0, c1, c2){
    var s = 0;
    var _r0 = n ? curves[0][c0 + 10] : null, _r1 = n ? curves[1][c1 + 10] : null, _r2 = n ? curves[2][c2 + 10] : null;
    for (i = 0; i < n; i++){
      var e = errDb[i] - (_r0[i] + _r1[i] + _r2[i]);
      s += _bW[i] * e * e;
    }
    return Math.sqrt(s / wSum);
  }
  var best = { g: [0, 0, 0], rms: Infinity };
  for (var g0 = -10; g0 <= 10; g0++)
    for (var g1 = -10; g1 <= 10; g1++)
      for (var g2 = -10; g2 <= 10; g2++){
        var r = wrms(g0, g1, g2);
        if (r < best.rms) best = { g: [g0, g1, g2], rms: r };
      }

  var cont = best.g.slice(), contRms = best.rms;
  function wrmsCont(gs){

    var s = 0;
    var _cc0 = rbjCoeffs(BOSE_CHIP_ANCHORS[0].type, BOSE_CHIP_ANCHORS[0].freq, gs[0], BOSE_CHIP_ANCHORS[0].q, fs);
    var _cc1 = rbjCoeffs(BOSE_CHIP_ANCHORS[1].type, BOSE_CHIP_ANCHORS[1].freq, gs[1], BOSE_CHIP_ANCHORS[1].q, fs);
    var _cc2 = rbjCoeffs(BOSE_CHIP_ANCHORS[2].type, BOSE_CHIP_ANCHORS[2].freq, gs[2], BOSE_CHIP_ANCHORS[2].q, fs);
    for (i = 0; i < n; i++){
      var w = (weights && weights[i] > 0) ? weights[i] : 1;
      var tot = 0;
      tot += biquadMagDb(_cc0, freqs[i], fs);
      tot += biquadMagDb(_cc1, freqs[i], fs);
      tot += biquadMagDb(_cc2, freqs[i], fs);
      var e = errDb[i] - tot;
      s += w * e * e;
    }
    return Math.sqrt(s / wSum);
  }
  for (var sweep = 0; sweep < 3; sweep++){
    for (j = 0; j < 3; j++){
      var bg = cont[j], br = contRms;
      for (var dg = -1; dg <= 1.0001; dg += 0.1){
        var trial = cont.slice();
        trial[j] = Math.max(-10, Math.min(10, bg + dg));
        var tr = wrmsCont(trial);
        if (tr < br){ br = tr; cont[j] = trial[j]; }
      }
      contRms = br;
    }
  }

  var chipTotal = new Array(n);
  for (i = 0; i < n; i++) chipTotal[i] = curves[0][best.g[0] + 10][i] + curves[1][best.g[1] + 10][i] + curves[2][best.g[2] + 10][i];
  var resid = new Array(n);
  for (i = 0; i < n; i++) resid[i] = errDb[i] - chipTotal[i];
  var solved = aeSolve(freqs, resid, weights, 10, false, fs);
  var host = solved.bands.map(function(b){ return { type: b.type, freq: b.freq, gain: b.gain, q: b.q, on: true }; });
  var notes = [];
  var clamps = 0;
  for (i = 0; i < host.length; i++){
    var hb = host[i];
    if (hb.gain > 6){ hb.gain = 6; clamps++; }
    if (hb.gain < -6){ hb.gain = -6; clamps++; }
    if (hb.q > 4){ hb.q = 4; clamps++; }
    if (hb.q < 0.5){ hb.q = 0.5; clamps++; }
    if (hb.freq > 15000){ hb.freq = 15000; clamps++; }
    if (hb.freq < 20){ hb.freq = 20; clamps++; }
  }
  if (clamps) notes.push("Kẹp " + clamps + " giá trị host về bounds Bose (±6 dB / Q 0,5–4 / 20–15000 Hz); RMS cuối đo lại sau kẹp");

  var _hW = new Array(n), _hSw = 0;
  for (var _hk = 0; _hk < n; _hk++){ _hW[_hk] = (weights && weights[_hk] > 0) ? weights[_hk] : 1; _hSw += _hW[_hk]; }
  var _hCache = [];
  function hostRms(hb){
    var rows = new Array(hb.length);
    for (var bi = 0; bi < hb.length; bi++){
      var b = hb[bi], ent = _hCache[bi];
      if (!ent || ent.type !== b.type || ent.freq !== b.freq || ent.gain !== b.gain || ent.q !== b.q){
        ent = { type: b.type, freq: b.freq, gain: b.gain, q: b.q, row: aeTotalCurve([b], freqs, fs) };
        _hCache[bi] = ent;
      }
      rows[bi] = ent.row;
    }
    var s = 0;
    for (var k = 0; k < n; k++){
      var tot = 0;
      for (var bj = 0; bj < rows.length; bj++) tot += rows[bj][k];
      var e = resid[k] - tot;
      s += _hW[k] * e * e;
    }
    return Math.sqrt(s / _hSw);
  }
  var bestHostRms = hostRms(host);
  for (var sw2 = 0; sw2 < 3; sw2++){
    for (var hi = 0; hi < host.length; hi++){
      var steps = [[0.5, 0.2], [0.25, 0.1], [0.1, 0.05]][sw2];
      var b0 = host[hi];

      var bg = b0.gain, br = bestHostRms;
      for (var dg = -1; dg <= 1.0001; dg += steps[0]){

        var trial;
        if (Array.isArray(host)){ trial = new Array(host.length); for (var _btI = 0, _btN = host.length; _btI < _btN; _btI++){ var _btX = host[_btI]; if (_btX === undefined && !(_btI in host)) continue; trial[_btI] = { type: _btX.type, freq: _btX.freq, gain: _btX.gain, q: _btX.q, on: true }; } }
        else trial = host.map(function(x){ return { type: x.type, freq: x.freq, gain: x.gain, q: x.q, on: true }; });
        trial[hi].gain = Math.max(-6, Math.min(6, bg + dg));
        var tr = hostRms(trial);
        if (tr < br){ br = tr; b0.gain = trial[hi].gain; }
      }
      bestHostRms = br;

      var bq = b0.q; br = bestHostRms;
      for (var dq = -0.5; dq <= 0.5001; dq += steps[1]){
        var trial2;
        if (Array.isArray(host)){ trial2 = new Array(host.length); for (var _bt2I = 0, _bt2N = host.length; _bt2I < _bt2N; _bt2I++){ var _bt2X = host[_bt2I]; if (_bt2X === undefined && !(_bt2I in host)) continue; trial2[_bt2I] = { type: _bt2X.type, freq: _bt2X.freq, gain: _bt2X.gain, q: _bt2X.q, on: true }; } }
        else trial2 = host.map(function(x){ return { type: x.type, freq: x.freq, gain: x.gain, q: x.q, on: true }; });
        trial2[hi].q = Math.max(0.5, Math.min(4, bq + dq));
        var tr2 = hostRms(trial2);
        if (tr2 < br){ br = tr2; b0.q = trial2[hi].q; }
      }
      bestHostRms = br;
    }
  }
  notes.push("Tinh chỉnh host có bounds (coordinate descent gain/Q, 3 sweep) — RMS host trên residual " + bestHostRms.toFixed(4) + " dB");
  var hostTotal = aeTotalCurve(host, freqs, fs);
  var se = 0, mx = 0, cnt = 0;
  for (i = 0; i < n; i++){
    if (freqs[i] < 20 || freqs[i] > 15000) continue;
    var e = errDb[i] - (chipTotal[i] + hostTotal[i]);
    se += e * e; cnt++;
    if (Math.abs(e) > mx) mx = Math.abs(e);
  }
  var rms = Math.sqrt(se / cnt);
  var peak = -Infinity;
  for (i = 0; i < n; i++){
    var tot = chipTotal[i] + hostTotal[i];
    if (tot > peak) peak = tot;
  }
  var preamp = -(peak + 0.5);
  if (preamp > 0) preamp = 0;
  return { chip: best.g.slice(), host: host, preamp: preamp, rms: rms, max: mx, rmsChipInt: best.rms, rmsChipCont: contRms, notes: notes };
}
function expBoseApoText(layer){
  var v = expProfileValidate("boseQcUltra", layer.host, layer.preamp);
  if (!v.ok) return { ok: false, errs: v.errs, text: "" };
  var T = { peaking: "PK", lowshelf: "LSC", highshelf: "HSC" };

  var text = "# Web AutoEQ — Bose QC Ultra (QCC5181) two-layer export\n# Chip QCC5181 [1.7]: bass " + layer.chip[0] + " dB / mid " + layer.chip[1] + " dB / treble " + layer.chip[2] + " dB (nguyen dB, -10..+10)\nPreamp: " + layer.preamp.toFixed(2) + " dB";
  var _bh = layer.host;
  for (var _bi = 0, _bn = _bh.length; _bi < _bn; _bi++){
    var b = _bh[_bi];
    if (b === undefined && !(_bi in _bh)) continue;
    text += "\nFilter " + (_bi + 1) + ": ON " + (T[b.type] || "PK") + " Fc " + Math.round(b.freq) + " Hz Gain " + b.gain.toFixed(2) + " dB Q " + b.q.toFixed(2);
  }
  return { ok: true, errs: [], text: text + "\n" };
}

var STREAMMAGIC_ANCHORS = [
  { type: "lowshelf", freq: 80, q: 0.8 },
  { type: "peaking", freq: 120, q: 1.24 },
  { type: "peaking", freq: 315, q: 1.24 },
  { type: "peaking", freq: 800, q: 1.24 },
  { type: "peaking", freq: 2000, q: 1.24 },
  { type: "peaking", freq: 5000, q: 1.24 },
  { type: "highshelf", freq: 8000, q: 0.8 }
];
function expStreamMagicFit(errDb, freqs, weights, fs){
  var n = freqs.length, m = 7, i, j, k;

  var shape = [];
  for (k = 0; k < m; k++){
    var cc = rbjCoeffs(STREAMMAGIC_ANCHORS[k].type, STREAMMAGIC_ANCHORS[k].freq, 1, STREAMMAGIC_ANCHORS[k].q, fs);
    var row = new Array(n);
    for (i = 0; i < n; i++) row[i] = biquadMagDb(cc, freqs[i], fs);
    shape.push(row);
  }
  var AtA = [], AtY = [];
  for (j = 0; j < m; j++){ AtA.push(new Array(m).fill(0)); AtY.push(0); }
  for (i = 0; i < n; i++){
    var w = (weights && weights[i] > 0) ? weights[i] : 1;
    for (j = 0; j < m; j++){
      AtY[j] += w * shape[j][i] * errDb[i];
      for (k = 0; k < m; k++) AtA[j][k] += w * shape[j][i] * shape[k][i];
    }
  }
  var gains = geqSolveGauss(AtA, AtY) || [0, 0, 0, 0, 0, 0, 0];
  for (j = 0; j < m; j++) gains[j] = Math.max(-6, Math.min(3, gains[j]));
  var bands = STREAMMAGIC_ANCHORS.map(function(a, idx){ return { type: a.type, freq: a.freq, gain: gains[idx], q: a.q, on: true }; });

  var _wgt = new Array(n), _swTot = 0;
  for (i = 0; i < n; i++){ _wgt[i] = (weights && weights[i] > 0) ? weights[i] : 1; _swTot += _wgt[i]; }
  var _rowCache = [];
  function wrms(bd){
    var rows = new Array(bd.length);
    for (var bi = 0; bi < bd.length; bi++){
      var b = bd[bi], c = _rowCache[bi];
      if (!c || c.type !== b.type || c.freq !== b.freq || c.gain !== b.gain || c.q !== b.q){
        c = { type: b.type, freq: b.freq, gain: b.gain, q: b.q, row: aeTotalCurve([b], freqs, fs) };
        _rowCache[bi] = c;
      }
      rows[bi] = c.row;
    }
    var s = 0;
    for (i = 0; i < n; i++){
      var tot = 0;
      for (var bj = 0; bj < rows.length; bj++) tot += rows[bj][i];
      var e = errDb[i] - tot;
      s += _wgt[i] * e * e;
    }
    return Math.sqrt(s / _swTot);
  }

  var best = wrms(bands);
  var steps = [0.5, 0.25, 0.1];
  for (var sw2 = 0; sw2 < 3; sw2++){
    for (j = 0; j < m; j++){
      var bg = bands[j].gain, br = best;
      for (var dg = -1.5; dg <= 1.5001; dg += steps[sw2]){

        var trial;
        if (Array.isArray(bands)){ trial = new Array(bands.length); for (var _smI = 0, _smN = bands.length; _smI < _smN; _smI++){ var _smX = bands[_smI]; if (_smX === undefined && !(_smI in bands)) continue; trial[_smI] = { type: _smX.type, freq: _smX.freq, gain: _smX.gain, q: _smX.q, on: true }; } }
        else trial = bands.map(function(x){ return { type: x.type, freq: x.freq, gain: x.gain, q: x.q, on: true }; });
        trial[j].gain = Math.max(-6, Math.min(3, bg + dg));
        var tr = wrms(trial);
        if (tr < br){ br = tr; bands[j].gain = trial[j].gain; }
      }
      best = br;
    }
  }
  var notes = [];

  var atBound;
  if (Array.isArray(bands)){
    atBound = 0;
    for (var _abI = 0, _abN = bands.length; _abI < _abN; _abI++){
      var _abB = bands[_abI];
      if (_abB === undefined && !(_abI in bands)) continue;
      if (_abB.gain <= -6 + 1e-9 || _abB.gain >= 3 - 1e-9) atBound++;
    }
  } else atBound = bands.filter(function(b){ return b.gain <= -6 + 1e-9 || b.gain >= 3 - 1e-9; }).length;
  if (atBound) notes.push(atBound + " gain chạm bound (-6/+3 dB); boost tối đa +3 dB có thể không đủ cho correction sâu");
  var total = aeTotalCurve(bands, freqs, fs);
  var se = 0, mx = 0, cnt = 0;
  for (i = 0; i < n; i++){
    if (freqs[i] < 20 || freqs[i] > 15000) continue;
    var e = errDb[i] - total[i];
    se += e * e; cnt++;
    if (Math.abs(e) > mx) mx = Math.abs(e);
  }
  var rms = Math.sqrt(se / cnt);
  var peak = -Infinity;
  for (i = 0; i < n; i++) if (total[i] > peak) peak = total[i];
  var preamp = -(peak + 0.5);
  if (preamp > 0) preamp = 0;
  return { bands: bands, preamp: preamp, rms: rms, max: mx, notes: notes };
}
function expStreamMagicApoText(fit){
  var v = expProfileValidate("streamMagic", fit.bands, fit.preamp);
  if (!v.ok) return { ok: false, errs: v.errs, text: "" };

  var T = { peaking: "PK", lowshelf: "LS", highshelf: "HS", lowpass: "LP", highpass: "HP" };

  var text = "# Web AutoEQ — Cambridge Audio StreamMagic (CXN 100) export\n# 7 neo co dinh: LS 80 Hz / PK 120/315/800/2000/5000 Hz / HS 8000 Hz; gain -6..+3 dB\nPreamp: " + fit.preamp.toFixed(2) + " dB";
  var _fb = fit.bands;
  for (var _fi = 0, _fn = _fb.length; _fi < _fn; _fi++){
    var b = _fb[_fi];
    if (b === undefined && !(_fi in _fb)) continue;
    text += "\nFilter " + (_fi + 1) + ": ON " + (T[b.type] || "PK") + " Fc " + Math.round(b.freq) + " Hz Gain " + b.gain.toFixed(2) + " dB Q " + b.q.toFixed(2);
  }
  return { ok: true, errs: [], text: text + "\n" };
}

var MELODY_SQRT2 = 1.4142135623730951;
function expMelodyApoText(bands, preamp){
  var v = expProfileValidate("melody", bands, preamp);
  if (!v.ok) return { ok: false, errs: v.errs, text: "" };
  var padded = expProfilePad("melody", bands);

  var written;
  if (Array.isArray(padded)){
    written = new Array(padded.length);
    for (var _pmI = 0, _pmN = padded.length; _pmI < _pmN; _pmI++){
      var b = padded[_pmI];
      if (b === undefined && !(_pmI in padded)) continue;
      var w = { type: b.type, freq: b.freq, gain: b.gain, q: b.q, on: b.on };
      if ((b.type === "lowshelf" || b.type === "highshelf") && EXP_PROFILES.melody.qComp && EXP_PROFILES.melody.qComp.shelf) w.q = b.q * EXP_PROFILES.melody.qComp.shelf;
      written[_pmI] = w;
    }
  } else written = padded.map(function(b){
    var w = { type: b.type, freq: b.freq, gain: b.gain, q: b.q, on: b.on };
    if ((b.type === "lowshelf" || b.type === "highshelf") && EXP_PROFILES.melody.qComp && EXP_PROFILES.melody.qComp.shelf) w.q = b.q * EXP_PROFILES.melody.qComp.shelf;
    return w;
  });
  for (var i = 0; i < written.length; i++){
    var b = written[i];
    if ((b.type === "lowshelf" || b.type === "highshelf") && b.q > 10 + 1e-9){
      return { ok: false, errs: ["Band " + (i + 1) + ": Q shelf ghi " + b.q.toFixed(2) + " vượt giới hạn register 10 (Q dự định tối đa " + (10 / MELODY_SQRT2).toFixed(2) + " sau bù x√2)"], text: "" };
    }
  }
  var T = { peaking: "PK", lowshelf: "LSC", highshelf: "HSC", lowpass: "LPF", highpass: "HPF", bandpass: "BPF", allpass: "APF" };
  if (Array.isArray(written)){
    var text = "# Web AutoEQ — FiiO Snowsky Melody export (USB 2972:0126, slot USER1-3)\n# Shelf Q ghi x sqrt(2) (Contour 1.9.5 do rig 12/12 case, ASR converter); Melody an toan HS\nPreamp: " + preamp.toFixed(2) + " dB";
    for (var _wi = 0, _wn = written.length; _wi < _wn; _wi++){
      var b = written[_wi];
      if (b === undefined && !(_wi in written)) continue;
      text += "\nFilter " + (_wi + 1) + ": ON " + (T[b.type] || "PK") + " Fc " + Math.round(b.freq) + " Hz Gain " + b.gain.toFixed(2) + " dB Q " + b.q.toFixed(2);
    }
    return { ok: true, errs: [], text: text + "\n", written: written };
  }
  var lines = ["# Web AutoEQ — FiiO Snowsky Melody export (USB 2972:0126, slot USER1-3)",
    "# Shelf Q ghi x sqrt(2) (Contour 1.9.5 do rig 12/12 case, ASR converter); Melody an toan HS",
    "Preamp: " + preamp.toFixed(2) + " dB"];
  written.forEach(function(b, i){
    lines.push("Filter " + (i + 1) + ": ON " + (T[b.type] || "PK") + " Fc " + Math.round(b.freq) + " Hz Gain " + b.gain.toFixed(2) + " dB Q " + b.q.toFixed(2));
  });
  return { ok: true, errs: [], text: lines.join("\n") + "\n", written: written };
}

var K13_SQRT2 = 1.4142135623730951;
function expK13ApoText(bands, preamp){
  var v = expProfileValidate("k13r2r", bands, preamp);
  if (!v.ok) return { ok: false, errs: v.errs, text: "" };
  var padded = expProfilePad("k13r2r", bands);
  var written;
  if (Array.isArray(padded)){
    written = new Array(padded.length);
    for (var _pkI = 0, _pkN = padded.length; _pkI < _pkN; _pkI++){
      var b = padded[_pkI];
      if (b === undefined && !(_pkI in padded)) continue;
      var w = { type: b.type, freq: b.freq, gain: b.gain, q: b.q, on: b.on };
      if (b.type === "peaking" && EXP_PROFILES.k13r2r.qComp && EXP_PROFILES.k13r2r.qComp.peak) w.q = b.q * EXP_PROFILES.k13r2r.qComp.peak;
      written[_pkI] = w;
    }
  } else written = padded.map(function(b){
    var w = { type: b.type, freq: b.freq, gain: b.gain, q: b.q, on: b.on };
    if (b.type === "peaking" && EXP_PROFILES.k13r2r.qComp && EXP_PROFILES.k13r2r.qComp.peak) w.q = b.q * EXP_PROFILES.k13r2r.qComp.peak;
    return w;
  });
  for (var i = 0; i < written.length; i++){
    var b = written[i];
    if (b.type === "peaking" && b.q > 10 + 1e-9){
      return { ok: false, errs: ["Band " + (i + 1) + ": Q PEAK ghi " + b.q.toFixed(2) + " vượt giới hạn register 10 (Q dự định tối đa " + (10 / K13_SQRT2).toFixed(2) + " sau bù x√2)"], text: "" };
    }
  }
  var T = { peaking: "PK", lowshelf: "LSC", highshelf: "HSC", lowpass: "LPF", highpass: "HPF", bandpass: "BPF", allpass: "APF" };
  if (Array.isArray(written)){
    var text = "# Web AutoEQ — FiiO K13 R2R export (slot USER1-10)\n# PEAK Q ghi x sqrt(2) (Contour 1.9.5 do rig 6/6 case); shelf Q giu nguyen\n# Ghi paced 300 ms/band; kiem chung: ghi -> rut nguon -> cam lai -> doc lai, khop 100%\nPreamp: " + preamp.toFixed(2) + " dB\n";
    for (var _k13I = 0, _k13N = written.length; _k13I < _k13N; _k13I++){
      var b = written[_k13I];
      if (b === undefined && !(_k13I in written)) continue;
      text += "Filter " + (_k13I + 1) + ": ON " + (T[b.type] || "PK") + " Fc " + Math.round(b.freq) + " Hz Gain " + b.gain.toFixed(2) + " dB Q " + b.q.toFixed(2) + "\n";
    }
    return { ok: true, errs: [], text: text, written: written };
  }
  var lines = ["# Web AutoEQ — FiiO K13 R2R export (slot USER1-10)",
    "# PEAK Q ghi x sqrt(2) (Contour 1.9.5 do rig 6/6 case); shelf Q giu nguyen",
    "# Ghi paced 300 ms/band; kiem chung: ghi -> rut nguon -> cam lai -> doc lai, khop 100%",
    "Preamp: " + preamp.toFixed(2) + " dB"];
  written.forEach(function(b, i){
    lines.push("Filter " + (i + 1) + ": ON " + (T[b.type] || "PK") + " Fc " + Math.round(b.freq) + " Hz Gain " + b.gain.toFixed(2) + " dB Q " + b.q.toFixed(2));
  });
  return { ok: true, errs: [], text: lines.join("\n") + "\n", written: written };
}

function expTp65CascadePeak(bands, fs){
  var peak = -Infinity;
  var _tpCc = dbBandCoeffs(bands, fs);
  for (var i = 0; i < 2000; i++){

    var f = 20 * Math.exp(i * 0.0034556054422121745);
    var v = dbBandDbC(_tpCc, f, fs);
    if (v > peak) peak = v;
  }
  return peak;
}
function expTp65Fit(errDb, freqs, weights, fs){
  var mx = -Infinity;
  for (var i = 0; i < errDb.length; i++) if (errDb[i] > mx) mx = errDb[i];
  var err2 = new Array(errDb.length);
  for (var j = 0; j < errDb.length; j++) err2[j] = errDb[j] - mx;
  var r = aeSolve(freqs, err2, weights, 10, false, fs);
  var bands = r.bands.map(function(b){ return { type: b.type, freq: b.freq, gain: b.gain, q: b.q, on: b.on !== false }; });

  function clamp10(bs){
    if (Array.isArray(bs)){ var _c10o = new Array(bs.length); for (var _c10i = 0, _c10n = bs.length; _c10i < _c10n; _c10i++){ var _c10x = bs[_c10i]; if (_c10x === undefined && !(_c10i in bs)) continue; _c10o[_c10i] = { type: _c10x.type, freq: _c10x.freq, gain: Math.max(-10, Math.min(10, _c10x.gain)), q: _c10x.q, on: true }; } return _c10o; }
    return bs.map(function(b){ return { type: b.type, freq: b.freq, gain: Math.max(-10, Math.min(10, b.gain)), q: b.q, on: true }; });
  }

  function refine(bs){
    function wrms(bd){
      var tot = aeTotalCurve(bd, freqs, fs), s2 = 0, sw = 0;
      for (var i = 0; i < freqs.length; i++){
        var w = (weights && weights[i] > 0) ? weights[i] : 1;
        var e = err2[i] - tot[i];
        s2 += w * e * e; sw += w;
      }
      return Math.sqrt(s2 / sw);
    }
    var best = wrms(bs), steps = [0.5, 0.25, 0.1];
    for (var sw2 = 0; sw2 < 3; sw2++){
      for (var j = 0; j < bs.length; j++){
        var bg = bs[j].gain, br = best;
        for (var dg = -1.5; dg <= 1.5001; dg += steps[sw2]){

          var trial;
          if (Array.isArray(bs)){ trial = new Array(bs.length); for (var _tpI = 0, _tpN = bs.length; _tpI < _tpN; _tpI++){ var _tpX = bs[_tpI]; if (_tpX === undefined && !(_tpI in bs)) continue; trial[_tpI] = { type: _tpX.type, freq: _tpX.freq, gain: _tpX.gain, q: _tpX.q, on: true }; } }
          else trial = bs.map(function(x){ return { type: x.type, freq: x.freq, gain: x.gain, q: x.q, on: true }; });
          trial[j].gain = Math.max(-10, Math.min(10, bg + dg));
          var tr = wrms(trial);
          if (tr < br){ br = tr; bs[j].gain = trial[j].gain; }
        }
        best = br;
      }
    }
    return bs;
  }

  bands = refine(clamp10(bands));
  var peak = -Infinity, iters = 0, ok = true;
  while (iters < 3){
    bands = clamp10(bands);
    peak = expTp65CascadePeak(bands, fs);
    if (peak <= 0) break;
    var shift = peak + 0.05;
    bands = bands.map(function(b){ return { type: b.type, freq: b.freq, gain: b.gain - shift, q: b.q, on: true }; });
    iters++;
  }
  bands = clamp10(bands);
  peak = expTp65CascadePeak(bands, fs);
  if (peak > 0) ok = false;
  var notes = [];
  if (!ok) notes.push("Không kẹp được đỉnh cascade <= 0 dB trong giới hạn gain ±10 dB sau 3 vòng (đỉnh " + peak.toFixed(2) + " dB) — export sẽ bị từ chối");
  notes.push("Level rớt ~" + mx.toFixed(1) + " dB so với bản preamp tự do — bù bằng volume (bản chất preamp-locked)");
  return { bands: bands, preamp: 0, peak: peak, shift: mx, iters: iters, ok: ok, notes: notes };
}
function expTp65ApoText(bands, preamp){
  var v = expProfileValidate("epzTp65", bands, preamp);
  if (!v.ok) return { ok: false, errs: v.errs, text: "" };
  var padded = expProfilePad("epzTp65", bands);
  var T = { peaking: "PK", lowshelf: "LSC", highshelf: "HSC", lowpass: "LPF", highpass: "HPF" };
  var text = "# Web AutoEQ — EPZ TP65 export (preamp-locked, firmware 0.4 owner-tested)\n# Preamp 0 dB co dinh — boost khong co headroom, co the clip; dung cut thay boost\nPreamp: 0.00 dB";
  for (var _ti = 0, _tn = padded.length; _ti < _tn; _ti++){
    var b = padded[_ti];
    if (b === undefined && !(_ti in padded)) continue;
    text += "\nFilter " + (_ti + 1) + ": ON " + (T[b.type] || "PK") + " Fc " + Math.round(b.freq) + " Hz Gain " + b.gain.toFixed(2) + " dB Q " + b.q.toFixed(2);
  }
  return { ok: true, errs: [], text: text + "\n" };
}

function geqText(fit, meta, preamp){

  function geqClampGain(g){ if (typeof g !== "number" || !isFinite(g)) return 0; if (Math.abs(g) < 1e-30) return 0; g = +g; return g < -30 ? -30 : (g > 30 ? 30 : g); }
  var geqPre = isFinite(preamp) ? preamp : 0;
  if (Math.abs(geqPre) < 1e-30) geqPre = 0;
  var geqMeta = { headphone: meta.headphone, rig: meta.rig, targetName: meta.targetName, profile: meta.profile, dateISO: meta.dateISO, app: meta.app, preamp: geqPre };
  var geqRms = isFinite(fit.rms) ? fit.rms : 0;
  var geqMax = isFinite(fit.max) ? fit.max : 0;
  var geqMaxFreq = isFinite(fit.maxFreq) ? Math.round(fit.maxFreq) : 0;

  var _ggSrc = fit.gains, geqGains;
  if (Array.isArray(_ggSrc)){
    var _ggN = _ggSrc.length; geqGains = new Array(_ggN);
    for (var _ggI = 0; _ggI < _ggN; _ggI++){ var _ggV = _ggSrc[_ggI]; if (_ggV === undefined && !(_ggI in _ggSrc)) continue; geqGains[_ggI] = geqClampGain(_ggV); }
  } else geqGains = _ggSrc.map(geqClampGain);
  var lines = [expHead(geqMeta, "#"),
    "# Graphic EQ — tan so co dinh, khop binh phuong toi thieu tu dap tuyen parametric nguon.",
    "# Mo hinh khop: noi suy log-tuyen tinh giua cac diem co dinh, tren luoi solver 1/24 octave.",
    "# Sai so khop: RMS " + geqRms.toFixed(3) + " dB · lech lon nhat " + geqMax.toFixed(3) + " dB tai " + geqMaxFreq + " Hz.",
    "Preamp: " + geqPre.toFixed(2) + " dB"];
  var _gfSrc = fit.freqs, _geqFreqStr;
  if (Array.isArray(_gfSrc)){
    _geqFreqStr = ""; var _gfN = _gfSrc.length;
    for (var _gfK = 0; _gfK < _gfN; _gfK++){ if (_gfK) _geqFreqStr += "; "; var _gfF = _gfSrc[_gfK]; if (_gfF === undefined && !(_gfK in _gfSrc)) continue; _geqFreqStr += (isFinite(_gfF) ? _gfF : 0) + " " + geqGains[_gfK].toFixed(2); }
  } else _geqFreqStr = _gfSrc.map(function(f, k){ return (isFinite(f) ? f : 0) + " " + geqGains[k].toFixed(2); }).join("; ");
  lines.push("GraphicEQ: " + _geqFreqStr);
  return lines.join("\n") + "\n";
}
var GEQ_LAST = null;
function geqBuild(){
  expMetaLine();
  var src = expSource();
  if (!src){
    GEQ_LAST = null;
    _geqInfoEl.textContent = "Chưa có nguồn band để xuất — hãy chạy Hardware Solver trước, hoặc đổi nguồn về “EQ hiện tại của engine”.";
    _geqTextEl.value = "";
    return;
  }
  var key = _geqSelEl.value;
  try { localStorage.setItem("webAutoEq.geqset.v1", key); } catch (e) {}
  var fs = (typeof displayFs !== "undefined" && displayFs) ? displayFs : 48000;
  var fit = geqFit(src.bands, GEQ_SETS[key], fs);
  if (!fit){
    GEQ_LAST = null;
    _geqInfoEl.textContent = "Không giải được hệ khớp Graphic EQ — thử đổi bộ band.";
    _geqTextEl.value = "";
    return;
  }
  var meta = expMetaFor(src);
  GEQ_LAST = { fit: fit, meta: meta, preamp: src.preamp, key: key };
  _geqTextEl.value = geqText(fit, meta, src.preamp);
  _geqInfoEl.textContent = "Đã khớp " + fit.freqs.length + " band cố định từ " + src.bands.length + " band parametric · RMS " + fit.rms.toFixed(3) + " dB · lệch lớn nhất " + fit.max.toFixed(3) + " dB tại " + Math.round(fit.maxFreq) + " Hz · lưới solver 1/24 octave (" + fit.points + " điểm, 20 Hz–20 kHz).";
}
function geqDownload(){
  geqBuild();
  if (!GEQ_LAST) return;
  dlText(expSlug(GEQ_LAST.meta.headphone) + "_graphiceq-" + GEQ_LAST.key + ".txt", _geqTextEl.value);
  _geqInfoEl.textContent += " Đã tải file.";
}

function expHead(meta, prefix){

  return prefix + " Web AutoEQ — Universal Export\n" +
    prefix + " Headphone: " + meta.headphone + "\n" +
    prefix + " Rig: " + (AE_RIGLBL[meta.rig] || meta.rig) + "\n" +
    prefix + " Target: " + meta.targetName + "\n" +
    prefix + " Profile: " + meta.profile + "\n" +
    prefix + " Date: " + meta.dateISO + "\n" +
    prefix + " App: " + meta.app + "\n" +
    prefix + " Preamp: " + meta.preamp.toFixed(2) + " dB";
}
function expRender(kind, src, meta){
  var B = src.bands, pre = src.preamp, i;
  function r2(v){ return Math.round(v * 100) / 100; }
  if (kind === "apo"){

    function apoClamp(v, lo, hi){ if (typeof v !== "number" || !isFinite(v)) return null; if (Math.abs(v) < 1e-30) v = 0; return Math.max(lo, Math.min(hi, v)); }
    var APO_T = { peaking: "PK", lowshelf: "LSC", highshelf: "HSC" };
    var apoPre = isFinite(pre) ? pre : 0;

    var apoMeta = { headphone: meta.headphone, rig: meta.rig, targetName: meta.targetName, profile: meta.profile, dateISO: meta.dateISO, app: meta.app, preamp: apoPre };
    if (Array.isArray(B)){
      var _apoText = expHead(apoMeta, "#") + "\nPreamp: " + apoPre.toFixed(2) + " dB";
      var apoInvalid = 0, apoN = 0, _apoBn = B.length;
      for (var _apoBi = 0; _apoBi < _apoBn; _apoBi++){
        var b = B[_apoBi];
        if (b === undefined && !(_apoBi in B)) continue;
        var f = apoClamp(b.freq, 10, 22000), g = apoClamp(b.gain, -30, 30), q = apoClamp(b.q, 0.1, 30);
        if (f === null || g === null || q === null){ apoInvalid++; continue; }
        apoN++;
        _apoText += "\nFilter " + apoN + ": " + (b.on === false ? "OFF" : "ON") + " " + (APO_T[b.type] || "PK") + " Fc " + Math.round(f) + " Hz Gain " + g.toFixed(2) + " dB Q " + q.toFixed(2);
      }
      if (apoInvalid) _apoText += "\n# Da bo " + apoInvalid + " band khong hop le.";
      return _apoText + "\n";
    }
    var lines = [expHead(apoMeta, "#"), "Preamp: " + apoPre.toFixed(2) + " dB"];
    var apoInvalid = 0, apoN = 0;
    B.forEach(function(b){
      var f = apoClamp(b.freq, 10, 22000), g = apoClamp(b.gain, -30, 30), q = apoClamp(b.q, 0.1, 30);
      if (f === null || g === null || q === null){ apoInvalid++; return; }
      apoN++;
      lines.push("Filter " + apoN + ": " + (b.on === false ? "OFF" : "ON") + " " + (APO_T[b.type] || "PK") + " Fc " + Math.round(f) + " Hz Gain " + g.toFixed(2) + " dB Q " + q.toFixed(2));
    });
    if (apoInvalid) lines.push("# Da bo " + apoInvalid + " band khong hop le.");
    return lines.join("\n") + "\n";
  }
  if (kind === "soundsource"){

    function ssClamp(v, lo, hi){ if (typeof v !== "number" || !isFinite(v)) return null; if (Math.abs(v) < 1e-30) v = 0; return Math.max(lo, Math.min(hi, v)); }

    var ssInvalid = 0;
    var ssFilters;
    if (Array.isArray(B)){
      ssFilters = new Array(B.length);
      var _ssN = 0;
      for (var _ssBi = 0, _ssBn = B.length; _ssBi < _ssBn; _ssBi++){
        var b = B[_ssBi];
        if (b === undefined && !(_ssBi in B)) continue;
        var f = ssClamp(b.freq, 10, 22000), g = ssClamp(b.gain, -30, 30), q = ssClamp(b.q, 0.1, 30);
        if (f === null || g === null || q === null){ ssInvalid++; continue; }
        ssFilters[_ssN++] = { type: b.type, frequency: Math.round(f * 10) / 10, gainDb: r2(g), q: r2(q), enabled: b.on !== false };
      }
      ssFilters.length = _ssN;
    } else {
      ssFilters = [];
      B.forEach(function(b){
        var f = ssClamp(b.freq, 10, 22000), g = ssClamp(b.gain, -30, 30), q = ssClamp(b.q, 0.1, 30);
        if (f === null || g === null || q === null){ ssInvalid++; return; }
        ssFilters.push({ type: b.type, frequency: Math.round(f * 10) / 10, gainDb: r2(g), q: r2(q), enabled: b.on !== false });
      });
    }
    var ssMeta = { headphone: meta.headphone, rig: meta.rig, rigLabel: AE_RIGLBL[meta.rig] || meta.rig, target: meta.targetName, profile: meta.profile, date: meta.dateISO, app: meta.app };
    if (ssInvalid > 0) ssMeta.skippedInvalidBands = ssInvalid;
    return JSON.stringify({
      format: "SoundSource EQ Preset (JSON)", name: meta.headphone + " — " + meta.targetName, preampDb: isFinite(pre) ? r2(pre) : 0,
      filters: ssFilters,
      metadata: ssMeta
    }, null, 2) + "\n";
  }
  if (kind === "wavelet"){

    var WAV_T = { peaking: "PEAKING", lowshelf: "LOW_SHELF", highshelf: "HIGH_SHELF" };

    function wvClamp(v, lo, hi){ if (typeof v !== "number" || !isFinite(v)) return null; if (Math.abs(v) < 1e-30) v = 0; return Math.max(lo, Math.min(hi, v)); }

    var wOn;
    if (Array.isArray(B)){
      wOn = [];
      for (var _wvI = 0, _wvN = B.length; _wvI < _wvN; _wvI++){
        var _wvB = B[_wvI];
        if (_wvB === undefined && !(_wvI in B)) continue;
        if (_wvB.on !== false) wOn.push(_wvB);
      }
    } else wOn = B.filter(function(b){ return b.on !== false; });
    var wInvalid = 0;
    var wBands = [];
    if (Array.isArray(wOn)){
      for (var _wvJ = 0, _wvM = wOn.length; _wvJ < _wvM; _wvJ++){
        var _wvB2 = wOn[_wvJ];
        if (_wvB2 === undefined && !(_wvJ in wOn)) continue;
        var f = wvClamp(_wvB2.freq, 10, 22000), g = wvClamp(_wvB2.gain, -30, 30), q = wvClamp(_wvB2.q, 0.1, 30);
        if (f === null || g === null || q === null){ wInvalid++; continue; }
        wBands.push({ type: WAV_T[_wvB2.type] || "PEAKING", frequency: Math.round(f * 10) / 10, gain: r2(g), Q: r2(q) });
      }
    } else wOn.forEach(function(b){
      var f = wvClamp(b.freq, 10, 22000), g = wvClamp(b.gain, -30, 30), q = wvClamp(b.q, 0.1, 30);
      if (f === null || g === null || q === null){ wInvalid++; return; }
      wBands.push({ type: WAV_T[b.type] || "PEAKING", frequency: Math.round(f * 10) / 10, gain: r2(g), Q: r2(q) });
    });
    var wMeta = { headphone: meta.headphone, rig: meta.rig, target: meta.targetName, profile: meta.profile, date: meta.dateISO, app: meta.app, variant: "Wavelet JSON export" };
    if (wOn.length < B.length) wMeta.skippedOffBands = B.length - wOn.length;
    if (wInvalid > 0) wMeta.skippedInvalidBands = wInvalid;
    return JSON.stringify({
      title: meta.headphone + " — " + meta.targetName, preamp: isFinite(pre) ? r2(pre) : 0,
      bands: wBands,
      meta: wMeta
    }, null, 2) + "\n";
  }
  if (kind === "poweramp"){

    function paClamp(v, lo, hi){ if (typeof v !== "number" || !isFinite(v)) return null; if (Math.abs(v) < 1e-30) v = 0; return Math.max(lo, Math.min(hi, v)); }
    var paOn;
    if (Array.isArray(B)){
      paOn = [];
      for (var _paI = 0, _paN = B.length; _paI < _paN; _paI++){
        var _paB = B[_paI];
        if (_paB === undefined && !(_paI in B)) continue;
        if (_paB.on !== false) paOn.push(_paB);
      }
    } else paOn = B.filter(function(b){ return b.on !== false; });
    var paInvalid = 0;
    var paBands = [];
    if (Array.isArray(paOn)){
      for (var _paJ = 0, _paM = paOn.length; _paJ < _paM; _paJ++){
        var _paB2 = paOn[_paJ];
        if (_paB2 === undefined && !(_paJ in paOn)) continue;
        var f = paClamp(_paB2.freq, 10, 22000), g = paClamp(_paB2.gain, -30, 30), q = paClamp(_paB2.q, 0.1, 30);
        if (f === null || g === null || q === null){ paInvalid++; continue; }
        paBands.push({ type: _paB2.type, freq: Math.round(f * 10) / 10, gain: r2(g), q: r2(q) });
      }
    } else paOn.forEach(function(b){
      var f = paClamp(b.freq, 10, 22000), g = paClamp(b.gain, -30, 30), q = paClamp(b.q, 0.1, 30);
      if (f === null || g === null || q === null){ paInvalid++; return; }
      paBands.push({ type: b.type, freq: Math.round(f * 10) / 10, gain: r2(g), q: r2(q) });
    });
    var paMeta = { headphone: meta.headphone, rig: meta.rig, target: meta.targetName, profile: meta.profile, date: meta.dateISO, app: meta.app, variant: "Poweramp Equalizer JSON preset" };
    if (paOn.length < B.length) paMeta.skippedOffBands = B.length - paOn.length;
    if (paInvalid > 0) paMeta.skippedInvalidBands = paInvalid;
    return JSON.stringify({
      name: meta.headphone + " — " + meta.targetName, preamp: isFinite(pre) ? r2(pre) : 0,
      bands: paBands,
      meta: paMeta
    }, null, 2) + "\n";
  }
  if (kind === "jamesdsp"){

    function jdClamp(v, lo, hi){ if (typeof v !== "number" || typeof lo !== "number" || typeof hi !== "number" || !isFinite(v) || !isFinite(lo) || !isFinite(hi)) return null; if (Math.abs(v) < 1e-30) v = 0; return Math.max(lo, Math.min(hi, v)); }
    var jdPre = isFinite(pre) ? pre : 0;
    var jdMeta = { headphone: meta.headphone, rig: meta.rig, targetName: meta.targetName, profile: meta.profile, dateISO: meta.dateISO, app: meta.app, preamp: jdPre };
    var jdInvalid = 0;
    var jdBands = [];
    B.forEach(function(b){
      if (b.on === false) return;
      var f = jdClamp(b.freq, 10, 22000), g = jdClamp(b.gain, -30, 30), q = jdClamp(b.q, 0.1, 30);
      if (f === null || g === null || q === null){ jdInvalid++; return; }
      jdBands.push({ type: b.type, freq: f, gain: g, q: q, on: true });
    });
    var out = [expHead(jdMeta, "#"), "# JamesDSP / ViPER DDC (.vdc) — bang tan so : do hieu chinh (dB), gom ca pre-amp"];
    [44100, 48000].forEach(function(sr){
      out.push("SR_" + sr + ":");
      var jdCc = dbBandCoeffs(jdBands, sr);
      for (var k = 0; k <= 60; k++){
        var f = 20 * Math.exp(k * 0.11552453009332421); if (f > 20000) break;
        out.push(Math.round(f) + ": " + (dbBandDbC(jdCc, f, sr) + jdPre).toFixed(2));
      }
    });
    if (jdInvalid) out.push("# Da bo " + jdInvalid + " band khong hop le.");
    return out.join("\n") + "\n";
  }
  if (kind === "camilla"){

    function camClamp(v, lo, hi){ if (typeof v !== "number" || typeof lo !== "number" || typeof hi !== "number" || !isFinite(v) || !isFinite(lo) || !isFinite(hi)) return null; if (Math.abs(v) < 1e-30) v = 0; return Math.max(lo, Math.min(hi, v)); }
    var CAM_T = { peaking: "Peaking", lowshelf: "Lowshelf", highshelf: "Highshelf" };
    if (Array.isArray(B)){
      var _camS = "# Web AutoEQ — CamillaDSP export (Nhom 5 v2)\n# Headphone: " + meta.headphone + "\n# Target: " + meta.targetName + "\n# Profile: " + meta.profile + "\n# Date: " + meta.dateISO + "\n# Preamp: " + (isFinite(pre) ? pre.toFixed(2) : "0.00") + " dB (Gain filter 'preamp' ben duoi)\n# GHEP VAO FILE CAU HINH CUA BAN: doan nay chi co filters + pipeline;\n# muc devices (capture/playback) la cua rieng he thong ban, khong xuat o day.\nfilters:\n  preamp:\n    type: Gain\n    parameters:\n      gain: " + (isFinite(pre) ? pre.toFixed(2) : "0.00") + "\n      inverted: false";
      var skipped = 0, camInvalid = 0, n = 0;
      var _camNames = "\n      - preamp";
      for (var _bi = 0, _bn = B.length; _bi < _bn; _bi++){
        var b = B[_bi];
        if (b === undefined && !(_bi in B)) continue;
        if (b.on === false){ skipped++; continue; }
        var cf = camClamp(b.freq, 10, 22000), cg = camClamp(b.gain, -30, 30), cq = camClamp(b.q, 0.1, 30);
        if (cf === null || cg === null || cq === null){ camInvalid++; continue; }
        n++;
        var nm = "band_" + n;
        _camNames += "\n      - " + nm;
        _camS += "\n  " + nm + ":\n    type: Biquad\n    parameters:\n      type: " + (CAM_T[b.type] || "Peaking") + "\n      freq: " + (Math.round(cf * 10) / 10) + "\n      gain: " + cg.toFixed(2) + "\n      q: " + cq.toFixed(2);
      }
      if (skipped) _camS += "\n# Da bo " + skipped + " band OFF (CamillaDSP khong co band OFF).";
      if (camInvalid) _camS += "\n# Da bo " + camInvalid + " band khong hop le (NaN/Infinity) (CamillaDSP khong co band OFF).";
      return _camS + "\npipeline:\n  - type: Filter\n    channels: [0, 1]\n    names:" + _camNames + "\n";
    }
    var out = ["# Web AutoEQ — CamillaDSP export (Nhom 5 v2)",
      "# Headphone: " + meta.headphone,
      "# Target: " + meta.targetName,
      "# Profile: " + meta.profile,
      "# Date: " + meta.dateISO,
      "# Preamp: " + (isFinite(pre) ? pre.toFixed(2) : "0.00") + " dB (Gain filter 'preamp' ben duoi)",
      "# GHEP VAO FILE CAU HINH CUA BAN: doan nay chi co filters + pipeline;",
      "# muc devices (capture/playback) la cua rieng he thong ban, khong xuat o day."];
    var skipped = 0, camInvalid = 0;
    out.push("filters:");
    out.push("  preamp:");
    out.push("    type: Gain");
    out.push("    parameters:");
    out.push("      gain: " + (isFinite(pre) ? pre.toFixed(2) : "0.00"));
    out.push("      inverted: false");
    var names = ["preamp"], n = 0;
    B.forEach(function(b){
      if (b.on === false){ skipped++; return; }
      var cf = camClamp(b.freq, 10, 22000), cg = camClamp(b.gain, -30, 30), cq = camClamp(b.q, 0.1, 30);
      if (cf === null || cg === null || cq === null){ camInvalid++; return; }
      n++;
      var nm = "band_" + n;
      names.push(nm);
      out.push("  " + nm + ":");
      out.push("    type: Biquad");
      out.push("    parameters:");
      out.push("      type: " + (CAM_T[b.type] || "Peaking"));
      out.push("      freq: " + (Math.round(cf * 10) / 10));
      out.push("      gain: " + cg.toFixed(2));
      out.push("      q: " + cq.toFixed(2));
    });
    if (skipped) out.push("# Da bo " + skipped + " band OFF (CamillaDSP khong co band OFF).");
    if (camInvalid) out.push("# Da bo " + camInvalid + " band khong hop le (NaN/Infinity) (CamillaDSP khong co band OFF).");
    out.push("pipeline:");
    out.push("  - type: Filter");
    out.push("    channels: [0, 1]");
    out.push("    names:");

    for (var _ni = 0, _nn = names.length; _ni < _nn; _ni++){ var nm = names[_ni]; if (nm !== undefined || _ni in names) out.push("      - " + nm); }
    return out.join("\n") + "\n";
  }
  if (kind === "qudelix"){

    function qudClamp(v, lo, hi){ if (typeof v !== "number" || !isFinite(v)) return null; if (Math.abs(v) < 1e-30) v = 0; return Math.max(lo, Math.min(hi, v)); }
    var Q_T = { peaking: "PK", lowshelf: "LSC", highshelf: "HSC" };
    var qudPre = isFinite(pre) ? pre : 0;
    var qudMeta = { headphone: meta.headphone, rig: meta.rig, targetName: meta.targetName, profile: meta.profile, dateISO: meta.dateISO, app: meta.app, preamp: qudPre };
    var lines = [expHead(qudMeta, "#"),
      "# Qudelix-5K (Nhom 5 v2): EQ 10 band — nhap tay cac gia tri nay vao app Qudelix.",
      "# App Qudelix khong co dinh dang file preset nhap truc tiep."];

    var qudInvalid = 0;

    var qb = B.slice().filter(function(b){
      if (!isFinite(b.freq) || !isFinite(b.gain) || !isFinite(b.q)){ qudInvalid++; return false; }
      return true;
    }).sort(function(a, b){ return a.freq - b.freq; }).slice(0, 10);
    if (B.length > 10) lines.push("# CANH BAO: nguon co " + B.length + " band, file nay chi chua 10 band dau theo thu tu tan so — KHONG tuong duong dap tuyen day du. Muon khop 1:1, chuyen engine sang 10 band truoc khi xuat.");
    lines.push("Preamp: " + qudPre.toFixed(2) + " dB");
    qb.forEach(function(b, k){
      var f = qudClamp(b.freq, 10, 22000), g = qudClamp(b.gain, -30, 30), q = qudClamp(b.q, 0.1, 30);
      lines.push("Filter " + (k + 1) + ": " + (b.on === false ? "OFF" : "ON") + " " + (Q_T[b.type] || "PK") + " Fc " + Math.round(f) + " Hz Gain " + g.toFixed(2) + " dB Q " + q.toFixed(2));
    });
    if (qudInvalid) lines.push("# Da bo " + qudInvalid + " band khong hop le.");
    return lines.join("\n") + "\n";
  }
  if (kind === "easyeffects"){

    var EE_T = { peaking: "Bell", lowshelf: "Lo-shelf", highshelf: "Hi-shelf" };
    function eeClamp(v, lo, hi){ if (typeof v !== "number" || typeof lo !== "number" || typeof hi !== "number" || !isFinite(v) || !isFinite(lo) || !isFinite(hi)) return null; if (Math.abs(v) < 1e-30) v = 0; return Math.max(lo, Math.min(hi, v)); }
    function eeBand(b, f, g, q){
      var off = (b.on === false);
      return { frequency: Math.round(f * 10) / 10, gain: r2(g), mode: "APO (DR)",
        mute: false, q: r2(q), slope: "x1", solo: false,
        type: off ? "Off" : (EE_T[b.type] || "Bell"), width: 4.0 };
    }
    var eeLeft = {}, eeRight = {}, eeInvalid = 0, eeN = 0;

    if (Array.isArray(B)){
      for (var _eeI = 0, _eeN2 = B.length; _eeI < _eeN2; _eeI++){
        var _eeB = B[_eeI];
        if (_eeB === undefined && !(_eeI in B)) continue;
        var f = eeClamp(_eeB.freq, 10, 22000), g = eeClamp(_eeB.gain, -30, 30), q = eeClamp(_eeB.q, 0.1, 30);
        if (f === null || g === null || q === null){ eeInvalid++; continue; }
        var _eeObj = eeBand(_eeB, f, g, q);
        eeLeft["band" + eeN] = _eeObj;
        eeRight["band" + eeN] = _eeObj;
        eeN++;
      }
    } else B.forEach(function(b){
      var f = eeClamp(b.freq, 10, 22000), g = eeClamp(b.gain, -30, 30), q = eeClamp(b.q, 0.1, 30);
      if (f === null || g === null || q === null){ eeInvalid++; return; }
      var _eeObj = eeBand(b, f, g, q);
      eeLeft["band" + eeN] = _eeObj;
      eeRight["band" + eeN] = _eeObj;
      eeN++;
    });
    var eeOut = { output: { blocklist: [],
      "equalizer#0": { balance: 0.0, bypass: false, "input-gain": isFinite(pre) ? r2(pre) : 0,
        left: eeLeft, right: eeRight, mode: "IIR", "num-bands": eeN,
        "output-gain": 0.0, "pitch-left": 0.0, "pitch-right": 0.0 },
      plugins_order: ["equalizer#0"] } };
    if (eeInvalid > 0) eeOut.skippedInvalidBands = eeInvalid;
    return JSON.stringify(eeOut, null, 2) + "\n";
  }
  if (kind === "proq"){

    function pqClamp(v, lo, hi){ if (typeof v !== "number" || !isFinite(v)) return null; if (Math.abs(v) < 1e-30) v = 0; return Math.max(lo, Math.min(hi, v)); }
    var PQ_T = { peaking: "Bell", lowshelf: "Low Shelf", highshelf: "High Shelf" };
    var pqPre = isFinite(pre) ? pre : 0;
    var pqMeta = { headphone: meta.headphone, rig: meta.rig, targetName: meta.targetName, profile: meta.profile, dateISO: meta.dateISO, app: meta.app, preamp: pqPre };
    var pqInvalid = 0, pqN = 0;
    if (Array.isArray(B)){
      var _pqS = expHead(pqMeta, "#") +
        "\n# FabFilter Pro-Q — BANG BAND NHAP TAY (KHONG PHAI FILE .ffp GOC)." +
        "\n# Dinh dang .ffp la nhi phan doc quyen cua FabFilter, khong co dac ta text cong khai;" +
        "\n# file nay chi liet ke band de ban nhap tay vao Pro-Q. Pro-Q ho tro toi 24 band." +
        "\n# Output Gain (duoi day) = pre-amp." +
        "\nPro-Q Output Gain: " + pqPre.toFixed(2) + " dB";
      for (var _pqI = 0, _pqN2 = B.length; _pqI < _pqN2; _pqI++){
        var _pqB = B[_pqI];
        if (_pqB === undefined && !(_pqI in B)) continue;
        var f = pqClamp(_pqB.freq, 10, 22000), g = pqClamp(_pqB.gain, -30, 30), q = pqClamp(_pqB.q, 0.1, 30);
        if (f === null || g === null || q === null){ pqInvalid++; continue; }
        pqN++;
        _pqS += "\nBand " + pqN + ": " + (PQ_T[_pqB.type] || "Bell") + ", Freq " + Math.round(f * 10) / 10 + " Hz, Gain " + g.toFixed(2) + " dB, Q " + q.toFixed(2) + (_pqB.on === false ? " (OFF — bo qua khi nhap)" : "");
      }
      if (pqInvalid) _pqS += "\n# Da bo " + pqInvalid + " band khong hop le.";
      return _pqS + "\n";
    }
    var lines = [expHead(pqMeta, "#"),
      "# FabFilter Pro-Q — BANG BAND NHAP TAY (KHONG PHAI FILE .ffp GOC).",
      "# Dinh dang .ffp la nhi phan doc quyen cua FabFilter, khong co dac ta text cong khai;",
      "# file nay chi liet ke band de ban nhap tay vao Pro-Q. Pro-Q ho tro toi 24 band.",
      "# Output Gain (duoi day) = pre-amp.",
      "Pro-Q Output Gain: " + pqPre.toFixed(2) + " dB"];
    B.forEach(function(b){
      var f = pqClamp(b.freq, 10, 22000), g = pqClamp(b.gain, -30, 30), q = pqClamp(b.q, 0.1, 30);
      if (f === null || g === null || q === null){ pqInvalid++; return; }
      pqN++;
      lines.push("Band " + pqN + ": " + (PQ_T[b.type] || "Bell") + ", Freq " + Math.round(f * 10) / 10 + " Hz, Gain " + g.toFixed(2) + " dB, Q " + q.toFixed(2) + (b.on === false ? " (OFF — bo qua khi nhap)" : ""));
    });
    if (pqInvalid) lines.push("# Da bo " + pqInvalid + " band khong hop le.");
    return lines.join("\n") + "\n";
  }
  if (kind === "roonTable"){

    function rtNorm(v){ if (typeof v !== "number" || !isFinite(v)) return null; if (Math.abs(v) < 1e-30) v = 0; return v; }
    var rtPre = isFinite(pre) ? pre : 0;
    var rtMeta = { headphone: meta.headphone, rig: meta.rig, targetName: meta.targetName, profile: meta.profile, dateISO: meta.dateISO, app: meta.app, preamp: rtPre };
    var lines = [expHead(rtMeta, "#"),
      "# Roon Parametric EQ — BANG BAND NHAP TAY (Roon khong co dinh dang preset text nhap duoc).",
      "# Gioi han Roon: Frequency toi da 22000 Hz, Gain ±24 dB, Q toi da 10.",
      "# v1: Peak/dip + Low shelf (Q2 V1 — v224) + High shelf (Q2 V2 — v225) + Low/High pass 12 dB/Octave (Q2 V3 — v226) + Band stop (Q2 V4 — v227).",
      "# Nhap pre-amp vao Headroom Management / Volume Levelling cua Roon, hoac tru vao Gain tung band.",
      "Roon Pre-amp: " + rtPre.toFixed(2) + " dB"];
    var rtInvalid = 0, rtN = 0, rtWarn = [];
    B.forEach(function(b){
      var nf = rtNorm(b.freq), ng = rtNorm(b.gain), nq = rtNorm(b.q);
      if (nf === null || ng === null || nq === null){ rtInvalid++; return; }
      var f = Math.max(10, Math.min(22000, nf)), g = Math.max(-24, Math.min(24, ng)), q = Math.max(0.1, Math.min(10, nq));
      rtN++;
      var mark = "";
      if (f !== nf){ mark = " (!)"; rtWarn.push("Band " + rtN + ": Frequency " + Math.round(nf) + " Hz vuot gioi han Roon, da kep ve " + Math.round(f) + " Hz."); }
      if (g !== ng){ mark = " (!)"; rtWarn.push("Band " + rtN + ": Gain " + ng + " dB vuot gioi han Roon, da kep ve " + g.toFixed(2) + " dB."); }
      if (q !== nq){ mark = " (!)"; rtWarn.push("Band " + rtN + ": Q " + nq + " vuot gioi han Roon, da kep ve " + q.toFixed(3) + "."); }
      var rtType = (b.type === "lowshelf") ? "Low shelf" : (b.type === "highshelf") ? "High shelf" : (b.type === "lowpass") ? "Low pass" : (b.type === "highpass") ? "High pass" : (b.type === "notch") ? "Band stop" : "Peak/dip";
      if (b.type === "lowpass" || b.type === "highpass"){
        lines.push("Band " + rtN + ": " + rtType + ", Freq " + Math.round(f) + " Hz, Slope 12 dB/Octave" + (b.on === false ? " (OFF — bo qua khi nhap)" : "") + mark);
      } else if (b.type === "notch"){
        lines.push("Band " + rtN + ": " + rtType + ", Freq " + Math.round(f) + " Hz, Q " + q.toFixed(3) + (b.on === false ? " (OFF — bo qua khi nhap)" : "") + mark);
      } else {
        lines.push("Band " + rtN + ": " + rtType + ", Freq " + Math.round(f) + " Hz, Gain " + g.toFixed(2) + " dB, Q " + q.toFixed(3) + (b.on === false ? " (OFF — bo qua khi nhap)" : "") + mark);
      }
    });
    if (rtInvalid) lines.push("# Da bo " + rtInvalid + " band khong hop le.");
    if (rtWarn.length){
      lines.push("# CANH BAO — " + rtWarn.length + " band bi kep ve gioi han Roon (danh dau (!) o dong band):");
      rtWarn.forEach(function(w){ lines.push("# " + w); });
    }
    return lines.join("\n") + "\n";
  }
  throw new Error("Exporter không tồn tại: " + kind);
}
function expDo(kind, filename, mime){
  expMetaLine();
  var src = expSource();
  if (!src){ _expMsgEl.textContent = "Chưa có nguồn band để xuất — hãy chạy Hardware Solver trước, hoặc đổi nguồn về “EQ hiện tại của engine”."; return; }
  var meta = expMetaFor(src);

  var _expFn = filename(expSlug(meta.headphone));
  dlText(_expFn, expRender(kind, src, meta), mime);
  _expMsgEl.textContent = "Đã xuất " + _expFn + " — " + src.bands.length + " band · pre-amp " + fmtDb(src.preamp) + " dB · " + meta.profile + ".";
}
_expSrcEl.addEventListener("change", expMetaLine);
$("expApo").addEventListener("click", function(){ expDo("apo", function(s){ return s + "_apo-peace.txt"; }); });
$("expSS").addEventListener("click", function(){ expDo("soundsource", function(s){ return s + "_soundsource.json"; }, "application/json;charset=utf-8"); });
$("expWav").addEventListener("click", function(){ expDo("wavelet", function(s){ return s + "_wavelet.json"; }, "application/json;charset=utf-8"); });
$("expPA").addEventListener("click", function(){ expDo("poweramp", function(s){ return s + "_poweramp.json"; }, "application/json;charset=utf-8"); });
$("expJD").addEventListener("click", function(){ expDo("jamesdsp", function(s){ return s + "_jamesdsp-ddc.vdc"; }); });
$("expCamilla").addEventListener("click", function(){ expDo("camilla", function(s){ return s + "_camilladsp.yml"; }, "text/yaml;charset=utf-8"); });
$("expQudelix").addEventListener("click", function(){ expDo("qudelix", function(s){ return s + "_qudelix-5k.txt"; }); });
$("expRoon").addEventListener("click", function(){ expRoon(); });
$("expEasy").addEventListener("click", function(){ expDo("easyeffects", function(s){ return s + "_easyeffects.json"; }, "application/json;charset=utf-8"); });
$("expProq").addEventListener("click", function(){ expDo("proq", function(s){ return s + "_proq-bands.txt"; }); });
$("expRoonTable").addEventListener("click", function(){ expDo("roonTable", function(s){ return s + "_roon-bands.txt"; }); });
var _geqSelEl = $("geqSel");
try { var gk = localStorage.getItem("webAutoEq.geqset.v1"); if (gk && GEQ_SETS[gk]) _geqSelEl.value = gk; } catch (e) {}
_geqSelEl.addEventListener("change", function(){ try { localStorage.setItem("webAutoEq.geqset.v1", _geqSelEl.value); } catch (e) {} });
$("geqBuild").addEventListener("click", geqBuild);
$("geqDownload").addEventListener("click", geqDownload);

var BATCH_SEL = {};
var BATCH_SEL_N = 0;
var BATCH_LAST = null;
var BATCH_RESTORED = false;
function batchSaveSel(){ try { localStorage.setItem("webAutoEq.batchsel.v1", JSON.stringify(Object.keys(BATCH_SEL))); } catch (e) {} }
function batchRestoreSel(){
  if (BATCH_RESTORED) return; BATCH_RESTORED = true;
  try {
    var raw = localStorage.getItem("webAutoEq.batchsel.v1"); if (!raw) return;
    var _selIds = JSON.parse(raw);
    if (Array.isArray(_selIds)){
      var _selN = _selIds.length;
      for (var _selI = 0; _selI < _selN; _selI++){
        var _selId = _selIds[_selI];
        if (_selId === undefined && !(_selI in _selIds)) continue;
        if (AE_PHONES[_selId] && !Object.prototype.hasOwnProperty.call(BATCH_SEL, _selId)){
          BATCH_SEL[_selId] = true;
          if (_selId !== "__proto__") BATCH_SEL_N++;
        }
      }
    } else _selIds.forEach(function(id){ if (AE_PHONES[id]) { var _bh = Object.prototype.hasOwnProperty.call(BATCH_SEL, id); BATCH_SEL[id] = true; if (!_bh && Object.prototype.hasOwnProperty.call(BATCH_SEL, id)) BATCH_SEL_N++; } });
  } catch (e) {}
}
function batchSelCount(){ return BATCH_SEL_N; }
function batchSelInfo(){
  var el = _batchSelInfoEl; if (!el) return;

  var _bsc = batchSelCount();
  el.textContent = _bsc
    ? ("Đã chọn " + _bsc + " tai nghe cho lần chạy hàng loạt — lựa chọn được lưu tự động, mở lại trang vẫn còn.")
    : "Chưa chọn tai nghe nào — gõ vào ô tìm kiếm rồi tích chọn, lựa chọn được lưu tự động.";
}
function batchCurrentList(){
  batchRestoreSel();

  var _bse = _batchSearchEl;
  var q = _bse ? _bse.value.trim() : "";
  var keys = Object.keys(AE_PHONES);
  var list;
  if (q){

    var _top60 = [];
    for (var _bi = 0; _bi < keys.length; _bi++){
      var _bp = AE_PHONES[keys[_bi]];
      var _bs = aeStepScore(q, _bp.name);
      if (_bs > 10 && (_top60.length < 60 || _bs > _top60[_top60.length - 1].s)){
        var _ip = _top60.length;
        while (_ip > 0 && _top60[_ip - 1].s < _bs) _ip--;
        _top60.splice(_ip, 0, { p: _bp, s: _bs });
        if (_top60.length > 60) _top60.length = 60;
      }
    }

    if (Array.isArray(_top60)){
      list = new Array(_top60.length);
      for (var _ti = 0, _tn = _top60.length; _ti < _tn; _ti++) list[_ti] = _top60[_ti].p;
    } else list = _top60.map(function(x){ return x.p; });
  } else {

    list = (typeof _aeStepSortedList === "function" ? _aeStepSortedList(keys) : keys.map(function(id){ return AE_PHONES[id]; }).sort(function(a, b){ return a.name < b.name ? -1 : 1; })).slice(0, 60);
  }
  return { list: list, all: keys.length, q: q };
}
function batchRenderList(){
  var box = _batchListEl; if (!box) return;
  var cur = batchCurrentList(), list = cur.list;
  box.innerHTML = "";
  list.forEach(function(p){
    var row = document.createElement("div");
    row.style.cssText = "display:flex;gap:8px;align-items:flex-start;padding:5px 0;border-bottom:1px solid rgba(255,255,255,0.08)";
    var cb = document.createElement("input");
    cb.type = "checkbox"; cb.checked = !!BATCH_SEL[p.id]; cb.style.marginTop = "3px";
    cb.addEventListener("change", function(){ if (this.checked) { var _bh = Object.prototype.hasOwnProperty.call(BATCH_SEL, p.id); BATCH_SEL[p.id] = true; if (!_bh && Object.prototype.hasOwnProperty.call(BATCH_SEL, p.id)) BATCH_SEL_N++; } else { var _bh2 = Object.prototype.hasOwnProperty.call(BATCH_SEL, p.id); delete BATCH_SEL[p.id]; if (_bh2 && !Object.prototype.hasOwnProperty.call(BATCH_SEL, p.id)) BATCH_SEL_N--; } batchSaveSel(); batchSelInfo(); });
    var sp = document.createElement("span");
    var _bnm = p.name; _bnm = (typeof _bnm === "string" && _bnm.indexOf("<") < 0) ? _bnm : _bnm.replace(/</g, "&lt;");
    var _bmt = aePhoneMeta(p); if (_bmt.indexOf("<") >= 0) _bmt = _bmt.replace(/</g, "&lt;");
    sp.innerHTML = "<span class=\"nm\">" + _bnm + "</span><span class=\"mt\">" + _bmt + "</span>";
    row.appendChild(cb); row.appendChild(sp); box.appendChild(row);
  });
  var hint = document.createElement("p");
  hint.className = "note"; hint.style.margin = "2px 0 0";
  hint.textContent = cur.q
    ? (list.length + " kết quả khớp nhất trong " + cur.all + " tai nghe — tích vào ô vuông để thêm vào danh sách hàng loạt.")
    : ("Hiển thị " + list.length + "/" + cur.all + " tai nghe (theo tên) — gõ vào ô tìm kiếm để lọc nhanh trong toàn bộ kho.");
  box.appendChild(hint);
  batchSelInfo();
}
function batchApoSection(name, rig, targetName, preamp, bands){

  function batchApoClamp(v, lo, hi){ if (typeof v !== "number" || !isFinite(v)) return null; if (Math.abs(v) < 1e-30) v = 0; return Math.max(lo, Math.min(hi, v)); }
  var APO_T = { peaking: "PK", lowshelf: "LSC", highshelf: "HSC" };
  var batchApoPre = isFinite(preamp) ? preamp : 0;
  if (Math.abs(batchApoPre) < 1e-30) batchApoPre = 0;
  if (Array.isArray(bands)){
    var text = "##### " + name + "\n# Rig: " + (AE_RIGLBL[rig] || rig) + "\n# Target: " + targetName + "\nPreamp: " + batchApoPre.toFixed(2) + " dB";
    var batchApoInvalid = 0, batchApoN = 0;
    for (var _bi = 0, _bn = bands.length; _bi < _bn; _bi++){
      var b = bands[_bi];
      if (b === undefined && !(_bi in bands)) continue;
      var f = batchApoClamp(b.freq, 10, 22000), g = batchApoClamp(b.gain, -30, 30), q = batchApoClamp(b.q, 0.1, 30);
      if (f === null || g === null || q === null){ batchApoInvalid++; continue; }
      batchApoN++;
      text += "\nFilter " + batchApoN + ": ON " + (APO_T[b.type] || "PK") + " Fc " + Math.round(f) + " Hz Gain " + g.toFixed(2) + " dB Q " + q.toFixed(2);
    }
    if (batchApoInvalid) text += "\n# Da bo " + batchApoInvalid + " band khong hop le.";
    return text;
  }
  var lines = ["##### " + name, "# Rig: " + (AE_RIGLBL[rig] || rig), "# Target: " + targetName,
    "Preamp: " + batchApoPre.toFixed(2) + " dB"];
  var batchApoInvalid = 0, batchApoN = 0;
  bands.forEach(function(b){
    var f = batchApoClamp(b.freq, 10, 22000), g = batchApoClamp(b.gain, -30, 30), q = batchApoClamp(b.q, 0.1, 30);
    if (f === null || g === null || q === null){ batchApoInvalid++; return; }
    batchApoN++;
    lines.push("Filter " + batchApoN + ": ON " + (APO_T[b.type] || "PK") + " Fc " + Math.round(f) + " Hz Gain " + g.toFixed(2) + " dB Q " + q.toFixed(2));
  });
  if (batchApoInvalid) lines.push("# Da bo " + batchApoInvalid + " band khong hop le.");
  return lines.join("\n");
}
function batchRun(){
  batchRestoreSel();
  var ids = Object.keys(BATCH_SEL).filter(function(id){ return !!AE_PHONES[id]; });
  ids.sort(function(a, b){ return AE_PHONES[a].name < AE_PHONES[b].name ? -1 : 1; });
  var info = _batchInfoEl;
  if (!ids.length){ if (info) info.textContent = "Chưa chọn tai nghe nào — gõ vào ô tìm kiếm rồi tích chọn ít nhất một tai nghe."; return; }
  var capped = ids.length > 20;
  if (capped) ids = ids.slice(0, 20);
  var targetId = _aeTargetEl.value;
  var targetName = (AE_TARGETS[targetId] ? AE_TARGETS[targetId].name : targetId);
  var nB = parseInt(_aeBandsEl.value, 10);
  var preserve = !!_aePreserveCharEl.checked;
  var adj = aeAdj();
  var rows = [], sections = [], skipped = [];
  var batchBtn = _batchRunEl;
  if (batchBtn) batchBtn.disabled = true;
  var bi = 0;
  function batchStep(){
    try {
      if (bi >= ids.length){ batchFinish(); return; }
      var id = ids[bi++];
      var p = AE_PHONES[id], pts = null;
      try { pts = aePhonePoints(p); } catch (e) { pts = null; }
      if (!pts){
        skipped.push(p.name);
        if (info) info.textContent = "Đang chạy hàng loạt: " + bi + "/" + ids.length + " tai nghe (bỏ qua " + p.name + ")…";
        setTimeout(batchStep, 0);
        return;
      }
      if (info) info.textContent = "Đang chạy hàng loạt: " + bi + "/" + ids.length + " tai nghe (" + p.name + ")…";
      aeComputeAsync(aePrepare(pts, aeCurrentSmoothMode()), targetId, adj, nB, preserve, false, undefined, function(out){
        try {
          var mx = -Infinity;

          if (Array.isArray(out.res.total)){
            for (var _btI = 0, _btN = out.res.total.length; _btI < _btN; _btI++){
              var _btV = out.res.total[_btI];
              if (_btV === undefined && !(_btI in out.res.total)) continue;
              if (_btV > mx) mx = _btV;
            }
          } else out.res.total.forEach(function(v){ if (v > mx) mx = v; });
          var pre = (mx > 0) ? -(mx + 1.0) : 0;
          rows.push({ name: p.name, before: out.errBefore, after: out.errAfter, pre: pre });
          sections.push(batchApoSection(p.name, p.rig, targetName, pre, out.res.bands));
          batchStep();
        } catch (e) {
          if (batchBtn) batchBtn.disabled = false;
          if (info) info.textContent = "Lỗi khi chạy hàng loạt: " + String(e && e.message ? e.message : e);
        }
      });
    } catch (e) {
      if (batchBtn) batchBtn.disabled = false;
      if (info) info.textContent = "Lỗi khi chạy hàng loạt: " + String(e && e.message ? e.message : e);
    }
  }
  function batchFinish(){
  var head = ["# Web AutoEQ — AutoEQ hang loat (file gop)",
    "# Target: " + targetName, "# So band: " + nB + " · Bao toan dac tinh goc: " + (preserve ? "BAT" : "TAT") + " · Muc lam muot: " + AE_SMOOTH_LBL[aeCurrentSmoothMode()],
    "# Ngay: " + new Date().toISOString(),
    "# Ghi chu: moi muc la mot preset APO doc lap (Preamp + Filter) — chep tung muc vao Equalizer APO; tai nghe dang chon va EQ engine khong doi sau lan chay nay."].join("\n");
  BATCH_LAST = { text: head + "\n\n" + sections.join("\n\n") + "\n", rows: rows };
  _batchTextEl.value = BATCH_LAST.text;
  var html = "<tr><th>Tai nghe</th><th>RMS trước (dB)</th><th>RMS sau (dB)</th><th>Pre-amp (dB)</th></tr>";

  if (Array.isArray(rows)){
    for (var _brI = 0, _brN = rows.length; _brI < _brN; _brI++){
      var r = rows[_brI];
      if (r === undefined && !(_brI in rows)) continue;
      var _bnm2 = r.name; _bnm2 = (typeof _bnm2 === "string" && _bnm2.indexOf("<") < 0) ? _bnm2 : _bnm2.replace(/</g, "&lt;");
      html += "<tr><td>" + _bnm2 + "</td><td>" + r.before.toFixed(2) + "</td><td>" + r.after.toFixed(2) + "</td><td>" + fmtDb(r.pre) + "</td></tr>";
    }
  } else rows.forEach(function(r){
    html += "<tr><td>" + r.name.replace(/</g, "&lt;") + "</td><td>" + r.before.toFixed(2) + "</td><td>" + r.after.toFixed(2) + "</td><td>" + fmtDb(r.pre) + "</td></tr>";
  });
  _batchTableEl.innerHTML = html;
  if (info) info.textContent = "Đã chạy " + rows.length + " tai nghe với target “" + targetName + "” (" + nB + " band)"
    + (capped ? " — chỉ xử lý 20 mục đầu theo tên, bỏ phần còn lại của lựa chọn;" : ";")
    + (skipped.length ? " bỏ qua " + skipped.length + " mục không đọc được đường đo;" : "")
    + " tai nghe đang chọn và EQ engine không đổi.";
    if (batchBtn) batchBtn.disabled = false;
  }
  batchStep();
}
function batchDownload(){
  if (!BATCH_LAST || !_batchTextEl.value){
    var info = _batchInfoEl; if (info) info.textContent = "Chưa có kết quả hàng loạt — bấm “Chạy AutoEQ hàng loạt” trước rồi mới tải file.";
    return;
  }
  dlText("web-autoeq-batch_" + expSlug(_aeTargetEl.value) + ".txt", BATCH_LAST.text);
}
var _batchSearchEl = $("batchSearch"); _batchSearchEl.addEventListener("input", batchRenderList);
_batchSearchEl.addEventListener("focus", batchRenderList);
_batchSelAllEl.addEventListener("click", function(){
  batchCurrentList().list.forEach(function(p){ var _bh = Object.prototype.hasOwnProperty.call(BATCH_SEL, p.id); BATCH_SEL[p.id] = true; if (!_bh && Object.prototype.hasOwnProperty.call(BATCH_SEL, p.id)) BATCH_SEL_N++; });
  batchSaveSel(); batchRenderList();
});
_batchSelNoneEl.addEventListener("click", function(){
  BATCH_SEL = {}; BATCH_SEL_N = 0; batchSaveSel(); batchRenderList();
});
_batchRunEl.addEventListener("click", batchRun);
_batchDownloadEl.addEventListener("click", batchDownload);
batchRenderList();

var TGT_CMP_LAST = null;
function tgtCmpEsc(s){ var _t = typeof s === "string" ? s : ""; return _t.indexOf("<") === -1 ? _t : _t.replace(/</g, "&lt;"); }
function tgtCmpChoose(tid){
  var sel = _aeTargetEl;
  if (!sel || !AE_TARGETS[tid]) return;
  sel.value = tid;
  try { aeUpdateTarget(); } catch (e) {}
  var info = _tgtCmpInfoEl;
  if (info) info.textContent = "Đã chọn target \u201c" + AE_TARGETS[tid].name + "\u201d — bấm \u201cBước 3 — Chạy AutoEQ\u201d để áp lên engine (EQ engine chưa đổi).";
}
function tgtCmpRun(){
  var info = _tgtCmpInfoEl;
  if (!AE.points){
    if (info) info.textContent = "Chưa chọn tai nghe — chọn tai nghe ở Bước 1 rồi bấm lại.";
    return;
  }
  var sel = _aeTargetEl;
  if (!sel) return;
  var prep = { ptsN: AE.ptsN, rawG: AE.rawG, sm: AE.sm, nulls: AE.nulls };
  var adj = aeAdj();
  var nB = parseInt(_aeBandsEl.value, 10);
  var preserve = !!_aePreserveCharEl.checked;
  var rows = [];
  var cmpBtn = _tgtCmpRunEl;
  if (cmpBtn) cmpBtn.disabled = true;
  var ci = 0;
  function tgtCmpStep(){
    try {
      while (ci < sel.options.length && !AE_TARGETS[sel.options[ci].value]) ci++;
      if (ci >= sel.options.length){ tgtCmpFinish(); return; }
      var tid = sel.options[ci].value;
      ci++;
      if (info) info.textContent = "Đang so sánh target " + ci + "/" + sel.options.length + " (" + AE_TARGETS[tid].name + ")…";
      try {
        aeComputeAsync(prep, tid, adj, nB, preserve, false, undefined, function(out){
          try {
            var mx = -Infinity;
            if (Array.isArray(out.res.total)){
              for (var _tcI = 0, _tcN = out.res.total.length; _tcI < _tcN; _tcI++){
                var _tcV = out.res.total[_tcI];
                if (_tcV === undefined && !(_tcI in out.res.total)) continue;
                if (_tcV > mx) mx = _tcV;
              }
            } else out.res.total.forEach(function(v){ if (v > mx) mx = v; });
            rows.push({ id: tid, name: AE_TARGETS[tid].name, before: out.errBefore, after: out.errAfter, pre: (mx > 0 ? -(mx + 1.0) : 0), viol: out.viol, nullBoost: out.nullBoost });
          } catch (e) {
            rows.push({ id: tid, name: AE_TARGETS[tid].name, err: String(e && e.message ? e.message : e) });
          }
          tgtCmpStep();
        });
      } catch (e) {
        rows.push({ id: tid, name: AE_TARGETS[tid].name, err: String(e && e.message ? e.message : e) });
        tgtCmpStep();
      }
    } catch (e) {
      if (cmpBtn) cmpBtn.disabled = false;
      if (info) info.textContent = "Lỗi khi so sánh target: " + String(e && e.message ? e.message : e);
    }
  }
  function tgtCmpFinish(){
  rows.sort(function(a, b){
    var av = (a.after === undefined ? 1e9 : a.after), bv = (b.after === undefined ? 1e9 : b.after);
    return av - bv;
  });
  TGT_CMP_LAST = rows;
  var html = "<tr><th>Target</th><th>RMS trước (dB)</th><th>RMS sau (dB)</th><th>Pre-amp (dB)</th><th></th></tr>";

  if (Array.isArray(rows)){
    for (var _tcK = 0, _tcN = rows.length; _tcK < _tcN; _tcK++){
      var r = rows[_tcK];
      if (r === undefined && !(_tcK in rows)) continue;
      var k = _tcK;
    if (r.err !== undefined){
      html += "<tr><td>" + tgtCmpEsc(r.name) + "</td><td colspan=\"4\">Lỗi: " + tgtCmpEsc(r.err) + "</td></tr>";
      continue;
    }
    var best = (k === 0) ? " \u2605 khớp sát nhất" : "";
    html += "<tr" + (k === 0 ? " style=\"font-weight:bold\"" : "") + "><td>" + tgtCmpEsc(r.name) + best + "</td><td>" + r.before.toFixed(2) + "</td><td>" + r.after.toFixed(2) + "</td><td>" + fmtDb(r.pre) + "</td><td><button class=\"btn small\" data-tgt=\"" + r.id + "\">Chọn target này</button></td></tr>";
    }
  } else rows.forEach(function(r, k){
    if (r.err !== undefined){
      html += "<tr><td>" + tgtCmpEsc(r.name) + "</td><td colspan=\"4\">Lỗi: " + tgtCmpEsc(r.err) + "</td></tr>";
      return;
    }
    var best = (k === 0) ? " \u2605 khớp sát nhất" : "";
    html += "<tr" + (k === 0 ? " style=\"font-weight:bold\"" : "") + "><td>" + tgtCmpEsc(r.name) + best + "</td><td>" + r.before.toFixed(2) + "</td><td>" + r.after.toFixed(2) + "</td><td>" + fmtDb(r.pre) + "</td><td><button class=\"btn small\" data-tgt=\"" + r.id + "\">Chọn target này</button></td></tr>";
  });
  _tgtCmpTableEl.innerHTML = html;
  var btns = _tgtCmpTableEl.querySelectorAll("button[data-tgt]");
  btns.forEach(function(b){
    b.addEventListener("click", function(){ tgtCmpChoose(this.getAttribute("data-tgt")); });
  });
  if (info){
    if (rows.length && rows[0].after !== undefined) info.textContent = "Đã so sánh " + rows.length + " target với " + nB + " band — khớp sát nhất: \u201c" + rows[0].name + "\u201d (RMS sau " + rows[0].after.toFixed(2) + " dB). Bấm \u201cChọn target này\u201d ở dòng muốn dùng, rồi bấm Bước 3 để chạy AutoEQ lên engine.";
    else info.textContent = "Không so sánh được target nào.";
  }
    if (cmpBtn) cmpBtn.disabled = false;
  }
  tgtCmpStep();
}
_tgtCmpRunEl.addEventListener("click", function(){
  var info = _tgtCmpInfoEl;
  if (info) info.textContent = "Đang chạy AutoEQ cho mọi target — chờ vài giây, bảng sẽ hiện khi xong…";
  setTimeout(tgtCmpRun, 30);
});

var SHARE = { built: false, link: "", appliedFromUrl: false };
function shareFmt(v, dp){
  var n = typeof v === "number" ? v : ((typeof v === "string" && /^-?(0|[1-9][0-9]*)(\.[0-9]+)?$/.test(v)) ? parseFloat(v) : NaN);
  if (!isFinite(n)) n = 0;
  var m = dp === 1 ? 10 : (dp === 2 ? 100 : ((typeof dp === "number" && isFinite(dp) && Math.floor(dp) === dp && dp >= 0 && dp <= 15) ? Math.pow(10, dp) : 1));
  var _p = n * m;
  return String(isFinite(_p) ? Math.round(_p) / m : n);
}
function shareTypeChar(t){ return t === "lowshelf" ? "l" : (t === "highshelf" ? "h" : "p"); }
function shareBandStr(b){
  if (!b || typeof b !== "object" || Array.isArray(b)) b = {};
  return shareFmt(b.freq, 1) + "," + shareFmt(b.gain, 2) + "," + shareFmt(b.q, 2) + "," + shareTypeChar(b.type) + "," + (b.on !== false ? "1" : "0");
}
function shareBandsStr(list){
  if (!Array.isArray(list)) return "";
  var _s = "";
  for (var _i = 0, _n = list.length; _i < _n; _i++){
    var _b = list[_i];
    var _seg = (_b === undefined && !(_i in list)) ? "" : shareBandStr((typeof autoSanitizeBand === "function") ? autoSanitizeBand(_b) : _b);
    _s += (_i ? ";" : "") + _seg;
  }
  return _s;
}
var _shareVolEl = $("vol"), _shareLinkEl = $("shareLink"), _shareQrEl = $("shareQr");
function shareStateString(){
  var b10 = (typeof BAND_STORE !== "undefined" && BAND_STORE[10]) ? BAND_STORE[10] : [];
  var b20 = (typeof BAND_STORE !== "undefined" && BAND_STORE[20]) ? BAND_STORE[20] : [];
  var parts = ["1",
    encodeURIComponent((typeof AE !== "undefined" && AE.phoneId) ? AE.phoneId : ""),
    _aeTargetEl.value,
    shareFmt(_pv2AeTiltEl.value, 2), shareFmt(_pv2AeBassEl.value, 1), shareFmt(_pv2AeEarEl.value, 1),
    (_aePreserveCharEl.checked ? "1" : "0"),
    String(parseInt(_aeBandsEl.value, 10) || 10),
    String(bandCount),
    (mode === "fir" ? "fir" : "iir"),
    (preMode === "manual" ? "manual" : "auto"),
    shareFmt(manualPreDb, 1), shareFmt(extraHeadDb, 1),
    (limiterOn ? "1" : "0"),
    String(parseInt(_shareVolEl.value, 10) || 0),
    (PSY.loud.on ? "1" : "0"), shareFmt(PSY.loud.ref, 1), shareFmt(PSY.loud.listen, 1),
    shareBandsStr(b10), shareBandsStr(b20)];

  var b31 = (typeof BAND_STORE !== "undefined" && BAND_STORE[31]) ? BAND_STORE[31] : [];
  if (bandCount === 31 && b31.length === 31) parts.push(shareBandsStr(b31));
  return parts.join("~");
}
function shareParseBands(txt, n){
  if (typeof txt !== "string" || typeof n !== "number" || !isFinite(n) || Math.floor(n) !== n || n < 0) return null;
  var arr = txt.split(";");
  if (arr.length !== n) return null;
  var out = [];
  for (var i = 0; i < arr.length; i++){
    var f = arr[i].split(",");
    if (f.length !== 5) return null;
    if (!/^-?(0|[1-9][0-9]*)(\.[0-9]+)?$/.test(f[0]) || !/^-?(0|[1-9][0-9]*)(\.[0-9]+)?$/.test(f[1]) || !/^-?(0|[1-9][0-9]*)(\.[0-9]+)?$/.test(f[2])) return null;
    var fr = parseFloat(f[0]), gn = parseFloat(f[1]), q = parseFloat(f[2]);
    if (!isFinite(fr) || !isFinite(gn) || !isFinite(q)) return null;
    var t = f[3] === "l" ? "lowshelf" : (f[3] === "h" ? "highshelf" : (f[3] === "p" ? "peaking" : null));
    if (!t) return null;
    if (f[4] !== "0" && f[4] !== "1") return null;
    out.push({ freq: fr, type: t, gain: gn, q: q, on: f[4] === "1" });
  }
  return out;
}
function shareParseState(str){
  if (!str) return null;
  var p = str.split("~");
  if ((p.length !== 20 && p.length !== 21) || p[0] !== "1") return null;
  var phoneId = "";
  try { phoneId = decodeURIComponent(p[1]); } catch (e) { return null; }
  function num(i, dft){ var v = parseFloat(p[i]); return isFinite(v) ? v : dft; }
  var b10 = shareParseBands(p[18], 10), b20 = shareParseBands(p[19], 20);
  if (!b10 || !b20) return null;

  var b31 = null;
  if (p.length === 21){
    b31 = shareParseBands(p[20], 31);
    if (!b31) return null;
  }
  var aeB = parseInt(p[7], 10);
  if (!isFinite(aeB) || aeB < 5 || aeB > 31) aeB = 10;

  var bc = (b31 && p[8] === "31") ? 31 : ((p[8] === "20") ? 20 : 10);
  var vol = parseInt(p[14], 10);
  if (!isFinite(vol)) vol = 80;
  var s = { v: 1, phoneId: phoneId, target: p[2], tilt: num(3, 0), bass: num(4, 0), ear: num(5, 0),
    preserveChar: p[6] === "1", aeBands: aeB, bandCount: bc, mode: (p[9] === "fir" ? "fir" : "iir"),
    preMode: (p[10] === "manual" ? "manual" : "auto"), manualPreDb: num(11, 0), extraHeadDb: num(12, 0),
    limiterOn: p[13] === "1", vol: vol,
    loud: { on: p[15] === "1", ref: num(16, 80), listen: num(17, 80) },
    bands10: b10, bands20: b20, bands31: b31 };
  if (typeof autoSanitizeBand === "function"){

    for (var _si = 0; _si < s.bands10.length; _si++) s.bands10[_si] = autoSanitizeBand(s.bands10[_si]);
    for (var _si = 0; _si < s.bands20.length; _si++) s.bands20[_si] = autoSanitizeBand(s.bands20[_si]);
    if (s.bands31) for (var _si = 0; _si < s.bands31.length; _si++) s.bands31[_si] = autoSanitizeBand(s.bands31[_si]);
  }
  return s;
}
function shareBuildLink(){
  var href = window.location.href.split("#")[0].split("?")[0];
  return href + "?waeq=" + shareStateString();
}
function waeqApplyFromUrl(){
  var m = window.location.search.match(/[?&]waeq=([^&#]*)/);
  if (!m) return false;
  var s = null;
  try { s = shareParseState(m[1]); } catch (e) { s = null; }
  if (!s){
    var el0 = _shareMsgEl;
    if (el0) el0.textContent = "Link chia sẻ không hợp lệ — đã khôi phục từ bản lưu localStorage (nếu có).";
    return false;
  }
  try {
    var flag = null;
    try { flag = window.localStorage.getItem("webAutoEq.autoMode.v1"); } catch (e) {}
    s.autoMode = (flag !== "0");
  } catch (e) {}
  var ok = false;
  try { ok = autoApplySnapshot(s); } catch (e) { ok = false; }
  if (!ok) return false;
  SHARE.appliedFromUrl = true;
  var info = $("autoSavedInfo");
  if (info) info.textContent = "đã khôi phục từ link chia sẻ (?waeq) — bản lưu localStorage không ghi đè lên trạng thái này khi mở trang";
  var el = _shareMsgEl;
  if (el) el.textContent = "Đã khôi phục trạng thái từ link chia sẻ (?waeq). Link này chỉ mang trạng thái EQ chính (tai nghe, target, tilt/bass/ear, band 10/20/31, mode, pre-amp, limiter, âm lượng, loudness); notch/crossfeed/Dynamic EQ và điểm chấm mù vẫn lấy theo máy này, không nằm trong link.";
  return true;
}
function shareBuild(){
  var link = shareBuildLink();
  SHARE.link = link; SHARE.built = true;
  var inp = _shareLinkEl;
  if (inp) inp.value = link;
  var qr = null;
  try { qr = qrEncode(link); } catch (e) { qr = null; }
  var cv = _shareQrEl;
  if (qr && cv) qrDrawQr(cv, qr);
  var msg = _shareMsgEl;
  if (msg){
    if (qr) msg.textContent = "Link đã tạo (" + link.length + " ký tự) · mã QR version " + qr.version + " (" + qr.size + "x" + qr.size + " module, EC level L, mask " + qr.mask + ") — quét mã để mở đúng link này. Lưu ý: link trỏ tới file HTML này (đường dẫn hiện tại của trình duyệt); người nhận cần có cùng file mới mở được trạng thái.";
    else msg.textContent = "Link đã tạo (" + link.length + " ký tự) nhưng quá dài cho mã QR (tối đa version 40, EC level L) — vẫn dùng được nút sao chép link. Rút ngắn bằng cách đặt file ở đường dẫn ngắn hơn.";
  }
}
function shareCopy(){
  if (!SHARE.link) shareBuild();
  var inp = _shareLinkEl;
  function done(ok){
    var msg = _shareMsgEl;
    if (msg) msg.textContent = ok ? "Đã sao chép link vào clipboard." : "Không sao chép tự động được — hãy bôi đen link ở ô trên và sao chép thủ công (Ctrl+C).";
  }
  try {
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(SHARE.link).then(function(){ done(true); }, function(){ done(false); });
      return;
    }
  } catch (e) {}
  try {
    if (inp){ inp.focus(); inp.select(); done(document.execCommand("copy")); }
    else done(false);
  } catch (e) { done(false); }
}
function shareRefreshIfBuilt(){ if (SHARE.built){ try { shareBuild(); } catch (e) {} } }

var QR_EC_L = [7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30];
var QR_BLK_L = [1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25];
var QR_TOT = [26, 44, 70, 100, 134, 172, 196, 242, 292, 346, 404, 466, 532, 581, 655, 733, 815, 901, 991, 1085, 1156, 1258, 1364, 1474, 1588, 1706, 1828, 1921, 2051, 2185, 2323, 2465, 2611, 2761, 2876, 3034, 3196, 3362, 3532, 3706];
var QR_ALIGN = [[], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50], [6, 30, 54], [6, 32, 58], [6, 34, 62], [6, 26, 46, 66], [6, 26, 48, 70], [6, 26, 50, 74], [6, 30, 54, 78], [6, 30, 56, 82], [6, 30, 58, 86], [6, 34, 62, 90], [6, 28, 50, 72, 94], [6, 26, 50, 74, 98], [6, 30, 54, 78, 102], [6, 28, 54, 80, 106], [6, 32, 58, 84, 110], [6, 30, 58, 86, 114], [6, 34, 62, 90, 118], [6, 26, 50, 74, 98, 122], [6, 30, 54, 78, 102, 126], [6, 26, 52, 78, 104, 130], [6, 30, 56, 82, 108, 134], [6, 34, 60, 86, 112, 138], [6, 30, 58, 86, 114, 142], [6, 34, 62, 90, 118, 146], [6, 30, 54, 78, 102, 126, 150], [6, 24, 50, 76, 102, 128, 154], [6, 28, 54, 80, 106, 132, 158], [6, 32, 58, 84, 110, 136, 162], [6, 26, 54, 82, 110, 138, 166], [6, 30, 58, 86, 114, 142, 170]];
var QR_REM = [0, 7, 7, 7, 7, 7, 0, 0, 0, 0, 0, 0, 0, 3, 3, 3, 3, 3, 3, 3, 0, 0, 0, 0, 0, 0, 0, 3, 3, 3, 3, 3, 3, 3, 0, 0, 0, 0, 0, 0];
var QR_GEXP = [], QR_GLOG = [];
(function qrInitGf(){
  var x = 1, i;
  for (i = 0; i < 255; i++){ QR_GEXP[i] = x; QR_GLOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11D; }
  for (i = 255; i < 512; i++) QR_GEXP[i] = QR_GEXP[i - 255];
})();
function qrGfMul(a, b){ if (typeof a !== "number" || typeof b !== "number" || a !== (a | 0) || b !== (b | 0) || a < 0 || a > 255 || b < 0 || b > 255) return 0; if (a === 0 || b === 0) return 0; return QR_GEXP[QR_GLOG[a] + QR_GLOG[b]]; }
var _qrDivCache = [];
function qrRsDivisor(deg){

  var _cacheable = (deg === (deg | 0) && deg >= 0 && deg <= 255);
  if (_cacheable && _qrDivCache[deg]) return _qrDivCache[deg];
  var g = [1], i, k, a, nxt;
  for (i = 0; i < deg; i++){
    a = QR_GEXP[i];
    nxt = new Array(g.length + 1);
    nxt[0] = g[0];
    for (k = 1; k < g.length; k++) nxt[k] = g[k] ^ qrGfMul(g[k - 1], a);
    nxt[g.length] = qrGfMul(g[g.length - 1], a);
    g = nxt;
  }
  if (_cacheable) _qrDivCache[deg] = g;
  return g;
}
function qrRsRemainder(data, deg){
  var gen = qrRsDivisor(deg), res = data.slice(), i, j, coef, _lc, _g;

  var _gl = gen.length, _dl = data.length, _lg = new Array(_gl);
  for (j = 1; j < _gl; j++){ _g = gen[j]; _lg[j] = _g !== 0 ? QR_GLOG[_g] : -1; }
  for (i = 0; i < deg; i++) res.push(0);
  for (i = 0; i < _dl; i++){
    coef = res[i];
    if (coef !== 0){
      _lc = QR_GLOG[coef];
      for (j = 1; j < _gl; j++){ _g = _lg[j]; if (_g >= 0) res[i + j] ^= QR_GEXP[_g + _lc]; }
    }
  }
  return res.slice(data.length);
}
function qrFormatBits(mask){
  if (typeof mask !== "number" || mask < 0 || mask > 7 || mask !== (mask | 0)) return NaN;
  var data = (1 << 3) | mask, rem = data << 10, gen = 0x537, i;
  for (i = 14; i >= 10; i--){ if ((rem >> i) & 1) rem ^= (gen << (i - 10)); }
  return ((data << 10) | rem) ^ 0x5412;
}
function qrVersionBits(v){
  if (typeof v !== "number" || v < 7 || v > 40 || v !== (v | 0)) return NaN;
  var rem = v << 12, gen = 0x1F25, i;
  for (i = 17; i >= 12; i--){ if ((rem >> i) & 1) rem ^= (gen << (i - 12)); }
  return (v << 12) | rem;
}

function qrMaskBit(mask, r, c){
  if (typeof mask !== "number" || typeof r !== "number" || typeof c !== "number" || !(mask >= 0 && mask <= 7) || Math.floor(mask) !== mask || !isFinite(r) || !isFinite(c) || r < 0 || c < 0 || Math.floor(r) !== r || Math.floor(c) !== c) return false;
  if (r >= 0 && c >= 0 && r === (r | 0) && c === (c | 0)){
    if (mask === 0) return ((r + c) & 1) === 0;
    if (mask === 1) return (r & 1) === 0;
    if (mask === 2) return c % 3 === 0;
    if (mask === 3) return (r + c) % 3 === 0;
    if (mask === 4) return (((r >> 1) + ((c / 3) | 0)) & 1) === 0;
    var _rc = r * c;
    if (mask === 5) return (_rc & 1) + _rc % 3 === 0;
    if (mask === 6) return (((_rc & 1) + _rc % 3) & 1) === 0;
    return (((r + c) & 1) + _rc % 3) % 2 === 0;
  }
  if (mask === 0) return (r + c) % 2 === 0;
  if (mask === 1) return r % 2 === 0;
  if (mask === 2) return c % 3 === 0;
  if (mask === 3) return (r + c) % 3 === 0;
  if (mask === 4) return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
  if (mask === 5) return (r * c) % 2 + (r * c) % 3 === 0;
  if (mask === 6) return ((r * c) % 2 + (r * c) % 3) % 2 === 0;
  return ((r + c) % 2 + (r * c) % 3) % 2 === 0;
}
function qrPenalty(M){
  var size = M.length, pen = 0, y, x, run, col, k, i, j, dark = 0, total = size * size;
  function runScore(arr){
    var s = 0, cur = arr[0], len = 1, t;
    for (t = 1; t < arr.length; t++){
      if (arr[t] === cur) len++;
      else { if (len >= 5) s += 3 + (len - 5); cur = arr[t]; len = 1; }
    }
    if (len >= 5) s += 3 + (len - 5);
    return s;
  }
  function finderLike(arr){
    var s = 0, t, _bits = 0, _v;
    for (t = 0; t < arr.length; t++){
      _v = arr[t];
      if (_v !== 0 && _v !== 1) break;
      _bits = ((_bits << 1) | _v) & 2047;
      if (t >= 10 && (_bits === 1488 || _bits === 93)) s += 40;
    }
    if (t >= arr.length) return s;
    s = 0;
    for (t = 0; t + 11 <= arr.length; t++){
      var seg = arr.slice(t, t + 11).join("");
      if (seg === "10111010000" || seg === "00001011101") s += 40;
    }
    return s;
  }

  var _sq = size >= 65;
  if (_sq){ for (y = 0; y < size; y++){ if (!M[y] || M[y].length !== size){ _sq = false; break; } } }
  if (_sq){
    for (y = 0; y < size; y++){
      var _row = M[y], _nxt = y + 1 < size ? M[y + 1] : null;
      var _fcur = _row[0], _flen = 1, _fbits = 0, _fbad = false, _ffs = 0;
      for (x = 0; x < size; x++){
        var _fv = _row[x];
        if (x > 0){
          if (_fv === _fcur) _flen++;
          else { if (_flen >= 5) pen += 3 + (_flen - 5); _fcur = _fv; _flen = 1; }
        }
        if (!_fbad){
          if (_fv !== 0 && _fv !== 1) _fbad = true;
          else { _fbits = ((_fbits << 1) | _fv) & 2047; if (x >= 10 && (_fbits === 1488 || _fbits === 93)) _ffs += 40; }
        }
        if (_nxt !== null && x + 1 < size && _fv === _row[x + 1] && _fv === _nxt[x] && _fv === _nxt[x + 1]) pen += 3;
      }
      if (_flen >= 5) pen += 3 + (_flen - 5);
      pen += _fbad ? finderLike(_row) : _ffs;
    }
  } else {
    for (y = 0; y < size; y++) pen += runScore(M[y]);
    for (y = 0; y < size - 1; y++){ var _qr0 = M[y], _qr1 = M[y + 1];
      for (x = 0; x < size - 1; x++){ var _qc = _qr0[x];
        if (_qc === _qr0[x + 1] && _qc === _qr1[x] && _qc === _qr1[x + 1]) pen += 3; } }
    for (y = 0; y < size; y++) pen += finderLike(M[y]);
  }
  for (x = 0; x < size; x++){
    var _cur = M[0][x], _len = 1, _bits = 0, _bad = false, _fs = 0, _v0 = _cur;
    if (_v0 === 1) dark++;
    if (_v0 === 0 || _v0 === 1) _bits = _v0; else _bad = true;
    for (y = 1; y < size; y++){
      var _v = M[y][x];
      if (_v === 1) dark++;
      if (_v === _cur) _len++;
      else { if (_len >= 5) pen += 3 + (_len - 5); _cur = _v; _len = 1; }
      if (!_bad){
        if (_v !== 0 && _v !== 1) _bad = true;
        else { _bits = ((_bits << 1) | _v) & 2047; if (y >= 10 && (_bits === 1488 || _bits === 93)) _fs += 40; }
      }
    }
    if (_len >= 5) pen += 3 + (_len - 5);
    if (_bad){
      col = [];
      for (y = 0; y < size; y++) col.push(M[y][x]);
      pen += finderLike(col);
    } else pen += _fs;
  }
  k = Math.ceil(Math.abs(dark * 20 - total * 10) / total) - 1;
  if (k < 0) k = 0;
  pen += k * 10;
  return pen;
}
function qrEncode(text){
  var utf = unescape(encodeURIComponent(text)), bytes = new Array(utf.length), i;
  for (i = 0; i < utf.length; i++) bytes[i] = utf.charCodeAt(i);
  var ver = 0, dc = 0, ec = 0, blk = 0, v;
  for (v = 1; v <= 40; v++){
    var ecc = QR_EC_L[v - 1], nb = QR_BLK_L[v - 1];
    var d = QR_TOT[v - 1] - nb * ecc;
    var cb = (v <= 9) ? 8 : 16;
    if (4 + cb + 8 * bytes.length <= d * 8){ ver = v; dc = d; ec = ecc; blk = nb; break; }
  }
  if (!ver) return null;

  var size = 17 + 4 * ver, _rawBits = 4 + ((ver <= 9) ? 8 : 16) + 8 * bytes.length;
  var cap = dc * 8, term = Math.min(4, cap - _rawBits), t;
  var bits = new Array(Math.ceil((_rawBits + term) / 8) * 8), _bp = 0;
  function pushBits(val, len){ var t; for (t = len - 1; t >= 0; t--) bits[_bp++] = (val >> t) & 1; }
  pushBits(4, 4);
  pushBits(bytes.length, (ver <= 9) ? 8 : 16);
  for (i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);
  while (_bp < bits.length) bits[_bp++] = 0;
  var dataCw = new Array(dc), _dcN = 0, k, j, w;
  for (k = 0; k < bits.length; k += 8){
    w = 0;
    for (j = 0; j < 8; j++) w = (w << 1) | bits[k + j];
    dataCw[_dcN++] = w;
  }
  var pad = [0xEC, 0x11], pi = 0;
  while (_dcN < dc){ dataCw[_dcN++] = pad[pi % 2]; pi++; }
  var shortLen = Math.floor(dc / blk), numLong = dc % blk, blocks = new Array(blk), off = 0, bi, len;
  for (bi = 0; bi < blk; bi++){
    len = shortLen + (bi >= blk - numLong ? 1 : 0);
    blocks[bi] = dataCw.slice(off, off + len);
    off += len;
  }
  var ecBlocks = new Array(blk);
  for (bi = 0; bi < blk; bi++) ecBlocks[bi] = qrRsRemainder(blocks[bi], ec);
  var finalCw = new Array(dc + blk * ec), _fcN = 0, ci, bj;
  for (ci = 0; ci < shortLen + 1; ci++)
    for (bj = 0; bj < blocks.length; bj++)
      if (ci < blocks[bj].length) finalCw[_fcN++] = blocks[bj][ci];
  for (var ei = 0; ei < ec; ei++)
    for (bj = 0; bj < ecBlocks.length; bj++) finalCw[_fcN++] = ecBlocks[bj][ei];
  var finalBits = new Array(finalCw.length * 8), _fb = 0;
  for (i = 0; i < finalCw.length; i++) for (j = 7; j >= 0; j--) finalBits[_fb++] = (finalCw[i] >> j) & 1;

  var M = new Array(size), F = new Array(size), y, x;
  for (y = 0; y < size; y++){
    var _mr = new Array(size), _fr = new Array(size);
    M[y] = _mr; F[y] = _fr;
    for (x = 0; x < size; x++){ _mr[x] = 0; _fr[x] = false; }
  }
  function setFn(xx, yy, val){
    if (xx >= 0 && xx < size && yy >= 0 && yy < size){ M[yy][xx] = val; F[yy][xx] = true; }
  }
  function finderAt(cx, cy){
    var dy, dx, d;
    for (dy = -4; dy <= 4; dy++) for (dx = -4; dx <= 4; dx++){
      if (Math.abs(dx) <= 3 && Math.abs(dy) <= 3){
        d = Math.max(Math.abs(dx), Math.abs(dy));
        setFn(cx + dx, cy + dy, (d === 2) ? 0 : 1);
      } else if (Math.max(Math.abs(dx), Math.abs(dy)) === 4){
        setFn(cx + dx, cy + dy, 0);
      }
    }
  }
  finderAt(3, 3);
  finderAt(size - 4, 3);
  finderAt(3, size - 4);
  for (x = 8; x <= size - 9; x++){ setFn(x, 6, (x % 2 === 0) ? 1 : 0); setFn(6, x, (x % 2 === 0) ? 1 : 0); }
  var aligns = QR_ALIGN[ver - 1], ai, aj;
  for (ai = 0; ai < aligns.length; ai++) for (aj = 0; aj < aligns.length; aj++){
    var ax = aligns[ai], ay = aligns[aj];
    if ((ax === 6 && ay === 6) || (ax === 6 && ay === size - 7) || (ax === size - 7 && ay === 6)) continue;
    var ddy, ddx, dd;
    for (ddy = -2; ddy <= 2; ddy++) for (ddx = -2; ddx <= 2; ddx++){
      dd = Math.max(Math.abs(ddx), Math.abs(ddy));
      setFn(ax + ddx, ay + ddy, (dd === 1) ? 0 : 1);
    }
  }
  setFn(8, size - 8, 1);
  function markFormat(){
    var ii;
    for (ii = 0; ii <= 5; ii++) setFn(8, ii, 0);
    setFn(8, 7, 0); setFn(8, 8, 0); setFn(7, 8, 0);
    for (ii = 9; ii < 15; ii++) setFn(14 - ii, 8, 0);
    for (ii = 0; ii < 8; ii++) setFn(size - 1 - ii, 8, 0);
    for (ii = 8; ii < 15; ii++) setFn(8, size - 15 + ii, 0);
  }
  markFormat();
  if (ver >= 7){
    for (i = 0; i < 18; i++){
      var a = size - 11 + (i % 3), b = Math.floor(i / 3);
      setFn(a, b, 0); setFn(b, a, 0);
    }
  }
  var bitIdx = 0, right, vert, jj, xx, yy, upward;
  for (right = size - 1; right >= 1; right -= 2){
    if (right === 6) right = 5;
    for (vert = 0; vert < size; vert++){
      for (jj = 0; jj < 2; jj++){
        xx = right - jj;
        upward = ((right + 1) & 2) === 0;
        yy = upward ? size - 1 - vert : vert;
        if (!F[yy][xx] && bitIdx < finalBits.length){
          M[yy][xx] = finalBits[bitIdx];
          bitIdx++;
        }
      }
    }
  }
  var bestMask = 0, bestPen = Infinity, mask, trial, ry, rx;
  for (mask = 0; mask < 8; mask++){
    trial = [];
    for (ry = 0; ry < size; ry++){

      var _tr = M[ry].slice(), _fr = F[ry];
      trial.push(_tr);
      for (rx = 0; rx < size; rx++)
        if (!_fr[rx] && qrMaskBit(mask, ry, rx)) _tr[rx] ^= 1;
    }
    var pen = qrPenalty(trial);
    if (pen < bestPen){ bestPen = pen; bestMask = mask; }
  }
  for (y = 0; y < size; y++){ var _mr = M[y], _fr2 = F[y]; for (x = 0; x < size; x++)
    if (!_fr2[x] && qrMaskBit(bestMask, y, x)) _mr[x] ^= 1; }
  var fb = qrFormatBits(bestMask);
  function bitAt(n){ return (fb >> n) & 1; }
  setFn(8, 0, bitAt(0)); setFn(8, 1, bitAt(1)); setFn(8, 2, bitAt(2)); setFn(8, 3, bitAt(3)); setFn(8, 4, bitAt(4)); setFn(8, 5, bitAt(5));
  setFn(8, 7, bitAt(6)); setFn(8, 8, bitAt(7)); setFn(7, 8, bitAt(8));
  for (i = 9; i < 15; i++) setFn(14 - i, 8, bitAt(i));
  for (i = 0; i < 8; i++) setFn(size - 1 - i, 8, bitAt(i));
  for (i = 8; i < 15; i++) setFn(8, size - 15 + i, bitAt(i));
  if (ver >= 7){
    var vb = qrVersionBits(ver);
    for (i = 0; i < 18; i++){
      var bit = (vb >> i) & 1;
      var aa = size - 11 + (i % 3), bb = Math.floor(i / 3);
      setFn(aa, bb, bit); setFn(bb, aa, bit);
    }
  }
  return { version: ver, size: size, mask: bestMask, modules: M };
}
function qrDrawQr(canvas, qr){
  var qz = 4, scale = Math.max(2, Math.floor(300 / (qr.size + qz * 2)));
  var px = (qr.size + qz * 2) * scale, x, y;
  canvas.width = px; canvas.height = px;
  var ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, px, px);
  ctx.fillStyle = "#000000";

  var _mods = qr.modules;
  for (y = 0; y < qr.size; y++){ var _row = _mods[y]; var _yy = (y + qz) * scale; for (x = 0; x < qr.size; x++)
    if (_row[x] === 1) ctx.fillRect((x + qz) * scale, _yy, scale, scale); }
  return px;
}
$("shareBuild").addEventListener("click", function(){ shareBuild(); });
$("shareCopy").addEventListener("click", function(){ shareCopy(); });

function irMixAlpha(v){
  var a = (typeof v === "number") ? v : 0.5;
  if (!isFinite(a)) a = 0.5;
  if (a < 0) a = 0;
  if (a > 1) a = 1;
  return a;
}
function irBuild(bandList, pre, fs, N, phase, mixA){
  var mag = new Float64Array(N), k, i;
  var irCc = dbBandCoeffs(bandList, fs);
  for (k = 0; k <= N / 2; k++){
    var f = k * fs / N, fe = Math.max(f, 10);

    mag[k] = Math.exp((dbBandDbC(irCc, fe, fs) + pre) * 0.1151292546497023);
    if (k > 0 && k < N / 2) mag[N - k] = mag[k];
  }
  var taps;
  if (phase === "lin"){
    var re = Float64Array.from(mag), im = new Float64Array(N);
    fft(re, im, true);
    taps = new Float64Array(N);
    var half = N / 2;

    var _hStep = 2 * Math.PI / (N - 1);
    if (N === Math.floor(N) && _hStep > 0 && _hStep <= 1){
      var _hc = Math.cos(_hStep), _hs = Math.sin(_hStep), _hC, _hS, _hBlk, _hEnd, _hNc;
      for (_hBlk = 0; _hBlk < N; _hBlk += 1024){
        _hC = Math.cos(_hStep * _hBlk); _hS = Math.sin(_hStep * _hBlk); _hEnd = Math.min(_hBlk + 1024, N);
        for (i = _hBlk; i < _hEnd; i++){ var idx = i >= half ? i - half : i + half; taps[i] = re[idx] * (0.5 - 0.5 * _hC); _hNc = _hC * _hc - _hS * _hs; _hS = _hS * _hc + _hC * _hs; _hC = _hNc; }
      }
    } else for (i = 0; i < N; i++){
      var idx = i >= half ? i - half : i + half;
      taps[i] = re[idx] * (0.5 - 0.5 * Math.cos(_hStep * i));
    }
  } else {
    var lr = new Float64Array(N), li = new Float64Array(N);

    if (N % 2 === 0 && N > 0){ for (i = 0; i <= N / 2; i++){ lr[i] = Math.log(Math.max(mag[i], 1e-12)); if (i > 0 && i < N / 2) lr[N - i] = lr[i]; } }
    else for (i = 0; i < N; i++) lr[i] = Math.log(Math.max(mag[i], 1e-12));
    fft(lr, li, true);
    for (i = 1; i < N / 2; i++) lr[i] *= 2;

    if (N % 2 === 0){ lr.fill(0, N / 2 + 1); i = N; } else for (i = N / 2 + 1; i < N; i++) lr[i] = 0;
    li = new Float64Array(N);
    fft(lr, li, false);
    if (phase === "mix"){

      var a = irMixAlpha(mixA);
      var D = (N - 1) / 2;
      var mr = new Float64Array(N), mi = new Float64Array(N);
      var _dRatio = D / N;
      var _phiStep = -2 * Math.PI * _dRatio;
      for (k = 0; k <= N / 2; k++){
        var phiMin = li[k];
        var phiLin = k * _phiStep;
        var phi = phiMin + a * (phiLin - phiMin);
        var mm = Math.exp(lr[k]);
        mr[k] = mm * Math.cos(phi); mi[k] = mm * Math.sin(phi);
      }
      mr[N / 2] = Math.exp(lr[N / 2]); mi[N / 2] = 0;
      for (k = 1; k < N / 2; k++){ mr[N - k] = mr[k]; mi[N - k] = -mi[k]; }
      fft(mr, mi, true);
      taps = mr;
    } else {
      var hr = new Float64Array(N), hi = new Float64Array(N);

      if (N % 2 === 0 && N > 0){
        for (i = 0; i <= N / 2; i++){ var e = Math.exp(lr[i]); hr[i] = e * Math.cos(li[i]); hi[i] = e * Math.sin(li[i]); if (i > 0 && i < N / 2){ hr[N - i] = hr[i]; hi[N - i] = -hi[i]; } }
      } else for (i = 0; i < N; i++){ var e = Math.exp(lr[i]); hr[i] = e * Math.cos(li[i]); hi[i] = e * Math.sin(li[i]); }
      fft(hr, hi, true);
      taps = hr;
    }
  }

  var pk = 0; for (i = 0; i < N; i++){ var _pa = Math.abs(taps[i]); if (_pa > pk || _pa !== _pa) pk = _pa; }
  var gainDb = 0;
  if (pk > 0.99){ var s = 0.99 / pk; for (i = 0; i < N; i++) taps[i] *= s; gainDb = 8.685889638065035 * Math.log(s); }
  return { taps: taps, peak: pk, gainDb: gainDb };
}
function irAscii(s){
  return String(s).replace(/đ/g, "d").replace(/Đ/g, "D").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^\x20-\x7E]/g, "?");
}
function irWavBlob(taps, fs, meta){
  var nCh = 2, n = taps.length, i;
  function sb(str){ var _sl = str.length, a = new Array(_sl); for (var j = 0; j < _sl; j++) a[j] = str.charCodeAt(j) & 0xFF; return a; }
  function infoChunk(id, text){
    var b = sb(irAscii(text)), sz = b.length, pad = sz % 2;
    var out = new Uint8Array(8 + sz + pad), dvv = new DataView(out.buffer);
    out.set(sb(id), 0); dvv.setUint32(4, sz, true); out.set(b, 8);
    return out;
  }
  var infos = [
    infoChunk("INAM", meta.headphone + " - " + meta.targetName + " - " + meta.phaseLabel),
    infoChunk("ICMT", "Web AutoEQ convolution IR | Headphone: " + meta.headphone + " | Rig: " + (AE_RIGLBL[meta.rig] || meta.rig) + " | Target: " + meta.targetName + " | Profile: " + meta.profile + " | Preamp: " + meta.preamp.toFixed(2) + " dB | Phase: " + meta.phaseLabel + " | " + fs + " Hz | " + n + " taps | Date: " + meta.dateISO),
    infoChunk("ISFT", "Web AutoEQ - Giai doan 5/6 (Database & Universal Export)")
  ];
  var listSize = 4; infos.forEach(function(c){ listSize += c.length; });
  var dataBytes = n * nCh * 4;
  var total = 12 + (8 + 16) + (8 + 4) + (8 + dataBytes) + (8 + listSize);
  var buf = new ArrayBuffer(total), dv = new DataView(buf), u8 = new Uint8Array(buf), off = 0;
  function wStr(s){ u8.set(sb(s), off); off += s.length; }
  function wU32(v){ dv.setUint32(off, v, true); off += 4; }
  function wU16(v){ dv.setUint16(off, v, true); off += 2; }
  wStr("RIFF"); wU32(total - 8); wStr("WAVE");
  wStr("fmt "); wU32(16); wU16(3); wU16(nCh); wU32(fs); wU32(fs * nCh * 4); wU16(nCh * 4); wU16(32);
  wStr("fact"); wU32(4); wU32(n);
  wStr("data"); wU32(dataBytes);

  if ((off & 3) === 0 && Math.floor(n) === n && n >= 0 && new Uint8Array(new Uint16Array([1]).buffer)[0] === 1){
    var _f32 = new Float32Array(buf, off, n * 2);
    for (i = 0; i < n; i++){ _f32[2 * i] = taps[i]; _f32[2 * i + 1] = taps[i]; }
    off += n * 8;
  } else {
    for (i = 0; i < n; i++){ dv.setFloat32(off, taps[i], true); off += 4; dv.setFloat32(off, taps[i], true); off += 4; }
  }
  wStr("LIST"); wU32(listSize); wStr("INFO");
  infos.forEach(function(c){ u8.set(c, off); off += c.length; });
  return new Blob([buf], { type: "audio/wav" });
}

function tpdfRng(seed){
  var s = (seed >>> 0) || 1;
  return function(){ s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
}
function tpdfNoiseLSB(rng){
  var r = (typeof rng === "function") ? rng : Math.random;
  var u1 = r(), u2 = r();
  if (typeof u1 !== "number" || !isFinite(u1)) u1 = 0.5;
  if (typeof u2 !== "number" || !isFinite(u2)) u2 = 0.5;
  var n = u1 + u2 - 1;
  if (!isFinite(n)) n = 0;
  if (n < -1) n = -1;
  if (n > 1) n = 1;
  return n;
}
function tpdfQuantize16(x, rng){
  if (typeof x !== "number" || !isFinite(x)) x = 0;
  var code = Math.round(x * 32768 + tpdfNoiseLSB(rng));
  if (code > 32767) code = 32767;
  if (code < -32768) code = -32768;
  return code;
}
function irWavBlob16(taps, fs, meta, rng){
  var nCh = 2, n = taps.length, i;
  function sb(str){ var _sl = str.length, a = new Array(_sl); for (var j = 0; j < _sl; j++) a[j] = str.charCodeAt(j) & 0xFF; return a; }
  function infoChunk(id, text){
    var b = sb(irAscii(text)), sz = b.length, pad = sz % 2;
    var out = new Uint8Array(8 + sz + pad), dvv = new DataView(out.buffer);
    out.set(sb(id), 0); dvv.setUint32(4, sz, true); out.set(b, 8);
    return out;
  }
  var infos = [
    infoChunk("INAM", meta.headphone + " - " + meta.targetName + " - " + meta.phaseLabel + " - 16-bit PCM + TPDF"),
    infoChunk("ICMT", "Web AutoEQ convolution IR | Headphone: " + meta.headphone + " | Rig: " + (AE_RIGLBL[meta.rig] || meta.rig) + " | Target: " + meta.targetName + " | Profile: " + meta.profile + " | Preamp: " + meta.preamp.toFixed(2) + " dB | Phase: " + meta.phaseLabel + " | Format: 16-bit PCM + TPDF dither | " + fs + " Hz | " + n + " taps | Date: " + meta.dateISO),
    infoChunk("ISFT", "Web AutoEQ - Giai doan 5/6 (Database & Universal Export)")
  ];
  var listSize = 4; infos.forEach(function(c){ listSize += c.length; });
  var dataBytes = n * nCh * 2;
  var total = 12 + (8 + 16) + (8 + dataBytes) + (8 + listSize);
  var buf = new ArrayBuffer(total), dv = new DataView(buf), u8 = new Uint8Array(buf), off = 0;
  function wStr(s){ u8.set(sb(s), off); off += s.length; }
  function wU32(v){ dv.setUint32(off, v, true); off += 4; }
  function wU16(v){ dv.setUint16(off, v, true); off += 2; }
  wStr("RIFF"); wU32(total - 8); wStr("WAVE");
  wStr("fmt "); wU32(16); wU16(1); wU16(nCh); wU32(fs); wU32(fs * nCh * 2); wU16(nCh * 2); wU16(16);
  wStr("data"); wU32(dataBytes);

  if ((off & 1) === 0 && Math.floor(n) === n && n >= 0 && new Uint8Array(new Uint16Array([1]).buffer)[0] === 1){
    var _i16 = new Int16Array(buf, off, n * 2);
    for (i = 0; i < n; i++){ var code = tpdfQuantize16(taps[i], rng); _i16[2 * i] = code; _i16[2 * i + 1] = code; }
    off += n * 4;
  } else {
    for (i = 0; i < n; i++){ var code = tpdfQuantize16(taps[i], rng); dv.setInt16(off, code, true); off += 2; dv.setInt16(off, code, true); off += 2; }
  }
  wStr("LIST"); wU32(listSize); wStr("INFO");
  infos.forEach(function(c){ u8.set(c, off); off += c.length; });
  return new Blob([buf], { type: "audio/wav" });
}

var _irMixEl = $("irMix"), _irMixOutEl = $("irMixOut"), _irFsEl = $("irFs"), _irTapsEl = $("irTaps");
function irMixPct(){
  var el = _irMixEl;
  var v = el ? parseFloat(el.value) : 50;
  if (!isFinite(v)) v = 50;
  if (v < 0) v = 0;
  if (v > 100) v = 100;
  return Math.round(v);
}
function irMixSync(){
  var p = irMixPct();
  var o = _irMixOutEl;
  if (o) o.textContent = p + "%" + (p === 0 ? " (= Minimum Phase)" : (p === 100 ? " (≈ Linear Phase)" : (p === 50 ? " (cân bằng)" : "")));
}

function irLatencyMs(phase, N, fs, mixPct){
  if (phase === "lin" || phase === "mix"){
    if (typeof N !== "number" || typeof fs !== "number" || !isFinite(N) || !isFinite(fs) || N <= 0 || fs <= 0 || Math.floor(N) !== N) return NaN;
    if (phase === "lin") return (N / 2 / fs) * 1000;
    return (typeof mixPct === "number") ? (irMixAlpha(mixPct / 100) * N / 2 / fs) * 1000 : NaN;
  }
  return 0;
}
function expIr(phase){
  expMetaLine();
  var src = expSource();
  if (!src){ _expMsgEl.textContent = "Chưa có nguồn band để xuất IR — hãy chạy Hardware Solver trước, hoặc đổi nguồn về “EQ hiện tại của engine”."; return; }
  var fs = parseInt(_irFsEl.value, 10), N = parseInt(_irTapsEl.value, 10);
  var meta = expMetaFor(src);
  var mixPct = irMixPct();
  meta.phaseLabel = phase === "lin" ? "Linear Phase" : (phase === "mix" ? "Mixed Phase (excess " + mixPct + "%)" : "Minimum Phase");
  var built = irBuild(src.bands, src.preamp, fs, N, phase, mixPct / 100);
  var blob = irWavBlob(built.taps, fs, meta);
  var name = expSlug(meta.headphone) + "_ir-" + (phase === "lin" ? "linear-phase" : (phase === "mix" ? "mixed-phase-a" + mixPct : "minimum-phase")) + "_" + fs + "hz_" + N + "taps.wav";
  dlBlob(name, blob);
  _expMsgEl.textContent = "Đã xuất IR " + meta.phaseLabel + ": " + name + " (" + fs.toLocaleString("vi-VN") + " Hz · " + N + " taps · 32-bit float stereo)" +
    (built.gainDb ? " · IR được hạ " + built.gainDb.toFixed(2) + " dB để đỉnh mẫu không vượt 0.99 (đáp tuyến dB dịch tương ứng)." : " · đỉnh mẫu " + built.peak.toFixed(3) + " (không cần chuẩn hoá).") +
    " · Trễ " + irLatencyMs(phase, N, fs, mixPct).toFixed(2) + " ms";
}
$("expIrMin").addEventListener("click", function(){ expIr("min"); });
$("expIrLin").addEventListener("click", function(){ expIr("lin"); });
$("expIrMix").addEventListener("click", function(){ expIr("mix"); });
if (_irMixEl){ _irMixEl.addEventListener("input", irMixSync); irMixSync(); }
function expIr16(phase){
  expMetaLine();
  var src = expSource();
  if (!src){ _expMsgEl.textContent = "Chưa có nguồn band để xuất IR — hãy chạy Hardware Solver trước, hoặc đổi nguồn về “EQ hiện tại của engine”."; return; }
  var fs = parseInt(_irFsEl.value, 10), N = parseInt(_irTapsEl.value, 10);
  var meta = expMetaFor(src);
  var mixPct = irMixPct();
  meta.phaseLabel = phase === "lin" ? "Linear Phase" : (phase === "mix" ? "Mixed Phase (excess " + mixPct + "%)" : "Minimum Phase");
  var built = irBuild(src.bands, src.preamp, fs, N, phase, mixPct / 100);
  var blob = irWavBlob16(built.taps, fs, meta);
  var name = expSlug(meta.headphone) + "_ir-" + (phase === "lin" ? "linear-phase" : (phase === "mix" ? "mixed-phase-a" + mixPct : "minimum-phase")) + "_16bit-tpdf_" + fs + "hz_" + N + "taps.wav";
  dlBlob(name, blob);
  _expMsgEl.textContent = "Đã xuất IR " + meta.phaseLabel + " 16-bit PCM + TPDF: " + name + " (" + fs.toLocaleString("vi-VN") + " Hz · " + N + " taps · 16-bit PCM stereo, dither TPDF trước lượng tử hoá)" +
    (built.gainDb ? " · IR được hạ " + built.gainDb.toFixed(2) + " dB để đỉnh mẫu không vượt 0.99 (đáp tuyến dB dịch tương ứng)." : " · đỉnh mẫu " + built.peak.toFixed(3) + " (không cần chuẩn hoá).");
}
$("expIr16Min").addEventListener("click", function(){ expIr16("min"); });
$("expIr16Lin").addEventListener("click", function(){ expIr16("lin"); });
$("expIr16Mix").addEventListener("click", function(){ expIr16("mix"); });

function expRoon(){
  expMetaLine();
  var src = expSource();
  if (!src){ _expMsgEl.textContent = "Chưa có nguồn band để xuất IR — hãy chạy Hardware Solver trước, hoặc đổi nguồn về “EQ hiện tại của engine”."; return; }
  var fs = parseInt(_irFsEl.value, 10), N = parseInt(_irTapsEl.value, 10);
  var meta = expMetaFor(src);
  meta.phaseLabel = "Minimum Phase";
  var built = irBuild(src.bands, src.preamp, fs, N, "min", 0);
  var blob = irWavBlob(built.taps, fs, meta);
  var name = expSlug(meta.headphone) + "_roon-convolution_" + fs + "hz_" + N + "taps.wav";
  dlBlob(name, blob);
  var dAb = irAbErr(src.bands, src.preamp, fs, N, "min", 0);
  _expMsgEl.textContent = "Đã xuất IR cho Roon (Convolution): " + name + " (" + fs.toLocaleString("vi-VN") + " Hz · " + N + " taps · Minimum Phase, 32-bit float stereo) — nạp file này làm Convolution filter trong Roon DSP (Roon không có định dạng preset text nhập được) · Trễ " + irLatencyMs("min", N, fs, 0).toFixed(2) + " ms" +
    " · IR≈PEQ Δ RMS " + dAb.rms.toFixed(3) + " dB / max " + dAb.max.toFixed(3) + " dB" + (dAb.max > 0.01 ? " — cảnh báo: sai số >0,01 dB, cân nhắc tăng taps / giảm fs" : "");
}
expMetaLine();

var P5_GOLDEN = [
  { type: "lowshelf", freq: 105, gain: 2.5, q: 0.707, on: true },
  { type: "peaking", freq: 250, gain: -1.5, q: 1.0, on: true },
  { type: "peaking", freq: 1000, gain: 3.0, q: 1.41, on: true },
  { type: "peaking", freq: 4000, gain: -2.0, q: 2.0, on: true },
  { type: "highshelf", freq: 10000, gain: 1.5, q: 0.707, on: true }
];
function p5Hash(s){
  if (typeof s !== "string") s = "";
  var h = 0x811c9dc5;
  for (var i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return ("0000000" + h.toString(16)).slice(-8);
}
function p5StripDate(s){ return (typeof s === "string" ? s : "").replace(/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z/g, "DATE"); }
function p5IrMaxErr(bandList, pre, fs, N, phase, mixA){
  var built = irBuild(bandList, pre, fs, N, phase, mixA);
  var taps = built.taps, L = 65536, f0 = 10, f1 = 20000, T = L / fs, K = Math.log(f1 / f0), n;
  var x = new Float64Array(L);
  var _swA = 2 * Math.PI * f0 * (T / K), _swB = K / L;
  if (_swA > 0 && _swA <= 100){
    var _swE, _swR = Math.exp(_swB), _swBlk, _swEnd;
    for (_swBlk = 0; _swBlk < L; _swBlk += 1024){
      _swE = Math.exp(_swBlk * _swB);
      _swEnd = Math.min(_swBlk + 1024, L);
      for (n = _swBlk; n < _swEnd; n++){ x[n] = Math.sin(_swA * (_swE - 1)); _swE *= _swR; }
    }
  } else {
    for (n = 0; n < L; n++){ x[n] = Math.sin(_swA * (Math.exp(n * _swB) - 1)); }
  }
  var M = 131072;
  var xr = new Float64Array(M), xi = new Float64Array(M); xr.set(x);
  var hr = new Float64Array(M), hi = new Float64Array(M);
  if (taps.length === N && N <= M) hr.set(taps); else for (n = 0; n < N; n++) hr[n] = taps[n];
  fft(xr, xi, false); fft(hr, hi, false);
  var maxE = 0;
  var p5Cc = dbBandCoeffs(bandList, fs);
  AE.freqs.forEach(function(f){
    if (f < 20 || f > 16000) return;
    var k = Math.round(f * M / fs); if (k < 1 || k >= M / 2) return;
    var den = xr[k] * xr[k] + xi[k] * xi[k]; if (den < 1e-10) return;

    var _yr = xr[k] * hr[k] - xi[k] * hi[k], _yi = xr[k] * hi[k] + xi[k] * hr[k];
    var Hr = (_yr * xr[k] + _yi * xi[k]) / den, Hi = (_yi * xr[k] - _yr * xi[k]) / den;
    var magDb = 4.342944819032518 * Math.log(Hr * Hr + Hi * Hi);
    var tgt = dbBandDbC(p5Cc, f, fs) + pre + built.gainDb;
    if (Math.abs(magDb - tgt) > maxE) maxE = Math.abs(magDb - tgt);
  });
  return maxE;
}

var IRAB_M = 131072;
function irAbErr(bandList, pre, fs, N, phase, mixA){
  var built = irBuild(bandList, pre, fs, N, phase, mixA);
  var taps = built.taps;
  var hr = new Float64Array(IRAB_M), hi = new Float64Array(IRAB_M);
  if (taps.length === N && N <= IRAB_M) hr.set(taps); else for (var n = 0; n < N; n++) hr[n] = taps[n];
  fft(hr, hi, false);

  var cc = dbBandCoeffs(bandList, fs);
  var sumSq = 0, sumSq16 = 0, cnt = 0, cnt16 = 0;
  var max = 0, max16 = 0, fMax = 0, fMax16 = 0;
  AE.freqs.forEach(function(f){
    if (f < 20 || f > 20000) return;
    var x = f * IRAB_M / fs;
    var k0 = Math.floor(x), frac = x - k0;
    if (k0 < 0) k0 = 0;
    if (k0 >= IRAB_M / 2) k0 = IRAB_M / 2 - 1;

    var ir = 4.342944819032518 * Math.log(hr[k0] * hr[k0] + hi[k0] * hi[k0]) * (1 - frac) + 4.342944819032518 * Math.log(hr[k0 + 1] * hr[k0 + 1] + hi[k0 + 1] * hi[k0 + 1]) * frac;
    var peq = dbBandDbC(cc, f, fs) + pre + built.gainDb;
    var e = Math.abs(ir - peq);
    sumSq += e * e; cnt++;
    if (e > max){ max = e; fMax = f; }
    if (f <= 16000){
      sumSq16 += e * e; cnt16++;
      if (e > max16){ max16 = e; fMax16 = f; }
    }
  });
  return {
    rms: Math.sqrt(sumSq / cnt),
    max: max, fMax: +fMax.toFixed(1),
    rms16: Math.sqrt(sumSq16 / cnt16),
    max16: max16, fMax16: +fMax16.toFixed(1),
    gainDb: built.gainDb, n: cnt
  };
}

var _btnP5VerifyEl=$("btnP5Verify"),_p5V1El=$("p5V1"),_p5V1OkEl=$("p5V1Ok"),_p5V2El=$("p5V2"),_p5V2OkEl=$("p5V2Ok"),_p5V3El=$("p5V3"),_p5V3OkEl=$("p5V3Ok"),_p5V4El=$("p5V4"),_p5V4OkEl=$("p5V4Ok"),_p5V5El=$("p5V5"),_p5V5OkEl=$("p5V5Ok"),_p5V6El=$("p5V6"),_p5V6OkEl=$("p5V6Ok"),_p5V7El=$("p5V7"),_p5V7OkEl=$("p5V7Ok"),_p5V8El=$("p5V8"),_p5V8OkEl=$("p5V8Ok");
_btnP5VerifyEl.addEventListener("click", function(){
  var PASS = '<span class="pass">ĐẠT</span>', FAIL = '<span class="fail">CHƯA ĐẠT</span>';

  try {
    var pR = dbParseMeasurement(p5FixtureRew(), "fixture.txt");
    var pS = dbParseMeasurement(p5FixtureSquig(), "fixture.csv");
    var pA = dbParseMeasurement(p5FixtureAutoeq(), "fixture.csv");
    var maxD = 0;
    AE.freqs.forEach(function(f){
      if (f > 16000) return;
      var a = aeInterp(pR.points, f), b = aeInterp(pS.points, f), c = aeInterp(pA.points, f);
      maxD = Math.max(maxD, Math.abs(a - b), Math.abs(a - c), Math.abs(b - c));
    });
    var fmtOk = pR.format === "rew" && pS.format === "squiglink" && pA.format === "autoeq";
    _p5V1El.textContent = "nhận diện: " + pR.format + " / " + pS.format + " / " + pA.format + " · điểm đọc: " + pR.points.length + " / " + pS.points.length + " / " + pA.points.length + " · lệch tối đa sau resample về lưới 1/24 oct: " + maxD.toFixed(3) + " dB";
    _p5V1OkEl.innerHTML = (fmtOk && maxD <= 0.2) ? PASS : FAIL;
  } catch (e) { _p5V1El.textContent = "lỗi: " + e.message; _p5V1OkEl.innerHTML = FAIL; }

  try {
    var gsrc = { bands: P5_GOLDEN, preamp: -3.5, profile: "Golden fixture", target: "harmanOE", headphone: "Golden Fixture", rig: "711" };
    var hApo = [], hJson = [];
    [new Date("2026-01-01T00:00:00.000Z"), new Date("2026-10-25T15:04:05.000Z")].forEach(function(d){
      hApo.push(p5Hash(p5StripDate(expRender("apo", gsrc, expMetaFor(gsrc, d)))));
      hJson.push(p5Hash(p5StripDate(expRender("soundsource", gsrc, expMetaFor(gsrc, d)))));
    });
    var gOk = hApo[0] === hApo[1] && hJson[0] === hJson[1];
    _p5V2El.textContent = "APO .txt hash (trừ ngày): " + hApo[0] + " vs " + hApo[1] + " · SoundSource .json hash: " + hJson[0] + " vs " + hJson[1] + " — hai lần xuất ở hai thời điểm khác nhau cho nội dung giống hệt sau khi loại trường ngày";
    _p5V2OkEl.innerHTML = gOk ? PASS : FAIL;
  } catch (e) { _p5V2El.textContent = "lỗi: " + e.message; _p5V2OkEl.innerHTML = FAIL; }

  try {
    var prepA = aePrepare(aeSamplePoints(AE_SAMPLES[0]));
    var unc = aeCompute(prepA, "harmanOE", { tilt: 0, bass: 0, ear: 0 }, 10);
    var ew = hwErrAndWeights(prepA, "harmanOE", { tilt: 0, bass: 0, ear: 0 });
    var P = HW_PROFILES.moondropDsp;
    var sol = hwSolve(AE.freqs, ew.err, ew.W, P);
    var rmsA = aeRms(ew.err.map(function(e, i){ return e - sol.total[i]; }), AE.freqs);
    var delta = rmsA - unc.errAfter;
    var viol = hwValidate(sol.bands, P);
    var allPk = sol.bands.every(function(b){ return b.type === "peaking"; });
    _p5V3El.textContent = "Mẫu A → Moondrop DSP (" + sol.bands.length + " band, peaking-only: " + (allPk ? "đúng" : "SAI") + ") · RMS không giới hạn " + unc.errAfter.toFixed(2) + " dB → theo profile " + rmsA.toFixed(2) + " dB · delta " + (delta >= 0 ? "+" : "") + delta.toFixed(2) + " dB · vi phạm validator: " + viol.length + (viol.length ? " (" + viol[0] + ")" : "");
    _p5V3OkEl.innerHTML = (viol.length === 0 && allPk && sol.bands.length <= P.maxBands) ? PASS : FAIL;
  } catch (e) { _p5V3El.textContent = "lỗi: " + e.message; _p5V3OkEl.innerHTML = FAIL; }

  try {
    var tb = [
      { type: "lowshelf", freq: 105, gain: 3, q: 0.707, on: true },
      { type: "peaking", freq: 400, gain: -2, q: 1.0, on: true },
      { type: "peaking", freq: 3000, gain: -4, q: 1.2, on: true },
      { type: "peaking", freq: 8000, gain: 2.5, q: 2.0, on: true },
      { type: "highshelf", freq: 10000, gain: -2, q: 0.707, on: true }
    ];
    _p5V4El.textContent = "đang chập sweep & giải chập…";

    try {
      var eMin = p5IrMaxErr(tb, -2, 48000, 32768, "min");
      var eLin = p5IrMaxErr(tb, -2, 48000, 32768, "lin");
      var eMix = p5IrMaxErr(tb, -2, 48000, 32768, "mix", 0.5);
      _p5V4El.textContent = "lệch tối đa 20 Hz–16 kHz — Minimum-Phase: " + eMin.toFixed(3) + " dB · Linear-Phase: " + eLin.toFixed(3) + " dB · Mixed-Phase (α=50%): " + eMix.toFixed(3) + " dB (ESS 10 Hz–20 kHz, 65536 mẫu, giải chập bằng chia phổ FFT)";
      _p5V4OkEl.innerHTML = (eMin <= 0.5 && eLin <= 0.5 && eMix <= 0.5) ? PASS : FAIL;
    } catch (e2) { _p5V4El.textContent = "lỗi: " + e2.message; _p5V4OkEl.innerHTML = FAIL; }
  } catch (e) { _p5V4El.textContent = "lỗi: " + e.message; _p5V4OkEl.innerHTML = FAIL; }

  try {
    var v5 = dbIdbSelfCheck();
    _p5V5El.textContent = v5.text;
    _p5V5OkEl.innerHTML = v5.ok ? PASS : FAIL;
  } catch (e) { _p5V5El.textContent = "lỗi: " + e.message; _p5V5OkEl.innerHTML = FAIL; }

  try {
    var gsrc6 = { bands: P5_GOLDEN, preamp: -3.5, profile: "Golden fixture", target: "harmanOE", headphone: "Golden Fixture", rig: "711" };
    var meta6 = expMetaFor(gsrc6, new Date("2026-01-01T00:00:00.000Z"));
    var cam = expRender("camilla", gsrc6, meta6);
    var camOk = cam.indexOf("filters:") >= 0 && cam.indexOf("pipeline:") >= 0 && cam.indexOf("type: Biquad") >= 0
      && cam.indexOf("type: Peaking") >= 0 && cam.indexOf("type: Gain") >= 0 && cam.indexOf("gain: -3.50") >= 0
      && ["band_1", "band_2", "band_3", "band_4", "band_5"].every(function(nm){ return cam.indexOf(nm) >= 0; });
    var q12 = { bands: P5_GOLDEN.concat(P5_GOLDEN).concat(P5_GOLDEN).slice(0, 12), preamp: -3.5, profile: "Golden fixture", target: "harmanOE", headphone: "Golden Fixture", rig: "711" };
    var qud = expRender("qudelix", q12, meta6);
    var qudFilters = (qud.match(/^Filter /gm) || []).length;
    var qudOk = qudFilters === 10 && qud.indexOf("CANH BAO") >= 0 && qud.indexOf("Preamp: -3.50 dB") >= 0;
    meta6.phaseLabel = "Minimum Phase";
    var built6 = irBuild(gsrc6.bands, gsrc6.preamp, 48000, 4096, "min", 0);
    var blob6 = irWavBlob(built6.taps, 48000, meta6);
    var roonOk = built6.taps.length === 4096 && built6.taps.every(function(t){ return isFinite(t); })
      && blob6.type === "audio/wav" && blob6.size > 4096 * 8;
    var abGold = irAbErr(gsrc6.bands, gsrc6.preamp, 48000, 32768, "min", 0);
    var abHarsh = irAbErr([{ type: "lowshelf", freq: 31, gain: 12, q: 0.707, on: true }, { type: "peaking", freq: 1000, gain: 3, q: 1.41, on: true }], -12.5, 48000, 4096, "min", 0);
    var abOk = abGold.rms < 0.001 && abGold.max < 0.01 && abHarsh.max > 0.01;
    var ok6 = camOk && qudOk && roonOk && abOk;
    _p5V6El.textContent = "CamillaDSP: filters/pipeline/Biquad/Peaking/Gain pre-amp -3.50 dB, du 5 band (" + (camOk ? "dung" : "SAI") + ") · Qudelix 12 band -> " + qudFilters + " Filter + canh bao (" + (qudOk ? "dung" : "SAI") + ") · Roon IR: 4096 taps, finite, WAV " + blob6.size + " byte (" + (roonOk ? "dung" : "SAI") + ") · IR≈PEQ Δ: golden 32768 min RMS " + abGold.rms.toFixed(3) + " / max " + abGold.max.toFixed(3) + " dB (" + ((abGold.rms < 0.001 && abGold.max < 0.01) ? "dung" : "SAI") + ") · shelf trầm 4096 taps max " + abHarsh.max.toFixed(3) + " dB (" + (abHarsh.max > 0.01 ? "dung" : "SAI") + ")";
    _p5V6OkEl.innerHTML = ok6 ? PASS : FAIL;
  } catch (e) { _p5V6El.textContent = "lỗi: " + e.message; _p5V6OkEl.innerHTML = FAIL; }

  try {
    var gsrc7 = { bands: P5_GOLDEN, preamp: -3.5, profile: "Golden fixture", target: "harmanOE", headphone: "Golden Fixture", rig: "711" };
    var meta7 = expMetaFor(gsrc7, new Date("2026-01-01T00:00:00.000Z"));
    var ee = JSON.parse(expRender("easyeffects", gsrc7, meta7));
    var eq = ee.output["equalizer#0"];
    var eeOk = ee.output.plugins_order[0] === "equalizer#0" && eq["num-bands"] === 5 && eq["input-gain"] === -3.5
      && eq.left.band2.frequency === 1000 && eq.left.band2.gain === 3 && eq.left.band2.type === "Bell"
      && eq.left.band0.type === "Lo-shelf" && eq.right.band4.type === "Hi-shelf";
    var pq = expRender("proq", gsrc7, meta7);
    var pqOk = pq.indexOf("KHONG PHAI FILE .ffp GOC") >= 0 && pq.indexOf("Band 3: Bell, Freq 1000 Hz, Gain 3.00 dB, Q 1.41") >= 0
      && pq.indexOf("Pro-Q Output Gain: -3.50 dB") >= 0;
    var str7 = (function(){
      function bs(b){ return shareFmt(b.freq, 1) + "," + shareFmt(b.gain, 2) + "," + shareFmt(b.q, 2) + "," + shareTypeChar(b.type) + "," + (b.on !== false ? "1" : "0"); }
      function bl(l){ return l.map(bs).join(";"); }
      var b10 = P5_GOLDEN.concat(P5_GOLDEN).slice(0, 10);
      var b20 = P5_GOLDEN.concat(P5_GOLDEN).concat(P5_GOLDEN).concat(P5_GOLDEN).slice(0, 20);
      return ["1", "", "harmanOE", "0.5", "2", "0", "0", "20", "20", "iir", "auto", "0", "0", "1", "80", "0", "80", "80", bl(b10), bl(b20)].join("~");
    })();
    var back7 = shareParseState(str7);
    var urlOk = !!back7 && back7.bandCount === 20 && back7.bands20.length === 20 && back7.bands20[2].freq === 1000 && back7.bands20[2].gain === 3 && back7.aeBands === 20;
    var qr7 = qrEncode("HELLO");
    var qrOk = !!qr7 && qr7.version === 1 && qr7.size === 21 && qr7.modules[0][0] === 1 && qr7.modules[3][3] === 1 && qr7.modules[0][7] === 0;
    var ok7 = eeOk && pqOk && urlOk && qrOk;
    _p5V7El.textContent = "EasyEffects: num-bands/input-gain/Bell/Lo-shelf/Hi-shelf khớp (" + (eeOk ? "dung" : "SAI") + ") · Pro-Q: bảng band + cảnh báo không phải .ffp (" + (pqOk ? "dung" : "SAI") + ") · URL: vòng tròn compact 20 band (" + (urlOk ? "dung" : "SAI") + ") · QR: HELLO -> version 1, finder đúng (" + (qrOk ? "dung" : "SAI") + ")";
    _p5V7OkEl.innerHTML = ok7 ? PASS : FAIL;
  } catch (e) { _p5V7El.textContent = "lỗi: " + e.message; _p5V7OkEl.innerHTML = FAIL; }

  try {
    var v8 = dbExtSelfCheck();
    _p5V8El.textContent = v8.detail + " · kho trước/sau self-check: " + v8.beforePhones + "/" + v8.afterPhones + " mục";
    _p5V8OkEl.innerHTML = v8.pass ? PASS : FAIL;
  } catch (e) { _p5V8El.textContent = "lỗi: " + e.message; _p5V8OkEl.innerHTML = FAIL; }
});
