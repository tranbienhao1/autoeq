/* vong tu dong 02:32 2026-12-18 nhom D (v1052): peel diem 0 khoi 3 vong ve lai drawGraph (fill curve 881 diem + specPts 141x2) bo nhanh if moi diem, guard N>=0 cho fill (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 01:29 2026-12-18 nhom D (v1050): peel diem k=0 khoi vong curve() drawGraph, bo nhanh k===0 moi diem (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 00:12 2026-12-18 nhom D (v1045): vong pho FFT drawGraph Math.min(_fgb2[sk],_sl1) -> ternary _fb>_sl1?_sl1:_fb (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 23:25 2026-12-17 nhom D (v1042): drawGraph 5 mang dash literal [5,4]/[2,3]/[7,4]/[3,5]/[3,4] cap phat moi khung -> _dash54/_dash23/_dash74/_dash35/_dash34 dung chung (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 20:52 2026-12-17 nhom D (v1037): drawGraph setLineDash([]) cap phat mang rong moi lan (curve 6 duong/khung + FFT-off + notch) -> _emptyDash dung chung (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 18:43 2026-12-17 nhom D (v1027): hover mousemove hoist _hf=fmtFreq(f)/_hd=fmtDb(v) dung chung gtip+hoverRead thay tinh 2 lan (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 16:55 2026-12-17 nhom D (v1016): vong pho meterLoop 56 bar/khung Math.min(bin,_sl1) -> ternary bin>_sl1?_sl1:bin (bin Int32Array, _sl1 nguyen >=-1, khong NaN/-0) + Math.max(2,v*(H-8)) -> hoist _hm8=H-8 + _bh<2?2:_bh (giu NaN khi H NaN) (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 08:37 2026-12-17 nhom D (v968): syncBandUI ca 2 nhanh cache parseFloat(e.vg.value)/parseFloat(e.qs.value) theo chuoi value tren e._vgv/_vgp + e._qsv/_qsp (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 05:37 2026-12-17 nhom D (v948): meterLoop khoa gop po/tp/grDb/limiterOn bo qua dung lai 5 chuoi readout khi meter chua cap nhat (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 05:07 2026-12-17 nhom D (v944): syncBandUI ca 2 nhanh cache chuoi toFixed gain/Q tren e._gng/_gns + e._qvq/_qvs (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 04:34 2026-12-17 nhom D (v940): updateCoeffPanel chu ky chuoi noi 7 truong -> mang phang COEF_SIG so === tung truong (NaN bang NaN) (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 04:05 2026-12-17 nhom D (v936): dbBar (v+60)/63*100 + Math.max/min -> nhan hang 100/63 + clamp ternary (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 03:35 2026-12-17 nhom D (v932): updateVerify (chay moi refreshDerived/updateAll/keo band) ghi textContent/innerHTML cho 6 phan tu vResp/vRespOk/vPre/vPreOk/wasmV1/wasmV1Ok moi lan goi ke ca chuoi khong doi -> cache chuoi ghi gan nhat _uvRespT/_uvRespOkT/_uvPreT/_uvPreOkT/_uvWasmT/_uvWasmOkT, chi ghi khi chuoi doi (cung nguyen tac setTxt/meterLoop: ghi lai cung chuoi van thay nut text/lam ban layout); chi updateVerify ghi 6 phan tu nay (grep toan js/), chuoi van tinh theo thu tu cu, cache chi cap nhat sau ghi thanh cong nen thieu phan tu van nem TypeError cung diem va lan sau van thu ghi lai, nhanh wasm null khong ghi giu nguyen DOM+cache. Lab flat single-realm x2 process (hidden_files/run_20261217_0331_D/lab/lab.js, updateVerify trich verbatim orig/new): parity 4000/4000 0 bad ca hai (chuoi 1-5 lan goi, cau hinh kiem chung/last/else, thieu tung to hop 6 phan tu, wasm bat/tat/thieu/nem, r/pre bien NaN/Inf; trang thai DOM cuoi+loi+VERIFY1_LAST giong het, ghi DOM 65345->42774); bench ABBA 15 vong toan ham mock DOM median khong doi 1,181/1,182x, r doi 1,103/1,107x thang 13-14/15 (mock setter re hon ghi DOM that). aeV3 khong doi theo cau truc (updateVerify panel kiem chung ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 01:57 2026-12-17 nhom D (v916): syncBandUI ca 2 nhanh (mang that + forEach du phong) doc e.tg.getAttribute("aria-pressed") moi band moi lan updateAll -> cache e._tgp tren chinh object bandEls (cung tien le e._off/e._sel ngay duoi; chi syncBandUI ghi aria-pressed cua nut tg, buildBandStrips tao nut aria-pressed="true" va object e moi chua co _tgp nen lan sync dau ghi lai cung gia tri neu trung, cac lan sau chi ghi khi b.on doi; trang thai aria cuoi giong het). Lab flat single-realm x2 process (hidden_files/run_20261217_0154_D/lab/lab.js, segment orig/new): parity 12601/12601 chuoi goi 0 bad ca hai (n0/1/2/10/20/31, on bien true/false/1/0/null/undefined/chuoi/NaN/-0/object, aria khoi tao true/false/null/rong/undefined, doi on giua cac lan goi; getAttribute 143397->0), bench ABBA 15 vong segment trang thai on dinh median n10 1,186/1,184x, n20 1,156/1,147x, n31 1,148/1,143x thang 13-15/15 (mock getAttribute re hon DOM that nen loi ich that lon hon). aeV3 khong doi theo cau truc (syncBandUI ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 01:02 2026-12-17 nhom D (v912): buildBandStrips lay 7 phan tu con moi dai band bang 7 lan d.querySelector (vgain/gval input/qslider/qv/onoff/freq/type) sau khi vua dung d.innerHTML co dinh trong cung ham -> chi so d.children theo dung thu tu innerHTML vua dung (0 freq, 1 type, 2 vgain, 3 gval>input, 4 qrow>label>qv + qslider, 5 onoff; khong khoang trang giua cac phan tu, appendChild khong doi cay con), bo 7 truy van DOM/band moi lan dung dai (nap trang + doi so band 10/20/31), thu tu dang ky handler/bandEls.push va closure capture i/vg/gn/qs/tg giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261217_0058_D/lab/lab2.js): parity 1400/1400 0 bad ca hai (n0/1/2/10/20/31/60 x200, identity tung node + listener log, querySelector 7/band -> 0); bench ABBA 15 vong segment acquisition median n10 6,394/6,953x, n20 6,161/6,437x, n31 6,225/6,110x thang 15/15 (mock querySelector duyet cay nho, chi so segment; loi ich that la bo 7 truy van DOM/band). Ung vien bac cung luot: DB_PHONES.forEach -> for dang ky kho (parity 4056/4056 nhung bench dao chieu 0,79-0,82x sau parity/deopt, khong vung). aeV3 khong doi theo cau truc (buildBandStrips dung UI ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 00:42 2026-12-17 nhom D (v908): drawGraph gan gtx.fillStyle="#5f6a78" 20 lan/lan ve (10 tick tan + 9 tick dB + nhan dB, cung gia tri, stroke khong dung fillStyle, khong save/restore xen giua) -> gan 1 lan truoc vong tick tan, bo 19 lan gan trung; log stroke/fillText (text/x/y/fillStyle/textAlign) va trang thai canvas cuoi giong het. Lab flat single-realm x2 process (hidden_files/run_20261217_0040_D/lab/lab.js): parity 4000/4000 0 bad ca hai (W bien 0/100/333/560/800/1024/1920/NaN/Inf/am x H ngau nhien), fillStyle sets 20->1; bench ABBA 15 vong segment median n20000 1,099/1,184x, n50000 1,100/1,093x, n200000 1,178/1,132x thang 9-13/15. aeV3 khong doi theo cau truc (drawGraph ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 00:25 2026-12-17 nhom D (v904): cache aeBandTable -> _aeBandTableEl cho syncAeBandTable (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 00:09 2026-12-17 nhom D (v900): meterLoop doc sc.clientWidth 2 lan/khung (3 lan khi resize canvas pho) -> hoist W=sc.clientWidth 1 lan truoc so sanh/gan sc.width, dung lai cho clearRect/ve cot; clientWidth la layout read, gia tri khong doi giua cac lan doc trong cung khung (khong co ghi DOM xen giua), setTransform khong anh huong layout nen thu tu tuong duong, sc.width/height/W/clearRect giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261217_0007_D/lab/lab.js): parity 12960/12960 0 bad ca hai (cw/dpr/width bien NaN/Inf/am/phan so, log setTransform/clearRect + width/height Object.is), clientWidth calls 38500->12960; bench ABBA 15 vong segment mock getter median n20000 1,273/1,266x, n50000 1,217/1,325x, n200000 1,209/1,196x thang 9-13/15 (mock getter re hon layout read that nen loi ich that lon hon). aeV3 khong doi theo cau truc (meterLoop ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 21:36 2026-12-16 nhom D (v864): cache bands/bc10/bc20 -> _bandsEl/_bc10El/_bc20El truoc buildBandStrips, buildBandStrips host=_bandsEl, syncBandCountUI dung cache, dang ky click bc10/bc20 dung lai cache (bo 1 truy van/lan dung dai + 3/lan sync). bands la phan tu tinh index.html (js/05 chi appendChild cung node), bc10/bc20 vang mat nen cache null nhu truy van cu, script nap cuoi body, $ la getElementById thuan; thu tu toggle on/n20, nhanh gac if(el) va diem nem TypeError khi thieu bands giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_2133_D/lab/lab.js, segment orig/new): parity 4000/4000 0 bad ca hai (fuzz bandCount 10/20/31/0/-0/NaN/chuoi/null/undefined x mat na thieu 8 to hop 3 phan tu x chuoi 1-20 lan; $ calls 86928->12000); bench ABBA 15 vong segment mock $ median n20000 1,354/1,253x, n50000 1,307/1,280x, n200000 1,297/1,262x thang 12-14/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (buildBandStrips/syncBandCountUI UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 19:45 2026-12-16 nhom D (v844): cache 6 phan tu tinh updateVerify (vResp/vRespOk/vPre/vPreOk/wasmV1/wasmV1Ok) -> _vRespEl/_vRespOkEl/_vPreEl/_vPreOkEl/_wasmV1El/_wasmV1OkEl ngay truoc updateVerify (phan tu tinh index.html, script nap cuoi body, $ la getElementById thuan). updateVerify chay moi refreshDerived (moi updateAll/keo band) bo 4 truy van DOM/lan o nhanh panel + 2-3 o nhanh wasm. Thu tu ghi textContent/innerHTML, VERIFY1_LAST, nhanh thieu phan tu (nem TypeError cung diem, wasmV1 thieu van gac, wasmV1Ok thieu van roi catch ghi loi len wasmV1) giu nguyen. Ung vien bac cung luot: cache aeBandTable syncAeBandTable (parity 4000/4000 nhung bench mock 0,93-0,95x duong khong doi). Lab flat single-realm x2 process (hidden_files/run_20261216_1942_D/lab/lab2.js, updateVerify trich verbatim orig/new): parity 6000/6000 0 bad ca hai (fuzz cau hinh kiem chung/thua/NaN x thieu tung to hop 6 phan tu x VERIFY1_LAST x wasm bat/tat/thieu/nem; $ calls 26671->0); bench ABBA 15 vong toan ham mock $ median else n10 1,194/1,205x, else n31 1,194/1,182x, last n10 1,061/1,083x, test n10 1,125/1,151x thang 13-15/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (updateVerify panel kiem chung ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 19:19 2026-12-16 nhom D (v840): cache roonModeBtn/firLenSeg/firLenOut/btnBypass/blindInfo -> _roonModeBtnEl/_firLenSegEl/_firLenOutEl/_btnBypassEl/_blindInfoBypEl ngay truoc setRoonMode (phan tu tinh index.html, script nap cuoi body, $ la getElementById thuan). setRoonMode bo 1, click roonModeBtn bo 2, click firLenSeg bo 2, click btnBypass nhanh blind bo 1 truy van DOM/lan; thu tu ghi aria-pressed/textContent/classList.toggle/scrollIntoView, nhanh thieu phan tu (setRoonMode return, dang ky handler nem TypeError cung diem) va this-binding giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_1919_D/lab/lab.js): parity 20000/20000 0 bad ca hai (fuzz thieu tung phan tu x on bien NaN/-0/chuoi/null/object x chuoi 6 su kien roon/set/fir/bypass x blind started; $ calls 168308->100000, con lai la 5 lan cache/dang ky); benchFire ABBA 15 vong segment 3 handler median n50000 1,159/1,191x, n200000 1,148/1,210x thang 14-15/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (Roon/FIR/Bypass UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 18:08 2026-12-16 nhom D (v832): cache 5 phan tu tinh setMode -> _modeIirEl/_modeFirEl/_firCtlEl/_stModeEl/_firInfoEl (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 17:40 2026-12-16 nhom D (v828): meterLoop cache psDynLive/spec/getContext vao _els (moi khung $ 2->0, getContext 1->0) (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 17:19 2026-12-16 nhom D (v824): cache 7 phan tu tinh updateCoeffPanel -> _coefTitleEl/_hzLineEl/_cB0El/_cB1El/_cB2El/_cA1El/_cA2El (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 17:05 2026-12-16 nhom D (v820): cache 9 phan tu readout refreshDerived -> _kvMaxPosEl/_kvMaxFreqEl/_kvPreampEl/_readout1kEl/_r31El/_r250El/_r1kEl/_r4kEl/_r16kEl (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 16:41 2026-12-16 nhom D (v816): cache gtip/hoverRead -> _gtipEl/_hoverReadEl cho mousemove/mouseleave do thi (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 16:20 2026-12-16 nhom D (v812): hoist $(id) x2 -> _bc10El/_bc20El/_aeBandsEl (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 14:07 2026-12-16 nhom D (v792): dang ky preset forEach.call(querySelectorAll) -> vong for snapshot + let btn (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 12:16 2026-12-16 nhom D (v776): handler firLenSeg Array.prototype.forEach.call(children) -> vong for snapshot do dai (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 10:41 2026-12-16 nhom D (v755): syncBandUI b.gain.toFixed(1) tinh 1 lan/band thay 2 lan khi o gain-number lech (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 08:20 2026-12-16 nhom D (v727): _drawGridF/_drawGridX tien cap phat GRAPH_N+1 ghi chi so thay push (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 07:36 2026-12-16 nhom D (v721): buildBandStrips hoist fmtFreqFull(b.freq) 4 lan/band -> _ff 1 lan (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 06:59 2026-12-16 nhom D (v718): meterLoop vong pho hoist W/bars + specData.length-1 (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 19:28 2026-12-15 nhom D (v617): CV_RO callback vong for thay entries.forEach(closure) (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 18:16 2026-12-15 nhom D (v610): syncBandUI vong for thay bandEls.forEach(closure) (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 17:39 2026-12-15 nhom D (v606): btnVerify handler vong for thay bands.forEach(closure) (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 17:22 2026-12-15 nhom D (v602): preset handler vong for thay bands.forEach(closure) (js/02-ui-core.js) - chi tiet tai diem va. */
/* vong tu dong 12:58 2026-12-15 nhom D (v555): updateVerify vong for thay bands.forEach+bands.every (js/02-ui-core.js) - chi tiet tai diem va. */
/* Web AutoEQ split module: 02-ui-core.js (nguon: khoi script L4489 cua ban 1 file) */

"use strict";
/* ================================================================
   UI: band strips, đồ thị, meters, sự kiện
   (dùng lại các hàm/state đã khai báo ở khối trước)
   ================================================================ */
/* Ghi text chỉ khi thật sự đổi: ghi lại cùng một chuỗi vẫn thay nút text và
   làm bẩn layout/style của trang, buộc lần đọc kích thước canvas kế tiếp
   phải tính lại — chi phí thừa trong đường cập nhật khi kéo node. */
function setTxt(id, v){ var el = $(id); if (el.textContent !== v) el.textContent = v; }
var _preMemoSig = null;
function _preSigHit(pm, bands, fs, wf, pk){
  if (!pm || pm.length !== 1 + bands.length*5 + 3) return false;
  for (var i = 0; i < bands.length; i++){
    var b = bands[i], o = 1 + i*5, v;
    v = pm[o]; if (v !== (b.on ? 1 : 0)) return false;
    v = pm[o+1]; if (v !== b.type) return false;
    v = pm[o+2]; if (v !== b.freq && !(v !== v && b.freq !== b.freq)) return false;
    v = pm[o+3]; if (v !== b.gain && !(v !== v && b.gain !== b.gain)) return false;
    v = pm[o+4]; if (v !== b.q && !(v !== v && b.q !== b.q)) return false;
  }
  var t = 1 + bands.length*5;
  return pm[t] === fs && pm[t+1] === wf && pm[t+2] === pk;
}
function _preSigMake(bands, fs, wf, pk){
  var a = new Array(1 + bands.length*5 + 3);
  a[0] = bands.length;
  for (var i = 0; i < bands.length; i++){
    var b = bands[i], o = 1 + i*5;
    a[o] = b.on ? 1 : 0; a[o+1] = b.type; a[o+2] = b.freq; a[o+3] = b.gain; a[o+4] = b.q;
  }
  var t = 1 + bands.length*5;
  a[t] = fs; a[t+1] = wf; a[t+2] = pk;
  return a;
}
var _kvMaxPosEl = $("kvMaxPos"), _kvMaxFreqEl = $("kvMaxFreq"), _kvPreampEl = $("kvPreamp"), _readout1kEl = $("readout1k"), _r31El = $("r31"), _r250El = $("r250"), _r1kEl = $("r1k"), _r4kEl = $("r4k"), _r16kEl = $("r16k"); /* vong tu dong 17:05 2026-12-16 nhom D (v820): cache 9 phan tu tinh readout ma refreshDerived ghi moi lan goi (moi updateAll/keo node) thay 9 lan setTxt -> $(id) getElementById; phan tu tinh index.html, script nap cuoi body, $ la getElementById thuan; gia tri van tinh truoc roi moi ghi co gac textContent nhu setTxt, thieu phan tu van nem TypeError sau khi tinh gia tri do va cac ghi truoc giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_1704_D/lab/lab.js): parity 20000/20000 0 bad ca hai (fuzz gia tri trung/khac + thieu tung phan tu, $ calls 171681->0); bench ABBA 15 vong segment mock $ median n50000 1,222/1,238x, n200000 1,200/1,198x thang 13-15/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (readout UI ngoai vong lap aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
function refreshDerived(){
  /* (vòng tự động 20:54 nhóm D): memo hóa computeAutoPre theo chữ ký trạng thái — trước đây computeAutoPre (quét lưới 960 điểm + golden-section ~43 lần totalDbAt) chạy lại toàn bộ mỗi refreshDerived dù band không đổi (kéo slider pre-amp, hover/chọn band, updateAll không đổi band). Nay so sánh chữ ký dạng mảng phẳng (đúng các trường bandCoeffs đọc: on/type/freq/gain/q, + fs + khóa psycho sau khi gọi psychoCoeffs để PSY_CC.key hiện hành + cờ WASM; NaN coi bằng NaN như syncAeBandTable): trùng chữ ký thì maxPosDb/maxPosFreq giữ nguyên và chỉ cập nhật autoPreDb theo extraHeadDb hiện tại bằng đúng biểu thức cuối của computeAutoPre nên GIỐNG TỪNG BIT; đổi bất kỳ thành phần nào thì chạy computeAutoPre như cũ rồi nạp chữ ký mới. Lỗi khi so sánh/dựng chữ ký (vd band null) rơi về đường gốc. Lab (hidden_files/run_20261127_2054_D/lab/, hàm trích verbatim + harness, 2 lần bench độc lập): parity GIỐNG TỪNG BIT trên mọi kịch bản (band đổi/không đổi, fs đổi, extraHeadDb đổi, PSY đổi, WASM đổi, NaN, band null ném đúng lỗi); tốc độ paired-median xen kẽ: đường không đổi nhanh hơn rõ (~8x), đường đổi mỗi lần trung tính. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm A. --- */
  var _pk = null, _wf = 0, _sigOk = true, _hit = false;
  try {
    if (typeof psychoCoeffs === "function"){ /* (vòng tự động 14:24, hướng B — ÁP DỤNG, vá code): dùng psyCoeffsFast thay cho psychoCoeffs khi refreshDerived chỉ cần làm mới PSY_CC.key cho chữ ký pre-amp — psychoCoeffs dựng chuỗi khóa (nối chuỗi + join) mỗi lần gọi kể cả khi trúng cache PSY_CC, trong khi psyCoeffsFast so fingerprint trạng thái PSY bằng === từng trường và khôi phục đúng PSY_CC.key/v đã cache; mọi trường hợp khác rơi về psychoCoeffs gốc nguyên vẹn (kể cả NaN tự trượt fingerprint, cur chuẩn hoá, lỗi ném) nên _pk và chữ ký GIỐNG TỪNG BIT theo cấu trúc. Điểm gọi này chạy mỗi refreshDerived (mọi updateAll) và chưa được phủ bởi fingerprint 08:24/09:54/10:24/11:24 (totalDbAt/gridTotalDb/buildFirTaps/qaActiveCoeffs/pushXCoeffs). Lab Node trên hàm thật trích verbatim (hidden_files/run_20261128_1424_B/lab/, 2 lần bench độc lập): parity 685/685 kiểm tra GIỐNG TỪNG BIT (Object.is trên _pk/PSY_CC.key + deepEq trên PSY_CC.v/cur; gồm fs sweep 9 giá trị, warm-repeat, mutate cur, toggle bypass/loud/notch, cur non-array, stale-key, cực đoan NaN/±Infinity/-0/subnormal/1e308, fuzz 60); tốc độ single-realm paired-median xen kẽ 21 vòng: warm psycho-bật lần 1 19,75× thắng 21/21, lần 2 19,97× thắng 21/21 (lần chạy độc lập 2: 20,95×/21,18×); control old/old ~1,000× — tiết kiệm ~0,41 µs/lần gọi hit. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm C. */ (typeof psyCoeffsFast === "function") ? psyCoeffsFast(displayFs) : psychoCoeffs(displayFs); _pk = (typeof PSY_CC !== "undefined" && PSY_CC) ? PSY_CC.key : null; }
    _wf = (typeof WASM !== "undefined" && WASM && WASM.enabled) ? 1 : 0;
    _hit = _preSigHit(_preMemoSig, bands, displayFs, _wf, _pk);
  } catch (e) { _sigOk = false; _hit = false; }
  if (_hit){
    autoPreDb = (maxPosDb > 0) ? -(maxPosDb + 1.0 + extraHeadDb) : 0;
  } else {
    computeAutoPre(displayFs);
    if (_sigOk){ try { _preMemoSig = _preSigMake(bands, displayFs, _wf, _pk); } catch (e) {} }
  }
  var _rdT;
  _rdT = fmtDb(maxPosDb)+" dB"; if (_kvMaxPosEl.textContent !== _rdT) _kvMaxPosEl.textContent = _rdT;
  _rdT = fmtFreq(Math.round(maxPosFreq)); if (_kvMaxFreqEl.textContent !== _rdT) _kvMaxFreqEl.textContent = _rdT;
  _rdT = fmtDb(appliedPreDb())+" dB"; if (_kvPreampEl.textContent !== _rdT) _kvPreampEl.textContent = _rdT;
  var r1k = totalDbAt(1000, displayFs);
  _rdT = "tại 1 kHz: "+fmtDb(r1k)+" dB"; if (_readout1kEl.textContent !== _rdT) _readout1kEl.textContent = _rdT;
  _rdT = fmtDb(totalDbAt(31,displayFs)); if (_r31El.textContent !== _rdT) _r31El.textContent = _rdT;
  _rdT = fmtDb(totalDbAt(250,displayFs)); if (_r250El.textContent !== _rdT) _r250El.textContent = _rdT;
  _rdT = fmtDb(r1k); if (_r1kEl.textContent !== _rdT) _r1kEl.textContent = _rdT;
  _rdT = fmtDb(totalDbAt(4000,displayFs)); if (_r4kEl.textContent !== _rdT) _r4kEl.textContent = _rdT;
  _rdT = fmtDb(totalDbAt(16000,displayFs)); if (_r16kEl.textContent !== _rdT) _r16kEl.textContent = _rdT;
  updateVerify(false);
  updateCoeffPanel();
}
function updateAll(pushAudio){
  refreshDerived();
  drawGraph();
  syncBandUI();
  syncAeBandTable();
  if (pushAudio){ pushCoeffs(); pushFir(); pushConfig(); updateLatency(); }
}
/* Dong bo bang ket qua AutoEQ (aeBandTable) voi band live: bang chi duoc viet
   1 lan luc solve, nen sau khi keo node tren do thi / chinh tay band, bang van
   giu gia tri solver cu trong khi dai band + do thi da doi. Dung lai hang bang
   tu bands hien tai theo anh xa Band->Engine da luu luc solve (AE.lastIdx);
   doi so band 10<->20 (do dai khac nhau) thi dung anh xa dong nhat. Chi ghi
   DOM khi chu ky gia tri doi (keo 1 band khong viet lai ca bang moi khung hinh
   neu khong doi). Khong co ket qua solve nao (AE.lastIdx chua co) thi giu nguyen
   placeholder. */
var AE_BAND_SIG = "";
var _aeBandTableEl = $("aeBandTable"); /* vong tu dong 00:25 2026-12-17 nhom D (v904): syncAeBandTable chay moi updateAll (keo node/slider) nhung tra $("aeBandTable") getElementById moi lan, ke ca khi chu ky khong doi va return som; nay cache phan tu tinh index.html id duy nhat (script nap sau DOM, $ la getElementById thuan, chi innerHTML bi ghi lai o noi khac, phan tu khong bi thay/xoa). Thieu phan tu cache null -> nhanh !t return nhu cu. Lab flat single-realm x2 process (hidden_files/run_20261217_0024_D/lab/lab.js, ham trich verbatim orig/new): parity 4000/4000 0 bad ca hai (chuoi 3 lan goi, bang co/thieu, lastIdx null/lech do dai, band NaN/Inf/-0, so innerHTML+chu ky+loi), $ 12000->0; bench ABBA 15 vong duong nong chu ky khong doi 10 band median n20000 1,026/1,019x, n50000 1,020/1,016x, n200000 1,031/1,012x thang 10-12/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (dong bo bang UI ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* --- vòng tự động 14:24 nhóm D (bản đa file): so sánh chữ ký dạng mảng phẳng trong syncAeBandTable — ÁP DỤNG, vá code. Trước đây syncAeBandTable dựng toàn bộ HTML (fmtFreq/fmtDb/toFixed cho mọi band) rồi mới so sánh chữ ký chuỗi, nên mỗi lần updateAll đều tốn công dựng bảng dù bảng không đổi. Nay chữ ký lưu dạng mảng phẳng [n, type0,freq0,gain0,q0, ...] và so sánh từng trường (===, NaN coi bằng NaN) trước khi dựng HTML: khi không đổi return ngay, khi đổi dựng HTML đúng biểu thức gốc từng toán hạng nên DOM và số lần ghi GIỐNG TỪNG BIT với bản cũ cho mọi giá trị thực tế (kể cả NaN/±Infinity/-0: String(-0)===String(0) và -0===0, NaN được xử lý riêng). Lab (hidden_files/run_20261127_1424_D/lab/, hàm trích verbatim + harness, 2 lần bench độc lập): parity 327/327 GIỐNG TỪNG BIT (gồm đổi band/số band/lastIdx null, NaN/±Inf/-0, 300 fuzz); tốc độ paired-median xen kẽ 9 vòng × 5000 lần — lần 1 không đổi 8,69× / đổi mỗi lần 1,167× / hỗn hợp 5,29× (thắng 9/9 mọi workload), lần 2 không đổi 8,16× / đổi 1,135× (thắng 8/9) / hỗn hợp 4,65×. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm A. --- */
function syncAeBandTable(){
  var t = _aeBandTableEl;
  if (!t || !AE.lastIdx) return;
  var n = bands.length;
  var vals = AE_BAND_SIG;
  var same = vals && vals.length === 1 + n*4;
  if (same){
    for (var k=0;k<n;k++){
      var b = bands[k];
      var o = 1 + k*4;
      var v;
      v = vals[o]; if (v !== b.type && !(v !== v && b.type !== b.type)){ same = false; break; }
      v = vals[o+1]; if (v !== b.freq && !(v !== v && b.freq !== b.freq)){ same = false; break; }
      v = vals[o+2]; if (v !== b.gain && !(v !== v && b.gain !== b.gain)){ same = false; break; }
      v = vals[o+3]; if (v !== b.q && !(v !== v && b.q !== b.q)){ same = false; break; }
    }
  }
  if (same) return;
  var idx = AE.lastIdx, sameLen = (bands.length === idx.length);
  var rows = '<tr><th>Band → Engine</th><th>Loại</th><th>Fc</th><th>Gain</th><th>Q</th></tr>';
  var newVals = new Array(1 + n*4);
  newVals[0] = n;
  for (var k2=0;k2<bands.length;k2++){
    var b2 = bands[k2];
    var ek = sameLen ? idx[k2] : k2;
    /* v221 03:48 07/12/2026 (Roon Q1): Fc hiển thị Hz nguyên (fmtFreqFull), không làm tròn kHz 2 chữ số (fmtFreq) — nhập tay vào Roon không lệch; gain/Q giữ nguyên. */
    rows += "<tr><td>Band "+(k2+1)+" → #"+(ek+1)+"</td><td>"+AE_TYPLBL[b2.type]+"</td><td>"+fmtFreqFull(b2.freq)+"</td><td>"+fmtDb(b2.gain)+" dB</td><td>"+b2.q.toFixed(2)+"</td></tr>";
    var o2 = 1 + k2*4;
    newVals[o2] = b2.type; newVals[o2+1] = b2.freq; newVals[o2+2] = b2.gain; newVals[o2+3] = b2.q;
  }
  AE_BAND_SIG = newVals;
  t.innerHTML = rows;
}
/* --- Tối ưu độ mượt khi kéo slider (2026-10-31): các sự kiện "input" của
   slider gain/Q bắn ra nhiều lần trong cùng một khung hình, mỗi lần lại chạy
   toàn bộ updateAll (quét pre-amp 960 điểm + vẽ đồ thị + đồng bộ DOM + đẩy
   hệ số xuống worklet) gây giật. scheduleUpdateAll gộp mọi sự kiện trong
   cùng một khung hình thành ĐÚNG MỘT lần updateAll ở khung hình kế tiếp
   (requestAnimationFrame); giá trị band đã được ghi ngay khi kéo nên kết
   quả cuối không đổi. flushScheduleUpdateAll chạy ngay lập tức khi kết
   thúc kéo (sự kiện "change") để trạng thái chốt đúng tức thì. --- */
var _updRaf = 0, _updPush = false;
function scheduleUpdateAll(pushAudio){
  if (pushAudio) _updPush = true;
  if (_updRaf) return;
  _updRaf = requestAnimationFrame(function(){
    _updRaf = 0;
    var p = _updPush; _updPush = false;
    updateAll(p);
  });
}
function flushScheduleUpdateAll(){
  if (_updRaf){ cancelAnimationFrame(_updRaf); _updRaf = 0; }
  if (_updPush){ _updPush = false; updateAll(true); return true; }
  return false;
}
/* --- Trinh toi uu AEOPT v1 (2026-11-05), rebase len nen Pha B: gop ve target
   khi keo slider — cung mau scheduleUpdateAll; so hien tren slider van cap
   nhat ngay, gia tri cuoi cung khong doi. --- */
var _aeTgtRaf = 0;
function scheduleAeTarget(){
  if (_aeTgtRaf){
    try { if (typeof AEOPT !== "undefined" && AEOPT) AEOPT.targetSkipped++; } catch (e) {}
    return;
  }
  _aeTgtRaf = requestAnimationFrame(function(){ _aeTgtRaf = 0; aeUpdateTarget(); });
}

/* ---------------- Band strips ---------------- */
var bandEls = [];
var _bandsEl = $("bands"), _bc10El = $("bc10"), _bc20El = $("bc20"); /* vong tu dong 21:36 2026-12-16 nhom D: cache bands/bc10/bc20 tinh (xem comment dau file) */
function buildBandStrips(){
  var host = _bandsEl;
  host.innerHTML = "";
  bandEls = [];
  bands.forEach(function(b, i){
    var d = document.createElement("div");
    d.className = "band"+(i===selBand?" sel":"");
    /* (vong tu dong 07:36 2026-12-16 nhom D - AP DUNG v721): fmtFreqFull(b.freq)
       tinh 4 lan/band khi dung innerHTML dai band (div freq + 3 aria-label) ->
       _ff tinh 1 lan tai dung (bands la mang noi bo phang, b.freq khong doi trong
       luc dung chuoi, fmtFreqFull thuan Math.round(f)+" Hz nen chuoi innerHTML
       giong tung ky tu). Ung vien bac cung luot: dbParseMeasurement bo trim()
       khi hai dau dong 33-159 (parity 191093/191093 nhung toan ham 0,95-1,00x,
       sliced-string cham hon). Lab flat single-realm x2 process
       (hidden_files/run_20261216_0731_D/lab/lab2.js): parity 20000/20000 0 bad
       ca hai (fuzz n0/1/2/10/20/31, freq bien 0/-0/NaN/Inf/1e21/chuoi/null,
       type/q bien, selBand ngoai dai); bench ABBA 15 vong segment dung chuoi
       median n10 1,305/1,344x, n20 1,348/1,388x, n31 1,390/1,424x thang
       13-15/15. aeV3 khong doi theo cau truc (buildBandStrips dung UI ngoai
       duong aeSolve <=10 band; gan nhat 468/482 ms 2026-11-11). QA trinh duyet
       day du chua chay duoc tren VM. */
    var _ff = fmtFreqFull(b.freq);
    d.innerHTML =
      '<div class="freq">'+_ff+'</div>'+
      '<div class="type">'+TYPELBL[b.type]+'</div>'+
      '<input class="vgain" type="range" min="-12" max="12" step="0.1" value="0" aria-label="Gain '+_ff+'"/>'+
      '<div class="gval"><input type="number" min="-12" max="12" step="0.1" value="0" aria-label="Gain '+_ff+' (nhập số)"/><span>dB</span></div>'+
      '<div class="qrow"><label><span>Q</span><span class="qv">1.00</span></label>'+
      '<input class="qslider" type="range" min="0.4" max="8" step="0.01" value="'+b.q+'" aria-label="Q '+_ff+'"/></div>'+
      '<button class="onoff on" aria-pressed="true">BẬT</button>'+
      '<button class="dbl">nhấp đôi slider: về 0 dB</button>';
    host.appendChild(d);
    var _ch = d.children;
    var vg = _ch[2], gn = _ch[3].children[0],
        qs = _ch[4].children[1], qv = _ch[4].children[0].children[1],
        tg = _ch[5];
    vg.addEventListener("input", function(){ bands[i].gain = parseFloat(vg.value); scheduleUpdateAll(true); });
    vg.addEventListener("change", function(){ bands[i].gain = parseFloat(vg.value); if (!flushScheduleUpdateAll()) updateAll(true); });
    vg.addEventListener("dblclick", function(){ bands[i].gain = 0; updateAll(true); });
    gn.addEventListener("change", function(){
      var v = Math.max(-12, Math.min(12, parseFloat(gn.value)||0));
      bands[i].gain = v; updateAll(true);
    });
    qs.addEventListener("input", function(){ bands[i].q = parseFloat(qs.value); scheduleUpdateAll(true); });
    qs.addEventListener("change", function(){ bands[i].q = parseFloat(qs.value); if (!flushScheduleUpdateAll()) updateAll(true); });
    tg.addEventListener("click", function(ev){ ev.stopPropagation(); bands[i].on = !bands[i].on; updateAll(true); });
    d.addEventListener("click", function(){ selBand = i; updateAll(false); });
    bandEls.push({ root:d, vg:vg, gn:gn, qs:qs, qv:qv, tg:tg, fq:_ch[0], tp:_ch[1] });
  });
}
buildBandStrips();

/* ---------------- Chuyển chế độ số band: 10 <-> 20 <-> 31 ----------------
   `bands` trỏ sang bộ band của chế độ mới (bộ cũ giữ nguyên trong
   BAND_STORE), cache hệ số được xoá, dải điều khiển dựng lại đúng số band,
   rồi updateAll đẩy bộ hệ số mới xuống worklet (worklet tự đổi kích thước
   đệm theo độ dài bộ hệ số). Không đụng vào preset, slot A/B/X hay psycho —
   các cấu trúc đó áp theo chỉ số band nên vẫn hợp lệ ở cả ba chế độ.
   31band Phase 3 P3.1 — vòng tự động 18:00 2026-12-06: mở 31 (SET31 +
   BAND_STORE[31] đã có từ P2.1 v200; worklet setNb động mọi n). */
function syncBandCountUI(){
  if (_bc10El) _bc10El.classList.toggle("on", bandCount === 10);
  if (_bc20El) _bc20El.classList.toggle("on", bandCount === 20);
  _bandsEl.classList.toggle("n20", bandCount === 20);
}
function setBandCount(n){
  if (typeof LR_MODE!=="undefined" && LR_MODE!=="linked"){ if (typeof lrSetInfo==="function") lrSetInfo("Đang tách kênh L/R ở " + bandCount + " band — về Liên kết trước khi đổi số band."); return; }
  if (typeof MS_MODE!=="undefined" && MS_MODE!=="linked"){ if (typeof lrSetInfo==="function") lrSetInfo("Đang tách kênh Mid/Side ở " + bandCount + " band — về Liên kết trước khi đổi số band."); return; }
  if (n !== 10 && n !== 20 && n !== 31) return;
  if (n === bandCount){ syncBandCountUI(); return; }
  bandCount = n;
  bands = BAND_STORE[n];
  BAND_CC = [];
  GRID_TOT = {};
  if (selBand >= bands.length) selBand = bands.length - 1;
  buildBandStrips();
  syncBandCountUI();
  updateAll(true);
}
if (_bc10El) _bc10El.addEventListener("click", function(){ setBandCount(10); });
if (_bc20El) _bc20El.addEventListener("click", function(){ setBandCount(20); });
/* Ô chọn số band theo list (#aeBands) là điều khiển số band duy nhất còn lại:
   chọn >20 band thì engine chuyển sang chế độ 31 band, >10 thì 20 band,
   <=10 thì về 10 band — nếu không, solver sinh nhiều band hơn số slot
   engine sẽ ghi đè lẫn nhau.
   31band Phase 3 P3.1 — vòng tự động 18:00 2026-12-06: đi thẳng 31
   (trước đây ép về 20 vì engine chỉ có 20 slot). */
var _aeBandsEl = $("aeBands"); if (_aeBandsEl) _aeBandsEl.addEventListener("change", function(){
  var v = parseInt(_aeBandsEl.value, 10);
  if (isFinite(v)) setBandCount(v > 20 ? 31 : v > 10 ? 20 : 10);
});

function syncBandUI(){
  /* (vong tu dong 18:16 2026-12-15 nhom D - AP DUNG v610): syncBandUI bo
     bandEls.forEach(closure) -> vong for snapshot do dai khi mang that (lo thua
     bo qua nhu forEach, chi kiem `in` khi undefined, undefined tuong minh van
     nem nhu cu, thu tu doc/ghi DOM va cache e._off/e._sel giu nguyen, non-array
     giu duong forEach cu ke ca throw/custom). Lab flat single-realm x2 process
     (hidden_files/run_20261215_1811_D/lab/lab.js): parity 3004/3004 0 bad ca
     hai (fuzz 3000 n0/1/2/3/5/10/20/31/60, thua, undefined, trang thai DOM
     khop/lech, non-array/custom forEach/throw/null, band undefined); bench ABBA
     15 vong segment median n10 1,082/1,055x, n20 1,085/1,045x, n31
     1,103/1,030x, n60 1,107/1,043x thang 13-15/15. aeV3 khong doi theo cau
     truc (syncBandUI ngoai duong aeSolve <=10 band; gan nhat 468/482 ms
     2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
  if (Array.isArray(bandEls)){
    for (var _sbi = 0, _sbn = bandEls.length; _sbi < _sbn; _sbi++){
      var e = bandEls[_sbi];
      if (e === undefined && !(_sbi in bandEls)) continue;
      var i = _sbi;
    var b = bands[i];
    /* Chỉ ghi khi giá trị thật sự đổi (kéo 1 band không còn chạm vào DOM của
       9 band còn lại) — tránh làm bẩn layout/style thừa mỗi lần cập nhật. */
    var fqs = fmtFreqFull(b.freq); if (e.fq.textContent !== fqs) e.fq.textContent = fqs;
    var tps = TYPELBL[b.type]; if (e.tp.textContent !== tps) e.tp.textContent = tps;
    /* (vong tu dong 08:37 2026-12-17 nhom D - AP DUNG v968): syncBandUI ca 2
       nhanh parseFloat(e.vg.value)+parseFloat(e.qs.value) moi band moi lan
       updateAll ke ca value khong doi -> cache ket qua parse theo chuoi value
       tren chinh object bandEls e._vgv/_vgp + e._qsv/_qsp (cung tien le cache
       toFixed v944); chi dung/ghi cache khi value la chuoi (value DOM luon
       chuoi, parseFloat xac dinh theo chuoi nen ket qua giong tung bit ke ca
       NaN/-0), value phi chuoi van parseFloat truc tiep va xoa khoa cache de
       khong trung khoa cu, Symbol van nem cung loi, thu tu doc value -> so
       sanh b.gain/b.q -> gan value giu nguyen. Lab flat single-realm x2
       process (hidden_files/run_20261217_0834_D/lab/lab.js, segment
       orig/new): parity 16072/16072 0 bad ca hai (chuoi 4 buoc x4000,
       n0/1/2/10/20/31, value/gain/q bien NaN/Inf/-0/chuoi/null/undefined/
       bool/object/Symbol/BigInt, sua value/gain ngoai giua cac lan goi);
       bench ABBA 15 vong segment median khong doi n10 3,569/3,722x, n20
       3,907/3,895x, n31 3,826/3,714x thang 15/15 (chi segment 2 dong
       parseFloat, toan syncBandUI con fmtFreq/DOM nen loi ich toan ham nho
       hon). aeV3 khong doi theo cau truc (syncBandUI UI ngoai duong aeSolve
       <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay
       2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
    var _vgv = e.vg.value; if (((typeof _vgv === "string" && e._vgv === _vgv) ? e._vgp : (e._vgp = parseFloat(_vgv), e._vgv = (typeof _vgv === "string" ? _vgv : undefined), e._vgp)) !== b.gain) e.vg.value = b.gain;
    /* (vong tu dong 10:41 2026-12-16 nhom D - AP DUNG v755): syncBandUI ca 2
       nhanh (mang that + forEach du phong) b.gain.toFixed(1) tinh 2 lan/band
       khi o gain-number lech (so sanh roi gan) -> gns tinh 1 lan trong chinh
       bieu thuc so sanh, thu tu doc activeElement -> e.gn.value -> toFixed va
       short-circuit khi dang focus giu nguyen (gain khong phai so van nem cung
       loi, dang focus van khong nem). Lab flat single-realm x2 process
       (hidden_files/run_20261216_1040_D/lab/lab2.js+lab3.js): parity
       30000/30000 0 bad ca hai (fuzz n0/1/2/5/10/20/31, gain bien
       NaN/Inf/-0/1e21/chuoi/null/undefined/object/bool, activeElement ngau
       nhien); bench ABBA 15 vong segment median lech-toan-bo n10
       1,729/1,699x, n20 1,730/1,715x, n31 1,739/1,731x, lech-1-band
       1,016-1,083x, khop-toan-bo 0,988-1,017x thang 13-15/15 o lech.
       aeV3 khong doi theo cau truc (syncBandUI ngoai duong aeSolve <=10 band;
       gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc
       tren VM. */
        /* (vong tu dong 05:07 2026-12-17 nhom D - AP DUNG v944): syncBandUI ca 2
       nhanh (mang that + forEach du phong) b.gain.toFixed(1) + b.q.toFixed(2)
       tinh lai moi band moi lan updateAll ke ca khi gain/q khong doi (keo 1
       band van tinh 2*(n-1) chuoi thua) -> cache chuoi tren chinh object
       bandEls e._gng/_gns (gain->chuoi 1 thap phan) + e._qvq/_qvs (q->chuoi 2
       thap phan), cung tien le e._off/e._sel/e._tgp; chi dung cache khi khoa
       === gia tri hien tai va chuoi cache khac undefined (gain/q undefined
       lan dau khong trung cache rong), cache chi ghi sau toFixed thanh cong
       nen gain/q khong phai so van nem cung loi moi lan, NaN khong bao gio
       trung khoa nen van tinh lai nhu cu, -0/0 cung chuoi "0.0"/"0.00",
       thu tu doc activeElement -> e.gn.value -> chuoi va short-circuit khi
       dang focus giu nguyen (dang focus khong tinh/khong ghi cache gain).
       Lab flat single-realm x2 process (hidden_files/run_20261217_0502_D/
       lab/lab2.js, segment orig/new): parity 16000/16000 0 bad ca hai (chuoi
       4 buoc x4000, n0/1/2/10/20/31, gain/q bien 0/-0/NaN/Inf/1e21/chuoi/
       null/undefined/bool/object, activeElement ngau nhien, ghi de DOM
       ngoai); bench ABBA 15 vong segment median khong doi n10 4,163/3,990x,
       n20 4,570/4,407x, n31 4,837/4,360x, 1 band doi n31 4,303/4,200x, n10
       3,480/3,348x thang 15/15 (chi segment 2 dong toFixed, toan syncBandUI
       con fmtFreq/parseFloat/String nen loi ich toan ham nho hon). Ung vien
       bac cung luot: dbIdbRestorePhones nested forEach->for js/07 (parity
       3013/3013 nhung bench toan ham nhieu 0,99-1,07x dao chieu). aeV3 khong
       doi theo cau truc (syncBandUI UI ngoai duong aeSolve <=10 band), khong
       do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet
       day du chua chay duoc tren VM. */
    var gns; if (document.activeElement !== e.gn && e.gn.value !== (gns = (e._gng === b.gain && e._gns !== undefined) ? e._gns : (gns = b.gain.toFixed(1), e._gng = b.gain, e._gns = gns))) e.gn.value = gns;
    var _qsv = e.qs.value; if (((typeof _qsv === "string" && e._qsv === _qsv) ? e._qsp : (e._qsp = parseFloat(_qsv), e._qsv = (typeof _qsv === "string" ? _qsv : undefined), e._qsp)) !== b.q) e.qs.value = b.q;
    var qvs = (e._qvq === b.q && e._qvs !== undefined) ? e._qvs : (qvs = b.q.toFixed(2), e._qvq = b.q, e._qvs = qvs); if (e.qv.textContent !== qvs) e.qv.textContent = qvs;
    var tgs = b.on ? "BẬT" : "TẮT"; if (e.tg.textContent !== tgs) e.tg.textContent = tgs;
    var tgc = "onoff"+(b.on?" on":""); if (e.tg.className !== tgc) e.tg.className = tgc;
    var tgp = String(b.on); if (e._tgp !== tgp){ e.tg.setAttribute("aria-pressed", tgp); e._tgp = tgp; }
    /* (vòng tự động 16:54 nhóm D): gác classList.toggle trong syncBandUI bằng trạng thái cache theo từng phần tử band (e._off/e._sel) — toggle(token, force) với force đã đúng trạng thái hiện tại là no-op theo spec DOM (không đột biến), nên chỉ gọi khi trạng thái thật sự đổi; trạng thái class cuối giống hệt bản cũ cho mọi dãy thao tác (kiểm chứng lab: parity DOM 400/400 bước, đột biến thật 162/162, số lần gọi toggle 8000→463/555 trên 200 khung hình). Khác hướng đã bác: inline Y/bỏ specPts trong vòng phổ FFT (23:49), hoist W/bars trong meterLoop (17:54) — lượt này không đụng các hàm đó. */
    var _off = !b.on;
    if (e._off !== _off){ e.root.classList.toggle("off", _off); e._off = _off; }
    var _sel = (i===selBand);
    if (e._sel !== _sel){ e.root.classList.toggle("sel", _sel); e._sel = _sel; }
    }
  } else bandEls.forEach(function(e, i){
    var b = bands[i];
    /* Chỉ ghi khi giá trị thật sự đổi (kéo 1 band không còn chạm vào DOM của
       9 band còn lại) — tránh làm bẩn layout/style thừa mỗi lần cập nhật. */
    var fqs = fmtFreqFull(b.freq); if (e.fq.textContent !== fqs) e.fq.textContent = fqs;
    var tps = TYPELBL[b.type]; if (e.tp.textContent !== tps) e.tp.textContent = tps;
    var _vgv = e.vg.value; if (((typeof _vgv === "string" && e._vgv === _vgv) ? e._vgp : (e._vgp = parseFloat(_vgv), e._vgv = (typeof _vgv === "string" ? _vgv : undefined), e._vgp)) !== b.gain) e.vg.value = b.gain;
    var gns; if (document.activeElement !== e.gn && e.gn.value !== (gns = (e._gng === b.gain && e._gns !== undefined) ? e._gns : (gns = b.gain.toFixed(1), e._gng = b.gain, e._gns = gns))) e.gn.value = gns;
    var _qsv = e.qs.value; if (((typeof _qsv === "string" && e._qsv === _qsv) ? e._qsp : (e._qsp = parseFloat(_qsv), e._qsv = (typeof _qsv === "string" ? _qsv : undefined), e._qsp)) !== b.q) e.qs.value = b.q;
    var qvs = (e._qvq === b.q && e._qvs !== undefined) ? e._qvs : (qvs = b.q.toFixed(2), e._qvq = b.q, e._qvs = qvs); if (e.qv.textContent !== qvs) e.qv.textContent = qvs;
    var tgs = b.on ? "BẬT" : "TẮT"; if (e.tg.textContent !== tgs) e.tg.textContent = tgs;
    var tgc = "onoff"+(b.on?" on":""); if (e.tg.className !== tgc) e.tg.className = tgc;
    var tgp = String(b.on); if (e._tgp !== tgp){ e.tg.setAttribute("aria-pressed", tgp); e._tgp = tgp; }
    /* (vòng tự động 16:54 nhóm D): gác classList.toggle trong syncBandUI bằng trạng thái cache theo từng phần tử band (e._off/e._sel) — toggle(token, force) với force đã đúng trạng thái hiện tại là no-op theo spec DOM (không đột biến), nên chỉ gọi khi trạng thái thật sự đổi; trạng thái class cuối giống hệt bản cũ cho mọi dãy thao tác (kiểm chứng lab: parity DOM 400/400 bước, đột biến thật 162/162, số lần gọi toggle 8000→463/555 trên 200 khung hình). Khác hướng đã bác: inline Y/bỏ specPts trong vòng phổ FFT (23:49), hoist W/bars trong meterLoop (17:54) — lượt này không đụng các hàm đó. */
    var _off = !b.on;
    if (e._off !== _off){ e.root.classList.toggle("off", _off); e._off = _off; }
    var _sel = (i===selBand);
    if (e._sel !== _sel){ e.root.classList.toggle("sel", _sel); e._sel = _sel; }
  });
  /* Giai đoạn 4: đồng bộ panel điều khiển chính xác + Dynamic EQ theo band đang chọn */
  if (typeof syncPrecise==="function") syncPrecise();
  if (typeof refreshDynPanel==="function") refreshDynPanel();
}

/* ---------------- Coefficient panel ---------------- */
var _coefTitleEl = $("coefTitle"), _hzLineEl = $("hzLine"), _cB0El = $("cB0"), _cB1El = $("cB1"), _cB2El = $("cB2"), _cA1El = $("cA1"), _cA2El = $("cA2"); /* vong tu dong 17:19 2026-12-16 nhom D (v824): cache 7 phan tu tinh ma updateCoeffPanel ghi moi lan chu ky doi (keo/chinh band dang chon qua refreshDerived) thay 7 lan $(id) getElementById; phan tu tinh index.html, script nap cuoi body, $ la getElementById thuan; thu tu tinh bandCoeffs/ghi textContent/innerHTML va diem nem TypeError khi thieu phan tu giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_1718_D/lab/lab.js): parity 20000/20000 0 bad ca hai (fuzz bands/selBand/displayFs bien NaN/Inf/-0/chuoi/null + thieu tung phan tu + goi lap trung chu ky, $ calls 30993->0); bench ABBA 15 vong toan ham (chu ky doi moi lan) median n20000 1,067/1,075x n50000 1,077/1,077x thang 11-15/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (panel he so UI ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
var COEF_SIG = "";
function updateCoeffPanel(){
  var b = bands[selBand];
  if (!b) return; /* Pha C 2026-11-05: phong khi selBand ngoai khoang (band ngan) — truoc day b.freq nem TypeError (lab 1555) */
  /* Panel chỉ phụ thuộc (band đang chọn, tham số của nó, fs): khi chữ ký
     không đổi (kéo band khác, đổi band không chọn…) bỏ qua việc dựng lại
     innerHTML — nội dung sẽ y hệt. */
  /* (vong tu dong 04:34 2026-12-17 nhom D - AP DUNG v940): chu ky panel he so dang chuoi noi 7 truong (selBand/freq/type/gain/q/on/displayFs, ep so->chuoi moi lan refreshDerived/updateAll/keo band ke ca khi panel khong doi) -> mang phang 7 phan tu COEF_SIG so === tung truong, NaN coi bang NaN nhu chuoi "NaN" cu, -0===0 nhu "0" cu; COEF_SIG chi dung trong ham nay (grep toan js/), gia tri khoi tao "" co length 0 nen lan dau luon miss nhu cu, thu tu gan COEF_SIG truoc bandCoeffs va moi ghi DOM giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261217_0430_D/lab/lab2.js, ham trich verbatim orig/new): parity 20000/20000 0 bad ca hai (chuoi 3 lan goi, mutate freq/gain/q/on/type/displayFs giua cac lan, bien NaN/Inf/-0, selBand ngoai khoang; trang thai DOM+so lan ghi+loi giong het); bench ABBA 15 vong toan ham mock DOM median hit khong doi 18,261/21,061x, miss gain doi 1,340/1,322x, mixed 9 hit 1 miss 2,290/2,292x thang 15/15 moi o. Ung vien bac cung luot: _preSigHit hoist bands.length+o+=5 (parity 30000/30000, bench 0,97-1,03x nhieu), dbNormStr run-slice (parity 80020/80020, names 0,981/1,000x). aeV3 khong doi theo cau truc (updateCoeffPanel panel UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
  var _cs = COEF_SIG;
  if (_cs.length === 7 && _cs[0] === selBand && (_cs[1] === b.freq || (_cs[1] !== _cs[1] && b.freq !== b.freq)) && (_cs[2] === b.type || (_cs[2] !== _cs[2] && b.type !== b.type)) && (_cs[3] === b.gain || (_cs[3] !== _cs[3] && b.gain !== b.gain)) && (_cs[4] === b.q || (_cs[4] !== _cs[4] && b.q !== b.q)) && (_cs[5] === b.on || (_cs[5] !== _cs[5] && b.on !== b.on)) && (_cs[6] === displayFs || (_cs[6] !== _cs[6] && displayFs !== displayFs))) return;
  COEF_SIG = [selBand, b.freq, b.type, b.gain, b.q, b.on, displayFs];
  var c = bandCoeffs(selBand, displayFs);
  _coefTitleEl.textContent = "Band "+(selBand+1)+" · "+fmtFreq(b.freq)+" · "+TYPELBL[b.type]+" · "+fmtDb(b.gain,1)+" dB · Q "+b.q.toFixed(2);
  _hzLineEl.innerHTML = "H(z) = ( <b>"+c.b0.toFixed(6)+"</b> "+(c.b1<0?"−":"+")+" <b>"+Math.abs(c.b1).toFixed(6)+"</b>·z⁻¹ "+(c.b2<0?"−":"+")+" <b>"+Math.abs(c.b2).toFixed(6)+"</b>·z⁻² ) / ( 1 "+(c.a1<0?"−":"+")+" <b>"+Math.abs(c.a1).toFixed(6)+"</b>·z⁻¹ "+(c.a2<0?"−":"+")+" <b>"+Math.abs(c.a2).toFixed(6)+"</b>·z⁻² ) · fs = "+displayFs+" Hz";
  _cB0El.textContent = c.b0.toFixed(10);
  _cB1El.textContent = c.b1.toFixed(10);
  _cB2El.textContent = c.b2.toFixed(10);
  _cA1El.textContent = c.a1.toFixed(10);
  _cA2El.textContent = c.a2.toFixed(10);
}

/* ---------------- Verification ---------------- */
/* Kết quả lần đo kiểm chứng gần nhất được GIỮ LẠI: trước đây mỗi lần EQ rời
   cấu hình kiểm chứng, updateVerify ghi đè panel về "—" — kể cả ngay sau khi
   chạy QA xong và trạng thái được khôi phục — nên panel trông như chưa từng đo. */
var VERIFY1_LAST = null;
var _vRespEl = $("vResp"), _vRespOkEl = $("vRespOk"), _vPreEl = $("vPre"), _vPreOkEl = $("vPreOk"), _wasmV1El = $("wasmV1"), _wasmV1OkEl = $("wasmV1Ok");
var _uvRespT = null, _uvRespOkT = null, _uvPreT = null, _uvPreOkT = null, _uvWasmT = null, _uvWasmOkT = null; /* vong tu dong 03:35 nhom D: chuoi ghi gan nhat tung phan tu updateVerify (xem comment dau file) */ /* vong tu dong 19:45 nhom D: cache 6 phan tu tinh updateVerify (xem comment dau file) */
function updateVerify(fromButton){ var _uvS;
  var r = totalDbAt(1000, displayFs);
  /* Band kiểm chứng là band đang nằm đúng tại 1 kHz (chế độ 10 band: band 6;
     chế độ 20 band: band được nút kiểm chứng đặt về đúng 1 kHz). */
  /* (vong tu dong 12:58 2026-12-15 nhom D - AP DUNG v555): updateVerify bo bands.forEach + bands.every (2 closure moi lan cap nhat panel kiem chung) - mang that di vong for snapshot do dai, lo thua bo qua nhu forEach/every (chi kiem `in` khi undefined, undefined/null tuong minh van nem nhu cu), ti la band 1kHz cuoi cung nhu cu, vong kiem gain chi chay khi tien de ti/gain/q dung (short-circuit nhu && goc) va dung ngay khi gap gain khac 0 nhu every; bands khong phai mang giu duong forEach/every cu ke ca throw. Lab flat single-realm x2 process (hidden_files/run_20261215_1258_D/lab/lab.js): parity 3009/3009 0 bad ca hai (fuzz 3000 n0/1/2/5/10/20/31, thua, undefined/null, bien NaN/Inf/-0/chuoi, non-array/custom); bench ABBA 15 vong segment median n10 1,644/1,921x, n20 1,677/1,943x, n31 1,858/1,958x thang 14-15/15. aeV3 khong doi theo cau truc (updateVerify ngoai duong aeSolve <=10 band; gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
  var ti = -1;
  if (Array.isArray(bands)){
    for (var _uvI = 0, _uvN = bands.length; _uvI < _uvN; _uvI++){
      var _uvB = bands[_uvI];
      if (_uvB === undefined && !(_uvI in bands)) continue;
      if (Math.abs(_uvB.freq-1000) < 0.6) ti = _uvI;
    }
  } else bands.forEach(function(b, i){ if (Math.abs(b.freq-1000) < 0.6) ti = i; });
  var isTest = ti >= 0 && Math.abs(bands[ti].gain-6)<0.001 && Math.abs(bands[ti].q-1.41)<0.001;
  if (isTest){
    if (Array.isArray(bands)){
      for (var _uvJ = 0, _uvM = bands.length; _uvJ < _uvM; _uvJ++){
        if (_uvJ === ti) continue;
        var _uvC = bands[_uvJ];
        if (_uvC === undefined && !(_uvJ in bands)) continue;
        if (!(Math.abs(_uvC.gain) < 0.001)){ isTest = false; break; }
      }
    } else isTest = bands.every(function(b,i){ return i===ti || Math.abs(b.gain)<0.001; });
  }
  if (isTest){
    var err = Math.abs(r-6);
    VERIFY1_LAST = { resp:r, err:err, pre:autoPreDb, at:new Date() };
    _uvS = fmtDb(r)+" dB (sai số "+err.toFixed(3)+" dB)"; if (_uvS !== _uvRespT){ _vRespEl.textContent = _uvS; _uvRespT = _uvS; }
    _uvS = err<=0.1 ? '<span class="pass">ĐẠT ±0.1 dB</span>' : '<span class="fail">CHƯA ĐẠT</span>'; if (_uvS !== _uvRespOkT){ _vRespOkEl.innerHTML = _uvS; _uvRespOkT = _uvS; }
    _uvS = fmtDb(autoPreDb)+" dB"; if (_uvS !== _uvPreT){ _vPreEl.textContent = _uvS; _uvPreT = _uvS; }
    _uvS = Math.abs(autoPreDb-(-7))<=0.15 ? '<span class="pass">ĐẠT</span>' : '<span class="fail">KIỂM TRA LẠI</span>'; if (_uvS !== _uvPreOkT){ _vPreOkEl.innerHTML = _uvS; _uvPreOkT = _uvS; }
  } else if (VERIFY1_LAST){
    var L = VERIFY1_LAST;
    _uvS = "lần đo kiểm chứng gần nhất ("+L.at.toLocaleTimeString("vi-VN")+"): "+fmtDb(L.resp)+" dB (sai số "+L.err.toFixed(3)+" dB) · đáp tuyến 1 kHz hiện tại: "+fmtDb(r)+" dB"; if (_uvS !== _uvRespT){ _vRespEl.textContent = _uvS; _uvRespT = _uvS; }
    _uvS = (L.err<=0.1 ? '<span class="pass">ĐẠT ±0.1 dB</span>' : '<span class="fail">CHƯA ĐẠT</span>')+' <span style="color:var(--dim);font-weight:400">(lần đo gần nhất)</span>'; if (_uvS !== _uvRespOkT){ _vRespOkEl.innerHTML = _uvS; _uvRespOkT = _uvS; }
    _uvS = "lần đo kiểm chứng gần nhất: "+fmtDb(L.pre)+" dB · pre-amp theo đáp tuyến hiện tại: "+fmtDb(autoPreDb)+" dB"; if (_uvS !== _uvPreT){ _vPreEl.textContent = _uvS; _uvPreT = _uvS; }
    _uvS = (Math.abs(L.pre-(-7))<=0.15 ? '<span class="pass">ĐẠT</span>' : '<span class="fail">KIỂM TRA LẠI</span>')+' <span style="color:var(--dim);font-weight:400">(lần đo gần nhất)</span>'; if (_uvS !== _uvPreOkT){ _vPreOkEl.innerHTML = _uvS; _uvPreOkT = _uvS; }
  } else {
    _uvS = "chưa ở cấu hình kiểm chứng — đáp tuyến 1 kHz hiện tại: "+fmtDb(r)+" dB"; if (_uvS !== _uvRespT){ _vRespEl.textContent = _uvS; _uvRespT = _uvS; }
    if ("—" !== _uvRespOkT){ _vRespOkEl.textContent = "—"; _uvRespOkT = "—"; }
    _uvS = fmtDb(autoPreDb)+" dB (theo đáp tuyến hiện tại)"; if (_uvS !== _uvPreT){ _vPreEl.textContent = _uvS; _uvPreT = _uvS; }
    if ("—" !== _uvPreOkT){ _vPreOkEl.textContent = "—"; _uvPreOkT = "—"; }
  }
  try {
    var wc = (typeof wasmSelfCheck === "function") ? wasmSelfCheck() : null;
    if (wc && _wasmV1El){
      _uvS = wc.enabled ? ("WASM SIMD đang bật · lệch tối đa " + wc.maxDev.toFixed(5) + " dB (ngưỡng 0,05 dB)") : ("JS dự phòng (WASM không khả dụng hoặc tự kiểm không đạt: " + (wc.reason || "?") + ")"); if (_uvS !== _uvWasmT){ _wasmV1El.textContent = _uvS; _uvWasmT = _uvS; }
      _uvS = (wc.enabled && wc.maxDev <= 0.05) ? '<span class="pass">ĐẠT</span>' : (wc.enabled ? '<span class="fail">VƯỢT NGƯỠNG</span>' : '<span class="pass">DỰ PHÒNG</span>'); if (_uvS !== _uvWasmOkT){ _wasmV1OkEl.innerHTML = _uvS; _uvWasmOkT = _uvS; }
    }
  } catch (e) { if (_wasmV1El){ _uvS = "lỗi tự kiểm: " + e.message; if (_uvS !== _uvWasmT){ _wasmV1El.textContent = _uvS; _uvWasmT = _uvS; } } }
}
$("btnVerify").addEventListener("click", function(){
  var BS = bandSet(), ti = 0, bd = 1e9;
  /* (vong tu dong 17:39 2026-12-15 nhom D - AP DUNG v606): handler btnVerify bo
     bands.forEach(closure) dat lai band + tim band gan 1 kHz -> vong for snapshot
     do dai khi mang that, lo thua bo qua nhu forEach (chi kiem `in` khi undefined,
     undefined/null tuong minh van nem nhu cu, thu tu gan gain/on/freq/type/q va
     thu tu doc BS.freqs/types/defq giu nguyen, BS hong van nem cung loai loi,
     non-array giu duong forEach cu ke ca throw/custom). Lab flat single-realm
     x2 process (hidden_files/run_20261215_1737_D/lab/lab.js): parity 3008/3008
     0 bad ca hai (fuzz 3000 n0/1/2/3/5/10/20/31/60, thua lo, undefined/null, bien
     NaN/Inf/-0/1e308/subnormal/chuoi/bool, BS ngan/hong, non-array/custom forEach);
     bench ABBA 15 vong segment median n10 1,093/1,120x, n20 1,061/1,081x,
     n31 1,078/1,109x, n60 1,073/1,107x thang 12-15/15. aeV3 khong doi theo cau
     truc (handler btnVerify ngoai duong aeSolve <=10 band; gan nhat 468/482 ms
     2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
  if (Array.isArray(bands)){
    for (var i = 0, bl = bands.length; i < bl; i++){
      var b = bands[i];
      if (b === undefined && !(i in bands)) continue;
      b.gain = 0; b.on = true; b.freq = BS.freqs[i]; b.type = BS.types[i]; b.q = BS.defq[i];
      var d = Math.abs(Math.log(BS.freqs[i]/1000)); if (d < bd){ bd = d; ti = i; }
    }
  } else bands.forEach(function(b,i){
    b.gain = 0; b.on = true; b.freq = BS.freqs[i]; b.type = BS.types[i]; b.q = BS.defq[i];
    var d = Math.abs(Math.log(BS.freqs[i]/1000)); if (d < bd){ bd = d; ti = i; }
  });
  /* band gần 1 kHz nhất của bộ hiện hành được đặt về đúng 1 kHz, +6 dB, Q 1.41
     (ở chế độ 10 band đó chính là band 6 · 1 kHz như trước) */
  bands[ti].freq = 1000; bands[ti].gain = 6; bands[ti].q = 1.41;
  selBand = ti;
  updateAll(true);
  updateVerify(true);
});

/* ---------------- Mode / bypass / reset / presets ---------------- */
var _modeIirEl = $("modeIir"), _modeFirEl = $("modeFir"), _firCtlEl = $("firCtl"), _stModeEl = $("stMode"), _firInfoEl = $("firInfo"); /* vong tu dong 18:08 2026-12-16 nhom D (v832): cache 5 phan tu tinh ma setMode ghi moi lan goi (nut IIR/FIR, firLenSeg, khoi phuc snapshot/QA) thay 5 lan $(id) getElementById, handler click dung lai cache thay 2 lan truy van dang ky; phan tu tinh index.html, script nap cuoi body, $ la getElementById thuan; thu tu gan mode/ghi DOM/diem nem TypeError khi thieu phan tu va nhanh chan LR/MS giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_1808_D/lab/lab.js): parity 20000/20000 0 bad ca hai (fuzz m/firLen/displayFs bien NaN/Inf/chuoi/null/object, LR/MS split, thieu tung phan tu, $ calls 64733->0); bench ABBA 15 vong toan ham median n20000 1,780/1,979x, n50000 1,464/1,690x thang 12-15/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (setMode UI ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
function setMode(m){
  if (m==="fir" && typeof LR_MODE!=="undefined" && LR_MODE!=="linked"){ if (typeof lrSetInfo==="function") lrSetInfo("Đang tách kênh L/R — về Liên kết trước khi chuyển sang chế độ FIR (FIR dùng một bộ taps chung)."); return; }
  if (m==="fir" && typeof MS_MODE!=="undefined" && MS_MODE!=="linked"){ if (typeof lrSetInfo==="function") lrSetInfo("Đang tách kênh Mid/Side — về Liên kết trước khi chuyển sang chế độ FIR (FIR dùng một bộ taps chung)."); return; }
  mode = m;
  _modeIirEl.classList.toggle("on", m==="iir");
  _modeFirEl.classList.toggle("on", m==="fir");
  _firCtlEl.style.display = (m==="fir") ? "block" : "none";
  _stModeEl.textContent = (m==="iir") ? "Minimum Phase · IIR" : "Linear Phase · FIR";
  var gd = (firLen-1)/2;
  _firInfoEl.innerHTML = "Group delay = (N−1)/2 = <b>"+gd+" samples</b> ≈ "+(gd/displayFs*1000).toFixed(2)+" ms @ "+displayFs+" Hz — hằng số ở mọi tần số (pha tuyến tính). IR được suy ra từ đáp tuyến EQ: lấy mẫu biên độ → IFFT 4096 → cửa sổ Hann → FIR đối xứng." + " Chập bằng Partitioned FFT Convolution (Overlap-Add, block 128 mẫu, FFT 256, " + Math.ceil(firLen/128) + " partition) — chập trực tiếp chỉ là dự phòng khi quantum khác 128 mẫu.";
  pushConfig(); updateLatency(); drawGraph();
}
_modeIirEl.addEventListener("click", function(){ setMode("iir"); });
_modeFirEl.addEventListener("click", function(){ setMode("fir"); });
/* --- Chế độ Roon (v223, Roon mode Q1 — vòng tự động 03:54): toggle bật/tắt chế độ Roon.
   Trạng thái duy nhất nằm ở aria-pressed của #roonModeBtn (aeAdj đọc từ DOM
   như mọi setting khác; autoSaveState/autoApplySnapshot lưu/khôi phục qua đó).
   Không gọi autoSaveState trực tiếp — như btnLimiter/setMode, trạng thái được
   lưu qua beforeunload/visibilitychange/save sau solve (js/09-auto.js). */
var _roonModeBtnEl = $("roonModeBtn"), _firLenSegEl = $("firLenSeg"), _firLenOutEl = $("firLenOut"), _btnBypassEl = $("btnBypass"), _blindInfoBypEl = $("blindInfo"); /* vong tu dong 19:19 nhom D: cache 5 phan tu tinh cum Roon/FIR/Bypass (xem comment dau file) */
function setRoonMode(on){
  var b = _roonModeBtnEl; if (!b) return;
  b.setAttribute("aria-pressed", on ? "true" : "false");
  b.textContent = on ? "Chế độ Roon: Bật" : "Chế độ Roon: Tắt";
}
_roonModeBtnEl.addEventListener("click", function(){
  var b = _roonModeBtnEl;
  setRoonMode(b.getAttribute("aria-pressed") !== "true");
});
_firLenSegEl.addEventListener("click", function(e){
  var btn = e.target.closest("button"); if(!btn) return;
  firLen = parseInt(btn.dataset.n, 10);
  /* (vong tu dong 12:16 2026-12-16 nhom D - AP DUNG v776): handler firLenSeg bo
     Array.prototype.forEach.call(children, closure) -> vong for snapshot do dai
     tren HTMLCollection that (lo thua bo qua nhu forEach, chi kiem `in` khi
     undefined; thu tu toggle "on" tung nut giu nguyen, $("firLenSeg").children
     van doc 1 lan). Lab flat single-realm x2 process
     (hidden_files/run_20261216_1216_D/lab/lab2.js): parity 3000/3000 0 bad ca
     hai (n0/1/2/3/5/8/20, thua, btn ngoai danh sach); bench ABBA 15 vong
     segment median n3 1,877/1,878x, n5 1,773/1,732x, n8 1,685/1,644x thang
     13-15/15. Ung vien bac cung luot: dbParseMeasurement first charAt(0)+
     /[0-9]/.test(first) x2 -> charCodeAt (parity 12363/12363 nhung toan ham
     0,965-1,008x). aeV3 khong doi theo cau truc (handler chon do dai FIR ngoai
     duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh
     duyet day du chua chay duoc tren VM. */
  var _flc = _firLenSegEl.children;
  for (var _fli = 0, _fll = _flc.length; _fli < _fll; _fli++){ var _flx = _flc[_fli]; if (_flx === undefined && !(_fli in _flc)) continue; _flx.classList.toggle("on", _flx === btn); }
  _firLenOutEl.textContent = firLen+" tap";
  pushFir(); setMode("fir");
});
_btnBypassEl.addEventListener("click", function(){
  /* Pha B 2026-11-07: dong huong dan khi tu choi Bypass nam o panel cham mu
     cuoi trang (ngoai viewport khi bam Bypass o dau trang) nen cuon toi no
     (block:"nearest": khong cuon neu da thay, cuon toi thieu neu chua thay). */
  if (typeof blind !== "undefined" && blind && blind.started){ blindInfo("Đang chấm mù — bấm “Dừng / khôi phục” trước khi bật/tắt Bypass, để các mẫu không nghe giống nhau (phẳng)."); _blindInfoBypEl.scrollIntoView({block:"nearest"}); return; }
  bypass = !bypass;
  this.textContent = "Bypass: "+(bypass?"BẬT — EQ bị vòng qua":"Tắt");
  this.classList.toggle("active", bypass);
  pushConfig(); drawGraph();
});
function resetEq(){
  var BS = bandSet();
  /* (vong tu dong 16:06 2026-12-15 nhom D - AP DUNG v586): resetEq bo
     bands.forEach(closure) dat lai band ve mac dinh -> vong for snapshot do
     dai khi mang that (lo thua bo qua nhu forEach, chi kiem `in` khi
     undefined, undefined/null tuong minh van nem nhu cu), thu tu gan
     gain/q/on/freq/type va doc BS.defq/freqs/types tung phan tu giu nguyen,
     non-array giu duong forEach cu ke ca throw/custom forEach. Lab flat
     single-realm x2 process (hidden_files/run_20261215_1604_D/lab/lab.js):
     parity 3006/3006 0 bad ca hai (fuzz 3000 n0/1/2/3/5/10/20/31/60, thua,
     undefined/null, bien NaN/Inf/-0/1e308/subnormal/chuoi/bool, BS ngan,
     non-array/custom forEach/throw, BS null); bench ABBA 15 vong segment
     median n10 1,314/1,314x, n20 1,279/1,291x, n31 1,278/1,270x,
     n60 1,264/1,275x thang 14-15/15. aeV3 khong doi theo cau truc (resetEq
     ngoai duong aeSolve <=10 band; gan nhat 468/482 ms 2026-11-11). QA
     trinh duyet day du chua chay duoc tren VM. */
  if (Array.isArray(bands)){
    for (var _reI = 0, _reN = bands.length; _reI < _reN; _reI++){
      var _reB = bands[_reI];
      if (_reB === undefined && !(_reI in bands)) continue;
      _reB.gain=0; _reB.q=BS.defq[_reI]; _reB.on=true; _reB.freq=BS.freqs[_reI]; _reB.type=BS.types[_reI];
    }
  } else bands.forEach(function(b,i){ b.gain=0; b.q=BS.defq[i]; b.on=true; b.freq=BS.freqs[i]; b.type=BS.types[i]; });
  selBand=5; updateAll(true);
}
$("btnReset").addEventListener("click", resetEq);
var PRESETS = {
  flat:   [0,0,0,0,0,0,0,0,0,0],
  bass:   [5,4.5,3.5,2,0.5,0,0,0,0,0],
  vocal:  [-2,-1,0,1,2.5,3,2.5,1.5,0.5,0],
  treble: [0,0,0,0,0,0.5,1.5,3,4.5,5.5],
  loud:   [4,3,1.5,0,0,0,0,1,2.5,4]
};
/* (vong tu dong 14:07 2026-12-16 nhom D - AP DUNG v792): dang ky handler nut
   preset bo Array.prototype.forEach.call(querySelectorAll(".preset"), closure)
   -> vong for snapshot do dai tren NodeList that (lo thua bo qua nhu forEach,
   chi kiem `in` khi undefined, undefined/null tuong minh van nem nhu cu;
   `let btn` giu closure rieng tung nut nhu tham so callback cu, thu tu
   addEventListener tung nut giu nguyen, querySelectorAll van doc 1 lan).
   Ung vien bac cung luot: dbExtSeenFromPhones list.forEach->for (parity
   3008/3008 nhung bench nhieu 0,82-1,19x thang 4-13/15). Lab flat
   single-realm x2 process (hidden_files/run_20261216_1407_D/lab/lab2.js):
   parity 3003/3003 0 bad ca hai (fuzz 3000 n0/1/2/3/5/8/20, thua,
   undefined/null, handler ban ra dung dataset.p tung nut); bench ABBA 15
   vong segment mock median n5 1,343/1,409x, n8 1,302/1,311x, n20
   1,190/1,633x thang 12-14/15. aeV3 khong doi theo cau truc (dang ky preset
   luc nap trang ngoai duong aeSolve <=10 band; gan nhat 468/482 ms
   2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
var _presetBtns = document.querySelectorAll(".preset");
for (var _pri = 0, _prn = _presetBtns.length; _pri < _prn; _pri++){
  let btn = _presetBtns[_pri];
  if (btn === undefined && !(_pri in _presetBtns)) continue;
  btn.addEventListener("click", function(){
    var p = PRESETS[btn.dataset.p], BS = bandSet();
    /* preset mẫu có 10 giá trị gain: ở chế độ 20 band, 10 band đầu nhận gain
       của preset, các band còn lại giữ phẳng 0 dB */
    /* (vong tu dong 17:22 2026-12-15 nhom D - AP DUNG v602): handler preset bo bands.forEach(closure) gan gain/on/freq/type -> vong for snapshot do dai khi mang that, lo thua bo qua nhu forEach (chi kiem `in` khi undefined, undefined/null tuong minh van nem nhu cu, thu tu doc p.length/p[i]/BS.freqs/BS.types va thu tu gan giu nguyen, p/BS hong van nem cung loai loi, non-array giu duong forEach cu ke ca throw/custom). Lab flat single-realm x2 process (hidden_files/run_20261215_1723_D/lab/lab3.js): parity 3128/3128 0 bad ca hai (fuzz 3000 n0/1/2/3/5/10/20/31/60, thua, undefined/null, gain/freq bien NaN/Inf/-0/1e308/subnormal/chuoi/bool, p/BS ngan/hong, non-array/custom forEach); bench ABBA 15 vong segment median n10 1,217/1,171x, n20 1,282/1,279x, n31 1,176/1,248x, n60 1,229/1,180x thang 12-15/15. Ung vien bac cung luot: trial clone StreamMagic bands.map->for (js/07, guard 0,85-0,96x, plain 0,99-1,05x nhieu). aeV3 khong doi theo cau truc (handler preset ngoai duong aeSolve <=10 band; gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
    if (Array.isArray(bands)){
      for (var _prI = 0, _prN = bands.length; _prI < _prN; _prI++){
        var _prB = bands[_prI];
        if (_prB === undefined && !(_prI in bands)) continue;
        _prB.gain = _prI < p.length ? p[_prI] : 0; _prB.on = true; _prB.freq=BS.freqs[_prI]; _prB.type=BS.types[_prI];
      }
    } else bands.forEach(function(b,i){ b.gain = i < p.length ? p[i] : 0; b.on = true; b.freq=BS.freqs[i]; b.type=BS.types[i]; });
    updateAll(true);
  });
}

/* ---------------- Pre-amp controls ---------------- */
/* CHAIN TASK #3 (2026-11-13, truc B): gop ve lai khi keo slider pre-amp sang rAF theo mau scheduleUpdateAll cua slider gain/Q — cac su kien "input" ban nhieu lan trong cung mot khung hinh; truoc day moi su kien chay dong bo refreshDerived()+pushConfig()+drawGraph(). Gia tri slider + nhan dB van cap nhat ngay trong handler; chi phan nang (refreshDerived/pushConfig/drawGraph) duoc gop thanh DUNG MOT lan o khung hinh ke tiep. Dung bo gop rieng (khong di qua updateAll) vi keo pre-amp khong doi he so band nen khong can pushCoeffs/pushFir/syncBandUI moi khung. Trang thai cuoi giong het ban goc: bo ba doc gia tri hien tai cua extraHeadDb/manualPreDb (khong doc gia tri su kien) nen chay 1 lan voi gia tri cuoi = chay N lan voi cac gia tri trung gian; "change" flush ngay lap tuc khi ket thuc keo nhu slider gain/Q. */
var _preRaf = 0;
function schedulePreUpdate(){
  if (_preRaf) return;
  _preRaf = requestAnimationFrame(function(){ _preRaf = 0; refreshDerived(); pushConfig(); drawGraph(); });
}
function flushSchedulePreUpdate(){
  if (_preRaf){ cancelAnimationFrame(_preRaf); _preRaf = 0; refreshDerived(); pushConfig(); drawGraph(); return true; }
  return false;
}
var _extraHeadEl = $("extraHead"), _extraOutEl = $("extraOut"), _preAutoEl = $("preAuto"), _preManualEl = $("preManual"), _preModeOutEl = $("preModeOut"), _manualWrapEl = $("manualWrap"), _manualPreEl = $("manualPre"), _manualOutEl = $("manualOut"), _btnLimiterEl = $("btnLimiter"), _kvLimStateEl = $("kvLimState"); /* vong tu dong 18:38 2026-12-16 nhom D (v836): cache 10 phan tu tinh cum Pre-amp controls ma handler input/click ghi/doc moi su kien (keo slider extraHead/manualPre ban input lien tuc) thay 10 lan $(id) getElementById moi lan dang ky + moi su kien; phan tu tinh index.html, script nap cuoi body, $ la getElementById thuan, panel co bi appendChild doi cho (05-studio-ui) van cung node; thu tu gan bien/ghi DOM/diem nem TypeError khi thieu phan tu va this-binding giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_1838_D/lab/lab.js): parity va bench ghi trong nhat ky ngay. aeV3 khong doi theo cau truc (pre-amp UI ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
_extraHeadEl.addEventListener("input", function(){
  extraHeadDb = parseFloat(this.value);
  _extraOutEl.textContent = extraHeadDb.toFixed(1)+" dB";
  schedulePreUpdate();
});
_extraHeadEl.addEventListener("change", function(){ if (!flushSchedulePreUpdate()){ refreshDerived(); pushConfig(); drawGraph(); } });
_preAutoEl.addEventListener("click", function(){
  preMode="auto"; _preModeOutEl.textContent="Tự động";
  _preAutoEl.classList.add("on"); _preManualEl.classList.remove("on");
  _manualWrapEl.style.display="none";
  refreshDerived(); pushConfig(); drawGraph();
});
_preManualEl.addEventListener("click", function(){
  preMode="manual"; _preModeOutEl.textContent="Thủ công";
  _preManualEl.classList.add("on"); _preAutoEl.classList.remove("on");
  _manualWrapEl.style.display="block";
  refreshDerived(); pushConfig(); drawGraph();
});
_manualPreEl.addEventListener("input", function(){
  manualPreDb = parseFloat(this.value);
  _manualOutEl.textContent = manualPreDb.toFixed(1)+" dB";
  schedulePreUpdate(); /* CHAIN TASK #3: gop ve lai sang rAF, xem ghi chu o schedulePreUpdate */
});
_manualPreEl.addEventListener("change", function(){ if (!flushSchedulePreUpdate()){ refreshDerived(); pushConfig(); drawGraph(); } });
_btnLimiterEl.addEventListener("click", function(){
  limiterOn = !limiterOn;
  this.textContent = limiterOn ? "Tắt limiter" : "Bật limiter";
  _kvLimStateEl.textContent = limiterOn ? "Bật" : "Tắt";
  pushConfig();
});

/* ---------------- Graph ---------------- */
var graph = $("graph"), gtx = graph.getContext("2d");
var _emptyDash = [], _dash54 = [5,4], _dash23 = [2,3], _dash74 = [7,4], _dash35 = [3,5], _dash34 = [3,4]; /* vong tu dong 23:25 nhom D v1042: 5 mang dash co dinh cua drawGraph (band chon [5,4], raw [2,3], target [7,4], FFT chua tin hieu [3,5], notch [3,4]) cap phat literal moi khung ve -> mang dung chung khai bao 1 lan canh _emptyDash (v1037); setLineDash sao chep sequence theo spec canvas, khong giu tham chieu, curve() chi doc dash truyen vao, grep toan js khong noi nao ghi vao 5 mang nay nen trang thai dash giong het, bo toi 5 cap phat/khung. Lab flat single-realm x2 process (hidden_files/run_20261217_2324_D/lab/lab.js): parity 0 bad ca hai (log dash 1000 khung + acc 10000 khung bang nhau, 5 mang khong doi), bench ABBA 15 vong segment mock setLineDash sao chep median 1,101/1,074x thang 15/15 ca hai. aeV3 khong doi theo cau truc (drawGraph ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */ /* vong tu dong 20:52 nhom D v1037: mang dash rong dung chung cho moi setLineDash([]) trong drawGraph (curve() dash||[] + reset sau stroke, nhanh FFT chua co tin hieu, notch) - setLineDash sao chep sequence theo spec canvas, khong giu tham chieu va khong noi nao ghi vao _emptyDash (grep toan js chi doc) nen trang thai dash giong het, bo ~8 cap phat mang rong/khung ve. Lab flat single-realm x2 process (hidden_files/run_20261217_2049_D/lab/lab.js): parity 40000/40000 0 bad ca hai (dash null/undefined/0/rong/[5,4]/[2,3]/[] + fill loop), bench ABBA 15 vong segment mock setLineDash median dash-null 1,070/1,103x thang 15/15, dash-[5,4] 1,034/1,019x thang 12/15, acc bang nhau, _emptyDash.length van 0. Ung vien bac cung luot: chi so buoc 2 vong ve lai fill pts[2*_pi] (0,947-0,974x). aeV3 khong doi theo cau truc (drawGraph ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
var hoverF = null;
/* Cache kích thước CSS của canvas qua ResizeObserver: đọc clientWidth/
   clientHeight GIỮA lúc DOM đang bẩn (ngay sau khi refreshDerived/syncBandUI
   ghi text) ép trình duyệt chạy layout đồng bộ trên toàn trang — một chi phí
   lớn trong đường cập nhật khi kéo node, nhất là ở môi trường CPU yếu.
   Kích thước thật vẫn được theo dõi chính xác: ResizeObserver bắn mỗi khi
   hộp của canvas đổi cỡ vì bất kỳ lý do gì; lần vẽ đầu tiên (chưa có cache)
   đọc trực tiếp một lần rồi đăng ký quan sát. */
var CV_SIZE = new Map();
var CV_RO = ("ResizeObserver" in window) ? new ResizeObserver(function(entries){
  /* (vong tu dong 19:28 2026-12-15 nhom D - AP DUNG v617): callback ResizeObserver
     bo entries.forEach(closure) cap nhat cache kich thuoc canvas -> vong for
     snapshot do dai khi mang that, lo thua bo qua nhu forEach (chi kiem `in`
     khi undefined, undefined/null tuong minh van nem nhu cu), thu tu doc
     target/contentRect.width/contentRect.height va Math.round giu nguyen,
     non-array giu duong forEach cu ke ca throw/custom. Lab flat single-realm
     x2 process (hidden_files/run_20261215_1924_D/lab/lab.js): parity
     3012/3012 0 bad ca hai (fuzz 3000 n0/1/2/3/5/8/20, thua, undefined/null,
     width/height bien NaN/Inf/-0/0.5/chuoi/bool, non-array/custom forEach);
     bench ABBA 15 vong segment median n1 1,226/1,375x, n2 1,207/1,525x,
     n8 1,260/1,483x thang 14-15/15. aeV3 khong doi theo cau truc (callback
     ResizeObserver ngoai duong aeSolve <=10 band; gan nhat 468/482 ms
     2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
  if (Array.isArray(entries)){
    for (var _cvi = 0, _cvn = entries.length; _cvi < _cvn; _cvi++){
      var _cve = entries[_cvi];
      if (_cve === undefined && !(_cvi in entries)) continue;
      CV_SIZE.set(_cve.target, { w: Math.round(_cve.contentRect.width), h: Math.round(_cve.contentRect.height) });
    }
  } else entries.forEach(function(en){ CV_SIZE.set(en.target, { w: Math.round(en.contentRect.width), h: Math.round(en.contentRect.height) }); });
}) : null;
function cvSize(el){
  var s = CV_SIZE.get(el);
  if (!s){
    s = { w: el.clientWidth, h: el.clientHeight };
    CV_SIZE.set(el, s);
    if (CV_RO) CV_RO.observe(el);
  }
  return s;
}
/* Pha B/C 2026-11-07: lưới đồ thị GRAPH_N = 880 đoạn (881 điểm), thay 220 cũ.
   Lab Node trên hàm thật (lab_grid_2026-11-07): lưới 220 hiển thị thiếu đỉnh hẹp
   tới 6,09 dB (+12 dB Q=10 @~17,9 kHz, vị trí xấu nhất), 3,56 dB trong không gian
   solver (Q=6 @18 kHz), dip fixture 10 band thực tế thiếu 0,049 dB; lưới 880 còn
   0,73 dB / 0,28 dB, dip còn 0,007 dB; vẽ nóng 6 lớp 0,43 ms/khung (ngân sách
   16,7 ms), tính lạnh toàn lưới JS 20 band 31 ms (trình duyệt có WASM ~4× nhanh
   hơn; khi kéo chỉ 1 band đổi). Pre-amp/solver không động tới (pre-amp quét
   960 điểm + golden-section riêng; solver không dùng gridTotalDb). */
var GRAPH_N = 880;
var AE_GRID_CACHE = null;
var _fftSpecGrid=null; /* cache luoi pho FFT cua drawGraph (vong tu dong 14:34, huong D) */
/* --- Cache luoi do thi qua cac lan ve (vong tu dong 15:37, huong D):
   _gridF chi phu thuoc hang so (fMin=20, fMax=20000, GRAPH_N=880) nen
   tinh MOT lan cho ca phien; _gridX = X(_gridF) chi phu thuoc W (padL/
   padR hang so, gw=W-padL-padR) nen chi tinh lai khi W doi (resize).
   Vong 13:18 da tinh luoi 1 lan moi lan ve (881 pow + 1762 log10);
   nay moi lan ve nong con 0 pow + 20 log10 (chi ticks/marker), lan ve
   dau sau resize tinh lai _gridX dung 1 lan nhu cu. Cung bieu thuc,
   cung thu tu, cung so double nen log lenh canvas giong het tung bit.
   Lab Node tren ham that (luot 15:37, chay 2 lan, 6 kich ban: nong/lanh
   @800, resize 800->1000, nong @1000, resize ve 800, nong lai @800):
   log canvas giong het ban goc o ca 6 kich ban x 2 lan (md5 0bcac6ba
   @800, e759a244 @1000, 6357 lenh); Math.pow 881->0/lan ve nong,
   Math.log10 1782->20/lan ve nong (lanh 2663->901, phan con lai la
   tgtFn khi dung lai AE_GRID_CACHE); thoi gian trong lab mock (Proxy
   ghi log tung lenh chiem phan lon) 2,68/2,67->2,49/2,53 ms (nong @800),
   2,23/2,26->2,12/2,25 ms (nong @1000) - nhieu lon, so phep tinh giam
   moi la chi so chac chan. Khong cham solver/WASM/FIR/QA. Y tuong luot
   ke: huong A - ra soat aeSolveSingle tren duong 20 band voi phuong phap
   do hoi tu (y tuong luot 15:02); hoac huong C - ra soat loudFitError
   tren luoi phon. --- */
var _drawGridF=null, _drawGridX=null, _drawGridW=-1;
/* (vong tu dong 10:35 2026-12-15 nhom D - AP DUNG v527): ticks drawGraph hoist _drawTickT/_drawTickL cap module + vong for thay cap phat mang ticks + closure forEach + 10 Math.log moi lan ve; _drawTickT[i]=Math.log(f/20)*0.14476482730108395 giong tung bit (Object.is 10/10) nen x=padL+gw*_drawTickT[i] trung X(f) tung bit, nhan/strokeStyle giu nguyen. Lab flat single-realm x2 process: parity lenh canvas 117/117 ca W/H (gom 0/am/NaN/Inf) giong het; bench ABBA 21 vong segment median 1,252/1,243x thang 21/21 ca hai. aeV3 khong doi theo cau truc (drawGraph ngoai duong aeSolve <=10 band; gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
var _drawTickT=[0,0.1326466695573459,0.2329900014453396,0.33333333333333337,0.4659800028906792,0.5663233347786729,0.6666666666666667,0.7993133362240125,0.8996566681120063,1];
var _drawTickL=["20","50","100","200","500","1k","2k","5k","10k","20k"];
/* --- Mở rộng 2026-11-09 (vòng tự động 18:10, hướng D): thử 2 ứng viên tốc độ drawGraph, CẢ HAI BỊ BÁC (không áp vá code) —
   C1: curve() chỉ cấp phát mảng pts khi fill truthy (5/6 đường cong gọi fill=null nên bỏ 881 cặp [x,y]/đường);
   C2: hoist Math.log10(fMax/fMin) trong X(f) thành _logSpan (cùng 1 double nên tọa độ giống từng bit).
   Lab Node trên hàm thật (lượt 18:10, mock canvas Proxy ghi log, 4 kịch bản: nóng FFT-on AE-đủ notch+dyn / lạnh FFT-on / nóng FFT-off hover=1k / nóng resize 1000):
   log lệnh canvas GIỐNG HỆT ở cả 4 kịch bản cho cả C1, C2, cả hai (md5 d444a945…:6749 lệnh, 54354395…:6461, 1abb7633…:6749);
   số Math.log10 giảm thật: nóng 54→28, lạnh 2979→1931 (−35%), Math.pow không đổi (đã hoist từ vòng 13:18).
   NHƯNG thời gian không cải thiện ổn định: lần 1 (median 31 lần xen kẽ) C1 0,95–0,99×, C2 0,89–0,98×, cả hai 0,84–0,98× (chậm hơn ở cả 4 kịch bản);
   lần 2 chỉ kịch bản nóng FFT-on cho 1,68–1,86× do gốc vọt ngoại lệ 4,93 ms (so với 2,35 ms lần 1), 3 kịch bản còn lại 0,84–1,02×.
   Kết luận: tiết kiệm cấp phát/log10 bị nuốt bởi nhánh if(pts) mỗi điểm + chi phí mock/Proxy chiếm ưu thế; hiệu quả thực trong trình duyệt không chứng minh được nên KHÔNG ÁP.
   Lượt sau không lặp lại 2 ứng viên này trên drawGraph. Ý tưởng lượt kế: hướng A — rà soát aeSolveSingle trên tai nghe thực tế trong DB;
   hoặc hướng C — đo loudGainsFor trên lưới phon rộng hơn với trần vòng mới (vòng 17:54). --- */
/* --- Mở rộng 2026-11-09 (vòng tự động 19:35, hướng D): đo lại tốc độ dựng đồ
   thị (drawGraph) sau khi biquadMagDb nhanh hơn (vòng 18:22, ý tưởng treo từ
   19:20) — KHÔNG ÁP VÁ, không có vá mới.
   Lab Node trên hàm thật (lượt 19:35, A/B biquadMagDb CŨ có sqrt vs MỚI không
   sqrt trong cùng 1 process, drawGraph + gridTotalDb + psycho thật trích từ
   file, psycho loud/notch bật, WASM tắt để cô lập đúng thay đổi 18:22; canvas
   mock Proxy ghi log như lab 18:10; 2 lần chạy độc lập, median 31 lần xen kẽ):
   đúng — log lệnh canvas giống trong dung sai 1e-9 ở cả 4 kịch bản (maxDiff
   1,14e-13, 6749 lệnh lạnh/nóng, 6461 lệnh hover; nDiff > 1e-9 = 0); số lần gọi
   biquadMagDb giống hệt hai bản (lạnh 13.215, nóng 881, hover 895).
   Tốc độ: gridTotalDb(880) lạnh 1,054× (lần 2: 1,041×) — khớp 1,06–1,07× vòng
   18:22, lợi ích 18:22 được xác nhận đúng chỗ nó sống; nhưng drawGraph đầu–
   cuối KHÔNG đo được thay đổi: lạnh 0,937× (lần 2: 0,962×), nóng 0,98–1,02×.
   Chênh lạnh là nhiễu, không phải hồi quy: chính bản cũ drift +0,45 ms giữa
   2 lần chạy (4,591→5,044 ms), lớn hơn chênh cũ→mới (+0,20–0,31 ms), và phần
   duy nhất khác nhau (grid lạnh) thì bản mới nhanh hơn ở cả 2 lần; phần còn
   lại của lần vẽ lạnh (AE cache, lưới FFT, lệnh canvas mock) là code giống hệt.
   Đường nóng chỉ còn 881 lần gọi biquadMagDb (đường cong band đang chọn qua
   bandDbAt) ≈ 0,07 ms/lần vẽ — ứng viên cache đường cong band chọn dùng lại
   mảng GRID_TOT chỉ tiết kiệm ngần ấy, trong nhiễu đo, lại thêm ràng buộc
   cache nên KHÔNG làm. Không chạm solver/WASM/FIR/QA.
   Ý tưởng lượt kế: hướng A — rà soát aeSolveSingle trên tai nghe thực tế trong
   DB (ý tưởng treo lâu nhất, từ 14:22); hoặc hướng C — rà soát isoPhonFromSpl
   trên lưới phon. --- */
/* --- Mở rộng 2026-11-09 (vòng tự động 20:57, hướng D): tra đáp tuyến bằng
   chỉ số lưới thay Map.get trong drawGraph — ÁP DỤNG, có cải thiện.
   curve() truyền chỉ số lưới k vào fn(f, k); totalOnGrid(f, k) trả
   totalArr[k] khi k hợp lệ (totalMap dựng từ đúng _gridF/totalArr nên
   giống từng bit), các closure AE (raw/target/eq) dùng _gc.raw/tgt/sm[k];
   đường Map.get giữ làm dự phòng khi k không phải chỉ số hợp lệ.
   Lab Node trên hàm thật (lượt 20:57, 3 lần chạy độc lập, 4 kịch bản như
   lab 18:10, median 31 lần xen kẽ xoay thứ tự, canvas mock no-op +
   Proxy ghi log; lần 3 định bỏ wrapper đếm nhưng regex thay prelude
   không khớp nên vẫn đếm — kết quả vẫn khớp 2 lần trước): log lệnh canvas
   GIỐNG HỆT ở cả 4 kịch bản cả 3 lần (md5 652d3a91… S1/S2/S4 4223 lệnh,
   52889975… S3 3935 lệnh); Map.get/lần vẽ nóng 3526 -> 2. Tốc độ lab
   chính: nóng 1,62–1,79× (S1 22,13->12,48 ms, S3 22,09->12,37, S4
   21,59->12,98), lạnh 1,11–1,14× (97,80->88,11 ms) — NHƯNG tỉ lệ này
   PHỒNG do tạo tác đo: wrapper đếm Map.prototype.get đọc global
   __countMaps/__mapGets của vm context mỗi lần gọi; chẩn đoán riêng cho
   thấy truy cập global trong vm context chậm hơn biến cục bộ ~500× (cùng
   vòng lặp 200k lần: cục bộ 0,97 ms, global 508,51 ms), và microbench
   KHÔNG đo đếm (main context) cho Map.get ~93 ns so với chỉ số mảng
   ~19 ns — mức tiết kiệm đáng tin là ~0,26 ms/lần vẽ nóng (3526 lần
   tra), không phải 1,7×. Vẫn áp vì chiều cải thiện được microbench không
   đo đếm xác nhận, đầu ra giống từng bit, rủi ro thấp (đường dự phòng giữ
   nguyên). V2 (bỏ mảng specPts ở lớp phổ FFT, vẽ trực tiếp 2 lượt) BỊ
   BÁC: 0,96–1,05×, không lợi ích (S4 lần 1 0,67× là ngoại lệ nhiễu, lần 2
   0,98×). Bài học cho lab sau: đừng vá Map.prototype.get trong vm context
   khi đo thời gian — đếm tra cứu ở lượt chạy riêng không đo thời gian.
   Không chạm solver/WASM/FIR/QA — chỉ đổi cách tra đáp tuyến trong
   drawGraph; aeV1/aeV2/aeV3 không đổi theo cấu trúc. Ý tưởng lượt kế:
   hướng C — rà soát loudFitError trên lưới phon rộng (10–100 phon, ý
   tưởng từ 19:20); hoặc hướng D — đo measureFps trên phổ thật. --- */
/* --- Mở rộng 2026-11-09 (vòng tự động 21:46, hướng D): đường band đang chọn
   dùng lại mảng đáp tuyến từng band của gridTotalDb — ÁP DỤNG, có cải thiện.
   Profile lượt này (lab Node, 2 lần): pha curveBand 6,27–6,84 ms = 48–49%
   tổng vẽ nóng 13,1–14,1 ms; microbench 881 lần biquadMagDb = 8,14 ms —
   tiền đề vòng 19:35 ("881 lần gọi ≈ 0,07 ms", bác ý tưởng cache đường band
   chọn) không tái hiện được nên thử lại. P1 (cache riêng từ bandDbAt) vẽ nóng
   1,58× nhưng kéo band chậm 0,82× (tính trùng 881 điểm gridTotalDb vừa tính)
   nên BÁC P1; P2 dùng lại đúng mảng GRID_TOT[GRAPH_N].arrs[selBand] (đã gọi
   gridTotalDb ngay trước đó, khóa theo tham số band) nên không tính trùng.
   Lab Node trên hàm thật (lượt 21:46, 2 lần chạy độc lập, median 31 lần xen kẽ,
   5 kịch bản): log lệnh canvas GIỐNG HỆT ở cả 5 kịch bản cả 2 lần (S1
   652d3a91…, S3 52889975…, S5 91141a49…); vẽ nóng S1 12,25→7,70 ms (1,59×) /
   12,90→7,85 ms (1,64×), S3 1,64–1,67×, S4 1,55–1,67×, lạnh S2 1,06–1,20×,
   kéo band S5 1,20× / 1,04× (không hồi quy). Đường JS cho đúng từng bit như
   bandDbAt; khi WASM SIMD bật, mảng dùng f32 (lệch ≤ 0,05 dB theo ngưỡng
   wasmV1, thường 0,0025 dB ~ 0,02 px) — trong dung sai hiển thị đã chấp nhận
   cho các đường tổng; solver/WASM/FIR/QA không chạm, aeV1/aeV2/aeV3 không đổi
   theo cấu trúc. Giới hạn: lab dùng canvas mock no-op nên số tuyệt đối trong
   trình duyệt thật sẽ khác; đường cong filter (LYR.filter) không nằm trong
   fixture lab (như lab 20:57). Ý tưởng lượt kế: hướng C — rà soát loudFitError
   trên lưới phon rộng (10–100 phon, ý tưởng từ 19:20); hoặc hướng D — đo
   measureFps trên phổ thật. --- */
function drawGraph(){
  var dpr = window.devicePixelRatio||1;
  var gs = cvSize(graph), W = gs.w, H = gs.h;
  if (graph.width !== W*dpr){ graph.width=W*dpr; graph.height=H*dpr; }
  gtx.setTransform(dpr,0,0,dpr,0,0);
  gtx.clearRect(0,0,W,H);
  var padL=44, padR=12, padT=12, padB=24;
  var gw=W-padL-padR, gh=H-padT-padB;
  var fMin=20, fMax=20000, dbMax=16, dbMin=-16;
  /* (vòng tự động 10:04 nhóm D 2026-12-14 — ÁP DỤNG v326: tiền tính _yScale=gh/(dbMax-dbMin) cho vòng curve() — trước đây mỗi điểm (881 x tới 6 đường/khung) tính gh*((dbMax-_v)/(dbMax-dbMin)) gồm 1 phép chia; nay y=padT+(dbMax-_v)*_yScale. dbMax-dbMin=32 là lũy thừa 2 nên gh/32 và (dbMax-_v)/32 đều chính xác tuyệt đối (chỉ dịch exponent; _v đã clamp [-16,16] hoặc NaN, gh nguyên từ clientHeight) -> y giống từng bit. Lab thân vòng curve thật, mock canvas ghi tọa độ, flat single-realm: parity 564.160/564.160 tọa độ giống từng bit x2 process (8 gh gồm 0/âm/1, fuzz NaN/+-Inf/+-0/clamp, fill 1/3), ABBA 15 vòng 6 đường/khung median 1,096x/1,079x thắng 14-15/15. Y() giữ nguyên. aeV3 không đổi theo cấu trúc.) */
  var _yScale = gh/(dbMax-dbMin);
  function X(f){ return padL + gw*(Math.log(f/fMin)*0.14476482730108395); } /* (vòng tự động 23:31 nhóm D 2026-12-14 — ÁP DỤNG v410: X(f) của drawGraph Math.log10(f/fMin)/Math.log10(fMax/fMin) -> Math.log(f/fMin)*0.14476482730108395 (1/ln1000 vì fMax/fMin=20000/20=1000; bỏ 1 log10 hằng + phép chia mỗi lần gọi, khác ứng viên C2 hoist log10 đã bác 18:10 vì giữ nguyên log10). Lab flat single-realm biểu thức thật x2 process: parity 404.467 ca (lưới 881 x 5 W + ticks + biên 0/-0/âm/NaN/±Inf/1e308/subnormal + fuzz 400.000) 290.010 giống từng bit, lệch tọa độ tối đa 1,46e-11 px, 0 mismatch phi hữu hạn; bench ABBA 15 vòng lưới 881 median 1,474x/1,466x thắng 14/15 và 15/15. aeV3 không đổi theo cấu trúc (drawGraph ngoài đường aeSolve <=10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM.) */
  function Y(db){ return padT + gh*((dbMax-db)/(dbMax-dbMin)); }
  /* Lưới tần log + tọa độ X tính MỘT lần mỗi lần vẽ (vòng tự động 13:18, hướng D):
     curve() trước đây tính lại fMin*Math.pow(...) và X(f) (2x Math.log10) cho
     mỗi điểm của mỗi đường cong; totalOnGrid và AE_GRID_CACHE cũng tính lại
     lưới riêng. Nay tính 1 lần vào _gridF/_gridX rồi dùng lại — cùng biểu
     thức, cùng số double nên tọa độ vẽ giống hệt từng bit. Lab Node trên hàm
     thật (lượt 13:18, chạy 2 lần): log lệnh canvas giống hệt (md5
     0bcac6baa52e15c46c250670d3ec54bf, 6357 lệnh) ở cả trạng thái cache AE nóng
     và lạnh; Math.pow 6167→881/cuộc vẽ (nóng), 7048→881 (lạnh); Math.log10
     10592→1782 (nóng), 11473→2663 (lạnh); thời gian 8,54→6,69 ms (nóng),
     8,55→6,76 ms (lạnh) — lần 2: 8,57→6,81 ms và 8,66→7,50 ms. Không chạm
     solver/QA. Ý tưởng lượt kế: hướng A — rà soát aeSolveSingle trên mẫu
     tai nghe thực tế; hoặc hướng C — rà soát isoPhonFromSpl trên lưới phon. */
  /* (vòng tự động 23:04 nhóm D 2026-12-14 — ÁP DỤNG v402: dựng lưới lạnh _drawGridF 881 điểm fMin*Math.pow(fMax/fMin,_qk/GRAPH_N) -> fMin*Math.exp(_qk*6.907755278982137/GRAPH_N) (ln1000 vì fMax/fMin=20000/20=1000, cùng hằng số v398 meterLoop). Lab flat single-realm biểu thức thật x2 process: lưới 881 điểm 299 giống từng bit, lệch tương đối tối đa 1,42e-15 (tối đa 2,18e-11 Hz, điểm cuối 20000->20000,000000000015), fuzz 200.000 qk/GRAPH_N lệch tương đối tối đa 1,15e-13; bench ABBA 15 vòng dựng lưới median 1,279x/1,261x thắng 13/15 và 15/15. Đường nóng không đổi (lưới cache cả phiên). aeV3 không đổi theo cấu trúc (drawGraph ngoài đường aeSolve <=10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM.) */
  /* (vong tu dong 08:20 2026-12-16 nhom D - AP DUNG v727): dung luoi lanh
     _drawGridF/_drawGridX (881 diem) tien cap phat new Array(GRAPH_N+1) ghi
     chi so thay []+push tung diem (bieu thuc exp/X va thu tu ghi giu nguyen,
     mang cuoi cung dac 881 phan tu giong tung bit). Lab flat single-realm x2
     process (hidden_files/run_20261216_0817_D/lab/lab3.js): parity 1762/1762
     Object.is 0 bad ca hai; bench ABBA 15 vong dung luoi median gridF
     1,148/1,164x, gridX 1,160/1,175x thang 15/15 moi o. Ung vien bac cung
     luot: dbExtSeenFromPhones forEach->for (seen5000 0,997/1,037x nhieu),
     _preSigHit hoist bands.length (0,951-1,009x), dbBandCoeffs tien cap
     phat (0,891-0,986x). aeV3 khong doi theo cau truc (drawGraph dung luoi
     lanh/resize ngoai duong aeSolve <=10 band; gan nhat 468/482 ms
     2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
  if (!_drawGridF){ _drawGridF=new Array(GRAPH_N+1); for (var _qk=0; _qk<=GRAPH_N; _qk++) _drawGridF[_qk]=fMin*Math.exp(_qk*6.907755278982137/GRAPH_N); }
  if (_drawGridW!==W || !_drawGridX){ _drawGridX=new Array(GRAPH_N+1); for (var _qk=0; _qk<=GRAPH_N; _qk++) _drawGridX[_qk]=X(_drawGridF[_qk]); _drawGridW=W; }
  var _gridF=_drawGridF, _gridX=_drawGridX;
  /* grid tần số */
  gtx.font="10.5px 'IBM Plex Mono', monospace"; gtx.textAlign="center"; gtx.fillStyle="#5f6a78"; /* vong tu dong 00:42 nhom D v908: fillStyle tick gan 1 lan (xem comment dau file) */
  for (var _ti=0; _ti<10; _ti++){
    var x=padL+gw*_drawTickT[_ti];
    gtx.strokeStyle = (_ti===5)?"#2e3745":"#1b212a";
    gtx.beginPath(); gtx.moveTo(x,padT); gtx.lineTo(x,padT+gh); gtx.stroke();
    gtx.fillText(_drawTickL[_ti], x, H-8);
  }
  /* grid dB */
  gtx.textAlign="right";
  for (var db=-12; db<=12; db+=3){
    var y=Y(db);
    gtx.strokeStyle = db===0 ? "#39434f" : "#1b212a";
    gtx.beginPath(); gtx.moveTo(padL,y); gtx.lineTo(padL+gw,y); gtx.stroke();
    gtx.fillText((db>0?"+":"")+db, padL-6, y+3.5);
  }
  gtx.textAlign="left"; gtx.fillText("dB", 6, padT+4);
  var pre = appliedPreDb() + (typeof abxTrimDb==="function" ? abxTrimDb() : 0);
  /* Đáp tuyến tổng trên đúng lưới GRAPH_N đoạn mà curve() dùng: tính MỘT lần rồi
     dùng lại cho cả 3 lớp cần tới nó (kết quả sau EQ của AutoEQ, EQ + pre-amp,
     EQ thuần) thay vì đánh giá lại toàn bộ cascade tại từng điểm cho từng lớp. */
  var totalArr = gridTotalDb(GRAPH_N, displayFs), totalMap = null;
  function totalOnGrid(f, k){
    if (typeof k==="number" && k>=0 && k<=GRAPH_N) return totalArr[k];
    if (!totalMap){
      totalMap = new Map();
      for (var tk=0; tk<=GRAPH_N; tk++){ totalMap.set(_gridF[tk], totalArr[tk]); }
    }
    var v = totalMap.get(f);
    return v === undefined ? totalDbAt(f, displayFs) : v;
  }
/* --- Mở rộng 2026-11-09 (vòng tự động 22:12, hướng D): curve() chỉ cấp phát
   mảng pts khi fill — ÁP DỤNG, có cải thiện nhỏ. pts (881 cặp [x,y]) chỉ dùng
   lại trong nhánh fill (vẽ lại path sau khi tô); chỉ 1 đường dùng fill (tổng
   #3fd2dc), 5 đường còn lại (band chọn, raw, target, eq, tổng+pre) cấp phát
   ~4405 mảng nhỏ vô ích mỗi lần vẽ. P3: pts=fill?[]:null, push có điều kiện;
   nhánh fill không đổi. Lab Node trên hàm thật (lượt 22:12, 3 lần chạy độc lập,
   median 31 lần xen kẽ, 5 kịch bản như 21:46): log lệnh canvas GIỐNG HỆT ở cả
   5 kịch bản cả 3 lần (S1 652d3a91…, S3 52889975…, S5 91141a49… — đúng md5 của
   21:46); tốc độ lần 2: S1 1,232×, S2 1,112×, S3 1,037×, S4 1,034×, S5 1,073×;
   lần 3: 1,076×/1,028×/1,099×/1,082×/1,196×; lần 1: 1,048×/0,923×/0,967×/
   0,989×/1,007× (3 kịch bản hơi chậm — trong nhiễu đo median của VM, base S1
   dao động 8,42–10,09 ms giữa các lần; hiệu quả ~3–8% nằm gần sàn nhiễu, nhưng
   giảm cấp phát là xác định: 4405 mảng/lần vẽ, và 13/15 phép đo median ≥ 1,0×).
   Không chạm solver/WASM/FIR/QA; aeV1/aeV2/aeV3 không đổi theo cấu trúc.
   Giới hạn: như 21:46 — lab dùng canvas mock no-op nên số tuyệt đối trong
   trình duyệt thật sẽ khác; lợi ích thực nhỏ hơn vì lệnh canvas chiếm phần lớn
   chi phí khung. Ý tưởng lượt kế: hướng B — đo lại profile buildFirTaps (pha
   FFT 25–39%) sau khi P4a/twiddle đều bị bác; hoặc hướng C — rà soát
   isoPhonFromSpl trên lưới phon. --- */
/* --- Mở rộng 2026-11-09 (vòng tự động 22:37, hướng D): inline Y() + clamp
   vào vòng curve() của drawGraph — ÁP DỤNG, có cải thiện lớn trên lab.
   Trước đây mỗi điểm (881 điểm × 6 đường = 5286 lần/lần vẽ) tính
   y=Y(Math.max(dbMin,Math.min(dbMax,fn(f,k)))): 1 lần gọi closure Y + 2 lần
   Math.max/min. Nay clamp bằng if/else rồi inline đúng thân Y
   (padT + gh*((dbMax-v)/(dbMax-dbMin))) — cùng biểu thức, cùng thứ tự phép
   tính nên y giống từng bit; clamp if/else == Math.max/min với mọi double
   kể cả NaN (so sánh với NaN đều false nên giữ NaN), +-0, +-Inf (đã kiểm
   riêng: 0 lệch trên 19 giá trị biên + 200.000 giá trị ngẫu nhiên).
   Lab Node trên hàm thật (lượt 22:37, 3 lần chạy độc lập, median 31 lần xen
   kẽ xoay thứ tự, 5 kịch bản như 21:46/22:12): log lệnh canvas GIỐNG HỆT ở
   cả 5 kịch bản cả 3 lần (S1/S2/S4 md5 652d3a91… 4223 lệnh, S3 52889975…
   3935 lệnh, S5 91141a49… 4223 lệnh — đúng md5 của 21:46/22:12); tốc độ
   nóng S1 3,21→1,60 ms (1,94–2,01×), S3 3,05→1,42 ms (2,02–2,09×),
   S4 3,28→1,63 ms (1,94–1,95×), S5 kéo band 6,33→4,54 ms (1,34–1,35×),
   lạnh S2 22,13→19,98 ms (1,08–1,09× — loãng vì gridTotalDb tính lại
   ~20 ms chiếm phần lớn). Không chạm solver/WASM/FIR/QA; aeV1/aeV2/aeV3
   không đổi theo cấu trúc (chỉ đổi cách tính tọa độ y khi vẽ).
   Giới hạn: như các vòng D trước — lab dùng canvas mock no-op nên trong
   trình duyệt thật, nơi lệnh canvas chiếm phần lớn chi phí khung, lợi ích
   thực sẽ nhỏ hơn con số lab (phần vẽ JS vẫn giảm đúng ngần ấy).
   Ý tưởng lượt kế: hướng D — bỏ clamp thừa Math.max(0,Math.min(1,sv))
   trong vòng phổ FFT của drawGraph (sv=(specData[]||0)/255 với specData là
   Uint8Array nên luôn trong [0,1]); hoặc hướng C — rà soát isoPhonFromSpl
   trên lưới phon (ý tưởng treo từ 13:08/20:19). --- */
  function curve(fn, color, width, dash, fill){
    gtx.beginPath();
    var N=GRAPH_N, pts=null;
    if (fill){ if (!curve._pts || curve._pts.length < 2*(N+1)) curve._pts = new Float64Array(2*(N+1)); pts = curve._pts; }
    /* (vong tu dong 01:29 2026-12-18 nhom D - AP DUNG v1050): peel diem k=0 khoi vong curve() (881 diem x ~6 duong/khung) - guard N>=0 roi moveTo diem dau, vong k=1..N lineTo vo dieu kien thay nhanh k===0 moi diem; bieu thuc f/_v clamp/x/y/pts va thu tu goi fn/moveTo/lineTo giu nguyen tung bit (GRAPH_N=880 co dinh, guard giu parity ca N<0). Lab flat single-realm x2 process (hidden_files/run_20261218_0124_D/lab/lab.js): parity 640/640 0 bad ca hai (N -2..880, fill co/khong, _v NaN/Inf/-0/chuoi/null/bool/undefined, fn nem tai k=0/1, Object.is log canvas+pts); bench ABBA 15 vong toan ham mock canvas median fill=no 1,016/1,012x, fill=yes 1,009/1,013x thang 10-14/15, acc bang nhau. aeV3 khong doi theo cau truc (curve drawGraph ngoai duong aeSolve <=10 band; gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
    if (N>=0){
      var f=_gridF[0];
      var _v=fn(f, 0);
      if (_v<dbMin) _v=dbMin; else if (_v>dbMax) _v=dbMax;
      var x=_gridX[0], y=padT + (dbMax-_v)*_yScale;
      if (pts){ pts[0]=x; pts[1]=y; }
      gtx.moveTo(x,y);
    }
    for (var k=1;k<=N;k++){
      var f=_gridF[k];
      var _v=fn(f, k);
      if (_v<dbMin) _v=dbMin; else if (_v>dbMax) _v=dbMax;
      var x=_gridX[k], y=padT + (dbMax-_v)*_yScale;
      if (pts){ pts[2*k]=x; pts[2*k+1]=y; }
      gtx.lineTo(x,y);
    }
    /* (vong tu dong 02:32 2026-12-18 nhom D - AP DUNG v1052): peel diem 0 khoi 3 vong ve lai drawGraph - fill curve() (881 diem, guard N>=0 nhu v1050) + 2 vong specPts FFT (141 diem moi vong): moveTo diem dau roi vong lineTo vo dieu kien thay nhanh if(_pi)/if(_spi) moi diem; thu tu goi moveTo/lineTo va toa do pts/specPts giu nguyen tung bit. Lab flat single-realm x2 process (hidden_files/run_20261218_0225_D/lab/lab2.js+lab3.js): parity 804/804 0 bad (N -2..880, NaN/Inf/-0/subnormal, mang thuong undefined/chuoi/null, Object.is log canvas); bench ABBA 15 vong segment 3 vong mock canvas median 1,011/1,007x thang 10-12/15, acc bang nhau. Ung vien bac cung luot: bo `in` moi phan tu 3 pha dbRenderResults (0,70-0,74x), hoist length dbScoreBase (~0,999x). aeV3 khong doi theo cau truc (drawGraph ngoai duong aeSolve <=10 band; gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
    if (fill){
      gtx.save(); gtx.lineTo(padL+gw, Y(0)); gtx.lineTo(padL, Y(0)); gtx.closePath();
      gtx.fillStyle=fill; gtx.fill(); gtx.restore();
      gtx.beginPath(); if (N>=0) gtx.moveTo(pts[0],pts[1]); for (var _pi=1; _pi<=N; _pi++) gtx.lineTo(pts[2*_pi],pts[2*_pi+1]);
    }
    gtx.setLineDash(dash||_emptyDash);
    gtx.strokeStyle=color; gtx.lineWidth=width; gtx.stroke();
    gtx.setLineDash(_emptyDash);
  }
  /* ===== Lớp phổ FFT thời gian thực (Giai đoạn 4) — vẽ dưới các đường cong ===== */
  if (typeof LYR!=="undefined" && LYR.fft){
    gtx.save();
    gtx.beginPath(); gtx.rect(padL, padT, gw, gh); gtx.clip();
    var hasSpec = !!(analyser && engineReady && typeof specData!=="undefined" && specData);
    if (hasSpec){
      /* Lưới phổ FFT tính MỘT lần (vòng tự động 14:34, hướng D): sf, X(sf) và bin
         chỉ phụ thuộc (W, displayFs, analyser.fftSize) — W đổi khi resize, fs/
         fftSize đổi khi đổi engine — nên cache theo đúng 3 khóa đó; specData
         đổi theo khung nên sv vẫn tính lại mỗi lần vẽ. Cùng biểu thức, cùng số
         double nên tọa độ vẽ giống hệt từng bit. Lab Node trên hàm thật (lượt
         14:34, chạy 2 lần, lớp FFT bật): log lệnh canvas giống hệt ở cả 3 kịch
         bản (nóng 800/2048, resize 1000, fftSize 4096), 6654 lệnh; Math.pow
         1022→881/cuộc vẽ, Math.log10 2064→1782 (−14%); thời gian trong lab
         mock (Proxy ghi log từng lệnh) dao động 2,36–3,08 ms so với 2,43–
         2,93 ms bản cũ — nhiễu lớn, số phép tính giảm mới là chỉ số chắc
         chắn. Không chạm solver/QA. Ý tưởng
         lượt kế: hướng C — bảng tra log cho ISO_FREQS trong isoSpl/
         isoPhonFromSpl; hoặc hướng A — rà soát aeSolveSingle trên mẫu tai nghe
         thực tế. */
      /* (vòng tự động 11:12 nhóm D 2026-12-14 — ÁP DỤNG v338: làm phẳng lưới phổ FFT — trước đây _fftSpecGrid.pts là 141 mảng con [f,x,bin] (f không nơi nào đọc), vòng khung đọc _gp[2]/_gp[1] qua 2 lần tra mảng + tính lại specData.length-1 mỗi điểm; nay cache 2 Float64Array xs/bins song song (x và bin đều là double chính xác trong Float64, biểu thức X(_fsf)/Math.floor giữ nguyên) và hoist _sl1=specData.length-1 ra ngoài vòng — Math.min/specData[]/Y(-26+sv*34) cùng toán hạng nên specPts giống từng bit kể cả specData rỗng/NaN. Lab vòng thật flat single-realm x2 process: parity fuzz 315.840/315.840 tọa độ (1.120 cấu hình W/fs/fftSize/độ dài specData gồm 0/1/NaN/Inf), vòng 141 điểm nhanh median 1,263/1,278x thắng 15/15. Bác cùng lượt: _drawGridF/X plain->Float64Array ~1,00x; sv /255 -> *(1/255) lệch 24/256 giá trị. aeV3 không đổi theo cấu trúc.) */
      if (!_fftSpecGrid || _fftSpecGrid.W!==W || _fftSpecGrid.fs!==displayFs || _fftSpecGrid.n!==analyser.fftSize){
        var _fgx=new Float64Array(141), _fgb=new Float64Array(141);
        for (var _fk=0;_fk<=140;_fk++){
          var _fsf=fMin*Math.exp(_fk*6.907755278982137/140); /* (vòng tự động 23:15 nhóm D 2026-12-14 — ÁP DỤNG v406: dựng lạnh lưới phổ FFT 141 điểm _fftSpecGrid fMin*Math.pow(fMax/fMin,_fk/140) -> fMin*Math.exp(_fk*6.907755278982137/140) (ln1000 vì fMax/fMin=20000/20=1000, cùng hằng số v398/v402). Lab flat single-realm vòng thật x2 process: parity 47.376 ô (6 W x 7 fs x 8 fftSize x 141) lệch tần tương đối tối đa 1,10e-15, X lệch tối đa 9,1e-13 px, bin giống 47.328/47.376 (48 lệch chỉ k=140/fs=8000, bin vượt xa specData bị kẹp Math.min), fuzz 200.000 lệch tương đối tối đa 1,52e-15, 0 mismatch phi hữu hạn; bench ABBA 15 vòng dựng lạnh đầy đủ median 1,111x/1,107x thắng 13/15 cả hai. Đường cache nóng không đổi. aeV3 không đổi theo cấu trúc (drawGraph ngoài đường aeSolve <=10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM.) */
          _fgx[_fk]=X(_fsf); _fgb[_fk]=Math.floor(_fsf/displayFs*analyser.fftSize);
        }
        _fftSpecGrid={W:W, fs:displayFs, n:analyser.fftSize, xs:_fgx, bins:_fgb};
      }
/* --- Mở rộng 2026-11-09 (vòng tự động 23:49, hướng D): đo drawGraph FFT-on
   trên PHỔ THẬT + THỬ inline Y / bỏ mảng specPts trong vòng phổ — BỊ BÁC, không
   áp vá code. Phổ thật mkReal (pink falloff + kick ~55 Hz / bass ~160 Hz /
   vocal ~2,5 kHz / air ~12 kHz + ripple, Uint8Array 1024 bin như
   getByteFrequencyData) thay pattern tổng hợp (%200) của các vòng trước — phần
   còn lại của ý tưởng đo measureFps từ 20:30/20:57; drawGraph ms/khung chính là
   avgDraw mà measureFps báo (p4V2). Lab Node trên hàm thật trích verbatim
   (lượt 23:49, 3 lần chạy độc lập, 5 kịch bản như 21:46/22:12/22:37, median 31
   lần xen kẽ xoay thứ tự): log lệnh canvas GIỐNG HỆT ở cả 5 kịch bản cả 3 lần
   (S1/S2/S4 md5 2f82f354…, S3 52889975…, S5 a70dee9e… — S1/S2/S4/S5 4223 lệnh,
   S3 3935 lệnh). Base trên phổ thật: S1 nóng FFT-on 1,58–1,61 ms/khung, S2 lạnh
   20,2–20,7 ms (loãng vì gridTotalDb tính lại ~20 ms), S4 resize 1,63–1,73 ms,
   S5 kéo band ~4,4–4,5 ms (cache miss) — khung nóng nằm sâu trong ngân sách
   16,7 ms của measureFps.
   V1 inline Y: _sv=-26+sv*34 rồi padT+gh*((dbMax-_sv)/(dbMax-dbMin)) — đúng thân
   Y, cùng thứ tự phép tính nên y giống từng bit; tốc độ 0,981–1,013× qua 3 lần
   (S1 0,992/1,000/1,007; S4 0,982/1,011/1,010) — trong nhiễu, không cải thiện.
   V2 (V1 + bỏ mảng specPts 141 cặp [x,y] + 2 forEach, vẽ trực tiếp moveTo/
   lineTo 2 vòng): 0,914–1,000×, CHẬM HƠN ổn định ở FFT-on nóng S1 0,927/0,948/
   0,941 và S4 0,924/0,956/0,914 — tính lại vòng phổ lần 2 (tra specData + nhân
   chia) đắt hơn cấp phát mảng + forEach mà V8 đã tối ưu tốt.
   Chẩn đoán: vòng phổ chỉ 141 điểm, chiếm phần nhỏ của khung; khung bị chi phối
   bởi gridTotalDb + 6 đường curve (881 điểm/đường) — cùng kết luận như vòng
   specDraw 23:18. Lượt sau KHÔNG thử lại inline Y hay bỏ mảng specPts trong vòng
   phổ FFT này. Không chạm solver/WASM/FIR/QA; aeV1/aeV2/aeV3 không đổi.
   Nhánh D: 2 lượt không vá liên tiếp (23:18, 23:49) — nếu lượt D kế cũng không
   vá thì tạm dừng nhánh D theo luật 3 lượt.
   Ý tưởng lượt kế: hướng B — đo lại buildFirTaps sau vá truy hồi lượng giác
   (ý tưởng treo từ 23:06); hoặc hướng C — rà soát loudFitError trên lưới phon
   rộng (10–100 phon, ý tưởng từ 19:20). --- */
/* --- Mở rộng 2026-11-09 (vòng tự động 22:47, hướng D): bỏ clamp thừa
   Math.max(0,Math.min(1,sv)) trong vòng phổ FFT của drawGraph — ÁP DỤNG, có
   cải thiện nhỏ nhưng ổn định trên lab. sv=(specData[]||0)/255; specData CHỈ
   được tạo ở dạng Uint8Array (getByteFrequencyData) và không nơi nào gán lại
   nên sv luôn trong [0,1] — Math.max(0,Math.min(1,sv)) là đồng nhất thức, bỏ
   đi cho y giống từng bit (Y(-26+sv*34) cùng biểu thức, cùng thứ tự phép tính).
   Lab Node trên hàm thật (lượt 22:47, 3 lần chạy độc lập): micro-benchmark
   vòng phổ tách riêng (thân vòng lấy verbatim từ file, 2000 rep xen kẽ, 3 kiểu
   specData pattern/0/255): y GIỐNG HỆT (md5 bằng nhau cả 3 kiểu), tốc độ
   1,107×/1,110×/1,104×, tiết kiệm ~67–72 µs/vòng 141 điểm; lab drawGraph đầy
   đủ (median 31 lần xen kẽ, 5 kịch bản như 21:46/22:12/22:37): log lệnh canvas
   GIỐNG HỆT ở cả 5 kịch bản cả 3 lần (S1/S2/S4 md5 652d3a91… 4223 lệnh, S3
   52889975… 3935 lệnh, S5 91141a49… 4223 lệnh — đúng md5 các vòng trước);
   tốc độ S1 nóng FFT-on 1,099×/1,050×/1,049×, S4 resize 1,062×/1,037×/
   1,068×, S5 kéo band 1,037×/1,011×/1,028×; S2 lạnh ~1,0× (loãng vì
   gridTotalDb tính lại ~20 ms) và S3 FFT-off 1,018×/0,998×/0,988× (vòng phổ
   không chạy ở S3 nên dao động quanh 1,0× là đúng kỳ vọng — không hồi quy).
   Không chạm solver/WASM/FIR/QA; aeV1/aeV2/aeV3 không đổi theo cấu trúc (chỉ
   đổi cách tính tọa độ y của lớp phổ khi vẽ).
   Giới hạn: như các vòng D trước — lab dùng canvas mock no-op nên trong
   trình duyệt thật lợi ích thực nhỏ hơn con số lab (phần vẽ JS vẫn giảm đúng
   ngần ấy, ~70 µs/khung ở FFT-on).
   Ý tưởng lượt kế: hướng C — rà soát isoPhonFromSpl trên lưới phon (ý tưởng
   treo từ 13:08/20:19; nhánh C đang có 2 lượt không vá liên tiếp 19:31/20:19
   nên nếu lượt C kế cũng không vá thì nhánh C tạm dừng theo luật 3 lượt);
   hoặc hướng D — đo measureFps/specDraw trên phổ thật. --- */
      if (!drawGraph._specPts || drawGraph._specPts.length < 282) drawGraph._specPts = new Float64Array(282);
      var specPts = drawGraph._specPts;
      var _sl1=specData.length-1, _fgx2=_fftSpecGrid.xs, _fgb2=_fftSpecGrid.bins;
      for (var sk=0; sk<=140; sk++){
        /* (vong tu dong 00:12 2026-12-18 nhom D - AP DUNG v1045): vong pho FFT drawGraph 141 diem/khung Math.min(_fgb2[sk],_sl1) -> _fb>_sl1?_sl1:_fb (bins Float64Array, _sl1 nguyen >=-1; NaN/-0/Inf/phan so cho cung chi so nhu Math.min). Lab flat single-realm x2 process (hidden_files/run_20261218_0012_D/lab/lab.js): parity 1128000/1128000 0 bad ca hai (specData 0..4096, bin NaN/Inf/-0/1e308/subnormal/vuot); bench ABBA 15 vong segment median fft2048 1,015/1,022x, fft8192 1,018/1,026x, fft512 1,013/1,015x thang 11-15/15, acc bang nhau. aeV3 khong doi theo cau truc (drawGraph ngoai duong aeSolve <=10 band; gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
        var _fb=_fgb2[sk]; var sv=(specData[_fb>_sl1?_sl1:_fb]||0)/255;
        specPts[2*sk]=_fgx2[sk]; specPts[2*sk+1]=Y(-26 + sv*34);
      }
      gtx.beginPath(); gtx.moveTo(specPts[0], specPts[1]); for (var _spi=1; _spi<=140; _spi++) gtx.lineTo(specPts[2*_spi], specPts[2*_spi+1]);
      gtx.lineTo(padL+gw,padT+gh); gtx.lineTo(padL,padT+gh); gtx.closePath();
      gtx.fillStyle="rgba(240,228,66,0.10)"; gtx.fill();
      gtx.beginPath(); gtx.moveTo(specPts[0], specPts[1]); for (var _spi2=1; _spi2<=140; _spi2++) gtx.lineTo(specPts[2*_spi2], specPts[2*_spi2+1]);
      gtx.strokeStyle="rgba(240,228,66,0.55)"; gtx.lineWidth=1.2; gtx.stroke();
    } else {
      gtx.strokeStyle="rgba(240,228,66,0.35)"; gtx.setLineDash(_dash35);
      gtx.beginPath(); gtx.moveTo(padL, Y(-26)); gtx.lineTo(padL+gw, Y(-26)); gtx.stroke(); gtx.setLineDash(_emptyDash);
      gtx.fillStyle="rgba(240,228,66,0.6)"; gtx.font="10.5px 'IBM Plex Mono', monospace"; gtx.textAlign="left";
      gtx.fillText("Phổ FFT: chưa có tín hiệu — khởi tạo engine & phát nhạc để xem phổ trực tiếp", padL+8, Y(-26)-6);
    }
    gtx.restore();
  }
  var dim = bypass ? 0.25 : 1;
  /* band đang chọn (nét đứt) */
  gtx.globalAlpha = 0.8*dim;
  /* Đường band đang chọn dùng lại mảng đáp tuyến từng band của gridTotalDb
     (vòng tự động 21:46, hướng D): drawGraph đã gọi gridTotalDb(GRAPH_N, fs)
     ngay trước đó nên GRID_TOT[GRAPH_N].arrs[selBand] luôn khớp band hiện tại
     (khóa theo đúng tham số band; đổi band/fs/tham số -> gridTotalDb tính lại).
     Đường JS cho đúng từng bit như bandDbAt; khi WASM SIMD bật, mảng dùng f32
     (lệch <= 0,05 dB theo ngưỡng wasmV1, thường 0,0025 dB) — trong dung sai
     hiển thị đã chấp nhận cho các đường tổng. Thiếu mảng -> bandDbAt như cũ. */
  var _bArr = (selBand >= 0 && selBand < bands.length && typeof GRID_TOT !== "undefined" && GRID_TOT[GRAPH_N] && GRID_TOT[GRAPH_N].arrs) ? GRID_TOT[GRAPH_N].arrs[selBand] : null;
  curve(function(f, k){ var ix = (typeof k === "number" && k >= 0 && k <= GRAPH_N) ? k : -1; return (ix >= 0 && _bArr) ? _bArr[ix] : bandDbAt(selBand, f, displayFs); }, "#8b95a3", 1.2, _dash54, null);
  /* ===== Lớp AutoEQ (Giai đoạn 2): Đáp tuyến tai nghe / Target / Tai nghe sau EQ — chuẩn hoá 0 dB @ 1 kHz ===== */
  if (typeof AE!=="undefined" && AE && AE.rawFn){
    gtx.globalAlpha = 1;
    /* Chặng 5.5: cache giá trị AE.rawFn/smFn/tgtFn trên đúng lưới 881 điểm của
       curve() (fMin..fMax, N=GRAPH_N); khóa bằng đồng nhất hàm — đổi tai nghe hay
       target tạo closure mới nên cache tự dựng lại. curve() luôn truyền chỉ số lưới k nên 3 closure đọc trực tiếp _gc.raw[k]/tgt[k]/sm[k] (vòng tự động 07:24, hướng D): nhánh tra Map/fallback cũ không bao giờ kích hoạt từ curve() nên đã bỏ cùng _gMap — cùng giá trị từng bit với bản cũ cho mọi k=0..880. */
/* --- Mở rộng 2026-11-23 (vòng tự động 11:20, hướng D — ÁP DỤNG, vá code): Lượt nhóm D (sau C 11:15, ÁP DỤNG). File Drive tải về (fileId 1TAhnChBQPRlbsrMUOhq5ZF3tHWHGIvbi, sửa 11:15:48+07, 6.097.727 byte / 24.997 dòng, md5 e18a77785ab9e0919ad5c250dd052f43, version 116) khớp từng byte bản cục bộ — không có thay đổi ngoài; backup pre-download/pre-insert lưu tại ~/workspace/autoeq/backups/*2026-11-23_1119*. Ứng viên D duy nhất: dựng AE_GRID_CACHE bằng mảng tiền cấp phát new Array(GRAPH_N+1) + ghi theo chỉ số thay vì push — cùng thứ tự ghi 0..880 nên raw/sm/tgt giống từng bit (mảng thường giữ nguyên mọi giá trị kể cả undefined/NaN/-0/±Inf như push); 3 closure đọc _gc.raw[k]/tgt[k]/sm[k] không đổi. Lab Node trên khối trích verbatim (harness.js + verify_patched.js trong hidden_files/run_20261123_1119/, 2 lần chạy độc lập): parity 2.643 kiểm tra GIỐNG TỪNG BIT cả 2 lần (Object.is, 0 lệch; gồm biên undefined/NaN/-0/±Inf và kiểm chứng lại trên file ĐÃ VÁ 2.643/2.643); tốc độ dựng cache paired-median xen kẽ 15 vòng × 2000 rep: lần 1 1,5460× (thắng 15/15), lần 2 1,5490× (thắng 15/15) — ~170 µs → ~94 µs mỗi lần dựng với fn nội suy mẫu; lợi ích thực trên đường cache-miss (đổi tai nghe/target) nhỏ hơn vì fn thật đắt hơn fn mẫu. Không chạm solver/WASM/FIR/QA; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. QA: 44/44 hàm/biến bảo vệ, 62/62 ID DOM, 21/21 khối script node --check PASS, thẻ HTML như backup pre-insert, diff đúng 1 hunk (2 dòng code), H1-H17 còn nguyên. Lượt kế: nhóm A. --- */
    if (!AE_GRID_CACHE || AE_GRID_CACHE.rawFn !== AE.rawFn || AE_GRID_CACHE.smFn !== AE.smFn || AE_GRID_CACHE.tgtFn !== AE.tgtFn){
      var _gRaw = new Array(GRAPH_N+1), _gSm = new Array(GRAPH_N+1), _gTgt = new Array(GRAPH_N+1);
      for (var _gk = 0; _gk <= GRAPH_N; _gk++){
        var _gf = _gridF[_gk];
        _gRaw[_gk] = AE.rawFn(_gf); _gSm[_gk] = AE.smFn ? AE.smFn(_gf) : 0; _gTgt[_gk] = AE.tgtFn ? AE.tgtFn(_gf) : 0;
      }
      AE_GRID_CACHE = { rawFn: AE.rawFn, smFn: AE.smFn, tgtFn: AE.tgtFn, raw: _gRaw, sm: _gSm, tgt: _gTgt };
    }
    var _gc = AE_GRID_CACHE;
    if (AE.show.raw) curve(function(f, k){ return _gc.raw[k]; }, "#d7dee8", 1.3, _dash23, null);
    if (AE.show.target && AE.tgtFn) curve(function(f, k){ return _gc.tgt[k]; }, "#3ddc84", 1.8, _dash74, null);
    if (AE.show.eq && AE.tgtFn) curve(function(f, k){ return _gc.sm[k] + (bypass ? 0 : totalArr[k]); }, "#ff8c42", 2.0, null, null);
  }
  /* Lớp đường lọc EQ (Giai đoạn 4: bật/tắt riêng) — EQ tổng + EQ kèm pre-amp/trim */
  if (typeof LYR==="undefined" || LYR.filter){
    gtx.globalAlpha = 0.75*dim;
    curve(function(f, k){ return totalArr[k]+pre; }, "#ffb224", 1.3, null, null);
    gtx.globalAlpha = dim;
    curve(function(f, k){ return totalArr[k]; }, "#3fd2dc", 2.4, null, "rgba(63,210,220,0.10)");
  }
  gtx.globalAlpha = 1;
  /* marker đỉnh dương */
  if (maxPosDb>0.05 && !bypass){
    var mx=X(Math.max(fMin,Math.min(fMax,maxPosFreq))), my=Y(maxPosDb);
    gtx.fillStyle="#ffb224"; gtx.beginPath(); gtx.arc(mx,my,3.5,0,7); gtx.fill();
  }
  /* hover */
  if (hoverF){
    var hx=X(hoverF);
    gtx.strokeStyle="#4a5566"; gtx.beginPath(); gtx.moveTo(hx,padT); gtx.lineTo(hx,padT+gh); gtx.stroke();
    var hv=totalDbAt(hoverF, displayFs);
    gtx.fillStyle="#3fd2dc"; gtx.beginPath(); gtx.arc(hx,Y(hv),4,0,7); gtx.fill();
  }
  /* marker notch cá nhân (Giai đoạn 3) */
  if (typeof PSY!=="undefined" && PSY && PSY.notch.on && !PSY.bypassAll){
    var nx=X(Math.max(fMin,Math.min(fMax,PSY.notch.freq)));
    gtx.strokeStyle="rgba(255,93,93,.6)"; gtx.setLineDash(_dash34);
    gtx.beginPath(); gtx.moveTo(nx,padT); gtx.lineTo(nx,padT+gh); gtx.stroke(); gtx.setLineDash(_emptyDash);
    gtx.fillStyle="#ff5d5d"; gtx.font="10.5px 'IBM Plex Mono', monospace"; gtx.textAlign="center";
    gtx.fillText("notch cá nhân "+Math.round(PSY.notch.freq)+" Hz", nx, padT+11);
  }
  /* ===== Duong bao Dynamic EQ realtime (Lo trinh v2 · Nhom 1): offset tu
     worklet (dynMeter, moi 24 block) ve tai tan so band: doan noi gain tinh
     toi gain tinh + offset, cham tai dau offset; chi khi engine chay, IIR,
     khong bypass. Khi chua co du lieu worklet thi khong ve gi (khong bia). */
  if (typeof dynMeter !== "undefined" && dynMeter && dynMeter.off && typeof PSY !== "undefined" && PSY && !PSY.bypassAll && !bypass){
    for (var di2=0; di2<bands.length; di2++){
      var dd = PSY.dyn[di2];
      if (!dd || !dd.on || !bands[di2].on) continue;
      var off2 = dynMeter.off[di2];
      if (!isFinite(off2)) continue;
      var bf = Math.max(fMin, Math.min(fMax, bands[di2].freq));
      var bx = X(bf), yStatic = Y(Math.max(dbMin, Math.min(dbMax, bands[di2].gain))), yOff = Y(Math.max(dbMin, Math.min(dbMax, bands[di2].gain + off2)));
      gtx.strokeStyle = "rgba(244,114,182,0.9)"; gtx.lineWidth = 1.5;
      gtx.beginPath(); gtx.moveTo(bx, yStatic); gtx.lineTo(bx, yOff); gtx.stroke();
      gtx.fillStyle = "#f472b6"; gtx.beginPath(); gtx.arc(bx, yOff, 3.5, 0, 7); gtx.fill();
      if (di2 === selBand){
        gtx.fillStyle = "#f472b6"; gtx.font = "10.5px 'IBM Plex Mono', monospace"; gtx.textAlign = "center";
        gtx.fillText("dyn " + (off2 >= 0 ? "+" : "") + off2.toFixed(1) + " dB", bx, yOff - 8);
      }
    }
  }
  /* ===== Node EQ kéo-thả (Giai đoạn 4) ===== */
  if (typeof drawEqNodes==="function") drawEqNodes(gtx, X, Y);
  graph._X=X; graph._Y=Y; graph._dims={padL:padL,padT:padT,gw:gw,gh:gh,fMin:fMin,fMax:fMax,dbMin:dbMin,dbMax:dbMax};
}
var _gtipEl = $("gtip"), _hoverReadEl = $("hoverRead"); /* vong tu dong 16:41 2026-12-16 nhom D (v816): cache gtip/hoverRead (phan tu tinh index.html, $ la getElementById thuan) - mousemove/mouseleave do thi dung lai thay 2 lan truy van moi su kien; thieu phan tu van nem TypeError khi su kien xay ra nhu cu. Lab flat single-realm x2 process: parity 20000/20000 0 bad ca hai (fuzz clientX bien NaN/Inf + thieu tung phan tu + khong _dims, $ calls 42115->0); bench ABBA 15 vong segment (move trong + move ngoai + leave) median n20000 1,161/1,059x, n50000 1,185/1,058x thang 11-15/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (hover UI ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
graph.addEventListener("mousemove", function(e){
  var r=graph.getBoundingClientRect(), d=graph._dims; if(!d) return;
  var x=e.clientX-r.left;
  var t=(x-d.padL)/d.gw;
  if (t<0||t>1){ hoverF=null; _gtipEl.style.display="none"; _hoverReadEl.textContent=""; drawGraph(); return; }
  var f=d.fMin*Math.exp(t*6.907755278982137); /* (vòng tự động 23:41 nhóm D 2026-12-14 — ÁP DỤNG v414: hover mousemove d.fMin*Math.pow(d.fMax/d.fMin,t) -> d.fMin*Math.exp(t*6.907755278982137) (ln1000 vì fMin/fMax cố định 20/20000 trong drawGraph, t đã kẹp [0,1] ở nhánh trên; cùng hằng số v398/v402/v406). Lab flat single-realm biểu thức thật x2 process: parity 500.008 ca (lưới 100.001 điểm t + biên + fuzz 400.000) 205.578 giống từng bit, lệch tương đối tối đa 9,57e-16 (1,46e-11 Hz), 0 mismatch phi hữu hạn, 1 ca lệch Math.round hiển thị ở đúng biên .5; bench ABBA 15 vòng median 1,221x/1,209x thắng 14/15 cả hai. aeV3 không đổi theo cấu trúc (hover ngoài đường aeSolve <=10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM.) */
  hoverF=f;
  var v=totalDbAt(f, displayFs);
  var tip=_gtipEl;
  tip.style.display="block";
  tip.style.left=Math.min(r.width-140, x+14)+"px"; tip.style.top="10px";
  var _hf=fmtFreq(f), _hd=fmtDb(v); /* vong tu dong 18:43 2026-12-17 nhom D (v1027): hover mousemove tinh fmtFreq(Math.round(f))/fmtDb(v) 2 lan (gtip + hoverRead) -> hoist _hf/_hd 1 lan; fmtFreq da Math.round ben trong (idempotent ke ca NaN/Inf/-0) nen chuoi giong tung ky tu, fmt thuan khong side-effect, thu tu gan innerHTML truoc textContent (va diem nem khi thieu hoverRead) giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261217_1841_D/lab/lab.js): parity 20000/20000 0 bad ca hai (bien NaN/Inf/-0/999.5/subnormal/1e308 + fuzz, ke ca null hoverRead); bench ABBA 15 vong segment median n20000 1,663/1,643x, n50000 1,637/1,584x, n200000 1,631/1,611x thang 14-15/15, acc bang nhau. aeV3 khong doi theo cau truc (hover UI ngoai duong aeSolve <=10 band; gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
  tip.innerHTML='<span class="f">'+_hf+'</span> · '+_hd+' dB';
  _hoverReadEl.textContent = "Con trỏ: "+_hf+" → "+_hd+" dB";
  drawGraph();
});
graph.addEventListener("mouseleave", function(){ hoverF=null; _gtipEl.style.display="none"; _hoverReadEl.textContent=""; drawGraph(); });
window.addEventListener("resize", drawGraph);

/* ---------------- Meters + spectrum loop ---------------- */
$("ceilMark").style.left = "calc("+(( (0-(-18))/18 )*0 + 91.7)+"%)"; /* vị trí tương đối của -1 dB trên thang -18..0 */
function dbBar(v){ /* thang hiển thị -60..+3 dB */
  if (!isFinite(v)) return 0;
  var _dbx = (v+60)*1.5873015873015872; /* vong tu dong 04:05 2026-12-17 nhom D (v936): (v+60)/63*100 + Math.max/min -> nhan hang 100/63 + clamp ternary (meterLoop goi 2 lan/khung); isFinite guard giu nguyen, ep kieu chuoi nhu cu, lech toi da 1,4e-14 (chi chieu rong % hien thi). Lab flat single-realm x2 process (hidden_files/run_20261217_0401_D/lab/lab3.js): parity 200018/200018 0 bad ca hai (bien -60/+3/NaN/Inf/null/chuoi/bool + fuzz 200000), bit-identical 148935, maxDiff 1,42e-14; bench ABBA 15 vong median 1,302/1,294x thang 14/15 ca hai. Ung vien bac cung luot: batchRenderList list.forEach->for let p (0,80-0,98x), host clone map->for js/07 (0,90-0,95x). aeV3 khong doi theo cau truc (dbBar meter UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
  return _dbx < 0 ? 0 : (_dbx > 100 ? 100 : _dbx);
}
var specData = null;
var meterRunning = false;
function startMeterLoop(){
  if (meterRunning) return;
  meterRunning = true;
  requestAnimationFrame(meterLoop);
}
function meterLoop(){
  /* (vòng tự động 22:35 nhóm D 2026-12-14 — ÁP DỤNG v394: 20*Math.log10(x) -> 8.685889638065035*Math.log(x) (20/ln10) ở 2 điểm po/tp của meterLoop, chạy mỗi khung hình; nhánh x>0/-Infinity giữ nguyên. Lab flat single-realm biểu thức thật verbatim x2 process: parity 600.015 ca (lưới 1e-6..4 + biên 0/-0/âm/subnormal/1e308/±Inf/NaN + fuzz 400.000) lệch tối đa 1,82e-12 dB (ở x cực lớn ngoài dải peak thật), 0 mismatch phi hữu hạn, 0 lệch toFixed(1) hiển thị; bench ABBA 15 vòng median 1,277x/1,287x thắng 12/15 và 15/15. aeV3 không đổi theo cấu trúc (meterLoop ngoài đường aeSolve <=10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM.) */
  var po = meter.peakOut>0 ? 8.685889638065035*Math.log(meter.peakOut) : -Infinity;
  var tp = meter.tp>0 ? 8.685889638065035*Math.log(meter.tp) : -Infinity;
  /* Tối ưu độ mượt (2026-10-31): cache phần tử DOM và chỉ ghi khi giá trị
     thật sự đổi — trước đây mỗi khung hình ghi lại toàn bộ text/class dù
     trang đang idle, buộc trình duyệt tính lại style liên tục. */
  /* (vong tu dong 17:40 2026-12-16 nhom D - AP DUNG v828): meterLoop chay moi khung hinh
     nhung con $(psDynLive) (khi dynMeter) + $(spec) + sc.getContext("2d") moi khung;
     nay cache dyn/sc vao meterLoop._els san co va sx luoi (chi lay context khi chua co,
     getContext tra null/nem thi khung sau thu lai nhu cu). Phan tu tinh index.html,
     $ la getElementById thuan; thieu phan tu van nem TypeError tai dung diem ghi/lay
     context cu. Lab flat single-realm ham that verbatim x2 process
     (hidden_files/run_20261216_1737_D/lab/): parity 20000/20000 0 bad ca hai (fuzz
     peak/tp/limiter/dyn/PSY/analyser/fs/dpr + thieu tung id + getContext null/nem,
     snapshot text/class/style/canvas/ctx-calls/raf/draw); trang thai on dinh moi khung
     $ 2->0 (dyn bat) / 1->0 (dyn tat), getContext 1->0; bench segment ABBA 15 vong
     median n50000 5,111/5,167x n200000 5,260/5,230x thang 15/15 (mock $/getContext re
     hon trinh duyet that); bench toan ham ~1,00-1,03x vi vong pho 56 cot chi phoi.
     aeV3 khong doi theo cau truc (meterLoop ngoai duong aeSolve <=10 band; gan nhat
     468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
  if (!meterLoop._els) meterLoop._els = { po:$("mPeakOut"), tp:$("mTp"), pb:$("mPeakBar"), tb:$("mTpBar"), b:$("limBadge"), gr:$("kvGr"), dyn:$("psDynLive"), sc:$("spec"), last:{} };
  var _me = meterLoop._els, _ml = _me.last;
  /* vong tu dong 05:37 2026-12-17 nhom D (v948): meterLoop chay moi khung hinh nhung meter chi cap nhat moi 24 block (3072 mau ~64 ms @48k) nen po/tp/grDb lap lai ~3-4 khung; khoa gop _ml._poK/_tpK/_grK/_grL trung thi bo qua dung lai 5 chuoi toFixed/dbBar (chuoi trong _ml da ghi DOM, ghi de ngoai cung khong duoc ghi lai nhu cu vi _ml.*T bang chuoi tinh lai), lech thi chay dung duong cu roi luu khoa sau khi gr xong (nem loi thi khong luu khoa); grDb khong phai so khong bao gio trung khoa. Lab flat single-realm x2 process (hidden_files/run_20261217_0532_D/lab/lab4.js): parity 24012/24012 0 bad ca hai (chuoi 6 buoc, bien NaN/Inf/-0/1e21, ghi de DOM ngoai, grDb khong phai so); bench ABBA 15 vong segment median khong doi 23,330/23,174x, doi moi 4 khung 1,528/1,537x thang 14-15/15, doi moi khung 0,941/0,931x (chi khi fs cao/meter cap nhat tung khung). aeV3 khong doi theo cau truc (meter UI ngoai duong aeSolve <=10 band; gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
  var _mHit = _ml._poK===po && _ml._tpK===tp && _ml._grK===meter.grDb && _ml._grL===limiterOn && typeof meter.grDb==="number" && _ml.poT!==undefined;
  if (!_mHit){
  var _poT = (isFinite(po)? po.toFixed(1):"−∞")+" dBFS"; if (_ml.poT!==_poT){ _ml.poT=_poT; _me.po.textContent=_poT; }
  var _tpT = (isFinite(tp)? tp.toFixed(1):"−∞")+" dBTP"; if (_ml.tpT!==_tpT){ _ml.tpT=_tpT; _me.tp.textContent=_tpT; }
  var _pbW = dbBar(po)+"%"; if (_ml.pbW!==_pbW){ _ml.pbW=_pbW; _me.pb.style.width=_pbW; }
  var _tbW = dbBar(tp)+"%"; if (_ml.tbW!==_tbW){ _ml.tbW=_tbW; _me.tb.style.width=_tbW; }
  }
  var b=_me.b, _bS = !limiterOn ? 0 : (meter.active ? 1 : 2);
  if (_ml.bS!==_bS){ _ml.bS=_bS;
    if (_bS===0){ b.textContent="ĐÃ TẮT"; b.className="limbadge"; }
    else if (_bS===1){ b.textContent="ĐANG GIẢM GAIN"; b.className="limbadge on"; }
    else { b.textContent="ĐANG NGHỈ"; b.className="limbadge"; }
  }
  if (!_mHit){ var _grT = (limiterOn? meter.grDb.toFixed(1):"0.0")+" dB"; if (_ml.grT!==_grT){ _ml.grT=_grT; _me.gr.textContent=_grT; } _ml._poK=po; _ml._tpK=tp; _ml._grK=meter.grDb; _ml._grL=limiterOn; }
  /* Dynamic EQ realtime: readout band dang chon + ve lai do thi toi da
     ~8 lan/giay de thay duong bao offset ma khong keo do thi xuong duoi 60fps. */
  if (typeof dynMeter !== "undefined" && dynMeter && dynMeter.off){
    var dSel = (typeof PSY !== "undefined" && PSY && PSY.dyn) ? PSY.dyn[selBand] : null;
    if (dSel && dSel.on && bands[selBand] && bands[selBand].on && isFinite(dynMeter.off[selBand]) && isFinite(dynMeter.lvl[selBand])){
      _me.dyn.textContent = "offset " + fmtDb(dynMeter.off[selBand], 1) + " dB · detector " + fmtDb(dynMeter.lvl[selBand], 1) + " dBFS";
    } else {
      _me.dyn.textContent = "—";
    }
    var nowDyn = (typeof performance !== "undefined" && performance.now) ? performance.now() : 0;
    if (dSel && dSel.on && (!meterLoop._lastDynDraw || nowDyn - meterLoop._lastDynDraw > 120)){
      meterLoop._lastDynDraw = nowDyn;
      if (typeof drawGraph === "function") drawGraph();
    }
  }
  /* spectrum */
  if (!_me.sx) _me.sx = _me.sc.getContext("2d");
  var sc=_me.sc, sx=_me.sx;
  var dpr=window.devicePixelRatio||1;
  var W=sc.clientWidth, H=74;
  if (sc.width !== W*dpr){ sc.width=W*dpr; sc.height=74*dpr; }
  sx.setTransform(dpr,0,0,dpr,0,0);
  sx.clearRect(0,0,W,H);
  if (analyser && engineReady){
    if (!specData) specData=new Uint8Array(analyser.frequencyBinCount);
    analyser.getByteFrequencyData(specData);
    var bars=56;
    /* (vòng tự động 05:24, hướng D — ÁP DỤNG, vá code): cache bin phổ 56 cột của meterLoop — bin chỉ phụ thuộc (displayFs, analyser.fftSize) nên tính MỘT lần theo đúng 2 khóa đó (cache meterLoop._specBins, khóa fs + fftSize) thay vì 56× Math.pow + Math.floor mỗi khung; thân vòng còn lại (Math.min theo specData.length, /255, Math.max, fillStyle, fillRect) giữ nguyên từng ký tự nên lệnh vẽ giống từng bit. Lab Node 3 lần chạy: 40/40 cấu hình giống từng bit (6 fixture phổ × 5 cấu hình fs/fftSize + rỗng/độ dài 1, cả cache lạnh và nóng; kiểm chứng lại trên chính đoạn trích từ file đã vá: 40/40, gồm cả đổi fs giữa chừng); vòng thuần 14,9–16,1× (15/15 vòng), vòng đầy đủ mock canvas 1,11–1,37× (11–12/15 vòng). QA: 44/44 hàm/biến bảo vệ, 62/62 ID DOM, 21/21 khối script node --check PASS, thẻ HTML như backup pre-insert, diff đúng 1 hunk, H1–H17 còn nguyên; Headless Chrome vẫn bị chặn (Hatch WebGL) nên QA trình duyệt đầy đủ gần nhất vẫn 23:37 ngày 2026-11-11 (55/57 pass, aeV3 468/482 ms < 500 ms); aeV3 không đo lại (vá không chạm solver). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm A. */
    /* (vòng tự động 22:48 nhóm D 2026-12-14 — ÁP DỤNG v398: dựng bin phổ 56 cột meterLoop (đường cache lạnh khi đổi fs/fftSize) 20*Math.pow(1000,_si/bars) -> 20*Math.exp(_si*6.907755278982137/bars) (ln1000). Lab flat single-realm biểu thức thật x2 process: parity 200.056 ca (56 điểm thật + fuzz 200.000 bars/si) 70.408 giống từng bit, lệch tương đối tối đa 1,55e-15; bin 5.376/5.376 giống hệt (12 fs 8k-384k x 8 fftSize 256-32768 x 56 cột); bench ABBA 15 vòng dựng bin median 1,185x/1,224x thắng 14/15 và 15/15. Đường cache nóng không đổi. aeV3 không đổi theo cấu trúc (meterLoop ngoài đường aeSolve <=10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM.) */
    if (!meterLoop._specBins || meterLoop._specBins.fs!==displayFs || meterLoop._specBins.n!==analyser.fftSize){
      var _sb=new Int32Array(bars);
      for (var _si=0;_si<bars;_si++){ var _sf=20*Math.exp(_si*6.907755278982137/bars); _sb[_si]=Math.floor(_sf/displayFs*analyser.fftSize); }
      meterLoop._specBins={fs:displayFs,n:analyser.fftSize,bins:_sb};
    }
    var _sbins=meterLoop._specBins.bins;
    /* (vong tu dong 06:59 2026-12-16 nhom D - AP DUNG v718): vong pho meterLoop
       hoist _sbw=W/bars (truoc tinh 2 lan/bar) + _sl1=specData.length-1 (truoc
       doc moi bar) ra ngoai vong 56 bar/khung; _sbw la cung double W/bars nen
       i*_sbw+1 va _sbw-2 giong tung bit, specData la Uint8Array that da khoi tao
       ngay tren nen _sl1 khong doi trong vong, thu tu fillStyle/fillRect giu
       nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_0655_D/lab/lab3.js):
       parity 3000/3000 0 bad ca hai (fuzz specData 0/1/16/128/1024/2048, bin am/vuot,
       W 0/100/333/560/1024/NaN/Inf/am, so Object.is tung toa do fillRect);
       bench ABBA 15 vong segment median W560 1,046/1,134x, W1024 1,071/1,156x,
       W333 1,049/1,089x thang 10-15/15. Ung vien bac cung luot: syncBandUI
       gain.toFixed(1) cache gvs (parity 6008/6008, toan ham 1,002-1,020x nhieu),
       dbNormStr _str[_i] thay fromCharCode (0,77-0,99x cham hon). aeV3 khong doi
       theo cau truc (meterLoop ngoai duong aeSolve <=10 band; gan nhat 468/482 ms
       2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
    var _sbw=W/bars, _sl1=specData.length-1, _hm8=H-8;
    var _lastFill=null;
    for (var i=0;i<bars;i++){
      var bin=_sbins[i];
      var v=(specData[bin>_sl1?_sl1:bin]||0)/255;
      var _bh=v*_hm8, bh=_bh<2?2:_bh;
      var _fc = v>0.85 ? "#ff5d5d" : (v>0.6 ? "#ffb224" : "#2f7f86");
      if (_fc!==_lastFill){ sx.fillStyle=_fc; _lastFill=_fc; }
      sx.fillRect(i*_sbw+1, H-bh, _sbw-2, bh);
    }
  } else {
    sx.fillStyle="#3a4350"; sx.font="11px 'IBM Plex Mono',monospace";
    sx.fillText("Phổ tín hiệu — khởi tạo engine để xem", 10, H/2);
  }
  /* Chỉ chạy vòng lặp liên tục khi engine đang hoạt động;
     lúc idle trang đứng yên hoàn toàn. */
  if (engineReady) requestAnimationFrame(meterLoop);
  else meterRunning = false;
}

/* ---------------- Init UI ---------------- */
refreshDerived();
syncBandUI();
drawGraph();
updateLatency();
meterLoop(); /* vẽ meter/phổ placeholder một lần; vòng lặp chỉ chạy khi engine bật */
setTimeout(function(){ drawGraph(); }, 350); /* sau khi font tải xong */
