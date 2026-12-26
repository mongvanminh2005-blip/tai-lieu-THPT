/* Chương, bài và bộ đọc câu hỏi Toán 10. Tên chương, tên bài theo sách Kết nối tri thức với cuộc sống.
   Cú pháp câu hỏi trong bank1.js đến bank6.js:
   === n                    các câu bên dưới thuộc Bài n
   ? [NB|TH|VD] câu hỏi     + đáp án đúng     - đáp án nhiễu     = lời giải
   ! đề dẫn câu đúng sai    D ý đúng | vì sao     S ý sai | vì sao
   > câu trả lời ngắn       # đáp số | đơn vị     = lời giải
   @ tên hình trong hinh.js (đặt ngay sau dòng ?, ! hoặc >)
   | ô | ô | ô              một hàng của bảng số liệu (đặt ngay sau dòng ?, ! hoặc >)
   Công thức đặt giữa hai dấu $. Lệnh viết tắt: \vt{AB} là vectơ AB; \N \Z \Q \R là các tập hợp số.
   Mã câu là bài-loại-số thứ tự, ví dụ 5-tn7. Thêm câu mới vào CUỐI tệp bank6.js để không lệch kết quả đã lưu. */
const CHAPS = {
  menhde: {ten: 'Mệnh đề và tập hợp', ngan: 'Mệnh đề, tập hợp', ki: 1},
  bpt: {ten: 'Bất phương trình và hệ bất phương trình bậc nhất hai ẩn', ngan: 'Bất phương trình', ki: 1},
  tamgiac: {ten: 'Hệ thức lượng trong tam giác', ngan: 'Hệ thức lượng', ki: 1},
  vecto: {ten: 'Vectơ', ngan: 'Vectơ', ki: 1},
  thongke: {ten: 'Các số đặc trưng của mẫu số liệu không ghép nhóm', ngan: 'Thống kê', ki: 1},
  hamso: {ten: 'Hàm số, đồ thị và ứng dụng', ngan: 'Hàm số, đồ thị', ki: 2},
  toado: {ten: 'Phương pháp toạ độ trong mặt phẳng', ngan: 'Toạ độ mặt phẳng', ki: 2},
  tohop: {ten: 'Đại số tổ hợp', ngan: 'Đại số tổ hợp', ki: 2},
  xacsuat: {ten: 'Tính xác suất theo định nghĩa cổ điển', ngan: 'Xác suất', ki: 2}
};
const BAI = [
  [1, 'menhde', 'Mệnh đề'],
  [2, 'menhde', 'Tập hợp và các phép toán trên tập hợp'],
  [3, 'bpt', 'Bất phương trình bậc nhất hai ẩn'],
  [4, 'bpt', 'Hệ bất phương trình bậc nhất hai ẩn'],
  [5, 'tamgiac', 'Giá trị lượng giác của một góc từ 0° đến 180°'],
  [6, 'tamgiac', 'Hệ thức lượng trong tam giác'],
  [7, 'vecto', 'Các khái niệm mở đầu'],
  [8, 'vecto', 'Tổng và hiệu của hai vectơ'],
  [9, 'vecto', 'Tích của một vectơ với một số'],
  [10, 'vecto', 'Vectơ trong mặt phẳng toạ độ'],
  [11, 'vecto', 'Tích vô hướng của hai vectơ'],
  [12, 'thongke', 'Số gần đúng và sai số'],
  [13, 'thongke', 'Các số đặc trưng đo xu thế trung tâm'],
  [14, 'thongke', 'Các số đặc trưng đo độ phân tán'],
  [15, 'hamso', 'Hàm số'],
  [16, 'hamso', 'Hàm số bậc hai'],
  [17, 'hamso', 'Dấu của tam thức bậc hai'],
  [18, 'hamso', 'Phương trình quy về phương trình bậc hai'],
  [19, 'toado', 'Phương trình đường thẳng'],
  [20, 'toado', 'Vị trí tương đối giữa hai đường thẳng. Góc và khoảng cách'],
  [21, 'toado', 'Đường tròn trong mặt phẳng toạ độ'],
  [22, 'toado', 'Ba đường conic'],
  [23, 'tohop', 'Quy tắc đếm'],
  [24, 'tohop', 'Hoán vị, chỉnh hợp và tổ hợp'],
  [25, 'tohop', 'Nhị thức Newton'],
  [26, 'xacsuat', 'Biến cố và định nghĩa cổ điển của xác suất'],
  [27, 'xacsuat', 'Thực hành tính xác suất theo định nghĩa cổ điển']
];

/* Biến văn bản thành dữ liệu */
const Q = {}, DEM = {};
function themCauHoi(text) {
  let bai = 0, ch = '', q = null;
  const moi = loai => { const k = bai + '-' + loai, id = k + (DEM[k] = (DEM[k] || 0) + 1); return Q[id] = {id, ch, loai, bai}; };
  for (const line of text.split('\n')) {
    const s = line.trim(); if (!s) continue;
    if (s.startsWith('===')) { bai = +s.slice(3); ch = BAI[bai - 1][1]; continue; }
    const k = s[0], t = s.slice(1).trim();
    if (k === '?') { q = moi('tn'); const m = t.match(/^\[(..)\]\s*(.*)/); q.muc = m[1]; q.de = m[2]; q.pa = []; }
    else if (k === '!') { q = moi('ds'); q.de = t; q.y = []; }
    else if (k === '>') { q = moi('tl'); q.de = t; }
    else if (k === '@') q.hinh = t;
    else if (k === '|') (q.bang ??= []).push(t.replace(/\|$/, '').split('|').map(x => x.trim()));
    else if (k === '+') q.pa.unshift(t);
    else if (k === '-') q.pa.push(t);
    else if (k === 'D' || k === 'S') { const i = t.lastIndexOf(' | '); q.y.push({d: k === 'D', t: t.slice(0, i), g: t.slice(i + 3)}); }
    else if (k === '#') { const [a, b] = t.split('|'); q.ds = a.trim(); q.dv = (b || '').trim(); }
    else if (k === '=') q.giai = t;
    else throw Error('Dòng lạ: ' + s);
  }
}
