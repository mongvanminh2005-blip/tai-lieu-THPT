# Luyện tập Vật lý 12

Trang luyện tập và thi thử trắc nghiệm Vật lý 12: https://mongvanminh2005-blip.github.io/vat-ly-12/

Web tĩnh (HTML, CSS, JavaScript thuần), chạy trên GitHub Pages, không cần máy chủ. Kết quả làm bài lưu trong trình duyệt của từng người dùng.

## Các tệp

| Tệp | Nội dung |
|---|---|
| `index.html` | Toàn bộ giao diện và cách chấm điểm |
| `bank.js`, `bank2.js`, `bank3.js` | Kho câu hỏi, viết dạng văn bản |
| `de.js` | Các đề cố định: 10 đề thi thử, 3 đề mỗi chương |
| `ghep-de.js` | Ghép lại `de.js` từ kho câu hỏi |
| `og.png` | Ảnh hiện ra khi chia sẻ link |

## Thêm câu hỏi

Thêm vào **cuối** tệp `bank3.js`, trước dòng `` `); ``. Không chèn vào giữa, vì mã câu tính theo thứ tự và kết quả đã lưu sẽ bị lệch.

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

Câu mới tự có mặt trong phần luyện theo bài. Muốn đưa vào các đề cố định thì chạy `node ghep-de.js` (các đề sẽ được ghép lại), hoặc sửa tay `de.js`.

Sau khi sửa tệp `.js`, tăng số `?v=` của tệp đó trong `index.html` để trình duyệt tải bản mới.

## Link trực tiếp

- Một bài: `#bai-5`
- Một đề thi thử: `#de-3`
- Một đề chương: `#chuong-nhiet-1` (`nhiet`, `khi`, `tu`, `hatnhan`)
