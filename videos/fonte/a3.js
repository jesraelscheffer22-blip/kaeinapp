// A Troca – Parte 3 (final)
const COP={skin:'#c98b5e',hair:'#1f1a1a',hs:'short',shirt:'#2a4a8a',pants:'#1f2f5a'};
function cap(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.arc(0,-470,100,Math.PI,0);fs(c,'#1f2f5a',6);rr(c,-120,-480,240,30,10);fs(c,'#16224a',6);circ(c,0,-520,14,'#f2c14b',4);c.restore();}
function scar(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.lineWidth=6;c.strokeStyle='#d96a7a';c.beginPath();c.moveTo(0,-310);c.lineTo(0,-250);c.stroke();for(let i=0;i<4;i++){c.beginPath();c.moveTo(-10,-302+i*15);c.lineTo(10,-302+i*15);c.stroke();}c.restore();}
function letter(c,x,y,s,lines,rot=-.03){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);rr(c,-380,-500,760,1000,6);fs(c,'#fdf6e3',8);
  c.strokeStyle='#e0d2b0';c.lineWidth=3;for(let yy=-400;yy<460;yy+=70){c.beginPath();c.moveTo(-330,yy);c.lineTo(330,yy);c.stroke();}
  lines.forEach((l,i)=>txt(c,l,0,-420+i*80,52,'#3a2a5a',OL,0,'Caveat',700));c.restore();}
function ballroom(c,t){mansionRoom(c,t,'#f3e6d8');
  rr(c,100,320,880,120,20);fs(c,'#e85d4a',8);txt(c,'FELIZ 13 ANOS, VALENTINA',540,382,52,'#fff',OL,0);
  for(let i=0;i<9;i++){const x=40+i*125,y=560+Math.sin(t*2+i)*14;c.lineWidth=3;c.strokeStyle=OL;c.beginPath();c.moveTo(x,y+60);c.lineTo(x,y+200);c.stroke();c.beginPath();c.ellipse(x,y,44,58,0,0,7);fs(c,['#ff6b8a','#ffd23f','#8ac6f2','#b48af2'][i%4],6);}
  rr(c,60,1260,960,90,10);fs(c,'#b5703c',8);rr(c,60,1350,960,300,0);fs(c,'#8a4a2a',8);
  for(let i=0;i<8;i++){if(rnd(Math.floor(t*6)+i*13)>.85){c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.arc(80+i*130,1500,26,0,7);c.fill();}}}
function crowd(c,t,gasp=0){for(let i=0;i<8;i++){const x=-40+i*160,y=1980+(i%2)*40;person(c,{x,y,s:.85,hs:['short','bun','long','spiky','short','long','bun','bald'][i],hair:['#1f1a1a','#c9892e','#7a4a2a','#2a1a14','#4a2f22','#1f1a1a','#3a2418','#ccc'][i],skin:['#f2c29b','#c98b5e','#8d5a3b','#e8b48c'][i%4],shirt:['#2a2a3a','#8a2a4a','#2a4a6a','#3a3a3a'][i%4],back:true});}}

SC.length=0;SC.push(
 // hook: Bia knew
 {a:0,b:3.5,cam:lt=>({x:540,y:kf(lt,[[0,1150],[3.5,1080]]),z:kf(lt,[[0,1.2],[3.5,1.6]],eio)}),fx:lt=>({red:.12+.05*Math.sin(lt*6)}),
  draw:(c,lt,T)=>{c.fillStyle='#1a1028';c.fillRect(-1000,-1000,3200,3200);const sp=c.createRadialGradient(540,1100,40,540,1100,700);sp.addColorStop(0,'rgba(255,120,140,.35)');sp.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=sp;c.fillRect(-1000,-1000,3200,3200);
    person(c,{...BIA,x:540,y:1760,s:1.2,expr:lt<1.6?'smirk':'sad',lookY:lt<1.6?0:1,armL:1.1,armR:1.1});
    c.save();c.translate(540,1420);c.rotate(.05);rr(c,-120,-70,240,140,6);fs(c,'#fdf6e3',6);txt(c,'carta',0,0,50,'#3a2a5a',OL,0,'Caveat',700);c.restore();}},
 // Maya hurt
 {a:3.5,b:6.2,cam:lt=>({x:540,y:1180,z:kf(lt,[[0,1.6],[2.7,1.85]])}),fx:lt=>({grey:.6}),
  draw:(c,lt,T)=>{c.fillStyle='#2a2f3d';c.fillRect(-1000,-1000,3200,3200);person(c,{...MAYA,x:540,y:1700,s:1.2,expr:'sad',lookY:.6});
    const p=(lt*.8)%1;const tx=540-44,ty=1700-492+36+p*110;c.beginPath();c.moveTo(tx,ty-18);c.quadraticCurveTo(tx+14,ty+8,tx,ty+12);c.quadraticCurveTo(tx-14,ty+8,tx,ty-18);fs(c,'#9fd8ff',4);}},
 {a:6.2,b:8.4,cam:lt=>({x:540,y:900,z:kf(lt,[[0,1.05],[2.2,1]])}),draw:()=>{},post:(c,lt)=>titleCard(c,lt,'PARTE 3','a verdade')},
 // Ricardo catches her
 {a:8.4,b:12.0,whip:1,cam:lt=>({x:kf(lt,[[0,540],[3.6,640]]),y:1200,z:kf(lt,[[0,1.0],[3.6,1.2]])}),
  draw:(c,lt,T)=>{office(c,T,.55);const w=eo(prog(lt,.3,1.6));
    person(c,{...RICARDO,x:lerp(1100,760,w),y:1800,s:1.1,expr:'angry',look:-1,walk:w<1?T*8:null,armL:lerp(.2,1.3,prog(lt,1.6,2.2))});suit(c,lerp(1100,760,w),1800,1.1);
    person(c,{...MAYA,shirt:VAL.shirt,x:360,y:1820,s:1.0,expr:'scared',look:1,sweat:true});}},
 // threat
 {a:12.0,b:15.8,cam:lt=>({x:640,y:kf(lt,[[0,1150],[3.8,1100]]),z:kf(lt,[[0,1.6],[3.8,2.0]]),r:-.05}),fx:lt=>({red:.18,grey:.3}),
  draw:(c,lt,T)=>{office(c,T,.6);person(c,{...RICARDO,x:640,y:1800,s:1.1,expr:'angry',look:-1,lookY:.4});suit(c,640,1800,1.1);
    const p=eback(prog(lt,.3,.6));if(p>0){c.save();c.translate(640,900);c.scale(p*.85,p*.85);rr(c,-280,-90,560,180,40);fs(c,'#2a0a12',7,'#ff3b55');txt(c,'Se contar...',0,-28,48,'#fff',OL,0);txt(c,'sua mãe perde TUDO.',0,30,46,'#ff3b55',OL,0);c.restore();}}},
 // run to Bia's
 {a:15.8,b:19.8,whip:1,cam:lt=>({x:kf(lt,[[0,300],[4,700]]),y:1200,z:1.15}),
  draw:(c,lt,T)=>{street(c,{t:T,sky0:'#2a3352',sky1:'#4a5578'});c.fillStyle='rgba(8,12,38,.45)';c.fillRect(-1500,-1500,4500,4000);
    const x=lerp(100,640,prog(lt,0,2.4));person(c,{...MAYA,shirt:VAL.shirt,x,y:1700,s:1.0,expr:'sad',walk:T*14,bob:-Math.abs(Math.sin(T*14))*14});
    if(lt>2.2){person(c,{...BIA,x:880,y:1680,s:1.0,expr:'sad',look:-1});const p=(lt*.9)%1;const tx=880-38,ty=1680-410+30+p*90;c.beginPath();c.moveTo(tx,ty-16);c.quadraticCurveTo(tx+12,ty+6,tx,ty+10);c.quadraticCurveTo(tx-12,ty+6,tx,ty-16);fs(c,'#9fd8ff',4);}
    rain(c,T,120);}},
 // grandma Célia sick
 {a:19.8,b:24.0,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1150],[4.2,1250]]),z:kf(lt,[[0,1.0],[4.2,1.25]])}),
  draw:(c,lt,T)=>{room(c,{wall:'#d9cbb8',wain:'#b9a68e'});rr(c,620,260,320,380,16);fs(c,'#ffe9b0',10);
    rr(c,40,1300,700,300,30);fs(c,'#9fb0c0',7);rr(c,40,1180,200,160,40);fs(c,'#fff',6);
    person(c,{...CELIA,x:220,y:1700,s:.95,expr:'sad',blink:true,armL:.2,armR:.2});rr(c,40,1420,700,180,30);fs(c,'#c9d4e2',7);
    rr(c,780,1360,200,240,8);fs(c,'#8b5a3c',6);c.save();c.translate(880,1330);c.rotate(-.1);rr(c,-80,-50,160,100,6);fs(c,'#fdf6e3',5);txt(c,'Para Maya',0,0,34,'#3a2a5a',OL,0,'Caveat',700);c.restore();
    person(c,{...BIA,x:820,y:1900,s:1.0,expr:'sad',look:-1});
    if(lt>1.6){const p=eback(prog(lt,1.6,1.9));c.save();c.translate(880,1330);c.scale(p*1.3,p*1.3);c.shadowColor='#ffd27a';c.shadowBlur=30;c.lineWidth=6;c.strokeStyle='#ffd27a';c.strokeRect(-85,-55,170,110);c.restore();c.shadowBlur=0;}}},
 // the letter
 {a:24.0,b:28.2,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,760],[4.2,980]]),z:kf(lt,[[0,1.2],[4.2,1.35]])}),
  draw:(c,lt,T)=>{c.fillStyle='#2a1810';c.fillRect(-1000,-1000,3200,3200);
    const n=Math.min(7,Math.floor(lt/0.5)+1);letter(c,540,960,1.0,['Querida Maya,','me perdoa.','Quando você nasceu,','seu coraçãozinho','era fraco...','',''].slice(0,n));
    if(lt>2.6){const p=eback(prog(lt,2.6,2.9));c.save();c.translate(540,1300);c.scale(p,p);txt(c,'💔',0,0,140,'#fff',OL,0);c.restore();}}},
 // Ricardo didn't want sick heir
 {a:28.2,b:32.2,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1150],[4,1100]]),z:kf(lt,[[0,1.0],[4,1.3]])}),fx:lt=>({grey:.45}),
  draw:(c,lt,T)=>{nursery(c,T);rr(c,250,1050,300,220,30);fs(c,'rgba(200,230,255,.5)',6);rr(c,300,1180,200,90,40);fs(c,'#ffd1e0',5);circ(c,350,1200,28,'#e8b48c',4);
    rr(c,600,980,240,170,10);fs(c,'#0a1a14',6);c.lineWidth=5;c.strokeStyle='#3cff7a';c.beginPath();for(let i=0;i<=40;i++){const x=615+i*5.3,ph=(i+T*20)%40;c.lineTo(x,1065-(ph>18&&ph<22?(ph-20)*-20:0));}c.stroke();
    txt(c,'♥ FRACO',720,1120,30,'#ff3b55',OL,0);
    person(c,{...RICARDO,x:820,y:1900,s:1.05,expr:'angry',look:-1,lookY:.4});suit(c,820,1900,1.05);
    if(lt>1.8){const p=eback(prog(lt,1.8,2.1));c.save();c.translate(560,560);c.scale(p,p);c.rotate(-.06);rr(c,-280,-80,560,160,16);c.lineWidth=10;c.strokeStyle='#ff3b55';c.stroke();txt(c,'"DOENTE"',0,4,90,'#ff3b55',OL,0);c.restore();}}},
 // swapped for healthy baby
 {a:32.2,b:35.8,cam:lt=>({x:540,y:1200,z:kf(lt,[[0,1.05],[3.6,1.25]])}),fx:lt=>({grey:.45}),
  draw:(c,lt,T)=>{nursery(c,T);const sw=eio(prog(lt,.8,2.6));
    for(const [x0,x1,col] of [[300,780,'#ffd1e0'],[780,300,'#cfe6ff']]){const x=lerp(x0,x1,sw),y=1230-Math.sin(sw*Math.PI)*260;rr(c,x-90,y,180,110,50);fs(c,col,6);circ(c,x-40,y+30,34,'#f2c29b',5);}
    person(c,{...RICARDO,x:120,y:1950,s:1.0,expr:'smirk',look:1,armR:1.3});suit(c,120,1950,1.0);
    person(c,{...CELIA,hair:'#7a4a2a',x:960,y:1950,s:1.0,expr:'sad',look:-1,armL:1.3});
    rr(c,lerp(250,780,eo(prog(lt,.2,.9))),1460,120,70,6);fs(c,'#7cc576',5);txt(c,'R$',lerp(310,840,eo(prog(lt,.2,.9))),1496,34,'#2a5a2a',OL,0);}},
 // Rosa sells her house
 {a:35.8,b:40.0,whip:1,cam:lt=>({x:kf(lt,[[0,420],[4.2,600]]),y:1200,z:1.15}),fx:lt=>({grey:.3}),
  draw:(c,lt,T)=>{street(c,{t:T});c.fillStyle='rgba(255,200,120,.18)';c.fillRect(-1500,-1500,4500,4000);
    c.save();c.translate(760,1200);c.rotate(.04);rr(c,-12,0,24,400,4);fs(c,'#8b5a3c',5);rr(c,-160,-120,320,140,10);fs(c,'#e5384f',7);txt(c,'VENDIDA',0,-50,58,'#fff',OL,0);c.restore();
    person(c,{...ROSA,x:420,y:1700,s:1.05,expr:'sad',armL:1.2,armR:1.2,lookY:.6});apron(c,420,1700,1.05);
    rr(c,330,1700-330,180,100,50);fs(c,'#ffd1e0',6);circ(c,380,1700-300,30,MAYA.skin,4);
    c.save();c.translate(620,1550);c.rotate(-.1);rr(c,-70,-90,140,180,4);fs(c,'#fff',5);txt(c,'CIRURGIA',0,-50,24,OL,OL,0);txt(c,'♥',0,10,60,'#e5384f',OL,0);c.restore();}},
 // she loved me anyway
 {a:40.0,b:43.4,cam:lt=>({x:540,y:1250,z:kf(lt,[[0,1.3],[3.4,1.6]])}),
  draw:(c,lt,T)=>{burst(c,'#ffb38a','#ffc8a6',T,540,1100);person(c,{...ROSA,x:540,y:1800,s:1.2,expr:'happyclosed',armL:1.2,armR:1.2,bob:Math.sin(T*2)*6});
    rr(c,430,1800-400,220,120,60);fs(c,'#ffd1e0',6);circ(c,490,1800-365,36,MAYA.skin,4);
    for(let i=0;i<10;i++){const p=(T*.5+rnd(i))%1;c.globalAlpha=Math.sin(p*Math.PI);txt(c,'♥',200+rnd(i+1)*700,1500-p*900,40+rnd(i+2)*40,'#ff6b8a',OL,6);}c.globalAlpha=1;}},
 // party
 {a:43.4,b:47.6,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,800],[4.2,1150]]),z:kf(lt,[[0,1.0],[4.2,.95]])}),
  draw:(c,lt,T)=>{ballroom(c,T);person(c,{...HELENA,x:360,y:1260,s:.85,expr:'neutral'});necklace(c,360,1260,.85);person(c,{...RICARDO,x:560,y:1260,s:.9,expr:'happy'});suit(c,560,1260,.9);
    person(c,{...VAL,shirt:'#f4a6c0',x:760,y:1260,s:.8,expr:'neutral',lookY:.4});crowd(c,T);}},
 // Bia on stage with the letter
 {a:47.6,b:50.8,cam:lt=>({x:kf(lt,[[0,540],[3.2,300]]),y:1050,z:kf(lt,[[0,1.0],[3.2,1.4]])}),
  draw:(c,lt,T)=>{ballroom(c,T);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(-1000,-1000,3200,3200);
    const sp=c.createRadialGradient(240,1100,30,240,1150,380);sp.addColorStop(0,'rgba(255,250,220,.6)');sp.addColorStop(1,'rgba(255,250,220,0)');c.fillStyle=sp;c.fillRect(-500,500,1500,1200);
    person(c,{...HELENA,x:520,y:1260,s:.85,expr:'shock',look:-1});necklace(c,520,1260,.85);person(c,{...RICARDO,x:740,y:1260,s:.9,expr:'shock',look:-1,sweat:true});suit(c,740,1260,.9);
    person(c,{...BIA,x:lerp(-100,240,eo(prog(lt,0,1.2))),y:1260,s:.85,expr:'sad',armR:1.6,walk:lt<1.2?T*8:null});
    c.save();c.translate(lerp(-100,240,eo(prog(lt,0,1.2)))+80,1260-340);c.rotate(-.2);rr(c,-50,-35,100,70,4);fs(c,'#fdf6e3',4);c.restore();
    crowd(c,T);}},
 // Helena reads and looks at me
 {a:50.8,b:54.8,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1100],[4,1150]]),z:kf(lt,[[0,1.4],[2.0,1.5],[2.3,1.9],[4,2.0]],eo)}),
  draw:(c,lt,T)=>{ballroom(c,T);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(-1000,-1000,3200,3200);
    const look=lt>2.0;person(c,{...HELENA,x:540,y:1700,s:1.1,expr:look?'sad':'shock',look:look?0:0,lookY:look?0:1,armL:1.1,armR:1.1});necklace(c,540,1700,1.1);
    if(!look){c.save();c.translate(540+Math.sin(T*30)*4,1700-330);rr(c,-110,-60,220,120,4);fs(c,'#fdf6e3',5);c.restore();}
    if(look){const p=(lt*.8)%1;const tx=540-42,ty=1700-451+34+p*100;c.beginPath();c.moveTo(tx,ty-16);c.quadraticCurveTo(tx+12,ty+6,tx,ty+10);c.quadraticCurveTo(tx-12,ty+6,tx,ty-16);fs(c,'#9fd8ff',4);}}},
 // matching scars
 {a:54.8,b:58.6,whip:-1,cam:lt=>({x:540,y:kf(lt,[[0,1250],[3.8,1150]]),z:kf(lt,[[0,1.2],[3.8,1.5]])}),
  draw:(c,lt,T)=>{burst(c,'#2a1430','#3a1a40',T,540,1100);
    person(c,{...MAYA,x:340,y:1850,s:1.0,expr:'sad',look:1,armR:1.6});scar(c,340,1850,1.0);
    person(c,{...HELENA,x:760,y:1850,s:1.0,expr:'sad',look:-1,armL:1.6});necklace(c,760,1850,1.0);scar(c,760,1850,1.0);
    if(lt>1.6){const p=eback(prog(lt,1.6,1.9));c.save();c.translate(550,1400);c.scale(p,p);txt(c,'=',0,0,200,'#ffd23f',OL,16);c.restore();
      c.lineWidth=6;c.strokeStyle='#ffd23f';c.beginPath();c.arc(340,1850-280,60,0,7);c.stroke();c.beginPath();c.arc(760,1850-280,60,0,7);c.stroke();}}},
 // Ricardo arrested
 {a:58.6,b:62.2,whip:1,cam:lt=>({x:kf(lt,[[0,600],[3.6,440]]),y:1200,z:1.15}),
  draw:(c,lt,T)=>{ballroom(c,T);const x=lerp(760,360,lt/3.6);
    person(c,{...COP,x:x-200,y:1800,s:1.0,expr:'neutral',walk:T*8,armR:1.0});cap(c,x-200,1800,1.0);
    person(c,{...RICARDO,x,y:1800,s:1.0,expr:'sad',lookY:1,walk:T*8,armL:.6,armR:.6});suit(c,x,1800,1.0);
    c.save();c.translate(x,1800-260);c.lineWidth=8;c.strokeStyle='#c9d4e2';c.beginPath();c.arc(-24,0,20,0,7);c.arc(24,0,20,0,7);c.stroke();c.restore();
    person(c,{...COP,x:x+220,y:1800,s:1.0,expr:'neutral',walk:T*8,armL:1.0});cap(c,x+220,1800,1.0);
    for(let i=0;i<6;i++){if(rnd(Math.floor(T*8)+i*7)>.75){c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.arc(rnd(i+Math.floor(T*8))*1080,1500+rnd(i)*300,30,0,7);c.fill();}}}},
 // two moms
 {a:62.2,b:66.6,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1300],[4.4,1200]]),z:kf(lt,[[0,1.0],[4.4,1.15]])}),
  draw:(c,lt,T)=>{const g=c.createLinearGradient(0,0,0,1700);g.addColorStop(0,'#ff9a6b');g.addColorStop(1,'#ffd9a0');c.fillStyle=g;c.fillRect(-1000,-1000,3200,3200);
    circ(c,540,900,180,'#fff3b0',0);c.fillStyle='#7cc576';c.fillRect(-1000,1600,3200,1000);
    person(c,{...ROSA,x:200,y:1820,s:1.0,expr:'happyclosed',armR:1.3});apron(c,200,1820,1.0);
    person(c,{...MAYA,x:540,y:1860,s:.95,expr:'happyclosed',armL:1.3,armR:1.3});
    person(c,{...HELENA,x:880,y:1820,s:1.0,expr:'happy',armL:1.3});necklace(c,880,1820,1.0);
    person(c,{...TEO,x:380,y:1980,s:.6,expr:'happy'});person(c,{...VAL,x:720,y:1980,s:.75,expr:'happy'});}},
 // blood and love
 {a:66.6,b:70.3,cam:lt=>({x:540,y:1200,z:kf(lt,[[0,1.15],[3.7,1.35]])}),
  draw:(c,lt,T)=>{burst(c,'#ff8fb0','#ffa8c2',T,540,1000);
    person(c,{...ROSA,x:300,y:1850,s:1.0,expr:'happyclosed'});apron(c,300,1850,1.0);person(c,{...HELENA,x:780,y:1850,s:1.0,expr:'happy'});necklace(c,780,1850,1.0);
    const p=eback(prog(lt,.8,1.2));c.save();c.translate(540,800);c.scale(p,p);c.shadowColor='#ff3b55';c.shadowBlur=50;txt(c,'♥',0,0,300,'#ff3b55',OL,16);c.restore();c.shadowBlur=0;
    txt(c,'SANGUE',780,400,54,'#fff',OL,10);txt(c,'AMOR',300,400,64,'#ffd23f',OL,10);}},
 // Jorge's box
 {a:70.3,b:74.0,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1200],[3.7,1300]]),z:kf(lt,[[0,1.0],[3.7,1.4]])}),
  draw:(c,lt,T)=>{street(c,{t:T,sky0:'#3a3a6a',sky1:'#8a6a8a'});c.fillStyle='rgba(20,10,40,.35)';c.fillRect(-1500,-1500,4500,4000);
    person(c,{...JORGE,x:720,y:1760,s:1.05,expr:'neutral',look:-1,armL:1.2});person(c,{...MAYA,x:380,y:1780,s:1.0,expr:'neutral',look:1,armR:lerp(.2,1.1,prog(lt,1.2,2))});
    const bx=lerp(620,470,eo(prog(lt,1.2,2.2)));rr(c,bx-50,1440,100,80,8);fs(c,'#2a2135',6);rr(c,bx-50,1440,100,22,6);fs(c,'#e5384f',5);}},
 // Baby 3 bracelet
 {a:74.0,b:77.8,cam:lt=>({x:540,y:960,z:kf(lt,[[0,1.0],[2.0,1.05],[2.1,1.4],[3.8,1.5]],eo)}),fx:lt=>({flash:lt>2.0&&lt<2.3?(1-prog(lt,2.0,2.3))*.6:0,flashCol:'255,60,80'}),
  draw:(c,lt,T)=>{c.fillStyle='#120a1a';c.fillRect(-1000,-1000,3200,3200);hand(c,320,1150,1.1,MAYA.skin);hand(c,760,1150,1.1,MAYA.skin);
    bracelet(c,540,960,1.0,lt>2.0?'BEBÊ 3':'BEBÊ ...','12/03 · HOSP. SÃO LUCAS',lt>2.0?1:.3);
    if(lt>2.0){c.save();c.translate(540,960);c.shadowColor='#ff3b55';c.shadowBlur=50;c.lineWidth=8;c.strokeStyle='#ff3b55';rr(c,-430,-90,860,180,64);c.stroke();c.restore();c.shadowBlur=0;}}},
 // three cribs
 {a:77.8,b:81.2,cam:lt=>({x:kf(lt,[[0,540],[2.4,540],[3.0,900]]),y:kf(lt,[[0,1200],[2.4,1250],[3.0,1300]]),z:kf(lt,[[0,1.0],[2.4,1.2],[3.0,2.6]],ei)}),
  fx:lt=>({grey:.5,black:lt>3.2?1:0}),
  draw:(c,lt,T)=>{nursery(c,T);c.fillStyle='rgba(0,0,0,.4)';c.fillRect(-1000,-1000,3200,3200);
    const p=eo(prog(lt,.6,1.8));c.globalAlpha=p;rr(c,1000-170,1300,340,160,30);fs(c,'#dfe9f2',8);rr(c,1000-150,1460,30,260,6);fs(c,'#9fb0c0',5);rr(c,1000+120,1460,30,260,6);fs(c,'#9fb0c0',5);
    txt(c,'3',1000,1380,90,'#ff3b55',OL,10);c.globalAlpha=1;
    if(lt>2.0){c.shadowColor='#ff3b55';c.shadowBlur=40;for(const sx of[-24,24]){c.fillStyle='rgba(255,60,80,.9)';c.beginPath();c.ellipse(1000+sx,1250,14,6,0,0,7);c.fill();}c.shadowBlur=0;}}},
 {a:81.2,b:84.5,cam:lt=>({x:540,y:960,z:kf(lt,[[0,1.08],[3.3,1]])}),
  draw:(c,lt,T)=>{c.fillStyle='#0b0a12';c.fillRect(-1000,-1000,3000,4000);const p=eback(prog(lt,0,.35));c.save();c.translate(540,780);c.scale(lerp(3,1,p),lerp(3,1,p));c.globalAlpha=clamp(p);txt(c,'FIM?',0,0,200,'#fff',OL,24);c.restore();c.globalAlpha=1;
    if(lt>.6){c.globalAlpha=prog(lt,.6,1);txt(c,'Comenta "BEBÊ 3"',540,1000,74,'#ffd23f',OL,12);txt(c,'pra temporada 2 👇',540,1100,62,'#fff',OL,10);c.globalAlpha=1;}
    bracelet(c,540,1480,.7+.03*Math.sin(lt*4),'BEBÊ 3','12/03 · HOSP. SÃO LUCAS',.8);}}
);
