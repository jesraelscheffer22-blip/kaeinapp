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
  sleigh(c,0,0,1,{sack:o.sack===undefined?2:o.sack,sackGlow:o.sackGlow,rider:cc=>{if(o.nina!==false)drawNina(cc,{x:-150,y:40,s:.5,expr:'happy',t,armL:1.8});drawBentoNoel(cc,{x:40,y:40,s:.6,expr:o.expr||'happy',t,armR:o.armR||1.6,sweat:o.sweat});}});
  c.restore();
  c.save();c.globalCompositeOperation='lighter';for(let i=0;i<34;i++){const p=i/34;const tx=x-(220+p*900)*s*Math.cos(o.rot||0),ty=y-40*s+Math.sin(t*3-p*7)*30-(220+p*900)*s*Math.sin(o.rot||0);c.globalAlpha=(1-p)*.8;circ(c,tx,ty,(1-p)*20*s+3,['#ffe27a','#fff','#9fe8ff'][i%3],0);}c.restore();}

SC.length=0;SC.push(
// 1 — o trenó cai no quintal
{a:0,b:3.6,cam:lt=>lt<2.2?(()=>{const p=ei(prog(lt,0,2.2));return{x:lerp(320,560,p),y:clamp(lerp(150,1620,p)+250,1000,1400),z:1.0,r:-.03};})():({x:560,y:1400,z:kf(lt,[[2.2,1.25],[3.6,1.12]],eo),r:Math.sin(lt*50)*.02*(1-prog(lt,2.2,2.8))}),
 fx:lt=>({flash:lt>2.2&&lt<2.45?.8*(1-prog(lt,2.2,2.45)):0}),
 draw:(c,lt,T)=>{const G=1650;snowTown(c,T,{ground:G,lampX:1040,houseList:[[-60,300,280,'#f4a6a0'],[880,280,260,'#9bd2c8']]});fence(c,G+40);
   if(lt<2.2){const p=ei(prog(lt,0,2.2));const x=lerp(-150,560,p),y=lerp(150,1620,p);const r=lt*5;
     for(let i=0;i<26;i++){const q=i/26;c.globalAlpha=(1-q)*.6;circ(c,x-q*500,y-q*700,(1-q)*30+6,i%2?'#ffe27a':'#d8deef',0);}c.globalAlpha=1;
     reindeer(c,x+200,y-160,.55,{t:T,rot:r*.8,dizzy:true});sleigh(c,x,y,.75,{rot:r,sack:2});}
   else{snowBurst(c,560,1650,prog(lt,2.2,3.2),40);for(let k=0;k<4;k++){const p=(T*.4+k/4)%1;c.globalAlpha=(1-p)*.5;circ(c,520+Math.sin(p*4+k)*30,1500-p*400,30+p*50,'#c8cede',0);}c.globalAlpha=1;
     sleigh(c,560,1640,.75,{rot:.35,sack:2,broken:true});reindeer(c,860,1720,.55,{t:T,dizzy:true,rot:-.2});snowMound(c,560,1720,700,90);
     for(let i=0;i<8;i++){const a=rnd(i)*6.28;const p=prog(lt,2.2,3.4);gift(c,560+Math.cos(a)*p*380,1600-Math.abs(Math.sin(a))*p*260+p*p*200,50,44,SHIRTS[i]);}}}},
// 2 — Bento na janela
{a:3.6,b:6.6,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1150],[3,1200]]),z:kf(lt,[[0,1.05],[3,1.25]])}),
 draw:(c,lt,T)=>{c.fillStyle='#6a4a8a';c.fillRect(-1600,-1600,4300,4800);c.fillStyle='rgba(0,0,0,.12)';for(let y=-400;y<2400;y+=60)c.fillRect(-1600,y,4300,6);
   rr(c,160,560,760,900,20);fs(c,'#ffcf86',12,'#fff');glowDot(c,540,1000,700,'#ffb050',.5);
   c.save();c.beginPath();c.roundRect(160,560,760,900,20);c.clip();xtree(c,820,1460,.5,{t:T,orn:3,lights:0,star:0});
   const Bt={...BENTO,x:520,y:1760,s:1.15,expr:'shock',armL:1.1,armR:1.0};person(c,Bt);teddy(c,600,1520,.9);c.restore();
   c.lineWidth=16;c.strokeStyle='#fff';c.beginPath();c.moveTo(540,560);c.lineTo(540,1460);c.moveTo(160,1010);c.lineTo(920,1010);c.stroke();
   c.fillStyle='rgba(255,255,255,.18)';c.beginPath();c.moveTo(200,600);c.lineTo(330,600);c.lineTo(200,800);c.fill();
   snowMound(c,540,1480,860,60);snowFx(c,T,90,1.1,1);}},
// 3 — Bento e vó Dita
{a:6.6,b:10.4,whip:1,cam:lt=>({x:kf(lt,[[0,460],[3.8,600]]),y:1300,z:kf(lt,[[0,1.0],[3.8,1.08]])}),
 draw:(c,lt,T)=>{livingRoom(c,T,{orn:3,lights:0,star:0,treeS:.62});armchair(c,800,1700);
   person(c,{...DITA,x:800,y:1640,s:.9,expr:'happyclosed',armL:.9,armR:.9});knit(c,800,1330,T);
   person(c,{...BENTO,x:360,y:1860,s:.85,expr:'happy',look:1});teddy(c,250,1840,.6);
   tag(c,360,1000,'Bento, 9 anos','#d6303a',prog(lt,.3,.6));tag(c,800,880,'Vó Dita','#7a5aa8',prog(lt,1.5,1.8));}},
// 4 — a árvore de três bolinhas
{a:10.4,b:14.2,whip:-1,cam:lt=>({x:620,y:kf(lt,[[0,1250],[3.8,1150]]),z:kf(lt,[[0,1.35],[3.8,1.55]])}),
 draw:(c,lt,T)=>{livingRoom(c,T,{tree:false});const n=lt<1.2?1:lt<2.2?2:3;xtree(c,760,1700,1.0,{t:T,orn:n,lights:0,star:0});
   const B={...BENTO,x:420,y:1900,s:.95,expr:'happy',look:1,armR:lerp(.6,1.9,eio(prog(lt,1.8,2.4)))};person(c,B);
   const [hx,hy]=hpos(B);if(lt>1.8&&lt<2.25){circ(c,hx+10,hy+10,18,'#c86ad6',5);}
   for(const [k,t0] of [[0,.2],[1,1.2],[2,2.2]]){const p=prog(lt,t0,t0+.25);if(p>0){c.save();c.translate(760+ORN[k][0],1700+ORN[k][1]-60);c.scale(eback(p),eback(p));txt(c,String(k+1),0,-40,54,'#fff',OL,10);c.restore();}}}},
// 5 — a carta
{a:14.2,b:18.6,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,940],[4.4,1020]]),z:kf(lt,[[0,1.0],[4.4,1.1]]),r:-.02}),
 draw:(c,lt,T)=>{c.fillStyle='#7a4a2a';c.fillRect(-1600,-1600,4300,4800);c.fillStyle='rgba(0,0,0,.12)';for(let y=-400;y<2400;y+=90)c.fillRect(-1600,y,4300,8);glowDot(c,900,300,600,'#ffc860',.5);
   rr(c,860,250,60,140,8);fs(c,'#fff6dc',5);c.beginPath();c.moveTo(890,250);c.quadraticCurveTo(870+Math.sin(T*9)*6,190,890,160+Math.sin(T*7)*6);c.quadraticCurveTo(910,200,890,250);c.fillStyle='#ffd27a';c.fill();
   const L=['Querido Papai Noel,','eu não quero nada','pra mim. Só um','presente pra minha','vó e pras crianças','do hospital. ♥','Bento'];
   letterPaper(c,520,1010,1.12,L,-.03,{write:prog(lt,.2,4.0)});
   const wp=prog(lt,.2,4.0)*L.length,li=Math.min(L.length-1,Math.floor(wp)),fr=wp-li;const px=lerp(130,600,fr)+Math.sin(T*30)*6,py=560+li*85;
   c.save();c.translate(px,py);c.rotate(.6);rr(c,-14,-200,28,200,6);fs(c,'#f2c14b',5);c.beginPath();c.moveTo(-14,0);c.lineTo(0,30);c.lineTo(14,0);c.closePath();fs(c,'#f5d0b0',4);c.restore();circ(c,px+70,py-90,46,BENTO.skin,6);}},
// 6 — a carta voa
{a:18.6,b:22.2,whip:1,cam:lt=>({x:kf(lt,[[0,540],[3.6,640]]),y:kf(lt,[[0,1300],[3.6,700]]),z:1.0}),
 draw:(c,lt,T)=>{nightSky(c,T,{aurora:prog(lt,.8,2.4)});snowHouse(c,300,1900,480,420,'#f4a6a0',1,T,0);snowFx(c,T,60,.9,.7);
   const p=eio(prog(lt,.2,3.4));const x=lerp(640,820,p)+Math.sin(lt*4)*60,y=lerp(1350,250,p);
   for(let i=0;i<30;i++){const q=i/30;c.globalAlpha=(1-q)*.8;circ(c,x-Math.sin(lt*4-q*3)*50,y+q*400,(1-q)*14+3,i%2?'#ffe27a':'#fff',0);}c.globalAlpha=1;
   c.save();c.translate(x,y);c.rotate(Math.sin(lt*5)*.3);rr(c,-70,-46,140,92,8);fs(c,'#fffaf0',6);c.beginPath();c.moveTo(-70,-46);c.lineTo(0,10);c.lineTo(70,-46);c.lineWidth=5;c.strokeStyle=OL;c.stroke();circ(c,0,10,14,'#d6303a',4);c.restore();glowDot(c,x,y,160,'#ffe27a',.5);}},
// 7 — corre pro quintal
{a:22.2,b:25.8,whip:-1,cam:lt=>({x:kf(lt,[[0,360],[3.6,600]]),y:1400,z:1.05}),
 draw:(c,lt,T)=>{const G=1650;snowTown(c,T,{ground:G,lampX:1040,houseList:[[-60,300,280,'#f4a6a0'],[880,280,260,'#9bd2c8']]});fence(c,G+40);
   sleigh(c,760,1640,.75,{rot:.35,sack:2,broken:true});snowMound(c,760,1720,700,90);reindeer(c,1080,1720,.55,{t:T,dizzy:true,rot:-.2});
   const x=lerp(0,420,prog(lt,0,2.4));const B={...BENTO,x,y:1880,s:.9,expr:lt>2.4?'shock':'happy',walk:lt<2.4?T*12:null,look:1,bob:lt<2.4?-Math.abs(Math.sin(T*12))*12:0};person(c,B);
   for(let i=0;i<6;i++){c.globalAlpha=.6;c.beginPath();c.ellipse(x-80-i*90,1900,20,8,0,0,7);c.fillStyle='rgba(120,150,220,.4)';c.fill();}c.globalAlpha=1;}},
// 8 — Papai Noel de verdade (pé torcido)
{a:25.8,b:29.8,whip:1,cam:lt=>({x:560,y:kf(lt,[[0,1300],[4,1250]]),z:kf(lt,[[0,1.0],[4,1.18]])}),
 draw:(c,lt,T)=>{const G=1650;snowTown(c,T,{ground:G,houses:false,lampX:1040});fence(c,G+40);
   const N={x:620,y:1900,s:1.05,expr:lt>1.6?'happy':'sad',sweat:lt<1.6,t:T,armL:.9,armR:.9,lookY:lt<1.6?.6:0,look:lt>1.6?-1:0};drawNoel(c,{...N,mouth:lt>1.6?'smile':null});snowMound(c,620,1960,760,260);
   c.save();c.translate(930,1830);c.rotate(-.5);rr(c,-40,-30,110,70,26);fs(c,'#2a2135',6);c.restore();for(let i=0;i<3;i++){const a=T*4+i*2.1;star5(c,950+Math.cos(a)*70,1760+Math.sin(a)*20,16,'#ffd23f',a,3);}
   bubble(c,620,800,'Ai, ai, ai! Meu pé!',prog(lt,.3,.5)*(lt<1.5?1:0),{size:50});bubble(c,620,800,'Ho... oi, garoto!',prog(lt,1.7,1.9),{size:50});
   person(c,{...BENTO,x:200,y:1960,s:.8,expr:'shock',look:1});reindeer(c,1020,1990,.5,{t:T,dizzy:true,rot:-.1});}},
// 9 — faltam 8 horas
{a:29.8,b:33.8,whip:-1,cam:lt=>({x:540,y:kf(lt,[[0,960],[4,1000]]),z:kf(lt,[[0,1.15],[4,1.0]])}),
 draw:(c,lt,T)=>{nightSky(c,T,{});c.fillStyle='rgba(10,20,60,.35)';c.fillRect(-1600,-1600,4300,4800);
   bigClock(c,540,780,300,4,lerp(0,59,prog(lt,0,4))%60);txt(c,'FALTAM 8 HORAS',540,1270,80,'#fff','#d6303a',14);
   for(let i=0;i<14;i++){const a=i/14*Math.PI*2+T*.3;gift(c,540+Math.cos(a)*420,780+Math.sin(a)*360,60,54,SHIRTS[i%9]);}
   drawNoel(c,{x:540,y:2150,s:1.0,expr:'scared',sweat:true,t:T,armL:2.4,armR:2.4});}},
// 10 — o livro dourado brilha
{a:33.8,b:38.0,whip:1,cam:lt=>({x:540,y:960,z:kf(lt,[[0,.9],[4.2,1.1]])}),
 fx:lt=>({flash:lt>3.3&&lt<3.6?.4*(1-prog(lt,3.3,3.6)):0}),
 draw:(c,lt,T)=>{c.fillStyle='#1a1438';c.fillRect(-1600,-1600,4300,4800);sparkles(c,540,960,700,T,40,'#ffe27a',prog(lt,0,1.5));
   goldBook(c,540,960,1.0,T,{glow:.5+prog(lt,1,3.5),flip:lt<3.2?(lt*3)%1:1,names:lt<3.2?['Sofia ✓','Miguel ✓','Ana Clara ✓','Pedro ✓','Helena ✓']:['Joana ✓','Rafael ✓','Lucas ✓','Maria ✓','Davi ✗']});}},
// 11 — em cima da minha carta
{a:38.0,b:41.6,cam:lt=>({x:kf(lt,[[0,770],[1.8,770],[2.0,540]]),y:kf(lt,[[0,920],[1.8,920],[2.0,1300]]),z:kf(lt,[[0,1.6],[1.8,1.75],[2.0,1.0],[3.6,1.08]])}),
 draw:(c,lt,T)=>{if(lt<1.9){c.fillStyle='#1a1438';c.fillRect(-1600,-1600,4300,4800);goldBook(c,540,960,1.0,T,{glow:1.4,hl:prog(lt,.1,.6)});sparkles(c,770,920,300,T,24,'#fff3b0');}
   else{const G=1650;snowTown(c,T,{ground:G,houses:false,lampX:1040});fence(c,G+40);drawNoel(c,{x:640,y:1900,s:1.05,expr:'happy',t:T,look:-1,mouth:'smile'});snowMound(c,640,1960,760,260);
     c.save();c.translate(460,1500);c.rotate(.2);goldBook(c,0,0,.28,T,{glow:1,hl:1});c.restore();person(c,{...BENTO,x:230,y:1960,s:.85,expr:'shock',look:1});}}},
// 12 — coração do tamanho do meu
{a:41.6,b:45.6,whip:1,cam:lt=>({x:520,y:1300,z:kf(lt,[[0,1.05],[4,1.2]])}),
 draw:(c,lt,T)=>{const G=1650;snowTown(c,T,{ground:G,houses:false,lampX:1040,aurora:.6});fence(c,G+40);
   drawNoel(c,{x:700,y:1950,s:1.05,expr:'happyclosed',t:T,look:-1,armL:1.0,mouth:'smile'});snowMound(c,700,2010,760,240);
   person(c,{...BENTO,x:300,y:1960,s:.9,expr:lt>2?'happy':'sad',look:1,lookY:lt<2?.5:0});
   for(let i=0;i<6;i++){const p=(T*.5+i/6)%1;c.globalAlpha=Math.sin(p*Math.PI);txt(c,'♥',300+(rnd(i)-.5)*200,1450-p*400,40+rnd(i)*30,'#ff6b8a',OL,5);}c.globalAlpha=1;
   bubble(c,640,760,'Quem pede pros outros...',prog(lt,.2,.4)*(lt<2?1:0),{size:48,tail:60});bubble(c,640,760,'...tem um coração enorme!',prog(lt,2.0,2.2),{size:48,tail:60});}},
// 13 — o gorro mágico
{a:45.6,b:49.8,whip:-1,cam:lt=>({x:540,y:kf(lt,[[0,1250],[4.2,1200]]),z:kf(lt,[[0,1.25],[1.6,1.4],[1.7,1.2],[4.2,1.15]],eo)}),
 fx:lt=>({flash:lt>1.6&&lt<1.85?.85*(1-prog(lt,1.6,1.85)):0}),
 draw:(c,lt,T)=>{const G=1650;snowTown(c,T,{ground:G,houses:false,lampX:1040,aurora:1});
   const on=lt>1.6;const B={x:540,y:1900,s:1.0,expr:on?'happy':'shock',t:T,armL:on?2.6:.3,armR:on?2.6:.3,bob:on?-Math.abs(Math.sin(T*5))*20:0};
   if(on){glowDot(c,540,1500,700,'#ffe27a',.5);sparkles(c,540,1400,500,T,30,'#ffe27a');drawBentoNoel(c,B);}
   else{person(c,{...BENTO,...B});const p=eio(prog(lt,.1,1.0));const hx=lerp(980,540,p),hy=lerp(700,1900-410-20,p);c.save();c.translate(hx-540,hy-(1900-410));santaHat(c,{...B,flop:.1});c.restore();
     if(lt>1.0){const q=prog(lt,1.0,1.6);c.save();c.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const a=i*.5+T*8,r=(1-q)*420+40;circ(c,540+Math.cos(a)*r,1550+Math.sin(a)*r*.9-(i*10)*q,8,'#ffe27a',0);}c.restore();}}}},
// 14 — Nina e Pipoca
{a:49.8,b:54.0,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1350],[4.2,1300]]),z:kf(lt,[[0,1.0],[4.2,1.1]])}),
 draw:(c,lt,T)=>{const G=1650;snowTown(c,T,{ground:G,houses:false,lampX:1040});fence(c,G+40);
   const fix=prog(lt,2.2,3.2);sleigh(c,640,1680,.7,{rot:lerp(.35,0,eo(fix)),sack:2,broken:fix<.5});if(lt>2.2)sparkles(c,640,1550,300,T,24,'#ffe27a',1-fix*.5);
   const ny=1880-Math.abs(Math.sin(prog(lt,0,.8)*Math.PI))*300;drawNina(c,{x:lerp(700,820,prog(lt,0,.8)),y:ny,s:.75,expr:'happy',t:T,armR:1.5,armL:2.4});
   bubble(c,860,1080,'Bora, chefe!',prog(lt,.8,1.0),{size:46,bg:'#d9ffd9'});
   reindeer(c,410,1960,.62,{t:T,lick:lt>1.2&&lt<2.6,blink:lt>1.2&&lt<2.6,flip:true});drawBentoNoel(c,{x:170,y:1960,s:.78,expr:lt>1.2&&lt<2.6?'happyclosed':'happy',t:T,look:1});
   tag(c,820,820,'Nina','#2f8f4a',prog(lt,.4,.7));tag(c,410,1450,'Pipoca','#b07842',prog(lt,1.3,1.6));}},
// 15 — decolagem e a cidade
{a:54.0,b:58.2,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1100],[4.2,950]]),z:1.0}),
 draw:(c,lt,T)=>{nightSky(c,T,{aurora:.5});for(let k=0;k<9;k++){const x=((k*240-T*120)%2160+2160)%2160-540;snowHouse(c,x,2050,200,180,['#f4a6a0','#9bd2c8','#f7d488','#b7a6e8'][k%4],1,T,k);}
   c.fillStyle='#f4f8ff';c.fillRect(-1600,2050,4300,800);
   const p=eo(prog(lt,0,1.6));flyTeam(c,lerp(80,380,p),lerp(1600,820,p)+Math.sin(T*2)*20,.75,T,{rot:-.12*(1-p)});
   for(let i=0;i<4;i++){const q=prog(lt,1.4+i*.6,2.2+i*.6);if(q<=0||q>=1)continue;const gx=lerp(320,((i*240+180-T*120)%2160+2160)%2160-540+150,q),gy=lerp(900,1820,q*q);glowDot(c,gx,gy,70,'#ffe27a',.8);star5(c,gx,gy,18,'#ffd23f',T*5,3);}
   snowFx(c,T,60,.8,.8);}},
// 16 — chaminé apertada
{a:58.2,b:62.6,whip:-1,cam:lt=>({x:300,y:kf(lt,[[0,1300],[4.4,1350]]),z:kf(lt,[[0,1.25],[4.4,1.15]])}),
 draw:(c,lt,T)=>{livingRoom(c,T,{fire:0,orn:12,lights:1,gifts:false});
   const fall=lt<.5?eio(prog(lt,0,.5)):1;const sq=lt<.5?1:1+Math.sin(prog(lt,.5,.9)*Math.PI)*.15;
   c.save();c.translate(275,1500);c.scale(1/sq,sq);drawBentoNoel(c,{x:0,y:lerp(-500,0,fall),s:.7,expr:lt>.5&&lt<1.6?'shock':'happy',t:T,armL:lt>2?2.3:.3,armR:lt>2.6?1.4:.3});c.restore();
   if(lt>.5){const p=prog(lt,.5,1.7);for(let i=0;i<14;i++){c.globalAlpha=(1-p)*.8;circ(c,275+(rnd(i)-.5)*500*p,1420-rnd(i+1)*300*p,30+rnd(i+2)*40,'#6a6a78',0);}c.globalAlpha=1;}
   if(lt>2.6){const p=eo(prog(lt,2.6,3.4));gift(c,lerp(420,720,p),lerp(1300,1600,p),110,90,'#e85d8a');}
   cat(c,620,1880,.8,T);if(lt>.6&&lt<1.6)txt(c,'!',600,1560,80,'#fff',OL,10);}},
// 17 — Rio, 40 graus
{a:62.6,b:67.0,whip:1,cam:lt=>({x:540,y:1000,z:1.0}),
 draw:(c,lt,T)=>{const g=c.createLinearGradient(0,-400,0,1300);g.addColorStop(0,'#1a1a5a');g.addColorStop(1,'#ff8a6a');c.fillStyle=g;c.fillRect(-1600,-1600,4300,3000);
   for(let i=0;i<80;i++){c.globalAlpha=.5+.5*Math.sin(T+i);circ(c,rnd(i)*1600-260,rnd(i+3)*700-200,2,'#fff',0);}c.globalAlpha=1;
   c.fillStyle='#3a2a5a';c.beginPath();c.moveTo(-300,1300);c.quadraticCurveTo(100,700,420,1300);c.fill();c.beginPath();c.moveTo(560,1300);c.quadraticCurveTo(850,560,1300,1300);c.fill();
   c.fillStyle='#2a1a4a';rr(c,836,520,28,120,6);c.fill();rr(c,780,550,140,22,8);c.fill();circ(c,850,505,18,'#2a1a4a',0);
   c.fillStyle='#2a6aa8';c.fillRect(-1600,1300,4300,500);glowDot(c,700,1320,300,'#fff3d0',.4);for(let i=0;i<10;i++){c.fillStyle='rgba(255,255,255,.4)';c.fillRect(((i*170+T*40)%1400)-200,1360+i*40,120,5);}
   c.fillStyle='#f2d49a';c.beginPath();c.moveTo(-1600,1800);c.quadraticCurveTo(540,1700,2700,1800);c.lineTo(2700,3000);c.lineTo(-1600,3000);c.fill();
   for(const px of [80,1000]){c.save();c.translate(px,2000);rr(c,-14,-520,28,520,10);fs(c,'#7a4a2a',5);for(let k=0;k<6;k++){c.save();c.translate(0,-520);c.rotate(k*1.05+Math.sin(T*2)*.08);c.beginPath();c.ellipse(90,0,110,24,0,0,7);fs(c,'#3aa15a',5);c.restore();}c.restore();}
   flyTeam(c,lerp(-200,500,eio(prog(lt,0,3.6))),780+Math.sin(T*2)*30,.8,T,{expr:'shock',sweat:true,armR:.6});
   c.save();c.translate(860,1580);rr(c,-60,-200,120,280,60);fs(c,'#fff',7);rr(c,-20,-170,40,200,20);fs(c,'#eee',4);const h=lerp(60,190,prog(lt,.5,2));rr(c,-14,30-h,28,h,14);fs(c,'#ff3b3b',0);circ(c,0,50,40,'#ff3b3b',6);txt(c,'40°C',0,-250,70,'#ff3b3b',OL,12);c.restore();}},
// 18 — o mundo dormindo
{a:67.0,b:71.2,whip:-1,cam:lt=>({x:540,y:960,z:kf(lt,[[0,.95],[4.2,1.05]])}),
 draw:(c,lt,T)=>{nightSky(c,T,{aurora:.6,moonX:900,moonY:200});const R=330;glowDot(c,540,760,560,'#9fd8ff',.5);circ(c,540,760,R,'#3a7ad6',8);c.save();c.beginPath();c.arc(540,760,R,0,7);c.clip();
   for(let i=0;i<7;i++){const x=540+((rnd(i)*900+T*60)%900)-450,y=760+(rnd(i+3)-.5)*520;c.fillStyle='#5ac06a';c.beginPath();c.ellipse(x,y,90+rnd(i)*80,60+rnd(i+1)*50,rnd(i)*3,0,7);c.fill();}
   c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.ellipse(540,760-R+20,220,40,0,0,7);c.fill();c.restore();
   const a=T*1.6;flyTeam(c,540+Math.cos(a)*470,760+Math.sin(a)*170,.4,T,{rot:Math.cos(a)*.2,nina:false});
   const kids=[[200,1500,BENTO,'#f7d488'],[540,1680,LIA,'#c8e6ff'],[880,1500,DAVI,'#ffd1e0']];kids.forEach(([x,y,k,bl],i)=>{const p=prog(lt,.3+i*.5,.7+i*.5);if(p<=0)return;c.save();c.translate(x,y);c.scale(eback(p),eback(p));circ(c,0,0,170,'#24306a',8);c.save();c.beginPath();c.arc(0,0,165,0,7);c.clip();bed(c,40,60,.75,{...k,hair:HAIRS[i+1],skin:SKINS[i]},{sleep:true,blanket:bl});c.restore();
     txt(c,'z',100,-90-Math.sin(T*2+i)*10,40,'#fff',OL,6);txt(c,'z',130,-130-Math.sin(T*2+i)*10,30,'#fff',OL,5);c.restore();});}},
// 19 — hospital: "você é pequenininho!"
{a:71.2,b:75.6,whip:1,cam:lt=>({x:kf(lt,[[0,540],[4.4,620]]),y:1300,z:kf(lt,[[0,1.0],[4.4,1.12]])}),
 draw:(c,lt,T)=>{hospital(c,T);bed(c,250,1560,1.0,{...SKINS&&{skin:'#f2c29b'},hair:'#c9892e',hs:'short',shirt:'#bfe0f0'},{sleep:true,blanket:'#ffd1e0'});
   const awake=lt>1.4;bed(c,760,1700,1.15,LIA,{sleep:!awake,expr:awake?'happy':'happy',blanket:'#c8e6ff'});
   gift(c,250,1480,70,60,'#4aa3df');drawBentoNoel(c,{x:lerp(80,500,eio(prog(lt,0,1.3))),y:1960,s:.85,expr:awake?'shock':'happy',t:T,look:1,walk:lt<1.3?T*5:null,armR:lt>2.6?2.3:.4});
   bubble(c,760,980,'Papai Noel...?',prog(lt,1.5,1.7)*(lt<2.6?1:0),{size:46,bg:'#fff6dc'});bubble(c,760,980,'Você é pequenininho!',prog(lt,2.7,2.9),{size:46,bg:'#fff6dc'});}},
// 20 — o pedido da Lia
{a:75.6,b:80.0,whip:-1,cam:lt=>({x:600,y:1350,z:kf(lt,[[0,1.2],[4.4,1.35]])}),
 draw:(c,lt,T)=>{hospital(c,T);armchair(c,1000,1900);person(c,{skin:'#c98b5e',hair:'#2a1a14',hs:'bun',shirt:'#e86fa0',pants:'#4a3f6b',x:1000,y:1830,s:.9,blink:true,expr:'sad',lookY:1});
   bed(c,640,1700,1.15,LIA,{expr:lt>2.6?'happyclosed':'sad',blanket:'#c8e6ff'});drawBentoNoel(c,{x:330,y:1960,s:.9,expr:lt>2.6?'happy':'sad',t:T,look:1,armR:lt>2.6?1.5:.3});
   bubble(c,640,940,'Eu só queria que a minha',prog(lt,.2,.4)*(lt<2.5?1:0),{size:40,bg:'#fff6dc'});if(lt>.6&&lt<2.5)txt(c,'mãe não ficasse triste...',640,1040,40,OL,OL,0);
   if(lt>2.6){const p=eo(prog(lt,2.6,3.4));c.save();c.translate(lerp(380,980,p),lerp(1500,1560,p));c.rotate(-.1);rr(c,-60,-70,120,140,6);fs(c,'#f2c14b',6);rr(c,-46,-56,92,112,4);fs(c,'#ffe9c4',0);txt(c,'♥',0,0,60,'#e85d8a',OL,0);c.restore();sparkles(c,980,1560,140,T,12,'#ffe27a',p);}}},
// 21 — o saco vazio
{a:80.0,b:84.2,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1200],[4.2,1150]]),z:kf(lt,[[0,1.0],[2.8,1.05],[3.0,1.7]],eo)}),
 draw:(c,lt,T)=>{nightSky(c,T,{});c.fillStyle='rgba(10,10,40,.3)';c.fillRect(-1600,-1600,4300,4800);
   const B={x:420,y:1850,s:1.0,expr:lt<1.4?'shock':'sad',t:T,armL:2.6,armR:2.6};drawBentoNoel(c,B);
   c.save();c.translate(420,960);c.rotate(Math.PI+Math.sin(T*8)*.1);c.beginPath();c.moveTo(-110,40);c.quadraticCurveTo(-140,-120,-40,-180);c.quadraticCurveTo(40,-200,80,-150);c.quadraticCurveTo(140,-40,90,40);c.closePath();fs(c,'#9a5a3a',7);c.restore();
   for(let i=0;i<5;i++){const p=(T*.8+i/5)%1;c.globalAlpha=1-p;circ(c,400+(rnd(i)-.5)*100,1060+p*200,6,'#d8cfc0',0);}c.globalAlpha=1;
   drawNina(c,{x:830,y:1880,s:.75,expr:'scared',t:T,armR:1.4});c.save();c.translate(930,1500);rr(c,-60,-80,120,160,8);fs(c,'#fffaf0',5);txt(c,'Davi ✗',0,-20,30,'#d6303a',OL,0);c.restore();
   bubble(c,830,1100,'Falta só o Davi!',prog(lt,.6,.8),{size:44,bg:'#d9ffd9'});
   if(lt>2.8){c.save();c.translate(560,1200);c.rotate(-.08);gift(c,0,0,240,200,'#d6303a','#ffd23f');rr(c,60,40,160,90,10);fs(c,'#fffaf0',5);txt(c,'PARA:',140,70,26,OL,OL,0);txt(c,'BENTO',140,106,34,'#d6303a',OL,0);c.restore();}}},
// 22 — a casa do Davi
{a:84.2,b:88.6,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1150],[4.4,1250]]),z:kf(lt,[[0,1.0],[4.4,1.25]])}),
 fx:lt=>({grey:.25}),
 draw:(c,lt,T)=>{nightSky(c,T,{c2:'#2a3566'});c.fillStyle='#f0f4ff';c.fillRect(-1600,1700,4300,1200);
   rr(c,160,900,760,800,8);fs(c,'#6a6a7a',8);c.beginPath();c.moveTo(120,910);c.lineTo(540,560);c.lineTo(960,910);c.closePath();fs(c,'#4a4a5a',8);snowMound(c,540,640,500,70);
   rr(c,360,1060,360,360,10);fs(c,'#2a2a3a',8);c.save();c.beginPath();c.rect(360,1060,360,360);c.clip();glowDot(c,600,1300,260,'#ffc860',.6);person(c,{...DAVI,x:500,y:1600,s:.75,expr:'sad',lookY:-.4,armL:1.0});rr(c,590,1280,24,50,4);fs(c,'#fff6dc',3);c.beginPath();c.ellipse(602,1268,7,14,0,0,7);c.fillStyle='#ffd27a';c.fill();c.restore();
   c.lineWidth=12;c.strokeStyle='#4a4a5a';c.strokeRect(360,1060,360,360);c.beginPath();c.moveTo(540,1060);c.lineTo(540,1420);c.stroke();
   drawBentoNoel(c,{x:930,y:2000,s:.9,expr:'sad',t:T,look:-1,armR:1.4});c.save();c.translate(1000,1560);rr(c,-40,-30,80,60,6);fs(c,'#fffaf0',4);txt(c,'BENTO',0,3,20,'#d6303a',OL,0);c.restore();
   snowFx(c,T,70,.9,.6);}},
// 23 — o presente pro Davi
{a:88.6,b:92.8,whip:-1,cam:lt=>({x:520,y:kf(lt,[[0,1350],[4.2,1300]]),z:kf(lt,[[0,1.1],[4.2,1.3]])}),
 draw:(c,lt,T)=>{c.fillStyle='#4a4a62';c.fillRect(-1600,-1600,4300,4800);c.fillStyle='#3a3a4e';c.fillRect(-1600,1500,4300,1600);glowDot(c,700,1300,500,'#ffc860',.5);
   rr(c,180,1400,560,160,40);fs(c,'#6a5a7a',7);person(c,{...DAVI,x:420,y:1650,s:.8,blink:true,expr:'sad'});rr(c,180,1480,560,120,30);fs(c,'#8a7aa0',7);
   rr(c,690,1350,24,50,4);fs(c,'#fff6dc',3);c.beginPath();c.ellipse(702,1338,7,14,0,0,7);c.fillStyle='#ffd27a';c.fill();
   const p=eio(prog(lt,.4,1.8));gift(c,lerp(900,640,p),lerp(1300,1560,p),150,130,'#d6303a');
   drawBentoNoel(c,{x:900,y:1960,s:.95,expr:lt>2?'happyclosed':'happy',t:T,look:-1,armL:lt<1.8?1.3:.3});
   if(lt>2){const q=(lt*.8)%1;const tx=900-38*.95,ty=1960-.95*380+q*80;c.beginPath();c.moveTo(tx,ty-16);c.quadraticCurveTo(tx+12,ty+6,tx,ty+10);c.quadraticCurveTo(tx-12,ty+6,tx,ty-16);fs(c,'#9fd8ff',4);}}},
// 24 — a cidade inteira acende
{a:92.8,b:97.4,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1300],[4.6,1100]]),z:kf(lt,[[0,1.15],[4.6,.95]])}),
 fx:lt=>({flash:lt<.25?.7*(1-lt/.25):0}),
 draw:(c,lt,T)=>{snowTown(c,T,{ground:1750,lit:prog(lt,.6,3.0),aurora:prog(lt,.4,2.5),houseList:[[-200,260,240,'#f4a6a0'],[90,260,280,'#9bd2c8'],[380,300,320,'#f7d488'],[710,260,260,'#b7a6e8'],[1000,280,260,'#f4a6a0']],lampX:-400});
   flyTeam(c,lerp(100,640,eo(prog(lt,.5,4.4))),lerp(1200,700,eo(prog(lt,.5,4.4))),.7,T,{glow:1,sack:1,sackGlow:.9});
   sparkles(c,540,900,900,T,40,'#ffe27a',1-prog(lt,2,4.6)*.5);}},
// 25 — volta no último minuto
{a:97.4,b:101.6,whip:-1,cam:lt=>({x:560,y:kf(lt,[[0,1200],[4.2,1400]]),z:kf(lt,[[0,1.0],[4.2,1.1]])}),
 draw:(c,lt,T)=>{const G=1650;snowTown(c,T,{ground:G,houses:false,lampX:1040,c0:'#2a2f6a',c1:'#a86a9a',c2:'#ffb08a',moonY:180});fence(c,G+40);
   const p=eio(prog(lt,0,2.4));flyTeam(c,lerp(-300,420,p),lerp(700,1640,p),.7,T,{rot:.15*(1-p),sack:0});
   if(lt>2.4)snowBurst(c,500,1680,prog(lt,2.4,3.4),24);
   drawNoel(c,{x:900,y:1960,s:1.0,expr:'happy',t:T,look:-1,armL:2.3,armR:2.3,mouth:'open'});}},
// 26 — abraço: "nunca foi sobre ganhar"
{a:101.6,b:106.0,whip:1,cam:lt=>({x:560,y:1300,z:kf(lt,[[0,1.1],[4.4,1.3]])}),
 draw:(c,lt,T)=>{const G=1650;snowTown(c,T,{ground:G,houses:false,lampX:1040,c0:'#3a3f7a',c1:'#c87a9a',c2:'#ffc89a',moonY:160});glowDot(c,560,1400,700,'#ffd0a0',.35);
   const h=eo(prog(lt,.2,1.0));drawNoel(c,{x:lerp(820,660,h),y:1960,s:1.05,expr:'happyclosed',t:T,armL:lerp(.3,1.4,h),noHat:lt>2.6,mouth:'smile'});
   const hatOn=lt<2.4;const B={x:lerp(360,470,h),y:1960,s:.85,expr:'happyclosed',t:T,armR:lerp(.3,1.5,h)};if(hatOn)drawBentoNoel(c,B);else{person(c,{...BENTO_NOEL,...B});suitTrim(c,B);const q=eio(prog(lt,2.4,3.0));c.save();c.translate(lerp(0,190,q),lerp(0,-140,q));santaHat(c,{...B,flop:.1});c.restore();}
   for(let i=0;i<8;i++){const p=(T*.4+i/8)%1;c.globalAlpha=Math.sin(p*Math.PI);txt(c,'♥',560+(rnd(i)-.5)*400,1350-p*500,40+rnd(i)*30,'#ff6b8a',OL,5);}c.globalAlpha=1;}},
// 27 — manhã: o presente da vó
{a:106.0,b:110.4,whip:1,cam:lt=>({x:kf(lt,[[0,600],[4.4,520]]),y:1300,z:kf(lt,[[0,1.0],[4.4,1.12]])}),
 draw:(c,lt,T)=>{livingRoom(c,T,{morning:true,orn:15,lights:1,gifts:lt<1.2});armchair(c,700,1760);
   const open=lt>1.2;person(c,{...DITA,x:700,y:1700,s:.9,expr:open?'happyclosed':'happy',armL:open?1.6:.9,armR:open?1.6:.9});
   if(open){c.save();c.translate(700,1700-.9*250);c.beginPath();c.moveTo(-120,-60);c.quadraticCurveTo(0,20,120,-60);c.lineTo(110,40);c.quadraticCurveTo(0,90,-110,40);c.closePath();fs(c,'#d6303a',6);c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=4;for(let k=-90;k<100;k+=30){c.beginPath();c.moveTo(k,-30);c.lineTo(k,40);c.stroke();}c.restore();sparkles(c,700,1450,300,T,16,'#fff3b0');}
   person(c,{...BENTO,x:330,y:1900,s:.85,expr:'happy',look:1,armR:open?2.4:.3});
   for(let i=0;i<6;i++){const p=(T*.5+i/6)%1;if(!open)break;c.globalAlpha=Math.sin(p*Math.PI);txt(c,'♥',560+(rnd(i)-.5)*400,1250-p*400,40+rnd(i)*30,'#ff6b8a',OL,5);}c.globalAlpha=1;}},
// 28 — o sininho que toca sozinho
{a:110.4,b:114.8,whip:-1,cam:lt=>({x:540,y:kf(lt,[[0,1100],[4.4,1000]]),z:kf(lt,[[0,1.0],[4.4,1.1]])}),
 draw:(c,lt,T)=>{livingRoom(c,T,{morning:true,orn:15,lights:1,tree:false});c.fillStyle='rgba(255,240,220,.25)';c.fillRect(-1600,-1600,4300,4800);
   const ring=lt>1.2;const w=ring?Math.sin(T*30)*.35*(1-prog(lt,1.2,3.6)*.5):0;
   c.save();c.translate(540,1300);c.beginPath();c.ellipse(0,140,300,90,0,0,7);fs(c,BENTO.skin,8);c.restore();
   c.save();c.translate(540,1250);c.rotate(w);glowDot(c,0,0,300,'#ffe27a',ring?.8:.4);c.beginPath();c.moveTo(-110,60);c.quadraticCurveTo(-110,-120,0,-130);c.quadraticCurveTo(110,-120,110,60);c.lineTo(130,90);c.lineTo(-130,90);c.closePath();fs(c,'#f2c14b',8);circ(c,0,110,26,'#c9902a',6);rr(c,-20,-170,40,40,12);fs(c,'#d6303a',6);c.restore();
   if(ring)for(let k=0;k<3;k++){const p=((T*1.4)+k/3)%1;c.globalAlpha=1-p;c.lineWidth=8;c.strokeStyle='#ffd23f';c.beginPath();c.arc(540,1250,150+p*300,-2.4,-.7);c.stroke();c.beginPath();c.arc(540,1250,150+p*300,-2.4-1.6,-.7-3.2+.7);c.stroke();}c.globalAlpha=1;
   if(lt>2.6){const p=prog(lt,2.6,4.4);c.save();c.translate(lerp(640,940,p),lerp(470,360,p));c.scale(.18,.18);c.globalAlpha=.85;flyTeam(c,0,0,1,T,{});c.restore();}}},
// 29 — olha pro céu
{a:114.8,b:119.4,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1150],[4.6,900]]),z:kf(lt,[[0,1.0],[4.6,.95]])}),
 fx:lt=>({black:prog(lt,4.0,4.6)}),
 draw:(c,lt,T)=>{snowTown(c,T,{ground:1800,aurora:1,lampX:-400,houseList:[[-120,280,260,'#f4a6a0'],[200,260,240,'#9bd2c8'],[500,300,300,'#f7d488'],[840,280,260,'#b7a6e8']]});
   const p=prog(lt,0,4.4);c.save();c.translate(lerp(-200,1300,p),lerp(700,300,p)+Math.sin(T*2)*20);c.scale(.45,.45);flyTeam(c,0,0,1,T,{glow:1});c.restore();
   starText(c,'Feliz Natal!',540,560,120,T,prog(lt,1.4,2.4));sparkles(c,540,560,400,T,30,'#fff3b0',prog(lt,1.4,2.4));}},
// 30 — preto
{a:119.4,b:121.0,cam:lt=>({x:540,y:960,z:1}),fx:lt=>({black:1}),draw:(c)=>{c.fillStyle='#000';c.fillRect(-1600,-1600,4300,4800);}}
);
