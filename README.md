# Luyện tập Vật lý 12

Trang luyện tập và thi thử trắc nghiệm Vật lý 12: https://mongvanminh2005-blip.github.io/tai-lieu-THPT/

Các trang khác trong kho này:

- Luyện tập Toán 10, thư mục `toan-10`: https://mongvanminh2005-blip.github.io/tai-lieu-THPT/toan-10/
- Luyện tập Vật lý 10, thư mục `vat-ly-10`: https://mongvanminh2005-blip.github.io/tai-lieu-THPT/vat-ly-10/
- Trang quản trị, thư mục `quan-tri`: https://mongvanminh2005-blip.github.io/tai-lieu-THPT/quan-tri/. Chỉ tài khoản có trong bảng `lt_quan_tri` dùng được.

Web tĩnh (HTML, CSS, JavaScript thuần), chạy trên GitHub Pages.

## Tài khoản

Học sinh có thể tạo tài khoản để giữ kết quả khi đổi máy, không bắt buộc. Một tài khoản dùng cho cả ba trang Toán 10, Vật lý 10, Vật lý 12. Tài khoản và kết quả nằm ở dự án Supabase `on-ielts`, trong các bảng có tên bắt đầu bằng `lt_`; hàm máy chủ tên là `luyen-tap`. Chưa đăng nhập thì kết quả chỉ lưu trong trình duyệt.

Câu hỏi sửa ở trang quản trị nằm trong bảng `lt_sua_cau` và được chồng lên kho câu hỏi khi mở trang, các tệp trong kho này không đổi.

## Các tệp

| Tệp | Nội dung |
|---|---|
| `index.html` | Toàn bộ giao diện và cách chấm điểm |
| `bank.js`, `bank2.js`, `bank3.js`, `bank4.js` | Kho câu hỏi, viết dạng văn bản |
| `de.js` | Các đề cố định: 20 đề thi thử, 5 đề mỗi chương |
| `ghep-de.js` | Ghép thêm đề vào `de.js`, giữ nguyên đề đã có. Tăng `SO_DE`, `SO_CHUONG` rồi chạy `node ghep-de.js` |
| `og.png` | Ảnh hiện ra khi chia sẻ link |

## Thêm câu hỏi

Thêm vào **cuối** tệp `bank4.js`, trước dòng `` `); ``. Không chèn vào giữa, vì mã câu tính theo thứ tự và kết quả đã lưu sẽ bị lệch.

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

`=== 5` nghĩa là các câu bên dưới thuộc Bài 5. Đáp số trả lời ngắn dài tối đa 4 kí tự.

Câu mới tự có mặt trong phần luyện theo bài. Muốn có thêm đề cố định thì tăng `SO_DE`, `SO_CHUONG` trong `ghep-de.js` rồi chạy `node ghep-de.js` (đề đã có được giữ nguyên), hoặc sửa tay `de.js`.

Sau khi sửa tệp `.js`, tăng số `?v=` của tệp đó trong `index.html` để trình duyệt tải bản mới.

## Link trực tiếp

- Một bài: `#bai-5`
- Một đề thi thử: `#de-3`
- Một đề chương: `#chuong-nhiet-1` (`nhiet`, `khi`, `tu`, `hatnhan`)
