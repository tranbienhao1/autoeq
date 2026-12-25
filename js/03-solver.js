
"use strict";

var AE_FS = 48000;
var AE_FMIN = 20, AE_FMAX = 20000, AE_PER_OCT = 24;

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

  ief2025: { name:"IEF Preference 2025", note:"Target IEF Preference 2025 của Crinacle (bản 711, bài 05/02/2025) — community reconstruction, not author's file: bản tái dựng từ cộng đồng theo đồ thị/bài viết của tác giả, không phải file gốc của tác giả; tham chiếu rig 711", knots:[
    [20,6.6],[30,6.9],[50,6.6],[80,4.8],[100,3.2],[150,0.2],[200,-0.9],[300,-0.6],[400,-0.1],[500,0.1],[700,-0.4],
    [1000,-1.3],[1500,1.6],[2000,4.1],[2500,7.5],[3000,8.4],[3500,7.1],[4000,4.9],[5000,2.3],[6000,0.5],[7000,0.3],
    [8000,0.1],[9000,-2.7],[10000,-5.8],[11000,-8.9],[12000,-10.6],[13000,-8.6],[14000,-7.4],[16000,-7.0],[18000,-8.2],
    [19000,-9.8],[20000,-9.8]]},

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

function aeInterp(pts, f){

  if (!Array.isArray(pts) || pts.length < 1) throw new TypeError("aeInterp: pts phải là mảng ít nhất 1 điểm [freqHz, dB]");
  if (!(typeof f === "number" && isFinite(f))) throw new TypeError("aeInterp: f phải là số hữu hạn");
  for (var _pi = 0; _pi < pts.length; _pi++){ var _p = pts[_pi]; if (!_p || typeof _p[0] !== "number" || typeof _p[1] !== "number" || !isFinite(_p[0]) || !isFinite(_p[1])) throw new TypeError("aeInterp: điểm không hợp lệ tại chỉ số " + _pi + " (cần [freqHz, dB] là số)"); }
  var _p0=pts[0], _pl=pts[pts.length-1];
  if (f <= _p0[0]) return _p0[1];
  if (f >= _pl[0]) return _pl[1];
  var lo=0, hi=pts.length-1;
  while (hi-lo>1){ var m=(lo+hi)>>1; if (pts[m][0]<=f) lo=m; else hi=m; }

  var _plo=pts[lo], _phi=pts[hi];
  var _f0=_plo[0], _f1=_phi[0];
  var _r0=f/_f0, _r1=_f1/_f0;
  var t;
  if (_f0>0 && _f1>0 && f>0 && isFinite(_r0) && _r0>0 && isFinite(_r1) && _r1>0) t=Math.log(_r0)/Math.log(_r1);
  else t=(Math.log(f)-Math.log(_f0))/(Math.log(_f1)-Math.log(_f0));
  var _y0=_plo[1];
  var _res=_y0 + t*(_phi[1]-_y0);
  if (isFinite(_res) || !isFinite(t)) return _res;
  return _y0*(1-t) + _phi[1]*t;
}
var _aeGridFreqsCache = null;
function aeGridFreqs(){
  var fmin = AE_FMIN, fmax = AE_FMAX, perOct = AE_PER_OCT;
  if (typeof fmin !== "number" || typeof fmax !== "number" || typeof perOct !== "number" || !isFinite(fmin) || !isFinite(fmax) || !isFinite(perOct) || !(fmin > 0) || !(fmax > fmin) || !(perOct > 0)) return [];
  var n = Math.round(Math.log2(fmax/fmin)*perOct)+1;
  if (!(n >= 1 && n <= 1000001)) return [];
  var c = _aeGridFreqsCache;
  if (c && typeof c === "object" && !Array.isArray(c) && Object.is(c.fmin, fmin) && Object.is(c.fmax, fmax) && Object.is(c.perOct, perOct) && Array.isArray(c.out) && c.out.length === n && c.out[0] === fmin){
    var okCache = true;
    for (var ci = 0; ci < n; ci++){ var cv = c.out[ci]; if (typeof cv !== "number" || !isFinite(cv) || !(cv > 0) || (ci > 0 && cv < c.out[ci-1])){ okCache = false; break; } }
    if (okCache) return c.out.slice();
  }
  var out = new Array(n), _step = 0.6931471805599453/perOct;
  for (var i=0;i<n;i++) out[i]=fmin*Math.exp(i*_step);
  _aeGridFreqsCache = { fmin: fmin, fmax: fmax, perOct: perOct, out: out };
  return out.slice();
}

function aeSmooth(vals, freqs, octAt, perOct){
  if ((!Array.isArray(vals) && !(ArrayBuffer.isView(vals) && !(vals instanceof DataView))) || (!Array.isArray(freqs) && !(ArrayBuffer.isView(freqs) && !(freqs instanceof DataView))) || freqs.length < vals.length || typeof octAt !== "function") return [];
  var _badEl = false;
  for (var _bi = 0; _bi < vals.length; _bi++){ if (typeof vals[_bi] !== "number" || typeof freqs[_bi] !== "number"){ _badEl = true; break; } }
  if (_badEl){ var _sv = new Array(vals.length), _sf = new Array(vals.length); for (var _si = 0; _si < vals.length; _si++){ _sv[_si] = typeof vals[_si] === "number" ? vals[_si] : NaN; _sf[_si] = typeof freqs[_si] === "number" ? freqs[_si] : NaN; } vals = _sv; freqs = _sf; }
  var po = (typeof perOct === "number" && perOct) ? perOct : AE_PER_OCT;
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
        var _ai=i-half, _bi=i+half; var a=_ai<=0?0:Math.floor(_ai), b=_bi>=n-1?n-1:Math.ceil(_bi);
        for (j=a;j<=b;j++){ s+=vals[j]; }
        var _cnt=b-a+1; out[i]=s/(_cnt>0 ? _cnt : 0);
      }
      return out;
    }
  }

  var _aArr=new Array(n), _bArr=new Array(n), _pref=new Array(n+1), _prefOk=true, _totW=0; _pref[0]=0;
  for (i=0;i<n;i++){
    var half = octAt(freqs[i])*po/2;
    var _ai=i-half, _bi=i+half; var a=_ai<=0?0:Math.floor(_ai), b=_bi>=n-1?n-1:Math.ceil(_bi);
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

function aeParseMeasurement(text){
  if (typeof text !== "string") throw new TypeError("aeParseMeasurement: text phải là chuỗi");
  var lines = String(text).split(/\r?\n/), _pn=0, pts=new Array(lines.length), bad=[], skipped=0;
  for (var li=0; li<lines.length; li++){
    var raw = lines[li];
    var _c0 = raw.charCodeAt(0), _cn = raw.charCodeAt(raw.length - 1);
    if (!(_c0 > 32 && _c0 < 160 && _cn > 32 && _cn < 160)) raw = raw.trim();
    if (!raw){ continue; }
    var first = raw.charAt(0);
    if (first==="*" || first==="#" || first===";"){ skipped++; continue; }

    var _tok0, _tok1, _ntok = 0;
    var _ts = -1;
    for (var _ci = 0; _ci <= raw.length && _ntok < 2; _ci++){
      var _cc = raw.charCodeAt(_ci);
      var _isDelim = (_cc === 44 || _cc === 59 || _cc === 9 || _cc === 32);
      if (_isDelim || _ci === raw.length){
        if (_ts >= 0){ if (_ntok === 0) _tok0 = raw.slice(_ts, _ci); else _tok1 = raw.slice(_ts, _ci); _ntok++; _ts = -1; }
      } else if (_ts < 0){ _ts = _ci; }
    }
    var f = parseFloat(_tok0), v = _ntok>1 ? parseFloat(_tok1) : NaN;
    if (isFinite(f) && isFinite(v)){
      if (f>=10 && f<=24000 && v>-100 && v<200){ pts[_pn++]=[f,v]; continue; }
      bad.push(li+1); continue;
    }
    if (first >= "0" && first <= "9"){ bad.push(li+1); }
    else skipped++;
  }
  if (pts.length!==_pn) pts.length=_pn;
  if (bad.length){ var _bs = "", _bl = bad.length, _bn = _bl < 8 ? _bl : 8; for (var _bi = 0; _bi < _bn; _bi++){ if (_bi) _bs += ", "; _bs += bad[_bi]; } throw new Error("Dòng dữ liệu không đọc được ở dòng: "+_bs+(_bl>8?"…":"")+" — file phải có 2 cột: tần số (Hz) và SPL (dB)."); }
  if (pts.length<8) throw new Error("Chỉ tìm thấy "+pts.length+" điểm đo hợp lệ (cần tối thiểu 8). File phải có 2 cột: tần số (Hz) và SPL (dB), kiểu REW/AutoEQ.");
  var _ptsSorted=true;
  for (var _psi=1;_psi<pts.length;_psi++){ if (pts[_psi][0]<pts[_psi-1][0]){ _ptsSorted=false; break; } }
  if (!_ptsSorted) pts.sort(function(a,b){ return a[0]-b[0]; });
  var ded=new Array(pts.length), _dn=0, _dedCnt=0, _dedLast=null;
  for (var i=0;i<pts.length;i++){
    if (_dedLast && Math.abs(_dedLast[0]-pts[i][0])<1e-9){ _dedLast[1]=(_dedLast[1]*_dedCnt+pts[i][1])/(_dedCnt+1); _dedCnt++; }
    else { _dedLast=[pts[i][0], pts[i][1]]; ded[_dn++]=_dedLast; _dedCnt=1; }
  }
  if (ded.length!==_dn) ded.length=_dn;
  return { points: ded, skipped: skipped };
}

function aeTargetCurve(targetId, tilt, bassDb, earDb){
  var t = AE_TARGETS[targetId]; if (!t) throw new Error("Target không tồn tại: "+targetId);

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
  var _kn = _useFast ? knots.length : 0, _k0f = _useFast ? knots[0][0] : 0, _k0v = _useFast ? knots[0][1] : 0, _kLf = _useFast ? knots[_kn-1][0] : 0, _kLv = _useFast ? knots[_kn-1][1] : 0;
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
  return function(f){ return _interp(f) + _adjUse(f) - at1k; };
}

function aeWeight(f){

  if (!(typeof f==="number" && isFinite(f) && f>0)) throw new TypeError("aeWeight: f phai la so huu han duong");
  if (f<=4000) return 1.0;
  if (f<=10000) return 1.0 - 0.49111050057178115*(Math.log(f)-8.294049640102028);
  return 0.55 - 0.36067376022224085*(Math.log(f)-9.210340371976184);
}

var _aeNullGridN = Math.round(Math.log2(AE_FMAX/AE_FMIN)*96)+1;
var _aeNullGridF = new Array(_aeNullGridN), _aeNullGridLogF = new Array(_aeNullGridN);
for (var _ng = 0; _ng < _aeNullGridN; _ng++){ var _nf = AE_FMIN*Math.exp(_ng*0.007220283130832763); _aeNullGridF[_ng]=_nf; _aeNullGridLogF[_ng]=Math.log(_nf); }
function aeDetectNulls(points){

  var PO=96, n=Math.round(Math.log2(AE_FMAX/AE_FMIN)*PO)+1, freqs=(n===_aeNullGridN?_aeNullGridF:new Array(n)), raw=new Array(n), i;
  var _logK=null, _useFast=false;

  var _sorted=true, _prevF=0, _tpLo=0;
  if (Array.isArray(points) && points.length>=2){
    _useFast=true; _logK=new Array(points.length);
    for (var _ki=0; _ki<points.length; _ki++){
      var _kf = points[_ki] && points[_ki][0], _kv = points[_ki] && points[_ki][1];
      if (!(typeof _kf==="number" && isFinite(_kf) && _kf>0) || !(typeof _kv==="number" && isFinite(_kv))){ _useFast=false; break; }
      if (_ki>0 && _kf < _prevF) _sorted=false;
      _prevF=_kf;
      _logK[_ki]=Math.log(_kf);
    }
  }
  var _pn=0,_p0f=0,_p0v=0,_pLf=0,_pLv=0; if(_useFast){_pn=points.length;_p0f=points[0][0];_p0v=points[0][1];_pLf=points[_pn-1][0];_pLv=points[_pn-1][1];}
  for (i=0;i<n;i++){ var f=_aeNullGridF[i]; if (freqs!==_aeNullGridF) freqs[i]=f;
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
      if (isFinite(depth[pk]) && depth[pk] > 10){
        var half = depth[pk]/2, a=pk, b=pk;
        while (a>i && depth[a]>half) a--; while (b<j-1 && depth[b]>half) b++;

        var widthOct = Math.log2(freqs[b]/freqs[a]);

        if (b - a <= 8 && !(b - a === 8 && freqs[pk] > 19000 && depth[pk] <= 11)){
          nulls.push({ fLo: freqs[Math.max(0,a-3)], fHi: freqs[Math.min(n-1,b+3)], fc: freqs[pk], depth: depth[pk], widthOct: widthOct });
        }
      }
      i=j;
    } else i++;
  }
  return nulls;
}

var AE_LIMITS = { gainMax:12, qMin:0.5, qMax:10, trebleHz:6000, trebleQMax:6, trebleGainMax:8 };

var AE_ROON_ON = false;
function aeClampBand(b){
  if (!b || typeof b!=="object" || Array.isArray(b)) throw new TypeError("aeClampBand: b phai la object band");
  var hit=[], _f=b.freq;
  if (typeof _f!=="number"){ _f=NaN; b.freq=_f; }
  if (_f<AE_FMIN){ _f=AE_FMIN; b.freq=_f; hit.push("Fc"); }
  if (_f>AE_FMAX){ _f=AE_FMAX; b.freq=_f; hit.push("Fc"); }
  if (_f!==_f) hit.push("Fc");
  var _tr=_f>AE_LIMITS.trebleHz;
  var gMax = AE_ROON_ON ? 24 : (_tr ? AE_LIMITS.trebleGainMax : AE_LIMITS.gainMax);
  var qMax = AE_ROON_ON ? 10 : (_tr ? AE_LIMITS.trebleQMax : AE_LIMITS.qMax);
  var _g=b.gain;
  if (typeof _g!=="number"){ _g=NaN; b.gain=_g; }
  if (_g> gMax){ b.gain= gMax; _g=gMax; hit.push("Gain"); }
  if (_g<-gMax){ b.gain=-gMax; hit.push("Gain"); }
  if (_g!==_g) hit.push("Gain");
  var _q=b.q;
  if (typeof _q!=="number"){ _q=NaN; b.q=_q; }
  if (_q>qMax){ b.q=qMax; _q=qMax; hit.push("Q"); }
  if (_q<AE_LIMITS.qMin){ b.q=AE_LIMITS.qMin; hit.push("Q"); }
  if (_q!==_q) hit.push("Q");
  return hit;
}

function aeBandCurve(b, freqs, fs){
  if (!b || typeof b !== "object" || Array.isArray(b) || (!Array.isArray(freqs) && !(ArrayBuffer.isView(freqs) && !(freqs instanceof DataView)))) throw new TypeError("aeBandCurve: b phai la object band va freqs phai la mang so");
  var fsv = (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : AE_FS;
  var c = rbjCoeffs(b.type, b.freq, b.gain, b.q, fsv), n = freqs.length, out = new Array(n);
  if (!freqs._cw || freqs._cw.length !== n || freqs._cwFs !== fsv){
    var cw = new Float64Array(n), sw = new Float64Array(n), cw2 = new Float64Array(n), sw2 = new Float64Array(n);
    for (var j = 0; j < n; j++){
      var w = 2 * Math.PI * freqs[j] / fsv, cc = Math.cos(w), ss = Math.sin(w);
      cw[j] = cc; sw[j] = ss; cw2[j] = 2 * cc * cc - 1; sw2[j] = 2 * ss * cc;
    }
    freqs._cw = cw; freqs._sw = sw; freqs._cw2 = cw2; freqs._sw2 = sw2; freqs._cwFs = fsv;
    if (freqs._cw !== cw){ freqs = freqs.slice(); freqs._cw = cw; freqs._sw = sw; freqs._cw2 = cw2; freqs._sw2 = sw2; freqs._cwFs = fsv; }
  }
  var b0 = c.b0, b1 = c.b1, b2 = c.b2, a1 = c.a1, a2 = c.a2;
  var C1 = freqs._cw, S1 = freqs._sw, C2 = freqs._cw2, S2 = freqs._sw2;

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
  if (!Array.isArray(bandList) || (!Array.isArray(freqs) && !(ArrayBuffer.isView(freqs) && !(freqs instanceof DataView)))) throw new TypeError("aeTotalCurve: bandList phai la mang band va freqs phai la mang so");
  var _n=freqs.length, tot=new Array(_n).fill(0);
  var fsv = (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : AE_FS;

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
      if (freqs._cw !== cw0){ freqs = freqs.slice(); freqs._cw = cw0; freqs._sw = sw0; freqs._cw2 = cw20; freqs._sw2 = sw20; freqs._cwFs = fsv; }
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
    if (!b || typeof b !== "object" || Array.isArray(b)) throw new TypeError("aeTotalCurve: band tai chi so " + _bi + " phai la object");
    if (_rFin && b && b.gain === 0 && (b.type === "peaking" || b.type === "lowshelf" || b.type === "highshelf")) continue;
    var c = rbjCoeffs(b.type, b.freq, b.gain, b.q, fsv);
    if (!freqs._cw || freqs._cw.length !== _n || freqs._cwFs !== fsv){
      var cw = new Float64Array(_n), sw = new Float64Array(_n), cw2 = new Float64Array(_n), sw2 = new Float64Array(_n);
      for (var j = 0; j < _n; j++){
        var w = 2 * Math.PI * freqs[j] / fsv, cc = Math.cos(w), ss = Math.sin(w);
        cw[j] = cc; sw[j] = ss; cw2[j] = 2 * cc * cc - 1; sw2[j] = 2 * ss * cc;
      }
      freqs._cw = cw; freqs._sw = sw; freqs._cw2 = cw2; freqs._sw2 = sw2; freqs._cwFs = fsv;
      if (freqs._cw !== cw){ freqs = freqs.slice(); freqs._cw = cw; freqs._sw = sw; freqs._cw2 = cw2; freqs._sw2 = sw2; freqs._cwFs = fsv; }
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

function aeRms(errArr, freqs, wf){
  if (!errArr || !freqs || typeof errArr!=="object" || typeof freqs!=="object" || typeof errArr.length!=="number" || typeof freqs.length!=="number" || !isFinite(errArr.length) || !isFinite(freqs.length) || errArr.length<0 || freqs.length<0 || errArr.length%1!==0 || freqs.length%1!==0) return NaN;
  var s=0, c=0, _n=errArr.length, i=0, _e;
  for (;i+3<_n;i+=4){
    if (typeof freqs[i]==="number" && freqs[i]<=10000){ _e=errArr[i]; s+=typeof _e==="number" ? _e*_e : NaN; c++; }
    if (typeof freqs[i+1]==="number" && freqs[i+1]<=10000){ _e=errArr[i+1]; s+=typeof _e==="number" ? _e*_e : NaN; c++; }
    if (typeof freqs[i+2]==="number" && freqs[i+2]<=10000){ _e=errArr[i+2]; s+=typeof _e==="number" ? _e*_e : NaN; c++; }
    if (typeof freqs[i+3]==="number" && freqs[i+3]<=10000){ _e=errArr[i+3]; s+=typeof _e==="number" ? _e*_e : NaN; c++; }
  }
  for (;i<_n;i++){ if (typeof freqs[i]==="number" && freqs[i]<=10000){ _e=errArr[i]; s+=typeof _e==="number" ? _e*_e : NaN; c++; } }
  if (!c) return 0;
  if (isFinite(s) && s!==0) return Math.sqrt(s/c);
  var _m=0, _bad=false;
  for (i=0;i<_n;i++){ if (typeof freqs[i]==="number" && freqs[i]<=10000){ _e=errArr[i]; if (typeof _e!=="number" || !isFinite(_e)){ _bad=true; break; } var _a=Math.abs(_e); if (_a>_m) _m=_a; } }
  if (_bad || !_m) return Math.sqrt(s/c);
  var _ss=0;
  for (i=0;i<_n;i++){ if (typeof freqs[i]==="number" && freqs[i]<=10000){ var _r=errArr[i]/_m; _ss+=_r*_r; } }
  return _m*Math.sqrt(_ss/c);
}

var AE_RLS_MODE = 3;
var AE_RC_SCALE = 1;
var AE_SHELF_CAP = 0;

function aeSolveSingle(freqs, errDb, weights, nBands, relLambda, nmPasses, regCoef, shelfFreq, contBands, anchorShelf, stepScale, fs){
  var t0 = (typeof performance!=="undefined"? performance.now() : Date.now());
  var fsv = (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : AE_FS;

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
  if (!contBands && (typeof nBands!=="number" || !isFinite(nBands) || !(nBands >= 2)))
    throw new TypeError("aeSolveSingle: nBands phai la so huu han >= 2 khi khong co contBands");
  var n=freqs.length, bands=[], i, k;
  if (contBands){
    var _cbn = contBands.length; bands = new Array(_cbn); for (var _cbi = 0; _cbi < _cbn; _cbi++){ var _cbb = contBands[_cbi]; if (_cbb === undefined && !(_cbi in contBands)) continue; bands[_cbi] = { type:_cbb.type, freq:_cbb.freq, gain:_cbb.gain, q:_cbb.q }; }
  } else {
    if (nBands===Math.floor(nBands) && nBands<=4096) bands=new Array(nBands);
    var _sb=0; bands[_sb++]={ type:"lowshelf", freq:(shelfFreq||105), gain:0, q:0.707 };
    var nP = nBands-2;

    for (i=0;i<nP;i++){
      var ff = nP===1 ? 1260 : (i===0 ? 31 : 200*Math.exp(i*3.6888794541139363/(nP-1)));
      bands[_sb++]={ type:"peaking", freq:ff, gain:0, q:1.1 };
    }
    bands[_sb++]={ type:"highshelf", freq:10000, gain:0, q:0.707 };
  }

  var W = weights, sumW=0, sumW2=0;
  for (i=0;i<n-1;i+=2){ sumW+=W[i]; sumW+=W[i+1]; sumW2+=W[i]; }
  if (i<n){ sumW+=W[i]; sumW2+=W[i]; }

  var nullIv = [];
  for (var ni=0; ni<n; ni++){
    if (W[ni]<=0){
      var na=ni; while (ni<n && W[ni]<=0) ni++;
      var nb=ni-1;

      var fLo = na>0 ? freqs[na-1] : AE_FMIN;
      var fHi = nb<n-1 ? freqs[nb+1] : AE_FMAX;
      nullIv.push({ fLo:fLo, fHi:fHi });
    }
  }
  function aeInNull(fc){ if (typeof fc!=="number") return false; for (var q=0,_nn=nullIv.length;q<_nn;q++) if (fc>=nullIv[q].fLo && fc<=nullIv[q].fHi) return true; return false; }
  function aeNullPen(trial){
    if (!trial || typeof trial.gain!=="number" || trial.gain<=0.5) return 0;
    if (!aeInNull(trial.freq)) return 0;
    var ex = trial.gain-0.5; return 5.0*ex*ex;
  }

  var tot, _preCurves = null;
  if (!contBands && Array.isArray(freqs)){
    var _fin = true;
    for (var _fi = 0; _fi < n; _fi++){ if (!isFinite(freqs[_fi])){ _fin = false; break; } }
    tot = _fin ? new Array(n).fill(0) : aeTotalCurve(bands, freqs, fsv);
  } else if (contBands){

    var _pbn=bands.length; _preCurves=new Array(_pbn); for (var _pbi=0;_pbi<_pbn;_pbi++){ var _pbb=bands[_pbi]; if (_pbb===undefined && !(_pbi in bands)) continue; _preCurves[_pbi]=aeBandCurve(_pbb, freqs, fsv); }
    tot = new Array(n).fill(0);
    for (var _fb = 0; _fb < _preCurves.length; _fb++){
      var _fc = _preCurves[_fb];
      for (var _fk = 0; _fk < n; _fk++) tot[_fk] += _fc[_fk];
    }
  } else {
    tot = aeTotalCurve(bands, freqs, fsv);
  }

  var LAMBDA = 0.35;
  for (var iter=0; iter<(AE_RLS_MODE||3) && !contBands; iter++){
    var m=bands.length, J=[];

    var _fsv = (typeof fsv === "number" && isFinite(fsv) && fsv > 0) ? fsv : AE_FS;
    if (m && (!freqs._cw || freqs._cw.length !== n || freqs._cwFs !== _fsv)) aeBandCurve(bands[0], freqs, _fsv);
    var _rC1 = freqs._cw, _rS1 = freqs._sw, _rC2 = freqs._cw2, _rS2 = freqs._sw2;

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

    var A=new Array(m), rhs=new Array(m).fill(0);
    for (i=0;i<m;i++){ A[i]=new Array(m).fill(0); }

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

      }
    }
    var meanDiag=0; for (var md=0;md<m;md++) meanDiag+=A[md][md]/m;
    var LAM_EFF = (relLambda===null || relLambda===undefined) ? LAMBDA : relLambda*meanDiag;
    for (i=0;i<m;i++){ for (var j3=0;j3<i;j3++) A[i][j3]=A[j3][i]; A[i][i]+=LAM_EFF; }

    var x=new Array(m).fill(0), aug=A; for (var _ai=0;_ai<m;_ai++) A[_ai][m]=rhs[_ai];
    for (var col=0, row2=0; col<m && row2<m; col++, row2++){
      var piv=row2, _pivAbs=row2+1<m?Math.abs(aug[piv][col]):0; for (var r2=row2+1;r2<m;r2++){ var _rAbs=Math.abs(aug[r2][col]); if (_rAbs>_pivAbs){ piv=r2; _pivAbs=_rAbs; } }
      var tmp=aug[piv]; aug[piv]=aug[row2]; aug[row2]=tmp;
      var d0=aug[row2][col]; if (Math.abs(d0)<1e-12) continue;
      var _prow=aug[row2];
      for (var r3=0;r3<m;r3++){ if (r3!==row2){ var _rrow=aug[r3]; var fac=_rrow[col]/d0; for (var c2=col+1;c2<=m;c2++) _rrow[c2]-=fac*_prow[c2]; _rrow[col]=0; } }
      x[col]=_prow[m]/d0;
    }

    var changed=false;
    var _bandsSame = true;
    for (var bi=0, _bl=bands.length; bi<_bl; bi++){
      var b=bands[bi];
      if (b===undefined && !(bi in bands)){ _bandsSame = false; continue; }
      var _pt = b ? b.type : null, _pf = b ? b.freq : 0, _pg = b ? b.gain : 0, _pq = b ? b.q : 0;
      var _dx=+(x[bi]||0); var ng=b.gain + (_dx<-6?-6:(_dx>6?6:_dx));  if (Math.abs(ng-b.gain)>0.01) changed=true; b.gain=ng; aeClampBand(b); if (b.gain>0.5 && aeInNull(b.freq)) b.gain=0;
      if (!b || b.type !== _pt || b.freq !== _pf || b.gain !== _pg || b.q !== _pq) _bandsSame = false;
    }
    if (!_bandsSame){

      tot = new Array(n).fill(0);
      for (var _ti = 0; _ti < m; _ti++){
        var _bt = bands[_ti];
        var _ct = rbjCoeffs(_bt.type, _bt.freq, _bt.gain, _bt.q, fsv);
        var _t0 = _ct.b0, _t1 = _ct.b1, _t2 = _ct.b2, _u1 = _ct.a1, _u2 = _ct.a2;
        var _tm2 = _t0 - _t2, _2t2 = 2*_t2, _1mu2 = 1 - _u2, _2u2 = 2*_u2;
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

  var curves = _preCurves; if (!curves){ var _cvn=bands.length; curves=new Array(_cvn); for (var _cvi=0;_cvi<_cvn;_cvi++){ var _cvb=bands[_cvi]; if (_cvb===undefined && !(_cvi in bands)) continue; curves[_cvi]=aeBandCurve(_cvb, freqs, fsv); } }

  var nmBase = null, nmBi = -1;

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
        var _cap = 0.495*fsv; if (_cap > 22000) _cap = 22000;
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

    var _b0m2=b0-b2, _2b2=2*b2, _1ma2=1-a2, _2a2=2*a2;
    if (isFinite(b0+b1+b2+a1+a2) && isFinite(_b0m2+_2b2+_1ma2+_2a2)){
      for (var k2=0;k2+3<n;k2+=4){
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
    var _tg=trial.gain; for (var bj=0;bj<bands.length;bj++){ var g=(bj===bi)? _tg : bands[bj].gain; var _g12=g/12; reg+=_g12*_g12; }
    var qPen = Math.max(0, trial.q-4); reg += 0.15*qPen*qPen;
    return s/Math.max(1e-9,sumW) + regCoef*reg + aeNullPen(trial);
  }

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
        var _cap = 0.495*fsv; if (_cap > 22000) _cap = 22000;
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
    var _tg=trial.gain; for (var bj=0;bj<bands.length;bj++){ var g=(bj===bi)? _tg : bands[bj].gain; var _g12=g/12; reg+=_g12*_g12; }
    var qPen = Math.max(0, trial.q-4); reg += 0.15*qPen*qPen;
    return s/Math.max(1e-9,sumW2) + regCoef*reg + aeNullPen(trial);
  }
  function nmBand(bi){
    nmBase = null; nmBi = -1;
    var b=bands[bi];
    var _bType=b.type,_bFreq=b.freq,_tbAnchor=((anchorShelf && _bType!=="peaking") || _bFreq===31),_tbShelfCap=(AE_SHELF_CAP>0 && _bType==="lowshelf")?AE_SHELF_CAP:0,_tbTHz=AE_LIMITS.trebleHz,_tbTGMax=AE_ROON_ON?24:AE_LIMITS.trebleGainMax,_tbGMax=AE_ROON_ON?24:AE_LIMITS.gainMax,_tbTQMax=AE_ROON_ON?10:AE_LIMITS.trebleQMax,_tbQMax=AE_ROON_ON?10:AE_LIMITS.qMax,_tbQMin=AE_LIMITS.qMin;
    function toBand(x){ var t={ type:_bType, freq:Math.exp(x[0]*0.6931471805599453), gain:x[1], q:Math.exp(x[2]*0.6931471805599453) }; if (_tbAnchor) t.freq=_bFreq; if (_tbShelfCap>0 && t.freq>_tbShelfCap) t.freq=_tbShelfCap;
      if (t.freq<AE_FMIN) t.freq=AE_FMIN; if (t.freq>AE_FMAX) t.freq=AE_FMAX;
      var gMax = t.freq>_tbTHz ? _tbTGMax : _tbGMax;
      var qMax = t.freq>_tbTHz ? _tbTQMax : _tbQMax;
      if (t.gain> gMax) t.gain= gMax; if (t.gain<-gMax) t.gain=-gMax;
      if (t.q>qMax) t.q=qMax; if (t.q<_tbQMin) t.q=_tbQMin;
      return t; }
    function fromBand(t){ return [Math.log(t.freq)*1.4426950408889634, t.gain, Math.log(t.q)*1.4426950408889634]; }
    var x0=fromBand(b), stepS=(stepScale||1), steps=[0.35*stepS, 1.5*stepS, 0.30*stepS];
    var simp=[x0, [x0[0]+steps[0], x0[1], x0[2]], [x0[0], x0[1]+steps[1], x0[2]], [x0[0], x0[1], x0[2]+steps[2]]], vals=[];
    vals = [objectiveS(bi, toBand(simp[0])), objectiveS(bi, toBand(simp[1])), objectiveS(bi, toBand(simp[2])), objectiveS(bi, toBand(simp[3]))];
    for (var it=0; it<110; it++){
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

    var _v1 = objective(bi, best);
    var _v2 = (best.freq===b.freq && best.gain===b.gain && best.q===b.q) ? _v1 : objective(bi, b);
    var _acc = _v1 <= _v2+1e-9;
    if (_acc){ bands[bi]=best; curves[bi]=aeBandCurve(best, freqs, fsv);

      tot=new Array(n).fill(0); for (var _tci=0,_tcn=curves.length;_tci<_tcn;_tci++){ var _tcv=curves[_tci]; if (_tcv===undefined && !(_tci in curves)) continue; for (var k3=0;k3<n;k3++) tot[k3]+=_tcv[k3]; }  }
  }

  var passCap = contBands ? nmPasses : ((nBands <= 10) ? Math.max(nmPasses, 20) : nmPasses);
  var prevMse = Infinity;

  var fixedPoint = false;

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

var __B2_SINGLE_CALLS = 0;
function aeSolveSingleB2(freqs, errDb, weights, nBands, relLambda, nmPasses, regCoef, shelfFreq, contBands, anchorShelf, stepScale, fs, roonTrial){
  __B2_SINGLE_CALLS++;
  var t0 = (typeof performance!=="undefined"? performance.now() : Date.now());
  var fsv = (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : AE_FS;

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
  if (!contBands && (typeof nBands!=="number" || !isFinite(nBands) || !(nBands >= 2)))
    throw new TypeError("aeSolveSingle: nBands phai la so huu han >= 2 khi khong co contBands");
  var n=freqs.length, bands=[], i, k;
  if (contBands){
    var _cbn = contBands.length; bands = new Array(_cbn); for (var _cbi = 0; _cbi < _cbn; _cbi++){ var _cbb = contBands[_cbi]; if (_cbb === undefined && !(_cbi in contBands)) continue; bands[_cbi] = { type:_cbb.type, freq:_cbb.freq, gain:_cbb.gain, q:_cbb.q }; }
  } else {
    if (nBands===Math.floor(nBands) && nBands<=4096) bands=new Array(nBands);
    var _sb=0; bands[_sb++]={ type:"lowshelf", freq:(shelfFreq||105), gain:0, q:0.707 };
    var nP = nBands-2;

    for (i=0;i<nP;i++){
      var ff = nP===1 ? 1260 : (i===0 ? 31 : 200*Math.exp(i*3.6888794541139363/(nP-1)));
      bands[_sb++]={ type:"peaking", freq:ff, gain:0, q:1.1 };
    }
    bands[_sb++]={ type:"highshelf", freq:10000, gain:0, q:0.707 };
  }

  var W = weights, sumW=0, sumW2=0;
  for (i=0;i<n-1;i+=2){ sumW+=W[i]; sumW+=W[i+1]; sumW2+=W[i]; }
  if (i<n){ sumW+=W[i]; sumW2+=W[i]; }

  var nullIv = [];
  for (var ni=0; ni<n; ni++){
    if (W[ni]<=0){
      var na=ni; while (ni<n && W[ni]<=0) ni++;
      var nb=ni-1;

      var fLo = na>0 ? freqs[na-1] : AE_FMIN;
      var fHi = nb<n-1 ? freqs[nb+1] : AE_FMAX;
      nullIv.push({ fLo:fLo, fHi:fHi });
    }
  }
  function aeInNull(fc){ if (typeof fc!=="number") return false; for (var q=0,_nn=nullIv.length;q<_nn;q++) if (fc>=nullIv[q].fLo && fc<=nullIv[q].fHi) return true; return false; }
  function aeNullPen(trial){
    if (!trial || typeof trial.gain!=="number" || trial.gain<=0.5) return 0;
    if (!aeInNull(trial.freq)) return 0;
    var ex = trial.gain-0.5; return 5.0*ex*ex;
  }

  var tot, _preCurves = null;
  if (!contBands && Array.isArray(freqs)){
    var _fin = true;
    for (var _fi = 0; _fi < n; _fi++){ if (!isFinite(freqs[_fi])){ _fin = false; break; } }
    tot = _fin ? new Array(n).fill(0) : aeTotalCurve(bands, freqs, fsv);
  } else if (contBands){

    var _pbn=bands.length; _preCurves=new Array(_pbn); for (var _pbi=0;_pbi<_pbn;_pbi++){ var _pbb=bands[_pbi]; if (_pbb===undefined && !(_pbi in bands)) continue; _preCurves[_pbi]=aeBandCurve(_pbb, freqs, fsv); }
    tot = new Array(n).fill(0);
    for (var _fb = 0; _fb < _preCurves.length; _fb++){
      var _fc = _preCurves[_fb];
      for (var _fk = 0; _fk < n; _fk++) tot[_fk] += _fc[_fk];
    }
  } else {
    tot = aeTotalCurve(bands, freqs, fsv);
  }

  var LAMBDA = 0.35;
  for (var iter=0; iter<(AE_RLS_MODE||3) && !contBands; iter++){
    var m=bands.length, J=[];

    var _fsv = (typeof fsv === "number" && isFinite(fsv) && fsv > 0) ? fsv : AE_FS;
    if (m && (!freqs._cw || freqs._cw.length !== n || freqs._cwFs !== _fsv)) aeBandCurve(bands[0], freqs, _fsv);
    var _rC1 = freqs._cw, _rS1 = freqs._sw, _rC2 = freqs._cw2, _rS2 = freqs._sw2;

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

    var A=new Array(m), rhs=new Array(m).fill(0);
    for (i=0;i<m;i++){ A[i]=new Array(m).fill(0); }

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

      }
    }
    var meanDiag=0; for (var md=0;md<m;md++) meanDiag+=A[md][md]/m;
    var LAM_EFF = (relLambda===null || relLambda===undefined) ? LAMBDA : relLambda*meanDiag;
    for (i=0;i<m;i++){ for (var j3=0;j3<i;j3++) A[i][j3]=A[j3][i]; A[i][i]+=LAM_EFF; }

    var x=new Array(m).fill(0), aug=A; for (var _ai=0;_ai<m;_ai++) A[_ai][m]=rhs[_ai];
    for (var col=0, row2=0; col<m && row2<m; col++, row2++){
      var piv=row2, _pivAbs=row2+1<m?Math.abs(aug[piv][col]):0; for (var r2=row2+1;r2<m;r2++){ var _rAbs=Math.abs(aug[r2][col]); if (_rAbs>_pivAbs){ piv=r2; _pivAbs=_rAbs; } }
      var tmp=aug[piv]; aug[piv]=aug[row2]; aug[row2]=tmp;
      var d0=aug[row2][col]; if (Math.abs(d0)<1e-12) continue;
      var _prow=aug[row2];
      for (var r3=0;r3<m;r3++){ if (r3!==row2){ var _rrow=aug[r3]; var fac=_rrow[col]/d0; for (var c2=col+1;c2<=m;c2++) _rrow[c2]-=fac*_prow[c2]; _rrow[col]=0; } }
      x[col]=_prow[m]/d0;
    }

    var changed=false;
    var _bandsSame = true;
    for (var bi=0, _bl=bands.length; bi<_bl; bi++){
      var b=bands[bi];
      if (b===undefined && !(bi in bands)){ _bandsSame = false; continue; }
      var _pt = b ? b.type : null, _pf = b ? b.freq : 0, _pg = b ? b.gain : 0, _pq = b ? b.q : 0;
      var _dx=+(x[bi]||0); var ng=b.gain + (_dx<-6?-6:(_dx>6?6:_dx));  if (Math.abs(ng-b.gain)>0.01) changed=true; b.gain=ng; aeClampBand(b); if (b.gain>0.5 && aeInNull(b.freq)) b.gain=0;
      if (!b || b.type !== _pt || b.freq !== _pf || b.gain !== _pg || b.q !== _pq) _bandsSame = false;
    }
    if (!_bandsSame){

      tot = new Array(n).fill(0);
      for (var _ti = 0; _ti < m; _ti++){
        var _bt = bands[_ti];
        var _ct = rbjCoeffs(_bt.type, _bt.freq, _bt.gain, _bt.q, fsv);
        var _t0 = _ct.b0, _t1 = _ct.b1, _t2 = _ct.b2, _u1 = _ct.a1, _u2 = _ct.a2;
        var _tm2 = _t0 - _t2, _2t2 = 2*_t2, _1mu2 = 1 - _u2, _2u2 = 2*_u2;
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

  var curves = _preCurves; if (!curves){ var _cvn=bands.length; curves=new Array(_cvn); for (var _cvi=0;_cvi<_cvn;_cvi++){ var _cvb=bands[_cvi]; if (_cvb===undefined && !(_cvi in bands)) continue; curves[_cvi]=aeBandCurve(_cvb, freqs, fsv); } }

  var nmBase = null, nmBi = -1;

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
        var _cap = 0.495*fsv; if (_cap > 22000) _cap = 22000;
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

    var _b0m2=b0-b2, _2b2=2*b2, _1ma2=1-a2, _2a2=2*a2;
    if (isFinite(b0+b1+b2+a1+a2) && isFinite(_b0m2+_2b2+_1ma2+_2a2)){
      for (var k2=0;k2+3<n;k2+=4){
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
    var _tg=trial.gain; for (var bj=0;bj<bands.length;bj++){ var g=(bj===bi)? _tg : bands[bj].gain; var _g12=g/12; reg+=_g12*_g12; }
    var qPen = Math.max(0, trial.q-4); reg += 0.15*qPen*qPen;
    return s/Math.max(1e-9,sumW) + regCoef*reg + aeNullPen(trial);
  }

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
        var _cap = 0.495*fsv; if (_cap > 22000) _cap = 22000;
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
    var _tg=trial.gain; for (var bj=0;bj<bands.length;bj++){ var g=(bj===bi)? _tg : bands[bj].gain; var _g12=g/12; reg+=_g12*_g12; }
    var qPen = Math.max(0, trial.q-4); reg += 0.15*qPen*qPen;
    return s/Math.max(1e-9,sumW2) + regCoef*reg + aeNullPen(trial);
  }
  function nmBand(bi){
    nmBase = null; nmBi = -1;
    var b=bands[bi];
    var _bType=b.type,_bFreq=b.freq,_tbAnchor=((anchorShelf && _bType!=="peaking") || _bFreq===31),_tbShelfCap=(AE_SHELF_CAP>0 && _bType==="lowshelf")?AE_SHELF_CAP:0,_tbTHz=AE_LIMITS.trebleHz,_tbTGMax=AE_ROON_ON?24:AE_LIMITS.trebleGainMax,_tbGMax=AE_ROON_ON?24:AE_LIMITS.gainMax,_tbTQMax=AE_ROON_ON?10:AE_LIMITS.trebleQMax,_tbQMax=AE_ROON_ON?10:AE_LIMITS.qMax,_tbQMin=AE_LIMITS.qMin;
    function toBand(x){ var t={ type:_bType, freq:Math.exp(x[0]*0.6931471805599453), gain:x[1], q:Math.exp(x[2]*0.6931471805599453) }; if (_tbAnchor) t.freq=_bFreq; if (_tbShelfCap>0 && t.freq>_tbShelfCap) t.freq=_tbShelfCap;
      if (t.freq<AE_FMIN) t.freq=AE_FMIN; if (t.freq>AE_FMAX) t.freq=AE_FMAX;
      var gMax = t.freq>_tbTHz ? _tbTGMax : _tbGMax;
      var qMax = t.freq>_tbTHz ? _tbTQMax : _tbQMax;
      if (t.gain> gMax) t.gain= gMax; if (t.gain<-gMax) t.gain=-gMax;
      if (t.q>qMax) t.q=qMax; if (t.q<_tbQMin) t.q=_tbQMin;
      return t; }
    function fromBand(t){ return [Math.log(t.freq)*1.4426950408889634, t.gain, Math.log(t.q)*1.4426950408889634]; }
    var x0=fromBand(b), stepS=(stepScale||1), steps=[0.35*stepS, 1.5*stepS, 0.30*stepS];
    var simp=[x0, [x0[0]+steps[0], x0[1], x0[2]], [x0[0], x0[1]+steps[1], x0[2]], [x0[0], x0[1], x0[2]+steps[2]]], vals=[];
    vals = [objectiveS(bi, toBand(simp[0])), objectiveS(bi, toBand(simp[1])), objectiveS(bi, toBand(simp[2])), objectiveS(bi, toBand(simp[3]))];
    for (var it=0; it<110; it++){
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

    var _v1 = objective(bi, best);
    var _v2 = (best.freq===b.freq && best.gain===b.gain && best.q===b.q) ? _v1 : objective(bi, b);
    var _acc = _v1 <= _v2+1e-9;
    if (_acc){ bands[bi]=best; curves[bi]=aeBandCurve(best, freqs, fsv);

      tot=new Array(n).fill(0); for (var _tci=0,_tcn=curves.length;_tci<_tcn;_tci++){ var _tcv=curves[_tci]; if (_tcv===undefined && !(_tci in curves)) continue; for (var k3=0;k3<n;k3++) tot[k3]+=_tcv[k3]; }  }
  }

  var passCap = contBands ? nmPasses : ((nBands <= 10) ? Math.max(nmPasses, 20) : nmPasses);
  var prevMse = Infinity;

  var fixedPoint = false;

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

  var __trialSwaps = [];
  if (roonTrial){
    var __TRIAL_MAXIT = 60;
    function __toTrial(type, v){
      var t = { type:type, freq:Math.exp(v[0]*0.6931471805599453), gain:v[1], q:Math.exp(v[2]*0.6931471805599453) };
      if (t.freq<AE_FMIN) t.freq=AE_FMIN; if (t.freq>AE_FMAX) t.freq=AE_FMAX;
      var gMax = 24;
      var qMax = 10;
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
      var simp = new Array(k+1); simp[0] = v0.slice();
      for (var j=0;j<k;j++){ var vj = v0.slice(); vj[dims[j]] += steps[dims[j]]; simp[j+1] = vj; }
      var vals = new Array(k+1);
      for (var _vi=0;_vi<=k;_vi++) vals[_vi]=objectiveS(bi, __toTrial(type, simp[_vi]));
      for (var it=0; it<__TRIAL_MAXIT; it++){
        var _n=k+1, idx=new Array(_n);
        for (var q=0;q<_n;q++) idx[q]=q;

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
    for (var __osi=1; __osi<__order.length; __osi++){ var __ov=__order[__osi], __ok=Math.abs(bands[__ov].gain), __osj=__osi-1; while (__osj>=0 && Math.abs(bands[__order[__osj]].gain)<__ok){ __order[__osj+1]=__order[__osj]; __osj--; } __order[__osj+1]=__ov; }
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
        tot=new Array(n).fill(0); for (var _tci=0,_tcn=curves.length;_tci<_tcn;_tci++){ var _tcv=curves[_tci]; if (_tcv===undefined && !(_tci in curves)) continue; for (var k3=0;k3<n;k3++) tot[k3]+=_tcv[k3]; }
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

function aeSolveObjective(bands, total, errDb, weights, regCoef){
  if(!bands || !total || !errDb || !weights || typeof bands.length!=="number" || typeof total.length!=="number" || typeof errDb.length!=="number" || typeof weights.length!=="number" || errDb.length<1 || total.length!==errDb.length || weights.length!==errDb.length || (regCoef!==null && regCoef!==undefined && (typeof regCoef!=="number" || !isFinite(regCoef)))) throw new TypeError("aeSolveObjective: invalid arguments");
  var sumW=0, ss=0, i;
  if (Array.isArray(errDb)){ var _on=errDb.length; for (i=0;i<_on;i++){ var e=errDb[i]-total[i]; var _w=weights[i]; ss+=_w*e*e; sumW+=_w; } }
  else for (i=0;i<errDb.length;i++){ var e=errDb[i]-total[i]; ss+=weights[i]*e*e; sumW+=weights[i]; }
  var reg=0;
  var _obn=bands.length; for (i=0;i<_obn;i++){ if(!(i in bands)) continue; var b=bands[i]; var _bg=b&&b.gain, _bq=b&&b.q; if(!b || typeof _bg!=="number" || !isFinite(_bg) || typeof _bq!=="number" || !isFinite(_bq)) throw new TypeError("aeSolveObjective: invalid band at index "+i); var _g12=_bg/12; reg+=_g12*_g12; var qp=Math.max(0,_bq-4); reg+=0.15*qp*qp; }
  var out = ss/Math.max(1e-9,sumW) + (regCoef===null||regCoef===undefined?0.06:regCoef)*reg;
  if(!isFinite(out) || !isFinite(sumW)){
    var _rc = regCoef===null||regCoef===undefined ? 0.06 : regCoef;
    var _em=0, _wm=0;
    for (i=0;i<errDb.length;i++){ var _e2=errDb[i]-total[i], _w2=weights[i]; if(typeof _e2!=="number" || !isFinite(_e2) || typeof _w2!=="number" || !isFinite(_w2)) throw new TypeError("aeSolveObjective: non-finite result"); var _ae=Math.abs(_e2), _aw=Math.abs(_w2); if(_ae>_em) _em=_ae; if(_aw>_wm) _wm=_aw; }
    var _ss2=0, _sw2=0;
    if(_em>0 && _wm>0) for (i=0;i<errDb.length;i++){ var _en=(errDb[i]-total[i])/_em; _ss2+=(weights[i]/_wm)*_en*_en; _sw2+=weights[i]/_wm; }
    var _term = 0;
    if(_em>0 && _wm>0) _term = (_sw2>0 && _wm>1e-9/_sw2) ? ((_ss2/_sw2)*_em)*_em : ((_ss2*(_wm/1e-9))*_em)*_em;
    var _rm=0;
    for (i=0;i<_obn;i++){ if(!(i in bands)) continue; var _ba=Math.abs(bands[i].gain)/12, _bq2=Math.sqrt(0.15)*Math.max(0,bands[i].q-4); if(_ba>_rm) _rm=_ba; if(_bq2>_rm) _rm=_bq2; }
    var _reg2=0;
    if(_rm>0 && _rc!==0) for (i=0;i<_obn;i++){ if(!(i in bands)) continue; var _an=(bands[i].gain/12)/_rm, _bn=(Math.sqrt(0.15)*Math.max(0,bands[i].q-4))/_rm; _reg2+=_an*_an+_bn*_bn; }
    out = _term + ((_reg2*_rc)*_rm)*_rm;
    if(!isFinite(out)) throw new TypeError("aeSolveObjective: non-finite result");
  }
  return out;
}

function aeSolve(freqs, errDb, weights, nBands, anchorShelf, fs, seedBands){

  if (!seedBands && (typeof nBands!=="number" || !isFinite(nBands) || !(nBands >= 2)))
    throw new TypeError("aeSolve: nBands phai la so huu han >= 2 khi khong co seedBands");
  var fsv = (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : AE_FS;

  var is10 = !(nBands>10);
  var lamA = is10 ? null : 0.1, lamB = 0.3;
  var p0 = is10 ? 12 : 6, pHi = is10 ? 16 : 10;
  var rc = (is10 ? 0.02 : (nBands > 20 ? 0.03 : 0.06)) * (AE_RC_SCALE || 1);
  var bi = 0, i, pick, pickObj, pickLam, pickShelf;
  var ms = 0;
  var ss=0, cc=0;
  var rmsWin = 0;
  if (seedBands){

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
    var objs = new Array(4); for (var _ci=0;_ci<4;_ci++){ var _c=cands[_ci]; objs[_ci]=aeSolveObjective(_c.bands,_c.total,errDb,weights,rc); }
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

  var contRes3 = aeTryCont(pick, pickObj);
  pick = contRes3.pick; pickObj = contRes3.obj;

  var contRes4 = aeTryCont(pick, pickObj);
  pick = contRes4.pick; pickObj = contRes4.obj;

  var _rmsIdx = null, _rmsIdxFreqs = null, _rmsIdxLen = -1, _rmsIdxCls = null;
  function aeRmsLocal(total){ var _rmsNeed = (_rmsIdx === null || _rmsIdxFreqs !== freqs || _rmsIdxLen !== freqs.length); if (!_rmsNeed){ for (var _rvi = 0; _rvi < freqs.length; _rvi++){ if ((freqs[_rvi] <= 10000) !== _rmsIdxCls[_rvi]){ _rmsNeed = true; break; } } } if (_rmsNeed){ var _rmsFl=freqs.length, _rmsK=0; _rmsIdx = new Array(_rmsFl); _rmsIdxCls = new Array(_rmsFl); for (var _ri=0; _ri<_rmsFl; _ri++){ var _rmsIn = (freqs[_ri]<=10000); _rmsIdxCls[_ri] = _rmsIn; if (_rmsIn) _rmsIdx[_rmsK++]=_ri; } _rmsIdx.length=_rmsK; _rmsIdxFreqs = freqs; _rmsIdxLen = _rmsFl; }  var s=0, c=_rmsIdx.length; for (var _rk=0; _rk<c; _rk++){ var _ri2=_rmsIdx[_rk]; var e=errDb[_ri2]-total[_ri2]; s+=e*e; }  return c? Math.sqrt(s/c) : 0; }

  var _pickRmsCache = null, _pickRmsFor = {}, _pickRmsSnap = null, _pickRmsErrSnap = null, _pickRmsFreqSnap = null;
  function pickRms(){ if (_pickRmsFor === pick.total && _pickRmsSnap && _pickRmsErrSnap && _pickRmsFreqSnap && _pickRmsSnap.length === pick.total.length && _pickRmsErrSnap.length === errDb.length && _pickRmsFreqSnap.length === freqs.length){ var _prOk = true; for (var _pri = 0; _pri < freqs.length; _pri++){ if (!Object.is(freqs[_pri], _pickRmsFreqSnap[_pri]) || !Object.is(errDb[_pri], _pickRmsErrSnap[_pri]) || !Object.is(pick.total[_pri], _pickRmsSnap[_pri])){ _prOk = false; break; } } if (_prOk) return _pickRmsCache; } _pickRmsCache = aeRmsLocal(pick.total); _pickRmsFor = pick.total; _pickRmsSnap = Array.isArray(pick.total) ? pick.total.slice() : null; _pickRmsErrSnap = Array.isArray(errDb) ? errDb.slice() : null; _pickRmsFreqSnap = Array.isArray(freqs) ? freqs.slice() : null; return _pickRmsCache; }
  var curRms = pickRms();
  if (!ssSkip(4)){
    var c5 = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
    ms += c5.ms;
    var o5 = aeSolveObjective(c5.bands, c5.total, errDb, weights, rc);
    if (o5 < pickObj && aeRmsLocal(c5.total) <= curRms){ pick = c5; pickObj = o5; }
    ssNote(c5, 4, pick === c5);
  }

  var c6Passes = (nBands <= 10) ? 4 : 8;
  if (!ssSkip(c6Passes)){
    var c6 = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, c6Passes, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
    ms += c6.ms;
    var o6 = aeSolveObjective(c6.bands, c6.total, errDb, weights, rc);
    if (o6 < pickObj && aeRmsLocal(c6.total) <= pickRms()){ pick = c6; pickObj = o6; }
    ssNote(c6, c6Passes, pick === c6);
  }

  if (nBands > 10 && !ssSkip(16)){
    var c7 = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 16, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
    ms += c7.ms;
    var o7 = aeSolveObjective(c7.bands, c7.total, errDb, weights, rc);
    if (o7 < pickObj && aeRmsLocal(c7.total) <= pickRms()){ pick = c7; pickObj = o7; }
    ssNote(c7, 16, pick === c7);
  }

  if (nBands > 10 && !ssSkip(16)){
    var c8 = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 16, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
    ms += c8.ms;
    var o8 = aeSolveObjective(c8.bands, c8.total, errDb, weights, rc);
    if (o8 < pickObj && aeRmsLocal(c8.total) <= pickRms()){ pick = c8; pickObj = o8; }
    ssNote(c8, 16, pick === c8);
  }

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

      var _r9c = (o9c < pickObj) ? aeRmsLocal(c9c.total) : 0;
      if (o9c < pickObj && _r9c <= pickRms() && _r9c < c9AfterRms){ pick = c9c; pickObj = o9c; }
      ssNote(c9c, 32, pick === c9c);
    }
  }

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

  if (nBands <= 10 && !ssSkip(8)){
    var c10 = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 8, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
    ms += c10.ms;
    var o10 = aeSolveObjective(c10.bands, c10.total, errDb, weights, rc);
    if (o10 < pickObj && aeRmsLocal(c10.total) <= pickRms()){ pick = c10; pickObj = o10; }
    ssNote(c10, 8, pick === c10);
  }

  if (nBands <= 10 && !ssSkip(8)){
    var c10b = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 8, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
    ms += c10b.ms;
    var o10b = aeSolveObjective(c10b.bands, c10b.total, errDb, weights, rc);
    if (o10b < pickObj && aeRmsLocal(c10b.total) <= pickRms()){ pick = c10b; pickObj = o10b; }
    ssNote(c10b, 8, pick === c10b);
  }

  if (nBands <= 10 && !ssSkip(4)){
    var c10d = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
    ms += c10d.ms;
    var o10d = aeSolveObjective(c10d.bands, c10d.total, errDb, weights, rc);
    if (o10d < pickObj && aeRmsLocal(c10d.total) <= pickRms()){ pick = c10d; pickObj = o10d; }
    ssNote(c10d, 4, pick === c10d);
  }

  if (nBands <= 10 && !ssSkip(4)){
    var c10e = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
    ms += c10e.ms;
    var o10e = aeSolveObjective(c10e.bands, c10e.total, errDb, weights, rc);
    if (o10e < pickObj && aeRmsLocal(c10e.total) <= pickRms()){ pick = c10e; pickObj = o10e; }
    ssNote(c10e, 4, pick === c10e);
  }

  if (nBands <= 10 && !ssSkip(4)){
    var c10f = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
    ms += c10f.ms;
    var o10f = aeSolveObjective(c10f.bands, c10f.total, errDb, weights, rc);
    if (o10f < pickObj && aeRmsLocal(c10f.total) <= pickRms()){ pick = c10f; pickObj = o10f; }
    ssNote(c10f, 4, pick === c10f);
  }

  if (nBands <= 10 && !ssSkip(4)){
    var c10g = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
    ms += c10g.ms;
    var o10g = aeSolveObjective(c10g.bands, c10g.total, errDb, weights, rc);
    if (o10g < pickObj && aeRmsLocal(c10g.total) <= pickRms()){ pick = c10g; pickObj = o10g; }
    ssNote(c10g, 4, pick === c10g);
  }

  if (nBands <= 10 && !ssSkip(4)){
    var c10h = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
    ms += c10h.ms;
    var o10h = aeSolveObjective(c10h.bands, c10h.total, errDb, weights, rc);
    if (o10h < pickObj && aeRmsLocal(c10h.total) <= pickRms()){ pick = c10h; pickObj = o10h; }
    ssNote(c10h, 4, pick === c10h);
  }

  if (nBands <= 10 && !ssSkip(4)){
    var c10i = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
    ms += c10i.ms;
    var o10i = aeSolveObjective(c10i.bands, c10i.total, errDb, weights, rc);
    if (o10i < pickObj && aeRmsLocal(c10i.total) <= pickRms()){ pick = c10i; pickObj = o10i; }
    ssNote(c10i, 4, pick === c10i);
  }

  if (nBands <= 10 && !ssSkip(4)){
    var c10j = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv);
    ms += c10j.ms;
    var o10j = aeSolveObjective(c10j.bands, c10j.total, errDb, weights, rc);
    if (o10j < pickObj && aeRmsLocal(c10j.total) <= pickRms()){ pick = c10j; pickObj = o10j; }
    ssNote(c10j, 4, pick === c10j);
  }

  if (nBands <= 10){
    var c10p = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.5, fsv);
    ms += c10p.ms;
    var o10p = aeSolveObjective(c10p.bands, c10p.total, errDb, weights, rc);
    if (o10p < pickObj && aeRmsLocal(c10p.total) <= pickRms()){ pick = c10p; pickObj = o10p; }
  }

  if (nBands <= 10){
    var c10q = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.25, fsv);
    ms += c10q.ms;
    var o10q = aeSolveObjective(c10q.bands, c10q.total, errDb, weights, rc);
    if (o10q < pickObj && aeRmsLocal(c10q.total) <= pickRms()){ pick = c10q; pickObj = o10q; }
  }

  if (nBands <= 10){
    var c10r = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.125, fsv);
    ms += c10r.ms;
    var o10r = aeSolveObjective(c10r.bands, c10r.total, errDb, weights, rc);
    if (o10r < pickObj && aeRmsLocal(c10r.total) <= pickRms()){ pick = c10r; pickObj = o10r; }
  }

  if (nBands <= 10){
    var c10s = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0625, fsv);
    ms += c10s.ms;
    var o10s = aeSolveObjective(c10s.bands, c10s.total, errDb, weights, rc);
    if (o10s < pickObj && aeRmsLocal(c10s.total) <= pickRms()){ pick = c10s; pickObj = o10s; }
  }

  if (nBands <= 10){
    var c10t = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.03125, fsv);
    ms += c10t.ms;
    var o10t = aeSolveObjective(c10t.bands, c10t.total, errDb, weights, rc);
    if (o10t < pickObj && aeRmsLocal(c10t.total) <= pickRms()){ pick = c10t; pickObj = o10t; }
  }

  if (nBands <= 10){
    var c10u = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.015625, fsv);
    ms += c10u.ms;
    var o10u = aeSolveObjective(c10u.bands, c10u.total, errDb, weights, rc);
    if (o10u < pickObj && aeRmsLocal(c10u.total) <= pickRms()){ pick = c10u; pickObj = o10u; }
  }

  if (nBands <= 10){
    var c10v = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0078125, fsv);
    ms += c10v.ms;
    var o10v = aeSolveObjective(c10v.bands, c10v.total, errDb, weights, rc);
    if (o10v < pickObj && aeRmsLocal(c10v.total) <= pickRms()){ pick = c10v; pickObj = o10v; }
  }

  if (nBands <= 10){
    var c10w = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.00390625, fsv);
    ms += c10w.ms;
    var o10w = aeSolveObjective(c10w.bands, c10w.total, errDb, weights, rc);
    if (o10w < pickObj && aeRmsLocal(c10w.total) <= pickRms()){ pick = c10w; pickObj = o10w; }
  }

  if (nBands <= 10){
    var c10x = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.001953125, fsv);
    ms += c10x.ms;
    var o10x = aeSolveObjective(c10x.bands, c10x.total, errDb, weights, rc);
    if (o10x < pickObj && aeRmsLocal(c10x.total) <= pickRms()){ pick = c10x; pickObj = o10x; }
  }

  var skipSSz = false;

  if (nBands <= 10){
    var c10y = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0009765625, fsv);
    ms += c10y.ms;
    var o10y = aeSolveObjective(c10y.bands, c10y.total, errDb, weights, rc);
    if (o10y < pickObj && aeRmsLocal(c10y.total) <= pickRms()){ pick = c10y; pickObj = o10y; }
    if (c10y.fixedPoint) skipSSz = true;
  }

  if (nBands <= 10 && !skipSSz){
    var c10z2 = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0009765625, fsv);
    ms += c10z2.ms;
    var o10z2 = aeSolveObjective(c10z2.bands, c10z2.total, errDb, weights, rc);
    if (o10z2 < pickObj && aeRmsLocal(c10z2.total) <= pickRms()){ pick = c10z2; pickObj = o10z2; }
    if (c10z2.fixedPoint) skipSSz = true;
  }

  if (nBands <= 10 && !skipSSz){
    var c10z3 = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0009765625, fsv);
    ms += c10z3.ms;
    var o10z3 = aeSolveObjective(c10z3.bands, c10z3.total, errDb, weights, rc);
    if (o10z3 < pickObj && aeRmsLocal(c10z3.total) <= pickRms()){ pick = c10z3; pickObj = o10z3; }
    if (c10z3.fixedPoint) skipSSz = true;
  }

  if (nBands <= 10 && !skipSSz){
    var c10z4 = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0009765625, fsv);
    ms += c10z4.ms;
    var o10z4 = aeSolveObjective(c10z4.bands, c10z4.total, errDb, weights, rc);
    if (o10z4 < pickObj && aeRmsLocal(c10z4.total) <= pickRms()){ pick = c10z4; pickObj = o10z4; }
    if (c10z4.fixedPoint) skipSSz = true;
  }

  if (nBands <= 10 && !skipSSz){
    var c10z5 = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0009765625, fsv);
    ms += c10z5.ms;
    var o10z5 = aeSolveObjective(c10z5.bands, c10z5.total, errDb, weights, rc);
    if (o10z5 < pickObj && aeRmsLocal(c10z5.total) <= pickRms()){ pick = c10z5; pickObj = o10z5; }
    if (c10z5.fixedPoint) skipSSz = true;
  }

  if (nBands <= 10 && !skipSSz){
    var c10z6 = aeSolveSingle(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0009765625, fsv);
    ms += c10z6.ms;
    var o10z6 = aeSolveObjective(c10z6.bands, c10z6.total, errDb, weights, rc);
    if (o10z6 < pickObj && aeRmsLocal(c10z6.total) <= pickRms()){ pick = c10z6; pickObj = o10z6; }
    if (c10z6.fixedPoint) skipSSz = true;
  }

  if (!anchorShelf && nBands > 10 && pickRms() > 0.50){
    var anchored = aeSolve(freqs, errDb, weights, nBands, true, fsv, seedBands);
    ms += anchored.ms;
    var oAnch = aeSolveObjective(anchored.bands, anchored.total, errDb, weights, rc);
    if (oAnch < pickObj && aeRmsLocal(anchored.total) <= pickRms()){ pick = anchored; pickObj = oAnch; }
  }

  if (!anchorShelf && nBands <= 10 && pickRms() > 0.50){
    var anchored10 = aeSolve(freqs, errDb, weights, nBands, true, fsv, seedBands);
    ms += anchored10.ms;
    var oAnch10 = aeSolveObjective(anchored10.bands, anchored10.total, errDb, weights, rc);
    if (oAnch10 < pickObj && aeRmsLocal(anchored10.total) <= pickRms()){ pick = anchored10; pickObj = oAnch10; }
  }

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

  for (var t1Pass=0; t1Pass<2; t1Pass++){
    var t1Accepted = false;
    if (!anchorShelf && nBands <= 10 && pickRms() > 0.50){
      var t1PeakF = 0, t1PeakR = 0, t1PeakAbs = 0;
      for (var t1GridI=0;t1GridI<freqs.length;t1GridI++) if (freqs[t1GridI]<=10000){ var t1Err = errDb[t1GridI]-pick.total[t1GridI]; var _t1Abs = Math.abs(t1Err); if (_t1Abs > t1PeakAbs){ t1PeakR = t1Err; t1PeakAbs = _t1Abs; t1PeakF = freqs[t1GridI]; } }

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

  if (AE_SHELF_CAP === 0){
    for (var t1cPass=0; t1cPass<2; t1cPass++){
      var t1cAccepted = false;
      if (!anchorShelf && nBands <= 10 && pickRms() > 0.50){
        var t1cPeakF = 0, t1cPeakR = 0, t1cPeakAbs = 0;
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

  if (AE_SHELF_CAP === 0){
    if (!anchorShelf && nBands <= 10 && pickRms() > 0.50){
      var t1dP = [{f:0,r:0},{f:0,r:0},{f:0,r:0}], _t1dA0=0, _t1dA1=0, _t1dA2=0;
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

  if (AE_SHELF_CAP === 0){
    for (var t1ePass=0; t1ePass<6; t1ePass++){
      var t1eAccepted = false;
      if (!anchorShelf && nBands <= 10 && pickRms() > 0.50){
      var t1eP = [{f:0,r:0},{f:0,r:0},{f:0,r:0},{f:0,r:0},{f:0,r:0}], _t1eA0=0, _t1eA1=0, _t1eA2=0, _t1eA3=0, _t1eA4=0;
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

  if (!seedBands && (typeof nBands!=="number" || !isFinite(nBands) || !(nBands >= 2)))
    throw new TypeError("aeSolve: nBands phai la so huu han >= 2 khi khong co seedBands");
  var fsv = (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : AE_FS;

  var is10 = !(nBands>10);
  var lamA = is10 ? null : 0.1, lamB = 0.3;
  var p0 = is10 ? 12 : 6, pHi = is10 ? 16 : 10;
  var rc = (is10 ? 0.02 : (nBands > 20 ? 0.03 : 0.06)) * (AE_RC_SCALE || 1);
  var bi = 0, i, pick, pickObj, pickLam, pickShelf;
  var ms = 0;
  var ss=0, cc=0;
  var rmsWin = 0;
  if (seedBands){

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
    var objs = new Array(4); for (var _ci=0;_ci<4;_ci++){ var _c=cands[_ci]; objs[_ci]=aeSolveObjective(_c.bands,_c.total,errDb,weights,rc); }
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

  var contRes3 = aeTryCont(pick, pickObj);
  pick = contRes3.pick; pickObj = contRes3.obj;

  var contRes4 = aeTryCont(pick, pickObj);
  pick = contRes4.pick; pickObj = contRes4.obj;

  var _rmsIdx = null, _rmsIdxFreqs = null, _rmsIdxLen = -1, _rmsIdxCls = null;
  function aeRmsLocal(total){ var _rmsNeed = (_rmsIdx === null || _rmsIdxFreqs !== freqs || _rmsIdxLen !== freqs.length); if (!_rmsNeed){ for (var _rvi = 0; _rvi < freqs.length; _rvi++){ if ((freqs[_rvi] <= 10000) !== _rmsIdxCls[_rvi]){ _rmsNeed = true; break; } } } if (_rmsNeed){ var _rmsFl=freqs.length, _rmsK=0; _rmsIdx = new Array(_rmsFl); _rmsIdxCls = new Array(_rmsFl); for (var _ri=0; _ri<_rmsFl; _ri++){ var _rmsIn = (freqs[_ri]<=10000); _rmsIdxCls[_ri] = _rmsIn; if (_rmsIn) _rmsIdx[_rmsK++]=_ri; } _rmsIdx.length=_rmsK; _rmsIdxFreqs = freqs; _rmsIdxLen = _rmsFl; }  var s=0, c=_rmsIdx.length; for (var _rk=0; _rk<c; _rk++){ var _ri2=_rmsIdx[_rk]; var e=errDb[_ri2]-total[_ri2]; s+=e*e; }  return c? Math.sqrt(s/c) : 0; }

  var _pickRmsCache = null, _pickRmsFor = {}, _pickRmsSnap = null, _pickRmsErrSnap = null, _pickRmsFreqSnap = null;
  function pickRms(){ if (_pickRmsFor === pick.total && _pickRmsSnap && _pickRmsErrSnap && _pickRmsFreqSnap && _pickRmsSnap.length === pick.total.length && _pickRmsErrSnap.length === errDb.length && _pickRmsFreqSnap.length === freqs.length){ var _prOk = true; for (var _pri = 0; _pri < freqs.length; _pri++){ if (!Object.is(freqs[_pri], _pickRmsFreqSnap[_pri]) || !Object.is(errDb[_pri], _pickRmsErrSnap[_pri]) || !Object.is(pick.total[_pri], _pickRmsSnap[_pri])){ _prOk = false; break; } } if (_prOk) return _pickRmsCache; } _pickRmsCache = aeRmsLocal(pick.total); _pickRmsFor = pick.total; _pickRmsSnap = Array.isArray(pick.total) ? pick.total.slice() : null; _pickRmsErrSnap = Array.isArray(errDb) ? errDb.slice() : null; _pickRmsFreqSnap = Array.isArray(freqs) ? freqs.slice() : null; return _pickRmsCache; }
  var curRms = pickRms();
  if (!ssSkip(4)){
    var c5 = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c5.ms;
    var o5 = aeSolveObjective(c5.bands, c5.total, errDb, weights, rc);
    if (o5 < pickObj && aeRmsLocal(c5.total) <= curRms){ pick = c5; pickObj = o5; }
    ssNote(c5, 4, pick === c5);
  }

  var c6Passes = (nBands <= 10) ? 4 : 8;
  if (!ssSkip(c6Passes)){
    var c6 = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, c6Passes, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c6.ms;
    var o6 = aeSolveObjective(c6.bands, c6.total, errDb, weights, rc);
    if (o6 < pickObj && aeRmsLocal(c6.total) <= pickRms()){ pick = c6; pickObj = o6; }
    ssNote(c6, c6Passes, pick === c6);
  }

  if (nBands > 10 && !ssSkip(16)){
    var c7 = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 16, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c7.ms;
    var o7 = aeSolveObjective(c7.bands, c7.total, errDb, weights, rc);
    if (o7 < pickObj && aeRmsLocal(c7.total) <= pickRms()){ pick = c7; pickObj = o7; }
    ssNote(c7, 16, pick === c7);
  }

  if (nBands > 10 && !ssSkip(16)){
    var c8 = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 16, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c8.ms;
    var o8 = aeSolveObjective(c8.bands, c8.total, errDb, weights, rc);
    if (o8 < pickObj && aeRmsLocal(c8.total) <= pickRms()){ pick = c8; pickObj = o8; }
    ssNote(c8, 16, pick === c8);
  }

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

      var _r9c = (o9c < pickObj) ? aeRmsLocal(c9c.total) : 0;
      if (o9c < pickObj && _r9c <= pickRms() && _r9c < c9AfterRms){ pick = c9c; pickObj = o9c; }
      ssNote(c9c, 32, pick === c9c);
    }
  }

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

  if (nBands <= 10 && !ssSkip(8)){
    var c10 = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 8, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c10.ms;
    var o10 = aeSolveObjective(c10.bands, c10.total, errDb, weights, rc);
    if (o10 < pickObj && aeRmsLocal(c10.total) <= pickRms()){ pick = c10; pickObj = o10; }
    ssNote(c10, 8, pick === c10);
  }

  if (nBands <= 10 && !ssSkip(8)){
    var c10b = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 8, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c10b.ms;
    var o10b = aeSolveObjective(c10b.bands, c10b.total, errDb, weights, rc);
    if (o10b < pickObj && aeRmsLocal(c10b.total) <= pickRms()){ pick = c10b; pickObj = o10b; }
    ssNote(c10b, 8, pick === c10b);
  }

  if (nBands <= 10 && !ssSkip(4)){
    var c10d = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c10d.ms;
    var o10d = aeSolveObjective(c10d.bands, c10d.total, errDb, weights, rc);
    if (o10d < pickObj && aeRmsLocal(c10d.total) <= pickRms()){ pick = c10d; pickObj = o10d; }
    ssNote(c10d, 4, pick === c10d);
  }

  if (nBands <= 10 && !ssSkip(4)){
    var c10e = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c10e.ms;
    var o10e = aeSolveObjective(c10e.bands, c10e.total, errDb, weights, rc);
    if (o10e < pickObj && aeRmsLocal(c10e.total) <= pickRms()){ pick = c10e; pickObj = o10e; }
    ssNote(c10e, 4, pick === c10e);
  }

  if (nBands <= 10 && !ssSkip(4)){
    var c10f = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c10f.ms;
    var o10f = aeSolveObjective(c10f.bands, c10f.total, errDb, weights, rc);
    if (o10f < pickObj && aeRmsLocal(c10f.total) <= pickRms()){ pick = c10f; pickObj = o10f; }
    ssNote(c10f, 4, pick === c10f);
  }

  if (nBands <= 10 && !ssSkip(4)){
    var c10g = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c10g.ms;
    var o10g = aeSolveObjective(c10g.bands, c10g.total, errDb, weights, rc);
    if (o10g < pickObj && aeRmsLocal(c10g.total) <= pickRms()){ pick = c10g; pickObj = o10g; }
    ssNote(c10g, 4, pick === c10g);
  }

  if (nBands <= 10 && !ssSkip(4)){
    var c10h = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c10h.ms;
    var o10h = aeSolveObjective(c10h.bands, c10h.total, errDb, weights, rc);
    if (o10h < pickObj && aeRmsLocal(c10h.total) <= pickRms()){ pick = c10h; pickObj = o10h; }
    ssNote(c10h, 4, pick === c10h);
  }

  if (nBands <= 10 && !ssSkip(4)){
    var c10i = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c10i.ms;
    var o10i = aeSolveObjective(c10i.bands, c10i.total, errDb, weights, rc);
    if (o10i < pickObj && aeRmsLocal(c10i.total) <= pickRms()){ pick = c10i; pickObj = o10i; }
    ssNote(c10i, 4, pick === c10i);
  }

  if (nBands <= 10 && !ssSkip(4)){
    var c10j = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, undefined, fsv, roonTrial);
    ms += c10j.ms;
    var o10j = aeSolveObjective(c10j.bands, c10j.total, errDb, weights, rc);
    if (o10j < pickObj && aeRmsLocal(c10j.total) <= pickRms()){ pick = c10j; pickObj = o10j; }
    ssNote(c10j, 4, pick === c10j);
  }

  if (nBands <= 10){
    var c10p = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.5, fsv, roonTrial);
    ms += c10p.ms;
    var o10p = aeSolveObjective(c10p.bands, c10p.total, errDb, weights, rc);
    if (o10p < pickObj && aeRmsLocal(c10p.total) <= pickRms()){ pick = c10p; pickObj = o10p; }
  }

  if (nBands <= 10){
    var c10q = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.25, fsv, roonTrial);
    ms += c10q.ms;
    var o10q = aeSolveObjective(c10q.bands, c10q.total, errDb, weights, rc);
    if (o10q < pickObj && aeRmsLocal(c10q.total) <= pickRms()){ pick = c10q; pickObj = o10q; }
  }

  if (nBands <= 10){
    var c10r = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.125, fsv, roonTrial);
    ms += c10r.ms;
    var o10r = aeSolveObjective(c10r.bands, c10r.total, errDb, weights, rc);
    if (o10r < pickObj && aeRmsLocal(c10r.total) <= pickRms()){ pick = c10r; pickObj = o10r; }
  }

  if (nBands <= 10){
    var c10s = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0625, fsv, roonTrial);
    ms += c10s.ms;
    var o10s = aeSolveObjective(c10s.bands, c10s.total, errDb, weights, rc);
    if (o10s < pickObj && aeRmsLocal(c10s.total) <= pickRms()){ pick = c10s; pickObj = o10s; }
  }

  if (nBands <= 10){
    var c10t = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.03125, fsv, roonTrial);
    ms += c10t.ms;
    var o10t = aeSolveObjective(c10t.bands, c10t.total, errDb, weights, rc);
    if (o10t < pickObj && aeRmsLocal(c10t.total) <= pickRms()){ pick = c10t; pickObj = o10t; }
  }

  if (nBands <= 10){
    var c10u = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.015625, fsv, roonTrial);
    ms += c10u.ms;
    var o10u = aeSolveObjective(c10u.bands, c10u.total, errDb, weights, rc);
    if (o10u < pickObj && aeRmsLocal(c10u.total) <= pickRms()){ pick = c10u; pickObj = o10u; }
  }

  if (nBands <= 10){
    var c10v = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0078125, fsv, roonTrial);
    ms += c10v.ms;
    var o10v = aeSolveObjective(c10v.bands, c10v.total, errDb, weights, rc);
    if (o10v < pickObj && aeRmsLocal(c10v.total) <= pickRms()){ pick = c10v; pickObj = o10v; }
  }

  if (nBands <= 10){
    var c10w = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.00390625, fsv, roonTrial);
    ms += c10w.ms;
    var o10w = aeSolveObjective(c10w.bands, c10w.total, errDb, weights, rc);
    if (o10w < pickObj && aeRmsLocal(c10w.total) <= pickRms()){ pick = c10w; pickObj = o10w; }
  }

  if (nBands <= 10){
    var c10x = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.001953125, fsv, roonTrial);
    ms += c10x.ms;
    var o10x = aeSolveObjective(c10x.bands, c10x.total, errDb, weights, rc);
    if (o10x < pickObj && aeRmsLocal(c10x.total) <= pickRms()){ pick = c10x; pickObj = o10x; }
  }

  var skipSSz = false;

  if (nBands <= 10){
    var c10y = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0009765625, fsv, roonTrial);
    ms += c10y.ms;
    var o10y = aeSolveObjective(c10y.bands, c10y.total, errDb, weights, rc);
    if (o10y < pickObj && aeRmsLocal(c10y.total) <= pickRms()){ pick = c10y; pickObj = o10y; }
    if (c10y.fixedPoint) skipSSz = true;
  }

  if (nBands <= 10 && !skipSSz){
    var c10z2 = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0009765625, fsv, roonTrial);
    ms += c10z2.ms;
    var o10z2 = aeSolveObjective(c10z2.bands, c10z2.total, errDb, weights, rc);
    if (o10z2 < pickObj && aeRmsLocal(c10z2.total) <= pickRms()){ pick = c10z2; pickObj = o10z2; }
    if (c10z2.fixedPoint) skipSSz = true;
  }

  if (nBands <= 10 && !skipSSz){
    var c10z3 = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0009765625, fsv, roonTrial);
    ms += c10z3.ms;
    var o10z3 = aeSolveObjective(c10z3.bands, c10z3.total, errDb, weights, rc);
    if (o10z3 < pickObj && aeRmsLocal(c10z3.total) <= pickRms()){ pick = c10z3; pickObj = o10z3; }
    if (c10z3.fixedPoint) skipSSz = true;
  }

  if (nBands <= 10 && !skipSSz){
    var c10z4 = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0009765625, fsv, roonTrial);
    ms += c10z4.ms;
    var o10z4 = aeSolveObjective(c10z4.bands, c10z4.total, errDb, weights, rc);
    if (o10z4 < pickObj && aeRmsLocal(c10z4.total) <= pickRms()){ pick = c10z4; pickObj = o10z4; }
    if (c10z4.fixedPoint) skipSSz = true;
  }

  if (nBands <= 10 && !skipSSz){
    var c10z5 = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0009765625, fsv, roonTrial);
    ms += c10z5.ms;
    var o10z5 = aeSolveObjective(c10z5.bands, c10z5.total, errDb, weights, rc);
    if (o10z5 < pickObj && aeRmsLocal(c10z5.total) <= pickRms()){ pick = c10z5; pickObj = o10z5; }
    if (c10z5.fixedPoint) skipSSz = true;
  }

  if (nBands <= 10 && !skipSSz){
    var c10z6 = aeSolveSingleB2(freqs, errDb, weights, nBands, pickLam, 4, rc, pickShelf, pick.bands, anchorShelf, 0.0009765625, fsv, roonTrial);
    ms += c10z6.ms;
    var o10z6 = aeSolveObjective(c10z6.bands, c10z6.total, errDb, weights, rc);
    if (o10z6 < pickObj && aeRmsLocal(c10z6.total) <= pickRms()){ pick = c10z6; pickObj = o10z6; }
    if (c10z6.fixedPoint) skipSSz = true;
  }

  if (!anchorShelf && nBands > 10 && pickRms() > 0.50){
    var anchored = aeSolveB2(freqs, errDb, weights, nBands, true, fsv, seedBands, roonTrial);
    ms += anchored.ms;
    var oAnch = aeSolveObjective(anchored.bands, anchored.total, errDb, weights, rc);
    if (oAnch < pickObj && aeRmsLocal(anchored.total) <= pickRms()){ pick = anchored; pickObj = oAnch; }
  }

  if (!anchorShelf && nBands <= 10 && pickRms() > 0.50){
    var anchored10 = aeSolveB2(freqs, errDb, weights, nBands, true, fsv, seedBands, roonTrial);
    ms += anchored10.ms;
    var oAnch10 = aeSolveObjective(anchored10.bands, anchored10.total, errDb, weights, rc);
    if (oAnch10 < pickObj && aeRmsLocal(anchored10.total) <= pickRms()){ pick = anchored10; pickObj = oAnch10; }
  }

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

  for (var t1Pass=0; t1Pass<2; t1Pass++){
    var t1Accepted = false;
    if (!anchorShelf && nBands <= 10 && pickRms() > 0.50){
      var t1PeakF = 0, t1PeakR = 0, t1PeakAbs = 0;
      for (var t1GridI=0;t1GridI<freqs.length;t1GridI++) if (freqs[t1GridI]<=10000){ var t1Err = errDb[t1GridI]-pick.total[t1GridI]; var _t1Abs = Math.abs(t1Err); if (_t1Abs > t1PeakAbs){ t1PeakR = t1Err; t1PeakAbs = _t1Abs; t1PeakF = freqs[t1GridI]; } }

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

  if (AE_SHELF_CAP === 0){
    for (var t1cPass=0; t1cPass<2; t1cPass++){
      var t1cAccepted = false;
      if (!anchorShelf && nBands <= 10 && pickRms() > 0.50){
        var t1cPeakF = 0, t1cPeakR = 0, t1cPeakAbs = 0;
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

  if (AE_SHELF_CAP === 0){
    if (!anchorShelf && nBands <= 10 && pickRms() > 0.50){
      var t1dP = [{f:0,r:0},{f:0,r:0},{f:0,r:0}], _t1dA0=0, _t1dA1=0, _t1dA2=0;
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

  if (AE_SHELF_CAP === 0){
    for (var t1ePass=0; t1ePass<6; t1ePass++){
      var t1eAccepted = false;
      if (!anchorShelf && nBands <= 10 && pickRms() > 0.50){
      var t1eP = [{f:0,r:0},{f:0,r:0},{f:0,r:0},{f:0,r:0},{f:0,r:0}], _t1eA0=0, _t1eA1=0, _t1eA2=0, _t1eA3=0, _t1eA4=0;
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

function aeCfMetrics(err, total, W, fr){
  var s0=0, c0=0, ss2=0, sw2=0, s3=0, c3=0, _mx0=0, _mx3=0, _mx2=0, _mw=0, _bad0=false, _bad3=false, _bad2=false;
  if (!Array.isArray(err) && !(ArrayBuffer.isView(err) && !(err instanceof DataView))) return { m0: NaN, m2: NaN, m3: NaN };
  var _n = err.length;
  if ((!Array.isArray(total) && !(ArrayBuffer.isView(total) && !(total instanceof DataView))) || (!Array.isArray(W) && !(ArrayBuffer.isView(W) && !(W instanceof DataView))) || (!Array.isArray(fr) && !(ArrayBuffer.isView(fr) && !(fr instanceof DataView))) || total.length < _n || W.length < _n || fr.length < _n) return { m0: NaN, m2: NaN, m3: NaN };
  for (var i=0;i<_n;i++){
    var _er = err[i], _to = total[i], _w0 = W[i], _f0 = fr[i];
    var e = (typeof _er === "number" && typeof _to === "number") ? _er - _to : NaN, f = typeof _f0 === "number" ? _f0 : NaN, _ee = e*e;
    var _ae = Math.abs(e);
    if (f>=20 && f<=10000){ s0+=_ee; c0++; if (_ae>_mx0) _mx0=_ae; if (!isFinite(e)) _bad0=true; }
    var w = (typeof _w0 === "number" && isFinite(_w0) && _w0 >= 0) ? _w0 : 0; ss2+=w*e*e; sw2+=w;
    if (!isFinite(e)) _bad2=true; else if (w>0 && _ae>_mx2) _mx2=_ae;
    if (w>_mw) _mw=w;
    if (f>=10000 && f<=20000){ s3+=_ee; c3++; if (_ae>_mx3) _mx3=_ae; if (!isFinite(e)) _bad3=true; }
  }
  var _m0 = c0?Math.sqrt(s0/c0):0, _m2 = sw2?Math.sqrt(ss2/sw2):0, _m3 = c3?Math.sqrt(s3/c3):0;
  var _need0 = c0>0 && !_bad0 && _mx0>0 && (!isFinite(_m0) || _m0===0);
  var _need3 = c3>0 && !_bad3 && _mx3>0 && (!isFinite(_m3) || _m3===0);
  var _need2 = _mw>0 && !_bad2 && _mx2>0 && (!isFinite(_m2) || _m2===0);
  if (_need0 || _need3 || _need2){
    var _ss0=0, _ss3=0, _sss2=0, _ssw2=0;
    for (var _j=0;_j<_n;_j++){
      var _e2 = err[_j] - total[_j], _f2 = typeof fr[_j] === "number" ? fr[_j] : NaN;
      if (_need0 && _f2>=20 && _f2<=10000){ var _r0=_e2/_mx0; _ss0+=_r0*_r0; }
      if (_need3 && _f2>=10000 && _f2<=20000){ var _r3=_e2/_mx3; _ss3+=_r3*_r3; }
      if (_need2){ var _w2 = (typeof W[_j] === "number" && isFinite(W[_j]) && W[_j] >= 0) ? W[_j] : 0, _r2=_e2/_mx2; _sss2+=(_w2/_mw)*_r2*_r2; _ssw2+=_w2/_mw; }
    }
    if (_need0) _m0=_mx0*Math.sqrt(_ss0/c0);
    if (_need3) _m3=_mx3*Math.sqrt(_ss3/c3);
    if (_need2) _m2=_mx2*Math.sqrt(_sss2/_ssw2);
  }
  return { m0: _m0, m2: _m2, m3: _m3 };
}
function aeSolveCF2(freqs, errDb, weights, nBands, anchorShelf, fs, seedBands, roonTrial){
  if (!roonTrial) return aeSolve(freqs, errDb, weights, nBands, anchorShelf, fs, seedBands);
  var _prevRoonOn = AE_ROON_ON; AE_ROON_ON = true;
  try { return aeSolveCF2Roon(freqs, errDb, weights, nBands, anchorShelf, fs, seedBands); }
  finally { AE_ROON_ON = _prevRoonOn; }
}
function aeSolveCF2Roon(freqs, errDb, weights, nBands, anchorShelf, fs, seedBands){
  var plain = aeSolve(freqs, errDb, weights, nBands, anchorShelf, fs, seedBands);

  AE_ROON_ON = false;
  var plainOld;
  try { plainOld = aeSolve(freqs, errDb, weights, nBands, anchorShelf, fs, seedBands); }
  finally { AE_ROON_ON = true; }
  if (aeCfMetrics(errDb, plainOld.total, weights, freqs).m0 <
      aeCfMetrics(errDb, plain.total, weights, freqs).m0) plain = plainOld;
  var mPl = aeCfMetrics(errDb, plain.total, weights, freqs);
  var nBeff = (seedBands && seedBands.length) ? seedBands.length : nBands;

  if ((seedBands || nBeff <= 10) && mPl.m3 < 5) return plain;
  var b2 = aeSolveB2(freqs, errDb, weights, nBands, anchorShelf, fs, seedBands, true);
  var mB2 = aeCfMetrics(errDb, b2.total, weights, freqs);
  if (mB2.m2 - mPl.m2 < -0.005 && mB2.m0 - mPl.m0 <= 0.005) return b2;
  return plain;
}

function aeSolveSeeded(freqs, errDb, weights, nBands, anchorShelf, fs, seedBands){
  return aeSolve(freqs, errDb, weights, nBands, anchorShelf, fs, seedBands);
}

function aeSolveSeededCF2(freqs, errDb, weights, nBands, anchorShelf, fs, seedBands, roonTrial){
  return aeSolveCF2(freqs, errDb, weights, nBands, anchorShelf, fs, seedBands, roonTrial);
}
function aeBuildSeed12(bands10){
  if (!bands10 || bands10.length !== 10) throw new Error("aeBuildSeed12: pick10 length unexpected: " + (bands10 && bands10.length));
  for (var _bv = 0; _bv < 10; _bv++){ var _bb = bands10[_bv]; if (!_bb || typeof _bb !== "object" || Array.isArray(_bb) || typeof _bb.type !== "string" || !_bb.type || typeof _bb.freq !== "number" || !isFinite(_bb.freq) || _bb.freq <= 0 || typeof _bb.gain !== "number" || !isFinite(_bb.gain) || typeof _bb.q !== "number" || !isFinite(_bb.q) || _bb.q <= 0) throw new TypeError("aeBuildSeed12: invalid band at index " + _bv); }
  var grid = new Array(10);
  for (var i = 0; i < 10; i++) grid[i] = 200 * Math.exp(i * 3.6888794541139363 / 9);
  var _logB = new Array(10), _useLog = true;
  for (var _bj = 0; _bj < bands10.length; _bj++){ var _bf = bands10[_bj].freq; if (!(_bf >= 1 && _bf <= 1e6)) _useLog = false; _logB[_bj] = Math.log(_bf); }
  var scored = new Array(10);
  for (var _gi = 0; _gi < 10; _gi++){
    var g = grid[_gi], d = Infinity, _lg = Math.log(g);
    if (_useLog){ for (var j = 0; j < 10; j++){ var _dd = Math.abs((_lg - _logB[j]) * 1.4426950408889634); if (_dd < d) d = _dd; } }
    else for (var j = 0; j < bands10.length; j++) d = Math.min(d, Math.abs(Math.log(g / bands10[j].freq) * 1.4426950408889634));
    scored[_gi] = { g: g, d: d };
  }
  var _sFin = true;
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
var aeWorkerInstance = null, aeWorkerSeq = 0, aeWorkerUrl = null;

var _aeWorkerInfoEl = $("aeWorkerInfo"), _btnQaAllEl = $("btnQaAll");
function aeSolveInWorker(freqs, errDb, weights, nBands, fs, cb, seedBands, roonTrial){
  var fsv = (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : AE_FS;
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
    }, 120000);
    handler = function(ev){
      if (!ev.data || ev.data.id !== id) return;
      if (done) return; done = true; clearTimeout(timer);
      if (aeWorkerUrl){ try { URL.revokeObjectURL(aeWorkerUrl); } catch (e){} aeWorkerUrl = null; }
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
  var err, W;
  if (Array.isArray(AE.freqs)){
    var _nfW = AE.freqs.length; err = new Array(_nfW); W = new Array(_nfW);
    for (var _iW=0;_iW<_nfW;_iW++){ var _fW=AE.freqs[_iW]; if (_fW===undefined && !(_iW in AE.freqs)) continue; err[_iW]=tf(_fW)-prep.sm[_iW]; W[_iW]=aeWeight(_fW); }
    if (Array.isArray(prep.nulls)){
      for (var _niW=0;_niW<prep.nulls.length;_niW++){ var _nlW=prep.nulls[_niW]; if (_nlW===undefined && !(_niW in prep.nulls)) continue;
        var _loW,_hiW; if (_nfW){ _loW=_nlW.fLo; _hiW=_nlW.fHi; }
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

var AE = {
  points:null, ptsN:null, name:"", rig:"711", source:"", phoneId:"",
  freqs: aeGridFreqs(), rawG:null, sm:null, tgtG:null,
  rawFn:null, smFn:null, tgtFn:null, nulls:[],
  show:{ raw:true, target:true, eq:true },
  last:null
};
var AE_RIGLBL = { "711":"IEC 60318-4 (711)", "5128":"B&K 5128", "other":"Rig khác / chưa rõ" };
var AE_TYPLBL = { lowshelf:"Low Shelf", peaking:"Peaking", highshelf:"High Shelf", lowpass:"Low Pass", highpass:"High Pass", bandpass:"Band Pass", notch:"Notch", allpass:"All Pass" };

function aeGridFn(vals){
  if ((!Array.isArray(vals) && !(ArrayBuffer.isView(vals) && !(vals instanceof DataView))) || vals.length < 2) throw new TypeError("aeGridFn: vals phai la mang so it nhat 2 phan tu");
  var _nP = vals.length, pairs = new Array(_nP);
  for (var _pi=0; _pi<_nP; _pi++){ var _v = vals[_pi]; if (typeof _v !== "number") throw new TypeError("aeGridFn: vals[" + _pi + "] phai la so"); pairs[_pi] = [AE.freqs[_pi], _v]; }
  var logF = new Array(_nP);
  var _sorted = true, _logOk = _nP >= 2, _prevF;
  for (var _li=0; _li<_nP; _li++){ var _pf = pairs[_li][0]; var _lf = Math.log(_pf); logF[_li] = _lf; if (_li > 0 && !(_prevF <= _pf)) _sorted = false; if (!isFinite(_lf)) _logOk = false; _prevF = _pf; }
  if (_logOk && !(logF[_nP-1] > logF[0])) _logOk = false;
  var _logSpan = _logOk ? (logF[_nP-1] - logF[0]) : 0;
  var _nM1 = _nP - 1;
  var _p0 = pairs[0], _pL = pairs[_nP-1], _logF0 = logF[0], _invSpan = _logOk ? (_nM1 / _logSpan) : 0, _useInv = _logOk && isFinite(_invSpan);
  return function(f){
    if (typeof f !== "number") return NaN;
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

var _aeSampFreqs = new Array(481), _aeSampLogF = new Array(481);
for (var _sf = 0; _sf <= 480; _sf++){ var _ff = 20*Math.exp(_sf*0.014440566261665526); _aeSampFreqs[_sf]=_ff; _aeSampLogF[_sf]=Math.log(_ff); }

var _aeSampCache = [];
function aeSamplePoints(sample){
  function _sampStore(pts){
    if (!_cacheable) return pts;
    var _k2 = sample.knots, _sn = [];
    if (Array.isArray(_k2)){ _sn = new Array(_k2.length * 2); for (var _i3 = 0; _i3 < _k2.length; _i3++){ var _p2 = _k2[_i3]; _sn[_i3 * 2] = _p2 && _p2[0]; _sn[_i3 * 2 + 1] = _p2 && _p2[1]; } }
    _aeSampCache.push({ s: sample, knots: sample.knots, pts: pts, snap: _sn }); if (_aeSampCache.length > 16) _aeSampCache.shift();
    var _out = new Array(pts.length); for (var _i4 = 0; _i4 < pts.length; _i4++) _out[_i4] = [pts[_i4][0], pts[_i4][1]];
    return _out;
  }
  var _cacheable = (sample !== null && (typeof sample === "object" || typeof sample === "function"));
  if (_cacheable){
    for (var _ci = 0; _ci < _aeSampCache.length; _ci++){
      var _ce = _aeSampCache[_ci];
      if (_ce.s === sample && _ce.knots === sample.knots && _ce.pts){
        var _sk = sample.knots, _snap = _ce.snap, _sOk = Array.isArray(_sk) && !!_snap && _snap.length === _sk.length * 2;
        if (_sOk){ for (var _si = 0; _si < _sk.length; _si++){ var _sp = _sk[_si]; if (!_sp || !Object.is(_snap[_si * 2], _sp[0]) || !Object.is(_snap[_si * 2 + 1], _sp[1])){ _sOk = false; break; } } }
        if (_sOk){ var _cp = new Array(_ce.pts.length); for (var _pi2 = 0; _pi2 < _ce.pts.length; _pi2++) _cp[_pi2] = [_ce.pts[_pi2][0], _ce.pts[_pi2][1]]; return _cp; }
      }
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
    var pts0 = new Array(481), _pn0 = 0;
    for (var k0 = 0; k0 <= 480; k0++){ var f0 = _aeSampFreqs[k0]; if (f0 > 20000) break; pts0[_pn0++] = [f0, aeInterp(sample.knots, f0)]; }
    pts0.length = _pn0;
    return _sampStore(pts0);
  }
  var n = knots.length;
  var logK = new Array(n);
  for (var i2 = 0; i2 < n; i2++) logK[i2] = Math.log(knots[i2][0]);
  var pts = new Array(481), _pn = 0;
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
  return _sampStore(pts);
}

var AE_SMOOTH_MODES = {
  psycho: function(f){ return f<6000 ? 1/6 : 1/12; },
  third: function(){ return 1/3; },
  sixth: function(){ return 1/6; },
  twelfth: function(){ return 1/12; }
};
var AE_SMOOTH_LBL = { psycho:"psychoacoustic (1/6–1/12 oct)", third:"1/3 octave", sixth:"1/6 octave", twelfth:"1/12 octave" };
var AE_SMOOTH_MODE = "psycho";
function aeCurrentSmoothMode(){ return (typeof AE_SMOOTH_MODE === "string" && Object.prototype.hasOwnProperty.call(AE_SMOOTH_MODES, AE_SMOOTH_MODE)) ? AE_SMOOTH_MODE : "psycho"; }

function aePrepare(pts, smoothMode){

  if (!Array.isArray(pts) || pts.length < 2) throw new TypeError("aePrepare: pts phải là mảng ít nhất 2 điểm [freqHz, dB]");
  for (var _pi = 0; _pi < pts.length; _pi++){
    var _p = pts[_pi];
    if (!_p || typeof _p[0] !== "number" || !isFinite(_p[0]) || _p[0] <= 0 || typeof _p[1] !== "number" || !isFinite(_p[1]))
      throw new TypeError("aePrepare: điểm đo không hợp lệ tại chỉ số " + _pi + " (cần freqHz hữu hạn > 0 và dB hữu hạn)");

    if (_pi > 0 && _p[0] <= pts[_pi - 1][0])
      throw new TypeError("aePrepare: tần số phải tăng nghiêm ngặt tại chỉ số " + _pi + " (pts chưa sắp hoặc trùng tần số)");
  }
  var norm = aeInterp(pts, 1000);

  var _npn = pts.length, ptsN = new Array(_npn);
  for (var _ni = 0; _ni < _npn; _ni++){ var _np = pts[_ni]; ptsN[_ni] = [_np[0], _np[1]-norm]; }
  var _fr = AE.freqs, _nfr = _fr.length, rawG = new Array(_nfr);

  var _frOk = _nfr > 0;
  for (var _ci = 0; _frOk && _ci < _nfr; _ci++){
    var _cf = _fr[_ci];
    if (!(_ci in _fr) || typeof _cf !== "number" || !isFinite(_cf) || (_ci > 0 && _cf < _fr[_ci-1])) _frOk = false;
  }
  if (_frOk){
    var _lo = 0, _lastF = ptsN[_npn-1][0], _lastV = ptsN[_npn-1][1], _firstF = ptsN[0][0], _firstV = ptsN[0][1];
    var _segLo = -1, _segF0 = 0, _segF1 = 0, _segR1 = 0, _segLogR1 = 0, _segV0 = 0, _segDV = 0;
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
  var sm = aeSmooth(rawG, AE.freqs, (typeof smoothMode === "string" && Object.prototype.hasOwnProperty.call(AE_SMOOTH_MODES, smoothMode)) ? AE_SMOOTH_MODES[smoothMode] : AE_SMOOTH_MODES.psycho);

  for (var _si = 0; _si < sm.length; _si++)
    if (!isFinite(sm[_si])) throw new TypeError("aePrepare: đường cong sau làm mượt không hữu hạn tại chỉ số " + _si + " (tràn số từ giá trị đo cực đoan)");
  var nulls = aeDetectNulls(ptsN);
  return { ptsN:ptsN, rawG:rawG, sm:sm, nulls:nulls };
}

function aeBassShelfShape(f){ if (typeof f !== "number") return NaN; return 0.5*(1 - Math.tanh(Math.log(f/180)*1.6029944898766262)); }

var _aePreserveGridCache = null;
function _aePreserveGrid(freqs){
  if (typeof AE === "undefined" || !AE || freqs !== AE.freqs) return null;
  var _pgc = _aePreserveGridCache;
  if (_pgc && _pgc.freqs === freqs && _pgc.fr && _pgc.fr.length === freqs.length){
    var _pgOk = true;
    for (var _pgi = 0; _pgi < freqs.length; _pgi++){ if (freqs[_pgi] !== _pgc.fr[_pgi]){ _pgOk = false; break; } }
    if (_pgOk) return _pgc;
  }
  var _xs = new Array(freqs.length), _shs = new Array(freqs.length);
  for (var _pi = 0; _pi < freqs.length; _pi++){ _xs[_pi] = Math.log(freqs[_pi]/1000)*1.4426950408889634; _shs[_pi] = aeBassShelfShape(freqs[_pi]); }
  _aePreserveGridCache = { freqs:freqs, fr:freqs.slice(), xs:_xs, shs:_shs };
  return _aePreserveGridCache;
}

function aePreserveFit(freqs, errDb, weights){
  if (!freqs || !errDb || typeof freqs.length!=="number" || typeof errDb.length!=="number") return { tilt:0, bass:0 };
  var _pg = _aePreserveGrid(freqs), _n = freqs.length, _xs = _pg ? _pg.xs : null, _shs = _pg ? _pg.shs : null;
  var sw=0, sx=0, sy=0, sxx=0, sxy=0, ss=0, sxs=0, i, w, x, sh, e;
  var bw=0, be=0, bx=0, bs=0;
  for (i=0;i<_n;i++){
    var _f = freqs[i];
    if (typeof _f==="number" && !(_f<500 || _f>8000)){
      e = errDb[i]; if (typeof e==="number" && isFinite(e)){
        w = weights ? weights[i] : 1; if (typeof w==="number" && (w>0) && isFinite(w)){
          x = _pg ? _xs[i] : Math.log(_f/1000)*1.4426950408889634; sh = _pg ? _shs[i] : aeBassShelfShape(_f);
          sw += w; sx += w*x; sy += w*e; sxx += w*x*x; sxy += w*x*e; ss += w*sh; sxs += w*x*sh;
        }
      }
    }
    if (typeof _f==="number" && !(_f<50 || _f>150)){
      e = errDb[i]; if (typeof e==="number" && isFinite(e)){
        w = weights ? weights[i] : 1; if (typeof w==="number" && (w>0) && isFinite(w)){
          x = _pg ? _xs[i] : Math.log(_f/1000)*1.4426950408889634; sh = _pg ? _shs[i] : aeBassShelfShape(_f);
          bw += w; be += w*e; bx += w*x; bs += w*sh;
        }
      }
    }
  }
  var denT = sw*sxx - sx*sx;
  if (!(sw>0) || !isFinite(denT) || Math.abs(denT) < 1e-12) return { tilt:0, bass:0 };
  var Te = (sw*sxy - sx*sy)/denT;
  var Tx = (sw*sxx - sx*sx)/denT;
  var Ts = (sw*sxs - sx*ss)/denT;
  if (!(bw>0)) return { tilt:0, bass:0 };
  var Be = be/bw, Bx = bx/bw, Bs = bs/bw;
  var det = Tx*Bs - Ts*Bx;
  if (!isFinite(det) || Math.abs(det) < 1e-6) return { tilt:0, bass:0 };
  var a = (Te*Bs - Ts*Be)/det, b = (Tx*Be - Te*Bx)/det;
  if (!isFinite(a)) a = 0; if (!isFinite(b)) b = 0;
  return { tilt:a, bass:b };
}

function aePreserveMeasure(freqs, curve, weights){
  if (!freqs || !curve || typeof freqs.length!=="number" || typeof curve.length!=="number") return { tilt:0, bass:0 };
  var _pg = _aePreserveGrid(freqs), _n = freqs.length, _xs = _pg ? _pg.xs : null;
  var sw=0, sx=0, sy=0, sxx=0, sxy=0, i, w, x, e;
  var bw=0, bs=0, _hasCurve = curve != null;
  for (i=0;i<_n;i++){
    var _f = freqs[i];
    if (typeof _f==="number" && !(_f<500 || _f>8000)){
      e = curve[i]; if (typeof e==="number" && isFinite(e)){
        w = weights ? weights[i] : 1; if (typeof w==="number" && (w>0) && isFinite(w)){
          x = _pg ? _xs[i] : Math.log(_f/1000)*1.4426950408889634;
          sw += w; sx += w*x; sy += w*e; sxx += w*x*x; sxy += w*x*e;
        }
      }
    }
    if (_hasCurve && typeof _f==="number" && !(_f<50 || _f>150)){
      e = curve[i]; if (typeof e==="number" && isFinite(e)){
        w = weights ? weights[i] : 1; if (typeof w==="number" && (w>0) && isFinite(w)){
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

function aePreservedTarget(targetId, adj, fit){
  if (!adj || typeof adj!=="object" || Array.isArray(adj) || !fit || typeof fit!=="object" || Array.isArray(fit)) throw new TypeError("aePreservedTarget: adj/fit phai la object");
  var _adjTilt=adj.tilt, _adjBass=adj.bass, _adjEar=adj.ear, _fitTilt=fit.tilt, _fitBass=fit.bass;
  if (!(typeof _adjTilt==="number" && isFinite(_adjTilt) && typeof _adjBass==="number" && isFinite(_adjBass) && typeof _adjEar==="number" && isFinite(_adjEar) && typeof _fitTilt==="number" && isFinite(_fitTilt) && typeof _fitBass==="number" && isFinite(_fitBass))) throw new TypeError("aePreservedTarget: adj.tilt/bass/ear va fit.tilt/bass phai la so huu han");
  var base = aeTargetCurve(targetId, 0, 0, _adjEar);
  function raw(f){
    var _x = Math.log(f/1000)*1.4426950408889634, _sh = aeBassShelfShape(f);
    return base(f) - _fitTilt*_x - _fitBass*_sh
      + _adjTilt*_x + _adjBass*_sh;
  }
  var at1k = raw(1000);
  return function(f){ return raw(f) - at1k; };
}

function aeCompute(prep, targetId, adj, nB, preserve, bestOf, fs){
  var out = aeComputeOnce(prep, targetId, adj, nB, preserve, fs);
  if (!bestOf || nB !== 10) return out;
  var fsv = (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : AE_FS;
  var out20 = aeComputeOnce(prep, targetId, adj, 20, preserve, fs);
  var o10 = aeSolveObjective(out.res.bands, out.res.total, out.err, out.weights);
  var o20 = aeSolveObjective(out20.res.bands, out20.res.total, out20.err, out20.weights);

  var win = (out20.errAfter < out.errAfter) ? out20 : out;
  var picked = (out20.errAfter < out.errAfter) ? 20 : 10;
  var o12 = null, ms12 = 0;
  try {

    var seed12 = aeBuildSeed12(out.res.bands);
    var S12 = aeComputeSetup(prep, targetId, adj, preserve);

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
var _aeSetupWCache = null;
function aeComputeSetup(prep, targetId, adj, preserve){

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

  var rangeInfo = null;
  if (adj && adj.range){
    var rgLo = Math.max(20, Math.min(20000, (typeof adj.range.lo === "number" ? adj.range.lo : 0) || 20));
    var rgHi = Math.max(20, Math.min(20000, (typeof adj.range.hi === "number" ? adj.range.hi : 0) || 20000));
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

  var nBadErr = 0; var _errN = err.length;
  for (var ei = 0; ei < _errN; ei++) if (!isFinite(err[ei])){ err[ei] = 0; W[ei] = 0; nBadErr++; }
  if (nBadErr) warnings.push(nBadErr + " điểm đo/target không hữu hạn (NaN/Infinity) đã bị loại khỏi hiệu chỉnh — kiểm tra lại file đo hoặc tai nghe đã chọn.");

  var gainCapInfo = (adj && typeof adj.gainCap==="number" && isFinite(adj.gainCap) && adj.gainCap > 0) ? adj.gainCap : null;
  if (gainCapInfo) warnings.push("Giới hạn gain mỗi band đang BẬT: ±"+gainCapInfo+" dB (kẹp sau solver; giới hạn cứng ±12 dB / ±8 dB trên 6 kHz, hoặc trần Roon ±24 dB khi Roon BẬT, vẫn áp dụng).");

  var cutOnlyInfo = (adj && adj.cutOnly) ? true : null;
  if (cutOnlyInfo) warnings.push("Chế độ chỉ cắt đang BẬT: band nào có gain dương sẽ bị đưa về 0 dB sau solver (không boost bất kỳ dải nào).");

  var deadbandInfo = (adj && typeof adj.deadband==="number" && isFinite(adj.deadband) && adj.deadband > 0) ? adj.deadband : null;
  if (deadbandInfo) warnings.push("Bỏ band nhỏ đang BẬT: band nào có |gain| < "+deadbandInfo+" dB sẽ bị đưa về 0 dB sau solver.");

  var gainRoundInfo = (adj && typeof adj.gainRound==="number" && isFinite(adj.gainRound) && adj.gainRound > 0) ? adj.gainRound : null;
  if (gainRoundInfo) warnings.push("Làm tròn gain đang BẬT: gain mỗi band sẽ được làm tròn về bội số "+gainRoundInfo+" dB sau solver.");

  var roonInfo = (adj && adj.roon) ? true : null;
  if (roonInfo) warnings.push("Chế độ Roon đang BẬT: solver giải ngay trong giới hạn Roon (F ≤ 22000 Hz, gain ±24 dB, Q ≤ 10) — band nào chạm trần Roon sẽ được liệt kê ở cảnh báo chạm giới hạn.");
  return { W:W, warnings:warnings, tf:tf, tgtG:tgtG, err:err, preserveInfo:preserveInfo, range:rangeInfo, gainCap:gainCapInfo, cutOnly:cutOnlyInfo, deadband:deadbandInfo, gainRound:gainRoundInfo, roon:roonInfo };
}

function aeRoonTypeSwap(bands, total, errDb, weights, fs){
  var out = { swapped: 0, total: total, details: [] };
  if (!Array.isArray(bands) || !total || total.length !== AE.freqs.length || !errDb || !weights) return out;
  var fsv = (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : AE_FS;
  var n = AE.freqs.length, m = bands.length;
  if (m < 3) return out;
  var tot = total.slice();
  function rmsOf(t){ var ea = new Array(n); for (var i = 0; i < n; i++) ea[i] = errDb[i] - t[i]; return aeRms(ea, AE.freqs); }

  var order = [];
  for (var bi = 0; bi < m; bi++){
    var b0 = bands[bi];
    if (!b0 || b0.type !== "peaking" || b0.freq === 31 || bi === 0 || bi === m - 1) continue;
    if (!isFinite(b0.gain) || !isFinite(b0.q) || !isFinite(b0.freq) || b0.q <= 0 || Math.abs(b0.gain) < 1) continue;
    order.push(bi);
  }
  for (var _osi = 1; _osi < order.length; _osi++){ var _ov = order[_osi], _ok = Math.abs(bands[_ov].gain), _osj = _osi - 1; while (_osj >= 0 && Math.abs(bands[order[_osj]].gain) < _ok){ order[_osj + 1] = order[_osj]; _osj--; } order[_osj + 1] = _ov; }
  for (var oi = 0; oi < order.length; oi++){
    var idx = order[oi], b = bands[idx];
    var oldCurve = aeBandCurve(b, AE.freqs, fsv);
    var gMax = 24;
    var qMax = 10;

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

    var x0 = [b.gain, Math.log(b.q)*1.4426950408889634];
    var simp = [x0.slice(), [x0[0] + 1.5, x0[1]], [x0[0], x0[1] + 0.30]];
    var vals = [evalTrial(simp[0]), evalTrial(simp[1]), evalTrial(simp[2])];
    var v = [vals[0].obj, vals[1].obj, vals[2].obj];
    for (var it = 0; it < 60; it++){
      var o = [0, 1, 2]; if (v[0] - v[1] > 0){ o[0] = 1; o[1] = 0; } if (v[o[1]] - v[2] > 0){ o[2] = o[1]; if (v[o[0]] - v[2] > 0){ o[1] = o[0]; o[0] = 2; } else o[1] = 2; }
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
      return vals[_bi];
    }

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
      var vals = [evalPass(simp[0]), evalPass(simp[1])];
      var v = [vals[0].obj, vals[1].obj];
      for (var it = 0; it < 40; it++){
        var o = (v[0] - v[1] > 0) ? [1, 0] : [0, 1];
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
      var vals = [evalNotch(simp[0]), evalNotch(simp[1]), evalNotch(simp[2])];
      var v = [vals[0].obj, vals[1].obj, vals[2].obj];
      for (var it = 0; it < 60; it++){
        var o = [0, 1, 2]; if (v[0] - v[1] > 0){ o[0] = 1; o[1] = 0; } if (v[o[1]] - v[2] > 0){ o[2] = o[1]; if (v[o[0]] - v[2] > 0){ o[1] = o[0]; o[0] = 2; } else o[1] = 2; }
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

    var rmsBefore = rmsOf(tot);
    var candLo = tryShelf("lowshelf");
    var candHi = tryShelf("highshelf");
    var _rHi = rmsOf(candHi.total), _rLo = rmsOf(candLo.total);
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
      out.details.push({ index: idx, type: best.band.type, freq: b.freq, gain: best.band.gain, q: best.band.q, slope: (best.band.type === "lowpass" || best.band.type === "highpass") ? 12 : 0, rmsBefore: rmsBefore, rmsAfter: rmsAfter });
    }
  }
  out.total = tot;
  return out;
}
function aeComputeFinish(prep, S, res, fs){
  var fsv = (typeof fs === "number" && isFinite(fs) && fs > 0) ? fs : AE_FS;
  var warnings = S.warnings.slice(), err = S.err;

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

  var nSwapped = 0;

  if (S.range){
    var nRanged = 0, rEdge = Math.pow(2, 1/24), _rLo = S.range.lo / rEdge, _rHi = S.range.hi * rEdge, _rBands = res.bands;
    for (var _rBi = 0, _rNb = _rBands.length; _rBi < _rNb; _rBi++){
      var _rb = _rBands[_rBi]; if (_rb === undefined && !(_rBi in _rBands)) continue;
      if ((_rb.freq < _rLo || _rb.freq > _rHi) && _rb.gain !== 0){ _rb.gain = 0; nRanged++; }
    }
    if (nRanged) warnings.push("Đã vô hiệu hoá "+nRanged+" band có tần số trung tâm ngoài dải sửa "+Math.round(S.range.lo)+"–"+Math.round(S.range.hi)+" Hz.");
  }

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

  if (S.cutOnly){
    var nCut = 0, _uBands = res.bands;
    for (var _uBi = 0, _uNb = _uBands.length; _uBi < _uNb; _uBi++){ var _ub = _uBands[_uBi]; if (_ub === undefined && !(_uBi in _uBands)) continue; if (_ub.gain > 0){ _ub.gain = 0; nCut++; } }
    if (nCut) warnings.push("Đã đưa "+nCut+" band có gain dương về 0 dB (chế độ chỉ cắt đang bật).");
  }

  if (S.deadband){
    var nDb = 0, _db = S.deadband, _dBands = res.bands;
    for (var _dBi = 0, _dNb = _dBands.length; _dBi < _dNb; _dBi++){ var _dbb = _dBands[_dBi]; if (_dbb === undefined && !(_dBi in _dBands)) continue; if (_dbb.gain !== 0 && Math.abs(_dbb.gain) < _db){ _dbb.gain = 0; nDb++; } }
    if (nDb) warnings.push("Đã bỏ "+nDb+" band có |gain| < "+S.deadband+" dB (bỏ band nhỏ đang bật).");
  }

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

  var nRoon = 0;
  if (S.roon){
    var _oBands = res.bands;
    for (var _oBi = 0, _oNb = _oBands.length; _oBi < _oNb; _oBi++){
      var _ob = _oBands[_oBi]; if (_ob === undefined && !(_oBi in _oBands)) continue;
      var ch = "";
      if (_ob.freq > 22000){ ch += "F "+fmtFreqFull(_ob.freq)+" → 22000 Hz"; _ob.freq = 22000; }
      if (_ob.gain > 24){ ch += (ch ? ", " : "")+"gain "+fmtDb(_ob.gain)+" → "+fmtDb(24)+" dB"; _ob.gain = 24; }
      else if (_ob.gain < -24){ ch += (ch ? ", " : "")+"gain "+fmtDb(_ob.gain)+" → "+fmtDb(-24)+" dB"; _ob.gain = -24; }
      if (_ob.q > 10){ ch += (ch ? ", " : "")+"Q "+(+_ob.q).toFixed(2)+" → "+(10).toFixed(2); _ob.q = 10; }
      if (ch){ nRoon++; warnings.push("Band "+(_oBi+1)+" vượt giới hạn Roon — đã kẹp: "+ch+"."); }
    }
  }

  var _finMod = !!nullBoost || (S.roon && nSwapped > 0) || (S.range && nRanged > 0) || (S.gainCap && nCapped > 0) || (S.cutOnly && nCut > 0) || (S.deadband && nDb > 0) || (S.gainRound && nRnd > 0) || (S.roon && nRoon > 0);
  if (_finMod || !res.total || res.total.length !== AE.freqs.length || !Array.isArray(res.bands)) res.total = aeTotalCurve(res.bands, AE.freqs, fsv);

  var _wTHz = AE_LIMITS.trebleHz, _wGainMax = S.roon ? 24 : AE_LIMITS.gainMax, _wTrebleGainMax = S.roon ? 24 : AE_LIMITS.trebleGainMax, _wQMax = S.roon ? 10 : AE_LIMITS.qMax, _wTrebleQMax = S.roon ? 10 : AE_LIMITS.trebleQMax, _wBands = res.bands;
  for (var bi = 0, _wNb = _wBands.length; bi < _wNb; bi++){
    var b = _wBands[bi]; if (b === undefined && !(bi in _wBands)) continue;
    var gMax = b.freq>_wTHz ? _wTrebleGainMax : _wGainMax;
    var qMax = b.freq>_wTHz ? _wTrebleQMax : _wQMax;
    if (Math.abs(b.gain) >= gMax-0.02) warnings.push("Band "+(bi+1)+" ("+fmtFreq(b.freq)+"): gain chạm giới hạn "+(S.roon ? "Roon ±24 dB" : (b.freq>AE_LIMITS.trebleHz ? "±8 dB trên 6 kHz" : "toàn cục ±12 dB"))+" — correction bị giới hạn tại đây.");
    if (b.q >= qMax-0.02) warnings.push("Band "+(bi+1)+" ("+fmtFreq(b.freq)+"): Q chạm giới hạn "+qMax+((!S.roon && b.freq>AE_LIMITS.trebleHz) ? " trên 6 kHz" : "")+" — correction bị giới hạn tại đây.");
  }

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

  var res = aeSolveCF2(AE.freqs, S.err, S.W, nB, undefined, fsv, undefined, S.roon);
  return aeComputeFinish(prep, S, res, fsv);
}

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

var AE_LOCKED_BANDS = [];
var AE_APPLY_REFUSED = null;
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

  if (typeof AE_LOCKED_BANDS !== "undefined" && AE_LOCKED_BANDS && AE_LOCKED_BANDS.length){
    var _lg = aeApplyLockedGuard(resBands, AE_LOCKED_BANDS);
    if (_lg.refused){ AE_APPLY_REFUSED = _lg.reason; return null; }
    resBands = _lg.bands; AE_APPLY_REFUSED = null;
  }

  if (resBands.length > bands.length && typeof setBandCount === "function") setBandCount(resBands.length > 20 ? 31 : 20);
  var rb = resBands;
  if (rb.length > bands.length && typeof console !== "undefined" && console.warn) console.warn("aeApplyToEngine: solver trả "+rb.length+" band nhưng engine chỉ có "+bands.length+" slot (đang tách kênh? setBandCount bị chặn) — không gộp band; ánh xạ chỉ số có thể ghi đè slot áp chót.");
  var n = rb.length, idx, nP = n-2, j, last = bands.length - 1, _idxLast = 0, _ik = 1;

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
var _aeSigTargetEl = $("aeTarget"), _aeSigBandsEl = $("aeBands"), _aeSigPreserveEl = $("aePreserveChar"), _aeSigSmoothEl = $("aeSmoothSel");
var _aeAdjTiltEl = $("aeTilt"), _aeAdjBassEl = $("aeBass"), _aeAdjEarEl = $("aeEar"), _aeAdjRangeOnEl = $("aeRangeOn"), _aeAdjRangeLoEl = $("aeRangeLo"), _aeAdjRangeHiEl = $("aeRangeHi"), _aeAdjGainCapEl = $("aeGainCapSel"), _aeAdjCutOnlyEl = $("aeCutOnly"), _aeAdjDeadbandEl = $("aeDeadbandSel"), _aeAdjRoundEl = $("aeRoundSel"), _aeAdjRoonEl = $("roonModeBtn");
function aeAdj(){
  var _aeAdjNum = function(v){ if (typeof v !== "string") return NaN; var t = v.trim(); if (!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(t)) return NaN; return Number(t); };
  var a = { tilt: _aeAdjNum(_aeAdjTiltEl.value), bass: _aeAdjNum(_aeAdjBassEl.value), ear: _aeAdjNum(_aeAdjEarEl.value) };
  if (!isFinite(a.tilt)) a.tilt = 0;
  if (!isFinite(a.bass)) a.bass = 0;
  if (!isFinite(a.ear)) a.ear = 0;
  try {
    var rOn = _aeAdjRangeOnEl;
    if (rOn && rOn.checked){
      var rLo2 = _aeAdjNum(_aeAdjRangeLoEl.value), rHi2 = _aeAdjNum(_aeAdjRangeHiEl.value);
      if (isFinite(rLo2) && isFinite(rHi2)) a.range = { lo:rLo2, hi:rHi2 };
    }
  } catch (e) {}
  try {
    var gc = _aeAdjGainCapEl;
    if (gc){
      var gv = _aeAdjNum(gc.value);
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
      var dv = _aeAdjNum(db.value);
      if (isFinite(dv) && dv > 0) a.deadband = dv;
    }
  } catch (e) {}
  try {
    var rd = _aeAdjRoundEl;
    if (rd){
      var rv = _aeAdjNum(rd.value);
      if (isFinite(rv) && rv > 0) a.gainRound = rv;
    }
  } catch (e) {}
  try {
    var rm = _aeAdjRoonEl;
    if (rm && rm.getAttribute("aria-pressed") === "true") a.roon = true;
  } catch (e) {}
  return a;
}
var _aeTargetNoteEl = $("aeTargetNote");
function aeUpdateTarget(){
  var id = _aeSigTargetEl.value, adj = aeAdj();
  var tf = aeTargetCurve(id, adj.tilt, adj.bass, adj.ear);
  AE.tgtFn = tf;
  if (Array.isArray(AE.freqs)){
    var _tgn = AE.freqs.length, _tgg = new Array(_tgn);
    for (var _tgi = 0; _tgi < _tgn; _tgi++){ var _tgf = AE.freqs[_tgi]; if (_tgf === undefined && !(_tgi in AE.freqs)) continue; _tgg[_tgi] = tf(_tgf); }
    AE.tgtG = _tgg;
  } else AE.tgtG = AE.freqs.map(tf);
  _aeTargetNoteEl.textContent = AE_TARGETS[id].note+". Target và đáp tuyến tai nghe đều chuẩn hoá 0 dB tại 1 kHz trước khi trừ nhau (correction = Target − đáp tuyến tai nghe).";
  drawGraph();
}
var _aeMeasRigEl = $("aeRig"), _aeMeasInfoEl = $("aeMeasInfo"), _aeLgRawTxtEl = $("lgRawTxt"), _aeErrEl = $("aeErr"), _aeBtnAutoEqEl = $("btnAutoEq"), _aeChipRawEl = $("chipRaw"), _aeChipTgtEl = $("chipTgt"), _aeChipEqEl = $("chipEq"), _aeLgRawEl = $("lgRaw"), _aeLgTgtEl = $("lgTgt"), _aeLgEqEl = $("lgEq"), _aeLayerNoteEl = $("aeLayerNote");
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
  _aeChipRawEl.disabled = false; _aeChipTgtEl.disabled = false; _aeChipEqEl.disabled = false;
  _aeLgRawEl.style.display = ""; _aeLgTgtEl.style.display = ""; _aeLgEqEl.style.display = "";
  _aeLayerNoteEl.textContent = "bấm để ẩn/hiện từng lớp";
  aeUpdateTarget();
}

var AE_PHONES = {};
var AE_PHONE_GROUPS = [
  { key:"db", label:"Tai nghe — dữ liệu đo thật từ AutoEq" },
  { key:"sample", label:"Tai nghe mẫu kiểm chứng — Giai đoạn 2" },
  { key:"user", label:"Tai nghe của bạn — thêm qua file đo" }
];

var _aePhoneCounts = null;
var _aePhoneCountEl = $("aePhoneCount");
function aePhoneCountLine(){
  var el = _aePhoneCountEl; if (!el) return;
  if (!_aePhoneCounts){
    var _c = { db:0, sample:0, user:0 };
    var _ks = Object.keys(AE_PHONES); for (var _ki = 0; _ki < _ks.length; _ki++){ var _g = AE_PHONES[_ks[_ki]].group; _c[_g] = (_c[_g]||0)+1; }
    _aePhoneCounts = _c;
  }
  var n = _aePhoneCounts;
  var tot = n.db + n.sample + n.user;
  el.textContent = "Danh sách tai nghe hiện có: "+tot+" mục — "+n.db+" tai nghe dữ liệu đo thật (kho AutoEq đóng gói trong app, đã qua kiểm định) · "+n.sample+" tai nghe mẫu kiểm chứng (Giai đoạn 2) · "+n.user+" tai nghe bạn đã thêm. Danh sách có sẵn ngay khi mở trang và được giữ nguyên sau mỗi lần chạy kiểm chứng/QA.";
}

var AE_REG_BULK = false;
function aeRenderPhoneSelect(){
  aePhoneCountLine();
  if (!AE_REG_BULK) aeRenderStepResults();
}

var _aeStepCache = new Map();
var _aeStepQCache = new Map();
function aeNormQ(s){
  if (typeof s !== "string") return "";
  if (typeof s === "string" && /^[a-z0-9]+( [a-z0-9]+)*$/.test(s)) return s;
  return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/[^a-z0-9]+/g, " ").trim();
}

function aeStepScore(q, name){
  var _qe;
  if (typeof q === "string"){
    _qe = _aeStepQCache.get(q);
    if (!_qe){
      var _Q0 = aeNormQ(q);
      _qe = { Q: _Q0, qc: _Q0.replace(/ /g, ""), qtoks: _Q0.split(" ") };
      _aeStepQCache.set(q, _qe); if (_aeStepQCache.size > 1024) _aeStepQCache.delete(_aeStepQCache.keys().next().value);
    }
  } else {
    var _Qn = aeNormQ(q);
    _qe = { Q: _Qn, qc: _Qn.replace(/ /g, ""), qtoks: _Qn.split(" ") };
  }
  var Q = _qe.Q;
  var _nk = typeof name === "string" ? name : "";
  var _ce = _aeStepCache.get(_nk);
  if (!_ce){
    var _N0 = aeNormQ(_nk);
    _ce = { N: _N0, nc: _N0.replace(/ /g, ""), toks: _N0.split(" ") };
    _aeStepCache.set(_nk, _ce); if (_aeStepCache.size > 8192) _aeStepCache.delete(_aeStepCache.keys().next().value);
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

function aePhoneMeta(p){
  if (!p || typeof p !== "object") return "Tai nghe bạn thêm qua file đo";
  var _e = p.entry;
  if (p.group === "db" && _e && typeof _e === "object" && typeof _e.brand === "string" && typeof _e.type === "string" && typeof _e.rigLabel === "string" && typeof _e.source === "string") return _e.brand + " · " + _e.type + " · rig " + _e.rigLabel + " · nguồn đo: " + _e.source + " — dữ liệu đo thật";
  if (p.group === "sample") return "Mẫu kiểm chứng Giai đoạn 2 — đường cong nhân tạo để nghiệm thu solver, không phải tai nghe thật";
  return "Tai nghe bạn thêm qua file đo";
}

var _aeStepSortedCache = null;
function _aeStepSortedList(keys){
  if (!Array.isArray(keys)) return [];
  var c = _aeStepSortedCache;
  if (c && c.keys.length === keys.length){
    var ok = true;
    for (var i = 0; i < keys.length; i++){
      var k = keys[i];
      if (c.keys[i] !== k){ ok = false; break; }
      var _p = AE_PHONES[k];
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

var _aeStepResultsEl = $("aePhoneResults"), _aeStepSearchEl = $("aePhoneSearch"), _aeStepSelEl = $("aePhoneSel"), _aeStepFileEl = $("aeFile");
function aeRenderStepResults(){
  var box = _aeStepResultsEl; if (!box) return;
  var si = _aeStepSearchEl;
  var q = si ? si.value.trim() : "";

  var cur = AE_PHONES[AE.phoneId];
  if (cur && q === cur.name) q = "";
  var keys = Object.keys(AE_PHONES);
  var list;
  if (q){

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
    for (var _ti120 = 0; _ti120 < _tn120; _ti120++) list[_ti120] = _top120[_ti120].p;
  } else {
    list = _aeStepSortedList(keys);
    if (cur){ var ci = list.indexOf(cur);  if (ci > 0 && list.length > 1000){ var _nl = new Array(120); _nl[0] = cur; var _nj = 1; for (var _ni = 0; _nj < 120; _ni++){ if (_ni !== ci) _nl[_nj++] = list[_ni]; } list = _nl; } else { if (ci > 0){ list.splice(ci, 1); list.unshift(cur); } list = list.slice(0, 120); } }
    else list = list.slice(0, 120);
  }
  box.innerHTML = "";
  if (!list.length){
    box.innerHTML = '<p class="note" style="margin:4px 0">Không thấy tai nghe khớp “' + (q.indexOf("<") < 0 ? q : q.replace(/</g, "&lt;")) + '” /* vong tu dong 01:43 nhom A: escape "<" q thong bao khong khop aeRenderStepResults -> indexOf shortcut khi khong co "<" (q luon la chuoi tu si.value.trim() hoac "", truy van that khong chua "<"), chuoi innerHTML giong tung ky tu */ — thử gõ ngắn hơn (ví dụ chỉ hãng + số model), hoặc thêm tai nghe của bạn qua file đo bên dưới.</p>';
    return;
  }
  if (Array.isArray(list)){
    for (var _li=0,_ln=list.length;_li<_ln;_li++){ let p=list[_li]; if (p===undefined && !(_li in list)) continue;
    var b = document.createElement("button");
    b.type = "button"; b.className = "dbitem";
    if (AE.phoneId === p.id){ b.style.borderColor = "var(--amber)"; b.classList.add("sel"); }
    var _nm = p.name; _nm = (typeof _nm === "string" && _nm.indexOf("<") < 0) ? _nm : _nm.replace(/</g, "&lt;");
    var _mt = aePhoneMeta(p); if (_mt.indexOf("<") >= 0) _mt = _mt.replace(/</g, "&lt;");
    b.innerHTML = '<span><span class="nm">' + _nm + '</span><span class="mt">' + _mt + '</span></span><span class="rigbadge">' + (p.rig === "5128" ? "B&K 5128" : p.rig === "711" ? "711" : "rig khác") + '</span>';
    b.addEventListener("click", function(){ aeSelectPhone(p.id); var f = _aeStepFileEl; if (f) f.value = ""; });
    box.appendChild(b);
    }
  } else list.forEach(function(p){
    var b = document.createElement("button");
    b.type = "button"; b.className = "dbitem";
    if (AE.phoneId === p.id){ b.style.borderColor = "var(--amber)"; b.classList.add("sel"); }
    var _nm = p.name; _nm = (typeof _nm === "string" && _nm.indexOf("<") < 0) ? _nm : _nm.replace(/</g, "&lt;");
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
  var _nm2 = p.name; _nm2 = (typeof _nm2 === "string" && _nm2.indexOf("<") < 0) ? _nm2 : _nm2.replace(/</g, "&lt;");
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
  if (!p || typeof p !== "object") return null;
  if (Array.isArray(p.points)) return p.points;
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

(function aeInit(){
  if (Array.isArray(AE_SAMPLES)){
    for (var _si=0,_sn=AE_SAMPLES.length;_si<_sn;_si++){ var s=AE_SAMPLES[_si]; if (s===undefined && !(_si in AE_SAMPLES)) continue;
      AE_PHONES["sample:"+s.id] = { id:"sample:"+s.id, name:s.name, rig:s.rig, group:"sample", entry:s }; }
  } else AE_SAMPLES.forEach(function(s){
    AE_PHONES["sample:"+s.id] = { id:"sample:"+s.id, name:s.name, rig:s.rig, group:"sample", entry:s };
  });
  var ts = _aeSigTargetEl;

  if (!ts.options.length){
    Object.keys(AE_TARGETS).forEach(function(k){ var o=document.createElement("option"); o.value=k; o.textContent=AE_TARGETS[k].name; ts.appendChild(o); });
  }
  ts.value = "harmanOE";
  _aeChipRawEl.classList.add("on"); _aeChipTgtEl.classList.add("on"); _aeChipEqEl.classList.add("on");
  aeRenderPhoneSelect();
  aeUpdateTarget();
})();
var _aePhoneSearchEl = $("aePhoneSearch");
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
      if (typeof _fn === "string"){ var _ft = _fn.slice(-4).toLowerCase(); nm = (_ft === ".csv" || _ft === ".txt") ? _fn.slice(0, -4) : _fn; }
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
var _aeTiltOutEl = $("aeTiltOut"), _aeBassOutEl = $("aeBassOut"), _aeEarOutEl = $("aeEarOut");
_aeAdjTiltEl.addEventListener("input", function(){ _aeTiltOutEl.textContent = parseFloat(this.value).toFixed(2)+" dB/oct"; scheduleAeTarget(); });
_aeAdjBassEl.addEventListener("input", function(){ _aeBassOutEl.textContent = parseFloat(this.value).toFixed(1)+" dB"; scheduleAeTarget(); });
_aeAdjEarEl.addEventListener("input", function(){ _aeEarOutEl.textContent = parseFloat(this.value).toFixed(1)+" dB"; scheduleAeTarget(); });
_aeChipRawEl.addEventListener("click", function(){ AE.show.raw = !AE.show.raw; this.classList.toggle("on", AE.show.raw); drawGraph(); });
_aeChipTgtEl.addEventListener("click", function(){ AE.show.target = !AE.show.target; this.classList.toggle("on", AE.show.target); drawGraph(); });
_aeChipEqEl.addEventListener("click", function(){ AE.show.eq = !AE.show.eq; this.classList.toggle("on", AE.show.eq); drawGraph(); });

var _aeOutRmsBEl = $("aeRmsB"), _aeOutRmsAEl = $("aeRmsA"), _aeOutRmsWEl = $("aeRmsW"), _aeOutRmsRangeEl = $("aeRmsRange"), _aeOutRedEl = $("aeRed"), _aeOutMsEl = $("aeMs"), _aeOutPreEl = $("aePre"), _aeOutUsedMeasEl = $("aeUsedMeas"), _aeOutUsedTgtEl = $("aeUsedTgt"), _aeOutPreserveResEl = $("aePreserveRes"), _aeOutResMetaEl = $("aeResMeta"), _aeOutBandTableEl = $("aeBandTable"), _aeOutWarnEl = $("aeWarn");
_aeBtnAutoEqEl.addEventListener("click", function(){
  if (!AE.points) return;
  var btn = this;
  if (btn.disabled) return;
  var prep = { ptsN:AE.ptsN, rawG:AE.rawG, sm:AE.sm, nulls:AE.nulls };
  var nB = parseInt(_aeSigBandsEl.value, 10);

  var bestOfAuto = (typeof AUTO !== "undefined" && AUTO.bestOfPending);
  if (typeof AUTO !== "undefined") AUTO.bestOfPending = false;
  function curSig(){ var _aeNm = AE.name; return typeof _aeNm === "string" ? _aeNm+"|"+_aeSigTargetEl.value+"|"+_aeAdjTiltEl.value+"|"+_aeAdjBassEl.value+"|"+_aeAdjEarEl.value+"|"+_aeSigBandsEl.value+"|"+_aeSigPreserveEl.checked+"|"+(_aeAdjRangeOnEl.checked ? 1 : 0)+"|"+_aeAdjRangeLoEl.value+"|"+_aeAdjRangeHiEl.value+"|"+_aeSigSmoothEl.value+"|"+displayFs : [_aeNm, _aeSigTargetEl.value, _aeAdjTiltEl.value, _aeAdjBassEl.value, _aeAdjEarEl.value, _aeSigBandsEl.value, _aeSigPreserveEl.checked, _aeAdjRangeOnEl.checked ? 1 : 0, _aeAdjRangeLoEl.value, _aeAdjRangeHiEl.value, _aeSigSmoothEl.value, displayFs].join("|"); }
  var sig = curSig();
  btn.disabled = true;
  var wi = _aeWorkerInfoEl;
  if (wi) wi.textContent = "Đang giải bằng Web Worker — giao diện vẫn dùng bình thường, không bị đơ…";
  var fsUsed = (typeof displayFs !== "undefined" && displayFs) ? displayFs : AE_FS;
  function applyOut(out){
  var idx = aeApplyToEngine(out.res.bands);
  if (idx === null){ var _rr = (typeof AE_APPLY_REFUSED === "string" && AE_APPLY_REFUSED) || "Band khóa không bảo toàn được — giữ nguyên EQ hiện tại."; if (wi) wi.textContent = _rr; btn.disabled = false; return; }
  aeSolvedFs = fsUsed;
  updateAll(true);
  AE.tgtG = out.tgtG;
  var red = out.errBefore>0 ? (1-out.errAfter/out.errBefore)*100 : 0;
  _aeOutRmsBEl.textContent = out.errBefore.toFixed(2);
  var _aeRmsAEl = _aeOutRmsAEl; _aeRmsAEl.textContent = out.errAfter.toFixed(2);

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

  var elW = _aeOutRmsWEl;
  if (elW && out.weights && out.err && out.res && out.res.total){
    var swW = 0, sbW = 0, saW = 0;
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

  if (Array.isArray(out.res.bands)){
    for (var k=0,_bnRows=out.res.bands.length;k<_bnRows;k++){ var b=out.res.bands[k]; if (b===undefined && !(k in out.res.bands)) continue;
      rows += "<tr><td>Band "+(k+1)+" → #"+(idx[k]+1)+"</td><td>"+AE_TYPLBL[b.type]+"</td><td>"+fmtFreqFull(b.freq)+"</td><td>"+fmtDb(b.gain)+" dB</td><td>"+b.q.toFixed(2)+"</td></tr>"; }
  } else out.res.bands.forEach(function(b, k){
    rows += "<tr><td>Band "+(k+1)+" → #"+(idx[k]+1)+"</td><td>"+AE_TYPLBL[b.type]+"</td><td>"+fmtFreqFull(b.freq)+"</td><td>"+fmtDb(b.gain)+" dB</td><td>"+b.q.toFixed(2)+"</td></tr>";
  });
  _aeOutBandTableEl.innerHTML = rows;
  AE.lastIdx = idx;
  var wl = _aeOutWarnEl;
  if (out.warnings.length){
    if (Array.isArray(out.warnings)){ var _wlHtml = "", _wn = out.warnings.length; for (var _wi = 0; _wi < _wn; _wi++){ var _w = out.warnings[_wi]; if (_w === undefined && !(_wi in out.warnings)) continue; _wlHtml += "<li>"+((typeof _w === "string" && _w.indexOf("<") < 0) ? _w : _w.replace(/</g,"&lt;"))+"</li>"; } wl.innerHTML = _wlHtml; }
    else wl.innerHTML = out.warnings.map(function(w){ return "<li>"+((typeof w === "string" && w.indexOf("<") < 0) ? w : w.replace(/</g,"&lt;"))+"</li>"; }).join("");
  } else {
    wl.innerHTML = '<li class="ok">Không có correction nào bị giới hạn hay bỏ qua trong lần chạy này — 0 vi phạm safety.</li>';
  }
  AE.last = out;
  }
  aeComputeAsync(prep, _aeSigTargetEl.value, aeAdj(), nB, !!_aeSigPreserveEl.checked, bestOfAuto, fsUsed, function(out){
    btn.disabled = false;

    if (curSig() !== sig){ btn.click(); return; }

    applyOut(out);
  });
});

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

(function(){
  var chk = _aeAdjCutOnlyEl;
  if (!chk) return;
  try { chk.checked = (window.localStorage.getItem("webAutoEq.cutonly.v1") === "1"); } catch (e) {}
  chk.addEventListener("change", function(){ try { window.localStorage.setItem("webAutoEq.cutonly.v1", chk.checked ? "1" : "0"); } catch (e) {} });
})();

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
var _aeSmoothInfoEl = $("aeSmoothInfo");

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
      smoothInfo();
    }
  });
})();

var _btnAeVerifyEl=$("btnAeVerify"), _aeV1El=$("aeV1"), _aeV1OkEl=$("aeV1Ok"), _aeV2El=$("aeV2"), _aeV2OkEl=$("aeV2Ok"), _aeV3El=$("aeV3"), _aeV3OkEl=$("aeV3Ok"), _aeV4El=$("aeV4"), _aeV4OkEl=$("aeV4Ok"), _aeV5El=$("aeV5"), _aeV5OkEl=$("aeV5Ok"), _aeV6El=$("aeV6"), _aeV6OkEl=$("aeV6Ok"), _aeV7El=$("aeV7"), _aeV7OkEl=$("aeV7Ok"), _aeV8El=$("aeV8"), _aeV8OkEl=$("aeV8Ok");
_btnAeVerifyEl.addEventListener("click", function(){
  var sA = AE_SAMPLES[0], sC = AE_SAMPLES[2];
  var outA = aeCompute(aePrepare(aeSamplePoints(sA)), "harmanOE", { tilt:0, bass:0, ear:0 }, 10);
  var redA = (1-outA.errAfter/outA.errBefore)*100;
  var okA = redA>=60 && outA.viol===0;
  _aeV1El.textContent = "RMS "+outA.errBefore.toFixed(4)+" → "+outA.errAfter.toFixed(4)+" dB (giảm "+redA.toFixed(1)+"%), vi phạm: "+outA.viol;
  _aeV1OkEl.innerHTML = okA ? '<span class="pass">ĐẠT</span>' : '<span class="fail">CHƯA ĐẠT</span>';
  var outC = aeCompute(aePrepare(aeSamplePoints(sC)), "harmanOE", { tilt:0, bass:0, ear:0 }, 10);
  var nlC = aePrepare(aeSamplePoints(sC)).nulls[0];
  var boostInNull, hasNullWarn;
  if (Array.isArray(outC.res.bands)){ boostInNull = false; for (var _biC = 0, _bnC = outC.res.bands.length; _biC < _bnC; _biC++){ var _bC = outC.res.bands[_biC]; if (_bC === undefined && !(_biC in outC.res.bands)) continue; if (nlC && _bC.gain > 0.5 && _bC.freq >= nlC.fLo && _bC.freq <= nlC.fHi){ boostInNull = true; break; } } }
  else boostInNull = outC.res.bands.some(function(b){ return nlC && b.gain>0.5 && b.freq>=nlC.fLo && b.freq<=nlC.fHi; });
  if (Array.isArray(outC.warnings)){ hasNullWarn = false; for (var _wiC = 0, _wnC = outC.warnings.length; _wiC < _wnC; _wiC++){ var _wC = outC.warnings[_wiC]; if (_wC === undefined && !(_wiC in outC.warnings)) continue; if (_wC.indexOf("Null hẹp") === 0){ hasNullWarn = true; break; } } }
  else hasNullWarn = outC.warnings.some(function(w){ return w.indexOf("Null hẹp")===0; });
  var okC = !!nlC && !boostInNull && hasNullWarn;
  _aeV2El.textContent = nlC ? ("phát hiện null tại "+Math.round(nlC.fc)+" Hz, sâu "+nlC.depth.toFixed(1)+" dB · band boost vào null: "+(boostInNull?"CÓ":"không")+" · warning: "+(hasNullWarn?"có":"không")) : "không phát hiện null";
  _aeV2OkEl.innerHTML = okC ? '<span class="pass">ĐẠT</span>' : '<span class="fail">CHƯA ĐẠT</span>';

  var msMax = Math.max(outA.res.ms, outC.res.ms);
  _aeV3El.textContent = "Mẫu A: "+Math.round(outA.res.ms)+" ms · Mẫu C: "+Math.round(outC.res.ms)+" ms";
  _aeV3OkEl.innerHTML = msMax<500 ? '<span class="pass">ĐẠT &lt; 500 ms</span>' : '<span class="fail">VƯỢT 500 ms</span>';
  var prepP = aePrepare(aeSamplePoints(sA));
  var outP = aeCompute(prepP, "harmanOE", { tilt:0, bass:0, ear:0 }, 10, true);
  var finP, wP;
  if (Array.isArray(prepP.sm) && Array.isArray(AE.freqs)){
    var _nsP=prepP.sm.length, _nfP=AE.freqs.length; finP=new Array(_nsP); wP=new Array(_nfP);
    if (_nsP===_nfP){ for (var _iP=0;_iP<_nsP;_iP++){ var _vP=prepP.sm[_iP], _fP=AE.freqs[_iP]; if (_vP!==undefined || (_iP in prepP.sm)) finP[_iP]=_vP+outP.res.total[_iP]; if (_fP!==undefined || (_iP in AE.freqs)) wP[_iP]=aeWeight(_fP); } }
    else { for (var _iP=0;_iP<_nsP;_iP++){ var _vP=prepP.sm[_iP]; if (_vP===undefined && !(_iP in prepP.sm)) continue; finP[_iP]=_vP+outP.res.total[_iP]; }
      for (var _iP2=0;_iP2<_nfP;_iP2++){ var _fP2=AE.freqs[_iP2]; if (_fP2===undefined && !(_iP2 in AE.freqs)) continue; wP[_iP2]=aeWeight(_fP2); } }
    if (Array.isArray(prepP.nulls)){
      for (var _niP=0;_niP<prepP.nulls.length;_niP++){ var _nlP=prepP.nulls[_niP]; if (_nlP===undefined && !(_niP in prepP.nulls)) continue;
        var _loP,_hiP; if (_nfP){ _loP=_nlP.fLo; _hiP=_nlP.fHi; }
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

  var out20 = aeCompute(prepP, "harmanOE", { tilt:0, bass:0, ear:0 }, 20);
  var act20;
  if (Array.isArray(out20.res.bands)){ act20 = 0; for (var _ai20 = 0, _an20 = out20.res.bands.length; _ai20 < _an20; _ai20++){ var _ab20 = out20.res.bands[_ai20]; if (_ab20 === undefined && !(_ai20 in out20.res.bands)) continue; if (Math.abs(_ab20.gain) >= 0.5) act20++; } }
  else act20 = out20.res.bands.filter(function(b){ return Math.abs(b.gain)>=0.5; }).length;
  var ok20 = out20.res.bands.length===20 && out20.errAfter<=outA.errAfter+1e-9 && act20>=15 && out20.viol===0;
  _aeV5El.textContent = "20 band · RMS "+out20.errBefore.toFixed(2)+" → "+out20.errAfter.toFixed(2)+" dB (10 band: "+outA.errAfter.toFixed(2)+" dB) · band |gain|≥0,5 dB: "+act20+"/20 · vi phạm: "+out20.viol+" · thời gian: "+Math.round(out20.res.ms)+" ms";
  _aeV5OkEl.innerHTML = ok20 ? '<span class="pass">ĐẠT</span>' : '<span class="fail">CHƯA ĐẠT</span>';

  try {
    var par6 = aeWorkerParityCheck();
    _aeV6El.textContent = "10 band: maxDiff " + par6.diff10 + " · 20 band: maxDiff " + par6.diff20 + " (yêu cầu === 0) · band: " + par6.bands10 + "/" + par6.bands20;
    _aeV6OkEl.innerHTML = par6.ok ? '<span class="pass">ĐẠT</span>' : '<span class="fail">CHƯA ĐẠT</span>';
  } catch (e6) {
    _aeV6El.textContent = "lỗi: " + e6.message;
    _aeV6OkEl.innerHTML = '<span class="fail">CHƯA ĐẠT</span>';
  }

  try {
    var prep7 = aePrepare(aeSamplePoints(AE_SAMPLES[0]));
    var tf7 = aeTargetCurve("harmanOE", 0, 0, 0);
    var err7, w7;
    if (Array.isArray(AE.freqs)){
      var _nf7 = AE.freqs.length; err7 = new Array(_nf7); w7 = new Array(_nf7);
      for (var _i7=0;_i7<_nf7;_i7++){ var _f7=AE.freqs[_i7]; if (_f7===undefined && !(_i7 in AE.freqs)) continue; err7[_i7]=tf7(_f7)-prep7.sm[_i7]; w7[_i7]=aeWeight(_f7); }
      if (Array.isArray(prep7.nulls)){
        for (var _ni7=0;_ni7<prep7.nulls.length;_ni7++){ var _nl7=prep7.nulls[_ni7]; if (_nl7===undefined && !(_ni7 in prep7.nulls)) continue;
          var _lo7,_hi7; if (_nf7){ _lo7=_nl7.fLo; _hi7=_nl7.fHi; }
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

  try {
    if (typeof UP === "undefined" || !UP.pure6) throw new Error("thiếu Khối 6");
    var fit8 = (function(){
      var p = UP.pure6.HARMAN_IE_13_DEFAULTS, se = 0, knots = AE_TARGETS.harmanIE.knots;
      if (Array.isArray(knots)){ for (var _ki8=0,_kn8=knots.length;_ki8<_kn8;_ki8++){ var _k8=knots[_ki8]; if (_k8===undefined && !(_ki8 in knots)) continue; var e = UP.pure6.harmanIe13EvalAt(p, _k8[0], 48000) - _k8[1]; se += e * e; } }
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
