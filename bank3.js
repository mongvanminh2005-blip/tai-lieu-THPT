/* Câu hỏi bổ sung đợt 2: đồ thị, thí nghiệm, bối cảnh thực tế.
   Cú pháp giống bank.js. Thêm câu mới ở CUỐI tệp để không lệch mã câu đã lưu. */
themCauHoi(String.raw`
=== 1
? [TH] Quả bóng bay được bơm căng và buộc chặt miệng, sau vài ngày vẫn bị xẹp dần. Nguyên nhân là
+ các phân tử khí lọt ra ngoài qua khoảng trống giữa các phân tử của vỏ bóng.
- các phân tử khí trong bóng co nhỏ lại theo thời gian.
- các phân tử khí trong bóng ngừng chuyển động.
- không khí bên ngoài chui vào làm bóng nhẹ đi.
= Giữa các phân tử của vỏ cao su có khoảng cách. Phân tử khí chuyển động không ngừng nên thoát dần ra ngoài.
? [NB] Quá trình một chất chuyển từ thể khí sang thể lỏng gọi là
+ sự ngưng tụ.
- sự đông đặc.
- sự ngưng kết.
- sự hoá hơi.
= Khí sang lỏng là ngưng tụ, lỏng sang rắn là đông đặc, khí sang rắn là ngưng kết.
? [TH] Hình bên là đồ thị nhiệt độ theo thời gian khi đun nóng một chất rắn kết tinh. Quá trình nóng chảy của chất này kéo dài
@ nongchay
+ 6 phút.
- 4 phút.
- 10 phút.
- 14 phút.
= Nhiệt độ giữ ở 80 °C từ phút thứ 4 đến phút thứ 10, đó là lúc chất đang nóng chảy.
! Đun một ấm nước từ nhiệt độ phòng cho đến khi nước sôi.
D Trước khi sôi, nước đã bay hơi từ mặt thoáng. | Sự bay hơi xảy ra ở mọi nhiệt độ.
D Khi nước sôi, sự hoá hơi xảy ra cả ở mặt thoáng và trong lòng nước. | Các bọt hơi hình thành trong lòng nước rồi nổi lên và vỡ ra.
S Vặn lửa to hơn thì nhiệt độ sôi của nước cao hơn. | Lửa to chỉ làm nước hoá hơi nhanh hơn. Nhiệt độ sôi phụ thuộc áp suất trên mặt thoáng.
D Trên đỉnh núi cao, nước sôi ở nhiệt độ thấp hơn 100 °C. | Áp suất khí quyển ở đó nhỏ hơn nên nhiệt độ sôi thấp hơn.
> Khối lượng mol của khí oxygen là 32 g/mol, $N_A = 6,02.10^{23}$ mol⁻¹. Khối lượng của một phân tử oxygen là $x.10^{-23}$ g. Tìm $x$ (làm tròn đến hai chữ số sau dấu phẩy).
# 5,32 |
= Một mol oxygen có khối lượng 32 g và chứa $N_A$ phân tử nên $m_0 = \dfrac{M}{N_A} = \dfrac{32}{6,02.10^{23}} \approx 5,32.10^{-23}$ g. Vậy $x \approx 5,32$.

=== 2
? [NB] Có thể làm thay đổi nội năng của một vật bằng cách
+ thực hiện công hoặc truyền nhiệt.
- chỉ truyền nhiệt.
- chỉ thực hiện công.
- chỉ thay đổi độ cao của vật so với mặt đất.
= Đó là hai cách làm biến đổi nội năng, thể hiện trong $\Delta U = A + Q$.
? [TH] Cốc nước nóng để trong phòng nguội dần. Nội năng của nước
+ giảm vì nước truyền nhiệt ra môi trường.
- giảm vì nước nhận công từ không khí.
- tăng vì nước toả nhiệt.
- không đổi vì nước vẫn ở thể lỏng.
= Nước toả nhiệt nên $Q<0$, không có công nên $\Delta U = Q < 0$.
? [VD] Khí trong xi lanh nhận nhiệt lượng 1000 J và nở ra ở áp suất không đổi $2.10^5$ Pa, thể tích tăng từ 3 L lên 5 L. Độ biến thiên nội năng của khí là
+ 600 J.
- 1400 J.
- 400 J.
- 1000 J.
= Khí nở ra nên thực hiện công: $A = -p\,\Delta V = -2.10^5.2.10^{-3} = -400$ J. Khí nhận nhiệt nên $Q = 1000$ J và $\Delta U = A + Q = -400 + 1000 = 600$ J.
? [VD] Một vật 2 kg rơi từ độ cao 10 m xuống nền đất và nằm yên. Lấy $g = 10$ m/s². Coi toàn bộ cơ năng chuyển thành nội năng của vật và đất. Nội năng của hệ tăng thêm
+ 200 J.
- 20 J.
- 100 J.
- 400 J.
= Vật nằm yên nên toàn bộ cơ năng ban đầu đã chuyển thành nội năng: $\Delta U = mgh = 2.10.10 = 200$ J.
! Bịt kín đầu ống bơm xe đạp rồi ấn nhanh pit-tông để nén không khí trong ống.
D Khối khí nhận công nên $A > 0$. | Tay thực hiện công lên khối khí qua pit-tông.
D Thân ống bơm nóng lên vì khí nóng lên rồi truyền nhiệt cho ống. | Nội năng khí tăng, nhiệt độ khí tăng.
S Nén càng nhanh thì khí càng kịp truyền nhiều nhiệt ra ngoài nên nội năng không đổi. | Nén nhanh thì khí gần như không kịp trao đổi nhiệt, nội năng tăng gần bằng công nhận được.
D Nếu công nén là 12 J và khí toả nhiệt 2 J thì nội năng của khí tăng 10 J. | $\Delta U = 12 - 2 = 10$ J.
> Khí trong xi lanh nhận nhiệt lượng 300 J, nở ra và đẩy pit-tông đi 10 cm. Lực khí tác dụng lên pit-tông không đổi, bằng 800 N. Nội năng của khí tăng bao nhiêu jun?
# 220 | J
= $|A| = 800.0,1 = 80$ J, khí sinh công nên $\Delta U = 300 - 80 = 220$ J.

=== 3
? [VD] Một nhiệt kế bị sai chỉ 2 độ khi đặt trong nước đá đang tan và 97 độ khi đặt trong hơi nước đang sôi ở áp suất tiêu chuẩn. Các vạch chia đều nhau. Khi nhiệt kế này chỉ 59 độ thì nhiệt độ thực là
+ 60 °C.
- 59 °C.
- 57 °C.
- 61 °C.
= Từ 0 °C đến 100 °C, số chỉ tăng $97 - 2 = 95$ độ. Khi nhiệt kế chỉ 59 độ, số chỉ đã tăng $59 - 2 = 57$ độ nên $t = \dfrac{57}{95}.100 = 60$ °C.
? [NB] Một đêm mùa đông, nhiệt độ ở Sa Pa xuống đến −3 °C. Lấy $T = t + 273$. Nhiệt độ này ứng với
+ 270 K.
- 276 K.
- 273 K.
- 303 K.
= Đổi từ thang Celsius sang thang Kelvin thì cộng thêm 273: $T = -3 + 273 = 270$ K.
? [NB] Muốn đo nhanh nhiệt độ trán của nhiều người mà không cần chạm vào da, nên dùng
+ nhiệt kế hồng ngoại.
- nhiệt kế rượu.
- nhiệt kế thuỷ ngân.
- nhiệt kế kim loại.
= Nhiệt kế hồng ngoại xác định nhiệt độ từ bức xạ nhiệt mà vật phát ra.
? [VD] Nhiệt độ trong thang Fahrenheit và thang Celsius liên hệ theo $t(^\circ F) = 1,8\,t(^\circ C) + 32$. Thân nhiệt 37 °C ứng với
+ 98,6 °F.
- 66,6 °F.
- 69,0 °F.
- 52,6 °F.
= Thay 37 °C vào hệ thức đã cho: $1,8.37 + 32 = 66,6 + 32 = 98,6$ °F.
! Một trạm khí tượng ghi nhiệt độ không khí trong ngày: 13 °C lúc 1 giờ, 14 °C lúc 7 giờ, 22 °C lúc 13 giờ, 17 °C lúc 19 giờ. Lấy $T = t + 273$.
D Nhiệt độ lúc 13 giờ là 295 K. | $22 + 273 = 295$ K.
D Từ 1 giờ đến 13 giờ, nhiệt độ tăng 9 K. | Độ chia hai thang bằng nhau: $22 - 13 = 9$ °C, tức 9 K.
S Từ 13 giờ đến 19 giờ, nhiệt độ giảm 278 K. | Nhiệt độ giảm 5 °C, tức là giảm 5 K. Không cộng 273 vào độ biến thiên.
D Nhiệt độ trung bình của bốn lần đo là 16,5 °C. | $\dfrac{13+14+22+17}{4} = 16,5$ °C.
> Điện trở của một nhiệt kế điện trở tăng đều theo nhiệt độ: 100 Ω ở 0 °C và 138 Ω ở 100 °C. Khi điện trở là 119 Ω thì nhiệt độ là bao nhiêu °C?
# 50 | °C
= Nhiệt độ tăng 100 °C thì điện trở tăng $138 - 100 = 38$ Ω. Điện trở đã tăng $119 - 100 = 19$ Ω nên $t = \dfrac{19}{38}.100 = 50$ °C.

=== 4
? [TH] Hình bên là đồ thị nhiệt độ theo nhiệt lượng nhận được của hai vật X và Y có cùng khối lượng. So sánh nào về nhiệt dung riêng là đúng?
@ nhietQ
+ $c_X < c_Y$
- $c_X > c_Y$
- $c_X = c_Y$
- Không so sánh được vì chưa biết khối lượng.
= Nhận cùng một nhiệt lượng, X nóng lên nhiều hơn nên nhiệt dung riêng của X nhỏ hơn.
? [VD] Thả miếng kim loại 0,5 kg ở 100 °C vào 200 g nước ở 20 °C. Nhiệt dung riêng của kim loại là 420 J/kg.K, của nước là 4200 J/kg.K. Bỏ qua trao đổi nhiệt với bình và môi trường. Nhiệt độ khi cân bằng là
+ 36 °C.
- 60 °C.
- 33 °C.
- 40 °C.
= $0,5.420.(100-t) = 0,2.4200.(t-20)$, suy ra $100 - t = 4(t-20)$, $t = 36$ °C.
? [TH] Vùng ven biển có khí hậu ôn hoà hơn vùng sâu trong đất liền, một phần vì
+ nước biển có nhiệt dung riêng lớn nên nóng lên và nguội đi chậm.
- nước biển có nhiệt dung riêng nhỏ nên nóng lên rất nhanh.
- đất và đá có nhiệt dung riêng lớn hơn nước nhiều lần.
- nước biển không hấp thụ nhiệt từ Mặt Trời.
= Nước biển thu và toả nhiệt lượng lớn mà nhiệt độ thay đổi ít nên giữ nhiệt độ không khí ổn định hơn.
! Để xác định nhiệt dung riêng của một kim loại, học sinh thả miếng kim loại 0,25 kg ở 100 °C vào nhiệt lượng kế chứa 0,2 kg nước ở 20 °C. Nhiệt độ khi cân bằng là 30 °C. Cho nhiệt dung riêng của nước 4200 J/kg.K, bỏ qua nhiệt truyền cho bình và môi trường.
D Nhiệt lượng nước nhận được là 8400 J. | $Q = 0,2.4200.10 = 8400$ J.
D Nhiệt lượng miếng kim loại toả ra là 8400 J. | Bỏ qua hao phí nên nhiệt toả ra bằng nhiệt thu vào.
D Nhiệt dung riêng của kim loại là 480 J/kg.K. | $c = \dfrac{8400}{0,25.70} = 480$ J/kg.K.
S Độ giảm nhiệt độ của kim loại bằng độ tăng nhiệt độ của nước. | Kim loại giảm 70 °C còn nước chỉ tăng 10 °C.
> Bình nước nóng công suất 2500 W đun 30 kg nước từ 20 °C đến 60 °C. Cho $c = 4200$ J/kg.K, bỏ qua hao phí nhiệt. Thời gian đun là bao nhiêu phút (làm tròn đến một chữ số sau dấu phẩy)?
# 33,6 | phút
= $\tau = \dfrac{30.4200.40}{2500} = 2016$ s, tức là 33,6 phút.

=== 5
? [TH] Làm mát cốc nước giải khát bằng nước đá ở 0 °C hiệu quả hơn dùng cùng khối lượng nước lỏng ở 0 °C vì
+ nước đá thu thêm một nhiệt lượng lớn để nóng chảy.
- nước đá có nhiệt độ thấp hơn nước lỏng ở 0 °C.
- nước đá nặng hơn nước lỏng.
- nước lỏng ở 0 °C không thu nhiệt.
= Mỗi kilôgam nước đá thu nhiệt lượng $\lambda$ để tan rồi mới nóng lên như nước lỏng.
? [VD] Cần nhiệt lượng 120 kJ để làm nóng chảy hoàn toàn 300 g nhôm đang ở nhiệt độ nóng chảy. Nhiệt nóng chảy riêng của nhôm là
+ $4,0.10^5$ J/kg.
- $3,6.10^4$ J/kg.
- $4,0.10^2$ J/kg.
- $2,5.10^5$ J/kg.
= Đổi 120 kJ = $1,2.10^5$ J và 300 g = 0,3 kg. Nhiệt nóng chảy riêng là $\lambda = \dfrac{Q}{m} = \dfrac{1,2.10^5}{0,3} = 4.10^5$ J/kg.
? [TH] Hai chất A và B có cùng khối lượng, đang ở nhiệt độ nóng chảy và được cung cấp nhiệt với cùng công suất. A nóng chảy hết sau 4 phút, B nóng chảy hết sau 8 phút. Quan hệ giữa hai nhiệt nóng chảy riêng là
+ $\lambda_B = 2\lambda_A$
- $\lambda_A = 2\lambda_B$
- $\lambda_A = \lambda_B$
- $\lambda_B = 4\lambda_A$
= $\lambda = \dfrac{P\tau}{m}$ nên tỉ lệ thuận với thời gian nóng chảy.
? [VD] Thả 100 g nước đá ở 0 °C vào 200 g nước ở 20 °C. Bỏ qua trao đổi nhiệt với bình và môi trường. Cho $c = 4200$ J/kg.K, $\lambda = 3,36.10^5$ J/kg. Khối lượng nước đá đã tan khi cân bằng nhiệt là
+ 50 g.
- 100 g.
- 20 g.
- 75 g.
= Nước hạ về 0 °C chỉ toả $0,2.4200.20 = 16\,800$ J, làm tan $\dfrac{16\,800}{3,36.10^5} = 0,05$ kg nước đá.
! Người thợ nung một thỏi thiếc 0,5 kg từ 32 °C đến khi nóng chảy hoàn toàn ở 232 °C. Cho nhiệt dung riêng của thiếc 230 J/kg.K, nhiệt nóng chảy riêng $0,60.10^5$ J/kg. Bỏ qua hao phí nhiệt.
D Nhiệt lượng để thiếc nóng từ 32 °C đến 232 °C là 23 kJ. | $0,5.230.200 = 23\,000$ J.
D Nhiệt lượng để thiếc nóng chảy hoàn toàn ở 232 °C là 30 kJ. | $0,5.0,60.10^5 = 30\,000$ J.
S Trong lúc nóng chảy, động năng trung bình của các nguyên tử thiếc tăng dần. | Nhiệt độ không đổi nên động năng trung bình không đổi, chỉ thế năng tương tác tăng.
D Nếu công suất cung cấp nhiệt là 500 W thì toàn bộ quá trình kéo dài 106 s. | $\dfrac{23\,000 + 30\,000}{500} = 106$ s.
> Tủ lạnh lấy nhiệt từ khay nước với công suất trung bình 110 W. Khay chứa 0,6 kg nước ở 0 °C. Lấy $\lambda = 3,3.10^5$ J/kg. Sau bao nhiêu phút thì nước đông đặc hoàn toàn thành nước đá ở 0 °C?
# 30 | phút
= $\tau = \dfrac{0,6.3,3.10^5}{110} = 1800$ s, tức là 30 phút.
> Thả 50 g nước đá ở 0 °C vào 250 g nước ở 40 °C. Bỏ qua trao đổi nhiệt với bình và môi trường. Cho $c = 4200$ J/kg.K, $\lambda = 3,36.10^5$ J/kg. Nhiệt độ khi cân bằng là bao nhiêu °C?
# 20 | °C
= $0,25.4200.(40-t) = 0,05.3,36.10^5 + 0,05.4200.t$, suy ra $25\,200 = 1260\,t$ và $t = 20$ °C.

=== 6
? [NB] Nhiệt lượng cần cung cấp để hoá hơi hoàn toàn $m$ kg chất lỏng ở nhiệt độ sôi được tính bằng
+ $Q = Lm$
- $Q = \lambda m$
- $Q = mc\,\Delta t$
- $Q = \dfrac{L}{m}$
= $L$ là nhiệt hoá hơi riêng, đơn vị J/kg.
? [TH] Nồi áp suất giúp thức ăn mau chín hơn nồi thường vì
+ áp suất trong nồi lớn nên nước sôi ở nhiệt độ cao hơn 100 °C.
- áp suất trong nồi nhỏ nên nước sôi ở nhiệt độ thấp hơn 100 °C.
- nước trong nồi không bao giờ sôi.
- nhiệt dung riêng của nước giảm khi đậy kín nắp.
= Nhiệt độ sôi tăng khi áp suất trên mặt chất lỏng tăng, nên thức ăn được nấu ở nhiệt độ cao hơn.
? [TH] Khi vận động mạnh, cơ thể toát mồ hôi. Mồ hôi giúp cơ thể mát hơn vì
+ mồ hôi bay hơi thu nhiệt từ cơ thể.
- mồ hôi luôn lạnh hơn không khí.
- mồ hôi ngưng tụ trên da và toả nhiệt.
- mồ hôi ngăn không cho máu chảy đến da.
= Mỗi gam mồ hôi bay hơi lấy đi của cơ thể hơn 2 kJ nhiệt lượng.
? [VD] Hơi nước ở 100 °C ngưng tụ hoàn toàn thành nước ở 100 °C và toả nhiệt lượng 1,15 MJ. Lấy $L = 2,3.10^6$ J/kg. Khối lượng hơi nước là
+ 0,50 kg.
- 2,0 kg.
- 0,05 kg.
- 2,6 kg.
= Khi ngưng tụ, hơi nước toả nhiệt lượng $Q = Lm$ nên $m = \dfrac{Q}{L} = \dfrac{1,15.10^6}{2,3.10^6} = 0,5$ kg.
? [VD] Bếp điện công suất 1000 W đang đun nước sôi. Sau 230 s, khối lượng nước giảm 80 g. Lấy $L = 2,3.10^6$ J/kg. Hiệu suất của bếp là
+ 80%.
- 75%.
- 90%.
- 60%.
= Nhiệt lượng có ích dùng để hoá hơi 0,08 kg nước là $Lm = 2,3.10^6.0,08 = 184\,000$ J. Bếp tiêu thụ $Pt = 1000.230 = 230\,000$ J nên $H = \dfrac{184\,000}{230\,000} = 80\%$.
! Để đo nhiệt hoá hơi riêng của nước, học sinh đặt bình nước đang sôi có dây nung lên cân điện tử. Công suất dây nung là 460 W. Trong 200 s, số chỉ của cân giảm 40 g.
D Độ giảm số chỉ của cân bằng khối lượng nước đã hoá hơi. | Hơi nước bay ra khỏi bình nên khối lượng còn lại giảm.
D Nhiệt lượng dây nung toả ra trong thời gian đó là 92 kJ. | $460.200 = 92\,000$ J.
D Nhiệt hoá hơi riêng đo được là $2,3.10^6$ J/kg. | $L = \dfrac{92\,000}{0,04} = 2,3.10^6$ J/kg.
S Nếu bắt đầu đo khi nước chưa sôi thì kết quả vẫn không bị ảnh hưởng. | Một phần nhiệt dùng để làm nóng nước nên $L$ tính được lớn hơn giá trị thực.
! Cung cấp nhiệt cho 1 kg nước đá ở 0 °C cho đến khi hoá hơi hoàn toàn ở 100 °C. Cho $\lambda = 3,3.10^5$ J/kg, $c = 4200$ J/kg.K, $L = 2,3.10^6$ J/kg.
D Tổng nhiệt lượng cần cung cấp là 3,05 MJ. | $0,33 + 0,42 + 2,3 = 3,05$ MJ.
S Giai đoạn làm nước nóng từ 0 °C đến 100 °C cần nhiều nhiệt lượng nhất. | Giai đoạn hoá hơi cần nhiều nhất: 2,3 MJ so với 0,42 MJ.
D Nếu công suất cung cấp nhiệt không đổi thì thời gian hoá hơi gấp khoảng 7 lần thời gian nóng chảy. | $\dfrac{2,3}{0,33} \approx 7$.
D Trong giai đoạn nóng chảy, nội năng của khối nước tăng dù nhiệt độ không đổi. | Nhiệt nhận được làm tăng thế năng tương tác giữa các phân tử.
> Dẫn 20 g hơi nước ở 100 °C vào 400 g nước ở 20 °C, hơi nước ngưng tụ hết. Bỏ qua trao đổi nhiệt với bình và môi trường. Cho $L = 2,31.10^6$ J/kg, $c = 4200$ J/kg.K. Nhiệt độ khi cân bằng là bao nhiêu °C?
# 50 | °C
= $0,02.[2,31.10^6 + 4200.(100-t)] = 0,4.4200.(t-20)$, giải được $t = 50$ °C.

=== 8
? [NB] Theo mô hình khí lí tưởng, giữa hai va chạm liên tiếp, phân tử khí
+ chuyển động thẳng đều.
- chuyển động tròn đều.
- đứng yên.
- chuyển động thẳng nhanh dần đều.
= Bỏ qua lực tương tác giữa các phân tử khi chúng không va chạm nên vận tốc không đổi.
? [NB] Va chạm của các phân tử khí lí tưởng với thành bình là va chạm
+ hoàn toàn đàn hồi.
- mềm.
- làm phân tử dính vào thành bình.
- làm mất dần động năng của khối khí.
= Động năng của phân tử được bảo toàn trong va chạm, nên khí trong bình cách nhiệt không tự nguội đi.
? [TH] Chất khí dễ nén, nhưng khi đã bị nén rất mạnh thì khó nén thêm vì
+ khi các phân tử ở rất gần nhau, lực đẩy giữa chúng trở nên đáng kể.
- các phân tử ngừng chuyển động.
- các phân tử hút nhau và dính thành khối.
- số phân tử khí tăng lên khi bị nén.
= Lúc đó khí không còn được coi là khí lí tưởng.
? [TH] Muốn quan sát chuyển động Brown của các hạt trong nước rõ hơn, nên
+ dùng hạt nhỏ hơn và nước có nhiệt độ cao hơn.
- dùng hạt lớn hơn và nước có nhiệt độ cao hơn.
- dùng hạt nhỏ hơn và nước có nhiệt độ thấp hơn.
- dùng hạt lớn hơn và nước có nhiệt độ thấp hơn.
= Hạt nhỏ dễ bị va chạm làm lệch hướng; nước nóng thì phân tử nước chuyển động nhanh hơn.
? [NB] Với phần lớn các chất, khoảng cách trung bình giữa các phân tử tăng dần theo thứ tự
+ rắn, lỏng, khí.
- khí, lỏng, rắn.
- lỏng, rắn, khí.
- rắn, khí, lỏng.
= Lực tương tác yếu dần và khoảng cách tăng dần từ rắn đến khí.
? [VD] Một bình chứa $3,01.10^{23}$ phân tử khí nitrogen. Khối lượng mol của nitrogen là 28 g/mol, $N_A = 6,02.10^{23}$ mol⁻¹. Khối lượng khí trong bình là
+ 14 g.
- 28 g.
- 7 g.
- 56 g.
= $n = \dfrac{3,01}{6,02} = 0,5$ mol nên $m = 0,5.28 = 14$ g.
! Một bình kín chứa khí lí tưởng ở nhiệt độ không đổi.
D Các phân tử khí chuyển động hỗn loạn, không có hướng nào ưu tiên. | Vì vậy áp suất tác dụng lên thành bình theo mọi hướng như nhau.
S Tại mỗi thời điểm, tất cả phân tử khí đều có cùng tốc độ. | Tốc độ các phân tử khác nhau; chỉ giá trị trung bình là không đổi.
D Tổng thể tích của các phân tử không đáng kể so với thể tích bình. | Đây là một giả thiết của mô hình khí lí tưởng.
D Áp suất của khí do các phân tử va chạm liên tục vào thành bình gây ra. | Mỗi va chạm truyền cho thành bình một xung lượng rất nhỏ.
> Ở 25 °C và 1 bar, 1 mol khí chiếm thể tích 24,79 L. Coi mỗi phân tử nằm ở tâm một hình lập phương. Lấy $N_A = 6,02.10^{23}$ mol⁻¹. Khoảng cách trung bình giữa hai phân tử gần nhau là bao nhiêu nanômét (làm tròn đến một chữ số sau dấu phẩy)?
# 3,5 | nm
= $d = \sqrt[3]{\dfrac{24,79.10^{-3}}{6,02.10^{23}}} \approx 3,45.10^{-9}$ m, làm tròn được 3,5 nm.

=== 9
? [NB] Quá trình biến đổi trạng thái của một lượng khí khi nhiệt độ không đổi gọi là quá trình
+ đẳng nhiệt.
- đẳng áp.
- đẳng tích.
- đoạn nhiệt.
= Định luật Boyle áp dụng cho quá trình đẳng nhiệt của một lượng khí xác định.
? [TH] Trong hệ toạ độ $(V, T)$ với $T$ là trục hoành, đường đẳng nhiệt là đường thẳng
+ vuông góc với trục $OT$.
- kéo dài đi qua gốc toạ độ.
- song song với trục $OT$.
- cắt cả hai trục toạ độ.
= $T$ không đổi khi $V$ thay đổi nên mọi điểm có cùng hoành độ.
? [VD] Một lượng khí có thể tích 200 cm³ và áp suất $1,2.10^5$ Pa. Nén đẳng nhiệt để áp suất tăng thêm $0,4.10^5$ Pa. Thể tích khí khi đó là
+ 150 cm³.
- 267 cm³.
- 600 cm³.
- 50 cm³.
= $p_2 = 1,6.10^5$ Pa nên $V_2 = \dfrac{1,2.200}{1,6} = 150$ cm³.
? [VD] Bình A dung tích 3 L chứa khí ở áp suất $4.10^5$ Pa được nối với bình B dung tích 5 L đã hút hết khí. Mở khoá cho hai bình thông nhau, nhiệt độ không đổi. Áp suất khí sau đó là
+ $1,5.10^5$ Pa.
- $2,4.10^5$ Pa.
- $4,0.10^5$ Pa.
- $2,5.10^5$ Pa.
= $p = \dfrac{4.10^5.3}{3+5} = 1,5.10^5$ Pa.
? [TH] Bọt khí do thợ lặn thở ra to dần khi nổi lên mặt nước vì
+ áp suất của nước tác dụng lên bọt khí giảm dần.
- khối lượng khí trong bọt tăng dần.
- nước thấm vào trong bọt khí.
- nhiệt độ của nước giảm mạnh khi lên cao.
= Coi nhiệt độ không đổi, $pV$ không đổi nên $p$ giảm thì $V$ tăng.
? [VD] Một đường đẳng nhiệt của lượng khí xác định đi qua điểm (2 L; 3 atm). Điểm nào sau đây cũng nằm trên đường đó?
+ (6 L; 1 atm)
- (4 L; 2 atm)
- (3 L; 3 atm)
- (1 L; 5 atm)
= Tích $pV$ phải bằng $2.3 = 6$ L.atm. Chỉ điểm (6 L; 1 atm) thoả mãn.
! Ống thuỷ tinh nhỏ, tiết diện đều, một đầu kín, chứa cột không khí được ngăn với bên ngoài bởi cột thuỷ ngân dài 15 cm. Khi ống nằm ngang, cột không khí dài 30 cm. Áp suất khí quyển là 75 cmHg, nhiệt độ không đổi.
D Khi ống nằm ngang, áp suất khí trong ống là 75 cmHg. | Cột thuỷ ngân nằm ngang không gây thêm áp suất lên khối khí.
D Khi ống thẳng đứng, miệng ở trên, áp suất khí trong ống là 90 cmHg. | $75 + 15 = 90$ cmHg.
D Khi ống thẳng đứng, miệng ở trên, cột không khí dài 25 cm. | $\ell = \dfrac{75.30}{90} = 25$ cm.
S Khi ống thẳng đứng, miệng ở dưới (thuỷ ngân không chảy ra), cột không khí dài 36 cm. | Áp suất khí là $75 - 15 = 60$ cmHg nên $\ell = \dfrac{75.30}{60} = 37,5$ cm.
! Kéo pit-tông của một bơm tiêm để lấy 20 mL không khí ở áp suất 1 atm rồi bịt kín đầu. Đẩy pit-tông thật chậm cho đến khi thể tích khí còn 8 mL.
D Có thể coi nhiệt độ khí không đổi vì pit-tông dịch chuyển chậm. | Khí kịp trao đổi nhiệt với môi trường.
D Áp suất khí khi đó là 2,5 atm. | $p = \dfrac{1.20}{8} = 2,5$ atm.
S Số phân tử khí trong bơm tiêm tăng 2,5 lần. | Bơm tiêm kín nên số phân tử không đổi.
D Mật độ phân tử khí tăng 2,5 lần. | Số phân tử không đổi, thể tích giảm 2,5 lần.
> Bình oxygen y tế dung tích 10 L chứa khí ở áp suất 150 atm. Bệnh nhân thở khí ở áp suất 1 atm với lưu lượng 5 L mỗi phút. Khí chỉ thoát ra cho đến khi áp suất trong bình còn 1 atm. Coi nhiệt độ không đổi. Bình dùng được trong bao nhiêu phút?
# 298 | phút
= Thể tích khí thoát ra ở 1 atm là $10.150 - 10.1 = 1490$ L; thời gian dùng là $\dfrac{1490}{5} = 298$ phút.
> Một quả bóng có thể tích 6 L ở mặt hồ, nơi áp suất khí quyển là $10^5$ Pa. Kéo bóng xuống độ sâu 20 m, coi nhiệt độ không đổi và vỏ bóng rất mềm. Lấy khối lượng riêng của nước 1000 kg/m³, $g = 10$ m/s². Thể tích bóng khi đó là bao nhiêu lít?
# 2 | L
= $p_2 = 10^5 + 1000.10.20 = 3.10^5$ Pa nên $V_2 = \dfrac{6}{3} = 2$ L.

=== 10
? [NB] Hệ thức của định luật Charles cho một lượng khí xác định là
+ $\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}$
- $V_1T_1 = V_2T_2$
- $\dfrac{p_1}{T_1} = \dfrac{p_2}{T_2}$
- $p_1V_1 = p_2V_2$
= Ở áp suất không đổi, thể tích tỉ lệ thuận với nhiệt độ tuyệt đối.
? [TH] Hình bên vẽ hai đường đẳng áp của cùng một lượng khí. So sánh nào đúng?
@ vt2
+ $p_1 < p_2$
- $p_1 > p_2$
- $p_1 = p_2$
- Không so sánh được nếu chưa biết số mol.
= Ở cùng nhiệt độ, đường $p_1$ có thể tích lớn hơn nên áp suất nhỏ hơn.
? [VD] Một lượng khí ở 17 °C có thể tích 2,9 L. Giữ áp suất không đổi và tăng nhiệt độ lên 57 °C. Thể tích khí khi đó là
+ 3,3 L.
- 9,7 L.
- 2,5 L.
- 3,5 L.
= $V_2 = 2,9.\dfrac{330}{290} = 3,3$ L. Kết quả 9,7 L là do quên đổi sang kelvin.
? [TH] Quả bóng bàn bị móp nhưng chưa thủng được thả vào nước nóng thì phồng trở lại. Nguyên nhân chính là
+ khí trong bóng nóng lên, áp suất tăng và đẩy vỏ bóng ra.
- nước nóng thấm vào bên trong bóng.
- số phân tử khí trong bóng tăng lên.
- khối lượng của khí trong bóng tăng lên.
= Lượng khí không đổi, nhiệt độ tăng làm áp suất và thể tích khí tăng.
? [VD] Tăng nhiệt độ của một lượng khí thêm 3 K ở áp suất không đổi thì thể tích tăng thêm 1%. Nhiệt độ ban đầu của khí là
+ 300 K.
- 303 K.
- 273 K.
- 100 K.
= $\dfrac{\Delta V}{V} = \dfrac{\Delta T}{T} = 0,01$ nên $T = \dfrac{3}{0,01} = 300$ K.
? [TH] Đốt nóng không khí bên trong khinh khí cầu có miệng hở thì khinh khí cầu bay lên được vì
+ không khí nóng bên trong có khối lượng riêng nhỏ hơn không khí bên ngoài.
- không khí nóng bên trong có khối lượng riêng lớn hơn không khí bên ngoài.
- ngọn lửa đẩy trực tiếp khinh khí cầu lên cao.
- không khí nóng làm giảm khối lượng của vỏ khinh khí cầu.
= Áp suất gần như không đổi, nhiệt độ tăng làm khí nở ra và một phần thoát ra ngoài, nên khối lượng riêng giảm.
! Khảo sát quan hệ giữa thể tích và nhiệt độ của một lượng khí trong xi lanh có pit-tông nhẹ, dịch chuyển tự do. Các cặp số liệu thu được: (27 °C; 60 mL), (42 °C; 63 mL), (57 °C; 66 mL), (72 °C; 69 mL). Lấy $T = t + 273$.
D Áp suất khí trong xi lanh coi như không đổi. | Pit-tông dịch chuyển tự do nên áp suất khí luôn bằng áp suất bên ngoài.
D Tỉ số $\dfrac{V}{T}$ trong các lần đo đều bằng 0,2 mL/K. | $\dfrac{60}{300} = \dfrac{63}{315} = \dfrac{66}{330} = \dfrac{69}{345} = 0,2$.
S Thể tích khí tỉ lệ thuận với nhiệt độ đo bằng °C. | Tỉ lệ thuận với nhiệt độ tuyệt đối. Khi nhiệt độ Celsius tăng từ 27 lên 57, thể tích chỉ tăng 10%.
D Nếu đun tiếp đến 87 °C thì thể tích khí là 72 mL. | $V = 0,2.360 = 72$ mL.
! Căn phòng thể tích 120 m³ có cửa hé mở. Không khí trong phòng nóng lên từ 15 °C đến 27 °C. Khối lượng riêng của không khí trong phòng lúc đầu là 1,25 kg/m³. Lấy $T = t + 273$.
D Áp suất không khí trong phòng coi như không đổi. | Phòng thông với bên ngoài nên áp suất luôn bằng áp suất khí quyển.
D Khối lượng riêng của không khí trong phòng giảm còn 1,20 kg/m³. | $\rho_2 = 1,25.\dfrac{288}{300} = 1,20$ kg/m³.
S Khối lượng không khí trong phòng không đổi. | Không khí nở ra nên một phần thoát ra ngoài.
D Khối lượng không khí đã thoát ra khỏi phòng là 6 kg. | $120.(1,25 - 1,20) = 6$ kg.
> Bình khí nối với một ống nằm ngang tiết diện 0,1 cm², trong ống có giọt thuỷ ngân ngăn khí với bên ngoài. Ở 0 °C, khí có thể tích 273 cm³. Khi khí nóng lên đến 10 °C, giọt thuỷ ngân dịch chuyển một đoạn bao nhiêu xentimét? Lấy $T = t + 273$, bỏ qua sự nở của bình.
# 100 | cm
= $\Delta V = 273.\dfrac{10}{273} = 10$ cm³ nên giọt thuỷ ngân dịch chuyển $\dfrac{10}{0,1} = 100$ cm.
> Một lượng khí ở 27 °C có thể tích 6 L. Đun nóng đẳng áp để thể tích khí là 7,5 L. Nhiệt độ của khí khi đó là bao nhiêu °C? Lấy $T = t + 273$.
# 102 | °C
= $T_2 = 300.\dfrac{7,5}{6} = 375$ K, tức là 102 °C.

=== 11
? [NB] Với một lượng khí lí tưởng xác định, biểu thức nào không đổi khi trạng thái khí thay đổi?
+ $\dfrac{pV}{T}$
- $\dfrac{pT}{V}$
- $\dfrac{VT}{p}$
- $\dfrac{p}{VT}$
= Phương trình trạng thái của khí lí tưởng: $\dfrac{pV}{T} = nR$ không đổi.
? [NB] Trạng thái của một lượng khí xác định được đặc trưng bởi ba thông số
+ áp suất, thể tích, nhiệt độ tuyệt đối.
- áp suất, thể tích, khối lượng.
- thể tích, khối lượng, nhiệt độ tuyệt đối.
- áp suất, khối lượng, số mol.
= Ba thông số trạng thái là $p$, $V$, $T$.
? [TH] Hình bên vẽ hai đường đẳng tích của cùng một lượng khí. So sánh nào đúng?
@ pt2
+ $V_1 < V_2$
- $V_1 > V_2$
- $V_1 = V_2$
- Không so sánh được nếu chưa biết số mol.
= Ở cùng nhiệt độ, đường $V_1$ có áp suất lớn hơn nên thể tích nhỏ hơn.
? [VD] Khí trong bóng đèn sợi đốt có áp suất 0,5 atm khi đèn tắt ở 27 °C. Khi đèn sáng ổn định, áp suất khí là 1,0 atm. Coi thể tích bóng không đổi. Nhiệt độ khí khi đèn sáng là
+ 327 °C.
- 54 °C.
- 600 °C.
- 227 °C.
= $T_2 = 300.\dfrac{1,0}{0,5} = 600$ K, tức là 327 °C.
? [VD] Một quả bóng thám không có thể tích 10 m³ ở mặt đất, nơi có áp suất 100 kPa và nhiệt độ 27 °C. Khi lên đến độ cao có áp suất 20 kPa và nhiệt độ −33 °C, thể tích bóng là
+ 40 m³.
- 50 m³.
- 62,5 m³.
- 8,0 m³.
= Lượng khí không đổi nên $\dfrac{p_1V_1}{T_1} = \dfrac{p_2V_2}{T_2}$ với $T_1 = 300$ K, $T_2 = 240$ K. Suy ra $V_2 = V_1\dfrac{p_1T_2}{p_2T_1} = 10.\dfrac{100.240}{20.300} = 40$ m³.
? [VD] Bình kín chứa khí ở 27 °C và áp suất 40 atm. Mở van cho một nửa lượng khí thoát ra, nhiệt độ khí còn lại hạ xuống 12 °C. Áp suất khí trong bình khi đó là
+ 19 atm.
- 20 atm.
- 38 atm.
- 21 atm.
= $p = 40.\dfrac{1}{2}.\dfrac{285}{300} = 19$ atm.
? [TH] Khi dùng $pV = nRT$ với $R = 8,31$ J/mol.K thì $p$, $V$, $T$ phải có đơn vị lần lượt là
+ Pa, m³, K.
- atm, L, K.
- Pa, L, K.
- Pa, m³, °C.
= 1 J = 1 Pa.m³ nên phải dùng các đơn vị SI.
! Một lượng khí lí tưởng biến đổi theo các quá trình (1) → (2) → (3) như hình. Thể tích khí ở trạng thái (1) là 3 L.
@ ptqt
D Quá trình (1) → (2) là đẳng tích. | Đoạn thẳng kéo dài qua gốc toạ độ nên $p/T$ không đổi.
D Quá trình (2) → (3) là đẳng nhiệt. | Nhiệt độ giữ ở 600 K.
D Thể tích khí ở trạng thái (3) là 6 L. | $V_2 = V_1 = 3$ L; $V_3 = \dfrac{2.3}{1} = 6$ L.
S Trong quá trình (2) → (3), khối khí bị nén. | Áp suất giảm ở nhiệt độ không đổi nên thể tích tăng, khí nở ra.
! Lốp ô tô có dung tích 30 L coi như không đổi, chứa không khí ở 27 °C với áp suất $2,4.10^5$ Pa. Sau một quãng đường dài, nhiệt độ khí trong lốp là 52 °C. Lấy $T = t + 273$, $R = 8,31$ J/mol.K.
D Quá trình biến đổi của khí trong lốp là đẳng tích. | Dung tích lốp không đổi và lốp kín.
D Áp suất khí trong lốp khi đó là $2,6.10^5$ Pa. | $p_2 = 2,4.10^5.\dfrac{325}{300} = 2,6.10^5$ Pa.
D Lượng khí trong lốp xấp xỉ 2,9 mol. | $n = \dfrac{2,4.10^5.0,03}{8,31.300} \approx 2,9$ mol.
S Nếu xả bớt khí lúc lốp nóng để áp suất về $2,4.10^5$ Pa thì khi nguội về 27 °C áp suất vẫn là $2,4.10^5$ Pa. | Lượng khí đã giảm, khi nguội áp suất chỉ còn $2,4.10^5.\dfrac{300}{325} \approx 2,2.10^5$ Pa.
> Bình dung tích 6 L chứa khí helium (M = 4 g/mol) ở 27 °C, áp suất $8,31.10^5$ Pa. Lấy $R = 8,31$ J/mol.K. Khối lượng khí trong bình là bao nhiêu gam?
# 8 | g
= $n = \dfrac{8,31.10^5.6.10^{-3}}{8,31.300} = 2$ mol nên $m = 8$ g.
> Bình dung tích 300 L ban đầu chứa không khí ở 1 atm và 27 °C. Mỗi giây, máy nén đưa thêm vào bình 5 L không khí ở 1 atm và 27 °C. Sau 240 s, nhiệt độ khí trong bình là 47 °C. Áp suất khí trong bình là bao nhiêu atm (làm tròn đến hai chữ số sau dấu phẩy)?
# 5,33 | atm
= Ở 1 atm và 27 °C, lượng khí này chiếm $300 + 5.240 = 1500$ L. $p = \dfrac{1500}{300}.\dfrac{320}{300} \approx 5,33$ atm.

=== 12
? [NB] Gọi $\mu$ là mật độ phân tử, $m$ là khối lượng một phân tử, $\overline{v^2}$ là trung bình của bình phương tốc độ. Áp suất chất khí tác dụng lên thành bình là
+ $p = \dfrac{1}{3}\mu m\overline{v^2}$
- $p = \dfrac{2}{3}\mu m\overline{v^2}$
- $p = 3\mu m\overline{v^2}$
- $p = \dfrac{1}{2}\mu m\overline{v^2}$
= Hệ số 1/3 xuất hiện vì các phân tử chuyển động như nhau theo ba phương vuông góc.
? [NB] Nhiệt độ tuyệt đối của khí lí tưởng tỉ lệ thuận với
+ động năng tịnh tiến trung bình của phân tử.
- tốc độ trung bình của phân tử.
- khối lượng của phân tử.
- thế năng tương tác giữa các phân tử.
= $\overline{E_đ} = \dfrac{3}{2}kT$. Tốc độ căn quân phương tỉ lệ với $\sqrt{T}$, không phải với $T$.
? [TH] Đun nóng khí trong một bình kín có thể tích không đổi. Áp suất khí tăng vì
+ các phân tử chuyển động nhanh hơn, va chạm vào thành bình mạnh hơn và nhiều hơn.
- số phân tử khí trong bình tăng.
- khối lượng mỗi phân tử tăng.
- các phân tử nở ra và ép vào thành bình.
= Nhiệt độ tăng làm $\overline{v^2}$ tăng, còn mật độ phân tử không đổi.
? [VD] Động năng tịnh tiến trung bình của phân tử một khối khí là $1,035.10^{-20}$ J. Lấy $k = 1,38.10^{-23}$ J/K. Nhiệt độ của khối khí là
+ 500 K.
- 750 K.
- 250 K.
- 333 K.
= Từ $\overline{E_đ} = \dfrac{3}{2}kT$ suy ra $T = \dfrac{2\overline{E_đ}}{3k} = \dfrac{2.1,035.10^{-20}}{3.1,38.10^{-23}} = 500$ K.
? [TH] Muốn tốc độ căn quân phương của phân tử khí tăng gấp đôi thì nhiệt độ tuyệt đối của khí phải
+ tăng 4 lần.
- tăng 2 lần.
- tăng $\sqrt{2}$ lần.
- tăng 8 lần.
= $\overline{v^2}$ tỉ lệ thuận với $T$, nên $v$ gấp 2 thì $T$ gấp 4.
? [VD] Không khí có khối lượng riêng 1,2 kg/m³, tốc độ căn quân phương của các phân tử là 500 m/s. Áp suất của khối khí là
+ $1,0.10^5$ Pa.
- $3,0.10^5$ Pa.
- $1,5.10^5$ Pa.
- $2,0.10^2$ Pa.
= Áp suất khí tính theo khối lượng riêng và trung bình của bình phương tốc độ: $p = \dfrac{1}{3}\rho\overline{v^2} = \dfrac{1}{3}.1,2.500^2 = 10^5$ Pa.
! Hai bình có cùng thể tích và cùng nhiệt độ 300 K. Bình 1 chứa 1 mol khí hydrogen (M = 2 g/mol), bình 2 chứa 1 mol khí oxygen (M = 32 g/mol). Coi các khí là khí lí tưởng.
D Áp suất khí trong hai bình bằng nhau. | $p = \dfrac{nRT}{V}$, các đại lượng đều như nhau.
D Động năng tịnh tiến trung bình của phân tử trong hai bình bằng nhau. | Đại lượng này chỉ phụ thuộc nhiệt độ.
D Tốc độ căn quân phương của phân tử hydrogen gấp 4 lần của phân tử oxygen. | $\sqrt{\dfrac{32}{2}} = 4$.
S Khối lượng khí trong hai bình bằng nhau. | Bình 1 chứa 2 g, bình 2 chứa 32 g.
> Lấy $R = 8,31$ J/mol.K. Tốc độ căn quân phương của phân tử helium (M = 4 g/mol) ở 400 K là bao nhiêu m/s (làm tròn đến hàng đơn vị)?
# 1579 | m/s
= Đổi 4 g/mol = 0,004 kg/mol. Tốc độ căn quân phương là $\sqrt{\overline{v^2}} = \sqrt{\dfrac{3RT}{M}} = \sqrt{\dfrac{3.8,31.400}{0,004}} \approx 1579$ m/s.
> Lấy $R = 8,31$ J/mol.K. Tổng động năng tịnh tiến của các phân tử trong 2 mol khí lí tưởng ở 300 K là bao nhiêu kilôjun (làm tròn đến hai chữ số sau dấu phẩy)?
# 7,48 | kJ
= $E = \dfrac{3}{2}nRT = 1,5.2.8,31.300 = 7479$ J, tức là 7,48 kJ.

=== 14
? [NB] Tính chất cơ bản của từ trường là
+ tác dụng lực từ lên nam châm hoặc dòng điện đặt trong nó.
- tác dụng lực lên mọi điện tích đứng yên đặt trong nó.
- tác dụng lực hấp dẫn lên các vật đặt trong nó.
- làm nóng mọi vật đặt trong nó.
= Điện tích đứng yên không chịu lực từ. Lực lên điện tích đứng yên là của điện trường.
? [TH] Dây dẫn thẳng dài đặt vuông góc với trang giấy, dòng điện hướng từ trong ra ngoài như hình. Nhìn vào trang giấy, các đường sức từ là những đường tròn có chiều
@ daythang
+ ngược chiều kim đồng hồ.
- cùng chiều kim đồng hồ.
- hướng ra xa dây dẫn.
- hướng vào dây dẫn.
= Nắm tay phải: ngón cái chỉ chiều dòng điện (hướng ra phía người đọc) thì các ngón còn lại khum ngược chiều kim đồng hồ.
? [TH] Hai dây dẫn thẳng dài đặt song song, có dòng điện cùng chiều chạy qua thì hai dây
+ hút nhau.
- đẩy nhau.
- không tương tác với nhau.
- quay cho đến khi vuông góc với nhau.
= Hai dòng điện song song cùng chiều hút nhau, ngược chiều đẩy nhau.
? [NB] Chiều đường sức từ của dòng điện chạy trong dây dẫn thẳng được xác định bằng
+ quy tắc nắm tay phải.
- quy tắc bàn tay trái.
- định luật Lenz.
- quy tắc hình bình hành.
= Bàn tay trái dùng cho lực từ, định luật Lenz dùng cho dòng điện cảm ứng.
! Đặt một kim nam châm tự do bên dưới đoạn dây dẫn thẳng nằm ngang theo hướng Bắc – Nam (thí nghiệm Oersted).
D Khi chưa có dòng điện, kim nam châm nằm dọc theo hướng Bắc – Nam. | Kim định hướng theo từ trường Trái Đất.
D Khi có dòng điện, kim lệch khỏi hướng ban đầu, chứng tỏ quanh dòng điện có từ trường. | Từ trường của dòng điện tác dụng lực lên kim nam châm.
S Khi đổi chiều dòng điện, kim vẫn lệch về phía cũ. | Từ trường của dòng điện đổi chiều nên kim lệch về phía ngược lại.
D Tăng cường độ dòng điện thì góc lệch của kim tăng. | Từ trường của dòng điện mạnh lên so với từ trường Trái Đất.
> Cho các vật: nam châm vĩnh cửu; dây dẫn có dòng điện không đổi chạy qua; quả cầu tích điện đứng yên; Trái Đất; thanh nhựa trung hoà về điện. Có bao nhiêu vật gây ra từ trường xung quanh nó?
# 3 | vật
= Điện tích đứng yên và vật trung hoà về điện không gây ra từ trường. Còn lại 3 vật gây ra từ trường là nam châm vĩnh cửu, dây dẫn có dòng điện và Trái Đất.

=== 15
? [TH] Đoạn dây thẳng đứng mang dòng điện chạy lên trên, đặt trong từ trường đều vuông góc với trang giấy và hướng từ trong ra ngoài như hình. Lực từ tác dụng lên đoạn dây hướng
@ luctu2
+ sang phải.
- sang trái.
- lên trên.
- từ ngoài vào trong trang giấy.
= Bàn tay trái úp vào trang giấy để đường sức đâm vào lòng bàn tay, các ngón chỉ lên trên thì ngón cái chỉ sang phải.
? [VD] Đoạn dây dài 20 cm đặt vuông góc với từ trường đều. Hình bên là đồ thị độ lớn lực từ theo cường độ dòng điện qua dây. Cảm ứng từ có độ lớn
@ FI
+ 0,10 T.
- 0,02 T.
- 0,50 T.
- 1,0 T.
= Dây vuông góc với từ trường nên $F = BIL$. Trên đồ thị, khi $I = 5$ A thì $F = 0,10$ N nên $B = \dfrac{F}{IL} = \dfrac{0,10}{5.0,2} = 0,10$ T.
? [TH] Giữ nguyên độ lớn cảm ứng từ, cường độ dòng điện và chiều dài dây. Khi góc giữa dây dẫn và đường sức từ tăng từ 30° lên 90°, lực từ
+ tăng 2 lần.
- tăng 3 lần.
- giảm 2 lần.
- không đổi.
= $F$ tỉ lệ với $\sin\alpha$: $\sin 30° = 0,5$ còn $\sin 90° = 1$.
? [VD] Đoạn dây dài 10 cm mang dòng điện 4 A đặt trong từ trường đều 0,1 T chịu lực từ 0,02 N. Góc nhọn hợp bởi đoạn dây và đường sức từ là
+ 30°.
- 45°.
- 60°.
- 90°.
= $\sin\alpha = \dfrac{F}{BIL} = \dfrac{0,02}{0,1.4.0,1} = 0,5$ nên $\alpha = 30°$.
! Khung dây hình chữ nhật có các cạnh 10 cm và 5 cm, mang dòng điện 2 A, đặt trong từ trường đều 0,3 T. Cạnh 5 cm song song, cạnh 10 cm vuông góc với các đường sức từ.
D Lực từ tác dụng lên mỗi cạnh 5 cm bằng 0. | Cạnh này song song với đường sức từ nên $\sin\alpha = 0$.
D Lực từ tác dụng lên mỗi cạnh 10 cm có độ lớn 0,06 N. | $F = 0,3.2.0,1 = 0,06$ N.
D Lực từ tác dụng lên hai cạnh 10 cm ngược chiều nhau. | Dòng điện trong hai cạnh đối diện ngược chiều nhau.
S Khung dây không quay vì tổng các lực từ bằng 0. | Hai lực ngược chiều, khác giá tạo thành ngẫu lực làm khung quay. Động cơ điện hoạt động theo nguyên tắc này.
! Thanh kim loại dài 20 cm, khối lượng 20 g đặt vuông góc trên hai thanh ray nằm ngang, bỏ qua ma sát. Từ trường đều 0,5 T hướng thẳng đứng. Dòng điện chạy qua thanh có cường độ 3 A.
D Lực từ tác dụng lên thanh có phương nằm ngang. | Lực từ vuông góc với cả thanh và đường sức từ thẳng đứng.
D Độ lớn lực từ là 0,3 N. | $F = 0,5.3.0,2 = 0,3$ N.
D Gia tốc của thanh là 15 m/s². | $a = \dfrac{0,3}{0,02} = 15$ m/s².
S Đổi đồng thời chiều dòng điện và chiều từ trường thì thanh chuyển động theo chiều ngược lại. | Đổi cả hai thì chiều lực từ không thay đổi.
> Đoạn dây dài 30 cm đặt vuông góc với từ trường đều 0,08 T. Để lực từ tác dụng lên dây bằng 0,12 N thì dòng điện qua dây phải có cường độ bao nhiêu ampe?
# 5 | A
= Dây vuông góc với từ trường nên $F = BIL$. Suy ra $I = \dfrac{F}{BL} = \dfrac{0,12}{0,08.0,3} = 5$ A.
> Đoạn dây dài 20 cm, khối lượng 12 g được treo nằm ngang bằng hai sợi chỉ nhẹ, thẳng đứng, trong từ trường đều 0,3 T hướng thẳng đứng. Khi có dòng điện 2 A chạy qua, các sợi chỉ lệch khỏi phương thẳng đứng góc bao nhiêu độ? Lấy $g = 10$ m/s².
# 45 | độ
= $\tan\theta = \dfrac{BIL}{mg} = \dfrac{0,3.2.0,2}{0,012.10} = 1$ nên $\theta = 45°$.
> Nam châm chữ U đặt trên cân điện tử, giữa hai cực là đoạn dây cố định dài 8 cm, vuông góc với từ trường 0,25 T. Khi cho dòng điện 1,5 A chạy qua dây, số chỉ của cân thay đổi bao nhiêu gam? Lấy $g = 10$ m/s².
# 3 | g
= $F = 0,25.1,5.0,08 = 0,03$ N; $\Delta m = \dfrac{0,03}{10} = 0,003$ kg = 3 g.

=== 16
? [NB] Từ thông qua một vòng dây phẳng diện tích $S$ đặt trong từ trường đều $\vec{B}$, với $\alpha$ là góc giữa $\vec{B}$ và pháp tuyến của mặt phẳng vòng dây, là
+ $\Phi = BS\cos\alpha$
- $\Phi = BS\sin\alpha$
- $\Phi = BS\tan\alpha$
- $\Phi = \dfrac{B}{S}\cos\alpha$
= Khi $\vec{B}$ vuông góc với mặt phẳng vòng dây thì $\alpha = 0$ và từ thông cực đại.
? [TH] Trường hợp nào **không** xuất hiện dòng điện cảm ứng trong vòng dây kín?
+ Vòng dây và nam châm chuyển động thẳng cùng vận tốc.
- Đưa nam châm lại gần vòng dây đang đứng yên.
- Đưa vòng dây ra xa nam châm đang đứng yên.
- Quay vòng dây trong từ trường của nam châm.
= Vòng dây đứng yên so với nam châm nên từ thông qua nó không biến thiên.
? [VD] Từ thông qua một vòng dây kín biến đổi theo thời gian như hình. Suất điện động cảm ứng trong vòng dây có độ lớn lớn nhất bằng
@ phit
+ 0,4 V.
- 0,2 V.
- 0,08 V.
- 0,04 V.
= Đồ thị dốc nhất ở đoạn cuối: $|e| = \dfrac{0,04}{0,6 - 0,5} = 0,4$ V.
? [VD] Khung dây 50 vòng, diện tích mỗi vòng 20 cm², đặt trong từ trường đều 0,5 T. Trong 0,1 s, khung quay đều từ vị trí vuông góc đến vị trí song song với các đường sức từ. Độ lớn suất điện động cảm ứng trung bình là
+ 0,5 V.
- 0,01 V.
- 5,0 V.
- 1,0 V.
= Đổi 20 cm² = $2.10^{-3}$ m². Khung song song với đường sức từ thì từ thông bằng 0, nên từ thông qua mỗi vòng giảm từ $BS$ về 0: $|e| = \dfrac{NBS}{\Delta t} = \dfrac{50.0,5.2.10^{-3}}{0,1} = 0,5$ V.
! Từ thông qua một vòng dây kín có điện trở 2 Ω biến đổi theo thời gian như hình.
@ phit
D Từ 0 đến 0,2 s, suất điện động cảm ứng có độ lớn 0,2 V. | $|e| = \dfrac{0,04}{0,2} = 0,2$ V.
D Từ 0,2 s đến 0,5 s, trong vòng dây không có dòng điện cảm ứng. | Từ thông không đổi.
D Từ 0,5 s đến 0,6 s, cường độ dòng điện cảm ứng là 0,2 A. | $|e| = \dfrac{0,04}{0,1} = 0,4$ V nên $I = \dfrac{0,4}{2} = 0,2$ A.
S Dòng điện cảm ứng ở giai đoạn đầu và giai đoạn cuối cùng chiều nhau. | Từ thông tăng rồi giảm nên theo định luật Lenz, hai dòng điện ngược chiều nhau.
> Vòng dây tròn bán kính 10 cm đặt trong từ trường đều 0,2 T vuông góc với mặt phẳng vòng dây. Từ thông qua vòng dây là bao nhiêu mWb (làm tròn đến hai chữ số sau dấu phẩy)? Lấy $\pi = 3,14$.
# 6,28 | mWb
= $\Phi = B\pi r^2 = 0,2.3,14.0,1^2 = 6,28.10^{-3}$ Wb.
> Cuộn dây kín 100 vòng, diện tích mỗi vòng 30 cm², điện trở 5 Ω, đặt vuông góc với từ trường đều 0,4 T. Cho cảm ứng từ giảm về 0. Điện lượng chạy qua cuộn dây là bao nhiêu millicoulomb (mC)?
# 24 | mC
= $q = \dfrac{N\,\Delta\Phi}{R} = \dfrac{100.0,4.3.10^{-3}}{5} = 0,024$ C = 24 mC.

=== 17
? [NB] Số chỉ của vôn kế xoay chiều mắc vào hai đầu một đoạn mạch cho biết
+ giá trị hiệu dụng của điện áp.
- giá trị cực đại của điện áp.
- giá trị tức thời của điện áp.
- giá trị trung bình của điện áp trong một chu kì.
= Dụng cụ đo điện xoay chiều được chia độ theo giá trị hiệu dụng. Giá trị trung bình trong một chu kì bằng 0.
? [VD] Hình bên là đồ thị cường độ dòng điện xoay chiều theo thời gian. Cường độ hiệu dụng và tần số của dòng điện lần lượt là
@ it
+ $2\sqrt{2}$ A và 50 Hz.
- 4 A và 50 Hz.
- $2\sqrt{2}$ A và 100 Hz.
- 4 A và 100 Hz.
= $I_0 = 4$ A nên $I = \dfrac{4}{\sqrt{2}} = 2\sqrt{2}$ A; $T = 0,02$ s nên $f = 50$ Hz.
? [TH] Khung dây quay đều trong từ trường đều. Nếu tốc độ quay tăng gấp đôi, các đại lượng khác giữ nguyên, thì suất điện động cực đại
+ tăng 2 lần.
- tăng 4 lần.
- không đổi.
- giảm 2 lần.
= $E_0 = NBS\omega$ tỉ lệ thuận với $\omega$. Tần số cũng tăng gấp đôi.
? [TH] Khung dây quay đều trong từ trường đều. So với từ thông qua khung, suất điện động cảm ứng trong khung biến thiên cùng tần số và
+ trễ pha $\dfrac{\pi}{2}$.
- sớm pha $\dfrac{\pi}{2}$.
- cùng pha.
- ngược pha.
= $\Phi = \Phi_0\cos\omega t$ thì $e = \omega\Phi_0\sin\omega t = \omega\Phi_0\cos\left(\omega t - \dfrac{\pi}{2}\right)$.
! Dòng điện xoay chiều $i = 4\cos\left(100\pi t + \dfrac{\pi}{3}\right)$ (A) chạy qua điện trở 10 Ω.
D Cường độ hiệu dụng của dòng điện là $2\sqrt{2}$ A. | $I = \dfrac{4}{\sqrt{2}} = 2\sqrt{2}$ A.
D Chu kì của dòng điện là 0,02 s. | $T = \dfrac{2\pi}{100\pi} = 0,02$ s.
S Tại $t = 0$, cường độ dòng điện bằng 4 A. | $i = 4\cos\dfrac{\pi}{3} = 2$ A.
D Nhiệt lượng toả ra trên điện trở trong 1 phút là 4800 J. | $Q = I^2Rt = 8.10.60 = 4800$ J.
> Khung dây 200 vòng, diện tích mỗi vòng 100 cm², quay đều 50 vòng/giây quanh trục vuông góc với từ trường đều 0,1 T. Suất điện động cực đại là bao nhiêu vôn (làm tròn đến một chữ số sau dấu phẩy)? Lấy $\pi = 3,14$.
# 62,8 | V
= Khung quay 50 vòng mỗi giây nên $\omega = 2\pi f = 100\pi$ rad/s. Suất điện động cực đại là $E_0 = NBS\omega = 200.0,1.10^{-2}.100.3,14 = 62,8$ V.
> Bàn là ghi 220 V – 1100 W được mắc vào mạng điện xoay chiều 220 V. Cường độ dòng điện cực đại qua bàn là là bao nhiêu ampe (làm tròn đến hai chữ số sau dấu phẩy)?
# 7,07 | A
= $I = \dfrac{1100}{220} = 5$ A nên $I_0 = 5\sqrt{2} \approx 7,07$ A.

=== 18
? [NB] Máy biến áp có số vòng cuộn thứ cấp lớn hơn số vòng cuộn sơ cấp là máy
+ tăng áp.
- hạ áp.
- phát điện.
- chỉnh lưu.
= $\dfrac{U_2}{U_1} = \dfrac{N_2}{N_1} > 1$ nên $U_2 > U_1$.
? [TH] Đế sạc không dây truyền năng lượng cho điện thoại nhờ
+ hiện tượng cảm ứng điện từ giữa cuộn dây trong đế và cuộn dây trong điện thoại.
- dòng điện chạy trực tiếp qua mặt tiếp xúc của vỏ điện thoại.
- nhiệt truyền từ đế sạc sang pin.
- lực hút tĩnh điện giữa đế sạc và điện thoại.
= Dòng điện biến thiên trong cuộn phát tạo từ thông biến thiên qua cuộn thu, sinh ra suất điện động cảm ứng.
? [VD] Truyền công suất 500 kW dưới điện áp hiệu dụng 10 kV trên đường dây có điện trở tổng cộng 8 Ω. Hệ số công suất bằng 1. Hiệu suất truyền tải là
+ 96%.
- 98%.
- 92%.
- 84%.
= Cường độ dòng điện trên dây là $I = \dfrac{P}{U} = \dfrac{500}{10} = 50$ A nên công suất hao phí là $\Delta P = I^2R = 50^2.8 = 20\,000$ W. Hiệu suất là $H = \dfrac{500 - 20}{500} = 96\%$.
? [TH] Dòng điện xoáy (dòng Foucault) có ích trong thiết bị nào?
+ Phanh điện từ của tàu hoả.
- Lõi thép của máy biến áp.
- Lõi thép của động cơ điện.
- Lõi thép của máy phát điện.
= Trong phanh điện từ, dòng điện xoáy tạo lực cản làm bánh xe quay chậm lại. Trong các lõi thép, nó chỉ gây hao phí nhiệt.
! Trạm phát điện công suất 2 MW, điện áp hiệu dụng 5 kV. Máy tăng áp lí tưởng nâng điện áp lên 50 kV trước khi truyền trên đường dây có điện trở tổng cộng 25 Ω. Hệ số công suất bằng 1.
D Cường độ dòng điện hiệu dụng trên đường dây là 40 A. | $I = \dfrac{2.10^6}{5.10^4} = 40$ A.
D Công suất hao phí trên đường dây là 40 kW. | $\Delta P = 40^2.25 = 40\,000$ W.
D Hiệu suất truyền tải là 98%. | $\dfrac{2000 - 40}{2000} = 98\%$.
S Nếu truyền đi ở điện áp 5 kV thì công suất hao phí chỉ tăng 10 lần. | Hao phí tỉ lệ nghịch với bình phương điện áp nên tăng 100 lần, lớn hơn cả công suất cần truyền.
> Máy biến áp lí tưởng nối vào điện áp hiệu dụng 220 V. Cuộn thứ cấp nối với bóng đèn 11 V – 44 W và đèn sáng bình thường. Cường độ dòng điện hiệu dụng trong cuộn sơ cấp là bao nhiêu ampe?
# 0,2 | A
= Máy lí tưởng nên $U_1I_1 = 44$ W, $I_1 = \dfrac{44}{220} = 0,2$ A.

=== 19
? [NB] Trong sóng điện từ, tại mỗi điểm vectơ $\vec{E}$ và vectơ $\vec{B}$ luôn
+ vuông góc với nhau và cùng vuông góc với phương truyền sóng.
- song song với nhau và vuông góc với phương truyền sóng.
- vuông góc với nhau và $\vec{E}$ song song với phương truyền sóng.
- song song với nhau và song song với phương truyền sóng.
= Vì vậy sóng điện từ là sóng ngang.
? [VD] Sóng điện từ truyền theo phương ngang về hướng Đông. Tại điểm M, vào lúc vectơ $\vec{B}$ nằm ngang hướng về phía Bắc thì vectơ $\vec{E}$ hướng
+ thẳng đứng xuống dưới.
- thẳng đứng lên trên.
- về phía Nam.
- về phía Tây.
= $\vec{E}$, $\vec{B}$ và chiều truyền sóng theo thứ tự tạo thành tam diện thuận: xoay từ $\vec{E}$ (xuống) sang $\vec{B}$ (Bắc) thì chiều tiến là hướng Đông.
? [NB] Điều khiển từ xa của ti vi thường phát ra
+ tia hồng ngoại.
- tia tử ngoại.
- tia X.
- tia gamma.
= Tia hồng ngoại mang tín hiệu đến mắt thu của ti vi, mắt người không nhìn thấy.
? [VD] Một đài phát thanh dùng sóng điện từ bước sóng 300 m. Lấy $c = 3.10^8$ m/s. Tần số của sóng này là
+ 1,0 MHz.
- 0,1 MHz.
- 10 MHz.
- 90 MHz.
= Tần số tính theo tốc độ và bước sóng: $f = \dfrac{c}{\lambda} = \dfrac{3.10^8}{300} = 10^6$ Hz, tức là 1 MHz.
? [TH] Khi từ trường tại một nơi biến thiên theo thời gian thì tại đó xuất hiện điện trường xoáy. Đường sức của điện trường này
+ là những đường cong kín.
- xuất phát từ điện tích dương, kết thúc ở điện tích âm.
- là những đường thẳng song song cách đều.
- trùng với các đường sức từ.
= Khác với điện trường của điện tích đứng yên, điện trường xoáy có đường sức khép kín bao quanh các đường sức từ.
! Xét ba bức xạ điện từ truyền trong chân không: X có bước sóng 500 nm; Y có tần số $3.10^{10}$ Hz; Z có bước sóng 0,1 nm. Lấy $c = 3.10^8$ m/s.
D X là ánh sáng nhìn thấy. | Ánh sáng nhìn thấy có bước sóng khoảng 380 nm đến 760 nm.
D Bước sóng của Y là 1 cm. | $\lambda = \dfrac{3.10^8}{3.10^{10}} = 0,01$ m.
S Tần số của Z nhỏ hơn tần số của X. | Z có bước sóng ngắn hơn nên tần số lớn hơn.
D Ba bức xạ truyền với cùng tốc độ. | Trong chân không, mọi sóng điện từ truyền với tốc độ $c$.
> Trạm mặt đất gửi tín hiệu lên vệ tinh ở cách trạm 36 000 km, vệ tinh phản hồi ngay về trạm. Lấy $c = 3.10^8$ m/s. Thời gian từ lúc gửi đến lúc nhận lại tín hiệu là bao nhiêu giây?
# 0,24 | s
= Đổi 36 000 km = $3,6.10^7$ m. Tín hiệu đi lên rồi quay về nên quãng đường gấp đôi khoảng cách: $t = \dfrac{2d}{c} = \dfrac{2.3,6.10^7}{3.10^8} = 0,24$ s.

=== 21
? [NB] Gọi $e$ là độ lớn điện tích của electron. Điện tích của hạt nhân $\nuc{A}{Z}{X}$ là
+ $+Ze$
- $-Ze$
- $+Ae$
- $+(A-Z)e$
= Chỉ proton mang điện dương $+e$, neutron không mang điện.
? [NB] Hạt nào sau đây **không** mang điện?
+ Neutron.
- Proton.
- Electron.
- Hạt α.
= Neutron trung hoà về điện, có khối lượng xấp xỉ khối lượng proton.
? [TH] Hai hạt nhân $\nuc{3}{1}{H}$ và $\nuc{3}{2}{He}$ có cùng
+ số nucleon.
- số proton.
- số neutron.
- điện tích.
= Cả hai có $A = 3$. Số neutron lần lượt là 2 và 1.
? [VD] Bán kính hạt nhân tính gần đúng theo công thức $R = 1,2.10^{-15}A^{1/3}$ (m). Bán kính của hạt nhân $\nuc{27}{13}{Al}$ xấp xỉ
+ $3,6.10^{-15}$ m.
- $3,2.10^{-14}$ m.
- $2,8.10^{-15}$ m.
- $6,2.10^{-15}$ m.
= $27^{1/3} = 3$ nên $R = 3,6.10^{-15}$ m.
? [TH] Nguyên tử trung hoà có hạt nhân $\nuc{23}{11}{Na}$ có bao nhiêu electron?
+ 11
- 12
- 23
- 34
= Nguyên tử trung hoà có số electron bằng số proton.
? [TH] Trong thí nghiệm tán xạ hạt α trên lá vàng, có rất ít hạt α bị bật ngược trở lại. Kết quả này cho thấy hạt nhân
+ mang điện dương, rất nhỏ và chứa gần như toàn bộ khối lượng nguyên tử.
- mang điện âm và chiếm phần lớn thể tích nguyên tử.
- mang điện dương và chiếm phần lớn thể tích nguyên tử.
- trung hoà về điện và có khối lượng rất nhỏ.
= Hạt α mang điện dương chỉ bị bật lại khi đi rất gần một vật nhỏ, nặng và tích điện dương.
? [NB] Một đơn vị khối lượng nguyên tử (1 u) bằng
+ $\dfrac{1}{12}$ khối lượng nguyên tử $\nuc{12}{6}{C}$.
- $\dfrac{1}{16}$ khối lượng nguyên tử $\nuc{16}{8}{O}$.
- khối lượng của một proton.
- khối lượng của một nguyên tử $\nuc{1}{1}{H}$.
= $1\ u \approx 1,66.10^{-27}$ kg, gần bằng nhưng không đúng bằng khối lượng một nucleon.
? [VD] Lấy $N_A = 6,02.10^{23}$ mol⁻¹. Số neutron có trong 1 mol $\nuc{14}{6}{C}$ là
+ $4,82.10^{24}$.
- $3,61.10^{24}$.
- $8,43.10^{24}$.
- $6,02.10^{23}$.
= Mỗi hạt nhân có 8 neutron nên có $8.6,02.10^{23} \approx 4,82.10^{24}$ neutron.
! Xét hạt nhân $\nuc{27}{13}{Al}$. Lấy $e = 1,6.10^{-19}$ C, $N_A = 6,02.10^{23}$ mol⁻¹, khối lượng mol của nhôm 27 g/mol.
D Hạt nhân này có 14 neutron. | $27 - 13 = 14$.
D Điện tích của hạt nhân là $2,08.10^{-18}$ C. | $13.1,6.10^{-19} = 2,08.10^{-18}$ C.
S Hạt nhân $\nuc{27}{14}{Si}$ là đồng vị của $\nuc{27}{13}{Al}$. | Đồng vị phải cùng số proton; ở đây $Z$ khác nhau.
D Trong 1 g nhôm có khoảng $6,02.10^{23}$ nucleon. | $\dfrac{1}{27}.6,02.10^{23}.27 = 6,02.10^{23}$.
! Trong thí nghiệm tán xạ, chùm hạt α được bắn vào lá vàng rất mỏng đặt trong buồng chân không.
D Đa số hạt α đi thẳng qua lá vàng cho thấy nguyên tử có cấu tạo rỗng. | Hạt nhân chỉ chiếm phần rất nhỏ thể tích nguyên tử.
D Hạt α bị lệch hướng là do lực đẩy tĩnh điện của hạt nhân vàng. | Hạt α và hạt nhân đều mang điện dương.
S Hạt α bị lệch góc lớn là do va chạm với các electron. | Electron nhẹ hơn hạt α hàng nghìn lần nên không thể làm nó lệch mạnh.
D Buồng được hút chân không để hạt α không mất năng lượng do va chạm với phân tử không khí. | Hạt α ion hoá không khí mạnh và chỉ đi được vài xentimét trong không khí.
> Boron trong tự nhiên gồm hai đồng vị có khối lượng nguyên tử coi bằng 10 u và 11 u. Khối lượng nguyên tử trung bình của boron là 10,81 u. Đồng vị nặng chiếm bao nhiêu phần trăm số nguyên tử?
# 81 | %
= $11x + 10(1-x) = 10,81$ nên $x = 0,81$.
> Tổng số hạt proton, neutron và electron trong một nguyên tử trung hoà có hạt nhân $\nuc{40}{20}{Ca}$ là bao nhiêu?
# 60 | hạt
= Hạt nhân có 40 nucleon, trong đó có 20 proton. Nguyên tử trung hoà nên có 20 electron. Tổng số hạt là $40 + 20 = 60$.

=== 22
? [NB] Lực hạt nhân là
+ lực hút rất mạnh giữa các nucleon, chỉ có tác dụng trong phạm vi kích thước hạt nhân.
- lực hút tĩnh điện giữa proton và electron.
- lực hấp dẫn giữa các nucleon.
- lực đẩy giữa các proton trong hạt nhân.
= Lực hạt nhân đủ mạnh để thắng lực đẩy tĩnh điện giữa các proton, nhưng tầm tác dụng chỉ khoảng $10^{-15}$ m.
? [NB] Trong phản ứng hạt nhân, đại lượng nào **không** được bảo toàn?
+ Tổng khối lượng nghỉ của các hạt.
- Tổng số nucleon.
- Tổng điện tích.
- Tổng động lượng.
= Khối lượng nghỉ thay đổi, phần chênh lệch ứng với năng lượng toả ra hoặc thu vào.
? [TH] Hình bên là đồ thị năng lượng liên kết riêng theo số khối. Các hạt nhân bền vững nhất có số khối nằm trong khoảng
@ lienket
+ từ 50 đến 80.
- dưới 10.
- từ 150 đến 200.
- trên 230.
= Năng lượng liên kết riêng lớn nhất, khoảng 8,8 MeV/nucleon, ở vùng $A$ từ 50 đến 80.
? [TH] Cho phản ứng $\nuc{27}{13}{Al} + \nuc{4}{2}{He} \to \nuc{30}{15}{P} + X$. Hạt $X$ là
+ neutron.
- proton.
- electron.
- positron.
= Theo định luật bảo toàn số khối và điện tích, hạt $X$ có $A = 27 + 4 - 30 = 1$ và $Z = 13 + 2 - 15 = 0$. Đó là neutron.
? [VD] Hạt nhân $\nuc{2}{1}{H}$ có khối lượng 2,0136 u. Cho $m_p = 1,0073$ u, $m_n = 1,0087$ u, 1 u = 931,5 MeV/c². Năng lượng liên kết của hạt nhân này xấp xỉ
+ 2,24 MeV.
- 1,12 MeV.
- 4,47 MeV.
- 0,24 MeV.
= $\Delta m = 1,0073 + 1,0087 - 2,0136 = 0,0024$ u; $E = 0,0024.931,5 \approx 2,24$ MeV.
? [VD] Cho phản ứng $\nuc{2}{1}{H} + \nuc{2}{1}{H} \to \nuc{3}{1}{H} + \nuc{1}{1}{H}$. Khối lượng các hạt nhân $\nuc{2}{1}{H}$, $\nuc{3}{1}{H}$, $\nuc{1}{1}{H}$ lần lượt là 2,0136 u; 3,0155 u; 1,0073 u. Lấy 1 u = 931,5 MeV/c². Phản ứng này
+ toả năng lượng 4,1 MeV.
- thu năng lượng 4,1 MeV.
- toả năng lượng 8,2 MeV.
- thu năng lượng 8,2 MeV.
= $(2.2,0136 - 3,0155 - 1,0073).931,5 = 0,0044.931,5 \approx 4,1$ MeV > 0.
? [TH] Phản ứng nhiệt hạch chỉ xảy ra ở nhiệt độ rất cao vì các hạt nhân cần có động năng lớn để
+ thắng lực đẩy tĩnh điện và đến đủ gần nhau.
- thắng lực hấp dẫn giữa chúng.
- vỡ thành các nucleon riêng lẻ.
- giải phóng các electron ở lớp vỏ.
= Lực hạt nhân chỉ có tác dụng ở khoảng cách cỡ $10^{-15}$ m.
? [NB] Năng lượng Mặt Trời phát ra có nguồn gốc từ
+ phản ứng nhiệt hạch tổng hợp hydrogen thành helium.
- phản ứng phân hạch của uranium.
- phản ứng cháy của hydrogen trong oxygen.
- sự phóng xạ α của các hạt nhân nặng.
= Trong lõi Mặt Trời, các hạt nhân hydrogen kết hợp thành helium và toả năng lượng.
? [VD] Lấy $c = 3.10^8$ m/s. Nếu 1 g vật chất chuyển hoàn toàn thành năng lượng thì năng lượng đó tương đương
+ $2,5.10^7$ kWh.
- $9,0.10^{13}$ kWh.
- $2,5.10^4$ kWh.
- $3,6.10^6$ kWh.
= $E = 10^{-3}.9.10^{16} = 9.10^{13}$ J; chia cho $3,6.10^6$ J được $2,5.10^7$ kWh.
! Bắn hạt α vào hạt nhân nitrogen: $\nuc{14}{7}{N} + \nuc{4}{2}{He} \to \nuc{17}{8}{O} + \nuc{1}{1}{H}$. Khối lượng các hạt nhân lần lượt là 13,9992 u; 4,0015 u; 16,9947 u; 1,0073 u. Lấy 1 u = 931,5 MeV/c².
D Tổng số nucleon trước và sau phản ứng đều bằng 18. | $14 + 4 = 17 + 1$.
D Tổng điện tích được bảo toàn. | $7 + 2 = 8 + 1$.
D Phản ứng này thu năng lượng. | Tổng khối lượng trước là 18,0007 u, nhỏ hơn tổng khối lượng sau là 18,0020 u.
S Năng lượng của phản ứng có độ lớn xấp xỉ 12,1 MeV. | $0,0013.931,5 \approx 1,21$ MeV.
! Lò phản ứng có công suất nhiệt 3200 MW, dùng nhiên liệu $\nuc{235}{92}{U}$. Mỗi phân hạch toả trung bình 200 MeV. Lấy 1 MeV = $1,6.10^{-13}$ J, $N_A = 6,02.10^{23}$ mol⁻¹, M = 235 g/mol.
D Mỗi phân hạch toả năng lượng $3,2.10^{-11}$ J. | $200.1,6.10^{-13} = 3,2.10^{-11}$ J.
D Trung bình mỗi giây có $10^{20}$ phân hạch. | $\dfrac{3,2.10^9}{3,2.10^{-11}} = 10^{20}$.
D Khối lượng uranium 235 phân hạch trong một ngày xấp xỉ 3,4 kg. | $\dfrac{10^{20}.86\,400}{6,02.10^{23}}.235 \approx 3370$ g.
S Để toả cùng năng lượng, khối lượng than đá cần đốt cũng chỉ khoảng vài kilôgam. | Phản ứng hoá học toả năng lượng ít hơn hàng triệu lần, cần hàng nghìn tấn than.
> Hạt nhân $\nuc{12}{6}{C}$ có khối lượng 11,9967 u. Cho $m_p = 1,0073$ u, $m_n = 1,0087$ u, 1 u = 931,5 MeV/c². Năng lượng liên kết riêng là bao nhiêu MeV/nucleon (làm tròn đến hai chữ số sau dấu phẩy)?
# 7,71 | MeV/nucleon
= $\Delta m = 6.1,0073 + 6.1,0087 - 11,9967 = 0,0993$ u; $\dfrac{0,0993.931,5}{12} \approx 7,71$ MeV/nucleon.
> Cho phản ứng $\nuc{1}{0}{n} + \nuc{235}{92}{U} \to \nuc{140}{54}{Xe} + \nuc{94}{38}{Sr} + k\,\nuc{1}{0}{n}$. Tìm $k$.
# 2 |
= $1 + 235 = 140 + 94 + k$ nên $k = 2$.
> Mỗi phản ứng $\nuc{2}{1}{H} + \nuc{3}{1}{H} \to \nuc{4}{2}{He} + \nuc{1}{0}{n}$ toả 17,6 MeV. Năng lượng toả ra khi tổng hợp được 1 g helium là $x.10^{11}$ J. Lấy $N_A = 6,02.10^{23}$ mol⁻¹, 1 MeV = $1,6.10^{-13}$ J, M = 4 g/mol. Tìm $x$ (làm tròn đến hai chữ số sau dấu phẩy).
# 4,24 |
= Trong 1 g helium có $\dfrac{N_A}{4}$ hạt nhân, mỗi hạt nhân tạo thành ứng với 17,6 MeV toả ra: $E = \dfrac{6,02.10^{23}}{4}.17,6.1,6.10^{-13} \approx 4,24.10^{11}$ J. Vậy $x \approx 4,24$.

=== 23
? [NB] Hiện tượng phóng xạ là
+ quá trình hạt nhân không bền vững tự phát phân rã và phát ra tia phóng xạ.
- quá trình hạt nhân vỡ ra khi hấp thụ neutron.
- quá trình hai hạt nhân nhẹ kết hợp thành hạt nhân nặng hơn.
- quá trình nguyên tử phát ra ánh sáng khi bị nung nóng.
= Phóng xạ là tự phát và ngẫu nhiên, không cần tác động từ bên ngoài.
? [NB] Hệ thức liên hệ giữa hằng số phóng xạ $\lambda$ và chu kì bán rã $T$ là
+ $\lambda = \dfrac{\ln 2}{T}$
- $\lambda = T\ln 2$
- $\lambda = \dfrac{T}{\ln 2}$
- $\lambda = \dfrac{2}{T}$
= Sau một chu kì bán rã, số hạt nhân còn một nửa: $\dfrac{N_0}{2} = N_0e^{-\lambda T}$. Suy ra $\lambda T = \ln 2$, tức là $\lambda = \dfrac{\ln 2}{T}$.
? [TH] Cho các tia phóng xạ α, β⁻, β⁺, γ bay vào khoảng giữa hai bản kim loại tích điện trái dấu. Tia lệch về phía bản tích điện dương là
+ tia β⁻.
- tia α.
- tia β⁺.
- tia γ.
= Tia β⁻ là electron mang điện âm. Tia α và β⁺ lệch về bản âm, tia γ không bị lệch.
? [TH] Sau hai chu kì bán rã, tỉ số giữa số hạt nhân đã phân rã và số hạt nhân còn lại của một chất phóng xạ là
+ 3.
- 1/3.
- 4.
- 1/4.
= Còn lại 1/4, đã phân rã 3/4 nên tỉ số bằng 3.
? [VD] Mẫu chất có $1,0.10^{20}$ hạt nhân phóng xạ với hằng số phóng xạ $2,0.10^{-10}$ s⁻¹. Độ phóng xạ của mẫu là
+ $2,0.10^{10}$ Bq.
- $5,0.10^{29}$ Bq.
- $2,0.10^{30}$ Bq.
- $5,0.10^{9}$ Bq.
= Độ phóng xạ bằng hằng số phóng xạ nhân với số hạt nhân: $H = \lambda N = 2,0.10^{-10}.1,0.10^{20} = 2,0.10^{10}$ Bq.
? [TH] Hạt nhân $\nuc{60}{27}{Co}$ phóng xạ β⁻ tạo thành hạt nhân
+ $\nuc{60}{28}{Ni}$
- $\nuc{60}{26}{Fe}$
- $\nuc{59}{27}{Co}$
- $\nuc{56}{25}{Mn}$
= Phóng xạ β⁻ làm $Z$ tăng 1 và giữ nguyên $A$.
? [VD] Sau 10 ngày, số hạt nhân của một chất phóng xạ còn bằng 1/4 số hạt ban đầu. Chu kì bán rã của chất đó là
+ 5 ngày.
- 2,5 ngày.
- 10 ngày.
- 20 ngày.
= $\dfrac{1}{4} = 2^{-2}$ nên $10 = 2T$, $T = 5$ ngày.
! Technetium 99m phát tia γ, được dùng trong chẩn đoán hình ảnh. Hình bên là đồ thị độ phóng xạ của một mẫu theo thời gian.
@ ht
D Chu kì bán rã của technetium 99m là 6 giờ. | Độ phóng xạ giảm từ 80 kBq xuống 40 kBq sau 6 giờ.
D Hằng số phóng xạ xấp xỉ $3,2.10^{-5}$ s⁻¹. | $\lambda = \dfrac{0,693}{6.3600} \approx 3,2.10^{-5}$ s⁻¹.
S Sau 24 giờ, độ phóng xạ của mẫu bằng 0. | Sau 4 chu kì, độ phóng xạ còn $\dfrac{80}{16} = 5$ kBq.
D Chu kì bán rã ngắn giúp giảm thời gian bệnh nhân chịu tác dụng của tia phóng xạ. | Lượng chất phóng xạ trong cơ thể giảm nhanh sau khi chụp.
! Một mẫu xương cổ có độ phóng xạ của carbon 14 trong mỗi gam carbon bằng 1/4 so với sinh vật đang sống. Chu kì bán rã của carbon 14 là 5730 năm.
D Sinh vật đã chết cách đây khoảng 2 chu kì bán rã. | $\dfrac{1}{4} = 2^{-2}$.
D Tuổi của mẫu xương khoảng 11 460 năm. | $2.5730 = 11\,460$ năm.
S Phương pháp này dùng được để đo tuổi của đá granite có tuổi hàng tỉ năm. | Đá không có nguồn gốc sinh vật, và sau hàng tỉ năm carbon 14 đã phân rã hết.
D Khi sinh vật còn sống, tỉ lệ carbon 14 trong cơ thể gần như không đổi. | Sinh vật liên tục trao đổi carbon với môi trường.
! Polonium $\nuc{210}{84}{Po}$ phóng xạ α với chu kì bán rã 138 ngày. Ban đầu có 42 mg polonium nguyên chất. Lấy khối lượng hạt nhân theo đơn vị u bằng số khối.
D Hạt nhân con là $\nuc{206}{82}{Pb}$. | $A$ giảm 4, $Z$ giảm 2.
D Sau 276 ngày, khối lượng polonium còn lại là 10,5 mg. | Sau 2 chu kì còn $\dfrac{42}{4} = 10,5$ mg.
S Khối lượng chì tạo thành sau 276 ngày là 31,5 mg. | 31,5 mg là khối lượng polonium đã phân rã; khối lượng chì là $31,5.\dfrac{206}{210} = 30,9$ mg.
D Sau 414 ngày, 87,5% số hạt nhân polonium đã phân rã. | $414 = 3.138$ nên còn lại $\dfrac{1}{8}$.
> Ban đầu có 20 g một chất phóng xạ, sau 36 giờ chỉ còn 2,5 g. Chu kì bán rã của chất này là bao nhiêu giờ?
# 12 | giờ
= $\dfrac{2,5}{20} = 2^{-3}$ nên $36 = 3T$, $T = 12$ giờ.
> Sau thời gian bằng 1,5 chu kì bán rã, bao nhiêu phần trăm số hạt nhân ban đầu đã phân rã (làm tròn đến một chữ số sau dấu phẩy)?
# 64,6 | %
= Phần còn lại là $2^{-1,5} \approx 0,354$ số hạt nhân ban đầu. Phần đã phân rã là $1 - 0,354 = 0,646$, tức là 64,6%.
> Iodine 131 có chu kì bán rã 8 ngày. Độ phóng xạ của 1 μg iodine 131 nguyên chất là $x.10^9$ Bq. Lấy $N_A = 6,02.10^{23}$ mol⁻¹, M = 131 g/mol. Tìm $x$ (làm tròn đến hai chữ số sau dấu phẩy).
# 4,61 |
= $N = \dfrac{10^{-6}}{131}.6,02.10^{23} \approx 4,595.10^{15}$; $H = \dfrac{\ln 2}{8.86\,400}.N \approx 4,61.10^9$ Bq.
> Để đo thể tích máu, người ta tiêm vào máu bệnh nhân dung dịch chứa sodium 24 (chu kì bán rã 15 giờ) có độ phóng xạ $2,4.10^5$ Bq. Sau 15 giờ, 10 cm³ máu có độ phóng xạ 240 Bq. Coi chất phóng xạ phân bố đều trong máu. Thể tích máu của bệnh nhân là bao nhiêu lít?
# 5 | L
= Sau 15 giờ, tổng độ phóng xạ còn $1,2.10^5$ Bq; $V = \dfrac{1,2.10^5}{240}.10 = 5000$ cm³ = 5 L.

=== 24
? [NB] Trong lò phản ứng hạt nhân, chất làm chậm có vai trò
+ giảm tốc độ của neutron để tăng khả năng gây phân hạch.
- hấp thụ toàn bộ neutron để dừng phản ứng.
- phát thêm neutron cho phản ứng dây chuyền.
- chuyển trực tiếp năng lượng hạt nhân thành điện năng.
= Uranium 235 dễ hấp thụ neutron chậm. Nước và than chì là các chất làm chậm thường dùng.
? [NB] Các thanh điều khiển trong lò phản ứng hạt nhân được làm bằng vật liệu
+ hấp thụ mạnh neutron, như boron hoặc cadmium.
- phát ra nhiều neutron, như uranium.
- dẫn điện tốt, như đồng.
- nhẹ và trong suốt, như thuỷ tinh.
= Hạ thanh điều khiển xuống sâu hơn thì số neutron giảm và công suất lò giảm.
? [TH] So với nhà máy nhiệt điện than, một ưu điểm của nhà máy điện hạt nhân khi vận hành là
+ phát thải rất ít khí carbon dioxide.
- không tạo ra chất thải.
- không cần nước làm mát.
- không cần biện pháp an toàn đặc biệt.
= Phân hạch không đốt cháy nhiên liệu nên hầu như không sinh khí carbon dioxide, nhưng vẫn có chất thải phóng xạ.
? [TH] Kĩ thuật chụp PET trong y học sử dụng đồng vị phóng xạ phát ra
+ positron.
- hạt α.
- neutron.
- proton.
= Positron gặp electron trong cơ thể thì huỷ cặp, tạo ra hai photon gamma mà máy ghi nhận được.
? [TH] Xạ trị ung thư bằng tia γ dựa trên tính chất nào của tia phóng xạ?
+ Ion hoá và phá huỷ tế bào.
- Làm phát sáng một số chất.
- Bị lệch trong từ trường.
- Có tốc độ bằng tốc độ ánh sáng.
= Tia γ mang năng lượng lớn làm hỏng tế bào ung thư. Cần chiếu đúng vị trí để hạn chế hại tế bào lành.
? [TH] Đồng vị phóng xạ được dùng làm chất đánh dấu trong y học và nông nghiệp vì
+ có thể theo dõi vị trí của nó nhờ tia phóng xạ mà nó phát ra.
- nó làm đổi màu các mô và lá cây.
- nó nặng hơn đồng vị thường nên lắng xuống đáy.
- nó không tham gia các phản ứng hoá học.
= Đồng vị phóng xạ có tính chất hoá học như đồng vị bền nên đi cùng đường, và được phát hiện nhờ tia nó phát ra.
? [TH] Chất thải của nhà máy điện hạt nhân phải được lưu giữ an toàn trong thời gian rất dài vì
+ một số đồng vị trong đó có chu kì bán rã rất lớn.
- chúng dễ bốc cháy trong không khí.
- độ phóng xạ của chúng tăng dần theo thời gian.
- chúng tiếp tục xảy ra phản ứng nhiệt hạch.
= Độ phóng xạ giảm rất chậm nếu chu kì bán rã dài hàng nghìn năm.
? [VD] Một nhà máy điện hạt nhân phát công suất điện 1200 MW liên tục trong 24 giờ. Điện năng cung cấp là
+ $2,88.10^7$ kWh.
- $1,20.10^6$ kWh.
- $2,88.10^4$ kWh.
- $2,88.10^{10}$ kWh.
= $1,2.10^6$ kW nhân 24 h bằng $2,88.10^7$ kWh.
! Kĩ thuật viên ở khoa y học hạt nhân làm việc thường xuyên với nguồn phát tia γ.
D Giảm thời gian ở gần nguồn giúp giảm liều chiếu nhận được. | Liều nhận được tỉ lệ với thời gian tiếp xúc.
D Đứng sau tấm chắn bằng chì giúp giảm cường độ tia γ. | Chì hấp thụ tia γ tốt nhờ khối lượng riêng lớn.
S Chỉ cần đeo khẩu trang y tế là đủ để chắn tia γ. | Tia γ xuyên qua khẩu trang gần như không giảm.
D Liều kế cá nhân giúp theo dõi lượng bức xạ đã nhận trong quá trình làm việc. | Nhờ đó biết khi nào cần giảm hoặc ngừng tiếp xúc.
! Phân hạch hoàn toàn 1 kg uranium 235 toả năng lượng $8,2.10^{13}$ J. Đốt cháy hoàn toàn 1 kg than đá toả $3,0.10^7$ J.
D Năng lượng từ 1 kg uranium 235 tương đương với khoảng 2700 tấn than đá. | $\dfrac{8,2.10^{13}}{3,0.10^7} \approx 2,7.10^6$ kg.
S Toàn bộ $8,2.10^{13}$ J đó có thể chuyển thành điện năng trong nhà máy. | Hiệu suất của nhà máy chỉ khoảng 30% đến 40%, phần còn lại toả ra môi trường dưới dạng nhiệt.
D Năng lượng này được đưa ra khỏi lò nhờ chất tải nhiệt. | Nước hoặc chất khác mang nhiệt từ lò đến bộ phận sinh hơi.
S Nhiên liệu đã dùng của nhà máy điện hạt nhân có thể xử lí như rác thải thông thường. | Nhiên liệu đã dùng có độ phóng xạ rất cao, phải làm nguội và lưu giữ trong thùng chứa đặc biệt.
> Nhà máy điện hạt nhân có công suất điện 600 MW và hiệu suất 30%. Mỗi phân hạch toả năng lượng $3,2.10^{-11}$ J. Số phân hạch xảy ra trong mỗi giây là $x.10^{19}$. Tìm $x$.
# 6,25 |
= Công suất nhiệt là $\dfrac{600}{0,3} = 2000$ MW; số phân hạch mỗi giây là $\dfrac{2.10^9}{3,2.10^{-11}} = 6,25.10^{19}$.
> Lò phản ứng có công suất nhiệt 2000 MW hoạt động liên tục 30 ngày. Phân hạch 1 kg uranium 235 toả $8,2.10^{13}$ J. Khối lượng uranium 235 đã phân hạch là bao nhiêu kilôgam (làm tròn đến một chữ số sau dấu phẩy)?
# 63,2 | kg
= $m = \dfrac{2.10^9.30.86\,400}{8,2.10^{13}} \approx 63,2$ kg.
`);
