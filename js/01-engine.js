/* vong tu dong 19:54 2026-12-19 nhom B - AP DUNG v1138: psyCoeffsFast (js/01-engine.js) so cur[0..5] unroll khi fp.cur.length===6 (loud.cur luon 6 phan tu trong code that, snapshot slice giu 6) thay vong for doc fp.cur.length + chuoi PSY.loud.cur moi phan tu; thu tu doc tung cap fp.cur[i]/PSY.loud.cur[i] va short-circuit khi lech giu nguyen, do dai khac 6 giu vong cu nguyen ven. Lab flat single-realm x2 process (hidden_files/run_20261219_1954_B/lab/lab.js): parity 6106/6106 0 bad ca hai (hit/miss tung chi so, do dai 0/1/2/5/6/7/8/12, fuzz 6000 NaN/-0/Inf/hole/chuoi/null, PSY/fp/cc null, psychoCoeffs nem, PSY_CC/PSY_FP sau goi khop), bench ABBA 15 vong toan ham hit6 median 1,198/1,214x thang 15/15, hit0 ~1,0x, hit12 (ngoai duong that) 0,98x. Ung vien bac cung luot: hoist locals vong cur (0,995-0,999x), hoist actCc.length buildFirTaps (0,99-1,02x). aeV3 khong doi theo cau truc (psyCoeffsFast ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 21:54 2026-12-18 nhom B - AP DUNG v1098: wasmDspJsCascade (js/01-engine.js, fallback JS cua WASM DSP f64) duong he so number + xL/xR Float64Array chuyen sample-major sang filter-major nhu qaCascade v1085: tung filter quet toan bo mau tung kenh voi state scalar _fs1/_fs2 + he so scalar, ghi de tai cho yL/yR, bo tra chi so 4 mang state + 10 mang he so moi mau x band x kenh. Cung bieu thuc DF2T y=b0*x+s1; s1=b1*x-a1*y+s2; s2=b2*x-a2*y dung thu tu mau/filter tung kenh nen giong tung bit; hoist he so/guard typeof truoc do giu nguyen, x khong phai Float64Array hoac he so la giu vong goc nguyen ven ke ca throw. Lab flat single-realm x2 process (hidden_files/run_20261218_2154_B/lab/lab.js): parity 3905/3905 0 bad ca hai (fuzz nB0..40, N0..1024, xL=xR, xR ngan hon, NaN/Inf/-0/subnormal/1e308, mang thuong/Float32Array, coeff null/chuoi); bench ABBA 15 vong toan ham median nB10/N4096 3,493/3,829x, nB20/N4096 3,646/3,450x, nB31/N4096 3,764/3,531x, nB20/N24000 3,718/3,425x, nB10/N512 4,023/3,649x thang 15/15 moi o. aeV3 khong doi theo cau truc (wasmDspJsCascade ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 18:06 2026-12-18 nhom B - AP DUNG v1091: buildFirTaps (js/01-engine.js) 9 mang he so act + 9 mang psy Array -> Float64Array (vong bin 2049 x band doc actB1/act2B2/... moi bin; he so tu rbjCoeffs/psychoCoeffs luon number nen gia tri luu tru giong tung bit, he so khong phai number thi dung lai mang Array goc de giu nguyen ngu nghia ep kieu/chuoi). Lab flat single-realm (hidden_files/run_20261218_1754_B/lab/lab2.js): parity 56 cau hinh (0/1/10/20/31 band x norm/off/gain0/NaN/chuoi/1e308 + psycho/psycho-chuoi, L1023/4096/2047) 0 bad Object.is tung tap; bench ABBA 15 vong toan ham median nb10/L1023 1,019x, nb20/L1023 1,117x, nb31/L1023 1,108x, nb31/L4095 1,102x thang 10-15/15 (ban nguong >=16 band bi polymorphic load site 0,48-0,77x da bac trong lab). aeV3 khong doi theo cau truc (buildFirTaps ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 05:57 2026-12-18 nhom B - AP DUNG v1067: hwParseFrame (js/01-engine.js) tien cap phat bands=new Array(n) + ghi chi so bands[j] thay [] + push tung band; n da xac thuc boi do dai frame 3+8n+1 truoc do, thu tu doc byte/type/on va cac duong return null giu nguyen, mang ket qua dac dung n phan tu nhu cu. Lab flat single-realm x2 process (hidden_files/run_20261218_0555_B/lab/lab.js): parity 20116/20116 0 bad ca hai (n0/1/2/5/10/20/31/60/255, Uint8Array + mang thuong, checksum/type/on/header hong, fuzz 20000 cat/doi byte); bench ABBA 15 vong toan ham median n10 1,206/1,250x, n20 1,284/1,288x, n31 1,241/1,295x thang 10-12/15. aeV3 khong doi theo cau truc (parse frame phan cung ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 16:38 2026-12-17 nhom B - AP DUNG v1014: ban nhung WORKLET_SRC (js/01-engine.js, duong Blob fallback) kep gain dyn +-12 dB trong updateDyn (3 diem egL/egR/eg) dong bo voi js/worklet.js v1010: Math.max(-12,Math.min(12,g+off)) -> +(g+off) roi ternary; dau + giu ep kieu ToNumber cua Math.min cho chuoi/mang/bool/null, NaN giu NaN, +-Inf kep bien, -0 giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261217_1637_B/lab/lab.js): parity 300963/300963 0 bad ca hai (bien +-12/NaN/Inf/-0/subnormal/chuoi/mang/bool/null/undefined/object valueOf/BigInt/Symbol + fuzz 300000); bench ABBA 15 vong segment median nb10 1,126/1,114x, nb20 1,093/1,140x, nb31 1,279/1,283x thang 14-15/15, acc Object.is bang nhau. aeV3 khong doi theo cau truc (worklet ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 14:50 2026-12-17 nhom B - AP DUNG v1006: lrCoeffsFor nhanh band tat/gain0 peaking-shelf tra BAND_ID dung chung thay cap phat object identity moi moi band (nhu bandCoeffs v994/rbjCoeffs v1002). Gia tri tung truong giong tung bit; caller pushCoeffs chi gan vao msg postMessage structured-clone + self-check chi doc, grep toan js khong mutate .b0..a2 tren he so tra ve. Lab flat single-realm x2 process (hidden_files/run_20261217_1443_B/lab/lab.js, rbjCoeffs+lrCoeffsFor trich verbatim): parity 20000/20000 0 bad ca hai (n0/1/10/20/31, 9 type, gain0 40%, on/off, fs 44100/48000/96000), bench ABBA 15 vong best-ratio n10 off0,3 1,177/1,170x, n20 off0,5 1,221/1,213x, n31 off0,5 1,207/1,203x, all-off n31 2,330/2,276x, n20 off0 1,075/1,073x thang 11-15/15. aeV3 khong doi theo cau truc (lrCoeffsFor pushCoeffs L/R-M/S ngoai vong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 14:20 2026-12-17 nhom B - AP DUNG v1002: rbjCoeffs 4 nhanh identity (input khong huu han/fs<=0, gain0 peaking-shelf, loai la, oc khong huu han) tra RBJ_ID dung chung cap module thay cap phat object {b0:1,b1:0,b2:0,a1:0,a2:0} moi moi lan goi (nhu BAND_ID v994/QA_ID/PSY_ID). Gia tri tung truong giong tung bit; caller chi doc/postMessage structured-clone, grep toan js khong mutate .b0..a2 tren he so tra ve (chi coeffsSm noi bo worklet), khong so sanh identity voi he so rbjCoeffs. Lab flat single-realm x2 process (hidden_files/run_20261217_1417_B/lab/lab.js, rbjCoeffs trich verbatim): parity 60000/60000 0 bad ca hai (13 type x bien freq/gain/Q/fs/slope NaN/Inf/-0/1e308/subnormal/chuoi/null/bool), bench ABBA 15 vong median gain0-peaking 1,487/1,437x, gain0-shelf 1,232/1,274x, invalid 1,245/1,101x, unknown 1,191/1,197x thang 12-15/15, active-control ~0,99x trung tinh. aeV3 khong doi theo cau truc (nhanh identity ngoai vong aeSolve <=10 band; solver goi rbjCoeffs gain khac 0 giu nguyen), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 13:12 2026-12-17 nhom B - AP DUNG v994: bandCoeffs tra BAND_ID dung chung (1/0/0/0/0) cho band tat/gain0 peaking-shelf thay cap phat object identity moi moi lan goi (allCoeffs/pushCoeffs/qaActiveCoeffs duong nong; nhu PSY_ID/QA_ID da co). Gia tri tung truong giong tung bit; caller chi doc hoac postMessage structured-clone, grep toan js khong co mutate .b0..a2 tren he so tra ve (chi coeffsSm noi bo worklet), qaActiveCoeffs loc identity theo gia tri, buildFirTaps/gridTotalDb dung null cho band tat nen khong vao fingerprint identity. Lab flat single-realm x2 process (hidden_files/run_20261217_1309_B/lab/lab2.js): parity gia tri 0 bad (n0/1/10/20/31 x off 0/0,3/0,5/1), bench ABBA 15 vong segment allCoeffs median n10 off0,3 1,460/1,451x, n20 off0,5 1,695/1,719x, n31 off0,5 1,905/1,913x, all-off 2,77-3,61x thang 14-15/15 (segment gom ca cap phat band active mo phong; duong that band active trung cache BAND_CC khong cap phat nen ti le thuc con cao hon). Ung vien bac cung luot: tien cap phat thay push qaActiveCoeffs/buildFirTaps/gridTotalDb _act (parity 24000/24000 nhung 0,42-0,90x cham hon push, lab/lab.js), bo dem khoa QA_GD_GRID (writer o ca js/08+js/10 pha diff 1 file). aeV3 khong doi theo cau truc (bandCoeffs ngoai vong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 11:22 2026-12-17 nhom B - AP DUNG v986: processCascade (wasmCreateDspCore) chep chunk 512 mau vao/ra WASM mem bang TypedArray.set(subarray) thay vong for tung mau khi xL/xR la Float64Array khac buffer voi mem (duong that: testSignal/imp Float64Array), non-Float64Array/cung buffer giu vong for cu nguyen ven; yL/yR/mem deu Float64Array noi bo nen set ra luon dung, gia tri chep giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261217_1108_B/lab/lab4.js): parity 1291414/1291414 0 bad ca hai (N 0..10000, NaN/Inf/-0, ca input mang thuong fallback); bench ABBA 15 vong segment chep+mock-process median N512 2,462/2,363x, N4096 2,465/2,402x, N16384 2,459/2,432x thang 15/15 (chi segment chep, toan processCascade con WASM biquad_block_f64). Ung vien bac cung luot: rbjCoeffs hoist A+-1/alpha*A (0,96-1,00x), biquadMagDb hoist props (0,98-1,02x), buildFirTaps hoist length/ternary max (nhieu), qaCascade Float64Array coeffs (0,74x), specBandRanges pow hang (0,99x), limCoefTableMain hoist pi*d (1,007x yeu). aeV3 khong doi theo cau truc (processCascade WASM DSP ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 09:54 2026-12-17 nhom B - AP DUNG v978: limCoefTable ban nhung WORKLET_SRC (js/01-engine.js) dong bo voi js/worklet.js v974, tab=[]/row=[]+push -> new Array(16)/new Array(34) + gan chi so tab[p]/row[b]; cong thuc sinc*w giu nguyen tung bit. Lab flat single-realm x2 process (hidden_files/run_20261217_0954_B/lab/lab.js): parity 112200/112200 0 bad ca hai (200 bang x 544 he so Object.is + do dai); bench ABBA 15 vong toan ham median n2000 1,074/1,037x, n10000 1,050/1,042x thang 11-13/15. aeV3 khong doi theo cau truc (bang he so limiter worklet ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 08:52 2026-12-17 nhom B (v970): bo dem khoa GRID_FREQ_CACHE_N/GRID_TRIG_CACHE_N thay Object.keys(...).length o 3 diem miss trong js/01-engine.js (gridTrigTable + 2 cho dung luoi gridTotalDb) - chi tiet tai khai bao GRID_FREQ_CACHE_N. */
/* vong tu dong 07:37 2026-12-17 nhom B - AP DUNG v962: micCaptureUpTo quet done dung som khi micMeasured da sap tang (guard luoi tinh vong dau: entry object, f number khong NaN, khong giam; lech bat ky giu vong quet cu nguyen ven ke ca throw entry null/lo thua, target khong phai number giu vong cu, append lam mat thu tu tang thi tat guard; micMeasured chi chua {f,db} plain tu micLoad/push nen duong that luon qua guard) (js/01-engine.js). Lab flat single-realm x2 process (hidden_files/run_20261217_0729_B/lab/lab.js): parity 20166/20166 0 bad ca hai (fixture that 31 target x measured prefix 0..31/reversed/load-20000/dup-target, fuzz 20000 target/measured thua lo, f bien NaN/Inf/-0/1e308/subnormal/chuoi/null/undefined/bool/object, v NaN/Inf/chuoi, freqNow bien); bench ABBA 15 vong segment median m0 1,074/1,068x, m5 1,072/1,059x, m15 1,278/1,295x, m31 2,004/2,044x, push-all 1,067/1,058x thang 9-15/15. Ung vien bac cung luot: vault shift->splice (excess=1 that cham 0,61-0,89x), micRmsDb cache length+/128->x2^-7 (1,001/1,003x), specBandRanges pow hang (da bac nhieu lan), Set/object-map done (0,03-1,22x). aeV3 khong doi theo cau truc (micCaptureUpTo mic UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 06:58 2026-12-17 nhom B - AP DUNG v958: vong envelope limiter 112 vong/mau trong process (WORKLET_SRC) bo 2 phep %256 moi vong -> chi so bat dau _cIdx=((oIdx%256)+256)%256 tinh 1 lan/mau, _ei=_cIdx+ek tru 256 mot lan khi >=256 (ek<112 nen tong <368); cong typeof number + |oIdx|<2^53 (oIdx=outCount-128 dem mau nguyen) ngoai cong giu vong cu nguyen ven ke ca hap thu 1e308/chuoi/null. Lab flat single-realm x2 process (hidden_files/run_20261217_0654_B/lab/lab.js): parity 7215/7215 0 bad ca hai (fuzz 6000 cRing/rPow thua lo/bien NaN/Inf/-0/subnormal/chuoi/null/object, oIdx nguyen/am/lon/phan so/bien 143-145/255-257, quet nguyen -600..599, khoa phan so/chuoi/NaN); bench ABBA 15 vong segment median 1,676/1,669x thang 15/15 (chi segment envelope, toan process con tpInterval/IIR). aeV3 khong doi theo cau truc (limiter worklet ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 06:21 2026-12-17 nhom B - AP DUNG v954: handler fir trong AudioWorklet tien cap phat clTaps new Array(m.taps.length) + gan chi so thay [] + push khi m.taps la mang that (non-array giu duong push cu ke ca throw, bieu thuc ve sinh isFinite/|tv|<1e-30 va thu tu doc m.taps.length/phan tu giu nguyen, lo thua doc undefined -> 0 nhu cu) (js/01-engine.js). Lab flat single-realm x2 process (hidden_files/run_20261217_0615_B/lab/lab2.js parity + lab3.js bench): parity 3010/3010 0 bad (fuzz 3000 n0/1/2/10/100/4096 thua lo, bien NaN/Inf/-0/1e-31/1e-30/chuoi/null/undefined/bool/object, non-array Float64Array/chuoi/array-like); bench ABBA 15 vong segment median n32768 2,891/2,917x, n65536 3,821/3,825x thang 15/15 ca hai (chi segment ve sinh taps, toan handler con buildFirPartitions FFT). Ung vien bac cung luot: hist copyWithin processFIRPartitioned (parity 48004/48004 nhung 0,162x o n8), limCoefTable tien cap phat (1,046/1,054x). aeV3 khong doi theo cau truc (handler fir worklet ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 05:20 2026-12-17 nhom B - AP DUNG v946: mic timer 50ms tai su dung _micFd (Float32Array frequencyBinCount, micCaptureUpTo) + _micTd (Uint8Array fftSize, micStart) theo do dai thay cap phat moi tick (cung mau _specFd specDraw); doi fftSize/binCount cap phat lai dung do dai, getFloat throw van return khong doc buffer, getByte throw (spec: throw truoc khi copy khi mang nho; mang cache dung fftSize) fill(0) khoi phuc dung trang thai zero cua mang moi truoc micRmsDb. Lab flat single-realm x2 process (hidden_files/run_20261217_0517_B/lab/lab3.js): parity 217/217 0 bad ca hai (normal/repeat/resize len-xuong/throw-recover ca hai duong/size bien 0/1/fuzz 200, Object.is freqData mau + micRmsDb); bench ABBA 15 vong segment tick median 1,191/1,185x thang 15/15. Ung vien bac cung luot: gMax Math.max.apply->vong lap js/08 (parity 8225/8225 + 8068/8068 nhung 0,044-0,103x, apply la intrinsic V8). aeV3 khong doi theo cau truc (mic UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 04:51 2026-12-17 nhom B - AP DUNG v942: tpHandleFiles tien cap phat list new Array(fileList.length) + gan chi so thay [] + push khi sao chep FileList (js/01-engine.js); guard typeof/so nguyen/0..16777216 giu duong [] cho length la (phan so/chuoi/NaN/Inf/bool), vong van doc lai fileList.length moi vong nhu cu, trim co dieu kien if(list.length!==k) khoi phuc do dai khi getter co/gian length giua vong (trim vo dieu kien lam cham 0,46-0,49x o n5 trong lab nen khong dung). Lab flat single-realm (hidden_files/run_20261217_0442_B/lab/lab.js parity + bench.js bench process sach): parity 80030/80030 0 bad (fuzz 40000 array-like/array n0..100, length la, getter co/gian/nem, sparse); bench ABBA 15 vong segment x2 process median n1 1,879/2,113x, n5 1,621/1,645x, n20 2,224/2,254x, n100 2,346/2,414x thang 14-15/15 (bench cung process sau parity bi nhiem feedback da hinh 0,71-0,86x, ghi ro; production chi thay FileList). Ung vien bac cung luot: actCc/psyAct tien cap phat+trim buildFirTaps 0,56-0,81x, vaultReadList out tien cap phat n20 0,76x. aeV3 khong doi theo cau truc (tpHandleFiles nap file ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 03:47 2026-12-17 nhom B - AP DUNG v934: tien cap phat fixtures new Array(21) trong wasmSelfCheck va coeffs new Array(20) trong wasmBenchmark thay push tung phan tu (js/01-engine.js); thu tu goi rbjCoeffs, bieu thuc tan so/gain va noi dung mang giu nguyen tung bit, mang cuc bo khong lo ra ngoai khi rbjCoeffs nem. Lab flat single-realm x2 process (hidden_files/run_20261217_0347_B/lab/lab.js, rbjCoeffs that trich verbatim): parity 505294/505294 0 bad ca hai (fs bien 0/-48000/NaN/+-Inf/1e-300/1e308 + fuzz 2000 fs, Object.is tung he so); bench ABBA 15 vong segment gop fix21+coef20 median 1,0255/1,0211x thang 15/13-15 (fix21 1,0137/1,0097x, coef20 1,0213/1,0232x). aeV3 khong doi theo cau truc (tu kiem/benchmark WASM ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 01:38 2026-12-17 nhom B (v914): _audioElReg/_audioElTick dung lai cache _audioElPlay (khoi tao dong 2208 cung file, khong bi gan lai) va cache _seekEl mot lan ngay tai dang ky handler seek, thay 3 truy van $("audioEl")/$("seek") trung luc nap trang (js/01-engine.js); phan tu tinh index.html id duy nhat, $ la getElementById thuan, thu tu dang ky play/pause/seek/vol va diem nem TypeError khi thieu audioEl/seek/vol giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261217_0138_B/lab/lab.js, segment orig/new): parity 8000/8000 0 bad ca hai (mat na thieu 16 to hop audioEl/seek/vol/tCur x500, $ 15000->5000); bench ABBA 15 vong segment mock $ median n20000 1,434/1,399x, n50000 1,402/1,394x, n200000 1,393/1,392x thang 14-15/15 (mock $ re hon getElementById that; dang ky luc nap trang, khong phai duong nong). aeV3 khong doi theo cau truc (dang ky handler transport UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 00:50 2026-12-17 nhom B (v910): dang ky handler btnPlay/vol/tpLoop dung lai cache _btnPlayEl/_volInitEl/_tpLoopEl (da khoi tao truoc do cung file) thay $("btnPlay")/$("vol")/$("tpLoop") (js/01-engine.js); phan tu tinh index.html id duy nhat, $ la getElementById thuan, cache khong bi gan lai, thu tu dang ky/handler va diem nem TypeError khi thieu phan tu giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261217_0049_B/lab/lab.js, segment 3 diem dang ky orig/new): parity 16000/16000 0 bad ca hai (mat na thieu 8 to hop x throw dang ky tung nut, $ 3->0); bench ABBA 15 vong segment mock $ median n20000 1,737/1,803x, n50000 1,786/1,745x, n200000 1,751/1,858x thang 12-15/15 (mock $ re hon getElementById that nen loi ich that lon hon; dang ky luc nap trang, khong phai duong nong). aeV3 khong doi theo cau truc (dang ky handler transport/vol UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 00:33 2026-12-17 nhom B (v906): tpDecodeTrack dung lai cache _tDurEl (da khoi tao o isPlaying/syncPlayBtn) thay $("tDur") moi lan giai ma track hien tai (js/01-engine.js); phan tu tinh index.html id duy nhat, $ la getElementById thuan, thu tu ghi fileDur/textContent/tpSetInfo, nhanh idx lech/loi giai ma va diem nem TypeError khi thieu tDur giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261217_0033_B/lab/lab.js, tpDecodeTrack trich verbatim orig/new): parity 11520/11520 0 bad ca hai (co/thieu tDur x dur bien NaN/Inf/-0 x tpMode x idx x loi giai ma/thieu AC/thieu file, $ 720->0); bench ABBA 15 vong segment mock $ median n20000 1,098/1,095x, n50000 1,022/1,114x, n200000 1,119/1,059x thang 8-14/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (giai ma transport UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 23:58 2026-12-16 nhom B (v898): cache vol/audioEl/btnAutoEq/btnPlay -> _volInitEl/_audioElInit/_btnAutoEqInitEl/_btnPlayInitEl o dong cache errBox san co truoc initEngine (js/01-engine.js); phan tu tinh index.html id duy nhat, script nap sau DOM, $ la getElementById thuan; initEngine bo 4 truy van DOM moi lan khoi tao/thu lai engine, thu tu doc value/tao MediaElementSource/click giai lai/disabled, nhanh thieu phan tu va diem nem TypeError giu nguyen (cache null). Lab flat single-realm x2 process (hidden_files/run_20261216_2358_B/lab/lab.js): parity 2560/2560 0 bad ca hai (mat na thieu 16 to hop x vol bien x disabled/click-throw/mediaSrc/needResolve; $ 5120->0 sau cache); bench ABBA 15 vong segment mock $ median n20000 1,215/1,054x, n50000 1,298/1,157x, n200000 1,270/1,175x thang 10-15/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (khoi tao engine UI ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 23:43 2026-12-16 nhom B (v894): cache hwInfo/hwCheck/hwUsbBtn/hwSerBtn/hwHidBtn/hwSimBtn/hwSendBtn/hwDiscBtn -> _hw*El ngay truoc hwSetInfo (js/01-engine.js); phan tu tinh index.html id duy nhat, script nap sau DOM, $ la getElementById thuan; hwSetInfo (20 diem goi ket noi/gui/ngat) bo 1 truy van DOM/lan, dang ky 6 handler va hwSelfCheck dung lai cache; cache 8 lan luc nap thay 7 truy van dang ky+tu kiem cu nen hoa von sau 1 lan hwSetInfo, thu tu ghi textContent/dang ky, nhanh thieu phan tu va diem nem TypeError khi thieu nut dang ky giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_2342_B/lab/lab.js, segment orig/new): parity 10240/10240 0 bad ca hai (mat na thieu 256 to hop 8 phan tu x40 seed, chuoi dang ky+tu kiem+3 hwSetInfo+click; $ segment 61120->81920 do cache 8/trial va chi 3 hwSetInfo/trial, production hoa von sau 1 lan goi); bench ABBA 15 vong hwSetInfo mock $ median n20000 1,583/2,023x, n50000 2,397/2,318x, n200000 2,263/2,133x thang 13-15/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (UI dong bo phan cung ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 23:28 2026-12-16 nhom B (v890): cache wasmState/wasmInfo/wasmBench -> _wasmStateEl/_wasmInfoEl/_wasmBenchEl ngay truoc wasmRefreshPanel (js/01-engine.js); phan tu tinh index.html id duy nhat, script nap sau DOM ($ dinh nghia dong 110 cung file), $ la getElementById thuan; thay 5 diem $(id) (wasmRefreshPanel 2, dang ky handler bench, ghi wasmInfo 2 nhanh handler), moi click bench bo 3 truy van DOM (1 handler + 2 refresh) sau cache 3 lan luc nap, hoa von sau 1 click; thu tu ghi textContent, nhanh thieu phan tu giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_2328_B/lab/lab.js, segment orig/new trich verbatim): parity 8000/8000 0 bad ca hai (mat na thieu 8 to hop 3 phan tu x1000 seed, chuoi refresh+2 click+refresh, WASM/lastCheck/lastBench/ket qua bench fuzz; $ segment 64000->24000 gom cache); bench ABBA 15 vong click handler mock $ median n20000 1,060/1,053x, n50000 1,063/1,049x, n200000 1,042/1,015x thang 8-11/15 (mock $ re hon getElementById that nen loi ich that lon hon; dinh dang chuoi chiem phan lon thoi gian handler). aeV3 khong doi theo cau truc (panel WASM UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 23:09 2026-12-16 nhom B (v886): cache lrInfo/lrLinked/lrL/lrR/msM/msS/lrCheck/msCheck -> _lrInfoEl/_lrLinkedEl/_lrLEl/_lrREl/_msMEl/_msSEl/_lrCheckEl/_msCheckEl ngay truoc lrSetInfo (js/01-engine.js); phan tu tinh index.html id duy nhat, script nap sau DOM, $ la getElementById thuan; lrSyncUI bo 6 truy van DOM/lan (5 nut L/R/M/S + lrInfo qua lrSetInfo), dang ky 5 handler click va 2 o tu kiem lrCheck/msCheck dung lai cache, thu tu ghi className/textContent, nhanh thieu phan tu va diem nem TypeError khi thieu nut dang ky giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_2310_B/lab/lab.js, segment orig/new trich verbatim): parity 10752/10752 0 bad ca hai (mat na thieu 256 to hop 8 phan tu x LR_MODE/MS_MODE bien, chuoi sync/info/check/click; $ segment 246624->86016 gom cache 8 lan/trial, production lrSyncUI 6->0/lan sau cache); bench ABBA 15 vong lrSyncUI mock $ median n20000 1,561/2,062x, n50000 2,110/1,939x, n200000 2,686/2,254x thang 11-14/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (UI tach kenh L/R-M/S ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 22:41 2026-12-16 nhom B (v878): cache specInfo/specState/specToggle/specModeBtn/specClearBtn/specCanvas/specCheck -> _specInfoEl/_specStateEl/_specToggleEl/_specModeBtnEl/_specClearBtnEl/_specCanvasEl/_specCheckEl ngay truoc specSetInfo (js/01-engine.js); phan tu tinh index.html id duy nhat, script nap sau DOM, $ la getElementById thuan; thay 10 diem $(id) (specSetInfo/specSetState/dang ky 3 handler/mode/clear/specSelfCheck), moi chu ky toggle+mode+info+clear bo 8 truy van DOM sau cache 7 lan luc nap, thu tu ghi textContent/raf, nhanh thieu phan tu va diem nem TypeError giu nguyen. Lab flat single-realm (hidden_files/run_20261216_2241_B/lab/lab.js, segment orig/new): parity 8192/8192 0 bad (mat na thieu 128 to hop 7 phan tu x64 seed, chuoi hanh dong toggle/mode/clear/on/off/info); bench ABBA 15 vong mock $ median n20000 1,074x thang 10/15, n50000 1,085x thang 11/15, n200000 1,052x thang 12/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (Spectrogram/RTA UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 21:00 2026-12-16 nhom B (v858): cache $("errBox")/$("stEngine")/$("dotEngine")/$("stFs")/$("stLatency")/$("vGd")/$("btnBypass") -> _errBoxEl/_stEngineEl/_dotEngineEl/_stFsEl/_stLatencyEl/_vGdEl/_btnBypassEl ngay truoc showErr (js/01-engine.js); phan tu tinh index.html, script nap cuoi body, $ la getElementById thuan; showErr/hideErr/initEngine (start/fs x2/ok/err)/updateLatency bo tong 13 truy van DOM moi chu trinh trang thai, thu tu ghi textContent/className/disabled/display, nhanh thieu phan tu va diem nem TypeError giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_2059_B/lab/lab.js, segment orig/new): parity 3584/3584 0 bad ca hai (mat na thieu 128 to hop x 28 fuzz msg/fs/firLen/ready; $ segment 13->7 cache mot lan, production cache 1 lan luc nap roi 0/lan goi); bench ABBA 15 vong mock $ median n20000 5,454/5,278x, n50000 4,879/4,286x, n200000 5,432/5,075x thang 15/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (trang thai engine UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 20:18 2026-12-16 nhom B (v850): cache $("sysInfo")/$("micInfo")/$("micResult") -> _sysInfoEl/_micInfoEl/_micResultEl ngay truoc sysSetInfo, sysStart/micStart dung lai _audioElPlay/_srcKindEl/_trackNameEl (js/01-engine.js); phan tu tinh index.html, script nap cuoi body, $ la getElementById thuan; sysSetInfo/micSetInfo (timer 50ms khi do mic)/micRenderResult moi luot bo 1, sysStart/micStart moi luot bo 3 truy van DOM, thu tu ghi textContent/innerHTML/pause, nhanh thieu phan tu va diem nem TypeError giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_2015_B/lab/lab_orig.js, lab_new.js, 6 ham trich verbatim): parity chuan hoa (bo so lan $) 647/647 giong het ca hai (mat na thieu 64 to hop x micMeasured bien + sys/mic start ok/noaudio/deny/err/none x init x sweep, $ trong cum ->0); bench phan tu plain median setInfoPair n500000 94,442/31,010 -> 20,307/14,452 ms, render n100000 1279,485/534,240 -> 774,423/479,861 ms (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (sys/mic UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 19:54 2026-12-16 nhom B (v846): dung lai cache san co _audioElPlay/_srcKindEl/_trackNameEl/_tCurEl/_seekEl/_tDurEl o 8 diem con sot trong tpPlayElementTrack/tpPlayTrack/tpSeekBuffer/tpCurrentPos (js/01-engine.js); phan tu tinh index.html, script nap cuoi body, $ la getElementById thuan, cache da khoi tao truoc cac ham nay chay; thu tu ghi textContent/innerHTML/value/pause, nhanh thieu phan tu va diem nem TypeError giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_1954_B/lab/lab_orig.js, lab_new.js, 4 ham trich verbatim): parity hash giong het 12800/12800 ca hai (mat na thieu 64 to hop x fuzz tpMode/sourceKind/fileDur/ten track, $ mau 6->0); bench tpCurrentPos mock $ median n500000 4,838->3,748 ms va 6,550->3,404 ms (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (transport UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 19:33 2026-12-16 nhom B (v842): cache $("srcKind")/$("trackName") -> _srcKindEl/_trackNameEl ngay truoc playBuffer, dung lai _audioElPlay o btnDemo/btnSweep/btnPlay/seek (js/01-engine.js); phan tu tinh index.html, script nap cuoi body, $ la getElementById thuan; playBuffer bo 2, moi handler bo 1 truy van DOM/lan, thu tu ghi textContent/innerHTML/pause/currentTime, nhanh thieu phan tu va diem nem TypeError giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_1933_B/lab/lab_orig.js, lab_new.js): parity hash giong het 20000/20000 ca hai (fuzz thieu srcKind/trackName/audioEl x sourceKind/tpMode/fileDur bien NaN/Inf/-5 x chuoi playBuffer+4 handler, $ bench 3->0/lap); bench segment mock $ median n20000 4,542/3,511 -> 2,528/2,555 ms, n50000 14,408/10,972 -> 6,737/7,226 ms (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (transport UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 18:59 2026-12-16 nhom B (v838): cache $("tpInfo")/$("tpABInfo")/$("tpLoop")/$("tpList") -> _tpInfoEl/_tpABInfoEl/_tpLoopEl/_tpListEl ngay truoc tpSetInfo (js/01-engine.js); phan tu tinh index.html, script nap cuoi body, $ la getElementById thuan; tpSetInfo bo 1, tpRenderAB bo 2, tpRenderList bo 1 truy van DOM moi luot, thu tu ghi textContent/className/innerHTML, nhanh thieu phan tu va handler click playlist giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_1900_B/lab/lab.js, doan tpSetInfo..tpRenderList trich verbatim orig/new + tpClampAB/fmtTime that): parity 20000/20000 0 bad ca hai (mat na thieu 16 to hop x fuzz a/b/loop/dur bien NaN/Inf/-0/chuoi/null x 0-3 track x msg bien, $ trong 3 ham 70000->0); bench ABBA 15 vong toan cum mock $ median n20000 1,055/1,089x thang 12-14/15, n50000 1,026/1,093x thang 13-15/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (transport playlist UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 17:55 2026-12-16 nhom B (v830): cache $("btnPlay")/$("tDur")/$("audioEl") -> _btnPlayEl/_tDurEl/_audioElPlay ngay truoc isPlaying/syncPlayBtn (js/01-engine.js); phan tu tinh index.html, script nap cuoi body, $ la getElementById thuan; isPlaying (goi ca moi frame FPS o 05-studio-ui) bo 1 lan truy van DOM duong file-element, syncPlayBtn bo 2-4 lan moi luot, thu tu ghi textContent, nhanh sys/file/buffer/element va diem nem TypeError khi thieu phan tu giu nguyen (btnPlay thieu van nem o dang ky listener ngay sau nhu cu). Lab flat single-realm x2 process (hidden_files/run_20261216_1754_B/lab/lab.js): parity 40000/40000 0 bad ca hai (fuzz sourceKind/tpMode/bufKind/paused/duration/fileDur bien NaN/Inf/-0 + thieu tung phan tu, $ calls 33432->0); bench ABBA 15 vong segment mock $ median sync file-element n50000 1,810/1,543x n200000 1,787/1,559x, isPlaying file 1,568/1,582x thang 14-15/15, sync pink 1,339/0,989x khong on dinh (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (trang thai phat UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 16:55 2026-12-16 nhom B (v818): cache $("tCur")/$("seek")/$("audioEl") -> _tCurEl/_seekEl/_audioElTick ngay truoc setInterval 250ms cap nhat tien do phat (js/01-engine.js); phan tu tinh index.html, script nap cuoi body, $ la getElementById thuan; moi tick bo 2-3 lan truy van DOM, thu tu ghi textContent/value, nhanh buffer/element va diem nem TypeError khi thieu phan tu giu nguyen (seek/audioEl thieu van nem o dang ky listener phia tren nhu cu, tCur thieu van nem trong tick). Lab flat single-realm x2 process (hidden_files/run_20261216_1654_B/lab/lab.js): parity 20000/20000 0 bad ca hai (fuzz sourceKind/tpMode/tpIndex/pos/dur/currentTime/duration bien NaN/Inf/subnormal + thieu tung phan tu, $ calls 20779->0); bench ABBA 15 vong segment mock $ median buffer n50000 1,313/1,317x n200000 1,320/1,330x, element n50000 1,269/1,264x n200000 1,254/1,268x thang 12-15/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (tick UI 250ms ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 16:09 2026-12-16 nhom B (v810): dang ky play/pause tren $("audioEl") va dragover/drop tren $("tpPanel") (js/01-engine.js) moi id doc 2 lan -> _audioElReg/_tpPanelEl doc 1 lan, $ la ham thuan document.getElementById (dong 100), thu tu dang ky/handler giu nguyen, thieu phan tu van nem TypeError tai diem dang ky dau tien nhu cu. Lab flat single-realm x2 process (hidden_files/run_20261216_1609_B/lab/lab.js): parity 40008/40008 0 bad ca hai (co/thieu phan tu + fuzz hien dien, so lan goi $ moi diem 2->1 khi co, 1->1 khi thieu); bench ABBA 15 vong segment mock $ median n20000 1,297/1,357x, n50000 1,279/1,308x thang 15/15 ca hai (mock $ re hon getElementById that nen loi ich that lon hon; dang ky luc nap trang, khong phai duong nong). aeV3 khong doi theo cau truc (dang ky UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 15:26 2026-12-16 nhom B (v802): handler nut wasmBench hoist $("wasmBench")/$("wasmInfo") (getElementById) moi id doc 2 lan -> _wb/_wi2 doc 1 lan (js/01-engine.js), $ la ham thuan document.getElementById, thu tu wasmBenchmark/gan textContent/wasmRefreshPanel giu nguyen, thieu phan tu bo qua, b null + co wasmInfo van nem TypeError nhu cu. Lab flat single-realm x2 process (hidden_files/run_20261216_1524_B/lab/lab.js): parity 20000/20000 0 bad ca hai (fuzz co/khong phan tu x b null/undefined/speedup/jsMs/wasmMs/maxDev/reps/reason bien NaN/Inf/-0/1e308/subnormal/chuoi/null/bool/object, so lan goi $ 72030->40000); bench ABBA 15 vong segment mock $ median n20000 1,085/1,058x, n50000 1,086/1,071x thang 10-14/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (handler UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 14:26 2026-12-16 nhom B (v794): wasmRefreshPanel hoist $("wasmState")/$("wasmInfo") (getElementById) moi cai doc 2 lan -> _ws/_wi doc 1 lan (js/01-engine.js), $ la ham thuan document.getElementById, thu tu doc WASM.enabled/tried/lastCheck/lastBench va chuoi textContent giu nguyen, thieu phan tu/WASM null van nem/bo qua nhu cu. Lab flat single-realm x2 process (hidden_files/run_20261216_1424_B/lab/lab.js): parity 20004/20004 0 bad ca hai (fuzz 20000 enabled/tried/lastCheck/lastBench bien null/NaN/thieu truong/toFixed nem + phan tu co/khong + WASM null); bench ABBA 15 vong segment mock $ median panel day du 1,110/1,023x thang 14/15 va 11/15, panel chua kiem 1,542/1,551x thang 15/15 (mock $ re hon getElementById that nen loi ich that lon hon). Ung vien bac cung luot: updateLatency hoist (firLen-1)/2 (parity 5000/5000 nhung 1,001/0,998x). aeV3 khong doi theo cau truc (wasmRefreshPanel UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 10:08 2026-12-16 nhom B (v749): computeAutoPre 2 Math.pow (mf=20*pow(1000,_mk/960), stepR=pow(1000,1/960)) + sqrt gr -> exp(_mk*ln1000/960) + hang stepR/gr tinh san dung double goc. Lab flat single-realm x2 process (hidden_files/run_20261216_1008_B/lab/lab3.js): parity segment 2009 ca (_mk -2..2000 + NaN/Inf/-0/0,5/1e308) 520 giong tung bit, lech tuong doi toi da 2,72e-15, 0 mismatch phi huu han; bench ABBA 15 vong segment median 1,244/1,291x thang 15/15 ca hai. Ung vien bac cung luot: uxInitCompact panels forEach+some->for (parity 20039/20039 nhung 0,86-1,13x), qaRealFails tien cap phat (parity 20004/20004 nhung 0,65-0,92x). aeV3 khong doi theo cau truc (computeAutoPre ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 09:55 2026-12-16, nhom B - AP DUNG v745): TYPES20/DEFQ20/TYPES31/DEFQ31 khoi tao bang mang literal (nhu TYPES/DEFQ 10 band) thay 2 IIFE vong for push 20+31 phan tu; gia tri/ do dai/ tinh dac giong tung phan tu (lowshelf dau, highshelf cuoi, peaking giua, Q shelf 0.707/peaking 1). Lab flat single-realm x2 process (hidden_files/run_20261216_0954_B/lab/lab.js, lab2.js): parity 102/102 Object.is 0 bad ca hai; bench ABBA segment median 27,599/26,766x (3000 reps, thang 21/21) va 26,337/27,802x (10000 reps, thang 15/15) - chi phi khoi dong mot lan, ghi ro khong phai duong nong. Ung vien bac cung luot: fixtures/coeffs wasmSelfCheck/wasmBenchmark tien cap phat (parity dung nhung median 1,011/1,043x thang 9-10/15, khong on dinh). aeV3 khong doi theo cau truc (khoi tao bang type/Q luc nap trang ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 08:09 2026-12-16 nhom B (v725): lrCopyStore + lrCoeffsFor (js/01-engine.js) tien cap phat out=new Array(store.length) ghi chi so thay []+push (store la mang band that 10/20/31, thu tu doc truong/guard gain 0/rbjCoeffs giu nguyen). Lab flat single-realm x2 process (hidden_files/run_20261216_0807_B/lab/lab2.js): parity 40000/40000 0 bad ca hai (fuzz n0/1/10/20/31/60, freq/gain/q bien NaN/Inf, type la, on bat/tat); bench ABBA 15 vong median lrCoeffs flat10 1,106/1,093x, flat20 1,180/1,179x, flat31 1,099/1,087x, active10 1,031/1,027x, active20 1,043/1,053x, active31 1,050/1,042x, lrCopy10 1,100/1,106x, lrCopy20 1,158/1,178x, lrCopy31 1,148/1,139x thang 9-15/15. Ung vien bac cung luot: bandDbAt hoist bands[i] (1,015-1,042x active, gain0 ~1,0x), micRenderResult hoist rel[i] (1,002/1,010x), wasm processCascade hoist coeffs[b] (1,011-1,049x nhieu). aeV3 khong doi theo cau truc (lrCopyStore/lrCoeffsFor tach kenh L/R-MS ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 07:46 2026-12-16 nhom B (v723): micDbRel (js/01-engine.js) hoist points[i]/points[j] -> _p/_q (doc .db/.f/.db cung thu tu) + tien cap phat out=new Array(points.length) ghi chi so thay push. Lab flat single-realm x2 process (hidden_files/run_20261216_0744_B/lab/lab.js): parity mic 20000/20000 0 bad ca hai (fuzz n0/1/5/17/31/100, f/db bien NaN/Inf/null/chuoi); bench ABBA 15 vong toan ham median mic17 1,316/1,299x, mic100 1,394/1,372x thang 15/15. Ung vien bac cung luot: qaCollectStageRows map.forEach->for (parity 3000/3000, 0,999/0,999x), qaDrawPhaseGd d.freqs.forEach->for (parity 20000/20000, 0,552/0,524x cham hon). aeV3 khong doi theo cau truc (micDbRel chuan hoa diem do mic ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 06:22 2026-12-16 nhom B (v713): hwTypeCode (js/01-engine.js) them kiem t==="peaking" return 0 o dau - peaking la loai band pho bien nhat trong app (chi peaking/lowshelf/highshelf co trong app) truoc day roi qua ca 6 phep so sanh moi ve 0. Lab flat single-realm x2 process (hidden_files/run_20261216_0620_B/lab/lab.js, ham cu trich verbatim): parity 60030/60030 0 bad ca hai (fuzz 60000 loai hop le/la/bien null/undefined/NaN/Symbol/BigInt/String-object); bench ABBA 15 vong median peaking-heavy (70% peaking) 2,259/2,327x thang 15/15, shelfMix peaking/lowshelf/highshelf 1,257/1,322x thang 15/15 (uniform7 gom lowpass/highpass/notch/bandpass khong co trong app 0,974/0,984x, unknown 0,776/0,835x - ghi ro). Ung vien bac cung luot: switch thay if-chain ~0,99-1,01x moi mix. aeV3 khong doi theo cau truc (hwTypeCode chi dung khi dong khung gui phan cung hwBuildFrame, ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 04:56 2026-12-16, nhom B - AP DUNG v701): computeAutoPre hoan mf=20*pow(1000,k/960) toi sau vong quet dinh luoi 961 diem, trong vong chi giu chi so dinh _mk (doc tot[k] hai lan khi cap nhat nhu cu, pow khong side-effect nen mf/maxPosDb/maxPosFreq/autoPreDb giong tung bit, khong cap nhat nao thi mf=0 nhu cu). Lab flat single-realm x2 process (hidden_files/run_20261216_0451_B/lab/lab.js, ham that trich verbatim): parity 3206/3206 0 bad ca hai (fuzz 3000 luoi + fixture NaN/Inf/-0/thua lo/getter/null/chuoi, totalDbAt nem/dinh golden, extraHeadDb bien); bench ABBA 15 vong toan ham median peak545 1,838/1,806x, inc 2,129/2,161x thang 15/15, peak100 1,153/1,268x, flat 0,994/1,009x va rnd 1,007/1,020x trung tinh. aeV3 khong doi theo cau truc (computeAutoPre ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 02:14 2026-12-16, nhom B - AP DUNG v683): tpGuessFormat ten dai >16 ky tu chi ha chu phan duoi sau dau cham cuoi thay vi toLowerCase toan bo ten file (ten ngan giu duong ha chu toan bo cu ke ca chi so dau cham sau khi ha chu, mime truthy non-string van tinh eager dung thu tu name->mime, ha chu khong tao/xoa dau cham nen duoi tuong duong). Lab flat single-realm x2 process (hidden_files/run_20261216_0210_B/lab/lab.js): parity 60133/60133 0 bad ca hai (fuzz 60000 ten bang chu unicode İ/ı/ſ/K/Σ/fullwidth/combining/NUL + duoi WAV/Flac/MP3/opus/xyz, bien null/undefined/NaN/bool/mang/object toString/String object/Symbol/BigInt, mime bien); bench ABBA 15 vong toan ham median typical 1,268/1,228x, long60 1,488/1,523x thang 13-15/15, unknown-mime 1,016/1,022x, short 0,978/0,988x trung tinh (ten track that thuong >16 ky tu). aeV3 khong doi theo cau truc (doan dinh dang track ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 01:52 2026-12-16, nhom B - AP DUNG v679): fmtDb bo parseFloat vo dieu kien khi v da la number (parseFloat(number) = number tung bit ke ca NaN/Inf/-0/subnormal; non-number giu duong parseFloat cu ke ca Symbol/BigInt nem cung loai, null van ra -inf nhu cu). Moi caller that truyen number (gain/totalDbAt/appliedPreDb/dynMeter). Lab flat single-realm x2 process (hidden_files/run_20261216_0147_B/lab/lab.js): parity 88833/88833 0 bad ca hai (fuzz 60000 so + chuoi so/xyz, bien null/undefined/bool/mang/object/Number/String object/Symbol/BigInt/1e21/subnormal, d 0/1/2/3/5/null); bench ABBA 15 vong toan ham median num 1,049/1,045x thang 14/15, num1 1,021/1,015x, mix so/null 1,014x, chuoi 0,948x (khong xay ra o caller that). aeV3 khong doi theo cau truc (fmtDb dinh dang UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 00:45 2026-12-16, nhom B - AP DUNG v667): tpGuessFormat bo String(mime||"").toLowerCase() vo dieu kien + indexOf(".")+lastIndexOf(".") -> lastIndexOf don va chi ha chu mime khi duoi file khong khop (mime chuoi/null/undefined khong side-effect nen luoi an toan; mime truthy non-string van tinh eager dung thu tu name->mime nhu cu, ke ca toString nem loi). Lab flat single-realm x2 process (hidden_files/run_20261216_0043_B/lab/lab.js): parity 3022/3022 0 bad ca hai (fuzz 3000 name/mime bien null/undefined/NaN/Inf/bool/mang, fixture toString dem thu tu + nem loi, Symbol/BigInt/String object); bench ABBA 15 vong toan ham median real 1,323/1,341x, long60 1,474/1,473x, unknown 1,283/1,289x, mimeOnly 1,049/1,030x thang 11-15/15. aeV3 khong doi theo cau truc (doan dinh dang track ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 00:26 2026-12-16, nhom B - AP DUNG v663): escape "<" ten track tpPlayTrack String(t.name).replace(/</g,"&lt;") -> indexOf("<") shortcut tra thang chuoi khi khong co "<" (ten file that khong chua "<"), co "<" giu duong replace cu, thu tu doc t.name -> t.size -> t.format va chuoi innerHTML giong tung ky tu. Lab flat single-realm x2 process (hidden_files/run_20261216_0024_B/lab/lab.js): parity 3007/3007 0 bad ca hai (fuzz 3000 name/size/format bien null/undefined/NaN/Inf/-0/1e308/subnormal/chuoi/bool/mang/object toString/surrogate/NUL, getter order name->size->format + getter nem, Symbol/BigInt nem cung loai); bench ABBA 15 vong segment median ten that 1,402/1,303x, long60 1,421/1,409x, empty 1,441/1,509x thang 12-15/15, co "<" 0,941/1,050x trung tinh. Ung vien bac cung luot: tpGuessFormat indexOf+lastIndexOf -> lastIndexOf don (pilot 1,085/1,123x, toLowerCase chi phoi). aeV3 khong doi theo cau truc (render ten track UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 23:01 2026-12-15, nhom B - AP DUNG v647): micRenderResult bo mang parts + push + join(" \u00b7 ") -> cong chuoi truc tiep parts="", dau phan cach chi khi parts khong rong (moi doan deu chua ": " + " dB" nen khong rong sau doan dau), bo cap phat mang + join moi lan render ket qua mic; thu tu doc rel[i].rel/f, toFixed va doc micMeasured/micTargets.length giu nguyen, doan nem loi khong doi parts nhu push. Lab flat single-realm x2 process (hidden_files/run_20261215_2300_B/lab/lab.js): parity 3008/3008 0 bad ca hai (fixture that 31 diem, fuzz 3000 n0/1/2/3/5/10/20/31/60 thua lo, bien NaN/Inf/-0/1e308/subnormal/chuoi/null/undefined/bool/object/array, rel null bo qua, getter f/rel/length nem); bench ABBA 15 vong segment median n5 1,384/1,340x, n10 1,263/1,202x, n31 1,215/1,201x, n60 1,245/1,203x thang 13-15/15. aeV3 khong doi theo cau truc (micRenderResult UI mic ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 19:10 2026-12-15, nhom B - AP DUNG v615): bands khoi dong bo FREQS.map(closure) dung 10 band -> IIFE vong for tien cap phat snapshot do dai khi mang that (lo thua bo qua nhu map, chi kiem `in` khi undefined, undefined tuong minh van tao band nhu cu, thu tu doc TYPES/DEFQ va truong freq/type/gain/q/on giu nguyen, non-array giu duong map cu ke ca throw/custom). Lab flat single-realm x2 process (hidden_files/run_20261215_1906_B/lab/lab.js): parity 3012/3012 0 bad ca hai (fixture that 10 band, fuzz 3000 thua lo, bien NaN/Inf/-0/1e308/subnormal/chuoi/null/undefined/bool/object, TYPES/DEFQ ngan, non-array/custom map/throw, getter nem); bench ABBA 15 vong segment median n10 1,236/1,438x, n20 1,328/1,304x, n31 1,306/1,313x, n60 1,300/1,288x thang 11-15/15. aeV3 khong doi theo cau truc (dung bands luc khoi dong ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 18:37 2026-12-15, nhom B - AP DUNG v612): BAND_STORE bo 2 diem FREQS20.map/FREQS31.map(closure) dung band 20/31 -> IIFE vong for tien cap phat snapshot do dai khi mang that (lo thua bo qua nhu map, chi kiem `in` khi undefined, undefined tuong minh van tao band nhu cu, thu tu doc TYPES/DEFQ va truong freq/type/gain/q/on giu nguyen, non-array giu duong map cu ke ca throw/custom). Lab flat single-realm x2 process (hidden_files/run_20261215_1835_B/lab/lab.js): parity 3021/3021 0 bad ca hai (fixture that 20+31, fuzz 3000 thua lo, bien NaN/Inf/-0/1e308/subnormal/chuoi/null/undefined/bool/object, non-array/custom map/throw, getter nem); bench ABBA 15 vong segment median n20+n31 1,389/1,367x thang 15/15. aeV3 khong doi theo cau truc (dung BAND_STORE luc khoi dong ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 16:17 2026-12-15, nhom B - AP DUNG v588): micCaptureUpTo bo micMeasured.sort(closure) khi mang da sap tang (quet guard kiem tra cap ke: entry object, f number, khong NaN, khong giam; bat ky lech nao giu native sort cu) - micMeasured chi chua muc {f,db} f huu han tang dan theo micTargets nen duong that luon da sap. Lab flat single-realm x2 process (hidden_files/run_20261215_1615_B/lab/lab.js): parity 3.067/3.067 0 bad ca hai (fixture micTargets n0..31 sap/dao, fuzz 3.000 n0/1/2/3/5/10/20/31/60 thua lo, bien NaN/Inf/-0/1e308/subnormal/chuoi/null/undefined/bool/object, trung f stable); bench ABBA 15 vong segment median sorted31 2,785/2,935x, sorted10 2,927/2,977x thang 15/15, rev31 1,004/1,020x, rand31 0,958/0,993x (giu native sort). aeV3 khong doi theo cau truc (micCaptureUpTo ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 15:33 2026-12-15, nhom B - AP DUNG v580): bands20 wasmDspSelfCheck bo FREQS20.map(closure) -> vong for tien cap phat khi mang that (lo thua bo qua nhu map, chi kiem `in` khi undefined, thu tu doc TYPES20/DEFQ20 va cong thuc gain giu nguyen, non-array giu duong map cu ke ca throw). Lab flat single-realm x2 process (hidden_files/run_20261215_1531_B/lab/lab.js): parity 3.011/3.011 0 bad ca hai (fixture 20 band that, fuzz 3.000 n0/1/2/5/10/20/31/60 thua lo, bien NaN/Inf/-0/1e308/subnormal/chuoi/null/undefined/bool/object, TYPES/DEFQ lech do dai, non-array/custom map/throw, getter order); bench ABBA 15 vong segment n20 median 1,348/1,346x. aeV3 khong doi theo cau truc (fixture tu kiem WASM ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vòng tự động 10:24 2026-12-15, nhóm B — ÁP DỤNG v525): dựng _specRowBins trong specDraw (nhánh Spectrogram, khi H/fs/fftSize đổi) 20*Math.pow(1000,1-_ry/H) -> 20*Math.exp((1-_ry/H)*6.907755278982137) (ln1000). Lab flat single-realm x2 process (hidden_files/run_20261215_1024_B/lab/lab3.js; lab.js ứng viên hằng số pow(2,±1/48) specBandDb/specBandRanges bị loại: toàn hàm lạnh median ~0,99-1,00x, segment 1,002x — V8 gấp hằng số): parity 8.446 hàng (H 1..4320) 3.549 giống từng bit, lệch tương đối tối đa 8,81e-16, 0 bad; chỉ số bin sau Math.round+kẹp giống hệt 197.760/197.760 (H x fs 22050-192000 x fft 256-32768); bench ABBA 15 vòng segment dựng hàng x2 process median H260 1,032/1,043x, H1080 1,033/1,027x, thắng 12-15/15. aeV3 không đổi theo cấu trúc (specDraw ngoài đường aeSolve ≤10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM. */
/* (vòng tự động 06:57 2026-12-15, nhóm B — ÁP DỤNG v496): makeSweepBuffer bỏ biến f chết + 2 Math.pow/log mỗi mẫu -> exp(k*ln(f1/f0)) với hệ số pha hoist, kênh 2 sao chép kênh 1 bằng d.set (hai kênh vốn giống hệt). Lab flat single-realm x2 process (hidden_files/run_20261215_0655_B/lab/lab2.js): parity 6.562.400 mẫu (fs 8k-192k, 2 kênh) 6.559.788 giống từng bit, lệch tối đa 2,98e-8 (Float32 ~1 ulp), 0 mismatch phi hữu hạn; bench ABBA 15 vòng toàn hàm fs48000 median 2,156/2,081x thắng 15/15 cả hai. aeV3 không đổi theo cấu trúc (makeSweepBuffer ngoài đường aeSolve ≤10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM. */
/* (vòng tự động 06:37 2026-12-15, nhóm B — ÁP DỤNG v492): testSignal wasmDspSelfCheck 3 sine (100/1000/5000 Hz) x4096 mẫu -> quay truy hồi 3 cặp (s,c) neo lại sin/cos gốc mỗi 1024 mẫu khi fs hữu hạn >=1000, ngoài guard giữ vòng gốc từng bit. Lab flat single-realm x2 process (hidden_files/run_20261215_0633_B/lab/lab.js): parity 238 ca/886.788 mẫu (14 fs sản xuất 1k-384k + fuzz 200 fs + N biên + fs biên NaN/±Inf/0/âm/subnormal/null/chuỗi) lệch tối đa 2,53e-12, 0 mismatch phi hữu hạn; bench ABBA 15 vòng toàn testSignal median fs44100 1,532/1,575x, fs48000 1,508/1,563x, fs96000 1,575/1,615x thắng 15/15 cả hai. aeV3 không đổi theo cấu trúc (wasmDspSelfCheck ngoài đường aeSolve ≤10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM. */
/* (vòng tự động 06:05 2026-12-15, nhóm B — ÁP DỤNG v488): vòng resp1k wasmDspSelfCheck 4096x(cos+sin) -> quay truy hồi bước -2π*1000/fs khi fs hữu hạn >=1000, ngoài guard giữ vòng gốc từng bit. Lab flat single-realm x2 process (hidden_files/run_20261215_0603_B/lab/lab.js): parity 1.080 ca (27 fs gồm biên NaN/±Inf/0/âm/subnormal/null/chuỗi + h NaN/Inf) 681 giống từng bit, lệch tối đa 1,30e-11 dB (ngưỡng resp1k ±0,001 dB), 0 mismatch phi hữu hạn; bench ABBA 15 vòng segment 4096 median 25,0x/18,4x thắng 15/15 cả hai (máy nhiễu, tỉ lệ bảo thủ >12x). aeV3 không đổi theo cấu trúc (wasmDspSelfCheck ngoài đường aeSolve ≤10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM. */
/* (vòng tự động 04:10 2026-12-15, nhóm B — ÁP DỤNG v468): micSweepFreq f0*Math.pow(f1/f0,t/dur) -> f0*Math.exp((t/dur)*Math.log(f1/f0)), guard e=t/dur không >0 trả f0 (pow(x,0)=1 kể cả ratio tràn Inf/underflow), endpoint t>=dur trả f1 exact khi ratio hữu hạn (giữ self-check ===20000; ratio tràn Inf giữ exp->Inf như cũ). Lab flat single-realm x2 process (hidden_files/run_20261215_0407_B/lab/lab.js): parity 540.323 ca (biên 20^4 tổ hợp + lưới sweep + fuzz 400.000) 315.528 giống từng bit, lệch tương đối tối đa 6,23e-14 ở miền cực đoan (lưới sweep thật 20-20000 Hz lệch tối đa 1,46e-11 Hz, tương đối 8,73e-16), 0 mismatch phi hữu hạn, 5/5 exact self-check; bench ABBA 15 vòng segment 481 điểm sweep median 1,116x/1,111x thắng 15/15 cả hai. aeV3 không đổi theo cấu trúc (micSweepFreq ngoài đường aeSolve ≤10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM. */
/* (vòng tự động 02:44 2026-12-15, nhóm B — ÁP DỤNG v456): pushConfig preampLin 2 điểm Math.pow(10,±appliedPreDb()/20) -> Math.exp(±appliedPreDb()*0.11512925464970229) (ln10/20). Lab flat single-realm x2 process (hidden_files/run_20261215_0241_B/lab/lab.js): parity 450.028 ca (208.951 giống từng bit, lệch tương đối tối đa 8,61e-14 ở miền cực đoan ±4000 dB, lệch tối đa 9,09e-13 dB, 0 mismatch phi hữu hạn gồm 0/-0/NaN/±Inf/1e308/subnormal/null/undefined/chuỗi/true, solo bật/tắt); bench ABBA 15 vòng segment lưới 481 giá trị preamp median 1,693x/1,719x thắng 15/15 cả hai. aeV3 không đổi theo cấu trúc (pushConfig ngoài đường aeSolve ≤10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM. */
/* (vòng tự động 01:28 2026-12-15, nhóm B — ÁP DỤNG v444): 3 điểm log10 còn lại ngoài vòng RTA trong js/01-engine.js: resp1kDb + micRmsDb 20*Math.log10(x) -> 8.685889638065035*Math.log(x) (20/ln10), specBandDb return 10*Math.log10(sum/n) -> 4.342944819032518*Math.log(sum/n) (10/ln10); kẹp/guard giữ nguyên, vòng RTA specDraw (đã bác 2026-11-09) không đụng. Lab flat single-realm x2 process (hidden_files/run_20261215_0128_B/lab/lab.js): parity 1.560.051 ca (461.761 giống từng bit, lệch tối đa 1,82e-12 dB ở cực trị, 0 mismatch phi hữu hạn gồm 0/-0/NaN/±Inf/1e308/subnormal/âm/null/undefined/chuỗi + fuzz 400.000); bench ABBA 15 vòng segment lưới 481 (3 biểu thức) median 1,344x/1,331x thắng 15/15 cả hai. aeV3 không đổi theo cấu trúc (resp1k/mic/spec ngoài đường aeSolve ≤10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM. */
/* (vòng tự động 00:40 2026-12-15, nhóm B — ÁP DỤNG v432): WORKLET_SRC nhúng dyn lvl + grDb 20*Math.log10(x) -> 8.685889638065035*Math.log(x) (20/ln10). Lab flat single-realm x2 process (hidden_files/run_20261215_0040_B/lab/lab.js): parity 500.012 ca (40.234 giống từng bit, lệch tối đa 9,09e-13 dB, 0 mismatch phi hữu hạn gồm 0/-0/NaN/±Inf/1e308/subnormal/âm + fuzz 500.000); bench ABBA 15 vòng segment 31 band dyn + grDb median 1,443x/1,467x thắng 15/15 cả hai. aeV3 không đổi theo cấu trúc (worklet ngoài đường aeSolve ≤10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM. */
/* (vòng tự động 00:28 2026-12-15, nhóm B — ÁP DỤNG v428): rbjW nhúng trong WORKLET_SRC (đường Blob fallback) A=Math.pow(10,gainDb/40) -> Math.exp(gainDb*0.05756462732485115) (ln10/40), đồng bộ js/worklet.js v424. Lab flat single-realm x2 process (hidden_files/run_20261215_0028_B/lab/lab.js): parity 1.000.720 hệ số (200.000 cấu hình peaking/lowshelf/highshelf, gain -30..30, Q 0,1..30, fs 44100/48000/96000/192000 + biên), 714.125 giống từng bit, lệch tương đối tối đa 4,59e-13, 0 mismatch phi hữu hạn; bench ABBA 15 vòng toàn hàm median 1,072x/1,065x thắng 14/15 và 15/15. aeV3 không đổi theo cấu trúc (rbjW ngoài đường aeSolve ≤10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM. */
/* (vòng tự động 23:50 2026-12-14, nhóm B — ÁP DỤNG v416): specBandDb vòng bin Math.pow(10,freqData[i]/10) -> Math.exp(freqData[i]*0.23025850929940458) (ln10/10, cùng hằng số specPowLut v408). Lab flat single-realm x2 process (hidden_files/run_20261214_2350_B/lab/lab.js): parity 800.013 ca 67.997 giống từng bit, lệch tương đối tối đa 1,36e-14, hạ nguồn 10log10(sum/n) lệch tối đa 2,84e-14 dB, 0 mismatch phi hữu hạn; bench ABBA 15 vòng 1024 bin median 1,636x/1,317x thắng 15/15 và 14/15. aeV3 không đổi theo cấu trúc (specBandDb ngoài đường aeSolve ≤10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM. */
/* Web AutoEQ split module: 01-engine.js (nguon: khoi script L1422 cua ban 1 file) */
/* (vòng tự động 23:24 2026-12-14, nhóm B — ÁP DỤNG v408): specPowLut dựng lạnh 4001 mục Math.pow(10,(-120+i*0.05)/10) -> Math.exp((-120+i*0.05)*0.23025850929940458) (ln10/10). Lab flat single-realm x2 process (hidden_files/run_20261214_2324_B/lab/lab2.js): parity 4001 mục 383 giống từng bit, lệch tương đối tối đa 5,15e-15 (LUT lượng tử 0,05 dB nên không đáng kể), fuzz 400.000 lệch tối đa 5,36e-15, 0 phi hữu hạn; bench ABBA 15 vòng dựng lạnh median 1,430/1,361x thắng 15/15 và 14/15. Ứng viên specBandRanges pow hằng số cùng lượt bác (parity giống từng bit nhưng 1,009/0,969x). Đường cache-hit không đổi; aeV3 không đổi theo cấu trúc (specPowLut ngoài đường aeSolve ≤10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM. */
/* (vòng tự động 23:10 2026-12-14, nhóm B — ÁP DỤNG v404): specBandCenters dựng lạnh 239 tâm RTA 1/24-octave 1000*Math.pow(2,k/24) -> 1000*Math.exp(k*ln2/24). Lab flat single-realm x3 process (hidden_files/run_20261214_2310_B/lab/lab.js): parity 239/239 tâm (98 giống từng bit, lệch tương đối tối đa 7,43e-16, tối đa 1,46e-11 Hz, biên lọc 20-20000 Hz không đổi) + fuzz 200.000 lệch tương đối tối đa 1,11e-14, 0 mismatch phi hữu hạn; bench ABBA 15 vòng dựng lạnh median 1,495/1,504/1,503x thắng 15/15 cả ba. Đường cache-hit không đổi; aeV3 không đổi theo cấu trúc (specBandCenters ngoài đường aeSolve ≤10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM. */
/* (vòng tự động 22:58 2026-12-14, nhóm B — ÁP DỤNG v400): tần số fixture wasmSelfCheck/wasmBenchmark 31*Math.pow(2,i/3) -> 31*Math.exp(i*ln2/3). Lab flat single-realm x2 process (hidden_files/run_20261214_2258_B/lab/lab.js): parity 400.037 ca (20 fixture thật 7 giống từng bit, lệch tương đối tối đa 5,46e-16; biên + fuzz 400.000 lệch tối đa 4,27e-15), 0 mismatch phi hữu hạn; bench ABBA 15 vòng dựng 20 freq median 1,470/1,509x thắng 12/15 và 14/15. aeV3 không đổi theo cấu trúc (fixture tự kiểm ngoài đường aeSolve ≤10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM. */
/* (vòng tự động 21:24, nhóm B — ÁP DỤNG v388): dựng GRID_FREQ_CACHE trong gridTotalDb (cả 2 chỗ fallback + psycho) 20*Math.pow(1000,k/N) -> 20*Math.exp(k*ln1000/N), hệ số tính một lần; N=0 giữ NaN (0*Inf). Lab flat single-realm x2 process: parity 14.801 điểm (N 0..10000) 4.621 giống từng bit, lệch tương đối tối đa 1,62e-15, 0 mismatch phi hữu hạn; bench ABBA 15 vòng dựng cache lạnh median N240 1,429/1,413x, N880 1,489/1,503x, N960 1,483/1,536x. Đường cache-hit không đổi; aeV3 không đổi theo cấu trúc (gần nhất 468/482 ms ngày 2026-11-11). */
/* (vòng tự động 19:57, nhóm B — ÁP DỤNG v383): fft() tách giai đoạn len=16 (8 twiddle truy hồi gốc, giống từng bit), parity 200.396/200.396, paired median 1,013–1,032x n256–32768. Chi tiết tại fft(). */
/* (vòng tự động 17:40, nhóm B — ÁP DỤNG v368): wasmDspJsCascade trích hệ số ra Float64Array phẳng (guard typeof number, fallback vòng gốc), parity 148.114/148.114 giống từng bit, bench median 2,37–3,81× thắng 15/15 (2 process). Chi tiết tại wasmDspJsCascade(). */
/* (vòng tự động 16:36, nhóm B — ÁP DỤNG v360): fft() tách giai đoạn len=2 (w=(1,0), vR=_rb-_ib*0/vI=_rb*0+_ib giống từng bit kể cả -0/NaN/±Inf) + unroll x4 vòng chuẩn hoá IFFT; parity 1.098.800/1.098.800, bench paired median 1,021-1,065x n1024-8192. Chi tiết tại fft(). */
/* (vòng tự động 10:57, nhóm D — ÁP DỤNG v334): làm phẳng lists bin→band RTA thành flat Int32Array + starts Int32Array(nbins+1) trong specBinBands (giữ lists cho tương thích) + biên lo/hi bỏ đuôi bin rỗng; vòng bin RTA của specDraw đọc flat[starts[j]..starts[j+1]) thay mảng-của-mảng lists[j], thứ tự cộng dồn bin tăng dần/band giữ nguyên nên sums/cnts giống từng bit. Lab Node hàm thật trích verbatim flat single-realm, mock canvas/analyser, 3 cặp process old/new: parity hash fillRect+fillStyle giống hệt 3485c2c3 (90 khung, 5 combo fft/fs × 6 fixture gồm NaN/±Inf/-200/+50, 21.600 rect, 1.325 cặp bin-band); bench khung RTA fixture nhạc median 15 vòng ×10.000 khung: old 0,02936/0,02913/0,02909 → new 0,02851/0,02838/0,02847 ms/khung (1,030/1,026/1,022×). Giới hạn: mock canvas no-op, lợi ích thực nhỏ hơn vì lệnh canvas thật chiếm phần lớn khung. aeV3 không đổi theo cấu trúc. */
/* (vòng tự động 10:45, nhóm B — ÁP DỤNG v332): rbjCoeffs A=10^(gainDb/40) tính bằng Math.exp(gainDb*ln(10)/40) thay Math.pow(10,gainDb/40) ở cả 2 nhánh peaking/shelf — gainDb đã kẹp ±30 dB trước đó nên đối số exp bị chặn ±1,727, không tràn; lab Node hàm thật trích verbatim flat single-realm: parity 82.284 ca (fuzz 60.000 × 8 họ + cực đoan NaN/±Inf/1e308/subnormal/slopeS) lệch hệ số tối đa 7,1e-14, 73.553 giống từng bit, 0 lệch NaN; bench ABBA 15 vòng ×2 process toàn hàm peaking/shelf nhanh 1,215/1,176× thắng 14/15, cả 8 họ 1,061/1,028×. Ứng viên qaPhaseGdData rút gọn đại số cùng lượt chỉ 1,042× cô lập (atan2 chiếm ưu thế), để dành. */
/* (vòng tự động 10:16, nhóm B — ÁP DỤNG v328): wasmBandMagDbArray vòng vá f64 <100 Hz rút gọn đại số nr/ni/dr/di, bỏ cw2/sw2 + 4 phép nhân/điểm, guard isFinite rơi về vòng gốc (cùng mẫu wasmJsArray v316/biquadMagDb v324); parity 944.729 điểm lệch tối đa 1,48e-6 dB, vòng vá cô lập nhanh 1,089–1,092× thắng 15/15 (2 process). */
/* (vòng tự động 09:58, nhóm B — ÁP DỤNG v324): biquadMagDb rút gọn đại số nr/ni/dr/di ((b0-b2)+cw*(b1+2*b2*cw) v.v.), bỏ cw2/sw2 + 4 phép nhân/lần gọi, không guard (guard làm mất inline, chậm 0,79–0,84× trong lab; hệ số rbjCoeffs hữu hạn/bị chặn); parity fuzz 240.000 điểm lệch tối đa 4,3e-6 dB, nhanh 1,05–1,07× (3 process). */
/* (vòng tự động 09:36, nhóm B — ÁP DỤNG v320): buildFirTaps rút gọn đại số nr/ni/dr/di trong vòng bin×band+psycho ((b0-b2)+cw*(b1+2*b2*cw) v.v., tiền tính actBm2/act2B2/act1mA2/act2A2 + psy*), bỏ cw2/sw2 mỗi bin; guard _firFin hệ số không hữu hạn rơi về vòng gốc nguyên vẹn; parity 246/246, lệch taps tối đa 1,2e-10, nhanh g10 ~1,02×/g20+psy ~1,03×/g31 ~1,05× (3 cặp process), flat ~1,00×. */
/* (vòng tự động 09:09, nhóm B — ÁP DỤNG v316): wasmJsArray rút gọn đại số nr/ni/dr/di ((b0-b2)+cw*(b1+2*b2*cw) v.v.), bỏ cw2/sw2 mỗi điểm, guard hệ số hữu hạn rơi về vòng gốc; lệch tối đa 1,7e-8 dB/660.750 điểm, nhanh 1,04–1,10× (3 process). */
/* (vòng tự động 08:46, nhóm B — ÁP DỤNG v312): buildFirTaps re.fill(1) khi không band/psycho hoạt động (lin=1 mọi bin), bỏ vòng 2049 bin; parity giống từng bit, flat 10/31 band nhanh 1,087–1,169× (4 process), control gain+psycho ~1,00×. */
/* (vòng tự động 07:45, nhóm B — ÁP DỤNG v305): totalDbAt hoist _bd=bands[i] + _nB=bands.length và inline đường cache-hit BAND_CC (so === fs/type/freq/gain/q như bandCoeffs, miss rơi về bandCoeffs(i,fs) nguyên vẹn); parity 1216/1216 giống từng bit, nhanh 1,021–1,072× (10/20/31 band + psycho + all-off, 3 process). */
/* (vòng tự động 06:58, nhóm B — ÁP DỤNG v298): wasmComputeArray cache trig-in-memory WASM_TRIG_MEM, bỏ copy f32.set cos/sin khi cùng (N,fs); parity 514/514 giống từng bit, nhanh 1,011–1,026× (20 band N=240/880/960, 3 process). */
/* (vòng tự động 03:38, nhóm B — ÁP DỤNG v273): allCoeffs cache bands.length một lần + tiền cấp phát new Array(_n) + ghi chỉ số thay out.push và đọc bands.length mỗi vòng; cùng thứ tự gọi bandCoeffs(i, fs) nên hệ số giống từng bit. Lab parity 437/437, nhanh 1,11–1,27× mọi workload (10/20/31 band, mixed/off/rỗng) ×2 process. */
/* (vòng tự động 08:47, hướng B — ÁP DỤNG, vá code): vòng vá f64 <100 Hz trong wasmBandMagDbArray tra bảng wasmTrigF64(N, fs) đã cache thay vì Math.pow/cos/sin từng điểm (3 dòng); K, công thức biquad, kẹp, log, fallback giữ nguyên. Lab 02:51 B: lệch tối đa 2,7e-12 dB (≪ ngưỡng tự kiểm 0,05 dB), tăng tốc 1,21–1,53× ổn định 6/6 ô × 2 lần chạy trên EQ 31 band thật. */

"use strict";
/* ================================================================
   Web AutoEQ — DSP Core (Giai đoạn 1)
   Engine: AudioWorkletProcessor tự viết, RBJ cookbook, float64.
   Đồ thị: đáp tuyến giải tích H(e^jw) từ chính các hệ số biquad.
   ================================================================ */
var FREQS  = [31, 62, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
var TYPES  = ["lowshelf","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","highshelf"];
var TYPELBL= { lowshelf:"Low Shelf", peaking:"Peaking", highshelf:"High Shelf", lowpass:"Low Pass", highpass:"High Pass", bandpass:"Band Pass", notch:"Notch", allpass:"All Pass" };
var DEFQ   = [0.707, 1.0, 1.0, 1.0, 1.0, 1.41, 1.0, 1.0, 1.0, 0.707];
var CEIL_DB = -1.0, CEIL_LIN = Math.pow(10, CEIL_DB/20);

var bands = (function(){ if (Array.isArray(FREQS)){ var _n = FREQS.length, _b = new Array(_n); for (var _i = 0; _i < _n; _i++){ var _f = FREQS[_i]; if (_f === undefined && !(_i in FREQS)) continue; _b[_i] = { freq:_f, type:TYPES[_i], gain:0, q:DEFQ[_i], on:true }; } return _b; } return FREQS.map(function(f,i){ return { freq:f, type:TYPES[i], gain:0, q:DEFQ[i], on:true }; }); })();

/* ---------- Chế độ số band PEQ: 10 (mặc định) / 20 / 31 (chuẩn bị P2.1, chưa bật) — Lộ trình v2 · Nhóm 1 · Giai đoạn 1 ----------
   Ba bộ band sống độc lập trong BAND_STORE; biến `bands` trỏ tới bộ đang
   hoạt động, nên mọi đường code đọc `bands` / `bands.length` đều tự theo
   đúng chế độ. Chuyển chế độ chỉ đổi con trỏ + dựng lại dải điều khiển:
   trạng thái của chế độ còn lại được giữ nguyên, preset/slot không bị phá.
   Mặc định khi mở app vẫn là 10 band đúng như trước, để mọi mốc kiểm chứng
   hiện có (đáp tuyến 1 kHz +6.00 dB, pre-amp −7.00 dB, AutoEQ mẫu A…) giữ
   nguyên. Bộ 20 band: tần số log-spaced 31 Hz → 16 kHz (tỉ lệ ~×1.389/bậc),
   band đầu lowshelf, band cuối highshelf, còn lại peaking. */
var FREQS20 = [31, 43, 60, 83, 115, 160, 223, 310, 430, 597, 830, 1150, 1600, 2225, 3090, 4300, 5965, 8290, 11500, 16000];
var TYPES20 = ["lowshelf","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","highshelf"], DEFQ20 = [0.707,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0.707];
/* --- 31band Phase 2 P2.1 — vòng tự động 17:34 nhóm D, 2026-12-06: chuẩn bị nền
   31 node (CHƯA BẬT — setBandCount vẫn chặn 31 tới Phase 3, production chưa
   tới được SET31). FREQS31 dùng đúng tập tần số ISO 1/3-octave của
   GEQ_SETS["31"] (20 Hz–20 kHz, 31 điểm); band đầu lowshelf, band cuối
   highshelf, còn lại peaking; Q shelf 0.707 / peaking 1.0 — cùng quy ước
   với SET10/SET20. bandSet() trả SET31 khi bandCount===31 (chỉ tới được
   qua lab cho tới P3.1); BAND_STORE[31] đủ trường như [10]/[20]. --- */
var FREQS31 = [20, 25, 31.5, 40, 50, 63, 80, 100, 125, 160, 200, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600, 2000, 2500, 3150, 4000, 5000, 6300, 8000, 10000, 12500, 16000, 20000];
var TYPES31 = ["lowshelf","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","peaking","highshelf"], DEFQ31 = [0.707,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0.707];
var SET10 = { freqs:FREQS, types:TYPES, defq:DEFQ };
var SET20 = { freqs:FREQS20, types:TYPES20, defq:DEFQ20 };
var SET31 = { freqs:FREQS31, types:TYPES31, defq:DEFQ31 };
var bandCount = 10;
function bandSet(){ return bandCount === 31 ? SET31 : (bandCount === 20 ? SET20 : SET10); }
var BAND_STORE = { 10: bands, 20: (function(){ if (Array.isArray(FREQS20)){ var _n20 = FREQS20.length, _b20 = new Array(_n20); for (var _i20 = 0; _i20 < _n20; _i20++){ var _f20 = FREQS20[_i20]; if (_f20 === undefined && !(_i20 in FREQS20)) continue; _b20[_i20] = { freq:_f20, type:TYPES20[_i20], gain:0, q:DEFQ20[_i20], on:true }; } return _b20; } return FREQS20.map(function(f,i){ return { freq:f, type:TYPES20[i], gain:0, q:DEFQ20[i], on:true }; }); })(), 31: (function(){ if (Array.isArray(FREQS31)){ var _n31 = FREQS31.length, _b31 = new Array(_n31); for (var _i31 = 0; _i31 < _n31; _i31++){ var _f31 = FREQS31[_i31]; if (_f31 === undefined && !(_i31 in FREQS31)) continue; _b31[_i31] = { freq:_f31, type:TYPES31[_i31], gain:0, q:DEFQ31[_i31], on:true }; } return _b31; } return FREQS31.map(function(f,i){ return { freq:f, type:TYPES31[i], gain:0, q:DEFQ31[i], on:true }; }); })() };
var selBand = 5;
var mode = "iir";              // "iir" | "fir"
var firLen = 1023;
var bypass = false;
var limiterOn = true;
var preMode = "auto";          // "auto" | "manual"
var manualPreDb = 0;
var extraHeadDb = 0;
var autoPreDb = 0, maxPosDb = 0, maxPosFreq = 0;
var displayFs = 48000;         // cập nhật khi AudioContext chạy
var aeSolvedFs = null; /* Pha A/C 2026-11-07: fs ma band hien tai duoc giai theo (null = chua giai); initEngine dung de biet co can giai lai khi rate that khac. */

function $(id){ return document.getElementById(id); }
function fmtDb(v, d){ if (typeof v !== "number") v = parseFloat(v); if(!isFinite(v)) return "−∞"; return (v>0?"+":"") + v.toFixed(d==null?2:d); } /* Pha C 2026-11-05: parseFloat truoc isFinite — isFinite(null)===true keo null xuong toFixed gay crash (lab 1451: notch.depth=null nem TypeError tu syncPsyUI) */
function fmtFreq(f){ f=Math.round(f); return f>=1000 ? (Math.round(f/10)/100)+" kHz" : f+" Hz"; }
/* Số Hz đầy đủ, không viết tắt kHz — dùng trên đầu thẻ band để người dùng
   đọc đúng tần số thật khi nhập tay, tránh nhầm 2.8 kHz với 280 Hz. */
function fmtFreqFull(f){ return Math.round(f)+" Hz"; }
function fmtTime(s){ if(!isFinite(s)||s<0) s=0; var m=Math.floor(s/60), ss=Math.floor(s%60); return m+":"+(ss<10?"0":"")+ss; }

/* ---------------- RBJ Audio EQ Cookbook ----------------
   H(z) = (b0 + b1 z^-1 + b2 z^-2) / (a0 + a1 z^-1 + a2 z^-2)
   Trả về hệ số đã chuẩn hoá theo a0 (a0 = 1).              */
/* --- Mở rộng 2026-11-23 (vòng tự động 20:59, hướng B — BÁC BỎ, KHÔNG vá code, chỉ thêm comment này): Lượt nhóm B (sau A 20:44, BÁC BỎ). File Drive tải về (fileId 1TAhnChBQPRlbsrMUOhq5ZF3tHWHGIvbi, sửa 20:50:14+07, 6.258.525 byte / 25.334 dòng (wc -l), md5 0fb703a1026af4812d440337dd7fa134, version 319) khớp từng byte bản cục bộ (cmp IDENTICAL) — không có thay đổi ngoài; backup pre-B lưu tại ~/workspace/autoeq/backups/2026-11-23_2053_start.html. Ứng viên B duy nhất: memoize rbjCoeffs bằng Map khóa chuỗi type|freq|gain|Q|fs|slopeKey (slope chỉ đưa vào khóa với lowshelf/highshelf hợp lệ, chỉ cache kết quả của input hợp lệ, xóa cache khi >512 mục) — các workload lặp lại cùng đối số (kiểu harmanIe13EvalAt gọi rbjCoeffs 5 lần/điểm với cùng tham số) kỳ vọng bỏ gần như toàn bộ chi phí cos/sin/pow/sqrt. Lab Node trên hàm thật trích verbatim (extract.py + make_rbj_new.py + harness.js + bench_rbj.js trong hidden_files/run_20261123_2053_B/, 2 lần chạy độc lập): parity GIỐNG TỪNG BIT — 237.160/237.160 kiểm tra chính + 620/620 kiểm tra lặp lại/xóa cache (Object.is từng hệ số; gồm 11 type × 11 freq × 7 gain × 5 Q × 7 fs × 8 slopeS, biên NaN/±Infinity/0/-0/1e308/subnormal, type null/số/chuỗi lạ); tốc độ paired-median xen kẽ 15 vòng: workload lặp lại (5 section × 241 điểm) lần 1 3,3785× thắng 15/15, lần 2 3,3129× thắng 15/15 NHƯNG workload đối số duy nhất kiểu solver (20.000 lần gọi, gain/freq biến thiên) lần 1 peaking 0,5668× thắng 0/15, shelf 0,5664× thắng 0/15; lần 2 peaking 0,5564× thắng 1/15, shelf 0,5096× thắng 2/15 — chậm hơn ổn định ~1,8× trên đường trượt cache do nối chuỗi khóa + tra Map đắt hơn chính phép tính RBJ, áp dụng sẽ đe dọa cổng aeV3 (<500 ms cho đường ≤10 band) → BÁC, không vá code. KHÔNG thử lại hướng memoize rbjCoeffs bằng Map khóa chuỗi. (Thử thêm biến thể chuyển mảng hệ số trong buildFirTaps sang Float64Array: parity 4/4 scenario giống từng bit nhưng tốc độ median 0,85–0,92×, cũng không áp.) Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm C. Lab: hidden_files/run_20261123_2053_B/. --- */
var RBJ_ID = { b0:1, b1:0, b2:0, a1:0, a2:0 }; /* vong tu dong 14:20 nhom B: identity dung chung cho 4 nhanh identity cua rbjCoeffs (nhu BAND_ID/QA_ID/PSY_ID), bo cap phat object moi moi lan goi; caller chi doc/postMessage structured-clone, grep toan js khong mutate .b0..a2 tren he so tra ve (chi coeffsSm noi bo worklet) */
function rbjCoeffs(type, freq, gainDb, Q, fs, slopeS){
  if(!bands.length) {}
  /* Pha A/C (2026-11-05): kẹp an toàn theo SOUL §3.3 trước khi tính RBJ.
     Mọi giá trị trong dải hợp lệ (freq 20-20000 Hz, gain ±15 dB thực dùng,
     Q 0.4-10 thực dùng, fs 44100/48000/96000) đi qua kẹp KHÔNG ĐỔI nên
     kết quả từng bit giống bản gốc; chỉ giá trị cực đoan ngoài dải mới
     bị kẹp (freq [10, min(22000, 0.495*fs)], gain [-30, +30], Q [0.1, 30])
     và giá trị không hữu hạn/fs không dương trả identity 0 dB thay vì
     NaN/Infinity lan sang đồ thị, pre-amp và worklet (đường nhập URL
     chia sẻ trước đây chỉ kiểm tra isFinite, không kẹp khoảng). */
  if(!isFinite(freq) || !isFinite(gainDb) || !isFinite(Q) || !isFinite(fs) || fs<=0)
    return RBJ_ID;
  freq = Math.min(Math.min(22000, 0.495*fs), Math.max(10, freq));
  gainDb = Math.max(-30, Math.min(30, gainDb));
  Q = Math.max(0.1, Math.min(30, Q));
  /* CHAIN TASK #2 (2026-11-13, truc A): gain 0 dB thi peaking/lowshelf/highshelf co tu so == mau so (A=1) nen dap ung dung 0 dB chinh xac — tra identity ngay, tranh pow/cos/sin. KHONG ap cho lowpass/highpass/bandpass/notch/allpass (gain khong quyet dinh dap ung). Probe truoc sua: max |mag| = 0 dB tren peaking/shelf, lowpass gain 0 van -42,7 dB @10 kHz. */
  if (gainDb===0 && (type==="peaking" || type==="lowshelf" || type==="highshelf"))
    return RBJ_ID;
  var w0 = 2*Math.PI*freq/fs;
  var cw = Math.cos(w0), sw = Math.sin(w0);
  var alpha = sw/(2*Q);
  var b0,b1,b2,a0,a1,a2;
  if(type==="peaking"){
    var A = Math.exp(gainDb*0.05756462732485115) /* ln(10)/40 */;
    b0=1+alpha*A;  b1=-2*cw;  b2=1-alpha*A;
    a0=1+alpha/A;  a1=-2*cw;  a2=1-alpha/A;
  } else if(type==="lowshelf" || type==="highshelf"){
    var A = Math.exp(gainDb*0.05756462732485115) /* ln(10)/40 */;
    /* NÂNG CẤP KHỐI 4: shelf có thêm độ dốc S (slopeS thuộc [0.25, 2.0]);
       không truyền slopeS thì giữ đúng công thức Q cổ điển như trước. */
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
  } else if(type==="bandpass"){ /* constant 0 dB peak */
    b0=alpha;     b1=0;         b2=-alpha;
    a0=1+alpha;   a1=-2*cw;     a2=1-alpha;
  } else if(type==="notch"){
    b0=1;         b1=-2*cw;     b2=1;
    a0=1+alpha;   a1=-2*cw;     a2=1-alpha;
  } else if(type==="allpass"){
    b0=1-alpha;   b1=-2*cw;     b2=1+alpha;
    a0=1+alpha;   a1=-2*cw;     a2=1-alpha;
  } else { /* loại lạ: identity an toàn */
    return RBJ_ID;
  }
  var oc = { b0:b0/a0, b1:b1/a0, b2:b2/a0, a1:a1/a0, a2:a2/a0 };
  /* a0 suy biến hoặc slopeS cực đoan làm sqrt âm -> hệ số NaN: trả
     identity hữu hạn thay vì để NaN nhiễm cascade. Với đầu vào đã kẹp,
     nhánh này không bao giờ chạm (mọi họ lọc RBJ đều ổn định Jury). */
  if(!isFinite(oc.b0 + oc.b1 + oc.b2 + oc.a1 + oc.a2))
    return RBJ_ID;
  return oc;
}
/* (v244, Radar #648, 18:4x 09/12/2026) — #648 — Hệ số biquad theo fs NỘI BỘ của DSP DAC (không phải fs luồng phát).
   Code ứng viên lab-test; khi GO sẽ vá nguyên văn vào js/01-engine.js ngay sau rbjCoeffs. */
var DAC_INT_FS = { walkplay: 93750, chu2dsp: 48000 }; /* fs nội bộ DSP DAC đo bởi Contour 1.9.5: WalkPlay Micro/Echo-A 93 750 Hz; CHU II DSP (KT Micro) 48 000 Hz */
function dacBiquadCoeffs(type, freq, gainDb, Q, streamFs, dacId){
  var ifs = (dacId && DAC_INT_FS[dacId]) || 0;
  if (!ifs || typeof streamFs !== "number" || !isFinite(streamFs) || streamFs <= 0) return rbjCoeffs(type, freq, gainDb, Q, streamFs);
  return rbjCoeffs(type, freq, gainDb, Q, ifs);
}

/* Cache hệ số theo đúng trạng thái band: trong MỘT lần cập nhật, cùng một bộ
   hệ số được đánh giá ở hàng nghìn tần số (quét pre-amp 241 điểm, các lớp đồ
   thị 881 điểm × nhiều lớp, phase/GD 241 × 13) — trước đây mỗi lần đánh giá
   lại chạy lại RBJ (sin/cos/pow/sqrt) cho cùng một kết quả. Đây từng là nút
   thắt khiến đường cập nhật khi kéo node vượt 16 ms trong môi trường CPU yếu.
   Cache khóa theo (fs, type, freq, gain, q) nên không bao giờ trả hệ số cũ
   khi tham số đã đổi; giá trị số học không thay đổi. */
var BAND_CC = [];
var BAND_ID = { b0:1, b1:0, b2:0, a1:0, a2:0 }; /* vong tu dong 13:12 nhom B: identity dung chung cho band tat/gain0 peaking-shelf trong bandCoeffs (nhu PSY_ID/QA_ID), bo cap phat object moi moi lan goi; caller chi doc/postMessage, khong mutate he so (grep .b0= chi o coeffsSm worklet) */
function bandCoeffs(i, fs){
  var b = bands[i];
  /* (vòng tự động 07:08, hướng B — ÁP DỤNG, vá code): thu hẹp guard gain 0 chỉ còn 3 họ peaking/lowshelf/highshelf — rbjCoeffs đã trả identity cho 3 họ này ở gain 0 (CHAIN TASK #2 2026-11-13) và aeTotalCurve (js/03) cũng chỉ bỏ qua band gain 0 ở 3 họ đó; lowpass/highpass/bandpass/notch/allpass gain 0 có đáp tuyến thật (notch -271 dB @fc, LP -42,7 dB @10 kHz) nên phải đi qua rbjCoeffs. Trước đây guard blanket `b.gain===0` nuốt notch/pass gain 0 do aeRoonTypeSwap sinh (Q2 v224–v227), khiến UI/engine tàng hình band đã swap trong khi solver vẫn tính (lệch tới 42,2 dB, lab ROON0–ROON6 05:24 B). Cùng quy tắc áp cho totalDbAt/bandDbAt/gridTotalDb/buildFirTaps/lrCoeffsFor trong file này; đường peaking/shelf gain 0 giữ nguyên từng bit. Lab: hidden_files/run_20261207_0708_B/lab/. */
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
/* |H(e^jw)|^2 của một biquad — đánh giá giải tích chính xác.
   cos(2w)/sin(2w) suy từ cos(w)/sin(w) bằng hằng đẳng thức góc đôi thay vì
   gọi thêm 2 hàm lượng giác (sai khác ~1e-16, không đổi kết quả đo). */
/* --- Mở rộng 2026-11-09 (vòng tự động 18:22, hướng C): bỏ Math.sqrt trong
   biquadMagDb — 20·log10(√(num/den)) = 10·log10(num/den) đúng trong số thực;
   kẹp tương đương (max(1e-9,mag) ↔ max(1e-18,num/denC), cùng cho −180 dB;
   num=0 vẫn −180 dB như cũ), cùng đẳng thức đã áp cho buildFirTaps vòng 18:07
   và loudRespDbT vòng 18:13. biquadMagDb là đường nóng của totalDbAt/gridTotalDb
   (đồ thị), loudRespDb, geqFit, psV2/psV5 và upSelfCheck4; solver KHÔNG dùng
   hàm này (aeBandCurve đã nội tuyến công thức không sqrt từ trước) nên aeV1/
   aeV2/aeV3 không đổi theo cấu trúc. Lab Node trên hàm thật (lượt 18:17, chạy
   2 lần, kết quả xác định giống hệt): quét 8 họ lọc × 121 tần × 5 gain × 3 Q
   × 3 fs (43.560 ca): lệch tối đa 1,4e-14 dB, 18.571 ca giống từng bit, 0 ca
   > 1e-12; ca biên: identity = 0, num=0 → −180, notch tại fc → −180, den→0
   → +240 dB, peaking ±40 dB, Nyquist/f=0 — đều như cũ (≤ 9,6e-16); NaN vẫn
   NaN; khẳng định QA giữ nguyên: notch ≤ −100 dB (−180), allpass phẳng
   7,5e-14 < 1e-11 dB, LP/HP −3,01 dB tại fc (sai số < 0,05), psV2 notch
   7200 Hz sâu −5,000 dB (lệch 0%), psV5 ĐẠT; solver aeCompute Mẫu A/B/C ×
   harmanOE/harmanIE 10 band + Mẫu A 20 band: gains + RMS sau giống từng bit
   7/7 combo (A 10b 2,1797 → 0,1029 dB, B 0,1361, C 0,1707, 0 vi phạm; aeV2
   null 8011 Hz không bị boost, có warning; aeV3 median xen kẽ ~332 ms cả
   hai, < 500 ms); tốc độ: microbench biquadMagDb 1,096× (median 20 vòng
   xen kẽ, 40.000 lần/vòng), quét lưới 10 band × 881 điểm 1,06–1,07×. Đường
   WASM không đổi (đổi dB inline riêng); tự kiểm WASM dung sai 0,05 dB
   không ảnh hưởng (lệch ≤ 1,4e-14). Ý tưởng lượt kế: hướng A — rà soát
   aeSolveSingle trên tai nghe thực tế trong DB (ý tưởng lượt 14:22/17:54/
   18:10/18:13, chưa làm); hoặc hướng D — đo lại tốc độ dựng đồ thị sau khi
   biquadMagDb nhanh hơn. --- */
function biquadMagDb(c, freq, fs){
  /* (vòng tự động 09:58, nhóm B — ÁP DỤNG v324): rút gọn đại số nr/ni/dr/di — nr=(b0-b2)+cw*(b1+2*b2*cw), ni=-sw*(b1+2*b2*cw) (tương tự mẫu số; cw2=2cw²-1, sw2=2sw·cw), bỏ cw2/sw2 + 4 phép nhân mỗi lần gọi; cùng mẫu đã áp wasmJsArray v316/buildFirTaps v320/aeBandCurve v323. Hệ số thật từ rbjCoeffs luôn hữu hạn/bị chặn (gain kẹp ±30 dB) nên không cần guard — lab: guard isFinite/nhánh fallback làm chậm 0,79–0,84× (mất inline), bản thẳng nhanh 1,05–1,07×; parity fuzz 240.000 điểm lệch tối đa 4,3e-6 dB (gần null notch), identity đúng 0. */
  var w = 2*Math.PI*freq/fs, cw = Math.cos(w), sw = Math.sin(w);
  var _tb = c.b1 + 2*c.b2*cw, _ta = c.a1 + 2*c.a2*cw;
  var nr = (c.b0 - c.b2) + cw*_tb, ni = -(sw*_tb);
  var dr = (1 - c.a2) + cw*_ta, di = -(sw*_ta);
  return 4.342944819032518*Math.log(Math.max(1e-18,(nr*nr+ni*ni)/Math.max(1e-24,(dr*dr+di*di)))); /* (vòng tự động 12:43, hướng B — ÁP DỤNG, vá code): 10*Math.log10(x) -> 4.342944819032518*Math.log(x) (10/ln10, cùng hằng số đã dùng trong wasmJsArray/geqFit/harmanIe13) — Math.log nhanh hơn Math.log10 trên V8; biểu thức kẹp max(1e-18, ...) và max(1e-24, ...) giữ nguyên, thứ tự tính nr/ni/dr/di không đổi. Lab Node trên hàm thật trích verbatim (harness /tmp/lab_biquad.js, 2 lần chạy độc lập): parity 4.590 kiểm tra, 82,61% giống từng bit, lệch tối đa 3,55e-15 dB mức ulp; tốc độ paired-median xen kẽ 15 vòng x 30 rep (lưới 20 band x 881 điểm): lần 1 1,0885x thắng 11/15, lần 2 1,0808x thắng 13/15; chạy lại lần 2 độc lập 1,1425x/1,0830x thắng 11-12/15 — cải thiện ổn định >1 trên mọi workload. biquadMagDb là đường nóng của totalDbAt/gridTotalDb (fallback JS), loudRespDb, geqFit và psV2/psV5; solver aeSolve không dùng hàm này nên aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm C. */
}
/* (vòng tự động 08:24, hướng B): cache fingerprint trạng thái PSY cho psychoCoeffs — psychoCoeffs dựng chuỗi khóa (nối chuỗi + join, ~0,8 µs/lần, đắt hơn cả 1 lần totalDbAt 20 band) mỗi lần gọi, và mọi đường nóng đều trả giá này: totalDbAt (golden-section của computeAutoPre gọi ~82 lần/lượt), gridTotalDb (gọi mỗi frame drawGraph chỉ để refresh PSY_CC.key), vòng psycho của gridTotalDb. psyCoeffsFast so sánh trạng thái PSY hiện hành với snapshot lần gọi psychoCoeffs gần nhất bằng === từng trường (fs, bypassAll, loud.on, từng phần tử loud.cur, notch.on/freq/depth/q — đúng các đầu vào quyết định đầu ra của psychoCoeffs, cùng ngữ nghĩa khóa chuỗi của nó) — nếu khớp tuyệt đối thì khôi phục cặp key/v của PSY_CC từ snapshot và trả lại đúng mảng hệ số đã cache (hàm thuần theo các trường này nên giống từng bit), bỏ qua dựng khóa chuỗi; mọi trường hợp khác rơi về gọi psychoCoeffs gốc nguyên vẹn và chụp snapshot mới SAU khi gọi (psychoCoeffs có thể chuẩn hoá PSY.loud.cur). */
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
  /* Band tắt hoặc gain = 0 ở 3 họ peaking/lowshelf/highshelf: bandCoeffs trả hệ số đồng nhất (identity) và
     biquadMagDb(identity) = 0 dB đúng tuyệt đối, nên bỏ qua không đổi tổng —
     chỉ tránh đánh giá lượng giác thừa trong đường cập nhật. Band gain 0 ở lowpass/highpass/bandpass/notch/allpass
     có đáp tuyến thật nên vẫn tính (vòng tự động 07:08, hướng B). */
  /* (vòng tự động 15:52, hướng B — ÁP DỤNG, vá code): hoist lượng giác ra khỏi vòng band — cw/sw/cw2/sw2 chỉ phụ thuộc (freq, fs) nên tính MỘT lần (lười, ở band hoạt động đầu tiên) rồi dùng lại cho mọi band, thay vì biquadMagDb tính lại cos/sin cho từng band tại cùng 1 tần số; biểu thức nr/ni/dr/di và phép log giữ nguyên từng toán hạng/thứ tự như biquadMagDb nên giống từng bit. Điều kiện bỏ qua band (on && gain!==0) và thứ tự cộng band 0..n-1 giữ nguyên; phần psycho giữ nguyên lời gọi. */
  /* (vòng tự động 17:07, nhóm B — ÁP DỤNG v364): rút gọn đại số nr/ni/dr/di trong totalDbAt (cả vòng band + psycho) — nr=(b0-b2)+cw*(b1+2*b2*cw), ni=-sw*(b1+2*b2*cw) (tương tự mẫu số), bỏ cw2/sw2 + 4 phép nhân/band-section; cùng mẫu biquadMagDb v324/wasmJsArray v316. Hệ số thật từ bandCoeffs/psychoCoeffs luôn hữu hạn/bị chặn nên không cần guard. Lab hàm thật flat single-realm 4 process: parity 18.500 điểm lệch tối đa 5,7e-13 dB, bench ABBA median 1,005–1,050x (10/20/31 band ± psycho). aeV3 không đổi theo cấu trúc (totalDbAt ngoài đường aeSolve). */
  var s=0, cw, sw, _td=false;
  for(var i=0,_nB=bands.length;i<_nB;i++){ var _bd=bands[i]; if(_bd.on && !(_bd.gain===0 && (_bd.type==="peaking" || _bd.type==="lowshelf" || _bd.type==="highshelf"))){ if(!_td){ var w = 2*Math.PI*freq/fs; cw = Math.cos(w); sw = Math.sin(w); _td=true; } var _cc = BAND_CC[i]; var c = (_cc && _cc.fs===fs && _cc.type===_bd.type && _cc.freq===_bd.freq && _cc.gain===_bd.gain && _cc.q===_bd.q) ? _cc.v : bandCoeffs(i,fs); var _tb = c.b1 + 2*c.b2*cw, _ta = c.a1 + 2*c.a2*cw; var nr = (c.b0 - c.b2) + cw*_tb, ni = -(sw*_tb); var dr = (1 - c.a2) + cw*_ta, di = -(sw*_ta); s += 4.342944819032518*Math.log(Math.max(1e-18,(nr*nr+ni*ni)/Math.max(1e-24,(dr*dr+di*di)))); } }
  /* Giai đoạn 3: cộng shelf loudness + notch cá nhân (hàm ở khối Psychoacoustics, nạp sau) */
  if (typeof PSY!=="undefined" && PSY && !PSY.bypassAll && typeof psychoDbAt==="function"){
    /* (vòng tự động 17:27, hướng B — ÁP DỤNG, vá code): inline vòng psycho vào totalDbAt dùng chung lượng giác đã tính — cw/sw/cw2/sw2 chỉ phụ thuộc (freq, fs) nên khi đã tính cho band thì dùng lại cho mọi section psycho, thay vì psychoDbAt tính lại cos/sin cho cùng (freq, fs); tổng psycho tích lũy riêng _ps=0 theo đúng thứ tự section 0..n-1 rồi cộng vào s một lần (s += _ps) nên thứ tự cộng và mọi double giống hệt đường gọi psychoDbAt cũ; điều kiện bỏ qua PSY_ID và biểu thức nr/ni/dr/di + phép log giữ nguyên từng toán hạng như psychoDbAt. */
    var _cs = psyCoeffsFast(fs), _ps = 0, _pi;
    for(_pi=0; _pi<_cs.length; _pi++) if(_cs[_pi] !== PSY_ID){ if(!_td){ var _w2 = 2*Math.PI*freq/fs; cw = Math.cos(_w2); sw = Math.sin(_w2); _td=true; } var _c = _cs[_pi]; var _ptb = _c.b1 + 2*_c.b2*cw, _pta = _c.a1 + 2*_c.a2*cw; var _nr = (_c.b0 - _c.b2) + cw*_ptb, _ni = -(sw*_ptb); var _dr = (1 - _c.a2) + cw*_pta, _di = -(sw*_pta); _ps += 4.342944819032518*Math.log(Math.max(1e-18,(_nr*_nr+_ni*_ni)/Math.max(1e-24,(_dr*_dr+_di*_di)))); }
    s += _ps;
  }
  return s;
}
/* --- Mở rộng 2026-11-23 (vòng tự động 17:27, hướng B — ÁP DỤNG, vá code): Lượt nhóm B (sau A 17:24, ÁP DỤNG). File Drive tải về (fileId 1TAhnChBQPRlbsrMUOhq5ZF3tHWHGIvbi, sửa 17:25:55+07, 6.198.244 byte / 25.224 dòng, md5 c78020308ac4d096562ac9560b3daa52, version 254) khớp từng byte bản cục bộ (cmp IDENTICAL) — không có thay đổi ngoài; backup pre-download/pre-B lưu tại ~/workspace/autoeq/backups/*2026-11-23_1727*. Ứng viên B duy nhất: inline vòng psycho vào totalDbAt dùng chung lượng giác đã tính — cw/sw/cw2/sw2 chỉ phụ thuộc (freq, fs) nên khi đã tính cho band thì dùng lại cho mọi section psycho, thay vì psychoDbAt tính lại cos/sin cho cùng (freq, fs); tổng psycho tích lũy riêng _ps=0 theo đúng thứ tự section 0..n-1 rồi cộng vào s một lần (s += _ps) nên thứ tự cộng và mọi double giống hệt đường gọi psychoDbAt cũ; điều kiện bỏ qua PSY_ID và biểu thức nr/ni/dr/di + phép log giữ nguyên từng toán hạng như psychoDbAt. Lab Node trên hàm thật trích verbatim (extract.py + harness.js trong hidden_files/run_20261123_1727_B/, 2 lần chạy độc lập): parity 11054/11054 GIỐNG TỪNG BIT cả 2 lần (Object.is; gồm 8 cấu hình PSY × 6 bộ band × 23 tần số × 10 fs, cộng PSY undefined/null, band null ném đúng TypeError, thiếu psychoDbAt); tốc độ paired-median xen kẽ 15 vòng: lần 1 W1 totalDbAt (10 band + 7 psycho) 1,0464x (11/15), W2 control psycho-tắt 0,9848x trung tính-nhiễu, W3 0-band+psycho 1,0105x (9/15), W4 bypass 0,9998x trung tính, W5 sanity 1,0385x nhiễu; lần 2 W1 1,0370x (13/15), W2 1,0078x (8/15), W3 1,0176x (10/15), W4 0,9897x trung tính, W5 0,9705x nhiễu — cải thiện ổn định trên đường nóng W1 cả 2 lần, control đúng kỳ vọng. Kiểm chứng lại trên file đã vá (trích totalDbAt từ file mới so với backup pre-B): parity 396/396 GIỐNG TỪNG BIT. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. QA: 20/20 khối script node --check PASS, 55/55 token bảo vệ, 62/62 ID DOM, kết thúc đúng </html>, diff 2 hunk (vá totalDbAt + comment này). Headless Chrome vẫn bị chặn → QA trình duyệt đầy đủ chưa chạy được trong lượt này. Lượt kế: nhóm C. Lab: hidden_files/run_20261123_1727_B/. --- */
/* --- Mở rộng 2026-11-23 (vòng tự động 15:52, hướng B — ÁP DỤNG, vá code): Lượt nhóm B (sau A 15:45, ÁP DỤNG). File Drive tải về (fileId 1TAhnChBQPRlbsrMUOhq5ZF3tHWHGIvbi, sửa 15:49:17+07, 6.179.084 byte / 25.188 dòng, md5 a15a125d18b77816ad56fd03c911a551, version 227) khớp từng byte bản cục bộ — không có thay đổi ngoài; backup pre-download/pre-insert lưu tại ~/workspace/autoeq/backups/*2026-11-23_0851_before.html (giờ UTC của máy ảo) và *2026-11-23_1552_pre-insert.html. Ứng viên B duy nhất: hoist lượng giác ra khỏi vòng band trong totalDbAt — cw/sw/cw2/sw2 chỉ phụ thuộc (freq, fs) nên tính MỘT lần (lười, ở band hoạt động đầu tiên) rồi dùng lại cho mọi band, thay vì biquadMagDb tính lại cos/sin cho từng band tại cùng 1 tần số; biểu thức nr/ni/dr/di và phép log giữ nguyên từng toán hạng/thứ tự như biquadMagDb, điều kiện bỏ qua band (on && gain!==0) và thứ tự cộng band 0..n-1 giữ nguyên nên giống từng bit theo cấu trúc; phần psycho giữ nguyên lời gọi psychoDbAt. Đây là đường nóng của computeAutoPre (golden-section ~43 lần gọi totalDbAt mỗi lần tính pre-amp), hover đồ thị và các readout tần số đơn. Lab Node trên hàm thật trích verbatim (extract.py + harness.js trong hidden_files/run_20261123_1552_B/, 2 lần chạy độc lập): parity 2258/2258 GIỐNG TỪNG BIT cả 2 lần (Object.is; gồm 0/1/10/20 band, lưới 241 điểm, biên 0/±0/NaN/±Infinity/subnormal/1e308, fs 0/âm/NaN/Infinity/8000..192000, psycho bật/tắt, band null ném đúng TypeError, band gain 0/tắt/loại lạ); tốc độ paired-median xen kẽ 15 vòng: lần 1 W1 hover10 1,3489x (15/15), W2 hover20 1,3599x (13/15), W3 golden43 1,3957x (15/15), W4 1band 1,0364x (14/15), W5 alloff 0,9918x trung tính; lần 2 W1 1,3981x (15/15), W2 1,4590x (15/15), W3 1,4144x (15/15), W4 1,0402x (15/15), W5 0,9923x trung tính — cải thiện ổn định trên mọi workload có band hoạt động cả 2 lần. Kiểm chứng lại trên file đã vá (trích totalDbAt từ file mới so với backup pre-insert): parity 4980/4980 GIỐNG TỪNG BIT. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. QA: 21/21 khối script node --check PASS, 61/61 hàm bảo vệ, 62/62 ID DOM, kết thúc đúng </html>, diff 2 hunk (vá totalDbAt + comment này). Headless Chrome vẫn bị chặn (Hatch WebGL) → QA trình duyệt đầy đủ gần nhất vẫn 23:37 ngày 2026-11-11 (55/57 pass, aeV3 468/482 ms < 500 ms). Lượt kế: nhóm C. Lab: hidden_files/run_20261123_1552_B/. --- */
function bandDbAt(i, freq, fs){ return (bands[i].on && !(bands[i].gain===0 && (bands[i].type==="peaking" || bands[i].type==="lowshelf" || bands[i].type==="highshelf"))) ? biquadMagDb(bandCoeffs(i,fs), freq, fs) : 0; } /* (vòng tự động 07:08, hướng B): guard gain 0 chỉ 3 họ peaking/shelf, như bandCoeffs. */

/* ---------------- Cache đáp tuyến trên lưới log cố định ----------------
   Quét pre-amp (241 điểm) và lớp EQ tổng của đồ thị (881 điểm) dùng cùng họ
   lưới f_k = 20·1000^(k/N). Trước đây MỖI lần cập nhật — tức mỗi sự kiện kéo
   node — lại đánh giá lại toàn bộ cascade 10 band + psycho tại mọi điểm
   lưới, dù thường chỉ 1 band thay đổi. Cache này giữ đáp tuyến TỪNG BAND
   trên lưới, khóa theo đúng tham số của band (fs, on, type, freq, gain, q),
   và đáp tuyến psycho khóa theo chữ ký PSY_CC: band không đổi thì dùng lại
   nguyên mảng, band đổi chỉ tính lại N+1 điểm của chính nó. Tổng tại mỗi
   điểm vẫn cộng đúng thứ tự cũ (band 0→9, sau cùng psycho) từ đúng các giá
   trị biquadMagDb/psychoDbAt cũ — kết quả số học không đổi. */
var GRID_TOT = {}; /* N -> { fs, keys:[], arrs:[], psyKey, psyArr, total, dirty } */
var GRID_FREQ_CACHE = {}; /* N -> Float64Array luoi tan so 20*1000^(k/N), bat bien theo N */
var GRID_FREQ_CACHE_N = 0; /* vong tu dong 08:52 2026-12-17 nhom B (v970): bo dem khoa GRID_FREQ_CACHE/GRID_TRIG_CACHE thay Object.keys(...).length moi lan miss (cap phat mang khoa) bang so sanh so nguyen; chi cap nhat tai 3 diem gan/xoa duy nhat trong file nay (gridTrigTable + 2 cho dung luoi gridTotalDb, grep toan js khong con writer nao khac), tang chi khi khoa chua co (===undefined), xoa toan bo thi ve 0 nen gia tri luon bang Object.keys(cache).length tren duong writer that (gia tri luu luon truthy: object bang luong giac / Float64Array). Lab flat single-realm x2 process (hidden_files/run_20261217_0846_B/lab/lab.js): parity 177043/177043 0 bad ca hai (fuzz 6000 chuoi chen khoa trig N|fs + freq N gom lap/reset bien 8/16, so khoa/thu tu/gia tri Object.is + bo dem khop Object.keys sau tung buoc); bench ABBA 15 vong segment kiem+chen median th8 1,317/1,281x, th16 1,227/1,233x thang 15/15 (chi segment kiem tran cache luc miss, toan lan miss con dung mang 241-881 diem nen ti le thuc nho hon). aeV3 khong doi theo cau truc (cache luoi gridTotalDb/gridTrigTable ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
var GRID_TRIG_CACHE = {}; var GRID_TRIG_CACHE_N = 0; /* (N|fs) -> bang luong giac {cw,sw,cw2,sw2} tren luoi GRID_FREQ_CACHE[N], dung chung cho vong psycho trong gridTotalDb */
/* (vòng tự động 15:31, hướng B — ÁP DỤNG, vá code): cache lưới tần số GRID_FREQ_CACHE[N] cho đường fallback JS trong gridTotalDb — trước đây mỗi band tính lại 20*Math.pow(1000,k/N) cho mọi điểm lưới (và psycho lặp lại), nay tính MỘT lần/N rồi lưu Float64Array dùng chung cho mọi band/lần gọi; tần số lưu trữ là đúng double của biểu thức gốc nên biquadMagDb/psychoDbAt nhận đúng giá trị từng bit, tổng đáp tuyến không đổi. Chỉ áp cho fallback JS (WASM tắt/lỗi), đường WASM không đổi; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Lab Node trên hàm thật trích verbatim (verify_grid_patched.js + verify_grid_patched2.js trong hidden_files/run_20261123_1529_B/, 2 lần chạy độc lập): parity 12444/12444 GIỐNG TỪNG BIT (Object.is; N=0,1,7,220,880,960 × fs 44100/48000/96000, band tắt/gain 0, cache hit lần 2) + parity microbench 466452/466452; tốc độ paired-median xen kẽ 31 vòng trên gridTotalDb fallback: lần 1 median 1,1762x thắng 23/31, lần 2 median 1,1826x thắng 25/31; microbench biquadMagDb đơn band median 1,87x thắng 13-14/15. Không chạm solver/WASM/FIR/QA logic. Bộ đếm lab-only vẫn 12. Lượt kế: nhóm C. */
/* ================================================================
   v2 — WASM + SIMD CHO ĐÁP TUYẾN BIQUAD (dùng trong gridTotalDb)
   Kernel WASM (397 byte, nhúng base64 trong chính file này, không file
   ngoài): resp_simd tính độ lớn tuyến tính của MỘT biquad trên lưới tần
   số bằng SIMD f32x4 (4 tần số/lần), đúng công thức của biquadMagDb
   (trừ bước đổi ra dB — JS làm bước đó giống hệt cho cả hai đường).
   cos(w)/sin(w) được tính trước bằng JS và cache theo (N, fs) nên đường
   WASM không lặp lại lượng giác cho từng band như đường JS cũ.
   ĐƯỜNG DỰ PHÒNG BẮT BUỘC: mọi chỗ dùng WASM đều có đường JS (f64)
   tương đương; khi WASM/SIMD không khả dụng, khởi tạo lỗi, hoặc tự kiểm
   không đạt, app tự dùng đường JS và đồ thị vẫn đúng.
   DUNG SAI ĐÃ ĐO (không đoán): đường f32 lệch so với f64 tối đa 0,047 dB
   trên fixture 20 band hỗn hợp (vùng skirt tần thấp, nơi tử/mẫu biquad
   đều ~1e-5 do triệt tiêu — xem báo cáo chạy), 0,0025 dB trên fixture
   giống mẫu thật, 0,00009 dB với band đơn +6 dB; pre-amp từ cực đại lưới
   lệch tối đa 0,00031 dB (hiển thị 2 chữ số thập phân không đổi). Ngưỡng
   tự kiểm là 0,05 dB: vượt ngưỡng thì WASM tắt cho cả phiên, dùng JS.
   Đo hiệu năng trên cùng harness (tính lại toàn bộ lưới 20 band, N=220):
   JS 6,62 ms/lưới, WASM 1,62 ms/lưới, nhanh hơn 4,09× (số Node, trình
   duyệt thật sẽ khác — nút "Đo hiệu năng" trong panel đo lại trên máy bạn).
   Phạm vi: CHỈ đáp tuyến hiển thị + quét pre-amp qua gridTotalDb (solver
   AutoEQ không dùng hàm này nên các mốc solver giữ nguyên tuyệt đối).
   ================================================================ */
var WASM = { enabled: false, tried: false, selfChecked: false, instance: null, mem: null, trig: {}, lastCheck: null, lastBench: null };
var WASM_B64 = "AGFzbQEAAAABCQFgBX9/f39/AAMCAQAFAwEAAQcTAgNtZW0CAAlyZXNwX3NpbWQAAArZAgHWAgMBfxN7AX8gACoCAP0TIQYgAEEEaioCAP0TIQcgAEEIaioCAP0TIQggAEEMaioCAP0TIQkgAEEQaioCAP0TIQpDAACAP/0TIQtDAAAAQP0TIQxDFb6aF/0TIQ1BACEFAkADQCAFIARPDQEgBUEQbCEZIAEgGWr9AAQAIQ4gAiAZav0ABAAhDyAMIA4gDv3mAf3mASAL/eUBIRAgDCAPIA795gH95gEhESAGIAcgDv3mASAIIBD95gH95AH95AEhEiAHIA/95gEgCCAR/eYB/eQB/eEBIRMgCyAJIA795gEgCiAQ/eYB/eQB/eQBIRQgCSAP/eYBIAogEf3mAf3kAf3hASEVIBIgEv3mASATIBP95gH95AEhFiAUIBT95gEgFSAV/eYB/eQBIRcgFyAN/ekBIRcgFiAX/ecB/eMBIRggAyAZaiAY/QsEACAFQQFqIQUMAAsLCw==";
function wasmB64Bytes(){
  var s = WASM_B64, bin = atob(s), out = new Uint8Array(bin.length), i;
  for (i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
/* ================================================================
   WASM DSP CORE f64 — Chặng 3 (2026-10-27, lộ trình 4 chặng)
   Module thật 628 byte (không gõ tay byte: sinh bằng builder wasm_build.js,
   đã validate + đo bit-exact trước khi nhúng), DF2T cascade biquad float64.
   Quy hoạch bộ nhớ (chỉ số Float64Array, 1 trang = 8192 số f64):
     COEFF L: 0..159 (32 band × 5 hệ số b0,b1,b2,a1,a2)
     STATE:   s1L 256..287 · s2L 288..319 · s1R 320..351 · s2R 352..383
     BUF_L:   512..1023 (tối đa 512 mẫu/khối) · BUF_R: 1024..1535
     COEFF R: 1536..1695 (thêm ngoài kế hoạch lộ trình — các offset của lộ
              trình giữ nguyên tuyệt đối; khối R nằm sau BUF_R, không chồng lấn)
   Thứ tự phép toán trong module trùng đúng qaCascade (y = b0*x + s1;
   s1 = b1*x − a1*y + s2; s2 = b2*x − a2*y) nên kết quả bit-identical với
   JS float64 — không dùng lệnh FMA, không làm tròn trung gian.
   Trạng thái DF2T tồn tại xuyên suốt các lần gọi processCascade trên cùng
   một core (đúng ngữ nghĩa streaming); self-check dùng core mới cho mỗi
   phép đo để trạng thái bắt đầu từ 0 như qaCascade.
   Fallback: nếu WebAssembly không khả dụng hoặc module validate lỗi,
   processCascade dùng cascade JS float64 tách kênh (cùng thứ tự phép toán).
   LƯU Ý TÊN: wasmSelfCheck() đã có chủ (kiểm kernel SIMD f32 đáp tuyến,
   hàng wasmV1) nên hàm kiểm nhân f64 này đặt tên wasmDspSelfCheck để
   không ghi đè — tiền lệ đổi tên do va chạm id như p5V6 → p5V8 (Chặng 2).
   Nhân f64 này phục vụ xử lý khối/offline + QA; engine realtime vẫn chạy
   worklet JS (worklet không thể dùng chung instance main-thread).
   ================================================================ */
var WASM_DSP_B64 = "AGFzbQEAAAABBgFgAn9/AAMCAQAFAwEAAQcdAgZtZW1vcnkCABBiaXF1YWRfYmxvY2tfZjY0AAAKuQQBtgQCAn8JfEEAIQICQANAIAIgAE8NAUGAICACQQhsaisDACEEQQAhAwJAA0AgAyABTw0BQQAgA0EFbEEAakEIbGorAwAhBkEAIANBBWxBAWpBCGxqKwMAIQdBACADQQVsQQJqQQhsaisDACEIQQAgA0EFbEEDakEIbGorAwAhCUEAIANBBWxBBGpBCGxqKwMAIQpBgBAgA0EIbGorAwAhC0GAEiADQQhsaisDACEMIAYgBKIgC6AhBSAHIASiIAkgBaKhIAygIQsgCCAEoiAKIAWioSEMQYAQIANBCGxqIAs5AwBBgBIgA0EIbGogDDkDACAFIQQgA0EBaiEDDAALC0GAICACQQhsaiAEOQMAIAJBAWohAgwACwtBACECAkADQCACIABPDQFBgMAAIAJBCGxqKwMAIQRBACEDAkADQCADIAFPDQFBgOAAIANBBWxBAGpBCGxqKwMAIQZBgOAAIANBBWxBAWpBCGxqKwMAIQdBgOAAIANBBWxBAmpBCGxqKwMAIQhBgOAAIANBBWxBA2pBCGxqKwMAIQlBgOAAIANBBWxBBGpBCGxqKwMAIQpBgBQgA0EIbGorAwAhC0GAFiADQQhsaisDACEMIAYgBKIgC6AhBSAHIASiIAkgBaKhIAygIQsgCCAEoiAKIAWioSEMQYAUIANBCGxqIAs5AwBBgBYgA0EIbGogDDkDACAFIQQgA0EBaiEDDAALC0GAwAAgAkEIbGogBDkDACACQQFqIQIMAAsLCw==";
function wasmDspBytes(){
  var s = WASM_DSP_B64, bin = atob(s), out = new Uint8Array(bin.length), i;
  for (i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
var WASM_DSP_BYTES = wasmDspBytes();
var WASM_DSP = { module: null };
function wasmDspJsCascade(xL, xR, coeffsL, coeffsR){
  /* (vòng tự động 17:40, nhóm B — ÁP DỤNG v368): trích hệ số L/R ra 10 Float64Array phẳng trước vòng mẫu khi mọi hệ số là number (guard typeof, lạ rơi về vòng gốc nguyên vẹn) — bỏ 5 tra thuộc tính object/band/mẫu; thứ tự phép DF2T giữ nguyên nên giống từng bit. Lab flat single-realm hàm thật verbatim 2 process: parity 148.114/148.114 Object.is (nB 0..40, N 0..4096, NaN/±Inf/-0/1e308/subnormal, hệ số chuỗi/null/undefined qua fallback); bench ABBA 15 vòng median N4096 nB10 2,409/2,676×, nB20 3,008/3,229×, nB31 3,807/3,161×, N512 nB10 2,373/2,852×, nB31 2,640/3,471×, thắng 15/15 mọi ô. */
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
    function maxDiff(a, b){ var m = 0, i, d; for (i = 0; i < a.length; i++){ d = Math.abs(a[i] - b[i]); if (d > m) m = d; } return m; }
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
  /* (vòng tự động 13:57, hướng B — ÁP DỤNG, vá code): tần số lưới f_k = 20*1000^(min(k,N)/N) tính tăng lượng thay vì padded lần Math.pow — tỉ lệ bước _step = 1000^(1/N) tính MỘT lần rồi nhân dồn f *= _step (cùng kỹ thuật đã áp cho wasmTrigF64 lúc 13:26), tái tính chính xác bằng biểu thức gốc mỗi 64 bước trong vùng k<=N để chặn trôi làm tròn ở mức ulp, và k>=N (vùng đệm padded) gán đúng 20*1000 như biểu thức gốc; f_0 giữ đúng biểu thức gốc nên biên N=0 (0/0 = NaN) giữ nguyên hành vi; biểu thức w = 2*Math.PI*f/fs và mọi phép cos/sin không đổi. Lab Node trên hàm thật trích verbatim (sed + harness.js trong /tmp/lab_1354/, 2 lần chạy độc lập): parity 17.360 phần tử (N ∈ {0,1,2,7,220,240,880,960,2000} × fs ∈ {22050,44100,48000,96000}) 99,91% giống từng bit, lệch cos/sin tối đa 0 (Float32 hấp thụ hoàn toàn trôi ulp), NaN biên N=0 giữ nguyên, lệch đáp tuyến hạ nguồn tối đa 0 dB (ngưỡng tự kiểm WASM 0,05 dB); tốc độ dựng bảng lạnh paired-median xen kẽ 16 mẫu: N=220 1,67–1,70× thắng 16/16, N=880 1,70–1,72× thắng 15–16/16, N=2000 1,65–1,70× thắng 16/16 cả 2 lần — cải thiện ổn định. Đường ấm (cache hit) không đổi. Không chạm solver/WASM/FIR/QA; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm C. */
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
  WASM.trig[key] = t;
  return t;
}
/* (vòng tự động 06:58, nhóm B — ÁP DỤNG v298): wasmComputeArray cache bảng lượng giác đã nạp trong WASM memory (WASM_TRIG_MEM khóa theo tham chiếu bảng wasmTrig + WASM.mem) — trước đây mỗi lần gọi đều f32.set copy lại cos/sin (884+884 float ở N=880) dù cùng (N,fs) cho 20 band liên tiếp; nay chỉ copy khi bảng/mem đổi, đồng thời bỏ closure align16 và cache t.padded vào _pad. Bảng WASM.trig bất biến trong app và kernel resp_simd không sửa vùng cos/sin (parity lặp 514/514 giống từng bit gồm đổi instance/grow/alternating/fuzz), nhanh 1,011–1,026× workload 20 band N=240/880/960 ×3 process. */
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
  /* (vòng tự động 11:05, hướng B — ÁP DỤNG, vá code): 20*Math.log10(x) -> 8.685889638065035*Math.log(x) (20/ln10, cùng hằng số J8-log đã áp ở loudRespDbT) — Math.log nhanh hơn Math.log10 trên V8; biểu thức kẹp max(1e-9, o[k]) giữ nguyên, sai số tối đa ~1,4e-14 dB trên mảng Float32 (xem lab), xa dưới ngưỡng tự kiểm WASM 0,05 dB. */
  for (k = 0; k <= N; k++) a[k] = 8.685889638065035 * Math.log(Math.max(1e-9, o[k]));
  return a;
}
var WASM_TRIG_F64 = {};
function wasmTrigF64(N, fs){
  var key = N + "|" + fs, t = WASM_TRIG_F64[key], k, f, w;
  if (t) return t;
  var cos = new Float64Array(N + 1), sin = new Float64Array(N + 1);
  /* (vòng tự động 13:26, hướng B — ÁP DỤNG, vá code): tần số lưới f_k = 20*1000^(k/N) tính tăng lượng thay vì N lần Math.pow — tỉ lệ bước _step = 1000^(1/N) tính MỘT lần rồi nhân dồn f *= _step, tái tính chính xác bằng biểu thức gốc mỗi 64 bước (k % 64 === 0) để chặn trôi làm tròn tích lũy ở mức ulp; f_0 giữ đúng biểu thức gốc nên trường hợp biên N=0 (0/0 = NaN) giữ nguyên hành vi; biểu thức w = 2*Math.PI*f/fs và mọi phép cos/sin không đổi. Lab Node trên hàm thật trích verbatim (extract.py + harness.js trong hidden_files/run_20261123_1324/, 2 lần chạy độc lập): parity 32 bảng (N ∈ {1,2,7,220,240,880,960,2000} × fs ∈ {22050,44100,48000,96000}) lệch cos/sin tối đa 2,31e-14, lệch đáp tuyến wasmJsArray tối đa 6,04e-13 dB (mức ulp, xa dưới ngưỡng tự kiểm WASM 0,05 dB), biên N=0 khớp NaN; tốc độ dựng bảng lạnh paired-median xen kẽ 15 vòng: N=880 lần 1 2,1050× (14/15) lần 2 2,2728× (11/15), N=220 1,9357×/1,8568× (15/15 cả 2 lần), N=2000 1,7477×/2,2998× (14/15 cả 2 lần); wasmJsArray lạnh N=880 1,5039×/1,3539× (12/15, 15/15); đường ấm (cache hit) không đổi 0,9995×/1,0015×. Không chạm solver/WASM/FIR/QA; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm C. */
  var _step = (N > 0) ? Math.pow(1000, 1 / N) : 1;
  f = 20 * Math.pow(1000, 0 / N);
  for (k = 0; k <= N; k++){
    if (k > 0 && k % 64 === 0) f = 20 * Math.pow(1000, k / N);
    w = 2 * Math.PI * f / fs;
    cos[k] = Math.cos(w); sin[k] = Math.sin(w);
    f *= _step;
  }
  t = { cos: cos, sin: sin };
  WASM_TRIG_F64[key] = t;
  return t;
}
function wasmJsArray(cc, N, fs){
  var t = wasmTrigF64(N, fs), a = new Float64Array(N + 1), k;
  var b0 = cc.b0, b1 = cc.b1, b2 = cc.b2, a1 = cc.a1, a2 = cc.a2;
  /* (vòng tự động 09:09, nhóm B — ÁP DỤNG v316): rút gọn đại số nr/ni/dr/di trong wasmJsArray — nr=(b0-b2)+cw*(b1+2*b2*cw), ni=-sw*(b1+2*b2*cw) (tương tự mẫu số), bỏ cw2/sw2 và 4 phép nhân mỗi điểm; hệ số không hữu hạn/tràn tổng rơi về vòng gốc nguyên vẹn. Lab: lệch tối đa 1,7e-8 dB trên 660.750 điểm, nhanh 1,04–1,10×. */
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
    a[k] = 4.3429448190325175 * Math.log(Math.max(1e-18, (nr * nr + ni * ni) / Math.max(1e-24, (dr * dr + di * di)))); /* (vòng tự động 11:05, hướng B): 10*Math.log10(x) -> (10/ln10)*Math.log(x) = 4.3429448190325175*Math.log(x) — cùng đẳng thức J8-log, sai số tối đa 5,7e-14 dB trong lab, kẹp giữ nguyên. */
  }
  return a;
}
/* --- Mở rộng 2026-11-23 (vòng tự động 22:54, hướng B — BÁC BỎ, KHÔNG vá code, chỉ thêm comment này): Lượt nhóm B (sau A 22:24, ÁP DỤNG). File Drive tải về (fileId 1TAhnChBQPRlbsrMUOhq5ZF3tHWHGIvbi, sửa 22:26:42+07, 6.282.259 byte / 25.430 dòng (wc -l), md5 98f3da6edd81f0b6f83395807f960a95, version 349) khớp từng byte bản cục bộ (cmp IDENTICAL) — không có thay đổi ngoài; backup pre-B lưu tại ~/workspace/autoeq/backups/2026-11-23_2254_before.html. Ứng viên B duy nhất: hoist mảng lượng giác t.cos/t.sin ra biến cục bộ _cos/_sin trong wasmJsArray (đường JS dự phòng của wasmBandMagDbArray) — trước đây mỗi điểm lưới k đọc t.cos[k]/t.sin[k] (2 lần tra thuộc tính object + 2 lần tra chỉ số mảng mỗi điểm); nay lấy _cos=t.cos, _sin=t.sin MỘT lần trước vòng rồi đọc _cos[k]/_sin[k] — cùng mảng, cùng chỉ số, cùng biểu thức cw2/sw2/nr/ni/dr/di/log giữ nguyên từng toán hạng/thứ tự nên GIỐNG TỪNG BIT theo cấu trúc (kể cả NaN/±Infinity/-0, N biên, fs biên, cc null/thiếu trường ném đúng loại lỗi). Lab Node trên hàm thật trích verbatim (extract.py + make_new.py + harness.js + bench.js/bench_direct.js trong hidden_files/run_20261123_2254_B/, 2 lần chạy độc lập): parity 754.101 kiểm tra GIỐNG TỪNG BIT (Object.is từng phần tử; gồm 18 dạng hệ số × 9 N × 10 fs + biên N âm/NaN/Infinity + lặp lại cache + 200 fuzz); tốc độ paired-median xen kẽ 15 vòng KHÔNG ổn định cả 2 lần: bench vm-context lần 1 W1 N220 1,0201× thắng 10/15, W2 N240 1,0167× thắng 12/15, W3 N960 0,9846× thắng 6/15, W4 1,0311× thắng 13/15; lần 2 W1 0,9936× thắng 4/15, W2 0,9942× thắng 4/15, W3 0,9983× thắng 6/15, W4 1,0099× thắng 10/15; bench direct (cùng realm) lần 1 W1 1,0621× thắng 12/15, W2 1,0192× thắng 9/15, W3 1,0023× thắng 9/15, W4 0,9990× thắng 7/15; lần 2 W1 1,0137× thắng 9/15, W2 0,9317× thắng 3/15, W3 0,9954× thắng 6/15, W4 0,9996× thắng 7/15 — W1/W2 đảo chiều giữa các lần chạy (lợi ích nằm trong nhiễu JIT/register allocation, không cải thiện ổn định trên mọi workload) → BÁC, không vá code. KHÔNG thử lại hướng hoist t.cos/t.sin trong wasmJsArray. (Thử thêm biến thể tiền tính cos2/sin2 trong bảng wasmTrigF64: parity bit-identical nhưng tốc độ không ổn định/chậm hơn ở N lớn, cũng không áp.) Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm C. Lab: hidden_files/run_20261123_2254_B/. --- */
/* --- Vòng tự động 11:24 ngày 2026-12-03, hướng B — ÁP DỤNG, vá code (Patch 2 wasmSelfCheck khóa fs, ủy quyền 2026-12-03 09:47): trước đây wasmSelfCheck cache kết quả trong WASM.selfChecked/WASM.lastCheck không khóa theo fs nên kết quả đo ở 48000 (maxDev 0,02934 dB, ĐẠT) bị trả lại nguyên cho fs khác — ở 96000 kernel thực tế lệch 0,08145 dB (vượt ngưỡng 0,05 dB, phải TẮT) và ở 44100 lệch 0,05119 dB (cũng vượt ngưỡng) nhưng bản cũ vẫn báo ĐẠT theo cache 48000. Vá: tính fs ngay đầu hàm, cache chỉ trúng khi WASM.lastCheck.fs === fs; mọi lastCheck ghi kèm fs; nhánh tắt đổi từ kiểm WASM.enabled sang kiểm WASM.instance/WASM.mem nên đổi fs sẽ chạy lại phép so 21 fixture ở fs mới (kể cả bật lại khi fs mới đạt ngưỡng, tắt khi fs mới vượt ngưỡng). Lab Node trên hàm thật trích verbatim, bench phẳng single-realm (hidden_files/run_20261203_1124_B/lab/, 2 lần chạy độc lập DETERMINISM_IDENTICAL): 21/21 kiểm tra đạt — NEW@48000 maxDev 0,0293402786197261 GIỐNG TỪNG BIT bản cũ; OLD trả object cũ cho 96000 (lỗi stale xác nhận); NEW đổi 48000→96000 chạy lại đúng maxDev 0,08145070766459717 và tắt WASM; quay lại 48000 chạy lại và bật lại; 44100 tắt đúng; cache cùng fs vẫn trả cùng object. Không đổi tên/chữ ký hàm, không đổi fixture/ngưỡng 0,05 dB; wasmRefreshPanel/wasmBenchmark chỉ đọc enabled/maxDev/reason nên không ảnh hưởng. Không chạm solver/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại trên VM; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm C. --- */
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
    var fixtures = new Array(21); fixtures[0] = rbjCoeffs("peaking", 1000, 6, 1.41, fs); /* vong tu dong 03:47 2026-12-17 nhom B (v934): tien cap phat fixtures[21]/coeffs[20] thay push trong wasmSelfCheck/wasmBenchmark, thu tu goi rbjCoeffs va bieu thuc giu nguyen */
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
  if (typeof WebAssembly !== "undefined"){
    try {
      var chk = wasmSelfCheck();
      if (chk.enabled){
        var a = wasmComputeArray(cc, N, fs);
        if (a){
          /* Vá răng cưa mép trái (2026-12-04, theo yêu cầu người dùng): kernel WASM f32 + bảng lượng giác Float32 thành bậc thang gần DC — ở 20 Hz/fs 48 kHz cos đổi ~5e-8 mỗi bước lưới, nhỏ hơn 1 ulp f32 (~6e-8) — nên đáp tuyến của band tần số thấp (peaking <100 Hz, highpass, notch) nhảy bậc ở ~20–40 Hz đầu lưới, hiện răng cưa trên đồ thị. Tính lại mọi điểm lưới dưới 100 Hz bằng đúng công thức f64 của wasmJsArray để đường vẽ mượt; phần còn lại giữ nguyên đường WASM. wasmComputeArray/wasmSelfCheck không đổi nên phép tự kiểm vẫn đo đúng kernel thô. Lab với kernel WASM thật: peaking 30 Hz −6 dB Q2 lệch tối đa 0,074 dB (bước nhảy 0,04–0,07 dB), highpass 25 Hz lệch 0,143 dB (bước nhảy tới 0,125 dB), notch 50 Hz Q4 lệch 0,83 dB tại đỉnh notch — mọi điểm lệch lớn đều dưới 100 Hz. */
          if (N > 0 && isFinite(fs) && fs > 0){
            var _b0 = cc.b0, _b1 = cc.b1, _b2 = cc.b2, _a1 = cc.a1, _a2 = cc.a2;
            var _K = Math.floor(N * 0.23299000144533957); /* (vòng tự động 02:54, hướng B — ÁP DỤNG v266): hằng số (log10(5))/3 tính sẵn đúng double gốc (kiểm chứng _K giống hệt N=-10..99999) + hoist _t.cos/_t.sin ra _tcos/_tsin trước vòng vá f64 <100 Hz trong wasmBandMagDbArray; công thức biquad/log/kẹp giữ nguyên nên parity 34770/34770 giống từng bit, nhanh 1,0117x (N=240) / 1,0130x (N=880), thắng 15/21 cả hai. */
            if (_K > N) _K = N;
            var _t = wasmTrigF64(N, fs);
            var _tcos = _t.cos, _tsin = _t.sin;
            /* (vòng tự động 10:16, nhóm B — ÁP DỤNG v328): rút gọn đại số nr/ni/dr/di trong vòng vá f64 <100 Hz của wasmBandMagDbArray — nr=(b0-b2)+cw*(b1+2*b2*cw), ni=-sw*(b1+2*b2*cw) (tương tự mẫu số), bỏ cw2/sw2 + 4 phép nhân/điểm; hệ số không hữu hạn/tràn tổng rơi về vòng gốc nguyên vẹn (cùng mẫu wasmJsArray v316). Lab Node hàm thật trích verbatim, flat single-realm: parity 944.729 điểm lệch tối đa 1,48e-6 dB (tại -70,4 dB), vòng vá cô lập nhanh 1,089–1,092x thắng 15/15 (2 process), toàn hàm 1,01–1,05x median. Ứng viên atan2 đơn trong qaPhaseGdData cùng lượt bị bác (đổi ngữ nghĩa unwrap khi Δφ/bước > π, lệch bội 2π cả RBJ Q cao). */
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
var _wasmStateEl = $("wasmState"), _wasmInfoEl = $("wasmInfo"), _wasmBenchEl = $("wasmBench"); /* vong tu dong 23:28 nhom B: cache phan tu tinh panel WASM */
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

/* (vòng tự động 02:38, hướng B — ÁP DỤNG, vá code): cache bảng lượng giác lưới cho vòng psycho trong gridTotalDb — trước đây mỗi lần psyKey đổi (kéo loudness/notch, đổi preset) đều tính lại cos/sin cho từng điểm lưới (N+1 điểm × 2 hàm lượng giác) dù bảng chỉ phụ thuộc (N, fs, lưới tần số đã cache); nay dựng MỘT lần vào GRID_TRIG_CACHE (khóa N|fs, reset khi >8 khóa như QA_GD_GRID) rồi đọc bảng trong vòng — cùng biểu thức 2*Math.PI*gf[k]/fs, Math.cos/sin, 2*cw*cw-1, 2*sw*cw nên mọi double của pa[k]/total GIỐNG TỪNG BIT theo cấu trúc (Float64Array lưu đúng double); thứ tự xử lý band/psycho, điều kiện dựng GRID_FREQ_CACHE và gán c.psyArr/c.dirty giữ nguyên. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261127_0238_B/lab/, 2 lần bench độc lập): parity 64/64 kịch bản GIỐNG TỪNG BIT cả 2 lần (Object.is trên total; gồm N 0/1/7/220/240/880/960 × fs 44100/48000/96000/22050/0/NaN/Infinity/âm, psy on/off/bypass/all-identity/NaN, band tắt/gain 0, null band ném đúng TypeError, N=-1/-5, lặp lại cache hit, toggle psyKey, reset cache >8 khóa, fuzz 30); tốc độ paired-median xen kẽ 15 vòng trên đường psy-change (đổi psyKey mỗi lần gọi, 10 band N=880): lần 1 1,0823x thắng 12/15, lần 2 1,1301x thắng 13/15; N=240: 1,0987x/1,1151x thắng 12-14/15; control all-hit trung tính 1,0033x/0,9942x (không hồi quy). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm C. */
function gridTrigTable(N, fs, gf){
  var key = N + "|" + fs, t = GRID_TRIG_CACHE[key];
  if (t) return t;
  var cw = new Float64Array(N + 1), sw = new Float64Array(N + 1), cw2 = new Float64Array(N + 1), sw2 = new Float64Array(N + 1), k;
  for (k = 0; k <= N; k++){ var w = 2*Math.PI*gf[k]/fs; cw[k] = Math.cos(w); sw[k] = Math.sin(w); cw2[k] = 2*cw[k]*cw[k] - 1; sw2[k] = 2*sw[k]*cw[k]; }
  t = { cw: cw, sw: sw, cw2: cw2, sw2: sw2 };
  if (GRID_TRIG_CACHE_N > 8){ GRID_TRIG_CACHE = {}; GRID_TRIG_CACHE_N = 0; } /* v970: bo dem thay Object.keys */
  if (GRID_TRIG_CACHE[key] === undefined) GRID_TRIG_CACHE_N++;
  GRID_TRIG_CACHE[key] = t;
  return t;
}
function gridTotalDb(N, fs){
  var c = GRID_TOT[N];
  if (!c || c.fs !== fs){
    /* psyArr khởi tạo bằng mảng 0 (không phải null) và psyKey để trống:
       drawGraph/computeAutoPre có thể được gọi trong lúc khối
       Psychoacoustics CHƯA nạp (vd aeInit gọi drawGraph ngay khi thực thi
       khối AutoEQ) — khi đó psycho chưa tồn tại và đóng góp đúng bằng 0,
       giống hệt totalDbAt bảo vệ bằng typeof PSY. Khi PSY nạp xong, psyKey
       chuyển null → chữ ký thật và mảng psycho được tính lại ngay. */
    c = GRID_TOT[N] = { fs: fs, keys: [], fp: [], arrs: [], zero: [], psyZero: true, psyKey: undefined, psyArr: new Float64Array(N + 1), total: null, dirty: true };
  }
  var i, k, b, key;
  var _fbCw = null, _fbSw = null, _fbCw2 = null, _fbSw2 = null;
  /* (vong tu dong 04:29, huong B - AP DUNG, va code): fingerprint tung band cho gridTotalDb - truoc day moi lan goi (moi frame drawGraph/computeAutoPre) deu dung khoa chuoi on|type|freq|gain|q cho tung band chi de so sanh voi c.keys[i]; nay luu snapshot 5 truong c.fp[i] va so sanh === tung truong (cung mau psyCoeffsFast 08:24): khop tuyet doi thi khoa chuoi chac chan khong doi nen bo qua dung khoa va tai tinh, lech bat ky truong nao thi dung khoa + cap nhat snapshot nhu cu roi moi so sanh c.keys[i] nhu cu. NaN tu truot fingerprint (=== false) nen van dung khoa chuoi "NaN" va khong tai tinh nhu cu; -0===0 va khoa chuoi deu "0" nen nhat quan. Thu tu xu ly band, dieu kien tai tinh, c.arrs/c.zero/c.dirty va moi double cua total giu nguyen. Lab Node ham that trich verbatim flat single-realm (hidden_files/run_20261214_0429_B/lab/run_flat4.js, 2 process): parity 41/41 scenario giong tung bit (cold/warm, drag 30, toggle/gain0, NaN, -0, doi type/fs/N/so band, null-band nem dung TypeError, cuc doan, fuzz 30; so lan goi bandCoeffs va c.keys/dirty khop); ABBA paired-median 15 vong x2: warm 20 band N240 58,98x/29,84x, warm 31 band 41,30x/31,35x, warm 10 band N880 29,79x/23,55x, drag 1 band 1,481x/1,461x - thang 15/15 moi o. Ba ung vien B khac cung luot bi bac: CSE rbjCoeffs (parity 2730400/2730400 nhung 0,99-1,00x), hoist grid.dw/raw[k] qaPhaseGdData (parity 51/51, drag 1,005x, all-hit khong on dinh), hoist _nAct/_nPsy buildFirTaps (parity 186/186 nhung 0,98-1,02x). Khong cham solver/WASM/FIR/QA logic; aeV3 khong doi theo cau truc (gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. Luot ke: nhom C. */
  if (!c.fp) c.fp = [];
  for (i = 0; i < bands.length; i++){
    b = bands[i];
    var _fp = c.fp[i];
    if (_fp && _fp.on === b.on && _fp.type === b.type && _fp.freq === b.freq && _fp.gain === b.gain && _fp.q === b.q) continue;
    key = (b.on ? 1 : 0) + "|" + b.type + "|" + b.freq + "|" + b.gain + "|" + b.q;
    c.fp[i] = { on: b.on, type: b.type, freq: b.freq, gain: b.gain, q: b.q };
    if (c.keys[i] !== key){
      c.keys[i] = key;
      /* Pha C 2026-11-07: reset arr = null moi vong lap — truoc day `var arr`
         chi khai bao 1 lan (hoisted) nen band OFF/gain 0 (cc null) duoc tinh
         lai trong CUNG 1 lan goi sau 1 band ON se nhan NGUYEN mang dap tuyen
         cua band truoc (ghost): ap preset co band OFF sau band ON lam tong
         dap tuyen dem trung band ON, preamp tu dong sai toi -81 dB (gan cam
         tieng) thay vi -9 dB, do thi sai theo; nut tung band rieng thi dung
         vi moi lan goi chi tinh lai 1 band (lab 2026-11-07 B1/B3). Voi
         arr = null, band OFF/gain 0 luon nhan mang 0 moi; cac truong hop
         dung truoc day (band ON, band gain 0 o dau chuoi) bit-identical. */
      var arr = null, cc = (b.on && !(b.gain===0 && (b.type==="peaking" || b.type==="lowshelf" || b.type==="highshelf"))) ? bandCoeffs(i, fs) : null; /* (vòng tự động 07:08, hướng B): guard gain 0 chỉ 3 họ peaking/shelf, như bandCoeffs. */
      if (cc && typeof wasmBandMagDbArray === "function"){ try { arr = wasmBandMagDbArray(cc, N, fs); } catch (e) { arr = null; } }
      if (!arr){
        var _gf = GRID_FREQ_CACHE[N];
        if (!_gf){ _gf = new Float64Array(N + 1); var _gc = 6.907755278982137/N; for (k = 0; k <= N; k++) _gf[k] = 20*Math.exp(k*_gc); if (GRID_FREQ_CACHE_N > 16){ GRID_FREQ_CACHE = {}; GRID_FREQ_CACHE_N = 0; } if (GRID_FREQ_CACHE[N] === undefined) GRID_FREQ_CACHE_N++; GRID_FREQ_CACHE[N] = _gf; /* v970 */ }
        arr = new Float64Array(N + 1);
        if (cc){
          /* (vòng tự động 14:24, hướng B — ÁP DỤNG, vá code): bảng lượng giác dùng chung cho đường fallback JS trong gridTotalDb — trước đây mỗi band fallback gọi biquadMagDb tính lại cos/sin cho mọi điểm lưới (N+1 điểm × số band dirty); nay dựng bảng cw/sw/cw2/sw2 MỘT lần (lười, ở band fallback hoạt động đầu tiên, cùng biểu thức 2*Math.PI*_gf[k]/fs, Math.cos/sin và 2*cw*cw-1 / 2*sw*cw như biquadMagDb) rồi mỗi band đọc bảng thay vì tính lại lượng giác; biểu thức nr/ni/dr/di + phép log + kẹp giữ nguyên từng toán hạng/thứ tự như biquadMagDb nên mảng đáp tuyến từng band GIỐNG TỪNG BIT theo cấu trúc; thứ tự xử lý band, thời điểm tạo GRID_FREQ_CACHE và gán c.arrs[i]/c.dirty giữ nguyên như cũ (kể cả khi band null ném lỗi giữa vòng). Band tắt/gain 0 (cc null) vẫn nhận mảng 0 không dựng bảng. Đường WASM không đổi. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261125_1424_B/, 3 lần bench độc lập): parity 35/35 kịch bản GIỐNG TỪNG BIT (Object.is trên total + snapshot cache; gồm 10/20 band × N 0/1/7/220/240/880/960 × fs 44100/48000/96000/22050/0/NaN/Infinity/âm, band tắt/gain 0, WASM ok/throw, null/undefined band, gain/q/freq NaN/±Infinity/-0/1e308, type lạ/null/thiếu trường, N âm/NaN); tốc độ paired-median xen kẽ 15 vòng trên gridTotalDb fallback (WASM tắt): cold (mọi band dirty) B20 N880 1,67x/1,70x/1,77x thắng 15/14/14, B10 N880 1,56x/1,51x/1,57x thắng 15/14/15, B20 N220 1,55x/1,51x/1,57x thắng 13/11/14; drag 1 band trung tính 0,94-1,04x (control old-vs-old ~1,0x, môi trường VM nhiễu mạnh); không hồi quy đường drag. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm C. */
          if (!_fbCw){
            _fbCw = new Float64Array(N + 1); _fbSw = new Float64Array(N + 1); _fbCw2 = new Float64Array(N + 1); _fbSw2 = new Float64Array(N + 1);
            for (k = 0; k <= N; k++){ var _tw = 2*Math.PI*_gf[k]/fs; _fbCw[k] = Math.cos(_tw); _fbSw[k] = Math.sin(_tw); _fbCw2[k] = 2*_fbCw[k]*_fbCw[k] - 1; _fbSw2[k] = 2*_fbSw[k]*_fbCw[k]; }
          }
          /* (vòng tự động 00:24, hướng B — ÁP DỤNG, vá code): hoist 5 hệ số cc ra biến cục bộ MỘT lần trước vòng lưới fallback trong gridTotalDb — trước đây mỗi điểm lưới đọc lại cc.b0..cc.a2 qua thuộc tính object (cùng lớp vá qaCascade 18:24); nay đọc đúng MỘT lần/band rồi vòng trong dùng số thuần _cb0.._ca2. Cùng toán hạng/thứ tự biểu thức nr/ni/dr/di + phép log + kẹp nên mảng đáp tuyến từng band GIỐNG TỪNG BIT theo cấu trúc; thứ tự xử lý band, thời điểm dựng bảng lượng giác và gán c.arrs[i]/c.dirty giữ nguyên (vòng này chỉ chạy khi cc truthy phía trên; hệ số đọc một lần trước vòng k, không có tác dụng phụ quan sát được với object hệ số thuần từ rbjCoeffs). Lab Node trên hàm thật trích verbatim (hidden_files/run_20261126_0024_B/lab/, 2 lần bench độc lập): parity 52/52 kịch bản GIỐNG TỪNG BIT (Object.is trên total + snapshot cache; gồm 0/1/10/20 band × N -5/-1/0/1/7/220/240/880/960 × fs 44100/48000/96000/22050/0/NaN/Infinity/âm, band tắt/gain 0, coeff null/undefined/thiếu trường/NaN/Infinity/-0/subnormal/1e308, band null/undefined ném đúng TypeError, fuzz 30); tốc độ paired-median xen kẽ 15 vòng trên gridTotalDb fallback (WASM tắt, 20 band N=880): lần 1 2,0622x thắng 15/15, lần 2 2,0851x thắng 15/15 — cải thiện ổn định. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm C. */
          var _cb0 = cc.b0, _cb1 = cc.b1, _cb2 = cc.b2, _ca1 = cc.a1, _ca2 = cc.a2;
          /* vong tu dong 04:38 2026-12-15 nhom B (v472): rut gon dai so vong fallback gridTotalDb - nr=(b0-b2)+cw*(b1+2b2*cw), ni=-(sw*(b1+2b2*cw)), tuong tu mau; bo doc _fbCw2/_fbSw2 va 4 phep nhan/band-diem; he so/dai luong rut gon khong huu han roi ve vong goc nguyen ven. Lab flat single-realm x2 process rbjCoeffs that: parity 923520 diem (8 ho x 4 fs) lech toi da 5,13e-7 dB, 0 mismatch phi huu han; edge 2169/2169 giong tung bit; bench ABBA 15 vong median N880x20 1,053/1,053x, N240x20 1,042/1,053x, N880x10 1,057/1,057x thang 13-15/15. aeV3 khong doi theo cau truc (fallback gridTotalDb ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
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
    psyCoeffsFast(fs); /* bảo đảm PSY_CC.key là chữ ký hiện hành (fingerprint hit khôi phục cặp key/v) */
    psyKey = PSY_CC.key;
  }
  if (c.psyKey !== psyKey){
    c.psyKey = psyKey;
    var pa = new Float64Array(N + 1);
    if (psyKey !== null && typeof psychoDbAt === "function"){
      var _gf2 = GRID_FREQ_CACHE[N];
      if (!_gf2){ _gf2 = new Float64Array(N + 1); var _gc2 = 6.907755278982137/N; for (k = 0; k <= N; k++) _gf2[k] = 20*Math.exp(k*_gc2); if (GRID_FREQ_CACHE_N > 16){ GRID_FREQ_CACHE = {}; GRID_FREQ_CACHE_N = 0; } if (GRID_FREQ_CACHE[N] === undefined) GRID_FREQ_CACHE_N++; GRID_FREQ_CACHE[N] = _gf2; /* v970 */ }
      /* (vòng tự động 08:49, hướng B — ÁP DỤNG, vá code): inline psycho vào gridTotalDb — psychoCoeffs(fs) gọi MỘT lần trước vòng lưới thay vì mỗi điểm (psychoDbAt gọi lại mỗi lần, dựng chuỗi khóa + join mỗi điểm dù cache trúng); thân vòng sao chép nguyên văn psychoDbAt (lượng giác lười ở section hoạt động đầu tiên, biểu thức nr/ni/dr/di + log + kẹp giữ nguyên từng toán hạng/thứ tự, cộng dồn s=0 theo section 0..n-1) nên pa[k] giống từng bit. Guard typeof psychoDbAt giữ nguyên để hành vi khi thiếu khối Psychoacoustics không đổi. */
      var _pcs = psyCoeffsFast(fs);
      var _pt = gridTrigTable(N, fs, _gf2);
      /* (vòng tự động 04:54, hướng B — ÁP DỤNG, vá code): lọc sẵn section psycho đang hoạt động (_act) MỘT lần trước vòng lưới thay vì kiểm tra !== PSY_ID tại từng điểm k × từng section — _pcs cố định trong suốt phép tính nên danh sách lọc giữ nguyên thứ tự section và thứ tự cộng _s (0 + section hoạt động theo thứ tự gốc), đọc lượng giác ở section hoạt động đầu tiên giữ nguyên, mọi double của pa/total GIỐNG TỪNG BIT theo cấu trúc (kể cả không section nào hoạt động: _s=0); cùng mẫu vá psyAct trong buildFirTaps áp sang vòng psycho của gridTotalDb. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261127_0454_B/lab/, 2 lần bench độc lập): parity 66/66 kịch bản GIỐNG TỪNG BIT cả 2 lần (Object.is trên total + đồng nhất đối tượng mảng khi trúng cache; gồm N 0/1/7/220/240/880/960 × fs 44100/48000/96000/22050/0/NaN, 0/1/10/20 band, band tắt/gain 0, psycho all-identity/mixed/full/empty/null-coeffs, đổi psyKey/fs/N, lặp lại cache-hit, fuzz 30); tốc độ paired-median xen kẽ 15 vòng trên đường psycho-recompute (đổi psyKey mỗi lần gọi, 10 band N=880): lần 1 1,6634x thắng 15/15, lần 2 1,6363x thắng 14/15 (control old-vs-old 1,0025x) — cải thiện ổn định. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm C. */
      var _act = [];
      for (var _ai = 0; _ai < _pcs.length; _ai++) if (_pcs[_ai] !== PSY_ID) _act.push(_pcs[_ai]);
      /* (vòng tự động 21:24, hướng B — ÁP DỤNG, vá code): hoist đọc bảng lượng giác _pt.cw/sw/cw2/sw2 ra trước vòng section trong vòng psycho của gridTotalDb — trước đây mỗi điểm lưới kiểm tra cờ _td tại từng section (7 lần/điểm) mới đọc bảng một lần; nay đọc 4 giá trị MỘT lần/điểm trước vòng section (khi _act rỗng các giá trị không dùng, vòng trong không chạy) — cùng mảng, cùng chỉ số, cùng biểu thức nr/ni/dr/di + log + kẹp giữ nguyên từng toán hạng/thứ tự nên pa/total GIỐNG TỪNG BIT theo cấu trúc. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261128_2124_B/lab/, bench phẳng single-realm, 5 lần chạy độc lập): parity 420+ kịch bản GIỐNG TỪNG BIT (JSON 5,58 MB của old/new cmp IDENTICAL; gồm N 0/1/7/220/880 × fs 44100/48000/96000/22050/0/NaN/Infinity × 0/10/20 band × psycho mixed/empty/allact/none, null/NaN coeff, đổi fs giữa chừng, cache-hit, fuzz 30); tốc độ đường psycho-recompute (đổi psyKey mỗi lần gọi, 10 band N=880): old 0,150-0,155 ms/lần, new 0,119-0,129 ms/lần — nhanh hơn 1,17-1,30x ổn định cả 5 lần; đường all-hit không đổi (0,006 ms, nhiễu ±0,001). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm C. */
      /* (vòng tự động 05:35, hướng B — ÁP DỤNG, vá code): phẳng hoá hệ số section psycho _act thành 5 mảng số song song _pB0.._pA2 MỘT lần trước vòng lưới trong gridTotalDb — trước đây mỗi điểm k × mỗi section nạp lại _c.b0.._c.a2 qua thuộc tính object; nay vòng trong đọc số thuần theo chỉ số, cùng toán hạng/thứ tự biểu thức nr/ni/dr/di + log + kẹp nên pa/total giống từng bit. Chỉ phẳng hoá khi N>=0 để giữ nguyên hành vi N âm (không đọc hệ số). Lab Node flat single-realm đoạn vòng thật (hidden_files/run_20261214_0535_B/lab/seg_psy.js, 2 process): parity 11424/11424 giống từng bit (0/1/2/5/13/29 section × N 220/240/480/960, coeff NaN/Inf/-0/1e308/subnormal); ABBA paired-median 15 vòng: N960 1,050–1,111×, N240 1,045–1,069×. Biến thể cache A+1/A-1 trong rbjCoeffs cùng lượt bị bác (parity 310304/310304 nhưng 0,995–1,008×, V8 đã CSE). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM. Lượt kế: nhóm C. */
      var _nAct = _act.length, _pB0 = new Array(_nAct), _pB1 = new Array(_nAct), _pB2 = new Array(_nAct), _pA1 = new Array(_nAct), _pA2 = new Array(_nAct), _fi, _fc;
      if (N >= 0) for (_fi = 0; _fi < _nAct; _fi++){ _fc = _act[_fi]; _pB0[_fi] = _fc.b0; _pB1[_fi] = _fc.b1; _pB2[_fi] = _fc.b2; _pA1[_fi] = _fc.a1; _pA2[_fi] = _fc.a2; }
      /* vong tu dong 05:04 2026-12-15 nhom B (v476): rut gon dai so vong psycho gridTotalDb - nr=(b0-b2)+cw*(b1+2b2*cw), ni=-(sw*(b1+2b2*cw)), tuong tu mau; tien tinh 4 mang rut gon mot lan, bo doc cw2/sw2 va 4 phep nhan/section-diem; he so/dai luong rut gon khong huu han roi ve vong goc nguyen ven. Lab flat single-realm x2 process: parity 129482 diem (0-29 section, N 0-960, fs 44,1k-Inf/NaN + bien NaN/Inf/1e308/subnormal/undefined) lech toi da 2,37e-10 dB, 0 mismatch phi huu han; bench ABBA 15 vong median 1-13 section N240/880/960 1,121-1,280x thang 10-15/15. aeV3 khong doi theo cau truc (vong psycho gridTotalDb ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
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
    /* (vòng tự động 15:30, hướng B): cờ psyZero — psyArr toàn 0 khi psyKey===null (chưa nạp/bypass) hoặc không section psycho nào hoạt động (_act rỗng); khi đó vòng cộng psyArr trong khối tổng dirty bị bỏ qua vì tot[k] + 0 === tot[k] với mọi giá trị hữu hạn/±Infinity/NaN (tot[k] không bao giờ là -0: mọi hạng tử đều từ log của số dương, triệt tiêu cho +0) nên total giống từng bit. Section hoạt động nhưng tổng triệt tiêu về 0 vẫn giữ psyZero=false (vòng vẫn chạy, không đổi kết quả). */
    c.psyZero = (psyKey === null) || (typeof psychoDbAt !== "function") || !_act || _act.length === 0;
  }
  if (c.dirty || !c.total){
    var tot = new Float64Array(N + 1);
    for (i = 0; i < bands.length; i++){
      /* (vòng tự động 07:54, hướng B): bỏ qua mảng đáp tuyến toàn 0 của band tắt/gain 0 (c.zero[i] đúng khi cc===null, tức arr là Float64Array toàn +0) trong vòng tổng — cộng +0 là phép đồng nhất với mọi giá trị hữu hạn/±Infinity/NaN và tot[k] không bao giờ là -0 (mọi hạng tử dB đều từ log của số dương, triệt tiêu cho +0) nên mọi double của total GIỐNG TỪNG BIT theo cấu trúc; thứ tự cộng các band còn lại giữ nguyên. Tiết kiệm (N+1) phép cộng cho mỗi band tắt trên đường dirty (kéo node với preset ít band hoạt động). */
      if (c.zero && c.zero[i]) continue;
      var _arr = c.arrs[i];
      /* (vòng tự động 18:36, nhóm B — ÁP DỤNG v372): unroll x4 vòng cộng tổng dirty của gridTotalDb (cả vòng band lẫn vòng psyArr, hoist c.psyArr ra _pa) + đuôi lẻ; mỗi điểm k độc lập, thứ tự cộng theo band cho từng k giữ nguyên nên total giống từng bit. Lab hàm thật verbatim flat single-realm: parity 206/206 Object.is (N 0..960 + thập phân, 0..31 band, psy on/off, NaN/±Inf/-0/1e308/subnormal); segment vòng tổng ABBA 15 vòng x2 process median N240b10 1,287-1,675x, N240b20+psy 1,039-1,083x, N480b20+psy 1,736-1,747x, N880b20+psy 1,619-1,708x, N960b31+psy 1,682-1,774x, N240b31+psy 1,734-1,833x. aeV3 không đổi theo cấu trúc (gridTotalDb ngoài đường aeSolve; gần nhất 468/482 ms ngày 2026-11-11). Lượt kế: nhóm C. */
      for (k = 0; k + 3 <= N; k += 4){ tot[k] += _arr[k]; tot[k+1] += _arr[k+1]; tot[k+2] += _arr[k+2]; tot[k+3] += _arr[k+3]; }
      for (; k <= N; k++) tot[k] += _arr[k];
    }
    if (!c.psyZero){ var _pa = c.psyArr; for (k = 0; k + 3 <= N; k += 4){ tot[k] += _pa[k]; tot[k+1] += _pa[k+1]; tot[k+2] += _pa[k+2]; tot[k+3] += _pa[k+3]; } for (; k <= N; k++) tot[k] += _pa[k]; }
    c.total = tot; c.dirty = false;
  }
  return c.total;
}
/* --- Mở rộng 2026-11-23 (vòng tự động 21:15, hướng D — BÁC BỎ, KHÔNG vá code, chỉ thêm comment này): Lượt nhóm D (sau C 21:09, ÁP DỤNG). File Drive tải về (fileId 1TAhnChBQPRlbsrMUOhq5ZF3tHWHGIvbi, sửa 21:11:08+07, 6.262.376 byte / 25.345 dòng (wc -l), md5 a3a8c6039883b8b1339970bc378c364e, version 325) khớp từng byte bản cục bộ (cmp IDENTICAL) — không có thay đổi ngoài; backup pre-download/pre-D lưu tại ~/workspace/autoeq/backups/*2026-11-23_2115*. Ứng viên D duy nhất: thay khóa chuỗi trong gridTotalDb — trước đây mỗi lần gọi dựng chuỗi khóa (b.on?1:0)+"|"+type+"|"+freq+"|"+gain+"|"+q cho mọi band để so với c.keys[i]; nay lưu tuple [on,type,freq,gain,q] và so từng trường bằng === (SameValueZero cho số: NaN khớp NaN, -0 khớp 0 như chuỗi) như mẫu bandCoeffs — cùng điều kiện trúng/trượt cache nên mảng total giống từng bit theo cấu trúc, chỉ bỏ phép nối chuỗi mỗi lần gọi. Lab Node trên hàm thật trích verbatim (extract.py + make_new.py + harness.js trong hidden_files/run_20261123_2115_D/, 2 lần chạy độc lập): parity 80/80 GIỐNG TỪNG BIT cả 2 lần (Object.is trên mọi phần tử total + đồng nhất đối tượng mảng khi trúng cache; gồm N=0/1/7/220/880 × 0/3/10/20 band × fs 44100/48000/96000, đổi từng tham số band, đổi fs/N, tăng/giảm số band, thay object cùng tham số, band tắt/gain 0, NaN/±Infinity/-0/subnormal/1e308, loại lạ/thiếu trường, PSY bật/tắt/bypass, đường WASM-mảng, band null ném đúng TypeError) — nhưng tốc độ paired-median xen kẽ 15 vòng không cải thiện ổn định trên đường cache-hit (đường nóng của drawGraph): lần 1 W1 hit10 1,0084x thắng 10/15, W2 hit20 0,9855x thắng 7/15, W3 hit10-N220 1,0005x thắng 8/15, W4 hit10-PSY 1,0262x thắng 14/15, W5 dirty 1,0040x thắng 9/15; lần 2 W1 0,9696x thắng 7/15, W2 1,0032x thắng 8/15, W3 0,9756x thắng 6/15, W4 0,9920x thắng 7/15, W5 1,0007x thắng 8/15 — W4 lần 1 không lặp lại lần 2, tỉ lệ dao động 0,5-2,0x trong nhiễu VM chia sẻ (đường cache-hit quá rẻ, chi phí nối chuỗi đã bị V8 tối ưu sẵn) → BÁC, không vá code. KHÔNG thử lại hướng thay khóa chuỗi trong gridTotalDb bằng tuple so sánh số. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. QA: 44/44 hàm/biến bảo vệ, 62/62 ID DOM, 21/21 khối script node --check PASS, kết thúc đúng </html>, diff với backup pre-D chỉ thêm comment này (không đổi code). Headless Chrome vẫn bị chặn (Hatch WebGL) → QA trình duyệt đầy đủ chưa chạy được trong lượt này; QA đầy đủ gần nhất vẫn 23:37 ngày 2026-11-11 (55/57 pass, aeV3 468/482 ms < 500 ms). Sweep đã dừng theo chốt 01:09 ngày 22/11 — không nhắn về sweep. Lượt kế: nhóm A. Lab: hidden_files/run_20261123_2115_D/. --- */

/* --- Mở rộng 2026-11-23 (vòng tự động 19:52, hướng D — ÁP DỤNG, vá code): Lượt nhóm D (sau C 19:47, ÁP DỤNG). File Drive tải về (fileId 1TAhnChBQPRlbsrMUOhq5ZF3tHWHGIvbi, sửa 19:46:39+07, 6.241.095 byte / 25.320 dòng, md5 b585b93bee6f1649636340119cde2177, version 299) khớp từng byte bản cục bộ — không có thay đổi ngoài; backup pre-D lưu tại ~/workspace/autoeq/backups/Web AutoEQ - DSP Core_2026-11-23_1949_pre-D.html. Ứng viên D duy nhất: chuyển vị vòng tổng trong gridTotalDb — trước đây vòng ngoài duyệt điểm lưới k và vòng trong cộng dồn qua mọi band (đọc c.arrs[i][k] nhảy giữa các mảng cho mọi k, rồi cộng psycho); nay khởi tạo tot toàn 0, vòng ngoài duyệt band (đọc mảng đáp tuyến _arr=c.arrs[i] MỘT lần/band) và vòng trong duyệt lưới cộng tot[k] += _arr[k] tuần tự, sau đó cộng psycho một lần — thứ tự cộng theo band 0..n-1 cho mỗi k giữ nguyên (0 + band0 + band1 ... + psycho, đúng như s=0; s+=band0; ...; tot=s+psyArr) nên mọi double của total GIỐNG TỪNG BIT theo cấu trúc, kể cả band rỗng (tot toàn psycho), band OFF/gain 0 (mảng 0), NaN/±Infinity (thứ tự cộng không đổi). Khác hướng đã bác: gộp hai vòng trong aePreserveMeasure (lượt này, parity 509/509 nhưng tốc độ chỉ 1,002-1,021x trong nhiễu → BÁC, không vá) và hoist log2/shelf trong aePreservedTarget (01:24, V8 đã CSE sẵn) — lượt này chỉ đổi thứ tự duyệt vòng tổng đã có trong gridTotalDb, chưa thử chính thức trước đó. Lab Node trên hàm thật trích verbatim (extract.py + make_new.py + harness.js/harness2.js/harness3.js + verify_patched.py/verify.js trong hidden_files/run_20261123_1949_D2/, 2 lần chạy độc lập): parity 52/52 GIỐNG TỪNG BIT (Object.is; gồm N=0/1/7/220/880/960 × 0/1/10/20 band × fs 44100/48000/96000, cache hit lần 2) + verify trên file ĐÃ VÁ 24/24; tốc độ paired-median xen kẽ 15 vòng trên gridTotalDb đường dirty (đổi gain 1 band, main-context): lần 1 1,1316x thắng 14/15, lần 2 1,1402x thắng 15/15; vòng tổng cô lập (plain Node, 2000 rep): lần 1 2,5433x thắng 15/15, lần 2 2,4220x thắng 15/15 — cải thiện ổn định cả 2 lần (lợi ích thực trên đường cache-hit của drawGraph nhỏ hơn vì vòng tổng chỉ chạy khi dirty). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. QA: 44/44 hàm/biến bảo vệ, 62/62 ID DOM, 20/20 khối script inline node --check PASS, kết thúc đúng </html>, diff với backup pre-D đúng 1 hunk code + comment này. Headless Chrome vẫn bị chặn (Hatch WebGL) → QA trình duyệt đầy đủ chưa chạy được trong lượt này; QA đầy đủ gần nhất vẫn 23:37 ngày 2026-11-11 (55/57 pass, aeV3 468/482 ms < 500 ms). Sweep đã dừng theo chốt 01:09 ngày 22/11 — không nhắn về sweep. Lượt kế: nhóm A. Lab: hidden_files/run_20261123_1949_D2/. --- */
/* ---------------- Pre-amp tự động ---------------- */
function computeAutoPre(fs){
  /* Quét đỉnh trên lưới 960 điểm (2026-10-28): lưới 240 điểm cũ đánh giá thấp đỉnh
     thật tới ~0,009 dB (band test +6 dB/Q1.41 tại 1 kHz: đỉnh lưới 5,9911 dB so với
     đỉnh thật 6,0000 dB) nên pre-amp tính ra thiếu headroom đúng ngần ấy. Lưới 960
     điểm cho đỉnh 5,9997 dB; chi phí không đáng kể vì gridTotalDb cache theo band. */
  var tot = gridTotalDb(960, fs), max = -Infinity, mf = 0, _mk = -1;
  for (var k = 0; k <= 960; k++){
    if (tot[k] > max){ max = tot[k]; _mk = k; } /* 20 Hz → 20 kHz, log; chi giu chi so dinh, pow tinh 1 lan sau vong */
  }
  if (_mk >= 0) mf = 20*Math.exp(_mk*0.007195578415606392); /* vong tu dong 10:08 nhom B: pow(1000,_mk/960)->exp(_mk*ln1000/960) */
  /* Tinh chỉnh đỉnh cục bộ (2026-10-31): đỉnh thật của một band hẹp có thể nằm
     giữa hai điểm lưới 960 (lưới hụt tối đa ~0,01 dB ở đỉnh nhọn) — chạy
     golden-section trên totalDbAt thật quanh điểm lưới cao nhất để maxPosDb
     và pre-amp bám đỉnh thật; chỉ nhận kết quả nếu cao hơn đỉnh lưới. */
  if (isFinite(max) && mf > 0){
    try {
      var stepR = 1.0072215287952975, ga = mf/stepR, gb = mf*stepR, gr = 0.6180339887498949; /* vong tu dong 10:08 nhom B: hang stepR=1000^(1/960), gr=(sqrt5-1)/2 tinh san */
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

/* ---------------- FFT (radix-2, cho FIR) ---------------- */
/* --- Mở rộng 2026-11-09 (vòng tự động 20:50, hướng B): cache bảng twiddle cho
   fft() — THỬ T2 BỊ BÁC, không áp vá code. fft() hiện chỉ tốn 2 lần Math.cos/sin
   mỗi stage (truy hồi twiddle trong vòng trong), nên cache không tiết kiệm trig
   mà chỉ thay phép quay truy hồi (4 nhân+2 cộng/butterfly, chuỗi nối tiếp) bằng
   tra bảng Float64Array. Ứng viên T2: bảng nạp bằng ĐÚNG phép quay truy hồi cũ
   (cùng thứ tự số học, cùng double) nên giá trị tra bảng giống từng bit với
   truy hồi tại chỗ — thiết kế để kết quả giống từng bit theo cấu trúc.
   Lab Node trên hàm thật (lượt 20:50, chạy 2 lần độc lập, 9 fixture như 20:20/
   20:30, 150 rep xen kẽ xoay thứ tự + microbench fft riêng): T2 GIỐNG TỪNG BIT
   với gốc ở mọi phép kiểm — fft trực tiếp fwd/inv N=256/4096/131072 (nDiff=0,
   maxRel=0, cả lần cache lạnh lẫn ấm), taps buildFirTaps 9/9 fixture nDiff=0,
   đối xứng giữ nguyên — nhưng CHẬM HƠN ỔN ĐỊNH ở cả 2 lần: buildFirTaps đầy đủ
   0,94–0,98× ở 9/9 fixture cả 2 lần (F1 1,076→1,142 ms lần 1; 1,040→1,075 ms
   lần 2), microbench fft N=4096 inv 0,85–0,92×, N=131072 fwd 0,92–0,97×.
   Chẩn đoán: giá trị truy hồi nằm trong thanh ghi CPU, tra bảng Float64Array
   tốn nạp bộ nhớ + kiểm tra biên nên chậm hơn dù bớt phép nhân — cùng lớp
   như ứng viên mảng hệ số phẳng bị bác ở vòng 18:07. KHÔNG áp T2 và KHÔNG thử
   lại mọi biến thể bảng twiddle cho fft() (biến thể cos trực tiếp T1 cùng
   thân vòng nên chung kết quả chậm, lại thêm sai số làm tròn — không thử).
   FFT 25–61% tổng dựng nhưng đã gần tối ưu trên V8; dư địa còn lại nằm ở vòng
   bin (55–70%). Không chạm solver/WASM/FIR/QA — chỉ thêm comment này.
   Ý tưởng lượt kế: hướng D — đo measureFps/drawGraph trên phổ thật (ý tưởng
   treo từ 20:19); hoặc hướng C — rà soát loudFitError trên lưới phon rộng
   (10–100 phon, ý tưởng từ 19:20). --- */
/* (vòng tự động 14:57, hướng B — ÁP DỤNG, vá code): vòng chuẩn hoá IFFT của fft() — n là lũy thừa 2 trong mọi caller thực (4096/8192...) nên 1/n chính xác nhị phân và x*(1/n) giống từng bit với x/n (kể cả subnormal/NaN/Infinity, kiểm chứng scalar); nay tính invN=1/n MỘT lần rồi nhân thay vì 2n phép chia mỗi lần gọi. n không phải lũy thừa 2 rơi về vòng chia gốc nguyên vẹn. Lab Node trên hàm thật trích verbatim (extract.py + harness.js + bench2.js trong hidden_files/run_20261123_1454_B/, 2 lần chạy độc lập): parity 221.868 giá trị 0 lệch (Object.is; gồm n=1..8192, rand/mag/extreme/impulse, fwd+inv, cộng n không lũy thừa 2 giữ đường chia); bench paired-median xen kẽ 31 vòng (đo từng lần gọi bằng hrtime, khôi phục buffer ngoài vùng đo): inv4096-mag lần 1 1,0927x thắng 28/31, lần 2 1,0913x thắng 27/31; inv4096-rand 1,0964x/1,0919x thắng 26-27/31; control fwd4096 1,0020x/1,0055x trung tính như kỳ vọng (đường fwd không đổi); microbench vòng chuẩn hoá riêng 3,07-3,09x. Không chạm solver/WASM/FIR/QA; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm C. */
function fft(re, im, invert){
  var n = re.length, j=0, i, len, ang, wlenR, wlenI, uR,uI,vR,vI,tR,tI;
  for(i=1;i<n;i++){
    var bit = n>>1;
    for(; j & bit; bit>>=1) j ^= bit;
    j ^= bit;
    if(i<j){ tR=re[i];re[i]=re[j];re[j]=tR; tI=im[i];im[i]=im[j];im[j]=tI; }
  }
  /* (vòng tự động 16:36, nhóm B — ÁP DỤNG v360): giai đoạn len=2 của fft() tách riêng — twiddle duy nhất w=(1,0) nên vR=_rb-_ib*0, vI=_rb*0+_ib đúng từng bit với _rb*1-_ib*0/_rb*0+_ib*1 kể cả -0/NaN/±Inf, bỏ vòng k/cập nhật twiddle/cos-sin của giai đoạn này; vòng chuẩn hoá IFFT unroll x4 + đuôi lẻ. Lab flat single-realm hàm thật: parity 1.098.800/1.098.800 Object.is (n 0..8192 gồm không lũy thừa 2, cực đoan NaN/±Inf/-0/subnormal, fwd+inv), bench paired xen kẽ 60 cặp x2 process median 1,021-1,065x (n1024/4096/8192 fwd+inv). aeV3 không đổi theo cấu trúc. */
  if(n>=2){ for(i=0;i<n;i+=2){ uR=re[i]; uI=im[i]; var _rb0=re[i+1], _ib0=im[i+1];
    vR=_rb0-_ib0*0; vI=_rb0*0+_ib0;
    re[i]=uR+vR; im[i]=uI+vI; re[i+1]=uR-vR; im[i+1]=uI-vI; } }
  /* (vong tu dong 19:14 2026-12-14, nhom B - AP DUNG v375): giai doan len=4 cua fft() tach rieng nhu len=2 (v360) - twiddle k=0 la (1,0), k=1 la dung (cos,sin)(+-pi/2) ma truy hoi goc tinh sau k=0 (tR=1*wlenR-0*wlenI, wI=1*wlenI+0*wlenR) nen vR/vI giong tung bit ke ca -0/NaN/+-Inf va n khong luy thua 2 (cung chi so a/b); bo vong k/cap nhat twiddle cua giai doan nay, vong tong quat bat dau len=8. Lab flat single-realm (hidden_files/run_20261214_1914_B/lab/): parity segment 170760/170760 Object.is, segment nhanh 1,40-1,43x; toan ham xem nhat ky ngay. */
  if(n>=4){ var _ang4=2*Math.PI/4*(invert?1:-1), _w4R=Math.cos(_ang4), _w4I=Math.sin(_ang4);
    for(i=0;i<n;i+=4){ var _a4=i, _b4=i+2;
      uR=re[_a4]; uI=im[_a4]; var _rb4=re[_b4], _ib4=im[_b4];
      vR=_rb4-_ib4*0; vI=_rb4*0+_ib4;
      re[_a4]=uR+vR; im[_a4]=uI+vI; re[_b4]=uR-vR; im[_b4]=uI-vI;
      _a4++; _b4++;
      uR=re[_a4]; uI=im[_a4]; _rb4=re[_b4]; _ib4=im[_b4];
      vR=_rb4*_w4R-_ib4*_w4I; vI=_rb4*_w4I+_ib4*_w4R;
      re[_a4]=uR+vR; im[_a4]=uI+vI; re[_b4]=uR-vR; im[_b4]=uI-vI; } }
  /* (vong tu dong 19:36 2026-12-14, nhom B - AP DUNG v379): giai doan len=8 cua fft() tach rieng nhu len=2/4 (v360/v375) - 4 twiddle k=0..3 tinh MOT lan bang dung bieu thuc truy hoi goc (w1 tu (1,0), w2 tu w1, w3 tu w2) nen vR/vI giong tung bit ke ca -0/NaN/+-Inf va n khong luy thua 2 (cung chi so a/b, cung thu tu); bo vong k/cap nhat twiddle cua giai doan nay, vong tong quat bat dau len=16. Lab flat single-realm ham that verbatim (hidden_files/run_20261214_1936_B/lab/): parity 287024/287024 Object.is x2 process (n 0..8192 gom khong luy thua 2, cuc doan, mang thuong + Float64Array, fwd+inv); toan ham ABBA 15 vong x2 process median n256 inv 1,019/1,002x, n1024 inv 1,026/1,020x, n4096 inv 1,013/1,010x fwd 1,010/1,005x, n8192 inv 1,025/1,005x (thang 8-13/15, bench gom ca copy mang). aeV3 khong doi theo cau truc. */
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
  /* (vòng tự động 19:57, nhóm B — ÁP DỤNG v383): tách riêng giai đoạn len=16 của fft() như len=2/4/8 (v360/v375/v379) — 8 twiddle k=0..7 tính một lần bằng đúng biểu thức truy hồi gốc (w1 từ (1,0), wk từ w(k-1)) nên vR/vI giống từng bit kể cả -0/NaN/±Inf và n không lũy thừa 2; bỏ vòng k/cập nhật twiddle của giai đoạn này, vòng tổng quát bắt đầu len=32. Lab flat single-realm hàm thật verbatim: parity 200.396/200.396 Object.is (n 0..8192 gồm không lũy thừa 2, cực đoan, mảng thường + Float64Array, fwd+inv); bench paired-chunk xen kẽ 200 cặp ×3 process median n256 1,018x, n1024 1,025–1,032x, n4096 1,024–1,029x, n8192 1,023x, n32768 1,013x (thắng 121–170/200, gồm cả copy mảng). aeV3 không đổi theo cấu trúc (fft ngoài đường aeSolve ≤10 band). */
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
    /* (vòng tự động 16:54, hướng B — ÁP DỤNG, vá code): vòng bướm fft() — hoist halfLen=len/2 ra khỏi vòng k, chỉ số a tăng dần thay cho i+k (cùng dãy chỉ số nguyên chính xác), và đọc re[b]/im[b] MỘT lần vào _rb/_ib thay vì 2 lần mỗi điểm; cùng toán hạng/thứ tự phép tính nên GIỐNG TỪNG BIT theo cấu trúc. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261124_1654_B/, 2 lần bench độc lập): parity 343/343 GIỐNG TỪNG BIT; bench paired-median 15 vòng: n4096 inv mag 1,1005x/1,1050x thắng 13-15/15, n4096 inv rand 1,1271x/1,1118x thắng 15/15, n8192 inv 1,1386x/1,0874x thắng 13-15/15 — cải thiện ổn định mọi workload. Không chạm solver/WASM/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm C. */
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
/* --- Mở rộng 2026-11-23 (vòng tự động 18:46, hướng B — BÁC BỎ, KHÔNG vá code, chỉ thêm comment này): Lượt nhóm B (sau A 18:33, ÁP DỤNG). File Drive tải về (fileId 1TAhnChBQPRlbsrMUOhq5ZF3tHWHGIvbi, sửa 18:36:23+07, 6.224.381 byte / 25.283 dòng, md5 68f903239d79685223532ab7fec7d9b9, version 280) khớp từng byte bản cục bộ — không có thay đổi ngoài; backup pre-download/pre-B lưu tại ~/workspace/autoeq/backups/*2026-11-23_1139*. Ứng viên B duy nhất: cache hoán vị bit-reversal theo n cho fft() (FFT_REV_CACHE, Uint32Array) — vòng đảo bit tính lại chỉ số j bằng phép XOR mỗi lần gọi; nay tính hoán vị MỘT lần/n rồi áp dụng hoán vị có sẵn (cùng thứ tự đổi chỗ i<j, cùng dãy j theo đúng thuật toán gốc nên giống từng bit theo cấu trúc, kể cả n không lũy thừa 2). Lab Node trên hàm thật trích verbatim (extract.py + make_new.py + harness.js trong hidden_files/run_20261123_1839_B/, 2 lần chạy độc lập + probe tách vòng đảo bit): parity 382/382 GIỐNG TỪNG BIT cả 2 lần (Object.is sâu; gồm n=0..8192 (35 kích thước), 5 loại dữ liệu rand/impulse/mag/extreme/zeros × fwd/inv, mảng thưa, lặp lại cache hit, xóa cache >8 mục, đầu vào null/undefined/không phải mảng ném lỗi đúng loại cũ); probe tách vòng đảo bit cho thấy vòng riêng nhanh hơn 2,0× (0,0972→0,0483 ms) nhưng tốc độ paired-median xen kẽ 15 vòng trên fft() đầy đủ KHÔNG cải thiện ổn định cả 2 lần: lần 1 n=4096 inv 0,9856× (thắng 6/15), n=4096 fwd 0,9632× (3/15), n=8192 1,0031× (10/15), n=1024 1,0025× (10/15), n=256 0,9305× (7/15), n=16 0,9600× (5/15); lần 2 n=4096 inv 0,9924× (5/15), n=4096 fwd 1,0028× (8/15), n=8192 1,0066× (10/15), n=1024 1,0073× (9/15), n=256 0,9924× (7/15), n=16 0,9977× (7/15) — trong ngữ cảnh hàm đầy đủ, vòng tính j bằng số nguyên đã được V8 tối ưu sẵn và tra bảng + nhánh i<p không bù được chi phí tra cứu, n nhỏ còn chậm hơn ở lần 1 → BÁC, không vá code. KHÔNG thử lại hướng cache hoán vị bit-reversal cho fft() (cùng lớp với cache twiddle 20:50 đã bác). Không chạm solver/WASM/FIR/QA; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm C. Lab: hidden_files/run_20261123_1839_B/. --- */
/* FIR đối xứng suy ra từ đáp tuyến EQ: magnitude → IFFT → window → truncate */
/* --- Mở rộng 2026-11-09 (vòng tự động 12:50, hướng B; thí nghiệm chuẩn bị ở vòng 12:18): tính đáp tuyến trực tiếp trong vòng bin của buildFirTaps thay vì gọi totalDbAt cho từng bin — cos/sin của một bin chỉ tính 1 lần cho mọi band (trước đây totalDbAt tính lại cos/sin cho từng band tại cùng 1 bin) và hệ số band chỉ tra cache 1 lần thay vì 2049 lần. Cùng công thức biquadMagDb, cùng thứ tự cộng band 0→n-1 rồi psycho, cùng cách xử lý f<10 (dùng 10 Hz). Lab Node trên hàm thật (lượt 12:50, chạy 2 lần): taps giống từng bit với bản gốc ở 10/20 band, phẳng, có band tắt và có psycho (maxDiff=0, nDiff=0, tổng taps bằng nhau tới chữ số cuối); tốc độ 102,6→35,9 ms (10 band), 196,8→68,2 ms (20 band), 24,1→5,1 ms (phẳng), 62,3→19,7 ms (có band tắt) — nhanh hơn 2,85–4,76×. Chỉ áp cho FIR, không chạm solver. Ý tưởng lượt kế: hướng D — đo lại tốc độ dựng đồ thị/dựng FIR sau khi buildFirTaps nhanh hơn; hoặc hướng C — rà soát isoPhonFromSpl/loudFitError trên lưới phon. --- */
/* --- Mở rộng 2026-11-09 (vòng tự động 16:41, hướng B/D): hoist đáp tuyến
   psycho trong buildFirTaps — trước đây mỗi bin (2049) gọi psychoDbAt(fq,fs),
   mỗi lần gọi lại dựng chuỗi khóa cache psychoCoeffs rồi tính lại cos/sin
   cho 7 section (loud 6 + notch) qua biquadMagDb. Nay psychoCoeffs(fs) chỉ
   gọi MỘT lần mỗi lần dựng FIR (psyCs) và đáp tuyến psycho tính inline
   bằng đúng lượng giác cw/sw/cw2/sw2 của bin (cùng double như biquadMagDb
   tính lại: w=2π·fq/fs giống hệt), cùng biểu thức nr/ni/dr/di/mag/log10,
   cùng thứ tự cộng section 0..6 và cộng sau tổng band (ps rồi s+=ps, đúng
   như s+=psychoDbAt). Khi PSY bypass thì psyCs=null, đường đi không đổi.
   Lab Node trên hàm thật (lượt 16:41, chạy 2 lần, 8 fixture 10/20 band,
   phẳng, loud/notch/bypass, 48/44,1/96 kHz): taps giống từng bit (nDiff=0,
   tổng taps bằng nhau tới chữ số cuối) ở cả 8 fixture × 2 lần; số phép
   tính mỗi lần dựng (loud+notch): cos 17427→3084, sin 16404→2061,
   log10/sqrt/pow không đổi; tốc độ 52,2→33,2 ms (10 band loud+notch),
   70,7→53,8 ms (20 band loud+notch), 35,6→18,2 ms (phẳng loud+notch),
   49,5→41,1 ms (notch-only), 51,6→33,1 ms (@44,1k) — nhanh hơn
   1,20–1,96× khi psycho bật (lần 2: 1,20–1,96×); psy-bypass không đổi
   (18,2→18,3 ms). Không chạm solver/WASM/QA — FIR chỉ dựng taps chập,
   aeV1/aeV2/aeV3 không đổi theo cấu trúc. Ý tưởng lượt kế: hướng A — đo tỉ
   lệ thắng/chi phí từng nhánh đệ quy (anchored/dual/rcDual) trên kho rộng
   hơn; hoặc hướng D — đo lại tốc độ dựng FIR sau vá này. --- */
/* --- Mở rộng 2026-11-09 (vòng tự động 18:07, hướng D): bỏ Math.sqrt trong
   buildFirTaps — 20·log10(√(num/den)) = 10·log10(num/den) đúng trong số thực;
   kẹp tương đương (max(1e-9,mag) ↔ max(1e-18,num/denC), cùng cho -180 dB;
   num=0 vẫn -180 dB như cũ), áp cho cả vòng band và vòng psycho inline.
   Lab Node trên hàm thật, file thường (lượt 18:07, chạy 2 lần check + 2 lần
   time, 8 fixture 10/20 band, phẳng, loud/notch/bypass, 48/44,1/96 kHz):
   taps giống từng bit ở cả 8 fixture (nDiff=0, tổng taps bằng nhau tới chữ
   số cuối), kể cả 3 fixture stress ±15 dB, Q 0,1/30, L=2047/4095; tốc độ
   1,40→1,28 ms (10 band loud+notch), 2,10→1,87 ms (20 band loud+notch),
   0,86→0,81 ms (psy-bypass), 2,08→1,85 ms (@96k) — nhanh hơn 1,05–1,12×
   (lần 2: 1,05–1,15×), ổn định 8/8 fixture cả 2 lần. Ứng viên mảng hệ số
   phẳng (Float64Array) bị bác: chậm hơn 0,92–0,96× ở 7/8 fixture (chi phí
   cấp phát + kiểm tra biên vượt lợi ích tra thuộc tính). Không chạm solver/
   WASM/QA — FIR chỉ dựng taps chập, taps giống từng bit nên aeV1/aeV2/aeV3
   không đổi theo cấu trúc. Ý tưởng lượt kế: hướng D — đo lại tốc độ dựng
   đồ thị (drawGraph) sau khi specDraw đã có LUT; hoặc hướng C — rà soát
   loudFitError trên lưới phon. --- */
/* --- Mở rộng 2026-11-09 (vòng tự động 19:13, hướng D): lượng giác truy hồi
   trong vòng bin của buildFirTaps — ÁP DỤNG, có cải thiện. fq = k·fs/N tăng
   đều theo k (trừ k=0 bị kẹp f<10→10 Hz và k≥2044 bị chặn 0,499·fs) nên góc
   w = 2π·fq/fs tăng đều một bước Δw = 2π/N: cw/sw tại k=1 tính trực tiếp
   cos/sin(Δw), các k=2..2043 suy bằng truy hồi góc đôi
   (cos/sin((k+1)Δw) từ cos/sin(kΔw) — cùng cách fft() trong file đã dùng
   cho twiddle), chỉ khi k∈[1,2043] và f≥10 (không bị kẹp/chặn); k=0 và
   k≥2044 tính trực tiếp như cũ. cw2/sw2 dùng đúng biểu thức cũ trên cw/sw
   mới. Lab Node trên hàm thật, file thường nối liền (lượt 19:13, chạy 4 lần,
   6 fixture 10/20 band, phẳng, loud/notch/bypass, 48/44,1/96 kHz,
   L=1023/2047/4095, 150 rep xen kẽ xoay thứ tự/fixture): taps lệch tối đa
   1,9e-12 tương đối so với đỉnh (44,1 kHz; 2,3e-13 ở 48 kHz, 0 ở 96 kHz và
   phẳng — do góc truy hồi lệch tích lũy ~1e-13 rad sau 2043 bước), tối đa
   23/4095 taps khác (toàn ở rìa cửa sổ Hann, lệch ~1 ulp float32), 0 NaN,
   tính đối xứng taps giữ nguyên; số lần gọi cos/sin trong vòng bin
   4098 → 2 (còn lại là vòng window + rbjCoeffs); profile: vòng bin ~1,23 ms
   trong tổng ~1,42 ms (fft 4096 ~0,15 ms, window ~0,04 ms). Tốc độ
   1,04–1,12× ở 5 fixture có band (tối thiểu 1,035× ở 20 band qua 4 lần chạy)
   và 1,24–1,26× ở phẳng (không còn log10, trig chiếm phần lớn); nhanh hơn ở
   6/6 fixture trong cả 4 lần chạy. Ứng viên P1 (Math.pow(10,s/20) →
   Math.exp(s·LN10/20)) BỊ BÁC dù taps giống từng bit ở cả 6 fixture: tỉ lệ
   đảo dấu giữa các lần chạy (lần 2: 0,974–0,997×, chậm hơn gốc ở cả 6
   fixture; lần 1: 1,015–1,123×) — cùng lớp lỗi như Math.log vòng 18:56, nên
   không áp P1/P12, chỉ áp P2. Không chạm solver/WASM/QA — FIR chỉ dựng taps
   chập, kiểm chứng QA FIR so chập phân vùng với chập trực tiếp trên cùng taps
   nên tự nhất quán; aeV1/aeV2/aeV3 không đổi theo cấu trúc. Ý tưởng lượt kế:
   hướng A — rà soát aeSolveSingle trên tai nghe thực tế trong DB; hoặc hướng
   D — đo lại tốc độ dựng đồ thị (drawGraph) sau khi buildFirTaps nhanh hơn. --- */
/* --- Mở rộng 2026-11-09 (vòng tự động 20:20, hướng B): đáp tuyến vòng bin
   của buildFirTaps tính bằng TÍCH TUYẾN TÍNH thay tổng log — ÁP DỤNG, có cải thiện.
   Đẳng thức thực: re[k] = 10^(Σ 10·log10(c_i)/20) = √(Π c_i), c_i = max(1e-18, num_i/den_i)
   (mỗi c_i = |H_i|² tại bin, kẹp đúng như cũ). Nay mỗi band/section psycho nhân vào lin
   thay vì cộng 10·log10, cuối bin chỉ 1 sqrt: log10 34.833 → 0, pow 2.066 → 0 (F1),
   sqrt 4 → 2.049 mỗi lần dựng; không chạm solver/WASM/QA — FIR chỉ dựng taps chập.
   Lab Node trên hàm thật (lượt 20:20, chạy 2 lần độc lập, 8 fixture lần 1 + F9 cực đoan
   20 band thêm ở lần 2; 10/20 band, phẳng/loud+notch/stress ±15 Q0.1/30, 44,1/48/96 kHz,
   L=1023/2047/4095, cực đoan F7/F8/F9 10–20 band 20 Hz Q30 ±15 @96k): taps GIỐNG TỪNG BIT
   ở mọi fixture cả 2 lần (maxRel 0, nDiff 0, 0 NaN, đối xứng giữ nguyên); P3a nhanh hơn
   gốc ở mọi fixture cả 2 lần:
   lần 1: 3,34–4,35× (F1 4,389→1,169 ms, F2 6,557→1,507 ms), lần 2: 2,89–3,57×
   (F1 3,344→1,092 ms, F2 4,907→1,376 ms); F3 phẳng chỉ 1,11–1,13× (không band hoạt động,
   chỉ bớt 2.049 pow). P3b (tích sqrt từng band) cũng giống từng bit nhưng chậm hơn P3a ở
   mọi fixture cả 2 lần (1,65–1,80× lần 1; 2,65–3,19× lần 2) nên không chọn.
   An toàn tràn: mỗi c_i = |H_i|² ≤ ~31,6 (+15 dB/band, kẹp gain ±30) nên tích ≤ ~10^40 với
   tối đa 27 section (20 band + 7 psycho), xa 1e308; F9 20 band cực đoan hữu hạn, taps giống
   từng bit. Underflow chỉ khi đáp tuyến < ~1e-308 (suy hao > 6.160 dB) — dưới ulp float32,
   không ảnh hưởng taps. Thời gian tuyệt đối lần này cao do máy tải nặng (lượt quét kho chạy
   song song ~96% CPU) — tỉ lệ đo xen kẽ xoay thứ tự vẫn ổn định cả 2 lần.
   Ý tưởng lượt kế: hướng B — truy hồi lượng giác trong vòng window Hann (2.047 lần Math.cos)
   hoặc đo lại profile 3 pha sau P3a; hoặc hướng D — đo measureFps/specDraw trên phổ thật. --- */
/* --- Mở rộng 2026-11-09 (vòng tự động 20:30, hướng B): truy hồi lượng giác
   trong vòng window Hann của buildFirTaps — ÁP DỤNG, có cải thiện. Góc cửa sổ
   θ = 2π·i2/(L-1) tăng đều một bước Δ = 2π/(L-1) nên cos/sin truy hồi từ
   (1,0) bằng phép quay (cùng cách vá truy hồi vòng bin 19:13): Math.cos
   trong vòng window 2.047 → 2 lần mỗi lần dựng (F1: tổng cos 2.084 → 21,
   còn lại là vòng bin + rbjCoeffs; chênh pow/sin giữa các lượt đếm chỉ do
   cache BAND_CC/PSY_CC đã nạp ở lượt base, không phải chênh lệch thật).
   Lab Node trên hàm thật (lượt 20:30, chạy 2 lần độc lập, 9 fixture như
   20:20, 10/20 band, phẳng, loud+notch, stress ±15 Q0.1/30, 44,1/48/96 kHz,
   L=1023/2047/4095, 100 rep xen kẽ xoay thứ tự): taps giống từng bit ở F3
   phẳng, còn lại lệch tối đa 1,8e-15 tương đối so với đỉnh (1–2 taps ở rìa
   cửa sổ, ~1 ulp float32 do win cuối ≈1e-15 thay vì đúng 0), 0 NaN, đối xứng
   giữ nguyên (≤1,0e-15); microbench vòng window riêng nhanh hơn 4,4–6,4×
   (L2047: 0,132→0,024 ms; L4095: 0,265→0,048 ms); dựng FIR đầy đủ nhanh hơn
   ở 9/9 fixture cả 2 lần: lần 1: 1,06–1,29× (F1 1,236→1,085 ms, F3
   0,731→0,584 ms, F5 L4095 1,342→1,039 ms), lần 2: 1,05–1,25×. W2 (W1 +
   idx tăng dần thay modulo) không nhanh hơn W1 chắc chắn ở lần nào nên
   không áp — modulo không đáng kể so với cos. Không chạm solver/WASM/QA —
   FIR chỉ dựng taps chập; aeV1/aeV2/aeV3 không đổi theo cấu trúc.
   Ý tưởng lượt kế: hướng D — đo measureFps/specDraw trên phổ thật; hoặc
   hướng B — đo lại profile 3 pha sau khi vòng window nhanh hơn. --- */
/* --- Mở rộng 2026-11-09 (vòng tự động 20:42, hướng B): đo lại profile 3 pha
   của buildFirTaps sau vá 20:20/20:30 + THỬ P4a (|H|^2 dạng đa thức cos) — BỊ BÁC,
   không áp vá code. Profile (lab Node trên hàm thật, 9 fixture, 150 rep xen kẽ
   xoay thứ tự, chạy 2 lần; taps bản profile giống từng bit với base ở cả 9 fixture):
   vòng bin 55–70% khi band hoạt động (F1 55%, F2 64–65%, F9 69–70%; phẳng F3 chỉ
   19–20%), FFT 25–39% (phẳng F3 58–61%), window Hann 1–3%, setup 1–13%
   (0,011–0,076 ms tuyệt đối); tổng dựng 0,53–1,35 ms tùy fixture.
   P4a: |b0+b1 z^-1+b2 z^-2|^2 = K0+K1 cos w+K2 cos 2w, mẫu số D0+D1 cos w+D2 cos 2w,
   K/D tính 1 lần/band+section ở setup — vòng bin 12 nhân+6 cộng → 4 nhân+4 cộng+1 chia.
   Tốc độ chỉ 1,04–1,10× ở lần 1 và KHÔNG ổn định (lần 2: F1 0,92×, F3 1,01×).
   Sai số: taps lệch tới 9,3e-6 tương đối (F9 cực đoan), 3,1e-6 (F7), 1,5e-8 (F2),
   3,8e-9 (F1); taps float32 (dạng worklet nhận) khác ở ~99% taps ngay cả fixture
   thường (tuyệt đối ≤1,5e-8; F7/F9 tới 1,0e-4/3,0e-4). Nguyên nhân: triệt tiêu thảm
   khốc — peaking 20 Hz Q30 +15 @96k có điểm notch sâu (num≈1,9e-14, den≈9,5e-16
   tại f≈20,1 Hz) làm |H|^2 dạng cos-poly sai tương đối tới vô cùng, trong khi công
   thức trực tiếp (tổng bình phương, luôn ≥0) giữ đúng. Không đạt chuẩn taps gần
   như giống từng bit của dự án (≤1,8e-15 như vòng 20:30) nên bác, KHÔNG áp.
   Ý tưởng lượt kế: hướng B — cache bảng twiddle cho fft() (pha FFT chiếm 25–61%
   tổng dựng); hoặc hướng D — đo measureFps/drawGraph trên phổ thật. --- */
/* --- Mở rộng 2026-11-09 (vòng tự động 22:27, hướng B): THỬ P5 (|H|^2 dạng đa
   thức cos LAI GHÉP + rơi về công thức trực tiếp) — BỊ BÁC, không áp vá code.
   P4a (20:42) dùng cos-poly thuần bị triệt tiêu thảm khốc ở notch sâu; P5 giữ
   poly (num=N0+N1*cw+N2*cw2, den=D0+D1*cw+D2*cw2, hệ số tính 1 lần/band+section
   ở setup, mảng phẳng Float64Array) NHƯNG nếu num<1e-2*N0 hoặc den<1e-2*D0 thì
   tính lại bằng công thức trực tiếp (tổng bình phương, giống từng bit với base).
   Chặn sai số: |sai poly| ~vài ulp của hạng tử <=~2*N0 nên với num>=1e-2*N0 sai
   tương đối <=~2e-13, dưới ulp float32 ~5 bậc.
   Lab Node trên hàm thật (lượt 22:27, chạy 2 lần độc lập, 9 fixture như 20:20/
   20:30, 100 rep xen kẽ xoay thứ tự): CHÍNH XÁC ĐẠT — taps Float32Array GIỐNG
   HỆT ở cả 9 fixture cả 2 lần (maxRel=0, nDiff=0, 0 NaN; đối xứng giữ nguyên,
   vd F1 1,78e-15 cả hai). Nhưng TỐC ĐỘ THUA ỔN ĐỊNH ở 9/9 fixture cả 2 lần:
   lần 1: 0,73–0,97× (F1 0,397→0,488 ms; F2 0,479→0,651 ms; F9 0,467→0,639 ms),
   lần 2: 0,74–0,98× (F1 0,498→0,587 ms; F2 0,478→0,651 ms; F9 0,474→0,641 ms);
   cả F3 phẳng (không band, không psycho, fallback=0) cũng chậm hơn 0,97–0,98×.
   Chẩn đoán: (a) nạp mảng phẳng `_np[6*i+...]` + số học chỉ số tốn hơn nạp
   thuộc tính đơn hình `c.b0` của V8 — cùng lớp với twiddle-cache (20:50) và
   mảng hệ số phẳng (18:07) từng bị bác; (b) 2 so sánh/nhánh thêm mỗi band-bin;
   (c) fallback chạm NHIỀU hơn ước tính — 7.726–16.592 lần/dựng (~22–35% lượt
   đánh giá section), tức công thức trực tiếp vẫn phải trả thêm trên diện rộng;
   (d) 4 lần cấp phát Float64Array ở setup đã tốn ~8 µs ngay cả khi phẳng.
   Kết luận: chi phí mỗi band-bin nằm ở nạp dữ liệu/nhánh/chia, không phải số
   phép nhân — đa thức cos không cứu được trên V8. KHÔNG thử lại mọi biến thể
   cos-poly cho buildFirTaps (P4a thuần + P5 lai đều bị bác).
   NHÁNH B TẠM DỪNG sau 3 lượt không vá liên tiếp (20:42 P4a, 20:50 twiddle,
   22:27 P5) — chuyển sang nhánh C/D. Không chạm solver/WASM/FIR/QA.
   Ý tưởng lượt kế: hướng C — rà soát isoPhonFromSpl trên lưới phon (ý tưởng
   treo từ 13:08/20:19); hoặc hướng D — đo measureFps/specDraw trên phổ thật. --- */
/* (vòng tự động 18:54, hướng B — ÁP DỤNG, vá code): kẹp mẫu số/tỉ lệ trong vòng bin của buildFirTaps bằng Math.max thay cho ternary + kiểm tra NaN — _den>1e-24?_den:(_den===_den?1e-24:NaN) tương đương Math.max(1e-24,_den) và _r>1e-18?_r:(_r===_r?1e-18:NaN) tương đương Math.max(1e-18,_r) trên mọi double (kể cả NaN/±Infinity/-0/subnormal, kiểm chứng scalar + parity 301/301 trên buildFirTaps thật), áp cho cả vòng band và vòng psycho; thứ tự tính nr/ni/dr/di và phép nhân lin giữ nguyên từng toán hạng nên taps GIỐNG TỪNG BIT theo cấu trúc. Khác hướng đã bác: hoist fs/N (14:54, lệch bit ở fs cực đoan + nhiễu bench) — lượt này không đổi cách tính tần số bin, chỉ đổi dạng kẹp đã tương đương toán học. Lab: hidden_files/run_20261124_1854_B/. */
/* (vòng tự động 21:42, hướng B — ÁP DỤNG, vá code): memoize kết quả buildFirTaps theo lần gọi cuối (FIR_TAPS_LAST) — ở chế độ FIR, mọi updateAll(true) (kéo pre-amp/volume/bypass, đổi preset không đổi band...) đều gọi pushFir -> buildFirTaps (2049 bin + FFT 4096, ~1 ms) dù hệ số band/psycho không đổi; nay nếu fs/L và danh sách hệ số hiệu lực (bandCoeffs cho band đang bật — bandCoeffs giữ nguyên tham chiếu khi tham số không đổi, null cho band tắt/gain 0) + tham chiếu psychoCoeffs(fs) (PSY_CC giữ nguyên tham chiếu khi trạng thái psycho không đổi) khớp lần gọi trước thì trả lại đúng object taps đã tính. Hai caller duy nhất (pushFir gửi qua postMessage = clone; QA partitioned-convolution chỉ đọc taps[k]) không mutate taps nên trả lại đúng object là an toàn. Mọi trường hợp khác (đổi band/fs/L/psycho/số band) tính lại như cũ; lỗi khi dựng khóa (vd band null) rơi về đường gốc nguyên vẹn (ném đúng TypeError như cũ). Lab Node trên hàm thật trích verbatim (hidden_files/run_20261127_2129_B/lab/, 2 lần bench độc lập): parity 240/240 GIỐNG TỪNG BIT (Buffer taps; gồm 10/20 band, psycho bật/tắt/bypass, fs 0/NaN/Infinity/âm, L 0/1/2/255..4097, cực đoan NaN/±Infinity/-0/subnormal/1e308, đổi gain rồi đổi lại, đổi số band, 60 fuzz ×3 bước, null-band ném đúng TypeError, ngữ cảnh thiếu PSY 3/3) + kiểm tra identity (lặp lại trả đúng object, đổi trạng thái trả object mới); tốc độ paired-median xen kẽ 15 vòng: hit 813x/777x thắng 15/15 cả 2 lần, hit20 947x/945x thắng 15/15, mixed 1,97x/2,00x thắng 15/15, miss (đổi gain mỗi lần) 0,992x/0,998x trung tính trong nhiễu (control old/old 0,995x/1,010x — không hồi quy đường kéo node). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm C. */
var FIR_TAPS_LAST = null; /* (vòng tự động 03:54, hướng B — ÁP DỤNG, vá code): khai báo biến cache memoize của buildFirTaps (đã được tham chiếu từ vòng 21:42 nhưng chưa từng khai báo var trong bất kỳ bản nào) — trong strict mode, lần đọc đầu tiên ném ReferenceError bị try/catch nuốt (_fcOk đã đặt true trước đó) rồi dòng gán cuối hàm ném ReferenceError ra ngoài khiến buildFirTaps ném lỗi ở MỌI lần gọi và chế độ FIR không bao giờ gửi được taps; khai báo null trước hàm sửa lỗi ném và kích hoạt đúng memoize đã thiết kế (trả lại đúng object taps khi fs/L/hệ số/psycho không đổi, tính lại như cũ khi đổi). Lab Node trên hàm thật trích verbatim (hidden_files/run_20261128_0354_B/lab/, 2 lần bench độc lập): bug-repro OLD ném ReferenceError 2/2 lần gọi, NEW parity 100/100 (hit==forced-miss-ref từng bit gồm fs sweep 0/NaN/Infinity/âm, L 0..4097, psycho active/bypass/change, gain-back, count/fs/L-change miss, null-band ném đúng TypeError, 60 fuzz, determinism); tốc độ hit median 0,0002–0,0005 ms so với miss-compute 0,315–0,333 ms (732–1300×), đường miss không đổi (cùng code tính). Không chạm solver/WASM/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm C. */
/* --- Vòng tự động 10:00 ngày 2026-12-03, hướng B — ÁP DỤNG, vá code (Patch 1 buildFirTaps L chẵn, ủy quyền 2026-12-03 09:47): L chẵn (1024/256/64/2) trước đây cho 0% taps hữu hạn vì half=(L-1)/2 phân số → idx phân số → re[idx] undefined → toàn bộ taps NaN. Vá: nội suy tuyến tính IR tại vị trí phân số i2-half — L lẻ (frac=0) lấy đúng re[idx] như cũ nên GIỐNG TỪNG BIT; L chẵn (frac=0.5) lấy trung bình 2 mẫu kề, cho taps hữu hạn 100% và đối xứng quanh tâm nửa mẫu (group delay (L-1)/2). Lab Node trên hàm thật trích verbatim, bench phẳng single-realm (hidden_files/run_20261203_1000_B/lab/, 2 lần chạy độc lập, DETERMINISM_IDENTICAL khi bỏ dòng TIMING): odd parity 63/63 GIỐNG TỪNG BIT (3 scenario × 3 fs × L 1/3/255/511/1023/2047/4097, Object.is từng phần tử); even L 2/4/64/256/1024/2048/4096 × 3 scenario: old 0% finite → new 100% finite, đối xứng max |t[i]-t[L-1-i]| ≤ 1,7e-16 (L≥64), flat L=1024 cặp tâm bằng nhau tuyệt đối; cache-hit giữ nguyên object, cache-miss tính lại bit-identical; timing paired-median xen kẽ 15 vòng: L=1023 1,03–1,05× (trung tính), L=1024 3,1–3,6×. Production dùng firLen=1023 (lẻ) nên đường hiện hành không đổi. Không chạm solver/WASM/QA logic; aeV3 không đổi theo cấu trúc (không đo lại trên VM; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm C. --- */
function buildFirTaps(fs, L){
  var _fcRefs = null, _fcPsy = null, _fcOk = false;
  try {
    var _nB = bands.length;
    var _refs = new Array(_nB);
    for (var _ci = 0; _ci < _nB; _ci++){
      var _b = bands[_ci];
      _refs[_ci] = (_b.on && !(_b.gain===0 && (_b.type==="peaking" || _b.type==="lowshelf" || _b.type==="highshelf"))) ? bandCoeffs(_ci, fs) : null; /* (vòng tự động 07:08, hướng B): guard gain 0 chỉ 3 họ peaking/shelf, như bandCoeffs. */
    }
    /* (vòng tự động 09:54, hướng B — ÁP DỤNG, vá code): dùng psyCoeffsFast thay cho psychoCoeffs trong fingerprint memoize của buildFirTaps (và thân hàm) — psychoCoeffs dựng chuỗi khóa (nối chuỗi + join, ~0,94 µs/lần đo single-realm) mỗi lần gọi kể cả khi trúng cache PSY_CC, trong khi psyCoeffsFast so fingerprint trạng thái PSY bằng === từng trường và trả lại đúng mảng đã cache; mọi trường hợp khác rơi về psychoCoeffs gốc nguyên vẹn (kể cả NaN tự trượt fingerprint, cur chuẩn hoá, lỗi ném) nên taps GIỐNG TỪNG BIT theo cấu trúc. Đây là điểm gọi buildFirTaps chưa được phủ bởi fingerprint 08:24 (totalDbAt/gridTotalDb). Lab Node trên hàm thật trích verbatim (hidden_files/run_20261128_0954_B/lab/, 2 lần bench độc lập): parity 384/384 GIỐNG TỪNG BIT (Object.is/Buffer taps; gồm 0/1/10/20 band × psycho bật/tắt × fs 44100/48000/96000/0/NaN × L 0/1/255/511/1023/4097, cache-hit identity, mutate psycho/band, null-band ném đúng TypeError, NaN-cur, bypassAll); tốc độ single-realm paired-median xen kẽ 21 vòng: psyCoeffsFast vs psychoCoeffs lần 1 39,22× thắng 21/21, lần 2 40,14× thắng 21/21; fingerprint buildFirTaps (bandCoeffs loop + psycho) lần 1 4,56× thắng 21/21, lần 2 4,76× thắng 21/21 — tiết kiệm ~0,85 µs/lần gọi hit. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm C. */
    var _psyRef = (typeof PSY !== "undefined" && PSY && !PSY.bypassAll && typeof psychoDbAt === "function") ? psyCoeffsFast(fs) : null;
    _fcRefs = _refs; _fcPsy = _psyRef; _fcOk = true;
    if (FIR_TAPS_LAST && FIR_TAPS_LAST.fs === fs && FIR_TAPS_LAST.L === L && FIR_TAPS_LAST.psyRef === _psyRef && FIR_TAPS_LAST.refs.length === _refs.length){
      var _same = true;
      for (var _cj = 0; _cj < _refs.length; _cj++) if (FIR_TAPS_LAST.refs[_cj] !== _refs[_cj]){ _same = false; break; }
      if (_same) return FIR_TAPS_LAST.taps;
    }
  } catch (e) {}
  var N=4096, re=new Float64Array(N), im=new Float64Array(N), k, f, i;
  var nB=bands.length, cc=new Array(nB), act=new Array(nB);
  for (i=0;i<nB;i++){ act[i]=bands[i].on && !(bands[i].gain===0 && (bands[i].type==="peaking" || bands[i].type==="lowshelf" || bands[i].type==="highshelf")); cc[i]=act[i]?bandCoeffs(i,fs):null; } /* (vòng tự động 07:08, hướng B): guard gain 0 chỉ 3 họ peaking/shelf, như bandCoeffs. */
  var hasPsy=(typeof PSY!=="undefined" && PSY && !PSY.bypassAll && typeof psychoDbAt==="function");
  var psyCs = hasPsy ? psyCoeffsFast(fs) : null; /* hoist: 1 lan/goi thay vi 2049 lan trong psychoDbAt; vòng tự động 09:54 hướng B: psyCoeffsFast thay psychoCoeffs (xem comment fingerprint phía trên) */
  /* (vong tu dong 04:24, huong B): loc san mang he so dang hoat dong MOT lan truoc vong k (2049 diem) — actCc/psyAct giu nguyen thu tu band/section goc nen day nhan lin giong tung bit; vong trong khong con kiem tra act[i]/PSY_ID va doc cc[i] theo chi so thưa. */
  var actCc=[], _ai;
  for (_ai=0;_ai<nB;_ai++) if (act[_ai]) actCc.push(cc[_ai]);
  var psyAct=null;
  if (hasPsy){ psyAct=[]; for (var _pi=0;_pi<psyCs.length;_pi++) if (psyCs[_pi]!==PSY_ID) psyAct.push(psyCs[_pi]); }
  /* (vong tu dong 08:24, huong B): phang hoa he so thanh 5 mang so song song MOT lan truoc vong k — vong trong doc actB0[i]/... va psyB0[pi]/... (so thuan) thay vi nap 5 thuoc tinh object c.b0..a2 moi diem luoi x moi band; gia tri sao chep nguyen ven (number) va bieu thuc nr/ni/dr/di + thu tu nhan lin giu nguyen tung ky tu nen giong tung bit. actCc/psyAct giu nguyen cho tuong thich. */
  /* (vong tu dong 03:14, huong B - AP DUNG, va code): tien cap phat 5 mang he so phang actB0..actA2 (va psyB0..psyA2) bang new Array(n) + ghi chi so thay vi [] + push tung phan tu trong buildFirTaps - cung gia tri sao chep nguyen ven, cung thu tu, vong bin doc so thuan nhu cu nen taps GIONG TUNG BIT theo cau truc. Lab Node ham that trich verbatim flat single-realm (hidden_files/run_20261214_0314_B/lab/, 2 process): parity 247/247 + psy 6/6 Object.is tung tap (0/1/10/20/31 band x fs 8000..96000/0/NaN/Inf x L 0..4097 chan/le, band tat/gain 0, cuc doan, fuzz 40, cache-hit identity); ABBA paired-median 15 vong x2: 20band L1023 1,0018x/1,0060x, 31band 1,0244x/1,0136x, 10band 1,0093x/1,0243x, 20band L4095 1,0143x/1,0045x - thang ca 8 o. Ung vien rbjCoeffs locals cung luot bi bac (parity 61904/61904 nhung toc do ~0,95-1,07x khong on dinh). Khong cham solver/WASM/QA logic; aeV3 khong doi theo cau truc (gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. Luot ke: nhom C. */
  var _nAct=actCc.length;
  var actB0=new Float64Array(_nAct),actB1=new Float64Array(_nAct),actB2=new Float64Array(_nAct),actA1=new Float64Array(_nAct),actA2=new Float64Array(_nAct),_fi,_fc,_firNum=true;
  var actBm2=new Float64Array(_nAct),act2B2=new Float64Array(_nAct),act1mA2=new Float64Array(_nAct),act2A2=new Float64Array(_nAct),_firFin=true;
  for(_fi=0;_fi<_nAct;_fi++){ _fc=actCc[_fi]; actB0[_fi]=_fc.b0; actB1[_fi]=_fc.b1; actB2[_fi]=_fc.b2; actA1[_fi]=_fc.a1; actA2[_fi]=_fc.a2; actBm2[_fi]=_fc.b0-_fc.b2; act2B2[_fi]=2*_fc.b2; act1mA2[_fi]=1-_fc.a2; act2A2[_fi]=2*_fc.a2; if(!isFinite(_fc.b0+_fc.b1+_fc.b2+_fc.a1+_fc.a2)) _firFin=false; if(typeof _fc.b0!=="number"||typeof _fc.b1!=="number"||typeof _fc.b2!=="number"||typeof _fc.a1!=="number"||typeof _fc.a2!=="number") _firNum=false; }
  if(!_firNum){ actB0=new Array(_nAct);actB1=new Array(_nAct);actB2=new Array(_nAct);actA1=new Array(_nAct);actA2=new Array(_nAct);actBm2=new Array(_nAct);act2B2=new Array(_nAct);act1mA2=new Array(_nAct);act2A2=new Array(_nAct); for(_fi=0;_fi<_nAct;_fi++){ _fc=actCc[_fi]; actB0[_fi]=_fc.b0; actB1[_fi]=_fc.b1; actB2[_fi]=_fc.b2; actA1[_fi]=_fc.a1; actA2[_fi]=_fc.a2; actBm2[_fi]=_fc.b0-_fc.b2; act2B2[_fi]=2*_fc.b2; act1mA2[_fi]=1-_fc.a2; act2A2[_fi]=2*_fc.a2; } }
  var psyB0=null,psyB1=null,psyB2=null,psyA1=null,psyA2=null;
  var psyBm2=null,psy2B2=null,psy1mA2=null,psy2A2=null;
  if (hasPsy){ var _nPsy=psyAct.length; psyB0=new Float64Array(_nPsy);psyB1=new Float64Array(_nPsy);psyB2=new Float64Array(_nPsy);psyA1=new Float64Array(_nPsy);psyA2=new Float64Array(_nPsy); psyBm2=new Float64Array(_nPsy);psy2B2=new Float64Array(_nPsy);psy1mA2=new Float64Array(_nPsy);psy2A2=new Float64Array(_nPsy); var _psyNum=true; for(_fi=0;_fi<_nPsy;_fi++){ _fc=psyAct[_fi]; psyB0[_fi]=_fc.b0; psyB1[_fi]=_fc.b1; psyB2[_fi]=_fc.b2; psyA1[_fi]=_fc.a1; psyA2[_fi]=_fc.a2; psyBm2[_fi]=_fc.b0-_fc.b2; psy2B2[_fi]=2*_fc.b2; psy1mA2[_fi]=1-_fc.a2; psy2A2[_fi]=2*_fc.a2; if(!isFinite(_fc.b0+_fc.b1+_fc.b2+_fc.a1+_fc.a2)) _firFin=false; if(typeof _fc.b0!=="number"||typeof _fc.b1!=="number"||typeof _fc.b2!=="number"||typeof _fc.a1!=="number"||typeof _fc.a2!=="number") _psyNum=false; } if(!_psyNum){ psyB0=new Array(_nPsy);psyB1=new Array(_nPsy);psyB2=new Array(_nPsy);psyA1=new Array(_nPsy);psyA2=new Array(_nPsy);psyBm2=new Array(_nPsy);psy2B2=new Array(_nPsy);psy1mA2=new Array(_nPsy);psy2A2=new Array(_nPsy); for(_fi=0;_fi<_nPsy;_fi++){ _fc=psyAct[_fi]; psyB0[_fi]=_fc.b0; psyB1[_fi]=_fc.b1; psyB2[_fi]=_fc.b2; psyA1[_fi]=_fc.a1; psyA2[_fi]=_fc.a2; psyBm2[_fi]=_fc.b0-_fc.b2; psy2B2[_fi]=2*_fc.b2; psy1mA2[_fi]=1-_fc.a2; psy2A2[_fi]=2*_fc.a2; } } }
  var _dw = 2*Math.PI/N, _cdw = Math.cos(_dw), _sdw = Math.sin(_dw);
  var _rcw = 0, _rsw = 0, _recBad = false; /* (vòng tự động 15:54, hướng B — ÁP DỤNG, vá code): sửa lệch pha truy hồi lượng giác ở fs<40960 — khi fs/4096<10 (fs<40960) điểm k=1 rơi vào nhánh else (fq=10) đặt _rcw/_rsw theo cos/sin(2π·10/fs) thay vì cos/sin(2π/N), khiến mọi k≥2 dùng truy hồi bị lệch pha hằng δw=2π(10/fs−1/N) (đáp tuyến FIR dịch ~10−fs/4096 Hz; đo oracle parity lệch tới 5,9e-3 tại fs=22050). Cờ _recBad khóa truy hồi khi k=1 đã rơi vào else → dùng cos/sin trực tiếp mọi k (đúng hợp đồng). Đường fs≥40960 (gồm mặc định 48000) không bao giờ đặt cờ nên GIỐNG TỪNG BIT. Lab single-realm (hidden_files/run_20261205_1554_B/lab/): oracle parity 108/108 lưới + fuzz 200 trước vá 12 fail toàn fs<40960, sau vá PASS toàn bộ; bit-identity old/new 100% tại fs≥40960. */
  var _fCap = fs*0.499;
  /* (vòng tự động 08:46, nhóm B — ÁP DỤNG v312): không band hoạt động và không section psycho hoạt động thì lin=1 tại mọi bin nên re[k]=sqrt(1)=1 và gương re[N-k]=1, tức toàn bộ re là 1 — re.fill(1) thay vòng 2049 bin (truy hồi lượng giác + gương), fft/cửa sổ Hann giữ nguyên nên taps giống từng bit; có band/psycho hoạt động thì vòng bin gốc nguyên vẹn. */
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
    var lin=1; /* P3a 20:20: tich tuyen tinh thay tong log — 10^(S 10*log10(c)/20) = sqrt(Pi c) */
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
  /* (vong tu dong 16:05 2026-12-14, nhom B - AP DUNG v357): vong cua so Hann buildFirTaps
     L nguyen duong dung chi so cuon _idx (tang 1, tru N khi vuot) thay Math.floor + 2 lan
     modulo moi tap; L le _samp=re[_idx] nhu cu, L chan _samp=re[_idx]*0.5+re[_idx1]*0.5 dung
     bieu thuc noi suy frac=0.5 cu (nhan 0.5 chinh xac) nen taps GIONG TUNG BIT; L la
     (phan so/NaN/Inf/<=0) roi ve vong goc nguyen ven o duoi. Lab flat single-realm
     (hidden_files/run_20261214_1605_B/lab/lab3.js+lab3b.js): parity 68657/68657 Object.is
     (L 0..20000 chan/le + la, re chua NaN/-0); bench ABBA 15 vong x2 process sach:
     L1023 3,569/3,491x, L4097 3,834/4,163x, L4096 1,945/1,889x thang 15/15. */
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
    var win=0.5-0.5*_wcw; /* Hann, truy hoi luong giac 20:30 */
    taps[i2]=_samp*win;
    var _nwc=_wcw*_cwd-_wsw*_swd; _wsw=_wsw*_cwd+_wcw*_swd; _wcw=_nwc;
  }
  if (_fcOk) FIR_TAPS_LAST = { fs: fs, L: L, refs: _fcRefs, psyRef: _fcPsy, taps: taps };
  return taps;
}
/* --- Mở rộng 2026-11-23 (vòng tự động 20:07, hướng B — BÁC BỎ, KHÔNG vá code, chỉ thêm comment này): Lượt nhóm B (sau A 19:59, BÁC BỎ). File Drive tải về (fileId 1TAhnChBQPRlbsrMUOhq5ZF3tHWHGIvbi, sửa 20:00:27+07, 6.246.159 byte / 25.322 dòng, md5 d0b8338e6c23eaf691cc205a7ce18771, version 305) khớp từng byte bản cục bộ — không có thay đổi ngoài; backup pre-download/pre-B lưu tại ~/workspace/autoeq/backups/*2026-11-23_2004*. Ứng viên B duy nhất: gộp vòng band+psycho trong buildFirTaps thành MỘT vòng duy nhất trên mảng hệ số phẳng nối tiếp (allB0..allA2 = actB.. nối tiếp psyB.., khi không có psycho tham chiếu thẳng actB..) — vòng trong k chỉ còn một vòng lặp thay vì vòng band + nhánh/vòng psycho, mỗi phần tử vẫn tính đúng biểu thức nr/ni/dr/di + kẹp _denC/_r + lin*= như cũ nên thứ tự nhân lin và mọi double giống hệt theo cấu trúc. Lab Node trên hàm thật trích verbatim (extract.py + make_new.py + harness.js + bench.js trong hidden_files/run_20261123_2004_B/, 2 lần bench độc lập): parity 22/22 scenario GIỐNG TỪNG BIT cả 2 lần (so sánh Buffer taps; gồm 10/20 band, +psycho 7, bypass, 0 band, band tắt/gain 0, cực đoan NaN/±Inf/-0/subnormal/1e308, fs 8000/44100/48000/96000/192000/0/NaN/Inf, L 0/1/2/255/511/1023/4097, null coeff ném TypeError đúng loại cũ); tốc độ paired-median xen kẽ 15 vòng trên buildFirTaps 20 band + psycho, L=1023: lần 1 median 0,9311x thắng 0/15, lần 2 median 0,9308x thắng 3/15 — bản mới CHẬM HƠN ổn định cả 2 lần (chi phí concat mảng phẳng + vòng dài hơn không bù được việc bỏ một vòng lặp, ngược với mô phỏng vòng cô lập) → BÁC, không vá code. Không thử lại hướng gộp vòng band+psycho trong buildFirTaps. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm C. Lab: hidden_files/run_20261123_2004_B/. --- */

/* ================================================================
   MÃ NGUỒN AUDIOWORKLET — hiển thị cho người dùng xem & chạy thật
   ================================================================ */
var WORKLET_SRC = `
"use strict";
/* Web AutoEQ DSP Processor — Giai đoạn 1
   - IIR Minimum Phase: cascade 10 hoặc 20 biquad RBJ (theo chế độ số band
     của engine — bộ nhớ đệm tự đổi kích thước khi nhận bộ hệ số khác độ dài),
     Direct Form II Transposed, biến trạng thái float64 (JS number).
   - Giai đoạn 4: hệ số biquad đích được nội suy mượt theo block (lerp
     0.35/block về phía coeffsSm) và pre-amp/trim ramp 0.30/block (~8 ms):
     kéo node, đổi hệ số hay chuyển slot A/B/X đều không gây click.
   - FIR Linear Phase: Partitioned FFT Convolution (Overlap-Add) với FIR
     đối xứng, group delay = (N-1)/2 samples, hằng số: block 128 mẫu,
     FFT 256, phổ từng partition tính sẵn khi nhận taps mới; chập trực
     tiếp chỉ còn là đường dự phòng khi render quantum khác 128 mẫu.
   - Pre-amp + Look-ahead Brickwall True-Peak limiter: ước lượng đỉnh
     liên mẫu bằng nội suy windowed-sinc x16 (Blackman, hỗ trợ ±16 mẫu),
     lookahead 128 samples, envelope mượt (lookahead 111 mẫu, dốc tối đa
     0.005 dB/mẫu, release 0.0002/mẫu) luôn kẹp bởi đích của chính mẫu ra,
     trần -1.0 dBTP, linked stereo. */
var CEIL = Math.pow(10, -1.0/20);
var LA = 128; /* lookahead samples (brickwall TP limiter) */
/* Dốc gain tối đa của envelope limiter: +0.005 dB/mẫu (≈ 0.24 dB/ms ở
   48 kHz). aEnv = min(c[o+k]*R^k) đã tự giới hạn dốc theo cấu trúc (min
   trượt chiết khấu), nên nhánh hạ KHÔNG giới hạn dốc thêm: giới hạn phụ
   (max(aEnv, gr/R)) từng ngăn gain hạ kịp về aEnv trước đỉnh, gây bước
   nhảy gain ngay tại mẫu đỉnh (xem diag2). */
var LIM_SLOPE = Math.pow(10, 0.005/20);
/* Bảng hệ số nội suy windowed-sinc x16 cho bộ ước lượng true-peak:
   tpCoef[p][back], p = 0..15 (điểm con p/16 trong khoảng), back = 0..33
   (mẫu cách hiện tại back mẫu); hệ số tại khoảng kết thúc ở mẫu k là
   sinc(d)*Blackman(d/16) với d = back-17+p/16. Hai đầu bảng bằng 0 do
   cửa sổ Blackman triệt tiêu tại |d| = 16, giữ lại cho chỉ số đơn giản. */
function limCoefTable(){
  var tab=new Array(16), p, b, d, sinc, u, w; /* vong tu dong 09:54 2026-12-17 nhom B (v978): dong bo ban nhung WORKLET_SRC voi js/worklet.js v974 - tab/row tien cap phat 16/34 + gan chi so thay []+push (kich thuoc co dinh 16x34), cong thuc sinc*w giu nguyen tung bit */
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
    this.nb = 10; /* số band PEQ hiện hành: 10 hoặc 20, theo bộ hệ số main thread gửi */
    this.coeffs = [];
    for (var i=0;i<this.nb;i++) this.coeffs.push({b0:1,b1:0,b2:0,a1:0,a2:0});
    /* hệ số đang áp thực tế (được nội suy mượt về phía this.coeffs mỗi block) */
    this.coeffsSm = [];
    for (var i2=0;i2<this.nb;i2++) this.coeffsSm.push({b0:1,b1:0,b2:0,a1:0,a2:0});
    this.coeffsR = null; /* L/R doc lap (Nhom 4 v2): bo he so kenh phai; null = lien ket */
    this.msOn = false; /* Mid/Side doc lap (2026-11-06): true = ma hoa L/R thanh M/S truoc tang IIR roi giai ma lai sau tang loc */
    this.coeffsSmR = [];
    for (var i3=0;i3<this.nb;i3++) this.coeffsSmR.push({b0:1,b1:0,b2:0,a1:0,a2:0});
    this.effCoeffsL = null; this.effCoeffsR = null;
    this.preampSm = 1;
    /* trim loudness của slot A/B/X (Giai đoạn 4): áp cho MỌI đường tín hiệu
       (kể cả bypass) sau tầng EQ, ramp mượt như pre-amp */
    this.slotLin = 1; this.slotSm = 1;
    /* trạng thái DF-II Transposed: 2 kênh x số band hiện hành x (s1,s2) — float64 */
    this.s1 = []; this.s2 = [];
    for (var c=0;c<2;c++){ this.s1.push(new Float64Array(this.nb)); this.s2.push(new Float64Array(this.nb)); }
    /* FIR: chập trực tiếp (dự phòng) + Partitioned FFT Convolution (chính) */
    this.fir = null; this.firBuf = null; this.firPos = 0;
    this.firPart = null; /* {nPart, specR, specI, tailL, tailR} — phổ từng partition, FFT 256 */
    /* limiter: delay line lookahead 128 mẫu + vòng đích gain brickwall */
    this.dlyL = new Float64Array(LA); this.dlyR = new Float64Array(LA);
    this.dlyPos = 0;
    this.tgt = new Float64Array(LA); /* đích gain của từng mẫu trong delay line */
    for (var d=0;d<LA;d++) this.tgt[d]=1;
    /* lịch sử true-peak: vòng 64 mẫu/kênh (đủ cho trễ ước lượng 16 mẫu) */
    this.tpBuf = [new Float64Array(64), new Float64Array(64)];
    this.tpPos = 0; this.tpCount = 0;
    this.tpCoef = limCoefTable();
    /* envelope limiter mượt: vòng đích khoảng c[m] = min(tgt[m], tgt[m+1])
       (256 ô, đủ cho cửa sổ lookahead 111 mẫu + trễ 128 mẫu), bảng lũy thừa
       dốc R^k, và bộ đếm mẫu ra để tra đúng cửa sổ của mẫu sắp ra. */
    this.cRing = new Float64Array(256);
    for (var cr=0;cr<256;cr++) this.cRing[cr]=1;
    this.rPow = new Float64Array(112); this.rPow[0]=1;
    for (var rp=1;rp<112;rp++) this.rPow[rp]=this.rPow[rp-1]*LIM_SLOPE;
    this.outCount = 0;
    this.gr = 1;            /* gain reduction hiện tại (linear) */
    this.peakIn = 0; this.peakOut = 0; this.tp = 0; this.grDb = 0;
    this.frame = 0;
    /* --- Giai đoạn 3: Psychoacoustics ---
       xcoeffs: [6 section loudness (LS90/P200/P600/P1500/P4000/HS9000) + notch cá nhân] */
    this.xcoeffs = [];
    for (var xi=0;xi<7;xi++) this.xcoeffs.push({b0:1,b1:0,b2:0,a1:0,a2:0});
    this.xs1 = []; this.xs2 = [];
    for (var xc=0;xc<2;xc++){ this.xs1.push(new Float64Array(7)); this.xs2.push(new Float64Array(7)); }
    /* crossfeed: delay line 256 mẫu/kênh + thông thấp 1 cực cho kênh chéo */
    this.xfOn = false; this.xfMix = 0; this.xfItd = 14; this.xfLpA = 0.57;
    this.xfBufL = new Float64Array(256); this.xfBufR = new Float64Array(256);
    this.xfPos = 0; this.xfLpL = 0; this.xfLpR = 0;
    /* dynamic EQ: detector sidechain doc lap + envelope theo block (peak/RMS).
       dynOff/dynLvl: offset va muc detector cua block gan nhat, gui ve main
       thread qua dynMeter de ve duong bao realtime len do thi chinh. */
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
      else if (m.type === "xcoeffs"){ if (Array.isArray(m.coeffs) && m.coeffs.length===self.xcoeffs.length){ for (var xi=0;xi<m.coeffs.length;xi++){ var nc=m.coeffs[xi]; if (nc && isFinite(nc.b0) && isFinite(nc.b1) && isFinite(nc.b2) && isFinite(nc.a1) && isFinite(nc.a2)) self.xcoeffs[xi]=nc; } } } /* Pha C 2026-11-05: giu section cu khi he so xau — 1 section NaN lam cam toan bo ra (lab 1402: H/I rms 0.0000), giong guard crossfeed 13:44 */
      else if (m.type === "fir"){ var clTaps; if (Array.isArray(m.taps)){ clTaps=new Array(m.taps.length); for (var ti=0;ti<m.taps.length;ti++){ var tv=m.taps[ti]; clTaps[ti]=((!isFinite(tv)||Math.abs(tv)<1e-30)?0:tv); } } else { clTaps=[]; for (var ti2=0;ti2<m.taps.length;ti2++){ var tv2=m.taps[ti2]; clTaps.push((!isFinite(tv2)||Math.abs(tv2)<1e-30)?0:tv2); } } self.fir = clTaps; self.firBuf = [new Float64Array(clTaps.length), new Float64Array(clTaps.length)]; self.firPos = 0; self.firPart = self.buildFirPartitions(clTaps); } /* Pha C 2026-11-05: ve sinh taps o day (giong buildFirPartitions) de duong chap truc tiep khong cam khi tap xau */
      else if (m.type === "config"){
        self.mode = m.mode; self.bypass = m.bypass;
        self.limiterOn = m.limiterOn; self.preampLin = m.preampLin;
        if (typeof m.msOn === "boolean") self.msOn = m.msOn; /* Mid/Side (2026-11-06): chi nhan boolean; khong phai boolean/gui thieu thi giu gia tri cu (giong guard crossfeed/dyn o bien message, Pha C) */
        if (m.slotLin !== undefined) self.slotLin = m.slotLin;
        if (m.crossfeed){ self.xfOn = m.crossfeed.on; var cfMix=m.crossfeed.mix; if (isFinite(cfMix)) self.xfMix=Math.min(1,Math.max(0,cfMix)); var cfItd=m.crossfeed.itd; if (isFinite(cfItd)) self.xfItd=Math.min(255,Math.max(1,Math.round(cfItd))); var cfLpA=m.crossfeed.lpA; if (isFinite(cfLpA)&&cfLpA>0&&cfLpA<1) self.xfLpA=cfLpA; } /* Pha C 2026-11-05: kep tham so crossfeed, giu gia tri cu khi khong hop le (itd [1,255], lpA (0,1), mix [0,1]) */
        if (m.dyn !== undefined){ var clDyn=null; if (m.dyn && Array.isArray(m.dyn.list)){ var clL=[], clD=[], anyD=false; for (var di=0;di<m.dyn.list.length;di++){ var de=m.dyn.list[di], dd=(m.dyn.det&&m.dyn.det[di])||null, okD=false; if (de && de.on && dd && isFinite(de.thr) && isFinite(de.ratio) && isFinite(de.range) && isFinite(de.attack) && isFinite(de.release) && isFinite(de.freq) && de.freq>=10 && de.freq<=22000 && isFinite(de.q) && de.q>0 && de.q<=30 && isFinite(de.gain) && isFinite(dd.b0) && isFinite(dd.b1) && isFinite(dd.b2) && isFinite(dd.a1) && isFinite(dd.a2)){ okD=true; if (de.fL!==undefined && (!isFinite(de.fL)||de.fL<10||de.fL>22000)) okD=false; if (de.fR!==undefined && (!isFinite(de.fR)||de.fR<10||de.fR>22000)) okD=false; if (de.qL!==undefined && (!isFinite(de.qL)||de.qL<=0||de.qL>30)) okD=false; if (de.qR!==undefined && (!isFinite(de.qR)||de.qR<=0||de.qR>30)) okD=false; if (de.gL!==undefined && !isFinite(de.gL)) okD=false; if (de.gR!==undefined && !isFinite(de.gR)) okD=false; } if (okD){ clL.push(de); clD.push(dd); anyD=true; } else { clL.push(null); clD.push(null); } } if (anyD) clDyn={list:clL, det:clD}; } self.dyn = clDyn ? clDyn.list : null; self.detCoeffs = clDyn ? clDyn.det : null; if (!self.dyn) { self.effCoeffs = null; self.effCoeffsL = null; self.effCoeffsR = null; } } /* Pha C 2026-11-05: ve sinh dyn o bien message — 1 band xau (thr/ratio NaN, q=0) lam cam toan bo ra (lab 1402: B/D/E/J rms 0.0000); band xau tat dyn (ve EQ tinh), band tot giu nguyen; det xau cung tat band do */
      }
    };
  }
  /* Đổi số band (10 <-> 20): dựng lại toàn bộ đệm theo band ở trạng thái
     phẳng (hệ số đồng nhất, trạng thái 0) — bộ hệ số thật được main thread
     gửi ngay sau đó; không giữ trạng thái lọc cũ vì ánh xạ band đã khác. */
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
  /* Mẫu cách hiện tại 'back' mẫu trong vòng lịch sử true-peak (trước khi
     vòng quay đủ 64 mẫu, các ô chưa ghi vẫn là 0 = tín hiệu trước điểm bắt
     đầu — đúng với delay line khởi tạo 0 của limiter). */
  tpSample(ch, back){
    return this.tpBuf[ch][(this.tpPos-1-back+128)%64];
  }
  /* True-peak (linked stereo) của khoảng kết thúc tại mẫu n-16: 16 điểm con
     windowed-sinc + đỉnh của 2 mẫu kề khoảng (back 17 = mẫu k-1, back 16 =
     mẫu k). Chỉ gọi khi đã có ít nhất 17 mẫu (tpCount>=17) để khoảng k>=0. */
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
    var A = Math.exp(gainDb*0.05756462732485115); /* vong tu dong 00:28 nhom B: pow(10,gainDb/40)->exp(gainDb*ln10/40), dong bo worklet.js v424 */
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
      /* RMS: RMS theo block 128 mau roi moi qua envelope attack/release --
         cung hang so thoi gian voi Peak, chi khac dai luong do. Peak giu
         nguyen hanh vi cu (blkLvl = peak cua block). */
      var blkLvl = (cfg.det === "rms" && frames > 0) ? Math.sqrt(sumSq/frames) : peak;
      if (!isFinite(blkLvl)) blkLvl = 0;
      var tau = (blkLvl > this.dynEnv[b] ? cfg.attack : cfg.release)/1000;
      var coef = 1 - Math.exp(-blockSec/Math.max(0.001, tau));
      this.dynEnv[b] += (blkLvl - this.dynEnv[b])*coef;
      if (!isFinite(this.dynEnv[b]) || this.dynEnv[b] < 0) this.dynEnv[b] = 0;
      if (this.dynEnv[b] < 1e-12) this.dynEnv[b] = 0; /* triet denormal */
      var lvl = 8.685889638065035*Math.log(Math.max(1e-6, this.dynEnv[b]));
      var off = this.dynCurveW(lvl, cfg);
      this.dynOff[b] = off; this.dynLvl[b] = lvl;
      if (cfg.gL !== undefined && cfg.gR !== undefined){
        var egL = +(cfg.gL + off); egL = egL < -12 ? -12 : (egL > 12 ? 12 : egL); /* vong tu dong 16:38 nhom B: dong bo WORKLET_SRC kep +-12 ternary voi js/worklet.js v1010, dau + giu Math.min coercion/NaN/-0 */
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
    /* ---- Mid/Side doc lap (2026-11-06): ma hoa L/R thanh M/S truoc tang
       loc biquad (M=(L+R)/2, S=(L-R)/2), cascade M tren kenh 0 voi he so
       Mid (coeffsSm/effCoeffsL) va S tren kenh 1 voi he so Side
       (coeffsSmR/effCoeffsR), roi giai ma lai thanh L/R (L=M+S, R=M-S)
       TRUOC tang psycho — psycho, Dynamic EQ (detector doc tren mono L/R
       o updateDyn), crossfeed va limiter deu thay lai L/R binh thuong.
       Khi msOn=false nhanh nay khong chay nen duong mau giong het ban goc. */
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
        /* chống tràn số tại đầu tầng lọc: ±Inf làm trạng thái DF-II nhiễm
           NaN vĩnh viễn (0*Inf = NaN) nếu không khử trước khi vào vòng lọc. */
        if (!isFinite(x)) x=0; else if (Math.abs(x)<1e-30) x=0;
        var s1=this.s1[ch], s2=this.s2[ch];
        for (var b=0;b<this.nb;b++){
          var c=coefs[b];
          var y = c.b0*x + s1[b];
          /* Pha C 2026-11-05: trang thai DF-II tu hoi phuc — neu y/s1/s2
             nhiem NaN/Infinity (he so xau thoang qua), vong loc giu mai
             NaN du he so sau do da tot; ve 0 (va triet <1e-30 nhu dau vao)
             de tieng tro lai ngay block sau. Duong huu han khong doi. */
          if (!isFinite(y)) y = 0; else if (Math.abs(y) < 1e-30) y = 0;
          s1[b] = c.b1*x - c.a1*y + s2[b];
          if (!isFinite(s1[b])) s1[b] = 0; else if (Math.abs(s1[b]) < 1e-30) s1[b] = 0;
          s2[b] = c.b2*x - c.a2*y;
          if (!isFinite(s2[b])) s2[b] = 0; else if (Math.abs(s2[b]) < 1e-30) s2[b] = 0;
          x = y;
        }
        /* 7 biquad psycho: 6 section loudness + notch cá nhân (bỏ qua nếu identity) */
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
  /* FFT radix-2 dùng riêng trong worklet (bản sao của hàm fft() ở main thread):
     dùng cho cả phổ partition lẫn FFT block đầu vào của Partitioned Convolution. */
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
  /* Partitioned FFT Convolution (Overlap-Add) — Lộ trình v2 · Nhóm 1:
     chia taps thành các partition dài B = 128 mẫu, FFT 256 cho mỗi partition
     một lần khi nhận taps. Taps không hữu hạn (NaN/±Inf) bị thay bằng 0 và
     |tap| < 1e-30 bị triệt về 0 để không đưa denormal vào phổ partition. */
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
  /* Một block 128 mẫu qua Partitioned Convolution: FFT block đầu vào rồi
     giữ lịch sử phổ theo kênh — partition p (taps ở trễ p*128 mẫu) nhân với
     phổ của block vào cách p block trước, cộng dồn qua mọi partition, IFFT,
     cộng phần overlap (tail) của block trước vào 128 mẫu đầu và giữ 128 mẫu
     cuối làm tail block sau. Không thêm trễ block nào so với chập trực tiếp:
     block ra thứ n chỉ phụ thuộc các block vào tới n. */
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
    /* Đường chính: Partitioned FFT khi quantum đúng 128 mẫu (chuẩn
       AudioWorklet); quantum khác thì về chập trực tiếp cho block đó. */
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
    /* --- Giai đoạn 4: nội suy mượt hệ số + pre-amp theo block (chống click) --- */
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
    /* Pha C 2026-11-05: he so noi suy tu hoi phuc — mot message he so xau
       lam coeffsSm nhiem NaN thi phep noi suy sau do giu mai NaN
       (huu han - NaN = NaN) nen tieng cam vinh vien du gui lai he so tot.
       Chi khi smoothed khong huu han moi dat lai ve muc tieu huu han
       (hoac identity); duong huu han khong doi 1 bit. */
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
    /* ---- Trim loudness slot A/B/X (Giai đoạn 4): sau EQ, áp cả khi bypass ---- */
    this.slotSm += (this.slotLin - this.slotSm)*0.30;
    if (!isFinite(this.slotSm)) this.slotSm = isFinite(this.slotLin)?this.slotLin:1; /* Pha C 2026-11-05: cung hoi phuc nhu preampSm */
    if (Math.abs(this.slotSm - 1) > 1e-4 || this.slotLin !== 1){
      for (var sc2=0; sc2<out.length; sc2++){
        var oc = out[sc2];
        for (var sn=0; sn<frames; sn++) oc[sn] *= this.slotSm;
      }
    }
    /* ---- Crossfeed / binaural stage: SAU EQ, TRƯỚC limiter (Giai đoạn 3) ---- */
    if (!this.bypass && this.xfOn && this.xfMix>0){
      var cL=out[0], cR=out.length>1?out[1]:out[0], m=this.xfMix;
      for (var cn=0;cn<frames;cn++){
        var xl=cL[cn], xr=cR[cn];
        var rIdx=(this.xfPos - this.xfItd + 256)%256;
        var dR=this.xfBufR[rIdx], dL=this.xfBufL[rIdx];
        this.xfLpR += this.xfLpA*(dR - this.xfLpR);
        this.xfLpL += this.xfLpA*(dL - this.xfLpL);
        if (!isFinite(this.xfLpR)) this.xfLpR=0; else if (Math.abs(this.xfLpR)<1e-30) this.xfLpR=0; /* Pha C 2026-11-05: hoi phuc xfLp sau NaN (giong ve sinh processIIR 13:35) */
        if (!isFinite(this.xfLpL)) this.xfLpL=0; else if (Math.abs(this.xfLpL)<1e-30) this.xfLpL=0;
        this.xfBufL[this.xfPos]=xl; this.xfBufR[this.xfPos]=xr;
        this.xfPos=(this.xfPos+1)%256;
        cL[cn] = xl*(1-0.25*m) + this.xfLpR*m*0.85;
        if (cR!==cL) cR[cn] = xr*(1-0.25*m) + this.xfLpL*m*0.85;
      }
    }
    /* ---- Look-ahead Brickwall True-Peak limiter (linked stereo) ----
       Mỗi khoảng mẫu [k-1,k] được đo bằng nội suy windowed-sinc x16 khi
       mẫu k+16 đã tới (trễ ước lượng 16 mẫu, nằm gọn trong lookahead 128
       mẫu); đích gain của khoảng k được ghi vào vòng đích tại đúng ô
       delay line của mẫu k. Gain ra đi qua envelope mượt có lookahead
       (cửa sổ 111 mẫu, dốc tối đa 0.005 dB/mẫu, release 0.0002/mẫu) và
       luôn kẹp bởi đích của chính mẫu ra. Đỉnh liên mẫu đã đo vì vậy
       không vượt trần quá sai số của bộ ước lượng (tiêu chí đạt: đo độc lập
       bằng bộ ước lượng x16, dung sai +0.1 dB trên trần -1.0 dBTP; số x32
       chỉ mang tính tham chiếu, xem ghi chú backlog). */
    var inL=out[0], inR=out.length>1?out[1]:out[0];
    var pkIn=0, pkOut=0, tpBlk=0;
    for (var n=0;n<frames;n++){
      var xl=inL[n], xr=inR[n];
      /* chống tràn số ngay tại đầu tầng limiter */
      if (!isFinite(xl)) xl=0; else if (Math.abs(xl)<1e-30) xl=0;
      if (!isFinite(xr)) xr=0; else if (Math.abs(xr)<1e-30) xr=0;
      /* vòng lịch sử true-peak (64 mẫu/kênh) */
      this.tpBuf[0][this.tpPos]=xl; this.tpBuf[1][this.tpPos]=xr;
      this.tpPos=(this.tpPos+1)%64; this.tpCount++;
      /* đích gain cho khoảng kết thúc tại mẫu n-16 (cần mẫu tới n, đã có) */
      if (this.tpCount>=17){
        var tp = this.tpInterval();
        if (tp>tpBlk) tpBlk=tp;
        var tgt = (tp>CEIL) ? CEIL/tp : 1;
        if (tgt<0) tgt=0; if (tgt>1) tgt=1;
        this.tgt[(this.dlyPos-16+LA)%LA]=tgt;
      }
      /* đích khoảng c[t-17] = min(tgt[t-17], tgt[t-16]): cả hai đích đều đã
         có (tgt[t-16] vừa ghi ở trên, tgt[t-17] ghi ở mẫu trước). */
      if (this.tpCount>=18){
        var cT = Math.min(this.tgt[(this.dlyPos-17+LA)%LA], this.tgt[(this.dlyPos-16+LA)%LA]);
        this.cRing[(this.tpCount-18+256)%256]=cT;
      }
      /* delay line lookahead 128 mẫu; mẫu sắp ra có chỉ số o = outCount-128
         (các mẫu ra đầu tiên là silence trước điểm bắt đầu, c = 1). */
      var pos=this.dlyPos;
      var oldL=this.dlyL[pos], oldR=this.dlyR[pos];
      this.dlyL[pos]=xl; this.dlyR[pos]=xr;
      this.dlyPos=(pos+1)%LA;
      var oIdx = this.outCount-128; this.outCount++;
      /* envelope brickwall mượt: a[o] = min(c[o+k]*R^k, k=0..111) — gain đã hạ
         trước đỉnh với dốc tối đa 0.005 dB/mẫu; gain ra luôn ≤ c[o] (đích
         của chính mẫu đó) nên đỉnh liên mẫu đã đo không vượt trần. Khi hạ,
         gain bám đúng aEnv (aEnv đã tự giới hạn dốc theo cấu trúc min trượt
         chiết khấu, không giới hạn dốc phụ thêm); khi lên: release
         0.0002/mẫu (tau ~5000 mẫu ≈ 104 ms). */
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
      if (aEnv<this.gr) this.gr = aEnv; /* hạ: bám đúng aEnv (đã tự giới hạn dốc) */
      else this.gr += (aEnv-this.gr)*0.0002; /* lên: release chậm */
      if (this.gr>capC) this.gr = capC; /* đai an toàn: không vượt đích mẫu hiện tại */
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

/* ================================================================
   AUDIO ENGINE (main thread)
   ================================================================ */
var AC=null, workletNode=null, analyser=null, masterGain=null, inputBus=null;
var mediaSrc=null, engineReady=false, engineError=false;
var meter = { peakOut:0, tp:0, grDb:0, active:false };
var dynMeter = null; /* {off:[], lvl:[]} tu worklet, moi 24 block khi Dynamic EQ bat */
var bufSrc=null, bufPlaying=false, bufKind=null, fileDur=0;

var _errBoxEl = $("errBox"), _stEngineEl = $("stEngine"), _dotEngineEl = $("dotEngine"), _stFsEl = $("stFs"), _stLatencyEl = $("stLatency"), _vGdEl = $("vGd"), _btnBypassEl = $("btnBypass"), _volInitEl = $("vol"), _audioElInit = $("audioEl"), _btnAutoEqInitEl = $("btnAutoEq"), _btnPlayInitEl = $("btnPlay"); /* vong tu dong 23:58 nhom B: cache phan tu tinh initEngine */
function showErr(msg){ var e=_errBoxEl; e.textContent=msg; e.style.display="block"; }
function hideErr(){ _errBoxEl.style.display="none"; }

var _initVer = "v208"; /* v208 (22:43 06/12/2026): initEngine chẩn đoán + cứng cáp — file-URL v207 vẫn timeout >8 s trên Chrome người dùng trong khi demo MDN chạy được, nên không còn là chuyện Blob-vs-file. Chuỗi mới: resume() trước addModule, control worklet tối giản để phân biệt lỗi nội dung module vs lỗi context, timeout file dài 15 s (luồng worklet máy này có thể khởi động rất chậm), thử lại trên AudioContext mới (chưa gắn MediaElementSource), cuối cùng fallback Blob. Mọi bước ghi trace vào #errBox để probe sau đọc được bằng mắt. */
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
    /* (a) Tạo AC — CHƯA gắn MediaElementSource (dời xuống sau khi worklet đã nạp,
       để AC thử nghiệm không bị ràng buộc với phần tử audio). */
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
      /* (b) resume() TRƯỚC addModule — timeout riêng 3 s, lỗi thì bỏ qua. */
      var _st0 = AC.state;
      var _r = await _wkTry(AC.resume(), 3000);
      _trace("resume: "+_st0+"->"+AC.state+" ("+_r.ms+"ms"+(_r.ok ? "" : " "+_errName(_r.err))+")");
      /* (c) Control worklet tối giản (Blob, 2 s) — chỉ chẩn đoán: chạy được mà
         module lớn không chạy thì lỗi ở nội dung module; control cũng treo thì
         lỗi ở context/luồng worklet. Tên processor duy nhất mỗi lần để tránh
         nhiễu duplicate-registration khi gọi lại. */
      var _ctlSrc = "class P extends AudioWorkletProcessor{process(){return true}}registerProcessor('ae-ctl"+(++_ctlSeq)+"',P)";
      var _ctlUrl = URL.createObjectURL(new Blob([_ctlSrc], { type:"application/javascript" }));
      try{
        var _c = await _wkTry(AC.audioWorklet.addModule(_ctlUrl), 2000);
        _trace("control blob 2s: "+(_c.ok ? "OK ("+_c.ms+"ms)" : "FAIL "+_errName(_c.err)+" ("+_c.ms+"ms)"));
      } finally { URL.revokeObjectURL(_ctlUrl); }
      /* (d) Module thật từ file, timeout dài 15 s (H4: luồng worklet trên máy
         này có thể khởi động rất chậm, race 8 s cắt ngang trước khi kịp resolve). */
      var _loaded = false, _loadedVia = "";
      var _f = await _wkTry(AC.audioWorklet.addModule("js/worklet.js"), 15000);
      if (_f.ok){ _loaded = true; _loadedVia = "file"; }
      _trace("file js/worklet.js 15s: "+(_f.ok ? "OK ("+_f.ms+"ms)" : "FAIL "+_errName(_f.err)+" ("+_f.ms+"ms)"));
      if (!_loaded){
        /* (e) Thử lại trên AudioContext MỚI TINH (chưa gắn MediaElementSource). */
        try{ var _oldAC = AC; var _cl = _oldAC.close(); if (_cl && _cl.catch) _cl.catch(function(){}); }catch(_e){}
        var _t1 = performance.now();
        AC = new (window.AudioContext||window.webkitAudioContext)({ latencyHint:"interactive" });
        displayFs = AC.sampleRate;
        _stFsEl.textContent = displayFs.toLocaleString("vi-VN")+" Hz";
        inputBus = AC.createGain();
        earProbeNode = null; /* node cũ thuộc AC cũ, không nối được sang AC mới */
        _trace("AC#2 fresh: "+_acInfo(AC)+" ("+Math.round(performance.now()-_t1)+"ms)");
        var _st2 = AC.state;
        var _r2 = await _wkTry(AC.resume(), 3000);
        _trace("resume#2: "+_st2+"->"+AC.state+" ("+_r2.ms+"ms"+(_r2.ok ? "" : " "+_errName(_r2.err))+")");
        var _f2 = await _wkTry(AC.audioWorklet.addModule("js/worklet.js"), 15000);
        if (_f2.ok){ _loaded = true; _loadedVia = "file#2"; }
        _trace("file#2 js/worklet.js 15s: "+(_f2.ok ? "OK ("+_f2.ms+"ms)" : "FAIL "+_errName(_f2.err)+" ("+_f2.ms+"ms)"));
        /* (f) Cuối cùng fallback Blob trên AC mới. */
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
      /* Notch do ong tai (Nhom 2 v2): luon nam trong chuoi, gain 0 dB = dong nhat
         khi tat nen khong doi am thanh; khi quet, gain -12 dB tai tan so do. */
      if (typeof earProbeNode === "undefined" || !earProbeNode){
        earProbeNode = AC.createBiquadFilter(); earProbeNode.type = "peaking";
        earProbeNode.frequency.value = 5500; earProbeNode.Q.value = 8; earProbeNode.gain.value = 0;
      }
      /* MediaElementSource — chỉ tạo SAU khi worklet đã nạp (v208): AC thử
         nghiệm trước đó không bị ràng buộc với phần tử audio. */
      if (!mediaSrc){ mediaSrc = AC.createMediaElementSource(_audioElInit); mediaSrc.connect(inputBus); }
      inputBus.connect(earProbeNode);
      earProbeNode.connect(workletNode);
      workletNode.connect(analyser);
      analyser.connect(masterGain);
      masterGain.connect(AC.destination);
      if (typeof hrtfApplyGraph === "function") { try { hrtfApplyGraph(); } catch (e) {} }
    }
    engineReady = true;
    /* Pha A/C 2026-11-07: solver theo sample rate that — neu band hien tai duoc giai
       o rate khac (thuong 48000 mac dinh truoc khi engine chay), giai lai o rate that
       de dap tuyen nghe dung nhu solver toi uu (lab fsrate: lech toi 2,34 dB neu khong
       giai lai). Chi kich khi da co band duoc giai (aeSolvedFs !== null); nut dang mo
       (dang giai) thi co che sig o btnAutoEq tu chay lai khi xong vi sig gom displayFs. */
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
    /* AEOPT v1 (rebase): worklet chi dung taps khi mode==="fir"; o che do
       IIR mac dinh, buildFirTaps (2049 bin dap tuyen truc tiep + FFT 4096) tren moi
       lan updateAll la viec thua. Kiem tra mode LUC TIMER CHAY: nut FIR
       goi pushFir() roi moi setMode("fir") nen timer van thay mode fir. */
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
      * ((typeof SOLO!=="undefined" && SOLO.on) ? Math.exp(-appliedPreDb()*0.11512925464970229) : 1) }; /* vong tu dong 02:44 nhom B: pow(10,db/20)->exp(db*ln10/20) */
  /* Giai đoạn 3: crossfeed + dynamic EQ (state PSY khai báo ở khối Psychoacoustics) */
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
  /* (vòng tự động 11:24, hướng B — ÁP DỤNG, vá code): dùng psyCoeffsFast thay cho psychoCoeffs trong pushXCoeffs — psychoCoeffs dựng chuỗi khóa (nối chuỗi + join, ~0,66 µs/lần đo) mỗi lần gọi kể cả khi trúng cache PSY_CC, trong khi psyCoeffsFast so fingerprint trạng thái PSY bằng === từng trường và trả lại đúng mảng đã cache; mọi trường hợp khác rơi về psychoCoeffs gốc nguyên vẹn (kể cả NaN tự trượt fingerprint, cur chuẩn hoá, lỗi ném) nên hệ số gửi worklet GIỐNG TỪNG BIT theo cấu trúc. Điểm gọi này nằm trên đường updateAll (gọi cùng pushCoeffs/pushFir mỗi lần cập nhật UI) và chưa được phủ bởi fingerprint 08:24/09:54/10:24 (totalDbAt/gridTotalDb/buildFirTaps/qaActiveCoeffs). Lab Node trên hàm thật trích verbatim (hidden_files/run_20261128_1124_B/lab/, 2 lần bench độc lập): parity 126/126 GIỐNG TỪNG BIT (Object.is sâu trên hệ số + PSY_CC.key/v + chuẩn hoá PSY.loud.cur; gồm 8 cấu hình PSY × 9 fs, warm double-call, stale-key, mutate/replace cur, toggle, 40 fuzz, determinism, null-worklet); tốc độ warm paired-median xen kẽ 21 vòng: psyCoeffsFast vs psychoCoeffs lần 1 30,08x thắng 21/21, lần 2 31,21x thắng 21/21; pushXCoeffs lần 1 19,71x thắng 21/21, lần 2 19,29x thắng 21/21 — tiết kiệm ~0,64 µs/lần gọi hit. Khối đã vá trong file trích lại khớp bản lab. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm C. */
  workletNode.port.postMessage({ type:"xcoeffs", coeffs: (typeof psyCoeffsFast === "function") ? psyCoeffsFast(displayFs) : psychoCoeffs(displayFs) });
}
function dspLatencySamples(){
  var la = 128; /* limiter lookahead (brickwall TP limiter) */
  return mode==="fir" ? (firLen-1)/2 + la : la;
}
function updateLatency(){
  var s = dspLatencySamples();
  _stLatencyEl.textContent = engineReady ? (s+" samples ≈ "+(s/displayFs*1000).toFixed(2)+" ms") : "—";
  _vGdEl.textContent = ((firLen-1)/2)+" samples ≈ "+(((firLen-1)/2)/displayFs*1000).toFixed(2)+" ms";
}

/* ---------------- Tín hiệu demo ---------------- */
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
/* vong tu dong 03:54 2026-12-19 nhom B - AP DUNG v1110: makeSweepBuffer peel vung envelope=1 (0,25-7,5 s) bo 2 Math.min/mau + hoist _sr=AC.sampleRate (readonly) thay doc thuoc tinh moi mau; vung ramp giu bieu thuc goc, nhan 1 chinh xac nen mau giong tung bit. Lab flat single-realm (hidden_files/run_20261219_0354_B/lab/lab3.js): parity 46 buffer 0 bad (sr 0..192k, phan so/am/NaN) x2 process; bench ABBA toan ham median 48k 1,091/1,005x, 44,1k 1,176/1,159x thang 6-10/11 (tai VM cao load 5-7); pilot segment peel 1,157/1,164x. aeV3 khong doi theo cau truc (tao buffer demo ngoai duong aeSolve <=10 band), gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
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

/* ---------------- Transport ---------------- */
var sourceKind = null; /* "file" | "pink" | "sweep" */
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
    /* sweep không seek được — hiển thị đếm tương đối */
  }
}, 250);
/* ---------------- Transport Nhom 3 v2: FLAC/WAV/MP3 + Playlist + Seek/Loop A-B ----------------
   Giai ma: decodeAudioData -> AudioBuffer (seek chinh xac, Loop A-B bang
   loopStart/loopEnd). Giai ma that bai -> duong <audio> cu (fallback: van phat qua inputBus -> worklet, Loop A-B bang tua lai). */
var tpTracks=[], tpIndex=-1, tpMode=null; /* "buffer" | "element" | null */
var tpAB={a:null,b:null,loop:false};
var tpBuf=null, tpBufToken=0, tpPausedPos=0, tpBufPlaying=false;
var tpElUrl=null; /* CHAIN TASK #1 (2026-11-13, truc C): URL blob hien tai cua <audio>, de thu hoi khi doi bai — truoc day moi lan goi tpPlayElementTrack tao 1 ObjectURL moi ma khong revoke URL cu. */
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
  if (!isFinite(a) || !isFinite(b) || !isFinite(dur) || dur<=0) return { valid:false };
  a = Math.max(0, Math.min(dur, a)); b = Math.max(0, Math.min(dur, b));
  if (!(b>a)) return { valid:false };
  return { valid:true, a:a, b:b };
}
function tpWrapPos(raw, a, b){
  if (!isFinite(raw) || !isFinite(a) || !isFinite(b) || !(b>a)) return raw;
  if (raw<b) return raw;
  return a + (raw-a)%(b-a);
}
function tpNextIndex(i, n){ if (!isFinite(n) || n<=0) return -1; if (!isFinite(i) || i<0) return 0; return (i+1)%n; }
function tpPrevIndex(i, n){ if (!isFinite(n) || n<=0) return -1; if (!isFinite(i) || i<0) return 0; return (i-1+n)%n; }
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
  /* CHAIN TASK #4 (2026-11-13, truc D): guard bien — t/file khong hop le thi return som truoc moi thay doi trang thai (khong dung buffer, khong revoke URL dang phat, khong gan src rong); el khong co thi return; el.play() catch promise bi tu choi (autoplay policy) thay vi de unhandled rejection. */
  if (!t || !t.file) return;
  tpStopBufferTrack(); stopBuffer();
  var el=_audioElPlay;
  if (!el) return;
  tpRevokeElUrl(); /* CHAIN TASK #1: thu hoi URL blob cua bai truoc, toi da chi giu 1 URL dang phat */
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
/* ---------------- Nguon he thong Nhom 3 v2: getDisplayMedia ----------------
   Am thanh he thong/tab qua MediaStreamSource -> inputBus -> worklet (cung
   chuoi DSP nhu file nhac). Video cua luong chia se khong hien thi, khong
   dung cho DSP; chi lay audio track. Dung chia se tu trinh duyet cung tu
   ngat nguon trong app qua su kien ended cua audio track. */
var sysStream=null, sysSrc=null, sysPlaying=false;
function sysHasAudioTrack(kinds){
  if (!kinds || !kinds.length) return false;
  for (var i=0;i<kinds.length;i++) if (kinds[i]==="audio") return true;
  return false;
}
function sysCountAudioTracks(kinds){
  var n=0; if (!kinds) return 0;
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
/* ---------------- Do dap tuyen Nhom 3 v2: Microphone + Sine Sweep ----------------
   Sweep logarit 20 Hz -> 20 kHz (8 giay, dung makeSweepBuffer co san) phat
   THANG ra loa (khong qua EQ/worklet) de khong nhiem dap tuyen EQ; mic thu
   qua AnalyserNode, bat gia tri tai bin gan tan so quet nhat khi sweep vuot
   qua tung tan so chuan; ket qua chuan hoa ve 0 dB tai 1 kHz vi gain tuyet
   doi cua mic khong biet duoc. Khong tu ap ket qua vao EQ. */
var micStream=null, micSrc=null, micAnalyser=null, micSweepSrc=null, micTimer=null;
var _micFd=null, _micTd=null; /* vong tu dong 05:20 nhom B: buffer mic tai su dung theo do dai, cung mau _specFd cua specDraw */
var micMeasuring=false, micMeasured=[], micSweepDur=8, micStartCtx=0, micSweepBuf=null;
var micTargets=[20,25,31,40,50,63,80,100,125,160,200,250,315,400,500,630,800,1000,1250,1600,2000,2500,3150,4000,5000,6300,8000,10000,12500,16000,20000];
function micSweepFreq(t, dur, f0, f1){
  if (!isFinite(t) || t<0) t=0; if (!isFinite(dur) || dur<=0) dur=8;
  if (!isFinite(f0) || f0<=0) f0=20; if (!isFinite(f1) || f1<=f0) f1=20000;
  if (!(t/dur>0)) return f0; /* vong tu dong 04:10 nhom B: micSweepFreq pow->exp, e=t/dur=0 (gom underflow) giu f0 nhu pow(x,0)=1 ke ca ratio tran Inf */
  if (t>=dur && isFinite(f1/f0)) return f1; /* endpoint dung f1 exact (self-check ===20000), ratio tran Inf giu duong exp->Inf nhu cu */
  return f0*Math.exp((t/dur)*Math.log(f1/f0));
}
function micBinForFreq(freq, fftSize, sampleRate){
  if (!isFinite(freq) || freq<0) freq=0;
  if (!isFinite(fftSize) || fftSize<=0) fftSize=2048;
  if (!isFinite(sampleRate) || sampleRate<=0) sampleRate=48000;
  var bin=Math.round(freq*fftSize/sampleRate);
  var max=Math.floor(fftSize/2)-1;
  if (bin<0) bin=0; if (bin>max) bin=max;
  return bin;
}
function micRmsDb(samples){
  if (!samples || !samples.length) return -100;
  var sum=0; for (var i=0;i<samples.length;i++){ var v=(samples[i]-128)/128; sum+=v*v; }
  var rms=Math.sqrt(sum/samples.length);
  if (!(rms>0) || !isFinite(rms)) return -100;
  var db=8.685889638065035*Math.log(rms); return db<-100 ? -100 : db;
}
function micDbRel(points){
  /* points: [{f, db}] -> [{f, rel}] chuan hoa ve 0 dB tai diem gan 1 kHz nhat; thieu 1 kHz -> giu nguyen, rel=null */
  var ref=null, best=1e9;
  for (var i=0;i<points.length;i++){
    var _p=points[i];
    if (!isFinite(_p.db)) continue;
    var d=Math.abs(Math.log(_p.f/1000));
    if (d<best){ best=d; ref=_p.db; }
  }
  var out=new Array(points.length);
  for (var j=0;j<points.length;j++){ var _q=points[j]; out[j]={ f:_q.f, db:_q.db, rel:(ref===null || !isFinite(_q.db)) ? null : _q.db-ref }; }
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
    /* Pha C 2026-11-05: ve sinh diem do mic khi khoi phuc tu localStorage —
       truoc day gan tho: JSON ban (f/db null, chuoi rac, 1e999) lot thang vao
       micMeasured roi micDbRel hien diem gia ("null Hz", "abc Hz") vi bay
       isFinite(null)===true / isFinite("")===true keo null/chuoi rong ve 0,
       dong "da khoi phuc N diem" dem ca diem gia, va muc {f:1000, db:null}
       chan do lai tan so do trong micCaptureUpTo (f===f). Chi giu muc la
       object co f, db parseFloat duoc so huu han, f trong [20, 20000] Hz
       (luoi micTargets), db trong [-200, 50] dBFS; muc xau bo qua, khong
       con muc tot thi khong khoi phuc gi. */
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
  var _micDoneSorted = null; /* vong tu dong 07:37 nhom B: quet done micCaptureUpTo dung som khi micMeasured da sap tang (guard luoi tinh o vong dau: entry object, f number khong NaN, khong giam; lech bat ky giu vong quet cu nguyen ven ke ca throw entry null/lo thua, target khong phai number giu vong cu, append lam mat thu tu tang thi tat guard cho cac vong sau) */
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
  ck(Math.abs(micRmsDb(loud)-0)<0.05); /* byte 255 -> (255-128)/128 = 0,9921875 nen RMS that la -0,034 dB, khong phai 0 — sua ky vong kiem thu theo luong tu hoa byte, khong sua ham do */
  var el=$("micCheck"); if (el) el.textContent = "PASS " + pass + "/" + total + " — ánh xạ sweep, bin analyser, chuẩn hoá 1 kHz, mức RMS";
  return { pass:pass, total:total };
}
micSelfCheck();
micLoad();
/* ---------------- Dong bo phan cung Nhom 3 v2: WebUSB/WebSerial/WebHID ----------------
   Khung nhi phan: [0xAA, 0x55, count] + moi band 8 byte (freq u16 LE, gain
   i16 LE don vi 0,01 dB, Q u16 LE don vi 0,01, type u8, on u8) + checksum
   (tong cac byte truoc mod 256). Truoc khi gui, khung luon parse-back de
   kiem checksum. Gui chi khi bam tay — khong tu dong gui khi chinh EQ. */
var hwTransport=null, hwSimSent=[];
function hwTypeCode(t){
  if (t==="peaking") return 0; /* loai pho bien nhat trong app: kiem truoc thay vi roi qua 6 phep so sanh */
  if (t==="lowshelf") return 1;
  if (t==="highshelf") return 2;
  if (t==="lowpass") return 3;
  if (t==="highpass") return 4;
  if (t==="notch") return 5;
  if (t==="bandpass") return 6;
  return 0; /* peaking va moi loai khong biet -> 0; chi 3 loai nay co trong app */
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
  if (!isFinite(v)) return def;
  v=Math.round(v); if (v<lo) return lo; if (v>hi) return hi; return v;
}
function hwBuildFrame(bandList){
  var list = bandList||[];
  var n = Math.min(list.length, 31);
  var out = new Uint8Array(3 + 8*n + 1);
  out[0]=0xAA; out[1]=0x55; out[2]=n;
  for (var i=0;i<n;i++){
    var b=list[i]||{};
    var freq=hwClampInt(b.freq, 20, 20000, 1000);
    var gain=hwClampInt((isFinite(b.gain) ? b.gain : 0)*100, -3000, 3000, 0);
    var q=hwClampInt((isFinite(b.q) ? b.q : 1)*100, 10, 2000, 100);
    var o=3+8*i;
    out[o]=freq&0xFF; out[o+1]=(freq>>8)&0xFF;
    var g=gain<0 ? gain+65536 : gain;
    out[o+2]=g&0xFF; out[o+3]=(g>>8)&0xFF;
    out[o+4]=q&0xFF; out[o+5]=(q>>8)&0xFF;
    out[o+6]=hwTypeCode(b.type); out[o+7]=b.on ? 1 : 0;
  }
  var sum=0; for (var k=0;k<out.length-1;k++) sum=(sum+out[k])&0xFF;
  out[out.length-1]=sum;
  return out;
}
function hwParseFrame(bytes){
  if (!bytes || bytes.length<4) return null;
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
/* ---------------- Spectrogram / RTA Nhom 4 v2 ----------------
   Pho truc tiep tu analyser cua engine (FFT 2048), truc tan logarit
   20 Hz – 20 kHz. Spectrogram: cuon trai 1 cot/khung, mau theo dB
   (-90…0). RTA: 239 band 1/24-octave, trung binh cong suat tuyen tinh
   trong band roi doi ra dB. Chi ve khi bat; tat la dung vong ve. */
var specOn=false, specMode="spec", specRaf=0;
/* Pha C (2026-11-05): cache trung tam band RTA — cac trung tam la hang so
   (239 diem 1/24-octave, 20 Hz-20 kHz), truoc day specDraw() tinh lai
   (239 phep pow + 1 mang moi) moi khung RTA 60fps. Cache 1 lan, dong bang
   (freeze) roi tra lai cung mang cho moi lan goi; khong noi goi nao sua
   mang tra ve (chi doc length/[i] o specDraw va specSelfCheck) nen ket
   qua ve so hoc khong doi va cache khong the bi nhiem ban. */
var _specCenters=null;
function specBandCenters(){
  if (_specCenters) return _specCenters;
  var out=[];
  for (var k=-135;k<=103;k++){
    var f=1000*Math.exp(k*0.028881132523331052); /* vong tu dong 23:10 nhom B: pow(2,k/24)->exp(k*ln2/24) */
    if (f>=20 && f<=20000) out.push(f);
  }
  _specCenters=Object.freeze(out);
  return _specCenters;
}
function specNormDb(db){
  if (!isFinite(db)) return 0;
  var v=(db+90)/90;
  if (v<0) return 0; if (v>1) return 1; return v;
}
var _specBinCache = {}, _specBinCount = 0;
function specBandDb(freqData, fftSize, sampleRate, fc){
  if (!freqData || !freqData.length) return null;
  if (!isFinite(fftSize) || fftSize<=0) fftSize=2048;
  if (!isFinite(sampleRate) || sampleRate<=0) sampleRate=48000;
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
    if (!isFinite(freqData[i])) continue;
    sum+=Math.exp(freqData[i]*0.23025850929940458); n++; /* vong tu dong 23:50 nhom B: pow(10,db/10)->exp(db*ln10/10) */
  }
  if (!n) return null;
  return 4.342944819032518*Math.log(sum/n);
}
/* Ban toi uu toc do ve RTA (2026-11-05): khoang bin theo trung tam band chi
   phu thuoc (fftSize, sampleRate) — tinh 1 lan cho ca 239 band roi tra lai
   cung mang; moi khung RTA chi tra cuu mang thay vi xay chuoi khoa
   fftSize|sampleRate|fc va tra hash 239 lan trong specBandDb. Khoang [i0, i1]
   giong het nhanh cache-miss cua specBandDb (cung bieu thuc), chi chua kep
   theo do dai freqData — viec kep giu nguyen o cho dung nen ket qua giong het. */
var _specBandRanges = {};
function specBandRanges(fftSize, sampleRate){
  if (!isFinite(fftSize) || fftSize<=0) fftSize=2048;
  if (!isFinite(sampleRate) || sampleRate<=0) sampleRate=48000;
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
  if (!isFinite(f) || f<=0) return h;
  var t=Math.log(f/20)/Math.log(1000);
  if (t<0) t=0; if (t>1) t=1;
  return h*(1-t);
}
function specColor(db){
  var v=specNormDb(db);
  var hue=240*(1-v);
  return "hsl(" + hue.toFixed(0) + ",90%," + (20+40*v).toFixed(0) + "%)";
}
var _specInfoEl = $("specInfo"), _specStateEl = $("specState"), _specToggleEl = $("specToggle"), _specModeBtnEl = $("specModeBtn"), _specClearBtnEl = $("specClearBtn"), _specCanvasEl = $("specCanvas"), _specCheckEl = $("specCheck"); /* vong tu dong 22:41 nhom B: cache phan tu tinh Spectrogram/RTA */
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
  /* (vòng tự động 10:35 nhóm D 2026-12-14 — ÁP DỤNG v330: LUT màu phẳng _specLutFlat (Uint8Array 768) dựng cùng lúc với _specLut — vòng hàng Spectrogram của specDraw trước đây mỗi hàng tra lut[_qi] (mảng của mảng) rồi đọc rgb[0..2]; nay đọc thẳng _specLutFlat[_qi*3..+2] với con trỏ byte _o tăng 4 (dãy 0,4,8... đúng bằng y*4), giá trị byte sao chép nguyên từ lut nên putImageData giống từng bit. specColorLut vẫn trả mảng của mảng như cũ cho RTA/self-check. Lab hàm thật trích verbatim, mock canvas: xem nhật ký ngày. aeV3 không đổi theo cấu trúc.) */
  var _flat=new Uint8Array(768);
  for (var _fi=0;_fi<256;_fi++){ var _rgb=lut[_fi]; _flat[_fi*3]=_rgb[0]; _flat[_fi*3+1]=_rgb[1]; _flat[_fi*3+2]=_rgb[2]; }
  _specLutFlat=_flat;
  _specLut=lut; return lut;
}
/* Pha B (2026-11-05): bang chuoi fill cho RTA — suy ra tu specColorLut (cung
   256 muc luong tu hoa) de RTA va Spectrogram dung chung 1 bang mau; moi khung
   chi tra cuu chuoi co san thay vi tao chuoi hsl() moi band (239 lan/khung). */
var _specFillLut=null;
function specFillLut(){
  if (_specFillLut) return _specFillLut;
  var lut=specColorLut(), out=new Array(256);
  for (var i=0;i<256;i++){ var rgb=lut[i]; out[i]="rgb("+rgb[0]+","+rgb[1]+","+rgb[2]+")"; }
  _specFillLut=out; return out;
}
/* --- Vòng tự động 17:09, hướng D (ÁP DỤNG): bảng tra specPowLut cho
   vòng RTA của specDraw — 10^(db/10) lượng tử hoá bước 0,05 dB trên
   [-120, 0] (4001 mục) thay Math.pow mỗi bin mỗi khung. Lab Node trên
   hàm thật (3 lần chạy, 7 fixture fd x 239 band, 5 vòng x 2000 khung):
   tốc độ khung RTA 0,0617 -> 0,0254 ms (nhanh 2,43x, ổn định cả 3 lần;
   dựng LUT một lần 0,55-0,85 ms); sai số vẽ tối đa 0,024 dB / 0,07 px
   (H=260), 7/1673 band lệch 1 bước màu (RGB <= 3) — dưới ngưỡng hiển
   thị; không band nào mất/khác. Dải [-120, 0] rộng hơn dải thật của
   analyser (minDecibels -100) nên bin rất nhỏ không bị kẹp lên 1e-10
   (bản LUT [-100, 0] đầu tiên lệch tới 0,070 dB ở band gần -89 dB
   trên fixture stress có giá trị < -100 nên đã mở rộng dải). Không
   chạm specBandDb (đo chính xác), solver, WASM, FIR hay QA. Ý tưởng
   lượt kế: hướng C — rà soát upSelfCheck1..6 trên lưới phon; hoặc
   hướng D — đo lại tốc độ dựng FIR sau vá 16:41. --- */
/* Bang tra cong suat tuyen tinh theo dB (vong tu dong 17:09, huong D):
   10^(db/10) luong tu hoa buoc 0,05 dB tren [-120, 0] (4001 muc), dung
   chung cho vong RTA moi khung thay vi Math.pow moi bin. Sai so toi da
   0,025 dB/bin, sau trung binh band <= 0,025 dB — duoi 1 buoc mau
   (90/255 = 0,35 dB) va duoi 0,1 px chieu cao (H=260) nen hinh ve
   thuc te khong doi; dai [-120, 0] rong hon dai that cua analyser
   (minDecibels mac dinh -100) de bin rat nho khong bi kep len 1e-10,
   gia tri ngoai dai duoc kep bien. */
var _specPowLut=null;
function specPowLut(){
  if (_specPowLut) return _specPowLut;
  var lut=new Float64Array(4001);
  for (var i=0;i<=4000;i++) lut[i]=Math.exp((-120+i*0.05)*0.23025850929940458); /* vong tu dong 23:24 nhom B: pow(10,x/10)->exp(x*ln10/10) */
  _specPowLut=lut; return lut;
}
/* --- Vòng tự động 18:43, hướng D (ÁP DỤNG): duyệt bin một lượt duy nhất
   trong nhánh RTA của specDraw — map bin->bands qua specBinBands (cache theo
   fftSize|fs|nbins, 1025 bin, 242 bin thuộc >1 band, tối đa 39 band/bin):
   lượng tử hoá + tra powLut 1 lần/bin (1025 thay vì 1325 lần thăm band), cộng
   dồn vào từng band theo đúng thứ tự bin tăng dần nên tổng từng band giống
   từng bit với bản gốc. Lab Node trên hàm thật (2 lần chạy, 5 fixture fd x
   239 band, 3 vòng x 2000 khung): 1,048 -> 0,807 ms/khung (1,30x, lần 1) và
   0,949 -> 0,791 ms/khung (1,20x, lần 2), ổn định cả 5 fixture; chữ ký
   fillRect giống từng bit (max ΔdB = 0 trên cả 5 fixture, 240 rect/khung,
   0 styleDiff). Không áp biến thể A (Math.log thay log10): chỉ 1,00-1,09x,
   nhiễu — để làm ý tưởng lượt kế. Không chạm specBandDb (đo chính xác),
   solver, WASM, FIR hay QA. Ý tưởng lượt kế: hướng D — đo lại Math.log thay
   log10 trong nhánh RTA (biến thể A) hoặc gán fillStyle chỉ khi màu đổi;
   hoặc hướng C — rà soát upSelfCheck1..6 trên lưới phon. --- */
/* --- Vòng tự động 18:51, hướng D (ÁP DỤNG): gán fillStyle chỉ khi màu đổi
   trong vòng band RTA của specDraw — nhớ lastCi (khởi tạo -1; nền "#0a0c0f"
   gán trước vòng band, ci luôn 0..255 nên band đầu tiên luôn gán): chỉ gán
   ctx.fillStyle=fillLut[ci] khi ci khác band trước, vì trên phổ mượt nhiều
   band kề nhau có cùng chỉ số màu lượng tử nên phần lớn lần gán là thừa
   (trình duyệt phải parse lại cùng chuỗi "rgb(r,g,b)" mỗi lần). Lab Node
   trên hàm thật (2 lần chạy, 5 fixture fd x 239 band, 3 vòng x 2000 khung):
   0,800 -> 0,572 ms/khung (1,40x, lần 1) và 0,785 -> 0,543 ms/khung (1,45x,
   lần 2); số lần gán fillStyle/khung 240 -> 2 (flat), 92 (slope), 146
   (music), 12 (stress), 5 (silence+tone); chữ ký fillRect giống từng bit
   (240 rect/khung, 0 styleDiff, max ΔdB = 0 trên cả 5 fixture). Không chạm
   specBandDb (đo chính xác), solver, WASM, FIR hay QA. Ý tưởng lượt kế:
   hướng C — rà soát upSelfCheck1..6 trên lưới phon; hoặc hướng D — đo lại
   biến thể A (Math.log thay log10) trong nhánh RTA sau khi vòng band đã nhẹ
   hơn. --- */
/* Bang tra bin -> danh sach band RTA chua bin do (vong tu dong 18:43, huong D):
   xay 1 lan theo (fftSize, sampleRate, so bin), dung chung moi khung RTA.
   Khoang [i0, i1] giong het specBandRanges (cung bieu thuc), chi kep i1 theo
   so bin cua freqData — viec kep giu nguyen o cho dung nen ket qua giong het;
   tong cong don theo thu tu bin tang dan nen giong tung bit voi vong long
   nhau cu. sums/cnts tai su dung moi khung (fill(0)), khong cap phat moi. */
var _specBinBands = {};
function specBinBands(fftSize, sampleRate, nbins){
  if (!isFinite(fftSize) || fftSize<=0) fftSize=2048;
  if (!isFinite(sampleRate) || sampleRate<=0) sampleRate=48000;
  if (!isFinite(nbins) || nbins<=0) nbins=1024;
  var k = fftSize + "|" + sampleRate + "|" + nbins;
  var m = _specBinBands[k];
  if (m) return m;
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
              var _rf=20*Math.exp((1-_ry/H)*6.907755278982137); /* vong tu dong 10:24 nhom B: pow(1000,x)->exp(x*ln1000) */
              var _rbin=Math.round(_rf*analyser.fftSize/_sfs);
              if (_rbin<0) _rbin=0; if (_rbin>=fd.length) _rbin=fd.length-1;
              _rb[_ry]=_rbin;
            }
            _specRowBins = { H:H, fs:_sfs, n:analyser.fftSize, bins:_rb };
          }
/* --- Mở rộng 2026-11-09 (vòng tự động 20:35, hướng D): inline lượng tử hoá màu trong vòng hàng
   Spectrogram của specDraw — ÁP DỤNG, có cải thiện. Thay lut[Math.round(specNormDb(fd[bin])*255)]
   bằng tính trực tiếp trong vòng lặp, giữ nguyên thứ tự số học ((db+90)/90 rồi *255, kẹp 0..1,
   (x+0.5)|0 = Math.round với x>=0) nên chỉ số màu giống từng bit; NaN -> 0, -Inf -> 0 như cũ,
   +Inf kẹp riêng về 0 (specNormDb trả 0 do isFinite sai). Lab Node trên hàm thật (lượt 20:35,
   chạy 2 lần, 6 fixture fd x H=260, 3 vòng x 2000 khung, median): bytes putImageData 1040
   giống từng bit cả 6 fixture (0 diff, kể cả fixture edge NaN/+-Inf/-200/+50), draws/puts
   giống hệt; tốc độ khung Spectrogram 0,452 -> 0,253 ms (1,79x, lần 1) và 0,445 -> 0,256 ms
   (1,74x, lần 2), nhanh hơn ở cả 6 fixture cả 2 lần. Lưu ý: số tuyệt đối đo trên mock canvas
   (drawImage/putImageData là no-op) nên trong trình duyệt thật, nơi lệnh canvas chiếm phần
   lớn chi phí khung, lợi ích thực sẽ nhỏ hơn con số lab. Không chạm nhánh RTA, solver, WASM,
   FIR hay QA. Ý tưởng lượt kế: hướng B — đo lại profile 3 pha buildFirTaps sau vá 20:20/20:30;
   hoặc hướng D — đo measureFps/drawGraph trên phổ thật. --- */
/* --- Mở rộng 2026-11-09 (vòng tự động 23:18, hướng D): đo specDraw nhánh
   Spectrogram trên phổ thật (ý tưởng treo từ 20:30/20:57) — KHÔNG ÁP VÁ CODE.
   Lab Node trên hàm thật trích verbatim từ file (7 fixture: 6 cũ + mkReal phổ
   nhạc thực tế — pink falloff + đỉnh kick/bass/vocal/air + ripple, giá trị
   trong [-100, 0] dB như analyser thật; 7 vòng x 800 khung/fixture xen kẽ
   xoay thứ tự, cả 2 chế độ spec/rta, 2 file lab 2318/2318b/2318c):
   bytes putImageData giống từng bit cả 7 fixture (diffBytes=0, 1040 byte),
   đổi H 260->200->260 đúng (800/1040 byte, diffBytes=0); RTA rects giống
   hệt (240 rect/khung, 0 styleDiff). V1 ghi 1 lần Uint32 thay 4 lần ghi
   byte: 0,554-0,597x (chậm 1,75x trung bình) — BÁC. V2 Int32 (nghi chuyển
   đổi double do giá trị >2^31): 0,558-0,593x — BÁC, giả thuyết sai. V3
   Int32 + tách nhánh _specLE ra khỏi vòng: 0,661-0,791x — BÁC. V4 Int32 +
   đọc _specU32 vào local trước vòng (nghi đọc global mỗi hàng trong vm):
   0,653-0,782x — BÁC, giả thuyết sai. V5 LUT phẳng Uint8Array(768) thay
   mảng [r,g,b] lồng nhau: 0,933-1,052x theo fixture, trung bình 1,003x —
   BÁC (trong nhiễu; thắng flat-60/real/silence, thua slope/music/stress).
   Chẩn đoán: microbench cô lập vòng hàng (ngoài specDraw) cho u32 nhanh
   hơn gốc 4,58x và LUT phẳng 2,39x, nhưng trong specDraw đầy đủ cả hai đều
   không nhanh hơn — vòng hàng chỉ ~0,004 ms so với khung spec ~0,137 ms
   trong lab (mock canvas no-op), tức khung bị chi phối bởi chi phí khác
   (getFloatFrequencyData, gọi hàm, overhead vm context); tối ưu vòng hàng
   không di chuyển được thời gian khung. Lượt sau KHÔNG thử lại ghi
   Uint32/Int32 hay LUT phẳng trong vòng hàng Spectrogram; muốn nhanh khung
   spec thì profile chi phí khung trước (getFloatFrequencyData,
   drawImage/putImageData thật trong trình duyệt). Không chạm nhánh RTA,
   solver, WASM, FIR hay QA; aeV1/aeV2/aeV3 không đổi. Nhánh D: 1 lượt
   không vá liên tiếp sau vá 22:47. Ý tưởng lượt kế: hướng A — rà soát
   aeSolveSingle trên tai nghe thực tế trong DB (ý tưởng treo từ 18:56/
   21:19); hoặc hướng B — đo lại buildFirTaps sau vá truy hồi lượng giác
   (ý tưởng treo từ 23:06). --- */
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
/* --- Mở rộng 2026-11-09 (vòng tự động 21:19, hướng D): bỏ qua bin FFT rỗng
   trong vòng bin RTA của specDraw — ÁP DỤNG, có cải thiện. Chẩn đoán: band RTA
   chỉ phủ 20 Hz–20 kHz nên 175/1024 bin (bin >= ~867, trên 20,3 kHz) có
   lists[j] rỗng — 849 bin dùng, 1.325 cặp (bin,band), tối đa 39 band/bin.
   V1 lấy lst=lists[j] trước rồi bỏ qua bin rỗng ngay, khỏi đọc fd/isFinite/
   lượng tử hoá/tra powLut cho bin không cộng dồn gì; thứ tự cộng dồn theo
   bin tăng dần giữ nguyên nên sums/cnts giống từng bit với bản gốc theo cấu trúc.
   Lab Node trên hàm thật (lượt 21:19, chạy 2 lần độc lập, 6 fixture fd x 239 band,
   7 vòng x 800 khung/fixture xen kẽ xoay thứ tự; lượt quét kho chạy song song
   chiếm ~1 CPU nên số tuyệt đối phồng, tỉ lệ xen kẽ vẫn ổn định): chữ ký
   fillRect GIỐNG HỆT cả 6 fixture cả 2 lần (240 rect/khung, số lần gán fillStyle
   giống hệt, 0 styleDiff, maxDx/Dy/Dw/Dh = 0 — kể cả fixture edge với NaN/±Inf
   ở cả vùng bin rỗng và vùng bin có band); tốc độ lần 1: 1,91162 -> 1,86558
   ms/khung (1,024x; nhanh hơn 5/6 fixture, 1,008–1,088x; silence+tone 0,995x
   trong nhiễu), lần 2: 1,99355 -> 1,83114 ms/khung (1,089x; nhanh hơn 6/6
   fixture, 1,018–1,231x). V2 (specBinBands dựng sẵn mảng used 849 bin rồi vòng
   RTA duyệt used thay 0..nb-1) cũng giống từng bit nhưng chậm hơn V1 ở cả 2 lần
   (lần 1: 1,84151; lần 2: 1,90206 ms/khung) và chậm hơn gốc ở fixture slope cả
   2 lần (0,979x) nên không chọn. Không chạm nhánh Spectrogram, specBandDb,
   solver, WASM, FIR hay QA. Ý tưởng lượt kế: hướng D — đo measureFps trên phổ
   thật (ý tưởng treo từ 20:30/20:57); hoặc hướng A — rà soát aeSolveSingle trên
   tai nghe thực tế trong DB (ý tưởng từ 18:56). --- */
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
/* --- Mở rộng 2026-11-09 (vòng tự động 18:56, hướng D): đo LẠI biến thể A (Math.log thay log10 trong
   vòng band RTA) sau vá 18:51 — BỊ BÁC, KHÔNG ÁP VÁ CODE. Ứng viên: db=Math.log(sums[i]/cnts[i])*4.3429448190325175
   (10/ln10, cùng hằng số như 18:43). Lab Node trên hàm thật (lượt 18:56, chạy 2 lần, 5 fixture fd x 239 band,
   3 vòng x 2000 khung/fixture, median; baseline đã có vá fillStyle 18:51):
   lần 1: gốc 0,545 ms/khung -> A 0,540 (0,992×); lần 2: 0,554 -> 0,539 (0,973×). Nhanh hơn trung bình 0,8–2,7%
   nhưng không ổn định theo fixture: lần 1 slope 0,997× và stress 0,997× (chậm hơn), lần 2 mới nhanh hơn cả 5
   fixture (1,01–1,06×). Mức tăng ~0,015 ms/khung, trong nhiễu đo — cùng kết luận như 18:43 (1,09×/1,00×):
   Math.log không nhanh hơn Math.log10 một cách đáng tin trong V8 ở đây. Chữ ký fillRect giống hệt (240 rect,
   0 styleDiff, lệch dB tối đa 2,95e-14) nên không có vấn đề đúng sai — chỉ thiếu lợi ích tốc độ.
   Lượt sau KHÔNG đo lại Math.log thay log10 trong nhánh RTA này. Ý tưởng lượt kế: hướng C — rà soát
   upSelfCheck1..6 trên lưới phon (ý tưởng từ 17:09, nhắc lại ở 18:43/18:51); hoặc hướng A — rà soát
   aeSolveSingle trên tai nghe thực tế trong DB. --- */
/* --- Mở rộng 2026-11-09 (vòng tự động 21:35, hướng D): inline specNormDb +
   (nv*255+0.5)|0 thay Math.round trong vòng band RTA của specDraw — ÁP DỤNG,
   có cải thiện. Chẩn đoán: vòng band duyệt 239 band/khung; mỗi band gọi
   specNormDb(db) rồi Math.round(nv*255). specNormDb chỉ là (db+90)/90 kẹp
   [0,1], non-finite -> 0; inline giữ đúng thứ tự số học nên nv giống từng
   bit theo cấu trúc. nv đã kẹp trong [0,1] nên nv*255 trong [0,255],
   (nv*255+0.5)|0 == Math.round(nv*255) chính xác (Math.round(x)=floor(x+0.5)
   với x>=0; |0 là floor với số không âm; tối đa 255 nên không tràn int32).
   Lab Node trên hàm thật (lượt 21:35, chạy 2 lần độc lập, 6 fixture fd x
   239 band, 7 vòng x 800 khung/fixture xen kẽ xoay thứ tự): chữ ký fillRect
   GIỐNG HỆT cả 6 fixture cả 2 lần (240 rect/khung, số lần gán fillStyle
   giống hệt, 0 styleDiff, maxDx/Dy/Dw/Dh = 0 — kể cả fixture edge với
   NaN/±Inf); tốc độ lần 1: 1,13380 -> 0,96485 ms/khung (1,176x; nhanh hơn
   6/6 fixture, 1,121–1,233x), lần 2: 1,19170 -> 0,97683 ms/khung (1,220x;
   nhanh hơn 6/6 fixture, 1,174–1,272x). Lưu ý: số tuyệt đối đo trên mock
   canvas (fillRect là no-op) nên trong trình duyệt thật, nơi lệnh canvas
   chiếm phần lớn chi phí khung, lợi ích thực sẽ nhỏ hơn con số lab. Không
   chạm vòng bin RTA (đã vá 21:19), nhánh Spectrogram, specBandDb, solver,
   WASM, FIR hay QA. Ý tưởng lượt kế: hướng D — đo drawGraph FFT-on trên
   phổ thật (phần còn lại của ý tưởng đo measureFps từ 20:30/20:57); hoặc
   hướng C — rà soát loudFitError trên lưới phon rộng (10–100 phon, ý
   tưởng từ 19:20). --- */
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
/* ---------------- Tach kenh L/R Nhom 4 v2 ----------------
   Che do mac dinh Lien ket (hanh vi cu: mot bo band cho ca hai kenh).
   Khi tach: kenh L giu nguyen bo band hien tai (tham chieu toi store cua
   BAND_STORE), kenh R la ban sao doc lap; chuyen kenh chi doi con tro
   `bands` nen moi UI/graph/preset/solver cu deu lam viec voi bo dang xem.
   pushCoeffs gui ca hai bo xuong worklet (coeffs = L, coeffsR = R);
   worklet ap dung theo kenh o tang IIR. Dynamic EQ: cau hinh theo band
   dung chung, nhung gain/Q/tan so theo tung kenh (dynConfigForWorklet
   gui them fL/tL/qL/gL/fR/tR/qR/gR). Gioi han: FIR dung mot bo taps
   chung nen khong tach duoc — chuyen FIR va doi so band bi chan khi
   dang tach; ve Lien ket se lay bo dang xem lam bo chung. */
var LR_MODE="linked", LR_L=null, LR_R=null;
function lrCopyStore(store){
  var out=new Array(store.length); /* vong tu dong 08:09 nhom B: tien cap phat out + ghi chi so thay push (store la mang band that, thu tu doc freq/type/gain/q/on giu nguyen) */
  for (var i=0;i<store.length;i++){ var b=store[i]; out[i]={ freq:b.freq, type:b.type, gain:b.gain, q:b.q, on:!!b.on }; }
  return out;
}
function lrCoeffsFor(store, fs){
  var out=new Array(store.length); /* vong tu dong 08:09 nhom B: tien cap phat out + ghi chi so thay push (store la mang band that, guard gain 0 va thu tu rbjCoeffs giu nguyen) */
  for (var i=0;i<store.length;i++){
    var b=store[i];
    if (!b.on || (b.gain===0 && (b.type==="peaking" || b.type==="lowshelf" || b.type==="highshelf"))) out[i]=BAND_ID; /* (vong tu dong 14:50, nhom B): identity dung chung BAND_ID thay cap phat object moi; guard gain 0 chi 3 ho peaking/shelf, nhu bandCoeffs. Caller chi doc/postMessage structured-clone, khong mutate he so. */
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
/* Tier 2.2: khoi kiem tra store dung chung cho lrSelfCheck/msSelfCheck. */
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
/* ---------------- Tach kenh Mid/Side Nhom 4 (2026-11-06) ----------------
   Giong het mau tach L/R v2: mac dinh Lien ket; khi tach, kenh Mid giu
   bo band hien tai, kenh Side la ban sao doc lap; chuyen kenh chi doi con
   tro `bands`. Che do kenh 3 nac loai tru nhau (Lien ket / L-R / M-S):
   dang tach mot kieu thi bat kieu kia bi chan. pushCoeffs gui ca hai bo
   xuong worklet (coeffs = Mid, coeffsR = Side) va pushConfig gui msOn=true;
   worklet ma hoa L/R thanh M/S truoc tang IIR roi giai ma lai sau tang loc
   (xem nhanh msOn trong processIIR). Ve Lien ket lay bo dang xem lam bo
   chung. Gioi han giong L/R: chi IIR, chan FIR/doi so band khi dang tach,
   bo kenh con lai chi giu trong phien, preset/xuat theo bo dang xem. */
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
  /* Loai tru nhau 3 nac: bat M/S roi bat L/R phai bi chan, va nguoc lai;
     khoi phuc ve Lien ket dung bo band goc. */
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
  /* L/R van bat duoc sau khi M/S da ve Lien ket. */
  lrSetMode("L");
  ck(LR_MODE==="L");
  lrSetMode("linked");
  ck(LR_MODE==="linked");
  var el=_msCheckEl; if (el) el.textContent = "PASS " + pass + "/" + total + " — sao chép bộ band độc lập, hệ số identity, hệ số Mid/Side khác nhau theo gain, 3 nấc loại trừ nhau";
  msSyncUI();
  return { pass:pass, total:total };
}
msSelfCheck();
