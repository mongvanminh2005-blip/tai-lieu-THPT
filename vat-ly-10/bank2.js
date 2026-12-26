/* Ngân hàng câu hỏi Vật lý 10, tệp 2: chương III. Động lực học. Cú pháp giống bank1.js. */
themCauHoi(String.raw`
=== 13
? [NB] Hợp lực của hai lực đồng quy được xác định theo quy tắc
+ hình bình hành.
- bàn tay trái.
- nắm tay phải.
- moment lực.
= Hai lực đồng quy được tổng hợp theo quy tắc hình bình hành.
? [NB] Hai lực cân bằng là hai lực
+ cùng tác dụng lên một vật, cùng giá, cùng độ lớn nhưng ngược chiều.
- tác dụng lên hai vật khác nhau, cùng độ lớn, ngược chiều.
- cùng tác dụng lên một vật, cùng độ lớn, cùng chiều.
- có độ lớn khác nhau, cùng giá.
= Hai lực cân bằng đặt vào cùng một vật, cùng giá, ngược chiều, cùng độ lớn.
? [TH] Hai lực đồng quy có độ lớn 6 N và 8 N. Độ lớn hợp lực của chúng **không** thể bằng
+ 15 N.
- 2 N.
- 10 N.
- 14 N.
= $|F_1 - F_2| \le F \le F_1 + F_2$ nên $2 \le F \le 14$ N; 15 N nằm ngoài khoảng này.
? [TH] Một vật chịu tác dụng của hai lực có độ lớn bằng nhau $F_1 = F_2 = F$, hợp với nhau góc 120°. Độ lớn hợp lực là
+ $F$.
- $2F$.
- $F\sqrt{3}$.
- 0.
= Hai lực có độ lớn bằng nhau thì hợp lực nằm trên đường phân giác của góc giữa chúng: $F_{hl} = 2F\cos\dfrac{120^\circ}{2} = 2F\cos 60^\circ = F$.
? [VD] Hai lực $F_1 = 3$ N và $F_2 = 4$ N cùng tác dụng vào một chất điểm và vuông góc với nhau như hình. Độ lớn hợp lực là
@ hailuc
+ 5 N.
- 7 N.
- 1 N.
- 12 N.
= Hai lực vuông góc nên hợp lực là đường chéo của hình chữ nhật: $F = \sqrt{F_1^2 + F_2^2} = \sqrt{9 + 16} = 5$ N.
? [VD] Một lực 10 N hợp với phương ngang góc 30° được phân tích thành hai thành phần theo phương ngang và phương thẳng đứng. Thành phần theo phương ngang có độ lớn
+ $5\sqrt{3}$ N.
- 5 N.
- 10 N.
- $10\sqrt{3}$ N.
= Thành phần theo phương ngang là cạnh kề với góc 30° nên dùng côsin: $F_x = F\cos 30^\circ = 10.\dfrac{\sqrt{3}}{2} = 5\sqrt{3}$ N.
! Một chất điểm chịu tác dụng của ba lực đồng phẳng $\vec F_1$, $\vec F_2$, $\vec F_3$ và đứng cân bằng. Biết $F_1 = 6$ N, $F_2 = 8$ N và $\vec F_1$ vuông góc với $\vec F_2$.
D Hợp lực của $\vec F_1$ và $\vec F_2$ có độ lớn 10 N. | $\sqrt{6^2 + 8^2} = 10$ N.
D Lực $\vec F_3$ có độ lớn 10 N. | Cân bằng nên $\vec F_3$ trực đối với hợp lực của $\vec F_1$ và $\vec F_2$.
S Lực $\vec F_3$ cùng chiều với hợp lực của $\vec F_1$ và $\vec F_2$. | $\vec F_3$ ngược chiều với hợp lực đó.
S Nếu bỏ lực $\vec F_1$ thì chất điểm vẫn cân bằng. | Khi đó hợp lực của $\vec F_2$ và $\vec F_3$ bằng $-\vec F_1$, khác 0.
> Hai lực đồng quy có độ lớn đều bằng 5 N, hợp với nhau góc 60°. Độ lớn hợp lực là bao nhiêu N (làm tròn đến một chữ số sau dấu phẩy)?
# 8,7 | N
= Hai lực có độ lớn bằng nhau thì hợp lực nằm trên đường phân giác của góc giữa chúng: $F_{hl} = 2F\cos\dfrac{60^\circ}{2} = 2.5.\cos 30^\circ = 5\sqrt{3} \approx 8,7$ N.
> Hai lực có độ lớn 12 N và 16 N cùng tác dụng vào một vật, hợp lực của chúng có độ lớn 20 N. Góc giữa hai lực là bao nhiêu độ?
# 90 | độ
= $F^2 = F_1^2 + F_2^2 + 2F_1F_2\cos\alpha$: $400 = 144 + 256 + 384\cos\alpha$ nên $\cos\alpha = 0$, $\alpha = 90^\circ$.

=== 14
? [NB] Theo định luật 1 Newton, nếu một vật không chịu tác dụng của lực nào hoặc chịu tác dụng của các lực có hợp lực bằng 0 thì
+ vật đang đứng yên sẽ tiếp tục đứng yên, đang chuyển động sẽ tiếp tục chuyển động thẳng đều.
- vật đang chuyển động sẽ dừng lại ngay.
- vật sẽ chuyển động nhanh dần đều.
- vật luôn đứng yên.
= Đây là nội dung định luật 1 Newton (định luật quán tính).
? [NB] Tính chất của mọi vật có xu hướng bảo toàn vận tốc cả về hướng và độ lớn gọi là
+ quán tính.
- trọng lực.
- ma sát.
- gia tốc.
= Quán tính là tính chất bảo toàn vận tốc của vật.
? [TH] Khi xe buýt đang chạy thẳng mà đột ngột hãm phanh, hành khách trên xe bị
+ chúi người về phía trước.
- ngả người về phía sau.
- nghiêng sang trái.
- nghiêng sang phải.
= Do quán tính, phần thân trên của hành khách tiếp tục chuyển động về phía trước khi xe giảm tốc.
? [TH] Hiện tượng nào sau đây **không** liên quan đến quán tính?
+ Quả táo rơi từ trên cây xuống đất.
- Rũ mạnh quần áo cho bụi bay ra.
- Vẩy mạnh nhiệt kế y tế để thuỷ ngân tụt xuống.
- Tra cán búa bằng cách gõ đầu cán xuống sàn.
= Quả táo rơi do trọng lực. Ba hiện tượng còn lại đều dựa vào quán tính.
? [TH] Một tàu vũ trụ đang bay ở rất xa các thiên thể với tốc độ 8 km/s thì tắt động cơ. Sau đó tàu sẽ
+ tiếp tục chuyển động thẳng đều với tốc độ 8 km/s.
- dừng lại ngay.
- chuyển động chậm dần rồi dừng lại.
- quay ngược trở về Trái Đất.
= Ở rất xa các thiên thể, lực tác dụng lên tàu gần như bằng 0 nên tàu chuyển động thẳng đều theo quán tính.
! Một hành khách ngồi trên ô tô đang chạy trên đường thẳng.
D Khi xe đột ngột tăng tốc, hành khách bị ngả người về phía sau. | Do quán tính, thân người có xu hướng giữ vận tốc cũ.
S Khi xe chạy thẳng đều, hợp lực tác dụng lên xe khác 0. | Chuyển động thẳng đều thì hợp lực bằng 0.
D Khi xe rẽ trái đột ngột, hành khách bị nghiêng sang phải. | Thân người có xu hướng tiếp tục đi thẳng theo hướng cũ.
S Thắt dây an toàn giúp làm mất quán tính của hành khách. | Quán tính là tính chất của vật, không mất đi; dây an toàn giữ người không lao về phía trước.

=== 15
? [NB] Biểu thức của định luật 2 Newton là
+ $\vec a = \dfrac{\vec F}{m}$, với $\vec F$ là hợp lực tác dụng lên vật.
- $\vec F = \dfrac{\vec a}{m}$.
- $\vec a = m\vec F$.
- $m = \vec F \cdot \vec a$.
= Gia tốc cùng hướng với hợp lực, tỉ lệ thuận với hợp lực và tỉ lệ nghịch với khối lượng: $\vec a = \dfrac{\vec F}{m}$.
? [NB] Khối lượng là đại lượng đặc trưng cho
+ mức quán tính của vật.
- độ lớn của lực tác dụng lên vật.
- tốc độ của vật.
- thể tích của vật.
= Vật có khối lượng càng lớn thì càng khó thay đổi vận tốc: khối lượng là số đo mức quán tính.
? [TH] Cùng một lực tác dụng lần lượt vào hai vật có khối lượng $m_1 = 2m_2$. Tỉ số gia tốc $\dfrac{a_1}{a_2}$ là
+ $\dfrac{1}{2}$.
- 2.
- 1.
- 4.
= $a = \dfrac{F}{m}$; cùng $F$ nên $\dfrac{a_1}{a_2} = \dfrac{m_2}{m_1} = \dfrac{1}{2}$.
? [TH] Phát biểu nào sau đây là **đúng**?
+ Gia tốc của vật luôn cùng hướng với hợp lực tác dụng lên vật.
- Vật luôn chuyển động theo hướng của hợp lực tác dụng lên nó.
- Hợp lực không đổi thì vật chuyển động thẳng đều.
- Vận tốc của vật luôn cùng hướng với hợp lực.
= Theo định luật 2 Newton $\vec a$ cùng hướng với $\vec F$; còn vận tốc có thể khác hướng hợp lực, ví dụ khi vật chuyển động chậm dần.
? [VD] Một vật khối lượng 2 kg đang đứng yên thì chịu tác dụng của hợp lực 6 N không đổi. Vận tốc của vật sau 4 s là
+ 12 m/s.
- 3 m/s.
- 24 m/s.
- 8 m/s.
= Theo định luật 2 Newton, $a = \dfrac{F}{m} = \dfrac{6}{2} = 3$ m/s². Sau 4 s, vận tốc của vật là $v = at = 3.4 = 12$ m/s.
? [VD] Một ô tô khối lượng 1,5 tấn đang chạy với vận tốc 20 m/s thì hãm phanh, dừng lại sau 10 s. Độ lớn hợp lực hãm là
+ 3000 N.
- 1500 N.
- 300 N.
- 30 000 N.
= Gia tốc khi hãm là $a = \dfrac{0 - 20}{10} = -2$ m/s². Theo định luật 2 Newton, lực hãm có độ lớn $F = m|a| = 1500.2 = 3000$ N.
! Đồ thị vận tốc – thời gian của một vật có khối lượng 2 kg chuyển động thẳng được cho như hình.
@ vt2
D Trong 6 s đầu, hợp lực tác dụng lên vật có độ lớn xấp xỉ 2,67 N. | $a_1 = \dfrac{8}{6} = \dfrac{4}{3}$ m/s² nên $F_1 = 2.\dfrac{4}{3} \approx 2,67$ N.
S Từ 6 s đến 10 s hợp lực tác dụng lên vật cùng chiều chuyển động. | Vật chuyển động chậm dần ($a_2 = -2$ m/s²) nên hợp lực ngược chiều chuyển động.
D Trong giai đoạn chuyển động chậm dần, hợp lực có độ lớn 4 N. | $F_2 = m|a_2| = 2.2 = 4$ N.
S Quãng đường vật đi được trong 10 s là 80 m. | Bằng diện tích tam giác: $\dfrac{1}{2}.10.8 = 40$ m.
> Một vật khối lượng 500 g chuyển động nhanh dần đều từ trạng thái nghỉ, sau 2 s đi được 4 m. Hợp lực tác dụng lên vật có độ lớn bao nhiêu N?
# 1 | N
= Vật xuất phát từ trạng thái nghỉ nên $a = \dfrac{2s}{t^2} = \dfrac{2.4}{2^2} = 2$ m/s². Theo định luật 2 Newton, $F = ma = 0,5.2 = 1$ N.
> Một lực không đổi truyền cho vật khối lượng $m_1$ gia tốc 2 m/s², truyền cho vật khối lượng $m_2$ gia tốc 3 m/s². Nếu ghép hai vật thành một thì lực đó truyền cho vật ghép gia tốc bằng bao nhiêu m/s²?
# 1,2 | m/s²
= Theo định luật 2 Newton, $m_1 = \dfrac{F}{2}$ và $m_2 = \dfrac{F}{3}$. Vật ghép có khối lượng $m_1 + m_2 = \dfrac{5F}{6}$ nên gia tốc là $a = \dfrac{F}{m_1 + m_2} = \dfrac{6}{5} = 1,2$ m/s².

=== 16
? [NB] Theo định luật 3 Newton, lực và phản lực
+ cùng giá, cùng độ lớn, ngược chiều và đặt vào hai vật khác nhau.
- cùng giá, cùng độ lớn, ngược chiều và đặt vào cùng một vật.
- là hai lực cân bằng.
- có độ lớn khác nhau.
= Lực và phản lực là hai lực trực đối đặt vào hai vật khác nhau nên không cân bằng nhau.
? [NB] Cặp lực và phản lực có đặc điểm nào sau đây?
+ Cùng bản chất (cùng loại lực).
- Khác bản chất.
- Luôn là lực hấp dẫn.
- Luôn là lực ma sát.
= Lực và phản lực luôn cùng loại, ví dụ đều là lực đàn hồi hoặc đều là lực hấp dẫn.
? [TH] Một quả bóng đập vào tường. So sánh lực do tường tác dụng lên bóng và lực do bóng tác dụng lên tường, ta thấy
+ hai lực có độ lớn bằng nhau.
- lực của tường lớn hơn vì tường nặng hơn.
- lực của bóng lớn hơn vì bóng đang chuyển động.
- đó là hai lực cân bằng.
= Theo định luật 3 Newton hai lực này luôn có độ lớn bằng nhau dù khối lượng hai vật khác nhau.
? [TH] Người đi bộ bước được về phía trước là nhờ
+ lực do mặt đất tác dụng lên bàn chân, hướng về phía trước.
- lực do bàn chân đẩy mặt đất về phía sau.
- trọng lực của người.
- lực cản của không khí.
= Chân đẩy mặt đất về phía sau thì mặt đất tác dụng lên chân phản lực (lực ma sát nghỉ) hướng về phía trước, làm người tiến lên.
? [VD] Hai quả cầu A và B va chạm trực diện, khối lượng $m_A = 2m_B$. Trong thời gian va chạm, tỉ số độ lớn gia tốc $\dfrac{a_A}{a_B}$ là
+ $\dfrac{1}{2}$.
- 2.
- 1.
- 4.
= Lực tương tác có độ lớn bằng nhau: $m_Aa_A = m_Ba_B$ nên $\dfrac{a_A}{a_B} = \dfrac{m_B}{m_A} = \dfrac{1}{2}$.
! Hai bạn A (khối lượng 50 kg) và B (khối lượng 40 kg) đứng trên hai ván trượt đặt trên mặt sàn nằm ngang rất trơn. A đẩy B một lực 80 N trong thời gian ngắn. Bỏ qua ma sát và khối lượng ván.
D B cũng tác dụng lên A một lực 80 N. | Theo định luật 3 Newton.
S Hai lực mà A và B tác dụng lên nhau là hai lực cân bằng. | Chúng đặt vào hai vật khác nhau nên không cân bằng.
D Trong thời gian đẩy, gia tốc của B có độ lớn 2 m/s². | $a_B = \dfrac{80}{40} = 2$ m/s².
S Trong thời gian đẩy, gia tốc của A có độ lớn 2 m/s². | $a_A = \dfrac{80}{50} = 1,6$ m/s².
> Xe A khối lượng 1 tấn và xe B đẩy nhau. Trong thời gian tương tác, xe A thu gia tốc 0,4 m/s², xe B thu gia tốc 0,5 m/s². Khối lượng xe B là bao nhiêu kg?
# 800 | kg
= Lực tương tác bằng nhau: $m_Ba_B = m_Aa_A$ nên $m_B = \dfrac{1000.0,4}{0,5} = 800$ kg.

=== 17
? [NB] Trọng lực tác dụng lên một vật có
+ phương thẳng đứng, chiều từ trên xuống.
- phương ngang, chiều từ trái sang phải.
- phương thẳng đứng, chiều từ dưới lên.
- phương bất kì.
= Trọng lực có phương thẳng đứng, chiều hướng về phía Trái Đất, điểm đặt tại trọng tâm của vật.
? [NB] Trọng lượng của vật được tính bằng công thức
+ $P = mg$.
- $P = \dfrac{m}{g}$.
- $P = \dfrac{g}{m}$.
- $P = m + g$.
= Trọng lượng là độ lớn của trọng lực: $P = mg$.
? [TH] Lực căng của sợi dây tác dụng lên vật treo có đặc điểm nào sau đây?
+ Điểm đặt tại chỗ dây nối với vật, phương trùng với sợi dây, chiều hướng từ hai đầu dây vào phần giữa dây.
- Luôn có phương thẳng đứng, chiều từ trên xuống.
- Luôn bằng trọng lượng của vật trong mọi trường hợp.
- Có chiều hướng ra xa sợi dây.
= Lực căng dọc theo dây, hướng từ hai đầu vào giữa dây; nó chỉ bằng trọng lượng khi vật treo đứng yên.
? [TH] Một vật khối lượng 2 kg ở Trái Đất. Khi đưa vật lên Mặt Trăng, nơi có gia tốc rơi tự do 1,6 m/s², thì
+ khối lượng vẫn là 2 kg, trọng lượng là 3,2 N.
- khối lượng giảm còn 0,33 kg, trọng lượng là 3,2 N.
- khối lượng vẫn là 2 kg, trọng lượng là 19,6 N.
- khối lượng và trọng lượng đều không đổi.
= Khối lượng không đổi; trọng lượng trên Mặt Trăng $P = 2.1,6 = 3,2$ N.
? [VD] Một vật khối lượng 5 kg được treo bằng sợi dây vào trần thang máy đang đi lên nhanh dần đều với gia tốc 2 m/s². Lấy $g = 10$ m/s². Lực căng của dây là
+ 60 N.
- 50 N.
- 40 N.
- 10 N.
= $T - mg = ma$ nên $T = m(g + a) = 5.12 = 60$ N.
! Một chiếc đèn khối lượng 2 kg được treo vào trần nhà bằng một sợi dây nhẹ, không dãn. Lấy $g = 10$ m/s².
D Trọng lượng của đèn là 20 N. | $P = mg = 2.10 = 20$ N.
D Khi đèn đứng yên, lực căng dây có độ lớn 20 N. | Đèn cân bằng nên $T = P$.
S Lực căng dây và trọng lực của đèn là cặp lực và phản lực. | Hai lực này cùng đặt lên đèn, là hai lực cân bằng.
S Nếu treo đèn bằng hai sợi dây đối xứng, mỗi dây hợp với phương thẳng đứng góc 60°, thì lực căng mỗi dây là 10 N. | $2T\cos 60^\circ = 20$ nên $T = 20$ N.
> Một vật khối lượng 3 kg treo vào sợi dây trong thang máy đang đi xuống chậm dần đều với gia tốc có độ lớn 1 m/s². Lấy $g = 10$ m/s². Lực căng của dây là bao nhiêu N?
# 33 | N
= Đi xuống chậm dần thì gia tốc hướng lên: $T = m(g + a) = 3.11 = 33$ N.
> Một vật có trọng lượng 60 N ở mặt đất, nơi có $g = 10$ m/s². Ở một hành tinh có gia tốc rơi tự do 4 m/s², trọng lượng của vật là bao nhiêu N?
# 24 | N
= $m = \dfrac{60}{10} = 6$ kg; $P' = 6.4 = 24$ N.

=== 18
? [NB] Độ lớn của lực ma sát trượt
+ tỉ lệ với độ lớn áp lực.
- tỉ lệ với diện tích tiếp xúc.
- tỉ lệ với tốc độ của vật.
- không phụ thuộc vào vật liệu của mặt tiếp xúc.
= $F_{mst} = \mu_tN$: tỉ lệ với áp lực, phụ thuộc vật liệu và tình trạng mặt tiếp xúc, không phụ thuộc diện tích tiếp xúc và tốc độ.
? [NB] Lực ma sát nghỉ xuất hiện khi
+ vật có xu hướng trượt nhưng vẫn đứng yên trên bề mặt.
- vật trượt trên bề mặt vật khác.
- vật lăn trên bề mặt vật khác.
- vật rơi tự do.
= Ma sát nghỉ giữ cho vật không trượt khi có ngoại lực tác dụng song song với bề mặt.
? [TH] Trường hợp nào sau đây lực ma sát là có lợi?
+ Ma sát giữa lốp xe và mặt đường giúp xe không bị trượt.
- Ma sát giữa trục và ổ trục làm mòn máy.
- Ma sát làm nóng các chi tiết máy.
- Ma sát giữa không khí và máy bay làm tốn nhiên liệu.
= Ma sát giữa lốp và đường giúp xe bám đường, tăng tốc và phanh được.
? [TH] Một khúc gỗ hình hộp được kéo trượt trên sàn. Nếu đặt khúc gỗ sang mặt có diện tích nhỏ hơn (cùng vật liệu) thì lực ma sát trượt
+ không đổi.
- tăng lên.
- giảm đi.
- bằng 0.
= Lực ma sát trượt không phụ thuộc diện tích tiếp xúc.
? [VD] Một vật khối lượng 4 kg trượt trên mặt sàn nằm ngang, hệ số ma sát trượt là 0,25. Lấy $g = 10$ m/s². Lực ma sát trượt có độ lớn
+ 10 N.
- 40 N.
- 1 N.
- 16 N.
= Trên mặt sàn nằm ngang, áp lực bằng trọng lượng nên $F_{mst} = \mu mg = 0,25.4.10 = 10$ N.
? [VD] Một ô tô đang chạy với vận tốc 20 m/s thì phanh gấp, bánh xe trượt trên đường. Hệ số ma sát trượt là 0,5, lấy $g = 10$ m/s². Quãng đường xe trượt đến khi dừng là
+ 40 m.
- 20 m.
- 80 m.
- 4 m.
= Lực ma sát gây ra gia tốc có độ lớn $a = \mu g = 0,5.10 = 5$ m/s². Quãng đường đến khi dừng là $s = \dfrac{v_0^2}{2a} = \dfrac{20^2}{2.5} = 40$ m.
! Một thùng hàng khối lượng 20 kg đặt trên sàn nằm ngang. Hệ số ma sát nghỉ cực đại và hệ số ma sát trượt giữa thùng và sàn lần lượt là 0,5 và 0,4. Người ta đẩy thùng bằng lực nằm ngang. Lấy $g = 10$ m/s².
D Khi lực đẩy là 60 N, thùng vẫn đứng yên và lực ma sát nghỉ bằng 60 N. | Ma sát nghỉ cực đại là $0,5.200 = 100$ N, lớn hơn 60 N.
S Khi lực đẩy là 60 N, lực ma sát tác dụng lên thùng là 100 N. | Ma sát nghỉ cân bằng với lực đẩy nên bằng 60 N.
D Khi thùng đang trượt, lực ma sát trượt có độ lớn 80 N. | $F_{mst} = 0,4.200 = 80$ N.
S Đẩy thùng đang trượt bằng lực 100 N thì thùng chuyển động thẳng đều. | $a = \dfrac{100 - 80}{20} = 1$ m/s², thùng chuyển động nhanh dần.
> Một vật khối lượng 2 kg được kéo trên sàn nằm ngang bằng lực 8 N theo phương ngang. Hệ số ma sát trượt là 0,2, lấy $g = 10$ m/s². Gia tốc của vật là bao nhiêu m/s²?
# 2 | m/s²
= Lực ma sát trượt là $F_{mst} = \mu mg = 0,2.2.10 = 4$ N. Theo định luật 2 Newton, $a = \dfrac{F - F_{mst}}{m} = \dfrac{8 - 4}{2} = 2$ m/s².
> Một vật đang trượt trên mặt sàn nằm ngang với vận tốc 6 m/s thì chuyển động chậm dần đều do ma sát và dừng lại sau 3 s. Lấy $g = 10$ m/s². Hệ số ma sát trượt giữa vật và sàn là bao nhiêu?
# 0,2 |
= $a = \dfrac{0 - 6}{3} = -2$ m/s²; $\mu g = 2$ nên $\mu = 0,2$.

=== 19
? [NB] Lực đẩy Archimedes tác dụng lên vật nhúng trong chất lỏng có độ lớn bằng
+ trọng lượng của phần chất lỏng bị vật chiếm chỗ.
- trọng lượng của vật.
- khối lượng của phần chất lỏng bị vật chiếm chỗ.
- trọng lượng của toàn bộ chất lỏng trong bình.
= $F_A = \rho gV$, với $V$ là thể tích phần chất lỏng bị vật chiếm chỗ.
? [NB] Lực cản của chất lưu tác dụng lên vật chuyển động trong nó phụ thuộc vào
+ hình dạng và tốc độ của vật.
- chỉ khối lượng của vật.
- chỉ màu sắc của vật.
- chỉ nhiệt độ của vật.
= Lực cản phụ thuộc hình dạng (diện tích cản) và tốc độ của vật; tốc độ càng lớn lực cản càng lớn.
? [TH] Một vật thả vào nước thì lơ lửng trong nước. Điều này chứng tỏ
+ lực đẩy Archimedes cân bằng với trọng lực của vật.
- lực đẩy Archimedes lớn hơn trọng lực của vật.
- lực đẩy Archimedes nhỏ hơn trọng lực của vật.
- vật không chịu lực đẩy Archimedes.
= Vật lơ lửng khi $F_A = P$, tức khối lượng riêng của vật bằng khối lượng riêng của nước.
? [TH] Khi một vật rơi trong không khí đã đạt tốc độ giới hạn (rơi đều) thì
+ lực cản của không khí cân bằng với trọng lực.
- lực cản lớn hơn trọng lực.
- lực cản bằng 0.
- vật vẫn chuyển động nhanh dần đều với gia tốc g.
= Tốc độ tăng thì lực cản tăng; khi lực cản bằng trọng lực, hợp lực bằng 0 và vật rơi đều.
? [VD] Một vật có thể tích 200 cm³ được nhúng chìm hoàn toàn trong nước có khối lượng riêng 1000 kg/m³. Lấy $g = 10$ m/s². Lực đẩy Archimedes tác dụng lên vật là
+ 2 N.
- 20 N.
- 0,2 N.
- 200 N.
= Đổi 200 cm³ = $200.10^{-6}$ m³. Lực đẩy Archimedes bằng trọng lượng phần nước bị vật chiếm chỗ: $F_A = \rho gV = 1000.10.200.10^{-6} = 2$ N.
! Một vật được treo vào lực kế. Ở ngoài không khí lực kế chỉ 6 N; khi nhúng chìm hoàn toàn vật trong nước thì lực kế chỉ 4 N. Cho khối lượng riêng của nước 1000 kg/m³, $g = 10$ m/s².
D Lực đẩy Archimedes tác dụng lên vật là 2 N. | $F_A = 6 - 4 = 2$ N.
D Thể tích của vật là 200 cm³. | $V = \dfrac{F_A}{\rho g} = \dfrac{2}{10^4} = 2.10^{-4}$ m³ = 200 cm³.
S Khối lượng riêng của vật là 2000 kg/m³. | $\rho_v = \dfrac{m}{V} = \dfrac{0,6}{2.10^{-4}} = 3000$ kg/m³.
S Nếu nhúng vật sâu hơn trong nước thì số chỉ lực kế giảm. | Lực đẩy Archimedes không phụ thuộc độ sâu nên số chỉ không đổi.
> Một khối gỗ có khối lượng riêng 600 kg/m³ thả nổi trên mặt nước (khối lượng riêng 1000 kg/m³). Phần thể tích gỗ chìm trong nước chiếm bao nhiêu phần trăm thể tích khối gỗ?
# 60 | %
= Nổi cân bằng: $\rho_n gV_c = \rho_g gV$ nên $\dfrac{V_c}{V} = \dfrac{600}{1000} = 60\%$.
> Một quả cầu kim loại có trọng lượng 7,8 N, thể tích 100 cm³ được treo vào lực kế rồi nhúng chìm hoàn toàn trong nước (khối lượng riêng 1000 kg/m³). Lấy $g = 10$ m/s². Lực kế chỉ bao nhiêu N?
# 6,8 | N
= $F_A = 1000.10.10^{-4} = 1$ N; số chỉ lực kế là $7,8 - 1 = 6,8$ N.

=== 20
? [TH] Một vật trượt không ma sát trên mặt phẳng nghiêng góc $\alpha$ so với phương ngang như hình. Gia tốc của vật là
@ nghieng
+ $a = g\sin\alpha$.
- $a = g\cos\alpha$.
- $a = g\tan\alpha$.
- $a = g$.
= Thành phần trọng lực song song với mặt nghiêng là $mg\sin\alpha$ nên $a = g\sin\alpha$.
? [TH] Khi giải bài toán động lực học, việc nào sau đây thường được làm **đầu tiên**?
+ Chọn vật khảo sát, phân tích các lực tác dụng lên vật.
- Thay số vào công thức tính quãng đường.
- Tính vận tốc cuối của vật.
- Viết đáp số kèm đơn vị.
= Phải xác định vật, biểu diễn các lực, chọn hệ trục rồi mới viết định luật 2 Newton và tính toán.
? [VD] Một vật trượt không vận tốc đầu từ đỉnh mặt phẳng nghiêng dài 10 m, nghiêng góc 30° so với phương ngang, bỏ qua ma sát. Lấy $g = 10$ m/s². Vận tốc của vật ở chân mặt phẳng nghiêng là
@ nghieng
+ 10 m/s.
- 5 m/s.
- $10\sqrt{2}$ m/s.
- 20 m/s.
= Không có ma sát nên vật trượt với gia tốc $a = g\sin 30^\circ = 5$ m/s². Vật trượt từ trạng thái nghỉ nên $v = \sqrt{2as} = \sqrt{2.5.10} = 10$ m/s.
? [VD] Hai vật $m_1 = 2$ kg và $m_2 = 3$ kg nối với nhau bằng sợi dây nhẹ, đặt trên mặt sàn nằm ngang nhẵn. Kéo vật $m_2$ bằng lực 10 N theo phương ngang. Lực căng của dây nối là
+ 4 N.
- 6 N.
- 10 N.
- 2 N.
= $a = \dfrac{10}{2 + 3} = 2$ m/s²; dây kéo $m_1$ nên $T = m_1a = 4$ N.
! Một vật khối lượng 1 kg được kéo trượt trên sàn nằm ngang bằng lực $F = 5$ N hợp với phương ngang góc 37° như hình. Hệ số ma sát trượt là 0,2. Lấy $g = 10$ m/s², $\sin 37^\circ = 0,6$, $\cos 37^\circ = 0,8$.
@ keo
D Thành phần nằm ngang của lực kéo là 4 N. | $F\cos 37^\circ = 5.0,8 = 4$ N.
D Áp lực của vật lên sàn là 7 N. | $N = mg - F\sin 37^\circ = 10 - 3 = 7$ N.
S Lực ma sát trượt có độ lớn 2 N. | $F_{ms} = \mu N = 0,2.7 = 1,4$ N.
D Gia tốc của vật là 2,6 m/s². | $a = \dfrac{4 - 1,4}{1} = 2,6$ m/s².
! Một vật khối lượng 2 kg trượt không vận tốc đầu từ đỉnh mặt phẳng nghiêng góc 30°, dài 4 m. Hệ số ma sát trượt giữa vật và mặt nghiêng là $\dfrac{\sqrt{3}}{5}$. Lấy $g = 10$ m/s².
@ nghieng
D Áp lực của vật lên mặt nghiêng có độ lớn $10\sqrt{3}$ N. | $N = mg\cos 30^\circ = 20.\dfrac{\sqrt{3}}{2} = 10\sqrt{3}$ N.
D Lực ma sát trượt có độ lớn 6 N. | $F_{ms} = \dfrac{\sqrt{3}}{5}.10\sqrt{3} = 6$ N.
S Gia tốc của vật là 5 m/s². | $a = \dfrac{mg\sin 30^\circ - F_{ms}}{m} = \dfrac{10 - 6}{2} = 2$ m/s².
D Vận tốc của vật ở chân mặt phẳng nghiêng là 4 m/s. | $v = \sqrt{2as} = \sqrt{2.2.4} = 4$ m/s.
> Một vật khối lượng 4 kg được kéo đều lên theo mặt phẳng nghiêng góc 30°, không ma sát, bằng lực song song với mặt nghiêng. Lấy $g = 10$ m/s². Độ lớn lực kéo là bao nhiêu N?
@ nghieng
# 20 | N
= Kéo đều nên hợp lực bằng 0: $F = mg\sin 30^\circ = 4.10.0,5 = 20$ N.
> Hai vật $m_1 = 3$ kg và $m_2 = 2$ kg nối với nhau bằng sợi dây nhẹ vắt qua một ròng rọc cố định nhẹ, hai vật treo thẳng đứng. Bỏ qua ma sát, lấy $g = 10$ m/s². Gia tốc của hệ là bao nhiêu m/s²?
# 2 | m/s²
= Hệ chuyển động do hiệu trọng lượng của hai vật, còn khối lượng của hệ là $m_1 + m_2$: $a = \dfrac{(m_1 - m_2)g}{m_1 + m_2} = \dfrac{1.10}{5} = 2$ m/s².

=== 21
? [NB] Moment của lực $F$ đối với một trục quay được tính bằng
+ $M = Fd$, với $d$ là cánh tay đòn của lực.
- $M = \dfrac{F}{d}$.
- $M = F + d$.
- $M = Fd^2$.
= Moment lực bằng tích độ lớn của lực và cánh tay đòn (khoảng cách từ trục quay đến giá của lực).
? [NB] Đơn vị của moment lực là
+ N.m.
- N/m.
- J/s.
- kg.m/s.
= $M = Fd$ nên đơn vị là N.m.
? [TH] Một lực có giá đi qua trục quay thì
+ không làm vật quay vì moment của nó bằng 0.
- làm vật quay mạnh nhất.
- luôn làm vật quay theo chiều kim đồng hồ.
- có moment lớn nhất.
= Giá lực đi qua trục quay thì cánh tay đòn bằng 0 nên moment bằng 0.
? [TH] Để vặn ốc dễ hơn, người ta dùng cờ lê có cán dài vì
+ cánh tay đòn lớn hơn nên cần lực nhỏ hơn để tạo cùng một moment.
- cán dài làm tăng khối lượng của cờ lê.
- cán dài làm giảm ma sát của ốc.
- cán dài làm lực đi qua trục quay.
= Cùng moment $M = Fd$, cánh tay đòn $d$ lớn hơn thì lực $F$ nhỏ hơn.
? [VD] Thanh nhẹ AB có trục quay tại O như hình, OA = 20 cm, OB = 60 cm. Treo vật nặng 30 N tại A. Để thanh cân bằng nằm ngang, phải treo tại B một vật có trọng lượng
@ canbang
+ 10 N.
- 90 N.
- 30 N.
- 20 N.
= Quy tắc moment: $30.20 = P_B \cdot 60$ nên $P_B = 10$ N.
? [VD] Một người dùng lực 50 N tác dụng vuông góc vào đầu cờ lê dài 20 cm để vặn ốc. Moment của lực đối với trục của ốc là
+ 10 N.m.
- 1000 N.m.
- 2,5 N.m.
- 250 N.m.
= Lực vuông góc với cờ lê nên cánh tay đòn là cả chiều dài 0,2 m: $M = Fd = 50.0,2 = 10$ N.m.
! Một thanh đồng chất AB dài 1 m, trọng lượng 20 N, có thể quay quanh trục nằm ngang đi qua điểm O trên thanh với OA = 0,25 m. Treo vào đầu A một vật nặng để thanh cân bằng nằm ngang.
D Trọng tâm của thanh cách trục quay O một đoạn 0,25 m. | Trọng tâm ở giữa thanh, cách A 0,5 m nên cách O 0,25 m.
D Moment của trọng lực thanh đối với trục O là 5 N.m. | $M = 20.0,25 = 5$ N.m.
S Vật treo ở A có trọng lượng 5 N. | $P_A \cdot 0,25 = 5$ nên $P_A = 20$ N.
S Lực do trục quay tác dụng lên thanh có độ lớn 20 N. | Thanh cân bằng nên lực của trục bằng $20 + 20 = 40$ N.
! Một người dùng hai tay tác dụng một ngẫu lực lên vô lăng có đường kính 40 cm, mỗi lực có độ lớn 15 N và tiếp tuyến với vành vô lăng.
D Ngẫu lực chỉ làm vật quay, không làm vật chuyển động tịnh tiến. | Hợp lực của ngẫu lực bằng 0.
D Moment của ngẫu lực là 6 N.m. | $M = Fd = 15.0,4 = 6$ N.m.
S Moment của ngẫu lực phụ thuộc vào vị trí trục quay. | Moment ngẫu lực không phụ thuộc vị trí trục quay vuông góc với mặt phẳng ngẫu lực.
S Nếu tăng đường kính vô lăng gấp đôi và giữ nguyên lực thì moment ngẫu lực giảm một nửa. | $M = Fd$ tăng gấp đôi.
> Một thanh nhẹ dài 1,2 m, hai đầu treo hai vật có trọng lượng 20 N và 40 N. Để thanh cân bằng nằm ngang thì điểm đặt giá đỡ phải cách đầu treo vật 20 N bao nhiêu cm?
# 80 | cm
= $20x = 40(120 - x)$ nên $x = 80$ cm.
> Một người gánh hai thúng: thúng gạo nặng 300 N ở đầu A, thúng ngô nặng 200 N ở đầu B, đòn gánh dài 1,5 m, bỏ qua trọng lượng đòn gánh. Vai người phải đặt cách đầu A bao nhiêu mét để đòn gánh cân bằng nằm ngang?
# 0,6 | m
= $300x = 200(1,5 - x)$ nên $x = 0,6$ m. Vai chịu lực 500 N.

=== 22
? [NB] Trong thí nghiệm tổng hợp hai lực đồng quy, dụng cụ dùng để đo độ lớn các lực là
+ lực kế.
- thước đo góc.
- đồng hồ đo thời gian.
- cân đòn.
= Lực kế dùng để đo độ lớn lực; thước đo góc dùng để đo góc giữa các lực.
? [TH] Mục đích của thí nghiệm tổng hợp hai lực đồng quy là
+ kiểm nghiệm quy tắc hình bình hành.
- đo gia tốc rơi tự do.
- đo hệ số ma sát.
- kiểm nghiệm định luật 3 Newton.
= Thí nghiệm so sánh hợp lực đo được với hợp lực tính theo quy tắc hình bình hành.
? [TH] Hợp lực của hai lực song song cùng chiều có độ lớn
+ bằng tổng độ lớn hai lực.
- bằng hiệu độ lớn hai lực.
- bằng trung bình cộng độ lớn hai lực.
- bằng tích độ lớn hai lực.
= Hai lực song song cùng chiều có hợp lực $F = F_1 + F_2$, giá chia trong khoảng cách theo tỉ lệ $\dfrac{F_1}{F_2} = \dfrac{d_2}{d_1}$.
? [VD] Trong thí nghiệm tổng hợp hai lực đồng quy, hai lực kế chỉ 3,0 N và 4,0 N, góc giữa hai lực là 90°. Theo quy tắc hình bình hành, hợp lực có độ lớn
+ 5,0 N.
- 7,0 N.
- 1,0 N.
- 3,5 N.
= Hai lực vuông góc nên hợp lực là đường chéo của hình chữ nhật: $F = \sqrt{3^2 + 4^2} = 5,0$ N.
! Thí nghiệm tổng hợp hai lực song song cùng chiều: treo hai chùm quả nặng vào hai điểm A và B của một thanh nhẹ, $P_1 = 2$ N tại A, $P_2 = 3$ N tại B, AB = 50 cm.
D Hợp lực có độ lớn 5 N. | Hai lực song song cùng chiều: $F = 2 + 3 = 5$ N.
S Điểm đặt của hợp lực nằm chính giữa AB. | Điểm đặt chia trong AB theo tỉ lệ nghịch với độ lớn hai lực.
D Điểm đặt của hợp lực cách A 30 cm. | $\dfrac{d_1}{d_2} = \dfrac{3}{2}$ và $d_1 + d_2 = 50$ nên $d_1 = 30$ cm.
S Để giữ thanh cân bằng cần một lực 5 N hướng xuống đặt tại điểm đặt của hợp lực. | Lực giữ cân bằng phải hướng lên, độ lớn 5 N.
> Hai lực song song cùng chiều có độ lớn 4 N và 6 N đặt tại hai điểm cách nhau 40 cm. Điểm đặt của hợp lực cách điểm đặt lực 4 N bao nhiêu cm?
# 24 | cm
= $\dfrac{d_1}{d_2} = \dfrac{F_2}{F_1} = \dfrac{6}{4}$ và $d_1 + d_2 = 40$ nên $d_1 = 24$ cm.
`);
