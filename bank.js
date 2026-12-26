/* Ngân hàng câu hỏi Vật lý 12.
   Cú pháp mỗi chương:
   ? [NB|TH|VD] câu hỏi    + đáp án đúng    - đáp án nhiễu    = lời giải
   ! đề dẫn câu đúng/sai   D ý đúng | vì sao    S ý sai | vì sao
   > câu trả lời ngắn      # đáp số | đơn vị    = lời giải
   @ tên hình (đặt ngay sau dòng ?, ! hoặc >)
   Công thức đặt giữa hai dấu $. Thêm câu mới ở CUỐI mỗi loại để không lệch lịch sử làm bài. */
const BANK_RAW = {
nhiet: String.raw`

? [NB] Phát biểu nào sau đây **sai** khi nói về mô hình động học phân tử?
+ Các phân tử chỉ chuyển động khi vật được nung nóng.
- Các chất được cấu tạo từ các phân tử.
- Giữa các phân tử có lực tương tác hút và đẩy.
- Phân tử chuyển động càng nhanh thì nhiệt độ của vật càng cao.
= Các phân tử luôn chuyển động không ngừng ở mọi nhiệt độ, không cần nung nóng.
? [NB] Đặc điểm nào là của chất rắn kết tinh?
+ Có nhiệt độ nóng chảy xác định.
- Không có cấu trúc tinh thể.
- Mềm dần khi được nung nóng.
- Không có hình dạng xác định.
= Chất rắn kết tinh có cấu trúc tinh thể và nóng chảy ở một nhiệt độ xác định. Ba phương án còn lại không phải tính chất của nó.
? [NB] Quá trình chất chuyển trực tiếp từ thể rắn sang thể khí gọi là
+ sự thăng hoa.
- sự bay hơi.
- sự ngưng kết.
- sự nóng chảy.
= Rắn sang khí là thăng hoa; quá trình ngược lại là ngưng kết.
? [NB] Nội năng của một vật là
+ tổng động năng và thế năng của các phân tử cấu tạo nên vật.
- tổng động năng và thế năng của vật trong chuyển động cơ học.
- nhiệt lượng mà vật nhận được trong quá trình truyền nhiệt.
- động năng chuyển động có hướng của cả vật.
= Nội năng tính trên các phân tử bên trong vật, khác với cơ năng của cả vật.
? [NB] Trong hệ thức $\Delta U = A + Q$, quy ước dấu nào đúng?
+ $Q>0$ khi hệ nhận nhiệt, $A>0$ khi hệ nhận công.
- $Q>0$ khi hệ nhận nhiệt, $A>0$ khi hệ sinh công.
- $Q>0$ khi hệ toả nhiệt, $A>0$ khi hệ nhận công.
- $Q>0$ khi hệ toả nhiệt, $A>0$ khi hệ sinh công.
= Hệ nhận thì dương, hệ cho đi thì âm, áp dụng cho cả nhiệt và công.
? [NB] Đơn vị của nhiệt dung riêng trong hệ SI là
+ J/kg.K.
- J/kg.
- J/K.
- J.kg/K.
= Từ $c = \dfrac{Q}{m\,\Delta T}$ suy ra đơn vị J/(kg.K). Đơn vị J/kg là của $\lambda$ và $L$.
? [NB] Nhiệt độ không tuyệt đối (0 K) ứng với nhiệt độ nào trong thang Celsius?
+ −273,15 °C
- 0 °C
- 273,15 °C
- −100 °C
= Nhiệt độ không tuyệt đối là 0 K. Đổi sang thang Celsius: $t = T - 273,15 = 0 - 273,15 = -273,15$ °C.
? [NB] Nhiệt nóng chảy riêng của một chất là nhiệt lượng cần để
+ làm 1 kg chất đó nóng chảy hoàn toàn ở nhiệt độ nóng chảy.
- làm 1 kg chất đó tăng thêm 1 K.
- làm 1 kg chất đó hoá hơi hoàn toàn ở nhiệt độ sôi.
- làm một khối chất bất kì nóng chảy hoàn toàn từ nhiệt độ phòng.
= Định nghĩa gắn với 1 kg và ở đúng nhiệt độ nóng chảy: $\lambda = Q/m$.
? [TH] Sau khi bôi cồn lên da, ta thấy mát vì
+ cồn bay hơi lấy nhiệt từ da.
- cồn luôn có nhiệt độ thấp hơn 0 °C.
- cồn ngưng tụ trên da và toả nhiệt.
- cồn ngăn da nhận nhiệt từ không khí.
= Các phân tử cồn có động năng lớn thoát ra, phần cồn còn lại nguội đi và thu nhiệt từ da.
? [TH] Một vật nóng lên từ 27 °C đến 77 °C. Độ tăng nhiệt độ của vật tính theo thang Kelvin là
+ 50 K.
- 323 K.
- 350 K.
- 223 K.
= Độ chia hai thang bằng nhau: $\Delta T = \Delta t = 77 - 27 = 50$ K.
? [TH] Hình bên là đồ thị nhiệt độ theo thời gian khi đun một khối nước đá. Đoạn BC ứng với quá trình nào?
@ dun
+ Nước đá đang nóng chảy.
- Nước đá đang nóng lên.
- Nước đang sôi.
- Nước lỏng đang nóng lên.
= Nhiệt độ giữ ở 0 °C trong khi vẫn nhận nhiệt: nước đá đang nóng chảy. Đoạn DE nằm ngang ở 100 °C mới là sôi.
? [TH] Khối khí trong xi lanh vừa nhận nhiệt vừa giãn nở đẩy pit-tông. Dấu của $Q$ và $A$ trong $\Delta U = A + Q$ là
+ $Q>0$ và $A<0$.
- $Q>0$ và $A>0$.
- $Q<0$ và $A<0$.
- $Q<0$ và $A>0$.
= Nhận nhiệt nên $Q>0$; khí giãn nở là sinh công nên $A<0$.
? [TH] Nước thường được dùng làm chất làm mát động cơ chủ yếu vì
+ nước có nhiệt dung riêng lớn nên thu được nhiều nhiệt mà nhiệt độ tăng ít.
- nước có nhiệt dung riêng nhỏ nên nóng lên rất nhanh.
- nước có khối lượng riêng nhỏ hơn dầu.
- nước không bao giờ sôi trong động cơ.
= Từ $\Delta t = \dfrac{Q}{mc}$: cùng $Q$ và $m$, $c$ càng lớn thì $\Delta t$ càng nhỏ.
? [VD] Cho nhiệt dung riêng của nước là 4200 J/kg.K. Nhiệt lượng cần để đun 2 kg nước từ 20 °C đến 80 °C là
+ 504 kJ.
- 672 kJ.
- 168 kJ.
- 252 kJ.
= $Q = mc\,\Delta t = 2.4200.60 = 504\,000$ J = 504 kJ.
? [VD] Nhiệt nóng chảy riêng của nước đá là $3,34.10^5$ J/kg. Nhiệt lượng cần để làm nóng chảy hoàn toàn 500 g nước đá ở 0 °C là
+ 167 kJ.
- 334 kJ.
- 668 kJ.
- 16,7 kJ.
= $Q = \lambda m = 3,34.10^5.0,5 = 1,67.10^5$ J = 167 kJ.
? [VD] Người ta truyền cho khí trong xi lanh nhiệt lượng 100 J. Khí nở ra, thực hiện công 70 J đẩy pit-tông. Độ biến thiên nội năng của khí là
+ 30 J.
- 170 J.
- −30 J.
- −170 J.
= $Q = +100$ J, $A = -70$ J nên $\Delta U = 100 - 70 = 30$ J.
? [VD] Trộn 200 g nước ở 80 °C với 300 g nước ở 20 °C. Bỏ qua trao đổi nhiệt với môi trường. Nhiệt độ khi cân bằng là
+ 44 °C.
- 50 °C.
- 56 °C.
- 40 °C.
= $0,2.(80-t) = 0,3.(t-20)$, suy ra $t = \dfrac{16+6}{0,5} = 44$ °C.
? [VD] Ấm điện công suất 1500 W có hiệu suất 80%. Thời gian để đun 1,5 kg nước từ 20 °C đến 100 °C là bao nhiêu? Cho $c = 4200$ J/kg.K.
+ 7,0 phút.
- 5,6 phút.
- 8,8 phút.
- 4,5 phút.
= Nước nhận nhiệt lượng $Q = mc\,\Delta t = 1,5.4200.80 = 504\,000$ J. Chỉ 80% công suất của ấm có ích nên thời gian đun là $\tau = \dfrac{Q}{HP} = \dfrac{504\,000}{0,8.1500} = 420$ s, tức là 7 phút.

! Dùng bếp có công suất toả nhiệt 200 W đun 0,2 kg nước đá từ −10 °C. Bỏ qua hao phí nhiệt. Cho nhiệt dung riêng của nước đá 2100 J/kg.K, của nước 4200 J/kg.K; $\lambda = 3,3.10^5$ J/kg; $L = 2,3.10^6$ J/kg.
D Nhiệt lượng để nước đá tăng từ −10 °C lên 0 °C là 4200 J. | $Q = 0,2.2100.10 = 4200$ J.
S Trong khi nước đá nóng chảy, nhiệt độ của nó tăng dần. | Nhiệt độ giữ ở 0 °C cho đến khi tan hết.
D Thời gian để nước đá ở 0 °C nóng chảy hoàn toàn là 330 s. | $\tau = \dfrac{0,2.3,3.10^5}{200} = 330$ s.
S Thời gian để nước hoá hơi hoàn toàn ở 100 °C ngắn hơn thời gian đun nước từ 0 °C đến 100 °C. | Hoá hơi cần 460 000 J, trong khi đun từ 0 °C đến 100 °C chỉ cần 84 000 J.
! Một khối khí trong xi lanh nằm ngang nhận nhiệt lượng 250 J. Khí nở ra, đẩy pit-tông đi 20 cm với lực đẩy không đổi 600 N.
D Khối khí đã thực hiện công có độ lớn 120 J. | $|A| = Fs = 600.0,2 = 120$ J.
D Trong hệ thức $\Delta U = A + Q$ thì $A = -120$ J. | Khí sinh công nên $A$ mang dấu âm.
S Nội năng của khí tăng 370 J. | Không được cộng hai độ lớn: phải lấy $250 - 120$.
D Nội năng của khí tăng 130 J. | $\Delta U = -120 + 250 = 130$ J.
! Xét cấu trúc phân tử của một chất ở các thể rắn, lỏng, khí.
D Ở thể khí, khoảng cách giữa các phân tử rất lớn so với kích thước của chúng. | Vì vậy chất khí dễ nén.
D Ở thể lỏng, chất có thể tích riêng nhưng không có hình dạng riêng. | Chất lỏng có hình dạng của phần bình chứa nó.
S Ở thể rắn, các phân tử đứng yên hoàn toàn. | Chúng dao động quanh vị trí cân bằng xác định.
D Khi nhiệt độ tăng, chuyển động nhiệt của các phân tử nhanh hơn. | Nhiệt độ phản ánh mức độ chuyển động nhiệt của phân tử.
! Học sinh đo nhiệt dung riêng của nước bằng dây nung công suất không đổi 15 W nhúng trong 0,15 kg nước. Trong 420 s, nhiệt độ nước tăng 10 °C.
D Cần đo khối lượng nước, công suất dây nung, thời gian đun và nhiệt độ nước. | Đó là các đại lượng có trong công thức tính $c$.
D Nhiệt dung riêng được tính bằng $c = \dfrac{P\tau}{m\,\Delta t}$. | Cho nhiệt lượng dây toả ra bằng nhiệt lượng nước thu vào.
D Kết quả đo được là 4200 J/kg.K. | $c = \dfrac{15.420}{0,15.10} = 4200$ J/kg.K.
S Do bỏ qua nhiệt truyền ra bình và môi trường, giá trị đo được nhỏ hơn giá trị thực. | Nước thực nhận ít hơn $P\tau$, nên lấy $P\tau$ để tính sẽ cho kết quả lớn hơn giá trị thực.

> Tính nhiệt lượng cần để làm nóng 0,5 kg nhôm từ 20 °C đến 120 °C theo đơn vị kJ. Nhiệt dung riêng của nhôm là 880 J/kg.K.
# 44 | kJ
= $Q = 0,5.880.100 = 44\,000$ J = 44 kJ.
> Nhiệt độ cơ thể người khoẻ mạnh khoảng 37 °C. Nhiệt độ này bằng bao nhiêu kelvin? Lấy $T = t + 273$.
# 310 | K
= Đổi từ thang Celsius sang thang Kelvin thì cộng thêm 273: $T = 37 + 273 = 310$ K.
> Thả một khối nước đá ở 0 °C vào 400 g nước ở 21 °C. Khi cân bằng, nước đá vừa tan hết và hệ ở 0 °C. Bỏ qua trao đổi nhiệt với bên ngoài. Cho $c = 4200$ J/kg.K, $\lambda = 3,36.10^5$ J/kg. Khối lượng nước đá là bao nhiêu gam?
# 105 | g
= $m\lambda = 0,4.4200.21 = 35\,280$ J, suy ra $m = \dfrac{35\,280}{3,36.10^5} = 0,105$ kg = 105 g.
> Nhiệt hoá hơi riêng của nước ở 100 °C là $2,3.10^6$ J/kg. Để hoá hơi hoàn toàn 200 g nước ở 100 °C cần nhiệt lượng bao nhiêu kJ?
# 460 | kJ
= $Q = Lm = 2,3.10^6.0,2 = 4,6.10^5$ J = 460 kJ.
> Nước đổ từ đỉnh một thác cao 84 m. Giả sử toàn bộ cơ năng chuyển thành nhiệt làm nóng nước. Lấy $g = 10$ m/s², $c = 4200$ J/kg.K. Nhiệt độ nước ở chân thác tăng thêm bao nhiêu °C?
# 0,2 | °C
= $mgh = mc\,\Delta t$, suy ra $\Delta t = \dfrac{gh}{c} = \dfrac{10.84}{4200} = 0,2$ °C.
> Ấm điện công suất 1000 W đun 1 kg nước từ 25 °C đến 100 °C mất 350 s. Cho $c = 4200$ J/kg.K. Hiệu suất của ấm là bao nhiêu phần trăm?
# 90 | %
= Nước nhận nhiệt lượng $mc\,\Delta t = 1.4200.75 = 315\,000$ J, ấm tiêu thụ điện năng $P\tau = 1000.350 = 350\,000$ J. Hiệu suất là $H = \dfrac{315\,000}{350\,000} = 90\%$.
`,
khi: String.raw`

? [NB] Tính chất nào **không** phải của phân tử khí lí tưởng?
+ Luôn hút nhau mạnh trong suốt thời gian chuyển động.
- Có kích thước rất nhỏ so với khoảng cách giữa chúng.
- Va chạm đàn hồi với thành bình.
- Chuyển động hỗn loạn không ngừng.
= Với khí lí tưởng, lực tương tác giữa các phân tử không đáng kể khi chúng không va chạm.
? [NB] Với một lượng khí xác định ở nhiệt độ không đổi, hệ thức nào đúng?
+ $pV$ = hằng số
- $\dfrac{p}{V}$ = hằng số
- $\dfrac{V}{T}$ = hằng số
- $\dfrac{p}{T}$ = hằng số
= Đây là định luật Boyle: áp suất tỉ lệ nghịch với thể tích.
? [NB] Khi áp suất của một lượng khí không đổi, thể tích của khí
+ tỉ lệ thuận với nhiệt độ tuyệt đối.
- tỉ lệ nghịch với nhiệt độ tuyệt đối.
- tỉ lệ thuận với nhiệt độ Celsius.
- không phụ thuộc nhiệt độ.
= Định luật Charles: $\dfrac{V}{T}$ không đổi, với $T$ tính bằng kelvin.
? [NB] Trong hệ toạ độ $(p, V)$, đường đẳng nhiệt có dạng
+ một nhánh hypebol.
- đường thẳng đi qua gốc toạ độ.
- đường thẳng song song với trục $Op$.
- đường parabol.
= $p = \dfrac{const}{V}$ nên đồ thị là hypebol.
? [NB] Phương trình Clapeyron cho $n$ mol khí lí tưởng là
+ $pV = nRT$
- $pT = nRV$
- $VT = nRp$
- $pV = \dfrac{nR}{T}$
= Phương trình liên hệ ba thông số trạng thái với số mol: $pV = nRT$.
? [NB] Động năng tịnh tiến trung bình của phân tử khí lí tưởng ở nhiệt độ tuyệt đối $T$ là
+ $\dfrac{3}{2}kT$
- $\dfrac{1}{2}kT$
- $\dfrac{2}{3}kT$
- $3kT$
= $\overline{E_đ} = \dfrac{3}{2}kT$, trong đó $k$ là hằng số Boltzmann.
? [NB] Quá trình biến đổi trạng thái của một lượng khí khi thể tích không đổi gọi là quá trình
+ đẳng tích.
- đẳng áp.
- đẳng nhiệt.
- đoạn nhiệt.
= Đẳng tích nghĩa là thể tích không đổi, khi đó $p$ tỉ lệ thuận với $T$.
? [NB] Chuyển động Brown của hạt phấn hoa trong nước là bằng chứng cho thấy
+ các phân tử nước chuyển động hỗn loạn không ngừng.
- các hạt phấn hoa tự chuyển động được như sinh vật.
- nước luôn chảy thành dòng trong cốc.
- các phân tử nước đứng yên ở nhiệt độ phòng.
= Hạt phấn hoa bị các phân tử nước va chạm không cân bằng từ mọi phía nên chuyển động hỗn loạn.
? [TH] Chất khí gây áp suất lên thành bình là do
+ các phân tử khí va chạm vào thành bình.
- các phân tử khí hút thành bình.
- trọng lượng của khối khí ép lên đáy bình.
- các phân tử khí đẩy nhau ở khoảng cách xa.
= Rất nhiều va chạm liên tục của phân tử tạo thành lực trung bình lên thành bình.
? [TH] Hình bên biểu diễn $V$ theo $T$ của một lượng khí. Đây là quá trình
@ vt
+ đẳng áp.
- đẳng tích.
- đẳng nhiệt.
- vừa đẳng nhiệt vừa đẳng tích.
= Đường $V$–$T$ kéo dài qua gốc O nên $V/T$ không đổi: quá trình đẳng áp.
? [TH] Nhiệt độ tuyệt đối của khí lí tưởng tăng 2 lần thì động năng tịnh tiến trung bình của phân tử
+ tăng 2 lần.
- tăng 4 lần.
- tăng $\sqrt{2}$ lần.
- không đổi.
= $\overline{E_đ}$ tỉ lệ thuận với $T$. Tốc độ căn quân phương mới tăng $\sqrt{2}$ lần.
? [TH] Nén đẳng nhiệt một lượng khí. Áp suất khí tăng vì
+ mật độ phân tử tăng nên số va chạm lên một đơn vị diện tích thành bình tăng.
- tốc độ trung bình của các phân tử tăng.
- khối lượng của mỗi phân tử tăng.
- số phân tử khí tăng.
= Nhiệt độ không đổi nên tốc độ trung bình không đổi; chỉ mật độ phân tử tăng.
? [TH] Hình bên vẽ hai đường đẳng nhiệt của cùng một lượng khí. So sánh nào đúng?
@ dangnhiet
+ $T_2 > T_1$
- $T_2 < T_1$
- $T_2 = T_1$
- Không so sánh được nếu không biết số mol.
= Lấy cùng một thể tích, đường $T_2$ có áp suất lớn hơn nên nhiệt độ cao hơn.
? [VD] Nén đẳng nhiệt một lượng khí từ thể tích 10 L xuống 4 L. Áp suất ban đầu là 1 atm. Áp suất sau khi nén là
+ 2,5 atm.
- 0,4 atm.
- 4,0 atm.
- 1,4 atm.
= $p_2 = \dfrac{p_1V_1}{V_2} = \dfrac{1.10}{4} = 2,5$ atm.
? [VD] Một lượng khí ở 27 °C có thể tích 6 L. Đun nóng đẳng áp đến 127 °C thì thể tích khí là
+ 8,0 L.
- 28,2 L.
- 4,5 L.
- 7,0 L.
= Áp suất không đổi nên thể tích tỉ lệ thuận với nhiệt độ tuyệt đối. Nhiệt độ tăng từ 300 K lên 400 K nên $V_2 = V_1\dfrac{T_2}{T_1} = 6.\dfrac{400}{300} = 8$ L.
? [VD] Khí trong một bình kín có áp suất $3,0.10^5$ Pa ở 27 °C. Coi thể tích bình không đổi. Áp suất khí ở 47 °C là
+ $3,2.10^5$ Pa.
- $5,2.10^5$ Pa.
- $2,8.10^5$ Pa.
- $3,6.10^5$ Pa.
= $p_2 = p_1\dfrac{T_2}{T_1} = 3.10^5.\dfrac{320}{300} = 3,2.10^5$ Pa.
? [VD] Một bình 24,93 L chứa khí ở 27 °C và áp suất $1,0.10^5$ Pa. Lấy $R = 8,31$ J/mol.K. Số mol khí là
+ 1,0 mol.
- 11,1 mol.
- 2,0 mol.
- 0,5 mol.
= Đổi 24,93 L = $24,93.10^{-3}$ m³ và 27 °C = 300 K. Từ $pV = nRT$ suy ra $n = \dfrac{pV}{RT} = \dfrac{10^5.24,93.10^{-3}}{8,31.300} = 1$ mol.
? [VD] Tốc độ căn quân phương của phân tử oxygen (M = 32 g/mol) ở 300 K xấp xỉ bằng
+ 483 m/s.
- 279 m/s.
- 15,3 m/s.
- 683 m/s.
= $\sqrt{\dfrac{3RT}{M}} = \sqrt{\dfrac{3.8,31.300}{0,032}} \approx 483$ m/s. Nhớ đổi $M$ ra kg/mol.

! Một lượng khí trong xi lanh có thể tích 3 L, nhiệt độ 27 °C, áp suất $1,0.10^5$ Pa. Nung nóng khí đến 127 °C, pit-tông dịch chuyển không ma sát sao cho áp suất không đổi.
D Quá trình này tuân theo định luật Charles. | Áp suất và lượng khí không đổi.
D Thể tích khí sau khi nung là 4 L. | $V_2 = 3.\dfrac{400}{300} = 4$ L.
D Công mà khí thực hiện có độ lớn 100 J. | $|A| = p\,\Delta V = 10^5.10^{-3} = 100$ J.
S Động năng tịnh tiến trung bình của phân tử khí tăng gấp đôi. | Tỉ số là $\dfrac{400}{300} \approx 1,33$ lần.
! Một lượng khí lí tưởng thực hiện chu trình 1 → 2 → 3 → 1 như hình. Đoạn 1 → 2 là đường hypebol, nhiệt độ ở trạng thái 1 là 600 K.
@ chutrinh
D Quá trình 1 → 2 là đẳng nhiệt. | $p_1V_1 = 3.2 = 6$ và $p_2V_2 = 1.6 = 6$, đường cong là hypebol.
S Trong quá trình 2 → 3, nhiệt độ của khí tăng. | Đẳng áp mà thể tích giảm nên nhiệt độ giảm.
D Nhiệt độ của khí ở trạng thái 3 là 200 K. | 2 → 3 đẳng áp: $T_3 = 600.\dfrac{2}{6} = 200$ K.
D Trong quá trình 3 → 1, nội năng của khí tăng. | Đẳng tích, áp suất tăng nên nhiệt độ tăng từ 200 K lên 600 K.
! Học sinh khảo sát quan hệ giữa áp suất $p$ và thể tích $V$ của một lượng khí trong xi lanh có gắn áp kế, thu được các cặp số liệu: (40 mL; 1,00 bar), (30 mL; 1,33 bar), (20 mL; 2,00 bar).
D Trong thí nghiệm cần giữ nhiệt độ và lượng khí không đổi. | Đây là điều kiện của định luật Boyle.
S Cần dịch chuyển pit-tông thật nhanh để khí không kịp trao đổi nhiệt. | Phải dịch chuyển từ từ để nhiệt độ khí luôn bằng nhiệt độ phòng.
D Tích $pV$ trong các lần đo xấp xỉ bằng nhau. | Lần lượt là 40; 39,9; 40 (mL.bar).
D Đồ thị $p$ theo $1/V$ là đoạn thẳng có đường kéo dài qua gốc toạ độ. | Vì $p = const.\dfrac{1}{V}$.
! Một bình kín thể tích 50 L chứa 2 mol khí helium ở 27 °C. Lấy $R = 8,31$ J/mol.K, $k = 1,38.10^{-23}$ J/K, $N_A = 6,02.10^{23}$ mol⁻¹.
D Số phân tử khí trong bình là $1,204.10^{24}$. | $N = nN_A = 2.6,02.10^{23}$.
D Động năng tịnh tiến trung bình của mỗi phân tử là $6,21.10^{-21}$ J. | $\dfrac{3}{2}.1,38.10^{-23}.300 = 6,21.10^{-21}$ J.
S Áp suất khí trong bình xấp xỉ $2,0.10^5$ Pa. | $p = \dfrac{2.8,31.300}{0,05} \approx 1,0.10^5$ Pa.
D Đun nóng khí đến 327 °C thì áp suất tăng gấp đôi. | $T$ tăng từ 300 K lên 600 K, thể tích không đổi.

> Một bọt khí thể tích 2 cm³ ở độ sâu 15 m trong hồ nước nổi lên mặt nước. Coi nhiệt độ không đổi. Áp suất khí quyển $10^5$ Pa, khối lượng riêng của nước 1000 kg/m³, $g = 10$ m/s². Thể tích bọt khí khi lên đến mặt nước là bao nhiêu cm³?
# 5 | cm³
= Ở độ sâu 15 m: $p_1 = 10^5 + 1000.10.15 = 2,5.10^5$ Pa. $V_2 = \dfrac{2,5.10^5.2}{10^5} = 5$ cm³.
> Dùng bơm tay bơm không khí vào quả bóng dung tích 2,4 L. Mỗi lần bơm đưa được 0,12 L không khí ở áp suất $10^5$ Pa vào bóng. Ban đầu bóng không chứa khí, nhiệt độ và dung tích bóng không đổi. Cần bơm bao nhiêu lần để áp suất trong bóng đạt $2.10^5$ Pa?
# 40 | lần
= $N.10^5.0,12 = 2.10^5.2,4$, suy ra $N = 40$.
> Khí trong bình kín ở 27 °C có áp suất 1,0 atm. Van an toàn mở khi áp suất khí đạt 1,4 atm. Coi thể tích bình không đổi, lấy $T = t + 273$. Van bắt đầu mở khi khí có nhiệt độ bao nhiêu °C?
# 147 | °C
= $T_2 = 300.1,4 = 420$ K, tức là $t_2 = 147$ °C.
> Bình có dung tích 8,31 L chứa khí oxygen (M = 32 g/mol) ở 27 °C, áp suất $3.10^5$ Pa. Lấy $R = 8,31$ J/mol.K. Khối lượng khí trong bình là bao nhiêu gam?
# 32 | g
= $n = \dfrac{3.10^5.8,31.10^{-3}}{8,31.300} = 1$ mol nên $m = 32$ g.
> Trong xi lanh động cơ, hỗn hợp khí ở 27 °C và áp suất 1 atm bị nén đến thể tích bằng 1/8 thể tích ban đầu, áp suất tăng đến 16 atm. Nhiệt độ của khí khi đó là bao nhiêu °C?
# 327 | °C
= $T_2 = T_1\dfrac{p_2V_2}{p_1V_1} = 300.\dfrac{16}{8} = 600$ K, tức là 327 °C.
> Động năng tịnh tiến trung bình của phân tử khí lí tưởng ở 400 K là $x.10^{-21}$ J. Lấy $k = 1,38.10^{-23}$ J/K. Tìm $x$ (làm tròn đến hai chữ số sau dấu phẩy).
# 8,28 |
= Động năng tịnh tiến trung bình chỉ phụ thuộc nhiệt độ: $\overline{E_đ} = \dfrac{3}{2}kT = 1,5.1,38.10^{-23}.400 = 8,28.10^{-21}$ J. Vậy $x = 8,28$.
`,
tu: String.raw`

? [NB] Từ trường **không** tồn tại xung quanh
+ một điện tích đứng yên.
- một nam châm thẳng.
- một dây dẫn có dòng điện.
- một chùm electron đang chuyển động.
= Điện tích đứng yên chỉ gây ra điện trường. Điện tích chuyển động mới gây ra từ trường.
? [NB] Đưa cực Bắc của nam châm này lại gần cực Bắc của nam châm kia thì chúng
+ đẩy nhau.
- hút nhau.
- không tương tác.
- lúc đầu hút, sau đó đẩy.
= Hai cực cùng tên đẩy nhau, khác tên hút nhau.
? [NB] Lực từ tác dụng lên đoạn dây dài $L$ mang dòng điện $I$, hợp với $\vec{B}$ góc $\alpha$, có độ lớn
+ $F = BIL\sin\alpha$
- $F = BIL\cos\alpha$
- $F = BIL\tan\alpha$
- $F = \dfrac{BI}{L}\sin\alpha$
= Lực từ lớn nhất khi dây vuông góc với $\vec{B}$, đúng với hàm $\sin\alpha$.
? [NB] Đơn vị của cảm ứng từ trong hệ SI là
+ tesla (T).
- weber (Wb).
- henry (H).
- vôn (V).
= Cảm ứng từ đo bằng tesla; weber là đơn vị của từ thông.
? [NB] Đại lượng nào có đơn vị là weber (Wb)?
+ Từ thông.
- Cảm ứng từ.
- Suất điện động cảm ứng.
- Lực từ.
= $\Phi = BS\cos\alpha$, 1 Wb = 1 T.m².
? [NB] Dòng điện cảm ứng xuất hiện trong mạch kín khi
+ từ thông qua mạch biến thiên theo thời gian.
- mạch đứng yên trong từ trường đều, không đổi.
- từ thông qua mạch có giá trị lớn nhất và không đổi.
- mạch được nối với một điện trở lớn.
= Điều kiện là từ thông **biến thiên**, giá trị lớn hay nhỏ không quyết định.
? [NB] Quy tắc dùng để xác định chiều lực từ tác dụng lên đoạn dây dẫn mang dòng điện là
+ quy tắc bàn tay trái.
- quy tắc nắm tay phải.
- định luật Lenz.
- quy tắc hình bình hành.
= Nắm tay phải dùng tìm chiều đường sức từ; bàn tay trái dùng tìm chiều lực từ.
? [NB] Đường sức từ của dòng điện chạy trong dây dẫn thẳng dài là
+ các đường tròn đồng tâm nằm trong mặt phẳng vuông góc với dây.
- các đường thẳng song song với dây.
- các đường thẳng toả ra từ dây.
- các đường elip nhận dây làm trục lớn.
= Tâm các đường tròn là giao điểm của dây và mặt phẳng vuông góc; chiều theo quy tắc nắm tay phải.
? [TH] Đoạn dây dẫn mang dòng điện không chịu lực từ khi đoạn dây
+ song song với các đường sức từ.
- vuông góc với các đường sức từ.
- hợp với các đường sức từ góc 45°.
- hợp với các đường sức từ góc 60°.
= $\sin\alpha = 0$ khi $\alpha = 0°$ hoặc 180°.
? [TH] Đưa cực Bắc của nam châm lại gần một vòng dây kín. Theo định luật Lenz, vòng dây
+ bị nam châm đẩy ra xa.
- bị nam châm hút lại gần.
- không chịu lực nào.
- quay quanh trục của nó.
= Dòng cảm ứng sinh từ trường chống lại sự tăng từ thông: mặt vòng dây đối diện nam châm thành cực Bắc nên đẩy nhau.
? [TH] Máy phát điện xoay chiều hoạt động dựa trên
+ hiện tượng cảm ứng điện từ.
- tác dụng nhiệt của dòng điện.
- hiện tượng nhiễm điện do hưởng ứng.
- lực tương tác giữa các điện tích đứng yên.
= Rôto quay làm từ thông qua các cuộn dây biến thiên, sinh suất điện động xoay chiều.
? [TH] Phát biểu nào về sóng điện từ là đúng?
+ Sóng điện từ là sóng ngang và truyền được trong chân không.
- Sóng điện từ là sóng dọc và truyền được trong chân không.
- Sóng điện từ chỉ truyền được trong môi trường vật chất.
- Tại một điểm, $E$ và $B$ luôn dao động ngược pha.
= $\vec{E}$ và $\vec{B}$ vuông góc với phương truyền, và biến thiên cùng pha tại mỗi điểm.
? [TH] Đoạn dây nằm ngang mang dòng điện chạy sang phải, đặt trong từ trường đều hướng vuông góc từ ngoài vào trang giấy như hình. Lực từ tác dụng lên dây hướng
@ luctu
+ thẳng đứng lên trên.
- thẳng đứng xuống dưới.
- sang trái.
- từ trong ra ngoài trang giấy.
= Bàn tay trái: lòng bàn tay hướng về phía người đọc để đường sức đâm vào, ngón tay chỉ sang phải thì ngón cái chỉ lên trên.
? [VD] Đoạn dây dài 20 cm mang dòng điện 5 A đặt trong từ trường đều $B = 0,4$ T, hợp với đường sức từ góc 30°. Lực từ tác dụng lên dây có độ lớn
+ 0,20 N.
- 0,35 N.
- 0,40 N.
- 20 N.
= Dây hợp với đường sức từ góc 30° nên lực từ là $F = BIL\sin\alpha = 0,4.5.0,2.\sin 30^\circ = 0,2$ N.
? [VD] Khung dây phẳng một vòng diện tích 100 cm² đặt trong từ trường đều $B = 0,5$ T. Góc giữa $\vec{B}$ và pháp tuyến của khung là 60°. Từ thông qua khung là
+ 2,5 mWb.
- 4,3 mWb.
- 5,0 mWb.
- 25 mWb.
= Đổi 100 cm² = $10^{-2}$ m². Góc giữa $\vec{B}$ và pháp tuyến là 60° nên $\Phi = BS\cos\alpha = 0,5.10^{-2}.0,5 = 2,5.10^{-3}$ Wb, tức là 2,5 mWb.
? [VD] Cuộn dây 100 vòng có từ thông qua mỗi vòng giảm đều từ 6 mWb về 0 trong 0,02 s. Suất điện động cảm ứng trong cuộn dây có độ lớn
+ 30 V.
- 0,3 V.
- 12 V.
- 3,0 V.
= Suất điện động cảm ứng bằng số vòng dây nhân với tốc độ biến thiên từ thông: $|e| = N\left|\dfrac{\Delta\Phi}{\Delta t}\right| = 100.\dfrac{6.10^{-3}}{0,02} = 30$ V.
? [VD] Dòng điện xoay chiều $i = 2\sqrt{2}\cos(100\pi t)$ (A) có cường độ hiệu dụng là
+ 2 A.
- $2\sqrt{2}$ A.
- 4 A.
- $\sqrt{2}$ A.
= Cường độ cực đại là $I_0 = 2\sqrt{2}$ A. Cường độ hiệu dụng là $I = \dfrac{I_0}{\sqrt{2}} = \dfrac{2\sqrt{2}}{\sqrt{2}} = 2$ A.
? [VD] Máy biến áp lí tưởng có cuộn sơ cấp 2200 vòng, cuộn thứ cấp 120 vòng. Đặt vào cuộn sơ cấp điện áp hiệu dụng 220 V thì điện áp hiệu dụng ở hai đầu cuộn thứ cấp để hở là
+ 12 V.
- 24 V.
- 6 V.
- 4,0 kV.
= Điện áp ở hai đầu mỗi cuộn dây tỉ lệ với số vòng dây: $U_2 = U_1\dfrac{N_2}{N_1} = 220.\dfrac{120}{2200} = 12$ V.

! Đặt điện áp $u = 220\sqrt{2}\cos(100\pi t)$ (V) vào hai đầu điện trở $R = 110\ \Omega$.
D Điện áp hiệu dụng là 220 V. | $U = \dfrac{U_0}{\sqrt{2}} = 220$ V.
D Tần số của dòng điện là 50 Hz. | $f = \dfrac{100\pi}{2\pi} = 50$ Hz.
S Cường độ dòng điện cực đại qua điện trở là 2 A. | 2 A là giá trị hiệu dụng; giá trị cực đại là $2\sqrt{2}$ A.
D Công suất toả nhiệt trên điện trở là 440 W. | $P = \dfrac{U^2}{R} = \dfrac{220^2}{110} = 440$ W.
! Một cuộn dây kín 200 vòng, diện tích mỗi vòng 50 cm², điện trở 4 Ω. Từ trường đều vuông góc với mặt phẳng các vòng dây có cảm ứng từ tăng đều từ 0 đến 0,4 T trong 0,1 s.
D Trong thời gian này, từ thông qua cuộn dây biến thiên. | $B$ thay đổi còn $S$ và góc không đổi.
D Suất điện động cảm ứng có độ lớn 4 V. | $|e| = 200.50.10^{-4}.\dfrac{0,4}{0,1} = 4$ V.
D Cường độ dòng điện cảm ứng là 1 A. | $I = \dfrac{4}{4} = 1$ A.
S Từ trường của dòng cảm ứng cùng chiều với từ trường ngoài. | Từ thông đang tăng nên theo định luật Lenz, từ trường cảm ứng ngược chiều với từ trường ngoài.
! Học sinh đo cảm ứng từ bằng cách đặt nam châm chữ U lên cân điện tử, giữa hai cực là đoạn dây nằm ngang dài 10 cm, vuông góc với từ trường và được giữ cố định. Khi dòng điện qua dây là 2 A, số chỉ của cân tăng 4,0 g. Lấy $g = 10$ m/s².
D Đoạn dây được đặt vuông góc với $\vec{B}$ nên có thể dùng công thức $F = BIL$. | Khi đó $\sin\alpha = 1$.
D Lực từ tác dụng lên đoạn dây có độ lớn 0,04 N. | Theo định luật III Newton, nó bằng phần lực ép tăng thêm: $4.10^{-3}.10 = 0,04$ N.
D Cảm ứng từ giữa hai cực nam châm là 0,2 T. | $B = \dfrac{0,04}{2.0,1} = 0,2$ T.
S Nếu đổi chiều dòng điện thì số chỉ của cân vẫn tăng 4,0 g. | Lực từ đổi chiều nên số chỉ của cân giảm 4,0 g so với khi chưa có dòng điện.
! Máy phát điện xoay chiều đơn giản gồm khung 100 vòng, diện tích mỗi vòng 200 cm², quay đều 3000 vòng/phút trong từ trường đều $B = 0,25$ T vuông góc với trục quay.
D Tần số của suất điện động là 50 Hz. | $f = \dfrac{3000}{60} = 50$ Hz.
D Từ thông cực đại qua một vòng dây là 5 mWb. | $BS = 0,25.0,02 = 5.10^{-3}$ Wb.
D Suất điện động cực đại xấp xỉ 157 V. | $E_0 = NBS\omega = 100.5.10^{-3}.100\pi \approx 157$ V.
S Khi mặt phẳng khung vuông góc với $\vec{B}$, suất điện động có độ lớn cực đại. | Lúc đó từ thông cực đại và suất điện động bằng 0.

> Đoạn dây dài 10 cm mang dòng điện 2 A đặt vuông góc với từ trường đều, chịu lực từ 0,06 N. Độ lớn cảm ứng từ là bao nhiêu tesla?
# 0,3 | T
= Dây vuông góc với từ trường nên $F = BIL$. Suy ra $B = \dfrac{F}{IL} = \dfrac{0,06}{2.0,1} = 0,3$ T.
> Khung dây hình chữ nhật 20 cm × 30 cm, một vòng, đặt trong từ trường đều 0,5 T. Vectơ $\vec{B}$ hợp với **mặt phẳng khung** góc 30°. Từ thông qua khung có độ lớn bao nhiêu mWb?
# 15 | mWb
= Góc với pháp tuyến là 60°. $\Phi = 0,5.0,06.\cos 60° = 0,015$ Wb = 15 mWb.
> Cuộn dây 500 vòng, diện tích mỗi vòng 40 cm², đặt vuông góc với từ trường đều. Cảm ứng từ giảm đều từ 0,3 T xuống 0,1 T trong 0,05 s. Suất điện động cảm ứng có độ lớn bao nhiêu vôn?
# 8 | V
= Đổi 40 cm² = $40.10^{-4}$ m². Cảm ứng từ giảm 0,2 T trong 0,05 s nên $|e| = NS\left|\dfrac{\Delta B}{\Delta t}\right| = 500.40.10^{-4}.\dfrac{0,2}{0,05} = 8$ V.
> Đoạn dây dài 25 cm, khối lượng 10 g treo nằm ngang bằng hai sợi chỉ nhẹ trong từ trường đều 0,2 T có phương ngang, vuông góc với dây. Lấy $g = 10$ m/s². Để lực căng các sợi chỉ bằng 0, dòng điện qua dây phải có cường độ bao nhiêu ampe?
# 2 | A
= $BIL = mg$, suy ra $I = \dfrac{0,01.10}{0,2.0,25} = 2$ A.
> Truyền công suất 1 MW dưới điện áp hiệu dụng 20 kV trên đường dây có điện trở tổng cộng 10 Ω. Hệ số công suất bằng 1. Công suất hao phí trên đường dây là bao nhiêu kW?
# 25 | kW
= $I = \dfrac{10^6}{2.10^4} = 50$ A; $\Delta P = I^2R = 50^2.10 = 25\,000$ W = 25 kW.
> Bộ phát Wi-Fi dùng sóng điện từ tần số 2,5 GHz. Lấy $c = 3.10^8$ m/s. Bước sóng của sóng này trong chân không là bao nhiêu cm?
# 12 | cm
= $\lambda = \dfrac{3.10^8}{2,5.10^9} = 0,12$ m = 12 cm.
`,
hatnhan: String.raw`

? [NB] Hạt nhân nguyên tử được cấu tạo từ
+ proton và neutron.
- proton và electron.
- neutron và electron.
- proton, neutron và electron.
= Hai loại hạt này gọi chung là nucleon. Electron ở lớp vỏ.
? [NB] Số neutron trong hạt nhân $\nuc{235}{92}{U}$ là
+ 143.
- 92.
- 235.
- 327.
= Số neutron bằng số khối trừ đi số proton: $N = A - Z = 235 - 92 = 143$.
? [NB] Hai hạt nhân đồng vị có cùng
+ số proton nhưng khác số neutron.
- số neutron nhưng khác số proton.
- số nucleon nhưng khác số proton.
- khối lượng nhưng khác điện tích.
= Đồng vị cùng $Z$ nên cùng vị trí trong bảng tuần hoàn.
? [NB] Tia α là dòng các hạt nhân
+ $\nuc{4}{2}{He}$
- $\nuc{1}{1}{H}$
- $\nuc{2}{1}{H}$
- $\nuc{3}{2}{He}$
= Hạt α chính là hạt nhân helium 4, mang điện tích $+2e$.
? [NB] Phản ứng trong đó một hạt nhân nặng hấp thụ neutron rồi vỡ thành hai hạt nhân nhẹ hơn gọi là
+ phản ứng phân hạch.
- phản ứng nhiệt hạch.
- phóng xạ α.
- phóng xạ β⁻.
= Phân hạch: vỡ hạt nhân nặng. Nhiệt hạch: tổng hợp hạt nhân nhẹ.
? [NB] Chu kì bán rã của một chất phóng xạ là khoảng thời gian để
+ một nửa số hạt nhân ban đầu phân rã.
- toàn bộ số hạt nhân ban đầu phân rã.
- số hạt nhân giảm đi $e$ lần.
- hằng số phóng xạ giảm một nửa.
= Sau mỗi chu kì $T$, số hạt nhân còn lại bằng một nửa số đang có.
? [NB] Đơn vị đo độ phóng xạ trong hệ SI là
+ becquerel (Bq).
- MeV.
- tesla (T).
- MeV/c².
= 1 Bq là 1 phân rã trong 1 giây.
? [NB] Tia nào có bản chất là sóng điện từ?
+ Tia γ
- Tia α
- Tia β⁻
- Tia β⁺
= Tia γ là sóng điện từ bước sóng rất ngắn. Các tia còn lại là dòng hạt mang điện.
? [TH] Trong thí nghiệm của Rutherford, phần lớn hạt α đi thẳng qua lá vàng mỏng. Điều này chứng tỏ
+ phần lớn thể tích nguyên tử là khoảng trống.
- hạt nhân mang điện tích âm.
- điện tích dương phân bố đều trong nguyên tử.
- hạt α không mang điện.
= Hạt nhân rất nhỏ nên chỉ một số ít hạt α đi đủ gần để bị lệch mạnh.
? [TH] Đại lượng đặc trưng cho mức độ bền vững của hạt nhân là
+ năng lượng liên kết riêng.
- năng lượng liên kết.
- số nucleon.
- độ hụt khối.
= Phải chia cho số nucleon mới so sánh được các hạt nhân khác nhau.
? [TH] Khi một hạt nhân phóng xạ β⁻, hạt nhân con so với hạt nhân mẹ có
+ cùng số nucleon, số proton tăng 1.
- cùng số nucleon, số proton giảm 1.
- cùng số proton, số nucleon giảm 1.
- số nucleon giảm 4, số proton giảm 2.
= Một neutron biến thành proton, electron và phản neutrino nên $Z$ tăng 1, $A$ không đổi.
? [TH] Hạt nhân $\nuc{226}{88}{Ra}$ phóng xạ α tạo thành hạt nhân
+ $\nuc{222}{86}{Rn}$
- $\nuc{222}{90}{Th}$
- $\nuc{226}{89}{Ac}$
- $\nuc{230}{90}{Th}$
= Phóng xạ α phát ra hạt nhân $\nuc{4}{2}{He}$. Theo định luật bảo toàn số khối và điện tích, hạt nhân con có $A = 226 - 4 = 222$ và $Z = 88 - 2 = 86$, tức là $\nuc{222}{86}{Rn}$.
? [TH] Hình bên là đồ thị tỉ lệ số hạt nhân còn lại theo thời gian của một chất phóng xạ. Chu kì bán rã của chất này là
@ phanra
+ 4 ngày.
- 2 ngày.
- 8 ngày.
- 16 ngày.
= Số hạt còn 50% tại $t = 4$ ngày, còn 25% tại $t = 8$ ngày.
? [TH] Để tăng tốc độ phân rã của một lượng chất phóng xạ, ta có thể
+ không dùng được cách nào trong các cách còn lại.
- nung nóng chất đó đến nhiệt độ rất cao.
- nén chất đó dưới áp suất lớn.
- đặt chất đó trong từ trường mạnh.
= Phóng xạ là quá trình tự phát, không chịu ảnh hưởng của các điều kiện bên ngoài đó.
? [VD] Ban đầu có 100 g chất phóng xạ chu kì bán rã 8 ngày. Sau 24 ngày, khối lượng chất đó còn lại là
+ 12,5 g.
- 87,5 g.
- 33,3 g.
- 25,0 g.
= $t = 3T$ nên $m = \dfrac{100}{2^3} = 12,5$ g.
? [VD] Hạt nhân $\nuc{4}{2}{He}$ có độ hụt khối 0,0304 u. Lấy 1 u = 931,5 MeV/c². Năng lượng liên kết riêng của hạt nhân này xấp xỉ
+ 7,08 MeV/nucleon.
- 28,3 MeV/nucleon.
- 14,2 MeV/nucleon.
- 5,66 MeV/nucleon.
= $E_{lk} = 0,0304.931,5 \approx 28,3$ MeV; chia cho 4 được 7,08 MeV/nucleon.
? [VD] Lấy $c = 3.10^8$ m/s. Năng lượng nghỉ ứng với khối lượng 1 g là
+ $9.10^{13}$ J.
- $9.10^{16}$ J.
- $3.10^{5}$ J.
- $4,5.10^{13}$ J.
= Đổi 1 g = $10^{-3}$ kg. Theo hệ thức Einstein, $E = mc^2 = 10^{-3}.9.10^{16} = 9.10^{13}$ J.
? [VD] Polonium 210 có chu kì bán rã 138 ngày. Hằng số phóng xạ của nó xấp xỉ
+ $5,8.10^{-8}$ s⁻¹.
- $5,0.10^{-3}$ s⁻¹.
- $8,4.10^{-8}$ s⁻¹.
- $1,4.10^{-6}$ s⁻¹.
= Chu kì bán rã đổi ra giây là $T = 138.86\,400$ s. Hằng số phóng xạ là $\lambda = \dfrac{\ln 2}{T} = \dfrac{0,693}{138.86\,400} \approx 5,8.10^{-8}$ s⁻¹.

! Cho phản ứng $\nuc{2}{1}{H} + \nuc{3}{1}{H} \to \nuc{4}{2}{He} + \nuc{1}{0}{n}$. Khối lượng các hạt lần lượt là 2,01355 u; 3,01550 u; 4,00150 u; 1,00866 u. Lấy 1 u = 931,5 MeV/c².
D Đây là phản ứng nhiệt hạch. | Hai hạt nhân nhẹ tổng hợp thành hạt nhân nặng hơn.
D Tổng số nucleon trước và sau phản ứng bằng nhau. | $2 + 3 = 4 + 1$.
S Phản ứng này thu năng lượng. | Tổng khối lượng sau nhỏ hơn trước nên phản ứng toả năng lượng.
D Độ lớn năng lượng của phản ứng xấp xỉ 17,6 MeV. | $(5,02905 - 5,01016).931,5 \approx 17,6$ MeV.
! Iodine $\nuc{131}{53}{I}$ phóng xạ β⁻, chu kì bán rã 8 ngày, được dùng trong y học. Một mẫu có độ phóng xạ ban đầu $3,2.10^8$ Bq.
D Hạt nhân con là $\nuc{131}{54}{Xe}$. | Phóng xạ β⁻: $Z$ tăng 1, $A$ không đổi.
D Sau 16 ngày, độ phóng xạ của mẫu là $8.10^7$ Bq. | Sau 2 chu kì: $\dfrac{3,2.10^8}{4} = 8.10^7$ Bq.
D Sau 24 ngày, 87,5% số hạt nhân ban đầu đã phân rã. | Còn lại $\dfrac{1}{8} = 12,5\%$.
S Đun nóng mẫu sẽ làm chu kì bán rã giảm. | Chu kì bán rã không phụ thuộc nhiệt độ.
! Xét phản ứng $\nuc{235}{92}{U} + \nuc{1}{0}{n} \to \nuc{95}{39}{Y} + \nuc{138}{53}{I} + x\,\nuc{1}{0}{n}$ trong lò phản ứng hạt nhân.
D Đây là phản ứng phân hạch. | Hạt nhân nặng vỡ thành hai hạt nhân trung bình.
D Số neutron sinh ra là $x = 3$. | $235 + 1 = 95 + 138 + x$.
D Các neutron sinh ra có thể gây ra phản ứng dây chuyền. | Chúng tiếp tục bắn vào các hạt nhân uranium khác.
S Các thanh điều khiển trong lò có nhiệm vụ phát thêm neutron. | Chúng hấp thụ bớt neutron để giữ công suất ổn định.
! Năng lượng liên kết của các hạt nhân $\nuc{4}{2}{He}$, $\nuc{56}{26}{Fe}$, $\nuc{235}{92}{U}$ lần lượt là 28,3 MeV; 492 MeV; 1784 MeV. Lấy 1 u = 931,5 MeV/c².
D Năng lượng liên kết riêng của $\nuc{4}{2}{He}$ xấp xỉ 7,08 MeV/nucleon. | $\dfrac{28,3}{4} \approx 7,08$.
D Trong ba hạt nhân, $\nuc{56}{26}{Fe}$ bền vững nhất. | Năng lượng liên kết riêng: Fe 8,79; U 7,59; He 7,08 MeV/nucleon.
S $\nuc{235}{92}{U}$ bền vững nhất vì có năng lượng liên kết lớn nhất. | Phải so sánh năng lượng liên kết **riêng**.
D Độ hụt khối của $\nuc{4}{2}{He}$ xấp xỉ 0,0304 u. | $\dfrac{28,3}{931,5} \approx 0,0304$ u.

> Hạt nhân $\nuc{60}{27}{Co}$ có bao nhiêu neutron?
# 33 | neutron
= Số neutron bằng số khối trừ đi số proton: $N = A - Z = 60 - 27 = 33$.
> Sodium 24 có chu kì bán rã 15 giờ. Sau bao nhiêu giờ thì số hạt nhân sodium 24 còn lại bằng 1/16 số hạt ban đầu?
# 60 | giờ
= $\dfrac{1}{16} = 2^{-4}$ nên $t = 4T = 60$ giờ.
> Một mẫu gỗ cổ có tỉ lệ carbon 14 bằng 25% so với gỗ của cây đang sống. Chu kì bán rã của carbon 14 là 5730 năm. Tuổi của mẫu gỗ là bao nhiêu nghìn năm (làm tròn đến một chữ số sau dấu phẩy)?
# 11,5 | nghìn năm
= $25\% = 2^{-2}$ nên $t = 2.5730 = 11\,460$ năm, xấp xỉ 11,5 nghìn năm.
> Hạt nhân $\nuc{7}{3}{Li}$ có khối lượng 7,0144 u. Cho $m_p = 1,0073$ u, $m_n = 1,0087$ u, 1 u = 931,5 MeV/c². Năng lượng liên kết riêng của hạt nhân này là bao nhiêu MeV/nucleon (làm tròn đến hai chữ số sau dấu phẩy)?
# 5,63 | MeV/nucleon
= $\Delta m = 3.1,0073 + 4.1,0087 - 7,0144 = 0,0423$ u; $\dfrac{0,0423.931,5}{7} \approx 5,63$ MeV/nucleon.
> Chuỗi phóng xạ biến $\nuc{238}{92}{U}$ thành $\nuc{206}{82}{Pb}$ gồm các phóng xạ α và β⁻. Có bao nhiêu phóng xạ β⁻ trong chuỗi?
# 6 | lần
= Số α: $\dfrac{238-206}{4} = 8$. Điện tích: $92 - 2.8 + y = 82$, suy ra $y = 6$.
> Mỗi hạt nhân uranium 235 phân hạch toả trung bình 200 MeV. Năng lượng toả ra khi 1 g uranium 235 phân hạch hoàn toàn là $x.10^{10}$ J. Lấy $N_A = 6,02.10^{23}$ mol⁻¹, 1 MeV = $1,6.10^{-13}$ J, M = 235 g/mol. Tìm $x$ (làm tròn đến một chữ số sau dấu phẩy).
# 8,2 |
= $N = \dfrac{6,02.10^{23}}{235} \approx 2,56.10^{21}$ hạt; $E = N.200.1,6.10^{-13} \approx 8,2.10^{10}$ J.
`
};

const CHAPS = {
  nhiet: {ten: 'Vật lí nhiệt', mota: 'Chuyển thể, nội năng, nhiệt lượng'},
  khi: {ten: 'Khí lí tưởng', mota: 'Boyle, Charles, phương trình trạng thái'},
  tu: {ten: 'Từ trường', mota: 'Lực từ, cảm ứng điện từ, điện xoay chiều'},
  hatnhan: {ten: 'Vật lí hạt nhân', mota: 'Liên kết, phản ứng, phóng xạ'}
};

/* Biến văn bản trên thành dữ liệu */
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
for (const ch in BANK_RAW) doc(ch, 0, BANK_RAW[ch]);
const themCauHoi = text => doc('', 0, text);
