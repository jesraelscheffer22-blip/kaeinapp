// ===== NATAL — "O Noel Substituto" (parte única) =====
function hpos(o,side=1){const s=o.s||1,a=side>0?(o.armR||.12):(o.armL||.12);return[o.x+side*s*(76+148*Math.sin(a)),(o.y||0)+(o.bob||0)+s*(-292+148*Math.cos(a))];}
function teddy(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);circ(c,-40,-70,24,'#b07842',5);circ(c,40,-70,24,'#b07842',5);circ(c,0,-40,56,'#c98a55',6);rr(c,-50,0,100,90,40);fs(c,'#c98a55',6);circ(c,-18,-46,7,OL,0);circ(c,18,-46,7,OL,0);circ(c,0,-26,12,'#7a4a2a',0);c.restore();}
function tag(c,x,y,t,col,p){if(p<=0)return;const k=eback(clamp(p));c.save();c.translate(x,y);c.scale(k,k);c.rotate(-.04);c.font='700 44px Fredoka';const w=c.measureText(t).width+60;rr(c,-w/2,-38,w,76,38);fs(c,'#fffaf0',6);c.beginPath();c.arc(-w/2+20,0,7,0,7);fs(c,col,0);txt(c,t,8,3,44,col,OL,0);c.restore();}
function armchair(c,x,y){rr(c,x-170,y-420,340,330,60);fs(c,'#7a5aa8',8);rr(c,x-200,y-200,80,200,30);fs(c,'#6a4a98',8);rr(c,x+120,y-200,80,200,30);fs(c,'#6a4a98',8);rr(c,x-130,y-180,260,110,30);fs(c,'#8a6ab8',8);}
function knit(c,x,y,t){c.lineWidth=5;c.strokeStyle='#c9a24a';c.beginPath();c.moveTo(x-40,y-30);c.lineTo(x+40,y+10);c.moveTo(x+40,y-30);c.lineTo(x-40,y+10);c.stroke();rr(c,x-40,y,80,50,12);fs(c,'#d6303a',5);circ(c,x+60,y+120,30,'#d6303a',5);c.lineWidth=3;c.strokeStyle='#d6303a';c.beginPath();c.moveTo(x,y+50);c.quadraticCurveTo(x+40,y+100+Math.sin(t*3)*10,x+60,y+120);c.stroke();}
function cat(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.ellipse(0,-50,70,55,0,0,7);fs(c,'#f0a050',6);c.lineWidth=14;c.strokeStyle='#f0a050';c.lineCap='round';c.beginPath();c.moveTo(60,-40);c.quadraticCurveTo(130+Math.sin(t*3)*20,-60,110,-140);c.stroke();
  circ(c,-30,-130,50,'#f0a050',6);for(const sd of[-1,1]){c.beginPath();c.moveTo(-30+sd*20,-170);c.lineTo(-30+sd*44,-200);c.lineTo(-30+sd*48,-150);c.closePath();fs(c,'#f0a050',5);}circ(c,-48,-135,10,OL,0);circ(c,-12,-135,10,OL,0);circ(c,-45,-138,3,'#fff',0);circ(c,-9,-138,3,'#fff',0);c.restore();}
function snowBurst(c,x,y,p,n=28){if(p<=0||p>=1)return;for(let i=0;i<n;i++){const a=-Math.PI*rnd(i),d=p*(200+rnd(i+1)*500);c.globalAlpha=1-p;circ(c,x+Math.cos(a)*d,y+Math.sin(a)*d*.8+p*p*300,10+rnd(i+2)*22,'#fff',0);}c.globalAlpha=1;}
function snowMound(c,x,y,w,h){c.beginPath();c.moveTo(x-w/2,y);c.quadraticCurveTo(x-w/3,y-h,x,y-h*.9);c.quadraticCurveTo(x+w/3,y-h*1.1,x+w/2,y);c.closePath();fs(c,'#f4f8ff',6,'#a8b8dc');}
function fence(c,G){for(let x=-200;x<1300;x+=90){rr(c,x,G-200,50,220,[20,20,0,0]);fs(c,'#c98a55',6);snowMound(c,x+25,G-190,70,24);}rr(c,-200,G-150,1500,24,6);fs(c,'#b07842',5);}
function rider(o,fn){return c=>fn(c,o);}
function flyTeam(c,x,y,s,t,o={}){c.save();c.translate(x,y);c.rotate(o.rot||0);c.scale(s,s);
  for(const [rx,ry] of [[620,-120],[860,-170]]){reindeer(c,rx,ry,.62,{t,fly:true,glow:o.glow||0});}
  harness(c,240,-150,560,-180);harness(c,700,-200,800,-230);
  sleigh(c,0,0,1,{sack:o.sack===undefined?2:o.sack,sackGlow:o.sackGlow,rider:cc=>{if(o.nina!==false)drawNina(cc,{x:-150,y:40,s:.5,expr:'happy',t,armL:1.8});if(o.noel)drawNoel(cc,{x:40,y:40,s:.72,expr:o.expr||'happy',t,armR:o.armR||1.6,sweat:o.sweat});else drawBentoNoel(cc,{x:40,y:40,s:.6,expr:o.expr||'happy',t,armR:o.armR||1.6,sweat:o.sweat});}});
  c.restore();
  c.save();c.globalCompositeOperation='lighter';for(let i=0;i<34;i++){const p=i/34;const tx=x-(220+p*900)*s*Math.cos(o.rot||0),ty=y-40*s+Math.sin(t*3-p*7)*30-(220+p*900)*s*Math.sin(o.rot||0);c.globalAlpha=(1-p)*.8;circ(c,tx,ty,(1-p)*20*s+3,['#ffe27a','#fff','#9fe8ff'][i%3],0);}c.restore();}


function storm(c,x,y,R,t,k=1){if(k<=0)return;c.save();c.globalAlpha=clamp(k);
  for(let L=0;L<5;L++){const r=R*(1-L*.16);c.save();c.translate(x,y);c.rotate(t*(.5+L*.22)*(L%2?1:-1));c.beginPath();for(let i=0;i<=40;i++){const a=i/40*Math.PI*2,q=r*(1+.13*Math.sin(a*5+t*2+L));c.lineTo(Math.cos(a)*q,Math.sin(a)*q*.62);}c.closePath();c.fillStyle=['#231c38','#30284c','#3e335e','#4c4070','#5a4e82'][L];c.fill();c.restore();}
  c.strokeStyle='rgba(205,195,255,.35)';c.lineWidth=6;for(let i=0;i<6;i++){c.beginPath();for(let a=0;a<4;a+=.1){const q=R*(.12+a/5);c.lineTo(x+Math.cos(a+t*1.5+i)*q,y+Math.sin(a+t*1.5+i)*q*.62);}c.stroke();}
  for(let i=0;i<16;i++){const a=t*1.2+i*.4,r=R*(.5+rnd(i)*.7);c.save();c.translate(x+Math.cos(a)*r,y+Math.sin(a)*r*.62);c.rotate(a);c.beginPath();c.moveTo(0,-20);c.lineTo(9,0);c.lineTo(0,20);c.lineTo(-9,0);c.closePath();fs(c,'#d6eaff',3,'#6a7ab0');c.restore();}
  const f=Math.floor(t*6);if(f%4===0)bolt(c,x+(rnd(f)-.5)*R,y+R*.2,x+(rnd(f+1)-.5)*R*1.6,y+R*1.3,f,'#cbb8ff',7);c.restore();}
function globeLights(c,x,y,R,t,on){glowDot(c,x,y,R*1.6,'#9fd8ff',.4);circ(c,x,y,R,'#2a4f9a',8);c.save();c.beginPath();c.arc(x,y,R,0,7);c.clip();
  for(let i=0;i<7;i++){const gx=x+((rnd(i)*R*2.6+t*50)%(R*2.6))-R*1.3,gy=y+(rnd(i+3)-.5)*R*1.5;c.fillStyle='#3f8a5a';c.beginPath();c.ellipse(gx,gy,R*.28+rnd(i)*R*.22,R*.18+rnd(i+1)*R*.15,rnd(i)*3,0,7);c.fill();}
  for(let i=0;i<60;i++){const gx=x+((rnd(i*3)*R*2.6+t*50)%(R*2.6))-R*1.3,gy=y+(rnd(i*5)-.5)*R*1.7;if(Math.hypot(gx-x,gy-y)>R)continue;const lit=rnd(i*7)<on;if(lit){glowDot(c,gx,gy,22,'#ffd27a',.9);circ(c,gx,gy,4,'#fff3c0',0);}else circ(c,gx,gy,3,'#4a5a7a',0);}
  c.fillStyle='rgba(10,20,50,.35)';c.beginPath();c.arc(x+R*.4,y,R*1.1,0,7);c.fill();c.restore();}
function scroll(c,x,y,s,title,lines,p){if(p<=0)return;c.save();c.translate(x,y);c.scale(s,s);const h=lerp(60,980,eo(p));rr(c,-360,-h/2,720,h,10);fs(c,'#fff4d6',8,'#8a6a2a');
  rr(c,-400,-h/2-40,800,60,30);fs(c,'#c99a4a',7);rr(c,-400,h/2-20,800,60,30);fs(c,'#c99a4a',7);
  if(p>.6){c.globalAlpha=prog(p,.6,1);txt(c,title,0,-h/2+90,64,'#b03020',OL,0,'Caveat',700);lines.forEach((l,i)=>{txt(c,l[0],-280,-h/2+230+i*250,90,l[2]||'#d6303a',OL,0,'Fredoka',700,'left');txt(c,l[1],40,-h/2+230+i*250,52,'#3a2a1a',OL,0,'Caveat',700);});c.globalAlpha=1;}c.restore();}
function wrapLetter(c,x,y,s,lines,o={}){letterPaper(c,x,y,s,lines,o.rot||-.03,o);}
function sewingPile(c,x,y){for(let k=0;k<5;k++){c.save();c.translate(x+(k%2)*20-10,y-k*34);c.rotate((k%2?.05:-.05));rr(c,-110,-18,220,36,10);fs(c,['#e85d4a','#4aa3df','#f2b84b','#3aa17e','#c86ad6'][k],5);c.restore();}
  c.save();c.translate(x+80,y-190);c.rotate(.2);rr(c,-50,-20,100,40,6);fs(c,'#fffaf0',4);txt(c,'D. Marta',0,3,20,OL,OL,0);c.restore();}

// ---------- extras da versão rica ----------
function tape(c,o){const s=o.s||1,x=o.x,y=(o.y||0)+(o.bob||0)-406*s;c.save();c.translate(x,y);c.scale(s,s);c.rotate(.15);rr(c,-22,-14,44,28,4);fs(c,'#e9e2c8',4);c.strokeStyle='rgba(0,0,0,.2)';c.lineWidth=2;c.beginPath();c.moveTo(-10,-14);c.lineTo(-10,14);c.moveTo(8,-14);c.lineTo(8,14);c.stroke();c.restore();}
function tears(c,o,t){const s=o.s||1,y=(o.y||0)-400*s;for(const sd of[-1,1]){const p=(t*1.2+(sd>0?.5:0))%1;c.globalAlpha=1-p;c.beginPath();const tx=o.x+sd*60*s,ty=y+20*s+p*80*s;c.moveTo(tx,ty-14*s);c.quadraticCurveTo(tx+10*s,ty+4*s,tx,ty+10*s);c.quadraticCurveTo(tx-10*s,ty+4*s,tx,ty-14*s);fs(c,'#9fd8ff',3);c.globalAlpha=1;}}
function rules(c,x,y,t,k){const R=[['Entregar antes','do sol nascer','#f2a33a'],['Ninguém pode','te ver','#4aa3df'],['Um presente','pra cada criança','#3aa17e']];
  const p=eo(prog(k,0,.6));if(p<=0)return;const h=lerp(60,1000,p);c.save();c.translate(x,y);rr(c,-370,-h/2,740,h,10);fs(c,'#fff4d6',8,'#8a6a2a');
  rr(c,-410,-h/2-44,820,64,32);fs(c,'#c99a4a',7);rr(c,-410,h/2-20,820,64,32);fs(c,'#c99a4a',7);
  if(p>.9){txt(c,'As regras do gorro',0,-h/2+95,78,'#b03020',OL,0,'Caveat',700);
    R.forEach((r,i)=>{const q=prog(k,.6+i*.9,.9+i*.9);if(q<=0)return;c.globalAlpha=q;const yy=-200+i*250;circ(c,-260,yy,62,r[2],7);txt(c,String(i+1),-260,yy+4,70,'#fff',OL,8);
      txt(c,r[0],-170,yy-34,58,'#3a2a1a',OL,0,'Fredoka',700,'left');txt(c,r[1],-170,yy+40,58,'#3a2a1a',OL,0,'Fredoka',700,'left');c.globalAlpha=1;});}c.restore();}
function envelope(c,x,y,r,s,col='#fffaf0'){c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);rr(c,-60,-40,120,80,6);fs(c,col,5);c.beginPath();c.moveTo(-60,-40);c.lineTo(0,8);c.lineTo(60,-40);c.lineWidth=4;c.strokeStyle=OL;c.stroke();circ(c,0,8,10,'#d6303a',3);c.restore();}
function sun(c,x,y,r,a){glowDot(c,x,y,r*4,'#ffcf86',.7*a);circ(c,x,y,r,'#ffe08a',0);}
function kidVignette(c,x,y,p,kid,i,t,mode){if(p<=0)return;c.save();c.translate(x,y);c.scale(eback(p),eback(p));circ(c,0,0,170,mode==='sad'?'#3a3f5a':'#24306a',8);c.save();c.beginPath();c.arc(0,0,165,0,7);c.clip();
  if(mode==='sad'){c.fillStyle='#4a4f6a';c.fillRect(-170,60,340,120);xtree(c,90,90,.28,{t,orn:0,lights:0,star:0});person(c,{...kid,x:-50,y:300,s:.6,expr:'sad'});tears(c,{x:-50,y:300,s:.6},t+i);}
  else{bed(c,40,60,.75,kid,{sleep:true,blanket:['#f7d488','#c8e6ff','#ffd1e0'][i%3]});}
  c.restore();if(mode!=='sad'){txt(c,'z',100,-90-Math.sin(t*2+i)*10,40,'#fff',OL,6);txt(c,'z',130,-130-Math.sin(t*2+i)*10,30,'#fff',OL,5);}c.restore();}
const KIDS=[{...BENTO,hair:HAIRS[2],skin:SKINS[0]},{...LIA,skin:SKINS[3]},{...DAVI,skin:SKINS[1],hair:HAIRS[4],hs:'short'}];
function yard(c,T,o={}){const G=1650;snowTown(c,T,{ground:G,lampX:1040,houseList:o.houses===false?undefined:[[-60,300,280,'#f4a6a0'],[880,280,260,'#9bd2c8']],houses:o.houses,aurora:o.aurora,c0:o.c0,c1:o.c1,c2:o.c2,moonY:o.moonY});if(o.storm)storm(c,560,330,420,T,o.storm);fence(c,G+40);}
function ocean(c,T,o={}){const g=c.createLinearGradient(0,-400,0,1300);g.addColorStop(0,'#0e0f2e');g.addColorStop(1,'#2a2a5a');c.fillStyle=g;c.fillRect(-1600,-1600,4300,3000);
  c.fillStyle='#1a3a6a';c.fillRect(-1600,1300,4300,1800);for(let i=0;i<14;i++){c.fillStyle='rgba(160,190,255,.25)';c.fillRect(((i*190-T*120)%1700+1700)%1700-400,1340+i*44,160,6);}}

const S=[];const add=(d,o)=>S.push({d,...o});
// 1 — o trenó cai no quintal (gancho)
add(3.5,{cam:lt=>lt<2.2?(()=>{const p=ei(prog(lt,0,2.2));return{x:lerp(320,560,p),y:clamp(lerp(150,1620,p)+250,1000,1400),z:1.0,r:-.03};})():({x:560,y:1400,z:kf(lt,[[2.2,1.25],[3.5,1.12]],eo),r:Math.sin(lt*50)*.02*(1-prog(lt,2.2,2.8))}),
 fx:lt=>({flash:lt>2.2&&lt<2.45?.8*(1-prog(lt,2.2,2.45)):0}),
 draw:(c,lt,T)=>{yard(c,T,{storm:.5});
   if(lt<2.2){const p=ei(prog(lt,0,2.2));const x=lerp(-150,560,p),y=lerp(150,1620,p);const r=lt*5;
     for(let i=0;i<26;i++){const q=i/26;c.globalAlpha=(1-q)*.6;circ(c,x-q*500,y-q*700,(1-q)*30+6,i%2?'#ffe27a':'#d8deef',0);}c.globalAlpha=1;
     reindeer(c,x+200,y-160,.55,{t:T,rot:r*.8,dizzy:true});sleigh(c,x,y,.75,{rot:r,sack:2,rider:cc=>drawNoel(cc,{x:40,y:40,s:.72,expr:'shock',t:T,armL:2.6,armR:2.6})});}
   else{snowBurst(c,560,1650,prog(lt,2.2,3.2),40);for(let k=0;k<4;k++){const p=(T*.4+k/4)%1;c.globalAlpha=(1-p)*.5;circ(c,520+Math.sin(p*4+k)*30,1500-p*400,30+p*50,'#c8cede',0);}c.globalAlpha=1;
     sleigh(c,560,1640,.75,{rot:.35,sack:2,broken:true});reindeer(c,860,1720,.55,{t:T,dizzy:true,rot:-.2});snowMound(c,560,1720,700,90);
     for(let i=0;i<8;i++){const a=rnd(i)*6.28;const p=prog(lt,2.2,3.4);gift(c,560+Math.cos(a)*p*380,1600-Math.abs(Math.sin(a))*p*260+p*p*200,50,44,SHIRTS[i]);}}}});
// 2 — Bento na janela
add(3.0,{whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1150],[3,1200]]),z:kf(lt,[[0,1.05],[3,1.25]])}),
 draw:(c,lt,T)=>{c.fillStyle='#6a4a8a';c.fillRect(-1600,-1600,4300,4800);c.fillStyle='rgba(0,0,0,.12)';for(let y=-400;y<2400;y+=60)c.fillRect(-1600,y,4300,6);
   rr(c,160,560,760,900,20);fs(c,'#ffcf86',12,'#fff');glowDot(c,540,1000,700,'#ffb050',.5);
   c.save();c.beginPath();c.roundRect(160,560,760,900,20);c.clip();xtree(c,820,1460,.5,{t:T,orn:3,lights:0,star:0});
   person(c,{...BENTO,x:520,y:1760,s:1.15,expr:'shock',armL:1.1,armR:1.0});teddy(c,600,1520,.9);c.restore();
   c.lineWidth=16;c.strokeStyle='#fff';c.beginPath();c.moveTo(540,560);c.lineTo(540,1460);c.moveTo(160,1010);c.lineTo(920,1010);c.stroke();
   c.fillStyle='rgba(255,255,255,.18)';c.beginPath();c.moveTo(200,600);c.lineTo(330,600);c.lineTo(200,800);c.fill();snowMound(c,540,1480,860,60);snowFx(c,T,90,1.1,1);}});
// 3 — vó Dita costura a noite toda
add(4.2,{whip:1,cam:lt=>({x:kf(lt,[[0,480],[4.2,640]]),y:1300,z:kf(lt,[[0,1.0],[4.2,1.08]])}),
 draw:(c,lt,T)=>{livingRoom(c,T,{orn:3,lights:0,star:0,treeS:.62,gifts:false});armchair(c,760,1700);sewingPile(c,1010,1760);
   const D={...DITA,x:760,y:1640,s:.9,expr:'happy',armL:.9,armR:.9,lookY:.6};person(c,D);tape(c,D);knit(c,760,1330,T);
   person(c,{...BENTO,x:330,y:1860,s:.8,expr:'happy',look:1});teddy(c,220,1840,.55);
   tag(c,330,1050,'Bento, 9 anos','#d6303a',prog(lt,.2,.5));tag(c,760,880,'Vó Dita','#7a5aa8',prog(lt,1.2,1.5));
   const cl=lerp(23,24.5,prog(lt,0,4.2));c.save();c.translate(780,330);circ(c,0,0,70,'#fffaf0',6);c.lineWidth=7;c.strokeStyle=OL;c.lineCap='round';const ha=(cl%12)/12*6.283-1.57,ma=(cl%1)*6.283-1.57;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(ha)*34,Math.sin(ha)*34);c.moveTo(0,0);c.lineTo(Math.cos(ma)*52,Math.sin(ma)*52);c.stroke();c.restore();}});
// 4 — óculos colados com fita
add(4.2,{whip:-1,cam:lt=>({x:540,y:kf(lt,[[0,1150],[4.2,1080]]),z:kf(lt,[[0,1.0],[4.2,1.12]])}),
 draw:(c,lt,T)=>{c.fillStyle='#8a5a3a';c.fillRect(-1600,-1600,4300,4800);glowDot(c,300,1300,900,'#ffb050',.5);
   const D={...DITA,x:560,y:2350,s:2.6,expr:'happy',lookY:.7,blink:lt>2.6&&lt<2.8};person(c,D);tape(c,D);
   const p=prog(lt,.5,.8);if(p>0){c.save();c.globalAlpha=p;c.lineWidth=8;c.strokeStyle='#ffd23f';c.beginPath();c.arc(560,2350-406*2.6,110,0,7);c.stroke();c.beginPath();c.moveTo(700,1100);c.quadraticCurveTo(800,1000,880,860);c.stroke();c.restore();tag(c,880,800,'fita!','#d6303a',p);}
   if(lt>2.2){c.save();c.translate(260,1560);c.rotate(-.2);rr(c,-90,-60,180,120,10);fs(c,'#e9e0c8',5);txt(c,'R$ 0,00',0,0,36,'#d6303a',OL,0);c.restore();txt(c,'pra ela',260,1680,40,'#fff',OL,8);}}});
// 5 — a carta
add(4.6,{whip:1,cam:lt=>({x:540,y:kf(lt,[[0,940],[4.6,1020]]),z:kf(lt,[[0,1.0],[4.6,1.1]]),r:-.02}),
 draw:(c,lt,T)=>{c.fillStyle='#7a4a2a';c.fillRect(-1600,-1600,4300,4800);c.fillStyle='rgba(0,0,0,.12)';for(let y=-400;y<2400;y+=90)c.fillRect(-1600,y,4300,8);glowDot(c,900,300,600,'#ffc860',.5);
   rr(c,860,250,60,140,8);fs(c,'#fff6dc',5);c.beginPath();c.moveTo(890,250);c.quadraticCurveTo(870+Math.sin(T*9)*6,190,890,160+Math.sin(T*7)*6);c.quadraticCurveTo(910,200,890,250);c.fillStyle='#ffd27a';c.fill();
   const L=['Querido Papai Noel,','pra minha vó: óculos','novos (os dela tão','colados com fita).','E presentes pras','crianças do hospital.','Bento ♥'];
   letterPaper(c,520,1010,1.12,L,-.03,{write:prog(lt,.2,4.2)});
   const wp=prog(lt,.2,4.2)*L.length,li=Math.min(L.length-1,Math.floor(wp)),fr=wp-li;const px=lerp(130,600,fr)+Math.sin(T*30)*6,py=560+li*85;
   c.save();c.translate(px,py);c.rotate(.6);rr(c,-14,-200,28,200,6);fs(c,'#f2c14b',5);c.beginPath();c.moveTo(-14,0);c.lineTo(0,30);c.lineTo(14,0);c.closePath();fs(c,'#f5d0b0',4);c.restore();circ(c,px+70,py-90,46,BENTO.skin,6);}});
// 6 — pra mim, nada
add(3.4,{whip:1,cam:lt=>({x:kf(lt,[[0,540],[3.4,640]]),y:kf(lt,[[0,1300],[3.4,700]]),z:1.0}),
 draw:(c,lt,T)=>{nightSky(c,T,{aurora:prog(lt,.8,2.4)});snowHouse(c,300,1900,480,420,'#f4a6a0',1,T,0);snowFx(c,T,60,.9,.7);
   const p=eio(prog(lt,.2,3.2));const x=lerp(640,820,p)+Math.sin(lt*4)*60,y=lerp(1350,250,p);
   for(let i=0;i<30;i++){const q=i/30;c.globalAlpha=(1-q)*.8;circ(c,x-Math.sin(lt*4-q*3)*50,y+q*400,(1-q)*14+3,i%2?'#ffe27a':'#fff',0);}c.globalAlpha=1;
   envelope(c,x,y,Math.sin(lt*5)*.3,1.15);glowDot(c,x,y,160,'#ffe27a',.5);}});
// 7 — a nevasca cinza
add(4.0,{whip:-1,cam:lt=>({x:540,y:kf(lt,[[0,1300],[4,900]]),z:kf(lt,[[0,1.0],[4,1.05]])}),
 draw:(c,lt,T)=>{snowTown(c,T,{ground:1750,lampX:-400,c0:'#0c0f24',c1:'#1c2550',c2:'#384680',houseList:[[-120,280,260,'#f4a6a0'],[200,260,240,'#9bd2c8'],[500,300,300,'#f7d488'],[840,280,260,'#b7a6e8']]});
   storm(c,600,520,lerp(150,520,eo(prog(lt,0,3))),T,1);snowFx(c,T,120,1.6,1);
   const p=prog(lt,1.2,4);c.save();c.translate(lerp(-150,330,p),lerp(300,470,p));c.scale(.35,.35);flyTeam(c,0,0,1,T,{noel:true,nina:false});c.restore();
   tag(c,540,1230,'nevasca cinzenta','#5a4e82',prog(lt,.6,.9));}});
// 8 — o raio acerta o trenó
add(3.6,{whip:1,cam:lt=>({x:540,y:860,z:kf(lt,[[0,1.05],[1.2,1.25],[1.3,1.1],[3.6,.95]]),r:lt>1.2?Math.sin(lt*45)*.03*(1-prog(lt,1.2,2)):0}),
 fx:lt=>({flash:lt>1.2&&lt<1.45?.95*(1-prog(lt,1.2,1.45)):0,flashCol:'#e0d0ff'}),
 draw:(c,lt,T)=>{nightSky(c,T,{c0:'#080a1c',c1:'#18204a',c2:'#283670'});storm(c,540,700,650,T,1);
   if(lt<1.2){c.save();c.translate(lerp(250,520,lt/1.2),860);c.scale(.7,.7);flyTeam(c,0,0,1,T,{noel:true,nina:false,expr:'scared',sweat:true});c.restore();}
   else{if(lt<1.6)bolt(c,560,200,540,860,Math.floor(T*20),'#ffffff',16);const q=prog(lt,1.2,3.6);c.save();c.translate(lerp(520,700,q),lerp(860,1900,q*q));c.rotate(q*9);c.scale(.7,.7);
     sleigh(c,0,0,1,{sack:2,rider:cc=>drawNoel(cc,{x:40,y:40,s:.72,expr:'shock',t:T,armL:2.7,armR:2.7})});c.restore();
     for(let i=0;i<5;i++){const a=rnd(i)*6.28,d=q*500;reindeer(c,560+Math.cos(a)*d*.4+200*(i%2?1:-1)*q,860+q*q*900+Math.sin(a)*60,.4,{t:T,dizzy:true,rot:q*6*(i%2?1:-1)});if(i>0)break;}
     for(let i=0;i<14;i++){const a=rnd(i+9)*6.28,d=prog(lt,1.2,2.2)*420;c.globalAlpha=1-prog(lt,1.2,2.6);star5(c,540+Math.cos(a)*d,860+Math.sin(a)*d,18,'#ffe27a',T*4,3);}c.globalAlpha=1;}}});
// 9 — corre pro quintal
add(4.0,{whip:-1,cam:lt=>({x:kf(lt,[[0,360],[4,600]]),y:1400,z:1.05}),
 draw:(c,lt,T)=>{yard(c,T,{storm:.4});sleigh(c,760,1640,.75,{rot:.35,sack:2,broken:true});snowMound(c,760,1720,700,90);reindeer(c,1080,1720,.55,{t:T,dizzy:true,rot:-.2});
   const x=lerp(0,420,prog(lt,0,2.6));person(c,{...BENTO,x,y:1880,s:.9,expr:lt>2.6?'shock':'happy',walk:lt<2.6?T*12:null,look:1,bob:lt<2.6?-Math.abs(Math.sin(T*12))*12:0});
   tag(c,1080,1380,'Pipoca','#b07842',prog(lt,2.4,2.7));}});
// 10 — Papai Noel de pé torcido
add(4.2,{whip:1,cam:lt=>({x:560,y:kf(lt,[[0,1300],[4.2,1250]]),z:kf(lt,[[0,1.0],[4.2,1.18]])}),
 draw:(c,lt,T)=>{yard(c,T,{houses:false});
   drawNoel(c,{x:620,y:1900,s:1.05,expr:'sad',sweat:true,t:T,armL:.9,armR:lt>2?.2:.9,lookY:.6});snowMound(c,620,1960,760,260);
   c.save();c.translate(930,1830);c.rotate(-.5);rr(c,-40,-30,110,70,26);fs(c,'#2a2135',6);c.restore();for(let i=0;i<3;i++){const a=T*4+i*2.1;star5(c,950+Math.cos(a)*70,1760+Math.sin(a)*20,16,'#ffd23f',a,3);}
   bubble(c,620,800,'Ai! Meu tornozelo!',prog(lt,.3,.5)*(lt<2?1:0),{size:50});bubble(c,620,800,'Não consigo levantar...',prog(lt,2.1,2.3),{size:48});
   person(c,{...BENTO,x:200,y:1960,s:.8,expr:'shock',look:1});}});
// 11 — o saco rasgado, cartas voando
add(4.0,{whip:-1,cam:lt=>({x:560,y:kf(lt,[[0,1350],[4,1000]]),z:kf(lt,[[0,1.05],[4,.95]])}),
 draw:(c,lt,T)=>{yard(c,T,{houses:false,storm:.6});sleigh(c,600,1680,.75,{rot:.35,sack:1,broken:true});snowMound(c,600,1760,700,90);
   c.save();c.translate(470,1480);c.rotate(.5);c.lineWidth=8;c.strokeStyle=OL;c.beginPath();c.moveTo(-40,-30);c.lineTo(-10,0);c.lineTo(-30,20);c.lineTo(10,50);c.stroke();c.restore();
   for(let i=0;i<22;i++){const p=((lt*.35+rnd(i)*1.2)%1.2);const x=470+p*900*(rnd(i+1)-.3)+Math.sin(T*3+i)*60,y=1480-p*1300+Math.cos(T*2+i)*40;envelope(c,x,y,T*2+i,.6+rnd(i+2)*.4);}
   person(c,{...BENTO,x:180,y:1960,s:.8,expr:'shock',lookY:-.8,look:1,armL:2.2,armR:2.2});}});
// 12 — a carta do Davi
add(4.4,{whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1000],[4.4,960]]),z:kf(lt,[[0,1.0],[4.4,1.12]])}),
 draw:(c,lt,T)=>{nightSky(c,T,{c0:'#141a3a',c1:'#28366a',c2:'#4a5a8a'});c.fillStyle='rgba(20,30,70,.35)';c.fillRect(-1600,-1600,4300,4800);
   const L=['Papai Noel,','eu só queria que','alguém lembrasse','de mim.','','Davi, 8 anos'];letterPaper(c,540,960,1.0,L,.04,{write:prog(lt,.3,3.4)});
   for(let i=0;i<6;i++){c.globalAlpha=.25;circ(c,300+rnd(i)*500,600+rnd(i+4)*700,30+rnd(i+1)*50,'#8ab0d6',0);}c.globalAlpha=1;
   snowFx(c,T,60,.9,.8);if(lt>3.4)glowDot(c,540,700,400,'#9fd8ff',.25);}});
// 13 — o que está em jogo
add(5.0,{whip:-1,cam:lt=>({x:540,y:1300,z:kf(lt,[[0,1.05],[5,1.22]])}),
 draw:(c,lt,T)=>{yard(c,T,{houses:false,storm:.3});drawNoel(c,{x:700,y:1950,s:1.05,expr:lt<2.4?'sad':'scared',sweat:lt>2.4,t:T,look:-1,armL:lt>2.4?2.2:.6,armR:lt>2.4?2.2:.6});snowMound(c,700,2010,760,240);
   person(c,{...BENTO,x:300,y:1960,s:.9,expr:'shock',look:1});
   bubble(c,620,740,'Se eu não entregar até o sol nascer...',prog(lt,.2,.4)*(lt<2.4?1:0),{size:42});bubble(c,620,740,'...nenhuma criança vai ganhar presente!',prog(lt,2.5,2.7),{size:42,bg:'#ffe0e0'});}});
// 14 — o mundo acordando sem nada
add(4.2,{whip:1,cam:lt=>({x:540,y:960,z:kf(lt,[[0,1.0],[4.2,1.08]])}),fx:lt=>({grey:prog(lt,1,4)*.4}),
 draw:(c,lt,T)=>{nightSky(c,T,{c0:'#0a0c1e',c1:'#1a2246',c2:'#2a3566'});globeLights(c,540,700,330,T,1-prog(lt,.2,2.4));
   KIDS.forEach((k,i)=>kidVignette(c,[200,540,880][i],[1500,1700,1500][i]-(i===1?0:0),prog(lt,1.2+i*.4,1.6+i*.4),k,i,T,'sad'));}});
// 15 — faltam 8 horas
add(3.6,{whip:-1,cam:lt=>({x:540,y:kf(lt,[[0,960],[3.6,1000]]),z:kf(lt,[[0,1.15],[3.6,1.0]])}),
 draw:(c,lt,T)=>{nightSky(c,T,{});c.fillStyle='rgba(10,20,60,.35)';c.fillRect(-1600,-1600,4300,4800);
   bigClock(c,540,780,300,4,lerp(0,59,prog(lt,0,3.6))%60);txt(c,'FALTAM 8 HORAS',540,1270,80,'#fff','#d6303a',14);
   for(let i=0;i<14;i++){const a=i/14*Math.PI*2+T*.3;gift(c,540+Math.cos(a)*420,780+Math.sin(a)*360,60,54,SHIRTS[i%9]);}
   drawNoel(c,{x:540,y:2150,s:1.0,expr:'scared',sweat:true,t:T,armL:2.4,armR:2.4});}});
// 16 — o livro dourado
add(4.0,{whip:1,cam:lt=>({x:540,y:960,z:kf(lt,[[0,.9],[4,1.1]])}),fx:lt=>({flash:lt>3.3&&lt<3.6?.4*(1-prog(lt,3.3,3.6)):0}),
 draw:(c,lt,T)=>{c.fillStyle='#1a1438';c.fillRect(-1600,-1600,4300,4800);sparkles(c,540,960,700,T,40,'#ffe27a',prog(lt,0,1.5));
   goldBook(c,540,960,1.0,T,{glow:.5+prog(lt,1,3.5),flip:lt<3.2?(lt*3)%1:1,names:lt<3.2?['Sofia ✓','Miguel ✓','Ana Clara ✓','Pedro ✓','Helena ✓']:['Joana ✓','Rafael ✓','Lucas ✓','Maria ✓','Lia ✓']});}});
// 17 — em cima da minha carta
add(3.6,{cam:lt=>({x:kf(lt,[[0,770],[1.8,770],[2.0,540]]),y:kf(lt,[[0,920],[1.8,920],[2.0,1300]]),z:kf(lt,[[0,1.6],[1.8,1.75],[2.0,1.0],[3.6,1.08]])}),
 draw:(c,lt,T)=>{if(lt<1.9){c.fillStyle='#1a1438';c.fillRect(-1600,-1600,4300,4800);goldBook(c,540,960,1.0,T,{glow:1.4,hl:prog(lt,.1,.6)});sparkles(c,770,920,300,T,24,'#fff3b0');}
   else{yard(c,T,{houses:false});drawNoel(c,{x:640,y:1900,s:1.05,expr:'happy',t:T,look:-1,mouth:'smile'});snowMound(c,640,1960,760,260);
     c.save();c.translate(460,1500);c.rotate(.2);goldBook(c,0,0,.28,T,{glow:1,hl:1});c.restore();person(c,{...BENTO,x:230,y:1960,s:.85,expr:'shock',look:1});}}});
// 18 — você pode
add(4.4,{whip:1,cam:lt=>({x:520,y:1300,z:kf(lt,[[0,1.05],[4.4,1.2]])}),
 draw:(c,lt,T)=>{yard(c,T,{houses:false,aurora:.6});drawNoel(c,{x:700,y:1950,s:1.05,expr:'happyclosed',t:T,look:-1,armL:lt>2.2?1.5:1.0,mouth:'smile'});snowMound(c,700,2010,760,240);
   person(c,{...BENTO,x:300,y:1960,s:.9,expr:lt>2.2?'shock':'sad',look:1,lookY:lt<2.2?.5:0});
   for(let i=0;i<6;i++){const p=(T*.5+i/6)%1;c.globalAlpha=Math.sin(p*Math.PI);txt(c,'♥',300+(rnd(i)-.5)*200,1450-p*400,40+rnd(i)*30,'#ff6b8a',OL,5);}c.globalAlpha=1;
   bubble(c,640,760,'Só quem pede pros outros...',prog(lt,.2,.4)*(lt<2.2?1:0),{size:46,tail:60});bubble(c,640,760,'...pode usar o meu gorro. Você pode!',prog(lt,2.2,2.4),{size:42,tail:60});}});
// 19 — o gorro mágico
add(4.2,{whip:-1,cam:lt=>({x:540,y:kf(lt,[[0,1250],[4.2,1200]]),z:kf(lt,[[0,1.25],[1.6,1.4],[1.7,1.2],[4.2,1.15]],eo)}),fx:lt=>({flash:lt>1.6&&lt<1.85?.85*(1-prog(lt,1.6,1.85)):0}),
 draw:(c,lt,T)=>{snowTown(c,T,{ground:1650,houses:false,lampX:1040,aurora:1});
   const on=lt>1.6;const B={x:540,y:1900,s:1.0,expr:on?'happy':'shock',t:T,armL:on?2.6:.3,armR:on?2.6:.3,bob:on?-Math.abs(Math.sin(T*5))*20:0};
   if(on){glowDot(c,540,1500,700,'#ffe27a',.5);sparkles(c,540,1400,500,T,30,'#ffe27a');drawBentoNoel(c,B);}
   else{person(c,{...BENTO,...B});const p=eio(prog(lt,.1,1.0));const hx=lerp(980,540,p),hy=lerp(700,1900-410-20,p);c.save();c.translate(hx-540,hy-(1900-410));santaHat(c,{...B,flop:.1});c.restore();
     if(lt>1.0){const q=prog(lt,1.0,1.6);c.save();c.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const a=i*.5+T*8,r=(1-q)*420+40;circ(c,540+Math.cos(a)*r,1550+Math.sin(a)*r*.9-(i*10)*q,8,'#ffe27a',0);}c.restore();}}}});
// 20 — regra 1
add(4.2,{whip:1,cam:lt=>({x:540,y:kf(lt,[[0,960],[4.2,920]]),z:kf(lt,[[0,1.0],[4.2,1.05]])}),
 draw:(c,lt,T)=>{nightSky(c,T,{aurora:.7});sparkles(c,540,860,600,T,30,'#ffe27a',.6);rules(c,540,830,T,lt*.55);drawBentoNoel(c,{x:540,y:2150,s:.75,expr:'shock',t:T});
   sun(c,1000,1340,40,.6);}});
// 21 — regras 2 e 3
add(4.4,{cam:lt=>({x:540,y:kf(lt,[[0,920],[4.4,900]]),z:kf(lt,[[0,1.05],[4.4,1.1]])}),
 draw:(c,lt,T)=>{nightSky(c,T,{aurora:.7});sparkles(c,540,860,600,T,30,'#ffe27a',.6);rules(c,540,830,T,2.31+lt*.85);drawBentoNoel(c,{x:540,y:2150,s:.75,expr:lt>3?'happy':'shock',t:T,armR:lt>3?2.4:.3});}});
// 22 — Nina e Pipoca
add(4.6,{whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1350],[4.6,1300]]),z:kf(lt,[[0,1.0],[4.6,1.1]])}),
 draw:(c,lt,T)=>{yard(c,T,{houses:false});
   const fix=prog(lt,2.2,3.2);sleigh(c,640,1680,.7,{rot:lerp(.35,0,eo(fix)),sack:2,broken:fix<.5});if(lt>2.2)sparkles(c,640,1550,300,T,24,'#ffe27a',1-fix*.5);
   const ny=1880-Math.abs(Math.sin(prog(lt,0,.8)*Math.PI))*300;drawNina(c,{x:lerp(700,820,prog(lt,0,.8)),y:ny,s:.75,expr:'happy',t:T,armR:1.5,armL:2.4});if(lt<.8)snowBurst(c,700,1720,prog(lt,0,.8),20);
   bubble(c,860,1080,'Bora, chefe!',prog(lt,.8,1.0),{size:46,bg:'#d9ffd9'});
   reindeer(c,410,1960,.62,{t:T,lick:lt>1.2&&lt<2.6,blink:lt>1.2&&lt<2.6,flip:true});drawBentoNoel(c,{x:170,y:1960,s:.78,expr:lt>1.2&&lt<2.6?'happyclosed':'happy',t:T,look:1});
   tag(c,820,820,'Nina','#2f8f4a',prog(lt,.4,.7));
   if(lt>3.4){const q=prog(lt,3.4,4.6);c.globalAlpha=q;c.fillStyle='#fff';c.fillRect(-1600,-1600,4300,4800);c.globalAlpha=1;}}});
// 23 — a cidade
add(4.0,{whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1100],[4,950]]),z:1.0}),
 draw:(c,lt,T)=>{nightSky(c,T,{aurora:.5});for(let k=0;k<9;k++){const x=((k*240-T*120)%2160+2160)%2160-540;snowHouse(c,x,2050,200,180,['#f4a6a0','#9bd2c8','#f7d488','#b7a6e8'][k%4],1,T,k);}
   c.fillStyle='#f4f8ff';c.fillRect(-1600,2050,4300,800);
   const p=eo(prog(lt,0,1.6));flyTeam(c,lerp(80,380,p),lerp(1600,820,p)+Math.sin(T*2)*20,.75,T,{rot:-.12*(1-p)});
   for(let i=0;i<4;i++){const q=prog(lt,1.4+i*.6,2.2+i*.6);if(q<=0||q>=1)continue;const gx=lerp(320,((i*240+180-T*120)%2160+2160)%2160-540+150,q),gy=lerp(900,1820,q*q);glowDot(c,gx,gy,70,'#ffe27a',.8);star5(c,gx,gy,18,'#ffd23f',T*5,3);}
   snowFx(c,T,60,.8,.8);}});
// 24 — chaminé apertada
add(4.0,{whip:-1,cam:lt=>({x:300,y:kf(lt,[[0,1300],[4,1350]]),z:kf(lt,[[0,1.25],[4,1.15]])}),
 draw:(c,lt,T)=>{livingRoom(c,T,{fire:0,orn:12,lights:1,gifts:false});
   const fall=lt<.5?eio(prog(lt,0,.5)):1;const sq=lt<.5?1:1+Math.sin(prog(lt,.5,.9)*Math.PI)*.15;
   c.save();c.translate(275,1500);c.scale(1/sq,sq);drawBentoNoel(c,{x:0,y:lerp(-500,0,fall),s:.7,expr:lt>.5&&lt<1.6?'shock':'happy',t:T,armL:lt>2?2.3:.3,armR:lt>2.6?1.4:.3});c.restore();
   if(lt>.5){const p=prog(lt,.5,1.7);for(let i=0;i<14;i++){c.globalAlpha=(1-p)*.8;circ(c,275+(rnd(i)-.5)*500*p,1420-rnd(i+1)*300*p,30+rnd(i+2)*40,'#6a6a78',0);}c.globalAlpha=1;}
   if(lt>2.6){const p=eo(prog(lt,2.6,3.4));gift(c,lerp(420,720,p),lerp(1300,1600,p),110,90,'#e85d8a');}
   cat(c,620,1880,.8,T);if(lt>.6&&lt<1.6)txt(c,'!',600,1560,80,'#fff',OL,10);}});
// 25 — Rio, 40 graus
add(4.0,{whip:1,cam:lt=>({x:540,y:1000,z:1.0}),
 draw:(c,lt,T)=>{const g=c.createLinearGradient(0,-400,0,1300);g.addColorStop(0,'#1a1a5a');g.addColorStop(1,'#ff8a6a');c.fillStyle=g;c.fillRect(-1600,-1600,4300,3000);
   for(let i=0;i<80;i++){c.globalAlpha=.5+.5*Math.sin(T+i);circ(c,rnd(i)*1600-260,rnd(i+3)*700-200,2,'#fff',0);}c.globalAlpha=1;
   c.fillStyle='#3a2a5a';c.beginPath();c.moveTo(-300,1300);c.quadraticCurveTo(100,700,420,1300);c.fill();c.beginPath();c.moveTo(560,1300);c.quadraticCurveTo(850,560,1300,1300);c.fill();
   c.fillStyle='#2a6aa8';c.fillRect(-1600,1300,4300,500);glowDot(c,700,1320,300,'#fff3d0',.4);for(let i=0;i<10;i++){c.fillStyle='rgba(255,255,255,.4)';c.fillRect(((i*170+T*40)%1400)-200,1360+i*40,120,5);}
   c.fillStyle='#f2d49a';c.beginPath();c.moveTo(-1600,1800);c.quadraticCurveTo(540,1700,2700,1800);c.lineTo(2700,3000);c.lineTo(-1600,3000);c.fill();
   for(const px of [80,1000]){c.save();c.translate(px,2000);rr(c,-14,-520,28,520,10);fs(c,'#7a4a2a',5);for(let k=0;k<6;k++){c.save();c.translate(0,-520);c.rotate(k*1.05+Math.sin(T*2)*.08);c.beginPath();c.ellipse(90,0,110,24,0,0,7);fs(c,'#3aa15a',5);c.restore();}c.restore();}
   flyTeam(c,lerp(-200,500,eio(prog(lt,0,3.6))),780+Math.sin(T*2)*30,.8,T,{expr:'shock',sweat:true,armR:.6});
   c.save();c.translate(860,1580);rr(c,-60,-200,120,280,60);fs(c,'#fff',7);rr(c,-20,-170,40,200,20);fs(c,'#eee',4);const h=lerp(60,190,prog(lt,.5,2));rr(c,-14,30-h,28,h,14);fs(c,'#ff3b3b',0);circ(c,0,50,40,'#ff3b3b',6);txt(c,'40°C',0,-250,70,'#ff3b3b',OL,12);c.restore();}});
// 26 — a nevasca volta
add(4.2,{whip:-1,cam:lt=>({x:540,y:900,z:kf(lt,[[0,1.0],[4.2,1.15]]),r:Math.sin(lt*30)*.012}),fx:lt=>({flash:(Math.floor(lt*3)%4===0&&lt%(1/3)<.08)?.35:0,flashCol:'#d8ccff'}),
 draw:(c,lt,T)=>{ocean(c,T);storm(c,lerp(1300,860,prog(lt,0,4.2)),700,700,T,1);snowFx(c,T,140,2.2,1);
   flyTeam(c,lerp(80,320,prog(lt,0,4.2)),800+Math.sin(T*9)*40,.62,T,{rot:Math.sin(T*7)*.1,expr:'scared',sweat:true,armR:.4});
   bubble(c,360,1150,'Ela tá vindo atrás da gente!',prog(lt,1.4,1.6),{size:40,bg:'#d9ffd9'});}});
// 27 — "VAI, PIPOCA!"
add(4.4,{whip:1,cam:lt=>({x:540,y:900,z:kf(lt,[[0,1.2],[2.0,1.3],[2.1,1.0],[4.4,.95]]),r:lt<2?Math.sin(lt*40)*.015:0}),fx:lt=>({flash:lt>2&&lt<2.35?1*(1-prog(lt,2,2.35)):0,flashCol:'#fff3c0'}),
 draw:(c,lt,T)=>{ocean(c,T);const k=1-prog(lt,2.0,3.2);storm(c,700,760,700+prog(lt,2,3.2)*500,T,k);
   if(lt>2){const q=prog(lt,2,4.4);c.save();c.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const a=i/40*6.283;circ(c,700+Math.cos(a)*q*900,760+Math.sin(a)*q*600,10*(1-q)+3,'#ffe27a',0);}c.restore();sparkles(c,600,800,700,T,40,'#ffe27a',1-q*.5);}
   const p=lt<2?prog(lt,0,2)*.3:lerp(.3,1,eo(prog(lt,2,4.4)));flyTeam(c,lerp(100,900,p),lerp(900,620,p),.62,T,{glow:prog(lt,.8,1.8),expr:lt<2?'angry':'happy',armR:2.0});
   txt(c,'VAI, PIPOCA!',540,330,110*eback(prog(lt,.4,.7)),'#ffd23f','#d6303a',16);}});
// 28 — o mundo acendendo
add(4.2,{whip:-1,cam:lt=>({x:540,y:960,z:kf(lt,[[0,.95],[4.2,1.05]])}),
 draw:(c,lt,T)=>{nightSky(c,T,{aurora:.6,moonX:900,moonY:200});globeLights(c,540,700,330,T,prog(lt,0,3.5));
   const a=T*1.6;flyTeam(c,540+Math.cos(a)*470,700+Math.sin(a)*170,.4,T,{rot:Math.cos(a)*.2,nina:false});
   KIDS.forEach((k,i)=>kidVignette(c,[200,540,880][i],[1500,1700,1500][i],prog(lt,.3+i*.5,.7+i*.5),k,i,T,'sleep'));}});
// 29 — hospital: ela acorda
add(4.2,{whip:1,cam:lt=>({x:kf(lt,[[0,540],[4.2,620]]),y:1300,z:kf(lt,[[0,1.0],[4.2,1.12]])}),
 draw:(c,lt,T)=>{hospital(c,T);bed(c,250,1560,1.0,{skin:'#f2c29b',hair:'#c9892e',hs:'short',shirt:'#bfe0f0'},{sleep:true,blanket:'#ffd1e0'});
   const awake=lt>1.4;bed(c,760,1700,1.15,LIA,{sleep:!awake,expr:'happy',blanket:'#c8e6ff'});
   gift(c,250,1480,70,60,'#4aa3df');drawBentoNoel(c,{x:lerp(80,500,eio(prog(lt,0,1.3))),y:1960,s:.85,expr:awake?'shock':'happy',t:T,look:1,walk:lt<1.3?T*5:null});
   bubble(c,760,980,'Papai Noel...?',prog(lt,1.5,1.7)*(lt<2.7?1:0),{size:46,bg:'#fff6dc'});bubble(c,760,980,'Você é pequenininho!',prog(lt,2.8,3.0),{size:46,bg:'#fff6dc'});
   tag(c,760,1240,'Lia, 7 anos','#4aa3df',prog(lt,1.8,2.1));}});
// 30 — a magia falhando
add(4.2,{whip:-1,cam:lt=>({x:430,y:1300,z:kf(lt,[[0,1.15],[4.2,1.3]]),r:Math.sin(lt*25)*.01}),fx:lt=>({ghost:.4*Math.abs(Math.sin(lt*6))}),
 draw:(c,lt,T)=>{hospital(c,T);bed(c,820,1700,1.15,LIA,{expr:'happy',blanket:'#c8e6ff'});
   const B={...BENTO_NOEL,x:430,y:1960,s:.9,expr:'scared',t:T,sweat:true,look:1};person(c,B);suitTrim(c,B);const fl=Math.random()<.35?.15:1;c.save();c.globalAlpha=fl*(.5+.5*Math.abs(Math.sin(T*9)));santaHat(c,B);c.restore();
   for(let i=0;i<10;i++){const p=(T*.6+i/10)%1;c.globalAlpha=(1-p)*.7;circ(c,430+(rnd(i)-.5)*260,1500-p*300,6,'#a8a8b8',0);}c.globalAlpha=1;
   drawNina(c,{x:120,y:1960,s:.7,expr:'scared',t:T,armL:2.4,armR:2.4});bubble(c,280,1000,'Ela te viu! A magia vai sumir!',prog(lt,.3,.5),{size:40,bg:'#d9ffd9'});}});
// 31 — o pedido da Lia
add(5.0,{whip:1,cam:lt=>({x:600,y:1350,z:kf(lt,[[0,1.2],[5,1.35]])}),
 draw:(c,lt,T)=>{hospital(c,T);armchair(c,1000,1900);person(c,{skin:'#c98b5e',hair:'#2a1a14',hs:'bun',shirt:'#e86fa0',pants:'#4a3f6b',x:1000,y:1830,s:.9,blink:true,expr:'sad',lookY:1});
   bed(c,640,1700,1.15,LIA,{expr:lt>2.8?'happyclosed':'sad',blanket:'#c8e6ff'});const B={x:330,y:1960,s:.9,expr:lt>2.8?'happy':'sad',t:T,look:1,armR:lt>2.8?1.5:.3};
   if(lt>3.4)glowDot(c,330,1960-.9*470,320*prog(lt,3.4,4.2),'#ffe27a',.9);drawBentoNoel(c,B);
   bubble(c,640,940,'Eu só queria que a minha',prog(lt,.2,.4)*(lt<2.7?1:0),{size:40,bg:'#fff6dc'});if(lt>.6&&lt<2.7)txt(c,'mãe não ficasse triste...',640,1040,40,OL,OL,0);
   if(lt>2.8){const p=eo(prog(lt,2.8,3.6));c.save();c.translate(lerp(380,980,p),lerp(1500,1560,p));c.rotate(-.1);rr(c,-60,-70,120,140,6);fs(c,'#f2c14b',6);rr(c,-46,-56,92,112,4);fs(c,'#ffe9c4',0);txt(c,'♥',0,0,60,'#e85d8a',OL,0);c.restore();sparkles(c,980,1560,140,T,12,'#ffe27a',p);}
   if(lt>3.4)sparkles(c,330,1520,260,T,24,'#ffe27a',prog(lt,3.4,4));}});
// 32 — o dia nascendo e o saco vazio
add(4.4,{whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1200],[4.4,1150]]),z:kf(lt,[[0,1.0],[4.4,1.06]])}),
 draw:(c,lt,T)=>{nightSky(c,T,{c0:'#1c2050',c1:'#6a4a8a',c2:'#e08a8a'});sun(c,900,1900,90,.5+prog(lt,0,4)*.4);
   drawBentoNoel(c,{x:420,y:1850,s:1.0,expr:lt<1.4?'shock':'sad',t:T,armL:2.6,armR:2.6});
   c.save();c.translate(420,960);c.rotate(Math.PI+Math.sin(T*8)*.1);c.beginPath();c.moveTo(-110,40);c.quadraticCurveTo(-140,-120,-40,-180);c.quadraticCurveTo(40,-200,80,-150);c.quadraticCurveTo(140,-40,90,40);c.closePath();fs(c,'#9a5a3a',7);c.restore();
   for(let i=0;i<5;i++){const p=(T*.8+i/5)%1;c.globalAlpha=1-p;circ(c,400+(rnd(i)-.5)*100,1060+p*200,6,'#d8cfc0',0);}c.globalAlpha=1;
   drawNina(c,{x:830,y:1880,s:.75,expr:'scared',t:T,armR:1.4});envelope(c,930,1480,-.1,1.1,'#dfe8f4');txt(c,'Davi',930,1560,34,'#d6303a',OL,6);
   bubble(c,830,1100,'Falta o Davi!',prog(lt,1.4,1.6),{size:46,bg:'#d9ffd9'});}});
// 33 — só um presente, com o meu nome
add(4.0,{cam:lt=>({x:560,y:1200,z:kf(lt,[[0,1.0],[1.0,1.0],[1.4,1.6],[4,1.7]],eo)}),
 draw:(c,lt,T)=>{nightSky(c,T,{c0:'#1c2050',c1:'#6a4a8a',c2:'#e08a8a'});glowDot(c,560,1200,500,'#ffe27a',.4);sparkles(c,560,1200,300,T,20,'#fff3b0');
   c.save();c.translate(560,1200);c.rotate(-.08+Math.sin(T*2)*.03);gift(c,0,0,240,200,'#d6303a','#ffd23f');rr(c,60,40,160,90,10);fs(c,'#fffaf0',5);txt(c,'PARA:',140,70,26,OL,OL,0);txt(c,'BENTO',140,106,34,'#d6303a',OL,0);c.restore();}});
// 34 — o Davi na janela
add(4.2,{whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1150],[4.2,1250]]),z:kf(lt,[[0,1.0],[4.2,1.25]])}),fx:lt=>({grey:.25}),
 draw:(c,lt,T)=>{nightSky(c,T,{c0:'#1c2050',c1:'#4a4a7a',c2:'#a07a9a'});c.fillStyle='#f0f4ff';c.fillRect(-1600,1700,4300,1200);
   rr(c,160,900,760,800,8);fs(c,'#6a6a7a',8);c.beginPath();c.moveTo(120,910);c.lineTo(540,560);c.lineTo(960,910);c.closePath();fs(c,'#4a4a5a',8);snowMound(c,540,640,500,70);
   rr(c,360,1060,360,360,10);fs(c,'#2a2a3a',8);c.save();c.beginPath();c.rect(360,1060,360,360);c.clip();glowDot(c,600,1300,260,'#ffc860',.6);person(c,{...DAVI,x:500,y:1600,s:.75,expr:'sad',lookY:-.4,armL:1.0});rr(c,590,1280,24,50,4);fs(c,'#fff6dc',3);c.beginPath();c.ellipse(602,1268,7,14,0,0,7);c.fillStyle='#ffd27a';c.fill();c.restore();
   c.lineWidth=12;c.strokeStyle='#4a4a5a';c.strokeRect(360,1060,360,360);c.beginPath();c.moveTo(540,1060);c.lineTo(540,1420);c.stroke();
   drawBentoNoel(c,{x:930,y:2000,s:.9,expr:'sad',t:T,look:-1,armR:1.4});c.save();c.translate(1000,1560);rr(c,-40,-30,80,60,6);fs(c,'#fffaf0',4);txt(c,'BENTO',0,3,20,'#d6303a',OL,0);c.restore();snowFx(c,T,70,.9,.6);}});
// 35 — o presente pro Davi
add(4.4,{whip:-1,cam:lt=>({x:520,y:kf(lt,[[0,1350],[4.4,1300]]),z:kf(lt,[[0,1.1],[4.4,1.3]])}),
 draw:(c,lt,T)=>{c.fillStyle='#4a4a62';c.fillRect(-1600,-1600,4300,4800);c.fillStyle='#3a3a4e';c.fillRect(-1600,1500,4300,1600);glowDot(c,700,1300,500,'#ffc860',.5);
   rr(c,180,1400,560,160,40);fs(c,'#6a5a7a',7);person(c,{...DAVI,x:420,y:1650,s:.8,blink:true,expr:'sad'});rr(c,180,1480,560,120,30);fs(c,'#8a7aa0',7);
   rr(c,690,1350,24,50,4);fs(c,'#fff6dc',3);c.beginPath();c.ellipse(702,1338,7,14,0,0,7);c.fillStyle='#ffd27a';c.fill();
   const p=eio(prog(lt,.4,1.8));gift(c,lerp(900,640,p),lerp(1300,1560,p),150,130,'#d6303a');
   if(lt>2){const q=eback(prog(lt,2,2.4));c.save();c.translate(560,1200);c.scale(q,q);c.rotate(-.05);rr(c,-170,-60,340,120,10);fs(c,'#fffaf0',5);txt(c,'Eu lembrei de você ♥',0,4,32,'#d6303a',OL,0,'Caveat',700);c.restore();}
   drawBentoNoel(c,{x:900,y:1960,s:.95,expr:lt>2.6?'happyclosed':'happy',t:T,look:-1,armL:lt<1.8?1.3:.3});
   if(lt>2.6){const q=(lt*.8)%1;const tx=900-38*.95,ty=1960-.95*380+q*80;c.beginPath();c.moveTo(tx,ty-16);c.quadraticCurveTo(tx+12,ty+6,tx,ty+10);c.quadraticCurveTo(tx-12,ty+6,tx,ty-16);fs(c,'#9fd8ff',4);}}});
// 36 — a cidade inteira acende
add(4.6,{whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1300],[4.6,1100]]),z:kf(lt,[[0,1.15],[4.6,.95]])}),fx:lt=>({flash:lt<.25?.7*(1-lt/.25):0}),
 draw:(c,lt,T)=>{snowTown(c,T,{ground:1750,lit:prog(lt,.6,3.0),aurora:prog(lt,.4,2.5),houseList:[[-200,260,240,'#f4a6a0'],[90,260,280,'#9bd2c8'],[380,300,320,'#f7d488'],[710,260,260,'#b7a6e8'],[1000,280,260,'#f4a6a0']],lampX:-400});
   flyTeam(c,lerp(100,640,eo(prog(lt,.5,4.4))),lerp(1200,700,eo(prog(lt,.5,4.4))),.7,T,{glow:1,sack:1,sackGlow:.9});sparkles(c,540,900,900,T,40,'#ffe27a',1-prog(lt,2,4.6)*.5);}});
// 37 — pouso com o sol nascendo
add(4.2,{whip:-1,cam:lt=>({x:560,y:kf(lt,[[0,1200],[4.2,1400]]),z:kf(lt,[[0,1.0],[4.2,1.1]])}),
 draw:(c,lt,T)=>{const G=1650;snowTown(c,T,{ground:G,houses:false,lampX:1040,c0:'#2a2f6a',c1:'#c87a9a',c2:'#ffc08a',moonY:180});sun(c,820,G-lerp(-40,120,prog(lt,0,4.2)),110,1);fence(c,G+40);
   const p=eio(prog(lt,0,2.4));flyTeam(c,lerp(-300,420,p),lerp(700,1640,p),.7,T,{rot:.15*(1-p),sack:0});if(lt>2.4)snowBurst(c,500,1680,prog(lt,2.4,3.4),24);
   drawNoel(c,{x:900,y:1960,s:1.0,expr:'happy',t:T,look:-1,armL:2.3,armR:2.3,mouth:'open'});}});
// 38 — abraço
add(5.4,{whip:1,cam:lt=>({x:560,y:1300,z:kf(lt,[[0,1.1],[5.4,1.3]])}),
 draw:(c,lt,T)=>{snowTown(c,T,{ground:1650,houses:false,lampX:1040,c0:'#3a5a9a',c1:'#e8a0a0',c2:'#ffd8a0',moonY:-400});sun(c,820,1450,110,1);glowDot(c,560,1400,700,'#ffd0a0',.35);
   const h=eo(prog(lt,.2,1.0));drawNoel(c,{x:lerp(820,660,h),y:1960,s:1.05,expr:'happyclosed',t:T,armL:lerp(.3,1.4,h),noHat:lt>2.8,mouth:'smile'});
   const B={x:lerp(360,470,h),y:1960,s:.85,expr:'happyclosed',t:T,armR:lerp(.3,1.5,h)};if(lt<2.6)drawBentoNoel(c,B);else{person(c,{...BENTO_NOEL,...B});suitTrim(c,B);const q=eio(prog(lt,2.6,3.2));c.save();c.translate(lerp(0,190,q),lerp(0,-140,q));santaHat(c,{...B,flop:.1});c.restore();}
   for(let i=0;i<8;i++){const p=(T*.4+i/8)%1;c.globalAlpha=Math.sin(p*Math.PI);txt(c,'♥',560+(rnd(i)-.5)*400,1350-p*500,40+rnd(i)*30,'#ff6b8a',OL,5);}c.globalAlpha=1;}});
// 39 — manhã: óculos novos
add(4.6,{whip:1,cam:lt=>({x:kf(lt,[[0,600],[4.6,560]]),y:1300,z:kf(lt,[[0,1.0],[4.6,1.2]])}),
 draw:(c,lt,T)=>{livingRoom(c,T,{morning:true,orn:15,lights:1,gifts:lt<1.2});armchair(c,700,1760);
   const open=lt>1.4;const D={...DITA,x:700,y:1700,s:.9,expr:open?'happyclosed':'happy',armL:open?.6:1.1,armR:open?.6:1.1};person(c,D);
   if(!open){c.save();c.translate(700,1440);rr(c,-90,-50,180,100,14);fs(c,'#d6303a',6);rr(c,-12,-50,24,100,0);fs(c,'#ffd23f',0);c.restore();tape(c,D);}
   else{const [hx,hy]=[700,1700-406*.9];glowDot(c,hx,hy,180,'#ffe27a',.6*(1-prog(lt,1.4,3)));c.save();c.translate(hx,hy);c.lineWidth=7;c.strokeStyle='#d9a521';for(const sd of[-1,1]){c.beginPath();c.arc(sd*38*.9,4,36,0,7);c.stroke();}c.restore();
     star5(c,hx+60,hy-40,18*eback(prog(lt,1.5,1.9)),'#fff',T*3,3);if(lt>2.2)tears(c,D,T);sparkles(c,700,1400,300,T,16,'#fff3b0');}
   person(c,{...BENTO,x:330,y:1900,s:.85,expr:'happy',look:1,armR:open?2.4:.3});
   if(open)for(let i=0;i<6;i++){const p=(T*.5+i/6)%1;c.globalAlpha=Math.sin(p*Math.PI);txt(c,'♥',560+(rnd(i)-.5)*400,1250-p*400,40+rnd(i)*30,'#ff6b8a',OL,5);}c.globalAlpha=1;}});
// 40 — o sininho
add(4.4,{whip:-1,cam:lt=>({x:540,y:kf(lt,[[0,1100],[4.4,1000]]),z:kf(lt,[[0,1.0],[4.4,1.1]])}),
 draw:(c,lt,T)=>{livingRoom(c,T,{morning:true,orn:15,lights:1,tree:false});c.fillStyle='rgba(255,240,220,.25)';c.fillRect(-1600,-1600,4300,4800);
   const ring=lt>1.2;const w=ring?Math.sin(T*30)*.35*(1-prog(lt,1.2,3.6)*.5):0;
   c.save();c.translate(540,1300);c.beginPath();c.ellipse(0,140,300,90,0,0,7);fs(c,BENTO.skin,8);c.restore();
   c.save();c.translate(540,1250);c.rotate(w);glowDot(c,0,0,300,'#ffe27a',ring?.8:.4);c.beginPath();c.moveTo(-110,60);c.quadraticCurveTo(-110,-120,0,-130);c.quadraticCurveTo(110,-120,110,60);c.lineTo(130,90);c.lineTo(-130,90);c.closePath();fs(c,'#f2c14b',8);circ(c,0,110,26,'#c9902a',6);rr(c,-20,-170,40,40,12);fs(c,'#d6303a',6);c.restore();
   if(ring)for(let k=0;k<3;k++){const p=((T*1.4)+k/3)%1;c.globalAlpha=1-p;c.lineWidth=8;c.strokeStyle='#ffd23f';c.beginPath();c.arc(540,1250,150+p*300,-2.4,-.7);c.stroke();}c.globalAlpha=1;}});
// 41 — quando o Natal precisa de alguém
add(4.4,{whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1150],[4.4,1050]]),z:kf(lt,[[0,1.1],[4.4,1.0]])}),
 draw:(c,lt,T)=>{nightSky(c,T,{aurora:1});glowDot(c,540,600,500,'#9fe8ff',.2);
   const p=prog(lt,.3,4.4);c.save();c.translate(lerp(-200,1300,p),lerp(500,250,p));c.scale(.35,.35);flyTeam(c,0,0,1,T,{noel:true,nina:false,glow:1});c.restore();
   c.fillStyle='#6a4a8a';c.fillRect(-1600,1200,4300,2000);rr(c,200,900,680,640,20);fs(c,'#1a2050',12,'#fff');
   c.save();c.beginPath();c.roundRect(200,900,680,640,20);c.clip();nightSky(c,T,{aurora:1});const B={...BENTO,x:540,y:1760,s:1.0,expr:'happy',lookY:-.8,armR:2.5};person(c,B);
   const [hx,hy]=hpos(B);c.save();c.translate(hx,hy-30);c.rotate(Math.sin(T*25)*.3);glowDot(c,0,0,120,'#ffe27a',.8);c.beginPath();c.moveTo(-30,16);c.quadraticCurveTo(-30,-32,0,-34);c.quadraticCurveTo(30,-32,30,16);c.lineTo(36,24);c.lineTo(-36,24);c.closePath();fs(c,'#f2c14b',5);c.restore();c.restore();
   c.lineWidth=16;c.strokeStyle='#fff';c.beginPath();c.moveTo(540,900);c.lineTo(540,1540);c.stroke();}});
// 42 — talvez seja a sua vez
add(5.2,{whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1150],[5.2,900]]),z:kf(lt,[[0,1.0],[5.2,.95]])}),fx:lt=>({black:prog(lt,4.4,5.2)}),
 draw:(c,lt,T)=>{snowTown(c,T,{ground:1800,aurora:1,lampX:-400,houseList:[[-120,280,260,'#f4a6a0'],[200,260,240,'#9bd2c8'],[500,300,300,'#f7d488'],[840,280,260,'#b7a6e8']]});
   const p=prog(lt,0,4.8);c.save();c.translate(lerp(-200,1300,p),lerp(700,300,p)+Math.sin(T*2)*20);c.scale(.45,.45);flyTeam(c,0,0,1,T,{glow:1});c.restore();
   starText(c,'Feliz Natal!',540,560,120,T,prog(lt,1.4,2.4));sparkles(c,540,560,400,T,30,'#fff3b0',prog(lt,1.4,2.4));}});
add(1.6,{cam:lt=>({x:540,y:960,z:1}),fx:lt=>({black:1}),draw:(c)=>{c.fillStyle='#000';c.fillRect(-1600,-1600,4300,4800);}});

SC.length=0;{let t=0;for(const s of S){s.a=+t.toFixed(2);t+=s.d;s.b=+t.toFixed(2);delete s.d;SC.push(s);}}
