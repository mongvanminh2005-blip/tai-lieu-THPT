/* Ngân hàng câu hỏi Vật lý 10, tệp 4: chương VI. Chuyển động tròn và chương VII. Biến dạng của vật rắn. Áp suất chất lỏng.
   Cú pháp giống bank1.js. Câu hỏi bổ sung về sau hãy thêm ở CUỐI tệp này. */
themCauHoi(String.raw`
=== 31
? [NB] Chuyển động tròn đều là chuyển động có quỹ đạo tròn và
+ tốc độ không đổi.
- vận tốc không đổi.
- gia tốc bằng 0.
- tốc độ tăng đều.
= Trong chuyển động tròn đều, tốc độ không đổi nhưng hướng của vận tốc thay đổi liên tục.
? [NB] Đơn vị của tốc độ góc là
+ rad/s.
- m/s.
- vòng.
- rad/s².
= $\omega = \dfrac{\Delta\theta}{\Delta t}$, đơn vị rad/s.
? [NB] Hệ thức liên hệ giữa tốc độ $v$, tốc độ góc $\omega$ và bán kính quỹ đạo $r$ là
+ $v = \omega r$.
- $v = \dfrac{\omega}{r}$.
- $v = \omega r^2$.
- $v = \dfrac{r}{\omega}$.
= Tốc độ của vật chuyển động tròn đều: $v = \omega r$.
? [NB] Vectơ vận tốc của vật chuyển động tròn đều có phương
+ tiếp tuyến với quỹ đạo tại điểm đang xét.
- hướng vào tâm quỹ đạo.
- hướng ra xa tâm quỹ đạo.
- trùng với bán kính quỹ đạo.
= Vận tốc luôn tiếp tuyến với đường tròn quỹ đạo.
? [TH] Chu kì $T$ và tốc độ góc $\omega$ của chuyển động tròn đều liên hệ với nhau theo công thức
+ $T = \dfrac{2\pi}{\omega}$.
- $T = 2\pi\omega$.
- $T = \dfrac{\omega}{2\pi}$.
- $T = \dfrac{\pi}{\omega}$.
= Một vòng ứng với góc $2\pi$ rad nên $T = \dfrac{2\pi}{\omega}$.
? [TH] Góc 90° bằng
+ $\dfrac{\pi}{2}$ rad.
- $\pi$ rad.
- $\dfrac{\pi}{4}$ rad.
- $2\pi$ rad.
= $180^\circ = \pi$ rad nên $90^\circ = \dfrac{\pi}{2}$ rad.
? [TH] Hai điểm A và B trên cùng một đĩa tròn đang quay đều quanh trục; A ở vành đĩa, B ở trung điểm bán kính. Kết luận nào đúng?
+ $\omega_A = \omega_B$ và $v_A = 2v_B$.
- $\omega_A = 2\omega_B$ và $v_A = v_B$.
- $\omega_A = \omega_B$ và $v_A = v_B$.
- $\omega_A = \dfrac{1}{2}\omega_B$ và $v_A = 2v_B$.
= Cùng quay theo đĩa nên tốc độ góc bằng nhau; $v = \omega r$ tỉ lệ với $r$.
? [VD] Một bánh xe quay đều 120 vòng trong 1 phút. Tốc độ góc của bánh xe là
+ $4\pi$ rad/s.
- $2\pi$ rad/s.
- $120\pi$ rad/s.
- $240\pi$ rad/s.
= $f = 2$ vòng/s; $\omega = 2\pi f = 4\pi$ rad/s.
? [VD] Kim phút của một đồng hồ dài 10 cm. Tốc độ của đầu kim phút xấp xỉ
+ $1,75.10^{-4}$ m/s.
- $1,05.10^{-2}$ m/s.
- $1,45.10^{-5}$ m/s.
- $1,67.10^{-3}$ m/s.
= $\omega = \dfrac{2\pi}{3600} \approx 1,745.10^{-3}$ rad/s; $v = \omega r = 0,1.1,745.10^{-3} \approx 1,75.10^{-4}$ m/s.
? [VD] Một vật chuyển động tròn đều trên quỹ đạo bán kính 0,5 m với tốc độ 2 m/s. Chu kì của chuyển động là
+ $\dfrac{\pi}{2}$ s.
- $\pi$ s.
- 4 s.
- 0,25 s.
= $\omega = \dfrac{v}{r} = 4$ rad/s; $T = \dfrac{2\pi}{4} = \dfrac{\pi}{2}$ s.
! Một đĩa tròn bán kính 6 cm quay đều với tốc độ 300 vòng/phút.
D Tần số quay của đĩa là 5 vòng/s. | $\dfrac{300}{60} = 5$ vòng/s.
D Tốc độ góc của đĩa là $10\pi$ rad/s. | $\omega = 2\pi f = 10\pi$ rad/s.
S Chu kì quay của đĩa là 5 s. | $T = \dfrac{1}{f} = 0,2$ s.
D Tốc độ của một điểm ở mép đĩa xấp xỉ 1,88 m/s. | $v = \omega r = 10\pi \cdot 0,06 \approx 1,88$ m/s.
! Một người đi xe đạp với tốc độ không đổi 18 km/h trên một đường tròn bán kính 50 m.
D Tốc độ của xe là 5 m/s. | 18 km/h = 5 m/s.
S Vận tốc của xe không đổi. | Hướng của vận tốc luôn thay đổi.
D Tốc độ góc của xe là 0,1 rad/s. | $\omega = \dfrac{5}{50} = 0,1$ rad/s.
S Thời gian xe đi hết một vòng là 31,4 phút. | $T = \dfrac{2\pi}{0,1} \approx 62,8$ s.
> Một bánh xe bán kính 30 cm quay đều với tốc độ góc 10 rad/s. Tốc độ của một điểm trên vành bánh xe là bao nhiêu m/s?
# 3 | m/s
= Đổi 30 cm = 0,3 m. Tốc độ liên hệ với tốc độ góc qua công thức $v = \omega r = 10.0,3 = 3$ m/s.
> Một vật chuyển động tròn đều với chu kì 0,5 s. Tần số của chuyển động là bao nhiêu vòng/s?
# 2 | vòng/s
= $f = \dfrac{1}{T} = 2$ vòng/s.
> Đầu một cánh quạt dài 40 cm quay đều với tốc độ 600 vòng/phút. Tốc độ của đầu cánh quạt là bao nhiêu m/s (làm tròn đến một chữ số sau dấu phẩy)?
# 25,1 | m/s
= $\omega = 2\pi \cdot 10 = 20\pi$ rad/s; $v = 20\pi \cdot 0,4 = 8\pi \approx 25,1$ m/s.
> Một chất điểm chuyển động tròn đều, trong 2 s đi được cung tròn ứng với góc ở tâm 3 rad. Tốc độ góc của chất điểm là bao nhiêu rad/s?
# 1,5 | rad/s
= $\omega = \dfrac{\Delta\theta}{\Delta t} = \dfrac{3}{2} = 1,5$ rad/s.

=== 32
? [NB] Gia tốc hướng tâm của vật chuyển động tròn đều có độ lớn
+ $a_{ht} = \dfrac{v^2}{r}$.
- $a_{ht} = \dfrac{v}{r}$.
- $a_{ht} = vr$.
- $a_{ht} = \dfrac{r}{v^2}$.
= Gia tốc hướng tâm là $a_{ht} = \dfrac{v^2}{r}$. Thay $v = \omega r$ thì có thêm cách viết $a_{ht} = \omega^2r$.
? [NB] Gia tốc hướng tâm của vật chuyển động tròn đều
+ luôn hướng vào tâm quỹ đạo.
- tiếp tuyến với quỹ đạo.
- hướng ra xa tâm quỹ đạo.
- cùng hướng với vận tốc.
= Gia tốc hướng tâm vuông góc với vận tốc và hướng vào tâm quỹ đạo.
? [NB] Lực hướng tâm tác dụng lên vật khối lượng $m$ chuyển động tròn đều với tốc độ góc $\omega$ trên quỹ đạo bán kính $r$ có độ lớn
+ $F_{ht} = m\omega^2r$.
- $F_{ht} = m\omega r^2$.
- $F_{ht} = \dfrac{m\omega}{r}$.
- $F_{ht} = m\omega r$.
= Theo định luật 2 Newton, $F_{ht} = ma_{ht}$, mà $a_{ht} = \omega^2r$ nên $F_{ht} = m\omega^2r$.
? [TH] Khi ô tô chạy qua khúc cua tròn trên mặt đường nằm ngang, lực đóng vai trò lực hướng tâm là
+ lực ma sát nghỉ giữa lốp xe và mặt đường.
- trọng lực của ô tô.
- phản lực của mặt đường.
- lực kéo của động cơ.
= Lực ma sát nghỉ hướng vào tâm khúc cua giữ cho xe chuyển động tròn.
? [TH] Mặt Trăng chuyển động gần tròn đều quanh Trái Đất. Lực đóng vai trò lực hướng tâm là
+ lực hấp dẫn giữa Trái Đất và Mặt Trăng.
- lực ma sát.
- lực đàn hồi.
- lực đẩy Archimedes.
= Lực hấp dẫn của Trái Đất tác dụng lên Mặt Trăng hướng vào tâm Trái Đất, đóng vai trò lực hướng tâm.
? [TH] Nếu tăng tốc độ của vật chuyển động tròn đều lên gấp đôi và giữ nguyên bán kính thì lực hướng tâm
+ tăng 4 lần.
- tăng 2 lần.
- không đổi.
- giảm 2 lần.
= $F_{ht} = \dfrac{mv^2}{r}$ tỉ lệ với $v^2$.
? [TH] Để xe chạy qua khúc cua an toàn hơn, mặt đường ở khúc cua thường được làm
+ nghiêng về phía tâm khúc cua.
- nghiêng ra phía ngoài khúc cua.
- nằm ngang và thật nhẵn.
- lồi lên ở giữa.
= Mặt đường nghiêng vào trong làm hợp lực của trọng lực và phản lực có thành phần hướng vào tâm, góp phần tạo lực hướng tâm.
? [VD] Một vật chuyển động tròn đều với tốc độ 4 m/s trên quỹ đạo bán kính 2 m. Gia tốc hướng tâm của vật là
+ 8 m/s².
- 2 m/s².
- 16 m/s².
- 32 m/s².
= Gia tốc hướng tâm tính theo tốc độ và bán kính: $a_{ht} = \dfrac{v^2}{r} = \dfrac{4^2}{2} = 8$ m/s².
? [VD] Một vật khối lượng 200 g buộc vào sợi dây dài 0,5 m, quay đều trong mặt phẳng nằm ngang với tốc độ góc 4 rad/s. Lực hướng tâm tác dụng lên vật là
+ 1,6 N.
- 0,4 N.
- 3,2 N.
- 0,8 N.
= Đổi 200 g = 0,2 kg, bán kính quỹ đạo bằng chiều dài dây. Lực hướng tâm là $F_{ht} = m\omega^2r = 0,2.4^2.0,5 = 1,6$ N.
? [VD] Một ô tô khối lượng 1 tấn chạy qua khúc cua tròn bán kính 50 m trên đường nằm ngang với tốc độ 36 km/h. Lực ma sát nghỉ đóng vai trò lực hướng tâm có độ lớn
+ 2000 N.
- 720 N.
- 25 920 N.
- 200 N.
= 36 km/h = 10 m/s; $F = \dfrac{1000.10^2}{50} = 2000$ N.
! Một ô tô khối lượng 1,5 tấn chuyển động đều qua đoạn cầu vồng lên (coi là cung tròn) bán kính 50 m với tốc độ 10 m/s. Lấy $g = 10$ m/s².
D Tại điểm cao nhất, gia tốc hướng tâm của xe là 2 m/s². | $a = \dfrac{10^2}{50} = 2$ m/s².
D Tại điểm cao nhất, gia tốc hướng tâm có hướng thẳng đứng xuống dưới. | Gia tốc hướng về tâm cung tròn, nằm bên dưới xe.
S Tại điểm cao nhất, áp lực của xe lên cầu bằng trọng lượng của xe. | $N = m(g - a) = 1500.8 = 12\,000$ N, nhỏ hơn trọng lượng 15 000 N.
S Nếu xe chạy nhanh hơn thì áp lực lên cầu tại điểm cao nhất tăng lên. | $N = m\left(g - \dfrac{v^2}{r}\right)$ giảm khi $v$ tăng.
! Một vật nhỏ khối lượng 100 g đặt trên một bàn xoay nằm ngang, cách trục quay 20 cm. Bàn quay đều với tốc độ 30 vòng/phút và vật không trượt. Lấy $\pi^2 \approx 10$.
D Tốc độ góc của bàn là $\pi$ rad/s. | $\omega = 2\pi \cdot \dfrac{30}{60} = \pi$ rad/s.
D Lực ma sát nghỉ đóng vai trò lực hướng tâm. | Lực ma sát nghỉ hướng vào trục quay giữ vật không trượt.
S Lực hướng tâm tác dụng lên vật là 2 N. | $F = m\omega^2r = 0,1.10.0,2 = 0,2$ N.
D Nếu đặt vật xa trục quay hơn thì lực ma sát nghỉ cần thiết lớn hơn. | $F_{ht} = m\omega^2r$ tăng theo $r$.
> Một vật chuyển động tròn đều trên quỹ đạo bán kính 0,4 m với tốc độ góc 5 rad/s. Gia tốc hướng tâm của vật là bao nhiêu m/s²?
# 10 | m/s²
= Gia tốc hướng tâm tính theo tốc độ góc và bán kính: $a_{ht} = \omega^2r = 5^2.0,4 = 10$ m/s².
> Một vật khối lượng 0,5 kg chuyển động tròn đều trên quỹ đạo bán kính 1 m với tốc độ 3 m/s. Lực hướng tâm tác dụng lên vật là bao nhiêu N?
# 4,5 | N
= Lực hướng tâm tính theo tốc độ và bán kính: $F_{ht} = \dfrac{mv^2}{r} = \dfrac{0,5.3^2}{1} = 4,5$ N.
> Một ô tô chạy qua khúc cua tròn bán kính 100 m trên mặt đường nằm ngang. Hệ số ma sát nghỉ cực đại giữa lốp và mặt đường là 0,4, lấy $g = 10$ m/s². Tốc độ lớn nhất để xe không bị trượt khi qua khúc cua là bao nhiêu m/s?
# 20 | m/s
= $\dfrac{mv^2}{r} \le \mu mg$ nên $v_{max} = \sqrt{\mu gr} = \sqrt{0,4.10.100} = 20$ m/s.
`);

/* ================= CHƯƠNG VII. BIẾN DẠNG CỦA VẬT RẮN. ÁP SUẤT CHẤT LỎNG ================= */
themCauHoi(String.raw`
=== 33
? [NB] Biến dạng đàn hồi là biến dạng mà
+ vật lấy lại được hình dạng và kích thước ban đầu khi thôi chịu lực.
- vật không lấy lại được hình dạng ban đầu khi thôi chịu lực.
- vật bị gãy vỡ.
- vật bị nóng chảy.
= Khi thôi tác dụng lực, vật biến dạng đàn hồi trở lại hình dạng và kích thước ban đầu.
? [NB] Theo định luật Hooke, trong giới hạn đàn hồi, độ lớn lực đàn hồi của lò xo
+ tỉ lệ thuận với độ biến dạng của lò xo.
- tỉ lệ nghịch với độ biến dạng của lò xo.
- tỉ lệ với bình phương độ biến dạng.
- không phụ thuộc vào độ biến dạng.
= Định luật Hooke viết là $F_{\text{đh}} = k|\Delta l|$, tức là lực đàn hồi tỉ lệ thuận với độ biến dạng.
? [NB] Đơn vị của độ cứng lò xo là
+ N/m.
- N.m.
- N.
- m/N.
= $k = \dfrac{F}{|\Delta l|}$ nên đơn vị là N/m.
? [NB] Khi bị nén, lò xo tác dụng lực đàn hồi có chiều
+ chống lại sự nén, hướng ra phía hai đầu lò xo.
- cùng chiều với lực nén.
- hướng vào phần giữa lò xo.
- vuông góc với trục lò xo.
= Lực đàn hồi luôn chống lại nguyên nhân gây ra biến dạng.
? [TH] Trong điều kiện thông thường, vật nào sau đây có tính đàn hồi tốt nhất?
+ Lò xo bằng thép.
- Cục đất sét.
- Miếng bột mì đã nhào.
- Cục sáp nến.
= Thép có tính đàn hồi; đất sét, bột mì, sáp chủ yếu biến dạng dẻo, không lấy lại hình dạng ban đầu.
? [TH] Hai lò xo có độ cứng $k_1 = 2k_2$ cùng chịu một lực kéo $F$. Tỉ số độ dãn $\dfrac{\Delta l_1}{\Delta l_2}$ là
+ $\dfrac{1}{2}$.
- 2.
- 1.
- 4.
= $\Delta l = \dfrac{F}{k}$ nên $\dfrac{\Delta l_1}{\Delta l_2} = \dfrac{k_2}{k_1} = \dfrac{1}{2}$.
? [TH] Đồ thị biểu diễn độ lớn lực đàn hồi theo độ dãn của một lò xo được cho như hình. Độ cứng của lò xo là
@ lohc
+ 50 N/m.
- 0,5 N/m.
- 2 N/m.
- 200 N/m.
= Khi dãn 4 cm = 0,04 m lực là 2 N: $k = \dfrac{2}{0,04} = 50$ N/m.
? [TH] Treo vật vào đầu dưới một lò xo thẳng đứng. Khi vật nằm cân bằng thì
+ lực đàn hồi của lò xo cân bằng với trọng lực của vật.
- lực đàn hồi lớn hơn trọng lực.
- lực đàn hồi bằng 0.
- lực đàn hồi cùng chiều với trọng lực.
= Vật cân bằng nên $k\Delta l = mg$.
? [VD] Một lò xo có độ cứng 100 N/m bị kéo dãn 5 cm. Lực đàn hồi của lò xo có độ lớn
+ 5 N.
- 500 N.
- 20 N.
- 0,05 N.
= Đổi 5 cm = 0,05 m. Theo định luật Hooke, $F = k\Delta l = 100.0,05 = 5$ N.
? [VD] Treo vật khối lượng 500 g vào một lò xo thì lò xo dãn 2 cm. Lấy $g = 10$ m/s². Độ cứng của lò xo là
+ 250 N/m.
- 25 N/m.
- 2,5 N/m.
- 100 N/m.
= Khi vật đứng yên, lực đàn hồi cân bằng với trọng lực: $k\Delta l = mg$. Suy ra $k = \dfrac{mg}{\Delta l} = \dfrac{0,5.10}{0,02} = 250$ N/m.
? [VD] Một lò xo có chiều dài tự nhiên 20 cm, độ cứng 40 N/m, treo thẳng đứng. Treo vật có trọng lượng 2 N vào lò xo. Chiều dài của lò xo khi vật cân bằng là
+ 25 cm.
- 22 cm.
- 20 cm.
- 15 cm.
= $\Delta l = \dfrac{2}{40} = 0,05$ m = 5 cm; $l = 20 + 5 = 25$ cm.
! Một lò xo có chiều dài tự nhiên 30 cm, treo thẳng đứng. Khi treo vật khối lượng 100 g, lò xo dài 32 cm. Lấy $g = 10$ m/s², lò xo luôn trong giới hạn đàn hồi.
D Độ dãn của lò xo khi treo vật 100 g là 2 cm. | $32 - 30 = 2$ cm.
D Độ cứng của lò xo là 50 N/m. | $k = \dfrac{0,1.10}{0,02} = 50$ N/m.
S Khi treo vật 300 g thì lò xo dài 38 cm. | $\Delta l = \dfrac{3}{50} = 0,06$ m nên lò xo dài 36 cm.
S Lực đàn hồi của lò xo tác dụng lên vật có chiều hướng xuống. | Lò xo dãn nên lực đàn hồi tác dụng lên vật hướng lên, chống lại sự dãn.
! Đồ thị biểu diễn độ lớn lực đàn hồi $F$ của một lò xo theo độ dãn $\Delta l$ được cho như hình.
@ lohc
D Lực đàn hồi tỉ lệ thuận với độ dãn của lò xo. | Đồ thị là đoạn thẳng đi qua gốc toạ độ.
D Khi lò xo dãn 4 cm, lực đàn hồi có độ lớn 2 N. | Đọc từ đồ thị.
S Độ cứng của lò xo là 0,5 N/m. | Phải đổi cm sang m: $k = \dfrac{2}{0,04} = 50$ N/m.
D Để lò xo dãn 6 cm cần treo vật khối lượng 300 g (lấy $g = 10$ m/s²). | $F = 50.0,06 = 3$ N nên $m = 0,3$ kg.
> Một lò xo có độ cứng 80 N/m. Để lò xo dãn 5 cm thì cần tác dụng lực kéo bao nhiêu N?
# 4 | N
= Đổi 5 cm = 0,05 m. Lực kéo bằng lực đàn hồi của lò xo: $F = k\Delta l = 80.0,05 = 4$ N.
> Một lò xo có chiều dài tự nhiên 25 cm. Khi treo vật nặng 2,4 N thì lò xo dài 28 cm. Độ cứng của lò xo là bao nhiêu N/m?
# 80 | N/m
= $\Delta l = 3$ cm = 0,03 m; $k = \dfrac{2,4}{0,03} = 80$ N/m.
> Một lò xo có độ cứng 100 N/m, chiều dài tự nhiên 40 cm, một đầu cố định. Kéo đầu kia bằng lực 6 N dọc theo trục lò xo. Chiều dài của lò xo khi đó là bao nhiêu cm?
# 46 | cm
= $\Delta l = \dfrac{6}{100} = 0,06$ m = 6 cm; $l = 40 + 6 = 46$ cm.

=== 34
? [NB] Khối lượng riêng của một chất được xác định bằng
+ khối lượng của một đơn vị thể tích chất đó.
- thể tích của một đơn vị khối lượng chất đó.
- trọng lượng của chất đó.
- tích của khối lượng và thể tích.
= Khối lượng riêng là $\rho = \dfrac{m}{V}$, tức là khối lượng của một đơn vị thể tích chất đó.
? [NB] Đơn vị của khối lượng riêng trong hệ SI là
+ kg/m³.
- kg.m³.
- N/m³.
- g.
= $\rho = \dfrac{m}{V}$ nên đơn vị là kg/m³.
? [NB] Áp suất được tính bằng công thức
+ $p = \dfrac{F}{S}$.
- $p = FS$.
- $p = \dfrac{S}{F}$.
- $p = F + S$.
= Áp suất là độ lớn áp lực trên một đơn vị diện tích bị ép.
? [NB] Đơn vị của áp suất trong hệ SI là
+ pascal (Pa).
- newton (N).
- joule (J).
- watt (W).
= 1 Pa = 1 N/m².
? [TH] Áp suất chất lỏng tại một điểm trong lòng chất lỏng đứng yên phụ thuộc vào
+ độ sâu của điểm đó và khối lượng riêng của chất lỏng.
- hình dạng của bình chứa.
- diện tích đáy bình.
- tổng khối lượng chất lỏng trong bình.
= $p = p_a + \rho gh$: phụ thuộc độ sâu $h$ và khối lượng riêng $\rho$, không phụ thuộc hình dạng bình.
? [TH] Hai điểm A và B trong cùng một chất lỏng đứng yên, A ở độ sâu 2 m, B ở độ sâu 5 m. Kết luận nào đúng?
+ Áp suất tại B lớn hơn áp suất tại A.
- Áp suất tại A lớn hơn áp suất tại B.
- Áp suất tại A và B bằng nhau.
- Không so sánh được.
= Càng xuống sâu áp suất chất lỏng càng lớn.
? [TH] Thợ lặn lặn càng sâu thì càng cảm thấy tức ngực vì
+ áp suất nước tăng theo độ sâu.
- nhiệt độ nước tăng theo độ sâu.
- lực đẩy Archimedes giảm theo độ sâu.
- khối lượng riêng của nước giảm theo độ sâu.
= $p = p_a + \rho gh$ tăng khi $h$ tăng.
? [TH] Đồ thị biểu diễn áp suất toàn phần $p$ theo độ sâu $h$ trong một chất lỏng được cho như hình. Áp suất khí quyển ở mặt thoáng là
@ apsuat
+ $1,0.10^5$ Pa.
- $2,0.10^5$ Pa.
- 0.
- $1,0.10^4$ Pa.
= Tại $h = 0$ (mặt thoáng), $p = p_a = 1,0.10^5$ Pa.
? [VD] Một khối kim loại có khối lượng 540 g, thể tích 200 cm³. Khối lượng riêng của kim loại là
+ 2700 kg/m³.
- 2,7 kg/m³.
- 270 kg/m³.
- 1080 kg/m³.
= $\rho = \dfrac{0,54}{2.10^{-4}} = 2700$ kg/m³.
? [VD] Cho khối lượng riêng của nước 1000 kg/m³, $g = 10$ m/s². Áp suất do nước gây ra tại độ sâu 5 m (không kể áp suất khí quyển) là
+ $5.10^4$ Pa.
- $5.10^3$ Pa.
- $5.10^5$ Pa.
- $1,5.10^5$ Pa.
= $p = \rho gh = 1000.10.5 = 5.10^4$ Pa.
? [VD] Một người có trọng lượng 600 N đứng trên mặt sàn, diện tích tiếp xúc của hai bàn chân với sàn là 0,03 m². Áp suất người đó tác dụng lên sàn là
+ $2.10^4$ Pa.
- 18 Pa.
- $2.10^2$ Pa.
- $5.10^{-5}$ Pa.
= $p = \dfrac{600}{0,03} = 2.10^4$ Pa.
! Một bể nước sâu 2,5 m. Cho khối lượng riêng của nước 1000 kg/m³, $g = 10$ m/s², áp suất khí quyển $1,0.10^5$ Pa.
D Áp suất do riêng nước gây ra tại đáy bể là $2,5.10^4$ Pa. | $\rho gh = 1000.10.2,5 = 2,5.10^4$ Pa.
D Áp suất toàn phần tại đáy bể là $1,25.10^5$ Pa. | $p = 10^5 + 2,5.10^4 = 1,25.10^5$ Pa.
S Không kể áp suất khí quyển, áp suất tại điểm cách đáy bể 1 m là $10^4$ Pa. | Điểm đó ở độ sâu 1,5 m: $\rho gh = 1,5.10^4$ Pa.
S Nếu bể có diện tích mặt nước rộng hơn nhưng độ sâu không đổi thì áp suất ở đáy lớn hơn. | Áp suất chất lỏng chỉ phụ thuộc độ sâu và khối lượng riêng.
! Đồ thị biểu diễn áp suất toàn phần $p$ theo độ sâu $h$ trong một chất lỏng được cho như hình. Lấy $g = 10$ m/s².
@ apsuat
D Áp suất tăng tuyến tính theo độ sâu. | $p = p_a + \rho gh$ là hàm bậc nhất của $h$.
D Ở độ sâu 10 m, áp suất bằng hai lần áp suất khí quyển. | Đọc đồ thị: $p = 2,0.10^5$ Pa.
S Khối lượng riêng của chất lỏng là 10 000 kg/m³. | $\rho = \dfrac{\Delta p}{g\Delta h} = \dfrac{10^5}{10.10} = 1000$ kg/m³.
D Ở độ sâu 5 m, áp suất là $1,5.10^5$ Pa. | $p = 10^5 + 1000.10.5 = 1,5.10^5$ Pa.
> Một vật bằng nhôm có thể tích 50 cm³, khối lượng riêng của nhôm là 2700 kg/m³. Khối lượng của vật là bao nhiêu gam?
# 135 | g
= $m = \rho V = 2700.50.10^{-6} = 0,135$ kg = 135 g.
> Áp suất do nước biển gây ra tại độ sâu $h$ là $2,06.10^5$ Pa (không kể áp suất khí quyển). Khối lượng riêng của nước biển là 1030 kg/m³, $g = 10$ m/s². Độ sâu $h$ là bao nhiêu mét?
# 20 | m
= Áp suất do nước gây ra ở độ sâu $h$ là $p = \rho gh$ nên $h = \dfrac{p}{\rho g} = \dfrac{2,06.10^5}{1030.10} = 20$ m.
> Một bình hình trụ chứa nước cao 40 cm. Cho khối lượng riêng của nước 1000 kg/m³, $g = 10$ m/s². Áp suất do nước gây ra tại đáy bình là bao nhiêu Pa?
# 4000 | Pa
= $p = \rho gh = 1000.10.0,4 = 4000$ Pa.
> Một ống chữ U chứa nước (khối lượng riêng 1000 kg/m³). Đổ dầu có khối lượng riêng 800 kg/m³ vào một nhánh cho đến khi cột dầu cao 10 cm. Độ chênh lệch giữa hai mặt thoáng ở hai nhánh là bao nhiêu cm?
# 2 | cm
= So sánh áp suất ở mặt phân cách dầu – nước với điểm cùng mức ở nhánh kia: $800.10 = 1000h_n$ nên $h_n = 8$ cm. Độ chênh lệch $10 - 8 = 2$ cm.
`);
