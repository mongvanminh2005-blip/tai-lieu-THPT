// Ghép thêm đề từ kho câu hỏi. Đề đã có trong de.js được giữ nguyên, câu mới lấy từ những câu chưa dùng.
const fs=require('fs'),W=(process.argv[2]||__dirname)+'/';
const doc=f=>fs.readFileSync(W+f,'utf8');
const {Q,CHAPS,DE_TONG:T,DE_CHUONG:C}=new Function(['bank.js','bank2.js','bank3.js','bank4.js','de.js'].map(doc).join('\n')+';return {Q,CHAPS,DE_TONG,DE_CHUONG}')();
const SO_DE=20,SO_CHUONG=5,CH=Object.keys(CHAPS),ALL=Object.values(Q);
let s=20261224;const rnd=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const tron=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const NAC={NB:0,TH:1,VD:2},theoMuc=a=>a.sort((x,y)=>NAC[Q[x].muc]-NAC[Q[y].muc]);
const lay=(kho,de,muc)=>{const dem=b=>de.filter(i=>Q[i].bai===b).length;for(const m of muc?[muc,'TH','NB','VD']:[0]){const a=kho.filter(q=>!m||q.muc===m);if(!a.length)continue;const it=Math.min(...a.map(q=>dem(q.bai)));const q=a.find(q=>dem(q.bai)===it);kho.splice(kho.indexOf(q),1);return q.id}throw Error('hết câu')};
const kho=(ch,l,da)=>tron(ALL.filter(q=>q.ch===ch&&q.loai===l&&!da.has(q.id)));
const da=new Set(T.flat()),K={};CH.forEach(c=>K[c]={tn:kho(c,'tn',da),ds:kho(c,'ds',da),tl:kho(c,'tl',da)});
const P5=['NB','NB','TH','TH','VD'],P4=['NB','TH','TH','VD'],P4b=['NB','NB','TH','VD'];
for(let d=T.length;d<SO_DE;d++){const tn=[],ds=[],tl=[];CH.forEach((c,i)=>{const r=(i+d)%4,a=[],b=[];for(const m of r<2?P5:r===2?P4:P4b)a.push(lay(K[c].tn,a,m));tn.push(...a);ds.push(lay(K[c].ds,[]));for(let k=0;k<(r===0||r===3?2:1);k++)b.push(lay(K[c].tl,b));tl.push(...b)});T.push([...theoMuc(tron(tn)),...tron(ds),...tron(tl)])}
for(const c of CH){const x=new Set(C[c].flat()),k={tn:kho(c,'tn',x),ds:kho(c,'ds',x),tl:kho(c,'tl',x)};while(C[c].length<SO_CHUONG){const l=(t,m)=>{const a=[];m.forEach(y=>a.push(lay(k[t],a,y)));return a};
 C[c].push([...theoMuc(tron(l('tn',[...Array(6).fill('NB'),...Array(6).fill('TH'),...Array(6).fill('VD')]))),...tron(l('ds',Array(4).fill(0))),...tron(l('tl',Array(6).fill(0)))])}}
fs.writeFileSync(W+'de.js','/* Các đề cố định. Mỗi đề là danh sách mã câu: 18 câu tn, 4 câu ds, 6 câu tl. Có thể sửa tay. */\nconst DE_TONG = '+JSON.stringify(T).replace(/\],\[/g,'],\n[')+';\nconst DE_CHUONG = '+JSON.stringify(C).replace(/\],\[/g,'],\n[').replace(/\]\],"/g,']],\n"')+';\n');
