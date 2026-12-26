/* Câu hỏi chương VIII, IX. Cú pháp xem đầu tệp bank.js. */
themCauHoi(String.raw`
=== 23
? [NB] Một công việc được hoàn thành theo một trong hai phương án khác nhau. Phương án thứ nhất có $m$ cách, phương án thứ hai có $n$ cách. Số cách hoàn thành công việc là
+ $m+n$
- $m.n$
- $m^n$
- $m-n$
= Đây là quy tắc cộng. Quy tắc nhân dùng khi công việc gồm hai công đoạn liên tiếp.
? [NB] Lớp 10A có 18 nam và 20 nữ. Số cách chọn một bạn làm lớp trưởng là
+ 38
- 18
- 20
- 360
= Chọn một bạn nam hoặc một bạn nữ: $18+20=38$.
? [NB] Từ $A$ đến $B$ có 3 con đường, từ $B$ đến $C$ có 4 con đường (hình bên). Số cách đi từ $A$ đến $C$ qua $B$ là
@ duongdi
+ 12
- 7
- 64
- 81
= Hai công đoạn liên tiếp nên dùng quy tắc nhân: $3.4=12$.
? [NB] Nam có 2 chiếc áo và 3 chiếc quần. Sơ đồ hình cây ở hình bên mô tả các cách chọn một bộ gồm một áo và một quần. Số cách chọn là
@ cay
+ 6
- 3
- 5
- 8
= Đếm số nhánh cuối của sơ đồ: $2.3=6$.
? [TH] Có bao nhiêu số tự nhiên có hai chữ số khác nhau?
+ 81
- 72
- 90
- 100
= Chữ số hàng chục khác 0 có 9 cách chọn, chữ số hàng đơn vị khác chữ số hàng chục có 9 cách chọn.
? [TH] Từ các chữ số 1; 2; 3; 4; 5 lập được bao nhiêu số tự nhiên có ba chữ số?
+ 125
- 15
- 60
- 243
= Các chữ số được phép giống nhau nên có $5.5.5=125$ số.
? [TH] Một quán ăn có 4 món chính, 3 món tráng miệng và 5 loại đồ uống. Số cách chọn một suất gồm một món chính, một món tráng miệng và một đồ uống là
+ 60
- 12
- 20
- 27
= Chọn lần lượt món chính, món tráng miệng và đồ uống. Theo quy tắc nhân có $4.3.5=60$ cách.
? [TH] Mỗi mã sản phẩm gồm một chữ cái in hoa (trong 26 chữ cái tiếng Anh) và hai chữ số ở phía sau. Số mã khác nhau có thể tạo ra là
+ 2600
- 46
- 520
- 2340
= Chữ cái có 26 cách chọn, mỗi chữ số có 10 cách chọn. Theo quy tắc nhân có $26.10.10=2600$ mã.
? [VD] Từ các chữ số 0; 1; 2; 3; 4; 5 lập được bao nhiêu số chẵn có ba chữ số đôi một khác nhau?
+ 52
- 48
- 60
- 100
= Tận cùng bằng 0 có $5.4=20$ số. Tận cùng bằng 2 hoặc 4 có $2.4.4=32$ số, vì hàng trăm phải khác 0.
? [VD] Số 360 có bao nhiêu ước nguyên dương?
+ 24
- 6
- 10
- 12
= $360=2^3.3^2.5$ nên có $(3+1)(2+1)(1+1)=24$ ước.

! Từ các chữ số 1; 2; 3; 4; 5; 6 lập các số tự nhiên có ba chữ số.
S Lập được 216 số có các chữ số đôi một khác nhau. | $6.5.4=120$.
D Lập được 216 số. | $6.6.6=216$.
D Lập được 108 số lẻ. | Hàng đơn vị có 3 cách chọn: $6.6.3=108$.
D Lập được 60 số chẵn có các chữ số đôi một khác nhau. | Hàng đơn vị có 3 cách, hai hàng còn lại có $5.4$ cách: $3.5.4=60$.
! Từ nhà An đến nhà Bình có 4 con đường, từ nhà Bình đến trường có 3 con đường. Ngoài ra còn 2 con đường đi thẳng từ nhà An đến trường, không qua nhà Bình.
D Có 12 cách đi từ nhà An đến trường mà qua nhà Bình. | $4.3=12$.
S Có tất cả 9 cách đi từ nhà An đến trường. | $12+2=14$ cách.
D Nếu cả đi và về đều qua nhà Bình thì có 144 cách. | $12.12=144$.
D Nếu cả đi và về đều qua nhà Bình và không đi lại con đường nào đã đi thì có 72 cách. | Lúc về còn $2.3=6$ cách nên có $12.6=72$ cách.

> Có bao nhiêu số tự nhiên có ba chữ số và chia hết cho 5?
# 180 | số
= Hàng trăm có 9 cách, hàng chục có 10 cách, hàng đơn vị là 0 hoặc 5: $9.10.2=180$.
> Một giải bóng đá có 8 đội thi đấu vòng tròn hai lượt (hai đội bất kì gặp nhau đúng hai trận). Giải có tất cả bao nhiêu trận?
# 56 | trận
= Chọn đội chủ nhà có 8 cách, đội khách có 7 cách: $8.7=56$.
> Từ các chữ số 0; 1; 2; 3; 4 lập được bao nhiêu số tự nhiên có bốn chữ số đôi một khác nhau?
# 96 | số
= Hàng nghìn có 4 cách (khác 0), ba hàng sau có $4.3.2$ cách: $4.4.3.2=96$.
> Một nhóm có 5 nam và 4 nữ. Có bao nhiêu cách chọn một nhóm trưởng và một nhóm phó khác giới nhau?
# 40 | cách
= Trưởng nam, phó nữ có $5.4=20$ cách; trưởng nữ, phó nam có $4.5=20$ cách. Tổng cộng 40 cách.

=== 24
? [NB] Số cách xếp 5 học sinh thành một hàng dọc là
+ 120
- 5
- 24
- 25
= Mỗi cách xếp là một hoán vị của 5 học sinh nên có $P_5=5!=120$ cách.
? [NB] Công thức tính số tổ hợp chập $k$ của $n$ phần tử là
+ $C_n^k=\dfrac{n!}{k!(n-k)!}$
- $C_n^k=\dfrac{n!}{(n-k)!}$
- $C_n^k=\dfrac{n!}{k!}$
- $C_n^k=\dfrac{(n-k)!}{n!}$
= Công thức $\dfrac{n!}{(n-k)!}$ là số chỉnh hợp $A_n^k$.
? [NB] Giá trị của $A_7^2$ là
+ 42
- 14
- 21
- 49
= Chỉnh hợp chập 2 của 7 là tích của hai số giảm dần từ 7: $A_7^2=7.6=42$.
? [NB] Tình huống nào sau đây được đếm bằng số chỉnh hợp?
+ Chọn 3 bạn trong 10 bạn và trao giải nhất, nhì, ba.
- Chọn 3 bạn trong 10 bạn đi trồng cây.
- Chọn 2 quyển sách trong 7 quyển để mượn.
- Chọn 5 quả bóng trong một hộp có 9 quả.
= Khi trao giải nhất, nhì, ba thì thứ tự có ý nghĩa. Ba tình huống còn lại không xét thứ tự nên dùng tổ hợp.
? [TH] Số cách chọn 3 học sinh từ 10 học sinh để đi trực nhật là
+ 120
- 30
- 720
- 1000
= Chọn 3 bạn không kể thứ tự nên dùng tổ hợp: $C_{10}^3=\dfrac{10.9.8}{3!}=120$ cách.
? [TH] Một lớp có 30 học sinh. Số cách chọn một lớp trưởng, một lớp phó và một thư kí (ba bạn khác nhau) là
+ 24 360
- 90
- 4060
- 27 000
= Ba chức vụ khác nhau nên dùng chỉnh hợp: $A_{30}^3=30.29.28=24\,360$.
? [TH] Từ 6 điểm phân biệt, lập được bao nhiêu vectơ khác vectơ-không có điểm đầu và điểm cuối là hai trong 6 điểm đó?
+ 30
- 12
- 15
- 36
= Điểm đầu và điểm cuối có thứ tự nên có $A_6^2=30$ vectơ.
? [TH] Biết $C_n^2=45$. Giá trị của $n$ là
+ 10
- 9
- 11
- 90
= $\dfrac{n(n-1)}{2}=45$ nên $n(n-1)=90$, $n=10$.
? [VD] Số đường chéo của một đa giác lồi có 8 cạnh là
+ 20
- 28
- 40
- 56
= Nối hai đỉnh bất kì được $C_8^2=28$ đoạn thẳng, trong đó có 8 cạnh. Còn lại $28-8=20$ đường chéo.
? [VD] Số cách xếp 3 nam và 4 nữ thành một hàng ngang sao cho 4 bạn nữ đứng cạnh nhau là
+ 576
- 144
- 288
- 5040
= Coi 4 bạn nữ là một khối: xếp khối cùng 3 nam có $4!$ cách, xếp trong khối có $4!$ cách: $24.24=576$.
? [VD] Một nhóm có 6 nam và 5 nữ. Số cách chọn 4 bạn trong đó có đúng 2 nữ là
+ 150
- 25
- 300
- 330
= Chọn 2 nữ trong 5 nữ và 2 nam trong 6 nam: $C_5^2.C_6^2=10.15=150$ cách.

! Một nhóm có 7 nam và 5 nữ. Chọn 3 bạn từ nhóm này.
D Có 220 cách chọn 3 bạn bất kì. | $C_{12}^3=220$.
D Có 35 cách chọn 3 bạn đều là nam. | $C_7^3=35$.
S Có 155 cách chọn 3 bạn trong đó có ít nhất một bạn nữ. | $220-35=185$.
D Có 1320 cách chọn 3 bạn rồi phân công làm nhóm trưởng, nhóm phó và thư kí. | $A_{12}^3=12.11.10=1320$.
! Xếp 5 bạn A, B, C, D, E thành một hàng ngang.
D Có 120 cách xếp. | $5!=120$.
D Có 24 cách xếp để A đứng đầu hàng bên trái. | Xếp 4 bạn còn lại: $4!=24$.
S Có 24 cách xếp để A và B đứng cạnh nhau. | Coi A và B là một khối có $4!$ cách xếp, đổi chỗ A và B có $2!$ cách: $2!.4!=48$.
D Có 72 cách xếp để A và B không đứng cạnh nhau. | $120-48=72$.

> Trong một cuộc họp có 10 người, mỗi người bắt tay từng người khác đúng một lần. Có bao nhiêu cái bắt tay?
# 45 | cái
= Mỗi cái bắt tay ứng với một cách chọn 2 người trong 10 người: $C_{10}^2=\dfrac{10.9}{2}=45$.
> Trên giá có 5 quyển sách Toán và 4 quyển sách Văn khác nhau. Có bao nhiêu cách chọn 2 quyển Toán và 1 quyển Văn?
# 40 | cách
= Chọn 2 quyển Toán trong 5 quyển, rồi chọn 1 quyển Văn trong 4 quyển: $C_5^2.C_4^1=10.4=40$ cách.
> Từ các chữ số 1; 2; ...; 9 lập được bao nhiêu số có ba chữ số mà các chữ số tăng dần từ trái sang phải?
# 84 | số
= Mỗi cách chọn 3 chữ số khác nhau cho đúng một cách xếp tăng dần: $C_9^3=84$.
> Tìm số tự nhiên $n$ biết $A_n^2=72$.
# 9 |
= Theo công thức chỉnh hợp, $A_n^2=n(n-1)$. Tích hai số tự nhiên liên tiếp bằng $72=9.8$ nên $n=9$.
> Cho hai đường thẳng song song $a$ và $b$. Trên $a$ lấy 5 điểm, trên $b$ lấy 4 điểm. Có bao nhiêu tam giác có ba đỉnh lấy trong 9 điểm này?
# 70 | tam giác
= Hai đỉnh trên $a$ và một đỉnh trên $b$, hoặc ngược lại: $C_5^2.4+5.C_4^2=40+30=70$.

=== 25
? [NB] Khai triển $(a+b)^4$ có bao nhiêu số hạng?
+ 5
- 4
- 6
- 16
= Khai triển $(a+b)^n$ có $n+1$ số hạng.
? [NB] Hệ số của $a^3b^2$ trong khai triển $(a+b)^5$ là
+ 10
- 5
- 6
- 20
= Trong khai triển $(a+b)^5$, hệ số của $a^{5-k}b^k$ là $C_5^k$. Với $k=2$ được $C_5^2=10$.
? [NB] Khai triển $(x+1)^4$ được
+ $x^4+4x^3+6x^2+4x+1$
- $x^4+4x^3+4x^2+4x+1$
- $x^4+5x^3+10x^2+5x+1$
- $x^4+1$
= Các hệ số là $C_4^0;\,C_4^1;\,C_4^2;\,C_4^3;\,C_4^4$, tức là 1; 4; 6; 4; 1.
? [TH] Hệ số của $x^3$ trong khai triển $(x+2)^4$ là
+ 8
- 4
- 24
- 32
= Số hạng chứa $x^3$ là $C_4^1x^3.2=8x^3$.
? [TH] Hệ số của $x^2$ trong khai triển $(1-2x)^5$ là
+ 40
- −40
- 10
- 80
= Số hạng chứa $x^2$ là $C_5^2.(-2x)^2=10.4x^2=40x^2$ nên hệ số là 40.
? [TH] Số hạng không chứa $x$ trong khai triển $(x-3)^4$ là
+ 81
- −81
- −12
- 1
= Số hạng không chứa $x$ là số hạng cuối của khai triển: $(-3)^4=81$.
? [TH] Số hạng chính giữa trong khai triển $(x+y)^4$ là
+ $6x^2y^2$
- $4x^2y^2$
- $6x^3y$
- $x^2y^2$
= Khai triển có 5 số hạng, số hạng thứ ba là $C_4^2x^2y^2$.
? [VD] Tổng tất cả các hệ số trong khai triển $(3x-1)^5$ là
+ 32
- 1
- 243
- 1024
= Tổng các hệ số bằng giá trị của biểu thức tại $x=1$: $2^5=32$.
? [VD] Dùng hai số hạng đầu trong khai triển $(1+0,02)^5$ để tính gần đúng $1,02^5$, ta được
+ 1,10
- 1,01
- 1,02
- 1,20
= Hai số hạng đầu của $(1+x)^5$ là $1+5x$. Với $x=0,02$ được $1+5.0,02=1,1$.
? [VD] Biết hệ số của $x^2$ trong khai triển $(1+ax)^4$ bằng 54 và $a>0$. Giá trị của $a$ là
+ 3
- 2
- 6
- 9
= Hệ số của $x^2$ là $C_4^2a^2=6a^2$. Từ $6a^2=54$ được $a^2=9$, mà $a>0$ nên $a=3$.

! Cho biểu thức $P=(2x-1)^4$.
S Hệ số của $x^3$ trong khai triển là 32. | $C_4^1(2x)^3.(-1)=-32x^3$.
D Khai triển của $P$ có 5 số hạng. | $n=4$ nên có $4+1=5$ số hạng.
D Hệ số của $x^4$ trong khai triển là 16. | $2^4=16$.
S Tổng tất cả các hệ số trong khai triển bằng 16. | Thay $x=1$: $(2-1)^4=1$.
! Cho khai triển $(x+2)^5$.
S Hệ số của $x^4$ là 5. | $C_5^1.2=10$.
D Số hạng không chứa $x$ là 32. | $2^5=32$.
D Hệ số của $x^2$ bằng hệ số của $x$. | $C_5^3.2^3=80$ và $C_5^4.2^4=80$.
S Tổng tất cả các hệ số bằng 32. | Thay $x=1$: $3^5=243$.

> Tìm hệ số của $x^3$ trong khai triển $(2x+1)^5$.
# 80 |
= Số hạng chứa $x^3$ là $C_5^2.(2x)^3.1^2=10.8x^3=80x^3$ nên hệ số là 80.
> Tính $C_5^0+C_5^1+C_5^2+C_5^3+C_5^4+C_5^5$.
# 32 |
= Tổng bằng $(1+1)^5=32$.
> Biết $(1+\sqrt2)^4=a+b\sqrt2$ với $a$, $b$ là các số nguyên. Tính $a+b$.
# 29 |
= $1+4\sqrt2+12+8\sqrt2+4=17+12\sqrt2$ nên $a+b=29$.
> Dùng ba số hạng đầu trong khai triển $(1+0,1)^5$ để tính gần đúng $1,1^5$.
# 1,6 |
= Ba số hạng đầu của $(1+x)^5$ là $1+5x+10x^2$. Với $x=0,1$ được $1+5.0,1+10.0,01=1,6$.

=== 26
? [NB] Gieo một đồng xu hai lần liên tiếp. Số phần tử của không gian mẫu là
+ 4
- 2
- 6
- 8
= Kí hiệu $S$ là sấp, $N$ là ngửa. Không gian mẫu là $\Omega=\{SS;\,SN;\,NS;\,NN\}$, có 4 phần tử.
? [NB] Phép thử có không gian mẫu $\Omega$ gồm hữu hạn kết quả đồng khả năng. Xác suất của biến cố $E$ là
+ $P(E)=\dfrac{n(E)}{n(\Omega)}$
- $P(E)=\dfrac{n(\Omega)}{n(E)}$
- $P(E)=n(E).n(\Omega)$
- $P(E)=n(\Omega)-n(E)$
= Xác suất bằng số kết quả thuận lợi cho $E$ chia cho số kết quả có thể.
? [NB] Với biến cố $E$ của một phép thử, khẳng định nào sau đây **sai**?
+ $P(E)$ có thể lớn hơn 1.
- $P(\Omega)=1$.
- $P(\varnothing)=0$.
- $P(E)+P(\overline E)=1$.
= $0\le P(E)\le 1$ với mọi biến cố $E$.
? [NB] Biết $P(E)=0,35$. Xác suất của biến cố đối $\overline E$ là
+ 0,65
- 0,35
- 0,75
- 1,35
= Xác suất của một biến cố và của biến cố đối có tổng bằng 1: $P(\overline E)=1-P(E)=1-0,35=0,65$.
? [NB] Theo nguyên lí xác suất bé, một biến cố có xác suất rất bé thì
+ có thể coi là không xảy ra khi thực hiện phép thử một lần.
- không bao giờ xảy ra.
- có xác suất bằng 0.
- chắc chắn xảy ra nếu thực hiện phép thử hai lần.
= Biến cố đó vẫn có thể xảy ra, nhưng trong thực tế thường bỏ qua khi chỉ thực hiện phép thử một lần.
? [NB] Gieo một con xúc xắc cân đối. Xác suất để số chấm xuất hiện chia hết cho 3 là
+ $\dfrac13$
- $\dfrac16$
- $\dfrac12$
- $\dfrac23$
= Có 2 kết quả thuận lợi là 3 và 6: $\dfrac26=\dfrac13$.
? [TH] Gieo một con xúc xắc cân đối hai lần. Xác suất để tổng số chấm bằng 7 là
+ $\dfrac16$
- $\dfrac{1}{12}$
- $\dfrac{5}{36}$
- $\dfrac{7}{36}$
= Có 6 kết quả thuận lợi trong 36 kết quả: $(1;6)$, $(2;5)$, $(3;4)$, $(4;3)$, $(5;2)$, $(6;1)$.
? [TH] Rút ngẫu nhiên một thẻ từ hộp có 20 thẻ được đánh số từ 1 đến 20. Xác suất để số trên thẻ là số nguyên tố là
+ $\dfrac25$
- $\dfrac12$
- $\dfrac{7}{20}$
- $\dfrac{9}{20}$
= Các số nguyên tố là 2; 3; 5; 7; 11; 13; 17; 19, có 8 số: $\dfrac{8}{20}=\dfrac25$.
? [TH] Gieo hai đồng xu. Biến cố đối của biến cố “Có ít nhất một mặt sấp” là
+ Cả hai đồng xu đều xuất hiện mặt ngửa.
- Có đúng một mặt sấp.
- Có ít nhất một mặt ngửa.
- Cả hai đồng xu đều xuất hiện mặt sấp.
= Không có mặt sấp nào nghĩa là cả hai đều ngửa.
? [TH] Gieo ba đồng xu cân đối. Xác suất để có đúng hai mặt ngửa là
+ $\dfrac38$
- $\dfrac14$
- $\dfrac12$
- $\dfrac23$
= Trong 8 kết quả có 3 kết quả thuận lợi: NNS, NSN, SNN.
? [TH] Vòng quay ở hình bên được chia thành 8 phần bằng nhau. Quay một lần, xác suất để mũi tên **không** chỉ vào ô có giải (Nhất hoặc Nhì) là
@ vongquay
+ $\dfrac58$
- $\dfrac38$
- $\dfrac12$
- $\dfrac15$
= Có 1 ô giải Nhất và 2 ô giải Nhì nên còn 5 ô không có giải: $\dfrac58$.
? [VD] Gieo một con xúc xắc cân đối hai lần. Xác suất để tích số chấm là số lẻ là
+ $\dfrac14$
- $\dfrac16$
- $\dfrac12$
- $\dfrac34$
= Cả hai lần đều phải ra số lẻ: $\dfrac{3.3}{36}=\dfrac14$.
? [VD] Chọn ngẫu nhiên một số tự nhiên có hai chữ số. Xác suất để số được chọn chia hết cho 7 là
+ $\dfrac{13}{90}$
- $\dfrac{13}{99}$
- $\dfrac{7}{45}$
- $\dfrac17$
= Có 90 số có hai chữ số. Các bội của 7 là 14; 21; ...; 98, có 13 số.

! Gieo đồng thời một con xúc xắc màu xanh và một con xúc xắc màu đỏ, cả hai đều cân đối.
D Không gian mẫu có 36 phần tử. | $6.6=36$.
S Xác suất để tổng số chấm bằng 5 là $\dfrac{5}{36}$. | Có 4 kết quả $(1;4)$, $(2;3)$, $(3;2)$, $(4;1)$ nên xác suất là $\dfrac19$.
D Xác suất để hai con xúc xắc có cùng số chấm là $\dfrac16$. | Có 6 kết quả thuận lợi.
S Xác suất để có ít nhất một con ra mặt 6 chấm là $\dfrac13$. | $1-\dfrac{5.5}{36}=\dfrac{11}{36}$. Cộng $\dfrac16+\dfrac16$ là đếm hai lần kết quả $(6;6)$.
! Hộp có 30 thẻ được đánh số từ 1 đến 30. Rút ngẫu nhiên một thẻ.
S Xác suất để số trên thẻ chia hết cho cả 2 và 3 là $\dfrac13$. | Có 5 bội của 6 nên xác suất là $\dfrac{5}{30}=\dfrac16$.
D Xác suất để số trên thẻ là số chẵn là $\dfrac12$. | Có 15 số chẵn.
D Xác suất để số trên thẻ chia hết cho 5 là $\dfrac15$. | Có 6 số: 5; 10; 15; 20; 25; 30.
D Xác suất để số trên thẻ chia hết cho 2 hoặc cho 3 là $\dfrac23$. | $\dfrac{15+10-5}{30}=\dfrac{20}{30}=\dfrac23$.
! Một gia đình có hai con. Giả sử khả năng sinh con trai và con gái là như nhau.
D Không gian mẫu có 4 phần tử. | $\Omega=\{TT;\,TG;\,GT;\,GG\}$.
S Xác suất để gia đình có đúng một con gái là $\dfrac14$. | Hai kết quả $TG$, $GT$ nên xác suất là $\dfrac12$.
D Xác suất để cả hai con đều là con trai là $\dfrac14$. | Một kết quả $TT$ trong 4 kết quả.
D Xác suất để gia đình có ít nhất một con gái là $\dfrac34$. | $1-\dfrac14=\dfrac34$.

> Gieo một đồng xu cân đối ba lần. Tính xác suất để cả ba lần xuất hiện cùng một mặt.
# 0,25 |
= Hai kết quả SSS và NNN trong 8 kết quả: $\dfrac28=0,25$.
> Rút ngẫu nhiên một lá bài từ bộ bài 52 lá. Tính xác suất rút được lá Át (làm tròn đến hàng phần trăm).
# 0,08 |
= Bộ bài có 4 lá Át trong 52 lá nên xác suất là $\dfrac{4}{52}\approx 0,077$, làm tròn được 0,08.
> Gieo hai con xúc xắc cân đối. Tính xác suất để tổng số chấm không nhỏ hơn 10 (làm tròn đến hàng phần trăm).
# 0,17 |
= Tổng 10 có 3 kết quả, tổng 11 có 2, tổng 12 có 1: $\dfrac{6}{36}\approx 0,17$.
> Hộp có 25 viên bi gồm bi đỏ và bi xanh. Lấy ngẫu nhiên một viên, xác suất lấy được bi đỏ là 0,4. Hộp có bao nhiêu viên bi đỏ?
# 10 | viên
= Xác suất lấy được bi đỏ bằng số bi đỏ chia cho 25, nên số bi đỏ là $25.0,4=10$ viên.
> Chọn ngẫu nhiên một số nguyên từ 1 đến 50. Tính xác suất để số được chọn là số chính phương.
# 0,14 |
= Có 7 số chính phương: 1; 4; 9; 16; 25; 36; 49. Xác suất là $\dfrac{7}{50}=0,14$.

=== 27
? [NB] Lấy ngẫu nhiên đồng thời 2 viên bi từ hộp có 9 viên bi khác nhau. Số phần tử của không gian mẫu là
+ 36
- 18
- 72
- 81
= Lấy đồng thời 2 viên thì không kể thứ tự, nên số phần tử là $C_9^2=\dfrac{9.8}{2}=36$.
? [NB] Xếp ngẫu nhiên 4 bạn thành một hàng dọc. Số phần tử của không gian mẫu là
+ 24
- 4
- 16
- 256
= Mỗi cách xếp là một hoán vị của 4 bạn nên không gian mẫu có $4!=24$ phần tử.
? [TH] Hộp có 6 viên bi đỏ và 4 viên bi xanh. Lấy ngẫu nhiên 2 viên. Xác suất để cả hai viên đều màu đỏ là
+ $\dfrac13$
- $\dfrac{2}{15}$
- $\dfrac{8}{15}$
- $\dfrac35$
= Có $C_{10}^2=45$ cách lấy 2 viên, trong đó $C_6^2=15$ cách lấy được hai viên đỏ. Xác suất là $\dfrac{15}{45}=\dfrac13$.
? [TH] Một nhóm có 4 nam và 3 nữ. Chọn ngẫu nhiên 2 bạn. Xác suất để chọn được một nam và một nữ là
+ $\dfrac47$
- $\dfrac27$
- $\dfrac37$
- $\dfrac{12}{49}$
= Có $C_7^2=21$ cách chọn 2 bạn, trong đó $4.3=12$ cách chọn được một nam và một nữ. Xác suất là $\dfrac{12}{21}=\dfrac47$.
? [TH] Một nhóm có 6 nam và 4 nữ. Chọn ngẫu nhiên 3 bạn. Xác suất để cả ba bạn đều là nữ là
+ $\dfrac{1}{30}$
- $\dfrac{1}{10}$
- $\dfrac16$
- $\dfrac25$
= Có $C_{10}^3=120$ cách chọn 3 bạn, trong đó $C_4^3=4$ cách chọn được ba nữ. Xác suất là $\dfrac{4}{120}=\dfrac{1}{30}$.
? [TH] Một nhóm có 6 nam và 4 nữ. Chọn ngẫu nhiên 3 bạn. Xác suất để có ít nhất một bạn nữ là
+ $\dfrac56$
- $\dfrac16$
- $\dfrac12$
- $\dfrac{29}{30}$
= Biến cố đối là chọn được cả ba nam: $1-\dfrac{C_6^3}{C_{10}^3}=1-\dfrac{20}{120}=\dfrac56$.
? [TH] Xếp ngẫu nhiên ba bạn An, Bình, Châu thành một hàng ngang. Xác suất để An đứng giữa là
+ $\dfrac13$
- $\dfrac16$
- $\dfrac12$
- $\dfrac23$
= Có $2!=2$ cách xếp thuận lợi trong $3!=6$ cách.
? [TH] Lan quên hai chữ số cuối của một số điện thoại, chỉ nhớ rằng chúng khác nhau. Lan bấm ngẫu nhiên hai chữ số khác nhau. Xác suất bấm đúng ngay lần đầu là
+ $\dfrac{1}{90}$
- $\dfrac{1}{20}$
- $\dfrac{1}{45}$
- $\dfrac{1}{100}$
= Có $A_{10}^2=90$ cách chọn hai chữ số khác nhau có thứ tự.
? [VD] Xếp ngẫu nhiên 5 bạn, trong đó có An và Bình, thành một hàng ngang. Xác suất để An và Bình đứng cạnh nhau là
+ $\dfrac25$
- $\dfrac{1}{10}$
- $\dfrac15$
- $\dfrac35$
= Coi An và Bình là một nhóm: xếp nhóm đó cùng 3 bạn còn lại có $4!$ cách, đổi chỗ An và Bình có $2!$ cách. Xác suất là $\dfrac{2!.4!}{5!}=\dfrac{48}{120}=\dfrac25$.
? [VD] Chọn ngẫu nhiên hai số khác nhau từ các số 1; 2; ...; 9. Xác suất để tổng hai số là số chẵn là
+ $\dfrac49$
- $\dfrac{5}{18}$
- $\dfrac12$
- $\dfrac59$
= Hai số cùng lẻ hoặc cùng chẵn: $\dfrac{C_5^2+C_4^2}{C_9^2}=\dfrac{10+6}{36}=\dfrac49$.
? [VD] Đề cương có 20 câu hỏi, An thuộc 15 câu. Đề thi gồm 2 câu rút ngẫu nhiên từ đề cương. Xác suất để An thuộc cả hai câu là
+ $\dfrac{21}{38}$
- $\dfrac{1}{19}$
- $\dfrac34$
- $\dfrac{9}{16}$
= Có $C_{20}^2=190$ cách rút 2 câu, trong đó $C_{15}^2=105$ cách rút được hai câu An thuộc. Xác suất là $\dfrac{105}{190}=\dfrac{21}{38}$.
? [VD] Hộp có 5 viên bi trắng, 4 viên bi đen và 3 viên bi vàng. Lấy ngẫu nhiên 3 viên. Xác suất để lấy được đủ ba màu là
+ $\dfrac{3}{11}$
- $\dfrac{3}{44}$
- $\dfrac14$
- $\dfrac{8}{11}$
= Có $C_{12}^3=220$ cách lấy 3 viên, trong đó $5.4.3=60$ cách lấy được mỗi màu một viên. Xác suất là $\dfrac{60}{220}=\dfrac{3}{11}$.

! Hộp có 7 viên bi đỏ và 5 viên bi xanh. Lấy ngẫu nhiên đồng thời 3 viên.
D Không gian mẫu có 220 phần tử. | $C_{12}^3=220$.
S Xác suất để có đúng hai viên màu đỏ là $\dfrac12$. | $\dfrac{C_7^2.5}{220}=\dfrac{105}{220}=\dfrac{21}{44}$.
D Xác suất để cả ba viên đều màu đỏ là $\dfrac{7}{44}$. | $\dfrac{C_7^3}{220}=\dfrac{35}{220}$.
D Xác suất để có ít nhất một viên màu xanh là $\dfrac{37}{44}$. | $1-\dfrac{7}{44}=\dfrac{37}{44}$.
! Đội văn nghệ có 4 bạn lớp 10A, 3 bạn lớp 10B và 2 bạn lớp 10C. Chọn ngẫu nhiên 3 bạn.
D Có 84 cách chọn. | $C_9^3=84$.
S Xác suất để ba bạn cùng một lớp là $\dfrac{1}{21}$. | Có $C_4^3+C_3^3=5$ cách nên xác suất là $\dfrac{5}{84}$.
D Xác suất để ba bạn thuộc ba lớp khác nhau là $\dfrac27$. | $\dfrac{4.3.2}{84}=\dfrac{24}{84}$.
S Xác suất để không có bạn nào của lớp 10C là $\dfrac79$. | $\dfrac{C_7^3}{84}=\dfrac{35}{84}=\dfrac{5}{12}$.
! Xếp ngẫu nhiên 3 nam và 3 nữ ngồi vào 6 ghế thành một hàng ngang.
D Không gian mẫu có 720 phần tử. | $6!=720$.
S Xác suất để nam và nữ ngồi xen kẽ là $\dfrac{1}{20}$. | Hàng có thể bắt đầu bằng nam hoặc nữ: $\dfrac{2.3!.3!}{720}=\dfrac{1}{10}$.
D Xác suất để ba bạn nữ ngồi cạnh nhau là $\dfrac15$. | $\dfrac{4!.3!}{720}=\dfrac{144}{720}$.
D Xác suất để hai ghế đầu hàng và cuối hàng đều là nam là $\dfrac15$. | $\dfrac{A_3^2.4!}{720}=\dfrac{144}{720}$.

> Một nhóm có 5 nam và 5 nữ. Chọn ngẫu nhiên 2 bạn. Tính xác suất để hai bạn cùng giới tính (làm tròn đến hàng phần trăm).
# 0,44 |
= Có $C_{10}^2=45$ cách chọn 2 bạn. Cùng giới tính là hai nam hoặc hai nữ, có $C_5^2+C_5^2=20$ cách. Xác suất là $\dfrac{20}{45}\approx 0,44$.
> Rút ngẫu nhiên đồng thời 2 thẻ từ 10 thẻ được đánh số từ 1 đến 10. Tính xác suất để tích hai số là số chẵn (làm tròn đến hàng phần trăm).
# 0,78 |
= Biến cố đối là cả hai số đều lẻ: $1-\dfrac{C_5^2}{C_{10}^2}=1-\dfrac{10}{45}\approx 0,78$.
> Trong 12 sản phẩm có 3 phế phẩm. Lấy ngẫu nhiên 2 sản phẩm. Tính xác suất để không có phế phẩm nào (làm tròn đến hàng phần trăm).
# 0,55 |
= Có $C_{12}^2=66$ cách lấy 2 sản phẩm, trong đó $C_9^2=36$ cách lấy toàn sản phẩm tốt. Xác suất là $\dfrac{36}{66}\approx 0,55$.
> Có 5 đoạn thẳng dài 1 cm, 3 cm, 5 cm, 7 cm, 9 cm. Lấy ngẫu nhiên 3 đoạn. Tính xác suất để 3 đoạn đó là ba cạnh của một tam giác.
# 0,3 |
= Có $C_5^3=10$ cách lấy. Các bộ thoả mãn là $(3;5;7)$, $(3;7;9)$, $(5;7;9)$ nên xác suất là 0,3.
> Bỏ ngẫu nhiên 4 lá thư khác nhau vào 4 phong bì đã ghi sẵn địa chỉ, mỗi phong bì một lá. Tính xác suất để cả 4 lá thư đều đúng địa chỉ (làm tròn đến hàng phần trăm).
# 0,04 |
= Có $4!=24$ cách bỏ thư, chỉ một cách đúng hết: $\dfrac{1}{24}\approx 0,04$.
`);
