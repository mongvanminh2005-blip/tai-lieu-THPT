/* 25 bài theo SGK Vật lí 12 (Kết nối tri thức) và phần câu hỏi bổ sung theo bài.
   Dòng "=== n" chuyển sang bài n; cú pháp câu hỏi giống bank.js. */
const BAI = [
  [1, 'nhiet', 'Cấu trúc của chất. Sự chuyển thể'],
  [2, 'nhiet', 'Nội năng. Định luật I của nhiệt động lực học'],
  [3, 'nhiet', 'Nhiệt độ. Thang nhiệt độ – nhiệt kế'],
  [4, 'nhiet', 'Nhiệt dung riêng'],
  [5, 'nhiet', 'Nhiệt nóng chảy riêng'],
  [6, 'nhiet', 'Nhiệt hoá hơi riêng'],
  [7, 'nhiet', 'Bài tập về vật lí nhiệt'],
  [8, 'khi', 'Mô hình động học phân tử chất khí'],
  [9, 'khi', 'Định luật Boyle'],
  [10, 'khi', 'Định luật Charles'],
  [11, 'khi', 'Phương trình trạng thái của khí lí tưởng'],
  [12, 'khi', 'Áp suất khí theo mô hình động học phân tử. Động năng phân tử và nhiệt độ'],
  [13, 'khi', 'Bài tập về khí lí tưởng'],
  [14, 'tu', 'Từ trường'],
  [15, 'tu', 'Lực từ tác dụng lên dây dẫn mang dòng điện. Cảm ứng từ'],
  [16, 'tu', 'Từ thông. Hiện tượng cảm ứng điện từ'],
  [17, 'tu', 'Máy phát điện xoay chiều'],
  [18, 'tu', 'Ứng dụng hiện tượng cảm ứng điện từ'],
  [19, 'tu', 'Điện từ trường. Mô hình sóng điện từ'],
  [20, 'tu', 'Bài tập về từ trường'],
  [21, 'hatnhan', 'Cấu trúc hạt nhân'],
  [22, 'hatnhan', 'Phản ứng hạt nhân và năng lượng liên kết'],
  [23, 'hatnhan', 'Hiện tượng phóng xạ'],
  [24, 'hatnhan', 'Công nghiệp hạt nhân'],
  [25, 'hatnhan', 'Bài tập về vật lí hạt nhân']
];
const BAI_TONG_HOP = [7, 13, 20, 25];

/* Bài của từng câu trong bank.js, theo thứ tự câu */
const GAN_BAI = {
  nhiet: {tn: [1,1,1,2,2,4,3,5,1,3,5,2,4,4,5,2,4,4], ds: [6,2,1,4], tl: [4,3,5,6,4,4]},
  khi: {tn: [8,9,10,9,11,12,11,8,12,10,12,9,9,9,10,11,11,12], ds: [10,11,9,12], tl: [9,9,11,11,11,12]},
  tu: {tn: [14,14,15,15,16,16,15,14,15,16,17,19,15,15,16,16,17,18], ds: [17,16,15,17], tl: [15,16,16,15,18,19]},
  hatnhan: {tn: [21,21,21,23,22,23,23,23,21,22,23,23,23,23,23,22,22,23], ds: [22,23,24,22], tl: [21,23,23,22,23,24]}
};
for (const id in Q) { const q = Q[id], i = +id.split('-tn')[1] || +id.split('-ds')[1] || +id.split('-tl')[1]; q.bai = GAN_BAI[q.ch][q.loai][i - 1]; }

const BANK2 = String.raw`
=== 1
? [TH] Điểm khác nhau giữa sự sôi và sự bay hơi của cùng một chất lỏng là sự sôi
+ xảy ra cả trong lòng chất lỏng, ở nhiệt độ xác định ứng với áp suất trên mặt thoáng.
- chỉ xảy ra ở mặt thoáng, ở mọi nhiệt độ.
- không cần cung cấp nhiệt lượng.
- xảy ra ở mọi nhiệt độ, cả trong lòng và trên mặt chất lỏng.
= Bay hơi xảy ra ở mặt thoáng tại mọi nhiệt độ. Sôi xảy ra ở cả trong lòng chất lỏng và ở nhiệt độ sôi.
? [NB] Chất nào sau đây là chất rắn vô định hình?
+ Thuỷ tinh.
- Muối ăn.
- Kim cương.
- Sắt.
= Thuỷ tinh không có cấu trúc tinh thể và mềm dần khi nung nóng. Ba chất còn lại có cấu trúc tinh thể.
? [TH] So với thể rắn và thể lỏng, chất ở thể khí dễ nén hơn vì
+ khoảng cách giữa các phân tử khí rất lớn.
- phân tử khí có khối lượng nhỏ hơn.
- phân tử khí hút nhau rất mạnh.
- phân tử khí co lại được khi bị ép.
= Nén khí là làm giảm khoảng trống giữa các phân tử, kích thước phân tử không đổi.
> Khối lượng mol của nước là 18 g/mol, $N_A = 6,02.10^{23}$ mol⁻¹. Số phân tử nước trong 9 g nước là $x.10^{23}$. Tìm $x$.
# 3,01 |
= Số mol nước là $n = \dfrac{9}{18} = 0,5$ mol. Số phân tử là $N = nN_A = 0,5.6,02.10^{23} = 3,01.10^{23}$ nên $x = 3,01$.

=== 2
? [TH] Trường hợp nào nội năng của vật tăng nhờ thực hiện công?
+ Cọ xát miếng kim loại lên mặt bàn làm nó nóng lên.
- Thả miếng kim loại vào cốc nước nóng.
- Phơi miếng kim loại dưới ánh nắng.
- Đặt miếng kim loại lên bếp đang nóng.
= Cọ xát là thực hiện công. Ba trường hợp còn lại là truyền nhiệt.
? [TH] Một khối khí được giữ trong bình kín, thể tích không đổi và nhận nhiệt lượng $Q$. Hệ thức nào đúng?
+ $\Delta U = Q$ với $Q>0$
- $\Delta U = A$ với $A>0$
- $\Delta U = 0$
- $\Delta U = Q$ với $Q<0$
= Thể tích không đổi nên $A = 0$, toàn bộ nhiệt nhận được làm tăng nội năng.
> Người ta thực hiện công 150 J để nén khí trong xi lanh. Khí toả ra môi trường nhiệt lượng 40 J. Nội năng của khí tăng bao nhiêu jun?
# 110 | J
= Khí nhận công nên $A = 150$ J, toả nhiệt nên $Q = -40$ J. Theo định luật 1 của nhiệt động lực học, $\Delta U = A + Q = 150 - 40 = 110$ J.
> Khí trong xi lanh nhận nhiệt lượng 500 J và nội năng tăng 320 J. Độ lớn công mà khí thực hiện là bao nhiêu jun?
# 180 | J
= $A = \Delta U - Q = 320 - 500 = -180$ J, tức là khí sinh công 180 J.

=== 3
? [NB] Nhiệt kế hoạt động dựa trên
+ sự phụ thuộc vào nhiệt độ của một tính chất vật lí, như thể tích chất lỏng hay điện trở.
- sự phụ thuộc của khối lượng vào nhiệt độ.
- sự phụ thuộc của trọng lượng vào độ cao.
- sự phụ thuộc của thời gian vào nhiệt độ.
= Ví dụ nhiệt kế rượu dựa trên sự nở vì nhiệt, nhiệt kế điện trở dựa trên sự thay đổi điện trở.
? [NB] Hai vật tiếp xúc nhau và ở trạng thái cân bằng nhiệt. Khi đó hai vật có cùng
+ nhiệt độ.
- nội năng.
- khối lượng.
- nhiệt dung riêng.
= Cùng nhiệt độ thì không còn sự truyền nhiệt giữa hai vật. Nội năng của chúng có thể khác nhau.
? [TH] Nhiệt độ của một vật là 300 K. Trong thang Celsius, lấy $T = t + 273$, nhiệt độ này là
+ 27 °C.
- 573 °C.
- −27 °C.
- 127 °C.
= Từ $T = t + 273$ suy ra $t = T - 273 = 300 - 273 = 27$ °C.
? [TH] Thang nhiệt độ Celsius chọn hai mốc nào ở áp suất tiêu chuẩn?
+ Nước đá đang tan là 0 °C và nước sôi là 100 °C.
- Nước đá đang tan là 32 °C và nước sôi là 212 °C.
- Nhiệt độ không tuyệt đối là 0 °C và nước sôi là 100 °C.
- Nước đá đang tan là 0 °C và cơ thể người là 100 °C.
= 32 và 212 là hai mốc tương ứng của thang Fahrenheit.
! Cho vật A ở 80 °C tiếp xúc với vật B ở 20 °C, hai vật cách nhiệt với môi trường. Lấy $T = t + 273$.
D Nhiệt năng truyền từ vật A sang vật B. | Nhiệt truyền từ vật có nhiệt độ cao sang vật có nhiệt độ thấp.
S Có thể kết luận chắc chắn nội năng của vật A lớn hơn nội năng của vật B. | Nội năng còn phụ thuộc khối lượng và chất làm vật.
D Quá trình truyền nhiệt dừng lại khi hai vật có cùng nhiệt độ. | Khi đó hai vật cân bằng nhiệt.
D Nhiệt độ ban đầu của vật A là 353 K. | $T = 80 + 273 = 353$ K.
> Nitrogen lỏng sôi ở 77 K dưới áp suất tiêu chuẩn. Nhiệt độ này là bao nhiêu °C? Lấy $T = t + 273$.
# -196 | °C
= Từ $T = t + 273$ suy ra $t = T - 273 = 77 - 273 = -196$ °C.

=== 4
? [VD] Cần nhiệt lượng 11,4 kJ để làm nóng 0,3 kg một kim loại từ 20 °C lên 120 °C. Nhiệt dung riêng của kim loại đó là
+ 380 J/kg.K.
- 317 J/kg.K.
- 1900 J/kg.K.
- 460 J/kg.K.
= $c = \dfrac{Q}{m\,\Delta t} = \dfrac{11\,400}{0,3.100} = 380$ J/kg.K.
? [TH] Hai vật khối lượng bằng nhau nhận nhiệt lượng bằng nhau. Vật 1 tăng 10 °C, vật 2 tăng 20 °C. Quan hệ giữa hai nhiệt dung riêng là
+ $c_1 = 2c_2$
- $c_1 = \dfrac{c_2}{2}$
- $c_1 = c_2$
- $c_1 = 4c_2$
= $mc_1.10 = mc_2.20$ nên $c_1 = 2c_2$.

=== 5
? [NB] Trong hệ SI, nhiệt nóng chảy riêng có đơn vị là
+ J/kg.
- J/kg.K.
- J.kg.
- J/K.
= $\lambda = \dfrac{Q}{m}$ nên đơn vị là J/kg.
? [VD] Nhiệt nóng chảy riêng của chì là $2,5.10^4$ J/kg. Nhiệt lượng cần để nóng chảy hoàn toàn 2 kg chì ở nhiệt độ nóng chảy là
+ 50 kJ.
- 25 kJ.
- 12,5 kJ.
- 500 kJ.
= $Q = \lambda m = 2,5.10^4.2 = 5.10^4$ J = 50 kJ.
? [TH] Khi nước đá đang tan ở 0 °C, nhiệt lượng nó nhận được dùng để
+ phá vỡ mạng tinh thể, làm tăng thế năng tương tác giữa các phân tử.
- làm tăng động năng trung bình của các phân tử.
- làm tăng nhiệt độ của phần nước đã tan.
- làm giảm nội năng của nước đá.
= Nhiệt độ không đổi nên động năng trung bình không đổi; nội năng tăng do thế năng phân tử tăng.
! Học sinh đo nhiệt nóng chảy riêng của nước đá: đặt dây nung 30 W trong phễu chứa nước đá ở 0 °C. Sau 600 s, phần nước đá tan do dây nung là 54 g.
D Nhiệt lượng dây nung toả ra là 18 000 J. | $Q = P\tau = 30.600 = 18\,000$ J.
D Nên dùng nước đá đang tan ở 0 °C để nhiệt lượng chỉ dùng cho nóng chảy. | Nếu nước đá dưới 0 °C thì một phần nhiệt làm nó nóng lên.
D Giá trị đo được xấp xỉ $3,33.10^5$ J/kg. | $\lambda = \dfrac{18\,000}{0,054} \approx 3,33.10^5$ J/kg.
S Nếu không trừ phần nước đá tan do nhận nhiệt từ phòng thì $\lambda$ tính được lớn hơn giá trị thực. | Khối lượng tan bị tính dư nên $\lambda = Q/m$ tính được nhỏ hơn.
> Tính nhiệt lượng (theo kJ) để biến 0,5 kg nước đá ở −20 °C thành nước ở 0 °C. Cho nhiệt dung riêng của nước đá 2100 J/kg.K, $\lambda = 3,3.10^5$ J/kg.
# 186 | kJ
= Nước đá phải nóng lên đến 0 °C rồi mới nóng chảy: $Q = mc\,\Delta t + \lambda m = 0,5.2100.20 + 3,3.10^5.0,5 = 21\,000 + 165\,000 = 186\,000$ J, tức là 186 kJ.

=== 6
? [NB] Nhiệt hoá hơi riêng của một chất lỏng là nhiệt lượng cần để
+ 1 kg chất lỏng đó hoá hơi hoàn toàn ở nhiệt độ sôi.
- 1 kg chất lỏng đó tăng nhiệt độ thêm 1 K.
- 1 kg chất lỏng đó tăng nhiệt độ đến nhiệt độ sôi.
- một lượng bất kì chất lỏng đó bay hơi ở nhiệt độ phòng.
= Định nghĩa tương tự $\lambda$ nhưng cho quá trình hoá hơi: $L = Q/m$.
? [TH] Trong lúc nước đang sôi ở áp suất không đổi và vẫn được đun, nhiệt độ của nước
+ không đổi.
- tăng đều.
- giảm dần.
- lúc tăng lúc giảm.
= Nhiệt nhận được dùng để chuyển thể, không làm tăng nhiệt độ.
? [TH] Bỏng do hơi nước 100 °C thường nặng hơn bỏng do cùng khối lượng nước 100 °C vì
+ hơi nước ngưng tụ trên da toả thêm nhiệt lượng lớn.
- hơi nước có nhiệt độ cao hơn nước sôi.
- hơi nước có khối lượng riêng lớn hơn nước.
- nước sôi không truyền nhiệt cho da.
= Khi ngưng tụ, mỗi kilôgam hơi toả nhiệt lượng $L$ rất lớn trước khi nguội tiếp như nước.
? [VD] Nhiệt hoá hơi riêng của nước là $2,3.10^6$ J/kg. Nhiệt lượng cần để hoá hơi hoàn toàn 100 g nước ở 100 °C là
+ 230 kJ.
- 23 kJ.
- 2,3 MJ.
- 460 kJ.
= Nước đã ở 100 °C nên chỉ cần nhiệt lượng để hoá hơi: $Q = Lm = 2,3.10^6.0,1 = 2,3.10^5$ J, tức là 230 kJ.
? [VD] Cho $c = 4200$ J/kg.K, $L = 2,3.10^6$ J/kg. Nhiệt lượng để biến 1 kg nước ở 20 °C thành hơi hoàn toàn ở 100 °C là
+ 2636 kJ.
- 2300 kJ.
- 336 kJ.
- 1964 kJ.
= Nước phải nóng lên đến 100 °C rồi mới hoá hơi: $Q = mc\,\Delta t + Lm = 1.4200.80 + 2,3.10^6.1 = 336\,000 + 2\,300\,000 = 2\,636\,000$ J, tức là 2636 kJ.
> Ấm điện 1150 W đang đun nước sôi ở 100 °C. Bỏ qua hao phí, $L = 2,3.10^6$ J/kg. Thời gian để 0,1 kg nước hoá hơi là bao nhiêu giây?
# 200 | s
= Nước đang sôi nên toàn bộ nhiệt lượng ấm toả ra dùng để hoá hơi: $P\tau = Lm$. Suy ra $\tau = \dfrac{Lm}{P} = \dfrac{2,3.10^6.0,1}{1150} = 200$ s.
> Bếp điện cung cấp nhiệt với công suất 2300 W cho nồi nước đang sôi. Lấy $L = 2,3.10^6$ J/kg. Trong 1 phút có bao nhiêu gam nước hoá hơi?
# 60 | g
= $m = \dfrac{2300.60}{2,3.10^6} = 0,06$ kg = 60 g.

=== 8
? [NB] Một mol chất bất kì chứa số phân tử (hoặc nguyên tử) xấp xỉ bằng
+ $6,02.10^{23}$
- $6,02.10^{-23}$
- $1,38.10^{23}$
- $8,31.10^{23}$
= Đó là số Avogadro $N_A$.
? [TH] Khí thực có thể coi gần đúng là khí lí tưởng khi
+ áp suất thấp và nhiệt độ không quá thấp.
- áp suất rất cao và nhiệt độ thấp.
- khí sắp hoá lỏng.
- khí được nén đến khối lượng riêng rất lớn.
= Khi đó các phân tử ở rất xa nhau nên kích thước và lực tương tác của chúng không đáng kể.
? [TH] Mở lọ nước hoa ở góc phòng, một lúc sau cả phòng đều ngửi thấy mùi. Hiện tượng này chứng tỏ
+ các phân tử khí chuyển động hỗn loạn không ngừng và giữa chúng có khoảng cách.
- các phân tử nước hoa nhẹ hơn không khí nên bay lên.
- các phân tử khí đứng yên và đẩy nhau.
- phân tử nước hoa tự nhân lên.
= Đây là hiện tượng khuếch tán, xảy ra nhờ chuyển động nhiệt.
! Quan sát các hạt khói nhỏ lơ lửng trong không khí bằng kính hiển vi.
D Các hạt khói chuyển động theo quỹ đạo gấp khúc, không có quy luật. | Đây là chuyển động Brown.
D Nguyên nhân là các phân tử không khí va chạm vào hạt khói từ mọi phía. | Các va chạm không cân bằng nhau tại mỗi thời điểm.
S Hạt khói càng lớn thì chuyển động càng rõ rệt. | Hạt lớn có khối lượng lớn và các va chạm gần như bù trừ nhau nên khó chuyển động hơn.
D Khi nhiệt độ không khí tăng, các hạt khói chuyển động nhanh hơn. | Phân tử không khí chuyển động nhanh hơn, va chạm mạnh hơn.
> Có bao nhiêu mol khí trong 11 g carbon dioxide? Khối lượng mol của CO₂ là 44 g/mol.
# 0,25 | mol
= $n = \dfrac{m}{M} = \dfrac{11}{44} = 0,25$ mol.
> Một bình chứa 0,2 mol khí. Số phân tử khí trong bình là $x.10^{23}$. Lấy $N_A = 6,02.10^{23}$ mol⁻¹. Tìm $x$ (làm tròn đến một chữ số sau dấu phẩy).
# 1,2 |
= Số phân tử bằng số mol nhân với số Avogadro: $N = nN_A = 0,2.6,02.10^{23} = 1,204.10^{23}$ nên $x \approx 1,2$.

=== 9
? [VD] Khi nén đẳng nhiệt, thể tích khí giảm 4 L thì áp suất tăng từ 1 atm lên 1,5 atm. Thể tích ban đầu của khí là
+ 12 L.
- 8 L.
- 6 L.
- 10 L.
= $1.V = 1,5(V - 4)$, suy ra $V = 12$ L.

=== 10
? [TH] Đun nóng đẳng áp một lượng khí để thể tích tăng gấp đôi. Nhiệt độ tuyệt đối của khí
+ tăng gấp đôi.
- giảm một nửa.
- không đổi.
- tăng gấp bốn.
= $\dfrac{V}{T}$ không đổi nên $V$ và $T$ tăng cùng số lần.
? [VD] Không khí trong một khinh khí cầu hở được đốt nóng đẳng áp từ 17 °C lên 75 °C. Cùng một lượng khí, thể tích tăng
+ 1,2 lần.
- 4,4 lần.
- 1,1 lần.
- 2,0 lần.
= Áp suất không đổi nên thể tích tỉ lệ thuận với nhiệt độ tuyệt đối: $\dfrac{V_2}{V_1} = \dfrac{T_2}{T_1} = \dfrac{75 + 273}{17 + 273} = \dfrac{348}{290} = 1,2$.
? [TH] Trong hệ toạ độ $(p, V)$ với $V$ là trục hoành, đường đẳng áp là đường thẳng
+ song song với trục $OV$.
- song song với trục $Op$.
- đi qua gốc toạ độ.
- cắt cả hai trục.
= $p$ không đổi khi $V$ thay đổi nên đồ thị nằm ngang.
> Một lượng khí ở 27 °C có thể tích 300 cm³. Đun nóng đẳng áp đến 57 °C. Thể tích khí khi đó là bao nhiêu cm³?
# 330 | cm³
= $V_2 = 300.\dfrac{330}{300} = 330$ cm³.
> Đun nóng đẳng áp một lượng khí ở 27 °C cho đến khi thể tích tăng thêm 10%. Nhiệt độ sau cùng của khí là bao nhiêu °C?
# 57 | °C
= $T_2 = 1,1.300 = 330$ K, tức là 57 °C.

=== 11
? [TH] Thể tích của một lượng khí giảm một nửa, nhiệt độ tuyệt đối tăng gấp đôi. Áp suất khí
+ tăng 4 lần.
- không đổi.
- tăng 2 lần.
- giảm 4 lần.
= $p = \dfrac{nRT}{V}$: $T$ gấp 2 và $V$ còn một nửa nên $p$ gấp 4.
? [VD] Một lượng khí có $p_1 = 2$ atm, $V_1 = 6$ L, $T_1 = 300$ K chuyển sang trạng thái $V_2 = 4$ L, $T_2 = 400$ K. Áp suất $p_2$ là
+ 4,0 atm.
- 1,0 atm.
- 2,25 atm.
- 3,0 atm.
= Lượng khí không đổi nên $\dfrac{p_1V_1}{T_1} = \dfrac{p_2V_2}{T_2}$. Suy ra $p_2 = \dfrac{p_1V_1T_2}{T_1V_2} = \dfrac{2.6.400}{300.4} = 4$ atm.

=== 12
? [NB] Hằng số Boltzmann liên hệ với $R$ và $N_A$ theo hệ thức
+ $k = \dfrac{R}{N_A}$
- $k = RN_A$
- $k = \dfrac{N_A}{R}$
- $k = R + N_A$
= Hằng số $R$ tính cho 1 mol khí, còn $k$ tính cho một phân tử nên $k = \dfrac{R}{N_A} = \dfrac{8,31}{6,02.10^{23}} \approx 1,38.10^{-23}$ J/K.
? [TH] Hai bình chứa khí hydrogen và oxygen ở cùng nhiệt độ. So với phân tử oxygen, phân tử hydrogen có
+ cùng động năng tịnh tiến trung bình và tốc độ căn quân phương lớn hơn.
- động năng tịnh tiến trung bình lớn hơn và cùng tốc độ.
- động năng tịnh tiến trung bình nhỏ hơn.
- cùng động năng tịnh tiến trung bình và cùng tốc độ.
= $\overline{E_đ}$ chỉ phụ thuộc $T$; khối lượng nhỏ hơn thì tốc độ lớn hơn.
> Tốc độ căn quân phương của phân tử một chất khí ở 300 K là 400 m/s. Ở 1200 K, tốc độ này là bao nhiêu m/s?
# 800 | m/s
= Tốc độ tỉ lệ với $\sqrt{T}$: $400.\sqrt{4} = 800$ m/s.

=== 14
? [NB] Bên ngoài nam châm thẳng, các đường sức từ có chiều
+ đi ra từ cực Bắc, đi vào cực Nam.
- đi ra từ cực Nam, đi vào cực Bắc.
- đi ra từ cả hai cực.
- đi vào cả hai cực.
= Theo quy ước: ra Bắc, vào Nam.
? [TH] Kim nam châm đặt tự do trong từ trường sẽ nằm cân bằng theo phương
+ tiếp tuyến với đường sức từ tại điểm đó.
- vuông góc với đường sức từ tại điểm đó.
- thẳng đứng.
- hợp với đường sức từ góc 45°.
= Cực Bắc của kim chỉ chiều của từ trường tại điểm đặt kim.
? [TH] Từ trường đều có các đường sức từ là
+ những đường thẳng song song, cùng chiều, cách đều nhau.
- những đường tròn đồng tâm.
- những đường cong kín cắt nhau.
- những đường thẳng toả ra từ một điểm.
= Ví dụ từ trường ở khoảng giữa hai cực của nam châm chữ U.
! Rắc mạt sắt lên tấm nhựa đặt trên một nam châm thẳng rồi gõ nhẹ, ta quan sát được từ phổ.
D Các mạt sắt sắp xếp thành những đường cong nối hai cực của nam châm. | Đó là hình ảnh của các đường sức từ.
S Tại một điểm trong từ trường có thể có hai đường sức từ cắt nhau. | Tại mỗi điểm chỉ vẽ được một đường sức từ.
D Gần hai cực, đường sức dày hơn, cho biết từ trường ở đó mạnh hơn. | Mật độ đường sức biểu thị độ mạnh yếu của từ trường.
D Chiều của đường sức tại một điểm là chiều từ cực Nam đến cực Bắc của kim nam châm đặt tại đó. | Đây là quy ước về chiều của từ trường.

=== 15
? [VD] Đoạn dây dài 0,5 m mang dòng điện 4 A đặt vuông góc với từ trường đều 0,1 T. Lực từ tác dụng lên dây là
+ 0,2 N.
- 0,8 N.
- 0,02 N.
- 2,0 N.
= Dây vuông góc với từ trường nên $\sin\alpha = 1$ và $F = BIL = 0,1.4.0,5 = 0,2$ N.

=== 16
? [TH] Từ thông qua một khung dây phẳng đặt trong từ trường đều có độ lớn cực đại khi mặt phẳng khung
+ vuông góc với các đường sức từ.
- song song với các đường sức từ.
- hợp với các đường sức từ góc 45°.
- hợp với các đường sức từ góc 30°.
= Khi đó pháp tuyến song song với $\vec{B}$ và $|\cos\alpha| = 1$.

=== 17
? [NB] Khung $N$ vòng, diện tích $S$, quay đều với tốc độ góc $\omega$ trong từ trường đều $B$ vuông góc trục quay. Suất điện động cực đại là
+ $E_0 = NBS\omega$
- $E_0 = \dfrac{NBS}{\omega}$
- $E_0 = \dfrac{NBS\omega}{\sqrt{2}}$
- $E_0 = BS\omega$
= Từ thông cực đại qua khung là $NBS$, lấy đạo hàm theo thời gian được thêm thừa số $\omega$.
? [VD] Máy phát điện xoay chiều một pha có rôto gồm 4 cặp cực, quay 750 vòng/phút. Tần số dòng điện phát ra là
+ 50 Hz.
- 60 Hz.
- 100 Hz.
- 25 Hz.
= $f = \dfrac{np}{60} = \dfrac{750.4}{60} = 50$ Hz.
? [TH] Điện áp hiệu dụng của mạng điện gia đình là 220 V. Giá trị cực đại của điện áp này xấp xỉ
+ 311 V.
- 220 V.
- 156 V.
- 440 V.
= Giá trị cực đại gấp $\sqrt{2}$ lần giá trị hiệu dụng: $U_0 = U\sqrt{2} = 220\sqrt{2} \approx 311$ V.
? [NB] Dòng điện xoay chiều là dòng điện có
+ cường độ biến thiên điều hoà theo thời gian.
- chiều không đổi, cường độ thay đổi.
- cường độ và chiều không đổi.
- cường độ tăng đều theo thời gian.
= Biểu thức của dòng điện xoay chiều là $i = I_0\cos(\omega t + \varphi)$, tức là cường độ biến thiên điều hoà theo thời gian.
> Máy phát điện xoay chiều một pha có 2 cặp cực. Để phát dòng điện tần số 50 Hz, rôto phải quay với tốc độ bao nhiêu vòng/giây?
# 25 | vòng/s
= $n = \dfrac{f}{p} = \dfrac{50}{2} = 25$ vòng/giây.
> Đặt điện áp xoay chiều có giá trị hiệu dụng 100 V vào hai đầu điện trở 50 Ω. Nhiệt lượng toả ra trong 1 phút là bao nhiêu kJ?
# 12 | kJ
= Đổi 1 phút = 60 s. Nhiệt lượng toả ra tính theo giá trị hiệu dụng: $Q = \dfrac{U^2}{R}t = \dfrac{100^2}{50}.60 = 12\,000$ J, tức là 12 kJ.

=== 18
? [NB] Máy biến áp là thiết bị dùng để
+ thay đổi điện áp xoay chiều mà không thay đổi tần số.
- thay đổi tần số của dòng điện xoay chiều.
- biến dòng điện một chiều thành xoay chiều.
- tăng công suất của dòng điện.
= Máy biến áp hoạt động dựa trên cảm ứng điện từ, tần số ở hai cuộn bằng nhau.
? [TH] Khi giữ nguyên công suất truyền đi và đường dây, tăng điện áp truyền tải lên 10 lần thì công suất hao phí
+ giảm 100 lần.
- giảm 10 lần.
- tăng 10 lần.
- tăng 100 lần.
= $\Delta P = \dfrac{P^2R}{U^2}$ (hệ số công suất bằng 1) nên tỉ lệ nghịch với $U^2$.
? [TH] Bếp từ làm nóng đáy nồi kim loại nhờ
+ dòng điện cảm ứng (dòng điện xoáy) xuất hiện trong đáy nồi.
- ngọn lửa phía dưới mặt kính.
- mặt kính được nung đỏ rồi truyền nhiệt cho nồi.
- tia hồng ngoại do cuộn dây phát ra.
= Từ trường biến thiên của cuộn dây sinh dòng điện xoáy trong đáy nồi, dòng này toả nhiệt.
? [TH] Lõi của máy biến áp được ghép từ nhiều lá thép mỏng cách điện với nhau để
+ giảm hao phí do dòng điện xoáy.
- tăng khối lượng của lõi.
- tăng dòng điện xoáy trong lõi.
- làm giảm từ thông qua các cuộn dây.
= Các lớp cách điện làm tăng điện trở đối với dòng điện xoáy.
! Máy biến áp lí tưởng có cuộn sơ cấp 1000 vòng, cuộn thứ cấp 50 vòng. Điện áp hiệu dụng ở hai đầu cuộn sơ cấp là 220 V.
D Đây là máy hạ áp. | $N_2 < N_1$ nên $U_2 < U_1$.
D Điện áp hiệu dụng ở hai đầu cuộn thứ cấp là 11 V. | $U_2 = 220.\dfrac{50}{1000} = 11$ V.
S Nối cuộn sơ cấp với ắc quy (điện áp không đổi) thì máy vẫn hoạt động bình thường. | Dòng điện không đổi không làm từ thông biến thiên.
D Khi dòng điện thứ cấp là 4 A thì dòng điện sơ cấp là 0,2 A. | $I_1 = I_2\dfrac{N_2}{N_1} = 4.0,05 = 0,2$ A.
> Máy biến áp lí tưởng có cuộn sơ cấp 1100 vòng nối vào điện áp hiệu dụng 220 V. Để điện áp thứ cấp là 6 V thì cuộn thứ cấp phải có bao nhiêu vòng?
# 30 | vòng
= $N_2 = 1100.\dfrac{6}{220} = 30$ vòng.

=== 19
? [NB] Khi điện trường tại một nơi biến thiên theo thời gian thì tại nơi đó xuất hiện
+ từ trường.
- trường hấp dẫn.
- dòng điện không đổi.
- điện tích mới.
= Điện trường biến thiên sinh từ trường và ngược lại, tạo thành điện từ trường.
? [NB] Trong chân không, mọi sóng điện từ đều có cùng
+ tốc độ.
- tần số.
- bước sóng.
- năng lượng.
= Tốc độ này là $c \approx 3.10^8$ m/s.
? [TH] Trong các loại sóng điện từ sau, loại nào có bước sóng dài nhất?
+ Sóng vô tuyến.
- Tia hồng ngoại.
- Tia tử ngoại.
- Tia X.
= Thứ tự bước sóng giảm dần: vô tuyến, hồng ngoại, ánh sáng nhìn thấy, tử ngoại, tia X, tia gamma.
? [TH] Khi sóng điện từ truyền từ không khí vào nước, đại lượng nào không đổi?
+ Tần số.
- Tốc độ.
- Bước sóng.
- Cả tốc độ và bước sóng.
= Tần số do nguồn quyết định; tốc độ và bước sóng giảm khi vào nước.
! Một đài FM phát sóng điện từ tần số 100 MHz. Lấy $c = 3.10^8$ m/s.
D Bước sóng trong chân không của sóng này là 3 m. | $\lambda = \dfrac{3.10^8}{10^8} = 3$ m.
D Vectơ $\vec{E}$ và $\vec{B}$ của sóng luôn vuông góc với nhau. | Cả hai cũng vuông góc với phương truyền sóng.
S Tại một điểm, khi $E$ đạt cực đại thì $B$ bằng 0. | $E$ và $B$ cùng pha nên cùng đạt cực đại.
D Sóng này mang theo năng lượng. | Anten thu nhận được một phần năng lượng đó.
> Một ra đa phát xung sóng điện từ và nhận được xung phản xạ từ máy bay sau 0,2 ms. Lấy $c = 3.10^8$ m/s. Máy bay cách ra đa bao nhiêu km?
# 30 | km
= $s = \dfrac{ct}{2} = \dfrac{3.10^8.2.10^{-4}}{2} = 3.10^4$ m = 30 km.

=== 21
? [NB] Hạt nhân có 13 proton và 14 neutron được kí hiệu là
+ $\nuc{27}{13}{Al}$
- $\nuc{14}{13}{Al}$
- $\nuc{13}{14}{Al}$
- $\nuc{27}{14}{Al}$
= Số hiệu nguyên tử bằng số proton: $Z = 13$. Số khối bằng tổng số proton và số neutron: $A = 13 + 14 = 27$. Kí hiệu là $\nuc{27}{13}{Al}$.
? [NB] Hạt nhân $\nuc{56}{26}{Fe}$ có bao nhiêu nucleon?
+ 56
- 26
- 30
- 82
= Số nucleon chính là số khối $A = 56$.
! Chlorine trong tự nhiên gồm hai đồng vị $\nuc{35}{17}{Cl}$ (khoảng 75%) và $\nuc{37}{17}{Cl}$ (khoảng 25%).
D Hai hạt nhân này có cùng số proton. | Cả hai có $Z = 17$.
D Hạt nhân $\nuc{37}{17}{Cl}$ có 20 neutron. | $37 - 17 = 20$.
D Hai nguyên tử trung hoà tương ứng có cùng số electron. | Số electron bằng số proton, là 17.
S Khối lượng nguyên tử trung bình của chlorine xấp xỉ 36,5 u. | $0,75.35 + 0,25.37 = 35,5$ u.
> Hạt nhân $\nuc{238}{92}{U}$ có số neutron nhiều hơn số proton bao nhiêu hạt?
# 54 | hạt
= Hạt nhân có 92 proton và $238 - 92 = 146$ neutron. Số neutron nhiều hơn số proton là $146 - 92 = 54$ hạt.

=== 22
? [TH] Phản ứng hạt nhân toả năng lượng khi tổng khối lượng các hạt trước phản ứng
+ lớn hơn tổng khối lượng các hạt sau phản ứng.
- nhỏ hơn tổng khối lượng các hạt sau phản ứng.
- bằng tổng khối lượng các hạt sau phản ứng.
- bằng không.
= Phần khối lượng giảm đi ứng với năng lượng toả ra $W = (m_t - m_s)c^2$.
? [TH] Cho phản ứng $\nuc{14}{7}{N} + \nuc{4}{2}{He} \to \nuc{17}{8}{O} + X$. Hạt $X$ là
+ proton.
- neutron.
- electron.
- hạt α.
= Theo định luật bảo toàn số khối và điện tích, hạt $X$ có $A = 14 + 4 - 17 = 1$ và $Z = 7 + 2 - 8 = 1$. Đó là $\nuc{1}{1}{H}$, tức là proton.
> Trong một phản ứng hạt nhân, tổng khối lượng các hạt giảm 0,02 u. Lấy 1 u = 931,5 MeV/c². Năng lượng toả ra là bao nhiêu MeV (làm tròn đến một chữ số sau dấu phẩy)?
# 18,6 | MeV
= $W = 0,02.931,5 = 18,63$ MeV.

=== 23
? [TH] Tia phóng xạ nào có khả năng đâm xuyên mạnh nhất?
+ Tia γ
- Tia α
- Tia β⁻
- Tia β⁺
= Tia α bị chặn bởi tờ giấy, tia β bởi lá nhôm vài milimét, còn tia γ cần lớp chì hoặc bê tông dày.

=== 24
? [NB] Trong lò phản ứng của nhà máy điện hạt nhân hiện nay, năng lượng được giải phóng từ
+ phản ứng phân hạch dây chuyền có điều khiển.
- phản ứng nhiệt hạch có điều khiển.
- phản ứng đốt cháy uranium trong oxygen.
- sự phóng xạ α của uranium.
= Phản ứng dây chuyền được giữ ở mức ổn định nhờ các thanh điều khiển.
? [NB] Nhiên liệu phân hạch thường dùng trong lò phản ứng hạt nhân là
+ $\nuc{235}{92}{U}$
- $\nuc{12}{6}{C}$
- $\nuc{4}{2}{He}$
- $\nuc{56}{26}{Fe}$
= Uranium 235 dễ phân hạch khi hấp thụ neutron chậm.
? [TH] Đồng vị $\nuc{14}{6}{C}$ thường được dùng để
+ xác định tuổi của các mẫu vật có nguồn gốc sinh vật.
- làm nhiên liệu cho nhà máy điện hạt nhân.
- chế tạo nam châm vĩnh cửu.
- đo nhiệt độ lò luyện kim.
= Sinh vật chết ngừng trao đổi carbon nên lượng carbon 14 giảm dần theo quy luật phóng xạ.
? [TH] Biện pháp nào **không** giúp giảm tác hại của tia phóng xạ đối với người làm việc?
+ Ở gần nguồn phóng xạ lâu hơn để cơ thể quen dần.
- Giảm thời gian tiếp xúc với nguồn.
- Tăng khoảng cách đến nguồn.
- Dùng tấm chắn bằng vật liệu phù hợp.
= Ba nguyên tắc bảo vệ: thời gian ngắn, khoảng cách xa, có che chắn.
? [TH] Trong nhà máy điện hạt nhân, thứ tự biến đổi năng lượng chủ yếu là
+ năng lượng hạt nhân → nhiệt năng → cơ năng → điện năng.
- năng lượng hạt nhân → điện năng → cơ năng → nhiệt năng.
- hoá năng → nhiệt năng → cơ năng → điện năng.
- năng lượng hạt nhân → cơ năng → nhiệt năng → điện năng.
= Nhiệt từ lò tạo hơi nước, hơi nước làm quay tuabin, tuabin kéo máy phát điện.
> Một nhà máy điện hạt nhân có công suất điện 1000 MW và hiệu suất 32%. Công suất nhiệt của lò phản ứng là bao nhiêu MW?
# 3125 | MW
= $P_{nhiệt} = \dfrac{1000}{0,32} = 3125$ MW.
`;
themCauHoi(BANK2);
