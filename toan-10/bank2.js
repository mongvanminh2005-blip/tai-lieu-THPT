/* Câu hỏi chương IV, V. Cú pháp xem đầu tệp bank.js. */
themCauHoi(String.raw`
=== 7
? [NB] Vectơ có điểm đầu là $A$, điểm cuối là $B$ được kí hiệu là
+ $\vt{AB}$
- $\vt{BA}$
- $|\vt{AB}|$
- $AB$
= Điểm đầu viết trước, điểm cuối viết sau. $|\vt{AB}|$ và $AB$ chỉ độ dài.
? [NB] Hai vectơ bằng nhau khi và chỉ khi chúng
+ cùng hướng và cùng độ dài.
- cùng độ dài.
- cùng phương và cùng độ dài.
- cùng điểm đầu và cùng độ dài.
= Hai vectơ cùng phương vẫn có thể ngược hướng, khi đó chúng không bằng nhau.
? [NB] Phát biểu nào sau đây đúng về vectơ-không?
+ Điểm đầu trùng với điểm cuối.
- Độ dài bằng 1.
- Không cùng phương với vectơ nào.
- Điểm đầu khác điểm cuối.
= Vectơ-không có điểm đầu trùng điểm cuối, độ dài bằng 0, cùng phương và cùng hướng với mọi vectơ.
? [TH] Cho hình bình hành $ABCD$ như hình bên. Vectơ nào bằng $\vt{AB}$?
@ hbh
+ $\vt{DC}$
- $\vt{CD}$
- $\vt{AD}$
- $\vt{BA}$
= $AB\parallel DC$, $AB=DC$ và hai vectơ $\vt{AB}$, $\vt{DC}$ cùng hướng.
? [TH] Cho lục giác đều $ABCDEF$ tâm $O$ như hình bên. Vectơ nào bằng $\vt{AB}$?
@ lucgiac
+ $\vt{FO}$
- $\vt{OF}$
- $\vt{DE}$
- $\vt{CD}$
= Tứ giác $ABOF$ là hình bình hành nên $\vt{AB}=\vt{FO}$. Vectơ $\vt{DE}$ ngược hướng với $\vt{AB}$.
? [TH] Cho ba điểm phân biệt $A$, $B$, $C$. Có bao nhiêu vectơ khác vectơ-không có điểm đầu và điểm cuối lấy trong ba điểm đó?
+ 6
- 3
- 4
- 9
= Có 3 cách chọn điểm đầu và 2 cách chọn điểm cuối: $3.2=6$.
? [TH] Cho hình vuông $ABCD$ cạnh 3. Độ dài của vectơ $\vt{AC}$ là
+ $3\sqrt2$
- $3$
- $6$
- $9$
= Độ dài của $\vt{AC}$ là độ dài đường chéo $AC$. Theo định lí Pythagore, $AC=\sqrt{3^2+3^2}=3\sqrt2$.
? [TH] Ba điểm phân biệt $A$, $B$, $C$ thẳng hàng khi và chỉ khi
+ $\vt{AB}$ và $\vt{AC}$ cùng phương.
- $\vt{AB}$ và $\vt{AC}$ cùng hướng.
- $\vt{AB}=\vt{AC}$.
- $|\vt{AB}|=|\vt{AC}|$.
= Nếu $A$ nằm giữa $B$ và $C$ thì $\vt{AB}$, $\vt{AC}$ ngược hướng nhưng ba điểm vẫn thẳng hàng.
? [TH] Cho tam giác đều $ABC$ cạnh 4, $M$ là trung điểm của $BC$. Độ dài của vectơ $\vt{AM}$ là
+ $2\sqrt3$
- $2$
- $4$
- $4\sqrt3$
= $AM$ là đường cao của tam giác đều: $AM=\dfrac{4\sqrt3}{2}=2\sqrt3$.
? [VD] Cho hình thoi $ABCD$ cạnh 5 có $\widehat{BAD}=60°$. Khẳng định nào sau đây đúng?
+ $|\vt{BD}|=5$
- $|\vt{AC}|=5$
- $\vt{AB}=\vt{AD}$
- $\vt{AB}=\vt{CD}$
= Tam giác $ABD$ cân tại $A$ có góc $60°$ nên là tam giác đều, do đó $BD=5$.

! Cho lục giác đều $ABCDEF$ tâm $O$, cạnh bằng 2 (hình bên).
@ lucgiac
S $\vt{AB}$ và $\vt{DE}$ cùng hướng. | $AB\parallel DE$ nhưng hai vectơ này ngược hướng.
D $\vt{OA}=\vt{CB}$. | Tứ giác $OABC$ là hình thoi nên $\vt{OA}=\vt{CB}$.
D $|\vt{AD}|=4$. | $AD$ là đường chéo đi qua tâm, dài gấp đôi cạnh.
S Có đúng 4 vectơ khác vectơ-không, cùng phương với $\vt{AB}$, có điểm đầu và điểm cuối là đỉnh của lục giác. | Có 6 vectơ: $\vt{AB}$, $\vt{BA}$, $\vt{DE}$, $\vt{ED}$, $\vt{CF}$, $\vt{FC}$.
! Một tàu đi từ $A$ về phía đông 6 km đến $B$, rồi đi về phía bắc 8 km đến $C$.
S $\vt{AB}$ và $\vt{BC}$ là hai vectơ cùng phương. | Giá của hai vectơ vuông góc với nhau.
D $|\vt{AC}|=10$ km. | Tam giác $ABC$ vuông tại $B$: $AC=\sqrt{6^2+8^2}=10$.
D Độ dịch chuyển của tàu từ $A$ đến $C$ được biểu diễn bởi vectơ $\vt{AC}$. | Vectơ có điểm đầu là vị trí đầu, điểm cuối là vị trí cuối.
S Nếu tàu đi thẳng từ $C$ về $A$ thì độ dịch chuyển vẫn được biểu diễn bởi $\vt{AC}$. | Khi đó phải là $\vt{CA}$, ngược hướng với $\vt{AC}$.

> Cho hình chữ nhật $ABCD$ có $AB=5$, $AD=12$. Tính độ dài của vectơ $\vt{BD}$.
# 13 |
= Độ dài của $\vt{BD}$ là độ dài đường chéo $BD$. Theo định lí Pythagore, $BD=\sqrt{5^2+12^2}=13$.
> Cho lục giác đều $ABCDEF$ tâm $O$. Có bao nhiêu vectơ bằng $\vt{OA}$, khác $\vt{OA}$, có điểm đầu và điểm cuối lấy trong các điểm $A,\ B,\ C,\ D,\ E,\ F,\ O$?
# 3 | vectơ
= Vectơ bằng $\vt{OA}$ phải cùng hướng và cùng độ dài với $\vt{OA}$. Đó là $\vt{DO}$, $\vt{CB}$ và $\vt{EF}$, có 3 vectơ.
> Tam giác $ABC$ vuông tại $A$ có $AB=6$, $AC=8$. Gọi $M$ là trung điểm của $BC$. Tính độ dài của vectơ $\vt{AM}$.
# 5 |
= $BC=10$, trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền nên $AM=5$.
> Cho hình bình hành $ABCD$ tâm $O$. Có bao nhiêu vectơ khác vectơ-không, cùng phương với $\vt{AC}$ và có điểm đầu, điểm cuối lấy trong các điểm $A,\ B,\ C,\ D,\ O$?
# 6 | vectơ
= Ba điểm $A$, $O$, $C$ thẳng hàng tạo ra 6 vectơ: $\vt{AC}$, $\vt{CA}$, $\vt{AO}$, $\vt{OA}$, $\vt{OC}$, $\vt{CO}$.

=== 8
? [NB] Với ba điểm $A$, $B$, $C$ bất kì, đẳng thức nào sau đây đúng?
+ $\vt{AB}+\vt{BC}=\vt{AC}$
- $\vt{AB}+\vt{AC}=\vt{BC}$
- $\vt{AB}+\vt{BC}=\vt{CA}$
- $\vt{AB}-\vt{BC}=\vt{AC}$
= Đây là quy tắc ba điểm.
? [NB] Cho hình bình hành $ABCD$. Đẳng thức nào sau đây đúng?
+ $\vt{AB}+\vt{AD}=\vt{AC}$
- $\vt{AB}+\vt{AD}=\vt{BD}$
- $\vt{AB}+\vt{AD}=\vt{CA}$
- $\vt{AB}+\vt{AC}=\vt{AD}$
= Đây là quy tắc hình bình hành.
? [NB] Với ba điểm $O$, $A$, $B$ bất kì, hiệu $\vt{OB}-\vt{OA}$ bằng
+ $\vt{AB}$
- $\vt{BA}$
- $\vt{AO}$
- $\vt{BO}$
= Theo quy tắc hiệu, $\vt{OB}-\vt{OA}=\vt{AB}$. Có thể kiểm lại: $\vt{OB}-\vt{OA}=\vt{AO}+\vt{OB}=\vt{AB}$.
? [NB] Điểm $M$ là trung điểm của đoạn thẳng $AB$ khi và chỉ khi
+ $\vt{MA}+\vt{MB}=\vec0$
- $\vt{MA}=\vt{MB}$
- $\vt{AM}+\vt{MB}=\vec0$
- $MA=MB$
= $MA=MB$ chưa đủ, vì $M$ có thể nằm trên đường trung trực mà không thuộc $AB$.
? [TH] Tổng $\vt{MN}+\vt{PQ}+\vt{NP}$ bằng
+ $\vt{MQ}$
- $\vt{MP}$
- $\vt{NQ}$
- $\vt{QM}$
= Đổi thứ tự rồi cộng nối đuôi theo quy tắc ba điểm: $\vt{MN}+\vt{NP}+\vt{PQ}=\vt{MP}+\vt{PQ}=\vt{MQ}$.
? [TH] Gọi $G$ là trọng tâm của tam giác $ABC$. Đẳng thức nào sau đây đúng?
+ $\vt{GA}+\vt{GB}+\vt{GC}=\vec0$
- $\vt{GA}+\vt{GB}=\vt{GC}$
- $\vt{AG}+\vt{BG}=\vt{CG}$
- $\vt{GA}=\vt{GB}=\vt{GC}$
= Tính chất trọng tâm: tổng ba vectơ từ $G$ đến ba đỉnh bằng vectơ-không.
? [TH] Cho hình vuông $ABCD$ cạnh 2. Giá trị của $|\vt{AB}+\vt{AD}|$ là
+ $2\sqrt2$
- $4$
- $2$
- $0$
= Theo quy tắc hình bình hành, $\vt{AB}+\vt{AD}=\vt{AC}$. Đường chéo của hình vuông cạnh 2 dài $2\sqrt2$.
? [TH] Tam giác $ABC$ vuông tại $A$ có $AB=3$, $AC=4$. Giá trị của $|\vt{CA}-\vt{CB}|$ là
+ 3
- 1
- 4
- 5
= $\vt{CA}-\vt{CB}=\vt{BA}$, có độ dài $AB=3$.
? [VD] Cho tam giác đều $ABC$ cạnh 6. Giá trị của $|\vt{AB}+\vt{AC}|$ là
+ $6\sqrt3$
- $3\sqrt3$
- $6$
- $12$
= Gọi $M$ là trung điểm $BC$: $\vt{AB}+\vt{AC}=2\vt{AM}$ và $AM=3\sqrt3$.
? [VD] Hai lực $\vec{F_1}$, $\vec{F_2}$ cùng đặt tại một điểm, cùng có độ lớn 50 N và tạo với nhau góc $120°$ (hình bên). Độ lớn của hợp lực là
@ hailuc
+ 50 N
- 25 N
- $50\sqrt3$ N
- 100 N
= Hình bình hành dựng trên hai lực là hình thoi có góc $120°$; đường chéo xuất phát từ điểm đặt lực dài bằng cạnh, tức là 50 N.

! Cho hình bình hành $ABCD$ tâm $O$.
S $\vt{AB}-\vt{AD}=\vt{BD}$. | $\vt{AB}-\vt{AD}=\vt{DB}$.
D $\vt{AB}+\vt{CD}=\vec0$. | $\vt{CD}=-\vt{AB}$.
D $\vt{OA}+\vt{OB}+\vt{OC}+\vt{OD}=\vec0$. | $O$ là trung điểm của cả $AC$ và $BD$.
S $|\vt{AB}+\vt{AD}|=OA$. | $\vt{AB}+\vt{AD}=\vt{AC}$ có độ dài $AC=2\,OA$.
! Một ca nô chuyển động với vận tốc $\vec{v_1}$ đối với nước, có hướng vuông góc với bờ sông và độ lớn 12 km/h. Dòng nước có vận tốc $\vec{v_2}$ với độ lớn 5 km/h. Gọi $\vec v$ là vận tốc của ca nô đối với bờ.
D $\vec v=\vec{v_1}+\vec{v_2}$. | Ca nô vừa chạy ngang sông vừa bị nước đẩy.
D $|\vec v|=13$ km/h. | $\vec{v_1}\perp\vec{v_2}$ nên $|\vec v|=\sqrt{12^2+5^2}=13$.
S Ca nô cập bờ bên kia tại điểm đối diện với điểm xuất phát. | Dòng nước đẩy ca nô xuôi về phía hạ lưu.
D Nếu sông rộng 0,6 km thì ca nô sang đến bờ bên kia sau 3 phút. | Theo phương vuông góc với bờ: $\dfrac{0,6}{12}=0,05$ giờ, tức là 3 phút.

> Cho hình chữ nhật $ABCD$ có $AB=8$, $AD=6$. Tính $|\vt{AB}-\vt{DA}|$.
# 10 |
= $\vt{AB}-\vt{DA}=\vt{AB}+\vt{AD}=\vt{AC}$ và $AC=\sqrt{8^2+6^2}=10$.
> Ba lực $\vec{F_1}$, $\vec{F_2}$, $\vec{F_3}$ cùng tác dụng vào một vật tại điểm $O$ và vật đứng yên. Biết $\vec{F_1}$, $\vec{F_2}$ cùng có độ lớn 100 N và tạo với nhau góc $60°$. Độ lớn của $\vec{F_3}$ là bao nhiêu niutơn (làm tròn đến hàng đơn vị)?
# 173 | N
= $\vec{F_3}=-(\vec{F_1}+\vec{F_2})$ nên độ lớn bằng $2.100.\cos 30°=100\sqrt3\approx 173$ N.
> Cho tam giác đều $ABC$ cạnh 4 có trọng tâm $G$. Tính $|\vt{GB}+\vt{GC}|$ (làm tròn đến hàng phần trăm).
# 2,31 |
= $\vt{GB}+\vt{GC}=-\vt{GA}=\vt{AG}$ và $AG=\dfrac23.2\sqrt3=\dfrac{4\sqrt3}{3}\approx 2,31$.
> Cho hình vuông $ABCD$ cạnh 1. Tính $|\vt{AB}+\vt{AC}+\vt{AD}|$ (làm tròn đến hàng phần trăm).
# 2,83 |
= $\vt{AB}+\vt{AD}=\vt{AC}$ nên tổng bằng $2\vt{AC}$, có độ dài $2\sqrt2\approx 2,83$.

=== 9
? [NB] Cho vectơ $\vec a\ne\vec0$. Vectơ $-3\vec a$
+ ngược hướng với $\vec a$ và có độ dài $3|\vec a|$.
- cùng hướng với $\vec a$ và có độ dài $3|\vec a|$.
- ngược hướng với $\vec a$ và có độ dài $-3|\vec a|$.
- cùng hướng với $\vec a$ và có độ dài $\dfrac13|\vec a|$.
= $k<0$ thì $k\vec a$ ngược hướng với $\vec a$; độ dài bằng $|k|.|\vec a|$ nên không âm.
? [NB] Cho $M$ là trung điểm của đoạn thẳng $AB$ và $O$ là điểm bất kì. Đẳng thức nào sau đây đúng?
+ $\vt{OA}+\vt{OB}=2\vt{OM}$
- $\vt{OA}+\vt{OB}=\vt{OM}$
- $\vt{OA}-\vt{OB}=2\vt{OM}$
- $\vt{OA}+\vt{OB}=\dfrac12\vt{OM}$
= Chèn điểm $M$: $\vt{OA}+\vt{OB}=2\vt{OM}+\vt{MA}+\vt{MB}$. Vì $M$ là trung điểm của $AB$ nên $\vt{MA}+\vt{MB}=\vec0$, còn lại $2\vt{OM}$.
? [NB] Vectơ $\vec a$ cùng phương với vectơ $\vec b$ ($\vec b\ne\vec0$) khi và chỉ khi
+ có số thực $k$ để $\vec a=k\vec b$.
- $|\vec a|=|\vec b|$.
- $\vec a=\vec b$.
- $\vec a+\vec b=\vec0$.
= $\vec a=\vec b$ và $\vec a+\vec b=\vec0$ chỉ là các trường hợp riêng, ứng với $k=1$ và $k=-1$.
? [TH] Điểm $M$ thuộc đoạn thẳng $AB$ sao cho $AM=\dfrac13AB$ (hình bên). Khẳng định nào sau đây đúng?
@ doan
+ $\vt{MB}=-2\vt{MA}$
- $\vt{MB}=2\vt{MA}$
- $\vt{AM}=3\vt{AB}$
- $\vt{MA}=\dfrac13\vt{AB}$
= $MB=2MA$ và $\vt{MA}$, $\vt{MB}$ ngược hướng nên $\vt{MB}=-2\vt{MA}$.
? [TH] Tam giác $ABC$ có trung tuyến $AM$ và trọng tâm $G$ (hình bên). Khẳng định nào sau đây đúng?
@ trongtam
+ $\vt{AG}=\dfrac23\vt{AM}$
- $\vt{AG}=\dfrac13\vt{AM}$
- $\vt{GA}=2\vt{GM}$
- $\vt{AM}=3\vt{MG}$
= $AG=\dfrac23AM$ và hai vectơ cùng hướng. Vectơ $\vt{GA}$ ngược hướng với $\vt{GM}$, $\vt{AM}$ ngược hướng với $\vt{MG}$ nên hệ số giữa chúng phải âm.
? [TH] Cho tam giác $ABC$ có $M$ là trung điểm của $BC$. Khẳng định nào sau đây đúng?
+ $\vt{AM}=\dfrac12\vt{AB}+\dfrac12\vt{AC}$
- $\vt{AM}=\vt{AB}+\vt{AC}$
- $\vt{AM}=\dfrac12\vt{AB}-\dfrac12\vt{AC}$
- $\vt{AM}=\dfrac12\vt{BC}$
= $M$ là trung điểm của $BC$ nên $\vt{AB}+\vt{AC}=2\vt{AM}$. Chia hai vế cho 2 được $\vt{AM}=\dfrac12\vt{AB}+\dfrac12\vt{AC}$.
? [VD] Cho hai vectơ $\vec a$, $\vec b$ không cùng phương. Hai vectơ $\vec u=2\vec a+m\vec b$ và $\vec v=\vec a-3\vec b$ cùng phương khi $m$ bằng
+ $-6$
- $6$
- $-\dfrac32$
- $\dfrac32$
= $\vec u=k\vec v$ cho $k=2$ và $m=-3k=-6$.
? [VD] Cho tam giác $ABC$, điểm $N$ thuộc cạnh $BC$ sao cho $BN=2NC$. Khẳng định nào sau đây đúng?
+ $\vt{AN}=\dfrac13\vt{AB}+\dfrac23\vt{AC}$
- $\vt{AN}=\dfrac23\vt{AB}+\dfrac13\vt{AC}$
- $\vt{AN}=-\dfrac13\vt{AB}+\dfrac43\vt{AC}$
- $\vt{AN}=\vt{AB}+\dfrac23\vt{AC}$
= $BN=2NC$ nên $\vt{BN}=\dfrac23\vt{BC}$. Do đó $\vt{AN}=\vt{AB}+\dfrac23(\vt{AC}-\vt{AB})=\dfrac13\vt{AB}+\dfrac23\vt{AC}$.
? [VD] Trên lưới ô vuông ở hình bên, vectơ $\vec c$ bằng
@ luoivt
+ $\vec a+2\vec b$
- $2\vec a+\vec b$
- $\vec a+\vec b$
- $\vec a-2\vec b$
= $\vec a$ sang phải 2 ô, lên 1 ô; $\vec b$ sang trái 1 ô, lên 1 ô. Cộng $\vec a+2\vec b$ được: ngang $2-2=0$, lên $1+2=3$ ô, đúng bằng $\vec c$.
? [VD] Cho tam giác $ABC$ có trọng tâm $G$. Tập hợp các điểm $M$ thoả mãn $|\vt{MA}+\vt{MB}+\vt{MC}|=6$ là
+ đường tròn tâm $G$, bán kính 2.
- đường tròn tâm $G$, bán kính 3.
- đường tròn tâm $G$, bán kính 6.
- đường trung trực của đoạn thẳng $BC$.
= $\vt{MA}+\vt{MB}+\vt{MC}=3\vt{MG}$ nên $3MG=6$, tức là $MG=2$.

! Cho tam giác $ABC$ có $M$ là trung điểm của $AB$, $N$ thuộc cạnh $AC$ sao cho $AN=2NC$.
D $\vt{AN}=\dfrac23\vt{AC}$. | $AN=2NC$ nên $AN=\dfrac23AC$.
S $\vt{MN}=\dfrac12\vt{AB}+\dfrac23\vt{AC}$. | $\vt{MN}=\vt{AN}-\vt{AM}=-\dfrac12\vt{AB}+\dfrac23\vt{AC}$.
D Nếu $\vt{BP}=2\vt{BC}$ thì $\vt{AP}=-\vt{AB}+2\vt{AC}$. | $\vt{AP}=\vt{AB}+2(\vt{AC}-\vt{AB})$.
D Với điểm $P$ thoả mãn $\vt{BP}=2\vt{BC}$, ba điểm $M$, $N$, $P$ thẳng hàng. | $\vt{MP}=\vt{AP}-\vt{AM}=-\dfrac32\vt{AB}+2\vt{AC}=3\vt{MN}$.
! Cho hình bình hành $ABCD$ tâm $O$, $I$ là trung điểm của $CD$.
D $\vt{AC}=\vt{AB}+\vt{AD}$. | Quy tắc hình bình hành.
S $\vt{AI}=\vt{AB}+\dfrac12\vt{AD}$. | $\vt{AI}=\vt{AD}+\vt{DI}$ và $\vt{DI}=\dfrac12\vt{AB}$ nên $\vt{AI}=\dfrac12\vt{AB}+\vt{AD}$.
S $\vt{AO}=\vt{AB}+\vt{AD}$. | $\vt{AO}=\dfrac12\vt{AC}=\dfrac12(\vt{AB}+\vt{AD})$.
D $\vt{AB}+\vt{AC}+\vt{AD}=4\vt{AO}$. | Tổng bằng $2\vt{AC}=4\vt{AO}$.

> Cho đoạn thẳng $AB=12$ và điểm $I$ thoả mãn $\vt{IA}+2\vt{IB}=\vec0$. Tính độ dài $AI$.
# 8 |
= $\vt{IA}=-2\vt{IB}$ nên $I$ nằm giữa $A$, $B$ và $IA=2IB$. Do đó $AI=\dfrac23.12=8$.
> Cho tam giác $ABC$, điểm $M$ thuộc cạnh $BC$ sao cho $BM=3MC$. Biết $\vt{AM}=x\vt{AB}+y\vt{AC}$. Tìm $y$.
# 0,75 |
= $BM=3MC$ nên $\vt{BM}=\dfrac34\vt{BC}$. Do đó $\vt{AM}=\vt{AB}+\dfrac34(\vt{AC}-\vt{AB})=\dfrac14\vt{AB}+\dfrac34\vt{AC}$, tức là $y=0,75$.
> Cho hai vectơ $\vec a$, $\vec b$ không cùng phương và $\vt{AB}=\vec a+2\vec b$, $\vt{AC}=3\vec a+(m-1)\vec b$. Tìm $m$ để ba điểm $A$, $B$, $C$ thẳng hàng.
# 7 |
= Ba điểm thẳng hàng khi $\vt{AC}=k\vt{AB}$. So sánh hệ số của $\vec a$ được $k=3$, của $\vec b$ được $m-1=2k=6$ nên $m=7$.

=== 10
? [NB] Toạ độ của vectơ $\vec u=3\vec i-2\vec j$ là
+ $(3;-2)$
- $(-2;3)$
- $(3;2)$
- $(-3;2)$
= Vectơ $\vec u=x\vec i+y\vec j$ có toạ độ $(x;y)$. Ở đây $x=3$, $y=-2$ nên $\vec u=(3;-2)$.
? [NB] Cho $A(1;-2)$ và $B(4;2)$. Toạ độ của vectơ $\vt{AB}$ là
+ $(3;4)$
- $(-3;-4)$
- $(5;0)$
- $(3;0)$
= Lấy toạ độ điểm cuối trừ toạ độ điểm đầu: $\vt{AB}=(4-1;\,2-(-2))=(3;4)$.
? [NB] Cho $A(2;-3)$ và $B(4;7)$. Trung điểm của đoạn thẳng $AB$ có toạ độ là
+ $(3;2)$
- $(1;5)$
- $(2;10)$
- $(6;4)$
= Toạ độ trung điểm là trung bình cộng toạ độ hai đầu đoạn thẳng: $\left(\dfrac{2+4}{2};\dfrac{-3+7}{2}\right)=(3;2)$.
? [NB] Cho $\vec a=(2;-1)$ và $\vec b=(-3;4)$. Toạ độ của $\vec a+\vec b$ là
+ $(-1;3)$
- $(5;-5)$
- $(-1;5)$
- $(1;3)$
= Cộng các toạ độ tương ứng: $(2-3;\,-1+4)$.
? [TH] Dựa vào hình bên, toạ độ của vectơ $\vt{AB}$ là
@ oxyvt
+ $(4;2)$
- $(2;4)$
- $(-4;-2)$
- $(0;4)$
= $A(-2;1)$, $B(2;3)$ nên $\vt{AB}=(4;2)$.
? [TH] Tam giác $ABC$ có $A(1;2)$, $B(3;-4)$, $C(5;8)$. Toạ độ trọng tâm $G$ là
+ $(3;2)$
- $(9;6)$
- $(3;-2)$
- $(4,5;3)$
= Toạ độ trọng tâm là trung bình cộng toạ độ ba đỉnh: $\left(\dfrac{1+3+5}{3};\dfrac{2-4+8}{3}\right)=(3;2)$.
? [TH] Khoảng cách giữa hai điểm $A(-1;2)$ và $B(2;6)$ là
+ 5
- 7
- 25
- $\sqrt7$
= Vectơ $\vt{AB}=(3;4)$ nên khoảng cách $AB=\sqrt{3^2+4^2}=5$.
? [TH] Vectơ nào sau đây cùng phương với $\vec a=(2;-3)$?
+ $(-4;6)$
- $(4;6)$
- $(3;2)$
- $(-2;-3)$
= Hai vectơ cùng phương khi vectơ này bằng một số nhân với vectơ kia. Ở đây chỉ có $(-4;6)=-2\vec a$.
? [VD] Cho $A(1;1)$, $B(3;4)$, $C(6;2)$. Toạ độ điểm $D$ để $ABCD$ là hình bình hành là
+ $(4;-1)$
- $(4;1)$
- $(8;5)$
- $(-2;3)$
= $\vt{AD}=\vt{BC}=(3;-2)$ nên $D(1+3;\,1-2)=(4;-1)$.
? [VD] Cho $A(2;1)$, $B(4;5)$, $C(m;-3)$. Giá trị của $m$ để ba điểm $A$, $B$, $C$ thẳng hàng là
+ 0
- 2
- 4
- −2
= Ba điểm thẳng hàng khi $\vt{AB}=(2;4)$ và $\vt{AC}=(m-2;-4)$ cùng phương. Tung độ gấp $-1$ lần nên hoành độ cũng vậy: $m-2=-2$, tức là $m=0$.

! Cho tam giác $ABC$ có $A(1;4)$, $B(-2;0)$, $C(4;0)$.
D $\vt{AB}=(-3;-4)$. | $(-2-1;\,0-4)$.
S Trọng tâm của tam giác là $G(1;2)$. | Tung độ trọng tâm là $\dfrac{4+0+0}{3}=\dfrac43$.
D Tam giác $ABC$ cân tại $A$. | $AB=\sqrt{9+16}=5$ và $AC=\sqrt{9+16}=5$.
D Diện tích tam giác bằng 12. | $BC=6$ nằm trên $Ox$, đường cao từ $A$ bằng 4 nên $S=\dfrac12.6.4=12$.
! Trên màn hình ra đa (đơn vị trên mỗi trục là km), một tàu xuất phát từ $A(2;1)$ và chuyển động thẳng đều với vận tốc $\vec v=(3;4)$ (km/h).
S Tốc độ của tàu là 7 km/h. | $|\vec v|=\sqrt{3^2+4^2}=5$ km/h.
D Sau 1 giờ tàu ở vị trí $(5;5)$. | $(2+3;\,1+4)$.
S Sau 2 giờ tàu đi được 14 km. | Tốc độ của tàu là 5 km/h nên quãng đường là $5.2=10$ km.
D Sau $t$ giờ tàu ở vị trí $(2+3t;\,1+4t)$. | $\vt{AM}=t\vec v$.

> Cho $\vec a=(3;-4)$ và $\vec b=(1;2)$. Tính $|\vec a+2\vec b|$.
# 5 |
= $\vec a+2\vec b=(5;0)$ có độ dài 5.
> Cho $A(-1;2)$ và $B(3;4)$. Điểm $M$ thuộc trục $Ox$ sao cho $MA=MB$. Tìm hoành độ của $M$.
# 2,5 |
= $(m+1)^2+4=(m-3)^2+16$ nên $8m=20$, $m=2,5$.
> Cho $\vec a=(1;2)$, $\vec b=(3;0)$ và $\vec c=(5;4)$. Biết $\vec c=x\vec a+y\vec b$. Tính $x+y$.
# 3 |
= $2x=4$ nên $x=2$; $x+3y=5$ nên $y=1$.
> Cho $A(1;1)$ và $B(3;5)$. Điểm $M$ thuộc trục $Oy$ sao cho $MA+MB$ nhỏ nhất. Tìm tung độ của $M$.
# 2 |
= Lấy $A'(-1;1)$ đối xứng với $A$ qua $Oy$. $MA+MB=MA'+MB$ nhỏ nhất khi $M$ thuộc đoạn $A'B$: $y=x+2$, cắt $Oy$ tại $(0;2)$.

=== 11
? [NB] Tích vô hướng của hai vectơ $\vec a$, $\vec b$ khác $\vec0$ là
+ $\vec a\cdot\vec b=|\vec a|.|\vec b|.\cos(\vec a,\vec b)$
- $\vec a\cdot\vec b=|\vec a|.|\vec b|.\sin(\vec a,\vec b)$
- $\vec a\cdot\vec b=|\vec a|.|\vec b|$
- $\vec a\cdot\vec b=|\vec a|+|\vec b|$
= Đây là định nghĩa. Kết quả là một số, không phải vectơ.
? [NB] Cho $\vec a=(2;-3)$ và $\vec b=(4;1)$. Giá trị của $\vec a\cdot\vec b$ là
+ 5
- −5
- 11
- −10
= Nhân hoành độ với hoành độ, tung độ với tung độ rồi cộng lại: $\vec a\cdot\vec b=2.4+(-3).1=5$.
? [NB] Hai vectơ $\vec a$, $\vec b$ khác $\vec0$ vuông góc với nhau khi và chỉ khi
+ $\vec a\cdot\vec b=0$
- $\vec a\cdot\vec b=1$
- $\vec a\cdot\vec b=-1$
- $|\vec a|=|\vec b|$
= Ta có $\vec a\cdot\vec b=|\vec a|.|\vec b|.\cos(\vec a,\vec b)$. Hai vectơ vuông góc thì $\cos 90°=0$ nên tích vô hướng bằng 0, và ngược lại.
? [TH] Cho tam giác đều $ABC$ cạnh 4. Giá trị của $\vt{AB}\cdot\vt{AC}$ là
+ 8
- −8
- 16
- $8\sqrt3$
= Góc giữa $\vt{AB}$ và $\vt{AC}$ là $\widehat{BAC}=60°$ nên $\vt{AB}\cdot\vt{AC}=4.4.\cos 60°=8$.
? [TH] Cho $|\vec a|=3$, $|\vec b|=4$ và góc giữa hai vectơ bằng $120°$. Giá trị của $\vec a\cdot\vec b$ là
+ −6
- 6
- −12
- $-6\sqrt3$
= Tích vô hướng bằng tích hai độ dài với côsin góc giữa hai vectơ: $\vec a\cdot\vec b=3.4.\cos 120°=-6$.
? [TH] Góc giữa hai vectơ $\vec a=(1;2)$ và $\vec b=(-1;3)$ là
+ $45°$
- $30°$
- $60°$
- $135°$
= Tính côsin: $\cos(\vec a,\vec b)=\dfrac{\vec a\cdot\vec b}{|\vec a|.|\vec b|}=\dfrac{-1+6}{\sqrt5.\sqrt{10}}=\dfrac{1}{\sqrt2}$ nên góc giữa hai vectơ bằng $45°$.
? [TH] Một lực có độ lớn 50 N kéo một vật đi 20 m theo phương ngang. Lực tạo với hướng dịch chuyển góc $60°$. Công sinh bởi lực là
+ 500 J
- 250 J
- 866 J
- 1000 J
= Công bằng tích vô hướng của lực và độ dịch chuyển: $A=\vec F\cdot\vec d=50.20.\cos 60°=500$ J.
? [VD] Cho tam giác đều $ABC$ cạnh 4. Giá trị của $\vt{AB}\cdot\vt{BC}$ là
+ −8
- 8
- −16
- $-8\sqrt3$
= Góc giữa $\vt{AB}$ và $\vt{BC}$ là $120°$, không phải $60°$: $4.4.\cos 120°=-8$.
? [VD] Giá trị của $m$ để hai vectơ $\vec a=(m;2)$ và $\vec b=(3;m-5)$ vuông góc với nhau là
+ 2
- −2
- 5
- 10
= $3m+2(m-5)=0$ nên $m=2$.
? [VD] Cho $|\vec a|=2$, $|\vec b|=3$ và $\vec a\cdot\vec b=-1$. Giá trị của $|\vec a+2\vec b|$ là
+ 6
- 8
- 36
- $2\sqrt{11}$
= Bình phương độ dài: $|\vec a+2\vec b|^2=|\vec a|^2+4\vec a\cdot\vec b+4|\vec b|^2=4-4+36=36$ nên $|\vec a+2\vec b|=6$.

! Cho tam giác $ABC$ có $A(1;1)$, $B(4;2)$, $C(0;4)$.
D $\vt{AB}\cdot\vt{AC}=0$. | $\vt{AB}=(3;1)$, $\vt{AC}=(-1;3)$ nên tích bằng $-3+3=0$.
D Tam giác $ABC$ vuông cân tại $A$. | $AB=AC=\sqrt{10}$ và $AB\perp AC$.
S Diện tích tam giác bằng 10. | $S=\dfrac12.\sqrt{10}.\sqrt{10}=5$.
S $\vt{BA}\cdot\vt{BC}=-10$. | $\vt{BA}=(-3;-1)$, $\vt{BC}=(-4;2)$ nên tích bằng $12-2=10$.
! Cho hình vuông $ABCD$ cạnh 2, $M$ là trung điểm của $BC$.
S $\vt{AC}\cdot\vt{BD}=8$. | Hai đường chéo của hình vuông vuông góc nên tích bằng 0.
D $\vt{AB}\cdot\vt{AD}=0$. | $AB\perp AD$.
D $\vt{AB}\cdot\vt{AC}=4$. | $2.2\sqrt2.\cos 45°=4$.
S $\vt{AM}\cdot\vt{AC}=4$. | Đặt $A(0;0)$, $B(2;0)$, $D(0;2)$: $\vt{AM}=(2;1)$, $\vt{AC}=(2;2)$ nên tích bằng $4+2=6$.

> Tam giác $ABC$ có $AB=5$, $AC=8$, $BC=7$. Tính $\vt{AB}\cdot\vt{AC}$.
# 20 |
= Theo định lí côsin, $BC^2=AB^2+AC^2-2\vt{AB}\cdot\vt{AC}$ nên $\vt{AB}\cdot\vt{AC}=\dfrac{25+64-49}{2}=20$.
> Góc giữa hai vectơ $\vec a=(3;1)$ và $\vec b=(-2;1)$ bằng bao nhiêu độ?
# 135 | độ
= Tính côsin: $\cos(\vec a,\vec b)=\dfrac{\vec a\cdot\vec b}{|\vec a|.|\vec b|}=\dfrac{-6+1}{\sqrt{10}.\sqrt5}=-\dfrac{\sqrt2}{2}$ nên góc giữa hai vectơ bằng $135°$.
> Cho $A(1;2)$ và $B(5;4)$. Điểm $M$ thuộc trục $Ox$ sao cho tam giác $MAB$ vuông tại $A$. Tìm hoành độ của $M$.
# 2 |
= $\vt{AM}=(m-1;-2)$, $\vt{AB}=(4;2)$. $4(m-1)-4=0$ nên $m=2$.
> Cho đoạn thẳng $AB=6$. Các điểm $M$ thoả mãn $\vt{MA}\cdot\vt{MB}=16$ nằm trên một đường tròn. Tính bán kính của đường tròn đó.
# 5 |
= Gọi $I$ là trung điểm $AB$: $\vt{MA}\cdot\vt{MB}=MI^2-IA^2=MI^2-9=16$ nên $MI=5$.

=== 12
? [NB] Cho số gần đúng $a$ của số đúng $\overline a$. Sai số tuyệt đối của $a$ là
+ $\Delta_a=|\overline a-a|$
- $\Delta_a=\overline a-a$
- $\Delta_a=\dfrac{|\overline a-a|}{|a|}$
- $\Delta_a=|\overline a+a|$
= Biểu thức $\dfrac{|\overline a-a|}{|a|}$ là sai số tương đối $\delta_a$.
? [NB] Viết $\overline a=5,2\pm 0,1$ có nghĩa là
+ $5,1\le\overline a\le 5,3$.
- $5,2\le\overline a\le 5,3$.
- $\overline a=5,3$.
- $\overline a<5,1$ hoặc $\overline a>5,3$.
= $\overline a=a\pm d$ nghĩa là số đúng nằm trong đoạn $[a-d;a+d]$.
? [NB] Làm tròn số 3,14159 đến hàng phần trăm được
+ 3,14
- 3,1
- 3,15
- 3,142
= Chữ số ngay sau hàng phần trăm là 1, nhỏ hơn 5 nên giữ nguyên hàng phần trăm.
? [TH] Cho số gần đúng $a=284\,357$ với độ chính xác $d=300$. Số quy tròn của $a$ là
+ $284\,000$
- $284\,400$
- $284\,360$
- $280\,000$
= Hàng thấp nhất mà $d$ nhỏ hơn một đơn vị của hàng đó là hàng nghìn ($300<1000$), nên làm tròn $a$ đến hàng nghìn.
? [TH] Cho $\overline a=3,4568\pm 0,002$. Số quy tròn của số gần đúng $3,4568$ là
+ 3,46
- 3,45
- 3,457
- 3,5
= $0,002<0,01$ nhưng $0,002>0,001$ nên làm tròn đến hàng phần trăm.
? [TH] Chiều dài một cây cầu đo được là $152\text{ m}\pm 0,2\text{ m}$. Tỉ số $\dfrac{d}{|a|}$ của phép đo này xấp xỉ
+ $0,13\%$
- $0,013\%$
- $0,2\%$
- $1,3\%$
= $\dfrac{0,2}{152}\approx 0,0013=0,13\%$. Sai số tương đối không vượt quá số này.
? [TH] Khi dùng 1,41 làm giá trị gần đúng của $\sqrt2$ thì sai số tuyệt đối
+ nhỏ hơn 0,005.
- nhỏ hơn 0,004.
- nhỏ hơn 0,003.
- bằng 0.
= $\sqrt2=1,41421...$ nên sai số tuyệt đối khoảng 0,0042.
? [VD] Một mảnh vườn hình vuông có cạnh $x=12\text{ m}\pm 0,05\text{ m}$. Chu vi của mảnh vườn là
+ $48\text{ m}\pm 0,2\text{ m}$
- $48\text{ m}\pm 0,05\text{ m}$
- $48\text{ m}\pm 0,1\text{ m}$
- $48\text{ m}\pm 0,4\text{ m}$
= Chu vi bằng $4x$ nên nằm trong đoạn $[4.11,95;\,4.12,05]=[47,8;\,48,2]$.
? [VD] Phép đo nào sau đây có tỉ số $\dfrac{d}{|a|}$ nhỏ nhất?
+ Quãng đường 120 km, độ chính xác 0,3 km.
- Chiều dài bàn 1,2 m, độ chính xác 0,01 m.
- Khối lượng 5 kg, độ chính xác 0,05 kg.
- Thời gian 60 s, độ chính xác 0,5 s.
= Quãng đường: $\dfrac{0,3}{120}=0,25\%$. Chiều dài bàn: khoảng $0,83\%$. Khối lượng: $1\%$. Thời gian: khoảng $0,83\%$.

! Trên một bao gạo có ghi khối lượng $50\pm 0,5$ kg.
S Khối lượng thực của bao gạo chắc chắn bằng 50 kg. | 50 kg chỉ là số gần đúng.
D Khối lượng thực của bao gạo nằm trong đoạn từ 49,5 kg đến 50,5 kg. | $[50-0,5;\,50+0,5]$.
D Sai số tương đối của số gần đúng 50 không vượt quá $1\%$. | $\dfrac{0,5}{50}=1\%$.
S Mười bao gạo như vậy chắc chắn có tổng khối lượng ít nhất 500 kg. | Chỉ chắc chắn ít nhất $10.49,5=495$ kg.
! Bạn Hà dùng $\pi\approx 3,14$ để tính chu vi và diện tích hình tròn bán kính 10 cm.
D Số 3,14 là số gần đúng nhỏ hơn số đúng $\pi$. | $\pi=3,14159...$
S Diện tích Hà tính được lớn hơn diện tích đúng. | Vì $3,14<\pi$ nên kết quả nhỏ hơn diện tích đúng.
D Chu vi Hà tính được là 62,8 cm. | $2.3,14.10=62,8$ cm.
S Sai số tuyệt đối của số gần đúng 3,14 lớn hơn 0,002. | $\pi-3,14\approx 0,0016<0,002$.

> Số đúng $\overline a=\dfrac94$ được làm tròn thành $2,3$. Tính sai số tuyệt đối của số gần đúng này.
# 0,05 |
= Số đúng là $\dfrac94=2,25$. Sai số tuyệt đối bằng $|2,25-2,3|=0,05$.
> Chiều cao một toà nhà đo được là $80\text{ m}\pm 0,6\text{ m}$. Tỉ số $\dfrac{d}{|a|}$ của phép đo bằng bao nhiêu phần trăm?
# 0,75 | %
= Lấy độ chính xác chia cho số gần đúng: $\dfrac{d}{|a|}=\dfrac{0,6}{80}=0,0075=0,75\%$.
> Cho số gần đúng $a=23\,748$ với độ chính xác $d=50$. Số quy tròn của $a$ viết được dưới dạng $x.10^2$. Tìm $x$.
# 237 |
= $50<100$ nên làm tròn đến hàng trăm: $23\,700=237.10^2$.
> Cạnh của một hình vuông là $5\text{ cm}\pm 0,1\text{ cm}$. Diện tích đúng của hình vuông lớn nhất có thể là bao nhiêu xentimét vuông (làm tròn đến hàng đơn vị)?
# 26 | cm²
= Cạnh lớn nhất là 5,1 cm nên diện tích lớn nhất là $5,1^2=26,01\approx 26$ cm².

=== 13
? [NB] Mốt của mẫu số liệu 5; 7; 8; 8; 12 là
+ 8
- 5
- 7
- 12
= Mốt là giá trị xuất hiện nhiều lần nhất.
? [NB] Số trung bình của mẫu số liệu 5; 6; 7; 7; 8; 9 là
+ 7
- 6,5
- 7,5
- 8
= Cộng tất cả các giá trị rồi chia cho số giá trị: $\overline x=\dfrac{5+6+7+7+8+9}{6}=\dfrac{42}{6}=7$.
? [NB] Trung vị của mẫu số liệu 9; 3; 12; 5; 6 là
+ 6
- 7
- 9
- 12
= Sắp xếp: 3; 5; 6; 9; 12. Giá trị ở giữa là 6. Phải sắp xếp trước khi tìm trung vị.
? [NB] Bảng sau cho biết điểm kiểm tra của 40 học sinh. Mốt của mẫu số liệu là
| Điểm | 5 | 6 | 7 | 8 | 9
| Số học sinh | 3 | 8 | 12 | 11 | 6
+ 7
- 8
- 9
- 12
= Điểm 7 có tần số lớn nhất (12). Mốt là giá trị 7, không phải tần số 12.
? [TH] Trung vị của mẫu số liệu 1; 4; 5; 8; 10; 14 là
+ 6,5
- 5
- 7
- 8
= Cỡ mẫu chẵn nên trung vị là trung bình cộng của hai giá trị ở giữa: $\dfrac{5+8}{2}=6,5$.
? [TH] Tứ phân vị thứ nhất của mẫu số liệu 3; 4; 6; 7; 8; 10; 11; 13 là
+ 5
- 4
- 4,5
- 6
= Nửa số liệu bên trái là 3; 4; 6; 7, có trung vị $\dfrac{4+6}{2}=5$.
? [TH] Bảng sau cho biết điểm kiểm tra của 40 học sinh. Số trung bình của mẫu số liệu là
| Điểm | 5 | 6 | 7 | 8 | 9
| Số học sinh | 3 | 8 | 12 | 11 | 6
+ 7,225
- 7
- 7,5
- 8
= Nhân mỗi điểm với số học sinh đạt điểm đó, cộng lại rồi chia cho 40: $\overline x=\dfrac{5.3+6.8+7.12+8.11+9.6}{40}=\dfrac{289}{40}=7,225$.
? [TH] Khi mẫu số liệu có một vài giá trị rất lớn hoặc rất nhỏ so với các giá trị còn lại, số đặc trưng nào phù hợp hơn để đại diện cho mẫu?
+ Trung vị.
- Số trung bình.
- Giá trị lớn nhất.
- Cỡ mẫu.
= Trung vị ít bị ảnh hưởng bởi các giá trị quá lớn hoặc quá nhỏ, còn số trung bình bị kéo theo.
? [VD] Mẫu số liệu gồm 5 giá trị có số trung bình bằng 8. Thêm vào mẫu một giá trị bằng 14. Số trung bình của mẫu mới là
+ 9
- 8,5
- 10
- 11
= Tổng 5 giá trị ban đầu là $5.8=40$. Mẫu mới có 6 giá trị với tổng $40+14=54$ nên số trung bình là $\dfrac{54}{6}=9$.
? [VD] Biểu đồ bên cho biết số cuốn sách đã đọc trong tháng của 30 học sinh. Trung vị và tứ phân vị thứ ba của mẫu số liệu lần lượt là
@ cotsach
+ 3 và 4
- 2 và 4
- 3 và 5
- 3,5 và 4
= Tần số lần lượt là 4; 7; 9; 6; 4. Giá trị thứ 15 và 16 đều bằng 3 nên $M_e=3$. $Q_3$ là trung vị của 15 giá trị cuối, tức là giá trị thứ 23, bằng 4.

! Mức lương hằng tháng (triệu đồng) của 9 nhân viên một cửa hàng là 7; 7; 8; 8; 8; 9; 10; 12; 48.
D Số trung bình là 13 triệu đồng. | Tổng bằng 117, chia 9 được 13.
D Trung vị là 8 triệu đồng. | Giá trị thứ năm trong dãy đã sắp xếp là 8.
S Số trung bình đại diện cho mức lương của phần lớn nhân viên tốt hơn trung vị. | 8 trong 9 người có lương thấp hơn 13 triệu đồng, số trung bình bị kéo lên bởi giá trị 48.
D Nếu bỏ giá trị 48 thì số trung bình còn 8,625 triệu đồng. | $\dfrac{117-48}{8}=8,625$.
! Bảng sau cho biết số giờ tự học mỗi ngày của học sinh một lớp.
| Số giờ | 1 | 2 | 3 | 4 | 5
| Số học sinh | 5 | 12 | 10 | 8 | 5
S Mốt của mẫu số liệu là 12. | 12 là tần số lớn nhất, mốt là giá trị tương ứng: 2 giờ.
D Lớp có 40 học sinh. | $5+12+10+8+5=40$.
D Trung vị của mẫu số liệu là 3. | Giá trị thứ 20 và thứ 21 đều bằng 3.
S Số trung bình của mẫu số liệu là 3. | $\dfrac{5.1+12.2+10.3+8.4+5.5}{40}=\dfrac{116}{40}=2,9$.

> Bốn bài kiểm tra của An có điểm 7; 8; 6,5; 9. Để điểm trung bình của năm bài bằng 8 thì bài thứ năm An cần được bao nhiêu điểm?
# 9,5 | điểm
= Năm bài cần có tổng $5.8=40$ điểm. Bốn bài đầu được $7+8+6,5+9=30,5$ điểm nên bài thứ năm cần $40-30,5=9,5$ điểm.
> Tìm tứ phân vị thứ ba của mẫu số liệu 12; 15; 9; 20; 17; 11; 14.
# 17 |
= Sắp xếp: 9; 11; 12; 14; 15; 17; 20. Trung vị là 14; nửa bên phải 15; 17; 20 có trung vị 17.
> Bảng sau cho biết số con của các gia đình trong một khu phố. Số trung bình của mẫu số liệu là 1,5. Tìm $x$.
| Số con | 0 | 1 | 2 | 3
| Số gia đình | 4 | 15 | $x$ | 6
# 9 |
= $\dfrac{15+2x+18}{25+x}=1,5$ nên $33+2x=37,5+1,5x$, suy ra $x=9$.
> Lớp 10A có 40 học sinh với điểm trung bình 7,2. Lớp 10B có 35 học sinh với điểm trung bình 7,8. Tính điểm trung bình chung của cả hai lớp.
# 7,48 | điểm
= Lấy tổng điểm của cả hai lớp chia cho tổng số học sinh: $\dfrac{40.7,2+35.7,8}{40+35}=\dfrac{288+273}{75}=7,48$.

=== 14
? [NB] Khoảng biến thiên của mẫu số liệu 4; 9; 15; 7; 12 là
+ 11
- 4
- 8
- 15
= Khoảng biến thiên bằng giá trị lớn nhất trừ giá trị nhỏ nhất: $R=15-4=11$.
? [NB] Khoảng tứ phân vị của một mẫu số liệu là
+ $\Delta_Q=Q_3-Q_1$
- $\Delta_Q=Q_3+Q_1$
- $\Delta_Q=Q_2-Q_1$
- $\Delta_Q=\dfrac{Q_3-Q_1}{2}$
= Khoảng tứ phân vị đo độ phân tán của $50\%$ số liệu ở giữa.
? [NB] Độ lệch chuẩn của một mẫu số liệu bằng
+ căn bậc hai của phương sai.
- bình phương của phương sai.
- một nửa phương sai.
- hiệu giữa giá trị lớn nhất và nhỏ nhất.
= Phương sai kí hiệu là $s^2$, độ lệch chuẩn là $s=\sqrt{s^2}$, tức là căn bậc hai của phương sai.
? [TH] Phương sai của mẫu số liệu 2; 4; 6; 8; 10 là
+ 8
- 10
- 40
- $2\sqrt2$
= $\overline x=6$ nên $s^2=\dfrac{16+4+0+4+16}{5}=8$. Số $2\sqrt2$ là độ lệch chuẩn.
? [TH] Khoảng tứ phân vị của mẫu số liệu 3; 5; 6; 8; 9; 11; 12; 14 là
+ 6
- 5,5
- 8,5
- 11
= $Q_1=\dfrac{5+6}{2}=5,5$; $Q_3=\dfrac{11+12}{2}=11,5$ nên $\Delta_Q=6$.
? [TH] Hai lớp có cùng điểm trung bình môn Toán. Độ lệch chuẩn của lớp A là 0,8, của lớp B là 1,5. Nhận xét nào sau đây đúng?
+ Điểm của lớp A đồng đều hơn.
- Điểm của lớp B đồng đều hơn.
- Học sinh lớp A học tốt hơn.
- Hai lớp có cùng phương sai.
= Độ lệch chuẩn càng nhỏ thì số liệu càng tập trung quanh số trung bình.
? [TH] Biểu đồ bên cho biết nhiệt độ (°C) tại các thời điểm trong một ngày. Khoảng biến thiên của mẫu số liệu là
@ doannhiet
+ 10 °C
- 4 °C
- 9 °C
- 27 °C
= Cao nhất 27 °C, thấp nhất 17 °C nên $R=27-17=10$ °C.
? [TH] Nếu cộng thêm 5 vào mọi giá trị của một mẫu số liệu thì độ lệch chuẩn
+ không đổi.
- tăng 5 đơn vị.
- tăng 25 đơn vị.
- tăng gấp 5 lần.
= Số trung bình cũng tăng 5 nên các độ lệch $x_i-\overline x$ không đổi.
? [VD] Một mẫu số liệu có $Q_1=12$ và $Q_3=20$. Giá trị nào sau đây là giá trị bất thường?
+ 33
- 1
- 30
- 32
= $\Delta_Q=8$. Giá trị bất thường nhỏ hơn $12-1,5.8=0$ hoặc lớn hơn $20+1,5.8=32$.
? [VD] Độ lệch chuẩn của mẫu số liệu trong bảng sau xấp xỉ bằng
| Giá trị | 1 | 2 | 3
| Tần số | 2 | 1 | 2
+ 0,89
- 0,80
- 0,82
- 1,00
= $\overline x=2$, $s^2=\dfrac{2.1+1.0+2.1}{5}=0,8$ nên $s=\sqrt{0,8}\approx 0,89$.

! Hai xạ thủ bắn mỗi người 5 viên. Điểm của xạ thủ A: 8; 9; 10; 9; 9. Điểm của xạ thủ B: 7; 10; 10; 8; 10.
D Điểm trung bình của hai xạ thủ bằng nhau. | Đều bằng $\dfrac{45}{5}=9$.
S Độ lệch chuẩn điểm của xạ thủ B bằng 1,6. | 1,6 là phương sai; độ lệch chuẩn là $\sqrt{1,6}\approx 1,26$.
D Phương sai điểm của xạ thủ A bằng 0,4. | $\dfrac{1+0+1+0+0}{5}=0,4$.
S Xạ thủ B bắn ổn định hơn xạ thủ A. | A có phương sai nhỏ hơn ($0,4<1,6$) nên A bắn ổn định hơn.
! Thời gian chờ xe buýt (phút) trong 10 ngày của bạn Linh là 4; 6; 7; 7; 8; 9; 10; 11; 12; 26.
S Khoảng tứ phân vị bằng 22. | $\Delta_Q=11-7=4$; còn 22 là khoảng biến thiên.
D $Q_1=7$ và $Q_3=11$. | Trung vị của 5 giá trị đầu là 7, của 5 giá trị cuối là 11.
D 26 là giá trị bất thường. | $26>11+1,5.4=17$.
S 4 là giá trị bất thường. | $7-1,5.4=1$ và $4>1$ nên 4 không phải giá trị bất thường.

> Tính phương sai của mẫu số liệu 5; 7; 8; 10; 10.
# 3,6 |
= $\overline x=8$ nên $s^2=\dfrac{9+1+0+4+4}{5}=3,6$.
> Tính khoảng tứ phân vị của mẫu số liệu 21; 24; 18; 30; 27; 25; 19; 22; 28.
# 7,5 |
= Sắp xếp: 18; 19; 21; 22; 24; 25; 27; 28; 30. $Q_1=\dfrac{19+21}{2}=20$, $Q_3=\dfrac{27+28}{2}=27,5$.
> Mẫu số liệu $x_1;\,x_2;\,\ldots;\,x_n$ có phương sai bằng 4. Tính độ lệch chuẩn của mẫu số liệu $3x_1+1;\,3x_2+1;\,\ldots;\,3x_n+1$.
# 6 |
= Độ lệch chuẩn ban đầu là $\sqrt4=2$. Nhân mọi giá trị với 3 thì độ lệch chuẩn gấp 3, cộng thêm 1 không làm thay đổi, nên kết quả là $3.2=6$.
> Một mẫu số liệu gồm các số nguyên có $Q_1=15$ và $Q_3=23$. Giá trị lớn nhất có thể có của mẫu mà không bị coi là giá trị bất thường là bao nhiêu?
# 35 |
= $\Delta_Q=8$ nên giá trị bất thường phải lớn hơn $23+1,5.8=35$. Số 35 chưa phải giá trị bất thường.
`);
