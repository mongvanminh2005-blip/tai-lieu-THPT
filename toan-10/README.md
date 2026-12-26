# Luyện tập Toán 10

Trang luyện tập và thi thử trắc nghiệm Toán 10: https://mongvanminh2005-blip.github.io/tai-lieu-THPT/toan-10/

Web tĩnh (HTML, CSS, JavaScript thuần), chạy trên GitHub Pages.

## Tài khoản

Học sinh có thể tạo tài khoản để giữ kết quả khi đổi máy, không bắt buộc. Một tài khoản dùng cho cả ba trang Toán 10, Vật lý 10, Vật lý 12. Tài khoản và kết quả nằm ở dự án Supabase `on-ielts`, trong các bảng có tên bắt đầu bằng `lt_`; hàm máy chủ tên là `luyen-tap`. Chưa đăng nhập thì kết quả chỉ lưu trong trình duyệt.

Câu hỏi sửa ở trang quản trị nằm trong bảng `lt_sua_cau` và được chồng lên kho câu hỏi khi mở trang, các tệp trong kho này không đổi.

## Các tệp

| Tệp | Nội dung |
|---|---|
| `index.html` | Toàn bộ giao diện và cách chấm điểm |
| `bank.js` | Tên chương, tên bài, cách đọc câu hỏi |
| `bank1.js` đến `bank6.js` | Kho câu hỏi, viết dạng văn bản |
| `hinh.js` | Hình vẽ của câu hỏi và hình chương |
| `de.js` | Các đề cố định: 5 đề cho mỗi kì kiểm tra, 3 đề mỗi chương |
| `ghep-de.js` | Ghép thêm đề vào `de.js`, giữ nguyên đề đã có. Tăng `SO_KI`, `SO_CHUONG` rồi chạy `node ghep-de.js` |
| `og.png` | Ảnh hiện ra khi chia sẻ link |

## Thêm câu hỏi

Thêm vào **cuối** tệp `bank6.js`, trước dòng `` `); ``, bài nào cũng được. Không chèn vào giữa hay vào các tệp trước, vì mã câu tính theo thứ tự và kết quả đã lưu sẽ bị lệch.

```
=== 5
? [VD] Câu nhiều lựa chọn, mức NB, TH hoặc VD
+ đáp án đúng
- đáp án nhiễu
- đáp án nhiễu
- đáp án nhiễu
= lời giải, công thức đặt giữa hai dấu $
! Đề dẫn của câu đúng sai
D ý đúng | giải thích
S ý sai | giải thích
D ý đúng | giải thích
S ý sai | giải thích
> Câu trả lời ngắn
# 12,5 | cm
= lời giải
```

`=== 5` nghĩa là các câu bên dưới thuộc Bài 5. Đáp số trả lời ngắn dài tối đa 4 kí tự. Đặt `@ tên hình` ngay dưới đề bài để chèn hình trong `hinh.js`, đặt `| ô | ô |` để thêm một hàng của bảng số liệu.

Câu mới tự có mặt trong phần luyện theo bài. Muốn có thêm đề cố định thì tăng `SO_KI`, `SO_CHUONG` trong `ghep-de.js` rồi chạy `node ghep-de.js`, hoặc sửa tay `de.js`.

Sau khi sửa tệp `.js`, tăng số `?v=` của tệp đó trong `index.html` để trình duyệt tải bản mới.

## Link trực tiếp

- Một bài: `#bai-5`
- Một đề thi thử: `#gk1-1`, `#ck1-1`, `#gk2-1`, `#ck2-1` (giữa kì, cuối kì của học kì 1, 2)
- Một đề chương: `#chuong-vecto-1` (`menhde`, `bpt`, `tamgiac`, `vecto`, `thongke`, `hamso`, `toado`, `tohop`, `xacsuat`)
