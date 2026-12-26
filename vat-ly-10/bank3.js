/* Ngân hàng câu hỏi Vật lý 10, tệp 3: chương IV. Năng lượng, công, công suất và chương V. Động lượng. Cú pháp giống bank1.js. */
themCauHoi(String.raw`
=== 23
? [NB] Đơn vị của công trong hệ SI là
+ joule (J).
- watt (W).
- newton (N).
- pascal (Pa).
= Công $A = Fs\cos\alpha$ có đơn vị N.m, đơn vị này được gọi là joule (J).
? [NB] Công của lực $F$ không đổi làm vật dịch chuyển quãng đường $s$, với $\alpha$ là góc giữa lực và hướng dịch chuyển, được tính bằng
+ $A = Fs\cos\alpha$.
- $A = Fs\sin\alpha$.
- $A = \dfrac{F}{s}$.
- $A = Fs\tan\alpha$.
= Chỉ thành phần lực theo hướng dịch chuyển mới sinh công: $A = Fs\cos\alpha$.
? [NB] Năng lượng có tính chất nào sau đây?
+ Có thể chuyển hoá từ dạng này sang dạng khác và truyền từ vật này sang vật khác.
- Tự sinh ra khi vật chuyển động.
- Có thể mất đi hoàn toàn khi có ma sát.
- Chỉ tồn tại ở dạng cơ năng.
= Định luật bảo toàn năng lượng: năng lượng không tự sinh ra hay mất đi, chỉ chuyển hoá từ dạng này sang dạng khác hoặc truyền từ vật này sang vật khác.
? [TH] Lực sinh công âm khi góc giữa lực và hướng dịch chuyển
+ lớn hơn 90°.
- bằng 0.
- nhỏ hơn 90°.
- bằng 90°.
= $\cos\alpha < 0$ khi $90^\circ < \alpha \le 180^\circ$: lực sinh công cản.
? [TH] Trường hợp nào sau đây trọng lực **không** sinh công?
+ Vật chuyển động trên mặt sàn nằm ngang.
- Vật rơi tự do.
- Vật trượt xuống mặt phẳng nghiêng.
- Vật được ném thẳng đứng lên cao.
= Khi vật dịch chuyển theo phương ngang, trọng lực vuông góc với hướng dịch chuyển nên công bằng 0.
? [TH] Khi đốt cháy nhiên liệu trong động cơ ô tô, năng lượng chuyển hoá chủ yếu theo chiều
+ hoá năng → nhiệt năng → cơ năng.
- cơ năng → hoá năng → nhiệt năng.
- điện năng → cơ năng → hoá năng.
- quang năng → hoá năng → cơ năng.
= Nhiên liệu cháy giải phóng hoá năng thành nhiệt năng; khí nóng giãn nở đẩy piston sinh cơ năng.
? [VD] Kéo một thùng hàng trượt 10 m trên sàn ngang bằng lực 50 N hợp với phương ngang góc 60°. Công của lực kéo là
+ 250 J.
- 500 J.
- $250\sqrt{3}$ J.
- 0.
= Lực hợp với hướng dịch chuyển góc 60° nên công của lực kéo là $A = Fs\cos 60^\circ = 50.10.0,5 = 250$ J.
? [VD] Một vật khối lượng 2 kg rơi từ độ cao 5 m xuống đất. Lấy $g = 10$ m/s². Công của trọng lực là
+ 100 J.
- 10 J.
- 50 J.
- 1000 J.
= Trọng lực cùng hướng với độ dịch chuyển nên công của trọng lực là $A = mgh = 2.10.5 = 100$ J.
! Một người kéo chiếc xe trượt khối lượng 20 kg đi được 15 m trên mặt đường nằm ngang bằng sợi dây hợp với phương ngang góc 30° như hình, lực kéo 100 N. Lực ma sát tác dụng lên xe là 60 N. Lấy $g = 10$ m/s².
@ keo
D Công của lực kéo xấp xỉ 1299 J. | $A = 100.15.\cos 30^\circ \approx 1299$ J.
S Công của trọng lực là 3000 J. | Trọng lực vuông góc với hướng dịch chuyển nên công bằng 0.
D Công của lực ma sát là $-900$ J. | $A_{ms} = -60.15 = -900$ J.
S Phản lực của mặt đường sinh công dương. | Phản lực vuông góc với mặt đường nên công bằng 0.
! Đồ thị biểu diễn độ lớn lực kéo $F$ (cùng hướng dịch chuyển) tác dụng lên một vật theo quãng đường $s$ được cho như hình.
@ fs
D Trong 4 m đầu, lực kéo không đổi bằng 10 N. | Đọc từ đồ thị.
D Công của lực kéo trong 4 m đầu là 40 J. | $A_1 = 10.4 = 40$ J.
S Công của lực kéo từ 4 m đến 8 m là 40 J. | Bằng diện tích tam giác: $\dfrac{1}{2}.4.10 = 20$ J.
D Tổng công của lực kéo trên 8 m là 60 J. | $40 + 20 = 60$ J.
> Một người kéo đều một thùng nước khối lượng 15 kg từ giếng sâu 8 m lên. Lấy $g = 10$ m/s². Công của lực kéo là bao nhiêu J?
# 1200 | J
= Kéo đều nên $F = mg = 150$ N; $A = 150.8 = 1200$ J.
> Một lực 40 N kéo vật dịch chuyển 5 m, hướng của lực hợp với hướng dịch chuyển góc 60°. Công của lực là bao nhiêu J?
# 100 | J
= Lực hợp với hướng dịch chuyển góc 60° nên công của lực là $A = Fs\cos 60^\circ = 40.5.0,5 = 100$ J.
> Một ô tô khối lượng 1 tấn đang chạy với vận tốc 10 m/s thì tắt máy, chuyển động chậm dần đều do lực ma sát và dừng lại sau khi đi thêm 50 m. Công của lực ma sát có độ lớn bao nhiêu kJ?
# 50 | kJ
= $a = -\dfrac{10^2}{2.50} = -1$ m/s²; $F_{ms} = 1000.1 = 1000$ N; độ lớn công $1000.50 = 50\,000$ J = 50 kJ.

=== 24
? [NB] Công suất là đại lượng đo bằng
+ công sinh ra trong một đơn vị thời gian.
- lực tác dụng trong một đơn vị thời gian.
- công sinh ra trên một đơn vị quãng đường.
- tích của công và thời gian.
= Công suất là $P = \dfrac{A}{t}$, tức là công sinh ra trong một đơn vị thời gian.
? [NB] 1 W bằng
+ 1 J/s.
- 1 J.s.
- 1 N.m.
- 1 N/s.
= Công suất 1 W ứng với công 1 J thực hiện trong 1 s.
? [NB] Đơn vị nào sau đây **không** phải là đơn vị của công suất?
+ kW.h.
- W.
- kW.
- J/s.
= kW.h là đơn vị của công (năng lượng): 1 kW.h = $3,6.10^6$ J.
? [TH] Ô tô chuyển động đều với vận tốc $v$ dưới tác dụng của lực kéo $F$ cùng hướng chuyển động. Công suất của lực kéo là
+ $P = Fv$.
- $P = \dfrac{F}{v}$.
- $P = \dfrac{v}{F}$.
- $P = Fv^2$.
= Lực kéo cùng hướng chuyển động nên $A = Fs$. Do đó $P = \dfrac{A}{t} = \dfrac{Fs}{t} = Fv$.
? [TH] Hai máy cùng thực hiện một công như nhau, máy A mất 2 phút, máy B mất 3 phút. Kết luận nào đúng?
+ Công suất của máy A lớn hơn, bằng 1,5 lần công suất máy B.
- Công suất của máy B lớn hơn.
- Hai máy có công suất bằng nhau.
- Công suất của máy A bằng $\dfrac{2}{3}$ công suất máy B.
= $P = \dfrac{A}{t}$; cùng $A$, $t_A < t_B$ nên $\dfrac{P_A}{P_B} = \dfrac{t_B}{t_A} = 1,5$.
? [VD] Một cần cẩu nâng đều một vật khối lượng 500 kg lên cao 12 m trong 30 s. Lấy $g = 10$ m/s². Công suất của cần cẩu là
+ 2000 W.
- 6000 W.
- 200 W.
- 60 000 W.
= Vật được nâng đều nên công của cần cẩu là $A = mgh = 500.10.12 = 60\,000$ J. Công suất là $P = \dfrac{A}{t} = \dfrac{60\,000}{30} = 2000$ W.
? [VD] Một ô tô chạy đều với vận tốc 72 km/h, lực kéo của động cơ là 2000 N. Công suất của động cơ là
+ 40 kW.
- 144 kW.
- 4 kW.
- 20 kW.
= 72 km/h = 20 m/s; $P = Fv = 2000.20 = 40\,000$ W = 40 kW.
! Một máy bơm nước đưa 600 kg nước lên bể chứa ở độ cao 10 m trong thời gian 2 phút. Lấy $g = 10$ m/s².
D Công có ích máy bơm thực hiện là 60 kJ. | $A = 600.10.10 = 60\,000$ J.
D Công suất có ích của máy bơm là 500 W. | $P = \dfrac{60\,000}{120} = 500$ W.
S Nếu chỉ bơm trong 1 phút thì công có ích giảm một nửa. | Công có ích chỉ phụ thuộc lượng nước và độ cao nên vẫn là 60 kJ; công suất tăng gấp đôi.
S kW.h là đơn vị của công suất. | kW.h là đơn vị của năng lượng (công).
! Một xe máy chuyển động đều trên đường nằm ngang với vận tốc 36 km/h, lực cản tác dụng lên xe là 300 N.
D Lực kéo của động cơ là 300 N. | Xe chuyển động đều nên lực kéo cân bằng với lực cản.
S Công suất của động cơ là 10 800 W. | 36 km/h = 10 m/s nên $P = Fv = 300.10 = 3000$ W.
D Trong 10 phút, động cơ thực hiện công 1,8 MJ. | $A = Pt = 3000.600 = 1,8.10^6$ J.
D Nếu giữ nguyên công suất mà lực cản tăng lên 600 N thì xe chỉ chạy đều được với vận tốc 5 m/s. | $v = \dfrac{P}{F} = \dfrac{3000}{600} = 5$ m/s.
> Một người kéo đều một vật khối lượng 20 kg lên cao 6 m trong 40 s. Lấy $g = 10$ m/s². Công suất của người đó là bao nhiêu W?
# 30 | W
= Vật được kéo đều nên công là $A = mgh = 20.10.6 = 1200$ J. Công suất là $P = \dfrac{A}{t} = \dfrac{1200}{40} = 30$ W.
> Một thang máy có công suất 6 kW nâng đều buồng thang có tổng khối lượng 400 kg. Lấy $g = 10$ m/s². Vận tốc đi lên của thang máy là bao nhiêu m/s?
# 1,5 | m/s
= Thang đi lên đều nên lực kéo bằng trọng lượng: $F = mg = 400.10 = 4000$ N. Từ $P = Fv$ suy ra $v = \dfrac{P}{F} = \dfrac{6000}{4000} = 1,5$ m/s.

=== 25
? [NB] Động năng của vật khối lượng $m$ chuyển động với tốc độ $v$ là
+ $W_{\text{đ}} = \dfrac{1}{2}mv^2$.
- $W_{\text{đ}} = mv$.
- $W_{\text{đ}} = mv^2$.
- $W_{\text{đ}} = \dfrac{1}{2}mv$.
= Động năng là năng lượng vật có do chuyển động: $W_{\text{đ}} = \dfrac{1}{2}mv^2$.
? [NB] Thế năng trọng trường của vật khối lượng $m$ ở độ cao $h$ (gốc thế năng tại mặt đất) là
+ $W_t = mgh$.
- $W_t = \dfrac{1}{2}mgh$.
- $W_t = mh$.
- $W_t = \dfrac{1}{2}mh^2$.
= $W_t = mgh$, với $h$ là độ cao so với gốc thế năng.
? [NB] Động năng là đại lượng
+ vô hướng, luôn không âm.
- vectơ, cùng hướng với vận tốc.
- vô hướng, có thể âm.
- vectơ, ngược hướng với vận tốc.
= $W_{\text{đ}} = \dfrac{1}{2}mv^2 \ge 0$ và là đại lượng vô hướng.
? [TH] Khi vận tốc của vật tăng gấp đôi thì động năng của vật
+ tăng 4 lần.
- tăng 2 lần.
- không đổi.
- giảm 2 lần.
= Động năng tỉ lệ với bình phương vận tốc.
? [TH] Thế năng trọng trường của một vật có giá trị âm khi
+ vật ở dưới gốc thế năng.
- vật chuyển động nhanh.
- vật có khối lượng nhỏ.
- vật ở trên gốc thế năng.
= $W_t = mgh$ với $h < 0$ khi vật ở dưới gốc thế năng.
? [TH] Theo định lí động năng, công của các lực tác dụng lên vật bằng
+ độ biến thiên động năng của vật.
- động năng của vật.
- độ biến thiên thế năng của vật.
- thế năng của vật.
= Định lí động năng viết là $A = W_{\text{đ}2} - W_{\text{đ}1}$, tức là công của các lực bằng độ biến thiên động năng.
? [VD] Một ô tô khối lượng 1 tấn chạy với vận tốc 36 km/h. Động năng của ô tô là
+ 50 kJ.
- 648 kJ.
- 100 kJ.
- 5 kJ.
= Đổi 1 tấn = 1000 kg và 36 km/h = 10 m/s. Động năng là $W_{\text{đ}} = \dfrac{1}{2}mv^2 = \dfrac{1}{2}.1000.10^2 = 50\,000$ J, tức là 50 kJ.
? [VD] Một vật khối lượng 500 g ở độ cao 4 m so với mặt đất. Lấy $g = 10$ m/s², gốc thế năng tại mặt đất. Thế năng của vật là
+ 20 J.
- 2000 J.
- 2 J.
- 200 J.
= Đổi 500 g = 0,5 kg. Thế năng của vật là $W_t = mgh = 0,5.10.4 = 20$ J.
! Một vật khối lượng 2 kg đặt ở sàn tầng 3 của toà nhà, cách mặt đất 10 m; sàn tầng 2 cách mặt đất 6 m. Lấy $g = 10$ m/s².
D Chọn gốc thế năng tại mặt đất, thế năng của vật là 200 J. | $W_t = 2.10.10 = 200$ J.
D Chọn gốc thế năng tại sàn tầng 2, thế năng của vật là 80 J. | Vật cao hơn sàn tầng 2 là 4 m: $W_t = 2.10.4 = 80$ J.
S Thế năng của vật không phụ thuộc vào cách chọn gốc thế năng. | Thế năng phụ thuộc vị trí gốc thế năng.
D Khi vật rơi từ tầng 3 xuống mặt đất, công của trọng lực là 200 J với mọi cách chọn gốc thế năng. | $A = W_{t1} - W_{t2} = mg\Delta h = 200$ J.
! Một viên đạn khối lượng 20 g bay với vận tốc 400 m/s xuyên qua một tấm gỗ dày 5 cm; ra khỏi tấm gỗ, vận tốc của đạn còn 100 m/s.
D Động năng ban đầu của viên đạn là 1600 J. | $\dfrac{1}{2}.0,02.400^2 = 1600$ J.
S Động năng của viên đạn sau khi ra khỏi tấm gỗ là 400 J. | $\dfrac{1}{2}.0,02.100^2 = 100$ J.
D Công của lực cản do tấm gỗ tác dụng là $-1500$ J. | $A = 100 - 1600 = -1500$ J.
D Lực cản trung bình của tấm gỗ có độ lớn 30 000 N. | $F = \dfrac{1500}{0,05} = 30\,000$ N.
> Một vật có động năng 40 J khi chuyển động với vận tốc 4 m/s. Khối lượng của vật là bao nhiêu kg?
# 5 | kg
= $m = \dfrac{2W_{\text{đ}}}{v^2} = \dfrac{80}{16} = 5$ kg.
> Một ô tô khối lượng 1,2 tấn tăng tốc từ 10 m/s lên 20 m/s. Công của hợp lực tác dụng lên ô tô là bao nhiêu kJ?
# 180 | kJ
= $A = \dfrac{1}{2}m(v_2^2 - v_1^2) = 600.300 = 180\,000$ J = 180 kJ.
> Một vật khối lượng 3 kg được nâng từ độ cao 2 m lên độ cao 7 m so với mặt đất. Lấy $g = 10$ m/s². Thế năng trọng trường của vật tăng thêm bao nhiêu J?
# 150 | J
= Phần thế năng tăng thêm chỉ phụ thuộc độ cao nâng lên: $\Delta W_t = mg(h_2 - h_1) = 3.10.5 = 150$ J.

=== 26
? [NB] Cơ năng của vật chuyển động trong trọng trường bằng
+ tổng động năng và thế năng của vật.
- hiệu giữa động năng và thế năng.
- tích của động năng và thế năng.
- động năng của vật.
= Theo định nghĩa, cơ năng là tổng của động năng và thế năng: $W = W_{\text{đ}} + W_t$.
? [NB] Cơ năng của vật được bảo toàn khi
+ vật chỉ chịu tác dụng của trọng lực (và các lực không sinh công).
- vật chịu tác dụng của lực ma sát.
- vật chịu lực cản của không khí.
- vật chuyển động nhanh dần.
= Cơ năng chỉ bảo toàn khi vật chỉ chịu tác dụng của trọng lực hoặc lực đàn hồi; lực ma sát, lực cản làm cơ năng thay đổi.
? [NB] Khi một vật rơi tự do, trong quá trình rơi
+ động năng tăng, thế năng giảm, cơ năng không đổi.
- động năng giảm, thế năng tăng.
- cả động năng và thế năng đều tăng.
- cơ năng giảm dần.
= Thế năng chuyển hoá dần thành động năng, tổng của chúng không đổi.
? [TH] Một vật được ném thẳng đứng lên cao, bỏ qua sức cản không khí. Tại điểm cao nhất
+ động năng bằng 0, thế năng cực đại.
- động năng cực đại, thế năng bằng 0.
- động năng và thế năng đều bằng 0.
- cơ năng bằng 0.
= Tại điểm cao nhất vận tốc bằng 0 nên động năng bằng 0; toàn bộ cơ năng là thế năng.
? [TH] Con lắc đơn dao động, bỏ qua ma sát. Khi vật đi từ vị trí biên về vị trí cân bằng thì
+ thế năng chuyển hoá thành động năng.
- động năng chuyển hoá thành thế năng.
- cơ năng tăng dần.
- động năng giảm dần.
= Vật hạ thấp dần, tốc độ tăng: thế năng giảm, động năng tăng.
? [TH] Khi có lực cản của không khí thì trong quá trình vật chuyển động
+ cơ năng giảm, phần giảm chuyển thành nhiệt năng.
- cơ năng tăng.
- cơ năng không đổi.
- động năng luôn không đổi.
= Công của lực cản âm làm cơ năng giảm; năng lượng chuyển thành nhiệt.
? [VD] Một vật được thả rơi tự do từ độ cao 45 m. Lấy $g = 10$ m/s². Tốc độ của vật khi chạm đất là
+ 30 m/s.
- 15 m/s.
- 45 m/s.
- 90 m/s.
= Bảo toàn cơ năng: $mgh = \dfrac{1}{2}mv^2$ nên $v = \sqrt{2gh} = 30$ m/s.
? [VD] Một vật khối lượng 1 kg được ném thẳng đứng lên từ mặt đất với vận tốc 10 m/s. Lấy $g = 10$ m/s², bỏ qua sức cản. Ở độ cao mà động năng bằng thế năng, vật cách mặt đất
+ 2,5 m.
- 5 m.
- 1,25 m.
- 10 m.
= $W = \dfrac{1}{2}.1.10^2 = 50$ J. Khi $W_{\text{đ}} = W_t$ thì $2mgh = 50$ nên $h = 2,5$ m.
! Một vật khối lượng 200 g được ném thẳng đứng lên từ độ cao 5 m so với mặt đất với vận tốc 10 m/s. Bỏ qua sức cản không khí, lấy $g = 10$ m/s², gốc thế năng tại mặt đất.
D Cơ năng của vật là 20 J. | $W = \dfrac{1}{2}.0,2.10^2 + 0,2.10.5 = 10 + 10 = 20$ J.
S Độ cao cực đại của vật so với mặt đất là 5 m. | $mgH = 20$ nên $H = 10$ m.
D Tốc độ của vật khi chạm đất là $10\sqrt{2}$ m/s. | $\dfrac{1}{2}.0,2v^2 = 20$ nên $v = 10\sqrt{2}$ m/s.
S Tại độ cao 8 m, động năng của vật là 16 J. | $W_{\text{đ}} = 20 - 0,2.10.8 = 4$ J.
! Một con lắc đơn có chiều dài 1 m, vật nặng khối lượng 100 g. Kéo vật lệch khỏi vị trí cân bằng sao cho dây hợp với phương thẳng đứng góc 60° rồi thả nhẹ. Bỏ qua ma sát, lấy $g = 10$ m/s², gốc thế năng tại vị trí cân bằng.
D Ở vị trí biên, vật cao hơn vị trí cân bằng 0,5 m. | $h = l(1 - \cos 60^\circ) = 0,5$ m.
D Cơ năng của con lắc là 0,5 J. | $W = mgh = 0,1.10.0,5 = 0,5$ J.
S Tốc độ của vật khi qua vị trí cân bằng là 10 m/s. | $v = \sqrt{2gh} = \sqrt{10} \approx 3,16$ m/s.
D Khi qua vị trí cân bằng, động năng của vật là 0,5 J. | Toàn bộ thế năng ở vị trí biên chuyển thành động năng.
> Một vật trượt không ma sát, không vận tốc đầu từ đỉnh một mặt phẳng nghiêng cao 1,8 m. Lấy $g = 10$ m/s². Tốc độ của vật ở chân mặt phẳng nghiêng là bao nhiêu m/s?
# 6 | m/s
= Không có ma sát nên cơ năng bảo toàn: $mgh = \dfrac{1}{2}mv^2$. Suy ra $v = \sqrt{2gh} = \sqrt{2.10.1,8} = 6$ m/s.
> Một vật khối lượng 2 kg được thả rơi từ độ cao 10 m, khi chạm đất có tốc độ 12 m/s. Lấy $g = 10$ m/s². Công của lực cản không khí có độ lớn bao nhiêu J?
# 56 | J
= Công của lực cản bằng độ biến thiên cơ năng: $A_c = \dfrac{1}{2}mv^2 - mgh = \dfrac{1}{2}.2.12^2 - 2.10.10 = 144 - 200 = -56$ J. Độ lớn là 56 J.

=== 27
? [NB] Hiệu suất của một máy được tính bằng
+ tỉ số giữa năng lượng có ích và năng lượng toàn phần.
- tỉ số giữa năng lượng toàn phần và năng lượng có ích.
- hiệu giữa năng lượng toàn phần và năng lượng có ích.
- tích của năng lượng có ích và năng lượng toàn phần.
= Hiệu suất cho biết phần năng lượng có ích trong toàn bộ năng lượng cung cấp cho máy: $H = \dfrac{W_{ci}}{W_{tp}}.100\%$.
? [NB] Hiệu suất của một máy luôn
+ nhỏ hơn 100%.
- lớn hơn 100%.
- bằng 100%.
- có thể lớn hơn 100% nếu máy tốt.
= Luôn có năng lượng hao phí (do ma sát, toả nhiệt) nên $H < 100\%$.
? [NB] Đối với một bóng đèn dùng để chiếu sáng, năng lượng có ích là
+ quang năng.
- nhiệt năng.
- điện năng.
- hoá năng.
= Đèn dùng để chiếu sáng nên phần có ích là năng lượng ánh sáng; phần toả nhiệt là hao phí.
? [TH] Để tăng hiệu suất của một động cơ, cần
+ giảm năng lượng hao phí, ví dụ giảm ma sát giữa các bộ phận.
- tăng năng lượng hao phí.
- tăng thời gian hoạt động.
- tăng khối lượng của động cơ.
= $H = \dfrac{W_{ci}}{W_{ci} + W_{hp}}$; giảm $W_{hp}$ thì $H$ tăng.
? [TH] Một động cơ điện tiêu thụ điện năng 1000 J thì sinh công cơ học 800 J. Năng lượng hao phí là
+ 200 J.
- 1800 J.
- 800 J.
- 80 J.
= $W_{hp} = 1000 - 800 = 200$ J, chủ yếu toả nhiệt.
? [VD] Một máy nâng có công suất toàn phần 2 kW nâng đều vật khối lượng 300 kg lên cao 10 m trong 20 s. Lấy $g = 10$ m/s². Hiệu suất của máy là
+ 75%.
- 60%.
- 80%.
- 50%.
= Công có ích là $A_{ci} = mgh = 300.10.10 = 30\,000$ J, công toàn phần là $A_{tp} = Pt = 2000.20 = 40\,000$ J. Hiệu suất là $H = \dfrac{30\,000}{40\,000} = 75\%$.
? [VD] Một động cơ có hiệu suất 80% nhận năng lượng toàn phần 5 kJ. Công có ích động cơ sinh ra là
+ 4 kJ.
- 6,25 kJ.
- 1 kJ.
- 5 kJ.
= $A_{ci} = 0,8.5 = 4$ kJ.
! Một ấm điện có công suất 1000 W đun sôi 1,5 lít nước từ 25 °C trong 10 phút. Nhiệt lượng cần để đun sôi lượng nước đó là 472,5 kJ.
D Điện năng ấm tiêu thụ trong 10 phút là 600 kJ. | $A = Pt = 1000.600 = 600\,000$ J.
D Hiệu suất của ấm xấp xỉ 79%. | $H = \dfrac{472,5}{600} \approx 78,75\%$.
S Năng lượng hao phí bằng 472,5 kJ. | $W_{hp} = 600 - 472,5 = 127,5$ kJ.
S Nếu bọc ấm bằng vật liệu cách nhiệt thì hiệu suất giảm. | Giảm nhiệt thất thoát ra môi trường thì hiệu suất tăng.
> Một động cơ điện có hiệu suất 85%, sinh công có ích 1700 J. Năng lượng điện động cơ tiêu thụ là bao nhiêu J?
# 2000 | J
= Từ $H = \dfrac{W_{ci}}{W_{tp}}$ suy ra $W_{tp} = \dfrac{W_{ci}}{H} = \dfrac{1700}{0,85} = 2000$ J.
> Một cần cẩu nâng đều vật nặng 1 tấn lên cao 6 m trong 15 s, hiệu suất của cần cẩu là 80%. Lấy $g = 10$ m/s². Công suất toàn phần của cần cẩu là bao nhiêu kW?
# 5 | kW
= $P_{ci} = \dfrac{1000.10.6}{15} = 4000$ W; $P_{tp} = \dfrac{4000}{0,8} = 5000$ W = 5 kW.
`);

/* ================= CHƯƠNG V. ĐỘNG LƯỢNG ================= */
themCauHoi(String.raw`
=== 28
? [NB] Động lượng của vật khối lượng $m$ chuyển động với vận tốc $\vec v$ là
+ $\vec p = m\vec v$.
- $\vec p = \dfrac{1}{2}m\vec v$.
- $p = mv^2$.
- $\vec p = \dfrac{\vec v}{m}$.
= Động lượng là đại lượng vectơ cùng hướng với vận tốc: $\vec p = m\vec v$.
? [NB] Đơn vị của động lượng là
+ kg.m/s.
- kg.m/s².
- N/s.
- J.
= $p = mv$ nên đơn vị là kg.m/s (cũng bằng N.s).
? [NB] Xung lượng của lực $\vec F$ tác dụng trong khoảng thời gian ngắn $\Delta t$ là
+ $\vec F\Delta t$.
- $\dfrac{\vec F}{\Delta t}$.
- $\vec F\Delta t^2$.
- $F + \Delta t$.
= Xung lượng của lực bằng $\vec F\Delta t$ và bằng độ biến thiên động lượng của vật.
? [TH] Mối liên hệ giữa độ biến thiên động lượng của vật và lực tác dụng lên vật là
+ $\Delta \vec p = \vec F\Delta t$.
- $\Delta \vec p = \dfrac{\vec F}{\Delta t}$.
- $\Delta \vec p = \vec F s$.
- $\Delta \vec p = m\vec F$.
= Định luật 2 Newton dạng tổng quát: $\vec F = \dfrac{\Delta \vec p}{\Delta t}$.
? [TH] Khi nhảy từ trên cao xuống, người ta thường co chân lại để
+ tăng thời gian va chạm, giảm lực tác dụng lên chân.
- giảm thời gian va chạm.
- giảm động lượng ban đầu.
- tăng độ biến thiên động lượng.
= Cùng độ biến thiên động lượng, tăng $\Delta t$ thì lực $F = \dfrac{\Delta p}{\Delta t}$ giảm.
? [TH] Hai vật có động lượng bằng nhau. Vật có khối lượng lớn hơn thì
+ có tốc độ nhỏ hơn.
- có tốc độ lớn hơn.
- có cùng tốc độ.
- có động năng lớn hơn.
= $p = mv$ như nhau nên $m$ lớn hơn ứng với $v$ nhỏ hơn; động năng $W_{\text{đ}} = \dfrac{p^2}{2m}$ cũng nhỏ hơn.
? [VD] Một quả bóng khối lượng 0,5 kg bay với vận tốc 10 m/s. Động lượng của quả bóng có độ lớn
+ 5 kg.m/s.
- 25 kg.m/s.
- 50 kg.m/s.
- 20 kg.m/s.
= $p = 0,5.10 = 5$ kg.m/s.
? [VD] Một quả bóng khối lượng 0,4 kg bay đến đập vuông góc vào tường với tốc độ 10 m/s rồi bật ngược lại với cùng tốc độ. Độ biến thiên động lượng của bóng có độ lớn
+ 8 kg.m/s.
- 4 kg.m/s.
- 0.
- 2 kg.m/s.
= Chọn chiều dương là chiều bật ra: $\Delta p = 0,4.10 + 0,4.10 = 8$ kg.m/s.
? [VD] Một ô tô khối lượng 1 tấn tăng tốc từ 10 m/s lên 20 m/s trong 5 s. Độ lớn hợp lực trung bình tác dụng lên ô tô là
+ 2000 N.
- 1000 N.
- 4000 N.
- 10 000 N.
= $\Delta p = 1000.10 = 10\,000$ kg.m/s; $F = \dfrac{10\,000}{5} = 2000$ N.
! Một quả bóng khối lượng 500 g đang bay theo phương ngang với vận tốc 20 m/s thì bị cầu thủ đá bật ngược trở lại với vận tốc 30 m/s. Thời gian chân tiếp xúc với bóng là 0,02 s. Chọn chiều dương là chiều bóng bật ra.
D Động lượng của bóng trước khi bị đá là $-10$ kg.m/s. | $p_1 = -0,5.20 = -10$ kg.m/s.
D Độ biến thiên động lượng của bóng là 25 kg.m/s. | $\Delta p = 0,5.30 + 0,5.20 = 25$ kg.m/s.
S Lực trung bình chân tác dụng lên bóng là 500 N. | $F = \dfrac{25}{0,02} = 1250$ N.
D Lực bóng tác dụng lên chân có độ lớn bằng lực chân tác dụng lên bóng. | Theo định luật 3 Newton.
! Hai vật có khối lượng $m_1 = 1$ kg và $m_2 = 2$ kg chuyển động với vận tốc có độ lớn $v_1 = 4$ m/s và $v_2 = 3$ m/s.
D Động lượng của vật 1 có độ lớn 4 kg.m/s. | $p_1 = 1.4 = 4$ kg.m/s.
D Nếu hai vật chuyển động cùng chiều thì tổng động lượng của hệ có độ lớn 10 kg.m/s. | $4 + 6 = 10$ kg.m/s.
S Nếu hai vật chuyển động ngược chiều thì tổng động lượng của hệ có độ lớn 10 kg.m/s. | Độ lớn tổng động lượng là $6 - 4 = 2$ kg.m/s.
D Nếu hai vận tốc vuông góc với nhau thì tổng động lượng có độ lớn $2\sqrt{13}$ kg.m/s. | $\sqrt{4^2 + 6^2} = \sqrt{52} = 2\sqrt{13}$ kg.m/s.
> Một viên đạn khối lượng 10 g bay với vận tốc 600 m/s. Động lượng của viên đạn có độ lớn bao nhiêu kg.m/s?
# 6 | kg.m/s
= $p = 0,01.600 = 6$ kg.m/s.
> Một vật khối lượng 2 kg rơi tự do. Lấy $g = 10$ m/s². Độ biến thiên động lượng của vật sau 3 s rơi có độ lớn bao nhiêu kg.m/s?
# 60 | kg.m/s
= $\Delta p = mg\Delta t = 2.10.3 = 60$ kg.m/s.
> Một quả bóng khối lượng 0,2 kg bay với tốc độ 15 m/s đến đập vuông góc vào tường rồi bật ngược lại với tốc độ 10 m/s; thời gian va chạm là 0,05 s. Lực trung bình của tường tác dụng lên bóng có độ lớn bao nhiêu N?
# 100 | N
= $\Delta p = 0,2.10 + 0,2.15 = 5$ kg.m/s; $F = \dfrac{5}{0,05} = 100$ N.

=== 29
? [NB] Hệ kín (hệ cô lập) là hệ
+ chỉ có các vật trong hệ tương tác với nhau, không có ngoại lực hoặc các ngoại lực cân bằng nhau.
- chịu tác dụng của ngoại lực rất lớn.
- chỉ gồm một vật.
- luôn đứng yên.
= Hệ kín không chịu ngoại lực hoặc ngoại lực cân bằng nhau; nội lực không làm thay đổi tổng động lượng.
? [NB] Theo định luật bảo toàn động lượng, động lượng của một hệ kín
+ được bảo toàn.
- luôn tăng.
- luôn giảm.
- luôn bằng 0.
= Tổng động lượng của hệ kín không đổi: $\vec p_1 + \vec p_2 + \ldots$ không đổi.
? [NB] Va chạm mềm là va chạm mà sau va chạm
+ hai vật dính vào nhau và chuyển động cùng vận tốc.
- hai vật bật ra với tốc độ như cũ.
- động năng của hệ được bảo toàn.
- hai vật luôn đứng yên.
= Trong va chạm mềm hai vật dính nhau; động lượng bảo toàn nhưng động năng không bảo toàn.
? [TH] Chuyển động bằng phản lực của tên lửa dựa trên
+ định luật bảo toàn động lượng.
- định luật 1 Newton.
- định luật bảo toàn cơ năng.
- lực hấp dẫn của Trái Đất.
= Khí phụt ra phía sau với động lượng lớn, tên lửa nhận động lượng ngược lại nên tiến về phía trước.
? [TH] Khi bắn súng, súng bị giật lùi là do
+ hệ súng – đạn có tổng động lượng bằng 0 nên súng có động lượng ngược hướng với đạn.
- lực ma sát giữa đạn và nòng súng.
- trọng lực của súng.
- súng chịu lực cản của không khí.
= Hệ súng – đạn ban đầu đứng yên, tổng động lượng bằng 0 nên sau khi bắn $m\vec v + M\vec V = \vec 0$.
? [TH] Trong va chạm đàn hồi giữa hai vật, đại lượng nào của hệ được bảo toàn?
+ Cả động lượng và động năng.
- Chỉ động lượng.
- Chỉ động năng.
- Không đại lượng nào.
= Va chạm đàn hồi bảo toàn cả động lượng và động năng của hệ.
? [TH] Một vật đang đứng yên thì nổ thành hai mảnh. Kết luận nào đúng?
+ Hai mảnh bay theo hai hướng ngược nhau với động lượng có độ lớn bằng nhau.
- Hai mảnh bay cùng hướng.
- Hai mảnh có vận tốc bằng nhau.
- Hai mảnh có động năng bằng nhau trong mọi trường hợp.
= Tổng động lượng trước khi nổ bằng 0 nên $\vec p_1 = -\vec p_2$.
? [VD] Một khẩu súng khối lượng 4 kg bắn ra viên đạn khối lượng 20 g với vận tốc 500 m/s theo phương ngang. Vận tốc giật lùi của súng có độ lớn
+ 2,5 m/s.
- 5 m/s.
- 0,25 m/s.
- 25 m/s.
= Trước khi bắn, tổng động lượng của súng và đạn bằng 0 nên sau khi bắn $MV = mv$. Suy ra $V = \dfrac{mv}{M} = \dfrac{0,02.500}{4} = 2,5$ m/s.
? [VD] Một toa xe khối lượng 3 tấn chạy với vận tốc 4 m/s đến va chạm mềm với toa xe thứ hai khối lượng 2 tấn đang đứng yên. Vận tốc của hai toa sau va chạm là
+ 2,4 m/s.
- 4 m/s.
- 1,6 m/s.
- 6 m/s.
= Va chạm mềm nên hai toa dính vào nhau. Theo định luật bảo toàn động lượng, $m_1v_1 = (m_1 + m_2)v$ nên $v = \dfrac{3.4}{3 + 2} = 2,4$ m/s.
? [VD] Viên bi A khối lượng 100 g chuyển động với vận tốc 3 m/s đến va chạm với viên bi B khối lượng 200 g đang đứng yên. Sau va chạm, bi A đứng yên. Vận tốc của bi B sau va chạm là
+ 1,5 m/s.
- 3 m/s.
- 6 m/s.
- 1 m/s.
= $0,1.3 = 0,2v_B$ nên $v_B = 1,5$ m/s.
! Một người khối lượng 60 kg đứng trên một chiếc thuyền khối lượng 140 kg đang đứng yên trên mặt nước. Người nhảy khỏi thuyền theo phương ngang với vận tốc 3 m/s so với bờ. Bỏ qua sức cản của nước.
D Tổng động lượng của hệ người – thuyền trước khi nhảy bằng 0. | Cả người và thuyền đều đứng yên.
D Thuyền chuyển động ngược chiều với người. | Tổng động lượng bằng 0 nên hai động lượng ngược chiều nhau.
S Vận tốc của thuyền ngay sau khi người nhảy có độ lớn 3 m/s. | $V = \dfrac{60.3}{140} \approx 1,29$ m/s.
D Động lượng của thuyền ngay sau khi người nhảy có độ lớn 180 kg.m/s. | Bằng độ lớn động lượng của người: $60.3 = 180$ kg.m/s.
! Viên đạn khối lượng 10 g bay ngang với vận tốc 400 m/s cắm vào một bao cát khối lượng 1,99 kg treo bằng sợi dây dài, đang đứng yên. Lấy $g = 10$ m/s².
D Đây là va chạm mềm. | Đạn cắm vào bao cát, hai vật chuyển động cùng vận tốc.
D Ngay sau va chạm, bao cát và đạn chuyển động với vận tốc 2 m/s. | $v = \dfrac{0,01.400}{0,01 + 1,99} = 2$ m/s.
S Động năng của hệ được bảo toàn trong va chạm. | Động năng giảm từ 800 J xuống 4 J; phần lớn chuyển thành nhiệt.
D Bao cát được nâng lên độ cao tối đa 20 cm so với vị trí ban đầu. | $h = \dfrac{v^2}{2g} = \dfrac{4}{20} = 0,2$ m.
! Hai viên bi cùng khối lượng 200 g chuyển động ngược chiều nhau trên một đường thẳng nằm ngang với tốc độ lần lượt là 4 m/s và 2 m/s rồi va chạm mềm. Chọn chiều dương là chiều chuyển động ban đầu của viên bi thứ nhất.
D Tổng động lượng của hệ trước va chạm là 0,4 kg.m/s. | $0,2.4 - 0,2.2 = 0,4$ kg.m/s.
S Sau va chạm hai viên bi đứng yên. | $v = \dfrac{0,4}{0,4} = 1$ m/s.
D Sau va chạm hai viên bi chuyển động theo chiều chuyển động ban đầu của viên bi thứ nhất. | Vận tốc sau va chạm dương: $v = 1$ m/s.
S Động năng của hệ sau va chạm bằng động năng trước va chạm. | Trước: $1,6 + 0,4 = 2$ J; sau: $\dfrac{1}{2}.0,4.1^2 = 0,2$ J.
> Một khẩu pháo khối lượng 1 tấn đặt trên mặt đất nằm ngang bắn ra viên đạn khối lượng 5 kg theo phương ngang với vận tốc 400 m/s. Bỏ qua ma sát. Vận tốc giật lùi của khẩu pháo có độ lớn bao nhiêu m/s?
# 2 | m/s
= Trước khi bắn, tổng động lượng của pháo và đạn bằng 0 nên sau khi bắn $MV = mv$. Suy ra $V = \dfrac{mv}{M} = \dfrac{5.400}{1000} = 2$ m/s.
> Một xe chở cát khối lượng 38 kg đang chạy trên đường nằm ngang với vận tốc 1 m/s. Một vật nhỏ khối lượng 2 kg bay theo phương ngang ngược chiều xe với vận tốc 7 m/s, cắm vào cát. Vận tốc của xe sau đó là bao nhiêu m/s?
# 0,6 | m/s
= $v = \dfrac{38.1 - 2.7}{40} = 0,6$ m/s, xe vẫn chạy theo chiều cũ.
> Một quả lựu đạn khối lượng 1 kg đang bay theo phương ngang với vận tốc 10 m/s thì nổ thành hai mảnh. Mảnh thứ nhất khối lượng 0,6 kg bay tiếp theo hướng cũ với vận tốc 25 m/s. Vận tốc của mảnh thứ hai có độ lớn bao nhiêu m/s?
# 12,5 | m/s
= $1.10 = 0,6.25 + 0,4v_2$ nên $v_2 = -12,5$ m/s: mảnh thứ hai bay ngược hướng cũ.
> Một vật khối lượng 3 kg chuyển động với vận tốc 4 m/s đến va chạm mềm với vật khối lượng 1 kg đang đứng yên. Phần động năng chuyển thành nhiệt trong va chạm là bao nhiêu J?
# 6 | J
= $v = \dfrac{3.4}{4} = 3$ m/s; động năng giảm từ 24 J xuống 18 J nên nhiệt toả ra là 6 J.
> Một tên lửa có khối lượng tổng cộng 500 kg đang đứng yên thì phụt ra tức thời 20 kg khí với vận tốc 600 m/s. Vận tốc của tên lửa ngay sau khi phụt khí có độ lớn bao nhiêu m/s?
# 25 | m/s
= Sau khi phụt khí, tên lửa còn $500 - 20 = 480$ kg. Động lượng ban đầu bằng 0 nên $480V = 20.600$, suy ra $V = \dfrac{12\,000}{480} = 25$ m/s.

=== 30
? [NB] Trong bài thực hành xác định động lượng trước và sau va chạm, người ta dùng đệm khí để
+ giảm ma sát giữa xe và mặt đệm, coi hệ như hệ kín.
- tăng ma sát để xe dừng nhanh.
- đo khối lượng của xe.
- tạo lực đẩy cho xe chuyển động.
= Đệm khí tạo lớp không khí mỏng nâng xe, ma sát rất nhỏ nên hệ hai xe coi như kín theo phương ngang.
? [NB] Để xác định vận tốc của xe trong thí nghiệm, người ta đo
+ thời gian tấm chắn sáng trên xe đi qua cổng quang điện và bề rộng tấm chắn sáng.
- khối lượng xe và lực đẩy.
- độ cao của đệm khí.
- nhiệt độ của luồng khí.
= $v = \dfrac{d}{\Delta t}$ với $d$ là bề rộng tấm chắn sáng.
? [TH] Để tạo va chạm mềm giữa hai xe trên đệm khí, người ta
+ gắn băng dính hoặc đất nặn ở đầu hai xe để chúng dính vào nhau sau va chạm.
- gắn lò xo ở đầu hai xe.
- tăng khối lượng của xe đứng yên.
- tắt bơm khí của đệm.
= Băng dính hai mặt hoặc đất nặn làm hai xe dính nhau, chuyển động cùng vận tốc sau va chạm.
? [TH] Kết quả thí nghiệm cho thấy tổng động lượng trước và sau va chạm chênh lệch một chút. Nguyên nhân chính là
+ sai số của phép đo và ma sát, lực cản còn sót lại.
- định luật bảo toàn động lượng không đúng.
- khối lượng xe thay đổi khi chuyển động.
- cổng quang điện làm tăng tốc xe.
= Hệ chỉ gần đúng là hệ kín và các phép đo đều có sai số.
? [VD] Tấm chắn sáng rộng 10 mm gắn trên xe đi qua cổng quang điện trong thời gian 0,025 s. Xe có khối lượng 0,4 kg. Động lượng của xe có độ lớn
+ 0,16 kg.m/s.
- 0,4 kg.m/s.
- 0,1 kg.m/s.
- 1,6 kg.m/s.
= $v = \dfrac{0,010}{0,025} = 0,4$ m/s; $p = 0,4.0,4 = 0,16$ kg.m/s.
! Trên đệm khí, xe 1 khối lượng 0,2 kg chuyển động với vận tốc 0,5 m/s đến va chạm với xe 2 khối lượng 0,3 kg đang đứng yên. Đầu hai xe có gắn băng dính nên sau va chạm hai xe dính vào nhau.
D Động lượng của hệ trước va chạm là 0,1 kg.m/s. | $0,2.0,5 = 0,1$ kg.m/s.
D Theo lí thuyết, vận tốc của hai xe sau va chạm là 0,2 m/s. | $v = \dfrac{0,1}{0,5} = 0,2$ m/s.
S Va chạm này là va chạm đàn hồi. | Hai xe dính nhau nên là va chạm mềm.
S Nếu đo được vận tốc sau va chạm là 0,19 m/s thì định luật bảo toàn động lượng bị vi phạm. | Chênh lệch nhỏ do sai số đo và ma sát, kết quả vẫn phù hợp với định luật.
> Trên đệm khí, xe A khối lượng 0,25 kg chuyển động với vận tốc 0,6 m/s đến va chạm mềm với xe B khối lượng 0,25 kg đang đứng yên. Vận tốc của hai xe sau va chạm là bao nhiêu m/s?
# 0,3 | m/s
= Va chạm mềm nên hai xe dính vào nhau. Theo định luật bảo toàn động lượng, $v = \dfrac{m_Av_A}{m_A + m_B} = \dfrac{0,25.0,6}{0,5} = 0,3$ m/s.
`);
