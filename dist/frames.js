const designs = [
 ['Star Pop','Lucu','#5487ff'],['Love Letter','Lucu','#ffb9cd'],['Film Roll','Klasik','#252427'],
 ['Daisy','Lucu','#ffdb65'],['Lavender','Lucu','#c4affa'],['Retro Grid','Klasik','#fffdf4'],
 ['Ceri','Lucu','#ffeddb'],['Blue Sky','Lucu','#84cdfc'],['Matcha','Klasik','#baddb2'],
 ['Polaroid','Klasik','#fffdf8'],['Disco','Lucu','#2b2157'],['Mocha','Klasik','#ac8167'],
 ['Party','Lucu','#ff9394'],['Sunset','Klasik','#ffcc91'],['Minty','Lucu','#85dfd2'],
 ['Noir','Klasik','#141922'],['Denim','Klasik','#486aa2'],['Tanpa frame','Klasik','transparent']
];
function frameArt(id,small=false){
 const out=document.createElement('canvas');
 out.width=small?320:1600;out.height=out.width*.75;
 const c=out.getContext('2d'),s=out.width/800;
 c.scale(s,s);c.lineJoin=c.lineCap='round';
 const white='#fff',blue='#2756cc',yellow='#ffdb4d',pink='#fe4b77',ink='#252735',base=designs[id][2];
 const paint=(color,line,width=4,p)=>{if(color){c.fillStyle=color;p?c.fill(p):c.fill()}if(line){c.lineWidth=width;c.strokeStyle=line;p?c.stroke(p):c.stroke()}};
 const path=(d,fill,line,width)=>paint(fill,line,width,new Path2D(d));
 const rect=(x,y,w,h,r,...args)=>{c.beginPath();c.roundRect(x,y,w,h,r);paint(...args)};
 const circle=(x,y,r,...args)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);paint(...args)};
 const at=(x,y,z,a,draw)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(z,z);draw();c.restore()};
 const star=(x,y,z,a=0,color=yellow,line=white)=>at(x,y,z,a,()=>path('M0 -46 Q5 -47 14 -16 L45 -11 Q50 -9 27 10 L32 41 Q31 45 1 29 L-28 44 Q-33 45 -26 11 L-48 -10 Q-51 -15 -15 -16 Z',color,line,6));
 const glint=(x,y,z,color=white)=>at(x,y,z,0,()=>path('M0 -32 Q3 -3 24 0 Q3 3 0 32 Q-3 3 -24 0 Q-3 -3 0 -32',color,color,3));
 const heart=(x,y,z,a=0,color=pink,line=white)=>at(x,y,z,a,()=>path('M0 38 C-80 -12 -30 -58 0 -21 C30 -58 80 -12 0 38Z',color,line,6));
 const flower=(x,y,z,color=white)=>at(x,y,z,.2,()=>{for(let i=0;i<6;i++){c.rotate(Math.PI/3);circle(0,28,18,color)}circle(0,0,17,'#ffaf27')});
 const cherry=(x,y,z)=>at(x,y,z,-.1,()=>{path('M-26 15 Q0 -10 1 -44Q20 -28 24 19',null,'#398054',6);path('M0 -43Q-15 -63 -42 -43Q-27 -25 0 -43','#64ad66');for(let dx of [-25,24]){circle(dx,18,24,'#eb3147',white,3);circle(dx-7,10,5,white)}});
 const cloud=(x,y,z)=>at(x,y,z,0,()=>path('M-75 26C-112 22 -103 -22 -64 -16C-55 -68 15 -77 31 -23C84 -50 112 21 72 26Z',white));
 const check=(size,a,b)=>{for(let y=0;y<600;y+=size)for(let x=0;x<800;x+=size){c.fillStyle=((x+y)/size)%2?a:b;c.fillRect(x,y,size,size)}};
 const scale=small?1.5:1;
 let pad=small?54:26,round=small?23:20,bot=pad;
 rect(0,0,800,600,0,base);
 if(id===5)check(small?50:25,'#faf6ee','#232128');
 if(id===6||id===8)check(small?50:25,base,id===6?'#ffccd0':'#e4f0d8');
 if(id===13){const grad=c.createLinearGradient(0,0,0,600);['#ff858d','#ffb285','#ffdc83'].forEach((color,i)=>grad.addColorStop(.5*i,color));rect(0,0,800,600,0,grad)}
 if([2,5,9,11,15,16].includes(id))round=3;
 if(id===2)pad=small?67:45;
 if(id===9)bot=small?126:94;
 if(id===15)pad=bot=small?45:18;
 if([0,1,4,7,10,12,14].includes(id)){
  for(let i=0;i<56;i++){
   const x=(i*197)%800,y=(i*109)%600;
   circle(x,y,3+(i%3)*2,'#ffffff88')
  }
 }
 if(id===2)bot=pad;
 c.globalCompositeOperation='destination-out';rect(pad,pad,800-2*pad,600-pad-bot,round,white);c.globalCompositeOperation='source-over';
 if(id===0){
  path('M-5 132Q58 159 88 94Q101 52 67 79Q35 119 111 110Q132 108 173 64',null,white,5);
  path('M807 395C731 375 708 493 757 468C792 451 711 414 678 504',null,white,5);
  star(45,63,1.03*scale,-.35);star(739,477,1.16*scale,.24);star(151,532,.52*scale,.31);
  glint(196,55,.84*scale);glint(88,181,.55*scale);glint(650,72,.65*scale);glint(683,425,.72*scale);glint(125,486,.8*scale);
  path('M678 99l-7 -22M696 97l7 -28M713 102l17 -15M84 464l-20 -20M68 482l-31 -4',null,white,7);
  at(65,539,1.09*scale,-.26,()=>{circle(0,0,44,yellow,white,6);circle(-14,-9,5,ink);circle(14,-9,5,ink);path('M-21 6Q-4 35 21 6',null,ink,5)});
  at(small?385:411,small?533:555,small?1.55:1.14,-.055,()=>{
   const word='M-61 -24 C-56 -49 -100 -24 -93 -12 C-86 -1 -56 -8 -69 9 C-81 25 -111 21 -100 6 M-54 -8L-60 17Q-35 -27 -44 14 Q-20 -28 -30 10 Q-32 22 -17 9 M-12 -8 Q-27 32 0 7 M-8 -21l2 -3 M-1 0 Q29 -34 13 -36 Q1 -32 -3 4Q-8 31 18 5 M16 4 Q41 -2 33 -10Q23 -15 16 1 Q8 32 48 8 M68 -34L54 1 M50 14l-1 3';
   path(word,null,blue,16);path(word,null,white,9);
   path('M-76 30 Q-10 20 53 29',null,white,4)
  });
 }
 if(id===1){for(let i=0;i<9;i++)for(let y of [pad/2,600-pad/2])heart(40+i*90,y,small?.43:.21,0,'#ff7095',null);heart(62,65,1.23*scale,-.3);heart(125,114,.58*scale,.24);heart(730,535,1.46*scale,.31);heart(646,545,.66*scale,-.26);glint(712,445,.8)}
 if(id===2){for(let x=15;x<799;x+=55)for(let y of [pad/2,600-pad/2])rect(x,y-10,29,20,4,'#f3eee3');for(let y=86;y<590;y+=200)path('M12 '+y+'h19l-9 16Z','#ffc968')}
 if(id===3||id===14){for(const [x,y,z] of [[45,50,1],[121,50,.62],[58,125,.54],[743,540,1.24],[657,552,.65],[733,452,.62],[53,550,.72],[738,60,.78]])flower(x,y,z*scale,id===14?'#ff95ca':white)}
 if(id===4||id===10){at(687,91,scale,.3,()=>path('M17 -69 C-89 -55 -66 82 26 60Q54 54 64 28Q-27 44 17 -69',yellow,white,5));[[63,78,1],[157,43,.46],[55,497,.55],[128,542,1],[725,522,.72]].forEach(([x,y,z])=>star(x,y,z*scale,.32,id===4?white:'#ff8dee'));for(let i=0;i<8;i++)glint(i*102+50,i%2?76:523,.47*scale,i%3?white:yellow)}
 if(id===6){cherry(74,78,1.23*scale);cherry(718,520,1.38*scale);heart(59,539,.64*scale,-.2);heart(745,66,.69*scale,.25)}
 if(id===7){circle(692,79,54*scale,yellow);cloud(68,86,scale);cloud(746,132,.9*scale);cloud(653,563,1.2*scale);cloud(772,535,.77*scale);cloud(82,557,1.1*scale);glint(166,515,scale)}
 if(id===8||id===16){c.setLineDash([11,9]);rect(12,12,776,576,10,null,id===8?'#67925b':white,3)}
 if(id===9){at(400,547,scale,-.04,()=>{heart(0,0,.65,-.05,null,ink);path('M-118 0h72 M46 0h72',null,ink,3)});rect(0,0,800,600,0,null,'#dedede',6)}
 if(id===11){for(let d of [7,18])rect(d,d,800-2*d,600-2*d,0,null,'#ffe0ac',3);for(let x of [33,767])for(let y of [33,567])glint(x,y,scale,'#ffdf9e')}
 if(id===12){for(let i=0;i<76;i++){let x=(i*317)%800;at(x,i%2?i*37%90:590-i*61%85,scale,i,()=>rect(-5,-10,10,20,3,[yellow,blue,white,'#67dfce'][i%4]))}}
 if(id===13){for(let d of [10,18])rect(d,d,800-2*d,600-2*d,12,null,white,3)}
 if(id===15){rect(9,9,782,582,0,null,'#f1f1f1',2)}
 if(id===17&&small){circle(400,300,122,null,'#98a5bb',19);path('M313 213L487 387',null,'#98a5bb',19)}
 return out
}
