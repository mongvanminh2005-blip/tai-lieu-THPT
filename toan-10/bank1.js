/* Câu hỏi chương I, II, III. Cú pháp xem đầu tệp bank.js. */
themCauHoi(String.raw`
=== 1
? [NB] Câu nào sau đây là một mệnh đề?
+ Số 15 chia hết cho 4.
- Hôm nay trời đẹp quá!
- Bạn có thích học Toán không?
- Hãy mở sách ra!
= Mệnh đề là câu khẳng định có tính đúng hoặc sai. “Số 15 chia hết cho 4” là khẳng định sai nên vẫn là mệnh đề. Câu hỏi, câu cảm thán, câu cầu khiến không phải mệnh đề.
? [NB] Mệnh đề phủ định của mệnh đề “Số 7 là số nguyên tố” là
+ Số 7 không phải là số nguyên tố.
- Số 7 là số lẻ.
- Số 7 không phải là số lẻ.
- Số 7 chỉ chia hết cho 1 và chính nó.
= Phủ định của mệnh đề $P$ là “không phải $P$”.
? [NB] Phủ định của mệnh đề “$\forall x\in\R,\ x^2+1>0$” là
+ “$\exists x\in\R,\ x^2+1\le 0$”.
- “$\forall x\in\R,\ x^2+1\le 0$”.
- “$\exists x\in\R,\ x^2+1<0$”.
- “$\exists x\in\R,\ x^2+1>0$”.
= Đổi $\forall$ thành $\exists$; phủ định của “$>$” là “$\le$”.
? [NB] Mệnh đề “Nếu $P$ thì $Q$” chỉ sai khi
+ $P$ đúng và $Q$ sai.
- $P$ sai và $Q$ đúng.
- $P$ sai và $Q$ sai.
- $P$ đúng và $Q$ đúng.
= $P\Rightarrow Q$ chỉ sai khi giả thiết đúng mà kết luận sai.
? [NB] Mệnh đề đảo của mệnh đề “Nếu tứ giác $ABCD$ là hình thoi thì hai đường chéo của nó vuông góc với nhau” là
+ Nếu tứ giác $ABCD$ có hai đường chéo vuông góc với nhau thì nó là hình thoi.
- Nếu tứ giác $ABCD$ không là hình thoi thì hai đường chéo của nó không vuông góc với nhau.
- Nếu tứ giác $ABCD$ có hai đường chéo không vuông góc với nhau thì nó không là hình thoi.
- Tứ giác $ABCD$ là hình thoi và có hai đường chéo vuông góc với nhau.
= Mệnh đề đảo của $P\Rightarrow Q$ là $Q\Rightarrow P$. Ở đây mệnh đề đảo sai, vì tứ giác có hai đường chéo vuông góc chưa chắc là hình thoi.
? [TH] Mệnh đề nào sau đây **sai**?
+ $\forall x\in\R,\ x^2>0$.
- $\exists x\in\R,\ x^2=x$.
- $\forall n\in\N,\ n\le 2n$.
- $\exists x\in\Q,\ 4x^2=1$.
= Với $x=0$ thì $x^2=0$, không lớn hơn 0. Các mệnh đề còn lại đều đúng: $x=1$ thoả mãn $x^2=x$, còn $x=\dfrac12$ thoả mãn $4x^2=1$.
? [TH] Cho $P$ là mệnh đề đúng, $Q$ là mệnh đề sai. Mệnh đề nào sau đây đúng?
+ $Q\Rightarrow P$
- $P\Rightarrow Q$
- $P\Leftrightarrow Q$
- $\overline{Q}\Rightarrow\overline{P}$
= Mệnh đề kéo theo có giả thiết sai thì luôn đúng, nên $Q\Rightarrow P$ đúng. Ở $\overline{Q}\Rightarrow\overline{P}$, giả thiết đúng còn kết luận sai nên mệnh đề sai.
? [TH] “Tam giác $ABC$ đều” là điều kiện gì để “tam giác $ABC$ cân”?
+ Điều kiện đủ nhưng không phải điều kiện cần.
- Điều kiện cần nhưng không phải điều kiện đủ.
- Điều kiện cần và đủ.
- Không phải điều kiện cần, cũng không phải điều kiện đủ.
= Tam giác đều thì cân nên “đều” là điều kiện đủ. Tam giác cân chưa chắc đều nên “đều” không phải điều kiện cần.
? [TH] Cho mệnh đề chứa biến $P(n)$: “$n^2+1$ chia hết cho 5” với $n$ là số tự nhiên. Mệnh đề nào sau đây đúng?
+ $P(3)$
- $P(1)$
- $P(4)$
- $P(5)$
= $3^2+1=10$ chia hết cho 5. Với $n=1;\,4;\,5$ ta được 2; 17; 26, đều không chia hết cho 5.
? [TH] Phủ định của mệnh đề “Có ít nhất một học sinh lớp 10A không biết bơi” là
+ Mọi học sinh lớp 10A đều biết bơi.
- Mọi học sinh lớp 10A đều không biết bơi.
- Có ít nhất một học sinh lớp 10A biết bơi.
- Có nhiều nhất một học sinh lớp 10A không biết bơi.
= Phủ định của “có một học sinh không biết bơi” là “không có học sinh nào không biết bơi”, tức là mọi học sinh đều biết bơi.
? [VD] Có bao nhiêu số tự nhiên $n$ để mệnh đề “$n^2-5n+4<0$” đúng?
+ 2
- 1
- 3
- 4
= $n^2-5n+4=(n-1)(n-4)$. Tích này âm khi $1<n<4$ nên $n=2$ hoặc $n=3$.
? [VD] Có bao nhiêu số nguyên $m>-2$ để mệnh đề “Phương trình $x^2-2x+m-3=0$ có hai nghiệm phân biệt” đúng?
+ 5
- 4
- 6
- 7
= $\Delta'=1-(m-3)=4-m>0$ khi $m<4$. Kết hợp $m>-2$ được $m\in\{-1;0;1;2;3\}$, có 5 số.

! Cho số tự nhiên $n$. Xét hai mệnh đề chứa biến $P$: “$n$ chia hết cho 6” và $Q$: “$n$ chia hết cho 3”.
D Với mọi số tự nhiên $n$, nếu $n$ chia hết cho 6 thì $n$ chia hết cho 3. | Vì $6=2.3$ nên mọi bội của 6 đều là bội của 3.
S Với mọi số tự nhiên $n$, nếu $n$ chia hết cho 3 thì $n$ chia hết cho 6. | $n=9$ chia hết cho 3 nhưng không chia hết cho 6.
S “$n$ chia hết cho 3” là điều kiện đủ để “$n$ chia hết cho 6”. | Đó chỉ là điều kiện cần. Muốn đủ thì $n$ phải là số chẵn nữa.
D “$n$ là số chẵn và chia hết cho 3” là điều kiện cần và đủ để “$n$ chia hết cho 6”. | Số chia hết cho cả 2 và 3 thì chia hết cho 6, và ngược lại.
! Cho mệnh đề $A$: “$\exists x\in\R,\ x^2-4x+4\le 0$”.
D Mệnh đề $A$ đúng. | $x^2-4x+4=(x-2)^2$ bằng 0 khi $x=2$.
S Phủ định của $A$ là “$\forall x\in\R,\ x^2-4x+4\ge 0$”. | Phủ định của “$\le$” là “$>$”, nên phủ định của $A$ là “$\forall x\in\R,\ x^2-4x+4>0$”.
D Phủ định của $A$ là mệnh đề sai. | $A$ đúng thì phủ định của $A$ sai.
S Có đúng hai số thực $x$ thoả mãn $x^2-4x+4\le 0$. | $(x-2)^2\le 0$ chỉ khi $x=2$.
! Một trường ra thông báo và thực hiện đúng với mọi học sinh: “Nếu điểm trung bình từ 9,0 trở lên thì được nhận học bổng”.
S Huy được nhận học bổng nên điểm trung bình của Huy chắc chắn từ 9,0 trở lên. | Đây là mệnh đề đảo. Huy có thể được nhận học bổng vì lí do khác.
D Lan có điểm trung bình 9,2 nên Lan được nhận học bổng. | Lan thoả mãn giả thiết của mệnh đề đúng.
D Mai không được nhận học bổng nên điểm trung bình của Mai dưới 9,0. | Nếu Mai đạt từ 9,0 trở lên thì Mai đã được nhận học bổng.
S Nam có điểm trung bình 8,5 nên chắc chắn Nam không được nhận học bổng. | Thông báo không nói gì về học sinh có điểm dưới 9,0.

> Cho các câu: (1) “$\sqrt2$ là số vô tỉ”; (2) “$x+3=5$”; (3) “Hà Nội là thủ đô của Việt Nam”; (4) “Mấy giờ rồi?”; (5) “$3+4=8$”. Có bao nhiêu câu là mệnh đề?
# 3 | câu
= Các câu (1), (3), (5) là mệnh đề. Câu (2) là mệnh đề chứa biến, câu (4) là câu hỏi.
> Cho mệnh đề chứa biến $P(x)$: “$2x^2-7x+3=0$”. Tổng các giá trị thực của $x$ để $P(x)$ là mệnh đề đúng bằng bao nhiêu?
# 3,5 |
= Phương trình có hai nghiệm $x=3$ và $x=\dfrac12$, tổng bằng 3,5.
> Có bao nhiêu số nguyên dương $n$ nhỏ hơn 30 để mệnh đề “$n$ chia hết cho 4 hoặc $n$ chia hết cho 6” đúng?
# 9 | số
= Có 7 bội của 4 (từ 4 đến 28), 4 bội của 6 (từ 6 đến 24), trong đó 12 và 24 được tính hai lần. Vậy có $7+4-2=9$ số.
> Tìm số nguyên $m$ lớn nhất để mệnh đề “$\forall x\in\R,\ x^2-6x+10\ge m$” đúng.
# 1 |
= $x^2-6x+10=(x-3)^2+1\ge 1$, dấu bằng khi $x=3$. Do đó cần $m\le 1$.

=== 2
? [NB] Cho tập hợp $A=\{x\in\N\mid x<4\}$. Viết $A$ bằng cách liệt kê các phần tử.
+ $A=\{0;1;2;3\}$
- $A=\{1;2;3\}$
- $A=\{0;1;2;3;4\}$
- $A=\{1;2;3;4\}$
= Tập hợp $\N$ có số 0, và 4 không nhỏ hơn 4.
? [NB] Cho $A=\{1;2;3;5\}$ và $B=\{2;3;4\}$. Tập hợp $A\cup B$ là
+ $\{1;2;3;4;5\}$
- $\{2;3\}$
- $\{1;5\}$
- $\{4\}$
= Hợp gồm các phần tử thuộc $A$ hoặc thuộc $B$. Tập hợp $\{2;3\}$ là $A\cap B$, $\{1;5\}$ là $A\setminus B$, $\{4\}$ là $B\setminus A$.
? [NB] Tập hợp $\{x\in\R\mid -2\le x<3\}$ được viết là
+ $[-2;3)$
- $(-2;3]$
- $[-2;3]$
- $(-2;3)$
= Dấu “$\le$” ứng với ngoặc vuông, dấu “$<$” ứng với ngoặc tròn.
? [NB] Phần tô đậm trong biểu đồ Ven ở hình bên biểu diễn tập hợp nào?
@ venhieu
+ $A\setminus B$
- $B\setminus A$
- $A\cap B$
- $A\cup B$
= Phần tô đậm gồm các phần tử thuộc $A$ nhưng không thuộc $B$.
? [NB] Khẳng định nào sau đây đúng?
+ $\N\subset\Z$
- $\Z\subset\N$
- $\Q\subset\Z$
- $\R\subset\Q$
= Ta có $\N\subset\Z\subset\Q\subset\R$.
? [NB] Phần không bị gạch trên trục số ở hình bên biểu diễn tập hợp nào?
@ trucso
+ $(-2;3]$
- $[-2;3)$
- $(-2;3)$
- $[-2;3]$
= Dấu ngoặc tròn tại −2 cho biết không lấy −2; dấu ngoặc vuông tại 3 cho biết có lấy 3.
? [TH] Cho $A=(-3;2]$ và $B=[0;5)$. Tập hợp $A\cap B$ là
+ $[0;2]$
- $(0;2)$
- $[0;2)$
- $(-3;5)$
= Cần $x\ge 0$ (từ $B$) và $x\le 2$ (từ $A$).
? [TH] Cho $A=[-1;4)$. Phần bù của $A$ trong $\R$ là
+ $(-\infty;-1)\cup[4;+\infty)$
- $(-\infty;-1]\cup(4;+\infty)$
- $(-\infty;-1)\cup(4;+\infty)$
- $(-\infty;-1]\cup[4;+\infty)$
= $-1\in A$ nên không thuộc phần bù; $4\notin A$ nên thuộc phần bù.
? [TH] Tập hợp $\{a;b;c;d\}$ có bao nhiêu tập con?
+ 16
- 4
- 8
- 15
= Tập hợp có $n$ phần tử có $2^n$ tập con, tính cả tập rỗng và chính nó: $2^4=16$.
? [TH] Cho $A=\{x\in\R\mid x^2-5x+6=0\}$ và $B=\{x\in\N\mid x\le 2\}$. Tập hợp $B\setminus A$ là
+ $\{0;1\}$
- $\{3\}$
- $\{2\}$
- $\{0;1;3\}$
= $A=\{2;3\}$, $B=\{0;1;2\}$. Bỏ khỏi $B$ phần tử 2.
? [TH] Tập hợp $\{x\in\Z\mid |x-1|\le 3\}$ có bao nhiêu phần tử?
+ 7
- 4
- 5
- 6
= $-3\le x-1\le 3$ nên $-2\le x\le 4$. Có 7 số nguyên.
? [VD] Lớp 10A có 42 học sinh, trong đó 22 bạn thích bóng đá, 18 bạn thích cầu lông và 7 bạn thích cả hai môn. Số bạn không thích môn nào trong hai môn là
+ 9
- 2
- 16
- 33
= Số bạn thích ít nhất một môn là $22+18-7=33$. Còn lại $42-33=9$ bạn.
? [VD] Cho $A=(m;m+3)$ và $B=[2;7]$. Tất cả các giá trị của $m$ để $A\subset B$ là
+ $2\le m\le 4$
- $2<m<4$
- $2\le m\le 7$
- $m\ge 2$
= Cần $m\ge 2$ và $m+3\le 7$. Lấy được dấu bằng vì hai đầu mút không thuộc $A$.
? [VD] Cho $A=(-\infty;2m-1)$ và $B=[5;+\infty)$. Điều kiện của $m$ để $A\cap B=\varnothing$ là
+ $m\le 3$
- $m<3$
- $m\ge 3$
- $m>3$
= Cần $2m-1\le 5$. Khi $m=3$ thì $A=(-\infty;5)$ vẫn không có phần tử chung với $B$.

! Cho hai tập hợp $A=[-2;4)$ và $B=(1;+\infty)$.
S $A\cup B=(-2;+\infty)$. | $-2\in A$ nên $A\cup B=[-2;+\infty)$.
D $A\cap B=(1;4)$. | Các số vừa lớn hơn 1 vừa nhỏ hơn 4.
D $A\setminus B=[-2;1]$. | Bỏ khỏi $A$ các số lớn hơn 1; số 1 không thuộc $B$ nên được giữ lại.
S $C_{\R}B=(-\infty;1)$. | $1\notin B$ nên $C_{\R}B=(-\infty;1]$.
! Lớp 10C có 45 học sinh, trong đó 25 bạn đăng kí câu lạc bộ Toán, 22 bạn đăng kí câu lạc bộ Văn và 6 bạn không đăng kí câu lạc bộ nào trong hai câu lạc bộ này.
D Có 39 bạn đăng kí ít nhất một câu lạc bộ. | $45-6=39$.
D Có 8 bạn đăng kí cả hai câu lạc bộ. | $25+22-39=8$.
S Có 25 bạn chỉ đăng kí câu lạc bộ Toán. | Phải trừ những bạn đăng kí cả hai: $25-8=17$.
S Có 39 bạn đăng kí đúng một câu lạc bộ. | 39 là số bạn đăng kí ít nhất một câu lạc bộ. Đăng kí đúng một: $(25-8)+(22-8)=31$ bạn.
! Cho $A=\{x\in\R\mid (x^2-1)(x-3)=0\}$ và $B=\{x\in\N\mid x<4\}$.
D Tập hợp $A$ có 3 phần tử. | $A=\{-1;1;3\}$.
S $A\subset B$. | $-1\in A$ nhưng $-1\notin B$.
D $A\cap B=\{1;3\}$. | $B=\{0;1;2;3\}$.
S Có đúng 2 tập hợp $X$ thoả mãn $A\cap B\subset X\subset B$. | $X$ gồm 1; 3 và một tập con tuỳ ý của $\{0;2\}$ nên có $2^2=4$ tập hợp.

> Cho $A=[-3;5]$ và $B=(1;8)$. Có bao nhiêu số nguyên thuộc $A\cap B$?
# 4 | số
= $A\cap B=(1;5]$, gồm các số nguyên 2; 3; 4; 5.
> Trong 50 học sinh có 28 bạn học tốt Toán, 25 bạn học tốt Lí, 20 bạn học tốt Hoá; 12 bạn học tốt cả Toán và Lí, 10 bạn học tốt cả Lí và Hoá, 9 bạn học tốt cả Toán và Hoá, 5 bạn học tốt cả ba môn. Có bao nhiêu bạn không học tốt môn nào trong ba môn?
# 3 | bạn
= Số bạn học tốt ít nhất một môn là $28+25+20-12-10-9+5=47$. Còn lại $50-47=3$ bạn.
> Cho $A=[m;m+2]$ và $B=(1;6)$. Có bao nhiêu số nguyên $m$ để $A\cap B\ne\varnothing$?
# 6 | số
= Cần $m+2>1$ và $m<6$, tức là $-1<m<6$. Các số nguyên là 0; 1; 2; 3; 4; 5.
> Tập hợp $\{1;2;3;4;5;6\}$ có bao nhiêu tập con gồm đúng hai phần tử?
# 15 | tập con
= Mỗi phần tử ghép với 5 phần tử khác, mỗi cặp được đếm hai lần: $\dfrac{6.5}{2}=15$.
> Cho $A=(-\infty;2m-3]$ và $B=(4;+\infty)$. Tìm giá trị nhỏ nhất của $m$ để $A\cup B=\R$.
# 3,5 |
= Cần $2m-3\ge 4$, tức là $m\ge 3,5$.

=== 3
? [NB] Bất phương trình nào sau đây là bất phương trình bậc nhất hai ẩn?
+ $2x-3y\le 5$
- $x^2+y>1$
- $xy-2<0$
- $\dfrac1x+y\ge 3$
= Bất phương trình bậc nhất hai ẩn có dạng $ax+by\le c$ (hoặc $<$, $>$, $\ge$) với $a,b$ không đồng thời bằng 0.
? [NB] Cặp số nào sau đây là nghiệm của bất phương trình $x-2y<3$?
+ $(1;0)$
- $(4;0)$
- $(5;0)$
- $(3;-1)$
= $1-2.0=1<3$. Các cặp còn lại cho giá trị 4; 5; 5, đều không nhỏ hơn 3.
? [NB] Điểm nào sau đây **không** thuộc miền nghiệm của bất phương trình $3x+y\ge 2$?
+ $(0;0)$
- $(1;0)$
- $(0;2)$
- $(2;-1)$
= $3.0+0=0$, nhỏ hơn 2. Ba điểm còn lại cho giá trị 3; 2; 5.
? [NB] Miền nghiệm của bất phương trình $x+y\le 2$ là nửa mặt phẳng có bờ $d:x+y=2$ và
+ chứa gốc toạ độ $O$, kể cả bờ $d$.
- chứa gốc toạ độ $O$, không kể bờ $d$.
- không chứa gốc toạ độ $O$, kể cả bờ $d$.
- không chứa gốc toạ độ $O$, không kể bờ $d$.
= $0+0\le 2$ đúng nên miền nghiệm chứa $O$. Bất phương trình có dấu bằng nên lấy cả bờ.
? [TH] Phần không bị gạch (kể cả bờ) ở hình bên là miền nghiệm của bất phương trình nào?
@ mien1
+ $x+2y\le 4$
- $x+2y\ge 4$
- $2x+y\le 4$
- $2x+y\ge 4$
= Bờ đi qua $(4;0)$ và $(0;2)$ nên có phương trình $x+2y=4$. Miền nghiệm chứa $O$ và $0\le 4$ nên chọn dấu “$\le$”.
? [TH] Mỗi chiếc bút giá 5 nghìn đồng, mỗi quyển vở giá 12 nghìn đồng. An có 100 nghìn đồng và mua $x$ chiếc bút, $y$ quyển vở. Điều kiện của $x$ và $y$ để An đủ tiền là
+ $5x+12y\le 100$
- $5x+12y\ge 100$
- $12x+5y\le 100$
- $17(x+y)\le 100$
= Tổng số tiền $5x+12y$ (nghìn đồng) không vượt quá 100.
? [TH] Điểm nào sau đây thuộc miền nghiệm của bất phương trình $2x-y>0$?
+ $(1;1)$
- $(0;0)$
- $(-1;0)$
- $(1;3)$
= $2.1-1=1>0$. Điểm $O$ nằm trên bờ nên không thuộc miền nghiệm vì bất phương trình không có dấu bằng.
? [TH] Cặp số $(m;1)$ là nghiệm của bất phương trình $2x-3y\le 5$ khi
+ $m\le 4$
- $m\ge 4$
- $m<4$
- $m\le 1$
= $2m-3\le 5$ khi $m\le 4$.
? [TH] Đường thẳng $d$ đi qua $A(2;0)$ và $B(0;-3)$. Nửa mặt phẳng bờ $d$ chứa gốc toạ độ (kể cả bờ) là miền nghiệm của bất phương trình
+ $3x-2y\le 6$
- $3x-2y\ge 6$
- $3x+2y\le 6$
- $2x-3y\le 6$
= $d$ có phương trình $3x-2y=6$. Tại $O$: $0\le 6$ nên chọn dấu “$\le$”.
? [VD] Có bao nhiêu cặp số tự nhiên $(x;y)$ là nghiệm của bất phương trình $x+2y\le 4$?
+ 9
- 5
- 6
- 8
= $y=0$ có 5 giá trị của $x$; $y=1$ có 3 giá trị; $y=2$ có 1 giá trị. Tổng cộng 9 cặp.
? [VD] Mỗi lượt quảng cáo trên đài phát thanh tốn 2 triệu đồng, trên truyền hình tốn 8 triệu đồng. Công ty chi không quá 60 triệu đồng và đã đặt 12 lượt trên đài phát thanh. Số lượt quảng cáo trên truyền hình nhiều nhất là
+ 4
- 3
- 5
- 7
= $2.12+8y\le 60$ nên $y\le 4,5$. Số lượt là số tự nhiên nên nhiều nhất là 4.
? [VD] Tất cả các giá trị của $m$ để điểm $M(1;m)$ và gốc toạ độ $O$ nằm khác phía đối với đường thẳng $2x+y-5=0$ là
+ $m>3$
- $m<3$
- $m>-3$
- $m<-3$
= Tại $O$ biểu thức $2x+y-5$ bằng $-5<0$, nên tại $M$ cần $2+m-5>0$, tức là $m>3$.

! Để gói bánh chưng, người ta mua $x$ kg gạo nếp giá 30 nghìn đồng/kg và $y$ kg đậu xanh giá 50 nghìn đồng/kg, với số tiền không quá 1,5 triệu đồng.
D Điều kiện về tiền là $3x+5y\le 150$. | $30x+50y\le 1500$, chia hai vế cho 10.
S Nếu mua 30 kg gạo nếp thì mua được nhiều nhất 15 kg đậu xanh. | $5y\le 150-90=60$ nên $y\le 12$.
D Có thể mua 20 kg gạo nếp và 18 kg đậu xanh. | $3.20+5.18=150$, vừa đủ tiền.
D Nếu chỉ mua gạo nếp thì mua được nhiều nhất 50 kg. | $3x\le 150$ nên $x\le 50$.
! Cho bất phương trình $x-2y+4>0$ có miền nghiệm $D$.
S Đường thẳng $x-2y+4=0$ nằm trong $D$. | Bất phương trình không có dấu bằng nên bờ không thuộc miền nghiệm.
D Gốc toạ độ $O$ thuộc $D$. | $0-0+4=4>0$.
D Điểm $A(-2;0)$ thuộc $D$. | $-2-0+4=2>0$.
S Mọi điểm trên trục $Oy$ đều thuộc $D$. | Chẳng hạn điểm $(0;3)$ cho $-6+4=-2<0$.

> Điểm $M(m;2)$ nằm trên bờ của miền nghiệm bất phương trình $3x-4y\le 7$. Tìm $m$.
# 5 |
= $3m-8=7$ nên $m=5$.
> Có bao nhiêu cặp số nguyên dương $(x;y)$ là nghiệm của bất phương trình $2x+3y\le 12$?
# 8 | cặp
= $x=1$: $y\le 3$ (3 cặp); $x=2$: 2 cặp; $x=3$: 2 cặp; $x=4$: 1 cặp. Tổng cộng 8 cặp.
> Bờ của miền nghiệm bất phương trình $2x+5y\le 20$ cắt trục $Ox$ tại $A$ và cắt trục $Oy$ tại $B$. Tính diện tích tam giác $OAB$.
# 20 |
= $A(10;0)$, $B(0;4)$ nên $S=\dfrac12.10.4=20$.
> Cước gọi nội mạng là 1 nghìn đồng/phút, ngoại mạng là 2 nghìn đồng/phút. Nam muốn chi không quá 200 nghìn đồng mỗi tháng và đã gọi nội mạng 70 phút. Nam còn gọi ngoại mạng được nhiều nhất bao nhiêu phút?
# 65 | phút
= $70+2y\le 200$ nên $y\le 65$.

=== 4
? [NB] Hệ nào sau đây là hệ bất phương trình bậc nhất hai ẩn?
+ $\begin{cases}x+y\le 3\\ 2x-y>1\end{cases}$
- $\begin{cases}x^2+y\le 3\\ x-y>1\end{cases}$
- $\begin{cases}x+y\le 3\\ xy>1\end{cases}$
- $\begin{cases}x+y=3\\ x-y=1\end{cases}$
= Mọi bất phương trình trong hệ phải là bất phương trình bậc nhất hai ẩn. Hệ gồm $x+y=3$ và $x-y=1$ là hệ phương trình.
? [NB] Điểm nào sau đây thuộc miền nghiệm của hệ $\begin{cases}x+y\le 4\\ x-y\ge 0\end{cases}$?
+ $(2;1)$
- $(1;2)$
- $(4;1)$
- $(0;3)$
= $2+1=3\le 4$ và $2-1=1\ge 0$. Các điểm còn lại không thoả mãn ít nhất một bất phương trình.
? [NB] Miền nghiệm của hệ bất phương trình bậc nhất hai ẩn là
+ giao các miền nghiệm của các bất phương trình trong hệ.
- hợp các miền nghiệm của các bất phương trình trong hệ.
- miền nghiệm của bất phương trình đầu tiên.
- tập hợp giao điểm của các đường thẳng bờ.
= Nghiệm của hệ phải thoả mãn đồng thời mọi bất phương trình của hệ.
? [TH] Gốc toạ độ $O$ thuộc miền nghiệm của hệ nào sau đây?
+ $\begin{cases}x+y<2\\ x-2y>-1\end{cases}$
- $\begin{cases}x+y>2\\ x-2y>-1\end{cases}$
- $\begin{cases}x+y<2\\ x-2y<-1\end{cases}$
- $\begin{cases}x+y>0\\ x-2y>-1\end{cases}$
= Thay $x=0$, $y=0$: $0<2$ và $0>-1$ đều đúng.
? [TH] Miền tam giác không bị gạch (kể cả biên) ở hình bên là miền nghiệm của hệ nào?
@ mien2
+ $\begin{cases}x\ge 0\\ y\ge 0\\ 2x+3y\le 6\end{cases}$
- $\begin{cases}x\ge 0\\ y\ge 0\\ 3x+2y\le 6\end{cases}$
- $\begin{cases}x\ge 0\\ y\ge 0\\ 2x+3y\ge 6\end{cases}$
- $\begin{cases}x\le 0\\ y\le 0\\ 2x+3y\le 6\end{cases}$
= Đường thẳng qua $(3;0)$ và $(0;2)$ là $2x+3y=6$. Miền nghiệm nằm ở góc phần tư thứ nhất và chứa $O$.
? [TH] Miền nghiệm $D$ (phần không bị gạch, kể cả biên) của một hệ bất phương trình được cho ở hình bên. Giá trị lớn nhất của $F=3x+2y$ trên $D$ là
@ mien3
+ 14
- 10
- 12
- 22
= Tính $F$ tại các đỉnh: $O(0;0)$ được 0; $(4;0)$ được 12; $(2;4)$ được 14; $(0;5)$ được 10.
? [TH] Miền nghiệm $D$ (phần không bị gạch, kể cả biên) của một hệ bất phương trình được cho ở hình bên. Giá trị nhỏ nhất của $F=x-y$ trên $D$ là
@ mien3
+ −5
- −2
- 0
- 4
= Tính $F$ tại các đỉnh: $(0;0)$ được 0; $(4;0)$ được 4; $(2;4)$ được −2; $(0;5)$ được −5.
? [TH] Mỗi tuần Hoa tự học Toán $x$ giờ và Văn $y$ giờ. Tổng thời gian không quá 10 giờ, Toán ít nhất 4 giờ, Văn ít nhất 2 giờ. Hệ điều kiện của $x$ và $y$ là
+ $\begin{cases}x+y\le 10\\ x\ge 4\\ y\ge 2\end{cases}$
- $\begin{cases}x+y\ge 10\\ x\ge 4\\ y\ge 2\end{cases}$
- $\begin{cases}x+y\le 10\\ x\le 4\\ y\le 2\end{cases}$
- $\begin{cases}x+y\le 10\\ x\ge 2\\ y\ge 4\end{cases}$
= “Không quá” là “$\le$”, “ít nhất” là “$\ge$”.
? [VD] Diện tích miền nghiệm của hệ $\begin{cases}x\ge 0\\ y\ge 0\\ x+2y\le 6\end{cases}$ là
+ 9
- 6
- 12
- 18
= Miền nghiệm là tam giác có các đỉnh $(0;0)$, $(6;0)$, $(0;3)$ nên $S=\dfrac12.6.3=9$.
? [VD] Mỗi chiếc bàn cần 3 giờ đóng và 1 giờ sơn, mỗi chiếc ghế cần 1 giờ đóng và 1 giờ sơn. Mỗi ngày xưởng có tối đa 18 giờ đóng và 10 giờ sơn. Mỗi bàn lãi 200 nghìn đồng, mỗi ghế lãi 100 nghìn đồng. Tiền lãi lớn nhất mỗi ngày là
+ 1,4 triệu đồng.
- 1,0 triệu đồng.
- 1,2 triệu đồng.
- 2,0 triệu đồng.
= Điều kiện: $3x+y\le 18$, $x+y\le 10$, $x\ge 0$, $y\ge 0$. Tại các đỉnh $(6;0)$, $(4;6)$, $(0;10)$ tiền lãi là 1200; 1400; 1000 nghìn đồng.
? [VD] Mỗi gói thực phẩm A có 20 g đạm và 10 g chất xơ, giá 15 nghìn đồng. Mỗi gói B có 10 g đạm và 20 g chất xơ, giá 12 nghìn đồng. Cần ít nhất 100 g đạm và 80 g chất xơ. Số tiền ít nhất phải trả là
+ 84 nghìn đồng.
- 75 nghìn đồng.
- 96 nghìn đồng.
- 120 nghìn đồng.
= Điều kiện: $2x+y\ge 10$, $x+2y\ge 8$, $x\ge 0$, $y\ge 0$. Các đỉnh $(0;10)$, $(4;2)$, $(8;0)$ cho chi phí 120; 84; 120 nghìn đồng.
? [VD] Giá trị lớn nhất của $F=2x+y$ với $(x;y)$ thoả mãn $\begin{cases}x+y\le 5\\ x\ge 1\\ y\ge 2\end{cases}$ là
+ 8
- 4
- 6
- 10
= Miền nghiệm là tam giác có các đỉnh $(1;2)$, $(3;2)$, $(1;4)$. Giá trị của $F$ lần lượt là 4; 8; 6.

! Cho hệ bất phương trình $\begin{cases}x+y\le 6\\ x\ge 0\\ y\ge 1\end{cases}$ có miền nghiệm $D$.
S $D$ là một miền tứ giác. | $D$ là miền tam giác có các đỉnh $(0;1)$, $(5;1)$, $(0;6)$.
D Điểm $(2;3)$ thuộc $D$. | $2+3=5\le 6$, $2\ge 0$, $3\ge 1$.
D Diện tích của $D$ bằng 12,5. | $S=\dfrac12.5.5=12,5$.
S Giá trị lớn nhất của $F=x+2y$ trên $D$ bằng 11. | Tại đỉnh $(0;6)$, $F=12$.
! Một hộ có 8 sào đất để trồng $x$ sào cà chua và $y$ sào dưa chuột. Mỗi sào cà chua cần 20 công, lãi 3 triệu đồng; mỗi sào dưa chuột cần 30 công, lãi 4 triệu đồng. Tổng số công không quá 180.
D Điều kiện về số công là $2x+3y\le 18$. | $20x+30y\le 180$, chia hai vế cho 10.
D Điểm $(6;2)$ là một đỉnh của miền nghiệm. | Đó là giao điểm của $x+y=8$ và $2x+3y=18$.
S Nếu chỉ trồng dưa chuột thì lãi được nhiều nhất 32 triệu đồng. | Số công chỉ đủ cho $y\le 6$ sào nên lãi nhiều nhất $4.6=24$ triệu đồng.
D Tiền lãi lớn nhất là 26 triệu đồng. | Tại $(6;2)$: $3.6+4.2=26$, lớn hơn tại $(8;0)$ và $(0;6)$, đều bằng 24.
! Hình bên là miền nghiệm $D$ (phần không bị gạch, kể cả biên) của hệ gồm $x\ge 0$, $y\ge 0$, $2x+y\le 8$, $x+2y\le 10$.
@ mien3
D Điểm $(2;4)$ là một đỉnh của $D$. | $2.2+4=8$ và $2+2.4=10$.
S Điểm $(3;3)$ thuộc $D$. | $2.3+3=9>8$.
D Giá trị nhỏ nhất của $F=x+y$ trên $D$ bằng 0. | Đạt được tại $O(0;0)$ vì $x\ge 0$, $y\ge 0$.
S Giá trị lớn nhất của $F=x+y$ trên $D$ bằng 5. | Tại $(2;4)$, $F=6$.

> Tìm giá trị lớn nhất của $F=4x+3y$ với $(x;y)$ thoả mãn $\begin{cases}0\le x\le 4\\ y\ge 0\\ x+y\le 6\end{cases}$.
# 22 |
= Các đỉnh: $(0;0)$, $(4;0)$, $(4;2)$, $(0;6)$ cho $F$ bằng 0; 16; 22; 18.
> Tính diện tích miền nghiệm của hệ $\begin{cases}x\ge 0\\ 0\le y\le 3\\ x+y\le 5\end{cases}$.
# 10,5 |
= Miền nghiệm là hình thang có các đỉnh $(0;0)$, $(5;0)$, $(2;3)$, $(0;3)$: $S=\dfrac{(5+2).3}{2}=10,5$.
> Bác Nam cần ít nhất 12 kg đạm và 9 kg lân để bón ruộng. Mỗi bao phân loại I chứa 3 kg đạm và 1 kg lân, giá 80 nghìn đồng. Mỗi bao loại II chứa 1 kg đạm và 2 kg lân, giá 60 nghìn đồng. Bác Nam phải chi ít nhất bao nhiêu nghìn đồng?
# 420 | nghìn đồng
= Điều kiện: $3x+y\ge 12$, $x+2y\ge 9$, $x\ge 0$, $y\ge 0$. Các đỉnh $(0;12)$, $(3;3)$, $(9;0)$ cho chi phí 720; 420; 720 nghìn đồng.
> Có bao nhiêu điểm có toạ độ nguyên thuộc miền nghiệm của hệ $\begin{cases}x>0\\ y>0\\ x+y<5\end{cases}$?
# 6 | điểm
= Cần $x$, $y$ nguyên dương và $x+y\le 4$: $x=1$ có 3 điểm, $x=2$ có 2 điểm, $x=3$ có 1 điểm. Tổng cộng $3+2+1=6$ điểm.
> Mỗi chiếc bánh A cần 100 g bột và 50 g đường, lãi 5 nghìn đồng. Mỗi chiếc bánh B cần 100 g bột và 100 g đường, lãi 8 nghìn đồng. Cửa hàng có 3 kg bột và 2 kg đường. Tiền lãi lớn nhất là bao nhiêu nghìn đồng?
# 180 | nghìn đồng
= Điều kiện: $x+y\le 30$, $x+2y\le 40$, $x\ge 0$, $y\ge 0$. Các đỉnh $(30;0)$, $(20;10)$, $(0;20)$ cho tiền lãi 150; 180; 160 nghìn đồng.

=== 5
? [NB] Đẳng thức nào sau đây đúng với mọi góc $\alpha$ mà $0°<\alpha<90°$?
+ $\sin(180°-\alpha)=\sin\alpha$
- $\sin(180°-\alpha)=-\sin\alpha$
- $\cos(180°-\alpha)=\cos\alpha$
- $\tan(180°-\alpha)=\tan\alpha$
= Hai góc bù nhau có sin bằng nhau; côsin, tang, côtang đối nhau.
? [NB] Giá trị của $\cos 120°$ là
+ $-\dfrac12$
- $\dfrac12$
- $-\dfrac{\sqrt3}{2}$
- $\dfrac{\sqrt3}{2}$
= Hai góc bù nhau có côsin đối nhau: $\cos 120°=-\cos 60°=-\dfrac12$.
? [NB] Nếu $\alpha$ là góc tù thì
+ $\sin\alpha>0$ và $\cos\alpha<0$.
- $\sin\alpha<0$ và $\cos\alpha>0$.
- $\sin\alpha>0$ và $\cos\alpha>0$.
- $\sin\alpha<0$ và $\cos\alpha<0$.
= Điểm $M$ trên nửa đường tròn đơn vị ứng với góc tù có tung độ dương, hoành độ âm.
? [NB] Trên nửa đường tròn đơn vị, điểm $M(x_0;y_0)$ ứng với góc $\alpha$ như hình bên. Khẳng định nào đúng?
@ nuadt
+ $\sin\alpha=y_0$
- $\sin\alpha=x_0$
- $\cos\alpha=y_0$
- $\tan\alpha=\dfrac{x_0}{y_0}$
= Theo định nghĩa, $\cos\alpha=x_0$, $\sin\alpha=y_0$, $\tan\alpha=\dfrac{y_0}{x_0}$ với $x_0\ne 0$.
? [NB] Giá trị của $\tan 135°$ là
+ $-1$
- $1$
- $-\sqrt3$
- $-\dfrac{\sqrt3}{3}$
= Hai góc bù nhau có tang đối nhau: $\tan 135°=-\tan 45°=-1$.
? [TH] Cho $\cos\alpha=-\dfrac45$ với $0°\le\alpha\le 180°$. Giá trị của $\sin\alpha$ là
+ $\dfrac35$
- $-\dfrac35$
- $\dfrac15$
- $\dfrac{9}{25}$
= $\sin^2\alpha=1-\dfrac{16}{25}=\dfrac{9}{25}$ và $\sin\alpha\ge 0$ nên $\sin\alpha=\dfrac35$.
? [TH] Cho $\sin\alpha=\dfrac13$ và $90°<\alpha<180°$. Giá trị của $\cos\alpha$ là
+ $-\dfrac{2\sqrt2}{3}$
- $\dfrac{2\sqrt2}{3}$
- $-\dfrac23$
- $\dfrac23$
= $\cos^2\alpha=1-\sin^2\alpha=1-\dfrac19=\dfrac89$. Góc $\alpha$ tù nên $\cos\alpha<0$, do đó $\cos\alpha=-\dfrac{2\sqrt2}{3}$.
? [TH] Giá trị của biểu thức $\sin^2 35°+\sin^2 55°$ là
+ $1$
- $0$
- $2$
- $\dfrac12$
= $\sin 55°=\cos 35°$ nên biểu thức bằng $\sin^2 35°+\cos^2 35°=1$.
? [TH] Giá trị của biểu thức $\cos 25°+\cos 155°$ là
+ $0$
- $1$
- $-1$
- $2\cos 25°$
= Hai góc $25°$ và $155°$ bù nhau nên $\cos 155°=-\cos 25°$. Tổng của hai số đối nhau bằng 0.
? [TH] Góc $\alpha$ tù có $\sin\alpha=\dfrac{\sqrt3}{2}$. Số đo của $\alpha$ là
+ $120°$
- $60°$
- $135°$
- $150°$
= $\sin 60°=\sin 120°=\dfrac{\sqrt3}{2}$ và $\alpha$ tù nên $\alpha=120°$.
? [TH] Đẳng thức nào sau đây đúng với mọi tam giác $ABC$?
+ $\sin(A+B)=\sin C$
- $\cos(A+B)=\cos C$
- $\sin(A+B)=\cos C$
- $\sin(A+B)=-\sin C$
= $A+B=180°-C$ nên $\sin(A+B)=\sin C$ và $\cos(A+B)=-\cos C$.
? [VD] Cho $\tan\alpha=3$. Giá trị của $P=\dfrac{2\sin\alpha-\cos\alpha}{\sin\alpha+\cos\alpha}$ là
+ $\dfrac54$
- $\dfrac74$
- $\dfrac52$
- $\dfrac12$
= Chia cả tử và mẫu cho $\cos\alpha$: $P=\dfrac{2\tan\alpha-1}{\tan\alpha+1}=\dfrac54$.
? [VD] Cho góc tù $\alpha$ có $\sin\alpha=\dfrac{5}{13}$. Giá trị của $\tan\alpha$ là
+ $-\dfrac{5}{12}$
- $\dfrac{5}{12}$
- $-\dfrac{12}{5}$
- $-\dfrac{5}{13}$
= $\cos\alpha=-\sqrt{1-\dfrac{25}{169}}=-\dfrac{12}{13}$ nên $\tan\alpha=-\dfrac{5}{12}$.

! Cho góc $\alpha$ với $0°<\alpha<180°$ và $\cos\alpha=-\dfrac13$.
D $\alpha$ là góc tù. | Côsin âm nên $90°<\alpha<180°$.
S $\sin\alpha=\dfrac23$. | $\sin^2\alpha=1-\dfrac19=\dfrac89$ nên $\sin\alpha=\dfrac{2\sqrt2}{3}$.
D $\tan\alpha=-2\sqrt2$. | $\tan\alpha=\dfrac{2\sqrt2}{3}:\left(-\dfrac13\right)=-2\sqrt2$.
S $\cos(180°-\alpha)=-\dfrac13$. | Hai góc bù nhau có côsin đối nhau nên $\cos(180°-\alpha)=\dfrac13$.
! Cho góc nhọn $\alpha$ có $\tan\alpha=2$.
S $\cos\alpha<0$. | Góc nhọn có mọi giá trị lượng giác dương.
D $\cos\alpha=\dfrac{\sqrt5}{5}$. | $\dfrac{1}{\cos^2\alpha}=1+\tan^2\alpha=5$ và $\cos\alpha>0$.
S $\sin\alpha=\dfrac{\sqrt5}{5}$. | $\sin\alpha=\tan\alpha\cos\alpha=\dfrac{2\sqrt5}{5}$.
D $\cot(180°-\alpha)=-\dfrac12$. | $\cot(180°-\alpha)=-\cot\alpha=-\dfrac{1}{\tan\alpha}$.

> Tính giá trị của $P=4\sin 30°-2\cos 120°+\tan 45°$.
# 4 |
= Thay $\sin 30°=\dfrac12$, $\cos 120°=-\dfrac12$, $\tan 45°=1$: $P=4.\dfrac12-2.\left(-\dfrac12\right)+1=2+1+1=4$.
> Cho góc tù $\alpha$ có $\sin\alpha=0,6$. Tính $\cos\alpha$.
# −0,8 |
= $\cos^2\alpha=1-0,36=0,64$ và $\cos\alpha<0$ nên $\cos\alpha=-0,8$.
> Cho $\tan\alpha=2$. Tính $\dfrac{\sin\alpha+3\cos\alpha}{2\sin\alpha-\cos\alpha}$ (làm tròn kết quả đến hàng phần trăm).
# 1,67 |
= Chia tử và mẫu cho $\cos\alpha$: $\dfrac{2+3}{4-1}=\dfrac53\approx 1,67$.
> Tính giá trị của $\cos^2 10°+\cos^2 80°+\cos^2 45°$.
# 1,5 |
= $\cos 80°=\sin 10°$ nên $\cos^2 10°+\cos^2 80°=\cos^2 10°+\sin^2 10°=1$. Cộng thêm $\cos^2 45°=0,5$ được 1,5.

=== 6
? [NB] Tam giác $ABC$ có $BC=a$, $CA=b$, $AB=c$. Khẳng định nào sau đây đúng?
+ $a^2=b^2+c^2-2bc\cos A$
- $a^2=b^2+c^2+2bc\cos A$
- $a^2=b^2+c^2-bc\cos A$
- $a^2=b^2+c^2-2bc\sin A$
= Đây là định lí côsin.
? [NB] Tam giác $ABC$ có $BC=a$ và bán kính đường tròn ngoại tiếp $R$. Khẳng định nào sau đây đúng?
+ $\dfrac{a}{\sin A}=2R$
- $\dfrac{a}{\sin A}=R$
- $a\sin A=2R$
- $\dfrac{a}{\cos A}=2R$
= Định lí sin: $\dfrac{a}{\sin A}=\dfrac{b}{\sin B}=\dfrac{c}{\sin C}=2R$.
? [NB] Tam giác $ABC$ có $BC=a$, $CA=b$, $AB=c$. Diện tích $S$ của tam giác là
+ $S=\dfrac12bc\sin A$
- $S=bc\sin A$
- $S=\dfrac12bc\cos A$
- $S=\dfrac12ab\sin A$
= Diện tích bằng nửa tích hai cạnh với sin của góc xen giữa. Góc $A$ xen giữa hai cạnh $b$ và $c$.
? [TH] Tam giác $ABC$ có $AB=5$, $AC=8$, $\widehat{BAC}=60°$. Độ dài cạnh $BC$ là
+ $7$
- $\sqrt{89}$
- $\sqrt{129}$
- $49$
= $BC^2=25+64-2.5.8.\cos 60°=49$ nên $BC=7$.
? [TH] Tam giác $ABC$ có $BC=7$, $CA=5$, $AB=3$. Số đo góc $A$ là
+ $120°$
- $60°$
- $135°$
- $150°$
= Hệ quả của định lí côsin: $\cos A=\dfrac{CA^2+AB^2-BC^2}{2.CA.AB}=\dfrac{25+9-49}{2.5.3}=-\dfrac12$ nên $\widehat A=120°$.
? [TH] Tam giác $ABC$ có $\widehat A=30°$ và $BC=6$. Bán kính đường tròn ngoại tiếp tam giác là
+ $6$
- $3$
- $12$
- $6\sqrt3$
= Theo định lí sin, $\dfrac{BC}{\sin A}=2R$ nên $R=\dfrac{BC}{2\sin A}=\dfrac{6}{2.\frac12}=6$.
? [TH] Diện tích tam giác có ba cạnh 13; 14; 15 là
+ 84
- 21
- 42
- 168
= $p=21$ nên $S=\sqrt{21.8.7.6}=\sqrt{7056}=84$.
? [TH] Tam giác $ABC$ có $\widehat A=45°$, $\widehat B=60°$, $BC=4$. Độ dài cạnh $AC$ là
+ $2\sqrt6$
- $2\sqrt3$
- $4\sqrt6$
- $\dfrac{4\sqrt6}{3}$
= Theo định lí sin, $\dfrac{AC}{\sin B}=\dfrac{BC}{\sin A}$ nên $AC=\dfrac{4\sin 60°}{\sin 45°}=2\sqrt6$.
? [TH] Tam giác có ba cạnh 4; 5; 6 là
+ tam giác nhọn.
- tam giác tù.
- tam giác vuông.
- tam giác cân.
= Cạnh lớn nhất bằng 6 và $6^2=36<4^2+5^2=41$ nên góc lớn nhất là góc nhọn.
? [TH] Bán kính đường tròn nội tiếp tam giác có ba cạnh 5; 12; 13 là
+ 2
- 3
- 4
- 6,5
= Tam giác vuông có $S=30$, $p=15$ nên $r=\dfrac Sp=2$.
? [VD] Tam giác $ABC$ có góc $A$ nhọn, $AB=4$, $AC=6$ và diện tích bằng $6\sqrt3$. Độ dài cạnh $BC$ là
+ $2\sqrt7$
- $2\sqrt{13}$
- $2\sqrt{19}$
- $28$
= Từ $S=\dfrac12AB.AC.\sin A$ suy ra $\sin A=\dfrac{12\sqrt3}{24}=\dfrac{\sqrt3}{2}$, mà $A$ nhọn nên $A=60°$. Định lí côsin: $BC^2=16+36-2.4.6.\cos 60°=28$ nên $BC=2\sqrt7$.
? [VD] Hai tàu cùng rời cảng theo hai hướng tạo với nhau góc $60°$, tốc độ lần lượt là 20 km/h và 30 km/h. Sau 2 giờ, khoảng cách giữa hai tàu gần nhất với giá trị nào?
+ 52,9 km
- 20,0 km
- 72,1 km
- 87,2 km
= Hai quãng đường là 40 km và 60 km. $d=\sqrt{40^2+60^2-2.40.60.\cos 60°}=\sqrt{2800}\approx 52,9$ km.
? [VD] Để đo khoảng cách từ $A$ đến gốc cây $C$ bên kia sông, người ta chọn điểm $B$ cùng bờ với $A$ và đo được $AB=50$ m, $\widehat{CAB}=45°$, $\widehat{CBA}=75°$ (hình bên). Khoảng cách $AC$ gần nhất với giá trị nào?
@ song
+ 55,8 m
- 40,8 m
- 44,8 m
- 68,3 m
= $\widehat C=60°$ nên $AC=\dfrac{AB\sin B}{\sin C}=\dfrac{50\sin 75°}{\sin 60°}\approx 55,8$ m.

! Cho tam giác $ABC$ có $AB=6$, $AC=10$ và $\widehat A=120°$.
D $BC=14$. | $BC^2=36+100-2.6.10.\left(-\dfrac12\right)=196$.
S Bán kính đường tròn ngoại tiếp tam giác bằng $14\sqrt3$. | $R=\dfrac{BC}{2\sin A}=\dfrac{14}{\sqrt3}=\dfrac{14\sqrt3}{3}$.
D Diện tích tam giác bằng $15\sqrt3$. | $S=\dfrac12.6.10.\sin 120°=15\sqrt3$.
S Độ dài đường cao kẻ từ $A$ bằng $\dfrac{15\sqrt3}{14}$. | $h_a=\dfrac{2S}{BC}=\dfrac{30\sqrt3}{14}=\dfrac{15\sqrt3}{7}$.
! Từ hai điểm $A$ và $B$ trên mặt đất cách nhau 40 m, người ta nhìn thấy đỉnh $C$ của một toà tháp dưới các góc nâng $30°$ và $60°$. Điểm $B$ nằm giữa $A$ và chân tháp $H$ (hình bên).
@ thap
D $\widehat{ACB}=30°$. | Góc ngoài tại $B$ của tam giác $ABC$ bằng $60°=30°+\widehat{ACB}$.
D $BC=40$ m. | Tam giác $ABC$ có $\widehat A=\widehat C=30°$ nên cân tại $B$.
S Chiều cao $CH$ của tháp bằng $40\sqrt3$ m. | $CH=BC\sin 60°=20\sqrt3\approx 34,6$ m.
D Điểm $B$ cách chân tháp 20 m. | $BH=BC\cos 60°=20$ m.
! Cho tam giác $ABC$ có $a=7$, $b=8$, $c=9$.
D Nửa chu vi của tam giác bằng 12. | $p=\dfrac{7+8+9}{2}=12$.
D $\cos A=\dfrac23$. | $\cos A=\dfrac{64+81-49}{2.8.9}=\dfrac{96}{144}=\dfrac23$.
S Diện tích tam giác bằng $24\sqrt5$. | $S=\sqrt{12.5.4.3}=\sqrt{720}=12\sqrt5$.
S Bán kính đường tròn nội tiếp bằng $2\sqrt5$. | $r=\dfrac Sp=\dfrac{12\sqrt5}{12}=\sqrt5$.

> Hình bình hành $ABCD$ có $AB=3$, $AD=5$, $\widehat{BAD}=60°$. Tính độ dài đường chéo $AC$.
# 7 |
= $BC=AD=5$ và $\widehat{ABC}=180°-60°=120°$. Định lí côsin trong tam giác $ABC$: $AC^2=9+25-2.3.5.\cos 120°=49$ nên $AC=7$.
> Tam giác $ABC$ có $\widehat B=40°$, $\widehat C=80°$, $BC=12$. Tính bán kính đường tròn ngoại tiếp tam giác (làm tròn đến hàng phần trăm).
# 6,93 |
= $\widehat A=60°$ nên $R=\dfrac{12}{2\sin 60°}=4\sqrt3\approx 6,93$.
> Một mảnh đất hình tam giác có hai cạnh dài 30 m và 40 m, góc xen giữa hai cạnh đó là $110°$. Diện tích mảnh đất là bao nhiêu mét vuông (làm tròn đến hàng đơn vị)?
# 564 | m²
= Diện tích bằng nửa tích hai cạnh với sin góc xen giữa: $S=\dfrac12.30.40.\sin 110°\approx 563,8$, làm tròn được 564 m².
> Một tàu đi từ $A$ đến $B$ dài 12 km, sau đó đổi hướng đi tiếp 15 km đến $C$, biết $\widehat{ABC}=100°$. Khoảng cách $AC$ là bao nhiêu kilômét (làm tròn đến hàng phần mười)?
# 20,8 | km
= $AC=\sqrt{12^2+15^2-2.12.15.\cos 100°}\approx\sqrt{431,5}\approx 20,8$ km.
> Tam giác $ABC$ có $AB=4$, $AC=6$, $BC=8$. Tính độ dài đường trung tuyến $AM$ (làm tròn đến hàng phần trăm).
# 3,16 |
= $AM^2=\dfrac{2(4^2+6^2)-8^2}{4}=10$ nên $AM=\sqrt{10}\approx 3,16$.
`);
