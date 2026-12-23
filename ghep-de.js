// Ghép các đề cố định trong de.js từ kho câu hỏi. Chạy: node ghep-de.js
const fs=require('fs');const W=__dirname+'/';
const src=['bank.js','bank2.js','bank3.js'].map(f=>fs.readFileSync(W+f,'utf8')).join('\n');
const {Q,CHAPS}=new Function(src+';return {Q,CHAPS}')();
const CH=Object.keys(CHAPS),ALL=Object.values(Q);
let s=20261223;const rnd=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const tron=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const NAC={NB:0,TH:1,VD:2},theoMuc=ids=>ids.sort((a,b)=>NAC[Q[a].muc]-NAC[Q[b].muc]);
// lấy 1 câu, ưu tiên bài chưa có trong đề
const lay=(kho,de,muc)=>{const da=new Set(de.map(id=>Q[id].bai));const cho=muc?[muc,'TH','NB','VD']:[null];
  for(const m of cho)for(const moi of [true,false]){const i=kho.findIndex(q=>(!m||q.muc===m)&&(!moi||!da.has(q.bai)));if(i>=0)return kho.splice(i,1)[0].id}throw Error('hết câu')};
const khoCua=(ch,l)=>tron(ALL.filter(q=>q.ch===ch&&q.loai===l));
// đề tổng hợp
const K={};CH.forEach(c=>K[c]={tn:khoCua(c,'tn'),ds:khoCua(c,'ds'),tl:khoCua(c,'tl')});
const TONG=[];const P5=['NB','NB','TH','TH','VD'],P4=['NB','TH','TH','VD'],P4b=['NB','NB','TH','VD'];
for(let d=0;d<10;d++){const tn=[],ds=[],tl=[];CH.forEach((c,i)=>{const nam=(i+d)%4<2;const mau=nam?P5:(i+d)%4==2?P4:P4b;const a=[];mau.forEach(m=>a.push(lay(K[c].tn,a,m)));tn.push(...a);ds.push(lay(K[c].ds,[]));const b=[];for(let k=0;k<((i+d)%4==0||(i+d)%4==3?2:1);k++)b.push(lay(K[c].tl,b));tl.push(...b)});TONG.push([...theoMuc(tron(tn)),...tron(ds),...tron(tl)])}
// đề chương: chia vòng tròn theo mức và bài
const CHUONG={};for(const c of CH){const de=[[],[],[]];for(const[l,n]of[['tn',18],['ds',4],['tl',6]]){const xep=l==='tn'?['NB','TH','VD'].flatMap(m=>khoCua(c,l).filter(q=>q.muc===m).sort((a,b)=>a.bai-b.bai)):khoCua(c,l).sort((a,b)=>a.bai-b.bai);
  const bo=xep.length-3*n;const giu=new Set(xep.map((_,i)=>i));for(let k=0;k<bo;k++)giu.delete(Math.floor((k+.5)*xep.length/bo));const con=xep.filter((_,i)=>giu.has(i));con.forEach((q,i)=>de[(i+Math.floor(i/3))%3].push(q.id))}
  CHUONG[c]=de.map(x=>[...theoMuc(tron(x.filter(i=>Q[i].loai==='tn'))),...tron(x.filter(i=>Q[i].loai==='ds')),...tron(x.filter(i=>Q[i].loai==='tl'))])}
fs.writeFileSync(W+'de.js','/* Các đề cố định. Mỗi đề là danh sách mã câu: 18 câu tn, 4 câu ds, 6 câu tl. Có thể sửa tay. */\nconst DE_TONG = '+JSON.stringify(TONG).replace(/\],\[/g,'],\n[')+';\nconst DE_CHUONG = '+JSON.stringify(CHUONG).replace(/\],\[/g,'],\n[').replace(/\]\],"/g,']],\n"')+';\n');
const dem=a=>['tn','ds','tl'].map(l=>a.filter(i=>Q[i].loai===l).length).join('/')+' '+['NB','TH','VD'].map(m=>a.filter(i=>Q[i].muc===m).length).join('-')+' bài:'+new Set(a.map(i=>Q[i].bai)).size+' trùng:'+(a.length-new Set(a).size);
TONG.forEach((a,i)=>console.log('Đề',i+1,dem(a),CH.map(c=>a.filter(x=>Q[x].ch===c).length).join(',')));for(const c of CH)CHUONG[c].forEach((a,i)=>console.log(c,i+1,dem(a)));
const all=TONG.flat();console.log('trùng giữa 10 đề:',all.length-new Set(all).size);
