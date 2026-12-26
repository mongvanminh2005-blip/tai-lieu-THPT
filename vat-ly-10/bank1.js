/* Ngân hàng câu hỏi Vật lý 10 (sách Kết nối tri thức), tệp 1: danh mục chương, bài và chương I, II.
   Cú pháp:
   === n                  chuyển sang bài n (chương lấy theo BAI)
   ? [NB|TH|VD] câu hỏi    + đáp án đúng    - đáp án nhiễu    = lời giải
   ! đề dẫn câu đúng/sai   D ý đúng | vì sao    S ý sai | vì sao
   > câu trả lời ngắn      # đáp số | đơn vị    = lời giải
   @ tên hình (đặt ngay sau dòng ?, ! hoặc >)
   Công thức đặt giữa hai dấu $. Thêm câu mới ở CUỐI tệp cuối cùng để không lệch mã câu đã lưu. */
const CHAPS = {
  modau: {ten: 'Mở đầu', mota: 'Đối tượng, an toàn, sai số phép đo'},
  donghoc: {ten: 'Động học', mota: 'Vận tốc, gia tốc, rơi tự do, ném'},
  dongluc: {ten: 'Động lực học', mota: 'Ba định luật Newton, các lực, moment'},
  nangluong: {ten: 'Năng lượng, công, công suất', mota: 'Công, động năng, thế năng, cơ năng'},
  dongluong: {ten: 'Động lượng', mota: 'Động lượng, va chạm, bảo toàn'},
  tron: {ten: 'Chuyển động tròn', mota: 'Tốc độ góc, lực hướng tâm'},
  biendang: {ten: 'Biến dạng của vật rắn. Áp suất chất lỏng', mota: 'Định luật Hooke, khối lượng riêng, áp suất'}
};
const BAI = [
  [1, 'modau', 'Làm quen với vật lí'],
  [2, 'modau', 'Các quy tắc an toàn trong phòng thực hành vật lí'],
  [3, 'modau', 'Thực hành tính sai số trong phép đo. Ghi kết quả đo'],
  [4, 'donghoc', 'Độ dịch chuyển và quãng đường đi được'],
  [5, 'donghoc', 'Tốc độ và vận tốc'],
  [6, 'donghoc', 'Thực hành: Đo tốc độ của vật chuyển động'],
  [7, 'donghoc', 'Đồ thị độ dịch chuyển – thời gian'],
  [8, 'donghoc', 'Chuyển động biến đổi. Gia tốc'],
  [9, 'donghoc', 'Chuyển động thẳng biến đổi đều'],
  [10, 'donghoc', 'Sự rơi tự do'],
  [11, 'donghoc', 'Thực hành: Đo gia tốc rơi tự do'],
  [12, 'donghoc', 'Chuyển động ném'],
  [13, 'dongluc', 'Tổng hợp và phân tích lực. Cân bằng lực'],
  [14, 'dongluc', 'Định luật 1 Newton'],
  [15, 'dongluc', 'Định luật 2 Newton'],
  [16, 'dongluc', 'Định luật 3 Newton'],
  [17, 'dongluc', 'Trọng lực và lực căng'],
  [18, 'dongluc', 'Lực ma sát'],
  [19, 'dongluc', 'Lực cản và lực nâng'],
  [20, 'dongluc', 'Một số ví dụ về cách giải các bài toán thuộc phần động lực học'],
  [21, 'dongluc', 'Moment lực. Cân bằng của vật rắn'],
  [22, 'dongluc', 'Thực hành: Tổng hợp lực'],
  [23, 'nangluong', 'Năng lượng. Công cơ học'],
  [24, 'nangluong', 'Công suất'],
  [25, 'nangluong', 'Động năng, thế năng'],
  [26, 'nangluong', 'Cơ năng và định luật bảo toàn cơ năng'],
  [27, 'nangluong', 'Hiệu suất'],
  [28, 'dongluong', 'Động lượng'],
  [29, 'dongluong', 'Định luật bảo toàn động lượng'],
  [30, 'dongluong', 'Thực hành: Xác định động lượng của vật trước và sau va chạm'],
  [31, 'tron', 'Động học của chuyển động tròn đều'],
  [32, 'tron', 'Lực hướng tâm và gia tốc hướng tâm'],
  [33, 'biendang', 'Biến dạng của vật rắn'],
  [34, 'biendang', 'Khối lượng riêng. Áp suất chất lỏng']
];
/* Bài ôn tổng hợp: đề luyện của bài này rút ngẫu nhiên từ cả chương */
const BAI_TONG_HOP = [20];

/* Biến văn bản thành dữ liệu */
const Q = {}, DEM = {};
function doc(ch, bai, text) {
  let q = null;
  for (const line of text.split('\n')) {
    const s = line.trim(); if (!s) continue;
    if (s.startsWith('===')) { bai = +s.slice(3); ch = BAI[bai - 1][1]; continue; }
    const k = s[0], t = s.slice(1).trim();
    const mk = loai => { const id = ch + '-' + loai + (DEM[ch + loai] = (DEM[ch + loai] || 0) + 1); return Q[id] = {id, ch, loai, bai}; };
    if (k === '?') { q = mk('tn'); const m = t.match(/^\[(..)\]\s*(.*)/); q.muc = m[1]; q.de = m[2]; q.pa = []; }
    else if (k === '!') { q = mk('ds'); q.de = t; q.y = []; }
    else if (k === '>') { q = mk('tl'); q.de = t; }
    else if (k === '@') q.hinh = t;
    else if (k === '+') q.pa.unshift(t);
    else if (k === '-') q.pa.push(t);
    else if (k === 'D' || k === 'S') { const i = t.lastIndexOf(' | '); q.y.push({d: k === 'D', t: t.slice(0, i), g: t.slice(i + 3)}); }
    else if (k === '#') { const [a, b] = t.split('|'); q.ds = a.trim(); q.dv = (b || '').trim(); }
    else if (k === '=') q.giai = t;
    else throw Error('Dòng lạ: ' + s);
  }
}
const themCauHoi = text => doc('', 0, text);

/* ================= CHƯƠNG I. MỞ ĐẦU ================= */
themCauHoi(String.raw`
=== 1
? [NB] Đối tượng nghiên cứu của Vật lí là
+ các dạng vận động của vật chất và năng lượng.
- sự sống và các quá trình xảy ra trong cơ thể sinh vật.
- các chất và sự biến đổi giữa các chất.
- các con số, hình học và cấu trúc lôgic.
= Vật lí nghiên cứu các dạng vận động của vật chất và năng lượng. Ba phương án còn lại là đối tượng của Sinh học, Hoá học và Toán học.
? [NB] Lĩnh vực nào sau đây **không** thuộc Vật lí?
+ Di truyền học.
- Cơ học.
- Quang học.
- Điện từ học.
= Di truyền học thuộc Sinh học. Cơ học, quang học, điện từ học đều là các lĩnh vực của Vật lí.
? [NB] Phương pháp nghiên cứu dùng thí nghiệm để phát hiện kết quả mới, kiểm tra tính đúng đắn của giả thuyết, lí thuyết là
+ phương pháp thực nghiệm.
- phương pháp mô hình.
- phương pháp quan sát kinh nghiệm.
- phương pháp thống kê ý kiến.
= Phương pháp thực nghiệm dùng thí nghiệm để phát hiện kết quả mới, kiểm chứng hoặc bác bỏ giả thuyết, lí thuyết.
? [NB] Mô hình nào sau đây là mô hình **toán học**?
+ Công thức $s = vt$ mô tả chuyển động thẳng đều.
- Quả địa cầu mô phỏng Trái Đất.
- Tia sáng được biểu diễn bằng một đường thẳng có mũi tên.
- Mô hình nguyên tử lắp ghép bằng các quả cầu nhựa.
= Mô hình toán học dùng công thức, phương trình, đồ thị. Quả địa cầu và mô hình quả cầu nhựa là mô hình vật chất; tia sáng là mô hình lí thuyết.
? [NB] Ứng dụng nào sau đây là kết quả trực tiếp của nghiên cứu về điện từ học?
+ Máy phát điện.
- Kính lúp.
- Nhiệt kế thuỷ ngân.
- Đòn bẩy.
= Máy phát điện hoạt động dựa trên hiện tượng cảm ứng điện từ. Kính lúp thuộc quang học, nhiệt kế thuộc nhiệt học, đòn bẩy thuộc cơ học.
? [TH] Cuộc cách mạng công nghiệp lần thứ nhất gắn liền với thành tựu nào?
+ Sự ra đời của máy hơi nước.
- Sự ra đời của máy tính điện tử.
- Việc sử dụng điện năng rộng rãi.
- Sự phát triển của internet và trí tuệ nhân tạo.
= Lần thứ nhất gắn với máy hơi nước, lần thứ hai với điện, lần thứ ba với điện tử và máy tính, lần thứ tư với kĩ thuật số, internet, trí tuệ nhân tạo.
? [TH] Một học sinh muốn kiểm tra giả thuyết "khi bỏ qua sức cản không khí, thời gian rơi của vật không phụ thuộc khối lượng". Bước tiếp theo phù hợp với phương pháp thực nghiệm là
+ thiết kế và tiến hành thí nghiệm thả rơi các vật có khối lượng khác nhau từ cùng độ cao.
- hỏi xem có nhiều người tin vào giả thuyết đó hay không.
- kết luận ngay giả thuyết đúng vì đã có sách viết như vậy.
- bỏ qua giả thuyết vì không thể kiểm tra.
= Theo phương pháp thực nghiệm, sau khi nêu giả thuyết cần thiết kế, tiến hành thí nghiệm để kiểm tra rồi mới rút ra kết luận.
? [TH] Phát biểu nào sau đây về vai trò của Vật lí là **sai**?
+ Vật lí chỉ có ý nghĩa trong phòng thí nghiệm, không ảnh hưởng đến đời sống hằng ngày.
- Vật lí là cơ sở của nhiều ngành kĩ thuật và công nghệ.
- Các thành tựu vật lí góp phần thúc đẩy các cuộc cách mạng công nghiệp.
- Vật lí giúp giải thích nhiều hiện tượng tự nhiên quanh ta.
= Vật lí có mặt khắp đời sống: điện, phương tiện giao thông, thiết bị y tế, thông tin liên lạc. Vì vậy phát biểu đầu tiên sai.
! Một nhóm học sinh tìm hiểu phương pháp nghiên cứu Vật lí qua thí nghiệm của Galilei về sự rơi: thả các vật nặng nhẹ khác nhau và so sánh thời gian rơi.
D Đây là ví dụ của phương pháp thực nghiệm. | Galilei dùng thí nghiệm để kiểm tra giả thuyết về sự rơi.
S Phương pháp thực nghiệm không cần đến giả thuyết. | Phương pháp thực nghiệm thường bắt đầu từ việc nêu giả thuyết rồi dùng thí nghiệm kiểm tra.
D Kết quả thí nghiệm có thể bác bỏ một quan niệm đã tồn tại lâu. | Thí nghiệm của Galilei bác bỏ quan niệm vật nặng luôn rơi nhanh hơn vật nhẹ.
S Mô tả sự rơi bằng công thức $s = \dfrac{1}{2}gt^2$ là dùng mô hình vật chất. | Công thức là mô hình toán học.

=== 2
? [NB] Biển báo hình tam giác màu vàng, viền đen, có hình tia sét màu đen có ý nghĩa
+ cảnh báo nguy hiểm về điện.
- cảnh báo chất dễ cháy.
- cảnh báo chất độc.
- chỉ dẫn lối thoát hiểm.
= Tia sét trong tam giác vàng là biển cảnh báo nguy hiểm về điện (điện áp cao).
? [NB] Khi làm thí nghiệm với nguồn điện, việc làm nào sau đây **đúng** quy tắc an toàn?
+ Ngắt công tắc nguồn trước khi lắp hoặc tháo mạch điện.
- Cắm dây điện vào ổ khi tay còn ướt.
- Dùng tay trần chạm vào hai cực của nguồn để thử điện.
- Để dây điện bị hở lớp cách điện nằm trên bàn thí nghiệm.
= Phải ngắt nguồn trước khi lắp, tháo mạch. Tay ướt, chạm cực nguồn, dây hở đều có thể gây điện giật.
? [NB] Kí hiệu "~" hoặc chữ AC ghi trên thiết bị điện cho biết
+ thiết bị dùng dòng điện xoay chiều.
- thiết bị dùng dòng điện một chiều.
- vị trí cực âm của thiết bị.
- thiết bị đã được nối đất.
= Dấu "~" hay chữ AC chỉ dòng điện xoay chiều; chữ DC chỉ dòng điện một chiều.
? [NB] Hành động nào sau đây **không** đảm bảo an toàn trong phòng thực hành?
+ Ăn uống trong phòng thí nghiệm.
- Đọc kĩ hướng dẫn sử dụng thiết bị trước khi làm.
- Bố trí dây điện gọn gàng, tránh vướng.
- Báo ngay cho giáo viên khi thiết bị gặp sự cố.
= Không được ăn uống trong phòng thí nghiệm vì có thể nhiễm hoá chất hoặc gây mất an toàn.
? [TH] Khi đang làm thí nghiệm, một dây nối bị chập phát ra tia lửa và mùi khét. Việc cần làm đầu tiên là
+ ngắt nguồn điện ngay rồi báo cho giáo viên.
- dùng tay kéo dây ra khỏi mạch.
- dội nước vào chỗ chập.
- tiếp tục làm để xem kết quả.
= Phải cắt nguồn điện trước tiên. Kéo dây bằng tay hay dội nước khi chưa ngắt điện đều có thể gây điện giật.
? [TH] Khi đo cường độ dòng điện bằng ampe kế mà chưa biết giá trị cần đo, nên
+ chọn thang đo lớn nhất rồi giảm dần.
- chọn thang đo nhỏ nhất rồi tăng dần.
- mắc ampe kế song song với nguồn.
- mắc ampe kế song song với bóng đèn.
= Bắt đầu từ thang lớn nhất để không làm hỏng dụng cụ, sau đó chuyển dần sang thang nhỏ hơn cho kết quả chính xác. Ampe kế luôn mắc nối tiếp.
! Trong giờ thực hành đo gia tốc rơi tự do, một học sinh dùng đồng hồ đo thời gian hiện số và nam châm điện, cắm điện vào ổ 220 V.
D Trước khi cắm điện cần kiểm tra điện áp định mức của thiết bị phù hợp với nguồn. | Dùng sai điện áp có thể làm hỏng thiết bị hoặc gây cháy.
S Có thể rút phích cắm bằng cách cầm vào dây điện kéo mạnh. | Phải cầm vào phích cắm để rút; kéo dây dễ làm đứt dây, hở điện.
D Khi thấy thiết bị nóng bất thường, cần tắt nguồn và báo giáo viên. | Đây là dấu hiệu sự cố, phải ngắt điện để tránh cháy.
S Làm xong có thể để nguyên thiết bị cắm điện cho buổi sau. | Phải tắt nguồn, rút phích cắm và sắp xếp lại dụng cụ.

=== 3
? [NB] Đơn vị nào sau đây **không** phải là đơn vị cơ bản trong hệ SI?
+ Newton (N).
- Kilôgam (kg).
- Ampe (A).
- Kelvin (K).
= Bảy đơn vị cơ bản SI là m, kg, s, A, K, mol, cd. Newton là đơn vị dẫn xuất: 1 N = 1 kg.m/s².
? [NB] Thứ nguyên của vận tốc là
+ $L \cdot T^{-1}$.
- $L \cdot T$.
- $L^2 \cdot T^{-1}$.
- $M \cdot L \cdot T^{-1}$.
= $v = \dfrac{s}{t}$ nên thứ nguyên bằng chiều dài chia thời gian: $L \cdot T^{-1}$.
? [NB] Sai số do dụng cụ đo không được hiệu chỉnh (ví dụ cân chưa chỉnh về số 0) gọi là
+ sai số hệ thống.
- sai số ngẫu nhiên.
- sai số tỉ đối.
- sai số tuyệt đối trung bình.
= Sai số hệ thống do dụng cụ hoặc phương pháp đo, thường làm kết quả lệch về một phía. Sai số ngẫu nhiên do các yếu tố ngẫu nhiên khi đo.
? [TH] Một phép đo cho kết quả $l = 25,0 \pm 0,5$ cm. Sai số tỉ đối của phép đo là
+ 2%.
- 0,5%.
- 5%.
- 0,02%.
= Sai số tỉ đối bằng sai số tuyệt đối chia cho giá trị trung bình: $\delta l = \dfrac{\Delta l}{\overline{l}}.100\% = \dfrac{0,5}{25,0}.100\% = 2\%$.
? [TH] Đo thời gian rơi của một vật 5 lần được 0,52 s; 0,50 s; 0,51 s; 0,53 s; 0,49 s. Giá trị trung bình của thời gian rơi là
+ 0,51 s.
- 0,50 s.
- 0,52 s.
- 0,49 s.
= Cộng năm giá trị đo rồi chia cho 5: $\overline{t} = \dfrac{0,52 + 0,50 + 0,51 + 0,53 + 0,49}{5} = \dfrac{2,55}{5} = 0,51$ s.
? [VD] Đo thời gian rơi của một vật 5 lần được 0,52 s; 0,50 s; 0,51 s; 0,53 s; 0,49 s. Bỏ qua sai số dụng cụ, sai số tuyệt đối trung bình của phép đo là
+ 0,012 s.
- 0,02 s.
- 0,01 s.
- 0,06 s.
= $\overline{t} = 0,51$ s. Các sai lệch là 0,01; 0,01; 0; 0,02; 0,02 s. Trung bình: $\dfrac{0,06}{5} = 0,012$ s.
? [TH] Cách ghi kết quả đo nào sau đây là đúng?
+ $l = 12,5 \pm 0,1$ cm.
- $l = 12,53 \pm 0,1$ cm.
- $l = 12,5 \pm 0,12$ cm.
- $l = 12 \pm 0,1$ cm.
= Giá trị trung bình phải làm tròn đến cùng hàng thập phân với sai số tuyệt đối.
? [VD] Đo chiều dài và chiều rộng một tấm bìa được $a = 20,0 \pm 0,1$ cm và $b = 10,0 \pm 0,1$ cm. Sai số tỉ đối của diện tích $S = ab$ là
+ 1,5%.
- 1%.
- 0,5%.
- 0,2%.
= Sai số tỉ đối của một tích bằng tổng sai số tỉ đối của các thừa số: $\delta S = \delta a + \delta b = \dfrac{0,1}{20,0} + \dfrac{0,1}{10,0} = 0,5\% + 1\% = 1,5\%$.
! Dùng thước có độ chia nhỏ nhất 1 mm đo chiều dài một chiếc bút 4 lần được 145 mm; 146 mm; 145 mm; 144 mm. Lấy sai số dụng cụ bằng nửa độ chia nhỏ nhất.
D Giá trị trung bình của chiều dài là 145 mm. | $\dfrac{145 + 146 + 145 + 144}{4} = 145$ mm.
S Sai số tuyệt đối trung bình (sai số ngẫu nhiên) là 1 mm. | Các sai lệch là 0; 1; 0; 1 mm, trung bình 0,5 mm.
D Sai số tuyệt đối của phép đo là 1 mm. | $\Delta l = 0,5 + 0,5 = 1$ mm, gồm sai số ngẫu nhiên và sai số dụng cụ.
S Kết quả đo được ghi là $l = 145,0 \pm 1$ mm. | Phải ghi $l = 145 \pm 1$ mm, giá trị trung bình cùng hàng với sai số.
! Một học sinh đo đường kính viên bi bằng thước kẹp, được kết quả $d = 12,40 \pm 0,02$ mm.
D Sai số tuyệt đối của phép đo là 0,02 mm. | Đọc trực tiếp từ cách ghi kết quả.
D Sai số tỉ đối của phép đo đường kính xấp xỉ 0,16%. | $\dfrac{0,02}{12,40}.100\% \approx 0,16\%$.
S Sai số tỉ đối của thể tích viên bi bằng sai số tỉ đối của đường kính. | $V = \dfrac{\pi d^3}{6}$ nên $\delta V = 3\delta d \approx 0,48\%$.
S Đo nhiều lần rồi lấy trung bình sẽ loại bỏ hoàn toàn sai số hệ thống. | Lấy trung bình chỉ giảm sai số ngẫu nhiên, không loại được sai số hệ thống.
> Một phép đo khối lượng cho kết quả $m = 250 \pm 5$ g. Sai số tỉ đối của phép đo là bao nhiêu phần trăm?
# 2 | %
= Lấy sai số tuyệt đối chia cho giá trị trung bình: $\delta m = \dfrac{5}{250}.100\% = 2\%$.
> Đo chu kì dao động của một con lắc 4 lần được 2,01 s; 2,03 s; 1,99 s; 2,01 s. Giá trị trung bình của chu kì là bao nhiêu giây?
# 2,01 | s
= Cộng bốn giá trị đo rồi chia cho 4: $\overline{T} = \dfrac{2,01 + 2,03 + 1,99 + 2,01}{4} = \dfrac{8,04}{4} = 2,01$ s.
> Đo chu kì dao động của một con lắc 4 lần được 2,01 s; 2,03 s; 1,99 s; 2,01 s. Bỏ qua sai số dụng cụ, sai số tuyệt đối trung bình là bao nhiêu giây?
# 0,01 | s
= $\overline{T} = 2,01$ s. Các sai lệch là 0; 0,02; 0,02; 0 s, trung bình $\dfrac{0,04}{4} = 0,01$ s.
> Đo quãng đường $s = 2,00 \pm 0,01$ m và thời gian $t = 4,0 \pm 0,1$ s. Sai số tỉ đối của tốc độ $v = \dfrac{s}{t}$ là bao nhiêu phần trăm?
# 3 | %
= Sai số tỉ đối của một thương bằng tổng sai số tỉ đối của số bị chia và số chia: $\delta v = \delta s + \delta t = \dfrac{0,01}{2,00} + \dfrac{0,1}{4,0} = 0,5\% + 2,5\% = 3\%$.
> Đo quãng đường $s = 2,00 \pm 0,01$ m và thời gian $t = 5,0 \pm 0,1$ s. Sai số tuyệt đối của tốc độ $v = \dfrac{s}{t}$ là bao nhiêu m/s?
# 0,01 | m/s
= Tốc độ là $v = \dfrac{2,00}{5,0} = 0,4$ m/s. Sai số tỉ đối là $\delta v = \dfrac{0,01}{2,00} + \dfrac{0,1}{5,0} = 2,5\%$ nên sai số tuyệt đối là $\Delta v = 0,4.2,5\% = 0,01$ m/s.
> Đo cạnh một khối lập phương được $a = 10,0 \pm 0,1$ cm. Sai số tỉ đối của thể tích khối lập phương là bao nhiêu phần trăm?
# 3 | %
= $V = a^3$ nên $\delta V = 3\delta a = 3.\dfrac{0,1}{10,0}.100\% = 3\%$.
> Đo khối lượng một vật được $m = 100,0 \pm 0,5$ g và thể tích $V = 40,0 \pm 0,4$ cm³. Sai số tỉ đối của khối lượng riêng $\rho = \dfrac{m}{V}$ là bao nhiêu phần trăm?
# 1,5 | %
= Sai số tỉ đối của một thương bằng tổng các sai số tỉ đối: $\delta\rho = \delta m + \delta V = \dfrac{0,5}{100,0} + \dfrac{0,4}{40,0} = 0,5\% + 1\% = 1,5\%$.
`);

/* ================= CHƯƠNG II. ĐỘNG HỌC ================= */
themCauHoi(String.raw`
=== 4
? [NB] Độ dịch chuyển là
+ đại lượng vectơ cho biết độ dài và hướng của sự thay đổi vị trí của vật.
- đại lượng vô hướng cho biết độ dài quãng đường vật đi được.
- tổng các quãng đường vật đi được.
- khoảng cách từ vật đến gốc toạ độ.
= Độ dịch chuyển là vectơ nối vị trí đầu với vị trí cuối của vật.
? [NB] Khi vật chuyển động thẳng và không đổi chiều thì
+ độ lớn độ dịch chuyển bằng quãng đường đi được.
- độ lớn độ dịch chuyển lớn hơn quãng đường đi được.
- độ dịch chuyển luôn bằng 0.
- quãng đường đi được luôn bằng 0.
= Chuyển động thẳng không đổi chiều thì $d = s$; nếu có đổi chiều thì $d < s$.
? [NB] Trên trục Ox, vật đi từ điểm có toạ độ $x_1$ đến điểm có toạ độ $x_2$. Độ dịch chuyển của vật là
+ $d = x_2 - x_1$.
- $d = x_1 + x_2$.
- $d = x_1 - x_2$.
- $d = \dfrac{x_1 + x_2}{2}$.
= Độ dịch chuyển bằng độ biến thiên toạ độ: $d = x_2 - x_1$.
? [TH] Một người đi bộ 400 m về phía đông rồi quay lại đi 100 m về phía tây. Quãng đường đi được và độ dịch chuyển của người đó lần lượt là
+ 500 m và 300 m về phía đông.
- 500 m và 500 m về phía đông.
- 300 m và 500 m về phía đông.
- 300 m và 300 m về phía tây.
= $s = 400 + 100 = 500$ m; $d = 400 - 100 = 300$ m, hướng đông.
? [TH] Một vận động viên chạy đúng một vòng sân điền kinh dài 400 m và trở về vạch xuất phát. Độ dịch chuyển của vận động viên là
+ 0.
- 400 m.
- 200 m.
- 800 m.
= Điểm đầu và điểm cuối trùng nhau nên độ dịch chuyển bằng 0, còn quãng đường là 400 m.
? [VD] Một ô tô đi 6 km về phía bắc rồi rẽ đi 8 km về phía đông. Độ lớn độ dịch chuyển của ô tô là
+ 10 km.
- 14 km.
- 2 km.
- 48 km.
= Hai độ dịch chuyển vuông góc: $d = \sqrt{6^2 + 8^2} = 10$ km.
! Trên trục Ox, một chất điểm xuất phát từ vị trí $x_0 = 2$ m, đi đến vị trí $x_1 = 10$ m rồi quay lại dừng ở vị trí $x_2 = 6$ m.
D Độ dịch chuyển của chất điểm là 4 m. | $d = x_2 - x_0 = 6 - 2 = 4$ m.
S Quãng đường chất điểm đi được là 4 m. | $s = (10 - 2) + (10 - 6) = 12$ m.
D Trong giai đoạn quay lại, độ dịch chuyển có giá trị âm. | $d' = 6 - 10 = -4$ m, ngược chiều dương.
S Quãng đường đi được luôn bằng độ lớn độ dịch chuyển. | Khi vật đổi chiều, quãng đường lớn hơn độ lớn độ dịch chuyển.
> Một người đi xe đạp 3 km về phía tây, sau đó đi 4 km về phía nam. Độ lớn độ dịch chuyển của người đó là bao nhiêu km?
# 5 | km
= $d = \sqrt{3^2 + 4^2} = 5$ km.
> Một con kiến bò dọc theo các cạnh của hình vuông ABCD cạnh 20 cm, đi từ A qua B, C rồi dừng ở D. Tỉ số giữa quãng đường đi được và độ lớn độ dịch chuyển của con kiến là bao nhiêu?
# 3 |
= Quãng đường $s = 3.20 = 60$ cm; độ dịch chuyển từ A đến D có độ lớn 20 cm. Tỉ số bằng 3.

=== 5
? [NB] Tốc độ trung bình được tính bằng
+ thương số giữa quãng đường đi được và thời gian đi hết quãng đường đó.
- thương số giữa độ dịch chuyển và thời gian thực hiện độ dịch chuyển.
- tích của quãng đường và thời gian.
- trung bình cộng các tốc độ tức thời.
= Tốc độ trung bình $v_{tb} = \dfrac{s}{t}$; còn vận tốc trung bình bằng $\dfrac{d}{t}$.
? [NB] Đơn vị của vận tốc trong hệ SI là
+ m/s.
- km/h.
- m/s².
- m.s.
= Vận tốc bằng độ dịch chuyển chia thời gian nên có đơn vị m/s.
? [NB] Tốc độ tức thời là
+ tốc độ tại một thời điểm xác định, có thể đọc trên tốc kế của xe.
- tốc độ trung bình trên cả quãng đường.
- tốc độ lớn nhất mà vật đạt được.
- vận tốc của vật so với Mặt Trời.
= Tốc độ tức thời cho biết vật chuyển động nhanh hay chậm tại một thời điểm; tốc kế chỉ tốc độ tức thời.
? [TH] Một người chạy bộ 2 km trong 10 phút. Tốc độ trung bình của người đó là
+ 12 km/h.
- 20 km/h.
- 5 km/h.
- 0,2 km/h.
= $v = \dfrac{2}{10/60} = 12$ km/h.
? [TH] Trên một đường thẳng, ô tô A chạy với vận tốc 60 km/h, ô tô B chạy cùng chiều với vận tốc 40 km/h. Vận tốc của A đối với B có độ lớn
+ 20 km/h.
- 100 km/h.
- 40 km/h.
- 60 km/h.
= $\vec v_{AB} = \vec v_A - \vec v_B$; cùng chiều nên $v_{AB} = 60 - 40 = 20$ km/h.
? [VD] Một máy bay bay về hướng bắc với vận tốc 160 m/s so với không khí, gió thổi về hướng đông với vận tốc 120 m/s. Độ lớn vận tốc của máy bay so với mặt đất là
+ 200 m/s.
- 280 m/s.
- 40 m/s.
- 140 m/s.
= Hai vận tốc vuông góc: $v = \sqrt{160^2 + 120^2} = 200$ m/s.
? [VD] Một xe đi nửa đầu quãng đường với tốc độ 40 km/h, nửa sau với tốc độ 60 km/h. Tốc độ trung bình trên cả quãng đường là
+ 48 km/h.
- 50 km/h.
- 45 km/h.
- 52 km/h.
= Gọi cả quãng đường là $2s$: $t = \dfrac{s}{40} + \dfrac{s}{60} = \dfrac{s}{24}$, nên $v_{tb} = \dfrac{2s}{s/24} = 48$ km/h.
! Một chiếc thuyền sang một con sông rộng 60 m. Thuyền có vận tốc 4 m/s so với nước, hướng vuông góc với bờ; nước chảy với vận tốc 3 m/s so với bờ.
D Vận tốc của thuyền so với bờ có độ lớn 5 m/s. | $v = \sqrt{4^2 + 3^2} = 5$ m/s.
D Thời gian thuyền sang đến bờ bên kia là 15 s. | $t = \dfrac{60}{4} = 15$ s, chỉ phụ thuộc thành phần vuông góc với bờ.
S Thuyền cập bờ bên kia ở đúng điểm đối diện với điểm xuất phát. | Thuyền bị trôi theo dòng một đoạn $3.15 = 45$ m.
S Nếu nước chảy mạnh hơn thì thời gian sang sông dài hơn. | Thời gian vẫn là $\dfrac{60}{4} = 15$ s vì vận tốc theo hướng vuông góc bờ không đổi.
! Một xe máy đi từ A đến B dài 30 km mất 40 phút, nghỉ ở B 20 phút rồi quay về A mất 30 phút. Chọn chiều dương từ A đến B.
D Tốc độ trung bình khi đi từ A đến B là 45 km/h. | $\dfrac{30}{2/3} = 45$ km/h.
S Tốc độ trung bình trên cả quá trình (kể cả thời gian nghỉ) là 60 km/h. | Tổng thời gian 90 phút nên $\dfrac{60}{1,5} = 40$ km/h.
D Vận tốc trung bình trên cả quá trình bằng 0. | Xe trở về vị trí xuất phát nên độ dịch chuyển bằng 0.
D Vận tốc trung bình khi đi từ B về A là $-60$ km/h. | $\dfrac{-30}{0,5} = -60$ km/h.
> Một người đi xe đạp trên quãng đường 12 km hết 40 phút. Tốc độ trung bình của người đó là bao nhiêu km/h?
# 18 | km/h
= $v = \dfrac{12}{40/60} = 18$ km/h.
> Một người đi trên toa tàu theo hướng tàu chạy với vận tốc 1,5 m/s so với toa; tàu chạy thẳng với vận tốc 10 m/s so với đường ray. Vận tốc của người so với đường ray là bao nhiêu m/s?
# 11,5 | m/s
= Cùng chiều: $v = 10 + 1,5 = 11,5$ m/s.

=== 6
? [NB] Trong bài thực hành đo tốc độ bằng đồng hồ đo thời gian hiện số, cổng quang điện có tác dụng
+ điều khiển đồng hồ bắt đầu và dừng đếm khi vật đi qua.
- đo trực tiếp tốc độ của vật.
- tạo ra lực đẩy vật chuyển động.
- đo khối lượng của vật.
= Khi vật chắn tia sáng của cổng quang điện, đồng hồ nhận tín hiệu để bắt đầu hoặc dừng đếm thời gian.
? [NB] Để đo tốc độ trung bình của viên bi trên đoạn đường giữa hai cổng quang điện, cần đo
+ khoảng cách giữa hai cổng và thời gian viên bi đi giữa hai cổng.
- khối lượng viên bi và khoảng cách giữa hai cổng.
- đường kính và khối lượng của viên bi.
- nhiệt độ phòng và thời gian viên bi lăn.
= $v = \dfrac{s}{t}$ với $s$ là khoảng cách giữa hai cổng và $t$ là thời gian đi giữa hai cổng.
? [TH] Để đo tốc độ tức thời của viên bi khi qua một cổng quang điện, người ta đo thời gian viên bi chắn cổng và dùng công thức $v = \dfrac{d}{t}$, trong đó $d$ là
+ đường kính của viên bi.
- khoảng cách giữa hai cổng quang điện.
- chiều dài máng nghiêng.
- quãng đường từ điểm thả đến cổng.
= Trong thời gian rất ngắn viên bi chắn tia sáng, nó đi được quãng đường bằng đường kính của nó.
? [VD] Viên bi có đường kính 2,0 cm chắn cổng quang điện trong thời gian 0,025 s. Tốc độ tức thời của viên bi khi qua cổng là
+ 0,8 m/s.
- 0,5 m/s.
- 8 m/s.
- 1,25 m/s.
= Trong thời gian chắn sáng, viên bi đi được quãng đường bằng đường kính của nó: $v = \dfrac{d}{t} = \dfrac{0,020}{0,025} = 0,8$ m/s.
! Một nhóm học sinh dùng đồng hồ đo thời gian hiện số với hai cổng quang điện E và F đặt cách nhau 50,0 cm trên máng nghiêng để đo tốc độ trung bình của viên bi. Ba lần đo thời gian bi đi từ E đến F được 0,251 s; 0,249 s; 0,250 s.
D Thời gian trung bình bi đi từ E đến F là 0,250 s. | $\dfrac{0,251 + 0,249 + 0,250}{3} = 0,250$ s.
D Tốc độ trung bình của bi trên đoạn EF là 2,0 m/s. | $\dfrac{0,500}{0,250} = 2,0$ m/s.
S Đồng hồ phải đặt ở chế độ đo thời gian vật chắn một cổng (A hoặc B). | Đo thời gian đi giữa hai cổng phải dùng chế độ A ↔ B.
S Đo nhiều lần chỉ để số liệu đẹp hơn chứ không làm giảm sai số. | Đo nhiều lần rồi lấy trung bình giúp giảm sai số ngẫu nhiên.
> Viên bi có đường kính 1,5 cm, khi đi qua cổng quang điện thì đồng hồ đo được thời gian chắn sáng là 0,030 s. Tốc độ tức thời của viên bi khi qua cổng là bao nhiêu m/s?
# 0,5 | m/s
= Trong thời gian chắn sáng, viên bi đi được quãng đường bằng đường kính của nó: $v = \dfrac{d}{t} = \dfrac{0,015}{0,030} = 0,5$ m/s.

=== 7
? [NB] Đồ thị độ dịch chuyển – thời gian của một vật chuyển động thẳng đều là
+ một đoạn thẳng.
- một đường parabol.
- một đường hyperbol.
- một đường tròn.
= Chuyển động thẳng đều có $d = vt$, đồ thị là đoạn thẳng.
? [NB] Độ dốc của đồ thị độ dịch chuyển – thời gian cho biết
+ vận tốc của vật.
- gia tốc của vật.
- quãng đường vật đi được.
- khối lượng của vật.
= Độ dốc $\dfrac{\Delta d}{\Delta t}$ chính là vận tốc.
? [TH] Trên đồ thị độ dịch chuyển – thời gian, đoạn đồ thị song song với trục thời gian cho biết vật
+ đứng yên.
- chuyển động thẳng đều theo chiều dương.
- chuyển động nhanh dần.
- chuyển động thẳng đều theo chiều âm.
= Độ dịch chuyển không đổi theo thời gian nên vận tốc bằng 0: vật đứng yên.
? [TH] Đồ thị độ dịch chuyển – thời gian của một người đi xe máy được cho như hình. Trong khoảng thời gian từ 2 h đến 3 h, người đó
@ dt1
+ dừng lại nghỉ.
- chuyển động với vận tốc 30 km/h.
- chuyển động ngược chiều dương.
- chuyển động nhanh dần đều.
= Từ 2 h đến 3 h độ dịch chuyển không đổi (60 km) nên người đó đứng yên.
? [VD] Đồ thị độ dịch chuyển – thời gian của một người đi xe máy được cho như hình. Vận tốc của người đó trong khoảng thời gian từ 3 h đến 5 h là
@ dt1
+ $-30$ km/h.
- 30 km/h.
- $-60$ km/h.
- 0.
= $v = \dfrac{0 - 60}{5 - 3} = -30$ km/h: người đó quay về theo chiều âm.
! Đồ thị độ dịch chuyển – thời gian của hai xe (1) và (2) chuyển động trên cùng một đường thẳng được cho như hình. Chọn chiều dương là chiều chuyển động của xe (1).
@ dt2
D Vận tốc của xe (1) là 40 km/h. | $v_1 = \dfrac{120}{3} = 40$ km/h.
D Xe (2) chuyển động ngược chiều với xe (1). | Độ dịch chuyển của xe (2) giảm theo thời gian, vận tốc âm.
S Hai xe gặp nhau sau 3 h kể từ lúc xuất phát. | Hai đồ thị cắt nhau tại $t = 2$ h.
D Vị trí gặp nhau cách nơi xuất phát của xe (1) một đoạn 80 km. | Giao điểm của hai đồ thị có $d = 80$ km.
> Đồ thị độ dịch chuyển – thời gian của một người đi xe máy được cho như hình. Quãng đường người đó đi được trong 5 h là bao nhiêu km?
@ dt1
# 120 | km
= Đi 60 km, nghỉ, rồi quay về 60 km: $s = 60 + 60 = 120$ km, còn độ dịch chuyển bằng 0.
> Đồ thị độ dịch chuyển – thời gian của hai xe (1) và (2) được cho như hình. Độ lớn vận tốc của xe (2) là bao nhiêu km/h?
@ dt2
# 20 | km/h
= $v_2 = \dfrac{0 - 120}{6 - 0} = -20$ km/h, độ lớn 20 km/h.

=== 8
? [NB] Gia tốc là đại lượng cho biết
+ sự thay đổi nhanh hay chậm của vận tốc.
- sự thay đổi nhanh hay chậm của vị trí.
- quãng đường vật đi được trong một giây.
- hướng của chuyển động.
= $\vec a = \dfrac{\Delta \vec v}{\Delta t}$: gia tốc cho biết vận tốc biến thiên nhanh hay chậm.
? [NB] Đơn vị của gia tốc trong hệ SI là
+ m/s².
- m/s.
- m.s².
- km/h.
= $a = \dfrac{\Delta v}{\Delta t}$ có đơn vị (m/s)/s = m/s².
? [TH] Một vật chuyển động chậm dần theo chiều dương. Nhận xét nào đúng?
+ Gia tốc có giá trị âm, ngược chiều vận tốc.
- Gia tốc có giá trị dương, cùng chiều vận tốc.
- Gia tốc bằng 0.
- Vận tốc có giá trị âm.
= Chuyển động chậm dần thì $\vec a$ ngược chiều $\vec v$; vật đi theo chiều dương ($v > 0$) nên $a < 0$.
? [TH] Một ô tô tăng tốc từ 36 km/h lên 72 km/h trong 10 s. Gia tốc trung bình của ô tô là
+ 1 m/s².
- 3,6 m/s².
- 2 m/s².
- 10 m/s².
= 36 km/h = 10 m/s, 72 km/h = 20 m/s: $a = \dfrac{20 - 10}{10} = 1$ m/s².
? [VD] Một quả bóng bay đến đập vuông góc vào tường với tốc độ 10 m/s và bật ngược lại với tốc độ 8 m/s. Thời gian tiếp xúc là 0,1 s. Độ lớn gia tốc trung bình của quả bóng trong thời gian tiếp xúc là
+ 180 m/s².
- 20 m/s².
- 100 m/s².
- 80 m/s².
= Chọn chiều dương là chiều bật ra: $a = \dfrac{8 - (-10)}{0,1} = 180$ m/s².
! Một xe đạp đang chạy với vận tốc 5 m/s thì xuống dốc, sau 4 s vận tốc đạt 9 m/s. Đến chân dốc, xe chạy trên đường nằm ngang và hãm phanh, dừng lại sau 3 s nữa. Chọn chiều dương là chiều chuyển động.
D Gia tốc trung bình khi xuống dốc là 1 m/s². | $\dfrac{9 - 5}{4} = 1$ m/s².
S Khi hãm phanh, gia tốc trung bình là 3 m/s². | $\dfrac{0 - 9}{3} = -3$ m/s², giá trị âm.
D Khi hãm phanh, vectơ gia tốc ngược chiều vectơ vận tốc. | Xe chuyển động chậm dần.
S Trong cả 7 s, gia tốc trung bình của xe bằng 0. | $\dfrac{0 - 5}{7} \approx -0,71$ m/s².
> Một đoàn tàu đang chạy với vận tốc 15 m/s thì hãm phanh, sau 30 s thì dừng hẳn. Độ lớn gia tốc trung bình của đoàn tàu là bao nhiêu m/s²?
# 0,5 | m/s²
= $a = \dfrac{0 - 15}{30} = -0,5$ m/s², độ lớn 0,5 m/s².
> Một xe máy tăng tốc với gia tốc trung bình 2 m/s² trong 5 s thì đạt vận tốc 15 m/s. Vận tốc ban đầu của xe là bao nhiêu m/s?
# 5 | m/s
= Từ $a = \dfrac{v - v_0}{\Delta t}$ suy ra $v_0 = v - a\Delta t = 15 - 2.5 = 5$ m/s.

=== 9
? [NB] Chuyển động thẳng biến đổi đều là chuyển động thẳng có
+ gia tốc không đổi.
- vận tốc không đổi.
- quãng đường đi được tăng đều theo thời gian.
- độ dịch chuyển không đổi.
= Chuyển động thẳng biến đổi đều có $\vec a$ không đổi, vận tốc tăng hoặc giảm đều theo thời gian.
? [NB] Công thức vận tốc của chuyển động thẳng biến đổi đều là
+ $v = v_0 + at$.
- $v = v_0 + \dfrac{1}{2}at^2$.
- $v = at^2$.
- $v = v_0t + at$.
= Vận tốc là hàm bậc nhất của thời gian: $v = v_0 + at$.
? [NB] Công thức liên hệ giữa vận tốc, gia tốc và độ dịch chuyển (không chứa thời gian) là
+ $v^2 - v_0^2 = 2ad$.
- $v - v_0 = 2ad$.
- $v^2 + v_0^2 = 2ad$.
- $v^2 - v_0^2 = ad$.
= Đây là công thức độc lập thời gian: $v^2 - v_0^2 = 2ad$.
? [TH] Đồ thị vận tốc – thời gian của chuyển động thẳng nhanh dần đều là
+ một đoạn thẳng xiên, độ lớn vận tốc tăng theo thời gian.
- một đoạn thẳng song song với trục thời gian.
- một đường parabol.
- một đường hyperbol.
= $v = v_0 + at$ là hàm bậc nhất nên đồ thị là đoạn thẳng; nhanh dần thì độ lớn vận tốc tăng.
? [TH] Từ đồ thị vận tốc – thời gian, độ dịch chuyển của vật được xác định bằng
+ diện tích hình giới hạn bởi đồ thị và trục thời gian.
- độ dốc của đồ thị.
- tung độ của điểm cuối đồ thị.
- hoành độ của điểm cuối đồ thị.
= Độ dịch chuyển bằng diện tích phần giới hạn bởi đồ thị $v - t$ và trục thời gian; độ dốc là gia tốc.
? [TH] Đồ thị vận tốc – thời gian của một ô tô được cho như hình. Gia tốc của ô tô trong 10 s đầu là
@ vt1
+ 2 m/s².
- 20 m/s².
- 0,5 m/s².
- 0.
= Trong 10 s đầu, vận tốc tăng đều từ 0 đến 20 m/s nên $a = \dfrac{\Delta v}{\Delta t} = \dfrac{20 - 0}{10} = 2$ m/s².
? [VD] Một ô tô đang chạy với vận tốc 10 m/s thì tăng tốc với gia tốc 2 m/s². Quãng đường ô tô đi được trong 5 s tiếp theo là
+ 75 m.
- 50 m.
- 25 m.
- 100 m.
= Ô tô chuyển động nhanh dần đều nên $s = v_0t + \dfrac{1}{2}at^2 = 10.5 + \dfrac{1}{2}.2.5^2 = 75$ m.
? [VD] Một xe đang chạy với vận tốc 20 m/s thì hãm phanh, chuyển động chậm dần đều và đi thêm 50 m thì dừng. Gia tốc của xe là
+ $-4$ m/s².
- $-2$ m/s².
- $-0,4$ m/s².
- 4 m/s².
= $0 - 20^2 = 2a \cdot 50$ nên $a = -4$ m/s².
! Đồ thị vận tốc – thời gian của một ô tô chuyển động thẳng được cho như hình.
@ vt1
D Từ 10 s đến 30 s ô tô chuyển động thẳng đều. | Vận tốc không đổi bằng 20 m/s.
S Từ 30 s đến 40 s gia tốc của ô tô là 2 m/s². | $a = \dfrac{0 - 20}{10} = -2$ m/s².
D Quãng đường ô tô đi được trong 40 s là 600 m. | Diện tích hình thang: $\dfrac{(40 + 20) \cdot 20}{2} = 600$ m.
S Tốc độ trung bình của ô tô trong 40 s là 20 m/s. | $\dfrac{600}{40} = 15$ m/s.
! Một vật chuyển động thẳng có phương trình $x = 5 + 4t - t^2$ ($x$ tính bằng m, $t$ tính bằng s).
D Vận tốc ban đầu của vật là 4 m/s. | So sánh với $x = x_0 + v_0t + \dfrac{1}{2}at^2$ được $v_0 = 4$ m/s.
S Gia tốc của vật là $-1$ m/s². | $\dfrac{1}{2}a = -1$ nên $a = -2$ m/s².
D Vật đổi chiều chuyển động tại thời điểm $t = 2$ s. | $v = 4 - 2t = 0$ khi $t = 2$ s.
S Toạ độ của vật tại thời điểm $t = 2$ s là 5 m. | $x = 5 + 8 - 4 = 9$ m.
> Một ô tô bắt đầu chuyển động nhanh dần đều từ trạng thái nghỉ, sau 10 s đạt vận tốc 15 m/s. Quãng đường ô tô đi được trong 10 s đó là bao nhiêu mét?
# 75 | m
= Gia tốc là $a = \dfrac{15}{10} = 1,5$ m/s². Ô tô xuất phát từ trạng thái nghỉ nên $s = \dfrac{1}{2}at^2 = \dfrac{1}{2}.1,5.10^2 = 75$ m.
> Một đoàn tàu đang chạy với vận tốc 20 m/s thì hãm phanh, chuyển động chậm dần đều với gia tốc có độ lớn 0,5 m/s². Quãng đường tàu đi được từ lúc hãm phanh đến khi dừng là bao nhiêu mét?
# 400 | m
= Khi tàu dừng thì $v = 0$. Từ $v^2 - v_0^2 = 2as$ suy ra $s = \dfrac{v_0^2}{2|a|} = \dfrac{20^2}{2.0,5} = 400$ m.
> Một vật chuyển động thẳng nhanh dần đều không vận tốc đầu. Trong giây thứ 3 vật đi được 5 m. Gia tốc của vật là bao nhiêu m/s²?
# 2 | m/s²
= Quãng đường trong giây thứ 3: $\dfrac{1}{2}a \cdot 3^2 - \dfrac{1}{2}a \cdot 2^2 = 2,5a = 5$ nên $a = 2$ m/s².

=== 10
? [NB] Sự rơi tự do là sự rơi của vật
+ chỉ dưới tác dụng của trọng lực.
- trong không khí với mọi điều kiện.
- khi được ném lên theo phương thẳng đứng.
- khi chịu lực cản lớn của không khí.
= Rơi tự do là chuyển động của vật chỉ chịu tác dụng của trọng lực.
? [NB] Chuyển động rơi tự do có đặc điểm nào sau đây?
+ Phương thẳng đứng, chiều từ trên xuống, nhanh dần đều.
- Phương thẳng đứng, chiều từ dưới lên, chậm dần đều.
- Quỹ đạo là đường cong parabol.
- Thẳng đều với tốc độ không đổi.
= Rơi tự do là chuyển động thẳng nhanh dần đều, phương thẳng đứng, chiều từ trên xuống.
? [TH] Thả rơi đồng thời một hòn bi sắt và một chiếc lông chim trong ống đã hút hết không khí. Kết quả là
+ cả hai chạm đáy ống cùng lúc.
- hòn bi chạm đáy trước.
- lông chim chạm đáy trước.
- lông chim lơ lửng không rơi.
= Không có lực cản không khí, mọi vật rơi tự do với cùng gia tốc nên rơi nhanh như nhau.
? [TH] Một vật rơi tự do không vận tốc đầu. Nếu thời gian rơi tăng gấp đôi thì quãng đường rơi
+ tăng 4 lần.
- tăng 2 lần.
- không đổi.
- tăng $\sqrt{2}$ lần.
= $h = \dfrac{1}{2}gt^2$ tỉ lệ với $t^2$.
? [VD] Một vật được thả rơi tự do từ độ cao 45 m. Lấy $g = 10$ m/s². Thời gian rơi của vật là
+ 3 s.
- 4,5 s.
- 9 s.
- 2 s.
= Vật rơi tự do có $h = \dfrac{1}{2}gt^2$ nên $t = \sqrt{\dfrac{2h}{g}} = \sqrt{\dfrac{2.45}{10}} = 3$ s.
? [VD] Một vật rơi tự do chạm đất với vận tốc 20 m/s. Lấy $g = 10$ m/s². Độ cao nơi thả vật là
+ 20 m.
- 40 m.
- 10 m.
- 2 m.
= Vật rơi tự do có $v^2 = 2gh$ nên $h = \dfrac{v^2}{2g} = \dfrac{20^2}{2.10} = 20$ m.
! Từ độ cao 80 m so với mặt đất, một viên bi được thả rơi tự do. Lấy $g = 10$ m/s².
D Thời gian rơi của viên bi là 4 s. | $t = \sqrt{\dfrac{2.80}{10}} = 4$ s.
S Vận tốc của viên bi khi chạm đất là 80 m/s. | $v = gt = 40$ m/s.
D Trong giây cuối cùng viên bi rơi được 35 m. | $80 - \dfrac{1}{2}.10.3^2 = 35$ m.
S Sau 2 s, viên bi đã rơi được một nửa độ cao. | Sau 2 s rơi được $\dfrac{1}{2}.10.2^2 = 20$ m, chỉ bằng một phần tư độ cao.
! Hai viên bi A và B được thả rơi tự do từ cùng một độ cao, B được thả sau A 1 s. Lấy $g = 10$ m/s².
D Hai viên bi chạm đất với cùng một vận tốc. | Cùng rơi tự do từ cùng độ cao nên $v = \sqrt{2gh}$ như nhau.
S Khoảng cách giữa hai viên bi không đổi trong khi cùng rơi. | Khoảng cách $\dfrac{1}{2}gt^2 - \dfrac{1}{2}g(t - 1)^2 = 10t - 5$ tăng theo thời gian.
D Khi A đã rơi được 2 s thì khoảng cách giữa hai viên bi là 15 m. | $10.2 - 5 = 15$ m (A rơi 20 m, B rơi 5 m).
D Trong khi cùng rơi, vận tốc của A đối với B luôn bằng 10 m/s. | $v_A - v_B = gt - g(t - 1) = g = 10$ m/s.
> Một vật được thả rơi tự do từ độ cao 20 m. Lấy $g = 10$ m/s². Vận tốc của vật khi chạm đất là bao nhiêu m/s?
# 20 | m/s
= Vật rơi tự do có $v^2 = 2gh$ nên $v = \sqrt{2gh} = \sqrt{2.10.20} = 20$ m/s.
> Một vật rơi tự do từ độ cao 125 m. Lấy $g = 10$ m/s². Quãng đường vật rơi được trong giây cuối cùng là bao nhiêu mét?
# 45 | m
= $t = \sqrt{\dfrac{2.125}{10}} = 5$ s. Trong 4 s đầu rơi $\dfrac{1}{2}.10.4^2 = 80$ m nên giây cuối rơi $125 - 80 = 45$ m.

=== 11
? [NB] Trong thí nghiệm đo gia tốc rơi tự do bằng nam châm điện, cổng quang điện và đồng hồ đo thời gian hiện số, nam châm điện dùng để
+ giữ vật và thả vật rơi đúng lúc đồng hồ bắt đầu đếm.
- tạo lực hút làm vật rơi nhanh hơn.
- đo thời gian rơi của vật.
- đo khoảng cách từ vật đến cổng quang điện.
= Ngắt điện nam châm thì vật bắt đầu rơi, đồng thời đồng hồ bắt đầu đếm thời gian.
? [TH] Thả vật rơi không vận tốc đầu, đo được quãng đường rơi $s$ trong thời gian $t$. Gia tốc rơi tự do được tính bằng
+ $g = \dfrac{2s}{t^2}$.
- $g = \dfrac{s}{t^2}$.
- $g = \dfrac{s}{2t^2}$.
- $g = \dfrac{2s}{t}$.
= Từ $s = \dfrac{1}{2}gt^2$ suy ra $g = \dfrac{2s}{t^2}$.
? [VD] Thả vật rơi từ trạng thái nghỉ, đo được quãng đường rơi 0,800 m trong thời gian 0,404 s. Gia tốc rơi tự do đo được xấp xỉ
+ 9,80 m/s².
- 4,90 m/s².
- 3,96 m/s².
- 19,6 m/s².
= Từ $s = \dfrac{1}{2}gt^2$ suy ra $g = \dfrac{2s}{t^2} = \dfrac{2.0,800}{0,404^2} \approx 9,80$ m/s².
! Một nhóm học sinh đo gia tốc rơi tự do: thả viên bi thép từ nam châm điện, cổng quang điện đặt cách điểm thả 0,450 m. Ba lần đo thời gian rơi được 0,303 s; 0,302 s; 0,304 s.
D Thời gian rơi trung bình là 0,303 s. | $\dfrac{0,303 + 0,302 + 0,304}{3} = 0,303$ s.
D Gia tốc rơi tự do đo được xấp xỉ 9,8 m/s². | $g = \dfrac{2.0,450}{0,303^2} \approx 9,80$ m/s².
S Dùng viên bi bằng xốp nhẹ có cùng kích thước sẽ cho kết quả chính xác hơn. | Bi xốp chịu ảnh hưởng của lực cản không khí nhiều hơn nên sai số lớn hơn.
S Sai số của phép đo chỉ do đồng hồ đo thời gian gây ra. | Còn có sai số khi đo quãng đường, đặt cổng quang điện, lực cản không khí.
> Thả một vật rơi không vận tốc đầu, đo được thời gian vật đi hết quãng đường 1,25 m là 0,505 s. Gia tốc rơi tự do đo được là bao nhiêu m/s² (làm tròn đến một chữ số sau dấu phẩy)?
# 9,8 | m/s²
= Từ $s = \dfrac{1}{2}gt^2$ suy ra $g = \dfrac{2s}{t^2} = \dfrac{2.1,25}{0,505^2} \approx 9,8$ m/s².

=== 12
? [NB] Trong chuyển động ném ngang (bỏ qua sức cản không khí), chuyển động theo phương ngang là
+ chuyển động thẳng đều.
- chuyển động thẳng nhanh dần đều.
- chuyển động rơi tự do.
- chuyển động thẳng chậm dần đều.
= Theo phương ngang vật không chịu lực nên chuyển động thẳng đều với vận tốc $v_0$.
? [NB] Quỹ đạo của vật bị ném ngang là
+ một nhánh parabol.
- một đường thẳng.
- một đường tròn.
- một đường hyperbol.
= Phương trình quỹ đạo $y = \dfrac{g}{2v_0^2}x^2$ là phương trình parabol.
? [TH] Từ cùng một độ cao, vật A được thả rơi tự do, vật B được ném ngang. Bỏ qua sức cản không khí. Kết luận nào đúng?
+ Hai vật chạm đất cùng lúc.
- Vật A chạm đất trước.
- Vật B chạm đất trước.
- Hai vật chạm đất với cùng tốc độ.
= Theo phương thẳng đứng cả hai đều rơi tự do từ cùng độ cao nên thời gian rơi bằng nhau; vật B còn có vận tốc ngang nên chạm đất với tốc độ lớn hơn.
? [TH] Một vật được ném ngang từ độ cao $h$. Nếu tăng vận tốc ném lên gấp đôi thì
+ tầm xa tăng gấp đôi, thời gian rơi không đổi.
- tầm xa và thời gian rơi đều tăng gấp đôi.
- tầm xa tăng 4 lần.
- thời gian rơi giảm một nửa.
= $t = \sqrt{\dfrac{2h}{g}}$ không phụ thuộc $v_0$; $L = v_0t$ tỉ lệ với $v_0$.
? [VD] Một vật được ném ngang từ độ cao 20 m với vận tốc 15 m/s. Lấy $g = 10$ m/s². Tầm xa của vật là
+ 30 m.
- 20 m.
- 15 m.
- 45 m.
= Thời gian rơi chỉ phụ thuộc độ cao: $t = \sqrt{\dfrac{2h}{g}} = \sqrt{\dfrac{2.20}{10}} = 2$ s. Theo phương ngang, vật chuyển động đều nên tầm xa là $L = v_0t = 15.2 = 30$ m.
? [VD] Một vật được ném xiên từ mặt đất với vận tốc 20 m/s, hướng hợp với phương ngang góc 30°. Lấy $g = 10$ m/s². Độ cao cực đại vật đạt được là
+ 5 m.
- 10 m.
- 20 m.
- 15 m.
= Vận tốc ban đầu có thành phần thẳng đứng $v_0\sin 30^\circ = 10$ m/s. Độ cao cực đại là $H = \dfrac{(v_0\sin\alpha)^2}{2g} = \dfrac{10^2}{2.10} = 5$ m.
! Một viên bi được ném ngang từ mép bàn cao 1,25 m với vận tốc 2 m/s. Lấy $g = 10$ m/s², bỏ qua sức cản không khí.
@ nem
D Thời gian viên bi rơi đến sàn là 0,5 s. | $t = \sqrt{\dfrac{2.1,25}{10}} = 0,5$ s.
S Viên bi chạm sàn cách chân bàn 2 m. | $L = v_0t = 2.0,5 = 1$ m.
D Vận tốc theo phương thẳng đứng khi chạm sàn là 5 m/s. | $v_y = gt = 10.0,5 = 5$ m/s.
S Tốc độ của viên bi khi chạm sàn là 7 m/s. | $v = \sqrt{2^2 + 5^2} = \sqrt{29} \approx 5,4$ m/s.
> Từ độ cao 45 m, một vật được ném theo phương ngang với vận tốc 12 m/s. Lấy $g = 10$ m/s². Tầm xa của vật là bao nhiêu mét?
# 36 | m
= Thời gian rơi chỉ phụ thuộc độ cao: $t = \sqrt{\dfrac{2h}{g}} = \sqrt{\dfrac{2.45}{10}} = 3$ s. Theo phương ngang, vật chuyển động đều nên tầm xa là $L = v_0t = 12.3 = 36$ m.
`);
