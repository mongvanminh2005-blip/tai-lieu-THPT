/* Câu hỏi chương VI, VII. Cú pháp xem đầu tệp bank.js. */
themCauHoi(String.raw`
=== 15
? [NB] Tập xác định của hàm số $y=\dfrac{2x+1}{x-3}$ là
+ $\R\setminus\{3\}$
- $\R$
- $\R\setminus\{-3\}$
- $(3;+\infty)$
= Mẫu thức phải khác 0: $x\ne 3$.
? [NB] Cho hàm số $f(x)=x^2-3x$. Giá trị $f(-2)$ là
+ 10
- 2
- −2
- −10
= Thay $x=-2$ vào hàm số: $f(-2)=(-2)^2-3.(-2)=4+6=10$.
? [NB] Hệ thức nào sau đây cho $y$ là hàm số của $x$?
+ $y=x^2-1$
- $y^2=x$
- $x^2+y^2=4$
- $|y|=x$
= Mỗi giá trị của $x$ phải cho đúng một giá trị của $y$. Ở ba hệ thức còn lại, có giá trị của $x$ cho hai giá trị của $y$.
? [TH] Tập xác định của hàm số $y=\sqrt{2x-6}$ là
+ $[3;+\infty)$
- $(3;+\infty)$
- $(-\infty;3]$
- $[-3;+\infty)$
= Biểu thức trong căn phải không âm: $2x-6\ge 0$, tức là $x\ge 3$. Tập xác định là $[3;+\infty)$.
? [TH] Điểm nào sau đây thuộc đồ thị của hàm số $y=\dfrac{x+1}{x-2}$?
+ $(3;4)$
- $(1;2)$
- $\left(0;\dfrac12\right)$
- $(2;3)$
= $x=3$ thì $y=\dfrac{4}{1}=4$. Với $x=1$ và $x=0$ thì $y$ bằng $-2$ và $-\dfrac12$; hàm số không xác định tại $x=2$.
? [TH] Cho hàm số $y=f(x)$ xác định trên $[-3;4]$ có đồ thị như hình bên. Hàm số nghịch biến trên khoảng nào?
@ gapkhuc
+ $(-1;2)$
- $(-3;-1)$
- $(2;4)$
- $(-3;2)$
= Trên $(-1;2)$ đồ thị đi xuống từ trái sang phải. Trên $(-3;-1)$ và $(2;4)$ đồ thị đi lên.
? [TH] Cho hàm số $y=f(x)$ xác định trên $[-3;4]$ có đồ thị như hình bên. Tập giá trị của hàm số là
@ gapkhuc
+ $[-2;3]$
- $[-3;4]$
- $[-1;3]$
- $[-2;1]$
= Điểm thấp nhất có tung độ −2, điểm cao nhất có tung độ 3. $[-3;4]$ là tập xác định.
? [TH] Hàm số $y=(m-2)x+1$ đồng biến trên $\R$ khi
+ $m>2$
- $m<2$
- $m\ge 2$
- $m>0$
= Hàm số $y=ax+b$ đồng biến trên $\R$ khi $a>0$. Khi $m=2$ ta được hàm số hằng.
? [VD] Tập xác định của hàm số $y=\sqrt{x+1}+\dfrac{1}{x-2}$ là
+ $[-1;+\infty)\setminus\{2\}$
- $(-1;+\infty)\setminus\{2\}$
- $[-1;+\infty)$
- $\R\setminus\{2\}$
= Căn thức cần $x+1\ge 0$, tức là $x\ge -1$; mẫu thức cần $x\ne 2$. Kết hợp lại được $[-1;+\infty)\setminus\{2\}$.
? [VD] Một hãng taxi tính giá 15 nghìn đồng cho kilômét đầu tiên và 12 nghìn đồng cho mỗi kilômét tiếp theo. Số tiền $y$ (nghìn đồng) phải trả khi đi $x$ km ($x>1$) là
+ $y=12x+3$
- $y=12x+15$
- $y=15x+12$
- $y=15x-3$
= Kilômét đầu tiên trả 15 nghìn đồng, $x-1$ km còn lại trả $12(x-1)$ nghìn đồng. Vậy $y=15+12(x-1)=12x+3$.

! Cho hàm số $f(x)=\begin{cases}2x+1&\text{khi }x\ge 0\\ x^2-1&\text{khi }x<0\end{cases}$.
S $f(0)=-1$. | $x=0$ thuộc trường hợp $x\ge 0$ nên $f(0)=1$.
D $f(2)=5$. | $2\ge 0$ nên $f(2)=2.2+1=5$.
D $f(-3)=8$. | $-3<0$ nên $f(-3)=(-3)^2-1=8$.
S Đồ thị của hàm số cắt trục hoành tại hai điểm. | $2x+1=0$ có nghiệm $x=-\dfrac12$ (loại vì $x\ge 0$); $x^2-1=0$ với $x<0$ có nghiệm $x=-1$. Chỉ có một điểm chung.
! Đồ thị ở hình bên cho biết quãng đường $s$ (km) một ô tô đi được theo thời gian $t$ (giờ).
@ quangduong
D Trong giờ đầu tiên ô tô đi được 40 km. | Tại $t=1$ thì $s=40$.
D Ô tô dừng nghỉ trong 1 giờ. | Từ $t=1$ đến $t=2$, quãng đường không đổi.
S Tốc độ của ô tô sau khi nghỉ bằng tốc độ trước khi nghỉ. | Trước khi nghỉ là 40 km/h, sau khi nghỉ là $\dfrac{140-40}{4-2}=50$ km/h.
S Tốc độ trung bình trên cả hành trình, kể cả lúc nghỉ, là 45 km/h. | $\dfrac{140}{4}=35$ km/h. Không lấy trung bình cộng của 40 và 50.

> Cho hàm số $f(x)=\dfrac{3x-1}{x+2}$. Tính $f(5)$.
# 2 |
= Thay $x=5$ vào hàm số: $f(5)=\dfrac{3.5-1}{5+2}=\dfrac{14}{7}=2$.
> Có bao nhiêu số nguyên thuộc tập xác định của hàm số $y=\sqrt{x+3}+\sqrt{5-x}$?
# 9 | số
= Tập xác định là $[-3;5]$, có 9 số nguyên.
> Giá nước sinh hoạt là 6 nghìn đồng/m³ cho 10 m³ đầu tiên và 8 nghìn đồng/m³ cho phần vượt quá 10 m³. Một gia đình dùng 17 m³ phải trả bao nhiêu nghìn đồng?
# 116 | nghìn đồng
= 10 m³ đầu trả $10.6=60$ nghìn đồng, 7 m³ vượt quá trả $7.8=56$ nghìn đồng. Tổng cộng $60+56=116$ nghìn đồng.
> Hàm số $y=ax+b$ có đồ thị đi qua hai điểm $(1;5)$ và $(3;11)$. Tính giá trị của hàm số tại $x=10$.
# 32 |
= $a=\dfrac{11-5}{3-1}=3$, $b=2$ nên $y(10)=32$.

=== 16
? [NB] Toạ độ đỉnh của parabol $y=x^2-4x+1$ là
+ $(2;-3)$
- $(2;3)$
- $(-2;13)$
- $(4;1)$
= Hoành độ đỉnh là $x_I=-\dfrac{b}{2a}=2$. Thay vào hàm số được $y_I=4-8+1=-3$ nên đỉnh là $(2;-3)$.
? [NB] Trục đối xứng của parabol $y=-2x^2+8x-3$ là đường thẳng
+ $x=2$
- $x=-2$
- $x=4$
- $y=2$
= Trục đối xứng là đường thẳng $x=-\dfrac{b}{2a}=-\dfrac{8}{2.(-2)}=2$.
? [NB] Hàm số nào sau đây là hàm số bậc hai?
+ $y=3-x^2$
- $y=2x+1$
- $y=\dfrac{1}{x^2}$
- $y=x^3-x^2$
= Hàm số bậc hai có dạng $y=ax^2+bx+c$ với $a\ne 0$. Ở đây $a=-1$, $b=0$, $c=3$.
? [TH] Đồ thị ở hình bên là của hàm số nào?
@ parabol1
+ $y=x^2-2x-3$
- $y=x^2+2x-3$
- $y=-x^2+2x+3$
- $y=x^2-2x+3$
= Bề lõm quay lên nên $a>0$; đồ thị cắt $Ox$ tại $x=-1$ và $x=3$, cắt $Oy$ tại $y=-3$.
? [TH] Hàm số $y=x^2-6x+5$ nghịch biến trên khoảng
+ $(-\infty;3)$
- $(3;+\infty)$
- $(1;5)$
- $(-3;+\infty)$
= $a=1>0$ nên hàm số nghịch biến trên $\left(-\infty;-\dfrac{b}{2a}\right)=(-\infty;3)$.
? [TH] Giá trị lớn nhất của hàm số $y=-x^2+4x+1$ là
+ 5
- 1
- 2
- 4
= $a<0$ nên hàm số đạt giá trị lớn nhất tại đỉnh $x=2$: $y=-4+8+1=5$.
? [TH] Hàm số $y=ax^2+bx+c$ có đồ thị như hình bên. Khẳng định nào sau đây đúng?
@ parabol2
+ $a<0,\ b>0,\ c>0$
- $a<0,\ b<0,\ c>0$
- $a<0,\ b>0,\ c<0$
- $a>0,\ b>0,\ c>0$
= Bề lõm quay xuống nên $a<0$. Đỉnh có hoành độ $-\dfrac{b}{2a}>0$ nên $b>0$. Đồ thị cắt $Oy$ phía trên $O$ nên $c>0$.
? [TH] Bảng biến thiên ở hình bên là của hàm số nào?
@ bbt
+ $y=x^2+2x-3$
- $y=x^2-2x-3$
- $y=-x^2-2x-5$
- $y=x^2+2x-1$
= Hàm số có giá trị nhỏ nhất $-4$ tại $x=-1$ nên $a>0$ và đỉnh là $(-1;-4)$. Kiểm tra: $1-2-3=-4$.
? [VD] Parabol $y=ax^2+bx+2$ có đỉnh $I(1;-1)$. Giá trị của $a$ là
+ 3
- −3
- 1
- 6
= $-\dfrac{b}{2a}=1$ nên $b=-2a$. Thay toạ độ $I$: $a-2a+2=-1$ nên $a=3$.
? [VD] Một quả bóng được ném lên, độ cao sau $t$ giây là $h(t)=-5t^2+20t+1$ (mét). Độ cao lớn nhất của quả bóng là
+ 21 m
- 2 m
- 20 m
- 41 m
= Đạt được khi $t=2$: $h(2)=-20+40+1=21$ m.
? [VD] Bác An có 40 m lưới để rào ba cạnh của một mảnh vườn hình chữ nhật, cạnh còn lại là bức tường (hình bên). Diện tích lớn nhất của mảnh vườn là
@ vuon
+ 200 m²
- 100 m²
- 150 m²
- 400 m²
= $S=x(40-2x)=-2x^2+40x$ lớn nhất khi $x=10$, khi đó $S=200$ m².

! Cho hàm số $y=x^2-4x+3$ có đồ thị $(P)$.
S Hàm số đồng biến trên khoảng $(1;+\infty)$. | Hàm số chỉ đồng biến trên $(2;+\infty)$.
D $(P)$ cắt trục hoành tại hai điểm có hoành độ 1 và 3. | $x^2-4x+3=(x-1)(x-3)$.
D $(P)$ có đỉnh $I(2;-1)$. | $x_I=2$, $y_I=4-8+3=-1$.
S Giá trị nhỏ nhất của hàm số trên đoạn $[3;5]$ bằng $-1$. | Trên $[3;5]$ hàm số đồng biến nên giá trị nhỏ nhất là $y(3)=0$.
! Một cổng vòm hình parabol cao 8 m, hai chân cổng cách nhau 8 m. Chọn hệ trục $Oxy$ như hình bên, gốc $O$ là trung điểm đoạn nối hai chân cổng.
@ cong
D Đỉnh cổng có toạ độ $(0;8)$. | Đỉnh nằm trên $Oy$ và cao 8 m.
D Parabol có phương trình $y=-\dfrac12x^2+8$. | Đỉnh $(0;8)$ và đi qua $(4;0)$: $16a+8=0$ nên $a=-\dfrac12$.
S Tại vị trí cách $O$ một khoảng 2 m, cổng cao 7 m. | $y(2)=-2+8=6$ m.
D Một xe tải rộng 4 m, cao 5 m chạy chính giữa cổng thì đi lọt. | Mép xe cách $O$ 2 m, tại đó cổng cao 6 m, lớn hơn 5 m.

> Parabol $y=x^2+bx+c$ đi qua hai điểm $A(1;0)$ và $B(0;5)$. Tìm $b$.
# −6 |
= $c=5$ và $1+b+5=0$ nên $b=-6$.
> Tìm giá trị nhỏ nhất của hàm số $y=2x^2-8x+11$.
# 3 |
= Đạt được khi $x=2$: $y=8-16+11=3$.
> Một cửa hàng nhập mỗi chiếc bánh với giá 20 nghìn đồng. Nếu bán mỗi chiếc với giá $x$ nghìn đồng thì mỗi ngày bán được $60-x$ chiếc. Giá bán mỗi chiếc là bao nhiêu nghìn đồng để tiền lãi mỗi ngày lớn nhất?
# 40 | nghìn đồng
= Tiền lãi $L=(x-20)(60-x)=-x^2+80x-1200$ lớn nhất khi $x=40$.
> Dây cáp của một cầu treo có dạng parabol $y=\dfrac{1}{50}x^2+5$ (đơn vị: m), hai đầu dây gắn vào đỉnh hai trụ tại $x=-50$ và $x=50$, mặt cầu là trục $Ox$. Mỗi trụ cao bao nhiêu mét so với mặt cầu?
# 55 | m
= Trụ cao bằng tung độ của dây cáp tại $x=50$: $y=\dfrac{1}{50}.50^2+5=55$ m.

=== 17
? [NB] Biểu thức nào sau đây là tam thức bậc hai?
+ $f(x)=2-3x+x^2$
- $f(x)=2x-3$
- $f(x)=x^3-x$
- $f(x)=x^2-\sqrt x$
= Tam thức bậc hai có dạng $ax^2+bx+c$ với $a\ne 0$.
? [NB] Tam thức $f(x)=x^2-5x+6$ âm khi và chỉ khi
+ $2<x<3$
- $x<2$ hoặc $x>3$
- $-3<x<-2$
- $2\le x\le 3$
= $f(x)$ có hai nghiệm 2; 3 và $a>0$ nên $f(x)<0$ ở trong khoảng hai nghiệm.
? [NB] Cho $f(x)=ax^2+bx+c$ có $a>0$ và $\Delta<0$. Khẳng định nào sau đây đúng?
+ $f(x)>0$ với mọi $x\in\R$.
- $f(x)<0$ với mọi $x\in\R$.
- Phương trình $f(x)=0$ có hai nghiệm phân biệt.
- Phương trình $f(x)=0$ có nghiệm kép.
= Khi $\Delta<0$, $f(x)$ luôn cùng dấu với hệ số $a$.
? [TH] Tập nghiệm của bất phương trình $x^2-3x-4\le 0$ là
+ $[-1;4]$
- $(-1;4)$
- $[-4;1]$
- $(-\infty;-1]\cup[4;+\infty)$
= Tam thức có nghiệm $-1$; 4 và $a>0$ nên không dương trên đoạn $[-1;4]$.
? [TH] Tập nghiệm của bất phương trình $-x^2+2x+3<0$ là
+ $(-\infty;-1)\cup(3;+\infty)$
- $(-1;3)$
- $(-\infty;-3)\cup(1;+\infty)$
- $[-1;3]$
= Tam thức có nghiệm $-1$; 3 và $a=-1<0$ nên âm ở ngoài khoảng hai nghiệm.
? [TH] Bảng xét dấu ở hình bên là của tam thức nào?
@ xetdau
+ $f(x)=x^2+x-2$
- $f(x)=x^2-x-2$
- $f(x)=-x^2-x+2$
- $f(x)=x^2+3x+2$
= Hai nghiệm là $-2$ và 1; dấu ở ngoài khoảng hai nghiệm là dấu cộng nên $a>0$: $f(x)=(x+2)(x-1)$.
? [TH] Bất phương trình nào sau đây có tập nghiệm là $\R$?
+ $x^2-2x+5>0$
- $x^2-4x+4>0$
- $x^2-x-1>0$
- $-x^2+x-3>0$
= $\Delta'=1-5<0$ và $a>0$. Bất phương trình $x^2-4x+4>0$ không đúng tại $x=2$.
? [VD] Tất cả các giá trị của $m$ để $x^2-2mx+9>0$ với mọi $x\in\R$ là
+ $-3<m<3$
- $-3\le m\le 3$
- $m<-3$ hoặc $m>3$
- $m<3$
= Hệ số $a=1>0$ nên tam thức luôn dương khi $\Delta'=m^2-9<0$, tức là $-3<m<3$.
? [VD] Số nghiệm nguyên của bất phương trình $x^2-7x+10<0$ là
+ 2
- 1
- 3
- 4
= $2<x<5$ nên $x=3$ hoặc $x=4$.
? [VD] Lợi nhuận khi bán $x$ sản phẩm là $P(x)=-x^2+50x-400$ (nghìn đồng). Cửa hàng có lãi khi
+ $10<x<40$
- $x<10$ hoặc $x>40$
- $x>10$
- $20<x<30$
= Có lãi khi $P(x)>0$. Hai nghiệm của $P(x)$ là 10 và 40, $a<0$ nên $P(x)>0$ ở trong khoảng hai nghiệm.

! Cho tam thức $f(x)=-x^2+4x-3$.
D $f(x)$ có hai nghiệm là 1 và 3. | $f(x)=-(x-1)(x-3)$.
S $f(x)\le 0$ với mọi $x\in\R$. | Chẳng hạn $f(2)=1>0$.
D $f(x)>0$ khi $1<x<3$. | $a<0$ nên $f(x)$ dương ở trong khoảng hai nghiệm.
S Bất phương trình $f(x)\ge 0$ có đúng 2 nghiệm nguyên. | Tập nghiệm là $[1;3]$, có 3 số nguyên: 1; 2; 3.
! Cho $f(x)=x^2-2(m+1)x+m+3$ với $m$ là tham số.
D Khi $m=0$, $f(x)>0$ với mọi $x\in\R$. | $f(x)=x^2-2x+3=(x-1)^2+2$.
D Phương trình $f(x)=0$ có nghiệm kép khi $m=1$ hoặc $m=-2$. | $\Delta'=(m+1)^2-(m+3)=m^2+m-2=(m-1)(m+2)$.
S Phương trình $f(x)=0$ có hai nghiệm phân biệt khi $-2<m<1$. | $\Delta'>0$ khi $m<-2$ hoặc $m>1$.
D Có đúng 2 số nguyên $m$ để $f(x)>0$ với mọi $x\in\R$. | Cần $-2<m<1$ nên $m=-1$ hoặc $m=0$.

> Có bao nhiêu số nguyên là nghiệm của bất phương trình $x^2-2x-8\le 0$?
# 7 | số
= Tập nghiệm là $[-2;4]$, có 7 số nguyên.
> Tìm số nguyên $m$ nhỏ nhất để $x^2-4x+m>0$ với mọi $x\in\R$.
# 5 |
= Hệ số $a=1>0$ nên tam thức luôn dương khi $\Delta'=4-m<0$, tức là $m>4$. Số nguyên nhỏ nhất là $m=5$.
> Một vật được ném lên, độ cao sau $t$ giây là $h(t)=-5t^2+30t$ (mét). Vật ở độ cao lớn hơn 25 m trong khoảng thời gian dài bao nhiêu giây?
# 4 | giây
= Cần $-5t^2+30t>25$, tức là $t^2-6t+5<0$ nên $1<t<5$. Khoảng thời gian dài $5-1=4$ giây.
> Một mảnh vườn hình chữ nhật có chu vi 50 m và diện tích không nhỏ hơn 150 m². Một cạnh của mảnh vườn dài nhiều nhất bao nhiêu mét?
# 15 | m
= $x(25-x)\ge 150$ hay $x^2-25x+150\le 0$ nên $10\le x\le 15$.

=== 18
? [NB] Sau khi bình phương hai vế của phương trình $\sqrt{f(x)}=g(x)$ và giải phương trình nhận được, ta cần
+ thử lại các giá trị tìm được vào phương trình ban đầu.
- loại các nghiệm âm.
- loại các nghiệm không nguyên.
- kết luận ngay các giá trị đó là nghiệm.
= Phép bình phương có thể làm xuất hiện giá trị không phải nghiệm của phương trình ban đầu.
? [NB] Giá trị $x=2$ là nghiệm của phương trình nào sau đây?
+ $\sqrt{x+2}=x$
- $\sqrt{x+2}=-x$
- $\sqrt{2x}=x-1$
- $\sqrt{x-1}=x$
= Thay $x=2$ vào từng phương trình. Chỉ có $\sqrt{x+2}=x$ đúng, vì vế trái $\sqrt{2+2}=2$ bằng vế phải.
? [NB] Bình phương hai vế của phương trình $\sqrt{x^2-3x+1}=\sqrt{x-2}$ rồi rút gọn, ta được
+ $x^2-4x+3=0$
- $x^2-4x-1=0$
- $x^2-2x-1=0$
- $x^2-2x+3=0$
= $x^2-3x+1=x-2$ hay $x^2-4x+3=0$.
? [TH] Phương trình $\sqrt{2x+3}=x$ có tập nghiệm là
+ $\{3\}$
- $\{-1\}$
- $\{-1;3\}$
- $\varnothing$
= Bình phương được $x^2-2x-3=0$ nên $x=-1$ hoặc $x=3$. Thử lại: $x=-1$ cho $1=-1$, sai.
? [TH] Số nghiệm của phương trình $\sqrt{x^2-3x+1}=\sqrt{x-2}$ là
+ 1
- 0
- 2
- 3
= $x^2-4x+3=0$ có nghiệm 1 và 3. Với $x=1$ thì $x-2<0$ nên loại; $x=3$ thoả mãn.
? [TH] Nghiệm của phương trình $\sqrt{x^2+5}=x+1$ là
+ $x=2$
- $x=-2$
- $x=3$
- $x=4$
= $x^2+5=x^2+2x+1$ nên $x=2$. Thử lại: $\sqrt9=3$, đúng.
? [TH] Phương trình $\sqrt{x-3}=-2$
+ vô nghiệm.
- có nghiệm $x=7$.
- có nghiệm $x=1$.
- có nghiệm $x=-1$.
= Vế trái không âm, vế phải âm.
? [TH] Phương trình $\sqrt{x^2+mx+2}=x+1$ nhận $x=1$ làm nghiệm khi $m$ bằng
+ 1
- −1
- 3
- 4
= Thay $x=1$: $\sqrt{m+3}=2$ nên $m=1$.
? [VD] Tổng các nghiệm của phương trình $\sqrt{2x^2-4x+9}=x+3$ là
+ 10
- 0
- 4
- −10
= Bình phương được $x^2-10x=0$ nên $x=0$ hoặc $x=10$. Cả hai đều thoả mãn: $\sqrt9=3$ và $\sqrt{169}=13$.
? [VD] Một chiếc thang dài 5 m dựa vào tường. Khoảng cách từ đỉnh thang đến mặt đất lớn hơn khoảng cách từ chân thang đến tường 1 m. Khoảng cách từ chân thang đến tường là
+ 3 m
- 2 m
- 3,5 m
- 4 m
= Gọi $x$ (m) là khoảng cách từ chân thang đến tường thì đỉnh thang cao $x+1$. Theo định lí Pythagore, $x^2+(x+1)^2=25$, tức là $x^2+x-12=0$, nhận nghiệm dương $x=3$.

! Cho phương trình $\sqrt{2x^2-3x-1}=x-1$.
D Bình phương hai vế và rút gọn được $x^2-x-2=0$. | $2x^2-3x-1=x^2-2x+1$.
D Phương trình $x^2-x-2=0$ có hai nghiệm $-1$ và 2. | $x^2-x-2=(x+1)(x-2)$.
S Cả hai giá trị $-1$ và 2 đều là nghiệm của phương trình đã cho. | Với $x=-1$: vế trái bằng 2, vế phải bằng $-2$.
D Phương trình đã cho có nghiệm duy nhất $x=2$. | Với $x=2$: $\sqrt{8-6-1}=1$, bằng vế phải.
! Một người ở vị trí $A$ cách bờ biển một khoảng $AB=4$ km, cần đến vị trí $C$ trên bờ với $BC=7$ km (hình bên). Người đó chèo thuyền thẳng đến điểm $M$ thuộc đoạn $BC$ với tốc độ 3 km/h rồi đi bộ đến $C$. Đặt $BM=x$ (km).
@ bobien
D $AM=\sqrt{x^2+16}$ (km). | Tam giác $ABM$ vuông tại $B$.
D Khi $x=3$ thì quãng đường chèo thuyền dài 5 km. | $\sqrt{9+16}=5$.
S Quãng đường đi bộ dài $x$ km. | Quãng đường đi bộ là $MC=7-x$ (km).
D Nếu thời gian chèo thuyền là 100 phút thì $x=3$. | 100 phút bằng $\dfrac53$ giờ nên $AM=5$, suy ra $x^2=9$.

> Tìm nghiệm của phương trình $\sqrt{3x+4}=x$.
# 4 |
= $x^2-3x-4=0$ có nghiệm $-1$ và 4. Thử lại chỉ $x=4$ thoả mãn.
> Phương trình $\sqrt{x^2-5x+4}=\sqrt{-2x^2+4x-2}$ có bao nhiêu nghiệm?
# 1 | nghiệm
= Bình phương được $3x^2-9x+6=0$ nên $x=1$ hoặc $x=2$. Với $x=2$, biểu thức dưới căn bằng $-2<0$ nên loại; $x=1$ thoả mãn.
> Tính tích các nghiệm của phương trình $\sqrt{2x^2+x+3}=\sqrt{x^2+5x}$.
# 3 |
= Bình phương được $x^2-4x+3=0$ nên $x=1$ hoặc $x=3$. Cả hai đều thoả mãn.
> Một sợi cáp nối đỉnh cột cao 8 m với một điểm neo trên mặt đất (hình bên). Sợi cáp dài hơn khoảng cách từ chân cột đến điểm neo 2 m. Tính khoảng cách từ chân cột đến điểm neo.
@ cap
# 15 | m
= $\sqrt{x^2+64}=x+2$ nên $64=4x+4$, $x=15$. Thử lại: $\sqrt{289}=17$, đúng.

=== 19
? [NB] Một vectơ pháp tuyến của đường thẳng $2x-3y+5=0$ là
+ $\vec n=(2;-3)$
- $\vec n=(3;2)$
- $\vec n=(2;3)$
- $\vec n=(-3;5)$
= Đường thẳng $ax+by+c=0$ có vectơ pháp tuyến $(a;b)$. Vectơ $(3;2)$ là vectơ chỉ phương.
? [NB] Một vectơ chỉ phương của đường thẳng $\begin{cases}x=1+2t\\ y=3-t\end{cases}$ là
+ $\vec u=(2;-1)$
- $\vec u=(1;3)$
- $\vec u=(2;1)$
- $\vec u=(1;2)$
= Vectơ chỉ phương gồm các hệ số của $t$. $(1;3)$ là toạ độ một điểm thuộc đường thẳng.
? [NB] Điểm nào sau đây thuộc đường thẳng $x+2y-4=0$?
+ $(2;1)$
- $(1;2)$
- $(4;1)$
- $(0;4)$
= Thay toạ độ từng điểm vào phương trình. Điểm $(2;1)$ thoả mãn vì $2+2.1-4=0$, ba điểm còn lại cho kết quả khác 0.
? [TH] Đường thẳng đi qua $A(1;2)$ và có vectơ pháp tuyến $\vec n=(3;-1)$ có phương trình là
+ $3x-y-1=0$
- $3x-y+1=0$
- $3x+y-5=0$
- $x+3y-7=0$
= $3(x-1)-(y-2)=0$ hay $3x-y-1=0$.
? [TH] Đường thẳng đi qua $A(2;-1)$ và có vectơ chỉ phương $\vec u=(3;4)$ có phương trình tham số là
+ $\begin{cases}x=2+3t\\ y=-1+4t\end{cases}$
- $\begin{cases}x=3+2t\\ y=4-t\end{cases}$
- $\begin{cases}x=2+4t\\ y=-1+3t\end{cases}$
- $\begin{cases}x=2+4t\\ y=-1-3t\end{cases}$
= Phương trình tham số: $x=x_0+at$, $y=y_0+bt$ với $\vec u=(a;b)$.
? [TH] Đường thẳng đi qua hai điểm $A(3;0)$ và $B(0;-2)$ có phương trình là
+ $2x-3y-6=0$
- $2x+3y-6=0$
- $3x-2y-6=0$
- $2x-3y+6=0$
= Phương trình đoạn chắn là $\dfrac x3+\dfrac{y}{-2}=1$. Nhân hai vế với 6 được $2x-3y=6$, tức là $2x-3y-6=0$.
? [TH] Đường thẳng $d$ ở hình bên có phương trình là
@ duongthang
+ $x-2y+2=0$
- $x+2y-2=0$
- $x-2y-2=0$
- $2x-y+1=0$
= $d$ đi qua $(-2;0)$ và $(0;1)$. Cả hai điểm thoả mãn $x-2y+2=0$.
? [TH] Nhiệt độ $y$ (°F) và $x$ (°C) liên hệ theo một đường thẳng đi qua hai điểm $(0;32)$ và $(100;212)$. Phương trình đường thẳng đó là
+ $9x-5y+160=0$
- $5x-9y+160=0$
- $9x-5y-160=0$
- $9x+5y-160=0$
= $y=1,8x+32$, nhân hai vế với 5 được $9x-5y+160=0$.
? [VD] Cho $A(1;3)$ và $B(5;1)$. Đường trung trực của đoạn thẳng $AB$ có phương trình là
+ $2x-y-4=0$
- $x+2y-7=0$
- $2x-y+4=0$
- $2x+y-8=0$
= Đi qua trung điểm $(3;2)$, vectơ pháp tuyến $\vt{AB}=(4;-2)$, cùng phương với $(2;-1)$.
? [VD] Tam giác $ABC$ có $A(1;2)$, $B(-1;0)$, $C(3;2)$. Đường cao kẻ từ $A$ có phương trình là
+ $2x+y-4=0$
- $2x+y-5=0$
- $x-2y+3=0$
- $2x-y=0$
= Đường cao đi qua $A$, vectơ pháp tuyến $\vt{BC}=(4;2)$, cùng phương với $(2;1)$: $2(x-1)+(y-2)=0$.

! Cho hai điểm $A(1;1)$ và $B(4;5)$.
D $\vec u=(3;4)$ là một vectơ chỉ phương của đường thẳng $AB$. | $\vt{AB}=(3;4)$.
D Đường thẳng $AB$ có phương trình $4x-3y-1=0$. | Thay toạ độ $A$ và $B$ đều được 0.
S Đường thẳng $AB$ đi qua điểm $C(7;8)$. | $4.7-3.8-1=3\ne 0$.
S Đường thẳng đi qua $A$ và vuông góc với $AB$ có phương trình $4x+3y-7=0$. | Vectơ pháp tuyến là $\vt{AB}=(3;4)$ nên phương trình là $3x+4y-7=0$.
! Một xe chuyển động thẳng đều, vị trí sau $t$ giờ là điểm $M$ có toạ độ $\begin{cases}x=2+30t\\ y=5-40t\end{cases}$ (đơn vị: km).
S Tốc độ của xe là 70 km/h. | $\sqrt{30^2+40^2}=50$ km/h.
D Tại thời điểm $t=0$, xe ở vị trí $(2;5)$. | Thay $t=0$.
S Sau 1 giờ, xe ở vị trí $(32;45)$. | $y=5-40=-35$ nên xe ở $(32;-35)$.
D Xe chạy trên đường thẳng $4x+3y-23=0$. | $4(2+30t)+3(5-40t)-23=0$ với mọi $t$.

> Đường thẳng $3x+4y-24=0$ cùng hai trục toạ độ tạo thành một tam giác. Tính diện tích tam giác đó.
# 24 |
= Đường thẳng cắt các trục tại $(8;0)$ và $(0;6)$ nên $S=\dfrac12.8.6=24$.
> Điểm $M(m;3)$ thuộc đường thẳng $\begin{cases}x=1+2t\\ y=-1+t\end{cases}$. Tìm $m$.
# 9 |
= $-1+t=3$ nên $t=4$ và $m=1+8=9$.
> Tính hệ số góc của đường thẳng $5x-2y+1=0$.
# 2,5 |
= Rút $y$ từ phương trình: $2y=5x+1$ nên $y=\dfrac52x+\dfrac12$. Hệ số góc là $\dfrac52=2,5$.
> Đường thẳng đi qua $M(2;3)$ và song song với đường thẳng $x-2y+5=0$ cắt trục $Oy$ tại điểm có tung độ bằng bao nhiêu?
# 2 |
= Phương trình là $x-2y+4=0$. Cho $x=0$ được $y=2$.

=== 20
? [NB] Khoảng cách từ điểm $M(x_0;y_0)$ đến đường thẳng $\Delta:ax+by+c=0$ là
+ $\dfrac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$
- $\dfrac{|ax_0+by_0+c|}{a^2+b^2}$
- $\dfrac{ax_0+by_0+c}{\sqrt{a^2+b^2}}$
- $\dfrac{|ax_0+by_0|}{\sqrt{a^2+b^2}}$
= Tử số có dấu giá trị tuyệt đối, mẫu số là độ dài vectơ pháp tuyến.
? [NB] Hai đường thẳng $x-2y+1=0$ và $2x-4y+5=0$
+ song song với nhau.
- trùng nhau.
- vuông góc với nhau.
- cắt nhau nhưng không vuông góc.
= So sánh tỉ số các hệ số: $\dfrac12=\dfrac{-2}{-4}\ne\dfrac15$ nên hai đường thẳng song song.
? [NB] Đường thẳng $2x+y-1=0$ vuông góc với đường thẳng nào sau đây?
+ $x-2y+3=0$
- $2x-y+3=0$
- $x+2y+3=0$
- $4x+2y-1=0$
= Tích vô hướng của hai vectơ pháp tuyến: $2.1+1.(-2)=0$.
? [TH] Khoảng cách từ điểm $M(2;-1)$ đến đường thẳng $3x-4y+5=0$ là
+ 3
- $\dfrac75$
- $\dfrac35$
- 15
= Thay vào công thức khoảng cách từ điểm đến đường thẳng: $\dfrac{|3.2-4.(-1)+5|}{\sqrt{3^2+(-4)^2}}=\dfrac{15}{5}=3$.
? [TH] Giao điểm của hai đường thẳng $x+y-3=0$ và $2x-y=0$ là
+ $(1;2)$
- $(2;1)$
- $(-1;4)$
- $(3;0)$
= $y=2x$ nên $3x=3$, suy ra $x=1$ và $y=2$.
? [TH] Góc giữa hai đường thẳng $x-2y+1=0$ và $3x-y+2=0$ là
+ $45°$
- $30°$
- $60°$
- $90°$
= Hai vectơ pháp tuyến là $(1;-2)$ và $(3;-1)$: $\cos\varphi=\dfrac{|1.3+(-2).(-1)|}{\sqrt5.\sqrt{10}}=\dfrac{1}{\sqrt2}$ nên góc giữa hai đường thẳng bằng $45°$.
? [TH] Khoảng cách giữa hai đường thẳng song song $3x+4y-2=0$ và $3x+4y+8=0$ là
+ 2
- 1
- $\dfrac65$
- 10
= Hai phương trình có cùng hệ số của $x$ và $y$ nên khoảng cách bằng $\dfrac{|8-(-2)|}{\sqrt{3^2+4^2}}=\dfrac{10}{5}=2$.
? [VD] Hai đường thẳng $mx+2y-1=0$ và $3x-y+4=0$ song song với nhau khi $m$ bằng
+ $-6$
- $6$
- $\dfrac23$
- $-\dfrac32$
= $\dfrac m3=\dfrac{2}{-1}$ nên $m=-6$; khi đó $\dfrac{2}{-1}\ne\dfrac{-1}{4}$ nên hai đường thẳng không trùng nhau.
? [VD] Các đường thẳng song song với $3x-4y+1=0$ và cách gốc toạ độ $O$ một khoảng bằng 2 là
+ $3x-4y+10=0$ và $3x-4y-10=0$.
- $3x-4y+2=0$ và $3x-4y-2=0$.
- $3x-4y+50=0$ và $3x-4y-50=0$.
- $4x+3y+10=0$ và $4x+3y-10=0$.
= Đường thẳng có dạng $3x-4y+c=0$ với $\dfrac{|c|}{5}=2$ nên $c=\pm 10$.
? [VD] Hình chiếu vuông góc của điểm $A(4;3)$ trên đường thẳng $x+2y-5=0$ là
+ $(3;1)$
- $(1;2)$
- $(5;0)$
- $(2;-1)$
= Đường thẳng qua $A$ vuông góc với đường thẳng đã cho: $x=4+t$, $y=3+2t$. Thay vào: $5+5t=0$ nên $t=-1$. Điểm $(2;-1)$ là điểm đối xứng của $A$.

! Cho hai đường thẳng $d_1:x+2y-4=0$ và $d_2:2x-y+2=0$.
S Khoảng cách từ $O$ đến $d_1$ bằng 4. | $\dfrac{|-4|}{\sqrt5}=\dfrac{4\sqrt5}{5}$.
D $d_1$ và $d_2$ vuông góc với nhau. | $1.2+2.(-1)=0$.
D $d_1$ và $d_2$ cắt nhau tại điểm $(0;2)$. | Toạ độ $(0;2)$ thoả mãn cả hai phương trình.
D Tam giác tạo bởi $d_1$, $d_2$ và trục $Ox$ có diện tích bằng 5. | Ba đỉnh là $(4;0)$, $(-1;0)$, $(0;2)$ nên $S=\dfrac12.5.2=5$.
! Trạm phát sóng đặt tại $I(3;4)$ (đơn vị: km) phủ sóng trong bán kính 5 km, kể cả biên. Một con đường thẳng có phương trình $\Delta:3x+4y-5=0$.
D Khoảng cách từ trạm phát sóng đến con đường là 4 km. | $\dfrac{|9+16-5|}{5}=4$.
D Có một đoạn của con đường được phủ sóng. | $4<5$ nên con đường cắt đường tròn phủ sóng tại hai điểm.
S Gốc toạ độ $O$ không được phủ sóng. | $OI=\sqrt{9+16}=5$ nên $O$ nằm trên biên vùng phủ sóng.
S Đoạn đường được phủ sóng dài 3 km. | Dây cung dài $2\sqrt{5^2-4^2}=6$ km; 3 km chỉ là một nửa.

> Tam giác $ABC$ có $A(1;5)$, $B(-2;1)$, $C(2;4)$. Tính độ dài đường cao kẻ từ $A$.
# 1,4 |
= Đường thẳng $BC$ có phương trình $3x-4y+10=0$. Đường cao kẻ từ $A$ bằng khoảng cách từ $A$ đến $BC$: $\dfrac{|3-20+10|}{5}=\dfrac75=1,4$.
> Góc giữa hai đường thẳng $\sqrt3x-y+1=0$ và $x-5=0$ bằng bao nhiêu độ?
# 30 | độ
= Hai vectơ pháp tuyến là $(\sqrt3;-1)$ và $(1;0)$: $\cos\varphi=\dfrac{|\sqrt3.1+(-1).0|}{2.1}=\dfrac{\sqrt3}{2}$ nên góc giữa hai đường thẳng bằng $30°$.
> Tìm $m>0$ để khoảng cách từ $M(1;2)$ đến đường thẳng $4x-3y+m=0$ bằng 2.
# 12 |
= $|4-6+m|=10$ nên $m=12$ hoặc $m=-8$. Nhận $m=12$.
> Một hình vuông có đỉnh $A(-1;3)$ và có một cạnh nằm trên đường thẳng $3x+4y+1=0$. Tính diện tích hình vuông.
# 4 |
= $A$ không thuộc đường thẳng nên cạnh hình vuông bằng khoảng cách từ $A$ đến đường thẳng: $\dfrac{|-3+12+1|}{5}=2$. Diện tích là $2^2=4$.

=== 21
? [NB] Đường tròn $(x-2)^2+(y+3)^2=16$ có tâm $I$ và bán kính $R$ là
+ $I(2;-3)$, $R=4$.
- $I(-2;3)$, $R=4$.
- $I(2;-3)$, $R=16$.
- $I(-2;3)$, $R=16$.
= Đường tròn $(x-a)^2+(y-b)^2=R^2$ có tâm $(a;b)$ và bán kính $R$.
? [NB] Đường tròn tâm $O$ bán kính 3 có phương trình là
+ $x^2+y^2=9$
- $x^2+y^2=3$
- $x^2+y^2=6$
- $x^2-y^2=9$
= Đường tròn tâm $O$ bán kính $R$ có phương trình $x^2+y^2=R^2$. Ở đây $R^2=3^2=9$.
? [TH] Đường tròn $x^2+y^2+2x-8y+8=0$ có tâm $I$ và bán kính $R$ là
+ $I(-1;4)$, $R=3$.
- $I(1;-4)$, $R=3$.
- $I(-1;4)$, $R=5$.
- $I(-1;4)$, $R=9$.
= Phương trình $x^2+y^2-2ax-2by+c=0$ có tâm $I(a;b)$. Ở đây $a=-1$, $b=4$, $c=8$ nên tâm là $I(-1;4)$ và $R=\sqrt{a^2+b^2-c}=\sqrt{1+16-8}=3$.
? [TH] Phương trình nào sau đây là phương trình của một đường tròn?
+ $x^2+y^2-2x+4y+1=0$
- $x^2+y^2+2x+2y+5=0$
- $x^2+2y^2-4=0$
- $x^2+y^2+2xy-1=0$
= Phương trình $x^2+y^2-2ax-2by+c=0$ là đường tròn khi $a^2+b^2-c>0$. Với $x^2+y^2-2x+4y+1=0$ thì $1+4-1=4>0$, còn với $x^2+y^2+2x+2y+5=0$ thì $1+1-5=-3<0$. Hai phương trình kia không đúng dạng.
? [TH] Đường tròn đường kính $AB$ với $A(1;2)$, $B(5;4)$ có phương trình là
+ $(x-3)^2+(y-3)^2=5$
- $(x-3)^2+(y-3)^2=20$
- $(x+3)^2+(y+3)^2=5$
- $(x-3)^2+(y-3)^2=\sqrt5$
= Tâm là trung điểm $(3;3)$, $R=\dfrac{AB}{2}=\dfrac{\sqrt{20}}{2}=\sqrt5$.
? [TH] Đường tròn ở hình bên có phương trình là
@ duongtron
+ $(x-2)^2+(y-1)^2=4$
- $(x-1)^2+(y-2)^2=4$
- $(x-2)^2+(y-1)^2=2$
- $(x+2)^2+(y+1)^2=4$
= Tâm $I(2;1)$ và bán kính bằng 2.
? [TH] Tiếp tuyến của đường tròn $(x-1)^2+(y-2)^2=25$ tại điểm $M(4;6)$ có phương trình là
+ $3x+4y-36=0$
- $3x+4y+36=0$
- $4x-3y+2=0$
- $4x+6y-52=0$
= Vectơ pháp tuyến là $\vt{IM}=(3;4)$: $3(x-4)+4(y-6)=0$.
? [VD] Đường tròn tâm $I(1;-2)$ tiếp xúc với đường thẳng $3x-4y+4=0$ có phương trình là
+ $(x-1)^2+(y+2)^2=9$
- $(x-1)^2+(y+2)^2=3$
- $(x+1)^2+(y-2)^2=9$
- $(x-1)^2+(y+2)^2=15$
= Bán kính bằng khoảng cách từ tâm đến tiếp tuyến: $R=\dfrac{|3.1-4.(-2)+4|}{5}=3$. Phương trình là $(x-1)^2+(y+2)^2=9$.
? [VD] Đường tròn đi qua ba điểm $O(0;0)$, $B(4;0)$, $C(0;6)$ có phương trình là
+ $x^2+y^2-4x-6y=0$
- $x^2+y^2+4x+6y=0$
- $x^2+y^2-2x-3y=0$
- $x^2+y^2-4x-6y+13=0$
= Tam giác $OBC$ vuông tại $O$ nên tâm là trung điểm $(2;3)$ của $BC$, $R^2=13$.
? [VD] Đường thẳng $x+y-m=0$ tiếp xúc với đường tròn $x^2+y^2=8$ khi
+ $m=\pm 4$
- $m=\pm 2$
- $m=\pm 8$
- $m=\pm 2\sqrt2$
= Đường thẳng tiếp xúc khi khoảng cách từ tâm $O$ đến nó bằng bán kính $2\sqrt2$: $\dfrac{|m|}{\sqrt2}=2\sqrt2$ nên $|m|=4$, tức là $m=\pm 4$.

! Cho đường tròn $(C):x^2+y^2-2x+4y-20=0$.
S $(C)$ có bán kính bằng 25. | $R=\sqrt{1+4+20}=5$.
D $(C)$ có tâm $I(1;-2)$. | $a=1$, $b=-2$.
D Điểm $M(4;2)$ thuộc $(C)$. | $16+4-8+8-20=0$.
S Tiếp tuyến của $(C)$ tại $M(4;2)$ có phương trình $4x-3y-10=0$. | Đó là đường thẳng $IM$. Tiếp tuyến nhận $\vt{IM}=(3;4)$ làm vectơ pháp tuyến: $3x+4y-20=0$.
! Một vòi tưới đặt tại $I(2;3)$ (đơn vị trên mỗi trục: m) phun nước trong vùng có bán kính 4 m.
D Ranh giới của vùng tưới có phương trình $(x-2)^2+(y-3)^2=16$. | Đường tròn tâm $I$, bán kính 4.
S Cây ở vị trí $B(-1;6)$ được tưới. | $IB=\sqrt{9+9}\approx 4,2>4$.
D Cây ở vị trí $A(5;5)$ được tưới. | $IA=\sqrt{9+4}\approx 3,6<4$.
S Diện tích vùng tưới bằng $8\pi$ m². | $\pi R^2=16\pi$ m².

> Tính bán kính của đường tròn $x^2+y^2-6x+8y=0$.
# 5 |
= Tâm là $I(3;-4)$ và $c=0$ nên bán kính $R=\sqrt{a^2+b^2-c}=\sqrt{3^2+(-4)^2-0}=5$.
> Đường thẳng $3x+4y-10=0$ cắt đường tròn $x^2+y^2=20$ tại hai điểm $A$, $B$. Tính độ dài đoạn thẳng $AB$.
# 8 |
= $d(O,\Delta)=2$ nên $AB=2\sqrt{20-4}=8$.
> Cho điểm $A(7;9)$ và đường tròn $(C):(x-1)^2+(y-1)^2=16$. Tính khoảng cách ngắn nhất từ $A$ đến một điểm thuộc $(C)$.
# 6 |
= $IA=\sqrt{36+64}=10$ nên khoảng cách ngắn nhất bằng $IA-R=10-4=6$.
> Một đu quay hình tròn tâm $I(0;25)$, bán kính 20 m; mặt đất là trục $Ox$ (hình bên). Một cabin ở phía trên tâm $I$ và cách trục $Oy$ 12 m. Cabin cách mặt đất bao nhiêu mét?
@ duquay
# 41 | m
= $12^2+(y-25)^2=400$ nên $y-25=\pm 16$. Cabin ở phía trên tâm nên $y=41$.

=== 22
? [NB] Phương trình nào sau đây là phương trình chính tắc của elip?
+ $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$
- $\dfrac{x^2}{25}-\dfrac{y^2}{9}=1$
- $\dfrac{x^2}{9}+\dfrac{y^2}{25}=1$
- $y^2=8x$
= Phương trình chính tắc của elip là $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ với $a>b>0$.
? [NB] Phương trình nào sau đây là phương trình chính tắc của hypebol?
+ $\dfrac{x^2}{16}-\dfrac{y^2}{9}=1$
- $\dfrac{x^2}{16}+\dfrac{y^2}{9}=1$
- $\dfrac{x^2}{16}-\dfrac{y^2}{9}=0$
- $y^2=4x$
= Phương trình chính tắc của hypebol là $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$ với $a>0$, $b>0$.
? [NB] Tiêu điểm của parabol $y^2=8x$ là
+ $(2;0)$
- $(4;0)$
- $(8;0)$
- $(0;2)$
= $2p=8$ nên $p=4$ và $F\left(\dfrac p2;0\right)=(2;0)$.
? [TH] Tiêu cự của elip $\dfrac{x^2}{25}+\dfrac{y^2}{16}=1$ là
+ 6
- 3
- 10
- $2\sqrt{41}$
= $c=\sqrt{25-16}=3$ nên tiêu cự $2c=6$.
? [TH] Hypebol $\dfrac{x^2}{16}-\dfrac{y^2}{9}=1$ có hai tiêu điểm là
+ $(-5;0)$ và $(5;0)$.
- $(-4;0)$ và $(4;0)$.
- $(-\sqrt7;0)$ và $(\sqrt7;0)$.
- $(0;-5)$ và $(0;5)$.
= $c=\sqrt{16+9}=5$, tiêu điểm nằm trên trục $Ox$.
? [TH] Đường chuẩn của parabol $y^2=12x$ là
+ $x=-3$
- $x=3$
- $x=-6$
- $y=-3$
= $p=6$ nên đường chuẩn là $x=-\dfrac p2=-3$.
? [TH] Cho điểm $M$ thuộc elip $\dfrac{x^2}{36}+\dfrac{y^2}{20}=1$ có hai tiêu điểm $F_1$, $F_2$. Giá trị của $MF_1+MF_2$ là
+ 12
- 6
- 8
- 36
= $MF_1+MF_2=2a=2.6=12$. Số 8 là tiêu cự.
? [TH] Elip ở hình bên có phương trình chính tắc là
@ elip
+ $\dfrac{x^2}{16}+\dfrac{y^2}{4}=1$
- $\dfrac{x^2}{4}+\dfrac{y^2}{2}=1$
- $\dfrac{x^2}{8}+\dfrac{y^2}{4}=1$
- $\dfrac{x^2}{16}-\dfrac{y^2}{4}=1$
= Elip cắt $Ox$ tại $(\pm 4;0)$, cắt $Oy$ tại $(0;\pm 2)$ nên $a=4$, $b=2$.
? [VD] Elip đi qua điểm $A(5;0)$ và có một tiêu điểm $F_2(4;0)$ có phương trình chính tắc là
+ $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$
- $\dfrac{x^2}{25}+\dfrac{y^2}{16}=1$
- $\dfrac{x^2}{25}+\dfrac{y^2}{41}=1$
- $\dfrac{x^2}{16}+\dfrac{y^2}{9}=1$
= Elip đi qua $A(5;0)$ nên $a=5$, tiêu điểm $F_2(4;0)$ nên $c=4$. Suy ra $b^2=a^2-c^2=25-16=9$, phương trình là $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$.
? [VD] Parabol có phương trình chính tắc $y^2=2px$ và đi qua điểm $M(2;4)$ là
+ $y^2=8x$
- $y^2=2x$
- $y^2=4x$
- $y^2=16x$
= Thay toạ độ $M(2;4)$ vào $y^2=2px$: $16=2p.2$ nên $p=4$, phương trình là $y^2=8x$.
? [VD] Điểm $M$ thuộc parabol $y^2=4x$ có hoành độ bằng 5. Khoảng cách từ $M$ đến tiêu điểm là
+ 6
- 5
- 7
- $2\sqrt5$
= Khoảng cách đến tiêu điểm bằng khoảng cách đến đường chuẩn $x=-1$: $5+1=6$.

! Cho elip $(E):\dfrac{x^2}{100}+\dfrac{y^2}{36}=1$ có hai tiêu điểm $F_1$, $F_2$.
D Tiêu cự của $(E)$ bằng 16. | $c=\sqrt{100-36}=8$.
S $MF_1+MF_2=10$ với mọi điểm $M$ thuộc $(E)$. | $MF_1+MF_2=2a=20$.
D $(E)$ cắt trục $Oy$ tại hai điểm $(0;6)$ và $(0;-6)$. | Cho $x=0$ được $y^2=36$.
D Điểm $M(8;3,6)$ thuộc $(E)$. | $\dfrac{64}{100}+\dfrac{12,96}{36}=0,64+0,36=1$.
! Mặt cắt qua trục của một chảo ăng-ten là một phần của parabol $y^2=2px$ (đơn vị: dm). Chảo rộng 12 dm và sâu 3 dm như hình bên.
@ chao
D Điểm $(3;6)$ thuộc parabol. | Chảo sâu 3 dm, nửa bề rộng là 6 dm.
D Parabol có phương trình $y^2=12x$. | $36=2p.3$ nên $2p=12$.
S Tiêu điểm của parabol cách đỉnh chảo 6 dm. | $\dfrac p2=3$ dm.
S Đường chuẩn của parabol là $x=3$. | Đường chuẩn là $x=-3$.

> Tính tiêu cự của hypebol $\dfrac{x^2}{9}-\dfrac{y^2}{16}=1$.
# 10 |
= $c=\sqrt{9+16}=5$ nên $2c=10$.
> Elip $\dfrac{x^2}{169}+\dfrac{y^2}{b^2}=1$ ($0<b<13$) có tiêu cự bằng 24. Tìm $b$.
# 5 |
= $c=12$ nên $b=\sqrt{169-144}=5$.
> Một vòm cầu có dạng nửa elip, rộng 20 m và cao 6 m (hình bên). Tại vị trí cách tâm 6 m theo phương ngang, vòm cầu cao bao nhiêu mét?
@ vomcau
# 4,8 | m
= $\dfrac{36}{100}+\dfrac{y^2}{36}=1$ nên $y^2=23,04$, $y=4,8$.
> Điểm $M$ thuộc parabol $y^2=16x$ có tung độ bằng 8. Tính khoảng cách từ $M$ đến tiêu điểm của parabol.
# 8 |
= $64=16x$ nên $x=4$. Đường chuẩn là $x=-4$ nên khoảng cách bằng $4+4=8$.
`);
