# Luyện tập Vật lý 10

Trang luyện tập và thi thử trắc nghiệm Vật lý 10: https://mongvanminh2005-blip.github.io/tai-lieu-THPT/vat-ly-10/

Web tĩnh (HTML, CSS, JavaScript thuần), chạy trên GitHub Pages.

## Tài khoản

Học sinh có thể tạo tài khoản để giữ kết quả khi đổi máy, không bắt buộc. Một tài khoản dùng cho cả ba trang Toán 10, Vật lý 10, Vật lý 12. Tài khoản và kết quả nằm ở dự án Supabase `on-ielts`, trong các bảng có tên bắt đầu bằng `lt_`; hàm máy chủ tên là `luyen-tap`. Chưa đăng nhập thì kết quả chỉ lưu trong trình duyệt.

Câu hỏi sửa ở trang quản trị nằm trong bảng `lt_sua_cau` và được chồng lên kho câu hỏi khi mở trang, các tệp trong kho này không đổi.

## Các tệp

| Tệp | Nội dung |
|---|---|
| `index.html` | Toàn bộ giao diện, hình vẽ và cách chấm điểm |
| `bank1.js` đến `bank4.js` | Danh mục chương, bài và kho câu hỏi, viết dạng văn bản |
| `de.js` | Các đề cố định |
| `og.png` | Ảnh hiện ra khi chia sẻ link |

## Thêm câu hỏi

Thêm vào **cuối** tệp `bank4.js`, trước dòng `` `); ``. Không chèn vào giữa hay vào các tệp trước, vì mã câu tính theo thứ tự và kết quả đã lưu sẽ bị lệch. Cú pháp ghi ở đầu tệp `bank1.js`.

Sau khi sửa tệp `.js`, tăng số `?v=` của tệp đó trong `index.html` để trình duyệt tải bản mới.
