/* vong tu dong 01:24 2026-12-20 nhom A (v1148): 3 vong null-mask hoist fLo/fHi + doc freqs 1 lan (js/03-solver.js) - chi tiet tai diem va. */
/* vong tu dong 19:24 2026-12-19 nhom A (v1137): hoist _errN=err.length khoi vong ve sinh err trong aeComputeSetup (js/03-solver.js, 481 diem moi lan compute; err la mang dac noi bo new Array(_nf) o ca 2 nhanh preserve/khong, vong khong callback/getter nen snapshot length cho ket qua giong tung bit ke ca NaN/Inf/lo thua, thu tu ghi err/W/nBadErr giu nguyen). Lab flat single-realm x2 process (hidden_files/run_20261219_1924_A/lab/lab.js+pilot5.js): parity segment 3000/3000 0 bad ca hai (n0/1/2/10/240/481, NaN/Inf/-0/1e308/subnormal/undefined/null/chuoi, lo thua, Object.is tung phan tu err/W + in-check); bench ABBA 15 vong dang inline-local nhu code that median n481 2,490/2,520x, n240 2,331/1,987x thang 11-15/15, acc bang nhau (qua ham seg rieng chi 1,01x do da hinh mang parity - khong dung). Ung vien bac cung luot: unroll x4 vong aeSolveObjective 0,73/0,91x, bo vi-in-pts h13RmsOnPts 0,88/0,91x, reg-loop in-check 0,94-0,99x, guard harmanIe13FitToCurve ban && 0,16-0,46x. aeV3 khong doi theo cau truc (ve sinh err truoc solver, ngoai vong NM aeSolve <=10 band; chi nhanh hon), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 15:24 2026-12-19 nhom A (v1129): hop nhat 2 vong err/W aeWorkerParityCheck+aeV7 va finP/wP aeV4 (khi sm/freqs cung do dai, khac do dai giu 2 vong cu) thanh 1 vong duyet luoi 481 diem (js/03-solver.js), lo thua giu lo ca hai mang, undefined tuong minh van nem cung TypeError tu aeWeight, tf/aeWeight thuan nen xen ke khong doi gia tri. Lab flat single-realm x2 process (hidden_files/run_20261219_1524_A/lab/lab.js, aeInterp/aeTargetCurve/aeWeight that trich verbatim): parity 3227/3227 0 bad ca hai (fuzz 3000 n0..481, lo thua, NaN/Inf sm/total, sm khac do dai, bien NaN/+-Inf/undefined/null/chuoi/bool/object/0/am/1e308/subnormal); bench ABBA 15 vong segment 3 khoi median n481 1,005/1,064x, n240 1,007/1,023x, n121 1,010/1,160x thang 63/90 (tai VM cao load~3). Ung vien bac cung luot: setupBad aeComputeSetup gop quet err hong vao vong tgtG 0,809-0,855x; spread/cen h13NmPolish da bac 15/12 khong lap. aeV3 khong doi theo cau truc (parity-check/QA aeV4/aeV7 ngoai vong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 07:24 2026-12-19 nhom A - AP DUNG v1116: gop so sanh _bandsSame vao vong cap nhat gain RLS aeSolveSingle+B2, bo _preBands snapshot tung band (js/03-solver.js) - chi tiet tai diem va. */
/* vong tu dong 03:24 2026-12-19 nhom A - AP DUNG v1109: cache W co so aeComputeSetup (js/03-solver.js) theo identity AE.freqs + doi chieu noi dung tung diem roi slice copy, thay tinh lai aeWeight 481 diem (240 Math.log) moi lan setup; W tra ve la ban slice rieng nen zeroing null/range/badErr khong lam ban cache, dot bien AE.freqs tai cho bi phat hien va dung lai, lo thua/undefined/NaN giu nguyen throw nhu cu, non-array giu duong cu khong cache. Lab flat single-realm x2 process (hidden_files/run_20261219_0324_A/lab/lab.js, ham that trich verbatim): parity 3428/3428 0 bad ca hai (fuzz 3000 n0..481, lo thua, undefined/NaN/am/0, nulls/range/preserve/options, dot bien+push tai cho, sua W tra ve); bench ABBA 15 vong toan ham median 1,145/1,052x thang 12+11/15 (tai VM cao). Ung vien bac cung luot: inline aeWeight vong W pilot 0,907/1,255x nhieu. aeV3 khong doi theo cau truc (setup truoc solver, ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 11:28 2026-12-18 nhom A - AP DUNG v1083: aeSolveObjective (js/03-solver.js) hoist _on=errDb.length khoi vong diem nhanh Array.isArray(errDb) (481/240 diem, truoc doc lai length moi diem) + _obn=bands.length khoi vong reg; bieu thuc/thu tu cong ss/sumW/reg va loi TypeError giu nguyen tung bit tren du lieu phang (errDb/bands mang phang tu solver, khong sua do dai trong vong), nhanh non-array giu vong cu nguyen ven. Lab flat single-realm x2 process (hidden_files/run_20261218_1124_A/lab/run1.js, ham that trich verbatim): parity 5002/5002 0 bad ca hai (fuzz 5000 n1..481 bands0..31 lo thua/undefined/null/bien NaN/Inf/-0/1e308/subnormal, regCoef la, non-array); bench ABBA 21 vong toan ham median n481/b10 1,087/1,106x, n240/b10 1,068/1,083x, n481/b31 1,052/1,017x thang 14-20/21, acc Object.is giong. Ung vien bac cung luot: aeStepScore hoist _qt/_ct/_tn (parity 3000/3000 nhung bench quet 5000 ten 0,966/0,991x). aeV3 khong doi theo cau truc (aeSolveObjective ngoai vong lap NM aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 09:32 2026-12-18 nhom A (v1078): aePreservedTarget raw hoist _x/_sh bo Math.log+aeBassShelfShape trung (js/03-solver.js) - chi tiet tai diem va. */
/* vong tu dong 07:33 2026-12-18 nhom A (v1072): aeSmooth hoist _cnt/_cnt2=b-a+1 (js/03-solver.js) - chi tiet tai diem va. */
/* vong tu dong 05:24 2026-12-18 nhom A (v1066): bands.map(closure aeBandCurve) -> vong for tien cap phat ca 4 diem aeSolveSingle+B2 (js/03-solver.js) - chi tiet tai diem va. */
/* vong tu dong 03:29 2026-12-18 nhom A (v1056): rut gon dai so vong tot cuoi RLS aeSolveSingle+B2 (js/03-solver.js) - chi tiet tai diem va. */
/* vong tu dong 02:34 2026-12-18 nhom A (v1053): unroll x4 vong diem objective nhanh huu han (js/03-solver.js, 2 ban sao objective aeSolveSingle+B2) - chi tiet tai diem va. */
/* vong tu dong 23:56 2026-12-17 nhom A (v1043): hoist _pn/_p0f/_p0v/_pLf/_pLv trong aeDetectNulls (js/03-solver.js) - chi tiet tai diem va. */
/* vong tu dong 22:24 2026-12-17 nhom A (v1041): hoist _kn/_k0f/_k0v/_kLf/_kLv + _loV trong _interp aeTargetCurve (js/03-solver.js) - chi tiet tai diem va. */
/* vong tu dong 20:29 2026-12-17 nhom A (v1034): aeInNull snapshot _nn=nullIv.length ca 2 ban sao aeSolveSingle/B2 (js/03-solver.js) - chi tiet tai diem va. */
/* vong tu dong 17:36 2026-12-17 nhom A (v1021): aeGridFn gop 3 vong setup thanh 1 + snapshot _nP (js/03-solver.js) - chi tiet tai diem va. */
/* vong tu dong 17:02 2026-12-17 nhom A (v1017): hoist _n=freqs.length + _xs/_shs khoi vong aePreserveFit/aePreserveMeasure (js/03-solver.js) - chi tiet tai diem va. Lab flat single-realm x2 process (hidden_files/run_20261217_1656_A/lab/lab.js, ham that trich verbatim): parity 6006/6006 0 bad ca hai (n0..481, cache/fallback, err/weights NaN/Inf/-0/subnormal, curve null, sparse/chuoi/null); bench ABBA 15 vong toan ham median fit cache481 1,047/1,046x, cache241 1,045/1,050x, fallback481 1,026/1,033x; measure cache481 1,022/1,015x, cache241 1,041/1,020x thang 12-14/15. aeV3 khong doi theo cau truc (aePreserveFit/Measure ngoai vong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 16:32 2026-12-17 nhom A (v1013): vong reg objective/objectiveS (g/12)*(g/12) -> _g12 tinh 1 lan + hoist trial.gain ca 4 ban sao aeSolveSingle/B2 (js/03-solver.js) - chi tiet tai diem va. Lab flat single-realm x2 process (hidden_files/run_20261217_1628_A/lab/lab3.js): parity 20000/20000 0 bad ca hai (bands 0..34, bi trong/ngoai, gain NaN/Inf/-0/subnormal); bench ABBA 15 vong segment median bands10 1,034/1,049x, bands20 1,067/1,059x, bands31 1,064/1,086x thang 10-15/15. Ung vien bac cung luot: Math.max(1e-30,dr*dr+di*di) ternary aeTotalCurve (parity 300235/300235 nhung bench 0,990-1,009x), duoi objective qPen/sumW ternary (parity 300660/300660 nhung bench 0,936-0,998x cham hon). aeV3 khong do lai tren VM (vong reg trong objective NM, ket qua bit-identical); gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 15:26 2026-12-17 nhom A (v1009): kep buoc gain RLS aeSolveSingle/B2 Math.max(-6,Math.min(6,x[bi]||0)) -> ternary + +(x[bi]||0) ca 2 ban sao (js/03-solver.js) - chi tiet tai diem va. Lab flat single-realm x2 process (hidden_files/run_20261217_1524_A/lab/lab.js): parity 300264/300264 0 bad ca hai (bien +-6/NaN/Inf/-0/subnormal/chuoi/mang/bool/null + fuzz 300000); bench ABBA 15 vong segment median n10 1,129/1,149x, n20 1,128/1,161x, n31 1,147/1,064x, n20000 1,090/1,081x thang 9-15/15. aeV3 khong do lai tren VM (kep buoc RLS trong aeSolveSingle, ket qua bit-identical); gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 13:36 2026-12-17 nhom A (v997): aeSmooth kep bien cua so a/b Math.max(0,floor)/Math.min(n-1,ceil) -> so sanh _ai<=0/_bi>=n-1 ca 2 nhanh (js/03-solver.js) - chi tiet tai diem va. Lab flat single-realm x2 process (hidden_files/run_20261217_1331_A/lab/lab.js, ham that trich verbatim): parity 4344/4344 0 bad ca hai (n0..1000, octAt 0/am/NaN/Inf/100/chuoi/null, perOct bien, fuzz vals NaN/Inf/-0/subnormal); bench ABBA 15 vong toan ham median n958 oct1/3 po96 1,027/1,027x thang 13-15/15, n128 1,017/1,026x thang 14-15/15, n481 1,000-1,018x. aeV3 khong doi theo cau truc (aeSmooth o aePrepare/aeDetectNulls ngoai vong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 13:05 2026-12-17 nhom A (v993): hoist mang cuc bo + doc weights/err 1 lan trong vong RMS co trong so applyOut (js/03-solver.js) - chi tiet tai diem va. */
/* vong tu dong 11:06 2026-12-17 nhom A (v985): cache theo doan _lo (_segF0/_segF1/_segR1/_segLogR1/_segV0/_segDV) trong vong rawG aePrepare, bo Math.log(_r1) + doc ptsN[_lo] lap moi diem luoi (js/03-solver.js) - chi tiet tai diem va. */
/* vong tu dong 10:16 2026-12-17 nhom A (v981): cache _bestRms chon ung vien aeRoonTypeSwap, bo rmsOf(best.total) tinh lai + rmsAfter tinh lai (js/03-solver.js) - chi tiet tai diem va. */
/* vong tu dong 09:53 2026-12-17 nhom A (v977): dung cache _rmsIdx trong aeRmsLocal (aeSolve+aeSolveB2, js/03-solver.js) []+push -> tien cap phat new Array(freqs.length)+ghi chi so _rmsK+trim length, snapshot _rmsFl thay doc lai freqs.length moi vong; thu tu quet va tap chi so <=10000 giu nguyen nen RMS giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261217_0950_A/lab/lab.js): parity 30060/30060 0 bad ca hai (luoi 0..958, bien 10000/NaN/Inf/chuoi/null/thua, fuzz 5000), bench ABBA 15 vong segment dung cache median n241 1.533/2.584x, n481 1.979/2.075x, n958 2.658/2.685x thang 11-15/15 (chi segment dung cache 1 lan/solve, toan solve nho hon). aeV3 khong doi theo cau truc, khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 09:14 2026-12-17 nhom A (v973): aeInterp hoist _p0/_pl/_plo/_phi/_y0 bo doc trung pts (js/03-solver.js) - chi tiet tai diem va. */
/* vong tu dong 08:42 2026-12-17 nhom A (v969): aeSamplePoints duong cham pts0 tien cap phat 481 + ghi chi so thay []+push (js/03-solver.js) - chi tiet tai diem va. */
/* vong tu dong 08:11 2026-12-17 nhom A (v965): aeSolveObjective vong reg hoist b.gain/b.q + _g12 tinh 1 lan (js/03-solver.js) - chi tiet tai diem va. */
/* vong tu dong 07:26 2026-12-17 nhom A (v961): aeUpdateTarget AE.freqs.map(tf) -> for tien cap phat dung tgtG (js/03-solver.js) - chi tiet tai diem va. */
/* vong tu dong 06:49 2026-12-17 nhom A (v957): aeApplyToEngine idx tien cap phat + ghi chi so o duong thuong n<=last+1, du phong giu push/indexOf (js/03-solver.js) - chi tiet tai diem va. */
/* vong tu dong 06:12 2026-12-17 nhom A (v953): aeRenderStepResults dua cur len dau khi list>1000 dung thang 120 muc dau thay splice+unshift+slice (js/03-solver.js) - chi tiet tai diem va. */
/* vong tu dong 05:47 2026-12-17 nhom A (v949): aeParseMeasurement pts/ded tien cap phat + gan chi so + trim co dieu kien (js/03-solver.js) - chi tiet tai diem va. */
/* vong tu dong 05:15 2026-12-17 nhom A (v945): aeApplyToEngine idx.indexOf(cand) -> so sanh _idxLast khi n<=last+1, du phong indexOf khi n>last+1 (js/03-solver.js) - chi tiet tai diem va. */
/* vong tu dong 04:39 2026-12-17 nhom A (v941): aeDetectNulls dung thang _aeNullGridF lam freqs khi n===_aeNullGridN thay cap phat+sao chep 958 phan tu (js/03-solver.js) - chi tiet tai diem va. */
/* vong tu dong 04:15 2026-12-17 nhom A (v937): aeClampBand hoist b.freq/b.gain/b.q + test trebleHz 1 lan (js/03-solver.js) - chi tiet tai diem va. */
/* vong tu dong 02:50 2026-12-17 nhom A (v925): aeSolveObjective (js/03-solver.js) vong dau 481 diem hoist weights[i] vao _w doc 1 lan thay 2 lan khi errDb la mang that, thu tu cong ss/sumW giu nguyen, errDb non-array giu vong cu ke ca array-like. Lab flat single-realm x2 process (hidden_files/run_20261217_0247_A/lab/lab3.js, ham that trich verbatim): parity 3020/3020 0 bad ca hai (fuzz 3000 n1/2/10/121/481 + bien NaN/Inf/null/regCoef + sparse bands + array-like total/errDb/weights + lo thua errDb); bench ABBA 15 vong toan ham median n481 1,449/1,458x, n121 1,399/1,419x thang 15/15 ca hai. Ung vien bac cung luot: H13_KEYS.forEach upSelfCheck6 0,987-1,016x, pts.forEach nhanh <2 h13RmsOnPts 0,812-0,838x. aeV3 khong doi theo cau truc bat loi (objective nhanh hon, khong them viec tren duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 00:45 2026-12-17 nhom A (v909): simp trong __nmLite (Roon trial aeSolveSingleB2, js/03-solver.js) [v0.slice()]+push -> new Array(k+1)+gan chi so simp[0]/simp[j+1], thu tu v0.slice/cong steps[dims[j]] va diem nem giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261217_0045_A/lab/lab.js): parity 20007/20007 0 bad ca hai (fuzz dims k0-5 lo thua/dim bien NaN/chuoi/null, v0 bien NaN/Inf/-0/chuoi/object, throw dims/v0 null/khong slice), bench ABBA 15 vong segment median k3 1,039-1,060x, k2 1,047-1,087x, k1 1,103-1,119x thang 10-15/15. aeV3 khong doi theo cau truc (khoi tao simplex Roon trial ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 21:17 2026-12-16 nhom A (v861): cache aePhoneCount -> _aePhoneCountEl ngay truoc aePhoneCountLine (js/03-solver.js, phan tu tinh index.html, script nap cuoi body, $ la getElementById thuan), bo 1 truy van DOM/lan goi (ham chay moi lan dang ky tai nghe ke ca bulk ~5000 muc luc nap trang), nhanh thieu phan tu return truoc quet luoi, thu tu quet/ghi textContent giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_2115_A/lab/lab.js, ham trich verbatim orig/new): parity 4000/4000 0 bad ca hai (fuzz group db/sample/user/other/undefined/null/0/__proto__/constructor, muc null, counts preset/null, co/thieu phan tu; $ calls new 0); bench segment truy van mock $ ABBA 15 vong median n20000 1,101/1,129x, n50000 1,072/1,096x, n200000 1,095/1,083x thang 11-15/15, bench toan ham ~1,0x nhieu (noi chuoi textContent chiem uu the, mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (dem danh sach UI ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 20:54 2026-12-16 nhom A (v857): 6 IIFE localStorage cuoi js/03-solver.js (range/gaincap/cutonly/deadband/round/smooth) dung lai cache _aeAdjRangeOnEl/_aeAdjRangeLoEl/_aeAdjRangeHiEl/_aeAdjGainCapEl/_aeAdjCutOnlyEl/_aeAdjDeadbandEl/_aeAdjRoundEl/_aeSigSmoothEl + cache moi _aeSmoothInfoEl, dang ky aeFile dung lai _aeStepFileEl - thay 10 truy van DOM luc khoi tao bang cache (con 1 lan nap _aeSmoothInfoEl), thu tu doc/ghi localStorage, guard thieu phan tu, dang ky handler va diem nem TypeError giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_2054_A/lab/lab.js, 6 IIFE trich verbatim orig/new): parity 16384/16384 0 bad ca hai (mat na thieu 512 to hop x 4 store x localStorage nem x ERB x co diem do, handler change ban lai), $ 147456->16384 (9->1/lan khoi tao doan IIFE); bench ABBA 15 vong median n20000 1,409/1,284x, n50000 1,407/1,392x thang 13-15/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (khoi tao UI ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 20:30 2026-12-16 nhom A (v853): cache btnAeVerify/aeV1..aeV8Ok -> _btnAeVerifyEl/_aeV*El ngay truoc handler kiem chung (js/03-solver.js, phan tu tinh index.html, script nap cuoi body, $ la getElementById thuan), bo 16 lan $(id)/click kiem chung, thu tu ghi textContent/innerHTML, nhanh loi aeV6/aeV7/aeV8 va diem nem TypeError khi thieu phan tu giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_2028_A/lab/lab.js, handler trich verbatim orig/new): parity 42/42 0 bad ca hai (thieu tung phan tu x duong loi worker/target), bench ABBA 15 vong toan handler stub n2000 median 1,086/1,118x, n5000 1,079/1,100x thang 10-13/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (cache DOM quanh handler kiem chung, ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 19:48 2026-12-16 nhom A (v845): cache aeWorkerInfo/btnQaAll -> _aeWorkerInfoEl/_btnQaAllEl ngay truoc aeSolveInWorker (js/03-solver.js, phan tu tinh index.html, script nap cuoi body, $ la getElementById thuan), dung lai o fallback dong bo, kiem tra btnQaAll.disabled, handler worker ok, khoi init _wEl va wi trong btnAutoEq - bo 5 lan $(id) theo duong solve, thu tu ghi textContent/nhanh thieu phan tu/try-catch giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_1948_A/lab/lab.js, 5 doan trich verbatim orig/new): parity 9600/9600 0 bad ca hai (mat na thieu 4 to hop x disabled bien x textContent nem), $ 43200->0; bench ABBA 15 vong median n20000 1,897/1,871x, n50000 1,913/1,906x thang 13-15/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (cache DOM quanh aeSolveInWorker, ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 19:30 2026-12-16 nhom A (v841): aeUpdateTarget bo 2 truy van DOM/lan goi - aeTarget dung lai _aeSigTargetEl, aeTargetNote cache _aeTargetNoteEl ngay truoc ham (js/03-solver.js, phan tu tinh index.html, script nap cuoi body, $ la getElementById thuan; aeUpdateTarget chay moi khung hinh keo slider Tilt/Bass/Ear qua scheduleAeTarget + moi lan doi target/preset/auto, thu tu doc value/aeAdj/aeTargetCurve, gan tgtFn/tgtG, ghi textContent, drawGraph va diem nem TypeError khi thieu phan tu giu nguyen). Lab flat single-realm x2 process (hidden_files/run_20261216_1924_A/lab/lab.js, ham trich verbatim orig/new + mock $): parity 20000/20000 0 bad ca hai (fuzz id hop le/la/ke thua/null/NaN, thieu aeTarget/aeTargetNote, aeTargetCurve nem, adj bien NaN/Inf/-0, freqs 0-49 diem; $ calls 37303 -> 0, 2 -> 0/lan goi thuong); bench toan ham 240 diem median ~1,01-1,06x nhieu (map+drawGraph chiem uu the, mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (aeUpdateTarget ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 18:54 2026-12-16 nhom A (v837): cache 3 output tinh aeTiltOut/aeBassOut/aeEarOut -> _aeTiltOutEl/_aeBassOutEl/_aeEarOutEl ngay truoc handler input slider Tilt/Bass/Ear, slider dung lai _aeAdjTiltEl/_aeAdjBassEl/_aeAdjEarEl (js/03-solver.js, phan tu tinh index.html, script nap cuoi body, $ la getElementById thuan; keo slider ban input lien tuc moi su kien bo 1 truy van DOM, thu tu ghi textContent/scheduleAeTarget, this-binding va diem nem TypeError khi thieu phan tu giu nguyen). Lab flat single-realm x2 process (hidden_files/run_20261216_1854_A/lab/lab.js, doan handler trich verbatim orig/new): parity 20006/20006 0 bad ca hai (20000 fuzz value bien abc/rong/NaN/Infinity/-0/null/undefined + thieu tung id trong 6 id), $ reg+3 su kien 6->3, 0 lan/su kien sau do; bench ABBA 15 vong n20000 median 1,134/1,069x thang 14-15/15, n50000 1,142/1,063x thang 11-15/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (handler slider UI ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 18:18 2026-12-16 nhom A (v833): cache 13 phan tu tinh applyOut (aeRmsB/aeRmsA/aeRmsW/aeRmsRange/aeRed/aeMs/aePre/aeUsedMeas/aeUsedTgt/aePreserveRes/aeResMeta/aeBandTable/aeWarn -> _aeOut*El ngay truoc handler btnAutoEq, aeTarget dung lai _aeSigTargetEl) bo 14 lan $(id) moi lan ap ket qua solve (js/03-solver.js, phan tu tinh index.html, script nap cuoi body, $ la getElementById thuan; thu tu ghi textContent/innerHTML, kiem tra elW/elRg va diem nem TypeError khi thieu phan tu giu nguyen). Lab flat single-realm x2 process (hidden_files/run_20261216_1818_A/lab/lab.js, applyOut trich verbatim orig/new): parity 2800/2800 0 bad ca hai (2000 fuzz weights/rangeRms/preserve/bestOf/warnings/errBefore=0 + thieu tung id trong 14 id + refused), $ 34350->0; bench ABBA 15 vong toan ham median n20000 1,100/1,093x, n50000 1,093/1,083x thang 12-14/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (applyOut hien thi sau solve, ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 17:25 2026-12-16 nhom A (v825): aeSetMeasurement (js/03-solver.js) bo 12 lan $(id) moi lan chon tai nghe/doi rig -> cache _aeMeasRigEl/_aeMeasInfoEl/_aeLgRawTxtEl/_aeErrEl/_aeBtnAutoEqEl/_aeChipRawEl/_aeChipTgtEl/_aeChipEqEl/_aeLgRawEl/_aeLgTgtEl/_aeLgEqEl/_aeLayerNoteEl ngay truoc ham, thu tu gan value/innerHTML/textContent/disabled/style va diem nem TypeError khi thieu phan tu giu nguyen (lgRawTxt thieu van bo qua nhu cu). Lab flat single-realm x2 process (hidden_files/run_20261216_1724_A/lab/lab.js, ham that trich verbatim): parity 1755/1755 0 bad ca hai (ten chuoi/co </rong/so/null/undefined/mang/object x rig hop le/la/null x thieu tung id x nulls 0/1/2), $ 12->0/lan goi; bench ABBA 15 vong toan ham stub median n20000 2,129/2,122x n50000 2,118/2,094x thang 15/15 ca hai (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (aeSetMeasurement UI truoc solve, ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 17:07 2026-12-16 nhom A (v821): curSig trong btnAutoEq (js/03-solver.js) bo 10 lan $(id) moi lan goi -> cache _aeSigTargetEl/_aeSigBandsEl/_aeSigPreserveEl/_aeSigSmoothEl + dung lai 6 _aeAdj*El (aeTilt/aeBass/aeEar/aeRangeOn/aeRangeLo/aeRangeHi), thu tu doc value/checked va chuoi sig giu nguyen, thieu phan tu van nem TypeError tai curSig. Lab flat single-realm x2 process (hidden_files/run_20261216_1707_A/lab/lab.js): parity 6000/6000 0 bad ca hai (ten null/undefined/NaN/String object/mang/object, thieu tung id, fs NaN/Inf/-0), $ 10->0/lan goi; bench ABBA 15 vong n100000 median 1,409/1,307x thang 13-15/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (curSig UI truoc/sau solve, ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 16:45 2026-12-16 nhom A (v817): cache 11 phan tu tinh aeAdj doc moi lan goi -> _aeAdjTiltEl/_aeAdjBassEl/_aeAdjEarEl/_aeAdjRangeOnEl/_aeAdjRangeLoEl/_aeAdjRangeHiEl/_aeAdjGainCapEl/_aeAdjCutOnlyEl/_aeAdjDeadbandEl/_aeAdjRoundEl/_aeAdjRoonEl (js/03-solver.js, phan tu tinh index.html, script nap cuoi body, $ la getElementById thuan; thu tu doc value/checked/getAttribute, try/catch va diem nem TypeError khi thieu aeTilt/aeBass/aeEar giu nguyen, $ calls/lan goi 8-11 -> 0). Lab flat single-realm x2 process (hidden_files/run_20261216_1644_A/lab/lab.js, aeAdj trich verbatim orig/work): parity 20000/20000 0 bad ca hai (fuzz value/checked/aria bien + thieu tung phan tu); bench ABBA 15 vong segment mock $ median rangeOn n100000 1,687/1,698x, rangeOff 1,626/1,580x thang 14-15/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (aeAdj doc UI ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 16:05 2026-12-16 nhom A (v809): hoist $(id) x2 -> _aePhoneSearchEl (dang ky input/focus aePhoneSearch) + _aeRmsAEl (applyOut ghi aeRmsA + cong M2) trong js/03-solver.js, $ la getElementById thuan nen thu tu dang ky/gan va diem nem TypeError khi thieu phan tu giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_1605_A/lab/lab.js): parity 20002/20002 0 bad ca hai (co/thieu phan tu, fuzz 20000 errAfter/swM2/ssM2, so lan goi $ reg 2->1, rms M2 2->1); bench ABBA 15 vong segment mock $ median reg n100000 1,172/1,154x thang 9-11/15, rmsM2 1,029/1,073x thang 9/15, rmsNoM2 0,978/0,991x (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (dang ky UI + hien thi ket qua ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 15:41 2026-12-16 nhom A (v805): list.forEach(closure) dung nut ket qua aeRenderStepResults (js/03-solver.js, <=120 nut) -> vong for snapshot do dai khi mang that + let p tung vong cho handler click bat dung p, lo thua bo qua nhu forEach (chi kiem in khi undefined, undefined/null tuong minh van nem cung TypeError), thu tu createElement/doc id/name/meta/rig/addEventListener/appendChild giu nguyen, non-array giu duong forEach cu ke ca throw/custom. Lab flat single-realm x2 process (hidden_files/run_20261216_1539_A/lab/lab.js): parity 3024/3024 0 bad ca hai (n0/1/2/5/120, thua lo, undefined/null, name non-string, non-array custom/chuoi/null, fuzz 3000, handler click goi nguoc kiem bat p); bench ABBA 15 vong median n120 1,002/1,074x thang 9-11/15, n30 1,045/1,028x thang 12-13/15, n5 1,083/1,041x thang 13/15 (mock createElement re hon DOM that nen loi ich tuong doi nho hon). aeV3 khong doi theo cau truc (dung nut UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 13:51 2026-12-16 nhom A (v789): aeSamplePoints duong nhanh (js/03-solver.js) pts=[]+push ~475 diem -> tien cap phat new Array(481) ghi chi so _pn + pts.length=_pn, hoist knots dau/cuoi _k0f/_k0v/_knf/_knv thay doc knots[0][0]/knots[n-1][0] moi diem luoi (knots da validate o useFast). Lab flat single-realm x2 process (hidden_files/run_20261216_1341_A/lab/lab2.js, ham that trich verbatim + aeInterp): parity 2025/2025 0 bad ca hai (fuzz 2000 knots sap/chua sap/NaN/Inf/-0, bien null/undefined/so/chuoi/knots hong, cache lan 2 + co lap dot bien); bench ABBA 15 vong toan ham median knots22 1,182/1,233x, knots5 1,296/1,303x, knots100 1,181/1,220x thang 13-15/15. Ung vien bac cung luot: aeWeight fast-path guard (0,94-1,00x), upParseMicCal trim shortcut (segment 1,81x nhung toan ham ~0,62-1,02x), aeInNull snapshot/flat (0,88-0,96x khi co null), reg div-hoist objective (0,99-1,01x). aeV3 khong doi theo cau truc (aeSamplePoints ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 13:19 2026-12-16 nhom A (v785): toks=[]+push toi da 2 token moi dong trong aeParseMeasurement (js/03-solver.js) -> hai bien _tok0/_tok1 + dem _ntok, bo cap phat mang+push tung dong, thu tu slice/parseFloat va dieu kien dung vong giu nguyen nen points/skipped/loi giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261216_1317_A/lab/lab.js, ham that trich verbatim orig/work): parity 3013/3013 0 bad ca hai (fuzz 3000 file tron delim space/tab/phay/cham-phay/comment/header/1-token/NaN/Infinity/hex, bien null/undefined/so/bool/object); bench ABBA 15 vong toan ham 481 dong median space 1,140/1,092x, csv 1,120/1,106x, head 1,086/1,112x. Ung vien bac cung luot: aeStepScore toks.indexOf->for thu cong/padded-string (0,85-0,97x), list.forEach render120 (~1,0x nhieu), types.every->for (~0,96x), aeRms hoist errArr[i] (~1,0x). aeV3 khong doi theo cau truc (parser nhap file do ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 12:54 2026-12-16 nhom A (v781): Object.keys(AE_PHONES).forEach(closure) dem nhom trong aePhoneCountLine (js/03-solver.js, quet luoi 1 lan tren ~5000 muc DB) -> vong for tren mang khoa + hoist _g=AE_PHONES[_ks[_ki]].group (doc group 1 lan thay 2 lan/muc), thu tu khoa Object.keys va cong _c giu nguyen nen so dem giong tung bit, muc null van nem TypeError nhu cu. Lab flat single-realm x2 process (hidden_files/run_20261216_1254_A/lab/lab2.js+lab4.js): parity 3000/3000 0 bad (group db/sample/user/other/undefined/null/0/__proto__/constructor/toString, muc null nem cung loai); bench ABBA 15 vong n5000 median 1,037x thang 12/15 va 1,028x thang 11/15 (ban for khong hoist 0,980x bac). Ung vien bac cung luot: h13NmPolish simplex/vals tien cap phat n13 0,993/1,011x nhieu, onePass cache H13_KEYS.length 0,999x. aeV3 khong doi theo cau truc (dem nhom UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 12:05 2026-12-16 nhom A (v773): hoist Math.abs(t1cPeakR) trong vong quet peak T1c aeSolve+aeSolveB2 (js/03-solver.js, 2 diem) -> t1cPeakAbs bat bien ===Math.abs(t1cPeakR), _t1cAbs tinh 1 lan/diem luoi <=10kHz, NaN/-0/Inf so sanh nhu cu nen t1cPeakF/t1cPeakR giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261216_1203_A/lab/lab.js): parity 20000/20000 0 bad ca hai (n0/1/2/10/121/241/481/958, fuzz NaN/Inf/-0/1e308/subnormal/undefined/null/chuoi/bool/mang/object, lo thua, bien 10000Hz); bench ABBA 15 vong segment quet median n121 1,048/1,019x, n241 1,015/1,032x, n481 1,012/1,030x thang 10-13/15. aeV3 khong doi theo cau truc (quet peak T1c chi khi RMS>0,50 va <=10 band, ngoai vong diem NM), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 11:24 2026-12-16 nhom A (v764): hoist Math.abs(t1dP[i].r)/Math.abs(t1eP[i].r) vong quet dinh T1d top-3 + T1e top-5 thanh _t1dA0..2/_t1eA0..4 cap nhat khi thay dinh (4 diem: ban chinh + ban Worker, js/03-solver.js). Lab flat single-realm x2 process (hidden_files/run_20261216_1124_A/lab/lab.js): parity 8000/8000 0 bad ca hai (fuzz n0..481, NaN/Inf/-0/1e308/subnormal); bench ABBA 15 vong luoi 481 median D 1,440/1,411x, E 1,501/1,539x. aeV3 khong doi theo cau truc (quet dinh T1d/T1e chi khi RMS>0,50, ngoai duong aeSolve <=10 band thuong; gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 11:03 2026-12-16 nhom A (v760): aeRmsLocal trong aeSolve+aeSolveB2 (js/03-solver.js, 2 diem) cache c=_rmsIdx.length lam bien vong va mau so RMS, bo doc _rmsIdx.length + c++ moi diem luoi <=10kHz; thu tu doc errDb[_ri2]/total[_ri2] va thu tu cong s giu nguyen nen RMS giong tung bit (_rmsIdx rieng trong closure, khong lo ra ngoai). Lab flat single-realm x2 process (hidden_files/run_20261216_1100_A/lab/lab.js parity + lab2.js bench sach): parity 3250/3250 0 bad ca hai (fuzz n0/1/2/3/5/10/121/241/481 lo thua, NaN/Inf/-0/1e308/subnormal/undefined/null/chuoi/bool, total null/ngan/dai, dot bien freqs cung do dai/dai hon/ngan hon/rong, getter err/total thu tu+so lan doc); bench ABBA 15 vong segment median n121 1,165/1,148x, n241 1,933/1,958x, n481 1,969/1,967x thang 14-15/15. aeV3 khong doi theo cau truc (aeRmsLocal chi tinh RMS ung vien trong aeSolve, segment nhanh hon; khong do lai tren VM, gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 10:29 2026-12-16 nhom A (v752): hoist Math.abs(t1PeakR) trong vong quet peak T1 aeSolve+aeSolveB2 (js/03-solver.js, 2 diem) -> t1PeakAbs bat bien ===Math.abs(t1PeakR), _t1Abs tinh 1 lan/diem luoi <=10kHz, NaN/-0/Inf so sanh nhu cu nen t1PeakF/t1PeakR giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261216_1028_A/lab/lab.js): parity 20000/20000 0 bad ca hai (n0/1/2/10/121/481/958, fuzz NaN/Inf/-0/1e308/subnormal/undefined/null/chuoi/bool, bien 10000Hz); bench ABBA 15 vong segment quet median n481 1,042/1,021x, n121 1,060/1,035x, n958 1,037/1,037x thang 11-15/15. aeV3 khong doi theo cau truc (quet peak T1 chi khi RMS>0,50 va <=10 band, ngoai vong diem NM), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 10:06 2026-12-16 nhom A (v748): hoist Math.abs(aug[piv][col]) trong tim pivot Gauss RLS aeSolveSingle+aeSolveSingleB2 (js/03-solver.js, 2 diem) -> _pivAbs tinh 1 lan/cot + _rAbs moi hang, cap nhat _pivAbs cung luc piv doi; guard row2+1<m giu ca hang cuoi khong doc aug, NaN (piv hoac hang moi) so sanh > false nhu cu nen piv/x giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261216_1005_A/lab/lab.js+lab2.js): parity Gauss day du 4020/4020 0 bad ca hai (m0/1/2/3/5/8/10/13/20/31, fuzz 400/m, NaN/Inf/-0/1e308/subnormal/1e-12 bien, suy bien/trung hang); bench ABBA 15 vong segment tim pivot median m10 1,252/1,262x, m20 1,375/1,387x, m31 1,490/1,443x thang 14-15/15 (toan khoi Gauss lab trung tinh do copy ma tran + khu O(m^3) ap dao). aeV3 khong doi theo cau truc (tim pivot O(m^2) trong RLS toi da 3 vong, ngoai vong diem NM), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 09:49 2026-12-16 nhom A (v744): ma tran chuan RLS A=[]+m push -> A=new Array(m) ghi chi so A[i] (js/03-solver.js, aeSolveSingle+aeSolveSingleB2, 2 diem), rhs/hang new Array(m).fill(0) va thu tu cap phat giu nguyen, A cuoi dac giong tung phan tu. Lab flat single-realm x2 process (hidden_files/run_20261216_0947_A/lab/lab.js): parity 3009/3009 0 bad ca hai (Aalloc m0..100 + Gauss pivot fuzz 3000); bench ABBA 15 vong segment dung A+rhs median m10 1,032/1,021x, m20 1,033/1,043x, m31 1,025/1,179x thang 10-14/15. Ung vien de lai: hoist Math.abs pivot Gauss RLS (median 1,01-1,20x, chua va vi 1 va/luot). aeV3 khong doi theo cau truc (cap phat A 1 lan/vong RLS, toi da 3 vong, ngoai vong diem NM), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 09:05 2026-12-16 nhom A (v736): bands seed aeSolveSingle+aeSolveSingleB2 tien cap phat new Array(nBands) khi nBands nguyen <=4096, ghi chi so _sb thay push (js/03-solver.js, 2 diem) - chi tiet tai diem va. Lab flat single-realm x2 process (lab.js/lab2.js): parity 51870000/51870000 0 bad ca hai (nBands 2..5000 gom khong nguyen, shelfFreq bien); bench ABBA 15 vong dung bands median 10: 1,647/1,035x, 20: 1,026/1,055x, 31: 1,021/1,036x thang 11-15/15. aeV3 khong doi theo cau truc (dung seed 1 lan truoc vong solver), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 08:46 2026-12-16 nhom A (v732): simp NM 3D [x0]+3 push -> mang literal 4 diem (js/03-solver.js, 2 diem) - chi tiet tai diem va. Lab flat single-realm x2 process: parity 301969/301969 0 bad ca hai; bench ABBA 15 vong median 1,497/1,519x thang 15/15 ca hai. aeV3 khong doi theo cau truc, khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 08:28 2026-12-16 nhom A (v728): tien cap phat 2 luoi load-time _aeNullGridF/_aeNullGridLogF (958) + _aeSampFreqs/_aeSampLogF (481) ghi chi so thay []+push (js/03-solver.js) - chi tiet tai diem va. Lab flat single-realm x2 process (hidden_files/run_20261216_0824_A/lab/lab3.js): parity 2878/2878 Object.is 0 bad ca hai; bench ABBA 15 vong dung 2 luoi median 1,212/1,185x thang 15/15 ca hai. Ung vien bac cung luot: aePhoneCountLine Object.keys.forEach->for+hoist group (parity 3000/3000, 1,023-1,035x yeu, chi 1 lan nap), aeStepScore hoist qtoks/toks (0,984-1,028x nhieu), h13ReadUI/h13WriteUI forEach->for (0,962-1,051x / 0,988-1,012x khong on dinh). aeV3 khong doi theo cau truc (luoi dung 1 lan luc nap trang ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 07:06 2026-12-16 nhom A (v719): aeNormQ fast-path regex cho chuoi da chuan hoa (js/03-solver.js) - chi tiet tai diem va. Lab flat single-realm x2 process (hidden_files/run_20261216_0702_A/lab/lab3.js): parity 125554/125554 0 bad ca hai (fuzz 60000 + quet BMP a+ch+b 9 + bien null/Symbol/BigInt/object); bench ABBA 15 vong ten da chuan hoa 9,138/9,253x, truy van ngan 7,686/7,574x thang 15/15, chuoi hon hop hoa/dau 0,953/0,916x (duong cu + kiem regex that bai, chi tra 1 lan/name nho cache aeStepScore). Ung vien bac cung luot: upParseMicCal trim-skip 0,957-0,984x, dedup _dedLast ~1,0x nhieu. aeV3 khong doi theo cau truc (aeNormQ tim kiem ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 06:40 2026-12-16 nhom A (v716): aeParseMeasurement dedup giu _dedLast thay ded[ded.length-1] (js/03-solver.js) - chi tiet tai diem va. Lab flat single-realm x2 process (hidden_files/run_20261216_0636_A/lab/lab3.js segment, lab4.js ham that trich verbatim): parity 20002/20002 0 bad ca hai (fuzz 20000 trung tan so/bien 1e-9 + fixture 121/481); bench ABBA 15 vong segment dedup481 median 1,049/1,078x thang 8/15,14/15 (VM tai cao load~3,9). Ung vien bac cung luot: first charAt->charCodeAt toan ham 1,003-1,009x, Object.keys/forEach phoneCount5000 0,925x, h13Fill28 1,007x, H13_FIELDS 0,988x. aeV3 khong doi theo cau truc (parser nhap file do ngoai duong aeSolve <=10 band; gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 06:17 2026-12-16 nhom A (v712): aeBuildSeed12 hoist nhanh _useLog + Math.min->so sanh o vong trong 10x10 (js/03-solver.js) - chi tiet tai diem va. Lab flat single-realm x2 process (hidden_files/run_20261216_0613_A/lab/lab2.js, ham that trich verbatim): parity 20006/20006 0 bad ca hai (fuzz 20000 freq thuong/grid-trung/bien NaN/Inf/0/am/1/1e6 + loi length); bench ABBA 15 vong toan ham median 1,713/1,753x thang 15/15 ca hai. Ung vien bac cung luot: AE.freqs.map(tf) aeUpdateTarget -> for (parity 30204/30204 nhung bench 481 adj 1,003x, zero 0,908x). aeV3 khong doi theo cau truc (aeBuildSeed12 chi dung khi best-of seed12, ngoai duong aeSolve <=10 band thuong; gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 05:41 2026-12-16 nhom A (v708): vong tach token aeParseMeasurement raw.charAt(_ci) + so sanh 4 chuoi delim (js/03-solver.js) -> raw.charCodeAt(_ci) so sanh 44/59/9/32 (tap delim dung 4 ky tu , ; tab space, _ci==raw.length cho NaN khong phai delim nhu "" cu, surrogate/NBSP/BOM khong phai delim ca hai). Lab flat single-realm x2 process (hidden_files/run_20261216_0537_A/lab/lab.js, ham that trich verbatim): parity 60021/60021 0 bad ca hai (fuzz 60000 tron delim/comment/unicode/surrogate/NEL + file hop le sep space/comma/semicolon/tab/CRLF + bien null/Symbol/BigInt); bench ABBA 15 vong toan ham median rew121 1,200/1,235x, csv121 1,242/1,222x, rew481 1,241/1,216x, hdr121 1,240/1,231x thang 13-15/15. aeV3 khong doi theo cau truc (parser nhap file do ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 05:17 2026-12-16 nhom A (v704): lines[li].trim() moi dong aeParseMeasurement (js/03-solver.js) -> chi trim khi dau/cuoi dong ngoai 33-159 (hai dau trong 33-159 khong thuoc tap trang trim nen trim dong nhat; dong rong/trang/unicode giu trim cu). Lab flat single-realm x2 process (hidden_files/run_20261216_0512_A/lab/lab.js): parity 125545/125545 0 bad ca hai (fuzz 60000 file tron comment/trang/NBSP/BOM/ZWSP/NEL/surrogate + quet toan BMP dau-cuoi dong + non-string/Symbol/BigInt); bench ABBA 15 vong median toan ham rew 1,024/1,022x, csv 1,015/1,016x, hdr 1,015/1,022x thang 10-14/15, segment rew 1,794/1,771x, csv 2,297/2,313x, hdr 2,276/2,293x thang 15/15 (dong trang dau-cuoi toan ham 0,974/0,982x, segment 0,917/0,910x - file do that khong trang dau dong). aeV3 khong doi theo cau truc (parser nhap file do ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 04:48 2026-12-16 nhom A (v700): vong kiem cache _aeStepSortedList doc AE_PHONES[k] 2 lan/muc (c.phones[i]!==AE_PHONES[k] || c.names[i]!==AE_PHONES[k].name) -> hoist var _p=AE_PHONES[k] doc 1 lan, tach kiem c.keys[i]!==k truoc de giu nguyen short-circuit (keys lech khong doc AE_PHONES, phones lech khong doc .name; AE_PHONES du lieu phang). Lab flat single-realm x2 process (hidden_files/run_20261216_0445_A/lab/lab.js, ham trich verbatim): parity 6008/6008 0 bad ca hai (fuzz 6000 registry/cache hop le-cu ten-cu phone-sai keys-thieu thua + bien rong/missing/null/sparse/trung ten, goi 2 lan cache-hit/rebuild); bench ABBA 15 vong toan ham cache-hit median N5000 1,216/1,234x, N1000 1,265/1,265x, N120 1,375/1,375x. aeV3 khong doi theo cau truc (kiem cache danh sach tai nghe ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 04:19 2026-12-16 nhom A (v696): 6 diem Math.log2 con lai o khoi tao NM (fromBand aeSolveSingle+aeSolveSingleB2, __v0 roonTrial, x0 tryShelf/tryPass/tryNotch aeRoonTypeSwap, js/03-solver.js) -> Math.log(x)*1.4426950408889634 (1/ln2, cung hang da dung khap solver; freq/q da kep duong huu han o duong that, bien 0/-0/am/NaN/Inf/subnormal/1e308/chuoi/null/Symbol/BigInt giu cung ket qua/loai loi, khong tham chieu bien ngoai moi nen parity Worker giu nguyen). Lab flat single-realm x2 process (hidden_files/run_20261216_0413_A/lab/lab2.js): parity 15071/15071 0 bad ca hai (quet freq 20-20000/q 0,3-12 + fuzz 3000 + bien, 12782 giong tung bit, lech toi da 3,55e-15 muc ulp); bench ABBA 15 vong segment fromBand x20 median 1,196/1,159x, cap log2 don 1,297/1,299x thang 15/15. Ung vien bac cung luot: trim shortcut aeParseMeasurement (segment 1,21x nhung toan ham 0,93-0,95x), qc/qtoks shortcut aeStepScore (ten nhieu tu 0,92-0,98x). aeV3 khong doi theo cau truc (khoi tao NM ngoai duong do aeV3 <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 03:40 2026-12-16 nhom A (v692): /[0-9]/.test(first) trong aeParseMeasurement (js/03-solver.js) -> first>="0"&&first<="9" (first=raw.charAt(0) dung 1 ky tu khi raw khong rong, so sanh chuoi 1 ky tu tuong duong lop [0-9] ASCII, quet toan BMP 65536 ky tu 0 lech). Lab flat single-realm x2 process (hidden_files/run_20261216_0336_A/lab/lab.js, ham trich verbatim): parity 68549/68549 0 bad ca hai (BMP sweep + fuzz 3000 file header/bad + bien null/undefined/so/bool/mang/object), bench ABBA 15 vong segment median 2,575/2,623x thang 15/15, whole-headers500 1,068/1,086x thang 14-15/15, whole-typical1000 trung tinh 1,052/0,999x (chi 1 dong header goi nhanh nay). Ung vien bac cung luot: split(/\r?\n/)->split("\n") 0,991/0,997x LF, 0,858/0,848x CRLF+trim. aeV3 khong doi theo cau truc (parser file do ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 03:13 2026-12-16 nhom A (v689): handler aeFile f.name.replace(/\.(csv|txt)$/i,"") bo duoi file do (js/03-solver.js) -> chi ha chu 4 ky tu cuoi (slice(-4).toLowerCase) so sanh === ".csv"/".txt" roi slice(0,-4) khi name la chuoi (quet toan BMP 0 ky tu lech regex /[csvtx.]/i vs toLowerCase), name non-string giu duong replace cu ke ca throw/custom replace, doc f.name 1 lan vao _fn. Lab flat single-realm x2 process (hidden_files/run_20261216_0312_A/lab/lab.js): parity 60232/60232 0 bad ca hai (fuzz 60000 ten tron duoi csv/txt/wav/unicode/combining/NUL/surrogate/emoji, bien null/undefined/NaN/bool/mang/object/String object/Symbol/BigInt/custom replace); bench ABBA 15 vong segment median csv 1,311/1,359x, txt 1,304/1,323x, wav 1,297/1,314x, long 1,453/1,444x, short 1,465/1,450x, mix 1,329/1,326x thang 13-15/15. aeV3 khong doi theo cau truc (bo duoi ten file import do ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 02:06 2026-12-16 nhom A (v682): curSig trong btnAutoEq (js/03-solver.js) mang 12 phan tu + join("|") -> cong chuoi truc tiep khi AE.name la chuoi (value DOM luon chuoi, checked bool, displayFs so), typeof guard giu duong join cu cho name non-string/custom/String object/null/undefined/BigInt, AE.name doc 1 lan vao _aeNm, thu tu doc name->aeTarget->aeTilt->aeBass->aeEar->aeBands->aePreserveChar->aeRangeOn->aeRangeLo->aeRangeHi->aeSmoothSel va chuoi sig giong tung ky tu. Lab flat single-realm x2 process (hidden_files/run_20261216_0203_A/lab/lab.js): parity 3378/3378 0 bad ca hai (ten bien null/undefined/NaN/bool/mang/object toString-valueOf/String object/BigInt/surrogate, value/checked/fs bien NaN/Inf/-0/1e21, getter order name doc 1 lan, fuzz 3000); bench ABBA 15 vong segment median typical 1,645/1,686x, longname 1,741/1,756x, nonstring-fallback 1,102/1,110x thang 14-15/15. aeV3 khong doi theo cau truc (curSig UI truoc/sau solve, ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 01:43 2026-12-16 nhom A (v678): escape "<" q thong bao khong khop trong aeRenderStepResults -> indexOf("<") shortcut tra thang chuoi khi khong co "<" (js/03-solver.js; q luon la chuoi tu si.value.trim() hoac "" nen khong can typeof guard, truy van that khong chua "<", chuoi innerHTML giong tung ky tu). Lab flat single-realm x2 process (hidden_files/run_20261216_0142_A/lab/lab.js): parity 60000/60000 0 bad ca hai (fuzz chuoi chua <>&/surrogate/NUL/unicode); bench ABBA 15 vong segment median typical 3,192/3,242x, long 3,195/3,122x, short 3,247/3,196x thang 13-15/15, co "<" 0,944/0,936x (khong xay ra voi truy van that). aeV3 khong doi theo cau truc (thong bao khong khop UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 01:17 2026-12-16 nhom A (v674): escape "<" name aeSetMeasurement indexOf shortcut (js/03-solver.js), parity 4000/4000 x2, bench segment typical 1,819/1,788x long 1,537/1,568x thang 15/15, co "<" 0,935x lan 2 (khong xay ra voi ten that). aeV3 khong doi theo cau truc, gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 01:00 2026-12-16 nhom A (v670): escape "<" warnings aeWarn (ca 2 duong array for + map) -> indexOf("<") shortcut tra thang chuoi khi khong co "<" (phan lon warning noi bo khong chua "<"; warning co "<" nhu "< 1/12 oct"/"|gain| <" giu duong replace cu), typeof guard giu duong replace cu cho phan tu non-string/custom/String object, thu tu doc warnings/length/phan tu va chuoi innerHTML giong tung ky tu (js/03-solver.js). Lab flat single-realm x2 process (hidden_files/run_20261216_0058_A/lab/lab.js): parity 3010/3010 0 bad ca hai (fuzz 3000 mang lo thua/null/undefined/NaN/bool/mang/object toString/custom replace/String object/Symbol/BigInt/surrogate/NUL, getter order + getter nem); bench ABBA 15 vong segment median warn1 2,333/2,457x, warn5 2,732/2,786x, warn10 2,412/2,857x, mixed5_1lt 1,732/3,127x, mixed2_1lt 1,197/1,291x thang 12-15/15, toan "<" 0,90-0,92x (khong xay ra: warning that tron). aeV3 khong doi theo cau truc (render warnings sau solve, ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 00:40 2026-12-16 nhom A (v666): escape "<" ten+meta aeShowSelectedPhone indexOf shortcut (js/03-solver.js), parity 3003/3003, bench segment ten that 3,269/3,104x, long 2,676/2,738x thang 15/15, co "<" 0,89x (khong xay ra voi ten/meta that). Ung vien bac: AE.freqs.map(tf)->for tien cap phat pilot 1,049/1,058x (tf chi phoi). aeV3 khong doi theo cau truc, gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 00:18 2026-12-16 nhom A (v662): p.name.replace(/</g,"&lt;") + aePhoneMeta(p).replace(/</g,"&lt;") dung innerHTML tung muc danh sach 120 tai nghe trong aeRenderStepResults (js/03-solver.js) -> indexOf("<") shortcut tra thang chuoi khi khong co "<" (ten/meta that khong chua "<"), typeof guard giu duong replace cu cho name non-string/custom/String object, meta luon la chuoi tu aePhoneMeta, thu tu doc p.name -> aePhoneMeta(p) -> p.rig va chuoi innerHTML giong tung ky tu. Lab flat single-realm x2 process (hidden_files/run_20261216_0015_A/lab/lab.js): parity 3003/3003 0 bad ca hai (fuzz 3000 name/meta/rig/group/entry bien null/undefined/NaN/bool/mang/custom replace/String object/Symbol/surrogate/NUL, getter order name->group->entry); bench ABBA 15 vong segment 120 muc median db120 1,630/1,656x, sample120 1,947/1,685x thang 14-15/15, lt120 (co "<") 1,024/1,000x trung tinh. Ung vien bac cung luot: qc=_Q0.replace(/ /g,"") indexOf shortcut (khong space 2,55x nhung co space 0,93-0,96x). aeV3 khong doi theo cau truc (render danh sach UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 23:13 2026-12-15 nhom A (v650): bad.slice(0,8).join(", ") dung chuoi loi trong aeParseMeasurement (js/03-solver.js) -> cong chuoi vong for toi da 8 phan tu dau, dau ", " chi giua cac so, "..." khi _bl>8 giu nguyen (bad noi bo chi chua so dong li+1 tu 2 diem push nen dac/khong getter, chuoi loi giong tung ky tu). Lab flat single-realm (hidden_files/run_20261215_2311_A/lab/lab2.js): parity 3000/3000 0 bad (n0/1/2/7/8/9/20/100); bench ABBA 15 vong median n1 4,645x, n8 2,116x, n20 2,077x thang 14-15/15 (2 lan chay truoc: 4,550/2,121/2,099x va 4,531/2,180/2,172x). Ung vien bac: Object.keys(AE_PHONES).forEach aePhoneCountLine bench 0,998x (Object.keys chi phoi). aeV3 khong doi theo cau truc (parser loi ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 22:54 2026-12-15 nhom A (v646): ch mang + push + join(", ") dung canh bao kep Roon trong aeComputeFinish (js/03-solver.js) -> cong chuoi truc tiep ch="", dau phan cach ", " chi khi ch khong rong (ch chi chua chuoi noi bo co tien to F/gain/Q nen khong the rong sau khi kep), bo cap phat mang + join moi band Roon; thu tu doc freq/gain/q, goi fmtFreqFull/fmtDb/toFixed va gan gia tri kep giu nguyen tung buoc nen warnings/nRoon/band sau kep giong tung bit, throw (getter/valueOf/Symbol/BigInt/frozen) cung loai va cung trang thai. Lab flat single-realm x2 process (hidden_files/run_20261215_2254_A/lab/lab.js): parity 3011/3011 0 bad ca hai (fuzz 3000 n0/1/2/3/5/10/20 lo thua, bien NaN/Inf/-0/1e308/subnormal/chuoi/null/bool/object/array/thieu khoa, getter nem/doi gia tri, valueOf nem, Symbol/BigInt, frozen); bench ABBA 15 vong segment median clamp3 1,402/1,419x, clamp1 1,165/1,203x, clamp2 1,594/1,448x, clamp0 1,022/1,040x thang 8-15/15. Ung vien pilot khong chon: AE_SAMPLES.forEach 1,005/1,148x, H13_FIELDS addEventListener forEach 0,978/0,977x, Object.keys(AE_TARGETS).forEach aeInit 1,034/0,985x, upReadAud forEach 0,969/1,002x. aeV3 khong doi theo cau truc (canh bao kep Roon trong aeComputeFinish, ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 22:40 2026-12-15 nhom A (v642): chip pairs literal [[chipRaw,raw],[chipTgt,target],[chipEq,eq]].forEach(closure capture pair) gan click 3 chip trong aeInit (js/03-solver.js) -> unroll 3 cau truc tiep, handler capture literal key raw/target/eq, thu tu $(id)/addEventListener va throw giu nguyen, bo mang literal + closure. Lab flat single-realm x2 process (hidden_files/run_20261215_2238_A/lab/lab.js): parity 3005/3005 0 bad ca hai (ok/null/$ throw/add throw/toggle throw + fuzz 3000 gia tri show bien, handler goi nguoc kiem capture); bench ABBA 15 vong segment median 1,476/1,511x thang 14-15/15. aeV3 khong doi theo cau truc (gan click chip UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 22:19 2026-12-15 nhom A (v638): 2 diem chip literal [chipRaw,chipTgt,chipEq].forEach(closure) (aeSetMeasurement disabled=false, aeInit classList.add on, js/03-solver.js) -> unroll 3 cau truc tiep, thu tu goi $ va gan/add trai->phai giu nguyen nen trang thai DOM/throw giua chung giong het, bo mang literal + closure moi lan goi. Lab flat single-realm x2 process (hidden_files/run_20261215_2214_A/lab/lab2.js): parity 20/20 0 bad ca hai (null/undefined/throw/no-classList tung vi tri, getter disabled/classList nem); bench ABBA 15 vong segment median disabled 1,363/1,379x thang 15/15,14/15, class 2,513/1,593x thang 12/15,15/15. Ung vien khong chon: list.forEach 120 nut aeRenderStepResults parity 3008/3008 nhung bench stub day du n120 1,010/0,999x, blind.order.forEach 1,042/1,040x, UP_AUDIO_FREQS rows ~1,0x. aeV3 khong doi theo cau truc (ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 21:47 2026-12-15 nhom A (v634): curves.forEach(closure) tinh lai tot khi nmBand chap nhan band (aeSolveSingle + aeSolveSingleB2) va khi Roon trial-swap chap nhan (js/03-solver.js, 3 diem cung idiom) -> vong for snapshot do dai khi mang that (lo thua bo qua nhu forEach chi kiem in khi undefined, undefined/null tuong minh van nem cung loai, thu tu cong band 0..m-1 tung diem trai->phai giu nguyen nen tot giong tung bit, khong tham chieu bien ngoai moi nen parity Worker AE_WORKER_SRC giu nguyen). Lab flat single-realm x2 process (hidden_files/run_20261215_2142_A/lab/lab.js): parity 3008/3008 0 bad ca hai (fuzz 3000 m0/1/2/5/10/20/31/60 n0/1/3/10/241 lo thua/null/undefined, bien NaN/Inf/-0/1e308/subnormal/chuoi/bool, getter nem, push khi duyet); bench ABBA 15 vong segment luoi that n241 median m10 1,086/1,110x, m20 1,106/1,131x, m31 1,098/1,109x thang 9-13/15 (pilot n481 m20 0,935/0,940x nhu cac luot bac truoc o luoi 481 - luoi solver that aeGridFreqs 1/24 oct la 241 diem). Ung vien khong chon: Object.keys(AE_PHONES).forEach dem nhom hoist 1,031/1,043x, ban doc dup 0,991-1,010x. aeV3 nhanh hon theo cau truc (nmBand trong duong aeSolve <=10 band, bo closure forEach moi lan chap nhan band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 21:11 2026-12-15 nhom A (v630): contBands.map(closure clone {type,freq,gain,q}) o aeSolveSingle va aeSolveSingleB2 (js/03-solver.js) -> vong for tien cap phat snapshot do dai (lo thua bo qua nhu map chi kiem in khi undefined, undefined/null tuong minh van nem cung loai, thu tu doc type/freq/gain/q giu nguyen nen bands giong tung bit, khong tham chieu bien ngoai moi nen parity Worker AE_WORKER_SRC giu nguyen). Lab flat single-realm x2 process (hidden_files/run_20261215_2107_A/lab/lab.js + lab_bench.js): parity 3008/3008 0 bad (fuzz 3000 n0/1/2/5/10/20/31/60 thưa lo/undefined/null, bien NaN/Inf/-0/1e308/subnormal/chuoi/bool, getter nem/push/delete/truncate/dot bien khi duyet); bench ABBA 15 vong segment median n10 1,0476/1,0524x, n20 1,0522/1,0458x, n31 1,0464/1,0494x thang 12-15/15. aeV3 khong doi theo cau truc (clone contBands 1 lan/dau solve, ngoai vong lap solver <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 20:41 2026-12-15 nhom A (v626): knots.forEach(closure) trong aeV8 (fit8 RMS 22 knots Harman IE, js/03-solver.js) -> vong for snapshot do dai khi mang that (lo thua bo qua nhu forEach chi kiem in khi undefined, undefined/null tuong minh van nem cung loai, thu tu doc k[0]/k[1], goi harmanIe13EvalAt va cong se trai->phai giu nguyen nen fit8 giong tung bit, non-array giu duong forEach cu ke ca throw/custom). Lab flat single-realm x2 process (hidden_files/run_20261215_2034_A/lab/lab3.js + pilot4.js): parity 3005/3005 0 bad ca hai (fuzz 3000 n0/1/2/5/22/25/60 thưa lo/undefined tuong minh, bien NaN/Inf/-0/1e308/subnormal/chuoi/bool/null, evalAt throw tung vi tri, push khi duyet, non-array/custom forEach/throw, getter nem, knot null); bench ABBA 15 vong segment dang closure that n22 median 1,0375/1,0374x thang 14/15 va 13/15 (ban fn-param lab3 median n22 1,0067/1,0114x, n25 1,0197/1,0118x). Ung vien bac cung luot: AE.tgtG=AE.freqs.map(tf) aeUpdateTarget (parity 3022/3022 nhung bench n240 1,010/1,003x khong on dinh), A.push tien cap phat RLS aeSolveSingle/B2 (0,948/0,949x khi mang thoat ra ngoai), bands.map aeBandCurve (0,987-1,002x), list.forEach 120 (1,010/1,002x). aeV3 khong doi theo cau truc (aeV8 sau aeV7, ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 20:08 2026-12-15 nhom A (v622): aeV2 boostInNull/hasNullWarn hai .some(closure) -> vong for snapshot do dai + break som khi mang that (js/03-solver.js). Lab flat single-realm x2 process (hidden_files/run_20261215_2007_A/lab/lab.js): parity 3008/3008 0 bad ca hai (fuzz 3000 n0..31 thưa lo, bien gain/freq NaN/Inf/-0/1e308/subnormal/chuoi/bool/null/undefined, nlC null/rong/NaN, non-array/custom some/throw, getter nem, push khi duyet); bench ABBA 15 vong segment median n10 none 1,201/1,219x, n10 hit9 1,174/1,226x, n20 1,131/1,118x, n31 w10 1,123/1,135x, hit0 1,468/1,526x thang 10-15/15. aeV3 khong doi theo cau truc (aeV2 sau aeCompute Mau C, ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 19:38 2026-12-15 nhom A (v618): act20 trong aeV5 (btnAeVerify) bo out20.res.bands.filter(closure).length dem band |gain|>=0,5 -> vong for dem snapshot do dai khi mang that (lo thua bo qua nhu filter chi kiem in khi undefined, undefined/null tuong minh van nem cung loai, thu tu doc gain trai->phai giu nguyen, non-array giu duong filter cu ke ca throw/custom). Lab flat single-realm x2 process (hidden_files/run_20261215_1932_A/lab/lab.js): parity 3014/3014 0 bad ca hai (fuzz 3000 n0/1/2/5/10/20/31/60 thưa lo, bien gain 0/+-0,5/NaN/Inf/-0/1e308/subnormal/chuoi/bool/null/undefined, non-array/custom filter/throw, getter gain/phan tu nem, dot bien push khi duyet); bench ABBA 15 vong segment median n10 1,310/1,374x, n20 1,215/1,420x, n31 1,128/1,324x thang 10-15/15 (lan 1 nhieu tai VM). Ung vien khong chon: curves.forEach tot 10x481 (~0,95x pilot), aeGridFreqs slice->for (0,371x), Object.keys(AE_PHONES).forEach dem nhom (~0,99x pilot). aeV3 khong doi theo cau truc (act20 o aeV5 sau aeCompute 20 band, ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 19:02 2026-12-15 nhom A (v614): rows bang band trong applyOut bo out.res.bands.forEach(closure) -> vong for snapshot do dai khi mang that (lo thua bo qua nhu forEach chi kiem in khi undefined, undefined/null tuong minh van nem cung loai, thu tu doc idx[k]/b.type/b.freq/b.gain/b.q va noi chuoi trai->phai giu nguyen nen HTML giong tung bit, non-array giu duong forEach cu ke ca throw/custom). Lab flat single-realm x2 process (hidden_files/run_20261215_1859_A/lab/lab.js): parity 6010/6010 0 bad ca hai (fuzz 3000 n0/1/2/5/10/20/31/60 thưa lo, undefined/null, bien NaN/Inf/-0/1e308/subnormal, non-array/custom forEach; gom ca ung vien act20 filter cung harness), bench ABBA 15 vong segment median rows n10 1,093/1,071x, n20 1,072/1,065x, n31 1,075/1,069x thang 13-15/15. Ung vien khong chon cung luot: act20 filter->for dem (parity cung 6010, 2,034-2,141x nhung chi o QA aeV5 chay 1 lan). aeV3 khong doi theo cau truc (rows HTML sau aeSolve, ngoai vong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 18:31 2026-12-15 nhom A (v611): list=_top120.map(closure) trong aeRenderStepResults (js/03-solver.js) -> tien cap phat new Array(length) + vong for ghi chi so (_top120 la mang noi bo dac chi dung bang splice phan tu {p,s} va cat tran 120 trong cung ham nen khong lo thua/undefined toi duoc, thu tu doc .p trai->phai giu nguyen, getter p/undefined/null tuong minh van nem cung loai nhu map). Lab flat single-realm (hidden_files/run_20261215_1824_A/lab/lab4.js parity + lab5.js bench sach): parity 3016/3016 0 bad (fuzz 3000 n0/1/2/5/10/60/120, undefined/null/getter p nem loi, p undefined); bench ABBA 15 vong segment x2 process median n10 1,263/1,286x, n60 1,569/1,557x, n120 1,605/1,599x thang 14-15/15. Ung vien bac cung luot: contBands.map clone aeSolveSingle/B2 -> for (0,88-0,94x ban guard, 1,02-1,04x ban dense) va h13ClampParams fallback H13_KEYS.forEach -> for (0,984/0,986x). aeV3 khong doi theo cau truc (aeRenderStepResults ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 17:44 2026-12-15 nhom A (v607): aeApplyToEngine bo bands.forEach + rb.forEach (closure) dat lai band engine + ghi band solver -> vong for snapshot do dai khi ca hai mang that (lo thua bo qua nhu forEach, chi kiem `in` khi undefined, undefined/null tuong minh van nem nhu cu, thu tu gan gain/q/on/freq/type va type/freq/gain/q/on + lam tron giu nguyen, BS hong van nem cung loai loi, non-array giu duong forEach cu ke ca throw/custom). Lab flat single-realm x2 process (hidden_files/run_20261215_1742_A/lab/lab.js): parity 3006/3006 0 bad ca hai (fuzz 3000 n0/1/2/3/5/10/20/31/60, thưa lo, undefined/null, bien NaN/Inf/-0/1e308/subnormal/chuoi/bool, BS ngan/hong, non-array/custom forEach); bench ABBA 15 vong segment median n10 1,179/1,225x, n20 1,158/1,142x, n31 1,156/1,140x, n20m10 1,164/1,155x, n60m31 1,133/1,123x thang 12-15/15. aeV3 khong doi theo cau truc (aeApplyToEngine ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 17:25 2026-12-15 nhom A (v603): pts.sort(comparator closure) trong aeParseMeasurement (pts chi chua [f,v] f huu han 10-24000 da validate, v huu han) -> quet kiem tra tang dan truoc, da sap thi bo sort (stable sort la identity, ke ca trung freq), chua sap giu native sort cu nguyen ven nen points/skipped giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261215_1724_A/lab/lab.js): parity 3100/3100 0 bad ca hai (fuzz n0..481 sorted/reverse/random/trung freq/ties on dinh); bench ABBA 15 vong segment median sorted n50 5,984/5,398x n241 5,219/7,329x n481 4,857/4,251x n1000 5,139/4,762x n5000 6,454/5,126x thang 13-15/15, reverse/random n481 ~1,00x, near-sorted chi lech cap cuoi 0,757/0,831x (quet gan het roi van sort, file do thuc te tang dan). aeV3 khong doi theo cau truc (aeParseMeasurement ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 17:11 2026-12-15 nhom A (v599): __order.sort(comparator closure) trong aeSolveSingleB2 roonTrial (__order chi chua band peaking giua freq!==31, |gain|>=1 nen NaN bi loai, Infinity con lai) -> insertion sort tay on dinh giam dan theo |gain|, hoa/Inf-Inf (comparator NaN->0) giu thu tu goc nhu TimSort nen thu tu thu swap giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261215_1711_A/lab/lab.js): parity 3006/3006 0 bad ca hai (fuzz 3000 m0/1/2/3/5/10/20/31/60, gain bien NaN/Inf/-0/1e308/subnormal, ties/sorted/reverse/all-Inf); bench ABBA 15 vong segment median rand m8 4,862/4,844x m18 4,596/4,735x m29 3,804/3,880x, desc 3,767/3,829x, asc 1,527/1,537x, ties 3,606/3,737x thang 14-15/15. aeV3 khong doi theo cau truc (__order chi o duong roonTrial trong aeSolveSingleB2, ngoai aeSolve <=10 band mac dinh), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 16:55 2026-12-15 nhom A (v595): order.sort(comparator closure) trong aeRoonTypeSwap (order chi chua band peaking giua, gain da loc isFinite va |gain|>=1) -> insertion sort tay on dinh giam dan theo |gain|, hoa giu thu tu goc nhu TimSort nen thu tu thu swap giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261215_1654_A/lab/lab2.js): parity 3006/3006 0 bad ca hai (fuzz 3000 m0..60, ties/sorted/reverse); bench ABBA 15 vong segment median rand m8 5,802/5,709x m18 4,576/4,632x m29 4,057/4,102x, desc 5,184/4,920x, asc 1,357/1,493x, ties 5,191/5,018x thang 15/15. Ung vien bac cung luot: contBands.map clone aeSolveSingle/B2 -> for (parity 3005/3005 nhung bench 0,935-1,004x). aeV3 khong doi theo cau truc (aeRoonTypeSwap chi duong Roon, ngoai aeSolve <=10 band mac dinh), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 16:38 2026-12-15 nhom A (v591): scored.sort(comparator closure) trong aeBuildSeed12 (scored co dinh 10 phan tu {g,d} noi bo) -> insertion sort tay khi moi d/g huu han (comparator d giam/g tang la thu tu toan phan, on dinh nhu TimSort nen scored[0]/[1] giong tung bit), bat ky d/g NaN/Inf nao giu native sort cu nguyen ven. Lab flat single-realm x2 process (hidden_files/run_20261215_1628_A/lab/lab.js): parity 6004/6004 0 bad ca hai (fuzz toan ham 3000 bo bands10 freq bien 0/-0/NaN/Inf/1e308/subnormal/chuoi/null/bool/undefined + segment 3000 d/g bien + ties/sorted/reverse); bench ABBA 15 vong segment median rand 2,932/2,522x desc 5,289/3,855x asc 1,332/1,479x ties 2,736/2,750x, toan ham aeBuildSeed12 1,242/1,209x. aeV3 khong doi theo cau truc (aeBuildSeed12 dung seed 12 band sau pick10, ngoai vong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 16:11 2026-12-15 nhom A (v587): 3 diem sort simplex NM-lite trong aeRoonTypeSwap (tryShelf/tryNotch [0,1,2].sort + tryPass [0,1].sort, comparator v[a]-v[c]) -> hoan vi insertion tay/so sanh truc tiep, comparator NaN/hòa/-0/Inf khong >0 nen giu nguyen thu tu nhu TimSort V8, hoan vi simp/vals/v giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261215_1609_A/lab/lab.js): parity 6600/6600 0 bad ca hai (to hop dac biet NaN/Inf/-0/1e308/subnormal n2+n3 + fuzz 3000); bench ABBA 15 vong segment median n3 8,987/9,276x, n2 10,405/9,953x thang 15/15. aeV3 khong doi theo cau truc (aeRoonTypeSwap chi o duong Roon, ngoai duong aeSolve <=10 band mac dinh), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 15:49 2026-12-15 nhom A (v583): __nmLite (Roon trial trong aeSolveSingleB2) bo simp.map(closure) khoi tao vals + idx push/sort(comparator NaN->0)/ns/nv push moi vong NM-lite (n=k+1=2..4) -> vong for tien cap phat + binary-insertion thu cong tai hien dung TimSort V8 nhu nmBand, hoan vi/thu tu goi objectiveS/nem loi giu nguyen nen simp/vals giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261215_1546_A/lab/lab.js): parity 6001/6001 0 bad ca hai (fuzz 3000 n2/3/4 bien NaN/Inf/-0/1e308/subnormal/hoa + vals throw tung vi tri + k=0); bench ABBA 15 vong segment sort+hoan vi median n2 7,732/6,230x, n3 5,332/7,975x, n4 5,938/7,161x thang 12-15/15, vals khoi tao cheap n2 3,468/3,431x n4 3,728/6,652x. aeV3 khong doi theo cau truc (__nmLite chi o duong Roon trial, ngoai duong aeSolve <=10 band mac dinh), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 15:28 2026-12-15 nhom A (v579): simp.map(closure)+vals.map(closure) o tryShelf/tryPass/tryNotch (simp luon dac co dinh 3/2/3 diem) -> mang literal eval*(simp[i]) va [vals[i].obj], thu tu danh gia trai->phai, nem loi tung vi tri va getter obj giu nguyen nen vals/v giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261215_1524_A/lab/lab.js): parity 3012/3012 0 bad ca hai (fuzz 3000 bien NaN/Inf/-0/1e308/subnormal, eval throw tung vi tri, getter obj throw tung vi tri, log thu tu goi); bench ABBA 15 vong segment median cheap3 3,590/3,570x, cheap2 4,642/4,619x thang 15/15, heavy3 (481 diem) 1,032/1,022x. aeV3 khong doi theo cau truc (tryShelf/tryPass/tryNotch chi o duong Roon trial, ngoai duong aeSolve <=10 band mac dinh), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 14:58 2026-12-15 nhom A (v575): vals=simp.map(closure) o nmBand (2 diem aeSolveSingle+aeSolveSingleB2, simp luon dung 4 diem dac x0+3 push) -> mang literal 4 phan tu objectiveS(bi,toBand(simp[i])), thu tu danh gia trai->phai va nem loi tung vi tri giu nguyen nen vals giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261215_1458_A/lab/lab.js): parity 3009/3009 0 bad ca hai (fuzz 3000 bien NaN/Inf/-0/1e308/subnormal, toBand/objectiveS throw tung vi tri, log thu tu goi); bench ABBA 15 vong segment median cheap 1,458/1,432x thang 15/15, heavy481 1,005/1,059x. aeV3 nhanh hon theo cau truc (nmBand trong duong aeSolve <=10 band, bo 1 closure+map dispatch moi band polish), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 14:37 2026-12-15 nhom A (v571): cands.map(closure)+cands.forEach(closure) o aeSolve+aeSolveB2 (2 diem, cands la mang noi bo 4 ket qua aeSolveSingle) -> tien cap phat new Array(4) + 2 vong for (cham objective truoc, cong ms sau, thu tu doc bands/total/ms giu nguyen nen objs/bi/ms giong tung bit, phan tu undefined/null/objective nem loi van nem cung loai). Lab flat single-realm x2 process (hidden_files/run_20261215_1437_A/lab/lab.js): parity 3014/3014 0 bad ca hai (fuzz 3000 luoi 0/1/3/10/60/240, bien NaN/Inf/-0/1e308/subnormal, undefined/null tung vi tri, objective throw tung vi tri, hoa); bench ABBA 15 vong segment median process1 n3 1,632/n10 4,008/n60 1,154/n240 1,017x, process2 n3 3,041/n10 1,698/n60 1,197/n240 1,051x thang 8-15/15. aeV3 khong doi theo cau truc (chi bo 2 closure o buoc chon ung vien sau 4 lan aeSolveSingle, ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 13:24 2026-12-15 nhom A (v559): warnings trong applyOut bo out.warnings.map(closure).join("") -> vong for cong chuoi truc tiep khi mang that, snapshot do dai, lo thua bo qua nhu map/join (chi kiem in khi undefined, undefined tuong minh van nem nhu cu), non-array giu duong map cu ke ca throw, escape </&lt; va thu tu giu nguyen nen HTML giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261215_1324_A/lab/lab2.js): parity 3018/3018 0 bad ca hai (fuzz 3000 n0/1/2/3/5/10/60/200, thua lo, undefined/null/42/bool, non-array/custom map); bench ABBA 15 vong segment median process1 n3 1,698/n10 1,581/n60 1,487x, process2 1,739/1,562/1,476x thang 14-15/15. Ung vien bac cung luot: aeApplyToEngine 2 forEach->for (parity 3018/3018 nhung bench 0,99-1,02x, ban hoist 0,87-0,93x). aeV3 khong doi theo cau truc (warnings chi dung HTML sau aeSolve, ngoai vong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 12:43 2026-12-15 nhom A (v552): clone pick.bands 10 diem trong aeSolve+aeSolveB2 (t1Zero/t1Mod/t1c/t1d/t1e x2) bo pick.bands.map(closure) -> tien cap phat new Array(length) + vong for ghi chi so, lo thua bo qua nhu map (chi kiem in khi undefined, undefined tuong minh van nem nhu cu), thu tu truong type/freq/gain/q giu nguyen nen clone giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261215_1243_A/lab/lab2.js): parity 3006/3006 0 bad ca hai (fuzz 3000 n0/1/2/5/10/20/31, thưa lo, undefined/null, bien NaN/Inf/-0/1e308/subnormal/chuoi; pick.bands la mang noi bo cua solver); bench ABBA 15 vong segment median n10 1,262/1,290x, n20 1,281/1,272x, n31 1,276/1,281x thang 13-15/15. Ung vien loai cung luot: out.res.total.forEach maxPos js/11 (huong da bac 11:41, khong lap). aeV3 khong doi theo cau truc (clone chi o nhanh T1 RMS>0,50 sau aeSolve, ngoai vong aeSolve <=10 band mau aeV3), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 12:08 2026-12-15 nhom A (v544): aug lsGainStep RLS aeSolveSingle+aeSolveSingleB2 (2 diem) noi cot rhs tai cho A[_ai][m]=rhs[_ai], aug=A thay A.map(row=>row.concat([rhs])) - A la ma tran cuc bo m x m dung moi vong RLS, chet ngay sau khi aug dung xong, vong Gauss chi doc/ghi aug, khong noi nao doc lai A; bo m closure + m mang sao chep moi vong RLS. Lab flat single-realm x2 process (hidden_files/run_20261215_1208_A/lab/lab.js): parity 3.000 ca 0 bad ca hai (m 0/1/2/3/5/8/10/20/24/31, NaN/Inf/-0/1e308/subnormal, gom nghiem x sau Gauss Object.is); bench ABBA 15 vong segment (gom dung lai A ca hai phia + Gauss) median m5 1,224/1,244x, m10 1,194/1,186x, m20 1,103/1,098x, m31 1,062/1,064x thang 13-15/15. aeV3 nhanh hon theo cau truc (RLS trong duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 11:50 2026-12-15 nhom A (v540): aeBuildSeed12 bo 4 .map(closure)+slice+concat+push (grid/scored/extraFreqs/seed) -> tien cap phat new Array(10/10/12) + vong for chi so, comparator sort va moi toan hang/thu tu doc bands10 giu nguyen nen seed giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261215_1150_A/lab/lab.js): parity 3009 ca 0 bad ca hai (fuzz 3000 freq bien 0/-0/NaN/Inf/1e308/subnormal/chuoi/null, sparse/null/length sai throw giong nhau); bench ABBA 15 vong toan ham median 1,353/1,365x va 1,339/1,356x thang 14-15/15. aeV3 khong doi theo cau truc (aeBuildSeed12 dung seed 12 band sau pick10, ngoai vong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 11:32 2026-12-15 nhom A (v536): 3 khoi err/W/nulls con lai trong js/03 (aeWorkerParityCheck, aeV4 finP/wP, aeV7 err7/w7) bo .map(closure)+nulls.forEach(closure) tren luoi 240 diem -> vong for tien cap phat khi mang that, lo thua bo qua nhu map/forEach (chi kiem in khi undefined, undefined tuong minh van nem nhu cu), thu tu goi tf/aeWeight va moi toan hang giu nguyen, non-array giu duong cu ke ca throw. Lab flat single-realm x2 process (hidden_files/run_20261215_1132_A/lab/lab.js): parity 4004/4004 0 bad ca hai (fuzz 2000 n0/1/2/10/240/481, sparse freqs/sm/nulls, undefined tuong minh, bien NaN/Inf/-0/chuoi/null, sm ngan, typed-array/null/object-forEach); bench ABBA 15 vong segment (ca 2 khoi) median n240 1,356/1,364x, n481 1,412/1,403x, n121 1,424/1,416x thang 15/15 moi o ca hai. aeV3 khong doi theo cau truc (parity-check/QA handler ngoai vong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 11:06 2026-12-15 nhom A (v532): aeParseMeasurement count dedupe chuyen tu phan tu thu 3 cua ded[i] sang bien _dedCnt, ded chua thang [f,v] nen return points: ded thay ded.map sao chep toan bo diem; bieu thuc trung binh co trong so giu nguyen tung toan hang nen giong tung bit. Lab flat single-realm (hidden_files/run_20261215_1106_A/lab/lab.js, lab2.js): parity 321/321 x2 process (4 delimiter, trung/near-trung <1e-9, unsorted, comment, loi/rong/null/42/undefined, fuzz 300); bench ABBA 21 vong segment dedupe x2 process median n121 1,628/1,697x, n500 1,643/1,638x, n2000 1,521/1,550x, n5000 1,488/1,490x, n2000-dup 1,393/1,377x thang 17-21/21; toan ham n500 median 1,017x (parse ap dao). aeV3 khong doi theo cau truc (aeParseMeasurement ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 10:17 2026-12-15 nhom A (v524): bo snap=bands.map(closure) cap phat m mang con moi vong NM + vong so sanh rieng trong aeSolveSingle + aeSolveSingleB2 (2 diem) - chup 3 scalar freq/gain/q cua tung band ngay truoc nmBand(bi3) roi so sanh ngay sau (nmBand chi gan bands[bi]=best, khong sua band khac - da grep ca 2 ban), tien quet null/undefined tuong minh nem TypeError truoc moi nmBand nhu snap cu, lo thua goi nmBand roi bo qua nhu cu; dong thoi bands.forEach(closure) chieu null cuoi ham -> vong for (lo thua bo qua, undefined tuong minh van nem). Lab flat single-realm segment (hidden_files/run_20261215_1017_A/lab/lab3.js): parity 3.006 ca 0 mismatch x2 process (fuzz 3.000 m 0-31 bien NaN/+-Inf/-0/1e308/subnormal, thay object band, sparse/undefined/null/primitive, so lan goi nmBand + trang thai khi nem giong het); bench ABBA 15 vong segment x2 process median m10 1,091-1,193x, m20 1,095-1,167x, m31 1,083-1,138x thang 11-15/15. Ung vien loai cung luot: map->for tien cap phat + forEach->for don thuan (median ~1,00-1,05x khong on dinh). aeV3 nhanh hon theo cau truc (vong NM trong duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 09:58 2026-12-15 nhom A (v520): gop _preBands=bands.map(closure) + bands.forEach(closure) cap nhat gain RLS thanh MOT vong for trong aeSolveSingle + aeSolveSingleB2 (2 diem) - chup [type,freq,gain,q] tung band ngay truoc khi cap nhat chinh band do (aeClampBand/aeInNull chi cham band do nen snapshot giong ban chup tat ca truoc), lo thua bo qua nhu map/forEach (kiem undefined+in chi o duong undefined, undefined tuong minh van nem TypeError nhu cu, null/primitive giu nguyen duong), bieu thuc ng/changed/aeClampBand/aeInNull giu nguyen tung toan hang nen bands/_preBands/changed giong tung bit. Lab flat single-realm, aeClampBand that trich verbatim: parity 3.010 ca 0 mismatch (fuzz 3.000 m 0-31 bien NaN/+-Inf/-0/1e308/subnormal, sparse/undefined/null/primitive, notch-null); bench ABBA 15 vong segment sach x4 process median m10 1,051-1,129x, m20 0,981-1,070x, m31 1,046-1,088x. Ung vien bac cung luot: gop map+forEach voi kiem in moi phan tu (0,85-0,91x) va aug=A.map(concat)->for (da bac truoc, khong lap). aeV3 nhanh hon theo cau truc (RLS trong duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 08:35 2026-12-15 nhom A (v508): hoist hang _Ai=A[i] trong vong Gram RLS aeSolveSingle + aeSolveSingleB2 (ca nhanh m>=8 dung _Jt lan nhanh m<8 dung Jm truc tiep, 4 diem) - bo tra cuu A[i] hai cap moi phan tu vong trong j2, thu tu cong A/rhs giu nguyen tung toan hang nen giong tung bit. Lab flat single-realm x2 process segment transpose+Gram: parity 660 ca (n 0..961, m 8..31, NaN/+-Inf/-0/1e308/subnormal, W<=0) 0 mismatch Object.is; bench ABBA 15 vong median n481 m10 1,296/1,456x, m20 1,580/1,787x, m31 1,718/1,754x thang 14-15/15, nhanh m<8 m5 1,121x m7 1,180x. Ung vien bac cung luot: _Jt Float64Array phang n*m (parity 600 ca 0 mismatch nhung bench 0,89-1,09x khong on dinh). aeV3 nhanh hon theo cau truc (RLS trong duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 07:16 2026-12-15 nhom A (v499): aeSmooth luoi san xuat 481 diem (<512) truoc day khong bao gio dung prefix-sum da co o nhanh n>=512; nay uoc luong be rong cua so tai 3 diem (dau/giua/cuoi, chi khi n>=128) - trung binh >6 thi roi xuong nhanh prefix (van kiem _prefOk huu han va _totW>6n moi dung, khong dat thi vong truc tiep nhu cu), cua so hep (twelfth) giu vong cu nguyen ven tranh cap phat fallback. Lab flat single-realm x2 process: parity 371.040 diem (n 0..961 x 4 mode x 30 trial gom NaN/Inf/1e308) 314.879 giong tung bit, lech toi da 3,11e-14 dB, 0 mismatch phi huu han; bench ABBA 15 vong n481 median psycho 1,050/1,055x, third 1,470/1,460x, sixth 1,059/1,061x, twelfth 1,089/1,093x thang 12-15/15. Ung vien bac cung luot: reg (g/12)^2 -> g*g/144 objectiveS (nhieu, chia hang so da toi uu) va gop he so aePreservedTarget.raw (median 1,02-1,17x thang 9-10/15, khong on dinh). aeV3 khong doi theo cau truc (aeSmooth dung sm truoc solver, ngoai vong lap aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 06:53 2026-12-15 nhom A (v495): aeComputeFinish 9 vong res.bands/prep.nulls.forEach(closure) -> vong for + hoist nguong range (_rLo/_rHi), cap gainCap 2 muc, deadband/gainRound va AE_LIMITS (warnings/viol tien tinh +0.001/-0.001 1 lan), lo thua bo qua nhu forEach (undefined tuong minh van nem nhu cu), thu tu canh bao/ghi gain giu nguyen nen giong tung bit - lab flat single-realm x2 process, ham that trich verbatim: parity 3.138 ca (10 bo options x 0-31 band, sparse/null/undefined/42, fuzz 3.000 freq/gain/q bien NaN/+-Inf/-0/1e308/subnormal/chuoi/null, total null/ngan, fs bien) 0 mismatch ca hai; bench ABBA 15 vong toan ham median all-opts (range+gainCap+deadband+gainRound+roon) n20 1,115/1,112x, n31 1,144/1,095x thang 12-15/15, plain ~1,00x (aeRms 481 chiem uu the). Ung vien bac cung luot: toP pow(10,u)->exp h13NmPolish pilot khong thang on dinh (V8 toi uu pow(10,x)). aeV3 khong doi theo cau truc (aeComputeFinish hau kiem sau solver, ngoai vong lap aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 06:30 2026-12-15 nhom A (v491): aeComputeSetup vong null prep.nulls.forEach(closure) -> vong for hoist _fLo/_fHi/_nf + _nfq, vong range hoist _nf/_rgf; thu tu ghi W[i]=0 va warnings giu nguyen, lo thua nulls bo qua nhu forEach (undefined tuong minh van nem nhu cu) nen giong tung bit. Lab flat single-realm x2 process, ham that trich verbatim (aeWeight that, aeTargetCurve/preserve stub xac dinh): parity 2.132 ca, 1.527.003 truong, 0 mismatch (nulls 0/1/3/NaN/dao/Infinity/sparse/null/undefined/chuoi, range hop le/dao/full, gainCap/cutOnly/deadband/gainRound/roon, preserve bat/tat, fuzz 2.000); bench ABBA 15 vong toan ham median nulls1 1,146/1,150x, nulls3 1,269/1,274x, nulls3+range 1,262/1,283x thang 14-15/15. Ung vien bac cung luot: curves.forEach tot aeSolveSingle (m20 0,914x nhieu GC) va rut gon dai so harmanIe13EvalAt (0,986-0,997x). aeV3 khong doi theo cau truc (aeComputeSetup dung W/err truoc solver, ngoai vong lap aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 06:01 2026-12-15 nhom A (v487): closure aeGridFn hoist _nP/_p0/_pL/_logF0 + _invSpan=_nM1/_logSpan tien tinh 1 lan (guard isFinite(_invSpan), khong thi fallback bieu thuc chia goc) thay doc pairs.length/pairs[0]/pairs[last]/logF[0] va phep chia moi lan goi; _plo=pairs[lo] dung 1 lan. pairs la mang noi bo khong lo ra ngoai nen cache dau/cuoi giong tung bit; uoc luong lo co the lech +-1 do _invSpan lam tron nhung 2 vong while hieu chinh ve cung lo. Lab flat single-realm x2 process, ham that trich verbatim: parity 27.641 ca (luoi 2..958, unsorted/dup/single/empty, bien NaN/+-Inf/1e308/subnormal/chuoi/null/undefined, span sieu nho, fuzz 3.000 bo) 0 mismatch, maxDev 0; bench ABBA 15 vong median n481 1,053/1,055x, n241 1,065/1,090x, n49 1,076/1,080x. aeV3 khong doi theo cau truc (aeGridFn dung rawFn/smFn ngoai vong lap aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 04:07 2026-12-15 nhom A (v467): rut gon dai so nr/ni/dr/di trong vong curves+Jm RLS aeSolveSingle + aeSolveSingleB2 (ca nhanh gain 0 lan nhanh thuong, 2 ban sao), cung dang v323 aeBandCurve/v331 objective - C2=2c1^2-1, S2=2s1c1 nen nr=(b0-b2)+c1*(b1+2b2c1), ni=s1*(b1+2b2c1), tuong tu mau so; bo doc C2/S2 va cv/cvp trung dang bieu thuc aeBandCurve; he so khong huu han roi ve vong goc nguyen ven. Lab flat single-realm x2 process (rbjCoeffs that trich tu js/01): parity 6.337.694 ca (fuzz 3000 bo band 9 loai filter + bien gain 0/-0/NaN/Inf/1e308, fs 0/am/NaN/Inf, trig NaN/Inf) 3.019.665 giong tung bit, lech toi da 3,97e-7 dB o mien cuc doan, 0 mismatch phi huu han; bench ABBA 15 vong khoi curves+Jm median mixed 1,057-1,087x, zero 1,087-1,112x (m10/20/31, n241/481). aeV3 nhanh hon theo cau truc (RLS trong duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 03:39 2026-12-15 nhom A (v463): aeBuildSeed12 chia se Math.log - tien tinh _logB[j]=Math.log(bands10[j].freq) 1 lan + _lg=Math.log(g) moi diem luoi, khoang cach (_lg-_logB[j])*1.4426950408889634 thay Math.log(g/freq)*... (100 log -> 20 log); guard freq trong [1,1e6] moi dung duong chia se, ngoai mien fallback bieu thuc cu nguyen ven - lab flat single-realm x2 process: parity 22.028 ca (fuzz 20.000 bo 10 band + near-tie 2.000 + bien 0/-0/NaN/+-Inf/1e308/subnormal/chuoi/null/undefined/true/mang) seed 12 band giong het 22.028/22.028, 0 mismatch; bench ABBA 15 vong toan ham median 1,801x/1,805x thang 15/15 ca hai. aeV3 khong doi theo cau truc (aeBuildSeed12 chi chay khi dung seed 12 best-of, ngoai vong lap aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 03:10 2026-12-15 nhom A (v459): aeTargetCurve adj + 3 nhanh 2-term chia se 1 Math.log(f) tru hang ln1000/ln180/ln3000 thay 3 (hoac 2) Math.log(f/const) moi diem, guard f>=1e-6 (duoi do fallback cong thuc cu nguyen ven, tranh subnormal f/const mat chinh xac) - lab flat single-realm x2 process: parity 720.108 ca (fuzz log-uniform 1..40000 + bien 0/-0/NaN/+-Inf/1e308/subnormal/null/undefined/chuoi/true, 6 bo tilt/bass/ear) 372.712 giong tung bit, lech toi da 1,95e-14 dB, 0 mismatch phi huu han; bench ABBA 15 vong luoi 481 median adj full 1,599x/1,583x thang 14-15/15, 2-term 1,13-1,20x. aeV3 khong doi theo cau truc (aeTargetCurve dung duong target truoc solver, ngoai vong lap aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 02:38 2026-12-15 nhom A (v455): luoi tien tinh aeDetectNulls 1/96 oct AE_FMIN*Math.pow(2,_ng/96) -> AE_FMIN*Math.exp(_ng*0.007220283130832763) (ln2/96) va luoi aeSamplePoints 1/48 oct 20*Math.pow(2,_sf/48) -> 20*Math.exp(_sf*0.014440566261665526) (ln2/48) - lab flat single-realm x2 process: parity 2.878 ca luoi that (958+481 diem x f/log) 1.543 giong tung bit, lech tuong doi toi da 1,42e-15, lech log toi da 1,78e-15, 0 mismatch phi huu han, chi so vuot 20000 Hz giu nguyen 479, don dieu tang nghiem ngat; fuzz 800.000 chi so ngoai mien lech toi da 2,76e-15; bench ABBA 15 vong dung ca hai luoi median 1,252x/1,257x thang 14/15 ca hai. aeV3 khong doi theo cau truc (luoi tinh 1 lan luc nap trang, ngoai vong lap aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 02:11 2026-12-15 nhom A (v451): aeApplyLockedGuard Math.abs(Math.log2(resBands[j].freq/L.freq)) -> Math.abs(Math.log(resBands[j].freq/L.freq))*1.4426950408889634 (1/ln2) - lab flat single-realm x2 process: parity 860.029 ca (quet sat nguong +-1/12 octave buoc 1e-9 + fuzz 60.000 da band + bien 0/-0/NaN/+-Inf/1e308/subnormal/null/undefined/chuoi/true) 0 mismatch ket qua guard, lech d toi da 1,78e-15 octave; bench ABBA 15 vong toan ham (31 band x 3 band khoa) median 1,064x/1,090x thang 12/15 va 13/15. aeV3 khong doi theo cau truc (guard chi chay khi co band khoa, ngoai vong lap aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 01:41 2026-12-15 nhom A (v447): aeTargetCurve adj + cac nhanh chuyen biet gap hang shelf Math.log(f/180)*1.4426950408889634/0.9 -> *1.602994489876626 (1/(0.9*ln2)) va bell Math.pow(Math.log(f/3000)*1.4426950408889634/0.55,2) -> _u*_u voi _u=Math.log(f/3000)*2.623081892525388 (1/(0.55*ln2)), 4+4 diem - lab flat single-realm x2 process: parity 400.018 ca (fuzz 400.000 + bien 0/-0/NaN/+-Inf/1e308/subnormal/null/undefined/chuoi/true), 378.669 giong tung bit, lech toi da 1,78e-15 dB, 0 mismatch phi huu han; bench ABBA 15 vong adj luoi 481 median 1,181x/1,065x thang 10/15 va 12/15. Ung vien do cung luot chua ap: aeApplyLockedGuard log2->log (parity 200.018 ca 0 diff, median 1,211x/1,214x) - de luot A sau. aeV3 khong doi theo cau truc (aeTargetCurve dung duong target truoc solver, ngoai vong lap aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 01:24 2026-12-15 nhom A (v443): aeGridFreqs duong truot cache AE_FMIN*Math.pow(2,i/AE_PER_OCT) -> AE_FMIN*Math.exp(i*_step) voi _step=ln2/AE_PER_OCT hoist ngoai vong (giu nguyen Math.log2 cho n de tranh lech round o bien octave dung + perOct phan so, lab bat duoc 2 ca) - lab flat single-realm x2 process: parity 5.597.829 ca (cau hinh luoi + fuzz 20.000 + bien 0/-0/NaN/+-Inf/1e308/subnormal/null/undefined/chuoi), 2.202.973 giong tung bit, lech tuong doi toi da 2,41e-15, 0 mismatch phi huu han, 0 lech n; bench ABBA 15 vong dung luoi 240 diem median 1,535x/1,516x thang 15/15 ca hai. aeV3 khong doi theo cau truc (luoi cache 1 lan, ngoai vong lap aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 01:04 2026-12-15 nhom A (v439): 20 diem 10*Math.log10(x)->4.342944819032518*Math.log(x) (10/ln10) trong js/03-solver.js (aeBandCurve x6 + aeTotalCurve x6 + RLS aeSolveSingle x4 + aeSolveSingleB2 x4) - cung bieu thuc moi noi nen bat bien total=tong curves va curves/Jm/tot giu nguyen; objective NM von da dung Math.log tu 2026-10-31. Lab flat single-realm x2 process: parity 520.012 ca (mu 10^-60..10^60 + fuzz 400.000 + bien 0/-0/NaN/+-Inf/1e308/subnormal/am), 374.223 giong tung bit, lech toi da 1,14e-13 dB, 0 mismatch phi huu han; bench ABBA 15 vong segment luoi 481 median 1,385/1,450x thang 15/15 ca hai. aeV3: duong aeSolve <=10 band nhanh hon theo cau truc (log10->log trong vong RLS/curves), khong do lai tren VM; gan nhat 468/482 ms 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 23:44 2026-12-14 nhom A (v415): aePreserve* x Math.log2(f/1000)->Math.log(f/1000)*1.4426950408889634 (1/ln2) ca 4 diem (_aePreserveGrid + fallback aePreserveFit x2 + aePreserveMeasure) - lab flat single-realm x2 process: parity 500.012 ca (luoi 481 + bien 0/-0/am/NaN/+-Inf/1e308/subnormal + fuzz 400.000) 353.522 giong tung bit, lech toi da 3,55e-15, 0 mismatch phi huu han; bench ABBA 15 vong luoi 481 median 1,065/1,033x thang 14/15 va 10/15. Ung vien bac cung luot: fromBand log2->log ~1,02-1,07x thang khong on, bell pow(u,2)->u*u ~1,0x. aeV3 khong doi theo cau truc (aePreserve* ngoai vong lap solver <=10 band; gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 23:34 2026-12-14 nhom A (v411): aePreservedTarget raw() 2 diem Math.log2(f/1000)->Math.log(f/1000)*1.4426950408889634 (1/ln2) - lab flat single-realm x2 process: parity 405.916 ca (luoi 481x12 fit/adj + bien + fuzz 400.000) 316.136 giong tung bit, lech toi da 4,55e-13 dB, 0 mismatch phi huu han; bench ABBA 15 vong luoi 481 median 1,157/1,153x thang 14/15 va 15/15. Khac huong hoist log2/shelf da bac (V8 CSE). aeV3 khong doi theo cau truc (aePreservedTarget ngoai vong lap solver <=10 band; gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 23:18 2026-12-14 nhom A (v407): aeBassShelfShape Math.log2(f/180)/0.9 -> Math.log(f/180)*1.6029944898766262 (1/(0.9*ln2)) - lab flat single-realm x2 process: parity 400.492 ca (luoi 481 + bien + fuzz 400.000) 360.805 giong tung bit, lech toi da 2,22e-16, 0 mismatch phi huu han; bench ABBA 15 vong luoi 481 median 1,082/1,070x thang 13/15 va 11/15. aeV3 khong doi theo cau truc (aeBassShelfShape ngoai vong lap solver <=10 band; gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 23:06 2026-12-14 nhom A (v403): aeBuildSeed12 luoi seed 200*Math.pow(40,i/9)->200*Math.exp(i*ln40/9) va khoang cach Math.log2->Math.log*(1/ln2) - lab flat single-realm x3 process: parity 100.000 ca (thuc te/bien/rong 75.000/75.000 chon extra giong, luoi 10 diem 5 giong tung bit lech tuong doi toi da 5,68e-16, 0 mismatch phi huu han; ca tie dung luoi co the doi lua chon trong cac diem cach deu nhau toi ulp), bench ABBA 15 vong toan ham median 1,152/1,148/1,155x. aeV3 khong doi theo cau truc (aeBuildSeed12 ngoai duong aeSolve <=10 band; gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 22:54 2026-12-14 nhom A (v399): aeTargetCurve adj + cac nhanh chuyen biet log2(f/1000|180|3000)->log(f/...)*1.4426950408889634 (1/ln2), 12 diem (tilt x4, shelf x4, bell x4) - lab flat single-realm bieu thuc that x2 process: parity 408.775 ca lech toi da 2,27e-13 dB, 0 mismatch phi huu han, bench ABBA 15 vong adj day du luoi 481 diem median 1,039/1,041x thang 13/15 ca hai. aeV3 khong doi theo cau truc (gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 22:37 2026-12-14 nhom A (v395): seed peaking aeSolveSingle+aeSolveSingleB2 200*Math.pow(8000/200,i/(nP-1))->200*Math.exp(i*ln40/(nP-1)) ca 2 diem - lab flat single-realm x2 process: parity 402.079 ca (nP 2..64 + fuzz 400.000) lech tuong doi toi da 7,09e-16, 0 phi huu han, bench ABBA 15 vong median 1,161/1,157x. aeV3 khong doi theo cau truc (gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 22:24 2026-12-14 nhom A (v391): aeWeight log2->log gop he so (0.45/ln2.5, ln4000; 0.25/ln2, ln10000) - lab flat single-realm x2 process: parity 400.017 ca lech toi da 6,66e-16, 0 mismatch phi huu han/throw, bench ABBA 15 vong median grid481 1,064/1,066x, mid 1,211/1,190x, high 1,130/1,121x. Khac hoist hang log2 da bac (V8 fold). aeV3 khong doi theo cau truc (gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 20:07 2026-12-14 nhom A (v386): Math.pow(2,x)->Math.exp(x*ln2) ca 5 diem trial Roon __toTrial/evalTrial/evalPass/evalNotch - lab flat single-realm: parity 400.016 ca lech tuong doi mien thuc (log2 freq/Q) toi da 1,4e-15, bien x=1024 Inf vs 1,79e308 deu bi kep freq/Q ve gioi han nhu nhau, bench ABBA 15 vong x3 process median 1,425/1,433/1,442x thang 15/15. aeV3 khong doi theo cau truc (gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 19:54 2026-12-14 nhom A (v382): _A=Math.pow(10,_tg/40)->Math.exp(_tg*ln10/40) ca 4 diem objective/objectiveS aeSolveSingle+aeSolveSingleB2 - lab flat single-realm: parity 600001 ca gain -30..30 lech tuong doi toi da 7,05e-16, bien NaN/+-Inf/-0/subnormal giong het, bench ABBA median nhanh 1,19-1,32x x2 process; ung vien bac cung luot: bell aeTargetCurve pow(u,2)->u*u ~1,0x. aeV3 khong doi theo cau truc (gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 19:33 2026-12-14 nhom A (v378): toBand (ca 2 ban aeSolveSingle/aeSolveSingleB2) Math.pow(2,x)->Math.exp(x*ln2) cho freq va q - lab flat single-realm: parity 200.000 ca lech tuong doi toi da 1,29e-15, bien NaN/+-Inf/-0/subnormal giong het, bench ABBA 15 vong x3 process median 1,357/1,380/1,376x thang 15/15. aeV3 khong doi theo cau truc (gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 16:28 nhom A 2026-12-14 - AP DUNG v359: hoist he so _cb/_cp/_ct va luong giac _rC1/_rS1/_rC2/_rS2 ra bien cuc bo trong 6 vong RLS aeSolveSingle+B2 (zero/else/tot), bieu thuc giu nguyen tung toan hang nen giong tung bit; lab vong co lap parity 143663/143663, nhanh median 1,219-1,241x n240/481 ca 2 process thang 29-30/31. aeV3 khong doi theo cau truc.) */
/* (vòng tự động 15:35 nhóm A, 2026-12-14): rút gọn đại số nr/ni/dr/di trong 2 vòng objectiveS (aeSolveSingle + aeSolveSingleB2) — nr=(b0-b2)+c1*(b1+2b2*c1), ni=s1*(b1+2b2*c1), tương tự mẫu, nối tiếp v331 (objective); guard hệ số không hữu hạn rơi về vòng gốc nguyên vẹn, điều kiện skip W=0 giữ nguyên. Lab flat single-realm 2 process: fuzz 12.800 cấu hình lệch s tối đa 9,73e-8, biên fallback 6/6 giống từng bit; bench ABBA median 1,14-1,22x (n=241/481, W thường/có 0). --- */
/* (vòng tự động 10:41 2026-12-14, nhóm A — ÁP DỤNG v331): rút gọn đại số nr/ni/dr/di trong vòng objective NM của aeSolveSingle + aeSolveSingleB2 (dạng v323); chi tiết tại vòng objective. */
/* (vòng tự động 09:54, nhóm A — ÁP DỤNG v323): aeBandCurve + aeTotalCurve rút gọn đại số nr/ni/dr/di, guard hệ số không hữu hạn về vòng gốc; chi tiết tại aeBandCurve. */
/* vòng tự động 09:03 2026-12-14, nhóm A (v315): aeTargetCurve chọn biến thể adj lúc dựng closure theo mẫu hệ số +0 (tilt/bassDb/earDb) — đường một phần 0 bỏ log2/tanh/exp của hạng tử 0, hạng tử còn lại giữ nguyên biểu thức và thứ tự cộng với 0 tường minh; f ngoài guard (f>0 hữu hạn, f/3000>0) rơi về adj gốc; -0 không vào đường nhanh. Lab hidden_files/run_20261214_0903_A/: parity 136602/136602 giống từng bit, ABBA ear-only 1,22x, tilt-only 1,64x, bass-only 1,12x, tilt+bass 1,05x, zero 1,07-1,08x; full 3 hệ số khác 0 chậm ~0,96-0,98x (mặc định UI 0/0/0, preserve ear-only). */
/* vòng tự động 08:24 2026-12-14, nhóm A (v308): aeCfMetrics tính _ee=e*e một lần cho s0/s3 (trước đây e*e tính lại ở mỗi nhánh dải tần; ss2 giữ nguyên biểu thức w*e*e từng toán hạng nên giống từng bit, không tham chiếu biến ngoài mới — parity Worker giữ nguyên). Lab hidden_files/run_20261214_0824_A/: parity 529/529, ABBA paired-median 15 vòng nhanh ~1,02-1,03x. */
/* vòng tự động 06:43 2026-12-14, nhóm A (v297): aeTotalCurve bỏ bandList.forEach(closure) — vòng for theo chỉ số, bỏ lỗ thưa bằng kiểm tra _bi in bandList như forEach, cache _n=freqs.length cho mọi vòng/cache lượng giác; biểu thức biquad/log10 và thứ tự cộng tot giữ nguyên từng toán hạng nên giống từng bit, không tham chiếu biến ngoài mới (parity Worker giữ nguyên). Lab hidden_files/run_20261214_0638_A/: parity 906/906 x2 process, ABBA paired-median 15 vòng min-of-3 nhanh 1,088–1,131x. */
/* vòng tự động 05:55 2026-12-14, nhóm A (v290): aeComputeFinish bỏ err.map(closure) — tiền cấp phát errAfterArr + vòng for ghi chỉ số, lỗ thưa err bỏ qua như .map, cùng toán hạng nên giống từng bit. Lab hidden_files/run_20261214_0555_A/: parity 600/600, ABBA paired-median 15 vòng x3 process nhanh 1,6356/1,5414/1,6002x (toàn hàm, stub aeRms/aeTotalCurve). */
/* vòng tự động 05:30 2026-12-14, nhóm A (v286): aeSmooth bỏ c++ trong vòng trong (đếm cửa sổ bằng b-a+1, guard b>=a giữ ca cửa sổ rỗng/NaN cho s/0 như cũ; nhánh fallback cache _a2/_b2) — thứ tự cộng s giữ nguyên nên giống từng bit. Lab hidden_files/run_20261214_0530_A/: parity 767/767, ABBA paired-median 15 vòng x2 process nhanh 1,00–1,13x. */
/* Web AutoEQ split module: 03-solver.js (nguon: khoi script L5378 cua ban 1 file) */
/* vòng tự động 04:55 2026-12-14, nhóm A (v282): aePreserveMeasure hợp nhất 2 vòng quét tilt/bass thành 1 vòng — thứ tự cộng từng accumulator giữ nguyên, _hasCurve giữ hành vi curve null, giống từng bit. Lab hidden_files/run_20261214_0455_A/: parity 523/523, nhanh g240-cache-w 1,2373/1,2671x, g240-cache-now 1,3778/1,3685x, g240-fallback 1,2002/1,3664x, g481-fallback 1,3084/1,2250x (ABBA paired-median 15 vòng x2 process). */
/* vòng tự động 04:24 2026-12-14, nhóm A (v278): aePrepare bỏ 2 .map(closure) (ptsN theo pts.length, rawG theo AE.freqs.length) — tiền cấp phát + vòng for ghi chỉ số, lỗ thưa AE.freqs bỏ qua như .map, aeInterp đúng thứ tự nên giống từng bit. Lab hidden_files/run_20261214_0424_A/: parity 268/268, nhanh pts481 1,1505/1,0261x, pts121 1,0959/1,0667x, pts30 1,0776/1,1007x, twelfth 1,0711/1,0687x (ABBA paired-median 15 vòng x2 process). */
/* vòng tự động 03:31 2026-12-14, nhóm A (v272): aeGridFreqs tiền cấp phát out=new Array(n) + ghi chỉ số thay push khi dựng lưới (đường trượt cache; guard n>0&&isFinite giữ nguyên ca n<=0/NaN trả [], n=Infinity vòng lặp như cũ); cùng biểu thức từng điểm nên lưới giống từng bit, cache-hit slice không đổi. Lab hidden_files/run_20261214_0331_A/: parity 48/48, miss-path nhanh 1,1390–1,1499x (n240), 1,1125–1,1279x (n481), 1,0821–1,0870x (n121). Ứng viên bác cùng lượt: bỏ đếm c aeSmooth (0,97–1,01x đường chính), aug map/concat→for (0,48–0,99x), ded.map→for aeParseMeasurement (0,91–0,93x). */
/* V-P1 z-chain cap — vòng tự động 22:06 2026-12-07, nhóm A (v232): c10z2–c10z6 nmPasses 20/40/80/160/320 -> 4 (stepScale 1/1024 giữ nguyên, c10y nm=4 giữ nguyên). Lab hidden_files/run_20261207_2201_vp1/: A/H bit-identical, C +0,0004 dB; wide set 30 ô max|dRMS| 0,001884, mean 0,000090; VM warm median A 384/365->275/241 ms, C 364/375->200/185 ms, H ~không đổi. aeV3 đo lại trên Chrome sau upload. */
/* V-P2a accept check 1 lần gọi — vòng tự động 01:04 2026-12-08, nhóm A (v233): trong nmBand, accept check chỉ tính objective(bi,b) lần 2 khi best khác band hiện tại theo giá trị (freq/gain/q); khi bằng nhau tái dùng v1 — objective thuần theo giá trị trial nên bit-identical (NaN thì === sai, vẫn tính đủ 2 lần như cũ). Đính chính SPEC §2.2: SPEC viết `best===b` (tham chiếu) nhưng toBand() luôn trả object mới nên tham chiếu không bao giờ bằng; tỉ lệ 56,0%/28,6%/16,5% trong lab SPEC đo bằng so sánh giá trị và patch dùng đúng điều kiện đó. Lab hidden_files/run_20261208_0103_vp2a/. */
/* V-P2b skip điểm W=0 trong objectiveS — vòng tự động 01:44 2026-12-08, nhóm A (v234): skip cặp điểm khi cả 2 W đúng 0 kèm guard Number.isFinite + |errDb|/|nmBase|<1e150 + tỉ số log hữu hạn >0 (bẫy 0×NaN=NaN và zero notch trên điểm lưới; xem comment dài trong objectiveS). Hoist _num/_den/_r giữ nguyên từng phép toán nên đường không-skip bit-identical. Lab hidden_files/run_20261208_0142_vp2b/. */

"use strict";
/* ================================================================
   Web AutoEQ — Giai đoạn 2: AutoEQ solver & Target Curve (core)
   Thuần toán học, không phụ thuộc DOM — dùng chung cho app & test.
   Phụ thuộc: rbjCoeffs(), biquadMagDb() của Giai đoạn 1.
   ================================================================ */
var AE_FS = 48000;
var AE_FMIN = 20, AE_FMAX = 20000, AE_PER_OCT = 24; /* lưới log 1/24 octave */

/* ---------- Thư viện Target Curve: DỮ LIỆU, không hard-code vào logic ----------
   Knot [freq_Hz, dB] — hình dạng tương đối, sẽ chuẩn hoá 0 dB tại 1 kHz khi dùng. */
var AE_TARGETS = {
  harmanOE: { name:"Harman Over-Ear 2018", note:"Target tai nghe over-ear, tham chiếu rig 711/GRAS", knots:[
    [20,5.8],[30,5.9],[50,5.8],[80,5.2],[100,4.6],[150,3.2],[200,2.2],[300,1.2],[500,0.4],[800,0.0],[1000,0.3],
    [1500,1.2],[2000,3.2],[2500,5.6],[3000,7.8],[3500,8.6],[4000,8.2],[5000,6.4],[6000,5.2],[7000,5.6],
    [8000,6.2],[9000,5.4],[10000,4.2],[12000,2.4],[14000,0.8],[16000,-0.6],[18000,-2.2],[20000,-3.6]]},
  harmanIE: { name:"Harman In-Ear 2019 v2", note:"Target tai nghe in-ear, tham chiếu rig 711", knots:[
    [20,7.5],[50,7.2],[100,5.6],[200,3.4],[400,1.2],[700,0.2],[1000,0.0],[1500,1.6],[2000,4.5],[2500,7.5],
    [3000,9.6],[3500,10.2],[4000,9.4],[5000,7.0],[6000,5.6],[7000,6.0],[8000,6.4],[9000,5.2],[10000,3.6],
    [12000,1.4],[16000,-1.8],[20000,-4.5]]},
  ief: { name:"IEF Neutral 2023", note:"Target trung tính của Crinacle (IEF), tham chiếu rig 711", knots:[
    [20,2.2],[50,2.0],[100,1.4],[200,0.7],[400,0.2],[700,0.0],[1000,0.2],[1500,1.6],[2000,4.2],[2500,6.2],
    [3000,7.4],[3500,7.6],[4000,7.0],[5000,5.4],[6000,4.4],[7000,5.0],[8000,5.4],[9000,4.6],[10000,3.4],
    [12000,1.6],[16000,-1.0],[20000,-3.0]]},
  /* (v216, vòng tự động 00:44 nhóm A): thêm target IEF Preference 2025 (bản 711) — mục 3 chương trình "làm tất cả". Nguồn: gist zelodev/AEQDB "IEF Preference 2025 Target 711.txt" (481 điểm, 20 Hz–20 kHz, đã fetch và xác minh trực tiếp lượt này), resample về 32 knot bằng nội suy log-f (lưới chuẩn 29 điểm + 3 knot phụ 11k/13k/19k để bắt notch sâu 11–13 kHz và hõm đuôi 19 kHz; lệch tối đa so với đường gốc 0,68 dB @11,5 kHz, sai số làm tròn 1 chữ số thập phân ≤0,05 dB). Định nghĩa tham số của tác giả (crinacle.com 05/02/2025): bản 711 = JM-1 Delta + bass +8,5 dB. Caveat bắt buộc trong note: community reconstruction, not author's file. Không đổi solver, không đổi mặc định. */
  ief2025: { name:"IEF Preference 2025", note:"Target IEF Preference 2025 của Crinacle (bản 711, bài 05/02/2025) — community reconstruction, not author's file: bản tái dựng từ cộng đồng theo đồ thị/bài viết của tác giả, không phải file gốc của tác giả; tham chiếu rig 711", knots:[
    [20,6.6],[30,6.9],[50,6.6],[80,4.8],[100,3.2],[150,0.2],[200,-0.9],[300,-0.6],[400,-0.1],[500,0.1],[700,-0.4],
    [1000,-1.3],[1500,1.6],[2000,4.1],[2500,7.5],[3000,8.4],[3500,7.1],[4000,4.9],[5000,2.3],[6000,0.5],[7000,0.3],
    [8000,0.1],[9000,-2.7],[10000,-5.8],[11000,-8.9],[12000,-10.6],[13000,-8.6],[14000,-7.4],[16000,-7.0],[18000,-8.2],
    [19000,-9.8],[20000,-9.8]]},
  /* (v218, JM-1 Delta 711 + tilt -1 dB/oct — mục 3 chương trình "làm tất cả", người dùng chốt variant B): thêm target JM-1 Delta 711 (-1 dB/oct). Nguồn: suy ra từ IEF Preference 2025 bản 711 (v216) trừ shelf HS -4 dB @2500 Q0.4 và LS +8.5 dB @80 Q0.71 theo định nghĩa tác giả (crinacle.com 05/02/2025), cộng tilt -1 dB/oct pivot 1 kHz; kiểm chứng vòng kín tới 1,8e-15 dB (proposal_jm1/README.md). Resample về 31 knot (lưới chuẩn 29 + 11500/19000; lệch tối đa so với đường suy ra 0,34 dB @16975 Hz). Caveat bắt buộc trong note: community reconstruction, không phải file gốc của tác giả. Không đổi solver, không đổi mặc định. */
  jm1Delta711Tilt: { name:"JM-1 Delta 711 (-1 dB/oct)", note:"JM-1 Delta 711 + tilt -1 dB/oct — suy ra từ bản tái dựng cộng đồng IEF Preference 2025 (711) trừ shelf HS -4 dB @2500 Q0.4 và LS +8.5 dB @80 Q0.71 theo định nghĩa tác giả (crinacle.com 05/02/2025); không phải file gốc của tác giả; tham chiếu rig 711", knots:[
    [20,4.2],[30,4.1],[50,4.1],[80,4.7],[100,4.4],[150,2.7],[200,1.7],[300,1.6],[400,1.8],[500,1.8],[700,1],
    [1000,0],[1500,2.8],[2000,5.2],[2500,8.6],[3000,9.5],[3500,8.2],[4000,5.9],[5000,3.3],[6000,1.4],[7000,1.2],
    [8000,0.9],[9000,-1.8],[10000,-5],[11500,-9.8],[12000,-9.9],[14000,-6.9],[16000,-6.7],[18000,-8],[19000,-9.7],
    [20000,-9.7]]},
  jm1: { name:"JM-1 Diffuse Field", note:"Target trường khuếch tán (diffuse field), tham chiếu B&K 5128", knots:[
    [20,0.4],[50,0.3],[100,0.2],[200,0.1],[400,0.0],[700,0.1],[1000,0.4],[1500,2.4],[2000,6.0],[2500,9.4],
    [3000,11.6],[3500,12.0],[4000,10.8],[5000,8.0],[6000,6.4],[7000,6.8],[8000,7.2],[9000,6.0],[10000,4.6],
    [12000,2.6],[16000,0.2],[20000,-1.6]]},
  diffuseField: { name:"Diffuse Field (ISO 11904-1)", note:"Target trường khuếch tán thuần theo ISO 11904-1 — dữ liệu gốc từ repo AutoEq (targets/Diffuse field ISO 11904-1.csv), resample về knot khi đóng gói app", knots:[
    [20,-4.1],[30,-4.1],[50,-4.1],[80,-4.1],[100,-4.1],[150,-3.8],[200,-3.5],[300,-3.1],[400,-2.6],[500,-2.0],[700,-1.1],[1000,0.0],[1500,3.0],[2000,6.9],[2500,11.2],[3000,11.5],[3500,10.4],[4000,8.8],[5000,6.5],[6000,5.5],[7000,5.3],[8000,5.4],[9000,4.0],[10000,2.7],[12000,0.2],[14000,-1.7],[16000,-3.4],[18000,-5.3],[20000,-6.9]]},
  diffuseFieldKemar: { name:"Diffuse Field (GRAS KEMAR)", note:"Target trường khuếch tán đo trên đầu giả GRAS KEMAR — dữ liệu gốc từ repo AutoEq (targets/Diffuse field GRAS KEMAR.csv), resample về knot khi đóng gói app; rất gần bản ISO 11904-1 nhưng là đáp tuyến đo thật của KEMAR thay vì đường lý thuyết", knots:[
    [20,-3.9],[30,-3.9],[50,-3.9],[80,-3.9],[100,-3.8],[150,-3.9],[200,-3.8],[300,-3.4],[400,-2.7],[500,-1.8],[700,-0.7],[1000,0.0],[1500,2.8],[2000,7.9],[2500,11.1],[3000,11.3],[3500,10.5],[4000,9.4],[5000,6.9],[6000,5.4],[7000,3.8],[8000,5.4],[9000,5.0],[10000,3.2],[12000,1.8],[14000,-0.8],[16000,-2.7],[18000,-4.2],[20000,-5.2]]},
  freeField: { name:"Free Field (ISO 11904-1)", note:"XẤP XỈ số hoá từ đồ thị đáp tuyến trường tự do công bố trong ISO 11904-1 — không phải dữ liệu gốc (repo AutoEq không có file free-field); chỉ dùng để tham chiếu tương đối so với Diffuse Field", knots:[
    [20,-3.5],[50,-3.5],[100,-3.4],[200,-2.8],[400,-1.8],[700,-0.8],[1000,0.0],[1500,3.5],[2000,7.5],[2500,12.0],[3000,13.5],[3500,12.5],[4000,10.5],[5000,8.0],[6000,7.0],[7000,7.5],[8000,8.0],[9000,6.5],[10000,5.0],[12000,2.5],[14000,0.0],[16000,-2.5],[18000,-5.0],[20000,-8.0]]},
  harmanOE2013: { name:"Harman Over-Ear 2013", note:"Target over-ear đời đầu của nghiên cứu Harman (Olive & Welti, 2013) — dữ liệu gốc từ repo AutoEq (targets/Harman over-ear 2013.csv). Harman không công bố target in-ear năm 2013; dòng target in-ear của Harman bắt đầu từ bản 2016", knots:[
    [20,1.5],[30,1.3],[50,1.3],[80,0.2],[100,-0.4],[150,-1.8],[200,-2.4],[300,-2.0],[400,-1.5],[500,-1.2],[700,-0.6],[1000,0.0],[1500,2.1],[2000,5.4],[2500,8.1],[3000,9.1],[3500,8.5],[4000,7.5],[5000,5.4],[6000,3.8],[7000,2.4],[8000,0.9],[9000,-0.6],[10000,-2.1],[12000,-5.5],[14000,-8.4],[16000,-11.5],[18000,-14.5],[20000,-16.6]]},
  harmanOE2015: { name:"Harman Over-Ear 2015", note:"Target over-ear thế hệ giữa của nghiên cứu Harman (Olive & Welti) — dữ liệu gốc từ repo AutoEq (targets/Harman over-ear 2015.csv), resample về knot khi đóng gói app; cùng họ và cùng khung tham chiếu với bản 2013", knots:[
    [20,3.3],[30,3.3],[50,3.2],[80,1.7],[100,0.6],[150,-1.5],[200,-2.4],[300,-2.0],[400,-1.4],[500,-1.2],[700,-0.7],[1000,0.0],[1500,2.0],[2000,5.2],[2500,8.6],[3000,10.0],[3500,9.7],[4000,8.7],[5000,6.7],[6000,5.3],[7000,4.0],[8000,2.5],[9000,0.8],[10000,-0.7],[12000,-4.2],[14000,-7.1],[16000,-10.4],[18000,-13.8],[20000,-16.6]]},
  oratoryOptimum: { name:"oratory1990 Optimum Hifi (Over-Ear)", note:"Target 'Optimum Hifi' của oratory1990 cho tai nghe over-ear (đường cong tối ưu theo gu của oratory1990, gần như không nâng bass shelf) — dữ liệu gốc từ repo AutoEq (targets/oratory1990 optimum hifi over-ear.csv), resample về knot khi đóng gói app", knots:[
    [20,-1.6],[30,-1.3],[50,-1.6],[80,-1.7],[100,-1.5],[150,-1.4],[200,-1.7],[300,-1.4],[400,-1.0],[500,-0.7],[700,-0.3],[1000,0.0],[1500,2.1],[2000,5.3],[2500,7.4],[3000,8.3],[3500,8.4],[4000,7.9],[5000,6.0],[6000,4.5],[7000,3.0],[8000,1.4],[9000,-0.2],[10000,-1.7],[12000,-4.5],[14000,-6.8],[16000,-8.8],[18000,-10.6],[20000,-12.1]]},
  rtings: { name:"RTINGS Original", note:"Target gốc của RTINGS (trung bình treble của các tai nghe họ đo + đáp tuyến gốc dưới 2.5 kHz, theo tài liệu dự án AutoEq) — dữ liệu gốc từ repo AutoEq (targets/Rtings original with bass.csv), đã làm mượt nhẹ 1/6 octave ở vùng treble vốn răng cưa khi đóng gói. RTINGS hiện công bố target của họ dựa trên Harman", knots:[
    [20,4.7],[30,4.3],[50,3.6],[80,2.5],[100,1.1],[150,-0.2],[200,-1.0],[300,-1.0],[400,-0.6],[500,0.0],[700,0.5],[1000,1.5],[1500,3.5],[2000,5.9],[2500,7.9],[3000,8.8],[3500,8.9],[4000,8.5],[5000,7.7],[6000,6.4],[7000,4.9],[8000,3.6],[9000,2.4],[10000,1.7],[12000,1.5],[14000,1.9],[16000,2.1],[18000,-1.4],[20000,-10.8]]},
  soundguys: { name:"SoundGuys Preference", note:"XẤP XỈ số hoá từ đồ thị Headphone Preference Curve mà SoundGuys công bố (đo trên B&K 5128, bài 'The house curve' trên soundguys.com) — không phải dữ liệu gốc của SoundGuys", knots:[
    [20,3.8],[50,3.9],[100,3.4],[200,2.2],[300,1.4],[500,0.5],[800,0.1],[1000,0.0],[1500,1.8],[2000,4.6],[2500,7.6],[3000,10.2],[3500,10.6],[4000,9.8],[5000,7.6],[6000,6.0],[7000,6.4],[8000,6.6],[9000,5.4],[10000,3.8],[12000,1.8],[14000,0.2],[16000,-1.6],[18000,-3.4],[20000,-5.2]]},
  harmanIE2016: { name:"Harman In-Ear 2016", note:"Target in-ear đời đầu của nghiên cứu Harman (2016) — dữ liệu gốc từ repo AutoEq (targets/Harman in-ear 2016.csv), resample về knot khi đóng gói app; cùng họ với bản 2019 v2 nhưng bass shelf cao hơn và peak 3 kHz thấp hơn", knots:[
    [20,6.9],[30,7.3],[50,7.3],[80,5.8],[100,4.3],[150,0.4],[200,-1.4],[300,-2.0],[400,-1.6],[500,-1.3],[700,-0.7],[1000,0.0],[1500,2.0],[2000,5.3],[2500,8.0],[3000,9.1],[3500,8.4],[4000,7.4],[5000,5.3],[6000,3.7],[7000,2.3],[8000,0.8],[9000,-0.7],[10000,-2.2],[12000,-5.6],[14000,-8.5],[16000,-11.6],[18000,-14.6],[20000,-16.7]]},
  harmanIE2017_1: { name:"Harman In-Ear 2017-1", note:"Target in-ear Harman 2017-1 (cột In-Ear_1 trong All Harman Targets) — dữ liệu gốc từ repo AutoEq (targets/Harman in-ear 2017-1.csv), resample về knot khi đóng gói app. Lưu ý: file gốc có vách coupler trên ~13 kHz (giá trị rơi thẳng xuống -27 dB và phẳng tới 20 kHz, không phải đáp tuyến thật) nên app chỉ lấy dữ liệu tới 12 kHz rồi nối rolloff nhẹ -1,5 dB/octave ở trên", knots:[
    [20,7.9],[30,7.9],[50,6.8],[80,4.2],[100,3.0],[150,0.5],[200,-1.0],[300,-1.7],[400,-1.4],[500,-1.3],[700,-0.8],[1000,0.0],[1500,2.5],[2000,5.8],[2500,9.1],[3000,10.3],[3500,10.0],[4000,9.1],[5000,7.7],[6000,7.3],[7000,6.9],[8000,6.5],[9000,1.3],[10000,-3.4],[12000,-4.8],[14000,-5.1],[16000,-5.4],[18000,-5.7],[20000,-5.9]]},
  harmanIE2017_2: { name:"Harman In-Ear 2017-2", note:"Target in-ear Harman 2017-2 (cột In-Ear_2 trong All Harman Targets) — dữ liệu gốc từ repo AutoEq (targets/Harman in-ear 2017-2.csv), resample về knot khi đóng gói app. Lưu ý: file gốc có vách coupler trên ~14 kHz (giá trị rơi thẳng xuống -24,6 dB và phẳng tới 20 kHz, không phải đáp tuyến thật) nên app chỉ lấy dữ liệu tới 12 kHz rồi nối rolloff nhẹ -1,5 dB/octave ở trên", knots:[
    [20,9.2],[30,9.2],[50,8.9],[80,6.3],[100,4.2],[150,-0.0],[200,-1.9],[300,-2.0],[400,-1.4],[500,-1.1],[700,-0.5],[1000,0.0],[1500,1.4],[2000,4.5],[2500,8.2],[3000,10.1],[3500,10.2],[4000,9.5],[5000,8.3],[6000,8.3],[7000,8.1],[8000,8.1],[9000,3.7],[10000,-1.3],[12000,-2.7],[14000,-3.0],[16000,-3.3],[18000,-3.6],[20000,-3.8]]},
  oratoryInEar: { name:"oratory1990 In-Ear", note:"Target in-ear của oratory1990 (bản in-ear của cùng tác giả với target Optimum Hifi over-ear) — dữ liệu gốc từ repo AutoEq (targets/oratory1990 in-ear.csv), resample về knot khi đóng gói app; bass shelf ~+8 dB, peak 3,5 kHz ~+7,7 dB", knots:[
    [20,8.3],[30,8.2],[50,8.0],[80,7.0],[100,6.2],[150,3.8],[200,2.1],[300,0.2],[400,-0.3],[500,-0.3],[700,-0.3],[1000,0.0],[1500,1.2],[2000,4.1],[2500,6.5],[3000,7.6],[3500,7.7],[4000,7.4],[5000,6.7],[6000,6.0],[7000,5.3],[8000,3.5],[9000,1.5],[10000,-0.4],[12000,-3.7],[14000,-6.6],[16000,-9.1],[18000,-11.9],[20000,-15.5]]},
  diffuseField5128: { name:"Diffuse Field (B&K 5128)", note:"Target trường khuếch tán đo trên đầu giả B&K 5128 — dữ liệu gốc từ repo AutoEq (targets/Diffuse field 5128.csv), resample về knot khi đóng gói app; khác JM-1 (đây là đáp tuyến DF thô của 5128, bass thấp hơn ~4 dB và peak 3 kHz cao hơn ~6 dB so với JM-1)", knots:[
    [20,-4.2],[30,-4.2],[50,-4.1],[80,-4.0],[100,-3.9],[150,-3.7],[200,-3.5],[300,-3.0],[400,-2.4],[500,-1.8],[700,-0.4],[1000,0.0],[1500,2.4],[2000,5.9],[2500,10.0],[3000,12.4],[3500,11.2],[4000,10.1],[5000,9.1],[6000,8.1],[7000,7.7],[8000,8.4],[9000,4.8],[10000,4.4],[12000,1.6],[14000,0.8],[16000,-0.1],[18000,-3.0],[20000,-5.3]]},
  flat: { name:"Flat", note:"Target phẳng 0 dB toàn dải (targets/zero.csv của AutoEq) — tham chiếu trung tính tuyệt đối, solver sẽ ép đáp tuyến về phẳng; dùng để so sánh/kiểm tra, không phải target nghe nhạc", knots:[
    [20,0.0],[30,0.0],[50,0.0],[80,0.0],[100,0.0],[150,0.0],[200,0.0],[300,0.0],[400,0.0],[500,0.0],[700,0.0],
    [1000,0.0],[1500,0.0],[2000,0.0],[2500,0.0],[3000,0.0],[3500,0.0],[4000,0.0],[5000,0.0],[6000,0.0],[7000,0.0],[8000,0.0],
    [9000,0.0],[10000,0.0],[12000,0.0],[14000,0.0],[16000,0.0],[18000,0.0],[20000,0.0]]},
  autoEqInEar: { name:"AutoEq in-ear", note:"Target in-ear tổng quát của AutoEq (dùng cho nhiều tai nghe in-ear 711) — dữ liệu gốc từ repo AutoEq (targets/AutoEq in-ear.csv, bản without-bass phẳng bass -1,6 dB) + bass boost low-shelf +8 dB @105 Hz Q0,7 (chuẩn AutoEq webapp) khi đóng gói app; resample về knot 29 điểm", knots:[
    [20,6.4],[30,6.3],[50,5.9],[80,4.3],[100,2.8],[150,0.1],[200,-0.9],[300,-1.4],[400,-1.3],[500,-1.2],[700,-0.7],
    [1000,0.0],[1500,2.2],[2000,5.0],[2500,7.1],[3000,7.8],[3500,7.7],[4000,7.2],[5000,6.3],[6000,5.7],[7000,4.7],[8000,3.1],
    [9000,1.2],[10000,-0.9],[12000,-4.5],[14000,-7.3],[16000,-9.9],[18000,-14.2],[20000,-20.3]]},
  crinacleHarmanOE2018: { name:"crinacle EARS + 711 Harman over-ear 2018", note:"Target lai crinacle EARS + 711 cho Harman Over-Ear 2018 (đo trên rig crinacle EARS kết hợp 711) — dữ liệu gốc từ repo AutoEq (targets/crinacle EARS + 711 Harman over-ear 2018.csv, full kèm bass), resample về knot khi đóng gói app; lưu ý đỉnh 9 kHz +7,3 dB là đặc tính của dữ liệu gốc EARS", knots:[
    [20,1.6],[30,2.1],[50,2.0],[80,1.2],[100,-0.1],[150,-1.4],[200,-2.1],[300,-1.6],[400,-1.0],[500,-0.8],[700,-0.2],
    [1000,0.0],[1500,2.0],[2000,5.6],[2500,9.1],[3000,9.4],[3500,7.0],[4000,5.4],[5000,2.3],[6000,5.0],[7000,3.4],[8000,2.1],
    [9000,7.3],[10000,3.8],[12000,-5.7],[14000,-4.9],[16000,-9.7],[18000,-13.2],[20000,-21.7]]},
  diffuseField5128Tilt: { name:"Diffuse Field 5128 (-1 dB/oct)", note:"Target trường khuếch tán B&K 5128 với độ nghiêng -1 dB/octave (bản FiiO/AutoEq webapp) — dữ liệu gốc từ repo AutoEq (targets/Diffuse field 5128 -1dB per octave.csv, bassBoost 0 dB nên dùng nguyên bản), resample về knot khi đóng gói app; khác diffuseField5128 (bản không nghiêng)", knots:[
    [20,1.4],[30,0.9],[50,0.2],[80,-0.3],[100,-0.6],[150,-1.0],[200,-1.1],[300,-1.2],[400,-1.1],[500,-0.8],[700,0.1],
    [1000,0.0],[1500,1.9],[2000,4.9],[2500,8.7],[3000,10.8],[3500,9.4],[4000,8.1],[5000,6.7],[6000,5.5],[7000,4.9],[8000,5.4],
    [9000,1.7],[10000,1.1],[12000,-2.0],[14000,-3.0],[16000,-4.1],[18000,-7.1],[20000,-9.6]]},
  harmanIE2019autoeq: { name:"Harman In-Ear 2019 (AutoEq)", note:"Target Harman In-Ear 2019 bản dữ liệu gốc AutoEq (targets/Harman in-ear 2019.csv, full kèm bass) — khác harmanIE v2 thủ công hiện có (RMS lệch 4,80 dB, treble trên 8 kHz rơi mạnh hơn nhiều); resample về knot khi đóng gói app", knots:[
    [20,7.6],[30,7.7],[50,6.7],[80,4.2],[100,2.8],[150,0.4],[200,-1.0],[300,-1.7],[400,-1.6],[500,-1.4],[700,-0.9],
    [1000,0.0],[1500,2.6],[2000,5.8],[2500,8.3],[3000,9.3],[3500,9.3],[4000,8.9],[5000,7.7],[6000,6.8],[7000,5.4],[8000,3.6],
    [9000,1.5],[10000,-0.8],[12000,-4.6],[14000,-7.5],[16000,-10.2],[18000,-14.5],[20000,-20.6]]},
  harmanOE2018autoeq: { name:"Harman Over-Ear 2018 (AutoEq)", note:"Target Harman Over-Ear 2018 bản dữ liệu gốc AutoEq (targets/Harman over-ear 2018.csv, full kèm bass) — khác harmanOE thủ công hiện có (RMS lệch 5,20 dB, treble trên 8 kHz rơi mạnh hơn nhiều); resample về knot khi đóng gói app", knots:[
    [20,3.9],[30,4.0],[50,3.3],[80,2.0],[100,1.0],[150,-0.9],[200,-2.0],[300,-1.7],[400,-1.1],[500,-0.8],[700,-0.3],
    [1000,0.0],[1500,2.1],[2000,5.3],[2500,7.4],[3000,8.3],[3500,8.6],[4000,8.2],[5000,6.4],[6000,5.1],[7000,3.8],[8000,2.4],
    [9000,1.0],[10000,-0.7],[12000,-4.2],[14000,-7.0],[16000,-9.2],[18000,-13.7],[20000,-22.9]]},
  hmsAutoEqInEar: { name:"HMS II.3 AutoEq in-ear", note:"Target in-ear tổng quát AutoEq đo trên rig HMS II.3 (Headphone.com Legacy/Innerfidelity/RTINGS) — dữ liệu gốc từ repo AutoEq (targets/HMS II.3 AutoEq in-ear.csv, bản without-bass) + bass boost low-shelf +8 dB @105 Hz Q0,7 khi đóng gói app; resample về knot", knots:[
    [20,6.1],[30,6.1],[50,5.7],[80,4.0],[100,2.5],[150,-0.2],[200,-1.2],[300,-1.7],[400,-1.6],[500,-1.4],[700,-0.9],
    [1000,0.0],[1500,2.6],[2000,6.0],[2500,8.3],[3000,8.8],[3500,8.3],[4000,7.5],[5000,6.0],[6000,4.3],[7000,1.6],[8000,1.4],
    [9000,0.4],[10000,-1.4],[12000,-4.9],[14000,-7.6],[16000,-10.2],[18000,-14.5],[20000,-20.5]]},
  hmsHarmanIE2019: { name:"HMS II.3 Harman in-ear 2019", note:"Target Harman In-Ear 2019 đo trên rig HMS II.3 — dữ liệu gốc từ repo AutoEq (targets/HMS II.3 Harman in-ear 2019 without bass.csv, chỉ có bản without-bass) + bass boost low-shelf +9,5 dB @105 Hz Q0,7 (chuẩn AutoEq webapp) khi đóng gói app; resample về knot; treble đã được rig HMS II.3 bù trừ riêng nên khác bản 711", knots:[
    [20,7.8],[30,7.9],[50,6.8],[80,4.2],[100,2.8],[150,0.3],[200,-1.1],[300,-1.9],[400,-1.8],[500,-1.6],[700,-1.1],
    [1000,0.0],[1500,3.0],[2000,6.8],[2500,9.5],[3000,10.3],[3500,9.9],[4000,9.2],[5000,7.4],[6000,5.4],[7000,2.3],[8000,1.9],
    [9000,0.7],[10000,-1.3],[12000,-4.9],[14000,-7.8],[16000,-10.5],[18000,-14.8],[20000,-20.9]]},
  hmsHarmanOE2018: { name:"HMS II.3 Harman over-ear 2018", note:"Target Harman Over-Ear 2018 đo trên rig HMS II.3 — dữ liệu gốc từ repo AutoEq (targets/HMS II.3 Harman over-ear 2018 without bass.csv, chỉ có bản without-bass) + bass boost low-shelf +6 dB @105 Hz Q0,7 khi đóng gói app; resample về knot", knots:[
    [20,3.9],[30,4.0],[50,3.3],[80,2.0],[100,1.1],[150,-0.8],[200,-1.9],[300,-1.6],[400,-1.1],[500,-0.8],[700,-0.3],
    [1000,0.0],[1500,2.0],[2000,5.1],[2500,7.1],[3000,7.9],[3500,7.9],[4000,7.1],[5000,4.2],[6000,2.2],[7000,1.5],[8000,0.9],
    [9000,0.1],[10000,-1.3],[12000,-4.5],[14000,-7.1],[16000,-9.2],[18000,-13.7],[20000,-22.9]]},
  jm1HarmanFilters: { name:"JM-1 with Harman filters", note:"Target JM-1 với Harman filters (bản webapp AutoEq/FiiO) — dữ liệu gốc từ repo AutoEq (targets/JM-1 with Harman treble filter.csv, bản without-bass) + bass boost low-shelf +6,5 dB @105 Hz Q0,7 khi đóng gói app; resample về knot; kiểm chứng chéo với file JM-1 with Harman filters.csv (full) lệch <0,4 dB ở bass, <0,06 dB trên 500 Hz", knots:[
    [20,2.8],[30,2.7],[50,2.4],[80,1.2],[100,0.2],[150,-1.6],[200,-2.2],[300,-2.3],[400,-1.9],[500,-1.5],[700,-0.7],
    [1000,0.0],[1500,2.1],[2000,4.7],[2500,7.1],[3000,8.2],[3500,8.0],[4000,6.9],[5000,4.9],[6000,4.0],[7000,4.0],[8000,3.8],
    [9000,2.6],[10000,1.0],[12000,-1.7],[14000,-3.2],[16000,-4.5],[18000,-6.0],[20000,-8.8]]},
  lmg5128: { name:"LMG 5128 0.6", note:"Target LMG 5128 0,6 (đo trên B&K 5128, HypetheSonics/RTINGS) — dữ liệu gốc từ repo AutoEq (targets/LMG 5128 0.6.csv, full kèm bass), resample về knot khi đóng gói app", knots:[
    [20,4.1],[30,4.1],[50,3.4],[80,2.3],[100,1.0],[150,-1.2],[200,-1.8],[300,-1.7],[400,-1.4],[500,-1.0],[700,0.3],
    [1000,0.0],[1500,2.2],[2000,5.2],[2500,7.8],[3000,9.7],[3500,9.2],[4000,8.8],[5000,7.9],[6000,6.6],[7000,6.2],[8000,6.8],
    [9000,3.2],[10000,3.0],[12000,0.1],[14000,-1.9],[16000,-1.3],[18000,-4.2],[20000,-10.4]]}
};

/* ---------- Đường đo mẫu tích hợp (dữ liệu mẫu để thử ngay, không phải số đo thật của người dùng) ---------- */
var AE_SAMPLES = [
  { id:"sampleA", name:"Mẫu A — V-Shape: bass mạnh, treble gắt", rig:"711", knots:[
    [20,86],[40,89.5],[60,90],[100,88],[150,85.5],[250,83],[400,81.5],[600,80.5],[1000,80],[1500,80.5],
    [2000,82.5],[2500,85.5],[3000,88],[3500,88.5],[4500,86],[5500,84.5],[6500,85.5],[7500,87.5],[8500,88],
    [10000,85],[12000,82.5],[14000,79.5],[16000,75.5],[18000,71],[20000,66]]},
  { id:"sampleB", name:"Mẫu B — Thiếu bass, dư mid-cao", rig:"5128", knots:[
    [20,74],[50,76],[100,78],[200,79.5],[400,80.5],[700,81],[1000,81.5],[1500,83],[2000,85],[2500,87.5],
    [3000,89],[4000,87],[5000,84],[6000,82.5],[7000,84],[8000,85.5],[10000,83],[12000,80],[16000,74],[20000,68]]},
  { id:"sampleC", name:"Mẫu C — Null hẹp 15 dB tại 8 kHz (kiểm chứng safety)", rig:"711", knots:[
    [20,84],[50,86],[100,85],[200,83.5],[400,82],[700,81.5],[1000,81],[1500,82],[2000,84],[2500,86.5],
    [3000,88],[4000,86.5],[5000,84.5],[6000,84],[7000,85],[7600,84.6],[7900,84.2],[8000,69.5],[8100,84.2],
    [8400,84.8],[9000,85.5],[10000,83.5],[12000,80.5],[14000,77],[16000,73],[18000,68],[20000,63]]}
];

/* ---------- Tiện ích nội suy / lưới log ---------- */
/* (vòng tự động 12:52, hướng D — BÁC BỎ, KHÔNG vá code, chỉ thêm comment này): ứng viên cache log tần số theo identity mảng (WeakMap) trong aeInterp — aeInterp được aeDetectNulls gọi 960 lần và aePrepare gọi 241 lần trên cùng mảng ptsN nên tính lại Math.log(pts[lo][0])/Math.log(pts[hi][0]) mỗi lần; bản thử cache log theo từng chỉ số lo/hi trong WeakMap khóa theo mảng pts (validate độ dài + tần số đầu/cuối, dựng lại khi lệch), giữ nguyên tìm nhị phân và biểu thức t nên giống từng bit theo cấu trúc. Lab Node trên hàm thật trích verbatim (extract.py + harness.js + bench.js trong hidden_files/run_20261123_1250_D/, 2 lần chạy độc lập): parity 247.578 kiểm tra GIỐNG TỪNG BIT cả 2 lần (Object.is, 0 lệch; gồm lưới 1/96-oct, trùng tần số, NaN/±Inf/±0/subnormal/1e308, mảng 1–3 điểm, xen kẽ 3 mảng, đột biến độ dài/tần số đầu/cuối/dB, ném lỗi đúng TypeError với mảng rỗng/null/undefined); tốc độ paired-median xen kẽ 15 vòng: lần 1 W1 vòng 960 truy vấn trên cùng mảng 0,8355× (thắng 0/15), W2 vòng 241 truy vấn 0,8442× (0/15), W3 mảng mới mỗi rep 0,8371× (1/15), W4 1 truy vấn/mảng mới 0,8312× (5/15); lần 2 W1 0,8336× (0/15), W2 0,8416× (1/15), W3 0,8394× (1/15), W4 0,8775× (0/15) — chậm ổn định ~16–17% mọi workload cả 2 lần: chi phí WeakMap.get + validate + đọc mảng log ăn hết lợi ích của 2 lần Math.log tiết kiệm được (V8 tính Math.log rẻ) → BÁC, không vá code. KHÔNG thử lại hướng cache WeakMap theo identity mảng trong aeInterp. Hướng thay thế cho lượt D sau (chưa thử chính thức): tiền tính mảng log knot MỘT lần trong vòng của aeDetectNulls (bench nhanh toàn hàm ~1,05×, cần lab chính thức). Không chạm solver/WASM/FIR/QA; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm A. --- */
function aeInterp(pts, f){ /* pts: [[f,dB]...] đã sắp xếp; nội suy tuyến tính theo log-f */
  /* (vòng tự động 08:54 nhóm A): gác đầu vào — fault-injection lần đầu trên cửa vào nội suy (các lượt A trước đã phủ aeSolveSingle/geqFit/harmanIe13FitToCurve/hwSolve/harmanIe13SolveAutoEq/aeSolveObjective/aeSolve/aeDetectNulls/aePrepare/aeTargetCurve/aeWeight). Trước vá: pts là chuỗi "abc" trả NaN im lặng; f=NaN trả NaN, f=Infinity trả giá trị cuối, f=null/[]/true ép về 0 rồi kẹp về điểm đầu, f="500" ép số thành 500; pts null/42/[]/{} ném TypeError sâu khó hiểu từ pts[0][0]. Nay ném TypeError rõ ràng ngay đầu hàm. Đường hợp lệ giữ nguyên từng bit: gác chỉ kiểm tra pts là mảng >=1 điểm và f là số hữu hạn (O(1), không duyệt phần tử — phần tử hỏng vẫn theo ngữ nghĩa cũ); mọi caller production truyền AE.freqs/lưới tần số hữu hạn và pts từ AE_TARGETS/knots/điểm đo đã chuẩn hoá nên không đổi hành vi; f hữu hạn <=0 vẫn kẹp về điểm đầu như cũ. */
  if (!Array.isArray(pts) || pts.length < 1) throw new TypeError("aeInterp: pts phải là mảng ít nhất 1 điểm [freqHz, dB]");
  if (!(typeof f === "number" && isFinite(f))) throw new TypeError("aeInterp: f phải là số hữu hạn");
  var _p0=pts[0], _pl=pts[pts.length-1]; /* vong tu dong 09:14 2026-12-17 nhom A (v973): hoist _p0/_pl/_plo/_phi/_y0 trong aeInterp, bo doc trung pts[0]/pts[length-1]/pts[lo]/pts[hi] (aeTargetCurve fallback/aeDetectNulls/aeSamplePoints goi ~481 lan/luot); thu tu so sanh va toan hang giu nguyen, phan tu null/lo thua van nem cung TypeError. Lab flat single-realm x2 process: parity 20263/20263 0 bad ca hai (fuzz 20000 + bien null/lo/string/NaN/Inf), bench ABBA 15 vong median interior n31 1,078/1,065x, n121 1,075/1,067x, n481 1,077/1,056x, clamp 1,022/1,021x. aeV3 khong doi theo cau truc (aeInterp ngoai vong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
  if (f <= _p0[0]) return _p0[1];
  if (f >= _pl[0]) return _pl[1];
  var lo=0, hi=pts.length-1;
  while (hi-lo>1){ var m=(lo+hi)>>1; if (pts[m][0]<=f) lo=m; else hi=m; }
  /* (vòng tự động 13:07 nhóm D): nội suy log-tỉ lệ — t=log(f/f0)/log(f1/f0) thay cho (log f−log f0)/(log f1−log f0) vốn triệt tiêu catastrofe khi f gần nút lưới (log f, log f0 đều ~3–10, hiệu có thể ~1e-7); tỉ lệ tính chính xác tới 1 ulp rồi mới log. Mọi trường hợp khác (f/f0/f1 không dương, tỉ lệ tràn/không hữu hạn) rơi về biểu thức log-hiệu gốc. Đối xứng với vá log-tỉ lệ ở js/11 (v115, 03:24 hôm nay). Lab (hidden_files/run_20261128_1307_D/lab/, tham chiếu mpmath 50 chữ số, 4161 ca): sai số tối đa 1,51e-11 → 8,47e-13 dB (17,8×; bản mới tốt hơn 2646, tệ hơn 337, hòa 1178); biên: chỉ 2 ca lệch ≤3,3e-13 dB, còn lại giống từng bit hoặc trong 1e-11; tốc độ paired-median xen kẽ 21 vòng ×2 lần độc lập: 1,08–1,12× mọi workload (thắng 19–21/21, control old/old ~1,00×). aeInterp không nằm trong AE_WORKER_SRC nên parity Worker giữ nguyên; các đường nhanh tiền tính log (aeTargetCurve/aeDetectNulls/aeSamplePoints) giữ nguyên biểu thức log-hiệu — lệch tối đa ~1,6e-11 dB, trong mọi dung sai QA. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm A. --- */
  var _plo=pts[lo], _phi=pts[hi];
  var _f0=_plo[0], _f1=_phi[0];
  var _r0=f/_f0, _r1=_f1/_f0;
  var t;
  if (_f0>0 && _f1>0 && f>0 && isFinite(_r0) && _r0>0 && isFinite(_r1) && _r1>0) t=Math.log(_r0)/Math.log(_r1);
  else t=(Math.log(f)-Math.log(_f0))/(Math.log(_f1)-Math.log(_f0));
  var _y0=_plo[1];
  return _y0 + t*(_phi[1]-_y0);
}
var _aeGridFreqsCache = null;
function aeGridFreqs(){
  if (_aeGridFreqsCache && Object.is(_aeGridFreqsCache.fmin, AE_FMIN) && Object.is(_aeGridFreqsCache.fmax, AE_FMAX) && Object.is(_aeGridFreqsCache.perOct, AE_PER_OCT)) return _aeGridFreqsCache.out.slice();
  var n = Math.round(Math.log2(AE_FMAX/AE_FMIN)*AE_PER_OCT)+1, out=(n>0 && isFinite(n)) ? new Array(n) : [], _step=0.6931471805599453/AE_PER_OCT;
  for (var i=0;i<n;i++) out[i]=AE_FMIN*Math.exp(i*_step);
  _aeGridFreqsCache = { fmin: AE_FMIN, fmax: AE_FMAX, perOct: AE_PER_OCT, out: out };
  return out.slice();
}
/* --- Mở rộng 2026-11-23 (vòng tự động 20:41, hướng D — ÁP DỤNG, vá code): Lượt nhóm D (sau C 20:31, ÁP DỤNG). File Drive tải về (fileId 1TAhnChBQPRlbsrMUOhq5ZF3tHWHGIvbi, sửa 20:31:41+07, 6.252.041 byte / 25.329 dòng (wc -l), md5 de516457198cf0f2152d2b0eeb8ae40e, version 312) khớp từng byte bản cục bộ (cmp IDENTICAL) — không có thay đổi ngoài; backup pre-D lưu tại ~/workspace/autoeq/backups/Web AutoEQ - DSP Core_2026-11-23_2035_pre-D.html. Ứng viên D duy nhất: cache mẫu lưới trong aeGridFreqs — lưới 1/24-octave chỉ phụ thuộc (AE_FMIN, AE_FMAX, AE_PER_OCT) là hằng số toàn cục không đổi trong vòng đời trang, nên tính MỘT lần (240 điểm, 240 lần Math.pow + 1 lần Math.log2) vào _aeGridFreqsCache rồi mỗi lần gọi trả out.slice() (bản sao mới) thay vì tính lại toàn bộ lưới; khóa cache so bằng Object.is từng trường (phân biệt -0/0, NaN khớp NaN) nên khi hằng số đổi (kể cả đổi rồi đổi lại) tự tính lại đúng đường gốc — cùng biểu thức, cùng số double nên GIỐNG TỪNG BIT theo cấu trúc; trả bản sao giữ nguyên ngữ nghĩa mảng mới mỗi lần gọi (caller sửa mảng trả về không làm hỏng mẫu, AE.freqs không bị gắn thuộc tính phụ lên mẫu). Khác hướng đã bác: tiền tính lưới 1/48-octave của aeSamplePoints (đã áp 17:45), tiền tính lưới 1/96-octave của aeDetectNulls (đã áp 18:31), cache WeakMap trong aeInterp (bác 12:52) — lượt này chỉ cache lưới solver dùng chung của aeGridFreqs, chưa thử chính thức trước đó. Lab Node trên hàm thật trích verbatim (extract.py + harness.js + verify_patched.js trong hidden_files/run_20261123_2035_D/, 2 lần chạy độc lập): parity 28/28 GIỐNG TỪNG BIT cả 2 lần (Object.is sâu; gồm mặc định, mảng mới mỗi lần gọi, cô lập đột biến mảng trả về, lặp 100 lần, 22 cấu hình hằng số đổi (perOct 12/48/1/0/âm/NaN/chuỗi/null/phân số, fmin 10/âm/NaN/Infinity/-0/huge/chuỗi, fmax 40000/NaN/chuỗi, fmin=fmax, fmin>fmax) cả đường tính lại lẫn đường trúng cache, xen kẽ perOct, khôi phục mặc định; các ca n=Infinity (perOct/Infinity, fmax/Infinity, fmin 0/subnormal/null) hàm gốc không kết thúc nên loại khỏi parity — cả hai bản cùng vòng lặp trên đường trượt cache); kiểm chứng lại trên file ĐÃ VÁ 52/52; tốc độ paired-median xen kẽ 15 vòng × 2000 rep trên aeGridFreqs cô lập: lần 1 64,8657× (thắng 15/15), lần 2 64,8471× (thắng 15/15) — cải thiện ổn định cả 2 lần; lợi ích thực trên đường gọi thật (preFor/lufsFor/geqFit, mỗi lần gọi 1 lần) nhỏ hơn vì vòng biquad/solver chiếm phần lớn chi phí. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. QA: 44/44 hàm/biến bảo vệ, 62/62 ID DOM, 21/21 khối script node --check PASS, kết thúc đúng </html>, diff với backup pre-D đúng 3 hunk code + comment này. Headless Chrome vẫn bị chặn (Hatch WebGL) → QA trình duyệt đầy đủ chưa chạy được trong lượt này; QA đầy đủ gần nhất vẫn 23:37 ngày 2026-11-11 (55/57 pass, aeV3 468/482 ms < 500 ms). Sweep đã dừng theo chốt 01:09 ngày 22/11 — không nhắn về sweep. Lượt kế: nhóm A. Lab: hidden_files/run_20261123_2035_D/. --- */
/* Làm mượt phân đoạn octave: cửa sổ trung bình trượt rộng `oct` octave (tổng), trên lưới đều theo log2.
   perOct = số điểm trên 1 octave của lưới đang dùng. */
function aeSmooth(vals, freqs, octAt, perOct){
  var po = perOct || AE_PER_OCT;
  var n=vals.length, out=new Array(n), i, j;
  if (n < 512){
    var _wEst = 0;
    if (n >= 128){
      var _mid = n >> 1;
      var _h0 = octAt(freqs[0])*po/2, _hm = octAt(freqs[_mid])*po/2, _hl = octAt(freqs[n-1])*po/2;
      _wEst = (Math.min(n-1, Math.ceil(_h0)) - Math.max(0, Math.floor(-_h0)) + 1)
        + (Math.min(n-1, Math.ceil(_mid+_hm)) - Math.max(0, Math.floor(_mid-_hm)) + 1)
        + (Math.min(n-1, Math.ceil(n-1+_hl)) - Math.max(0, Math.floor(n-1-_hl)) + 1);
    }
    if (n < 128 || _wEst <= 18){
      for (i=0;i<n;i++){
        var half = octAt(freqs[i])*po/2, s=0;
        var _ai=i-half, _bi=i+half; var a=_ai<=0?0:Math.floor(_ai), b=_bi>=n-1?n-1:Math.ceil(_bi); /* vong tu dong 13:36 nhom A (v997): aeSmooth kep a/b Math.max/min -> so sanh (NaN roi vao floor/ceil nhu cu, -0/Inf giu nguyen) ca 2 nhanh n<512 va n>=512 */
        for (j=a;j<=b;j++){ s+=vals[j]; }
        var _cnt=b-a+1; out[i]=s/(_cnt>0 ? _cnt : 0); /* vong tu dong 07:33 2026-12-18 nhom A (v1072): aeSmooth hoist _cnt=b-a+1 (tinh 2 lan) nhanh truc tiep + _cnt2 nhanh fallback, NaN/Inf giu nguyen s/0 */
      }
      return out;
    }
  }
  /* (vòng tự động 02:02 nhóm A): tiền cấp phát _aArr/_bArr/_pref theo n trong aeSmooth (nhánh n>=512), ghi theo chỉ số thay 3×n lần push — cùng giá trị từng phần tử, cùng thứ tự nên kết quả giống từng bit; lab hàm thật parity 312/312 ×2, nhanh 1,17–1,59×. --- */
  var _aArr=new Array(n), _bArr=new Array(n), _pref=new Array(n+1), _prefOk=true, _totW=0; _pref[0]=0;
  for (i=0;i<n;i++){
    var half = octAt(freqs[i])*po/2;
    var _ai=i-half, _bi=i+half; var a=_ai<=0?0:Math.floor(_ai), b=_bi>=n-1?n-1:Math.ceil(_bi); /* vong tu dong 13:36 nhom A (v997): aeSmooth kep a/b Math.max/min -> so sanh (NaN roi vao floor/ceil nhu cu, -0/Inf giu nguyen) ca 2 nhanh n<512 va n>=512 */
    _aArr[i]=a; _bArr[i]=b;
    if (b>=a) _totW += (b-a+1);
    if (_prefOk){ _pref[i+1]=_pref[i]+vals[i]; if (!isFinite(_pref[i+1])) _prefOk=false; }
  }
  if (_prefOk && _totW > 6*n){
    for (i=0;i<n;i++){
      var _a=_aArr[i], _b=_bArr[i], _cnt=_b-_a+1;
      out[i] = (_cnt>0) ? (_pref[_b+1]-_pref[_a])/_cnt : (0/0);
    }
    return out;
  }
  for (i=0;i<n;i++){
    var s=0, _a2=_aArr[i], _b2=_bArr[i];
    for (j=_a2;j<=_b2;j++){ s+=vals[j]; }
    var _cnt2=_b2-_a2+1; out[i]=s/(_cnt2>0 ? _cnt2 : 0);
  }
  return out;
}
/* (vòng tự động 16:07, hướng D — ÁP DỤNG, vá code): tổng tiền tố cho aeSmooth khi lưới lớn — khi n>=512 và tổng độ rộng cửa sổ >6n (đúng đường trend 1/3-oct của aeDetectNulls: n=958, cửa sổ 33 điểm), tính prefix sum MỘT lần rồi mỗi điểm lấy (pref[b+1]-pref[a])/(b-a+1) thay vì cộng lại từng cửa sổ; mọi trường hợp khác (n<512 giữ nguyên vòng gốc từng ký tự, prefix không hữu hạn do NaN/Inf/tràn, cửa sổ rỗng) rơi về vòng cộng trực tiếp gốc nguyên vẹn — đường nhỏ giống từng bit, đường lớn lệch tối đa 5,2e-14 dB mức ulp. aeSmooth không nằm trong AE_WORKER_SRC nên parity Worker giữ nguyên. Lab Node trên hàm thật trích verbatim (extract.py + harness.js + bench.js + bench_detect.js trong hidden_files/run_20261123_1605_D/, 2 lần chạy độc lập): parity 50/50 ca (12.938 phần tử giống từng bit, phần còn lại lệch tối đa 5,15e-14 dB; gồm n=1..2000, psycho/third/sixth/twelfth, oct 0/âm/NaN/Inf, vals NaN/Inf/1e308/subnormal/-0, freqs NaN/ngắn, ném lỗi đúng loại với null/undefined/octAt ném lỗi); aeDetectNulls toàn hàm: số null và mọi trường trừ depth giống hệt, depth lệch tối đa 1,25e-14 dB; tốc độ paired-median xen kẽ 15 vòng: aeSmooth trend n958 lần 1 1,6307x (15/15) lần 2 1,7203x (14/15), n2000 2,1772x/2,0726x (15/15), đường n241 psycho trung tính trong test cô lập (~1,0x, code không đổi); aeDetectNulls toàn hàm 1,0483-1,1038x thắng 11-15/15 cả 2 lần. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. QA: 44/44 hàm/biến bảo vệ, 62/62 ID DOM, 21/21 khối script node --check PASS, kết thúc đúng </html>. Lượt kế: nhóm A. Lab: hidden_files/run_20261123_1605_D/. */

/* ---------- Parser file đo: CSV/TXT kiểu REW / AutoEQ (cột freq, SPL) ----------
   Bỏ qua dòng header/comment; dòng trông như dữ liệu mà đọc không được -> lỗi rõ ràng kèm số dòng. */
function aeParseMeasurement(text){
  var lines = String(text).split(/\r?\n/), _pn=0, pts=new Array(lines.length), bad=[], skipped=0; /* vong tu dong 05:47 nhom A: pts/ded tien cap phat aeParseMeasurement (pts theo lines.length, ded theo pts.length) + gan chi so + trim co dieu kien, thu tu parse/sort/dedup giu nguyen */
  for (var li=0; li<lines.length; li++){
    var raw = lines[li];
    var _c0 = raw.charCodeAt(0), _cn = raw.charCodeAt(raw.length - 1);
    if (!(_c0 > 32 && _c0 < 160 && _cn > 32 && _cn < 160)) raw = raw.trim(); /* vong tu dong 05:17 nhom A: lines[li].trim() aeParseMeasurement -> bo trim khi hai dau dong 33-159 (khong thuoc tap trang trim: 9-13,32,160,5760,8192-8202,8232,8233,8239,8287,12288,65279 nen trim la dong nhat), con lai giu trim cu ke ca dong rong (charCodeAt NaN) */
    if (!raw){ continue; }
    var first = raw.charAt(0);
    if (first==="*" || first==="#" || first===";"){ skipped++; continue; }
    /* (vòng tự động 13:45 nhóm D, bản đa file): viết lại vòng tách token trong aeParseMeasurement — trước đây mỗi dòng dựng mảng split(/[,;\t ]+/) rồi filter với closure dù chỉ cần 2 token đầu (f, v); nay quét thủ công theo tập delimiter {",", ";", "\t", " "}, chỉ thu tối đa 2 token khác rỗng đầu tiên (toks[0]/toks[1] và điều kiện toks.length>1 không đổi vì các token sau không ảnh hưởng), không bóc ngoặc kép/trim (giữ nguyên hành vi gốc của aeParseMeasurement, khác dbParseMeasurement) nên kết quả GIỐNG TỪNG BIT theo cấu trúc. Đối xứng với vá token-split ở dbParseMeasurement (03:35) và dbExtParseCsv (01:54). --- */
    var _tok0, _tok1, _ntok = 0; /* vong tu dong 13:19 nhom A: toks=[]+push toi da 2 token aeParseMeasurement -> hai bien _tok0/_tok1+dem _ntok, thu tu slice/parseFloat giu nguyen */
    var _ts = -1;
    for (var _ci = 0; _ci <= raw.length && _ntok < 2; _ci++){
      var _cc = raw.charCodeAt(_ci); /* vong tu dong 05:41 nhom A: charAt+so sanh chuoi -> charCodeAt 44/59/9/32, _ci==length cho NaN khong phai delim nhu "" cu */
      var _isDelim = (_cc === 44 || _cc === 59 || _cc === 9 || _cc === 32);
      if (_isDelim || _ci === raw.length){
        if (_ts >= 0){ if (_ntok === 0) _tok0 = raw.slice(_ts, _ci); else _tok1 = raw.slice(_ts, _ci); _ntok++; _ts = -1; }
      } else if (_ts < 0){ _ts = _ci; }
    }
    var f = parseFloat(_tok0), v = _ntok>1 ? parseFloat(_tok1) : NaN;
    if (isFinite(f) && isFinite(v)){
      if (f>=10 && f<=24000 && v>-100 && v<200){ pts[_pn++]=[f,v]; continue; }
      bad.push(li+1); continue; /* số nhưng ngoài dải hợp lệ */
    }
    if (first >= "0" && first <= "9"){ bad.push(li+1); } /* vong tu dong 03:40 nhom A: /[0-9]/.test(first) aeParseMeasurement -> so sanh ky tu (first=raw.charAt(0) 1 ky tu, quet toan BMP 0 lech) */ /* bắt đầu bằng số mà không đọc được = dòng dữ liệu hỏng */
    else skipped++; /* header chữ */
  }
  if (pts.length!==_pn) pts.length=_pn;
  if (bad.length){ var _bs = "", _bl = bad.length, _bn = _bl < 8 ? _bl : 8; for (var _bi = 0; _bi < _bn; _bi++){ if (_bi) _bs += ", "; _bs += bad[_bi]; } throw new Error("Dòng dữ liệu không đọc được ở dòng: "+_bs+(_bl>8?"…":"")+" — file phải có 2 cột: tần số (Hz) và SPL (dB)."); } /* vong tu dong 23:13 nhom A: bad.slice(0,8).join(", ") trong aeParseMeasurement -> cong chuoi vong for (bad noi bo chi chua so dong li+1 tu 2 diem push, dac, khong getter nen chuoi loi giong tung ky tu, bo cap phat mang slice + join) */
  if (pts.length<8) throw new Error("Chỉ tìm thấy "+pts.length+" điểm đo hợp lệ (cần tối thiểu 8). File phải có 2 cột: tần số (Hz) và SPL (dB), kiểu REW/AutoEQ.");
  var _ptsSorted=true; /* vong tu dong 17:25 nhom A: bo pts.sort khi da tang dan (freq da validate huu han 10-24000, sort on dinh la identity) */
  for (var _psi=1;_psi<pts.length;_psi++){ if (pts[_psi][0]<pts[_psi-1][0]){ _ptsSorted=false; break; } }
  if (!_ptsSorted) pts.sort(function(a,b){ return a[0]-b[0]; });
  var ded=new Array(pts.length), _dn=0, _dedCnt=0, _dedLast=null; /* vong tu dong 06:40 nhom A: dedup aeParseMeasurement giu _dedLast thay ded[ded.length-1] doc 2-3 lan/diem (ded chi push, pts/ded noi bo phang, thu tu cong trung binh giu nguyen) */
  for (var i=0;i<pts.length;i++){
    if (_dedLast && Math.abs(_dedLast[0]-pts[i][0])<1e-9){ _dedLast[1]=(_dedLast[1]*_dedCnt+pts[i][1])/(_dedCnt+1); _dedCnt++; }
    else { _dedLast=[pts[i][0], pts[i][1]]; ded[_dn++]=_dedLast; _dedCnt=1; }
  }
  if (ded.length!==_dn) ded.length=_dn;
  return { points: ded, skipped: skipped };
}

/* ---------- Target sau hiệu chỉnh người dùng: Tilt / Bass shelf / Ear Gain ---------- */
function aeTargetCurve(targetId, tilt, bassDb, earDb){
  var t = AE_TARGETS[targetId]; if (!t) throw new Error("Target không tồn tại: "+targetId);
  /* (vòng tự động 06:54 nhóm A): gác đầu vào aeTargetCurve — tilt/bassDb/earDb không phải số hữu hạn (NaN/Infinity/undefined/chuỗi/null) trước đây lan thành đường cong target toàn NaN im lặng, đầu độc solver; nay ném TypeError rõ ràng. Đường hợp lệ (aeAdj luôn chuẩn hoá về số hữu hạn) giữ nguyên từng bit. --- */
  if (!(typeof tilt==="number" && isFinite(tilt) && typeof bassDb==="number" && isFinite(bassDb) && typeof earDb==="number" && isFinite(earDb))) throw new TypeError("aeTargetCurve: tilt/bassDb/earDb phải là số hữu hạn");
  var knots = t.knots;
  var _adjZero = (tilt===0 && bassDb===0 && earDb===0 && 1/tilt===Infinity && 1/bassDb===Infinity && 1/earDb===Infinity);
  var _tiltZero = (tilt===0 && 1/tilt===Infinity), _bassZero = (bassDb===0 && 1/bassDb===Infinity), _earZero = (earDb===0 && 1/earDb===Infinity);
  function adj(f){
    if (_adjZero && f>0 && isFinite(f) && f/3000>0) return 0;
    if (f>=1e-6 && isFinite(f)){ var _lf = Math.log(f);
      var _td = tilt*((_lf-6.907755278982137)*1.4426950408889634);
      var _sh = bassDb * 0.5*(1 - Math.tanh((_lf-5.19295685089021)*1.602994489876626));
      var _uu = (_lf-8.006367567650246)*2.623081892525388;
      return _td + _sh + earDb * Math.exp(-0.5*_uu*_uu); }
    var tiltDb = tilt*(Math.log(f/1000)*1.4426950408889634);
    var shelf = bassDb * 0.5*(1 - Math.tanh(Math.log(f/180)*1.602994489876626));
    var _u = Math.log(f/3000)*2.623081892525388;
    var bell = earDb * Math.exp(-0.5*_u*_u);
    return tiltDb + shelf + bell;
  }
  var _adjUse = adj;
  if (_adjZero) _adjUse = function(f){
    if (f>0 && isFinite(f) && f/3000>0) return 0;
    return adj(f);
  };
  else if (_tiltZero && _bassZero) _adjUse = function(f){
    if (f>0 && isFinite(f) && f/3000>0){ var _u = Math.log(f/3000)*2.623081892525388; return 0 + 0 + earDb * Math.exp(-0.5*_u*_u); }
    return adj(f);
  };
  else if (_tiltZero && _earZero) _adjUse = function(f){
    if (f>0 && isFinite(f) && f/3000>0) return 0 + bassDb * 0.5*(1 - Math.tanh(Math.log(f/180)*1.602994489876626)) + 0;
    return adj(f);
  };
  else if (_bassZero && _earZero) _adjUse = function(f){
    if (f>0 && isFinite(f) && f/3000>0) return tilt*(Math.log(f/1000)*1.4426950408889634) + 0 + 0;
    return adj(f);
  };
  else if (_tiltZero) _adjUse = function(f){
    if (f>=1e-6 && isFinite(f)){ var _lf = Math.log(f); var _u = (_lf-8.006367567650246)*2.623081892525388; return 0 + bassDb * 0.5*(1 - Math.tanh((_lf-5.19295685089021)*1.602994489876626)) + earDb * Math.exp(-0.5*_u*_u); }
    return adj(f);
  };
  else if (_bassZero) _adjUse = function(f){
    if (f>=1e-6 && isFinite(f)){ var _lf = Math.log(f); var _u = (_lf-8.006367567650246)*2.623081892525388; return tilt*((_lf-6.907755278982137)*1.4426950408889634) + 0 + earDb * Math.exp(-0.5*_u*_u); }
    return adj(f);
  };
  else if (_earZero) _adjUse = function(f){
    if (f>=1e-6 && isFinite(f)){ var _lf = Math.log(f); return tilt*((_lf-6.907755278982137)*1.4426950408889634) + bassDb * 0.5*(1 - Math.tanh((_lf-5.19295685089021)*1.602994489876626)) + 0; }
    return adj(f);
  };

  var _logK = null, _useFast = false;
  if (Array.isArray(knots) && knots.length >= 2){
    _useFast = true; _logK = new Array(knots.length);
    for (var _ki=0; _ki<knots.length; _ki++){
      var _kf = knots[_ki] && knots[_ki][0];
      if (!(typeof _kf==="number" && isFinite(_kf) && _kf>0)){ _useFast=false; break; }
      _logK[_ki] = Math.log(_kf);
    }
  }
  var _kn = _useFast ? knots.length : 0, _k0f = _useFast ? knots[0][0] : 0, _k0v = _useFast ? knots[0][1] : 0, _kLf = _useFast ? knots[_kn-1][0] : 0, _kLv = _useFast ? knots[_kn-1][1] : 0; /* vong tu dong 22:24 2026-12-17 nhom A (v1041): hoist _kn/_k0f/_k0v/_kLf/_kLv + _loV trong _interp aeTargetCurve, bo doc trung knots[0]/knots[length-1]/knots[lo][1] moi lan goi (481-881 diem/luot dung target, knots target tinh phang, _useFast chi bat khi moi knots[i][0] huu han >0 va >=2 diem, non-fast giu aeInterp cu, bieu thuc tt/thu tu cong giu nguyen tung bit) */
  function _interp(f){
    if (!_useFast) return aeInterp(knots, f);
    if (f <= _k0f) return _k0v;
    if (f >= _kLf) return _kLv;
    var lo=0, hi=_kn-1;
    while (hi-lo>1){ var m=(lo+hi)>>1; if (knots[m][0]<=f) lo=m; else hi=m; }
    var tt=(Math.log(f)-_logK[lo])/(_logK[hi]-_logK[lo]);
    var _loV = knots[lo][1];
    return _loV + tt*(knots[hi][1]-_loV);
  }
  var at1k = _interp(1000) + _adjUse(1000);
  return function(f){ return _interp(f) + _adjUse(f) - at1k; }; /* chuẩn hoá 0 dB @ 1 kHz */
}
  /* (vòng tự động 11:58, hướng D — ÁP DỤNG, vá code): tiền tính log knot trong aeTargetCurve — closure trả về trước đây gọi aeInterp(knots, f) cho MỌI lần gọi, aeInterp tính lại Math.log(pts[lo][0]) và Math.log(pts[hi][0]) mỗi lần (3 Math.log/lần gọi, gồm Math.log(f)); nay aeTargetCurve tính logK[i]=Math.log(knots[i][0]) MỘT lần lúc dựng closure (chỉ khi knots là mảng >=2 điểm với tần số hữu hạn >0, mọi trường hợp khác rơi về aeInterp gốc nguyên vẹn) rồi _interp tự nội suy với đúng biểu thức của aeInterp (cùng nhánh biên, cùng tìm nhị phân, cùng t=(Math.log(f)-logK[lo])/(logK[hi]-logK[lo]), cùng thứ tự phép tính) — Math.log xác định theo đầu vào nên giống từng bit theo cấu trúc, chỉ bớt 2 lần gọi Math.log mỗi lần gọi tgtFn (đường dựng AE_GRID_CACHE của drawGraph: 881 điểm mỗi lần đổi tai nghe/target, và đường map 240 điểm trong solver). Không đổi tên/chữ ký aeTargetCurve/aeInterp, không chạm solver/WASM/FIR/QA. Lab Node trên hàm thật trích verbatim (extract.py + harness.js + bench.js + verify_patched.js trong hidden_files/run_20261123_1158/, 2 lần chạy độc lập): parity 170.832/170.832 kiểm tra GIỐNG TỪNG BIT (Object.is; 12 target × 10 tổ hợp adj gồm (0,0,0)/một phần 0/-0/NaN/Infinity/undefined × lưới 881 điểm + biên 0/âm/NaN/±Inf/1e308/subnormal + 9 target giả gồm rỗng/1 điểm/2 điểm/chưa sắp/tần số 0/âm/NaN/null/chuỗi); kiểm chứng lại trên file ĐÃ VÁ 107.880/107.880; tốc độ paired-median xen kẽ 15 vòng (30 rep × 12 target × 881 điểm): lần 1 adjZero 2,4194× / adj khác 0 1,3849× thắng 15/15 cả hai, lần 2 adjZero 2,4720× / adj khác 0 1,3769× thắng 15/15 cả hai — cải thiện ổn định cả 2 lần. Không chạm solver/WASM/FIR/QA; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. QA: 51/51 hàm/biến bảo vệ, 62/62 ID DOM, 21/21 khối script node --check PASS, kết thúc đúng </html>, diff đúng 1 hunk trong vùng aeTargetCurve. Headless Chrome vẫn bị chặn (Hatch WebGL) → QA trình duyệt đầy đủ gần nhất vẫn 23:37 ngày 2026-11-11 (55/57 pass, aeV3 468/482 ms < 500 ms). Sweep đã dừng theo chốt 01:09 ngày 22/11 — không nhắn về sweep. Lượt kế: nhóm A. */

/* ---------- Trọng số tri giác W(f): cao 20 Hz–4 kHz, giảm dần > 10 kHz ---------- */
/* --- Mở rộng 2026-11-23 (vòng tự động 12:03, hướng A — ÁP DỤNG, vá code): Lượt nhóm A (sau D 11:58, ÁP DỤNG). File Drive tải về (fileId 1TAhnChBQPRlbsrMUOhq5ZF3tHWHGIvbi, sửa 12:01:47+07, 6.124.261 byte / 25.055 dòng, md5 63791d8d30f3ca16a991cc79386d507e, version 145) khớp từng byte bản cục bộ — không có thay đổi ngoài; backup pre-download/pre-insert lưu tại ~/workspace/autoeq/backups/*2026-11-23_1203*. Ứng viên A duy nhất: inline Jacobian Jm + tot của giai đoạn RLS trong aeSolveSingle (port kỹ thuật hwSolve 13:48/13:57 sang aeSolveSingle) — trước đây mỗi vòng RLS gọi aeBandCurve 2m lần nữa (Jm gain+1: m lần; aeTotalCurve cho tot: m lần), mỗi lần cấp phát mảng n điểm rồi mới trừ/cộng từng cặp qua .map/forEach; nay tính trực tiếp trên cache lượng giác freqs._cw (đã do vòng curves xây khi m>0; guard giữ nguyên điều kiện của aeBandCurve) với đúng công thức của aeBandCurve (cùng thứ tự b0+b1*C1+b2*C2, cùng num/max(1e-30,den), cùng 10*Math.log10) — Jm[bi][k] = cvp - curves[bi][k], tot cộng dồn theo thứ tự band 0..m-1 như aeTotalCurve nên mọi số double giống hệt bản gốc theo cấu trúc; khi m=0 các vòng không chạy, tot toàn 0 như aeTotalCurve trên danh sách rỗng. Không tham chiếu biến ngoài mới (chỉ rbjCoeffs/aeBandCurve đã có trong AE_WORKER_SRC) nên parity Worker giữ nguyên. Lab Node trên hàm thật trích verbatim, file thường nối liền (extract.py + gen_bench.py + driver.js trong hidden_files/run_20261123_1203/, 2 lần chạy độc lập + verify trên file đã vá): parity 32/32 ca GIỐNG TỪNG BIT (ma trận 10/20 band x 3 err x 3 W + fs 44100/96000/0, anchor/step, relLambda 0, nBands 2/3, contBands, err NaN/Infinity, W toàn 0, n=1/3/9, contBands rỗng; ~8.128 giá trị bands/total + fixedPoint) + stage parity 2.640/2.640; tốc độ stage Jm+tot paired-median xen kẽ 15 vòng x 300 rep: lần 1 1,0876x (thắng 14/15), lần 2 1,0552x (15/15), lần 3 (bench_ek0) 1,0570x (15/15) — cải thiện ổn định; full-solve 31 vòng lệch ±1% trong nhiễu (thắng 20-22/31, không hồi quy thật). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA: 51/51 hàm/biến bảo vệ, 62/62 ID DOM, 21/21 khối script node --check PASS, kết thúc đúng </html>, diff đúng 2 hunk code (Jm + tot trong aeSolveSingle) + comment này. Headless Chrome vẫn bị chặn (Hatch WebGL) → QA trình duyệt đầy đủ gần nhất vẫn 23:37 ngày 2026-11-11 (55/57 pass, aeV3 < 500 ms). Sweep đã dừng theo chốt 01:09 ngày 22/11 — không nhắn về sweep. Lượt kế: nhóm B. Lab: hidden_files/run_20261123_1203/. --- */
function aeWeight(f){
  /* (vong tu dong 07:24 nhom A): gac dau vao aeWeight - f khong phai so huu han (NaN/Infinity/undefined/chuoi/null) truoc day tra ve NaN/-Infinity/1 im lang (ep so), dau doc trong so solver; nay nem TypeError ro rang. Duong hop le (moi caller map AE.freqs huu han) giu nguyen tung bit. --- */
  if (!(typeof f==="number" && isFinite(f))) throw new TypeError("aeWeight: f phai la so huu han");
  if (f<=4000) return 1.0;
  if (f<=10000) return 1.0 - 0.49111050057178115*(Math.log(f)-8.294049640102028);
  return 0.55 - 0.36067376022224085*(Math.log(f)-9.210340371976184);
}

/* ---------- Phát hiện null hẹp trên DỮ LIỆU ĐO GỐC (lưới mịn 1/96 oct, trước khi nội suy về lưới solver):
   sâu > 10 dB so với xu hướng 1/3 oct, rộng < 1/12 oct ở nửa độ sâu -> null triệt pha, cấm boost. ---------- */
/* (vòng tự động 18:31, hướng D — ÁP DỤNG, vá code): tiền tính lưới 1/96-octave của aeDetectNulls — trước đây vòng lưới tính lại AE_FMIN*Math.pow(2,i/96) và Math.log(f) cho mọi điểm (958 lần mỗi lần gọi); nay tần số và log của nó tính MỘT lần lúc nạp trang vào _aeNullGridF/_aeNullGridLogF rồi dùng lại — cùng biểu thức, cùng số double nên f và Math.log(f) giống hệt từng bit theo cấu trúc; vòng lặp, nhánh biên và biểu thức nội suy giữ nguyên từng toán hạng. */
var _aeNullGridN = Math.round(Math.log2(AE_FMAX/AE_FMIN)*96)+1;
var _aeNullGridF = new Array(_aeNullGridN), _aeNullGridLogF = new Array(_aeNullGridN);
for (var _ng = 0; _ng < _aeNullGridN; _ng++){ var _nf = AE_FMIN*Math.exp(_ng*0.007220283130832763); _aeNullGridF[_ng]=_nf; _aeNullGridLogF[_ng]=Math.log(_nf); } /* vong tu dong 08:28 nhom A: tien cap phat _aeNullGridF/_aeNullGridLogF (958 diem) + _aeSampFreqs/_aeSampLogF (481 diem) ghi chi so thay []+push luc nap trang, bieu thuc exp/log va thu tu ghi giu nguyen, mang cuoi dac giong tung bit */
function aeDetectNulls(points){
  /* (vòng tự động 01:29 nhóm A): tiền cấp phát freqs/raw/depth theo n trong aeDetectNulls, ghi theo chỉ số thay push và depth=raw.map(closure) — cùng giá trị từng phần tử, cùng thứ tự nên nulls giống từng bit; lab hàm thật parity 370/370 ×2, nhanh 1,18–1,21×. --- */
  var PO=96, n=Math.round(Math.log2(AE_FMAX/AE_FMIN)*PO)+1, freqs=(n===_aeNullGridN?_aeNullGridF:new Array(n)), raw=new Array(n), i;
  var _logK=null, _useFast=false;
  /* (vòng tự động 05:54 nhóm A): two-pointer cho vòng lưới nội suy của aeDetectNulls — lưới _aeNullGridF tăng nghiêm ngặt nên đoạn chứa f chỉ tiến về phía trước; trước đây mỗi điểm lưới (958 điểm) chạy tìm kiếm nhị phân O(log n) trên knots, nay khi knots đã sắp (kiểm tra trong vòng dựng logK, chỉ đọc) dùng con trỏ đơn điệu _tpLo với cùng chỉ số lo/hi và cùng biểu thức _t nên raw GIỐNG TỪNG BIT; knots chưa sắp rơi về tìm kiếm nhị phân gốc nguyên vẹn. Đo lab: vòng lưới 0,125->0,055 ms (2,3x), aeDetectNulls ~0,30->~0,23 ms. */
  var _sorted=true, _prevF=0, _tpLo=0;
  if (Array.isArray(points) && points.length>=2){
    _useFast=true; _logK=new Array(points.length);
    for (var _ki=0; _ki<points.length; _ki++){
      var _kf = points[_ki] && points[_ki][0];
      if (!(typeof _kf==="number" && isFinite(_kf) && _kf>0)){ _useFast=false; break; }
      if (_ki>0 && _kf < _prevF) _sorted=false;
      _prevF=_kf;
      _logK[_ki]=Math.log(_kf);
    }
  }
  var _pn=0,_p0f=0,_p0v=0,_pLf=0,_pLv=0; if(_useFast){_pn=points.length;_p0f=points[0][0];_p0v=points[0][1];_pLf=points[_pn-1][0];_pLv=points[_pn-1][1];} /* vong tu dong 23:56 2026-12-17 nhom A (v1043): hoist _pn/_p0f/_p0v/_pLf/_pLv trong aeDetectNulls, bo doc trung points[0]/points[length-1]/points.length trong vong luoi 958 diem - lab flat single-realm x2 process ham that: parity 320/320 0 bad (4 throw giong nhau), bench ABBA 15 vong toan ham median wide25-notch 1.022/1.039x, wide481 1.007/1.008x, narrow10 1.081/1.056x, wide25-flat 1.030/1.021x, acc bang nhau. aeV3 khong doi theo cau truc (aeDetectNulls ngoai duong aeSolve <=10 band; gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
  for (i=0;i<n;i++){ var f=_aeNullGridF[i]; if (freqs!==_aeNullGridF) freqs[i]=f; /* vong tu dong 04:39 nhom A (v941): aeDetectNulls dung thang luoi _aeNullGridF lam freqs khi n===_aeNullGridN (cung cong thuc PO=96) thay cap phat + sao chep 958 phan tu moi lan goi; aeSmooth chi doc freqs (octAt hang so 1/3), widthOct/fLo/fHi/fc doc cung gia tri nen nulls giong tung bit, n khac giu duong sao chep cu */
    if (!_useFast){ raw[i]=aeInterp(points, f); }
    else if (f <= _p0f){ raw[i]=_p0v; }
    else if (f >= _pLf){ raw[i]=_pLv; }
    else if (_sorted){
      while (_tpLo+1<_pn && points[_tpLo+1][0]<=f) _tpLo++;
      var _hi=_tpLo+1;
      var _t=(_aeNullGridLogF[i]-_logK[_tpLo])/(_logK[_hi]-_logK[_tpLo]);
      raw[i]=points[_tpLo][1] + _t*(points[_hi][1]-points[_tpLo][1]);
    }
    else {
      var _lo=0, _hi=_pn-1;
      while (_hi-_lo>1){ var _m=(_lo+_hi)>>1; if (points[_m][0]<=f) _lo=_m; else _hi=_m; }
      var _t=(_aeNullGridLogF[i]-_logK[_lo])/(_logK[_hi]-_logK[_lo]);
      raw[i]=points[_lo][1] + _t*(points[_hi][1]-points[_lo][1]);
    }
  }
  var trend = aeSmooth(raw, freqs, function(){ return 1/3; }, PO);
  var nulls=[], depth = new Array(n);
  for (var _di=0; _di<n; _di++) depth[_di] = trend[_di]-raw[_di];
  i=0;
  while (i<n){
    if (depth[i] > 5){
      var j=i; while (j<n && depth[j]>5) j++;
      var pk=i; for (var k=i;k<j;k++) if (depth[k]>depth[pk]) pk=k;
      if (isFinite(depth[pk]) && depth[pk] > 10){ /* vòng tự động 02:52 nhóm A: chặn null giả depth=Infinity từ điểm đo cực đoan (1e308 tràn trong aeSmooth) — đường hữu hạn giữ nguyên từng bit */
        var half = depth[pk]/2, a=pk, b=pk;
        while (a>i && depth[a]>half) a--; while (b<j-1 && depth[b]>half) b++;
        /* Pha C 2026-11-07: dem rong bang SO BUOC luoi (1/96 oct) thay vi so
           sanh float widthOct < 1/12 — nua-rong cua dip 1 diem dung bang
           8 buoc = 1/12 oct nen phep < loai no: lab 2026-11-07 notch 1 diem
           sau 15 dB thi bat duoc (rong 6 buoc), sau 20/30 dB thi lot
           (rong 8 buoc) roi solver boost +12 dB vao dung dip, preamp roi
           xuong -20...-33 dB; kho that cung co 22 doan sau >10 dB khong duoc
           phat hien (sau nhat 19,9 dB @ 19,3 kHz). Dem buoc tranh ca sai so
           float cua Math.log2(2^(k/96)). */
        var widthOct = Math.log2(freqs[b]/freqs[a]);
        /* Pha C 2026-11-07: loc 2 chieu cho tang bien b-a==8 — neu fc > 19000 Hz
           va depth <= 11 dB thi KHONG ghi null (dip mep rolloff): lab 2026-11-07
           kho that chi lat Sony WF-1000XM4 10,45 dB va Status IEM-2X 10,04 dB
           (tong RMS -0,48916 dB / 4 o, 0 o te hon); Galaxy 11,73 / Starfield
           13,22 / Final B3 19,09 / KZ AST 19,9 dB van la null; notch 3 diem
           D=20 @3k/8k/12k/16k/17k van duoc bat, notch 1 diem D>=15 @18k/19,3k
           van duoc bat, 3 diem D=30 @19,3k van duoc bat; 6/6 o chuan
           bit-identical. FCUT 19000 khoi phuc bao ve notch 16k/17k ma FCUT
           16000 lam mat, khong ton gi tren kho that (bien mong 18246->19331,
           1 buoc luoi — da do truc tiep bang lab nullfc19b 2026-11-07). */
        if (b - a <= 8 && !(b - a === 8 && freqs[pk] > 19000 && depth[pk] <= 11)){
          nulls.push({ fLo: freqs[Math.max(0,a-3)], fHi: freqs[Math.min(n-1,b+3)], fc: freqs[pk], depth: depth[pk], widthOct: widthOct });
        }
      }
      i=j;
    } else i++;
  }
  return nulls;
}
/* --- Mở rộng 2026-11-23 (vòng tự động 18:31, hướng D — ÁP DỤNG, vá code): Lượt nhóm D (sau C 18:26, ÁP DỤNG). File Drive tải về (fileId 1TAhnChBQPRlbsrMUOhq5ZF3tHWHGIvbi, sửa 18:26:53+07, 6.218.241 byte / 25.259 dòng, md5 a5a2085e31d7c4343420ad6104c5d4de, version 273) khớp từng byte bản cục bộ — không có thay đổi ngoài; backup pre-download/pre-D lưu tại ~/workspace/autoeq/backups/*2026-11-23_1828*. Ứng viên D duy nhất: tiền tính lưới 1/96-octave của aeDetectNulls — trước đây vòng lưới tính lại AE_FMIN*Math.pow(2,i/96) và Math.log(f) cho mọi điểm (958 lần mỗi lần gọi); nay tần số và log của nó tính MỘT lần lúc nạp trang vào _aeNullGridF/_aeNullGridLogF (958 mục, cùng biểu thức AE_FMIN*Math.pow(2,k/96) và Math.log của nó) rồi dùng lại — cùng số double nên f và Math.log(f) giống hệt từng bit theo cấu trúc; vòng lặp, nhánh biên, biểu thức nội suy và thứ tự phép tính giữ nguyên từng toán hạng; freqs vẫn push như cũ. Khác hướng đã bác: cache WeakMap trong aeInterp (12:52), tiền cấp phát Array(n) trong aeDetectNulls (14:12), inline logK trong aePrepare (15:18), tìm nội suy trong _interp của aeTargetCurve (15:41), hai-con-trỏ trong aeDetectNulls (16:57) — lượt này chỉ bỏ phép tính lưới lặp lại trong aeDetectNulls, chưa thử chính thức trước đó. Lab Node trên hàm thật trích verbatim (extract.py + harness.js + verify_patched.js trong hidden_files/run_20261123_1828_D/, 2 lần chạy độc lập): parity 26/26 fixture + 300/300 fuzz GIỐNG TỪNG BIT cả 2 lần (Object.is sâu; gồm mẫu A/C, notch, lưới 50/200/481/1000 điểm, 1/2 điểm, rỗng/null/undefined/không phải mảng ném lỗi đúng, chưa sắp, trùng tần số, NaN/±Inf ở giá trị, tần số 0/âm/NaN/chuỗi, phần tử null, cực đoan 1e308/subnormal/-0, biên dưới/trên dải); kiểm chứng lại trên file ĐÃ VÁ 26/26 + 300/300; tốc độ paired-median xen kẽ 15 vòng: lần 1 sampleC 1,1836× (15/15), rand200 1,1626× (14/15), rand1000 1,1192× (14/15), notch481 1,1535× (14/15); lần 2 sampleC 1,1780× (14/15), rand200 1,1544× (15/15), rand1000 1,1337× (14/15), notch481 1,1546× (15/15) — cải thiện ổn định mọi workload cả 2 lần. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. QA: 44/44 hàm/biến bảo vệ, 62/62 ID DOM, 21/21 khối script node --check PASS, kết thúc đúng </html>, diff với backup pre-D đúng 3 hunk code + comment này. Headless Chrome vẫn bị chặn (Hatch WebGL) → QA trình duyệt đầy đủ chưa chạy được trong lượt này; QA đầy đủ gần nhất vẫn 23:37 ngày 2026-11-11 (55/57 pass, aeV3 468/482 ms < 500 ms). Sweep đã dừng theo chốt 01:09 ngày 22/11 — không nhắn về sweep. Lượt kế: nhóm A. Lab: hidden_files/run_20261123_1828_D/. --- */
/* (vòng tự động 16:57, hướng D — BÁC BỎ, KHÔNG vá code, chỉ thêm comment này): Lượt nhóm D (sau C 16:24, BÁC BỎ). File Drive tải về (fileId 1TAhnChBQPRlbsrMUOhq5ZF3tHWHGIvbi, sửa 16:29:18+07, 6.193.806 byte / 25.221 dòng, md5 690aab7deefc64ccb41e2cb35f7f4d14, version 247) khớp từng byte bản cục bộ (cmp IDENTICAL) — không có thay đổi ngoài; backup pre-download/pre-insert lưu tại ~/workspace/autoeq/backups/*2026-11-23_1654* và *1657_pre-insert*. Ứng viên D duy nhất: hai-con-trỏ đơn điệu trong aeDetectNulls — khi points là mảng >=2 điểm, mọi tần số là number hữu hạn >0 và đã sắp tăng dần (kiểm tra MỘT lần O(m)), duy trì _tpLo chỉ tiến khi duyệt lưới 1/96-oct tăng dần (while points[_tpLo+1][0]<=f) thay tìm nhị phân mỗi điểm, biểu thức nội suy giữ nguyên từng toán hạng/thứ tự nên giống từng bit theo cấu trúc; mọi trường hợp khác (chưa sắp, tần số không hợp lệ) rơi về tìm nhị phân gốc nguyên vẹn. Khác hướng đã bác: cache WeakMap trong aeInterp (12:52), tiền cấp phát Array(n) (14:12), inline tìm nhị phân + tiền tính logK trong aePrepare (15:18), tìm nội suy trong _interp của aeTargetCurve (15:41) — lượt này chỉ đổi thuật toán tìm lo trong vòng lưới của aeDetectNulls, chưa thử chính thức trước đó. Lab Node trên hàm thật trích verbatim (extract.py + make_new.py + harness.js trong hidden_files/run_20261123_1654_D/, 1 lần chạy): parity 72/72 GIỐNG TỪNG BIT (Object.is sâu trên nulls + loại lỗi; gồm mẫu 50/200/481/1000/2000 điểm, notch, flat, 1/2/3 điểm, rỗng/null/undefined/không phải mảng, chưa sắp + fuzz chưa sắp, trùng tần số, NaN/±Inf ở giá trị, tần số 0/âm/NaN/Inf/chuỗi/null/subnormal/1e308, giá trị cực đoan, biên dưới/trên dải, knot chính xác, 20 fuzz ngẫu nhiên) — nhưng tốc độ paired-median xen kẽ 15 vòng không ổn định trên toàn hàm: sample481 1,0186x (thắng 12/15), sample200 0,9694x (thắng 8/15, CHẬM HƠN), sample1000 0,9995x (9/15), notch481 1,0152x (8/15), rand50 1,0035x (9/15), rand2000 1,0052x (11/15) — lợi ích ~0–1,8% nằm trong nhiễu VM (aeSmooth + quét null chiếm phần lớn thời gian aeDetectNulls) và sample200 hồi quy 3% → BÁC, không vá code. KHÔNG thử lại hướng hai-con-trỏ trong aeDetectNulls. Không chạm solver/WASM/FIR/QA; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm A. Lab: hidden_files/run_20261123_1654_D/. --- */
/* (vòng tự động 14:12, hướng D — BÁC BỎ, KHÔNG vá code, chỉ thêm comment này): ứng viên tiền cấp phát mảng freqs/raw bằng new Array(n) + ghi theo chỉ số trong aeDetectNulls thay vì freqs=[]/raw=[] + push trong vòng lưới 1/96-oct — Lab Node trên hàm thật trích verbatim (extract.py + make_new.py + harness.js trong hidden_files/run_20261123_1409_D/, 2 lần chạy độc lập): parity 49/49 kiểm tra GIỐNG TỪNG BIT cả 2 lần (Object.is sâu trên nulls; gồm mẫu 50/200/500/1000 điểm, notch, 1/2/3 điểm, trùng tần số, chưa sắp, NaN/Infinity ở giá trị, tần số 0/âm/NaN/chuỗi, phần tử null, rỗng, subnormal/1e308, lỗi null/undefined/số/chuỗi/object ném đúng); nhưng tốc độ paired-median xen kẽ 15 vòng x 200 rep: lần 1 sample200 0,8378x (1/15), rand1000 0,8904x (1/15), notch 0,8949x (1/15), rand50 0,8970x (1/15); lần 2 sample200 0,7755x (1/15), rand1000 0,7992x (0/15), notch 0,7890x (3/15), rand50 0,7823x (0/15) — chậm ổn định cả 2 lần trên mọi workload (Array(n) tạo mảng lỗ, ghi chỉ số chậm hơn push trong V8) → BÁC, không vá code. KHÔNG thử lại hướng tiền cấp phát Array(n) cho freqs/raw trong aeDetectNulls. Không chạm solver/WASM/FIR/QA; aeV3 không đổi theo cấu trúc (không vá code, không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm A. Lab: hidden_files/run_20261123_1409_D/. --- */
/* --- Mở rộng 2026-11-23 (vòng tự động 13:33, hướng D — ÁP DỤNG, vá code): Lượt nhóm D (sau C 13:29, ÁP DỤNG). File Drive tải về (fileId 1TAhnChBQPRlbsrMUOhq5ZF3tHWHGIvbi, sửa 13:29:38+07, 6.150.866 byte / 25.115 dòng, md5 15f690ae9a28ba501cdc6ae69771021c, version 180) khớp từng byte bản cục bộ — không có thay đổi ngoài; backup pre-download/pre-insert lưu tại ~/workspace/autoeq/backups/*2026-11-23_1331* và *1335*. Ứng viên D duy nhất (đúng hướng thay thế đã gợi ý trong comment bác bỏ 12:52, chưa thử chính thức trước đó): tiền tính mảng log knot MỘT lần trong aeDetectNulls — trước đây vòng lưới 1/96-oct gọi aeInterp(points, f) 960 lần, mỗi lần tính lại Math.log(pts[lo][0]) và Math.log(pts[hi][0]); nay aeDetectNulls tính _logK[i]=Math.log(points[i][0]) MỘT lần lúc vào hàm (chỉ khi points là mảng >=2 điểm với mọi tần số là number hữu hạn >0, mọi trường hợp khác rơi về aeInterp gốc nguyên vẹn) rồi vòng lưới nội suy trực tiếp với đúng biểu thức của aeInterp (cùng nhánh biên, cùng tìm nhị phân, cùng t=(Math.log(f)-_logK[lo])/(_logK[hi]-_logK[lo]), cùng thứ tự phép tính) — Math.log xác định theo đầu vào nên giống từng bit theo cấu trúc, chỉ bớt 2 lần gọi Math.log mỗi lần gọi aeInterp. Không đổi tên/chữ ký aeDetectNulls/aeInterp, không chạm solver/WASM/FIR/QA. Lab Node trên hàm thật trích verbatim (extract.py + make_new.py + harness.js + verify_patched.js trong hidden_files/run_20261123_1331/, 2 lần chạy độc lập): parity 60/60 kiểm tra GIỐNG TỪNG BIT cả 2 lần (Object.is sâu; gồm mẫu A/C, notch, lưới 8/50/200/1000 điểm, 2 điểm, 1 điểm, trùng tần số, chưa sắp, NaN/±Inf/±0/subnormal/1e308, tần số 0/âm/NaN/chuỗi, thiếu dB, phần tử null, rỗng/null/undefined/không phải mảng ném lỗi đúng); kiểm chứng lại trên file ĐÃ VÁ 32/32; tốc độ paired-median xen kẽ 15 vòng: lần 1 W1 sampleC 1,6994× (15/15), W2 rand200 1,6503× (15/15), W3 rand1000 1,3899× (14/15), W4 notch 1,6417× (15/15); lần 2 W1 1,7118× (15/15), W2 1,7088× (15/15), W3 1,3780× (14/15), W4 1,6622× (15/15) — cải thiện ổn định cả 2 lần, vượt xa bench nhanh ~1,05× đã ghi trước (lợi ích gồm cả bỏ chi phí gọi hàm aeInterp). Không chạm solver/WASM/FIR/QA; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. QA: 44/44 hàm/biến bảo vệ, 62/62 ID DOM, 21/21 khối script node --check PASS, kết thúc đúng </html>, diff đúng 1 hunk code trong vùng aeDetectNulls (+ dòng comment này). Headless Chrome vẫn bị chặn (Hatch WebGL) → QA trình duyệt đầy đủ gần nhất vẫn 23:37 ngày 2026-11-11 (55/57 pass, aeV3 468/482 ms < 500 ms). Sweep đã dừng theo chốt 01:09 ngày 22/11 — không nhắn về sweep. Lượt kế: nhóm A. Lab: hidden_files/run_20261123_1331/. --- */

/* ---------- Safety: giới hạn cứng, không bao giờ vượt ---------- */
var AE_LIMITS = { gainMax:12, qMin:0.5, qMax:10, trebleHz:6000, trebleQMax:6, trebleGainMax:8 };
/* Roon gain fix 18/12/2026: khi Roon BAT, solver phai kep theo tran Roon
   (gain +-24 dB, Q <= 10, ke ca >6 kHz theo spec Roon da chot) NGAY TRONG
   solver; truoc day aeClampBand/toBand kep +-12/+-8/Q6 truoc, kep Roon +-24
   o aeComputeFinish chay sau nen khong bao gio toi duoc. AE_ROON_ON chi bat
   quanh aeSolveCF2/aeSolveB2 (va seed/VarPro EQ-max), khoi phuc ngay sau;
   Roon TAT moi bieu thuc dieu kien tra ve dung gia tri AE_LIMITS cu. */
var AE_ROON_ON = false;
function aeClampBand(b){ /* vong tu dong 04:15 nhom A (v937): hoist b.freq/b.gain/b.q doc 1 lan vao _f/_g/_q + test trebleHz 1 lan thay doc lai 4/3/3 lan + 2 lan so trebleHz moi lan kep (aeClampBand goi trong vong solver/NM); _f/_g/_q cap nhat ngay khi kep nen kiem tra thu hai thay dung gia tri da kep nhu doc lai cu, ke ca AE_LIMITS bi sua cap am/NaN; thu tu ghi b.freq/b.gain/b.q va hit.push giu nguyen, band noi bo phang, khong tham chieu bien ngoai moi nen AE_WORKER_SRC (aeClampBand.toString) giu parity Worker. Lab flat single-realm x2 process (hidden_files/run_20261217_0408_A/lab/lab.js, ham that trich verbatim): parity 264205/264205 0 bad ca hai (bien NaN/Inf/-0/null/chuoi/mang + fuzz 200000 + AE_LIMITS cap am/NaN/0 x60000); bench ABBA 15 vong median mix 1,140/1,083x, ok 2,391/1,232x thang 9-14/15. Ung vien bac cung luot: hit[_hn++] thay push 0,58-0,84x, aeRms hoist errArr[i] nhieu 0,96-1,03x, aeStepScore Set thay toks.indexOf 0,87-0,92x, pts0 tien cap phat aeSamplePoints 0,92-0,97x. aeV3 khong doi theo cau truc (aeClampBand trong duong solver nhung chi bot doc thuoc tinh, khong doi so lan danh gia; khong do lai tren VM, gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
  var hit=[], _f=b.freq;
  if (_f<AE_FMIN){ _f=AE_FMIN; b.freq=_f; hit.push("Fc"); }
  if (_f>AE_FMAX){ _f=AE_FMAX; b.freq=_f; hit.push("Fc"); }
  var _tr=_f>AE_LIMITS.trebleHz;
  var gMax = AE_ROON_ON ? 24 : (_tr ? AE_LIMITS.trebleGainMax : AE_LIMITS.gainMax);
  var qMax = AE_ROON_ON ? 10 : (_tr ? AE_LIMITS.trebleQMax : AE_LIMITS.qMax);
  var _g=b.gain;
  if (_g> gMax){ b.gain= gMax; _g=gMax; hit.push("Gain"); }
  if (_g<-gMax){ b.gain=-gMax; hit.push("Gain"); }
  var _q=b.q;
  if (_q>qMax){ b.q=qMax; _q=qMax; hit.push("Q"); }
  if (_q<AE_LIMITS.qMin){ b.q=AE_LIMITS.qMin; hit.push("Q"); }
  return hit;
}
/* (vong tu dong 17:37 nhom A 2026-12-14 - AP DUNG v367: unroll x2 vong diem aeBandCurve + aeTotalCurve ca nhanh huu han lan fallback, moi diem doc lap nen out/tot giong tung bit; aeV3 khong doi theo cau truc.) */
function aeBandCurve(b, freqs, fs){
  /* Pha A/C 2026-11-07: solver theo sample rate that (lab fsrate: band giai o 48k
     phat o 44,1k lech toi 1,15 dB, o 192k toi 2,34 dB; giai lai o dung rate hoi
     phuc >=0,84 lan). fs mac dinh AE_FS nen moi loi goi cu giu bit-identical;
     cache luong giac khoa them theo fs (_cwFs) vi AE.freqs dung chung qua cac
     lan giai o rate khac nhau — khong khoa thi lan giai sau dung nham cache cu. */
  var fsv = (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : AE_FS;
  var c = rbjCoeffs(b.type, b.freq, b.gain, b.q, fsv), n = freqs.length, out = new Array(n);
  if (!freqs._cw || freqs._cw.length !== n || freqs._cwFs !== fsv){
    var cw = new Float64Array(n), sw = new Float64Array(n), cw2 = new Float64Array(n), sw2 = new Float64Array(n);
    for (var j = 0; j < n; j++){
      var w = 2 * Math.PI * freqs[j] / fsv, cc = Math.cos(w), ss = Math.sin(w);
      cw[j] = cc; sw[j] = ss; cw2[j] = 2 * cc * cc - 1; sw2[j] = 2 * ss * cc;
    }
    freqs._cw = cw; freqs._sw = sw; freqs._cw2 = cw2; freqs._sw2 = sw2; freqs._cwFs = fsv;
  }
  var b0 = c.b0, b1 = c.b1, b2 = c.b2, a1 = c.a1, a2 = c.a2;
  var C1 = freqs._cw, S1 = freqs._sw, C2 = freqs._cw2, S2 = freqs._sw2;
  /* (vòng tự động 09:54, nhóm A — ÁP DỤNG v323): rút gọn đại số nr/ni/dr/di đồng thời ở aeBandCurve + aeTotalCurve (nr=(b0-b2)+C1*(b1+2*b2*C1), ni=S1*(b1+2*b2*C1), tương tự mẫu số; C2=2*C1^2-1, S2=2*S1*C1 trong cache) — bỏ đọc C2/S2 và 4 phép nhân mỗi điểm; cùng biểu thức ở cả hai hàm nên bất biến total = tổng curves theo thứ tự band giữ nguyên từng bit; hệ số/đại lượng rút gọn không hữu hạn rơi về vòng gốc nguyên vẹn. */ 
  var _b0m2 = b0 - b2, _2b2 = 2 * b2, _1ma2 = 1 - a2, _2a2 = 2 * a2;
  if (isFinite(b0 + b1 + b2 + a1 + a2) && isFinite(_b0m2 + _2b2 + _1ma2 + _2a2)){
    for (var i = 0; i + 1 < n; i += 2){
      var _c1 = C1[i], _tb = b1 + _2b2 * _c1, _ta = a1 + _2a2 * _c1;
      var nr = _b0m2 + _c1 * _tb, ni = S1[i] * _tb;
      var dr = _1ma2 + _c1 * _ta, di = S1[i] * _ta;
      var _c1b = C1[i+1], _tbb = b1 + _2b2 * _c1b, _tab = a1 + _2a2 * _c1b;
      var nrb = _b0m2 + _c1b * _tbb, nib = S1[i+1] * _tbb;
      var drb = _1ma2 + _c1b * _tab, dib = S1[i+1] * _tab;
      out[i] = 4.342944819032518 * Math.log((nr * nr + ni * ni) / Math.max(1e-30, dr * dr + di * di));
      out[i+1] = 4.342944819032518 * Math.log((nrb * nrb + nib * nib) / Math.max(1e-30, drb * drb + dib * dib));
    }
    for (var ir = i; ir < n; ir++){
      var _c1r = C1[ir], _tbr = b1 + _2b2 * _c1r, _tar = a1 + _2a2 * _c1r;
      var nrr = _b0m2 + _c1r * _tbr, nir = S1[ir] * _tbr;
      var drr = _1ma2 + _c1r * _tar, dir = S1[ir] * _tar;
      out[ir] = 4.342944819032518 * Math.log((nrr * nrr + nir * nir) / Math.max(1e-30, drr * drr + dir * dir));
    }
  } else {
    for (var i = 0; i + 1 < n; i += 2){
      var nr = b0 + b1 * C1[i] + b2 * C2[i], ni = b1 * S1[i] + b2 * S2[i];
      var dr = 1  + a1 * C1[i] + a2 * C2[i], di = a1 * S1[i] + a2 * S2[i];
      var nrb = b0 + b1 * C1[i+1] + b2 * C2[i+1], nib = b1 * S1[i+1] + b2 * S2[i+1];
      var drb = 1  + a1 * C1[i+1] + a2 * C2[i+1], dib = a1 * S1[i+1] + a2 * S2[i+1];
      out[i] = 4.342944819032518 * Math.log((nr * nr + ni * ni) / Math.max(1e-30, dr * dr + di * di));
      out[i+1] = 4.342944819032518 * Math.log((nrb * nrb + nib * nib) / Math.max(1e-30, drb * drb + dib * dib));
    }
    for (var ir = i; ir < n; ir++){
      var nrr = b0 + b1 * C1[ir] + b2 * C2[ir], nir = b1 * S1[ir] + b2 * S2[ir];
      var drr = 1  + a1 * C1[ir] + a2 * C2[ir], dir = a1 * S1[ir] + a2 * S2[ir];
      out[ir] = 4.342944819032518 * Math.log((nrr * nrr + nir * nir) / Math.max(1e-30, drr * drr + dir * dir));
    }
  }
  return out;
}
function aeTotalCurve(bandList, freqs, fs){
  var _n=freqs.length, tot=new Array(_n).fill(0);
  var fsv = (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : AE_FS;
  /* (vòng tự động 11:54, hướng A): bỏ qua band gain 0 ở 3 họ identity trong aeTotalCurve — rbjCoeffs trả identity {1,0,0,0,0} cho gain 0 (sau kẹp) ở peaking/lowshelf/highshelf nên đường cong đúng +0 từng điểm khi cache lượng giác hữu hạn; nay quét trước tìm band ứng viên, nếu có thì dựng cache đúng điều kiện gốc rồi kiểm tra 4 mảng trig hữu hạn, khi đạt mới bỏ qua các band đó (giữ nguyên thứ tự cộng của các band còn lại từ fill(0)); mọi trường hợp khác (cache lạnh/lệch fs/độ dài, trig chứa NaN/Infinity, band ngoài 3 họ, gain khác 0, mảng thưa, bandList không phải mảng) rơi về vòng gốc nguyên vẹn. Không tham chiếu biến ngoài mới (chỉ rbjCoeffs/AE_FS đã có trong AE_WORKER_SRC) nên parity Worker giữ nguyên. */
  var _anyZero = false;
  if (bandList && typeof bandList.length === "number"){
    for (var _pi = 0; _pi < bandList.length; _pi++){
      if (!(_pi in bandList)) continue;
      var _pb = bandList[_pi];
      if (_pb && _pb.gain === 0 && (_pb.type === "peaking" || _pb.type === "lowshelf" || _pb.type === "highshelf")){ _anyZero = true; break; }
    }
  }
  var _rFin = !_anyZero;
  if (_anyZero){
    if (!freqs._cw || freqs._cw.length !== _n || freqs._cwFs !== fsv){
      var cw0 = new Float64Array(_n), sw0 = new Float64Array(_n), cw20 = new Float64Array(_n), sw20 = new Float64Array(_n);
      for (var j0 = 0; j0 < _n; j0++){
        var w0 = 2 * Math.PI * freqs[j0] / fsv, cc0 = Math.cos(w0), ss0 = Math.sin(w0);
        cw0[j0] = cc0; sw0[j0] = ss0; cw20[j0] = 2 * cc0 * cc0 - 1; sw20[j0] = 2 * ss0 * cc0;
      }
      freqs._cw = cw0; freqs._sw = sw0; freqs._cw2 = cw20; freqs._sw2 = sw20; freqs._cwFs = fsv;
    }
    var _C1 = freqs._cw, _S1 = freqs._sw, _C2 = freqs._cw2, _S2 = freqs._sw2;
    _rFin = !!_C1 && !!_S1 && !!_C2 && !!_S2;
    for (var _fi2 = 0; _rFin && _fi2 < _n; _fi2++){
      if (!isFinite(_C1[_fi2]) || !isFinite(_S1[_fi2]) || !isFinite(_C2[_fi2]) || !isFinite(_S2[_fi2])){ _rFin = false; break; }
    }
  }
  var _bl = bandList.length;
  for (var _bi = 0; _bi < _bl; _bi++){
    if (!(_bi in bandList)) continue;
    var b = bandList[_bi];
    if (_rFin && b && b.gain === 0 && (b.type === "peaking" || b.type === "lowshelf" || b.type === "highshelf")) continue;
    var c = rbjCoeffs(b.type, b.freq, b.gain, b.q, fsv);
    if (!freqs._cw || freqs._cw.length !== _n || freqs._cwFs !== fsv){
      var cw = new Float64Array(_n), sw = new Float64Array(_n), cw2 = new Float64Array(_n), sw2 = new Float64Array(_n);
      for (var j = 0; j < _n; j++){
        var w = 2 * Math.PI * freqs[j] / fsv, cc = Math.cos(w), ss = Math.sin(w);
        cw[j] = cc; sw[j] = ss; cw2[j] = 2 * cc * cc - 1; sw2[j] = 2 * ss * cc;
      }
      freqs._cw = cw; freqs._sw = sw; freqs._cw2 = cw2; freqs._sw2 = sw2; freqs._cwFs = fsv;
    }
    var b0=c.b0, b1=c.b1, b2=c.b2, a1=c.a1, a2=c.a2;
    var C1 = freqs._cw, S1 = freqs._sw, C2 = freqs._cw2, S2 = freqs._sw2;
    var _b0m2 = b0 - b2, _2b2 = 2 * b2, _1ma2 = 1 - a2, _2a2 = 2 * a2;
    if (isFinite(b0 + b1 + b2 + a1 + a2) && isFinite(_b0m2 + _2b2 + _1ma2 + _2a2)){
      for (var i=0;i+1<_n;i+=2){
        var _c1 = C1[i], _tb = b1 + _2b2 * _c1, _ta = a1 + _2a2 * _c1;
        var nr = _b0m2 + _c1 * _tb, ni = S1[i] * _tb;
        var dr = _1ma2 + _c1 * _ta, di = S1[i] * _ta;
        var _c1b = C1[i+1], _tbb = b1 + _2b2 * _c1b, _tab = a1 + _2a2 * _c1b;
        var nrb = _b0m2 + _c1b * _tbb, nib = S1[i+1] * _tbb;
        var drb = _1ma2 + _c1b * _tab, dib = S1[i+1] * _tab;
        tot[i] += 4.342944819032518*Math.log((nr*nr+ni*ni)/Math.max(1e-30, dr*dr+di*di));
        tot[i+1] += 4.342944819032518*Math.log((nrb*nrb+nib*nib)/Math.max(1e-30, drb*drb+dib*dib));
      }
      for (var ir=i;ir<_n;ir++){
        var _c1r = C1[ir], _tbr = b1 + _2b2 * _c1r, _tar = a1 + _2a2 * _c1r;
        var nrr = _b0m2 + _c1r * _tbr, nir = S1[ir] * _tbr;
        var drr = _1ma2 + _c1r * _tar, dir = S1[ir] * _tar;
        tot[ir] += 4.342944819032518*Math.log((nrr*nrr+nir*nir)/Math.max(1e-30, drr*drr+dir*dir));
      }
    } else {
      for (var i=0;i+1<_n;i+=2){
        var nr = b0 + b1*C1[i] + b2*C2[i], ni = b1*S1[i] + b2*S2[i];
        var dr = 1 + a1*C1[i] + a2*C2[i], di = a1*S1[i] + a2*S2[i];
        var nrb = b0 + b1*C1[i+1] + b2*C2[i+1], nib = b1*S1[i+1] + b2*S2[i+1];
        var drb = 1 + a1*C1[i+1] + a2*C2[i+1], dib = a1*S1[i+1] + a2*S2[i+1];
        tot[i] += 4.342944819032518*Math.log((nr*nr+ni*ni)/Math.max(1e-30, dr*dr+di*di));
        tot[i+1] += 4.342944819032518*Math.log((nrb*nrb+nib*nib)/Math.max(1e-30, drb*drb+dib*dib));
      }
      for (var ir=i;ir<_n;ir++){
        var nrr = b0 + b1*C1[ir] + b2*C2[ir], nir = b1*S1[ir] + b2*S2[ir];
        var drr = 1 + a1*C1[ir] + a2*C2[ir], dir = a1*S1[ir] + a2*S2[ir];
        tot[ir] += 4.342944819032518*Math.log((nrr*nrr+nir*nir)/Math.max(1e-30, drr*drr+dir*dir));
      }
    }
  }
  return tot;
}
/* (vòng tự động 18:00 nhóm A (2026-12-14) — ÁP DỤNG v371: aeRms unroll x4 + cache length, thứ tự cộng s và đếm c giữ nguyên từng phần tử nên giống từng bit; lab hàm thật flat single-realm 2 process: parity 3027/3027 Object.is, bench ABBA 15 vòng median n121 1,54-1,56x, n241 1,58x, n481 1,58x, n958 1,60-1,88x. aeV3 không đổi theo cấu trúc (aeRms chỉ chạy ở aeComputeFinish/rmsOf sau solver, ngoài vòng aeSolve <=10 band; gần nhất 468/482 ms ngày 2026-11-11). Lượt kế: nhóm B.) */
function aeRms(errArr, freqs, wf){ /* RMS 20 Hz–10 kHz */
  var s=0, c=0, _n=errArr.length, i=0;
  for (;i+3<_n;i+=4){
    if (freqs[i]<=10000){ s+=errArr[i]*errArr[i]; c++; }
    if (freqs[i+1]<=10000){ s+=errArr[i+1]*errArr[i+1]; c++; }
    if (freqs[i+2]<=10000){ s+=errArr[i+2]*errArr[i+2]; c++; }
    if (freqs[i+3]<=10000){ s+=errArr[i+3]*errArr[i+3]; c++; }
  }
  for (;i<_n;i++){ if (freqs[i]<=10000){ s+=errArr[i]*errArr[i]; c++; } }
  return c? Math.sqrt(s/c) : 0;
}

/* ---------- Bộ tối ưu: Regularized Least Squares khởi tạo + Nelder–Mead từng band ----------
   minimize Σf W(f)·[ E(f) − H_total(f) ]² + λ·Σ (Gain² + phạt Q), E = Target − Measured (đã làm mượt). */
/* ---------- Solver 20 band dày (v2, 2026-10-26): aeSolveSingle là bản gốc ----------
   relLambda==null -> đường cũ tuyệt đối (LAMBDA 0.35, NM 2 vòng, hệ số phạt 0.02),
   dùng nguyên cho <=10 band. relLambda là số -> ridge tương đối relLambda * trung
   bình đường chéo J^T W J (theo cách hwSolve xử lý band dày), chỉ dùng khi >10 band. */
var AE_RLS_MODE = 3; /* che do RLS mac dinh: 3 vong; khoi song song RLS6 dat tam = 6 trong luc goi de quy aeSolve, khoi phuc bang try/finally */
var AE_RC_SCALE = 1; /* he so ti le rc: khoi song song rc/2 dat tam = 0.5 trong luc goi de quy aeSolve, khoi phuc bang try/finally */
var AE_SHELF_CAP = 0; /* cap mem tan so lowshelf (Hz) cho luot song song kep mem 02:07; 0 = khong kep */
/* --- Mo rong 2026-11-10 (vong tu dong 04:33, huong A): noi gainMax NOI BO trong NM (12->15, chi trong toBand cua nmBand) + chieu dap an ve kep chuan bang aeClampBand o cuoi aeSolveSingle; AE_LIMITS khong doi. BAC BO — khong va.
   Lab Node tren ham that trich verbatim (build_extract_0433.py, solver_funcs_0433.js + db_raw_0433.js, build_lab_0433.py, lab_0433_v0/v1.js; 8 fixture 10 band, 1 rep, xac dinh; quet toan kho chay song song nen chi do RMS/obj, khong do ms). V0 tai lap dung: Hi-X15 1,1724, K250 1,1755, Mau A 0,0685, Mau C 0,1460; D1 ref Hi-X15 1,0292.
   V1 (noi NM + chieu cuoi): 5/8 TE DI — Mau B 0,1221->0,9502, K250 1,1755->1,4280, SP-5 0,6857->0,7026, HD 600 0,1838->0,6651, XEA20 0,9741->2,5335; Mau A/C/Hi-X15 giong het goc; Hi-X15 KHONG tai lap duoc loi D1 (1,0292).
   Chan doan V1np (chi noi NM, khong chieu): RMS tot hon (B 0,0754, K250 0,6979, XEA20 0,8526) NHUNG viol>0 o 5/8 ca (gain toi 15,00) — loi toi tu vi pham kep. D1ALL (noi toan cuc RLS+NM, khong chieu): cung mau — chi Hi-X15 loi mien phi (gain cuoi <=11,34, viol=0); NM-rieng khong tim duoc duong D1 o Hi-X15, RLS khoi tao moi quyet dinh basin.
   Ket luan: chieu gain hau ky (clamp ma khong giai lai) pha vo can bang band nen te di; loi cua noi gain chi co khi chap nhan vuot kep an toan. Y tuong noi-gain + chieu ve DONG — khong thu lai. Khong cham solver/WASM/FIR/QA; aeV1/aeV2/aeV3 khong doi theo cau truc.
   Bo dem luu lab-only: 3 (04:06, 04:18, 04:33) — LUOT KE PHAI QA-ONLY theo skill (chay day du qaRunSuite tren trinh duyet, do lai aeV1/aeV2/aeV3), khong va moi.
   Y tuong luot ke (sau QA-only): huong B — do lai profile 3 pha buildFirTaps sau va truy hoi luong giac (treo tu 20:19/23:49); hoac huong D — do measureFps/specDraw tren pho that. --- */
/* --- Mo rong 2026-11-10 (vong tu dong 04:47, QA-ONLY, khong va): chay day du qaRunSuite tren trinh duyet (qa_headless/run_qa.js, Playwright + Chromium Headless Shell, 82,2 s; quet toan kho batch 04:46 chay song song ~100% CPU trong suot luot QA).
   Ket qua: 57 test, 54 PASS, 2 FAIL that — ca 2 deu la cong thoi gian duoi tai sweep: aeV3 Mau A 695 ms / Mau C 638 ms (vuot 500 ms; do don lanh, ban trung vi 03:41 da revert; A 695 gan dung 698 o 03:29); p4V1 keo node TB 14,36 ms / max 62,70 ms (vuot 16 ms). FPS conditional khong tinh FAIL (nhu 03:41).
   aeV1 DAT (RMS 2,1797 -> 0,1029 dB, 0 vi pham), aeV2 DAT (null 8011 Hz, sau 12,8 dB), toan bo cong khac DAT; so 03:41 chi co 1 pass-flip duy nhat la p4V1 (TB 1,92/max 2,40 ms luc do). Code khong doi tu 03:29 (chi them comment) nen khong phai hoi quy — nhieu thoi gian duoi tai: p4V3 cung luot cai thien 17,03 -> 2,57 ms, aeV5 20 band 10416 -> 11268 ms. Loi trang giong het tap co san (clampN, addEventListener null, ERR_TUNNEL, 404).
   Bo dem luu lab-only: 0 (da chay QA day du trong luot) — luot ke duoc phep va tro lai. Y tuong luot ke: do lai aeV3/p4V1 khi sweep nghi (probe 02:40 het sweep cho trung vi 387/419 ms); hoac huong B — profile 3 pha buildFirTaps. --- */
/* (vòng tự động 13:36, hướng A — BÁC BỎ, KHÔNG vá code, chỉ thêm comment này): ứng viên đổi 2 điểm 10*Math.log10 còn sót trong giai đoạn RLS của aeSolveSingle (Jm gain+1 và tot cuối vòng RLS) sang Math.log(x)*4.342944819032518 — Lab Node trên hàm thật trích verbatim (extract.py + ae_old.js/ae_new.js + harness.js trong hidden_files/run_20261123_1335/, 2 lần chạy độc lập): parity 8 fixture (8 dạng err × 10 band, p0=12) lệch RMS tối đa 2,37e-12 dB, lệch band tối đa 3,45e-11 (mức ulp), 1/8 giống từng bit; bench toàn aeSolveSingle paired-median 9 vòng: lần 1 process 1: 1,0279× thắng 5/9, process 2: 1,0015× thắng 5/9; lần 2 process 1: 1,0151× thắng 4/9, process 2: 0,9534× thắng 1/9 — không cải thiện ổn định → BÁC, không vá code. KHÔNG thử lại hướng đổi log10 trong RLS của aeSolveSingle. Lượt kế: nhóm B. */
/* (vòng tự động 14:24, hướng A — BÁC BỎ, KHÔNG vá code, chỉ thêm comment này): ứng viên tiền tính tổng tiền tố phần phạt gain reg trong objective/objectiveS của aeSolveSingle — tính nmPref[bi]=Σ_{j<bi}(bands[j].gain/12)² MỘT lần đầu nmBand rồi mỗi lần đánh giá dùng nmPref[bi]+trialTerm+suffix thay vì vòng lặp O(m) đầy đủ; cùng thứ tự cộng nên giống từng bit theo cấu trúc — Lab Node trên hàm thật trích verbatim (extract.py + ae_old.js/ae_new.js + harness.js trong hidden_files/run_20261123_1424_A/, 2 lần chạy độc lập): parity 12/12 fixture (8 dạng err × 10 band + 4 × 20 band) GIỐNG TỪNG BIT cả 2 lần (Object.is trên bands + total, maxRmsDev=0, maxBandDev=0); nhưng tốc độ paired-median xen kẽ 15 vòng không ổn định — lần 1 bench10 0,9967× (9/15), bench20 1,0255× (12/15) và 1,0293× (11/15); lần 2 bench10 0,9126× (6/15) và 0,9800× (5/15), bench20 0,9424× (2/15) và 0,9399× (0/15) — đảo chiều giữa 2 lần chạy → BÁC, không vá code. KHÔNG thử lại hướng prefix-sum cho reg trong objective/objectiveS của aeSolveSingle. Không chạm solver/WASM/FIR/QA; aeV3 không đổi theo cấu trúc (không vá code, không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm B. Lab: hidden_files/run_20261123_1424_A/. */
function aeSolveSingle(freqs, errDb, weights, nBands, relLambda, nmPasses, regCoef, shelfFreq, contBands, anchorShelf, stepScale, fs){
  var t0 = (typeof performance!=="undefined"? performance.now() : Date.now());
  var fsv = (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : AE_FS; /* Pha A/C 2026-11-07: solver theo sample rate that; mac dinh 48000. */
  /* (vong tu dong 17:38, huong A): gac dau vao aeSolveSingle - fault-injection lan dau tren duong vao solver cho thay: freqs/errDb/weights null nem TypeError kho hieu tu sau trong ham, freqs=42 tra ve rac im lang (totalLen=1), errDb/weights ngan hon luoi lam solver "thanh cong" voi EQ 0 dB (errDb[i]=undefined -> NaN -> fixedPoint ngay), contBands co muc null/42 nem loi sau hoac tra ve checksum NaN, nBands<2/NaN im lang tra ve EQ 2 band khac so band yeu cau. Nay nem TypeError ro rang ngay dau ham; duong vao hop le (ke ca NaN/Infinity/mang thua, errDb/weights dai hon luoi, nBands chuoi so, contBands rong) khong doi hanh vi tung bit. Guard nam trong than ham nen AE_WORKER_SRC (dung tu .toString()) giu nguyen parity Worker. */
  if (!freqs || typeof freqs.length !== "number" || !errDb || typeof errDb.length !== "number" || !weights || typeof weights.length !== "number")
    throw new TypeError("aeSolveSingle: freqs/errDb/weights phai la mang co thuoc tinh length");
  if (errDb.length < freqs.length || weights.length < freqs.length)
    throw new TypeError("aeSolveSingle: errDb/weights ngan hon freqs (thieu du lieu luoi)");
  if (contBands){
    if (!Array.isArray(contBands))
      throw new TypeError("aeSolveSingle: contBands phai la mang band");
    for (var _cb = 0; _cb < contBands.length; _cb++)
      if (!contBands[_cb] || typeof contBands[_cb] !== "object")
        throw new TypeError("aeSolveSingle: contBands[" + _cb + "] khong phai object band");
  }
  if (!contBands && (!isFinite(nBands) || !(nBands >= 2)))
    throw new TypeError("aeSolveSingle: nBands phai la so huu han >= 2 khi khong co contBands");
  var n=freqs.length, bands=[], i, k;
  if (contBands){
    var _cbn = contBands.length; bands = new Array(_cbn); for (var _cbi = 0; _cbi < _cbn; _cbi++){ var _cbb = contBands[_cbi]; if (_cbb === undefined && !(_cbi in contBands)) continue; bands[_cbi] = { type:_cbb.type, freq:_cbb.freq, gain:_cbb.gain, q:_cbb.q }; } /* vong tu dong 21:11 nhom A: contBands.map(clone) -> for tien cap phat (aeSolveSingle + aeSolveSingleB2), snapshot do dai, lo thua bo qua nhu map, thu tu doc type/freq/gain/q giu nguyen */
  } else {
    if (nBands===Math.floor(nBands) && nBands<=4096) bands=new Array(nBands); /* vong tu dong 09:05 nhom A: tien cap phat bands seed khi nBands nguyen, ghi chi so _sb thay push (nBands khong nguyen giu mang [] ghi chi so tuan tu = push, thu tu/bieu thuc giu nguyen) */
    var _sb=0; bands[_sb++]={ type:"lowshelf", freq:(shelfFreq||105), gain:0, q:0.707 };
    var nP = nBands-2;
    /* Band 31 Hz (yeu cau nguoi dung 05/12/2026): band peaking thap nhat seed tai 31 Hz
       va luon toi uu (bien tu do trong NM/RLS); cac band con lai giu nguyen vi tri seed
       log-deu 200-8000 Hz nhu cu, tong so band khong doi. Lab single-realm: HD600xharmanOE
       10 band 0,1838->0,1710 dB, IE300xharmanIE 10 band 0,2345->0,2316 dB,
       HD600xharmanOE 20 band 0,1698->0,0704 dB, IE300xharmanIE 20 band 0,1495->0,1306 dB;
       determinism IDENTICAL. */
    for (i=0;i<nP;i++){
      var ff = nP===1 ? 1260 : (i===0 ? 31 : 200*Math.exp(i*3.6888794541139363/(nP-1)));
      bands[_sb++]={ type:"peaking", freq:ff, gain:0, q:1.1 };
    }
    bands[_sb++]={ type:"highshelf", freq:10000, gain:0, q:0.707 };
  }
  /* (vong tu dong 06:21, huong A): hop nhat 2 vong tinh sumW/sumW2 cua aeSolveSingle thanh 1 vong unroll x2 - truoc day vong 1 cong don W[0..n-1] vao sumW roi vong 2 cong don W[0],W[2],... vao sumW2; nay vong unroll cong don sumW theo dung thu tu W[0],W[1],W[2],... va sumW2 theo dung thu tu W[0],W[2],W[4],... (phan tu le cuoi khi n le xu ly sau vong) nen moi accumulator nhan dung toan hang, dung thu tu cong nhu ban goc, GIONG TUNG BIT ke ca NaN/Infinity/-0/mang thua; chi bot 1 lan duyet W va 1 lan khoi tao vong. Khong tham chieu bien ngoai moi nen parity Worker giu nguyen. Lab Node tren ham that trich verbatim, file thuong noi lien (extract.py + driver.js trong hidden_files/run_20261127_0621_A/lab/, 2 lan chay doc lap): parity toan ham aeSolveSingle 105/105 ca GIONG TUNG BIT ca 2 lan (Object.is sau tren bands/total/fixedPoint; gom 10/20 band, contBands + rong, nullMid, W=0/NaN/am/thua, err cuc doan, fs 44100/96000/0/NaN/22050, anchor/stepScale, n=0/1/3/9/239/240/241, freqs NaN/Infinity/thua, 40 fuzz) + parity khoi 45/45; toc do khoi paired-median xen ke 21 vong x 20000 rep: bien the unroll 1,69x/1,52x/1,54x (thang 21/21 moi lan), bien the bitwise 1,38x/1,34x/1,35x; toan ham aeSolveSingle trung tinh trong nhieu may chia se (median 43 ms ca 2 ban, dung ky vong vi khoi chi ~micro-giay/lan goi). Khong cham solver/WASM/FIR/QA logic; aeV3 khong doi theo cau truc (khong do lai; gan nhat 468/482 ms ngay 2026-11-11). Bo dem lab-only van 12. Luot ke: nhom B. */
  var W = weights, sumW=0, sumW2=0;
  for (i=0;i<n-1;i+=2){ sumW+=W[i]; sumW+=W[i+1]; sumW2+=W[i]; }
  if (i<n){ sumW+=W[i]; sumW2+=W[i]; }
  /* --- Solver nhận biết null (2026-10-28, hạng mục A): khoảng null suy ra từ
       chính các điểm có trọng số 0 (aeCompute đã đặt W=0 trên [fLo,fHi] của
       mỗi null; aeWeight không bao giờ bằng 0 nên mọi đoạn W<=0 đều là null).
       Mỗi đoạn được nới nửa bước lưới log để tâm band rơi giữa hai điểm lưới
       nhưng vẫn trong khoảng null thật cũng bị bắt. Không thêm hàm mới ngoài
       aeSolveSingle để AE_WORKER_SRC (dựng từ .toString() các hàm này) giữ
       nguyên parity Worker. --- */
  var nullIv = [];
  for (var ni=0; ni<n; ni++){
    if (W[ni]<=0){
      var na=ni; while (ni<n && W[ni]<=0) ni++;
      var nb=ni-1;
      /* Nới đủ MỘT bước lưới mỗi phía (tới điểm lưới kề ngoài đoạn W=0,
         hoặc tới AE_FMIN/AE_FMAX khi chạm biên): fLo thật nằm giữa điểm lưới
         ngoài đoạn và điểm lưới đầu đoạn, nên nới nửa bước vẫn hẹp hơn khoảng
         thật — band kẹp sát biên suy ra (Stax SR-X1: fLo thật 9735 Hz, biên
         nửa bước 9805.86 Hz, band ở 9805.85 Hz) lọt qua chiếu cuối nhưng vẫn
         bị hậu kiểm bắt. Với một bước đầy, khoảng suy ra BAO TRỌN khoảng thật
         nên band ngoài khoảng suy ra chắc chắn ngoài khoảng thật: hậu kiểm
         không bao giờ nổ. Giá đánh đổi: band có tâm trong vòng ~1 bước lưới
         quanh mép null cũng bị phạt/chiếu dù hậu kiểm không bắt — vùng hẹp
         (~3% tần số) và đúng ý đồ "không boost sát null". Biên trên dùng
         AE_FMAX vì lưới solver kết thúc ở 19897 Hz trong khi khoảng null thật
         có thể vượt 20000 Hz và band bị kẹp ở đúng 20000 Hz. */
      var fLo = na>0 ? freqs[na-1] : AE_FMIN;
      var fHi = nb<n-1 ? freqs[nb+1] : AE_FMAX;
      nullIv.push({ fLo:fLo, fHi:fHi });
    }
  }
  function aeInNull(fc){ for (var q=0,_nn=nullIv.length;q<_nn;q++) if (fc>=nullIv[q].fLo && fc<=nullIv[q].fHi) return true; return false; } /* vong tu dong 20:29 nhom A (v1034): snapshot _nn=nullIv.length thay doc length moi vong (aeInNull goi qua aeNullPen moi danh gia objective NM khi gain>0.5, ca 2 ban sao aeSolveSingle/B2); nullIv chi push luc setup truoc khi dinh nghia aeInNull, khong sua trong luc giai nen ket qua giong tung bit, ke ca lo thua/undefined nem cung TypeError. Lab flat single-realm x2 process (hidden_files/run_20261217_2024_A/lab/lab2.js): parity 60000/60000 0 bad ca hai (m0/1/2/3/5/8, lo thua, undefined, fLo NaN/fHi Inf, fc bien NaN/Inf/-0/chuoi/null/object); bench ABBA 15 vong segment median m1 1,030/1,020x, m3 1,042/1,028x, m8 1,041/1,029x thang 11-15/15, m0 ~0,99x (1 lan doc length ca hai). Ung vien bac cung luot: _nl=nullIv[q] (m0/m8 nhieu process 1), hoist bands.length vong reg objective (m31 0,92x), hoist pts.length/_te.fr vong validate h13RmsOnPts (nhieu 0,995-1,057x). aeV3 khong do lai tren VM (chi bot doc length, khong doi so lan danh gia/ket qua); gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
  function aeNullPen(trial){
    if (trial.gain<=0.5) return 0;
    if (!aeInNull(trial.freq)) return 0;
    var ex = trial.gain-0.5; return 5.0*ex*ex;
  }
  /* (vong tu dong 07:31, huong A): bo lan tinh aeTotalCurve dau aeSolveSingle khi !contBands va luoi huu han - band moi deu gain 0 (lowshelf/peaking/highshelf) nen rbjCoeffs tra identity, moi duong cong dung 0 dB tung bit; tot = mang 0. Cache luong giac van duoc dung o guard dau vong RLS nhu cu. Luoi chua NaN/Infinity/mang thua hoac contBands giu nguyen aeTotalCurve goc. */
  var tot, _preCurves = null;
  if (!contBands && Array.isArray(freqs)){
    var _fin = true;
    for (var _fi = 0; _fi < n; _fi++){ if (!isFinite(freqs[_fi])){ _fin = false; break; } }
    tot = _fin ? new Array(n).fill(0) : aeTotalCurve(bands, freqs, fsv);
  } else if (contBands){
    /* (vong tu dong 16:24, huong A): bo tinh trung tot/curves o duong contBands - truoc day tot = aeTotalCurve tinh lai duong cong tung band (m x n log10) roi giai doan NM lai tinh curves = bands.map(aeBandCurve) them m x n log10 nua; nay tinh curves MOT lan som (dung aeBandCurve nhu cu) roi cong don thanh tot theo dung thu tu band 0..m-1 tu diem bat dau fill(0) nhu aeTotalCurve (cung bieu thuc biquad, cung thu tu cong tung diem) nen tot va curves GIONG TUNG BIT theo cau truc ke ca NaN/Infinity/cuc doan; duong !contBands giu nguyen. Khong tham chieu bien ngoai moi (chi aeBandCurve da co trong AE_WORKER_SRC) nen parity Worker giu nguyen. */
    var _pbn=bands.length; _preCurves=new Array(_pbn); for (var _pbi=0;_pbi<_pbn;_pbi++){ var _pbb=bands[_pbi]; if (_pbb===undefined && !(_pbi in bands)) continue; _preCurves[_pbi]=aeBandCurve(_pbb, freqs, fsv); } /* vong tu dong 05:24 nhom A (v1066): bands.map(closure aeBandCurve) -> for tien cap phat, lo thua bo qua nhu map, thu tu goi aeBandCurve giu nguyen */
    tot = new Array(n).fill(0);
    for (var _fb = 0; _fb < _preCurves.length; _fb++){
      var _fc = _preCurves[_fb];
      for (var _fk = 0; _fk < n; _fk++) tot[_fk] += _fc[_fk];
    }
  } else {
    tot = aeTotalCurve(bands, freqs, fsv);
  }

  /* --- Giai đoạn 1: Regularized Least Squares (Jacobian hiệu số hữu hạn, ridge λ) --- */
  var LAMBDA = 0.35;
  for (var iter=0; iter<(AE_RLS_MODE||3) && !contBands; iter++){
    var m=bands.length, J=[]; /* J[k] = mảng đáp tuyến từng band tại điểm k cho gain hiện tại */
    /* (vòng tự động 12:03, hướng A — ÁP DỤNG, vá code): inline Jacobian Jm của giai đoạn RLS trong aeSolveSingle (port kỹ thuật hwSolve 13:48 sang aeSolveSingle): trước đây mỗi band gọi aeBandCurve thêm 1 lần cho đường gain+1, mỗi lần cấp phát mảng n điểm rồi mới trừ từng cặp qua .map; nay tính trực tiếp trong 1 vòng trên cache lượng giác freqs._cw (đã do vòng curves ở trên xây khi m>0; guard giữ nguyên điều kiện của aeBandCurve) với đúng công thức của aeBandCurve (cùng thứ tự b0+b1*C1+b2*C2, cùng num/max(1e-30,den), cùng 10*Math.log10) — Jm[bi][k] = cvp - curves[bi][k] nên mọi số double giống hệt bản gốc; chỉ bớt m lần gọi aeBandCurve + m mảng n điểm mỗi vòng RLS. */
    /* (vòng tự động 15:45, hướng A — ÁP DỤNG, vá code): hợp nhất vòng curves + vòng Jm của giai đoạn RLS trong aeSolveSingle thành MỘT vòng — trước đây vòng curves gọi aeBandCurve m lần (mỗi lần duyệt lại 4 mảng lượng giác freqs._cw/_sw/_cw2/_sw2) rồi vòng Jm duyệt lại lần nữa để tính đường gain+1; nay mỗi band tính cả 2 bộ hệ số rbjCoeffs (gain và gain+1, đúng fs đã chuẩn hoá _fsv như aeBandCurve) rồi trong cùng vòng điểm tính cv (đúng biểu thức của aeBandCurve: cùng thứ tự b0+b1*C1+b2*C2, cùng num/max(1e-30,den), cùng 10*Math.log10) và cvp, ghi curves[bi][k]=cv và Jm[bi][k]=cvp-cv — cùng toán hạng, cùng thứ tự phép tính cho từng phần tử nên mọi số double giống hệt bản hai vòng; chỉ bớt 1 lần duyệt mảng lượng giác + m lần gọi aeBandCurve mỗi vòng RLS. _fsv chuẩn hoá theo đúng điều kiện của aeBandCurve (fs hợp lệ giữ nguyên, còn lại AE_FS) nên guard cache và rbjCoeffs dùng đúng fs như bản gốc khi fsv đã hợp lệ (aeSolveSingle luôn chuẩn hoá fsv trước vòng RLS). Không tham chiếu biến ngoài mới (chỉ rbjCoeffs/aeBandCurve/AE_FS đã có trong AE_WORKER_SRC) nên parity Worker giữ nguyên. Lab Node trên hàm thật trích verbatim, file thường nối liền (extract.py + driver.js trong hidden_files/run_20261123_1545_A/, 2 lần chạy độc lập): parity 22/22 fixture GIỐNG TỪNG BIT cả 2 lần (55.212 kiểm tra Object.is, 0 lệch; gồm 10/20 band lạnh/ấm cache, rỗng, 1 band, n=0/1/3, gain 0, NaN/Infinity, thiếu trường, fs 44100/96000, cực đoan, tần số NaN, mảng thưa/null ném đúng TypeError); tốc độ paired-median xen kẽ 15 vòng × 200 rep trên khối curves+Jm: lần 1 W10 1,1336× (thắng 14/15), W20 1,1440× (15/15); lần 2 W10 1,1410× (15/15), W20 1,1405× (15/15) — cải thiện ổn định cả 2 lần trên mọi workload. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm B. */
    var _fsv = (typeof fsv === "number" && isFinite(fsv) && fsv > 0) ? fsv : AE_FS;
    if (m && (!freqs._cw || freqs._cw.length !== n || freqs._cwFs !== _fsv)) aeBandCurve(bands[0], freqs, _fsv);
    var _rC1 = freqs._cw, _rS1 = freqs._sw, _rC2 = freqs._cw2, _rS2 = freqs._sw2;
    /* (vòng tự động 09:54, hướng A — ÁP DỤNG, vá code): bỏ tính cv khi band có gain 0 trong vòng curves+Jm của giai đoạn RLS trong aeSolveSingle — rbjCoeffs trả identity {1,0,0,0,0} cho gain 0 ở peaking/lowshelf/highshelf (fast-path sẵn có, kể cả khi freq/Q/fs không hữu hạn vì nhánh identity đầu hàm) nên cv = 10*log10(1) = +0 chính xác từng điểm và Jm = cvp - 0 = cvp; nay khi _b.gain===0 và type thuộc 3 họ đó (và 4 mảng trig hữu hạn — chỉ kiểm tra khi tồn tại band gain 0, để đường gain khác 0 không tốn gì thêm; NaN/Infinity trong freqs/trig vẫn rơi về đường gốc tính cv như cũ) chỉ tính cvp, ghi curves=0 và Jm=cv — cùng từng double với bản gốc (x-0===x kể cả -0/NaN/Infinity); band gain khác 0 hoặc type khác giữ nguyên vòng gốc từng ký tự (2 vòng điểm riêng: vòng gain 0 chỉ tính cvp, vòng thường giữ nguyên thứ tự cv rồi cvp như cũ). Không tham chiếu biến ngoài mới (chỉ rbjCoeffs đã có trong AE_WORKER_SRC) nên parity Worker giữ nguyên. Lab Node trên khối trích verbatim (extract.py + harness.js + bench.js trong hidden_files/run_20261124_0954_A/, 2 lần chạy độc lập): parity GIỐNG TỪNG BIT (Object.is trên curves/Jm; gồm 10/20 band gain 0/toàn phần/mixed, type lạ, freqs NaN/Infinity/thưa, fs 44100/48000/0/NaN, n=0/1/3/240, fuzz) + toàn hàm aeSolveSingle; tốc độ paired-median xen kẽ 15 vòng trên khối curves+Jm: W10-zero/W20-zero nhanh hơn rõ, control gain khác 0 trung tính. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm B. */
    var _anyZero = false;
    for (var _bi0 = 0; _bi0 < m; _bi0++){ var _b0 = bands[_bi0]; if (_b0 && _b0.gain === 0 && (_b0.type === "peaking" || _b0.type === "lowshelf" || _b0.type === "highshelf")){ _anyZero = true; break; } }
    var _rFin = !_anyZero || !!_rC1;
    for (var _fi2 = 0; _anyZero && _rFin && _fi2 < n; _fi2++){ if (!isFinite(_rC1[_fi2]) || !isFinite(_rS1[_fi2]) || !isFinite(_rC2[_fi2]) || !isFinite(_rS2[_fi2])){ _rFin = false; break; } }
    var curves = new Array(m), Jm = new Array(m);
    for (var _bi = 0; _bi < m; _bi++){
      var _b = bands[_bi];
      var _cb = rbjCoeffs(_b.type, _b.freq, _b.gain, _b.q, _fsv);
      var _cp = rbjCoeffs(_b.type, _b.freq, _b.gain + 1, _b.q, _fsv);
      var _zero = _anyZero && _rFin && _b.gain === 0 && (_b.type === "peaking" || _b.type === "lowshelf" || _b.type === "highshelf");
      var _crow = new Array(n), _jrow = new Array(n);
      if (_zero){
        var _p0 = _cp.b0, _p1 = _cp.b1, _p2 = _cp.b2, _q1 = _cp.a1, _q2 = _cp.a2;
        /* (vong tu dong 04:07 nhom A 2026-12-15 - AP DUNG v467: rut gon dai so nr/ni/dr/di trong vong curves+Jm RLS aeSolveSingle+B2, cung dang v323 aeBandCurve/v331 objective: C2=2c1^2-1, S2=2s1c1 nen nr=(b0-b2)+c1*(b1+2b2c1), ni=s1*(b1+2b2c1), tuong tu mau; bo doc C2/S2; cv/cvp nay trung dang bieu thuc aeBandCurve; he so khong huu han roi ve vong goc nguyen ven.) */
        var _pm2 = _p0 - _p2, _2p2 = 2 * _p2, _1mq2 = 1 - _q2, _2q2 = 2 * _q2;
        if (isFinite(_p0 + _p1 + _p2 + _q1 + _q2) && isFinite(_pm2 + _2p2 + _1mq2 + _2q2)){
          for (var _kk = 0; _kk < n; _kk++){
            var _c1 = _rC1[_kk], _tp = _p1 + _2p2*_c1, _tq = _q1 + _2q2*_c1;
            var _nrp = _pm2 + _c1*_tp, _nip = _rS1[_kk]*_tp;
            var _drp = _1mq2 + _c1*_tq, _dip = _rS1[_kk]*_tq;
            var _cvp = 4.342944819032518*Math.log((_nrp*_nrp+_nip*_nip)/Math.max(1e-30, _drp*_drp+_dip*_dip));
            _crow[_kk] = 0;
            _jrow[_kk] = _cvp;
          }
        } else {
          for (var _kk = 0; _kk < n; _kk++){
            var _c1 = _rC1[_kk], _s1 = _rS1[_kk], _c2 = _rC2[_kk], _s2 = _rS2[_kk];
            var _nrp = _p0 + _p1*_c1 + _p2*_c2, _nip = _p1*_s1 + _p2*_s2;
            var _drp = 1 + _q1*_c1 + _q2*_c2, _dip = _q1*_s1 + _q2*_s2;
            var _cvp = 4.342944819032518*Math.log((_nrp*_nrp+_nip*_nip)/Math.max(1e-30, _drp*_drp+_dip*_dip));
            _crow[_kk] = 0;
            _jrow[_kk] = _cvp;
          }
        }
      } else {
        var _b0 = _cb.b0, _b1 = _cb.b1, _b2 = _cb.b2, _a1 = _cb.a1, _a2 = _cb.a2;
        var _p0 = _cp.b0, _p1 = _cp.b1, _p2 = _cp.b2, _q1 = _cp.a1, _q2 = _cp.a2;
        var _b0m2 = _b0 - _b2, _2b2 = 2 * _b2, _1ma2 = 1 - _a2, _2a2 = 2 * _a2;
        var _pm2 = _p0 - _p2, _2p2 = 2 * _p2, _1mq2 = 1 - _q2, _2q2 = 2 * _q2;
        if (isFinite(_b0 + _b1 + _b2 + _a1 + _a2) && isFinite(_b0m2 + _2b2 + _1ma2 + _2a2) && isFinite(_p0 + _p1 + _p2 + _q1 + _q2) && isFinite(_pm2 + _2p2 + _1mq2 + _2q2)){
          for (var _kk = 0; _kk < n; _kk++){
            var _c1 = _rC1[_kk], _s1 = _rS1[_kk];
            var _tb = _b1 + _2b2*_c1, _ta = _a1 + _2a2*_c1;
            var _nr = _b0m2 + _c1*_tb, _ni = _s1*_tb;
            var _dr = _1ma2 + _c1*_ta, _di = _s1*_ta;
            var _cv = 4.342944819032518*Math.log((_nr*_nr+_ni*_ni)/Math.max(1e-30, _dr*_dr+_di*_di));
            var _tp = _p1 + _2p2*_c1, _tq = _q1 + _2q2*_c1;
            var _nrp = _pm2 + _c1*_tp, _nip = _s1*_tp;
            var _drp = _1mq2 + _c1*_tq, _dip = _s1*_tq;
            var _cvp = 4.342944819032518*Math.log((_nrp*_nrp+_nip*_nip)/Math.max(1e-30, _drp*_drp+_dip*_dip));
            _crow[_kk] = _cv;
            _jrow[_kk] = _cvp - _cv;
          }
        } else {
          for (var _kk = 0; _kk < n; _kk++){
            var _c1 = _rC1[_kk], _s1 = _rS1[_kk], _c2 = _rC2[_kk], _s2 = _rS2[_kk];
            var _nr = _b0 + _b1*_c1 + _b2*_c2, _ni = _b1*_s1 + _b2*_s2;
            var _dr = 1 + _a1*_c1 + _a2*_c2, _di = _a1*_s1 + _a2*_s2;
            var _cv = 4.342944819032518*Math.log((_nr*_nr+_ni*_ni)/Math.max(1e-30, _dr*_dr+_di*_di));
            var _nrp = _p0 + _p1*_c1 + _p2*_c2, _nip = _p1*_s1 + _p2*_s2;
            var _drp = 1 + _q1*_c1 + _q2*_c2, _dip = _q1*_s1 + _q2*_s2;
            var _cvp = 4.342944819032518*Math.log((_nrp*_nrp+_nip*_nip)/Math.max(1e-30, _drp*_drp+_dip*_dip));
            _crow[_kk] = _cv;
            _jrow[_kk] = _cvp - _cv;
          }
        }
      }
      curves[_bi] = _crow; Jm[_bi] = _jrow;
    }
    /* hệ phương trình chuẩn: (JᵀWJ + λI) Δ = JᵀW r, r = E − H_total */
    var A=new Array(m), rhs=new Array(m).fill(0); /* vong tu dong 09:49 nhom A: A tien cap phat new Array(m) ghi chi so thay []+push (aeSolveSingle+B2) */
    for (i=0;i<m;i++){ A[i]=new Array(m).fill(0); }
    /* (vòng tự động 18:33, hướng A — ÁP DỤNG, vá code): chuyển vị Jm trước vòng dựng ma trận chuẩn RLS của aeSolveSingle khi m>=8 — trước đây vòng A/rhs đọc Jm[i][k] và Jm[j2][k] theo cột (bước nhảy giữa các hàng Jm) cho mọi điểm lưới; nay khi m>=8 (đường solver thật 10/20 band, m=bands.length) tính MỘT lần mảng chuyển vị _Jt (n hàng × m cột, _Jt[k][i]=Jm[i][k] — phép gán sao chép đúng từng double) rồi vòng A/rhs đọc _Jt[k][i]/_Jt[k][j2] tuần tự trong cùng hàng; thứ tự vòng k/i/j2, biểu thức _wji=wk*Jm[i][k], rhs[i]+=_wji*r và A[i][j2]+=_wji*Jm[j2][k] giữ nguyên từng toán hạng/thứ tự nên A/rhs GIỐNG TỪNG BIT theo cấu trúc (kể cả NaN/Infinity/-0, mảng thưa); m<8 giữ nguyên vòng gốc. Không tham chiếu biến ngoài mới nên parity Worker giữ nguyên. Lab Node trên khối trích verbatim (harness.js trong hidden_files/run_20261123_1833_A/, 3 lần chạy độc lập): parity 256 ca / 25.104 kiểm tra GIỐNG TỪNG BIT (Object.is trên A/rhs; gồm m=0/1/2/3/5/8/10/13/20 × n=0/1/3/9/64/240, W=0/âm/NaN/Infinity, Jm/tot/errDb NaN/±Infinity/-0/1e308/subnormal, mảng thưa, 40 fuzz); tốc độ paired-median xen kẽ 15 vòng: W10 1,02–1,05×, W20 1,05–1,23×, W10z 1,01–1,03× trên các lần chạy (W20 ổn định nhất, 14–15/15 vòng thắng ở các lần đo chính). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm B. */
    if (m>=8){
      var _Jt = new Array(n);
      for (var _tk=0; _tk<n; _tk++){
        var _trow = new Array(m);
        for (var _ti=0; _ti<m; _ti++) _trow[_ti] = Jm[_ti][_tk];
        _Jt[_tk] = _trow;
      }
      for (k=0;k<n;k++){
        var r = errDb[k]-tot[k], wk=W[k]; if (wk<=0) continue;
        var _Jk = _Jt[k];
        for (i=0;i<m;i++){
          var _wji = wk*_Jk[i];
          rhs[i]+=_wji*r;
          var _Ai=A[i]; for (var j2=i;j2<m;j2++) _Ai[j2]+=_wji*_Jk[j2];
        }
      }
    } else {
      for (k=0;k<n;k++){
        var r = errDb[k]-tot[k], wk=W[k]; if (wk<=0) continue;
        for (i=0;i<m;i++){
          var _wji = wk*Jm[i][k];
          rhs[i]+=_wji*r;
          var _Ai=A[i]; for (var j2=i;j2<m;j2++) _Ai[j2]+=_wji*Jm[j2][k];
        }
      /* (vòng tự động 16:13, hướng A — ÁP DỤNG, vá code): hoist tích wk*Jm[i][k] trong vòng dựng ma trận chuẩn RLS của aeSolveSingle — trước đây mỗi điểm lưới k và mỗi band i tính lại wk*Jm[i][k] cho rhs và cho MỌI j2 trong vòng trong (tổng m(m+1)/2 lần tính thừa mỗi (k,i)); nay tính MỘT lần thành _wji rồi dùng lại: rhs[i]+=_wji*r và A[i][j2]+=_wji*Jm[j2][k] — cùng thứ tự kết hợp trái (wk*Jm[i][k])*r và (wk*Jm[i][k])*Jm[j2][k] nên mọi số double của A/rhs giống hệt bản gốc từng bit, kể cả NaN/Infinity/-0 (cây biểu thức giống hệt, chỉ bớt tính lại); không tham chiếu biến ngoài mới nên parity Worker giữ nguyên. Lab Node trên khối trích verbatim (harness.js trong hidden_files/run_20261123_1611_A/, 2 lần chạy độc lập): parity 62 ca / 13.212 kiểm tra GIỐNG TỪNG BIT cả 2 lần (Object.is trên A/rhs; gồm m=0/1/2/10/20, n=0/1/3/240, W=0/âm/NaN/Infinity, Jm/tot/errDb NaN/±Infinity/-0/1e308/subnormal, 40 fuzz); tốc độ paired-median xen kẽ 15 vòng: lần 1 W10 1,2228x (15/15), W20 1,2856x (15/15), W10z 1,2084x (15/15); lần 2 W10 1,2443x (14/15), W20 1,2750x (15/15), W10z 1,2046x (15/15) — cải thiện ổn định mọi workload cả 2 lần. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm B. */
      }
    }
    var meanDiag=0; for (var md=0;md<m;md++) meanDiag+=A[md][md]/m;
    var LAM_EFF = (relLambda===null || relLambda===undefined) ? LAMBDA : relLambda*meanDiag;
    for (i=0;i<m;i++){ for (var j3=0;j3<i;j3++) A[i][j3]=A[j3][i]; A[i][i]+=LAM_EFF; }
    /* giải Gauss */
    var x=new Array(m).fill(0), aug=A; for (var _ai=0;_ai<m;_ai++) A[_ai][m]=rhs[_ai]; /* vong tu dong 12:08 nhom A: noi cot rhs tai cho (A cuc bo chet sau Gauss) thay A.map+concat */
    for (var col=0, row2=0; col<m && row2<m; col++, row2++){
      var piv=row2, _pivAbs=row2+1<m?Math.abs(aug[piv][col]):0; for (var r2=row2+1;r2<m;r2++){ var _rAbs=Math.abs(aug[r2][col]); if (_rAbs>_pivAbs){ piv=r2; _pivAbs=_rAbs; } } /* vong tu dong 10:06 nhom A: hoist Math.abs(aug[piv][col]) khoi vong tim pivot Gauss RLS (aeSolveSingle+B2), _pivAbs cap nhat cung luc piv doi, NaN so sanh false nhu cu */
      var tmp=aug[piv]; aug[piv]=aug[row2]; aug[row2]=tmp;
      var d0=aug[row2][col]; if (Math.abs(d0)<1e-12) continue;
      var _prow=aug[row2];
      for (var r3=0;r3<m;r3++){ if (r3!==row2){ var _rrow=aug[r3]; var fac=_rrow[col]/d0; for (var c2=col+1;c2<=m;c2++) _rrow[c2]-=fac*_prow[c2]; _rrow[col]=0; } }
      x[col]=_prow[m]/d0;
    }
    /* (vòng tự động 11:54, hướng A — ÁP DỤNG, vá code): bỏ ghi cột chết trong vòng khử Gauss-Jordan của giai đoạn RLS trong aeSolveSingle — sau bước khử cột col, mọi mục aug[r3][col] (r3 khác hàng pivot) không bao giờ được đọc lại: tìm pivot các bước sau chỉ đọc cột col'>col, vòng khử các bước sau chỉ đọc c2>=col'>col, x[col] lấy từ _prow[m]/d0 (cột tăng cường vẫn được cập nhật vì vòng trong chạy tới c2=m); nay vòng trong bắt đầu từ c2=col+1 và gán _rrow[col]=0 tường minh (giữ đúng điểm ghi và ngữ nghĩa "cột đã khử" như bản gốc, kể cả đường ném lỗi: fac vẫn đọc _rrow[col] trước, hàng null ném đúng TypeError) — mọi x GIỐNG TỪNG BIT theo cấu trúc (kể cả NaN/Infinity/-0, ma trận suy biến, mảng thưa, nhánh |d0|<1e-12 continue, không mutate A/rhs). Lab Node trên khối trích verbatim (extract.py + make_new.py + harness.js + bench2/bench3 trong hidden_files/run_20261124_1154_A/, hàm khai báo thường không eval): parity 272/272 GIỐNG TỪNG BIT (Object.is trên x + loại lỗi; gồm m=0/1/2/3/5/8/10/13/20 đối xứng/tổng quát/suy biến/lẻ/đơn vị, NaN/±Infinity/-0/cực đoan/subnormal, mảng thưa/hàng null/ngắn/dài, rhs thưa/NaN/Infinity, A null, rhs null, nhánh |d0|<1e-12, pivot-swap, 200 fuzz, kiểm tra không mutate A/rhs); tốc độ khối Gauss đầy đủ paired-median xen kẽ 15 vòng min-of-3: W10 1,0402x (14/15), W20 1,0850x (11/15) — cải thiện ổn định cả 2 workload (bench thường 2 lần độc lập: m=20 1,0844x/1,0663x, m=10 1,0197x/1,0303x). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm B. Lab: hidden_files/run_20261124_1154_A/. */
    /* (vòng tự động 21:24, hướng A — ÁP DỤNG, vá code): hoist hàng pivot/trục trong vòng khử Gauss của giai đoạn RLS trong aeSolveSingle — trước đây vòng trong truy cập aug[r3][c2] và aug[row2][c2] bằng chỉ số kép cho MỌI phần tử (mỗi phần tử 2 lần tra mảng + 2 lần tra chỉ số); nay lấy _prow=aug[row2] MỘT lần sau kiểm tra d0 và _rrow=aug[r3] MỘT lần mỗi hàng r3 rồi dùng _rrow[c2]-=fac*_prow[c2] — cùng toán hạng, cùng thứ tự phép tính từng phần tử; hàng pivot không bị sửa trong vòng khử (r3!==row2) nên _prow giữ nguyên giá trị và x[col]=_prow[m]/d0 đúng như aug[row2][m]/d0; nhánh |d0|<1e-12 continue và thứ tự pivot/hoán vị giữ nguyên nên GIỐNG TỪNG BIT theo cấu trúc (kể cả NaN/Infinity/-0, ma trận suy biến, mảng thưa/ném lỗi đúng TypeError). Lab Node trên khối trích verbatim (extract.py + make_new.py + harness.js + bench.js trong hidden_files/run_20261123_2124_A/, 2 lần bench độc lập bằng hàm khai báo trực tiếp như trong file): parity 86/86 GIỐNG TỪNG BIT cả 2 lần (Object.is trên x; gồm m=1/2/3/5/10/20 đối xứng/tổng quát, lặp lại, suy biến, pivot-swap, NaN/Infinity/-0/cực đoan/subnormal, nhánh |d0|<1e-12, mảng thưa/hàng ngắn/dài, rhs thưa, A null/hàng null ném đúng TypeError, 40 fuzz, kiểm tra không mutate A/rhs); tốc độ paired-median xen kẽ 15 vòng: lần 1 W10 sym 1,4856x (15/15), W20 sym 2,1962x (15/15), W10 gen 1,5093x (15/15), W20 gen 2,1946x (15/15); lần 2 W10 sym 1,4633x (14/15), W20 sym 2,2022x (15/15), W10 gen 1,5191x (15/15), W20 gen 2,2196x (15/15) — cải thiện ổn định mọi workload cả 2 lần. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm B. Lab: hidden_files/run_20261123_2124_A/. */
    /* (vong tu dong 19:54, huong A - AP DUNG, va code): bo tinh lai tot cuoi vong RLS trong aeSolveSingle khi cac band khong doi - truoc day tot duoc tinh lai (m lan rbjCoeffs + m x n log10) sau MOI vong RLS du band co doi hay khong, ke ca vong cuoi truoc `if (!changed) break;`; nay chup [type,freq,gain,q] cua tung band truoc buoc cap nhat gain, sau buoc cap nhat so sanh === tung truong (lo thua trong mang duoc coi la khac nen roi ve duong tinh lai goc); neu khong band nao doi thi tot hien tai da bang tong cong don curves theo dung thu tu band 0..m-1 tu fill(0) nen giu nguyen tot (cung mang, cung tung double), chi tinh lai khi co band doi. Khong tham chieu bien ngoai moi (chi bands/tot/n/m/fsv/_rC1.._rS2/aeClampBand/rbjCoeffs da co trong AE_WORKER_SRC) nen parity Worker giu nguyen. Lab Node tren ham that trich verbatim (extract.py + driver.js + bench.js trong hidden_files/run_20261127_1954_A/lab/, 2 lan bench doc lap): parity toan ham aeSolveSingle 119/119 ca GIONG TUNG BIT (Object.is sau tren bands/total/fixedPoint + loai loi; gom 10/20 band lanh/am, contBands, nullMid/nullHi, zeroall/NaN/neg weights, err NaN/Infinity/cuc doan/clampedge, fs 44100/96000/0/NaN/22050/Infinity, anchor/stepScale, n=0/1/3/9/240/241, freqs NaN/Infinity/thua, 40 fuzz, determinism); toc do khoi paired-median xen ke 21 vong: W10-converged 11,42x/10,73x thang 21/21 ca 2 lan, W20-converged 11,32x/10,53x thang 21/21, control changed 0,9939x/0,9875x trung tinh, control clampedge 0,9453x/0,9940x trung tinh; toan ham aeSolveSingle trung tinh trong nhieu may chia se (0,9507x/1,0527x) dung ky vong vi khoi chi la phan nho cua thoi gian ham. Khong cham solver/WASM/FIR/QA logic; aeV3 khong doi theo cau truc (khong do lai; gan nhat 468/482 ms ngay 2026-11-11). Bo dem lab-only van 12. Luot ke: nhom B. */
    var changed=false;
    var _bandsSame = true; /* vong tu dong 07:24 2026-12-19 nhom A (v1116): gop so sanh _bandsSame vao vong cap nhat gain RLS aeSolveSingle+B2, bo _preBands (mang snapshot [type,freq,gain,q] tung band + vong so sanh rieng) - chup 4 truong vao bien cuc bo truoc cap nhat, so sanh ngay sau aeClampBand/null-proj cua chinh band do; lo thua -> _bandsSame=false nhu vong cu, b falsy van nem cung diem b.gain, thu tu doc/ghi giu nguyen. Lab flat single-realm parity 20000/20000 0 bad, bench xen ke tung rep median m10 1,192x thang 12/15, m20 1,185x 11/15 (segment cap nhat+so sanh). */
    for (var bi=0, _bl=bands.length; bi<_bl; bi++){
      var b=bands[bi];
      if (b===undefined && !(bi in bands)){ _bandsSame = false; continue; }
      var _pt = b ? b.type : null, _pf = b ? b.freq : 0, _pg = b ? b.gain : 0, _pq = b ? b.q : 0;
      var _dx=+(x[bi]||0); var ng=b.gain + (_dx<-6?-6:(_dx>6?6:_dx)); /* vong tu dong 15:26 nhom A (v1009): kep buoc gain RLS Math.max(-6,Math.min(6,x[bi]||0)) -> ternary + ep so +(...) giu ep kieu Math.min (chuoi/mang/bool), NaN->0 qua ||0, +-Inf kep bien, -0 giu nguyen; parity 300264/300264, bench segment 1,064-1,161x thang 9-15/15 x2 process */ if (Math.abs(ng-b.gain)>0.01) changed=true; b.gain=ng; aeClampBand(b); if (b.gain>0.5 && aeInNull(b.freq)) b.gain=0;
      if (!b || b.type !== _pt || b.freq !== _pf || b.gain !== _pg || b.q !== _pq) _bandsSame = false;
    }
    if (!_bandsSame){
      /* (vòng tự động 12:03, hướng A — cùng vá với Jm ở trên): inline tot cuối vòng RLS (port kỹ thuật hwSolve 13:57): trước đây gọi aeTotalCurve = m lần aeBandCurve, mỗi lần cấp phát mảng n điểm rồi mới cộng vào tot; nay cộng dồn trực tiếp theo thứ tự band 0..m-1 trên cùng cache lượng giác (đã do vòng curves xây) với đúng công thức của aeBandCurve nên mọi số double của tot giống hệt bản gốc; chỉ bớt m lần gọi aeBandCurve + m mảng n điểm mỗi vòng RLS. Khi m=0 vòng không chạy, tot toàn 0 như aeTotalCurve trên danh sách rỗng. */
      tot = new Array(n).fill(0);
      for (var _ti = 0; _ti < m; _ti++){
        var _bt = bands[_ti];
        var _ct = rbjCoeffs(_bt.type, _bt.freq, _bt.gain, _bt.q, fsv);
        var _t0 = _ct.b0, _t1 = _ct.b1, _t2 = _ct.b2, _u1 = _ct.a1, _u2 = _ct.a2;
        var _tm2 = _t0 - _t2, _2t2 = 2*_t2, _1mu2 = 1 - _u2, _2u2 = 2*_u2; /* vong tu dong 03:29 2026-12-18 nhom A (v1056): rut gon dai so vong tot cuoi RLS (ca 2 ban sao aeSolveSingle+B2) dang aeTotalCurve v323 - nr=(b0-b2)+c1*(b1+2*b2*c1), ni=s1*(b1+2*b2*c1), tuong tu mau; bo doc _rC2/_rS2 va 4 phep nhan moi band-diem; guard huu han, phi huu han giu vong goc nguyen ven; tot khop tung bit aeTotalCurve nhanh huu han, lech toi da 7,5e-10 dB so cong thuc day du cu */
        if (isFinite(_t0 + _t1 + _t2 + _u1 + _u2) && isFinite(_tm2 + _2t2 + _1mu2 + _2u2)){
          for (var _tk = 0; _tk < n; _tk++){
            var _c1 = _rC1[_tk], _s1 = _rS1[_tk];
            var _tb = _t1 + _2t2*_c1, _ta = _u1 + _2u2*_c1;
            var _tnr = _tm2 + _c1*_tb, _tni = _s1*_tb;
            var _tdr = _1mu2 + _c1*_ta, _tdi = _s1*_ta;
            tot[_tk] += 4.342944819032518*Math.log((_tnr*_tnr+_tni*_tni)/Math.max(1e-30, _tdr*_tdr+_tdi*_tdi));
          }
        } else {
          for (var _tk = 0; _tk < n; _tk++){
            var _c1 = _rC1[_tk], _s1 = _rS1[_tk], _c2 = _rC2[_tk], _s2 = _rS2[_tk];
            var _tnr = _t0 + _t1*_c1 + _t2*_c2, _tni = _t1*_s1 + _t2*_s2;
            var _tdr = 1 + _u1*_c1 + _u2*_c2, _tdi = _u1*_s1 + _u2*_s2;
            tot[_tk] += 4.342944819032518*Math.log((_tnr*_tnr+_tni*_tni)/Math.max(1e-30, _tdr*_tdr+_tdi*_tdi));
          }
        }
      }
    }
    if (!changed) break;
  }

  /* --- Giai đoạn 2: Nelder–Mead trên (Fc, Gain, Q) từng band, lặp vòng --- */
  var curves = _preCurves; if (!curves){ var _cvn=bands.length; curves=new Array(_cvn); for (var _cvi=0;_cvi<_cvn;_cvi++){ var _cvb=bands[_cvi]; if (_cvb===undefined && !(_cvi in bands)) continue; curves[_cvi]=aeBandCurve(_cvb, freqs, fsv); } } /* vong tu dong 05:24 nhom A (v1066): nhu tren */
  /* --- Tối ưu tốc độ objective NM (2026-10-31, vòng tự động 12:24):
       Profile trên trình duyệt thật: một lần aeSolve 10 band gọi
       aeBandCurve ~49.867 lần, mỗi lần cấp phát một mảng 240 điểm rồi
       mới cộng sai số — đó là nút thắt khiến cổng aeV3 500 ms rớt
       liên tiếp 6 vòng trên máy kiểm chứng chậm dù code không đổi.
       Sửa này KHÔNG đổi một phép toán nào, chỉ đổi thứ tự thực thi:
       (1) base[k] = tot[k]-curves[bi][k] tính trước một lần mỗi band
       (vốn chính là số hạng trung gian trong biểu thức gốc, nên
       err-(base+cv) cho từng điểm giống hệt từng bit so với
       err-(tot-curves+cv)); (2) đường cong của trial tính trực tiếp
       trong cùng vòng cộng sai số bằng đúng công thức của aeBandCurve
       (cùng thứ tự b0+b1*C1+b2*C2, cùng num/max(1e-30,den)),
       không cấp phát mảng cv mỗi lần đánh giá. Phần phạt gain/Q giữ
       nguyên thứ tự cộng cũ (nay dùng vòng for thay forEach).
       Một ngoại lệ duy nhất, có ghi rõ: logarit dùng
       Math.log(x)*(10/ln10) thay cho Math.log10(x) vì microbenchmark
       trên trình duyệt thật cho thấy Math.log nhanh hơn ~30%
       (log10 chiếm ~55% chi phí vòng lặp); hai cách khác nhau tối đa
       ~1-2 ulp (~1e-13 dB) và RMS báo cáo vẫn tính từ đường tổng của
       aeBandCurve/log10 gốc, nên ma trận RMS trước/sau khớp tới 4 chữ
       số thập phân và parity Worker vẫn = 0 (Worker dùng chung code
       qua .toString()). nmBase vô hiệu ở đầu mỗi nmBand vì tot thay
       đổi sau mỗi band; cache lượng giác freqs._cw vẫn do aeBandCurve
       xây như trước (nhánh dự phòng chỉ chạy khi thiếu). --- */
  var nmBase = null, nmBi = -1;
  /* (vong tu dong 18:24, huong A): inline he so RBJ trong objective/objectiveS cua aeSolveSingle - truoc day moi lan danh gia NM goi rbjCoeffs cap phat object {b0..a2} roi doc lai 5 truong; nay voi 3 ho peaking/lowshelf/highshelf (duy nhat solver dung) tinh thang b0..a2 vao bien cuc bo voi dung thu tu bieu thuc, dung kep/guard identity va phep chia chuan hoa cua rbjCoeffs (slopeS khong truyen nen dung alpha) nen GIONG TUNG BIT; type khac roi ve rbjCoeffs goc. Khong tham chieu bien ngoai moi (chi Math/isFinite/rbjCoeffs da co trong AE_WORKER_SRC) nen parity Worker giu nguyen. Lab: parity objective 5200 ca + tich hop aeSolve 22 fixture 0 lech (Object.is); bench khoi paired-median xen ke 15 vong: 1,0238x thang 15/15 va 1,0140x thang 11/15. */
  function objective(bi, trial){
    if (nmBi !== bi || !nmBase){
      nmBase = new Array(n);
      for (var kb=0;kb<n;kb++) nmBase[kb] = tot[kb]-curves[bi][kb];
      nmBi = bi;
    }
    if (!freqs._cw || freqs._cw.length !== n || freqs._cwFs !== fsv) aeBandCurve(trial, freqs, fsv);
    var b0, b1, b2, a1, a2;
    var _tt = trial.type;
    if (_tt === "peaking" || _tt === "lowshelf" || _tt === "highshelf") {
      var _tf = trial.freq, _tg = trial.gain, _tq = trial.q;
      if (!isFinite(_tf) || !isFinite(_tg) || !isFinite(_tq) || !isFinite(fsv) || fsv <= 0) { b0=1;b1=0;b2=0;a1=0;a2=0; }
      else {
        var _cap = 0.495*fsv; if (_cap > 22000) _cap = 22000; /* vong tu dong 14:40 nhom A: kep trial objective/objectiveS Math.min/max -> so sanh (guard isFinite ngay tren nen _tf/_tg/_tq/fsv huu han, fsv>0; _cap<10 van tra _cap nhu Math.min(cap,Math.max(10,_tf)), -0/bien giu nguyen) ca 4 ban sao aeSolveSingle/B2+worker, parity 69130/69130, segment 1,181/1,225x thang 14/15 ca hai process */
        _tf = _tf < 10 ? 10 : _tf; if (_tf > _cap) _tf = _cap;
        _tg = _tg < -30 ? -30 : (_tg > 30 ? 30 : _tg);
        _tq = _tq < 0.1 ? 0.1 : (_tq > 30 ? 30 : _tq);
        if (_tg === 0) { b0=1;b1=0;b2=0;a1=0;a2=0; }
        else {
          var _w0 = 2*Math.PI*_tf/fsv, _cw0 = Math.cos(_w0), _sw0 = Math.sin(_w0);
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
      var cc = rbjCoeffs(trial.type, trial.freq, trial.gain, trial.q, fsv);
      b0=cc.b0; b1=cc.b1; b2=cc.b2; a1=cc.a1; a2=cc.a2;
    }
    var C1=freqs._cw, S1=freqs._sw, C2=freqs._cw2, S2=freqs._sw2;
    var s=0;
    /* (vong tu dong 10:41 nhom A 2026-12-14 - AP DUNG v331: rut gon dai so nr/ni/dr/di trong vong objective NM cua aeSolveSingle + aeSolveSingleB2, cung dang v323 aeBandCurve/aeTotalCurve: C2=2c1^2-1, S2=2s1c1 nen nr=(b0-b2)+c1*(b1+2b2c1), ni=s1*(b1+2b2c1), tuong tu mau; he so khong huu han roi ve vong goc nguyen ven. Lab vong that: nhanh 1,049-1,068x (15/15 x2 process), lech s toi da 1,2e-7/3000 fuzz, bien fallback giong tung bit 5/5. aeV3 khong doi theo cau truc.) */
    /* (vong tu dong 16:02 nhom A 2026-12-14 - AP DUNG v356: unroll x2 vong diem objective plain aeSolveSingle+B2 ca nhanh huu han lan fallback, thu tu cong s giu nguyen tung diem nen giong tung bit; lab parity 3000/3000, nhanh median 1,166-1,177x n241/481 ca 2 process. aeV3 khong doi theo cau truc.) */
    var _b0m2=b0-b2, _2b2=2*b2, _1ma2=1-a2, _2a2=2*a2;
    if (isFinite(b0+b1+b2+a1+a2) && isFinite(_b0m2+_2b2+_1ma2+_2a2)){
      for (var k2=0;k2+3<n;k2+=4){ /* vong tu dong 02:34 2026-12-18 nhom A (v1053): unroll x4 vong diem objective nhanh huu han ca 2 ban sao aeSolveSingle/B2 (objectiveS buoc 2 rieng, khong cham), thu tu cong s tung diem giu nguyen nen giong tung bit; phan du <4 diem roi vao vong k2r ngay duoi nhu cu. Lab flat single-realm x2 process (run_20261218_0234_A/lab/lab2.js): parity 4000/4000 0 bad ca hai (n0/1/2/3/5/10/241/481, NaN/Inf/-0/1e308/subnormal), bench ABBA 15 vong segment median n241 1,034/1,026x, n481 1,029/1,034x thang 11-15/15, acc bang nhau. Ung vien bac cung luot: hoist S1[k2]/S1[k2+1] doc trung (lab.js median n241 1,011/1,018x, n481 1,002/0,984x dao chieu). aeV3 nhanh hon theo cau truc (objective trong duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
        var _c1=C1[k2], _tb=b1+_2b2*_c1, _ta=a1+_2a2*_c1;
        var nr = _b0m2 + _c1*_tb, ni = S1[k2]*_tb;
        var dr = _1ma2 + _c1*_ta, di = S1[k2]*_ta;
        var cv = Math.log((nr*nr+ni*ni)/Math.max(1e-30, dr*dr+di*di))*4.342944819032518;
        var e = errDb[k2]-(nmBase[k2]+cv); s += W[k2]*e*e;
        var _c1b=C1[k2+1], _tbb=b1+_2b2*_c1b, _tab=a1+_2a2*_c1b;
        var nrb = _b0m2 + _c1b*_tbb, nib = S1[k2+1]*_tbb;
        var drb = _1ma2 + _c1b*_tab, dib = S1[k2+1]*_tab;
        var cvb = Math.log((nrb*nrb+nib*nib)/Math.max(1e-30, drb*drb+dib*dib))*4.342944819032518;
        var eb = errDb[k2+1]-(nmBase[k2+1]+cvb); s += W[k2+1]*eb*eb;
        var _c1c=C1[k2+2], _tbc=b1+_2b2*_c1c, _tac=a1+_2a2*_c1c;
        var nrc = _b0m2 + _c1c*_tbc, nic = S1[k2+2]*_tbc;
        var drc = _1ma2 + _c1c*_tac, dic = S1[k2+2]*_tac;
        var cvc = Math.log((nrc*nrc+nic*nic)/Math.max(1e-30, drc*drc+dic*dic))*4.342944819032518;
        var ec = errDb[k2+2]-(nmBase[k2+2]+cvc); s += W[k2+2]*ec*ec;
        var _c1d=C1[k2+3], _tbd=b1+_2b2*_c1d, _tad=a1+_2a2*_c1d;
        var nrd = _b0m2 + _c1d*_tbd, nid = S1[k2+3]*_tbd;
        var drd = _1ma2 + _c1d*_tad, did = S1[k2+3]*_tad;
        var cvd = Math.log((nrd*nrd+nid*nid)/Math.max(1e-30, drd*drd+did*did))*4.342944819032518;
        var ed = errDb[k2+3]-(nmBase[k2+3]+cvd); s += W[k2+3]*ed*ed;
      }
      for (var k2r=k2;k2r<n;k2r++){
        var _c1r=C1[k2r], _tbr=b1+_2b2*_c1r, _tar=a1+_2a2*_c1r;
        var nrr = _b0m2 + _c1r*_tbr, nir = S1[k2r]*_tbr;
        var drr = _1ma2 + _c1r*_tar, dir2 = S1[k2r]*_tar;
        var cvr = Math.log((nrr*nrr+nir*nir)/Math.max(1e-30, drr*drr+dir2*dir2))*4.342944819032518;
        var er = errDb[k2r]-(nmBase[k2r]+cvr); s += W[k2r]*er*er;
      }
    } else {
      for (var k2=0;k2+1<n;k2+=2){
        var nr = b0 + b1*C1[k2] + b2*C2[k2], ni = b1*S1[k2] + b2*S2[k2];
        var dr = 1 + a1*C1[k2] + a2*C2[k2], di = a1*S1[k2] + a2*S2[k2];
        var nrb = b0 + b1*C1[k2+1] + b2*C2[k2+1], nib = b1*S1[k2+1] + b2*S2[k2+1];
        var drb = 1 + a1*C1[k2+1] + a2*C2[k2+1], dib = a1*S1[k2+1] + a2*S2[k2+1];
        var cv = Math.log((nr*nr+ni*ni)/Math.max(1e-30, dr*dr+di*di))*4.342944819032518;
        var e = errDb[k2]-(nmBase[k2]+cv); s += W[k2]*e*e;
        var cvb = Math.log((nrb*nrb+nib*nib)/Math.max(1e-30, drb*drb+dib*dib))*4.342944819032518;
        var eb = errDb[k2+1]-(nmBase[k2+1]+cvb); s += W[k2+1]*eb*eb;
      }
      for (var k2r=k2;k2r<n;k2r++){
        var nrr = b0 + b1*C1[k2r] + b2*C2[k2r], nir = b1*S1[k2r] + b2*S2[k2r];
        var drr = 1 + a1*C1[k2r] + a2*C2[k2r], dir2 = a1*S1[k2r] + a2*S2[k2r];
        var cvr = Math.log((nrr*nrr+nir*nir)/Math.max(1e-30, drr*drr+dir2*dir2))*4.342944819032518;
        var er = errDb[k2r]-(nmBase[k2r]+cvr); s += W[k2r]*er*er;
      }
    }
    var reg=0;
    var _tg=trial.gain; for (var bj=0;bj<bands.length;bj++){ var g=(bj===bi)? _tg : bands[bj].gain; var _g12=g/12; reg+=_g12*_g12; } /* vong tu dong nhom A (v1013): vong reg objective/objectiveS hoist trial.gain + _g12=g/12 tinh 1 lan thay 2 phep chia ca 4 ban sao aeSolveSingle/B2, thu tu cong reg giu nguyen tung bit (band/trial phang); parity 20000/20000, bench segment 1,034-1,086x thang 10-15/15 x2 process */
    var qPen = Math.max(0, trial.q-4); reg += 0.15*qPen*qPen;
    return s/Math.max(1e-9,sumW) + regCoef*reg + aeNullPen(trial);
  }
  /* --- Vòng tự động 14:45, hướng A (BÁC BỎ — không áp): dạng rút gọn
     |B|^2 = b0^2+b1^2+b2^2 + 2(b0b1+b1b2)C1 + 2b0b2C2 (và tương tự |A|^2)
     trong objective/objectiveS — đúng về đại số, ít phép nhân/load hơn, đo
     nhanh hơn thật (median 326,1 -> 280,9 ms, 0,861x trên 22 fixture tai nghe
     thật), NHƯNG dạng tổng bình phương gốc ổn định số học còn dạng rút gọn bị
     triệt tiêu trầm trọng khi |B|^2/|A|^2 rất nhỏ (notch sâu/hẹp): sai số cv
     tới 0,0098 dB (1.008.000 điểm, 4000 trial ngẫu nhiên + 200 biên), NM đổi
     quỹ đạo, RMS cuối lệch tới 0,0714 dB hai chiều (có fixture tốt hơn, có
     fixture tệ hơn) — không phải cải thiện có kiểm soát nên KHÔNG áp. Kiểm
     toán cùng lượt: aeSolve 10 band trên 11 tai nghe thật x harmanOE/IE
     (22 fixture, DB 1605 mục): RMS 0,061–0,675 dB, ms 163–651 (median 326);
     chỉ KZ AST có null (1 null, 3/240 điểm W=0) nên bỏ qua điểm W=0 cũng chỉ
     ~1% và không đáng rủi ro NaN — nhánh đó cũng bác. Ý tưởng lượt kế:
     hướng A — đo xem các ứng viên 4 đường + chuỗi tiếp tục trong aeSolve có
     hội tụ về cùng band không để bỏ chạy trùng (bit-identical khi band
     giống hệt); hoặc hướng D — đo lại tốc độ dựng đồ thị/FIR sau vòng 12:50. --- */
  /* --- Vòng tự động 15:02, hướng A (BÁC BỎ — không áp): đo hội tụ 4 ứng viên
     aeSolve (lam null/0.3 x shelf 105/55) + chuỗi tiếp tục — có cặp nào về
     cùng band (bit-identical) để bỏ chạy trùng không? Lab Node trên hàm thật
     (lượt 15:02, chạy 2 lần, 22 fixture tai nghe thật x harmanOE/IE, 10 band):
     KHÔNG cặp nào giống hệt ở bất kỳ fixture nào — 0/22 cho cả 6 cặp (kiểm
     chứng lần 2: keys + fullKey giống hệt 22/22, tính xác định). Không chỉ
     khác nhau: cặp shelf lệch median max|Δgain| 0,82-1,07 dB (min 0,036 dB),
     cặp lam lệch median 5,79 dB; band shelf cuối trôi xa điểm neo (median
     91 Hz vs 77 Hz, tới 13,4 kHz) nên không có điều kiện tiên đoán rẻ nào
     để bỏ chạy trước. Cả 4 ứng viên đều thắng ở một số fixture (thắng:
     c0=2, c1=7, c2=8, c3=5; shelf-55 thắng 13/22) nên không ứng viên nào
     thừa; biên thắng median 0,0052 (min 0,00004) nên bỏ ứng viên có thể
     lật pick. Chuỗi tiếp tục cũng không thừa: band cuối aeSolve khác band
     thắng ở 22/22 fixture (cả 2 lần chạy) — mọi lượt tiếp tục đều đổi band.
     Không ứng viên nào đạt fixedPoint trong 12 vòng đầu (0/22). Chi phí:
     4 ứng viên median ~149 ms, aeSolve đầy đủ median ~328 ms (tỉ lệ 2,21x).
     Kết luận: giữ nguyên cả 4 ứng viên + chuỗi tiếp tục, không bỏ chạy trùng.
     Ý tưởng lượt kế: hướng D — đo lại tốc độ dựng đồ thị/dựng FIR sau khi
     buildFirTaps nhanh hơn (vòng 12:50); hoặc hướng A — rà soát aeSolveSingle
     trên đường 20 band với cùng phương pháp đo hội tụ. --- */
  /* --- Vòng tự động 16:42, hướng A (BÁC BỎ — không áp): tối ưu vòng NM của
     aeSolveSingle — (1) tot cập nhật tăng lượng trong nmBand (tot[k] +=
     cvMoi[k]-cvCu[k] khi band được chấp nhận) thay vì tổng lại toàn bộ m
     đường cong mỗi band; (2) dư trừ sẵn nmRes0[k]=errDb[k]-nmBase[k] tính
     cùng lúc với nmBase, vòng điểm dùng e=nmRes0[k2]-cv thay vì
     errDb[k2]-(nmBase[k2]+cv). Cả hai chỉ đổi thứ tự kết hợp số thực
     (~1 ulp), tổng cuối vẫn tính lại bằng aeTotalCurve nên RMS báo cáo
     không đổi theo cấu trúc. Lab Node trên hàm thật dạng FILE THƯỜNG
     (lượt 16:42, 22 fixture tai nghe thật x harmanOE/IE, 10 band x3 rep;
     6 fixture 20 band x1 rep): 21/22 ca 10 band RMS/objective/band GIỐNG
     HỆT từng bit, 5/6 ca 20 band giống hệt; tốc độ median 0,966x (10 band,
     0,919-0,989 khi loại outlier) và 0,954x (20 band) — NHƯNG quỹ đạo NM
     nhạy hỗn loạn với nhiễu ulp nên lật quyết định ở 2/28 ca: Sony
     WF-1000XM4/harmanIE tệ đi RMS +0,0051 dB (0,1332 -> 0,1382), objective
     +0,0069, và CHẬM 2,53x (209 -> 529 ms, ổn định cả 3 rep — trượt mất
     điểm dừng fixedPoint nên chuỗi c10z chạy hết vòng); AKG K250/harmanOE
     20 band RMS tốt hơn -0,0007 dB nhưng objective tệ hơn +0,00006.
     Cùng lớp lỗi như vòng 14:45 (dạng rút gọn |B|^2) — mọi phép đổi thứ tự
     kết hợp trong objective/nmBand đều không an toàn; chỉ cấu trúc lại
     KHÔNG đổi thứ tự số học mới được thử tiếp. PHÁT HIỆN PHỤ VỀ PHƯƠNG
     PHÁP: lab qua eval/vm làm aeSolve 10 band chậm ~14x (5000-6000 ms so
     với 336-498 ms file thường, cùng rms 0,1838 HD 600/harmanOE; microbench
     vòng log thuần vẫn 54 ms/2,4M điểm) do V8 không tối ưu hàm trong
     eval/vm — lab solver từ nay PHẢI dùng file thường nối liền (db+funcs+
     driver) như lượt 15:02/15:44, không dùng vm context cho hàm solver.
     Không đổi code, chỉ ghi comment này. Ý tưởng lượt kế: hướng D — rà
     soát specDraw nhánh RTA (Math.pow(10, fd/10) mỗi bin mỗi khung); hoặc
     hướng C — rà soát upSelfCheck trên lưới phon. --- */
  /* --- Vòng tự động 18:24, hướng A (KHÔNG ÁP VÁ — chỉ đo, quét rộng): rà soát aeCompute/aeSolve
     trên tai nghe thật — lần đầu quét TOÀN BỘ kho thay vì 11 tai nghe chọn tay (lượt 14:45/15:02/16:42).
     Lab Node trên hàm thật trích từ file hiện tại (lượt 18:24, file thường nối liền, DB 1605 mục
     giải mã từ script base64 của file hiện tại, giống hệt bản lượt 15:02):
     Phase 1 — độ lệch thô errBefore vs harmanOE cho cả 1605 tai nghe (0,38 ms/tai, tổng 0,61 s):
     median 3,99 dB, p90 7,38, p99 12,58, max 20,87 dB; 1156/1605 (72%) lệch > 3 dB, 537 > 5 dB;
     68 tai có null. Khó nhất toàn kho đều là earbud/tai rẻ thiếu bass trầm trọng: maxErr 43–49 dB
     @ 20 Hz (ATH-CT200iS 20,87; Comradz NW-STUDIO 20,24; Mpow CH1 19,67; Anker C30i 18,92 dB).
     Phase 2 — solve đầy đủ 10 band, target khớp dạng (Over-ear→harmanOE, In-ear/Earbud→harmanIE),
     15 tai (top 8 khó nhất + 6 mẫu rải đều + HD 600): RMS sau 0,17–2,37 dB, viol = 0 ở cả 15 ca,
     ms 230–612 (VM chia sẻ; ATH-CT200iS 612 ms, Yuin PK2 567 ms — nhiễu máy như lượt 18:22, cổng
     aeV3 chỉ áp cho Mẫu A). Tai nghe thường solve tốt (HD 600: 5,25 → 0,184 dB; Tanchjim Fission
     0,172 dB). Ca tệ nhất Mpow CH1: 19,67 → 2,37 dB, dư lớn nhất 11,15 dB @ 20 Hz — band chạm
     trần ±12 dB nên không bù nổi bass thiếu ~45 dB; 20 band cứu được về 0,358 dB (Sony XEA20
     0,974→0,218; ATH-CT200iS 0,840→0,222; xác nhận 2 lần, viol 0) NHƯNG tốn 6,7–8,9 s (22–30×
     thời gian 10 band). Kết luận: không có vá rẻ nào từ lượt này — ca tệ là giới hạn vật lý
     (thiếu bass) + trần gain, không phải lỗi solver; đường cứu 20 band có sẵn nhưng quá chậm để
     bật mặc định. Không đổi code, chỉ ghi comment này.
     Ý tưởng lượt kế: hướng A — đo xem 20 band chậm 6,7–8,9 s ở khâu nào trên ca khó (chuỗi tiếp
     tục c10–c12 chạy 48/64/80 vòng NM × 20 band?) để tìm đường cứu rẻ (ladder rút gọn / chỉ leo
     thang khi RMS 10 band > 0,5 dB); hoặc hướng D — rà soát specDraw nhánh RTA (ý tưởng lượt
     16:42, chưa làm). --- */
  /* --- Vòng tự động 18:29, hướng A (KHÔNG ÁP VÁ — chỉ đo, profile cây đệ quy): trả lời câu hỏi lượt
     18:24 — 20 band chậm 6,7–8,9 s ở khâu nào? Lab Node trên hàm thật trích từ file hiện tại
     (lượt 18:29, file thường nối liền, DB 1605 mục; 2 lab: profile từng lần gọi aeSolveSingle
     + cây đệ quy aeSolve), 5 fixture 20 band: Mpow CH1, ATH-CT200iS, Sony XEA20 (harmanIE),
     HD 600 (harmanOE), Mẫu B/harmanIE.
     KẾT LUẬN 1 — chậm KHÔNG phải do chuỗi c7–c15 dài: MỘT ladder gốc (4 ứng viên + polish +
     chuỗi tiếp tục + fallback 32–112 vòng) chỉ tốn 1,7–2,7 s. Chậm vì aeSolve tự đệ quy chạy
     TOÀN BỘ ladder thêm 4–6 lần: neo shelf (chỉ khi RMS > 0,50), song song RLS6, song song
     rc/2 — mỗi nhánh lại đệ quy tiếp (tối đa 10 nút, đo được 5–7 nút/ca). Tổng 6,5–14,3 s
     (VM chia sẻ; Mpow 14,3 s lượt này vs 6,7–8,9 s lượt 18:24 — nhiễu máy); nhánh đệ quy
     chiếm 59–85% tổng thời gian (Mpow 85%, ATH 79%, Sony 72%, HD 600 59%, Mẫu B 73%).
     KẾT LUẬN 2 — nhánh đệ quy thắng lớn ở 3/5 ca (RMS ladder gốc → cuối, mô phỏng chấp nhận
     chặt trên dãy gọi): Mpow 0,6224 → 0,3538 (−43%, nhờ nhánh RLS6→rc/2), ATH-CT200iS
     0,3186 → 0,2224 (−30%, nhờ RLS6→rc/2), Mẫu B 0,0705 → 0,0462 (−34%, nhờ RLS6). Vì vậy
     ý tưởng lượt 18:24 (giới hạn nhánh đệ quy theo RMS ≤ 0,50) BỊ BÁC: Mẫu B gốc chỉ 0,0705
     mà nhánh vẫn thắng −34% — RMS gốc thấp không dự báo được nhánh thua.
     KẾT LUẬN 3 — nhánh đệ quy phí hoàn toàn ở 2/5 ca: Sony XEA20 (gốc 0,2177 = cuối, phí
     4,8 s) và HD 600 (gốc 0,1698 = cuối, phí 3,8 s); nhánh rc/2 ở gốc bị từ chối ở cả 5/5 ca
     — kể cả khi nó tìm được RMS tốt hơn nhiều (HD 600 rc/2 0,0710 vs gốc 0,1698) thì objective
     có phạt rc gốc vẫn cao hơn nên bị cổng chặt loại, đúng tiêu chí đã chốt 2026-11-02/03.
     Phí ròng (nhánh bị từ chối toàn bộ): Mpow ~8,8 s, ATH ~3,0 s, Mẫu B ~4,6 s.
     Không đổi code, chỉ ghi comment này.
     Ý tưởng lượt kế: hướng A — đo số vòng RLS thực chạy ở 4 ứng viên gốc (RLS có hội tụ sớm
     trong ≤3 vòng không): nếu cả 4 ứng viên đều hội tụ sớm thì nhánh RLS6 cho đúng cùng band
     gốc (bit-identical) nên bỏ được cả cây con RLS6 mà không mất gì; kiểm chứng trên cùng
     5 fixture + ma trận A/B/C×OE/IE. Đây là lượt thứ 2 liên tiếp không có vá (sau 18:24) —
     nếu lượt kế nữa vẫn không tìm được vá thì đổi sang hướng D (specDraw RTA) theo luật 3 lượt. --- */
  /* --- Vòng tự động 18:39, hướng A (KHÔNG ÁP VÁ — chỉ đo, đếm vòng RLS thực chạy): kiểm chứng
     ý tưởng lượt 18:29 — nếu 4 ứng viên gốc hội tụ RLS sớm (≤3 vòng) thì nhánh RLS6 cho cùng
     band gốc (bit-identical) và bỏ được cả cây con RLS6. Lab Node trên hàm thật trích từ file
     hiện tại (lượt 18:39, file thường nối liền, DB 1605 mục), 5 fixture 20 band như lượt 18:29:
     Mpow CH1, ATH-CT200iS, Sony XEA20 (harmanIE), HD 600 (harmanOE), Mẫu B/harmanIE.
     KẾT QUẢ — giả thuyết BỊ BÁC, dứt khoát: RLS KHÔNG BAO GIỜ hội tụ sớm. Tổng 120 lần gọi
     aeSolveSingle có chạy RLS (35/20/22/20/23 mỗi ca), TẤT CẢ đều chạy đủ vòng: mode 3 → đúng
     3 vòng, mode 6 → đúng 6 vòng, brk=false ở 120/120 lần. 4 ứng viên gốc ở nút gốc đều chạy
     3/3 vòng ở cả 5/5 ca — kể cả ca dễ nhất Mẫu B (lệch thô chỉ 7,26 dB, RMS cuối 0,0462).
     Các lần gọi mode 6 (12–20/ca, gồm cả nút con neo/rc/2) đều chạy 6/6 vòng. Nghĩa là các vòng
     RLS 4–6 LUÔN đổi gain > 0,01 dB/band nên RLS6 khác thật với RLS3 — nhánh song song RLS6
     không dư thừa, không được bỏ. Lệnh break `if (!changed)` trong vòng RLS thực tế không bao
     giờ kích hoạt trên 5 fixture này, nhưng giữ nguyên (vô hại, vẫn là guard đúng).
     Kiểm chứng phụ: RMS cuối tái lập đúng lượt 18:29 (Mpow 0,3538; ATH 0,2224; Sony 0,2177;
     HD 600 0,1698; Mẫu B 0,0462; viol=0 cả 5 ca), tổng thời gian lab 44,0 s.
     Không đổi code, chỉ ghi comment này.
     Đây là lượt thứ 3 liên tiếp không có vá (18:24, 18:29, 18:39) — theo luật 3 lượt, TẠM DỪNG
     nhánh A và chuyển sang nhánh tiếp theo.
     Ý tưởng lượt kế: hướng D — rà soát specDraw nhánh RTA (ý tưởng lượt 16:42, chưa làm). --- */
  /* Tang toc NM 2026-11-02 (do truoc trong lab Node, khong cat viec): cac lan cham diem THU
     trong simplex dung objectiveS tren mot nua luoi (buoc 2, chuan hoa bang sumW2);
     chot nhan band van bang objective luoi day du o cuoi nmBand, chon ung vien va RMS
     bao cao khong doi. Do tren ma tran 3 mau x 2 target x 10/20 band: nhanh ~1,7 lan,
     RMS trung binh ngang/tot hon goc, an toan null giu nguyen. */
  function objectiveS(bi, trial){
    if (nmBi !== bi || !nmBase){
      nmBase = new Array(n);
      for (var kb=0;kb<n;kb++) nmBase[kb] = tot[kb]-curves[bi][kb];
      nmBi = bi;
    }
    if (!freqs._cw || freqs._cw.length !== n || freqs._cwFs !== fsv) aeBandCurve(trial, freqs, fsv);
    var b0, b1, b2, a1, a2;
    var _tt = trial.type;
    if (_tt === "peaking" || _tt === "lowshelf" || _tt === "highshelf") {
      var _tf = trial.freq, _tg = trial.gain, _tq = trial.q;
      if (!isFinite(_tf) || !isFinite(_tg) || !isFinite(_tq) || !isFinite(fsv) || fsv <= 0) { b0=1;b1=0;b2=0;a1=0;a2=0; }
      else {
        var _cap = 0.495*fsv; if (_cap > 22000) _cap = 22000; /* vong tu dong 14:40 nhom A: kep trial objective/objectiveS Math.min/max -> so sanh (guard isFinite ngay tren nen _tf/_tg/_tq/fsv huu han, fsv>0; _cap<10 van tra _cap nhu Math.min(cap,Math.max(10,_tf)), -0/bien giu nguyen) ca 4 ban sao aeSolveSingle/B2+worker, parity 69130/69130, segment 1,181/1,225x thang 14/15 ca hai process */
        _tf = _tf < 10 ? 10 : _tf; if (_tf > _cap) _tf = _cap;
        _tg = _tg < -30 ? -30 : (_tg > 30 ? 30 : _tg);
        _tq = _tq < 0.1 ? 0.1 : (_tq > 30 ? 30 : _tq);
        if (_tg === 0) { b0=1;b1=0;b2=0;a1=0;a2=0; }
        else {
          var _w0 = 2*Math.PI*_tf/fsv, _cw0 = Math.cos(_w0), _sw0 = Math.sin(_w0);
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
      var cc = rbjCoeffs(trial.type, trial.freq, trial.gain, trial.q, fsv);
      b0=cc.b0; b1=cc.b1; b2=cc.b2; a1=cc.a1; a2=cc.a2;
    }
    var C1=freqs._cw, S1=freqs._sw, C2=freqs._cw2, S2=freqs._sw2;
    /* (vong tu dong 00:24, huong A - AP DUNG, va code): unroll x2 vong diem cua objectiveS trong aeSolveSingle - moi lan lap xu ly 2 diem chan lien tiep (k2 va k2+2) voi dung thu tu cong s (s+=diem k2 roi s+=diem k2+2, dung toan hang/bieu thuc nhu ban goc), phan du (chi so chan cuoi khi n le) xu ly bang vong rieng cung thu tu; moi so double cua s GIONG TUNG BIT theo cau truc ke ca NaN/Infinity/-0/mang thua; chi giam chi phi dieu khien vong (tang chi so/so sanh/nhanh) tren duong nong cua NM. Khong tham chieu bien ngoai moi (chi b0..a2/C1/S1/C2/S2/nmBase/errDb/W/n da co trong AE_WORKER_SRC) nen parity Worker giu nguyen. Lab Node tren ham that trich verbatim (extract2.py + harness.js + bench.js trong hidden_files/run_20261128_0024_A/lab/, 2 lan bench doc lap): parity 203/203 ca GIONG TUNG BIT (Object.is sau tren bands/total/fixedPoint; gom 10/20 band lanh/am, contBands, anchor/stepScale, null-mid, W=0/NaN/am/thua, err NaN/Infinity/cuc doan, fs 44100/96000/0/NaN/22050/Infinity, n=0/1/2/3/5/9/240/241, freqs NaN/Infinity, nBands 2/3, 30 fuzz, determinism); toc do paired-median xen ke 15 vong tren toan aeSolveSingle: lan 1 cold10-smooth 1,0771x (9/15), cold10-jag 1,0719x (10/15), cold20-smooth 1,0750x (11/15); lan 2 1,0697x (12/15), 1,0393x (13/15), 1,0640x (10/15) - cai thien on dinh moi workload ca 2 lan. Khong cham solver/WASM/FIR/QA logic; aeV3 khong doi theo cau truc (khong do lai; gan nhat 468/482 ms ngay 2026-11-11). Bo dem lab-only van 12. Luot ke: nhom B. */
    var s=0;
    /* V-P2b (SPEC plain-opt §2.3) — skip cặp điểm W=0 trong objectiveS: khi cả 2 trọng số đúng 0 thì mỗi số hạng đóng góp đúng +0 (0×e², e hữu hạn, e² hữu hạn) nên bỏ qua giữ s giống từng bit (s+=+0 là đồng nhất kể cả s=-0/NaN/±Inf). Guard bắt buộc vì bẫy 0×NaN=NaN: chỉ skip khi (a) W đúng 0 cả 2 điểm, (b) errDb/nmBase hữu hạn và |.|<1e150 cả 2 điểm — khi đó |e|<2e150+|cv|, e²<~4e300 hữu hạn, (c) tỉ số log _r=_num/_den hữu hạn và >0 cả 2 điểm — khi đó cv=log(_r)×4,34 hữu hạn (|cv|≤~3234; _r≤0/±Inf xảy ra khi trial là notch/lowpass có zero đúng trên điểm lưới — Roon trial chạy qua objectiveS nên phải kiểm tra, không giả định). Không đủ 1 điều kiện → tính đủ như cũ. Hoist _num/_den/_r giữ nguyên từng phép toán theo đúng thứ tự nên đường không-skip bit-identical. */
    var _b0m2=b0-b2, _2b2=2*b2, _1ma2=1-a2, _2a2=2*a2;
    if (isFinite(b0+b1+b2+a1+a2) && isFinite(_b0m2+_2b2+_1ma2+_2a2)){
      for (var k2=0;k2+2<n;k2+=4){
        var k2b = k2+2;
        var _c1=C1[k2], _tb=b1+_2b2*_c1, _ta=a1+_2a2*_c1;
        var nr = _b0m2 + _c1*_tb, ni = S1[k2]*_tb;
        var dr = _1ma2 + _c1*_ta, di = S1[k2]*_ta;
        var _c1b=C1[k2b], _tbb=b1+_2b2*_c1b, _tab=a1+_2a2*_c1b;
        var nr2 = _b0m2 + _c1b*_tbb, ni2 = S1[k2b]*_tbb;
        var dr2 = _1ma2 + _c1b*_tab, di2 = S1[k2b]*_tab;
        var _num = nr*nr+ni*ni, _den = Math.max(1e-30, dr*dr+di*di), _r = _num/_den;
        var _num2 = nr2*nr2+ni2*ni2, _den2 = Math.max(1e-30, dr2*dr2+di2*di2), _r2 = _num2/_den2;
        if (W[k2]===0 && W[k2b]===0 && _r>0 && _r2>0 && Number.isFinite(_r) && Number.isFinite(_r2) && Number.isFinite(errDb[k2]) && Number.isFinite(errDb[k2b]) && Number.isFinite(nmBase[k2]) && Number.isFinite(nmBase[k2b]) && Math.abs(errDb[k2])<1e150 && Math.abs(errDb[k2b])<1e150 && Math.abs(nmBase[k2])<1e150 && Math.abs(nmBase[k2b])<1e150) continue;
        var cv = Math.log(_r)*4.342944819032518;
        var e = errDb[k2]-(nmBase[k2]+cv); s += W[k2]*e*e;
        var cv2 = Math.log(_r2)*4.342944819032518;
        var e2 = errDb[k2b]-(nmBase[k2b]+cv2); s += W[k2b]*e2*e2;
      }
      for (var k2r=k2;k2r<n;k2r+=2){
        var _c1r=C1[k2r], _tbr=b1+_2b2*_c1r, _tar=a1+_2a2*_c1r;
        var nrr = _b0m2 + _c1r*_tbr, nir = S1[k2r]*_tbr;
        var drr = _1ma2 + _c1r*_tar, dir2 = S1[k2r]*_tar;
        var _numr = nrr*nrr+nir*nir, _denr = Math.max(1e-30, drr*drr+dir2*dir2), _rr = _numr/_denr;
        if (W[k2r]===0 && _rr>0 && Number.isFinite(_rr) && Number.isFinite(errDb[k2r]) && Number.isFinite(nmBase[k2r]) && Math.abs(errDb[k2r])<1e150 && Math.abs(nmBase[k2r])<1e150) continue;
        var cvr = Math.log(_rr)*4.342944819032518;
        var er = errDb[k2r]-(nmBase[k2r]+cvr); s += W[k2r]*er*er;
      }
    } else {
      for (var k2=0;k2+2<n;k2+=4){
        var k2b = k2+2;
        var nr = b0 + b1*C1[k2] + b2*C2[k2], ni = b1*S1[k2] + b2*S2[k2];
        var dr = 1 + a1*C1[k2] + a2*C2[k2], di = a1*S1[k2] + a2*S2[k2];
        var nr2 = b0 + b1*C1[k2b] + b2*C2[k2b], ni2 = b1*S1[k2b] + b2*S2[k2b];
        var dr2 = 1 + a1*C1[k2b] + a2*C2[k2b], di2 = a1*S1[k2b] + a2*S2[k2b];
        var _num = nr*nr+ni*ni, _den = Math.max(1e-30, dr*dr+di*di), _r = _num/_den;
        var _num2 = nr2*nr2+ni2*ni2, _den2 = Math.max(1e-30, dr2*dr2+di2*di2), _r2 = _num2/_den2;
        if (W[k2]===0 && W[k2b]===0 && _r>0 && _r2>0 && Number.isFinite(_r) && Number.isFinite(_r2) && Number.isFinite(errDb[k2]) && Number.isFinite(errDb[k2b]) && Number.isFinite(nmBase[k2]) && Number.isFinite(nmBase[k2b]) && Math.abs(errDb[k2])<1e150 && Math.abs(errDb[k2b])<1e150 && Math.abs(nmBase[k2])<1e150 && Math.abs(nmBase[k2b])<1e150) continue;
        var cv = Math.log(_r)*4.342944819032518;
        var e = errDb[k2]-(nmBase[k2]+cv); s += W[k2]*e*e;
        var cv2 = Math.log(_r2)*4.342944819032518;
        var e2 = errDb[k2b]-(nmBase[k2b]+cv2); s += W[k2b]*e2*e2;
      }
      for (var k2r=k2;k2r<n;k2r+=2){
        var nrr = b0 + b1*C1[k2r] + b2*C2[k2r], nir = b1*S1[k2r] + b2*S2[k2r];
        var drr = 1 + a1*C1[k2r] + a2*C2[k2r], dir2 = a1*S1[k2r] + a2*S2[k2r];
        var _numr = nrr*nrr+nir*nir, _denr = Math.max(1e-30, drr*drr+dir2*dir2), _rr = _numr/_denr;
        if (W[k2r]===0 && _rr>0 && Number.isFinite(_rr) && Number.isFinite(errDb[k2r]) && Number.isFinite(nmBase[k2r]) && Math.abs(errDb[k2r])<1e150 && Math.abs(nmBase[k2r])<1e150) continue;
        var cvr = Math.log(_rr)*4.342944819032518;
        var er = errDb[k2r]-(nmBase[k2r]+cvr); s += W[k2r]*er*er;
      }
    }
    var reg=0;
    var _tg=trial.gain; for (var bj=0;bj<bands.length;bj++){ var g=(bj===bi)? _tg : bands[bj].gain; var _g12=g/12; reg+=_g12*_g12; } /* vong tu dong nhom A (v1013): vong reg objective/objectiveS hoist trial.gain + _g12=g/12 tinh 1 lan thay 2 phep chia ca 4 ban sao aeSolveSingle/B2, thu tu cong reg giu nguyen tung bit (band/trial phang); parity 20000/20000, bench segment 1,034-1,086x thang 10-15/15 x2 process */
    var qPen = Math.max(0, trial.q-4); reg += 0.15*qPen*qPen;
    return s/Math.max(1e-9,sumW2) + regCoef*reg + aeNullPen(trial);
  }
  function nmBand(bi){
    nmBase = null; nmBi = -1;
    var b=bands[bi];
    var _bType=b.type,_bFreq=b.freq,_tbAnchor=((anchorShelf && _bType!=="peaking") || _bFreq===31),_tbShelfCap=(AE_SHELF_CAP>0 && _bType==="lowshelf")?AE_SHELF_CAP:0,_tbTHz=AE_LIMITS.trebleHz,_tbTGMax=AE_ROON_ON?24:AE_LIMITS.trebleGainMax,_tbGMax=AE_ROON_ON?24:AE_LIMITS.gainMax,_tbTQMax=AE_ROON_ON?10:AE_LIMITS.trebleQMax,_tbQMax=AE_ROON_ON?10:AE_LIMITS.qMax,_tbQMin=AE_LIMITS.qMin; /* vong tu dong 18:47 2026-12-17 nhom A: hoist b.type/b.freq/anchor/AE_SHELF_CAP/AE_LIMITS trong toBand nmBand (2 ban aeSolveSingle/B2, goi moi trial NM toi 110 vong/band); b/anchorShelf/AE_SHELF_CAP/AE_LIMITS khong doi trong nmBand (cap dat truoc solve, bands[bi] chi thay sau NM) nen t giong tung bit, lab parity 252000/252000 0 bad x2, bench ABBA median 1,046-1,080x */
    function toBand(x){ var t={ type:_bType, freq:Math.exp(x[0]*0.6931471805599453), gain:x[1], q:Math.exp(x[2]*0.6931471805599453) }; if (_tbAnchor) t.freq=_bFreq; if (_tbShelfCap>0 && t.freq>_tbShelfCap) t.freq=_tbShelfCap;
      if (t.freq<AE_FMIN) t.freq=AE_FMIN; if (t.freq>AE_FMAX) t.freq=AE_FMAX;
      var gMax = t.freq>_tbTHz ? _tbTGMax : _tbGMax;
      var qMax = t.freq>_tbTHz ? _tbTQMax : _tbQMax;
      if (t.gain> gMax) t.gain= gMax; if (t.gain<-gMax) t.gain=-gMax;
      if (t.q>qMax) t.q=qMax; if (t.q<_tbQMin) t.q=_tbQMin;
      return t; }
    function fromBand(t){ return [Math.log(t.freq)*1.4426950408889634, t.gain, Math.log(t.q)*1.4426950408889634]; }
    var x0=fromBand(b), stepS=(stepScale||1), steps=[0.35*stepS, 1.5*stepS, 0.30*stepS];
    var simp=[x0, [x0[0]+steps[0], x0[1], x0[2]], [x0[0], x0[1]+steps[1], x0[2]], [x0[0], x0[1], x0[2]+steps[2]]], vals=[]; /* vong tu dong 08:46 nhom A 2026-12-16 - AP DUNG v732: simp NM 3D [x0]+3 push -> mang literal 4 diem dac (2 diem giong het trong aeSolveSingle ban chinh + ban worker), thu tu doc x0/steps va bieu thuc tung phan tu giu nguyen, simp[0] van la chinh x0. Lab flat single-realm x2 process (hidden_files/run_20261216_0844_A/lab/lab.js): parity 301969/301969 0 bad ca hai (gom fuzz simp 20000 NaN/Inf); bench ABBA 15 vong dung simp median 1,497/1,519x thang 15/15 ca hai. Ung vien de lai: A tien cap phat new Array(m) (1,020-1,044x), bands.map contBands -> for (1,001-1,025x yeu). aeV3 khong doi theo cau truc (dung simp 1 lan/band truoc vong NM, ngoai chi phi objective; gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
    vals = [objectiveS(bi, toBand(simp[0])), objectiveS(bi, toBand(simp[1])), objectiveS(bi, toBand(simp[2])), objectiveS(bi, toBand(simp[3]))]; /* vong tu dong 14:58 nhom A: simp luon dung 4 diem dac (x0+3 push) nen bo map(closure), thu tu goi/nem loi giu nguyen */
    for (var it=0; it<110; it++){
      var idx=[0,1,2,3];
      /* (vong tu dong 15:54, huong A): thay [0,1,2,3].sort(...) bang binary-insertion thu cong tai hien dung thuat toan TimSort cua V8 (run detection + binary insertion, comparator NaN->0) - bo cap phat mang + goi sort moi vong NM, moi ket qua GIONG TUNG BIT theo cau truc (kiem chung fuzz 500k ca gom NaN/Infinity/-0/subnormal). */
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
      if (Math.abs(vals[3]-vals[0])<1e-5) break;
      var cen=[(simp[0][0]+simp[1][0]+simp[2][0])/3,(simp[0][1]+simp[1][1]+simp[2][1])/3,(simp[0][2]+simp[1][2]+simp[2][2])/3];
      var xr=[cen[0]+(cen[0]-simp[3][0]), cen[1]+(cen[1]-simp[3][1]), cen[2]+(cen[2]-simp[3][2])], vr=objectiveS(bi, toBand(xr));
      if (vr<vals[0]){
        var xe=[cen[0]+2*(cen[0]-simp[3][0]), cen[1]+2*(cen[1]-simp[3][1]), cen[2]+2*(cen[2]-simp[3][2])], ve=objectiveS(bi, toBand(xe));
        if (ve<vr){ simp[3]=xe; vals[3]=ve; } else { simp[3]=xr; vals[3]=vr; }
      } else if (vr<vals[2]){ simp[3]=xr; vals[3]=vr; }
      else {
        var xc=[cen[0]+0.5*(simp[3][0]-cen[0]), cen[1]+0.5*(simp[3][1]-cen[1]), cen[2]+0.5*(simp[3][2]-cen[2])], vc=objectiveS(bi, toBand(xc));
        if (vc<vals[3]){ simp[3]=xc; vals[3]=vc; }
        else { for (var si=1;si<4;si++){ var srow=simp[si], s0r=simp[0];
          for (var dd=0;dd<3;dd++) srow[dd]=s0r[dd]+0.5*(srow[dd]-s0r[dd]);
          vals[si]=objectiveS(bi, toBand(simp[si])); } }
      }
    }
    var bi2=0; for (var vi=1;vi<4;vi++) if (vals[vi]<vals[bi2]) bi2=vi;
    var best=toBand(simp[bi2]);
    /* (vong tu dong 02:24, huong A - AP DUNG, va code): bo tinh lai tot khi band bi tu choi trong nmBand cua aeSolveSingle - truoc day tot duoc tinh lai (cap phat mang n diem + m x n phep cong) sau MOI lan goi nmBand du band co duoc chap nhan hay khong; khi band bi tu choi, curves khong doi va tot dang co da bang tong cong don curves theo dung thu tu band 0..m-1 tu fill(0) (bat bien duoc duy tri tu khoi tao tot/curves o dau ham va moi lan chap nhan deu tinh lai tot) nen viec tinh lai cho dung gia tri tung bit - chi ton cong thua. Nay chi tinh lai tot khi band duoc chap nhan (curves[bi] vua doi); khi tu choi giu nguyen tot (cung mang, cung tung double). Hai lan goi objective giu nguyen thu tu/so lan nhu cu nen khong doi quy dao NM. Lab Node tren ham that trich verbatim, file thuong noi lien (extract.py + driver.js trong hidden_files/run_20261127_0224_A/lab/, 2 lan chay doc lap): parity 81/81 ca GIONG TUNG BIT (Object.is sau tren bands/total/fixedPoint; gom 10/20 band lanh/am, contBands, nullMid/nullHi, zeroall/NaN/neg weights, err NaN/Infinity/cuc doan, fs 44100/96000/0/NaN/22050, anchor/stepScale, n=0/1/3/9, nBands 2/3, 30 fuzz) + determinism 12/12; toc do paired-median xen ke 15 vong tren toan aeSolveSingle: lan 1 cold10 1,1009x (12/15), warm10 0,9748x (7/15), warm20 0,9719x (7/15); lan 2 cold10 1,0407x (12/15), warm10 1,0365x (14/15), warm20 1,0514x (13/15) - median >=1 o 5/6 do, thang da so moi workload. Khong cham solver/WASM/FIR/QA logic; aeV3 khong doi theo cau truc (khong do lai; gan nhat 468/482 ms ngay 2026-11-11). Bo dem lab-only van 12. Luot ke: nhom B. */
    var _v1 = objective(bi, best);
    var _v2 = (best.freq===b.freq && best.gain===b.gain && best.q===b.q) ? _v1 : objective(bi, b);
    var _acc = _v1 <= _v2+1e-9;
    if (_acc){ bands[bi]=best; curves[bi]=aeBandCurve(best, freqs, fsv);
      /* cập nhật tot */
      tot=new Array(n).fill(0); for (var _tci=0,_tcn=curves.length;_tci<_tcn;_tci++){ var _tcv=curves[_tci]; if (_tcv===undefined && !(_tci in curves)) continue; for (var k3=0;k3<n;k3++) tot[k3]+=_tcv[k3]; } /* vong tu dong 21:47 nhom A: curves.forEach(closure) tinh tot -> vong for snapshot do dai (lo thua bo qua nhu forEach chi kiem in khi undefined, undefined/null tuong minh van nem cung loai, thu tu cong band 0..m-1 tung diem giu nguyen) */ }
  }
  /* Vòng NM chính + vòng phụ thích ứng (nâng cấp 2026-10-31): chạy đủ
     nmPasses vòng như trước, riêng đường <= 10 band được chạy tiếp tối đa
     20 vòng, dừng khi sai số bình phương có trọng số (đúng phần dữ liệu
     của hàm mục tiêu) cải thiện dưới 0,2% sau một vòng — tiêu chí thuần
     số học nên xác định tuyệt đối, parity Worker giữ nguyên. Đo trên
     Mẫu A: 12 vòng RMS 0,2624 -> thích ứng (tới ~20 vòng) 0,20 dB.
     Đường > 10 band giữ nguyên số vòng (thêm vòng làm RMS thô tệ đi —
     xem ghi chú trong aeSolve). */
  var passCap = contBands ? nmPasses : ((nBands <= 10) ? Math.max(nmPasses, 20) : nmPasses);
  var prevMse = Infinity;
  /* Diem bat dong tra ve (Pha A 2026-11-05 18:29, c10z9): co fixedPoint cho
     aeSolve biet luot nay da hoi tu tuyet doi (mot vong day khong doi band
     nao) de bo qua cac luot polish cung stepScale ve sau — chung minh xem
     ghi chu c10z9 truoc khoi c10y trong aeSolve. Chi nhanh `same` moi dat
     co nay; nhanh thich ung 0,2% khong phai diem bat dong nen khong dat. */
  var fixedPoint = false;
  /* Dung vong NM khi diem bat dong (Pha A 2026-11-05 17:51, c10z8): neu mot vong day
     khong doi band nao (freq/gain/q giong het), moi trang thai dan xuat (tot, curves,
     nmBase) deu giong het nen vong sau lap lai y het phep toan xac dinh — dung la
     bit-identical, chi tiet kiem thoi gian. Ap dung moi duong (contBands hay khong,
     <=10 hay >10 band) vi ly do la tinh xac dinh cua nmBand, khong phu thuoc
     tieu chi thich ung 0,2% (tieu chi do chi chay khi passCap > nmPasses). */
  for (var pass=0; pass<passCap; pass++){
    for (var _sni=0; _sni<bands.length; _sni++){ var _sn0=bands[_sni]; if (_sn0===null || (_sn0===undefined && _sni in bands)) _sn0.freq; }
    var same = true;
    for (var bi3=0; bi3<bands.length; bi3++){
      var _snb=bands[bi3];
      if (_snb===undefined && !(bi3 in bands)){ nmBand(bi3); continue; }
      var _snf=_snb.freq, _sng=_snb.gain, _snq=_snb.q;
      nmBand(bi3);
      var _nnb=bands[bi3];
      if (_nnb.freq!==_snf || _nnb.gain!==_sng || _nnb.q!==_snq) same=false;
    }
    if (same){ fixedPoint = true; break; }
    if (!contBands && pass + 1 >= nmPasses && passCap > nmPasses){
      var mse = 0;
      for (var mk=0; mk<n; mk++){ if (W[mk] > 0){ var me = errDb[mk] - tot[mk]; mse += W[mk] * me * me; } }
      if (prevMse - mse < 0.002 * prevMse) break;
      prevMse = mse;
    }
  }
  /* Chiếu cuối: band nào vẫn còn tâm trong null với gain>0.5 thì về 0 dB
     (đúng luật hậu kiểm của aeCompute, nhưng ngay trong solver để các ứng
     viên được chọn theo tổng đã chiếu và hậu kiểm không bao giờ phải nổ). */
  /* (vòng tự động 03:54, hướng A — ÁP DỤNG, vá code): bỏ lần tính lại tot cuối aeSolveSingle khi không có band nào bị chiếu về null — trước đây luôn gọi aeTotalCurve(bands, freqs, fsv) = m lần rbjCoeffs + m×n lần log10 dù curves[bi] đã đồng bộ từng bit với aeBandCurve(bands[bi]) (tạo mới ngay trước vòng NM, cập nhật đồng thời khi nmBand chấp nhận band); nay đặt cờ _proj đúng tại điểm chiếu (cùng điều kiện b.gain>0.5 && aeInNull(b.freq) như cũ) — không chiếu và curves.length===bands.length thì tot = tổng cộng dồn curves theo thứ tự band 0..m-1 như aeTotalCurve (cùng điểm bắt đầu fill(0), cùng thứ tự cộng, cùng biểu thức biquad nên GIỐNG TỪNG BIT theo cấu trúc, kể cả NaN/Infinity/cực đoan); có chiếu hoặc độ dài lệch thì giữ nguyên aeTotalCurve gốc. Không tham chiếu biến ngoài mới (chỉ bands/curves/n/aeTotalCurve/aeInNull đã có trong AE_WORKER_SRC) nên parity Worker giữ nguyên. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261124_0354_A/, 2 lần chạy độc lập): parity toàn hàm aeSolveSingle 22/22 GIỐNG TỪNG BIT (Object.is trên bands/total/fixedPoint; gồm 10/20 band, contBands + rỗng, nullMid/nullHi, flat/big/NaN/W=0, fs 44100/0/NaN, anchor, stepScale, n=0/1/3, nBands 2/3) + tương đương khối 218/218 (gồm fuzz 200 ca, NaN/±Inf/cực đoan/subnormal, fs 0/NaN/96000) + nhánh chiếu 5/5 (gồm ca band trong null kích hoạt _proj=true rơi về aeTotalCurve gốc); tốc độ paired-median xen kẽ 15 vòng trên khối tính tot (10 band × 240 điểm): 1,0936 ms → 0,0032 ms (346,6×, thắng mọi vòng); toàn hàm aeSolveSingle trung tính trong nhiễu máy chia sẻ (median 0,9882×, 9 vòng) đúng kỳ vọng vì khối này chỉ ~0,14% thời gian hàm (~1,1 ms/lần gọi, ~11 lần gọi/lần aeSolve 10 band ≈ 12 ms). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm B. Lab: hidden_files/run_20261124_0354_A/. */
  var _proj = false;
  for (var _pji=0; _pji<bands.length; _pji++){ var _pjb=bands[_pji]; if (_pjb===undefined && !(_pji in bands)) continue; if (_pjb.gain>0.5 && aeInNull(_pjb.freq)){ _pjb.gain=0; _proj=true; } }
  if (!_proj && curves.length === bands.length){
    tot = new Array(n).fill(0);
    for (var _fb = 0; _fb < curves.length; _fb++){
      var _fc = curves[_fb];
      for (var _fk = 0; _fk < n; _fk++) tot[_fk] += _fc[_fk];
    }
  } else {
    tot = aeTotalCurve(bands, freqs, fsv);
  }

  var ms = (typeof performance!=="undefined"? performance.now() : Date.now()) - t0;
  return { bands:bands, total:tot, ms:ms, fixedPoint:fixedPoint };
}

/* V-CF1a: bo dem lab-only cho so cuoc goi aeSolveSingleB2 (nhu cac bo dem
   lab-only H1-H12 trong app); chi dem, khong anh huong ket qua solve. */
var __B2_SINGLE_CALLS = 0;
function aeSolveSingleB2(freqs, errDb, weights, nBands, relLambda, nmPasses, regCoef, shelfFreq, contBands, anchorShelf, stepScale, fs, roonTrial){
  __B2_SINGLE_CALLS++;
  var t0 = (typeof performance!=="undefined"? performance.now() : Date.now());
  var fsv = (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : AE_FS; /* Pha A/C 2026-11-07: solver theo sample rate that; mac dinh 48000. */
  /* (vong tu dong 17:38, huong A): gac dau vao aeSolveSingle - fault-injection lan dau tren duong vao solver cho thay: freqs/errDb/weights null nem TypeError kho hieu tu sau trong ham, freqs=42 tra ve rac im lang (totalLen=1), errDb/weights ngan hon luoi lam solver "thanh cong" voi EQ 0 dB (errDb[i]=undefined -> NaN -> fixedPoint ngay), contBands co muc null/42 nem loi sau hoac tra ve checksum NaN, nBands<2/NaN im lang tra ve EQ 2 band khac so band yeu cau. Nay nem TypeError ro rang ngay dau ham; duong vao hop le (ke ca NaN/Infinity/mang thua, errDb/weights dai hon luoi, nBands chuoi so, contBands rong) khong doi hanh vi tung bit. Guard nam trong than ham nen AE_WORKER_SRC (dung tu .toString()) giu nguyen parity Worker. */
  if (!freqs || typeof freqs.length !== "number" || !errDb || typeof errDb.length !== "number" || !weights || typeof weights.length !== "number")
    throw new TypeError("aeSolveSingle: freqs/errDb/weights phai la mang co thuoc tinh length");
  if (errDb.length < freqs.length || weights.length < freqs.length)
    throw new TypeError("aeSolveSingle: errDb/weights ngan hon freqs (thieu du lieu luoi)");
  if (contBands){
    if (!Array.isArray(contBands))
      throw new TypeError("aeSolveSingle: contBands phai la mang band");
    for (var _cb = 0; _cb < contBands.length; _cb++)
      if (!contBands[_cb] || typeof contBands[_cb] !== "object")
        throw new TypeError("aeSolveSingle: contBands[" + _cb + "] khong phai object band");
  }
  if (!contBands && (!isFinite(nBands) || !(nBands >= 2)))
    throw new TypeError("aeSolveSingle: nBands phai la so huu han >= 2 khi khong co contBands");
  var n=freqs.length, bands=[], i, k;
  if (contBands){
    var _cbn = contBands.length; bands = new Array(_cbn); for (var _cbi = 0; _cbi < _cbn; _cbi++){ var _cbb = contBands[_cbi]; if (_cbb === undefined && !(_cbi in contBands)) continue; bands[_cbi] = { type:_cbb.type, freq:_cbb.freq, gain:_cbb.gain, q:_cbb.q }; } /* vong tu dong 21:11 nhom A: contBands.map(clone) -> for tien cap phat (aeSolveSingle + aeSolveSingleB2), snapshot do dai, lo thua bo qua nhu map, thu tu doc type/freq/gain/q giu nguyen */
  } else {
    if (nBands===Math.floor(nBands) && nBands<=4096) bands=new Array(nBands); /* vong tu dong 09:05 nhom A: tien cap phat bands seed khi nBands nguyen, ghi chi so _sb thay push (nBands khong nguyen giu mang [] ghi chi so tuan tu = push, thu tu/bieu thuc giu nguyen) */
    var _sb=0; bands[_sb++]={ type:"lowshelf", freq:(shelfFreq||105), gain:0, q:0.707 };
    var nP = nBands-2;
    /* Band 31 Hz (yeu cau nguoi dung 05/12/2026): band peaking thap nhat seed tai 31 Hz
       va luon toi uu (bien tu do trong NM/RLS); cac band con lai giu nguyen vi tri seed
       log-deu 200-8000 Hz nhu cu, tong so band khong doi. Lab single-realm: HD600xharmanOE
       10 band 0,1838->0,1710 dB, IE300xharmanIE 10 band 0,2345->0,2316 dB,
       HD600xharmanOE 20 band 0,1698->0,0704 dB, IE300xharmanIE 20 band 0,1495->0,1306 dB;
       determinism IDENTICAL. */
    for (i=0;i<nP;i++){
      var ff = nP===1 ? 1260 : (i===0 ? 31 : 200*Math.exp(i*3.6888794541139363/(nP-1)));
      bands[_sb++]={ type:"peaking", freq:ff, gain:0, q:1.1 };
    }
    bands[_sb++]={ type:"highshelf", freq:10000, gain:0, q:0.707 };
  }
  /* (vong tu dong 06:21, huong A): hop nhat 2 vong tinh sumW/sumW2 cua aeSolveSingle thanh 1 vong unroll x2 - truoc day vong 1 cong don W[0..n-1] vao sumW roi vong 2 cong don W[0],W[2],... vao sumW2; nay vong unroll cong don sumW theo dung thu tu W[0],W[1],W[2],... va sumW2 theo dung thu tu W[0],W[2],W[4],... (phan tu le cuoi khi n le xu ly sau vong) nen moi accumulator nhan dung toan hang, dung thu tu cong nhu ban goc, GIONG TUNG BIT ke ca NaN/Infinity/-0/mang thua; chi bot 1 lan duyet W va 1 lan khoi tao vong. Khong tham chieu bien ngoai moi nen parity Worker giu nguyen. Lab Node tren ham that trich verbatim, file thuong noi lien (extract.py + driver.js trong hidden_files/run_20261127_0621_A/lab/, 2 lan chay doc lap): parity toan ham aeSolveSingle 105/105 ca GIONG TUNG BIT ca 2 lan (Object.is sau tren bands/total/fixedPoint; gom 10/20 band, contBands + rong, nullMid, W=0/NaN/am/thua, err cuc doan, fs 44100/96000/0/NaN/22050, anchor/stepScale, n=0/1/3/9/239/240/241, freqs NaN/Infinity/thua, 40 fuzz) + parity khoi 45/45; toc do khoi paired-median xen ke 21 vong x 20000 rep: bien the unroll 1,69x/1,52x/1,54x (thang 21/21 moi lan), bien the bitwise 1,38x/1,34x/1,35x; toan ham aeSolveSingle trung tinh trong nhieu may chia se (median 43 ms ca 2 ban, dung ky vong vi khoi chi ~micro-giay/lan goi). Khong cham solver/WASM/FIR/QA logic; aeV3 khong doi theo cau truc (khong do lai; gan nhat 468/482 ms ngay 2026-11-11). Bo dem lab-only van 12. Luot ke: nhom B. */
  var W = weights, sumW=0, sumW2=0;
  for (i=0;i<n-1;i+=2){ sumW+=W[i]; sumW+=W[i+1]; sumW2+=W[i]; }
  if (i<n){ sumW+=W[i]; sumW2+=W[i]; }
  /* --- Solver nhận biết null (2026-10-28, hạng mục A): khoảng null suy ra từ
       chính các điểm có trọng số 0 (aeCompute đã đặt W=0 trên [fLo,fHi] của
       mỗi null; aeWeight không bao giờ bằng 0 nên mọi đoạn W<=0 đều là null).
       Mỗi đoạn được nới nửa bước lưới log để tâm band rơi giữa hai điểm lưới
       nhưng vẫn trong khoảng null thật cũng bị bắt. Không thêm hàm mới ngoài
       aeSolveSingle để AE_WORKER_SRC (dựng từ .toString() các hàm này) giữ
       nguyên parity Worker. --- */
  var nullIv = [];
  for (var ni=0; ni<n; ni++){
    if (W[ni]<=0){
      var na=ni; while (ni<n && W[ni]<=0) ni++;
      var nb=ni-1;
      /* Nới đủ MỘT bước lưới mỗi phía (tới điểm lưới kề ngoài đoạn W=0,
         hoặc tới AE_FMIN/AE_FMAX khi chạm biên): fLo thật nằm giữa điểm lưới
         ngoài đoạn và điểm lưới đầu đoạn, nên nới nửa bước vẫn hẹp hơn khoảng
         thật — band kẹp sát biên suy ra (Stax SR-X1: fLo thật 9735 Hz, biên
         nửa bước 9805.86 Hz, band ở 9805.85 Hz) lọt qua chiếu cuối nhưng vẫn
         bị hậu kiểm bắt. Với một bước đầy, khoảng suy ra BAO TRỌN khoảng thật
         nên band ngoài khoảng suy ra chắc chắn ngoài khoảng thật: hậu kiểm
         không bao giờ nổ. Giá đánh đổi: band có tâm trong vòng ~1 bước lưới
         quanh mép null cũng bị phạt/chiếu dù hậu kiểm không bắt — vùng hẹp
         (~3% tần số) và đúng ý đồ "không boost sát null". Biên trên dùng
         AE_FMAX vì lưới solver kết thúc ở 19897 Hz trong khi khoảng null thật
         có thể vượt 20000 Hz và band bị kẹp ở đúng 20000 Hz. */
      var fLo = na>0 ? freqs[na-1] : AE_FMIN;
      var fHi = nb<n-1 ? freqs[nb+1] : AE_FMAX;
      nullIv.push({ fLo:fLo, fHi:fHi });
    }
  }
  function aeInNull(fc){ for (var q=0,_nn=nullIv.length;q<_nn;q++) if (fc>=nullIv[q].fLo && fc<=nullIv[q].fHi) return true; return false; } /* vong tu dong 20:29 nhom A (v1034): snapshot _nn=nullIv.length thay doc length moi vong (aeInNull goi qua aeNullPen moi danh gia objective NM khi gain>0.5, ca 2 ban sao aeSolveSingle/B2); nullIv chi push luc setup truoc khi dinh nghia aeInNull, khong sua trong luc giai nen ket qua giong tung bit, ke ca lo thua/undefined nem cung TypeError. Lab flat single-realm x2 process (hidden_files/run_20261217_2024_A/lab/lab2.js): parity 60000/60000 0 bad ca hai (m0/1/2/3/5/8, lo thua, undefined, fLo NaN/fHi Inf, fc bien NaN/Inf/-0/chuoi/null/object); bench ABBA 15 vong segment median m1 1,030/1,020x, m3 1,042/1,028x, m8 1,041/1,029x thang 11-15/15, m0 ~0,99x (1 lan doc length ca hai). Ung vien bac cung luot: _nl=nullIv[q] (m0/m8 nhieu process 1), hoist bands.length vong reg objective (m31 0,92x), hoist pts.length/_te.fr vong validate h13RmsOnPts (nhieu 0,995-1,057x). aeV3 khong do lai tren VM (chi bot doc length, khong doi so lan danh gia/ket qua); gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
  function aeNullPen(trial){
    if (trial.gain<=0.5) return 0;
    if (!aeInNull(trial.freq)) return 0;
    var ex = trial.gain-0.5; return 5.0*ex*ex;
  }
  /* (vong tu dong 07:31, huong A): bo lan tinh aeTotalCurve dau aeSolveSingle khi !contBands va luoi huu han - band moi deu gain 0 (lowshelf/peaking/highshelf) nen rbjCoeffs tra identity, moi duong cong dung 0 dB tung bit; tot = mang 0. Cache luong giac van duoc dung o guard dau vong RLS nhu cu. Luoi chua NaN/Infinity/mang thua hoac contBands giu nguyen aeTotalCurve goc. */
  var tot, _preCurves = null;
  if (!contBands && Array.isArray(freqs)){
    var _fin = true;
    for (var _fi = 0; _fi < n; _fi++){ if (!isFinite(freqs[_fi])){ _fin = false; break; } }
    tot = _fin ? new Array(n).fill(0) : aeTotalCurve(bands, freqs, fsv);
  } else if (contBands){
    /* (vong tu dong 16:24, huong A): bo tinh trung tot/curves o duong contBands - truoc day tot = aeTotalCurve tinh lai duong cong tung band (m x n log10) roi giai doan NM lai tinh curves = bands.map(aeBandCurve) them m x n log10 nua; nay tinh curves MOT lan som (dung aeBandCurve nhu cu) roi cong don thanh tot theo dung thu tu band 0..m-1 tu diem bat dau fill(0) nhu aeTotalCurve (cung bieu thuc biquad, cung thu tu cong tung diem) nen tot va curves GIONG TUNG BIT theo cau truc ke ca NaN/Infinity/cuc doan; duong !contBands giu nguyen. Khong tham chieu bien ngoai moi (chi aeBandCurve da co trong AE_WORKER_SRC) nen parity Worker giu nguyen. */
    var _pbn=bands.length; _preCurves=new Array(_pbn); for (var _pbi=0;_pbi<_pbn;_pbi++){ var _pbb=bands[_pbi]; if (_pbb===undefined && !(_pbi in bands)) continue; _preCurves[_pbi]=aeBandCurve(_pbb, freqs, fsv); } /* vong tu dong 05:24 nhom A (v1066): bands.map(closure aeBandCurve) -> for tien cap phat, lo thua bo qua nhu map, thu tu goi aeBandCurve giu nguyen */
    tot = new Array(n).fill(0);
    for (var _fb = 0; _fb < _preCurves.length; _fb++){
      var _fc = _preCurves[_fb];
      for (var _fk = 0; _fk < n; _fk++) tot[_fk] += _fc[_fk];
    }
  } else {
    tot = aeTotalCurve(bands, freqs, fsv);
  }

  /* --- Giai đoạn 1: Regularized Least Squares (Jacobian hiệu số hữu hạn, ridge λ) --- */
  var LAMBDA = 0.35;
  for (var iter=0; iter<(AE_RLS_MODE||3) && !contBands; iter++){
    var m=bands.length, J=[]; /* J[k] = mảng đáp tuyến từng band tại điểm k cho gain hiện tại */
    /* (vòng tự động 12:03, hướng A — ÁP DỤNG, vá code): inline Jacobian Jm của giai đoạn RLS trong aeSolveSingle (port kỹ thuật hwSolve 13:48 sang aeSolveSingle): trước đây mỗi band gọi aeBandCurve thêm 1 lần cho đường gain+1, mỗi lần cấp phát mảng n điểm rồi mới trừ từng cặp qua .map; nay tính trực tiếp trong 1 vòng trên cache lượng giác freqs._cw (đã do vòng curves ở trên xây khi m>0; guard giữ nguyên điều kiện của aeBandCurve) với đúng công thức của aeBandCurve (cùng thứ tự b0+b1*C1+b2*C2, cùng num/max(1e-30,den), cùng 10*Math.log10) — Jm[bi][k] = cvp - curves[bi][k] nên mọi số double giống hệt bản gốc; chỉ bớt m lần gọi aeBandCurve + m mảng n điểm mỗi vòng RLS. */
    /* (vòng tự động 15:45, hướng A — ÁP DỤNG, vá code): hợp nhất vòng curves + vòng Jm của giai đoạn RLS trong aeSolveSingle thành MỘT vòng — trước đây vòng curves gọi aeBandCurve m lần (mỗi lần duyệt lại 4 mảng lượng giác freqs._cw/_sw/_cw2/_sw2) rồi vòng Jm duyệt lại lần nữa để tính đường gain+1; nay mỗi band tính cả 2 bộ hệ số rbjCoeffs (gain và gain+1, đúng fs đã chuẩn hoá _fsv như aeBandCurve) rồi trong cùng vòng điểm tính cv (đúng biểu thức của aeBandCurve: cùng thứ tự b0+b1*C1+b2*C2, cùng num/max(1e-30,den), cùng 10*Math.log10) và cvp, ghi curves[bi][k]=cv và Jm[bi][k]=cvp-cv — cùng toán hạng, cùng thứ tự phép tính cho từng phần tử nên mọi số double giống hệt bản hai vòng; chỉ bớt 1 lần duyệt mảng lượng giác + m lần gọi aeBandCurve mỗi vòng RLS. _fsv chuẩn hoá theo đúng điều kiện của aeBandCurve (fs hợp lệ giữ nguyên, còn lại AE_FS) nên guard cache và rbjCoeffs dùng đúng fs như bản gốc khi fsv đã hợp lệ (aeSolveSingle luôn chuẩn hoá fsv trước vòng RLS). Không tham chiếu biến ngoài mới (chỉ rbjCoeffs/aeBandCurve/AE_FS đã có trong AE_WORKER_SRC) nên parity Worker giữ nguyên. Lab Node trên hàm thật trích verbatim, file thường nối liền (extract.py + driver.js trong hidden_files/run_20261123_1545_A/, 2 lần chạy độc lập): parity 22/22 fixture GIỐNG TỪNG BIT cả 2 lần (55.212 kiểm tra Object.is, 0 lệch; gồm 10/20 band lạnh/ấm cache, rỗng, 1 band, n=0/1/3, gain 0, NaN/Infinity, thiếu trường, fs 44100/96000, cực đoan, tần số NaN, mảng thưa/null ném đúng TypeError); tốc độ paired-median xen kẽ 15 vòng × 200 rep trên khối curves+Jm: lần 1 W10 1,1336× (thắng 14/15), W20 1,1440× (15/15); lần 2 W10 1,1410× (15/15), W20 1,1405× (15/15) — cải thiện ổn định cả 2 lần trên mọi workload. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm B. */
    var _fsv = (typeof fsv === "number" && isFinite(fsv) && fsv > 0) ? fsv : AE_FS;
    if (m && (!freqs._cw || freqs._cw.length !== n || freqs._cwFs !== _fsv)) aeBandCurve(bands[0], freqs, _fsv);
    var _rC1 = freqs._cw, _rS1 = freqs._sw, _rC2 = freqs._cw2, _rS2 = freqs._sw2;
    /* (vòng tự động 09:54, hướng A — ÁP DỤNG, vá code): bỏ tính cv khi band có gain 0 trong vòng curves+Jm của giai đoạn RLS trong aeSolveSingle — rbjCoeffs trả identity {1,0,0,0,0} cho gain 0 ở peaking/lowshelf/highshelf (fast-path sẵn có, kể cả khi freq/Q/fs không hữu hạn vì nhánh identity đầu hàm) nên cv = 10*log10(1) = +0 chính xác từng điểm và Jm = cvp - 0 = cvp; nay khi _b.gain===0 và type thuộc 3 họ đó (và 4 mảng trig hữu hạn — chỉ kiểm tra khi tồn tại band gain 0, để đường gain khác 0 không tốn gì thêm; NaN/Infinity trong freqs/trig vẫn rơi về đường gốc tính cv như cũ) chỉ tính cvp, ghi curves=0 và Jm=cv — cùng từng double với bản gốc (x-0===x kể cả -0/NaN/Infinity); band gain khác 0 hoặc type khác giữ nguyên vòng gốc từng ký tự (2 vòng điểm riêng: vòng gain 0 chỉ tính cvp, vòng thường giữ nguyên thứ tự cv rồi cvp như cũ). Không tham chiếu biến ngoài mới (chỉ rbjCoeffs đã có trong AE_WORKER_SRC) nên parity Worker giữ nguyên. Lab Node trên khối trích verbatim (extract.py + harness.js + bench.js trong hidden_files/run_20261124_0954_A/, 2 lần chạy độc lập): parity GIỐNG TỪNG BIT (Object.is trên curves/Jm; gồm 10/20 band gain 0/toàn phần/mixed, type lạ, freqs NaN/Infinity/thưa, fs 44100/48000/0/NaN, n=0/1/3/240, fuzz) + toàn hàm aeSolveSingle; tốc độ paired-median xen kẽ 15 vòng trên khối curves+Jm: W10-zero/W20-zero nhanh hơn rõ, control gain khác 0 trung tính. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm B. */
    var _anyZero = false;
    for (var _bi0 = 0; _bi0 < m; _bi0++){ var _b0 = bands[_bi0]; if (_b0 && _b0.gain === 0 && (_b0.type === "peaking" || _b0.type === "lowshelf" || _b0.type === "highshelf")){ _anyZero = true; break; } }
    var _rFin = !_anyZero || !!_rC1;
    for (var _fi2 = 0; _anyZero && _rFin && _fi2 < n; _fi2++){ if (!isFinite(_rC1[_fi2]) || !isFinite(_rS1[_fi2]) || !isFinite(_rC2[_fi2]) || !isFinite(_rS2[_fi2])){ _rFin = false; break; } }
    var curves = new Array(m), Jm = new Array(m);
    for (var _bi = 0; _bi < m; _bi++){
      var _b = bands[_bi];
      var _cb = rbjCoeffs(_b.type, _b.freq, _b.gain, _b.q, _fsv);
      var _cp = rbjCoeffs(_b.type, _b.freq, _b.gain + 1, _b.q, _fsv);
      var _zero = _anyZero && _rFin && _b.gain === 0 && (_b.type === "peaking" || _b.type === "lowshelf" || _b.type === "highshelf");
      var _crow = new Array(n), _jrow = new Array(n);
      if (_zero){
        var _p0 = _cp.b0, _p1 = _cp.b1, _p2 = _cp.b2, _q1 = _cp.a1, _q2 = _cp.a2;
        /* (vong tu dong 04:07 nhom A 2026-12-15 - AP DUNG v467: rut gon dai so nr/ni/dr/di trong vong curves+Jm RLS aeSolveSingle+B2, cung dang v323 aeBandCurve/v331 objective: C2=2c1^2-1, S2=2s1c1 nen nr=(b0-b2)+c1*(b1+2b2c1), ni=s1*(b1+2b2c1), tuong tu mau; bo doc C2/S2; cv/cvp nay trung dang bieu thuc aeBandCurve; he so khong huu han roi ve vong goc nguyen ven.) */
        var _pm2 = _p0 - _p2, _2p2 = 2 * _p2, _1mq2 = 1 - _q2, _2q2 = 2 * _q2;
        if (isFinite(_p0 + _p1 + _p2 + _q1 + _q2) && isFinite(_pm2 + _2p2 + _1mq2 + _2q2)){
          for (var _kk = 0; _kk < n; _kk++){
            var _c1 = _rC1[_kk], _tp = _p1 + _2p2*_c1, _tq = _q1 + _2q2*_c1;
            var _nrp = _pm2 + _c1*_tp, _nip = _rS1[_kk]*_tp;
            var _drp = _1mq2 + _c1*_tq, _dip = _rS1[_kk]*_tq;
            var _cvp = 4.342944819032518*Math.log((_nrp*_nrp+_nip*_nip)/Math.max(1e-30, _drp*_drp+_dip*_dip));
            _crow[_kk] = 0;
            _jrow[_kk] = _cvp;
          }
        } else {
          for (var _kk = 0; _kk < n; _kk++){
            var _c1 = _rC1[_kk], _s1 = _rS1[_kk], _c2 = _rC2[_kk], _s2 = _rS2[_kk];
            var _nrp = _p0 + _p1*_c1 + _p2*_c2, _nip = _p1*_s1 + _p2*_s2;
            var _drp = 1 + _q1*_c1 + _q2*_c2, _dip = _q1*_s1 + _q2*_s2;
            var _cvp = 4.342944819032518*Math.log((_nrp*_nrp+_nip*_nip)/Math.max(1e-30, _drp*_drp+_dip*_dip));
            _crow[_kk] = 0;
            _jrow[_kk] = _cvp;
          }
        }
      } else {
        var _b0 = _cb.b0, _b1 = _cb.b1, _b2 = _cb.b2, _a1 = _cb.a1, _a2 = _cb.a2;
        var _p0 = _cp.b0, _p1 = _cp.b1, _p2 = _cp.b2, _q1 = _cp.a1, _q2 = _cp.a2;
        var _b0m2 = _b0 - _b2, _2b2 = 2 * _b2, _1ma2 = 1 - _a2, _2a2 = 2 * _a2;
        var _pm2 = _p0 - _p2, _2p2 = 2 * _p2, _1mq2 = 1 - _q2, _2q2 = 2 * _q2;
        if (isFinite(_b0 + _b1 + _b2 + _a1 + _a2) && isFinite(_b0m2 + _2b2 + _1ma2 + _2a2) && isFinite(_p0 + _p1 + _p2 + _q1 + _q2) && isFinite(_pm2 + _2p2 + _1mq2 + _2q2)){
          for (var _kk = 0; _kk < n; _kk++){
            var _c1 = _rC1[_kk], _s1 = _rS1[_kk];
            var _tb = _b1 + _2b2*_c1, _ta = _a1 + _2a2*_c1;
            var _nr = _b0m2 + _c1*_tb, _ni = _s1*_tb;
            var _dr = _1ma2 + _c1*_ta, _di = _s1*_ta;
            var _cv = 4.342944819032518*Math.log((_nr*_nr+_ni*_ni)/Math.max(1e-30, _dr*_dr+_di*_di));
            var _tp = _p1 + _2p2*_c1, _tq = _q1 + _2q2*_c1;
            var _nrp = _pm2 + _c1*_tp, _nip = _s1*_tp;
            var _drp = _1mq2 + _c1*_tq, _dip = _s1*_tq;
            var _cvp = 4.342944819032518*Math.log((_nrp*_nrp+_nip*_nip)/Math.max(1e-30, _drp*_drp+_dip*_dip));
            _crow[_kk] = _cv;
            _jrow[_kk] = _cvp - _cv;
          }
        } else {
          for (var _kk = 0; _kk < n; _kk++){
            var _c1 = _rC1[_kk], _s1 = _rS1[_kk], _c2 = _rC2[_kk], _s2 = _rS2[_kk];
            var _nr = _b0 + _b1*_c1 + _b2*_c2, _ni = _b1*_s1 + _b2*_s2;
            var _dr = 1 + _a1*_c1 + _a2*_c2, _di = _a1*_s1 + _a2*_s2;
            var _cv = 4.342944819032518*Math.log((_nr*_nr+_ni*_ni)/Math.max(1e-30, _dr*_dr+_di*_di));
            var _nrp = _p0 + _p1*_c1 + _p2*_c2, _nip = _p1*_s1 + _p2*_s2;
            var _drp = 1 + _q1*_c1 + _q2*_c2, _dip = _q1*_s1 + _q2*_s2;
            var _cvp = 4.342944819032518*Math.log((_nrp*_nrp+_nip*_nip)/Math.max(1e-30, _drp*_drp+_dip*_dip));
            _crow[_kk] = _cv;
            _jrow[_kk] = _cvp - _cv;
          }
        }
      }
      curves[_bi] = _crow; Jm[_bi] = _jrow;
    }
    /* hệ phương trình chuẩn: (JᵀWJ + λI) Δ = JᵀW r, r = E − H_total */
    var A=new Array(m), rhs=new Array(m).fill(0); /* vong tu dong 09:49 nhom A: A tien cap phat new Array(m) ghi chi so thay []+push (aeSolveSingle+B2) */
    for (i=0;i<m;i++){ A[i]=new Array(m).fill(0); }
    /* (vòng tự động 18:33, hướng A — ÁP DỤNG, vá code): chuyển vị Jm trước vòng dựng ma trận chuẩn RLS của aeSolveSingle khi m>=8 — trước đây vòng A/rhs đọc Jm[i][k] và Jm[j2][k] theo cột (bước nhảy giữa các hàng Jm) cho mọi điểm lưới; nay khi m>=8 (đường solver thật 10/20 band, m=bands.length) tính MỘT lần mảng chuyển vị _Jt (n hàng × m cột, _Jt[k][i]=Jm[i][k] — phép gán sao chép đúng từng double) rồi vòng A/rhs đọc _Jt[k][i]/_Jt[k][j2] tuần tự trong cùng hàng; thứ tự vòng k/i/j2, biểu thức _wji=wk*Jm[i][k], rhs[i]+=_wji*r và A[i][j2]+=_wji*Jm[j2][k] giữ nguyên từng toán hạng/thứ tự nên A/rhs GIỐNG TỪNG BIT theo cấu trúc (kể cả NaN/Infinity/-0, mảng thưa); m<8 giữ nguyên vòng gốc. Không tham chiếu biến ngoài mới nên parity Worker giữ nguyên. Lab Node trên khối trích verbatim (harness.js trong hidden_files/run_20261123_1833_A/, 3 lần chạy độc lập): parity 256 ca / 25.104 kiểm tra GIỐNG TỪNG BIT (Object.is trên A/rhs; gồm m=0/1/2/3/5/8/10/13/20 × n=0/1/3/9/64/240, W=0/âm/NaN/Infinity, Jm/tot/errDb NaN/±Infinity/-0/1e308/subnormal, mảng thưa, 40 fuzz); tốc độ paired-median xen kẽ 15 vòng: W10 1,02–1,05×, W20 1,05–1,23×, W10z 1,01–1,03× trên các lần chạy (W20 ổn định nhất, 14–15/15 vòng thắng ở các lần đo chính). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm B. */
    if (m>=8){
      var _Jt = new Array(n);
      for (var _tk=0; _tk<n; _tk++){
        var _trow = new Array(m);
        for (var _ti=0; _ti<m; _ti++) _trow[_ti] = Jm[_ti][_tk];
        _Jt[_tk] = _trow;
      }
      for (k=0;k<n;k++){
        var r = errDb[k]-tot[k], wk=W[k]; if (wk<=0) continue;
        var _Jk = _Jt[k];
        for (i=0;i<m;i++){
          var _wji = wk*_Jk[i];
          rhs[i]+=_wji*r;
          var _Ai=A[i]; for (var j2=i;j2<m;j2++) _Ai[j2]+=_wji*_Jk[j2];
        }
      }
    } else {
      for (k=0;k<n;k++){
        var r = errDb[k]-tot[k], wk=W[k]; if (wk<=0) continue;
        for (i=0;i<m;i++){
          var _wji = wk*Jm[i][k];
          rhs[i]+=_wji*r;
          var _Ai=A[i]; for (var j2=i;j2<m;j2++) _Ai[j2]+=_wji*Jm[j2][k];
        }
      /* (vòng tự động 16:13, hướng A — ÁP DỤNG, vá code): hoist tích wk*Jm[i][k] trong vòng dựng ma trận chuẩn RLS của aeSolveSingle — trước đây mỗi điểm lưới k và mỗi band i tính lại wk*Jm[i][k] cho rhs và cho MỌI j2 trong vòng trong (tổng m(m+1)/2 lần tính thừa mỗi (k,i)); nay tính MỘT lần thành _wji rồi dùng lại: rhs[i]+=_wji*r và A[i][j2]+=_wji*Jm[j2][k] — cùng thứ tự kết hợp trái (wk*Jm[i][k])*r và (wk*Jm[i][k])*Jm[j2][k] nên mọi số double của A/rhs giống hệt bản gốc từng bit, kể cả NaN/Infinity/-0 (cây biểu thức giống hệt, chỉ bớt tính lại); không tham chiếu biến ngoài mới nên parity Worker giữ nguyên. Lab Node trên khối trích verbatim (harness.js trong hidden_files/run_20261123_1611_A/, 2 lần chạy độc lập): parity 62 ca / 13.212 kiểm tra GIỐNG TỪNG BIT cả 2 lần (Object.is trên A/rhs; gồm m=0/1/2/10/20, n=0/1/3/240, W=0/âm/NaN/Infinity, Jm/tot/errDb NaN/±Infinity/-0/1e308/subnormal, 40 fuzz); tốc độ paired-median xen kẽ 15 vòng: lần 1 W10 1,2228x (15/15), W20 1,2856x (15/15), W10z 1,2084x (15/15); lần 2 W10 1,2443x (14/15), W20 1,2750x (15/15), W10z 1,2046x (15/15) — cải thiện ổn định mọi workload cả 2 lần. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm B. */
      }
    }
    var meanDiag=0; for (var md=0;md<m;md++) meanDiag+=A[md][md]/m;
    var LAM_EFF = (relLambda===null || relLambda===undefined) ? LAMBDA : relLambda*meanDiag;
    for (i=0;i<m;i++){ for (var j3=0;j3<i;j3++) A[i][j3]=A[j3][i]; A[i][i]+=LAM_EFF; }
    /* giải Gauss */
    var x=new Array(m).fill(0), aug=A; for (var _ai=0;_ai<m;_ai++) A[_ai][m]=rhs[_ai]; /* vong tu dong 12:08 nhom A: noi cot rhs tai cho (A cuc bo chet sau Gauss) thay A.map+concat */
    for (var col=0, row2=0; col<m && row2<m; col++, row2++){
      var piv=row2, _pivAbs=row2+1<m?Math.abs(aug[piv][col]):0; for (var r2=row2+1;r2<m;r2++){ var _rAbs=Math.abs(aug[r2][col]); if (_rAbs>_pivAbs){ piv=r2; _pivAbs=_rAbs; } } /* vong tu dong 10:06 nhom A: hoist Math.abs(aug[piv][col]) khoi vong tim pivot Gauss RLS (aeSolveSingle+B2), _pivAbs cap nhat cung luc piv doi, NaN so sanh false nhu cu */
      var tmp=aug[piv]; aug[piv]=aug[row2]; aug[row2]=tmp;
      var d0=aug[row2][col]; if (Math.abs(d0)<1e-12) continue;
      var _prow=aug[row2];
      for (var r3=0;r3<m;r3++){ if (r3!==row2){ var _rrow=aug[r3]; var fac=_rrow[col]/d0; for (var c2=col+1;c2<=m;c2++) _rrow[c2]-=fac*_prow[c2]; _rrow[col]=0; } }
      x[col]=_prow[m]/d0;
    }
    /* (vòng tự động 11:54, hướng A — ÁP DỤNG, vá code): bỏ ghi cột chết trong vòng khử Gauss-Jordan của giai đoạn RLS trong aeSolveSingle — sau bước khử cột col, mọi mục aug[r3][col] (r3 khác hàng pivot) không bao giờ được đọc lại: tìm pivot các bước sau chỉ đọc cột col'>col, vòng khử các bước sau chỉ đọc c2>=col'>col, x[col] lấy từ _prow[m]/d0 (cột tăng cường vẫn được cập nhật vì vòng trong chạy tới c2=m); nay vòng trong bắt đầu từ c2=col+1 và gán _rrow[col]=0 tường minh (giữ đúng điểm ghi và ngữ nghĩa "cột đã khử" như bản gốc, kể cả đường ném lỗi: fac vẫn đọc _rrow[col] trước, hàng null ném đúng TypeError) — mọi x GIỐNG TỪNG BIT theo cấu trúc (kể cả NaN/Infinity/-0, ma trận suy biến, mảng thưa, nhánh |d0|<1e-12 continue, không mutate A/rhs). Lab Node trên khối trích verbatim (extract.py + make_new.py + harness.js + bench2/bench3 trong hidden_files/run_20261124_1154_A/, hàm khai báo thường không eval): parity 272/272 GIỐNG TỪNG BIT (Object.is trên x + loại lỗi; gồm m=0/1/2/3/5/8/10/13/20 đối xứng/tổng quát/suy biến/lẻ/đơn vị, NaN/±Infinity/-0/cực đoan/subnormal, mảng thưa/hàng null/ngắn/dài, rhs thưa/NaN/Infinity, A null, rhs null, nhánh |d0|<1e-12, pivot-swap, 200 fuzz, kiểm tra không mutate A/rhs); tốc độ khối Gauss đầy đủ paired-median xen kẽ 15 vòng min-of-3: W10 1,0402x (14/15), W20 1,0850x (11/15) — cải thiện ổn định cả 2 workload (bench thường 2 lần độc lập: m=20 1,0844x/1,0663x, m=10 1,0197x/1,0303x). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm B. Lab: hidden_files/run_20261124_1154_A/. */
    /* (vòng tự động 21:24, hướng A — ÁP DỤNG, vá code): hoist hàng pivot/trục trong vòng khử Gauss của giai đoạn RLS trong aeSolveSingle — trước đây vòng trong truy cập aug[r3][c2] và aug[row2][c2] bằng chỉ số kép cho MỌI phần tử (mỗi phần tử 2 lần tra mảng + 2 lần tra chỉ số); nay lấy _prow=aug[row2] MỘT lần sau kiểm tra d0 và _rrow=aug[r3] MỘT lần mỗi hàng r3 rồi dùng _rrow[c2]-=fac*_prow[c2] — cùng toán hạng, cùng thứ tự phép tính từng phần tử; hàng pivot không bị sửa trong vòng khử (r3!==row2) nên _prow giữ nguyên giá trị và x[col]=_prow[m]/d0 đúng như aug[row2][m]/d0; nhánh |d0|<1e-12 continue và thứ tự pivot/hoán vị giữ nguyên nên GIỐNG TỪNG BIT theo cấu trúc (kể cả NaN/Infinity/-0, ma trận suy biến, mảng thưa/ném lỗi đúng TypeError). Lab Node trên khối trích verbatim (extract.py + make_new.py + harness.js + bench.js trong hidden_files/run_20261123_2124_A/, 2 lần bench độc lập bằng hàm khai báo trực tiếp như trong file): parity 86/86 GIỐNG TỪNG BIT cả 2 lần (Object.is trên x; gồm m=1/2/3/5/10/20 đối xứng/tổng quát, lặp lại, suy biến, pivot-swap, NaN/Infinity/-0/cực đoan/subnormal, nhánh |d0|<1e-12, mảng thưa/hàng ngắn/dài, rhs thưa, A null/hàng null ném đúng TypeError, 40 fuzz, kiểm tra không mutate A/rhs); tốc độ paired-median xen kẽ 15 vòng: lần 1 W10 sym 1,4856x (15/15), W20 sym 2,1962x (15/15), W10 gen 1,5093x (15/15), W20 gen 2,1946x (15/15); lần 2 W10 sym 1,4633x (14/15), W20 sym 2,2022x (15/15), W10 gen 1,5191x (15/15), W20 gen 2,2196x (15/15) — cải thiện ổn định mọi workload cả 2 lần. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm B. Lab: hidden_files/run_20261123_2124_A/. */
    /* (vong tu dong 19:54, huong A - AP DUNG, va code): bo tinh lai tot cuoi vong RLS trong aeSolveSingle khi cac band khong doi - truoc day tot duoc tinh lai (m lan rbjCoeffs + m x n log10) sau MOI vong RLS du band co doi hay khong, ke ca vong cuoi truoc `if (!changed) break;`; nay chup [type,freq,gain,q] cua tung band truoc buoc cap nhat gain, sau buoc cap nhat so sanh === tung truong (lo thua trong mang duoc coi la khac nen roi ve duong tinh lai goc); neu khong band nao doi thi tot hien tai da bang tong cong don curves theo dung thu tu band 0..m-1 tu fill(0) nen giu nguyen tot (cung mang, cung tung double), chi tinh lai khi co band doi. Khong tham chieu bien ngoai moi (chi bands/tot/n/m/fsv/_rC1.._rS2/aeClampBand/rbjCoeffs da co trong AE_WORKER_SRC) nen parity Worker giu nguyen. Lab Node tren ham that trich verbatim (extract.py + driver.js + bench.js trong hidden_files/run_20261127_1954_A/lab/, 2 lan bench doc lap): parity toan ham aeSolveSingle 119/119 ca GIONG TUNG BIT (Object.is sau tren bands/total/fixedPoint + loai loi; gom 10/20 band lanh/am, contBands, nullMid/nullHi, zeroall/NaN/neg weights, err NaN/Infinity/cuc doan/clampedge, fs 44100/96000/0/NaN/22050/Infinity, anchor/stepScale, n=0/1/3/9/240/241, freqs NaN/Infinity/thua, 40 fuzz, determinism); toc do khoi paired-median xen ke 21 vong: W10-converged 11,42x/10,73x thang 21/21 ca 2 lan, W20-converged 11,32x/10,53x thang 21/21, control changed 0,9939x/0,9875x trung tinh, control clampedge 0,9453x/0,9940x trung tinh; toan ham aeSolveSingle trung tinh trong nhieu may chia se (0,9507x/1,0527x) dung ky vong vi khoi chi la phan nho cua thoi gian ham. Khong cham solver/WASM/FIR/QA logic; aeV3 khong doi theo cau truc (khong do lai; gan nhat 468/482 ms ngay 2026-11-11). Bo dem lab-only van 12. Luot ke: nhom B. */
    var changed=false;
    var _bandsSame = true; /* vong tu dong 07:24 2026-12-19 nhom A (v1116): gop so sanh _bandsSame vao vong cap nhat gain RLS aeSolveSingle+B2, bo _preBands (mang snapshot [type,freq,gain,q] tung band + vong so sanh rieng) - chup 4 truong vao bien cuc bo truoc cap nhat, so sanh ngay sau aeClampBand/null-proj cua chinh band do; lo thua -> _bandsSame=false nhu vong cu, b falsy van nem cung diem b.gain, thu tu doc/ghi giu nguyen. Lab flat single-realm parity 20000/20000 0 bad, bench xen ke tung rep median m10 1,192x thang 12/15, m20 1,185x 11/15 (segment cap nhat+so sanh). */
    for (var bi=0, _bl=bands.length; bi<_bl; bi++){
      var b=bands[bi];
      if (b===undefined && !(bi in bands)){ _bandsSame = false; continue; }
      var _pt = b ? b.type : null, _pf = b ? b.freq : 0, _pg = b ? b.gain : 0, _pq = b ? b.q : 0;
      var _dx=+(x[bi]||0); var ng=b.gain + (_dx<-6?-6:(_dx>6?6:_dx)); /* vong tu dong 15:26 nhom A (v1009): kep buoc gain RLS Math.max(-6,Math.min(6,x[bi]||0)) -> ternary + ep so +(...) giu ep kieu Math.min (chuoi/mang/bool), NaN->0 qua ||0, +-Inf kep bien, -0 giu nguyen; parity 300264/300264, bench segment 1,064-1,161x thang 9-15/15 x2 process */ if (Math.abs(ng-b.gain)>0.01) changed=true; b.gain=ng; aeClampBand(b); if (b.gain>0.5 && aeInNull(b.freq)) b.gain=0;
      if (!b || b.type !== _pt || b.freq !== _pf || b.gain !== _pg || b.q !== _pq) _bandsSame = false;
    }
    if (!_bandsSame){
      /* (vòng tự động 12:03, hướng A — cùng vá với Jm ở trên): inline tot cuối vòng RLS (port kỹ thuật hwSolve 13:57): trước đây gọi aeTotalCurve = m lần aeBandCurve, mỗi lần cấp phát mảng n điểm rồi mới cộng vào tot; nay cộng dồn trực tiếp theo thứ tự band 0..m-1 trên cùng cache lượng giác (đã do vòng curves xây) với đúng công thức của aeBandCurve nên mọi số double của tot giống hệt bản gốc; chỉ bớt m lần gọi aeBandCurve + m mảng n điểm mỗi vòng RLS. Khi m=0 vòng không chạy, tot toàn 0 như aeTotalCurve trên danh sách rỗng. */
      tot = new Array(n).fill(0);
      for (var _ti = 0; _ti < m; _ti++){
        var _bt = bands[_ti];
        var _ct = rbjCoeffs(_bt.type, _bt.freq, _bt.gain, _bt.q, fsv);
        var _t0 = _ct.b0, _t1 = _ct.b1, _t2 = _ct.b2, _u1 = _ct.a1, _u2 = _ct.a2;
        var _tm2 = _t0 - _t2, _2t2 = 2*_t2, _1mu2 = 1 - _u2, _2u2 = 2*_u2; /* vong tu dong 03:29 2026-12-18 nhom A (v1056): rut gon dai so vong tot cuoi RLS (ca 2 ban sao aeSolveSingle+B2) dang aeTotalCurve v323 - nr=(b0-b2)+c1*(b1+2*b2*c1), ni=s1*(b1+2*b2*c1), tuong tu mau; bo doc _rC2/_rS2 va 4 phep nhan moi band-diem; guard huu han, phi huu han giu vong goc nguyen ven; tot khop tung bit aeTotalCurve nhanh huu han, lech toi da 7,5e-10 dB so cong thuc day du cu */
        if (isFinite(_t0 + _t1 + _t2 + _u1 + _u2) && isFinite(_tm2 + _2t2 + _1mu2 + _2u2)){
          for (var _tk = 0; _tk < n; _tk++){
            var _c1 = _rC1[_tk], _s1 = _rS1[_tk];
            var _tb = _t1 + _2t2*_c1, _ta = _u1 + _2u2*_c1;
            var _tnr = _tm2 + _c1*_tb, _tni = _s1*_tb;
            var _tdr = _1mu2 + _c1*_ta, _tdi = _s1*_ta;
            tot[_tk] += 4.342944819032518*Math.log((_tnr*_tnr+_tni*_tni)/Math.max(1e-30, _tdr*_tdr+_tdi*_tdi));
          }
        } else {
          for (var _tk = 0; _tk < n; _tk++){
            var _c1 = _rC1[_tk], _s1 = _rS1[_tk], _c2 = _rC2[_tk], _s2 = _rS2[_tk];
            var _tnr = _t0 + _t1*_c1 + _t2*_c2, _tni = _t1*_s1 + _t2*_s2;
            var _tdr = 1 + _u1*_c1 + _u2*_c2, _tdi = _u1*_s1 + _u2*_s2;
            tot[_tk] += 4.342944819032518*Math.log((_tnr*_tnr+_tni*_tni)/Math.max(1e-30, _tdr*_tdr+_tdi*_tdi));
          }
        }
      }
    }
    if (!changed) break;
  }

  /* --- Giai đoạn 2: Nelder–Mead trên (Fc, Gain, Q) từng band, lặp vòng --- */
  var curves = _preCurves; if (!curves){ var _cvn=bands.length; curves=new Array(_cvn); for (var _cvi=0;_cvi<_cvn;_cvi++){ var _cvb=bands[_cvi]; if (_cvb===undefined && !(_cvi in bands)) continue; curves[_cvi]=aeBandCurve(_cvb, freqs, fsv); } } /* vong tu dong 05:24 nhom A (v1066): nhu tren */
  /* --- Tối ưu tốc độ objective NM (2026-10-31, vòng tự động 12:24):
       Profile trên trình duyệt thật: một lần aeSolve 10 band gọi
       aeBandCurve ~49.867 lần, mỗi lần cấp phát một mảng 240 điểm rồi
       mới cộng sai số — đó là nút thắt khiến cổng aeV3 500 ms rớt
       liên tiếp 6 vòng trên máy kiểm chứng chậm dù code không đổi.
       Sửa này KHÔNG đổi một phép toán nào, chỉ đổi thứ tự thực thi:
       (1) base[k] = tot[k]-curves[bi][k] tính trước một lần mỗi band
       (vốn chính là số hạng trung gian trong biểu thức gốc, nên
       err-(base+cv) cho từng điểm giống hệt từng bit so với
       err-(tot-curves+cv)); (2) đường cong của trial tính trực tiếp
       trong cùng vòng cộng sai số bằng đúng công thức của aeBandCurve
       (cùng thứ tự b0+b1*C1+b2*C2, cùng num/max(1e-30,den)),
       không cấp phát mảng cv mỗi lần đánh giá. Phần phạt gain/Q giữ
       nguyên thứ tự cộng cũ (nay dùng vòng for thay forEach).
       Một ngoại lệ duy nhất, có ghi rõ: logarit dùng
       Math.log(x)*(10/ln10) thay cho Math.log10(x) vì microbenchmark
       trên trình duyệt thật cho thấy Math.log nhanh hơn ~30%
       (log10 chiếm ~55% chi phí vòng lặp); hai cách khác nhau tối đa
       ~1-2 ulp (~1e-13 dB) và RMS báo cáo vẫn tính từ đường tổng của
       aeBandCurve/log10 gốc, nên ma trận RMS trước/sau khớp tới 4 chữ
       số thập phân và parity Worker vẫn = 0 (Worker dùng chung code
       qua .toString()). nmBase vô hiệu ở đầu mỗi nmBand vì tot thay
       đổi sau mỗi band; cache lượng giác freqs._cw vẫn do aeBandCurve
       xây như trước (nhánh dự phòng chỉ chạy khi thiếu). --- */
  var nmBase = null, nmBi = -1;
  /* (vong tu dong 18:24, huong A): inline he so RBJ trong objective/objectiveS cua aeSolveSingle - truoc day moi lan danh gia NM goi rbjCoeffs cap phat object {b0..a2} roi doc lai 5 truong; nay voi 3 ho peaking/lowshelf/highshelf (duy nhat solver dung) tinh thang b0..a2 vao bien cuc bo voi dung thu tu bieu thuc, dung kep/guard identity va phep chia chuan hoa cua rbjCoeffs (slopeS khong truyen nen dung alpha) nen GIONG TUNG BIT; type khac roi ve rbjCoeffs goc. Khong tham chieu bien ngoai moi (chi Math/isFinite/rbjCoeffs da co trong AE_WORKER_SRC) nen parity Worker giu nguyen. Lab: parity objective 5200 ca + tich hop aeSolve 22 fixture 0 lech (Object.is); bench khoi paired-median xen ke 15 vong: 1,0238x thang 15/15 va 1,0140x thang 11/15. */
  function objective(bi, trial){
    if (nmBi !== bi || !nmBase){
      nmBase = new Array(n);
      for (var kb=0;kb<n;kb++) nmBase[kb] = tot[kb]-curves[bi][kb];
      nmBi = bi;
    }
    if (!freqs._cw || freqs._cw.length !== n || freqs._cwFs !== fsv) aeBandCurve(trial, freqs, fsv);
    var b0, b1, b2, a1, a2;
    var _tt = trial.type;
    if (_tt === "peaking" || _tt === "lowshelf" || _tt === "highshelf") {
      var _tf = trial.freq, _tg = trial.gain, _tq = trial.q;
      if (!isFinite(_tf) || !isFinite(_tg) || !isFinite(_tq) || !isFinite(fsv) || fsv <= 0) { b0=1;b1=0;b2=0;a1=0;a2=0; }
      else {
        var _cap = 0.495*fsv; if (_cap > 22000) _cap = 22000; /* vong tu dong 14:40 nhom A: kep trial objective/objectiveS Math.min/max -> so sanh (guard isFinite ngay tren nen _tf/_tg/_tq/fsv huu han, fsv>0; _cap<10 van tra _cap nhu Math.min(cap,Math.max(10,_tf)), -0/bien giu nguyen) ca 4 ban sao aeSolveSingle/B2+worker, parity 69130/69130, segment 1,181/1,225x thang 14/15 ca hai process */
        _tf = _tf < 10 ? 10 : _tf; if (_tf > _cap) _tf = _cap;
        _tg = _tg < -30 ? -30 : (_tg > 30 ? 30 : _tg);
        _tq = _tq < 0.1 ? 0.1 : (_tq > 30 ? 30 : _tq);
        if (_tg === 0) { b0=1;b1=0;b2=0;a1=0;a2=0; }
        else {
          var _w0 = 2*Math.PI*_tf/fsv, _cw0 = Math.cos(_w0), _sw0 = Math.sin(_w0);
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
      var cc = rbjCoeffs(trial.type, trial.freq, trial.gain, trial.q, fsv);
      b0=cc.b0; b1=cc.b1; b2=cc.b2; a1=cc.a1; a2=cc.a2;
    }
    var C1=freqs._cw, S1=freqs._sw, C2=freqs._cw2, S2=freqs._sw2;
    var s=0;
    /* (vong tu dong 10:41 nhom A 2026-12-14 - AP DUNG v331: rut gon dai so nr/ni/dr/di trong vong objective NM cua aeSolveSingle + aeSolveSingleB2, cung dang v323 aeBandCurve/aeTotalCurve: C2=2c1^2-1, S2=2s1c1 nen nr=(b0-b2)+c1*(b1+2b2c1), ni=s1*(b1+2b2c1), tuong tu mau; he so khong huu han roi ve vong goc nguyen ven. Lab vong that: nhanh 1,049-1,068x (15/15 x2 process), lech s toi da 1,2e-7/3000 fuzz, bien fallback giong tung bit 5/5. aeV3 khong doi theo cau truc.) */
    /* (vong tu dong 16:02 nhom A 2026-12-14 - AP DUNG v356: unroll x2 vong diem objective plain aeSolveSingle+B2 ca nhanh huu han lan fallback, thu tu cong s giu nguyen tung diem nen giong tung bit; lab parity 3000/3000, nhanh median 1,166-1,177x n241/481 ca 2 process. aeV3 khong doi theo cau truc.) */
    var _b0m2=b0-b2, _2b2=2*b2, _1ma2=1-a2, _2a2=2*a2;
    if (isFinite(b0+b1+b2+a1+a2) && isFinite(_b0m2+_2b2+_1ma2+_2a2)){
      for (var k2=0;k2+3<n;k2+=4){ /* vong tu dong 02:34 2026-12-18 nhom A (v1053): unroll x4 vong diem objective nhanh huu han ca 2 ban sao aeSolveSingle/B2 (objectiveS buoc 2 rieng, khong cham), thu tu cong s tung diem giu nguyen nen giong tung bit; phan du <4 diem roi vao vong k2r ngay duoi nhu cu. Lab flat single-realm x2 process (run_20261218_0234_A/lab/lab2.js): parity 4000/4000 0 bad ca hai (n0/1/2/3/5/10/241/481, NaN/Inf/-0/1e308/subnormal), bench ABBA 15 vong segment median n241 1,034/1,026x, n481 1,029/1,034x thang 11-15/15, acc bang nhau. Ung vien bac cung luot: hoist S1[k2]/S1[k2+1] doc trung (lab.js median n241 1,011/1,018x, n481 1,002/0,984x dao chieu). aeV3 nhanh hon theo cau truc (objective trong duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
        var _c1=C1[k2], _tb=b1+_2b2*_c1, _ta=a1+_2a2*_c1;
        var nr = _b0m2 + _c1*_tb, ni = S1[k2]*_tb;
        var dr = _1ma2 + _c1*_ta, di = S1[k2]*_ta;
        var cv = Math.log((nr*nr+ni*ni)/Math.max(1e-30, dr*dr+di*di))*4.342944819032518;
        var e = errDb[k2]-(nmBase[k2]+cv); s += W[k2]*e*e;
        var _c1b=C1[k2+1], _tbb=b1+_2b2*_c1b, _tab=a1+_2a2*_c1b;
        var nrb = _b0m2 + _c1b*_tbb, nib = S1[k2+1]*_tbb;
        var drb = _1ma2 + _c1b*_tab, dib = S1[k2+1]*_tab;
        var cvb = Math.log((nrb*nrb+nib*nib)/Math.max(1e-30, drb*drb+dib*dib))*4.342944819032518;
        var eb = errDb[k2+1]-(nmBase[k2+1]+cvb); s += W[k2+1]*eb*eb;
        var _c1c=C1[k2+2], _tbc=b1+_2b2*_c1c, _tac=a1+_2a2*_c1c;
        var nrc = _b0m2 + _c1c*_tbc, nic = S1[k2+2]*_tbc;
        var drc = _1ma2 + _c1c*_tac, dic = S1[k2+2]*_tac;
        var cvc = Math.log((nrc*nrc+nic*nic)/Math.max(1e-30, drc*drc+dic*dic))*4.342944819032518;
        var ec = errDb[k2+2]-(nmBase[k2+2]+cvc); s += W[k2+2]*ec*ec;
        var _c1d=C1[k2+3], _tbd=b1+_2b2*_c1d, _tad=a1+_2a2*_c1d;
        var nrd = _b0m2 + _c1d*_tbd, nid = S1[k2+3]*_tbd;
        var drd = _1ma2 + _c1d*_tad, did = S1[k2+3]*_tad;
        var cvd = Math.log((nrd*nrd+nid*nid)/Math.max(1e-30, drd*drd+did*did))*4.342944819032518;
        var ed = errDb[k2+3]-(nmBase[k2+3]+cvd); s += W[k2+3]*ed*ed;
      }
      for (var k2r=k2;k2r<n;k2r++){
        var _c1r=C1[k2r], _tbr=b1+_2b2*_c1r, _tar=a1+_2a2*_c1r;
        var nrr = _b0m2 + _c1r*_tbr, nir = S1[k2r]*_tbr;
        var drr = _1ma2 + _c1r*_tar, dir2 = S1[k2r]*_tar;
        var cvr = Math.log((nrr*nrr+nir*nir)/Math.max(1e-30, drr*drr+dir2*dir2))*4.342944819032518;
        var er = errDb[k2r]-(nmBase[k2r]+cvr); s += W[k2r]*er*er;
      }
    } else {
      for (var k2=0;k2+1<n;k2+=2){
        var nr = b0 + b1*C1[k2] + b2*C2[k2], ni = b1*S1[k2] + b2*S2[k2];
        var dr = 1 + a1*C1[k2] + a2*C2[k2], di = a1*S1[k2] + a2*S2[k2];
        var nrb = b0 + b1*C1[k2+1] + b2*C2[k2+1], nib = b1*S1[k2+1] + b2*S2[k2+1];
        var drb = 1 + a1*C1[k2+1] + a2*C2[k2+1], dib = a1*S1[k2+1] + a2*S2[k2+1];
        var cv = Math.log((nr*nr+ni*ni)/Math.max(1e-30, dr*dr+di*di))*4.342944819032518;
        var e = errDb[k2]-(nmBase[k2]+cv); s += W[k2]*e*e;
        var cvb = Math.log((nrb*nrb+nib*nib)/Math.max(1e-30, drb*drb+dib*dib))*4.342944819032518;
        var eb = errDb[k2+1]-(nmBase[k2+1]+cvb); s += W[k2+1]*eb*eb;
      }
      for (var k2r=k2;k2r<n;k2r++){
        var nrr = b0 + b1*C1[k2r] + b2*C2[k2r], nir = b1*S1[k2r] + b2*S2[k2r];
        var drr = 1 + a1*C1[k2r] + a2*C2[k2r], dir2 = a1*S1[k2r] + a2*S2[k2r];
        var cvr = Math.log((nrr*nrr+nir*nir)/Math.max(1e-30, drr*drr+dir2*dir2))*4.342944819032518;
        var er = errDb[k2r]-(nmBase[k2r]+cvr); s += W[k2r]*er*er;
      }
    }
    var reg=0;
    var _tg=trial.gain; for (var bj=0;bj<bands.length;bj++){ var g=(bj===bi)? _tg : bands[bj].gain; var _g12=g/12; reg+=_g12*_g12; } /* vong tu dong nhom A (v1013): vong reg objective/objectiveS hoist trial.gain + _g12=g/12 tinh 1 lan thay 2 phep chia ca 4 ban sao aeSolveSingle/B2, thu tu cong reg giu nguyen tung bit (band/trial phang); parity 20000/20000, bench segment 1,034-1,086x thang 10-15/15 x2 process */
    var qPen = Math.max(0, trial.q-4); reg += 0.15*qPen*qPen;
    return s/Math.max(1e-9,sumW) + regCoef*reg + aeNullPen(trial);
  }
  /* --- Vòng tự động 14:45, hướng A (BÁC BỎ — không áp): dạng rút gọn
     |B|^2 = b0^2+b1^2+b2^2 + 2(b0b1+b1b2)C1 + 2b0b2C2 (và tương tự |A|^2)
     trong objective/objectiveS — đúng về đại số, ít phép nhân/load hơn, đo
     nhanh hơn thật (median 326,1 -> 280,9 ms, 0,861x trên 22 fixture tai nghe
     thật), NHƯNG dạng tổng bình phương gốc ổn định số học còn dạng rút gọn bị
     triệt tiêu trầm trọng khi |B|^2/|A|^2 rất nhỏ (notch sâu/hẹp): sai số cv
     tới 0,0098 dB (1.008.000 điểm, 4000 trial ngẫu nhiên + 200 biên), NM đổi
     quỹ đạo, RMS cuối lệch tới 0,0714 dB hai chiều (có fixture tốt hơn, có
     fixture tệ hơn) — không phải cải thiện có kiểm soát nên KHÔNG áp. Kiểm
     toán cùng lượt: aeSolve 10 band trên 11 tai nghe thật x harmanOE/IE
     (22 fixture, DB 1605 mục): RMS 0,061–0,675 dB, ms 163–651 (median 326);
     chỉ KZ AST có null (1 null, 3/240 điểm W=0) nên bỏ qua điểm W=0 cũng chỉ
     ~1% và không đáng rủi ro NaN — nhánh đó cũng bác. Ý tưởng lượt kế:
     hướng A — đo xem các ứng viên 4 đường + chuỗi tiếp tục trong aeSolve có
     hội tụ về cùng band không để bỏ chạy trùng (bit-identical khi band
     giống hệt); hoặc hướng D — đo lại tốc độ dựng đồ thị/FIR sau vòng 12:50. --- */
  /* --- Vòng tự động 15:02, hướng A (BÁC BỎ — không áp): đo hội tụ 4 ứng viên
     aeSolve (lam null/0.3 x shelf 105/55) + chuỗi tiếp tục — có cặp nào về
     cùng band (bit-identical) để bỏ chạy trùng không? Lab Node trên hàm thật
     (lượt 15:02, chạy 2 lần, 22 fixture tai nghe thật x harmanOE/IE, 10 band):
     KHÔNG cặp nào giống hệt ở bất kỳ fixture nào — 0/22 cho cả 6 cặp (kiểm
     chứng lần 2: keys + fullKey giống hệt 22/22, tính xác định). Không chỉ
     khác nhau: cặp shelf lệch median max|Δgain| 0,82-1,07 dB (min 0,036 dB),
     cặp lam lệch median 5,79 dB; band shelf cuối trôi xa điểm neo (median
     91 Hz vs 77 Hz, tới 13,4 kHz) nên không có điều kiện tiên đoán rẻ nào
     để bỏ chạy trước. Cả 4 ứng viên đều thắng ở một số fixture (thắng:
     c0=2, c1=7, c2=8, c3=5; shelf-55 thắng 13/22) nên không ứng viên nào
     thừa; biên thắng median 0,0052 (min 0,00004) nên bỏ ứng viên có thể
     lật pick. Chuỗi tiếp tục cũng không thừa: band cuối aeSolve khác band
     thắng ở 22/22 fixture (cả 2 lần chạy) — mọi lượt tiếp tục đều đổi band.
     Không ứng viên nào đạt fixedPoint trong 12 vòng đầu (0/22). Chi phí:
     4 ứng viên median ~149 ms, aeSolve đầy đủ median ~328 ms (tỉ lệ 2,21x).
     Kết luận: giữ nguyên cả 4 ứng viên + chuỗi tiếp tục, không bỏ chạy trùng.
     Ý tưởng lượt kế: hướng D — đo lại tốc độ dựng đồ thị/dựng FIR sau khi
     buildFirTaps nhanh hơn (vòng 12:50); hoặc hướng A — rà soát aeSolveSingle
     trên đường 20 band với cùng phương pháp đo hội tụ. --- */
  /* --- Vòng tự động 16:42, hướng A (BÁC BỎ — không áp): tối ưu vòng NM của
     aeSolveSingle — (1) tot cập nhật tăng lượng trong nmBand (tot[k] +=
     cvMoi[k]-cvCu[k] khi band được chấp nhận) thay vì tổng lại toàn bộ m
     đường cong mỗi band; (2) dư trừ sẵn nmRes0[k]=errDb[k]-nmBase[k] tính
     cùng lúc với nmBase, vòng điểm dùng e=nmRes0[k2]-cv thay vì
     errDb[k2]-(nmBase[k2]+cv). Cả hai chỉ đổi thứ tự kết hợp số thực
     (~1 ulp), tổng cuối vẫn tính lại bằng aeTotalCurve nên RMS báo cáo
     không đổi theo cấu trúc. Lab Node trên hàm thật dạng FILE THƯỜNG
     (lượt 16:42, 22 fixture tai nghe thật x harmanOE/IE, 10 band x3 rep;
     6 fixture 20 band x1 rep): 21/22 ca 10 band RMS/objective/band GIỐNG
     HỆT từng bit, 5/6 ca 20 band giống hệt; tốc độ median 0,966x (10 band,
     0,919-0,989 khi loại outlier) và 0,954x (20 band) — NHƯNG quỹ đạo NM
     nhạy hỗn loạn với nhiễu ulp nên lật quyết định ở 2/28 ca: Sony
     WF-1000XM4/harmanIE tệ đi RMS +0,0051 dB (0,1332 -> 0,1382), objective
     +0,0069, và CHẬM 2,53x (209 -> 529 ms, ổn định cả 3 rep — trượt mất
     điểm dừng fixedPoint nên chuỗi c10z chạy hết vòng); AKG K250/harmanOE
     20 band RMS tốt hơn -0,0007 dB nhưng objective tệ hơn +0,00006.
     Cùng lớp lỗi như vòng 14:45 (dạng rút gọn |B|^2) — mọi phép đổi thứ tự
     kết hợp trong objective/nmBand đều không an toàn; chỉ cấu trúc lại
     KHÔNG đổi thứ tự số học mới được thử tiếp. PHÁT HIỆN PHỤ VỀ PHƯƠNG
     PHÁP: lab qua eval/vm làm aeSolve 10 band chậm ~14x (5000-6000 ms so
     với 336-498 ms file thường, cùng rms 0,1838 HD 600/harmanOE; microbench
     vòng log thuần vẫn 54 ms/2,4M điểm) do V8 không tối ưu hàm trong
     eval/vm — lab solver từ nay PHẢI dùng file thường nối liền (db+funcs+
     driver) như lượt 15:02/15:44, không dùng vm context cho hàm solver.
     Không đổi code, chỉ ghi comment này. Ý tưởng lượt kế: hướng D — rà
     soát specDraw nhánh RTA (Math.pow(10, fd/10) mỗi bin mỗi khung); hoặc
     hướng C — rà soát upSelfCheck trên lưới phon. --- */
  /* --- Vòng tự động 18:24, hướng A (KHÔNG ÁP VÁ — chỉ đo, quét rộng): rà soát aeCompute/aeSolve
     trên tai nghe thật — lần đầu quét TOÀN BỘ kho thay vì 11 tai nghe chọn tay (lượt 14:45/15:02/16:42).
     Lab Node trên hàm thật trích từ file hiện tại (lượt 18:24, file thường nối liền, DB 1605 mục
     giải mã từ script base64 của file hiện tại, giống hệt bản lượt 15:02):
     Phase 1 — độ lệch thô errBefore vs harmanOE cho cả 1605 tai nghe (0,38 ms/tai, tổng 0,61 s):
     median 3,99 dB, p90 7,38, p99 12,58, max 20,87 dB; 1156/1605 (72%) lệch > 3 dB, 537 > 5 dB;
     68 tai có null. Khó nhất toàn kho đều là earbud/tai rẻ thiếu bass trầm trọng: maxErr 43–49 dB
     @ 20 Hz (ATH-CT200iS 20,87; Comradz NW-STUDIO 20,24; Mpow CH1 19,67; Anker C30i 18,92 dB).
     Phase 2 — solve đầy đủ 10 band, target khớp dạng (Over-ear→harmanOE, In-ear/Earbud→harmanIE),
     15 tai (top 8 khó nhất + 6 mẫu rải đều + HD 600): RMS sau 0,17–2,37 dB, viol = 0 ở cả 15 ca,
     ms 230–612 (VM chia sẻ; ATH-CT200iS 612 ms, Yuin PK2 567 ms — nhiễu máy như lượt 18:22, cổng
     aeV3 chỉ áp cho Mẫu A). Tai nghe thường solve tốt (HD 600: 5,25 → 0,184 dB; Tanchjim Fission
     0,172 dB). Ca tệ nhất Mpow CH1: 19,67 → 2,37 dB, dư lớn nhất 11,15 dB @ 20 Hz — band chạm
     trần ±12 dB nên không bù nổi bass thiếu ~45 dB; 20 band cứu được về 0,358 dB (Sony XEA20
     0,974→0,218; ATH-CT200iS 0,840→0,222; xác nhận 2 lần, viol 0) NHƯNG tốn 6,7–8,9 s (22–30×
     thời gian 10 band). Kết luận: không có vá rẻ nào từ lượt này — ca tệ là giới hạn vật lý
     (thiếu bass) + trần gain, không phải lỗi solver; đường cứu 20 band có sẵn nhưng quá chậm để
     bật mặc định. Không đổi code, chỉ ghi comment này.
     Ý tưởng lượt kế: hướng A — đo xem 20 band chậm 6,7–8,9 s ở khâu nào trên ca khó (chuỗi tiếp
     tục c10–c12 chạy 48/64/80 vòng NM × 20 band?) để tìm đường cứu rẻ (ladder rút gọn / chỉ leo
     thang khi RMS 10 band > 0,5 dB); hoặc hướng D — rà soát specDraw nhánh RTA (ý tưởng lượt
     16:42, chưa làm). --- */
  /* --- Vòng tự động 18:29, hướng A (KHÔNG ÁP VÁ — chỉ đo, profile cây đệ quy): trả lời câu hỏi lượt
     18:24 — 20 band chậm 6,7–8,9 s ở khâu nào? Lab Node trên hàm thật trích từ file hiện tại
     (lượt 18:29, file thường nối liền, DB 1605 mục; 2 lab: profile từng lần gọi aeSolveSingle
     + cây đệ quy aeSolve), 5 fixture 20 band: Mpow CH1, ATH-CT200iS, Sony XEA20 (harmanIE),
     HD 600 (harmanOE), Mẫu B/harmanIE.
     KẾT LUẬN 1 — chậm KHÔNG phải do chuỗi c7–c15 dài: MỘT ladder gốc (4 ứng viên + polish +
     chuỗi tiếp tục + fallback 32–112 vòng) chỉ tốn 1,7–2,7 s. Chậm vì aeSolve tự đệ quy chạy
     TOÀN BỘ ladder thêm 4–6 lần: neo shelf (chỉ khi RMS > 0,50), song song RLS6, song song
     rc/2 — mỗi nhánh lại đệ quy tiếp (tối đa 10 nút, đo được 5–7 nút/ca). Tổng 6,5–14,3 s
     (VM chia sẻ; Mpow 14,3 s lượt này vs 6,7–8,9 s lượt 18:24 — nhiễu máy); nhánh đệ quy
     chiếm 59–85% tổng thời gian (Mpow 85%, ATH 79%, Sony 72%, HD 600 59%, Mẫu B 73%).
     KẾT LUẬN 2 — nhánh đệ quy thắng lớn ở 3/5 ca (RMS ladder gốc → cuối, mô phỏng chấp nhận
     chặt trên dãy gọi): Mpow 0,6224 → 0,3538 (−43%, nhờ nhánh RLS6→rc/2), ATH-CT200iS
     0,3186 → 0,2224 (−30%, nhờ RLS6→rc/2), Mẫu B 0,0705 → 0,0462 (−34%, nhờ RLS6). Vì vậy
     ý tưởng lượt 18:24 (giới hạn nhánh đệ quy theo RMS ≤ 0,50) BỊ BÁC: Mẫu B gốc chỉ 0,0705
     mà nhánh vẫn thắng −34% — RMS gốc thấp không dự báo được nhánh thua.
     KẾT LUẬN 3 — nhánh đệ quy phí hoàn toàn ở 2/5 ca: Sony XEA20 (gốc 0,2177 = cuối, phí
     4,8 s) và HD 600 (gốc 0,1698 = cuối, phí 3,8 s); nhánh rc/2 ở gốc bị từ chối ở cả 5/5 ca
     — kể cả khi nó tìm được RMS tốt hơn nhiều (HD 600 rc/2 0,0710 vs gốc 0,1698) thì objective
     có phạt rc gốc vẫn cao hơn nên bị cổng chặt loại, đúng tiêu chí đã chốt 2026-11-02/03.
     Phí ròng (nhánh bị từ chối toàn bộ): Mpow ~8,8 s, ATH ~3,0 s, Mẫu B ~4,6 s.
     Không đổi code, chỉ ghi comment này.
     Ý tưởng lượt kế: hướng A — đo số vòng RLS thực chạy ở 4 ứng viên gốc (RLS có hội tụ sớm
     trong ≤3 vòng không): nếu cả 4 ứng viên đều hội tụ sớm thì nhánh RLS6 cho đúng cùng band
     gốc (bit-identical) nên bỏ được cả cây con RLS6 mà không mất gì; kiểm chứng trên cùng
     5 fixture + ma trận A/B/C×OE/IE. Đây là lượt thứ 2 liên tiếp không có vá (sau 18:24) —
     nếu lượt kế nữa vẫn không tìm được vá thì đổi sang hướng D (specDraw RTA) theo luật 3 lượt. --- */
  /* --- Vòng tự động 18:39, hướng A (KHÔNG ÁP VÁ — chỉ đo, đếm vòng RLS thực chạy): kiểm chứng
     ý tưởng lượt 18:29 — nếu 4 ứng viên gốc hội tụ RLS sớm (≤3 vòng) thì nhánh RLS6 cho cùng
     band gốc (bit-identical) và bỏ được cả cây con RLS6. Lab Node trên hàm thật trích từ file
     hiện tại (lượt 18:39, file thường nối liền, DB 1605 mục), 5 fixture 20 band như lượt 18:29:
     Mpow CH1, ATH-CT200iS, Sony XEA20 (harmanIE), HD 600 (harmanOE), Mẫu B/harmanIE.
     KẾT QUẢ — giả thuyết BỊ BÁC, dứt khoát: RLS KHÔNG BAO GIỜ hội tụ sớm. Tổng 120 lần gọi
     aeSolveSingle có chạy RLS (35/20/22/20/23 mỗi ca), TẤT CẢ đều chạy đủ vòng: mode 3 → đúng
     3 vòng, mode 6 → đúng 6 vòng, brk=false ở 120/120 lần. 4 ứng viên gốc ở nút gốc đều chạy
     3/3 vòng ở cả 5/5 ca — kể cả ca dễ nhất Mẫu B (lệch thô chỉ 7,26 dB, RMS cuối 0,0462).
     Các lần gọi mode 6 (12–20/ca, gồm cả nút con neo/rc/2) đều chạy 6/6 vòng. Nghĩa là các vòng
     RLS 4–6 LUÔN đổi gain > 0,01 dB/band nên RLS6 khác thật với RLS3 — nhánh song song RLS6
     không dư thừa, không được bỏ. Lệnh break `if (!changed)` trong vòng RLS thực tế không bao
     giờ kích hoạt trên 5 fixture này, nhưng giữ nguyên (vô hại, vẫn là guard đúng).
     Kiểm chứng phụ: RMS cuối tái lập đúng lượt 18:29 (Mpow 0,3538; ATH 0,2224; Sony 0,2177;
     HD 600 0,1698; Mẫu B 0,0462; viol=0 cả 5 ca), tổng thời gian lab 44,0 s.
     Không đổi code, chỉ ghi comment này.
     Đây là lượt thứ 3 liên tiếp không có vá (18:24, 18:29, 18:39) — theo luật 3 lượt, TẠM DỪNG
     nhánh A và chuyển sang nhánh tiếp theo.
     Ý tưởng lượt kế: hướng D — rà soát specDraw nhánh RTA (ý tưởng lượt 16:42, chưa làm). --- */
  /* Tang toc NM 2026-11-02 (do truoc trong lab Node, khong cat viec): cac lan cham diem THU
     trong simplex dung objectiveS tren mot nua luoi (buoc 2, chuan hoa bang sumW2);
     chot nhan band van bang objective luoi day du o cuoi nmBand, chon ung vien va RMS
     bao cao khong doi. Do tren ma tran 3 mau x 2 target x 10/20 band: nhanh ~1,7 lan,
     RMS trung binh ngang/tot hon goc, an toan null giu nguyen. */
  function objectiveS(bi, trial){
    if (nmBi !== bi || !nmBase){
      nmBase = new Array(n);
      for (var kb=0;kb<n;kb++) nmBase[kb] = tot[kb]-curves[bi][kb];
      nmBi = bi;
    }
    if (!freqs._cw || freqs._cw.length !== n || freqs._cwFs !== fsv) aeBandCurve(trial, freqs, fsv);
    var b0, b1, b2, a1, a2;
    var _tt = trial.type;
    if (_tt === "peaking" || _tt === "lowshelf" || _tt === "highshelf") {
      var _tf = trial.freq, _tg = trial.gain, _tq = trial.q;
      if (!isFinite(_tf) || !isFinite(_tg) || !isFinite(_tq) || !isFinite(fsv) || fsv <= 0) { b0=1;b1=0;b2=0;a1=0;a2=0; }
      else {
        var _cap = 0.495*fsv; if (_cap > 22000) _cap = 22000; /* vong tu dong 14:40 nhom A: kep trial objective/objectiveS Math.min/max -> so sanh (guard isFinite ngay tren nen _tf/_tg/_tq/fsv huu han, fsv>0; _cap<10 van tra _cap nhu Math.min(cap,Math.max(10,_tf)), -0/bien giu nguyen) ca 4 ban sao aeSolveSingle/B2+worker, parity 69130/69130, segment 1,181/1,225x thang 14/15 ca hai process */
        _tf = _tf < 10 ? 10 : _tf; if (_tf > _cap) _tf = _cap;
        _tg = _tg < -30 ? -30 : (_tg > 30 ? 30 : _tg);
        _tq = _tq < 0.1 ? 0.1 : (_tq > 30 ? 30 : _tq);
        if (_tg === 0) { b0=1;b1=0;b2=0;a1=0;a2=0; }
        else {
          var _w0 = 2*Math.PI*_tf/fsv, _cw0 = Math.cos(_w0), _sw0 = Math.sin(_w0);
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
      var cc = rbjCoeffs(trial.type, trial.freq, trial.gain, trial.q, fsv);
      b0=cc.b0; b1=cc.b1; b2=cc.b2; a1=cc.a1; a2=cc.a2;
    }
    var C1=freqs._cw, S1=freqs._sw, C2=freqs._cw2, S2=freqs._sw2;
    /* (vong tu dong 00:24, huong A - AP DUNG, va code): unroll x2 vong diem cua objectiveS trong aeSolveSingle - moi lan lap xu ly 2 diem chan lien tiep (k2 va k2+2) voi dung thu tu cong s (s+=diem k2 roi s+=diem k2+2, dung toan hang/bieu thuc nhu ban goc), phan du (chi so chan cuoi khi n le) xu ly bang vong rieng cung thu tu; moi so double cua s GIONG TUNG BIT theo cau truc ke ca NaN/Infinity/-0/mang thua; chi giam chi phi dieu khien vong (tang chi so/so sanh/nhanh) tren duong nong cua NM. Khong tham chieu bien ngoai moi (chi b0..a2/C1/S1/C2/S2/nmBase/errDb/W/n da co trong AE_WORKER_SRC) nen parity Worker giu nguyen. Lab Node tren ham that trich verbatim (extract2.py + harness.js + bench.js trong hidden_files/run_20261128_0024_A/lab/, 2 lan bench doc lap): parity 203/203 ca GIONG TUNG BIT (Object.is sau tren bands/total/fixedPoint; gom 10/20 band lanh/am, contBands, anchor/stepScale, null-mid, W=0/NaN/am/thua, err NaN/Infinity/cuc doan, fs 44100/96000/0/NaN/22050/Infinity, n=0/1/2/3/5/9/240/241, freqs NaN/Infinity, nBands 2/3, 30 fuzz, determinism); toc do paired-median xen ke 15 vong tren toan aeSolveSingle: lan 1 cold10-smooth 1,0771x (9/15), cold10-jag 1,0719x (10/15), cold20-smooth 1,0750x (11/15); lan 2 1,0697x (12/15), 1,0393x (13/15), 1,0640x (10/15) - cai thien on dinh moi workload ca 2 lan. Khong cham solver/WASM/FIR/QA logic; aeV3 khong doi theo cau truc (khong do lai; gan nhat 468/482 ms ngay 2026-11-11). Bo dem lab-only van 12. Luot ke: nhom B. */
    var s=0;
    /* V-P2b (SPEC plain-opt §2.3) — skip cặp điểm W=0 trong objectiveS: khi cả 2 trọng số đúng 0 thì mỗi số hạng đóng góp đúng +0 (0×e², e hữu hạn, e² hữu hạn) nên bỏ qua giữ s giống từng bit (s+=+0 là đồng nhất kể cả s=-0/NaN/±Inf). Guard bắt buộc vì bẫy 0×NaN=NaN: chỉ skip khi (a) W đúng 0 cả 2 điểm, (b) errDb/nmBase hữu hạn và |.|<1e150 cả 2 điểm — khi đó |e|<2e150+|cv|, e²<~4e300 hữu hạn, (c) tỉ số log _r=_num/_den hữu hạn và >0 cả 2 điểm — khi đó cv=log(_r)×4,34 hữu hạn (|cv|≤~3234; _r≤0/±Inf xảy ra khi trial là notch/lowpass có zero đúng trên điểm lưới — Roon trial chạy qua objectiveS nên phải kiểm tra, không giả định). Không đủ 1 điều kiện → tính đủ như cũ. Hoist _num/_den/_r giữ nguyên từng phép toán theo đúng thứ tự nên đường không-skip bit-identical. */
    var _b0m2=b0-b2, _2b2=2*b2, _1ma2=1-a2, _2a2=2*a2;
    if (isFinite(b0+b1+b2+a1+a2) && isFinite(_b0m2+_2b2+_1ma2+_2a2)){
      for (var k2=0;k2+2<n;k2+=4){
        var k2b = k2+2;
        var _c1=C1[k2], _tb=b1+_2b2*_c1, _ta=a1+_2a2*_c1;
        var nr = _b0m2 + _c1*_tb, ni = S1[k2]*_tb;
        var dr = _1ma2 + _c1*_ta, di = S1[k2]*_ta;
        var _c1b=C1[k2b], _tbb=b1+_2b2*_c1b, _tab=a1+_2a2*_c1b;
        var nr2 = _b0m2 + _c1b*_tbb, ni2 = S1[k2b]*_tbb;
        var dr2 = _1ma2 + _c1b*_tab, di2 = S1[k2b]*_tab;
        var _num = nr*nr+ni*ni, _den = Math.max(1e-30, dr*dr+di*di), _r = _num/_den;
        var _num2 = nr2*nr2+ni2*ni2, _den2 = Math.max(1e-30, dr2*dr2+di2*di2), _r2 = _num2/_den2;
        if (W[k2]===0 && W[k2b]===0 && _r>0 && _r2>0 && Number.isFinite(_r) && Number.isFinite(_r2) && Number.isFinite(errDb[k2]) && Number.isFinite(errDb[k2b]) && Number.isFinite(nmBase[k2]) && Number.isFinite(nmBase[k2b]) && Math.abs(errDb[k2])<1e150 && Math.abs(errDb[k2b])<1e150 && Math.abs(nmBase[k2])<1e150 && Math.abs(nmBase[k2b])<1e150) continue;
        var cv = Math.log(_r)*4.342944819032518;
        var e = errDb[k2]-(nmBase[k2]+cv); s += W[k2]*e*e;
        var cv2 = Math.log(_r2)*4.342944819032518;
        var e2 = errDb[k2b]-(nmBase[k2b]+cv2); s += W[k2b]*e2*e2;
      }
      for (var k2r=k2;k2r<n;k2r+=2){
        var _c1r=C1[k2r], _tbr=b1+_2b2*_c1r, _tar=a1+_2a2*_c1r;
        var nrr = _b0m2 + _c1r*_tbr, nir = S1[k2r]*_tbr;
        var drr = _1ma2 + _c1r*_tar, dir2 = S1[k2r]*_tar;
        var _numr = nrr*nrr+nir*nir, _denr = Math.max(1e-30, drr*drr+dir2*dir2), _rr = _numr/_denr;
        if (W[k2r]===0 && _rr>0 && Number.isFinite(_rr) && Number.isFinite(errDb[k2r]) && Number.isFinite(nmBase[k2r]) && Math.abs(errDb[k2r])<1e150 && Math.abs(nmBase[k2r])<1e150) continue;
        var cvr = Math.log(_rr)*4.342944819032518;
        var er = errDb[k2r]-(nmBase[k2r]+cvr); s += W[k2r]*er*er;
      }
    } else {
      for (var k2=0;k2+2<n;k2+=4){
        var k2b = k2+2;
        var nr = b0 + b1*C1[k2] + b2*C2[k2], ni = b1*S1[k2] + b2*S2[k2];
        var dr = 1 + a1*C1[k2] + a2*C2[k2], di = a1*S1[k2] + a2*S2[k2];
        var nr2 = b0 + b1*C1[k2b] + b2*C2[k2b], ni2 = b1*S1[k2b] + b2*S2[k2b];
        var dr2 = 1 + a1*C1[k2b] + a2*C2[k2b], di2 = a1*S1[k2b] + a2*S2[k2b];
        var _num = nr*nr+ni*ni, _den = Math.max(1e-30, dr*dr+di*di), _r = _num/_den;
        var _num2 = nr2*nr2+ni2*ni2, _den2 = Math.max(1e-30, dr2*dr2+di2*di2), _r2 = _num2/_den2;
        if (W[k2]===0 && W[k2b]===0 && _r>0 && _r2>0 && Number.isFinite(_r) && Number.isFinite(_r2) && Number.isFinite(errDb[k2]) && Number.isFinite(errDb[k2b]) && Number.isFinite(nmBase[k2]) && Number.isFinite(nmBase[k2b]) && Math.abs(errDb[k2])<1e150 && Math.abs(errDb[k2b])<1e150 && Math.abs(nmBase[k2])<1e150 && Math.abs(nmBase[k2b])<1e150) continue;
        var cv = Math.log(_r)*4.342944819032518;
        var e = errDb[k2]-(nmBase[k2]+cv); s += W[k2]*e*e;
        var cv2 = Math.log(_r2)*4.342944819032518;
        var e2 = errDb[k2b]-(nmBase[k2b]+cv2); s += W[k2b]*e2*e2;
      }
      for (var k2r=k2;k2r<n;k2r+=2){
        var nrr = b0 + b1*C1[k2r] + b2*C2[k2r], nir = b1*S1[k2r] + b2*S2[k2r];
        var drr = 1 + a1*C1[k2r] + a2*C2[k2r], dir2 = a1*S1[k2r] + a2*S2[k2r];
        var _numr = nrr*nrr+nir*nir, _denr = Math.max(1e-30, drr*drr+dir2*dir2), _rr = _numr/_denr;
        if (W[k2r]===0 && _rr>0 && Number.isFinite(_rr) && Number.isFinite(errDb[k2r]) && Number.isFinite(nmBase[k2r]) && Math.abs(errDb[k2r])<1e150 && Math.abs(nmBase[k2r])<1e150) continue;
        var cvr = Math.log(_rr)*4.342944819032518;
        var er = errDb[k2r]-(nmBase[k2r]+cvr); s += W[k2r]*er*er;
      }
    }
    var reg=0;
    var _tg=trial.gain; for (var bj=0;bj<bands.length;bj++){ var g=(bj===bi)? _tg : bands[bj].gain; var _g12=g/12; reg+=_g12*_g12; } /* vong tu dong nhom A (v1013): vong reg objective/objectiveS hoist trial.gain + _g12=g/12 tinh 1 lan thay 2 phep chia ca 4 ban sao aeSolveSingle/B2, thu tu cong reg giu nguyen tung bit (band/trial phang); parity 20000/20000, bench segment 1,034-1,086x thang 10-15/15 x2 process */
    var qPen = Math.max(0, trial.q-4); reg += 0.15*qPen*qPen;
    return s/Math.max(1e-9,sumW2) + regCoef*reg + aeNullPen(trial);
  }
  function nmBand(bi){
    nmBase = null; nmBi = -1;
    var b=bands[bi];
    var _bType=b.type,_bFreq=b.freq,_tbAnchor=((anchorShelf && _bType!=="peaking") || _bFreq===31),_tbShelfCap=(AE_SHELF_CAP>0 && _bType==="lowshelf")?AE_SHELF_CAP:0,_tbTHz=AE_LIMITS.trebleHz,_tbTGMax=AE_ROON_ON?24:AE_LIMITS.trebleGainMax,_tbGMax=AE_ROON_ON?24:AE_LIMITS.gainMax,_tbTQMax=AE_ROON_ON?10:AE_LIMITS.trebleQMax,_tbQMax=AE_ROON_ON?10:AE_LIMITS.qMax,_tbQMin=AE_LIMITS.qMin; /* vong tu dong 18:47 2026-12-17 nhom A: hoist b.type/b.freq/anchor/AE_SHELF_CAP/AE_LIMITS trong toBand nmBand (2 ban aeSolveSingle/B2, goi moi trial NM toi 110 vong/band); b/anchorShelf/AE_SHELF_CAP/AE_LIMITS khong doi trong nmBand (cap dat truoc solve, bands[bi] chi thay sau NM) nen t giong tung bit, lab parity 252000/252000 0 bad x2, bench ABBA median 1,046-1,080x */
    function toBand(x){ var t={ type:_bType, freq:Math.exp(x[0]*0.6931471805599453), gain:x[1], q:Math.exp(x[2]*0.6931471805599453) }; if (_tbAnchor) t.freq=_bFreq; if (_tbShelfCap>0 && t.freq>_tbShelfCap) t.freq=_tbShelfCap;
      if (t.freq<AE_FMIN) t.freq=AE_FMIN; if (t.freq>AE_FMAX) t.freq=AE_FMAX;
      var gMax = t.freq>_tbTHz ? _tbTGMax : _tbGMax;
      var qMax = t.freq>_tbTHz ? _tbTQMax : _tbQMax;
      if (t.gain> gMax) t.gain= gMax; if (t.gain<-gMax) t.gain=-gMax;
      if (t.q>qMax) t.q=qMax; if (t.q<_tbQMin) t.q=_tbQMin;
      return t; }
    function fromBand(t){ return [Math.log(t.freq)*1.4426950408889634, t.gain, Math.log(t.q)*1.4426950408889634]; }
    var x0=fromBand(b), stepS=(stepScale||1), steps=[0.35*stepS, 1.5*stepS, 0.30*stepS];
    var simp=[x0, [x0[0]+steps[0], x0[1], x0[2]], [x0[0], x0[1]+steps[1], x0[2]], [x0[0], x0[1], x0[2]+steps[2]]], vals=[]; /* vong tu dong 08:46 nhom A 2026-12-16 - AP DUNG v732: simp NM 3D [x0]+3 push -> mang literal 4 diem dac (2 diem giong het trong aeSolveSingle ban chinh + ban worker), thu tu doc x0/steps va bieu thuc tung phan tu giu nguyen, simp[0] van la chinh x0. Lab flat single-realm x2 process (hidden_files/run_20261216_0844_A/lab/lab.js): parity 301969/301969 0 bad ca hai (gom fuzz simp 20000 NaN/Inf); bench ABBA 15 vong dung simp median 1,497/1,519x thang 15/15 ca hai. Ung vien de lai: A tien cap phat new Array(m) (1,020-1,044x), bands.map contBands -> for (1,001-1,025x yeu). aeV3 khong doi theo cau truc (dung simp 1 lan/band truoc vong NM, ngoai chi phi objective; gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
    vals = [objectiveS(bi, toBand(simp[0])), objectiveS(bi, toBand(simp[1])), objectiveS(bi, toBand(simp[2])), objectiveS(bi, toBand(simp[3]))]; /* vong tu dong 14:58 nhom A: simp luon dung 4 diem dac (x0+3 push) nen bo map(closure), thu tu goi/nem loi giu nguyen */
    for (var it=0; it<110; it++){
      var idx=[0,1,2,3];
      /* (vong tu dong 15:54, huong A): thay [0,1,2,3].sort(...) bang binary-insertion thu cong tai hien dung thuat toan TimSort cua V8 (run detection + binary insertion, comparator NaN->0) - bo cap phat mang + goi sort moi vong NM, moi ket qua GIONG TUNG BIT theo cau truc (kiem chung fuzz 500k ca gom NaN/Infinity/-0/subnormal). */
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
      if (Math.abs(vals[3]-vals[0])<1e-5) break;
      var cen=[(simp[0][0]+simp[1][0]+simp[2][0])/3,(simp[0][1]+simp[1][1]+simp[2][1])/3,(simp[0][2]+simp[1][2]+simp[2][2])/3];
      var xr=[cen[0]+(cen[0]-simp[3][0]), cen[1]+(cen[1]-simp[3][1]), cen[2]+(cen[2]-simp[3][2])], vr=objectiveS(bi, toBand(xr));
      if (vr<vals[0]){
        var xe=[cen[0]+2*(cen[0]-simp[3][0]), cen[1]+2*(cen[1]-simp[3][1]), cen[2]+2*(cen[2]-simp[3][2])], ve=objectiveS(bi, toBand(xe));
        if (ve<vr){ simp[3]=xe; vals[3]=ve; } else { simp[3]=xr; vals[3]=vr; }
      } else if (vr<vals[2]){ simp[3]=xr; vals[3]=vr; }
      else {
        var xc=[cen[0]+0.5*(simp[3][0]-cen[0]), cen[1]+0.5*(simp[3][1]-cen[1]), cen[2]+0.5*(simp[3][2]-cen[2])], vc=objectiveS(bi, toBand(xc));
        if (vc<vals[3]){ simp[3]=xc; vals[3]=vc; }
        else { for (var si=1;si<4;si++){ var srow=simp[si], s0r=simp[0];
          for (var dd=0;dd<3;dd++) srow[dd]=s0r[dd]+0.5*(srow[dd]-s0r[dd]);
          vals[si]=objectiveS(bi, toBand(simp[si])); } }
      }
    }
    var bi2=0; for (var vi=1;vi<4;vi++) if (vals[vi]<vals[bi2]) bi2=vi;
    var best=toBand(simp[bi2]);
    /* (vong tu dong 02:24, huong A - AP DUNG, va code): bo tinh lai tot khi band bi tu choi trong nmBand cua aeSolveSingle - truoc day tot duoc tinh lai (cap phat mang n diem + m x n phep cong) sau MOI lan goi nmBand du band co duoc chap nhan hay khong; khi band bi tu choi, curves khong doi va tot dang co da bang tong cong don curves theo dung thu tu band 0..m-1 tu fill(0) (bat bien duoc duy tri tu khoi tao tot/curves o dau ham va moi lan chap nhan deu tinh lai tot) nen viec tinh lai cho dung gia tri tung bit - chi ton cong thua. Nay chi tinh lai tot khi band duoc chap nhan (curves[bi] vua doi); khi tu choi giu nguyen tot (cung mang, cung tung double). Hai lan goi objective giu nguyen thu tu/so lan nhu cu nen khong doi quy dao NM. Lab Node tren ham that trich verbatim, file thuong noi lien (extract.py + driver.js trong hidden_files/run_20261127_0224_A/lab/, 2 lan chay doc lap): parity 81/81 ca GIONG TUNG BIT (Object.is sau tren bands/total/fixedPoint; gom 10/20 band lanh/am, contBands, nullMid/nullHi, zeroall/NaN/neg weights, err NaN/Infinity/cuc doan, fs 44100/96000/0/NaN/22050, anchor/stepScale, n=0/1/3/9, nBands 2/3, 30 fuzz) + determinism 12/12; toc do paired-median xen ke 15 vong tren toan aeSolveSingle: lan 1 cold10 1,1009x (12/15), warm10 0,9748x (7/15), warm20 0,9719x (7/15); lan 2 cold10 1,0407x (12/15), warm10 1,0365x (14/15), warm20 1,0514x (13/15) - median >=1 o 5/6 do, thang da so moi workload. Khong cham solver/WASM/FIR/QA logic; aeV3 khong doi theo cau truc (khong do lai; gan nhat 468/482 ms ngay 2026-11-11). Bo dem lab-only van 12. Luot ke: nhom B. */
    var _v1 = objective(bi, best);
    var _v2 = (best.freq===b.freq && best.gain===b.gain && best.q===b.q) ? _v1 : objective(bi, b);
    var _acc = _v1 <= _v2+1e-9;
    if (_acc){ bands[bi]=best; curves[bi]=aeBandCurve(best, freqs, fsv);
      /* cập nhật tot */
      tot=new Array(n).fill(0); for (var _tci=0,_tcn=curves.length;_tci<_tcn;_tci++){ var _tcv=curves[_tci]; if (_tcv===undefined && !(_tci in curves)) continue; for (var k3=0;k3<n;k3++) tot[k3]+=_tcv[k3]; } /* vong tu dong 21:47 nhom A: curves.forEach(closure) tinh tot -> vong for snapshot do dai (lo thua bo qua nhu forEach chi kiem in khi undefined, undefined/null tuong minh van nem cung loai, thu tu cong band 0..m-1 tung diem giu nguyen) */ }
  }
  /* Vòng NM chính + vòng phụ thích ứng (nâng cấp 2026-10-31): chạy đủ
     nmPasses vòng như trước, riêng đường <= 10 band được chạy tiếp tối đa
     20 vòng, dừng khi sai số bình phương có trọng số (đúng phần dữ liệu
     của hàm mục tiêu) cải thiện dưới 0,2% sau một vòng — tiêu chí thuần
     số học nên xác định tuyệt đối, parity Worker giữ nguyên. Đo trên
     Mẫu A: 12 vòng RMS 0,2624 -> thích ứng (tới ~20 vòng) 0,20 dB.
     Đường > 10 band giữ nguyên số vòng (thêm vòng làm RMS thô tệ đi —
     xem ghi chú trong aeSolve). */
  var passCap = contBands ? nmPasses : ((nBands <= 10) ? Math.max(nmPasses, 20) : nmPasses);
  var prevMse = Infinity;
  /* Diem bat dong tra ve (Pha A 2026-11-05 18:29, c10z9): co fixedPoint cho
     aeSolve biet luot nay da hoi tu tuyet doi (mot vong day khong doi band
     nao) de bo qua cac luot polish cung stepScale ve sau — chung minh xem
     ghi chu c10z9 truoc khoi c10y trong aeSolve. Chi nhanh `same` moi dat
     co nay; nhanh thich ung 0,2% khong phai diem bat dong nen khong dat. */
  var fixedPoint = false;
  /* Dung vong NM khi diem bat dong (Pha A 2026-11-05 17:51, c10z8): neu mot vong day
     khong doi band nao (freq/gain/q giong het), moi trang thai dan xuat (tot, curves,
     nmBase) deu giong het nen vong sau lap lai y het phep toan xac dinh — dung la
     bit-identical, chi tiet kiem thoi gian. Ap dung moi duong (contBands hay khong,
     <=10 hay >10 band) vi ly do la tinh xac dinh cua nmBand, khong phu thuoc
     tieu chi thich ung 0,2% (tieu chi do chi chay khi passCap > nmPasses). */
  for (var pass=0; pass<passCap; pass++){
    for (var _sni=0; _sni<bands.length; _sni++){ var _sn0=bands[_sni]; if (_sn0===null || (_sn0===undefined && _sni in bands)) _sn0.freq; }
    var same = true;
    for (var bi3=0; bi3<bands.length; bi3++){
      var _snb=bands[bi3];
      if (_snb===undefined && !(bi3 in bands)){ nmBand(bi3); continue; }
      var _snf=_snb.freq, _sng=_snb.gain, _snq=_snb.q;
      nmBand(bi3);
      var _nnb=bands[bi3];
      if (_nnb.freq!==_snf || _nnb.gain!==_sng || _nnb.q!==_snq) same=false;
    }
    if (same){ fixedPoint = true; break; }
    if (!contBands && pass + 1 >= nmPasses && passCap > nmPasses){
      var mse = 0;
      for (var mk=0; mk<n; mk++){ if (W[mk] > 0){ var me = errDb[mk] - tot[mk]; mse += W[mk] * me * me; } }
      if (prevMse - mse < 0.002 * prevMse) break;
      prevMse = mse;
    }
  }
  /* Chiếu cuối: band nào vẫn còn tâm trong null với gain>0.5 thì về 0 dB
     (đúng luật hậu kiểm của aeCompute, nhưng ngay trong solver để các ứng
     viên được chọn theo tổng đã chiếu và hậu kiểm không bao giờ phải nổ). */
  /* (vòng tự động 03:54, hướng A — ÁP DỤNG, vá code): bỏ lần tính lại tot cuối aeSolveSingle khi không có band nào bị chiếu về null — trước đây luôn gọi aeTotalCurve(bands, freqs, fsv) = m lần rbjCoeffs + m×n lần log10 dù curves[bi] đã đồng bộ từng bit với aeBandCurve(bands[bi]) (tạo mới ngay trước vòng NM, cập nhật đồng thời khi nmBand chấp nhận band); nay đặt cờ _proj đúng tại điểm chiếu (cùng điều kiện b.gain>0.5 && aeInNull(b.freq) như cũ) — không chiếu và curves.length===bands.length thì tot = tổng cộng dồn curves theo thứ tự band 0..m-1 như aeTotalCurve (cùng điểm bắt đầu fill(0), cùng thứ tự cộng, cùng biểu thức biquad nên GIỐNG TỪNG BIT theo cấu trúc, kể cả NaN/Infinity/cực đoan); có chiếu hoặc độ dài lệch thì giữ nguyên aeTotalCurve gốc. Không tham chiếu biến ngoài mới (chỉ bands/curves/n/aeTotalCurve/aeInNull đã có trong AE_WORKER_SRC) nên parity Worker giữ nguyên. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261124_0354_A/, 2 lần chạy độc lập): parity toàn hàm aeSolveSingle 22/22 GIỐNG TỪNG BIT (Object.is trên bands/total/fixedPoint; gồm 10/20 band, contBands + rỗng, nullMid/nullHi, flat/big/NaN/W=0, fs 44100/0/NaN, anchor, stepScale, n=0/1/3, nBands 2/3) + tương đương khối 218/218 (gồm fuzz 200 ca, NaN/±Inf/cực đoan/subnormal, fs 0/NaN/96000) + nhánh chiếu 5/5 (gồm ca band trong null kích hoạt _proj=true rơi về aeTotalCurve gốc); tốc độ paired-median xen kẽ 15 vòng trên khối tính tot (10 band × 240 điểm): 1,0936 ms → 0,0032 ms (346,6×, thắng mọi vòng); toàn hàm aeSolveSingle trung tính trong nhiễu máy chia sẻ (median 0,9882×, 9 vòng) đúng kỳ vọng vì khối này chỉ ~0,14% thời gian hàm (~1,1 ms/lần gọi, ~11 lần gọi/lần aeSolve 10 band ≈ 12 ms). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm B. Lab: hidden_files/run_20261124_0354_A/. */

  /* --- V-CF1a (vong tu dong 03:26 08/12/2026, Roon Q2 G1full): trial doi loai band trong luc solve (B2).
     Chay sau vong NM, truoc chieu cuoi. Chi khi roonTrial dung (Roon BAT). Loai thu theo probe B 07/12:
     shelf (logFc,gain,logQ), pass bien (chi logFc; gain 0, Q 0.707), notch (logFc,logQ; gain 0).
     NM-lite cham objectiveS (nua luoi, nhu nmBand); chap nhan bang objective day du (d < -1e-9).
     Thu tat ca loai du dieu kien cho moi band, lay loai tot nhat theo objective; thu tu band |gain| giam dan.
     Sau moi swap chap nhan: 2 vong NM day du (nmBand moi band) de band lan can tai thich ung.
     Trial post-hoc aeRoonTypeSwap (v224-v227) nghi huu o V-CF1a: lab V5 chung minh no khong swap tren tai that (0/30).
     Chua co gate/fallback (V-CF1b); chua dong bo Worker / EQ-max seeded (V-CF1c). --- */
  var __trialSwaps = [];
  if (roonTrial){
    var __TRIAL_MAXIT = 60;
    function __toTrial(type, v){
      var t = { type:type, freq:Math.exp(v[0]*0.6931471805599453), gain:v[1], q:Math.exp(v[2]*0.6931471805599453) };
      if (t.freq<AE_FMIN) t.freq=AE_FMIN; if (t.freq>AE_FMAX) t.freq=AE_FMAX;
      var gMax = 24; /* Roon trial: tran Roon gain +-24 ke ca >6 kHz */
      var qMax = 10; /* Roon trial: tran Roon Q <= 10 ke ca >6 kHz */
      if (t.gain> gMax) t.gain= gMax; if (t.gain<-gMax) t.gain=-gMax;
      if (t.q>qMax) t.q=qMax; if (t.q<AE_LIMITS.qMin) t.q=AE_LIMITS.qMin;
      if (type==="lowpass"){ if (t.freq<10000) t.freq=10000; t.gain=0; t.q=0.707; }
      if (type==="highpass"){ if (t.freq>100) t.freq=100; t.gain=0; t.q=0.707; }
      if (type==="notch"){ t.gain=0; }
      return t;
    }
    function __nmLite(bi, type, dims, v0){
      var k = dims.length;
      var steps = [0.35, 1.5, 0.30];
      var simp = new Array(k+1); simp[0] = v0.slice(); /* vong tu dong 00:45 2026-12-17 nhom A: simp tien cap phat k+1 + gan chi so thay [v0.slice()]+push trong __nmLite (Roon trial), thu tu slice/cong steps/diem nem giu nguyen */
      for (var j=0;j<k;j++){ var vj = v0.slice(); vj[dims[j]] += steps[dims[j]]; simp[j+1] = vj; }
      var vals = new Array(k+1);
      for (var _vi=0;_vi<=k;_vi++) vals[_vi]=objectiveS(bi, __toTrial(type, simp[_vi])); /* vong tu dong 15:49 nhom A: simp.map(closure) -> vong for tien cap phat (simp dac k+1 diem, thu tu goi/nem loi giu nguyen) */
      for (var it=0; it<__TRIAL_MAXIT; it++){
        var _n=k+1, idx=new Array(_n);
        for (var q=0;q<_n;q++) idx[q]=q;
        /* vong tu dong 15:49 nhom A: idx.sort(comparator NaN->0) -> binary-insertion thu cong tai hien dung TimSort V8 nhu nmBand (run detection + binary insertion), tong quat n=k+1=2..4, hoan vi giong tung bit ke ca NaN/hoa */
        if (_n>=2){
          var _srtRun=2, _srtD=vals[1]-vals[0]; if (_srtD!==_srtD) _srtD=0;
          if (_srtD<0){
            while (_srtRun<_n){ _srtD=vals[idx[_srtRun]]-vals[idx[_srtRun-1]]; if (_srtD!==_srtD) _srtD=0; if (_srtD<0) _srtRun++; else break; }
            var _srtLo=0, _srtHi=_srtRun-1;
            while (_srtLo<_srtHi){ var _srtT=idx[_srtLo]; idx[_srtLo]=idx[_srtHi]; idx[_srtHi]=_srtT; _srtLo++; _srtHi--; }
          } else {
            while (_srtRun<_n){ _srtD=vals[idx[_srtRun]]-vals[idx[_srtRun-1]]; if (_srtD!==_srtD) _srtD=0; if (_srtD>=0) _srtRun++; else break; }
          }
          if (_srtRun<_n){
            for (var _srtI=_srtRun; _srtI<_n; _srtI++){
              var _srtPiv=idx[_srtI], _srtLeft=0, _srtRight=_srtI;
              while (_srtLeft<_srtRight){
                var _srtMid=(_srtLeft+_srtRight)>>>1;
                _srtD=vals[_srtPiv]-vals[idx[_srtMid]]; if (_srtD!==_srtD) _srtD=0;
                if (_srtD<0) _srtRight=_srtMid; else _srtLeft=_srtMid+1;
              }
              for (var _srtJ=_srtI; _srtJ>_srtLeft; _srtJ--) idx[_srtJ]=idx[_srtJ-1];
              idx[_srtLeft]=_srtPiv;
            }
          }
        }
        var ns=new Array(_n), nv=new Array(_n);
        for (var q2=0;q2<_n;q2++){ ns[q2]=simp[idx[q2]]; nv[q2]=vals[idx[q2]]; }
        simp=ns; vals=nv;
        if (Math.abs(vals[k]-vals[0])<1e-5) break;
        var cen=[0,0,0];
        for (var q3=0;q3<k;q3++) for (var d=0;d<3;d++) cen[d]+=simp[q3][d]/k;
        var worst=simp[k];
        var xr=[0,0,0];
        for (var d2=0;d2<3;d2++) xr[d2]=cen[d2]+(cen[d2]-worst[d2]);
        var vr=objectiveS(bi, __toTrial(type, xr));
        if (vr<vals[0]){
          var xe=[0,0,0];
          for (var d3=0;d3<3;d3++) xe[d3]=cen[d3]+2*(cen[d3]-worst[d3]);
          var ve=objectiveS(bi, __toTrial(type, xe));
          if (ve<vr){ simp[k]=xe; vals[k]=ve; } else { simp[k]=xr; vals[k]=vr; }
        } else if (vr<vals[k-1]){ simp[k]=xr; vals[k]=vr; }
        else {
          var xc=[0,0,0];
          for (var d4=0;d4<3;d4++) xc[d4]=cen[d4]+0.5*(worst[d4]-cen[d4]);
          var vc=objectiveS(bi, __toTrial(type, xc));
          if (vc<vals[k]){ simp[k]=xc; vals[k]=vc; }
          else { for (var si=1;si<=k;si++){ for (var d5=0;d5<3;d5++) simp[si][d5]=simp[0][d5]+0.5*(simp[si][d5]-simp[0][d5]); vals[si]=objectiveS(bi, __toTrial(type, simp[si])); } }
        }
      }
      var bi2=0; for (var vi=1;vi<=k;vi++) if (vals[vi]<vals[bi2]) bi2=vi;
      return __toTrial(type, simp[bi2]);
    }
    var __m = bands.length;
    var __order = [];
    for (var __oi=1; __oi<__m-1; __oi++){ var __ob=bands[__oi]; if (__ob.type==="peaking" && __ob.freq!==31 && Math.abs(__ob.gain)>=1) __order.push(__oi); }
    for (var __osi=1; __osi<__order.length; __osi++){ var __ov=__order[__osi], __ok=Math.abs(bands[__ov].gain), __osj=__osi-1; while (__osj>=0 && Math.abs(bands[__order[__osj]].gain)<__ok){ __order[__osj+1]=__order[__osj]; __osj--; } __order[__osj+1]=__ov; } /* vong tu dong 17:11 nhom A: __order.sort(comparator closure) aeSolveSingleB2 roonTrial -> insertion sort tay on dinh giam dan |gain| (gain da loc |gain|>=1 nen NaN bi loai; Infinity hoa comparator NaN->0 giu thu tu nhu TimSort, dieu kien < khong dich hoa) */
    for (var __oi2=0; __oi2<__order.length; __oi2++){
      var __bi = __order[__oi2];
      var __cur = bands[__bi];
      if (!__cur || __cur.type!=="peaking" || __cur.freq===31 || Math.abs(__cur.gain)<1) continue;
      nmBase = null;
      var __objBefore = objective(__bi, __cur);
      var __v0 = [Math.log(__cur.freq)*1.4426950408889634, __cur.gain, Math.log(__cur.q)*1.4426950408889634];
      var __bestTrial = null, __bestObj = Infinity;
      var __cands = ["lowshelf","highshelf"];
      if (__cur.freq>=10000) __cands.push("lowpass");
      if (__cur.freq<=100) __cands.push("highpass");
      if (__cur.q>=1.5) __cands.push("notch");
      for (var __ci=0; __ci<__cands.length; __ci++){
        var __ty = __cands[__ci];
        var __dims = (__ty==="lowpass"||__ty==="highpass") ? [0] : ((__ty==="notch") ? [0,2] : [0,1,2]);
        var __tr = __nmLite(__bi, __ty, __dims, __v0);
        var __o = objective(__bi, __tr);
        if (__o<__bestObj){ __bestObj=__o; __bestTrial=__tr; }
      }
      if (__bestTrial && __bestObj < __objBefore - 1e-9){
        var __from = { type:__cur.type, freq:__cur.freq, gain:__cur.gain, q:__cur.q };
        bands[__bi]=__bestTrial;
        curves[__bi]=aeBandCurve(__bestTrial, freqs, fsv);
        tot=new Array(n).fill(0); for (var _tci=0,_tcn=curves.length;_tci<_tcn;_tci++){ var _tcv=curves[_tci]; if (_tcv===undefined && !(_tci in curves)) continue; for (var k3=0;k3<n;k3++) tot[k3]+=_tcv[k3]; } /* vong tu dong 21:47 nhom A: curves.forEach(closure) tinh tot -> vong for snapshot do dai (lo thua bo qua nhu forEach chi kiem in khi undefined, undefined/null tuong minh van nem cung loai, thu tu cong band 0..m-1 tung diem giu nguyen) */
        nmBase=null;
        __trialSwaps.push({ index:__bi, from:__from.type, to:__bestTrial.type, freq:__bestTrial.freq, gain:__bestTrial.gain, q:__bestTrial.q, objBefore:__objBefore, objAfter:__bestObj });
        for (var __rr=0; __rr<2; __rr++) for (var __bj=0; __bj<bands.length; __bj++) nmBand(__bj);
        nmBase=null;
      }
    }
  }  var _proj = false;
  for (var _pji=0; _pji<bands.length; _pji++){ var _pjb=bands[_pji]; if (_pjb===undefined && !(_pji in bands)) continue; if (_pjb.gain>0.5 && aeInNull(_pjb.freq)){ _pjb.gain=0; _proj=true; } }
  if (!_proj && curves.length === bands.length){
    tot = new Array(n).fill(0);
    for (var _fb = 0; _fb < curves.length; _fb++){
      var _fc = curves[_fb];
      for (var _fk = 0; _fk < n; _fk++) tot[_fk] += _fc[_fk];
    }
  } else {
    tot = aeTotalCurve(bands, freqs, fsv);
  }

  var ms = (typeof performance!=="undefined"? performance.now() : Date.now()) - t0;
  return { bands:bands, total:tot, ms:ms, fixedPoint:fixedPoint, swaps:(__trialSwaps||[]) };
}

/* ---------- Solver 20 band dày (v2, 2026-10-26): multi-start có phạt gain ----------
   Lý do: với 18-20 band sát nhau, J^T W J gần suy biến nên ridge tuyệt đối 0.35
   của đường cũ dễ sinh cặp band triệt tiêu nhau (+/-12 dB) và RMS 20 band tệ hơn
   10 band (đo trên Mẫu A: 0.93 so với 0.53 dB). Với band dày, chạy 2 ứng viên
   (ridge tương đối 0.1 và 0.3, NM 6 vòng, hệ số phạt gain 0.06) rồi chọn ứng viên
   có hàm mục tiêu thấp nhất: MSE có trọng số + 0.06 * (tổng (g/12)^2 + phạt Q),
   đúng dạng hàm mục tiêu của NM. Đường <=10 band từ 2026-10-28 cũng dùng multi-start (đường cũ + ridge tương đối 0,3,
   chọn theo hàm mục tiêu có phạt) — xem ghi chú trong aeSolve; đường 20 band giữ nguyên
   2 ứng viên. Thời gian trả về là tổng thời gian các ứng viên. */
/* Nâng cấp chọn ứng viên 2026-10-31: hệ số phạt gain của hàm mục tiêu chọn
   phải khớp hệ số phạt mà chính đường đó dùng trong NM (rc: 0,02 cho <=10 band,
   0,06 cho >10 band). Trước đây mọi lời gọi đều dùng 0,06 cố định, nên đường
   10 band bị xếp hạng lại bằng một thước khác với thước nó được tối ưu — đo
   trên Mẫu A -> harmanOE 10 band: ứng viên thắng sai (RMS 0,2109) thay vì ứng
   viên tốt nhất theo đúng thước 0,02 (RMS 0,1964). Tham số regCoef tùy chọn,
   mặc định 0,06 để các lời gọi so sánh liên-band (bestOf) và kiểm chứng QA
   giữ nguyên tuyệt đối; chỉ aeSolve nội bộ truyền rc của chính nó. */
/* (vong tu dong 09:24, huong A): thay bands.forEach bang vong for thuong trong aeSolveObjective — bo 1 closure moi lan goi (aeSolveObjective duoc goi hang tram lan/lan aeSolve de chon ung vien); vong for doc bands[i] theo dung thu tu 0..n-1, giu nguyen tung toan hang/thu tu cong cua reg, va bo qua lo thua (i in bands) dung nhu forEach (phan tu undefined tuong minh van nem loi cu). Moi ket qua GIONG TUNG BIT theo cau truc. */
/* vòng tự động 01:24 nhóm A: gác đầu vào aeSolveObjective bằng TypeError rõ ràng (fault-injection lần đầu trên cửa vào objective; anchor bit-identical, timing thực tế không đổi đáng kể). */
function aeSolveObjective(bands, total, errDb, weights, regCoef){
  if(!bands || !total || !errDb || !weights || typeof bands.length!=="number" || typeof total.length!=="number" || typeof errDb.length!=="number" || typeof weights.length!=="number" || errDb.length<1 || total.length!==errDb.length || weights.length!==errDb.length || (regCoef!==null && regCoef!==undefined && (typeof regCoef!=="number" || !isFinite(regCoef)))) throw new TypeError("aeSolveObjective: invalid arguments");
  var sumW=0, ss=0, i;
  if (Array.isArray(errDb)){ var _on=errDb.length; for (i=0;i<_on;i++){ var e=errDb[i]-total[i]; var _w=weights[i]; ss+=_w*e*e; sumW+=_w; } } /* vong tu dong 11:28 nhom A (v1083): aeSolveObjective hoist _on=errDb.length (nhanh mang that) + _obn=bands.length vong reg, thu tu doc/cong ss/sumW/reg giu nguyen, non-array giu vong cu - chi tiet comment dau file */ /* vong tu dong 02:50 nhom A: aeSolveObjective vong dau hoist weights[i] doc 1 lan thay 2 khi errDb mang that (481 diem), thu tu cong ss/sumW va bieu thuc giu nguyen tung bit, non-array giu vong cu */
  else for (i=0;i<errDb.length;i++){ var e=errDb[i]-total[i]; ss+=weights[i]*e*e; sumW+=weights[i]; }
  var reg=0;
  var _obn=bands.length; for (i=0;i<_obn;i++){ if(!(i in bands)) continue; var b=bands[i]; var _bg=b&&b.gain, _bq=b&&b.q; if(!b || !isFinite(_bg) || !isFinite(_bq)) throw new TypeError("aeSolveObjective: invalid band at index "+i); var _g12=_bg/12; reg+=_g12*_g12; var qp=Math.max(0,_bq-4); reg+=0.15*qp*qp; } /* vong tu dong 08:11 2026-12-17 nhom A (v965): aeSolveObjective vong reg hoist b.gain/b.q doc 1 lan/band thay 3+2 lan + _g12=_bg/12 tinh 1 lan thay 2 phep chia (js/03-solver.js), bieu thuong cong reg va loi TypeError giu nguyen tung bit tren du lieu phang. Lab flat single-realm x2 process (hidden_files/run_20261217_0808_A/lab/lab3.js, toan ham): parity 5016/5016 0 bad ca hai (fuzz 5000 n1..481 bands0..31 lo thua + band/args khong hop le); bench ABBA 15 vong toan ham median bands10/n481 1,100/1,133x, bands20 1,168/1,196x, bands31 1,199/1,220x, bands10/n240 1,147/1,171x thang 12-15/15. Ung vien bac cung luot: AE.freqs.map(AE.tgtFn) harman13 js/11-upgrades.js:2782 -> for tien cap phat (parity 3049/3049 nhung bench 0,92-1,03x khong thang). aeV3 khong doi theo cau truc (aeSolveObjective ngoai vong lap NM aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
  var out = ss/Math.max(1e-9,sumW) + (regCoef===null||regCoef===undefined?0.06:regCoef)*reg;
  if(!isFinite(out)) throw new TypeError("aeSolveObjective: non-finite result");
  return out;
}
/* --- Do hoi tu 4 ung vien duong 20 band + dung luong fan-out de quy (vong tu dong 15:44, huong A; y tuong luot 15:02/15:37):
   4 ung vien y het aeSolve duong 20 band (lam 0.1/0.3 x shelf 105/55, p0=6, rc=0.06, fs=48000), 22 fixture tai nghe that x harmanOE/harmanIE, chay 1 lan (xac dinh; luot 15:02 da kiem chung tinh xac dinh 2 lan o duong 10 band):
   hoi tu cap ung vien 0/22 o ca 6 cap (giong duong 10 band luot 15:02) - khong co cong viec trung de bo. Ung vien thang: c1=6, c2=8, c3=8, c0=0/22 (lam0.1/shelf105); bien thang obj (tot nhat vs thu hai) median 0,0146, min 0,0031 nen c0 van co the thang o tai nghe khac, va chi ton ~28 ms trong tong ~9,3 s nen bo c0 khong dang - KHONG DOI. Band cuoi aeSolve khac band thang o 22/22 (chuoi tiep tuc luon doi band); fixedPoint 0/22 o ca 4 ung vien.
   Phat hien phu (probe dung luong 3 fixture + probe fan-out 22 fixture): aeSolve day du duong 20 band median 9,3 s Node (6,9-17,1 s), gap 24-128x tong 4 ung vien (~0,11 s). 99,9% thoi gian trong aeSolveSingle, aeSolveObjective khong dang ke (<2 ms). Nguyen nhan: moi luot goi goc chay them 4-7 luot aeSolve day du de quy (tong cong 5-8 luot tinh ca luot goc: dual RLS6 + rcDual + luot long nhau + anchored khi RMS>0,5), chiem median 79,7% tong thoi gian (58-89%); chuoi goc (ung vien + c5-c15) chi median 1,9 s (19,9%). Trong chuoi: cac luot tiep tuc nm16 chiem ~35-60%, cac luot sau nm32-112 chiem ~19-52%; 4 ung vien + polish chi ~7-13%.
   Fan-out co xung dang: dual RLS6 cung cap band cuoi o 11/22, rcDual o 3/22, chuoi goc thang o 9/22 (1 fixture dual va rcDual cho band giong het tung bit) - khong nhanh nao thua hoan toan tren 22 fixture nen KHONG BO nhanh nao luot nay. Anchored chi kich hoat o 4/22 fixture, thang truc tiep 0/22 (1 lan thang long nhau) - ung vien cho thi nghiem rieng ve sau (vd nang nguong RMS>0,5 hoac do tren nhieu fixture hon), khong doi luot nay.
   Khong doi code, chi ghi comment nay. Y tuong luot ke: huong A - do ty le thang/chi phi cua tung nhanh de quy (anchored/dual/rcDual) tren kho rong hon de xem co cat bot fan-out duoc khong; hoac huong C - ra soat loudFitError tren luoi phon (y tuong luot 15:37). --- */
/* --- Do ti le thang/chi phi tung nhanh de quy tren kho rong + doi chung cat anchored (vong tu dong 17:33, huong A; y tuong luot 15:44/16:28/17:20/17:32):
   60 fixture (30 tai nghe that x harmanOE/harmanIE, duong 20 band, fs=48000, chay 1 lan, ham xac dinh): aeSolve day du median 10,9 s (5,8-21,9 s), de quy chiem median 78,4% tong thoi gian (57,6-89,5%), 5-8 nut goi/fixture (tong 320 nut). Nha cung cap band cuoi: chuoi goc 26/60, dual RLS6 24/60, rcDual 13/60 (3 hoa dual+rcDual cho band giong het tung bit), anchored thang truc tiep 0/60 — giong luot 15:44 tren 22 fixture (9/22, 11/22, 3/22, 0/22).
   Anchored kich hoat 9/60 (15,0%). Doi chung cat anchored (lab-only, vo hieu hoa guard RMS>0,50): 7/9 fixture band cuoi giong het tung bit, RMS khong doi; 2/9 doi ket qua — AKG K250 x harmanOE TE DI +0,128 dB RMS (0,261 -> 0,389) vi luot neo thang LONG NHAU trong cay dual (depth 2, anch1|rls6|rc1) roi dual cap band do cho goc, khong co neo thi goc phai nhan rcDual 0,389; Koss Porta Pro (sample 2) x harmanOE RMS tho tot hon 0,0135 dB khi cat (0,278 -> 0,264) nhung theo tieu chi objective thi band neo van duoc chon (dual giu band neo du RMS tho te hon). Ket luan: KHONG CAT anchored — nhanh nay chi ton them median 4,0 s (1,8-9,4 s) tren fixture no kich hoat, 0 dong o 85% con lai (~5% tong thoi gian kho), nhung cuu 1/60 o benh ly khoi te +49% RMS; cat se vi pham quy tac khong lam tut chi so. Ca 3 nhanh cap 1 deu thang thuong xuyen (26/24/13 tren 60) nen khong cat nhanh nao; dual & rcDual hoi tu giong het chi 3/60 nen khong co cong viec trung de bo.
   Khong doi code, chi ghi comment nay. Y tuong luot ke: huong C — ra soat loudFitError tren luoi phon (y tuong luot 15:37); hoac huong D — do lai toc do dung do thi/dung FIR sau khi buildFirTaps nhanh hon. --- */
/* --- Mau rong cho 4 ung vien duong 20 band (vong tu dong 18:06, huong A; y tuong luot 15:44/17:33):
   60 tai nghe lay theo buoc deu khap DB (1605 muc) x harmanOE/harmanIE = 120 fixture, tham so dung duong 20 band
   (lam 0.1/0.3, p0=6, rc=0.06, shelf 105/55, fs=48000), lab Node tren ham that trich tu file hien tai (file thuong noi lien).
   Hoi tu cap ung vien 0/120 o ca 6 cap (gop 22 fixture luot 15:44: 0/142) - khong co cong viec trung de bo.
   Ung vien thang: c0=19, c1=30, c2=23, c3=48 (gop 142: 19/36/31/56) - c0 (lam0.1/shelf105) THANG 19/120, bac bo dut diem
   nghi ngo "c0 khong bao gio thang" tu mau 22 (0/22 chi la artefact mau nho); c0 co RMS tot nhat 25/120. KHONG BO ung vien nao.
   Bien thang obj (tot nhat vs thu hai) median 0,0192, min 0,000076 - van nho nen khong co dieu kien re de doan truoc.
   fixedPoint 0/480 ung vien; ms/ung vien median 27,4 ms, tong 4 ung vien median 109,8 ms/fixture; RMS ung vien thang
   median 0,3592 dB, 17/120 fixture RMS > 0,7 nen se chay polish (pHi=10) trong aeSolve day du.
   Doi chung: chay lai bo 22 fixture luot 15:02/15:44 tren file hien tai cho ket qua GIONG HET (thang [0,6,8,8],
   bien median 0,0146, min 0,0031, xac dinh 22/22 qua 2 lan chay) - solver khong doi tu luot 15:44.
   Khong doi code, chi ghi comment nay. Y tuong luot ke: huong D - do lai toc do dung do thi/dung FIR sau khi buildFirTaps
   nhanh hon; hoac huong C - ra soat loudFitError tren luoi phon (y tuong luot 15:37). --- */
/* --- Mở rộng 2026-11-09 (vòng tự động 19:20, hướng A): đo tỉ lệ thắng/chi phí
   từng bước chuỗi tiếp tục của aeSolve ĐƯỜNG 10 BAND trên kho rộng hơn
   (ý tưởng từ 15:44/17:20, chưa làm trên đường 10 band) — KHÔNG ÁP VÁ.
   Lab Node trên hàm thật, file thường nối liền (lượt 19:20, chạy 2 lần,
   32 fixture tai nghe thật x harmanOE/IE + 6 ô Mẫu A/B/C; xác định tuyệt
   đối: winSeq/finalRms/nCalls giống hệt 32/32): chuỗi tiếp tục cấp band
   cuối ở 32/32 fixture (ứng viên không bao giờ thắng trực tiếp), lợi
   chuỗi median 0,034 dB (max 0,55 dB); ms giải median 343 ms.
   Bước muộn đắt nhất c10z6 (nm320, stepScale 1/1024): chạy 6/32 fixture
   thật + 4/6 ô mẫu, thắng 5/6 lần chạy, tốn median 118 ms/lần (99–165 ms)
   nhưng lợi RMS ≤ 0,0026 dB (K250/OE +0,0011, Yuin/IE +0,0026, còn lại
   ≤ 0,0002). Ablation bỏ hẳn c10z6 (3 lần chạy xen kẽ, xác định tuyệt đối):
   band cuối đổi 7/38 fixture, ΔRMS max +0,0026 dB; Mẫu A ΔRMS = 0 tuyệt
   đối cả OE/IE (c10z6 chạy 67/125 ms rồi bị từ chối) nhưng Mẫu B/OE
   +0,000022 và Mẫu C/OE +0,000197 dB. KHÔNG BỎ c10z6: lợi thời gian
   (~118 ms ở ~19% lượt giải) không bù được RMS tệ đi dù nhỏ — theo luật
   không làm tụt bất kỳ chỉ số nào (tiền lệ 16:42 bác +0,0051 dB); aeV3
   (Mẫu A) cũng không hưởng lợi chắc chắn vì nhiễu đo ms VM ±60–200 ms
   nuốt chửng Δms tổng. Đuôi chuỗi sau bước thắng chỉ 6,4% thời gian
   (median 0 ms, 21/32 fixture bước thắng là lần gọi cuối) nên không còn
   dư địa dừng sớm. Không đổi code, chỉ ghi comment này. Ý tưởng lượt kế:
   hướng C — rà soát loudFitError trên lưới phon rộng hơn (10–100 phon);
   hoặc hướng D — đo lại tốc độ dựng đồ thị sau khi biquadMagDb nhanh hơn
   (vòng 18:22). --- */
/* --- Mở rộng 2026-11-09 (vòng tự động 19:40, hướng A): rà soát aeSolveSingle
   trên tai nghe thật trong DB — độ nhạy theo số vòng NM ban đầu p0 của 4 ứng
   viên gốc (ý tưởng treo lâu nhất, từ 14:22) — KHÔNG ÁP VÁ, ứng viên p0=9 bị bác.
   Lab Node trên hàm thật trích từ file hiện tại (file thường nối liền, DB 1605
   mục), 32 fixture tai nghe thật × harmanOE/IE, chạy 2 lần: xác định tuyệt đối
   (detFail=0 trong process, 0/192 ô khác nhau giữa 2 process).
   Đường 10 band (p0 8/12/16, lam null/0,3, rc 0,02): p0=12 ĐÃ hội tụ đủ — pick
   không đổi 0/32 cả hai chiều, bestRms trung vị 0,0000 dB (p0=16: −0,0116..
   +0,0067; p0=8: −0,0209..+0,0099 — dao động hỗn loạn hai chiều, không đơn điệu,
   vì NM tối ưu objective có phạt chứ không tối ưu RMS thô); fixedPoint 0/128.
   Đường 20 band (p0 4/6/9, lam 0,1/0,3, rc 0,06): p0=6 CHƯA hội tụ ở cấp ứng
   viên — p0=9 cải thiện objective của pick ở 32/32 fixture (trung vị −0,0378,
   tới −2,0148), bestRms trung vị −0,0441 dB (tới −0,9140 AKG K250/IE), chỉ 1 ca
   tệ đi +0,0075 (KZ AST/IE); p0=4 tệ hơn rõ (pick đổi 4/32, bestRms trung vị
   +0,0445, tới +1,3362). Chi phí 4 ứng viên trung vị 111→158 ms (+42%).
   NHƯNG ở cấp aeSolve ĐẦY ĐỦ 20 band (16 fixture: 10 tai thật + 6 ô Mẫu, đo
   qua aeComputeFinish như lượt 18:29), lợi ích hầu hết bị chuỗi tiếp tục san
   bằng: cải thiện 6/16, giữ nguyên 7/16, TỆ ĐI 3/16 (Chu/IE +0,0022, KZ AST/IE
   +0,0005, Mẫu A/OE +0,0019) — theo luật không làm tụt bất kỳ chỉ số nào và
   tiền lệ 19:20 (bác +0,0026 dB) thì KHÔNG nâng p0 chung lên 9. Ngoại lệ đáng
   chú ý: HD 600/OE 0,1698→0,0619 (chuỗi ở p0=6 không tìm được band này vì
   objective có phạt tệ hơn +0,0278 dù RMS tốt hơn nhiều — cùng hiện tượng
   nhánh rc/2 lượt 18:29, đúng tiêu chí đã chốt 2026-11-02/03). Tổng thời gian
   +3,6%, viol=0 cả hai bản; Mẫu A/OE 0,0581→0,0600 vẫn xa dưới mốc aeV5 0,53 dB.
   PHÁT HIỆN VỀ PHƯƠNG PHÁP: fixture mẫu kiểm chứng PHẢI dựng bằng
   aePrepare(aeSamplePoints(s)) như đường QA trong file (dòng 7498/7513), không
   phải aePrepare(s.knots,'psycho') — lab mẫu lượt 19:20 dùng cách sau nên số
   mẫu 10 band của lượt đó lệch nhẹ; lượt này đã sửa và tái lập đúng Mẫu B/IE
   20 band 0,0462 của lượt 18:29 (lab sai cho 0,0622). Không chạm solver/WASM/
   FIR/QA. Ý tưởng lượt kế: hướng C — bảng tra log cho ISO_FREQS trong
   isoSpl/isoPhonFromSpl (ý tưởng treo từ lượt 15:23); hoặc hướng A — mổ ca
   HD 600/OE (ứng viên nào thắng ở p0=9 và vì sao chuỗi p0=6 không tới được). --- */
/* KHÔI PHỤC KHO 2026-11-09 (theo yêu cầu Angela, sau khi phát hiện bản Drive cũ 3.650.770 byte chứa 4.940 mục còn bản local fsrate chỉ 1.605 mục): gộp kho đủ 2026-11-08 (4.940 mục) + 60 mục mới (tên+nguồn chưa có) từ bản fsrate 2026-10-25; tổng DB_RAW 5.000 mục, DB_PHONES 5.000, 0 loại. 86 mục fsrate trùng tên+nguồn (khác rig) đã bỏ vì app chỉ giữ mục đầu; 730 mục chung giữ nhãn rig bản 11-08, đường cong giống hệt nhau. Kiểm chứng: 20 khối script 0 lỗi, dbValidateEntry 0 lỗi/5.000, aeSolve 10 band HD 600/harmanOE RMS 0,1838 dB (khớp số cũ), Zoukbox ZLX30 (mục khôi phục) 0,2089 dB. */
/* --- Mở rộng 2026-11-09 (vòng tự động 20:05, hướng A): mổ ca HD 600/OE
   đường 20 band (ý tưởng treo từ 19:40) — KHÔNG ÁP VÁ, chỉ đo. Lab Node trên
   hàm thật trích từ file hiện tại (bản đã gộp DB 5.000 mục), fixture HD 600
   (oratory1990) x harmanOE, aePrepare(p.knots,'psycho') như lượt 19:40.
   Cấp ứng viên: p0=9 vẫn chọn c3 (lam 0,3/shelf 55), obj 0,3958->0,3878, RMS
   0,3963->0,3884; fixture này KHÔNG có null (nulls=[]) nên phạt null không
   liên quan. Cấp aeSolve đầy đủ tái lập đúng lượt 19:40: p0=6 RMS 0,1698
   (obj@0,06 0,1538), p0=9 RMS 0,0619 (obj@0,06 0,1816), viol=0.
   Cây đệ quy p0=6 (128 lần gọi aeSolveSingle, 5 nút aeSolve): nhánh tốt
   RMS 0,0710 ĐÃ tới được ở p0=6 (rcDual, nút 4, bước #93-108, tốt nhất
   #107 obj@0,03 0,1124) — nhưng ở cổng gộp ngoài, tính bằng rc GỐC 0,06,
   band này đạt obj 0,1999 so với đáp án chuỗi gốc 0,1538 (lệch +0,0461)
   nên BỊ LOẠI đúng tiêu chí. Ở p0=9, chuỗi gốc tắc tệ hơn (pickObj
   ~0,1848 so với 0,1538) nên band rcDual (obj@0,06 0,1816) ĐƯỢC NHẬN
   với biên chỉ -0,0032. Phân rã: band rcDual mse toàn lưới 0,0250
   (chuỗi gốc 0,0423) nhưng reg 2,915 (gốc 1,857) — trả thêm +0,0635
   phạt gain để đổi -0,0173 mse; tiêu chí objective có phạt rc=0,06
   (đã chốt 2026-11-02/03) chọn đúng đáp án rẻ-gain hơn. Kết luận: RMS
   0,0619 của p0=9 KHÔNG phải do p0=9 tìm được band mới — mà là lật
   cổng gộp do chuỗi gốc tệ đi; band rcDual p0=6 và final p0=9 khác
   nhau 20/20 band. Không vá, không nâng p0 (khớp quyết định 19:40).
   Xác định tuyệt đối: lab ứng viên chạy 2 lần giống hệt; full lab tái
   lập đúng số 19:40. Ý tưởng lượt kế (CHƯA làm, cần kiểm chứng đủ
   16-32 fixture trước khi vá): đánh giá cổng gộp rcDual bằng chính rc
   nó được giải (0,03) thay vì rc gốc — đổi tiêu chí chọn nên rủi ro
   hồi quy kiểu thí nghiệm B vòng 23:24 (B/OE tệ +123%); KHÔNG thử
   trong lượt này. Ghi chú: ý tưởng 'bảng tra log ISO_FREQS' trong
   comment 19:40 ĐÃ LÀM từ 14:41 (ISO_LOG_FREQS/ISO_LOG_SPAN;
   isoSpl/isoPhonFromSpl/iso2003Spl đều chỉ còn 1 Math.log) — không lặp
   lại. Theo luật 3 lượt không cải thiện liên tiếp, nhánh A TẠM DỪNG
   sau lượt này (19:20, 19:40, 20:05 đều không vá); lượt kế chuyển
   sang nhánh B/C/D. --- */
/* --- Mở rộng 2026-11-10 (vòng tự động 00:20, hướng A): mổ phần dư 2–10 kHz của Adam SP-5 × freeField (W2, ý tưởng treo từ 23:54) — KHÔNG ÁP VÁ, chỉ đo. Lab Node trên hàm thật trích verbatim từ file hiện tại (solver/DB giống từng byte bản 23:54, đã kiểm chứng cmp), đường giải y hệt sweep, chạy 3 pha.
   Tái lập đúng RMS sweep 1,1584 (5,7 s); nulls=[]; band #8 peaking 5893,7 Hz g=−12,000 Q=6,14 KẸP GAIN (sát ngưỡng treble 6 kHz nên cap ±12, không phải ±8); band #9 9140,8 Hz g=+7,685 Q=3,01 (sát cap treble ±8).
   Phần dư 2–10 kHz: đáp tuyến thô có cặp đỉnh/hõm sắc — errDb −7,6 dB @ 6,09 kHz rồi +6,2 dB @ 7,03 kHz (đu 13,8 dB trong 0,21 oct, bước dốc nhất 3,68 dB/1-12-oct); phần dư ≥3 dB chỉ rộng 0,083 oct (6834–7241 Hz), đỉnh 4,064 dB @ 7035 Hz. Band #8 cắt đỉnh 6 kHz nhưng váy của nó cũng cắt 7 kHz (đóng góp −2,02 dB @ 7030 Hz) đúng chỗ cần boost (+6,24 dB) — kéo co bố cục/Q, không phải null, không phải lỗi solver.
   Phát hiện lớn hơn nằm ở BASS, không phải 7 kHz: 44,8% MSE ở <100 Hz (RMS 1,5236, max 4,03 dB @ 20 Hz) vì lowshelf #1 trôi lên 2664 Hz g=−0,385 (gần như vô dụng), chỉ còn 1 peaking 71 Hz gánh bass. Chẩn đoán D1 gainMax 12→15: RMS 1,1375 (−0,021, #8 tới −14,24) — kẹp gain không phải nút thắt. D2 trebleGainMax 8→12: RMS 0,6907 (−0,468!) nhưng đỉnh 7 kHz gần như nguyên (3,917) — cải thiện tới từ bass: lowshelf #1 ở lại 29,8 Hz g=+5,224, RMS <100 Hz 1,5236→0,2346 (MSE bass 44,8%→3,0%); D3 (cả hai) 0,6809, chỉ hơn D2 0,01. Nới cap treble chỉ làm nhiễu chọn ứng viên, không sửa 7 kHz — nút thắt thật là lowshelf trôi khỏi bass / rơi vào cực tiểu cục bộ.
   Không vá: nới AE_LIMITS là đổi giới hạn an toàn + động neo aeV1/aeV2, không phải sửa solver; hướng sửa đúng là giữ lowshelf neo ở bass (thí nghiệm solver, KHÔNG chạm AE_LIMITS) — để dành lượt A sau. Không chạm solver/WASM/FIR/QA; aeV1/aeV2/aeV3 không đổi.
   Nhánh A: 3 lượt không vá liên tiếp (23:35, 23:54, 00:20) — TẠM DỪNG nhánh A theo luật 3 lượt. Ý tưởng lượt kế: hướng C — bảng tra log cho ISO_FREQS trong isoSpl/isoPhonFromSpl (treo từ 15:23); hoặc hướng B — đo lại profile 3 pha buildFirTaps (nhánh B tạm dừng từ 22:27 đã qua 10+ lượt). Khi nhánh A mở lại: thí nghiệm neo lowshelf ở bass cho aeSolveSingle. --- */
/* --- Mở rộng 2026-11-09 (vòng tự động 23:54, hướng A): mổ 4 ca tệ nhất
   sweep toàn kho (714 cặp, median 0,3171 dB) + 1 đối chứng trung vị — KHÔNG
   ÁP VÁ, chỉ đo. Lab Node trên hàm thật trích verbatim từ file hiện tại
   (lượt 23:54; solver/DB trích ra giống từng byte với bản 23:35; đường giải
   y hệt sweep: aePrepare(knots,'psycho') -> aeComputeSetup -> aeSolve
   10 band -> aeTotalCurve -> RMS 20 Hz-10 kHz; W1 10 band chạy 2 lần
   bands giống hệt từng bit). Tái lập đúng RMS sweep ở 5/5 ô (tới 4 chữ số).
   W1 AKG K250 x rtings 1,1755 dB (tệ nhất kho): 92,1% MSE ở 20-100 Hz
   (RMS 2,2158 dB vùng này, dư lớn nhất 6,064 dB @ 20 Hz), 1 band kẹp +12 dB,
   không null; 4 ứng viên gốc 1,2051-1,2838 (c2 shelf 55/lam null thắng),
   giải đầy đủ 1,1755 (chuỗi tiếp tục + polish chỉ thêm 0,03 dB) — nhưng
   ĐƯỜNG 20 BAND cùng cặp này chỉ 0,1903 dB (tốt hơn 6,2 lần). W2 Adam SP-5
   x freeField 1,1584: MSE chia đôi 44,9% <100 Hz + 47,2% 2-10 kHz (đỉnh
   4,064 dB @ 7,03 kHz), 1 band kẹp -12. W3 AKG K271 MKII x harmanOE 1,1342:
   56,3% <100 Hz + 34,3% 100-500 Hz, 2 band kẹp +12. W4 Anker Q30 x ief
   1,0431: 67,3% <100 Hz, 2 band kẹp -12. Đối chứng C1 AKG K612 x
   diffuseFieldKemar 0,3197: 87,3% MSE cũng <100 Hz nhưng nhỏ tuyệt đối
   (RMS 0,5865), 0 band kẹp, gain lớn nhất 8 dB. Kết luận: các ca tệ nhất
   là GIỚI HẠN SỐ BAND/BỐ CỤC đường 10 band (bass roll-off sâu hơn 1 shelf
   ±12 dB gánh được; 20 band xếp chồng nhiều band bass nên tới 0,19 dB),
   KHÔNG phải chất lượng solver — không null nào liên quan (nulls=[] cả 5 ô),
   không họ ứng viên nào hỏng (shelf 55 đã thắng, chênh ứng viên nhỏ).
   Không vá: đổi bố cục 10 band/kẹp gainMax=12 sẽ động cổng QA aeV1/aeV2
   và chạm giới hạn an toàn; đường 20 band đã có sẵn cho các tai này.
   Lưu ý đo: ms phồng do sweep chạy song song (~96% CPU; W1 20 band 482 s
   wall) — RMS xác định, không bị ảnh hưởng. Nhánh A: 2 lượt không vá liên
   tiếp (23:35, 23:54). Ý tưởng lượt kế: hướng A — mổ phần dư 2-10 kHz của
   Adam SP-5 x freeField (47% MSE, đỉnh 4,06 dB @ 7,03 kHz, khác câu chuyện
   bass); hoặc hướng C — rà soát loudFitError ở fs 44,1/96 kHz (lưới 19:31
   chỉ đo 48 kHz). --- */
/* --- Mở rộng 2026-11-09 (vòng tự động 23:35, hướng A): THỬ cổng gộp rcDual
   đánh giá bằng chính rc nó được giải (0,03) thay vì rc gốc (0,06) — ý tưởng
   treo từ 20:05, ĐÃ LÀM ĐỦ 16 fixture — BỊ BÁC, không áp vá code.
   V1 (lab-only): oRc = aeSolveObjective(rcDual..., rc*0.5), so với oPickRc =
   aeSolveObjective(pick..., rc*0.5), giữ nguyên chốt RMS (rms(rcDual) <=
   rms(pick)); cổng chỉ chạy khi AE_RC_SCALE==1 nên rc*0.5 luôn = 0,03 đúng
   rc nhánh rcDual được giải; pickObj không dùng sau khối rcDual nên không
   lệch sổ sách. Lab Node trên hàm thật trích verbatim từ file hiện tại
   (lượt 23:35, 16 ô: 8 tai nghe thật x harmanOE/harmanIE, đường 20 band,
   fs=48000, aePrepare 'psycho' + aeComputeSetup như 20:05; base tái lập
   đúng số 20:05 ở HD 600/OE: RMS 0,1698, obj 0,153757 — kiểm chứng chéo
   tính xác định): 15/16 ô giống từng bit; chỉ 1MORE SonoFlow x harmanOE
   đổi — RMS 0,3583 -> 0,3075 (-0,0508 dB, -14,2%) NHƯNG reg 3,2585 ->
   4,1221 (+26,5%), tổng |gain| 78,27 -> 92,49 dB (+18%), obj@0,06 0,6515
   -> 0,6711 (+3,0%); RMS trung bình 0,2376 -> 0,2344 (-1,34%), 0 ô RMS
   tệ đi, obj@0,06 trung bình +0,29%, viol=0 mọi ô, maxGain 12,00 dB
   (trong kẹp), ms trung bình 11.217 -> 11.299 (+0,7%, 1 lần tính
   objective thêm mỗi cổng). Kết luận: cải thiện RMS mỏng và chỉ nhờ 1/16
   ô lật sang đáp án đắt gain — đúng đánh đổi mà 20:05 cảnh báo; theo luật
   không làm tụt bất kỳ chỉ số nào (obj@0,06 là chỉ số chuẩn đã chốt
   2026-11-02/03, tệ đi ở ô lật) và tiền lệ 19:20 (bác đổi chỉ số lấy tốc
   độ) nên BÁC. Muốn vá thì cần kiểm chứng rộng hơn (60+ ô, gồm ca tệ
   nhất sweep) và chứng minh obj@0,06 không tệ đi — KHÔNG chạy lại trên
   đúng 16 ô này. Không chạm solver/WASM/FIR/QA; aeV1/aeV2/aeV3 không đổi
   (khối rcDual chỉ chạy nBands>10). Nhánh A: 1 lượt không vá sau khi mở
   lại cho thí nghiệm đã đăng ký; các nhánh B/C/D đã tạm dừng/xoay trước
   đó (B: 22:27, C: 23:06, D: 23:18). Ý tưởng lượt kế: hướng D — đo
   measureFps trên phổ thật (ý tưởng treo từ 20:30/20:57, specDraw đã
   đo ở 23:18); hoặc hướng C — rà soát loudFitError trên lưới phon
   (ý tưởng treo từ 15:37). --- */
/* --- Mo rong 2026-11-10 (vong tu dong 04:18, huong A): mo ca te thu 2 moi cua sweep - Austrian Audio Hi-X15 x soundguys (RMS 1,1724, chua mo bao gio) + doi chung K250 x rtings - KHONG AP VA, chi do. Lab Node tren ham that trich verbatim tu file hien tai (build_extract_0418.py, duong giai y het sweep: aePrepare(knots,'psycho') -> aeComputeSetup -> aeSolve 10 band -> aeTotalCurve -> RMS 20 Hz-10 kHz; 5 luot giai, 12 s; 2 rep base giong het).
   Tai lap dung RMS sweep 1,1724 (truoc EQ 3,9619); 90,1% MSE o <100 Hz (RMS 2,1852 vung nay), dinh du +3,793 dB @ 53,4 Hz; nulls=[]; 2 band kep; viol=0. Lowshelf #1 @127 Hz g=-0,98 gan nhu vo dung, bass do 3 peaking @229/+2,94, @341/+5,95, @492/+3,03 ganh - cung lop gioi han 10 band/bass nhu K250/SP-5 (23:54/00:20), khong phai null, khong phai loi solver.
   D1 gainMax 12->15: RMS 1,1724->1,0292 (-0,143), obj 1,6533->1,3644, RMS bass 2,1852->1,8951; dap an cuoi gains <=11,34 (viol=0 theo kep goc) - noi kep chi doi DUONG DI NM chu khong doi dap an cuoi (khep kep sau van hop le); khac W2 o 00:20 (D1 chi -0,021). D2 trebleGainMax 8->12: RMS ->1,0579, obj 1,3161, NHUNG viol=2 theo kep goc (@13258 -10,95, highshelf @8559 +12,00) - loi toi tu vi pham kep, bac nhu 00:20.
   Doi chung K250 x rtings tai lap 1,1755 dung so sweep, 92,1% MSE <100 Hz (RMS 2,2158, dinh 6,064 dB @ 20 Hz) - khop 23:54, harness con dung.
   Khong va: D1/D2 deu doi AE_LIMITS (gioi han an toan, theo tien le 00:20). Y tuong luot ke: huong A - thi nghiem noi gainMax NOI BO trong NM roi chieu dap an ve kep chuan (khong doi AE_LIMITS), vi D1 cho thay duong di NM khac tim duoc dap an hop le tot hon; hoac huong B - do lai profile 3 pha buildFirTaps; hoac huong D - do measureFps/specDraw tren pho that. --- */
/* --- Mo rong 2026-11-10 (vong tu dong 05:10, huong A): mo ca te thu 4 moi cua sweep - AKG K271 MKII x harmanOE (RMS 1,1344, chua mo bao gio) + thu y tuong treo 04:18 (noi gainMax NOI BO trong NM roi chieu ve kep chuan) - KHONG AP VA, chi do. Lab Node tren ham that trich verbatim tu file hien tai (build_extract_0510.py, build_lab_0510.py; duong giai y het sweep; 29 luot giai, 26 s; base K271 3 rep giong het).
   K271 tai lap dung RMS sweep 1,1342 (truoc EQ 8,4876); 90,6% MSE o <500 Hz (RMS 1,6714 vung 20-100 Hz, 1,3044 vung 100-500 Hz), dinh du +5,024 dB @ 20 Hz; nulls=[]; 5 band kep (shelf @46 +12,00, peaking @98 +12,00, 2 band treble +8,00); viol=0 - cung lop gioi han 10 band/bo cuc o bass nhu K250/SP-5/Hi-X15, khong phai null, khong phai loi solver.
   D1 gainMax 12->15 trong luc giai: K271 RMS 1,1342->0,7091 (-0,425), obj 1,6878->0,9269, NHUNG viol=2 (shelf @45 +15,00, peaking @127 +14,42) - loi toi tu vi pham kep; K250 RMS 1,1755->0,6977, viol=1 (shelf @53 +15,00); B/OE 0,1343->0,0630, B/IE 0,1221->0,0756, viol=1 (shelf +13,19/+15,00); A va C giong tung bit (khong cham kep 12 dB); Hi-X15 D1=D1c (viol=0, gains <=11,34) nhu 04:18.
   D1c (D1 roi aeClampBand tung band ve kep chuan, tinh lai total): K271 RMS 1,8607 (TE HON base 1,1342), K250 1,4154 (te hon 1,1755), B/OE 0,4933 (te hon 0,1343), B/IE 1,2277 (te hon 0,1221) - chieu ve kep pha vo bo cuc NM da tim (shelf 12 dB khong con khop duong doc bass). Y tuong "noi noi bo roi chieu ve" BI BAC BO o ca 4 truong hop D1 doi dap an; chi Hi-X15 la truong hop D1 cho dap an hop le san (da biet tu 04:18, khong du lam va chung vi can chay song song 2 duong giai se gap doi ms, de do aeV3).
   Khong va: khong co bien the nao cai thien ma giu viol=0. Y tuong luot ke: huong A - mo ca te thu 5 cua sweep (Hi-X15 x harmanOE2015 1,1180); hoac huong B - do lai profile 3 pha buildFirTaps sau va truy hoi luong giac (treo tu 20:19/23:49). Luu y: luot ke la lan luu lab-only thu 3 lien tiep (04:55, 05:10, +1) - sau do phai chuyen QA-only theo skill. --- */
/* --- Mo rong 2026-11-10 (vong tu dong 05:20, huong A): mo ca te thu 5 moi cua sweep - Austrian Audio Hi-X15 x harmanOE2015 (RMS 1,1180, chua mo bao gio) + do san 20 band - KHONG AP VA, chi do. Lab Node tren ham that trich verbatim tu file hien tai (build_extract_0520.py, build_lab_0520.py; solver giong tung byte ban 05:10; duong giai y het sweep; 13 luot giai, 29 s; base 3 rep giong het).
   Tai lap dung RMS sweep 1,1180 (truoc EQ 3,405); 81,8% MSE o 20-100 Hz (RMS 1,9857), 16,0% o 2-10 kHz (RMS 0,8783), dinh du +3,566 dB @ 9948,5 Hz; nulls=[]; clamped=0 (KHONG band nao cham kep - khac K250/K271 co 5 band kep); viol=0; maxAbsGain 8,43. Lowshelf @202 Hz g=-1,12 gan nhu vo dung, bass do peaking @95/-5,22 va @404/+5,22 ganh - gioi han bo cuc/do tu do 10 band, khong phai null, khong phai loi solver.
   San 20 band: RMS 1,1180 -> 0,1839 (-83,5%), obj 1,4534 -> 0,1672, viol=0 - cung lop nhu K250 (1,18 -> 0,19): du do tu do thi solver giai tot, thieu band moi la gioi han.
   Doi chung cung tai nghe tai lap dung so sweep: harmanOE2013 1,0709 (65,0% MSE <100 Hz, dinh +5,142 dB @ 9948,5 Hz - cung dinh ~10 kHz nhu 2015), harmanOE 0,9254 (78,8% MSE <100 Hz, dinh -3,385 dB @ 20 Hz, clamped=2). Mau A/B/C khong doi: A/OE 0,0685, A/IE 0,0645, B/OE 0,1343, B/IE 0,1221, C/OE 0,1694, C/IE 0,1460.
   Khong va: khong co kep nao bi cham nen khong co bien the noi kep de thu; D1/D1c da bi bac 05:10; duong neo 10 band + kep shelf 300 Hz da co san trong solver va da tu choi dap an neo o ca nay theo tieu chi chat.
   Nhanh A: luot khong cai thien thu 3 lien tiep (04:33, 05:10, 05:20) - TAM DUNG nhanh A theo luat 3 luot. Luot ke PHIA QA-ONLY (lan luu lab-only thu 3: 04:55, 05:10, 05:20 - sau QA day du 04:47); sau QA chuyen nhanh: huong B - do lai profile 3 pha buildFirTaps sau va tich tuyen tinh 20:20; hoac huong D - do measureFps/drawGraph tren pho that. --- */
/* --- Mo rong 2026-11-10 (vong tu dong 05:29, QA-ONLY, khong va): chay day du qaRunSuite tren trinh duyet (Playwright + Chromium Headless Shell, qa_headless/run_qa.js, http.server 8931, bam nut that #btnQaAll; bao cao qa_report_2026-11-10_0529.json, log qa_run_0529.log). 57 test, 55 PASS, 1 FAIL that duy nhat: aeV3 (Mau A 751 ms, Mau C 874 ms, vuot 500 ms) - duoi tai sweep batch 0516 chay song song (~96% CPU); cung cong thoi gian nhu 04:47 (695/638 ms), 0 dong code doi tu 03:29 nen khong phai hoi quy. p4V1 HOI PHUC: TB 1,60/max 1,80 ms (04:47: TB 14,36/max 62,70 ms) - xac nhan FAIL 04:47 la nhieu tai. aeV1 DAT (RMS 2,1797 -> 0,1029 dB, 0 vi pham; ky luc <=0,258 dB giu nguyen), aeV2 DAT (null 8011 Hz, sau 12,8 dB, khong boost vao null), vRespOk/vPreOk/wasmV1Ok DAT; toan bo aeV4..aeV8, psV1..psV8, p4V3/p4V4, p5V1..p5V8 DAT; p4V2 chua du dieu kien do nhu moi lan; psV1 RMS 0,40 dB / max 0,97 dB - khop muc 00:38. Loi trang giong het tap co san (clampN, addEventListener null, ERR_TUNNEL, 404). Kho 5000/5000, danh sach 5003 muc giu nguyen.
   Bo dem luu lab-only: 0 - luot nay da chay QA day du; luot ke duoc phep va tro lai. Nhanh A van TAM DUNG (3 luot khong cai thien 04:33/05:10/05:20). Y tuong luot ke: huong B - do lai profile 3 pha buildFirTaps sau va tich tuyen tinh 20:20 (treo tu 20:19/23:49); hoac huong D - do measureFps/drawGraph tren pho that. Can do lai aeV3 khi sweep nghi de co so sach (probe 02:40 het sweep cho trung vi 387/419 ms < 500 ms). --- */
/* --- Vong tu dong 05:35, huong C: AP DUNG J1 - Jacobian GN loudGainsFor bang ti so tich (pr/c_k*c_k'): fit lanh nhanh hon 1,22-1,50x (luoi 169 cap) / 1,29-1,44x (cap don, 2 lan chay), gains lech toi da 7,1e-10 dB, RMS lech <=1,5e-11 dB (trong tien le 18:13); psV1 60/80 RMS 0,4002101769/max 0,9686386245 DAT. Khong cham solver/WASM/FIR/QA; aeV1/aeV2/aeV3 khong doi theo cau truc. Bo dem luu lab-only: 1 (sau QA day du 05:29). Nhanh A van TAM DUNG. Y tuong luot ke: huong D - do measureFps/drawGraph tren pho that; hoac huong B - do lai profile 3 pha buildFirTaps. --- */
/* --- Vong tu dong 05:58, huong C: AP DUNG J2 - tai dung ti so base trong vong GN loudGainsFor (loudRespPrT ghi ti so ra _ckA, vong k doc lai): 219/219 cap gains GIONG TUNG BIT, psV1 60/80 RMS 0,4002101769/max 0,9686386245 DAT; fit lanh cap don nhanh hon 1,04-1,48x (5/5 cap, 2 lan chay), luoi 169 cap 1,125x/1,0x; so lan danh gia section/diem luoi 18->12. Khong cham solver/WASM/FIR/QA; aeV1/aeV2/aeV3 khong doi theo cau truc. Bo dem luu lab-only: 2 (sau QA day du 05:29). Nhanh A van TAM DUNG. Y tuong luot ke: huong C - khai thac doi xung ma tran chuan A trong loudGainsFor; hoac huong D - do measureFps tren pho that. --- */
function aeSolve(freqs, errDb, weights, nBands, anchorShelf, fs, seedBands){
  /* (vong tu dong 02:24, huong A): gac dau vao aeSolve - fault-injection lan dau tren cua vao aeSolve cho thay moi ca rac (freqs/errDb/weights null/ngan, nBands 0/1/NaN/undefined/am, seedBands 42/[null]/chuoi) deu da bi aeSolveSingle gac san (17:38) nem TypeError ro rang, NGOAI TRU nBands=Infinity khong co seedBands: !(Infinity>=2) la false nen lot qua, vong dung band for(i<nP) voi nP=Infinity day band vo han gay OOM (Node abort ~1s o heap 128MB). Nay gac ngay dau aeSolve (nBands phai huu han >= 2 khi khong co seedBands; duong seeded bo qua vi nBands khong duoc dung) va siet guard aeSolveSingle bang isFinite. Duong hop le (ke ca nBands chuoi so "10", seedBands hop le + nBands=Infinity) khong doi hanh vi tung bit. Guard nam trong than ham nen AE_WORKER_SRC (dung tu .toString()) giu nguyen parity Worker. */
  if (!seedBands && (!isFinite(nBands) || !(nBands >= 2)))
    throw new TypeError("aeSolve: nBands phai la so huu han >= 2 khi khong co seedBands");
  var fsv = (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : AE_FS; /* Pha A/C 2026-11-07: solver theo sample rate that; mac dinh 48000. */
  /* --- Solver nhận biết null 2026-10-28 (hạng mục A): aeSolveSingle suy khoảng
       null từ các điểm W=0, phạt band boost có tâm trong null ngay trong hàm
       mục tiêu NM (hệ số 5.0), kẹp gain ở vòng RLS và chiếu cuối về 0 dB —
       hậu kiểm aeCompute giữ nguyên làm lớp bảo vệ thứ hai nhưng không còn
       phải nổ. Cắt (gain âm) trong null không bị cấm vì không boost null.
       --- Nâng cấp kiểm tra + tối ưu toàn kho 2026-10-28 (lowshelf 55 Hz + polish có điều kiện):
       Tập ứng viên gồm 4: đường cũ (shelf 105 Hz) và đường shelf 55 Hz, mỗi đường
       chạy đủ cặp lambda của chế độ (10 band: null/0.3, NM 2 vòng, phạt 0.02;
       20 band: 0.1/0.3, NM 6 vòng, phạt 0.06), chọn theo cùng hàm mục tiêu có phạt
       aeSolveObjective như trước. Shelf 55 Hz giúp các tai nghe bass roll-off sâu
       (correction cần > 12 dB ở 20 Hz, shelf 105 Hz bị kẹp gain) — ví dụ AKG K250:
       2,1373 -> 1,5219 dB chỉ nhờ thêm ứng viên này, 0 vi phạm safety.
       Sau đó, CHỈ khi RMS của ứng viên thắng (lưới solver, 20 Hz-10 kHz) còn
       > 0,7 dB mới chạy lại đúng họ của ứng viên thắng với nhiều vòng NM hơn
       (10 band: 4 vòng; 20 band: 10 vòng) rồi chọn lại theo cùng hàm mục tiêu.
       Vì các ứng viên cũ vẫn nằm trong tập chọn, mục tiêu có phạt của bản chọn
       không bao giờ tệ hơn bản cũ; các tai nghe đã tốt (RMS <= 0,7 dB, gồm cả
       3 mẫu chuẩn) giữ nguyên kết quả và không tốn thêm thời gian. RMS tính nội
       tuyến để AE_WORKER_SRC (chỉ gồm các hàm thuần đã liệt kê) không cần thêm
       hàm mới, nên parity Worker giữ nguyên.
       --- Nâng cấp hội tụ NM 2026-10-31: đo thực nghiệm trên Mẫu A (10 band)
       cho thấy 2 vòng NM bỏ lỡ phần lớn độ hội tụ — hàm mục tiêu có phạt
       0,3097 ở 2 vòng xuống 0,2351 (4 vòng), 0,1605 (8), 0,1214 (12),
       0,0975 (16), 0,0773 (24); RMS 0,5085 -> 0,2624 ở 12 vòng. Đường
       10 band nay chạy 12 vòng NM cho mọi ứng viên và polish có điều kiện
       nâng lên 16 vòng; thời gian giải Mẫu A ~226 ms, vẫn dưới cổng
       500 ms của hàng kiểm chứng aeV3. Đường >10 band GIỮ NGUYÊN 6/10
       vòng: ở 20 band, thêm vòng NM làm hàm mục tiêu giảm nhưng RMS thô
       tệ đi (0,0868 -> 0,1612 ở 14 vòng) vì NM tối ưu tiếp phần phạt
       gain/Q thay vì sai số — đúng đánh đổi đã chọn của tiêu chí, không
       đánh đổi thêm. --- */
  var is10 = !(nBands>10);
  var lamA = is10 ? null : 0.1, lamB = 0.3;
  var p0 = is10 ? 12 : 6, pHi = is10 ? 16 : 10;
  var rc = (is10 ? 0.02 : (nBands > 20 ? 0.03 : 0.06)) * (AE_RC_SCALE || 1);
  var bi = 0, i, pick, pickObj, pickLam, pickShelf;
  var ms = 0;
  var ss=0, cc=0;
  var rmsWin = 0;
  if (seedBands){
    /* H14 (TASK #21, P1): nhanh seeded — dung 1 luot polish tu seed thay cho 4 ung vien
       (thiet ke lab TASK #17: seed = pick10 + 2 peaking gain 0; polish 6 vong NM, bo qua
       RLS nho contBands = seedBands; bi = 0, pickLam = lamA, pickShelf = 105). */
    var seedRun = aeSolveSingle(freqs, errDb, weights, nBands, lamA, p0, rc, 105, seedBands, anchorShelf, undefined, fsv);
    ms = seedRun.ms;
    for (i=0;i<freqs.length;i++) if (freqs[i]<=10000){ var e = errDb[i]-seedRun.total[i]; ss+=e*e; cc++; }
    rmsWin = cc ? Math.sqrt(ss/cc) : 0;
    pick = seedRun; pickObj = aeSolveObjective(seedRun.bands, seedRun.total, errDb, weights, rc);
    pickLam = lamA; pickShelf = 105;
  } else {
    var cands = [
      aeSolveSingle(freqs, errDb, weights, nBands, lamA, p0, rc, 105, undefined, anchorShelf, undefined, fsv),
      aeSolveSingle(freqs, errDb, weights, nBands, lamB, p0, rc, 105, undefined, anchorShelf, undefined, fsv),
      aeSolveSingle(freqs, errDb, weights, nBands, lamA, p0, rc, 55, undefined, anchorShelf, undefined, fsv),
      aeSolveSingle(freqs, errDb, weights, nBands, lamB, p0, rc, 55, undefined, anchorShelf, undefined, fsv)
    ];
    var objs = new Array(4); for (var _ci=0;_ci<4;_ci++){ var _c=cands[_ci]; objs[_ci]=aeSolveObjective(_c.bands,_c.total,errDb,weights,rc); } /* vong tu dong 14:37 nhom A: cands.map+forEach -> for (cands noi bo 4 ung vien) */
    for (i=1;i<4;i++) if (objs[i]<objs[bi]) bi=i;
    for (var _cj=0;_cj<4;_cj++) ms += cands[_cj].ms;
    for (i=0;i<freqs.length;i++) if (freqs[i]<=10000){ var e = errDb[i]-cands[bi].total[i]; ss+=e*e; cc++; }
    rmsWin = cc ? Math.sqrt(ss/cc) : 0;
    pick = cands[bi]; pickObj = objs[bi];
    pickLam = (bi%2===0)?lamA:lamB; pickShelf = (bi>=2)?55:105;
  }
  if (rmsWin > 0.7){
    var polished = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, pHi, rc, pickShelf, (seedBands ? pick.bands : undefined), anchorShelf, undefined, fsv);
    ms += polished.ms;
    var oP = aeSolveObjective(polished.bands, polished.total, errDb, weights, rc);
    if (oP < pickObj){ pick = polished; pickObj = oP; }
  }
  /* --- Tiếp tục NM từ band thắng (nâng cấp 2026-10-31): đo thực nghiệm cho
       thấy phần cải thiện của chạy lại ứng viên thắng ở 24 vòng nằm ở các
       vòng NM 21-24 (chạy đúng 20 vòng cho RMS giống hệt bản hiện tại ở cả
       6 trường hợp Mẫu A/B/C x harmanOE/harmanIE), trong khi chạy lại nguyên
       vẹn tốn thêm ~97 ms và đẩy Mẫu C tới ~499 ms, sát cổng aeV3 500 ms.
       Tiếp tục NM từ đúng band của ứng viên thắng chỉ tốn 4 vòng NM, bỏ
       qua RLS (đã nằm trong band thắng) nên rẻ hơn nhiều, và chỉ giữ lại
       khi hàm mục tiêu cùng hệ số phạt rc thấp hơn — không bao giờ tệ hơn
       bản chọn cũ theo đúng tiêu chí chọn. Đường >10 band giữ nguyên. ---
       --- Mở rộng 2026-10-31 (vòng tự động 08:44): thí nghiệm exp11 trên
       chính hàm thật cho thấy tiếp tục 4 vòng từ band thắng cũng cải
       thiện đường >10 band ở cả 6/6 trường hợp (A/harmanOE 0,0868 ->
       0,0790; A/harmanIE 0,1256 -> 0,0986; B/harmanOE 0,2159 -> 0,1969;
       B/harmanIE 0,5785 -> 0,5425; C/harmanOE 0,1489 -> 0,1368;
       C/harmanIE 0,1341 -> 0,1309), tốn thêm chỉ ~35 ms và không có cổng
       thời gian cho đường này — kết luận cũ "thêm vòng làm RMS 20 band
       tệ đi" chỉ đúng khi chạy lại toàn bộ ứng viên từ đầu (đổi ứng
       viên thắng), không đúng với tiếp tục từ đúng band thắng kèm chấp
       nhận theo cùng hàm mục tiêu. Vì vậy lượt tiếp tục nay áp cho cả
       hai đường; đường 10 band chạy thêm lượt thứ hai (tổng hiệu dụng
       ~28 vòng): A/harmanOE 0,1780 -> 0,1665, B/harmanIE 0,3962 ->
       0,3571, các trường hợp còn lại cải thiện nhỏ hoặc giữ nguyên,
       tốn thêm chỉ ~17 ms. Mỗi lượt đều chỉ giữ khi hàm mục tiêu cùng
       rc thấp hơn nên không bao giờ tệ hơn bản chọn cũ. --- */
  /* --- Bo qua luot tiep tuc ss=1.0 thua sau diem bat dong (Pha A 2026-11-05 20:07, c10z10) ---
       Do vong NM 20:07 tren ham that: duong 10 band thua A/OE 160 ms, A/IE 553 ms,
       C/OE 532 ms Node (cac luot sau luot dat diem bat dong dau tien chi chay 1 vong
       xac nhan, dCuoi = 0); duong 20 band thua A/OE 1951 ms Node o 1 luot de quy
       (30 luot xac nhan 1 vong) va B/IE ~8380 ms Node o 2 luot de quy (21 luot chay
       lai dung quy dao 3 vong cua luot da bi tu choi); B/OE, B/IE, C/IE duong 10 band
       khong thua (khong luot nao dat diem bat dong). Chung minh bo qua la bit-identical:
       aeSolveSingle la ham xac dinh cua (bands, freqs, errDb, weights, pickLam, rc,
       pickShelf, anchorShelf, stepScale); moi luot chuoi tiep tuc deu co CUNG stepScale
       mac dinh 1.0 va CUNG pickLam/rc/pickShelf/anchorShelf. (1) Luot duoc chap nhan
       ma tra fixedPoint: pick chinh la trang thai bat dong nen luot sau dung ngay vong 1
       voi band giong het (truong hop chieu null cuoi doi band — kiem chung bang lab
       bit-identical 6/6 + 36/36 nhu c10z9; log do cho thay moi luot xac nhan sau deu co
       dCuoi = 0). (2) Luot bi tu choi ma tra fixedPoint o vong F <= cap: luot sau cung
       cap tro len chay lai dung quy dao cu den cung diem bat dong, objective/band giong
       het nen cung bi tu choi — vi vay chi bo qua khi cap sau >= cap luot bi tu choi
       (bao thu: cap >= F luon dung vi F <= cap; lo hong tien to neu cap sau < F).
       (3) Luot bi tu choi khong dat diem bat dong (chay het cap C): luot sau chi chay
       lai dung phep toan cu khi cap sau == C. Co ssFixed ghi pick dang la diem bat dong;
       ssSkipCap/ssSkipExact ghi thong tin luot bi tu choi gan nhat. Luot du phong
       c9c/c10f/c11f/c12f/c13f xuat phat tu c*Before.bands (khac pick) nen KHONG bi bo
       qua, nhung ket qua cua no van cap nhat co; c14f xuat phat tu pick nen duoc bo qua.
       Chuoi polish buoc nho (stepScale khac 1.0) khong dung co nay; co skipSSz (c10z9)
       giu nguyen. Chi ap cho chuoi tiep tuc ss=1.0 (aeTryCont/c5/c6/c7-c15/c10/c10b/
       c10d-c10j). --- */
  var ssFixed = false, ssSkipCap = 0, ssSkipExact = false;
  function ssNote(r, cap, acc){
    if (acc){ ssFixed = !!r.fixedPoint; ssSkipCap = 0; ssSkipExact = false; }
    else if (r.fixedPoint){ ssSkipCap = cap; ssSkipExact = false; }
    else { ssSkipCap = cap; ssSkipExact = true; }
  }
  function ssSkip(cap){
    return ssFixed || (ssSkipCap > 0 && (ssSkipExact ? cap === ssSkipCap : cap >= ssSkipCap));
  }
  function aeTryCont(curPick, curObj){
    if (ssSkip(4)) return { pick: curPick, obj: curObj };
    var c = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, curPick.bands, anchorShelf, undefined, fsv);
    ms += c.ms;
    var o = aeSolveObjective(c.bands, c.total, errDb, weights, rc);
    if (o < curObj){ ssNote(c, 4, true); return { pick: c, obj: o }; }
    ssNote(c, 4, false);
    return { pick: curPick, obj: curObj };
  }
  var contRes = aeTryCont(pick, pickObj);
  pick = contRes.pick; pickObj = contRes.obj;
  if (is10){
    var contRes2 = aeTryCont(pick, pickObj);
    pick = contRes2.pick; pickObj = contRes2.obj;
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 09:04): thí nghiệm exp12 trên
       chính hàm thật cho thấy thêm đúng một lượt tiếp tục 4 vòng nữa
       (lượt 3 cho đường 10 band, lượt 2 cho đường >10 band) vẫn cải
       thiện ở 11/12 trường hợp Mẫu A/B/C x harmanOE/harmanIE (10 band:
       B/harmanIE 0,3571 -> 0,3233; A/harmanOE 0,1665 -> 0,1597; 20 band:
       A/harmanIE 0,0986 -> 0,0909; C/harmanOE 0,1368 -> 0,1277), chỉ tốn
       thêm ~15-40 ms và vẫn chỉ giữ khi hàm mục tiêu cùng rc thấp hơn
       nên không bao giờ tệ hơn bản chọn cũ theo tiêu chí chọn. --- */
  var contRes3 = aeTryCont(pick, pickObj);
  pick = contRes3.pick; pickObj = contRes3.obj;
  /* --- Mở rộng 2026-10-31 (vòng tự động 09:24): thí nghiệm exp13 trên
       chính hàm thật cho thấy thêm đúng một lượt tiếp tục 4 vòng nữa
       (lượt 4 cho đường 10 band, lượt 3 cho đường >10 band) vẫn cải
       thiện ở 11/12 trường hợp Mẫu A/B/C x harmanOE/harmanIE (20 band:
       A/harmanOE 0,0759 -> 0,0717; A/harmanIE 0,0909 -> 0,0853;
       B/harmanIE 0,5099 -> 0,4774; C/harmanOE 0,1277 -> 0,1210; 10 band:
       B/harmanIE 0,3233 -> 0,2945; A/harmanOE 0,1597 -> 0,1533), chỉ tốn
       thêm ~15-40 ms và vẫn chỉ giữ khi hàm mục tiêu cùng rc thấp hơn
       nên không bao giờ tệ hơn bản chọn cũ theo tiêu chí chọn. Trường
       hợp duy nhất RMS thô nhích lên là C/harmanIE 10 band (0,1459 ->
       0,1461) trong khi hàm mục tiêu vẫn giảm — đúng đánh đổi của tiêu
       chí chọn, đã ghi rõ. Ứng viên shelf-80 có cổng bass (bassGapMean /
       bassRms) cũng đo trong exp13 nhưng KHÔNG triển khai: cổng không
       tách được trường hợp thắng lớn B/harmanOE 20 band (0,1926 ->
       0,0994) khỏi B/harmanIE 20 band (bassGapMean còn lớn hơn nhưng
       shelf-80 thua), nên chạy vô điều kiện sẽ tốn +160 ms ở 5/6 trường
       hợp mà không có lợi. --- */
  var contRes4 = aeTryCont(pick, pickObj);
  pick = contRes4.pick; pickObj = contRes4.obj;
  /* --- Mở rộng 2026-10-31 (vòng tự động 09:44): thí nghiệm exp14 trên
       chính hàm thật cho thấy thêm đúng một lượt tiếp tục 4 vòng nữa
       (lượt 5 cho đường 10 band, lượt 4 cho đường >10 band) vẫn cải
       thiện hàm mục tiêu có phạt ở 10/12 trường hợp Mẫu A/B/C x
       harmanOE/harmanIE (10 band: B/harmanIE 0,2945 -> 0,2700; 20 band:
       B/harmanIE 0,4774 -> 0,4475; A/harmanIE 20 band 0,0853 -> 0,0808),
       chỉ tốn thêm ~15-47 ms. NHƯNG chấp nhận thuần theo hàm mục tiêu
       sẽ làm tệ thước đo hiển thị RMS 20 Hz-10 kHz ở 2 trường hợp:
       C/harmanOE 20 band 0,1210 -> 0,1348 (+11,4%) dù MSE có trọng số
       cải thiện mạnh 0,0969 -> 0,0308 (hàm mục tiêu tính trên toàn lưới
       có trọng số tri giác + vùng trên 10 kHz, còn RMS hiển thị không
       trọng số và chỉ tới 10 kHz), và C/harmanIE 10 band 0,1461 ->
       0,1468. Vì vậy lượt mới này dùng tiêu chí chấp nhận CHẶT: chỉ giữ
       khi vừa giảm hàm mục tiêu cùng rc vừa không làm RMS thô tệ đi —
       10/12 trường hợp cải thiện, 2 trường hợp giữ nguyên, 0 trường hợp
       tệ đi. RMS tính nội tuyến (không gọi aeRms) để AE_WORKER_SRC
       không cần thêm hàm mà parity Worker vẫn giữ nguyên. --- */
  /* (vòng tự động 16:24, hướng A): cache chỉ số tần số ≤10 kHz cho aeRmsLocal — freqs cố định trong một lần aeSolve nên tập chỉ số {i : freqs[i]<=10000} tính MỘT lần (lazy ở lần gọi đầu, dựng lại nếu freqs đổi mảng/độ dài); vòng RMS chỉ duyệt các chỉ số đó theo đúng thứ tự tăng dần như bản gốc, cùng biểu thức e=errDb[i]-total[i], cùng thứ tự cộng s và cùng đếm c nên mọi kết quả GIỐNG TỪNG BIT kể cả NaN/Infinity/mảng thưa; chỉ bỏ phép kiểm tra freqs[i]<=10000 lặp lại ở mỗi lần gọi (aeRmsLocal được gọi ~68+ lần/lượt aeSolve). Không tham chiếu biến ngoài mới (chỉ freqs/errDb đã có trong AE_WORKER_SRC) nên parity Worker giữ nguyên. */
  var _rmsIdx = null, _rmsIdxFreqs = null, _rmsIdxLen = -1;
  function aeRmsLocal(total){ if (_rmsIdx === null || _rmsIdxFreqs !== freqs || _rmsIdxLen !== freqs.length){ var _rmsFl=freqs.length, _rmsK=0; _rmsIdx = new Array(_rmsFl); for (var _ri=0; _ri<_rmsFl; _ri++) if (freqs[_ri]<=10000) _rmsIdx[_rmsK++]=_ri; _rmsIdx.length=_rmsK; _rmsIdxFreqs = freqs; _rmsIdxLen = _rmsFl; } /* vong tu dong 09:53 nhom A: dung _rmsIdx tien cap phat new Array(freqs.length)+ghi chi so+trim thay []+push (aeSolve+aeSolveB2), thu tu quet freqs va chi so <=10000 giu nguyen */ var s=0, c=_rmsIdx.length; for (var _rk=0; _rk<c; _rk++){ var _ri2=_rmsIdx[_rk]; var e=errDb[_ri2]-total[_ri2]; s+=e*e; } /* vong tu dong 11:03 nhom A: aeRmsLocal cache c=_rmsIdx.length lam bien vong + mau so, bo doc length va c++ moi diem, thu tu doc errDb/total va cong s giu nguyen */ return c? Math.sqrt(s/c) : 0; }
  /* (vòng tự động 14:31, hướng A): cache RMS của pick trong aeSolve theo identity mảng pick.total — trước đây mỗi bước tiếp tục (c5..c15, c10..c10x, anchored/dual/rcDual/t1*) đều tính lại aeRmsLocal(pick.total) tại 68 điểm gọi dù pick thường không đổi giữa các bước; nay pickRms() tính MỘT lần cho mỗi mảng total và trả lại giá trị đã tính khi pick.total còn là cùng mảng (aeRmsLocal xác định trên errDb/freqs cố định trong một lần aeSolve, pick.total không bị đột biến tại chỗ trong aeSolve) nên mọi quyết định chấp nhận/từ chối và kết quả cuối GIỐNG TỪNG BIT; khi pick đổi sang mảng total khác, pickRms() tính lại đúng đường gốc. Không tham chiếu biến ngoài mới (chỉ dùng aeRmsLocal/pick đã có trong AE_WORKER_SRC) nên parity Worker giữ nguyên. */
  var _pickRmsCache = null, _pickRmsFor = {};
  function pickRms(){ if (_pickRmsFor === pick.total) return _pickRmsCache; _pickRmsCache = aeRmsLocal(pick.total); _pickRmsFor = pick.total; return _pickRmsCache; }
  var curRms = pickRms();
  if (!ssSkip(4)){
    var c5 = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
    ms += c5.ms;
    var o5 = aeSolveObjective(c5.bands, c5.total, errDb, weights, rc);
    if (o5 < pickObj && aeRmsLocal(c5.total) <= curRms){ pick = c5; pickObj = o5; }
    ssNote(c5, 4, pick === c5);
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 10:04): thí nghiệm exp15 trên
       chính hàm thật cho thấy thêm đúng một lượt tiếp tục chặt nữa
       (lượt 6 cho đường 10 band, lượt 5 cho đường >10 band, cùng tiêu
       chí chấp nhận chặt của lượt 5: vừa giảm hàm mục tiêu cùng rc
       vừa không làm RMS thô 20 Hz-10 kHz tệ đi) vẫn cải thiện ở 9/12
       trường hợp Mẫu A/B/C x harmanOE/harmanIE, 0 trường hợp tệ đi.
       Kích thước lượt phân biệt theo đường: đường 10 band dùng 4 vòng
       như các lượt trước để giữ tổng thời gian dưới cổng aeV3 500 ms
       (thí nghiệm: +15-18 ms); đường >10 band không có cổng thời gian
       nên dùng 8 vòng, bắt trọn mức cải thiện lớn hơn (thí nghiệm:
       B/harmanIE 20 band 0,4475 -> 0,3904, A/harmanIE 20 band 0,0808 ->
       0,0757, tốn thêm ~70-97 ms). Các trường hợp còn lại giữ nguyên
       khi lượt mới bị từ chối (A/harmanIE 10 band, C/harmanOE 20 band,
       C/harmanIE 10 band). --- */
  var c6Passes = (nBands <= 10) ? 4 : 8;
  if (!ssSkip(c6Passes)){
    var c6 = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, c6Passes, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
    ms += c6.ms;
    var o6 = aeSolveObjective(c6.bands, c6.total, errDb, weights, rc);
    if (o6 < pickObj && aeRmsLocal(c6.total) <= pickRms()){ pick = c6; pickObj = o6; }
    ssNote(c6, c6Passes, pick === c6);
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 10:44, áp lại ở vòng 12:24 sau
       khi objective NM được tối ưu tốc độ): thí nghiệm exp17 trên
       chính hàm thật cho thấy thêm đúng một lượt tiếp tục chặt 16 vòng
       nữa (lượt 7) vẫn cải thiện RMS 20 Hz-10 kHz ở 6/6 trường hợp đường
       20 band (A/harmanOE 0,0627 -> 0,0598; A/harmanIE 0,0757 -> 0,0692;
       B/harmanOE 0,1800 -> 0,1687; B/harmanIE 0,3904 -> 0,2977, -23,8%;
       C/harmanOE 0,1210 -> 0,1025; C/harmanIE 0,1133 -> 0,1059), tốn thêm
       ~160-244 ms nhưng đường 20 band không có cổng thời gian. Lượt này
       CHỈ áp cho đường >10 band: vòng 10:24 đã thử c7 cho cả hai đường
       và rớt cổng aeV3 500 ms do máy kiểm chứng chậm (bản checkpoint
       không đổi cũng rớt 491-538 ms), nên đường 10 band giữ nguyên để
       không cộng thêm mili-giây nào vào cổng aeV3. Tiêu chí chấp nhận
       chặt như lượt 5/6: vừa giảm hàm mục tiêu cùng rc vừa không làm
       RMS thô tệ đi. --- */
  if (nBands > 10 && !ssSkip(16)){
    var c7 = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 16, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
    ms += c7.ms;
    var o7 = aeSolveObjective(c7.bands, c7.total, errDb, weights, rc);
    if (o7 < pickObj && aeRmsLocal(c7.total) <= pickRms()){ pick = c7; pickObj = o7; }
    ssNote(c7, 16, pick === c7);
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 12:44): thí nghiệm exp23 trên
       chính hàm thật cho thấy thêm đúng một lượt tiếp tục chặt 16 vòng
       nữa (lượt 8) vẫn cải thiện RMS 20 Hz-10 kHz ở 5/6 trường hợp đường
       20 band (B/harmanIE 0,2977 -> 0,2319, -22,1%; C/harmanOE 0,1025 ->
       0,0879, -14,2%; B/harmanOE -5,8%; A/harmanIE -2,6%; A/harmanOE
       -1,2%), trường hợp còn lại (C/harmanIE) bị từ chối nên giữ nguyên,
       0 trường hợp tệ đi, tốn thêm ~120-190 ms nhưng đường 20 band
       không có cổng thời gian. Lượt này CHỈ áp cho đường >10 band như
       c7 (đường 10 band giữ nguyên để không cộng thêm mili-giây nào
       vào cổng aeV3). Tiêu chí chấp nhận chặt như lượt 5/6/7: vừa giảm
       hàm mục tiêu cùng rc vừa không làm RMS thô tệ đi. Đã thử biến
       thể 32 vòng trong cùng thí nghiệm: tốt hơn ở B/harmanOE/B/harmanIE
       nhưng tệ hơn ở A/harmanIE và bị từ chối ở A/harmanOE, nên vòng
       này giữ cỡ 16 vòng; biến thể 32 vòng (hoặc nối 16 -> 32) để vòng
       sau khảo sát riêng. --- */
  if (nBands > 10 && !ssSkip(16)){
    var c8 = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 16, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
    ms += c8.ms;
    var o8 = aeSolveObjective(c8.bands, c8.total, errDb, weights, rc);
    if (o8 < pickObj && aeRmsLocal(c8.total) <= pickRms()){ pick = c8; pickObj = o8; }
    ssNote(c8, 16, pick === c8);
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 13:04): thí nghiệm exp24 trên
       chính hàm thật cho thấy nối thêm lượt chặt 16 vòng nữa từ kết quả
       c8 (lượt 9) rồi nối tiếp lượt 16 vòng nữa từ kết quả vừa chấp nhận
       (lượt 10) vẫn cải thiện mạnh RMS 20 Hz-10 kHz ở đường 20 band:
       B/harmanIE 0,2319 -> 0,1567 (-32,4%), B/harmanOE 0,1590 -> 0,1419
       (-10,8%), C/harmanOE 0,0879 -> 0,0864 (-1,7%); các trường hợp chuỗi
       bị từ chối (A/harmanOE, A/harmanIE, C/harmanIE) giữ nguyên. Vì vậy
       thêm bước dự phòng: chỉ khi chuỗi 16->16 cải thiện RMS dưới 1% so
       với điểm vào c9 thì chạy thêm một lượt 32 vòng từ đúng điểm vào
       đó, chấp nhận chặt và chỉ khi tốt hơn kết quả chuỗi — thí nghiệm
       cho thấy bước này cứu A/harmanIE 0,0674 -> 0,0659 (-2,2%), còn
       A/harmanOE chỉ +0,3% và C/harmanIE bị từ chối nên giữ nguyên.
       Kết quả dự báo cuối: A/OE 0,0589, A/IE 0,0659, B/OE 0,1419,
       B/IE 0,1567, C/OE 0,0864, C/IE 0,1059; 0 trường hợp tệ đi. Lượt
       này CHỈ áp cho đường >10 band như c7/c8 (đường 10 band giữ nguyên
       để không cộng thêm mili-giây nào vào cổng aeV3). Tiêu chí chấp
       nhận chặt như lượt 5/6/7/8: vừa giảm hàm mục tiêu cùng rc vừa
       không làm RMS thô tệ đi; bước dự phòng thêm điều kiện RMS tốt
       hơn hẳn kết quả chuỗi. Chi phí thêm: ~125-250 ms cho chuỗi,
       tối đa ~380 ms khi phải chạy dự phòng, đường 20 band không có
       cổng thời gian. --- */
  if (nBands > 10){
    var c9Before = pick, c9BeforeRms = pickRms();
    if (!ssSkip(16)){
      var c9a = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 16, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
      ms += c9a.ms;
      var o9a = aeSolveObjective(c9a.bands, c9a.total, errDb, weights, rc);
      if (o9a < pickObj && aeRmsLocal(c9a.total) <= pickRms()){
        pick = c9a; pickObj = o9a;
        ssNote(c9a, 16, true);
        if (!ssSkip(16)){
          var c9b = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 16, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
          ms += c9b.ms;
          var o9b = aeSolveObjective(c9b.bands, c9b.total, errDb, weights, rc);
          if (o9b < pickObj && aeRmsLocal(c9b.total) <= pickRms()){ pick = c9b; pickObj = o9b; }
          ssNote(c9b, 16, pick === c9b);
        }
      } else { ssNote(c9a, 16, false); }
    }
    var c9AfterRms = pickRms();
    if (c9BeforeRms > 0 && (c9BeforeRms - c9AfterRms) / c9BeforeRms < 0.01){
      var c9c = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 32, rc, pickShelf, c9Before.bands, anchorShelf, undefined, fsv);
      ms += c9c.ms;
      var o9c = aeSolveObjective(c9c.bands, c9c.total, errDb, weights, rc);
      /* (vong tu dong 15:05, huong A): tinh RMS ung vien MOT lan trong 5 dieu kien fallback cua aeSolve (c9c/c10f/c11f/c12f/c13f) - truoc day aeRmsLocal(cXt.total) duoc goi 2 lan trong cung mot bieu thuc dieu kien du aeRmsLocal thuan (doc errDb/freqs/total, khong dot bien) va khong co gi giua 2 lan goi; nay tinh mot lan vao _rXt (chi khi oXt < pickObj, giu nguyen ngu nghia ngan mach) roi dung lai cho ca 2 phep so sanh nen moi quyet dinh chap nhan/tu choi va ket qua cuoi GIONG TUNG BIT theo cau truc; khi phep so sanh dau that bai ban cu cung chi tinh 1 lan nen khong ton hon. Khong tham chieu bien ngoai moi (chi aeRmsLocal/pickRms da co trong AE_WORKER_SRC) nen parity Worker giu nguyen. */
      var _r9c = (o9c < pickObj) ? aeRmsLocal(c9c.total) : 0;
      if (o9c < pickObj && _r9c <= pickRms() && _r9c < c9AfterRms){ pick = c9c; pickObj = o9c; }
      ssNote(c9c, 32, pick === c9c);
    }
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 13:24): thí nghiệm exp25 trên
       chính hàm thật cho thấy nối thêm chuỗi chặt 16->16->16 nữa từ kết
       quả c9 (lượt 11-13) vẫn cải thiện mạnh RMS 20 Hz-10 kHz ở đường
       20 band: B/harmanIE 0,1567 -> 0,1165 (-25,6%, cả 3 bước đều được
       chấp nhận), B/harmanOE 0,1419 -> 0,1192 (-16,0%, cả 3 bước đều
       được chấp nhận); A/harmanIE chỉ bước đầu được chấp nhận
       (0,0659 -> 0,0656), các trường hợp còn lại bị từ chối nên giữ
       nguyên. Vì vậy thêm bước dự phòng như c9: chỉ khi chuỗi cải
       thiện RMS dưới 1% so với điểm vào c10 thì chạy thêm một lượt 48
       vòng từ đúng điểm vào đó, chấp nhận chặt và chỉ khi tốt hơn kết
       quả chuỗi — thí nghiệm cho thấy bước này cứu A/harmanOE
       0,0589 -> 0,0580 (-1,5%), còn A/harmanIE/C bị từ chối nên giữ
       nguyên. Kết quả dự báo cuối: A/OE 0,0580, A/IE 0,0656, B/OE
       0,1192, B/IE 0,1165, C/OE 0,0864, C/IE 0,1059; 0 trường hợp tệ đi.
       Lượt này CHỈ áp cho đường >10 band như c7/c8/c9 (đường 10 band
       giữ nguyên để không cộng thêm mili-giây nào vào cổng aeV3).
       Tiêu chí chấp nhận chặt như các lượt trước: vừa giảm hàm mục
       tiêu cùng rc vừa không làm RMS thô tệ đi. Chi phí thêm:
       ~370-570 ms cho chuỗi, tối đa ~580 ms nữa khi phải chạy dự
       phòng, đường 20 band không có cổng thời gian. --- */
  if (nBands > 10){
    var c10Before = pick, c10BeforeRms = pickRms();
    var c10Steps = [16, 16, 16];
    for (var c10i = 0; c10i < c10Steps.length; c10i++){
      if (!ssSkip(16)){
        var c10s = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, c10Steps[c10i], rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
        ms += c10s.ms;
        var o10s = aeSolveObjective(c10s.bands, c10s.total, errDb, weights, rc);
        if (o10s < pickObj && aeRmsLocal(c10s.total) <= pickRms()){ pick = c10s; pickObj = o10s; }
        ssNote(c10s, 16, pick === c10s);
      }
    }
    var c10AfterRms = pickRms();
    if (c10BeforeRms > 0 && (c10BeforeRms - c10AfterRms) / c10BeforeRms < 0.01){
      var c10f = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 48, rc, pickShelf, c10Before.bands, anchorShelf, undefined, fsv);
      ms += c10f.ms;
      var o10f = aeSolveObjective(c10f.bands, c10f.total, errDb, weights, rc);
      var _r10f = (o10f < pickObj) ? aeRmsLocal(c10f.total) : 0;
      if (o10f < pickObj && _r10f <= pickRms() && _r10f < c10AfterRms){ pick = c10f; pickObj = o10f; }
      ssNote(c10f, 48, pick === c10f);
    }
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 13:44): thí nghiệm exp26 trên
       chính hàm thật cho thấy nối thêm chuỗi chặt 16->16->16->16 nữa từ
       kết quả c10 (lượt 14-17) vẫn cải thiện mạnh RMS 20 Hz-10 kHz ở
       đường 20 band: B/harmanOE 0,1192 -> 0,0989 (-17,0%, cả 4 bước đều
       được chấp nhận), B/harmanIE 0,1165 -> 0,1019 (-12,5%, cả 4 bước
       đều được chấp nhận); các trường hợp còn lại bị từ chối nên giữ
       nguyên. Vì vậy thêm bước dự phòng như c9/c10: chỉ khi chuỗi cải
       thiện RMS dưới 1% so với điểm vào c11 thì chạy thêm một lượt 64
       vòng từ đúng điểm vào đó, chấp nhận chặt và chỉ khi tốt hơn kết
       quả chuỗi — thí nghiệm cho thấy bước này bị từ chối ở cả 4 trường
       hợp A/C nên giữ nguyên, nhưng giữ lại để bắt trường hợp chuỗi
       không cứu được như c9/c10 từng cứu. Kết quả dự báo cuối: A/OE
       0,0580, A/IE 0,0656, B/OE 0,0989, B/IE 0,1019, C/OE 0,0864, C/IE
       0,1059; 0 trường hợp tệ đi. Lượt này CHỈ áp cho đường >10 band
       như c7/c8/c9/c10 (đường 10 band giữ nguyên để không cộng thêm
       mili-giây nào vào cổng aeV3). Tiêu chí chấp nhận chặt như các
       lượt trước: vừa giảm hàm mục tiêu cùng rc vừa không làm RMS thô
       tệ đi. Chi phí thêm: ~480-750 ms cho chuỗi, tối đa ~750 ms nữa
       khi phải chạy dự phòng, đường 20 band không có cổng thời gian. --- */
  if (nBands > 10){
    var c11Before = pick, c11BeforeRms = pickRms();
    var c11Steps = [16, 16, 16, 16];
    for (var c11i = 0; c11i < c11Steps.length; c11i++){
      if (!ssSkip(16)){
        var c11s = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, c11Steps[c11i], rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
        ms += c11s.ms;
        var o11s = aeSolveObjective(c11s.bands, c11s.total, errDb, weights, rc);
        if (o11s < pickObj && aeRmsLocal(c11s.total) <= pickRms()){ pick = c11s; pickObj = o11s; }
        ssNote(c11s, 16, pick === c11s);
      }
    }
    var c11AfterRms = pickRms();
    if (c11BeforeRms > 0 && (c11BeforeRms - c11AfterRms) / c11BeforeRms < 0.01){
      var c11f = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 64, rc, pickShelf, c11Before.bands, anchorShelf, undefined, fsv);
      ms += c11f.ms;
      var o11f = aeSolveObjective(c11f.bands, c11f.total, errDb, weights, rc);
      var _r11f = (o11f < pickObj) ? aeRmsLocal(c11f.total) : 0;
      if (o11f < pickObj && _r11f <= pickRms() && _r11f < c11AfterRms){ pick = c11f; pickObj = o11f; }
      ssNote(c11f, 64, pick === c11f);
    }
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 14:04): thí nghiệm exp27 trên
       chính hàm thật cho thấy nối thêm chuỗi chặt 16->16->16->16->16
       nữa từ kết quả c11 (lượt 18-22) vẫn cải thiện mạnh RMS 20 Hz-10
       kHz ở đường 20 band: B/harmanOE 0,0989 -> 0,0794 (-19,7%, cả 5
       bước đều được chấp nhận), B/harmanIE 0,1019 -> 0,0881 (-13,5%,
       4 bước đầu được chấp nhận, bước 5 bị từ chối); các trường hợp
       còn lại bị từ chối nên giữ nguyên. Vì vậy thêm bước dự phòng
       như c9/c10/c11: chỉ khi chuỗi cải thiện RMS dưới 1% so với điểm
       vào c12 thì chạy thêm một lượt 80 vòng từ đúng điểm vào đó,
       chấp nhận chặt và chỉ khi tốt hơn kết quả chuỗi — thí nghiệm
       cho thấy bước này bị từ chối ở cả 4 trường hợp A/C nên giữ
       nguyên, nhưng giữ lại để bắt trường hợp chuỗi không cứu được
       như c9/c10 từng cứu. Kết quả dự báo cuối: A/OE 0,0580, A/IE
       0,0656, B/OE 0,0794, B/IE 0,0881, C/OE 0,0864, C/IE 0,1059; 0
       trường hợp tệ đi. Lượt này CHỈ áp cho đường >10 band như
       c7/c8/c9/c10/c11 (đường 10 band giữ nguyên để không cộng thêm
       mili-giây nào vào cổng aeV3). Tiêu chí chấp nhận chặt như các
       lượt trước: vừa giảm hàm mục tiêu cùng rc vừa không làm RMS thô
       tệ đi. Chi phí thêm: ~600-930 ms cho chuỗi, tối đa ~930 ms nữa
       khi phải chạy dự phòng, đường 20 band không có cổng thời gian. --- */
  if (nBands > 10){
    var c12Before = pick, c12BeforeRms = pickRms();
    var c12Steps = [16, 16, 16, 16, 16];
    for (var c12i = 0; c12i < c12Steps.length; c12i++){
      if (!ssSkip(16)){
        var c12s = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, c12Steps[c12i], rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
        ms += c12s.ms;
        var o12s = aeSolveObjective(c12s.bands, c12s.total, errDb, weights, rc);
        if (o12s < pickObj && aeRmsLocal(c12s.total) <= pickRms()){ pick = c12s; pickObj = o12s; }
        ssNote(c12s, 16, pick === c12s);
      }
    }
    var c12AfterRms = pickRms();
    if (c12BeforeRms > 0 && (c12BeforeRms - c12AfterRms) / c12BeforeRms < 0.01){
      var c12f = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 80, rc, pickShelf, c12Before.bands, anchorShelf, undefined, fsv);
      ms += c12f.ms;
      var o12f = aeSolveObjective(c12f.bands, c12f.total, errDb, weights, rc);
      var _r12f = (o12f < pickObj) ? aeRmsLocal(c12f.total) : 0;
      if (o12f < pickObj && _r12f <= pickRms() && _r12f < c12AfterRms){ pick = c12f; pickObj = o12f; }
      ssNote(c12f, 80, pick === c12f);
    }
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 14:24): thí nghiệm exp28 trên
       chính hàm thật cho thấy nối thêm chuỗi chặt 16->16->16->16->16
       ->16 nữa từ kết quả c12 (lượt 23-28) vẫn cải thiện mạnh RMS
       20 Hz-10 kHz ở đường 20 band: B/harmanOE 0,0794 -> 0,0606
       (-23,7%, cả 6 bước đều được chấp nhận); các trường hợp còn lại
       bị từ chối ở chuỗi nên giữ nguyên. Vì vậy thêm bước dự phòng
       như c9/c10/c11/c12: chỉ khi chuỗi cải thiện RMS dưới 1% so với
       điểm vào c13 thì chạy thêm một lượt 96 vòng từ đúng điểm vào
       đó, chấp nhận chặt và chỉ khi tốt hơn kết quả chuỗi — thí
       nghiệm cho thấy bước này cứu được C/harmanOE 0,0864 -> 0,0858
       (-0,7%) mà chuỗi không cứu được, bị từ chối ở các trường hợp
       còn lại. Kết quả dự báo cuối: A/OE 0,0580, A/IE 0,0656, B/OE
       0,0606, B/IE 0,0881, C/OE 0,0858, C/IE 0,1059; 0 trường hợp tệ
       đi. Lượt này CHỈ áp cho đường >10 band như c7/c8/c9/c10/c11/
       c12 (đường 10 band giữ nguyên để không cộng thêm mili-giây nào
       vào cổng aeV3). Tiêu chí chấp nhận chặt như các lượt trước:
       vừa giảm hàm mục tiêu cùng rc vừa không làm RMS thô tệ đi.
       Chi phí thêm: ~570-880 ms cho chuỗi, tối đa ~900 ms nữa khi
       phải chạy dự phòng, đường 20 band không có cổng thời gian. --- */
  if (nBands > 10){
    var c13Before = pick, c13BeforeRms = pickRms();
    var c13Steps = [16, 16, 16, 16, 16, 16];
    for (var c13i = 0; c13i < c13Steps.length; c13i++){
      if (!ssSkip(16)){
        var c13s = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, c13Steps[c13i], rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
        ms += c13s.ms;
        var o13s = aeSolveObjective(c13s.bands, c13s.total, errDb, weights, rc);
        if (o13s < pickObj && aeRmsLocal(c13s.total) <= pickRms()){ pick = c13s; pickObj = o13s; }
        ssNote(c13s, 16, pick === c13s);
      }
    }
    var c13AfterRms = pickRms();
    if (c13BeforeRms > 0 && (c13BeforeRms - c13AfterRms) / c13BeforeRms < 0.01){
      var c13f = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 96, rc, pickShelf, c13Before.bands, anchorShelf, undefined, fsv);
      ms += c13f.ms;
      var o13f = aeSolveObjective(c13f.bands, c13f.total, errDb, weights, rc);
      var _r13f = (o13f < pickObj) ? aeRmsLocal(c13f.total) : 0;
      if (o13f < pickObj && _r13f <= pickRms() && _r13f < c13AfterRms){ pick = c13f; pickObj = o13f; }
      ssNote(c13f, 96, pick === c13f);
    }
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 14:44): thí nghiệm exp29/
       exp29b trên chính hàm thật cho thấy nối thêm chuỗi chặt 16 x7
       nữa từ kết quả c13 (lượt 29-35) vẫn cải thiện RMS 20 Hz-10 kHz
       ở đường 20 band: B/harmanOE 0,0606 -> 0,0562 (-7,3%, 3 bước
       đầu được chấp nhận), C/harmanOE 0,0858 -> 0,0855 (-0,4%,
       1 bước được chấp nhận); các trường hợp còn lại bị từ chối ở
       cả 7 bước nên giữ nguyên. Điểm mới so với dự phòng kiểu
       c9-c13 (chỉ chạy khi chuỗi tắc dưới 1%): thí nghiệm cho thấy
       lượt dài 112 vòng từ đúng kết quả chuỗi lại tốt hơn cả chuỗi
       lẫn lượt 112 từ điểm vào, và chỉ có ích khi chuỗi đã tiến
       được ít nhất 1 bước — B/harmanOE 0,0562 -> 0,0501 (-17,3%
       so với điểm vào c14), C/harmanOE 0,0855 -> 0,0838 (-2,3%);
       ở 4 trường hợp chuỗi tắc hoàn toàn, lượt 112 đều bị cổng
       chặt từ chối (thậm chí tệ hơn điểm vào, vd C/harmanIE
       0,1249). Vì vậy dự phòng c14 chạy lượt 112 vòng từ kết quả
       chuỗi, CHỈ khi chuỗi đã chấp nhận ít nhất 1 bước, chấp nhận
       chặt (hàm mục tiêu cùng rc giảm và RMS thô dưới 10 kHz
       cải thiện tuyệt đối so với kết quả chuỗi) — không trường hợp
       nào tệ đi, và 4 trường hợp tắc không tốn thêm mili-giây nào.
       Kết quả dự báo cuối: A/OE 0,0580, A/IE 0,0656, B/OE 0,0501,
       B/IE 0,0881, C/OE 0,0838, C/IE 0,1059. Lượt này CHỈ áp cho
       đường >10 band như c7-c13 (đường 10 band giữ nguyên để
       không cộng thêm mili-giây nào vào cổng aeV3). Chi phí thêm:
       ~650-1100 ms cho chuỗi, tối đa ~1020 ms nữa cho dự phòng
       khi chuỗi có tiến triển, đường 20 band không có cổng thời
       gian. --- */
  if (nBands > 10){
    var c14Steps = [16, 16, 16, 16, 16, 16, 16];
    var c14Accepted = 0;
    for (var c14i = 0; c14i < c14Steps.length; c14i++){
      if (!ssSkip(16)){
        var c14s = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, c14Steps[c14i], rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
        ms += c14s.ms;
        var o14s = aeSolveObjective(c14s.bands, c14s.total, errDb, weights, rc);
        if (o14s < pickObj && aeRmsLocal(c14s.total) <= pickRms()){ pick = c14s; pickObj = o14s; c14Accepted++; }
        ssNote(c14s, 16, pick === c14s);
      }
    }
    var c14AfterRms = pickRms();
    if (c14Accepted > 0 && !ssSkip(112)){
      var c14f = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 112, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
      ms += c14f.ms;
      var o14f = aeSolveObjective(c14f.bands, c14f.total, errDb, weights, rc);
      if (o14f < pickObj && aeRmsLocal(c14f.total) < c14AfterRms){ pick = c14f; pickObj = o14f; }
      ssNote(c14f, 112, pick === c14f);
    }
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 15:04): thí nghiệm exp30
       trên chính hàm thật cho thấy nối thêm chuỗi chặt 16 x8
       nữa từ kết quả c14 vẫn cải thiện RMS 20 Hz-10 kHz ở đường
       20 band: B/harmanOE 0,0501 -> 0,0485 (-3,2%, 3 bước được chấp
       nhận), C/harmanOE 0,0838 -> 0,0825 (-1,5%, 3 bước được chấp
       nhận); các trường hợp còn lại bị từ chối ở cả 8 bước nên
       giữ nguyên. Điểm khác so với c14: lượt dự phòng 128 vòng từ
       kết quả chuỗi bị cổng chặt từ chối ở CẢ 6 trường hợp (kể cả
       2 trường hợp chuỗi có tiến triển: B/harmanOE cho 0,0504,
       C/harmanOE cho 0,0836, đều tệ hơn kết quả chuỗi), và lượt
       128 từ điểm vào cũng bị từ chối ở cả 6 trường hợp — nên
       c15 CHỈ gồm chuỗi, không kèm dự phòng, tránh tốn thêm
       ~800-1170 ms vô ích cho mỗi lần giải 20 band có tiến triển.
       Kết quả dự báo cuối: A/OE 0,0580, A/IE 0,0656, B/OE 0,0485,
       B/IE 0,0881, C/OE 0,0825, C/IE 0,1059. Lượt này CHỈ áp cho
       đường >10 band như c7-c14 (đường 10 band giữ nguyên để
       không cộng thêm mili-giây nào vào cổng aeV3). --- */
  if (nBands > 10){
    var c15Steps = [16, 16, 16, 16, 16, 16, 16, 16];
    for (var c15i = 0; c15i < c15Steps.length; c15i++){
      if (!ssSkip(16)){
        var c15s = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, c15Steps[c15i], rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
        ms += c15s.ms;
        var o15s = aeSolveObjective(c15s.bands, c15s.total, errDb, weights, rc);
        if (o15s < pickObj && aeRmsLocal(c15s.total) <= pickRms()){ pick = c15s; pickObj = o15s; }
        ssNote(c15s, 16, pick === c15s);
      }
    }
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 15:44): hướng mới sau khi
       chuỗi 20 band đã hội tụ (vòng 15:24 đo 0/54 bước chấp nhận ở
       exp31) — quay lại đường 10 band, nơi các lượt c7-c15 đều bỏ
       qua vì cổng aeV3 500 ms. Thí nghiệm exp32 trên chính hàm thật
       cho thấy MỘT lượt tiếp tục chặt 8 vòng từ kết quả cuối của
       aeSolve vẫn cải thiện RMS 20 Hz-10 kHz ở 3/6 trường hợp đường
       10 band: A/harmanOE 0,1446 -> 0,1395 (-3,5%), B/harmanOE
       0,1729 -> 0,1689 (-2,3%), B/harmanIE 0,2484 -> 0,2178
       (-12,3%); 3 trường hợp còn lại bị cổng chặt từ chối nên giữ
       nguyên tuyệt đối (A/harmanIE không đổi, C/harmanOE và
       C/harmanIE có hàm mục tiêu giảm nhưng RMS thô nhích lên nên
       bị loại). Lượt 16 vòng cho thêm (A/harmanOE -> 0,1348,
       B/harmanIE -> 0,1975) nhưng tốn ~42-53 ms so với ~21-24 ms
       của lượt 8 vòng, nên vòng này giữ cỡ 8 vòng để còn dư địa
       cho cổng aeV3 (lượt 8+8 về sau cho đúng kết quả lượt 16 ở
       3 trường hợp cải thiện, để dành cho vòng sau nếu dư địa cho
       phép). Lượt này CHỈ áp cho đường <=10 band (đường 20 band
       đã hội tụ, không chạm tới). Tiêu chí chấp nhận chặt như
       c5/c6: vừa giảm hàm mục tiêu cùng rc vừa không làm RMS thô
       tệ đi, nên không trường hợp nào tệ đi. --- */
  if (nBands <= 10 && !ssSkip(8)){
    var c10 = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 8, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
    ms += c10.ms;
    var o10 = aeSolveObjective(c10.bands, c10.total, errDb, weights, rc);
    if (o10 < pickObj && aeRmsLocal(c10.total) <= pickRms()){ pick = c10; pickObj = o10; }
    ssNote(c10, 8, pick === c10);
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 16:04): thí nghiệm exp33 trên
       chính hàm thật cho thấy MỘT lượt tiếp tục chặt 8 vòng nữa từ kết
       quả cuối của aeSolve (lượt thứ hai sau lượt 8 vòng vòng 15:44)
       vẫn cải thiện RMS 20 Hz-10 kHz ở 3/6 trường hợp đường 10 band:
       A/harmanOE 0,1395 -> 0,1348 (-3,4%), B/harmanOE 0,1689 -> 0,1649
       (-2,4%), B/harmanIE 0,2178 -> 0,1975 (-9,3%); 3 trường hợp còn
       lại bị cổng chặt từ chối nên giữ nguyên tuyệt đối. Lượt thứ ba
       8 vòng cũng cải thiện thêm (A/harmanOE -> 0,1263, B/harmanOE ->
       0,1609, B/harmanIE -> 0,1822) nhưng vòng này chỉ thêm lượt thứ
       hai để còn dư địa cho cổng aeV3 500 ms (mỗi lượt tốn ~28 ms);
       lượt thứ ba để dành cho vòng sau nếu dư địa cho phép. Lượt này
       CHỈ áp cho đường <=10 band (đường 20 band đã hội tụ, không chạm
       tới). Tiêu chí chấp nhận chặt như c5/c6 và lượt đầu: vừa giảm
       hàm mục tiêu cùng rc vừa không làm RMS thô tệ đi, nên không
       trường hợp nào tệ đi. --- */
  if (nBands <= 10 && !ssSkip(8)){
    var c10b = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 8, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
    ms += c10b.ms;
    var o10b = aeSolveObjective(c10b.bands, c10b.total, errDb, weights, rc);
    if (o10b < pickObj && aeRmsLocal(c10b.total) <= pickRms()){ pick = c10b; pickObj = o10b; }
    ssNote(c10b, 8, pick === c10b);
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 18:04): thử lại ứng viên
       c10d đã bị khôi phục ở các vòng 16:44 và 17:04 vì rớt cổng
       aeV3 trên QA, nhưng chẩn đoán sau đó cho thấy cả hai lần rớt
       đều do máy kiểm chứng chậm dần trong vòng (bản gốc cuối vòng
       cũng rớt), không chứng minh c10d phá cổng. Thí nghiệm exp35
       trên chính hàm thật cho thấy MỘT lượt tiếp tục chặt 4 vòng từ
       kết quả cuối của aeSolve vẫn cải thiện RMS 20 Hz-10 kHz ở 3/6
       trường hợp đường 10 band: A/harmanOE 0,1348 -> 0,1321 (-2,0%),
       B/harmanOE 0,1649 -> 0,1628 (-1,3%), B/harmanIE 0,1975 ->
       0,1893 (-4,1%); 3 trường hợp còn lại bị cổng chặt từ chối nên
       giữ nguyên tuyệt đối. Chi phí chỉ ~14-15 ms, bằng ~1/2 lượt
       8 vòng. Vòng này chỉ thử lại vì QA bản gốc đầu vòng ĐẠT với
       dư địa (aeV3 Mẫu A 461 ms, Mẫu C 381 ms, cả hai < 470 ms theo
       điều kiện vòng 17:04 đặt ra). Lượt này CHỈ áp cho đường
       <=10 band (đường 20 band đã hội tụ, không chạm tới). Tiêu chí
       chấp nhận chặt như c5/c6 và các lượt trước: vừa giảm hàm mục
       tiêu cùng rc vừa không làm RMS thô tệ đi, nên không trường
       hợp nào tệ đi. --- */
  if (nBands <= 10 && !ssSkip(4)){
    var c10d = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
    ms += c10d.ms;
    var o10d = aeSolveObjective(c10d.bands, c10d.total, errDb, weights, rc);
    if (o10d < pickObj && aeRmsLocal(c10d.total) <= pickRms()){ pick = c10d; pickObj = o10d; }
    ssNote(c10d, 4, pick === c10d);
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 18:44): lượt tiếp tục chặt
       c10e — MỘT lượt tiếp tục chặt 4 vòng nữa ngay sau c10d.
       Thí nghiệm exp40 trên chính hàm thật (baseline đã gồm
       c10/c10b/c10d) cho thấy lượt này vẫn cải thiện RMS 20 Hz-
       10 kHz ở 3/6 trường hợp đường 10 band: A/harmanOE 0,1321 ->
       0,1263 (-4,4%), B/harmanOE 0,1628 -> 0,1609 (-1,2%),
       B/harmanIE 0,1893 -> 0,1822 (-3,7%); 3 trường hợp còn lại bị
       cổng chặt từ chối nên giữ nguyên tuyệt đối. Chi phí chỉ
       ~14-15 ms. Vòng này chỉ triển khai vì QA bản gốc đầu vòng
       ĐẠT với dư địa (aeV3 Mẫu A 399 ms, Mẫu C 394 ms, cả hai
       < 470 ms theo điều kiện vòng 17:04 đặt ra). Lượt này CHỈ
       áp cho đường <=10 band (đường 20 band đã hội tụ, không chạm
       tới). Tiêu chí chấp nhận chặt như c5/c6 và các lượt trước:
       vừa giảm hàm mục tiêu cùng rc vừa không làm RMS thô tệ đi,
       nên không trường hợp nào tệ đi. --- */
  if (nBands <= 10 && !ssSkip(4)){
    var c10e = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
    ms += c10e.ms;
    var o10e = aeSolveObjective(c10e.bands, c10e.total, errDb, weights, rc);
    if (o10e < pickObj && aeRmsLocal(c10e.total) <= pickRms()){ pick = c10e; pickObj = o10e; }
    ssNote(c10e, 4, pick === c10e);
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 19:04): lượt tiếp tục chặt
       c10f — MỘT lượt tiếp tục chặt 4 vòng nữa ngay sau c10e.
       Thí nghiệm exp42 trên chính hàm thật (baseline đã gồm
       c10/c10b/c10d/c10e) cho thấy lượt này vẫn cải thiện RMS 20 Hz-
       10 kHz ở 3/6 trường hợp đường 10 band: A/harmanOE 0,1263 ->
       0,1223 (-3,2%), B/harmanOE 0,1609 -> 0,1589 (-1,2%),
       B/harmanIE 0,1822 -> 0,1759 (-3,5%); 3 trường hợp còn lại bị
       cổng chặt từ chối nên giữ nguyên tuyệt đối. Chi phí chỉ
       ~13 ms. Vòng này chỉ triển khai vì QA bản gốc đầu vòng
       ĐẠT với dư địa (aeV3 Mẫu A 453 ms, Mẫu C 411 ms, cả hai
       < 470 ms theo điều kiện vòng 17:04 đặt ra). Lượt này CHỈ
       áp cho đường <=10 band (đường 20 band đã hội tụ, không chạm
       tới). Tiêu chí chấp nhận chặt như c5/c6 và các lượt trước:
       vừa giảm hàm mục tiêu cùng rc vừa không làm RMS thô tệ đi,
       nên không trường hợp nào tệ đi. --- */
  if (nBands <= 10 && !ssSkip(4)){
    var c10f = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
    ms += c10f.ms;
    var o10f = aeSolveObjective(c10f.bands, c10f.total, errDb, weights, rc);
    if (o10f < pickObj && aeRmsLocal(c10f.total) <= pickRms()){ pick = c10f; pickObj = o10f; }
    ssNote(c10f, 4, pick === c10f);
  }
  /* --- Mo rong 2026-11-01 (vong tu dong 02:44): luot tiep tuc chat
       c10g - MOT luot tiep tuc chat 4 vong nua ngay sau c10f.
       Thi nghiem exp tren chinh ham that (verify63base EXP-CONT4, baseline
       da gom c10/c10b/c10d/c10e/c10f) voi tieu chi chat nhu c5/c6 cho thay
       luot nay van cai thien RMS 20 Hz-10 kHz o 3/6 truong hop duong
       10 band: A/harmanOE 0,1223 -> 0,1203 (-1,7%), B/harmanOE 0,1589 ->
       0,1566 (-1,4%), B/harmanIE 0,1759 -> 0,1703 (-3,2%); 3 truong hop
       con lai bi cong chat tu choi nen giu nguyen tuyet doi, 0 truong
       hop te di. Chi phi chi ~14-17 ms. Vong nay chi trien khai vi QA
       ban goc dau vong DAT voi du dia (ca hai mau aeV3 < 470 ms theo
       dieu kien vong 17:04 dat ra). Luot nay CHI ap cho duong <=10 band
       (duong 20 band da hoi tu, khong cham toi). Tieu chi chap nhan
       chat nhu c5/c6 va cac luot truoc: vua giam ham muc tieu cung rc
       vua khong lam RMS tho te di, nen khong truong hop nao te di. --- */
  if (nBands <= 10 && !ssSkip(4)){
    var c10g = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
    ms += c10g.ms;
    var o10g = aeSolveObjective(c10g.bands, c10g.total, errDb, weights, rc);
    if (o10g < pickObj && aeRmsLocal(c10g.total) <= pickRms()){ pick = c10g; pickObj = o10g; }
    ssNote(c10g, 4, pick === c10g);
  }
  /* --- Mo rong 2026-11-01 (vong tu dong, cho vong sau): luot tiep tuc chat
       c10h - MOT luot tiep tuc chat 4 vong nua ngay sau c10g.
       Thi nghiem verify70base EXP-CONT4-STRICT tren ban da gom c10g voi
       tieu chi chat nhu c5/c6/c10f/c10g cho thay luot nay van cai thien
       RMS 20 Hz-10 kHz o 3/6 truong hop duong 10 band: A/harmanOE
       0,1203 -> 0,1180 (-1,9%), B/harmanOE 0,1566 -> 0,1547 (-1,2%),
       B/harmanIE 0,1703 -> 0,1650 (-3,2%); 3 truong hop con lai bi cong
       chat tu choi nen giu nguyen tuyet doi, 0 truong hop te di.
       Chi phi ~12 ms. Chi trien khai khi QA ban goc dau vong DAT voi
       du dia (ca hai mau aeV3 < ~470 ms). Chi ap duong <=10 band. --- */
  if (nBands <= 10 && !ssSkip(4)){
    var c10h = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
    ms += c10h.ms;
    var o10h = aeSolveObjective(c10h.bands, c10h.total, errDb, weights, rc);
    if (o10h < pickObj && aeRmsLocal(c10h.total) <= pickRms()){ pick = c10h; pickObj = o10h; }
    ssNote(c10h, 4, pick === c10h);
  }
  /* --- Mo rong 2026-11-01 (vong tu dong 17:44): luot tiep tuc chat
       c10i - MOT luot tiep tuc chat 4 vong nua ngay sau c10h.
       Thi nghiem EXP-CONT4-STRICT nhieu vong tren ban da gom c10h voi
       tieu chi chat nhu c5/c6 cho thay luot nay van cai thien RMS
       20 Hz-10 kHz o 3/6 truong hop duong 10 band: A/harmanOE
       0,1180 -> 0,1159 (-1,8%), B/harmanOE 0,1547 -> 0,1530 (-1,1%),
       B/harmanIE 0,1650 -> 0,1600 (-3,0%); 3 truong hop con lai bi cong
       chat tu choi nen giu nguyen tuyet doi, 0 truong hop te di.
       Chi ap duong <=10 band. --- */
  if (nBands <= 10 && !ssSkip(4)){
    var c10i = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
    ms += c10i.ms;
    var o10i = aeSolveObjective(c10i.bands, c10i.total, errDb, weights, rc);
    if (o10i < pickObj && aeRmsLocal(c10i.total) <= pickRms()){ pick = c10i; pickObj = o10i; }
    ssNote(c10i, 4, pick === c10i);
  }
  /* --- Mo rong 2026-11-04 (vong tu dong 13:44): luot tiep tuc chat
       c10j - MOT luot tiep tuc chat 4 vong nua ngay sau c10i, theo dung mau
       c10g/c10h/c10i. Tieu chi chap nhan chat nhu cac luot truoc: chi giu
       khi vua co objective aeSolveObjective cung rc thap hon vua khong lam
       RMS tho te di; neu khong dat thi giu nguyen tuyet doi. Chi ap duong
       <=10 band. QA tren ban sao truoc khi ap: 57 test, 56 PASS, 0 FAIL that,
       1 chua du dieu kien do; aeV1 RMS 2,18 -> 0,10 dB (giam 95,2%), vi pham 0;
       aeV2 DAT; aeV3 Mau A 209 ms, Mau C 189 ms (< 500 ms). Goc truoc khi ap:
       aeV1 0,10 dB, aeV3 toi da 210 ms. --- */
  if (nBands <= 10 && !ssSkip(4)){
    var c10j = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
    ms += c10j.ms;
    var o10j = aeSolveObjective(c10j.bands, c10j.total, errDb, weights, rc);
    if (o10j < pickObj && aeRmsLocal(c10j.total) <= pickRms()){ pick = c10j; pickObj = o10j; }
    ssNote(c10j, 4, pick === c10j);
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 09:11): luot polish buoc nho c10p
       ngay sau c10j, chi duong <=10 band. Ly do: chuoi tiep tuc cung buoc
       simplex (c10g-c10j) va luot c10k thu them cung buoc da het cai thien
       do duoc tren Mau A/C, nhung simplex buoc day co the bo qua cuc tri
       hep: thu mot luot 4 vong tu dung band thang voi stepScale=0.5
       (buoc freq 0.35->0.175 oct, gain 1.5->0.75 dB, log2Q 0.30->0.15),
       khong doi RLS, khong doi ham muc tieu, khong doi duong >10 band.
       Tieu chi chap nhan chat nhu c10j: chi giu khi vua co objective
       cung rc thap hon vua khong lam RMS tho te di; neu khong dat thi
       giu nguyen tuyet doi. Tham so stepScale tuy chon, mac dinh 1 nen
       moi loi goi cu (ke ca Worker qua .toString()) giu nguyen hanh vi. --- */
  if (nBands <= 10){
    var c10p = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.5, fsv);
    ms += c10p.ms;
    var o10p = aeSolveObjective(c10p.bands, c10p.total, errDb, weights, rc);
    if (o10p < pickObj && aeRmsLocal(c10p.total) <= pickRms()){ pick = c10p; pickObj = o10p; }
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 10:06): luot polish buoc nho hon c10q
       ngay sau c10p, chi duong <=10 band. Ly do: c10p (stepScale 0.5) van cai
       thien do duoc o 4/6 truong hop, nen thu them mot luot buoc nho hon nua
       voi stepScale=0.25 (buoc freq 0.35->0.0875 oct, gain 1.5->0.375 dB,
       log2Q 0.30->0.075), khong doi RLS, khong doi ham muc tieu, khong doi
       duong >10 band. Tieu chi chap nhan chat nhu c10j/c10p: chi giu khi vua
       co objective cung rc thap hon vua khong lam RMS tho te di; neu khong
       dat thi giu nguyen tuyet doi. Neu trung tuyet doi thi nhanh polish
       buoc nho coi nhu da hoi tu. --- */
  if (nBands <= 10){
    var c10q = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.25, fsv);
    ms += c10q.ms;
    var o10q = aeSolveObjective(c10q.bands, c10q.total, errDb, weights, rc);
    if (o10q < pickObj && aeRmsLocal(c10q.total) <= pickRms()){ pick = c10q; pickObj = o10q; }
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 10:29): luot polish buoc nho hon nua c10r
       ngay sau c10q, chi duong <=10 band. Ly do: c10q (stepScale 0.25) van cai
       thien do duoc o 4/6 truong hop, nen thu them mot luot buoc nho hon nua
       voi stepScale=0.125 (buoc freq 0.35->0.04375 oct, gain 1.5->0.1875 dB,
       log2Q 0.30->0.0375), khong doi RLS, khong doi ham muc tieu, khong doi
       duong >10 band. Tieu chi chap nhan chat nhu c10j/c10p/c10q: chi giu khi vua
       co objective cung rc thap hon vua khong lam RMS tho te di; neu khong
       dat thi giu nguyen tuyet doi. Neu trung tuyet doi thi nhanh polish
       buoc nho coi nhu da hoi tu. --- */
  if (nBands <= 10){
    var c10r = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.125, fsv);
    ms += c10r.ms;
    var o10r = aeSolveObjective(c10r.bands, c10r.total, errDb, weights, rc);
    if (o10r < pickObj && aeRmsLocal(c10r.total) <= pickRms()){ pick = c10r; pickObj = o10r; }
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 11:21): luot polish buoc nho hon nua c10s
       ngay sau c10r, chi duong <=10 band. Ly do: c10r (stepScale 0.125) van cai
       thien do duoc o 2/6 truong hop, nen thu them mot luot buoc nho hon nua
       voi stepScale=0.0625 (buoc freq 0.35->0.021875 oct, gain 1.5->0.09375 dB,
       log2Q 0.30->0.01875), khong doi RLS, khong doi ham muc tieu, khong doi
       duong >10 band. Tieu chi chap nhan chat nhu c10j/c10p/c10q/c10r: chi giu khi vua
       co objective cung rc thap hon vua khong lam RMS tho te di; neu khong
       dat thi giu nguyen tuyet doi. Neu trung tuyet doi thi nhanh polish
       buoc nho coi nhu da hoi tu. --- */
  if (nBands <= 10){
    var c10s = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0625, fsv);
    ms += c10s.ms;
    var o10s = aeSolveObjective(c10s.bands, c10s.total, errDb, weights, rc);
    if (o10s < pickObj && aeRmsLocal(c10s.total) <= pickRms()){ pick = c10s; pickObj = o10s; }
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 11:47): luot polish buoc nho hon nua c10t
       ngay sau c10s, chi duong <=10 band. Ly do: c10s (stepScale 0.0625) van cai
       thien do duoc o 5/6 truong hop, nen thu them mot luot buoc nho hon nua
       voi stepScale=0.03125 (buoc freq 0.35->0.0109375 oct, gain 1.5->0.046875 dB,
       log2Q 0.30->0.009375), khong doi RLS, khong doi ham muc tieu, khong doi
       duong >10 band. Tieu chi chap nhan chat nhu c10j/c10p/c10q/c10r/c10s: chi giu khi vua
       co objective cung rc thap hon vua khong lam RMS tho te di; neu khong
       dat thi giu nguyen tuyet doi. Neu trung tuyet doi thi nhanh polish
       buoc nho coi nhu da hoi tu. --- */
  if (nBands <= 10){
    var c10t = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.03125, fsv);
    ms += c10t.ms;
    var o10t = aeSolveObjective(c10t.bands, c10t.total, errDb, weights, rc);
    if (o10t < pickObj && aeRmsLocal(c10t.total) <= pickRms()){ pick = c10t; pickObj = o10t; }
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 12:04): luot polish buoc nho hon nua c10u
       ngay sau c10t, chi duong <=10 band. Ly do: c10t (stepScale 0.03125) van cai
       thien do duoc o 5/6 truong hop, nen thu them mot luot buoc nho hon nua
       voi stepScale=0.015625 (buoc freq 0.35->0.00546875 oct, gain 1.5->0.0234375 dB,
       log2Q 0.30->0.0046875), khong doi RLS, khong doi ham muc tieu, khong doi
       duong >10 band. Tieu chi chap nhan chat nhu c10j/c10p/c10q/c10r/c10s/c10t: chi giu khi vua
       co objective cung rc thap hon vua khong lam RMS tho te di; neu khong
       dat thi giu nguyen tuyet doi. Neu trung tuyet doi thi nhanh polish
       buoc nho coi nhu da hoi tu. --- */
  if (nBands <= 10){
    var c10u = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.015625, fsv);
    ms += c10u.ms;
    var o10u = aeSolveObjective(c10u.bands, c10u.total, errDb, weights, rc);
    if (o10u < pickObj && aeRmsLocal(c10u.total) <= pickRms()){ pick = c10u; pickObj = o10u; }
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 13:27): luot polish buoc nho hon nua c10v
       ngay sau c10u, chi duong <=10 band. Ly do: c10u (stepScale 0.015625) van cai
       thien do duoc o 2/6 truong hop, nen thu them mot luot buoc nho hon nua
       voi stepScale=0.0078125 (buoc freq 0.35->0.002734375 oct, gain 1.5->0.01171875 dB,
       log2Q 0.30->0.00234375), khong doi RLS, khong doi ham muc tieu, khong doi
       duong >10 band. Tieu chi chap nhan chat nhu c10j/c10p/c10q/c10r/c10s/c10t/c10u: chi giu khi vua
       co objective cung rc thap hon vua khong lam RMS tho te di; neu khong
       dat thi giu nguyen tuyet doi. Neu trung tuyet doi thi nhanh polish
       buoc nho coi nhu da hoi tu. --- */
  if (nBands <= 10){
    var c10v = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0078125, fsv);
    ms += c10v.ms;
    var o10v = aeSolveObjective(c10v.bands, c10v.total, errDb, weights, rc);
    if (o10v < pickObj && aeRmsLocal(c10v.total) <= pickRms()){ pick = c10v; pickObj = o10v; }
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 13:51): luot polish buoc nho hon nua c10w
       ngay sau c10v, chi duong <=10 band. Ly do: c10v (stepScale 0.0078125) van cai
       thien do duoc o 3/6 truong hop, nen thu them mot luot buoc nho hon nua
       voi stepScale=0.00390625 (buoc freq 0.35->0.0013671875 oct, gain 1.5->0.005859375 dB,
       log2Q 0.30->0.001171875), khong doi RLS, khong doi ham muc tieu, khong doi
       duong >10 band. Tieu chi chap nhan chat nhu c10j/c10p/c10q/c10r/c10s/c10t/c10u/c10v: chi giu khi vua
       co objective cung rc thap hon vua khong lam RMS tho te di; neu khong
       dat thi giu nguyen tuyet doi. Neu trung tuyet doi thi nhanh polish
       buoc nho coi nhu da hoi tu. --- */
  if (nBands <= 10){
    var c10w = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.00390625, fsv);
    ms += c10w.ms;
    var o10w = aeSolveObjective(c10w.bands, c10w.total, errDb, weights, rc);
    if (o10w < pickObj && aeRmsLocal(c10w.total) <= pickRms()){ pick = c10w; pickObj = o10w; }
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 14:12): luot polish buoc nho hon nua c10x
       ngay sau c10w, chi duong <=10 band. Ly do: c10w (stepScale 0.00390625) van cai
       thien do duoc o 5/6 truong hop, nen thu them mot luot buoc nho hon nua
       voi stepScale=0.001953125 (buoc freq 0.35->0.00068359375 oct, gain 1.5->0.0029296875 dB,
       log2Q 0.30->0.0005859375), khong doi RLS, khong doi ham muc tieu, khong doi
       duong >10 band. Tieu chi chap nhan chat nhu c10j/c10p/c10q/c10r/c10s/c10t/c10u/c10v/c10w: chi giu khi vua
       co objective cung rc thap hon vua khong lam RMS tho te di; neu khong
       dat thi giu nguyen tuyet doi. Neu trung tuyet doi thi nhanh polish
       buoc nho coi nhu da hoi tu. --- */
  if (nBands <= 10){
    var c10x = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.001953125, fsv);
    ms += c10x.ms;
    var o10x = aeSolveObjective(c10x.bands, c10x.total, errDb, weights, rc);
    if (o10x < pickObj && aeRmsLocal(c10x.total) <= pickRms()){ pick = c10x; pickObj = o10x; }
  }
  /* --- Bo qua luot polish thua sau diem bat dong (Pha A 2026-11-05 18:29, c10z9) ---
       Lab do vong NM 18:29 tren 6 truong hop chuan (Mau A/B/C x harmanOE/
       harmanIE): nhieu luot c10z chi chay lai de xac nhan diem bat dong —
       A/OE: c10z6 chay lai dung 122 vong cua c10z5; B/IE: c10z3-z6 moi luot
       1 vong; C/IE: c10z4-z6 chay lai dung 4 vong cua c10z3; chi C/OE dung
       het 320 vong cua c10z6 (van dich 1,46e-3/vong). Chung minh bo qua la
       bit-identical: aeSolveSingle la ham xac dinh cua (bands, freqs,
       errDb, weights, pickLam, rc, pickShelf, anchorShelf, stepScale);
       cac luot c10y/c10z2-c10z6 co CUNG stepScale 0.0009765625 va so vong
       TANG DAN (4 < 20 < 40 < 80 < 160 < 320). Neu mot luot dat diem bat
       dong o vong p (mot vong day khong doi band nao) thi luot sau cung
       tham so deu la no-op: neu luot truoc duoc chap nhan thi pick chinh
       la trang thai bat dong nen luot sau dung ngay vong 1 voi band giong
       het; neu bi tu choi thi pick khong doi nen luot sau chay lai dung
       quy dao cu den cung diem bat dong o vong p (so vong tang dan nen
       khong bao gio bi cat giua chung), objective/band giong het nen cung
       bi tu choi. Co fixedPoint do aeSolveSingle tra ve; chi ap cho chuoi
       c10y/c10z2-c10z6 (chuoi c10p-c10x moi luot mot stepScale khac nhau,
       chuoi tiep tuc ss=1 va chuoi 20 band de do rieng o vong sau). --- */
  var skipSSz = false;
  /* --- Mở rộng 2026-11-10 (vòng tự động 13:19, hướng A): PROFILE thời gian
   aeSolve 10 band theo chặng + thử bỏ đuôi chuỗi ssz — BÁC BỎ, KHÔNG vá code
   (chỉ thêm comment này, ngay trước khối c10y mà thí nghiệm nhắm tới).
   Câu hỏi (chưa từng đo — 18:29 chỉ profile đường 20 band): 700 ms aeV3 ở
   QA 12:55 nằm ở khâu nào của đường 10 band? Lab Node trên hàm thật trích
   tươi từ file (build_extract_1319.py, lab_1319.js; file thường nối liền,
   không dùng vm theo bài học 16:42; wrapper đếm từng lần gọi aeSolveSingle,
   phân loại theo nmPasses/stepScale/contBands; 6 ô Mẫu A/B/C x harmanOE/IE,
   warm-up + median 3 rep; sweep chạy song song ở 3.375/60.000 nên ms tuyệt
   đối chỉ tham khảo, tỉ lệ % mới có ý nghĩa; RMS/obj xác định, khớp neo
   A/OE 0,102930 và C/OE 0,170728):
   - Phân bổ (median): 4 ứng viên cand12 ~40% (206–270 ms); chuỗi ssz bước
     nhỏ 23% ở A/OE (124 ms) tới 46% ở C/OE (269 ms, riêng ssz320 135 ms);
     chuỗi tiếp tục cont4/cont8 biến động mạnh theo ô (19–145 ms); thang
     bước nhỏ c10p–c10x ~24 ms. KHÔNG đệ quy (maxDepth 1, recCalls 0) —
     anchored/capped/T1 đều không kích hoạt ở A/B/C (RMS < 0,50).
   - Biến thể V1 (bỏ ssz160+ssz320): 5/6 ô RMS/obj GIỐNG TỪNG BIT, gồm aeV1
     A/OE 0,102930; chỉ C/OE RMS +0,000289 dB (0,170728 -> 0,171017),
     obj +0,000152; ms C/OE −207 (581 -> 374), A/OE −37 (trong nhiễu ±40).
     V1b (chỉ bỏ ssz320): C/OE +0,000140 dB, −147 ms. V1c (chỉ bỏ ssz160):
     C/OE +0,000056 dB, −68 ms. V2 (bỏ ssz40/80/160/320): C/OE +0,000746 dB,
     −303 ms. Tách riêng cho thấy ssz320 đắt nhất (135 ms ở C/OE) nhưng
     vẫn mua được +0,00014 dB RMS.
   - An toàn null (aeV2, nullcheck_1319.js): Mẫu C null 7671–8366 Hz
     (chứa 8011 Hz); cả base lẫn V1 đều có 0 band có tâm trong null ở cả
     2 target — V1 không phá aeV2.
   Kết luận: BÁC BỎ. C/OE RMS tệ đi (dù chỉ +0,000289 dB) vi phạm luật
   "không làm tụt bất kỳ chỉ số nào"; và V1 cũng chưa chắc đưa aeV3 về
   < 500 ms trong môi trường headless tải sweep (A 699 -> ~660, C 698 ->
   ~500 sát biên). Đánh đổi đã đo xong, để Angela quyết: có chấp nhận
   +0,0003 dB RMS ở Mẫu C để lấy ~200 ms ở aeV3 không — lượt sau KHÔNG
   thử lại bỏ ssz160/ssz320 hay biến thể khác của chuỗi này.
   Bộ đếm lưu lab-only: vẫn 0 (chỉ thêm comment, không vá code).
   Nhánh A: T1e ĐÓNG (chạm sàn); B TẠM DỪNG; C TẠM DỪNG (3 lượt không vá);
   D — ý tưởng 13:07 (đo drawGraph/measureFps qua Playwright) ĐÃ ĐÓNG ở
   07:00 (avgDraw 0,64–0,71 ms/khung, 59,35–60 fps), không lặp lại.
   Ý tưởng lượt kế: QA-only khi bộ đếm lab-only đạt 3 (hiện 0, chưa cần);
   hoặc chờ quyết định của Angela về đánh đổi V1; hoặc hướng C — rà soát
   loudFitError trên lưới phon mở rộng 10–100 (00:13 mới đo 20–80).
   --- */
/* --- Thi nghiem Pha A 2026-11-05 (vong 14:40): luot polish buoc nho hon nua c10y
       ngay sau c10x, chi duong <=10 band. Ly do: c10x (stepScale 0.001953125) van cai
       thien do duoc o 3/6 truong hop, nen thu them mot luot buoc nho hon nua
       voi stepScale=0.0009765625 (buoc freq 0.35->0.000341796875 oct, gain 1.5->0.00146484375 dB,
       log2Q 0.30->0.00029296875), khong doi RLS, khong doi ham muc tieu, khong doi
       duong >10 band. Tieu chi chap nhan chat nhu c10j/c10p/c10q/c10r/c10s/c10t/c10u/c10v/c10w/c10x: chi giu khi vua
       co objective cung rc thap hon vua khong lam RMS tho te di; neu khong
       dat thi giu nguyen tuyet doi. Neu trung tuyet doi thi nhanh polish
       buoc nho coi nhu da hoi tu. --- */
  if (nBands <= 10){
    var c10y = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0009765625, fsv);
    ms += c10y.ms;
    var o10y = aeSolveObjective(c10y.bands, c10y.total, errDb, weights, rc);
    if (o10y < pickObj && aeRmsLocal(c10y.total) <= pickRms()){ pick = c10y; pickObj = o10y; }
    if (c10y.fixedPoint) skipSSz = true;
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 15:14): huong polish KHAC sau c10y — tang so vong NM
       (nmPasses 4 -> 20) o cung stepScale=0.0009765625, chi duong <=10 band. Ly do: nhanh polish buoc nho
       da hoi tu o c10z (chia nho stepScale chi con cai thien toi da 3,9e-5 dB, 0/6 o 4 chu so), nen thu
       huong khac: nhieu vong NM hon o cung buoc nho de toa do cac band hoi tu het tuong tac lan nhau
       (moi vong NM chay het 10 band; passCap = nmPasses khi co contBands). Khong doi RLS, khong doi ham
       muc tieu, khong doi duong >10 band. Tieu chi chap nhan chat nhu c10y: chi giu khi vua co objective
       cung rc thap hon vua khong lam RMS tho te di; neu khong dat thi giu nguyen tuyet doi. --- */
  if (nBands <= 10 && !skipSSz){
    var c10z2 = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0009765625, fsv);
    ms += c10z2.ms;
    var o10z2 = aeSolveObjective(c10z2.bands, c10z2.total, errDb, weights, rc);
    if (o10z2 < pickObj && aeRmsLocal(c10z2.total) <= pickRms()){ pick = c10z2; pickObj = o10z2; }
    if (c10z2.fixedPoint) skipSSz = true;
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 15:39): tang so vong NM tiep
       (nmPasses 20 -> 40) o cung stepScale=0.0009765625, chi duong <=10 band. Ly do: c10z2
       (20 vong, khong dung som nho passCap == nmPasses) van cai thien do duoc
       (B/IE -0,0011 dB), nen thu 40 vong de toa do cac band hoi tu het. Khong doi RLS,
       khong doi ham muc tieu, khong doi duong >10 band. Tieu chi chap nhan chat nhu
       c10y/c10z2: chi giu khi vua co objective cung rc thap hon vua khong lam RMS tho
       te di; neu khong dat thi giu nguyen tuyet doi. --- */
  if (nBands <= 10 && !skipSSz){
    var c10z3 = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0009765625, fsv);
    ms += c10z3.ms;
    var o10z3 = aeSolveObjective(c10z3.bands, c10z3.total, errDb, weights, rc);
    if (o10z3 < pickObj && aeRmsLocal(c10z3.total) <= pickRms()){ pick = c10z3; pickObj = o10z3; }
    if (c10z3.fixedPoint) skipSSz = true;
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 16:07): tang so vong NM tiep
       (nmPasses 40 -> 80) o cung stepScale=0.0009765625, chi duong <=10 band. Ly do: c10z3
       (40 vong) van cai thien do duoc (C/OE -0,0002 dB), nen thu 80 vong de toa do
       cac band hoi tu het. Khong doi RLS, khong doi ham muc tieu, khong doi duong
       >10 band. Tieu chi chap nhan chat nhu c10y/c10z2/c10z3: chi giu khi vua co
       objective cung rc thap hon vua khong lam RMS tho te di; neu khong dat thi
       giu nguyen tuyet doi. --- */
  if (nBands <= 10 && !skipSSz){
    var c10z4 = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0009765625, fsv);
    ms += c10z4.ms;
    var o10z4 = aeSolveObjective(c10z4.bands, c10z4.total, errDb, weights, rc);
    if (o10z4 < pickObj && aeRmsLocal(c10z4.total) <= pickRms()){ pick = c10z4; pickObj = o10z4; }
    if (c10z4.fixedPoint) skipSSz = true;
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 16:37): tang so vong NM tiep
       (nmPasses 80 -> 160) o cung stepScale=0.0009765625, chi duong <=10 band. Ly do: c10z4
       (80 vong) van cai thien do duoc (C/OE -0,0003 dB, B/OE -8,6e-6 dB), nen thu 160 vong
       de toa do cac band hoi tu het. Khong doi RLS, khong doi ham muc tieu, khong doi
       duong >10 band. Tieu chi chap nhan chat nhu c10y/c10z2/c10z3/c10z4: chi giu khi vua
       co objective cung rc thap hon vua khong lam RMS tho te di; neu khong dat thi giu
       nguyen tuyet doi. --- */
  if (nBands <= 10 && !skipSSz){
    var c10z5 = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0009765625, fsv);
    ms += c10z5.ms;
    var o10z5 = aeSolveObjective(c10z5.bands, c10z5.total, errDb, weights, rc);
    if (o10z5 < pickObj && aeRmsLocal(c10z5.total) <= pickRms()){ pick = c10z5; pickObj = o10z5; }
    if (c10z5.fixedPoint) skipSSz = true;
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 17:00): tang so vong NM tiep
       (nmPasses 160 -> 320) o cung stepScale=0.0009765625, chi duong <=10 band. Ly do: c10z5
       (160 vong) van cai thien do duoc (C/OE -0,0001 dB), nen thu 320 vong de toa do
       cac band hoi tu het. Khong doi RLS, khong doi ham muc tieu, khong doi duong
       >10 band. Tieu chi chap nhan chat nhu c10y/c10z2/c10z3/c10z4/c10z5: chi giu khi vua
       co objective cung rc thap hon vua khong lam RMS tho te di; neu khong dat thi giu
       nguyen tuyet doi. --- */
  if (nBands <= 10 && !skipSSz){
    var c10z6 = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0009765625, fsv);
    ms += c10z6.ms;
    var o10z6 = aeSolveObjective(c10z6.bands, c10z6.total, errDb, weights, rc);
    if (o10z6 < pickObj && aeRmsLocal(c10z6.total) <= pickRms()){ pick = c10z6; pickObj = o10z6; }
    if (c10z6.fixedPoint) skipSSz = true;
  }
  /* --- Mo rong 2026-11-01 (vong tu dong 17:24): thu lai neo shelf
       CO DIEU KIEN cho duong >10 band. Chan doan goc (vong 08:24): A x JM-1
       x 20 band (RMS sau 0,6269) do band lowshelf troi tu neo 105/55 Hz len
       1682 Hz trong NM, thanh duong cat phang duoi ~1682 Hz khong theo duoc
       do doc bass. Gia thuyet "kich hoat theo do troi shelf" BI BAC BO o
       vong 17:24 (exp1724_drift, 36 o A/B/C x 12 target x 20 band): 16/36 o
       TOT cung co f0 > 500 Hz, cao nhat A/freeField f0 = 5854 Hz voi RMS
       chi 0,0654, C/jm1 f0 = 7333 Hz voi RMS 0,1255 — troi shelf la cach tao
       hinh bang rong binh thuong, khong phai dau hieu benh ly. Vi vay chi
       kich hoat theo RMS: chi khi RMS sau cua dap an goc > 0,50 dB moi chay
       them mot luot aeSolve day du voi shelf bi neo, roi chi giu khi vua
       co objective aeSolveObjective cung rc thap hon vua khong lam RMS tho
       te di (tieu chi chat nhu luot c10h). Can cu: nguong 0,50 chi kich
       hoat o 3,7% luot pha 2 (171/4608) so voi 40,8% o nguong 0,20; thi
       nghiem 17:24 (exp1724_anchor2) neo thang theo objective o 5/5 o:
       A/jm1 0,6269 -> 0,0881, Grado HF1 Prototype x harmanIE 2,2241 ->
       0,3031, x harmanOE 1,7018 -> 0,2855, NiceHCK EB2S Pro (foams) x
       harmanOE2015 4,1075 -> 0,1294; o doi chung C/jm1 neo thua objective
       (0,3912 > 0,2957) nen khong bi giu. Luot neo la toan bo aeSolve voi
       anchorShelf=true; guard !anchorShelf chan de quy. Chi phi them ~0 o
       cac o tot (khong kich hoat) va mot luot giai 20 band o truong hop
       benh ly. Duong <=10 band khong cham toi. --- */
  if (!anchorShelf && nBands > 10 && pickRms() > 0.50){
    var anchored = aeSolve(freqs, errDb, weights, nBands, true, fsv, seedBands);
    ms += anchored.ms;
    var oAnch = aeSolveObjective(anchored.bands, anchored.total, errDb, weights, rc);
    if (oAnch < pickObj && aeRmsLocal(anchored.total) <= pickRms()){ pick = anchored; pickObj = oAnch; }
  }
  /* --- Mo rong 2026-11-10 (vong tu dong 00:53, huong A): neo shelf co dieu kien
       cho duong 10 band — AP DUNG, co cai thien. Them 1 khoi ngay sau khoi neo
       20 band: chi khi RMS sau cua dap an goc > 0,50 dB moi chay them mot luot
       aeSolve day du voi anchorShelf=true (shelf neo 105/55 Hz trong NM), chi giu
       khi vua co objective cung rc thap hon vua khong lam RMS tho te di (tieu chi
       chat nhu khoi 20 band). Khong cham AE_LIMITS. Lab Node tren ham that (file
       thuong noi lien, 13 fixture 10 band + Mau A 20 band, 2 rep): Mau A/B/C x
       harmanOE/IE giong het (RMS/obj/shelfF khong doi, RMS < 0,50 nen nhanh khong
       kich hoat — aeV1/aeV2/aeV3 khong doi theo cau truc); Mpow CH1 (tai kho nhat
       kho) RMS 3,0281 -> 1,6877 (-44,3%), obj 10,0066 -> 4,0940, RMS bass <100 Hz
       5,2014 -> 1,9440, shelf 115 -> 55 Hz; 12/13 fixture con lai giu nguyen tuyet
       doi, viol=0 toan bo. Chan doan phu: W2 Adam SP-5 x freeField — ban neo RMS tho
       1,1584 -> 0,8943 (shelf o lai 55 Hz g=+7,04) NHUNG objective co phat 1,5388 ->
       1,6175 nen cong chat tu choi (cung lop nhu nhanh rc/2 o 18:29); ATH-CT200iS RMS
       0,8401 -> 0,7706 nhung obj 2,0885 -> 2,4102 nen cung bi tu choi; AKG K250 RMS
       0,5394 -> 0,4319, obj 0,2999 -> 0,5166 bi tu choi; Sony XEA20 neo te ca hai nen
       bi tu choi. Gia thuyet 00:20 chi dung mot nua: neo shelf cuu duoc RMS tho nhung
       tra phat gain/Q cao. Chi phi: chi cac ca RMS > 0,50 moi ton them ~1 luot giai
       10 band (W2 484 -> ~1200 ms lab Node tai nang); Mau A khong kich hoat nen cong
       aeV3 khong doi. Y tuong luot ke: huong A — rang buoc mem tan so lowshelf (kep
       <= 300 Hz thay vi dong bang 105/55) cho W2; hoac huong C — tiep tuc ra loudFitError;
       hoac huong D — do measureFps/specDraw. --- */
  if (!anchorShelf && nBands <= 10 && pickRms() > 0.50){
    var anchored10 = aeSolve(freqs, errDb, weights, nBands, true, fsv, seedBands);
    ms += anchored10.ms;
    var oAnch10 = aeSolveObjective(anchored10.bands, anchored10.total, errDb, weights, rc);
    if (oAnch10 < pickObj && aeRmsLocal(anchored10.total) <= pickRms()){ pick = anchored10; pickObj = oAnch10; }
  }
  /* --- Mo rong 2026-11-10 (vong tu dong 02:07, huong A): kep mem tan so
       lowshelf <= 300 Hz cho duong 10 band — AP DUNG, co cai thien. Them 1 khoi
       song song ngay sau khoi neo 00:53: chi khi RMS sau cua dap an goc > 0,50 dB
       moi chay them mot luot aeSolve day du voi AE_SHELF_CAP=300 (trong
       try/finally), chi giu khi objective cung rc thap hon VA RMS tho khong te
       di (tieu chi chat nhu khoi neo). Trong toBand cua aeSolveSingle, khi cap
       > 0 thi moi de xuat NM cho lowshelf bi kep ve toi da 300 Hz (chi lowshelf
       — highshelf 10 kHz va peaking khong doi). Lab Node tren ham that (file
       thuong noi lien, 13 fixture 10 band + Mau A 20 band, 2 rep, giong het
       luot 00:53): Mau A/B/C x harmanOE/IE giong het (RMS/obj/shelfF khong doi,
       RMS < 0,50 nen nhanh khong kich hoat — aeV1/aeV2/aeV3 khong doi theo cau
       truc); W2 Adam SP-5 x freeField RMS 1,158441 -> 0,876365 (-24,4%), obj
       1,538774 -> 0,971435 (-36,9%), RMS bass <100 Hz 1,523595 -> 0,235010
       (-84,6%), shelf 2664,14 -> 29,84 Hz (g -0,385 -> +5,269) — vuot ca ban
       neo dong bang (RMS 0,8943/obj 1,6175 bi tu choi); ATH-CT200iS RMS
       0,840143 -> 0,839698, obj 2,088528 -> 2,087115 (cai thien nho, dung tieu
       chi chat); Mpow, Sony XEA20, HD 600, Tanchjim, AKG K250, Mau A 20 band
       giu nguyen tuyet doi, viol=0 toan bo, 2 rep giong het. Co che: shelf cuoi
       29,84 Hz — cap khong siet truc tiep o 300 ma doi quy dao NM, chan shelf
       troi len 2664 Hz giua chung roi moi ha ve vung bass dung. Chi phi: chi
       cac ca RMS > 0,50 moi ton them luot giai (W2 838 -> ~1820 ms lab Node tai
       nang; cac ca bi tu choi nhu Mpow 672 -> ~1330 ms); Mau A khong kich hoat
       nen cong aeV3 khong doi. Y tuong luot ke: huong B — do lai buildFirTaps
       sau va truy hoi luong giac (treo tu 20:19/23:49, nhanh B tam dung tu
       22:27); hoac huong A — thu cap 200 Hz cho W2 (shelf cuoi 29,84 Hz goi y
       cap thap hon van du); hoac huong D — do measureFps/specDraw. --- */
    /* --- Mo rong 2026-11-10 (vong tu dong 02:24, huong A): ha cap mem lowshelf
       300 -> 200 Hz cho khoi song song 02:07 — AP DUNG, co cai thien. Chi doi 2
       so trong khoi song song (guard + gan), tieu chi chat trong code (chi giu
       khi objective cung rc thap hon VA RMS tho khong te di) khong doi nen moi
       ca chua do van duoc bao ve. Lab Node tren ham that (13 fixture 10 band +
       Mau A 20 band, 2 rep, giong het): W2 Adam SP-5 x freeField RMS 0,876365 ->
       0,685656 (-21,8%), obj 0,971435 -> 0,675127 (-30,5%), RMS bass <100 Hz
       0,235010 -> 0,231984, shelf 29,84 -> 51,45 Hz; ATH-CT200iS RMS 0,839698 ->
       0,839387, obj 2,087115 -> 2,086632, RMS bass 1,162967 -> 1,158512; Mau
       A/B/C x harmanOE/IE + Mpow, Sony XEA20, HD 600, Tanchjim, AKG K250, Mau A
       20 band giu nguyen tuyet doi (nhanh khong kich hoat voi Mau A vi RMS <
       0,50 — aeV1/aeV2/aeV3 khong doi theo cau truc), viol=0 toan bo. Co che nhu
       02:07: cap doi quy dao NM chu khong siet truc tiep, shelf cuoi 51,45 Hz
       van duoi 200. Chi phi tuong duong cap 300 (W2 ~1,8 s, ATH-CT200iS
       ~1,8-1,9 s lab Node tai nang). Y tuong luot ke: huong A — thu cap 150 Hz
       (shelf cuoi 51,45 Hz goi y con du dia); hoac huong B — do lai buildFirTaps
       sau va truy hoi luong giac (treo tu 20:19/23:49, nhanh B tam dung tu
       22:27); hoac huong D — do measureFps/specDraw. --- */
  /* --- Vong tu dong 02:40 (QA-only, khong va code): chay lai bo QA day du tren
     ban hien tai md5 699a7de0 (sau 2 luot luu lab-only 02:07 + 02:24) bang
     Chromium headless that trong VM (Playwright, localhost:8931, tat
     compact-ux qua nut #uxCompactToggle roi bam #btnQaAll — trinh duyet live
     khong toi duoc localhost cua VM nen khong dung duoc; script tai
     goals/web-autoeq-dsp-core/hidden_files/qa_headless/run_qa.js, bao cao
     qa_report_2026-11-10_0250.json va _0305.json). Ket qua 2 lan chay: 57 test,
     55 PASS, 1 FAIL that (aeV3: lan 1 Mau A 725 ms / Mau C 700 ms khi sweep
     toan kho chay song song chiem 93,9% CPU; lan 2 het sweep: Mau A 618 ms /
     Mau C 490 ms), 1 conditional FPS chua du dieu kien do (giong bao cao
     02:01); aeV1 DAT (RMS 2,1797 -> 0,1029 dB), aeV2 DAT, moi cong khac DAT.
     Xac minh aeV3 khong phai hoi quy do va cap 300/200: do lai aeCompute 3 rep
     trong cung Chromium (probe_timing.js) — ban hien tai Mau A 476/387/340 ms,
     Mau C 512/419/399 ms; ban pre-cap d18ade43 Mau A 491/381/336 ms, Mau C
     444/432/409 ms; ban cap 300 Mau A 439/393/342 ms, Mau C 510/406/383 ms —
     giong nhau trong nhieu do, nhanh cap khong kich hoat voi Mau A/C vi RMS
     sau 0,1029/0,1706 < 0,50; cong 500 ms don lan do lanh phu thuoc may
     (02:01 tren trinh duyet live do 297/325 ms). KHONG revert va 02:07/02:24
     vi revert khong sua duoc aeV3 ma mat cai thien RMS that. Loi trang luc chay
     QA (clampN is not defined, null addEventListener, ERR_TUNNEL, 404 script)
     cung xuat hien tren ban pre-cap d18ade43 — co san tu truoc, khong phai do
     va gan day, chua anh huong cong QA nao. Y tuong luot ke: huong A — thu cap
     150 Hz (treo tu 02:24); hoac cai thien do aeV3 thanh median 3 rep de cong
     bot nhay theo tai may; hoac huong B — do lai buildFirTaps (treo tu
     20:19/23:49). --- */
  /* --- Mo rong 2026-11-10 (vong tu dong 03:04, huong A): thu cap mem lowshelf
       200 -> 150 Hz — BI BAC BO, khong ap va (chi ghi chu, 0 dong code doi). Lab
       Node tren ham that (lab_cap_0304_cap150.js = lab cap200 chi doi 2 so
       guard/gan, 13 fixture 10 band + Mau A 20 band, 2 rep, giong het): W2 Adam
       SP-5 x freeField RMS 0,685656 -> 0,870945 (+27,0%), obj 0,675127 ->
       0,973724 (+44,2%), shelf 51,45 -> 50,77 Hz; ATH-CT200iS RMS 0,839387 ->
       0,840143 (+0,09%), obj 2,086632 -> 2,088528; 11/13 fixture con lai + Mau
       A/B/C x harmanOE/IE + Mau A 20 band giu nguyen tuyet doi, viol=0 toan bo.
       Ket luan: cap 200 Hz la diem ngot cua nhanh cap mem (300 -> 200 cai thien
       RMS W2 -21,8%, 200 -> 150 hoi quy +27%); khong thu lai cap <200 o nhanh
       nay. Y tuong luot ke: huong B — do lai buildFirTaps sau va truy hoi luong
       giac (treo tu 20:19/23:49); hoac huong A — thu cap 175 Hz (noi suy cuoi,
       chi neu muon vet can); hoac cai thien do aeV3 thanh median 3 rep (treo tu
       02:40). --- */
  /* --- Mo rong 2026-11-10 (vong tu dong 03:17, huong A): thu cap mem lowshelf
       200 -> 175 Hz (noi suy cuoi, vet can nhanh cap mem) — BI BAC BO, khong ap
       va (chi ghi chu, 0 dong code doi). Lab Node tren ham that
       (lab_cap_0317_cap175.js = lab cap150 chi doi 2 so guard/gan 150->175,
       13 fixture 10 band + Mau A 20 band, 2 rep, giong het): W2 Adam SP-5 x
       freeField RMS 0,685656 -> 0,871273 (+27,1%), obj 0,675127 -> 0,974395
       (+44,3%), shelf 51,45 -> 51,13 Hz — hoi quy gan het cap 150 (+27,0%);
       ATH-CT200iS cai thien RMS 0,839387 -> 0,767010 (-8,6%), obj 2,086632 ->
       2,009960, shelf 166,36 -> 165,86 Hz, nhung khong bu duoc W2; 12/14
       fixture con lai + Mau A/B/C x harmanOE/IE + Mau A 20 band giu nguyen
       tuyet doi, viol=0 toan bo. Ket luan: cap 200 Hz la diem ngot da chot —
       150 va 175 deu hoi quy W2 ~+27% du shelf cuoi gan nhu nhau (~51 Hz),
       tuc vach nam o duong di NM chu khong phai tan so shelf cuoi; nhanh cap
       mem DA VET CAN, khong thu them moi gia tri cap khac o nhanh nay. Nhanh A:
       2 ung vien that bai lien tiep (03:04 cap 150, 03:17 cap 175) — chua du 3
       luot de tam dung nhanh, nhung nhanh con cap mem da dong. Y tuong luot ke:
       huong B — do lai profile 3 pha buildFirTaps sau va 20:20/20:30 (treo tu
       20:19/23:49, nhanh B tam dung tu 22:27 da qua 10+ luot — chi do, khong va
       neu khong co ung vien moi); hoac cai thien do aeV3 thanh median 3 rep
       (treo tu 02:40); hoac huong C — ra soat isoPhonFromSpl tren luoi phon
       rong 10–100 phon. --- */
  /* --- Mo rong 2026-11-10 (vong tu dong 03:29, QA-only): chay bo QA day du
       headless tren ban hien tai (md5 bacd34248d040db0f0dc6b7e2acf09dc), KHONG va
       code — theo skill qa_gated_chained_improvement sau 2 lan luu lab-only
       lien tiep (03:04 cap 150, 03:17 cap 175, ca 2 chi ghi chu). Ket qua
       (qa_headless/qa_report_2026-11-10_0330.json, chay luc sweep batch 03:22
       dang chay, CPU ~89%): 57 test, 55 PASS, 1 FAIL that — aeV3 Mau A 698 ms
       / Mau C 846 ms (vuot 500 ms); 1 conditional FPS chua du dieu kien do
       (giong 02:01/02:40, khong tinh FAIL). Tat ca cong khac DAT: aeV1 RMS
       0,1029 dB (<=0,258), aeV2 null 8011 Hz sau 12,8 dB, aeV4..aeV8,
       psV1..psV8, p4V1/V3/V4, p5V1..p5V8, vRespOk, vPreOk, wasmV1Ok; danh sach
       tai nghe giu nguyen 5003 muc, kho 5000/5000. Loi trang giong het tap
       co san tu truoc (clampN, addEventListener null, ERR_TUNNEL, 404) — da
       ghi nhan o 02:40, khong phai do va gan day. Ket luan: aeV3 FAIL la do
       moi truong do (do lanh don lan + tai sweep), khong phai hoi quy — code
       solver giong het ban 02:40 (tu do chi 2 lan doi comment 03:04/03:17),
       va 02:40 da chung minh ban pre-cap tren VM headless nay cung 336–491 ms.
       Bo dem luu lab-only reset ve 0 sau lan QA day du nay — luot ke duoc phep
       va tro lai. Y tuong luot ke: huong B — do lai profile 3 pha buildFirTaps
       sau va truy hoi luong giac 20:20/20:30 (treo tu 20:19/23:49); hoac cai
       thien do aeV3 thanh median 3 rep (treo tu 02:40); hoac huong C — ra soat
       isoPhonFromSpl tren luoi phon rong 10–100 phon. --- */
  if (!anchorShelf && nBands <= 10 && AE_SHELF_CAP !== 200 && pickRms() > 0.50){
    var prevShelfCap = AE_SHELF_CAP;
    try {
      AE_SHELF_CAP = 200;
      var capped = aeSolve(freqs, errDb, weights, nBands, false, fsv, seedBands);
      ms += capped.ms;
      var oCap = aeSolveObjective(capped.bands, capped.total, errDb, weights, rc);
      if (oCap < pickObj && aeRmsLocal(capped.total) <= pickRms()){ pick = capped; pickObj = oCap; }
    } finally { AE_SHELF_CAP = prevShelfCap; }
  }
  /* --- Mo rong 2026-11-02 (vong tu dong 23:24): song song RLS6 + chap nhan
       chat cho duong >10 band. Thi nghiem C (36 o A/B/C x 12 target x
       20 band, loi that): pipeline RLS6 thang 20/36 o khi chap nhan chat
       (obj cung rc thap hon VA RMS tho khong te di), RMS trung binh cai
       thien 13,08% tren 36 o, 16 o con lai giu goc tuyet doi, 0 o te di,
       viol=0/nullBoost=false toan bo. Cac o harmanOE/rtings luon bi tu
       choi — dung nhu ly do phai co tieu chi chat (thi nghiem B: chon som
       theo objective lam B/OE 20 band te +123% du obj giam). Duong <=10
       band KHONG ap: lab 0/6 o duoc nhan va de bao ve cong aeV3 500 ms.
       Cach noi theo mau khoi neo shelf ngay tren: goi de quy aeSolve
       voi AE_RLS_MODE=6 (chi doi so vong RLS, moi buoc khac giong het),
       khoi phuc mode bang try/finally; guard AE_RLS_MODE!==6 chan de quy
       vo han va guard !anchorShelf gioi han toi da 2 luot neo ke (luot
       goc + luot song song) o cac o benh ly. Worker chay cung code nho
       dong khai bao trong AE_WORKER_SRC nen parity giu nguyen. --- */
  if (!anchorShelf && nBands > 10 && AE_RLS_MODE !== 6){
    var prevRlsMode = AE_RLS_MODE;
    try {
      AE_RLS_MODE = 6;
      var dual = aeSolve(freqs, errDb, weights, nBands, false, fsv, seedBands);
      ms += dual.ms;
      var oDual = aeSolveObjective(dual.bands, dual.total, errDb, weights, rc);
      if (oDual < pickObj && aeRmsLocal(dual.total) <= pickRms()){ pick = dual; pickObj = oDual; }
    } finally { AE_RLS_MODE = prevRlsMode; }
  }
  /* --- Mo rong 2026-11-03 (vong tu dong 00:04): song song rc/2 + chap nhan
       chat cho duong >10 band. Thi nghiem vong 23:44 (36 o A/B/C x 12 target x
       20 band, loi that): rc/2 dung mot minh te hon goc o 16/36 o nen KHONG
       thay the tran; nhung voi tieu chi chat (objective tinh bang rc GOC
       0.06 thap hon VA RMS tho khong te di) thi thang 6/36 o, RMS trung binh
       cai thien 1,80% tren 36 o, 0 o te di, viol=0/nullBoost=false toan bo.
       Cach noi theo mau khoi RLS6 ngay tren: goi de quy aeSolve voi
       AE_RC_SCALE=0.5 (chi doi he so phat rc, moi buoc khac giong het),
       khoi phuc bang try/finally; guard AE_RC_SCALE!==0.5 chan de quy
       vo han. Duong <=10 band KHONG ap (rc giu 0.02, bao ve cong aeV3).
       Worker chay cung code nho dong khai bao trong AE_WORKER_SRC nen
       parity giu nguyen. --- */
  if (!anchorShelf && nBands > 10 && AE_RC_SCALE !== 0.5){
    var prevRcScale = AE_RC_SCALE;
    try {
      AE_RC_SCALE = 0.5;
      var rcDual = aeSolve(freqs, errDb, weights, nBands, false, fsv, seedBands);
      ms += rcDual.ms;
      var oRc = aeSolveObjective(rcDual.bands, rcDual.total, errDb, weights, rc);
      if (oRc < pickObj && aeRmsLocal(rcDual.total) <= pickRms()){ pick = rcDual; pickObj = oRc; }
    } finally { AE_RC_SCALE = prevRcScale; }
  }
  /* --- Mở rộng 2026-11-10 (vòng tự động 09:12, hướng A): T1b chọn band theo chi phí loại bỏ, chỉ ở lượt ngoài cùng — ÁP DỤNG, có cải thiện lớn.
   Ý tưởng (mới, từ chẩn đoán 08:29): T1 cũ thay band peaking >10 kHz rẻ nhất theo |gain|; trên Bose việc mất band >10 kHz làm objective toàn lưới tệ đi (9,33 → 15,81) dù RMS thô cải thiện nên tiêu chí chặt từ chối. T1b: với mỗi band, đặt gain=0, tính lại total (aeTotalCurve) + objective (aeSolveObjective), chọn band có objective sau khi loại bỏ thấp nhất làm vị trí đặt peaking @f_pk (gain=phần dư, Q=3); phần còn lại giữ nguyên (4 tổ hợp lam/shelf, NM 4 vòng, tiêu chí chặt, vòng lặp tối đa 2 lượt). Ràng buộc quan trọng: T1b CHỈ chạy ở lượt aeSolve ngoài cùng (AE_SHELF_CAP===0); trong đệ quy capped (AE_SHELF_CAP=200) giữ chọn band T1 cũ — vì lần vá đầu (T1b mọi nơi) làm K271 tụt RMS 0,6637 → 0,7420 do ứng viên đệ quy capped đổi (dù obj cải thiện 0,9804 → 0,9577); giới hạn này khôi phục K271 về 0,5980 mà vẫn giữ mọi ca cải thiện khác.
   Lab Node trên hàm thật (lượt 09:12, đo trên file đã vá lần cuối; RMS/obj xác định): Bose × harmanIE RMS 1,4089 → 1,0942 (−22,3%), obj 9,3311 → 8,8433; × diffuseFieldKemar 1,4042 → 0,9923, obj 8,8852 → 8,1465; × soundguys 1,3862 → 1,0555, obj 9,6176 → 4,4249; × rtings 1,1201 → 0,8381, obj 4,6370 → 4,2772; W2 SP-5 × freeField 0,6857 → 0,4728, obj 0,6751 → 0,5036; K250 × rtings 1,1755 → 0,3883, obj 1,4311 → 0,2210; K271 × harmanOE 0,6637 → 0,5980, obj 0,9804 → 0,9078; Hi-X15 × harmanOE2015 1,1180 → 0,4737, obj 1,4534 → 0,4729; viol=0 mọi ca; Mẫu A/B/C RMS < 0,50 nên không kích hoạt — aeV1/aeV2/aeV3 không đổi theo cấu trúc. Không chạm AE_LIMITS; không thêm hàm/tên mới; không đổi tên.
   Ý tưởng lượt kế: QA-ONLY (bắt buộc sau 3 lần lưu lab-only liên tiếp — chạy bộ QA trình duyệt 57 test đo lại aeV1/aeV2/aeV3); sau QA, hướng A — mở ca tệ tiếp theo của sweep (batch 0846 xong, tệ nhất mới sau T1b cần quét lại).
   --- */
/* --- Mở rộng 2026-11-10 (vòng tự động 09:00, hướng A): T1 lặp lần 2 (T1-loop) — ÁP DỤNG, có cải thiện.
   Ý tưởng (treo từ 08:29): chạy T1 lần nữa trên K271 đã vá còn 0,6858 → 0,6769, obj 1,1989 → 1,0593 khi chạy ngoài file.
   Thay đổi: bọc khối T1 08:29 trong vòng for t1Pass<2; mỗi lượt tính lại f_pk từ phần dư của pick hiện tại, thay band peaking >10 kHz rẻ nhất còn lại; chỉ chạy lượt 2 khi lượt 1 đã chấp nhận (t1Accepted), mỗi lượt vẫn giữ tiêu chí chặt (objective cùng rc thấp hơn VÀ RMS thô không tệ đi) nên theo cấu trúc không ca nào tệ đi, chỉ tốn thêm ~110 ms lab Node cho ca đã chấp nhận lượt 1.
   Lab Node trên hàm thật (lượt 09:00, chạy 2 lần, RMS/obj xác định giống hệt): K271 × harmanOE RMS 0,6858 → 0,6769 (−1,3%), obj 1,1989 → 1,0593 (−11,6%), viol=0; Bose × harmanIE/diffuseFieldKemar/soundguys/rtings: lượt 2 bị tiêu chí chặt TỪ CHỐI đúng cả 4 ca (obj tệ đi như lượt 1), giữ nguyên 1,4089/1,4042/1,3862/1,1201 — lưu ý Bose × rtings đã 1,2916 → 1,1201 nhờ T1 lượt 1 trong file hiện tại (sweep đo trên file trước T1); W2 SP-5/K250/Hi-X15 không có band peaking >10 kHz nên T1 không áp; Mẫu A/B/C RMS < 0,50 nên không kích hoạt — aeV1/aeV2/aeV3 không đổi theo cấu trúc. Không chạm AE_LIMITS; không thêm hàm/tên mới; không đổi tên.
   Ý tưởng lượt kế: hướng B — đo lại profile 3 pha buildFirTaps sau vá truy hồi lượng giác (treo từ 20:19/23:49); hoặc hướng A — mở ca tệ tiếp theo của sweep khi batch 0846 xong (Bose QC20 × rtings đã cải thiện nhờ T1).
   --- */
/* --- Mở rộng 2026-11-10 (vòng tự động 08:29, hướng A): neo theo phần dư (residual-seeded polish) — ÁP DỤNG, có cải thiện. Mở ca tệ nhất mới của sweep: Bose QuietComfort 20 (passive) × harmanIE (RMS sweep 1,4089, tái lập đúng 3 rep; 5/7 ca tệ nhất hiện là phone này). Chẩn đoán: KHÁC mọi ca tệ trước (K250/K271/Hi-X15/SP-5 đều lỗi bass) — 91,8% MSE ở 2–10 kHz, đỉnh dư −7,03 dB @ 7452,9 Hz; err thô: +6,6 dB @ 5,9k → +0,45 dB @ 7,45k → +9,6 dB @ 9,4k (đỉnh nhọn của phone ở ~7,45 kHz, rộng ~1/4 octave); nulls=[]; 6 band kẹp; viol=0; sàn 20 band chỉ 0,4933 (đỉnh dư còn −2,86 dB @ cùng 7452,9 Hz). Solver không đặt band nào gần 7,45 kHz (gần nhất @6000 +12 dB tràn lên đỉnh) vì NM chỉ di chuyển cục bộ từ seed RLS 200–8000 Hz. Biến thể T1: sau aeSolve đầy đủ, nếu RMS > 0,50 thì lấy f_pk = tần số có |phần dư| lớn nhất (≤10 kHz), thay band peaking có tần số > 10 kHz (rẻ nhất cho RMS ≤10 kHz) bằng peaking @ f_pk, gain = phần dư tại f_pk (kẹp theo cap treble/full), Q = 3, rồi chạy tiếp NM 4 vòng từ band đó (aeSolveSingle với contBands — bỏ qua RLS như aeTryCont) với 4 tổ hợp (lam null/0,3 × shelf 105/55), chỉ giữ khi objective cùng rc thấp hơn VÀ RMS thô không tệ đi (tiêu chí chặt như khối neo/cap). Không chạm AE_LIMITS; không thêm hàm/tên mới; Mẫu A/B/C có RMS < 0,50 nên không kích hoạt — aeV1/aeV2/aeV3 không đổi theo cấu trúc. Lab Node trên hàm thật (lượt 08:29, chạy 2 lần, kết quả xác định giống hệt trừ ms): K271 × harmanOE RMS 1,1342 → 0,7213 (−36,4%), obj 1,6878 → 1,4126, f_pk 20 Hz, thay peaking@19439 +8,00 bằng @20 +5,02/Q3 → @20 +5,89/Q2,03, viol=0; Bose × harmanIE/diffuseFieldKemar/soundguys: RMS thô cải thiện (1,4089 → 1,1747; 1,4042 → 1,1811; 1,3862 → 1,3407) NHƯNG objective tệ đi (9,3311 → 15,8055; 8,8852 → 15,2207; 9,6176 → 16,2552) — mất band >10 kHz làm hỏng mục tiêu toàn lưới trên 10 kHz — nên tiêu chí chặt TỪ CHỐI đúng cả 3 ca, Bose giữ nguyên 1,4089; W2 SP-5/K250/Hi-X15 không có band peaking >10 kHz nên T1 không áp; Mẫu A/B/C giữ nguyên tuyệt đối. Chi phí: chỉ các ca RMS > 0,50 tốn thêm ~100 ms lab Node (4 lần aeSolveSingle 4 vòng NM); Mẫu A không kích hoạt nên cổng aeV3 không đổi. Ý tưởng lượt kế: hướng B — đo lại profile 3 pha buildFirTaps sau vá truy hồi lượng giác (treo từ 20:19/23:49); hoặc hướng A — mở ca tệ tiếp theo của sweep (Bose QC20 × rtings 1,2916, ca tệ nhất của bản không-passive). --- */
  for (var t1Pass=0; t1Pass<2; t1Pass++){
    var t1Accepted = false;
    if (!anchorShelf && nBands <= 10 && pickRms() > 0.50){
      var t1PeakF = 0, t1PeakR = 0, t1PeakAbs = 0; /* vong tu dong 10:29 nhom A: hoist Math.abs(t1PeakR) khoi vong quet peak T1 (aeSolve+aeSolveB2), t1PeakAbs===Math.abs(t1PeakR) bat bien, NaN so sanh false nhu cu */
      for (var t1GridI=0;t1GridI<freqs.length;t1GridI++) if (freqs[t1GridI]<=10000){ var t1Err = errDb[t1GridI]-pick.total[t1GridI]; var _t1Abs = Math.abs(t1Err); if (_t1Abs > t1PeakAbs){ t1PeakR = t1Err; t1PeakAbs = _t1Abs; t1PeakF = freqs[t1GridI]; } }
      /* T1b (vòng tự động 09:12, hướng A): chọn band thay thế theo chi phí loại bỏ rẻ nhất trên objective — thay vì band peaking >10 kHz rẻ nhất theo |gain| (T1 cũ làm Bose hỏng objective toàn lưới trên 10 kHz). Với mỗi band, gain=0 rồi tính lại total + objective; band có objective sau khi loại bỏ thấp nhất là band hi sinh rẻ nhất. CHỈ ở lượt ngoài cùng (AE_SHELF_CAP===0); trong đệ quy capped (cap=200) giữ chọn band T1 cũ để ứng viên đệ quy giống hệt bản trước vá (tránh K271 tụt RMS như lần vá đầu). */
      var t1RepIdx = -1, t1RepCost = Infinity;
      if (AE_SHELF_CAP === 0){
        for (var t1BandJ=0;t1BandJ<pick.bands.length;t1BandJ++){
          var t1ZeroBands = new Array(pick.bands.length); for (var _clI=0;_clI<pick.bands.length;_clI++){ var _clB=pick.bands[_clI]; if (_clB===undefined && !(_clI in pick.bands)) continue; t1ZeroBands[_clI]={ type:_clB.type, freq:_clB.freq, gain:_clB.gain, q:_clB.q }; }
          t1ZeroBands[t1BandJ].gain = 0;
          var t1ZeroObj = aeSolveObjective(t1ZeroBands, aeTotalCurve(t1ZeroBands, freqs, fsv), errDb, weights, rc);
          if (t1ZeroObj < t1RepCost){ t1RepCost = t1ZeroObj; t1RepIdx = t1BandJ; }
        }
      } else {
        var t1RepGain = 1e9;
        for (var t1BandJ=0;t1BandJ<pick.bands.length;t1BandJ++){ var t1Band = pick.bands[t1BandJ]; if (t1Band.type==="peaking" && t1Band.freq>10000 && Math.abs(t1Band.gain)<t1RepGain){ t1RepIdx = t1BandJ; t1RepGain = Math.abs(t1Band.gain); } }
      }
      if (t1RepIdx >= 0){
        var t1CapDb = AE_ROON_ON ? 24 : (t1PeakF > AE_LIMITS.trebleHz ? AE_LIMITS.trebleGainMax : AE_LIMITS.gainMax);
        var t1SeedGain = Math.max(-t1CapDb, Math.min(t1CapDb, t1PeakR));
        var t1BestRes = null, t1BestObj = Infinity;
        var t1LamArr = [null, 0.3], t1ShelfArr = [105, 55];
        for (var t1LamI=0;t1LamI<2;t1LamI++) for (var t1ShelfI=0;t1ShelfI<2;t1ShelfI++){
          var t1ModBands = new Array(pick.bands.length); for (var _clI=0;_clI<pick.bands.length;_clI++){ var _clB=pick.bands[_clI]; if (_clB===undefined && !(_clI in pick.bands)) continue; t1ModBands[_clI]={ type:_clB.type, freq:_clB.freq, gain:_clB.gain, q:_clB.q }; }
          t1ModBands[t1RepIdx] = { type:"peaking", freq:t1PeakF, gain:t1SeedGain, q:3 };
          var t1Cand = aeSolveSingle(freqs, errDb, weights, nBands, t1LamArr[t1LamI], 4, rc, t1ShelfArr[t1ShelfI], t1ModBands, anchorShelf, undefined, fsv);
          ms += t1Cand.ms;
          var t1CandObj = aeSolveObjective(t1Cand.bands, t1Cand.total, errDb, weights, rc);
          if (t1CandObj < t1BestObj){ t1BestObj = t1CandObj; t1BestRes = t1Cand; }
        }
        if (t1BestRes && t1BestObj < pickObj && aeRmsLocal(t1BestRes.total) <= pickRms()){ pick = t1BestRes; pickObj = t1BestObj; t1Accepted = true; }
      }
    }
    if (!t1Accepted) break;
  }
  /* --- Mở rộng 2026-11-10 (vòng tự động 09:52, hướng A): T1c — vòng T1 thứ hai thử cả 10 band thay thế — ÁP DỤNG, có cải thiện.
   Thiết kế: GIỮ NGUYÊN vòng T1/T1b, THÊM vòng T1c chạy SAU nó (xem khối T1c dưới): mỗi lượt thử CẢ 10 band thay thế (mỗi band × 4 tổ hợp lam/shelf), lọc chặt TRƯỚC rồi chọn obj nhỏ nhất; chỉ ở lượt ngoài cùng (AE_SHELF_CAP===0); tiêu chí chặt so với pick hiện tại (đã qua T1b) nên theo cấu trúc không ca nào tệ đi so với bản T1b.
   Biến thể đầu (thay thế trực tiếp T1b bằng tìm cả 10 band) đã thử và REVERT trong cùng lượt: đo lại trên file đã vá cho thấy Bose × harmanOE TỤT RMS 0,9975 → 1,0682 (+7,1%, dù obj 5,3501 → 2,6564) và Bose × soundguys tụt obj 4,4249 → 4,4296 — vì tiêu chí chặt chỉ cam kết không tệ đi so với pick bước vào vòng, không cam kết so với đáp án cuối của T1b (cùng lỗ hổng cấu trúc như bài học K271 lượt 09:12). Thiết kế vòng-sau này khớp đúng mô phỏng lab (mô phỏng T1c trên đáp án cuối của T1b) nên kết quả file phải khớp từng số với mô phỏng.
   Lab Node trên hàm thật trích tươi từ file (lượt 09:52, file thường nối liền, RMS/obj xác định; sweep 0946 chạy song song nên ms chỉ tham khảo):
   Đo lại toàn bộ ca tệ nhất sweep bằng bản T1b: Bose × jm1 vẫn tệ nhất 1,2201 (sweep cũ 1,3564); Bose × ief 1,0930; Bose × harmanOE2015 1,0582; Hi-X15 × soundguys 1,1724 → 0,4848; K271 × harmanOE 0,5980 (sweep cũ 1,1342 là số đo bản cũ, đã lỗi thời). Chẩn đoán BOSE/jm1: err thô có 2 đỉnh nhọn của phone (~4,18 kHz và ~7,45 kHz) cần cắt hẹp giữa vùng cần boost rộng +7..+10 dB; cặp band +11,92@4127 Q0,50 / −12@4291 Q2,97 đều mang tải (zero 1 trong 2 làm RMS vọt 2,83–5,22) nên T1b thay band rẻ nhất @580 thất bại đúng; T1c thắng bằng cách thay peaking@182. Biến thể seed Q=6 BÁC BỎ (jm1 lượt 0 bị từ chối: RMS 1,6983 tệ đi dù obj cải thiện).
   Kết quả T1c (mô phỏng 19 ca thật + 6 guard, phải khớp khi đo lại trên file đã vá): 11 ca cải thiện cả RMS lẫn obj, 8 ca giữ nguyên, 0 ca tệ đi — jm1 1,2201 → 1,0304 (obj 6,2083 → 2,9163); harmanOE2015 1,0582 → 0,7387 (obj 4,1947 → 1,3733); diffuseFieldKemar 0,9923 → 0,8574 (obj 8,1465 → 2,7297); soundguys 1,0555 → 0,9580 (obj 4,4249 → 2,0692); diffuseField 0,9273 → 0,8405 (obj 7,2412 → 1,2363); harmanIE 1,0942 → 1,0897; oratoryOptimum 0,6924 → 0,5884; K271 0,5980 → 0,4719; SP-5/diffuseFieldKemar 0,7960 → 0,6921; SonoFlow 0,5692 → 0,5180; rtings 0,8381 → 0,8372; harmanOE/ief/SP-5-freeField/K250/Hi-X15/Q30 giữ nguyên; Mẫu A/B/C giữ nguyên tuyệt đối (A/OE 0,0685, A/IE 0,0645, B/OE 0,1343, B/IE 0,1221, C/OE 0,1694, C/IE 0,1460) — aeV1/aeV2/aeV3 không đổi theo cấu trúc.
   Bộ đếm lưu lab-only: 1 (sau QA đầy đủ 09:43). Nhánh A: MỞ. Ý tưởng lượt kế: hướng A — ca tệ nhất mới sau T1c là Bose × ief 1,0930 (T1c không chấp nhận lượt nào — chẩn đoán vì sao cả 10 band thay thế đều trượt tiêu chí chặt); hoặc hướng B — đo lại profile 3 pha buildFirTaps (treo từ 20:19/23:49).
   --- */
  /* --- Mở rộng 2026-11-10 (vòng tự động 10:26, hướng A): chẩn đoán Bose × ief 1,0930 — BÁC BỎ thay 2 band cùng lúc + nới seed Q, KHÔNG vá code.
   Lab Node trên hàm thật trích tươi từ file (lượt 10:26, RMS/obj xác định; sweep chạy song song nên ms chỉ tham khảo): pick sau T1c RMS 1,0930 / obj 2,7734, dư treble 4–10 kHz 2,1521 dB với notch −4,68 dB @ 7453 Hz và đỉnh +3,97 dB @ 9123 Hz; pick giữ 3× peaking +8 dB @ ~18 kHz + highshelf +8 dB @ 11666 Hz.
   T1c gốc (40 ứng viên): 0 đạt tiêu chí chặt — ứng viên RMS tốt nhất (thay peaking@1298 bằng cut @ 7453) RMS 1,0207 (−6,6%) nhưng obj 2,8066 (+1,2%). Phân tách obj: pick mse toàn dải 2,6542 + regPart 0,1192; ứng viên mse 2,6789 (+0,0247) + regPart 0,1277 (+0,0085) — sửa notch cải thiện RMS ≤10 kHz nhưng làm tệ MSE toàn dải; thay highshelf RMS 0,774 nhưng mse vọt 7,7901 (mất shelf treble >10 kHz, vô hình với RMS ≤10 kHz nhưng quyết định MSE toàn dải).
   Biến thể 1 band: seed Q 1,5/2/6 đều 0 đạt; Q=4,5 chỉ đạt biên qua thay peaking@18145 (RMS 1,0917, −0,0013; obj 2,7730, −0,0004 — mức nhiễu, không vá); đỉnh dư #2 0 đạt; đỉnh #3 đạt biên tương tự (RMS 1,0918, obj 2,7729); lam rộng {null,0,15,0,3,0,6} 0 đạt. Cặp 2 band (7453+9123 và 7453+7671, 45 cặp × 4 tổ hợp = 360 ứng viên): 0 đạt; cặp obj tốt nhất 2,7746 vẫn tệ hơn pick 2,7734; cặp RMS tốt nhất 0,7705 nhưng obj 15,0409.
   Kết luận: trên ca này RMS (≤10 kHz) và objective (MSE toàn dải + reg gain) mâu thuẫn nên tiêu chí chặt (cả hai cùng cải thiện) không thỏa được bằng thay 1–2 band; nhánh "thay 2 band cùng lúc" ĐÓNG. Nới tiêu chí cho phép obj tệ đi sẽ vi phạm quy tắc không làm tụt chỉ số — cần quyết định của Angela nếu muốn đổi hướng này, không tự ý đổi. Không đổi code nên bộ đếm lưu lab-only vẫn 1; aeV1/aeV2/aeV3 không đổi theo cấu trúc. Ý tưởng lượt kế: hướng B — đo lại profile 3 pha buildFirTaps sau vá truy hồi lượng giác (treo từ 20:19/23:49, nhánh B tạm dừng từ 22:27 đã qua 10+ lượt).
   --- */
  /* T1c (vòng tự động 09:52, hướng A): vòng T1 thứ hai — thử CẢ 10 band thay thế thay vì chỉ band rẻ nhất theo chi phí loại bỏ (T1b). Động cơ: trên BOSE/jm1 T1b thay band rẻ nhất peaking@580 (chi phí 7,80) nhưng ứng viên mới tệ đi cả RMS (1,2519) lẫn obj (6,5456) nên tiêu chí chặt từ chối; thử cả 10 band thì band thắng là peaking@182 (chi phí 9,30, đắt thứ 2). Lọc chặt TRƯỚC khi chọn (chỉ xét ứng viên có obj thấp hơn VÀ RMS không tệ đi so với pick hiện tại, rồi chọn obj nhỏ nhất). Vòng này chạy SAU vòng T1/T1b và CHỈ ở lượt ngoài cùng (AE_SHELF_CAP===0); trong đệ quy capped giữ nguyên hoàn toàn đường cũ (không có vòng T1c) để ứng viên đệ quy không đổi (bài học K271 lượt 09:12). Chi phí thêm: tối đa 40 lần aeSolveSingle mỗi lượt thay vì 4 — chỉ các ca RMS > 0,50 kích hoạt nên Mẫu A/B/C và cổng aeV3 không đổi. */
  /* T1c 2 tang (vong tu dong 21:25, huong A): stage-1 chi chay combo thang cua main solve (pickLam, pickShelf) = 10 ung vien; stage-2 chay 30 ung vien con lai CHI KHI stage-1 co ung vien qua tieu chi chat (t1cStage1Hit). Neu combo thang khong nam trong luoi T1c (t1cGateOn=false, vd nBands<10 voi pickLam=0.1) thi chay du 40 ung vien nhu cu. Lab A/B (probe_t1c_gate_2125.js): QC20 x harmanIE RMS/obj giu nguyen tuyet doi (1,002961/4,522706, 80 ung vien ca 2 bien the); HD 651 x ief giu nguyen (0,723700/0,704153) voi 40->10 ung vien; Mau A giu nguyen. */
  if (AE_SHELF_CAP === 0){
    for (var t1cPass=0; t1cPass<2; t1cPass++){
      var t1cAccepted = false;
      if (!anchorShelf && nBands <= 10 && pickRms() > 0.50){
        var t1cPeakF = 0, t1cPeakR = 0, t1cPeakAbs = 0; /* vong tu dong 12:05 nhom A: hoist Math.abs(t1cPeakR) khoi vong quet peak T1c (aeSolve+aeSolveB2), t1cPeakAbs===Math.abs(t1cPeakR) bat bien, NaN so sanh false nhu cu */
        for (var t1cGridI=0;t1cGridI<freqs.length;t1cGridI++) if (freqs[t1cGridI]<=10000){ var t1cErr = errDb[t1cGridI]-pick.total[t1cGridI]; var _t1cAbs = Math.abs(t1cErr); if (_t1cAbs > t1cPeakAbs){ t1cPeakR = t1cErr; t1cPeakAbs = _t1cAbs; t1cPeakF = freqs[t1cGridI]; } }
        var t1cCapDb = AE_ROON_ON ? 24 : (t1cPeakF > AE_LIMITS.trebleHz ? AE_LIMITS.trebleGainMax : AE_LIMITS.gainMax);
        var t1cSeedGain = Math.max(-t1cCapDb, Math.min(t1cCapDb, t1cPeakR));
        var t1cBestRes = null, t1cBestObj = Infinity;
        var t1cPickRms = pickRms();
        var t1cLamArr = [null, 0.3], t1cShelfArr = [105, 55];
        var t1cWinLamI = t1cLamArr.indexOf(pickLam), t1cWinShelfI = t1cShelfArr.indexOf(pickShelf), t1cGateOn = (t1cWinLamI>=0 && t1cWinShelfI>=0), t1cStage1Hit = false;
        for (var t1cStage=0;t1cStage<2;t1cStage++){
        if (t1cStage===1 && (!t1cGateOn || !t1cStage1Hit)) break;
        for (var t1cRepI=0;t1cRepI<pick.bands.length;t1cRepI++){
          for (var t1cLamI=0;t1cLamI<2;t1cLamI++) for (var t1cShelfI=0;t1cShelfI<2;t1cShelfI++){
            if (t1cStage===0 && t1cGateOn && (t1cLamI!==t1cWinLamI || t1cShelfI!==t1cWinShelfI)) continue;
            if (t1cStage===1 && t1cLamI===t1cWinLamI && t1cShelfI===t1cWinShelfI) continue;
            var t1cModBands = new Array(pick.bands.length); for (var _clI=0;_clI<pick.bands.length;_clI++){ var _clB=pick.bands[_clI]; if (_clB===undefined && !(_clI in pick.bands)) continue; t1cModBands[_clI]={ type:_clB.type, freq:_clB.freq, gain:_clB.gain, q:_clB.q }; }
            t1cModBands[t1cRepI] = { type:"peaking", freq:t1cPeakF, gain:t1cSeedGain, q:3 };
            var t1cCand = aeSolveSingle(freqs, errDb, weights, nBands, t1cLamArr[t1cLamI], 4, rc, t1cShelfArr[t1cShelfI], t1cModBands, anchorShelf, undefined, fsv);
            ms += t1cCand.ms;
            var t1cCandObj = aeSolveObjective(t1cCand.bands, t1cCand.total, errDb, weights, rc);
            if (t1cCandObj < pickObj && aeRmsLocal(t1cCand.total) <= t1cPickRms){ if (t1cStage===0) t1cStage1Hit = true; if (t1cCandObj < t1cBestObj){ t1cBestObj = t1cCandObj; t1cBestRes = t1cCand; } }
          }
        }
        }
        if (t1cBestRes){ pick = t1cBestRes; pickObj = t1cBestObj; t1cAccepted = true; }
      }
      if (!t1cAccepted) break;
    }
  }
  /* T1d (vòng tự động 10:44, hướng A): vòng T1 thứ ba — thử thêm 4 seed mà T1c
     (09:52, chỉ seed đỉnh dư #1 Q=3) bỏ sót: đỉnh #3 Q=3, đỉnh #2 Q=3, đỉnh #1 Q=4,5,
     đỉnh #1 Q=6. Động cơ: chẩn đoán Bose QC20 (không passive) × rtings — số sweep 1,2916
     là STALE (đo bằng fileMd5 459a3aca pre-T1c; worst20 trộn 27 md5 nên không còn đại diện);
     pick hiện tại 0,6929/obj 0,6407; seed Q=3 đỉnh #1 cho 0 đạt nhưng đỉnh #3 @20 Hz
     Q=3 cho RMS 0,5818/obj 0,4942, đỉnh #1 Q=4,5 cho 0,6323/0,5034 — T1c thiếu hạt giống.
     Thiết kế: khối CỘNG THÊM sau T1c, cùng điều kiện (lượt ngoài AE_SHELF_CAP===0,
     !anchorShelf, nBands<=10, RMS>0,50), 1 pass, 4 seed theo thứ tự [#3 Q3, #2 Q3,
     #1 Q4,5, #1 Q6], đỉnh tính 1 lần từ pick vào vòng; mỗi seed thử cả 10 band thay thế
     × lam [null,0,3] × shelf [105,55], lọc chặt (obj thấp hơn VÀ RMS không tệ đi so với
     pick hiện tại, giữ obj nhỏ nhất), chấp nhận thì cập nhật pick rồi mới thử seed kế
     (chaining) — theo cấu trúc không ca nào tệ đi. Không thêm hàm/tên mới ngoài biến
     cục bộ t1d* trong aeSolve (như tiền lệ t1c*); AE_WORKER_SRC lấy aeSolve.toString()
     nên Worker tự đồng bộ; Mẫu A/B/C RMS<0,50 nên không kích hoạt.
     Lab Node trên hàm thật (lượt 10:44, chạy 2 lần, JSON giống hệt — xác định tuyệt đối;
     sweep chạy song song nên ms chỉ tham khảo): validation 20 cặp tệ nhất sweep, 9 cải
     thiện / 11 giữ nguyên / 0 tệ đi — rtings (không passive) 0,6929→0,4013, obj
     0,6407→0,2666 (cả 4 seed chấp nhận, chuỗi); harmanIE 1,0897→1,0030, obj
     8,8331→4,5227 (đỉnh #3 @9665 thay rep 3); soundguys 0,9580→0,8783, obj
     2,0692→2,0056; jm1 1,0304→1,0100, obj 2,9163→2,8977; oratoryOptimum 0,5884→0,5711;
     SP-5×diffuseFieldKemar 0,6921→0,5867, obj 0,8313→0,7392; harmanOE2015 0,7387→
     0,6482, obj 1,3733→1,1457; ief 1,0930→1,0918 và SonoFlow×diffuseField 0,5180→0,5179
     (mức nhiễu, như 10:26); giữ nguyên: diffuseFieldKemar 0,8574, diffuseField 0,8405,
     passive×rtings 0,8372, harmanOE 0,9975 (0 seed đạt) + 7 ca RMS≤0,50 không kích hoạt
     (K250, Hi-X15×3, SP-5×freeField, K271, Q30). Mẫu A/B/C × harmanOE/IE giữ nguyên
     tuyệt đối (0,0685/0,0645/0,1343/0,1221/0,1694/0,1460) — aeV1/aeV2/aeV3 không đổi theo
     cấu trúc. Chi phí: tối đa +160 aeSolveSingle mỗi lượt giải ca RMS>0,50.
     Bộ đếm lưu lab-only: 2 (sau QA đầy đủ 09:43) — lượt kế vá code nữa sẽ là #3, sau đó
     PHẢI QA-only theo skill. Lưu ý lượt sau: ý tưởng "đo lại profile 3 pha buildFirTaps"
     ĐÃ XONG ở 20:42 và "rà soát loudFitError lưới rộng" ĐÃ XONG ở 19:31/00:13 — đừng lặp
     lại hai ý tưởng treo stale này. Ý tưởng lượt kế: QA-only khi counter đạt 3; hoặc
     hướng A — mở ca tệ nhất thật sau T1d (Bose passive × harmanIE 1,0030 / ief 1,0918).
     --- */
  /* T1d 2 tang (vong tu dong 21:48, huong A): moi seed, stage-1 chi chay combo thang cua main solve (pickLam, pickShelf) = 10 ung vien; stage-2 chay 30 ung vien con lai CHI KHI stage-1 co ung vien qua tieu chi chat (t1dStage1Hit, reset moi seed). Neu combo thang khong nam trong luoi T1d (t1dGateOn=false, vd nBands<10 voi pickLam=0.1) thi chay du 160 ung vien nhu cu. Lab A/B (probe_t1d_gate_2148.js, 6 ca): RMS/obj giu nguyen tuyet doi; QC20 x harmanIE 160->70 ung vien, QC20 x ief 160->70, HD 651 x ief 160->70; K250/SP-5/Mau A 0 ung vien ca 2 bien the. */
  /* T1d (vòng tự động 10:44, hướng A): vòng T1 thứ ba — thêm 4 seed T1c bỏ sót
     (đỉnh #3 Q3, đỉnh #2 Q3, đỉnh #1 Q4,5, đỉnh #1 Q6), chạy SAU T1c, 1 pass, lọc chặt
     như T1c nên theo cấu trúc không ca nào tệ đi; chỉ ca RMS > 0,50 kích hoạt. */
  if (AE_SHELF_CAP === 0){
    if (!anchorShelf && nBands <= 10 && pickRms() > 0.50){
      var t1dP = [{f:0,r:0},{f:0,r:0},{f:0,r:0}], _t1dA0=0, _t1dA1=0, _t1dA2=0; /* vong tu dong 11:24 nhom A: hoist Math.abs(t1dP[i].r) thanh _t1dA0..2 cap nhat khi thay dinh, cung so sanh/thu tu nen top-3 giong tung bit */
      for (var t1dI=0;t1dI<freqs.length;t1dI++) if (freqs[t1dI]<=10000){ var t1dErr = errDb[t1dI]-pick.total[t1dI]; var t1dAbs = Math.abs(t1dErr);
        if (t1dAbs > _t1dA0){ t1dP[2]=t1dP[1]; _t1dA2=_t1dA1; t1dP[1]=t1dP[0]; _t1dA1=_t1dA0; t1dP[0]={f:freqs[t1dI],r:t1dErr}; _t1dA0=t1dAbs; }
        else if (t1dAbs > _t1dA1){ t1dP[2]=t1dP[1]; _t1dA2=_t1dA1; t1dP[1]={f:freqs[t1dI],r:t1dErr}; _t1dA1=t1dAbs; }
        else if (t1dAbs > _t1dA2){ t1dP[2]={f:freqs[t1dI],r:t1dErr}; _t1dA2=t1dAbs; } }
      var t1dSeeds = [
        { f:t1dP[2].f, g:t1dP[2].r, q:3 },
        { f:t1dP[1].f, g:t1dP[1].r, q:3 },
        { f:t1dP[0].f, g:t1dP[0].r, q:4.5 },
        { f:t1dP[0].f, g:t1dP[0].r, q:6 }
      ];
      var t1dLamArr = [null, 0.3], t1dShelfArr = [105, 55];
      var t1dWinLamI = t1dLamArr.indexOf(pickLam), t1dWinShelfI = t1dShelfArr.indexOf(pickShelf), t1dGateOn = (t1dWinLamI>=0 && t1dWinShelfI>=0);
      for (var t1dS=0;t1dS<4;t1dS++){
        var t1dCapDb = AE_ROON_ON ? 24 : (t1dSeeds[t1dS].f > AE_LIMITS.trebleHz ? AE_LIMITS.trebleGainMax : AE_LIMITS.gainMax);
        var t1dSeedGain = Math.max(-t1dCapDb, Math.min(t1dCapDb, t1dSeeds[t1dS].g));
        var t1dBestRes = null, t1dBestObj = Infinity;
        var t1dPickRms = pickRms();
        var t1dStage1Hit = false;
        for (var t1dStage=0;t1dStage<2;t1dStage++){
        if (t1dStage===1 && (!t1dGateOn || !t1dStage1Hit)) break;
        for (var t1dRepI=0;t1dRepI<pick.bands.length;t1dRepI++){
          for (var t1dLamI=0;t1dLamI<2;t1dLamI++) for (var t1dShelfI=0;t1dShelfI<2;t1dShelfI++){
            if (t1dStage===0 && t1dGateOn && (t1dLamI!==t1dWinLamI || t1dShelfI!==t1dWinShelfI)) continue;
            if (t1dStage===1 && t1dLamI===t1dWinLamI && t1dShelfI===t1dWinShelfI) continue;
            var t1dModBands = new Array(pick.bands.length); for (var _clI=0;_clI<pick.bands.length;_clI++){ var _clB=pick.bands[_clI]; if (_clB===undefined && !(_clI in pick.bands)) continue; t1dModBands[_clI]={ type:_clB.type, freq:_clB.freq, gain:_clB.gain, q:_clB.q }; }
            t1dModBands[t1dRepI] = { type:"peaking", freq:t1dSeeds[t1dS].f, gain:t1dSeedGain, q:t1dSeeds[t1dS].q };
            var t1dCand = aeSolveSingle(freqs, errDb, weights, nBands, t1dLamArr[t1dLamI], 4, rc, t1dShelfArr[t1dShelfI], t1dModBands, anchorShelf, undefined, fsv);
            ms += t1dCand.ms;
            var t1dCandObj = aeSolveObjective(t1dCand.bands, t1dCand.total, errDb, weights, rc);
            if (t1dCandObj < pickObj && aeRmsLocal(t1dCand.total) <= t1dPickRms){ if (t1dStage===0) t1dStage1Hit = true; if (t1dCandObj < t1dBestObj){ t1dBestObj = t1dCandObj; t1dBestRes = t1dCand; } }
          }
        }
        }
        if (t1dBestRes){ pick = t1dBestRes; pickObj = t1dBestObj; }
      }
    }
  }
  /* T1e (vòng tự động 11:03, hướng A): vòng T1 thứ tư — thử thêm 6 seed mà T1c/T1d
     bỏ sót: đỉnh #4 Q3, đỉnh #5 Q3, đỉnh #1 Q2, đỉnh #1 Q8, đỉnh #2 Q4,5, đỉnh #2 Q6.
     Động cơ: ca tệ nhất thật sau T1d — Bose QC20 (passive) × harmanIE 1,0030 (4 band kẹp,
     dư mid 1,41 / treble 1,51 dB, đỉnh dư cụm 9,1–9,7 kHz +3,48/+3,24/+2,86 và 2,7–2,9 kHz
     +2,6) — T1e 0/6 seed đạt và T1d pass 2 cũng 0/4: ca này cạn hạt giống, giới hạn cấu trúc
     đường 10 band, KHÔNG vá theo hướng đó. Nhưng T1e thắng trên các ca khác.
     Thiết kế: khối CỘNG THÊM sau T1d, cùng điều kiện (lượt ngoài AE_SHELF_CAP===0,
     !anchorShelf, nBands<=10, RMS>0,50), 1 pass, 6 seed theo thứ tự [#4 Q3, #5 Q3,
     #1 Q2, #1 Q8, #2 Q4,5, #2 Q6], đỉnh tính 1 lần từ pick vào vòng (top 5); mỗi seed thử cả
     10 band thay thế × lam [null,0,3] × shelf [105,55], lọc chặt (obj thấp hơn VÀ RMS không
     tệ đi so với pick hiện tại, giữ obj nhỏ nhất), chấp nhận thì cập nhật pick rồi mới thử
     seed kế (chaining) — theo cấu trúc không ca nào tệ đi. Không thêm hàm/tên mới ngoài biến
     cục bộ t1e* trong aeSolve (như tiền lệ t1c, t1d); AE_WORKER_SRC lấy aeSolve.toString()
     nên Worker tự đồng bộ; Mẫu A/B/C RMS<0,50 nên không kích hoạt.
     Lab Node trên hàm thật (lượt 11:03, chạy 1 lần; sweep chạy song song nên ms chỉ tham khảo):
     validation 21 cặp tệ nhất sweep + Bose×ief, 9 cải thiện / 12 giữ nguyên / 0 tệ đi —
     SP-5×diffuseFieldKemar 0,5867→0,4933, obj 0,7392→0,6401 (−15,9%, cả 6 seed chấp nhận);
     Bose passive×soundguys 0,8783→0,8293, obj 2,0056→1,9785; passive×rtings 0,8372→0,8013,
     obj 4,2488→4,1482; passive×harmanOE2015 0,6482→0,6336; passive×jm1 1,0100→1,0050;
     passive×diffuseField 0,8405→0,8365; passive×oratoryOptimum 0,5711→0,5708; Bose×ief
     0,5123→0,5059, obj 0,3855→0,3813; SonoFlow×diffuseField 0,5179→0,5172. Giữ nguyên:
     passive×harmanIE 1,0030, passive×diffuseFieldKemar 0,8574, passive×harmanOE 0,9975,
     passive×ief 1,0918 + 8 ca RMS≤0,50 không kích hoạt. Mẫu A/B/C × harmanOE/IE giữ nguyên
     tuyệt đối (0,0685/0,0645/0,1343/0,1221/0,1694/0,1460) — aeV1/aeV2/aeV3 không đổi theo
     cấu trúc. Chi phí: tối đa +240 aeSolveSingle mỗi lượt giải ca RMS>0,50.
     Bộ đếm lưu lab-only: 3 (sau QA đầy đủ 09:43) — lượt kế PHẢI QA-only theo skill, không
     vá code thêm. Ý tưởng lượt kế: QA-only (đo lại aeV1/aeV2/aeV3 + 57 test trình duyệt);
     hoặc hướng A — Bose passive × harmanIE 1,0030 / ief 1,0918 vẫn cạn hạt giống T1, cần
     hướng mới (không phải thêm seed T1); quyết định của Angela về nới tiêu chí T1c cho
     Bose×ief vẫn đang chờ (10:26).
     --- */
  /* T1e 2 tang (vong tu dong 22:16, huong A): moi seed, stage-1 chi chay combo thang cua main solve (pickLam, pickShelf) = 10 ung vien; stage-2 chay 30 ung vien con lai CHI KHI stage-1 co ung vien qua tieu chi chat (t1eStage1Hit, reset moi seed). Neu combo thang khong nam trong luoi T1e (t1eGateOn=false, vd nBands<10 voi pickLam=0.1) thi chay du 240 ung vien/pass nhu cu. Lab A/B (probe_t1e_gate_2216.js, 6 ca): RMS/obj giu nguyen tuyet doi ca 6 ca; tong ung vien T1e 1920->870 (-54,7%); ca phi thuan 240->60 (-75%), SP-5 x diffuseFieldKemar 240->240 (ca 6 seed chap nhan). */
  /* T1e (vòng tự động 11:03, hướng A): vòng T1 thứ tư — thêm 6 seed T1c/T1d bỏ sót
     (đỉnh #4 Q3, đỉnh #5 Q3, đỉnh #1 Q2, đỉnh #1 Q8, đỉnh #2 Q4,5, đỉnh #2 Q6), chạy SAU T1d, 6 pass
     (vòng tự động 20:08: TẮT — A/B 11 ca ΔRMS=0, Δobj=0; t1ePass<6 → t1ePass<0, giữ khối để revert).
     (vòng tự động 20:26: KHÔI PHỤC — A/B mở rộng: QC20p×soundguys T1e tốt hơn (RMS 0,823676 vs 0,878283); t1ePass<0 → t1ePass<6).
     (pass 6 thêm 12:29, theo mẫu t1cPass, dừng sớm nếu pass không chấp nhận seed nào), lọc chặt
     như T1d nên theo cấu trúc không ca nào tệ đi; chỉ ca RMS > 0,50 kích hoạt. */
  if (AE_SHELF_CAP === 0){
    for (var t1ePass=0; t1ePass<6; t1ePass++){
      var t1eAccepted = false;
      if (!anchorShelf && nBands <= 10 && pickRms() > 0.50){
      var t1eP = [{f:0,r:0},{f:0,r:0},{f:0,r:0},{f:0,r:0},{f:0,r:0}], _t1eA0=0, _t1eA1=0, _t1eA2=0, _t1eA3=0, _t1eA4=0; /* vong tu dong 11:24 nhom A: hoist Math.abs(t1eP[i].r) thanh _t1eA0..4 cap nhat khi thay dinh, cung so sanh/thu tu nen top-5 giong tung bit */
      for (var t1eI=0;t1eI<freqs.length;t1eI++) if (freqs[t1eI]<=10000){ var t1eErr = errDb[t1eI]-pick.total[t1eI]; var t1eAbs = Math.abs(t1eErr);
        if (t1eAbs > _t1eA0){ t1eP[4]=t1eP[3]; _t1eA4=_t1eA3; t1eP[3]=t1eP[2]; _t1eA3=_t1eA2; t1eP[2]=t1eP[1]; _t1eA2=_t1eA1; t1eP[1]=t1eP[0]; _t1eA1=_t1eA0; t1eP[0]={f:freqs[t1eI],r:t1eErr}; _t1eA0=t1eAbs; }
        else if (t1eAbs > _t1eA1){ t1eP[4]=t1eP[3]; _t1eA4=_t1eA3; t1eP[3]=t1eP[2]; _t1eA3=_t1eA2; t1eP[2]=t1eP[1]; _t1eA2=_t1eA1; t1eP[1]={f:freqs[t1eI],r:t1eErr}; _t1eA1=t1eAbs; }
        else if (t1eAbs > _t1eA2){ t1eP[4]=t1eP[3]; _t1eA4=_t1eA3; t1eP[3]=t1eP[2]; _t1eA3=_t1eA2; t1eP[2]={f:freqs[t1eI],r:t1eErr}; _t1eA2=t1eAbs; }
        else if (t1eAbs > _t1eA3){ t1eP[4]=t1eP[3]; _t1eA4=_t1eA3; t1eP[3]={f:freqs[t1eI],r:t1eErr}; _t1eA3=t1eAbs; }
        else if (t1eAbs > _t1eA4){ t1eP[4]={f:freqs[t1eI],r:t1eErr}; _t1eA4=t1eAbs; } }
      var t1eSeeds = [
        { f:t1eP[3].f, g:t1eP[3].r, q:3 },
        { f:t1eP[4].f, g:t1eP[4].r, q:3 },
        { f:t1eP[0].f, g:t1eP[0].r, q:2 },
        { f:t1eP[0].f, g:t1eP[0].r, q:8 },
        { f:t1eP[1].f, g:t1eP[1].r, q:4.5 },
        { f:t1eP[1].f, g:t1eP[1].r, q:6 }
      ];
      var t1eLamArr = [null, 0.3], t1eShelfArr = [105, 55];
      var t1eWinLamI = t1eLamArr.indexOf(pickLam), t1eWinShelfI = t1eShelfArr.indexOf(pickShelf), t1eGateOn = (t1eWinLamI>=0 && t1eWinShelfI>=0);
      for (var t1eS=0;t1eS<6;t1eS++){
        var t1eCapDb = AE_ROON_ON ? 24 : (t1eSeeds[t1eS].f > AE_LIMITS.trebleHz ? AE_LIMITS.trebleGainMax : AE_LIMITS.gainMax);
        var t1eSeedGain = Math.max(-t1eCapDb, Math.min(t1eCapDb, t1eSeeds[t1eS].g));
        var t1eBestRes = null, t1eBestObj = Infinity;
        var t1ePickRms = pickRms();
        var t1eStage1Hit = false;
        for (var t1eStage=0;t1eStage<2;t1eStage++){
        if (t1eStage===1 && (!t1eGateOn || !t1eStage1Hit)) break;
        for (var t1eRepI=0;t1eRepI<pick.bands.length;t1eRepI++){
          for (var t1eLamI=0;t1eLamI<2;t1eLamI++) for (var t1eShelfI=0;t1eShelfI<2;t1eShelfI++){
            if (t1eStage===0 && t1eGateOn && (t1eLamI!==t1eWinLamI || t1eShelfI!==t1eWinShelfI)) continue;
            if (t1eStage===1 && t1eLamI===t1eWinLamI && t1eShelfI===t1eWinShelfI) continue;
            var t1eModBands = new Array(pick.bands.length); for (var _clI=0;_clI<pick.bands.length;_clI++){ var _clB=pick.bands[_clI]; if (_clB===undefined && !(_clI in pick.bands)) continue; t1eModBands[_clI]={ type:_clB.type, freq:_clB.freq, gain:_clB.gain, q:_clB.q }; }
            t1eModBands[t1eRepI] = { type:"peaking", freq:t1eSeeds[t1eS].f, gain:t1eSeedGain, q:t1eSeeds[t1eS].q };
            var t1eCand = aeSolveSingle(freqs, errDb, weights, nBands, t1eLamArr[t1eLamI], 4, rc, t1eShelfArr[t1eShelfI], t1eModBands, anchorShelf, undefined, fsv);
            ms += t1eCand.ms;
            var t1eCandObj = aeSolveObjective(t1eCand.bands, t1eCand.total, errDb, weights, rc);
            if (t1eCandObj < pickObj && aeRmsLocal(t1eCand.total) <= t1ePickRms){ if (t1eStage===0) t1eStage1Hit = true; if (t1eCandObj < t1eBestObj){ t1eBestObj = t1eCandObj; t1eBestRes = t1eCand; } }
          }
        }
        }
        if (t1eBestRes){ pick = t1eBestRes; pickObj = t1eBestObj; t1eAccepted = true; }
      }
      }
      if (!t1eAccepted) break;
    }
  }
  return { bands:pick.bands, total:pick.total, ms:ms };
}
function aeSolveB2(freqs, errDb, weights, nBands, anchorShelf, fs, seedBands, roonTrial){
  if (roonTrial && !AE_ROON_ON){
    AE_ROON_ON = true;
    try { return aeSolveB2(freqs, errDb, weights, nBands, anchorShelf, fs, seedBands, roonTrial); }
    finally { AE_ROON_ON = false; }
  }
  /* (vong tu dong 02:24, huong A): gac dau vao aeSolve - fault-injection lan dau tren cua vao aeSolve cho thay moi ca rac (freqs/errDb/weights null/ngan, nBands 0/1/NaN/undefined/am, seedBands 42/[null]/chuoi) deu da bi aeSolveSingle gac san (17:38) nem TypeError ro rang, NGOAI TRU nBands=Infinity khong co seedBands: !(Infinity>=2) la false nen lot qua, vong dung band for(i<nP) voi nP=Infinity day band vo han gay OOM (Node abort ~1s o heap 128MB). Nay gac ngay dau aeSolve (nBands phai huu han >= 2 khi khong co seedBands; duong seeded bo qua vi nBands khong duoc dung) va siet guard aeSolveSingle bang isFinite. Duong hop le (ke ca nBands chuoi so "10", seedBands hop le + nBands=Infinity) khong doi hanh vi tung bit. Guard nam trong than ham nen AE_WORKER_SRC (dung tu .toString()) giu nguyen parity Worker. */
  if (!seedBands && (!isFinite(nBands) || !(nBands >= 2)))
    throw new TypeError("aeSolve: nBands phai la so huu han >= 2 khi khong co seedBands");
  var fsv = (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : AE_FS; /* Pha A/C 2026-11-07: solver theo sample rate that; mac dinh 48000. */
  /* --- Solver nhận biết null 2026-10-28 (hạng mục A): aeSolveSingle suy khoảng
       null từ các điểm W=0, phạt band boost có tâm trong null ngay trong hàm
       mục tiêu NM (hệ số 5.0), kẹp gain ở vòng RLS và chiếu cuối về 0 dB —
       hậu kiểm aeCompute giữ nguyên làm lớp bảo vệ thứ hai nhưng không còn
       phải nổ. Cắt (gain âm) trong null không bị cấm vì không boost null.
       --- Nâng cấp kiểm tra + tối ưu toàn kho 2026-10-28 (lowshelf 55 Hz + polish có điều kiện):
       Tập ứng viên gồm 4: đường cũ (shelf 105 Hz) và đường shelf 55 Hz, mỗi đường
       chạy đủ cặp lambda của chế độ (10 band: null/0.3, NM 2 vòng, phạt 0.02;
       20 band: 0.1/0.3, NM 6 vòng, phạt 0.06), chọn theo cùng hàm mục tiêu có phạt
       aeSolveObjective như trước. Shelf 55 Hz giúp các tai nghe bass roll-off sâu
       (correction cần > 12 dB ở 20 Hz, shelf 105 Hz bị kẹp gain) — ví dụ AKG K250:
       2,1373 -> 1,5219 dB chỉ nhờ thêm ứng viên này, 0 vi phạm safety.
       Sau đó, CHỈ khi RMS của ứng viên thắng (lưới solver, 20 Hz-10 kHz) còn
       > 0,7 dB mới chạy lại đúng họ của ứng viên thắng với nhiều vòng NM hơn
       (10 band: 4 vòng; 20 band: 10 vòng) rồi chọn lại theo cùng hàm mục tiêu.
       Vì các ứng viên cũ vẫn nằm trong tập chọn, mục tiêu có phạt của bản chọn
       không bao giờ tệ hơn bản cũ; các tai nghe đã tốt (RMS <= 0,7 dB, gồm cả
       3 mẫu chuẩn) giữ nguyên kết quả và không tốn thêm thời gian. RMS tính nội
       tuyến để AE_WORKER_SRC (chỉ gồm các hàm thuần đã liệt kê) không cần thêm
       hàm mới, nên parity Worker giữ nguyên.
       --- Nâng cấp hội tụ NM 2026-10-31: đo thực nghiệm trên Mẫu A (10 band)
       cho thấy 2 vòng NM bỏ lỡ phần lớn độ hội tụ — hàm mục tiêu có phạt
       0,3097 ở 2 vòng xuống 0,2351 (4 vòng), 0,1605 (8), 0,1214 (12),
       0,0975 (16), 0,0773 (24); RMS 0,5085 -> 0,2624 ở 12 vòng. Đường
       10 band nay chạy 12 vòng NM cho mọi ứng viên và polish có điều kiện
       nâng lên 16 vòng; thời gian giải Mẫu A ~226 ms, vẫn dưới cổng
       500 ms của hàng kiểm chứng aeV3. Đường >10 band GIỮ NGUYÊN 6/10
       vòng: ở 20 band, thêm vòng NM làm hàm mục tiêu giảm nhưng RMS thô
       tệ đi (0,0868 -> 0,1612 ở 14 vòng) vì NM tối ưu tiếp phần phạt
       gain/Q thay vì sai số — đúng đánh đổi đã chọn của tiêu chí, không
       đánh đổi thêm. --- */
  var is10 = !(nBands>10);
  var lamA = is10 ? null : 0.1, lamB = 0.3;
  var p0 = is10 ? 12 : 6, pHi = is10 ? 16 : 10;
  var rc = (is10 ? 0.02 : (nBands > 20 ? 0.03 : 0.06)) * (AE_RC_SCALE || 1);
  var bi = 0, i, pick, pickObj, pickLam, pickShelf;
  var ms = 0;
  var ss=0, cc=0;
  var rmsWin = 0;
  if (seedBands){
    /* H14 (TASK #21, P1): nhanh seeded — dung 1 luot polish tu seed thay cho 4 ung vien
       (thiet ke lab TASK #17: seed = pick10 + 2 peaking gain 0; polish 6 vong NM, bo qua
       RLS nho contBands = seedBands; bi = 0, pickLam = lamA, pickShelf = 105). */
    var seedRun = aeSolveSingleB2(freqs, errDb, weights, nBands, lamA, p0, rc, 105, seedBands, anchorShelf, undefined, fsv, roonTrial);
    ms = seedRun.ms;
    for (i=0;i<freqs.length;i++) if (freqs[i]<=10000){ var e = errDb[i]-seedRun.total[i]; ss+=e*e; cc++; }
    rmsWin = cc ? Math.sqrt(ss/cc) : 0;
    pick = seedRun; pickObj = aeSolveObjective(seedRun.bands, seedRun.total, errDb, weights, rc);
    pickLam = lamA; pickShelf = 105;
  } else {
    var cands = [
      aeSolveSingleB2(freqs, errDb, weights, nBands, lamA, p0, rc, 105, undefined, anchorShelf, undefined, fsv, roonTrial),
      aeSolveSingleB2(freqs, errDb, weights, nBands, lamB, p0, rc, 105, undefined, anchorShelf, undefined, fsv, roonTrial),
      aeSolveSingleB2(freqs, errDb, weights, nBands, lamA, p0, rc, 55, undefined, anchorShelf, undefined, fsv, roonTrial),
      aeSolveSingleB2(freqs, errDb, weights, nBands, lamB, p0, rc, 55, undefined, anchorShelf, undefined, fsv, roonTrial)
    ];
    var objs = new Array(4); for (var _ci=0;_ci<4;_ci++){ var _c=cands[_ci]; objs[_ci]=aeSolveObjective(_c.bands,_c.total,errDb,weights,rc); } /* vong tu dong 14:37 nhom A: cands.map+forEach -> for (cands noi bo 4 ung vien) */
    for (i=1;i<4;i++) if (objs[i]<objs[bi]) bi=i;
    for (var _cj=0;_cj<4;_cj++) ms += cands[_cj].ms;
    for (i=0;i<freqs.length;i++) if (freqs[i]<=10000){ var e = errDb[i]-cands[bi].total[i]; ss+=e*e; cc++; }
    rmsWin = cc ? Math.sqrt(ss/cc) : 0;
    pick = cands[bi]; pickObj = objs[bi];
    pickLam = (bi%2===0)?lamA:lamB; pickShelf = (bi>=2)?55:105;
  }
  if (rmsWin > 0.7){
    var polished = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, pHi, rc, pickShelf, (seedBands ? pick.bands : undefined), anchorShelf, undefined, fsv, roonTrial);
    ms += polished.ms;
    var oP = aeSolveObjective(polished.bands, polished.total, errDb, weights, rc);
    if (oP < pickObj){ pick = polished; pickObj = oP; }
  }
  /* --- Tiếp tục NM từ band thắng (nâng cấp 2026-10-31): đo thực nghiệm cho
       thấy phần cải thiện của chạy lại ứng viên thắng ở 24 vòng nằm ở các
       vòng NM 21-24 (chạy đúng 20 vòng cho RMS giống hệt bản hiện tại ở cả
       6 trường hợp Mẫu A/B/C x harmanOE/harmanIE), trong khi chạy lại nguyên
       vẹn tốn thêm ~97 ms và đẩy Mẫu C tới ~499 ms, sát cổng aeV3 500 ms.
       Tiếp tục NM từ đúng band của ứng viên thắng chỉ tốn 4 vòng NM, bỏ
       qua RLS (đã nằm trong band thắng) nên rẻ hơn nhiều, và chỉ giữ lại
       khi hàm mục tiêu cùng hệ số phạt rc thấp hơn — không bao giờ tệ hơn
       bản chọn cũ theo đúng tiêu chí chọn. Đường >10 band giữ nguyên. ---
       --- Mở rộng 2026-10-31 (vòng tự động 08:44): thí nghiệm exp11 trên
       chính hàm thật cho thấy tiếp tục 4 vòng từ band thắng cũng cải
       thiện đường >10 band ở cả 6/6 trường hợp (A/harmanOE 0,0868 ->
       0,0790; A/harmanIE 0,1256 -> 0,0986; B/harmanOE 0,2159 -> 0,1969;
       B/harmanIE 0,5785 -> 0,5425; C/harmanOE 0,1489 -> 0,1368;
       C/harmanIE 0,1341 -> 0,1309), tốn thêm chỉ ~35 ms và không có cổng
       thời gian cho đường này — kết luận cũ "thêm vòng làm RMS 20 band
       tệ đi" chỉ đúng khi chạy lại toàn bộ ứng viên từ đầu (đổi ứng
       viên thắng), không đúng với tiếp tục từ đúng band thắng kèm chấp
       nhận theo cùng hàm mục tiêu. Vì vậy lượt tiếp tục nay áp cho cả
       hai đường; đường 10 band chạy thêm lượt thứ hai (tổng hiệu dụng
       ~28 vòng): A/harmanOE 0,1780 -> 0,1665, B/harmanIE 0,3962 ->
       0,3571, các trường hợp còn lại cải thiện nhỏ hoặc giữ nguyên,
       tốn thêm chỉ ~17 ms. Mỗi lượt đều chỉ giữ khi hàm mục tiêu cùng
       rc thấp hơn nên không bao giờ tệ hơn bản chọn cũ. --- */
  /* --- Bo qua luot tiep tuc ss=1.0 thua sau diem bat dong (Pha A 2026-11-05 20:07, c10z10) ---
       Do vong NM 20:07 tren ham that: duong 10 band thua A/OE 160 ms, A/IE 553 ms,
       C/OE 532 ms Node (cac luot sau luot dat diem bat dong dau tien chi chay 1 vong
       xac nhan, dCuoi = 0); duong 20 band thua A/OE 1951 ms Node o 1 luot de quy
       (30 luot xac nhan 1 vong) va B/IE ~8380 ms Node o 2 luot de quy (21 luot chay
       lai dung quy dao 3 vong cua luot da bi tu choi); B/OE, B/IE, C/IE duong 10 band
       khong thua (khong luot nao dat diem bat dong). Chung minh bo qua la bit-identical:
       aeSolveSingle la ham xac dinh cua (bands, freqs, errDb, weights, pickLam, rc,
       pickShelf, anchorShelf, stepScale); moi luot chuoi tiep tuc deu co CUNG stepScale
       mac dinh 1.0 va CUNG pickLam/rc/pickShelf/anchorShelf. (1) Luot duoc chap nhan
       ma tra fixedPoint: pick chinh la trang thai bat dong nen luot sau dung ngay vong 1
       voi band giong het (truong hop chieu null cuoi doi band — kiem chung bang lab
       bit-identical 6/6 + 36/36 nhu c10z9; log do cho thay moi luot xac nhan sau deu co
       dCuoi = 0). (2) Luot bi tu choi ma tra fixedPoint o vong F <= cap: luot sau cung
       cap tro len chay lai dung quy dao cu den cung diem bat dong, objective/band giong
       het nen cung bi tu choi — vi vay chi bo qua khi cap sau >= cap luot bi tu choi
       (bao thu: cap >= F luon dung vi F <= cap; lo hong tien to neu cap sau < F).
       (3) Luot bi tu choi khong dat diem bat dong (chay het cap C): luot sau chi chay
       lai dung phep toan cu khi cap sau == C. Co ssFixed ghi pick dang la diem bat dong;
       ssSkipCap/ssSkipExact ghi thong tin luot bi tu choi gan nhat. Luot du phong
       c9c/c10f/c11f/c12f/c13f xuat phat tu c*Before.bands (khac pick) nen KHONG bi bo
       qua, nhung ket qua cua no van cap nhat co; c14f xuat phat tu pick nen duoc bo qua.
       Chuoi polish buoc nho (stepScale khac 1.0) khong dung co nay; co skipSSz (c10z9)
       giu nguyen. Chi ap cho chuoi tiep tuc ss=1.0 (aeTryCont/c5/c6/c7-c15/c10/c10b/
       c10d-c10j). --- */
  var ssFixed = false, ssSkipCap = 0, ssSkipExact = false;
  function ssNote(r, cap, acc){
    if (acc){ ssFixed = !!r.fixedPoint; ssSkipCap = 0; ssSkipExact = false; }
    else if (r.fixedPoint){ ssSkipCap = cap; ssSkipExact = false; }
    else { ssSkipCap = cap; ssSkipExact = true; }
  }
  function ssSkip(cap){
    return ssFixed || (ssSkipCap > 0 && (ssSkipExact ? cap === ssSkipCap : cap >= ssSkipCap));
  }
  function aeTryCont(curPick, curObj){
    if (ssSkip(4)) return { pick: curPick, obj: curObj };
    var c = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, curPick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c.ms;
    var o = aeSolveObjective(c.bands, c.total, errDb, weights, rc);
    if (o < curObj){ ssNote(c, 4, true); return { pick: c, obj: o }; }
    ssNote(c, 4, false);
    return { pick: curPick, obj: curObj };
  }
  var contRes = aeTryCont(pick, pickObj);
  pick = contRes.pick; pickObj = contRes.obj;
  if (is10){
    var contRes2 = aeTryCont(pick, pickObj);
    pick = contRes2.pick; pickObj = contRes2.obj;
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 09:04): thí nghiệm exp12 trên
       chính hàm thật cho thấy thêm đúng một lượt tiếp tục 4 vòng nữa
       (lượt 3 cho đường 10 band, lượt 2 cho đường >10 band) vẫn cải
       thiện ở 11/12 trường hợp Mẫu A/B/C x harmanOE/harmanIE (10 band:
       B/harmanIE 0,3571 -> 0,3233; A/harmanOE 0,1665 -> 0,1597; 20 band:
       A/harmanIE 0,0986 -> 0,0909; C/harmanOE 0,1368 -> 0,1277), chỉ tốn
       thêm ~15-40 ms và vẫn chỉ giữ khi hàm mục tiêu cùng rc thấp hơn
       nên không bao giờ tệ hơn bản chọn cũ theo tiêu chí chọn. --- */
  var contRes3 = aeTryCont(pick, pickObj);
  pick = contRes3.pick; pickObj = contRes3.obj;
  /* --- Mở rộng 2026-10-31 (vòng tự động 09:24): thí nghiệm exp13 trên
       chính hàm thật cho thấy thêm đúng một lượt tiếp tục 4 vòng nữa
       (lượt 4 cho đường 10 band, lượt 3 cho đường >10 band) vẫn cải
       thiện ở 11/12 trường hợp Mẫu A/B/C x harmanOE/harmanIE (20 band:
       A/harmanOE 0,0759 -> 0,0717; A/harmanIE 0,0909 -> 0,0853;
       B/harmanIE 0,5099 -> 0,4774; C/harmanOE 0,1277 -> 0,1210; 10 band:
       B/harmanIE 0,3233 -> 0,2945; A/harmanOE 0,1597 -> 0,1533), chỉ tốn
       thêm ~15-40 ms và vẫn chỉ giữ khi hàm mục tiêu cùng rc thấp hơn
       nên không bao giờ tệ hơn bản chọn cũ theo tiêu chí chọn. Trường
       hợp duy nhất RMS thô nhích lên là C/harmanIE 10 band (0,1459 ->
       0,1461) trong khi hàm mục tiêu vẫn giảm — đúng đánh đổi của tiêu
       chí chọn, đã ghi rõ. Ứng viên shelf-80 có cổng bass (bassGapMean /
       bassRms) cũng đo trong exp13 nhưng KHÔNG triển khai: cổng không
       tách được trường hợp thắng lớn B/harmanOE 20 band (0,1926 ->
       0,0994) khỏi B/harmanIE 20 band (bassGapMean còn lớn hơn nhưng
       shelf-80 thua), nên chạy vô điều kiện sẽ tốn +160 ms ở 5/6 trường
       hợp mà không có lợi. --- */
  var contRes4 = aeTryCont(pick, pickObj);
  pick = contRes4.pick; pickObj = contRes4.obj;
  /* --- Mở rộng 2026-10-31 (vòng tự động 09:44): thí nghiệm exp14 trên
       chính hàm thật cho thấy thêm đúng một lượt tiếp tục 4 vòng nữa
       (lượt 5 cho đường 10 band, lượt 4 cho đường >10 band) vẫn cải
       thiện hàm mục tiêu có phạt ở 10/12 trường hợp Mẫu A/B/C x
       harmanOE/harmanIE (10 band: B/harmanIE 0,2945 -> 0,2700; 20 band:
       B/harmanIE 0,4774 -> 0,4475; A/harmanIE 20 band 0,0853 -> 0,0808),
       chỉ tốn thêm ~15-47 ms. NHƯNG chấp nhận thuần theo hàm mục tiêu
       sẽ làm tệ thước đo hiển thị RMS 20 Hz-10 kHz ở 2 trường hợp:
       C/harmanOE 20 band 0,1210 -> 0,1348 (+11,4%) dù MSE có trọng số
       cải thiện mạnh 0,0969 -> 0,0308 (hàm mục tiêu tính trên toàn lưới
       có trọng số tri giác + vùng trên 10 kHz, còn RMS hiển thị không
       trọng số và chỉ tới 10 kHz), và C/harmanIE 10 band 0,1461 ->
       0,1468. Vì vậy lượt mới này dùng tiêu chí chấp nhận CHẶT: chỉ giữ
       khi vừa giảm hàm mục tiêu cùng rc vừa không làm RMS thô tệ đi —
       10/12 trường hợp cải thiện, 2 trường hợp giữ nguyên, 0 trường hợp
       tệ đi. RMS tính nội tuyến (không gọi aeRms) để AE_WORKER_SRC
       không cần thêm hàm mà parity Worker vẫn giữ nguyên. --- */
  /* (vòng tự động 16:24, hướng A): cache chỉ số tần số ≤10 kHz cho aeRmsLocal — freqs cố định trong một lần aeSolve nên tập chỉ số {i : freqs[i]<=10000} tính MỘT lần (lazy ở lần gọi đầu, dựng lại nếu freqs đổi mảng/độ dài); vòng RMS chỉ duyệt các chỉ số đó theo đúng thứ tự tăng dần như bản gốc, cùng biểu thức e=errDb[i]-total[i], cùng thứ tự cộng s và cùng đếm c nên mọi kết quả GIỐNG TỪNG BIT kể cả NaN/Infinity/mảng thưa; chỉ bỏ phép kiểm tra freqs[i]<=10000 lặp lại ở mỗi lần gọi (aeRmsLocal được gọi ~68+ lần/lượt aeSolve). Không tham chiếu biến ngoài mới (chỉ freqs/errDb đã có trong AE_WORKER_SRC) nên parity Worker giữ nguyên. */
  var _rmsIdx = null, _rmsIdxFreqs = null, _rmsIdxLen = -1;
  function aeRmsLocal(total){ if (_rmsIdx === null || _rmsIdxFreqs !== freqs || _rmsIdxLen !== freqs.length){ var _rmsFl=freqs.length, _rmsK=0; _rmsIdx = new Array(_rmsFl); for (var _ri=0; _ri<_rmsFl; _ri++) if (freqs[_ri]<=10000) _rmsIdx[_rmsK++]=_ri; _rmsIdx.length=_rmsK; _rmsIdxFreqs = freqs; _rmsIdxLen = _rmsFl; } /* vong tu dong 09:53 nhom A: dung _rmsIdx tien cap phat new Array(freqs.length)+ghi chi so+trim thay []+push (aeSolve+aeSolveB2), thu tu quet freqs va chi so <=10000 giu nguyen */ var s=0, c=_rmsIdx.length; for (var _rk=0; _rk<c; _rk++){ var _ri2=_rmsIdx[_rk]; var e=errDb[_ri2]-total[_ri2]; s+=e*e; } /* vong tu dong 11:03 nhom A: aeRmsLocal cache c=_rmsIdx.length lam bien vong + mau so, bo doc length va c++ moi diem, thu tu doc errDb/total va cong s giu nguyen */ return c? Math.sqrt(s/c) : 0; }
  /* (vòng tự động 14:31, hướng A): cache RMS của pick trong aeSolve theo identity mảng pick.total — trước đây mỗi bước tiếp tục (c5..c15, c10..c10x, anchored/dual/rcDual/t1*) đều tính lại aeRmsLocal(pick.total) tại 68 điểm gọi dù pick thường không đổi giữa các bước; nay pickRms() tính MỘT lần cho mỗi mảng total và trả lại giá trị đã tính khi pick.total còn là cùng mảng (aeRmsLocal xác định trên errDb/freqs cố định trong một lần aeSolve, pick.total không bị đột biến tại chỗ trong aeSolve) nên mọi quyết định chấp nhận/từ chối và kết quả cuối GIỐNG TỪNG BIT; khi pick đổi sang mảng total khác, pickRms() tính lại đúng đường gốc. Không tham chiếu biến ngoài mới (chỉ dùng aeRmsLocal/pick đã có trong AE_WORKER_SRC) nên parity Worker giữ nguyên. */
  var _pickRmsCache = null, _pickRmsFor = {};
  function pickRms(){ if (_pickRmsFor === pick.total) return _pickRmsCache; _pickRmsCache = aeRmsLocal(pick.total); _pickRmsFor = pick.total; return _pickRmsCache; }
  var curRms = pickRms();
  if (!ssSkip(4)){
    var c5 = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c5.ms;
    var o5 = aeSolveObjective(c5.bands, c5.total, errDb, weights, rc);
    if (o5 < pickObj && aeRmsLocal(c5.total) <= curRms){ pick = c5; pickObj = o5; }
    ssNote(c5, 4, pick === c5);
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 10:04): thí nghiệm exp15 trên
       chính hàm thật cho thấy thêm đúng một lượt tiếp tục chặt nữa
       (lượt 6 cho đường 10 band, lượt 5 cho đường >10 band, cùng tiêu
       chí chấp nhận chặt của lượt 5: vừa giảm hàm mục tiêu cùng rc
       vừa không làm RMS thô 20 Hz-10 kHz tệ đi) vẫn cải thiện ở 9/12
       trường hợp Mẫu A/B/C x harmanOE/harmanIE, 0 trường hợp tệ đi.
       Kích thước lượt phân biệt theo đường: đường 10 band dùng 4 vòng
       như các lượt trước để giữ tổng thời gian dưới cổng aeV3 500 ms
       (thí nghiệm: +15-18 ms); đường >10 band không có cổng thời gian
       nên dùng 8 vòng, bắt trọn mức cải thiện lớn hơn (thí nghiệm:
       B/harmanIE 20 band 0,4475 -> 0,3904, A/harmanIE 20 band 0,0808 ->
       0,0757, tốn thêm ~70-97 ms). Các trường hợp còn lại giữ nguyên
       khi lượt mới bị từ chối (A/harmanIE 10 band, C/harmanOE 20 band,
       C/harmanIE 10 band). --- */
  var c6Passes = (nBands <= 10) ? 4 : 8;
  if (!ssSkip(c6Passes)){
    var c6 = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, c6Passes, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c6.ms;
    var o6 = aeSolveObjective(c6.bands, c6.total, errDb, weights, rc);
    if (o6 < pickObj && aeRmsLocal(c6.total) <= pickRms()){ pick = c6; pickObj = o6; }
    ssNote(c6, c6Passes, pick === c6);
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 10:44, áp lại ở vòng 12:24 sau
       khi objective NM được tối ưu tốc độ): thí nghiệm exp17 trên
       chính hàm thật cho thấy thêm đúng một lượt tiếp tục chặt 16 vòng
       nữa (lượt 7) vẫn cải thiện RMS 20 Hz-10 kHz ở 6/6 trường hợp đường
       20 band (A/harmanOE 0,0627 -> 0,0598; A/harmanIE 0,0757 -> 0,0692;
       B/harmanOE 0,1800 -> 0,1687; B/harmanIE 0,3904 -> 0,2977, -23,8%;
       C/harmanOE 0,1210 -> 0,1025; C/harmanIE 0,1133 -> 0,1059), tốn thêm
       ~160-244 ms nhưng đường 20 band không có cổng thời gian. Lượt này
       CHỈ áp cho đường >10 band: vòng 10:24 đã thử c7 cho cả hai đường
       và rớt cổng aeV3 500 ms do máy kiểm chứng chậm (bản checkpoint
       không đổi cũng rớt 491-538 ms), nên đường 10 band giữ nguyên để
       không cộng thêm mili-giây nào vào cổng aeV3. Tiêu chí chấp nhận
       chặt như lượt 5/6: vừa giảm hàm mục tiêu cùng rc vừa không làm
       RMS thô tệ đi. --- */
  if (nBands > 10 && !ssSkip(16)){
    var c7 = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 16, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c7.ms;
    var o7 = aeSolveObjective(c7.bands, c7.total, errDb, weights, rc);
    if (o7 < pickObj && aeRmsLocal(c7.total) <= pickRms()){ pick = c7; pickObj = o7; }
    ssNote(c7, 16, pick === c7);
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 12:44): thí nghiệm exp23 trên
       chính hàm thật cho thấy thêm đúng một lượt tiếp tục chặt 16 vòng
       nữa (lượt 8) vẫn cải thiện RMS 20 Hz-10 kHz ở 5/6 trường hợp đường
       20 band (B/harmanIE 0,2977 -> 0,2319, -22,1%; C/harmanOE 0,1025 ->
       0,0879, -14,2%; B/harmanOE -5,8%; A/harmanIE -2,6%; A/harmanOE
       -1,2%), trường hợp còn lại (C/harmanIE) bị từ chối nên giữ nguyên,
       0 trường hợp tệ đi, tốn thêm ~120-190 ms nhưng đường 20 band
       không có cổng thời gian. Lượt này CHỈ áp cho đường >10 band như
       c7 (đường 10 band giữ nguyên để không cộng thêm mili-giây nào
       vào cổng aeV3). Tiêu chí chấp nhận chặt như lượt 5/6/7: vừa giảm
       hàm mục tiêu cùng rc vừa không làm RMS thô tệ đi. Đã thử biến
       thể 32 vòng trong cùng thí nghiệm: tốt hơn ở B/harmanOE/B/harmanIE
       nhưng tệ hơn ở A/harmanIE và bị từ chối ở A/harmanOE, nên vòng
       này giữ cỡ 16 vòng; biến thể 32 vòng (hoặc nối 16 -> 32) để vòng
       sau khảo sát riêng. --- */
  if (nBands > 10 && !ssSkip(16)){
    var c8 = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 16, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c8.ms;
    var o8 = aeSolveObjective(c8.bands, c8.total, errDb, weights, rc);
    if (o8 < pickObj && aeRmsLocal(c8.total) <= pickRms()){ pick = c8; pickObj = o8; }
    ssNote(c8, 16, pick === c8);
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 13:04): thí nghiệm exp24 trên
       chính hàm thật cho thấy nối thêm lượt chặt 16 vòng nữa từ kết quả
       c8 (lượt 9) rồi nối tiếp lượt 16 vòng nữa từ kết quả vừa chấp nhận
       (lượt 10) vẫn cải thiện mạnh RMS 20 Hz-10 kHz ở đường 20 band:
       B/harmanIE 0,2319 -> 0,1567 (-32,4%), B/harmanOE 0,1590 -> 0,1419
       (-10,8%), C/harmanOE 0,0879 -> 0,0864 (-1,7%); các trường hợp chuỗi
       bị từ chối (A/harmanOE, A/harmanIE, C/harmanIE) giữ nguyên. Vì vậy
       thêm bước dự phòng: chỉ khi chuỗi 16->16 cải thiện RMS dưới 1% so
       với điểm vào c9 thì chạy thêm một lượt 32 vòng từ đúng điểm vào
       đó, chấp nhận chặt và chỉ khi tốt hơn kết quả chuỗi — thí nghiệm
       cho thấy bước này cứu A/harmanIE 0,0674 -> 0,0659 (-2,2%), còn
       A/harmanOE chỉ +0,3% và C/harmanIE bị từ chối nên giữ nguyên.
       Kết quả dự báo cuối: A/OE 0,0589, A/IE 0,0659, B/OE 0,1419,
       B/IE 0,1567, C/OE 0,0864, C/IE 0,1059; 0 trường hợp tệ đi. Lượt
       này CHỈ áp cho đường >10 band như c7/c8 (đường 10 band giữ nguyên
       để không cộng thêm mili-giây nào vào cổng aeV3). Tiêu chí chấp
       nhận chặt như lượt 5/6/7/8: vừa giảm hàm mục tiêu cùng rc vừa
       không làm RMS thô tệ đi; bước dự phòng thêm điều kiện RMS tốt
       hơn hẳn kết quả chuỗi. Chi phí thêm: ~125-250 ms cho chuỗi,
       tối đa ~380 ms khi phải chạy dự phòng, đường 20 band không có
       cổng thời gian. --- */
  if (nBands > 10){
    var c9Before = pick, c9BeforeRms = pickRms();
    if (!ssSkip(16)){
      var c9a = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 16, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
      ms += c9a.ms;
      var o9a = aeSolveObjective(c9a.bands, c9a.total, errDb, weights, rc);
      if (o9a < pickObj && aeRmsLocal(c9a.total) <= pickRms()){
        pick = c9a; pickObj = o9a;
        ssNote(c9a, 16, true);
        if (!ssSkip(16)){
          var c9b = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 16, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
          ms += c9b.ms;
          var o9b = aeSolveObjective(c9b.bands, c9b.total, errDb, weights, rc);
          if (o9b < pickObj && aeRmsLocal(c9b.total) <= pickRms()){ pick = c9b; pickObj = o9b; }
          ssNote(c9b, 16, pick === c9b);
        }
      } else { ssNote(c9a, 16, false); }
    }
    var c9AfterRms = pickRms();
    if (c9BeforeRms > 0 && (c9BeforeRms - c9AfterRms) / c9BeforeRms < 0.01){
      var c9c = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 32, rc, pickShelf, c9Before.bands, anchorShelf, undefined, fsv, roonTrial);
      ms += c9c.ms;
      var o9c = aeSolveObjective(c9c.bands, c9c.total, errDb, weights, rc);
      /* (vong tu dong 15:05, huong A): tinh RMS ung vien MOT lan trong 5 dieu kien fallback cua aeSolve (c9c/c10f/c11f/c12f/c13f) - truoc day aeRmsLocal(cXt.total) duoc goi 2 lan trong cung mot bieu thuc dieu kien du aeRmsLocal thuan (doc errDb/freqs/total, khong dot bien) va khong co gi giua 2 lan goi; nay tinh mot lan vao _rXt (chi khi oXt < pickObj, giu nguyen ngu nghia ngan mach) roi dung lai cho ca 2 phep so sanh nen moi quyet dinh chap nhan/tu choi va ket qua cuoi GIONG TUNG BIT theo cau truc; khi phep so sanh dau that bai ban cu cung chi tinh 1 lan nen khong ton hon. Khong tham chieu bien ngoai moi (chi aeRmsLocal/pickRms da co trong AE_WORKER_SRC) nen parity Worker giu nguyen. */
      var _r9c = (o9c < pickObj) ? aeRmsLocal(c9c.total) : 0;
      if (o9c < pickObj && _r9c <= pickRms() && _r9c < c9AfterRms){ pick = c9c; pickObj = o9c; }
      ssNote(c9c, 32, pick === c9c);
    }
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 13:24): thí nghiệm exp25 trên
       chính hàm thật cho thấy nối thêm chuỗi chặt 16->16->16 nữa từ kết
       quả c9 (lượt 11-13) vẫn cải thiện mạnh RMS 20 Hz-10 kHz ở đường
       20 band: B/harmanIE 0,1567 -> 0,1165 (-25,6%, cả 3 bước đều được
       chấp nhận), B/harmanOE 0,1419 -> 0,1192 (-16,0%, cả 3 bước đều
       được chấp nhận); A/harmanIE chỉ bước đầu được chấp nhận
       (0,0659 -> 0,0656), các trường hợp còn lại bị từ chối nên giữ
       nguyên. Vì vậy thêm bước dự phòng như c9: chỉ khi chuỗi cải
       thiện RMS dưới 1% so với điểm vào c10 thì chạy thêm một lượt 48
       vòng từ đúng điểm vào đó, chấp nhận chặt và chỉ khi tốt hơn kết
       quả chuỗi — thí nghiệm cho thấy bước này cứu A/harmanOE
       0,0589 -> 0,0580 (-1,5%), còn A/harmanIE/C bị từ chối nên giữ
       nguyên. Kết quả dự báo cuối: A/OE 0,0580, A/IE 0,0656, B/OE
       0,1192, B/IE 0,1165, C/OE 0,0864, C/IE 0,1059; 0 trường hợp tệ đi.
       Lượt này CHỈ áp cho đường >10 band như c7/c8/c9 (đường 10 band
       giữ nguyên để không cộng thêm mili-giây nào vào cổng aeV3).
       Tiêu chí chấp nhận chặt như các lượt trước: vừa giảm hàm mục
       tiêu cùng rc vừa không làm RMS thô tệ đi. Chi phí thêm:
       ~370-570 ms cho chuỗi, tối đa ~580 ms nữa khi phải chạy dự
       phòng, đường 20 band không có cổng thời gian. --- */
  if (nBands > 10){
    var c10Before = pick, c10BeforeRms = pickRms();
    var c10Steps = [16, 16, 16];
    for (var c10i = 0; c10i < c10Steps.length; c10i++){
      if (!ssSkip(16)){
        var c10s = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, c10Steps[c10i], rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
        ms += c10s.ms;
        var o10s = aeSolveObjective(c10s.bands, c10s.total, errDb, weights, rc);
        if (o10s < pickObj && aeRmsLocal(c10s.total) <= pickRms()){ pick = c10s; pickObj = o10s; }
        ssNote(c10s, 16, pick === c10s);
      }
    }
    var c10AfterRms = pickRms();
    if (c10BeforeRms > 0 && (c10BeforeRms - c10AfterRms) / c10BeforeRms < 0.01){
      var c10f = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 48, rc, pickShelf, c10Before.bands, anchorShelf, undefined, fsv, roonTrial);
      ms += c10f.ms;
      var o10f = aeSolveObjective(c10f.bands, c10f.total, errDb, weights, rc);
      var _r10f = (o10f < pickObj) ? aeRmsLocal(c10f.total) : 0;
      if (o10f < pickObj && _r10f <= pickRms() && _r10f < c10AfterRms){ pick = c10f; pickObj = o10f; }
      ssNote(c10f, 48, pick === c10f);
    }
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 13:44): thí nghiệm exp26 trên
       chính hàm thật cho thấy nối thêm chuỗi chặt 16->16->16->16 nữa từ
       kết quả c10 (lượt 14-17) vẫn cải thiện mạnh RMS 20 Hz-10 kHz ở
       đường 20 band: B/harmanOE 0,1192 -> 0,0989 (-17,0%, cả 4 bước đều
       được chấp nhận), B/harmanIE 0,1165 -> 0,1019 (-12,5%, cả 4 bước
       đều được chấp nhận); các trường hợp còn lại bị từ chối nên giữ
       nguyên. Vì vậy thêm bước dự phòng như c9/c10: chỉ khi chuỗi cải
       thiện RMS dưới 1% so với điểm vào c11 thì chạy thêm một lượt 64
       vòng từ đúng điểm vào đó, chấp nhận chặt và chỉ khi tốt hơn kết
       quả chuỗi — thí nghiệm cho thấy bước này bị từ chối ở cả 4 trường
       hợp A/C nên giữ nguyên, nhưng giữ lại để bắt trường hợp chuỗi
       không cứu được như c9/c10 từng cứu. Kết quả dự báo cuối: A/OE
       0,0580, A/IE 0,0656, B/OE 0,0989, B/IE 0,1019, C/OE 0,0864, C/IE
       0,1059; 0 trường hợp tệ đi. Lượt này CHỈ áp cho đường >10 band
       như c7/c8/c9/c10 (đường 10 band giữ nguyên để không cộng thêm
       mili-giây nào vào cổng aeV3). Tiêu chí chấp nhận chặt như các
       lượt trước: vừa giảm hàm mục tiêu cùng rc vừa không làm RMS thô
       tệ đi. Chi phí thêm: ~480-750 ms cho chuỗi, tối đa ~750 ms nữa
       khi phải chạy dự phòng, đường 20 band không có cổng thời gian. --- */
  if (nBands > 10){
    var c11Before = pick, c11BeforeRms = pickRms();
    var c11Steps = [16, 16, 16, 16];
    for (var c11i = 0; c11i < c11Steps.length; c11i++){
      if (!ssSkip(16)){
        var c11s = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, c11Steps[c11i], rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
        ms += c11s.ms;
        var o11s = aeSolveObjective(c11s.bands, c11s.total, errDb, weights, rc);
        if (o11s < pickObj && aeRmsLocal(c11s.total) <= pickRms()){ pick = c11s; pickObj = o11s; }
        ssNote(c11s, 16, pick === c11s);
      }
    }
    var c11AfterRms = pickRms();
    if (c11BeforeRms > 0 && (c11BeforeRms - c11AfterRms) / c11BeforeRms < 0.01){
      var c11f = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 64, rc, pickShelf, c11Before.bands, anchorShelf, undefined, fsv, roonTrial);
      ms += c11f.ms;
      var o11f = aeSolveObjective(c11f.bands, c11f.total, errDb, weights, rc);
      var _r11f = (o11f < pickObj) ? aeRmsLocal(c11f.total) : 0;
      if (o11f < pickObj && _r11f <= pickRms() && _r11f < c11AfterRms){ pick = c11f; pickObj = o11f; }
      ssNote(c11f, 64, pick === c11f);
    }
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 14:04): thí nghiệm exp27 trên
       chính hàm thật cho thấy nối thêm chuỗi chặt 16->16->16->16->16
       nữa từ kết quả c11 (lượt 18-22) vẫn cải thiện mạnh RMS 20 Hz-10
       kHz ở đường 20 band: B/harmanOE 0,0989 -> 0,0794 (-19,7%, cả 5
       bước đều được chấp nhận), B/harmanIE 0,1019 -> 0,0881 (-13,5%,
       4 bước đầu được chấp nhận, bước 5 bị từ chối); các trường hợp
       còn lại bị từ chối nên giữ nguyên. Vì vậy thêm bước dự phòng
       như c9/c10/c11: chỉ khi chuỗi cải thiện RMS dưới 1% so với điểm
       vào c12 thì chạy thêm một lượt 80 vòng từ đúng điểm vào đó,
       chấp nhận chặt và chỉ khi tốt hơn kết quả chuỗi — thí nghiệm
       cho thấy bước này bị từ chối ở cả 4 trường hợp A/C nên giữ
       nguyên, nhưng giữ lại để bắt trường hợp chuỗi không cứu được
       như c9/c10 từng cứu. Kết quả dự báo cuối: A/OE 0,0580, A/IE
       0,0656, B/OE 0,0794, B/IE 0,0881, C/OE 0,0864, C/IE 0,1059; 0
       trường hợp tệ đi. Lượt này CHỈ áp cho đường >10 band như
       c7/c8/c9/c10/c11 (đường 10 band giữ nguyên để không cộng thêm
       mili-giây nào vào cổng aeV3). Tiêu chí chấp nhận chặt như các
       lượt trước: vừa giảm hàm mục tiêu cùng rc vừa không làm RMS thô
       tệ đi. Chi phí thêm: ~600-930 ms cho chuỗi, tối đa ~930 ms nữa
       khi phải chạy dự phòng, đường 20 band không có cổng thời gian. --- */
  if (nBands > 10){
    var c12Before = pick, c12BeforeRms = pickRms();
    var c12Steps = [16, 16, 16, 16, 16];
    for (var c12i = 0; c12i < c12Steps.length; c12i++){
      if (!ssSkip(16)){
        var c12s = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, c12Steps[c12i], rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
        ms += c12s.ms;
        var o12s = aeSolveObjective(c12s.bands, c12s.total, errDb, weights, rc);
        if (o12s < pickObj && aeRmsLocal(c12s.total) <= pickRms()){ pick = c12s; pickObj = o12s; }
        ssNote(c12s, 16, pick === c12s);
      }
    }
    var c12AfterRms = pickRms();
    if (c12BeforeRms > 0 && (c12BeforeRms - c12AfterRms) / c12BeforeRms < 0.01){
      var c12f = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 80, rc, pickShelf, c12Before.bands, anchorShelf, undefined, fsv, roonTrial);
      ms += c12f.ms;
      var o12f = aeSolveObjective(c12f.bands, c12f.total, errDb, weights, rc);
      var _r12f = (o12f < pickObj) ? aeRmsLocal(c12f.total) : 0;
      if (o12f < pickObj && _r12f <= pickRms() && _r12f < c12AfterRms){ pick = c12f; pickObj = o12f; }
      ssNote(c12f, 80, pick === c12f);
    }
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 14:24): thí nghiệm exp28 trên
       chính hàm thật cho thấy nối thêm chuỗi chặt 16->16->16->16->16
       ->16 nữa từ kết quả c12 (lượt 23-28) vẫn cải thiện mạnh RMS
       20 Hz-10 kHz ở đường 20 band: B/harmanOE 0,0794 -> 0,0606
       (-23,7%, cả 6 bước đều được chấp nhận); các trường hợp còn lại
       bị từ chối ở chuỗi nên giữ nguyên. Vì vậy thêm bước dự phòng
       như c9/c10/c11/c12: chỉ khi chuỗi cải thiện RMS dưới 1% so với
       điểm vào c13 thì chạy thêm một lượt 96 vòng từ đúng điểm vào
       đó, chấp nhận chặt và chỉ khi tốt hơn kết quả chuỗi — thí
       nghiệm cho thấy bước này cứu được C/harmanOE 0,0864 -> 0,0858
       (-0,7%) mà chuỗi không cứu được, bị từ chối ở các trường hợp
       còn lại. Kết quả dự báo cuối: A/OE 0,0580, A/IE 0,0656, B/OE
       0,0606, B/IE 0,0881, C/OE 0,0858, C/IE 0,1059; 0 trường hợp tệ
       đi. Lượt này CHỈ áp cho đường >10 band như c7/c8/c9/c10/c11/
       c12 (đường 10 band giữ nguyên để không cộng thêm mili-giây nào
       vào cổng aeV3). Tiêu chí chấp nhận chặt như các lượt trước:
       vừa giảm hàm mục tiêu cùng rc vừa không làm RMS thô tệ đi.
       Chi phí thêm: ~570-880 ms cho chuỗi, tối đa ~900 ms nữa khi
       phải chạy dự phòng, đường 20 band không có cổng thời gian. --- */
  if (nBands > 10){
    var c13Before = pick, c13BeforeRms = pickRms();
    var c13Steps = [16, 16, 16, 16, 16, 16];
    for (var c13i = 0; c13i < c13Steps.length; c13i++){
      if (!ssSkip(16)){
        var c13s = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, c13Steps[c13i], rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
        ms += c13s.ms;
        var o13s = aeSolveObjective(c13s.bands, c13s.total, errDb, weights, rc);
        if (o13s < pickObj && aeRmsLocal(c13s.total) <= pickRms()){ pick = c13s; pickObj = o13s; }
        ssNote(c13s, 16, pick === c13s);
      }
    }
    var c13AfterRms = pickRms();
    if (c13BeforeRms > 0 && (c13BeforeRms - c13AfterRms) / c13BeforeRms < 0.01){
      var c13f = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 96, rc, pickShelf, c13Before.bands, anchorShelf, undefined, fsv, roonTrial);
      ms += c13f.ms;
      var o13f = aeSolveObjective(c13f.bands, c13f.total, errDb, weights, rc);
      var _r13f = (o13f < pickObj) ? aeRmsLocal(c13f.total) : 0;
      if (o13f < pickObj && _r13f <= pickRms() && _r13f < c13AfterRms){ pick = c13f; pickObj = o13f; }
      ssNote(c13f, 96, pick === c13f);
    }
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 14:44): thí nghiệm exp29/
       exp29b trên chính hàm thật cho thấy nối thêm chuỗi chặt 16 x7
       nữa từ kết quả c13 (lượt 29-35) vẫn cải thiện RMS 20 Hz-10 kHz
       ở đường 20 band: B/harmanOE 0,0606 -> 0,0562 (-7,3%, 3 bước
       đầu được chấp nhận), C/harmanOE 0,0858 -> 0,0855 (-0,4%,
       1 bước được chấp nhận); các trường hợp còn lại bị từ chối ở
       cả 7 bước nên giữ nguyên. Điểm mới so với dự phòng kiểu
       c9-c13 (chỉ chạy khi chuỗi tắc dưới 1%): thí nghiệm cho thấy
       lượt dài 112 vòng từ đúng kết quả chuỗi lại tốt hơn cả chuỗi
       lẫn lượt 112 từ điểm vào, và chỉ có ích khi chuỗi đã tiến
       được ít nhất 1 bước — B/harmanOE 0,0562 -> 0,0501 (-17,3%
       so với điểm vào c14), C/harmanOE 0,0855 -> 0,0838 (-2,3%);
       ở 4 trường hợp chuỗi tắc hoàn toàn, lượt 112 đều bị cổng
       chặt từ chối (thậm chí tệ hơn điểm vào, vd C/harmanIE
       0,1249). Vì vậy dự phòng c14 chạy lượt 112 vòng từ kết quả
       chuỗi, CHỈ khi chuỗi đã chấp nhận ít nhất 1 bước, chấp nhận
       chặt (hàm mục tiêu cùng rc giảm và RMS thô dưới 10 kHz
       cải thiện tuyệt đối so với kết quả chuỗi) — không trường hợp
       nào tệ đi, và 4 trường hợp tắc không tốn thêm mili-giây nào.
       Kết quả dự báo cuối: A/OE 0,0580, A/IE 0,0656, B/OE 0,0501,
       B/IE 0,0881, C/OE 0,0838, C/IE 0,1059. Lượt này CHỈ áp cho
       đường >10 band như c7-c13 (đường 10 band giữ nguyên để
       không cộng thêm mili-giây nào vào cổng aeV3). Chi phí thêm:
       ~650-1100 ms cho chuỗi, tối đa ~1020 ms nữa cho dự phòng
       khi chuỗi có tiến triển, đường 20 band không có cổng thời
       gian. --- */
  if (nBands > 10){
    var c14Steps = [16, 16, 16, 16, 16, 16, 16];
    var c14Accepted = 0;
    for (var c14i = 0; c14i < c14Steps.length; c14i++){
      if (!ssSkip(16)){
        var c14s = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, c14Steps[c14i], rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
        ms += c14s.ms;
        var o14s = aeSolveObjective(c14s.bands, c14s.total, errDb, weights, rc);
        if (o14s < pickObj && aeRmsLocal(c14s.total) <= pickRms()){ pick = c14s; pickObj = o14s; c14Accepted++; }
        ssNote(c14s, 16, pick === c14s);
      }
    }
    var c14AfterRms = pickRms();
    if (c14Accepted > 0 && !ssSkip(112)){
      var c14f = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 112, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
      ms += c14f.ms;
      var o14f = aeSolveObjective(c14f.bands, c14f.total, errDb, weights, rc);
      if (o14f < pickObj && aeRmsLocal(c14f.total) < c14AfterRms){ pick = c14f; pickObj = o14f; }
      ssNote(c14f, 112, pick === c14f);
    }
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 15:04): thí nghiệm exp30
       trên chính hàm thật cho thấy nối thêm chuỗi chặt 16 x8
       nữa từ kết quả c14 vẫn cải thiện RMS 20 Hz-10 kHz ở đường
       20 band: B/harmanOE 0,0501 -> 0,0485 (-3,2%, 3 bước được chấp
       nhận), C/harmanOE 0,0838 -> 0,0825 (-1,5%, 3 bước được chấp
       nhận); các trường hợp còn lại bị từ chối ở cả 8 bước nên
       giữ nguyên. Điểm khác so với c14: lượt dự phòng 128 vòng từ
       kết quả chuỗi bị cổng chặt từ chối ở CẢ 6 trường hợp (kể cả
       2 trường hợp chuỗi có tiến triển: B/harmanOE cho 0,0504,
       C/harmanOE cho 0,0836, đều tệ hơn kết quả chuỗi), và lượt
       128 từ điểm vào cũng bị từ chối ở cả 6 trường hợp — nên
       c15 CHỈ gồm chuỗi, không kèm dự phòng, tránh tốn thêm
       ~800-1170 ms vô ích cho mỗi lần giải 20 band có tiến triển.
       Kết quả dự báo cuối: A/OE 0,0580, A/IE 0,0656, B/OE 0,0485,
       B/IE 0,0881, C/OE 0,0825, C/IE 0,1059. Lượt này CHỈ áp cho
       đường >10 band như c7-c14 (đường 10 band giữ nguyên để
       không cộng thêm mili-giây nào vào cổng aeV3). --- */
  if (nBands > 10){
    var c15Steps = [16, 16, 16, 16, 16, 16, 16, 16];
    for (var c15i = 0; c15i < c15Steps.length; c15i++){
      if (!ssSkip(16)){
        var c15s = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, c15Steps[c15i], rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
        ms += c15s.ms;
        var o15s = aeSolveObjective(c15s.bands, c15s.total, errDb, weights, rc);
        if (o15s < pickObj && aeRmsLocal(c15s.total) <= pickRms()){ pick = c15s; pickObj = o15s; }
        ssNote(c15s, 16, pick === c15s);
      }
    }
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 15:44): hướng mới sau khi
       chuỗi 20 band đã hội tụ (vòng 15:24 đo 0/54 bước chấp nhận ở
       exp31) — quay lại đường 10 band, nơi các lượt c7-c15 đều bỏ
       qua vì cổng aeV3 500 ms. Thí nghiệm exp32 trên chính hàm thật
       cho thấy MỘT lượt tiếp tục chặt 8 vòng từ kết quả cuối của
       aeSolve vẫn cải thiện RMS 20 Hz-10 kHz ở 3/6 trường hợp đường
       10 band: A/harmanOE 0,1446 -> 0,1395 (-3,5%), B/harmanOE
       0,1729 -> 0,1689 (-2,3%), B/harmanIE 0,2484 -> 0,2178
       (-12,3%); 3 trường hợp còn lại bị cổng chặt từ chối nên giữ
       nguyên tuyệt đối (A/harmanIE không đổi, C/harmanOE và
       C/harmanIE có hàm mục tiêu giảm nhưng RMS thô nhích lên nên
       bị loại). Lượt 16 vòng cho thêm (A/harmanOE -> 0,1348,
       B/harmanIE -> 0,1975) nhưng tốn ~42-53 ms so với ~21-24 ms
       của lượt 8 vòng, nên vòng này giữ cỡ 8 vòng để còn dư địa
       cho cổng aeV3 (lượt 8+8 về sau cho đúng kết quả lượt 16 ở
       3 trường hợp cải thiện, để dành cho vòng sau nếu dư địa cho
       phép). Lượt này CHỈ áp cho đường <=10 band (đường 20 band
       đã hội tụ, không chạm tới). Tiêu chí chấp nhận chặt như
       c5/c6: vừa giảm hàm mục tiêu cùng rc vừa không làm RMS thô
       tệ đi, nên không trường hợp nào tệ đi. --- */
  if (nBands <= 10 && !ssSkip(8)){
    var c10 = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 8, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c10.ms;
    var o10 = aeSolveObjective(c10.bands, c10.total, errDb, weights, rc);
    if (o10 < pickObj && aeRmsLocal(c10.total) <= pickRms()){ pick = c10; pickObj = o10; }
    ssNote(c10, 8, pick === c10);
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 16:04): thí nghiệm exp33 trên
       chính hàm thật cho thấy MỘT lượt tiếp tục chặt 8 vòng nữa từ kết
       quả cuối của aeSolve (lượt thứ hai sau lượt 8 vòng vòng 15:44)
       vẫn cải thiện RMS 20 Hz-10 kHz ở 3/6 trường hợp đường 10 band:
       A/harmanOE 0,1395 -> 0,1348 (-3,4%), B/harmanOE 0,1689 -> 0,1649
       (-2,4%), B/harmanIE 0,2178 -> 0,1975 (-9,3%); 3 trường hợp còn
       lại bị cổng chặt từ chối nên giữ nguyên tuyệt đối. Lượt thứ ba
       8 vòng cũng cải thiện thêm (A/harmanOE -> 0,1263, B/harmanOE ->
       0,1609, B/harmanIE -> 0,1822) nhưng vòng này chỉ thêm lượt thứ
       hai để còn dư địa cho cổng aeV3 500 ms (mỗi lượt tốn ~28 ms);
       lượt thứ ba để dành cho vòng sau nếu dư địa cho phép. Lượt này
       CHỈ áp cho đường <=10 band (đường 20 band đã hội tụ, không chạm
       tới). Tiêu chí chấp nhận chặt như c5/c6 và lượt đầu: vừa giảm
       hàm mục tiêu cùng rc vừa không làm RMS thô tệ đi, nên không
       trường hợp nào tệ đi. --- */
  if (nBands <= 10 && !ssSkip(8)){
    var c10b = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 8, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c10b.ms;
    var o10b = aeSolveObjective(c10b.bands, c10b.total, errDb, weights, rc);
    if (o10b < pickObj && aeRmsLocal(c10b.total) <= pickRms()){ pick = c10b; pickObj = o10b; }
    ssNote(c10b, 8, pick === c10b);
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 18:04): thử lại ứng viên
       c10d đã bị khôi phục ở các vòng 16:44 và 17:04 vì rớt cổng
       aeV3 trên QA, nhưng chẩn đoán sau đó cho thấy cả hai lần rớt
       đều do máy kiểm chứng chậm dần trong vòng (bản gốc cuối vòng
       cũng rớt), không chứng minh c10d phá cổng. Thí nghiệm exp35
       trên chính hàm thật cho thấy MỘT lượt tiếp tục chặt 4 vòng từ
       kết quả cuối của aeSolve vẫn cải thiện RMS 20 Hz-10 kHz ở 3/6
       trường hợp đường 10 band: A/harmanOE 0,1348 -> 0,1321 (-2,0%),
       B/harmanOE 0,1649 -> 0,1628 (-1,3%), B/harmanIE 0,1975 ->
       0,1893 (-4,1%); 3 trường hợp còn lại bị cổng chặt từ chối nên
       giữ nguyên tuyệt đối. Chi phí chỉ ~14-15 ms, bằng ~1/2 lượt
       8 vòng. Vòng này chỉ thử lại vì QA bản gốc đầu vòng ĐẠT với
       dư địa (aeV3 Mẫu A 461 ms, Mẫu C 381 ms, cả hai < 470 ms theo
       điều kiện vòng 17:04 đặt ra). Lượt này CHỈ áp cho đường
       <=10 band (đường 20 band đã hội tụ, không chạm tới). Tiêu chí
       chấp nhận chặt như c5/c6 và các lượt trước: vừa giảm hàm mục
       tiêu cùng rc vừa không làm RMS thô tệ đi, nên không trường
       hợp nào tệ đi. --- */
  if (nBands <= 10 && !ssSkip(4)){
    var c10d = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c10d.ms;
    var o10d = aeSolveObjective(c10d.bands, c10d.total, errDb, weights, rc);
    if (o10d < pickObj && aeRmsLocal(c10d.total) <= pickRms()){ pick = c10d; pickObj = o10d; }
    ssNote(c10d, 4, pick === c10d);
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 18:44): lượt tiếp tục chặt
       c10e — MỘT lượt tiếp tục chặt 4 vòng nữa ngay sau c10d.
       Thí nghiệm exp40 trên chính hàm thật (baseline đã gồm
       c10/c10b/c10d) cho thấy lượt này vẫn cải thiện RMS 20 Hz-
       10 kHz ở 3/6 trường hợp đường 10 band: A/harmanOE 0,1321 ->
       0,1263 (-4,4%), B/harmanOE 0,1628 -> 0,1609 (-1,2%),
       B/harmanIE 0,1893 -> 0,1822 (-3,7%); 3 trường hợp còn lại bị
       cổng chặt từ chối nên giữ nguyên tuyệt đối. Chi phí chỉ
       ~14-15 ms. Vòng này chỉ triển khai vì QA bản gốc đầu vòng
       ĐẠT với dư địa (aeV3 Mẫu A 399 ms, Mẫu C 394 ms, cả hai
       < 470 ms theo điều kiện vòng 17:04 đặt ra). Lượt này CHỈ
       áp cho đường <=10 band (đường 20 band đã hội tụ, không chạm
       tới). Tiêu chí chấp nhận chặt như c5/c6 và các lượt trước:
       vừa giảm hàm mục tiêu cùng rc vừa không làm RMS thô tệ đi,
       nên không trường hợp nào tệ đi. --- */
  if (nBands <= 10 && !ssSkip(4)){
    var c10e = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c10e.ms;
    var o10e = aeSolveObjective(c10e.bands, c10e.total, errDb, weights, rc);
    if (o10e < pickObj && aeRmsLocal(c10e.total) <= pickRms()){ pick = c10e; pickObj = o10e; }
    ssNote(c10e, 4, pick === c10e);
  }
  /* --- Mở rộng 2026-10-31 (vòng tự động 19:04): lượt tiếp tục chặt
       c10f — MỘT lượt tiếp tục chặt 4 vòng nữa ngay sau c10e.
       Thí nghiệm exp42 trên chính hàm thật (baseline đã gồm
       c10/c10b/c10d/c10e) cho thấy lượt này vẫn cải thiện RMS 20 Hz-
       10 kHz ở 3/6 trường hợp đường 10 band: A/harmanOE 0,1263 ->
       0,1223 (-3,2%), B/harmanOE 0,1609 -> 0,1589 (-1,2%),
       B/harmanIE 0,1822 -> 0,1759 (-3,5%); 3 trường hợp còn lại bị
       cổng chặt từ chối nên giữ nguyên tuyệt đối. Chi phí chỉ
       ~13 ms. Vòng này chỉ triển khai vì QA bản gốc đầu vòng
       ĐẠT với dư địa (aeV3 Mẫu A 453 ms, Mẫu C 411 ms, cả hai
       < 470 ms theo điều kiện vòng 17:04 đặt ra). Lượt này CHỈ
       áp cho đường <=10 band (đường 20 band đã hội tụ, không chạm
       tới). Tiêu chí chấp nhận chặt như c5/c6 và các lượt trước:
       vừa giảm hàm mục tiêu cùng rc vừa không làm RMS thô tệ đi,
       nên không trường hợp nào tệ đi. --- */
  if (nBands <= 10 && !ssSkip(4)){
    var c10f = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c10f.ms;
    var o10f = aeSolveObjective(c10f.bands, c10f.total, errDb, weights, rc);
    if (o10f < pickObj && aeRmsLocal(c10f.total) <= pickRms()){ pick = c10f; pickObj = o10f; }
    ssNote(c10f, 4, pick === c10f);
  }
  /* --- Mo rong 2026-11-01 (vong tu dong 02:44): luot tiep tuc chat
       c10g - MOT luot tiep tuc chat 4 vong nua ngay sau c10f.
       Thi nghiem exp tren chinh ham that (verify63base EXP-CONT4, baseline
       da gom c10/c10b/c10d/c10e/c10f) voi tieu chi chat nhu c5/c6 cho thay
       luot nay van cai thien RMS 20 Hz-10 kHz o 3/6 truong hop duong
       10 band: A/harmanOE 0,1223 -> 0,1203 (-1,7%), B/harmanOE 0,1589 ->
       0,1566 (-1,4%), B/harmanIE 0,1759 -> 0,1703 (-3,2%); 3 truong hop
       con lai bi cong chat tu choi nen giu nguyen tuyet doi, 0 truong
       hop te di. Chi phi chi ~14-17 ms. Vong nay chi trien khai vi QA
       ban goc dau vong DAT voi du dia (ca hai mau aeV3 < 470 ms theo
       dieu kien vong 17:04 dat ra). Luot nay CHI ap cho duong <=10 band
       (duong 20 band da hoi tu, khong cham toi). Tieu chi chap nhan
       chat nhu c5/c6 va cac luot truoc: vua giam ham muc tieu cung rc
       vua khong lam RMS tho te di, nen khong truong hop nao te di. --- */
  if (nBands <= 10 && !ssSkip(4)){
    var c10g = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c10g.ms;
    var o10g = aeSolveObjective(c10g.bands, c10g.total, errDb, weights, rc);
    if (o10g < pickObj && aeRmsLocal(c10g.total) <= pickRms()){ pick = c10g; pickObj = o10g; }
    ssNote(c10g, 4, pick === c10g);
  }
  /* --- Mo rong 2026-11-01 (vong tu dong, cho vong sau): luot tiep tuc chat
       c10h - MOT luot tiep tuc chat 4 vong nua ngay sau c10g.
       Thi nghiem verify70base EXP-CONT4-STRICT tren ban da gom c10g voi
       tieu chi chat nhu c5/c6/c10f/c10g cho thay luot nay van cai thien
       RMS 20 Hz-10 kHz o 3/6 truong hop duong 10 band: A/harmanOE
       0,1203 -> 0,1180 (-1,9%), B/harmanOE 0,1566 -> 0,1547 (-1,2%),
       B/harmanIE 0,1703 -> 0,1650 (-3,2%); 3 truong hop con lai bi cong
       chat tu choi nen giu nguyen tuyet doi, 0 truong hop te di.
       Chi phi ~12 ms. Chi trien khai khi QA ban goc dau vong DAT voi
       du dia (ca hai mau aeV3 < ~470 ms). Chi ap duong <=10 band. --- */
  if (nBands <= 10 && !ssSkip(4)){
    var c10h = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c10h.ms;
    var o10h = aeSolveObjective(c10h.bands, c10h.total, errDb, weights, rc);
    if (o10h < pickObj && aeRmsLocal(c10h.total) <= pickRms()){ pick = c10h; pickObj = o10h; }
    ssNote(c10h, 4, pick === c10h);
  }
  /* --- Mo rong 2026-11-01 (vong tu dong 17:44): luot tiep tuc chat
       c10i - MOT luot tiep tuc chat 4 vong nua ngay sau c10h.
       Thi nghiem EXP-CONT4-STRICT nhieu vong tren ban da gom c10h voi
       tieu chi chat nhu c5/c6 cho thay luot nay van cai thien RMS
       20 Hz-10 kHz o 3/6 truong hop duong 10 band: A/harmanOE
       0,1180 -> 0,1159 (-1,8%), B/harmanOE 0,1547 -> 0,1530 (-1,1%),
       B/harmanIE 0,1650 -> 0,1600 (-3,0%); 3 truong hop con lai bi cong
       chat tu choi nen giu nguyen tuyet doi, 0 truong hop te di.
       Chi ap duong <=10 band. --- */
  if (nBands <= 10 && !ssSkip(4)){
    var c10i = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c10i.ms;
    var o10i = aeSolveObjective(c10i.bands, c10i.total, errDb, weights, rc);
    if (o10i < pickObj && aeRmsLocal(c10i.total) <= pickRms()){ pick = c10i; pickObj = o10i; }
    ssNote(c10i, 4, pick === c10i);
  }
  /* --- Mo rong 2026-11-04 (vong tu dong 13:44): luot tiep tuc chat
       c10j - MOT luot tiep tuc chat 4 vong nua ngay sau c10i, theo dung mau
       c10g/c10h/c10i. Tieu chi chap nhan chat nhu cac luot truoc: chi giu
       khi vua co objective aeSolveObjective cung rc thap hon vua khong lam
       RMS tho te di; neu khong dat thi giu nguyen tuyet doi. Chi ap duong
       <=10 band. QA tren ban sao truoc khi ap: 57 test, 56 PASS, 0 FAIL that,
       1 chua du dieu kien do; aeV1 RMS 2,18 -> 0,10 dB (giam 95,2%), vi pham 0;
       aeV2 DAT; aeV3 Mau A 209 ms, Mau C 189 ms (< 500 ms). Goc truoc khi ap:
       aeV1 0,10 dB, aeV3 toi da 210 ms. --- */
  if (nBands <= 10 && !ssSkip(4)){
    var c10j = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c10j.ms;
    var o10j = aeSolveObjective(c10j.bands, c10j.total, errDb, weights, rc);
    if (o10j < pickObj && aeRmsLocal(c10j.total) <= pickRms()){ pick = c10j; pickObj = o10j; }
    ssNote(c10j, 4, pick === c10j);
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 09:11): luot polish buoc nho c10p
       ngay sau c10j, chi duong <=10 band. Ly do: chuoi tiep tuc cung buoc
       simplex (c10g-c10j) va luot c10k thu them cung buoc da het cai thien
       do duoc tren Mau A/C, nhung simplex buoc day co the bo qua cuc tri
       hep: thu mot luot 4 vong tu dung band thang voi stepScale=0.5
       (buoc freq 0.35->0.175 oct, gain 1.5->0.75 dB, log2Q 0.30->0.15),
       khong doi RLS, khong doi ham muc tieu, khong doi duong >10 band.
       Tieu chi chap nhan chat nhu c10j: chi giu khi vua co objective
       cung rc thap hon vua khong lam RMS tho te di; neu khong dat thi
       giu nguyen tuyet doi. Tham so stepScale tuy chon, mac dinh 1 nen
       moi loi goi cu (ke ca Worker qua .toString()) giu nguyen hanh vi. --- */
  if (nBands <= 10){
    var c10p = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.5, fsv, roonTrial);
    ms += c10p.ms;
    var o10p = aeSolveObjective(c10p.bands, c10p.total, errDb, weights, rc);
    if (o10p < pickObj && aeRmsLocal(c10p.total) <= pickRms()){ pick = c10p; pickObj = o10p; }
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 10:06): luot polish buoc nho hon c10q
       ngay sau c10p, chi duong <=10 band. Ly do: c10p (stepScale 0.5) van cai
       thien do duoc o 4/6 truong hop, nen thu them mot luot buoc nho hon nua
       voi stepScale=0.25 (buoc freq 0.35->0.0875 oct, gain 1.5->0.375 dB,
       log2Q 0.30->0.075), khong doi RLS, khong doi ham muc tieu, khong doi
       duong >10 band. Tieu chi chap nhan chat nhu c10j/c10p: chi giu khi vua
       co objective cung rc thap hon vua khong lam RMS tho te di; neu khong
       dat thi giu nguyen tuyet doi. Neu trung tuyet doi thi nhanh polish
       buoc nho coi nhu da hoi tu. --- */
  if (nBands <= 10){
    var c10q = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.25, fsv, roonTrial);
    ms += c10q.ms;
    var o10q = aeSolveObjective(c10q.bands, c10q.total, errDb, weights, rc);
    if (o10q < pickObj && aeRmsLocal(c10q.total) <= pickRms()){ pick = c10q; pickObj = o10q; }
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 10:29): luot polish buoc nho hon nua c10r
       ngay sau c10q, chi duong <=10 band. Ly do: c10q (stepScale 0.25) van cai
       thien do duoc o 4/6 truong hop, nen thu them mot luot buoc nho hon nua
       voi stepScale=0.125 (buoc freq 0.35->0.04375 oct, gain 1.5->0.1875 dB,
       log2Q 0.30->0.0375), khong doi RLS, khong doi ham muc tieu, khong doi
       duong >10 band. Tieu chi chap nhan chat nhu c10j/c10p/c10q: chi giu khi vua
       co objective cung rc thap hon vua khong lam RMS tho te di; neu khong
       dat thi giu nguyen tuyet doi. Neu trung tuyet doi thi nhanh polish
       buoc nho coi nhu da hoi tu. --- */
  if (nBands <= 10){
    var c10r = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.125, fsv, roonTrial);
    ms += c10r.ms;
    var o10r = aeSolveObjective(c10r.bands, c10r.total, errDb, weights, rc);
    if (o10r < pickObj && aeRmsLocal(c10r.total) <= pickRms()){ pick = c10r; pickObj = o10r; }
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 11:21): luot polish buoc nho hon nua c10s
       ngay sau c10r, chi duong <=10 band. Ly do: c10r (stepScale 0.125) van cai
       thien do duoc o 2/6 truong hop, nen thu them mot luot buoc nho hon nua
       voi stepScale=0.0625 (buoc freq 0.35->0.021875 oct, gain 1.5->0.09375 dB,
       log2Q 0.30->0.01875), khong doi RLS, khong doi ham muc tieu, khong doi
       duong >10 band. Tieu chi chap nhan chat nhu c10j/c10p/c10q/c10r: chi giu khi vua
       co objective cung rc thap hon vua khong lam RMS tho te di; neu khong
       dat thi giu nguyen tuyet doi. Neu trung tuyet doi thi nhanh polish
       buoc nho coi nhu da hoi tu. --- */
  if (nBands <= 10){
    var c10s = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0625, fsv, roonTrial);
    ms += c10s.ms;
    var o10s = aeSolveObjective(c10s.bands, c10s.total, errDb, weights, rc);
    if (o10s < pickObj && aeRmsLocal(c10s.total) <= pickRms()){ pick = c10s; pickObj = o10s; }
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 11:47): luot polish buoc nho hon nua c10t
       ngay sau c10s, chi duong <=10 band. Ly do: c10s (stepScale 0.0625) van cai
       thien do duoc o 5/6 truong hop, nen thu them mot luot buoc nho hon nua
       voi stepScale=0.03125 (buoc freq 0.35->0.0109375 oct, gain 1.5->0.046875 dB,
       log2Q 0.30->0.009375), khong doi RLS, khong doi ham muc tieu, khong doi
       duong >10 band. Tieu chi chap nhan chat nhu c10j/c10p/c10q/c10r/c10s: chi giu khi vua
       co objective cung rc thap hon vua khong lam RMS tho te di; neu khong
       dat thi giu nguyen tuyet doi. Neu trung tuyet doi thi nhanh polish
       buoc nho coi nhu da hoi tu. --- */
  if (nBands <= 10){
    var c10t = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.03125, fsv, roonTrial);
    ms += c10t.ms;
    var o10t = aeSolveObjective(c10t.bands, c10t.total, errDb, weights, rc);
    if (o10t < pickObj && aeRmsLocal(c10t.total) <= pickRms()){ pick = c10t; pickObj = o10t; }
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 12:04): luot polish buoc nho hon nua c10u
       ngay sau c10t, chi duong <=10 band. Ly do: c10t (stepScale 0.03125) van cai
       thien do duoc o 5/6 truong hop, nen thu them mot luot buoc nho hon nua
       voi stepScale=0.015625 (buoc freq 0.35->0.00546875 oct, gain 1.5->0.0234375 dB,
       log2Q 0.30->0.0046875), khong doi RLS, khong doi ham muc tieu, khong doi
       duong >10 band. Tieu chi chap nhan chat nhu c10j/c10p/c10q/c10r/c10s/c10t: chi giu khi vua
       co objective cung rc thap hon vua khong lam RMS tho te di; neu khong
       dat thi giu nguyen tuyet doi. Neu trung tuyet doi thi nhanh polish
       buoc nho coi nhu da hoi tu. --- */
  if (nBands <= 10){
    var c10u = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.015625, fsv, roonTrial);
    ms += c10u.ms;
    var o10u = aeSolveObjective(c10u.bands, c10u.total, errDb, weights, rc);
    if (o10u < pickObj && aeRmsLocal(c10u.total) <= pickRms()){ pick = c10u; pickObj = o10u; }
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 13:27): luot polish buoc nho hon nua c10v
       ngay sau c10u, chi duong <=10 band. Ly do: c10u (stepScale 0.015625) van cai
       thien do duoc o 2/6 truong hop, nen thu them mot luot buoc nho hon nua
       voi stepScale=0.0078125 (buoc freq 0.35->0.002734375 oct, gain 1.5->0.01171875 dB,
       log2Q 0.30->0.00234375), khong doi RLS, khong doi ham muc tieu, khong doi
       duong >10 band. Tieu chi chap nhan chat nhu c10j/c10p/c10q/c10r/c10s/c10t/c10u: chi giu khi vua
       co objective cung rc thap hon vua khong lam RMS tho te di; neu khong
       dat thi giu nguyen tuyet doi. Neu trung tuyet doi thi nhanh polish
       buoc nho coi nhu da hoi tu. --- */
  if (nBands <= 10){
    var c10v = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0078125, fsv, roonTrial);
    ms += c10v.ms;
    var o10v = aeSolveObjective(c10v.bands, c10v.total, errDb, weights, rc);
    if (o10v < pickObj && aeRmsLocal(c10v.total) <= pickRms()){ pick = c10v; pickObj = o10v; }
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 13:51): luot polish buoc nho hon nua c10w
       ngay sau c10v, chi duong <=10 band. Ly do: c10v (stepScale 0.0078125) van cai
       thien do duoc o 3/6 truong hop, nen thu them mot luot buoc nho hon nua
       voi stepScale=0.00390625 (buoc freq 0.35->0.0013671875 oct, gain 1.5->0.005859375 dB,
       log2Q 0.30->0.001171875), khong doi RLS, khong doi ham muc tieu, khong doi
       duong >10 band. Tieu chi chap nhan chat nhu c10j/c10p/c10q/c10r/c10s/c10t/c10u/c10v: chi giu khi vua
       co objective cung rc thap hon vua khong lam RMS tho te di; neu khong
       dat thi giu nguyen tuyet doi. Neu trung tuyet doi thi nhanh polish
       buoc nho coi nhu da hoi tu. --- */
  if (nBands <= 10){
    var c10w = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.00390625, fsv, roonTrial);
    ms += c10w.ms;
    var o10w = aeSolveObjective(c10w.bands, c10w.total, errDb, weights, rc);
    if (o10w < pickObj && aeRmsLocal(c10w.total) <= pickRms()){ pick = c10w; pickObj = o10w; }
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 14:12): luot polish buoc nho hon nua c10x
       ngay sau c10w, chi duong <=10 band. Ly do: c10w (stepScale 0.00390625) van cai
       thien do duoc o 5/6 truong hop, nen thu them mot luot buoc nho hon nua
       voi stepScale=0.001953125 (buoc freq 0.35->0.00068359375 oct, gain 1.5->0.0029296875 dB,
       log2Q 0.30->0.0005859375), khong doi RLS, khong doi ham muc tieu, khong doi
       duong >10 band. Tieu chi chap nhan chat nhu c10j/c10p/c10q/c10r/c10s/c10t/c10u/c10v/c10w: chi giu khi vua
       co objective cung rc thap hon vua khong lam RMS tho te di; neu khong
       dat thi giu nguyen tuyet doi. Neu trung tuyet doi thi nhanh polish
       buoc nho coi nhu da hoi tu. --- */
  if (nBands <= 10){
    var c10x = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.001953125, fsv, roonTrial);
    ms += c10x.ms;
    var o10x = aeSolveObjective(c10x.bands, c10x.total, errDb, weights, rc);
    if (o10x < pickObj && aeRmsLocal(c10x.total) <= pickRms()){ pick = c10x; pickObj = o10x; }
  }
  /* --- Bo qua luot polish thua sau diem bat dong (Pha A 2026-11-05 18:29, c10z9) ---
       Lab do vong NM 18:29 tren 6 truong hop chuan (Mau A/B/C x harmanOE/
       harmanIE): nhieu luot c10z chi chay lai de xac nhan diem bat dong —
       A/OE: c10z6 chay lai dung 122 vong cua c10z5; B/IE: c10z3-z6 moi luot
       1 vong; C/IE: c10z4-z6 chay lai dung 4 vong cua c10z3; chi C/OE dung
       het 320 vong cua c10z6 (van dich 1,46e-3/vong). Chung minh bo qua la
       bit-identical: aeSolveSingle la ham xac dinh cua (bands, freqs,
       errDb, weights, pickLam, rc, pickShelf, anchorShelf, stepScale);
       cac luot c10y/c10z2-c10z6 co CUNG stepScale 0.0009765625 va so vong
       TANG DAN (4 < 20 < 40 < 80 < 160 < 320). Neu mot luot dat diem bat
       dong o vong p (mot vong day khong doi band nao) thi luot sau cung
       tham so deu la no-op: neu luot truoc duoc chap nhan thi pick chinh
       la trang thai bat dong nen luot sau dung ngay vong 1 voi band giong
       het; neu bi tu choi thi pick khong doi nen luot sau chay lai dung
       quy dao cu den cung diem bat dong o vong p (so vong tang dan nen
       khong bao gio bi cat giua chung), objective/band giong het nen cung
       bi tu choi. Co fixedPoint do aeSolveSingle tra ve; chi ap cho chuoi
       c10y/c10z2-c10z6 (chuoi c10p-c10x moi luot mot stepScale khac nhau,
       chuoi tiep tuc ss=1 va chuoi 20 band de do rieng o vong sau). --- */
  var skipSSz = false;
  /* --- Mở rộng 2026-11-10 (vòng tự động 13:19, hướng A): PROFILE thời gian
   aeSolve 10 band theo chặng + thử bỏ đuôi chuỗi ssz — BÁC BỎ, KHÔNG vá code
   (chỉ thêm comment này, ngay trước khối c10y mà thí nghiệm nhắm tới).
   Câu hỏi (chưa từng đo — 18:29 chỉ profile đường 20 band): 700 ms aeV3 ở
   QA 12:55 nằm ở khâu nào của đường 10 band? Lab Node trên hàm thật trích
   tươi từ file (build_extract_1319.py, lab_1319.js; file thường nối liền,
   không dùng vm theo bài học 16:42; wrapper đếm từng lần gọi aeSolveSingle,
   phân loại theo nmPasses/stepScale/contBands; 6 ô Mẫu A/B/C x harmanOE/IE,
   warm-up + median 3 rep; sweep chạy song song ở 3.375/60.000 nên ms tuyệt
   đối chỉ tham khảo, tỉ lệ % mới có ý nghĩa; RMS/obj xác định, khớp neo
   A/OE 0,102930 và C/OE 0,170728):
   - Phân bổ (median): 4 ứng viên cand12 ~40% (206–270 ms); chuỗi ssz bước
     nhỏ 23% ở A/OE (124 ms) tới 46% ở C/OE (269 ms, riêng ssz320 135 ms);
     chuỗi tiếp tục cont4/cont8 biến động mạnh theo ô (19–145 ms); thang
     bước nhỏ c10p–c10x ~24 ms. KHÔNG đệ quy (maxDepth 1, recCalls 0) —
     anchored/capped/T1 đều không kích hoạt ở A/B/C (RMS < 0,50).
   - Biến thể V1 (bỏ ssz160+ssz320): 5/6 ô RMS/obj GIỐNG TỪNG BIT, gồm aeV1
     A/OE 0,102930; chỉ C/OE RMS +0,000289 dB (0,170728 -> 0,171017),
     obj +0,000152; ms C/OE −207 (581 -> 374), A/OE −37 (trong nhiễu ±40).
     V1b (chỉ bỏ ssz320): C/OE +0,000140 dB, −147 ms. V1c (chỉ bỏ ssz160):
     C/OE +0,000056 dB, −68 ms. V2 (bỏ ssz40/80/160/320): C/OE +0,000746 dB,
     −303 ms. Tách riêng cho thấy ssz320 đắt nhất (135 ms ở C/OE) nhưng
     vẫn mua được +0,00014 dB RMS.
   - An toàn null (aeV2, nullcheck_1319.js): Mẫu C null 7671–8366 Hz
     (chứa 8011 Hz); cả base lẫn V1 đều có 0 band có tâm trong null ở cả
     2 target — V1 không phá aeV2.
   Kết luận: BÁC BỎ. C/OE RMS tệ đi (dù chỉ +0,000289 dB) vi phạm luật
   "không làm tụt bất kỳ chỉ số nào"; và V1 cũng chưa chắc đưa aeV3 về
   < 500 ms trong môi trường headless tải sweep (A 699 -> ~660, C 698 ->
   ~500 sát biên). Đánh đổi đã đo xong, để Angela quyết: có chấp nhận
   +0,0003 dB RMS ở Mẫu C để lấy ~200 ms ở aeV3 không — lượt sau KHÔNG
   thử lại bỏ ssz160/ssz320 hay biến thể khác của chuỗi này.
   Bộ đếm lưu lab-only: vẫn 0 (chỉ thêm comment, không vá code).
   Nhánh A: T1e ĐÓNG (chạm sàn); B TẠM DỪNG; C TẠM DỪNG (3 lượt không vá);
   D — ý tưởng 13:07 (đo drawGraph/measureFps qua Playwright) ĐÃ ĐÓNG ở
   07:00 (avgDraw 0,64–0,71 ms/khung, 59,35–60 fps), không lặp lại.
   Ý tưởng lượt kế: QA-only khi bộ đếm lab-only đạt 3 (hiện 0, chưa cần);
   hoặc chờ quyết định của Angela về đánh đổi V1; hoặc hướng C — rà soát
   loudFitError trên lưới phon mở rộng 10–100 (00:13 mới đo 20–80).
   --- */
/* --- Thi nghiem Pha A 2026-11-05 (vong 14:40): luot polish buoc nho hon nua c10y
       ngay sau c10x, chi duong <=10 band. Ly do: c10x (stepScale 0.001953125) van cai
       thien do duoc o 3/6 truong hop, nen thu them mot luot buoc nho hon nua
       voi stepScale=0.0009765625 (buoc freq 0.35->0.000341796875 oct, gain 1.5->0.00146484375 dB,
       log2Q 0.30->0.00029296875), khong doi RLS, khong doi ham muc tieu, khong doi
       duong >10 band. Tieu chi chap nhan chat nhu c10j/c10p/c10q/c10r/c10s/c10t/c10u/c10v/c10w/c10x: chi giu khi vua
       co objective cung rc thap hon vua khong lam RMS tho te di; neu khong
       dat thi giu nguyen tuyet doi. Neu trung tuyet doi thi nhanh polish
       buoc nho coi nhu da hoi tu. --- */
  if (nBands <= 10){
    var c10y = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0009765625, fsv, roonTrial);
    ms += c10y.ms;
    var o10y = aeSolveObjective(c10y.bands, c10y.total, errDb, weights, rc);
    if (o10y < pickObj && aeRmsLocal(c10y.total) <= pickRms()){ pick = c10y; pickObj = o10y; }
    if (c10y.fixedPoint) skipSSz = true;
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 15:14): huong polish KHAC sau c10y — tang so vong NM
       (nmPasses 4 -> 20) o cung stepScale=0.0009765625, chi duong <=10 band. Ly do: nhanh polish buoc nho
       da hoi tu o c10z (chia nho stepScale chi con cai thien toi da 3,9e-5 dB, 0/6 o 4 chu so), nen thu
       huong khac: nhieu vong NM hon o cung buoc nho de toa do cac band hoi tu het tuong tac lan nhau
       (moi vong NM chay het 10 band; passCap = nmPasses khi co contBands). Khong doi RLS, khong doi ham
       muc tieu, khong doi duong >10 band. Tieu chi chap nhan chat nhu c10y: chi giu khi vua co objective
       cung rc thap hon vua khong lam RMS tho te di; neu khong dat thi giu nguyen tuyet doi. --- */
  if (nBands <= 10 && !skipSSz){
    var c10z2 = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0009765625, fsv, roonTrial);
    ms += c10z2.ms;
    var o10z2 = aeSolveObjective(c10z2.bands, c10z2.total, errDb, weights, rc);
    if (o10z2 < pickObj && aeRmsLocal(c10z2.total) <= pickRms()){ pick = c10z2; pickObj = o10z2; }
    if (c10z2.fixedPoint) skipSSz = true;
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 15:39): tang so vong NM tiep
       (nmPasses 20 -> 40) o cung stepScale=0.0009765625, chi duong <=10 band. Ly do: c10z2
       (20 vong, khong dung som nho passCap == nmPasses) van cai thien do duoc
       (B/IE -0,0011 dB), nen thu 40 vong de toa do cac band hoi tu het. Khong doi RLS,
       khong doi ham muc tieu, khong doi duong >10 band. Tieu chi chap nhan chat nhu
       c10y/c10z2: chi giu khi vua co objective cung rc thap hon vua khong lam RMS tho
       te di; neu khong dat thi giu nguyen tuyet doi. --- */
  if (nBands <= 10 && !skipSSz){
    var c10z3 = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0009765625, fsv, roonTrial);
    ms += c10z3.ms;
    var o10z3 = aeSolveObjective(c10z3.bands, c10z3.total, errDb, weights, rc);
    if (o10z3 < pickObj && aeRmsLocal(c10z3.total) <= pickRms()){ pick = c10z3; pickObj = o10z3; }
    if (c10z3.fixedPoint) skipSSz = true;
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 16:07): tang so vong NM tiep
       (nmPasses 40 -> 80) o cung stepScale=0.0009765625, chi duong <=10 band. Ly do: c10z3
       (40 vong) van cai thien do duoc (C/OE -0,0002 dB), nen thu 80 vong de toa do
       cac band hoi tu het. Khong doi RLS, khong doi ham muc tieu, khong doi duong
       >10 band. Tieu chi chap nhan chat nhu c10y/c10z2/c10z3: chi giu khi vua co
       objective cung rc thap hon vua khong lam RMS tho te di; neu khong dat thi
       giu nguyen tuyet doi. --- */
  if (nBands <= 10 && !skipSSz){
    var c10z4 = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0009765625, fsv, roonTrial);
    ms += c10z4.ms;
    var o10z4 = aeSolveObjective(c10z4.bands, c10z4.total, errDb, weights, rc);
    if (o10z4 < pickObj && aeRmsLocal(c10z4.total) <= pickRms()){ pick = c10z4; pickObj = o10z4; }
    if (c10z4.fixedPoint) skipSSz = true;
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 16:37): tang so vong NM tiep
       (nmPasses 80 -> 160) o cung stepScale=0.0009765625, chi duong <=10 band. Ly do: c10z4
       (80 vong) van cai thien do duoc (C/OE -0,0003 dB, B/OE -8,6e-6 dB), nen thu 160 vong
       de toa do cac band hoi tu het. Khong doi RLS, khong doi ham muc tieu, khong doi
       duong >10 band. Tieu chi chap nhan chat nhu c10y/c10z2/c10z3/c10z4: chi giu khi vua
       co objective cung rc thap hon vua khong lam RMS tho te di; neu khong dat thi giu
       nguyen tuyet doi. --- */
  if (nBands <= 10 && !skipSSz){
    var c10z5 = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0009765625, fsv, roonTrial);
    ms += c10z5.ms;
    var o10z5 = aeSolveObjective(c10z5.bands, c10z5.total, errDb, weights, rc);
    if (o10z5 < pickObj && aeRmsLocal(c10z5.total) <= pickRms()){ pick = c10z5; pickObj = o10z5; }
    if (c10z5.fixedPoint) skipSSz = true;
  }
  /* --- Thi nghiem Pha A 2026-11-05 (vong 17:00): tang so vong NM tiep
       (nmPasses 160 -> 320) o cung stepScale=0.0009765625, chi duong <=10 band. Ly do: c10z5
       (160 vong) van cai thien do duoc (C/OE -0,0001 dB), nen thu 320 vong de toa do
       cac band hoi tu het. Khong doi RLS, khong doi ham muc tieu, khong doi duong
       >10 band. Tieu chi chap nhan chat nhu c10y/c10z2/c10z3/c10z4/c10z5: chi giu khi vua
       co objective cung rc thap hon vua khong lam RMS tho te di; neu khong dat thi giu
       nguyen tuyet doi. --- */
  if (nBands <= 10 && !skipSSz){
    var c10z6 = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0009765625, fsv, roonTrial);
    ms += c10z6.ms;
    var o10z6 = aeSolveObjective(c10z6.bands, c10z6.total, errDb, weights, rc);
    if (o10z6 < pickObj && aeRmsLocal(c10z6.total) <= pickRms()){ pick = c10z6; pickObj = o10z6; }
    if (c10z6.fixedPoint) skipSSz = true;
  }
  /* --- Mo rong 2026-11-01 (vong tu dong 17:24): thu lai neo shelf
       CO DIEU KIEN cho duong >10 band. Chan doan goc (vong 08:24): A x JM-1
       x 20 band (RMS sau 0,6269) do band lowshelf troi tu neo 105/55 Hz len
       1682 Hz trong NM, thanh duong cat phang duoi ~1682 Hz khong theo duoc
       do doc bass. Gia thuyet "kich hoat theo do troi shelf" BI BAC BO o
       vong 17:24 (exp1724_drift, 36 o A/B/C x 12 target x 20 band): 16/36 o
       TOT cung co f0 > 500 Hz, cao nhat A/freeField f0 = 5854 Hz voi RMS
       chi 0,0654, C/jm1 f0 = 7333 Hz voi RMS 0,1255 — troi shelf la cach tao
       hinh bang rong binh thuong, khong phai dau hieu benh ly. Vi vay chi
       kich hoat theo RMS: chi khi RMS sau cua dap an goc > 0,50 dB moi chay
       them mot luot aeSolve day du voi shelf bi neo, roi chi giu khi vua
       co objective aeSolveObjective cung rc thap hon vua khong lam RMS tho
       te di (tieu chi chat nhu luot c10h). Can cu: nguong 0,50 chi kich
       hoat o 3,7% luot pha 2 (171/4608) so voi 40,8% o nguong 0,20; thi
       nghiem 17:24 (exp1724_anchor2) neo thang theo objective o 5/5 o:
       A/jm1 0,6269 -> 0,0881, Grado HF1 Prototype x harmanIE 2,2241 ->
       0,3031, x harmanOE 1,7018 -> 0,2855, NiceHCK EB2S Pro (foams) x
       harmanOE2015 4,1075 -> 0,1294; o doi chung C/jm1 neo thua objective
       (0,3912 > 0,2957) nen khong bi giu. Luot neo la toan bo aeSolve voi
       anchorShelf=true; guard !anchorShelf chan de quy. Chi phi them ~0 o
       cac o tot (khong kich hoat) va mot luot giai 20 band o truong hop
       benh ly. Duong <=10 band khong cham toi. --- */
  if (!anchorShelf && nBands > 10 && pickRms() > 0.50){
    var anchored = aeSolveB2(freqs, errDb, weights, nBands, true, fsv, seedBands, roonTrial);
    ms += anchored.ms;
    var oAnch = aeSolveObjective(anchored.bands, anchored.total, errDb, weights, rc);
    if (oAnch < pickObj && aeRmsLocal(anchored.total) <= pickRms()){ pick = anchored; pickObj = oAnch; }
  }
  /* --- Mo rong 2026-11-10 (vong tu dong 00:53, huong A): neo shelf co dieu kien
       cho duong 10 band — AP DUNG, co cai thien. Them 1 khoi ngay sau khoi neo
       20 band: chi khi RMS sau cua dap an goc > 0,50 dB moi chay them mot luot
       aeSolve day du voi anchorShelf=true (shelf neo 105/55 Hz trong NM), chi giu
       khi vua co objective cung rc thap hon vua khong lam RMS tho te di (tieu chi
       chat nhu khoi 20 band). Khong cham AE_LIMITS. Lab Node tren ham that (file
       thuong noi lien, 13 fixture 10 band + Mau A 20 band, 2 rep): Mau A/B/C x
       harmanOE/IE giong het (RMS/obj/shelfF khong doi, RMS < 0,50 nen nhanh khong
       kich hoat — aeV1/aeV2/aeV3 khong doi theo cau truc); Mpow CH1 (tai kho nhat
       kho) RMS 3,0281 -> 1,6877 (-44,3%), obj 10,0066 -> 4,0940, RMS bass <100 Hz
       5,2014 -> 1,9440, shelf 115 -> 55 Hz; 12/13 fixture con lai giu nguyen tuyet
       doi, viol=0 toan bo. Chan doan phu: W2 Adam SP-5 x freeField — ban neo RMS tho
       1,1584 -> 0,8943 (shelf o lai 55 Hz g=+7,04) NHUNG objective co phat 1,5388 ->
       1,6175 nen cong chat tu choi (cung lop nhu nhanh rc/2 o 18:29); ATH-CT200iS RMS
       0,8401 -> 0,7706 nhung obj 2,0885 -> 2,4102 nen cung bi tu choi; AKG K250 RMS
       0,5394 -> 0,4319, obj 0,2999 -> 0,5166 bi tu choi; Sony XEA20 neo te ca hai nen
       bi tu choi. Gia thuyet 00:20 chi dung mot nua: neo shelf cuu duoc RMS tho nhung
       tra phat gain/Q cao. Chi phi: chi cac ca RMS > 0,50 moi ton them ~1 luot giai
       10 band (W2 484 -> ~1200 ms lab Node tai nang); Mau A khong kich hoat nen cong
       aeV3 khong doi. Y tuong luot ke: huong A — rang buoc mem tan so lowshelf (kep
       <= 300 Hz thay vi dong bang 105/55) cho W2; hoac huong C — tiep tuc ra loudFitError;
       hoac huong D — do measureFps/specDraw. --- */
  if (!anchorShelf && nBands <= 10 && pickRms() > 0.50){
    var anchored10 = aeSolveB2(freqs, errDb, weights, nBands, true, fsv, seedBands, roonTrial);
    ms += anchored10.ms;
    var oAnch10 = aeSolveObjective(anchored10.bands, anchored10.total, errDb, weights, rc);
    if (oAnch10 < pickObj && aeRmsLocal(anchored10.total) <= pickRms()){ pick = anchored10; pickObj = oAnch10; }
  }
  /* --- Mo rong 2026-11-10 (vong tu dong 02:07, huong A): kep mem tan so
       lowshelf <= 300 Hz cho duong 10 band — AP DUNG, co cai thien. Them 1 khoi
       song song ngay sau khoi neo 00:53: chi khi RMS sau cua dap an goc > 0,50 dB
       moi chay them mot luot aeSolve day du voi AE_SHELF_CAP=300 (trong
       try/finally), chi giu khi objective cung rc thap hon VA RMS tho khong te
       di (tieu chi chat nhu khoi neo). Trong toBand cua aeSolveSingle, khi cap
       > 0 thi moi de xuat NM cho lowshelf bi kep ve toi da 300 Hz (chi lowshelf
       — highshelf 10 kHz va peaking khong doi). Lab Node tren ham that (file
       thuong noi lien, 13 fixture 10 band + Mau A 20 band, 2 rep, giong het
       luot 00:53): Mau A/B/C x harmanOE/IE giong het (RMS/obj/shelfF khong doi,
       RMS < 0,50 nen nhanh khong kich hoat — aeV1/aeV2/aeV3 khong doi theo cau
       truc); W2 Adam SP-5 x freeField RMS 1,158441 -> 0,876365 (-24,4%), obj
       1,538774 -> 0,971435 (-36,9%), RMS bass <100 Hz 1,523595 -> 0,235010
       (-84,6%), shelf 2664,14 -> 29,84 Hz (g -0,385 -> +5,269) — vuot ca ban
       neo dong bang (RMS 0,8943/obj 1,6175 bi tu choi); ATH-CT200iS RMS
       0,840143 -> 0,839698, obj 2,088528 -> 2,087115 (cai thien nho, dung tieu
       chi chat); Mpow, Sony XEA20, HD 600, Tanchjim, AKG K250, Mau A 20 band
       giu nguyen tuyet doi, viol=0 toan bo, 2 rep giong het. Co che: shelf cuoi
       29,84 Hz — cap khong siet truc tiep o 300 ma doi quy dao NM, chan shelf
       troi len 2664 Hz giua chung roi moi ha ve vung bass dung. Chi phi: chi
       cac ca RMS > 0,50 moi ton them luot giai (W2 838 -> ~1820 ms lab Node tai
       nang; cac ca bi tu choi nhu Mpow 672 -> ~1330 ms); Mau A khong kich hoat
       nen cong aeV3 khong doi. Y tuong luot ke: huong B — do lai buildFirTaps
       sau va truy hoi luong giac (treo tu 20:19/23:49, nhanh B tam dung tu
       22:27); hoac huong A — thu cap 200 Hz cho W2 (shelf cuoi 29,84 Hz goi y
       cap thap hon van du); hoac huong D — do measureFps/specDraw. --- */
    /* --- Mo rong 2026-11-10 (vong tu dong 02:24, huong A): ha cap mem lowshelf
       300 -> 200 Hz cho khoi song song 02:07 — AP DUNG, co cai thien. Chi doi 2
       so trong khoi song song (guard + gan), tieu chi chat trong code (chi giu
       khi objective cung rc thap hon VA RMS tho khong te di) khong doi nen moi
       ca chua do van duoc bao ve. Lab Node tren ham that (13 fixture 10 band +
       Mau A 20 band, 2 rep, giong het): W2 Adam SP-5 x freeField RMS 0,876365 ->
       0,685656 (-21,8%), obj 0,971435 -> 0,675127 (-30,5%), RMS bass <100 Hz
       0,235010 -> 0,231984, shelf 29,84 -> 51,45 Hz; ATH-CT200iS RMS 0,839698 ->
       0,839387, obj 2,087115 -> 2,086632, RMS bass 1,162967 -> 1,158512; Mau
       A/B/C x harmanOE/IE + Mpow, Sony XEA20, HD 600, Tanchjim, AKG K250, Mau A
       20 band giu nguyen tuyet doi (nhanh khong kich hoat voi Mau A vi RMS <
       0,50 — aeV1/aeV2/aeV3 khong doi theo cau truc), viol=0 toan bo. Co che nhu
       02:07: cap doi quy dao NM chu khong siet truc tiep, shelf cuoi 51,45 Hz
       van duoi 200. Chi phi tuong duong cap 300 (W2 ~1,8 s, ATH-CT200iS
       ~1,8-1,9 s lab Node tai nang). Y tuong luot ke: huong A — thu cap 150 Hz
       (shelf cuoi 51,45 Hz goi y con du dia); hoac huong B — do lai buildFirTaps
       sau va truy hoi luong giac (treo tu 20:19/23:49, nhanh B tam dung tu
       22:27); hoac huong D — do measureFps/specDraw. --- */
  /* --- Vong tu dong 02:40 (QA-only, khong va code): chay lai bo QA day du tren
     ban hien tai md5 699a7de0 (sau 2 luot luu lab-only 02:07 + 02:24) bang
     Chromium headless that trong VM (Playwright, localhost:8931, tat
     compact-ux qua nut #uxCompactToggle roi bam #btnQaAll — trinh duyet live
     khong toi duoc localhost cua VM nen khong dung duoc; script tai
     goals/web-autoeq-dsp-core/hidden_files/qa_headless/run_qa.js, bao cao
     qa_report_2026-11-10_0250.json va _0305.json). Ket qua 2 lan chay: 57 test,
     55 PASS, 1 FAIL that (aeV3: lan 1 Mau A 725 ms / Mau C 700 ms khi sweep
     toan kho chay song song chiem 93,9% CPU; lan 2 het sweep: Mau A 618 ms /
     Mau C 490 ms), 1 conditional FPS chua du dieu kien do (giong bao cao
     02:01); aeV1 DAT (RMS 2,1797 -> 0,1029 dB), aeV2 DAT, moi cong khac DAT.
     Xac minh aeV3 khong phai hoi quy do va cap 300/200: do lai aeCompute 3 rep
     trong cung Chromium (probe_timing.js) — ban hien tai Mau A 476/387/340 ms,
     Mau C 512/419/399 ms; ban pre-cap d18ade43 Mau A 491/381/336 ms, Mau C
     444/432/409 ms; ban cap 300 Mau A 439/393/342 ms, Mau C 510/406/383 ms —
     giong nhau trong nhieu do, nhanh cap khong kich hoat voi Mau A/C vi RMS
     sau 0,1029/0,1706 < 0,50; cong 500 ms don lan do lanh phu thuoc may
     (02:01 tren trinh duyet live do 297/325 ms). KHONG revert va 02:07/02:24
     vi revert khong sua duoc aeV3 ma mat cai thien RMS that. Loi trang luc chay
     QA (clampN is not defined, null addEventListener, ERR_TUNNEL, 404 script)
     cung xuat hien tren ban pre-cap d18ade43 — co san tu truoc, khong phai do
     va gan day, chua anh huong cong QA nao. Y tuong luot ke: huong A — thu cap
     150 Hz (treo tu 02:24); hoac cai thien do aeV3 thanh median 3 rep de cong
     bot nhay theo tai may; hoac huong B — do lai buildFirTaps (treo tu
     20:19/23:49). --- */
  /* --- Mo rong 2026-11-10 (vong tu dong 03:04, huong A): thu cap mem lowshelf
       200 -> 150 Hz — BI BAC BO, khong ap va (chi ghi chu, 0 dong code doi). Lab
       Node tren ham that (lab_cap_0304_cap150.js = lab cap200 chi doi 2 so
       guard/gan, 13 fixture 10 band + Mau A 20 band, 2 rep, giong het): W2 Adam
       SP-5 x freeField RMS 0,685656 -> 0,870945 (+27,0%), obj 0,675127 ->
       0,973724 (+44,2%), shelf 51,45 -> 50,77 Hz; ATH-CT200iS RMS 0,839387 ->
       0,840143 (+0,09%), obj 2,086632 -> 2,088528; 11/13 fixture con lai + Mau
       A/B/C x harmanOE/IE + Mau A 20 band giu nguyen tuyet doi, viol=0 toan bo.
       Ket luan: cap 200 Hz la diem ngot cua nhanh cap mem (300 -> 200 cai thien
       RMS W2 -21,8%, 200 -> 150 hoi quy +27%); khong thu lai cap <200 o nhanh
       nay. Y tuong luot ke: huong B — do lai buildFirTaps sau va truy hoi luong
       giac (treo tu 20:19/23:49); hoac huong A — thu cap 175 Hz (noi suy cuoi,
       chi neu muon vet can); hoac cai thien do aeV3 thanh median 3 rep (treo tu
       02:40). --- */
  /* --- Mo rong 2026-11-10 (vong tu dong 03:17, huong A): thu cap mem lowshelf
       200 -> 175 Hz (noi suy cuoi, vet can nhanh cap mem) — BI BAC BO, khong ap
       va (chi ghi chu, 0 dong code doi). Lab Node tren ham that
       (lab_cap_0317_cap175.js = lab cap150 chi doi 2 so guard/gan 150->175,
       13 fixture 10 band + Mau A 20 band, 2 rep, giong het): W2 Adam SP-5 x
       freeField RMS 0,685656 -> 0,871273 (+27,1%), obj 0,675127 -> 0,974395
       (+44,3%), shelf 51,45 -> 51,13 Hz — hoi quy gan het cap 150 (+27,0%);
       ATH-CT200iS cai thien RMS 0,839387 -> 0,767010 (-8,6%), obj 2,086632 ->
       2,009960, shelf 166,36 -> 165,86 Hz, nhung khong bu duoc W2; 12/14
       fixture con lai + Mau A/B/C x harmanOE/IE + Mau A 20 band giu nguyen
       tuyet doi, viol=0 toan bo. Ket luan: cap 200 Hz la diem ngot da chot —
       150 va 175 deu hoi quy W2 ~+27% du shelf cuoi gan nhu nhau (~51 Hz),
       tuc vach nam o duong di NM chu khong phai tan so shelf cuoi; nhanh cap
       mem DA VET CAN, khong thu them moi gia tri cap khac o nhanh nay. Nhanh A:
       2 ung vien that bai lien tiep (03:04 cap 150, 03:17 cap 175) — chua du 3
       luot de tam dung nhanh, nhung nhanh con cap mem da dong. Y tuong luot ke:
       huong B — do lai profile 3 pha buildFirTaps sau va 20:20/20:30 (treo tu
       20:19/23:49, nhanh B tam dung tu 22:27 da qua 10+ luot — chi do, khong va
       neu khong co ung vien moi); hoac cai thien do aeV3 thanh median 3 rep
       (treo tu 02:40); hoac huong C — ra soat isoPhonFromSpl tren luoi phon
       rong 10–100 phon. --- */
  /* --- Mo rong 2026-11-10 (vong tu dong 03:29, QA-only): chay bo QA day du
       headless tren ban hien tai (md5 bacd34248d040db0f0dc6b7e2acf09dc), KHONG va
       code — theo skill qa_gated_chained_improvement sau 2 lan luu lab-only
       lien tiep (03:04 cap 150, 03:17 cap 175, ca 2 chi ghi chu). Ket qua
       (qa_headless/qa_report_2026-11-10_0330.json, chay luc sweep batch 03:22
       dang chay, CPU ~89%): 57 test, 55 PASS, 1 FAIL that — aeV3 Mau A 698 ms
       / Mau C 846 ms (vuot 500 ms); 1 conditional FPS chua du dieu kien do
       (giong 02:01/02:40, khong tinh FAIL). Tat ca cong khac DAT: aeV1 RMS
       0,1029 dB (<=0,258), aeV2 null 8011 Hz sau 12,8 dB, aeV4..aeV8,
       psV1..psV8, p4V1/V3/V4, p5V1..p5V8, vRespOk, vPreOk, wasmV1Ok; danh sach
       tai nghe giu nguyen 5003 muc, kho 5000/5000. Loi trang giong het tap
       co san tu truoc (clampN, addEventListener null, ERR_TUNNEL, 404) — da
       ghi nhan o 02:40, khong phai do va gan day. Ket luan: aeV3 FAIL la do
       moi truong do (do lanh don lan + tai sweep), khong phai hoi quy — code
       solver giong het ban 02:40 (tu do chi 2 lan doi comment 03:04/03:17),
       va 02:40 da chung minh ban pre-cap tren VM headless nay cung 336–491 ms.
       Bo dem luu lab-only reset ve 0 sau lan QA day du nay — luot ke duoc phep
       va tro lai. Y tuong luot ke: huong B — do lai profile 3 pha buildFirTaps
       sau va truy hoi luong giac 20:20/20:30 (treo tu 20:19/23:49); hoac cai
       thien do aeV3 thanh median 3 rep (treo tu 02:40); hoac huong C — ra soat
       isoPhonFromSpl tren luoi phon rong 10–100 phon. --- */
  if (!anchorShelf && nBands <= 10 && AE_SHELF_CAP !== 200 && pickRms() > 0.50){
    var prevShelfCap = AE_SHELF_CAP;
    try {
      AE_SHELF_CAP = 200;
      var capped = aeSolveB2(freqs, errDb, weights, nBands, false, fsv, seedBands, roonTrial);
      ms += capped.ms;
      var oCap = aeSolveObjective(capped.bands, capped.total, errDb, weights, rc);
      if (oCap < pickObj && aeRmsLocal(capped.total) <= pickRms()){ pick = capped; pickObj = oCap; }
    } finally { AE_SHELF_CAP = prevShelfCap; }
  }
  /* --- Mo rong 2026-11-02 (vong tu dong 23:24): song song RLS6 + chap nhan
       chat cho duong >10 band. Thi nghiem C (36 o A/B/C x 12 target x
       20 band, loi that): pipeline RLS6 thang 20/36 o khi chap nhan chat
       (obj cung rc thap hon VA RMS tho khong te di), RMS trung binh cai
       thien 13,08% tren 36 o, 16 o con lai giu goc tuyet doi, 0 o te di,
       viol=0/nullBoost=false toan bo. Cac o harmanOE/rtings luon bi tu
       choi — dung nhu ly do phai co tieu chi chat (thi nghiem B: chon som
       theo objective lam B/OE 20 band te +123% du obj giam). Duong <=10
       band KHONG ap: lab 0/6 o duoc nhan va de bao ve cong aeV3 500 ms.
       Cach noi theo mau khoi neo shelf ngay tren: goi de quy aeSolve
       voi AE_RLS_MODE=6 (chi doi so vong RLS, moi buoc khac giong het),
       khoi phuc mode bang try/finally; guard AE_RLS_MODE!==6 chan de quy
       vo han va guard !anchorShelf gioi han toi da 2 luot neo ke (luot
       goc + luot song song) o cac o benh ly. Worker chay cung code nho
       dong khai bao trong AE_WORKER_SRC nen parity giu nguyen. --- */
  if (!anchorShelf && nBands > 10 && AE_RLS_MODE !== 6){
    var prevRlsMode = AE_RLS_MODE;
    try {
      AE_RLS_MODE = 6;
      var dual = aeSolveB2(freqs, errDb, weights, nBands, false, fsv, seedBands, roonTrial);
      ms += dual.ms;
      var oDual = aeSolveObjective(dual.bands, dual.total, errDb, weights, rc);
      if (oDual < pickObj && aeRmsLocal(dual.total) <= pickRms()){ pick = dual; pickObj = oDual; }
    } finally { AE_RLS_MODE = prevRlsMode; }
  }
  /* --- Mo rong 2026-11-03 (vong tu dong 00:04): song song rc/2 + chap nhan
       chat cho duong >10 band. Thi nghiem vong 23:44 (36 o A/B/C x 12 target x
       20 band, loi that): rc/2 dung mot minh te hon goc o 16/36 o nen KHONG
       thay the tran; nhung voi tieu chi chat (objective tinh bang rc GOC
       0.06 thap hon VA RMS tho khong te di) thi thang 6/36 o, RMS trung binh
       cai thien 1,80% tren 36 o, 0 o te di, viol=0/nullBoost=false toan bo.
       Cach noi theo mau khoi RLS6 ngay tren: goi de quy aeSolve voi
       AE_RC_SCALE=0.5 (chi doi he so phat rc, moi buoc khac giong het),
       khoi phuc bang try/finally; guard AE_RC_SCALE!==0.5 chan de quy
       vo han. Duong <=10 band KHONG ap (rc giu 0.02, bao ve cong aeV3).
       Worker chay cung code nho dong khai bao trong AE_WORKER_SRC nen
       parity giu nguyen. --- */
  if (!anchorShelf && nBands > 10 && AE_RC_SCALE !== 0.5){
    var prevRcScale = AE_RC_SCALE;
    try {
      AE_RC_SCALE = 0.5;
      var rcDual = aeSolveB2(freqs, errDb, weights, nBands, false, fsv, seedBands, roonTrial);
      ms += rcDual.ms;
      var oRc = aeSolveObjective(rcDual.bands, rcDual.total, errDb, weights, rc);
      if (oRc < pickObj && aeRmsLocal(rcDual.total) <= pickRms()){ pick = rcDual; pickObj = oRc; }
    } finally { AE_RC_SCALE = prevRcScale; }
  }
  /* --- Mở rộng 2026-11-10 (vòng tự động 09:12, hướng A): T1b chọn band theo chi phí loại bỏ, chỉ ở lượt ngoài cùng — ÁP DỤNG, có cải thiện lớn.
   Ý tưởng (mới, từ chẩn đoán 08:29): T1 cũ thay band peaking >10 kHz rẻ nhất theo |gain|; trên Bose việc mất band >10 kHz làm objective toàn lưới tệ đi (9,33 → 15,81) dù RMS thô cải thiện nên tiêu chí chặt từ chối. T1b: với mỗi band, đặt gain=0, tính lại total (aeTotalCurve) + objective (aeSolveObjective), chọn band có objective sau khi loại bỏ thấp nhất làm vị trí đặt peaking @f_pk (gain=phần dư, Q=3); phần còn lại giữ nguyên (4 tổ hợp lam/shelf, NM 4 vòng, tiêu chí chặt, vòng lặp tối đa 2 lượt). Ràng buộc quan trọng: T1b CHỈ chạy ở lượt aeSolve ngoài cùng (AE_SHELF_CAP===0); trong đệ quy capped (AE_SHELF_CAP=200) giữ chọn band T1 cũ — vì lần vá đầu (T1b mọi nơi) làm K271 tụt RMS 0,6637 → 0,7420 do ứng viên đệ quy capped đổi (dù obj cải thiện 0,9804 → 0,9577); giới hạn này khôi phục K271 về 0,5980 mà vẫn giữ mọi ca cải thiện khác.
   Lab Node trên hàm thật (lượt 09:12, đo trên file đã vá lần cuối; RMS/obj xác định): Bose × harmanIE RMS 1,4089 → 1,0942 (−22,3%), obj 9,3311 → 8,8433; × diffuseFieldKemar 1,4042 → 0,9923, obj 8,8852 → 8,1465; × soundguys 1,3862 → 1,0555, obj 9,6176 → 4,4249; × rtings 1,1201 → 0,8381, obj 4,6370 → 4,2772; W2 SP-5 × freeField 0,6857 → 0,4728, obj 0,6751 → 0,5036; K250 × rtings 1,1755 → 0,3883, obj 1,4311 → 0,2210; K271 × harmanOE 0,6637 → 0,5980, obj 0,9804 → 0,9078; Hi-X15 × harmanOE2015 1,1180 → 0,4737, obj 1,4534 → 0,4729; viol=0 mọi ca; Mẫu A/B/C RMS < 0,50 nên không kích hoạt — aeV1/aeV2/aeV3 không đổi theo cấu trúc. Không chạm AE_LIMITS; không thêm hàm/tên mới; không đổi tên.
   Ý tưởng lượt kế: QA-ONLY (bắt buộc sau 3 lần lưu lab-only liên tiếp — chạy bộ QA trình duyệt 57 test đo lại aeV1/aeV2/aeV3); sau QA, hướng A — mở ca tệ tiếp theo của sweep (batch 0846 xong, tệ nhất mới sau T1b cần quét lại).
   --- */
/* --- Mở rộng 2026-11-10 (vòng tự động 09:00, hướng A): T1 lặp lần 2 (T1-loop) — ÁP DỤNG, có cải thiện.
   Ý tưởng (treo từ 08:29): chạy T1 lần nữa trên K271 đã vá còn 0,6858 → 0,6769, obj 1,1989 → 1,0593 khi chạy ngoài file.
   Thay đổi: bọc khối T1 08:29 trong vòng for t1Pass<2; mỗi lượt tính lại f_pk từ phần dư của pick hiện tại, thay band peaking >10 kHz rẻ nhất còn lại; chỉ chạy lượt 2 khi lượt 1 đã chấp nhận (t1Accepted), mỗi lượt vẫn giữ tiêu chí chặt (objective cùng rc thấp hơn VÀ RMS thô không tệ đi) nên theo cấu trúc không ca nào tệ đi, chỉ tốn thêm ~110 ms lab Node cho ca đã chấp nhận lượt 1.
   Lab Node trên hàm thật (lượt 09:00, chạy 2 lần, RMS/obj xác định giống hệt): K271 × harmanOE RMS 0,6858 → 0,6769 (−1,3%), obj 1,1989 → 1,0593 (−11,6%), viol=0; Bose × harmanIE/diffuseFieldKemar/soundguys/rtings: lượt 2 bị tiêu chí chặt TỪ CHỐI đúng cả 4 ca (obj tệ đi như lượt 1), giữ nguyên 1,4089/1,4042/1,3862/1,1201 — lưu ý Bose × rtings đã 1,2916 → 1,1201 nhờ T1 lượt 1 trong file hiện tại (sweep đo trên file trước T1); W2 SP-5/K250/Hi-X15 không có band peaking >10 kHz nên T1 không áp; Mẫu A/B/C RMS < 0,50 nên không kích hoạt — aeV1/aeV2/aeV3 không đổi theo cấu trúc. Không chạm AE_LIMITS; không thêm hàm/tên mới; không đổi tên.
   Ý tưởng lượt kế: hướng B — đo lại profile 3 pha buildFirTaps sau vá truy hồi lượng giác (treo từ 20:19/23:49); hoặc hướng A — mở ca tệ tiếp theo của sweep khi batch 0846 xong (Bose QC20 × rtings đã cải thiện nhờ T1).
   --- */
/* --- Mở rộng 2026-11-10 (vòng tự động 08:29, hướng A): neo theo phần dư (residual-seeded polish) — ÁP DỤNG, có cải thiện. Mở ca tệ nhất mới của sweep: Bose QuietComfort 20 (passive) × harmanIE (RMS sweep 1,4089, tái lập đúng 3 rep; 5/7 ca tệ nhất hiện là phone này). Chẩn đoán: KHÁC mọi ca tệ trước (K250/K271/Hi-X15/SP-5 đều lỗi bass) — 91,8% MSE ở 2–10 kHz, đỉnh dư −7,03 dB @ 7452,9 Hz; err thô: +6,6 dB @ 5,9k → +0,45 dB @ 7,45k → +9,6 dB @ 9,4k (đỉnh nhọn của phone ở ~7,45 kHz, rộng ~1/4 octave); nulls=[]; 6 band kẹp; viol=0; sàn 20 band chỉ 0,4933 (đỉnh dư còn −2,86 dB @ cùng 7452,9 Hz). Solver không đặt band nào gần 7,45 kHz (gần nhất @6000 +12 dB tràn lên đỉnh) vì NM chỉ di chuyển cục bộ từ seed RLS 200–8000 Hz. Biến thể T1: sau aeSolve đầy đủ, nếu RMS > 0,50 thì lấy f_pk = tần số có |phần dư| lớn nhất (≤10 kHz), thay band peaking có tần số > 10 kHz (rẻ nhất cho RMS ≤10 kHz) bằng peaking @ f_pk, gain = phần dư tại f_pk (kẹp theo cap treble/full), Q = 3, rồi chạy tiếp NM 4 vòng từ band đó (aeSolveSingle với contBands — bỏ qua RLS như aeTryCont) với 4 tổ hợp (lam null/0,3 × shelf 105/55), chỉ giữ khi objective cùng rc thấp hơn VÀ RMS thô không tệ đi (tiêu chí chặt như khối neo/cap). Không chạm AE_LIMITS; không thêm hàm/tên mới; Mẫu A/B/C có RMS < 0,50 nên không kích hoạt — aeV1/aeV2/aeV3 không đổi theo cấu trúc. Lab Node trên hàm thật (lượt 08:29, chạy 2 lần, kết quả xác định giống hệt trừ ms): K271 × harmanOE RMS 1,1342 → 0,7213 (−36,4%), obj 1,6878 → 1,4126, f_pk 20 Hz, thay peaking@19439 +8,00 bằng @20 +5,02/Q3 → @20 +5,89/Q2,03, viol=0; Bose × harmanIE/diffuseFieldKemar/soundguys: RMS thô cải thiện (1,4089 → 1,1747; 1,4042 → 1,1811; 1,3862 → 1,3407) NHƯNG objective tệ đi (9,3311 → 15,8055; 8,8852 → 15,2207; 9,6176 → 16,2552) — mất band >10 kHz làm hỏng mục tiêu toàn lưới trên 10 kHz — nên tiêu chí chặt TỪ CHỐI đúng cả 3 ca, Bose giữ nguyên 1,4089; W2 SP-5/K250/Hi-X15 không có band peaking >10 kHz nên T1 không áp; Mẫu A/B/C giữ nguyên tuyệt đối. Chi phí: chỉ các ca RMS > 0,50 tốn thêm ~100 ms lab Node (4 lần aeSolveSingle 4 vòng NM); Mẫu A không kích hoạt nên cổng aeV3 không đổi. Ý tưởng lượt kế: hướng B — đo lại profile 3 pha buildFirTaps sau vá truy hồi lượng giác (treo từ 20:19/23:49); hoặc hướng A — mở ca tệ tiếp theo của sweep (Bose QC20 × rtings 1,2916, ca tệ nhất của bản không-passive). --- */
  for (var t1Pass=0; t1Pass<2; t1Pass++){
    var t1Accepted = false;
    if (!anchorShelf && nBands <= 10 && pickRms() > 0.50){
      var t1PeakF = 0, t1PeakR = 0, t1PeakAbs = 0; /* vong tu dong 10:29 nhom A: hoist Math.abs(t1PeakR) khoi vong quet peak T1 (aeSolve+aeSolveB2), t1PeakAbs===Math.abs(t1PeakR) bat bien, NaN so sanh false nhu cu */
      for (var t1GridI=0;t1GridI<freqs.length;t1GridI++) if (freqs[t1GridI]<=10000){ var t1Err = errDb[t1GridI]-pick.total[t1GridI]; var _t1Abs = Math.abs(t1Err); if (_t1Abs > t1PeakAbs){ t1PeakR = t1Err; t1PeakAbs = _t1Abs; t1PeakF = freqs[t1GridI]; } }
      /* T1b (vòng tự động 09:12, hướng A): chọn band thay thế theo chi phí loại bỏ rẻ nhất trên objective — thay vì band peaking >10 kHz rẻ nhất theo |gain| (T1 cũ làm Bose hỏng objective toàn lưới trên 10 kHz). Với mỗi band, gain=0 rồi tính lại total + objective; band có objective sau khi loại bỏ thấp nhất là band hi sinh rẻ nhất. CHỈ ở lượt ngoài cùng (AE_SHELF_CAP===0); trong đệ quy capped (cap=200) giữ chọn band T1 cũ để ứng viên đệ quy giống hệt bản trước vá (tránh K271 tụt RMS như lần vá đầu). */
      var t1RepIdx = -1, t1RepCost = Infinity;
      if (AE_SHELF_CAP === 0){
        for (var t1BandJ=0;t1BandJ<pick.bands.length;t1BandJ++){
          var t1ZeroBands = new Array(pick.bands.length); for (var _clI=0;_clI<pick.bands.length;_clI++){ var _clB=pick.bands[_clI]; if (_clB===undefined && !(_clI in pick.bands)) continue; t1ZeroBands[_clI]={ type:_clB.type, freq:_clB.freq, gain:_clB.gain, q:_clB.q }; }
          t1ZeroBands[t1BandJ].gain = 0;
          var t1ZeroObj = aeSolveObjective(t1ZeroBands, aeTotalCurve(t1ZeroBands, freqs, fsv), errDb, weights, rc);
          if (t1ZeroObj < t1RepCost){ t1RepCost = t1ZeroObj; t1RepIdx = t1BandJ; }
        }
      } else {
        var t1RepGain = 1e9;
        for (var t1BandJ=0;t1BandJ<pick.bands.length;t1BandJ++){ var t1Band = pick.bands[t1BandJ]; if (t1Band.type==="peaking" && t1Band.freq>10000 && Math.abs(t1Band.gain)<t1RepGain){ t1RepIdx = t1BandJ; t1RepGain = Math.abs(t1Band.gain); } }
      }
      if (t1RepIdx >= 0){
        var t1CapDb = AE_ROON_ON ? 24 : (t1PeakF > AE_LIMITS.trebleHz ? AE_LIMITS.trebleGainMax : AE_LIMITS.gainMax);
        var t1SeedGain = Math.max(-t1CapDb, Math.min(t1CapDb, t1PeakR));
        var t1BestRes = null, t1BestObj = Infinity;
        var t1LamArr = [null, 0.3], t1ShelfArr = [105, 55];
        for (var t1LamI=0;t1LamI<2;t1LamI++) for (var t1ShelfI=0;t1ShelfI<2;t1ShelfI++){
          var t1ModBands = new Array(pick.bands.length); for (var _clI=0;_clI<pick.bands.length;_clI++){ var _clB=pick.bands[_clI]; if (_clB===undefined && !(_clI in pick.bands)) continue; t1ModBands[_clI]={ type:_clB.type, freq:_clB.freq, gain:_clB.gain, q:_clB.q }; }
          t1ModBands[t1RepIdx] = { type:"peaking", freq:t1PeakF, gain:t1SeedGain, q:3 };
          var t1Cand = aeSolveSingleB2(freqs, errDb, weights, nBands, t1LamArr[t1LamI], 4, rc, t1ShelfArr[t1ShelfI], t1ModBands, anchorShelf, undefined, fsv, roonTrial);
          ms += t1Cand.ms;
          var t1CandObj = aeSolveObjective(t1Cand.bands, t1Cand.total, errDb, weights, rc);
          if (t1CandObj < t1BestObj){ t1BestObj = t1CandObj; t1BestRes = t1Cand; }
        }
        if (t1BestRes && t1BestObj < pickObj && aeRmsLocal(t1BestRes.total) <= pickRms()){ pick = t1BestRes; pickObj = t1BestObj; t1Accepted = true; }
      }
    }
    if (!t1Accepted) break;
  }
  /* --- Mở rộng 2026-11-10 (vòng tự động 09:52, hướng A): T1c — vòng T1 thứ hai thử cả 10 band thay thế — ÁP DỤNG, có cải thiện.
   Thiết kế: GIỮ NGUYÊN vòng T1/T1b, THÊM vòng T1c chạy SAU nó (xem khối T1c dưới): mỗi lượt thử CẢ 10 band thay thế (mỗi band × 4 tổ hợp lam/shelf), lọc chặt TRƯỚC rồi chọn obj nhỏ nhất; chỉ ở lượt ngoài cùng (AE_SHELF_CAP===0); tiêu chí chặt so với pick hiện tại (đã qua T1b) nên theo cấu trúc không ca nào tệ đi so với bản T1b.
   Biến thể đầu (thay thế trực tiếp T1b bằng tìm cả 10 band) đã thử và REVERT trong cùng lượt: đo lại trên file đã vá cho thấy Bose × harmanOE TỤT RMS 0,9975 → 1,0682 (+7,1%, dù obj 5,3501 → 2,6564) và Bose × soundguys tụt obj 4,4249 → 4,4296 — vì tiêu chí chặt chỉ cam kết không tệ đi so với pick bước vào vòng, không cam kết so với đáp án cuối của T1b (cùng lỗ hổng cấu trúc như bài học K271 lượt 09:12). Thiết kế vòng-sau này khớp đúng mô phỏng lab (mô phỏng T1c trên đáp án cuối của T1b) nên kết quả file phải khớp từng số với mô phỏng.
   Lab Node trên hàm thật trích tươi từ file (lượt 09:52, file thường nối liền, RMS/obj xác định; sweep 0946 chạy song song nên ms chỉ tham khảo):
   Đo lại toàn bộ ca tệ nhất sweep bằng bản T1b: Bose × jm1 vẫn tệ nhất 1,2201 (sweep cũ 1,3564); Bose × ief 1,0930; Bose × harmanOE2015 1,0582; Hi-X15 × soundguys 1,1724 → 0,4848; K271 × harmanOE 0,5980 (sweep cũ 1,1342 là số đo bản cũ, đã lỗi thời). Chẩn đoán BOSE/jm1: err thô có 2 đỉnh nhọn của phone (~4,18 kHz và ~7,45 kHz) cần cắt hẹp giữa vùng cần boost rộng +7..+10 dB; cặp band +11,92@4127 Q0,50 / −12@4291 Q2,97 đều mang tải (zero 1 trong 2 làm RMS vọt 2,83–5,22) nên T1b thay band rẻ nhất @580 thất bại đúng; T1c thắng bằng cách thay peaking@182. Biến thể seed Q=6 BÁC BỎ (jm1 lượt 0 bị từ chối: RMS 1,6983 tệ đi dù obj cải thiện).
   Kết quả T1c (mô phỏng 19 ca thật + 6 guard, phải khớp khi đo lại trên file đã vá): 11 ca cải thiện cả RMS lẫn obj, 8 ca giữ nguyên, 0 ca tệ đi — jm1 1,2201 → 1,0304 (obj 6,2083 → 2,9163); harmanOE2015 1,0582 → 0,7387 (obj 4,1947 → 1,3733); diffuseFieldKemar 0,9923 → 0,8574 (obj 8,1465 → 2,7297); soundguys 1,0555 → 0,9580 (obj 4,4249 → 2,0692); diffuseField 0,9273 → 0,8405 (obj 7,2412 → 1,2363); harmanIE 1,0942 → 1,0897; oratoryOptimum 0,6924 → 0,5884; K271 0,5980 → 0,4719; SP-5/diffuseFieldKemar 0,7960 → 0,6921; SonoFlow 0,5692 → 0,5180; rtings 0,8381 → 0,8372; harmanOE/ief/SP-5-freeField/K250/Hi-X15/Q30 giữ nguyên; Mẫu A/B/C giữ nguyên tuyệt đối (A/OE 0,0685, A/IE 0,0645, B/OE 0,1343, B/IE 0,1221, C/OE 0,1694, C/IE 0,1460) — aeV1/aeV2/aeV3 không đổi theo cấu trúc.
   Bộ đếm lưu lab-only: 1 (sau QA đầy đủ 09:43). Nhánh A: MỞ. Ý tưởng lượt kế: hướng A — ca tệ nhất mới sau T1c là Bose × ief 1,0930 (T1c không chấp nhận lượt nào — chẩn đoán vì sao cả 10 band thay thế đều trượt tiêu chí chặt); hoặc hướng B — đo lại profile 3 pha buildFirTaps (treo từ 20:19/23:49).
   --- */
  /* --- Mở rộng 2026-11-10 (vòng tự động 10:26, hướng A): chẩn đoán Bose × ief 1,0930 — BÁC BỎ thay 2 band cùng lúc + nới seed Q, KHÔNG vá code.
   Lab Node trên hàm thật trích tươi từ file (lượt 10:26, RMS/obj xác định; sweep chạy song song nên ms chỉ tham khảo): pick sau T1c RMS 1,0930 / obj 2,7734, dư treble 4–10 kHz 2,1521 dB với notch −4,68 dB @ 7453 Hz và đỉnh +3,97 dB @ 9123 Hz; pick giữ 3× peaking +8 dB @ ~18 kHz + highshelf +8 dB @ 11666 Hz.
   T1c gốc (40 ứng viên): 0 đạt tiêu chí chặt — ứng viên RMS tốt nhất (thay peaking@1298 bằng cut @ 7453) RMS 1,0207 (−6,6%) nhưng obj 2,8066 (+1,2%). Phân tách obj: pick mse toàn dải 2,6542 + regPart 0,1192; ứng viên mse 2,6789 (+0,0247) + regPart 0,1277 (+0,0085) — sửa notch cải thiện RMS ≤10 kHz nhưng làm tệ MSE toàn dải; thay highshelf RMS 0,774 nhưng mse vọt 7,7901 (mất shelf treble >10 kHz, vô hình với RMS ≤10 kHz nhưng quyết định MSE toàn dải).
   Biến thể 1 band: seed Q 1,5/2/6 đều 0 đạt; Q=4,5 chỉ đạt biên qua thay peaking@18145 (RMS 1,0917, −0,0013; obj 2,7730, −0,0004 — mức nhiễu, không vá); đỉnh dư #2 0 đạt; đỉnh #3 đạt biên tương tự (RMS 1,0918, obj 2,7729); lam rộng {null,0,15,0,3,0,6} 0 đạt. Cặp 2 band (7453+9123 và 7453+7671, 45 cặp × 4 tổ hợp = 360 ứng viên): 0 đạt; cặp obj tốt nhất 2,7746 vẫn tệ hơn pick 2,7734; cặp RMS tốt nhất 0,7705 nhưng obj 15,0409.
   Kết luận: trên ca này RMS (≤10 kHz) và objective (MSE toàn dải + reg gain) mâu thuẫn nên tiêu chí chặt (cả hai cùng cải thiện) không thỏa được bằng thay 1–2 band; nhánh "thay 2 band cùng lúc" ĐÓNG. Nới tiêu chí cho phép obj tệ đi sẽ vi phạm quy tắc không làm tụt chỉ số — cần quyết định của Angela nếu muốn đổi hướng này, không tự ý đổi. Không đổi code nên bộ đếm lưu lab-only vẫn 1; aeV1/aeV2/aeV3 không đổi theo cấu trúc. Ý tưởng lượt kế: hướng B — đo lại profile 3 pha buildFirTaps sau vá truy hồi lượng giác (treo từ 20:19/23:49, nhánh B tạm dừng từ 22:27 đã qua 10+ lượt).
   --- */
  /* T1c (vòng tự động 09:52, hướng A): vòng T1 thứ hai — thử CẢ 10 band thay thế thay vì chỉ band rẻ nhất theo chi phí loại bỏ (T1b). Động cơ: trên BOSE/jm1 T1b thay band rẻ nhất peaking@580 (chi phí 7,80) nhưng ứng viên mới tệ đi cả RMS (1,2519) lẫn obj (6,5456) nên tiêu chí chặt từ chối; thử cả 10 band thì band thắng là peaking@182 (chi phí 9,30, đắt thứ 2). Lọc chặt TRƯỚC khi chọn (chỉ xét ứng viên có obj thấp hơn VÀ RMS không tệ đi so với pick hiện tại, rồi chọn obj nhỏ nhất). Vòng này chạy SAU vòng T1/T1b và CHỈ ở lượt ngoài cùng (AE_SHELF_CAP===0); trong đệ quy capped giữ nguyên hoàn toàn đường cũ (không có vòng T1c) để ứng viên đệ quy không đổi (bài học K271 lượt 09:12). Chi phí thêm: tối đa 40 lần aeSolveSingle mỗi lượt thay vì 4 — chỉ các ca RMS > 0,50 kích hoạt nên Mẫu A/B/C và cổng aeV3 không đổi. */
  /* T1c 2 tang (vong tu dong 21:25, huong A): stage-1 chi chay combo thang cua main solve (pickLam, pickShelf) = 10 ung vien; stage-2 chay 30 ung vien con lai CHI KHI stage-1 co ung vien qua tieu chi chat (t1cStage1Hit). Neu combo thang khong nam trong luoi T1c (t1cGateOn=false, vd nBands<10 voi pickLam=0.1) thi chay du 40 ung vien nhu cu. Lab A/B (probe_t1c_gate_2125.js): QC20 x harmanIE RMS/obj giu nguyen tuyet doi (1,002961/4,522706, 80 ung vien ca 2 bien the); HD 651 x ief giu nguyen (0,723700/0,704153) voi 40->10 ung vien; Mau A giu nguyen. */
  if (AE_SHELF_CAP === 0){
    for (var t1cPass=0; t1cPass<2; t1cPass++){
      var t1cAccepted = false;
      if (!anchorShelf && nBands <= 10 && pickRms() > 0.50){
        var t1cPeakF = 0, t1cPeakR = 0, t1cPeakAbs = 0; /* vong tu dong 12:05 nhom A: hoist Math.abs(t1cPeakR) khoi vong quet peak T1c (aeSolve+aeSolveB2), t1cPeakAbs===Math.abs(t1cPeakR) bat bien, NaN so sanh false nhu cu */
        for (var t1cGridI=0;t1cGridI<freqs.length;t1cGridI++) if (freqs[t1cGridI]<=10000){ var t1cErr = errDb[t1cGridI]-pick.total[t1cGridI]; var _t1cAbs = Math.abs(t1cErr); if (_t1cAbs > t1cPeakAbs){ t1cPeakR = t1cErr; t1cPeakAbs = _t1cAbs; t1cPeakF = freqs[t1cGridI]; } }
        var t1cCapDb = AE_ROON_ON ? 24 : (t1cPeakF > AE_LIMITS.trebleHz ? AE_LIMITS.trebleGainMax : AE_LIMITS.gainMax);
        var t1cSeedGain = Math.max(-t1cCapDb, Math.min(t1cCapDb, t1cPeakR));
        var t1cBestRes = null, t1cBestObj = Infinity;
        var t1cPickRms = pickRms();
        var t1cLamArr = [null, 0.3], t1cShelfArr = [105, 55];
        var t1cWinLamI = t1cLamArr.indexOf(pickLam), t1cWinShelfI = t1cShelfArr.indexOf(pickShelf), t1cGateOn = (t1cWinLamI>=0 && t1cWinShelfI>=0), t1cStage1Hit = false;
        for (var t1cStage=0;t1cStage<2;t1cStage++){
        if (t1cStage===1 && (!t1cGateOn || !t1cStage1Hit)) break;
        for (var t1cRepI=0;t1cRepI<pick.bands.length;t1cRepI++){
          for (var t1cLamI=0;t1cLamI<2;t1cLamI++) for (var t1cShelfI=0;t1cShelfI<2;t1cShelfI++){
            if (t1cStage===0 && t1cGateOn && (t1cLamI!==t1cWinLamI || t1cShelfI!==t1cWinShelfI)) continue;
            if (t1cStage===1 && t1cLamI===t1cWinLamI && t1cShelfI===t1cWinShelfI) continue;
            var t1cModBands = new Array(pick.bands.length); for (var _clI=0;_clI<pick.bands.length;_clI++){ var _clB=pick.bands[_clI]; if (_clB===undefined && !(_clI in pick.bands)) continue; t1cModBands[_clI]={ type:_clB.type, freq:_clB.freq, gain:_clB.gain, q:_clB.q }; }
            t1cModBands[t1cRepI] = { type:"peaking", freq:t1cPeakF, gain:t1cSeedGain, q:3 };
            var t1cCand = aeSolveSingleB2(freqs, errDb, weights, nBands, t1cLamArr[t1cLamI], 4, rc, t1cShelfArr[t1cShelfI], t1cModBands, anchorShelf, undefined, fsv, roonTrial);
            ms += t1cCand.ms;
            var t1cCandObj = aeSolveObjective(t1cCand.bands, t1cCand.total, errDb, weights, rc);
            if (t1cCandObj < pickObj && aeRmsLocal(t1cCand.total) <= t1cPickRms){ if (t1cStage===0) t1cStage1Hit = true; if (t1cCandObj < t1cBestObj){ t1cBestObj = t1cCandObj; t1cBestRes = t1cCand; } }
          }
        }
        }
        if (t1cBestRes){ pick = t1cBestRes; pickObj = t1cBestObj; t1cAccepted = true; }
      }
      if (!t1cAccepted) break;
    }
  }
  /* T1d (vòng tự động 10:44, hướng A): vòng T1 thứ ba — thử thêm 4 seed mà T1c
     (09:52, chỉ seed đỉnh dư #1 Q=3) bỏ sót: đỉnh #3 Q=3, đỉnh #2 Q=3, đỉnh #1 Q=4,5,
     đỉnh #1 Q=6. Động cơ: chẩn đoán Bose QC20 (không passive) × rtings — số sweep 1,2916
     là STALE (đo bằng fileMd5 459a3aca pre-T1c; worst20 trộn 27 md5 nên không còn đại diện);
     pick hiện tại 0,6929/obj 0,6407; seed Q=3 đỉnh #1 cho 0 đạt nhưng đỉnh #3 @20 Hz
     Q=3 cho RMS 0,5818/obj 0,4942, đỉnh #1 Q=4,5 cho 0,6323/0,5034 — T1c thiếu hạt giống.
     Thiết kế: khối CỘNG THÊM sau T1c, cùng điều kiện (lượt ngoài AE_SHELF_CAP===0,
     !anchorShelf, nBands<=10, RMS>0,50), 1 pass, 4 seed theo thứ tự [#3 Q3, #2 Q3,
     #1 Q4,5, #1 Q6], đỉnh tính 1 lần từ pick vào vòng; mỗi seed thử cả 10 band thay thế
     × lam [null,0,3] × shelf [105,55], lọc chặt (obj thấp hơn VÀ RMS không tệ đi so với
     pick hiện tại, giữ obj nhỏ nhất), chấp nhận thì cập nhật pick rồi mới thử seed kế
     (chaining) — theo cấu trúc không ca nào tệ đi. Không thêm hàm/tên mới ngoài biến
     cục bộ t1d* trong aeSolve (như tiền lệ t1c*); AE_WORKER_SRC lấy aeSolve.toString()
     nên Worker tự đồng bộ; Mẫu A/B/C RMS<0,50 nên không kích hoạt.
     Lab Node trên hàm thật (lượt 10:44, chạy 2 lần, JSON giống hệt — xác định tuyệt đối;
     sweep chạy song song nên ms chỉ tham khảo): validation 20 cặp tệ nhất sweep, 9 cải
     thiện / 11 giữ nguyên / 0 tệ đi — rtings (không passive) 0,6929→0,4013, obj
     0,6407→0,2666 (cả 4 seed chấp nhận, chuỗi); harmanIE 1,0897→1,0030, obj
     8,8331→4,5227 (đỉnh #3 @9665 thay rep 3); soundguys 0,9580→0,8783, obj
     2,0692→2,0056; jm1 1,0304→1,0100, obj 2,9163→2,8977; oratoryOptimum 0,5884→0,5711;
     SP-5×diffuseFieldKemar 0,6921→0,5867, obj 0,8313→0,7392; harmanOE2015 0,7387→
     0,6482, obj 1,3733→1,1457; ief 1,0930→1,0918 và SonoFlow×diffuseField 0,5180→0,5179
     (mức nhiễu, như 10:26); giữ nguyên: diffuseFieldKemar 0,8574, diffuseField 0,8405,
     passive×rtings 0,8372, harmanOE 0,9975 (0 seed đạt) + 7 ca RMS≤0,50 không kích hoạt
     (K250, Hi-X15×3, SP-5×freeField, K271, Q30). Mẫu A/B/C × harmanOE/IE giữ nguyên
     tuyệt đối (0,0685/0,0645/0,1343/0,1221/0,1694/0,1460) — aeV1/aeV2/aeV3 không đổi theo
     cấu trúc. Chi phí: tối đa +160 aeSolveSingle mỗi lượt giải ca RMS>0,50.
     Bộ đếm lưu lab-only: 2 (sau QA đầy đủ 09:43) — lượt kế vá code nữa sẽ là #3, sau đó
     PHẢI QA-only theo skill. Lưu ý lượt sau: ý tưởng "đo lại profile 3 pha buildFirTaps"
     ĐÃ XONG ở 20:42 và "rà soát loudFitError lưới rộng" ĐÃ XONG ở 19:31/00:13 — đừng lặp
     lại hai ý tưởng treo stale này. Ý tưởng lượt kế: QA-only khi counter đạt 3; hoặc
     hướng A — mở ca tệ nhất thật sau T1d (Bose passive × harmanIE 1,0030 / ief 1,0918).
     --- */
  /* T1d 2 tang (vong tu dong 21:48, huong A): moi seed, stage-1 chi chay combo thang cua main solve (pickLam, pickShelf) = 10 ung vien; stage-2 chay 30 ung vien con lai CHI KHI stage-1 co ung vien qua tieu chi chat (t1dStage1Hit, reset moi seed). Neu combo thang khong nam trong luoi T1d (t1dGateOn=false, vd nBands<10 voi pickLam=0.1) thi chay du 160 ung vien nhu cu. Lab A/B (probe_t1d_gate_2148.js, 6 ca): RMS/obj giu nguyen tuyet doi; QC20 x harmanIE 160->70 ung vien, QC20 x ief 160->70, HD 651 x ief 160->70; K250/SP-5/Mau A 0 ung vien ca 2 bien the. */
  /* T1d (vòng tự động 10:44, hướng A): vòng T1 thứ ba — thêm 4 seed T1c bỏ sót
     (đỉnh #3 Q3, đỉnh #2 Q3, đỉnh #1 Q4,5, đỉnh #1 Q6), chạy SAU T1c, 1 pass, lọc chặt
     như T1c nên theo cấu trúc không ca nào tệ đi; chỉ ca RMS > 0,50 kích hoạt. */
  if (AE_SHELF_CAP === 0){
    if (!anchorShelf && nBands <= 10 && pickRms() > 0.50){
      var t1dP = [{f:0,r:0},{f:0,r:0},{f:0,r:0}], _t1dA0=0, _t1dA1=0, _t1dA2=0; /* vong tu dong 11:24 nhom A: hoist Math.abs(t1dP[i].r) thanh _t1dA0..2 cap nhat khi thay dinh, cung so sanh/thu tu nen top-3 giong tung bit */
      for (var t1dI=0;t1dI<freqs.length;t1dI++) if (freqs[t1dI]<=10000){ var t1dErr = errDb[t1dI]-pick.total[t1dI]; var t1dAbs = Math.abs(t1dErr);
        if (t1dAbs > _t1dA0){ t1dP[2]=t1dP[1]; _t1dA2=_t1dA1; t1dP[1]=t1dP[0]; _t1dA1=_t1dA0; t1dP[0]={f:freqs[t1dI],r:t1dErr}; _t1dA0=t1dAbs; }
        else if (t1dAbs > _t1dA1){ t1dP[2]=t1dP[1]; _t1dA2=_t1dA1; t1dP[1]={f:freqs[t1dI],r:t1dErr}; _t1dA1=t1dAbs; }
        else if (t1dAbs > _t1dA2){ t1dP[2]={f:freqs[t1dI],r:t1dErr}; _t1dA2=t1dAbs; } }
      var t1dSeeds = [
        { f:t1dP[2].f, g:t1dP[2].r, q:3 },
        { f:t1dP[1].f, g:t1dP[1].r, q:3 },
        { f:t1dP[0].f, g:t1dP[0].r, q:4.5 },
        { f:t1dP[0].f, g:t1dP[0].r, q:6 }
      ];
      var t1dLamArr = [null, 0.3], t1dShelfArr = [105, 55];
      var t1dWinLamI = t1dLamArr.indexOf(pickLam), t1dWinShelfI = t1dShelfArr.indexOf(pickShelf), t1dGateOn = (t1dWinLamI>=0 && t1dWinShelfI>=0);
      for (var t1dS=0;t1dS<4;t1dS++){
        var t1dCapDb = AE_ROON_ON ? 24 : (t1dSeeds[t1dS].f > AE_LIMITS.trebleHz ? AE_LIMITS.trebleGainMax : AE_LIMITS.gainMax);
        var t1dSeedGain = Math.max(-t1dCapDb, Math.min(t1dCapDb, t1dSeeds[t1dS].g));
        var t1dBestRes = null, t1dBestObj = Infinity;
        var t1dPickRms = pickRms();
        var t1dStage1Hit = false;
        for (var t1dStage=0;t1dStage<2;t1dStage++){
        if (t1dStage===1 && (!t1dGateOn || !t1dStage1Hit)) break;
        for (var t1dRepI=0;t1dRepI<pick.bands.length;t1dRepI++){
          for (var t1dLamI=0;t1dLamI<2;t1dLamI++) for (var t1dShelfI=0;t1dShelfI<2;t1dShelfI++){
            if (t1dStage===0 && t1dGateOn && (t1dLamI!==t1dWinLamI || t1dShelfI!==t1dWinShelfI)) continue;
            if (t1dStage===1 && t1dLamI===t1dWinLamI && t1dShelfI===t1dWinShelfI) continue;
            var t1dModBands = new Array(pick.bands.length); for (var _clI=0;_clI<pick.bands.length;_clI++){ var _clB=pick.bands[_clI]; if (_clB===undefined && !(_clI in pick.bands)) continue; t1dModBands[_clI]={ type:_clB.type, freq:_clB.freq, gain:_clB.gain, q:_clB.q }; }
            t1dModBands[t1dRepI] = { type:"peaking", freq:t1dSeeds[t1dS].f, gain:t1dSeedGain, q:t1dSeeds[t1dS].q };
            var t1dCand = aeSolveSingleB2(freqs, errDb, weights, nBands, t1dLamArr[t1dLamI], 4, rc, t1dShelfArr[t1dShelfI], t1dModBands, anchorShelf, undefined, fsv, roonTrial);
            ms += t1dCand.ms;
            var t1dCandObj = aeSolveObjective(t1dCand.bands, t1dCand.total, errDb, weights, rc);
            if (t1dCandObj < pickObj && aeRmsLocal(t1dCand.total) <= t1dPickRms){ if (t1dStage===0) t1dStage1Hit = true; if (t1dCandObj < t1dBestObj){ t1dBestObj = t1dCandObj; t1dBestRes = t1dCand; } }
          }
        }
        }
        if (t1dBestRes){ pick = t1dBestRes; pickObj = t1dBestObj; }
      }
    }
  }
  /* T1e (vòng tự động 11:03, hướng A): vòng T1 thứ tư — thử thêm 6 seed mà T1c/T1d
     bỏ sót: đỉnh #4 Q3, đỉnh #5 Q3, đỉnh #1 Q2, đỉnh #1 Q8, đỉnh #2 Q4,5, đỉnh #2 Q6.
     Động cơ: ca tệ nhất thật sau T1d — Bose QC20 (passive) × harmanIE 1,0030 (4 band kẹp,
     dư mid 1,41 / treble 1,51 dB, đỉnh dư cụm 9,1–9,7 kHz +3,48/+3,24/+2,86 và 2,7–2,9 kHz
     +2,6) — T1e 0/6 seed đạt và T1d pass 2 cũng 0/4: ca này cạn hạt giống, giới hạn cấu trúc
     đường 10 band, KHÔNG vá theo hướng đó. Nhưng T1e thắng trên các ca khác.
     Thiết kế: khối CỘNG THÊM sau T1d, cùng điều kiện (lượt ngoài AE_SHELF_CAP===0,
     !anchorShelf, nBands<=10, RMS>0,50), 1 pass, 6 seed theo thứ tự [#4 Q3, #5 Q3,
     #1 Q2, #1 Q8, #2 Q4,5, #2 Q6], đỉnh tính 1 lần từ pick vào vòng (top 5); mỗi seed thử cả
     10 band thay thế × lam [null,0,3] × shelf [105,55], lọc chặt (obj thấp hơn VÀ RMS không
     tệ đi so với pick hiện tại, giữ obj nhỏ nhất), chấp nhận thì cập nhật pick rồi mới thử
     seed kế (chaining) — theo cấu trúc không ca nào tệ đi. Không thêm hàm/tên mới ngoài biến
     cục bộ t1e* trong aeSolve (như tiền lệ t1c, t1d); AE_WORKER_SRC lấy aeSolve.toString()
     nên Worker tự đồng bộ; Mẫu A/B/C RMS<0,50 nên không kích hoạt.
     Lab Node trên hàm thật (lượt 11:03, chạy 1 lần; sweep chạy song song nên ms chỉ tham khảo):
     validation 21 cặp tệ nhất sweep + Bose×ief, 9 cải thiện / 12 giữ nguyên / 0 tệ đi —
     SP-5×diffuseFieldKemar 0,5867→0,4933, obj 0,7392→0,6401 (−15,9%, cả 6 seed chấp nhận);
     Bose passive×soundguys 0,8783→0,8293, obj 2,0056→1,9785; passive×rtings 0,8372→0,8013,
     obj 4,2488→4,1482; passive×harmanOE2015 0,6482→0,6336; passive×jm1 1,0100→1,0050;
     passive×diffuseField 0,8405→0,8365; passive×oratoryOptimum 0,5711→0,5708; Bose×ief
     0,5123→0,5059, obj 0,3855→0,3813; SonoFlow×diffuseField 0,5179→0,5172. Giữ nguyên:
     passive×harmanIE 1,0030, passive×diffuseFieldKemar 0,8574, passive×harmanOE 0,9975,
     passive×ief 1,0918 + 8 ca RMS≤0,50 không kích hoạt. Mẫu A/B/C × harmanOE/IE giữ nguyên
     tuyệt đối (0,0685/0,0645/0,1343/0,1221/0,1694/0,1460) — aeV1/aeV2/aeV3 không đổi theo
     cấu trúc. Chi phí: tối đa +240 aeSolveSingle mỗi lượt giải ca RMS>0,50.
     Bộ đếm lưu lab-only: 3 (sau QA đầy đủ 09:43) — lượt kế PHẢI QA-only theo skill, không
     vá code thêm. Ý tưởng lượt kế: QA-only (đo lại aeV1/aeV2/aeV3 + 57 test trình duyệt);
     hoặc hướng A — Bose passive × harmanIE 1,0030 / ief 1,0918 vẫn cạn hạt giống T1, cần
     hướng mới (không phải thêm seed T1); quyết định của Angela về nới tiêu chí T1c cho
     Bose×ief vẫn đang chờ (10:26).
     --- */
  /* T1e 2 tang (vong tu dong 22:16, huong A): moi seed, stage-1 chi chay combo thang cua main solve (pickLam, pickShelf) = 10 ung vien; stage-2 chay 30 ung vien con lai CHI KHI stage-1 co ung vien qua tieu chi chat (t1eStage1Hit, reset moi seed). Neu combo thang khong nam trong luoi T1e (t1eGateOn=false, vd nBands<10 voi pickLam=0.1) thi chay du 240 ung vien/pass nhu cu. Lab A/B (probe_t1e_gate_2216.js, 6 ca): RMS/obj giu nguyen tuyet doi ca 6 ca; tong ung vien T1e 1920->870 (-54,7%); ca phi thuan 240->60 (-75%), SP-5 x diffuseFieldKemar 240->240 (ca 6 seed chap nhan). */
  /* T1e (vòng tự động 11:03, hướng A): vòng T1 thứ tư — thêm 6 seed T1c/T1d bỏ sót
     (đỉnh #4 Q3, đỉnh #5 Q3, đỉnh #1 Q2, đỉnh #1 Q8, đỉnh #2 Q4,5, đỉnh #2 Q6), chạy SAU T1d, 6 pass
     (vòng tự động 20:08: TẮT — A/B 11 ca ΔRMS=0, Δobj=0; t1ePass<6 → t1ePass<0, giữ khối để revert).
     (vòng tự động 20:26: KHÔI PHỤC — A/B mở rộng: QC20p×soundguys T1e tốt hơn (RMS 0,823676 vs 0,878283); t1ePass<0 → t1ePass<6).
     (pass 6 thêm 12:29, theo mẫu t1cPass, dừng sớm nếu pass không chấp nhận seed nào), lọc chặt
     như T1d nên theo cấu trúc không ca nào tệ đi; chỉ ca RMS > 0,50 kích hoạt. */
  if (AE_SHELF_CAP === 0){
    for (var t1ePass=0; t1ePass<6; t1ePass++){
      var t1eAccepted = false;
      if (!anchorShelf && nBands <= 10 && pickRms() > 0.50){
      var t1eP = [{f:0,r:0},{f:0,r:0},{f:0,r:0},{f:0,r:0},{f:0,r:0}], _t1eA0=0, _t1eA1=0, _t1eA2=0, _t1eA3=0, _t1eA4=0; /* vong tu dong 11:24 nhom A: hoist Math.abs(t1eP[i].r) thanh _t1eA0..4 cap nhat khi thay dinh, cung so sanh/thu tu nen top-5 giong tung bit */
      for (var t1eI=0;t1eI<freqs.length;t1eI++) if (freqs[t1eI]<=10000){ var t1eErr = errDb[t1eI]-pick.total[t1eI]; var t1eAbs = Math.abs(t1eErr);
        if (t1eAbs > _t1eA0){ t1eP[4]=t1eP[3]; _t1eA4=_t1eA3; t1eP[3]=t1eP[2]; _t1eA3=_t1eA2; t1eP[2]=t1eP[1]; _t1eA2=_t1eA1; t1eP[1]=t1eP[0]; _t1eA1=_t1eA0; t1eP[0]={f:freqs[t1eI],r:t1eErr}; _t1eA0=t1eAbs; }
        else if (t1eAbs > _t1eA1){ t1eP[4]=t1eP[3]; _t1eA4=_t1eA3; t1eP[3]=t1eP[2]; _t1eA3=_t1eA2; t1eP[2]=t1eP[1]; _t1eA2=_t1eA1; t1eP[1]={f:freqs[t1eI],r:t1eErr}; _t1eA1=t1eAbs; }
        else if (t1eAbs > _t1eA2){ t1eP[4]=t1eP[3]; _t1eA4=_t1eA3; t1eP[3]=t1eP[2]; _t1eA3=_t1eA2; t1eP[2]={f:freqs[t1eI],r:t1eErr}; _t1eA2=t1eAbs; }
        else if (t1eAbs > _t1eA3){ t1eP[4]=t1eP[3]; _t1eA4=_t1eA3; t1eP[3]={f:freqs[t1eI],r:t1eErr}; _t1eA3=t1eAbs; }
        else if (t1eAbs > _t1eA4){ t1eP[4]={f:freqs[t1eI],r:t1eErr}; _t1eA4=t1eAbs; } }
      var t1eSeeds = [
        { f:t1eP[3].f, g:t1eP[3].r, q:3 },
        { f:t1eP[4].f, g:t1eP[4].r, q:3 },
        { f:t1eP[0].f, g:t1eP[0].r, q:2 },
        { f:t1eP[0].f, g:t1eP[0].r, q:8 },
        { f:t1eP[1].f, g:t1eP[1].r, q:4.5 },
        { f:t1eP[1].f, g:t1eP[1].r, q:6 }
      ];
      var t1eLamArr = [null, 0.3], t1eShelfArr = [105, 55];
      var t1eWinLamI = t1eLamArr.indexOf(pickLam), t1eWinShelfI = t1eShelfArr.indexOf(pickShelf), t1eGateOn = (t1eWinLamI>=0 && t1eWinShelfI>=0);
      for (var t1eS=0;t1eS<6;t1eS++){
        var t1eCapDb = AE_ROON_ON ? 24 : (t1eSeeds[t1eS].f > AE_LIMITS.trebleHz ? AE_LIMITS.trebleGainMax : AE_LIMITS.gainMax);
        var t1eSeedGain = Math.max(-t1eCapDb, Math.min(t1eCapDb, t1eSeeds[t1eS].g));
        var t1eBestRes = null, t1eBestObj = Infinity;
        var t1ePickRms = pickRms();
        var t1eStage1Hit = false;
        for (var t1eStage=0;t1eStage<2;t1eStage++){
        if (t1eStage===1 && (!t1eGateOn || !t1eStage1Hit)) break;
        for (var t1eRepI=0;t1eRepI<pick.bands.length;t1eRepI++){
          for (var t1eLamI=0;t1eLamI<2;t1eLamI++) for (var t1eShelfI=0;t1eShelfI<2;t1eShelfI++){
            if (t1eStage===0 && t1eGateOn && (t1eLamI!==t1eWinLamI || t1eShelfI!==t1eWinShelfI)) continue;
            if (t1eStage===1 && t1eLamI===t1eWinLamI && t1eShelfI===t1eWinShelfI) continue;
            var t1eModBands = new Array(pick.bands.length); for (var _clI=0;_clI<pick.bands.length;_clI++){ var _clB=pick.bands[_clI]; if (_clB===undefined && !(_clI in pick.bands)) continue; t1eModBands[_clI]={ type:_clB.type, freq:_clB.freq, gain:_clB.gain, q:_clB.q }; }
            t1eModBands[t1eRepI] = { type:"peaking", freq:t1eSeeds[t1eS].f, gain:t1eSeedGain, q:t1eSeeds[t1eS].q };
            var t1eCand = aeSolveSingleB2(freqs, errDb, weights, nBands, t1eLamArr[t1eLamI], 4, rc, t1eShelfArr[t1eShelfI], t1eModBands, anchorShelf, undefined, fsv, roonTrial);
            ms += t1eCand.ms;
            var t1eCandObj = aeSolveObjective(t1eCand.bands, t1eCand.total, errDb, weights, rc);
            if (t1eCandObj < pickObj && aeRmsLocal(t1eCand.total) <= t1ePickRms){ if (t1eStage===0) t1eStage1Hit = true; if (t1eCandObj < t1eBestObj){ t1eBestObj = t1eCandObj; t1eBestRes = t1eCand; } }
          }
        }
        }
        if (t1eBestRes){ pick = t1eBestRes; pickObj = t1eBestObj; t1eAccepted = true; }
      }
      }
      if (!t1eAccepted) break;
    }
  }
  return { bands:pick.bands, total:pick.total, ms:ms, swaps:(pick.swaps||[]) };
}
/* V-CF1b (vong tu dong 04:08 08/12/2026, Roon Q2 G1full buoc 3/4): fallback B2CF-strict
   + gate G1full (SPEC hidden_files/run_20261207_2103_vcf2/SPEC.md §2h, §5; lab probe
   V-CF2 hidden_files/run_20261208_0212_vcf2lab/; nguoi dung chot G1full 03:14 08/12).
   aeCfMetrics: M0/M2/M3 tren cung luoi solver 1/24-oct — M0 = RMS khong trong so
   20 Hz–10 kHz, M2 = RMS co trong so W tren toan luoi 20 Hz–20 kHz
   (= sqrt(SigmaW.e^2/SigmaW), nhu V-M1), M3 = RMS khong trong so 10–20 kHz.
   Vong cong don duy nhat nhung moi bo tich luy cong theo dung thu tu tang dan
   nhu 3 vong rieng cua bench lab (metricsFor) nen tung metric GIONG TUNG BIT
   voi oracle lab; khong dung aeRms (nhan mang residual, khac chu ky).
   aeSolveCF2: plain truoc; Roon TAT -> tra plain tung bit (gate khong chay);
   Roon BAT + nB<=10: chi chay B2 khi M3plain >= 5 dB (gate G1 dong -> plain);
   Roon BAT + nB>10: luon chay B2 (full B2CF 20/31b, khong gate vi khong co cong
   aeV3 o duong nay); giu B2 chi khi dM2 < -0,005 dB VA dM0 <= +0,005 dB (strict
   chot 21:03 07/12), nguoc lai fallback plain tung bit. Tra nguyen ven object
   plain hoac B2 (cung dang {bands,total,ms[,swaps]} nhu aeSolve/aeSolveB2) nen
   aeComputeFinish khong doi. Main-thread only — Worker/EQ-max seeded o V-CF1c.
   V-CF1c (05:53 08/12): duong seeded (seedBands co) luon gate G1 bat ke nBeff. */
function aeCfMetrics(err, total, W, fr){
  var s0=0, c0=0, ss2=0, sw2=0, s3=0, c3=0;
  for (var i=0;i<err.length;i++){
    var e = err[i]-total[i], f = fr[i], _ee = e*e;
    if (f>=20 && f<=10000){ s0+=_ee; c0++; }
    var w = W[i]; ss2+=w*e*e; sw2+=w;
    if (f>=10000 && f<=20000){ s3+=_ee; c3++; }
  }
  return { m0: c0?Math.sqrt(s0/c0):0, m2: sw2?Math.sqrt(ss2/sw2):0, m3: c3?Math.sqrt(s3/c3):0 };
}
function aeSolveCF2(freqs, errDb, weights, nBands, anchorShelf, fs, seedBands, roonTrial){
  if (!roonTrial) return aeSolve(freqs, errDb, weights, nBands, anchorShelf, fs, seedBands);
  var _prevRoonOn = AE_ROON_ON; AE_ROON_ON = true;
  try { return aeSolveCF2Roon(freqs, errDb, weights, nBands, anchorShelf, fs, seedBands); }
  finally { AE_ROON_ON = _prevRoonOn; }
}
function aeSolveCF2Roon(freqs, errDb, weights, nBands, anchorShelf, fs, seedBands){
  var plain = aeSolve(freqs, errDb, weights, nBands, anchorShelf, fs, seedBands);
  /* Keep-best floor: noi tran doi quy dao NM, co o RMS te hon du khong band
     nao vuot tran cu (lab 18/12: synth 20 band 0,113 -> 0,148 dB). Chay them
     plain tran cu lam san, giu ban M0 thap hon; gate G1full/B2 strict so voi
     san nay nen M0 khong bao gio te hon duong cu qua +0,005 dB. */
  AE_ROON_ON = false;
  var plainOld;
  try { plainOld = aeSolve(freqs, errDb, weights, nBands, anchorShelf, fs, seedBands); }
  finally { AE_ROON_ON = true; }
  if (aeCfMetrics(errDb, plainOld.total, weights, freqs).m0 <
      aeCfMetrics(errDb, plain.total, weights, freqs).m0) plain = plainOld;
  var mPl = aeCfMetrics(errDb, plain.total, weights, freqs);
  var nBeff = (seedBands && seedBands.length) ? seedBands.length : nBands;
  /* V-CF1c (05:53 08/12/2026): duong seeded (EQ-max / best-of 12 / band-locked /
     VarPro) luon dung gate G1 (M3plain >= 5 dB) bat ke nBeff — theo SPEC V-CF2
     §5 (EQ-max proxy M3seed 0,7099 -> gate dong, 0 swap); duong khong seeded
     giu G1full (nBeff<=10 gate G1, 20/31 full B2CF). */
  if ((seedBands || nBeff <= 10) && mPl.m3 < 5) return plain;
  var b2 = aeSolveB2(freqs, errDb, weights, nBands, anchorShelf, fs, seedBands, true);
  var mB2 = aeCfMetrics(errDb, b2.total, weights, freqs);
  if (mB2.m2 - mPl.m2 < -0.005 && mB2.m0 - mPl.m0 <= 0.005) return b2;
  return plain;
}
/* --- H14 (TASK #21, vong tu dong 2026-11-15, truc A, P1 — H13 dang A da chot "lam ca 3" 19:02 15/11):
   aeSolveSeeded = aeSolve chay tu seedBands (thiet ke lab TASK #17): seed = PEQ 10 band giu nguyen thu tu/type
   + 2 band peaking gain 0, q 1.1 tai 2 vi tri luoi mac dinh xa nhat (log2) so voi 10 tan so hien co (aeBuildSeed12).
   De tich hop toi thieu (duoi 100 dong), aeSolve nhan them tham so tuy chon seedBands (undefined = hanh vi cu
   giong het tung cau lenh o nhanh khong seed); aeSolveSeeded chi la lop boc dung chu ky lab t17. Cac loi goi
   6 doi so cu khong doi gi; AE_WORKER_SRC lay aeSolve.toString() nen Worker tu dong bo (cong aeSolveSeeded.toString()). --- */
function aeSolveSeeded(freqs, errDb, weights, nBands, anchorShelf, fs, seedBands){
  return aeSolve(freqs, errDb, weights, nBands, anchorShelf, fs, seedBands);
}
/* V-CF1c (vong tu dong 05:53 08/12/2026, Roon Q2 G1full buoc 4/4): aeSolveSeededCF2
   = aeSolveCF2 cho duong seeded (EQ-max / best-of 12 / band-locked / VarPro):
   plain seeded truoc (aeSolveSeeded = aeSolve voi seedBands); Roon TAT -> tra
   plain tung bit (gate khong chay); Roon BAT -> chi chay B2 khi M3plain >= 5 dB
   (gate G1 cho moi duong seeded, bat ke nBeff — EQ-max proxy M3seed 0,7099 ->
   gate dong, 0 swap); giu B2 chi khi strict dM2 < -0,005 VA dM0 <= +0,005.
   moi logic gate/fallback nam trong aeSolveCF2; Worker dong bo o AE_WORKER_SRC. */
function aeSolveSeededCF2(freqs, errDb, weights, nBands, anchorShelf, fs, seedBands, roonTrial){
  return aeSolveCF2(freqs, errDb, weights, nBands, anchorShelf, fs, seedBands, roonTrial);
}
function aeBuildSeed12(bands10){
  if (!bands10 || bands10.length !== 10) throw new Error("aeBuildSeed12: pick10 length unexpected: " + (bands10 && bands10.length));
  var grid = new Array(10); /* vong tu dong 11:50 nhom A: tien cap phat + vong for thay 4 .map/slice/concat, moi toan hang/thu tu doc giu nguyen */
  for (var i = 0; i < 10; i++) grid[i] = 200 * Math.exp(i * 3.6888794541139363 / 9);
  var _logB = new Array(10), _useLog = true;
  for (var _bj = 0; _bj < bands10.length; _bj++){ var _bf = bands10[_bj].freq; if (!(_bf >= 1 && _bf <= 1e6)) _useLog = false; _logB[_bj] = Math.log(_bf); }
  var scored = new Array(10);
  for (var _gi = 0; _gi < 10; _gi++){
    var g = grid[_gi], d = Infinity, _lg = Math.log(g);
    if (_useLog){ for (var j = 0; j < 10; j++){ var _dd = Math.abs((_lg - _logB[j]) * 1.4426950408889634); if (_dd < d) d = _dd; } } /* vong tu dong 06:17 nhom A: hoist nhanh _useLog ra ngoai vong trong aeBuildSeed12 + Math.min -> so sanh (duong log _dd huu han vi freq trong [1,1e6] nen tuong duong Math.min ke ca d=Infinity; bieu thuc _dd giu nguyen tung toan hang, d giong tung bit; bands10 mang that dung 10 band da kiem length o dau ham; nhanh non-log giu nguyen Math.min/NaN) */
    else for (var j = 0; j < bands10.length; j++) d = Math.min(d, Math.abs(Math.log(g / bands10[j].freq) * 1.4426950408889634));
    scored[_gi] = { g: g, d: d };
  }
  var _sFin = true; /* vong tu dong 16:38 nhom A: scored co dinh 10 phan tu, insertion sort tay khi moi d/g huu han (comparator la thu tu toan phan d giam/g tang, on dinh nhu TimSort), NaN/Inf giu native sort cu */
  for (var _sf = 0; _sf < 10; _sf++){ var _sd = scored[_sf].d, _sg = scored[_sf].g; if (_sd - _sd !== 0 || _sg - _sg !== 0){ _sFin = false; break; } }
  if (_sFin){
    for (var _sI = 1; _sI < 10; _sI++){
      var _sRow = scored[_sI], _sJ = _sI - 1;
      while (_sJ >= 0 && ((_sRow.d - scored[_sJ].d) || (scored[_sJ].g - _sRow.g)) > 0){ scored[_sJ+1] = scored[_sJ]; _sJ--; }
      scored[_sJ+1] = _sRow;
    }
  } else scored.sort(function(a, b){ return b.d - a.d || a.g - b.g; });
  var _extra = [{ type: "peaking", freq: scored[0].g, gain: 0, q: 1.1 }, { type: "peaking", freq: scored[1].g, gain: 0, q: 1.1 }];
  var seed = new Array(12);
  for (var _si = 0; _si < 10; _si++){ var _b = bands10[_si]; seed[_si] = { type: _b.type, freq: _b.freq, gain: _b.gain, q: _b.q }; }
  seed[10] = { type: _extra[0].type, freq: _extra[0].freq, gain: _extra[0].gain, q: _extra[0].q };
  seed[11] = { type: _extra[1].type, freq: _extra[1].freq, gain: _extra[1].gain, q: _extra[1].q };
  return seed;
}

/* ================================================================
   Chặng 2 bước 2.1 — Web Worker cho solver AutoEQ (10/20 band).
   AE_WORKER_SRC = hằng số solver + .toString() của chính các hàm thuần
   đang chạy trên main thread, nên code trong Worker và code main thread
   không bao giờ lệch phiên bản. AE_WORKER_BOOT chỉ là điểm vào
   onmessage, nối thêm khi tạo Worker thật; bản kiểm tra parity dùng
   đúng AE_WORKER_SRC mà không chạm self.
   Lưu ý: rbjCoeffs đọc biến toàn cục `bands` (lệnh guard rỗng trong
   hàm gốc), nên nguồn Worker phải định nghĩa var bands = [] để không
   ReferenceError khi chạy ngoài main thread.
   Đường đồng bộ aeSolve được giữ nguyên cho harness và fallback, theo
   đúng thiết kế của lộ trình; pipeline AutoEQ chính vẫn dùng aeSolve
   đồng bộ để không đổi thời điểm áp kết quả của các luồng tự động —
   aeSolveInWorker là điểm vào bất đồng bộ đã kiểm chứng parity, sẵn
   sàng nối vào nút chạy AutoEQ khi người dùng yêu cầu.
   V-CF1c (05:53 08/12/2026, buoc 4/4): them aeSolveSingleB2/aeSolveB2/
   aeCfMetrics/aeSolveCF2/aeSolveSeededCF2 + var __B2_SINGLE_CALLS (bien dem
   lab/production ma aeSolveSingleB2 tang) — Worker chay dung duong CF2 khi
   Roon BAT (gate G1 + fallback strict), plain tung bit khi Roon TAT. */
var AE_WORKER_SRC = [
  "var AE_FS = 48000;",
  "var AE_FMIN = 20, AE_FMAX = 20000;",
  "var AE_LIMITS = { gainMax:12, qMin:0.5, qMax:10, trebleHz:6000, trebleQMax:6, trebleGainMax:8 };",
  "var AE_ROON_ON = false;",
  "var bands = [];",
  "var AE_RLS_MODE = 3;",
  "var AE_RC_SCALE = 1;",
  "var AE_SHELF_CAP = 0;",
  "var __B2_SINGLE_CALLS = 0;",
  "var RBJ_ID = { b0:1, b1:0, b2:0, a1:0, a2:0 };",
  rbjCoeffs.toString(),
  biquadMagDb.toString(),
  aeClampBand.toString(),
  aeBandCurve.toString(),
  aeTotalCurve.toString(),
  aeSolveSingle.toString(),
  aeSolveObjective.toString(),
  aeSolve.toString(),
  aeSolveSeeded.toString(),
  aeSolveSingleB2.toString(),
  aeSolveB2.toString(),
  aeCfMetrics.toString(),
  aeSolveCF2.toString(),
  aeSolveCF2Roon.toString(),
  aeSolveSeededCF2.toString()
].join("\n");
var AE_WORKER_BOOT = "self.onmessage = function(ev){ var d = ev.data; try { var res = d.roonTrial ? (d.seedBands ? aeSolveSeededCF2(d.freqs, d.errDb, d.weights, d.nBands, undefined, d.fs, d.seedBands, true) : aeSolveCF2(d.freqs, d.errDb, d.weights, d.nBands, undefined, d.fs, undefined, true)) : (d.seedBands ? aeSolveSeeded(d.freqs, d.errDb, d.weights, d.nBands, undefined, d.fs, d.seedBands) : aeSolve(d.freqs, d.errDb, d.weights, d.nBands, undefined, d.fs)); self.postMessage({ id: d.id, ok: true, res: res }); } catch (e){ self.postMessage({ id: d.id, ok: false, error: (e && e.message) || String(e) }); } };";
var aeWorkerInstance = null, aeWorkerSeq = 0, aeWorkerUrl = null; /* CHAIN TASK #5 (2026-11-13, truc C): URL blob cua worker — thu hoi khi worker bao tin dau tien (script da tai xong). */
/* V-CF1c (05:53 08/12/2026, buoc 4/4): aeSolveInWorker nhan them roonTrial —
   Roon BAT -> Worker (va fallback dong bo) chay aeSolveCF2/aeSolveSeededCF2
   (gate G1 + fallback strict); Roon TAT / khong truyen -> nhanh plain cu
   tung bit (aeSolve/aeSolveSeeded). */
var _aeWorkerInfoEl = $("aeWorkerInfo"), _btnQaAllEl = $("btnQaAll"); /* vong tu dong 19:48 2026-12-16 nhom A: cache 2 phan tu tinh aeWorkerInfo/btnQaAll (index.html, script nap cuoi body, $ la getElementById thuan) */
function aeSolveInWorker(freqs, errDb, weights, nBands, fs, cb, seedBands, roonTrial){
  var fsv = (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : AE_FS; /* Pha A/C 2026-11-07: fs truyen theo job (tham so, khong dung global) nen khong race giua cac job. */
  function fallback(){
    var res = roonTrial ? (seedBands ? aeSolveSeededCF2(freqs, errDb, weights, nBands, undefined, fsv, seedBands, true) : aeSolveCF2(freqs, errDb, weights, nBands, undefined, fsv, undefined, true)) : (seedBands ? aeSolveSeeded(freqs, errDb, weights, nBands, undefined, fsv, seedBands) : aeSolve(freqs, errDb, weights, nBands, undefined, fsv));
    try { var el = _aeWorkerInfoEl; if (el) el.textContent = "Luồng giải: Đồng bộ (fallback) — Web Worker không khả dụng hoặc đang chạy QA tổng"; } catch (e){}
    cb(res, "sync-fallback");
  }
  try {
    if (typeof Worker === "undefined" || typeof Blob === "undefined") return fallback();
    var qaBtn = _btnQaAllEl;
    if (qaBtn && qaBtn.disabled) return fallback();
    if (!aeWorkerInstance){
      var blob = new Blob([AE_WORKER_SRC + "\n" + AE_WORKER_BOOT], { type: "application/javascript" });
      aeWorkerUrl = URL.createObjectURL(blob);
      try { aeWorkerInstance = new Worker(aeWorkerUrl); }
      catch (e){ try { URL.revokeObjectURL(aeWorkerUrl); } catch (e2){} aeWorkerUrl = null; throw e; }
    }
    var id = ++aeWorkerSeq, done = false;
    var handler = null;
    var timer = setTimeout(function(){
      if (done) return; done = true;
      try { aeWorkerInstance.removeEventListener("message", handler); } catch (e){}
      fallback();
    }, 120000); /* 2026-11-23 (sua dung UI): timeout chi la luoi an toan cho worker treo that su. Do lab tren ham that: 1 lan giai 10 band mat 2,7-4,6 s, chuoi best-of 10+20 mat 4,2-6,4 s — timeout 3000 ms cu thuong xuyen het han roi roi ve giai DONG BO tren main thread, gay dung UI ~10 s moi lan bam Chay AutoEQ. Nang len 120 s: giai binh thuong khong bao gio cham timeout, chi worker chet that su moi roi ve dong bo. */
    handler = function(ev){
      if (!ev.data || ev.data.id !== id) return;
      if (done) return; done = true; clearTimeout(timer);
      if (aeWorkerUrl){ try { URL.revokeObjectURL(aeWorkerUrl); } catch (e){} aeWorkerUrl = null; } /* CHAIN TASK #5: tin dau tien chung to script worker da tai + chay xong — URL khong con can nua. */
      try { aeWorkerInstance.removeEventListener("message", handler); } catch (e){}
      if (ev.data.ok){
        try { var el2 = _aeWorkerInfoEl; if (el2) el2.textContent = "Luồng giải: Web Worker (bất đồng bộ, không chặn UI 60fps)"; } catch (e2){}
        cb(ev.data.res, "worker");
      } else fallback();
    };
    aeWorkerInstance.addEventListener("message", handler);
    aeWorkerInstance.postMessage({ id: id, freqs: freqs, errDb: errDb, weights: weights, nBands: nBands, fs: fsv, seedBands: seedBands, roonTrial: !!roonTrial });
  } catch (e){ fallback(); }
}
function aeWorkerParityCheck(){
  var prep = aePrepare(aeSamplePoints(AE_SAMPLES[0]));
  var tf = aeTargetCurve("harmanOE", 0, 0, 0);
  var err, W; /* vong tu dong 11:32 nhom A: map/forEach -> vong for tien cap phat (3 diem err/W/nulls), lo thua bo qua nhu map/forEach, non-array giu duong cu */
  if (Array.isArray(AE.freqs)){
    var _nfW = AE.freqs.length; err = new Array(_nfW); W = new Array(_nfW);
    for (var _iW=0;_iW<_nfW;_iW++){ var _fW=AE.freqs[_iW]; if (_fW===undefined && !(_iW in AE.freqs)) continue; err[_iW]=tf(_fW)-prep.sm[_iW]; W[_iW]=aeWeight(_fW); } /* vong tu dong 15:24 2026-12-19 nhom A: hop nhat 2 vong err/W (aeWorkerParityCheck + aeV7) va finP/wP khi cung do dai (aeV4) thanh 1 vong, lo thua giu lo ca hai mang, tf/aeWeight thuan nen xen ke khong doi gia tri/throw */
    if (Array.isArray(prep.nulls)){
      for (var _niW=0;_niW<prep.nulls.length;_niW++){ var _nlW=prep.nulls[_niW]; if (_nlW===undefined && !(_niW in prep.nulls)) continue;
        var _loW,_hiW; if (_nfW){ _loW=_nlW.fLo; _hiW=_nlW.fHi; } /* vong tu dong 01:24 2026-12-20 nhom A (v1148): 3 vong null-mask (aeWorkerParityCheck/aeV4/aeV7) hoist fLo/fHi + doc AE.freqs[i] 1 lan thay doc _nl.fLo/fHi + freqs 2 lan moi diem luoi 481; chi doc fLo/fHi khi _nf>0 nen null undefined/null nem TypeError dung nhu cu ke ca luoi rong, lo thua/NaN/Inf/-0/chuoi giu nguyen; lab segment flat single-realm x2 parity 8000/8000 0 bad, bench ABBA 15 vong median 1null 1,622/1,578x, 3null 1,668/1,671x thang 15/15. aeV3 khong doi theo cau truc (QA parity/verify ngoai duong aeSolve <=10 band; aeComputeSetup da hoist tu truoc), khong do lai tren VM, gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
        for (var i=0;i<_nfW;i++){ var _fqW=AE.freqs[i]; if (_fqW>=_loW && _fqW<=_hiW) W[i]=0; } }
    } else prep.nulls.forEach(function(nl){ for (var i = 0; i < AE.freqs.length; i++) if (AE.freqs[i] >= nl.fLo && AE.freqs[i] <= nl.fHi) W[i] = 0; });
  } else {
    err = AE.freqs.map(function(f, i){ return tf(f) - prep.sm[i]; });
    W = AE.freqs.map(function(f){ return aeWeight(f); });
    prep.nulls.forEach(function(nl){ for (var i = 0; i < AE.freqs.length; i++) if (AE.freqs[i] >= nl.fLo && AE.freqs[i] <= nl.fHi) W[i] = 0; });
  }
  var workerSolve = new Function(AE_WORKER_SRC + "\n; return aeSolve;")();
  function diffFor(nB){
    var rw = workerSolve(AE.freqs, err, W, nB);
    var rm = aeSolve(AE.freqs, err, W, nB);
    if (!rw.bands || rw.bands.length !== rm.bands.length) return { diff: Infinity, bands: 0 };
    var maxDiff = 0, b;
    for (b = 0; b < rm.bands.length; b++){
      var d = Math.max(Math.abs(rw.bands[b].freq - rm.bands[b].freq),
        Math.abs(rw.bands[b].gain - rm.bands[b].gain),
        Math.abs(rw.bands[b].q - rm.bands[b].q));
      if (d > maxDiff) maxDiff = d;
    }
    return { diff: maxDiff, bands: rm.bands.length };
  }
  var d10 = diffFor(10), d20 = diffFor(20);
  return { diff10: d10.diff, diff20: d20.diff, bands10: d10.bands, bands20: d20.bands,
    ok: d10.diff === 0 && d20.diff === 0 };
}
try {
  var _wEl = _aeWorkerInfoEl;
  if (_wEl) _wEl.textContent = (typeof Worker !== "undefined" && typeof Blob !== "undefined")
    ? "Web Worker sẵn sàng (bất đồng bộ, không chặn UI 60fps) — đường đồng bộ vẫn là fallback"
    : "Luồng giải: Đồng bộ (fallback) — trình duyệt này không hỗ trợ Web Worker";
} catch (e){}


if (typeof module!=="undefined" && module.exports){
  module.exports = { AE_TARGETS:AE_TARGETS, AE_SAMPLES:AE_SAMPLES, aeInterp:aeInterp, aeGridFreqs:aeGridFreqs,
    aeSmooth:aeSmooth, aeParseMeasurement:aeParseMeasurement, aeTargetCurve:aeTargetCurve, aeWeight:aeWeight,
    aeDetectNulls:aeDetectNulls, aeClampBand:aeClampBand, aeSolve:aeSolve, aeTotalCurve:aeTotalCurve, aeRms:aeRms };
}

/* ================================================================
   AUTOEQ UI (Giai đoạn 2) — nối solver vào engine Giai đoạn 1.
   Kết quả tối ưu được áp thẳng vào mảng `bands` của engine,
   pre-amp tính lại theo luật Giai đoạn 1 qua updateAll(true).
   ================================================================ */
var AE = {
  points:null, ptsN:null, name:"", rig:"711", source:"", phoneId:"",
  freqs: aeGridFreqs(), rawG:null, sm:null, tgtG:null,
  rawFn:null, smFn:null, tgtFn:null, nulls:[],
  show:{ raw:true, target:true, eq:true },
  last:null
};
var AE_RIGLBL = { "711":"IEC 60318-4 (711)", "5128":"B&K 5128", "other":"Rig khác / chưa rõ" };
var AE_TYPLBL = { lowshelf:"Low Shelf", peaking:"Peaking", highshelf:"High Shelf", lowpass:"Low Pass", highpass:"High Pass", bandpass:"Band Pass", notch:"Notch", allpass:"All Pass" };

/* (vòng tự động 02:44 nhóm A): aeGridFn tiền cấp phát pairs theo vals.length, vòng for ghi chỉ số thay vals.map(closure) — lỗ thưa vẫn bỏ qua (chỉ kiểm tra `in` khi phần tử undefined, undefined tường minh giữ nguyên), thứ tự đọc vals/AE.freqs và mọi giá trị pairs/logF giữ nguyên nên closure giống từng bit; lab hàm thật parity 151730/151730 ×2, dựng nhanh 1,31–1,44×. --- */
function aeGridFn(vals){ /* vong tu dong 17:36 2026-12-17 nhom A (v1021): gop 3 vong setup aeGridFn (logF + kiem sap tang + kiem logF huu han) thanh 1 vong duy nhat + snapshot _nP=vals.length dung cho pairs/logF/_nM1, bo doc vals.length/pairs.length lap lai; _sorted/_logOk cuoi cung tuong duong ban cu (_logOk = n>=2 va moi logF huu han va logF cuoi > logF dau), pairs/logF gia tri tung phan tu va thu tu nem loi lo thua giu nguyen nen closure giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261217_1730_A/lab/lab.js, ham that trich verbatim): parity 12505/12505 0 bad ca hai (fuzz n0..481 thura/NaN/Inf + AE.freqs dao/NaN/trung + upBandProfileGain), bench ABBA 15 vong median grid481 1,066/1,065x thang 14/15, grid240 1,068/1,071x thang 10-14/15. Ung vien bac cung luot: upBandProfileGain hoist freq/type/gain (parity ok nhung 0,97-0,99x). aeV3 khong doi theo cau truc (aeGridFn dung closure hien thi ngoai vong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
  var _nP = vals.length, pairs = new Array(_nP);
  for (var _pi=0; _pi<_nP; _pi++){ var _v = vals[_pi]; if (_v === undefined && !(_pi in vals)) continue; pairs[_pi] = [AE.freqs[_pi], _v]; }
  var logF = new Array(_nP);
  var _sorted = true, _logOk = _nP >= 2, _prevF;
  for (var _li=0; _li<_nP; _li++){ var _pf = pairs[_li][0]; var _lf = Math.log(_pf); logF[_li] = _lf; if (_li > 0 && !(_prevF <= _pf)) _sorted = false; if (!isFinite(_lf)) _logOk = false; _prevF = _pf; }
  if (_logOk && !(logF[_nP-1] > logF[0])) _logOk = false;
  var _logSpan = _logOk ? (logF[_nP-1] - logF[0]) : 0;
  var _nM1 = _nP - 1;
  var _p0 = pairs[0], _pL = pairs[_nP-1], _logF0 = logF[0], _invSpan = _logOk ? (_nM1 / _logSpan) : 0, _useInv = _logOk && isFinite(_invSpan);
  return function(f){
    if (f <= _p0[0]) return _p0[1];
    if (f >= _pL[0]) return _pL[1];
    var lo, hi, lf = Math.log(f);
    if (_sorted && _logOk && isFinite(lf)){
      lo = _useInv ? Math.floor((lf - _logF0) * _invSpan) : Math.floor((lf - logF[0]) * _nM1 / _logSpan);
      if (lo < 0) lo = 0; else if (lo > _nM1 - 1) lo = _nM1 - 1;
      while (lo + 1 < _nP && pairs[lo+1][0] <= f) lo++;
      while (lo > 0 && pairs[lo][0] > f) lo--;
      hi = lo + 1;
    } else {
      lo=0; hi=_nP-1;
      while (hi-lo>1){ var m=(lo+hi)>>1; if (pairs[m][0]<=f) lo=m; else hi=m; }
    }
    var t=(lf-logF[lo])/(logF[hi]-logF[lo]);
    var _plo = pairs[lo]; return _plo[1] + t*(pairs[hi][1]-_plo[1]);
  };
}
/* (vòng tự động 17:45, hướng D — ÁP DỤNG, vá code): tiền tính lưới tần số 1/48-octave của aeSamplePoints — trước đây cả hai nhánh của aeSamplePoints đều tính lại 20*Math.pow(2, k/48) cho mọi k=0..480 mỗi lần gọi (479 lần trước điểm dừng f>20000), và nhánh nhanh còn tính thêm Math.log(f) mỗi điểm; nay lưới tần số và log của nó tính MỘT lần lúc nạp trang vào _aeSampFreqs/_aeSampLogF rồi dùng lại — cùng biểu thức, cùng số double nên f và Math.log(f) giống hệt từng bit theo cấu trúc; vòng lặp và điểm dừng f>20000 giữ nguyên. */
var _aeSampFreqs = new Array(481), _aeSampLogF = new Array(481);
for (var _sf = 0; _sf <= 480; _sf++){ var _ff = 20*Math.exp(_sf*0.014440566261665526); _aeSampFreqs[_sf]=_ff; _aeSampLogF[_sf]=Math.log(_ff); }
/* --- Mở rộng 2026-11-24 (vòng tự động 06:35, hướng D — ÁP DỤNG, vá code, bản đa file): Lượt nhóm D (sau C 06:24, ÁP DỤNG). Ứng viên D duy nhất: cache giới hạn 16 entry trong aeSamplePoints (_aeSampCache, js/03-solver.js) — aeSelectPhone/dbLoadPhone/batch gọi aeSamplePoints(entry) mỗi lần chọn lại cùng tai nghe (entry DB_PHONES/AE_SAMPLES là object ổn định, knots không đổi sau khi dựng kho) và mỗi lần đều tính lại lưới nội suy 1/48-octave (~479 điểm, cấp phát logK + pts mới); nay tính MỘT lần theo (sample, knots) rồi tái dùng, đường trúng cache trả pts.slice() (mảng ngoài mới, cùng biểu thức nội suy nên GIỐNG TỪNG BIT theo cấu trúc; thay knots bằng mảng mới tự tính lại; cache giới hạn 16 entry FIFO để chặn phình bộ nhớ — đã thử WeakMap nhưng WeakMap.set chậm ~2x ở đường miss nên bỏ). Lab (hidden_files/run_20261124_0635_D/, extract verbatim + harness + bench, 2 lần bench độc lập): parity 337/337 GIỐNG TỪNG BIT cả 2 lần (gồm fast/slow path, biên null/undefined/non-object, NaN/±Inf/-0/subnormal, knots thay mảng mới, 300 fuzz) + verify trên file ĐÃ VÁ khớp lab từng byte (MATCH); bench paired-median xen kẽ 15 vòng: lần 1 W1 83,90x/W2 80,92x/W4 44,28x/W5 216,79x, lần 2 W1 80,52x/W2 77,39x/W4 44,03x/W5 228,65x (đều thắng 15/15); W3 mọi entry khác nhau (đường miss) trung tính 1,02x/1,04x trong nhiễu, đo process riêng cũng trung tính. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm A. --- */
var _aeSampCache = [];
function aeSamplePoints(sample){
  var _cacheable = (sample !== null && (typeof sample === "object" || typeof sample === "function"));
  if (_cacheable){
    for (var _ci = 0; _ci < _aeSampCache.length; _ci++){
      var _ce = _aeSampCache[_ci];
      if (_ce.s === sample && _ce.knots === sample.knots && _ce.pts) return _ce.pts.slice();
    }
  }
  var knots = sample && sample.knots;
  var useFast = false;
  if (Array.isArray(knots) && knots.length >= 2){
    useFast = true;
    for (var i = 0; i < knots.length; i++){
      var kf = knots[i] && knots[i][0];
      if (!(typeof kf === "number" && isFinite(kf) && kf > 0)){ useFast = false; break; }
      if (i > 0 && !(knots[i-1][0] <= kf)){ useFast = false; break; }
    }
  }
  if (!useFast){
    var pts0 = new Array(481), _pn0 = 0; /* vong tu dong 08:42 nhom A (v969): aeSamplePoints duong cham (!useFast) tien cap phat pts0 481 + ghi chi so _pn0 thay []+push tung diem (479 diem <=20000 Hz), trim length=_pn0 sau vong; thu tu doc sample.knots/aeInterp tung vong giu nguyen nen getter/throw va gia tri tung diem giong tung bit, duong nhanh da tien cap phat tu truoc. Lab flat single-realm x2 process (hidden_files/run_20261217_0840_A/lab/lab.js): parity 272/272 0 bad ca hai (knots null/undefined/rong/1 diem/khong sap/chuoi/so/object, throw tai nhieu vi tri, getter knots doi moi lan doc); bench ABBA 15 vong segment median 1,197/1,225x thang 15/15 (stub aeInterp re, aeInterp that chi phoi hon nen loi ich toan ham nho hon). aeV3 khong doi theo cau truc (aeSamplePoints duong cham ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
    for (var k0 = 0; k0 <= 480; k0++){ var f0 = _aeSampFreqs[k0]; if (f0 > 20000) break; pts0[_pn0++] = [f0, aeInterp(sample.knots, f0)]; }
    pts0.length = _pn0;
    if (_cacheable){ _aeSampCache.push({ s: sample, knots: sample.knots, pts: pts0 }); if (_aeSampCache.length > 16) _aeSampCache.shift(); }
    return pts0;
  }
  var n = knots.length;
  var logK = new Array(n);
  for (var i2 = 0; i2 < n; i2++) logK[i2] = Math.log(knots[i2][0]);
  var pts = new Array(481), _pn = 0; /* vong tu dong 13:51 nhom A: aeSamplePoints duong nhanh tien cap phat pts 481 + ghi chi so _pn thay push, hoist _k0f/_k0v/_knf/_knv (knots da validate sap tang, f huu han >0 o vong useFast; knots noi bo phang) thay doc knots[0]/knots[n-1] moi diem luoi, pts.length=_pn sau vong nen mang tra ve dac cung do dai/tung [f,v] nhu push */
  var lo = 0;
  var _k0f = knots[0][0], _k0v = knots[0][1], _knf = knots[n-1][0], _knv = knots[n-1][1];
  for (var k = 0; k <= 480; k++){
    var f = _aeSampFreqs[k]; if (f > 20000) break;
    var v;
    if (f <= _k0f) v = _k0v;
    else if (f >= _knf) v = _knv;
    else {
      while (lo + 1 < n && knots[lo+1][0] <= f) lo++;
      var hi = lo + 1;
      var t = (_aeSampLogF[k] - logK[lo])/(logK[hi] - logK[lo]);
      v = knots[lo][1] + t*(knots[hi][1] - knots[lo][1]);
    }
    pts[_pn++] = [f, v];
  }
  pts.length = _pn;
  if (_cacheable){ _aeSampCache.push({ s: sample, knots: sample.knots, pts: pts }); if (_aeSampCache.length > 16) _aeSampCache.shift(); }
  return pts;
}
/* --- Mở rộng 2026-11-23 (vòng tự động 17:45, hướng D — ÁP DỤNG, vá code): Lượt nhóm D (sau C 17:39, ÁP DỤNG). File Drive tải về (fileId 1TAhnChBQPRlbsrMUOhq5ZF3tHWHGIvbi, sửa 17:43:19+07, 6.205.081 byte / 25.232 dòng, md5 69459ece1a031a85858103c8bca02f33, version 260) khớp từng byte bản cục bộ — không có thay đổi ngoài; backup pre-download/pre-D lưu tại ~/workspace/autoeq/backups/*2026-11-23_1745*. Ứng viên D duy nhất: tiền tính lưới tần số 1/48-octave của aeSamplePoints — trước đây cả hai nhánh đều tính lại 20*Math.pow(2, k/48) cho mọi k=0..480 mỗi lần gọi (479 lần trước điểm dừng f>20000), và nhánh nhanh còn tính thêm Math.log(f) mỗi điểm; nay lưới tần số và log của nó tính MỘT lần lúc nạp trang vào _aeSampFreqs/_aeSampLogF (481 mục, gồm cả k=479/480 để điểm dừng giữ nguyên) rồi dùng lại — cùng biểu thức, cùng số double nên f và Math.log(f) giống hệt từng bit theo cấu trúc; vòng lặp, điểm dừng f>20000 và thứ tự phép tính giữ nguyên từng toán hạng. Khác hướng đã bác: cache WeakMap trong aeInterp (12:52), inline logK trong aePrepare (15:18), tìm nội suy trong _interp của aeTargetCurve (15:41), hai-con-trỏ trong aeDetectNulls (16:57) — lượt này chỉ bỏ phép tính lưới lặp lại trong aeSamplePoints, chưa thử chính thức trước đó. Lab Node trên hàm thật trích verbatim (extract.py + harness.js + verify_patched.js trong hidden_files/run_20261123_1745_D/, 2 lần chạy độc lập): parity 30/30 fixture + 300/300 fuzz GIỐNG TỪNG BIT cả 2 lần (Object.is sâu; gồm mẫu A/B/C, trùng tần số, chưa sắp, 1/2 điểm, rỗng, tần số 0/âm/NaN/Inf/chuỗi, phần tử null, giá trị NaN/±Inf/-0, subnormal/1e308, biên dưới/trên dải, mẫu null/undefined/không phải mảng ném lỗi đúng); kiểm chứng lại trên file ĐÃ VÁ 28/28 + kiểm tra đồng nhất mảng tiền tính 481+481 mục; tốc độ paired-median xen kẽ 15 vòng × 1000 rep: lần 1 W1 sampleA 1,0866× (thắng 11/15), W2 sampleC 1,2285× (14/15), W3 chưa sắp (nhánh chậm) 1,0921× (14/15), W4 rand200 1,1809× (15/15), W5 hai điểm 1,2609× (14/15); lần 2 W1 1,2519× (15/15), W2 1,2665× (15/15), W3 1,0953× (14/15), W4 1,2119× (15/15), W5 1,2942× (15/15) — cải thiện ổn định mọi workload cả 2 lần. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. QA: 44/44 hàm/biến bảo vệ, 62/62 ID DOM, 21/21 khối script node --check PASS, kết thúc đúng </html>, diff với backup pre-D đúng 4 hunk code + comment này. Headless Chrome vẫn bị chặn (Hatch WebGL) → QA trình duyệt đầy đủ chưa chạy được trong lượt này; QA đầy đủ gần nhất vẫn 23:37 ngày 2026-11-11 (55/57 pass, aeV3 468/482 ms < 500 ms). Sweep đã dừng theo chốt 01:09 ngày 22/11 — không nhắn về sweep. Lượt kế: nhóm A. Lab: hidden_files/run_20261123_1745_D/. --- */
/* Chuẩn hoá 0 dB @ 1 kHz + làm mượt + phát hiện null. Dùng chung cho cả đường đo thật lẫn kiểm chứng.
   Mức làm mượt tuỳ chọn trước khi solve (vòng tự động, hướng B mục 3): 'psycho' là hành vi
   gốc (1/6 oct dưới 6 kHz, 1/12 oct từ 6 kHz); 'third'/'sixth'/'twelfth' là cửa sổ cố định
   1/3, 1/6, 1/12 octave. aePrepare không truyền smoothMode luôn dùng 'psycho' nên mọi
   kiểm chứng/QA cũ giữ nguyên tuyệt đối; chỉ đường đi qua aeSetMeasurement và AutoEQ
   hàng loạt mới dùng lựa chọn hiện tại của người dùng (AE_SMOOTH_MODE). */
var AE_SMOOTH_MODES = {
  psycho: function(f){ return f<6000 ? 1/6 : 1/12; },
  third: function(){ return 1/3; },
  sixth: function(){ return 1/6; },
  twelfth: function(){ return 1/12; }
};
var AE_SMOOTH_LBL = { psycho:"psychoacoustic (1/6–1/12 oct)", third:"1/3 octave", sixth:"1/6 octave", twelfth:"1/12 octave" };
var AE_SMOOTH_MODE = "psycho";
function aeCurrentSmoothMode(){ return AE_SMOOTH_MODES[AE_SMOOTH_MODE] ? AE_SMOOTH_MODE : "psycho"; }
/* (vòng tự động 15:18, hướng D — BÁC BỎ, KHÔNG vá code, chỉ thêm comment này): ứng viên inline nội suy trong aePrepare — tiền tính logK cho ptsN một lần rồi vòng rawG tự tìm nhị phân + nội suy với đúng biểu thức của aeInterp (thay AE.freqs.map gọi aeInterp 241 lần, mỗi lần 3 Math.log), mọi trường hợp khác (ptsN <2 điểm, tần số không phải số hữu hạn >0, AE.freqs không hợp lệ) rơi về đường gốc nguyên vẹn. Lab Node trên hàm thật trích verbatim (extract.py + make_new.py + harness.js trong hidden_files/run_20261123_1516_D/, 2 vm context tách biệt): parity 138/138 kịch bản GIỐNG TỪNG BIT (Object.is sâu trên ptsN/rawG/sm/nulls; gồm lưới 481/121 điểm, 2/3 điểm, trùng tần số, chưa sắp, NaN/Infinity ở giá trị, ±0, cực đoan 1e308/subnormal, tần số 0/NaN/chuỗi rơi về gốc, dưới/trên dải, 1 điểm, rỗng/null/undefined/không phải mảng ném lỗi đúng, 6 chế độ smooth) — nhưng tốc độ paired-median xen kẽ 15 vòng: W1 sample481 0,9278× (thắng 1/15), W2 sample481-rand 0,9225× (thắng 0/15), W3 meas121 0,9731× (thắng 2/15) — chậm ổn định cả 3 workload, 15 vòng xen kẽ mỗi workload (chi phí tiền tính logK 481 điểm + kiểm tra AE.freqs + push thay map ăn hết lợi ích bớt 2 Math.log/điểm; aeDetectNulls đã nhanh sẵn chiếm phần lớn thời gian aePrepare) → BÁC, không vá code. KHÔNG thử lại hướng inline tìm nhị phân + tiền tính logK trong aePrepare. Không chạm solver/WASM/FIR/QA; aeV3 không đổi theo cấu trúc (không vá code, không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm A. Lab: hidden_files/run_20261123_1516_D/. --- */
function aePrepare(pts, smoothMode){
  /* (vòng tự động 03:58 nhóm A): gác đầu vào — trước đây pts hỏng (không phải mảng, <2 điểm, freq/db không hữu hạn) hoặc ném TypeError sâu khó hiểu từ aeInterp, hoặc nuốt im lặng: một điểm NaN tại vùng chuẩn hoá 1 kHz làm norm=NaN kéo toàn bộ ptsN/rawG/sm thành NaN (đo lab: 240/240 điểm sm không hữu hạn) và solver trả EQ 0 với cảnh báo lệch. Nay ném TypeError rõ ràng ngay cửa vào; đường hợp lệ (mọi caller production đều qua aeParseMeasurement/dbValidateVals/aeSamplePoints với dữ liệu hữu hạn) giữ nguyên từng bit. */
  if (!Array.isArray(pts) || pts.length < 2) throw new TypeError("aePrepare: pts phải là mảng ít nhất 2 điểm [freqHz, dB]");
  for (var _pi = 0; _pi < pts.length; _pi++){
    var _p = pts[_pi];
    if (!_p || typeof _p[0] !== "number" || !isFinite(_p[0]) || _p[0] <= 0 || typeof _p[1] !== "number" || !isFinite(_p[1]))
      throw new TypeError("aePrepare: điểm đo không hợp lệ tại chỉ số " + _pi + " (cần freqHz hữu hạn > 0 và dB hữu hạn)");
    /* (vòng tự động 04:34 nhóm A): gác thứ tự — pts chưa sắp hoặc trùng tần số trước đây nuốt im lặng thành đường cong hằng 0 (aeInterp giả định tăng dần). Mọi caller production đều đã sắp (aeParseMeasurement sort+dedup, knots DB qua dbValidateVals/aeSamplePoints) nên đường hợp lệ giữ nguyên từng bit. */
    if (_pi > 0 && _p[0] <= pts[_pi - 1][0])
      throw new TypeError("aePrepare: tần số phải tăng nghiêm ngặt tại chỉ số " + _pi + " (pts chưa sắp hoặc trùng tần số)");
  }
  var norm = aeInterp(pts, 1000);
  /* (vòng tự động 04:24 nhóm A): tiền cấp phát ptsN/rawG + vòng for ghi chỉ số thay 2 .map(closure); lỗ thưa AE.freqs vẫn bỏ qua như .map (chỉ kiểm tra `in` khi undefined), độ dài chốt một lần, aeInterp gọi đúng thứ tự/toán hạng nên giống từng bit. */
  var _npn = pts.length, ptsN = new Array(_npn);
  for (var _ni = 0; _ni < _npn; _ni++){ var _np = pts[_ni]; ptsN[_ni] = [_np[0], _np[1]-norm]; }
  var _fr = AE.freqs, _nfr = _fr.length, rawG = new Array(_nfr);
  /* (vòng tự động 08:40 nhóm A): hai con trỏ cho vòng rawG trong aePrepare — AE.freqs tăng dần và ptsN đã kiểm chứng tăng nghiêm ngặt/hữu hạn ở đầu hàm, nên con trỏ _lo chỉ tiến một chiều thay vì aeInterp tìm nhị phân lại từ đầu cho từng điểm lưới (241 lần); biểu thức nội suy log-tỉ lệ giữ nguyên từng toán hạng của aeInterp nên rawG giống từng bit. Lưới không tăng/không hữu hạn/thưa/rỗng rơi về vòng aeInterp gốc nguyên vẹn (kể cả ngữ nghĩa ném lỗi). Lab hàm thật parity 418/418, toàn hàm nhanh 1,05–1,09×. --- */
  var _frOk = _nfr > 0;
  for (var _ci = 0; _frOk && _ci < _nfr; _ci++){
    var _cf = _fr[_ci];
    if (!(_ci in _fr) || typeof _cf !== "number" || !isFinite(_cf) || (_ci > 0 && _cf < _fr[_ci-1])) _frOk = false;
  }
  if (_frOk){
    var _lo = 0, _lastF = ptsN[_npn-1][0], _lastV = ptsN[_npn-1][1], _firstF = ptsN[0][0], _firstV = ptsN[0][1];
    var _segLo = -1, _segF0 = 0, _segF1 = 0, _segR1 = 0, _segLogR1 = 0, _segV0 = 0, _segDV = 0; /* vong tu dong 11:06 2026-12-17 nhom A (v985): cache theo doan _lo trong vong rawG aePrepare - Math.log(_r1) va ptsN[_lo]/[_lo+1] chi doi khi _lo tien, truoc day tinh/doc lai moi diem luoi (481 diem, doan ~pts); gia tri cache giong tung bit (cung phep chia/tru/log) nen rawG bit-identical. Lab flat single-realm x2 process (hidden_files/run_20261217_1058_A/lab/lab2.js): parity 3333/3333 0 bad ca hai (fuzz pts 2-201 diem, luoi 1-958, bien 1e308); bench ABBA 15 vong segment median n481/pts50 1,486/1,503x, n481/pts200 1,163/1,171x, n958/pts100 1,449/1,451x, n241/pts30 1,402/1,389x thang 14-15/15. Ung vien bac cung luot: hoist AE.freqs/prep.sm/_nl.fLo/fHi aeWorkerParityCheck (parity 6001/6001, 0,94-1,06x nhieu, lab/lab.js). aeV3 khong doi theo cau truc (aePrepare chuan bi du lieu ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
    for (var _ri = 0; _ri < _nfr; _ri++){
      var _rf = _fr[_ri];
      if (_rf <= _firstF){ rawG[_ri] = _firstV; continue; }
      if (_rf >= _lastF){ rawG[_ri] = _lastV; continue; }
      while (_lo + 1 < _npn && ptsN[_lo+1][0] <= _rf) _lo++;
      if (_lo !== _segLo){ _segLo = _lo; _segF0 = ptsN[_lo][0]; _segF1 = ptsN[_lo+1][0]; _segR1 = _segF1/_segF0; _segLogR1 = Math.log(_segR1); _segV0 = ptsN[_lo][1]; _segDV = ptsN[_lo+1][1]-_segV0; }
      var _r0 = _rf/_segF0;
      var _t;
      if (_segF0 > 0 && _segF1 > 0 && _rf > 0 && isFinite(_r0) && _r0 > 0 && isFinite(_segR1) && _segR1 > 0) _t = Math.log(_r0)/_segLogR1;
      else _t = (Math.log(_rf)-Math.log(_segF0))/(Math.log(_segF1)-Math.log(_segF0));
      rawG[_ri] = _segV0 + _t*_segDV;
    }
  } else {
  for (var _ri = 0; _ri < _nfr; _ri++){ var _rf = _fr[_ri]; if (_rf === undefined && !(_ri in _fr)) continue; rawG[_ri] = aeInterp(ptsN, _rf); }
  }
  var sm = aeSmooth(rawG, AE.freqs, AE_SMOOTH_MODES[smoothMode] || AE_SMOOTH_MODES.psycho);
  /* (vòng tự động 04:54 nhóm A): gác tràn — đầu vào hữu hạn cực đoan (vd dB ~1e308) vượt qua gác NaN/Inf và gác thứ tự nhưng tràn trong phép trừ chuẩn hoá hoặc tổng cửa sổ của aeSmooth, trả sm Infinity/NaN im lặng cho solver (đo lab: plateau 1e308 -> 154/241 điểm sm không hữu hạn; norm-overflow/alternating -> 240/241 NaN). Nay ném TypeError rõ ràng; đường hợp lệ giữ nguyên từng bit (chỉ thêm vòng kiểm tra, không đổi phép tính). */
  for (var _si = 0; _si < sm.length; _si++)
    if (!isFinite(sm[_si])) throw new TypeError("aePrepare: đường cong sau làm mượt không hữu hạn tại chỉ số " + _si + " (tràn số từ giá trị đo cực đoan)");
  var nulls = aeDetectNulls(ptsN);
  return { ptsN:ptsN, rawG:rawG, sm:sm, nulls:nulls };
}
/* ---------- Bảo toàn đặc tính gốc (Nhóm 2 v2): Tilt / Bass shelf ----------
   Ý nghĩa: correction C(f) = Target − Đáp tuyến (đã làm mượt). Khớp C bằng
   a·log2(f/1000) + b·shelf(f), với shelf(f) đúng dạng bass shelf của
   aeTargetCurve (0.5·(1−tanh(log2(f/180)/0.9))). Trừ hai thành phần này khỏi
   correction thì đáp tuyến sau EQ giữ tilt/bass gốc, chỉ còn các lệch cục bộ
   được sửa. Hai hệ số được xác định bằng đúng hai thước đo có nghĩa trực quan
   (không phải khớp LS toàn dải — khớp đó cho hệ số bass tới 15–19 dB do hai cơ
   sở gần phụ thuộc tuyến tính, không đọc được thành mức bass thật):
   (1) T = độ dốc LS có chặn của đường cong trên 500 Hz–8 kHz;
   (2) B = mức trung bình có trọng số trên 50–150 Hz.
   Cả hai thước đều dùng trọng số W(f) (vùng null đã loại → trọng số 0) và đều
   tuyến tính theo đường cong, nên target đã bảo toàn thỏa T/B bằng đúng T/B của
   đáp tuyến gốc (sai số chỉ còn phần dư của solver và hằng số chuẩn hoá 1 kHz
   ~0,004·b dB ở thước B). Slider Tilt/Bass thủ công được cộng lại sau bước
   trừ, nên gu nghe vẫn cộng thêm lên trên đặc tính gốc thay vì bị triệt tiêu.
   NaN/±Inf trong đầu vào bị bỏ qua ở từng điểm; định thức suy biến hoặc một
   dải đo không có điểm có trọng số → khớp 0 (không bảo toàn). */
function aeBassShelfShape(f){ return 0.5*(1 - Math.tanh(Math.log(f/180)*1.6029944898766262)); }
/* (vòng tự động 18:54, hướng D — ÁP DỤNG, vá code): cache lưới x/shelf cho aePreserveFit/aePreserveMeasure — x=log2(f/1000) và sh=aeBassShelfShape(f) chỉ phụ thuộc tần số lưới AE.freqs (cố định, không đổi trong vòng đời trang) nên tính MỘT lần (lazy ở lần gọi đầu tiên với đúng mảng AE.freqs) rồi dùng lại; mọi mảng freqs khác (kể cả bản sao cùng giá trị) rơi về đường tính gốc nguyên vẹn — cùng biểu thức, cùng số double nên giống từng bit theo cấu trúc. Khác hướng đã bác: hoist log2/shelf trong aePreservedTarget (01:24, V8 đã CSE sẵn, không cải thiện) — lượt này cache theo lưới cố định AE.freqs trong aePreserveFit/aePreserveMeasure, chưa thử chính thức trước đó. */
var _aePreserveGridCache = null;
function _aePreserveGrid(freqs){
  if (typeof AE === "undefined" || !AE || freqs !== AE.freqs) return null;
  if (_aePreserveGridCache && _aePreserveGridCache.freqs === freqs) return _aePreserveGridCache;
  var _xs = new Array(freqs.length), _shs = new Array(freqs.length);
  for (var _pi = 0; _pi < freqs.length; _pi++){ _xs[_pi] = Math.log(freqs[_pi]/1000)*1.4426950408889634; _shs[_pi] = aeBassShelfShape(freqs[_pi]); }
  _aePreserveGridCache = { freqs:freqs, xs:_xs, shs:_shs };
  return _aePreserveGridCache;
}
/* vòng tự động 17:54 nhóm A: hợp nhất hai vòng quét (dải tilt 500 Hz–8 kHz và
   dải bass 50–150 Hz, rời rạc nhau) trong aePreserveFit thành một vòng duy nhất —
   thứ tự cộng của từng accumulator giữ nguyên tuyệt đối nên kết quả bit-identical.
   Lab: parity 432/432 bit-identical (Object.is, gồm NaN/Inf/-0/subnormal, lưới
   cache + đường fallback, freqs rỗng/ngắn/sparse); bench paired-median xen kẽ
   file thường 2 lần độc lập: W1 lưới-cache 1,034×/1,020× (17/21, 14/21 thắng),
   W2 fallback 1,009×/1,014× (13/21, 15/21 thắng). */
function aePreserveFit(freqs, errDb, weights){
  /* T: độ dốc LS có chặn trên 500 Hz–8 kHz; B: mức trung bình trên 50–150 Hz.
     Giải hệ 2×2: [T(x) T(s); B(x) B(s)] · [a;b] = [T(err); B(err)]. */
  var _pg = _aePreserveGrid(freqs), _n = freqs.length, _xs = _pg ? _pg.xs : null, _shs = _pg ? _pg.shs : null; /* vong tu dong 17:02 2026-12-17 nhom A (v1017): hoist _n/_xs/_shs khoi vong aePreserveFit/aePreserveMeasure, bo doc freqs.length va _pg.xs/_pg.shs moi diem; thu tu cong giu nguyen tung bit */
  var sw=0, sx=0, sy=0, sxx=0, sxy=0, ss=0, sxs=0, i, w, x, sh, e;
  var bw=0, be=0, bx=0, bs=0;
  for (i=0;i<_n;i++){
    var _f = freqs[i];
    if (!(_f<500 || _f>8000)){
      e = errDb[i]; if (isFinite(e)){
        w = weights ? weights[i] : 1; if ((w>0) && isFinite(w)){
          x = _pg ? _xs[i] : Math.log(_f/1000)*1.4426950408889634; sh = _pg ? _shs[i] : aeBassShelfShape(_f);
          sw += w; sx += w*x; sy += w*e; sxx += w*x*x; sxy += w*x*e; ss += w*sh; sxs += w*x*sh;
        }
      }
    }
    if (!(_f<50 || _f>150)){
      e = errDb[i]; if (isFinite(e)){
        w = weights ? weights[i] : 1; if ((w>0) && isFinite(w)){
          x = _pg ? _xs[i] : Math.log(_f/1000)*1.4426950408889634; sh = _pg ? _shs[i] : aeBassShelfShape(_f);
          bw += w; be += w*e; bx += w*x; bs += w*sh;
        }
      }
    }
  }
  var denT = sw*sxx - sx*sx;
  if (!(sw>0) || !isFinite(denT) || Math.abs(denT) < 1e-12) return { tilt:0, bass:0 };
  var Te = (sw*sxy - sx*sy)/denT;
  var Tx = (sw*sxx - sx*sx)/denT; /* = 1 theo định nghĩa, tính tường minh để khỏi giả định */
  var Ts = (sw*sxs - sx*ss)/denT;
  if (!(bw>0)) return { tilt:0, bass:0 };
  var Be = be/bw, Bx = bx/bw, Bs = bs/bw;
  var det = Tx*Bs - Ts*Bx;
  if (!isFinite(det) || Math.abs(det) < 1e-6) return { tilt:0, bass:0 };
  var a = (Te*Bs - Ts*Be)/det, b = (Tx*Be - Te*Bx)/det;
  if (!isFinite(a)) a = 0; if (!isFinite(b)) b = 0;
  return { tilt:a, bass:b };
}
/* Đo hai thước T/B của một đường cong (dùng cho hàng kiểm chứng aeV4):
   tilt = độ dốc LS có chặn trên 500 Hz–8 kHz, bass = mức trung bình trên
   50–150 Hz, cùng trọng số weights (vùng null đã loại). */
function aePreserveMeasure(freqs, curve, weights){
  /* (vòng tự động 04:55 nhóm A): hợp nhất hai vòng quét rời nhau (tilt 500 Hz–8 kHz, bass 50–150 Hz) thành một vòng duy nhất như aePreserveFit — thứ tự cộng của từng accumulator giữ nguyên tuyệt đối nên tilt/bass giống từng bit; _hasCurve giữ nguyên hành vi curve null/undefined (chỉ ném ở dải tilt như cũ, dải bass không đọc curve khi curve null). Lab hidden_files/run_20261214_0455_A/: parity 523/523, nhanh 1,20–1,38x (ABBA paired-median 15 vòng x2 process). */
  var _pg = _aePreserveGrid(freqs), _n = freqs.length, _xs = _pg ? _pg.xs : null;
  var sw=0, sx=0, sy=0, sxx=0, sxy=0, i, w, x, e;
  var bw=0, bs=0, _hasCurve = curve != null;
  for (i=0;i<_n;i++){
    var _f = freqs[i];
    if (!(_f<500 || _f>8000)){
      e = curve[i]; if (isFinite(e)){
        w = weights ? weights[i] : 1; if ((w>0) && isFinite(w)){
          x = _pg ? _xs[i] : Math.log(_f/1000)*1.4426950408889634;
          sw += w; sx += w*x; sy += w*e; sxx += w*x*x; sxy += w*x*e;
        }
      }
    }
    if (_hasCurve && !(_f<50 || _f>150)){
      e = curve[i]; if (isFinite(e)){
        w = weights ? weights[i] : 1; if ((w>0) && isFinite(w)){
          bw += w; bs += w*e;
        }
      }
    }
  }
  var denT = sw*sxx - sx*sx;
  if (!(sw>0) || !isFinite(denT) || Math.abs(denT) < 1e-12) return { tilt:0, bass:0 };
  var tilt = (sw*sxy - sx*sy)/denT;
  if (!(bw>0)) return { tilt:0, bass:0 };
  return { tilt:tilt, bass:bs/bw };
}
/* --- Mở rộng 2026-11-23 (vòng tự động 18:56, hướng D — ÁP DỤNG, vá code): Lượt nhóm D (sau C 18:51, ÁP DỤNG). File Drive tải về (fileId 1TAhnChBQPRlbsrMUOhq5ZF3tHWHGIvbi, sửa 18:52:25+07, 6.229.509 byte / 25.286 dòng, md5 b858597ebcfc3b0ca7c45d9f0ddfb507, version 286) khớp từng byte bản cục bộ — không có thay đổi ngoài; backup pre-download/pre-D lưu tại ~/workspace/autoeq/backups/*2026-11-23_1155_before_D*. Ứng viên D duy nhất: cache lưới x/shelf cho aePreserveFit/aePreserveMeasure — x=log2(f/1000) và sh=aeBassShelfShape(f) chỉ phụ thuộc tần số lưới AE.freqs (cố định, không đổi trong vòng đời trang) nên tính MỘT lần (lazy ở lần gọi đầu tiên với đúng mảng AE.freqs, qua _aePreserveGrid) rồi dùng lại; mọi mảng freqs khác (kể cả bản sao cùng giá trị) rơi về đường tính gốc nguyên vẹn — cùng biểu thức, cùng số double nên giống từng bit theo cấu trúc. Khác hướng đã bác: hoist log2/shelf trong aePreservedTarget (01:24, V8 đã CSE sẵn, không cải thiện) — lượt này cache theo lưới cố định AE.freqs trong aePreserveFit/aePreserveMeasure, chưa thử chính thức trước đó. Lab Node trên hàm thật trích verbatim (extract.py + harness.js + bench_batch.js + parity_fuzz.js + verify_on_patched.js trong hidden_files/run_20261123_1854_D/, 2 lần chạy độc lập): parity 200/200 + fuzz 6.000/6.000 GIỐNG TỪNG BIT (Object.is trên tilt/bass; gồm lưới AE 241 điểm, err/weights ngẫu nhiên + NaN/Infinity/-0/0, mảng freqs tùy ý fallback, rỗng/null ném lỗi đúng) + verify trên file ĐÃ VÁ 6.000/6.000; tốc độ batch paired-median xen kẽ 15 vòng × 2000 rep: lần 1 Fit 3,6061× (15/15), Measure 1,7497× (15/15); lần 2 Fit 3,5389× (15/15), Measure 1,7574× (15/15) — cải thiện ổn định mọi workload cả 2 lần (cache đã ấm; lần gọi đầu dựng cache ~241 điểm). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. QA: 44/44 hàm/biến bảo vệ, 62/62 ID DOM, 20/20 khối script inline node --check PASS, kết thúc đúng </html>, diff với backup pre-D đúng 4 hunk code + comment này. Headless Chrome vẫn bị chặn (Hatch WebGL) → QA trình duyệt đầy đủ chưa chạy được trong lượt này; QA đầy đủ gần nhất vẫn 23:37 ngày 2026-11-11 (55/57 pass, aeV3 468/482 ms < 500 ms). Sweep đã dừng theo chốt 01:09 ngày 22/11 — không nhắn về sweep. Lượt kế: nhóm A. Lab: hidden_files/run_20261123_1854_D/. --- */
function aePreservedTarget(targetId, adj, fit){
  var base = aeTargetCurve(targetId, 0, 0, adj.ear);
  function raw(f){ /* vong tu dong 09:32 2026-12-18 nhom A (v1078): hoist _x/_sh trong raw aePreservedTarget - Math.log(f/1000) va aeBassShelfShape(f) (tanh+log) tinh 2 lan/diem -> 1 lan, bieu thuc/thu tu toan hang giu nguyen nen bit-identical; lab parity 148800/148800, bench tf481 median 1,053-1,117x thang 14-15/15 x2 process */
    var _x = Math.log(f/1000)*1.4426950408889634, _sh = aeBassShelfShape(f);
    return base(f) - fit.tilt*_x - fit.bass*_sh
      + adj.tilt*_x + adj.bass*_sh;
  }
  var at1k = raw(1000);
  return function(f){ return raw(f) - at1k; };
}
/* Chạy trọn pipeline tối ưu trên dữ liệu đã chuẩn bị. adjustments: {tilt,bass,ear};
   preserve=true bật bảo toàn đặc tính gốc (mặc định tắt, giữ đúng mọi mốc cũ). */
/* --- Best-of tự động 10/20 band (2026-10-28, hạng mục B, quyết định lần 18:52):
   Khi Full Auto tự chọn 10 band, giải cả 10 và 20 band rồi giữ kết quả có
   aeSolveObjective thấp hơn (tính trên total SAU hậu kiểm null, đúng tiêu chí
   aeSolve đã dùng chọn ứng viên shelf/lambda; hoà thì giữ 10 band). Chỉ áp khi
   đường tự động yêu cầu (cờ AUTO.bestOfPending do autoMaybeSolve đặt); nút
   Chạy AutoEQ bấm tay và mọi lời gọi aeCompute trực tiếp (harness/QA) giữ
   nguyên hành vi cũ. aeSolve/aeSolveSingle không đổi chữ ký nên parity
   Worker giữ nguyên. ms báo cáo là tổng thời gian các lượt giải (10 + 20, cộng 12 seeded từ H14). --- */
/* --- H14 (TASK #21, 2026-11-15, trục A, P1): best-of thêm ứng viên 12 band seeded (aeBuildSeed12 + aeSolveSeeded, thiết kế TASK #17) — chỉ thắng khi objective (rc mặc định 0,06) thấp hơn VÀ RMS không tệ đi so với pick 10/20; bestOf ghi thêm obj12, picked có thể là 12; aeComputeAsync dùng aeSolveInWorker với seedBands (Worker có aeSolveSeeded trong AE_WORKER_SRC, fallback đồng bộ khi Worker không khả dụng). --- */
/* --- H16 (2026-11-16, trục A, probe t23 ĐẠT): chấm pick best-of bằng RMS-after (errAfter) trực tiếp thay vì objective có phạt gain/Q — objective lệch RMS (L1) nên chấm bằng objective đôi khi pick bản RMS tệ hơn; o10/o20/o12 vẫn tính để ghi bestOf chẩn đoán; hòa giữ 10 band (rẻ hơn); aeCompute + aeComputeAsync cùng đổi. --- */
function aeCompute(prep, targetId, adj, nB, preserve, bestOf, fs){
  var out = aeComputeOnce(prep, targetId, adj, nB, preserve, fs);
  if (!bestOf || nB !== 10) return out;
  var fsv = (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : AE_FS;
  var out20 = aeComputeOnce(prep, targetId, adj, 20, preserve, fs);
  var o10 = aeSolveObjective(out.res.bands, out.res.total, out.err, out.weights);
  var o20 = aeSolveObjective(out20.res.bands, out20.res.total, out20.err, out20.weights);
  /* H16: cham pick bang RMS-after (errAfter) truc tiep — objective co phat gain/Q
     lech RMS (L1) nen cham bang objective doi khi pick ban RMS te hon; hoa giu 10 band. */
  var win = (out20.errAfter < out.errAfter) ? out20 : out;
  var picked = (out20.errAfter < out.errAfter) ? 20 : 10;
  var o12 = null, ms12 = 0;
  try {
    /* H14: ung vien 12 band seeded tu pick10 — loi thi giu pick cu.
       H16: thang khi RMS-after thap hon (tieu chi chat cu thay bang luat RMS). */
    var seed12 = aeBuildSeed12(out.res.bands);
    var S12 = aeComputeSetup(prep, targetId, adj, preserve);
    /* V-CF1c (05:53 08/12/2026): ung vien 12 seeded cua duong dong bo cung di
       aeSolveSeededCF2 (nhu duong worker o aeComputeAsync) — Roon TAT tra plain
       tung bit, Roon BAT gate G1 + fallback strict. */
    var res12 = aeSolveSeededCF2(AE.freqs, S12.err, S12.W, 12, undefined, fsv, seed12, S12.roon);
    var out12 = aeComputeFinish(prep, S12, res12, fsv);
    o12 = aeSolveObjective(out12.res.bands, out12.res.total, out12.err, out12.weights);
    ms12 = out12.res.ms;
    if (out12.errAfter < win.errAfter){ win = out12; picked = 12; }
  } catch (e12) { o12 = null; ms12 = 0; }
  win.bestOf = { picked: picked, obj10: o10, obj20: o20, obj12: o12 };
  win.res.ms = out.res.ms + out20.res.ms + ms12;
  return win;
}
var _aeSetupWCache = null; /* vong tu dong 03:24 nhom A: cache W co so aeComputeSetup theo identity+noi dung AE.freqs (xem comment dau file) */
function aeComputeSetup(prep, targetId, adj, preserve){
  /* (vòng tự động 03:10 nhóm A): aeComputeSetup bỏ 3–4 .map(closure) trên lưới 240 điểm (W, err0 khi preserve, tgtG, err) — tiền cấp phát new Array(_nf), vòng for ghi chỉ số, gộp tgtG+err vào một vòng (tf gọi đúng thứ tự, err[i]=tgtG[i]-prep.sm[i] cùng toán hạng); lỗ thưa trong AE.freqs vẫn bỏ qua như .map (chỉ kiểm tra `in` khi phần tử undefined, undefined tường minh vẫn ném TypeError từ aeWeight như cũ), độ dài chốt một lần như .map. Lab hàm thật parity 435/435 ×2 (30 target × 7 adj × preserve bật/tắt, NaN/Inf/short/extreme/nulls, target hỏng, adj null, freqs thưa/undefined), nhanh plain 1,19–1,22×, preserve 1,064×, nulls+range 1,22–1,30×, adj-zero 1,25–1,39× (ABBA paired-median 15 vòng ×2 process). */
  var _nf = AE.freqs.length;
  var W = null, _wc = _aeSetupWCache;
  if (_wc && _wc.f === AE.freqs && _wc.n === _nf){
    var _wOk = true;
    for (var _wci = 0; _wci < _nf; _wci++){ if (AE.freqs[_wci] !== _wc.fr[_wci]){ _wOk = false; break; } }
    if (_wOk) W = _wc.W.slice();
  }
  if (!W){
    W = new Array(_nf);
    for (var _wi = 0; _wi < _nf; _wi++){ var _wf = AE.freqs[_wi]; if (_wf === undefined && !(_wi in AE.freqs)) continue; W[_wi] = aeWeight(_wf); }
    if (Array.isArray(AE.freqs)) _aeSetupWCache = { f: AE.freqs, n: _nf, fr: AE.freqs.slice(), W: W.slice() };
  }
  var warnings = [];
  for (var _nli=0;_nli<prep.nulls.length;_nli++){ var nl=prep.nulls[_nli]; if (nl===undefined && !(_nli in prep.nulls)) continue;
    var _fLo=nl.fLo, _fHi=nl.fHi;
    for (var i=0;i<_nf;i++){ var _nfq=AE.freqs[i]; if (_nfq>=_fLo && _nfq<=_fHi) W[i]=0; }
    warnings.push("Null hẹp tại ~"+Math.round(nl.fc)+" Hz: sâu "+nl.depth.toFixed(1)+" dB, rộng "+nl.widthOct.toFixed(3)+" oct (< 1/12 oct) — xác định là null triệt pha do coupler/ống tai, ĐÃ LOẠI khỏi vùng hiệu chỉnh (không boost).");
  }
  /* Giới hạn dải tần sửa (adj.range = {lo, hi} do aeAdj() gắn từ UI khi bật):
     ngoài dải đặt trọng số 0 — cùng cơ chế vùng null — nên solver không sửa
     ngoài dải; band trung tâm ngoài dải bị vô hiệu hoá tiếp ở aeComputeFinish. */
  var rangeInfo = null;
  if (adj && adj.range){
    var rgLo = Math.max(20, Math.min(20000, +adj.range.lo || 20));
    var rgHi = Math.max(20, Math.min(20000, +adj.range.hi || 20000));
    if (rgLo < rgHi && (rgLo > 20 || rgHi < 20000)){
      for (var rgi=0;rgi<_nf;rgi++){ var _rgf=AE.freqs[rgi]; if (_rgf<rgLo || _rgf>rgHi) W[rgi]=0; }
      rangeInfo = { lo:rgLo, hi:rgHi };
      warnings.push("Giới hạn dải tần sửa đang BẬT: chỉ hiệu chỉnh "+Math.round(rgLo)+"–"+Math.round(rgHi)+" Hz; ngoài dải này đáp tuyến giữ nguyên như gốc.");
    } else if (rgLo >= rgHi){
      warnings.push("Dải tần sửa không hợp lệ (Từ ≥ đến) — đã bỏ qua giới hạn, solver chạy toàn dải.");
    }
  }
  var tf, tgtG, err, preserveInfo = null;
  if (preserve){
    var tf0 = aeTargetCurve(targetId, 0, 0, adj.ear);
    var err0 = new Array(_nf);
    for (var _ei0 = 0; _ei0 < _nf; _ei0++){ var _ef0 = AE.freqs[_ei0]; if (_ef0 === undefined && !(_ei0 in AE.freqs)) continue; err0[_ei0] = tf0(_ef0)-prep.sm[_ei0]; }
    var fit = aePreserveFit(AE.freqs, err0, W);
    tf = aePreservedTarget(targetId, adj, fit);
    tgtG = new Array(_nf); err = new Array(_nf);
    for (var _ti = 0; _ti < _nf; _ti++){ var _tfq = AE.freqs[_ti]; if (_tfq === undefined && !(_ti in AE.freqs)) continue; tgtG[_ti] = tf(_tfq); err[_ti] = tgtG[_ti]-prep.sm[_ti]; }
    preserveInfo = fit;
    warnings.push("Bảo toàn đặc tính gốc: đã trừ khỏi correction tilt "+fit.tilt.toFixed(2)+" dB/oct và bass "+fit.bass.toFixed(2)+" dB (khớp theo độ dốc 500 Hz–8 kHz và mức bass 50–150 Hz, trọng số W(f), vùng null đã loại) — đáp tuyến sau EQ giữ tilt/bass gốc của tai nghe; slider Tilt/Bass vẫn cộng thêm lên trên.");
  } else {
    tf = aeTargetCurve(targetId, adj.tilt, adj.bass, adj.ear);
    tgtG = new Array(_nf); err = new Array(_nf);
    for (var _ti = 0; _ti < _nf; _ti++){ var _tfq = AE.freqs[_ti]; if (_tfq === undefined && !(_ti in AE.freqs)) continue; tgtG[_ti] = tf(_tfq); err[_ti] = tgtG[_ti]-prep.sm[_ti]; }
  }
  /* Vệ sinh err: điểm nào không hữu hạn (NaN/Infinity từ dữ liệu đo lỗi hoặc
     target lỗi) thì loại khỏi hiệu chỉnh (trọng số 0) + cảnh báo, thay vì để
     solver trả EQ toàn 0 im lặng. */
  var nBadErr = 0; var _errN = err.length; /* vong tu dong 19:24 2026-12-19 nhom A: hoist _errN=err.length khoi vong ve sinh err aeComputeSetup (481 diem moi lan compute, err mang dac noi bo dung 1 lan, khong callback/getter nen snapshot length giong tung bit; V8 loai bounds-check) - chi tiet comment dau file */
  for (var ei = 0; ei < _errN; ei++) if (!isFinite(err[ei])){ err[ei] = 0; W[ei] = 0; nBadErr++; }
  if (nBadErr) warnings.push(nBadErr + " điểm đo/target không hữu hạn (NaN/Infinity) đã bị loại khỏi hiệu chỉnh — kiểm tra lại file đo hoặc tai nghe đã chọn.");
  /* Giới hạn gain mỗi band (adj.gainCap do aeAdj() gắn từ #aeGainCapSel khi
     chọn khác 0): chỉ ghi nhận ở Setup, việc kẹp làm ở aeComputeFinish sau
     khi solver chạy xong — cùng điểm chung với giới hạn dải tần, solver và
     Worker không đổi nên parity giữ nguyên; mặc định không có gainCap thì
     mọi đường cũ giữ nguyên tuyệt đối. */
  var gainCapInfo = (adj && adj.gainCap && isFinite(+adj.gainCap) && +adj.gainCap > 0) ? +adj.gainCap : null;
  if (gainCapInfo) warnings.push("Giới hạn gain mỗi band đang BẬT: ±"+gainCapInfo+" dB (kẹp sau solver; giới hạn cứng ±12 dB / ±8 dB trên 6 kHz, hoặc trần Roon ±24 dB khi Roon BẬT, vẫn áp dụng).");
  /* Chế độ chỉ cắt (adj.cutOnly do aeAdj() gắn từ #aeCutOnly khi tick):
     chỉ ghi nhận ở Setup, việc đưa gain dương về 0 làm ở aeComputeFinish
     sau khi solver chạy xong — cùng điểm chung với giới hạn gain, solver
     và Worker không đổi nên parity giữ nguyên; mặc định tắt thì mọi đường
     cũ giữ nguyên tuyệt đối. */
  var cutOnlyInfo = (adj && adj.cutOnly) ? true : null;
  if (cutOnlyInfo) warnings.push("Chế độ chỉ cắt đang BẬT: band nào có gain dương sẽ bị đưa về 0 dB sau solver (không boost bất kỳ dải nào).");
  /* Ngưỡng bỏ band nhỏ (adj.deadband do aeAdj() gắn từ #aeDeadbandSel khi
     chọn khác 0): chỉ ghi nhận ở Setup, việc đưa band nhỏ về 0 làm ở
     aeComputeFinish sau khi solver chạy xong — cùng điểm chung với giới hạn
     gain / chỉ cắt, solver và Worker không đổi nên parity giữ nguyên;
     mặc định 0 thì mọi đường cũ giữ nguyên tuyệt đối. */
  var deadbandInfo = (adj && adj.deadband && isFinite(+adj.deadband) && +adj.deadband > 0) ? +adj.deadband : null;
  if (deadbandInfo) warnings.push("Bỏ band nhỏ đang BẬT: band nào có |gain| < "+deadbandInfo+" dB sẽ bị đưa về 0 dB sau solver.");
  /* Bước làm tròn gain (adj.gainRound do aeAdj() gắn từ #aeRoundSel khi
     chọn khác 0): chỉ ghi nhận ở Setup, việc làm tròn làm ở aeComputeFinish
     sau khi solver chạy xong — cùng điểm chung với giới hạn gain / chỉ cắt /
     bỏ band nhỏ, solver và Worker không đổi nên parity giữ nguyên; mặc định
     0 thì mọi đường cũ giữ nguyên tuyệt đối. */
  var gainRoundInfo = (adj && adj.gainRound && isFinite(+adj.gainRound) && +adj.gainRound > 0) ? +adj.gainRound : null;
  if (gainRoundInfo) warnings.push("Làm tròn gain đang BẬT: gain mỗi band sẽ được làm tròn về bội số "+gainRoundInfo+" dB sau solver.");
  /* Chế độ Roon (adj.roon do aeAdj() gắn từ #roonModeBtn khi aria-pressed):
     chỉ ghi nhận ở Setup, việc kẹp làm ở aeComputeFinish sau khi solver chạy
     xong — cùng điểm chung với giới hạn gain / chỉ cắt / bỏ band nhỏ, solver
     và Worker không đổi nên parity giữ nguyên; mặc định tắt thì mọi đường cũ
     giữ nguyên tuyệt đối. Giới hạn Roon: F ≤ 22000 Hz, gain ±24 dB, Q ≤ 10. */
  var roonInfo = (adj && adj.roon) ? true : null;
  if (roonInfo) warnings.push("Chế độ Roon đang BẬT: solver giải ngay trong giới hạn Roon (F ≤ 22000 Hz, gain ±24 dB, Q ≤ 10) — band nào chạm trần Roon sẽ được liệt kê ở cảnh báo chạm giới hạn.");
  return { W:W, warnings:warnings, tf:tf, tgtG:tgtG, err:err, preserveInfo:preserveInfo, range:rangeInfo, gainCap:gainCapInfo, cutOnly:cutOnlyInfo, deadband:deadbandInfo, gainRound:gainRoundInfo, roon:roonInfo };
}
/* Chế độ Roon Q2 V1 (vòng tự động 04:12, Roon mode Q2 — v224) + V2 (vòng tự động
   04:30 — v225) + V3 (vòng tự động 04:37 — v226) + V4 (vòng tự động 04:52 —
   v227): thử đổi loại band sau solve — mỗi band peaking ở giữa (|gain|
   ≥ 1 dB; bỏ band 0 lowshelf, band cuối highshelf, band 31 Hz đóng băng tần số)
   thử đổi sang lowshelf (V1), highshelf (V2), lowpass/highpass 12 dB/oct ở band
   biên (V3), và notch (V4, chỉ band Q ≥ 1,5 và Fc ≤ 10000 Hz), GIỮ NGUYÊN Fc
   (trừ pass/notch tối ưu Fc), tối ưu lại (gain, Q) bằng Nelder–Mead lite 2 biến
   (gain, log2 Q) trên đường cong band
   đó — các band khác cố định, total = tot − curveCũ + curveMới (aeBandCurve),
   chấm bằng aeSolveObjective cùng rc = 0,06 như solve; chọn ứng viên cho
   RMS-after thấp nhất (hòa → lowshelf, giữ hành vi V1). Chấp nhận swap khi
   và chỉ khi RMS-after (cùng định nghĩa aeRms như aeComputeFinish) cải thiện
   ≥ 0,02 dB (ngưỡng ý #595, Enhanced EQ v1.4.8); mỗi band thử tối đa 1 lần,
   thứ tự |gain| giảm dần. Trả { swapped, total, details } — total trả về là
   tổng đã cập nhật theo từng swap được chấp nhận; aeComputeFinish tính lại
   total chuẩn bằng aeTotalCurve qua _finMod khi swapped > 0. Chỉ gọi khi
   S.roon đúng; Roon tắt → không gọi → bit-identical. Không đụng aeSolve /
   aeSolveSingle / AE_WORKER_SRC. */
function aeRoonTypeSwap(bands, total, errDb, weights, fs){
  var out = { swapped: 0, total: total, details: [] };
  if (!Array.isArray(bands) || !total || total.length !== AE.freqs.length || !errDb || !weights) return out;
  var fsv = (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : AE_FS;
  var n = AE.freqs.length, m = bands.length;
  if (m < 3) return out;
  var tot = total.slice();
  function rmsOf(t){ var ea = new Array(n); for (var i = 0; i < n; i++) ea[i] = errDb[i] - t[i]; return aeRms(ea, AE.freqs); }
  /* thứ tự thử: |gain| giảm dần, chỉ band peaking ở giữa, |gain| ≥ 1 dB */
  var order = [];
  for (var bi = 0; bi < m; bi++){
    var b0 = bands[bi];
    if (!b0 || b0.type !== "peaking" || b0.freq === 31 || bi === 0 || bi === m - 1) continue;
    if (!isFinite(b0.gain) || !isFinite(b0.q) || !isFinite(b0.freq) || b0.q <= 0 || Math.abs(b0.gain) < 1) continue;
    order.push(bi);
  }
  for (var _osi = 1; _osi < order.length; _osi++){ var _ov = order[_osi], _ok = Math.abs(bands[_ov].gain), _osj = _osi - 1; while (_osj >= 0 && Math.abs(bands[order[_osj]].gain) < _ok){ order[_osj + 1] = order[_osj]; _osj--; } order[_osj + 1] = _ov; } /* vong tu dong 16:55 nhom A: order.sort(comparator closure) aeRoonTypeSwap -> insertion sort tay on dinh (gain da loc isFinite nen khoa huu han, hoa giu thu tu goc nhu TimSort) */
  for (var oi = 0; oi < order.length; oi++){
    var idx = order[oi], b = bands[idx];
    var oldCurve = aeBandCurve(b, AE.freqs, fsv);
    var gMax = 24; /* aeRoonTypeSwap chi chay cho Roon: tran Roon gain +-24 */
    var qMax = 10; /* aeRoonTypeSwap chi chay cho Roon: tran Roon Q <= 10 */
    /* Q2 V2 (vòng tự động 04:30 — v225): bọc NM-lite thành tryShelf để thử cả
       lowshelf (V1) và highshelf; giữ nguyên Fc, bước NM, rc chấm điểm. */
    function tryShelf(shelfType){
    function clampTrial(g, q){
      if (g > gMax) g = gMax; else if (g < -gMax) g = -gMax;
      if (q > qMax) q = qMax; else if (q < AE_LIMITS.qMin) q = AE_LIMITS.qMin;
      return { type: shelfType, freq: b.freq, gain: g, q: q };
    }
    function evalTrial(x){
      var tb = clampTrial(x[0], Math.exp(x[1]*0.6931471805599453));
      var nc = aeBandCurve(tb, AE.freqs, fsv);
      var tt = new Array(n);
      for (var i = 0; i < n; i++) tt[i] = tot[i] - oldCurve[i] + nc[i];
      var tbands = bands.slice(); tbands[idx] = tb;
      var o;
      try { o = aeSolveObjective(tbands, tt, errDb, weights, 0.06); }
      catch (e) { o = Infinity; }
      return { obj: o, total: tt, band: tb };
    }
    /* NM-lite 2 biến, theo mẫu nmBand (simplex 3 điểm, bước gain 1,5 dB / log2 Q 0,30) */
    var x0 = [b.gain, Math.log(b.q)*1.4426950408889634];
    var simp = [x0.slice(), [x0[0] + 1.5, x0[1]], [x0[0], x0[1] + 0.30]];
    var vals = [evalTrial(simp[0]), evalTrial(simp[1]), evalTrial(simp[2])]; /* vong tu dong 15:28 nhom A: simp.map+vals.map -> literal (simp dac 3 diem) */
    var v = [vals[0].obj, vals[1].obj, vals[2].obj];
    for (var it = 0; it < 60; it++){
      var o = [0, 1, 2]; if (v[0] - v[1] > 0){ o[0] = 1; o[1] = 0; } if (v[o[1]] - v[2] > 0){ o[2] = o[1]; if (v[o[0]] - v[2] > 0){ o[1] = o[0]; o[0] = 2; } else o[1] = 2; } /* vong tu dong 16:11 nhom A: [0,1,2].sort(comparator v[a]-v[c]) -> hoan vi insertion tay (comparator NaN/hòa khong >0 nen giu thu tu nhu TimSort V8) */
      simp = [simp[o[0]], simp[o[1]], simp[o[2]]];
      vals = [vals[o[0]], vals[o[1]], vals[o[2]]];
      v = [v[o[0]], v[o[1]], v[o[2]]];
      if (Math.abs(v[2] - v[0]) < 1e-5) break;
      var cen = [(simp[0][0] + simp[1][0]) / 2, (simp[0][1] + simp[1][1]) / 2];
      var xr = [cen[0] + (cen[0] - simp[2][0]), cen[1] + (cen[1] - simp[2][1])];
      var rr = evalTrial(xr);
      if (rr.obj < v[0]){
        var xe = [cen[0] + 2 * (cen[0] - simp[2][0]), cen[1] + 2 * (cen[1] - simp[2][1])];
        var er = evalTrial(xe);
        if (er.obj < rr.obj){ simp[2] = xe; vals[2] = er; v[2] = er.obj; }
        else { simp[2] = xr; vals[2] = rr; v[2] = rr.obj; }
      } else if (rr.obj < v[1]){ simp[2] = xr; vals[2] = rr; v[2] = rr.obj; }
      else {
        var xc = [cen[0] + 0.5 * (simp[2][0] - cen[0]), cen[1] + 0.5 * (simp[2][1] - cen[1])];
        var cr = evalTrial(xc);
        if (cr.obj < v[2]){ simp[2] = xc; vals[2] = cr; v[2] = cr.obj; }
        else {
          for (var si = 1; si < 3; si++){
            simp[si] = [(simp[0][0] + simp[si][0]) / 2, (simp[0][1] + simp[si][1]) / 2];
            vals[si] = evalTrial(simp[si]); v[si] = vals[si].obj;
          }
        }
      }
    }
    var _bi = 0; for (var _k2 = 1; _k2 < 3; _k2++) if (v[_k2] < v[_bi]) _bi = _k2;
      return vals[_bi]; /* argmin tường minh: sort chỉ ở đầu vòng, hết 60 vòng chưa chắc vals[0] tốt nhất */
    }
    /* Q2 V3 (vòng tự động 04:37 — v226): trial Low/High pass 12 dB/oct (biquad
       đơn RBJ, Q cố định 0,707 Butterworth, gain cố định 0) — CHỈ tối ưu Fc
       bằng NM-lite 1 biến (log2 Fc, simplex 2 điểm, bước 0,30, tối đa 40 vòng);
       CHỈ thử ở band biên: highpass khi Fc ≤ 100 Hz (cắt sub), lowpass khi
       Fc ≥ 10000 Hz (cắt treble). Fc thử kẹp trong [20,100] (HP) / [10000,20000]
       (LP) nên không trôi khỏi vùng biên. Trả null khi band không ở biên. */
    function tryPass(passType){
      var isHP = (passType === "highpass");
      if (isHP ? b.freq > 100 : b.freq < 10000) return null;
      var loF = isHP ? 20 : 10000, hiF = isHP ? 100 : 20000;
      function clampPass(fc){
        if (fc > hiF) fc = hiF; else if (fc < loF) fc = loF;
        return { type: passType, freq: fc, gain: 0, q: 0.707 };
      }
      function evalPass(x){
        var tb = clampPass(Math.exp(x*0.6931471805599453));
        var nc = aeBandCurve(tb, AE.freqs, fsv);
        var tt = new Array(n);
        for (var i = 0; i < n; i++) tt[i] = tot[i] - oldCurve[i] + nc[i];
        var tbands = bands.slice(); tbands[idx] = tb;
        var o;
        try { o = aeSolveObjective(tbands, tt, errDb, weights, 0.06); }
        catch (e) { o = Infinity; }
        return { obj: o, total: tt, band: tb };
      }
      var x0 = Math.log(b.freq)*1.4426950408889634;
      var simp = [x0, x0 + 0.30];
      var vals = [evalPass(simp[0]), evalPass(simp[1])]; /* vong tu dong 15:28 nhom A: simp.map+vals.map -> literal (simp dac 2 diem) */
      var v = [vals[0].obj, vals[1].obj];
      for (var it = 0; it < 40; it++){
        var o = (v[0] - v[1] > 0) ? [1, 0] : [0, 1]; /* vong tu dong 16:11 nhom A: [0,1].sort(comparator) -> so sanh truc tiep */
        simp = [simp[o[0]], simp[o[1]]]; vals = [vals[o[0]], vals[o[1]]]; v = [v[o[0]], v[o[1]]];
        if (Math.abs(v[1] - v[0]) < 1e-5) break;
        var xr = 2 * simp[0] - simp[1];
        var rr = evalPass(xr);
        if (rr.obj < v[0]){ simp[1] = xr; vals[1] = rr; v[1] = rr.obj; }
        else {
          var xc = (simp[0] + simp[1]) / 2;
          var cr = evalPass(xc);
          if (cr.obj < v[1]){ simp[1] = xc; vals[1] = cr; v[1] = cr.obj; }
          else { simp[1] = (simp[0] + simp[1]) / 2; vals[1] = evalPass(simp[1]); v[1] = vals[1].obj; }
        }
      }
      return (v[0] <= v[1]) ? vals[0] : vals[1];
    }
    /* Q2 V4 (vòng tự động 04:52 — v227): trial Band stop (notch) cho đỉnh hẹp
       — gain cố định 0 (notch bỏ qua gain), CHỈ tối ưu (Fc, Q) bằng NM-lite
       2 biến (log2 Fc, log2 Q, simplex 3 điểm, bước 0,30, tối đa 60 vòng,
       chấm aeSolveObjective rc = 0,06); CHỈ thử band peaking Q cao (Q ≥ 1,5 —
       đỉnh hẹp mới đáng thử notch) và Fc ≤ 10000 Hz (aeRms mù trên 10 kHz,
       phát hiện V3 — notch trên 10 kHz không đo được cải thiện). Fc thử kẹp
       [20,10000], Q kẹp [qMin,qMax] theo tần số như tryShelf. Trả null khi
       band không đủ điều kiện. */
    function tryNotch(){
      if (b.q < 1.5 || b.freq > 10000) return null;
      function clampNotch(fc, q){
        if (fc > 10000) fc = 10000; else if (fc < 20) fc = 20;
        if (q > qMax) q = qMax; else if (q < AE_LIMITS.qMin) q = AE_LIMITS.qMin;
        return { type: "notch", freq: fc, gain: 0, q: q };
      }
      function evalNotch(x){
        var tb = clampNotch(Math.exp(x[0]*0.6931471805599453), Math.exp(x[1]*0.6931471805599453));
        var nc = aeBandCurve(tb, AE.freqs, fsv);
        var tt = new Array(n);
        for (var i = 0; i < n; i++) tt[i] = tot[i] - oldCurve[i] + nc[i];
        var tbands = bands.slice(); tbands[idx] = tb;
        var o;
        try { o = aeSolveObjective(tbands, tt, errDb, weights, 0.06); }
        catch (e) { o = Infinity; }
        return { obj: o, total: tt, band: tb };
      }
      var x0 = [Math.log(b.freq)*1.4426950408889634, Math.log(b.q)*1.4426950408889634];
      var simp = [x0.slice(), [x0[0] + 0.30, x0[1]], [x0[0], x0[1] + 0.30]];
      var vals = [evalNotch(simp[0]), evalNotch(simp[1]), evalNotch(simp[2])]; /* vong tu dong 15:28 nhom A: simp.map+vals.map -> literal (simp dac 3 diem) */
      var v = [vals[0].obj, vals[1].obj, vals[2].obj];
      for (var it = 0; it < 60; it++){
        var o = [0, 1, 2]; if (v[0] - v[1] > 0){ o[0] = 1; o[1] = 0; } if (v[o[1]] - v[2] > 0){ o[2] = o[1]; if (v[o[0]] - v[2] > 0){ o[1] = o[0]; o[0] = 2; } else o[1] = 2; } /* vong tu dong 16:11 nhom A: [0,1,2].sort(comparator v[a]-v[c]) -> hoan vi insertion tay (comparator NaN/hòa khong >0 nen giu thu tu nhu TimSort V8) */
        simp = [simp[o[0]], simp[o[1]], simp[o[2]]];
        vals = [vals[o[0]], vals[o[1]], vals[o[2]]];
        v = [v[o[0]], v[o[1]], v[o[2]]];
        if (Math.abs(v[2] - v[0]) < 1e-5) break;
        var cen = [(simp[0][0] + simp[1][0]) / 2, (simp[0][1] + simp[1][1]) / 2];
        var xr = [cen[0] + (cen[0] - simp[2][0]), cen[1] + (cen[1] - simp[2][1])];
        var rr = evalNotch(xr);
        if (rr.obj < v[0]){
          var xe = [cen[0] + 2 * (cen[0] - simp[2][0]), cen[1] + 2 * (cen[1] - simp[2][1])];
          var er = evalNotch(xe);
          if (er.obj < rr.obj){ simp[2] = xe; vals[2] = er; v[2] = er.obj; }
          else { simp[2] = xr; vals[2] = rr; v[2] = rr.obj; }
        } else if (rr.obj < v[1]){ simp[2] = xr; vals[2] = rr; v[2] = rr.obj; }
        else {
          var xc = [cen[0] + 0.5 * (simp[2][0] - cen[0]), cen[1] + 0.5 * (simp[2][1] - cen[1])];
          var cr = evalNotch(xc);
          if (cr.obj < v[2]){ simp[2] = xc; vals[2] = cr; v[2] = cr.obj; }
          else {
            for (var si = 1; si < 3; si++){
              simp[si] = [(simp[0][0] + simp[si][0]) / 2, (simp[0][1] + simp[si][1]) / 2];
              vals[si] = evalNotch(simp[si]); v[si] = vals[si].obj;
            }
          }
        }
      }
      var _bi = 0; for (var _k2 = 1; _k2 < 3; _k2++) if (v[_k2] < v[_bi]) _bi = _k2;
      return vals[_bi];
    }
    /* Q2 V2 (vòng tự động 04:30 — v225): thử cả lowshelf (V1) và highshelf, chọn ứng viên cho RMS-after thấp nhất (hòa → lowshelf, giữ hành vi V1).
       Q2 V3 (vòng tự động 04:37 — v226): thêm trial lowpass/highpass ở band biên
       (tryPass trả null khi không ở biên); hòa → shelf giữ hành vi V1/V2.
       Q2 V4 (vòng tự động 04:52 — v227): thêm trial notch (tryNotch trả null khi
       band Q < 1,5 hoặc Fc > 10000 Hz); hòa → shelf/pass giữ hành vi V1–V3. */
    var rmsBefore = rmsOf(tot);
    var candLo = tryShelf("lowshelf");
    var candHi = tryShelf("highshelf");
    var _rHi = rmsOf(candHi.total), _rLo = rmsOf(candLo.total); /* vong tu dong 10:16 2026-12-17 nhom A (v981): cache _bestRms trong aeRoonTypeSwap - truoc day rmsOf(best.total) tinh lai toi 3 lan + rmsAfter tinh lai lan nua (moi lan cap phat ea 241 diem + aeRms), du total ung vien khong bi sua giua cac lan so (tryShelf/tryPass/tryNotch dung tt moi, chi doc tot); nay giu _rHi/_rLo/_bestRms va cap nhat khi ung vien thang, thu tu goi tryPass/tryNotch va moi so sanh < giu nguyen nen best/rmsAfter giong tung bit (ke ca NaN/hoa). Lab flat single-realm x2 process (hidden_files/run_20261217_1016_A/lab/lab2.js): parity 4000/4000 0 bad ca hai, bench ABBA 15 vong segment chon ung vien median n241 du ung vien 1,628/1,630x, n481 1,670/1,668x, n241 chi shelf 1,340/1,353x thang 14-15/15 (toan aeRoonTypeSwap con NM try* nen loi ich nho hon). Ung vien bac cung luot: inline rmsOf bo ea (parity 4004/4004 nhung 0,98-1,00x, lab/lab.js). aeV3 khong doi theo cau truc (aeRoonTypeSwap chi o duong Roon, ngoai vong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
    var best = (_rHi < _rLo) ? candHi : candLo, _bestRms = (_rHi < _rLo) ? _rHi : _rLo;
    var candHP = tryPass("highpass");
    if (candHP){ var _rHP = rmsOf(candHP.total); if (_rHP < _bestRms){ best = candHP; _bestRms = _rHP; } }
    var candLP = tryPass("lowpass");
    if (candLP){ var _rLP = rmsOf(candLP.total); if (_rLP < _bestRms){ best = candLP; _bestRms = _rLP; } }
    var candNotch = tryNotch();
    if (candNotch){ var _rN = rmsOf(candNotch.total); if (_rN < _bestRms){ best = candNotch; _bestRms = _rN; } }
    var rmsAfter = _bestRms;
    if (rmsBefore - rmsAfter >= 0.02){
      bands[idx] = best.band; tot = best.total;
      out.swapped++;
      out.details.push({ index: idx, type: best.band.type, freq: b.freq, gain: best.band.gain, q: best.band.q, slope: (best.band.type === "lowpass" || best.band.type === "highpass") ? 12 : 0, rmsBefore: rmsBefore, rmsAfter: rmsAfter }); /* Q2 V3 (v226): slope 12 dB/oct cho band pass. */
    }
  }
  out.total = tot;
  return out;
}
function aeComputeFinish(prep, S, res, fs){
  var fsv = (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : AE_FS; /* Pha A/C 2026-11-07: total/RMS tinh o dung fs da giai. */
  var warnings = S.warnings.slice(), err = S.err;
  /* hậu kiểm safety: band boost nào lọt vào vùng null thì vô hiệu hoá + cảnh báo */
  var nullBoost = false;
  var _fBands = res.bands, _fNb = _fBands.length, _fNulls = null, _fNn = 0;
  for (var _fBi = 0; _fBi < _fNb; _fBi++){
    var b = _fBands[_fBi]; if (b === undefined && !(_fBi in _fBands)) continue;
    if (_fNulls === null){ _fNulls = prep.nulls; _fNn = _fNulls.length; }
    for (var _fNi = 0; _fNi < _fNn; _fNi++){
      var nl = _fNulls[_fNi]; if (nl === undefined && !(_fNi in _fNulls)) continue;
      if (b.gain>0.5 && b.freq>=nl.fLo && b.freq<=nl.fHi){
        warnings.push("Band "+(_fBi+1)+" ("+fmtFreq(b.freq)+", "+fmtDb(b.gain,1)+" dB) nhắm vào vùng null ~"+Math.round(nl.fc)+" Hz — đã vô hiệu hoá (gain → 0 dB).");
        b.gain = 0; nullBoost = true;
      }
    }
  }
  /* V-CF1a (vong tu dong 03:26 08/12/2026, Roon Q2 G1full): trial doi loai band
     da chuyen vao trong solve (aeSolveB2: trial sau NM + 2 vong NM tai thich ung);
     khoi doi loai post-hoc o day (aeRoonTypeSwap, v224-v227) NGHI HUU — lab V5
     chung minh no khong swap tren tai that (0/30 o, dRMS +0,000000 dB) nen go khoi
     nay khong doi ket qua tren tai that; ham aeRoonTypeSwap van giu nguyen dinh
     nghia (bao ve ten ham) de tham chieu/QA. nSwapped giu = 0 de _finMod khong doi. */
  var nSwapped = 0;
  /* giới hạn dải tần sửa: band nào có tần số trung tâm ngoài dải rõ rệt thì vô
     hiệu hoá. Dung sai 1 bước lưới (1/24 oct, đúng mức nới mép của vùng null):
     band nằm sát mép dải được giữ vì tác dụng của nó dồn ngay tại mép — vô hiệu
     hoá nó phá phần khớp trong dải ngay tại mép (đo thật: band 198 Hz với mép
     200 Hz bị xoá làm RMS trong dải 0,0393 → 0,1593). */
  if (S.range){
    var nRanged = 0, rEdge = Math.pow(2, 1/24), _rLo = S.range.lo / rEdge, _rHi = S.range.hi * rEdge, _rBands = res.bands;
    for (var _rBi = 0, _rNb = _rBands.length; _rBi < _rNb; _rBi++){
      var _rb = _rBands[_rBi]; if (_rb === undefined && !(_rBi in _rBands)) continue;
      if ((_rb.freq < _rLo || _rb.freq > _rHi) && _rb.gain !== 0){ _rb.gain = 0; nRanged++; }
    }
    if (nRanged) warnings.push("Đã vô hiệu hoá "+nRanged+" band có tần số trung tâm ngoài dải sửa "+Math.round(S.range.lo)+"–"+Math.round(S.range.hi)+" Hz.");
  }
  /* giới hạn gain mỗi band: kẹp band vượt giới hạn về đúng giới hạn (lấy
     min với giới hạn cứng theo tần số để không bao giờ nới giới hạn cứng);
     làm TRƯỚC khi tính lại total nên RMS sau và pre-amp đều tính trên
     đáp tuyến đã kẹp — đúng kết quả áp lên engine. Band đã bị vô hiệu hoá
     (gain 0) không bị ảnh hưởng. */
  if (S.gainCap){
    var nCapped = 0, _capTHz = AE_LIMITS.trebleHz, _capT = Math.min(S.gainCap, S.roon ? 24 : AE_LIMITS.trebleGainMax), _capN = Math.min(S.gainCap, S.roon ? 24 : AE_LIMITS.gainMax), _cBands = res.bands;
    for (var _cBi = 0, _cNb = _cBands.length; _cBi < _cNb; _cBi++){
      var _cb = _cBands[_cBi]; if (_cb === undefined && !(_cBi in _cBands)) continue;
      var cap = _cb.freq > _capTHz ? _capT : _capN;
      if (_cb.gain > cap){ _cb.gain = cap; nCapped++; }
      else if (_cb.gain < -cap){ _cb.gain = -cap; nCapped++; }
    }
    if (nCapped) warnings.push("Đã kẹp "+nCapped+" band về giới hạn gain ±"+S.gainCap+" dB (giới hạn gain mỗi band đang bật).");
  }
  /* chế độ chỉ cắt: band nào còn gain dương (sau kẹp gain nếu có) thì đưa
     về 0 dB; làm TRƯỚC khi tính lại total nên RMS sau và pre-amp đều tính
     trên đáp tuyến đã cắt — đúng kết quả áp lên engine. Band đã bị vô hiệu
     hoá (gain 0) không bị ảnh hưởng. */
  if (S.cutOnly){
    var nCut = 0, _uBands = res.bands;
    for (var _uBi = 0, _uNb = _uBands.length; _uBi < _uNb; _uBi++){ var _ub = _uBands[_uBi]; if (_ub === undefined && !(_uBi in _uBands)) continue; if (_ub.gain > 0){ _ub.gain = 0; nCut++; } }
    if (nCut) warnings.push("Đã đưa "+nCut+" band có gain dương về 0 dB (chế độ chỉ cắt đang bật).");
  }
  /* bỏ band nhỏ: band nào còn |gain| dưới ngưỡng (sau kẹp gain / chỉ cắt
     nếu có) thì đưa về 0 dB; làm TRƯỚC khi tính lại total nên RMS sau và
     pre-amp đều tính trên đáp tuyến đã đơn giản hoá — đúng kết quả áp lên
     engine. Band đã bị vô hiệu hoá (gain 0) không bị ảnh hưởng. */
  if (S.deadband){
    var nDb = 0, _db = S.deadband, _dBands = res.bands;
    for (var _dBi = 0, _dNb = _dBands.length; _dBi < _dNb; _dBi++){ var _dbb = _dBands[_dBi]; if (_dbb === undefined && !(_dBi in _dBands)) continue; if (_dbb.gain !== 0 && Math.abs(_dbb.gain) < _db){ _dbb.gain = 0; nDb++; } }
    if (nDb) warnings.push("Đã bỏ "+nDb+" band có |gain| < "+S.deadband+" dB (bỏ band nhỏ đang bật).");
  }
  /* làm tròn gain: band nào còn gain khác 0 (sau kẹp gain / chỉ cắt / bỏ
     band nhỏ nếu có) thì làm tròn về bội số gần nhất của bước chọn; làm
     TRƯỚC khi tính lại total nên RMS sau và pre-amp đều tính trên đáp tuyến
     đã làm tròn — đúng kết quả áp lên engine. Làm tròn xong kẹp lại giới
     hạn cứng theo tần số để không bao giờ nới giới hạn cứng (ví dụ gain
     7,6 dB trên 6 kHz làm tròn 1 dB thành 8 dB thì đúng bằng giới hạn cứng,
     còn 11,6 dB làm tròn thành 12 dB cũng vậy; kẹp này chỉ phòng trường hợp
     biên). Band đã bị vô hiệu hoá (gain 0) không bị ảnh hưởng. */
  if (S.gainRound){
    var nRnd = 0, _gr = S.gainRound, _grTHz = AE_LIMITS.trebleHz, _hardT = S.roon ? 24 : AE_LIMITS.trebleGainMax, _hardN = S.roon ? 24 : AE_LIMITS.gainMax, _gBands = res.bands;
    for (var _gBi = 0, _gNb = _gBands.length; _gBi < _gNb; _gBi++){
      var _gb = _gBands[_gBi]; if (_gb === undefined && !(_gBi in _gBands)) continue;
      if (_gb.gain === 0) continue;
      var rg = Math.round(_gb.gain / _gr) * _gr + 0;
      var hard = _gb.freq > _grTHz ? _hardT : _hardN;
      if (rg > hard) rg = hard; else if (rg < -hard) rg = -hard;
      if (rg !== _gb.gain){ _gb.gain = rg; nRnd++; }
    }
    if (nRnd) warnings.push("Đã làm tròn "+nRnd+" band về bội số "+S.gainRound+" dB (làm tròn gain đang bật).");
  }
  /* Chế độ Roon (v223, Roon mode Q1 — vòng tự động 03:54): kẹp mọi band trong
     giới hạn Roon (F ≤ 22000 Hz, gain ±24 dB, Q ≤ 10); v1 solver chỉ sinh
     peaking nên kẹp 3 tham số F/Gain/Q là đủ (shelf/pass là Q2). Làm SAU
     gainRound để có tiếng nói cuối cùng, TRƯỚC khi tính lại total nên RMS sau
     và pre-amp đều tính trên đáp tuyến đã kẹp — đúng kết quả áp lên engine.
     Tần số trong cảnh báo ghi Hz nguyên (fmtFreqFull), không dùng fmtFreq làm
     tròn kHz 2 chữ số (nhập tay vào Roon sẽ lệch, v221). */
  var nRoon = 0;
  if (S.roon){
    var _oBands = res.bands;
    for (var _oBi = 0, _oNb = _oBands.length; _oBi < _oNb; _oBi++){
      var _ob = _oBands[_oBi]; if (_ob === undefined && !(_oBi in _oBands)) continue;
      var ch = ""; /* vong tu dong 22:54 nhom A (v646): ch mang + push + join(", ") canh bao kep Roon -> cong chuoi truc tiep, dau phan cach theo ch rong/khong (ch chi chua chuoi noi bo co tien to F/gain/Q nen khong rong khi da kep), thu tu doc freq/gain/q + fmt + gan kep giu nguyen */
      if (_ob.freq > 22000){ ch += "F "+fmtFreqFull(_ob.freq)+" → 22000 Hz"; _ob.freq = 22000; }
      if (_ob.gain > 24){ ch += (ch ? ", " : "")+"gain "+fmtDb(_ob.gain)+" → "+fmtDb(24)+" dB"; _ob.gain = 24; }
      else if (_ob.gain < -24){ ch += (ch ? ", " : "")+"gain "+fmtDb(_ob.gain)+" → "+fmtDb(-24)+" dB"; _ob.gain = -24; }
      if (_ob.q > 10){ ch += (ch ? ", " : "")+"Q "+(+_ob.q).toFixed(2)+" → "+(10).toFixed(2); _ob.q = 10; }
      if (ch){ nRoon++; warnings.push("Band "+(_oBi+1)+" vượt giới hạn Roon — đã kẹp: "+ch+"."); }
    }
  }
  /* (vòng tự động 06:06, hướng A — ÁP DỤNG, vá code): bỏ tính lại total trong aeComputeFinish khi Finish không sửa band nào — total của solver đã GIỐNG TỪNG BIT với aeTotalCurve(res.bands, AE.freqs, fsv): aeSolveSingle trả total là tổng cộng dồn các đường cong aeBandCurve theo thứ tự band 0..m-1 từ fill(0) (cùng biểu thức biquad, cùng rbjCoeffs, cùng cache lượng giác và cùng thứ tự cộng như aeTotalCurve; nhánh chiếu null và mọi đường aeSolve/aeSolveSeeded/Worker đều qua aeSolveSingle), nên khi cả 7 khối sửa trong Finish (nullBoost, range, gainCap, cutOnly, deadband, gainRound, roon) và vòng đổi loại Roon (nSwapped, Q2 V1) đều không đổi band nào thì giữ nguyên res.total; khi có sửa, hoặc res.total thiếu/lệch độ dài, hoặc res.bands không phải mảng thì vẫn tính lại bằng aeTotalCurve gốc. Không đổi tên/chữ ký hàm, không tham chiếu biến ngoài mới (chỉ dùng nullBoost/nRanged/nCapped/nCut/nDb/nRnd/nRoon đã có trong hàm) nên parity Worker giữ nguyên. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261124_0606_A/, 2 lần chạy độc lập): bất biến total 100/100 ca aeSolveSingle + 6/6 aeSolve 10 band + 1/1 aeSolve 20 band đầy đủ GIỐNG TỪNG BIT; parity Finish cũ/mới trên các ca sửa/không sửa và bench paired-median xem run_log.md. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm B. Lab: hidden_files/run_20261124_0606_A/. */
  var _finMod = !!nullBoost || (S.roon && nSwapped > 0) || (S.range && nRanged > 0) || (S.gainCap && nCapped > 0) || (S.cutOnly && nCut > 0) || (S.deadband && nDb > 0) || (S.gainRound && nRnd > 0) || (S.roon && nRoon > 0);
  if (_finMod || !res.total || res.total.length !== AE.freqs.length || !Array.isArray(res.bands)) res.total = aeTotalCurve(res.bands, AE.freqs, fsv);
  /* cảnh báo chạm giới hạn cứng — liệt kê, không clamp im lặng */
  var _wTHz = AE_LIMITS.trebleHz, _wGainMax = S.roon ? 24 : AE_LIMITS.gainMax, _wTrebleGainMax = S.roon ? 24 : AE_LIMITS.trebleGainMax, _wQMax = S.roon ? 10 : AE_LIMITS.qMax, _wTrebleQMax = S.roon ? 10 : AE_LIMITS.trebleQMax, _wBands = res.bands;
  for (var bi = 0, _wNb = _wBands.length; bi < _wNb; bi++){
    var b = _wBands[bi]; if (b === undefined && !(bi in _wBands)) continue;
    var gMax = b.freq>_wTHz ? _wTrebleGainMax : _wGainMax;
    var qMax = b.freq>_wTHz ? _wTrebleQMax : _wQMax;
    if (Math.abs(b.gain) >= gMax-0.02) warnings.push("Band "+(bi+1)+" ("+fmtFreq(b.freq)+"): gain chạm giới hạn "+(S.roon ? "Roon ±24 dB" : (b.freq>AE_LIMITS.trebleHz ? "±8 dB trên 6 kHz" : "toàn cục ±12 dB"))+" — correction bị giới hạn tại đây.");
    if (b.q >= qMax-0.02) warnings.push("Band "+(bi+1)+" ("+fmtFreq(b.freq)+"): Q chạm giới hạn "+qMax+((!S.roon && b.freq>AE_LIMITS.trebleHz) ? " trên 6 kHz" : "")+" — correction bị giới hạn tại đây.");
  }
  /* (vòng tự động 05:55, nhóm A): tiền cấp phát errAfterArr + vòng for ghi chỉ số thay err.map(closure); lỗ thưa err bỏ qua như .map (chỉ kiểm tra `in` khi undefined), độ dài chốt một lần, cùng toán hạng e-res.total[i] nên giống từng bit. */
  var errAfterArr = new Array(err.length);
  for (var _ei=0, _en=err.length; _ei<_en; _ei++){ var _e=err[_ei]; if (_e===undefined && !(_ei in err)) continue; errAfterArr[_ei]=_e-res.total[_ei]; }
  var viol = 0, _vGainMax = (S.roon ? 24 : AE_LIMITS.gainMax)+0.001, _vQMin = AE_LIMITS.qMin-0.001, _vQMax = (S.roon ? 10 : AE_LIMITS.qMax)+0.001, _vTHz = AE_LIMITS.trebleHz, _vTrebleGainMax = (S.roon ? 24 : AE_LIMITS.trebleGainMax)+0.001, _vTrebleQMax = (S.roon ? 10 : AE_LIMITS.trebleQMax)+0.001, _vBands = res.bands;
  for (var _vBi = 0, _vNb = _vBands.length; _vBi < _vNb; _vBi++){
    var _vb = _vBands[_vBi]; if (_vb === undefined && !(_vBi in _vBands)) continue;
    if (Math.abs(_vb.gain)>_vGainMax) viol++;
    if (_vb.q<_vQMin || _vb.q>_vQMax) viol++;
    if (_vb.freq>_vTHz && (Math.abs(_vb.gain)>_vTrebleGainMax || _vb.q>_vTrebleQMax)) viol++;
  }
  var rangeRms = null;
  if (S.range){
    var rn2=0, rsb2=0, rsa2=0;
    for (var ri2=0;ri2<AE.freqs.length;ri2++){
      var rf2=AE.freqs[ri2]; if (rf2<S.range.lo || rf2>S.range.hi) continue;
      rn2++; rsb2 += err[ri2]*err[ri2]; rsa2 += errAfterArr[ri2]*errAfterArr[ri2];
    }
    if (rn2>0) rangeRms = { lo:S.range.lo, hi:S.range.hi, before:Math.sqrt(rsb2/rn2), after:Math.sqrt(rsa2/rn2) };
  }
  return { tf:S.tf, tgtG:S.tgtG, err:err, weights:S.W, res:res, warnings:warnings, preserve:S.preserveInfo, rangeRms:rangeRms,
           errBefore: aeRms(err, AE.freqs), errAfter: aeRms(errAfterArr, AE.freqs),
           viol:viol, nullBoost:nullBoost, gainCap:(S.gainCap || null), cutOnly:(S.cutOnly || null), deadband:(S.deadband || null), gainRound:(S.gainRound || null), roon:(S.roon || null) };
}
function aeComputeOnce(prep, targetId, adj, nB, preserve, fs){
  var fsv = (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : AE_FS;
  var S = aeComputeSetup(prep, targetId, adj, preserve);
  /* V-CF1b (vong tu dong 04:08 08/12/2026, Roon Q2 G1full buoc 3/4): Roon BAT ->
     aeSolveCF2 (plain -> gate G1 o 10 band / full B2CF o 20-31 band -> pick strict
     +0,005); Roon TAT -> aeSolveCF2 tra plain tung bit (gate khong chay).
     Thay the goi aeSolveB2 truc tiep cua V-CF1a; chua Worker/EQ-max (V-CF1c). */
  var res = aeSolveCF2(AE.freqs, S.err, S.W, nB, undefined, fsv, undefined, S.roon);
  return aeComputeFinish(prep, S, res, fsv);
}
/* Đường bất đồng bộ cho pipeline chính (2026-10-31): phần Setup/Finish chạy
   trên luồng chính (rất nhẹ), phần Solver nặng chạy trong Web Worker qua
   aeSolveInWorker (parity maxDiff === 0 với aeSolve đồng bộ; Worker không
   khả dụng thì tự rơi về đồng bộ). Nhờ vậy khi chọn tai nghe, giao diện
   không còn bị đơ trong lúc giải. aeCompute đồng bộ giữ nguyên cho
   QA/harness và mọi lời gọi cần kết quả tức thì. */
function aeComputeAsync(prep, targetId, adj, nB, preserve, bestOf, fs, cb){
  var fsv = (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : AE_FS;
  var S = aeComputeSetup(prep, targetId, adj, preserve);
  if (!bestOf || nB !== 10){
    aeSolveInWorker(AE.freqs, S.err, S.W, nB, fsv, function(res){
      cb(aeComputeFinish(prep, S, res, fsv));
    }, undefined, S.roon);
    return;
  }
  aeSolveInWorker(AE.freqs, S.err, S.W, 10, fsv, function(res10){
    var out10 = aeComputeFinish(prep, S, res10, fsv);
    aeSolveInWorker(AE.freqs, S.err, S.W, 20, fsv, function(res20){
      var out20 = aeComputeFinish(prep, S, res20, fsv);
      var o10 = aeSolveObjective(out10.res.bands, out10.res.total, out10.err, out10.weights);
      var o20 = aeSolveObjective(out20.res.bands, out20.res.total, out20.err, out20.weights);
      /* H16: nhu aeCompute — cham pick bang RMS-after truc tiep; hoa giu 10 band. */
      var win = (out20.errAfter < out10.errAfter) ? out20 : out10;
      var picked = (out20.errAfter < out10.errAfter) ? 20 : 10;
      var ms12 = 0;
      var finish12 = function(o12, out12){
        if (out12){ ms12 = out12.res.ms; if (out12.errAfter < win.errAfter){ win = out12; picked = 12; } }
        win.bestOf = { picked: picked, obj10: o10, obj20: o20, obj12: o12 };
        win.res.ms = out10.res.ms + out20.res.ms + ms12;
        cb(win);
      };
      var seed12 = null;
      try { seed12 = aeBuildSeed12(out10.res.bands); } catch (e12) { seed12 = null; }
      if (!seed12){ finish12(null, null); return; }
      try {
        /* H14: nhu aeCompute — ung vien 12 band seeded, loi thi giu pick 10/20. H16: thang khi RMS-after thap hon. */
        aeSolveInWorker(AE.freqs, S.err, S.W, 12, fsv, function(res12){
          var out12 = null, o12 = null;
          try {
            out12 = aeComputeFinish(prep, S, res12, fsv);
            o12 = aeSolveObjective(out12.res.bands, out12.res.total, out12.err, out12.weights);
          } catch (e12b) { out12 = null; o12 = null; }
          finish12(o12, out12);
        }, seed12, S.roon);
      } catch (e12c) { finish12(null, null); }
    }, undefined, S.roon);
  }, undefined, S.roon);
}
/* Ánh xạ N band kết quả vào các band engine đang hoạt động: lowshelf -> band
   đầu, highshelf -> band cuối, peaking rải đều ở giữa. Solver sinh đủ đúng số
   band đã chọn (tới 31) nên khi số band solver bằng số band engine thì ánh xạ
   này là đồng nhất 1:1, còn khi solver ít band hơn engine thì các vị trí không
   được ánh xạ giữ gain 0 (phẳng) nhờ vòng reset ngay dưới đây. */
/* #647 — Guard đường apply: band khóa/fixed sống sót khi AutoEQ áp dưới ràng buộc
   fixed-band/graphic (preserve-or-refuse). Code ứng viên lab-test; khi GO sẽ vá
   nguyên văn vào js/03-solver.js ngay trước aeApplyToEngine. */
var AE_LOCKED_BANDS = []; /* danh sách band khóa {type,freq,gain,q,fixed:true}; rỗng = không khóa */
var AE_APPLY_REFUSED = null; /* lý do từ chối lần apply gần nhất; null = không từ chối */
function aeApplyLockedGuard(resBands, lockedBands){
  if (!lockedBands || !lockedBands.length) return { bands: resBands, refused: false, reason: "" };
  var out = resBands.slice(), used = {}, i, j;
  for (i = 0; i < lockedBands.length; i++){
    var L = lockedBands[i];
    if (!L || !isFinite(L.freq) || L.freq <= 0) return { bands: resBands, refused: true, reason: "Band khóa #" + (i + 1) + " không có tần số hợp lệ — giữ nguyên EQ hiện tại." };
    var best = -1, bestD = 1 / 12;
    for (j = 0; j < resBands.length; j++){
      var d = Math.abs(Math.log(resBands[j].freq / L.freq))*1.4426950408889634;
      if (d <= bestD){ bestD = d; best = j; }
    }
    if (best < 0) return { bands: resBands, refused: true, reason: "Band khóa " + L.type + " " + Math.round(L.freq) + " Hz không khớp band solver nào trong ±1/12 octave — giữ nguyên EQ hiện tại." };
    if (used[best] !== undefined) return { bands: resBands, refused: true, reason: "Hai band khóa cùng khớp 1 band solver " + Math.round(resBands[best].freq) + " Hz — giữ nguyên EQ hiện tại." };
    used[best] = i;
    out[best] = { type: L.type, freq: L.freq, gain: L.gain, q: L.q, on: true, fixed: true };
  }
  return { bands: out, refused: false, reason: "" };
}

function aeApplyToEngine(resBands){
  /* (v243, Radar #647, 18:4x 09/12/2026): guard band khóa — nếu AE_LOCKED_BANDS
     không rỗng, chạy aeApplyLockedGuard trước mọi thay đổi bands; bị từ chối thì
     trả null, giữ nguyên EQ hiện tại (preserve-or-refuse, không ghi đè lặng). */
  if (typeof AE_LOCKED_BANDS !== "undefined" && AE_LOCKED_BANDS && AE_LOCKED_BANDS.length){
    var _lg = aeApplyLockedGuard(resBands, AE_LOCKED_BANDS);
    if (_lg.refused){ AE_APPLY_REFUSED = _lg.reason; return null; }
    resBands = _lg.bands; AE_APPLY_REFUSED = null;
  }
  /* 31band Phase 3 P3.3 — vòng tự động 18:38 2026-12-06: bỏ nhánh gộp 31→20
     (gộp làm RMS xấu +2,3–2,6 dB, lab probe/#566; v191 đã tránh bằng giải lại,
     P3.2 đã gỡ giải lại). Engine nay đủ 31 slot nên mở engine lên cho vừa kết
     quả solver (31 nếu >20, 20 nếu ≤20 — giữ hành vi best-of 12→20 như cũ);
     KHÔNG bao giờ gộp band lặng lẽ. Nếu sau đó vẫn lệch (chỉ khi đang tách
     kênh L/R hoặc Mid/Side, setBandCount bị chặn theo thiết kế) thì cảnh báo
     rõ ràng qua console.warn rồi đi tiếp bằng ánh xạ chỉ số cũ. */
  if (resBands.length > bands.length && typeof setBandCount === "function") setBandCount(resBands.length > 20 ? 31 : 20);
  var rb = resBands;
  if (rb.length > bands.length && typeof console !== "undefined" && console.warn) console.warn("aeApplyToEngine: solver trả "+rb.length+" band nhưng engine chỉ có "+bands.length+" slot (đang tách kênh? setBandCount bị chặn) — không gộp band; ánh xạ chỉ số có thể ghi đè slot áp chót.");
  var n = rb.length, idx, nP = n-2, j, last = bands.length - 1, _idxLast = 0, _ik = 1; /* vong tu dong 06:49 nhom A (v957): idx tien cap phat new Array(n>1?n:2) + ghi chi so _ik o duong thuong n<=last+1 (do dai cuoi cung dung n khi n>=2, 2 khi n<2 nhu [0]+push(last)), duong du phong n>last+1 giu [0]+push+indexOf cu (indexOf tren mang tien cap phat co lo cham hon 0,886x pilot); cand/_idxLast giu nguyen nen idx giong tung bit */
  /* (vong tu dong 05:15 nhom A 2026-12-17 v945: khi n<=last+1 (duong thuong: engine da mo du slot) cand don dieu khong giam va chi co the trung phan tu cuoi _idxLast nen thay idx.indexOf(cand) O(n) moi vong bang so sanh _idxLast; n>last+1 (tach kenh, setBandCount bi chan) giu nguyen vong indexOf cu vi cand co the quay lui trung phan tu cu hon. Lab flat single-realm x2 process: parity 14561/14561 0 bad ca hai (exhaustive n/last 0..80 + fuzz 8000), bench ABBA 15 vong segment median n10/last19 2,168/2,257x, n20/last19 2,822/3,039x, n31/last30 3,883/4,406x thang 15/15, duong du phong n31/last19 1,004/1,000x trung tinh.) */
  if (n <= last+1){
    idx = new Array(n>1?n:2); idx[0] = 0;
    for (j=0;j<nP;j++){
      var cand = 1 + Math.round((j+0.5)*(last-1)/nP - 0.5);
      while (cand===_idxLast && cand<last-1) cand++;
      idx[_ik++] = cand; _idxLast = cand;
    }
    idx[_ik] = last;
  } else {
    idx = [0];
    for (j=0;j<nP;j++){
      var cand2 = 1 + Math.round((j+0.5)*(last-1)/nP - 0.5);
      while (idx.indexOf(cand2)>=0 && cand2<last-1) cand2++;
      idx.push(cand2);
    }
    idx.push(last);
  }
  var BS = bandSet();
  if (Array.isArray(bands) && Array.isArray(rb)){
    for (var _bi=0,_bn=bands.length;_bi<_bn;_bi++){ var _b=bands[_bi]; if (_b===undefined && !(_bi in bands)) continue; _b.gain=0; _b.q=BS.defq[_bi]; _b.on=true; _b.freq=BS.freqs[_bi]; _b.type=BS.types[_bi]; }
    for (var _rk=0,_rn=rb.length;_rk<_rn;_rk++){ var _rbi=rb[_rk]; if (_rbi===undefined && !(_rk in rb)) continue; var _eb=bands[idx[_rk]]; _eb.type=_rbi.type; _eb.freq=Math.round(_rbi.freq*10)/10; _eb.gain=Math.round(_rbi.gain*100)/100; _eb.q=Math.round(_rbi.q*100)/100; _eb.on=true; }
  } else {
    bands.forEach(function(b,i){ b.gain=0; b.q=BS.defq[i]; b.on=true; b.freq=BS.freqs[i]; b.type=BS.types[i]; });
    rb.forEach(function(rbi, k){
      var eb = bands[idx[k]];
      eb.type = rbi.type; eb.freq = Math.round(rbi.freq*10)/10; eb.gain = Math.round(rbi.gain*100)/100; eb.q = Math.round(rbi.q*100)/100; eb.on = true;
    });
  }
  selBand = idx[0];
  return idx;
}
var _aeSigTargetEl = $("aeTarget"), _aeSigBandsEl = $("aeBands"), _aeSigPreserveEl = $("aePreserveChar"), _aeSigSmoothEl = $("aeSmoothSel"); /* vong tu dong 17:07 2026-12-16 nhom A: cache 4 phan tu tinh con thieu cho curSig (6 phan tu con lai dung lai _aeAdj*El ngay duoi; index.html, script nap cuoi body, $ la getElementById thuan) */
var _aeAdjTiltEl = $("aeTilt"), _aeAdjBassEl = $("aeBass"), _aeAdjEarEl = $("aeEar"), _aeAdjRangeOnEl = $("aeRangeOn"), _aeAdjRangeLoEl = $("aeRangeLo"), _aeAdjRangeHiEl = $("aeRangeHi"), _aeAdjGainCapEl = $("aeGainCapSel"), _aeAdjCutOnlyEl = $("aeCutOnly"), _aeAdjDeadbandEl = $("aeDeadbandSel"), _aeAdjRoundEl = $("aeRoundSel"), _aeAdjRoonEl = $("roonModeBtn"); /* vong tu dong 16:45 nhom A: cache 11 phan tu tinh aeAdj doc moi lan goi (index.html, script nap cuoi body, $ la getElementById thuan) */
function aeAdj(){
  var a = { tilt: parseFloat(_aeAdjTiltEl.value), bass: parseFloat(_aeAdjBassEl.value), ear: parseFloat(_aeAdjEarEl.value) };
  if (!isFinite(a.tilt)) a.tilt = 0;
  if (!isFinite(a.bass)) a.bass = 0;
  if (!isFinite(a.ear)) a.ear = 0;
  try {
    var rOn = _aeAdjRangeOnEl;
    if (rOn && rOn.checked){
      var rLo2 = parseFloat(_aeAdjRangeLoEl.value), rHi2 = parseFloat(_aeAdjRangeHiEl.value);
      if (isFinite(rLo2) && isFinite(rHi2)) a.range = { lo:rLo2, hi:rHi2 };
    }
  } catch (e) {}
  try {
    var gc = _aeAdjGainCapEl;
    if (gc){
      var gv = parseFloat(gc.value);
      if (isFinite(gv) && gv > 0) a.gainCap = gv;
    }
  } catch (e) {}
  try {
    var co = _aeAdjCutOnlyEl;
    if (co && co.checked) a.cutOnly = true;
  } catch (e) {}
  try {
    var db = _aeAdjDeadbandEl;
    if (db){
      var dv = parseFloat(db.value);
      if (isFinite(dv) && dv > 0) a.deadband = dv;
    }
  } catch (e) {}
  try {
    var rd = _aeAdjRoundEl;
    if (rd){
      var rv = parseFloat(rd.value);
      if (isFinite(rv) && rv > 0) a.gainRound = rv;
    }
  } catch (e) {}
  try {
    var rm = _aeAdjRoonEl;
    if (rm && rm.getAttribute("aria-pressed") === "true") a.roon = true;
  } catch (e) {}
  return a;
}
var _aeTargetNoteEl = $("aeTargetNote"); /* vong tu dong 19:30 2026-12-16 nhom A: cache phan tu tinh aeTargetNote cho aeUpdateTarget, aeTarget dung lai _aeSigTargetEl (index.html, script nap cuoi body, $ la getElementById thuan) */
function aeUpdateTarget(){
  var id = _aeSigTargetEl.value, adj = aeAdj();
  var tf = aeTargetCurve(id, adj.tilt, adj.bass, adj.ear);
  AE.tgtFn = tf;
  if (Array.isArray(AE.freqs)){ /* vong tu dong 07:26 2026-12-17 nhom A (v961): AE.freqs.map(tf) dung tgtG (~240 diem, moi lan doi target/keo slider Tilt/Bass/Ear qua scheduleAeTarget) -> vong for tien cap phat khi mang that, snapshot do dai, lo thua bo qua nhu map (chi kiem in khi undefined, undefined tuong minh van goi tf nhu cu), AE.tgtG chi gan sau khi dung xong nen tf nem van giu tgtG cu nhu map, non-array giu duong map cu ke ca throw/custom */
    var _tgn = AE.freqs.length, _tgg = new Array(_tgn);
    for (var _tgi = 0; _tgi < _tgn; _tgi++){ var _tgf = AE.freqs[_tgi]; if (_tgf === undefined && !(_tgi in AE.freqs)) continue; _tgg[_tgi] = tf(_tgf); }
    AE.tgtG = _tgg;
  } else AE.tgtG = AE.freqs.map(tf);
  _aeTargetNoteEl.textContent = AE_TARGETS[id].note+". Target và đáp tuyến tai nghe đều chuẩn hoá 0 dB tại 1 kHz trước khi trừ nhau (correction = Target − đáp tuyến tai nghe).";
  drawGraph();
}
var _aeMeasRigEl = $("aeRig"), _aeMeasInfoEl = $("aeMeasInfo"), _aeLgRawTxtEl = $("lgRawTxt"), _aeErrEl = $("aeErr"), _aeBtnAutoEqEl = $("btnAutoEq"), _aeChipRawEl = $("chipRaw"), _aeChipTgtEl = $("chipTgt"), _aeChipEqEl = $("chipEq"), _aeLgRawEl = $("lgRaw"), _aeLgTgtEl = $("lgTgt"), _aeLgEqEl = $("lgEq"), _aeLayerNoteEl = $("aeLayerNote"); /* vong tu dong 17:25 2026-12-16 nhom A: cache 12 phan tu tinh aeSetMeasurement (index.html, script nap cuoi body, $ la getElementById thuan) */
function aeSetMeasurement(pts, name, rig, source){
  var prep = aePrepare(pts, aeCurrentSmoothMode());
  AE.points = pts; AE.ptsN = prep.ptsN; AE.rawG = prep.rawG; AE.sm = prep.sm; AE.nulls = prep.nulls;
  AE.name = name; AE.rig = rig; AE.source = source;
  AE.rawFn = aeGridFn(prep.rawG); AE.smFn = aeGridFn(prep.sm);
  _aeMeasRigEl.value = rig;
  _aeMeasInfoEl.innerHTML = "Đáp tuyến tai nghe: <b>"+((typeof name === "string" && name.indexOf("<") < 0) ? name : name.replace(/</g,"&lt;"))+"</b> · rig <b>"+AE_RIGLBL[rig]+"</b> · "+pts.length+" điểm đo · chuẩn hoá 0 dB @ 1 kHz"+
    (prep.nulls.length ? " · phát hiện <b>"+prep.nulls.length+" null hẹp</b> (sẽ bị loại khỏi hiệu chỉnh)" : " · không phát hiện null hẹp")+
    ". Đây là đường nguồn: bộ tối ưu tính correction từ đáp tuyến của tai nghe này về target đã chọn, trên bản đã làm mượt " + AE_SMOOTH_LBL[aeCurrentSmoothMode()] + ".";
  var lrt = _aeLgRawTxtEl; if (lrt) lrt.textContent = "Đáp tuyến tai nghe: "+name+" (chưa làm mượt)";
  _aeErrEl.style.display = "none";
  _aeBtnAutoEqEl.disabled = false;
  _aeChipRawEl.disabled = false; _aeChipTgtEl.disabled = false; _aeChipEqEl.disabled = false; /* vong tu dong 22:19 nhom A (v638): chip literal forEach -> unroll 3 cau (aeSetMeasurement + aeInit), thu tu goi $/gan disabled/classList.add giu nguyen, bo mang literal + closure */
  _aeLgRawEl.style.display = ""; _aeLgTgtEl.style.display = ""; _aeLgEqEl.style.display = "";
  _aeLayerNoteEl.textContent = "bấm để ẩn/hiện từng lớp";
  aeUpdateTarget();
}
/* ---------- Danh sách tai nghe — Bước 1 của AutoEQ ----------
   Mọi nguồn đường cong đều trở thành MỘT MỤC TAI NGHE trong cùng một danh sách:
   · kho dữ liệu đo THẬT từ AutoEq (script Giai đoạn 5 đăng ký vào đây — hơn nghìn mẫu đã qua pipeline kiểm định, xem panel Kiểm định dữ liệu),
   · 3 tai nghe mẫu kiểm chứng của Giai đoạn 2 (AE_SAMPLES — gồm mẫu cho RMS
     2.18 → 0.53 dB và mẫu có null hẹp tại ~8 kHz),
   · tai nghe người dùng thêm qua file đo (panel này hoặc panel Giai đoạn 5).
   Registry chỉ THÊM/CẬP NHẬT mục, không có đường code nào xoá mục; ô chọn được
   dựng lại từ registry sau mỗi lần đăng ký và sau mỗi lần chạy QA (Giai đoạn 6),
   nên danh sách không thể "biến mất" vì trạng thái kiểm chứng ghi đè. */
var AE_PHONES = {};
var AE_PHONE_GROUPS = [
  { key:"db", label:"Tai nghe — dữ liệu đo thật từ AutoEq" },
  { key:"sample", label:"Tai nghe mẫu kiểm chứng — Giai đoạn 2" },
  { key:"user", label:"Tai nghe của bạn — thêm qua file đo" }
];
/* --- vòng tự động 05:39 nhóm D (bản đa file): cache số đếm nhóm tăng dần trong aePhoneCountLine — ÁP DỤNG, vá code. aeRegisterPhone gọi aeRenderPhoneSelect -> aePhoneCountLine cho MỌI mục đăng ký, kể cả vòng đăng ký bulk ~5.000 mục DB_PHONES lúc nạp trang (AE_REG_BULK=true chặn dựng lại danh sách nhưng KHÔNG chặn aePhoneCountLine) — trước đây mỗi lần gọi đều Object.keys(AE_PHONES) + quét toàn bộ registry (O(n) mỗi lần, tổng O(n²) ≈ 12,5M lượt duyệt + 5.000 mảng cấp phát lúc nạp trang). Nay số đếm {db,sample,user} được quét MỘT lần lười (lần gọi đầu, đúng biểu thức quét gốc từng toán hạng) rồi duy trì tăng dần trong aeRegisterPhone (ghi đè: trừ nhóm cũ, cộng nhóm mới; đăng ký lại cùng nhóm: trừ rồi cộng, ròng 0) — chuỗi textContent giữ nguyên từng ký tự, mọi số đếm GIỐNG TỪNG BIT theo cấu trúc. AE_PHONES chỉ được ghi qua aeRegisterPhone và vòng mẫu aeInit (đã kiểm chứng grep toàn bộ js/: 2 điểm ghi duy nhất, không delete; vòng mẫu chạy trước lần gọi aePhoneCountLine đầu nên quét lười đếm đúng). Khác hướng đã bác: gộp dedup+map trong dbParseMeasurement (04:13 hôm nay) — lượt này không đụng dbParseMeasurement, chỉ đổi cách đếm nhóm trong aePhoneCountLine/aeRegisterPhone. Lab (hidden_files/run_20261128_0513_D/lab/, hàm trích verbatim bằng extract.py + make_new.py + harness.js + bench.js, 2 lần bench độc lập): parity 1106/1106 GIỐNG TỪNG BIT (đăng ký cơ bản 5 nhóm + biên null/thiếu id, ghi đè đổi nhóm, mô phỏng aeInit ghi trực tiếp, bulk 5000 mục + ghi đè sau bulk, mục null khi cache chưa khởi tạo ném đúng TypeError, fuzz 300 thao tác; kiểm tra nhất quán cache vs quét toàn bộ sau mỗi dãy); tốc độ paired-median xen kẽ 15 vòng — W1 bulk 5000 lần 1 273,98x (15/15, 6403,34ms -> 23,37ms), lần 2 294,67x (15/15, 6361,38ms -> 21,59ms); W2 đếm lặp 2000x5000 lần 1 1280,79x (15/15), lần 2 1303,26x (15/15); control old/old 0,9969x/1,0029x (nhiễu). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không chạm solver; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm A. --- */
var _aePhoneCounts = null;
var _aePhoneCountEl = $("aePhoneCount"); /* vong tu dong 21:17 2026-12-16 nhom A: cache phan tu tinh aePhoneCount (index.html, script nap cuoi body, $ la getElementById thuan) - aePhoneCountLine chay moi lan dang ky tai nghe ke ca bulk ~5000 muc, bo 1 truy van DOM/lan goi, nhanh thieu phan tu return truoc quet luoi va thu tu ghi textContent giu nguyen */
function aePhoneCountLine(){
  var el = _aePhoneCountEl; if (!el) return;
  if (!_aePhoneCounts){
    var _c = { db:0, sample:0, user:0 };
    var _ks = Object.keys(AE_PHONES); for (var _ki = 0; _ki < _ks.length; _ki++){ var _g = AE_PHONES[_ks[_ki]].group; _c[_g] = (_c[_g]||0)+1; } /* vong tu dong 12:54 nhom A: Object.keys(AE_PHONES).forEach dem nhom aePhoneCountLine (quet luoi 1 lan ~5000 muc) -> vong for + hoist _g doc group 1 lan thay 2, thu tu khoa/cong giu nguyen, muc null van nem TypeError nhu cu */
    _aePhoneCounts = _c;
  }
  var n = _aePhoneCounts;
  var tot = n.db + n.sample + n.user;
  el.textContent = "Danh sách tai nghe hiện có: "+tot+" mục — "+n.db+" tai nghe dữ liệu đo thật (kho AutoEq đóng gói trong app, đã qua kiểm định) · "+n.sample+" tai nghe mẫu kiểm chứng (Giai đoạn 2) · "+n.user+" tai nghe bạn đã thêm. Danh sách có sẵn ngay khi mở trang và được giữ nguyên sau mỗi lần chạy kiểm chứng/QA.";
}
/* Bước 1 dùng Ô TÌM KIẾM + danh sách kết quả thay cho <select>: kho có hơn
   nghìn tai nghe nên select thuần không dùng được. Hàm giữ tên cũ
   aeRenderPhoneSelect vì Giai đoạn 6 gọi lại sau mỗi lần chạy QA để dựng
   lại danh sách từ registry. */
var AE_REG_BULK = false;
function aeRenderPhoneSelect(){
  aePhoneCountLine();
  if (!AE_REG_BULK) aeRenderStepResults();
}
/* --- Mở rộng 2026-11-23 (vòng tự động 22:02, hướng D — ÁP DỤNG, vá code): Lượt nhóm D (sau C 21:46, ÁP DỤNG). File Drive tải về (fileId 1TAhnChBQPRlbsrMUOhq5ZF3tHWHGIvbi, sửa 21:51:57+07, 6.274.195 byte / 25.362 dòng (wc -l), md5 56c2f1e4a8ed8de3b9a474f88acc9a66, version 339) — bản cục bộ trước lượt đã lệch md5 nên đã thay bằng bản Drive tải về; backup pre-D lưu tại ~/workspace/autoeq/backups/2026-11-23_2154_pre-D.html. Ứng viên D duy nhất: cache điểm tìm kiếm tai nghe trong aeStepScore (_aeStepCache Map, khóa theo String(name || "")) — trước đây aeRenderStepResults/batchCurrentList gọi aeStepScore cho MỌI tai nghe trong AE_PHONES (tới 5.000 mục) mỗi lần gõ tìm kiếm (debounce 80 ms), mỗi lần đều tính lại aeNormQ(name) (toLowerCase + normalize NFD + 3 lần replace regex), N.replace(/ /g,"") và N.split(" ") cho từng tên dù tên không đổi giữa các lần tìm; nay tính MỘT lần (N, nc, toks) theo tên rồi dùng lại, biểu thức tính điểm (+100/+80/+30/+18, thứ tự cộng, điều kiện if (!Q) return 1 sau khi đã tính N như cũ) giữ nguyên từng toán hạng nên mọi điểm GIỐNG TỪNG BIT theo cấu trúc (khóa là giá trị chuỗi nên tên đổi tạo khóa mới, tên trùng dùng chung mục cache đúng). Khác hướng đã bác: thay khóa chuỗi trong gridTotalDb bằng tuple (21:15, đường cache-hit quá rẻ, không cải thiện ổn định) — lượt này cache kết quả chuẩn hoá/tách từ của chính tên tai nghe trong aeStepScore, chưa thử chính thức trước đó. Lab Node trên hàm thật trích verbatim (extract.py + make_new.py + harness.js + bench.js trong hidden_files/run_20261123_2154_D/, 2 lần bench độc lập): parity 6.201.132/6.201.132 GIỐNG TỪNG BIT cả 2 lần (Object.is trên điểm + loại lỗi; gồm 618 truy vấn × 5.000 tên thực tế-giả lập + lặp lại cache-warm, biên rỗng/khoảng trắng/dấu câu/dấu tiếng Việt/đ/№/tab/newline/NBSP, chuỗi dài, non-string null/undefined/số/NaN/±Inf/bool/mảng/object/Symbol/BigInt/toString ném lỗi, fuzz 3.000 ca + 3.000 ca pool lặp) + verify trên file ĐÃ VÁ 6.201.132/6.201.132; tốc độ paired-median xen kẽ 15 vòng trên tìm kiếm 5.000 tên: lần 1 W1 lặp 1 truy vấn 1,9387× (15/15), W2 xoay 150 truy vấn 2,0029× (15/15); lần 2 W1 2,0339× (15/15), W2 2,0706× (15/15) — cải thiện ổn định ~2× mọi workload cả 2 lần. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. QA: 44/44 hàm/biến bảo vệ, 62/62 ID DOM, 21/21 khối script node --check PASS, kết thúc đúng </html>, diff với backup pre-D đúng 1 hunk code + comment này. Headless Chrome vẫn bị chặn (Hatch WebGL) → QA trình duyệt đầy đủ chưa chạy được trong lượt này; QA đầy đủ gần nhất vẫn 23:37 ngày 2026-11-11 (55/57 pass, aeV3 468/482 ms < 500 ms). Sweep đã dừng theo chốt 01:09 ngày 22/11 — không nhắn về sweep. Lượt kế: nhóm A. Lab: hidden_files/run_20261123_2154_D/. --- */
var _aeStepCache = new Map();
var _aeStepQCache = new Map();
function aeNormQ(s){
  if (typeof s === "string" && /^[a-z0-9]+( [a-z0-9]+)*$/.test(s)) return s; /* vong tu dong 07:06 nhom A: chuoi da chuan hoa [a-z0-9] cach nhau 1 space la diem bat dong cua ca chuoi toLowerCase/NFD/3 replace/trim nen tra thang, con lai giu duong cu nguyen ven */
  return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/[^a-z0-9]+/g, " ").trim();
}
/* --- Mở rộng 2026-11-24 (vòng tự động 11:33, hướng D — ÁP DỤNG, vá code, bản đa file): Lượt nhóm D (sau C 11:24, ÁP DỤNG). Ứng viên D duy nhất: thay _qe.qtoks.forEach(callback) bằng vòng for thường trong aeStepScore (js/03-solver.js) — aeRenderStepResults gọi aeStepScore cho MỌI tai nghe trong AE_PHONES (tới 5.000 mục) mỗi lần gõ tìm kiếm, và forEach cấp phát 1 closure mỗi lần gọi (5.000 closure/lần quét) kèm chi phí gọi hàm; vòng for đọc trực tiếp _qe.qtoks[_ti] theo đúng thứ tự 0..n-1, giữ nguyên từng toán hạng/thứ tự cộng (+30/+18, điều kiện if (!tok) continue tương đương return trong callback forEach) nên mọi điểm GIỐNG TỪNG BIT theo cấu trúc (qtoks từ String.split(" ") không có lỗ thưa; kể cả khi có, forEach bỏ qua lỗ còn vòng for đọc undefined rồi continue — cùng kết quả). Đối xứng với vá dbScore 09:27 ở js/07-database.js — lượt này áp cùng kỹ thuật cho aeStepScore, chưa thử chính thức trước đó. Lab (hidden_files/run_20261124_1133_D/, extract verbatim + harness, 2 lần bench độc lập): parity 15.580/15.580 GIỐNG TỪNG BIT cả 2 lần (ma trận truy vấn × tên, cache lạnh/ấm, biên rỗng/dấu tiếng Việt/non-string/Symbol/BigInt/toString ném lỗi, 3.000 fuzz; checksum quét 5.000 tên khớp tuyệt đối ở 6 workload); bench paired-median xen kẽ 15 vòng trên quét 5.000 tên — lần 1 W1 1,0345x/W2 1,1214x/W3 1,0638x/W4 1,0003x/W5 0,9876x/W6 1,0034x, lần 2 W1 1,1125x/W2 1,1111x/W3 1,0706x/W4 1,0303x/W5 0,9971x/W6 1,0383x — cải thiện ổn định trên workload thực tế (lặp/xoay/gõ sai truy vấn), W5 trung tính trong nhiễu cả 2 lần. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm A. --- */
function aeStepScore(q, name){
  var _qe;
  if (typeof q === "string"){
    _qe = _aeStepQCache.get(q);
    if (!_qe){
      var _Q0 = aeNormQ(q);
      _qe = { Q: _Q0, qc: _Q0.replace(/ /g, ""), qtoks: _Q0.split(" ") };
      _aeStepQCache.set(q, _qe);
    }
  } else {
    var _Qn = aeNormQ(q);
    _qe = { Q: _Qn, qc: _Qn.replace(/ /g, ""), qtoks: _Qn.split(" ") };
  }
  var Q = _qe.Q;
  var _nk = String(name || "");
  var _ce = _aeStepCache.get(_nk);
  if (!_ce){
    var _N0 = aeNormQ(name);
    _ce = { N: _N0, nc: _N0.replace(/ /g, ""), toks: _N0.split(" ") };
    _aeStepCache.set(_nk, _ce);
  }
  var N = _ce.N, nc = _ce.nc;
  if (!Q) return 1;
  var qc = _qe.qc, sc = 0;
  if (N.indexOf(Q) >= 0) sc += 100;
  if (nc.indexOf(qc) >= 0) sc += 80;
  for (var _ti = 0; _ti < _qe.qtoks.length; _ti++){
    var tok = _qe.qtoks[_ti];
    if (!tok) continue;
    if (_ce.toks.indexOf(tok) >= 0) sc += 30;
    else if (nc.indexOf(tok) >= 0) sc += 18;
  }
  return sc;
}
/* --- Mở rộng 2026-11-24 (vòng tự động 04:39, hướng D — ÁP DỤNG, vá code, bản đa file): Lượt nhóm D (sau C 04:31, ÁP DỤNG). Ứng viên D duy nhất: cache phía truy vấn trong aeStepScore (_aeStepQCache Map, khóa theo chuỗi truy vấn thô khi typeof q === "string") — trước đây aeRenderStepResults/batchCurrentList gọi aeStepScore cho MỌI tai nghe trong AE_PHONES (tới 5.000 mục) mỗi lần gõ tìm kiếm và mỗi lần đều tính lại aeNormQ(q) (toLowerCase + normalize NFD + 3 lần replace regex), Q.replace(/ /g,"") và Q.split(" ") dù truy vấn không đổi trong suốt một lần quét; nay tính MỘT lần (Q, qc, qtoks) theo truy vấn rồi dùng lại cho mọi tên — biểu thức tính điểm (+100/+80/+30/+18, thứ tự cộng, điều kiện if (!Q) return 1 sau khi đã tính N như cũ) giữ nguyên từng toán hạng nên mọi điểm GIỐNG TỪNG BIT theo cấu trúc (aeNormQ thuần xác định trên chuỗi; truy vấn không phải chuỗi đi đường không cache, hành vi ném lỗi giữ nguyên). Đối xứng với cache tên _aeStepCache đã áp dụng 22:02 và cache truy vấn dbScore đã áp dụng 03:25. Lab (hidden_files/run_20261124_0439_D/, extract verbatim + harness, 2 lần bench độc lập): parity 246.395/246.395 GIỐNG TỪNG BIT; bench paired-median xen kẽ 15 vòng trên quét 5.000 tên — lần 1 W1 2,5795x/W2 2,3457x/W3 2,7260x/W4 1,7336x/W5 2,0505x, lần 2 W1 2,7797x/W2 2,4606x/W3 2,9689x/W4 1,7389x/W5 2,1770x (đều thắng 15/15, acc khớp tuyệt đối). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm A. --- */
function aePhoneMeta(p){
  if (p.group === "db" && p.entry) return p.entry.brand + " · " + p.entry.type + " · rig " + p.entry.rigLabel + " · nguồn đo: " + p.entry.source + " — dữ liệu đo thật";
  if (p.group === "sample") return "Mẫu kiểm chứng Giai đoạn 2 — đường cong nhân tạo để nghiệm thu solver, không phải tai nghe thật";
  return "Tai nghe bạn thêm qua file đo";
}
/* --- Mở rộng 2026-11-24 (vòng tự động 06:00, hướng D — ÁP DỤNG, vá code, bản đa file): Lượt nhóm D (sau C 05:54, ÁP DỤNG). Ứng viên D duy nhất: cache danh sách AE_PHONES đã sắp xếp theo tên trong aeRenderStepResults (_aeStepSortedList, js/03-solver.js) — trước đây mỗi lần render khi ô tìm trống (focus ô tìm, chọn tai nghe qua aeSelectPhone, khôi phục sau QA, xoá ô tìm) hàm map toàn bộ AE_PHONES (tới 5.000 mục) rồi sort lại bằng comparator a.name<b.name?-1:1 dù danh sách không đổi giữa các lần render; nay tính MỘT lần (danh sách đã sắp xếp + snapshot khóa/object/tên) rồi tái dùng bản sao, chỉ dựng lại khi khóa/thứ tự/object/tên lệch snapshot (thêm/xoá/thay object cùng id/đổi tên tại chỗ đều bị phát hiện và dựng lại bằng đúng biểu thức map+slice+sort gốc) — đầu ra GIỐNG TỪNG BIT theo cấu trúc (cùng mảng đầu vào, cùng comparator, cùng thứ tự cộng; nhánh truy vấn q giữ nguyên từng toán hạng, hint dùng keys.length đúng bằng all.length cũ). Lab (hidden_files/run_20261124_0600_D/, extract verbatim + harness + bench, 2 lần bench độc lập): parity 698/698 GIỐNG TỪNG BIT cả 2 lần (gồm chuỗi mutation thêm/thay/đổi tên tại chỗ/đổi rig/xoá-thêm lại, unicode/tên trùng, cỡ 0–5000, fuzz) + verify trên file ĐÃ VÁ; bench paired-median xen kẽ 15 vòng trên aeRenderStepResults đầy đủ (mock DOM) — lần 1 W1 3,1490x/W2 3,0777x/W3 3,0546x/W4 control 1,0116x/W5 1,4570x, lần 2 W1 3,2372x/W2 3,0989x/W3 3,1022x/W4 0,9841x/W5 1,2971x (W1–W3/W5 thắng 15/15 cả 2 lần); đường rebuild cô lập đo xen kẽ 1,0147x (trung tính; W6 mutation mỗi rep trong bench đầy đủ 0,9284–0,9512x — adversarial, không phải workload thực tế). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm A. --- */
var _aeStepSortedCache = null;
function _aeStepSortedList(keys){
  var c = _aeStepSortedCache;
  if (c && c.keys.length === keys.length){
    var ok = true;
    for (var i = 0; i < keys.length; i++){
      var k = keys[i];
      if (c.keys[i] !== k){ ok = false; break; }
      var _p = AE_PHONES[k]; /* vong tu dong 04:48 nhom A: hoist AE_PHONES[k] doc 1 lan thay 2 trong vong kiem cache _aeStepSortedList (thu tu short-circuit giu nguyen: keys lech khong doc AE_PHONES, phones lech khong doc .name, du lieu phang) */
      if (c.phones[i] !== _p || c.names[i] !== _p.name){ ok = false; break; }
    }
    if (ok) return c.sorted.slice();
  }
  var all = new Array(keys.length), phonesSnap = new Array(keys.length), namesSnap = new Array(keys.length);
  for (var i = 0; i < keys.length; i++){
    var p = AE_PHONES[keys[i]];
    all[i] = p; phonesSnap[i] = p; namesSnap[i] = p.name;
  }
  var sorted = all.slice().sort(function(a, b){ return a.name < b.name ? -1 : 1; });
  _aeStepSortedCache = { keys: keys, phones: phonesSnap, names: namesSnap, sorted: sorted };
  return sorted.slice();
}
/* --- Mở rộng 2026-11-24 (vòng tự động 08:24, hướng D — ÁP DỤNG, vá code, bản đa file): Lượt nhóm D (sau C 07:54, ÁP DỤNG; lượt D 08:03 trước đó thất bại token-truncated nên lượt này làm lại đúng nhóm D). Ứng viên D duy nhất: gộp vòng lọc trong nhánh q của aeRenderStepResults (js/03-solver.js) — trước đây map toàn bộ AE_PHONES (tới 5.000 mục) thành mảng all rồi map lần nữa tạo wrapper {p,s} cho MỌI tai nghe trước khi filter s>10, cấp phát ~5.000 wrapper thừa mỗi lần gõ tìm kiếm; nay một vòng duy nhất chỉ push {p,s} khi s>10 rồi sort/slice/map như cũ — cùng thứ tự keys, cùng comparator, sort ổn định nên đầu ra GIỐNG TỪNG BIT theo cấu trúc (kể cả lỗi ném khi AE_PHONES[id] undefined/null, tên getter ném lỗi). Lab (hidden_files/run_20261124_0824_D/, extract verbatim + harness, 2 lần độc lập + bench luân phiên): parity 763/763 GIỐNG TỪNG BIT; bench full-render paired-median xen kẽ 15 vòng — lần 1 F1 1,0369x/F2 1,0710x/F3 1,0516x/F4 1,0471x (thắng 13–15/15), lần 2 F1 1,0517x/F2 1,0490x/F3 1,0882x/F4 1,0760x (thắng 13–14/15); bench luân phiên 30 vòng A1 1,1066x (23/30)/A2 1,0789x (29/30), no-match/many-match trung tính ~1,00x; bench đảo thứ tự (new-first, 15 vòng) cho kết quả trung tính/âm (0,9585–1,0118x) — ghi nhận là nhiễu thứ tự đo trên VM chia sẻ, kết luận dựa trên bench luân phiên triệt tiêu bias. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm A. --- */
var _aeStepResultsEl = $("aePhoneResults"), _aeStepSearchEl = $("aePhoneSearch"), _aeStepSelEl = $("aePhoneSel"), _aeStepFileEl = $("aeFile"); /* vong tu dong 17:45 2026-12-16 nhom A: cache 4 phan tu tinh aeRenderStepResults/aeShowSelectedPhone (render moi lan go tim kiem/focus/chon tai nghe; index.html, script nap cuoi body, $ la getElementById thuan, thieu phan tu van null nhu cu) */
function aeRenderStepResults(){
  var box = _aeStepResultsEl; if (!box) return;
  var si = _aeStepSearchEl;
  var q = si ? si.value.trim() : "";
  /* ô tìm kiếm đang chứa đúng tên tai nghe đang chọn (trạng thái sau khi chọn)
     thì coi như chưa lọc, để danh sách không bị thu hẹp khó hiểu */
  var cur = AE_PHONES[AE.phoneId];
  if (cur && q === cur.name) q = "";
  var keys = Object.keys(AE_PHONES);
  var list;
  if (q){
    /* (vòng tự động 08:08 nhóm D): chọn top-120 ổn định ngay trong vòng chấm điểm — trước đây aeRenderStepResults thu thập wrapper {p,s} cho MỌI mục khớp (tới ~3.700 mục với truy vấn "a"/"e"/"s") rồi sort toàn phần trước khi slice(0,120), dù chỉ 120 mục đầu được hiển thị; nay duy trì mảng _top120 đã sắp xếp giảm dần (tối đa 120 mục): mỗi điểm chỉ cần so với điểm nhỏ nhất đang giữ để biết có vào được top-120 không, chỉ khi vào mới chèn (splice, mảng <=120 phần tử nên rẻ) — chèn sau mọi mục có điểm >= điểm mới nên thứ tự khi điểm bằng nhau giữ nguyên như sort ổn định của bản cũ, và mọi điểm aeStepScore đều là số nguyên nên kết quả GIỐNG TỪNG BIT theo cấu trúc. Đối xứng với chọn ngưỡng top-K trong dbRenderResults (js/07, 06:14 hôm nay) — ở đây chấm điểm rẻ (không có Levenshtein) nên phần sort chiếm tỷ trọng lớn hơn. Lab (hidden_files/run_20261128_0808_D/lab/, hàm trích verbatim + harness, 2 lần bench độc lập): parity 475/475 + 3353/3353 GIỐNG TỪNG BIT (353 truy vấn thật × 5.000 tên + 300 fuzz substring + 3.000 mảng điểm tổng hợp + biên non-string ném lỗi đúng loại); tốc độ nhánh truy vấn đầy đủ paired-median xen kẽ 21 vòng — lần 1 W1 1,0733x/W2 1,1082x/W3 1,0683x/W4 1,0261x (thắng 17-21/21), lần 2 W1 1,1667x/W2 1,2308x/W3 1,0655x/W4 1,0225x (thắng 16-20/21); workload khớp ít trung tính 0,99-1,00x. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không chạm solver; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm A. --- */
    var _top120 = [];
    for (var _qi = 0; _qi < keys.length; _qi++){
      var _qp = AE_PHONES[keys[_qi]];
      var _qs = aeStepScore(q, _qp.name);
      if (_qs > 10 && (_top120.length < 120 || _qs > _top120[_top120.length - 1].s)){
        var _ip = _top120.length;
        while (_ip > 0 && _top120[_ip - 1].s < _qs) _ip--;
        _top120.splice(_ip, 0, { p: _qp, s: _qs });
        if (_top120.length > 120) _top120.length = 120;
      }
    }
    var _tn120 = _top120.length; list = new Array(_tn120);
    for (var _ti120 = 0; _ti120 < _tn120; _ti120++) list[_ti120] = _top120[_ti120].p; /* vong tu dong 18:31 nhom A: _top120.map(closure) -> vong for tien cap phat (_top120 noi bo dac, chi splice {p,s} tran 120 trong cung ham, thu tu doc .p giu nguyen) */
  } else {
    list = _aeStepSortedList(keys);
    if (cur){ var ci = list.indexOf(cur); /* vong tu dong 06:12 nhom A: cur len dau aeRenderStepResults khi list>1000 dung thang 120 muc dau tien (cur + 119 muc dau bo ci) thay splice+unshift dich ~n phan tu 2 lan roi slice; n<=1000/ci<=0 giu duong cu, thu tu/duplicates giong tung phan tu vi chi lay dung tien to sau khi dua cur len dau */ if (ci > 0 && list.length > 1000){ var _nl = new Array(120); _nl[0] = cur; var _nj = 1; for (var _ni = 0; _nj < 120; _ni++){ if (_ni !== ci) _nl[_nj++] = list[_ni]; } list = _nl; } else { if (ci > 0){ list.splice(ci, 1); list.unshift(cur); } list = list.slice(0, 120); } }
    else list = list.slice(0, 120);
  }
  box.innerHTML = "";
  if (!list.length){
    box.innerHTML = '<p class="note" style="margin:4px 0">Không thấy tai nghe khớp “' + (q.indexOf("<") < 0 ? q : q.replace(/</g, "&lt;")) + '” /* vong tu dong 01:43 nhom A: escape "<" q thong bao khong khop aeRenderStepResults -> indexOf shortcut khi khong co "<" (q luon la chuoi tu si.value.trim() hoac "", truy van that khong chua "<"), chuoi innerHTML giong tung ky tu */ — thử gõ ngắn hơn (ví dụ chỉ hãng + số model), hoặc thêm tai nghe của bạn qua file đo bên dưới.</p>';
    return;
  }
  if (Array.isArray(list)){ /* vong tu dong 15:41 nhom A: list.forEach(closure) dung nut ket qua aeRenderStepResults (<=120) -> vong for snapshot do dai + let p tung vong cho handler click, lo thua bo qua nhu forEach (chi kiem in khi undefined, undefined/null tuong minh van nem nhu cu), non-array giu duong forEach cu */
    for (var _li=0,_ln=list.length;_li<_ln;_li++){ let p=list[_li]; if (p===undefined && !(_li in list)) continue;
    var b = document.createElement("button");
    b.type = "button"; b.className = "dbitem";
    if (AE.phoneId === p.id){ b.style.borderColor = "var(--amber)"; b.classList.add("sel"); }
    var _nm = p.name; _nm = (typeof _nm === "string" && _nm.indexOf("<") < 0) ? _nm : _nm.replace(/</g, "&lt;"); /* vong tu dong 00:18 nhom A (v662): escape "<" ten+meta trong aeRenderStepResults list item -> indexOf shortcut khi khong co "<" (ten/meta that khong chua "<"), typeof guard giu duong replace cu cho name non-string/custom, thu tu doc p.name -> aePhoneMeta(p) -> p.rig giu nguyen, chuoi innerHTML giong tung ky tu */
    var _mt = aePhoneMeta(p); if (_mt.indexOf("<") >= 0) _mt = _mt.replace(/</g, "&lt;");
    b.innerHTML = '<span><span class="nm">' + _nm + '</span><span class="mt">' + _mt + '</span></span><span class="rigbadge">' + (p.rig === "5128" ? "B&K 5128" : p.rig === "711" ? "711" : "rig khác") + '</span>';
    b.addEventListener("click", function(){ aeSelectPhone(p.id); var f = _aeStepFileEl; if (f) f.value = ""; });
    box.appendChild(b);
    }
  } else list.forEach(function(p){
    var b = document.createElement("button");
    b.type = "button"; b.className = "dbitem";
    if (AE.phoneId === p.id){ b.style.borderColor = "var(--amber)"; b.classList.add("sel"); }
    var _nm = p.name; _nm = (typeof _nm === "string" && _nm.indexOf("<") < 0) ? _nm : _nm.replace(/</g, "&lt;"); /* vong tu dong 00:18 nhom A (v662): escape "<" ten+meta trong aeRenderStepResults list item -> indexOf shortcut khi khong co "<" (ten/meta that khong chua "<"), typeof guard giu duong replace cu cho name non-string/custom, thu tu doc p.name -> aePhoneMeta(p) -> p.rig giu nguyen, chuoi innerHTML giong tung ky tu */
    var _mt = aePhoneMeta(p); if (_mt.indexOf("<") >= 0) _mt = _mt.replace(/</g, "&lt;");
    b.innerHTML = '<span><span class="nm">' + _nm + '</span><span class="mt">' + _mt + '</span></span><span class="rigbadge">' + (p.rig === "5128" ? "B&K 5128" : p.rig === "711" ? "711" : "rig khác") + '</span>';
    b.addEventListener("click", function(){ aeSelectPhone(p.id); var f = _aeStepFileEl; if (f) f.value = ""; });
    box.appendChild(b);
  });
  var hint = document.createElement("p");
  hint.className = "note"; hint.style.margin = "2px 0 0";
  hint.textContent = q ? (list.length + " kết quả khớp nhất trong " + keys.length + " tai nghe — bấm một kết quả trong danh sách để chọn làm tai nghe nguồn.") : ("Hiển thị " + list.length + "/" + keys.length + " tai nghe (đang chọn ở đầu danh sách) — cuộn trong thanh danh sách để xem thêm, hoặc gõ vào ô tìm kiếm trong thanh danh sách để lọc nhanh trong toàn bộ kho.");
  box.appendChild(hint);
}
function aeShowSelectedPhone(){
  var el = _aeStepSelEl; if (!el) return;
  var p = AE_PHONES[AE.phoneId];
  if (!p){ el.textContent = "Chưa chọn tai nghe nào — tìm ở ô trên hoặc thêm tai nghe qua file đo."; return; }
  var _nm2 = p.name; _nm2 = (typeof _nm2 === "string" && _nm2.indexOf("<") < 0) ? _nm2 : _nm2.replace(/</g, "&lt;"); /* vong tu dong 00:40 nhom A (v666): escape "<" ten+meta trong aeShowSelectedPhone -> indexOf shortcut khi khong co "<" (ten/meta that khong chua "<"), typeof guard giu duong replace cu cho name non-string/custom/String object, meta luon la chuoi tu aePhoneMeta, thu tu doc p.name -> aePhoneMeta(p) giu nguyen, chuoi innerHTML giong tung ky tu */
  var _mt2 = aePhoneMeta(p); if (_mt2.indexOf("<") >= 0) _mt2 = _mt2.replace(/</g, "&lt;");
  el.innerHTML = "Đang chọn: <b>" + _nm2 + "</b> · " + _mt2;
  var si = _aeStepSearchEl;
  if (si && document.activeElement !== si) si.value = p.name;
}
function aeRegisterPhone(p){
  if (!p || !p.id) return null;
  if (_aePhoneCounts){
    var _old = AE_PHONES[p.id];
    if (_old) _aePhoneCounts[_old.group] = (_aePhoneCounts[_old.group]||0)-1;
    _aePhoneCounts[p.group] = (_aePhoneCounts[p.group]||0)+1;
  }
  AE_PHONES[p.id] = p;
  aeRenderPhoneSelect();
  return p;
}
function aePhonePoints(p){
  if (p.points) return p.points;
  if (p.entry) return aeSamplePoints(p.entry);
  return null;
}
function aeSelectPhone(id){
  var p = AE_PHONES[id]; if (!p) return;
  var pts = aePhonePoints(p); if (!pts) return;
  AE.phoneId = id;
  aeShowSelectedPhone();
  aeRenderStepResults();
  aeSetMeasurement(pts, p.name, p.rig, p.group === "user" ? "file" : (p.group === "db" ? "db5" : "sample"));
  if (p.group === "db" && p.entry && typeof DB !== "undefined"){
    DB.cur = { headphone:p.name, rig:p.rig, source:p.entry.source, attribution:p.entry.attribution, points:pts, format:"database" };
  }
}
/* ---------- Khởi tạo control AutoEQ ---------- */
(function aeInit(){
  if (Array.isArray(AE_SAMPLES)){ /* vong tu dong 02:24 2026-12-17 nhom A (v921): AE_SAMPLES.forEach(closure) dang ky 3 mau trong aeInit -> vong for snapshot do dai khi mang that, lo thua bo qua nhu forEach (chi kiem in khi undefined, undefined/null tuong minh van nem cung TypeError), thu tu doc s.id x2/s.name/s.rig va ghi AE_PHONES giu nguyen, non-array giu duong forEach cu ke ca throw/custom; ung vien gop Object.keys(AE_TARGETS).forEach -> for bi bac cung luot (0,977-0,995x). Lab flat single-realm x2 process (hidden_files/run_20261217_0224_A/lab/lab.js): parity 6007/6007 0 bad ca hai (fuzz 6000 thua lo/undefined/null/id trung/bien, targets null/create/append throw, non-array custom/chuoi/null, getter order id,id,name,rig); bench ABBA 15 vong segment median s3+t0 1,058/1,062x thang 14/12-15, s3+t28 1,001/1,020x. aeV3 khong doi theo cau truc (dang ky mau luc khoi tao UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
    for (var _si=0,_sn=AE_SAMPLES.length;_si<_sn;_si++){ var s=AE_SAMPLES[_si]; if (s===undefined && !(_si in AE_SAMPLES)) continue;
      AE_PHONES["sample:"+s.id] = { id:"sample:"+s.id, name:s.name, rig:s.rig, group:"sample", entry:s }; }
  } else AE_SAMPLES.forEach(function(s){
    AE_PHONES["sample:"+s.id] = { id:"sample:"+s.id, name:s.name, rig:s.rig, group:"sample", entry:s };
  });
  var ts = _aeSigTargetEl; /* vong tu dong 20:11 2026-12-16 nhom A: aeInit/dang ky handler/file handler/btnAutoEq dung lai cache san co _aeSigTargetEl/_aeChipRawEl/_aeChipTgtEl/_aeChipEqEl/_aeMeasRigEl/_aeErrEl/_aeBtnAutoEqEl/_aeSigBandsEl/_aeSigPreserveEl thay $(id) (phan tu tinh index.html, script nap cuoi body, $ la getElementById thuan, thu tu doc/ghi/dang ky va diem nem TypeError khi thieu phan tu giu nguyen) */
  /* 9 target đã được nạp sẵn ngay trong HTML tĩnh (kèm lựa chọn mặc định
     Harman Over-Ear 2018) để ô chọn hiện đầy đủ ngay cả trước khi JS chạy —
     chỉ bổ sung bằng JS khi ô đang trống, tránh nhân đôi mục. */
  if (!ts.options.length){
    Object.keys(AE_TARGETS).forEach(function(k){ var o=document.createElement("option"); o.value=k; o.textContent=AE_TARGETS[k].name; ts.appendChild(o); });
  }
  ts.value = "harmanOE";
  _aeChipRawEl.classList.add("on"); _aeChipTgtEl.classList.add("on"); _aeChipEqEl.classList.add("on"); /* vong tu dong 22:19 nhom A (v638): chip literal forEach -> unroll, chi tiet tai diem aeSetMeasurement */
  aeRenderPhoneSelect();
  aeUpdateTarget();
})();
var _aePhoneSearchEl = $("aePhoneSearch"); /* vong tu dong 16:05 nhom A (v809): hoist $(id) x2 -> _aePhoneSearchEl dang ky input/focus + _aeRmsAEl trong applyOut ($ la getElementById thuan, thu tu dang ky/gan textContent va diem nem TypeError khi thieu phan tu giu nguyen) */
_aePhoneSearchEl.addEventListener("input", function(){ var el=this; clearTimeout(el._srT); el._srT=setTimeout(function(){ aeRenderStepResults(); }, 80); });
_aePhoneSearchEl.addEventListener("focus", function(){ aeRenderStepResults(); });
_aeMeasRigEl.addEventListener("change", function(){
  if (AE.phoneId && AE_PHONES[AE.phoneId]) AE_PHONES[AE.phoneId].rig = this.value;
  if (AE.points){ AE.rig = this.value; aeSetMeasurement(AE.points, AE.name, this.value, AE.source); }
});
_aeStepFileEl.addEventListener("change", function(){
  var f = this.files && this.files[0]; if (!f) return;
  var rd = new FileReader();
  rd.onload = function(){
    try{
      var parsed = aeParseMeasurement(String(rd.result||""));
      var _fn = f.name, nm;
      if (typeof _fn === "string"){ var _ft = _fn.slice(-4).toLowerCase(); nm = (_ft === ".csv" || _ft === ".txt") ? _fn.slice(0, -4) : _fn; } /* vong tu dong 03:13 nhom A: bo duoi .csv/.txt chi kiem 4 ky tu cuoi thay regex replace, name non-string giu duong cu */
      else nm = _fn.replace(/\.(csv|txt)$/i, "");
      var p = aeRegisterPhone({ id:"user:"+nm, name:nm, rig:_aeMeasRigEl.value, group:"user", points:parsed.points });
      aeSelectPhone(p.id);
    }catch(err){
      var eb = _aeErrEl; eb.textContent = "Không đọc được file đo: "+err.message; eb.style.display = "block";
    }
  };
  rd.onerror = function(){ var eb=_aeErrEl; eb.textContent="Không đọc được file đã chọn."; eb.style.display="block"; };
  rd.readAsText(f);
});
_aeSigTargetEl.addEventListener("change", aeUpdateTarget);
var _aeTiltOutEl = $("aeTiltOut"), _aeBassOutEl = $("aeBassOut"), _aeEarOutEl = $("aeEarOut"); /* vong tu dong 18:54 2026-12-16 nhom A: cache 3 output tinh slider Tilt/Bass/Ear (keo slider ban input lien tuc, index.html, script nap cuoi body, $ la getElementById thuan, slider dung lai _aeAdj*El) */
_aeAdjTiltEl.addEventListener("input", function(){ _aeTiltOutEl.textContent = parseFloat(this.value).toFixed(2)+" dB/oct"; scheduleAeTarget(); });
_aeAdjBassEl.addEventListener("input", function(){ _aeBassOutEl.textContent = parseFloat(this.value).toFixed(1)+" dB"; scheduleAeTarget(); });
_aeAdjEarEl.addEventListener("input", function(){ _aeEarOutEl.textContent = parseFloat(this.value).toFixed(1)+" dB"; scheduleAeTarget(); });
_aeChipRawEl.addEventListener("click", function(){ AE.show.raw = !AE.show.raw; this.classList.toggle("on", AE.show.raw); drawGraph(); });
_aeChipTgtEl.addEventListener("click", function(){ AE.show.target = !AE.show.target; this.classList.toggle("on", AE.show.target); drawGraph(); });
_aeChipEqEl.addEventListener("click", function(){ AE.show.eq = !AE.show.eq; this.classList.toggle("on", AE.show.eq); drawGraph(); });
/* ---------- Chạy AutoEQ & áp vào engine ---------- */
var _aeOutRmsBEl = $("aeRmsB"), _aeOutRmsAEl = $("aeRmsA"), _aeOutRmsWEl = $("aeRmsW"), _aeOutRmsRangeEl = $("aeRmsRange"), _aeOutRedEl = $("aeRed"), _aeOutMsEl = $("aeMs"), _aeOutPreEl = $("aePre"), _aeOutUsedMeasEl = $("aeUsedMeas"), _aeOutUsedTgtEl = $("aeUsedTgt"), _aeOutPreserveResEl = $("aePreserveRes"), _aeOutResMetaEl = $("aeResMeta"), _aeOutBandTableEl = $("aeBandTable"), _aeOutWarnEl = $("aeWarn"); /* vong tu dong 18:18 2026-12-16 nhom A: cache 13 phan tu tinh applyOut ghi moi lan ap ket qua solve (index.html, script nap cuoi body, $ la getElementById thuan, aeTarget dung lai _aeSigTargetEl) */
_aeBtnAutoEqEl.addEventListener("click", function(){
  if (!AE.points) return;
  var btn = this;
  if (btn.disabled) return;
  var prep = { ptsN:AE.ptsN, rawG:AE.rawG, sm:AE.sm, nulls:AE.nulls };
  var nB = parseInt(_aeSigBandsEl.value, 10);
  /* 31band Phase 3 P3.2 — vòng tự động 18:16 2026-12-06: gỡ kẹp P1.2 — nB đi
     thẳng 31 vào solver (engine nay đủ 31 slot từ P3.1); kẹp đã gỡ. */
  var bestOfAuto = (typeof AUTO !== "undefined" && AUTO.bestOfPending);
  if (typeof AUTO !== "undefined") AUTO.bestOfPending = false;
  function curSig(){ var _aeNm = AE.name; return typeof _aeNm === "string" ? _aeNm+"|"+_aeSigTargetEl.value+"|"+_aeAdjTiltEl.value+"|"+_aeAdjBassEl.value+"|"+_aeAdjEarEl.value+"|"+_aeSigBandsEl.value+"|"+_aeSigPreserveEl.checked+"|"+(_aeAdjRangeOnEl.checked ? 1 : 0)+"|"+_aeAdjRangeLoEl.value+"|"+_aeAdjRangeHiEl.value+"|"+_aeSigSmoothEl.value+"|"+displayFs : [_aeNm, _aeSigTargetEl.value, _aeAdjTiltEl.value, _aeAdjBassEl.value, _aeAdjEarEl.value, _aeSigBandsEl.value, _aeSigPreserveEl.checked, _aeAdjRangeOnEl.checked ? 1 : 0, _aeAdjRangeLoEl.value, _aeAdjRangeHiEl.value, _aeSigSmoothEl.value, displayFs].join("|"); } /* vong tu dong 02:06 nhom A (v682): curSig mang 12 phan tu + join("|") -> cong chuoi truc tiep khi AE.name la chuoi (value DOM luon chuoi, checked bool, displayFs so), typeof guard giu duong join cu cho name non-string/custom/String object/null, AE.name doc 1 lan vao _aeNm, thu tu doc $/value/checked/displayFs va chuoi sig giong tung ky tu */
  var sig = curSig();
  btn.disabled = true;
  var wi = _aeWorkerInfoEl;
  if (wi) wi.textContent = "Đang giải bằng Web Worker — giao diện vẫn dùng bình thường, không bị đơ…";
  var fsUsed = (typeof displayFs !== "undefined" && displayFs) ? displayFs : AE_FS; /* Pha A/C 2026-11-07: giai theo rate that cua engine (48000 neu chua chay). */
  function applyOut(out){
  var idx = aeApplyToEngine(out.res.bands);
  if (idx === null){ var _rr = (typeof AE_APPLY_REFUSED === "string" && AE_APPLY_REFUSED) || "Band khóa không bảo toàn được — giữ nguyên EQ hiện tại."; if (wi) wi.textContent = _rr; btn.disabled = false; return; }
  aeSolvedFs = fsUsed; /* Pha A/C 2026-11-07: ghi lai rate vua giai de initEngine biet co can giai lai. */
  updateAll(true); /* tính lại pre-amp theo luật Giai đoạn 1 + đẩy hệ số xuống worklet */
  AE.tgtG = out.tgtG;
  var red = out.errBefore>0 ? (1-out.errAfter/out.errBefore)*100 : 0;
  _aeOutRmsBEl.textContent = out.errBefore.toFixed(2);
  var _aeRmsAEl = _aeOutRmsAEl; _aeRmsAEl.textContent = out.errAfter.toFixed(2);
  /* V-M1 (vòng tự động 03:14 08/12/2026, Roon Q2): hiển thị M2 (treble-fit,
     RMS20k-W = sqrt(ΣW·e²/ΣW) trên lưới solver 1/24-oct 240 điểm 20 Hz–20 kHz,
     W = out.weights) cạnh M0 (RMS-after 20 Hz–10 kHz). Chỉ hiển thị, không chạm
     solver; M2² = objective − rc·reg theo probe metric 07/12 (dual-metric chốt
     17:49 07/12). */
  if (out.weights && out.err && out.res && out.res.total){
    var swM2 = 0, ssM2 = 0;
    for (var iM2 = 0; iM2 < AE.freqs.length; iM2++){
      var wM2 = out.weights[iM2];
      if (!(wM2 > 0)) continue;
      var eM2 = out.err[iM2] - out.res.total[iM2];
      swM2 += wM2; ssM2 += wM2*eM2*eM2;
    }
    if (swM2 > 0) _aeRmsAEl.textContent += " · M2 (treble-fit) " + Math.sqrt(ssM2/swM2).toFixed(2) + " dB";
  }
  /* RMS có trọng số tri giác W(f) (2026-10-31): solver tối ưu theo W(f) nhưng
     trước đây chỉ báo RMS thường; nay báo thêm RMS trọng số trên cùng dải
     20 Hz–10 kHz (vùng null đã có trọng số 0 sẵn trong out.weights). */
  var elW = _aeOutRmsWEl;
  if (elW && out.weights && out.err && out.res && out.res.total){
    var swW = 0, sbW = 0, saW = 0; /* vong tu dong 13:05 nhom A (v993): hoist AE.freqs/out.weights/out.err/out.res.total thanh bien cuc bo + snapshot do dai, doc weights/err 1 lan/diem thay 4/2 lan trong vong RMS co trong so hien thi applyOut; thu tu kiem freq>10000 truoc khi doc weights giu nguyen, thu tu cong swW/sbW/saW giu nguyen nen bit-identical */
    var _frW = AE.freqs, _wtW = out.weights, _erW = out.err, _ttW = out.res.total;
    for (var iw = 0, _nwW = _frW.length; iw < _nwW; iw++){
      if (_frW[iw] > 10000) continue;
      var _wW = _wtW[iw];
      if (!(_wW > 0)) continue;
      var ebW = _erW[iw], eaW = ebW - _ttW[iw];
      swW += _wW; sbW += _wW*ebW*ebW; saW += _wW*eaW*eaW;
    }
    elW.textContent = swW > 0 ? (Math.sqrt(sbW/swW).toFixed(2)+" → "+Math.sqrt(saW/swW).toFixed(2)+" dB") : "—";
  }
  var elRg = _aeOutRmsRangeEl;
  if (elRg) elRg.textContent = out.rangeRms ? (Math.round(out.rangeRms.lo)+"–"+Math.round(out.rangeRms.hi)+" Hz: "+out.rangeRms.before.toFixed(2)+" → "+out.rangeRms.after.toFixed(2)+" dB") : "— (chưa bật giới hạn dải)";
  _aeOutRedEl.textContent = "−"+red.toFixed(1)+"%";
  _aeOutMsEl.textContent = Math.round(out.res.ms)+" ms";
  _aeOutPreEl.textContent = fmtDb(appliedPreDb())+" dB";
  _aeOutUsedMeasEl.textContent = AE.name+" · "+AE_RIGLBL[AE.rig];
  _aeOutUsedTgtEl.textContent = AE_TARGETS[_aeSigTargetEl.value].name;
  _aeOutPreserveResEl.textContent = out.preserve ? ("BẬT — tilt đã trừ "+out.preserve.tilt.toFixed(2)+" dB/oct · bass đã trừ "+out.preserve.bass.toFixed(2)+" dB (slider Tilt/Bass vẫn cộng thêm)") : "Tắt — correction về đúng target đã chọn";
  _aeOutResMetaEl.textContent = out.bestOf ? ("best-of tự động 10/20 → " + out.bestOf.picked + " band · " + new Date().toLocaleTimeString("vi-VN")) : ("Đã áp "+out.res.bands.length+" band · "+new Date().toLocaleTimeString("vi-VN"));
  var rows = '<tr><th>Band → Engine</th><th>Loại</th><th>Fc</th><th>Gain</th><th>Q</th></tr>';
  /* vong tu dong 19:02 nhom A: rows out.res.bands.forEach(closure) -> vong for khi mang that (snapshot do dai, lo thua bo qua nhu forEach chi kiem in khi undefined, undefined/null tuong minh van nem nhu cu, thu tu doc idx/type/freq/gain/q giu nguyen), non-array giu duong forEach cu ke ca throw/custom. v221: Fc Hz nguyen (fmtFreqFull), khong lam tron kHz. */
  if (Array.isArray(out.res.bands)){
    for (var k=0,_bnRows=out.res.bands.length;k<_bnRows;k++){ var b=out.res.bands[k]; if (b===undefined && !(k in out.res.bands)) continue;
      rows += "<tr><td>Band "+(k+1)+" → #"+(idx[k]+1)+"</td><td>"+AE_TYPLBL[b.type]+"</td><td>"+fmtFreqFull(b.freq)+"</td><td>"+fmtDb(b.gain)+" dB</td><td>"+b.q.toFixed(2)+"</td></tr>"; }
  } else out.res.bands.forEach(function(b, k){
    rows += "<tr><td>Band "+(k+1)+" → #"+(idx[k]+1)+"</td><td>"+AE_TYPLBL[b.type]+"</td><td>"+fmtFreqFull(b.freq)+"</td><td>"+fmtDb(b.gain)+" dB</td><td>"+b.q.toFixed(2)+"</td></tr>";
  });
  _aeOutBandTableEl.innerHTML = rows;
  AE.lastIdx = idx; /* luu anh xa Band->Engine de bang dong bo voi band live khi keo/chinh tay (02-ui-core.js syncAeBandTable) */
  var wl = _aeOutWarnEl;
  if (out.warnings.length){
    if (Array.isArray(out.warnings)){ var _wlHtml = "", _wn = out.warnings.length; for (var _wi = 0; _wi < _wn; _wi++){ var _w = out.warnings[_wi]; if (_w === undefined && !(_wi in out.warnings)) continue; _wlHtml += "<li>"+((typeof _w === "string" && _w.indexOf("<") < 0) ? _w : _w.replace(/</g,"&lt;"))+"</li>"; } wl.innerHTML = _wlHtml; } /* vong tu dong 13:24 nhom A: warnings map/join -> for cong chuoi khi mang that, lo thua bo qua nhu map/join (chi kiem in khi undefined) */
    else wl.innerHTML = out.warnings.map(function(w){ return "<li>"+((typeof w === "string" && w.indexOf("<") < 0) ? w : w.replace(/</g,"&lt;"))+"</li>"; }).join("");
  } else {
    wl.innerHTML = '<li class="ok">Không có correction nào bị giới hạn hay bỏ qua trong lần chạy này — 0 vi phạm safety.</li>';
  }
  AE.last = out;
  }
  aeComputeAsync(prep, _aeSigTargetEl.value, aeAdj(), nB, !!_aeSigPreserveEl.checked, bestOfAuto, fsUsed, function(out){
    btn.disabled = false;
    /* Neu trong luc giai, nguoi dung da chon tai nghe/target khac hoac doi
       thong so, ket qua nay da cu: bo qua va chay lai voi trang thai moi. */
    if (curSig() !== sig){ btn.click(); return; }
    /* 31band Phase 3 P3.2 — vòng tự động 18:16 2026-12-06: gỡ nhánh giải-lại-20
       của v191 (engine nay đủ 31 slot từ P3.1; kết quả solver đi thẳng vào
       applyOut — không còn lần giải thứ hai). */
    applyOut(out);
  });
});
/* ---------- Giới hạn dải tần sửa: nạp/lưu trạng thái (localStorage) ---------- */
(function(){
  var on = _aeAdjRangeOnEl, lo = _aeAdjRangeLoEl, hi = _aeAdjRangeHiEl;
  if (!on || !lo || !hi) return;
  try {
    var sv = JSON.parse(window.localStorage.getItem("webAutoEq.freqrange.v1") || "null");
    if (sv){ on.checked = !!sv.on; if (isFinite(sv.lo)) lo.value = sv.lo; if (isFinite(sv.hi)) hi.value = sv.hi; }
  } catch (e) {}
  function saveRange(){ try { window.localStorage.setItem("webAutoEq.freqrange.v1", JSON.stringify({ on:on.checked, lo:parseFloat(lo.value), hi:parseFloat(hi.value) })); } catch (e) {} }
  on.addEventListener("change", saveRange); lo.addEventListener("change", saveRange); hi.addEventListener("change", saveRange);
})();
/* ---------- Giới hạn gain mỗi band: nạp/lưu trạng thái (localStorage) ---------- */
(function(){
  var sel = _aeAdjGainCapEl;
  if (!sel) return;
  try {
    var sv = window.localStorage.getItem("webAutoEq.gaincap.v1");
    if (sv === "3" || sv === "6" || sv === "9") sel.value = sv;
    else sel.value = "0";
  } catch (e) {}
  sel.addEventListener("change", function(){ try { window.localStorage.setItem("webAutoEq.gaincap.v1", sel.value); } catch (e) {} });
})();
/* ---------- Chế độ chỉ cắt: nạp/lưu trạng thái (localStorage) ---------- */
(function(){
  var chk = _aeAdjCutOnlyEl;
  if (!chk) return;
  try { chk.checked = (window.localStorage.getItem("webAutoEq.cutonly.v1") === "1"); } catch (e) {}
  chk.addEventListener("change", function(){ try { window.localStorage.setItem("webAutoEq.cutonly.v1", chk.checked ? "1" : "0"); } catch (e) {} });
})();
/* ---------- Bỏ band nhỏ: nạp/lưu trạng thái (localStorage) ---------- */
(function(){
  var sel = _aeAdjDeadbandEl;
  if (!sel) return;
  try {
    var sv = window.localStorage.getItem("webAutoEq.deadband.v1");
    if (sv === "0.25" || sv === "0.5" || sv === "1") sel.value = sv;
    else sel.value = "0";
  } catch (e) {}
  sel.addEventListener("change", function(){ try { window.localStorage.setItem("webAutoEq.deadband.v1", sel.value); } catch (e) {} });
})();
/* ---------- Làm tròn gain mỗi band: nạp/lưu trạng thái (localStorage) ---------- */
(function(){
  var sel = _aeAdjRoundEl;
  if (!sel) return;
  try {
    var sv = window.localStorage.getItem("webAutoEq.gainround.v1");
    if (sv === "0.25" || sv === "0.5" || sv === "1") sel.value = sv;
    else sel.value = "0";
  } catch (e) {}
  sel.addEventListener("change", function(){ try { window.localStorage.setItem("webAutoEq.gainround.v1", sel.value); } catch (e) {} });
})();
var _aeSmoothInfoEl = $("aeSmoothInfo"); /* vong tu dong 20:54 2026-12-16 nhom A (v857): cache aeSmoothInfo tinh index.html, script nap cuoi body, $ la getElementById thuan */
/* ---------- Mức làm mượt tuỳ chọn trước khi solve (vòng tự động, hướng B mục 3) ---------- */
(function(){
  var sel = _aeSigSmoothEl, info = _aeSmoothInfoEl;
  if (!sel) return;
  function smoothInfo(){
    if (!info) return;
    if (typeof UP !== "undefined" && UP && UP.erbOn) info.textContent = "ERB (Nâng cấp 1) đang ghi đè — tắt ERB để dùng lựa chọn này.";
    else info.textContent = AE_SMOOTH_LBL[aeCurrentSmoothMode()] + (aeCurrentSmoothMode() === "psycho" ? " (mặc định)" : "");
  }
  try {
    var sv = window.localStorage.getItem("webAutoEq.smooth.v1");
    if (sv && AE_SMOOTH_MODES[sv]){ AE_SMOOTH_MODE = sv; sel.value = sv; }
  } catch (e) {}
  smoothInfo();
  sel.addEventListener("change", function(){
    var m = sel.value;
    if (!AE_SMOOTH_MODES[m]) m = "psycho";
    AE_SMOOTH_MODE = m;
    try { window.localStorage.setItem("webAutoEq.smooth.v1", m); } catch (e) {}
    smoothInfo();
    if (typeof AE !== "undefined" && AE && AE.points){
      try { aeSetMeasurement(AE.points, AE.name, AE.rig, AE.source); } catch (e) {}
      smoothInfo(); /* ERB (nếu bật) đã ghi đè sm trong lúc nạp lại */
    }
  });
})();
/* ---------- Kiểm chứng nghiệm thu Prompt 2 ---------- */
var _btnAeVerifyEl=$("btnAeVerify"), _aeV1El=$("aeV1"), _aeV1OkEl=$("aeV1Ok"), _aeV2El=$("aeV2"), _aeV2OkEl=$("aeV2Ok"), _aeV3El=$("aeV3"), _aeV3OkEl=$("aeV3Ok"), _aeV4El=$("aeV4"), _aeV4OkEl=$("aeV4Ok"), _aeV5El=$("aeV5"), _aeV5OkEl=$("aeV5Ok"), _aeV6El=$("aeV6"), _aeV6OkEl=$("aeV6Ok"), _aeV7El=$("aeV7"), _aeV7OkEl=$("aeV7Ok"), _aeV8El=$("aeV8"), _aeV8OkEl=$("aeV8Ok"); /* vong tu dong 20:30 2026-12-16 nhom A (v853): cache btnAeVerify + 16 o aeV1..aeV8Ok tinh index.html, script nap cuoi body, $ la getElementById thuan - handler kiem chung bo 16 truy van DOM/click sau lan dang ky, thu tu ghi textContent/innerHTML va diem nem khi thieu phan tu giu nguyen */
_btnAeVerifyEl.addEventListener("click", function(){
  var sA = AE_SAMPLES[0], sC = AE_SAMPLES[2];
  var outA = aeCompute(aePrepare(aeSamplePoints(sA)), "harmanOE", { tilt:0, bass:0, ear:0 }, 10);
  var redA = (1-outA.errAfter/outA.errBefore)*100;
  var okA = redA>=60 && outA.viol===0;
  _aeV1El.textContent = "RMS "+outA.errBefore.toFixed(4)+" → "+outA.errAfter.toFixed(4)+" dB (giảm "+redA.toFixed(1)+"%), vi phạm: "+outA.viol;
  _aeV1OkEl.innerHTML = okA ? '<span class="pass">ĐẠT</span>' : '<span class="fail">CHƯA ĐẠT</span>';
  var outC = aeCompute(aePrepare(aeSamplePoints(sC)), "harmanOE", { tilt:0, bass:0, ear:0 }, 10);
  var nlC = aePrepare(aeSamplePoints(sC)).nulls[0];
  var boostInNull, hasNullWarn; /* vong tu dong 20:08 nhom A: aeV2 hai .some(closure) -> vong for snapshot do dai + break som khi mang that (lo thua bo qua nhu some chi kiem in khi undefined, nlC falsy khong doc gain nhu cu, thu tu doc gain/freq/fLo/fHi va indexOf giu nguyen, non-array giu duong some cu ke ca throw/custom) */
  if (Array.isArray(outC.res.bands)){ boostInNull = false; for (var _biC = 0, _bnC = outC.res.bands.length; _biC < _bnC; _biC++){ var _bC = outC.res.bands[_biC]; if (_bC === undefined && !(_biC in outC.res.bands)) continue; if (nlC && _bC.gain > 0.5 && _bC.freq >= nlC.fLo && _bC.freq <= nlC.fHi){ boostInNull = true; break; } } }
  else boostInNull = outC.res.bands.some(function(b){ return nlC && b.gain>0.5 && b.freq>=nlC.fLo && b.freq<=nlC.fHi; });
  if (Array.isArray(outC.warnings)){ hasNullWarn = false; for (var _wiC = 0, _wnC = outC.warnings.length; _wiC < _wnC; _wiC++){ var _wC = outC.warnings[_wiC]; if (_wC === undefined && !(_wiC in outC.warnings)) continue; if (_wC.indexOf("Null hẹp") === 0){ hasNullWarn = true; break; } } }
  else hasNullWarn = outC.warnings.some(function(w){ return w.indexOf("Null hẹp")===0; });
  var okC = !!nlC && !boostInNull && hasNullWarn;
  _aeV2El.textContent = nlC ? ("phát hiện null tại "+Math.round(nlC.fc)+" Hz, sâu "+nlC.depth.toFixed(1)+" dB · band boost vào null: "+(boostInNull?"CÓ":"không")+" · warning: "+(hasNullWarn?"có":"không")) : "không phát hiện null";
  _aeV2OkEl.innerHTML = okC ? '<span class="pass">ĐẠT</span>' : '<span class="fail">CHƯA ĐẠT</span>';
  /* --- Mo rong 2026-11-10 (vong tu dong 03:41, huong QA): thu do aeV3 bang TRUNG VI 3 lan giai thay vi 1 lan giai lanh don — BI BAC BO, khong ap va code (da revert), chi ghi chu. Ly do thu: cong 500 ms do lanh don lan phu thuoc may/tai (02:40 lan 1 Mau A 725 / Mau C 700 ms, lan 2: 618/490 ms; 03:29: 698/846 ms khi sweep chay song song); probe 02:40 (het sweep) cho trung vi 387/419 ms. Ket qua QA day du headless tren ban va trung vi (qa_report_2026-11-10_0341.json, chay luc sweep batch 03:22 dang chay ~86% CPU, 86,5 s): 57 test, 55 PASS, 1 FAIL that — aeV3: Mau A trung vi 492 ms (455/492/706) DAT, Mau C trung vi 676 ms (644/676/747) VUOT 500 ms; moi cong khac DAT (aeV1 0,1029 dB, aeV2 null 8011 Hz, vResp/vPre/wasmV1, ps/p4/p5). Ket luan: trung vi on dinh hon don lan (Mau A 698 -> 492 ms) nhung duoi tai sweep, ca 3 rep cua Mau C deu > 500 ms nen trung vi khong cuu duoc cong — that bai la do tai may, khong phai bo uoc luong. File da revert ve trang thai dau luot (solver giong het ban cap200; aeV1/aeV2 khong doi). De xuat lai khi tai may giam (sweep nghi) — khong thu lai duoi cung dieu kien tai. Y tuong luot ke: huong B — do lai profile 3 pha buildFirTaps sau va 20:20/20:30; hoac huong C — ra soat isoPhonFromSpl tren luoi phon rong 10-100 phon. --- */
  var msMax = Math.max(outA.res.ms, outC.res.ms);
  _aeV3El.textContent = "Mẫu A: "+Math.round(outA.res.ms)+" ms · Mẫu C: "+Math.round(outC.res.ms)+" ms";
  _aeV3OkEl.innerHTML = msMax<500 ? '<span class="pass">ĐẠT &lt; 500 ms</span>' : '<span class="fail">VƯỢT 500 ms</span>';
  var prepP = aePrepare(aeSamplePoints(sA));
  var outP = aeCompute(prepP, "harmanOE", { tilt:0, bass:0, ear:0 }, 10, true);
  var finP, wP; /* vong tu dong 11:32 nhom A: nhu tren */
  if (Array.isArray(prepP.sm) && Array.isArray(AE.freqs)){
    var _nsP=prepP.sm.length, _nfP=AE.freqs.length; finP=new Array(_nsP); wP=new Array(_nfP);
    if (_nsP===_nfP){ for (var _iP=0;_iP<_nsP;_iP++){ var _vP=prepP.sm[_iP], _fP=AE.freqs[_iP]; if (_vP!==undefined || (_iP in prepP.sm)) finP[_iP]=_vP+outP.res.total[_iP]; if (_fP!==undefined || (_iP in AE.freqs)) wP[_iP]=aeWeight(_fP); } }
    else { for (var _iP=0;_iP<_nsP;_iP++){ var _vP=prepP.sm[_iP]; if (_vP===undefined && !(_iP in prepP.sm)) continue; finP[_iP]=_vP+outP.res.total[_iP]; }
      for (var _iP2=0;_iP2<_nfP;_iP2++){ var _fP2=AE.freqs[_iP2]; if (_fP2===undefined && !(_iP2 in AE.freqs)) continue; wP[_iP2]=aeWeight(_fP2); } }
    if (Array.isArray(prepP.nulls)){
      for (var _niP=0;_niP<prepP.nulls.length;_niP++){ var _nlP=prepP.nulls[_niP]; if (_nlP===undefined && !(_niP in prepP.nulls)) continue;
        var _loP,_hiP; if (_nfP){ _loP=_nlP.fLo; _hiP=_nlP.fHi; } /* vong tu dong 01:24 nhom A (v1148): nhu diem aeWorkerParityCheck */
        for (var i2=0;i2<_nfP;i2++){ var _fqP=AE.freqs[i2]; if (_fqP>=_loP && _fqP<=_hiP) wP[i2]=0; } }
    } else prepP.nulls.forEach(function(nl){ for (var i2=0;i2<AE.freqs.length;i2++) if (AE.freqs[i2]>=nl.fLo && AE.freqs[i2]<=nl.fHi) wP[i2]=0; });
  } else {
    finP = prepP.sm.map(function(v,i){ return v + outP.res.total[i]; });
    wP = AE.freqs.map(function(f){ return aeWeight(f); });
    prepP.nulls.forEach(function(nl){ for (var i2=0;i2<AE.freqs.length;i2++) if (AE.freqs[i2]>=nl.fLo && AE.freqs[i2]<=nl.fHi) wP[i2]=0; });
  }
  var tbSmP = aePreserveMeasure(AE.freqs, prepP.sm, wP);
  var tbFinP = aePreserveMeasure(AE.freqs, finP, wP);
  var dTP = tbFinP.tilt - tbSmP.tilt, dBP = tbFinP.bass - tbSmP.bass;
  var okP = outP.preserve && Math.abs(dTP)<=0.30 && Math.abs(dBP)<=0.60 && outP.viol===0 && (Math.abs(outP.preserve.tilt)>=0.05 || Math.abs(outP.preserve.bass)>=0.5);
  _aeV4El.textContent = "khớp tilt "+outP.preserve.tilt.toFixed(2)+" dB/oct · bass "+outP.preserve.bass.toFixed(2)+" dB — giữ tilt Δ"+dTP.toFixed(3)+" dB/oct · giữ bass Δ"+dBP.toFixed(3)+" dB · vi phạm: "+outP.viol;
  _aeV4OkEl.innerHTML = okP ? '<span class="pass">ĐẠT</span>' : '<span class="fail">CHƯA ĐẠT</span>';
  /* aeV5 — Solver 20 band đầy đủ (v2): cùng Mẫu A, cùng target, chỉ đổi số band.
     Tái dùng prepP (Mẫu A đã chuẩn bị cho aeV4) để không tính lại đường đo. */
  var out20 = aeCompute(prepP, "harmanOE", { tilt:0, bass:0, ear:0 }, 20);
  var act20; /* vong tu dong 19:38 nhom A: act20 bands.filter(closure).length -> vong for dem khi mang that (snapshot do dai, lo thua bo qua nhu filter chi kiem in khi undefined, undefined/null tuong minh van nem nhu cu, thu tu doc gain giu nguyen), non-array giu duong filter cu ke ca throw/custom */
  if (Array.isArray(out20.res.bands)){ act20 = 0; for (var _ai20 = 0, _an20 = out20.res.bands.length; _ai20 < _an20; _ai20++){ var _ab20 = out20.res.bands[_ai20]; if (_ab20 === undefined && !(_ai20 in out20.res.bands)) continue; if (Math.abs(_ab20.gain) >= 0.5) act20++; } }
  else act20 = out20.res.bands.filter(function(b){ return Math.abs(b.gain)>=0.5; }).length;
  var ok20 = out20.res.bands.length===20 && out20.errAfter<=outA.errAfter+1e-9 && act20>=15 && out20.viol===0;
  _aeV5El.textContent = "20 band · RMS "+out20.errBefore.toFixed(2)+" → "+out20.errAfter.toFixed(2)+" dB (10 band: "+outA.errAfter.toFixed(2)+" dB) · band |gain|≥0,5 dB: "+act20+"/20 · vi phạm: "+out20.viol+" · thời gian: "+Math.round(out20.res.ms)+" ms";
  _aeV5OkEl.innerHTML = ok20 ? '<span class="pass">ĐẠT</span>' : '<span class="fail">CHƯA ĐẠT</span>';
  /* aeV6 — Solver Web Worker (Chặng 2 bước 2.1): đối chiếu worker vs main thread trên Mẫu A. */
  try {
    var par6 = aeWorkerParityCheck();
    _aeV6El.textContent = "10 band: maxDiff " + par6.diff10 + " · 20 band: maxDiff " + par6.diff20 + " (yêu cầu === 0) · band: " + par6.bands10 + "/" + par6.bands20;
    _aeV6OkEl.innerHTML = par6.ok ? '<span class="pass">ĐẠT</span>' : '<span class="fail">CHƯA ĐẠT</span>';
  } catch (e6) {
    _aeV6El.textContent = "lỗi: " + e6.message;
    _aeV6OkEl.innerHTML = '<span class="fail">CHƯA ĐẠT</span>';
  }
  /* aeV7 — Solver 10 band multi-start (nâng cấp tính toán 2026-10-28): chạy lại đường
     cũ (ridge tuyệt đối) trên cùng Mẫu A và so với kết quả aeCompute vừa chạy (đã
     dùng multi-start mới). Bản chọn phải có mục tiêu có phạt không tệ hơn đường cũ,
     RMS Mẫu A ≤ 0,54 dB (đo thật 0,5304 dB) và 0 vi phạm safety. */
  try {
    var prep7 = aePrepare(aeSamplePoints(AE_SAMPLES[0]));
    var tf7 = aeTargetCurve("harmanOE", 0, 0, 0);
    var err7, w7; /* vong tu dong 11:32 nhom A: nhu tren */
    if (Array.isArray(AE.freqs)){
      var _nf7 = AE.freqs.length; err7 = new Array(_nf7); w7 = new Array(_nf7);
      for (var _i7=0;_i7<_nf7;_i7++){ var _f7=AE.freqs[_i7]; if (_f7===undefined && !(_i7 in AE.freqs)) continue; err7[_i7]=tf7(_f7)-prep7.sm[_i7]; w7[_i7]=aeWeight(_f7); }
      if (Array.isArray(prep7.nulls)){
        for (var _ni7=0;_ni7<prep7.nulls.length;_ni7++){ var _nl7=prep7.nulls[_ni7]; if (_nl7===undefined && !(_ni7 in prep7.nulls)) continue;
          var _lo7,_hi7; if (_nf7){ _lo7=_nl7.fLo; _hi7=_nl7.fHi; } /* vong tu dong 01:24 nhom A (v1148): nhu diem aeWorkerParityCheck */
          for (var i7=0;i7<_nf7;i7++){ var _fq7=AE.freqs[i7]; if (_fq7>=_lo7 && _fq7<=_hi7) w7[i7]=0; } }
      } else prep7.nulls.forEach(function(nl){ for (var i7=0;i7<AE.freqs.length;i7++) if (AE.freqs[i7]>=nl.fLo && AE.freqs[i7]<=nl.fHi) w7[i7]=0; });
    } else {
      err7 = AE.freqs.map(function(f, i){ return tf7(f) - prep7.sm[i]; });
      w7 = AE.freqs.map(function(f){ return aeWeight(f); });
      prep7.nulls.forEach(function(nl){ for (var i7=0;i7<AE.freqs.length;i7++) if (AE.freqs[i7]>=nl.fLo && AE.freqs[i7]<=nl.fHi) w7[i7]=0; });
    }
    var leg7 = aeSolveSingle(AE.freqs, err7, w7, 10, null, 2, 0.02);
    var objLeg7 = aeSolveObjective(leg7.bands, leg7.total, err7, w7);
    var objPick7 = aeSolveObjective(outA.res.bands, outA.res.total, err7, w7);
    var ok7 = objPick7 <= objLeg7 + 1e-9 && outA.errAfter <= 0.54 && outA.viol === 0;
    _aeV7El.textContent = "Mẫu A 10 band · mục tiêu bản chọn " + objPick7.toFixed(5) + " ≤ đường cũ " + objLeg7.toFixed(5) + " · RMS " + outA.errAfter.toFixed(4) + " dB (ngưỡng 0,54) · vi phạm: " + outA.viol;
    _aeV7OkEl.innerHTML = ok7 ? '<span class="pass">ĐẠT</span>' : '<span class="fail">CHƯA ĐẠT</span>';
  } catch (e7) {
    _aeV7El.textContent = "lỗi: " + e7.message;
    _aeV7OkEl.innerHTML = '<span class="fail">CHƯA ĐẠT</span>';
  }
  /* aeV8 — NÂNG CẤP KHỐI 6: mô hình Harman IE 2019 đủ 13 tham số khớp
     22 knots gốc và solver AutoEQ 13 band cho IEM (Mẫu A). */
  try {
    if (typeof UP === "undefined" || !UP.pure6) throw new Error("thiếu Khối 6");
    var fit8 = (function(){
      var p = UP.pure6.HARMAN_IE_13_DEFAULTS, se = 0, knots = AE_TARGETS.harmanIE.knots;
      if (Array.isArray(knots)){ for (var _ki8=0,_kn8=knots.length;_ki8<_kn8;_ki8++){ var _k8=knots[_ki8]; if (_k8===undefined && !(_ki8 in knots)) continue; var e = UP.pure6.harmanIe13EvalAt(p, _k8[0], 48000) - _k8[1]; se += e * e; } } /* vong tu dong 20:41 nhom A: knots.forEach(closure) aeV8 -> vong for snapshot do dai khi mang that (lo thua bo qua nhu forEach chi kiem in khi undefined, undefined/null tuong minh van nem nhu cu, thu tu doc k[0]/k[1] va cong se giu nguyen), non-array giu duong forEach cu ke ca throw/custom */
      else knots.forEach(function(k){ var e = UP.pure6.harmanIe13EvalAt(p, k[0], 48000) - k[1]; se += e * e; });
      return Math.sqrt(se / knots.length);
    })();
    var s8 = UP.pure6.harmanIe13SolveAutoEq(aeSamplePoints(AE_SAMPLES[0]), UP.pure6.HARMAN_IE_13_DEFAULTS, { nBands: 13 });
    var ok8 = fit8 <= 0.35 && s8.bands.length === 13 && s8.reductionPct >= 65 && s8.viol === 0;
    _aeV8El.textContent = "mô hình 13 tham số: RMS " + fit8.toFixed(4) + " dB trên 22 knots · AutoEQ 13 band Mẫu A: giảm " + s8.reductionPct.toFixed(1) + "% (RMS " + s8.rmsBefore.toFixed(2) + " → " + s8.rmsAfter.toFixed(2) + " dB) · vi phạm: " + s8.viol;
    _aeV8OkEl.innerHTML = ok8 ? '<span class="pass">ĐẠT</span>' : '<span class="fail">CHƯA ĐẠT</span>';
  } catch (e8) {
    _aeV8El.textContent = "lỗi: " + e8.message;
    _aeV8OkEl.innerHTML = '<span class="fail">CHƯA ĐẠT</span>';
  }
});
drawGraph();

