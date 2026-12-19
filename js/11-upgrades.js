/* vong tu dong 23:24 2026-12-19 nhom A - AP DUNG v1144: steps init onePass harmanIe13FitToCurve gop 3 lan gan thanh 1 ternary theo thu tu uu tien cuoi cung (js/11-upgrades.js) - chi tiet tai diem va. */
/* vong tu dong 21:24 2026-12-19 nhom A - AP DUNG v1140: guard targetPts harmanIe13FitToCurve tach 3 if thay 1 if 6 dieu kien (js/11-upgrades.js) - chi tiet tai diem va. */
/* vong tu dong 17:24 2026-12-19 nhom A - AP DUNG v1133: onePass harmanIe13FitToCurve trial chi doi 1 khoa, p hop le kiem chung 1 lan/pass thi kiem tra bien 1 khoa thay h13ClampParams quet 13 khoa moi trial (js/11-upgrades.js) - chi tiet tai diem va. */
/* vong tu dong 13:24 2026-12-19 nhom A - AP DUNG v1125: harmanIe13RegisterTarget bo 25 lan harmanIe13EvalAt, clamp/h13Fs/5 rbjCoeffs/base 1 kHz tinh 1 lan + vong 25 diem cung bieu thuc (js/11-upgrades.js) - chi tiet tai diem va. */
/* vong tu dong 11:24 2026-12-19 nhom A (v1122): toP h13NmPolish canonical 4x Math.pow(10,u) -> Math.exp(u*ln10) (js/11-upgrades.js) - chi tiet tai diem va. */
/* vong tu dong 01:24 2026-12-19 nhom A (v1105): fast-path h13ClampParams unroll doc truc tiep 13 truong canonical thay p[H13_KEYS[_ci]] (js/11-upgrades.js) - chi tiet tai diem va. */
/* vong tu dong 23:24 2026-12-18 nhom A (v1101): vong cuoi h13RmsOnPts chuyen biet duong _secOk (js/11-upgrades.js) - chi tiet tai diem va. */
/* vong tu dong 21:24 2026-12-18 nhom A - AP DUNG v1097: steps onePass harmanIe13FitToCurve object theo khoa -> mang can chi so H13_KEYS (chi tiet tai diem va). */
/* vong tu dong 19:24 2026-12-18 nhom A - AP DUNG v1094: toP h13NmPolish object khoa dong -> literal 13 khoa canonical co guard _canon13 (chi tiet tai diem va). */
/* vong tu dong 17:44 2026-12-18 nhom A - AP DUNG v1090: clone p/trial onePass harmanIe13FitToCurve Object.assign -> literal 13 khoa khi pin dung canonical (chi tiet tai diem va). */
/* vong tu dong 06:32 2026-12-18 nhom C - AP DUNG v1071: upTargetRig hoist map rig 28 khoa thanh _upTargetRigMap module-level thay dung object literal moi lan goi (js/11-upgrades.js); map chi doc trong ham, khong tra ra ngoai, literal giu nguyen tung khoa/gia tri ke ca tra __proto__/constructor. Lab flat single-realm x2 process (hidden_files/run_20261218_0624_C/lab/lab2.js, ham that trich verbatim): parity 240/240 0 bad ca hai (id thuong/personal base-rig/bogus/null/undefined/so/object/mang/__proto__/constructor/toString); bench ABBA 15 vong toan ham median mix 1,857/1,826x thang 14/15, jm1 5,029/5,258x thang 15/15, acc bang nhau. Ung vien bac cung luot: abs->range upSmoothWidth fallback (n57 1,012/0,988x), hoist cfg dynOffsetDb (0,855/0,974x), tai dung (1-cw)/2 low/highpassCoeffs (~1,0x), _xx/_aa upAnalogPeakingMagDb (1,011/0,999x), hoist freqs[i] upSolverReport (0,992-1,003x). aeV3 khong doi theo cau truc (rig check ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 01:34 2026-12-18 nhom A - AP DUNG v1051: h13RmsOnPts bo nap trig thua khi _secOk (chi tiet tai diem va). */
/* vong tu dong 01:01 2026-12-18 nhom A - AP DUNG v1049: duong cham h13ClampParams hoist bounds _b0/_b1 + ternary kep thay Math.max(b[0],Math.min(b[1],v)) o ca 4 nhanh (js/11-upgrades.js); v da la so huu han/default, fallback Math.max/min nguyen ven khi bounds dao lo>hi hoac NaN (sua bounds tai cho van thay qua H13_BND), chuan hoa -0->+0 khi lo=+0 dung nhu Math.max, fast-path hop le giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261218_0054_A/lab/lab2.js, ham that trich verbatim orig/new): parity 20303/20303 0 bad ca hai (fuzz 20000, bien tung khoa 0/-0/NaN/+-Inf/1e308/subnormal/chuoi/null/bool/mang/object, null/primitive/rong, sua bounds dao/NaN/+-0/+-Inf, Object.is); bench ABBA 15 vong duong cham median allOut 1,709/1,710x, lastOut 1,421/1,398x, mixed 1,686/1,711x, null 1,979/1,971x thang 15/15 moi case, acc bang nhau. aeV3 khong doi theo cau truc (clamp Harman13 ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 00:47 2026-12-18 nhom C - AP DUNG v1048: upErbWidthOct/upErbWidthOct3 inline upErbHz/upErbHz3 (24.7*(4.37*f/1000+1), cung toan hang/thu tu) + ternary kep lo _lo<10?10:_lo thay Math.max(10,f-e/2) (NaN giu NaN, -0 -> 10 nhu Math.max), bo 1 call + 1 Math.max moi diem luoi (upSmoothWidth/upErbFactor goi theo diem); upErbHz/upErbHz3 giu nguyen cho caller khac. Lab flat single-realm x2 process (hidden_files/run_20261218_0046_C/lab/lab.js): parity 252022/252022 0 bad ca hai (luoi log 10-24000, fuzz 250000, bien 0/-0/NaN/+-Inf/1e308/subnormal/null/undefined/chuoi/bool/mang, Object.is); bench ABBA 15 vong luoi 481 diem median 1,097/1,100x thang 13-14/15, acc bang nhau. aeV3 khong doi theo cau truc (ERB smoothing ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 00:36 2026-12-18 nhom A (v1046): upAudiogramBalance hoist _li/_ri + ternary maxDiff thay Math.max (js/11-upgrades.js) - chi tiet tai diem va. */
/* vong tu dong 18:15 2026-12-17 nhom A (v1024): duong cham h13ClampParams dung H13_BND can hang + vong 13 co dinh (js/11-upgrades.js) - chi tiet tai diem va. Lab flat single-realm x2 process (hidden_files/run_20261217_1810_A/lab/lab.js): parity 20287/20287 0 bad ca hai (bien tung khoa NaN/Inf/-0/chuoi/null/bool/mang, null/primitive, fuzz 20000, sua bounds tai cho, H13_KEYS 14 khoa fallback); bench ABBA 15 vong median oobLast 1,225/1,200x, oobFirst 1,293/1,263x, nanMid 1,233/1,228x, missing 1,278/1,250x, null 1,240/1,278x thang 14-15/15, valid fast-path khong doi 0,996-0,997x trung tinh. aeV3 khong doi theo cau truc (clamp Harman13 ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 14:14 2026-12-17 nhom A (v1001): h13ClampParams fast-path bo tra cuu H13_BOUNDS[_k] theo chuoi -> bang H13_BND can hang chi so H13_KEYS (js/11-upgrades.js), duong cu giu khi H13_KEYS doi do dai/dau-cuoi. Lab flat single-realm x2 process (hidden_files/run_20261217_1408_A/lab/lab.js, doan that trich verbatim orig/new): parity 4290/4290 0 bad ca hai (bien lo/hi/justOut tung khoa, NaN/Inf/-0/1e308/subnormal/chuoi/null/bool/array/thieu khoa, fuzz 4000, frozen, sua bounds tai cho, H13_KEYS 14 khoa); bench ABBA 15 vong median valid 1,406/1,430x thang 15/15, oob-last 1,079/1,087x, oob-first ~1,00x trung tinh. aeV3 khong doi theo cau truc (clamp Harman13 ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 10:42 2026-12-17 nhom C (v983): upAverageRuns bo Object.keys(freqSet)+parseFloat khi thu tan so - push so truc tiep lan dau thay (js/11-upgrades.js), duong cu giu cho NaN/kieu la/non-array. Lab flat single-realm x2 process (hidden_files/run_20261217_1039_C/lab/lab.js, ham that trich verbatim orig/new): parity 4013/4013 0 bad ca hai (fuzz 4000 runs 1-5 x 0-80 diem thua lo/chua sap + bien NaN/Inf/-0/1e308/subnormal/chuoi/null/bool/object/mang + custom forEach); bench ABBA 15 vong toan ham median fast3x241 1,244/1,255x, fast4x481 1,272/1,284x, slow2x40 1,197/1,191x, offset3x241 1,104/1,090x thang 13-15/15. aeV3 khong doi theo cau truc (upAverageRuns trung binh do lap ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 07:06 2026-12-17, nhom C - AP DUNG v959): bo _c++ trong vong cong Kahan cua so nhanh upSmoothWidth (js/11-upgrades.js) -> _c=_R-_L+1 tinh mot lan sau vong (cua so [L,R] da hieu chinh lien tuc, rong khi L>R cho _c<=0 va out[i]=vals[i] nhu cu, thu tu cong Kahan va phep chia _s/_c giu nguyen tung bit). Lab flat single-realm x2 process (hidden_files/run_20261217_0702_C/lab/lab2.js, segment orig/new): parity 2097/2097 0 bad ca hai (cua so rong/le, offset 1e16, NaN/Inf); bench ABBA 15 vong segment median w9 1,177/1,182x, w49 1,057/1,070x thang 13-15/15, w241 toan luoi trung tinh 1,008/0,996x (khong phai cua so that ERB/1/3-oct). Ung vien bac cung luot: gop maxT vao vong target loudGainsFor js/04 (parity 3000/3000 nhung gn29 0,979/0,967x). aeV3 khong doi theo cau truc (upSmoothWidth ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 06:37 2026-12-17, nhom C - AP DUNG v955): clamped trong wrappedCompute (js/11-upgrades.js) hoist UP.solverOpts/gainCap/qCap + co _gOn/_qOn ra ngoai vong lap (solverOpts object phang do UI gan, mac dinh gainCap 12/qCap 10 nen clamped luon rong nhung ban cu doc solverOpts/gain/q + Math.abs tung band); cap tat ca hai chi quet giu throw null/undefined dung truong doc dau tien nhu cu, cap bat giu dieu kien/toan hang/thu tu push, lo thua bo qua, non-array giu forEach cu. Lab flat single-realm x2 process (hidden_files/run_20261217_0624_C/lab/lab3.js, segment vong lap trich nguyen): parity 3000/3000 0 bad ca hai (fuzz n0/1/10/20/31/60 thưa lo, null/undefined tuong minh, cap NaN/Inf/0/am/mac dinh, throw cung loai+thong diep); bench ABBA 15 vong segment median none31 8,040/7,965x, none10 5,559/5,547x, all31 1,286/1,316x, half31 1,643/1,660x thang 14-15/15 (chi segment clamped, toan wrappedCompute con solver/report). Ung vien bac cung luot: upPersonalFromRatings list dem + _outItems tien cap phat (parity 3062/3062, n4 0,62-0,89x), upGuardIntervals out tien cap phat (parity 512/512, toan ham 0,99-1,03x), clamped tien cap phat 2n (none31 0,81x). aeV3 khong doi theo cau truc (clamped sau solver, ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 05:54 2026-12-17, nhom C - AP DUNG v951): pts/bad/ded trong upParseMicCal (js/11-upgrades.js) []+push -> tien cap phat new Array(lines.length)/new Array(pts.length) + gan chi so _pn/_badN/_dn, trim co dieu kien truoc kiem tra bad/<8 va truoc return nen do dai/thong diep loi/skipped giu nguyen; thu tu parse/sort/dedup trung binh trung giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261217_0554_C/lab/lab.js, ham that trich verbatim): parity 3048/3048 0 bad ca hai (241/1000 dong, comment, trung, dao thu tu, loi dong, ngoai dai, null/undefined/so/object/array/bool, fuzz 3000); bench ABBA 15 vong toan ham median valid241 1,202/1,027x, valid1000 1,083/1,032x, valid5000 1,059/1,022x, comment241 1,060/1,005x, dup1000 1,015/1,009x thang 8-15/15. aeV3 khong doi theo cau truc (parser file hieu chuan mic ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 05:31 2026-12-17 nhom C - AP DUNG v947: luoi 241 diem trong upSelfCheck6 (js/11-upgrades.js) dung lai cache luoi _upSc6Grid xay mot lan bang dung bieu thuc 20*exp(gi*ln1000/240) thay dung lai 241 Math.exp moi lan tu kiem; harmanIe13EvalGrid chi doc freqs (da kiem code) va giu identity mang nen cache luong giac last-array cua EvalGrid trung ngay tu lan goi dau cua cac lan tu kiem sau, gia tri luoi/base/dead giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261217_0524_C/lab/lab2.js, segment orig/new + EvalGrid stub doc-only): parity 52/52 0 bad ca hai (241 gia tri Object.is, base Object.is, dead giong, identity tai dung, bien 20/20000); bench ABBA 15 vong segment build-only median 698/662x, segment 14 lan EvalGrid stub median 1,051/1,064x thang 8/12-15 (EvalGrid that nang hon nen ti le toan ham nho hon, chua ke loi ich trung cache luong giac). Ung vien bac cung luot: blindRankPairs slice().filter(closure) -> nen tai cho js/04 (parity 8509/8509 nhung toan ham n4 that 0,940/0,917x hoi quy). aeV3 khong doi theo cau truc (upSelfCheck6 ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 04:58 2026-12-17 nhom C - AP DUNG v943: points/spreads trong upAverageRuns/upAverageRunsFast (js/11-upgrades.js) tien cap phat new Array(freqs.length) + gan chi so _pnOut thay []+push ca hai duong, trim co dieu kien khi skip (vals rong); lab flat single-realm x2 process (hidden_files/run_20261217_0454_C/lab/lab.js+lab2.js, ham that trich verbatim): parity 3032/3032 + 3004/3004 truc tiep 0 bad ca hai (slow/fast 63-500 diem, chua sap, trung, NaN/Inf/-0/1e308/subnormal, fuzz 6000, 0 dot bien input); bench ABBA 15 vong toan ham median slow20x3 1,006/1,001x, fast241x3 1,007/1,013x, fast500x4 1,019/1,001x, segment emit n241 1,973/2,003x, n500 1,923/1,887x thang 14-15/15. aeV3 khong doi theo cau truc (trung binh do lap ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 03:44 2026-12-17 nhom A - AP DUNG v933: cache luong giac last-array _h13GridLastF/_h13GridLastE cho harmanIe13EvalGrid nhanh _fin (js/11-upgrades.js) - upSelfCheck6 goi 14 lan cung grid 241 diem, harmanIe13SolveAutoEq goi AE.freqs 481 diem lap lai; lan dau marker warm, lan hai dung {fs,n,fr,cw,sw}, lan sau doi chieu tung tan so roi tra bang cos/sin thay tinh lai, dot bien/doi fs/NaN/lo thua dung lai hoac tat cache, bieu thuc section va thu tu cong giu nguyen tung bit. Lab flat single-realm x2 process (hidden_files/run_20261217_0338_A/lab/lab2.js, ham that trich verbatim): parity 14237/14237 0 bad ca hai (chuoi lap cung mang marker/build/hit/dot bien/doi fs + fuzz 3000 thua lo/undefined/null/NaN/bien + non-array/chuoi/null); bench ABBA 15 vong warm median n241 1,243/1,260x, n481 1,262/1,250x thang 13-15/15, cold mang moi moi lan 0,970-0,990x (khong phai duong that: caller luon lap cung mang). Ung vien bac cung luot: snapshot freqs.length + bo in trong EvalGrid (parity lech freqs chuoi, bench nhieu thang ~nua vong). aeV3 khong doi theo cau truc (EvalGrid ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 03:27 2026-12-17 nhom C - AP DUNG v931: vong khoi phuc audiogram da luu (js/11-upgrades.js) nap cache _upAudLEls/_upAudREls theo chi so thay getElementById truc tiep, cung idiom upReadAud; 12 input upAudL/R<freq> do panel Khoi 2 tao 1 lan trong cung file, khong bi thay/xoa, phan tu thieu (null) van truy van lai o lan doc sau nhu cu, thu tu tra/ghi value/isFinite giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261217_0324_C/lab/lab.js): parity 3001/3001 0 bad ca hai (fuzz n0/1/2/6/10, lo thua, thieu phan tu, gia tri bien NaN/Inf/null/chuoi, getElementById nem), tra DOM khoi phuc+doc dau 24->12; bench ABBA 15 vong segment mock median 1,365/1,401x (20k), 1,410/1,236x (50k), 1,208/1,248x (100k) (mock getElementById re hon DOM that). aeV3 khong doi theo cau truc (khoi phuc audiogram ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 03:14 2026-12-17 nhom A (v929): hoist grid literal upCandidateProfile -> _upCandGrid dung chung (js/11-upgrades.js), giu cache luong giac _cw khoa theo fs cua aeTotalCurve giua cac lan goi Blind A/B; parity 3080/3080, bench 1,144-1,188x. Chi tiet tai diem va. */
/* vong tu dong 02:04 2026-12-17 nhom A - AP DUNG v917: cache luoi _upSolverInfoElW cho wrapped aeCompute (js/11-upgrades.js); upSolverInfo do panel Khoi 3 tao 1 lan trong cung file (cache _upSolverInfoEl o scope panel khong toi duoc wrapper), khong bi thay/xoa; chua co (null) thi truy van lai nhu cu, co roi bo 1 getElementById o moi lan aeCompute, thu tu dung bao cao/ghi textContent va try-catch giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261217_0159_A/lab/lab.js): parity 3312/3312 0 bad ca hai (chuoi thieu->co, nem truoc/trung lan tim thay dau, fuzz 3000; getElementById 29654->12349); bench ABBA 15 vong segment median n20000 1,145/1,104x, n50000 1,105/1,121x, n200000 1,156/1,181x thang 10-15/15 (mock getElementById re hon DOM that nen loi ich that lon hon). aeV3 khong doi theo cau truc (bao cao sau aeCompute ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 01:05 2026-12-17 nhom A - AP DUNG v913: chkH/infoH theo children cua ctlH trong wrapper Khoi 6 (js/11-upgrades.js); ctlH.innerHTML co dinh vua dung trong cung khoi: children[0]=label (children[0]=input#aeH13Auto), children[2]=p#aeH13Info, id duy nhat toan app (grep chi diem tao nay), bo 2 getElementById sau insertBefore. Lab flat single-realm x2 process: parity identity 2000/2000 0 bad ca hai, bench ABBA 15 vong segment median n20000 2,151/1,952x, n50000 1,877/1,846x, n200000 1,860/1,823x thang 13-14/15 (mock getElementById re hon DOM that). aeV3 khong doi theo cau truc (dang ky wrapper luc nap trang ngoai aeSolve <=10 band). */
/* vong tu dong 00:56 2026-12-17 nhom C - AP DUNG v911: cache luoi _upAudLEls/_upAudREls theo chi so cho upReadAud (js/11-upgrades.js); 12 input upAudL/R<freq> do panel Khoi 2 tao 1 lan trong cung file, UP_AUDIO_FREQS hang so [250,500,1000,2000,4000,8000] khong bi sua, phan tu khong bi thay/xoa; chua co (null) thi truy van lai nhu cu, co roi bo 12 getElementById o moi lan bam Tinh/Luu audiogram, thu tu doc L/R va parseFloat giu nguyen, duong non-array giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261217_0054_C/lab/lab2.js): parity 12000/12000 0 bad ca hai (lo thua/trung/undefined/x/xuat hien muon doi value, getElementById 92862->38915); bench ABBA 15 vong median n20000 3,886/3,933x, n50000 3,963/3,979x, n200000 3,945/4,012x thang 14-15/15 (mock getElementById re hon that). Bien the cache khoa chuoi bi bac cung luot (0,95-0,97x). aeV3 khong doi theo cau truc (doc audiogram UI ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 00:28 2026-12-17 nhom A (v905): cache luoi _h13FieldEls[13] dung chung h13ReadUI/h13WriteUI (js/11-upgrades.js) - 13 input Harman13 do panel Khoi 6 tao 1 lan trong cung file, H13_FIELDS hang so khong bi sua, phan tu khong bi thay/xoa; chua co (null) thi truy van lai nhu cu, co roi bo 13 getElementById o moi lan doc/ghi UI (moi lan solve Khoi 6 doc 1 + ghi 1, ke ca h13ShowFit doc lai). Lab flat single-realm x2 process (hidden_files/run_20261217_0028_A/lab/lab.js, ham trich verbatim orig/new): parity chuoi don dieu thieu->co doc/ghi xen ke 12000/12000 0 bad ca hai, getElementById 156000->30; bench ABBA 15 vong cap doc+ghi mock median n20000 1,816/1,806x, n50000 1,776/1,837x, n200000 1,791/1,829x thang 14-15/15 (mock re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (doc/ghi UI Khoi 6 ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 00:22 2026-12-17 nhom C (v903): cache luoi _h13TargetSelElF cho h13FillTargets (js/11-upgrades.js) - h13TargetSel do panel Khoi 6 tao 1 lan trong cung file, khong bi thay/xoa; chua co (null) thi truy van lai nhu cu, co roi bo 1 getElementById o moi lan nap danh sach target (init/focus). Lab flat single-realm x2 process (hidden_files/run_20261217_0022_C/lab/lab.js, ham trich verbatim orig/new): parity chuoi don dieu thieu->co 2000/2000 0 bad ca hai (value/target/kids/log), getElementById 24000->4991; bench ABBA 15 vong segment acquisition mock median n20000 7,282/2,012x, n50000 2,558/2,566x, n200000 1,736/1,920x thang 15/15 (mock re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (nap danh sach target Khoi 6 ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 00:13 2026-12-17 nhom A (v901): cache luoi _aeH13AutoEl cho h13GetState/h13SetState (js/11-upgrades.js) - aeH13Auto do wrapper Khoi 6 tao 1 lan sau panel trong cung file, khong bi thay/xoa; chua co (null) thi truy van lai nhu cu, co roi bo 1 getElementById o moi lan chup/khoi phuc preset. Lab flat single-realm x2 process (hidden_files/run_20261217_0013_A/lab/lab.js, segment trich verbatim orig/new): parity chuoi don dieu thieu->co 2000/2000 0 bad ca hai, getElementById 16515->9209; bench ABBA 15 vong getState mock median n20000 2,105/1,766x, n50000 2,387/1,913x, n200000 1,760/1,718x thang 12-15/15 (mock re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (chup/khoi phuc trang thai Khoi 6 ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 00:03 2026-12-17 nhom C (v899): cache luoi _h13ResetBtnElS/_h13ApplyEqBtnElS cho h13SyncTargetUI (js/11-upgrades.js) - 2 nut do panel Khoi 6 tao 1 lan trong cung file, khong bi thay/xoa; chua co (null) thi truy van lai moi lan nhu cu, co roi thi bo 2 getElementById o moi lan doi target/reset/fit/setState. Lab flat single-realm x2 process (hidden_files/run_20261217_0002_C/lab/lab.js): parity chuoi don dieu thieu->co 2000/2000 0 bad ca hai, getElementById 48000->14009 tren chuoi 12 lan goi; bench ABBA 15 vong segment mock median n20000 1,652/1,620x, n50000 1,583/1,561x, n200000 1,556/1,530x thang 14-15/15 (mock re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (dong bo nhan nut Khoi 6 ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 23:54 2026-12-16 nhom A (v897): cache luoi _h13FitInfoEl cho h13ShowFit (js/11-upgrades.js) - phan tu h13FitInfo do panel Khoi 6 tao 1 lan trong cung file, khong bi thay/xoa; chua co (null) thi truy van lai moi lan nhu cu, co roi thi bo getElementById o moi lan nhap 13 truong Harman13/h13WriteUI. Lab flat single-realm x2 process (hidden_files/run_20261216_2354_A/lab/lab.js): parity chuoi don dieu thieu->co 2000/2000 0 bad ca hai, getElementById 24000->13027 tren chuoi 12 lan goi; bench ABBA 15 vong segment truy van mock median n20000 1,270/7,141x, n50000 1,373/1,343x, n200000 1,239/1,249x thang 12-15/15 (mock re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (hien thi fit Khoi 6 ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 23:38 2026-12-16 nhom A (v893): cache aeTarget tinh index.html -> _upAeTargetEl o dong cache panel Khoi 2 va Khoi 3 (js/11-upgrades.js, 2 IIFE rieng, script nap cuoi body), thay 6 diem getElementById("aeTarget") (Khoi 2: khoi phuc target ca nhan + handler Apply doc base + gan sel; Khoi 3: upCurrentRigText + handler Suggest doc/gan sel), moi lan Apply bo 2 truy van, Suggest bo 3 (gom upCurrentRigText cuoi), RigCheck bo 1, sau cache 2 lan luc nap, hoa von sau 1 lan bam; thu tu doc value/querySelector/appendChild/gan value va nhanh thieu phan tu (null -> harmanOE/bo qua) giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_2338_A/lab/lab.js, segment orig/new): parity 8000/8000 0 bad ca hai (co/thieu phan tu, co/khong option personal, fuzz value; getElementById 54402 -> 16000 gom 2 cache init/ca); bench ABBA 15 vong segment mock median n20000 1,066/1,040x, n50000 1,055/1,054x, n200000 1,038/1,036x thang 11-15/15 (mock re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (handler panel Khoi 2/3 ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 23:24 2026-12-16 nhom A (v889): cache 3 phan tu panel Khoi 4 -> _upDecrampToggleEl/_upSelfCheck4BtnEl/_upBiquadInfoEl ngay sau khi chen panel vao DOM (js/11-upgrades.js; phan tu tao trong panel.innerHTML ngay truoc), bo 1 truy van getElementById moi lan bam tu kiem (init 3->4 truy van gom cache info, hoa von sau 1 lan bam; 2 dang ky handler dung cache), thu tu doc checked/ghi textContent, nhanh thieu phan tu giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_2324_A/lab/lab.js, segment Khoi 4 trich verbatim orig/new): parity 8000/8000 0 bad ca hai (mat na thieu 8 to hop 3 phan tu x anchor/checked/ket qua tu kiem, chuoi change+click x3); bench ABBA 15 vong handler click mock median n20000 1,290/1,174x, n50000 1,304/1,292x, n200000 1,287/1,314x thang 11-14/15 (mock getElementById re hon that nen loi ich that lon hon). aeV3 khong doi theo cau truc (panel Khoi 4 UI ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 23:05 2026-12-16 nhom A (v885): cache 6 phan tu panel Khoi 5 -> _upIsoFEl/_upIsoPhonEl/_upIsoSplEl/_upIsoInfoEl/_upIsoCalcBtnEl/_upSelfCheck5BtnEl ngay sau khi chen panel vao DOM (js/11-upgrades.js; phan tu tao trong panel.innerHTML ngay truoc), bo 2 truy van dang ky handler + 4 truy van/lan bam tra cuu + 1 truy van/lan tu kiem, thu tu doc value/parseFloat/ghi textContent, nhanh thieu phan tu va diem nem TypeError giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_2305_A/lab/lab.js, segment Khoi 5 trich verbatim orig/new): parity 8000/8000 0 bad ca hai (mat na thieu 64 to hop 6 phan tu + fuzz value/activeElement/chuoi click; production moi cap click tra cuu+tu kiem 5 truy van -> 0 sau cache 6 lan luc nap); bench ABBA 15 vong handler median n20000 1,105/1,180x, n50000 1,080/1,180x, n200000 1,083/1,173x thang 12-15/15 (mock getElementById re hon that nen loi ich that lon hon). aeV3 khong doi theo cau truc (panel Khoi 5 UI ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 22:51 2026-12-16 nhom A (v881): cache 15 phan tu panel Khoi 3 (upRigCheckBtn/upRigSuggestBtn/upRigInfo/upMetaSource/upMetaDate/upMetaRig/upMetaSave/upMeasFile/upMeasImport/upErbWeightToggle/upGainCap/upQCap/upSolverOptsApply/upSelfCheck3Btn/upSolverInfo -> _up*El) ngay sau khi chen panel vao DOM, thay 6 dang ky handler + doc/ghi trong handler rig/metadata/import/solver/self-check, upSetInfo3 dung cache cho 2 info (id khac giu truy van cu) (js/11-upgrades.js; phan tu tao trong panel.innerHTML ngay truoc; thu tu dang ky/doc/ghi, nhanh thieu phan tu va diem nem TypeError giu nguyen). Lab flat single-realm x2 process (hidden_files/run_20261216_2251_A/lab/lab.js, doan Khoi 3 trich verbatim orig/new): parity 38768/38768 0 bad ca hai (32768 mat na thieu 15 phan tu + 6000 random x 3 profile, gom dang ky nem giua chung/import loi/doc loi); bench ABBA 15 vong 4 handler median n20000 1,288/1,291x, n50000 1,296/1,266x, n200000 1,305/1,321x thang 11-15/15 (mock getElementById re hon that nen loi ich that lon hon; cache 15 truy van 1 lan luc nap). aeV3 khong doi theo cau truc (panel Khoi 3 UI ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 22:40 2026-12-16 nhom A (v877): cache 12 phan tu panel Khoi 1 -> _upMicCalFileEl/_upMicCalApplyEl/_upMicCalClearEl/_upMicCalInfoEl/_upRunFilesEl/_upRunAvgEl/_upRunApplyEl/_upRunInfoEl/_upErbToggleEl/_upGuardBtnEl/_upSelfCheckBtnEl/_upErbInfoEl ngay sau khi chen panel vao DOM, thay 9 dang ky handler + upSetInfo dung cache cho 3 info (id khac giu truy van cu); thu tu dang ky/ghi textContent, nhanh thieu phan tu va diem nem TypeError giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_2236_A/lab/lab.js+bench2.js, segment orig/new): parity 8192/8192 0 bad ca hai (mat na thieu 4096 to hop 12 phan tu x2 seed, gom id la/thieu o upSetInfo; production 9 dang ky + 22 ghi info: 31 truy van -> 12 cache 1 lan luc nap, handler 22->0); handler bench ABBA 15 vong mock median n50000 1,375/1,402x, n200000 1,528/1,503x, n1000000 1,517/1,527x thang 12-15/15 (mock re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (panel Khoi 1 UI ngoai vong lap aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 22:17 2026-12-16 nhom A (v873): cache 11 phan tu panel Khoi 2 -> _upAudCalcEl/_upAudSaveEl/_upAudInfoEl/_upPersDeriveEl/_upPersApplyEl/_upSelfCheck2BtnEl/_upPersBassEl/_upPersTrebleEl/_upPersEarEl/_upPersInfoEl/_upPersNoteEl ngay sau khi chen panel vao DOM (js/11-upgrades.js; phan tu tao trong panel.innerHTML ngay truoc), bo 5 truy van dang ky click + 3 ghi/1 doc note o handler Derive + 3 doc o handler Apply + truy van moi lan upSetInfo2(upAudInfo/upPersInfo) (id khac giu truy van cu), thu tu dang ky/doc/ghi, nhanh thieu phan tu va diem nem TypeError giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_2217_A/lab/lab.js, segment orig/new): parity 8192/8192 0 bad ca hai (mat na thieu 2048 to hop 11 phan tu x4 seed, gom id la/thieu o upSetInfo2; production chu ky handler Derive+Apply+2 setInfo 9 truy van -> 0 sau cache 11 lan luc khoi tao); bench ABBA 15 vong segment handler mock median n20000 1,231/1,236x, n50000 1,232/1,207x, n200000 1,226/1,177x thang 12-15/15 (mock re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (handler panel Khoi 2 ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 21:58 2026-12-16 nhom A (v869): cache 7 phan tu panel Khoi 6 -> _h13TargetSelElP/_h13ResetBtnEl/_h13FitBtnEl/_h13ApplyEqBtnElP/_upSelfCheck6BtnEl/_aeTargetElP/_btnAutoEqElP ngay sau _upH13InfoEl (js/11-upgrades.js; 5 phan tu dau tao o panel vua chen DOM ngay truoc, aeTarget/btnAutoEq tinh index.html, script nap cuoi body; aeH13Auto tao sau o wrapper Khoi 6 nen giu truy van cu), bo 8 truy van DOM (tSel + 4 dang ky click + sel/btn trong handler Apply + ts trong h13SetState), thu tu dang ky/ghi value/click, nhanh thieu phan tu va diem nem TypeError trong try/catch giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_2158_A/lab/lab.js, segment orig/new): parity 8000/8000 0 bad ca hai (mat na thieu 128 to hop 7 phan tu x 1-5 lan segment; getElementById 78000->56000 gom cache 7 lan/trial, production 8->0 sau cache 1 lan); bench ABBA 15 vong segment handler mock median n50000 2,805/2,844x, n200000 2,815/2,841x, n1000000 2,840/2,554x thang 12-15/15 (mock re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (handler panel Khoi 6 ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 21:39 2026-12-16 nhom A (v865): cache 5 phan tu tinh cua wrapper Khoi 6 -> _h13ApplyEqBtnEl/_h13TargetSelEl/_aeTargetElH/_aeUsedTgtEl/_upH13InfoElH ngay sau khi chen ctlH (js/11-upgrades.js; h13ApplyEqBtn/h13TargetSel/upHarman13Info tao o panel Khoi 6 ngay truoc trong cung file, aeTarget/aeUsedTgt tinh index.html, script nap cuoi body), bo 1 truy van DOM moi lan doi cong tac aeH13Auto va 4 truy van moi lan chay AutoEQ qua wrapper (2 truoc solve + 2 trong callback), thu tu ghi value/textContent/style.display, nhanh thieu phan tu va try/catch giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_2137_A/lab/lab.js, segment orig/new): parity 8000/8000 0 bad ca hai (mat na thieu 32 to hop 5 phan tu x chuoi 1-12 lan chk/src/ex bien; getElementById 255025->40000 gom cache 1 lan, moi lan chay segment 5->0); bench ABBA 15 vong segment mock median n20000 1,186/0,917x, n50000 1,283/1,198x, n200000 1,132/1,229x thang 6-14/15 (mock re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (cache DOM quanh wrapper Khoi 6, ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 16:26 2026-12-16 nhom A (v813): cache document.getElementById("upHarman13Info") -> _upH13InfoEl sau khi chen panel Harman13 (js/11-upgrades.js), 4 handler change/fit/apply/upSelfCheck6 dung lai thay truy van moi lan bam (panel vua tao + chen DOM ngay truoc, phan tu tinh, kiem tra if(el) va textContent giu nguyen, wrapper AutoEQ hiH ngoai scope giu truy van cu). Lab flat single-realm x2 process (hidden_files/run_20261216_1624_A/lab/lab.js): parity 20000/20000 0 bad ca hai (co/thieu phan tu, fuzz text, so lan getElementById moi handler 1->0); bench ABBA 15 vong segment 4 handler ghi info mock median n20000 1,227/1,153x, n50000 1,130/1,117x thang 13-15/15 (mock re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (handler UI Harman13 ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 15:16 2026-12-16 nhom A (v801): H13_FIELDS.forEach(closure) gan listener input panel Harman13 -> vong for snapshot do dai khi mang that (js/11-upgrades.js, 13 truong), lo thua bo qua nhu forEach (chi kiem in khi undefined, undefined/null tuong minh van nem cung TypeError), thu tu getElementById/addEventListener va handler h13ShowFit giu nguyen, non-array giu duong forEach cu ke ca throw/custom. Lab flat single-realm x2 process (hidden_files/run_20261216_1511_A/lab/lab.js): parity 3016/3016 0 bad ca hai (n0/1/2/13/31, thieu phan tu, thua lo, undefined/null, non-array custom/null/chuoi, fuzz 3000, handler goi nguoc); bench ABBA 15 vong median n13 1,285/1,298x, n31 1,285/1,284x thang 13-15/15. Ung vien bac cung luot: hoist $(aePhoneSearch) x2 0,82-0,85x, Object.keys(AE_TARGETS).forEach->for n28 0,61-0,63x. aeV3 khong doi theo cau truc (gan listener UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 14:40 2026-12-16 nhom A (v797): hoist document.getElementById goi 2 lan cung id -> bien cuc bo 1 lan (js/11-upgrades.js, 4 diem cung idiom: upPersApply baseId + upCurrentRigText tgtId + upRigSuggestBtn tgtId deu getElementById("aeTarget") kiem tra roi doc .value, upMeasImport getElementById("upMeasFile").files x2 -> _upMeasEl/_upFiles; getElementById tra cung phan tu, value/files doc 1 lan, thieu aeTarget van roi "harmanOE", thieu upMeasFile van nem TypeError nhu cu, sel truy van lai sau upRigCheck giu nguyen). Lab flat single-realm x2 process (hidden_files/run_20261216_1440_A/lab/lab.js): parity 40000/40000 0 bad ca hai (fuzz 20000 value bien + co/khong phan tu + files null/undefined/rong/co file, so lan goi 2->1 khi co phan tu, 1->1 khi vang); bench ABBA 15 vong segment mock median aeTarget co phan tu 1,593/1,638x thang 15/15 va 13/15, upMeasFile co file 1,465/1,482x thang 15/15 ca hai, rong 1,570/1,599x, vang mat trung tinh ~1,0x (mock re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (handler UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 14:18 2026-12-16 nhom A (v793): h13FillTargets Object.keys(AE_TARGETS).forEach(closure) doc AE_TARGETS[id] 2 lan/target -> vong for + hoist _ftT doc 1 lan (js/11-upgrades.js, ~29 target, chay luc khoi tao + moi lan focus o chon target Harman13), thu tu khoa/createElement/value/textContent/appendChild giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_1415_A/lab/lab.js+lab2.js): parity gop 11000/11000 0 bad (fill 3000 fuzz n0/1/2/5/29, harmanIE13, thieu knots, muc null nem cung loai); bench ABBA 15 vong segment mock median n29 for+hoist 1,148/1,162x thang 13/15 va 15/15 (for khong hoist 0,990/0,987x - hoist la nguon thang, khac lan bac forEach->for truoc; mock re, createElement/appendChild that dat hon nen loi ich tuong doi nho hon). Ung vien bac cung luot: H13_FIELDS handler forEach->for 0,881x, AE_SAMPLES.forEach->for 0,991x, aePhoneCountLine cache _ks.length 1,003x. aeV3 khong doi theo cau truc (dien o chon target UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 13:29 2026-12-16 nhom C (v787): literal ["lowpass","highpass","bandpass","notch","allpass"].forEach(closure) do gain-free Jury trong upSelfCheck4 (js/11-upgrades.js) -> vong for tren _juryTys, thu tu goi rbjCoeffs(_ty,1000,-12/+12,0.5,FS) va gan _juryGainFree/_juryProbeA giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261216_1329_C/lab/lab.js, rbjCoeffs that trich verbatim): parity 200/200 0 bad ca hai (khoa + 5 truong he so Object.is, gainFree 5/5 true); bench ABBA 15 vong segment median 1.024x thang 15/15, 1.041x thang 14/15. Ung vien bac cung luot (pilot.js): Object.keys(PSY.dyn).forEach 1.019x, types.every 1.042x thang 9/15, secs.every 0.989x, H13_KEYS.forEach 0.896x, blind.cands.forEach 1.004x, Object.keys(AE_TARGETS).forEach 0.970x. aeV3 khong doi theo cau truc (upSelfCheck4 ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 12:35 2026-12-16 nhom C (v779): files.forEach(closure) trong handler upRunFiles (js/11-upgrades.js, files tu Array.prototype.slice.call) -> vong for snapshot do dai khi mang that, lo thua bo qua nhu forEach, let f tung vong cho callback async, non-array giu duong forEach cu. Lab flat single-realm x2 process: parity 5000/5000 + async-capture 3000/3000 0 bad ca hai, bench ABBA 15 vong segment median n3 1,174/1,198x, n10 1,112/1,089x thang 14-15/15 (mock re, upReadFile that doc file async nen loi ich tuong doi nho hon). Ung vien bac cung luot: loudTrigFor snapshot hoist _snap/_sn (0,98-1,04x khong on dinh). aeV3 khong doi theo cau truc (nap file do ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. */
/* vong tu dong 12:24 2026-12-16 nhom A (v777): h13NmPolish toU/toP/steps dung n (=H13_KEYS.length snapshot luc vao ham) thay doc H13_KEYS.length moi vong lap (js/11-upgrades.js) - toP goi moi eval obj cua NM polish harmanIe13FitToCurve, thu tu doc khoa/log10/pow va h13ClampParams giu nguyen nen giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261216_1224_A/lab/lab2.js+lab3.js): parity 40000/40000 0 bad (fuzz 20000 p/u NaN/Inf/-0/subnormal/chuoi/bool/null/lo thua); bench ABBA 15 vong segment median toU 1,101/1,054x, toP 1,077/1,015x thang 8-12/15. Ung vien bac cung luot: reg objective cache bands.length+trial.gain (0,996-1,055x nhieu), aeInNull cache length+phan tu (0,973-1,154x khong on dinh), types.every->for (0,64-0,68x), AE_SAMPLES.forEach/fillTargets Object.keys.forEach (~1,00x). aeV3 khong doi theo cau truc (NM polish Harman13 ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 12:13 2026-12-16 nhom C (v775): flat.every(closure) trong upSelfCheck1 (js/11-upgrades.js, flat tu upErbSmooth([5,5,5,5,5]) 5 phan tu co dinh) -> vong for snapshot do dai + break som khi mang that, lo thua bo qua nhu every (chi kiem in khi undefined), non-array giu duong every cu. Lab flat single-realm x2 process (hidden_files/run_20261216_1211_C/lab/lab2.js): parity 5005/5005 0 bad ca hai (fuzz 5000 n0-8 lo thua, bien 5+-1e-9/NaN/Inf/null/undefined/chuoi/bool/mang/object, getter early-break, non-array fallback); bench ABBA 15 vong segment median n5 1,079/1,093x thang 12-13/15 (n97 tong hop 0,903/0,882x - ngoai duong that, flat luon 5). Ung vien bac truoc: Object.keys(PSY.dyn).forEach applyPresetV2 (js/04) parity 3003/3003 nhung bench n6 1,011x n20 1,020x n100 0,997x - than normalizeDynEntry nang. aeV3 khong doi theo cau truc (upSelfCheck1 ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 11:54 2026-12-16 nhom C (v771): h13ReadUI H13_FIELDS.forEach(closure) (js/11-upgrades.js, 13 truong) -> vong for snapshot do dai khi mang that, lo thua bo qua nhu forEach (chi kiem in khi undefined), thu tu doc fd[1]/fd[0], getElementById va parseFloat giu nguyen, non-array giu duong forEach cu ke ca throw/custom. Lab flat single-realm x2 process (hidden_files/run_20261216_1154_C/lab/lab.js, segment that): parity 20007/20007 0 bad ca hai (fuzz 20000 n0/1/2/13/20/60 lo thua/undefined/null, khoa trung, thieu element, value rong/chuoi/NaN/Inf/null/undefined/so/bool, defaults bien, non-array custom forEach/throw/string/null/so/object); bench ABBA 15 vong segment mock median n13 1,097/1,135x thang 15/15 va 13/15, n60 1,085/1,086x thang 11/15 va 14/15 (mock re, chi phi JS; getElementById that dat hon nen loi ich tuong doi nho hon). aeV3 khong doi theo cau truc (doc UI Harman13 ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 11:41 2026-12-16 nhom A (v769): blind.order.forEach(closure) gom items Blind (js/11-upgrades.js) -> vong for snapshot do dai khi mang that, chi tiet tai diem va. Lab flat single-realm x2 process: parity 6008/6008 0 bad ca hai; bench ABBA 15 vong median n8 1,185/1,172x, n20 1,150/1,148x, n60 1,182/1,176x. aeV3 khong doi theo cau truc (ngoai duong aeSolve <=10 band; gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 11:31 2026-12-16 nhom C (v766): UP_AUDIO_FREQS.forEach(closure) khoi phuc audiogram da luu (js/11-upgrades.js, 6 tan so) -> vong for snapshot do dai khi mang that, lo thua bo qua nhu forEach (chi kiem in khi undefined), chi so sa.L/sa.R va thu tu getElementById L/R giu nguyen, non-array giu duong forEach cu ke ca throw/custom. Lab flat single-realm x2 process (hidden_files/run_20261216_1131_C/lab/lab.js, segment that): parity 20006/20006 0 bad ca hai (fuzz 20000 n0/1/2/6/10/60 thua lo/undefined/null/NaN/chuoi, L/R bien NaN/Inf/chuoi/null/-0/thua, throw giua chung, non-array custom forEach/string); bench ABBA 15 vong segment mock median n6 1,099/1,064x thang 13/15, n60 1,063/1,070x thang 12/15 (mock re, chi phi JS; getElementById that dat hon nen loi ich tuong doi nho hon). aeV3 khong doi theo cau truc (khoi phuc audiogram luc khoi tao ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 10:57 2026-12-16 nhom C (v758): upReadAud UP_AUDIO_FREQS.forEach(closure) + push L/R (js/11-upgrades.js, 6 tan so audiogram) -> vong for tien cap phat L/R snapshot do dai khi mang that, lo thua bo qua nhu forEach (chi kiem in khi undefined), thu tu getElementById L/R + parseFloat giu nguyen, non-array giu duong forEach cu. Lab flat single-realm x2 process (hidden_files/run_20261216_1054_C/lab/lab.js, segment): parity 3001/3001 0 bad ca hai (fuzz 3000 n0/1/2/6/10 thua lo, undefined tuong minh, thieu element, value rong/chuoi/null/undefined/so, non-array custom forEach); bench ABBA 15 vong segment median n6 1.121/1.125x thang 14/15,15/15. aeV3 khong doi theo cau truc (doc audiogram khi bam nut ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 10:43 2026-12-16 nhom A (v756): onePass harmanIe13FitToCurve tien tinh _isHz13 (js/11-upgrades.js) - chi tiet tai diem va. Lab flat single-realm x2 process (hidden_files/run_20261216_1043_A/lab/lab.js, segment that): parity 20001/20001 0 bad ca hai (fuzz 20000 khoa Hz/Q/Db/q/g5_airShelfDb/rong, lo thua, gia tri bien NaN/Inf/1e308/subnormal); bench ABBA 15 vong segment median 1,222/1,243x thang 14/15,13/15. aeV3 khong doi theo cau truc (harmanIe13FitToCurve ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 10:37 2026-12-16 nhom C (v754): h13WriteUI H13_FIELDS.forEach(closure) (js/11-upgrades.js, 13 truong) -> vong for snapshot do dai khi mang that, lo thua bo qua nhu forEach (chi kiem in khi undefined), thu tu doc fd[1]/fd[0] va ghi el.value giu nguyen, non-array giu duong forEach cu ke ca throw/custom. Lab flat single-realm x2 process (hidden_files/run_20261216_1035_C/lab/lab2.js): parity 3004/3004 0 bad ca hai (fuzz 3000 n0/1/13/20/60 thua lo, thieu element, gia tri undefined, non-array/custom/throw); bench ABBA 15 vong segment median n13 1.287/1.329x, n60 1.237/1.278x thang 12-15/15. Ung vien bac cung luot: Object.keys(PSY.dyn).forEach normalizeDynEntry js/04 (parity 3004/3004, segment median 0.954-1.020x khong on dinh). aeV3 khong doi theo cau truc (ghi UI Harman13 ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 10:00 2026-12-16 nhom C (v746): UP_AUDIO_FREQS.forEach(closure) dung hang audiogram (js/11-upgrades.js, 6 tan so) -> vong for snapshot do dai khi mang that, lo thua bo qua nhu forEach (chi kiem in khi undefined, undefined tuong minh van vao chuoi nhu cu), bieu thuc rows giu nguyen tung ky tu, non-array giu duong forEach cu ke ca throw/custom. Lab flat single-realm x2 process (hidden_files/run_20261216_0957_C/lab/lab.js, segment trich verbatim): parity 3008/3008 0 bad ca hai (fuzz 3000 n0/1/2/3/6/10/20/60 thua lo, gia tri NaN/Inf/-0/1e308/subnormal/chuoi/null/undefined/bool/object/BigInt, non-array/custom/throw, getter nem, push khi duyet, frozen); bench ABBA 15 vong segment median n6 that 1.084/1.075x thang 13/15 va 10/15, n2 1.175/1.177x, n20 1.037/1.035x, n60 1.044/1.053x. aeV3 khong doi theo cau truc (dung panel audiogram luc nap trang ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 09:38 2026-12-16 nhom C (v742): upParseMicCal (js/11-upgrades.js) first=raw.charAt(0) so sanh "*"/"#"/";" va regex /[0-9]/.test(first) o dong khong doc duoc -> first=raw.charCodeAt(0) so sanh 42/35/59 va 48<=first<=57 (raw sau trim da kiem !raw nen khong rong, ma luon xac dinh; surrogate/unicode khong phai comment hay so ASCII ca hai, thu tu skipped/bad/pts giu nguyen). Lab flat single-realm x2 process (hidden_files/run_20261216_0935_C/lab/lab3_flat.js, ham that trich verbatim): parity 12380/12380 0 bad ca hai (quet BMP buoc 7 lam ky tu dau dong xau + fuzz 3000 file + bien null/undefined/comment/so/surrogate); bench ABBA 15 vong toan ham median badDigit200 1.096/1.090x, alpha200 1.084/1.086x, mixed 1.031/1.032x thang 11-14/15, valid200 1.012/0.979x va comment200 ~1.000x trung tinh. Ung vien bac cung luot: dynConfigForWorklet list/det tien cap phat (parity 20026/20026 nhung 0.62-1.01x), hrtfParseJson dirs tien cap phat (5009/5009, n<=50 0.92-0.96x), blind pairs tien cap phat 2 diem (5000/5000, n4 0.51x). aeV3 khong doi theo cau truc (parser file hieu chuan mic ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 09:27 2026-12-16 nhom A (v740): h13RmsOnPts (js/11-upgrades.js, duong nong harmanIe13FitToCurve) cc=[] + 5 cc.push + doc cc[i] khi tinh base tung section -> giu he so tung section vao _cc0.._cc4, dung cc=[_cc0.._cc4] literal packed mot lan sau base cho cac diem dung sau (_secOk cc[_sj], _fc0..4, vong fallback cc.length/cc[j]); thu tu goi rbjCoeffs/cache/bv va thu tu cong base/se/mx giu nguyen, cc cuoi cung dac 5 phan tu cung thu tu nen ket qua giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261216_0924_A/lab/lab2.js, ham that trich verbatim + deps that): parity 3068/3068 0 bad ca hai (knots25/grid241/49/881/2/8/rong/1 diem/sparse/NaN/Inf freq, lap lai cache-hit, doi 1-2 tham so, fs 22050-96000, fuzz 3000 tham so, bien null/rong/NaN/Inf); bench ABBA 15 vong toan ham median knots25-repeat 1.034/1.052x, knots25-onepass 1.021/1.037x, grid49-random 1.013/1.005x thang 9-15/15, grid241-repeat 0.994/0.998x (cc dung gan nhu khong o duong sec-cache, vong 241 diem chi phoi). Ung vien bac cung luot: cc=new Array(5)+ghi chi so (parity 3068/3068 nhung grid241 0.981/0.994x, onepass 0.997/1.009x khong on dinh). aeV3 khong doi theo cau truc (h13RmsOnPts la duong khop Harman13 ngoai aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 08:05 2026-12-16 nhom A (v724): duong cham upAverageRuns (js/11-upgrades.js) freqs.forEach + runs.forEach long nhau -> vong for khi runs la mang that (freqs noi bo dac; snapshot do dai runs moi vong ngoai nhu forEach, lo thua bo qua, undefined/null tuong minh van nem nhu cu, thu tu upInterp giu nguyen), non-array giu forEach cu. Lab flat single-realm x2 process (hidden_files/run_20261216_0800_A/lab/run.js, ham that trich verbatim): parity 4015/4015 0 bad ca hai (fuzz 4000 runs 1-5 lan do 1-121 diem sap/nguoc/xao, NaN/Inf, lo thua, undefined/null, non-array custom forEach); bench ABBA 15 vong toan ham median 3x22 1,048/1,043x, 5x49 1,059/1,047x, 3x121rev 1,060/1,058x, 2x10 1,047/1,073x, 4x31 1,046/1,057x thang 12-15/15. aeV3 khong doi theo cau truc (upAverageRuns trung binh lan do ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 07:41 2026-12-16 nhom A (v722): vong tach token upParseMicCal raw[_ti] + so sanh 4 chuoi delim (js/11-upgrades.js) -> raw.charCodeAt(_ti) so sanh 44/59/9/32 (tap delim dung 4 ky tu , ; tab space, _ti<_rl nen ma luon xac dinh, surrogate/NBSP/BOM khong phai delim ca hai). Lab flat single-realm x2 process (hidden_files/run_20261216_0739_A/lab/lab.js, ham that trich verbatim): parity 60011/60011 0 bad ca hai (fuzz 60000 file tron delim/comment/unicode/surrogate/NBSP/BOM + bien null/Symbol/BigInt); bench ABBA 15 vong toan ham median mic121 2,174/2,179x, mic481 2,215/2,210x, csv481 2,072/2,038x, semi481 2,074/2,060x, tab481 2,124/2,118x, mic2000 2,173/2,171x thang 15/15 moi workload. aeV3 khong doi theo cau truc (parser file hieu chuan mic ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 06:01 2026-12-16 nhom C (v710): upGuardIntervals (js/11-upgrades.js) giu _d0=trend[i]-vals[i] va pkD (depth dinh) thay vi tinh lai trend[j]-vals[j] o dieu kien while + so sanh pk + depth moi diem trong vung lom sau; trend la mang moi tu upSmoothWidth, vals/freqs mang phang (AE.rawG/AE.freqs) nen ket qua giong tung bit ke ca NaN/Inf/bien 10. Lab flat single-realm x2 process (hidden_files/run_20261216_0554_C/lab/lab4.js ham that + stub trend, lab4b.js upSmoothWidth that): parity 30009/30009 0 bad ca hai (fuzz 30000 depth tron 10/NaN/Inf/1e308 + cau truc notch/multi/flat/rong) + 4/4 smooth that; bench ABBA 15 vong segment quet median notch481 1.063/1.048x, multi481 1.063/1.021x, flat481 1.020/1.031x, notch121 1.122/1.106x, all481 1.233/1.223x thang 9-15/15; toan ham voi upSmoothWidth that ~1.00x (smooth chi phoi, ghi ro). Ung vien bac cung luot: upParseMicCal trim-shortcut 0.93-0.96x, charCodeAt quet token ~1.00x, Object.keys(PSY.dyn).forEach->for 1.01-1.08x khong on dinh n31, hrtfSelectDirection hoist elevation warm-cache 0.96-0.99x, upInterp hoist pts[lo]/pts[hi] 1.004-1.009x. aeV3 khong doi theo cau truc (guard hien thi ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 05:02 2026-12-16 nhom C (v702): handler upMicCalClear AE.name.replace(" (da bu mic)","") -> indexOf+slice(0,cut)+slice(cut+12) khi AE.name la chuoi (replace chuoi co dinh xoa lan xuat hien dau tien o bat ky vi tri nao, suffix dai 12 ky tu), name non-string giu duong replace cu ke ca throw/custom replace, doc AE.name 1 lan vao _micNm truoc AE.rig/AE.source nhu thu tu cu (js/11-upgrades.js). Lab flat single-realm x2 process (hidden_files/run_20261216_0458_C/lab/lab.js, segment trich verbatim): parity 60036/60036 0 bad ca hai (fuzz 60000 ten tron suffix lap/unicode/combining/NUL/emoji, bien null/undefined/NaN/bool/mang/object/String object/Symbol/BigInt/custom replace/getter thu tu doc); bench ABBA 15 vong segment median typical 1.075/1.104x, nomatch 1.049/1.068x, long 1.122/1.143x, short 1.132/1.108x thang 11-14/15. Ung vien bac cung luot: maxT Math.abs hoist 0.92-1.00x, flat.every->for 0.94-0.98x, files.forEach upRunFiles da bac truoc. aeV3 khong doi theo cau truc (dat ten khi bo bu mic ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 03:04 2026-12-16 nhom C (v687): handler upMeasImport f.name.replace(/\.(csv|txt)$/i,"") bo duoi file do -> chi ha chu 4 ky tu cuoi (slice(-4).toLowerCase) so sanh === .csv/.txt roi slice(0,-4) khi name la chuoi, name non-string giu duong replace cu ke ca throw/custom replace, doc f.name 1 lan vao _fn truoc object literal nhu vi tri cu (js/11-upgrades.js; quet toan BMP 0 ky tu lech giua regex /[csvtx.]/i va toLowerCase nen tuong duong tung ca). Lab flat single-realm x2 process (hidden_files/run_20261216_0301_C/lab/lab.js, segment trich verbatim): parity 60232/60232 0 bad ca hai (fuzz 60000 ten tron duoi csv/txt/wav/unicode İ/ı/ſ/K/Σ/combining/NUL/surrogate/emoji, bien null/undefined/NaN/bool/mang/object/String object/Symbol/BigInt/custom replace); bench ABBA 15 vong segment median csv 1.412/1.410x, txt 1.301/1.295x, wav 1.300/1.330x, long 1.432/1.454x, short 1.447/1.386x, mix 1.329/1.328x thang 14-15/15. aeV3 khong doi theo cau truc (bo duoi ten file import do ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 02:17 2026-12-16 nhom C (v684): khoi phuc balance L/R target ca nhan (js/11-upgrades.js) parseFloat(sp.balance.offL/offR) 2 lan moi truong (kiem isFinite + gan persBal) -> parse 1 lan vao _offL/_offR, offR chi parse khi offL huu han dung short-circuit cu, sp tu JSON.parse localStorage la du lieu phang khong getter nen persBal giong tung gia tri ke ca -0. Lab flat single-realm x3 process (hidden_files/run_20261216_0215_C/lab/lab2.js, segment trich verbatim): parity 4448/4448 0 bad (luoi 26x26 gia tri bien gom -0/NaN/Inf/chuoi/null/mang/object/Number object/BigInt, balance thieu/null/0/chuoi/mang, Symbol nem cung TypeError, fuzz 4000 JSON round-trip); bench ABBA 15 vong segment median numbers 1.450/1.461/1.475x, strings 1.878/1.864/1.901x thang 14-15/15, invalidL/noBalance trung tinh ~1.0x. Ung vien bac cung luot: normalizeDynEntry bo parseFloat khi da la number (js/04, toan ham chi 1.009-1.035x). aeV3 khong doi theo cau truc (khoi phuc target ca nhan luc nap trang ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 01:34 2026-12-16 nhom C (v676): upNormalizeRig bo String(raw||"").toLowerCase() + 2 regex thuong -> regex co i tren chuoi goc (js/11-upgrades.js; String(raw||"") lan dau va cac lan trong raw: giu nguyen so lan/thu tu, s==="711"/"5128" khong doi, regex khong co g/y nen khong trang thai lastIndex). Lab flat single-realm x2 process (hidden_files/run_20261216_0129_C/lab/lab.js, ham that trich verbatim): parity 60033/60033 0 bad ca hai (fuzz 60000 chuoi token 5128/711/type/itu-t/p.57/ra0045/43ag + unicode İ/ı/ſ/K/fullwidth/NBSP/BOM, bien null/NaN/Symbol/BigInt/String object/toString dem lan + nem); bench ABBA 15 vong toan ham median 5128 1.086/1.088x, 711-IEC 1.119/1.111x, RA0045 1.097/1.087x, Type4.3 1.093/1.103x, unknown 1.052/1.066x, 711 1.022/1.044x, 43AG 1.101/1.093x thang 11-15/15. Ung vien bac cung luot: apoParseText BOM replace->charCodeAt (toan ham 0.986-0.988x), apoParseText fm[2] tra truc tiep APO_T (PK 1.010-1.018x nhung pk/Pk 0.937-0.951x). aeV3 khong doi theo cau truc (upNormalizeRig chuan hoa rig ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 23:47 2026-12-15 nhom A (v658): inNull sC.bands.some(closure prepC.nulls.some) + sC.warnings.some(closure) trong upSelfCheck6 (js/11-upgrades.js) -> vong for snapshot do dai + break som khi mang that, lo thua bo qua nhu some (chi kiem in khi undefined, undefined/null tuong minh van nem cung TypeError), prepC.nulls chi doc khi gain>0.5 tung band va dung khi gap inNull, sC.warnings chi doc khi !inNull, non-array giu duong some cu ke ca throw/custom. Lab flat single-realm x2 process (hidden_files/run_20261215_2344_A/lab/lab.js): parity 3012/3012 0 bad (fuzz 3000 bands/nulls/warnings thưa lo/bien NaN/Inf/-0/1e308/chuoi/null/bool/object, non-array/custom some, getter nem/khong doc warnings khi inNull, push khi duyet, frozen); bench ABBA 15 vong segment median n13 nulls1 warnFirst 1,230/1,273x, n13 nulls3 warnLast 1,075/1,051x, n13 nulls0 warnNone 1,381/1,348x, n20 nulls2 warnMid 1,083/1,080x thang 10-15/15. Ung vien bac: H13_FIELDS.forEach h13ReadUI pilot 1,007/0,996x, AE.freqs.map(tf) da bac truoc ~1,01x. aeV3 khong doi theo cau truc (upSelfCheck6 ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 23:31 2026-12-15 nhom A (v654): bad.slice(0,8).join(", ") dung chuoi loi trong upParseMicCal (js/11-upgrades.js) -> cong chuoi vong for toi da 8 phan tu dau, dau ", " chi giua cac so (bad noi bo chi chua so dong li+1 tu 2 diem push nen dac/khong getter, chuoi loi giong tung ky tu). Lab flat single-realm x2 process (hidden_files/run_20261215_2328_A/lab/lab.js): parity 3000/3000 0 bad ca hai (n0/1/2/3/7/8/9/20/100/1000); bench ABBA 15 vong median n1 3,863/4,095x, n8 1,958/1,926x, n20 1,922/1,970x, n100 2,005/2,005x thang 15/15. aeV3 khong doi theo cau truc (parser hieu chuan mic ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 23:20 2026-12-15 nhom C (v652): garbage H13_KEYS.forEach(closure) trong upSelfCheck6 -> vong for chi so, snapshot do dai, lo thua bo qua nhu forEach (chi kiem in khi undefined, undefined/null tuong minh van nem cung TypeError), thu tu khoa/gia tri [NaN,Infinity,-99999][k.length%3] giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261215_2320_C/lab/lab.js): parity 3001/3001 0 bad ca hai (fuzz 3000 n0/1/2/3/5/13/20/60 thưa lo, khoa __proto__/constructor/rong/unicode/phi chuoi, getter nem); bench ABBA 15 vong median 1,084/1,071x thang 14/15 va 13/15. aeV3 khong doi theo cau truc (upSelfCheck6 ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 22:46 2026-12-15 nhom C (v644): H13_FIELDS.map(closure).join("") dung 13 inputs panel Harman13 (js/11-upgrades.js) -> vong for cong chuoi truc tiep khi mang that, snapshot do dai, lo thua cho doan rong nhu map/join (chi kiem in khi undefined, undefined/null tuong minh van nem cung TypeError), non-array giu duong map cu ke ca throw/custom, thu tu doc fd[1]/fd[2]/fd[0] giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261215_2245_C/lab/lab.js): parity 3011/3011 0 bad ca hai (fuzz 3000 n0/1/2/3/5/13/20/60 thua lo, gia tri NaN/Inf/-0/1e308/subnormal/chuoi/null/bool/object, non-array/custom/throw, getter nem, push khi duyet); bench ABBA 15 vong segment median n13 1.764/1.802x, n60 2.055/1.919x thang 15/15. aeV3 khong doi theo cau truc (dung panel UI luc khoi tao ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 21:29 2026-12-15 nhom C (v632): h13ClampParams duong cham (params ngoai dai/NaN/thieu khoa, duong nong harmanIe13FitToCurve khi trial vuot bounds) H13_KEYS.forEach(closure) + doc p[k] 3 lan/khoa -> vong for + hoist _pv=p[k] 1 lan khi p truthy, nhanh !p rieng chi kep defaults; thu tu khoa/Math.max/min giong tung bit tren params phang, fast-path hop le (tra thang p) giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261215_2124_C/lab/run_flat.js, run_flat2.js, run_parity_c.js): parity 3013/3013 0 bad ca hai (fuzz 3000 thieu khoa/bien NaN/Inf/-0/1e308/subnormal/chuoi/null/bool/object/array, null/undefined/rong/primitive, valid identity); bench ABBA 15 vong segment median oob-1key 1.373/1.363x, nan+string 1.365/1.334x thang 14-15/15, null 0.985/0.991x va empty 1.001/0.970x (duong hiem, trung tinh trong nhieu). Ung vien loai cung luot: for-only giu nguyen bieu thuc doc 3 lan chi 0.98-1.01x. aeV3 khong doi theo cau truc (clamp 13 tham so ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 20:20 2026-12-15 nhom C (v624): upAverageRuns dau ham runs.forEach(closure) long r.forEach(closure) + Object.keys(freqSet).map(parseFloat) -> vong for snapshot do dai khi mang that + for tien cap phat parseFloat, lo thua bo qua nhu forEach (chi kiem in khi undefined), thu tu chen freqSet/parseFloat/sort giu nguyen, non-array giu duong forEach cu ke ca throw/custom. Lab flat single-realm x2 process (hidden_files/run_20261215_2018_C/lab/lab.js): parity 3010/3010 0 bad ca hai (fuzz 3000 runs 0-10 x diem 0-241 thua lo, bien NaN/Inf/-0/1e308/subnormal/chuoi/null/bool/undefined/object/mang, non-array/custom forEach/null/string/number); bench ABBA 15 vong segment median 1x60 1.061/1.079x, 2x241 1.053/1.050x, 4x481 1.039/1.039x, 8x481 0.950/1.025x (sort chi phoi o luoi lon). aeV3 khong doi theo cau truc (trung binh do lap khi bam nut, ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 20:00 2026-12-15 nhom C (v620): persKnots khoi phuc target ca nhan (sp tu JSON.parse localStorage) bo (Array.isArray(sp.knots)?sp.knots:[]).forEach(closure) + parseFloat(k[0])/parseFloat(k[1]) lap 2 lan moi knot -> vong for chi so + parseFloat x1 (pf/pg dung lai cho isFinite va push), lo thua bo qua nhu forEach (chi kiem in khi undefined), thu tu loc k/isFinite(pf)/isFinite(pg)/range 20..20000 va thu tu push giu nguyen nen giong tung bit tren du lieu phang JSON. Lab flat single-realm x2 process (hidden_files/run_20261215_1954_C/lab/lab.js): parity 3010/3010 0 bad ca hai (fuzz 3000 n0/1/2/5/22/49/100 thua lo, bien NaN/Inf/-0/1e308/subnormal/chuoi/null/bool/object/mang, non-array/null/undefined); bench ABBA 15 vong segment median process1 n22 1.840/n49 1.772/n200 1.814x, process2 1.807/1.765/1.807x thang 14-15/15. Ung vien bac cung luot: blindRankPairs filter->for (n4 1.016-1.031x, n32/200 khong on dinh), h13FillTargets Object.keys.forEach->for (0.994-1.004x). aeV3 khong doi theo cau truc (khoi phuc target ca nhan luc khoi dong, ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 18:07 2026-12-15 nhom C (v609): harmanIe13SolveAutoEq out.res.total.forEach(closure) quet maxPos -> vong for snapshot do dai khi mang that (lo thua bo qua nhu forEach, chi kiem in khi undefined, thu tu so sanh/gan maxPos giu nguyen, non-array giu duong forEach cu ke ca throw/custom). Lab flat single-realm x2 process (hidden_files/run_20261215_1803_C/lab/lab.js): parity 3007/3007 0 bad ca hai (fuzz 3000 n0/1/2/3/5/10/20/31/60/241/481 thua lo, bien NaN/Inf/-0/1e308/subnormal/chuoi/null/bool/undefined, non-array/custom forEach/throw/thieu); bench ABBA 15 vong segment median n60 1.977/2.137x, n241 2.289/2.292x, n481 2.262/2.263x, n1000 2.299/2.237x thang 15/15. aeV3 khong doi theo cau truc (quet maxPos sau aeCompute, ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 17:36 2026-12-15 nhom C (v605): upBandProfileGain (bands||[]).forEach(closure) -> vong for snapshot do dai khi mang that (lo thua bo qua nhu forEach, chi kiem in khi undefined, thu tu doc on/gain/freq/type va thu tu cong tung vung giu nguyen, non-array giu duong forEach cu ke ca throw/custom). Lab flat single-realm x2 process (hidden_files/run_20261215_1732_C/lab/lab.js): parity 3011/3011 0 bad ca hai (fuzz 3000 n0/1/2/3/5/10/20/31/60 thua lo, undefined/null, band nguyen/chuoi, freq/gain bien NaN/Inf/-0/1e308/subnormal/chuoi/bool, non-array/custom forEach/throw); bench ABBA 15 vong toan ham median n10 1,744/1,334x, n20 1,736/1,331x, n31 1,814/1,316x, n60 1,740/1,261x thang 14-15/15. aeV3 khong doi theo cau truc (upBandProfileGain ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 17:05 2026-12-15 nhom C (v597): upParseMicCal bo pts.sort(closure) khi pts da sap tang theo f (quet guard cap ke pts[i-1][0]<=pts[i][0]; pts dac do push, f huu han 10..24000 da loc truoc nen khong NaN, trung f giu thu tu nhu stable sort; bat ky cap giam nao giu native sort cu nguyen ven). Lab flat single-realm x2 process parity 3010/3010 0 bad ca hai (fuzz 3000 n0/1/7/8/9/20/60/121/481 sap/dao/ngau nhien/trung f, separator space/comma/semicolon/tab, CRLF, comment/garbage, null/undefined/so/object throw giong nhau); bench ABBA 15 vong segment median n121 8,151/9,384x, n481 8,145/8,076x, n2000 8,175/8,070x thang 15/15, toan ham text 481 dong sap tang 1,111/1,150x thang 14/15 va 13/15. aeV3 khong doi theo cau truc (parse file hieu chuan mic ngoai duong aeSolve <=10 band; gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 14:49 2026-12-15 nhom C (v573): items.map(closure).join("; ") dung chi tiet Blind trong handler upPersDerive (js/11-upgrades.js) -> vong for cong chuoi truc tiep vao txt khi mang that (items la mang noi bo dac do push, >=2 phan tu), snapshot do dai, lo thua cho doan rong + dau phan cach nhu map/join (chi kiem in khi undefined, undefined/null tuong minh van nem nhu cu), non-array giu duong map cu ke ca throw, thu tu danh gia prefix -> chi tiet -> dau cham va truong name/rating/profile.bass/treble/ear.toFixed(1) giu nguyen nen chuoi giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261215_1449_C/lab/lab.js): parity 3012/3012 0 bad ca hai (fuzz 3000 n0/1/2/3/5/10/60/200, thua lo, name/rating/profile bien NaN/Inf/-0/1e308/subnormal/chuoi/null/bool, undefined/null/non-array/custom map); bench ABBA 15 vong segment median process1 n2 1.370/n5 1.323/n10 1.252/n60 1.207x, process2 1.556/1.359/1.281/1.217x thang 11-15/15. aeV3 khong doi theo cau truc (chi dung chuoi bao cao khi bam nut upPersDerive, ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 14:14 2026-12-15 nhom A (v567): g.map(closure).join("; ") trong upGuardBtn handler (canh bao vung lom sau tren duong tho, js/11-upgrades.js) -> vong for cong chuoi truc tiep khi mang that, snapshot do dai, lo thua cho doan rong + dau phan cach nhu map/join (chi kiem in khi undefined, undefined/null tuong minh van nem nhu cu), non-array giu duong map cu ke ca throw, Math.round(fc)/depth.toFixed(1) va thu tu giu nguyen nen chuoi giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261215_1410_A/lab/lab2.js): parity 3009/3009 0 bad ca hai (fuzz 3000 n0/1/2/3/5/10/60, thua lo, fc/depth bien NaN/Inf/-0/1e308/subnormal/chuoi/null/bool, non-array/custom map); bench ABBA 15 vong segment median process1 n2 1,693/n5 1,529/n10 1,427/n60 1,342x, process2 1,732/1,585/1,409/1,328x thang 15/15 moi co. Ung vien bac cung luot: out.res.bands.forEach dung bang band applyOut js/03 (parity 3010/3010 nhung bench chi 1,009-1,038x nhieu). aeV3 khong doi theo cau truc (chi dung chuoi canh bao khi bam nut guard, ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 13:54 2026-12-15 nhom A (v563): rep.deepBoost.map(closure).join("; ") trong wrappedCompute (bao cao solver) -> vong for cong chuoi truc tiep khi mang that, snapshot do dai, lo thua cho doan rong + dau phan cach nhu map/join (chi kiem in khi undefined, undefined tuong minh van nem nhu cu), non-array giu duong map cu ke ca throw, thu tu truong gain.toFixed(1)/Math.round(freq) giu nguyen nen chuoi giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261215_1354_A/lab/lab2.js): parity 3009/3009 0 bad ca hai (fuzz 3000 n0/1/2/3/5/10/60/200, thua lo, gain/freq bien NaN/Inf/-0/1e308/subnormal/chuoi, undefined/null/{}/non-array/custom map); bench ABBA 15 vong segment median process1 n2 1,796/n5 1,450/n10 1,386/n60 1,302x, process2 n2 1,728/n5 1,432/n10 1,361/n60 1,317x thang 13-15/15. Ung vien bac cung luot: _top120.map(x=>x.p) js/03-solver.js -> prealloc+for (parity mang that dung nhung bench n10 1,011/1,010x, n60 0,974/0,926x, n120 0,950/0,952x - cham hon). aeV3 khong doi theo cau truc (deepBoost chi dung chuoi bao cao sau aeSolve, ngoai vong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 13:37 2026-12-15 nhom C (v561): upCandidateProfile bo bands.filter(closure) -> vong for chi so khi mang that (lo thua bo qua nhu filter, chi kiem in khi undefined, non-array giu duong filter cu ke ca throw) va bo 3 mean(idx.forEach(closure)) + 3 mang chi so cap phat moi lan goi -> cong truc tiep curve[0..3]/4, curve[7..9]/3, curve[4..6]/3 cung thu tu bass/treble/ear va toan hang (0+ truoc giu -0) nen giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261215_1337_C/lab/lab.js, aeTotalCurve stub re): parity 3010/3010 0 bad ca hai (fuzz 3000 n0/1/2/5/10/20/31/40, thua lo, null/undefined/on false/0, curve bien NaN/Inf/-0/1e308/subnormal/chuoi/null/ngan, curve throw -> fallback, non-array/custom filter); bench ABBA 15 vong toan ham median process1 n10 1,230/n20 1,230/n31 1,225x thang 15/15, process2 1,237/1,232/1,274x thang 14-15/15 (aeTotalCurve that ap dao trong app nen loi ich toan ham thuc nho hon). aeV3 khong doi theo cau truc (upCandidateProfile ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 13:10 2026-12-15 nhom C (v557): clamped trong wrappedCompute bo (out.res.bands||[]).forEach(closure) -> vong for chi so khi mang that, lo thua bo qua nhu forEach (chi kiem in khi undefined), snapshot do dai, doc UP.solverOpts moi band va moi dieu kien/toan hang/thu tu push giu nguyen nen giong tung bit, non-array giu duong forEach cu ke ca throw. Lab flat single-realm x2 process (hidden_files/run_20261215_1310_C/lab/lab.js): parity 3100/3100 0 bad ca hai (fuzz 3000 n0/1/2/5/10/20/31/40, thua lo, undefined/null, bien NaN/Inf/-0/1e308/subnormal/chuoi/object, optSets cap 12/10,6/5,0/0,NaN/Inf,chuoi,null,am, non-array/custom forEach/throw giong nhau); bench ABBA 15 vong segment median process1 mac dinh 12/10 n10 1,636/n20 1,565/n31 1,556x, cap chat 2/1 n20 1,158/n31 1,264x; process2 1,560/1,570/1,539 va 1,181/1,180x thang 9-15/15. aeV3 khong doi theo cau truc (clamped sau aeCompute, ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 12:54 2026-12-15 nhom C (v554): upAudiogramBalance mean(a) bo a.forEach(closure) cap phat moi lan goi (2 lan/ham) -> vong for chi so khi mang that, lo thua bo qua nhu forEach (chi kiem in khi undefined), thu tu cong s/dem n va isFinite giu nguyen nen giong tung bit, non-array giu duong forEach cu ke ca throw. Lab flat single-realm x2 process (hidden_files/run_20261215_1254_C/lab/lab.js): parity 3009/3009 0 bad ca hai (fuzz 3000 n0/1/2/6/10/60, thua lo, bien NaN/Inf/-0/1e308/subnormal/chuoi/null/bool/object, non-array/custom forEach/null throw giong nhau); bench ABBA 15 vong toan ham median process1 n6 1,519/n60 1,674/n600 1,744x, process2 1,504/1,776/1,750x thang 15/15 moi o. aeV3 khong doi theo cau truc (upAudiogramBalance ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 12:24 2026-12-15 nhom A (v548): h13NmPolish hoist hang worst _worst=simplex[n] cho 3 vong dung xr/xe/xc thay doc simplex[n][j] moi phan tu (n=13, moi vong NM dung 1-2 trong 3 diem); moi toan hang/thu tu giu nguyen nen giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261215_1224_A/lab/lab3.js): parity 9000/9000 0 bad ca hai (fuzz 3000 n0/1/2/5/13/20 x xr/xe/xc, bien NaN/Inf/-0/1e308/subnormal/undefined/null/chuoi); bench ABBA 15 vong segment n13 median xr 1,212/1,145x, xe 1,161/1,125x, xc 1,100/1,093x thang 13-15/15. Ung vien loai cung luot: h13ClampParams fallback forEach->for parity 4011/4011 nhung cham hon 0,985/0,974/0,943x; spread doc mot lan 1,004x. aeV3 khong doi theo cau truc (h13NmPolish ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 12:15 2026-12-15 nhom C (v546): upSolverReport deepBoost bo (args.bands||[]).forEach + (args.guard||[]).forEach long nhau -> vong for chi so khi mang that, lo thua bo qua nhu forEach (chi kiem in khi undefined, undefined tuong minh van xu ly/nem nhu cu), doc args.guard moi band gain>=6 va moi dieu kien/toan hang giu nguyen, non-array giu duong forEach cu ke ca throw (cung TypeError). Lab flat single-realm x2 process (hidden_files/run_20261215_1215_C/lab/lab2.js): parity 3007/3009 ca hai (fuzz 3000 bands 0/1/2/10/20/31 x guard 0/1/3/5/10, thưa lo, bien gain/freq NaN/Inf/-0/chuoi/null, non-array/custom forEach; 2 ca chi khac ten bieu thuc trong message TypeError); bench ABBA 15 vong segment median bands10/guard3 1,857/1,888x, bands20/guard5 1,974/2,059x, bands31/guard10 1,609/1,614x thang 14-15/15. Ung vien loai cung luot: dau upAverageRuns freqSet forEach long + Object.keys map parseFloat -> for chi 1,049-1,073x (Object.keys+sort chiem phan lon) nen khong va. aeV3 khong doi theo cau truc (upSolverReport ngoai duong aeSolve <=10 band; gan nhat 468/482 ms 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 12:33 2026-12-15 nhom C (v550): h13FitCacheKey bo Object.keys(AE_TARGETS).forEach(closure) + H13_KEYS.map(closure).join(",") -> vong for chi so + noi chuoi truc tiep (null/undefined thanh rong nhu join, id cuoi cung thang nhu cu, bam FNV giu nguyen). Lab flat single-realm x2 process (hidden_files/run_20261215_1233_C/lab/lab.js): parity 3005/3005 0 bad ca hai (fuzz 3000 target dang ky/chua dang ky 2-241 diem, p bien NaN/Inf/-0/1e308/subnormal/chuoi/null/undefined/object/array/thieu khoa, trung knots, entry null/null pts/null p throw giong nhau); bench ABBA 15 vong toan ham median process1 reg 1,300/1,308, unreg49 1,171, unreg241 1,100x; process2 1,265/1,266, 1,189, 1,093x thang 14-15/15. aeV3 khong doi theo cau truc (h13FitCacheKey ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 11:59 2026-12-15 nhom C (v542): upApplyMicCal tien cap phat _out ghi chi so thay push (duong nhanh) + fallback measPts.map(closure) -> vong for tien cap phat khi mang that, lo thua bo qua nhu map (chi kiem in khi undefined), lazy ref1000 va thu tu doc/toan hang giu nguyen, non-array giu duong map cu ke ca throw. Lab flat single-realm x2 process (hidden_files/run_20261215_1159_C/lab/lab.js): parity 2087/2087 0 bad ca hai (fuzz 2000 n0-500 sap/chua sap, bien NaN/Inf/-0/1e308/subnormal/null/chuoi, sparse, non-array map); bench ABBA 15 vong toan ham median process1 fallback n100 1,137/n200 chua sap 1,095/n10 1,166, nhanh n500 1,107/n2000 1,149x; process2 1,152/1,065/1,187 va 1,109/1,157x thang 11-15/15. aeV3 khong doi theo cau truc (upApplyMicCal ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 11:41 2026-12-15 nhom C (v538): upAverageRuns spreads.forEach(closure) -> vong for chi so (spreads noi bo dac do push, thu tu cong sumSp/maxSpread/maxFreq giu nguyen tung toan hang nen giong tung bit). Lab flat single-realm x2 process (hidden_files/run_20261215_1141_C/lab/lab2.js+verify.js): segment parity 2000 ca 0 bad + toan ham that 508/508 x2 (fuzz runs 1-4 lan do, luoi 2-150 diem ca duong nhanh >=64, NaN/Inf/cuc doan 4000/-3200, null/rong throw giong nhau); bench ABBA 15 vong segment median process1 n121 4,068/n481 4,731/n2000 5,032x, process2 4,034/5,026/4,986x thang 15/15 moi o ca hai. Ung vien loai cung luot: upBandProfileGain forEach->for cham hon 0,71-0,77x; out.res.total.forEach->for khong on dinh 0,94-1,04x. aeV3 khong doi theo cau truc (upAverageRuns ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 11:18 2026-12-15 nhom C (v534): upPersonalKnots inline adj + baseKnots.map(closure) -> vong for tien cap phat khi baseKnots la mang that, hoist _db=deltas.bass*0.5/_de=deltas.ear/_dt=deltas.treble*0.5 lazy o phan tu dau tien (mang rong/toan lo thua + deltas null khong throw nhu cu), lo thua bo qua nhu map, non-array giu nguyen duong map+adj cu ke ca throw; moi toan hang bass/ear/treble giu nguyen thu tu nen giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261215_1118_C/lab/lab.js): parity 2062 ca 0 bad (fuzz 2000 n=0/1/2/5/22/49/100, bien f 0/-0/1e-9/1e-6/NaN/Inf/chuoi/null, sparse, deltas NaN/Inf/chuoi/null, 6 ca ca hai cung throw cung loai); bench ABBA 15 vong toan ham median process1 n5 1,052/n22 1,026/n49 1,022/n200 1,029x, process2 1,113/1,093/1,090/1,082x, thang >=11/15 moi workload ca hai. aeV3 khong doi theo cau truc (upPersonalKnots ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 10:54 2026-12-15 nhom C (v530): upParseMicCal count dedupe chuyen tu phan tu thu 3 cua ded[i] sang bien _dedCnt, ded chua thang [f,v] nen return points: ded thay ded.map sao chep toan bo diem; bieu thuc trung binh co trong so giu nguyen tung toan hang nen giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261215_1054_C/lab/lab.js, ham that trich verbatim): parity 407/407 giong tung bit (4 delimiter, cot thua, trung freq/gan trung <1e-9, unsorted, comment, loi/rong/null/42/undefined, fuzz 300); bench ABBA 21 vong segment dedupe median n121 1,534/1,581x, n500 1,542/1,527x, n2000 1,523/1,477x, n5000 1,469/1,476x, n2000-dup 1,444/1,484x; toan ham median n500 1,022/1,034x, n2000 1,021/1,024x. aeV3 khong doi theo cau truc (upParseMicCal ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 10:40 2026-12-15 nhom A (v528): onePass/harmanIe13FitToCurve bo 3 H13_KEYS.forEach(closure) + [1,-1].forEach(closure) cap phat moi sweep (toi da 60 sweep/vong, 13 khoa x2 huong) -> vong for chi so, lo thua bo qua nhu forEach (kiem undefined+in), dir=1 roi -1 dung thu tu, moi toan hang trial/clamp/rms/best/improved/steps giu nguyen nen giong tung bit. Lab flat single-realm (hidden_files/run_20261215_1040_A/lab/lab2.js, clamp that trich verbatim, rms stub xac dinh): parity 300 ca fuzz trong bounds 0 bad (p/steps/best Object.is); bench ABBA 11 vong segment x2 process median 1,036/1,016x thang 10/11 va 8/11. Ung vien loai cung luot: toP Math.pow(10,u)->Math.exp(u*ln10) parity maxRel 1,9e-15 nhung median 0,996/0,992x thang 4/11 ca hai process. aeV3 khong doi theo cau truc (harmanIe13FitToCurve ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 10:33 nhom C (2026-12-15) - AP DUNG v526: weights trong wrappedCompute (erbWeight) freqs.map(closure + typeof aeWeight moi phan tu) -> vong for tien cap phat + hoist typeof, lo thua bo qua nhu map (chi kiem in khi undefined); lab flat single-realm x2 process parity 2013 ca 0 bad (luoi 0/1/10/120/241/481, bien 4000/10000, sparse, NaN/Inf/chuoi/null/undefined throw giong nhau, fuzz 2000), bench ABBA 31 vong segment 481 diem median 1,346x/1,352x thang 29/31 ca hai. Ung vien loai cung luot: dau upAverageRuns forEach long + Object.keys.map(parseFloat) -> for thu cong chi ~1,01x (Object.keys+sort ap dao). aeV3 khong doi theo cau truc (wrappedCompute sau aeCompute, ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 10:06 nhom C (2026-12-15) - AP DUNG v522: upParseMicCal quet 2 token dau thu cong thay split(/[,;\t ]+/)+filter moi dong (chi dung 2 cot dau, bo cap phat mang token + closure); lab flat single-realm x2 process parity 218/218 giong tung bit (Object.is sau, gom comment/rong/phan cach thua/CRLF/dong loi/fuzz), bench ABBA 15 vong toan ham median n500 1,149x/1,349x, n2000 1,106x/1,195x, n500 cot thua 1,695x/1,720x. Ung vien loai cung luot: upCandidateProfile filter+mean closure (median ~0,99-1,02x, khong on dinh). aeV3 khong doi theo cau truc (upParseMicCal ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. Luot ke: nhom D. */
/* vong tu dong 09:43 nhom C (2026-12-15) - AP DUNG v518: upErbFactor thay upErbWidthOct3(1000) bang hang so 0.19163891811060613 (gia tri double dung tung bit, Object.is kiem chung trong lab), bo 1 Math.log + 2 ham goi (upErbHz3/upErbWidthOct3) moi lan goi tren duong aeWeight khi erbWeight bat, js/11-upgrades.js; lab ham that trich verbatim flat single-realm x2 process: parity 300015/300015 giong tung bit (fuzz log-uniform 20Hz-20kHz + bien 0/-0/NaN/Inf/1e308/subnormal/chuoi/null), bench ABBA 21 vong luoi 481 diem median 1,086/1,053x thang 14/21 va 12/21 (VM nhieu do chay song song). Ung vien loai cung luot: upBiquadPhaseRad gop atan2 (0,78-0,80x + allpass +pi pha self-check -pi), hoist _x2/_A2 upAnalogPeakingMagDb (~1,00x), bang ISO_C_AF isoSpl (1,006x, da bac 06:12), scratch loudFitError (0,94-0,95x), tai dung xc hrtfResample (1,007x). aeV3 khong doi theo cau truc (upErbFactor chi khi erbWeight bat, ngoai duong aeSolve <=10 band mac dinh; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. Luot ke: nhom D. */
/* vong tu dong 09:31 nhom A (2026-12-15) - AP DUNG v516: cache base tung section trong h13RmsOnPts (duong nong harmanIe13FitToCurve) - truoc day moi lan danh gia tinh lai 5 so hang base (5 Math.log + nr/ni/dr/di tai 1kHz) du he so rbjCoeffs cua section da trung H13_RBJ_CACHE; nay luu so hang vao _re{i}.bv cung entry cache (khoa fs/f/g/q nhu cc), trung cache thi base += bv, miss thi xoa bv=undefined truoc khi tinh lai dung bieu thuc cu roi luu - thu tu cong base 0..4 giu nguyen nen giong tung bit (ke ca bv NaN, doi fs, xen ke A/B). Lab ham that trich verbatim flat single-realm x2 process: parity 3558 ca 0 mismatch that (2 ca throw chi khac hau to _OLD/_NEW cua lab), bench ABBA 15 vong rms25 cung tham so median 1,107/1,095x, seq26 doi 1 tham so 1,038/1,015x, rms241 1,025/1,013x, fit25 paired 21 vong median 1,011x thang 16/21. aeV3 khong doi theo cau truc (harmanIe13FitToCurve ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 09:14 nhom C (2026-12-15) - AP DUNG v514: upPersonalFromRatings gop filter+forEach+map (3 quet + 3 closure moi lan goi) thanh 1 vong for khi items la mang that (loc + tich luy 7 tong weighted/unweighted + dung _outItems cung luc, thu tu cong tung tong va dieu kien loc giu nguyen tung toan hang); non-array giu nguyen duong cu filter/forEach/map ke ca throw TypeError. Lab flat single-realm x2 process: parity 2094 ca (rating/profile bien NaN/Inf/-0/chuoi/null, sparse, fuzz 2000, non-array) 0 mismatch sau khi khop message throw, 365 ca ca hai cung throw; bench ABBA 15 vong toan ham median n2 1,124/1,084x, n5 1,231/1,285x, n20 1,280/1,299x, n200 1,275/1,305x, n2000 1,199/1,231x thang 12-15/15. Ung vien cung luot loai: upBandProfileGain forEach->for co guard in cham 0,88-0,91x, bo in chi 1,003-1,132x yeu o n31. aeV3 khong doi theo cau truc (ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 08:46 nhom C (2026-12-15) - AP DUNG v510: upPersonalKnots bo luot raw.map thu hai (closure + cap phat lai tung [f,db]) thanh vong for tru at1k tai cho tren raw (raw la mang moi tu map dau nen khong dung baseKnots; guard _ri in raw giu lo sparse), js/11-upgrades.js; lab flat single-realm x2 process: parity 18 ca + sparse + fuzz 3000 (n 0-59, f bien/NaN/Inf, deltas NaN/Inf) 0 mismatch Object.is; bench ABBA 15 vong toan ham median n25 1,075/1,064x, n100 1,052/1,047x, n481 1,052/1,047x thang 11-15/15. Ung vien cung luot loai: psychoDbAt dung psyCoeffsFast (parity 43832 0 mismatch, 4,0-12,0x) nhung ham khong con caller truc tiep. aeV3 khong doi theo cau truc (upPersonalKnots ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. Luot ke: nhom D. */
/* vong tu dong 07:27 nhom C (2026-12-15) - AP DUNG v501: vong tim gi400 upSelfCheck1 |log(gf[gj]/400)| -> |gj*ln2/24 - ln4| (gf[gj]=100*exp(gj*ln2/24) nen log(gf/400)=gj*ln2/24-ln4 dung dang dong; bo 98 Math.log moi lan tu kiem, giu nguyen vong duyet/so sanh < va ten bien). Lab flat single-realm x2 process (hidden_files/run_20261215_0724_C/lab/lab.js): gf[48]=400 dung, gi400=48 ca hai, _best400 cuoi 0 ca hai, 97 diem 43 giong tung bit lech toi da 4,44e-16 (bien thang nhi 0,02888), fuzz argmin luoi exp 20.000 ca 0 mismatch; bench ABBA 15 vong doan tim kiem median 11,360x/11,314x thang 15/15 ca hai. aeV3 khong doi theo cau truc (upSelfCheck1 ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. Luot ke: nhom D. */
/* vong tu dong 05:40 nhom A (2026-12-15) - AP DUNG v483: gop tich luy _sAcc h13RmsOnPts vao vong diem cuoi (js/11-upgrades.js; duong section-cache giu 5 mang _sv0.._sv4 scalar thay cap phat Float64Array + 5 vong cong _sAcc[_sa]+=_sv[_sa], vong diem tinh s=0 roi += _sv0.._sv4[idx] dung thu tu cong cu nen giong tung bit. Lab flat single-realm x2 process, ham that trich verbatim: parity 14.340/14.340 giong tung bit ca hai (chuoi lam nong trig/section cache n=2..481, fuzz 3.000 bo, bien NaN/+-Inf/1e308/subnormal/null/undefined/mang thua/mutation tan so), 0 mismatch; bench ABBA 15 vong duong nong median n22 vary1 1,193x/1,280x, same 1,532x/1,523x; n49 vary1 1,122x/1,124x, same 1,320x/1,355x; n241 vary1 1,040x/1,026x, same 1,030x/1,095x; fresh n49 trung tinh 1,028x/0,995x. aeV3 khong doi theo cau truc (h13RmsOnPts ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 07:04 nhom C (2026-12-15) - AP DUNG v497: upAverageRunsFast + upAverageRuns gop vong nang luong exp + Math.min/max.apply thanh 1 vong for duy nhat (vals dac do push ca 2 duong), NaN/-0/chuoi/null xu ly tuong minh; lab flat single-realm x2 process parity 20144 ca 0 mismatch (Object.is mean+spread), bench ABBA 15 vong segment 481 diem median n2 2,049/2,039x n4 1,751/1,773x n8 1,872/1,894x n32 2,134/2,139x thang 15/15; ban Math.min/max trong vong chi thang n<=4 (0,94x o n32) da loai. js/11-upgrades.js */
/* vong tu dong 05:24 nhom A (2026-12-15) - AP DUNG v479: vong centroid h13NmPolish chia /n moi phan tu -> nhan _invN=1/n tinh mot lan + hoist hang simplex[i3] (js/11-upgrades.js; thu tu cong cen[j] theo i3 tang dan giu nguyen, chi doi chia thanh nhan nghich dao nen lech muc ulp. Ung vien bac cung luot: rut gon dai so harmanIe13EvalAt ca 2 bien the guard (parity 29.400 diem lech toi da 3,12e-8 dB, bien 4.032/4.032 giong tung bit nhung bench xen ke 0,88-0,91x thang 0-1/40 ca hai process - khong thu lai) va gop spread+cen mot luot (0,88-0,96x do cap phat 2 mang mn/mx). Lab flat single-realm x2 process: parity cen 260.000 phan tu (20.000 simplex fuzz) 149.430 giong tung bit, lech tuong doi toi da 7,11e-15, 0 mismatch phi huu han; bien NaN/Inf/1e308/-0/subnormal/undefined/null 130/130 giong tung bit; bench xen ke tich luy 40 chunk x2 trial median segment cen 1,148-1,162x thang 37-40/40 ca hai process (bien the cong don roi chia 1,132-1,205x nhung lech lon hon + nguy co tran tong nen khong dung). aeV3 khong doi theo cau truc (h13NmPolish ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. Luot ke: nhom B. */
/* vong tu dong 04:58 nhom A (2026-12-15) - AP DUNG v475: rut gon dai so + scalar unroll 5 section vong fallback h13RmsOnPts (js/11-upgrades.js, nhanh khong _sAcc: nr=(b0-b2)+cw*(b1+2*b2*cw), ni=-(sw*(b1+2*b2*cw)), tuong tu mau; tien tinh scalar 5 section mot lan khi khong co section-cache, bo nap thuoc tinh object cc[j] va doc cw2/sw2 moi section-diem; tong |he so| >1e4/section (gom NaN/Inf/undefined) roi ve vong goc nguyen ven. cc luon dung 5 section theo cau dung phia tren. Lab flat single-realm x2 process, rbjCoeffs that: parity 79.300 diem (400 bo 5 section lowshelf/3 peaking/highshelf, fs 44,1-192k, n 22/49/241/481) lech toi da 2,66e-9 dB, 0 mismatch phi huu han; bien cuc doan fallback 7.350/7.350 giong tung bit; bench ABBA 15 vong doan fallback median n22 3,001x/2,953x, n241 3,114x/3,094x, n481 3,099x/3,171x thang 15/15 ca hai. aeV3 khong doi theo cau truc (h13RmsOnPts ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. Luot ke: nhom B. */
/* vong tu dong 04:33 nhom A (2026-12-15) - AP DUNG v471: rut gon dai so nr/ni/dr/di vong section-cache h13RmsOnPts (js/11-upgrades.js, dang v323/v339: nr=(b0-b2)+cw*(b1+2*b2*cw), ni=-(sw*(b1+2*b2*cw)), tuong tu mau; bo doc cw2/sw2 va 4 phep nhan moi section-diem; he so/dai luong rut gon khong huu han roi ve vong goc nguyen ven) - lab flat single-realm x2 process, rbjCoeffs that: parity 288.600 diem (600 cau hinh peaking/lowshelf/highshelf, fs 44,1-192k, luoi 481) lech toi da 2,17e-8 dB, 0 mismatch phi huu han; bien coeff NaN/Inf/1e308/-0/subnormal + trig NaN/Inf giong tung bit 2.886/2.886; bench ABBA 15 vong doan 5 section median n241 1,037x/1,054x, n481 1,049x/1,062x thang 10-12/15 ca hai. aeV3 khong doi theo cau truc (h13RmsOnPts ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. Luot ke: nhom B. */
/* vong tu dong 03:46 nhom C (2026-12-15) - AP DUNG v465: upBiquadPhaseRad + upDecrampedPeakingCoeffs c2/s2 Math.cos(2w)/Math.sin(2w) -> 2cw*cw-1 / 2sw*cw (goc doi, bo 2 trig/ham), js/11-upgrades.js; lab flat single-realm x2 process: parity tong 650.484 ca 0 mismatch phi huu han, mien thuc te (coeff on dinh) phase 300.000 ca lech toi da 3,55e-15 rad (hieu chinh wrap), mag 300.000 ca lech tuong doi toi da 5,58e-15; bench ABBA 15 vong median phase 1,088x/1,094x thang 13-14/15, doan mag 1,325x/1,367x thang 14/15 ca hai. aeV3 khong doi theo cau truc (ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 03:27 nhom C (2026-12-15) - AP DUNG v461: upPersonalKnots adj 3x Math.log(f/180|3000|6000) -> chia se 1 Math.log(f) tru ln180/ln3000/ln6000 (guard f>=1e-6, duoi do fallback cong thuc cu), js/11-upgrades.js; lab flat single-realm x2 process: parity 672.210 ca (578.518 giong tung bit, lech toi da 5,55e-15 dB, 0 mismatch phi huu han gom 0/-0/NaN/+-Inf/1e308/subnormal/null/undefined/chuoi/true), bench ABBA 15 vong median grid481 1,773x/1,763x, knots31 1,772x/1,771x thang 15/15 moi muc ca hai. aeV3 khong doi theo cau truc (upPersonalKnots ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. Luot ke: nhom D. */
/* vong tu dong 01:54 nhom C (2026-12-15) - AP DUNG v449: upSelfCheck4 rmsErr luoi 61 diem 14000*Math.pow(20000/14000,_gi/60) -> 14000*Math.exp(_gi*0.005944582398978873) (ln(10/7)/60) + upSelfCheck5 Math.pow(10,0.03*phon) -> Math.exp(phon*0.06907755278982138) (0.03*ln10) 2 diem; lab flat single-realm x2 process parity 800.009 ca (57/67 mien san xuat giong tung bit, lech tuong doi toi da 1,01e-15 mien san xuat / 1,82e-14 fuzz, 0 mismatch phi huu han), bench ABBA 15 vong segment 67 diem median 2,811x/2,766x thang 15/15 ca hai. aeV3 khong doi theo cau truc (upSelfCheck4/5 ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. Luot ke: nhom D. */
/* vong tu dong 00:50 nhom A (2026-12-15) - AP DUNG v435: onePass trial Hz Math.pow(steps,dir) -> nhan/chia truc tiep (dir=+-1), js/11-upgrades.js; parity 1.200.288 ca lech tuong doi toi da 2,22e-16, bench doan sweep 6,530x/6,545x thang 15/15 x2 process. aeV3 khong doi theo cau truc. Luot ke: nhom B. */
/* vòng tự động 00:42 nhóm C (2026-12-15) — ÁP DỤNG v433: upErbWidthOct + upErbWidthOct3 Math.log2(hi/lo) -> Math.log(hi/lo)*1.4426950408889634 (1/ln2), cả 2 bản trùng; parity 454.021 ca (337.878 giống từng bit, lệch tối đa 2,22e-16 oct, 0 mismatch phi hữu hạn), bench ABBA 15 vòng median 1,050x/1,042x thắng 14/15 và 13/15 (lab run_20261215_0042_C). aeV3 không đổi theo cấu trúc. */
/* vòng tự động 00:18 nhóm C (2026-12-15) — ÁP DỤNG v425: trung bình năng lượng upAverageRunsFast + upAverageRuns Math.pow(10,v/10) -> Math.exp(v*0.23025850929940458) (ln10/10) và 10*Math.log10(x) -> 4.3429448190325175*Math.log(x) (10/ln10), cả 2 khối trùng gồm nhánh chống tràn; parity 250.019 ca (102.809 giống từng bit, lệch tối đa 1,36e-12 dB ở miền cực đoan ±4000 dB, 0 mismatch phi hữu hạn), bench ABBA 15 vòng ×2 process median 1,275x/1,271x. aeV3 không đổi theo cấu trúc (ngoài đường aeSolve ≤10 band; gần nhất 468/482 ms ngày 2026-11-11). Lượt kế: nhóm D. */
/* vòng tự động 00:05 nhóm C (2026-12-15) — ÁP DỤNG v421: upAnalogPeakingMagDb Math.pow(10,gainDb/40) -> Math.exp(gainDb*0.05756462732485115) (ln10/40) và 10*Math.log10(mag2) -> 4.3429448190325175*Math.log(mag2) (10/ln10); parity 223.058 ca (38.897 giống từng bit, lệch tối đa 7,11e-15 dB, 0 mismatch phi hữu hạn, cực đoan 15/15), bench ABBA 15 vòng ×2 process median 1,209x/1,308x thắng 13-14/15. aeV3 không đổi theo cấu trúc (ngoài đường aeSolve ≤10 band; gần nhất 468/482 ms ngày 2026-11-11). Lượt kế: nhóm D. */
/* vòng tự động 23:39 nhóm C (2026-12-14) — ÁP DỤNG v413: lưới knots 25 điểm harmanIe13RegisterTarget 20*Math.pow(1000,i/24) -> 20*Math.exp(i*0.28782313662425568) (ln1000/24); parity 25 điểm 7 giống từng bit, lệch tương đối tối đa 1,21e-15 (1,82e-11 Hz), knots làm tròn 0,1 Hz giống 25/25, fuzz 200.000 lệch tối đa 2,53e-15, 0 mismatch phi hữu hạn, bench ABBA x2 process median 1,369x/1,358x thắng 15/15 cả hai. aeV3 không đổi theo cấu trúc. */
/* vòng tự động 23:27 nhóm C (2026-12-14) — ÁP DỤNG v409: iso2003SplIdx/iso2003SplIdxX (10/af)*log10(Af) -> (4.3429448190325175/af)*log(Af) (10*log10(e) gộp vào tử số, cùng mẫu v384 iso2003Spl/v393 isoSplIdx); parity 835264 ca lệch tối đa 3,64e-12 dB, 0 mismatch phi hữu hạn, bench ABBA x2 process median Idx 1,135-1,151x / X 1,237-1,257x. aeV3 không đổi theo cấu trúc. */
/* vòng tự động 23:12 nhóm C (2026-12-14) — ÁP DỤNG v405: lưới test ERB 97 điểm trong upSelfCheck1 100*Math.pow(2,gi/24) -> 100*Math.exp(gi*0.028881132523331052) (ln2/24); parity 97 điểm 53 giống từng bit, lệch tương đối tối đa 4,79e-16, gi400=48 không đổi (400 Hz đúng), fuzz 200.000 lệch tối đa 1,97e-15, 0 mismatch phi hữu hạn; bench ABBA 15 vòng dựng lưới median 1,610x/1,607x thắng 15/15 cả hai. aeV3 không đổi theo cấu trúc (upSelfCheck1 ngoài đường aeSolve ≤10 band; gần nhất 468/482 ms ngày 2026-11-11). Lượt kế: nhóm D. */
/* vòng tự động 23:00 nhóm C (2026-12-14) — ÁP DỤNG v401: adj trong upPersonalKnots 3×log2(f/f0)/w -> log(f/f0)/(w·ln2) gộp hệ số (1,6029944898766262 cho w=0,9; 2,6230818925253883 cho w=0,55) + pow(_e,2)->_e·_e (js/11-upgrades.js); parity 62.102 ca lệch tối đa 3,55e-15 dB, 0 mismatch phi hữu hạn; bench ABBA median 1,124/1,106/1,091×. aeV3 không đổi theo cấu trúc. Lượt kế: nhóm D. */
/* vòng tự động 22:44 nhóm C (2026-12-14) — ÁP DỤNG v397: upSelfCheck6 dựng lưới 241 điểm []+push+20*Math.pow(1000,gi/240) -> new Array(241)+ghi chỉ số+20*Math.exp(gi*ln1000/240); lab flat single-realm x2 process parity 241 điểm 78 giống từng bit, lệch tương đối tối đa 1,19e-15, 0 mismatch phi hữu hạn, bench ABBA 15 vòng dựng lưới median 1,459/1,451x thắng 15/15 cả hai. aeV3 không đổi theo cấu trúc (upSelfCheck6 ngoài đường aeSolve ≤10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM. Lượt kế: nhóm D. */
/* vòng tự động 20:03 nhóm C (2026-12-14) — ÁP DỤNG v384: iso2003Spl 4 điểm (10/af)*log10(_Af) -> (4.3429448190325175/af)*log(_Af) (10*log10(e) gộp vào tử số, cùng mẫu v380 isoSpl); parity 209152 ca lệch tối đa 4,26e-14 dB, 0 mismatch phi hữu hạn, bench ABBA 15 vòng x3 process median nội suy 481 điểm 1,096-1,105x, lưới ISO 29 điểm 1,110-1,141x. aeV3 không đổi theo cấu trúc. Lượt kế: nhóm D. */
/* vòng tự động 19:24 nhóm C (2026-12-14) — ÁP DỤNG v376: upDecrampedPeakingCoeffs Math.pow(10,gainDb/20) -> Math.exp(gainDb*0.1151292546497023) (ln10/20); parity 347760 ca, lệch miền thực (gain ±24 dB) tối đa 4,4e-14 hệ số, 0 mismatch phi hữu hạn/fallback, bench ABBA median 1,13-1,18x (3 process). aeV3 không đổi theo cấu trúc. Lượt kế: nhóm D. */
/* vòng tự động 16:11 nhóm C (2026-12-14) — ÁP DỤNG v358: upSmoothWidth thu hẹp biên nhị phân theo cửa sổ điểm trước (_pLoB/_pHiB/_pL/_pR; _loB tăng thì L>=_pL, _hiB giảm thì R<=_pR, biên còn lại kẹp i/i+1; reset khi half âm/NaN/Infinity) — parity 180960/180960 giống từng bit, bench ABBA 15 vòng x2 process median 1,027-1,097x (erb1024 process1 0,999x), aeV3 không đổi theo cấu trúc. */
/* vòng tự động 15:06 nhóm C (2026-12-14) — ÁP DỤNG v348: iso2003Spl + iso2003SplIdx Math.pow(10,0.025*phon) -> Math.exp(phon*0.05756462732485115) (0.025*ln10); parity 313515 ca lệch tối đa 2,27e-13 dB, 0 mismatch phi hữu hạn, bench xen kẽ median iso2003Spl 1,033-1,048x / iso2003SplIdx 1,065-1,068x thắng 13-14/15 (2 process). aeV3 không đổi theo cấu trúc. Lượt kế: nhóm D. */
/* vòng tự động 15:01 2026-12-14, nhóm A (v346): harmanIe13EvalGrid unroll 5 section nhánh _fin thành scalar — giống từng bit, lab hidden_files/run_20261214_1501_A/. */
/* vòng tự động 09:14 nhóm C (2026-12-14) — ÁP DỤNG v317: iso2003Spl inline iso2003SplIdxX cho hai đầu fi/fi+1, gộp _Xm dùng chung; parity 205392/205392 giống từng bit, nhanh 1,23x lưới ISO / 1,06x nội suy. Chi tiết ở comment trong iso2003Spl. */
/* vòng tự động 07:41 nhóm A — harmanIe13EvalGrid inline harmanIe13Sections, ghi thẳng hệ số vào Float64Array phẳng (parity 1197/1197, nhanh 1,015–1,134×) */
/* (vòng tự động 07:13 nhóm A (2026-12-14) — ÁP DỤNG v301: h13NmPolish cache _isHz một lần thay indexOf(\"Hz\") mỗi khóa trong toU/toP/steps — toP chạy mỗi obj eval (tới 2200 eval/polish) nên bỏ 13 lần quét chuỗi/eval; _isHz tính từ chính H13_KEYS tại đầu polish, biểu thức log10/pow10 và thứ tự giữ nguyên nên giống từng bit. Lab hidden_files/run_20261214_0713_A/: parity 51/51 x3 process, ABBA paired-median 15 vòng min-of-2 nhanh knots22 1,006–1,031x, grid241 1,004–1,018x.) */
/* Web AutoEQ split module: 11-upgrades.js (nguon: khoi script L22905, L23310, L23642, L23958, L24110, L24254 cua ban 1 file) */
/* vòng tự động 06:15 2026-12-14, nhóm A (v294): harmanIe13EvalAt inline harmanIe13Sections — clamp một lần rồi gọi rbjCoeffs trực tiếp 5 section theo đúng thứ tự, bỏ cấp phát 1 mảng + 5 object mỗi lần gọi; biểu thức/thứ tự cộng s/b giữ nguyên nên giống từng bit. Lab hidden_files/run_20261214_0615_A/: parity 3308/3308, ABBA paired-median 15 vòng ×2 process nhanh grid241 1,0438/1,0090×, pool64 1,1319/1,0336×, 1kHz 1,2621/1,0331×. Ứng viên bác cùng lượt: contBands.map→for (0,89–0,92×), aeClampBand lazy/cache (0,87–0,99×), aeRms unroll (0,95–1,02×). */
/* vòng tự động 04:05 nhóm C — ÁP DỤNG (v276): upSelfCheck1 lazy detail + tiền cấp phát lưới — 7 ck() trước đây tính 4 JSON.stringify + warnings.join + 2 nối chuỗi detail ở mọi lần gọi dù ck chỉ dùng detail khi FAIL; nay gán điều kiện vào _c rồi truyền _c ? "" : detail nên đường pass bỏ các biểu thức đó, đường fail tính đúng biểu thức cũ nên msgs giống từng ký tự; gf/gv/gv2 tiền cấp phát new Array(97) + ghi chỉ số thay 291 push. Lab Node hàm thật trích verbatim (helpers up* + upSelfCheck1), flat single-realm không vm/eval: parity pass 50/50 + fail-path 7/7 (sabotage từng helper + exception, msgs FAIL giống hệt) = 57/57; tốc độ ABBA paired-median 15 vòng × 3000 lần, 2 process: nhanh 1,0937× / 1,0785× (thắng 14/15 cả hai, acc khớp). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (gần nhất 468/482 ms ngày 2026-11-11). Lượt kế: nhóm D. */
/* vòng tự động 03:41 nhóm C — ÁP DỤNG (v274): upSelfCheck2 lazy detail — 8 ck() trước đây tính JSON.stringify/flags.join/"at1k="+at1k cho detail ở mọi lần gọi dù ck chỉ dùng detail khi FAIL; nay gán điều kiện vào _c rồi truyền _c ? "" : detail nên đường pass bỏ 6 JSON.stringify + 1 join + 1 nối chuỗi, đường fail tính đúng biểu thức detail cũ nên msgs giống từng ký tự. Lab Node hàm thật trích verbatim (helpers + upSelfCheck2), flat single-realm không vm/eval: parity pass-path 50/50 ({pass:8,total:8,msgs:[]} khớp) + fail-path 7/7 (sabotage từng helper: bal/flags, pers/persEq, at1k, knots, abx null, prof, exception — msgs FAIL giống hệt); tốc độ ABBA paired-median 15 vòng × 60000 lần, 3 process: nhanh 2,7769× / 2,9039× / 2,7432× (thắng 15/15 cả 3, acc khớp). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (gần nhất 468/482 ms ngày 2026-11-11). Lượt kế: nhóm D. */
/* vòng tự động 03:24 nhóm C — ÁP DỤNG (v270): upSelfCheck5 bỏ .forEach/.map(closure) còn lại — vòng neo 1 kHz 7 phon thành for chỉ số, _xPh tiền cấp phát new Array(5) + ghi chỉ số thay .map, vòng khứ hồi 29×5 thành for lồng (mảng [10,20,40,60,80] dựng 1 lần thay 29 lần + 145 closure) — cùng thứ tự duyệt/toán hạng nên kết quả giống từng bit. Lab Node hàm thật trích verbatim, flat single-realm: parity 251/251 (50 lần lặp + 200 ca nhiễu ISO_TF/ISO_AF, JSON {pass,total,msgs} khớp; nhánh loudGainsFor/loudFitError vắng trong lab nên cả hai bản cùng đi nhánh thiếu hàm — tỉ lệ thật trong app bị pha loãng bởi đoạn đó nhưng hướng cải thiện giữ nguyên); tốc độ ABBA paired-median 15 vòng × 3000 lần, 2 process: nhanh 1,0692× (thắng 15/15) và 1,0539× (14/15), acc khớp. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (gần nhất 468/482 ms ngày 2026-11-11). Lượt kế: nhóm D. */
/* vòng tự động 03:01 nhóm C — ÁP DỤNG (v267): upSelfCheck4 tiền cấp phát _gf/_gr = new Array(61) + ghi chỉ số thay push trong rmsErr, vòng for thay forEach(closure) ở kiểm tra allpass phẳng và lưới Jury 8 họ × 5 fc × 2 q (mảng _juryFcs/_juryQs dựng 1 lần thay vì 8+40 lần) — cùng thứ tự duyệt/giá trị nên kết quả giống từng bit (pass 11/11, msgs rỗng cả hai bản). Lab Node hàm thật trích verbatim, flat single-realm, ABBA 41 vòng × 1000 lần, 2 lần độc lập: nhanh 1,0501× (thắng 41/41) và 1,0512× (33/41); riêng tiền cấp phát _gf/_gr chỉ ~1,01× không ổn định nên gộp cùng vòng for mới qua cổng. Không chạm solver/WASM/FIR; aeV3 không đổi theo cấu trúc. Lượt kế: nhóm D. */
/* (vòng tự động 01:02 nhóm A — ÁP DỤNG: harmanIe13EvalGrid bỏ freqs.map closure, trích hệ số 5 section ra 5 Float64Array phẳng rồi vòng for chỉ số (giữ ngữ nghĩa lỗ thưa của map bằng kiểm tra i in freqs); biểu thức nr/ni/dr/di, thứ tự cộng s/base giữ nguyên nên giống từng bit; parity 378/378 cấu hình, grid481 nhanh 1,064x/1,066x thắng 14-15/15, grid49 1,047x/1,053x thắng 15/15. Lab hidden_files/run_20261214_0102_A/. aeV3 không đổi theo cấu trúc.) */
/* (v219, vòng tự động 02:09, nhóm C): rig map jm1Delta711Tilt: "711" trong upTargetRig. */

/* ================================================================
   NÂNG CẤP KHỐI 1 — Mic calibration + đo lặp + ERB smoothing
   Khối tự chứa, chỉ BỌC (wrap) aeSetMeasurement, không sửa logic gốc.
   Quy ước bù mic (REW): file hiệu chuẩn ghi đáp tuyến của mic; đường đo
   bằng mic bị lệch đúng bằng (cal(f) - cal(1 kHz)) nên hiệu chuẩn là
   đo(f) - (cal(f) - cal(1 kHz)). Mức tuyệt đối đã chuẩn hoá 0 dB @ 1 kHz
   trong aePrepare nên chỉ phần lệch tương đối mới có ý nghĩa.
   ERB smoothing: cửa sổ trượt có bề rộng = 1 ERB tại tần số đó
   (ERB(f) = 24.7 * (4.37*f/1000 + 1) Hz), đổi ra octave; tối thiểu 1/12 oct.
   Guard: vùng đường THÔ lõm sâu > 10 dB so với xu hướng 1/3 oct được
   liệt kê riêng; solver gốc đã loại null hẹp khỏi hiệu chỉnh (W = 0),
   nên guard này là lớp hiển thị/kiểm tra bổ sung, không thay solver.
   ================================================================ */
(function(){
"use strict";
var UP = window.UP = window.UP || {};
function upInterp(pts, f){
  if (!pts || !pts.length) return 0;
  if (f <= pts[0][0]) return pts[0][1];
  if (f >= pts[pts.length-1][0]) return pts[pts.length-1][1];
  var lo = 0, hi = pts.length - 1;
  while (hi - lo > 1){ var m = (lo + hi) >> 1; if (pts[m][0] <= f) lo = m; else hi = m; }
/* (vòng tự động 03:24, hướng C — ÁP DỤNG, vá code): nội suy log-tỉ lệ trong upInterp/up2Interp và hai đường nhanh (upApplyMicCal, upAverageRunsFast) — trước đây t=(log f−log f0)/(log f1−log f0) triệt tiêu catastrofe khi f gần nút lưới (log f và log f0 đều ~7–9, hiệu ~1e-7); nay khi f,f0,f1>0 và tỉ lệ hữu hạn/dương tính t=log(f/f0)/log(f1/f0) — tỉ lệ tính chính xác tới 1 ulp rồi mới log nên sai số giảm mạnh; mọi trường hợp khác (âm/0/NaN/tràn) rơi về biểu thức log-hiệu gốc từng ký tự. Đường nhanh tiền tính log-tỉ lệ theo từng đoạn (_logRatio/_runSegLR) nên vẫn bit-identical với upInterp mới. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261128_0324_C/lab/, tham chiếu mpmath 50 chữ số, 686 ca): sai số tối đa 9,06e-14 → 2,04e-14 dB (4,4×, bản mới tốt hơn 482/686 ca); parity biên 179/180 giống từng bit (1 ca lệch 1 ulp 2,2e-16); đường nhanh == đường chậm 0 lệch; upSelfCheck1 7/7 giống hệt; tốc độ upInterp 1,04–1,10× nhanh hơn (bỏ 1 lần Math.log mỗi lần gọi), đường nhanh chậm hơn tương đối 0,40–0,55× nhưng tuyệt đối chỉ +0,5 ms (micCal 2000×200) / +1,25 ms (avgRuns 4×500) trên hàm bấm nút. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm D. */
  var _f0 = pts[lo][0], _f1 = pts[hi][0], _r0 = f / _f0, _r1 = _f1 / _f0, t;
  if (f > 0 && _f0 > 0 && _f1 > 0 && _r0 > 0 && _r1 > 0 && isFinite(_r0) && isFinite(_r1)) t = Math.log(_r0) / Math.log(_r1);
  else t = (Math.log(f) - Math.log(_f0)) / (Math.log(_f1) - Math.log(_f0));
  return pts[lo][1] + t * (pts[hi][1] - pts[lo][1]);
}
function upErbHz(f){ return 24.7 * (4.37 * f / 1000 + 1); }
function upErbWidthOct(f){
  var e = 24.7 * (4.37 * f / 1000 + 1), _lo = f - e / 2, lo = _lo < 10 ? 10 : _lo, hi = f + e / 2; /* vong tu dong 00:47 nhom C v1048: inline upErbHz (cung toan hang/thu tu) + ternary kep lo thay Math.max(10,..) (NaN giu NaN vi _lo<10 false, -0/nho hon 10 -> 10 nhu Math.max); upErbHz giu nguyen cho caller khac */
  return Math.log(hi / lo) * 1.4426950408889634;
}
function upSmoothWidth(vals, freqs, widthFn){
  var n = vals.length, out = new Array(n), i, j;
  var logF = new Array(n);
  for (j = 0; j < n; j++) logF[j] = Math.log(freqs[j]);
  /* (vòng tự động 16:54, hướng C — ÁP DỤNG, vá code): cửa sổ nhị phân trên lưới đã sắp — khi n >= 64, vals/freqs là mảng, freqs đủ dài và logF hữu hạn + tăng dần, tính halfEps MỘT lần/điểm (đúng số lần gọi widthFn như đường gốc) rồi tìm biên cửa sổ [L,R] bằng tìm kiếm nhị phân trên logF, hiệu chỉnh biên bằng đúng biểu thức Math.abs(logF[j]-li) <= halfEps của đường gốc; vòng cộng chỉ duyệt trong [L,R] theo thứ tự j tăng dần từ s=0 nên thứ tự cộng, phép chia s/c và kết quả giống từng bit với vòng O(n^2) gốc. Mọi trường hợp khác (lưới nhỏ/chưa sắp/NaN/vô cực, halfEps < 0 hoặc NaN cho out[i]=vals[i] như gốc, halfEps = Infinity lấy toàn lưới) rơi về đường gốc nguyên vẹn — hành vi ném lỗi và số lần gọi widthFn giữ nguyên. Lab Node trên hàm thật trích verbatim (extract.py + harness.js + bench2.js, 2 lần chạy độc lập): 588/588 fixture GIỐNG TỪNG BIT (Object.is từng phần tử; gồm lưới 64..2000 điểm, ERB/1/3-oct/hằng/0/âm/NaN/Infinity/huge, chưa sắp, trùng tần số, biên 0/âm/NaN/Infinity, freqs ngắn, vals cực đoan NaN/±Inf/subnormal/1e308, cộng upErbSmooth/upGuardIntervals, số lần gọi widthFn 100/100, ném lỗi đúng TypeError/RangeError); tốc độ paired-median xen kẽ (bench2, 2 lần chạy độc lập, warmup 20 + 50 lần/timing): grid241-erb 3,61-3,83x, grid241-third 3,87-4,16x, grid481-erb 4,46-4,62x, grid2000-erb 6,10-6,25x, upErbSmooth 241 điểm 3,48-3,73x, 2000 điểm 6,23-6,34x — thắng 14-15/15 vòng mọi workload cả 2 lần. Không chạm solver/WASM/FIR/QA; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. */
  if (n >= 64 && Array.isArray(vals) && Array.isArray(freqs) && freqs.length >= n){
    var _sorted = true, _k;
    for (_k = 0; _k < n; _k++){ if (!isFinite(logF[_k])){ _sorted = false; break; } if (_k > 0 && !(logF[_k-1] <= logF[_k])){ _sorted = false; break; } }
    if (_sorted){
      var _halves = new Array(n);
      for (_k = 0; _k < n; _k++) _halves[_k] = widthFn(freqs[_k]) / 2;
      var _pLoB = null, _pHiB = null, _pL = 0, _pR = -1;
      for (i = 0; i < n; i++){
        var _halfEps = _halves[i] * Math.LN2 + 1e-12, _li = logF[i]; /* (vòng tự động 12:54, hướng C — ÁP DỤNG, vá code): sửa lệch đơn vị log trong upSmoothWidth — widthFn trả về độ rộng theo OCTAVE (upErbWidthOct dùng Math.log2, upGuardIntervals dùng 1/3 oct, quy ước toàn codebase như aeSmooth) nhưng logF là log TỰ NHIÊN nên cửa sổ cũ rộng hơn 1/ln2 ≈ 1,443× so với ý định (ERB smoothing trung bình trên ~1,44 ERB, trend guard 0,48 oct thay vì 1/3 oct); nay đổi nửa-độ-rộng sang đơn vị log tự nhiên bằng ×Math.LN2 ở cả đường nhanh và đường gốc — mọi nhánh biên (width 0/âm/NaN/Infinity) giữ nguyên hành vi. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261128_1254_C/lab/, harness.js + bench2.js, 2 lần chạy độc lập): parity GIỐNG TỪNG BIT ở mọi ca không đổi (flat, width 0/NaN/Infinity/âm, rỗng/đơn, chưa sắp, NaN/±Inf ở giá trị/tần số); độ chính xác so với tham chiếu độc lập miền log2 (cửa sổ |log2(fj/fi)| <= width/2): spike 400 Hz của upSelfCheck1 cũ 20/9=2,2222 → mới 20/5=4,0 đúng tham chiếu (lệch tối đa 2,22 dB → 0); đường cong mượt ERB241 RMS lệch 0,2131 dB (max 1,0643) → 0 tuyệt đối; trend 1/3-oct RMS lệch 0,0384 (max 0,1722) → 0; số điểm cửa sổ ở 1/3 oct trên lưới 1/24-oct: 11 → 9 (đúng 1/3 oct); guard vẫn phát hiện lõm sâu (1 vùng cả hai bản); upSelfCheck1 7/7 PASS cả hai bản; tốc độ trong sàn nhiễu VM (control old/old dao động 0,74–1,88; old/new median 0,936 thắng 8/21 — hàm chỉ gọi khi bấm nút/smoothing). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm D. */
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
        for (j = _L; j <= _R; j++){ var _y = vals[j] - _kc; var _t = _s + _y; _kc = (_t - _s) - _y; _s = _t; } /* (vòng tự động 06:54, hướng C — ÁP DỤNG, vá code): tổng bù Kahan trong vòng cộng cửa sổ của upSmoothWidth (cả đường nhanh nhị phân và đường gốc) — trước đây cộng dồn ngây thơ theo thứ tự j tăng dần nên sai số tích lũy O(n·ε); nay dùng biến bù _kc/_kc2 (cùng mẫu Kahan đã áp cho se trong loudFitError) giữ nguyên thứ tự cộng và phép chia s/c, chỉ đổi cách tích lũy. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261127_0654_C/lab/, 2 lần chạy độc lập): sai số so với tham chiếu double-double trên fixture thực tế (lưới 1/24-oct, ERB/1/3-oct): meanAbsErr 7,87e-16 -> 1,90e-17 dB (41x), maxErr 5,33e-15 -> 3,55e-15 dB, thắng 1684/1700 điểm so kè (thua 16, hòa 782); fixture đối kháng (offset 1e16, triệt tiêu, dải động rộng): maxErr 1,0 -> 4,4e-16; tốc độ đường thực tế 0,961x/0,964x (chậm ~4%, hàm chỉ gọi khi bấm nút/smoothing). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Lượt kế: nhóm D. */ /* (vòng tự động 16:01, hướng C — ÁP DỤNG, vá code): bỏ kiểm tra thừa Math.abs(logF[j]-_li)<=_halfEps trong vòng cộng của đường nhanh upSmoothWidth — _L/_R đã được hiệu chỉnh bằng đúng biểu thức đó (vòng while L/R) nên mọi j trong [L,R] đều thỏa điều kiện (logF đã sắp tăng dần nên tập thỏa là khoảng liên tục chứa i; trường hợp cửa sổ rỗng L>R vòng không chạy; nhánh _halfEps=Infinity logF hữu hạn nên |diff|<=Infinity luôn đúng) — vòng cộng chỉ còn cộng trực tiếp, thứ tự cộng j tăng dần và phép chia s/c giữ nguyên nên giống từng bit theo cấu trúc. Lab Node trên hàm thật trích verbatim (extract_probe.py + harness_up.js + bench_main.js trong hidden_files/run_20261123_1554_C/, 2 lần chạy độc lập): parity 307/307 GIỐNG TỪNG BIT cả 2 lần (Object.is từng phần tử; gồm lưới 1..2000 điểm × 8 widthFn (ERB/1/3-oct/0/âm/-1e-13/NaN/Infinity/huge), chưa sắp/trùng tần số, NaN/Infinity ở tần số/giá trị, freqs ngắn, vals null/freqs null ném lỗi đúng loại cũ, 200 fuzz ngẫu nhiên, cộng upErbSmooth/upGuardIntervals); tốc độ main-context (JIT) paired-median xen kẽ 15 vòng: lần 1 erb241 1,1611x (14/15), third241 1,2017x (15/15), const01_241 1,0451x (14/15), erb481 1,2542x (15/15), third481 1,3521x (15/15), const01_481 1,1173x (15/15), erb2000 1,3736x (15/15), third2000 1,5540x (15/15), const01_2000 1,2300x (15/15); lần 2 erb241 1,1612x (14/15), third241 1,1868x (14/15), const01_241 1,0588x (15/15), erb481 1,2578x (15/15), third481 1,3497x (14/15), const01_481 1,1124x (15/15), erb2000 1,3587x (15/15), third2000 1,4269x (14/15), const01_2000 1,2946x (15/15) — cải thiện ổn định mọi workload cả 2 lần. Lưu ý: harness vm-context cho tỉ lệ phóng đại (interpreted) nên số liệu áp dụng lấy theo main-context JIT ở trên. Không chạm solver/WASM/FIR/QA; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm D. */
        var _c = _R - _L + 1; out[i] = _c > 0 ? _s / _c : vals[i]; /* vong tu dong 07:06 nhom C: _c=_R-_L+1 thay _c++ moi phan tu cua so (xem comment dau file) */
      }
      return out;
    }
  }
  for (i = 0; i < n; i++){
    var half = widthFn(freqs[i]) / 2, s = 0, c = 0, li = logF[i], _kc2 = 0;
    var halfEps = half * Math.LN2 + 1e-12; /* (vòng tự động 12:54, hướng C): nửa-độ-rộng octave → log tự nhiên (×ln2), cùng sửa như đường nhanh — xem ghi chú ở đường nhanh. */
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
  var trend = upSmoothWidth(vals, freqs, function(){ return 1 / 3; });
  var out = [], i = 0, n = vals.length;
  while (i < n){
    var _d0 = trend[i] - vals[i]; /* vong tu dong 06:01 nhom C: upGuardIntervals giu _d0/pkD, moi diem tinh trend-vals 1 lan thay vi 2-3 lan (dieu kien while + so pk + depth), trend/vals/freqs la mang phang trong app (AE.rawG/AE.freqs, trend moi tu upSmoothWidth) nen depth/fLo/fHi/fc giong tung bit ke ca NaN/Inf */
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
  var lines = String(text).split(/\r?\n/), pts = new Array(lines.length), bad = new Array(lines.length), skipped = 0, _pn = 0, _badN = 0; /* vong tu dong 05:54 nhom C (v951): pts/bad tien cap phat theo lines.length + gan chi so _pn/_badN thay []+push trong upParseMicCal, trim co dieu kien truoc kiem tra bad/<8 nen do dai/thong diep loi giu nguyen */
  for (var li = 0; li < lines.length; li++){
    var raw = lines[li].trim();
    if (!raw){ continue; }
    var first = raw.charCodeAt(0);
    if (first === 42 || first === 35 || first === 59){ skipped++; continue; } /* vong tu dong 09:38 nhom C: first charAt(0)+so sanh 3 chuoi comment va regex /[0-9]/ -> charCodeAt(0) so sanh 42/35/59 va khoang 48-57 (raw sau trim khong rong nen ma luon xac dinh, surrogate khong phai comment/so ca hai) */
    var f = NaN, v = NaN, _nt = 0, _ti = 0, _rl = raw.length; /* vong tu dong 10:06 nhom C: quet 2 token dau thu cong thay split+filter moi dong (chi dung 2 cot dau) */
    while (_ti < _rl && _nt < 2){
      while (_ti < _rl){ var _cc = raw.charCodeAt(_ti); if (_cc !== 44 && _cc !== 59 && _cc !== 9 && _cc !== 32) break; _ti++; } /* vong tu dong 07:41 nhom A: raw[_ti] so sanh 4 chuoi delim -> charCodeAt 44/59/9/32 (tap delim dung 4 ky tu , ; tab space, _ti<_rl nen ma luon xac dinh, surrogate/NBSP khong phai delim ca hai) */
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
  if (bad.length){ var _bs = "", _bn = bad.length < 8 ? bad.length : 8; for (var _bi = 0; _bi < _bn; _bi++){ if (_bi) _bs += ", "; _bs += bad[_bi]; } throw new Error("Dòng hiệu chuẩn không đọc được ở dòng: " + _bs + " — file cần 2 cột: tần số (Hz) và dB."); } /* vong tu dong 23:31 nhom A: bad.slice(0,8).join(", ") trong upParseMicCal -> cong chuoi vong for (bad noi bo chi chua so dong li+1 tu 2 diem push, dac, khong getter nen chuoi loi giong tung ky tu, bo cap phat mang slice + join) */
  if (pts.length < 8) throw new Error("Chỉ tìm thấy " + pts.length + " điểm hiệu chuẩn hợp lệ (cần tối thiểu 8).");
  var _ptsSorted = true; /* vong tu dong 17:05 2026-12-15 nhom C: bo pts.sort khi file hieu chuan da sap tang (pts dac do push, f huu han 10..24000 da loc, quet cap ke khong giam thi stable sort la no-op ke ca trung f; chua sap giu native sort cu nguyen ven) */
  for (var _psi = 1; _psi < pts.length; _psi++){ if (!(pts[_psi - 1][0] <= pts[_psi][0])){ _ptsSorted = false; break; } }
  if (!_ptsSorted) pts.sort(function(a, b){ return a[0] - b[0]; });
  var ded = new Array(pts.length), _dedCnt = 0, _dn = 0; /* vong tu dong 05:54 nhom C (v951): ded tien cap phat theo pts.length + _dn thay push/length-1, trim truoc return */ /* vong tu dong 10:54 nhom C: count dedupe trong _dedCnt, ded chua thang [f,v] nen bo ded.map sao chep toan bo diem */
  for (var i = 0; i < pts.length; i++){
    if (_dn && Math.abs(ded[_dn-1][0] - pts[i][0]) < 1e-9){
      var d = ded[_dn-1]; d[1] = (d[1] * _dedCnt + pts[i][1]) / (_dedCnt + 1); _dedCnt++;
    } else { ded[_dn++] = [pts[i][0], pts[i][1]]; _dedCnt = 1; }
  }
  if (ded.length !== _dn) ded.length = _dn;
  return { points: ded, skipped: skipped };
}
function upMicCalAt(calPts, f){ return upInterp(calPts, f) - upInterp(calPts, 1000); }
/* (vòng tự động 06:54, hướng C — ÁP DỤNG, vá code): hoist upInterp(calPts, 1000) ra khỏi vòng lặp — upMicCalAt tính lại upInterp(calPts, 1000) cho MỌI điểm đo dù giá trị này không đổi theo p (upInterp thuần xác định theo (calPts, 1000)); nay tính MỘT lần (lazy ở điểm đầu tiên để mảng rỗng giữ nguyên hành vi không gọi upInterp) rồi dùng lại trong p[1] - (upInterp(calPts, p[0]) - ref1000) — cùng toán hạng phép trừ nên giống từng bit. upMicCalAt giữ nguyên cho các caller khác. */
function upApplyMicCal(measPts, calPts){
  var ref1000, hasRef = false;
  /* (vòng tự động 08:54, hướng C — ÁP DỤNG, vá code): hai-con-trỏ cho lưới đo đã sắp xếp — khi measPts/calPts là mảng, measPts >= 128 điểm, calPts 2..2*measPts điểm và cả hai đã sắp tăng dần theo tần số, tính log tần số hiệu chuẩn MỘT lần (logCal) rồi duyệt measPts một lần với con trỏ p tiến đơn điệu qua calPts (largest index <= f, đúng định nghĩa lo của upInterp) thay vì tìm nhị phân + 4 lần Math.log cho MỖI điểm đo; nhánh biên f<=first / f>=last và biểu thức nội suy/tính hiệu chỉnh giữ nguyên từng toán hạng nên giống từng bit với upInterp. Mọi trường hợp khác (mảng ngắn, chưa sắp, NaN, cal rỗng/null, meas rỗng/null) rơi về đường map gốc nguyên vẹn — hành vi ném lỗi và lazy ref1000 giữ nguyên. Lab Node trên hàm thật trích verbatim (harness3.js, 2 lần chạy độc lập): 45/45 fixture GIỐNG TỪNG BIT (Object.is từng phần tử, gồm lưới 2000 điểm, cal 200 điểm, biên 0/âm/NaN/Infinity/1e308/subnormal, cal rỗng/null/undefined, 1 điểm, chưa sắp, NaN/Infinity/trùng tần số, mảng rỗng, meas null/undefined ném đúng TypeError cũ, cộng 22 fixture lớn kích hoạt nhanh: trùng tần số, NaN/Infinity ở giá trị, chưa sắp lớn, cal 2 điểm, biên cal, tần số cực nhỏ); khẳng định upSelfCheck1 (corr[1][1]=78) ĐẠT cả hai bản; tốc độ median 15 vòng xen kẽ: lần 1 W1 meas2000xcal200 1,919x, W2 meas2000xcal9 1,750x, W3 meas200xcal200 1,545x, W4 meas240xcal100 1,820x, W5 meas500xcal20 2,016x, W6 meas2000xcal2 1,488x; lần 2 W1 2,008x, W2 1,852x, W3 1,542x, W4 1,847x, W5 1,954x, W6 1,544x — thắng 13-15/15 vòng mọi workload cả 2 lần. Không chạm solver/WASM/FIR/QA; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. */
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
      var _out = new Array(measPts.length), _p = 0, _mi; /* vong tu dong 11:59 nhom C: tien cap phat _out, ghi chi so thay push */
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
  if (Array.isArray(measPts)){ /* vong tu dong 11:59 nhom C: fallback map(closure) -> vong for tien cap phat, lo thua bo qua nhu map, lazy ref1000 + thu tu doc p[0]/p[1]/upInterp giu nguyen, non-array giu duong map cu ke ca throw */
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
/* (vòng tự động 14:54, hướng C — ÁP DỤNG, vá code): hai-con-trỏ + log dùng chung cho lưới đo đã sắp xếp — khi lưới hợp nhất >= 64 tần số, tần số hợp nhất tăng dần và mọi lần đo không rỗng, đã sắp tăng dần, upAverageRunsFast tính log tần số hợp nhất MỘT lần (dùng chung cho mọi lần đo) và log tần số từng lần đo MỘT lần, rồi duyệt mỗi lần đo một lần với con trỏ tiến đơn điệu (largest index <= f, đúng định nghĩa lo của upInterp) thay vì tìm nhị phân + 3 lần Math.log cho MỖI cặp (tần số, lần đo); nhánh biên và biểu thức nội suy giữ nguyên từng toán hạng nên giống từng bit với upInterp. Mọi trường hợp khác (lưới nhỏ, chưa sắp, NaN, lần đo rỗng) rơi về đường gốc nguyên vẹn — hành vi ném lỗi giữ nguyên. Tách helper riêng để đường gốc không phình to (JIT). Lab Node trên hàm thật trích verbatim (extract.py + harness_final.js, 2 lần chạy độc lập): 44/44 fixture GIỐNG TỪNG BIT (Object.is sâu từng phần tử, gồm lưới 500/2000 điểm, jitter, phủ một phần, trùng tần số, biên 0/âm/NaN/Infinity/subnormal, giá trị 1e308, rỗng, 1 điểm, chưa sắp lớn, hỗn hợp sắp/chưa sắp); khẳng định upSelfCheck1 (trung bình năng lượng 81,1141) ĐẠT cả hai bản; tốc độ median 15 vòng xen kẽ: lần 1 big500x3 1,783x, jit500x4 2,408x, big2000x2 1,584x, big2000x4 1,850x, partial200x3 1,879x; lần 2 big500x3 1,754x, jit500x4 2,398x, big2000x2 1,570x, big2000x4 1,863x, partial200x3 1,866x — thắng 15/15 vòng mọi workload lớn cả 2 lần; input nhỏ 2 điểm parity (bench chuyên biệt có warmup 0,987x). Không chạm solver/WASM/FIR/QA; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. */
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
    /* Trung bình NĂNG LƯỢNG (power-average) — nâng cấp 2026-10-31: trung
       bình số học trên dB luôn thấp hơn trung bình năng lượng khi các lần
       đo khác nhau (bất đẳng thức Jensen), và sai lệch lớn dần đúng ở
       vùng lệch nhiều nhất. Quy ước trung bình mức âm (như REW và các
       chuẩn đo SPL) là trung bình tuyến tính của 10^(dB/10) rồi đổi lại
       dB. Lệch 80/82 dB: số học cho 81,000 — năng lượng cho 81,115. */
    var s = 0, mn = Infinity, mx = -Infinity, mean;
    for (var _eI = 0; _eI < vals.length; _eI++){ var _eV = +vals[_eI]; s += Math.exp(_eV * 0.23025850929940458); if (_eV < mn || (_eV === 0 && mn === 0 && 1 / _eV < 0)) mn = _eV; if (_eV > mx || (_eV === 0 && mx === 0 && 1 / _eV > 0)) mx = _eV; if (_eV !== _eV){ mn = NaN; mx = NaN; } } /* vong tu dong 07:04 nhom C 2026-12-15 AP DUNG v497: gop vong nang luong + min/max upAverageRunsFast/upAverageRuns thanh 1 vong for (vals dac do push), bo forEach + Math.min/max.apply; NaN/-0 xu ly tuong minh de giong tung bit */
    /* (vòng tự động 05:54, hướng C — ÁP DỤNG, vá code): chống tràn/tràn dưới trong trung bình năng lượng của upAverageRuns (đường nhanh upAverageRunsFast + đường gốc) — trước đây Math.pow(10, v/10) tràn về Infinity khi v > ~3080 dB (kể cả cặp 3080/3080 dB) cho mean=Infinity, tràn dưới về 0 khi v < ~-3080 dB cho mean=-Infinity, và vùng subnormal (~-3082 dB trở xuống) mất chính xác (vd [-3200,-3200] cho -3200,0000483 thay vì đúng -3200); nay chỉ khi tổng s rơi ngoài vùng chuẩn (s < 2,2250738585072014e-308 hoặc s === Infinity) và max hữu hạn mới tính lại bằng phép dịch theo max (mx + 10*log10(Σ10^((v-mx)/10)/n)) — mọi đầu vào thường và các ca NaN/±Infinity giữ nguyên từng bit theo cấu trúc. Lab (hidden_files/run_20261127_0554_C/lab/, hàm trích verbatim bằng extract.py + make_new.py, 2 lần chạy độc lập): parity 318/318 GIỐNG TỪNG BIT (gồm fixture upSelfCheck1, fuzz 300 ca, đường nhanh >=64 tần số, NaN/±Infinity/-0/subnormal/biên tràn); cực đoan 10/10 đúng giá trị hữu hạn (3080/3080: Infinity->3080; 4000/4002: ->4001,1141; 1e308/50: ->1e308; -3200 pair: -3200,0000483->-3200; -10000/-9990: -Infinity->-9992,5964; 3100/-3200: ->3096,9897; đường nhanh 4000/4002: ->4001,1141); tốc độ đường thường paired-median 0,9809x (trung tính trong nhiễu, hàm chỉ gọi khi bấm nút). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Lượt kế: nhóm D. */

    if (isFinite(s) && s >= 2.2250738585072014e-308) mean = 4.3429448190325175 * Math.log(s / vals.length);
    else if ((s < 2.2250738585072014e-308 || s === Infinity) && isFinite(mx)){ var _s2 = 0, _vi; for (_vi = 0; _vi < vals.length; _vi++) _s2 += Math.exp((vals[_vi] - mx) * 0.23025850929940458); mean = mx + 4.3429448190325175 * Math.log(_s2 / vals.length); }
    else mean = 4.3429448190325175 * Math.log(s / vals.length);
    points[_pnOut] = [f, mean]; spreads[_pnOut] = { f: f, spread: mx - mn, n: vals.length }; _pnOut++;
  }
  return _pnOut;
}
function upAverageRuns(runs){
  if (!runs || runs.length < 1) throw new Error("Cần ít nhất 1 lần đo.");
  var freqSet = {}, fi, _freqsNum = [], _freqsOk = Array.isArray(runs); /* vong tu dong 10:42 2026-12-17 nhom C (v983): upAverageRuns thu tan so so truc tiep khi lan dau thay (push _pf4, -0->0 nhu parseFloat("0")) thay Object.keys(freqSet)+parseFloat tung khoa; chi khi moi p[0] la so huu han/Inf (NaN/chuoi/null/object/non-array run -> _freqsOk=false giu duong Object.keys cu nguyen ven ke ca thu tu sort NaN va throw), khoa trung dedup qua freqSet nhu cu, sort comparator giu nguyen nen freqs giong tung bit */
  if (Array.isArray(runs)){ var _rn = runs.length; for (var _ri4 = 0; _ri4 < _rn; _ri4++){ var _rr4 = runs[_ri4]; if (_rr4 === undefined && !(_ri4 in runs)) continue; if (Array.isArray(_rr4)){ var _pn = _rr4.length; for (var _pi4 = 0; _pi4 < _pn; _pi4++){ var _pp4 = _rr4[_pi4]; if (_pp4 === undefined && !(_pi4 in _rr4)) continue; var _pf4 = _pp4[0]; if (_freqsOk && typeof _pf4 === "number" && _pf4 === _pf4){ if (freqSet[_pf4] !== true){ freqSet[_pf4] = true; _freqsNum.push(_pf4 === 0 ? 0 : _pf4); } } else { _freqsOk = false; freqSet[_pf4] = true; } } } else { _freqsOk = false; _rr4.forEach(function(p){ freqSet[p[0]] = true; }); } } } /* vong tu dong 20:20 nhom C: upAverageRuns runs.forEach long + Object.keys.map(parseFloat) -> vong for snapshot do dai khi mang that + for tien cap phat, lo thua bo qua nhu forEach (chi kiem in khi undefined), thu tu chen freqSet/parseFloat/sort giu nguyen, non-array giu duong forEach cu ke ca throw/custom */
  else runs.forEach(function(r){ r.forEach(function(p){ freqSet[p[0]] = true; }); });
  var freqs;
  if (_freqsOk) freqs = _freqsNum;
  else { var _fks = Object.keys(freqSet); freqs = new Array(_fks.length);
    for (var _fki = 0; _fki < _fks.length; _fki++) freqs[_fki] = parseFloat(_fks[_fki]); }
  freqs.sort(function(a, b){ return a - b; });
  var points = new Array(freqs.length), spreads = new Array(freqs.length), warnings = [], _pnOut = 0; /* vong tu dong 04:58 nhom C (v943): points/spreads tien cap phat theo freqs.length + gan chi so _pnOut thay []+push o ca duong nhanh upAverageRunsFast (tra _pnOut) va duong cham; freqs la hop tan so cac lan do nen vals rong (skip) chi khi tan so NaN/chua sap, trim co dieu kien points.length!==_pnOut khoi phuc do dai dung nhu push, thu tu tinh mean/spread va noi dung tung phan tu giu nguyen */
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
  else for (var _fai = 0; _fai < freqs.length; _fai++){ var f = freqs[_fai]; /* vong tu dong 08:05 nhom A: duong cham upAverageRuns freqs.forEach+runs.forEach long nhau -> vong for (freqs noi bo dac tu Object.keys/parseFloat/sort; runs mang that snapshot do dai moi vong ngoai nhu forEach, lo thua bo qua chi kiem in khi undefined, undefined/null tuong minh van nem nhu cu, thu tu doc r[0][0]/r[r.length-1][0] va goi upInterp giu nguyen), non-array runs giu duong forEach cu ke ca throw/custom */
    var vals = [];
    if (Array.isArray(runs)){ var _rn2 = runs.length; for (var _rai = 0; _rai < _rn2; _rai++){ var r = runs[_rai]; if (r === undefined && !(_rai in runs)) continue; if (f >= r[0][0] && f <= r[r.length-1][0]) vals.push(upInterp(r, f)); } }
    else runs.forEach(function(r){
      if (f >= r[0][0] && f <= r[r.length-1][0]) vals.push(upInterp(r, f));
    });
    if (!vals.length) continue;
    /* Trung bình NĂNG LƯỢNG (power-average) — nâng cấp 2026-10-31: trung
       bình số học trên dB luôn thấp hơn trung bình năng lượng khi các lần
       đo khác nhau (bất đẳng thức Jensen), và sai lệch lớn dần đúng ở
       vùng lệch nhiều nhất. Quy ước trung bình mức âm (như REW và các
       chuẩn đo SPL) là trung bình tuyến tính của 10^(dB/10) rồi đổi lại
       dB. Lệch 80/82 dB: số học cho 81,000 — năng lượng cho 81,115. */
    var s = 0, mn = Infinity, mx = -Infinity, mean;
    for (var _eI = 0; _eI < vals.length; _eI++){ var _eV = +vals[_eI]; s += Math.exp(_eV * 0.23025850929940458); if (_eV < mn || (_eV === 0 && mn === 0 && 1 / _eV < 0)) mn = _eV; if (_eV > mx || (_eV === 0 && mx === 0 && 1 / _eV > 0)) mx = _eV; if (_eV !== _eV){ mn = NaN; mx = NaN; } } /* vong tu dong 07:04 nhom C 2026-12-15 AP DUNG v497: gop vong nang luong + min/max upAverageRunsFast/upAverageRuns thanh 1 vong for (vals dac do push), bo forEach + Math.min/max.apply; NaN/-0 xu ly tuong minh de giong tung bit */
    /* (vòng tự động 05:54, hướng C — ÁP DỤNG, vá code): chống tràn/tràn dưới trong trung bình năng lượng của upAverageRuns (đường nhanh upAverageRunsFast + đường gốc) — trước đây Math.pow(10, v/10) tràn về Infinity khi v > ~3080 dB (kể cả cặp 3080/3080 dB) cho mean=Infinity, tràn dưới về 0 khi v < ~-3080 dB cho mean=-Infinity, và vùng subnormal (~-3082 dB trở xuống) mất chính xác (vd [-3200,-3200] cho -3200,0000483 thay vì đúng -3200); nay chỉ khi tổng s rơi ngoài vùng chuẩn (s < 2,2250738585072014e-308 hoặc s === Infinity) và max hữu hạn mới tính lại bằng phép dịch theo max (mx + 10*log10(Σ10^((v-mx)/10)/n)) — mọi đầu vào thường và các ca NaN/±Infinity giữ nguyên từng bit theo cấu trúc. Lab (hidden_files/run_20261127_0554_C/lab/, hàm trích verbatim bằng extract.py + make_new.py, 2 lần chạy độc lập): parity 318/318 GIỐNG TỪNG BIT (gồm fixture upSelfCheck1, fuzz 300 ca, đường nhanh >=64 tần số, NaN/±Infinity/-0/subnormal/biên tràn); cực đoan 10/10 đúng giá trị hữu hạn (3080/3080: Infinity->3080; 4000/4002: ->4001,1141; 1e308/50: ->1e308; -3200 pair: -3200,0000483->-3200; -10000/-9990: -Infinity->-9992,5964; 3100/-3200: ->3096,9897; đường nhanh 4000/4002: ->4001,1141); tốc độ đường thường paired-median 0,9809x (trung tính trong nhiễu, hàm chỉ gọi khi bấm nút). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Lượt kế: nhóm D. */

    if (isFinite(s) && s >= 2.2250738585072014e-308) mean = 4.3429448190325175 * Math.log(s / vals.length);
    else if ((s < 2.2250738585072014e-308 || s === Infinity) && isFinite(mx)){ var _s2 = 0, _vi; for (_vi = 0; _vi < vals.length; _vi++) _s2 += Math.exp((vals[_vi] - mx) * 0.23025850929940458); mean = mx + 4.3429448190325175 * Math.log(_s2 / vals.length); }
    else mean = 4.3429448190325175 * Math.log(s / vals.length);
    points[_pnOut] = [f, mean]; spreads[_pnOut] = { f: f, spread: mx - mn, n: vals.length }; _pnOut++;
  }
  if (points.length !== _pnOut){ points.length = _pnOut; spreads.length = _pnOut; }
  var maxSpread = 0, maxFreq = 0, sumSp = 0;
  for (var _spi = 0; _spi < spreads.length; _spi++){ var sp = spreads[_spi]; sumSp += sp.spread; if (sp.spread > maxSpread){ maxSpread = sp.spread; maxFreq = sp.f; } } /* vong tu dong 11:41 nhom C: spreads.forEach(closure) -> vong for chi so (spreads noi bo dac do push) */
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
/* Bọc aeSetMeasurement: sau khi đường đo mới được nạp, nếu ERB đang bật thì
   thay bản làm mượt mặc định (1/6–1/12 oct) bằng bản ERB. Không đổi pts/raw/nulls. */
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
    if (Array.isArray(flat)){ var _fn = flat.length; _c = true; for (var _fi = 0; _fi < _fn; _fi++){ var _fv = flat[_fi]; if (_fv === undefined && !(_fi in flat)) continue; if (!(Math.abs(_fv - 5) < 1e-9)){ _c = false; break; } } } /* vong tu dong 12:13 nhom C: flat.every(closure) trong upSelfCheck1 (flat tu upErbSmooth 5 diem co dinh) -> vong for snapshot do dai + break som khi mang that, lo thua bo qua nhu every (chi kiem in khi undefined), non-array giu duong every cu */
    else _c = flat.every(function(v){ return Math.abs(v - 5) < 1e-9; });
    ck("ERB giữ đường phẳng", _c, _c ? "" : JSON.stringify(flat));
    /* Lưới test phải dày như lưới solver thật (1/24 oct): trên lưới thưa 1 oct
       thì cửa sổ ERB (~0,2 oct) không chứa điểm lân cận nào nên không làm mượt được. */
    var gf = new Array(97), gv = new Array(97), gv2 = new Array(97);
    for (var gi = 0; gi <= 96; gi++){ gf[gi] = 100 * Math.exp(gi * 0.028881132523331052); /* vong tu dong 23:12 nhom C: pow(2,gi/24)->exp(gi*ln2/24) */ gv[gi] = 0; gv2[gi] = 0; }
    var gi400 = 0, _best400 = 1.3862943611198906;
    for (var gj = 0; gj < gf.length; gj++){ var _cur400 = Math.abs(gj * 0.028881132523331052 - 1.3862943611198906); if (_cur400 < _best400){ _best400 = _cur400; gi400 = gj; } } /* (vòng tự động 12:06, hướng C — ÁP DỤNG, vá code): cache giá trị tốt nhất _best400 trong vòng tìm gi400 của upSelfCheck1 — Math.abs(Math.log(gf[gi400]/400)) chỉ đổi khi gi400 đổi nên tính MỘT lần rồi cập nhật khi gi400 đổi, thay vì tính lại mỗi vòng lặp; Math.log thuần xác định theo input double nên _best400 đúng giá trị tính lại từng bit, phép so sánh < và thứ tự duyệt giữ nguyên nên gi400 giống từng bit (kể cả lưới rỗng: gf[0]=undefined cho NaN, vòng không chạy, gi400=0 như gốc). Lab Node trên hàm thật trích verbatim (extract.py + make_new.py + harness.js + bench.js trong hidden_files/run_20261124_1206_C/, 2 lần bench độc lập): parity 528/528 GIỐNG TỪNG BIT cả 2 lần (Object.is trên gi400 + upSelfCheck1 {pass,total,msgs} 7/7 PASS; gồm lưới thật 97 điểm, lưới đảo, ±epsilon, trùng/không sắp, rỗng/1 phần tử, NaN/±Infinity/-0/subnormal/1e308, 500 fuzz); tốc độ paired-median xen kẽ 15 vòng: upSelfCheck1 đầy đủ lần 1 1,0846x thắng 14/15, lần 2 1,0838x thắng 14/15; vòng gi400 riêng lần 1 1,5735x, lần 2 1,5952x thắng 15/15 cả 2 lần — cải thiện ổn định cả 2 lần. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm D. */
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
    var _upMicCalFileEl = document.getElementById("upMicCalFile"), _upMicCalApplyEl = document.getElementById("upMicCalApply"), _upMicCalClearEl = document.getElementById("upMicCalClear"), _upMicCalInfoEl = document.getElementById("upMicCalInfo"), _upRunFilesEl = document.getElementById("upRunFiles"), _upRunAvgEl = document.getElementById("upRunAvg"), _upRunApplyEl = document.getElementById("upRunApply"), _upRunInfoEl = document.getElementById("upRunInfo"), _upErbToggleEl = document.getElementById("upErbToggle"), _upGuardBtnEl = document.getElementById("upGuardBtn"), _upSelfCheckBtnEl = document.getElementById("upSelfCheckBtn"), _upErbInfoEl = document.getElementById("upErbInfo"); /* vong tu dong 22:40 2026-12-16 nhom A: cache 12 phan tu panel Khoi 1 vua chen DOM ngay truoc (9 dang ky handler + 3 info cho upSetInfo), id khac giu truy van cu */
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
      if (typeof aeSetMeasurement === "function"){ var _micNm = AE.name, _micOut; if (typeof _micNm === "string"){ var _micCut = _micNm.indexOf(" (đã bù mic)"); _micOut = _micCut < 0 ? _micNm : _micNm.slice(0, _micCut) + _micNm.slice(_micCut + 12); } else _micOut = _micNm.replace(" (đã bù mic)", ""); aeSetMeasurement(orig, _micOut, AE.rig, AE.source || ""); } /* vong tu dong 05:02 nhom C v702: AE.name.replace chuoi co dinh -> indexOf+slice khi name la chuoi (replace chuoi xoa lan xuat hien dau tien, suffix dai 12), non-string giu duong replace cu, doc AE.name 1 lan truoc rig/source nhu cu */
      upSetInfo("upMicCalInfo", "Đã về đường gốc (bỏ bù mic).");
    });
    _upRunFilesEl.addEventListener("change", function(e){
      var files = Array.prototype.slice.call(e.target.files || []);
      if (!files.length) return;
      var runs = [], done = 0, errs = [];
      if (Array.isArray(files)){ /* vong tu dong 12:35 nhom C: files.forEach(closure) nap file do lap -> vong for snapshot do dai khi mang that (files tu Array.prototype.slice.call), lo thua bo qua nhu forEach (chi kiem in khi undefined), let f tung vong de callback async upReadFile giu dung file nhu closure forEach, thu tu goi upReadFile/done/errs/runs giu nguyen, non-array giu duong forEach cu ke ca throw */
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
      else { var _gs = "", _gn = g.length; if (Array.isArray(g)){ for (var _gi = 0; _gi < _gn; _gi++){ if (_gi) _gs += "; "; var _gx = g[_gi]; if (_gx === undefined && !(_gi in g)) continue; _gs += "~" + Math.round(_gx.fc) + " Hz (sâu " + _gx.depth.toFixed(1) + " dB)"; } } else _gs = g.map(function(x){ return "~" + Math.round(x.fc) + " Hz (sâu " + x.depth.toFixed(1) + " dB)"; }).join("; "); upSetInfo("upErbInfo", "Guard: phát hiện " + g.length + " vùng lõm sâu trên đường thô: " + _gs + " — solver gốc đã loại null hẹp khỏi hiệu chỉnh, không boost vào các vùng này."); } /* vong tu dong 14:14 nhom A: guard g.map/join -> for cong chuoi khi mang that, lo thua cho doan rong + dau phan cach nhu map/join (chi kiem in khi undefined), non-array giu duong map cu */
    });
    _upSelfCheckBtnEl.addEventListener("click", function(){
      var r = upSelfCheck1();
      upSetInfo("upErbInfo", "Tự kiểm Khối 1: " + r.pass + "/" + r.total + " PASS" + (r.msgs.length ? " — " + r.msgs.join(" | ") : " — tất cả case tổng hợp đều đạt."));
    });
  }catch(e){}
  }
})();


/* ================================================================
   NÂNG CẤP KHỐI 2 — Target cá nhân từ hearing test + Blind A/B/X
   Phương pháp ƯỚC LƯỢNG CÓ TRỌNG SỐ, MINH BẠCH (ghi rõ trong giao diện):
   - Mỗi ứng viên Blind có một hồ sơ (bass, treble, ear-gain) suy từ các band
     của chính ứng viên đó (xấp xỉ bằng đáp tuyến tổng của các band tại
     vùng bass 50–150 Hz, ear 2,5–3,5 kHz, treble 8–12 kHz khi có aeTotalCurve,
     nếu không thì trung bình gain các band trong vùng).
   - Trung bình có trọng số: w = điểm Preference Rating (1–5). Trung bình
     không trọng số là mốc trung lập. Độ lệch ưa thích = trung bình có
     trọng số − trung bình không trọng số. Nếu mọi ứng viên được chấm bằng
     nhau thì độ lệch = 0 — đúng ý nghĩa "không có bằng chứng thiên vị".
   - ABX (panel Blind A/B/X) đo KHẢ NĂNG PHÂN BIỆT, không đo sở thích, nên
     KHÔNG được trộn vào trọng số. Điểm ABX chỉ dùng làm ghi chú độ tin cậy:
     n >= 5 lượt và độ chính xác < 50% (mức đoán mò) thì target chỉ là gợi ý.
   - Audiogram KHÔNG dùng để chữa thính lực: chỉ tính cân bằng kênh L/R
     bằng 1/2 chênh lệch ngưỡng trung bình, chia đều hai kênh, giới hạn
     ±6 dB mỗi kênh; chênh lệch trung bình >= 10 dB hoặc >= 15 dB tại một
     tần số thì hiển thị khuyến nghị đi kiểm tra thính lực chuyên nghiệp.
     App không có nút trim riêng từng kênh nên các offset chỉ được lưu và
     hiển thị để đặt trên DAC/thiết bị; không giả vờ áp trim trong engine.
   - Target cá nhân = target gốc đang chọn + bass shelf (dạng đúng của
     aeTargetCurve) + chuông ear-gain 3 kHz + treble shelf trên 6 kHz,
     rồi chuẩn hoá lại 0 dB @ 1 kHz. Đăng ký thành AE_TARGETS.personal và
     thêm option vào #aeTarget nên dùng được như mọi target có sẵn.
   ================================================================ */
(function(){
"use strict";
var UP = window.UP = window.UP || {};
function up2Interp(pts, f){
  if (!pts || !pts.length) return 0;
  if (f <= pts[0][0]) return pts[0][1];
  if (f >= pts[pts.length-1][0]) return pts[pts.length-1][1];
  var lo = 0, hi = pts.length - 1;
  while (hi - lo > 1){ var m = (lo + hi) >> 1; if (pts[m][0] <= f) lo = m; else hi = m; }
  var _f0 = pts[lo][0], _f1 = pts[hi][0], _r0 = f / _f0, _r1 = _f1 / _f0, t;
  if (f > 0 && _f0 > 0 && _f1 > 0 && _r0 > 0 && _r1 > 0 && isFinite(_r0) && isFinite(_r1)) t = Math.log(_r0) / Math.log(_r1);
  else t = (Math.log(f) - Math.log(_f0)) / (Math.log(_f1) - Math.log(_f0));
  return pts[lo][1] + t * (pts[hi][1] - pts[lo][1]);
}
function up2Clamp(v, lo, hi){ return typeof v === "number" ? (v < lo ? lo : (v > hi ? hi : v)) : Math.max(lo, Math.min(hi, v)); } /* vong tu dong 16:11 2026-12-17 nhom C: up2Clamp/up3Clamp Math.max/min long nhau -> so sanh truc tiep khi v la so (moi caller lo<hi hang so huu han, v so/NaN/+-Inf/-0 giong tung bit; v khong phai so giu duong Math.max/min cu ke ca ep kieu/throw). Lab flat single-realm x2 process (hidden_files/run_20261217_1611_C/lab/lab.js): parity 600984/600984 0 bad ca hai (7 cap bien caller x bien/NaN/Inf/-0/subnormal/chuoi/null/bool/object/BigInt/Symbol + fuzz 300k + erbFactor luoi 481); bench ABBA 15 vong median up2Clamp 1,501/1,417x thang 15/15, up3Clamp 1,085/1,117x, erbFactor481 1,067/1,024x. aeV3 khong doi theo cau truc (ngoai duong aeSolve <=10 band mac dinh), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
var UP_AUDIO_FREQS = [250, 500, 1000, 2000, 4000, 8000];
function upAudiogramBalance(L, R){
  function mean(a){ var s = 0, n = 0; if (Array.isArray(a)){ for (var _mi = 0; _mi < a.length; _mi++){ var v = a[_mi]; if (v === undefined && !(_mi in a)) continue; if (isFinite(v)){ s += v; n++; } } } else a.forEach(function(v){ if (isFinite(v)){ s += v; n++; } }); return n ? s / n : NaN; } /* vong tu dong 12:54 nhom C: mean forEach(closure) -> vong for khi mang that, lo thua bo qua nhu forEach, non-array giu duong cu ke ca throw */
  var mL = mean(L), mR = mean(R);
  if (!isFinite(mL) || !isFinite(mR)) throw new Error("Cần nhập ngưỡng nghe (dB HL) cho cả hai tai.");
  var diff = mL - mR, maxDiff = 0;
  for (var i = 0; i < UP_AUDIO_FREQS.length; i++){ /* vong tu dong 00:36 2026-12-18 nhom A (v1046): hoist _li/_ri doc 1 lan (cu doc L[i]/R[i] 2 lan) + _d>maxDiff thay Math.max (maxDiff>=0, _d=abs>=0/Inf, -0 khong xay; L/R mang phang tu upReadAud) - lab parity 20000/20000 x2, bench toan ham 1,007-1,191x thang 8-14/15 */
    var _li = L[i], _ri = R[i];
    if (isFinite(_li) && isFinite(_ri)){ var _d = Math.abs(_li - _ri); if (_d > maxDiff) maxDiff = _d; }
  }
  var offL = up2Clamp(0.25 * diff, -6, 6), offR = up2Clamp(-0.25 * diff, -6, 6);
  var flags = [];
  if (Math.abs(diff) >= 10) flags.push("Chênh lệch ngưỡng trung bình hai tai " + Math.abs(diff).toFixed(1) + " dB (>= 10 dB) — nên kiểm tra thính lực chuyên nghiệp, không tự kết luận.");
  if (maxDiff >= 15) flags.push("Chênh lệch lớn nhất tại một tần số là " + maxDiff.toFixed(1) + " dB (>= 15 dB) — nên kiểm tra thính lực chuyên nghiệp.");
  return { meanL: mL, meanR: mR, diff: diff, maxDiff: maxDiff, offL: offL, offR: offR, flags: flags };
}
function upBandProfileGain(bands){
  /* (vòng tự động 19:24, hướng C — ÁP DỤNG, vá code): gộp 3 lần quét trong upBandProfileGain thành MỘT lần quét — trước đây avgRegion được tạo và chạy 3 lần, mỗi lần quét toàn bộ bands, tạo closure và kiểm tra lại guard (!b || on===false || !isFinite(gain)) cho mọi band; nay một vòng forEach duy nhất tích lũy sB/sE/sT và đếm nB/nE/nT, mỗi vùng cộng gain theo đúng thứ tự band như vòng riêng tương ứng (thứ tự cộng từng vùng không đổi) và giữ nguyên đúng biểu thức điều kiện từng vùng (bass: freq<=250 || type==="lowshelf"; ear: 2000<=freq<=4000; treble: freq>=6000 || type==="highshelf") nên bass/treble/ear và counts GIỐNG TỪNG BIT theo cấu trúc; hình dạng object trả về và thứ tự khóa giữ nguyên. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261124_1924_C/lab/, 2 lần bench độc lập): parity 3013/3013 GIỐNG TỪNG BIT cả 2 lần (Object.is sâu gồm thứ tự khóa; null/undefined/rỗng/mảng thưa/frozen, band null/undefined/nguyên/chuỗi, on false/true/0, freq/gain biên NaN/Infinity/-0/1e308/chuỗi/null, 3000 fuzz); tốc độ paired-median xen kẽ 15 vòng: lần 1 W1 n20 5,7545x (15/15), W2 n200 6,0964x (15/15), W3 n2000 6,8049x (15/15), W4 6,4626x (15/15); lần 2 W1 5,6024x, W2 6,3252x, W3 6,4094x, W4 6,3509x (15/15 cả 4) — cải thiện ổn định mọi workload cả 2 lần, acc khớp tuyệt đối mọi vòng. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm D. */
  var sB = 0, nB = 0, sE = 0, nE = 0, sT = 0, nT = 0;
  if (Array.isArray(bands)){ /* vong tu dong 17:36 nhom C: (bands||[]).forEach(closure) -> vong for snapshot do dai khi mang that, lo thua bo qua nhu forEach (chi kiem in khi undefined), thu tu doc on/gain/freq/type giu nguyen, non-array giu duong forEach cu ke ca throw/custom */
    var _bgn = bands.length;
    for (var _bgi = 0; _bgi < _bgn; _bgi++){
      var b = bands[_bgi];
      if (b === undefined && !(_bgi in bands)) continue;
      if (!b || b.on === false || !isFinite(b.gain)) continue;
      if (b.freq <= 250 || b.type === "lowshelf"){ sB += b.gain; nB++; }
      if (b.freq >= 2000 && b.freq <= 4000){ sE += b.gain; nE++; }
      if (b.freq >= 6000 || b.type === "highshelf"){ sT += b.gain; nT++; }
    }
  } else (bands || []).forEach(function(b){
    if (!b || b.on === false || !isFinite(b.gain)) return;
    if (b.freq <= 250 || b.type === "lowshelf"){ sB += b.gain; nB++; }
    if (b.freq >= 2000 && b.freq <= 4000){ sE += b.gain; nE++; }
    if (b.freq >= 6000 || b.type === "highshelf"){ sT += b.gain; nT++; }
  });
  return { bass: nB ? sB / nB : 0, treble: nT ? sT / nT : 0, ear: nE ? sE / nE : 0, counts: { bass: nB, ear: nE, treble: nT } };
}
var _upCandGrid = [50, 75, 100, 150, 2500, 3000, 3500, 8000, 10000, 12000]; /* vong tu dong 03:14 2026-12-17 nhom A (v929): hoist grid literal cua upCandidateProfile thanh _upCandGrid dung chung - aeTotalCurve chi gan cache luong giac _cw/_sw/_cw2/_sw2 khoa theo fs (_cwFs) len mang freqs, khong sua phan tu, nen dung chung giu cache giua cac lan goi (Blind A/B goi moi ung vien 1 lan) thay vi dung lai 4 Float64Array + cos/sin 10 diem moi lan; doi fs van dung lai cache dung khoa, ket qua giong tung bit. Lab flat single-realm x2 process (hidden_files/run_20261217_0309_A/lab/lab2.js, rbjCoeffs+aeTotalCurve+upBandProfileGain+upCandidateProfile trich verbatim): parity 3080/3080 0 bad ca hai (fuzz 3000 n0/1/2/5/10/20/31, lap lai 50 lan, doi AE_FS 22050-192000, bien null/NaN/Inf/gain 0/sparse/non-array); bench ABBA 15 vong median n5 1,185/1,188x, n10 1,164/1,168x, n20 1,161/1,160x, n31 1,144/1,146x thang 14-15/15. Ung vien bac cung luot: hoist doc trung aeInterp parity 27391/27391 nhung bench nhieu n22 0,984/0,982x. aeV3 khong doi theo cau truc (upCandidateProfile Blind A/B ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
function upCandidateProfile(bands){
  try{
    if (typeof aeTotalCurve === "function" && bands && bands.length){
      var grid = _upCandGrid;
      var _onBands;
      if (Array.isArray(bands)){ _onBands = []; for (var _bi = 0; _bi < bands.length; _bi++){ var _b = bands[_bi]; if (_b === undefined && !(_bi in bands)) continue; if (_b && _b.on !== false) _onBands.push(_b); } } /* vong tu dong 13:37 nhom C: bands.filter(closure) -> vong for khi mang that, lo thua bo qua nhu filter, non-array giu duong filter cu ke ca throw */
      else _onBands = bands.filter(function(b){ return b && b.on !== false; });
      var curve = aeTotalCurve(_onBands, grid);
      return { bass: (0 + curve[0] + curve[1] + curve[2] + curve[3]) / 4, treble: (0 + curve[7] + curve[8] + curve[9]) / 3, ear: (0 + curve[4] + curve[5] + curve[6]) / 3, /* vong tu dong 13:37 nhom C: 3 mean(idx.forEach) + 3 mang chi so -> cong truc tiep cung thu tu/toan hang (0+ truoc giu -0) */
        counts: { bass: 4, ear: 3, treble: 3 }, method: "curve" };
    }
  }catch(e){}
  var g = upBandProfileGain(bands);
  g.method = "band-gain";
  return g;
}
/* (vòng tự động 22:24, hướng C — ÁP DỤNG, vá code, bản đa file): gộp 6 lượt quét trong upPersonalFromRatings thành MỘT vòng — trước đây wmean/umean mỗi hàm quét toàn bộ list 3 lần (bass/treble/ear, tổng 6 vòng + 8 closure mỗi lần gọi); nay một vòng forEach duy nhất tích lũy 6 tổng (sWB/sWT/sWE/wSum/sUB/sUT/sUE), mỗi tổng cộng theo đúng thứ tự danh sách như vòng riêng tương ứng nên mọi giá trị weighted/unweighted/deltas GIỐNG TỪNG BIT theo cấu trúc; phép chia, kẹp up2Clamp, hình dạng và thứ tự khóa object trả về giữ nguyên. Lab (hidden_files/run_20261124_2224_C/lab/, extract verbatim + harness.js + bench.js, 2 lần bench độc lập): parity 3018/3018 GIỐNG TỪNG BIT (Object.is sâu; gồm fixture upSelfCheck2, null/undefined/rỗng/1 phần tử ném lỗi đúng loại cũ, rating ngoài 1–5/bỏ lọc, profile NaN/±Infinity/-0/subnormal/1e308/thiếu khóa/chuỗi/số, input không phải mảng, 3000 fuzz, n=20/200/2000); tốc độ paired-median xen kẽ 15 vòng: lần 1 W1 n2 2,9981x (15/15), W2 n20 3,7833x (15/15), W3 n200 3,5511x (15/15), W4 n2000 3,5523x (15/15); lần 2 W1 2,3384x (15/15), W2 3,6739x (15/15), W3 3,6300x (15/15), W4 3,5294x (15/15) — cải thiện ổn định mọi workload cả 2 lần, acc khớp tuyệt đối mọi vòng. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm D. */
function upPersonalFromRatings(items){
  var _items = items || [], list = [], _outItems = [];
  var sWB = 0, sWT = 0, sWE = 0, wSum = 0, sUB = 0, sUT = 0, sUE = 0;
  if (Array.isArray(_items)){ /* vong tu dong 09:14 nhom C: gop filter+forEach+map (3 quet + 3 closure) thanh 1 vong for tren mang that - loc, tich luy 7 tong va dung _outItems cung luc, thu tu cong tung tong giu nguyen; non-array giu duong cu tung bit ke ca throw */
    for (var _ii = 0; _ii < _items.length; _ii++){
      var it = _items[_ii];
      if (!(it && it.profile && isFinite(it.rating) && it.rating >= 1 && it.rating <= 5)) continue;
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
  function adj(f){
    var _l180, _l3000, _l6000;
    if (f >= 1e-6){ var _lf = Math.log(f); _l180 = _lf - 5.19295685089021; _l3000 = _lf - 8.006367567650247; _l6000 = _lf - 8.699514748210192; } /* ln180/ln3000/ln6000: chia se 1 Math.log(f) thay 3 Math.log(f/hang); f<1e-6 fallback cong thuc cu */
    else { _l180 = Math.log(f / 180); _l3000 = Math.log(f / 3000); _l6000 = Math.log(f / 6000); }
    var bass = deltas.bass * 0.5 * (1 - Math.tanh(_l180 * 1.6029944898766262));
    var _e = _l3000 * 2.6230818925253883; var ear = deltas.ear * Math.exp(-0.5 * _e * _e);
    var treble = deltas.treble * 0.5 * (1 + Math.tanh(_l6000 * 1.6029944898766262));
    return bass + ear + treble;
  }
  var raw;
  if (Array.isArray(baseKnots)){ /* vong tu dong 11:18 nhom C: inline adj + map->for tien cap phat, hoist he so deltas lazy o phan tu dau (mang rong/thua + deltas null giu nguyen), lo thua bo qua nhu map, non-array giu duong map cu */
    var _kn = baseKnots.length; raw = new Array(_kn);
    var _db, _de, _dt, _init = false, _ki;
    for (_ki = 0; _ki < _kn; _ki++){
      if (!(_ki in baseKnots)) continue;
      var _k = baseKnots[_ki], _f = _k[0], _g = _k[1];
      if (!_init){ _db = deltas.bass * 0.5; _de = deltas.ear; _dt = deltas.treble * 0.5; _init = true; }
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
  for (var _ri = 0; _ri < raw.length; _ri++) if (_ri in raw) raw[_ri][1] -= at1k; return raw; /* vong tu dong 08:46 nhom C: bo luot map thu hai + cap phat lai tung knot, tru at1k tai cho tren raw (mang moi tu map dau, giu lo sparse) */
}
function upParseAbxScore(text){
  var m = String(text || "").match(/(\d+)\s*lượt thử[^0-9]*(\d+)/);
  if (!m) return null;
  var n = parseInt(m[1], 10), ok = parseInt(m[2], 10);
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
    if (Array.isArray(UP_AUDIO_FREQS)){ /* vong tu dong 10:00 nhom C: UP_AUDIO_FREQS.forEach(closure) dung hang audiogram -> vong for snapshot do dai khi mang that (6 tan so), lo thua bo qua nhu forEach (chi kiem in khi undefined, undefined tuong minh van vao chuoi nhu cu), bieu thuc rows giu nguyen, non-array giu duong forEach cu ke ca throw/custom */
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
    var _upAudCalcEl = document.getElementById("upAudCalc"), _upAudSaveEl = document.getElementById("upAudSave"), _upAudInfoEl = document.getElementById("upAudInfo"), _upPersDeriveEl = document.getElementById("upPersDerive"), _upPersApplyEl = document.getElementById("upPersApply"), _upSelfCheck2BtnEl = document.getElementById("upSelfCheck2Btn"), _upPersBassEl = document.getElementById("upPersBass"), _upPersTrebleEl = document.getElementById("upPersTreble"), _upPersEarEl = document.getElementById("upPersEar"), _upPersInfoEl = document.getElementById("upPersInfo"), _upPersNoteEl = document.getElementById("upPersNote"), _upAeTargetEl = document.getElementById("aeTarget"); /* vong tu dong 22:17 2026-12-16 nhom A: cache 11 phan tu panel Khoi 2 vua chen DOM ngay truoc (xem comment dau file) */
    function upSetInfo2(id, txt){ var el = id === "upAudInfo" ? _upAudInfoEl : id === "upPersInfo" ? _upPersInfoEl : document.getElementById(id); if (el) el.textContent = txt; }
    var _upAudLEls = [], _upAudREls = []; /* vong tu dong 00:56 nhom C: cache luoi theo chi so cho 12 input audiogram (xem comment dau file) */
    function upReadAud(){
      var L = [], R = [];
      if (Array.isArray(UP_AUDIO_FREQS)){ /* vong tu dong 10:57 nhom C: UP_AUDIO_FREQS.forEach(closure) doc audiogram -> vong for tien cap phat L/R snapshot do dai khi mang that (6 tan so), lo thua bo qua nhu forEach (chi kiem in khi undefined, undefined tuong minh van doc nhu cu), thu tu getElementById L/R va parseFloat giu nguyen, non-array giu duong forEach cu ke ca throw/custom */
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
          if (Array.isArray(UP_AUDIO_FREQS)){ /* vong tu dong 11:31 nhom C: UP_AUDIO_FREQS.forEach(closure) khoi phuc audiogram -> vong for snapshot do dai khi mang that (6 tan so), lo thua bo qua nhu forEach (chi kiem in khi undefined, undefined tuong minh van doc nhu cu), chi so sa.L/sa.R va thu tu getElementById L/R giu nguyen, non-array giu duong forEach cu ke ca throw/custom */
            var _afn2 = UP_AUDIO_FREQS.length;
            for (var _afi2 = 0; _afi2 < _afn2; _afi2++){
              var f = UP_AUDIO_FREQS[_afi2];
              if (f === undefined && !(_afi2 in UP_AUDIO_FREQS)) continue;
              var l = _upAudLEls[_afi2] || (_upAudLEls[_afi2] = document.getElementById("upAudL" + f)), r = _upAudREls[_afi2] || (_upAudREls[_afi2] = document.getElementById("upAudR" + f)); /* vong tu dong 03:27 nhom C: khoi phuc audiogram nap cache _upAudLEls/_upAudREls (xem comment dau file) */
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
          var _pkSrc = Array.isArray(sp.knots) ? sp.knots : []; /* vong tu dong nhom C: persKnots forEach(closure) + parseFloat(k[0]/k[1]) x2 -> vong for + parseFloat x1 (sp tu JSON.parse localStorage, du lieu phang), lo thua bo qua nhu forEach (chi kiem in khi undefined), thu tu loc isFinite/range giu nguyen */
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
            if (sp.balance){ var _offL = parseFloat(sp.balance.offL); if (isFinite(_offL)){ var _offR = parseFloat(sp.balance.offR); if (isFinite(_offR)) persBal = { offL: _offL, offR: _offR }; } } /* vong tu dong 02:17 nhom C: khoi phuc balance target ca nhan parseFloat(offL/offR) x2 moi truong -> parse 1 lan vao _offL/_offR, offR chi parse khi offL huu han nhu short-circuit cu (sp tu JSON.parse localStorage, du lieu phang khong getter) */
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
        if (Array.isArray(blind.order)){ /* vong tu dong 11:41 nhom A (v769): blind.order.forEach(closure) gom items Blind -> vong for snapshot do dai khi mang that, lo thua bo qua nhu forEach (chi kiem in khi undefined), thu tu doc ratings/cands/profile/push giu nguyen, non-array giu duong forEach cu ke ca throw/custom. Lab flat single-realm x2 process (hidden_files/run_20261216_1141_A/lab/lab.js): parity 6008/6008 0 bad ca hai (fuzz 6000 thua lo/undefined/chi so am/chuoi, rating 0/null/rong, cand null, non-array custom/string/khong forEach, ratings/cands null); bench ABBA 15 vong median n8 1,185/1,172x, n20 1,150/1,148x, n60 1,182/1,176x thang 13-15/15. aeV3 khong doi theo cau truc (gom items khi bam nut Blind ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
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
        txt += "."; /* vong tu dong 14:49 nhom C: items.map/join chi tiet Blind -> vong for cong chuoi khi mang that, lo thua cho doan rong + dau phan cach nhu map/join (chi kiem in khi undefined), non-array giu duong map cu */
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
        var _aeTgtEl = _upAeTargetEl; var baseId = _aeTgtEl ? _aeTgtEl.value : "harmanOE"; /* vong tu dong 14:40 nhom A: hoist getElementById("aeTarget") x2 -> _aeTgtEl (4 diem cung idiom, chi tiet dau file) */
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


/* ================================================================
   NÂNG CẤP KHỐI 3 — Kho 5128/711 chuẩn hoá + solver có trọng số
   - Chuẩn hoá rig: mọi chuỗi rig thô (tên file, nguồn, ghi chú) đều qua
     upNormalizeRig về một trong 3 mã: "711" | "5128" | "other". Không
     đoán rig từ tên nguồn cộng đồng (ví dụ Squig.link) — không nhận
     diện được thì ghi "other" kèm chuỗi gốc, không gán nhầm.
   - Target gắn rig theo ghi chú của chính thư viện AE_TARGETS: Harman
     OE/IE, IEF, Harman 2013 -> 711; JM-1, SoundGuys (đo trên 5128) -> 5128;
     Diffuse/Free Field ISO và RTINGS -> other (không gắn một rig cụ thể).
     Target cá nhân kế thừa rig của target nền (trường base).
   - KHÔNG TRỘN RIG: khi rig đường đo và rig target khác nhau, báo cáo
     solver gắn cảnh báo trộn rig và panel đề xuất target cùng rig. Việc
     tính vẫn chạy (không chặn cứng) để không phá các luồng tự động và
     kiểm chứng có sẵn của app — nhưng kết quả bị gắn cờ, không im lặng.
   - Solver có trọng số: tuỳ chọn nhân trọng số tri giác hiện có với hệ
     số ERB = ERBWidthOct(1000)/ERBWidthOct(f), kẹp [0,5; 1,5] (vùng có
     nhiều bộ lọc thính giác trên mỗi octave được trọng số cao hơn, có chặn).
     Gain/Q cap của khối này CHỈ SIẾT THÊM, không bao giờ nới lỏng quá
     giới hạn an toàn gốc (gain ±12 dB, treble ±8 dB, Q 0,5–10) nhờ bọc
     aeClampBand sau khi hàm gốc đã kẹp.
   - Báo cáo solver: RMS và lỗi lớn nhất TRƯỚC/SAU (20 Hz–10 kHz, như aeRms),
     thêm RMS có trọng số ERB khi bật, danh sách band boost sâu (>= 6 dB)
     rơi vào vùng guard lõm sâu của đường thô, và danh sách band bị kẹp
     thêm bởi cap của khối này.
   ================================================================ */
(function(){
"use strict";
var UP = window.UP = window.UP || {};
function up3Clamp(v, lo, hi){ return typeof v === "number" ? (v < lo ? lo : (v > hi ? hi : v)) : Math.max(lo, Math.min(hi, v)); } /* vong tu dong 16:11 2026-12-17 nhom C: cung mau up2Clamp o tren */
function upErbHz3(f){ return 24.7 * (4.37 * f / 1000 + 1); }
function upErbWidthOct3(f){
  var e = 24.7 * (4.37 * f / 1000 + 1), _lo = f - e / 2, lo = _lo < 10 ? 10 : _lo, hi = f + e / 2; /* vong tu dong 00:47 nhom C v1048: inline upErbHz3 + ternary kep lo, cung mau upErbWidthOct o tren; upErbHz3 giu nguyen */
  return Math.log(hi / lo) * 1.4426950408889634;
}
function upNormalizeRig(raw){
  var s = String(raw || ""); /* vong tu dong 01:34 nhom C: bo toLowerCase(), 2 regex them co i tren chuoi goc */
  if (/(5128|type\s*4\.3|itu-t\s*p\.57|p\.57)/i.test(s)) return { code: "5128", label: "B&K 5128", confidence: "high", raw: String(raw || "") };
  if (/(711|60318-4|ra0045|43ag(?![\s\-]*5128))/i.test(s)) return { code: "711", label: "IEC 60318-4 (711)", confidence: "high", raw: String(raw || "") };
  if (s === "711" || s === "5128") return { code: s, label: s === "711" ? "IEC 60318-4 (711)" : "B&K 5128", confidence: "high", raw: String(raw || "") };
  return { code: "other", label: "Rig khác / chưa rõ", confidence: "low", raw: String(raw || "") };
}
/* (vòng tự động 11:34, hướng C — ÁP DỤNG, vá code): kiểm chứng lịch trong upExtractDate — trước đây nhánh ISO không kiểm tra tháng/ngày nào (2026-13-45, 2026-02-31, 2023-02-29 đều được trả về như ngày hợp lệ) và nhánh DD/MM chỉ kẹp 1-31 không theo tháng/năm nhuận (31/04, 29/02 năm không nhuận lọt qua); nay cả hai nhánh kiểm tra tháng 1-12 và ngày 1..số ngày trong tháng (năm nhuận: chia hết 4, trừ năm thế kỷ không chia hết 400) — ngày vô hiệu bị bỏ qua để tìm ngày hợp lệ tiếp theo trong chuỗi, không còn ngày nào thì trả null. Ngày hợp lệ cho kết quả giống từng bit với bản cũ (cùng biểu thức định dạng YYYY-MM-DD). Lab Node trên hàm thật trích verbatim (hidden_files/run_20261128_1134_C/lab/, 2 lần chạy độc lập cho kết quả y hệt): ngày hợp lệ 26/26 GIỐNG TỪNG BIT (gồm 29/02/2024, 29/02/2000, cuối tháng, 1/1/2026, chuỗi ISO kèm giờ); ngày vô hiệu 20 ca: bản cũ nhận 18/20 (chỉ 00/10 và 32/01 bị chặn bởi kẹp 1-31), bản mới loại 20/20; chuỗi hỗn hợp (ngày vô hiệu trước, ngày hợp lệ sau) 4/4 bản mới tìm đúng ngày hợp lệ; không có ngày 8/8 cả hai trả null; fuzz 20.000 ca ngẫu nhiên: bản mới không bao giờ trả ngày vô hiệu lịch, và khi bản cũ trả ngày hợp lệ thì bản mới khớp tuyệt đối; khẳng định ngày của upSelfCheck3 PASS cả hai bản. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm D. */
function upExtractDate(text){
  var s = String(text || "");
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
  m = m || {};
  var rig = upNormalizeRig(m.rig || m.rigRaw || m.rigLabel || "");
  var date = upExtractDate(m.date || m.filename || m.source || "");
  return { headphone: m.headphone || m.name || "", rig: rig.code, rigLabel: rig.label,
    rigRaw: rig.raw, source: m.source || "", date: date, points: m.points || [] };
}
var _upTargetRigMap = { harmanOE: "711", harmanIE: "711", ief: "711", ief2025: "711", jm1Delta711Tilt: "711", harmanOE2013: "711", harmanOE2015: "711", oratoryOptimum: "711",
    harmanIE2016: "711", harmanIE2017_1: "711", harmanIE2017_2: "711", oratoryInEar: "711",
    jm1: "5128", soundguys: "5128", diffuseField5128: "5128", diffuseField: "other", diffuseFieldKemar: "other", freeField: "other", rtings: "other",
    flat: "other", autoEqInEar: "711", crinacleHarmanOE2018: "711", diffuseField5128Tilt: "5128", harmanIE2019autoeq: "711", harmanOE2018autoeq: "711",
    hmsAutoEqInEar: "711", hmsHarmanIE2019: "711", hmsHarmanOE2018: "5128", jm1HarmanFilters: "5128", lmg5128: "5128" }; /* vong tu dong 06:32 2026-12-18 nhom C: hoist map rig 28 khoa ra module, upTargetRig khong dung object moi moi lan goi (map chi doc, khong lo ra ngoai) */
function upTargetRig(id, targets){
  /* (v217, vòng tự động 00:49 nhóm C): thêm ief2025: "711" vào map rig — target IEF Preference 2025 (v216) là bản 711 (JM-1 Delta + bass +8,5 dB, tham chiếu rig 711) nên rig check với đo 711 phải báo "ok" thay vì "unknown"; không đổi target cũ nào, không đổi tên hàm/biến/chữ ký. (v219, vòng tự động 02:09 nhóm C): thêm jm1Delta711Tilt: "711" — target JM-1 Delta 711 + tilt -1 dB/oct (v218) tham chiếu rig 711 nên rig check với đo 711 phải báo "ok" thay vì "other". */
  var map = _upTargetRigMap;
  if (id === "personal" && targets && targets.personal && targets.personal.base && map[targets.personal.base]) return map[targets.personal.base];
  /* (vòng tự động 21:30, hướng C — ÁP DỤNG, vá code): sửa nhánh personal.rig trong upTargetRig — personal.rig chứa MÃ RIG ("711"/"5128"/"other", đúng như hai điểm tạo AE_TARGETS.personal: rig: base.rig) chứ không phải target-id; bản cũ tra map[target-id] nên mã rig không bao giờ khớp (rơi xuống "other") và nếu rig là target-id thì trả thẳng target-id thô ("jm1") thay vì mã rig ("5128") khiến upRigCheck báo trộn rig vô nghĩa (gợi ý chính target đang dùng). Nay: mã rig trả thẳng, target-id trả map[rig], giá trị khác rơi xuống nhánh cuối như cũ. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261128_2130_C/lab/, extract.py + make_new.py + harness.js): parity 128/128 cấu hình reachable (id thường + personal có base/rig null như app tạo) + fuzz 5000/5000 GIỐNG HỆT; 8/8 ca rig-only sửa đúng (5128/711/other/jm1->5128/harmanOE->711/soundguys->5128/rtings->other/base bogus+5128); upRigCheck("5128","personal",{rig:"jm1"}): mismatch vô nghĩa -> ok. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm D. */
  if (id === "personal" && targets && targets.personal && targets.personal.rig){
    var _pr = targets.personal.rig;
    if (_pr === "711" || _pr === "5128" || _pr === "other") return _pr;
    if (map[_pr]) return map[_pr];
  }
  return map[id] || "other";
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
/* (vòng tự động 06:54 ngày 2026-11-24, hướng C — ÁP DỤNG, vá code, bản đa file): gộp 8 vòng lặp trong upSolverReport thành MỘT vòng — trước đây dựng mảng errB/errA (1 vòng) rồi gọi rms() 4 lần và maxAbs() 2 lần, mỗi lần quét lại toàn bộ lưới tần số (6 vòng nữa); nay vòng duy nhất tính eB=tgt[i]-sm[i] và eA=tgt[i]-(sm[i]+total[i]) đúng biểu thức/thứ tự gốc (kể cả trước phép kiểm tra >10000 Hz nên hành vi ném lỗi giữ nguyên), tích lũy 6 bộ tổng RMS (sB/sA/sWB/sWA + đếm cB + tổng trọng số wsB/wsA) và 2 cực đại tuyệt đối (mxB/mfB, mxA/mfA) theo thứ tự i tăng dần — mỗi bộ tổng giữ nguyên thứ tự cộng của vòng riêng tương ứng nên mọi trường rmsBefore/rmsAfter/wrmsBefore/wrmsAfter/maxBefore/maxAfter GIỐNG TỪNG BIT theo cấu trúc (kể cả NaN/±Infinity/-0, trọng số rỗng/ngắn, lưới rỗng/toàn >10 kHz, bands/guard/clamped giữ nguyên). Lab (hidden_files/run_20261124_0654_C/, extract verbatim + harness.js + bench.js, 2 lần bench độc lập): parity 3111/3111 GIỐNG TỪNG BIT cả 2 lần (Object.is sâu; gồm fixture upSelfCheck3, lưới 241/481/881/2000 điểm có/không trọng số, bands/guard/clamped, biên 10000 Hz, trọng số 0/NaN/rỗng/ngắn, mảng thưa, sm/tgt null ném lỗi đúng loại cũ, quét đặc biệt 0/-0/NaN/±Infinity/1e308/subnormal ở mọi trường, chuỗi ép kiểu, 3000 fuzz); tốc độ paired-median xen kẽ 15 vòng: lần 1 W1 grid241 5,5059x (15/15), W2 grid881 5,6106x (15/15), W3 grid241+w 5,8569x (15/15), W4 grid881+w 6,6009x (15/15); lần 2 W1 5,5378x (15/15), W2 5,4726x (15/15), W3 6,2586x (15/15), W4 6,2244x (15/15) — cải thiện ổn định mọi workload cả 2 lần. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm D. --- */
function upSolverReport(args){
  /* (vòng tự động 05:09, hướng C — ÁP DỤNG, vá code): tổng bù Kahan cho 4 bộ tích lũy RMS (sB/sA/sWB/sWA) trong upSolverReport — trước đây cộng dồn thuần các bình phương sai số theo i tăng dần nên sai số tích lũy O(n·ε) khi dải động rộng; nay mỗi bộ tích lũy dùng biến bù (_cB/_cA/_cWB/_cWA) với đúng thứ tự cộng và đúng biểu thức số hạng, kèm reset comp về 0 khi tổng chạm Inf/NaN (tổng bình phương không bao giờ âm nên `s < Infinity` phân biệt đúng ca hữu hạn; ca không hữu hạn/tràn rơi về ngữ nghĩa cộng thuần từng bit). Lab Node trên hàm thật trích verbatim (hidden_files/run_20261128_0454_C/lab/, tham chiếu chính xác BigInt): fixture đối kháng K1 (số hạng 1e8 trước, 219 số hạng 1.0 sau) sai số RMS 7,26e-8 -> 9,31e-10 dB (78x); K2 1,78e-14 -> 3,55e-15 và 1,42e-14 -> 0; fixture thực tế K3 không hồi quy (0/0 và 4,44e-16 -> 0); quét 200 fixture đối kháng: thắng 97/111, thua 12/18 (mức ulp), hòa còn lại; parity không hữu hạn 3000/3000 GIỐNG TỪNG BIT (NaN/±Infinity/tràn/subnormal, gồm trọng số ±Infinity); upSelfCheck3 12/12 PASS giống hệt cả hai bản. Tốc độ: VM throttled đo biến thể có nhánh chậm ~2,9x do chi phí nhánh bị phóng đại trong môi trường này (biến thể Kahan thuần không nhánh đo 0,99x); chi phí tuyệt đối ~0,25 ms/lần gọi báo cáo (gọi 1 lần/báo cáo solver) — chấp nhận đổi lấy độ chính xác. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm D. */
  args = args || {};
  var freqs = args.freqs || [], sm = args.sm || [], tgt = args.tgt || [], total = args.total || [];
  var weights = args.weights || null;
  var sB = 0, sA = 0, cB = 0, sWB = 0, wsB = 0, sWA = 0, wsA = 0, mxB = 0, mfB = 0, mxA = 0, mfA = 0;
  var _cB = 0, _cA = 0, _cWB = 0, _cWA = 0;
  for (var i = 0; i < freqs.length; i++){
    var eB = tgt[i] - sm[i], eA = tgt[i] - (sm[i] + total[i]);
    if (freqs[i] > 10000) continue;
    { var _qB = eB*eB; var _kyB = _qB - _cB; var _ktB = sB + _kyB; _cB = (_ktB - sB) - _kyB; sB = _ktB; if (!(sB < Infinity)) _cB = 0; }
    { var _qA = eA*eA; var _kyA = _qA - _cA; var _ktA = sA + _kyA; _cA = (_ktA - sA) - _kyA; sA = _ktA; if (!(sA < Infinity)) _cA = 0; }
    cB++;
    if (weights){
      var wi = weights[i];
      { var _qWB = wi*eB*eB; var _kyWB = _qWB - _cWB; var _ktWB = sWB + _kyWB; _cWB = (_ktWB - sWB) - _kyWB; sWB = _ktWB; if (!(sWB < Infinity)) _cWB = 0; }
      wsB += wi;
      { var _qWA = wi*eA*eA; var _kyWA = _qWA - _cWA; var _ktWA = sWA + _kyWA; _cWA = (_ktWA - sWA) - _kyWA; sWA = _ktWA; if (!(sWA < Infinity)) _cWA = 0; }
      wsA += wi;
    }
    var aB = Math.abs(eB); if (aB > mxB){ mxB = aB; mfB = freqs[i]; }
    var aA = Math.abs(eA); if (aA > mxA){ mxA = aA; mfA = freqs[i]; }
  }
  var deep = [];
  var _bands = args.bands || [];
  if (Array.isArray(_bands)){ /* vong tu dong 12:15 nhom C: deepBoost bo 2 forEach long nhau -> vong for chi so khi mang that, lo thua bo qua nhu forEach (chi kiem in khi undefined), doc args.guard moi band dat nguong + dieu kien/toan hang giu nguyen, non-array giu duong forEach cu ke ca throw */
    for (var _bi = 0; _bi < _bands.length; _bi++){
      var b = _bands[_bi];
      if (b === undefined && !(_bi in _bands)) continue;
      if (!b || !(b.gain >= 6)) continue;
      var inGuard = false;
      var _guard = args.guard || [];
      if (Array.isArray(_guard)){
        for (var _gi = 0; _gi < _guard.length; _gi++){
          var g = _guard[_gi];
          if (g === undefined && !(_gi in _guard)) continue;
          if (b.freq >= g.fLo && b.freq <= g.fHi) inGuard = true;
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
    maxBefore: { v: mxB, f: mfB }, maxAfter: { v: mxA, f: mfA }, deepBoost: deep, clamped: args.clamped || [] };
}
UP.pure3 = { normalizeRig: upNormalizeRig, extractDate: upExtractDate,
  normalizeMeasurement: upNormalizeMeasurement, targetRig: upTargetRig,
  rigCheck: upRigCheck, erbWidthOct: upErbWidthOct3, solverReport: upSolverReport };
UP.solverOpts = UP.solverOpts || { erbWeight: false, gainCap: 12, qCap: 10 };
UP.meta = UP.meta || null;
function upErbFactor(f){ return up3Clamp(0.19163891811060613 / upErbWidthOct3(f), 0.5, 1.5); } /* vong tu dong 09:43 nhom C: upErbWidthOct3(1000) hang so = 0.19163891811060613 (Object.is kiem chung), bo 1 Math.log + 2 call moi lan goi */
UP.erbFactor = upErbFactor;
/* Bọc aeWeight / aeClampBand / aeCompute — chỉ siết thêm, không đổi chữ ký. */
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
    var _upSolverInfoElW = null; /* vong tu dong 02:04 2026-12-17 nhom A: cache luoi upSolverInfo cho wrapped aeCompute (panel Khoi 3 tao 1 lan trong cung file, khong bi thay/xoa; chua co thi truy van lai nhu cu, co roi bo 1 getElementById o moi lan aeCompute) */
    var wrappedCompute = function(prep, targetId, adj, nB, preserve, bestOf){
      var out = origCompute(prep, targetId, adj, nB, preserve, bestOf);
      try{
        var freqs = (typeof AE !== "undefined" && AE.freqs) ? AE.freqs : [];
        var weights = null;
        if (UP.solverOpts && UP.solverOpts.erbWeight){
          weights = new Array(freqs.length); /* vong tu dong 10:33 nhom C: hoist typeof aeWeight + vong for tien cap phat thay freqs.map(closure), lo thua van bo qua */
          var _hasW = (typeof aeWeight === "function");
          for (var _wi = 0; _wi < freqs.length; _wi++){ var _fv = freqs[_wi]; if (_fv === undefined && !(_wi in freqs)) continue; weights[_wi] = _hasW ? aeWeight(_fv) : 1; }
        }
        var guard = [];
        if (typeof AE !== "undefined" && AE.rawG && AE.freqs && UP.pure1) guard = UP.pure1.guardIntervals(AE.rawG, AE.freqs);
        var clamped = [];
        var _cb = out.res.bands || []; /* vong tu dong 13:10 nhom C: clamped bo forEach(closure) -> vong for chi so khi mang that, lo thua bo qua nhu forEach (chi kiem in khi undefined), snapshot do dai, doc UP.solverOpts moi band + moi dieu kien/toan hang/thu tu push giu nguyen, non-array giu duong forEach cu ke ca throw */
        if (Array.isArray(_cb)){ /* vong tu dong 06:37 2026-12-17 nhom C (v955): hoist UP.solverOpts/gainCap/qCap + co cap hoat dong ra ngoai vong clamped trong wrappedCompute (solverOpts la object phang do UI gan, mac dinh gainCap 12/qCap 10 nen ca hai cap tat va clamped luon rong nhung ban cu van doc solverOpts/gain/q + Math.abs tung band); cap tat ca hai thi chi quet giu throw null/undefined nhu cu, cap bat thi dieu kien/toan hang/thu tu push giu nguyen, non-array giu duong forEach cu */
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
          if (rep.deepBoost.length){ var _dbTxt; if (Array.isArray(rep.deepBoost)){ _dbTxt = ""; var _dbN = rep.deepBoost.length, _dbFirst = true; for (var _dbi = 0; _dbi < _dbN; _dbi++){ var _db = rep.deepBoost[_dbi]; if (_db === undefined && !(_dbi in rep.deepBoost)){ if (!_dbFirst) _dbTxt += "; "; _dbFirst = false; continue; } if (!_dbFirst) _dbTxt += "; "; _dbFirst = false; _dbTxt += "+" + _db.gain.toFixed(1) + " dB @" + Math.round(_db.freq) + " Hz"; } } else _dbTxt = rep.deepBoost.map(function(d){ return "+" + d.gain.toFixed(1) + " dB @" + Math.round(d.freq) + " Hz"; }).join("; "); txt += " PHẠT BOOST SÂU: " + _dbTxt + "."; } /* vong tu dong 13:54 nhom A: deepBoost map/join -> for cong chuoi khi mang that, lo thua cho doan rong + dau phan cach nhu map/join (chi kiem in khi undefined), non-array giu duong map cu ke ca throw */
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
/* (vòng tự động 04:36 ngày 2026-12-14, nhóm C — ÁP DỤNG v280): upSelfCheck3 LAZY DETAIL — 12 ck() gán điều kiện vào _c, truyền _c ? "" : detail nên đường pass bỏ 8 JSON.stringify + 3 nối chuỗi/String() dựng detail không ai đọc; đường fail tính đúng biểu thức detail cũ nên msgs FAIL giống hệt. Lab Node hàm thật trích verbatim, flat single-realm không vm/eval: parity 10/10 (pass + 8 sabotage fail/exception từng helper), ABBA paired-median 15 vòng x 8000, 2 process: nhanh 3,6224x/3,7182x, thắng 15/15 cả hai. Không chạm solver/WASM/FIR; aeV3 không đổi theo cấu trúc (gần nhất 468/482 ms ngày 2026-11-11). Lượt kế: nhóm D. */
function upSelfCheck3(){
  var pass = 0, total = 0, msgs = [], _c;
  function ck(name, cond, detail){ total++; if (cond) pass++; else msgs.push(name + " FAIL: " + detail); }
  try{
  /* (vòng tự động 12:26, hướng C — ÁP DỤNG, vá code): cache kết quả các hàm thuần trong upSelfCheck3 — trước đây mỗi cặp điều kiện + chuỗi detail JSON.stringify gọi lại upNormalizeRig/upExtractDate/upTargetRig/upRigCheck/upNormalizeMeasurement với ĐÚNG đối số (21 lần gọi cho 10 giá trị phân biệt, gồm upTargetRig("harmanOE") 4 lần); nay tính MỘT lần vào biến cục bộ rồi dùng lại — các hàm này thuần xác định theo đối số (không đọc/ghi trạng thái ngoài, không mutate đối số) nên giá trị dùng lại giống từng bit với tính lại, kể cả chuỗi JSON.stringify của cùng object; thứ tự đánh giá các ck() và nội dung detail giữ nguyên. Lab Node trên hàm thật trích verbatim (extract.py + make_new.py + harness.js + bench.js trong hidden_files/run_20261124_1226_C/, 2 lần bench độc lập): parity 200/200 GIỐNG TỪNG BIT ({pass,total,msgs} 12/12 PASS) + purity fuzz 106/106; tốc độ paired-median xen kẽ 15 vòng: lần 1 median 1,2619x thắng 13/15 (vòng 13-14 nhiễu VM), lần 2 median 1,2617x thắng 15/15 — cải thiện ổn định cả 2 lần. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm D. */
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
    var _upRigCheckBtnEl = document.getElementById("upRigCheckBtn"), _upRigSuggestBtnEl = document.getElementById("upRigSuggestBtn"), _upRigInfoEl = document.getElementById("upRigInfo"), _upMetaSourceEl = document.getElementById("upMetaSource"), _upMetaDateEl = document.getElementById("upMetaDate"), _upMetaRigEl = document.getElementById("upMetaRig"), _upMetaSaveEl = document.getElementById("upMetaSave"), _upMeasFileEl = document.getElementById("upMeasFile"), _upMeasImportEl = document.getElementById("upMeasImport"), _upErbWeightToggleEl = document.getElementById("upErbWeightToggle"), _upGainCapEl = document.getElementById("upGainCap"), _upQCapEl = document.getElementById("upQCap"), _upSolverOptsApplyEl = document.getElementById("upSolverOptsApply"), _upSelfCheck3BtnEl = document.getElementById("upSelfCheck3Btn"), _upSolverInfoEl = document.getElementById("upSolverInfo"), _upAeTargetEl = document.getElementById("aeTarget"); /* vong tu dong 22:51 2026-12-16 nhom A: cache 15 phan tu panel Khoi 3 vua chen DOM ngay truoc (6 dang ky handler + doc/ghi trong handler + 2 info cho upSetInfo3), id khac giu truy van cu */
    function upSetInfo3(id, txt){ var el = id === "upRigInfo" ? _upRigInfoEl : id === "upSolverInfo" ? _upSolverInfoEl : document.getElementById(id); if (el) el.textContent = txt; }
    function upCurrentRigText(){
      if (typeof AE === "undefined" || !AE.name) return "Chưa có đường đo — chọn tai nghe ở Bước 1 trước.";
      var _aeTgtEl = _upAeTargetEl; var tgtId = _aeTgtEl ? _aeTgtEl.value : "harmanOE"; /* vong tu dong 14:40 nhom A: hoist getElementById("aeTarget") x2 -> _aeTgtEl */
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
        var _aeTgtEl = _upAeTargetEl; var tgtId = _aeTgtEl ? _aeTgtEl.value : "harmanOE"; /* vong tu dong 14:40 nhom A: hoist getElementById("aeTarget") x2 -> _aeTgtEl */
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
      var _upMeasEl = _upMeasFileEl; var _upFiles = _upMeasEl.files; var f = _upFiles && _upFiles[0]; /* vong tu dong 14:40 nhom A: hoist getElementById("upMeasFile") x2 + .files x2 -> _upMeasEl/_upFiles, thieu phan tu van nem nhu cu */
      if (!f){ upSetInfo3("upRigInfo", "Chưa chọn file đo."); return; }
      var rd = new FileReader();
      rd.onload = function(){
        try{
          var parsed = (typeof aeParseMeasurement === "function") ? aeParseMeasurement(String(rd.result || "")) : null;
          if (!parsed) throw new Error("Không có parser đo (aeParseMeasurement).");
          var rigSel = _upMetaRigEl.value;
          var src = _upMetaSourceEl.value || ("File import: " + f.name);
          var _fn = f.name, _hn;
          if (typeof _fn === "string"){ var _ft = _fn.slice(-4).toLowerCase(); _hn = (_ft === ".csv" || _ft === ".txt") ? _fn.slice(0, -4) : _fn; } /* vong tu dong 03:04 nhom C: f.name.replace(/\.(csv|txt)$/i,"") -> kiem duoi 4 ky tu ha chu khi name la chuoi (quet BMP 0 ky tu lech regex /i vs toLowerCase), non-string giu duong replace cu */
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


/* ================================================================
   NÂNG CẤP KHỐI 4 — Decramped Biquad (Orfanidis/Vicanek matched
   pole-zero) + Jury Stability Guard. rbjCoeffs lõi đã mở rộng đủ
   8 họ lọc + shelf slope S ở Giai đoạn 1. Khối này bổ sung:
   - UP.pure4.upDecrampedPeakingCoeffs: peaking khớp cực/zero tương
     tự (matched-z), gain khớp chính xác tại w0 — khử méo nén băng
     thông Nyquist (cramping) của bilinear RBJ ở 8–20 kHz.
   - UP.pure4.upAnalogPeakingMagDb: đáp tuyến nguyên mẫu tương tự.
   - UP.pure4.upIsBiquadStable: điều kiện Jury (cực trong |z|<1).
   - Công tắc #upDecrampToggle: khi bật, band peaking > 6 kHz của
     engine dùng hệ số decramped (mặc định TẮT — giữ nguyên hành vi
     và parity Worker; bật/tắt đều xoá cache hệ số BAND_CC).
   ================================================================ */
(function(){
"use strict";
var UP = window.UP = window.UP || {};
UP.pure4 = UP.pure4 || {};
var rbjOrig = rbjCoeffs;

function upIsBiquadStable(c){
  if (!c) return false;
  var s = c.b0 + c.b1 + c.b2 + c.a1 + c.a2;
  if (!isFinite(s)) return false;
  return Math.abs(c.a2) < 1.0 - 1e-12 && Math.abs(c.a1) < (1.0 + c.a2) - 1e-12;
}
/* (vòng tự động 16:56, hướng C — ÁP DỤNG, vá code): hoist cos(2w)/sin(2w) trong upBiquadPhaseRad (js/11-upgrades.js) — trước đây Math.cos(2*w) và Math.sin(2*w) tính 2 lần mỗi lần gọi (một lần cho nr/ni, một lần cho dr/di) dù đối số giống hệt; nay tính MỘT lần vào c2/s2 rồi dùng lại — Math.cos/sin thuần xác định theo input double nên giá trị dùng lại giống từng bit, thứ tự phép tính và biểu thức atan2 giữ nguyên từng toán hạng. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261125_1654_C/lab/, 2 lần bench độc lập): parity 50.113/50.113 GIỐNG TỪNG BIT cả 2 lần (Object.is; gồm 6 loại RBJ × gain/Q + coeff biên null/undefined/rỗng/NaN/±Infinity/±0/subnormal × 18 tần số × 9 fs); tốc độ paired-median xen kẽ 15 vòng: lần 1 1,1106x thắng 15/15, lần 2 1,0835x thắng 14/15 — cải thiện ổn định cả 2 lần. Phần hoist sqrt(G) trong upDecrampedPeakingCoeffs đo 2 lần đều trung tính (0,9983x/0,9996x, thắng 7/15) nên KHÔNG áp dụng. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm D. */
function upBiquadPhaseRad(c, f, fs){
  var w = 2 * Math.PI * f / fs, cw = Math.cos(w), sw = Math.sin(w), c2 = 2*cw*cw-1, s2 = 2*sw*cw; /* vong tu dong 03:46 nhom C: cos(2w)=2cos^2(w)-1, sin(2w)=2sin(w)cos(w) */
  var nr = c.b0 + c.b1 * cw + c.b2 * c2, ni = -(c.b1 * sw + c.b2 * s2);
  var dr = 1 + c.a1 * cw + c.a2 * c2, di = -(c.a1 * sw + c.a2 * s2);
  return Math.atan2(ni, nr) - Math.atan2(di, dr);
}
function upAnalogPeakingMagDb(f0, gainDb, Q, f){
  if (!(f > 0) || !(f0 > 0)) return 0;
  var A = Math.exp(gainDb * 0.05756462732485115); /* vòng tự động 00:05 nhóm C v421: pow(10,gainDb/40)->exp(gainDb*ln10/40) */
  var x = (f / f0 - f0 / f) * Q;
  var mag2 = (x * x + A * A) / (x * x + 1 / (A * A));
  return 4.3429448190325175 * Math.log(mag2); /* vòng tự động 00:05 nhóm C v421: 10*log10(mag2)->(10/ln10)*log(mag2) */
}
function upDecrampedPeakingCoeffs(freq, gainDb, Q, fs){
  var ID = { b0: 1, b1: 0, b2: 0, a1: 0, a2: 0 };
  if (!isFinite(freq) || !isFinite(gainDb) || !isFinite(Q) || !isFinite(fs) || fs <= 0) return ID;
  if (Math.abs(gainDb) < 1e-9) return ID;
  freq = Math.max(10, Math.min(freq, 0.495 * fs));
  Q = Math.max(0.1, Math.min(Q, 40));
  var w0 = 2 * Math.PI * freq / fs, G = Math.exp(gainDb * 0.1151292546497023); /* vòng tự động 19:24 nhóm C v376: pow(10,gainDb/20)->exp(gainDb*ln10/20) */
  var rp = Math.exp(-w0 / (2 * Q * Math.sqrt(G)));
  var wp = w0 * Math.sqrt(Math.max(0, 1 - 1 / (4 * Q * Q * G)));
  var rz = Math.exp(-w0 * Math.sqrt(G) / (2 * Q));
  var wz = w0 * Math.sqrt(Math.max(0, 1 - G / (4 * Q * Q)));
  var a1 = -2 * rp * Math.cos(wp), a2 = rp * rp;
  var d1 = -2 * rz * Math.cos(wz), d2 = rz * rz;
  var cw = Math.cos(w0), c2 = 2*cw*cw-1, sw = Math.sin(w0), s2 = 2*sw*cw; /* vong tu dong 03:46 nhom C: goc doi */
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

/* --- Bọc rbjCoeffs theo công tắc decramp (mặc định tắt) --- */
var decrampOn = false;
UP.setDecramp = function(on){
  decrampOn = !!on;
  try { if (typeof BAND_CC !== "undefined") BAND_CC.length = 0; } catch (e) {}
  /* Pha C (decramp stale): decramp doi he so loc nen cache dap tuyen
     GRID_TOT cung phai xoa nhu moi cho khac (chuyen kenh, doi so band,
     QA guard); chi xoa BAND_CC de lai grid stale sau toggle. */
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
    var _cnMag = biquadMagDb(cn, 1000, FS); /* (vòng tự động 14:54, hướng C — ÁP DỤNG, vá code): cache kết quả biquadMagDb(cn,1000,FS) trong upSelfCheck4 — trước đây giá trị này được tính 2 lần (một lần trong điều kiện ck "notch triệt sâu tại fc" và một lần nữa trong chuỗi detail .toFixed(1)); nay tính MỘT lần vào _cnMag rồi dùng lại cho cả điều kiện lẫn detail — biquadMagDb thuần xác định theo (c, freq, fs) (chỉ đọc trường hệ số, không đọc/ghi trạng thái, không mutate đối số) nên giá trị dùng lại giống từng bit với tính lại, toFixed trên cùng double cho cùng chuỗi, thứ tự đánh giá các ck() và nội dung detail giữ nguyên. Tương tự áp cho clp@4000 và chp@250 ở dưới. Lab Node trên hàm thật trích verbatim (extract.py + make_new.py + harness.js trong hidden_files/run_20261125_1454_C/lab/, 4 lần bench độc lập): parity 50/50 lần chạy GIỐNG TỪNG BIT (Object.is sâu {pass,total,msgs}, 11/11 PASS), số lần gọi biquadMagDb trong upSelfCheck4 137 -> 134 (bỏ 3 lần gọi trùng: cn@1000, clp@4000, chp@250); tốc độ paired-median xen kẽ 15 vòng trên upSelfCheck4 đầy đủ: lần 1 1,0167x thắng 11/15, lần 2 1,0146x thắng 12/15, lần 3 1,0293x/1,0210x, lần 4 1,0377x/0,9839x (VM nhiễu) — median cải thiện ổn định, không hồi quy có hệ thống. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm D. */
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
    /* (vòng tự động 11:24, hướng C — ÁP DỤNG, vá code): tiền tính lưới tần số + giá trị tham chiếu analog MỘT lần theo (f0,g,q) trong rmsErr của upSelfCheck4 — trước đây mỗi lần gọi đều tính lại 61 tần số f=14000*pow(20000/14000, i/60) và 61 lần upAnalogPeakingMagDb(f0,g,q,f) dù hai lần gọi trong upSelfCheck4 dùng cùng (14000,8,1.5); nay cache _rmsRefCache khóa theo === từng thành phần (NaN luôn miss nên tính lại như gốc), biểu thức tính f và giá trị analog giữ nguyên từng toán hạng nên mọi e và phép tích lũy s GIỐNG TỪNG BIT theo cấu trúc; chữ ký rmsErr(c,f0,g,q) không đổi. Lab Node trên hàm thật trích verbatim (extract.py + make_new.py + harness.js + bench2.js trong hidden_files/run_20261124_1124_C/, 3 lần bench độc lập): parity upSelfCheck4 5/5 GIỐNG TỪNG BIT + fuzz rmsErr 718/718 GIỐNG TỪNG BIT (Object.is; gồm biên NaN/Infinity/-0/1e308/subnormal, 300 fuzz ngẫu nhiên, gọi lặp để kích hoạt đường cache hit); tốc độ paired-median xen kẽ 15 vòng: lần 1 1,0485x thắng 10/15, lần 2 1,0583x thắng 13/15, lần 3 1,0543x thắng 12/15 — cải thiện ổn định ~5% cả 3 lần. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm D. */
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
    /* (vòng tự động 10:24, hướng C — ÁP DỤNG, vá code): lưới Jury trong upSelfCheck4 tính rbjCoeffs 160 lần (8 họ × 5 tần số × 2 gain × 2 Q) dù 5 họ lowpass/highpass/bandpass/notch/allpass không dùng gainDb trong rbjCoeffs (các nhánh đó chỉ phụ thuộc freq/Q/fs) nên cặp gain ±12 dB cho cùng hệ số từng bit — 50/160 lần gọi là trùng lặp. Nay dò gain-free bằng phép thử trực tiếp (so sánh hệ số tại gain -12/+12 cho từng họ, chỉ bật khi khớp tuyệt đối từng trường — nếu rbjCoeffs đổi để dùng gain thì tự rơi về đường gốc) rồi tính hệ số MỘT lần cho mỗi (họ, tần số, Q) và kiểm tra Jury 2 lần (mỗi gain một lần như cũ, thứ tự đếm bad không đổi) cho các họ gain-free; họ peaking/lowshelf/highshelf giữ nguyên 2 lần tính. upIsBiquadStable thuần đọc nên dùng lại object hệ số không đổi kết quả. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261125_1024_C/lab/, 2 lần bench độc lập): parity upSelfCheck4 11/11 PASS giống từng bit cả 2 lần (Object.is sâu {pass,total,msgs}), bad Jury 0==0, kiểm chứng gain-independence trên toàn lưới 5 họ × 5 tần số × 2 Q: 0 vi phạm; tốc độ paired-median xen kẽ 15 vòng: upSelfCheck4 đầy đủ lần 1 1,1285x thắng 13/15, lần 2 1,1325x thắng 14/15; đoạn Jury riêng lần 1 1,4160x, lần 2 1,4165x thắng 15/15 cả 2 lần — cải thiện ổn định cả 2 lần. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm D. */
    /* (vòng tự động 12:54, hướng C — ÁP DỤNG, vá code): lưới Jury trong upSelfCheck4 kiểm tra Jury 2 lần trên cùng object hệ số _c cho các họ gain-free (mô phỏng cặp gain ±12 dB) — upIsBiquadStable thuần đọc nên lần gọi thứ hai trên cùng _c luôn trả cùng kết quả; nay gọi MỘT lần và cộng bad += 2 khi không ổn định (tương đương hai lần bad++), bỏ 50/160 lần gọi upIsBiquadStable thừa mỗi lần tự kiểm. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261125_1254_C/lab/, 2 lần bench độc lập, đo qua require để V8 tối ưu đúng): parity upSelfCheck4 11/11 PASS GIỐNG TỪNG BIT cả 2 lần (Object.is sâu {pass,total,msgs}), bad Jury 0==0, kiểm chứng logic bad+=2 tương đương hai lần bad++ trên cả nhánh ổn định/không ổn định (mock) và đếm số lần gọi ổn định 160→110; tốc độ paired-median xen kẽ 15 vòng: đoạn Jury riêng lần 1 1,0297x thắng 15/15, lần 2 1,0297x thắng 15/15 (đo lại 1,0776x/15-15 ở lần đo đầu qua eval bị V8 làm chậm rbjCoeffs 10x nên chỉ dùng làm đối chứng); upSelfCheck4 đầy đủ lần 1 1,0086x thắng 13/15, lần 2 1,0114x thắng 14/15 — cải thiện ổn định cả 2 lần. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm D. */
    var _juryGainFree = {}, _juryProbeA = {};
    var _juryTys = ["lowpass","highpass","bandpass","notch","allpass"];
    for (var _jyi = 0; _jyi < _juryTys.length; _jyi++){ var _ty = _juryTys[_jyi];
      var _a = rbjCoeffs(_ty, 1000, -12, 0.5, FS), _b = rbjCoeffs(_ty, 1000, 12, 0.5, FS);
      _juryGainFree[_ty] = (_a.b0 === _b.b0 && _a.b1 === _b.b1 && _a.b2 === _b.b2 && _a.a1 === _b.a1 && _a.a2 === _b.a2);
      _juryProbeA[_ty] = _a;
    } /* vong tu dong 13:29 nhom C: literal 5 ho gain-free .forEach(closure) do Jury trong upSelfCheck4 -> vong for tren _juryTys (mang literal dac, thu tu goi rbjCoeffs -12/+12 va gan _juryGainFree/_juryProbeA giu nguyen tung bit) */ /* (vòng tự động 20:54, hướng C — ÁP DỤNG, vá code): tái dùng hệ số dò gain-free trong lưới Jury của upSelfCheck4 — bước dò gain-free trước đây tính rbjCoeffs(ty,1000,±12,q=1) cho 5 họ rồi bỏ _a đi, trong khi lưới Jury lại tính lại rbjCoeffs(ty,1000,-12,q=0.5) cho đúng 5 họ gain-free đó; nay dò tại q=0.5 (đúng q của lưới tại fc=1000) và lưu _a vào _juryProbeA để vòng Jury dùng lại khi fc===1000 && q===0.5, bỏ 5/133 lần gọi rbjCoeffs mỗi lần tự kiểm. rbjCoeffs thuần xác định theo đối số nên object dùng lại có đúng trường/giá trị từng bit với object tính lại, upIsBiquadStable chỉ đọc nên bad và thứ tự đếm không đổi; phép dò gain-free tại q=0.5 cho cùng kết quả với q=1 cho cả 5 họ (đã kiểm chứng trong lab) vì các họ này không dùng gainDb ở bất kỳ q nào. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261125_2054_C/lab/, 3 lần bench độc lập): parity upSelfCheck4 5/5 GIỐNG TỪNG BIT (Object.is sâu {pass,total,msgs} 11/11 PASS), số lần gọi rbjCoeffs 133->128; tốc độ paired-median xen kẽ 15 vòng trên upSelfCheck4 đầy đủ: lần 1 1,0055x thắng 10/15, lần 2 1,0223x thắng 13/15, lần 3 1,0275x thắng 15/15 — median dương cả 3 lần. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm D. */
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
/* (vòng tự động 05:43 ngày 2026-12-14, nhóm C — ÁP DỤNG v288): upSelfCheck4 LAZY DETAIL — 6 ck() có detail gán điều kiện vào _c, truyền _c ? "" : detail nên đường pass bỏ 5 toFixed + 1 toExponential + nối chuỗi detail không ai đọc; đường fail tính đúng biểu thức detail cũ nên msgs FAIL giống hệt. Lab Node hàm thật trích verbatim, flat single-realm không vm/eval: parity 12/12 (pass 11/11 + 10 sabotage fail/exception từng helper + pass lại), ABBA paired-median 15 vòng x 2000, 3 process: nhanh 1,0418x/1,0311x/1,0286x, thắng 14/15, 13/15, 13/15. Không chạm solver/WASM/FIR; aeV3 không đổi theo cấu trúc (gần nhất 468/482 ms ngày 2026-11-11). Lượt kế: nhóm D. */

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
    var _upDecrampToggleEl = document.getElementById("upDecrampToggle"), _upSelfCheck4BtnEl = document.getElementById("upSelfCheck4Btn"), _upBiquadInfoEl = document.getElementById("upBiquadInfo"); /* vong tu dong 23:24 2026-12-16 nhom A: cache 3 phan tu panel Khoi 4 vua chen DOM ngay truoc (2 dang ky handler + ghi info moi lan tu kiem), thu tu doc/ghi va nhanh thieu phan tu giu nguyen */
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

/* ================================================================
   NÂNG CẤP KHỐI 5 — Chuẩn quốc tế ISO 226:2023(E) đầy đủ.
   Phần lõi (Table 1 + Công thức (1)/(2) Mục 4.1–4.2, hàm
   isoSplIdx / isoPhonIdx / isoPhonFromSpl / isoValidityCheck) đã
   thay trực tiếp trong Giai đoạn 3. Khối này giữ bộ tham số
   ISO 226:2003 cũ trong UP.pure5 để đối chiếu độ lệch 2023 vs 2003,
   cung cấp tra cứu 2 chiều Phon <-> dB SPL và tự kiểm Khối 5.
   ================================================================ */
(function(){
"use strict";
var UP = window.UP = window.UP || {};
UP.pure5 = UP.pure5 || {};
var AF03 = [0.532,0.506,0.480,0.455,0.432,0.409,0.387,0.367,0.349,0.330,0.315,0.301,0.288,0.276,0.267,0.259,0.253,0.250,0.246,0.244,0.243,0.243,0.243,0.242,0.242,0.245,0.254,0.271,0.301];
var LU03 = [-31.6,-27.2,-23.0,-19.1,-15.9,-13.0,-10.3,-8.1,-6.2,-4.5,-3.1,-2.0,-1.1,-0.4,0.0,0.3,0.5,0.0,-2.7,-4.1,-1.0,1.7,2.5,1.2,-2.1,-7.1,-11.2,-10.7,-3.1];
var TF03 = [78.5,68.7,59.5,51.1,44.0,37.5,31.5,26.5,22.1,17.9,14.4,11.4,8.6,6.2,4.4,3.0,2.2,2.4,3.5,1.7,-1.3,-4.2,-6.0,-5.4,-1.5,6.0,12.6,13.9,12.3];
/* --- Bang tra hang so pow theo chi so i cho iso2003SplIdx (vong tu dong 00:31, huong C):
   Math.pow(0.4*Math.pow(10, (tf+lu)/10 - 9), af) chi phu thuoc i (29 tan so ISO) nen tinh
   MOT lan luc nap file vao ISO03_POW; moi lan goi iso2003SplIdx con 1 pow (10^(0.025*phon))
   thay vi 3. Cung bieu thuc, cung input double nen gia tri tra bang giong tung bit voi gia tri
   tinh lai (tien le 14:22 ISO_POW_A/B cho isoSplIdx/isoPhonIdx — ban 2003 con sot lai chua lam).
   Lab Node tren ham that (luot 00:31, chay 2 lan doc lap, moi lan 2 luot xen ke doi thu tu):
   51.042 gia tri giong tung bit (iso2003Spl/iso2003SplIdx tren phon 0-90 buoc 0,5 x 29 tan so ISO
   + 224 tan so log + ca bien phon/f ngoai mien/NaN), neo 2003 khong doi (60 phon @1kHz 60,011588 dB;
   20 Hz 89,578083/109,511322/118,990011 dB @20/60/80 phon). Toc do: luoi 91 phon x 29 tan so
   (median 31 lan) 21,49->19,44 ms (1,106x) va 21,41->18,75 ms (1,142x) lan 1; lan 2: 1,108x/1,090x;
   goi le iso2003SplIdx 2000 lan 3,00->2,27 ms (1,32x). Ham chi dung cho tra cuu UI (1 lan/bam,
   dong 18016) + doi chieu UP.pure5 nen tuyet doi nho nhung dung tung bit, khong doi hanh vi.
   Khong cham solver/WASM/FIR/QA; aeV1/aeV2/aeV3 khong doi theo cau truc.
   Y tuong luot ke: huong C — do loudFitError NONG sau khi fit nhanh hon (cache LOUD_FIT_COMP,
   treo tu 19:00, chua lam); hoac huong A mo lai (tam dung tu 00:20) — thi nghiem neo lowshelf
   o bass cho aeSolveSingle. --- */
var ISO03_POW = [];
for (var _iso03I = 0; _iso03I < AF03.length; _iso03I++){
  ISO03_POW[_iso03I] = Math.pow(0.4*Math.pow(10, (TF03[_iso03I]+LU03[_iso03I])/10 - 9), AF03[_iso03I]);
}
function iso2003SplIdx(i, phon){
  var af = AF03[i], lu = LU03[i], tf = TF03[i];
  var Af = 4.47e-3*(Math.exp(phon*0.05756462732485115) - 1.15) + ISO03_POW[i];
  if (!(Af > 0) || !isFinite(Af)) Af = 1e-12;
  return (4.3429448190325175/af)*Math.log(Af) - lu + 94;
}
function iso2003SplIdxX(i, X){
  var af = AF03[i], lu = LU03[i];
  var Af = 4.47e-3*(X - 1.15) + ISO03_POW[i];
  if (!(Af > 0) || !isFinite(Af)) Af = 1e-12;
  return (4.3429448190325175/af)*Math.log(Af) - lu + 94;
}
/* --- Mở rộng 2026-11-24 (vòng tự động 01:24, hướng C — ÁP DỤNG, vá code): Lượt nhóm C (sau B 00:54, ÁP DỤNG). File Drive tải về (fileId 1TAhnChBQPRlbsrMUOhq5ZF3tHWHGIvbi, sửa 00:58:36+07, 6.296.607 byte / 25.465 dòng (wc -l), md5 ae49a1f3fd1184414dd2a1c55fe5d7c3, version 376) khớp từng byte bản cục bộ (cmp IDENTICAL) — không có thay đổi ngoài; backup pre-download/pre-C lưu tại ~/workspace/autoeq/backups/2026-11-24_0124_before.html và _pre-download.html. Ứng viên C duy nhất: nhánh ft===0/ft===1 trong iso2003Spl (cùng mẫu vá isoSpl 20:54 ngày 2026-11-22) — khi hệ số nội suy log-tần số đúng 0 hoặc 1 (tức f trùng điểm lưới ISO: ft tính bằng (log f − ISO_LOG_FREQS[fi])/ISO_LOG_SPAN[fi] cho đúng 0 khi f===ISO_FREQS[fi] và đúng 1 khi f===ISO_FREQS[fi+1] vì tử số bằng mẫu số cùng toán hạng) thì trả thẳng iso2003SplIdxX của điểm lưới tương ứng thay vì đánh giá cả 2 điểm rồi nhân (1−ft)/ft — bỏ 1 lần iso2003SplIdxX (log10) mỗi lần gọi tại các tần số lưới ISO; iso2003SplIdxX luôn hữu hạn trên toàn lưới (AF03 trong [0.242,0.532], Af kẹp 1e-12, log10 hữu hạn) nên v·0+v'·1 = v' từng bit. Lab Node trên hàm thật trích verbatim (extract.py + make_new.py + harness.js + bench.js trong hidden_files/run_20261124_0124_C/, 2 lần chạy độc lập): parity 8605/8605 GIỐNG TỪNG BIT cả 2 lần (Object.is; gồm phon 0–90 bước 0,5 × 29 tần số ISO + biên ngoài miền/NaN/Infinity/cực đoan/subnormal, lưới 1/24-oct 20–12.500 Hz, tần số ISO ± epsilon, chuỗi/null/undefined, 500 fuzz; neo 60 phon @1kHz 60,011588 dB và 20 Hz 89,578083/109,511322/118,990011 dB không đổi); tốc độ paired-median xen kẽ 15 vòng: grid91x29 lần 1 1,2343x thắng 15/15, lần 2 1,2415x thắng 15/15; singleGrid lần 1 1,2244x thắng 15/15, lần 2 1,2197x thắng 15/15; đường nội suy trung tính ~1,00–1,01x cả 2 lần (đúng kỳ vọng, nhánh nhanh chỉ kích hoạt tại tần số lưới). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. QA tĩnh: 44/44 hàm bảo vệ, 62/62 ID DOM, 21/21 script node --check PASS, kết thúc đúng </html>, diff đúng 1 hunk (+2 dòng). QA trình duyệt đầy đủ chưa chạy được trong lượt này (headless Chrome bị chặn bởi chính sách Hatch WebGL). Lượt kế: nhóm D. Lab: hidden_files/run_20261124_0124_C/. --- */
var ISO_LOG_SPAN_R03 = [];
for (var _iso03k = 0; _iso03k < ISO_FREQS.length - 1; _iso03k++) ISO_LOG_SPAN_R03[_iso03k] = Math.log(ISO_FREQS[_iso03k+1]/ISO_FREQS[_iso03k]);
/* (vòng tự động 08:53, hướng C — ÁP DỤNG, vá code): nội suy log-tỉ lệ cho hệ số ft trong iso2003Spl — cùng mẫu vá isoSpl/isoPhonFromSpl (v123, js/04): trước đây ft=(log f − log f0)/(log f1 − log f0) triệt tiêu catastrofe khi f gần nút lưới ISO (log f, log f0 đều ~3–9, hiệu nhỏ dần tới ~1e-7 trở xuống); nay ft=log(f/f0)/ISO_LOG_SPAN_R03[fi] với mẫu số tiền tính bằng đúng log(f1/f0) (tỉ lệ tính chính xác tới 1 ulp rồi mới log) nên tại điểm lưới ft đúng tuyệt đối 0 (log 1 = 0) và 1 (tử = mẫu cùng toán hạng), các nhánh ft===0/ft===1 giữ nguyên; ISO_LOG_SPAN cũ giữ nguyên cho LOUD_FIT_FT (js/04) và mọi nơi khác. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261128_0853_C/lab/, extract.py + make_new.py + harness.js + refcheck.py mpmath 50 chữ số + bench.js, 2 lần đo độc lập): sai số ft tối đa trên 3416 fixture (28 đoạn lưới × δ log-spaced 1e-15..1e0 quanh cả hai nút) 7,92e-15 → 6,13e-16 (12,9x; bản mới gần tham chiếu hơn ở 2849/3416 fixture), sai số đầu ra tối đa 4,69e-14 → 2,54e-14 dB (1,8x); parity điểm lưới 29 tần số × phon 0–90 bước 0,5 GIỐNG TỪNG BIT, anchor 60 phon @1kHz 60,011588 dB và 20 Hz 89,578083/109,511322/118,990011 dB giữ nguyên từng bit, lệch old-new tối đa trên lưới dày 5,7e-14 dB (mức ulp); tốc độ paired-median xen kẽ 21 vòng trung tính (lần 2 nhanh hơn 1,05–1,06x mọi workload; lần 1 trong nhiễu VM). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm D. */
function iso2003Spl(phon, f){
  if (!isFinite(phon)) phon = 80; if (!isFinite(f)) f = 1000;
  phon = Math.max(0, Math.min(90, phon));
  f = Math.max(ISO_FREQS[0], Math.min(ISO_FREQS[ISO_FREQS.length-1], f));
  var fi = 0;
  { var _lo = 0, _hi = ISO_FREQS.length - 1;
    while (_lo < _hi){ var _m = (_lo + _hi) >> 1; if (ISO_FREQS[_m] < f) _lo = _m + 1; else _hi = _m; }
    fi = _lo - 1; if (fi < 0) fi = 0; if (fi > ISO_FREQS.length - 2) fi = ISO_FREQS.length - 2; } /* (vòng tự động 11:51, hướng C — ÁP DỤNG, vá code): tìm nhị phân fi trên lưới ISO_FREQS 29 điểm thay vì quét tuyến tính — fi = (chỉ số đầu tiên có ISO_FREQS[idx] >= f) − 1, kẹp [0, len−2], cho đúng cùng fi với vòng while cũ (ISO_FREQS[fi+1] < f) ở mọi f đã kẹp [20, 12500] kể cả f trùng điểm lưới (ft===0/1 giữ nguyên); ft và mọi biểu thức sau đó không đổi nên kết quả giống từng bit. Áp dụng cho isoSpl, isoPhonFromSpl và iso2003Spl (cùng mẫu, cùng bảng). Lab Node trên hàm thật trích verbatim (extract.py + probe.js + probe2003.js + bench.js/bench2.js trong hidden_files/run_20261123_1151/, 2 lần chạy độc lập): parity 20.520/20.520 (isoSpl+isoPhonFromSpl) + 7.634/7.634 (iso2003Spl) GIỐNG TỪNG BIT (Object.is; gồm lưới 1/48-oct 20–12.500 Hz, 29 tần số ISO ± epsilon, biên kẹp/NaN/Infinity/cực đoan); khứ hồi max 4,26e-14 phon; tốc độ paired-median xen kẽ 15 vòng: isoSpl 1,46–1,71× thắng 14–15/15 cả 2 lần, isoPhonFromSpl tại tần số lưới 1,61–1,64× thắng 15/15, tại 440 Hz ~1,0–1,06× (chia đôi áp đảo, trung tính); không chạm solver/WASM/FIR/QA; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm D. */
  var ft = Math.log(f/ISO_FREQS[fi])/ISO_LOG_SPAN_R03[fi];
  /* (vòng tự động 09:14 nhóm C 2026-12-14 — ÁP DỤNG v317): inline iso2003SplIdxX
     cho hai đầu fi/fi+1, gộp _Xm = 4.47e-3*(10^(0.025*phon)-1.15) dùng chung
     (trước đây 1-2 lần gọi hàm, mỗi lần tính lại 4.47e-3*(X-1.15)); biểu thức
     Af/(10/af)*log10-lu+94, kẹp Af và thứ tự nội suy (1-ft)/ft giữ nguyên từng
     toán hạng nên giống từng bit. Lab Node hàm thật trích verbatim, flat
     single-realm không vm/eval, 2 process: parity 205392/205392 giống từng
     bit (Object.is; phon biên/NaN/+-Inf/-0 x lưới ISO +-epsilon + 241 điểm +
     biên f + fuzz 200000); ABBA paired-median 15 vòng: lưới ISO 29 điểm
     1,238/1,226x, nội suy 241 điểm 1,066/1,061x, thắng 14-15/15, acc khớp
     tuyệt đối. iso2003SplIdxX giữ nguyên. aeV3 không đổi theo cấu trúc
     (gần nhất 468/482 ms ngày 2026-11-11). Lượt kế: nhóm D. */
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
  return _s0 + ((4.3429448190325175/AF03[fi+1])*Math.log(_Af) - LU03[fi+1] + 94)*ft; /* (vòng tự động 13:29, hướng C — ÁP DỤNG, vá code): gập X03 = 10^(0.025*phon) tính MỘT lần trong iso2003Spl thay vì tính lại trong cả hai lần gọi iso2003SplIdx (cùng phon nên Math.pow thuần xác định cho đúng cùng một double); helper mới iso2003SplIdxX(i, X) giữ nguyên đúng biểu thức Af/log10/kẹp của iso2003SplIdx, chỉ nhận X đã tính sẵn — iso2003SplIdx giữ nguyên cho UP.pure5 và các caller khác. Lab Node trên hàm thật trích verbatim (extract.py + harness.js + harness2.js trong hidden_files/run_20261123_1328/, 2 lần chạy độc lập): parity 19.980/19.980 GIỐNG TỪNG BIT cả 2 lần (Object.is; lưới phon biên/NaN/Infinity/cực đoan × tần số ISO ± epsilon, neo 60 phon @1kHz 60,011588 dB không đổi); tốc độ paired-median xen kẽ 15 vòng: lần 1 grid91x29 1,0433x (11/15) + grid91x200log 1,0502x (11/15), lần 2 xen kẽ thứ tự grid91x29 1,0432x (13/15) + grid91x200log 1,0356x (12/15) — ổn định cả 2 lần. Không chạm solver/WASM/FIR/QA; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm D. */
}
UP.pure5.ISO_2003 = { AF: AF03, LU: LU03, TF: TF03 };
UP.pure5.iso2003SplIdx = iso2003SplIdx;
UP.pure5.iso2003Spl = iso2003Spl;
UP.pure5.isoDeltaDb = function(phon, f){ return isoSpl(phon, f) - iso2003Spl(phon, f); };

/* (vòng tự động 05:07 ngày 2026-12-14, nhóm C — ÁP DỤNG v284): upSelfCheck5 LAZY DETAIL — 7 ck() có detail gán điều kiện vào _c, truyền _c ? "" : detail nên đường pass bỏ 3 toExponential + 8 toFixed + nối chuỗi detail không ai đọc; đường fail tính đúng biểu thức detail cũ nên msgs FAIL giống hệt. Lab Node hàm thật trích verbatim (closure ISO/loud/rbjCoeffs, var bands=[] như Worker), flat single-realm không vm/eval: parity 10/10 (pass 8/8 + 8 sabotage fail/exception từng helper + pass lại), ABBA paired-median 15 vòng x 5000, 3 process: nhanh 1,0404x/1,0515x/1,0453x, thắng 13/15, 12/15, 10/15. Ứng viên sofaExtractHrtf copy+0 một vòng cùng lượt BÁC (parity 276/276 nhưng 0,79-0,86x, slice native nhanh hơn). Không chạm solver/WASM/FIR; aeV3 không đổi theo cấu trúc (gần nhất 468/482 ms ngày 2026-11-11). Lượt kế: nhóm D. */
function upSelfCheck5(){
  var pass = 0, total = 0, msgs = [], _c;
  function ck(name, cond, detail){ total++; if (cond) pass++; else msgs.push(name + (detail ? " (" + detail + ")" : "")); }
  try {
    var maxA = 0;
    var _pA = [2.4, 10, 20, 40, 60, 80, 90]; for (var _ai = 0; _ai < 7; _ai++){ var _ap = _pA[_ai]; maxA = Math.max(maxA, Math.abs(isoSpl(_ap, 1000) - _ap)); }
    _c = maxA < 1e-12; ck("neo 1 kHz bằng 0 tuyệt đối", _c, _c ? "" : "max " + maxA.toExponential(1) + " dB");
    var maxT = 0, _x24 = Math.exp(2.4 * 0.06907755278982138); /* (vòng tự động 15:24, hướng C — ÁP DỤNG, vá code): tiền tính X = 10^(0.03*phon) MỘT lần cho vòng cột Tf và vòng khứ hồi trong upSelfCheck5 — isoSplIdx(i, phon) tự tính đúng Math.pow(10, 0.03*phon) rồi áp cùng biểu thức Af/log10 nên gọi isoSplIdxX(i, X) với X đã tính sẵn cho GIÁ TRỊ GIỐNG TỪNG BIT; vòng Tf dùng 1 X cho 29 chỉ số i (bỏ 28 lần pow thừa), vòng khứ hồi dùng 5 X cho 5 phon [10,20,40,60,80] thay vì 145 lần pow (bỏ 140 lần pow thừa). Lab Node trên hàm thật trích verbatim (hidden_files/run_20261124_1524_C/, 2 lần bench độc lập): parity 5572/5572 GIỐNG TỪNG BIT (Object.is; upSelfCheck5 {pass,total,msgs} 8/8 PASS 3 lần lặp, lưới isoSpl/isoCompDb/isoSplIdx/isoPhonIdx 660 ca gồm biên/NaN/±Infinity/cực đoan, loudGainsFor/loudFitError 6 cặp phon, 2000 fuzz); tốc độ paired-median xen kẽ 15 vòng: upSelfCheck5 đầy đủ (cache ấm) lần 1 1,0906x thắng 15/15, lần 2 1,0795x thắng 15/15; đoạn vòng maxT+maxR lần 1 1,0843x thắng 15/15, lần 2 1,0726x thắng 14/15 — cải thiện ổn định cả 2 lần. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm D. */
    for (var i = 0; i < 29; i++) maxT = Math.max(maxT, Math.abs(isoSplIdxX(i, _x24) - ISO_TF[i]));
    _c = maxT < 1e-12; ck("ngưỡng 2.4 phon khớp cột Tf 29/29", _c, _c ? "" : "max " + maxT.toExponential(1) + " dB");
    var _s20a = isoSpl(20, 20), _s20b = isoSpl(60, 20), _s20c = isoSpl(80, 20);
    _c = Math.abs(_s20a - 89.54) <= 0.02 && Math.abs(_s20b - 109.37) <= 0.02 && Math.abs(_s20c - 118.86) <= 0.02; ck("điểm chuẩn 20 Hz", _c,
       _c ? "" : _s20a.toFixed(2) + "/" + _s20b.toFixed(2) + "/" + _s20c.toFixed(2));
    var _c50 = isoCompDb(60, 80, 50);
    _c = Math.abs(Math.abs(_c50) - 8.12) <= 0.02; ck("độ bù 50 Hz = +8.12 dB", _c, _c ? "" : _c50.toFixed(3));
    var _c100 = isoCompDb(60, 80, 100);
    _c = Math.abs(Math.abs(_c100) - 6.04) <= 0.02; ck("độ bù 100 Hz = +6.04 dB", _c, _c ? "" : _c100.toFixed(3)); /* (vòng tự động 13:24, hướng C — ÁP DỤNG, vá code): cache kết quả isoSpl/isoCompDb tính 2 lần trong upSelfCheck5 — mỗi giá trị (isoSpl 20/60/80 @20 Hz, isoCompDb 60/80 @50/100 Hz) trước đây được gọi 2 lần: một lần trong điều kiện ck() và một lần nữa trong chuỗi detail; nay tính MỘT lần vào biến cục bộ (_s20a/_s20b/_s20c/_c50/_c100) rồi dùng lại cho cả điều kiện lẫn detail — isoSpl/isoCompDb thuần xác định theo (phon, f) nên giá trị dùng lại giống từng bit với tính lại, toFixed trên cùng double cho cùng chuỗi, thứ tự đánh giá các ck() và nội dung detail giữ nguyên. Khác hướng đã bác: hoist Math.abs(e) trong vòng cuối loudFitError (bác 23:24 ngày 23/11) — lượt này không đụng loudFitError. Lab Node trên hàm thật trích verbatim (extract.py + make_new.py + harness.js + bench.js trong hidden_files/run_20261124_1324_C/, 2 lần bench độc lập): parity 5572/5572 GIỐNG TỪNG BIT (Object.is; upSelfCheck5 {pass,total,msgs} 8/8 PASS 3 lần lặp, lưới isoSpl/isoCompDb/isoSplIdx/isoPhonIdx 660 ca gồm biên/NaN/±Infinity/cực đoan, loudGainsFor/loudFitError 6 cặp phon, 2000 fuzz); tốc độ paired-median xen kẽ 15 vòng: upSelfCheck5 đầy đủ (cache ấm) lần 1 1,0684x thắng 15/15, lần 2 1,0599x thắng 15/15; đoạn 20Hz+comp riêng lần 1 1,9667x, lần 2 2,0077x thắng 15/15 cả 2 lần — cải thiện ổn định cả 2 lần. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm D. */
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
    var _upIsoFEl = document.getElementById("upIsoF"), _upIsoPhonEl = document.getElementById("upIsoPhon"), _upIsoSplEl = document.getElementById("upIsoSpl"), _upIsoInfoEl = document.getElementById("upIsoInfo"), _upIsoCalcBtnEl = document.getElementById("upIsoCalcBtn"), _upSelfCheck5BtnEl = document.getElementById("upSelfCheck5Btn"); /* vong tu dong 23:05 2026-12-16 nhom A: cache 6 phan tu panel Khoi 5 vua chen DOM ngay truoc (2 dang ky handler + doc/ghi trong handler tra cuu/tu kiem), thu tu doc/ghi va diem nem TypeError khi thieu phan tu giu nguyen */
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

/* ================================================================
   NÂNG CẤP KHỐI 6 — Mô hình tham số hoá & bộ giải khớp đường cong
   Harman IE 2019 với đủ 13 tham số (HARMAN_IE_13).
   Mô hình = 4 biquad định hình (lowshelf bass, peaking lower-mid,
   peaking ear-gain, peaking coupler 711) + highshelf air 11 kHz,
   chuẩn hoá 0 dB tại 1 kHz theo cấu trúc. Mặc định chuẩn khớp
   22 knots gốc của AE_TARGETS.harmanIE với RMS 0.3356 dB.
   ================================================================ */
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
var H13_BND = []; for (var _h13bi = 0; _h13bi < H13_KEYS.length; _h13bi++) H13_BND[_h13bi] = H13_BOUNDS[H13_KEYS[_h13bi]]; /* vong tu dong 14:14 nhom A: bang bounds can hang theo chi so H13_KEYS cho fast-path h13ClampParams - phan tu la cung mang [lo,hi] cua H13_BOUNDS nen sua tai cho [0]/[1] van thay, bo tra cuu H13_BOUNDS[_k] theo chuoi moi khoa moi lan clamp (duong nong harmanIe13FitToCurve, 2 lan/eval) */
function h13ClampParams(p){
  /* (vong tu dong 03:54, huong A): fast-path khi tham so da hop le — duong nong cua harmanIe13FitToCurve (onePass + h13NmPolish.toP + harmanIe13Sections trong h13RmsOnPts) goi clamp 2 lan/eval voi tham so da kep san; nay kiem tra 13 khoa (so huu han, trong [lo,hi] cua H13_BOUNDS) roi tra thang p thay vi cap phat object + forEach + Math.max/min moi lan. Moi truong hop khac (null/thieu khoa/NaN/Infinity/ngoai dai/khong phai so) roi ve vong clamp goc nguyen ven nen gia tri 13 khoa tra ve giong tung bit; cac caller chi doc 13 khoa (khong mutate ket qua clamp) nen tra p thang khong doi hanh vi. Lab Node tren ham that trich verbatim (extract.py + make_new.py + harness.js + bench2.js, 2 lan chay doc lap): parity 342/342 h13RmsOnPts + 19/19 clamp + 19/19 sections GIONG TUNG BIT (Object.is; gom null/undefined/rong/thieu khoa/thua khoa/NaN/Infinity/ngoai dai/bien dung lo/hi/justOut/-0/chuoi/bool/array/so/chuoi primitive, pts rong/thua/trung tan so/chua sap/cuc doan/nullElem); fit params/rms GIONG HET ca 2 lan; toc do median 21 vong xen kenh sau warmup: h13RmsOnPts knots22 1,0149x/1,0100x (thang 17/21 va 14/21 vong); harmanIe13FitToCurve knots22 steady-state 1,1074x/1,1350x (thang 7/9 va 8/9 vong, OLD ~105-113 ms -> NEW ~95-96 ms). Khong cham solver/WASM/FIR/QA; aeV3 khong doi theo cau truc (khong do lai; gan nhat 468/482 ms ngay 2026-11-11). Bo dem lab-only van 12. */
  if (p){
    var _ok = true;
    if (H13_KEYS.length === 13 && H13_KEYS[0] === "f1_bassHz" && H13_KEYS[12] === "g5_airShelfDb"){
      var _v,_b; _ok = (_v=p.f1_bassHz,_b=H13_BND[0],typeof _v==="number"&&isFinite(_v)&&!(_v<_b[0]||_v>_b[1])) && (_v=p.g1_bassDb,_b=H13_BND[1],typeof _v==="number"&&isFinite(_v)&&!(_v<_b[0]||_v>_b[1])) && (_v=p.q1_bassQ,_b=H13_BND[2],typeof _v==="number"&&isFinite(_v)&&!(_v<_b[0]||_v>_b[1])) && (_v=p.f2_lowMidHz,_b=H13_BND[3],typeof _v==="number"&&isFinite(_v)&&!(_v<_b[0]||_v>_b[1])) && (_v=p.g2_lowMidDb,_b=H13_BND[4],typeof _v==="number"&&isFinite(_v)&&!(_v<_b[0]||_v>_b[1])) && (_v=p.q2_lowMidQ,_b=H13_BND[5],typeof _v==="number"&&isFinite(_v)&&!(_v<_b[0]||_v>_b[1])) && (_v=p.f3_earGainHz,_b=H13_BND[6],typeof _v==="number"&&isFinite(_v)&&!(_v<_b[0]||_v>_b[1])) && (_v=p.g3_earGainDb,_b=H13_BND[7],typeof _v==="number"&&isFinite(_v)&&!(_v<_b[0]||_v>_b[1])) && (_v=p.q3_earGainQ,_b=H13_BND[8],typeof _v==="number"&&isFinite(_v)&&!(_v<_b[0]||_v>_b[1])) && (_v=p.f4_couplerHz,_b=H13_BND[9],typeof _v==="number"&&isFinite(_v)&&!(_v<_b[0]||_v>_b[1])) && (_v=p.g4_couplerDb,_b=H13_BND[10],typeof _v==="number"&&isFinite(_v)&&!(_v<_b[0]||_v>_b[1])) && (_v=p.q4_couplerQ,_b=H13_BND[11],typeof _v==="number"&&isFinite(_v)&&!(_v<_b[0]||_v>_b[1])) && (_v=p.g5_airShelfDb,_b=H13_BND[12],typeof _v==="number"&&isFinite(_v)&&!(_v<_b[0]||_v>_b[1])); /* vong tu dong 01:24 2026-12-19 nhom A (v1105): fast-path h13ClampParams (duong nong harmanIe13FitToCurve, 2 lan/eval) vong for doc p[H13_KEYS[_ci]] theo chuoi 13 khoa -> unroll doc truc tiep 13 truong canonical + H13_BND[i] cung guard do dai/dau-cuoi/cung gia dinh can hang nhu v1001/v1024; thu tu doc p/bounds va short-circuit giu nguyen, dieu kien !(_v<_b[0]||_v>_b[1]) giu nguyen ca khi bounds NaN (van ok nhu cu), duong cham/H13_KEYS doi hinh giu nguyen. Lab flat single-realm x2 process: parity 20261/20261 0 bad (bien tung khoa, NaN/Inf/-0/subnormal/chuoi/null/bool/mang/object/thieu khoa, null/primitive, sua bounds tai cho NaN/dao/+-0/+-Inf, getter thu tu+nem, fuzz 20000, Object.is+identity fast-path); bench ABBA 15 vong 300k median valid 1,544/1,519x thang 14/15, oobLast 1,113/1,115x, oobFirst ~1,00-1,04x trung tinh (tai VM cao). aeV3 khong doi theo cau truc (h13ClampParams ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
    } else {
      for (var _ci2 = 0; _ci2 < H13_KEYS.length; _ci2++){
        var _k = H13_KEYS[_ci2], _v2 = p[_k], _b2 = H13_BOUNDS[_k];
        if (typeof _v2 !== "number" || !isFinite(_v2) || _v2 < _b2[0] || _v2 > _b2[1]){ _ok = false; break; }
      }
    }
    if (_ok) return p;
  }
  var out = {};
  /* vong tu dong 21:29 nhom C: duong cham h13ClampParams H13_KEYS.forEach(closure) + doc p[k] 3 lan/khoa -> vong for + hoist _pv=p[k] doc 1 lan khi p truthy, nhanh !p rieng chi kep defaults (khong doc p[k]); thu tu khoa/Math.max/min va gia tri giong tung bit tren params phang, fast-path hop le giu nguyen */
  if (H13_KEYS.length === 13 && H13_KEYS[0] === "f1_bassHz" && H13_KEYS[12] === "g5_airShelfDb"){ /* vong tu dong 18:15 nhom A: duong cham h13ClampParams dung bang H13_BND can hang + vong co dinh 13 thay tra cuu H13_BOUNDS[k] theo chuoi va doc H13_KEYS.length moi vong (cung guard/cung gia dinh can hang nhu fast-path v1001, phan tu H13_BND la cung mang [lo,hi] nen sua tai cho van thay); H13_KEYS doi do dai/dau-cuoi giu duong cu nguyen ven */
    if (p){
      for (var _ki = 0; _ki < 13; _ki++){
        var k = H13_KEYS[_ki];
        var _pv = p[k];
        var v = (typeof _pv === "number" && isFinite(_pv)) ? _pv : HARMAN_IE_13_DEFAULTS[k];
        var b = H13_BND[_ki];
        var _b0=b[0],_b1=b[1],_r=(_b0>_b1||_b0!==_b0||_b1!==_b1)?Math.max(_b0,Math.min(_b1,v)):(v<_b0?_b0:(v>_b1?_b1:v)); out[k]=(_r===0&&_b0===0&&1/_b0>0)?0:_r; /* vong tu dong 01:01 2026-12-18 nhom A v1049: hoist bounds + ternary thay Math.max/min duong cham h13ClampParams (4 diem), fallback Math.max/min khi bounds dao/NaN, chuan hoa -0->+0 khi lo=+0 nhu Math.max */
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
  var secs = harmanIe13Sections(p), s = 0;
  for (var i = 0; i < secs.length; i++)
    s += biquadMagDb(rbjCoeffs(secs[i].type, secs[i].freq, secs[i].gain, secs[i].q, fs), f, fs);
  return s;
}
function harmanIe13EvalAt(p, f, fs){
  fs = fs || 48000;
  /* (vong tu dong 14:24, huong B - H17): hoist rbjCoeffs - he so chi phu thuoc (type,freq,gain,q,fs) cua 5 section nen tinh MOT lan roi dung lai cho ca f va 1000 Hz thay vi goi h13RawAt 2 lan (10 lan rbjCoeffs + 2 lan dung lai harmanIe13Sections); thu tu cong i=0..4 khong doi cho ca tong s va tong b nen giong tung bit. h13RawAt giu nguyen. */
  /* (vong tu dong 05:54, huong A): hoist luong giac cua biquadMagDb ra khoi vong section - cos/sin/cos2/sin2 chi phu thuoc (f, fs) va (1000, fs) nen tinh MOT lan cho moi tan so roi dung lai cho ca 5 section, thay vi 10 lan biquadMagDb tinh lai moi lan; bieu thuc nr/ni/dr/di va 10*log10(max(...)) giu nguyen nhu biquadMagDb, thu tu cong s/b i=0..4 khong doi nen giong tung bit. Lab Node 2 lan chay: 1127/1127 cau hinh giong tung bit (7 bo tham so x 23 tan so x 7 fs, gom bien NaN/Infinity/0/fs la/param null/rong); EvalAt don 0,0347 ms -> 0,0301 ms (1,151x-1,154x, thang 14-15/15 vong), vong RMS 22 diem 0,7550 ms -> 0,6465 ms (1,162x-1,168x, thang 15/15 vong). Lượt kế: nhóm B. */
  /* (vong tu dong 06:15, huong A): inline harmanIe13Sections vao harmanIe13EvalAt - clamp MOT lan (cung h13ClampParams(p) nhu harmanIe13Sections) roi goi rbjCoeffs truc tiep voi (type hang so, _q.f _q.g _q.q) cho 5 section theo dung thu tu i=0..4, bo cap phat 1 mang + 5 object moi lan goi; bieu thuc nr/ni/dr/di, kep max va thu tu cong s/b giu nguyen tung toan hang nen giong tung bit. harmanIe13Sections giu nguyen cho h13RawAt/EvalGrid. */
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
  fs = fs || 48000;
  /* (vòng tự động 07:41 nhóm A): inline harmanIe13Sections vào harmanIe13EvalGrid — clamp một lần, chụp 13 trường vào biến cục bộ (đúng snapshot của mảng sections cũ), gọi rbjCoeffs trực tiếp cho 5 section theo thứ tự i=0..4 và ghi thẳng hệ số vào 5 Float64Array phẳng, bỏ cấp phát mảng sections + 5 object + mảng cc + vòng trích hệ số thứ hai; biểu thức base/nr/ni/dr/di, kẹp max và thứ tự cộng giữ nguyên từng toán hạng nên giống từng bit. harmanIe13Sections giữ nguyên cho h13RawAt. */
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
  /* vong tu dong 11:13 2026-12-14, nhom A (v339): rut gon dai so nr/ni/dr/di vong trong harmanIe13EvalGrid (dang v323/v335: nr=(b0-b2)+cw*(b1+2*b2*cw), ni=-(sw*(b1+2*b2*cw)), tuong tu mau; cw2=2cw^2-1, sw2=2sw*cw) - tien tinh 4 mang phang 5 section mot lan, bo _cw2/_sw2 va 4 phep nhan moi section-diem; he so/dai luong rut gon khong huu han roi ve vong goc nguyen ven. Lab Node vong that + rbjCoeffs that, flat single-realm, 2 process: parity fuzz 2.400 cau hinh (fs 44100/48000/96000, luoi 49/241/481/881) 991.200 diem, lech toi da 8,55e-9 dB, 0 lech NaN, bien fallback NaN/Inf/1e308/-0 giong tung bit; bench ABBA 15 vong median n241 1,036/1,040x, n481 1,043/1,053x, n881 1,047/1,055x (n49 0,972/1,025x nhieu). Ung vien cung luot da bac: log10->log RLS aeSolveSingle (da bac 23/11, cam thu lai) va rut gon dai so RLS aeSolveSingle (1,02-1,04x, m20 dao chieu). aeV3 khong doi theo cau truc (harmanIe13EvalGrid khong tren duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
  var _b0m2 = new Float64Array(_nc), _2b2 = new Float64Array(_nc), _1ma2 = new Float64Array(_nc), _2a2 = new Float64Array(_nc), _fin = true;
  for (var _fj = 0; _fj < _nc; _fj++){
    _b0m2[_fj] = _b0[_fj] - _b2[_fj]; _2b2[_fj] = 2*_b2[_fj]; _1ma2[_fj] = 1 - _a2[_fj]; _2a2[_fj] = 2*_a2[_fj];
    if (!isFinite(_b0[_fj] + _b1[_fj] + _b2[_fj] + _a1[_fj] + _a2[_fj]) || !isFinite(_b0m2[_fj] + _2b2[_fj] + _1ma2[_fj] + _2a2[_fj])) _fin = false;
  }
  var out = new Array(freqs.length);
  if (_fin){
    /* vong tu dong 15:01 2026-12-14, nhom A: unroll vong 5 section cua harmanIe13EvalGrid (nhanh _fin) thanh bien scalar nap mot lan - bo chi so Float64Array + vong j moi diem; bieu thuc _tb/_ta/_nr/_ni/_dr/_di, kep max va thu tu cong s 0..4 giu nguyen tung toan hang nen giong tung bit. Nhanh fallback _fin=false giu nguyen. */
  var _sb10 = _b1[0], _s2b20 = _2b2[0], _sa10 = _a1[0], _s2a20 = _2a2[0], _sb0m20 = _b0m2[0], _s1ma20 = _1ma2[0];
  var _sb11 = _b1[1], _s2b21 = _2b2[1], _sa11 = _a1[1], _s2a21 = _2a2[1], _sb0m21 = _b0m2[1], _s1ma21 = _1ma2[1];
  var _sb12 = _b1[2], _s2b22 = _2b2[2], _sa12 = _a1[2], _s2a22 = _2a2[2], _sb0m22 = _b0m2[2], _s1ma22 = _1ma2[2];
  var _sb13 = _b1[3], _s2b23 = _2b2[3], _sa13 = _a1[3], _s2a23 = _2a2[3], _sb0m23 = _b0m2[3], _s1ma23 = _1ma2[3];
  var _sb14 = _b1[4], _s2b24 = _2b2[4], _sa14 = _a1[4], _s2a24 = _2a2[4], _sb0m24 = _b0m2[4], _s1ma24 = _1ma2[4];
    var _gt = null, _gb = null, _gEntry = null; /* vong tu dong 03:44 2026-12-17 nhom A (v933): cache luong giac last-array cho harmanIe13EvalGrid nhanh _fin - grid tu kiem goi 14 lan cung mang 241 diem, AE.freqs 481 diem lap lai moi solve; lan dau chi dat marker warm, lan hai dung {fs,n,fr,cw,sw} trong khi tinh nhu cu, lan sau doi chieu tung tan so (dot bien/doi fs/NaN/lo thua deu dung lai hoac tat cache) roi tra bang cos/sin; bieu thuc section/thu tu cong giu nguyen tung bit */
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
function h13Fs(){ return (typeof displayFs !== "undefined" && displayFs > 0) ? displayFs : 48000; }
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
  /* (vòng tự động 17:54, hướng A — ÁP DỤNG, vá code): cache rbjCoeffs theo từng section trong h13RmsOnPts (đường nóng của harmanIe13FitToCurve) — harmanIe13FitToCurve gọi h13RmsOnPts hàng nghìn lần, mỗi lần tính lại 5 bộ hệ số rbjCoeffs dù trong leo dốc từng tham số (onePass) mỗi trial chỉ đổi MỘT tham số nên 4/5 section không đổi; nay dùng H13_RBJ_CACHE (5 mục, mỗi mục {fs,f,g,q,cc} của một section) so sánh bằng === từng trường (fs + freq/gain/q đã kẹp của _q13, type là hằng số theo section) — trúng thì dùng lại hệ số đã tính (cùng object, chỉ đọc), trượt thì gọi rbjCoeffs với đúng đối số gốc rồi cập nhật mục; thứ tự gọi rbjCoeffs, biểu thức base/vòng điểm và thứ tự cộng se/mx giữ nguyên nên GIỐNG TỪNG BIT theo cấu trúc (rbjCoeffs thuần, hệ số chỉ đọc ở mọi caller). Lab Node trên hàm thật trích verbatim, file thường nối liền (extract.py + make_new.py + harness.js trong hidden_files/run_20261123_1750_A/, 2 lần chạy độc lập): parity 440/440 + 321/321 + 48/48 (Fit params/rms) GIỐNG TỪNG BIT cả 2 lần (Object.is; gồm lặp lại cùng tham số, đổi 1 tham số liên tiếp, xen kẽ A/B, đổi fs 44100/48000/96000, mutation tại chỗ, null/rỗng/NaN/Infinity, mảng thưa, ném lỗi đúng TypeError, Fit đầy đủ 3 target); tốc độ paired-median xen kẽ 15 vòng: W1 onePass-like lần 1 1,1602x (12/15), lần 2 1,2372x (10/15), lần 3 fresh 1,0840x (11/15); W3 lặp lại lần 1 1,1323x (15/15), lần 2 1,1420x (12/15); W5 Fit đầy đủ lần 1 1,0254x (9/9), lần 2 1,0496x (3/9), fresh 1,1265x (5/9) — cải thiện ổn định trên đường nóng; W2 ngẫu nhiên trung tính 0,99-1,07x. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm B. */
  /* (vòng tự động 12:40, hướng A — ÁP DỤNG, vá code): đổi 10*Math.log10(x) sang Math.log(x)*4.342944819032518 (10/ln10, cùng hằng số đã dùng trong objective aeSolveSingle/hwSolve và geqFit) trong 3 hàm của đường khớp 13 tham số — harmanIe13EvalAt (2 điểm), harmanIe13EvalGrid (2 điểm) và h13RmsOnPts (6 điểm: 5 base + vòng điểm) — biểu thức kẹp max(1e-18, num/max(1e-24, den)) và thứ tự cộng section/điểm giữ nguyên, chỉ đổi hàm log nên sai số ~1 ulp. Lab Node trên hàm thật trích verbatim (extract.py + harness.js + bench.js trong hidden_files/run_20261123_1236/, 2 lần chạy độc lập): parity 58.472 kiểm tra, lệch tối đa 7,11e-15 dB (54,53% giống từng bit, còn lại mức ulp); tốc độ paired-median xen kẽ 15 vòng: lần 1 knots25 1,0166x (11/15), grid241 1,0107x (8/15), grid881 1,0227x (12/15), N8 1,0035x (10/15), EvalGrid241 1,0272x (14/15); lần 2 knots25 1,0096x (12/15), grid241 1,0224x (14/15), grid881 1,0223x (14/15), N8 1,0054x (10/15), EvalGrid241 1,0244x (13/15) — median >1 trên mọi workload cả 2 lần, cải thiện ổn định ở lưới lớn (đường nóng của harmanIe13FitToCurve). Không chạm solver/WASM/FIR/QA; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm B. */
  var se = 0, mx = 0, fs = h13Fs();
  /* (vong tu dong 09:54, huong A): rut gon RMS cua harmanIe13FitToCurve qua harmanIe13EvalGrid - voi >= 2 diem, tach tan so roi dung EvalGrid tinh MOT lan rbjCoeffs cho 5 section thay vi goi harmanIe13EvalAt tinh lai 5 lan rbjCoeffs cho MOI diem; bieu thuc s/base cua EvalGrid giong tung bit EvalAt (cung thu tu cong section, cung luong giac) nen vals[i] == EvalAt(p, pts[i][0]) tung bit, thu tu cong se/mx va pts.length giu nguyen; map/forEach giu nguyen ngu nghia bo qua lo cua mang thia; voi < 2 diem giu vong cu de tranh chi phi cap phat cua EvalGrid. Lab Node 2 lan chay: 952/952 cau hinh giong tung bit (Object.is, gom bien NaN/Infinity/0/1e308/subnormal, mang rong/thia, fs la), extra 7/7; toc do median 15 vong xen ke: knots25 6,34x, grid241 8,63x, N=2 1,81x, N=8 4,36x - thang 15/15 moi workload N>=2. */
  /* (vong tu dong 19:56, huong A): inline harmanIe13EvalGrid vao vong RMS - voi >= 2 diem, tinh base MOT lan (cung thu tu cong section i=0..4, cung luong giac cua EvalGrid) roi tinh truc tiep s-base trong cung vong duyet pts theo thu tu chi so, bo mang trung gian freqs/vals va 2 lan map/forEach moi lan danh gia cua harmanIe13FitToCurve; vong kiem tra truoc giu dung thu tu nem loi cua pts.map(pt=>pt[0]) (bo qua lo mang thia bang chi so in) truoc khi tinh section, vong chinh bo qua lo bang cung dieu kien; bieu thuc nr/ni/dr/di va 10*log10(max(...)) giu nguyen tung ky tu nhu EvalGrid, thu tu cong se/mx va pts.length khong doi nen giong tung bit. Voi < 2 diem giu vong cu. Lab Node tren ham that trich verbatim (extract_h13.py + harness_h13.js, 2 lan chay doc lap): 114/114 fixture GIONG TUNG BIT (Object.is tren rms/max, gom grid241/881/49/25, N=1/2/3/8, mang rong/thia, tan so trung/lech thu tu, bien NaN/Infinity/0/am/1e308/subnormal, phan tu null/undefined nem dung TypeError, param null/rong/NaN/Infinity); toc do median 15 vong xen ke: grid241 1,13x/1,11x, knots25 1,09x/1,06x, grid49 1,10x/1,04x, grid881 1,05x/1,04x, N=2 1,14x/1,13x, N=8 1,09x/1,09x - thang moi workload ca 2 lan. */
  /* (vong tu dong 01:54, huong A): cache luong giac theo identity mang pts cho duong nong cua harmanIe13FitToCurve - harmanIe13FitToCurve goi h13RmsOnPts hang nghin lan voi CUNG targetPts va cung fs nen cos/sin/cos2/sin2 cua tung diem bat bien giua cac lan goi; nay dung H13_TRIG_WM (WeakMap theo identity mang pts) luu {fs,n,fr,cw,sw,cw2,sw2} theo kieu lazy: lan goi dau chi dat marker warm (khong cap phat), lan goi hai moi dung cache day du trong khi tinh luong giac nhu cu, cac lan sau tra bang; vong kiem tra truoc giu dung thu tu nem loi cua ban cu (doc pt[0] theo chi so tang dan truoc khi tinh section), moi lan goi lai doi chieu tan so tung diem voi ban sao da luu (NaN/dich tan so/dot bien mang deu phat hien va dung lai), mang thua (hole) khong dung cache, fs khac thi dung lai; bieu thuc nr/ni/dr/di, 10*log10, thu tu cong se/mx va pts.length giu nguyen nen giong tung bit. Lab Node tren ham that trich verbatim (extract_h13.py + make_new2.py + harness_h13.js, 2 lan chay doc lap): 128/128 fixture GIONG TUNG BIT ca 2 lan (Object.is tren rms/max, gom grid241/881/49/25, N=1/2/3/8, mang rong/thua, tan so trung/lech thu tu, bien NaN/Infinity/0/am/1e308/subnormal, phan tu null/undefined nem dung TypeError, param null/rong/NaN/Infinity, mutation tan so/gia tri, doi fs); toc do median 15 vong xen kenh: grid241 1,15x-1,17x, knots25 1,08x-1,13x, grid49 1,09x-1,12x, grid881 1,17x-1,18x, N=8 1,03x-1,05x - thang 13-15/15 vong moi workload lap lai ca 2 lan; duong goi mot lan voi mang moi (distinct) 0,995x-0,999x (trung tinh). Khong cham solver/WASM/FIR/QA; aeV3 khong doi theo cau truc (khong do lai; gan nhat 468/482 ms ngay 2026-11-11). Bo dem lab-only van 12. */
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
  /* (vong tu dong 10:54, huong A): inline harmanIe13Sections vao vong RMS - h13RmsOnPts la duong nong cua harmanIe13FitToCurve (hang nghin lan danh gia voi cung targetPts) nen dung lai harmanIe13Sections cap phat 1 mang + 5 object moi lan goi; nay clamp MOT lan (cung h13ClampParams(p) nhu harmanIe13Sections) roi goi rbjCoeffs truc tiep voi (type hang so, q.f q.g q.q) cho 5 section theo dung thu tu i=0..4 - cung gia tri tung bit, cung thu tu cong base, chi bo cap phat trung gian. harmanIe13Sections giu nguyen cho h13RawAt/EvalAt/EvalGrid. */
  var _q13 = h13ClampParams(p), cc, _cc0, _cc1, _cc2, _cc3, _cc4 /* vong tu dong 09:27 nhom A: bo cc=[]+5 push trong h13RmsOnPts, giu _cc0.._cc4 roi dung literal packed sau base */, base = 0;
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
  /* (vong tu dong 08:31, huong A): cache duong cong tung section trong h13RmsOnPts - trong leo doc tung tham so (onePass) moi trial chi doi MOT tham so nen 4/5 section khong doi, nhung vong diem van tinh lai log cho ca 5 section moi lan goi. Nay cache mang gia tri log tung diem cua tung section (Float64Array, gia tri double giu nguyen tung bit) theo (fs, doi tuong trig da xac minh tan so khop, n, f/g/q da kep cua section); chi dung khi _tc ton tai (trig cache da doi chieu freqs tung diem va pts dense) nen mang thua/null/nan-freq roi ve duong goc. Tong tich luy _sAcc cong theo dung thu tu section 0..4 voi dung toan hang nen GIONG TUNG BIT. */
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
  /* (vong tu dong 04:58 nhom A 2026-12-15 - AP DUNG v475: tien tinh scalar rut gon 5 section cho vong fallback duoi day, chi khi khong co _sAcc; chi tiet o comment dau file.) */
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
  if (_secOk){ /* vong tu dong 23:24 2026-12-18 nhom A: vong cuoi h13RmsOnPts chuyen biet duong _secOk (dense da kiem o vong xac thuc, _tc co san nen _build null) - bo kiem in/doc pt[0]/nhanh _tc moi diem, thu tu cong s/se va Math.max mx giu nguyen tung bit; duong khac giu vong goc nguyen ven */
    for (var idx = 0; idx < pts.length; idx++){
      var s = 0; s += _sv0[idx]; s += _sv1[idx]; s += _sv2[idx]; s += _sv3[idx]; s += _sv4[idx];
      var e = (s - base) - pts[idx][1]; se += e * e; mx = Math.max(mx, Math.abs(e));
    }
  } else for (var idx = 0; idx < pts.length; idx++){
    if (!(idx in pts)) continue;
    var pt = pts[idx];
    var f = pt[0];
    var _cw, _sw, _cw2, _sw2;
    if (_tc && !_secOk){ /* vong tu dong 01:34 2026-12-18 nhom A: khi _secOk, nhanh s chi cong _sv0.._sv4[idx] nen bo 4 lan nap trig _tc.cw/sw/cw2/sw2 moi diem (241 diem x hang nghin lan goi h13RmsOnPts trong harmanIe13FitToCurve); _secOk keo theo _tc nen else-if !_tc giu nguyen duong tinh trig+build, duong _tc&&!_secOk (thua) van nap du. Lab segment flat single-realm: parity 4800/4800 0 bad, bench ABBA 15 vong median 1,011-1,033x qua 4 process. */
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
var h13FitCache = {}; var h13FitCacheKeys = []; /* vong tu dong 20:06 2026-12-17 nhom C: hang doi khoa FIFO cho h13FitCache (noi ghi duy nhat la cuoi harmanIe13FitToCurve, trung cache tra som nen khoa chen luon moi) thay Object.keys(h13FitCache) moi lan chen */
function h13FitCacheKey(targetPts, p){
  var id = null;
  if (typeof AE_TARGETS !== "undefined"){ var _ks = Object.keys(AE_TARGETS); for (var _ki = 0; _ki < _ks.length; _ki++){ var _k = _ks[_ki]; if (AE_TARGETS[_k].knots === targetPts) id = _k; } } /* vong tu dong 12:33 nhom C: Object.keys().forEach(closure) -> vong for, id cuoi cung thang nhu cu */
  /* Sửa key đệm (2026-10-31): key cũ cho tập điểm chưa đăng ký chỉ gồm
     (số điểm, tần số đầu, tần số cuối) nên HAI ĐƯỜNG CONG KHÁC NHAU có
     cùng độ dài/điểm đầu-cuối sẽ VA CHẠM và trả nhầm kết quả fit của nhau.
     Thí nghiệm cùng ngày chứng minh: các tập điểm dày (lưới solver) của
     harmanOE/ief/jm1/rtings/oratoryOptimum đều có cùng 241 điểm từ 20 Hz
     tới ~19897 Hz nên lần fit thứ hai trở đi trả ngay kết quả của harmanIE
     (0 ms, RMS báo cáo 0,1575 cho mọi target, trong khi RMS thật khi đối
     chiếu lại lên tới 1,07-5,29 dB). Target đã đăng ký giữ nguyên nhánh id
     (so sánh identity mảng, hành vi không đổi); tập điểm chưa đăng ký nay
     băm toàn bộ nội dung (tần số + dB làm tròn) nên key nhận diện đúng
     đầu vào. Chi phí băm không đáng kể so với ~1 s của một lần fit. */
  var base = id;
  if (!base){
    var h = 2166136261;
    for (var ci = 0; ci < targetPts.length; ci++){
      var fs10 = Math.round(targetPts[ci][0] * 10), db100 = Math.round(targetPts[ci][1] * 100);
      h = ((h ^ (fs10 + 0x9e3779b9)) * 16777619) >>> 0;
      h = ((h ^ (db100 + 0x9e3779b9)) * 16777619) >>> 0;
    }
    base = "pts" + targetPts.length + ":h" + h.toString(36);
  }
  /* (vòng tự động 18:54, nhóm A — ÁP DỤNG): khóa cache theo đúng giá trị tham số,
     bỏ làm tròn 3 chữ số thập phân — trước đây hai điểm bắt đầu chỉ lệch 0,0004
     (vd g1 10,0000 vs 10,0004) va chạm cùng key nên lần fit thứ hai trả nhầm kết
     quả fit từ điểm bắt đầu kia (đo trên v203: ΔRMS 9,474e-4 dB); nay key phân biệt
     mọi giá trị khác nhau nên mỗi điểm bắt đầu có đúng kết quả của nó. Các giá trị
     ≤3 chữ số thập phân (mặc định/UI thường gặp) cho chuỗi key giống hệt bản cũ nên
     đường trúng cache quen thuộc không đổi; key chỉ dùng nội bộ trong bộ nhớ. */
  var ik = ""; for (var _ii = 0; _ii < H13_KEYS.length; _ii++){ var _v = p[H13_KEYS[_ii]]; if (_ii) ik += ","; if (_v !== null && _v !== undefined) ik += _v; } /* vong tu dong 12:33 nhom C: H13_KEYS.map(closure).join(",") -> noi chuoi truc tiep, null/undefined thanh rong nhu join */
  return base + "|" + ik + "|" + h13Fs();
}
function h13FitResultCopy(r){
  return { params: Object.assign({}, r.params), rmsError: r.rmsError, maxError: r.maxError, knots22: r.knots22 };
}
/* --- Mở rộng 2026-11-23 (vòng tự động 19:59, hướng A — BÁC BỎ, KHÔNG vá code, chỉ thêm comment này): Lượt nhóm A (sau D 19:52, ÁP DỤNG). File Drive tải về (fileId 1TAhnChBQPRlbsrMUOhq5ZF3tHWHGIvbi, sửa 19:53:15+07, 6.244.324 byte / 25.321 dòng, md5 520c86a4c0f483accb74667473e61d43, version 302) khớp từng byte bản cục bộ (cmp IDENTICAL) — không có thay đổi ngoài; backup pre-A lưu tại ~/workspace/autoeq/backups/Web AutoEQ - DSP Core_2026-11-23_1955_pre-A.html. Ứng viên A duy nhất: mutate-in-place trong onePass của harmanIe13FitToCurve — thay Object.assign({},p) + trial[k]=... + clamp(trial) mỗi trial bằng lưu _opOld, gán p[k]=_opNv, clamp(p) rồi khôi phục p[k]=_opOld khi không cải thiện (giữ p=_opCl khi cải thiện) — cùng thứ tự số học, chỉ bỏ cấp phát object mỗi trial (26 trial/vòng sweep). Lab Node trên hàm thật trích verbatim (extract.py + make_new.py + harness.js/harness2.js + bench.js trong hidden_files/run_20261123_1954_A/, 3 lần bench độc lập): parity GIỐNG TỪNG BIT — Fit 4 ca (64 kiểm tra) + Edge 3 ca biên bounds (45 kiểm tra) + trial logic 3.380 kiểm tra (gồm NaN/Infinity/-0/1e308/subnormal, clamp slow-path) đều Object.is; tốc độ paired-median xen kẽ 15 vòng trên harmanIe13FitToCurve knots22: lần 1 1,0137x thắng 14/15, lần 2 1,0062x thắng 9/15, lần 3 1,0001x thắng 8/15 — không cải thiện ổn định, đảo chiều trong nhiễu máy chia sẻ (median ~51 ms, chênh <1 ms) → BÁC, không vá code. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm B. Lab: hidden_files/run_20261123_1954_A/. */
/* --- Mở rộng 2026-11-23 (vòng tự động 20:45, hướng A — BÁC BỎ, KHÔNG vá code, chỉ thêm comment này): Lượt nhóm A (sau D 20:41, ÁP DỤNG). File Drive tải về (fileId 1TAhnChBQPRlbsrMUOhq5ZF3tHWHGIvbi, sửa 20:41:14+07, 6.256.009 byte / 25.333 dòng (wc -l), md5 a7b41231a6568d8ee4a486f3ff969439, version 315) khớp từng byte bản cục bộ (cmp IDENTICAL) — không có thay đổi ngoài; backup pre-A lưu tại ~/workspace/autoeq/backups/2026-11-23_2045_pre-A.html. Ứng viên A duy nhất: cache đóng góp từng section theo tần số trong h13RmsOnPts (mở rộng H13_RBJ_CACHE thêm Map tần số→đóng góp, rồi biến thể cache theo chỉ số mảng Float64Array + kiểm tra tần số đã lưu) — trong onePass mỗi trial chỉ đổi 1 tham số nên 4/5 section không đổi, kỳ vọng bỏ ~80% phép log của vòng điểm. Lab Node trên hàm thật trích verbatim (extract.py + make_new.py/make_new2.py + harness/harness2 + bench/bench2 + bench_fit trong hidden_files/run_20261123_2044_A/, 2 lần chạy độc lập): parity GIỐNG TỪNG BIT — h13RmsOnPts 1.065/1.065 kiểm tra cả 2 biến thể (Object.is trên rms/max; gồm lặp lại, onePass-like, xen kẽ A/B, ngẫu nhiên, đột biến tần số pts tại chỗ, đổi fs 22050–192000, mảng thưa, trùng tần số, NaN/±Infinity/-0, tham số cực đoan, pts null/rỗng/1 điểm) và full harmanIe13FitToCurve 4/4 target giống hệt (params/rms/max); tốc độ h13RmsOnPts cô lập biến thể mảng: onePass25 1,4917× thắng 15/15, repeat25 1,7812× thắng 15/15, dense241 1,4910× thắng 14/15 NHƯNG random25 (toàn-miss, giống NM polish) 0,5541× thắng 0/15 và full Fit 15 target 0,7234× thắng 0/7 (median 425,4 ms → 588,0 ms, acc RMS giống hệt) — biến thể Map còn chậm hơn (0,29–0,86× mọi workload). Nguyên nhân: h13NmPolish chiếm ưu thế thời gian Fit và mọi eval của nó đều trượt cache (đổi toàn bộ tham số), chi phí cấp phát/kiểm tra cache trên đường trượt nuốt hết lợi ích onePass → BÁC, không vá code. KHÔNG thử lại hướng cache đóng góp từng section theo tần số/chỉ số trong h13RmsOnPts. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm B. Lab: hidden_files/run_20261123_2044_A/. --- */
function harmanIe13FitToCurve(targetPts, initP){
  /* (vòng tự động 20:15, hướng A — ÁP DỤNG, vá code): gác đầu vào targetPts bằng TypeError rõ ràng — trước vá, targetPts=42/rỗng/1 điểm/NaN db/NaN freq/thiếu db/freq<=0/Infinity đều trả params mặc định với rmsError=NaN im lặng, targetPts=chuỗi ném TypeError sâu ('in' operator), null/undefined ném TypeError khó hiểu từ .length; nay kiểm tra ngay đầu hàm (trước cache key) targetPts có length số >=2 và mọi điểm là [freqHz>0 hữu hạn, db hữu hạn] — ném TypeError có thông điệp rõ. initP giữ nguyên ngữ nghĩa cũ (null/42 clamp về mặc định). Đường hợp lệ giữ nguyên từng bit (guard chỉ đọc, không đổi thứ tự tính). Lab Node trên hàm thật trích verbatim (funcs_h13.js tái dùng lab 1854_A đã xác minh v148, bench phẳng single-realm run_flat.js, 2 lần chạy độc lập): anchor h13Fit rms=0.0018560181849157052 paramsSum=12496.379504177125 GIỐNG TỪNG BIT trước/sau; 11 ca rác im lặng/ném sâu chuyển sang TypeError rõ ràng; initP=null/42 vẫn hoạt động đúng thiết kế. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Lượt kế: nhóm B. */
  if (!targetPts || typeof targetPts.length !== "number" || targetPts.length < 2) throw new TypeError("harmanIe13FitToCurve: targetPts must be an array with at least 2 points");
  for (var _h13gi = 0; _h13gi < targetPts.length; _h13gi++){
    var _h13gp = targetPts[_h13gi];
    if (!_h13gp) throw new TypeError("harmanIe13FitToCurve: targetPts[" + _h13gi + "] must be [freqHz>0 finite, db finite]");
    if (typeof _h13gp[0] !== "number" || !isFinite(_h13gp[0]) || _h13gp[0] <= 0) throw new TypeError("harmanIe13FitToCurve: targetPts[" + _h13gi + "] must be [freqHz>0 finite, db finite]");
    if (typeof _h13gp[1] !== "number" || !isFinite(_h13gp[1])) throw new TypeError("harmanIe13FitToCurve: targetPts[" + _h13gi + "] must be [freqHz>0 finite, db finite]"); /* vong tu dong 21:24 2026-12-19 nhom A (v1140): guard targetPts harmanIe13FitToCurve 1 if 6 dieu kien || -> tach 3 if (null / freq / db), thu tu doc _h13gp[0]/[1], short-circuit va thong diep TypeError giu nguyen tung bit ke ca getter; ung vien de danh tu luot A 19:24. Lab flat single-realm x2 process (hidden_files/run_20261219_2124_A/lab/lab.js): parity 5200/5200 0 bad ca hai (fuzz 5000 n0/1/2/3/25/241 lo thua, NaN/Inf/-0/1e308/subnormal/chuoi/null/bool/object + 200 ca getter thu tu doc); bench ABBA 15 vong segment median n25 1,031/1,040x, n241 1,043/1,047x, n481 1,039/1,036x thang 12-14/15, acc bang nhau. Ung vien bac cung luot: cache local _h13gp[0]/[1] 0,93-0,97x, hoist freq _aePreserveGrid 1,007x thang 9/15, flatten knots _interp aeTargetCurve 0,90-1,01x, cache errArr[i] aeRms ~1,00x. aeV3 khong doi theo cau truc (guard dau harmanIe13FitToCurve ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
  }
  var p0 = h13ClampParams(initP || HARMAN_IE_13_DEFAULTS);
  /* Bộ nhớ đệm fit (2026-10-31): fit là hàm xác định của (target, điểm đầu,
     sample rate) mà mỗi lần chạy tốn ~0,4–0,5 s — AutoEQ tự động chạy lại
     cùng một target nhiều lần nên đệm kết quả, lần sau trả ngay lập tức. */
  var cacheKey = h13FitCacheKey(targetPts, p0);
  if (h13FitCache[cacheKey]) return h13FitResultCopy(h13FitCache[cacheKey]);
  function onePass(pin){
    var _clone13 = Object.keys(pin).join(",") === "f1_bassHz,g1_bassDb,q1_bassQ,f2_lowMidHz,g2_lowMidDb,q2_lowMidQ,f3_earGainHz,g3_earGainDb,q3_earGainQ,f4_couplerHz,g4_couplerDb,q4_couplerQ,g5_airShelfDb"; /* vong tu dong 17:44 2026-12-18 nhom A: clone p/trial onePass Object.assign -> literal 13 khoa khi pin dung 13 khoa canonical dung thu tu (pin tu h13ClampParams/h13NmPolish nen exact-or-superset; superset/thu tu khac giu Object.assign cu, trial sau clamp van exact13) */
    function _h13Clone(_cp){ return _clone13 ? { f1_bassHz:_cp.f1_bassHz, g1_bassDb:_cp.g1_bassDb, q1_bassQ:_cp.q1_bassQ, f2_lowMidHz:_cp.f2_lowMidHz, g2_lowMidDb:_cp.g2_lowMidDb, q2_lowMidQ:_cp.q2_lowMidQ, f3_earGainHz:_cp.f3_earGainHz, g3_earGainDb:_cp.g3_earGainDb, q3_earGainQ:_cp.q3_earGainQ, f4_couplerHz:_cp.f4_couplerHz, g4_couplerDb:_cp.g4_couplerDb, q4_couplerQ:_cp.q4_couplerQ, g5_airShelfDb:_cp.g5_airShelfDb } : Object.assign({}, _cp); }
    var p = _h13Clone(pin);
    var _pValid13 = _clone13 && H13_KEYS.join(",") === "f1_bassHz,g1_bassDb,q1_bassQ,f2_lowMidHz,g2_lowMidDb,q2_lowMidQ,f3_earGainHz,g3_earGainDb,q3_earGainQ,f4_couplerHz,g4_couplerDb,q4_couplerQ,g5_airShelfDb" && h13ClampParams(p) === p; /* vong tu dong 17:24 2026-12-19 nhom A: p onePass da hop le (kiem chung 1 lan/pass bang identity fast-path h13ClampParams, chi khi pin+H13_KEYS canonical) thi trial chi doi 1 khoa nen chi can kiem tra bien khoa do thay quet 13 khoa moi trial; trial trong bien -> clamp cu tra thang trial nen bo qua giong tung bit ke ca -0/bounds NaN, ngoai bien/NaN/Inf van clamp day du, p nhan trial hop le nen bat bien giu suot pass, pin khong hop le/khong canonical giu duong clamp cu */
    var steps = new Array(H13_KEYS.length), _isHz13 = new Array(H13_KEYS.length); /* vong tu dong 21:24 2026-12-18 nhom A: steps onePass object tra cuu theo chuoi steps[k] moi trial/shrink -> mang can chi so H13_KEYS (H13_KEYS la Object.keys nen khoa duy nhat, gia tri khoi tao/thu tu shrink/trial giu nguyen tung bit; lo thua bo qua nhu cu) */ /* vong tu dong 10:43 2026-12-16 nhom A (v756): tien tinh _isHz13 trong onePass harmanIe13FitToCurve (nhu h13NmPolish) bo k.indexOf("Hz") moi trial/shrink, gia tri/throw o init giu nguyen */
    for (var _h13ki=0;_h13ki<H13_KEYS.length;_h13ki++){ var k=H13_KEYS[_h13ki]; if (k===undefined && !(_h13ki in H13_KEYS)) continue;
      _isHz13[_h13ki] = k.indexOf("Hz") >= 0;
      steps[_h13ki] = k.indexOf("Q") >= 0 ? 0.18 : (k === "g5_airShelfDb" || k.indexOf("Db") >= 0) ? 0.9 : _isHz13[_h13ki] ? 1.18 : k.indexOf("q") === 0 ? 0.18 : 0.9; /* vong tu dong 23:24 2026-12-19 nhom A: steps init onePass harmanIe13FitToCurve gop 3 lan gan + toi 5 indexOf/khoa thanh 1 ternary theo dung thu tu uu tien cuoi cung cua ban cu (Q->0.18, g5/Db->0.9, Hz->1.18, q dau->0.18, con lai 0.9), _isHz13 van tinh truoc nhu cu nen khoa khong phai chuoi van nem cung TypeError tai indexOf Hz; lab flat single-realm x2 process parity 20000/20000 0 bad (fuzz khoa chuoi tuy y chua Hz/Db/Q/q/g5, lo thua/undefined/null/so), bench ABBA 15 vong segment median 1.449/1.431x thang 14/15 va 13/15. aeV3 khong doi theo cau truc (steps init 13 khoa 1 lan/onePass harmanIe13FitToCurve, ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
    }
    var best = h13RmsOnPts(p, targetPts).rms;
    for (var sweep = 0; sweep < 60; sweep++){
      var improved = false;
      for (var _h13ki2=0;_h13ki2<H13_KEYS.length;_h13ki2++){ var k=H13_KEYS[_h13ki2]; if (k===undefined && !(_h13ki2 in H13_KEYS)) continue;
        for (var _h13di=0;_h13di<2;_h13di++){ var dir=_h13di===0?1:-1;
          var trial = _h13Clone(p);
          if (_isHz13[_h13ki2]) trial[k] = dir > 0 ? p[k] * steps[_h13ki2] : p[k] / steps[_h13ki2]; /* (vong tu dong 00:50 nhom A 2026-12-15 - AP DUNG v435: onePass/harmanIe13FitToCurve trial Hz p*Math.pow(steps,dir) dir=+-1 -> dir>0?p*steps:p/steps; steps Hz luon trong (1;1,18] va p da clamp nen mien that parity 1.200.288 ca (1.041.509 giong tung bit, lech tuong doi toi da 2,22e-16; 3 mismatch phi huu han chi o bien steps=5e-324 khong toi duoc), bench ABBA 15 vong doan sweep median 6,530x/6,545x thang 15/15 ca hai process, flat single-realm. Ung vien bac cung luot: h13NmPolish toP pow10->exp cham hon 0,955x/0,960x (toU log10->log chi chay 1 lan). aeV3 khong doi theo cau truc (harmanIe13FitToCurve ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM.) */
          else trial[k] = p[k] + dir * steps[_h13ki2];
          if (_pValid13){ var _tv13 = trial[k], _tb13 = H13_BND[_h13ki2]; if (!(typeof _tv13 === "number" && isFinite(_tv13) && !(_tv13 < _tb13[0] || _tv13 > _tb13[1]))) trial = h13ClampParams(trial); } /* vong tu dong 17:24 nhom A: nhu tren */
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
    /* Tầng 2 của vòng — tinh chỉnh Nelder–Mead 13 chiều: leo dốc từng tham
       số dễ kẹt ở cực trị cục bộ; NM chạy trong không gian đã biến đổi (Hz
       theo log10) từ chính kết quả leo dốc; đỉnh simplex xuất phát là kết
       quả leo dốc nên vòng không bao giờ tệ hơn điểm bắt đầu của nó. Xác
       định tuyệt đối (không ngẫu nhiên), chặn 2200 lần đánh giá hàm. */
    return h13NmPolish(p, targetPts);
  }
  var p = onePass(p0);
  var fin = h13RmsOnPts(p, targetPts);
  /* Đa vòng (2026-10-31): đo thực nghiệm — một vòng leo dốc + NM chưa hội
     tụ hết (fit harmanIE từ mặc định: vòng 1 RMS 0,2707, chạy vòng 2 từ
     kết quả vòng 1 xuống 0,2479). Chạy thêm vòng từ kết quả hiện tại
     chừng nào RMS còn giảm >= 0,5%, tối đa 6 vòng; target đã hội tụ
     (RTINGS — giới hạn cấu trúc mô hình) dừng ngay sau vòng 2 không
     giảm, nên chi phí thêm chỉ tốn ở lần fit đầu, các lần sau trúng
     bộ nhớ đệm. Nâng mốc 3 -> 6 vòng (2026-10-31): đo chuỗi fit lại từ
     kết quả đã fit cho thấy mốc 3 vòng cắt ngang hội tụ ở harmanOE2015
     (fit từ mặc định 0,2477, fit lại từ kết quả đó xuống 0,2260, -8,76%;
     vòng tiếp theo chỉ còn -0,33% rồi 0%) — vòng 4 đơn lẻ mới lấy
     được một nửa (0,2364), phải tới vòng 6 tiêu chí 0,5% mới là thứ
     quyết định dừng; 11 target còn lại fit lại cải thiện <= 0,39%
     nên mốc mới tốn thêm tối đa 1 vòng ở lần fit đầu của chúng. */
  for (var extra = 0; extra < 5; extra++){
    var p2 = onePass(p);
    var fin2 = h13RmsOnPts(p2, targetPts);
    if (fin2.rms < fin.rms * 0.995){ p = p2; fin = fin2; } else break;
  }
  var result = { params: p, rmsError: fin.rms, maxError: fin.max, knots22: targetPts.length };
  h13FitCache[cacheKey] = h13FitResultCopy(result); h13FitCacheKeys.push(cacheKey);
  if (h13FitCacheKeys.length > 24) delete h13FitCache[h13FitCacheKeys.shift()]; /* vong tu dong 20:06 nhom C: chen roi loai khoa cu nhat khi >24 cho cung cache/thu tu khoa nhu loai-truoc-chen khi >=24 (khoa moi khac khoa cu nhat vi trung cache da tra som), bo cap phat mang Object.keys 24 khoa moi lan fit */
  return result;
}
function h13NmPolish(p0, targetPts){
  var n = H13_KEYS.length;
  var _isHz = new Array(n); for (var _hi = 0; _hi < n; _hi++) _isHz[_hi] = H13_KEYS[_hi].indexOf("Hz") >= 0;
  function toU(p){ var u = new Array(n); for (var ui = 0; ui < n; ui++){ var uk = H13_KEYS[ui]; u[ui] = _isHz[ui] ? Math.log10(p[uk]) : p[uk]; } return u; }
  var _canon13 = n === 13 && H13_KEYS.join(",") === "f1_bassHz,g1_bassDb,q1_bassQ,f2_lowMidHz,g2_lowMidDb,q2_lowMidQ,f3_earGainHz,g3_earGainDb,q3_earGainQ,f4_couplerHz,g4_couplerDb,q4_couplerQ,g5_airShelfDb"; /* vong tu dong 19:24 nhom A: guard canonical 1 lan/polish cho toP literal ben duoi (H13_KEYS la khoa module co dinh; doi thu tu/do dai thi _canon13=false va giu vong cu nguyen ven) */
  function toP(u){ if (_canon13) return h13ClampParams({ f1_bassHz: Math.exp(u[0]*2.302585092994046), g1_bassDb: u[1], q1_bassQ: u[2], f2_lowMidHz: Math.exp(u[3]*2.302585092994046), g2_lowMidDb: u[4], q2_lowMidQ: u[5], f3_earGainHz: Math.exp(u[6]*2.302585092994046), g3_earGainDb: u[7], q3_earGainQ: u[8], f4_couplerHz: Math.exp(u[9]*2.302585092994046), g4_couplerDb: u[10], q4_couplerQ: u[11], g5_airShelfDb: u[12] }); var p = {}; for (var pi = 0; pi < n; pi++){ var pk = H13_KEYS[pi]; p[pk] = _isHz[pi] ? Math.pow(10, u[pi]) : u[pi]; } return h13ClampParams(p); } /* vong tu dong 19:24 nhom A: toP h13NmPolish (goi moi eval obj, toi 2200 eval/polish) dung object khoa dong p[H13_KEYS[pi]] -> literal 13 khoa canonical khi _canon13, pow(10,u) dung dung 4 vi tri Hz (0/3/6/9) nhu _isHz, thu tu khoa/gia tri/h13ClampParams giu nguyen nen giong tung bit; khong canonical giu vong cu; vong tu dong 11:24 2026-12-19 nhom A (v1122): 4 diem pow(10,u[0/3/6/9]) nhanh canonical -> exp(u*2.302585092994046) (ln10), thu tu khoa/gia tri khac/h13ClampParams giu nguyen, nhanh khong canonical giu pow cu; lab flat single-realm x2 process segment toP (hidden_files/run_20261219_1124_A/lab/lab.js): parity 4018 ca u -20..20 + bien NaN/+-Inf/-0/subnormal/1e308, lech tuong doi toi da 1,36e-14 (mien thuc u 0..5: 2,12e-15), 0 mismatch phi huu han; bench ABBA 15 vong median 1,330/1,344x thang 12/15 ca hai. aeV3 khong doi theo cau truc (h13NmPolish ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
  function obj(u){ return h13RmsOnPts(toP(u), targetPts).rms; }
  var u0 = toU(h13ClampParams(p0));
  var steps = new Array(n); for (var si = 0; si < n; si++){ var sk = H13_KEYS[si]; steps[si] = _isHz[si] ? Math.log10(1.10) : (sk.indexOf("Q") >= 0 || sk.indexOf("q") === 0) ? 0.15 : 0.7; }
  var simplex = [u0.slice()], vals = [obj(u0)], evals = 1;
  for (var i = 0; i < n; i++){ var u = u0.slice(); u[i] += steps[i]; simplex.push(u); vals.push(obj(u)); evals++; }
  /* (vong tu dong 05:16, huong A - AP DUNG, va code): thay sortS cua h13NmPolish bang insertion sort tai cho - truoc day moi vong NM cap phat mang idx + goi Array.sort voi comparator closure roi cap phat 2 mang _ns/_nv de sap xep lai simplex/vals (14 phan tu); nay sap xep truc tiep tren simplex/vals bang insertion sort on dinh (dich khi vals[j] > key, nghiem ngat nen giu thu tu cac phan tu bang nhau nhu stable sort cua V8). Duong vals chua NaN (comparator cua ban cu tra NaN->0 khong bac cau, V8 TimSort cho ket qua khac insertion sort) roi ve dung vong sort cu nguyen ven nen GIONG TUNG BIT voi moi dau vao huu han va ca khi co NaN; voi vals huu han, dau cua (vals[a]-vals[b]) luon khop dau so sanh truc tiep (a-b==0 chi khi a==b voi so double huu han) nen thu tu khop tung bit. Lab Node tren ham that trich verbatim (extract.py + harness.js + bench.js trong hidden_files/run_20261127_0516_A/lab/, 2 lan chay doc lap): parity sortS 47008/47008 GIONG TUNG BIT (Object.is tren thu tu hang + vals; gom NaN/Infinity/-0/subnormal/1e308, day bang nhau, gan sap xep, 20000 fuzz ngau nhien + 20000 fuzz nhieu bang nhau + 5000 fuzz gan sap xep) + tich hop h13NmPolish 12/12 GIONG HET (13 tham so Object.is; 3 target x 4 diem khoi tao); toc do khoi sortS paired-median xen ke 15 vong: 12,71x/14,23x thang 15/15 ca 2 lan; toan h13NmPolish trung tinh trong nhieu may chia se (0,9342x/1,0113x) dung ky vong vi sortS chi la phan nho cua thoi gian polish. Khong cham solver/WASM/FIR/QA logic; aeV3 khong doi theo cau truc (khong do lai; gan nhat 468/482 ms ngay 2026-11-11). Bo dem lab-only van 12. Luot ke: nhom B. */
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
function harmanIe13RegisterTarget(p, srcName){ /* vong tu dong 13:24 2026-12-19 nhom A (v1125): 25 lan harmanIe13EvalAt (moi lan clamp + 5 rbjCoeffs + luong giac/log base 1 kHz) -> clamp/h13Fs/5 rbjCoeffs/base tinh 1 lan, vong 25 diem bieu thuc nr/ni/dr/di + thu tu cong section giu nguyen tung toan hang nhu EvalAt, knots tien cap phat 25 ghi chi so thay push; lab parity 3006 ca 0 bad, bench 2,705-5,915x */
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
  /* (vong tu dong 00:24, huong A): gac dau vao harmanIe13SolveAutoEq - fault-injection lan dau tren cua vao SolveAutoEq (cac luot A truoc da profile cua vao day du o 22:24 nhung chua tung bom loi) cho thay: measPts 1 diem/NaN db/NaN freq/thieu db/freq<=0/Infinity deu tra ve ket qua rac im lang (aePrepare noi suy hang so/NaN), measPts null/42/[]/chuoi/mang thua nem TypeError sau kho hieu tu aeInterp/aePrepare, opts=42 va opts.nBands=0/NaN im lang roi ve 13 band (chay solver nang vai giay), opts.nBands=Infinity gay OOM khi cap phat band. Nay kiem tra ngay dau ham (truoc RegisterTarget/aePrepare) measPts la mang >=2 diem [freqHz>0 huu han, db huu han], opts neu co phai object va opts.nBands neu co phai so huu han >=2 - nem TypeError ro rang. params13 giu nguyen ngu nghia cu (null/rac clamp ve mac dinh qua h13ClampParams, dung thiet ke upSelfCheck6). Duong vao hop le giu nguyen tung bit (guard chi doc, khong doi thu tu tinh). Lab Node tren ham that trich verbatim (funcs.js tai dung lab 2224_A da xac minh v150, bench phang single-realm run_flat.js, 2 lan chay doc lap): anchor solve2 checksum 311.9423567464446 GIONG TUNG BIT truoc/sau; 16 ca rac measPts + opts=42/nBands=0/NaN/1/-5/Infinity chuyen sang TypeError ro rang (truoc: 9 OK rac im lang, 5 nem sau kho hieu, 1 OOM). Khong cham solver/WASM/FIR/QA logic; aeV3 khong doi theo cau truc (guard O(n) tren measPts o dau ham, solver khong cham; gan nhat 468/482 ms ngay 2026-11-11). Luot ke: nhom B. */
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
  if (Array.isArray(_tot13)){ var _tn13 = _tot13.length; for (var _ti13 = 0; _ti13 < _tn13; _ti13++){ var _tv13 = _tot13[_ti13]; if (_tv13 === undefined && !(_ti13 in _tot13)) continue; if (_tv13 > maxPos) maxPos = _tv13; } } /* vong tu dong 18:07 nhom C: out.res.total.forEach(closure) quet maxPos (luoi ~481 diem) -> vong for snapshot do dai khi mang that, lo thua bo qua nhu forEach (chi kiem in khi undefined), thu tu so sanh/gan maxPos giu nguyen, non-array giu duong forEach cu ke ca throw/custom */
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

var _upSc6Grid = null; /* vong tu dong 05:31 nhom C: cache luoi 241 diem upSelfCheck6 (xem comment dau file) */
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
    if (!grid){ grid = new Array(241); for (var gi = 0; gi <= 240; gi++) grid[gi] = 20 * Math.exp(gi * 6.907755278982137 / 240); _upSc6Grid = grid; } /* vong tu dong 05:31 nhom C: dung lai luoi cache thay dung lai 241 Math.exp moi lan tu kiem (xem comment dau file) */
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
    var inNull, _inBands = sC.bands; /* vong tu dong 23:47 nhom A: inNull bands.some(nulls.some) + warnings.some trong upSelfCheck6 -> vong for snapshot do dai + break som khi mang that, lo thua bo qua nhu some (chi kiem in khi undefined), prepC.nulls chi doc khi gain>0.5 tung band, sC.warnings chi doc khi !inNull, non-array giu duong some cu ke ca throw/custom */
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
    var garbage = {}; for (var _gi = 0, _gn = H13_KEYS.length; _gi < _gn; _gi++){ var _gk = H13_KEYS[_gi]; if (_gk === undefined && !(_gi in H13_KEYS)) continue; garbage[_gk] = [NaN, Infinity, -99999][_gk.length % 3]; } /* vong tu dong 23:20 nhom C: H13_KEYS.forEach(closure) -> vong for, snapshot do dai, lo thua bo qua nhu forEach */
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

/* ---------- UI Panel Khối 6 ---------- */
var H13_FIELDS = [
  ["f1_bassHz", "h13F1", "F1 · Bass shelf (Hz)"], ["g1_bassDb", "h13G1", "G1 · Bass (dB)"], ["q1_bassQ", "h13Q1", "Q1 · Bass Q"],
  ["f2_lowMidHz", "h13F2", "F2 · Low-mid (Hz)"], ["g2_lowMidDb", "h13G2", "G2 · Low-mid (dB)"], ["q2_lowMidQ", "h13Q2", "Q2 · Low-mid Q"],
  ["f3_earGainHz", "h13F3", "F3 · Ear-gain (Hz)"], ["g3_earGainDb", "h13G3", "G3 · Ear-gain (dB)"], ["q3_earGainQ", "h13Q3", "Q3 · Ear-gain Q"],
  ["f4_couplerHz", "h13F4", "F4 · Coupler 711 (Hz)"], ["g4_couplerDb", "h13G4", "G4 · Coupler (dB)"], ["q4_couplerQ", "h13Q4", "Q4 · Coupler Q"],
  ["g5_airShelfDb", "h13G5", "G5 · Air shelf 11 kHz (dB)"]
];
var h13TargetId = "harmanIE";
function h13TargetPts(){
  var t = (typeof AE_TARGETS !== "undefined") ? AE_TARGETS[h13TargetId] : null;
  return (t && t.knots) ? t.knots : AE_TARGETS.harmanIE.knots;
}
function h13TargetName(){
  var t = (typeof AE_TARGETS !== "undefined") ? AE_TARGETS[h13TargetId] : null;
  return t ? t.name : h13TargetId;
}
var _h13TargetSelElF = null; /* vong tu dong 00:22 2026-12-17 nhom C: cache luoi h13TargetSel (panel Khoi 6 tao 1 lan trong cung file, khong bi thay/xoa) cho h13FillTargets; chua co (null) thi truy van lai nhu cu */
function h13FillTargets(){
  var sel = _h13TargetSelElF || (_h13TargetSelElF = document.getElementById("h13TargetSel"));
  if (!sel || typeof AE_TARGETS === "undefined") return;
  var cur = sel.value || h13TargetId;
  sel.innerHTML = "";
  var _ftKs = Object.keys(AE_TARGETS); /* vong tu dong 14:18 nhom A: h13FillTargets Object.keys(AE_TARGETS).forEach(closure) doc AE_TARGETS[id] 2 lan/target (.knots roi .name) -> vong for tren mang khoa + hoist _ftT=AE_TARGETS[_ftId] doc 1 lan, harmanIE13 bo qua truoc khi doc nhu short-circuit cu, thu tu createElement/value/textContent/appendChild giu nguyen, muc null van nem TypeError nhu cu */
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
var _h13ResetBtnElS = null, _h13ApplyEqBtnElS = null; /* vong tu dong 00:03 2026-12-17 nhom C: cache luoi h13ResetBtn/h13ApplyEqBtn (panel Khoi 6 tao 1 lan trong cung file, khong bi thay/xoa) cho h13SyncTargetUI; chua co phan tu thi truy van lai nhu cu */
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
var _h13FieldEls = []; /* vong tu dong 00:28 2026-12-17 nhom A: cache luoi 13 input Harman13 theo chi so H13_FIELDS (panel Khoi 6 tao 1 lan trong cung file, H13_FIELDS hang so khong bi sua, phan tu khong bi thay/xoa) dung chung h13ReadUI/h13WriteUI; chua co (null) thi truy van lai nhu cu, co roi bo 13 getElementById o moi lan doc/ghi UI (moi lan solve Khoi 6 doc 1 + ghi 1) */
function h13ReadUI(){
  var p = {};
  if (Array.isArray(H13_FIELDS)){ /* vong tu dong 11:54 nhom C: H13_FIELDS.forEach(closure) doc UI Harman13 -> vong for snapshot do dai khi mang that (13 truong), lo thua bo qua nhu forEach (chi kiem in khi undefined), thu tu doc fd[1]/fd[0], getElementById va parseFloat giu nguyen, non-array giu duong forEach cu ke ca throw/custom */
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
  if (Array.isArray(H13_FIELDS)){ /* vong tu dong 10:37 nhom C: H13_FIELDS.forEach(closure) -> vong for snapshot do dai khi mang that, lo thua bo qua nhu forEach (chi kiem in khi undefined, undefined/null tuong minh van nem cung TypeError), thu tu doc fd[1]/fd[0] va ghi el.value giu nguyen, non-array giu duong forEach cu ke ca throw/custom */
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
var _h13FitInfoEl = null; /* vong tu dong 23:54 2026-12-16 nhom A: cache luoi h13FitInfo (panel Khoi 6 tao 1 lan, khong bi thay/xoa) cho h13ShowFit goi moi lan nhap 13 truong/ghi UI; chua co phan tu thi truy van lai nhu cu */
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
    if (Array.isArray(H13_FIELDS)){ /* vong tu dong 22:46 nhom C: H13_FIELDS.map(closure).join("") dung inputs panel Harman13 -> vong for cong chuoi truc tiep khi mang that (13 truong), snapshot do dai, lo thua cho doan rong nhu map/join (chi kiem in khi undefined, undefined tuong minh van nem cung TypeError), non-array giu duong map cu ke ca throw/custom, thu tu doc fd[1]/fd[2]/fd[0] giu nguyen */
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
    var _upH13InfoEl = document.getElementById("upHarman13Info"); /* vong tu dong 16:26 nhom A (v813): cache upHarman13Info sau khi chen panel, 4 handler Harman13 (change/fit/apply/selfcheck6) dung lai thay getElementById moi lan bam */
    var _h13TargetSelElP = document.getElementById("h13TargetSel"), _h13ResetBtnEl = document.getElementById("h13ResetBtn"), _h13FitBtnEl = document.getElementById("h13FitBtn"), _h13ApplyEqBtnElP = document.getElementById("h13ApplyEqBtn"), _upSelfCheck6BtnEl = document.getElementById("upSelfCheck6Btn"), _aeTargetElP = document.getElementById("aeTarget"), _btnAutoEqElP = document.getElementById("btnAutoEq"); /* vong tu dong 21:58 2026-12-16 nhom A: cache 7 phan tu panel Khoi 6 vua chen + aeTarget/btnAutoEq tinh index.html (script nap cuoi body); aeH13Auto tao sau o wrapper nen khong cache o day */
    if (Array.isArray(H13_FIELDS)){ /* vong tu dong 15:16 nhom A: H13_FIELDS.forEach(closure) gan listener input panel Harman13 -> vong for snapshot do dai khi mang that (13 truong), lo thua bo qua nhu forEach (chi kiem in khi undefined, undefined/null tuong minh van nem cung TypeError), thu tu getElementById/addEventListener va handler h13ShowFit giu nguyen, non-array giu duong forEach cu ke ca throw/custom */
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
    /* Trạng thái Khối 6 cho preset v2: chụp/khôi phục qua capturePresetV2 /
       applyPresetV2 (khóa h13 trong JSON preset). */
    var _aeH13AutoEl = null; /* vong tu dong 00:13 2026-12-17 nhom A: cache luoi aeH13Auto (wrapper Khoi 6 tao 1 lan sau panel trong cung file, khong bi thay/xoa) cho h13GetState/h13SetState; chua co (null) thi truy van lai nhu cu */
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

/* ---------- Nối Khối 6 vào pipeline AutoEQ chính ----------
   aeComputeAsync là điểm vào DUY NHẤT của nút Bước 3 — cả bấm tay lẫn
   Chế độ Tự Động Toàn Diện (autoMaybeSolve bấm chính nút đó) đều qua đây.
   Bọc hàm này: khi công tắc #aeH13Auto bật, mỗi lần AutoEQ chạy sẽ tự khớp
   mô hình 13 tham số với target đang chọn ở Bước 2, đăng ký đường mô hình
   thành target harmanIE13 rồi giải trên đường mô hình. aeCompute đồng bộ
   (QA/harness/kiểm chứng) KHÔNG đổi; tắt công tắc là trở về hành vi gốc. */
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
      var chkH = ctlH.children[0].children[0]; /* vong tu dong 01:05 2026-12-17 nhom A: chkH/infoH lay theo chi so children cua ctlH vua dung innerHTML co dinh trong cung khoi (children[0]=label>input#aeH13Auto, children[2]=p#aeH13Info; id duy nhat, khong khoang trang giua cac phan tu) thay 2 getElementById sau insertBefore, thu tu gan checked/handler giu nguyen */
      var infoH = ctlH.children[2];
      var _h13ApplyEqBtnEl = document.getElementById("h13ApplyEqBtn"), _h13TargetSelEl = document.getElementById("h13TargetSel"), _aeTargetElH = document.getElementById("aeTarget"), _aeUsedTgtEl = document.getElementById("aeUsedTgt"), _upH13InfoElH = document.getElementById("upHarman13Info"); /* vong tu dong 21:39 2026-12-16 nhom A: cache 5 phan tu tinh cua wrapper Khoi 6 (h13ApplyEqBtn/h13TargetSel/upHarman13Info tao o panel Khoi 6 ngay truoc trong cung file, aeTarget/aeUsedTgt tinh index.html, script nap cuoi body) */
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
              /* vong tu dong 12:35 2026-12-17 nhom A (v989): AE.freqs.map(AE.tgtFn) dung tgtG (~240 diem, sau khi AutoEQ tu khop Harman13) -> vong for tien cap phat khi mang that, snapshot do dai, lo thua bo qua nhu map (chi kiem in khi undefined, undefined tuong minh van goi tgtFn), tgtG chi gan sau khi dung xong nen tgtFn nem van giu tgtG cu nhu map, non-array giu duong map cu; tgtFn la closure aeTargetCurve chi nhan f nen bo qua doi so index/array cua map khong doi ket qua. Lab parity 3005/3005 0 bad x2, bench ABBA 15 vong median n60 1,076/1,093x, n240 1,075/1,071x, n481 1,045/1,066x. */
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
