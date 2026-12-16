const $=selector=>document.querySelector(selector);
const icons={
 gallery:'M6 17V5q0-2 2-2h11q2 0 2 2v11q0 2-2 2H8q-2 0-2-2 M6 14l5-5 4 4 2-2 4 4 M16 7h.2 M3 7v12q0 2 2 2h12',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M9 9a3 3 0 1 1 4.7 2.5Q12 12.4 12 14 M12 17h.01',
 image:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2 M3 17l6-6 4 4 3-3 5 5 M15 8h.1',
 timer:'M21 14a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M10 2h4 M12 10v4l3 1 M19 7l2-2',
 mirror:'M12 2v3m0 4v6m0 4v3 M8 5L2 18h6Z M16 5l6 13h-6Z',
 camera:'M4 6h3l2-3h6l2 3h3q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V8q0-2 2-2 M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 upload:'M12 16V3m-5 5 5-5 5 5 M3 15v4q0 2 2 2h14q2 0 2-2v-4',
 expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
 shrink:'M9 4v5H4m11-5v5h5m0 6h-5v5m-6 0v-5H4',
 plus:'M5 12h14M12 5v14',lock:'M5 12q0-2 2-2h10q2 0 2 2v8H5Z M8 10V7a4 4 0 0 1 8 0v3 M12 14v2',
 left:'M15 6l-6 6 6 6',right:'M9 6l6 6-6 6',x:'M6 6l12 12M18 6 6 18',
 reset:'M3 11a9 9 0 1 1 2 7 M3 5v6h6',flip:'M3 11a9 9 0 0 1 16-5l2 3 M21 4v5h-5 M21 13a9 9 0 0 1-16 5l-2-3 M3 20v-5h5',
 off:'M12 2v10M6 5a9 9 0 1 0 12 0',
 save:'M12 3v13m-5-5 5 5 5-5 M3 16v4h18v-4',
 trash:'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7'
};
function icon(name){return '<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="'+icons[name]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));
const canvas=$('#photo'),ctx=canvas.getContext('2d'),video=$('#camera'),dialog=$('dialog'),content=$('#content'),booth=$('.booth');
let baseImage=new Image(),mode='demo',mirror=false,timer=3,stream=null,raf,run=0,facing='user',toastTime;
let active=0,overlay=frameArt(0),tab='Semua',page=0;
const built=designs.map(([title,type],id)=>({id,title,type,url:frameArt(id,true).toDataURL()}));
let mine=[],gallery=[];
const loadImage=src=>new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=src});
function notify(message){clearTimeout(toastTime);$('#toast').textContent=message;$('#toast').hidden=false;toastTime=setTimeout(()=>$('#toast').hidden=true,4300)}
function show(title,html){$('dialog h2').textContent=title;content.innerHTML=html;if(!dialog.open)dialog.showModal()}
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog&&e.target.getBoundingClientRect().left>e.clientX)dialog.close()};
const sheet=new Image(),slots=[null,null,null,null],layouts=[...document.querySelectorAll('#layout button')];
let count=4,slot=0,busy=false;
const subset=()=>slots.slice(0,count),empty=()=>subset().findIndex(x=>!x),full=()=>empty()<0;
function cover(im,x,y,width,height,flip=false,frame=-1){
 const iw=im.videoWidth||im.naturalWidth||im.width,ih=im.videoHeight||im.naturalHeight||im.height;
 if(!iw||!ih)return;
 const w=frame<0?iw:iw/2-6,h=frame<0?ih:ih/2-6;
 const ratio=Math.min(w/width,h/height),sw=width*ratio,sh=height*ratio;
 const sx=(w-sw)/2+(frame<0?0:frame%2*iw/2+3),sy=(h-sh)/2+(frame<0?0:Math.floor(frame/2)*ih/2+3);
 ctx.save();ctx.translate(x+(flip?width:0),y);if(flip)ctx.scale(-1,1);
 ctx.drawImage(im,sx,sy,sw,sh,0,0,width,height);ctx.restore()
}
function draw(){
 const grid=count===4,strip=count===2||count===3;
 const W=strip?1200:1600,H=strip?count*900:1200;
 if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
 ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);
 for(let n=0;n<count;n++){
  let x=grid?n%2*800:0,y=grid?Math.floor(n/2)*600:strip?n*900:0,w=grid?800:W,h=grid?600:strip?900:H;
  const item=slots[n];
  if(mode==='demo')cover(count===1?baseImage:sheet,x,y,w,h,mirror,count===1?-1:n);
  else if(mode==='live'&&slot===n)cover(video,x,y,w,h,mirror);
  else if(item)cover(item.im,x,y,w,h,item.flip);
  else{
   ctx.fillStyle='#e8f0fc';ctx.fillRect(x,y,w,h);ctx.fillStyle='#506896';ctx.font='bold 60px Nunito, sans-serif';ctx.textAlign='center';
   ctx.fillText('Foto '+(n+1),x+w/2,y+h/2+18)
  }
  if(strip)ctx.drawImage(overlay,x,y,w,h)
 }
 if(grid){
  ctx.fillStyle=typeof active==='number'&&active!==17?designs[active][2]:'#fff';
  ctx.fillRect(789,0,22,1200);ctx.fillRect(0,589,1600,22)
 }
 if(!strip)ctx.drawImage(overlay,0,0,W,H)
}
sheet.onload=baseImage.onload=draw;sheet.src='assets/kolase.png';baseImage.src='assets/contoh.png';
function render(){
 const list=tab==='Milikku'?mine:built.filter(f=>tab==='Semua'||f.type===tab);
 const grid=$('#grid'),pages=$('#pages');
 const total=Math.ceil(list.length/9);page=Math.max(0,Math.min(page,total-1));
 grid.replaceChildren();pages.replaceChildren();
 document.querySelectorAll('.tabs button').forEach(el=>el.setAttribute('aria-pressed',tab===el.textContent));
 for(const f of list.slice(page*9,page*9+9)){
  const tile=document.createElement('div');tile.className='tile';
  const b=document.createElement('button');b.className='frame';b.setAttribute('aria-pressed',active===f.id);
  const pic=new Image();pic.src=f.url;pic.alt='';const label=document.createElement('span');label.textContent=f.title;
  b.title=f.title;b.append(pic,label);tile.append(b);
  b.onclick=()=>{active=f.id;overlay=f.image||frameArt(f.id);draw();grid.querySelectorAll('.frame').forEach(el=>el.setAttribute('aria-pressed',el===b))};
  if(f.image){
   const remove=document.createElement('button');remove.className='remove';remove.innerHTML=icon('trash');remove.setAttribute('aria-label','Hapus '+f.title);
   remove.onclick=()=>{show('Hapus frame?', '<p>Frame ini akan dihapus dari perangkat ini. Foto yang sudah disimpan tetap ada.</p><button class="blue">Hapus frame</button>');
    $('#content button').onclick=async()=>{dialog.close();mine=mine.filter(m=>m!==f);if(active===f.id){active=0;overlay=frameArt(0);draw()}render();try{await dbAction('delete',f.id)}catch{notify('Penyimpanan browser tidak tersedia.')}}};
   tile.append(remove)
  }
  grid.append(tile)
 }
 if(!list.length)grid.innerHTML='<p class="empty">Belum ada frame pribadi.<br>Tambahkan PNG atau WebP dengan bagian tengah transparan.</p>';
 if(total>1){
  const put=(html,title,idx,dot=false)=>{const b=document.createElement('button');b.innerHTML=html;b.setAttribute('aria-label',title);if(dot){b.className='dot';b.setAttribute('aria-pressed',idx===page)}b.onclick=()=>{page=(idx+total)%total;render()};pages.append(b)};
  put(icon('left'),'Halaman sebelumnya',page-1);for(let i=0;i<total;i++)put('','Halaman '+(i+1),i,true);put(icon('right'),'Halaman berikutnya',page+1)
 }
}
document.querySelectorAll('.tabs button').forEach(el=>el.onclick=()=>{tab=el.textContent;page=0;render()});
render();
const database=new Promise((resolve,reject)=>{
 const request=indexedDB.open('ree',1);request.onupgradeneeded=()=>request.result.createObjectStore('frames',{keyPath:'id'});
 request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);
});
async function dbAction(name,arg){
 const db=await database;
 return new Promise((resolve,reject)=>{const tx=db.transaction('frames',name==='getAll'?'readonly':'readwrite'),store=tx.objectStore('frames');
 const req=name==='getAll'?store.getAll():store[name](arg);
 tx.oncomplete=()=>resolve(req.result);tx.onabort=()=>reject(tx.error)})
}
dbAction('getAll').then(async rows=>{for(const f of rows.reverse()){f.image=await loadImage(f.url);mine.push(f)}if(tab==='Milikku')render()}).catch(()=>{});
function download(url,name){const link=document.createElement('a');link.download=name;link.href=url;document.body.append(link);link.click();link.remove()}
$('#add').onclick=()=>{
 show('Tambah frame sendiri','<p>Pilih PNG atau WebP dengan area foto transparan. Gunakan ukuran 1600 × 1200 piksel (4:3) agar pas. Maksimal 10 MB.</p><button id="pick" class="blue">'+icon('upload')+'Pilih file frame</button><p><a id="template" download="template-ree.png">Unduh templat PNG</a></p>');
 $('#template').href=frameArt(13).toDataURL();$('#pick').onclick=()=>$('#frameFile').click()
};
async function read(file){const url=URL.createObjectURL(file);try{return await loadImage(url)}finally{URL.revokeObjectURL(url)}}
$('#frameFile').onchange=async e=>{
 const file=e.target.files[0];e.target.value='';if(!file)return;
 try{
  if(!['image/png','image/webp'].includes(file.type)||file.size>10485760)throw Error('Pilih file PNG atau WebP maksimal 10 MB.');
  const i=await read(file),temp=document.createElement('canvas');temp.width=1600;temp.height=1200;
  const t=temp.getContext('2d');t.drawImage(i,0,0,1600,1200);
  const pixels=t.getImageData(0,0,1600,1200).data;let open=0,solid=0;
  for(let j=3;j<pixels.length;j+=4){if(pixels[j]<160)open++;if(pixels[j]>40)solid++}
  if(open<19200||solid<200)throw Error('Pilih frame dengan hiasan yang terlihat dan area transparan untuk foto.');
  const row={title:file.name.replace(/\.[^.]+$/,'').slice(0,64)||'Frame baru',id:'f'+Date.now(),url:temp.toDataURL()};
  const item={...row,image:temp};mine.unshift(item);active=item.id;overlay=temp;tab='Milikku';page=0;draw();render();dialog.close();
  try{await dbAction('put',row);notify('Frame ditambahkan ke Milikku.')}catch{notify('Frame hanya tersedia selama halaman ini terbuka.')}
 }catch(err){dialog.close();notify(err.message||'File frame tidak dapat dibaca.')}
};

function ui(){
 const live=mode==='live',done=!live&&full(),demo=mode==='demo',has=subset().some(Boolean);
 $('#badge').hidden=!demo&&!live;$('#badge span').textContent=live?'Foto '+(slot+1)+' / '+count:'Foto contoh';
 $('#timer').hidden=done;$('#flip').hidden=$('#stop').hidden=!live;$('#upload').hidden=live;$('#reset').hidden=!has||live;
 $('#mirror').setAttribute('aria-pressed',mirror);
 $('#primary').innerHTML=done?icon('save')+(count===1?'Simpan foto':'Simpan kolase'):live?icon('camera')+(count===1?'Ambil foto':'Mulai sesi'):icon('camera')+'Aktifkan kamera';
 if(!busy)$('#number').textContent='';
 for(const key of ['primary','timer','flip','upload','reset','mirror'])$('#'+key).disabled=busy;
 layouts.forEach(b=>{b.disabled=busy;b.setAttribute('aria-pressed',Number(b.dataset.count)===count)});
 $('#preview').classList.toggle('strip',count===2||count===3);
 const p=$('#progress');p.replaceChildren();p.hidden=live||!has;
 if(!p.hidden){
  const txt=document.createElement('span');txt.textContent=done?'Ganti foto':subset().filter(Boolean).length+' dari '+count+' foto';
  p.append(txt);
  subset().forEach((s,i)=>{
   if(!s)return;
   const b=document.createElement('button');b.textContent='Foto '+(i+1);b.disabled=busy;b.setAttribute('aria-pressed',i===slot);p.append(b);
   b.onclick=()=>{show('Foto '+(i+1),'<p>Ganti foto ini atau balik gambarnya.</p><button id="retake" class="blue">'+icon('camera')+'Ambil ulang</button><button id="replace">'+icon('upload')+'Pilih foto</button> <button id="reverse">'+icon('mirror')+'Cermin</button>');
    $('#retake').onclick=()=>{dialog.close();start(i)};
    $('#replace').onclick=()=>{dialog.close();pick(i)};
    $('#reverse').onclick=()=>{dialog.close();s.flip=!s.flip;slot=i;mirror=s.flip;draw();ui()}
   }
  })
 }
}
function stop(){
 run++;busy=false;cancelAnimationFrame(raf);if(stream)stream.getTracks().forEach(t=>t.stop());stream=null;video.srcObject=null
}
function settle(){
 stop();mode=subset().some(Boolean)?'edit':'demo';slot=full()?Math.min(slot,count-1):empty();mirror=Boolean(slots[slot]?.flip);ui();draw()
}
layouts.forEach(b=>b.onclick=()=>{count=Number(b.dataset.count);settle()});
function loop(){if(mode==='live'&&stream){draw();raf=requestAnimationFrame(loop)}}
let single=false;
async function start(index=empty(),replace=index>=0&&!!slots[index]){
 if(index<0)return;
 stop();slot=index;single=replace;busy=true;ui();const ticket=run;
 try{
  if(!navigator.mediaDevices?.getUserMedia)throw Error();
  const fresh=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:facing},width:{ideal:1920},height:{ideal:1440}}});
  if(ticket!==run){fresh.getTracks().forEach(t=>t.stop());return}
  stream=fresh;video.srcObject=fresh;await video.play();if(ticket!==run)return;
  const track=stream.getVideoTracks()[0];track.onended=()=>{if(ticket===run){settle();notify('Kamera terputus.')}};
  const actual=track.getSettings().facingMode;
  if(actual&&actual!==facing)notify('Tidak ada kamera lain yang tersedia.');
  facing=actual||facing;mode='live';mirror=facing==='user';busy=false;ui();loop()
 }catch(error){
  if(ticket!==run)return;
  settle();
  show('Kamera belum bisa dibuka','<p>'+(error.name==='NotAllowedError'?'Izinkan akses kamera di pengaturan situs pada browser, lalu coba lagi.':'Pastikan kamera tersedia, tidak sedang digunakan aplikasi lain, dan situs dibuka melalui HTTPS atau localhost.')+'</p><button class="blue">'+icon('upload')+'Unggah foto</button>');
  $('#content button').onclick=()=>{dialog.close();pick(replace?index:null)}
 }
}
$('#timer').onclick=()=>{timer=({0:3,3:5,5:10,10:0})[timer];$('#timer span').textContent=timer?timer+' dtk':'Mati'};
$('#mirror').onclick=()=>{
 mirror=!mirror;if(mode==='edit')for(const item of subset())if(item)item.flip=mirror;
 $('#mirror').setAttribute('aria-pressed',mirror);draw()
};
$('#flip').onclick=()=>{facing=facing==='user'?'environment':'user';start(slot,single)};
$('#stop').onclick=settle;
$('#reset').onclick=()=>{
 show('Mulai ulang?', '<p>Semua foto di kanvas akan dikosongkan. Hasil yang sudah disimpan tetap ada di Galeri.</p><button class="blue">Kosongkan kanvas</button>');
 $('#content button').onclick=()=>{dialog.close();slots.fill(null);settle()}
};
let target=null;
function pick(index=null){target=index;$('#pictureFile').multiple=target===null&&count>1;$('#pictureFile').click()}
$('#upload').onclick=()=>pick();
$('#pictureFile').onchange=async e=>{
 const files=Array.from(e.target.files);e.target.value='';if(!files.length)return;
 let indices=subset().map((_,i)=>i);
 if(target!==null)indices=[target];else if(!full())indices=indices.filter(i=>!slots[i]);
 busy=true;ui();let used=0;
 for(const file of files){
  if(used>=indices.length)break;
  try{
   const img=await read(file);
   const shot=document.createElement('canvas');shot.width=1600;shot.height=1200;
   const ratio=Math.max(1600/img.width,1200/img.height);
   const w=img.width*ratio,h=img.height*ratio;
   shot.getContext('2d').drawImage(img,(1600-w)/2,(1200-h)/2,w,h);slot=indices[used++];slots[slot]={im:shot,flip:false}
  }catch{}
 }
 settle();
 if(!used)notify('Foto tidak terbaca. Coba JPG, PNG, atau WebP.');
 else if(used<files.length)notify(used+' foto berhasil dimasukkan sesuai slot yang tersedia.')
};
async function capture(){
 const ticket=run;busy=true;ui();
 do{
  for(let n=timer;n>0;n--){$('#number').textContent=n;await new Promise(done=>setTimeout(done,1000));if(run!==ticket)return}
  $('#number').textContent='';
  const shot=document.createElement('canvas');shot.width=video.videoWidth;shot.height=video.videoHeight;
  if(!shot.width||!shot.height){settle();notify('Kamera terputus. Coba lagi.');return}
  shot.getContext('2d').drawImage(video,0,0);slots[slot]={im:shot,flip:mirror};
  $('#preview').animate([{opacity:.35},{opacity:1}],{duration:230});
  if(single||full())break;
  slot=empty();ui();draw();
  await new Promise(done=>setTimeout(done,timer?580:1700));if(ticket!==run)return
 }while(!full());
 settle()
}
$('#primary').onclick=()=>{
 if(mode==='live')return capture();
 if(!full())return start();
 draw();const item={url:canvas.toDataURL(),name:'ree-'+Date.now()+'.png'};
 gallery.unshift(item);download(item.url,item.name);notify('Hasil ditambahkan ke Galeri dan siap diunduh.')
};
ui();draw();
function expand(){
 const large=booth.classList.toggle('large');document.body.style.overflow=large?'hidden':'';
 $('#expand').innerHTML=icon(large?'shrink':'expand');$('#expand').setAttribute('aria-label',large?'Kecilkan pratinjau':'Perbesar pratinjau')
}
$('#expand').onclick=expand;window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dialog.open&&booth.classList.contains('large'))expand()});
window.addEventListener('pagehide',()=>{if(stream||busy)settle()});
$('#help').onclick=()=>show('Cara pakai','<ul><li>Pilih 1, 2, 3, atau 4 foto dan tentukan frame. Unggah satu atau beberapa foto sekaligus, atau aktifkan kamera. Foto akan dipotong otomatis dari tengah agar pas di frame.</li><li>Tekan timer untuk memilih 3, 5, 10 detik atau tanpa jeda. Mulai sesi akan memotret otomatis sampai kolase lengkap. Pilih nomor foto di bawah pratinjau untuk mengganti satu pose.</li><li>Kamu bisa mengganti frame sebelum menekan tombol Simpan untuk mengunduh PNG.</li><li>Gunakan Tambah frame sendiri untuk menyimpan frame transparan di browser ini.</li></ul>');
$('#gallery').onclick=()=>{
 show('Galeri',gallery.length?'<p>Foto sesi ini tersedia sampai halaman dimuat ulang.</p>':'<p>Galeri masih kosong. Tekan tombol Simpan setelah memotret atau mengunggah foto.</p>');
 gallery.forEach(item=>{const im=new Image();im.src=item.url;im.alt='Foto dengan frame';const b=document.createElement('button');b.innerHTML=icon('save')+'Unduh PNG';b.style.margin='10px 0 24px';b.onclick=()=>download(item.url,item.name);content.append(im,b)})
};
