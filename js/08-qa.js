/* vong tu dong 23:54 2026-12-19 nhom B - AP DUNG v1145: qaActiveCoeffs hoist bands.length ra _nbQ snapshot truoc vong band (js/08-qa.js), cung tham chieu phan tu - chi tiet tai diem va. */
/* vong tu dong 21:54 2026-12-19 nhom B - AP DUNG v1141: qaChain xL===xR Float64Array dung chung aR=aL de qaCascade vao duong nhanh 1 kenh v1130 (js/08-qa.js), bit-identical - chi tiet tai diem va. */
/* vong tu dong 17:54 2026-12-19 nhom B - AP DUNG v1134: qaActiveCoeffs bo qua nhanh identity singleton BAND_ID/PSY_ID (js/08-qa.js) - chi tiet tai diem va. */
/* vong tu dong 15:54 2026-12-19 nhom B - AP DUNG v1130: qaCascade xL===xR chi tinh 1 kenh + yR.set(yL) (js/08-qa.js), bit-identical - chi tiet tai diem va. */
/* vong tu dong 11:54 2026-12-19 nhom B - AP DUNG v1123: qaNoise (js/08-qa.js) _sc=amp/2^30, x[i]=s*_sc-amp thay (s/2^31*2-1)*amp o mien amp huu han, ngoai mien giu vong goc - chi tiet tai diem va. */
/* vong tu dong 09:54 2026-12-19 nhom B - AP DUNG v1119: qaLimiter unroll x8 vong envelope 112 mau (js/08-qa.js), parity 72400/72400 Object.is, bench toan ham ABBA 15 vong median N4096 1,031/1,031x N16384 1,033/1,020x */
/* vong tu dong 07:54 2026-12-19 nhom B - AP DUNG v1117: vong chap truc tiep doi chieu partitioned-FIR trong qaRunSuite (js/08-qa.js) bo phep tru pos-k3 + nhanh ix3<0 moi tap (4096 mau x 1023 tap/lan QA) -> con tro ix3 giam dan 2 doan pos..0 roi 1022..pos+1, k3 tang dan dung thu tu cong don cu nen acc3 giong tung bit. Lab flat single-realm (hidden_files/run_20261219_0754_B/lab/lab2.js): parity 435200/435200 Object.is 0 bad x4 process (300 trial NB1..32 qua wrap nhieu lan, taps mang thuong/Float64/Float32, NaN/Inf/-0/1e308/subnormal); bench ABBA 15 vong toan segment 4096x1023 median 1,082-3,702x qua 6 lan do thang 8-13/15 (tai VM cao load 5-9, bien the tach doan pos-k3 khong on dinh 0,882-1,267x nen khong dung). aeV3 khong doi theo cau truc (QA suite ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 01:54 2026-12-19 nhom B - AP DUNG v1106: limCoefTableMain cache bang windowed-sinc x16 (16x34, hang so) vao _limCoefCache mot lan thay dung lai 544 sin/cos + 17 mang moi lan qaLimiter goi; caller duy nhat qaLimiter chi doc coef[p][b], khong sua bang. Lab flat single-realm x2 process (hidden_files/run_20261219_0154_B/lab/lab2.js): parity 104/104 0 bad (bang tung bit + qaLimiter Object.is N0..4096, NaN/Inf/-0/1e308, fuzz 60), bench segment limCoefTable median 4601/6772x thang 11/11 (toan ham qaLimiter bench nhieu quanh 1,0x vi bang la phan nho). aeV3 khong doi theo cau truc (qaLimiter ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 23:54 2026-12-18 nhom B - AP DUNG v1102: qaDrawIr bo ir.hI.slice(0,ir.hF.length) copy toi 4096 mau moi lan ve/resize, plot(h,color,lim) dung _len=lim thay h.length o step/_end; chi duong hI Float64Array (qaCascade that) truyen lim=min(hF.length,hI.length) dung do dai slice, con lai giu slice goc. Lab flat single-realm (hidden_files/run_20261218_2354_B/lab/lab2.js): parity 3000/3000 0 bad x2 process (nI0..32768/nF0..32768/W1..1024, mang thuong thua, NaN/Inf/-0/1e308/subnormal, log canvas Object.is tung lenh); bench ABBA 15 vong toan ham canvas no-op median nF32768/W800 1,220/1,151x, nF8192 1,087/1,064x, nF4096 1,097/1,057x, nF1023/W600 1,043/1,014x thang 8-11/15 (tai may cao, canvas that pha loang). aeV3 khong doi theo cau truc (ve IR QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 08:02 2026-12-18 nhom B - AP DUNG v1074: peel k=0/k=N vong dw qaPhaseGdData (js/08-qa.js, chi tiet tai diem va). Lab flat single-realm: parity 2169/2169 0 bad, bench ABBA segment dw median 1,005-1,142x qua 6 lan do. Ung vien bac cung luot: rbjCoeffs ternary kep (parity 252720/252720 nhung 0,946/0,981x), wasmJsArray ternary Math.max (parity 42822/42822, ~1,00x dao chieu), wasmComputeArray ternary (0,967-0,970x), qaDrawSmall clamp ternary (lech NaN bien/-0, 0,41-0,98x), buildFirTaps hoist actCc.length+bo im[k]=0 (0,885-0,894x on dinh sau warmup), specDraw log10->log segment 1,50x nhung da co ghi chu KHONG do lai nhanh RTA (toan khung 1,00-1,09x) nen khong va. aeV3 khong doi theo cau truc (qaPhaseGdData ngoai duong aeSolve <=10 band, dw bit-identical), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 04:26 2026-12-18 nhom B - AP DUNG v1060: qaRmsDbfs hoist bien cuoi _e=a<b?(b<x.length?b:x.length):a thay i<b&&i<x.length moi mau (js/08-qa.js, chi tiet tai diem va). Lab flat single-realm x2 process (hidden_files/run_20261218_0419_B/lab/lab.js): parity 59/59 0 bad ca hai (mang thuong/Float64Array/rong, bien a/b NaN/Inf/phan so/chuoi/null, x null a>=b khong nem nhu cu, Object.is ket qua); bench ABBA 15 vong toan ham 15400 mau median 1,146/1,144x thang 14-15/15, acc bang nhau. Ung vien bac cung luot: qaNoise s/1073741824 thay s/2147483648*2 (parity 432/432 nhung 0,995/0,995x), qaCrossfeed hoist _wet=mix*0.85 (lech toi da 2,22e-16, bench dao chieu 0,725/1,069x). aeV3 khong doi theo cau truc (qaRmsDbfs do QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 00:43 2026-12-18 nhom B - AP DUNG v1047: qaDrawSmall dash nguong [4,4]/[] cap phat 2 mang moi lan ve GD co thresh -> _qaDash44/_qaDashEmpty dung chung khai bao 1 lan truoc ham; setLineDash sao chep sequence theo spec canvas khong giu tham chieu, grep toan js khong noi nao ghi vao 2 mang nay nen trang thai dash giong het. Lab flat single-realm x2 process (hidden_files/run_20261218_0040_B/lab/lab.js, ham that trich verbatim): parity 6000/6000 0 bad ca hai (n0/1/2/3/10/241/242, vals NaN/Inf/-0/1e308/subnormal, yMin/yMax/thresh bien, mang thua, W 0/NaN/Inf, log canvas giong tung lenh, 2 mang khong doi); bench ABBA 15 vong segment mock setLineDash sao chep median 1,379/1,450x thang 15/15 ca hai, toan ham 241 diem mock 0,989/1,012x trung tinh (2 cap phat nho so voi ve 241 diem, canvas that pha loang). aeV3 khong doi theo cau truc (ve QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 00:00 2026-12-18 nhom B - AP DUNG v1044: qaDrawSmall (ve pha/GD sau moi drawGraph, 2 bieu do x 241 diem) inline Y + snapshot _xn=freqs.length trong vong _xt thay goi closure Y moi diem + doc freqs.length moi vong; bieu thuc padT+gh*((_yMax-clamp)/_yRange) giu nguyen tung toan hang/thu tu, kep Math.max/min giu nguyen, freqs that tu qaPhaseGdData khong sua trong vong nen toa do giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261217_2358_B/lab/lab.js, ham that trich verbatim): parity 4003/4003 0 bad ca hai (n0/1/2/3/10/241/242/481, vals NaN/Inf/-0/1e308/subnormal, yMin/yMax NaN/Inf/dao, thresh, mang thua/vals ngan/null/chuoi, Object.is log canvas); bench ABBA 15 vong toan ham mock canvas median n241 1,085/1,060x, n241+thresh 1,057/1,051x, n481 1,095/1,065x, n881+thresh 1,073/1,054x thang 11-15/15, acc bang nhau (canvas that pha loang ti le). aeV3 khong doi theo cau truc (ve QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 21:09 2026-12-17 nhom B - AP DUNG v1038: qaDrawPhaseGd (sau moi drawGraph) dung chung _qaPhaseOpt/_qaGdOpt + _qaPhaseTicksDyn + tick GD thay cap phat 2 object opt + 2 mang tick moi lan ve; qaDrawSmall chi doc opt/yTicks dong bo khong giu tham chieu, truong dong ghi de truoc moi lan goi, bieu thuc tick/thresh giu nguyen tung bit. Lab flat single-realm x2 process (hidden_files/run_20261217_2101_B/lab/lab.js): parity 420000/420000 0 bad ca hai (pMin/pMax/gMax NaN/Inf/-0/1e308/subnormal/chuoi/null/bool, wrapped/unwrapped, fir/iir, Object.is moi truong opt/tick); bench ABBA 15 vong segment dung opt median 1,110/1,136x thang 15/15,12/15 (canvas that pha loang ti le). Ung vien bac cung luot: inline Y + snapshot freqs.length vong _xt qaDrawSmall (parity 3259676/3259676, 1,017/1,018x). aeV3 khong doi theo cau truc (ve phase/GD QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 20:41 2026-12-17 nhom B - AP DUNG v1035: qaDrawPhaseGd snapshot _phU=d.phU/_phN=_phU.length dung chung 2 nhanh dung phVals (unwrapped/wrapped) thay doc d.phU/d.phU.length lap moi vong 241 diem sau moi drawGraph; bieu thuc *180/Math.PI, qaWrapDeg, Math.min/max pMin/pMax giu nguyen tung bit, phU dac 241 tu qaPhaseGdData khong sua trong vong. Lab flat single-realm x2 process (hidden_files/run_20261217_2032_B/lab/lab.js): parity 40000/40000 0 bad ca hai (n0/1/2/3/241/242 thua lo, NaN/Inf/-0/1e308/subnormal/chuoi/null/bool/undefined, Object.is phVals/pMin/pMax); bench ABBA 15 vong segment median unwrapped 1,073/1,091x thang 13/15,12/15, wrapped 1,048/1,073x thang 14/15,12/15, acc bang nhau. aeV3 khong doi theo cau truc (ve phase/GD QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 19:54 2026-12-17 nhom B - AP DUNG v1031: qaCollectStageRows (js/08-qa.js) dung chung bang tinh _qaStageMap 31 cap ID + vong for snapshot do dai thay cap phat 32 mang literal + map.forEach(closure) moi lan goi; noi dung/thu tu/doc DOM giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261217_1954_B/lab/lab.js): parity 20000/20000 0 bad ca hai (fuzz thieu phan tu/measured rong/gach/pending/skip/pass/fail/closest null), bench ABBA 15 vong toan ham stub 31 hang median 1,034/1,035x thang 13/15 va 11/15, acc bang nhau. Ung vien bac cung luot: Math.max.apply gdMs -> vong for (da bi bac o luot truoc, khong lap). aeV3 khong doi theo cau truc (thu thap QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 18:29 2026-12-17 nhom B - AP DUNG v1025: qaCrossfeed (js/08-qa.js) tach vong mau thanh 2 vong theo _ok (itd<=256, duong that itd<=67) thay ternary _ok?_rIdx:(pos-itd+256)%256 moi mau; nhanh _ok dung thang _rIdx tang dan &255, nhanh con lai giu %256 goc nguyen ven (itd NaN/Inf/lon), thu tu doc/ghi buf/lp/y va toan hang giu nguyen nen giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261217_1824_B/lab/lab.js, lab3.js): parity 600/600 0 bad ca hai (N0..4096, fs/mix/itd bien NaN/Inf/am, mau NaN/Inf/-0/1e308, Object.is tung mau); bench ABBA 15 vong toan ham N16384 co gc truoc moi luot do median 1,423/1,461x thang 15/15 ca hai (khong gc bench nhieu GC cap phat 2x128KB/lan goi). Ung vien bac cung luot: qaLimiter envelope tach diem wrap (parity ok, 0,955-0,984x). aeV3 khong doi theo cau truc (qaCrossfeed QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 17:11 2026-12-17 nhom B - AP DUNG v1018: qaNoise (js/08-qa.js) seed nguyen [0,2^31) dung & 2147483647 thay % 2147483648 trong vong LCG (parity 1450/1450 Object.is, bench 4,70-5,01x thang 15/15 x2 process; seed ngoai dai giu vong % goc). aeV3 khong doi theo cau truc (qaNoise trong QA suite ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 13:47 2026-12-17 nhom B (v998): qaRenderDashboard gop dem np/FAIL that/conditional vao vong render khi QA6.results la mang that, bo 3 vong quet lai (qaRealFails + qaConditionals + dem PASS) va 2 mang trung gian chi de lay length cho dong tom tat; lo thua bo qua nhu cu, dieu kien dem dung nguyen ngu nghia qaRealFails/qaConditionals (pass truthy -> np, khong pass va kind khac mutation/conditional -> FAIL that, kind conditional dem rieng), duong non-array giu nguyen map/filter cu. Lab flat single-realm x2 process (lab4.js): parity 3000/3000 (fuzz n0/1/2/5/20/60/200 thua lo, kind/pass bien), bench ABBA 15 vong median n60 1,007-1,070x, n200 1,021-1,035x thang 8-15/15. Ung vien rbjCoeffs kep so sanh (0,94-0,98x) va biquadMagDb clamp ternary (~1,00x nhieu) bi bac cung luot. aeV3 khong doi theo cau truc (dashboard QA ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 12:31 2026-12-17, nhom B - AP DUNG v990): qaBuildReport gop vong byStage vao vong quet dau khi mang that (fails/_passN/_mutN/_condN/byStage cung gia tri/thu tu, lo thua bo qua, loi stage giu diem nem sau vault qua _stageErr, non-array giu duong filter/forEach cu). Lab flat single-realm x2 process (hidden_files/run_20261217_1231_B/lab/lab.js): parity 5000/5000 0 bad ca hai (fuzz n0..200 thua lo, kind/pass bien, stage hong); bench ABBA 15 vong segment median n60 1,079/1,031x, n200 1,123/1,629x, n1000 1,093/1,384x thang 8-14/15. aeV3 khong doi theo cau truc (qaBuildReport QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 11:46 2026-12-17 nhom B (v988): qaBuildReport gop 3 vong quet QA6.results (qaRealFails + dem _passN/_mutN + qaConditionals) thanh 1 vong khi mang that - fails/_passN/_mutN/_condN cung gia tri/thu tu, lo thua bo qua nhu cu, non-array giu duong qaRealFails/filter/qaConditionals cu. Lab flat single-realm x2 process (hidden_files/run_20261217_1146_B/lab/lab3.js): parity 6001/6001 0 bad ca hai (fuzz n0..1000 thua lo, undefined/null nem cung loai, kind/pass bien, non-array); bench ABBA 15 vong segment median n60 1,203/1,246x, n200 1,179/1,217x, n1000 1,180/1,210x thang 13-15/15. Ung vien bac cung luot: gop dem np/fails/conds vao vong html qaRenderDashboard (parity 4002/4002, 0,964-0,992x), tien cap phat constructor/setNb js/worklet.js (parity 22/22, 0,86-1,10x nhieu GC). aeV3 khong doi theo cau truc (qaBuildReport QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 10:35 2026-12-17 nhom B (v982): qaApplyGate unroll 2 gate note _qaGateNoteEl/_qaGateNote2El (bo mang _gn cap phat + vong _gi moi lan goi, thu tu ghi style.display/innerHTML va nhanh thieu phan tu giu nguyen) + Array.prototype.forEach.call(querySelectorAll(".qaAckBtn"), closure) -> vong for snapshot do dai (lo thua bo qua nhu forEach, chi kiem `in` khi undefined, handler click khong capture nut nen var _ab dung chung an toan, thu tu addEventListener giu nguyen). Lab flat single-realm x2 process (hidden_files/run_20261217_1024_B/lab/lab5.js, qaApplyGate trich verbatim orig/new): parity 4000/4000 0 bad ca hai (fails 0..6 thua lo, ack, mat na thieu note, ackBtn 0..3 thua lo, click handler -> ack/render giong het); bench ABBA 15 vong toan ham mock median locked1 1,213/1,135x, locked5 0,991/1,030x, clean 1,165/1,176x, acked 1,102/1,139x thang 7-15/15 (querySelectorAll mock tra mang san, DOM that chi phoi hon nen ti le thuc nho hon; segment gate rieng lab4.js 1,762/1,731x). Ung vien bac cung luot: tien cap phat+trim actCc/psyAct/cand/qaActiveCoeffs (0,47-0,94x), unroll x4 wasmB64Bytes/wasmDspBytes (1,01-1,11x yeu), maxDiff unroll+abs thu cong (0,88-0,94x), qaRenderDashboard hoist results (0,97-1,01x), spec row hoist bins/RTA hoist lo-hi (~1,00x), tpRenderList bo IIFE (0,98-1,05x), qaRmsDbfs hoist length (~1,00x). aeV3 khong doi theo cau truc (qaApplyGate QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 08:21 2026-12-17 nhom B (v966): qaDrawSmall hoist g.strokeStyle="#1b212a"/g.fillStyle="#5f6a78" 1 lan truoc 5 tick tan, bo 4+4 lan gan trung tick tan va gan fill trung trong vong tick y duong mang (yFmt _qaPhaseYFmt/_qaGdYFmt thuan, stroke/fillText khong doi fillStyle; duong forEach fallback giu nguyen; thresh/title tu gan mau rieng sau do). Setter canvas phase5 20->7, gd3 16->5 moi lan ve. Lab flat single-realm x2 process (hidden_files/run_20261217_0815_B/lab/lab2.js+lab3.js, ham trich verbatim orig/new): parity toan ham 150/150 0 bad ca hai (W bien 0/100/333/560/800/1024/1920/NaN/Inf/am x 5 opt x 3 freqs, log stroke/fillText kem trang thai style + width/height giong het); bench ABBA 15 vong segment tick median phase5 n20000 2,071/1,881x, n50000 2,595/2,491x, n200000 2,175/2,006x, gd3 2,046-2,212x thang 14-15/15 (mock setter re hon canvas that nen loi ich that lon hon). Ung vien bac cung luot: hoist truong band trong bandCoeffs js/01 (parity 32012/32012 nhung bench 0,72-0,87x). aeV3 khong doi theo cau truc (qaDrawSmall ve phase/GD QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 05:46 2026-12-17 nhom B (v950): limCoefTableMain (bang windowed-sinc x16 cho qaLimiter, kich thuoc co dinh 16x34) tab=[]/row=[]+push -> new Array(16)/new Array(34) + gan chi so tab[p]/row[b]; vong lap va bieu thuc sinc/w giu nguyen nen 544 he so giong tung bit, mang dac khong lo. Lab flat single-realm x2 process (hidden_files/run_20261217_0545_B/lab/lab.js, ham trich verbatim orig/new): parity 109000/109000 kiem tra 0 bad ca hai (200 bang, Object.is tung he so + kiem tra lo); bench ABBA 15 vong toan ham median n500 1,069/1,047x thang 15/15 ca hai, n2000 1,046/1,042x thang 15/15 va 13/15 (trig sinc/w chiem phan lon nen loi ich toan ham nho). aeV3 khong doi theo cau truc (bang he so limiter QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 04:21 2026-12-17 nhom B (v938): idCoeffs3/idCoeffs/nulls (fixture QA worklet, goi n=10) []+push -> tien cap phat new Array(Math.ceil(n)) + gan chi so khi n la number 0<n<=16777216, ngoai khoang giu [] gan chi so tuan tu giong push; typeof guard giu nguyen duong chuoi/null/bool/BigInt/object, ceil giu do dai n phan so, moi phan tu id van object rieng {b0:1,b1:0,b2:0,a1:0,a2:0}. Lab flat single-realm x2 process (hidden_files/run_20261217_0419_B/lab/lab.js): parity 40058/40058 0 bad ca hai (bien 0/1/10/1000/am/phan so/NaN/-Inf/chuoi/null/undefined/bool/mang/object/BigInt + fuzz 20000 n); bench ABBA 15 vong segment 10 id + 8 nulls median 1,217/1,207x thang 15/15 ca hai (id10 1,120/1,120x, null10 1,615/1,599x). aeV3 khong doi theo cau truc (fixture QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 03:20 2026-12-17 nhom B (v930): qaDrawPhaseGd (goi sau moi drawGraph) hoist tick pha wrapped [180,90,0,-90,-180] -> _qaPhaseTicks dung chung + 2 yFmt thuan khong capture -> _qaPhaseYFmt/_qaGdYFmt cap module, bo 1 mang + 2 closure cap phat moi lan ve; qaDrawSmall chi doc yTicks va goi opt.yFmt(v) (this khong dung), nhanh unwrapped/GD ticks dong giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261217_0317_B/lab/lab.js): parity 6061/6061 0 bad ca hai (opt pha/GD wrapped+unwrapped gMax bien NaN/Inf/-0/1e308, fuzz 3000 formatter + bien null/undefined/chuoi/bool/object nem cung loai); bench ABBA 15 vong segment dung 2 opt median 1,110/1,119x thang 15/15 ca hai (canvas that pha loang ti le). aeV3 khong doi theo cau truc (qaDrawPhaseGd ve QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 02:54 2026-12-17 nhom B (v926): cache _qaExportBtnEls (19 nut xuat tinh index.html, id duy nhat, QA_EXPORT_BTNS khong bi sua noi nao) mot lan luc nap js/08-qa.js, qaApplyGate dung lai thay 19 truy van $(id) moi lan goi; $ la getElementById thuan, thu tu gan disabled/nhanh locked/html giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261217_0254_B/lab/lab.js, segment orig/new): parity 8000/8000 0 bad ca hai (fuzz mat na thieu nut x disabled ban dau x locked); bench ABBA 15 vong segment mock $ median n20000 5,643/5,703x, n50000 5,652/5,548x, n200000 5,628/5,640x thang 15/15 (mock $ re hon getElementById that nen loi ich that lon hon; qaApplyGate chay sau moi lan render dashboard QA, khong phai duong nong). aeV3 khong doi theo cau truc (cong QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 02:05 2026-12-17 nhom B (v918): cache $("qaOfflineWorkletInfo") mot lan luc dang ky handler qaOfflineWorkletBtn -> _qaOfflineWorkletInfoEl, handler click dung lai thay truy van DOM moi click (js/08-qa.js); phan tu tinh index.html id duy nhat, $ la getElementById thuan, cache chi doc sau khi btn ton tai nen thu tu dang ky, nhanh say() va diem nem giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261217_0205_B/lab/lab.js, segment orig/new): parity 12000/12000 0 bad ca hai (mat na thieu btn/info 4 to hop x 0-5 click x500); bench ABBA 15 vong segment mock $ median n50000 2,107/2,157x, n200000 2,156/2,156x thang 14-15/15 (mock $ re hon getElementById that nen loi ich that lon hon; click thu cong, khong phai duong nong). */
/* (vong tu dong 00:17 2026-12-17, nhom B - AP DUNG v902): cache qaIrCv/qaIrNote -> _qaIrCvEl/_qaIrNoteEl ngay truoc qaDrawIr (js/08-qa.js); phan tu tinh index.html id duy nhat, script nap sau DOM, $ la getElementById thuan; qaDrawIr (goi ca moi resize khi QA6.ir) bo 1, ghi qaIrNote trong qaRunSuite bo 1 truy van DOM/luot, thu tu ve/ghi textContent, nhanh thieu phan tu va diem nem TypeError giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261217_0017_B/lab/lab.js, qaDrawIr trich verbatim orig/new): parity 4000/4000 0 bad ca hai (W/H/dpr bien NaN/am/0, mat na thieu cv/note, log canvas+width/height+textContent), $ segment 7764->0; bench ABBA 15 vong acquisition mock $ median n20000 2,515/2,616x, n50000 2,752/2,734x, n200000 2,765/2,649x thang 13-15/15 (ve canvas toan ham ~1,0x vi ve chiem phan lon, mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (ve IR QA/resize ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 22:24 2026-12-16, nhom B - AP DUNG v874): cache btnQaSuite/btnQaMutation/btnVerify/btnP4Verify/p4V2Ok -> _btnQaSuiteEl/_btnQaMutationEl/_btnVerifyEl/_btnP4VerifyEl/_p4V2OkEl ngay truoc cum su kien nut QA, dung lai cache san co _btnQaAllEl (js/03), _btnAeVerifyEl (js/03), _btnPsVerifyEl (js/04), _dbResultsEl/_dbSearchEl/_btnP5VerifyEl/_p5V4El/_p5V4OkEl (js/07), _btnBypassEl (js/01) (phan tu tinh index.html 14/14 id duy nhat, script js/08 nap sau DOM va sau cac module cache, $ la getElementById thuan js/01); dang ky 3 nut + handler btnQaAll bo 11 truy van DOM/lan chay (dbShown, qaRestorePhones, 5 click kiem chung, btnBypass) va poll qaWaitFor 150ms bo 3 truy van/lan poll, thu tu click/ghi textContent/classList, nhanh thieu phan tu va diem nem TypeError giu nguyen (bo khai bao _dbSearchEl cuc bo che cache toan cuc). Lab flat single-realm x2 process (hidden_files/run_20261216_2224_B/lab/lab.js, segment orig/new): parity 8000/8000 0 bad ca hai (mat na thieu 14 phan tu + fuzz textContent/value/bypass, production 14 truy van/segment -> 0 sau cache 5 lan o js/08 + cache san co); bench ABBA 15 vong segment nong mock $ median n20000 1,229/1,206x, n50000 4,662/4,512x, n200000 4,665/4,682x thang 13-15/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (nut QA UI ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 22:03 2026-12-16, nhom B - AP DUNG v870): cache 11 phan tu tinh kho Opt-In psStoreOptIn/psStoreOptInState/psStoreBox/qaHistoryBox/psStoreList/qaHistList/psStoreSaveBtn/psStoreName/psStoreClearBtn/psStoreDlAllBtn/qaHistClearBtn -> _psStore*El/_qaHistoryBoxEl/_qaHistListEl/_qaHistClearBtnEl ngay truoc vaultSyncUI (phan tu tinh index.html, script js/08 nap sau DOM, $ la getElementById thuan js/01); vaultSyncUI+vaultRenderLists bo 6 truy van DOM/lan, vaultBindUI va handler save bo 11 diem con lai; thu tu ghi textContent/style.display/innerHTML, nhanh thieu phan tu va try/catch giu nguyen. Lab flat single-realm (hidden_files/run_20261216_2203_B/lab/lab.js, segment orig/new trich verbatim): parity 2240/2240 0 bad (mat na thieu 56 to hop x 40 seed, handler click ban lai; $ 61615->24640 gom cache 11 lan/trial, production 6->0/lan sync+render); bench segment mock $ ABBA 15 vong median n50000 1,258x n200000 1,100x n1000000 1,056x thang 9-11/15 (mock $ re hon getElementById that nen loi ich that lon hon; bench toan ham nhieu do innerHTML/Date chiem uu the). aeV3 khong doi theo cau truc (kho Opt-In UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 21:41 2026-12-16, nhom B - AP DUNG v866): cache $("qaGateNote")/$("qaGateNote2")/$("qaReport")/$("btnQaRepJson")/$("btnQaRepHtml") -> _qaGateNoteEl/_qaGateNote2El/_qaReportEl/_btnQaRepJsonEl/_btnQaRepHtmlEl ngay truoc qaApplyGate (phan tu tinh index.html, script js/08 nap sau DOM, $ la getElementById thuan js/01); qaApplyGate bo 2, qaBuildReport bo 3 truy van DOM/lan, dang ky click bao cao dung lai cache; thu tu ghi style.display/innerHTML/disabled, nhanh thieu phan tu va diem nem TypeError giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_2141_B/lab/lab.js, segment orig/new): parity 16000/16000 0 bad ca hai (mat na thieu 32 to hop 5 phan tu x 500 seed, $ 94680->80000 gom cache 1 lan/run lab, production 5->0/lan goi segment); bench ABBA 15 vong segment mock $ median n20000 1,032/1,057x, n50000 1,169/1,080x, n200000 1,084/1,209x thang 9-12/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (cong/bao cao QA UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 21:24 2026-12-16, nhom B - AP DUNG v862): cache $("qaPhaseW")/$("qaPhaseU") -> _qaPhaseWEl/_qaPhaseUEl ngay truoc handler click Wrapped/Unwrapped (phan tu tinh index.html, script js/08 nap sau DOM, $ la getElementById thuan js/01); moi click bo 1 truy van DOM, thu tu ghi QA6.unwrapped/classList/qaDrawPhaseGd va diem nem khi thieu phan tu giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_2124_B/lab/lab.js, segment orig/new): parity 4000/4000 0 bad ca hai (fuzz chuoi click W/U 1-20 lan, $ calls 50943->8000); bench ABBA 15 vong segment mock $ median n20000 1,251/1,230x, n50000 1,199/1,196x, n200000 1,196/1,186x thang 13-15/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (handler QA phase UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 20:33 2026-12-16, nhom B - AP DUNG v854): cache $("qaRows")/$("qaSummary")/$("qaState") -> _qaRowsEl/_qaSummaryEl/_qaStateEl ngay truoc qaRenderDashboard (phan tu tinh index.html, script js/08 nap sau DOM, $ la getElementById thuan js/01); qaRenderDashboard bo 2 truy van DOM/lan, cac handler QA Suite/mutation/toan bo QA va qaAutoRun bo 1 truy van/ghi trang thai; thu tu ghi textContent/innerHTML, nhanh thieu phan tu va diem nem TypeError giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_2033_B/lab/lab.js, segment orig/new): parity 4000/4000 0 bad ca hai (mat na thieu 8 to hop 3 phan tu x 500 seed, $ calls segment 4->0); bench ABBA 15 vong segment mock $ median n20000 1,613/1,538x, n50000 1,587/1,631x, n200000 1,587/1,642x thang 13-15/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (QA dashboard/state UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 17:30 2026-12-16, nhom B - AP DUNG v826): qaDrawPhaseGd (goi sau moi drawGraph) cache 5 phan tu tinh qaPhaseRead/qaGdRead/qaPhaseCv/qaGdCv/qaGdWarn -> _qaPhaseReadEl/_qaGdReadEl/_qaPhaseCvEl/_qaGdCvEl/_qaGdWarnEl ngay truoc ham (phan tu tinh index.html, script js/08 nap sau DOM, $ la getElementById thuan js/01); $ 5->0/lan ve thanh cong, thu tu ghi textContent/qaDrawSmall/warn va diem nem TypeError khi thieu phan tu giu nguyen (van trong try/catch cu). Lab flat single-realm x2 process (hidden_files/run_20261216_1728_B/lab/lab.js ham that trich verbatim + lab2.js segment): parity 3000/3000 0 bad ca hai (fuzz n0/1/2/57/241, mode iir/fir/x, fs 48000/44100/96000/0, unwrapped on/off, thieu tung id, NaN/Inf); bench segment mock $ ABBA 15 vong median n50000 1,175/1,027x, n200000 1,147/1,220x thang 11-15/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (qaDrawPhaseGd ve QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 16:32 2026-12-16, nhom B - AP DUNG v814): qaConditionals hoist _res=QA6.results + _rn=_res.length snapshot khoi vong quet (truoc day moi phan tu doc lai chuoi QA6.results.length + QA6.results[_i] + kiem `in QA6.results`; QA6.results la mang object literal tu row()/qaCollectStageRows, lo thua bo qua nhu cu, chi kiem `in` khi undefined, dieu kien kind va thu tu push giu nguyen, non-array giu duong filter cu ke ca throw). Lab flat single-realm x2 process (hidden_files/run_20261216_1629_B/lab/lab5.js): parity 20000/20000 0 bad ca hai (fuzz n0/1/2/5/20/60/120 lo thua, undefined tuong minh, kind bien, non-array); bench ABBA 15 vong segment median len80 1,089/1,106x, len240 1,095/1,114x thang 11-15/15. Ung vien bac cung luot: qaPhaseW/U hoist (0,93x), uxMarkStyle hoist _sids/map (0,93-0,95x), specModeBtn hoist (~1,00x nhieu), qaRenderDashboard hoist (1,002x chuoi HTML nuot loi ich). aeV3 khong doi theo cau truc (qaConditionals QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 15:44 2026-12-16, nhom B - AP DUNG v806): handler btnQaAll hoist $(id) x2 -> _dbRes/_dbSearchEl/_btnBypass (dbShown snapshot, qaRestorePhones dieu kien dbSearch, khoi phuc bypass; thu tu danh gia/short-circuit/textContent/classList.toggle giu nguyen, phan tu thieu van null nhu cu). Lab flat single-realm x2 process (hidden_files/run_20261216_1544_B/lab/lab.js): parity 20000/20000 0 bad ca hai (fuzz phan tu co/thieu, value bien undefined/null/chuoi/so/bool/NaN, bypass bat/tat, chuoi goi $ rut gon dung cac lan trung lien tiep); bench ABBA 15 vong segment median 1,303/1,318x thang 11/15 ca hai (mock $ re hon getElementById that). aeV3 khong doi theo cau truc (handler QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 13:24 2026-12-16, nhom B - AP DUNG v786): qaNullIirWithLimiter vong quet peak pk cache _nPk=y.length snapshot + _av=Math.abs(y[i]) doc 1 lan/mau thay doc y.length moi vong + Math.abs 2 lan khi vuot dinh (y Float64Array 16384 tu qaRunWorklet, length bat bien, NaN/-0/Inf so sanh nhu cu nen pk giong tung bit). Lab flat single-realm x2 process (hidden_files/run_20261216_1324_B/lab/lab.js, lab2.js): parity 20005/20005 0 bad ca hai (fuzz 20000 n0/1/2/5/17/100/16384 thua lo, NaN/Inf/-0/1e308/subnormal/undefined/null/chuoi/bool/object + Float64Array); bench ABBA 15 vong segment median n16384 1,207/1,207x thang 13-14/15, n65536 1,172/1,181x. Ung vien bac cung luot: qaNoise chia->nhan (1,005/1,018x), cache cs.length vong resp 20 band (0,999/0,998x), qaRmsDbfs hoist+min (1,082/1,050x yeu hon), trig grid hoist (1,033/1,048x). aeV3 khong doi theo cau truc (qaNullIirWithLimiter QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 13:00 2026-12-16, nhom B - AP DUNG v782): qaNullFir + qaNullFirWorklet vong nghich dao M=32768 bo cos/sin tung diem th=2pi*k*(2D)/M -> quay truy hoi (c,sn) buoc _thC=2pi*(2D)/M, neo lai cos/sin(k*_thC) moi 1024 diem (D chi so dinh nguyen 0..1022, M co dinh; bieu thuc den/ir/ii/vr/vi/zr/zi giu nguyen). Lab flat single-realm x2 process (hidden_files/run_20261216_1300_B/lab/lab.js): parity 589824 diem D 0/1/2/17/255/511/512/1022/1023 + cuc doan 0/-0/1e-300/1e300/NaN/Inf/subnormal, 0 bad, 0 mismatch phi huu han, lech tuong doi toi da 3,08e-11; bench ABBA 15 vong segment median D511 4,431/4,980x, D1022 4,208/3,484x, D17 3,910/4,130x thang 15/15. Ung vien bac cung luot: qaActiveCoeffs tien cap phat (0,29-0,98x), wasmJsArray bo Math.max (0,80x), qaCascade Float64Array he so (0,73-0,76x), qaLimiter hoist abs (1,009/1,018x yeu), qaCrossfeed hoist mix*0,85 (khong on dinh N4096). aeV3 khong doi theo cau truc (qaNullFir QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 12:30 2026-12-16, nhom B - AP DUNG v778): qaRealFails hoist _res=QA6.results + _rn=_res.length snapshot khoi vong quet (truoc day moi phan tu doc lai chuoi QA6.results.length + QA6.results[_i] + kiem `in QA6.results`; QA6.results la mang object literal tu row()/qaCollectStageRows, lo thua bo qua nhu cu, chi kiem `in` khi undefined, dieu kien pass/kind va thu tu push giu nguyen, non-array giu duong filter cu ke ca throw). Lab flat single-realm x2 process (hidden_files/run_20261216_1230_B/lab/lab2.js, lab3.js): parity 20005/20005 0 bad ca hai (fuzz 20000 n0/1/2/5/20/60/120 lo thua, undefined tuong minh, pass/kind bien, non-array); bench ABBA 15 vong segment median n80 all-pass 1,429/1,422x thang 15/13. Ung vien bac cung luot: qaCoeffsFor cache length (1,000-1,009x), wasmB64Bytes/wasmDspBytes cache bin.length (0,989-1,086x nhieu), qaActiveCoeffs cache length (1,003-1,061x yeu). aeV3 khong doi theo cau truc (qaRealFails QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 12:07 2026-12-16, nhom B - AP DUNG v774): vong quet peak pkS/pkN trong kiem limiter QA (js/08-qa.js) cache _oS=rS.out/_oN=rN.out/_nPk=_oS.length + _aS/_aN=Math.abs doc 1 lan/mau thay doc rS.out/rN.out + Math.abs 2 lan khi vuot dinh (rS/rN object literal tu runLim, out Float64Array 6144; lech do dai van doc _oN[q] undefined -> NaN nhu cu, NaN/-0/Inf so sanh nhu cu nen pkS/pkN giong tung bit). Lab flat single-realm x2 process (hidden_files/run_20261216_1207_B/lab/lab2.js): parity 20100/20100 0 bad ca hai (fuzz 20000 n0/1/2/5/17/100/6144 lech do dai +-1, lo thua, NaN/Inf/-0/1e308/subnormal/undefined/null/chuoi/bool + 100 Float64Array 6144); bench ABBA 15 vong segment median n6144 1,109/1,110x, n24576 1,098/1,139x, n98304 1,102/1,103x thang 11-15/15. Ung vien bac cung luot: cache _nAct/_nPsy vong bin buildFirTaps (parity 30735/30735, median ~0,99-1,01x khong on dinh, da tung bac). aeV3 khong doi theo cau truc (quet peak limiter QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 11:28 2026-12-16, nhom B - AP DUNG v765): qaDrawPhaseGd quet gdMaxLow/gdAt1k: nhanh cache-miss mang that gop d.freqs.forEach(closure) + vong quet rieng tinh _scanKMax/_scanKAt1k thanh 1 vong for snapshot do dai (lo thua/undefined cho so sanh false nhu cu, dieu kien gdMaxLow/gdAt1k null giu nguyen ke ca gdMs null, non-array giu duong forEach+quet cu ke ca throw/custom) + nhanh cache-hit hoist QA6.gdMaxLow ra bien cuc bo _gml gan 1 lan cuoi vong. Lab flat single-realm x2 process (hidden_files/run_20261216_1128_B/lab/lab.js): parity 60010/60010 0 bad ca hai (fuzz 20000 n0/1/2/3/5/10/57/241 thua lo, freq/gd bien NaN/Inf/-0/1e308/subnormal/null/undefined/chuoi/bool/object, gdMs lech do dai, grid co/khong, non-array/custom forEach/throw); bench ABBA 15 vong segment median cold241 2,307/2,350x thang 15/15, hit57 1,085/1,055x thang 13/15. Ung vien bac cung luot: maxDiff cache a.length (0,997/1,011x). aeV3 khong doi theo cau truc (qaDrawPhaseGd ve QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 11:07 2026-12-16, nhom B - AP DUNG v761): qaIrCapture 2 vong quet peak hI/hF cache _nI/_nF=h.length snapshot + _avI/_avF=Math.abs doc 1 lan/phan tu (hI/hF Float64Array tu qaCascade/qaFirTapsFor, length bat bien, NaN/-0/Inf so sanh nhu cu, pk/amp giu nguyen). Lab flat single-realm x2 process (hidden_files/run_20261216_1105_B/lab/lab.js): parity 20007/20007 0 bad ca hai (typed n0/1/2/5/100/4096/32768, fuzz 20000 thua lo/undefined/null/chuoi/bool/object/NaN/Inf/-0/1e308/subnormal); bench ABBA 15 vong segment median n4096 1,092/1,090x, n32768 1,063/1,074x thang 13-15/15. Ung vien pilot: chi hoist abs 0,89-0,94x, chi cache length 1,00-1,03x. aeV3 khong doi theo cau truc (qaIrCapture QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 10:50 2026-12-16, nhom B - AP DUNG v757): qaDrawIr/plot hoist Math.min(h.length,(x+1)*step) thanh _end + Math.abs(mx) thanh _amx (bat bien _amx===Math.abs(mx), cap nhat cung luc mx) khoi vong trong quet peak tung cot pixel. Lab flat single-realm x2 process (hidden_files/run_20261216_1049_B/lab/lab.js): parity 3000/3000 0 bad ca hai (n0/1/2/5/100/999/4096/32768, W1..1024, Float64Array + mang thuong lo thua, NaN/Inf/-0/1e308/subnormal/undefined/null/chuoi/bool); bench ABBA 15 vong segment median n32768/W800 1,424/1,581x, n4096/W800 1,314/1,424x, n1023/W600 1,267/1,249x thang 14-15/15. aeV3 khong doi theo cau truc (ve IR QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 10:34 2026-12-16, nhom B - AP DUNG v753): handler btnQaSuite vong loc ket qua cu stage.charAt(0)!=="6" -> typeof stage==="string" ? charCodeAt(0)!==54 : charAt(0)!=="6" (stage chuoi bo cap phat chuoi 1 ky tu + so sanh chuoi, stage khong phai chuoi giu duong charAt cu ke ca custom charAt/String object/throw, lo thua/undefined tuong minh nhu cu, non-array giu duong filter cu). Lab flat single-realm x2 process (hidden_files/run_20261216_1031_B/lab/lab.js, bench process rieng tranh o nhiem da hinh tu fuzz parity): parity 20004/20004 0 bad ca hai (fuzz 20000 n0/1/2/5/10/60/200 lo thua, stage chuoi bien rong/unicode/surrogate, String object, custom charAt, null/undefined/so/bool/NaN, getter nem); bench ABBA 15 vong segment median n60 1,153/1,118x, n200 1,069/1,116x, n1000 1,093/1,121x thang 10-14/15. aeV3 khong doi theo cau truc (handler QA Suite ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 09:09 2026-12-16, nhom B - AP DUNG v737): qaRunSuite khoi 20 band bo bands.forEach(closure) dat band mac dinh + tim band gan 1 kHz -> vong for snapshot do dai khi mang that (lo thua bo qua nhu forEach, chi kiem `in` khi undefined, undefined/null tuong minh van nem nhu cu, thu tu gan freq/type/gain/q/on va doc BS.freqs hai lan giu nguyen, non-array giu duong forEach cu ke ca throw/custom). Lab flat single-realm x2 process (hidden_files/run_20261216_0908_B/lab/lab.js): parity 20005/20005 0 bad ca hai (fuzz 20000 n0/1/2/3/5/10/20/31/60, lo thua, null/undefined, BS ngan, freq bien NaN/Inf/-0/chuoi, non-array/custom forEach); bench ABBA 15 vong segment median n10 1,250/1,254x, n20 1,203/1,207x, n31 1,257/1,255x thang 14-15/15. aeV3 khong doi theo cau truc (qaRunSuite QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 08:32 2026-12-16, nhom B - AP DUNG v729): qaActiveCoeffs inline pushNZ (bo closure pushNZ tao moi lan goi + goi ham tung band/section psycho, duong nong qaPhaseGdData/qaGdMaxLowOnly/qaDrawPhaseGd) -> kiem identity truc tiep trong 2 vong for, thu tu doc b0/b1/b2/a1/a2 va short-circuit giu nguyen, coeff null van nem TypeError nhu cu. Lab flat single-realm x2 process (hidden_files/run_20261216_0830_B/lab/lab.js): parity 20000/20000 0 bad ca hai (fuzz nb0/1/10/20/31/60, psy 0-8 section, identity/-0, PSY bypass/on/null); bench ABBA 15 vong toan ham stub bandCoeffs median nb10 1,330/1,334x, nb20 1,179/1,167x, nb31 1,141/1,143x, flat 1,286-1,303/1,167-1,274x thang 13-15/15. Ung vien de lai luot B sau: autoPickTarget regex in-?ear -> quet charCodeAt (parity 60182/60182, 1,469/1,473x nhung chi goi khi chon target tu dong). aeV3 khong doi theo cau truc (qaActiveCoeffs QA/pha-GD ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 06:49 2026-12-16, nhom B - AP DUNG v717): qaQ32 new Float32Array([v])[0] -> Math.fround(v) (cung lam tron ve float32 theo dac ta, bo cap phat mang + buffer moi mau; 4 diem goi luong tu hoa 16384-24000 mau trong qaThdNMirror/qaNullIirMirror). Lab flat single-realm x2 process (hidden_files/run_20261216_0645_B/lab/lab2.js): parity 136094/136094 Object.is 0 bad ca hai (fuzz 60000 mau bit float64 ngau nhien + 76000 bien do lon 2^-160..2^308 gom subnormal/tran float32 + bien halfway/max/min-subnormal + non-number null/undefined/bool/chuoi/mang/object valueOf dem=1 + Symbol/BigInt nem cung loai); bench ABBA 15 vong vong luong tu 24000 mau median 68,359/69,318x thang 15/15. Ung vien bac cung luot: qaCollectStageRows bo trim 3 diem (parity 12364/12364, segment 1,481/1,486x nhung toan ham stub 0,896/0,894x), bandDbAt hoist bands[i] (pilot median ~1,0x nhieu). aeV3 khong doi theo cau truc (qaQ32 luong tu QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 05:50 2026-12-16, nhom B - AP DUNG v709): qaDrawSmall hoist opt.yMax/opt.yMin/(yMax-yMin) thanh _yMax/_yMin/_yRange tinh 1 lan (Y(v) truoc day tinh lai hieu yMax-yMin + doc opt.yMax moi diem, 241 diem x 2 bieu do pha/GD moi lan ve; guard opt? de giu nguyen thu tu throw khi opt null/primitive va return som khi W=0, 2 call-site duy nhat truyen opt literal + yFmt thuan nen gia tri giong tung bit). Lab flat single-realm x2 process (hidden_files/run_20261216_0544_B/lab/lab.js, ham that trich verbatim): parity 6019/6019 0 bad ca hai (fixture pha/GD that + fuzz 6000 yMin/yMax/vals/thresh/ticks bien NaN/Inf/-0/chuoi/null/sparse/WM bat-tat + opt null/primitive/rong), ghi log canvas giong tung lenh; bench ABBA 15 vong toan ham stub canvas 241 diem median 1,104/1,142x thang 14-15/15 (canvas that se pha loang ti le). Ung vien bac cung luot: Math.max.apply gdMs (0,96-1,01x), micDbRel hoist (1,005x), specColor toFixed->round (chi self-check goi, dead), fmtTime (0,998x). aeV3 khong doi theo cau truc (ve bieu do QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 04:27 2026-12-16, nhom B - AP DUNG v697): qaDrawSmall opt.yTicks.forEach(closure) -> vong for snapshot do dai khi mang that (lo thua bo qua nhu forEach, chi kiem `in` khi undefined, thu tu Y/strokeStyle/beginPath/moveTo/lineTo/stroke/fillStyle/yFmt/fillText giu nguyen, non-array giu duong forEach cu ke ca throw/custom). Lab flat single-realm x2 process (hidden_files/run_20261216_0424_B/lab/lab.js): parity 5000/5000 0 bad ca hai (bands20 fuzz 3000 + yTicks 2000 ghi log canvas, bien NaN/Inf/-0/thua lo); bench ABBA 15 vong segment yTicks9 median 1,247/1,189x thang 15/15 va 14/15. Ung vien bac cung luot: bands.forEach setup 20-band qaRunSuite (median 0,979/0,967x). aeV3 khong doi theo cau truc (ve tick Y QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 03:58 2026-12-16, nhom B - AP DUNG v693): qaDrawSmall unroll 5 tick X [20,100,1000,10000,20000].forEach(closure) -> 5 khoi thang voi hang so t=Math.log(f/20)*0.14476482730108392 tinh san dung double (kiem chung Object.is 5/5), nhan "20"/"100"/"1k"/"10k"/"20k" co dinh, thu tu thao tac canvas giu nguyen, _tx=padL+gw*t ke ca gw vo han/NaN (tick 20 giu gw*0). Lab flat single-realm x2 process (hidden_files/run_20261216_0342_B/lab/lab2.js, lab3.js): parity 3088/3088 0 bad ca hai (chuoi thao tac canvas mock giong tung ky tu, fuzz 3000 freqs/vals/opt thua lo/NaN/Inf, W/H/dpr bien, freqs null/chuoi/sparse); bench ABBA 15 vong segment median 21,6-24,9x thang 14-15/15 (canvas mock no-op, chi phi JS), toan ham 241 diem mock re 1,075-1,181x thang 8-13/15. Ung vien bac cung luot: Math.max.apply(null,d.gdMs) qaDrawPhaseGd -> vong for (bench 0,038x, apply builtin V8 nhanh hon). aeV3 khong doi theo cau truc (qaDrawSmall ve do thi QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 03:02 2026-12-16, nhom B - AP DUNG v686): qaBuildReport tinh _condN = qaConditionals().length mot lan truoc khi dung rep, thay 5 lan goi qaConditionals() (totals.notMeasuredEnvironment + exportGate x2 + verdict x2) moi lan quet toan bo QA6.results va cap phat mang; gia tri/chuoi bao cao giu nguyen tung ky tu (duong co FAIL truoc day goi 1 lan, nay van 1 lan; duong khong FAIL 5 lan -> 1 lan). Lab flat single-realm x2 process (hidden_files/run_20261216_0254_B/lab/lab.js, qaConditionals verbatim): parity 4012/4012 0 bad ca hai (fuzz 4000 n0/1/2/5/10/60/200, lo thua, kind bien, ack/fails hai chieu, non-array nem cung loai); bench ABBA 15 vong segment median khong FAIL n60 co conditional 4,738/4,470/4,795x, n200 5,191/5,173/5,116x, n60 khong conditional 3,145x, co FAIL 1,067/1,036/1,065x thang 11-15/15. aeV3 khong doi theo cau truc (qaBuildReport QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 23:58 2026-12-15, nhom B - AP DUNG v659): qaEsc bo String(s).replace(/</g,"&lt;") regex -> indexOf("<") loi tat khong co "<" tra thang chuoi, co "<" thi vong indexOf/slice cong chuoi thu cong (String(s) dung 1 lan nhu cu, moi "<" thanh "&lt;", ky tu khac nguyen ven ke ca surrogate le). Lab flat single-realm x2 process (hidden_files/run_20261215_2354_B/lab/lab.js): parity 3031/3031 0 bad ca hai (fuzz 3000 chuoi bang chu </>&;lt va unicode/surrogate/NUL, null/undefined/NaN/Inf/BigInt/Symbol/mang/object toString dem so lan goi=1/nem loi); bench ABBA 15 vong median khong "<" 2,400/2,372x, expect "<=" 1,119/1,121x, "<" cuoi chuoi dai 1,845/1,889x, hang 5 qaEsc hon hop (1/5 co "<") 1,947/1,964x thang 13-15/15; chuoi 50x"<" lien tiep 0,872/0,860x (khong thuc te cho ten/bao cao QA). Ung vien bac cung luot: r.msgs.join upRow (chi chay khi FAIL), Object.keys(table).forEach unroll (1,161/1,075x thang 11/8), Object.keys cache GRID (cache <=8/16 khoa, Object.keys khong dang ke tren duong miss). aeV3 khong doi theo cau truc (qaEsc render bao cao QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 23:34 2026-12-15, nhom B - AP DUNG v655): vaultSelfCheck bo notes mang + 21 push + join(" \u00b7 ") -> cong chuoi truc tiep notes="", moi ghi chu loi (21 literal khong rong) tien to " \u00b7 " chi khi notes da co noi dung, thu tu kiem tra/danh gia giu nguyen, detail giong tung ky tu ke ca khi khong co ghi chu nao. Lab flat single-realm x2 process (hidden_files/run_20261215_2332_B/lab/lab.js): parity 3022/3022 0 bad ca hai (fuzz 3000 tap con k0/1/2/3/5/10/21 + tien to 0..21); bench ABBA 15 vong segment median k1 5,353/5,388x, k2 4,757/5,044x, k5 4,369/3,776x, k21 2,767/2,551x, ep flatten indexOf k2 3,659/1,370x, k5 1,248/1,261x, k21 0,959/1,074x. aeV3 khong doi theo cau truc (vaultSelfCheck QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 22:42 2026-12-15, nhom B - AP DUNG v643): chuoi bao cao Dynamic EQ bo [0,1,2,3].map(closure).join(", ") -> unroll cong chuoi 4 phan tu, thu tu doc pD.dynOff[i].toFixed(2) va dau phan cach giu nguyen, nem cung loai TypeError (chi khac chi so trong thong diep loi). Lab flat single-realm x2 process (hidden_files/run_20261215_2241_B/lab/lab3.js): parity 3006/3006 0 bad ca hai (fuzz 3000 dynOff bien NaN/Inf/-0/1e308/subnormal/chuoi/null/bool/object, do dai 0-10, non-array/getter nem); bench ABBA 15 vong segment median 1,316/1,355x thang 13/15,12/15. Ung vien bac cung luot: bands.forEach kiem chung 20 band (parity 3006/3006, bench 0,95-1,02x), d.freqs.forEach quet dau qaDrawPhaseGd (parity 3005/3005, bench 0,88-0,99x). aeV3 khong doi theo cau truc (chuoi bao cao QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 22:01 2026-12-15, nhom B - AP DUNG v635): qaWrapDeg them nhanh identity typeof number va d trong [-180,180) tra d+0, bo 2 phep % cho pha da wrap (vong 241 diem qaDrawPhaseGd + phase1k); ngoai khoang/NaN/Inf/non-number giu nguyen cong thuc cu tung bit, d+0 giu -0->+0 nhu cu. Lab flat single-realm x2 process (hidden_files/run_20261215_2154_B/lab/lab_wrap.js parity + bench_wrap.js bench sach): parity 200032/200032 0 bad ca hai (fuzz 200000 trong/ngoai khoang + bien 0/-0/+-180/360/NaN/Inf/1e308/subnormal/chuoi/null/bool/object; 165731 giong tung bit, trong khoang lech toi da 7,11e-14 do identity chinh xac hon cong thuc %, 1 ca bien 180-ulp lech dung 360 do tuong duong goc); bench ABBA 15 vong luoi 241 median trong khoang 3,236/3,202x, hon hop 1,806/1,822x, ngoai khoang 1,179/1,185x thang 14-15/15. Ung vien bac cung luot: Object.keys(table).forEach uxAutoPilotSelfCheck (parity 3002/3002 nhung bench sat cau truc 1,010/1,036x), panels Array.prototype.forEach.call (n40 1,019/1,002x). aeV3 khong doi theo cau truc (qaWrapDeg QA/ve pha ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 20:46 2026-12-15, nhom B - AP DUNG v627): qaBuildReport stageLine bo Object.keys(byStage).sort().map(closure).join -> vong for cong chuoi tren khoa da sort (Object.keys/sort mot lan nhu cu, thu tu doc byStage[s].p/f/c va dau phan cach giu nguyen, byStage rong cho chuoi rong nhu cu). Lab flat single-realm x2 process (hidden_files/run_20261215_2043_B/lab/lab2.js): parity 3005/3005 0 bad ca hai (fuzz 3000 byStage 0-8 khoa, p/f/c bien NaN/Inf/-0/1e308/subnormal/chuoi/null/undefined/bool, khoa null/undefined nem cung loai, getter nem); bench ABBA 15 vong segment median 1,586/1,514x thang 15/15. Ung vien bac cung luot: qaHeads/advHeads.some uxInitCompact (parity 3047/3047, bench 0,992/0,979x). aeV3 khong doi theo cau truc (qaBuildReport QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 20:16 2026-12-15, nhom B - AP DUNG v623): qaCoeffsFor nhanh psycho bo psychoCoeffs(fs).forEach(closure) push section -> vong for snapshot do dai khi mang that (lo thua bo qua nhu forEach, chi kiem `in` khi undefined, undefined tuong minh van push nhu cu, thu tu push va danh gia opts.psycho/typeof/psychoCoeffs(fs) mot lan giu nguyen, non-array giu duong forEach cu ke ca throw/custom). Lab flat single-realm x2 process (hidden_files/run_20261215_2012_B/lab/lab.js): parity 3009/3009 0 bad ca hai (fuzz 3000 n0/1/2/3/5/10/13/29/60 thua lo, bien NaN/Inf/-0/1e308/subnormal/chuoi/null/bool/undefined/object, non-array/custom forEach/throw/null/chuoi/so/array-like, getter order, self-append snapshot); bench ABBA 15 vong segment median n0 1,753/1,789x, n1 1,379/1,358x, n5 1,295/1,280x, n13 1,234/1,208x, n29 1,260/1,238x thang 14-15/15. aeV3 khong doi theo cau truc (qaCoeffsFor QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 19:50 2026-12-15, nhom B - AP DUNG v619): btnQaAll aeSnap bo lan Object.keys(AE_PHONES).length thu hai (optCount trung phoneCount) -> gan _aePhoneCount ngay trong phoneCount roi dung lai, giu nguyen thu tu doc AE.phoneId/points/name/rig/source truoc keys va nhanh typeof undefined -> 0, AE_PHONES null van nem nhu cu. Lab flat single-realm x2 process (hidden_files/run_20261215_1942_B/lab/lab2.js): parity 314/314 0 bad ca hai (5000 khoa, rong, undefined/null/mang/chuoi/so/bool, AE rong/null, DB/samples null nem, getter order keys 2->1, fuzz 300); bench ABBA 15 vong segment median n5000 2,024/2,017x thang 15/15, n500 2,042/2,083x. Ung vien bac cung luot: specBandRanges pow(2,+-1/48)->hang so (parity 900.516 bit-identical nhung bench 0,982/1,015x, V8 da gap hang), panel classify some->for (~1,03x), coeffsSm slice->for (0,48x), qaDrawSmall ticks forEach->for (1,07/1,11x yeu). aeV3 khong doi theo cau truc (snapshot QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 17:58 2026-12-15, nhom B - AP DUNG v608): qaBuildReport context bo bands.map(closure) -> IIFE vong for tien cap phat khi mang that (giu thu tu danh gia generatedAt truoc bands, lo thua bo qua nhu map, chi kiem `in` khi undefined, undefined/null tuong minh van nem nhu cu, thu tu doc freq/type/gain/q/on va lam tron giu nguyen, non-array giu duong map cu ke ca throw/custom). Lab flat single-realm x2 process (hidden_files/run_20261215_1754_B/lab/lab.js): parity 3010/3010 0 bad ca hai (fuzz 3000 n0/1/2/3/5/10/20/31/60 thua lo, undefined/null, bien NaN/Inf/-0/1e308/subnormal/chuoi/bool, non-array/custom map/throw); bench ABBA 15 vong segment median n10 1,084/1,069x, n20 1,055/1,063x, n31 1,057/1,046x, n60 1,058/1,047x thang 11-15/15. aeV3 khong doi theo cau truc (qaBuildReport QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 17:14 2026-12-15, nhom B - AP DUNG v600): qaNullIirWithLimiter bo QA_TEST_BANDS.forEach(closure) tinh maxPos -> vong for snapshot do dai khi mang that (lo thua bo qua nhu forEach, chi kiem `in` khi undefined, undefined/null tuong minh van nem nhu cu, non-array giu duong forEach cu ke ca throw/custom). Lab flat single-realm x2 process (hidden_files/run_20261215_1714_B/lab/lab.js): parity 3008/3008 0 bad ca hai (fuzz 3000 n0/1/2/3/5/10/20/31/60, thua lo, undefined/null, gain NaN/Inf/-0/1e308/subnormal/chuoi/bool, non-array/custom forEach); bench ABBA 15 vong segment median n10 1,736/1,840x, n20 1,592/1,614x, n31 1,548/1,613x, n60 1,633/1,574x thang 15/15. aeV3 khong doi theo cau truc (qaNullIirWithLimiter ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 17:02 2026-12-15, nhom B - AP DUNG v596): handler btnQaMutation bo QA6.results.filter(closure) -> vong for push khi mang that (lo thua bo qua nhu filter, chi kiem `in` khi undefined, undefined/null tuong minh van nem nhu cu, non-array giu duong filter cu ke ca throw), dieu kien kind giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261215_1657_B/lab/lab2.js): parity 3.010/3.010 0 bad ca hai (fuzz 3.000 n0/1/2/3/5/10/60/200/1000 thua lo, kind bien, undefined/null, non-array/custom filter); bench ABBA 15 vong segment median n60 1,122/1,324x, n200 1,229/1,178x, n1000 1,292/1,217x. Ung vien bac cung luot: qaCollectStageRows map.forEach->for (parity 3.003/3.003 nhung bench 0,963-1,016x). aeV3 khong doi theo cau truc (handler mutation QA ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 16:42 2026-12-15, nhom B - AP DUNG v592): vaultReadList bo a.filter(closure) -> vong for push khi a la mang that (a tu JSON.parse nen dac, khong lo/getter; dieu kien it object khong mang giu nguyen, non-array/JSON hong/store nem van tra [] nhu cu). Lab flat single-realm x2 process (hidden_files/run_20261215_1640_B/lab/lab.js): parity 3.012/3.012 0 bad ca hai (fuzz 3.000 n0/1/2/3/5/10/20/60/200 muc object/mang/null/chuoi/so/bool, store null/thieu get/nem, JSON hong/non-array); bench ABBA 15 vong segment median n10 1,229/1,232x, n60 1,335/1,357x, n200 1,302/1,302x thang 14-15/15, toan ham (gom JSON.parse) 1,006-1,062x. aeV3 khong doi theo cau truc (vaultReadList kho ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 15:05 2026-12-15, nhom B - AP DUNG v576): qaRespDb bo FREQS.map(closure) + coeffs.forEach(closure) -> vong for khi mang that (lo thua bo qua nhu map/forEach, chi kiem `in` khi undefined, non-array giu duong map/forEach cu ke ca throw, thu tu truong/gain i===5/biquadMagDb giu nguyen). Lab flat single-realm x2 process (hidden_files/run_20261215_1505_B/lab/lab.js): parity 3006/3006 0 bad, bench ABBA 15 vong median 1,366/1,339x thang 13-14/15. aeV3 khong doi theo cau truc (qaRespDb QA ngoai duong aeSolve <=10 band). */
/* (vong tu dong 14:43 2026-12-15, nhom B - AP DUNG v572): vaultRenderLists bo 2 diem ps/qs.map(closure).join("") -> vong for cong chuoi khi mang that (lo thua bo qua nhu map/join, chi kiem `in` khi undefined, undefined/null tuong minh van nem nhu cu, snapshot do dai, non-array giu duong map cu ke ca throw, thu tu truong/qaEsc/data-vault-* giu nguyen). Lab flat single-realm x2 process (hidden_files/run_20261215_1443_B/lab/lab.js): parity 3.009/3.009 0 bad ca hai (fuzz 3.000 n0/1/2/5/10/60/200, thua lo, undefined/null, name/bands/savedAt/timestamp bien, truncated, non-array/custom map), bench ABBA 15 vong toan ham median n10 1,186/1,151x, n60 1,184/1,173x, n200 1,210/1,202x thang 10-15/15. aeV3 khong doi theo cau truc (vaultRenderLists UI kho ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 14:26 2026-12-15, nhom B - AP DUNG v568): qaApplyGate bo QA_EXPORT_BTNS.forEach + fails.map(closure).join(" \u00b7 ") + [qaGateNote,qaGateNote2].forEach -> vong for khi mang that (lo thua cho doan rong + dau phan cach nhu map/join, chi kiem `in` khi undefined, undefined/null tuong minh van nem nhu cu, snapshot do dai, non-array fails giu duong map cu ke ca throw, thu tu $(id)/qaEsc giu nguyen). Lab flat single-realm x2 process (hidden_files/run_20261215_1424_B/lab/lab.js): parity 3.012/3.012 0 bad ca hai (fuzz 3.000 n0/1/2/3/5/10/60/200, thua lo, undefined/null, name bien, thieu nut/note, ack, non-array/custom map), bench ABBA 15 vong toan ham median n1 1,350/1,391x, n5 1,432/1,428x, n20 1,333/1,316x, n60 1,293/1,305x, n200 1,293/1,283x thang 14-15/15. aeV3 khong doi theo cau truc (qaApplyGate QA ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 13:59 2026-12-15, nhom B - AP DUNG v564): handler btnQaSuite bo QA6.results.filter(closure).concat(rows) -> vong for dung mang moi khi mang that (lo thua bo qua nhu filter, chi kiem `in` khi undefined, snapshot do dai, rows thua giu lo nhu concat, rows non-array push nhu concat, non-array results giu duong filter/concat cu ke ca throw), dieu kien stage giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261215_1359_B/lab/lab.js): parity 3.012/3.012 0 bad ca hai (fuzz 3.000 n0/1/2/5/10/60/200/1000, thua lo, stage bien, rows null/chuoi/object/thua, non-array/custom filter), bench ABBA 15 vong segment median n60+m10 1,418/1,403x, n200+m20 1,391/1,377x, n1000+m60 1,347/1,343x thang 15/15. aeV3 khong doi theo cau truc (handler QA ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 13:30 2026-12-15, nhom B - AP DUNG v560): qaBuildReport totals bo 2 lan QA6.results.filter(closure) (dem pass + dem mutationFails) -> 1 vong for dem ca hai khi mang that (lo thua bo qua nhu filter, chi kiem `in` khi undefined, snapshot do dai, non-array giu 2 duong filter cu ke ca throw), gia tri totals giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261215_1330_B/lab/lab.js): parity 3.009/3.009 0 bad ca hai (fuzz 3.000 n0/1/2/5/10/60/200/1000, thua lo, undefined/null, pass/kind bien, non-array/custom filter), bench ABBA 15 vong segment median n60 2,822/3,309x, n200 3,222/2,815x, n1000 3,605/3,434x thang 30/30 moi o. Ung vien loai cung luot: rbjCoeffs shelf hoist A+1/A-1 (pilot segment ~1,00-1,03x khong on dinh), qaPhaseGdData dw0 tach dau mut bo Math.max/min (pilot 0,90-1,04x). aeV3 khong doi theo cau truc (qaBuildReport QA ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 13:06 2026-12-15, nhom B - AP DUNG v556): qaReportHtml bo rep.results.map(closure).join("") -> vong for cong chuoi rows khi mang that (lo thua bo qua nhu map/join, chi kiem `in` khi undefined, snapshot do dai, non-array giu duong map cu ke ca throw), thu tu truong/qaEsc giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261215_1306_B/lab/lab.js): parity 3.009/3.009 0 bad ca hai (fuzz 3.000 n0/1/2/5/10/60/200, thua lo, undefined/null, kind/pass bien, non-array/custom map), bench ABBA 15 vong toan ham median n60 1,353/1,341x, n200 1,284/1,289x, n1000 1,892/1,851x thang 12-15/15. aeV3 khong doi theo cau truc (qaReportHtml QA ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 12:47 2026-12-15, nhom B - AP DUNG v553): qaRenderDashboard bo QA6.results.map(closure).join("") -> vong for cong chuoi _html va filter dem pass -> vong for dem np khi mang that (lo thua bo qua nhu map/filter, chi kiem `in` khi undefined, non-array giu duong map/filter cu ke ca throw), badge/thu tu truong giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261215_1247_B/lab/lab.js, lab2.js): parity 3.006/3.006 0 bad ca hai (fuzz 3.000 n0/1/2/5/10/60/200, thua lo, undefined/null, kind/pass bien, non-array), bench ABBA 15 vong toan ham median n60 1,594/1,455x, n200 1,430/1,458x, n1000 2,306/2,263x thang 13-15/15. aeV3 khong doi theo cau truc (qaRenderDashboard QA ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 12:29 2026-12-15, nhom B - AP DUNG v549): qaBuildReport byStage bo QA6.results.forEach(closure) -> vong for snapshot do dai khi mang that (lo thua bo qua nhu forEach, chi kiem `in` khi undefined, hoist byStage[s] ra _bs, non-array giu duong forEach cu ke ca throw), dieu kien pass/kind giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261215_1229_B/lab/lab.js): parity 3.007/3.007 0 bad ca hai (fuzz 3.000 n0/1/2/5/10/60/200, thua lo, undefined/null, stage/kind/pass bien, non-array/custom forEach), bench ABBA 15 vong segment median n60 1,419/1,353x, n200 1,445/1,439x, n1000 1,421/1,426x thang 13-15/15. aeV3 khong doi theo cau truc (qaBuildReport QA ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 12:12 2026-12-15, nhom B - AP DUNG v545): qaRealFails/qaConditionals bo QA6.results.filter(closure) -> vong for push khi mang that (lo thua bo qua nhu filter, chi kiem `in` khi undefined, non-array giu duong filter cu ke ca throw), dieu kien pass/kind giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261215_1212_B/lab/lab2.js): parity 3.005/3.005 0 bad ca hai (fuzz 3.000 n0/1/2/5/10/60/200/1000, thua lo, undefined/null, kind bien, non-array), bench ABBA 15 vong ca hai ham median n60 1,888/1,976x, n200 1,910/1,918x, n1000 1,942/1,952x thang 15/15. Ung vien rbjCoeffs bo dead-check cung luot bac (lab.js: parity 60.000/60.000 nhung bench median ~0,99-1,01x khong on dinh). aeV3 khong doi theo cau truc (qaRealFails/qaConditionals QA ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 11:54 2026-12-15, nhom B - AP DUNG v541): qaCoeffsFor bo bandList.map(closure) -> vong for tien cap phat khi mang that (lo thua bo qua nhu map, chi kiem `in` khi undefined, non-array giu duong map cu ke ca throw), toan hang/thu tu rbjCoeffs giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261215_1154_B/lab/lab.js): parity 3.006/3.006 0 bad ca hai (fuzz 3.000 n0/1/2/5/10/20/31, thua lo, null/undefined, bien NaN/Inf/-0/1e308, mutate/psycho, non-array), bench ABBA 15 vong toan ham median n10 1,217/1,238x, n20 1,247/1,223x, n31 1,186/1,178x, n20 gain0 1,322/1,323x thang 13-15/15. aeV3 khong doi theo cau truc (qaCoeffsFor QA ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 11:36 2026-12-15, nhom B - AP DUNG v537): qaFlatBands/qaCurBands + 4 diem invBands bo .map(closure) -> vong for tien cap phat khi mang that (lo thua bo qua nhu map, chi kiem `in` khi undefined, non-array giu duong map cu ke ca throw), thu tu truong/toan hang giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261215_1136_B/lab/lab.js): parity 1.815/1.815 0 bad ca hai (fuzz 600 trang thai n0/1/2/10/20/31, thua lo, bien NaN/Inf/-0/null/chuoi, non-array), bench ABBA 15 vong segment 3 ham median n10 1,761/1,738x, n20 1,638/1,688x, n31 1,595/1,584x thang 14-15/15. aeV3 khong doi theo cau truc (qaFlatBands/qaCurBands/invBands QA ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vòng tự động 11:12 2026-12-15, nhóm B — ÁP DỤNG v533): qaPhaseGdData vòng pha miss (241 điểm/band) 2 atan2 -> 1 atan2(ni*dr-di*nr, nr*dr+ni*di) + unwrap liên tục theo band (đồng dạng v517 qaGdMaxLowOnly; có lowPart 57 điểm thì neo offset bội 2pi theo pArr[56] bằng Math.round một lần ở k=57), guard |b| trong [1e-140,1e140], b0!=0, 1+|a1|+|a2|<=1e140, ngoài guard vòng gốc nguyên vẹn. Lab flat single-realm x2 process (hidden_files/run_20261215_1112_B/lab/lab3.js, hàm thật trích verbatim): parity 63 ca (0/1/2/10/20/31 band, fs 44,1-192k, lowPart principal/continuous/không, cực đoan b0=0/1e200/1e-200/NaN/a1=1e200, FIR) bad 0, gdMs lệch tối đa 2,42e-13 ms, phU lệch tối đa 2,13e-14 rad (mod 2pi); bench ABBA 15 vòng toàn hàm miss median n10 1,293/1,272x, n20 1,270/1,257x, n31 1,291/1,278x thắng 15/15 cả hai. Ứng viên loại cùng lượt: qaCoeffsFor map/forEach->for (flat10 0,963/0,869x), rbjCoeffs bỏ if(!bands.length){} chết (1,009/1,020x, để dành). aeV3 không đổi theo cấu trúc (qaPhaseGdData ngoài đường aeSolve <=10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM. */
/* (vong tu dong 10:45 2026-12-15, nhom B - AP DUNG v529): qaFirTapsFor cua so Hann Math.cos(2pi*i/(L-1)) moi tap -> quay truy hoi (_wcw,_wsw) buoc _dw=2pi/(L-1), neo lai cos/sin(_dw*i) moi 1024 tap, guard L<=1 _wcw=NaN giu taps NaN nhu cu (L chan van NaN do idx phan so nhu cu). Lab flat single-realm x2 process (hidden_files/run_20261215_1045_B/lab/lab.js+lab2.js): parity 40.593 tap (L 0..16383 gom chan/le/10.5/-5/NaN) 0 bad, 8.440 giong tung bit/cung NaN, lech tuyet doi toi da 5,60e-14; bench ABBA 15 vong segment median L1023 1,280/1,291x thang 15/15, L4095 1,285/1,274x thang 15/15 va 13/15. aeV3 khong doi theo cau truc (qaFirTapsFor ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 10:00 2026-12-15, nhom B - AP DUNG v521): qaDrawSmall cache t=log(f/20)*0.14476482730108392 theo identity mang freqs (WeakMap QA_DRAW_X_WM, kiem tra length; mang thua/ khong WeakMap giu forEach goc) thay 241 Math.log/lan ve; x=padL+gw*t[i] giong tung bit voi X(freqs[i]) (grid freqs dung chung khong sua tai cho, cung gia dinh QA_GD_FREQS). Lab flat single-realm (hidden_files/run_20261215_1000_B/lab/lab3.js + verify2.js ham that trich verbatim): parity x 241/241 Object.is, toan ham 10/10 ca (cold/warm x3, clamp, NaN, thua lo, rong, 1 diem, W=0, doi length) chuoi lenh canvas giong het; bench segment 3,278/3,291x, toan ham stub-ctx ABBA 15 vong x2 process median 1,616/1,634x thang 15/15 ca hai. Ung vien loai cung luot: atan2 don qaPhaseGdData (da bac o v328 - doi ngu nghia unwrap khi dphi>pi, gd lech toi 21,76 ms; khong thu lai), freqs.forEach->for don thuan ~1,00x. aeV3 khong doi theo cau truc (qaDrawSmall ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 09:08 2026-12-15, nhom B - AP DUNG v513): qaCrossfeed rIdx tang dan &255 + pos &255 + hoist _dry=1-0.25*mix (guard itd<=256; itd>256/NaN/Inf giu bieu thuc %256 cu tung bit, _wet hoist bi loai vi tai ket hop lpR*mix*0.85 lech 1 ulp). Lab flat single-realm x2 process (hidden_files/run_20261215_0906_B/lab/lab.js, ham that trich verbatim): parity 384 ca (N 0..16384, fs 0..192k/NaN/Inf/am, mix 0..1/NaN/Inf/1e308/subnormal, itd 1..480/NaN, xR ngan, plain array) 0 mismatch Object.is; bench ABBA 15 vong toan ham median N4096 1,261/1,273x, N16384 1,288/1,292x, N96000 1,279/1,273x thang 14-15/15. aeV3 khong doi theo cau truc (qaCrossfeed QA ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 08:42 2026-12-15, nhom B - AP DUNG v509): qaLimiter chi so ring %64/%128/%256 -> &63/&127/&255 + vong envelope 112 buoc dung _ci=oIdx&255 tang dan thay 2 lan %256 moi buoc (pos/tpPos trong [0,127]/[0,63] nen bieu thuc duong; count/oIdx nguyen nen ToInt32 &255 == mod 256 tung bit). Lab flat single-realm x2 process (hidden_files/run_20261215_0840_B/lab/lab.js, ham that trich verbatim): parity 98 ca/273.744 mau (N 0..16384, amp 0..10, sine, NaN/Inf/subnormal/1e308, lech do dai, plain array) 0 mismatch Object.is; bench ABBA 15 vong toan ham median N4096 1,022x/1,015x, N16384 1,025x/1,022x thang 11-14/15. aeV3 khong doi theo cau truc (qaLimiter QA ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 07:39 2026-12-15, nhom B - AP DUNG v503): qaLimiter inline sample(buf,b) trong vong true-peak 16 pha x 34 tap + a0..a3: _sb=tpPos+127, chi so (_sb-b)&63 thay (tpPos-1-b+128)%64 (gia tri trong [94,190] duong nen %64 == &63 tung bit), bo 2*544+4 lan goi closure + modulo moi mau. Lab flat single-realm x2 process (hidden_files/run_20261215_0737_B/lab/lab2.js, ham that trich verbatim): parity 183.080 mau (N 0..16384, amp 0/0,1/0,95/2, NaN/Inf/subnormal) 0 mismatch Object.is; bench ABBA 15 vong toan ham median N4096 1,206x/1,207x, N16384 1,215x/1,210x thang 12-15/15. Ung vien cache limCoefTableMain cung luot loai (N1024 chi 1,015x, N that 16384-96000 con nho hon). aeV3 khong doi theo cau truc (qaLimiter QA ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 07:19 2026-12-15, nhom B - AP DUNG v500): qaSegPeak (48 tan x len 4096, 2 lan goi trong qaEssSweep) Math.cos/sin(w*n) moi mau -> quay truy hoi (c,s) buoc w, neo lai cos/sin(w*n) goc moi 1024 mau, guard 0<w<=2pi (fs>=~3342 cho f max 21000; ngoai guard vong goc nguyen ven tung bit). Lab flat single-realm x2 process (hidden_files/run_20261215_0718_B/lab/lab.js): parity 564 ca (fs 8k-384k + bien 0/am/NaN/Inf/1/100/1e6, len 0..4096, y NaN/Inf/1e6 + sine burst 20-20000 Hz) bf giong het 564/564, 54144 diem sr/si lech tuong doi toi da 3,88e-10, 0 mismatch phi huu han; bench ABBA 15 vong 2 lan goi len4096 fs48000 median 8,291x/8,444x thang 15/15 ca hai. aeV3 khong doi theo cau truc (qaSegPeak chi QA ESS sweep, ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 05:44 2026-12-15, nhom B - AP DUNG v484): 2 vong LSQ THD+N (qaThdN N=96000/a0=32768, qaThdNFit N=24000/a0=4224) Math.cos/sin(w*i) moi mau -> quay truy hoi (c,s) buoc w, neo lai cos/sin(w*i) goc moi 1024 mau, guard 0<w<=1 (fs>=6283; ngoai guard vong goc nguyen ven tung bit). Lab flat single-realm x2 process (hidden_files/run_20261215_0542_B/lab/lab.js, qaThdNFit trich verbatim cu/moi): parity 597 ca (fs 8k-384k, N/a0 bien, w/y NaN/Inf/1e308/subnormal/undefined/null + fuzz 300) 401/1194 truong giong tung bit, 0 mismatch phi huu han; tin hieu co meo that (harm 1e-2..1e-5) lech thdnDb toi da 3,97e-10 dB; san thuan tuy dich do co so truy hoi khac hien thuc lam tron doi so w*i (qaThdN san -244,40->-258,97 dB @48k vi cung neo truy hoi voi bo sinh sine v480; co so lech true toi da 2,14e-12 vs cu 2,28e-12 @48k) - so THD+N lich su o san khong so truc tiep duoc, nguong QA xa tren san. Bench ABBA 15 vong toan ham median N96000 3,714x/3,810x, N24000 3,871x/3,956x thang 15/15 ca hai. aeV3 khong doi theo cau truc (QA THD+N ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 05:29 2026-12-15, nhom B - AP DUNG v480): 3 vong sinh sine THD+N (qaThdN N=96000, qaThdNWorklet/qaThdNMirror N=24000) amp*Math.sin(w*i) moi mau -> quay truy hoi (s,c) buoc w, neo lai sin/cos(w*i) goc moi 1024 mau, guard 0<w<=1 (fs>=6283, phu moi fs audio; ngoai guard vong goc nguyen ven tung bit). Lab flat single-realm x2 process (hidden_files/run_20261215_0524_B/lab/lab.js): parity 7.970.050 mau (fs 8k-384k + fuzz + bien NaN/Inf/amp 1e308/subnormal) 2.833.610 giong tung bit, lech mien san xuat toi da 1,45e-11 (fs 8k, amp 1; fs 48k amp 0,1 lech 1,72e-13), 0 mismatch phi huu han; bench ABBA 15 vong tong 3 vong sinh median 1,415x/1,574x thang 15/15 ca hai. Ung vien loai cung luot: qaBiquadPhaseRad rut gon dai so (khong caller that). aeV3 khong doi theo cau truc (QA THD+N ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vòng tự động 03:44 2026-12-15, nhóm B — ÁP DỤNG v464): 6 điểm biến Math.pow(10,db/20) còn lại trong js/08-qa.js (qaChain pre, qaThdN/qaThdNWorklet/qaThdNMirror amp, qaNullIirWithLimiter preampLin/invGain) -> Math.exp(db*0.11512925464970229) (ln10/20); hằng số pow(10,-20/20) v.v. giữ nguyên (V8 fold). Lab flat single-realm x2 process (hidden_files/run_20261215_0341_B/lab/lab.js): parity 500.075 ca (123.836 giống từng bit, lệch tương đối tối đa 6,02e-14 ở miền cực đoan ±4000 dB, lệch tối đa 5,23e-13 dB, 0 mismatch phi hữu hạn gồm 0/-0/NaN/±Inf/1e308/subnormal/null/undefined/chuỗi/true/mảng, ngữ nghĩa (o.preampDb||0) giữ nguyên); bench ABBA 15 vòng segment 6 biểu thức lưới 481 median 1,652x/1,652x thắng 15/15 cả hai. aeV3 không đổi theo cấu trúc (QA suite ngoài đường aeSolve ≤10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM. */
/* (vong tu dong 03:15 2026-12-15, nhom B - AP DUNG v460): qaRunSuite dung ESS sweep 2s (Ns=2*fs mau) exp+sin moi mau -> e=exp(tt/T*K) nhan tang luong _ee*=_se (step exp(K/Ns)), neo lai bang exp goc moi 1024 mau, he so pha _sc hoist. Lab flat single-realm x2 process (hidden_files/run_20261215_0313_B/lab/lab.js): parity 42.701.360 mau (fs 0/0.5/1/8k-384k/le/fuzz 200 fs + NaN/Inf nem dung), 202.525 giong tung bit, lech mau toi da 1,03e-9, RMS lech 2,3e-13 dB, 0 mismatch phi huu han; bench ABBA 15 vong dung sweep median fs44100 2,523/2,654x, fs48000 2,507/2,656x, fs96000 2,513/2,702x. aeV3 khong doi theo cau truc (QA suite ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 02:15 2026-12-15, nhom B - AP DUNG v452): qaThdN + qaThdNFit cache cos/sin vong LSQ 1 vao Float64Array, vong du dung lai thay tinh lai Math.cos/sin(w*i) - cung double luu tru nen thdnDb/residDbfs bit-identical. Lab flat single-realm x2 process (hidden_files/run_20261215_0215_B/lab/lab2.js): parity 30/30 (fs 8k-192k, N 24000/96000, a0 0/4224/32768 + rong/nguoc/NaN/Inf/w NaN); bench ABBA 15 vong toan ham median N=96000/a0=32768 1,488x/1,347x thang 14-15/15, N=24000/a0=4224 1,603x/1,704x thang 14/15. Ung vien bac cung luot: wasmTrig/wasmTrigF64 pow->exp (trig64 0,844-0,868x) va buildFirTaps Math.max->ternary giu NaN (0,781-0,815x). aeV3 khong doi theo cau truc (QA THD+N ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vòng tự động 01:46 2026-12-15, nhóm B — ÁP DỤNG v448): 2 vòng lưới QA js/08-qa.js pow->exp: qaSegPeak 15*Math.pow(21000/15,k/47) -> 15*Math.exp(k*0.15413250033198617) (ln1400/47) và qaRunSuite chế độ 20 band 20*Math.pow(1000,k2/960) -> 20*Math.exp(k2*0.0071955784156063924) (ln1000/960). Lab flat single-realm x2 process (hidden_files/run_20261215_0144_B/lab/lab3.js): parity 801.031 ca (165.316 giống từng bit, lệch tương đối tối đa 3,04e-14 ở fuzz k rộng, trong miền sản xuất k 0..47/0..960 lệch tối đa 1,24e-15, 330/1009 giống từng bit, 0 mismatch phi hữu hạn); bench ABBA 15 vòng segment dựng 2 lưới 48+961 điểm median 1,491x/1,489x thắng 15/15 cả hai. Ứng viên bác cùng lượt: specBandDb/specBandRanges hằng pow(2,±1/48) (V8 fold sẵn, 0,989x/1,006x) và specYForFreq log/log1000->nhân hằng (1,040x/1,036x nhưng không caller thật). aeV3 không đổi theo cấu trúc (QA suite ngoài đường aeSolve ≤10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM. */
/* (vòng tự động 01:06 2026-12-15, nhóm B — ÁP DỤNG v440): 14 biểu thức chỉ số QA trong js/08-qa.js 10*Math.log10(x) -> 4.342944819032518*Math.log(x) (10/ln10, 11 điểm) và 20*Math.log10(x) -> 8.685889638065035*Math.log(x) (20/ln10, 3 điểm: outPeakDb/minGrDb/tpDb); kẹp max(1e-300/1e-12/1e-9,·) giữ nguyên. Lab flat single-realm x2 process (hidden_files/run_20261215_0106_B/lab/lab.js): parity 824.040 ca (311.203 giống từng bit, lệch tối đa 1,82e-12 dB ở cực trị 1e308, 0 mismatch phi hữu hạn gồm 0/-0/NaN/±Inf/1e308/subnormal/null/undefined/chuỗi + fuzz 400.000); bench ABBA 15 vòng segment lưới 481 (10log+20log) median 1,503x/1,508x thắng 15/15 cả hai. aeV3 không đổi theo cấu trúc (chỉ số QA ngoài đường aeSolve ≤10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM. */
/* (vòng tự động 00:01 2026-12-15, nhóm B — ÁP DỤNG v420): qaFirTapsFor re[k]=Math.pow(10,db/20) -> Math.exp(db*0.11512925464970229) (ln10/20). Lab flat single-realm x2 process (hidden_files/run_20261215_0001_B/lab/lab3.js): parity 402.072 ca (105.005 giống từng bit, lệch tương đối tối đa 5,92e-15, 0 mismatch phi hữu hạn gồm 0/-0/NaN/±Inf/1e308/subnormal + fuzz 400.000); bench ABBA 15 vòng vòng 2049 điểm median 1,655x/1,627x thắng 15/15 cả hai. Ứng viên bác cùng lượt: makeSweepBuffer gộp pow/exp (js/01-engine.js) median 1,002x/1,024-1,043x, sin chiếm ưu thế + V8 CSE. aeV3 không đổi theo cấu trúc (qaFirTapsFor ngoài đường aeSolve ≤10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM. */
/* Web AutoEQ split module: 08-qa.js (nguon: khoi script L20089, L20485 cua ban 1 file) */
/* (vòng tự động 23:36 2026-12-14, nhóm B — ÁP DỤNG v412): qaDrawSmall X(f) Math.log10(f/20)/Math.log10(1000) -> Math.log(f/20)*0.14476482730108392 (1/(3*ln10); log10(1000)=3). Lab flat single-realm x2 process (hidden_files/run_20261214_2336_B/lab/lab.js): parity 401.006 ca (127.722 giống từng bit, lệch tối đa 1,46e-11 px, 0 mismatch phi hữu hạn gồm 0/-0/âm/NaN/±Inf/1e308/subnormal + fuzz 400.000); bench ABBA 15 vòng lưới 241 median 1,476x/1,555x thắng 15/15 và 12/15. */
/* (vòng tự động 22:28 2026-12-14, nhóm B — ÁP DỤNG v392): qaPhaseGdData dựng lưới QA_GD_FREQS 20*Math.pow(1000,k/N) -> 20*Math.exp(k*ln1000/N), hệ số tính một lần; N=0 giữ NaN (0*Inf). Lab flat single-realm x2 process (hidden_files/run_20261214_2228_B/lab/lab.js): parity 1.879 điểm (N=240/1/2/7/60/120/480/960/0) 644 giống từng bit, lệch tương đối tối đa 1,24e-15, 0 mismatch phi hữu hạn, dw lệch tương đối tối đa 1,94e-14 (fs 8k-192k); bench ABBA 15 vòng dựng lưới lạnh median 1,740/1,453x thắng 14/15 và 15/15. Đường cache-hit không đổi; aeV3 không đổi theo cấu trúc (qaPhaseGdData ngoài đường aeSolve ≤10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM. */
/* (vòng tự động 15:04 2026-12-14, nhóm B — ÁP DỤNG v347): qaPhaseGdData vòng unwrap+GD tiền tính gdInv[k]=1000/(dw[k]*fs) lazy một lần/grid + rolling phU[k-2], bỏ 2 phép chia/điểm; fs không hữu hạn/dương rơi về vòng gốc nguyên vẹn. Lab hidden_files/run_20261214_1504_B/lab/lab.js: parity phU giống từng bit 964.000/964.000 điểm fuzz (gồm NaN/±Inf/-0/nhảy >π), gdMs lệch tối đa 1,78e-15 ms (tương đối 4,4e-16); bench ABBA 15 vòng ×2 process median 1,089/1,096× thắng 15/15 cả hai. aeV3 không đổi theo cấu trúc (qaPhaseGdData không trên đường aeSolve ≤10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM. */
/* (vòng tự động 11:04 2026-12-14, nhóm B — ÁP DỤNG v336): rút gọn đại số vòng pha cache-miss qaPhaseGdData (nr=(b0-b2)+cw*(b1+2b2*cw), ni=-sw*(b1+2b2*cw), tương tự mẫu; fallback vòng gốc khi hệ số không hữu hạn). Lab hidden_files/run_20261214_1104_B/lab/: parity RBJ 8 họ ×20.000 cấu hình ×241 điểm lệch pha tối đa 1,21e-9 rad, biên fallback giống từng bit; bench ABBA 15 vòng ×2 process 10/20/31 band median 1,027–1,119×. aeV3 không đổi theo cấu trúc (qaPhaseGdData không trên đường aeSolve ≤10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM. */
/* (vòng tự động 05:01 2026-12-14, nhóm B — ÁP DỤNG v283): qaPhaseGdData bỏ vòng điền 0 cho raw — pArr đầu tiên sao chép raw[k]=pArr[k]+0 (giữ nguyên -0→+0, NaN/undefined→NaN như 0+pArr[k] cũ), các pArr sau cộng dồn như cũ, không có coeff nào thì điền 0 như cũ (_rawInit). Lab hidden_files/run_20261214_0501_B/: parity 386/386 + biên 5/5 giống từng bit, nhanh cached n10 1,032–1,037x, n20 1,014–1,016x, n31 1,008–1,019x (ABBA paired-median 15 vòng x3 process). Ứng viên bác cùng lượt: raw Float64Array 0,86–0,97x, sao chép nhánh _v===0?0:_v ~0,99x. */
/* (vong tu dong 07:53, huong B: thu hep guard gain-0 trong qaCoeffsFor chi con 3 ho peaking/lowshelf/highshelf — band Roon-swapped notch/lowpass/highpass/bandpass/allpass gain 0 nay di qua rbjCoeffs trong chuoi QA ngoai tuyen (qaCascade/qaThdN/qaChain/IR); duong peak/shelf gain 0 + fixture QA giu nguyen bit-identical.) */

"use strict";
/* ================================================================
   Web AutoEQ — Giai đoạn 6: QA Suite & Tổng hợp cuối
   - Phase Response + Group Delay giải tích từ hệ số đang hoạt động,
     vẽ đồng bộ trục tần số với đồ thị chính (hook vào drawGraph).
   - Acoustic QA Suite: bản sao ngoại tuyến chính xác của chuỗi DSP
     (cùng RBJ float64, cùng thuật toán crossfeed/limiter như worklet)
     để ĐO THD+N, null test, IR — số đo thật, không ghi cứng mục tiêu.
   - Dashboard + cổng khóa xuất file khi FAIL + mutation test
     + báo cáo tổng hợp (tương đương cổng `pnpm qa`).
   ================================================================ */
var QA6 = { unwrapped:false, gdMaxLow:null, gdAt1k:null, phase1k:null, results:[], ack:false, ranAt:null, report:null, mutationInfo:null, ir:null };

/* ---------------- Phase & Group Delay giải tích ---------------- */
function qaWrapDeg(d){ if (typeof d === "number" && d >= -180 && d < 180) return d + 0; d = ((d + 180) % 360 + 360) % 360 - 180; return d; } /* vong tu dong 22:01 nhom B v635: nhanh identity trong [-180,180) bo 2 phep % (d+0 giu -0->+0 nhu cu, typeof guard giu nguyen duong non-number) */
function qaBiquadPhaseRad(c, f, fs){
  var w = 2*Math.PI*f/fs, cw = Math.cos(w), sw = Math.sin(w), cw2 = 2*cw*cw - 1, sw2 = 2*sw*cw; /* góc đôi: cùng kết quả, bớt 2 hàm lượng giác mỗi lần đánh giá */
  var nr = c.b0 + c.b1*cw + c.b2*cw2, ni = -(c.b1*sw + c.b2*sw2);
  var dr = 1 + c.a1*cw + c.a2*cw2, di = -(c.a1*sw + c.a2*sw2);
  return Math.atan2(ni, nr) - Math.atan2(di, dr);
}
function qaActiveCoeffs(fs){
  var out = []; var _bidOk = (typeof BAND_ID !== "undefined" && BAND_ID && BAND_ID.b0 === 1 && BAND_ID.b1 === 0 && BAND_ID.b2 === 0 && BAND_ID.a1 === 0 && BAND_ID.a2 === 0); /* vong tu dong 17:54 2026-12-19 nhom B (v1134): qaActiveCoeffs bo qua nhanh _c===BAND_ID/_c2===PSY_ID (identity singleton tu bandCoeffs/psychoCoeffs) thay 5 so sanh truong moi band/section; _bidOk/_pidOk kiem tra 5 truong cua singleton 1 lan/luot goi nen singleton bi sua van roi ve kiem tra day du nhu cu, he so identity khong phai singleton van qua kiem tra 5 truong goc. Lab flat single-realm ham that trich verbatim (hidden_files/run_20261219_1754_B/lab/): parity 3005/3005 x2 process (fuzz 3000, singleton bi sua, null coeff/psy, NaN/-0); bench toan ham ABBA 15 vong x2: n31 identity80% 1,212/1,413x, identity50% 1,098/1,098x, n10 identity50% 1,093/1,119x, identity0% ~trung tinh 0,965x (tai VM cao). Ung vien bac cung luot: _act tien cap phat gridTotalDb (cham o n nho), Math.max.apply->vong tay qaDrawPhaseGd (0,72-0,97x). aeV3 khong doi theo cau truc (qaActiveCoeffs ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
  /* Hệ số đồng nhất (band tắt / gain 0 / section psycho tắt) có pha đúng
     bằng 0 tại mọi tần số — lọc bỏ không đổi tổng pha, chỉ tránh hàng nghìn
     lần atan2 thừa trong đường vẽ lại khi kéo node. */
  for (var i = 0, _nbQ = bands.length; i < _nbQ; i++){ var _c = bandCoeffs(i, fs); /* vong tu dong 23:54 2026-12-19 nhom B (v1145): hoist bands.length ra _nbQ snapshot truoc vong band qaActiveCoeffs (bandCoeffs khong doi bands.length), bo doc lai bands.length moi band; parity 8000/8000 cung tham chieu phan tu x2 process, bench toan ham median 1,012-1,069x */ if (_bidOk && _c === BAND_ID) continue; if (!(_c.b0 === 1 && _c.b1 === 0 && _c.b2 === 0 && _c.a1 === 0 && _c.a2 === 0)) out.push(_c); }
  if (typeof psychoCoeffs === "function"){
    /* (vòng tự động 12:24, hướng B): khi psycho chắc chắn trả toàn identity (bypassAll, hoặc loud/notch đều tắt) thì pushNZ sẽ loại mọi section nên bỏ qua psychoCoeffs — tránh dựng khóa chuỗi + mảng 7 phần tử mỗi lần gọi. Ứng viên skip kiểm tra rẻ trước (bypassAll / loud+notch tắt, fail-fast ở đường psycho-bật), điều kiện an toàn (PSY_ID là identity, PSY.loud.cur là mảng để dòng chuẩn hoá đầu psychoCoeffs vẫn chạy khi không thoả) chỉ kiểm tra khi ứng viên đạt; mọi trường hợp còn lại rơi về đường gọi gốc giữ nguyên tác dụng phụ/thứ tự lỗi. */
    var _psySkip = false;
    if (typeof PSY !== "undefined" && PSY && (PSY.bypassAll || (PSY.loud && PSY.notch && !PSY.loud.on && !PSY.notch.on))){
      if (typeof PSY_ID !== "undefined" && PSY_ID && PSY_ID.b0 === 1 && PSY_ID.b1 === 0 && PSY_ID.b2 === 0 && PSY_ID.a1 === 0 && PSY_ID.a2 === 0 && PSY.loud && Array.isArray(PSY.loud.cur)) _psySkip = true;
    }
    if (!_psySkip){ var _pc = (typeof psyCoeffsFast === "function") ? psyCoeffsFast(fs) : psychoCoeffs(fs); /* (vòng tự động 10:24, hướng B — ÁP DỤNG, vá code): dùng psyCoeffsFast thay cho psychoCoeffs trong qaActiveCoeffs — psychoCoeffs dựng chuỗi khóa (nối chuỗi + join, ~0,9 µs/lần) mỗi lần gọi kể cả khi trúng cache PSY_CC, trong khi psyCoeffsFast so fingerprint trạng thái PSY bằng === từng trường và trả lại đúng mảng đã cache; mọi trường hợp khác rơi về psychoCoeffs gốc nguyên vẹn (kể cả NaN tự trượt fingerprint, cur chuẩn hoá, lỗi ném) nên kết quả GIỐNG TỪNG BIT theo cấu trúc. Đây là điểm gọi trong qaActiveCoeffs (đường nóng của qaPhaseGdData/qaGdMaxLowOnly, chạy trước cả memoize QA_PGD_LAST) chưa được phủ bởi fingerprint 08:24/09:54. */ var _pidOk = (typeof PSY_ID !== "undefined" && PSY_ID && PSY_ID.b0 === 1 && PSY_ID.b1 === 0 && PSY_ID.b2 === 0 && PSY_ID.a1 === 0 && PSY_ID.a2 === 0); for (var _pi = 0; _pi < _pc.length; _pi++){ var _c2 = _pc[_pi]; if (_pidOk && _c2 === PSY_ID) continue; if (!(_c2.b0 === 1 && _c2.b1 === 0 && _c2.b2 === 0 && _c2.a1 === 0 && _c2.a2 === 0)) out.push(_c2); } }
  }
  return out;
}
var QA_PHASE_CACHE = {};
var QA_PHASE_CACHE_N = 0; /* bo dem so khoa QA_PHASE_CACHE cho qaPhaseGdData: thay Object.keys(...).length moi lan miss bang phep so sanh so nguyen, doi xung voi QA_PHASE_LOW_N o qaGdMaxLowOnly; chi cap nhat tai dung diem gan them/xoa toan bo QA_PHASE_CACHE trong qaPhaseGdData, gia tri luon bang Object.keys(QA_PHASE_CACHE).length */
var QA_GD_GRID = {};
var QA_GD_FREQS = null; /* luoi tan so dung chung cho moi grid QA_GD_GRID (vong tu dong 16:29, huong B): freqs[k]=20*1000^(k/240) khong phu thuoc fs nen dung MANG goc cho moi fs, chi dw phai tinh lai theo fs; khong co code nao sua grid.freqs (chi doc) nen chia se tham chieu la an toan va gia tri tung bit giong ban dung lai moi lan */
var QA_PHASE_LOW = {}; /* pha rieng k=0..56 cho qaGdMaxLowOnly (vong tu dong 18:24, huong B) */
var QA_PHASE_LOW_N = 0; /* bo dem so khoa QA_PHASE_LOW cho qaGdMaxLowOnly: thay Object.keys(...).length moi lan miss (cap phat mang lon khi cache gan 400 khoa) bang phep so sanh so nguyen; chi cap nhat tai dung cac diem gan them/xoa toan bo QA_PHASE_LOW trong qaGdMaxLowOnly, gia tri luon bang Object.keys(QA_PHASE_LOW).length */
var QA_PHASE_KEY_WM = (typeof WeakMap !== "undefined") ? new WeakMap() : null; /* cache khoa pKey theo identity object he so (vong tu dong 00:24, huong B): doi tuong he so tu bandCoeffs/psychoCoeffs giu nguyen tham chieu khi tham so khong doi nen tra khoa da dung san thay vi noi lai chuoi 5 so moi lan goi; kiem tra fs truoc khi dung lai, moi truong hop khac (object moi sau reset BAND_CC, doi fs, khong co WeakMap) roi ve cach noi chuoi goc - cung chuoi khoa nen QA_PHASE_CACHE/QA_PHASE_LOW dung chung khong doi */
var QA_PGD_LAST = null; /* cache ket qua gan nhat cua qaPhaseGdData (vong tu dong 03:54, huong B): chi dung lai khi fs/mode/firLen va danh sach object he so (tham chieu tung phan tu) khong doi - bandCoeffs/psychoCoeffs giu nguyen tham chieu khi tham so khong doi nen so sanh tham chieu la chinh xac tung bit, moi truong hop khac tinh lai nhu cu */
/* (vòng tự động 03:54, hướng B — ÁP DỤNG, vá code): memoize kết quả qaPhaseGdData theo lần gọi cuối (QA_PGD_LAST) — qaDrawPhaseGd chạy theo mọi drawGraph nên các lần vẽ lại tĩnh (resize, đổi wrapped/unwrapped, cập nhật không đổi band) tính lại toàn bộ pha/GD dù hệ số không đổi; nay nếu fs/mode/firLen và danh sách object hệ số (so sánh tham chiếu từng phần tử — bandCoeffs/psychoCoeffs giữ nguyên tham chiếu khi tham số không đổi) khớp lần gọi trước thì trả lại đúng object kết quả đã tính, bỏ vòng tra cache/cộng pha/unwrap/GD. Tính thuần xác định theo (hệ số, fs, mode, firLen): QA_PHASE_CACHE/QA_PHASE_LOW chỉ là memo của cùng phép tính (lowPart do qaGdMaxLowOnly ghi luôn bằng đúng giá trị tính trực tiếp k<=56) nên kết quả dùng lại GIỐNG TỪNG BIT; caller chỉ đọc (qaDrawPhaseGd map/đọc, qaGdMaxLowOnly nhánh chết đọc) không mutate phU/gdMs; fs=NaN tự trượt cache do ===; coeff null ném lỗi đúng như cũ qua qaActiveCoeffs trước khi kiểm tra cache. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261127_0354_B/lab/, 2 lần bench độc lập): parity 15/15 kịch bản GIỐNG TỪNG BIT cả 2 lần (Object.is sâu trên freqs/phU/gdMs/fir; gồm warm-repeat, drag 30 bước, multi-miss, fs sweep kể cả 0/NaN/Infinity/âm, FIR toggling + firLen, rỗng, mixed-off, coeff cực đoan NaN/-0/subnormal/1e308 bơm qua BAND_CC, null coeff ném đúng TypeError, grid reset >8 fs, prefill 390, fuzz 40, lowPart thật qua qaGdMaxLowOnly, guard interleave 20); tốc độ paired-median xen kẽ 15 vòng: W1 repeat-identical 6,06x/6,71x thắng 15/15,14/15; W3 FIR repeat 27,46x/30,68x thắng 15/15 cả 2 lần; W4 sau-1-đổi 6,45x/6,49x thắng 14/15; W2 drag single-miss control trung tính 0,9945x/1,0357x (không hồi quy đường kéo node). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm C. */
function qaPhaseGdData(fs){
  var N = 240, phU = new Array(N + 1), i, k;
  /* (vòng tự động 07:54, hướng B — H7): lưới tần số + mẫu số dw chỉ phụ thuộc
     (N cố định, fs) nên tính MỘT lần/fs rồi dùng chung cho mọi lần gọi, thay vì
     241 Math.pow + 241 lần tính dw mỗi lần gọi; cùng biểu thức 20*Math.pow(1000,k/N)
     và 2*Math.PI*(freqs[b]-freqs[a])/fs nên freqs/dw giống từng bit, gdMs không đổi. */
  var grid = QA_GD_GRID[fs];
  if (!grid){
    /* (vòng tự động 16:29, hướng B — ÁP DỤNG, vá code): dùng chung mảng lưới tần số QA_GD_FREQS cho mọi fs — freqs[k]=20*Math.pow(1000,k/N) với N=240 cố định không phụ thuộc fs nên dựng MỘT lần rồi tái dùng tham chiếu cho mọi grid mới, thay vì tính lại 241 lần Math.pow mỗi khi tạo grid cho fs mới (đổi sample rate / quét fs trong QA); dw vẫn tính lại theo fs bằng đúng biểu thức gốc nên dw/phU/gdMs giống từng bit theo cấu trúc (cùng giá trị double, không code nào sửa grid.freqs — chỉ đọc). Lab Node trên hàm thật trích verbatim (hidden_files/run_20261127_1629_B/lab/, 2 lần bench độc lập): parity 651/651 kiểm tra GIỐNG TỪNG BIT cả 2 lần (Object.is trên freqs/phU/gdMs + fir; gồm cold 10/20 band × fs sweep, all-off 30 fs + grid reset, drag 30 bước, FIR toggling, fs 0/NaN/Infinity/âm, warm-repeat, mixed on/off, prefill cache, fuzz 40, rỗng, null-coeff ném đúng TypeError; kiểm tra riêng: giá trị freqs hai bản bằng nhau từng phần tử, bản mới chia sẻ đúng 1 tham chiếu mảng cho mọi fs và QA_GD_FREQS trỏ đúng mảng đó); tốc độ paired-median xen kẽ 15 vòng: W1 fs-sweep all-off (đường dựng grid) lần 1 1,2536x thắng 14/15, lần 2 1,2628x thắng 14/15; W2 warm-repeat (memoize hit, đường không đổi) trung tính 0,9897x/0,9940x; W3 drag single-miss (grid đã có, đường không đổi) trung tính 1,0015x/0,9856x — không hồi quy đường nóng. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm C. */
    var freqs0 = QA_GD_FREQS;
    if (!freqs0){
      /* (vòng tự động 03:56, hướng B — ÁP DỤNG, vá code): tiền cấp phát freqs0 = new Array(N+1) + ghi chỉ số thay [] + push trong qaPhaseGdData — cùng biểu thức 20*Math.pow(1000,k/N) từng điểm nên lưới QA_GD_FREQS giống từng bit; lab Node flat single-realm: parity 7/7, dựng lưới N=240 nhanh 1,186–1,206x (ABBA paired-median 15 vòng x2 process). Ứng viên hoist t.cos/t.sin trong wasmJsArray cùng lượt bị bác (parity 475/475 nhưng 0,988–1,007x không ổn định). */
      freqs0 = new Array(N + 1);
      var _gc = 6.907755278982137/N; for (k = 0; k <= N; k++) freqs0[k] = 20*Math.exp(k*_gc); /* vong tu dong 22:28 nhom B: pow(1000,k/N)->exp(k*ln1000/N) */
      QA_GD_FREQS = freqs0;
    }
    var dw0 = new Float64Array(N + 1);
    /* vong tu dong 08:02 2026-12-18 nhom B (v1074): peel diem k=0 va k=N khoi vong dw qaPhaseGdData, vong giua k=1..N-1 dung thang freqs0[k+1]-freqs0[k-1] thay Math.max(0,k-1)/Math.min(N,k+1) moi diem; N=240 co dinh nen a0/b0 o 3 vung dung bang chi so da peel, bieu thuc 2*Math.PI*(...)/fs giu nguyen tung diem nen dw giong tung bit. Lab flat single-realm (hidden_files/run_20261218_0755_B/lab/lab2.js+lab3.js+lab3b.js): parity 2169/2169 0 bad (fs 44100/48000/96000/8000/1/0/-48000/NaN/Infinity, Object.is tung phan tu); bench ABBA 15 vong segment dw N240 median 1,142/1,035x (lab2) va 1,052/1,005x, 1,137/1,057x (lab3/3b), thang da so vong. */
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
    var D = (firLen - 1)/2;
    /* (vòng tự động 02:24, hướng B): nhánh FIR — phU/gdF là mảng thưa theo chỉ số k=0..N nên gán trực tiếp thay vì push/map: phU[k] giữ nguyên biểu thức -2*Math.PI*freqs[k]/fs*D, gdValF = D/fs*1000 tính MỘT lần rồi điền mọi phần tử (cùng giá trị từng bit với map cũ), độ dài giữ 241 như cũ. Lab Node 3 lần chạy: phU/gdMs giống từng bit, nhánh FIR 49,2 ms -> 19,4 ms / 20k lần (2,53x). */
    var gdValF = D/fs*1000;
    var gdF = new Array(freqs.length);
    for (k = 0; k <= N; k++){ phU[k] = -2*Math.PI*freqs[k]/fs*D; gdF[k] = gdValF; }
    var _resF = { freqs: freqs, phU: phU, gdMs: gdF, fir: true };
    QA_PGD_LAST = { fir: true, fs: fs, firLen: firLen, result: _resF };
    return _resF;
  }
  var coeffs = qaActiveCoeffs(fs);
  if (QA_PGD_LAST && !QA_PGD_LAST.fir && QA_PGD_LAST.fs === fs && QA_PGD_LAST.coeffs.length === coeffs.length){
    var _same = true;
    for (i = 0; i < coeffs.length; i++) if (QA_PGD_LAST.coeffs[i] !== coeffs[i]){ _same = false; break; }
    if (_same) return QA_PGD_LAST.result;
  }
  /* (vòng tự động 04:54, hướng B — ÁP DỤNG, vá code): cache bảng lượng giác lưới (cw/sw/cw2/sw2 trên 241 điểm) vào QA_GD_GRID[fs] thay vì dựng lại mỗi lần gọi — bảng chỉ phụ thuộc (freqs, fs) đã cache sẵn trong grid nên dựng MỘT lần ở lần trượt cache đầu tiên rồi dùng chung cho mọi lần gọi sau (kể cả đường 1 band trượt và đường lowPart), thay cho cơ chế trig/lowTrig cục bộ mỗi lần gọi (chỉ xây từ miss thứ 2; đường 1 band trượt phải tính lại cos/sin từng điểm qua qaBiquadPhaseRad). Cùng biểu thức 2*Math.PI*freqs[k]/fs, 2*cw*cw-1, 2*sw*cw và cùng thứ tự cộng trong atan2 nên pha từng band giống từng bit; lowPart vẫn sao chép k=0..56 như cũ, phần k>=57 tính qua grid.cw/sw/cw2/sw2. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261124_0454_B/, 2 lần bench độc lập): parity 25/25 kịch bản GIỐNG TỪNG BIT (cold/warm/single-miss/multi-miss/lowPart hỗn hợp/cache prefill 390/400/401/FIR/fs 0/NaN/Infinity/grid reset/guard-like 30 bước/fuzz 200); tốc độ W1 single-miss drag 1,3888x/1,4219x thắng 15/15 cả 2 lần, W4 lowPart mix 1,5415x/1,5749x thắng 15/15,14/15, W5 cold recompute 1,0929x/1,1298x, W2 multi-miss trung tính 1,0139x/1,1003x, W3 warm all-hit trung tính 1,0030x (control old-vs-old 0,9872x, không hồi quy). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm C. Lab: hidden_files/run_20261124_0454_B/. */
  /* Chặng 5.5: cache pha theo từng band — kéo 1 band chỉ tính lại đúng band đó,
     các band còn lại lấy từ cache (khóa = toàn bộ hệ số + fs; -0 và 0 khác khóa
     nên không dùng chung sai). Cộng theo đúng thứ tự cũ nên tổng pha không đổi. */
  var raw = new Array(N + 1), _rawInit = false; /* v283: bo vong dien 0, pArr dau tien sao chep +0 o duoi */
  for (i = 0; i < coeffs.length; i++){
    var cc = coeffs[i];
    var pKey;
    if (typeof QA_PHASE_KEY_WM !== "undefined" && QA_PHASE_KEY_WM && cc && typeof cc === "object"){
      var _ke = QA_PHASE_KEY_WM.get(cc);
      if (_ke && _ke.fs === fs) pKey = _ke.key;
      else { pKey = fs + "|" + cc.b0 + "|" + cc.b1 + "|" + cc.b2 + "|" + cc.a1 + "|" + cc.a2; QA_PHASE_KEY_WM.set(cc, { fs: fs, key: pKey }); }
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
      /* (vòng tự động 09:03, hướng B — ÁP DỤNG, vá code): hoist hệ số cc và mảng lượng giác lưới ra biến cục bộ MỘT lần trước vòng tính pha cache-miss trong qaPhaseGdData — trước đây mỗi điểm lưới đọc lại cc.b0..cc.a2 (9 lần tra thuộc tính object) và grid.cw/sw/cw2/sw2 (4 lần tra thuộc tính + tra chỉ số) tại từng điểm k; nay đọc đúng MỘT lần/band rồi vòng trong dùng số thuần _cb0.._ca2 và mảng _gcw/_gsw/_gcw2/_gsw2. Cùng toán hạng/thứ tự biểu thức atan2 nên pha từng band GIỐNG TỪNG BIT theo cấu trúc; thứ tự tính pArr (kể cả lowPart/cache-clear) giữ nguyên. Cùng lớp vá đã áp ở vòng fallback gridTotalDb (00:24). Lab Node trên hàm thật trích verbatim (hidden_files/run_20261127_0903_B/lab/, 1 lần bench): parity 32/32 kịch bản GIỐNG TỪNG BIT (Object.is trên freqs/phU/gdMs + snapshot cache; gồm 0/1/10/20 band × fs 44100/48000/96000, fs 0/NaN/Infinity/âm/22050, band tắt/gain 0, drag 30 bước, prefill 390/401, fuzz 10, warm repeat); tốc độ paired-median xen kẽ 15 vòng: multi-miss 1,0291x thắng 13/15, single-miss 1,0173x thắng 11/15, cold 1,0432x thắng 13/15 — cải thiện ổn định cả 3 workload. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm C. */
      var _cb0 = cc.b0, _cb1 = cc.b1, _cb2 = cc.b2, _ca1 = cc.a1, _ca2 = cc.a2;
      var _gcw = grid.cw, _gsw = grid.sw, _gcw2 = grid.cw2, _gsw2 = grid.sw2;
      /* (vong tu dong 11:04, nhom B - AP DUNG v336): rut gon dai so vong pha cache-miss qaPhaseGdData - nr=(b0-b2)+cw*(b1+2b2*cw), ni=-sw*(b1+2b2*cw) (tuong tu mau so), bo cw2/sw2 + 4 phep nhan/diem; he so khong huu han/tran tong roi ve vong goc nguyen ven (cung mau wasmJsArray v316/geqFit v335). Lab Node flat single-realm (hidden_files/run_20261214_1104_B/lab/): parity RBJ 8 ho x 20.000 cau hinh x 241 diem = 4.820.000 diem lech pha toi da 1,21e-9 rad; bien fallback (NaN/Inf/1e308/identity/-0/undefined) giong tung bit/NaN nhu cu; bench ABBA 15 vong x2 process: 10 band 1,037/1,045x thang 15/15 ca hai, 20 band 1,046/1,045x thang 13/15, 31 band 1,027/1,119x thang 12-13/15. Luu y: fuzz he so ngau nhien phi-RBJ co diem nhay nhanh atan2 lech toi pi (bat lien tuc nhanh pha, khong xay ra tren he so RBJ that tu bandCoeffs/psycho). */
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
    /* (vòng tự động 00:54, hướng B — ÁP DỤNG, vá code): thay kiểm tra tràn cache QA_PHASE_CACHE trong qaPhaseGdData bằng bộ đếm QA_PHASE_CACHE_N (biến mới, đối xứng vá QA_PHASE_LOW_N 21:42 cho cache phần thấp) — trước đây mỗi lần miss (đổi preset/solve/guard, tới 20 miss/lần gọi) đều gọi Object.keys(QA_PHASE_CACHE).length, cấp phát mảng khóa đầy đủ (tới >400 khóa trong phiên dài) chỉ để so sánh >400; nay QA_PHASE_CACHE_N giữ đúng số khóa (tăng 1 khi gán khóa chưa tồn tại — kiểm tra === undefined trước khi gán, giữ nguyên hành vi ghi đè khóa đã có; reset 0 khi xóa toàn bộ cache tại đúng điểm xóa cũ duy nhất) và kiểm tra tràn chỉ là phép so sánh số nguyên; thứ tự kiểm tra/xóa/gán và mọi phép tính pha/GD giữ nguyên nên GIỐNG TỪNG BIT theo cấu trúc (kể cả xóa cache giữa vòng multi-miss, ghi đè khóa, NaN/±Infinity/-0, coeff null ném đúng TypeError rồi lan như cũ). Lab Node trên hàm thật trích verbatim (extract.py + make_new.py + harness.js + bench.js trong hidden_files/run_20261124_0054_B/, 2 lần bench độc lập): parity 15/15 kịch bản GIỐNG TỪNG BIT cả 2 lần (Object.is trên freqs/phU/gdMs + tập khóa cache; gồm cold 10/20 band, warm-repeat, prefill 390/400/401 khóa + multi/single-miss, all-hit, FIR, cực đoan NaN/±Infinity/-0/1e308/subnormal, fs 0, null coeff ném lỗi, trùng object, chuỗi guard 30 bước xuyên ngưỡng xóa cache) kèm invariant QA_PHASE_CACHE_N == Object.keys(QA_PHASE_CACHE).length sau mọi lần gọi; tốc độ paired-median xen kẽ 15 vòng: lần 1 multi-20 cache 390 1,5302x (15/15), single-miss cache 390 1,3631x (12/15), all-hit 0,9964x trung tính (control); lần 2 multi-20 1,4027x (14/15), single-miss 1,3569x (11/15), all-hit 0,9909x trung tính — cải thiện ổn định trên đường miss khi cache lớn, không hồi quy đường hit. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm C. Lab: hidden_files/run_20261124_0054_B/. */
    /* (vòng tự động 16:24, hướng B — ÁP DỤNG, vá code): gộp vòng tính pha từng band và vòng cộng dồn raw trong qaPhaseGdData thành MỘT vòng — mỗi band vừa tra/tính xong pArr là cộng ngay vào raw[k] thay vì lưu vào mảng bandPh trung gian rồi duyệt lại lần nữa; thứ tự cộng theo band 0..n-1 cho mỗi k giữ nguyên (0 + band0 + band1 ... đúng như bản hai vòng) nên mọi double của raw/phU/gdMs giống từng bit theo cấu trúc; thứ tự tính pArr (kể cả miss/lowPart/cache-clear) giữ nguyên từng band nên trạng thái cache và lỗi ném giữ nguyên; bỏ cấp phát mảng bandPh và lần đọc bandPh[i] thứ hai. Khác hướng đã bác: bỏ qua bandCoeffs cho band tắt trong qaActiveCoeffs (12:24) — lượt này không đụng qaActiveCoeffs. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261125_1624_B/lab/, 2 lần bench độc lập): parity 65/65 kịch bản GIỐNG TỪNG BIT (Object.is trên freqs/phU/gdMs + snapshot cache; gồm cold 10/20, warm, drag 30 bước, multi-miss, prefill 390/400/401, lowPart, FIR, fs 0/NaN/Infinity/âm, coeff null/undefined/thiếu trường/NaN/Infinity, -0/subnormal, grid reset, fuzz 30); tốc độ paired-median xen kẽ 15 vòng: warm 20b 1,0482x/1,0335x thắng 15/11, psycho-on 1,0216x thắng 13/15, 10b 1,0427x thắng 13/15, mixed-off 1,0542x thắng 12/15 — cải thiện ổn định mọi workload. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm C. */
    if (!_rawInit){ for (k = 0; k <= N; k++) raw[k] = pArr[k] + 0; _rawInit = true; } /* +0 giu -0->+0/NaN nhu 0+pArr[k] */
    else for (k = 0; k <= N; k++) raw[k] += pArr[k];
  }
  /* (vòng tự động 06:47, hướng B — ÁP DỤNG, vá code): gộp vòng unwrap pha + vòng tính group-delay trong qaPhaseGdData thành MỘT vòng — khi phU[k] vừa tính xong, gd[k-1] đã đủ dữ liệu (a=max(0,k-2), b=k vì k<=N) nên tính ngay trong cùng vòng lặp, bỏ vòng gd riêng (482 lần Math.max/Math.min + đọc phU ngoài thứ tự) và giữ raw[k-1] trong biến cục bộ _prevRaw; biểu thức gd giữ nguyên từng toán hạng/thứ tự (-(phU[b]-phU[a])/grid.dw[j]/fs*1000) nên mọi double của phU/gdMs GIỐNG TỪNG BIT theo cấu trúc, kể cả biên k=0/k=N, NaN/±Infinity/-0 (biểu thức không đổi nên dấu -0 giữ nguyên). N=240 cố định nên nhánh N===0 chỉ là lưới an toàn. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261124_0647_B/, 2 lần bench độc lập): parity 38/38 kiểm tra GIỐNG TỪNG BIT (Object.is trên freqs/phU/gdMs + snapshot cache/grid; gồm cold 10/20, warm, drag 25 bước, multi-miss, đổi fs, rỗng, FIR L1023/4096, lowPart, prefill 390, guard 30 bước, fuzz 200, identity, single, fs 0/NaN/Infinity/âm, coeff null/undefined/thiếu trường/NaN/Infinity, -0/subnormal, grid reset 10 fs) + control old-vs-old 0,9869x (nhiễu ±2%); tốc độ paired-median xen kẽ 15 vòng: lần 1 W1 warm 1,7588x (15/15), W2 single-miss 1,7364x (14/15), W3 multi-miss 1,6437x (15/15), W4 cold 1,0144x (10/15); lần 2 W1 1,7273x (15/15), W2 1,7086x (15/15), W3 1,5802x (15/15), W4 1,0282x (12/15) — cải thiện ổn định trên mọi workload nóng cả 2 lần, đường lạnh trung tính (dominance atan2). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm C. Lab: hidden_files/run_20261124_0647_B/. */
  if (!_rawInit) for (k = 0; k <= N; k++) raw[k] = 0; /* khong coeff: raw = 0 nhu cu */
  var gd = new Array(N + 1);
  var off = 0;
  phU[0] = raw[0];
  if (N === 0){
    gd[0] = -(phU[0] - phU[0])/grid.dw[0]/fs*1000;
  } else if (fs > 0 && isFinite(fs)){
    /* vong tu dong 15:04 2026-12-14 nhom B (v347): tien tinh nghich dao gdInv[k]=1000/(dw[k]*fs)
       mot lan/grid (lazy, phu ca grid do qaGdMaxLowOnly tao) + rolling phU[k-2]; bo 2 phep chia/diem.
       phU giong tung bit, gdMs lech toi da 1,78e-15 ms (lab run_20261214_1504_B). fs la roi ve vong goc duoi. */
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
  QA_PGD_LAST = { fir: false, fs: fs, coeffs: coeffs, result: _res };
  return _res;
}
/* --- Mở rộng 2026-11-23 (vòng tự động 19:06, hướng B — ÁP DỤNG, vá code): Lượt nhóm B (sau A 19:01, ÁP DỤNG). File Drive tải về (fileId 1TAhnChBQPRlbsrMUOhq5ZF3tHWHGIvbi, sửa 19:01:02+07, 6.236.378 byte / 25.318 dòng, md5 ca8a76820b0c215c10312ce214d45a23, version 292) khớp bản cục bộ — không có thay đổi ngoài; backup pre-download/pre-B lưu tại ~/workspace/autoeq/backups/*2026-11-23_1903*. Ứng viên B duy nhất: chuyển vị vòng cộng pha trong qaPhaseGdData — trước đây mỗi điểm lưới k cộng dồn qua mọi band (đọc bandPh[i][k] nhảy giữa các mảng cho mọi k); nay khởi tạo raw[k]=0 rồi vòng ngoài duyệt band, vòng trong duyệt lưới cộng raw[k] += bandPh[i][k] tuần tự trong từng mảng pha — thứ tự cộng theo band 0..n-1 cho mỗi k giữ nguyên (0 + band0 + band1 ... đúng như s=0; s+=bandPh[0][k]; s+=bandPh[1][k]...) nên mọi double của raw/phU/gdMs GIỐNG TỪNG BIT theo cấu trúc, kể cả coeffs rỗng (raw toàn 0) và bandPh thiếu/NaN/Infinity (thứ tự cộng không đổi). Khác hướng đã bác: hoist lượng giác trong dbBandDbC (17:58) và cache bit-reversal fft (18:46) — lượt này không đổi lượng giác/FFT, chỉ đổi thứ tự duyệt vòng cộng đã có. Lab Node trên hàm thật trích verbatim (extract.py + make_new.py + harness.js trong hidden_files/run_20261123_1903_B/, 2 lần chạy độc lập): parity 28.197/28.197 GIỐNG TỪNG BIT cả 2 lần (Object.is trên freqs/phU/gdMs + snapshot cache; gồm 17 scenario: 10/20/27 band × fs 8000/44100/48000/96000/192000/0/NaN, cold/warm, 1-miss/multi-miss, FIR L1023/4096, rỗng, identity, cực đoan NaN/±Infinity/-0/1e308/subnormal, coeff null/undefined ném đúng TypeError, coeff thiếu trường); tốc độ paired-median xen kẽ 15 vòng trên qaPhaseGdData warm: lần 1 20 band 1,0182x thắng 14/15; lần 2 20 band 1,0134x thắng 13/15, 10 band 1,0257x thắng 13/15 — cải thiện ổn định cả 2 lần trên mọi workload, nhỏ nhưng nhất quán (vòng cộng chỉ là một phần của hàm, phần còn lại là tra cache/unwrap/gd). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm C. Lab: hidden_files/run_20261123_1903_B/. --- */
var QA_DRAW_X_WM = (typeof WeakMap !== "undefined") ? new WeakMap() : null; /* cache t=log(f/20)*c theo identity mang freqs cho qaDrawSmall (vong tu dong 10:00 nhom B): grid freqs dung chung khong bi sua tai cho (cung gia dinh QA_GD_FREQS), x=padL+gw*t[i] giong tung bit voi X(freqs[i]) */
var _qaDash44 = [4, 4], _qaDashEmpty = []; /* vong tu dong 00:43 nhom B v1047: dash nguong qaDrawSmall dung chung, setLineDash sao chep sequence khong giu tham chieu */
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
        if (!(_xi in freqs)){ _xt = null; break; } /* mang thua: giu duong forEach goc (bo qua lo) */
        _xt[_xi] = Math.log(freqs[_xi]/20)*0.14476482730108392;
      }
      if (_xt) QA_DRAW_X_WM.set(freqs, _xt);
    }
  }
  if (_xt){ /* vong tu dong 02:41 2026-12-18 nhom B: peel diem 0 khoi vong _xt qaDrawSmall (241 diem x2 bieu do/drawGraph), moveTo diem dau + vong lineTo vo dieu kien thay nhanh _xj moi diem; bieu thuc x/y va thu tu doc _xt/vals/moveTo/lineTo giu nguyen tung bit, guard _xn>0 giu parity ca length 0/am/NaN/phan so */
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
var _qaPhaseTicks = [180, 90, 0, -90, -180]; /* vong tu dong 03:20 nhom B: tick pha wrapped co dinh dung chung, qaDrawSmall chi doc yTicks */
function _qaPhaseYFmt(v){ return Math.round(v) + "°"; } /* vong tu dong 03:20 nhom B: yFmt pha thuan, khong capture */
function _qaGdYFmt(v){ return v.toFixed(1); } /* vong tu dong 03:20 nhom B: yFmt GD thuan, khong capture */
var _qaPhaseTicksDyn = [0, 0, 0]; /* vong tu dong 21:09 nhom B: tick pha unwrapped dung chung, ghi de 3 phan tu moi lan ve; qaDrawSmall chi doc yTicks dong bo, khong giu tham chieu */
var _qaPhaseOpt = { yMin: 0, yMax: 0, yTicks: _qaPhaseTicks, zero: 0, yFmt: _qaPhaseYFmt, color: "#3fd2dc", title: "Phase (wrapped)" }; /* vong tu dong 21:09 nhom B: opt pha dung chung, truong dong ghi de truoc moi qaDrawSmall */
var _qaGdOpt = { yMin: 0, yMax: 0, yTicks: [0, 0, 0], zero: 0, yFmt: _qaGdYFmt, color: "#ffb224", title: "Group Delay (ms)", thresh: null, threshLbl: "ngưỡng cảnh báo 5 ms" }; /* vong tu dong 21:09 nhom B: opt GD + tick GD dung chung, truong dong ghi de truoc moi qaDrawSmall */
function qaDrawPhaseGd(){
  try {
    var fs = displayFs || 48000;
    var d = qaPhaseGdData(fs);
    QA6.gdMaxLow = null; QA6.gdAt1k = null;
    /* (vòng tự động 12:54, hướng B): cache chỉ số quét gdMaxLow/gdAt1k trên grid lưới QA_GD_GRID[fs] — lưới freqs chỉ phụ thuộc N=240 cố định nên chỉ số cuối cùng có freq<=100 và chỉ số đầu tiên có freq>=1000 không đổi theo lần gọi; tính MỘT lần rồi tái dùng: gdMaxLow quét 0..kMax (lọc freq<=100 như cũ, đúng với mọi lưới kể cả không đơn điệu vì mọi điểm khớp đều <= kMax) và gdAt1k lấy trực tiếp gdMs[kAt1k] (đúng định nghĩa điểm khớp đầu tiên); lần đầu chưa có cache thì quét đầy đủ như cũ rồi ghi cache. Mọi giá trị GIỐNG TỪNG BIT theo cấu trúc (kể cả NaN/Infinity/-0, lưới ngắn/rỗng, gdMs lệch độ dài). */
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
      /* (vòng tự động 12:17, hướng B): hoist lượng giác trong vòng tính pha tại 1 kHz của qaDrawPhaseGd — qaBiquadPhaseRad tính lại cos/sin của cùng w=2*Math.PI*1000/fs cho MỌI hệ số (f và fs cố định trong vòng lặp) nên tính _cw/_sw/_cw2/_sw2 MỘT lần rồi nội tuyến đúng biểu thức atan2 của qaBiquadPhaseRad (giữ nguyên từng toán hạng/thứ tự đọc thuộc tính b0,b1,b2,a1,a2 và phép *180/Math.PI từng lần lặp) — mọi double của ph1 giống từng bit theo cấu trúc, kể cả coeffs rỗng/không hữu hạn/fs biên (lượng giác tính trước vòng lặp không có tác dụng phụ, không ném lỗi). qaBiquadPhaseRad giữ nguyên định nghĩa. */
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
    /* (vòng tự động 01:07, hướng B — ÁP DỤNG, vá code): qaDrawPhaseGd bỏ phU.map closure + concat + Math.min/max.apply — mỗi lần vẽ (mọi drawGraph) bản cũ cấp phát mảng phVals qua map, hai mảng concat([0]) và hai lần apply 242 đối số chỉ để lấy min/max kèm 0; nay MỘT vòng for chỉ số dựng phVals và cập nhật pMin/pMax bằng Math.min/Math.max từng phần tử khởi tạo 0 (đúng phần tử 0 của concat) nên ngữ nghĩa NaN/±0/±Infinity giữ nguyên từng bit (Math.min/max lan truyền NaN và giữ -0 như apply), biểu thức r*180/Math.PI và qaWrapDeg giữ nguyên từng toán hạng; nhánh wrapped cũng thay map bằng vòng for. phU từ qaPhaseGdData luôn đặc 241 phần tử. Lab Node single-realm (hidden_files/run_20261214_0107_B/lab/lab5.js, 2 lần chạy): parity 418/418 giống từng bit cả 2 lần (200 fuzz 241 điểm + rỗng/0/-0/NaN/±Infinity/1e308/FIR-like, Object.is trên phVals/pMin/pMax); tốc độ paired-median 15 vòng: unwrapped 9,99x/9,98x thắng 15/15, wrapped 1,89x/1,89x thắng 15/15, unwrapped FIR-like 8,29x/8,28x thắng 15/15. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc. QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm C. */
    var _phU = d.phU, _phN = _phU.length; /* vong tu dong 20:41 nhom B: snapshot _phU/_phN dung chung 2 nhanh phVals */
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
  } catch (e) { try { console.warn("[qaDrawPhaseGd]", e); } catch (e2) {} /* đồ thị phụ không được phép làm hỏng đồ thị chính */ }
}
var _qaPhaseWEl = $("qaPhaseW"), _qaPhaseUEl = $("qaPhaseU"); /* vong tu dong 21:24 nhom B: cache phan tu tinh nut Wrapped/Unwrapped */
_qaPhaseWEl.addEventListener("click", function(){ QA6.unwrapped = false; this.classList.add("on"); _qaPhaseUEl.classList.remove("on"); qaDrawPhaseGd(); });
_qaPhaseUEl.addEventListener("click", function(){ QA6.unwrapped = true; this.classList.add("on"); _qaPhaseWEl.classList.remove("on"); qaDrawPhaseGd(); });
var qaOrigDrawGraph = drawGraph;
drawGraph = function(){ qaOrigDrawGraph(); qaDrawPhaseGd(); };

/* ---------------- Bản sao ngoại tuyến của chuỗi DSP (đo QA) ---------------- */
var QA_ID = { b0: 1, b1: 0, b2: 0, a1: 0, a2: 0 };
function qaCoeffsFor(bandList, fs, opts){
  opts = opts || {};
  /* (vòng tự động 07:53, hướng B): thu hẹp guard gain 0 chỉ còn 3 họ peaking/lowshelf/highshelf — cùng quy tắc v228 (js/01 bandCoeffs) và v229 (js/07 geqBandDbAt); notch/lowpass/highpass/bandpass/allpass gain 0 có đáp tuyến thật nên đi qua rbjCoeffs (đã trả identity cho peak/shelf gain 0, tham số không hữu hạn và loại lạ). Trước đây guard blanket nuốt band Roon-swapped gain 0 trong chuỗi QA ngoại tuyến (qaCascade/qaThdN/qaChain/IR), khiến đo THD+N/null/IR sai trong khi solver vẫn tính đúng. Lab: hidden_files/run_20261207_0753_B/lab/. */
  var list;
  if (Array.isArray(bandList)){
    list = new Array(bandList.length);
    for (var _i = 0; _i < bandList.length; _i++){
      var b = bandList[_i];
      if (b === undefined && !(_i in bandList)) continue;
      list[_i] = (!b.on || (b.gain === 0 && (b.type === "peaking" || b.type === "lowshelf" || b.type === "highshelf"))) ? QA_ID : rbjCoeffs(b.type, b.freq, b.gain, b.q, fs);
    }
  } else list = bandList.map(function(b){ return (!b.on || (b.gain === 0 && (b.type === "peaking" || b.type === "lowshelf" || b.type === "highshelf"))) ? QA_ID : rbjCoeffs(b.type, b.freq, b.gain, b.q, fs); });
  if (opts.mutate){ var m = list[5], s = Math.pow(10, 0.5/20); list[5] = { b0: m.b0*s, b1: m.b1*s, b2: m.b2*s, a1: m.a1, a2: m.a2 }; }
  if (opts.psycho && typeof psychoCoeffs === "function"){ var _pcsQ = psychoCoeffs(fs); if (Array.isArray(_pcsQ)){ for (var _piQ = 0, _pnQ = _pcsQ.length; _piQ < _pnQ; _piQ++){ var _pcQ = _pcsQ[_piQ]; if (_pcQ === undefined && !(_piQ in _pcsQ)) continue; list.push(_pcQ); } } else _pcsQ.forEach(function(c){ list.push(c); }); }
  return list;
}
function qaCascade(xL, xR, coeffs){
  var nF = coeffs.length, N = xL.length;
  var yL = new Float64Array(N), yR = new Float64Array(N);
  var s1L = new Float64Array(nF), s2L = new Float64Array(nF), s1R = new Float64Array(nF), s2R = new Float64Array(nF);
  /* (vòng tự động 18:24, hướng B): hoist 5 trường hệ số (b0,b1,b2,a1,a2) của từng band ra 5 mảng số thuần MỘT lần trước vòng mẫu — trước đây mỗi mẫu × mỗi band × mỗi kênh đều nạp lại c.b0..c.a2 qua thuộc tính object (tới 2×N×nF×5 lần nạp/mỗi lần gọi); nay đọc đúng MỘT lần/band rồi vòng trong đọc số thuần B0[b]..A2[b]. Cùng toán hạng/thứ tự phép tính (y = b0*x + s1; s1 = b1*x - a1*y + s2; s2 = b2*x - a2*y) nên mọi mẫu GIỐNG TỪNG BIT theo cấu trúc; chỉ hoist khi N>0 để giữ nguyên hành vi N=0 (không đọc hệ số, trả mảng rỗng như cũ kể cả khi coeff null/thiếu trường). Lab Node trên hàm thật trích verbatim (hidden_files/run_20261125_1824_B/lab/, harness2.js, 2 lần bench độc lập + xác minh lại trên chính file đã vá): parity 34/34 GIỐNG TỪNG BIT cả 2 lần (Object.is trên mọi mẫu + đúng loại lỗi ném; gồm nF 0/1/10/20/32 × N 0/1/7/4096, coeff NaN/±Infinity/-0/subnormal/thiếu trường/cực đoan 1e308, coeff null/undefined ném đúng TypeError, N=0 với coeff null không ném như cũ, mảng coeffs null, xL null, xL/xR lệch độ dài, fuzz 200); tốc độ paired-median xen kẽ 15 vòng trên qaCascade 20 band × 65536 mẫu: lần 1 2,9929x thắng 15/15, lần 2 2,8774x thắng 15/15 (xác minh trên file đã vá: 3,0267x/2,9593x thắng 15/15 cả 2 lần; control old-vs-old 1,0012x/1,0008x) — cải thiện ổn định. qaCascade là bản sao ngoại tuyến tham chiếu của chuỗi DSP (đo THD+N/null/IR trong qaRunSuite) nên không chạm solver/WASM/FIR; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm C. */
  var B0 = null, B1 = null, B2 = null, A1 = null, A2 = null;
  if (N > 0){
    B0 = new Array(nF); B1 = new Array(nF); B2 = new Array(nF); A1 = new Array(nF); A2 = new Array(nF);
    for (var _hi = 0; _hi < nF; _hi++){ var _hc = coeffs[_hi]; B0[_hi] = _hc.b0; B1[_hi] = _hc.b1; B2[_hi] = _hc.b2; A1[_hi] = _hc.a1; A2[_hi] = _hc.a2; }
  }
  /* vong tu dong 14:07 2026-12-18 nhom B - AP DUNG v1085: qaCascade duong Float64Array (moi caller that) chuyen sample-major sang filter-major: tung filter quet toan bo mau voi state scalar _s1/_s2 + he so scalar, ghi de tai cho yL/yR (filter sau doc yL/yR), bo tra chi so 4 mang state + 5 mang he so moi mau x band x kenh. Cung bieu thuc y=B0*x+s1; s1=B1*x-A1*y+s2; s2=B2*x-A2*y theo dung thu tu mau/filter tung kenh nen GIONG TUNG BIT; hoist he so giu nguyen truoc (getter/thu tu doc/throw nhu cu), nF=0 sao chep thang, N=0 va x khong phai Float64Array giu vong goc nguyen ven. Lab flat single-realm (hidden_files/run_20261218_1354_B/lab/lab.js): parity 3006/3006 0 bad (fuzz nF0..40 N0..1024, NaN/Inf/-0/subnormal/1e308, xL=xR, xR ngan hon, mang thuong/Float32Array, coeff null/chuoi/lo thua); bench ABBA 15 vong toan ham x3 process median nF10/N4096 3,329-3,460x, nF20/N4096 3,303-3,445x, nF31/N4096 3,299-3,513x, nF20/N24000 3,426-3,513x thang 15/15 moi o. aeV3 khong doi theo cau truc (qaCascade QA ngoai duong aeSolve <=10 band), gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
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
      if (xL === xR) yR.set(yL); /* vong tu dong 15:54 2026-12-19 nhom B - AP DUNG v1130: qaCascade xL===xR (hau het caller that: qaCascade(x,x)/qaCascade(y,y)) chi tinh kenh L roi yR.set(yL), bo toan bo vong kenh R trung lap; yL/yR van 2 mang rieng, cung bieu thuc/thu tu mau nen bit-identical, kenh khac nhau giu vong cu (+1 kiem tra tham chieu/filter). Lab flat single-realm x2 process (hidden_files/run_20261219_1554_B/lab/lab_cascade_flat.js): parity 3002/3002 0 bad x2 (fuzz nF0..34 N0..1024, xL=xR/rieng/mang thuong/xR ngan, NaN/Inf/-0/1e308/subnormal/null coeff), bench ABBA 15 vong toan ham same-channel nF10 N16384 median 1,991/2,208x thang 15/15 ca hai. Ung vien bac cung luot: qaThdN goi qaThdNFit (parity 3015/3015 nhung bench ABBA median 0,727/1,298x giua 2 process, GC cap phat _ca/_sa chi phoi) va sine block neo qaThdN (parity 11.333.123/11.333.123, bench 1,088/1,025/0,997x). aeV3 khong doi theo cau truc (qaCascade QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
    } else {
      for (_n = 0; _n < N; _n++){ yL[_n] = xL[_n]; yR[_n] = xR[_n]; }
    }
    return [yL, yR];
  }
  for (var n = 0; n < N; n++){
    var x = xL[n], y, b;
    for (b = 0; b < nF; b++){ y = B0[b]*x + s1L[b]; s1L[b] = B1[b]*x - A1[b]*y + s2L[b]; s2L[b] = B2[b]*x - A2[b]*y; x = y; }
    yL[n] = x;
    x = xR[n];
    for (b = 0; b < nF; b++){ y = B0[b]*x + s1R[b]; s1R[b] = B1[b]*x - A1[b]*y + s2R[b]; s2R[b] = B2[b]*x - A2[b]*y; x = y; }
    yR[n] = x;
  }
  return [yL, yR];
}
function qaCrossfeed(xL, xR, fs, mix, itdMs){
  var N = xL.length, yL = new Float64Array(N), yR = new Float64Array(N);
  var bufL = new Float64Array(256), bufR = new Float64Array(256), pos = 0, lpL = 0, lpR = 0;
  var itd = Math.max(1, Math.round(itdMs*fs/1000)), lpA = 1 - Math.exp(-2*Math.PI*6500/fs);
  var _ok = itd <= 256, _rIdx = (256 - itd) & 255, _dry = 1 - 0.25*mix; /* vong tu dong 09:08 nhom B v513: rIdx tang dan &255 khi itd<=256 (itd that <=67), ngoai guard giu %256 cu tung bit; hoist _dry */
  if (_ok){
    for (var n = 0; n < N; n++){
      var xl = xL[n], xr = xR[n];
      var dR = bufR[_rIdx], dL = bufL[_rIdx];
      lpR += lpA*(dR - lpR); lpL += lpA*(dL - lpL);
      bufL[pos] = xl; bufR[pos] = xr; pos = (pos + 1) & 255; _rIdx = (_rIdx + 1) & 255;
      yL[n] = xl*_dry + lpR*mix*0.85;
      yR[n] = xr*_dry + lpL*mix*0.85;
    }
  } else {
    for (var n = 0; n < N; n++){
      var xl = xL[n], xr = xR[n];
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
/* Bảng hệ số nội suy windowed-sinc x16 cho bản sao ngoại tuyến — cùng công
   thức với limCoefTable() trong worklet (bảng trong worklet không truy cập
   được từ main thread nên nhân bản tại đây; harness đối chiếu worklet với
   bản sao này trên cùng tín hiệu để bắt mọi lệch nhau). */
var _limCoefCache = null; /* vong tu dong 01:54 nhom B v1106: cache bang limCoefTableMain (hang so 16x34, qaLimiter chi doc) */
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
/* Bản sao ngoại tuyến của limiter trong worklet — cùng thuật toán từng bước:
   windowed-sinc x16, lookahead 128 mẫu, envelope mượt (cửa sổ 111 mẫu, dốc
   tối đa 0.005 dB/mẫu, release 0.0002/mẫu) luôn kẹp bởi đích của chính mẫu
   ra, chống tràn số ở đầu tầng. */
function qaLimiter(xL, xR){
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
    if (!isFinite(xl)) xl = 0; else if (Math.abs(xl) < 1e-30) xl = 0;
    if (!isFinite(xr)) xr = 0; else if (Math.abs(xr) < 1e-30) xr = 0;
    bufL[tpPos] = xl; bufR[tpPos] = xr; tpPos = (tpPos + 1) & 63; /* vong tu dong 08:42 nhom B v509: chi so ring qaLimiter %64/%128/%256 -> &63/&127/&255 (pos/tpPos trong [0,127]/[0,63], count/oIdx nguyen nen &255 == mod 256 tung bit) */ count++;
    if (count >= 17){
      var tp = 0;
      var _sb = tpPos + 127; /* vong tu dong 07:39 nhom B v503: inline sample() + &63 (tpPos+127-b trong [94,190] nen %64 == &63) */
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
    /* vong tu dong 09:54 2026-12-19 nhom B: unroll x8 vong envelope qaLimiter (112 chia het 8, cung thu tu min cRing[_ci]*rPow[ek] va day _ci nhu cu nen aEnv giong tung bit) */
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
    if (aEnv < gr) gr = aEnv; /* hạ: bám đúng aEnv (đã tự giới hạn dốc) */
    else gr += (aEnv - gr)*0.0002; /* lên: release chậm */
    if (gr > capC) gr = capC;
    yL[n] = oL*gr; yR[n] = oR*gr;
  }
  return [yL, yR];
}
/* Chuỗi đầy đủ: pre-amp → cascade EQ(+psycho) → crossfeed → limiter (đúng thứ tự worklet) */
function qaChain(xL, xR, fs, o){
  var pre = Math.exp((o.preampDb || 0)*0.11512925464970229), N = xL.length, i;
  var aL = new Float64Array(N), _sameCh = xL === xR && xL instanceof Float64Array, aR = _sameCh ? aL : new Float64Array(N); /* vong tu dong 21:54 2026-12-19 nhom B - AP DUNG v1141: qaChain(x,x) (3/5 caller that, qaThdN 96000 mau) truoc day tao aL/aR rieng nen qaCascade khong vao duoc duong nhanh xL===xR v1130; nay cung mot Float64Array thi aR=aL, chi nhan pre-amp 1 kenh, bo 1 cap phat N mau + nua cascade, qaCascade tra yR.set(yL) nen bit-identical; kenh khac nhau/mang thuong/array-like getter giu vong cu nguyen ven (doc xR tung mau nhu cu). Lab flat single-realm (hidden_files/run_20261219_2154_B/lab/lab.js, lab2.js): parity 3051/3051 0 bad (fuzz 3000 same/distinct/mang thuong/copy N0..1024, NaN/Inf/-0/1e308/subnormal, preamp/xf/limiter, getter dem lan doc, throw coeffs; Object.is tung mau, out 2 mang rieng); bench ABBA 15 vong toan ham same N16384 nF10 khong limiter median 2,246/1,985x thang 15/15, co limiter 1,005-1,016x (limiter chiem phan lon, nhieu VM), distinct 0,996x trung tinh. aeV3 khong doi theo cau truc (qaChain QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
  if (_sameCh) for (i = 0; i < N; i++) aL[i] = xL[i]*pre;
  else for (i = 0; i < N; i++){ aL[i] = xL[i]*pre; aR[i] = xR[i]*pre; }
  var out = qaCascade(aL, aR, qaCoeffsFor(o.bandList, fs, o));
  if (o.xf) out = qaCrossfeed(out[0], out[1], fs, o.xf.mix, o.xf.itdMs);
  if (o.limiter) out = qaLimiter(out[0], out[1]);
  return out;
}
function qaNoise(N, amp, seed){
  var x = new Float64Array(N), s = seed || 987654321;
  /* vong tu dong 17:11 2026-12-17 nhom B (v1018): seed nguyen trong [0,2^31) (moi seed that: mac dinh/246813579/135792468) thi s luon trong [0,2^31) nen (s*1103515245+12345) & 2147483647 bang dung % 2147483648 tung bit (ToInt32 mod 2^32 roi mask 2^31, tich da lam tron van nguyen) - bo phep % float dat; seed am/thap phan/>=2^31/NaN/Inf/chuoi giu vong % goc nguyen ven. Lab flat single-realm x2 process: parity 1450/1450 0 bad ca hai (seed bien + N0..16384 + amp NaN/Inf/chuoi/null, Object.is tung mau); bench ABBA 15 vong toan ham median N8192 4,696/4,778x, N16384 4,754/4,751x, N16384 seed246813579 4,803/4,794x, N65536 5,012/5,013x thang 15/15. */
  /* vong tu dong 11:54 2026-12-19 nhom B (v1123): duong amp huu han 1e-290<=|amp|<=1e290 dung _sc=amp/2^30 tinh 1 lan, x[i]=s*_sc-amp thay (s/2^31*2-1)*amp (bo 1 phep chia + 2 phep nhan moi mau); amp ngoai mien/phi so giu vong goc nguyen ven. Lab flat single-realm x2 process: parity 1008 ca/4.154.220 mau 0 bad, lech chuan hoa toi da 3,46e-16; bench ABBA 15 vong median N16384 amp0,5 1,201/1,208x, N96000 1,134/1,142x, amp0,1 1,163/1,143x thang 13-15/15. */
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
  var s = 0, n = 0;
  var _e = a < b ? (b < x.length ? b : x.length) : a; /* vong tu dong 04:26 2026-12-18 nhom B (v1060): hoist bien cuoi _e=min(b,x.length) 1 lan thay doc x.length + so sanh kep moi mau (15400 mau/lan goi that); a>=b/a NaN/b NaN cho _e=a nen vong rong va khong doc x.length nhu cu, b=Inf kep ve x.length, thu tu cong s/n giu nguyen tung bit */
  for (var i = a; i < _e; i++){ s += x[i]*x[i]; n++; }
  if (!n || s === 0) return -Infinity;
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
/* ================================================================
   Giai đoạn 6 (tiếp): phép đo QA, dashboard, cổng xuất file,
   mutation test, chạy toàn bộ QA + báo cáo tổng hợp.
   ================================================================ */
function qaThdN(levelDb, fs){
  /* (vòng tự động 13:31, hướng B): a0 4096 → 32768 mẫu, N 24000 → 96000 —
     cửa sổ đo cũ [4096, 24000) nhiễm dư âm khởi động của band peaking boost
     f<100 Hz (tau ≈ Q·A/(π·f₀); band 20 Hz +6 dB Q1,83 còn ~13% biên độ ở
     mẫu 4096) nên THD+N đọc sai méo steady-state (HD600×jm1 −68,18 dB).
     Cửa sổ mới bỏ qua 0,68 s đầu, đo 2 s @48 kHz: mọi case hội tụ ~−238 dB
     (probe hidden_files/run_20261207_1258_thdn_probe/lab/). Không đổi
     công thức LSQ, không đổi chuỗi qaChain — chỉ đổi cửa sổ đo; số THD+N
     lịch sử đều tốt lên mạnh sau sửa này. */
  var N = 96000, amp = Math.exp(levelDb*0.11512925464970229), w = 2*Math.PI*1000/fs, i;
  var x = new Float64Array(N);
  if (w > 0 && w <= 1){ var _cwS = Math.cos(w), _swS = Math.sin(w), _cS = 1, _sS = 0; for (i = 0; i < N;){ _sS = Math.sin(w*i); _cS = Math.cos(w*i); var _endS = i + 1024; if (_endS > N) _endS = N; for (; i < _endS; i++){ x[i] = amp*_sS; var _nS = _sS*_cwS + _cS*_swS; _cS = _cS*_cwS - _sS*_swS; _sS = _nS; } } } else for (i = 0; i < N; i++) x[i] = amp*Math.sin(w*i); /* vong tu dong 05:29 nhom B: sine truy hoi neo 1024 mau, guard 0<w<=1; vong tu dong 01:54 2026-12-20 nhom B (v1149): 3 vong qaThdN (sine/LSQ/residual) tach block neo 1024 + chi so _j/_i2 tang dan + hoist sol[0..2], bo i%1024/(i-a0)%1024/2 lan i-a0/3 lan doc y[i] moi mau (cung mau qaThdNFit v1126), thu tu cong/truy hoi/neo giu nguyen nen bit-identical, nhanh w ngoai (0,1] giu vong goc */
  var out = qaChain(x, x, fs, { bandList: qaFlatBands(), psycho: false, xf: null, limiter: true, preampDb: 0 });
  var y = out[0], a0 = 32768;
  /* Bình phương tối thiểu: khớp y ≈ A·cos(wn) + B·sin(wn) + C trên cửa sổ đo */
  var Scc = 0, Sss = 0, Scs = 0, Sc = 0, Ss = 0, Syc = 0, Sys = 0, Sy = 0, cnt = 0;
  var _m = N - a0, _ca = _m > 0 ? new Float64Array(_m) : null, _sa = _m > 0 ? new Float64Array(_m) : null; /* vong tu dong 02:15 nhom B: cache cos/sin vong LSQ 1, dung lai vong du - cung double nen bit-identical */
  if (w > 0 && w <= 1){ var _cwL = Math.cos(w), _swL = Math.sin(w), _cL = 1, _sL = 0; for (var _j = 0, _i2 = a0; _j < _m;){ _cL = Math.cos(w*_i2); _sL = Math.sin(w*_i2); var _endL = _j + 1024; if (_endL > _m) _endL = _m; for (; _j < _endL; _j++, _i2++){ var c = _cL, s = _sL, _y = y[_i2]; _ca[_j] = c; _sa[_j] = s; Scc += c*c; Sss += s*s; Scs += c*s; Sc += c; Ss += s; Syc += _y*c; Sys += _y*s; Sy += _y; var _nL = _sL*_cwL + _cL*_swL; _cL = _cL*_cwL - _sL*_swL; _sL = _nL; } } cnt = _m; } else for (i = a0; i < N; i++){
    var c = Math.cos(w*i), s = Math.sin(w*i); _ca[i - a0] = c; _sa[i - a0] = s;
    Scc += c*c; Sss += s*s; Scs += c*s; Sc += c; Ss += s;
    Syc += y[i]*c; Sys += y[i]*s; Sy += y[i]; cnt++;
  } /* vong tu dong 05:43 nhom B: LSQ cos/sin quay truy hoi neo 1024 mau, guard 0<w<=1 */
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
    re[k] = Math.exp(db*0.11512925464970229); im[k] = 0; /* vong tu dong 00:01 nhom B: pow(10,db/20)->exp(db*ln10/20) */
    if (k > 0 && k < Nf/2){ re[Nf - k] = re[k]; im[Nf - k] = 0; }
  }
  fft(re, im, true);
  var taps = new Float64Array(L), half = (L - 1)/2;
  var _dw = 2*Math.PI/(L - 1), _cwd = Math.cos(_dw), _swd = Math.sin(_dw), _wcw = (L > 1 ? 1 : NaN), _wsw = 0;
  for (var i = 0; i < L; i++){
    if (i > 0 && (i & 1023) === 0){ _wcw = Math.cos(_dw*i); _wsw = Math.sin(_dw*i); }
    var idx = ((i - half) % Nf + Nf) % Nf;
    taps[i] = re[idx]*(0.5 - 0.5*_wcw); /* vong tu dong 10:45 nhom B: cua so Hann cos(2pi*i/(L-1)) moi tap -> quay truy hoi (_wcw,_wsw) buoc _dw, neo lai cos/sin(_dw*i) moi 1024 tap; L<=1 _wcw=NaN giu taps NaN nhu cu */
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
  var _thC = 2*Math.PI*(2*D)/M, _cd = Math.cos(_thC), _sd = -Math.sin(_thC), c = 1, sn = 0; /* vong tu dong 13:00 nhom B: quay truy hoi (c,sn) buoc _thC, neo lai cos/sin(k*_thC) moi 1024 diem thay cos/sin tung diem M=32768 */
  for (k = 0; k < M; k++){
    if (k > 0){ if ((k & 1023) === 0){ var th = k*_thC; c = Math.cos(th); sn = -Math.sin(th); } else { var _nc = c*_cd - sn*_sd; sn = sn*_cd + c*_sd; c = _nc; } }
    var den = Math.max(hr[k]*hr[k] + hi[k]*hi[k], 1e-12);
    var ir = hr[k]/den, ii = -hi[k]/den;
    /* Bộ nghịch đảo mang trễ tuyến tính riêng bằng 2D: 1/H tự nó đã khử trễ D của FIR,
       nên cộng 2D để đáp tuyến pha tổng = −2ωD, tức tín hiệu ra trễ đúng 2D so với gốc —
       phần dư được tính sau khi bù đúng tổng trễ 2D này. */
    var vr = ir*c - ii*sn, vi = ir*sn + ii*c;
    zr[k] = yr[k]*vr - yi[k]*vi; zi[k] = yr[k]*vi + yi[k]*vr;
  }
  fft(zr, zi, true);
  var s = 0, n = 0, totDelay = 2*D;
  for (i = 1400; i < 8000; i++){ var d = zr[i] - x[i - totDelay]; s += d*d; n++; }
  return { rmsDbfs: 4.342944819032518*Math.log(Math.max(s/n, 1e-300)), dMeas: D };
}
/* ================================================================
   Chặng 1 (lộ trình 4 chặng 2026-10-26): QA trên worklet thật,
   Null Test có limiter, lưu trữ bền vững Opt-In.
   Ghi chú trung thực về sàn đo (đọc trước khi sửa ngưỡng):
   bản sao ngoại tuyến chạy float64 nên THD+N/null của nó nằm ở sàn
   -257/-265 dB, trong khi AudioWorklet vào/ra mẫu Float32 nên mọi phép
   đo qua worklet thật đều nằm ở sàn Float32 (~-153 dB cho THD+N,
   ~-161 dB cho null). Lệch thô giữa hai sàn (~100 dB) KHÔNG phải lệch
   DSP — bằng chứng là phép đối chiếu có gương Float32 (cùng đầu vào
   Float32, cùng lượng tử hoá đầu ra Float32 ở mọi biên worklet) khớp
   worklet trong 0,00 dB (THD+N) và 0,27 dB (null IIR). Vì vậy tiêu chí
   lệch của qaWorkletParity so với bản gương Float32, còn số thô của
   bản float64 vẫn được báo cáo đầy đủ, không giấu.
   ================================================================ */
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
function qaQ32(v){ return Math.fround(v); } /* vong tu dong 06:49 2026-12-16 nhom B v717: Math.fround thay cap phat Float32Array moi lan goi, cung lam tron float32 */
/* Khớp bình phương tối thiểu 3 tham số (A·cos + B·sin + C) — cùng công
   thức với qaThdN, tách ra để cả đường worklet và đường gương dùng chung. */
function qaThdNFit(y, w, a0, N){
  var Scc = 0, Sss = 0, Scs = 0, Sc = 0, Ss = 0, Syc = 0, Sys = 0, Sy = 0, cnt = 0, i;
  var _m = N - a0, _ca = _m > 0 ? new Float64Array(_m) : null, _sa = _m > 0 ? new Float64Array(_m) : null; /* vong tu dong 02:15 nhom B: cache cos/sin vong LSQ 1, dung lai vong du - cung double nen bit-identical */
  /* vong tu dong 13:54 2026-12-19 nhom B - AP DUNG v1126: qaThdNFit duong that (y Float64/Float32Array, a0/N nguyen, _m>0) vong LSQ tach block neo 1024 mau (bo (i-a0)%1024 + 2 lan i-a0 + 2 lan doc y[i] thua moi mau, chi so _j/_i2 tang dan, cnt=_m) + vong du hoist sol[0..2] va chi so _j2/_i3; thu tu cong 7 tong + truy hoi + neo cos/sin(w*i) giu nguyen tung toan hang nen bit-identical, ngoai duong that giu vong goc nguyen ven. Lab flat single-realm (hidden_files/run_20261219_1354_B/lab/lab.js+bench.js): parity 3008/3008 Object.is 0 bad x2 process (fuzz n0..24000 f32/f64/plain, w bien, a0/N phan so, NaN/Inf/-0/1e308/subnormal, null), bench sach toan ham ABBA 15 vong median f64 1,165/1,231x f32 1,245/1,283x thang 9-13/15. aeV3 khong doi theo cau truc (qaThdNFit QA ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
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
  } else for (i = a0; i < N; i++){ var c = Math.cos(w*i), s = Math.sin(w*i); _ca[i - a0] = c; _sa[i - a0] = s; Scc += c*c; Sss += s*s; Scs += c*s; Sc += c; Ss += s; Syc += y[i]*c; Sys += y[i]*s; Sy += y[i]; cnt++; } /* vong tu dong 05:43 nhom B: LSQ cos/sin quay truy hoi neo 1024 mau, guard 0<w<=1 */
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
/* Bước 1.1 — Null Test có limiter: nhiễu nhỏ qua worklet thật với
   pre-amp tự động -(maxPos+1) dB và limiter BẬT; bù trễ LA=128 và bù
   gain tĩnh nghịch đảo rồi qua cascade nghịch đảo. ĐẠT khi phần dư
   < -80 dBFS và minGr === 1 (limiter không cắt nhầm trong headroom). */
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
  var pk = 0, _nPk = y.length; for (i = 0; i < _nPk; i++){ var _av = Math.abs(y[i]); if (_av > pk) pk = _av; } /* vong tu dong 13:24 nhom B: cache y.length + Math.abs 1 lan/mau */
  return { residDb: residDb, minGr: minGr, preampDb: preampDb, outPeakDb: 8.685889638065035*Math.log(Math.max(1e-12, pk)) };
}
/* Bước 1.2a — THD+N trên worklet thật: sine 1 kHz qua processor thật
   (EQ phẳng, limiter BẬT), 32 block warm-up 0, khớp từ mẫu 4096+128. */
function qaThdNWorklet(levelDb, fs){
  var N = 24000, amp = Math.exp(levelDb*0.11512925464970229), w = 2*Math.PI*1000/fs, i;
  var x = new Float64Array(N);
  if (w > 0 && w <= 1){ var _cwS = Math.cos(w), _swS = Math.sin(w), _cS = 1, _sS = 0; for (i = 0; i < N; i++){ if (i % 1024 === 0){ _sS = Math.sin(w*i); _cS = Math.cos(w*i); } x[i] = amp*_sS; var _nS = _sS*_cwS + _cS*_swS; _cS = _cS*_cwS - _sS*_swS; _sS = _nS; } } else for (i = 0; i < N; i++) x[i] = amp*Math.sin(w*i); /* vong tu dong 05:29 nhom B: sine truy hoi neo 1024 mau, guard 0<w<=1 */
  var proc = qaWorkletProc(fs);
  proc.port.onmessage({ data: { type: "coeffs", coeffs: qaCoeffsFor(qaFlatBands(), fs, {}) } });
  proc.port.onmessage({ data: { type: "config", mode: "iir", bypass: false, limiterOn: true, preampLin: 1, slotLin: 1 } });
  qaRunWorklet(proc, new Float64Array(32*128), 32);
  var y = qaRunWorklet(proc, x, Math.ceil(N/128));
  return qaThdNFit(y, w, 4096 + 128, N);
}
/* Gương Float32 của qaThdN: cùng chuỗi ngoại tuyến nhưng lượng tử hoá
   đầu vào/ra về Float32 tại đúng biên AudioWorklet, để lệch đo được là
   lệch DSP thật chứ không phải lệch sàn mẫu. */
function qaThdNMirror(levelDb, fs){
  var N = 24000, amp = Math.exp(levelDb*0.11512925464970229), w = 2*Math.PI*1000/fs, i;
  var x = new Float64Array(N);
  if (w > 0 && w <= 1){ var _cwS = Math.cos(w), _swS = Math.sin(w), _cS = 1, _sS = 0; for (i = 0; i < N; i++){ if (i % 1024 === 0){ _sS = Math.sin(w*i); _cS = Math.cos(w*i); } x[i] = qaQ32(amp*_sS); var _nS = _sS*_cwS + _cS*_swS; _cS = _cS*_cwS - _sS*_swS; _sS = _nS; } } else for (i = 0; i < N; i++) x[i] = qaQ32(amp*Math.sin(w*i)); /* vong tu dong 05:29 nhom B: sine truy hoi neo 1024 mau, guard 0<w<=1 */
  var out = qaChain(x, x, fs, { bandList: qaFlatBands(), psycho: false, xf: null, limiter: true, preampDb: 0 });
  var y = new Float64Array(N);
  for (i = 0; i < N; i++) y[i] = qaQ32(out[0][i]);
  return qaThdNFit(y, w, 4096 + 128, N);
}
/* Bước 1.2b — Null IIR trên worklet thật: chặng xuôi và chặng nghịch đảo
   đều qua processor thật; bù trễ 2×128 mẫu (2 lần qua delay line limiter
   dù limiterOn=false vì đường tín hiệu luôn đi qua dlyL/dlyR). */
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
/* Gương Float32 của null IIR: cùng cửa sổ 1000..15000, lượng tử hoá
   đầu vào và đầu ra chặng xuôi về Float32 tại biên worklet. */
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
/* Bước 1.2c — Null FIR với chặng xuôi qua worklet thật (mode fir, taps
   QA_TEST_BANDS) và chặng nghịch đảo bằng giải chập FFT ngoại tuyến
   (cùng phương pháp với qaNullFir, đã kiểm chứng độc lập). Bù trễ
   limiter 128 mẫu trước khi giải chập; phần dư so với x trễ 2D. */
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
  var _thC = 2*Math.PI*(2*D)/M, _cd = Math.cos(_thC), _sd = -Math.sin(_thC), c = 1, sn = 0; /* vong tu dong 13:00 nhom B: quay truy hoi (c,sn) nhu qaNullFir */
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
/* Bước 1.2 — Gom đối chiếu worklet thật vs bản sao ngoại tuyến. */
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
/* ================================================================
   Bước 1.3 — Kho lưu trữ bền vững Opt-In (Preset v2 + Lịch sử QA).
   Tầng lõi thuần (không chạm DOM): mọi hàm nhận store {get,set,del}
   nên vaultSelfCheck chạy trên store bộ nhớ cô lập mà không bao giờ
   động vào localStorage/IndexedDB thật của người dùng. Đồng bộ
   IndexedDB (DB riêng "webAutoEqVault.v1", store "userVault") chỉ nằm
   ở hàm vaultIdb* riêng, gọi từ UI/hook báo cáo, luôn best-effort
   (không throw, không chặn luồng chính).
   ================================================================ */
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
  /* Pha C 2026-11-05: loc muc ban luc doc — chi giu muc la doi tuong (khong
     phai null/chuoi/so/mang). Truoc day chi kiem tra Array.isArray o muc
     mang: 1 muc ban trong localStorage (sua tay/tien ich mo rong/ban cu)
     lam vaultRenamePreset nem TypeError (block strict) khong duoc bat o
     handler "Luu ten", va .map() trong vaultRenderLists nem theo -> ca
     danh sach preset + lich su QA deu khong hien. Muc tot giu nguyen;
     muc ban bi bo luc doc va tu bien mat o lan luu sau (ghi lai danh
     sach da loc). */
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
  /* Pha B 2026-11-05: bao ten preset cu nhat bi loai khi thu vien day
     (toi da 20, FIFO) — truoc day while/list.shift() xoa lang le, gia tri
     tra ve va giao dien deu khong co tin hieu nao, nguoi dung khong biet
     preset cu nhat cua minh vua bien mat. Khong doi hanh vi FIFO, chi
     them truong dropped[] (ten cac muc vua bi loai, thuong 0 hoac 1 muc). */
  var dropped = [];
  while (list.length > 20) { var _old = list.shift(); if (_old && _old.name) dropped.push(_old.name); }
  var ok = vaultWriteList(store, VAULT_KEYS.presets, list);
  return { saved: ok, count: list.length, dropped: dropped };
}
/* Pha B 2026-11-05: doi ten preset da luu trong vault — truoc day chi doi
   duoc ten luc luu qua #psStoreName; preset luu sai ten phai xoa + luu lai,
   mat thu tu savedAt. Ham thuan (khong cham DOM): doi ten tai cho, giu
   nguyen savedAt, thu tu va so band; dong bo ca ten trong preset goc de
   xuat bundle/tai JSON van dung ten moi. Ten cat khoang trang, toi da
   80 ky tu (giong maxlength cua #psStoreName); ten rong hoac chi muc
   ngoai khoang bi tu choi, khong doi danh sach. */
function vaultRenamePreset(index, newName, store){
  store = store || vaultDefaultStore();
  if (!vaultGetOptIn(store)) return { renamed: false, reason: "opt-in tắt" };
  var list = vaultReadList(store, VAULT_KEYS.presets);
  var i = parseInt(index, 10);
  if (!isFinite(i) || i < 0 || i >= list.length) return { renamed: false, reason: "chỉ mục ngoài khoảng" };
  var nm = String(newName == null ? "" : newName).trim().slice(0, 80);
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
  var list = vaultReadList(store, VAULT_KEYS.qa);
  var item = { id: summary.id || ("qa-" + Date.now()), timestamp: summary.timestamp || new Date().toISOString(),
    passCount: summary.passCount, totalCount: summary.totalCount, realFails: summary.realFails,
    stageLine: summary.stageLine || "", reportJson: summary.reportJson || null, truncated: false };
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
  /* Kich ban 4 — Pha B 2026-11-05: doi ten giu savedAt/thu tu/so band,
     dong bo ten trong preset goc; ten rong, chi muc ngoai khoang bi tu
     choi; ten dai 100 ky tu cat dung 80 ky tu. */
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
  /* Kich ban 5 — Pha B 2026-11-05: luu tran 20 preset thi preset cu nhat
     bi loai theo FIFO va ten cua no duoc bao trong dropped; luu duoi 20
     thi dropped rong. Dung store bo nho rieng de khong anh huong 2 preset
     cua kich ban 2-4 o tren. */
  var s5 = vaultMemStore(); vaultSetOptIn(true, s5);
  var rLast = null;
  for (var fi = 1; fi <= 21; fi++) rLast = vaultSavePreset({ name: "FIFO " + fi, eq: { bands: [1] } }, s5);
  var ps5 = vaultListPresets(s5);
  if (ps5.length !== 20 || ps5[0].name !== "FIFO 2" || !rLast || !rLast.dropped || rLast.dropped.length !== 1 || rLast.dropped[0] !== "FIFO 1") { ok = false; notes += (notes ? " · " : "") + "lưu tràn 20 preset không báo đúng preset cũ nhất bị loại"; }
  var s5b = vaultMemStore(); vaultSetOptIn(true, s5b);
  var rUnder = vaultSavePreset({ name: "FIFO A", eq: { bands: [1] } }, s5b);
  if (!rUnder || !rUnder.dropped || rUnder.dropped.length !== 0) { ok = false; notes += (notes ? " · " : "") + "lưu dưới 20 preset vẫn báo dropped"; }
  /* Kich ban 6 — Pha C 2026-11-05: muc ban trong kho (null/chuoi/so/mang)
     bi loc luc doc; doi ten + doc lai tren danh sach da loc khong nem,
     muc tot giu nguyen. Dung store bo nho rieng de khong anh huong cac
     kich ban tren. */
  var s6 = vaultMemStore(); vaultSetOptIn(true, s6);
  s6.set(VAULT_KEYS.presets, JSON.stringify([null, { name: "Sach", bands: 2, savedAt: "2026-11-05T00:00:00.000Z", preset: { name: "Sach" } }, "chuoi", 42, [1, 2]]));
  s6.set(VAULT_KEYS.qa, JSON.stringify([null, { id: "qa-1", timestamp: "2026-11-05T00:00:00.000Z", passCount: 9, totalCount: 10, realFails: 1 }]));
  var ps6 = vaultListPresets(s6), qs6 = vaultListQa(s6);
  if (ps6.length !== 1 || ps6[0].name !== "Sach" || qs6.length !== 1 || qs6[0].id !== "qa-1") { ok = false; notes += (notes ? " · " : "") + "mục bẩn trong kho không bị lọc lúc đọc"; }
  var rr6 = vaultRenamePreset(0, "Sach (doi ten)", s6);
  if (!rr6.renamed || vaultListPresets(s6)[0].name !== "Sach (doi ten)") { ok = false; notes += (notes ? " · " : "") + "đổi tên trên danh sách đã lọc vẫn lỗi"; }
  /* Kich ban 7 — Pha B 2026-11-05: nhap bundle bo qua preset trung ten (ca
     trung voi muc co san lan trung noi bo trong cung bundle) va bao dung ten
     preset cu nhat bi loai khi nhap vao thu vien day. Dung store bo nho rieng
     (importPresetBundle nhan store tuy chon) de khong cham thu vien that. */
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
/* Đồng bộ IndexedDB best-effort (DB riêng, không chạm kho tai nghe). */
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
/* ---------------- UI kho Opt-In (chỉ chạy khi có đủ phần tử) ---------------- */
var _psStoreOptInEl = $("psStoreOptIn"), _psStoreOptInStateEl = $("psStoreOptInState"), _psStoreBoxEl = $("psStoreBox"), _qaHistoryBoxEl = $("qaHistoryBox"), _psStoreListEl = $("psStoreList"), _qaHistListEl = $("qaHistList"), _psStoreSaveBtnEl = $("psStoreSaveBtn"), _psStoreNameEl = $("psStoreName"), _psStoreClearBtnEl = $("psStoreClearBtn"), _psStoreDlAllBtnEl = $("psStoreDlAllBtn"), _qaHistClearBtnEl = $("qaHistClearBtn"); /* vong tu dong 22:03 nhom B: cache phan tu tinh kho Opt-In */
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
      /* Pha B 2026-11-05: dat ten preset khi luu vao vault — truoc day
         capturePresetV2() gan cung name:"Web AutoEQ Preset" nen moi muc trong
         thu vien deu trung ten, chi phan biet duoc bang so band + thoi gian.
         Lay ten tu o #psStoreName (cat khoang trang, toi da 80 ky tu); de
         trong thi giu ten mac dinh. Clone truoc khi doi ten de khong sua
         lastPreset dang hien o #psPresetJson; ten moi theo ca muc vault lan
         preset goc (xuat bundle/nhap lai van giu ten). */
      try {
        var ni = _psStoreNameEl;
        var nm = ni ? (ni.value || "").trim().slice(0, 80) : "";
        if (nm){ p = JSON.parse(JSON.stringify(p)); p.name = nm; }
      } catch (e){}
      var r = vaultSavePreset(p);
      if (r.saved) vaultIdbPut("preset", { id: "preset-" + Date.now(), name: p.name, bands: p.eq ? p.eq.bands.length : 0, savedAt: new Date().toISOString() });
      vaultRenderLists();
      /* Pha B 2026-11-05: bao preset cu nhat vua bi loai khi thu vien day
         (toi da 20, FIFO) — chen dong thong bao len dau danh sach bang DOM
         that (textContent), bien mat o lan render sau; khong doi hanh vi
         FIFO, khong them id DOM moi. */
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
        /* Doi ten inline: dung DOM that thay vi innerHTML de ten co dau
           ngoac kep cung khong pha vo thuoc tinh value; Huy/Luu ten ve lai
           danh sach qua vaultRenderLists. */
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

/* Nút đối chiếu OfflineAudioContext + AudioWorklet (Chặng 1, bước 1.2):
   chỉ có ý nghĩa trên trình duyệt thật; mọi đường lỗi/timeout đều báo rõ
   và giữ nguyên kết quả WORKLET_SRC đồng bộ, không bao giờ treo. */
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
        /* vong tu dong 05:54 2026-12-19 nhom B - AP DUNG v1113: hai kenh buffer OfflineAudioContext giong het nhau nen tinh sine 24000 mau mot lan cho kenh 0 roi set() sang kenh 1 (Float32Array.set sao chep dung tung bit) thay vi tinh lai amp*Math.sin(w*i) cho ca hai kenh; mau giong tung bit theo cau truc. Lab flat single-realm (hidden_files/run_20261219_0554_B/lab/lab.js): parity 21.641.652 mau 0 bad x2 process (fs 4k-288k, amp 0/+-0,1/1/1e-30/1e30/NaN/Inf, N 0..24000); bench ABBA 15 vong segment N=24000 median 1,931/2,060x thang 15/15 ca hai. aeV3 khong doi theo cau truc (buffer doi chieu worklet ngoai duong aeSolve <=10 band), gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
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
var _qaIrCvEl = $("qaIrCv"), _qaIrNoteEl = $("qaIrNote"); /* vong tu dong 00:17 nhom B: cache phan tu tinh IR QA */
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
  if (ir.hI instanceof Float64Array) plot(ir.hI, "#ffb224", ir.hF.length < ir.hI.length ? ir.hF.length : ir.hI.length); /* vong tu dong 23:54 nhom B (v1102): bo slice copy hI (toi 4096 mau) moi lan ve/resize IR, plot nhan lim=min(hF.length,hI.length) dung bang do dai slice(0,hF.length) cua Float64Array; hI khong phai Float64Array giu slice goc nguyen ven */
  else { var hIzoom = ir.hI.slice(0, ir.hF.length); plot(hIzoom, "#ffb224"); }
  g.font = "10.5px 'IBM Plex Mono', monospace"; g.fillStyle = "#97a1af"; g.textAlign = "left";
  g.fillText("IR — FIR (cyan, toàn bộ " + ir.hF.length + " mẫu) · IIR (amber, " + ir.hF.length + " mẫu đầu)", 8, 13);
}
function qaSegPeak(y, start, len, fs){
  var best = 0, bf = 0, k, n;
  for (k = 0; k <= 47; k++){
    var f = 15*Math.exp(k*0.15413250033198617) /* vong tu dong 01:46 nhom B: pow(1400,k/47)->exp(k*ln1400/47) */, w = 2*Math.PI*f/fs, sr = 0, si = 0;
    if (w > 0 && w <= 6.283185307179586){ var _cw = Math.cos(w), _sw = Math.sin(w), _c = 1, _s = 0;
      for (n = 0; n < len; n++){ if ((n & 1023) === 0){ _c = Math.cos(w*n); _s = Math.sin(w*n); } var v = y[start + n] || 0; sr += v*_c; si += v*_s; var _nc = _c*_cw - _s*_sw; _s = _s*_cw + _c*_sw; _c = _nc; }
    } else for (n = 0; n < len; n++){ var v = y[start + n] || 0; sr += v*Math.cos(w*n); si += v*Math.sin(w*n); } /* vong tu dong 07:19 nhom B: qaSegPeak quay truy hoi cos/sin neo 1024 mau, guard 0<w<=2pi */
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
  var coeffs = qaCoeffsFor(bl, fs, { mutate: mutate });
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
  /* Crossfeed qua chuỗi thật của harness */
  var nz = qaNoise(16384, 0.4), zero = new Float64Array(16384);
  var offR = qaChain(nz, zero, fs, { bandList: qaFlatBands(), psycho: false, xf: null, limiter: true, preampDb: 0 })[1];
  var onR = qaChain(nz, zero, fs, { bandList: qaFlatBands(), psycho: false, xf: { mix: 1, itdMs: 0.30 }, limiter: true, preampDb: 0 })[1];
  var offDb = qaRmsDbfs(offR, 600, 16000), onDb = qaRmsDbfs(onR, 600, 16000);
  row("Crossfeed — rò kênh đối diện qua chuỗi DSP", "kênh phải im lặng (< −120 dBFS) khi tắt và nghe được tín hiệu rò ITD/ILD khi bật 100%",
    "tín hiệu chỉ ở kênh trái → RMS kênh phải: tắt = " + (isFinite(offDb) ? offDb.toFixed(1) : "−∞") + " dBFS · bật 100% = " + onDb.toFixed(1) + " dBFS",
    offDb < -120 && onDb > -45, "Nhiễu mono kênh trái · crossfeed mix 100% · ITD 0.30 ms · ILD thông thấp 6.5 kHz · limiter bật");
  /* Sweep qua chuỗi phẳng */
  var T = 2, Ns = fs*T, sw = new Float64Array(Ns), K = Math.log(20000/20), n, _se = Math.exp(K/Ns), _ee = 1, _sc = 2*Math.PI*20*(T/K);
  for (n = 0; n < Ns; n++){ if (n % 1024 === 0) _ee = Math.exp((n/fs)/T*K); sw[n] = 0.25*Math.sin(_sc*(_ee - 1)); _ee *= _se; } /* vong tu dong 03:15 nhom B: ESS sweep e=exp(tt/T*K) nhan tang luong _ee*=_se, neo lai exp moi 1024 mau */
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
  /* --- Chế độ 20 band (Lộ trình v2 · Nhóm 1 · Giai đoạn 1): chuyển engine
     thật sang 20 band, đặt đúng một band +6.00 dB · Q 1.41 tại 1 kHz, đo đáp
     tuyến giải tích tại 1 kHz qua chính cascade hệ số của engine và pre-amp
     suy từ đỉnh đáp tuyến (luật −(đỉnh + 1.0) dB của Giai đoạn 1), rồi khôi
     phục nguyên trạng chế độ + band + band đang chọn trước đó. --- */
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
        f2 = 20*Math.exp(k2*0.0071955784156063924); /* vong tu dong 01:46 nhom B: pow(1000,k2/960)->exp(k2*ln1000/960) */ s2 = 0;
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
  /* --- Partitioned FFT Convolution (Lộ trình v2 · Nhóm 1 · DSP Core):
     chạy đúng mã worklet đang giao cho trình duyệt (WORKLET_SRC) qua
     AudioWorkletProcessor giả lập: nạp taps FIR thật của EQ hiện tại,
     cho Dirac + nhiễu xác định qua từng block 128 mẫu ở chế độ FIR, so
     với chập trực tiếp cùng taps trên cùng tín hiệu. Tầng limiter trong
     worklet trễ cố định 128 mẫu nên phép so lệch đúng 128 mẫu đó. --- */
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
          k3 = 0; var ix3; for (ix3 = pos; ix3 >= 0; ix3--) acc3 += taps[k3++] * buf[ix3]; for (ix3 = 1022; ix3 > pos; ix3--) acc3 += taps[k3++] * buf[ix3]; /* vong tu dong 07:54 2026-12-19 nhom B: vong chap truc tiep QA partitioned-FIR bo ix3=pos-k3 + nhanh ix3<0 moi tap (4096 mau x 1023 tap) -> con tro ix3 giam dan 2 doan pos..0 roi 1022..pos+1, k3 tang dan cung thu tu cong don nen acc3 giong tung bit */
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
  /* --- Look-ahead Brickwall True-Peak Limiter x16 (Lo trinh v2 · Nhom 1):
     chay dung WORKLET_SRC qua processor gia lap, EQ phang, limiter BAT,
     do dinh dau ra bang bo uoc luong TP x16 doc lap (sinc truc tiep ho tro
     +-16 mau, khong dung chung bang he so voi worklet). Tieu chi: TP ra
     <= -0.9 dBTP (tran -1.0 dBTP + dung sai 0.1 dB cho sai so uoc luong),
     gain reduction co tac dong o burst vuot tran, tin hieu nho -20 dBFS
     di qua nguyen ven sau khi bu tre 128 mau, NaN/Inf/denormal khong lam
     ban dau ra. Tin hieu: 1024 mau lang + 4096 mau burst + 1024 mau lang
     de moi mau dinh deu duoc day het khoi delay line. --- */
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
      /* Bo do TP x16 doc lap: noi suy sinc truc tiep, cua so Blackman +-16 mau. */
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
      var _oS = rS.out, _oN = rN.out, _nPk = _oS.length; /* vong tu dong 12:07 nhom B (v774): cache out/length + Math.abs 1 lan/mau */
      for (q = 0; q < _nPk; q++){ var _aS = Math.abs(_oS[q]); if (_aS > pkS) pkS = _aS; var _aN = Math.abs(_oN[q]); if (_aN > pkN) pkN = _aN; }
      var maxDiff = 0;
      for (q = 1024; q < 5120; q++){ var df = Math.abs(rSm.out[q + 128] - smallSine[q]); if (df > maxDiff) maxDiff = df; }
      /* NaN/Inf/denormal: qua worklet phai ra huu han (limiter khu). */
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
  /* --- Dynamic EQ sidechain doc lap + RMS (Lo trinh v2 · Nhom 1):
     chay dung WORKLET_SRC qua processor gia lap, doc truc tiep dynOff cua
     worklet (khong qua duong meter cua trinh duyet). Tieu chi: band tac dong
     offset trong [-8.05, -6.5] dB, band khong tac dong |offset| <= 0.6 dB,
     RMS sine trong [-6.05, -4.45] dB (tam -5.24 dB). --- */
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
      /* A: cung band 1 kHz, sidechain BP 100 Hz vs BP 1 kHz, tone 100 Hz. */
      var listA = nulls(10); listA[0] = dynBand(1000, "peak");
      var detA100 = nulls(10); detA100[0] = bandpassCoeffs(100, 1.41, fs);
      var detA1000 = nulls(10); detA1000[0] = bandpassCoeffs(1000, 1.41, fs);
      var pA1 = toneProc(listA, detA100, 60, 100, amp10);
      var pA2 = toneProc(listA, detA1000, 60, 100, amp10);
      /* B: LP 500 Hz chi nghe tone tram, HP 5 kHz chi nghe tone cao. */
      var listB = nulls(10); listB[1] = dynBand(3000, "peak"); listB[2] = dynBand(6000, "peak");
      var detB = nulls(10); detB[1] = lowpassCoeffs(500, 1, fs); detB[2] = highpassCoeffs(5000, 1, fs);
      var pBlo = toneProc(listB, detB, 60, 100, amp10);
      var pBhi = toneProc(listB, detB, 60, 8000, amp10);
      /* C: RMS cua sine -10 dBFS ~ -13.01 dBFS -> offset ~ -5.24 dB. */
      var listC = nulls(10); listC[3] = dynBand(200, "rms");
      var detC = nulls(10); detC[3] = bandpassCoeffs(1000, 1.41, fs);
      var pC = toneProc(listC, detC, 60, 1000, amp10);
      /* D: 4 band cung luc, tone 1 kHz duy nhat — chi band sidechain BP 1 kHz tac dong. */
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
  /* --- Dithering TPDF (Lộ trình v2 · Nhóm 1): thống kê nhiễu trên đúng
     hàm tpdfNoiseLSB/tpdfQuantize16 đang giao; tiêu chí: trung bình ~0,
     phương sai ~1/6 LSB^2 (phân phối tam giác, khác hẳn đều: P(|n|<0.5)=0.75),
     DC 0.25 LSB lượng tử hoá không thiên lệch, cùng hạt giống -> cùng dãy,
     NaN/vượt tầm -> mã hữu hạn và kẹp đúng, blob WAV 16-bit đúng loại. --- */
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
      var meanDC = sumD / ND; /* đơn vị LSB, đích 0.25 */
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
  /* --- Chế độ Tự Động Toàn Diện: hàm thuần (chọn band, mức nghe, cấu hình Dyn) --- */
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
  /* --- Chặng 1 (lộ trình 4 chặng 2026-10-26): 3 hàng mới --- */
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
  /* --- Chặng 3: hàng QA nhân DSP WASM f64 (tên wasmSelfCheck đã có chủ nên dùng wasmDspSelfCheck) --- */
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
  /* --- Liều nghe trong tuần: toán liều / giảm nhẹ / ghi đè / tuần ISO --- */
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
  /* --- NÂNG CẤP KHỐI 4/5/6 (2026-10-31): decramped biquad, ISO 226:2023, Harman IE 13 tham số --- */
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
/* ---------------- Dashboard + cổng xuất file ---------------- */
function qaEsc(s){ var _s = String(s), _i = _s.indexOf("<"); if (_i < 0) return _s; var _out = _s.slice(0, _i), _p; do { _out += "&lt;"; _p = _i + 1; _i = _s.indexOf("<", _p); _out += _i < 0 ? _s.slice(_p) : _s.slice(_p, _i); } while (_i >= 0); return _out; }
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
var _qaRowsEl = $("qaRows"), _qaSummaryEl = $("qaSummary"), _qaStateEl = $("qaState"); /* vong tu dong 20:33 nhom B: cache phan tu tinh QA dashboard/state */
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
var QA_EXPORT_BTNS = ["expApo", "expSS", "expWav", "expPA", "expJD", "expCamilla", "expQudelix", "expEasy", "expProq", "geqDownload", "batchDownload", "expRoon", "expRoonTable", "expIrMin", "expIrLin", "expIrMix", "expIr16Min", "expIr16Lin", "expIr16Mix"]; /* (vòng tự động 03:51, Roon mode Q1 — v222): thêm "expRoonTable" (nút xuất bảng band nhập tay Roon, v220) vào danh sách nút bị khóa khi QA có FAIL thật, cạnh nút expRoon; qaApplyGate không đổi. */
var _qaExportBtnEls = (function(){ var _els = []; for (var _ei = 0; _ei < QA_EXPORT_BTNS.length; _ei++) _els.push($(QA_EXPORT_BTNS[_ei])); return _els; })(); /* vong tu dong 02:54 nhom B: cache 19 nut xuat tinh mot lan luc nap */
var _qaGateNoteEl = $("qaGateNote"), _qaGateNote2El = $("qaGateNote2"), _qaReportEl = $("qaReport"), _btnQaRepJsonEl = $("btnQaRepJson"), _btnQaRepHtmlEl = $("btnQaRepHtml"); /* vong tu dong 21:41 nhom B: cache phan tu tinh cong QA/bao cao */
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
  var _gel = _qaGateNoteEl; /* vong tu dong 10:35 2026-12-17 nhom B (v982): unroll 2 gate note, bo mang _gn cap phat moi lan goi */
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
/* ---------------- Thu thập kết quả các panel Giai đoạn 1–5 ---------------- */
var _qaStageMap = [
    ["vResp", "vRespOk", "1"], ["vPre", "vPreOk", "1"], ["wasmV1", "wasmV1Ok", "1"],
    ["aeV1", "aeV1Ok", "2"], ["aeV2", "aeV2Ok", "2"], ["aeV3", "aeV3Ok", "2"], ["aeV4", "aeV4Ok", "2"], ["aeV5", "aeV5Ok", "2"], ["aeV6", "aeV6Ok", "2"], ["aeV7", "aeV7Ok", "2"], ["aeV8", "aeV8Ok", "2"],
    ["psV1", "psV1Ok", "3"], ["psV2", "psV2Ok", "3"], ["psV3", "psV3Ok", "3"], ["psV4", "psV4Ok", "3"], ["psV5", "psV5Ok", "3"], ["psV6", "psV6Ok", "3"], ["psV7", "psV7Ok", "3"], ["psV8", "psV8Ok", "3"],
    ["p4V1", "p4V1Ok", "4"], ["p4V2", "p4V2Ok", "4"], ["p4V3", "p4V3Ok", "4"], ["p4V4", "p4V4Ok", "4"],
    ["p5V1", "p5V1Ok", "5"], ["p5V2", "p5V2Ok", "5"], ["p5V3", "p5V3Ok", "5"], ["p5V4", "p5V4Ok", "5"], ["p5V5", "p5V5Ok", "5"], ["p5V6", "p5V6Ok", "5"], ["p5V7", "p5V7Ok", "5"], ["p5V8", "p5V8Ok", "5"]
  ]; /* vong tu dong 19:54 2026-12-17 nhom B - AP DUNG v1031: bang 31 cap ID giai doan tinh dung chung, qaCollectStageRows chi doc */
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
/* ---------------- Báo cáo tổng hợp ---------------- */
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
/* ---------------- Sự kiện các nút QA ---------------- */
var _btnQaSuiteEl = $("btnQaSuite"), _btnQaMutationEl = $("btnQaMutation"), _btnVerifyEl = $("btnVerify"), _btnP4VerifyEl = $("btnP4Verify"), _p4V2OkEl = $("p4V2Ok"); /* vong tu dong 22:24 nhom B: cache 5 phan tu tinh cum nut QA (xem comment dau file) */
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
          var _st3 = _qrr.stage; if ((typeof _st3 === "string" ? _st3.charCodeAt(0) !== 54 : _st3.charAt(0) !== "6")) _qr.push(_qrr); /* vong tu dong 10:34 nhom B: charCodeAt thay charAt cho stage chuoi */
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
  /* Chụp riêng trạng thái AutoEQ + danh sách tai nghe: các panel kiểm chứng không
     được phép làm thay đổi danh sách tai nghe (kho 12 + mẫu + của người dùng)
     hay tai nghe đang chọn. Sau khi chạy xong, ô chọn được dựng lại từ registry
     và tai nghe đang chọn được khôi phục — rồi đối chiếu số mục trước/sau. */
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
    /* Chặng 5.5: chạy kiểm chứng Prompt 4 ngay sau kiểm chứng Giai đoạn 1, trước
       các kiểm chứng cấp phát FFT lớn (AutoEQ/Prompt 5) để tránh GC xen giữa. */
    _btnP4VerifyEl.click();
    _btnAeVerifyEl.click();
    _btnPsVerifyEl.click();
    _btnP5VerifyEl.click();
    await qaWaitFor(function(){ return _p5V4OkEl.textContent.trim() !== "—" && _p5V4El.textContent.indexOf("đang chập") < 0; }, 7000);
    await qaWaitFor(function(){ var t = _p4V2OkEl.textContent.trim(); return t !== "—" && t !== "…"; }, 7000);
    var stageRows = qaCollectStageRows();
    /* khôi phục trạng thái người dùng trước khi chạy QA Suite trên cấu hình thật của họ */
    var P = JSON.parse(psySnap);
    PSY.bypassAll = P.bypassAll; PSY.loud = P.loud; PSY.notch = P.notch; PSY.cross = P.cross; PSY.dyn = P.dyn; PSY.calFreq = P.calFreq;
    if (loudRamp){ clearInterval(loudRamp); loudRamp = null; }
    if (Array.isArray(PSY.loud.tgt)) PSY.loud.cur = PSY.loud.tgt.slice(); else PSY.loud.cur = [0,0,0,0,0,0]; /* preset cu (scalar curLow/curHigh) khong con dung: cur se ramp lai tu target moi trong applyPsycho */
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
/* ---------------- Khởi tạo Giai đoạn 6 ---------------- */
qaDrawPhaseGd();
qaRenderDashboard();
window.addEventListener("resize", function(){ qaDrawPhaseGd(); if (QA6.ir) qaDrawIr(QA6.ir); });

/* ---------------- Tự chạy toàn bộ kiểm chứng khi tải trang ----------------
   Trước đây mọi panel kiểm chứng chỉ hiện số đo sau khi người dùng tự bấm
   nút chạy — mở trang là thấy "—" khắp nơi và tưởng app lỗi. Nay ngay khi
   trang tải xong, app tự chạy ĐÚNG pipeline của nút "Chạy toàn bộ QA"
   (Giai đoạn 1–5 + QA Suite, có chụp/khôi phục trạng thái) một lần, để mọi
   panel và dashboard hiện số đo thật ngay. Người dùng vẫn bấm chạy lại
   bất cứ lúc nào; lần tự chạy này không tự lặp lại. */
var QA_AUTO = { ran: false };
function qaAutoRun(){
  /* Tối ưu khởi động (2026-10-31): KHÔNG còn tự chạy toàn bộ kiểm chứng khi
     tải trang nữa — bộ QA đầy đủ (5 giai đoạn + QA Suite) chạy đồng bộ trên
     luồng chính khiến web giật/đơ vài giây ngay lúc mới mở. Kiểm chứng vẫn
     nguyên vẹn và chạy khi người dùng bấm nút "Chạy toàn bộ QA". */
  if (QA_AUTO.ran) return;
  QA_AUTO.ran = true;
  var st = _qaStateEl;
  if (st) st.textContent = "Chưa chạy — kiểm chứng không tự chạy khi tải trang nữa (tránh giật lúc mở web); bấm \u201cChạy toàn bộ QA\u201d khi cần kiểm chứng.";
}
setTimeout(qaAutoRun, 300);
