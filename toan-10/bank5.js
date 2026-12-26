/* Câu hỏi bổ sung học kì 1, chương I đến V. Mã câu nối tiếp các câu cùng bài ở bank1.js, bank2.js.
   Cú pháp xem ở bank.js. Thêm câu mới vào cuối bank6.js, đừng chèn vào giữa. */
themCauHoi(String.raw`
=== 1
? [NB] Câu nào sau đây **không** phải là mệnh đề?
+ Bạn có thích học Toán không?
- Số 2 là số nguyên tố chẵn duy nhất.
- Tổng ba góc của một tam giác bằng $180°$.
- $\sqrt5>3$.
= Câu hỏi không khẳng định điều gì đúng hay sai nên không phải là mệnh đề. Câu “$\sqrt5>3$” là một mệnh đề sai.
? [NB] Cho hai mệnh đề $P$ và $Q$. Mệnh đề $P\Leftrightarrow Q$ đúng khi
+ cả hai mệnh đề $P\Rightarrow Q$ và $Q\Rightarrow P$ đều đúng.
- chỉ có mệnh đề $P\Rightarrow Q$ đúng.
- $P$ đúng và $Q$ sai.
- $P$ sai và $Q$ đúng.
= Mệnh đề $P\Leftrightarrow Q$ đúng khi $P$, $Q$ cùng đúng hoặc cùng sai, tức là cả hai chiều kéo theo đều đúng.
? [NB] Mệnh đề “$\exists n\in\N,\ n^2=n$” được phát biểu thành lời là
+ Có ít nhất một số tự nhiên bằng bình phương của chính nó.
- Mọi số tự nhiên đều bằng bình phương của chính nó.
- Có đúng một số tự nhiên bằng bình phương của chính nó.
- Không có số tự nhiên nào bằng bình phương của chính nó.
= Kí hiệu $\exists$ đọc là “có ít nhất một” hoặc “tồn tại”.
? [TH] Mệnh đề nào sau đây có mệnh đề đảo là mệnh đề đúng?
+ Nếu $AB^2+AC^2=BC^2$ thì tam giác $ABC$ vuông tại $A$.
- Nếu hai tam giác bằng nhau thì chúng có diện tích bằng nhau.
- Nếu số tự nhiên $n$ chia hết cho 10 thì $n$ chia hết cho 5.
- Nếu $a=b$ thì $a^2=b^2$.
= Mệnh đề “Nếu tam giác $ABC$ vuông tại $A$ thì $AB^2+AC^2=BC^2$” là định lí Pythagore. Các mệnh đề đảo khác đều sai: hai tam giác cùng diện tích chưa chắc bằng nhau, 15 chia hết cho 5 nhưng không chia hết cho 10, $(-2)^2=2^2$ nhưng $-2\ne 2$.
? [TH] Điều kiện cần và đủ để số tự nhiên $n$ chia hết cho 15 là
+ $n$ chia hết cho cả 3 và 5.
- $n$ chia hết cho 3 hoặc cho 5.
- $n$ có chữ số tận cùng là 5.
- tổng các chữ số của $n$ chia hết cho 15.
= Vì 3 và 5 nguyên tố cùng nhau nên $n$ chia hết cho 15 khi và chỉ khi $n$ chia hết cho cả 3 và 5. Chẳng hạn 30 chia hết cho 15 nhưng không có chữ số tận cùng là 5.
? [VD] Có bao nhiêu số nguyên $m\in[-5;5]$ để mệnh đề “$\forall x\in\R,\ x^2-2mx+4>0$” đúng?
+ 3
- 5
- 4
- 8
= Phương trình $x^2-2mx+4=0$ phải vô nghiệm: $\Delta'=m^2-4<0$, tức là $-2<m<2$. Các số nguyên là $-1$, 0, 1.
! Cho hai mệnh đề $P$: “$\sqrt9=3$” và $Q$: “12 là số nguyên tố”.
S Mệnh đề $P\Rightarrow Q$ đúng. | $P$ đúng mà $Q$ sai nên $P\Rightarrow Q$ sai.
D Mệnh đề $\overline Q$ là “12 không phải là số nguyên tố”. | Thêm “không phải” vào trước vị ngữ.
D Mệnh đề $Q\Rightarrow P$ đúng. | $Q$ sai nên $Q\Rightarrow P$ luôn đúng.
S Mệnh đề $P\Leftrightarrow Q$ đúng. | $P$ đúng còn $Q$ sai, không cùng đúng hoặc cùng sai.
! Cho mệnh đề chứa biến $P(x)$: “$x^2\le 2x$” với $x$ là số thực.
D Mệnh đề $P(1)$ đúng. | $1\le 2$.
S Mệnh đề “$\forall x\in\R,\ x^2\le 2x$” đúng. | Với $x=3$ thì $9\le 6$ là sai.
S Phủ định của “$\exists x\in\R,\ x^2\le 2x$” là “$\forall x\in\R,\ x^2\ge 2x$”. | Phủ định của $\le$ là $>$: “$\forall x\in\R,\ x^2>2x$”.
D Có đúng ba số nguyên $x$ để $P(x)$ đúng. | $x(x-2)\le 0$ khi $0\le x\le 2$, các số nguyên là 0, 1, 2.
! Cho tứ giác $ABCD$. Xét hai mệnh đề $P$: “$ABCD$ là hình chữ nhật” và $Q$: “$ABCD$ có hai đường chéo bằng nhau”.
D $P$ là điều kiện đủ để có $Q$. | Hình chữ nhật nào cũng có hai đường chéo bằng nhau nên $P\Rightarrow Q$ đúng.
D $Q$ là điều kiện cần để có $P$. | Vì $P\Rightarrow Q$ đúng.
S $P\Leftrightarrow Q$ đúng với mọi tứ giác $ABCD$. | Hình thang cân có hai đường chéo bằng nhau nhưng có thể không phải là hình chữ nhật.
D Nếu $ABCD$ là hình bình hành và có $Q$ thì $ABCD$ là hình chữ nhật. | Đây là một dấu hiệu nhận biết hình chữ nhật.
> Có bao nhiêu số tự nhiên $n$ nhỏ hơn 20 để mệnh đề “$n$ là số nguyên tố và $n$ là số lẻ” đúng?
# 7 | số
= Đó là 3, 5, 7, 11, 13, 17, 19.
> Cho mệnh đề chứa biến $P(n)$: “$n$ là ước của 12”. Có bao nhiêu số tự nhiên $n$ để $P(n)$ đúng?
# 6 | số
= Các ước tự nhiên của 12 là 1, 2, 3, 4, 6, 12.
> Tìm số nguyên $m$ nhỏ nhất để mệnh đề “$\exists x\in\R,\ x^2+4x+1\le m$” đúng.
# −3 |
= $x^2+4x+1=(x+2)^2-3\ge -3$, dấu bằng khi $x=-2$. Mệnh đề đúng khi $m\ge -3$.
=== 2
? [NB] Cho $A=\{1;3;5;7\}$ và $B=\{3;4;5;6\}$. Tập hợp $A\setminus B$ là
+ $\{1;7\}$
- $\{3;5\}$
- $\{4;6\}$
- $\{1;4;6;7\}$
= Các phần tử thuộc $A$ mà không thuộc $B$ là 1 và 7.
? [NB] Cách viết nào sau đây diễn đạt đúng câu “$-3$ là số nguyên”?
+ $-3\in\Z$
- $-3\subset\Z$
- $-3\in\N$
- $\{-3\}\in\Z$
= Giữa phần tử và tập hợp dùng kí hiệu $\in$, giữa hai tập hợp mới dùng $\subset$.
? [TH] Cho $A=(-\infty;3)$ và $B=[-1;+\infty)$. Tập hợp $A\setminus B$ là
+ $(-\infty;-1)$
- $(-\infty;-1]$
- $[-1;3)$
- $[3;+\infty)$
= Bỏ khỏi $A$ các số thuộc $B$, tức là các số từ $-1$ trở lên. Số $-1$ thuộc $B$ nên cũng bị bỏ.
? [TH] Cho hai tập hợp khác rỗng $A$, $B$ thoả mãn $A\subset B$. Khẳng định nào sau đây **sai**?
+ $A\setminus B=B$
- $A\cap B=A$
- $A\cup B=B$
- $A\setminus B=\varnothing$
= Mọi phần tử của $A$ đều thuộc $B$ nên $A\cap B=A$, $A\cup B=B$ và $A\setminus B=\varnothing$. Vì $B$ khác rỗng nên $A\setminus B\ne B$.
? [VD] Có bao nhiêu tập hợp $X$ thoả mãn $\{1;2\}\subset X\subset\{1;2;3;4;5\}$?
+ 8
- 6
- 3
- 32
= $X$ gồm 1, 2 và một tập con tuỳ ý của $\{3;4;5\}$. Có $2^3=8$ cách chọn tập con đó.
? [VD] Cho $A=[m-1;m+2]$ và $B=[0;5]$. Tất cả các giá trị của $m$ để $A\cap B=\varnothing$ là
+ $m<-2$ hoặc $m>6$
- $m\le -2$ hoặc $m\ge 6$
- $-2\le m\le 6$
- $m<0$ hoặc $m>5$
= $A\cap B=\varnothing$ khi $A$ nằm hẳn bên trái $B$ ($m+2<0$) hoặc hẳn bên phải $B$ ($m-1>5$).
! Cho $A=\{x\in\R\mid |x|<3\}$ và $B=\{x\in\R\mid x\ge 1\}$.
D $A=(-3;3)$. | $|x|<3$ khi $-3<x<3$.
D $A\cup B=(-3;+\infty)$. | Gộp hai khoảng: từ $-3$ trở đi.
D Tập hợp $A\cap\Z$ có 5 phần tử. | Đó là $-2$, $-1$, 0, 1, 2.
S $A\cap B=(1;3)$. | Số 1 thuộc cả $A$ và $B$ nên $A\cap B=[1;3)$.
! Khảo sát 100 học sinh thì có 60 bạn học tiếng Anh, 45 bạn học tiếng Nhật và 20 bạn học cả hai thứ tiếng.
S Có 45 bạn chỉ học tiếng Nhật. | $45-20=25$ bạn.
D Có 85 bạn học ít nhất một trong hai thứ tiếng. | $60+45-20=85$.
S Có 25 bạn không học thứ tiếng nào trong hai thứ tiếng này. | $100-85=15$ bạn.
D Có 65 bạn học đúng một thứ tiếng. | $(60-20)+(45-20)=65$.
! Cho $A=[m;m+4]$ và $B=(-1;2)$ với $m$ là tham số.
D Với $m=0$ thì $A\cap B=[0;2)$. | $A=[0;4]$, lấy phần chung với $(-1;2)$.
S Với $m=1$ thì $A\cup B=[-1;5]$. | $A=[1;5]$ và $-1\notin B$ nên $A\cup B=(-1;5]$.
D $B\subset A$ khi và chỉ khi $-2\le m\le -1$. | Cần $m\le -1$ và $m+4\ge 2$.
S $A\cap B=\varnothing$ khi và chỉ khi $m<-5$ hoặc $m>2$. | Với $m=2$ thì $A=[2;6]$ cũng không giao với $B$. Điều kiện đúng là $m\le -5$ hoặc $m\ge 2$.
> Tập hợp $\{x\in\Z\mid x^2\le 10\}$ có bao nhiêu phần tử?
# 7 | phần tử
= Các số nguyên có bình phương không quá 10 là $-3$, $-2$, $-1$, 0, 1, 2, 3. Vậy có 7 phần tử.
> Lớp 10B có 40 học sinh, bạn nào cũng đăng kí ít nhất một trong hai môn bóng rổ và bơi. Có 28 bạn đăng kí bóng rổ, 23 bạn đăng kí bơi. Có bao nhiêu bạn đăng kí cả hai môn?
# 11 | bạn
= Cộng số bạn của hai môn thì mỗi bạn đăng kí cả hai môn bị tính hai lần. Số bạn đó là $28+23-40=11$.
> Cho $A=[-2;m]$ và $B=(3;9]$ với $m>-2$. Tìm giá trị lớn nhất của $m$ để $A\cap B=\varnothing$.
# 3 |
= Vì $3\notin B$ nên $A\cap B=\varnothing$ khi $m\le 3$.
> Có bao nhiêu số nguyên $m$ để $[m;m+3]\subset(-4;6)$?
# 6 | số
= Cần $m>-4$ và $m+3<6$, tức là $-4<m<3$. Các số nguyên là $-3$, $-2$, $-1$, 0, 1, 2.
=== 3
? [NB] Bất phương trình nào sau đây **không** phải là bất phương trình bậc nhất hai ẩn?
+ $x^2+y\le 3$
- $2x-y>0$
- $x+3y\ge 1$
- $\dfrac x2-\dfrac y3<1$
= Bất phương trình $x^2+y\le 3$ chứa $x^2$ nên không phải bậc nhất.
? [NB] Điểm nào sau đây nằm trên bờ của miền nghiệm bất phương trình $x-3y>6$?
+ $(3;-1)$
- $(6;1)$
- $(0;2)$
- $(3;1)$
= Bờ là đường thẳng $x-3y=6$, mà $3-3.(-1)=6$.
? [TH] Cặp số $(1;2)$ là nghiệm của bất phương trình nào sau đây?
+ $2x-y\ge 0$
- $x+y<3$
- $x-y>0$
- $3x+y\le 4$
= Thay $x=1$, $y=2$: $2x-y=0$ thoả mãn $\ge 0$. Còn $x+y=3$, $x-y=-1$, $3x+y=5$ đều không thoả mãn.
? [TH] Bất phương trình $3(x-1)+2y\le y+4$ viết gọn lại là
+ $3x+y\le 7$
- $3x+y\le 1$
- $3x+y\le 5$
- $3x+3y\le 7$
= $3x-3+2y\le y+4$, chuyển vế được $3x+y\le 7$.
? [TH] Xe tải chở được tối đa 5 tấn hàng. Mỗi thùng loại A nặng 60 kg, mỗi thùng loại B nặng 80 kg. Xe chở $x$ thùng A và $y$ thùng B. Điều kiện của $x$ và $y$ là
+ $3x+4y\le 250$
- $3x+4y\ge 250$
- $60x+80y\le 5$
- $4x+3y\le 250$
= Đổi 5 tấn = 5000 kg: $60x+80y\le 5000$, chia hai vế cho 20.
? [TH] Trong mặt phẳng toạ độ, miền nghiệm của bất phương trình $x>2$ là nửa mặt phẳng
+ bên phải đường thẳng $x=2$, không kể đường thẳng đó.
- bên phải đường thẳng $x=2$, kể cả đường thẳng đó.
- bên trái đường thẳng $x=2$, không kể đường thẳng đó.
- phía trên đường thẳng $y=2$, không kể đường thẳng đó.
= Các điểm có hoành độ lớn hơn 2 nằm bên phải đường thẳng $x=2$. Dấu $>$ nên không lấy bờ.
? [VD] Có bao nhiêu số nguyên dương $m$ để điểm $M(m;1)$ thuộc miền nghiệm của bất phương trình $2x+3y<12$?
+ 4
- 5
- 3
- 6
= $2m+3<12$ khi $m<4,5$. Các số nguyên dương là 1, 2, 3, 4.
? [VD] Ca sáng được trả 25 nghìn đồng/giờ, ca tối được trả 30 nghìn đồng/giờ. Hà muốn kiếm ít nhất 600 nghìn đồng mỗi tuần và đã làm 12 giờ ca sáng. Số giờ ca tối ít nhất Hà phải làm là
+ 10 giờ
- 12 giờ
- 8 giờ
- 20 giờ
= Gọi $y$ là số giờ ca tối. Cần $25.12+30y\ge 600$, tức là $30y\ge 300$ nên $y\ge 10$. Hà phải làm ít nhất 10 giờ.
! Cho bất phương trình $2x+3y\le 12$.
S Miền nghiệm không chứa gốc toạ độ $O$. | $0\le 12$ đúng nên $O$ thuộc miền nghiệm.
D Cặp số $(3;2)$ là nghiệm của bất phương trình. | $2.3+3.2=12$, thoả mãn dấu $\le$.
S Mọi điểm có hoành độ âm đều thuộc miền nghiệm. | Điểm $(-1;10)$ có $2x+3y=28>12$.
D Bờ của miền nghiệm cắt trục $Ox$ tại điểm có hoành độ 6. | Cho $y=0$ được $x=6$.
! Một rạp phim bán vé người lớn giá 90 nghìn đồng và vé học sinh giá 60 nghìn đồng. Một suất chiếu bán được $x$ vé người lớn, $y$ vé học sinh và có lãi khi tiền vé lớn hơn 9 triệu đồng.
D Suất chiếu có lãi khi $3x+2y>300$. | $90x+60y>9000$, chia hai vế cho 30.
D Nếu chỉ bán được vé người lớn thì phải bán ít nhất 101 vé mới có lãi. | $3x>300$ nên $x>100$.
S Bán 50 vé người lớn và 75 vé học sinh thì có lãi. | $3.50+2.75=300$, không lớn hơn 300.
D Nếu bán được 60 vé người lớn thì phải bán thêm ít nhất 61 vé học sinh mới có lãi. | $180+2y>300$ nên $y>60$.
! Phần không bị gạch (kể cả bờ) ở hình bên là miền nghiệm $D$ của một bất phương trình bậc nhất hai ẩn.
@ mien1
S Điểm $(4;2)$ thuộc $D$. | Bờ là $x+2y=4$. Điểm $(4;2)$ có $x+2y=8>4$, khác phía với $O$.
D Bờ của $D$ có phương trình $x+2y=4$. | Đường thẳng đi qua $(4;0)$ và $(0;2)$.
D Điểm $(2;1)$ nằm trên bờ của $D$. | $2+2.1=4$.
S $D$ là miền nghiệm của bất phương trình $x+2y\ge 4$. | $O$ thuộc $D$ nhưng $0\ge 4$ là sai.
> Tìm số nguyên $m$ lớn nhất để cặp số $(m;-2)$ là nghiệm của bất phương trình $3x-y<15$.
# 4 |
= Thay $x=m$, $y=-2$: $3m+2<15$ nên $m<\dfrac{13}{3}\approx 4,3$. Số nguyên lớn nhất là $m=4$.
> Có bao nhiêu cặp số tự nhiên $(x;y)$ là nghiệm của bất phương trình $3x+2y\le 6$?
# 7 | cặp
= Xét từng giá trị của $x$: $x=0$ thì $y\le 3$, có 4 cặp; $x=1$ thì $y\le 1$, có 2 cặp; $x=2$ thì $y=0$, có 1 cặp. Tổng cộng 7 cặp.
> Một thang máy chở được tối đa 700 kg. Trong thang đã có 6 người lớn. Coi mỗi người lớn nặng 65 kg, mỗi trẻ em nặng 30 kg. Thang máy còn chở thêm được nhiều nhất bao nhiêu trẻ em?
# 10 | trẻ em
= $6.65+30y\le 700$ nên $y\le\dfrac{31}{3}\approx 10,3$.
> Bờ của miền nghiệm bất phương trình $x-2y\ge 6$ cắt trục $Oy$ tại điểm có tung độ bằng bao nhiêu?
# −3 |
= Cho $x=0$ trong phương trình $x-2y=6$ được $y=-3$.
=== 4
? [NB] Điểm nào sau đây **không** thuộc miền nghiệm của hệ $\begin{cases}x\ge 0\\ y\ge 0\\ x+y\le 3\end{cases}$?
+ $(2;2)$
- $(1;1)$
- $(0;3)$
- $(3;0)$
= $2+2=4>3$ nên $(2;2)$ không thoả mãn bất phương trình thứ ba.
? [NB] Miền nghiệm của hệ $\begin{cases}x\ge 0\\ y\ge 0\end{cases}$ là
+ góc phần tư thứ I, kể cả hai tia $Ox$, $Oy$.
- góc phần tư thứ III, kể cả hai tia biên.
- nửa mặt phẳng bên phải trục $Oy$.
- nửa mặt phẳng phía trên trục $Ox$.
= Phần chung của nửa mặt phẳng $x\ge 0$ và nửa mặt phẳng $y\ge 0$ là góc phần tư thứ I.
? [TH] Miền nghiệm của hệ $\begin{cases}x\ge 0\\ y\ge 0\\ x\le 3\\ x+y\le 4\end{cases}$ là một miền
+ tứ giác.
- tam giác.
- ngũ giác.
- không bị giới hạn.
= Bốn đỉnh là $(0;0)$, $(3;0)$, $(3;1)$, $(0;4)$.
? [TH] Miền nghiệm của một hệ bất phương trình là miền tam giác $ABC$ (kể cả biên) với $A(1;1)$, $B(4;2)$, $C(2;5)$. Giá trị lớn nhất của $F=x+y$ trên miền này là
+ 7
- 6
- 9
- 2
= Tính $F$ tại ba đỉnh: $F(1;1)=2$, $F(4;2)=6$, $F(2;5)=7$.
? [TH] Một cửa hàng nhập $x$ chiếc áo và $y$ chiếc quần. Số áo ít nhất gấp đôi số quần, tổng số áo và quần không quá 90 chiếc. Hệ điều kiện của $x$ và $y$ là
+ $\begin{cases}x\ge 2y\\ x+y\le 90\\ x\ge 0\\ y\ge 0\end{cases}$
- $\begin{cases}y\ge 2x\\ x+y\le 90\\ x\ge 0\\ y\ge 0\end{cases}$
- $\begin{cases}x\le 2y\\ x+y\le 90\\ x\ge 0\\ y\ge 0\end{cases}$
- $\begin{cases}x\ge 2y\\ x+y\ge 90\\ x\ge 0\\ y\ge 0\end{cases}$
= “Ít nhất gấp đôi” là $x\ge 2y$, “không quá 90” là $x+y\le 90$.
? [VD] Giá trị nhỏ nhất của $F=2x+3y$ với $(x;y)$ thoả mãn $\begin{cases}x+y\ge 4\\ x\le 3\\ y\le 4\end{cases}$ là
+ 9
- 12
- 8
- 18
= Miền nghiệm là tam giác có các đỉnh $(3;1)$, $(3;4)$, $(0;4)$. Giá trị của $F$ lần lượt là 9; 18; 12.
? [VD] Cần thuê xe chở ít nhất 180 người và 10 tấn hàng. Mỗi xe loại A chở được 30 người và 1 tấn hàng, giá thuê 5 triệu đồng. Mỗi xe loại B chở được 20 người và 2 tấn hàng, giá thuê 4 triệu đồng. Số tiền thuê xe ít nhất là
+ 32 triệu đồng.
- 30 triệu đồng.
- 36 triệu đồng.
- 50 triệu đồng.
= Thuê $x$ xe A, $y$ xe B: $3x+2y\ge 18$, $x+2y\ge 10$, $x\ge 0$, $y\ge 0$. Tại các đỉnh $(0;9)$, $(4;3)$, $(10;0)$ tiền thuê là 36; 32; 50 triệu đồng.
! Cho hệ bất phương trình $\begin{cases}x-y\le 2\\ x+y\ge 2\end{cases}$ có miền nghiệm $D$.
S Gốc toạ độ $O$ thuộc $D$. | $0+0\ge 2$ là sai.
D Điểm $(2;0)$ thuộc $D$. | $2-0\le 2$ và $2+0\ge 2$ đều đúng.
S $D$ là một miền đa giác. | $D$ chứa các điểm $(2;b)$ với $b$ lớn tuỳ ý nên không bị giới hạn.
D Mọi điểm $(2;b)$ với $b\ge 0$ đều thuộc $D$. | $2-b\le 2$ và $2+b\ge 2$ đều đúng khi $b\ge 0$.
! Linh dành tối đa 6 giờ để làm $x$ chiếc vòng tay và $y$ chiếc móc khoá. Mỗi vòng tay làm mất 30 phút, lãi 20 nghìn đồng; mỗi móc khoá làm mất 15 phút, lãi 12 nghìn đồng. Nguyên liệu chỉ đủ cho 16 sản phẩm.
D Điều kiện về thời gian là $2x+y\le 24$. | $30x+15y\le 360$, chia hai vế cho 15.
S Linh đủ thời gian để làm 10 vòng tay và 6 móc khoá. | $2.10+6=26>24$.
D Nếu chỉ làm móc khoá thì lãi được nhiều nhất 192 nghìn đồng. | $y\le 16$ nên lãi nhiều nhất $12.16=192$ nghìn đồng.
S Muốn lãi nhiều nhất, Linh chỉ nên làm vòng tay. | Làm 12 vòng tay lãi 240 nghìn đồng, làm 8 vòng tay và 8 móc khoá lãi 256 nghìn đồng.
! Miền tam giác không bị gạch (kể cả biên) ở hình bên là miền nghiệm $D$ của một hệ bất phương trình.
@ mien2
D Diện tích của $D$ bằng 3. | $D$ là tam giác vuông tại $O$ có hai cạnh góc vuông 3 và 2.
S Giá trị lớn nhất của $F=x+y$ trên $D$ bằng 5. | Tại ba đỉnh $F$ bằng 0; 3; 2 nên giá trị lớn nhất là 3.
D Điểm $(1;1)$ thuộc $D$. | $D$ gồm các điểm có $x\ge 0$, $y\ge 0$, $2x+3y\le 6$, mà $2+3=5\le 6$.
S $D$ chứa đúng 5 điểm có toạ độ nguyên. | $y=0$ có 4 điểm, $y=1$ có 2 điểm, $y=2$ có 1 điểm: tất cả 7 điểm.
> Tìm giá trị nhỏ nhất của $F=x-2y$ với $(x;y)$ thoả mãn $\begin{cases}x\ge 0\\ 0\le y\le 3\\ x+y\le 7\end{cases}$.
# −6 |
= Tại các đỉnh $(0;0)$, $(7;0)$, $(4;3)$, $(0;3)$, giá trị của $F$ lần lượt là 0; 7; $-2$; $-6$.
> Có bao nhiêu điểm có toạ độ nguyên thuộc miền nghiệm của hệ $\begin{cases}x\ge 1\\ y\ge 1\\ 2x+y\le 8\end{cases}$?
# 12 | điểm
= Xét từng giá trị của $x$: $x=1$ thì $1\le y\le 6$, có 6 điểm; $x=2$ thì $1\le y\le 4$, có 4 điểm; $x=3$ thì $1\le y\le 2$, có 2 điểm. Tổng cộng 12 điểm.
> Thức ăn cho đàn gà cần ít nhất 26 đơn vị đạm và 24 đơn vị khoáng. Mỗi kilôgam loại I có 3 đơn vị đạm và 2 đơn vị khoáng, giá 10 nghìn đồng. Mỗi kilôgam loại II có 2 đơn vị đạm và 3 đơn vị khoáng, giá 9 nghìn đồng. Phải chi ít nhất bao nhiêu nghìn đồng?
# 96 | nghìn đồng
= Điều kiện: $3x+2y\ge 26$, $2x+3y\ge 24$, $x\ge 0$, $y\ge 0$. Tại các đỉnh $(0;13)$, $(6;4)$, $(12;0)$ chi phí là 117; 96; 120 nghìn đồng.
> Miền nghiệm của hệ $\begin{cases}x\ge 1\\ y\ge 2\\ x+y\le 7\end{cases}$ là một tam giác vuông. Tính độ dài cạnh huyền của tam giác đó (làm tròn đến hàng phần trăm).
# 5,66 |
= Ba đỉnh là $(1;2)$, $(5;2)$, $(1;6)$. Hai cạnh góc vuông đều bằng 4 nên cạnh huyền bằng $4\sqrt2\approx 5,66$.
=== 5
? [NB] Giá trị của $\sin 150°$ là
+ $\dfrac12$
- $-\dfrac12$
- $\dfrac{\sqrt3}{2}$
- $-\dfrac{\sqrt3}{2}$
= Hai góc bù nhau có sin bằng nhau: $\sin 150°=\sin(180°-150°)=\sin 30°=\dfrac12$.
? [NB] Đẳng thức nào sau đây đúng với mọi góc $\alpha$ mà $0°\le\alpha\le 180°$?
+ $\sin^2\alpha+\cos^2\alpha=1$
- $\sin\alpha+\cos\alpha=1$
- $\sin^2\alpha-\cos^2\alpha=1$
- $\cos(180°-\alpha)=\cos\alpha$
= Điểm $M(\cos\alpha;\sin\alpha)$ nằm trên đường tròn đơn vị nên $\sin^2\alpha+\cos^2\alpha=1$.
? [TH] Giá trị nào sau đây là số âm?
+ $\cos 100°$
- $\sin 100°$
- $\cos 80°$
- $\tan 80°$
= Góc tù có côsin âm, còn sin của góc từ $0°$ đến $180°$ không âm.
? [TH] Cho $\tan\alpha=-\sqrt3$ với $0°<\alpha<180°$. Số đo của $\alpha$ là
+ $120°$
- $60°$
- $135°$
- $150°$
= $\tan\alpha<0$ nên $\alpha$ là góc tù. Vì $\tan 60°=\sqrt3$ nên $\alpha=180°-60°=120°$.
? [TH] Với góc $\alpha$ mà $0°<\alpha<90°$, giá trị của $\tan\alpha.\tan(90°-\alpha)$ là
+ $1$
- $0$
- $-1$
- $2$
= $\tan(90°-\alpha)=\cot\alpha$ và $\tan\alpha.\cot\alpha=1$.
? [VD] Cho $\sin\alpha+\cos\alpha=\dfrac12$. Giá trị của $\sin\alpha.\cos\alpha$ là
+ $-\dfrac38$
- $\dfrac38$
- $-\dfrac34$
- $\dfrac14$
= Bình phương hai vế: $1+2\sin\alpha.\cos\alpha=\dfrac14$ nên $\sin\alpha.\cos\alpha=-\dfrac38$.
! Cho góc $\alpha$ với $90°<\alpha<180°$ và $\sin\alpha=\dfrac{12}{13}$.
S $\cos\alpha=\dfrac{5}{13}$. | $\cos^2\alpha=1-\dfrac{144}{169}=\dfrac{25}{169}$ và $\cos\alpha<0$ nên $\cos\alpha=-\dfrac{5}{13}$.
D $\cos\alpha<0$. | $\alpha$ là góc tù.
D $\tan\alpha=-\dfrac{12}{5}$. | $\tan\alpha=\dfrac{12}{13}:\left(-\dfrac{5}{13}\right)=-\dfrac{12}{5}$.
D $\sin(180°-\alpha)=\dfrac{12}{13}$. | Hai góc bù nhau có sin bằng nhau.
! Cho $A$, $B$, $C$ là ba góc của một tam giác.
D $\cos(A+B)=-\cos C$. | $A+B=180°-C$ và hai góc bù nhau có côsin đối nhau.
S $\sin(A+B)=-\sin C$. | Hai góc bù nhau có sin bằng nhau: $\sin(A+B)=\sin C$.
S Cả ba số $\cos A$, $\cos B$, $\cos C$ luôn dương. | Nếu tam giác có góc $A$ tù thì $\cos A<0$.
D $\sin A+\sin B+\sin C>0$. | Mỗi góc nằm giữa $0°$ và $180°$ nên có sin dương.
! Cho góc $\alpha$ với $0°<\alpha<180°$ và $\cot\alpha=-\dfrac34$.
S $\alpha$ là góc nhọn. | $\cot\alpha<0$ nên $\alpha$ là góc tù.
S $\tan\alpha=\dfrac43$. | $\tan\alpha=\dfrac{1}{\cot\alpha}=-\dfrac43$.
D $\sin\alpha=\dfrac45$. | $\dfrac{1}{\sin^2\alpha}=1+\dfrac{9}{16}=\dfrac{25}{16}$ và $\sin\alpha>0$.
D $\sin\alpha+\cos\alpha=\dfrac15$. | $\cos\alpha=\cot\alpha.\sin\alpha=-\dfrac35$ nên tổng bằng $\dfrac45-\dfrac35$.
> Tính giá trị của $\sin^2 15°+\sin^2 75°+\sin^2 30°$.
# 1,25 |
= $\sin 75°=\cos 15°$ nên $\sin^2 15°+\sin^2 75°=\sin^2 15°+\cos^2 15°=1$. Cộng thêm $\sin^2 30°=0,25$ được 1,25.
> Cho $\cos\alpha=-0,28$ với $0°<\alpha<180°$. Tính $\sin\alpha$.
# 0,96 |
= Từ $\sin^2\alpha+\cos^2\alpha=1$ và $\sin\alpha>0$ suy ra $\sin\alpha=\sqrt{1-0,28^2}=\sqrt{0,9216}=0,96$.
> Cho $\sin\alpha=0,6$ và $90°<\alpha<180°$. Tính $5\cos\alpha+10\sin\alpha$.
# 2 |
= $\alpha$ tù nên $\cos\alpha=-\sqrt{1-0,36}=-0,8$. Kết quả là $-4+6=2$.
> Cho $\tan\alpha=3$. Tính $\cos^2\alpha$.
# 0,1 |
= Từ $1+\tan^2\alpha=\dfrac{1}{\cos^2\alpha}$ suy ra $\cos^2\alpha=\dfrac{1}{1+3^2}=\dfrac{1}{10}=0,1$.
=== 6
? [NB] Tam giác $ABC$ có $BC=a$, $CA=b$, $AB=c$, nửa chu vi $p$ và bán kính đường tròn nội tiếp $r$. Diện tích $S$ của tam giác là
+ $S=pr$
- $S=\dfrac{pr}{2}$
- $S=\dfrac{abc}{4r}$
- $S=p(p-a)(p-b)(p-c)$
= $S=pr$. Công thức $S=\dfrac{abc}{4R}$ dùng bán kính đường tròn ngoại tiếp, còn công thức Heron có căn bậc hai.
? [NB] Tam giác $ABC$ có $BC=a$, $CA=b$, $AB=c$. Giá trị của $\cos B$ là
+ $\dfrac{a^2+c^2-b^2}{2ac}$
- $\dfrac{a^2+b^2-c^2}{2ab}$
- $\dfrac{b^2+c^2-a^2}{2bc}$
- $\dfrac{a^2+c^2-b^2}{ac}$
= Từ định lí côsin $b^2=a^2+c^2-2ac\cos B$ suy ra $\cos B=\dfrac{a^2+c^2-b^2}{2ac}$.
? [TH] Tam giác $ABC$ có $AB=8$, $AC=5$ và $\widehat A=30°$. Diện tích của tam giác là
+ $10$
- $10\sqrt3$
- $20$
- $40$
= Diện tích bằng nửa tích hai cạnh với sin góc xen giữa: $S=\dfrac12.8.5.\sin 30°=10$.
? [TH] Bán kính đường tròn ngoại tiếp tam giác có ba cạnh 6; 8; 10 là
+ $5$
- $10$
- $2$
- $24$
= $6^2+8^2=10^2$ nên tam giác vuông, bán kính đường tròn ngoại tiếp bằng nửa cạnh huyền.
? [TH] Tam giác đều cạnh 6 có bán kính đường tròn ngoại tiếp là
+ $2\sqrt3$
- $\sqrt3$
- $3\sqrt3$
- $6$
= $2R=\dfrac{6}{\sin 60°}=4\sqrt3$ nên $R=2\sqrt3$.
? [VD] Tam giác $ABC$ có $\widehat A=60°$, $AB=3$, $BC=7$. Độ dài cạnh $AC$ là
+ $8$
- $5$
- $10$
- $2\sqrt{10}$
= Đặt $AC=x>0$: $49=9+x^2-3x$, tức là $x^2-3x-40=0$ nên $x=8$.
? [VD] Một người đứng cách chân cột cờ 20 m, nhìn thấy đỉnh cột dưới góc nâng $35°$ (so với phương ngang), mắt cách mặt đất 1,6 m. Chiều cao của cột cờ gần nhất với giá trị nào?
+ 15,6 m
- 14,0 m
- 13,1 m
- 30,2 m
= Phần cột cao hơn mắt là $20\tan 35°\approx 14,0$ m. Cộng thêm độ cao của mắt được $14,0+1,6=15,6$ m.
! Cho tam giác $ABC$ có $AB=5$, $AC=7$, $BC=8$.
D $\widehat B=60°$. | $\cos B=\dfrac{25+64-49}{2.5.8}=\dfrac12$.
S Diện tích tam giác bằng $20\sqrt3$. | $S=\dfrac12.5.8.\sin 60°=10\sqrt3$.
S Góc $A$ là góc tù. | $\cos A=\dfrac{25+49-64}{2.5.7}=\dfrac17>0$.
D Bán kính đường tròn ngoại tiếp tam giác bằng $\dfrac{7\sqrt3}{3}$. | $R=\dfrac{AC}{2\sin B}=\dfrac{7}{\sqrt3}$.
! Một tàu xuất phát từ cảng $O$, chạy theo hướng đông 30 km đến $A$, rồi chuyển sang hướng đông bắc (tạo với hướng đông góc $45°$) chạy tiếp 20 km đến $B$.
D $\widehat{OAB}=135°$. | $\widehat{OAB}=180°-45°$.
S $OB=50$ km. | $OB$ nhỏ hơn $OA+AB=50$ km vì $O$, $A$, $B$ không thẳng hàng.
D $OB$ dài hơn 46 km. | $OB=\sqrt{30^2+20^2-2.30.20.\cos 135°}\approx 46,4$ km.
D Khi đến $B$, tàu cách đường thẳng $OA$ khoảng 14,1 km. | $20\sin 45°\approx 14,1$ km.
! Cho tam giác $ABC$ có $BC=a$, $CA=b$, $AB=c$ thoả mãn $a^2=b^2+c^2+bc$.
S $\widehat A=60°$. | So với định lí côsin: $-2\cos A=1$ nên $\cos A=-\dfrac12$, $\widehat A=120°$.
S Nếu $b=3$, $c=5$ thì diện tích tam giác bằng $\dfrac{15}{4}$. | $S=\dfrac12.3.5.\sin 120°=\dfrac{15\sqrt3}{4}$.
D $\sin A=\dfrac{\sqrt3}{2}$. | $\widehat A=120°$.
D Nếu $b=c=2$ thì $a=2\sqrt3$. | $a^2=4+4+4=12$.
> Tính diện tích tam giác có ba cạnh 7; 9; 10 (làm tròn đến hàng phần mười).
# 30,6 |
= Dùng công thức Heron với nửa chu vi $p=13$: $S=\sqrt{13.(13-7).(13-9).(13-10)}=\sqrt{936}\approx 30,6$.
> Tam giác $ABC$ có $AB=2$, $AC=3$, $\widehat A=60°$. Tính độ dài đường phân giác trong $AD$ (làm tròn đến hàng phần trăm).
# 2,08 |
= Diện tích tam giác $ABC$ bằng tổng diện tích hai tam giác $ABD$ và $ACD$: $\dfrac12.2.3.\sin 60°=\dfrac12.AD.(2+3).\sin 30°$ nên $AD=\dfrac{6\sqrt3}{5}\approx 2,08$.
> Hai điểm $A$ và $B$ nằm ở hai bên một hồ nước. Từ điểm $C$ trên bờ, người ta đo được $CA=80$ m, $CB=60$ m và $\widehat{ACB}=75°$. Khoảng cách $AB$ là bao nhiêu mét (làm tròn đến hàng phần mười)?
# 86,7 | m
= Theo định lí côsin, $AB^2=80^2+60^2-2.80.60.\cos 75°\approx 7515$ nên $AB\approx 86,7$ m.
> Tam giác $ABC$ nội tiếp đường tròn bán kính 4, có $\widehat A=30°$, $\widehat B=45°$. Tính độ dài cạnh $AB$ (làm tròn đến hàng phần trăm).
# 7,73 |
= $\widehat C=105°$ nên $AB=2R\sin C=8\sin 105°\approx 7,73$.
=== 7
? [NB] Hai vectơ được gọi là cùng phương nếu
+ giá của chúng song song hoặc trùng nhau.
- giá của chúng cắt nhau.
- chúng có cùng độ dài.
- chúng có cùng điểm đầu.
= Giá của vectơ là đường thẳng đi qua điểm đầu và điểm cuối của vectơ đó.
? [TH] Cho tam giác $ABC$ có $M$, $N$, $P$ lần lượt là trung điểm của $AB$, $BC$, $CA$. Vectơ nào sau đây bằng $\vt{MN}$?
+ $\vt{PC}$
- $\vt{CP}$
- $\vt{BP}$
- $\vt{NP}$
= $MN$ là đường trung bình nên $MN\parallel AC$ và $MN=\dfrac12AC=PC$, hai vectơ $\vt{MN}$ và $\vt{PC}$ cùng hướng.
? [TH] Cho hình chữ nhật $ABCD$ tâm $O$. Khẳng định nào sau đây **sai**?
+ $\vt{AC}=\vt{BD}$
- $|\vt{AC}|=|\vt{BD}|$
- $\vt{AB}=\vt{DC}$
- $\vt{AO}=\vt{OC}$
= Hai đường chéo bằng nhau nhưng $\vt{AC}$ và $\vt{BD}$ không cùng phương nên hai vectơ này không bằng nhau.
? [VD] Cho tam giác $ABC$ có trực tâm $H$, nội tiếp đường tròn tâm $O$. Gọi $D$ là điểm đối xứng với $B$ qua $O$. Khẳng định nào sau đây đúng?
+ $\vt{AH}=\vt{DC}$
- $\vt{AH}=\vt{CD}$
- $\vt{AD}=\vt{CH}$
- $\vt{HB}=\vt{CD}$
= $BD$ là đường kính nên $DC\perp BC$ và $DA\perp AB$. Suy ra $AH\parallel DC$, $CH\parallel DA$, do đó $AHCD$ là hình bình hành.
! Cho hình vuông $ABCD$ cạnh 2, tâm $O$.
S $\vt{AB}=\vt{CD}$. | Hai vectơ này ngược hướng. $\vt{AB}=\vt{DC}$.
D $|\vt{AC}|=2\sqrt2$. | Đường chéo hình vuông cạnh 2.
S $|\vt{OA}|=|\vt{AB}|$. | $OA=\sqrt2$ còn $AB=2$.
D $\vt{AO}$ và $\vt{CA}$ cùng phương. | $A$, $O$, $C$ thẳng hàng.
! Cho điểm $M$ nằm giữa hai điểm $A$ và $B$ sao cho $AM=1$, $MB=3$.
S $\vt{AM}=\vt{MB}$. | Hai vectơ cùng hướng nhưng độ dài khác nhau.
D $\vt{AM}$ và $\vt{AB}$ cùng hướng. | $M$ và $B$ nằm cùng phía đối với $A$.
D $\vt{MA}$ và $\vt{MB}$ ngược hướng. | $A$ và $B$ nằm khác phía đối với $M$.
S Có đúng 3 vectơ khác vectơ-không có điểm đầu, điểm cuối lấy trong ba điểm $A$, $M$, $B$. | Có $3.2=6$ vectơ, vì $\vt{AM}$ và $\vt{MA}$ khác nhau.
> Tam giác đều $ABC$ cạnh 6 có trọng tâm $G$. Tính độ dài của vectơ $\vt{AG}$ (làm tròn đến hàng phần trăm).
# 3,46 |
= Đường trung tuyến dài $3\sqrt3$ nên $AG=\dfrac23.3\sqrt3=2\sqrt3\approx 3,46$.
> Cho hình thoi $ABCD$ có $AC=16$, $BD=12$. Tính độ dài của vectơ $\vt{AB}$.
# 10 |
= Hai đường chéo vuông góc tại trung điểm mỗi đường: $AB=\sqrt{8^2+6^2}=10$.
=== 8
? [NB] Vectơ đối của vectơ $\vt{AB}$ là
+ $\vt{BA}$
- $\vt{AB}$
- $\vec0$
- $\vt{AA}$
= Vectơ đối của $\vt{AB}$ cùng độ dài và ngược hướng với $\vt{AB}$.
? [TH] Với bốn điểm $A$, $B$, $C$, $D$ bất kì, vectơ $\vt{AB}+\vt{CD}-\vt{AD}$ bằng
+ $\vt{CB}$
- $\vt{BC}$
- $\vt{BD}$
- $\vt{AC}$
= $\vt{AB}-\vt{AD}=\vt{DB}$ và $\vt{CD}+\vt{DB}=\vt{CB}$.
? [TH] Tam giác $ABC$ vuông tại $A$ có $AB=6$, $AC=8$. Giá trị của $|\vt{AB}+\vt{AC}|$ là
+ $10$
- $14$
- $5$
- $2$
= Dựng hình chữ nhật $ABDC$: $\vt{AB}+\vt{AC}=\vt{AD}$ và $AD=BC=10$.
? [VD] Cho hình thoi $ABCD$ cạnh 3 có $\widehat{BAD}=120°$. Giá trị của $|\vt{AB}+\vt{AD}|$ là
+ $3$
- $3\sqrt3$
- $6$
- $\dfrac{3\sqrt3}{2}$
= $\vt{AB}+\vt{AD}=\vt{AC}$. Tam giác $ABC$ cân tại $B$ có $\widehat{BAC}=60°$ nên là tam giác đều, $AC=3$.
! Cho tam giác đều $ABC$ cạnh 2, $M$ là trung điểm của $BC$.
S $|\vt{AB}+\vt{AC}|=4$. | $|\vt{AB}+\vt{AC}|=2AM=2\sqrt3$.
D $\vt{MB}+\vt{MC}=\vec0$. | $M$ là trung điểm của $BC$.
D $|\vt{AB}-\vt{AC}|=2$. | $\vt{AB}-\vt{AC}=\vt{CB}$ và $CB=2$.
D $\vt{AB}+\vt{MC}=\vt{AM}$. | $\vt{MC}=\vt{BM}$ nên $\vt{AB}+\vt{BM}=\vt{AM}$.
! Hai lực $\vec{F_1}$, $\vec{F_2}$ cùng đặt vào một vật tại một điểm, vuông góc với nhau, có độ lớn lần lượt 30 N và 40 N.
D Hợp lực có độ lớn 50 N. | $\sqrt{30^2+40^2}=50$.
S Nếu hai lực cùng hướng thì hợp lực vẫn có độ lớn 50 N. | Khi đó hợp lực có độ lớn $30+40=70$ N.
D Nếu hai lực ngược hướng thì hợp lực có độ lớn 10 N. | $40-30=10$ N.
S Muốn vật đứng yên thì cần thêm một lực cùng hướng với hợp lực và có độ lớn 50 N. | Lực thêm vào phải ngược hướng với hợp lực để tổng các lực bằng $\vec0$.
> Tam giác $ABC$ vuông cân tại $A$ có $AB=4$. Tính $|\vt{BA}+\vt{BC}|$ (làm tròn đến hàng phần trăm).
# 8,94 |
= Gọi $M$ là trung điểm của $AC$: $\vt{BA}+\vt{BC}=2\vt{BM}$, $BM=\sqrt{4^2+2^2}=2\sqrt5$. Kết quả là $4\sqrt5\approx 8,94$.
> Một tàu chạy với tốc độ 30 km/h so với nước, mũi tàu luôn hướng vuông góc với bờ. Do nước chảy, tốc độ của tàu so với bờ là 34 km/h. Tốc độ của dòng nước là bao nhiêu kilômét trên giờ?
# 16 | km/h
= Vận tốc của tàu so với nước và vận tốc dòng nước vuông góc với nhau: $\sqrt{34^2-30^2}=16$.
=== 9
? [NB] Đẳng thức nào sau đây đúng với mọi vectơ $\vec a$, $\vec b$ và mọi số thực $k$?
+ $k(\vec a+\vec b)=k\vec a+k\vec b$
- $k(\vec a+\vec b)=k\vec a+\vec b$
- $k(\vec a-\vec b)=k\vec a+k\vec b$
- $|k\vec a|=k|\vec a|$
= Đây là tính chất phân phối. Đẳng thức về độ dài phải là $|k\vec a|=|k|.|\vec a|$.
? [TH] Ba điểm phân biệt $A$, $B$, $C$ thoả mãn $\vt{AB}=-2\vt{AC}$. Khẳng định nào sau đây đúng?
+ $A$ nằm giữa $B$ và $C$.
- $B$ nằm giữa $A$ và $C$.
- $C$ nằm giữa $A$ và $B$.
- $A$, $B$, $C$ không thẳng hàng.
= $\vt{AB}$ và $\vt{AC}$ ngược hướng nên $B$ và $C$ nằm về hai phía của $A$.
? [TH] Cho tam giác $ABC$ có trọng tâm $G$. Khẳng định nào sau đây đúng?
+ $\vt{AG}=\dfrac13\vt{AB}+\dfrac13\vt{AC}$
- $\vt{AG}=\dfrac12\vt{AB}+\dfrac12\vt{AC}$
- $\vt{AG}=\dfrac23\vt{AB}+\dfrac23\vt{AC}$
- $\vt{AG}=\dfrac13\vt{AB}-\dfrac13\vt{AC}$
= $\vt{AG}=\dfrac23\vt{AM}$ với $M$ là trung điểm của $BC$, mà $\vt{AM}=\dfrac12\vt{AB}+\dfrac12\vt{AC}$.
? [VD] Cho tam giác $ABC$ có $M$ là trung điểm của $AB$, $N$ thuộc cạnh $AC$ sao cho $AN=\dfrac13AC$. Gọi $K$ là trung điểm của $MN$. Khẳng định nào sau đây đúng?
+ $\vt{AK}=\dfrac14\vt{AB}+\dfrac16\vt{AC}$
- $\vt{AK}=\dfrac12\vt{AB}+\dfrac13\vt{AC}$
- $\vt{AK}=\dfrac14\vt{AB}+\dfrac13\vt{AC}$
- $\vt{AK}=\dfrac12\vt{AB}+\dfrac16\vt{AC}$
= $K$ là trung điểm của $MN$ nên $\vt{AK}=\dfrac12(\vt{AM}+\vt{AN})=\dfrac12\left(\dfrac12\vt{AB}+\dfrac13\vt{AC}\right)=\dfrac14\vt{AB}+\dfrac16\vt{AC}$.
! Cho tam giác $ABC$ có trọng tâm $G$, $M$ là trung điểm của $BC$ và $I$ là trung điểm của $AM$.
D $\vt{IB}+\vt{IC}=2\vt{IM}$. | $M$ là trung điểm của $BC$.
D $2\vt{IA}+\vt{IB}+\vt{IC}=\vec0$. | Bằng $2\vt{IA}+2\vt{IM}=\vec0$ vì $I$ là trung điểm của $AM$.
S $\vt{GA}=2\vt{GM}$. | $\vt{GA}=-2\vt{GM}$ vì $A$ và $M$ nằm về hai phía của $G$.
S $\vt{BI}=\dfrac12\vt{BA}+\dfrac12\vt{BC}$. | $\vt{BI}=\dfrac12\vt{BA}+\dfrac12\vt{BM}=\dfrac12\vt{BA}+\dfrac14\vt{BC}$.
! Cho hai vectơ $\vec a$, $\vec b$ không cùng phương và $\vt{AB}=2\vec a+\vec b$, $\vt{BC}=\vec a+5\vec b$, $\vt{CD}=5\vec a-2\vec b$.
S $\vt{AC}=\vec a-4\vec b$. | $\vt{AC}=\vt{AB}+\vt{BC}=3\vec a+6\vec b$.
D $\vt{BD}=3\vt{AB}$. | $\vt{BD}=\vt{BC}+\vt{CD}=6\vec a+3\vec b$.
D Ba điểm $A$, $B$, $D$ thẳng hàng. | Vì $\vt{BD}=3\vt{AB}$.
S Ba điểm $A$, $B$, $C$ thẳng hàng. | $\dfrac21\ne\dfrac15$ nên $\vt{AB}$ và $\vt{BC}$ không cùng phương.
> Cho tam giác $ABC$ có trọng tâm $G$ và $M$ là trung điểm của $BC$. Biết $\vt{AM}=k\vt{GM}$. Tìm $k$.
# 3 |
= $GM=\dfrac13AM$ và hai vectơ $\vt{AM}$, $\vt{GM}$ cùng hướng.
> Cho đoạn thẳng $AB=10$ và điểm $M$ thoả mãn $2\vt{MA}+3\vt{MB}=\vec0$. Tính độ dài $MA$.
# 6 |
= $\vt{MA}=-\dfrac32\vt{MB}$ nên $M$ nằm giữa $A$, $B$ và $MA:MB=3:2$, suy ra $MA=6$.
> Cho tam giác $ABC$ có $M$ là trung điểm của $BC$, $D$ là trung điểm của $AM$. Đường thẳng $BD$ cắt $AC$ tại $E$. Biết $\vt{AE}=k\vt{AC}$. Tìm $k$ (làm tròn đến hàng phần trăm).
# 0,33 |
= $\vt{AD}=\dfrac12\vt{AM}=\dfrac14(\vt{AB}+\vt{AC})$ nên $\vt{BD}=-\dfrac34\vt{AB}+\dfrac14\vt{AC}$. Vectơ $\vt{BE}=-\vt{AB}+k\vt{AC}$ cùng phương với $\vt{BD}$ nên $k:1=\dfrac14:\dfrac34$, tức là $k=\dfrac13\approx 0,33$.
=== 10
? [NB] Cho $\vec u=(-2;5)$. Toạ độ của vectơ $-2\vec u$ là
+ $(4;-10)$
- $(-4;10)$
- $(4;10)$
- $(-4;-10)$
= Nhân cả hai toạ độ với $-2$.
? [NB] Hình chiếu vuông góc của điểm $M(3;-4)$ trên trục $Oy$ có toạ độ là
+ $(0;-4)$
- $(3;0)$
- $(0;4)$
- $(-4;0)$
= Điểm nằm trên trục $Oy$ có hoành độ bằng 0, còn tung độ giữ nguyên.
? [TH] Cho hai điểm $A(2;3)$ và $I(-1;1)$. Điểm $B$ đối xứng với $A$ qua $I$ có toạ độ là
+ $(-4;-1)$
- $(4;1)$
- $(-3;-2)$
- $(5;5)$
= $I$ là trung điểm của $AB$ nên $x_B=2.(-1)-2=-4$, $y_B=2.1-3=-1$.
? [VD] Cho hai điểm $A(1;-1)$ và $B(7;5)$. Điểm $M$ thuộc đoạn thẳng $AB$ sao cho $AM=2MB$ có toạ độ là
+ $(5;3)$
- $(3;1)$
- $(4;2)$
- $(13;11)$
= $\vt{AM}=\dfrac23\vt{AB}=\dfrac23(6;6)=(4;4)$ nên $M(5;3)$.
! Cho ba điểm $A(-1;1)$, $B(3;3)$, $C(1;-3)$.
S $\vt{BC}=(2;6)$. | $\vt{BC}=(1-3;-3-3)=(-2;-6)$.
D $|\vt{AB}|=2\sqrt5$. | $\vt{AB}=(4;2)$ nên $AB=\sqrt{16+4}=2\sqrt5$.
S Trọng tâm của tam giác $ABC$ là $G(1;1)$. | $y_G=\dfrac{1+3-3}{3}=\dfrac13$ nên $G\left(1;\dfrac13\right)$.
D Với $D(5;-1)$ thì $ABDC$ là hình bình hành. | $\vt{AB}=\vt{CD}=(4;2)$ và $A$, $B$, $C$ không thẳng hàng.
! Trên một bản đồ toạ độ (đơn vị trên mỗi trục là km), trạm cứu hộ đặt tại gốc $O$, hai điểm tham quan là $A(3;4)$ và $B(6;-2)$.
D Khoảng cách từ trạm đến $A$ là 5 km. | $\sqrt{3^2+4^2}=5$.
S Điểm $B$ gần trạm hơn điểm $A$. | $OB=\sqrt{36+4}=\sqrt{40}>5$.
D Khoảng cách giữa $A$ và $B$ là $3\sqrt5$ km. | $\vt{AB}=(3;-6)$ nên $AB=\sqrt{45}=3\sqrt5$.
S Trạm nằm trên đoạn thẳng $AB$. | $\vt{OA}=(3;4)$ và $\vt{OB}=(6;-2)$ không cùng phương.
> Tam giác $ABC$ có $A(2;1)$, $B(-1;3)$ và trọng tâm $G(1;1)$. Tìm hoành độ của điểm $C$.
# 2 |
= Hoành độ trọng tâm bằng trung bình cộng hoành độ ba đỉnh nên $x_C=3x_G-x_A-x_B=3-2+1=2$.
> Tìm $k$ để hai vectơ $\vec a=(4;-3)$ và $\vec b=(2;k)$ cùng phương.
# −1,5 |
= $\dfrac24=\dfrac{k}{-3}$ nên $k=-1,5$.
=== 11
? [NB] Cho hai vectơ $\vec a$, $\vec b$ khác $\vec0$ và không ngược hướng. Nếu $\vec a\cdot\vec b<0$ thì góc giữa hai vectơ là
+ góc tù.
- góc nhọn.
- góc vuông.
- góc $0°$.
= $\vec a\cdot\vec b<0$ thì $\cos(\vec a,\vec b)<0$, góc giữa hai vectơ lớn hơn $90°$. Hai vectơ không ngược hướng nên góc này khác $180°$.
? [NB] Cho $\vec a=(3;-4)$. Giá trị của $\vec a\cdot\vec a$ là
+ 25
- 5
- $-7$
- 7
= Tích vô hướng của một vectơ với chính nó bằng bình phương độ dài: $\vec a\cdot\vec a=|\vec a|^2=3^2+(-4)^2=25$.
? [TH] Tam giác $ABC$ vuông tại $A$ có $AB=3$, $AC=4$. Giá trị của $\vt{BA}\cdot\vt{BC}$ là
+ 9
- 12
- 15
- 16
= Tam giác vuông tại $A$ nên $\cos B=\dfrac{BA}{BC}$. Do đó $\vt{BA}\cdot\vt{BC}=BA.BC.\dfrac{BA}{BC}=BA^2=9$.
? [VD] Tam giác $ABC$ có $A(0;4)$, $B(-2;0)$, $C(4;0)$. Toạ độ trực tâm của tam giác là
+ $(0;2)$
- $(1;1)$
- $\left(\dfrac23;\dfrac43\right)$
- $(0;0)$
= $BC$ nằm trên trục $Ox$ nên trực tâm $H$ thuộc đường cao $AO$: $H(0;h)$. Từ $\vt{BH}\cdot\vt{AC}=2.4+h.(-4)=0$ được $h=2$.
! Cho hai vectơ $\vec a=(1;-2)$ và $\vec b=(4;2)$.
S $|\vec a|=5$. | $|\vec a|=\sqrt{1+4}=\sqrt5$.
D $\vec a$ và $\vec b$ vuông góc với nhau. | $\vec a\cdot\vec b=4-4=0$.
S $(\vec a+\vec b)\cdot\vec a=0$. | $(5;0)\cdot(1;-2)=5$.
D $|\vec a+\vec b|=5$. | $\vec a+\vec b=(5;0)$.
! Cho hình chữ nhật $ABCD$ có $AB=4$, $AD=3$.
D $\vt{AB}\cdot\vt{AC}=16$. | $\vt{AB}\cdot\vt{AC}=AB^2$ vì hình chiếu của $C$ trên $AB$ là $B$.
S $\vt{AC}\cdot\vt{BD}=0$. | Đặt $A(0;0)$, $B(4;0)$, $C(4;3)$, $D(0;3)$: $\vt{AC}\cdot\vt{BD}=(4;3)\cdot(-4;3)=-7$.
D $\cos(\vt{AB},\vt{AC})=\dfrac45$. | $AC=5$ nên $\cos\widehat{BAC}=\dfrac{AB}{AC}=\dfrac45$.
S $\vt{BA}\cdot\vt{BD}=-16$. | $\vt{BA}\cdot\vt{BD}=(-4;0)\cdot(-4;3)=16$.
> Cho $|\vec a|=3$, $|\vec b|=5$ và góc giữa hai vectơ bằng $60°$. Tính $|\vec a+\vec b|$.
# 7 |
= Bình phương độ dài: $|\vec a+\vec b|^2=|\vec a|^2+|\vec b|^2+2\vec a\cdot\vec b=9+25+2.3.5.\cos 60°=49$ nên $|\vec a+\vec b|=7$.
> Cho $A(1;3)$, $B(4;-1)$, $C(m;2)$. Tìm $m$ để tam giác $ABC$ vuông tại $B$.
# 8 |
= $\vt{BA}=(-3;4)$, $\vt{BC}=(m-4;3)$. Từ $-3(m-4)+12=0$ được $m=8$.
=== 12
? [NB] Con số trong câu nào sau đây là số gần đúng?
+ Chiều cao của Nam đo được là 1,68 m.
- Lớp 10A có 42 học sinh.
- Một tuần có 7 ngày.
- Hình vuông có 4 cạnh.
= Kết quả đo đạc luôn có sai số nên là số gần đúng. Các con số có được do đếm là số đúng.
? [TH] Cho số gần đúng $a=12\,345,678$ với độ chính xác $d=0,05$. Số quy tròn của $a$ là
+ $12\,345,7$
- $12\,345,68$
- $12\,345,6$
- $12\,346$
= $0,01<d<0,1$ nên quy tròn $a$ đến hàng phần mười.
? [TH] Cho số gần đúng $a=50$ với độ chính xác $d=1$. Sai số tương đối của $a$ không vượt quá
+ $2\%$
- $1\%$
- $0,2\%$
- $5\%$
= Sai số tương đối không vượt quá tỉ số giữa độ chính xác và số gần đúng: $\dfrac{d}{|a|}=\dfrac1{50}=2\%$.
? [VD] Một hình chữ nhật có chiều dài $8\text{ cm}\pm 0,1\text{ cm}$ và chiều rộng $5\text{ cm}\pm 0,1\text{ cm}$. Diện tích đúng của hình chữ nhật không vượt quá
+ 41,31 cm²
- 40,01 cm²
- 40,2 cm²
- 40,1 cm²
= Chiều dài đúng không quá 8,1 cm, chiều rộng đúng không quá 5,1 cm: $8,1.5,1=41,31$.
! Chiều cao của một ngọn tháp đo được là $45,6\text{ m}\pm 0,2\text{ m}$.
S Sai số tuyệt đối của số gần đúng 45,6 chắc chắn bằng 0,2 m. | Chỉ biết sai số tuyệt đối không vượt quá 0,2 m.
D Chiều cao đúng của tháp nằm trong đoạn từ 45,4 m đến 45,8 m. | $45,6-0,2\le\overline a\le 45,6+0,2$.
D Số quy tròn của số gần đúng 45,6 là 46. | $0,1<0,2<1$ nên quy tròn đến hàng đơn vị.
D Tỉ số $\dfrac{d}{|a|}$ của phép đo nhỏ hơn $0,5\%$. | $\dfrac{0,2}{45,6}\approx 0,44\%$.
! Người ta dùng $\dfrac{22}{7}$ làm giá trị gần đúng của $\pi$. Biết $\pi=3,14159\ldots$
S Số $\dfrac{22}{7}$ nhỏ hơn $\pi$. | $\dfrac{22}{7}=3,1428\ldots>\pi$.
S Số 3,14 là giá trị gần đúng tốt hơn $\dfrac{22}{7}$. | Sai số của 3,14 khoảng 0,0016, lớn hơn 0,0013.
D Sai số tuyệt đối của số gần đúng này nhỏ hơn 0,002. | $3,14286-3,14159\approx 0,0013$.
D Dùng số này, chu vi hình tròn bán kính 7 cm tính được là 44 cm. | $2.\dfrac{22}{7}.7=44$.
> Khối lượng mỗi hộp sữa là $400\text{ g}\pm 5\text{ g}$. Khối lượng của 24 hộp sữa như vậy ít nhất là bao nhiêu kilôgam?
# 9,48 | kg
= Mỗi hộp nặng ít nhất $400-5=395$ g nên 24 hộp nặng ít nhất $24.395=9480$ g, tức là 9,48 kg.
> Chiều dài một sợi dây đo được là 25 m với sai số tương đối không vượt quá $2\%$. Sai số tuyệt đối không vượt quá bao nhiêu mét?
# 0,5 | m
= Sai số tuyệt đối bằng sai số tương đối nhân với số gần đúng: $\Delta_a\le 0,02.25=0,5$ m.
=== 13
? [NB] Số đặc trưng nào chia mẫu số liệu đã sắp xếp thành hai nửa có số giá trị bằng nhau?
+ Trung vị.
- Số trung bình.
- Mốt.
- Khoảng biến thiên.
= Trung vị nằm ở chính giữa mẫu số liệu đã sắp xếp theo thứ tự không giảm.
? [TH] Một cửa hàng giày thống kê cỡ giày của khách mua trong tháng để biết nên nhập cỡ nào nhiều nhất. Số đặc trưng cần dùng là
+ mốt.
- số trung bình.
- trung vị.
- độ lệch chuẩn.
= Mốt là giá trị xuất hiện nhiều nhất, tức là cỡ giày bán được nhiều nhất.
? [TH] Các tứ phân vị $Q_1$, $Q_2$, $Q_3$ của mẫu số liệu 2; 5; 7; 8; 10; 13; 15 lần lượt là
+ 5; 8; 13.
- 5; 8; 10.
- 7; 8; 10.
- 6; 8; 11,5.
= $Q_2=8$. Nửa dưới 2; 5; 7 có trung vị 5, nửa trên 10; 13; 15 có trung vị 13.
? [VD] Mẫu số liệu 1; 4; $x$; 8; 11 đã sắp xếp theo thứ tự không giảm và có số trung bình bằng trung vị. Giá trị của $x$ là
+ 6
- 5
- 7
- 8
= Trung vị là $x$, số trung bình là $\dfrac{24+x}{5}$. Từ $24+x=5x$ được $x=6$.
! Số bàn thắng một đội bóng ghi được trong 10 trận là 0; 1; 1; 2; 2; 2; 3; 3; 4; 7.
D Mốt của mẫu số liệu là 2. | Giá trị 2 xuất hiện ba lần, nhiều nhất.
D Trung vị của mẫu số liệu là 2. | Hai giá trị ở giữa đều bằng 2.
D Tứ phân vị thứ ba của mẫu số liệu là 3. | Nửa trên 2; 3; 3; 4; 7 có trung vị 3.
S Số trung bình của mẫu số liệu là 2. | $25:10=2,5$.
! Bảng sau cho biết thời gian đi từ nhà đến trường của 20 học sinh.
| Thời gian (phút) | 10 | 15 | 20 | 30 |
| Số học sinh | 4 | 8 | 5 | 3 |
S Trung vị là 17,5 phút. | Giá trị thứ 10 và thứ 11 đều là 15 nên trung vị là 15 phút.
D Số trung bình là 17,5 phút. | $\dfrac{10.4+15.8+20.5+30.3}{20}=\dfrac{350}{20}=17,5$.
D Có $60\%$ số học sinh đi không quá 15 phút. | $\dfrac{4+8}{20}=60\%$.
S Mốt của mẫu số liệu là 8. | Mốt là 15 phút, 8 là số lần xuất hiện của giá trị này.
> Điểm trung bình của 10 bài kiểm tra là 7. Bỏ đi một bài được 2,5 điểm thì điểm trung bình của 9 bài còn lại là bao nhiêu?
# 7,5 |
= Tổng điểm của 10 bài là $10.7=70$. Bỏ bài 2,5 điểm thì 9 bài còn lại có tổng 67,5 điểm, trung bình là $\dfrac{67,5}{9}=7,5$.
> Mẫu số liệu 5; 9; 12; $a$; 20; 25 đã sắp xếp theo thứ tự không giảm và có trung vị bằng 14. Tìm $a$.
# 16 |
= $\dfrac{12+a}{2}=14$ nên $a=16$.
=== 14
? [NB] Số đặc trưng nào sau đây **không** dùng để đo độ phân tán của mẫu số liệu?
+ Trung vị.
- Khoảng biến thiên.
- Khoảng tứ phân vị.
- Phương sai.
= Trung vị đo xu thế trung tâm của mẫu số liệu.
? [NB] Một mẫu số liệu có phương sai bằng 6,25. Độ lệch chuẩn của mẫu là
+ 2,5
- 3,125
- 12,5
- 39,0625
= Độ lệch chuẩn là $\sqrt{6,25}=2,5$.
? [TH] Một mẫu số liệu có $Q_1=8$ và $Q_3=14$. Giá trị $x$ của mẫu là giá trị bất thường khi
+ $x<-1$ hoặc $x>23$.
- $x<2$ hoặc $x>20$.
- $x<8$ hoặc $x>14$.
- $-1<x<23$.
= Khoảng tứ phân vị là $\Delta_Q=14-8=6$. Giá trị bất thường nhỏ hơn $Q_1-1,5\Delta_Q=8-9=-1$ hoặc lớn hơn $Q_3+1,5\Delta_Q=14+9=23$.
? [VD] Nếu nhân mọi giá trị của một mẫu số liệu với 3 thì phương sai của mẫu
+ tăng gấp 9 lần.
- tăng gấp 3 lần.
- tăng gấp 6 lần.
- không đổi.
= Mỗi độ lệch so với số trung bình tăng gấp 3 lần nên bình phương của nó tăng gấp 9 lần.
! Nhiệt độ cao nhất trong ngày (°C) của một tuần là 28; 30; 31; 29; 33; 35; 31.
D Khoảng biến thiên bằng 7 °C. | $35-28=7$.
S Khoảng tứ phân vị bằng 6 °C. | Sắp xếp: 28; 29; 30; 31; 31; 33; 35. $Q_3-Q_1=33-29=4$.
S Phương sai bằng 34. | Tổng bình phương các độ lệch là 34, chia cho 7 được khoảng 4,86.
D Số trung bình bằng 31 °C. | $217:7=31$.
! Một mẫu số liệu gồm 20 giá trị có số trung bình bằng 50 và độ lệch chuẩn bằng 4.
D Phương sai của mẫu bằng 16. | $4^2=16$.
D Nếu trừ mọi giá trị đi 10 thì số trung bình mới bằng 40. | Số trung bình cũng giảm 10.
D Nếu nhân đôi mọi giá trị thì độ lệch chuẩn mới bằng 8. | Mỗi độ lệch tăng gấp đôi.
S Nếu trừ mọi giá trị đi 10 thì độ lệch chuẩn mới bằng $-6$. | Khoảng cách từ mỗi giá trị đến số trung bình không đổi nên độ lệch chuẩn vẫn bằng 4.
> Tính độ lệch chuẩn của mẫu số liệu 3; 5; 5; 7; 10 (làm tròn đến hàng phần trăm).
# 2,37 |
= Số trung bình là 6, phương sai là $\dfrac{9+1+1+1+16}{5}=5,6$, độ lệch chuẩn là $\sqrt{5,6}\approx 2,37$.
> Mẫu số liệu 12; $x$; 18; 25; 9 có khoảng biến thiên bằng 20 và $x$ là giá trị lớn nhất. Tìm $x$.
# 29 |
= $x-9=20$ nên $x=29$.
`);
