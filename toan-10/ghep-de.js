// Ghép thêm đề từ kho câu hỏi vào de.js. Đề đã có được giữ nguyên, câu mới lấy từ những câu chưa dùng.
// Muốn thêm đề thì tăng SO_KI (số đề mỗi kì kiểm tra) hoặc SO_CHUONG (số đề mỗi chương) rồi chạy: node ghep-de.js
const SO_KI = 5, SO_CHUONG = 3;
const fs = require('fs'), W = __dirname + '/', doc = f => fs.readFileSync(W + f, 'utf8');
const {Q, CHAPS, CU} = new Function(['bank.js', 'bank1.js', 'bank2.js', 'bank3.js', 'bank4.js', 'bank5.js', 'bank6.js', 'de.js'].map(doc).join('\n') + ';return {Q, CHAPS, CU: {DE_KI, DE_CHUONG}}')();
const CH = Object.keys(CHAPS), ALL = Object.values(Q), NAC = {NB: 0, TH: 1, VD: 2};
let s = 20261224; const rnd = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const tron = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const theoMuc = ids => ids.sort((a, b) => NAC[Q[a].muc] - NAC[Q[b].muc]);

// Độ giống nhau của hai câu: tỉ lệ từ và cặp từ chung trong đề bài. Từ GAN trở lên coi là cùng một dạng.
const GAN = .55, TU = {}, NHO = {};
for (const q of ALL) { const w = q.de.toLowerCase().replace(/[-\d$.,;:()?{}\\]+/g, ' ').split(/\s+/).filter(Boolean); TU[q.id] = new Set(w.flatMap((x, i) => w[i + 1] ? [x, x + ' ' + w[i + 1]] : [x])); }
const giong = (a, b) => NHO[a + b] ??= (() => { let c = 0; TU[a].forEach(x => TU[b].has(x) && c++); return c / (TU[a].size + TU[b].size - c); })();
const capGan = de => de.reduce((t, a, i) => t + de.slice(i + 1).filter(b => giong(a, b) >= GAN).length, 0), coHinh = de => de.filter(id => Q[id].hinh).length;

// Ghép thử n lần, giữ lần có điểm phạt nhỏ nhất
function totNhat(n, ghep, phat) { let tot, p = Infinity; for (let i = 0; i < n && p > 0; i++) { const x = ghep(), y = phat(x); if (y < p) { tot = x; p = y; } } return tot; }

// Lấy n câu loại l thoả điều kiện f, bỏ khỏi kho; tránh câu cùng dạng đã có, rồi ưu tiên đúng mức, rồi bài đang có ít câu nhất trong đề
function lay(kho, de, l, n, f, mau = []) {
  for (let i = 0; i < n; i++) {
    const dem = b => de.filter(id => Q[id].bai === b).length, lech = q => mau.length ? Math.abs(NAC[q.muc] - NAC[mau[i % mau.length]]) : 0, gan = q => de.some(id => giong(id, q.id) >= GAN) ? 1 : 0;
    const c = kho.filter(q => q.loai === l && f(q)).sort((a, b) => gan(a) - gan(b) || lech(a) - lech(b) || dem(a.bai) - dem(b.bai))[0];
    if (!c) throw Error('Hết câu ' + l + ', cần soạn thêm'); kho.splice(kho.indexOf(c), 1); de.push(c.id);
  }
}
const xep = de => [...theoMuc(tron(de.filter(id => Q[id].loai === 'tn'))), ...tron(de.filter(id => Q[id].loai === 'ds')), ...tron(de.filter(id => Q[id].loai === 'tl'))];

/* Đề thi thử theo kì: 12 câu tn, 4 câu ds, 6 câu tl. Các đề không trùng câu với nhau.
   Mỗi dòng: chương (hoặc bài), số câu tn, ds, tl; số câu ds của mỗi chương đổi luân phiên giữa các đề. */
const ch = c => q => q.ch === c, bai = (...b) => q => b.includes(q.bai);
const KI = {
  gk1: {ten: 'Giữa học kì 1', pv: 'Chương I đến III', dang: d => [[ch('menhde'), 4, [2, 1, 1][d % 3], 2], [ch('bpt'), 4, [1, 2, 1][d % 3], 2], [ch('tamgiac'), 4, [1, 1, 2][d % 3], 2]]},
  ck1: {ten: 'Cuối học kì 1', pv: 'Chương I đến V', dang: d => [[ch('menhde'), 2, [0, 1, 1][d % 3], 1], [ch('bpt'), 2, [1, 0, 1][d % 3], 1], [ch('tamgiac'), 2, [1, 1, 0][d % 3], 1], [ch('vecto'), 4, 1, 2], [ch('thongke'), 2, 1, 1]]},
  gk2: {ten: 'Giữa học kì 2', pv: 'Chương VI và bài 19, 20', dang: () => [[ch('hamso'), 7, 2, 3], [bai(19, 20), 5, 2, 3]]},
  ck2: {ten: 'Cuối học kì 2', pv: 'Chương VI đến IX', dang: () => [[ch('hamso'), 3, 1, 1], [ch('toado'), 3, 1, 1], [ch('tohop'), 3, 1, 2], [ch('xacsuat'), 3, 1, 2]]}
};
const MAU = {2: ['NB', 'TH'], 3: ['NB', 'TH', 'VD'], 4: ['NB', 'TH', 'TH', 'VD'], 5: ['NB', 'TH', 'TH', 'VD', 'NB'], 7: ['NB', 'TH', 'TH', 'VD', 'NB', 'TH', 'VD']};
const daDung = new Set(Object.values(CU.DE_KI).flatMap(k => k.de.flat()));
function ghepKi() {
  const kho = tron(ALL.filter(q => !daDung.has(q.id))), r = {};
  for (const k in KI) {
    r[k] = {ten: KI[k].ten, pv: KI[k].pv, de: [...CU.DE_KI[k]?.de || []]};
    for (let d = r[k].de.length; d < SO_KI; d++) { const de = []; KI[k].dang(d).forEach(([f, a, b, c], i) => { lay(kho, de, 'tn', a, f, a === 2 && (i + d) % 2 ? ['TH', 'VD'] : MAU[a]); lay(kho, de, 'ds', b, f); lay(kho, de, 'tl', c, f); }); r[k].de.push(xep(de)); }
  }
  return r;
}
// Mỗi đề thi thử có từ 1 đến 4 câu có hình và không có hai câu cùng dạng
const DE_KI = totNhat(400, ghepKi, r => Object.values(r).flatMap(k => k.de).reduce((t, de) => t + capGan(de) + (coHinh(de) ? 0 : .5) + Math.max(0, coHinh(de) - 4), 0));

// Đề kiểm tra chương: mỗi đề 12 câu tn, 2 câu ds, 4 câu tl. Các đề của một chương không trùng câu.
const DE_CHUONG = {}, THU_TU = ['NB', 'TH', 'VD', 'TH', 'NB', 'TH', 'VD', 'NB', 'TH', 'TH', 'NB', 'VD'];
for (const c of CH) { const co = CU.DE_CHUONG[c] || [], x = new Set(co.flat());
  DE_CHUONG[c] = totNhat(200, () => {
    const kho = tron(ALL.filter(q => q.ch === c && !x.has(q.id))), moi = Array.from({length: Math.max(0, SO_CHUONG - co.length)}, () => []);
    for (const m of THU_TU) moi.forEach(de => lay(kho, de, 'tn', 1, () => true, [m]));
    moi.forEach(de => { lay(kho, de, 'ds', 2, () => true); lay(kho, de, 'tl', 4, () => true); }); return [...co, ...moi.map(xep)];
  }, a => a.reduce((t, de) => t + capGan(de) + (coHinh(de) ? 0 : .1), 0)); }

const gon = o => JSON.stringify(o).replace(/\],\[/g, '],\n[').replace(/\]\],"/g, ']],\n"').replace(/\]\]\},"/g, ']]},\n"');
fs.writeFileSync(W + 'de.js', '/* Các đề cố định, là danh sách mã câu. Có thể sửa tay hoặc ghép thêm bằng ghep-de.js.\n   DE_KI: đề thi thử theo kì, mỗi đề 12 câu tn, 4 câu ds, 6 câu tl. DE_CHUONG: đề kiểm tra chương, mỗi đề 12 câu tn, 2 câu ds, 4 câu tl. */\nconst DE_KI = ' + gon(DE_KI) + ';\nconst DE_CHUONG = ' + gon(DE_CHUONG) + ';\n');

// Kiểm tra lại
const dem = a => ['tn', 'ds', 'tl'].map(l => a.filter(i => Q[i].loai === l).length).join('/') + '  mức ' + ['NB', 'TH', 'VD'].map(m => a.filter(i => Q[i].muc === m).length).join('-') + '  bài ' + [...new Set(a.map(i => Q[i].bai))].sort((x, y) => x - y).join(',') + '  trùng ' + (a.length - new Set(a).size) + '  cùng dạng ' + capGan(a) + '  hình ' + coHinh(a);
for (const k in DE_KI) DE_KI[k].de.forEach((a, i) => console.log(k, i + 1, dem(a)));
for (const c of CH) DE_CHUONG[c].forEach((a, i) => console.log(c, i + 1, dem(a)));
const tatCa = Object.values(DE_KI).flatMap(k => k.de.flat()); console.log('Câu trùng giữa các đề thi thử:', tatCa.length - new Set(tatCa).size, '| giữa các đề cùng chương:', CH.reduce((t, c) => t + DE_CHUONG[c].flat().length - new Set(DE_CHUONG[c].flat()).size, 0));
