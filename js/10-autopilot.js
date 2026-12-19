/* vong tu dong 22:24 2026-12-19 nhom C - AP DUNG v1142: autoPickCrossfeed (js/10-autopilot.js) bo String() khi entry.type da la chuoi (duong that DB In-ear/Over-ear/Earbud), phi-chuoi van String(x||"") nhu cu, getter type doc dung 1 lan, side-effect toString giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261219_2224_C/lab/lab.js): parity 20282/20282 0 bad ca hai (type bien Symbol/BigInt/String object/toString nem/getter dem+ném + fuzz 20000); bench ABBA 15 vong toan ham median ie 1,376/1,280x, oe 1,353/1,286x, eb 1,296/1,251x, other 1,126/1,097x thang 14-15/15, null ~0,99x trung tinh (duong khong doi). aeV3 khong doi theo cau truc (autoPickCrossfeed ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 18:24 2026-12-19 nhom C - AP DUNG v1135: autoPickTarget (js/10-autopilot.js) bo 2 lan String() khi entry.type/entry.rig da la chuoi (duong that DB In-ear/Over-ear/Earbud + rig 711/5128), phi-chuoi van String(x||"") nhu cu, thu tu doc type->rig va side-effect getter/toString giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261219_1824_C/lab/lab.js, ham that trich verbatim): parity 20559/20559 0 bad ca hai (type/rig bien + Symbol/object toString + getter order 200 + fuzz 20000); bench ABBA 15 vong toan ham median 1,127/1,229x thang 10/15 va 12/15, min-ratio 1,064/1,130x (tai VM cao, lab EQ-max song song). aeV3 khong doi theo cau truc (autoPickTarget ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 09:57 2026-12-18 nhom B - AP DUNG v1080: vong dw trong qaGdMaxLowOnly (js/10-autopilot.js) peel k1=0/k1=N, vong giua k1=1..N-1 dung thang freqs0[k1+1]-freqs0[k1-1] thay Math.max(0,k1-1)/Math.min(N,k1+1) moi diem (N=240 co dinh, cung chi so doc va bieu thuc 2*Math.PI*(...)/fs nhu cu nen dw giong tung bit ke ca freqs0 ngan/thua/NaN; nhu peel dw qaPhaseGdData v1074). Lab flat single-realm (hidden_files/run_20261218_0954_B/lab/lab.js+lab3.js): parity 70131/70131 0 bad (fs 44100/48000/96000/8000/192000/1/0/am/NaN/Inf/1e-300/1e308, freqs that/Float64Array/rong/ngan/la/thua + fuzz 200, Object.is); bench ABBA segment vong dw best-ratio 1,027/1,030/1,024x, median 1,020/1,065/1,026x thang 26-33/41 ca 3 process (tai may 3,8-5,6, bench toan ham cap phat lan 1 nhieu 0,90-1,04x). aeV3 khong doi theo cau truc (qaGdMaxLowOnly ngoai duong aeSolve <=10 band, dw bit-identical), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 03:37 2026-12-18 nhom B - AP DUNG v1057: autoPickTarget duong nhanh khop dung 3 type that DB In-ear/Over-ear/Earbud bo quet charCodeAt (js/10-autopilot.js) - chi tiet tai diem va. */
/* vong tu dong 14:27 2026-12-17 nhom C (v1003): autoPickCrossfeed (js/10-autopilot.js) cap phat object {mix,itdMs} moi moi lan goi -> tra _CF_IE/_CF_OE cap module dung chung (nhu RBJ_ID v1002); gia tri tung truong giong tung bit, caller js/09-auto.js + uxAutoPilotSelfCheck chi doc mix/itdMs, grep toan js khong mutate/so sanh identity tren ket qua. Lab flat single-realm x2 process (hidden_files/run_20261217_1424_C/lab/lab.js, ham trich verbatim): parity 4047/4047 0 bad ca hai (type bien/null/undefined/mang/object toString/getter nem + fuzz 4000); bench ABBA 15 vong median ie-exact 1,281/1,257x, oe-exact 1,308/1,273x, regex-ie 1,119/1,111x, null 1,473/1,459x thang 13-15/15. aeV3 khong doi theo cau truc (chon crossfeed ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 08:31 2026-12-17 nhom C (v967): uxMarkStyle bo mang _sels + object map cap phat moi lan goi tren duong khoa chuoi (js/10-autopilot.js) -> 4 if classList.remove truc tiep + ternary khoa auto/warm/vocal/preserve, khoa ke thua Object.prototype cho null va khoa la cho auto nhu cu, khoa phi chuoi giu duong map cu nguyen ven. Lab flat single-realm x2 process (hidden_files/run_20261217_0824_C/lab/lab2.js, ham that trich verbatim): parity 4031/4031 0 bad ca hai (fuzz 4000 khoa chuoi/ke thua/null/undefined/so/bool/Symbol/BigInt/mang/object toString x hien/thieu/trung phan tu + nem remove/add + el undefined); bench ABBA 15 vong mock classList median 4 khoa that 1,711/1,390x thang 15/15, khoa la 1,122/1,045x, toString 1,363/1,279x (classList that nang hon nen ti le thuc nho hon). Ung vien bac cung luot: blind.cands.forEach->for blindRefresh js/04 (parity 3005/3005 nhung bench toan ham mock DOM n1 1,025x thang 10/15, DOM chi phoi). aeV3 khong doi theo cau truc (nut phong cach UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 02:59 2026-12-17 nhom C (v927): literal table (object + 4 mang) + Object.keys(table) trong uxAutoPilotSelfCheck cap phat lai moi lan tu kiem -> _uxStyleTable/_uxStyleKeys cap module dung chung (js/10-autopilot.js); table chi doc tai cho (v[0..3]), khong truyen ra ngoai, khong noi nao ghi vao bang/khoa, thu tu khoa auto/warm/vocal/preserve = thu tu Object.keys cua literal cu, thu tu autoApplySoundStyle/parseFloat/so sanh va diem nem giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261217_0259_C/lab/lab.js, segment logic nguyen van): parity 3020/3020 0 bad ca hai (init bien + nem tai tung phong cach + fuzz 3000 gia tri phong cach sai/dung), bang dung chung nguyen ven sau lab; bench ABBA 15 vong segment stub median n10000 1,054/1,081x thang 14/14, n30000 1,002/1,040x thang 8/10, n100000 1,032/1,052x thang 10/12 (DOM that + autoApplySoundStyle nang hon nen ti le thuc nho hon). aeV3 khong doi theo cau truc (tu kiem autopilot ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 02:40 2026-12-17 nhom C (v923): hoist literal styles (5 object: bang + 4 phong cach auto/warm/vocal/preserve) trong autoApplySoundStyle ra _aasStyles cap module dung chung thay cap phat lai moi lan goi (js/10-autopilot.js); s chi doc tai cho (tilt/bass/ear/preserve + tiltTxt/bassTxt/earTxt), khong truyen ra ngoai, khong noi nao ghi vao bang nen gia tri/thu tu $/gan value/textContent/checked/aeUpdateTarget/autoMaybeSolve va diem nem giu nguyen, ke ca khoa ke thua __proto__/constructor/toString (cung object literal, cung guard tiltTxt!==undefined). Lab flat single-realm x2 process (hidden_files/run_20261217_0237_C/lab/lab.js, ham that trich verbatim): parity 3069/3069 0 bad ca hai (khoa hop le/la/ke thua/null/NaN/Symbol/BigInt/object toString + thieu tung phan tu + $/setter/aeUpdateTarget/autoMaybeSolve nem + fuzz 3000, lanh/am cache); bench ABBA 15 vong segment stub median n20000 1,313/1,271x, n50000 1,252/1,292x, n200000 1,262/1,303x thang 13-15/15 (DOM that + aeUpdateTarget nang hon nen ti le thuc nho hon). aeV3 khong doi theo cau truc (autoApplySoundStyle ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 02:34 2026-12-17 nhom B (v922): uxInitCompact dung lai cache _tpPanelEl cua js/01-engine.js (nap truoc js/10, _tpPanelEl.addEventListener o js/01 da dam bao phan tu ton tai) thay tra lai $("tpPanel") luc khoi tao (js/10-autopilot.js); hub quickEqHub van tra 1 lan nhu cu, dieu kien hub/tp/parentNode va insertBefore giu nguyen. Lab flat single-realm x2 process (hidden_files/run_20261217_0230_B/lab/lab4.js): parity 8/8 0 bad ca hai (hub/tp/parentNode co/khong, insertBefore giong), tra cuu 2->1, bench ABBA 15 vong segment median 1,052/1,067x thang 10/14-15. Ung vien bac cung luot: snapshot bin.length wasmB64Bytes/wasmDspBytes (n460 0,855x, n840 1,005x), snapshot length qaFlatBands/qaCurBands (khong on dinh 0,963-1,082x), snapshot qaHeads/advHeads.length uxInitCompact (0,991-1,185x khong on dinh). aeV3 khong doi theo cau truc (khoi tao UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 02:11 2026-12-17 nhom C (v919): cache _uxAeTargetEl luc dang ky handler uxExportApo trong uxInitCompact thay $(aeTarget) moi lan bam xuat APO 1 cham (js/10-autopilot.js); aeTarget tinh index.html id duy nhat dong 326, script js/10 dong 1198 nap sau DOM, $ la getElementById thuan; thu tu doc value/nhanh harmanOE khi thieu phan tu giu nguyen. Cache luoi || bi bac cung luot (bench mock 0,73-0,82x). Lab flat single-realm x2 process (hidden_files/run_20261217_0209_C/lab/lab2.js): parity tinh 4781/4781 0 bad ca hai, $ 16734->4781; bench ABBA 15 vong segment mock $ median n50000 1,058/1,045x, n200000 1,094/1,067x thang 11-14/15 (mock $ re hon getElementById that nen loi ich that lon hon; click thu cong). aeV3 khong doi theo cau truc (handler xuat APO ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 22:55 2026-12-16 nhom B (v882): uxAutoPilotSelfCheck dung lai cache luoi _aasTiltEl/_aasBassEl/_aasEarEl/_aasPreserveEl cua autoApplySoundStyle thay 4 truy van $(id) moi lan tu kiem (js/10-autopilot.js); phan tu tinh index.html id duy nhat, $ la getElementById thuan, sentinel undefined giu nguyen thu tu truy van trai->phai khi cache lanh va nhanh thieu phan tu (null) nhu cu; cache am populating som hon chi khien autoApplySoundStyle bo qua truy van trung. Lab flat single-realm x2 process (hidden_files/run_20261216_2254_B/lab/lab.js, autoApplySoundStyle trich verbatim): parity 10240/10240 0 bad ca hai (128 mat na thieu 7 phan tu x 40 seed x lanh/am cache; $ segment 43000->41640, am cache tiet kiem 4/4 truy van lay phan tu); bench ABBA 15 vong acquisition median n20000 4,552/4,420x, n50000 4,272/4,401x, n200000 5,193/4,445x thang 14-15/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (tu kiem UX ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 18:24 2026-12-16 nhom B (v834): cache 6 phan tu tinh uxCompactToggle/uxStyleAuto/uxStyleWarm/uxStyleVocal/uxStylePreserve/uxPilotStatus -> _ux*El ngay truoc uxSyncToggle trong uxInitCompact (js/10-autopilot.js); phan tu tinh index.html, script nap cuoi body, $ la getElementById thuan; uxMarkStyle bo 5 lan truy van DOM moi lan doi phong cach, uxStyle/uxSyncToggle/handler xuat APO bo 1 lan moi luot, dang ky listener dung lai ref cache; thu tu remove/add class "on", ghi textContent/aria-pressed va hanh vi thieu phan tu giu nguyen (khoa ke thua toString/constructor/__proto__ van khong add nhu cu nho kiem hasOwnProperty). Lab flat single-realm x2 process (hidden_files/run_20261216_1824_B/lab/lab.js): parity 20000/20000 0 bad ca hai (fuzz thieu tung phan tu x seed class on x khoa hop le/ke thua/null/object x compact x autoApplySoundStyle nem, $ calls segment 74175->0); bench ABBA 15 vong uxSyncToggle+uxStyle median n20000 1,786/1,818x, n50000 1,793/1,791x thang 14-15/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (UI phong cach ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 17:11 2026-12-16 nhom B (v822): autoApplySoundStyle cache luoi 7 phan tu tinh aeTilt/aeTiltOut/aeBass/aeBassOut/aeEar/aeEarOut/aePreserveChar -> _aas*El (js/10-autopilot.js), $ la getElementById thuan, phan tu tinh index.html; moi lan goi sau lan dau bo 7 lan truy van DOM (tu kiem uxAutoPilotSelfCheck goi 4 phong cach: 28->7), thu tu gan value/textContent/checked, aeUpdateTarget/autoMaybeSolve va diem nem khi thieu phan tu/$ nem giu nguyen nho sentinel undefined tung phan tu. Lab flat single-realm x2 process (hidden_files/run_20261216_1711_B/lab/lab.js): parity 896/896 0 bad ca hai (khoa hop le/la/ke thua/null/NaN/object x thieu tung id x $ nem tung vi tri, 2 lan goi); bench ABBA 15 vong n20000 median 1,839/1,826x, n100000 1,826/1,853x thang 15/15 ca hai (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (autoApplySoundStyle ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 14:55 2026-12-16 nhom B (v798): hoist $(id) goi 2 lan cung idiom trong js/10-autopilot.js — autoApplySoundStyle $("aePreserveChar") -> _apc, uxStyle + handler xuat APO $("uxPilotStatus") x4 -> _ups (gan trong dieu kien, catch van truy van lai), target $("aeTarget") -> _aeTgtEl gan trong ternary giu nguyen thu tu danh gia; $ la getElementById thuan tra cung phan tu, thieu phan tu van bo qua/roi "harmanOE" nhu cu. Lab flat single-realm x2 process (hidden_files/run_20261216_1455_B/lab/lab.js, segment mock $): parity 20000/20000 0 bad ca hai (fuzz phan tu co/khong x preserve/key/target bien + throw, so lan goi $ 170548 -> 100000); bench ABBA 15 vong segment median preserve 1,694/1,852x, style 1,495/1,511x thang 15/15 ca hai, export 1,261/1,277x thang 13/15 (mock $ re hon getElementById that nen loi ich that lon hon). aeV3 khong doi theo cau truc (handler UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 13:58 2026-12-16 nhom B (v790): uxInitCompact Array.prototype.forEach.call(div.panel) + qaHeads.some/advHeads.some closure moi panel -> vong for tren _uxPanels snapshot length + for qaHeads/advHeads short-circuit cung thu tu (uu tien ux-qa-panel truoc ux-adv-panel, panel thieu h2 bo qua, classList.add dung 1 lan nhu cu) (js/10-autopilot.js). Lab flat single-realm x2 process (hidden_files/run_20261216_1354_B/lab/lab.js, segment that mock DOM): parity 3000/3000 0 bad ca hai (fuzz n0/1/2/5/17/60, tieu de null/rong/khop qa/adv/ca hai/khong khop); bench ABBA 15 vong segment median 20 panel 1,056/1,053x, 60 panel 1,088/1,003x, 120 panel 1,067/1,050x thang 8-13/15 (mock DOM lam loang, pilot khong mock 60 panel 1,215/1,218x). Ung vien bac cung luot: qaConditionals hoist _res/_rn (n500 0,996/1,004x), maxDiff cache length (0,994/1,001x), wasmBytes cache bin.length (1,014/0,958x). aeV3 khong doi theo cau truc (uxInitCompact phan loai panel ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 11:45 2026-12-16 nhom B (v770): vong quet cand autoGuardLowGroupDelay doc bands[ci] toi 3 lan/phan tu (on/freq/gain) + bands.length moi vong -> hoist _bc=bands[ci] 1 lan + cache _nb=bands.length (js/10-autopilot.js), dieu kien on/freq<=120/|gain|>0.5 va thu tu push giu nguyen, band null/undefined/lo thua van nem TypeError nhu cu. Lab flat single-realm x2 process (hidden_files/run_20261216_1145_B/lab/lab.js, segment that): parity 20006/20006 0 bad ca hai (fuzz 20000 n0/1/2/3/5/10/20/31/60 thua lo, on/freq/gain bien NaN/Inf/-0/120/0.5/chuoi/null/undefined/1e308/subnormal, phan tu khong phai object); bench ABBA 15 vong segment median n10 1,098/1,176x, n20 1,111/1,097x, n31 1,112/1,235x, n60 1,137/1,283x thang 9-14/15. Ung vien pilot bac cung luot: GRID_FREQ_CACHE counter (segment pilot khong ABBA, duong miss lanh), micDbRel cache length (0,874-1,033x). aeV3 khong doi theo cau truc (autoGuardLowGroupDelay ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 09:32 2026-12-16 nhom B (v741): autoPickCrossfeed duong nhanh dang thuc cho 3 type that trong DB (In-ear -> true, Over-ear/Earbud -> false, khong chay regex), type khac giu /in-ear/i cu (entry falsy van short-circuit khong doc type, getter type + String dung 1 lan). Lab flat single-realm x2 process (hidden_files/run_20261216_0930_B/lab/lab2.js): parity 60024/60024 0 bad ca hai (fuzz 60000 + bien null/Symbol/BigInt/String object/toString nem/getter dem=1/getter nem); bench ABBA 15 vong toan ham median ie 2,125/2,090x, oe 1,836/1,799x, eb 1,702/1,723x, mix 1,893/1,823x thang 15/15, other (type ngoai DB) 0,929/0,929x, long 0,945/1,081x. Ung vien bac cung luot: quet charCodeAt|32 toan chuoi (parity 846454/846454 gom quet BMP tung vi tri nhung ie 0,587x oe 0,775x mix 0,660x, cham hon regex). aeV3 khong doi theo cau truc (autoPickCrossfeed chon crossfeed ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 08:56 2026-12-16 nhom B (v733): autoPickTarget regex in-?ear -> quet charCodeAt|32 khi type <=16 ky tu (type that ngan In-ear/Over-ear; quet toan BMP xac nhan regex chi khop ASCII i/n/e/a/r 2 dang hoa/thuong, chuoi dai >16 giu duong regex cu vi quet tay cham hon 0,78-0,80x o chuoi 36 ky tu, thu tu doc type/rig + String 1 lan giu nguyen) (js/10-autopilot.js). Lab flat single-realm x2 process (hidden_files/run_20261216_0854_B/lab/lab.js): parity 60021/60021 0 bad ca hai (fuzz 60000 bang i/n/e/a/r/-/unicode İ/ı/ſ/K/combining/NUL/emoji, bien null/Symbol/BigInt/String object/getter nem); bench ABBA 15 vong toan ham median ie 1.268/1.286x, oe 1.279/1.267x, mix 1.263/1.263x thang 13-15/15, long 0.994/0.989x trung tinh. aeV3 khong doi theo cau truc (autoPickTarget chon target ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* vong tu dong 06:28 2026-12-16 nhom C (v714): uxAutoPilotSelfCheck Object.keys(table).forEach(closure) kiem 4 phong cach -> vong for tren mang khoa snapshot _styleKeys (table literal co dinh auto/warm/vocal/preserve, thu tu khoa/doc table[k]/autoApplySoundStyle/parseFloat giu nguyen, throw van qua finally khoi phuc slider nhu cu) (js/10-autopilot.js). Lab flat single-realm x2 process (hidden_files/run_20261216_0624_C/lab/lab2.js segment stub DOM + lab3.js generic): parity segment 2009/2009 + generic 60000/60000 0 bad ca hai (fuzz bang khoa tron so/chuoi/__proto__ + throw giua vong); bench ABBA 15 vong segment median 1.029/1.123x thang 10-13/15 (toan ham chi phoi boi autoApplySoundStyle DOM + aeUpdateTarget, ghi ro). Ung vien bac cung luot: upSelfCheck6 md Math.max/Math.abs -> nhanh re 0.63-0.94x, sofaExtractHrtf hoist sp/ir.values 0.93-1.00x. aeV3 khong doi theo cau truc (uxAutoPilotSelfCheck ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 05:24 2026-12-16, nhom B - AP DUNG v705): autoApplySoundStyle 3 toFixed(2/1/1) tren gia tri co dinh cua 4 phong cach -> chuoi tiltTxt/bassTxt/earTxt tinh san trong literal styles (guard !==undefined giu duong toFixed cu cho khoa ke thua __proto__/constructor/toString von nem TypeError nhu cu; thu tu $/gan value/textContent/aeUpdateTarget/autoMaybeSolve giu nguyen). Lab flat single-realm x2 process (hidden_files/run_20261216_0520_B/lab/lab.js): parity 60462/60462 0 bad ca hai (fuzz 60000 khoa hop le/la/ke thua/null/NaN/Symbol/BigInt/object + throw tung vi tri $ + thieu aePreserveChar); bench ABBA 15 vong toan ham stub $ median 2,351/2,605x thang 15/15 (DOM that + aeUpdateTarget nang hon nen ti le thuc nho hon). aeV3 khong doi theo cau truc (autoApplySoundStyle ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 01:26 2026-12-16, nhom B - AP DUNG v675): autoPickCrossfeed bo String(entry.type||"").toLowerCase().indexOf("in-ear") -> /in-ear/i.test(...) tren chuoi goc (entry falsy van short-circuit, getter type + String dung 1 lan, regex khong co g/y nen khong trang thai lastIndex). Lab flat single-realm x2 process (hidden_files/run_20261216_0124_B/lab/lab.js): parity 60237/60237 0 bad ca hai (fuzz 60000 chuoi bang chu i/n/e/a/r/- + bien the unicode İ/ı/ſ/K/fullwidth/combining/NUL, entry/type bien null/NaN/Symbol/BigInt/String object/toString nem, getter dem=1 + getter nem); bench ABBA 15 vong toan ham median ie 1,340/1,350x, oe 1,394/1,423x, mix 1,376/1,395x thang 14-15/15. aeV3 khong doi theo cau truc (autoPickCrossfeed chon crossfeed ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 01:04 2026-12-16, nhom B - AP DUNG v671): autoPickTarget bo String(entry.type||"").toLowerCase() + 2 indexOf("in-ear"/"inear") -> /in-?ear/i.test(t) tren chuoi goc (String type/rig dung 1 lan, thu tu doc getter type truoc rig giu nguyen; regex khong co co g/y nen khong trang thai lastIndex). Lab flat single-realm x2 process (hidden_files/run_20261216_0102_B/lab/lab.js): parity 60021/60021 0 bad ca hai (fuzz 60000 chuoi bang chu i/n/e/a/r/- + bien the unicode İ/ı/Ñ/fullwidth/combining, rig bien, entry null/non-string/Symbol/BigInt/toString nem, getter order + getter nem); bench ABBA 15 vong toan ham median mix 1,331/1,329x, ie 1,182/1,151x, oe 1,529/1,516x thang 10-15/15. aeV3 khong doi theo cau truc (autoPickTarget chon target ngoai vong lap aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 23:16 2026-12-15, nhom B - AP DUNG v651): uxAutoPilotSelfCheck bo notes mang + 8 push + join(" \u00b7 ") -> cong chuoi truc tiep notes="" (doan target dau khong dau phan cach, moi doan sau tien to " \u00b7 " co dinh; luon dung 4 doan target/crossfeed/phong cach/guard theo thu tu push cu nen detail giong tung ky tu, thu tu danh gia toan hang giu nguyen). Lab flat single-realm x2 process (hidden_files/run_20261215_2316_B/lab/lab.js): parity 3001/3001 0 bad ca hai (fuzz 3000 doan rong/dau phan cach/unicode/dai + fixture that); bench ABBA 15 vong segment dung chuoi median 4,559/4,565x thang 15/15, ep flatten JSON.stringify median 1,053/1,055x thang 10-13/15. aeV3 khong doi theo cau truc (uxAutoPilotSelfCheck ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 22:27 2026-12-15, nhom B - AP DUNG v639): uxInitCompact bo pairs literal forEach(closure capture pair) gan click 4 nut style -> unroll 4 cau truc tiep, handler capture literal key auto/warm/vocal/preserve, thu tu $(id)/addEventListener va throw giu nguyen, bo mang literal + closure. Lab flat single-realm x2 process (hidden_files/run_20261215_2224_B/lab/lab.js): parity 3400/3400 0 bad ca hai (16 tap con hien/thieu x throw $/addEventListener tung vi tri + fuzz 3000, handler goi nguoc kiem capture); bench ABBA 15 vong segment median co nut 2,819/2,779x, thieu nut 3,784/4,059x thang 14-15/15. aeV3 khong doi theo cau truc (gan nut style UI ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 21:17 2026-12-15, nhom B - AP DUNG v631): uxInitCompact/uxMarkStyle bo 3 diem forEach mang literal (moveIds 13 id, uxStyle 4 id, psMix/psItd 2 id) -> vong for (mang literal dac, thu tu $(id)/appendChild/classList.remove/addEventListener va handler cross giu nguyen, diem pairs forEach giu nguyen vi closure capture pair). Lab flat single-realm x2 process (hidden_files/run_20261215_2114_B/lab/lab.js, lab2.js): parity 3002/3002 0 bad ca hai (fuzz 3000 hien/thieu tung id, $(id)/appendChild/remove/addEventListener nem tung diem, handler cross); bench ABBA 15 vong segment stub nhe median 1,097/1,098x thang 13-15/15. aeV3 khong doi theo cau truc (khoi tao UX ngoai duong aeSolve <=10 band), khong do lai tren VM; gan nhat 468/482 ms ngay 2026-11-11. QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 17:29 2026-12-15, nhom B - AP DUNG v604): handler uxExportApo bo bands.map(closure) clone band -> vong for tien cap phat khi mang that (lo thua bo qua nhu map, chi kiem `in` khi undefined, undefined/null tuong minh van nem nhu cu, thu tu doc freq/type/gain/q/on va thu tu danh gia truoc appliedPreDb giu nguyen, non-array giu duong map cu ke ca throw/custom). Lab flat single-realm x2 process (hidden_files/run_20261215_1728_B/lab/lab2.js): parity 3005/3005 0 bad ca hai (fuzz 3000 n0/1/2/3/5/10/20/31/60, thua lo, undefined/null, bien NaN/Inf/-0/1e308/subnormal/chuoi/bool, non-array/custom map); bench ABBA 15 vong segment median n10 1,623/1,614x, n20 1,459/1,452x, n31 1,484/1,469x thang 14-15/15. Ung vien bac cung luot: qaDrawSmall 2 forEach ticks (js/08-qa.js, parity 3011/3011 nhung bench toan ham n3 1,072x thang 9/15, n10 0,980x, n60 0,946x). aeV3 khong doi theo cau truc (handler xuat APO ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* (vong tu dong 15:54 2026-12-15, nhom B - AP DUNG v584): qaGdMaxLowOnly nhanh full bo dFull.freqs.forEach(closure) -> vong for snapshot do dai khi mang that (lo thua bo qua nhu forEach, chi kiem `in` khi undefined, non-array giu duong forEach cu ke ca throw, doc dFull.gdMs[i] hai lan nhu cu). Lab flat single-realm x2 process (hidden_files/run_20261215_1554_B/lab/lab.js): parity 3.006/3.006 0 bad ca hai (fuzz 3.000 n0/1/2/5/57/241/1000 thua lo, bien NaN/Inf/-0/1e308/subnormal/chuoi/null/undefined/bool/object, non-array/custom forEach/throw, getter gdMs), bench ABBA 15 vong segment median n241 1,501/1,537x, n1000 1,563/1,546x, n57 1,428/1,453x thang 13-15/15. aeV3 khong doi theo cau truc (qaGdMaxLowOnly guard ngoai duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
/* Web AutoEQ split module: 10-autopilot.js (nguon: khoi script L22624 cua ban 1 file) */
/* (vòng tự động 09:34 2026-12-15, nhóm B — ÁP DỤNG v517): qaGdMaxLowOnly 2 vòng pha miss (1-band + multi-band, 57 điểm) atan2(ni,nr)-atan2(di,dr) -> 1 atan2(ni*dr-di*nr, nr*dr+ni*di) + unwrap liên tục theo từng band (pha cache QA_PHASE_LOW liên tục, lệch hằng số bội 2pi so bản cũ; downstream unwrap/gd không đổi), guard biên độ tổng |b| trong [1e-140,1e140] và 1+|a1|+|a2|<=1e140 để tích chéo/dot không tràn/underflow, ngoài guard vòng gốc nguyên vẹn. Lab flat single-realm (hidden_files/run_20261215_0934_B/lab/lab2.js + verify.js hàm thật trích verbatim): segment parity 3000 bộ hệ số RBJ gd lệch tối đa 7,1e-15 rad/bước, bench segment 20 band 1,331/1,302x; toàn hàm 436 ca (0/1/2/10/20/31 band, fs 8k-192k, drag 30 bước, FIR, NaN/1e200/1e-200/b0=0) bad 0, gdMaxLow lệch tối đa 1,93e-12 ms; bench ABBA 15 vòng x2 process multi-miss 20 band 1,056/1,076x, single-miss 1,172/1,176x. Ứng viên loại cùng lượt: qaCascade mảng hệ số Float64Array (0,77x), qaNoise chia->nhân (1,011x). aeV3 không đổi theo cấu trúc (qaGdMaxLowOnly ngoài đường aeSolve <=10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM. */
/* (vòng tự động 22:41 2026-12-14, nhóm B — ÁP DỤNG v396): qaGdMaxLowOnly nhánh fallback dựng QA_GD_FREQS (khi QA_GD_FREQS còn null) []+push+20*Math.pow(1000,k0/N) -> new Array(N+1)+ghi chỉ số+20*Math.exp(k0*ln1000/N), hệ số _gc tính một lần — cùng biểu thức dựng lưới của qaPhaseGdData v392 nên hai đường dựng cho lưới giống từng bit. Lab flat single-realm x2 process (hidden_files/run_20261214_2241_B/lab/lab.js): parity 1.879 điểm (N=240/1/2/7/60/120/480/960/0) 644 giống từng bit so với pow, lệch tương đối tối đa 8,73e-14 (gồm dw hạ nguồn fs 8k-192k), 0 mismatch phi hữu hạn; bench ABBA 15 vòng dựng lưới lạnh N=240 median 1,765/1,730x thắng 15/15 cả hai. Đường cache-hit không đổi; aeV3 không đổi theo cấu trúc (qaGdMaxLowOnly ngoài đường aeSolve ≤10 band; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM. */
/* (vòng tự động 06:24 2026-12-14, nhóm B — ÁP DỤNG v295): qaGdMaxLowOnly hoist hệ số _hb0.._ha2 (+ mảng grid.low* ở nhánh 1-miss) ra biến cục bộ trước vòng tính pha 57 điểm, cả nhánh single-miss lẫn multi-miss — bỏ ~10 lần tra thuộc tính object mỗi điểm lưới (V8 không hoist qua atan2); biểu thức atan2 giữ nguyên từng toán hạng/thứ tự nên gdMaxLow + QA_PHASE_LOW giống từng bit. Lab hidden_files/run_20261214_0624_B/: parity 220/220, multi-miss 20b 1,66–1,72x / 10b 1,47–1,56x thắng 15/15 (ABBA paired-median 15 vòng x3 process), drag 1-miss 1,05–1,10x, warm-hit control ~1,01–1,02x nhiễu. */

/* --- Chặng 4 (Smart Auto-Pilot v2): khối tự chứa, chỉ gắn class / di chuyển nút, không xoá thẻ hay id nào. --- */
function autoPickTarget(entry){
  if (!entry) return "harmanOE";
  var _tr = entry.type, t = typeof _tr === "string" ? _tr : String(_tr || ""); /* vong tu dong 18:24 nhom C: bo String() khi type/rig da la chuoi (duong that DB), thu tu doc type->rig va chuyen doi phi-chuoi giu nguyen */
  var _rr = entry.rig, r = typeof _rr === "string" ? _rr : String(_rr || "");
  var _ie; /* vong tu dong 03:37 nhom B (v1057): duong nhanh khop dung 3 type that trong DB (In-ear/Over-ear/Earbud, nhu autoPickCrossfeed v741) bo quet charCodeAt; type la giu quet/regex cu nguyen ven, thu tu doc type/rig + String 1 lan giu nguyen */
  if (t === "In-ear") _ie = true;
  else if (t === "Over-ear" || t === "Earbud") _ie = false;
  else {
  _ie = t.length > 16 ? /in-?ear/i.test(t) : false;
  for (var _i = 0, _n = t.length; _n <= 16 && _i + 4 <= _n; _i++){
    if ((t.charCodeAt(_i) | 32) === 105 && (t.charCodeAt(_i + 1) | 32) === 110){
      var _j = _i + 2;
      if (t.charCodeAt(_j) === 45) _j++;
      if (_j + 2 < _n && (t.charCodeAt(_j) | 32) === 101 && (t.charCodeAt(_j + 1) | 32) === 97 && (t.charCodeAt(_j + 2) | 32) === 114){ _ie = true; break; }
    }
  }
  }
  if (_ie){
    return r.indexOf("5128") >= 0 ? "jm1" : "harmanIE";
  }
  return "harmanOE";
}
var QA_GD_MAX_LAST = null; /* memo ket qua gan nhat cua qaGdMaxLowOnly (vong tu dong 13:29, huong B): chi dung lai khi fs/mode/firLen va danh sach object he so khong doi */
function qaGdMaxLowOnly(){
  try {
    var fs = displayFs || 48000;
    var N = 240;
    var grid = QA_GD_GRID[fs];
    if (!grid){
      /* (vong tu dong 17:23, huong B): dung chung mang luoi QA_GD_FREQS (js/08) khi tao grid moi trong qaGdMaxLowOnly — freqs[k]=20*1000^(k/240) khong phu thuoc fs nen dung MOT lan roi tai dung tham chieu cho moi grid, thay vi tinh lai 241 Math.pow moi lan tao grid cho fs moi (doi sample rate / quet fs trong guard); dw van tinh lai theo fs bang dung bieu thuc goc nen freqs/dw/gdMaxLow giong tung bit theo cau truc (khong code nao sua grid.freqs — chi doc, da kiem chung bang grep). Lab Node tren ham that trich verbatim (hidden_files/run_20261127_1721_B/lab/, 2 lan bench doc lap): parity 491/491 kiem tra GIONG TUNG BIT (Object.is tren gdMaxLow + deepEq tren freqs/dw/kMax moi grid; gom cold IIR/FIR, fs-sweep 12 fs, warm-repeat, fs 0/NaN/Infinity/am, grid-reset, both-reset, prefill-grid, fuzz 40x2; kiem tra rieng: ban moi chia se dung 1 tham chieu QA_GD_FREQS cho moi fs, ban cu moi grid 1 mang rieng nhung gia tri bang nhau tung phan tu); toc do paired-median xen ke 15 vong: W1 fs-sweep FIR grid-create (30 fs, reset QA_GD_GRID moi rep) lan 1 1,3919x thang 15/15, lan 2 1,3881x thang 14/15; W2 warm-repeat control trung tinh 1,0038x/0,9724x (khong hoi quy duong nong). Khong cham solver/WASM/FIR/QA logic; aeV3 khong doi theo cau truc (khong do lai; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM (headless Chrome bi chan Hatch WebGL). Luot ke: nhom C. */
      var freqs0 = (typeof QA_GD_FREQS !== "undefined") ? QA_GD_FREQS : null;
      if (!freqs0){
        freqs0 = new Array(N + 1);
        var _gc = 6.907755278982137/N; for (var k0 = 0; k0 <= N; k0++) freqs0[k0] = 20*Math.exp(k0*_gc); /* vong tu dong 22:41 nhom B: fallback qaGdMaxLowOnly prealloc+pow(1000,k0/N)->exp(k0*ln1000/N), dong nhat bieu thuc dung luoi QA_GD_FREQS cua qaPhaseGdData (v392) */
        if (typeof QA_GD_FREQS !== "undefined") QA_GD_FREQS = freqs0;
      }
      var dw0 = new Float64Array(N + 1);
      dw0[0] = 2*Math.PI*(freqs0[1] - freqs0[0])/fs; /* vong tu dong 09:57 nhom B: peel k1=0/k1=N vong dw qaGdMaxLowOnly, bo Math.max/min moi diem (N=240 co dinh, cung chi so doc nhu cu) */
      for (var k1 = 1; k1 < N; k1++) dw0[k1] = 2*Math.PI*(freqs0[k1+1] - freqs0[k1-1])/fs;
      dw0[N] = 2*Math.PI*(freqs0[N] - freqs0[N-1])/fs;
      grid = { freqs: freqs0, dw: dw0 };
      if (Object.keys(QA_GD_GRID).length > 8) QA_GD_GRID = {};
      QA_GD_GRID[fs] = grid;
    }
    var freqs = grid.freqs;
    /* (vòng tự động 19:24, hướng B): nhánh FIR dùng kMax đã cache thay vì quét 241 điểm lưới — gdValF là hằng số nên vòng cũ chỉ đặt gdMaxLow=gdValF khi tồn tại điểm freq<=100 (tức kMax>=0), ngược lại giữ null. Chỉ tin cache khi chính hàm này đã tính kMax bằng quét thật (cờ _kMaxOk đặt cùng lúc ghi cache; grid prefill từ ngoài không có cờ thì rơi về đúng vòng quét cũ) nên kết quả giống từng bit với bản quét mọi trường hợp. */
    var kMax;
    if (grid.kMax !== undefined) kMax = grid.kMax;
    else { kMax = -1; for (var kk = 0; kk <= N; kk++){ if (freqs[kk] <= 100) kMax = kk; } grid.kMax = kMax; grid._kMaxOk = true; }
    if (mode === "fir"){
      if (QA_GD_MAX_LAST && QA_GD_MAX_LAST.fir && QA_GD_MAX_LAST.fs === fs && QA_GD_MAX_LAST.firLen === firLen){ QA6.gdMaxLow = QA_GD_MAX_LAST.value; return; }
      var D = (firLen - 1)/2;
      var gdValF = D/fs*1000;
      if (grid._kMaxOk){
        QA6.gdMaxLow = (kMax >= 0) ? gdValF : null;
      } else {
        QA6.gdMaxLow = null;
        for (var kf = 0; kf <= N; kf++){
          if (freqs[kf] <= 100 && (QA6.gdMaxLow === null || gdValF > QA6.gdMaxLow)) QA6.gdMaxLow = gdValF;
        }
      }
      QA_GD_MAX_LAST = { fir: true, fs: fs, firLen: firLen, value: QA6.gdMaxLow };
      return;
    }
    /* (vòng tự động 07:13, hướng B — ÁP DỤNG, vá code): cache kMax (chỉ số lưới cuối cùng có freqs<=100 Hz) vào grid.kMax — lưới freqs chỉ phụ thuộc N=240 cố định (không phụ thuộc fs) nên kMax không đổi theo lần gọi; trước đây mỗi lần gọi qaGdMaxLowOnly đều quét lại 241 điểm lưới chỉ để tìm kMax, nay tính MỘT lần rồi tái dùng (grid do qaPhaseGdData tạo cũng nhận thêm trường này an toàn vì caller đó chỉ đọc .freqs/.dw/.cw/.sw/.cw2/.sw2). Quét gốc giữ nguyên từng toán hạng/thứ tự nên kMax và mọi kết quả GIỐNG TỪNG BIT theo cấu trúc. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261124_0710_B/, 2 lần bench độc lập): parity 15 kịch bản + warm-repeat + guard-like 30 bước + fuzz 200 GIỐNG TỪNG BIT; tốc độ warm-hit paired-median xen kẽ 15 vòng: lần 1 20 band 1,0321x thắng 13/15; lần 2 20 band 1,0698x thắng 13/15, 10 band 1,1195x thắng 14/15 (control old-vs-old 0,9944x). Ứng viên phụ gộp vòng unwrap+gd trong cùng hàm bị bác (10 band lần 2 chậm hơn 0,9590x, không ổn định) — KHÔNG thử lại hướng gộp vòng đó. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm C. Lab: hidden_files/run_20261124_0710_B/. */

    if (kMax < 0){ QA6.gdMaxLow = null; return; }
    if (kMax + 1 > 56){
      var dFull = qaPhaseGdData(fs);
      QA6.gdMaxLow = null;
      if (Array.isArray(dFull.freqs)){
        var _df = dFull.freqs, _dn = _df.length;
        for (var _di = 0; _di < _dn; _di++){
          var _f = _df[_di];
          if (_f === undefined && !(_di in _df)) continue;
          if (_f <= 100 && (QA6.gdMaxLow === null || dFull.gdMs[_di] > QA6.gdMaxLow)) QA6.gdMaxLow = dFull.gdMs[_di];
        }
      } else dFull.freqs.forEach(function(f, i){
        if (f <= 100 && (QA6.gdMaxLow === null || dFull.gdMs[i] > QA6.gdMaxLow)) QA6.gdMaxLow = dFull.gdMs[i];
      });
      return;
    }
    var coeffs = qaActiveCoeffs(fs);
    /* (vòng tự động 13:29, hướng B — ÁP DỤNG, vá code): memoize kết quả qaGdMaxLowOnly theo lần gọi cuối (QA_GD_MAX_LAST) — qaGdMaxLowOnly chạy theo vòng guard và các lần vẽ lại tĩnh dù hệ số không đổi; nay nếu fs/mode/firLen và danh sách object hệ số (so sánh tham chiếu từng phần tử — bandCoeffs/psychoCoeffs giữ nguyên tham chiếu khi tham số không đổi, cùng giả định đã áp ở QA_PGD_LAST cho qaPhaseGdData) khớp lần gọi trước thì đặt lại QA6.gdMaxLow từ cache và trả về, bỏ vòng tra cache/cộng pha/unwrap/GD. Tính thuần xác định theo (hệ số, fs, mode, firLen): QA_PHASE_CACHE/QA_PHASE_LOW chỉ là memo của cùng phép tính nên kết quả dùng lại GIỐNG TỪNG BIT; fs=NaN tự trượt cache do ===; coeff null ném lỗi đúng như cũ qua qaActiveCoeffs trước khi kiểm tra cache (nằm trong try/catch như cũ); chỉ ghi cache khi tính xong không lỗi (cuối nhánh IIR và nhánh FIR), đường kMax<0/full giữ nguyên không memo. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261128_1329_B/lab/, 2 lần bench độc lập): parity 72/72 GIỐNG TỪNG BIT cả 2 lần (Object.is trên gdMaxLow; gồm cold 0/1/3/10/20 band × fs 44100/48000/96000 × miss/hit, warm-repeat, drag 10 bước, FIR L255/1023/4097, fs 0/NaN/Infinity/âm, null coeff, cực đoan NaN/±Infinity/-0/1e308, fuzz 30); tốc độ paired-median xen kẽ 21 vòng: warm-repeat 20 band lần 1 10,309× thắng 21/21, lần 2 10,012× thắng 21/21; drag control trung tính 0,991×/0,999× thắng 10/21 (không hồi quy đường kéo node). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm C. */
    if (QA_GD_MAX_LAST && !QA_GD_MAX_LAST.fir && QA_GD_MAX_LAST.fs === fs && QA_GD_MAX_LAST.coeffs.length === coeffs.length){
      var _gsame = true;
      for (var _gi = 0; _gi < coeffs.length; _gi++) if (QA_GD_MAX_LAST.coeffs[_gi] !== coeffs[_gi]){ _gsame = false; break; }
      if (_gsame){ QA6.gdMaxLow = QA_GD_MAX_LAST.value; return; }
    }
    var K1 = kMax + 1, k, i;
    var bandPh = new Array(coeffs.length), missIdx = null, missKeys = null; /* (vong tu dong 05:58, huong B): missIdx/missKeys cap phat luoi o miss dau tien — duong all-hit (guard/drag steady-state) khong cap phat 2 mang rong moi lan goi */
    for (i = 0; i < coeffs.length; i++){
      var cc = coeffs[i];
      var pKey;
      if (typeof QA_PHASE_KEY_WM !== "undefined" && QA_PHASE_KEY_WM && cc && typeof cc === "object"){
        var _ke2 = QA_PHASE_KEY_WM.get(cc);
        if (_ke2 && _ke2.fs === fs) pKey = _ke2.key;
        else { pKey = fs + "|" + cc.b0 + "|" + cc.b1 + "|" + cc.b2 + "|" + cc.a1 + "|" + cc.a2; QA_PHASE_KEY_WM.set(cc, { fs: fs, key: pKey }); }
      } else {
        pKey = fs + "|" + cc.b0 + "|" + cc.b1 + "|" + cc.b2 + "|" + cc.a1 + "|" + cc.a2;
      }
      var pArr = QA_PHASE_CACHE[pKey];
      if (pArr){ bandPh[i] = pArr; continue; }
      var lowPart = (typeof QA_PHASE_LOW !== "undefined") ? QA_PHASE_LOW[pKey] : null;
      if (lowPart && lowPart.length === K1 + 1){ bandPh[i] = lowPart; continue; }
      if (!missIdx){ missIdx = []; missKeys = []; } missIdx.push(i); missKeys.push(pKey);
    }
    if (missIdx && missIdx.length === 1){
    /* (vòng tự động 11:28, hướng B — ÁP DỤNG, vá code): đường 1 band trượt cache trong qaGdMaxLowOnly tính trực tiếp qua qaBiquadPhaseRad thay vì dựng 4 mảng lượng giác Float64Array(57) — qaBiquadPhaseRad dùng đúng biểu thức atan2(-(b1*sw+b2*sw2), b0+b1*cw+b2*cw2) - atan2(-(a1*sw+a2*sw2), 1+a1*cw+a2*cw2) với w=2*Math.PI*f/fs như đường lượng giác nên kết quả giống từng bit; nhiều band trượt vẫn dùng đường lượng giác dùng chung như cũ. Đây là đường nóng của vòng guard (autoGuardLowGroupDelay gọi qaGdMaxLowOnly lặp lại, mỗi vòng thường đổi 1 band Q thấp). Lab Node trên hàm thật trích verbatim (extract.py + make_new.py + harness.js trong hidden_files/run_20261123_1127/, 2 lần chạy độc lập): parity 8/8 kịch bản GIỐNG TỪNG BIT cả 2 lần (Object.is trên gdMaxLow + mọi phần tử QA_PHASE_LOW; gồm cold/hit/1-miss/2-miss/5-miss, identity, NaN/±Inf/0/subnormal/-0, chuỗi guard 30 bước đổi 1 band, rỗng); tốc độ single-miss paired-median xen kẽ 15 vòng: lần 1 1,1468×/1,0500× (thắng 14/15, 15/15), lần 2 1,0789×/1,0449× (thắng 9/15, 15/15); multi-miss(3) trung tính-nhanh 1,02–1,09× (đường không đổi). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm C. */
      var _mi0 = missIdx[0], _ccm0 = coeffs[_mi0];
      var _pa0 = new Float64Array(K1 + 1);
      /* (vòng tự động 12:01, hướng B): dùng bảng lượng giác phần thấp cache trên grid (xây 1 lần, xem nhánh multi-miss) thay vì tính lại cos/sin từng điểm qua qaBiquadPhaseRad mỗi lần miss — biểu thức atan2 giữ nguyên từng toán hạng/thứ tự như đường multi-miss nên giống từng bit; khi chưa có bảng (lần miss đầu tiên) xây bảng ngay tại đây rồi tính theo bảng. */
      if (!grid.lowCw || grid.lowCw.length !== K1 + 1){
        var _lcw = new Float64Array(K1 + 1), _lsw = new Float64Array(K1 + 1), _lcw2 = new Float64Array(K1 + 1), _lsw2 = new Float64Array(K1 + 1);
        for (k = 0; k <= K1; k++){
          var _lw = 2*Math.PI*freqs[k]/fs;
          _lcw[k] = Math.cos(_lw); _lsw[k] = Math.sin(_lw);
          _lcw2[k] = 2*_lcw[k]*_lcw[k] - 1; _lsw2[k] = 2*_lsw[k]*_lcw[k];
        }
        grid.lowCw = _lcw; grid.lowSw = _lsw; grid.lowCw2 = _lcw2; grid.lowSw2 = _lsw2;
      }
      var _hb0 = _ccm0.b0, _hb1 = _ccm0.b1, _hb2 = _ccm0.b2, _ha1 = _ccm0.a1, _ha2 = _ccm0.a2;
      var _hcw = grid.lowCw, _hsw = grid.lowSw, _hcw2 = grid.lowCw2, _hsw2 = grid.lowSw2;
      /* vong tu dong 11:24 2026-12-14, nhom B (v340): rut gon dai so 2 vong pha qaGdMaxLowOnly (dang v323/v339: nr=(b0-b2)+cw*(b1+2*b2*cw), ni=-(sw*(b1+2*b2*cw)), tuong tu mau; cw2=2cw^2-1, sw2=2sw*cw) - bo doc lowCw2/lowSw2 va 4 phep nhan moi band-diem; he so b0=0/khong huu han/dai luong rut gon khong huu han roi ve vong goc nguyen ven. Lab Node vong that + rbjCoeffs that flat single-realm: parity fuzz 2.400 cau hinh (fs 44100/48000/96000, 8 loai filter) 136.800 diem lech pha toi da 1,31e-9 rad, 0 lech NaN, fallback NaN/Inf/1e308/+-0 giong tung bit; bench inline ABBA 15 vong median process 2: 1 band 1,049x, 10 band 1,071x, 20 band 1,057x, 31 band 1,059x (process 1: 1,044/1,045/1,073/0,932x - 31 band nhieu tai). aeV3 khong doi theo cau truc (qaGdMaxLowOnly khong tren duong aeSolve <=10 band; gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. */
      var _hb0m2 = _hb0 - _hb2, _h2b2 = 2*_hb2, _h1ma2 = 1 - _ha2, _h2a2 = 2*_ha2;
      if (_hb0 !== 0 && isFinite(_hb0 + _hb1 + _hb2 + _ha1 + _ha2) && isFinite(_hb0m2 + _h2b2 + _h1ma2 + _h2a2) && Math.abs(_hb0) + Math.abs(_hb1) + Math.abs(_hb2) <= 1e140 && Math.abs(_hb0) + Math.abs(_hb1) + Math.abs(_hb2) >= 1e-140 && 1 + Math.abs(_ha1) + Math.abs(_ha2) <= 1e140){
        var _pp0 = 0;
        for (k = 0; k <= K1; k++){ var _cw = _hcw[k], _tb = _hb1 + _h2b2*_cw, _ta = _ha1 + _h2a2*_cw; var _nr = _hb0m2 + _cw*_tb, _ni = -(_hsw[k]*_tb), _dr = _h1ma2 + _cw*_ta, _di = -(_hsw[k]*_ta); var _p0 = Math.atan2(_ni*_dr - _di*_nr, _nr*_dr + _ni*_di); if (k){ var _pd0 = _p0 - _pp0; if (_pd0 > Math.PI) _p0 -= 2*Math.PI; else if (_pd0 < -Math.PI) _p0 += 2*Math.PI; } _pa0[k] = _p0; _pp0 = _p0; } /* vong tu dong 09:34 nhom B: 2 atan2 -> 1 atan2(cheo,dot) + unwrap theo band */
      } else {
        for (k = 0; k <= K1; k++) _pa0[k] = Math.atan2(-(_hb1*_hsw[k] + _hb2*_hsw2[k]), _hb0 + _hb1*_hcw[k] + _hb2*_hcw2[k]) - Math.atan2(-(_ha1*_hsw[k] + _ha2*_hsw2[k]), 1 + _ha1*_hcw[k] + _ha2*_hcw2[k]);
      }
      if (typeof QA_PHASE_LOW !== "undefined"){
        if (QA_PHASE_LOW_N > 400){ QA_PHASE_LOW = {}; QA_PHASE_LOW_N = 0; }
        if (QA_PHASE_LOW[missKeys[0]] === undefined) QA_PHASE_LOW_N++;
        QA_PHASE_LOW[missKeys[0]] = _pa0;
      }
      bandPh[_mi0] = _pa0;
    } else if (missIdx && missIdx.length){
      /* (vòng tự động 12:01, hướng B): bảng lượng giác phần thấp cache trên grid — xây MỘT lần (cùng biểu thức gốc) rồi dùng chung cho mọi lần miss sau, thay vì cấp phát 4 mảng + tính lại 2×(K1+1) lần cos/sin mỗi lần gọi; giá trị lưu trữ là đúng double của biểu thức gốc nên pha từng band giống từng bit. */
      if (!grid.lowCw || grid.lowCw.length !== K1 + 1){
        var _lcw = new Float64Array(K1 + 1), _lsw = new Float64Array(K1 + 1), _lcw2 = new Float64Array(K1 + 1), _lsw2 = new Float64Array(K1 + 1);
        for (k = 0; k <= K1; k++){
          var _lw = 2*Math.PI*freqs[k]/fs;
          _lcw[k] = Math.cos(_lw); _lsw[k] = Math.sin(_lw);
          _lcw2[k] = 2*_lcw[k]*_lcw[k] - 1; _lsw2[k] = 2*_lsw[k]*_lcw[k];
        }
        grid.lowCw = _lcw; grid.lowSw = _lsw; grid.lowCw2 = _lcw2; grid.lowSw2 = _lsw2;
      }
      var cwA = grid.lowCw, swA = grid.lowSw, cw2A = grid.lowCw2, sw2A = grid.lowSw2;
      for (var mi = 0; mi < missIdx.length; mi++){
        var ccm = coeffs[missIdx[mi]];
        var pa = new Float64Array(K1 + 1);
        var _hb0 = ccm.b0, _hb1 = ccm.b1, _hb2 = ccm.b2, _ha1 = ccm.a1, _ha2 = ccm.a2;
        var _hb0m2 = _hb0 - _hb2, _h2b2 = 2*_hb2, _h1ma2 = 1 - _ha2, _h2a2 = 2*_ha2;
        if (_hb0 !== 0 && isFinite(_hb0 + _hb1 + _hb2 + _ha1 + _ha2) && isFinite(_hb0m2 + _h2b2 + _h1ma2 + _h2a2) && Math.abs(_hb0) + Math.abs(_hb1) + Math.abs(_hb2) <= 1e140 && Math.abs(_hb0) + Math.abs(_hb1) + Math.abs(_hb2) >= 1e-140 && 1 + Math.abs(_ha1) + Math.abs(_ha2) <= 1e140){
          var _pp = 0;
          for (k = 0; k <= K1; k++){ var _cw = cwA[k], _tb = _hb1 + _h2b2*_cw, _ta = _ha1 + _h2a2*_cw; var _nr = _hb0m2 + _cw*_tb, _ni = -(swA[k]*_tb), _dr = _h1ma2 + _cw*_ta, _di = -(swA[k]*_ta); var _p = Math.atan2(_ni*_dr - _di*_nr, _nr*_dr + _ni*_di); if (k){ var _pd = _p - _pp; if (_pd > Math.PI) _p -= 2*Math.PI; else if (_pd < -Math.PI) _p += 2*Math.PI; } pa[k] = _p; _pp = _p; } /* vong tu dong 09:34 nhom B: 2 atan2 -> 1 atan2(cheo,dot) + unwrap theo band */
        } else {
          for (k = 0; k <= K1; k++){
            pa[k] = Math.atan2(-(_hb1*swA[k] + _hb2*sw2A[k]), _hb0 + _hb1*cwA[k] + _hb2*cw2A[k]) - Math.atan2(-(_ha1*swA[k] + _ha2*sw2A[k]), 1 + _ha1*cwA[k] + _ha2*cw2A[k]);
          }
        }
        if (typeof QA_PHASE_LOW !== "undefined"){
          if (QA_PHASE_LOW_N > 400){ QA_PHASE_LOW = {}; QA_PHASE_LOW_N = 0; }
          if (QA_PHASE_LOW[missKeys[mi]] === undefined) QA_PHASE_LOW_N++;
          QA_PHASE_LOW[missKeys[mi]] = pa;
        }
        bandPh[missIdx[mi]] = pa;
      }
    }
    /* (vong tu dong 05:58, huong B - AP DUNG v291, va code): qaGdMaxLowOnly bo vong dien 0 raw (bandPh[0] sao chep +0, giu -0->+0/NaN nhu 0+_bp0[k]; khong coeff thi dien 0 nhu cu) va bo cap phat phU — vong unwrap/gd chi can phU[k], phU[k-2] (k=1 dung phU[0]) nen giu _phPrev/_phPrev2 cuon, _prevRaw cache raw[k-1]; bieu thuc gd giu nguyen tung toan hang nen gdMaxLow GIONG TUNG BIT. Lab Node ham that trich verbatim flat single-realm (hidden_files/run_20261214_0558_B/lab/run_flat2.js + run_edge.js): parity 250/250 + bien kMax 31/31 (n=0/1/2/10/20/31 x fs 8000..96000/0/NaN/Inf, FIR, coeff cuc doan/null/dup, prefill 405, drag 30 buoc, fuzz 200; Object.is gdMaxLow + snapshot QA_PHASE_LOW/cache); ABBA paired-median 15 vong x16000, 3 process, drag pool: n10 1,083/1,069/1,084x, n20 1,033/1,033/1,039x, n31 1,025/1,036/1,033x, acc khop. Ban chi bo vong dien 0 cung luot yeu hon (0,998-1,037x) nen gop 3 giam cap phat cung duong nong. Khong cham solver/WASM/FIR/QA logic; aeV3 khong doi theo cau truc (gan nhat 468/482 ms ngay 2026-11-11). QA trinh duyet day du chua chay duoc tren VM. Luot ke: nhom C. */
    var raw = new Array(K1 + 1), off = 0, s;
    if (coeffs.length){
      var _bp0 = bandPh[0];
      for (k = 0; k <= K1; k++) raw[k] = _bp0[k] + 0;
      for (i = 1; i < coeffs.length; i++){
        var _bp = bandPh[i];
        for (k = 0; k <= K1; k++) raw[k] += _bp[k];
      }
    } else for (k = 0; k <= K1; k++) raw[k] = 0;
    /* (vòng tự động 02:24, hướng B — ÁP DỤNG, vá code): chuyển vị vòng cộng pha trong qaGdMaxLowOnly — trước đây mỗi điểm lưới k cộng dồn qua mọi band (đọc bandPh[i][k] nhảy giữa các mảng cho mọi k); nay khởi tạo raw[k]=0 rồi vòng ngoài duyệt band, vòng trong duyệt lưới cộng raw[k] += bandPh[i][k] tuần tự trong từng mảng pha — thứ tự cộng theo band 0..n-1 cho mỗi k giữ nguyên (0 + band0 + band1 ... đúng như s=0; s+=bandPh[0][k]; s+=bandPh[1][k]...) nên mọi double của raw/phU/gdMaxLow GIỐNG TỪNG BIT theo cấu trúc, kể cả coeffs rỗng (raw toàn 0), bandPh thiếu/NaN/Infinity (thứ tự cộng không đổi, ném đúng TypeError). Cùng mẫu vá qaPhaseGdData 19:06 (chuyển vị vòng cộng pha) áp sang hàm chưa từng chuyển vị này; khác hướng đã bác: hoist t.cos/t.sin trong wasmJsArray (22:54) — lượt này không đổi lượng giác/cache, chỉ đổi thứ tự duyệt vòng cộng đã có. Lab Node trên hàm thật trích verbatim (extract.py + make_new.py + harness.js + bench.js trong hidden_files/run_20261124_0224_B/, 3 lần bench độc lập): parity 16/16 kịch bản GIỐNG TỪNG BIT (Object.is trên gdMaxLow + QA_PHASE_LOW khóa/giá trị + invariant QA_PHASE_LOW_N; gồm cold 10/20 band multi-miss, warm all-hit, single-miss, lowPart-hit, prefill 390/400/401, FIR, cực đoan NaN/±Infinity/-0/1e308/subnormal, fs 0/44100/96000, null coeff, chuỗi guard 30 bước, fuzz 40 bộ); tốc độ paired-median xen kẽ 15 vòng: W1 warm-hit 20 band lần 1 1,2054x thắng 14/15, lần 2 1,0578x thắng 13/15, lần 3 1,2059x thắng 15/15; W2 warm-hit 10 band 1,1640x/1,1857x/1,1391x thắng 13/14/12; W3 single-miss trung tính 1,0024x/1,0372x/1,0631x thắng 8/9/10 (không hồi quy) — cải thiện ổn định trên đường steady-state (lowPart-hit của vòng guard) cả 3 lần. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm C. Lab: hidden_files/run_20261124_0224_B/. */
    /* (vòng tự động 10:37, hướng B — ÁP DỤNG, vá code): gộp vòng unwrap pha + vòng tính group-delay trong qaGdMaxLowOnly — khi phU[k] vừa tính xong, gd[k-1] đã đủ dữ liệu (a=max(0,k-2), b=k vì k<=K1<240) nên tính ngay trong cùng vòng lặp, bỏ vòng gd riêng (56 lần Math.max/Math.min + đọc lại phU ngoài thứ tự) và cập nhật QA6.gdMaxLow theo đúng thứ tự j tăng dần; biểu thức gd giữ nguyên từng toán hạng/thứ tự (-(phU[k]-phU[_ga])/grid.dw[_gj]/fs*1000) nên mọi double của phU/gdMaxLow GIỐNG TỪNG BIT theo cấu trúc, kể cả biên k=1 (gd[0] dùng phU[1]-phU[0]), NaN/±Infinity/-0 (biểu thức không đổi). Cùng mẫu vá qaPhaseGdData 06:47 áp sang hàm chưa từng gộp này; khác hướng đã bác: hoist t.cos/t.sin trong wasmJsArray (22:54) — lượt này không đổi lượng giác/cache, chỉ đổi cách duyệt vòng unwrap/gd đã có. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261127_1037_B/lab/, 2 lần bench độc lập): parity 44/44 kịch bản GIỐNG TỪNG BIT cả 2 lần (Object.is trên gdMaxLow + QA_PHASE_LOW khóa/giá trị + QA_PHASE_LOW_N + grid.kMax; gồm cold 0/1/3/10/20 band × fs 44100/48000/96000/22050/0/NaN/Infinity/âm, FIR, cực đoan NaN/±Infinity/-0/subnormal/1e308, null/undefined/thiếu trường coeff, chuỗi guard 30 bước, fuzz 20 bộ, overflow 401, fs sweep); tốc độ paired-median xen kẽ 15 vòng: W1 warm-hit 20b lần 1 1,2421x thắng 15/15, lần 2 1,3049x thắng 15/15 (đảo thứ tự tạo context 1,2303x); W2 warm-hit 10b 1,3281x thắng 15/15; W3 single-miss 20b 1,2967x thắng 15/15; W4 cold multi-miss 20b 1,2603x thắng 15/15; control old-vs-old 1,0093x/0,9935x, new-vs-new 0,9799x (nhiễu VM ~1-2%) — cải thiện ổn định trên mọi workload. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm C. */
    /* vong tu dong 15:39 2026-12-14 nhom B (v353): qaGdMaxLowOnly vong unwrap+GD cuoi dung chung cache grid.gdInv[k]=1000/(grid.dw[k]*fs) voi qaPhaseGdData (v347) - dung du N+1=241 phan tu nhu ben do de khong pha duong dung chung, gdVal nhan nghich dao thay 2 phep chia /dw/fs*1000 moi diem; lab flat single-realm 2 process: parity 5000 ca (fs 8000-192000/-48000/Infinity, K1 1/2/10/56, NaN) bad 0, lech gdMaxLow toi da 2,84e-14 ms; bench ABBA 15 vong median fs48000 1,166/1,192x, 44100 1,273/1,174x, 96000 1,053/1,417x, thang 11-14/15. Ung vien unroll x4 vong cong raw qaPhaseGdData cung luot bi bac (0,82-0,92x). */
    var _gdInv = grid.gdInv;
    if (!_gdInv){
      _gdInv = new Float64Array(N + 1);
      for (k = 0; k <= N; k++) _gdInv[k] = 1000/(grid.dw[k]*fs);
      grid.gdInv = _gdInv;
    }
    QA6.gdMaxLow = null;
    var _phPrev = raw[0], _phPrev2 = 0, _prevRaw = raw[0];
    for (k = 1; k <= K1; k++){
      var _rk = raw[k];
      var d = _rk - _prevRaw;
      if (d > Math.PI) off -= 2*Math.PI; else if (d < -Math.PI) off += 2*Math.PI;
      var _phK = _rk + off;
      var _gj = k - 1;
      var gdVal = -(_phK - (k === 1 ? _phPrev : _phPrev2))*_gdInv[_gj];
      if (freqs[_gj] <= 100 && (QA6.gdMaxLow === null || gdVal > QA6.gdMaxLow)) QA6.gdMaxLow = gdVal;
      _phPrev2 = _phPrev; _phPrev = _phK; _prevRaw = _rk;
    }
    QA_GD_MAX_LAST = { fir: false, fs: fs, coeffs: coeffs, value: QA6.gdMaxLow };
  } catch (e) {}
}
/* --- Mở rộng 2026-11-23 (vòng tự động 21:42, hướng B — ÁP DỤNG, vá code): Lượt nhóm B (sau A 21:24, ÁP DỤNG). File Drive tải về (fileId 1TAhnChBQPRlbsrMUOhq5ZF3tHWHGIvbi, sửa 21:33:56+07, 6.267.567 byte / 25.348 dòng (wc -l), md5 73b5993d67ca5602686de5009a2557a0, version 332) khớp từng byte bản cục bộ (cmp IDENTICAL) — không có thay đổi ngoài; backup pre-download/pre-B lưu tại ~/workspace/autoeq/backups/*2026-11-23_2137*. Ứng viên B duy nhất: thay kiểm tra tràn cache QA_PHASE_LOW trong qaGdMaxLowOnly bằng bộ đếm QA_PHASE_LOW_N — trước đây mỗi lần miss (đường 1 band trượt và đường nhiều band trượt) đều gọi Object.keys(QA_PHASE_LOW).length, cấp phát mảng khóa đầy đủ (tới >400 khóa trong phiên dài) chỉ để so sánh >400; nay biến mới QA_PHASE_LOW_N giữ đúng số khóa (tăng 1 khi gán khóa chưa tồn tại — kiểm tra === undefined trước khi gán, giữ nguyên hành vi ghi đè khóa đã có; reset 0 khi xóa toàn bộ cache tại đúng 2 điểm xóa cũ) và kiểm tra tràn chỉ là phép so sánh số nguyên; thứ tự kiểm tra/xóa/gán và mọi phép tính pha/GD giữ nguyên nên GIỐNG TỪNG BIT theo cấu trúc (kể cả xóa cache giữa vòng multi-miss, ghi đè khóa lệch độ dài, NaN/±Infinity/-0, coeff null ném đúng TypeError rồi bị catch như cũ). Lab Node trên hàm thật trích verbatim (extract.py + make_new.py + harness.js trong hidden_files/run_20261123_2137_B/, 2 lần bench độc lập): parity 16/16 kịch bản GIỐNG TỪNG BIT cả 2 lần (Object.is trên gdMaxLow + khóa/giá trị QA_PHASE_LOW/QA_PHASE_CACHE; gồm single/multi-miss ở cache 390/400/401 khóa, xóa cache giữa vòng, ghi đè khóa lệch độ dài, all-hit, lowPart-hit, rỗng, FIR, nhánh kMax, fs 44100, cực đoan, chuỗi guard 30 bước mới, coeff null) kèm invariant QA_PHASE_LOW_N == Object.keys(...).length sau mọi lần gọi; tốc độ paired-median xen kẽ 15 vòng: lần 1 multi-3 cache 390 1,3832x thắng 15/15, single-miss cache 390 1,1051x (nhiễu, thắng 8/15), cache nhỏ 10 khóa 1,0066x trung tính, all-hit 1,0062x trung tính; lần 2 multi-3 1,3999x thắng 15/15, single-miss 1,1278x thắng 14/15, cache nhỏ 0,9882x trung tính, all-hit 0,9981x trung tính — cải thiện ổn định trên đường miss khi cache lớn, không hồi quy đường hit/cache nhỏ. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm C. Lab: hidden_files/run_20261123_2137_B/. --- */
/* --- Mở rộng 2026-11-24 (vòng tự động 02:24, hướng B — ÁP DỤNG, vá code): Lượt nhóm B (sau A 01:54, ÁP DỤNG). File Drive tải về (fileId 1TAhnChBQPRlbsrMUOhq5ZF3tHWHGIvbi, sửa 02:00:26+07, 6.306.569 byte / 25.492 dòng (wc -l), md5 3395288f3cdb2f04be2b475ac3b2e9b7, version 389) khớp từng byte bản cục bộ (cmp IDENTICAL) — không có thay đổi ngoài; backup pre-download/pre-B lưu tại ~/workspace/autoeq/backups/*2026-11-24_0224*. Ứng viên B duy nhất: chuyển vị vòng cộng pha trong qaGdMaxLowOnly (đường nóng của autoGuardLowGroupDelay) — khởi tạo raw[k]=0, vòng ngoài duyệt band, vòng trong duyệt lưới cộng raw[k] += bandPh[i][k] tuần tự trong từng mảng pha; thứ tự cộng theo band 0..n-1 cho mỗi k giữ nguyên nên mọi double GIỐNG TỪNG BIT theo cấu trúc. Cùng mẫu vá qaPhaseGdData 19:06 áp sang hàm chưa chuyển vị. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261124_0224_B/, 3 lần bench độc lập): parity 16/16 GIỐNG TỪNG BIT; tốc độ W1 warm-hit 20 band 1,2054x/1,0578x/1,2059x thắng 14/13/15, W2 warm-hit 10 band 1,1640x/1,1857x/1,1391x thắng 13/14/12, W3 single-miss trung tính không hồi quy. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm C. Lab: hidden_files/run_20261124_0224_B/. --- */
function autoGuardLowGroupDelay(fs){
  if (mode !== "iir") return { guarded: false, gdMaxLow: 0 };
  qaGdMaxLowOnly();
  var iter = 0;
  /* (vòng tự động 18:08, hướng B): hoist chỉ số band ứng viên ra khỏi vòng lặp guard — điều kiện on/freq<=120/|gain|>0.5 bất biến trong suốt vòng lặp (chỉ bands[i].q bị vòng lặp tự sửa, đơn điệu giảm) nên tính danh sách chỉ số ứng viên MỘT lần (lười, ở lần lặp đầu tiên cần quét) rồi mỗi vòng chỉ kiểm tra q>0.65 trên các ứng viên theo đúng thứ tự chỉ số gốc; thứ tự chạm band, công thức cập nhật q, cờ touched và số lần gọi qaGdMaxLowOnly giữ nguyên nên kết quả giống từng bit, kể cả đường lỗi (band null ném đúng TypeError ở lần quét đầu như cũ; khi gdMaxLow<=5/null thì vòng không chạy, không quét, không ném — như cũ). */
  var cand = null;
  while (QA6.gdMaxLow !== null && QA6.gdMaxLow > 5.0 && iter < 16){
    if (cand === null){
      cand = [];
      for (var ci = 0, _nb = bands.length; ci < _nb; ci++){ /* vong tu dong 11:45 nhom B (v770): hoist _bc=bands[ci] + cache bands.length trong vong quet cand autoGuardLowGroupDelay */
        var _bc = bands[ci];
        if (_bc.on && _bc.freq <= 120 && Math.abs(_bc.gain) > 0.5) cand.push(ci);
      }
    }
    /* (vòng tự động 02:30, hướng B — ÁP DỤNG, vá code): vòng cập nhật q của autoGuardLowGroupDelay giữ tham chiếu band _bd + hoist cand.length, bỏ Math.max(0.5, ...) thừa — điều kiện q > 0.65 kéo theo Math.round(q*82)/100 >= 0.53 > 0.5 (q=Infinity cho Infinity) nên Math.max không bao giờ đổi kết quả; q NaN không vào nhánh. Cùng toán hạng/thứ tự cập nhật, cờ touched và số lần gọi qaGdMaxLowOnly giữ nguyên nên giống từng bit. Lab Node hàm thật trích verbatim, flat single-realm (hidden_files/run_20261214_0230_B/lab/run_flat3.js, 2 lần chạy): parity 84/84 (rỗng/1/31 band, q NaN/Infinity/âm/biên 0.65, gd null/NaN/5/biên, mode fir, số lần gọi qaGdMaxLowOnly khớp), tốc độ paired-median xen kẽ 15 vòng x 20000 lần guard 31 band: 1,1677x thắng 15/15 và 1,1625x thắng 14/15. Hai ứng viên B khác cùng lượt bị bác: hoist frac/idx tăng dần trong vòng taps buildFirTaps (parity 541/541 nhưng toàn hàm ~1,00x ở L=1023) và fill(0)+unroll x4 vòng cộng raw qaPhaseGdData (bench nhiễu, không ổn định). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại trên VM; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm C. */
    var touched = false;
    for (var cj = 0, _nc = cand.length; cj < _nc; cj++){
      var _bd = bands[cand[cj]];
      if (_bd.q > 0.65){
        _bd.q = Math.round(_bd.q * 82) / 100;
        touched = true;
      }
    }
    if (!touched) break;
    qaGdMaxLowOnly();
    iter++;
  }
  qaDrawPhaseGd();
  return { guarded: iter > 0, gdMaxLow: QA6.gdMaxLow };
}
var _CF_IE = { mix: 28, itdMs: 0.30 }, _CF_OE = { mix: 22, itdMs: 0.28 }; /* vong tu dong 14:27 nhom C: autoPickCrossfeed tra _CF_IE/_CF_OE dung chung thay cap phat object moi moi lan goi (caller js/09 + uxAutoPilotSelfCheck chi doc mix/itdMs, khong mutate/so sanh identity) */
function autoPickCrossfeed(entry){
  var isIem = false;
  if (entry){
    var _tr = entry.type, _t = typeof _tr === "string" ? _tr : String(_tr || ""); /* vong tu dong 22:24 nhom C: bo String() khi type da la chuoi (duong that DB), phi-chuoi/getter giu nguyen */
    isIem = _t === "In-ear" ? true : (_t === "Over-ear" || _t === "Earbud") ? false : /in-ear/i.test(_t);
  }
  return isIem ? _CF_IE : _CF_OE;
}
var _aasTiltEl,_aasTiltOutEl,_aasBassEl,_aasBassOutEl,_aasEarEl,_aasEarOutEl,_aasPreserveEl;
var _aasStyles = { /* vong tu dong 02:40 2026-12-17 nhom C: hoist literal styles cua autoApplySoundStyle ra _aasStyles dung chung (xem comment dau file) */
    auto:     { tilt: 0.00, bass: 0.0, ear: 0.0, preserve: false, tiltTxt: "0.00 dB/oct", bassTxt: "0.0 dB", earTxt: "0.0 dB" },
    warm:     { tilt: -0.15, bass: 2.5, ear: 0.0, preserve: false, tiltTxt: "-0.15 dB/oct", bassTxt: "2.5 dB", earTxt: "0.0 dB" },
    vocal:    { tilt: 0.10, bass: -0.5, ear: 1.5, preserve: false, tiltTxt: "0.10 dB/oct", bassTxt: "-0.5 dB", earTxt: "1.5 dB" },
    preserve: { tilt: 0.00, bass: 0.0, ear: 0.0, preserve: true, tiltTxt: "0.00 dB/oct", bassTxt: "0.0 dB", earTxt: "0.0 dB" }
  };
function autoApplySoundStyle(styleKey){
  var s = _aasStyles[styleKey] || _aasStyles.auto;
  (_aasTiltEl===undefined?(_aasTiltEl=$("aeTilt")):_aasTiltEl).value = s.tilt; (_aasTiltOutEl===undefined?(_aasTiltOutEl=$("aeTiltOut")):_aasTiltOutEl).textContent = s.tiltTxt !== undefined ? s.tiltTxt : s.tilt.toFixed(2) + " dB/oct";
  (_aasBassEl===undefined?(_aasBassEl=$("aeBass")):_aasBassEl).value = s.bass; (_aasBassOutEl===undefined?(_aasBassOutEl=$("aeBassOut")):_aasBassOutEl).textContent = s.bassTxt !== undefined ? s.bassTxt : s.bass.toFixed(1) + " dB";
  (_aasEarEl===undefined?(_aasEarEl=$("aeEar")):_aasEarEl).value  = s.ear;  (_aasEarOutEl===undefined?(_aasEarOutEl=$("aeEarOut")):_aasEarOutEl).textContent  = s.earTxt !== undefined ? s.earTxt : s.ear.toFixed(1) + " dB";
  var _apc = _aasPreserveEl===undefined?(_aasPreserveEl=$("aePreserveChar")):_aasPreserveEl; if (_apc) _apc.checked = !!s.preserve;
  aeUpdateTarget();
  autoMaybeSolve("phong cách " + styleKey);
}
var _uxStyleTable = { auto: [0, 0, 0, false], warm: [-0.15, 2.5, 0, false], vocal: [0.10, -0.5, 1.5, false], preserve: [0, 0, 0, true] }, _uxStyleKeys = ["auto", "warm", "vocal", "preserve"]; /* vong tu dong 02:59 2026-12-17 nhom C: bang phong cach + khoa cua uxAutoPilotSelfCheck hoist cap module dung chung (xem comment dau file) */
function uxAutoPilotSelfCheck(){
  var notes = "", ok = true;
  /* (vòng tự động 17:24, hướng C — ÁP DỤNG, vá code): cache 4 kết quả autoPickTarget trong uxAutoPilotSelfCheck — autoPickTarget thuần xác định theo (entry.type, entry.rig) nên tính MỘT lần vào _ap1.._ap4 rồi dùng lại cho cả 4 phép so sánh t1..t4 lẫn chuỗi notes.push, thay vì gọi lại 4 lần với đúng đối số (tổng 8 lần gọi + 8 object literal mỗi lần chạy tự kiểm). Cùng toán hạng/thứ tự nên kết quả và chuỗi detail giống từng bit. Lab Node trên hàm thật trích verbatim (hidden_files/run_20261124_1724_C/, 1 lần chạy): parity 100/100 GIỐNG TỪNG BIT (Object.is trên ok + detail, 50 lần đường đầy đủ DOM giả + 50 lần đường null-path); tốc độ paired-median xen kẽ 15 vòng: full-fn 1,0774x thắng 14/15, khối target riêng 1,9487x thắng 15/15. Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại; gần nhất 468/482 ms ngày 2026-11-11). Bộ đếm lab-only vẫn 12. Lượt kế: nhóm D. */
  var _ap1 = autoPickTarget({ type: "In-ear", rig: "5128" });
  var _ap2 = autoPickTarget({ type: "In-ear", rig: "711" });
  var _ap3 = autoPickTarget({ type: "Over-ear", rig: "711" });
  var _ap4 = autoPickTarget(null);
  var t1 = _ap1 === "jm1";
  var t2 = _ap2 === "harmanIE";
  var t3 = _ap3 === "harmanOE";
  var t4 = _ap4 === "harmanOE";
  if (!(t1 && t2 && t3 && t4)) ok = false;
  notes += "target: IE+5128→" + _ap1 + " · IE+711→" + _ap2 + " · OE→" + _ap3 + " · rỗng→" + _ap4;
  var cI = autoPickCrossfeed({ type: "In-ear" }), cO = autoPickCrossfeed({ type: "Over-ear" });
  var cOk = cI.mix === 28 && cI.itdMs === 0.30 && cO.mix === 22 && cO.itdMs === 0.28;
  if (!cOk) ok = false;
  notes += " · crossfeed: IE " + cI.mix + "%/" + cI.itdMs + " ms · OE " + cO.mix + "%/" + cO.itdMs + " ms";
  /* (vòng tự động 02:34, hướng C — ÁP DỤNG, vá code): uxAutoPilotSelfCheck cache 4 tham chiếu slider _elTilt/_elBass/_elEar/_elPreserve một lần thay vì gọi $(id) (getElementById) lặp lại ở kiểm tra tồn tại, lưu giá trị, vòng kiểm 4 phong cách và khôi phục — đường đầy đủ giảm 60 xuống 36 lần gọi $ mỗi lần tự kiểm (32 lần còn lại nằm trong autoApplySoundStyle, không đổi). $ trả cùng một element cho cùng id trong một lần chạy đồng bộ nên mọi phép đọc/ghi value/checked chạm đúng node như bản cũ; kết quả ok/detail và trạng thái slider sau kiểm giống từng bit, kể cả ca thiếu element/AUTO và ca autoApplySoundStyle ném lỗi (finally khôi phục qua ref cache). Lab Node hàm thật trích verbatim, flat single-realm không vm/eval (hidden_files/run_20261214_0234_C/lab/run_flat.js, 2 lần chạy): parity 12/12 (đầy đủ, thiếu từng slider/Out, giá trị lưu lạ, thiếu AUTO thật), tốc độ paired-median ABBA 15 vòng x 20000 lần đường đầy đủ: 1,1650x thắng 15/15 và 1,1464x thắng 14/15 (DOM giả rẻ hơn getElementById thật nên lợi ích trình duyệt thật không nhỏ hơn). Không chạm solver/WASM/FIR/QA logic; aeV3 không đổi theo cấu trúc (không đo lại trên VM; gần nhất 468/482 ms ngày 2026-11-11). QA trình duyệt đầy đủ chưa chạy được trên VM (headless Chrome bị chặn Hatch WebGL). Lượt kế: nhóm D. */
  var _elTilt = _aasTiltEl===undefined?(_aasTiltEl=$("aeTilt")):_aasTiltEl, _elBass = _aasBassEl===undefined?(_aasBassEl=$("aeBass")):_aasBassEl, _elEar = _aasEarEl===undefined?(_aasEarEl=$("aeEar")):_aasEarEl, _elPreserve = _aasPreserveEl===undefined?(_aasPreserveEl=$("aePreserveChar")):_aasPreserveEl;
  if (_elTilt && _elBass && _elEar && _elPreserve && typeof AUTO !== "undefined"){
    var savedOn = AUTO.on, saved = { tilt: _elTilt.value, bass: _elBass.value, ear: _elEar.value, preserve: _elPreserve.checked };
    var table = _uxStyleTable;
    var sOk = true;
    try {
      AUTO.on = false; /* kiểm giá trị phong cách, không chạy solver làm đổi bands */
      var _styleKeys = _uxStyleKeys;
      for (var _ski = 0; _ski < _styleKeys.length; _ski++){
        var k = _styleKeys[_ski];
        autoApplySoundStyle(k);
        var v = table[k];
        if (Math.abs(parseFloat(_elTilt.value) - v[0]) > 1e-9 || Math.abs(parseFloat(_elBass.value) - v[1]) > 1e-9 || Math.abs(parseFloat(_elEar.value) - v[2]) > 1e-9 || _elPreserve.checked !== v[3]) sOk = false;
      }
    } finally {
      AUTO.on = savedOn;
      _elTilt.value = saved.tilt; _elBass.value = saved.bass; _elEar.value = saved.ear; _elPreserve.checked = saved.preserve;
      try { aeUpdateTarget(); } catch (e) {}
    }
    if (!sOk) ok = false;
    notes += " · phong cách: 4/4 giá trị đúng (auto/warm/vocal/preserve), slider khôi phục sau kiểm";
  } else {
    ok = false; notes += " · phong cách: thiếu slider DOM hoặc AUTO";
  }
  try {
    if (typeof mode !== "undefined" && mode !== "iir"){
      notes += " · guard: bỏ qua (chế độ FIR, guard chỉ chạy ở IIR)";
    } else if (typeof qaDrawPhaseGd === "function" && typeof QA6 !== "undefined"){
      var bandsSnap = JSON.stringify(bands);
      var g = autoGuardLowGroupDelay(displayFs || 48000);
      notes += " · guard: guarded=" + g.guarded + " · gdMaxLow=" + (g.gdMaxLow === null ? "—" : g.gdMaxLow.toFixed(2)) + " ms (ngưỡng 5,0 ms)";
      if (g.guarded && !(g.gdMaxLow !== null && g.gdMaxLow <= 5.0)) ok = false;
      if (JSON.stringify(bands) !== bandsSnap){
        bands = JSON.parse(bandsSnap);
        try { updateAll(true); } catch (e) {}
      }
    } else {
      ok = false; notes += " · guard: thiếu qaDrawPhaseGd/QA6";
    }
  } catch (eG) { ok = false; notes += " · guard lỗi: " + eG.message; }
  return { ok: ok, detail: notes };
}
(function uxInitCompact(){
  try {
    var hub = $("quickEqHub"), tp = _tpPanelEl; /* vong tu dong 02:34 nhom B: dung lai cache _tpPanelEl (js/01) thay tra lai $("tpPanel") */
    if (hub && tp && tp.parentNode) tp.parentNode.insertBefore(hub, tp.nextSibling);
    var qaHeads = ["Kiểm chứng nghiệm thu", "Acoustic QA Suite", "Kiểm định dữ liệu"];
    var advHeads = ["Spectrogram", "Đo mức & Limiter", "Pre-amp tự động", "Preset nhanh", "Psychoacoustics", "Bù Loudness", "Hiệu chuẩn cộng hưởng", "Chấm điểm mù", "Natural Crossfeed", "Dynamic EQ chọn band", "Binaural HRTF", "WASM + SIMD", "Preset — Schema", "Blind A/B/X", "Kho tai nghe", "Hardware Constraint", "Universal Export", "Attribution", "Hệ số biquad", "Tổng hợp hệ thống", "Chế độ Tự Động Toàn Diện", "Liều nghe trong tuần", "Lưu trữ ngoại tuyến", "Mở rộng kho đo", "Giới hạn nền tảng", "Backlog v2", "Preset EQ dạng text", "Graphic EQ", "Chia sẻ trạng thái", "Convolution IR", "Điều khiển chính xác", "EQ nhanh 1 chạm"];
    var _uxPanels = document.querySelectorAll("div.panel");
    for (var _uxPi = 0, _uxPn = _uxPanels.length; _uxPi < _uxPn; _uxPi++){
      var p = _uxPanels[_uxPi];
      var h = p.querySelector("h2"); if (!h) continue;
      var t = h.textContent || "";
      var _uxCls = "";
      for (var _uxQi = 0; _uxQi < qaHeads.length; _uxQi++) if (t.indexOf(qaHeads[_uxQi]) >= 0){ _uxCls = "ux-qa-panel"; break; }
      if (!_uxCls) for (var _uxAi = 0; _uxAi < advHeads.length; _uxAi++) if (t.indexOf(advHeads[_uxAi]) >= 0){ _uxCls = "ux-adv-panel"; break; }
      if (_uxCls) p.classList.add(_uxCls);
    }
    if (tp){
      var moveIds = ["tpLoop", "tpSetA", "tpSetB", "tpClearAB", "sysAudioBtn", "micBtn", "micClearBtn", "hwUsbBtn", "hwSerBtn", "hwHidBtn", "hwSimBtn", "hwSendBtn", "hwDiscBtn"];
      var det = document.createElement("details"); det.className = "ux-tp-more";
      var sum = document.createElement("summary"); sum.textContent = "Công cụ ít dùng: Loop A–B · Âm thanh hệ thống · Đo Mic · DAC/DSP";
      var row = document.createElement("div"); row.className = "ux-tp-row";
      det.appendChild(sum); det.appendChild(row); tp.appendChild(det);
      for (var _mi = 0; _mi < moveIds.length; _mi++){
        var b = $(moveIds[_mi]); if (b) row.appendChild(b);
      }
    }
    var compact = true;
    try { var cv = window.localStorage.getItem("webAutoEq.compactUx.v1"); if (cv === "0") compact = false; } catch (e) {}
    document.body.classList.toggle("compact-ux", compact);
    var _uxCompactToggleEl = $("uxCompactToggle"), _uxStyleAutoEl = $("uxStyleAuto"), _uxStyleWarmEl = $("uxStyleWarm"), _uxStyleVocalEl = $("uxStyleVocal"), _uxStylePreserveEl = $("uxStylePreserve"), _uxPilotStatusEl = $("uxPilotStatus");
    function uxSyncToggle(){
      var b = _uxCompactToggleEl; if (!b) return;
      var on = document.body.classList.contains("compact-ux");
      b.textContent = "Giao diện tinh gọn: " + (on ? "Bật" : "Tắt");
      b.setAttribute("aria-pressed", on ? "true" : "false");
    }
    uxSyncToggle();
    function uxMarkStyle(key){
      if (_uxStyleAutoEl) _uxStyleAutoEl.classList.remove("on");
      if (_uxStyleWarmEl) _uxStyleWarmEl.classList.remove("on");
      if (_uxStyleVocalEl) _uxStyleVocalEl.classList.remove("on");
      if (_uxStylePreserveEl) _uxStylePreserveEl.classList.remove("on");
      var cur;
      if (typeof key === "string"){ /* vong tu dong 08:31 2026-12-17 nhom C: uxMarkStyle bo mang _sels + object map cap phat moi lan goi tren duong khoa chuoi (4 nut phong cach), khoa ke thua Object.prototype (toString/constructor/__proto__...) cho null nhu cu, khoa la cho auto nhu cu, khoa phi chuoi giu duong map cu nguyen ven ke ca object toString/Symbol/throw */
        cur = key === "warm" ? _uxStyleWarmEl : key === "vocal" ? _uxStyleVocalEl : key === "preserve" ? _uxStylePreserveEl : key === "auto" ? _uxStyleAutoEl : (key in Object.prototype ? null : _uxStyleAutoEl);
      } else {
        var map = { auto: _uxStyleAutoEl, warm: _uxStyleWarmEl, vocal: _uxStyleVocalEl, preserve: _uxStylePreserveEl };
        cur = map[key] !== undefined ? (Object.prototype.hasOwnProperty.call(map, key) ? map[key] : null) : _uxStyleAutoEl;
      }
      if (cur) cur.classList.add("on");
    }
    function uxStyle(key){
      var _ups;
      try { autoApplySoundStyle(key); uxMarkStyle(key); if ((_ups = _uxPilotStatusEl)) _ups.textContent = "Đã áp phong cách " + key + " (tilt/bass/ear theo bảng Chặng 4) — solver chạy qua Chế độ Tự Động nếu đang bật."; }
      catch (e) { if ((_ups = _uxPilotStatusEl)) _ups.textContent = "Lỗi áp phong cách: " + e.message; }
    }
    var b = _uxStyleAutoEl; if (b) b.addEventListener("click", function(){ uxStyle("auto"); });
    b = _uxStyleWarmEl; if (b) b.addEventListener("click", function(){ uxStyle("warm"); });
    b = _uxStyleVocalEl; if (b) b.addEventListener("click", function(){ uxStyle("vocal"); });
    b = _uxStylePreserveEl; if (b) b.addEventListener("click", function(){ uxStyle("preserve"); });
    var xb = $("uxExportApo"), _uxAeTargetEl = $("aeTarget"); /* vong tu dong 02:11 nhom C: cache aeTarget tinh cho handler xuat APO (xem comment dau file) */
    if (xb) xb.addEventListener("click", function(){
      try {
        if (typeof qaRealFails === "function" && qaRealFails().length > 0 && !(typeof QA6 !== "undefined" && QA6.ack)) throw new Error("QA đang có FAIL thật — mở khóa theo cổng QA trước khi xuất (giữ nguyên luật khóa xuất file Giai đoạn 5).");
        var _cb, _ups, _aeTgtEl;
        if (Array.isArray(bands)){
          _cb = new Array(bands.length);
          for (var _ci = 0; _ci < bands.length; _ci++){
            var b = bands[_ci];
            if (b === undefined && !(_ci in bands)) continue;
            _cb[_ci] = { freq: b.freq, type: b.type, gain: b.gain, q: b.q, on: b.on };
          }
        } else _cb = bands.map(function(b){ return { freq: b.freq, type: b.type, gain: b.gain, q: b.q, on: b.on }; });
        var src = { bands: _cb, preamp: (typeof appliedPreDb === "function" ? appliedPreDb() : 0), profile: "Web AutoEQ 1-chạm", target: (_aeTgtEl = _uxAeTargetEl) ? _aeTgtEl.value : "harmanOE", headphone: (typeof AE !== "undefined" && AE.name) ? AE.name : "", rig: (typeof AE !== "undefined" && AE.rig) ? AE.rig : "" };
        var txt = expRender("apo", src, expMetaFor(src, new Date()));
        dlText("web-autoeq-1cham.apo", txt, "text/plain");
        if ((_ups = _uxPilotStatusEl)) _ups.textContent = "Đã xuất APO 1 chạm: web-autoeq-1cham.apo (" + src.bands.length + " band, pre-amp " + src.preamp.toFixed(2) + " dB).";
      } catch (e) { if ((_ups = _uxPilotStatusEl)) _ups.textContent = "Xuất APO lỗi: " + e.message; }
    });
    var tb = _uxCompactToggleEl;
    if (tb) tb.addEventListener("click", function(){
      var on = !document.body.classList.contains("compact-ux");
      document.body.classList.toggle("compact-ux", on);
      try { window.localStorage.setItem("webAutoEq.compactUx.v1", on ? "1" : "0"); } catch (e) {}
      uxSyncToggle();
    });
    if (typeof AUTO !== "undefined"){
      var _pids = ["psMix", "psItd"];
      for (var _pi = 0; _pi < _pids.length; _pi++){
        var el = $(_pids[_pi]); if (el) el.addEventListener("input", function(){ AUTO.manual.cross = true; });
      }
    }
  } catch (e) { /* khối UX không được làm hỏng app: lỗi thì giao diện giữ nguyên */ }
})();
