/* Câu hỏi bổ sung học kì 2, chương VI đến IX. Mã câu nối tiếp các câu cùng bài ở bank3.js, bank4.js.
   Thêm câu mới của cả hai học kì vào cuối tệp này, trước dòng cuối cùng. */
themCauHoi(String.raw`
=== 15
? [NB] Đồ thị của hàm số $y=2x-6$ cắt trục $Ox$ tại điểm
+ $(3;0)$
- $(-3;0)$
- $(0;-6)$
- $(0;3)$
= Điểm trên trục $Ox$ có tung độ bằng 0. Cho $y=0$ được $2x-6=0$, tức là $x=3$, nên giao điểm là $(3;0)$.
? [NB] Hàm số $y=f(x)$ được cho bởi bảng sau. Giá trị của $x$ để $f(x)=5$ là
| $x$ | 0 | 1 | 2 | 3 | 4 |
| $y$ | 7 | 5 | 4 | 6 | 9 |
+ 1
- 4
- 0
- 7
= Trong hàng $y$, giá trị 5 nằm ở cột $x=1$.
? [TH] Tập xác định của hàm số $y=\dfrac{x}{x^2-4}$ là
+ $\R\setminus\{-2;2\}$
- $\R\setminus\{2\}$
- $\R\setminus\{4\}$
- $\R\setminus\{0\}$
= Mẫu thức khác 0 khi $x^2\ne 4$, tức là $x\ne 2$ và $x\ne -2$.
? [TH] Hàm số nào sau đây đồng biến trên khoảng $(0;+\infty)$?
+ $y=x^2$
- $y=-x^2$
- $y=\dfrac1x$
- $y=-2x+3$
= Với $0<x_1<x_2$ thì $x_1^2<x_2^2$. Các hàm số $y=-x^2$, $y=\dfrac1x$, $y=-2x+3$ đều nghịch biến trên khoảng này.
? [VD] Tất cả các giá trị của $m$ để hàm số $y=\sqrt{x-m}$ xác định với mọi $x\in[2;+\infty)$ là
+ $m\le 2$
- $m<2$
- $m\ge 2$
- $m>2$
= Tập xác định là $[m;+\infty)$, phải chứa $[2;+\infty)$ nên $m\le 2$.
! Cho hàm số $f(x)=\sqrt{4-x}$.
S $f(-5)=1$. | $f(-5)=\sqrt9=3$.
D Tập xác định của hàm số là $(-\infty;4]$. | $4-x\ge 0$ khi $x\le 4$.
S Đồ thị của hàm số đi qua điểm $(4;4)$. | $f(4)=0$.
D Hàm số nghịch biến trên khoảng $(-\infty;4)$. | Khi $x$ tăng thì $4-x$ giảm nên $\sqrt{4-x}$ giảm.
! Hàm số $y=f(x)$ xác định trên $[-3;4]$ có đồ thị là đường gấp khúc ở hình bên.
@ gapkhuc
S Phương trình $f(x)=0$ có đúng hai nghiệm. | Đồ thị cắt trục hoành tại ba điểm.
D $f(-1)=3$. | Điểm $(-1;3)$ thuộc đồ thị.
D Hàm số đồng biến trên khoảng $(2;4)$. | Đồ thị đi lên từ trái sang phải.
S Giá trị nhỏ nhất của hàm số trên $[-3;4]$ là $-1$. | Điểm thấp nhất của đồ thị là $(2;-2)$ nên giá trị nhỏ nhất là $-2$.
! Một cửa hàng in ảnh lấy 3 nghìn đồng mỗi ảnh cho 50 ảnh đầu tiên, từ ảnh thứ 51 trở đi lấy 2 nghìn đồng mỗi ảnh. Gọi $y$ (nghìn đồng) là số tiền phải trả khi in $x$ ảnh.
D In 40 ảnh phải trả 120 nghìn đồng. | $40.3=120$.
D Khi $x>50$ thì $y=2x+50$. | $y=50.3+2(x-50)=2x+50$.
S In 80 ảnh phải trả 160 nghìn đồng. | $2.80+50=210$ nghìn đồng.
S Với 300 nghìn đồng thì in được nhiều nhất 150 ảnh. | $2x+50\le 300$ nên $x\le 125$.
> Cho hàm số $f(x)=\begin{cases}x^2-3&\text{khi }x<2\\ 2x+1&\text{khi }x\ge 2\end{cases}$. Tính $f(-3)+f(4)$.
# 15 |
= Vì $-3<2$ nên $f(-3)=(-3)^2-3=6$. Vì $4\ge 2$ nên $f(4)=2.4+1=9$. Tổng bằng $6+9=15$.
> Có bao nhiêu số nguyên $m$ thuộc đoạn $[-10;10]$ để hàm số $y=(3-m)x+5$ đồng biến trên $\R$?
# 13 | số
= Cần $3-m>0$, tức là $m<3$. Các số nguyên từ $-10$ đến 2 có 13 số.
> Cứ lên cao 100 m thì nhiệt độ không khí giảm 0,6 °C. Nhiệt độ ở chân núi là 28 °C. Nhiệt độ ở độ cao 1 500 m so với chân núi là bao nhiêu độ C?
# 19 | °C
= 1 500 m gồm 15 lần 100 m nên nhiệt độ giảm $15.0,6=9$ °C. Nhiệt độ ở độ cao đó là $28-9=19$ °C.
=== 16
? [NB] Đồ thị của hàm số $y=ax^2+bx+c$ với $a<0$ là một parabol
+ có bề lõm quay xuống dưới.
- có bề lõm quay lên trên.
- có đỉnh là điểm thấp nhất.
- không có trục đối xứng.
= Khi $a<0$, parabol quay bề lõm xuống dưới và đỉnh là điểm cao nhất.
? [NB] Parabol $y=x^2-5x+4$ cắt trục $Oy$ tại điểm
+ $(0;4)$
- $(4;0)$
- $(1;0)$
- $(0;-5)$
= Điểm trên trục $Oy$ có hoành độ bằng 0. Cho $x=0$ được $y=4$ nên giao điểm là $(0;4)$.
? [TH] Parabol $y=2x^2+4x+m$ đi qua điểm $A(1;9)$. Giá trị của $m$ là
+ 3
- 9
- 15
- $-3$
= $2+4+m=9$ nên $m=3$.
? [TH] Tập giá trị của hàm số $y=x^2-2x+5$ là
+ $[4;+\infty)$
- $(-\infty;4]$
- $[5;+\infty)$
- $\R$
= Đưa về dạng bình phương: $y=(x-1)^2+4\ge 4$, dấu bằng khi $x=1$. Tập giá trị là $[4;+\infty)$.
? [VD] Giá trị nhỏ nhất của hàm số $y=x^2-4x+1$ trên đoạn $[3;6]$ là
+ $-2$
- $-3$
- 13
- 1
= Hàm số đồng biến trên $(2;+\infty)$ nên trên $[3;6]$ giá trị nhỏ nhất là $y(3)=-2$. Đỉnh $x=2$ không thuộc đoạn này.
? [VD] Parabol $y=x^2-2mx+3$ có đỉnh nằm trên đường thẳng $y=x-3$. Các giá trị của $m$ là
+ $m=2$ hoặc $m=-3$.
- $m=-2$ hoặc $m=3$.
- $m=2$ hoặc $m=3$.
- $m=1$ hoặc $m=-6$.
= Đỉnh là $I(m;3-m^2)$. Từ $3-m^2=m-3$ được $m^2+m-6=0$, $m=2$ hoặc $m=-3$.
! Cho hàm số $y=-x^2+2x+8$ có đồ thị $(P)$.
D $(P)$ có trục đối xứng $x=1$. | $-\dfrac{b}{2a}=\dfrac{-2}{-2}=1$.
S Hàm số nghịch biến trên khoảng $(-\infty;1)$. | $a<0$ nên hàm số đồng biến trên $(-\infty;1)$ và nghịch biến trên $(1;+\infty)$.
D Giá trị lớn nhất của hàm số bằng 9. | $y(1)=-1+2+8=9$.
D $(P)$ cắt trục hoành tại hai điểm cách nhau 6 đơn vị. | Hai hoành độ giao điểm là $-2$ và 4.
! Bạn Nam ném bóng rổ. Quỹ đạo của quả bóng là một phần của parabol $y=-0,1x^2+x+2$ (đơn vị: m), trong đó $x$ là khoảng cách theo phương ngang tính từ vị trí ném, $y$ là độ cao của bóng.
D Bóng được ném từ độ cao 2 m. | Khi $x=0$ thì $y=2$.
S Bóng đạt độ cao lớn nhất khi $x=10$. | $x=-\dfrac{1}{2.(-0,1)}=5$.
S Khi $x=8$, bóng ở độ cao 3 m. | $y(8)=-6,4+8+2=3,6$.
D Độ cao lớn nhất của bóng là 4,5 m. | $y(5)=-2,5+5+2=4,5$.
! Hàm số bậc hai $y=f(x)$ có đồ thị là parabol ở hình bên.
@ parabol1
D Phương trình $f(x)=0$ có hai nghiệm là $-1$ và 3. | Đồ thị cắt trục hoành tại hai điểm có hoành độ $-1$ và 3.
D $f(x)<0$ khi $-1<x<3$. | Trên khoảng này đồ thị nằm phía dưới trục hoành.
S Giá trị nhỏ nhất của hàm số bằng $-3$. | Đỉnh là $(1;-4)$ nên giá trị nhỏ nhất bằng $-4$.
S Phương trình $f(x)=-5$ có hai nghiệm phân biệt. | $f(x)\ge -4$ với mọi $x$ nên phương trình vô nghiệm.
> Parabol $y=x^2-8x+m$ có đỉnh nằm trên trục $Ox$. Tìm $m$.
# 16 |
= $y=(x-4)^2+m-16$ nên đỉnh có tung độ $m-16=0$.
> Khi giá vé là 100 nghìn đồng, một khu vui chơi có 200 khách mỗi ngày. Cứ giảm giá vé 5 nghìn đồng thì có thêm 20 khách. Giá vé bao nhiêu nghìn đồng để doanh thu mỗi ngày lớn nhất?
# 75 | nghìn đồng
= Giảm $x$ lần: doanh thu là $(100-5x)(200+20x)=-100x^2+1000x+20\,000$, lớn nhất khi $x=5$, giá vé là $100-25=75$.
> Một cổng vòm có dạng parabol $y=-\dfrac14x^2+9$ (đơn vị: m), mặt đất là trục $Ox$. Hai chân cổng cách nhau bao nhiêu mét?
# 12 | m
= Chân cổng nằm trên mặt đất nên $y=0$: $-\dfrac14x^2+9=0$ khi $x=\pm 6$. Hai chân cách nhau $6-(-6)=12$ m.
=== 17
? [NB] Biệt thức $\Delta$ của tam thức $3x^2-2x-1$ bằng
+ 16
- $-8$
- 10
- 4
= Với $a=3$, $b=-2$, $c=-1$: $\Delta=b^2-4ac=(-2)^2-4.3.(-1)=16$.
? [NB] Tam thức $f(x)=2x^2-5x+2$ nhận giá trị dương tại
+ $x=3$
- $x=1$
- $x=2$
- $x=\dfrac12$
= Thay từng giá trị vào tam thức: $f(3)=18-15+2=5>0$, còn $f(1)=-1$, $f(2)=0$ và $f\left(\dfrac12\right)=0$ đều không dương.
? [TH] Tập nghiệm của bất phương trình $x^2-6x+9>0$ là
+ $\R\setminus\{3\}$
- $\R$
- $\varnothing$
- $(3;+\infty)$
= $x^2-6x+9=(x-3)^2$ bằng 0 khi $x=3$ và dương với mọi $x\ne 3$. Tập nghiệm là $\R\setminus\{3\}$.
? [TH] Tập xác định của hàm số $y=\sqrt{x^2-5x+4}$ là
+ $(-\infty;1]\cup[4;+\infty)$
- $(-\infty;1)\cup(4;+\infty)$
- $[1;4]$
- $(1;4)$
= Cần $x^2-5x+4\ge 0$. Tam thức có hai nghiệm 1 và 4, $a>0$ nên lấy phần ngoài hai nghiệm, kể cả hai nghiệm.
? [TH] Tập nghiệm của bất phương trình $(x-1)(5-x)\ge 0$ là
+ $[1;5]$
- $(1;5)$
- $(-\infty;1]\cup[5;+\infty)$
- $[-5;-1]$
= Vế trái là tam thức có $a=-1<0$ và hai nghiệm 1, 5 nên không âm khi $1\le x\le 5$.
? [VD] Tất cả các giá trị của $m$ để phương trình $x^2-(m+2)x+4=0$ có hai nghiệm phân biệt là
+ $m<-6$ hoặc $m>2$
- $m\le -6$ hoặc $m\ge 2$
- $m<-2$ hoặc $m>6$
- $-6<m<2$
= Phương trình có hai nghiệm phân biệt khi $\Delta=(m+2)^2-16>0$, tức là $m+2<-4$ hoặc $m+2>4$. Vậy $m<-6$ hoặc $m>2$.
! Cho tam thức $f(x)=x^2+2x-8$.
S $f(x)$ có hai nghiệm là $-2$ và 4. | $f(-2)=-8$. Hai nghiệm đúng là $-4$ và 2.
D $f(x)<0$ khi $-4<x<2$. | $a=1>0$ nên $f(x)$ âm ở giữa hai nghiệm.
D $f(x)\ge -9$ với mọi $x\in\R$. | $f(x)=(x+1)^2-9$.
S Bất phương trình $f(x)>0$ có tập nghiệm $(2;+\infty)$. | Tập nghiệm là $(-\infty;-4)\cup(2;+\infty)$.
! Mỗi tháng một xưởng làm ra và bán hết $x$ sản phẩm, doanh thu là $R(x)=-x^2+120x$ và chi phí là $C(x)=20x+1600$ (nghìn đồng).
D Lợi nhuận là $P(x)=-x^2+100x-1600$ (nghìn đồng). | $P(x)=R(x)-C(x)$.
D Xưởng có lãi khi $20<x<80$. | $P(x)$ có hai nghiệm 20, 80 và $a<0$.
D Lợi nhuận lớn nhất là 900 nghìn đồng. | $P(50)=-2500+5000-1600=900$.
S Khi làm 10 sản phẩm thì xưởng có lãi. | $P(10)=-100+1000-1600=-700<0$.
! Cho $f(x)=mx^2-2x+1$ với $m$ là tham số.
S Khi $m=0$, $f(x)$ là một tam thức bậc hai. | Khi đó $f(x)=-2x+1$ là nhị thức bậc nhất.
S Khi $m=1$, $f(x)>0$ với mọi $x\in\R$. | $f(x)=(x-1)^2$ và $f(1)=0$.
D $f(x)>0$ với mọi $x\in\R$ khi và chỉ khi $m>1$. | Cần $m>0$ và $\Delta'=1-m<0$. Khi $m=0$ thì $f(1)=-1<0$.
D Khi $m<0$, phương trình $f(x)=0$ có hai nghiệm phân biệt. | $\Delta'=1-m>0$.
> Tìm số nguyên $x$ lớn nhất thoả mãn $2x^2-15x+7<0$.
# 6 |
= Tam thức có hệ số $a=2>0$ và hai nghiệm $\dfrac12$, 7 nên nhận giá trị âm khi $\dfrac12<x<7$. Số nguyên lớn nhất là $x=6$.
> Có bao nhiêu số nguyên $m$ để $x^2+mx+9\ge 0$ với mọi $x\in\R$?
# 13 | số
= Hệ số $a=1>0$ nên cần $\Delta=m^2-36\le 0$, tức là $-6\le m\le 6$. Từ $-6$ đến 6 có 13 số nguyên.
> Một mảnh đất hình chữ nhật có chiều dài hơn chiều rộng 3 m và diện tích không quá 40 m². Chiều rộng của mảnh đất lớn nhất là bao nhiêu mét?
# 5 | m
= Gọi chiều rộng là $x>0$: $x(x+3)\le 40$, tức là $x^2+3x-40\le 0$ nên $0<x\le 5$.
=== 18
? [NB] Nghiệm của phương trình $\sqrt{x-1}=3$ là
+ $x=10$
- $x=4$
- $x=8$
- $x=9$
= Bình phương hai vế được $x-1=9$, $x=10$ thoả mãn.
? [NB] Phương trình $\sqrt{x+6}=x$ tương đương với hệ nào sau đây?
+ $\begin{cases}x\ge 0\\ x+6=x^2\end{cases}$
- $\begin{cases}x\ge 0\\ x+6=x\end{cases}$
- $\begin{cases}x\le 0\\ x+6=x^2\end{cases}$
- $\begin{cases}x\ge -6\\ x+6=x\end{cases}$
= Vế trái không âm nên cần $x\ge 0$, khi đó bình phương hai vế được $x+6=x^2$.
? [TH] Tập nghiệm của phương trình $\sqrt{x^2-4}=\sqrt{2x-1}$ là
+ $\{3\}$
- $\{-1;3\}$
- $\{-1\}$
- $\varnothing$
= Bình phương hai vế và rút gọn được $x^2-2x-3=0$, $x=-1$ hoặc $x=3$. Với $x=-1$ thì $2x-1<0$ nên chỉ nhận $x=3$.
? [TH] Phương trình $\sqrt{x^2-6x+13}=2$ có bao nhiêu nghiệm?
+ 1
- 0
- 2
- 3
= $x^2-6x+13=4$, tức là $(x-3)^2=0$ nên $x=3$.
? [VD] Tất cả các giá trị của $m$ để phương trình $\sqrt{x^2-4x+m}=x-1$ có nghiệm là
+ $m\ge 3$
- $m\ge 1$
- $m>3$
- $m\le 3$
= Với $x\ge 1$: $x^2-4x+m=x^2-2x+1$ nên $x=\dfrac{m-1}{2}$. Cần $\dfrac{m-1}{2}\ge 1$, tức là $m\ge 3$.
! Cho phương trình $\sqrt{x+7}=x-5$.
D Nghiệm của phương trình (nếu có) phải thoả mãn $x\ge 5$. | Vế trái không âm nên $x-5\ge 0$.
D Bình phương hai vế và rút gọn được $x^2-11x+18=0$. | $x+7=x^2-10x+25$.
S $x=2$ là một nghiệm của phương trình. | Thay $x=2$: $\sqrt9=3$ còn $2-5=-3$.
S Phương trình có hai nghiệm phân biệt. | Chỉ có $x=9$ là nghiệm.
! Cho phương trình $\sqrt{2x^2+x-6}=\sqrt{x^2+2x}$.
D Bình phương hai vế và rút gọn được $x^2-x-6=0$. | $2x^2+x-6=x^2+2x$.
S Giá trị $x=-2$ bị loại vì là số âm. | Thay $x=-2$ thì hai vế đều bằng 0 nên $x=-2$ là nghiệm.
D Phương trình có hai nghiệm phân biệt. | Cả $x=-2$ và $x=3$ đều thoả mãn khi thử lại.
D Tổng các nghiệm của phương trình bằng 1. | $-2+3=1$.
! Một tam giác vuông có một cạnh góc vuông dài 7 cm, cạnh góc vuông còn lại dài $x$ (cm) và cạnh huyền dài hơn $x$ đúng 1 cm.
D Độ dài cạnh huyền bằng $\sqrt{x^2+49}$ (cm). | Định lí Pythagore.
D $x$ là nghiệm của phương trình $\sqrt{x^2+49}=x+1$. | Cạnh huyền dài $x+1$ (cm).
S Phương trình $\sqrt{x^2+49}=x+1$ có hai nghiệm. | Bình phương hai vế được $2x=48$, chỉ có $x=24$.
S Chu vi của tam giác bằng 50 cm. | $7+24+25=56$ cm.
> Tìm nghiệm lớn nhất của phương trình $\sqrt{x^2-3x+6}=\sqrt{2x+2}$.
# 4 |
= Bình phương hai vế được $x^2-5x+4=0$. Cả hai giá trị 1 và 4 đều thoả mãn khi thử lại.
> Tìm nghiệm của phương trình $\sqrt{3x^2-9x+1}=x-2$.
# 3 |
= Với $x\ge 2$: $3x^2-9x+1=x^2-4x+4$, tức là $2x^2-5x-3=0$, $x=3$ hoặc $x=-\dfrac12$ (loại).
> Điểm $M(x;0)$ với $x>0$ cách điểm $A(0;5)$ một khoảng bằng 13. Tìm $x$.
# 12 |
= Khoảng cách $AM=\sqrt{x^2+5^2}=13$ nên $x^2=169-25=144$, mà $x>0$ nên $x=12$.
=== 19
? [NB] Đường thẳng nào sau đây đi qua gốc toạ độ?
+ $2x-5y=0$
- $x+y-1=0$
- $x-3=0$
- $y+2=0$
= Thay $x=0$, $y=0$ chỉ có $2x-5y=0$ được thoả mãn.
? [NB] Một vectơ chỉ phương của đường thẳng $3x+2y-1=0$ là
+ $\vec u=(2;-3)$
- $\vec u=(3;2)$
- $\vec u=(2;3)$
- $\vec u=(-3;2)$
= Vectơ pháp tuyến là $\vec n=(3;2)$. Vectơ $\vec u=(2;-3)$ có $\vec u\cdot\vec n=0$.
? [TH] Đường thẳng đi qua điểm $M(-1;4)$ và song song với trục $Ox$ có phương trình là
+ $y-4=0$
- $y+4=0$
- $x+1=0$
- $x-4=0$
= Mọi điểm trên đường thẳng này có cùng tung độ 4.
? [TH] Đường thẳng $\begin{cases}x=2-t\\ y=1+3t\end{cases}$ có phương trình tổng quát là
+ $3x+y-7=0$
- $3x-y-5=0$
- $x+3y-5=0$
- $x-3y+1=0$
= Vectơ chỉ phương $(-1;3)$ nên vectơ pháp tuyến $(3;1)$. Đường thẳng đi qua $(2;1)$: $3(x-2)+(y-1)=0$.
? [TH] Đường thẳng đi qua điểm $A(2;5)$ và có hệ số góc $k=-3$ có phương trình là
+ $y=-3x+11$
- $y=-3x-1$
- $y=-3x+5$
- $y=3x-1$
= Đường thẳng đi qua $(x_0;y_0)$ và có hệ số góc $k$ có phương trình $y=k(x-x_0)+y_0$. Thay số được $y=-3(x-2)+5=-3x+11$.
? [VD] Tam giác $ABC$ có $A(2;4)$, $B(-1;1)$, $C(5;-1)$. Đường trung tuyến kẻ từ $A$ có phương trình là
+ $x-2=0$
- $y-2=0$
- $x+y-6=0$
- $2x-y=0$
= Trung điểm của $BC$ là $M(2;0)$. Hai điểm $A$, $M$ cùng có hoành độ 2.
? [VD] Đường thẳng đi qua $M(2;3)$, cắt tia $Ox$ tại $A$ và cắt tia $Oy$ tại $B$ (khác $O$) sao cho $OA=OB$ có phương trình là
+ $x+y-5=0$
- $x-y+1=0$
- $x+y+5=0$
- $3x+2y-12=0$
= Đường thẳng có dạng $\dfrac xa+\dfrac ya=1$ với $a>0$. Thay $M(2;3)$ được $a=5$.
! Cho đường thẳng $d:\begin{cases}x=3-2t\\ y=1+t\end{cases}$.
D $\vec u=(-2;1)$ là một vectơ chỉ phương của $d$. | Lấy hệ số của $t$.
S $d$ có phương trình tổng quát $2x+y-7=0$. | $t=y-1$ nên $x=3-2(y-1)$, tức là $x+2y-5=0$.
S $d$ cắt trục $Ox$ tại điểm $(3;0)$. | $y=0$ khi $t=-1$, khi đó $x=5$.
D Điểm $A(1;2)$ thuộc $d$. | Ứng với $t=1$.
! Cho tam giác $ABC$ có $A(0;3)$, $B(-2;-1)$, $C(4;1)$.
D Đường thẳng $AB$ có phương trình $2x-y+3=0$. | Toạ độ của $A$ và $B$ đều thoả mãn phương trình.
D Đường cao kẻ từ $A$ có phương trình $3x+y-3=0$. | $\vt{BC}=(6;2)$ cùng phương với $(3;1)$ và đường thẳng đi qua $A(0;3)$.
S Đường trung trực của $BC$ không đi qua $A$. | $AB=AC=2\sqrt5$ nên $A$ thuộc đường trung trực của $BC$.
D Đường trung tuyến kẻ từ $A$ trùng với đường cao kẻ từ $A$. | Tam giác $ABC$ cân tại $A$.
! Chi phí $y$ (nghìn đồng) để in $x$ cuốn sách được biểu diễn bởi đường thẳng $d$ đi qua hai điểm $(0;500)$ và $(100;4500)$.
D Hệ số góc của $d$ bằng 40. | $\dfrac{4500-500}{100}=40$.
D $d$ có phương trình $y=40x+500$. | Đi qua điểm $(0;500)$ và có hệ số góc 40.
S In 50 cuốn hết 2 triệu đồng. | $40.50+500=2500$ nghìn đồng.
S Với 6,5 triệu đồng thì in được 200 cuốn. | $\dfrac{6500-500}{40}=150$ cuốn.
! Cho điểm $M(1;2)$ và đường thẳng $\Delta:3x-4y+1=0$.
S Điểm $M$ thuộc $\Delta$. | $3-8+1=-4\ne 0$.
D Đường thẳng đi qua $M$ và song song với $\Delta$ có phương trình $3x-4y+5=0$. | $3-8+5=0$.
D Đường thẳng đi qua $M$ và vuông góc với $\Delta$ có phương trình $4x+3y-10=0$. | $4+6-10=0$ và $3.4+(-4).3=0$.
S $\Delta$ cắt trục $Oy$ tại điểm $(0;4)$. | $x=0$ thì $y=\dfrac14$.
> Đường thẳng $2x-5y+20=0$ cắt trục $Oy$ tại điểm có tung độ bằng bao nhiêu?
# 4 |
= Điểm trên trục $Oy$ có hoành độ bằng 0. Cho $x=0$ được $-5y+20=0$ nên $y=4$.
> Đường thẳng đi qua $A(1;2)$ và $B(3;8)$ có phương trình $y=ax+b$. Tính $a+b$.
# 2 |
= Hệ số góc là $a=\dfrac{8-2}{3-1}=3$. Thay toạ độ $A(1;2)$ được $2=3.1+b$ nên $b=-1$. Vậy $a+b=2$.
> Cho $A(2;1)$ và $B(6;3)$. Đường trung trực của đoạn thẳng $AB$ cắt trục $Oy$ tại điểm có tung độ bằng bao nhiêu?
# 10 |
= Trung điểm của $AB$ là $(4;2)$, vectơ pháp tuyến $(2;1)$: $2x+y-10=0$.
> Một ô tô chuyển động thẳng đều, sau $t$ giờ ở vị trí có toạ độ $\begin{cases}x=10+40t\\ y=20+30t\end{cases}$ (đơn vị: km). Sau bao nhiêu giờ thì ô tô cách vị trí ban đầu 125 km?
# 2,5 | giờ
= Tốc độ của ô tô là $\sqrt{40^2+30^2}=50$ km/h nên $t=125:50=2,5$.
> Tìm $m$ để điểm $M(2;m)$ nằm trên đường thẳng đi qua hai điểm $A(-1;1)$ và $B(1;5)$.
# 7 |
= Đường thẳng $AB$ có hệ số góc $\dfrac{5-1}{1-(-1)}=2$ và phương trình $y=2x+3$. Thay $x=2$ được $m=2.2+3=7$.
=== 20
? [NB] Khoảng cách từ gốc toạ độ $O$ đến đường thẳng $4x-3y+10=0$ là
+ 2
- 10
- $\dfrac{10}{7}$
- $\dfrac25$
= Thay toạ độ $O(0;0)$ vào công thức khoảng cách: $\dfrac{|4.0-3.0+10|}{\sqrt{4^2+(-3)^2}}=\dfrac{10}{5}=2$.
? [NB] Hai đường thẳng $x+y-1=0$ và $2x-y+3=0$
+ cắt nhau nhưng không vuông góc.
- vuông góc với nhau.
- song song với nhau.
- trùng nhau.
= $\dfrac12\ne\dfrac{1}{-1}$ nên hai đường thẳng cắt nhau. Tích vô hướng hai vectơ pháp tuyến là $2-1=1\ne 0$ nên không vuông góc.
? [TH] Hai đường thẳng $d_1:\begin{cases}x=1+2t\\ y=3-4t\end{cases}$ và $d_2:2x+y-5=0$
+ trùng nhau.
- song song với nhau.
- vuông góc với nhau.
- cắt nhau nhưng không vuông góc.
= $d_1$ có vectơ chỉ phương $(2;-4)$ vuông góc với $\vec n=(2;1)$ của $d_2$, và điểm $(1;3)$ của $d_1$ thuộc $d_2$.
? [TH] Góc giữa đường thẳng $\sqrt3x+y-2=0$ và trục $Ox$ là
+ $60°$
- $30°$
- $45°$
- $120°$
= Trục $Ox$ có vectơ pháp tuyến $(0;1)$: $\cos\varphi=\dfrac{1}{\sqrt{3+1}}=\dfrac12$. Góc giữa hai đường thẳng không vượt quá $90°$.
? [TH] Gọi $\varphi$ là góc giữa hai đường thẳng $3x+4y-1=0$ và $4x+3y+2=0$. Giá trị của $\cos\varphi$ là
+ $\dfrac{24}{25}$
- $\dfrac{7}{25}$
- $\dfrac{12}{25}$
- $\dfrac45$
= Tính theo hai vectơ pháp tuyến $(3;4)$ và $(4;3)$: $\cos\varphi=\dfrac{|3.4+4.3|}{5.5}=\dfrac{24}{25}$.
? [VD] Điểm $M$ thuộc trục $Ox$, có hoành độ dương và cách đường thẳng $3x-4y-1=0$ một khoảng bằng 4. Hoành độ của $M$ là
+ 7
- 5
- $\dfrac{19}{3}$
- 21
= $M(x;0)$: $\dfrac{|3x-1|}{5}=4$ nên $3x-1=\pm 20$. Vì $x>0$ nên $x=7$.
? [VD] Điểm đối xứng với $A(1;4)$ qua đường thẳng $x-y+1=0$ là
+ $(3;2)$
- $(2;3)$
- $(4;1)$
- $(3;4)$
= Đường thẳng qua $A$ vuông góc với $x-y+1=0$ là $x+y-5=0$, cắt nhau tại $H(2;3)$. $H$ là trung điểm của $AA'$ nên $A'(3;2)$.
! Cho hai đường thẳng $d_1:3x-y+2=0$ và $d_2:x+2y-4=0$.
S $d_1$ và $d_2$ vuông góc với nhau. | $3.1+(-1).2=1\ne 0$.
S Góc giữa $d_1$ và $d_2$ nhỏ hơn $60°$. | $\cos\varphi=\dfrac{1}{\sqrt{10}.\sqrt5}\approx 0,14<\cos 60°$ nên $\varphi>60°$.
D $d_1$ và $d_2$ cắt nhau tại điểm $(0;2)$. | Toạ độ $(0;2)$ thoả mãn cả hai phương trình.
D Khoảng cách từ $O$ đến $d_1$ bằng $\dfrac{\sqrt{10}}{5}$. | $\dfrac{2}{\sqrt{10}}=\dfrac{\sqrt{10}}{5}$.
! Cho ba điểm $A(1;1)$, $B(5;4)$, $C(0;4)$.
D Đường thẳng $AB$ có phương trình $3x-4y+1=0$. | Toạ độ của $A$ và $B$ đều thoả mãn phương trình.
S Diện tích tam giác $ABC$ bằng 15. | $\dfrac12.5.3=7,5$.
S Hai điểm $O$ và $C$ nằm cùng phía đối với đường thẳng $AB$. | $3x-4y+1$ bằng 1 tại $O$ và bằng $-15$ tại $C$, trái dấu nhau.
D Khoảng cách từ $C$ đến đường thẳng $AB$ bằng 3. | $\dfrac{|0-16+1|}{5}=3$.
! Trên bản đồ toạ độ (đơn vị: km), hai tuyến đường sắt thẳng có phương trình $d_1:x-2y+3=0$ và $d_2:2x-4y-9=0$.
D Hai tuyến đường song song với nhau. | $\dfrac21=\dfrac{-4}{-2}\ne\dfrac{-9}{3}$.
S Ga $A(1;2)$ nằm trên tuyến $d_2$. | $1-4+3=0$ nên ga $A$ nằm trên tuyến $d_1$.
D Khoảng cách giữa hai tuyến đường nhỏ hơn 3,5 km. | Khoảng cách từ $A(1;2)$ đến $d_2$ là $\dfrac{15}{\sqrt{20}}\approx 3,35$ km.
S Các điểm cách đều hai tuyến đường nằm trên đường thẳng $x-2y=0$. | Đó là đường thẳng $x-2y-0,75=0$, vì $d_2$ viết lại là $x-2y-4,5=0$ và $\dfrac{3-4,5}{2}=-0,75$.
! Cho điểm $A(3;-1)$ và đường thẳng $\Delta:4x-3y+5=0$.
D Khoảng cách từ $A$ đến $\Delta$ bằng 4. | $\dfrac{|12+3+5|}{5}=4$.
D Đường thẳng đi qua $A$ và vuông góc với $\Delta$ có phương trình $3x+4y-5=0$. | $9-4-5=0$ và $4.3+(-3).4=0$.
S Hình chiếu vuông góc của $A$ trên $\Delta$ là $H(1;3)$. | $\vt{AH}=(-2;4)$ không cùng phương với $\vec n=(4;-3)$.
S Hai điểm $O$ và $A$ nằm khác phía đối với $\Delta$. | $4x-3y+5$ bằng 5 tại $O$ và bằng 20 tại $A$, cùng dấu nhau.
> Tính khoảng cách từ điểm $M(3;2)$ đến đường thẳng $\begin{cases}x=1+4t\\ y=2-3t\end{cases}$.
# 1,2 |
= Phương trình tổng quát của đường thẳng là $3x+4y-11=0$. Khoảng cách là $\dfrac{|9+8-11|}{5}=1,2$.
> Góc giữa hai đường thẳng $x+2y-1=0$ và $3x+y+5=0$ bằng bao nhiêu độ?
# 45 | độ
= Hai vectơ pháp tuyến là $(1;2)$ và $(3;1)$: $\cos\varphi=\dfrac{|1.3+2.1|}{\sqrt5.\sqrt{10}}=\dfrac{\sqrt2}{2}$ nên góc giữa hai đường thẳng bằng $45°$.
> Tìm $m$ để hai đường thẳng $2x+(m-1)y+3=0$ và $x-4y+1=0$ vuông góc với nhau.
# 1,5 |
= $2.1+(m-1).(-4)=0$ nên $m=1,5$.
> Tính khoảng cách giữa hai đường thẳng song song $6x-8y+5=0$ và $3x-4y-10=0$.
# 2,5 |
= Viết lại đường thứ hai là $6x-8y-20=0$. Khoảng cách là $\dfrac{|5+20|}{10}=2,5$.
> Trên bản đồ toạ độ (đơn vị: km), một người ở vị trí $A(2;5)$ muốn đi thẳng đến con đường $5x+12y-5=0$ theo quãng đường ngắn nhất. Quãng đường đó dài bao nhiêu kilômét?
# 5 | km
= Quãng đường ngắn nhất bằng khoảng cách từ $A$ đến con đường: $\dfrac{|5.2+12.5-5|}{\sqrt{5^2+12^2}}=\dfrac{65}{13}=5$ km.
=== 21
? [NB] Điểm nào sau đây thuộc đường tròn $(x-1)^2+(y+2)^2=10$?
+ $(4;-1)$
- $(1;-2)$
- $(0;0)$
- $(3;0)$
= $(4-1)^2+(-1+2)^2=9+1=10$. Điểm $(1;-2)$ là tâm của đường tròn.
? [TH] Đường tròn tâm $I(2;-1)$ và đi qua điểm $A(5;3)$ có phương trình là
+ $(x-2)^2+(y+1)^2=25$
- $(x+2)^2+(y-1)^2=25$
- $(x-2)^2+(y+1)^2=5$
- $(x-5)^2+(y-3)^2=25$
= Bán kính là $R=IA=\sqrt{(5-2)^2+(3+1)^2}=5$ nên phương trình là $(x-2)^2+(y+1)^2=25$.
? [TH] Đường thẳng $y-3=0$ và đường tròn $x^2+y^2=9$
+ tiếp xúc với nhau.
- không có điểm chung.
- cắt nhau tại hai điểm phân biệt.
- cắt nhau và đường thẳng đi qua tâm đường tròn.
= Khoảng cách từ tâm $O$ đến đường thẳng bằng 3, đúng bằng bán kính.
? [VD] Qua điểm $M(2;3)$ kẻ được bao nhiêu tiếp tuyến đến đường tròn $x^2+y^2=4$?
+ 2
- 1
- 0
- 4
= $OM=\sqrt{13}>2$ nên $M$ nằm ngoài đường tròn, từ $M$ kẻ được hai tiếp tuyến.
! Cho đường tròn $(C)$ có tâm $I(-2;1)$ và đi qua điểm $A(1;5)$.
D $(C)$ có bán kính bằng 5. | $\vt{IA}=(3;4)$.
S $(C)$ có phương trình $(x-2)^2+(y+1)^2=25$. | Phương trình đúng là $(x+2)^2+(y-1)^2=25$.
D Tiếp tuyến của $(C)$ tại $A$ có phương trình $3x+4y-23=0$. | Nhận $\vt{IA}=(3;4)$ làm vectơ pháp tuyến và đi qua $A(1;5)$.
D Gốc toạ độ $O$ nằm bên trong $(C)$. | $OI=\sqrt5<5$.
! Cho đường tròn $(C):x^2+y^2-4x-5=0$ và đường thẳng $d:x+y-5=0$.
D $(C)$ có tâm $(2;0)$ và bán kính 3. | $(x-2)^2+y^2=9$.
S $d$ và $(C)$ không có điểm chung. | Khoảng cách từ tâm đến $d$ là $\dfrac{3}{\sqrt2}\approx 2,1<3$ nên $d$ cắt $(C)$ tại hai điểm.
D $(C)$ cắt trục $Ox$ tại hai điểm có hoành độ $-1$ và 5. | Cho $y=0$ được $x^2-4x-5=0$.
S $(C)$ tiếp xúc với trục $Oy$. | Khoảng cách từ tâm đến trục $Oy$ là 2, nhỏ hơn 3.
! Trên bản đồ toạ độ (đơn vị: km), một trận động đất có tâm chấn $I(4;-3)$ và ảnh hưởng đến mọi địa điểm cách tâm chấn không quá 10 km.
D Ranh giới vùng ảnh hưởng có phương trình $(x-4)^2+(y+3)^2=100$. | Đường tròn tâm $I(4;-3)$ bán kính 10.
D Địa điểm đặt tại gốc toạ độ $O$ bị ảnh hưởng. | $OI=5<10$.
S Thị trấn $A(10;6)$ bị ảnh hưởng. | $IA=\sqrt{36+81}\approx 10,8>10$.
S Con đường $x=15$ có đoạn đi qua vùng ảnh hưởng. | Khoảng cách từ $I$ đến con đường là $15-4=11>10$.
> Tìm $m$ để phương trình $x^2+y^2-2x+6y+m=0$ là phương trình của đường tròn có bán kính bằng 2.
# 6 |
= $R^2=1^2+(-3)^2-m=4$ nên $m=6$.
> Đường tròn tâm $I(3;-2)$ tiếp xúc với đường thẳng $5x-12y=0$. Tính bán kính của đường tròn.
# 3 |
= Bán kính bằng khoảng cách từ tâm đến tiếp tuyến: $R=\dfrac{|5.3-12.(-2)|}{\sqrt{5^2+(-12)^2}}=\dfrac{39}{13}=3$.
> Tính khoảng cách lớn nhất từ gốc toạ độ $O$ đến một điểm thuộc đường tròn $(x-6)^2+(y-8)^2=9$.
# 13 |
= Đường tròn có tâm $I(6;8)$, bán kính 3 và $OI=\sqrt{6^2+8^2}=10$. Điểm xa $O$ nhất nằm trên tia $OI$ và ở phía ngoài $I$, nên khoảng cách lớn nhất là $10+3=13$.
=== 22
? [NB] Hai tiêu điểm của elip $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$ là
+ $(-4;0)$ và $(4;0)$.
- $(-5;0)$ và $(5;0)$.
- $(-3;0)$ và $(3;0)$.
- $(0;-4)$ và $(0;4)$.
= Elip có $a^2=25$, $b^2=9$ nên $c=\sqrt{a^2-b^2}=\sqrt{25-9}=4$. Hai tiêu điểm là $(-4;0)$ và $(4;0)$.
? [TH] Điểm $M$ thuộc hypebol $\dfrac{x^2}{9}-\dfrac{y^2}{7}=1$ có hai tiêu điểm $F_1$, $F_2$. Giá trị của $|MF_1-MF_2|$ là
+ 6
- 3
- 8
- 4
= Theo định nghĩa hypebol, $|MF_1-MF_2|=2a$. Ở đây $a^2=9$ nên $a=3$ và $2a=6$.
? [TH] Parabol có phương trình chính tắc và có đường chuẩn $x=-5$ là
+ $y^2=20x$
- $y^2=10x$
- $y^2=5x$
- $y^2=-20x$
= $\dfrac p2=5$ nên $p=10$, phương trình là $y^2=20x$.
? [VD] Elip có phương trình chính tắc đi qua điểm $(0;3)$ và có tiêu cự bằng 8 là
+ $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$
- $\dfrac{x^2}{16}+\dfrac{y^2}{9}=1$
- $\dfrac{x^2}{73}+\dfrac{y^2}{9}=1$
- $\dfrac{x^2}{9}+\dfrac{y^2}{25}=1$
= Elip đi qua $(0;3)$ nên $b=3$, tiêu cự $2c=8$ nên $c=4$. Suy ra $a^2=b^2+c^2=25$, phương trình là $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$.
! Cho hypebol $(H):\dfrac{x^2}{16}-\dfrac{y^2}{20}=1$ có hai tiêu điểm $F_1$, $F_2$.
D Tiêu cự của $(H)$ bằng 12. | $c=\sqrt{16+20}=6$.
D $(H)$ cắt trục $Ox$ tại hai điểm $(-4;0)$ và $(4;0)$. | Cho $y=0$ được $x^2=16$.
S $(H)$ cắt trục $Oy$ tại hai điểm. | Cho $x=0$ được $y^2=-20$, vô nghiệm.
D $|MF_1-MF_2|=8$ với mọi điểm $M$ thuộc $(H)$. | $2a=8$.
! Cho parabol $(P):y^2=16x$.
D Tiêu điểm của $(P)$ là $F(4;0)$. | $2p=16$ nên $\dfrac p2=4$.
S Điểm $M(4;4)$ thuộc $(P)$. | $4^2=16$ còn $16.4=64$.
S Điểm thuộc $(P)$ có hoành độ 9 cách tiêu điểm một khoảng bằng 9. | Khoảng cách này bằng $9+4=13$.
D Đường chuẩn của $(P)$ có phương trình $x+4=0$. | Đường chuẩn là $x=-\dfrac p2$.
! Một bồn hoa có dạng hình elip dài 26 m, rộng 10 m. Chọn hệ trục $Oxy$ sao cho bồn hoa được giới hạn bởi elip $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ với $a>b>0$ (đơn vị: m).
D $a=13$ và $b=5$. | $2a=26$, $2b=10$.
S Tổng khoảng cách từ một điểm trên mép bồn hoa đến hai tiêu điểm bằng 13 m. | Tổng này bằng $2a=26$ m.
D Hai tiêu điểm của elip cách nhau 24 m. | $c=\sqrt{169-25}=12$.
S Vị trí $(12;3)$ nằm trong bồn hoa. | $\dfrac{144}{169}+\dfrac{9}{25}\approx 1,21>1$ nên nằm ngoài.
> Elip $\dfrac{x^2}{100}+\dfrac{y^2}{64}=1$ có hai tiêu điểm $F_1$, $F_2$. Điểm $M$ thuộc elip thoả mãn $MF_1=7$. Tính $MF_2$.
# 13 |
= Elip có $a^2=100$ nên $a=10$. Theo định nghĩa, $MF_1+MF_2=2a=20$ nên $MF_2=20-7=13$.
> Parabol $y^2=2px$ ($p>0$) đi qua điểm $A(2;6)$. Tính khoảng cách từ $A$ đến đường chuẩn của parabol.
# 6,5 |
= $36=4p$ nên $p=9$. Đường chuẩn là $x=-4,5$, khoảng cách là $2+4,5=6,5$.
> Mặt cắt qua trục của một chiếc đèn pha là một phần của parabol. Miệng đèn rộng 20 cm, đèn sâu 5 cm và bóng đèn đặt tại tiêu điểm. Bóng đèn cách đỉnh parabol bao nhiêu xentimét?
# 5 | cm
= Parabol $y^2=2px$ đi qua điểm $(5;10)$ nên $100=10p$, $p=10$. Tiêu điểm cách đỉnh $\dfrac p2=5$ cm.
=== 23
? [NB] Mỗi ngày có 5 chuyến bay, 4 chuyến tàu hoả và 6 chuyến xe khách từ thành phố A đến thành phố B. Số cách chọn một chuyến đi từ A đến B trong ngày là
+ 15
- 120
- 3
- 20
= Ba loại phương tiện là ba phương án khác nhau: $5+4+6=15$.
? [TH] Có bao nhiêu số tự nhiên lẻ có hai chữ số?
+ 45
- 50
- 40
- 90
= Chữ số hàng đơn vị có 5 cách chọn (1; 3; 5; 7; 9), chữ số hàng chục có 9 cách: $9.5=45$.
? [TH] Một bài trắc nghiệm có 5 câu, mỗi câu có 4 phương án và chỉ chọn một phương án. Số cách trả lời cả 5 câu là
+ $4^5$
- $5^4$
- $4.5$
- $4+5$
= Mỗi câu có 4 cách chọn, 5 câu có $4.4.4.4.4=4^5$ cách.
? [VD] Từ các chữ số 0; 1; 2; 3; 4; 5; 6 lập được bao nhiêu số có ba chữ số đôi một khác nhau và chia hết cho 5?
+ 55
- 60
- 50
- 42
= Tận cùng là 0: $6.5=30$ số. Tận cùng là 5: hàng trăm khác 0 và 5 nên có $5.5=25$ số.
! Một tiệm trà sữa có 6 loại trà, 3 cỡ cốc và 4 loại thạch. Mỗi cốc gồm một loại trà, một cỡ cốc và có thể thêm một loại thạch hoặc không thêm.
S Có tất cả 72 cách chọn một cốc trà sữa. | Phần thạch có $4+1=5$ cách chọn nên có $6.3.5=90$ cách.
S Nếu tiệm có thêm một loại trà mới thì số cách chọn tăng thêm 1. | Tăng thêm $3.5=15$ cách.
D Nếu không thêm thạch thì có 18 cách chọn. | $6.3=18$.
D Nếu chỉ uống cốc cỡ lớn thì có 30 cách chọn. | $6.5=30$.
! Một mật khẩu gồm 4 kí tự, mỗi kí tự là một chữ số từ 0 đến 9.
S Có 9 000 mật khẩu có các chữ số đôi một khác nhau. | $10.9.8.7=5040$.
D Có 10 000 mật khẩu khác nhau. | $10^4$.
D Có 5 000 mật khẩu có chữ số cuối là số chẵn. | $10.10.10.5=5000$.
D Có 100 mật khẩu mà đọc xuôi hay đọc ngược đều như nhau. | Chỉ cần chọn hai chữ số đầu: $10.10=100$.
> Có bao nhiêu số tự nhiên có ba chữ số mà cả ba chữ số đều là số chẵn?
# 100 | số
= Hàng trăm có 4 cách chọn (2; 4; 6; 8), hai hàng còn lại mỗi hàng có 5 cách: $4.5.5=100$.
> Từ các chữ số 1; 2; 3; 4; 5; 6 lập được bao nhiêu số có ba chữ số đôi một khác nhau và lớn hơn 400?
# 60 | số
= Hàng trăm có 3 cách chọn (4; 5; 6), hàng chục có 5 cách, hàng đơn vị có 4 cách. Theo quy tắc nhân có $3.5.4=60$ số.
=== 24
? [NB] Đẳng thức nào sau đây đúng với mọi số nguyên $k$, $n$ thoả mãn $0\le k\le n$?
+ $C_n^k=C_n^{n-k}$
- $C_n^k=C_k^n$
- $C_n^k=A_n^k$
- $C_n^k=k!.A_n^k$
= Mỗi cách chọn $k$ phần tử ứng với một cách bỏ lại $n-k$ phần tử.
? [NB] Số tập con gồm 3 phần tử của một tập hợp có 8 phần tử là
+ 56
- 336
- 24
- 512
= Mỗi tập con gồm 3 phần tử là một tổ hợp chập 3 của 8 phần tử: $C_8^3=\dfrac{8.7.6}{3!}=56$.
? [TH] Từ các chữ số 1; 2; 3; 4; 5; 6 lập được bao nhiêu số tự nhiên có bốn chữ số đôi một khác nhau?
+ 360
- 1296
- 15
- 24
= Chọn 4 chữ số trong 6 chữ số rồi xếp thứ tự nên dùng chỉnh hợp: $A_6^4=6.5.4.3=360$ số.
? [VD] Có 8 bạn được phân công trực nhật ở ba khu vực: sân trường 3 bạn, thư viện 3 bạn, nhà thể chất 2 bạn. Số cách phân công là
+ 560
- 1120
- 66
- 280
= Chọn 3 bạn cho sân trường, 3 trong 5 bạn còn lại cho thư viện, 2 bạn cuối cho nhà thể chất: $C_8^3.C_5^3=56.10=560$.
! Xếp 4 quyển sách Toán khác nhau và 3 quyển sách Lí khác nhau thành một hàng trên giá sách.
D Có 5040 cách xếp. | $7!=5040$.
S Có 288 cách xếp để sách Toán và sách Lí xen kẽ nhau. | Phải bắt đầu và kết thúc bằng sách Toán: $4!.3!=144$ cách.
S Có 144 cách xếp để các sách cùng môn đứng cạnh nhau. | Còn phải chọn thứ tự hai môn: $2.4!.3!=288$ cách.
D Có 720 cách xếp để ba quyển sách Lí đứng cạnh nhau. | Coi ba quyển Lí là một khối: $5!.3!=720$.
! Lớp 10D có 20 nam và 15 nữ. Chọn 4 bạn vào đội văn nghệ.
S Có $A_{15}^4$ cách chọn 4 bạn đều là nữ. | Không kể thứ tự nên là $C_{15}^4$.
D Có $C_{35}^4$ cách chọn 4 bạn bất kì. | Chọn 4 trong 35 bạn, không kể thứ tự.
D Có $C_{20}^2.C_{15}^2$ cách chọn 2 nam và 2 nữ. | Chọn 2 nam rồi chọn 2 nữ.
S Có $C_{35}^4-C_{20}^4$ cách chọn 4 bạn trong đó có ít nhất một nam. | Phải trừ đi số cách chọn 4 bạn đều là nữ: $C_{35}^4-C_{15}^4$.
> Một tổ có 6 nam và 4 nữ. Có bao nhiêu cách chọn 3 bạn sao cho có cả nam và nữ?
# 96 | cách
= Lấy số cách chọn 3 bạn bất kì trừ đi số cách chọn toàn nam và toàn nữ: $C_{10}^3-C_6^3-C_4^3=120-20-4=96$ cách.
> Có bao nhiêu cách xếp 5 bạn, trong đó có An và Bình, thành một hàng ngang sao cho An và Bình đứng ở hai đầu hàng?
# 12 | cách
= An và Bình có 2 cách đứng, ba bạn còn lại có $3!$ cách: $2.6=12$.
> Tìm số tự nhiên $n$ thoả mãn $A_n^2+C_n^2=45$.
# 6 |
= $n(n-1)+\dfrac{n(n-1)}{2}=45$ nên $n(n-1)=30$, $n=6$.
=== 25
? [NB] Hệ số của $a^2b^2$ trong khai triển $(a+b)^4$ là
+ 6
- 4
- 12
- 2
= Trong khai triển $(a+b)^4$, hệ số của $a^{4-k}b^k$ là $C_4^k$. Với $k=2$ được $C_4^2=6$.
? [TH] Hệ số của $x^2$ trong khai triển $(2x-1)^4$ là
+ 24
- $-24$
- 12
- 6
= Số hạng chứa $x^2$ là $C_4^2.(2x)^2.(-1)^2=6.4x^2=24x^2$ nên hệ số là 24.
? [TH] Số hạng chứa $x^3$ trong khai triển $(x-2)^5$ là
+ $40x^3$
- $-40x^3$
- $-80x^3$
- $10x^3$
= Số mũ của $x$ là 3 thì số mũ của $-2$ là 2, nên số hạng cần tìm là $C_5^2.x^3.(-2)^2=10.4x^3=40x^3$.
? [VD] Số hạng không chứa $x$ trong khai triển $\left(x+\dfrac1x\right)^4$ là
+ 6
- 4
- 1
- 0
= Số hạng không chứa $x$ khi $x$ và $\dfrac1x$ có cùng số mũ, tức là đều bằng 2: $C_4^2.x^2.\left(\dfrac1x\right)^2=6$.
! Cho biểu thức $P=(3x+2)^4$.
D Hệ số của $x^4$ trong khai triển là 81. | $3^4=81$.
D Hệ số của $x^3$ và hệ số của $x^2$ bằng nhau. | $C_4^1.3^3.2=216$ và $C_4^2.3^2.2^2=216$.
S Hệ số của $x$ trong khai triển là 24. | $C_4^3.3.2^3=96$.
S Tổng tất cả các hệ số trong khai triển bằng 81. | Cho $x=1$ được $5^4=625$.
! Xét hai khai triển $(1+x)^5$ và $(1-x)^5$.
S Hệ số của $x^3$ trong khai triển $(1-x)^5$ là 10. | Hệ số đó là $-C_5^3=-10$.
S Tổng tất cả các hệ số trong khai triển $(1-x)^5$ bằng 32. | Cho $x=1$ được 0.
D $(1+x)^5+(1-x)^5=2+20x^2+10x^4$. | Các số hạng chứa luỹ thừa lẻ của $x$ triệt tiêu.
D $1,1^5+0,9^5=2,201$. | Thay $x=0,1$: $2+0,2+0,001$.
> Biết hệ số của $x^3$ trong khai triển $(x+a)^4$ bằng 20. Tìm $a$.
# 5 |
= Số hạng chứa $x^3$ là $C_4^1.x^3.a=4ax^3$. Từ $4a=20$ được $a=5$.
> Tính $C_4^0+2C_4^1+4C_4^2+8C_4^3+16C_4^4$.
# 81 |
= Đây là khai triển của $(1+2)^4=81$.
=== 26
? [NB] Gieo một con xúc xắc hai lần liên tiếp. Số phần tử của không gian mẫu là
+ 36
- 12
- 6
- 64
= Mỗi lần gieo có 6 kết quả: $6.6=36$.
? [NB] Gieo một con xúc xắc. Biến cố “Số chấm xuất hiện là số chẵn” là tập hợp
+ $\{2;4;6\}$
- $\{1;3;5\}$
- $\{2;4\}$
- $\{2;3;5\}$
= Các mặt có số chấm chẵn là 2, 4, 6.
? [NB] Xác suất của biến cố chắc chắn bằng
+ 1
- 0
- 0,5
- 100
= Biến cố chắc chắn là $\Omega$ nên $P(\Omega)=\dfrac{n(\Omega)}{n(\Omega)}=1$.
? [TH] Gieo một con xúc xắc cân đối hai lần. Xác suất để tổng số chấm bằng 9 là
+ $\dfrac19$
- $\dfrac1{12}$
- $\dfrac14$
- $\dfrac16$
= Các kết quả thuận lợi là $(3;6)$, $(4;5)$, $(5;4)$, $(6;3)$: $\dfrac{4}{36}=\dfrac19$.
? [TH] Chọn ngẫu nhiên một tháng trong năm. Xác suất để tháng được chọn có 31 ngày là
+ $\dfrac7{12}$
- $\dfrac12$
- $\dfrac5{12}$
- $\dfrac23$
= Có 7 tháng có 31 ngày: 1, 3, 5, 7, 8, 10, 12.
? [TH] Rút ngẫu nhiên một lá bài từ bộ bài 52 lá. Xác suất để rút được lá cơ là
+ $\dfrac14$
- $\dfrac1{13}$
- $\dfrac1{52}$
- $\dfrac12$
= Bộ bài có 4 chất, mỗi chất 13 lá: $\dfrac{13}{52}=\dfrac14$.
? [VD] Gieo một đồng xu cân đối bốn lần. Xác suất để có ít nhất một lần xuất hiện mặt ngửa là
+ $\dfrac{15}{16}$
- $\dfrac1{16}$
- $\dfrac34$
- $\dfrac14$
= Biến cố đối là cả bốn lần đều sấp, có xác suất $\dfrac1{16}$.
! Gieo một con xúc xắc cân đối hai lần liên tiếp.
S Xác suất để lần thứ nhất ra mặt 1 chấm là $\dfrac1{36}$. | Lần thứ hai ra mặt nào cũng được: $\dfrac6{36}=\dfrac16$.
D Xác suất để cả hai lần đều ra mặt 6 chấm là $\dfrac1{36}$. | Chỉ có kết quả $(6;6)$.
D Xác suất để số chấm của hai lần hơn kém nhau 5 là $\dfrac1{18}$. | Có hai kết quả $(1;6)$ và $(6;1)$.
D Xác suất để tổng số chấm là số chẵn là $\dfrac12$. | Hai lần cùng chẵn hoặc cùng lẻ: $\dfrac{9+9}{36}$.
! Hộp có 5 viên bi đỏ, 3 viên bi xanh và 2 viên bi vàng cùng kích thước. Lấy ngẫu nhiên một viên bi.
S Xác suất để viên bi lấy ra không phải màu vàng là $\dfrac15$. | $1-\dfrac2{10}=\dfrac45$.
S Biến cố đối của biến cố “Lấy được bi đỏ” là “Lấy được bi xanh”. | Biến cố đối là “Không lấy được bi đỏ”, gồm cả bi xanh và bi vàng.
D Xác suất để lấy được viên bi đỏ là $\dfrac12$. | $\dfrac5{10}$.
D Nếu bỏ thêm vào hộp 2 viên bi vàng thì xác suất lấy được bi vàng là $\dfrac13$. | $\dfrac{4}{12}$.
> Gieo một con xúc xắc cân đối. Tính xác suất để số chấm xuất hiện lớn hơn 4 (làm tròn đến hàng phần trăm).
# 0,33 |
= Có hai mặt thuận lợi là 5 và 6: $\dfrac26\approx 0,33$.
> Chọn ngẫu nhiên một số nguyên từ 1 đến 40. Tính xác suất để số được chọn chia hết cho 5.
# 0,2 |
= Có 8 số chia hết cho 5: $\dfrac8{40}=0,2$.
> Gieo một con xúc xắc cân đối hai lần. Tính xác suất để có ít nhất một lần ra mặt 6 chấm (làm tròn đến hàng phần trăm).
# 0,31 |
= Không lần nào ra mặt 6 chấm có $5.5=25$ kết quả: $1-\dfrac{25}{36}=\dfrac{11}{36}\approx 0,31$.
=== 27
? [NB] Chọn ngẫu nhiên 3 bạn từ một nhóm 7 bạn. Số phần tử của không gian mẫu là
+ 35
- 210
- 21
- 343
= Chọn 3 bạn không kể thứ tự nên không gian mẫu có $C_7^3=\dfrac{7.6.5}{3!}=35$ phần tử.
? [NB] Hộp có 5 thẻ được đánh số từ 1 đến 5. Rút lần lượt hai thẻ, không trả lại thẻ đã rút. Số phần tử của không gian mẫu là
+ 20
- 10
- 25
- 9
= Có kể thứ tự rút: $5.4=20$.
? [TH] Hộp có 5 viên bi trắng và 3 viên bi đen. Lấy ngẫu nhiên đồng thời 2 viên. Xác suất để hai viên khác màu là
+ $\dfrac{15}{28}$
- $\dfrac{13}{28}$
- $\dfrac{15}{56}$
- $\dfrac5{14}$
= Có $C_8^2=28$ cách lấy 2 viên, trong đó $5.3=15$ cách lấy được một viên trắng và một viên đen. Xác suất là $\dfrac{15}{28}$.
? [TH] Xếp ngẫu nhiên bốn bạn An, Bình, Chi, Dũng thành một hàng dọc. Xác suất để An đứng đầu hàng là
+ $\dfrac14$
- $\dfrac1{24}$
- $\dfrac12$
- $\dfrac1{12}$
= Ba bạn còn lại có $3!$ cách xếp: $\dfrac{3!}{4!}=\dfrac14$.
? [TH] Rút ngẫu nhiên đồng thời 3 thẻ từ 10 thẻ được đánh số từ 1 đến 10. Xác suất để cả ba thẻ đều ghi số lẻ là
+ $\dfrac1{12}$
- $\dfrac18$
- $\dfrac1{10}$
- $\dfrac3{10}$
= Từ 1 đến 10 có 5 số lẻ. Có $C_{10}^3=120$ cách rút 3 thẻ, trong đó $C_5^3=10$ cách rút được ba số lẻ. Xác suất là $\dfrac{10}{120}=\dfrac1{12}$.
? [VD] Xếp ngẫu nhiên 6 bạn, trong đó có An và Bình, vào hai bàn, mỗi bàn 3 bạn. Xác suất để An và Bình ngồi cùng bàn là
+ $\dfrac25$
- $\dfrac12$
- $\dfrac13$
- $\dfrac15$
= Khi An đã có chỗ, Bình có 5 chỗ còn lại, trong đó 2 chỗ cùng bàn với An.
? [VD] Hộp có 10 bóng đèn, trong đó có 2 bóng hỏng. Lấy ngẫu nhiên 3 bóng. Xác suất để có đúng một bóng hỏng là
+ $\dfrac7{15}$
- $\dfrac8{15}$
- $\dfrac1{15}$
- $\dfrac15$
= Có $C_{10}^3=120$ cách lấy 3 bóng. Lấy 1 bóng hỏng và 2 bóng tốt có $C_2^1.C_8^2=2.28=56$ cách. Xác suất là $\dfrac{56}{120}=\dfrac7{15}$.
! Đội tuyển Toán có 6 học sinh lớp 10 và 4 học sinh lớp 11. Chọn ngẫu nhiên 3 em đi thi.
D Không gian mẫu có 120 phần tử. | $C_{10}^3=120$.
S Xác suất để cả ba em đều học lớp 10 là $\dfrac13$. | $\dfrac{C_6^3}{120}=\dfrac16$.
D Xác suất để có đúng hai em lớp 10 là $\dfrac12$. | $\dfrac{C_6^2.4}{120}=\dfrac{60}{120}$.
D Xác suất để có ít nhất một em lớp 11 là $\dfrac56$. | $1-\dfrac16$.
! Rút ngẫu nhiên đồng thời hai thẻ từ 5 thẻ được đánh số 1; 2; 3; 4; 5.
S Xác suất để tổng hai số là số chẵn là $\dfrac12$. | Hai số cùng lẻ hoặc cùng chẵn: $\dfrac{3+1}{10}=\dfrac25$.
D Không gian mẫu có 10 phần tử. | $C_5^2=10$.
S Xác suất để rút được thẻ ghi số 5 là $\dfrac12$. | Thẻ còn lại có 4 cách chọn: $\dfrac4{10}=\dfrac25$.
D Xác suất để tổng hai số bằng 5 là $\dfrac15$. | Có hai kết quả $\{1;4\}$ và $\{2;3\}$.
> Hộp có 4 viên bi đỏ, 5 viên bi xanh và 3 viên bi vàng. Lấy ngẫu nhiên đồng thời 2 viên. Tính xác suất để hai viên cùng màu (làm tròn đến hàng phần trăm).
# 0,29 |
= Có $C_{12}^2=66$ cách lấy 2 viên. Cùng màu là cùng đỏ, cùng xanh hoặc cùng vàng: $C_4^2+C_5^2+C_3^2=6+10+3=19$ cách. Xác suất là $\dfrac{19}{66}\approx 0,29$.
> Chọn ngẫu nhiên 3 bạn từ một nhóm có 5 nam và 3 nữ. Tính xác suất để trong 3 bạn được chọn, số nam nhiều hơn số nữ (làm tròn đến hàng phần trăm).
# 0,71 |
= Có $C_8^3=56$ cách chọn 3 bạn. Số nam nhiều hơn khi có 3 nam, hoặc 2 nam và 1 nữ: $C_5^3+C_5^2.C_3^1=10+30=40$ cách. Xác suất là $\dfrac{40}{56}\approx 0,71$.
> Hoa chọn ngẫu nhiên ba chữ số đôi một khác nhau từ 0 đến 9, xếp thành một mã. Tính xác suất để mã đó không có chữ số 0.
# 0,7 |
= Số mã có thể lập là $A_{10}^3=720$, số mã không có chữ số 0 là $A_9^3=504$. Xác suất là $\dfrac{504}{720}=0,7$.
`);
