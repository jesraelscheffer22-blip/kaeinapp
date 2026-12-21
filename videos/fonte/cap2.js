// Chapter 2 – "A Zona Baixa"
const LIA={skin:'#8d5a3b',hair:'#1f1a1a',hs:'bun',shirt:'#f2c84b',pants:'#3a4a6b',iris:'#6b4a2a',tie:'#3cb371'};
const ROAD=[[640,-1450],[1000,-820],[60,-330],[1150,120],[-150,560],[540,1000]];
function roadAt(f){const L=[];let tot=0;for(let i=0;i<ROAD.length-1;i++){const d=Math.hypot(ROAD[i+1][0]-ROAD[i][0],ROAD[i+1][1]-ROAD[i][1]);L.push(d);tot+=d;}
  let r=clamp(f)*tot;for(let i=0;i<L.length;i++){if(r<=L[i]||i===L.length-1){const k=clamp(r/L[i]);return[lerp(ROAD[i][0],ROAD[i+1][0],k),lerp(ROAD[i][1],ROAD[i+1][1],k),Math.sign(ROAD[i+1][0]-ROAD[i][0])];}r-=L[i];}}
function night(c,a=.55){c.fillStyle=`rgba(8,12,38,${a})`;c.fillRect(-2000,-3000,5000,6000);}
function box(c,x,y,s=1){rr(c,x-70*s,y-55*s,140*s,110*s,6);fs(c,'#c99a62',6);c.fillStyle='#e6c48a';c.fillRect(x-14*s,y-55*s,28*s,110*s);c.lineWidth=4;c.strokeStyle=OL;c.strokeRect(x-14*s,y-55*s,28*s,110*s);}
function bubble(c,x,y,w,h,tx,size=46,col='#fff',tcol=OL,tail=-1){rr(c,x-w/2,y-h/2,w,h,36);fs(c,col);c.beginPath();c.moveTo(x+tail*60,y+h/2-4);c.lineTo(x+tail*90,y+h/2+50);c.lineTo(x+tail*10,y+h/2-4);fs(c,col,0);
  c.lineWidth=7;c.strokeStyle=OL;c.beginPath();c.moveTo(x+tail*60,y+h/2);c.lineTo(x+tail*90,y+h/2+50);c.lineTo(x+tail*10,y+h/2);c.stroke();txt(c,tx,x,y+2,size,tcol,OL,0);}
function gateBars(c,close){for(const s of[-1,1]){c.save();c.beginPath();c.rect(290,560,500,800);c.clip();
  const gx=s<0?lerp(40,290,close):lerp(790,540,close);c.lineWidth=10;c.strokeStyle='#6b7280';
  for(let i=0;i<5;i++){c.beginPath();c.moveTo(gx+25+i*50,560);c.lineTo(gx+25+i*50,1350);c.stroke();}c.restore();}}
function scanner(c,col){rr(c,830,1000,60,340,10);fs(c,'#6b7280');c.shadowColor=col;c.shadowBlur=50;circ(c,860,960,60,col,8);c.shadowBlur=0;}
function emptyPill(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);c.setLineDash([16,12]);c.lineWidth=7;c.strokeStyle='#e8eef8';c.shadowColor='#9fd8ff';c.shadowBlur=24;
  rr(c,-70,-44,140,88,44);c.stroke();c.setLineDash([]);c.shadowBlur=0;
  const g=rnd(Math.floor(t*14))>.88;txt(c,g?String(Math.floor(rnd(t*7)*999)):'?',g?6:0,2,60,g?'#9fd8ff':'#e8eef8',OL,8);c.restore();}
function screenFace(c,x,y,w,h,i,num,col,t){rr(c,x,y,w,h,10);c.shadowColor='#4fc3ff';c.shadowBlur=30;fs(c,'#0e2a44',6,'#05070f');c.shadowBlur=0;
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
  const sk=['#f2c29b','#c98b5e','#8d5a3b','#e8b48c'][i%4],hr=['#3a2418','#1f1a1a','#c9892e','#7a4a2a'][(i*3)%4];
  circ(c,x+w/2,y+h*.62,h*.3,sk,4);c.beginPath();c.arc(x+w/2,y+h*.62,h*.31,Math.PI*1.05,Math.PI*1.95);c.lineTo(x+w/2,y+h*.45);c.closePath();fs(c,hr,4);
  circ(c,x+w/2-h*.1,y+h*.64,h*.05,'#fff',3);circ(c,x+w/2+h*.1,y+h*.64,h*.05,'#fff',3);
  c.fillStyle='rgba(120,200,255,.08)';for(let k=0;k<h;k+=8)c.fillRect(x,y+k,w,3);c.restore();
  rr(c,x+w/2-38,y+8,76,40,20);fs(c,col,4);txt(c,String(num),x+w/2,y+29,30,'#fff',OL,0);}
function screenRoom(c,t,drop=0){c.fillStyle='#070a14';c.fillRect(-1500,-1500,4500,5000);
  const g=c.createRadialGradient(540,800,100,540,800,1100);g.addColorStop(0,'rgba(60,140,220,.35)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(-1500,-1500,4500,5000);
  let i=0;for(let r=0;r<6;r++)for(let k=0;k<5;k++){const x=-60+k*240,y=120+r*210;let n=Math.floor(200+rnd(i+50)*900);
    let col='#3cb371';if(drop>0&&rnd(i+90)>.45){const d=clamp(drop-rnd(i+70)*.6);n=Math.max(1,Math.floor(n*(1-d*.95)));col=d>.2?'#e5384f':col;}
    screenFace(c,x,y,200,170,i,n,col,t);i++;}
  c.fillStyle='#0b0f1c';c.fillRect(-1500,1440,4500,2000);c.globalAlpha=.25;c.fillStyle='#4fc3ff';c.fillRect(-1500,1440,4500,30);c.globalAlpha=1;}
function hookIcons(c,lt){c.fillStyle='#0f0a18';c.fillRect(-1000,-1000,3000,4000);
  const rg=c.createRadialGradient(540,900,50,540,900,1000);rg.addColorStop(0,`rgba(200,30,60,${.35+.15*Math.sin(lt*6)})`);rg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=rg;c.fillRect(-1000,-1000,3000,4000);
  c.fillStyle='rgba(255,70,90,.22)';c.beginPath();c.ellipse(540,1790,320,46,0,0,7);c.fill();
  person(c,{...CAIO,x:540,y:1780,s:1.3,expr:lt<1.6?'sad':'scared',lookY:-1,num:7,numCol:'#e5384f',sweat:lt>2});
  const ic=[['🏠','CASA',220,640],['🎒','ESCOLA',540,470],['👫','AMIGOS',860,640]];
  ic.forEach(([e,l,x,y],i)=>{const p=eback(prog(lt,.15+i*.15,.5+i*.15));if(p<=0)return;const br=lt>1.6+i*.4;const sh=br?Math.sin(lt*80)*8*(1-prog(lt,1.6+i*.4,2.0+i*.4)):0;
    c.save();c.translate(x+sh,y);c.scale(p,p);if(br)c.filter='grayscale(1) brightness(.6)';circ(c,0,0,125,'#fff',10);c.font='130px serif';c.textAlign='center';c.textBaseline='middle';c.fillText(e,0,8);c.filter='none';
    txt(c,l,0,180,52,br?'#888':'#fff',OL,12);
    if(br){c.lineWidth=22;c.strokeStyle='#e5384f';c.lineCap='round';const q=eo(prog(lt,1.6+i*.4,1.8+i*.4));c.beginPath();c.moveTo(-90,-90);c.lineTo(-90+180*q,-90+180*q);c.moveTo(90,-90);c.lineTo(90-180*q,-90+180*q);c.stroke();}
    c.restore();});}

SC.length=0;SC.push(
 {a:0,b:3.1,cam:lt=>({x:540,y:960,z:kf(lt,[[0,1.15],[3.1,1.0]])}),draw:(c,lt)=>hookIcons(c,lt)},
 // moving out
 {a:3.1,b:6.1,whip:1,cam:lt=>({x:kf(lt,[[0,720],[3,420]]),y:1150,z:1.2}),
  draw:(c,lt,T)=>{street(c,{t:T});
    rr(c,470,1040,180,300,[90,90,0,0]);fs(c,'#7b4f3a',7);
    c.lineWidth=18;c.strokeStyle='#e5384f';c.beginPath();c.moveTo(470,1080);c.lineTo(650,1330);c.moveTo(650,1080);c.lineTo(470,1330);c.stroke();
    const sp=eback(prog(lt,1.4,1.7));if(sp>0){c.save();c.translate(560,980);c.scale(sp,sp);c.rotate(-.05);rr(c,-170,-50,340,100,10);fs(c,'#e5384f',7);txt(c,'MUDANÇA',0,-14,40,'#fff',OL,0);txt(c,'OBRIGATÓRIA',0,26,32,'#fff',OL,0);c.restore();}
    box(c,250,1600,1);box(c,250,1490,.85);box(c,370,1610,.9);
    const mx=lerp(760,330,lt/3);person(c,{...MOM,x:mx,y:1680,s:1.0,expr:'sad',walk:T*8,armL:1.1,armR:1.1,lookY:.6});box(c,mx,1680-215,1);
    const cx=lerp(980,560,lt/3);person(c,{...CAIO,x:cx,y:1700,s:.85,expr:'sad',walk:T*8+1,armL:1.1,armR:1.1,num:7,numCol:'#e5384f',lookY:.6});box(c,cx,1700-180,.8);}},
 // school rejects
 {a:6.1,b:8.1,whip:1,cam:lt=>({x:560,y:kf(lt,[[0,1050],[2,1150]]),z:kf(lt,[[0,1.05],[2,1.35]])}),
  draw:(c,lt,T)=>{schoolBg(c,T);gateBars(c,eo(prog(lt,.8,1.0)));scanner(c,lt>.5?'#ff3b55':'#9aa3b0');if(lt>.5)txt(c,'✕',860,962,70,'#fff',OL,0);
    person(c,{...CAIO,x:lerp(560,620,prog(lt,.9,1.4)),y:1700,s:1.05,back:true,num:7,numCol:'#e5384f',walk:lt<.5?T*8:null});}},
 // friends turn away
 {a:8.1,b:10.0,whip:-1,cam:lt=>({x:kf(lt,[[0,460],[1.9,560]]),y:1200,z:1.15}),
  draw:(c,lt,T)=>{street(c,{t:T+4});const turn=lt>.5;
    const K=[[230,'#5aa0e0','short','#1f1a1a','#8d5a3b'],[450,'#6bbf59','spiky','#c9892e','#f2c29b'],[660,'#e07aa8','long','#7a4a2a','#c98b5e']];
    K.forEach(([x,sh,hs,hr,sk],i)=>person(c,{x,y:1600,s:.9,shirt:sh,hs,hair:hr,skin:sk,back:turn,expr:'neutral',look:.8,num:[540,610,480][i],numCol:'#3cb371'}));
    if(lt>.9)bubble(c,600,960,230,90,'Nem olha...',38,'#fff',OL,-1);
    person(c,{...CAIO,x:930,y:1900,s:1.25,expr:'sad',look:-1,num:7,numCol:'#e5384f'});}},
 // title
 {a:10.0,b:12.1,cam:lt=>({x:540,y:900,z:kf(lt,[[0,1.05],[2.1,1.0]])}),
  draw:(c,lt,T)=>{burst(c,'#1a1430','#221a3d',T);hillWorld;},
  post:(c,lt)=>{const p=prog(lt,.1,.4);const sc=lerp(3,1,eo(p));c.save();c.translate(540,880);c.scale(sc,sc);c.globalAlpha=p;
    txt(c,'CAPÍTULO 2',0,-120,74,'#ffd23f',OL,12);txt(c,'A ZONA',0,10,150,'#fff',OL,22);txt(c,'BAIXA',0,160,150,'#e5384f',OL,22);c.restore();c.globalAlpha=1;}},
 // going down the hill
 {a:12.1,b:15.6,whip:1,cam:lt=>{const [x,y]=roadAt(eio(lt/3.5)*.92+.04);return{x:lerp(540,x,.7),y:y-200,z:1.3};},
  draw:(c,lt,T)=>{hillWorld(c,T);c.fillStyle='rgba(255,140,80,.12)';c.fillRect(-2000,-3000,5000,6000);
    const f=eio(lt/3.5)*.92+.04;const [x,y,d]=roadAt(f);const [x2,y2,d2]=roadAt(f-.015);
    person(c,{...MOM,x:x2,y:y2,s:.6,expr:'sad',walk:T*9,armL:1.1,armR:1.1,lookY:.6});box(c,x2,y2-130,.6);
    person(c,{...CAIO,x:x,y:y,s:.5,expr:'sad',walk:T*9+1,num:7,numCol:'#e5384f',lookY:.6});}},
 // night home
 {a:15.6,b:21.3,cam:lt=>({x:kf(lt,[[0,560],[3,560],[3.6,440]]),y:kf(lt,[[0,1150],[3,1150],[3.6,1150]]),z:kf(lt,[[0,1.0],[3,1.08],[3.6,1.9],[5.7,2.05]],eio)}),
  draw:(c,lt,T)=>{room(c,{wall:'#2a3352',wain:'#222a45'});
    rr(c,140,300,300,360,10);fs(c,'#0f1733',10,'#1a1420');circ(c,330,410,40,'#eef0ff',0);c.lineWidth=10;c.strokeStyle='#3a2a2a';c.beginPath();c.moveTo(290,300);c.lineTo(290,660);c.moveTo(140,480);c.lineTo(440,480);c.stroke();
    for(let q=0;q<4;q++)box(c,800+((q%2)*90),1560-Math.floor(q/2)*110,.8);
    const lg=c.createRadialGradient(440,1150,20,440,1250,600);lg.addColorStop(0,'rgba(255,200,120,.45)');lg.addColorStop(1,'rgba(255,200,120,0)');c.fillStyle=lg;c.fillRect(-500,500,2000,1500);
    person(c,{...MOM,x:440,y:1720,s:1.1,expr:'sad',lookY:1,blink:Math.floor(lt*1.3)%3===0&&lt%1<.15,armL:.4,armR:.4});
    if(lt>3.2){const p=(lt*.9)%1;c.beginPath();const tx=440-42*1.1,ty=1720-410*1.1+30+p*110;c.moveTo(tx,ty-16);c.quadraticCurveTo(tx+12,ty+6,tx,ty+10);c.quadraticCurveTo(tx-12,ty+6,tx,ty-16);fs(c,'#9fd8ff',4);}
    rr(c,180,1440,520,40,8);fs(c,'#6b4a3a',7);rr(c,210,1480,30,200,4);fs(c,'#5a3a2a',5);rr(c,640,1480,30,200,4);fs(c,'#5a3a2a',5);
    rr(c,560,1350,40,90,6);fs(c,'#e9d8b8',5);c.beginPath();c.moveTo(520,1350);c.lineTo(640,1350);c.lineTo(610,1290);c.lineTo(550,1290);c.closePath();fs(c,'#f2c84b',5);
    rr(c,920,900,200,800,0);fs(c,'#0b0e1c',7);c.save();c.beginPath();c.rect(920,900,200,800);c.clip();person(c,{...CAIO,x:1040,y:1760,s:1.0,expr:'sad',look:-1});c.restore();}},
 // crowd stares
 {a:21.3,b:26.2,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1320],[2.8,1320],[4.9,1060]]),z:kf(lt,[[0,1.0],[2.8,1.15],[4.9,2.2]],eio),r:Math.sin(lt*.8)*.04}),
  draw:(c,lt,T)=>{hillWorld(c,T);c.fillStyle='rgba(10,12,20,.3)';c.fillRect(-1500,800,4000,2000);
    const P=[[180,1720,.7,'short','#1f1a1a','#8d5a3b','#6f7b8a'],[880,1720,.7,'long','#3a2a22','#e8b48c','#8a7a8a'],[110,1830,.85,'spiky','#4a2f22','#c98b5e','#7a6b5a'],[340,1800,.8,'bun','#2a1a14','#f2c29b','#6a7a6a'],[740,1800,.8,'short','#c9892e','#f2c29b','#7a6a8a'],[970,1840,.85,'bald','#ccc','#e8b48c','#5a6a7a']];
    P.forEach(([x,y,s,hs,hr,sk,sh],i)=>{const ok=lt>.3+i*.12;person(c,{x,y,s,hs,hair:hr,skin:sk,shirt:sh,pants:'#4a4e5a',glasses:hs==='bald',grey:.5,expr:'neutral',look:ok?clamp((540-x)/300,-1,1):0,lookY:ok?-.9:.3,num:Math.floor(20+rnd(i+5)*70),numCol:'#e5384f'});});
    person(c,{...CAIO,x:540,y:1900,s:.95,back:true,num:7,numCol:'#e5384f',numPop:1+.08*Math.sin(lt*8)});}},
 // Lia looks at him
 {a:26.2,b:28.8,cam:lt=>({x:540,y:kf(lt,[[0,1200],[2.6,1180]]),z:kf(lt,[[0,1.0],[2.6,1.7]],eio)}),
  fx:lt=>({}),
  draw:(c,lt,T)=>{hillWorld(c,T);c.fillStyle='rgba(10,12,20,.45)';c.fillRect(-1500,800,4000,2000);
    for(let i=0;i<6;i++)person(c,{x:[80,260,820,1000,180,900][i],y:[1760,1780,1780,1760,1660,1660][i],s:.75,hs:['short','bun','spiky','long','short','bald'][i],shirt:'#6f6f7a',grey:.9,lookY:-.9,look:.3});
    const lp=eo(prog(lt,0,.8));person(c,{...LIA,x:540,y:lerp(1760,1830,lp),s:lerp(.8,1.05,lp),expr:'neutral',look:0,lookY:0});
    c.fillStyle='rgba(255,230,160,.12)';c.beginPath();c.ellipse(540,1450,300,500,0,0,7);c.fill();}},
 // Lia name card
 {a:28.8,b:30.9,cam:lt=>({x:540,y:1000,z:kf(lt,[[0,1.25],[2.1,1.1]],eo)}),
  draw:(c,lt,T)=>{burst(c,'#2fa3a0','#3bb5b2',T,540,1000);person(c,{...LIA,x:540,y:1700,s:1.35,expr:'smirk',armL:lerp(.2,2.5,eback(prog(lt,.1,.5)))+Math.sin(lt*9)*.12});},
  post:(c,lt)=>{const p=eo(prog(lt,.25,.6));c.save();c.translate(lerp(1500,540,p),470);c.rotate(.05);c.shadowColor='rgba(0,0,0,.4)';c.shadowBlur=30;rr(c,-240,-110,480,220,16);fs(c,'#fffaf0',8);c.shadowBlur=0;
    txt(c,'Lia',0,6,170,OL,OL,0,'Caveat',700);c.restore();}},
 // no number
 {a:30.9,b:34.8,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1250],[2.5,1150],[2.9,1000]],eio),z:kf(lt,[[0,1.0],[2.5,1.2],[2.9,2.3],[3.9,2.45]],eio)}),
  draw:(c,lt,T)=>{hillWorld(c,T);c.fillStyle='rgba(10,12,20,.3)';c.fillRect(-1500,800,4000,2000);
    person(c,{...LIA,x:540,y:1820,s:1.2,expr:'neutral',lookY:-.2});emptyPill(c,540,1820-580*1.2,1.2,T);}},
 // "he erased mine too"
 {a:34.8,b:37.8,whip:-1,cam:lt=>({x:540,y:1250,z:kf(lt,[[0,1.15],[3,1.3]])}),
  draw:(c,lt,T)=>{hillWorld(c,T);c.fillStyle='rgba(10,12,20,.3)';c.fillRect(-1500,800,4000,2000);
    person(c,{...LIA,x:350,y:1820,s:1.0,expr:'sad',look:1});emptyPill(c,350,1820-580,1,T);
    person(c,{...CAIO,x:740,y:1820,s:.95,expr:lt>.9?'shock':'neutral',look:-1,num:7,numCol:'#e5384f'});
    const bp=eback(prog(lt,.3,.6));if(bp>0){c.save();c.translate(420,900);c.scale(bp,bp);bubble(c,0,0,470,150,'',40,'#fff',OL,-1);txt(c,'apagou o meu.',0,30,40,'#e5384f',OL,0);txt(c,'Ele também',0,-22,40,OL,OL,0);c.restore();}}},
 // evidence wall
 {a:37.8,b:41.2,whip:1,cam:lt=>({x:kf(lt,[[0,300],[3.4,760]]),y:kf(lt,[[0,820],[3.4,900]]),z:1.3}),
  draw:(c,lt,T)=>{c.fillStyle='#231d30';c.fillRect(-1000,-1000,3200,4000);
    rr(c,40,260,1000,980,10);fs(c,'#b8865b',12,'#4a2f22');c.fillStyle='rgba(0,0,0,.12)';for(let q=0;q<90;q++)c.fillRect(60+rnd(q)*960,280+rnd(q+3)*940,8,8);
    const notes=[[170,430,-.06,'1'],[540,380,.04,'2'],[900,450,-.03,'3']];
    notes.forEach(([x,y,r,n],i)=>{const p=eback(prog(lt,2.2+i*.35,2.5+i*.35));c.save();c.translate(x,y);c.rotate(r);c.scale(p>0?p:1,p>0?p:1);
      rr(c,-120,-140,240,280,4);fs(c,'#fffaf0',6);hood(c,0,110,.35,1,0,0);txt(c,n,90,-110,50,'#e5384f',OL,6);circ(c,0,-130,12,'#e5384f',4);c.restore();});
    for(let q=0;q<5;q++){rr(c,120+q*180,800+(q%2)*60,140,110,4);fs(c,['#fff2a8','#cfeefc','#ffd0d0','#e0f0c0','#fff'][q],5);c.lineWidth=3;for(let k=0;k<3;k++){c.beginPath();c.moveTo(135+q*180,830+(q%2)*60+k*22);c.lineTo(245+q*180,830+(q%2)*60+k*22);c.stroke();}}
    c.lineWidth=5;c.strokeStyle='#e5384f';c.beginPath();c.moveTo(170,300);c.lineTo(540,250);c.lineTo(900,320);c.moveTo(170,300);c.lineTo(190,830);c.moveTo(900,320);c.lineTo(910,860);c.stroke();
    const fl=c.createRadialGradient(540,700,50,540,700,700);fl.addColorStop(0,'rgba(255,240,200,.25)');fl.addColorStop(1,'rgba(0,0,0,.35)');c.fillStyle=fl;c.fillRect(-1000,-1000,3200,4000);
    person(c,{...LIA,x:lerp(200,700,lt/3.4),y:1700,s:1.0,expr:'neutral',armR:2.2,look:1,lookY:-.8});emptyPill(c,lerp(200,700,lt/3.4),1700-580,1,T);}},
 // map
 {a:41.2,b:44.8,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1000],[3.6,700]]),z:kf(lt,[[0,1.0],[3.6,1.45]],eio)}),
  draw:(c,lt,T)=>{c.fillStyle='#231d30';c.fillRect(-1000,-1000,3200,4000);
    c.save();c.translate(540,960);c.rotate(-.02);rr(c,-470,-760,940,1520,8);fs(c,'#efe0bf',8);c.fillStyle='rgba(120,80,40,.08)';for(let q=0;q<40;q++){c.beginPath();c.arc(-450+rnd(q+60)*900,-740+rnd(q+61)*1480,20+rnd(q)*40,0,7);c.fill();}
    c.lineWidth=7;c.strokeStyle='#6b4a2a';c.beginPath();c.moveTo(-460,620);c.bezierCurveTo(-200,200,-160,-520,0,-560);c.bezierCurveTo(160,-520,200,200,460,620);c.stroke();
    c.setLineDash([10,10]);c.lineWidth=5;c.beginPath();c.moveTo(0,600);c.lineTo(-150,380);c.lineTo(150,160);c.lineTo(-120,-80);c.lineTo(120,-320);c.lineTo(0,-540);c.stroke();c.setLineDash([]);
    txt(c,'ZONA BAIXA',0,680,46,'#6b4a2a',OL,0);txt(c,'BAIRRO 1000+',0,-660,46,'#c9922a',OL,0);txt(c,'★',0,-570,70,'#f2b43c',OL,6);
    const X3=[[-300,560],[60,640],[300,520]];
    X3.forEach(([x,y],i)=>{txt(c,'✕',x,y,60,'#e5384f',OL,0);const p=clamp((lt-.5-i*.8)/1.3);if(p<=0)return;c.lineWidth=6;c.strokeStyle='#e5384f';c.setLineDash([16,12]);
      c.beginPath();c.moveTo(x,y);const ex=lerp(x,0,p),ey=lerp(y,-560,p);c.quadraticCurveTo(x*.4,lerp(y,-560,p*.5),ex,ey);c.stroke();c.setLineDash([]);});
    if(lt>2.6){c.shadowColor='#ff3b55';c.shadowBlur=40;circ(c,0,-560,70*(1+.1*Math.sin(lt*10)),'rgba(255,59,85,.25)',6);c.shadowBlur=0;}
    c.restore();}},
 // up there (night)
 {a:44.8,b:47.0,cam:lt=>({x:540,y:kf(lt,[[0,1000],[2.2,-1250]],eio),z:kf(lt,[[0,1.0],[2.2,1.05]])}),
  draw:(c,lt,T)=>{hillWorld(c,T);night(c,.62);
    for(let i=0;i<5;i++){const x0=100+i*190,h=380+(i%2)*160;for(let r=0;r<3;r++){c.shadowColor='#ffd75e';c.shadowBlur=40;rr(c,x0+45,-1450-h+60+r*110,80,70,10);fs(c,'#ffe27a',5);c.shadowBlur=0;}}
    circ(c,820,-2100,90,'#eef0ff',0);}},
 // climbing through the bars
 {a:47.0,b:50.2,whip:1,cam:lt=>({x:kf(lt,[[0,300],[3.2,120]]),y:kf(lt,[[0,1450],[3.2,1350]]),z:1.25}),
  draw:(c,lt,T)=>{hillWorld(c,T);night(c,.6);
    c.fillStyle='rgba(20,24,40,.9)';c.fillRect(-80,1340,250,360);c.lineWidth=6;c.strokeStyle='#4a4e5e';
    const bend=eo(prog(lt,1.0,1.5));for(let x=-80;x<160;x+=22){const m=x>20&&x<90?(x<55?-1:1)*bend*24:0;c.beginPath();c.moveTo(x,1340);c.quadraticCurveTo(x+m*2,1520,x,1700);c.stroke();}
    for(let k=0;k<6;k++){rr(c,-60,1650-k*60,200,16,3);fs(c,'#3a3d48',3);}
    rr(c,-60,1430,200,64,8);fs(c,'#c0392b',6);txt(c,'MÍN. 100',40,1462,36,'#fff',OL,0);
    const p=prog(lt,1.4,3.2);const thr=lt>1.4;
    const fl=c.createRadialGradient(300,1500,10,200,1500,400);fl.addColorStop(0,'rgba(255,240,180,.3)');fl.addColorStop(1,'rgba(255,240,180,0)');c.fillStyle=fl;c.fillRect(-300,1100,900,800);
    person(c,{...LIA,x:thr?lerp(60,60,p):lerp(420,90,lt/1.4),y:thr?lerp(1760,1380,p):1760,s:thr?lerp(.75,.45,p):.75,back:thr,walk:T*9});
    person(c,{...CAIO,x:thr?lerp(150,60,p):lerp(560,190,lt/1.4),y:thr?lerp(1800,1480,p):1800,s:thr?lerp(.75,.5,p):.75,back:thr,walk:T*9+1,num:7,numCol:'#e5384f',expr:'scared',look:-1});
    rain(c,T,40);}},
 // golden gate open
 {a:50.2,b:53.4,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1200],[3.2,1050]]),z:kf(lt,[[0,1.0],[3.2,1.3]],eio)}),
  fx:lt=>({flash:lt<.35?(1-lt/.35)*.7:0}),
  draw:(c,lt,T)=>{const g=c.createLinearGradient(0,0,0,1600);g.addColorStop(0,'#0a0f24');g.addColorStop(1,'#2a2246');c.fillStyle=g;c.fillRect(-1000,-1000,3200,4000);
    for(let i=0;i<40;i++)circ(c,rnd(i)*1080,rnd(i+2)*700,2+rnd(i+5)*2,'#fff',0);
    rr(c,180,380,720,900,10);fs(c,'#cbbf9f',8);c.beginPath();c.moveTo(140,380);c.lineTo(540,120);c.lineTo(940,380);c.closePath();fs(c,'#b0882a',8);
    for(let r=0;r<3;r++)for(let k=0;k<4;k++){const lit=rnd(r*4+k+200)>.3;c.shadowColor='#ffd75e';c.shadowBlur=lit?40:0;rr(c,230+k*170,450+r*230,110,150,10);fs(c,lit?'#ffe27a':'#2a2a3a',6);c.shadowBlur=0;}
    rr(c,470,1080,140,200,[70,70,0,0]);fs(c,'#ffe9a8',7);
    c.fillStyle='#14182c';c.fillRect(-1000,1280,3200,800);
    c.lineWidth=8;c.strokeStyle='#d9a63a';for(let x=-200;x<1300;x+=40){if(x>360&&x<720)continue;c.beginPath();c.moveTo(x,1560);c.lineTo(x,1340);c.stroke();circ(c,x,1334,8,'#f2c14b',4);}
    c.beginPath();c.moveTo(-200,1380);c.lineTo(360,1380);c.moveTo(720,1380);c.lineTo(1300,1380);c.stroke();
    const op=eo(prog(lt,.2,2.2));for(const s of[-1,1]){const hx=s<0?360:720,w=180*(1-op*.75);c.save();c.lineWidth=8;c.strokeStyle='#e8b84a';
      for(let k=0;k<6;k++){const x=hx-s*(k*w/5);c.beginPath();c.moveTo(x,1560);c.lineTo(x,1300-Math.sin(k/5*Math.PI)*40);c.stroke();}c.restore();}
    rr(c,320,1240,40,330,4);fs(c,'#c9922a',6);rr(c,720,1240,40,330,4);fs(c,'#c9922a',6);circ(c,340,1232,22,'#f2c14b',5);circ(c,740,1232,22,'#f2c14b',5);
    for(let i=0;i<6;i++){c.globalAlpha=.18;c.fillStyle='#c8d0ff';c.beginPath();c.ellipse(((i*300+T*60)%1800)-300,1560+(i%3)*30,280,40,0,0,7);c.fill();}c.globalAlpha=1;
    person(c,{...LIA,x:400,y:2000,s:1.25,back:true});person(c,{...CAIO,x:690,y:2020,s:1.2,back:true,num:7,numCol:'#e5384f'});}},
 // screen room
 {a:53.4,b:57.8,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1000],[4.4,800]]),z:kf(lt,[[0,1.0],[4.4,1.35]])}),
  draw:(c,lt,T)=>{screenRoom(c,T,0);person(c,{...LIA,x:420,y:1950,s:.95,back:true});person(c,{...CAIO,x:660,y:1960,s:.9,back:true,num:7,numCol:'#e5384f'});}},
 {a:57.8,b:61.2,cam:lt=>({x:kf(lt,[[0,300],[3.4,780]]),y:kf(lt,[[0,600],[3.4,800]]),z:1.9}),
  draw:(c,lt,T)=>{screenRoom(c,T,prog(lt,.6,3.0));}},
 // Lia points
 {a:61.2,b:63.6,whip:-1,cam:lt=>({x:540,y:1250,z:kf(lt,[[0,1.2],[2.4,1.35]])}),
  draw:(c,lt,T)=>{c.fillStyle='#070a14';c.fillRect(-1000,-1000,3200,4000);
    const g=c.createRadialGradient(1100,900,50,1100,900,1000);g.addColorStop(0,'rgba(60,140,220,.5)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(-1000,-1000,3200,4000);
    person(c,{...LIA,x:400,y:1800,s:1.05,expr:'shock',look:1,armR:lerp(.2,2.0,eback(prog(lt,.2,.6)))});emptyPill(c,400,1800-580*1.05,1.05,T);
    person(c,{...CAIO,x:720,y:1820,s:1.0,expr:'neutral',look:1,lookY:-.3,num:7,numCol:'#e5384f'});}},
 // it was me
 {a:63.6,b:69.5,cam:lt=>({x:540,y:kf(lt,[[0,820],[5.9,780]]),z:kf(lt,[[0,1.6],[.25,1.0],[5.9,1.25]],eo)}),
  fx:lt=>({red:lt>1.9?.18*Math.pow(Math.max(0,Math.sin(lt*4)),4):0}),
  draw:(c,lt,T)=>{c.fillStyle='#05070f';c.fillRect(-1000,-1000,3200,4000);
    rr(c,90,230,900,1060,24);c.shadowColor=lt>1.9?'#ff3b55':'#4fc3ff';c.shadowBlur=80;fs(c,'#0e2a44',14,'#1a1f2e');c.shadowBlur=0;
    c.save();rr(c,110,250,860,1020,16);c.clip();
    person(c,{...CAIO,x:540,y:1380,s:1.4,expr:lt>1.9?'scared':'neutral',num:7,numCol:'#e5384f',lookY:0});
    c.fillStyle='rgba(120,200,255,.08)';for(let k=250;k<1270;k+=10)c.fillRect(110,k,860,4);
    if(rnd(Math.floor(T*15))>.85){c.fillStyle='rgba(255,255,255,.12)';c.fillRect(110,250+rnd(T)*1000,860,30);}
    c.restore();
    rr(c,330,1180,420,80,12);fs(c,'#0b1220',5);txt(c,'CAIO',540,1222,56,'#fff',OL,0);
    if(lt>1.9){const s='ESCOLHIDO';const n=Math.min(s.length,Math.floor((lt-1.9)/.12));const pl=1+.05*Math.sin(lt*8);
      c.save();c.translate(540,1000);c.rotate(-.08);c.scale(pl,pl);c.shadowColor='#ff3b55';c.shadowBlur=40;rr(c,-330,-75,660,150,14);c.lineWidth=12;c.strokeStyle='#ff3b55';c.stroke();c.fillStyle='rgba(20,0,5,.55)';c.fill();txt(c,s.slice(0,n),0,4,100,'#ff3b55',OL,10);c.restore();c.shadowBlur=0;}}},
 // voice behind
 {a:69.5,b:74.4,cam:lt=>({x:540,y:kf(lt,[[0,1150],[3.6,1050],[4.2,900]]),z:kf(lt,[[0,1.0],[3.4,1.3],[4.2,2.6]],eio)}),
  fx:lt=>({black:lt>4.5?1:0,flash:lt>3.5&&lt<3.9?(1-prog(lt,3.5,3.9))*.6:0,flashCol:'255,40,70'}),
  draw:(c,lt,T)=>{c.fillStyle='#0a0d18';c.fillRect(-1000,-1000,3200,4000);
    rr(c,380,500,320,900,6);fs(c,'#1a2036',8,'#05070f');
    const hp=eo(prog(lt,.6,1.6));c.globalAlpha=hp;hood(c,540,1400,1.25,eo(prog(lt,2.2,2.8)),0,0);c.globalAlpha=1;
    const sg=c.createLinearGradient(0,1200,0,1920);sg.addColorStop(0,'rgba(79,195,255,0)');sg.addColorStop(1,'rgba(79,195,255,.25)');c.fillStyle=sg;c.fillRect(-1000,1200,3200,800);
    const sc=lt>2.6;
    person(c,{...LIA,x:330,y:1900,s:1.1,expr:sc?'shock':'neutral',look:sc?.6:0,lookY:sc?-.3:0,sweat:sc});emptyPill(c,330,1900-580*1.1,1.1,T);
    person(c,{...CAIO,x:750,y:1920,s:1.05,expr:sc?'scared':'neutral',look:sc?-.6:0,lookY:sc?-.3:0,sweat:sc,num:7,numCol:'#e5384f'});}},
 {a:74.4,b:78,cam:lt=>({x:540,y:960,z:kf(lt,[[0,1.08],[3.6,1]])}),
  draw:(c,lt,T)=>{c.fillStyle='#0b0a12';c.fillRect(-1000,-1000,3000,4000);
    const p=eback(prog(lt,0,.35));c.save();c.translate(540,820);c.scale(lerp(3,1,p),lerp(3,1,p));c.globalAlpha=clamp(p);txt(c,'CAPÍTULO 3',0,0,150,'#fff',OL,22);c.restore();c.globalAlpha=1;
    if(lt>.6){c.globalAlpha=prog(lt,.6,1);txt(c,'EM BREVE',540,980,90,'#ff3b55',OL,14);c.globalAlpha=1;}
    if(lt>1.2){c.globalAlpha=prog(lt,1.2,1.6);txt(c,'Siga pra não perder 👀',540,1180,60,'#ffd23f',OL,10);c.globalAlpha=1;}
    hood(c,540,1750,.6,.6+.4*Math.sin(lt*4),0,0);}}
);
