// A Troca – Parte 2
function mansionRoom(c,t,wall='#efe6f7'){c.fillStyle=wall;c.fillRect(-1000,-1000,3200,3200);
  c.fillStyle='rgba(0,0,0,.035)';for(let x=-1000;x<2200;x+=90)c.fillRect(x,-1000,40,3200);
  c.fillStyle='#d8c7a8';c.fillRect(-1000,1560,3200,1000);c.fillStyle='rgba(0,0,0,.06)';for(let x=-1000;x<2200;x+=160)c.fillRect(x,1560,6,1000);
  c.lineWidth=7;c.strokeStyle=OL;c.beginPath();c.moveTo(-1000,1560);c.lineTo(2200,1560);c.stroke();
  // chandelier
  c.lineWidth=5;c.beginPath();c.moveTo(540,-300);c.lineTo(540,160);c.stroke();
  c.beginPath();c.ellipse(540,200,190,46,0,0,7);fs(c,'#f2c14b',6);for(let i=0;i<7;i++){const x=380+i*53;c.shadowColor='#fff3b0';c.shadowBlur=30;circ(c,x,250+Math.abs(i-3)*-6,12,'#fff8d0',3);c.shadowBlur=0;c.beginPath();c.moveTo(x,214);c.lineTo(x,240);c.stroke();}}
function bigBedroom(c,t){mansionRoom(c,t,'#efe2f7');
  rr(c,-260,360,300,520,[150,150,6,6]);fs(c,'#bfe6f7',9);rr(c,1040,360,300,520,[150,150,6,6]);fs(c,'#bfe6f7',9);
  // canopy bed
  rr(c,160,520,760,40,10);fs(c,'#b48af2',7);for(const x of[180,880]){rr(c,x,540,24,880,6);fs(c,'#8a6bd1',5);}
  c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.moveTo(180,560);c.quadraticCurveTo(260,900,200,1300);c.lineTo(240,1300);c.quadraticCurveTo(320,900,300,560);c.fill();
  c.beginPath();c.moveTo(900,560);c.quadraticCurveTo(820,900,880,1300);c.lineTo(840,1300);c.quadraticCurveTo(760,900,780,560);c.fill();
  rr(c,200,1150,680,300,30);fs(c,'#f4f0ff',8);rr(c,260,1080,200,110,40);fs(c,'#fff',6);rr(c,620,1080,200,110,40);fs(c,'#fff',6);rr(c,200,1260,680,190,20);fs(c,'#c9b5f2',7);
  // sparkles
  for(let i=0;i<10;i++){const p=(t*.4+rnd(i))%1;c.globalAlpha=Math.sin(p*Math.PI);txt(c,'✦',100+rnd(i+4)*880,300+rnd(i+6)*900,30+rnd(i)*30,'#fff6c0',OL,0);}c.globalAlpha=1;
  c.beginPath();c.ellipse(540,1720,520,90,0,0,7);fs(c,'#e8d5ff',7);}
function dining(c,t){mansionRoom(c,t,'#efe9de');
  for(const x of[-120,1200]){rr(c,x-120,300,240,600,[120,120,6,6]);fs(c,'#2a2e4a',9);}
  rr(c,300,320,480,340,8);fs(c,'#c9922a',9);rr(c,320,340,440,300,4);fs(c,'#3a5a6a',0);circ(c,540,480,70,'#f2c14b',0);
  c.beginPath();c.moveTo(-300,1500);c.lineTo(1380,1500);c.lineTo(980,1180);c.lineTo(100,1180);c.closePath();fs(c,'#fff',8);
  for(let i=0;i<5;i++){circ(c,lerp(150,930,i/4),1300,18,'#e9eef5',4);}
  for(const x of[330,750]){rr(c,x-8,1100,16,80,4);fs(c,'#f2c14b',4);c.shadowColor='#ffb347';c.shadowBlur=24;c.beginPath();c.ellipse(x,1088,8,16,0,0,7);c.fillStyle='#ffd27a';c.fill();c.shadowBlur=0;}}
function office(c,t,dark=1){c.fillStyle='#3a2a22';c.fillRect(-1000,-1000,3200,3200);
  for(let i=0;i<6;i++){rr(c,-300+i*260,200,220,1000,4);fs(c,'#5a3a2a',6,'#1a120e');for(let k=0;k<6;k++){for(let j=0;j<6;j++){rr(c,-285+i*260+j*34,230+k*160,26,120,3);fs(c,['#8a3a3a','#3a5a8a','#3a7a5a','#8a7a3a'][(i+j+k)%4],0);}c.fillStyle='#2a1a12';c.fillRect(-300+i*260,350+k*160,220,12);}}
  rr(c,330,260,420,520,10);fs(c,'#c9922a',10);rr(c,350,280,380,480,4);fs(c,'#2a2e40',0);person(c,{...RICARDO,x:540,y:1180,s:.9,expr:'smirk'});suit(c,540,1180,.9);
  rr(c,-100,1300,1280,60,10);fs(c,'#6b3a2a',8);rr(c,-60,1360,1200,500,10);fs(c,'#5a2f22',8);
  if(dark){c.fillStyle=`rgba(5,6,14,${.72*dark})`;c.fillRect(-1000,-1000,3200,3200);}}
function folder(c,x,y,s,open=0,label='TROCA'){c.save();c.translate(x,y);c.scale(s,s);rr(c,-300,-200,600,400,14);fs(c,'#e0b860',8);rr(c,-300,-240,220,60,[14,14,0,0]);fs(c,'#e0b860',8);
  rr(c,-160,-60,320,110,10);fs(c,'#fff',6);txt(c,label,0,-4,80,'#e5384f',OL,0);
  if(open>0){c.save();c.rotate(-open*.25);rr(c,-300,-200-open*30,600,400,14);fs(c,'#ecc878',8);c.restore();}c.restore();}
function receipt(c,x,y,s,reveal){c.save();c.translate(x,y);c.scale(s,s);c.rotate(-.03);rr(c,-380,-520,760,1040,6);fs(c,'#fffdf2',8);
  txt(c,'RECIBO',0,-440,80,'#2a2135',OL,0);c.lineWidth=4;c.strokeStyle='#ccc';for(let y=-360;y<460;y+=70){c.beginPath();c.moveTo(-330,y);c.lineTo(330,y);c.stroke();}
  txt(c,'Data: 12/03 — 13 anos atrás',0,-320,40,'#2a2135',OL,0,'Caveat',700);
  txt(c,'Serviço: TROCA DOS BEBÊS',0,-220,46,'#c0392b',OL,0,'Caveat',700);
  txt(c,'Valor: R$ 50.000,00',0,-110,62,'#2a2135',OL,0,'Caveat',700);
  txt(c,'Enfermeira:',-130,20,52,'#2a2135',OL,0,'Caveat',700);
  if(reveal>0){c.globalAlpha=reveal;txt(c,'Célia Santos',120,90,72,'#e5384f',OL,0,'Caveat',700);c.globalAlpha=1;}else{rr(c,-40,55,340,70,10);fs(c,'#2a2135',0);}
  txt(c,'Ass.: R. Vasconcelos',60,300,58,'#3b4f8a',OL,0,'Caveat',700);c.lineWidth=5;c.strokeStyle='#3b4f8a';c.beginPath();c.moveTo(-150,360);c.bezierCurveTo(-60,320,0,400,80,350);c.bezierCurveTo(150,310,200,380,280,340);c.stroke();
  c.restore();}
function nursery(c,t){c.fillStyle='#16233a';c.fillRect(-1000,-1000,3200,3200);rr(c,-100,250,1280,700,10);fs(c,'#1e3150',8);rr(c,80,330,920,520,6);fs(c,'#2a4a6a',6);
  for(const x of[300,780]){rr(c,x-170,1300,340,160,30);fs(c,'#dfe9f2',8);rr(c,x-150,1460,30,260,6);fs(c,'#9fb0c0',5);rr(c,x+120,1460,30,260,6);fs(c,'#9fb0c0',5);
    rr(c,x-90,1230,180,110,50);fs(c,'#ffd1e0',6);circ(c,x-40,1260,34,'#f2c29b',5);}
  c.fillStyle='rgba(120,180,255,.15)';c.fillRect(-1000,-1000,3200,3200);}

SC.length=0;SC.push(
 // hook: split lives
 {a:0,b:4.0,cam:lt=>({x:540,y:960,z:kf(lt,[[0,1.25],[4,1.05]])}),
  draw:(c,lt,T)=>{c.save();c.beginPath();c.moveTo(-500,-500);c.lineTo(1600,-500);c.lineTo(-500,2500);c.closePath();c.clip();kitchen(c,T,0);person(c,{...MAYA,x:330,y:1250,s:.9,expr:'neutral',look:1});c.restore();
    c.save();c.beginPath();c.moveTo(1600,-500);c.lineTo(1600,2500);c.lineTo(-500,2500);c.closePath();c.clip();bigBedroom(c,T);person(c,{...VAL,x:760,y:1950,s:1.0,expr:'smirk',look:-1});c.restore();
    c.lineWidth=16;c.strokeStyle='#fff';c.beginPath();c.moveTo(1600,-500);c.lineTo(-500,2500);c.stroke();
    if(lt>2.0){const p=eback(prog(lt,2.0,2.3));c.save();c.translate(540,960);c.scale(p,p);c.rotate(-.1);txt(c,'⇄',0,0,220,'#ffd23f',OL,18);c.restore();}}},
 // she knew for a year
 {a:4.0,b:6.8,cam:lt=>({x:540,y:kf(lt,[[0,1000],[2.8,900]]),z:kf(lt,[[0,1.1],[2.8,1.3]])}),
  fx:lt=>({red:lt>1.4?.12:0}),
  draw:(c,lt,T)=>{c.fillStyle='#1a1028';c.fillRect(-1000,-1000,3200,3200);
    phone(c,540,900,1.2,cc=>{cc.fillStyle='#111';cc.fillRect(-240,-450,480,900);txt(cc,'Galeria · 1 ano',0,-400,34,'#fff',OL,0);
      for(let i=0;i<9;i++){const x=-150+(i%3)*150,y=-280+Math.floor(i/3)*230;rr(cc,x-68,y-100,136,200,6);fs(cc,'#ffe1b3',0);person(cc,{...ROSA,x,y:y+160,s:.32,expr:i%2?'happy':'neutral'});}
      const n=Math.floor(clamp(lt/1.4)*365);txt(cc,n+' dias',0,330,64,'#ff3b55',OL,8);});}},
 {a:6.8,b:9.0,cam:lt=>({x:540,y:900,z:kf(lt,[[0,1.05],[2.2,1]])}),draw:()=>{},post:(c,lt)=>titleCard(c,lt,'PARTE 2','a outra vida')},
 // flashback: buys cake
 {a:9.0,b:12.8,whip:1,cam:lt=>({x:kf(lt,[[0,420],[3.8,600]]),y:1180,z:1.2}),fx:lt=>({grey:.35}),
  draw:(c,lt,T)=>{street(c,{t:T});c.fillStyle='rgba(255,200,120,.18)';c.fillRect(-1500,-1500,4500,4000);
    rr(c,300,1080,440,90,16);fs(c,'#fff8ee',7);txt(c,'BOLOS DA ROSA ♥',520,1125,46,'#e85d4a',OL,0);
    person(c,{...ROSA,x:420,y:1640,s:1.0,expr:'happy',armR:lerp(.4,1.2,prog(lt,1.2,1.8)),look:1});apron(c,420,1640,1.0);
    table(c,560,1430,520,'#e9c08a');for(let i=0;i<3;i++)cake(c,420+i*140,1430,.28,false,T);
    person(c,{...VAL,shirt:'#5a5a6a',x:860,y:1660,s:.95,expr:'neutral',look:-1,armL:lerp(.2,1.1,prog(lt,1.5,2.1))});
    },
  post:(c,lt)=>{rr(c,40,180,400,90,14);fs(c,'rgba(0,0,0,.55)',0);txt(c,'⏪ semana passada',240,225,44,'#fff',OL,0);}},
 // her eyes
 {a:12.8,b:16.0,cam:lt=>({x:860,y:kf(lt,[[0,1250],[3.2,1270]]),z:kf(lt,[[0,1.8],[3.2,2.3]])}),fx:lt=>({grey:.3}),
  draw:(c,lt,T)=>{street(c,{t:T});c.fillStyle='rgba(255,200,120,.18)';c.fillRect(-1500,-1500,4500,4000);
    person(c,{...VAL,shirt:'#5a5a6a',x:860,y:1660,s:.95,expr:'sad',look:-1});
    if(lt>1.2){const p=(lt*.8)%1;const tx=860-36,ty=1660-390+30+p*90;c.beginPath();c.moveTo(tx,ty-16);c.quadraticCurveTo(tx+12,ty+6,tx,ty+10);c.quadraticCurveTo(tx-12,ty+6,tx,ty-16);fs(c,'#9fd8ff',4);}}},
 // proposal
 {a:16.0,b:19.8,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1250],[3.8,1200]]),z:kf(lt,[[0,1.0],[3.8,1.25]])}),
  draw:(c,lt,T)=>{mansion(c,T,1,0);c.fillStyle='rgba(255,170,90,.15)';c.fillRect(-1500,-1500,4500,4000);
    rr(c,180,1760,720,40,8);fs(c,'#8b5a3c',7);
    person(c,{...VAL,x:360,y:1900,s:1.05,expr:'smirk',look:1,armR:1.0});person(c,{...MAYA,x:740,y:1900,s:1.05,expr:lt>2.0?'shock':'neutral',look:-1});
    if(lt>1.0){const p=eback(prog(lt,1.0,1.3));c.save();c.translate(380,980);c.scale(p,p);rr(c,-260,-70,520,140,40);fs(c,'#fff');txt(c,'Vamos trocar?',0,4,58,OL,OL,0);c.restore();}}},
 // swap montage
 {a:19.8,b:22.6,cam:lt=>({x:540,y:1250,z:1.1,r:Math.sin(lt*3)*.05}),
  draw:(c,lt,T)=>{burst(c,'#3a1a40','#4a2050',T*3,540,1100);const sw=prog(lt,.3,1.2);const k=eio(sw);
    const a=lerp(340,740,k),b=lerp(740,340,k);
    person(c,{...MAYA,shirt:k>.5?VAL.shirt:MAYA.shirt,x:a,y:1800,s:1.0,expr:'happy',bob:-Math.sin(sw*Math.PI)*120});
    person(c,{...VAL,shirt:k>.5?MAYA.shirt:VAL.shirt,x:b,y:1800,s:1.0,expr:'happy',bob:-Math.sin(sw*Math.PI)*120});
    if(lt>1.3){const p=eback(prog(lt,1.3,1.6));c.save();c.translate(540,600);c.scale(p,p);c.rotate(-.08);rr(c,-260,-90,520,180,20);c.lineWidth=12;c.strokeStyle='#ff3b55';c.stroke();txt(c,'7 DIAS',0,6,120,'#ff3b55',OL,0);c.restore();}}},
 // mansion bedroom
 {a:22.6,b:26.6,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,900],[4,1150]]),z:kf(lt,[[0,1.0],[4,.9]])}),
  draw:(c,lt,T)=>{bigBedroom(c,T);person(c,{...MAYA,shirt:VAL.shirt,x:540,y:1740,s:.75,expr:'shock',look:Math.sin(lt*1.5),lookY:-.5});}},
 // dining silence
 {a:26.6,b:30.4,whip:1,cam:lt=>({x:540,y:1100,z:kf(lt,[[0,1.0],[3.8,1.15]])}),fx:lt=>({grey:.25}),
  draw:(c,lt,T)=>{dining(c,T);
    person(c,{...HELENA,x:540,y:1320,s:.62,expr:'neutral',lookY:1,armL:1.2,armR:1.2});necklace(c,540,1320,.62);
    rr(c,505,1100,70,110,10);c.shadowColor='#8fd4ff';c.shadowBlur=30;fs(c,'#8fd4ff',5);c.shadowBlur=0;
    person(c,{...MAYA,shirt:VAL.shirt,x:540,y:2150,s:1.1,back:true});
    txt(c,'tic... tac...',880,800,44,'#fff',OL,8);}},
 // Jorge smiles
 {a:30.4,b:33.8,whip:-1,cam:lt=>({x:600,y:1200,z:kf(lt,[[0,1.25],[3.4,1.4]])}),
  draw:(c,lt,T)=>{dining(c,T);person(c,{...JORGE,x:720,y:1760,s:1.05,expr:lt>1.4?'happyclosed':'happy',look:-1,armL:1.2});
    rr(c,380,1360,180,24,10);fs(c,'#e9eef5',5);c.beginPath();c.arc(470,1360,70,Math.PI,0);fs(c,'#dfe6ee',6);circ(c,470,1280,10,'#c9d4e2',4);
    person(c,{...MAYA,shirt:VAL.shirt,x:300,y:1900,s:.95,expr:'happy',look:1});
    if(lt>1.4){const p=prog(lt,1.4,2.4);c.globalAlpha=1-p;txt(c,'😉',800,1050-p*100,80,'#fff',OL,0);c.globalAlpha=1;}}},
 // Valentina at Rosa's home
 {a:33.8,b:37.7,whip:1,cam:lt=>({x:540,y:1150,z:kf(lt,[[0,1.0],[3.9,1.2]])}),
  draw:(c,lt,T)=>{kitchen(c,T,0);const gl=c.createRadialGradient(540,900,40,540,1100,800);gl.addColorStop(0,'rgba(255,200,120,.35)');gl.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gl;c.fillRect(-1000,-1000,3200,3200);
    person(c,{...ROSA,x:260,y:1720,s:.95,expr:'happy',look:1,armR:1.0});apron(c,260,1720,.95);
    person(c,{...TEO,x:840,y:1720,s:.7,expr:'happy',look:-1,armL:2.2+Math.sin(T*8)*.2});
    person(c,{...VAL,shirt:MAYA.shirt,x:560,y:1740,s:.95,expr:'sad',lookY:.4});
    table(c,540,1460,1000,'#c96a4a');
    if(lt>1.5){const p=(lt*.9)%1;const tx=560-36,ty=1740-390+30+p*90;c.beginPath();c.moveTo(tx,ty-16);c.quadraticCurveTo(tx+12,ty+6,tx,ty+10);c.quadraticCurveTo(tx-12,ty+6,tx,ty-16);fs(c,'#9fd8ff',4);}}},
 // happy tears
 {a:37.7,b:40.6,cam:lt=>({x:560,y:1300,z:kf(lt,[[0,2.0],[2.9,2.2]])}),
  draw:(c,lt,T)=>{kitchen(c,T,0);person(c,{...VAL,shirt:MAYA.shirt,x:560,y:1740,s:.95,expr:'happyclosed'});
    for(const s of[-1,1]){const p=(lt*.9+(s>0?.5:0))%1;const tx=560+s*40,ty=1740-390+30+p*90;c.beginPath();c.moveTo(tx,ty-16);c.quadraticCurveTo(tx+12,ty+6,tx,ty+10);c.quadraticCurveTo(tx-12,ty+6,tx,ty-16);fs(c,'#9fd8ff',4);}
    for(let i=0;i<8;i++){const p=(T*.5+rnd(i))%1;c.globalAlpha=Math.sin(p*Math.PI);txt(c,'♥',380+rnd(i+1)*360,1300-p*400,30+rnd(i+2)*20,'#ff6b8a',OL,5);}c.globalAlpha=1;}},
 // real hug
 {a:40.6,b:44.4,whip:-1,cam:lt=>({x:540,y:1250,z:kf(lt,[[0,1.2],[3.8,1.4]])}),
  draw:(c,lt,T)=>{burst(c,'#ffb38a','#ffc8a6',T,540,1100);const h=eo(prog(lt,.2,.9));
    person(c,{...ROSA,x:lerp(300,460,h),y:1780,s:1.1,expr:'happyclosed',armL:1.3,armR:lerp(.3,1.6,h)});apron(c,lerp(300,460,h),1780,1.1);
    person(c,{...VAL,shirt:MAYA.shirt,x:lerp(780,640,h),y:1800,s:.95,expr:'happyclosed',armL:lerp(.3,1.5,h)});
    if(lt>1.8)person(c,{...TEO,x:lerp(1100,800,eo(prog(lt,1.8,2.4))),y:1800,s:.7,expr:'happy',armL:1.6,armR:1.6});
    for(let i=0;i<10;i++){const p=(T*.5+rnd(i))%1;c.globalAlpha=Math.sin(p*Math.PI);txt(c,'♥',200+rnd(i+1)*700,1500-p*900,50+rnd(i+2)*40,'#ff6b8a',OL,6);}c.globalAlpha=1;}},
 // sneaking to the office
 {a:44.4,b:48.6,whip:1,cam:lt=>({x:kf(lt,[[0,300],[4.2,600]]),y:1200,z:1.2}),
  draw:(c,lt,T)=>{office(c,T,1);const fx=lerp(200,620,lt/4.2);
    const fl=c.createRadialGradient(fx+120,1400,10,fx+300,1350,420);fl.addColorStop(0,'rgba(255,250,220,.6)');fl.addColorStop(1,'rgba(255,250,220,0)');c.fillStyle=fl;c.beginPath();c.moveTo(fx+60,1450);c.lineTo(fx+700,1100);c.lineTo(fx+700,1700);c.closePath();c.fill();
    person(c,{...MAYA,shirt:VAL.shirt,x:fx,y:1800,s:.95,expr:'scared',look:1,armR:1.4,walk:T*6,grey:.3});}},
 // folder TROCA
 {a:48.6,b:52.2,cam:lt=>({x:540,y:kf(lt,[[0,1000],[3.6,960]]),z:kf(lt,[[0,1.0],[2.0,1.05],[2.1,1.4],[3.6,1.5]],eo)}),
  fx:lt=>({flash:lt<.4?(1-lt/.4)*.7:0}),
  draw:(c,lt,T)=>{c.fillStyle='#2a1810';c.fillRect(-1000,-1000,3200,3200);const fl=c.createRadialGradient(540,960,40,540,960,700);fl.addColorStop(0,'rgba(255,250,220,.45)');fl.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=fl;c.fillRect(-1000,-1000,3200,3200);
    folder(c,540,960,1.2,eo(prog(lt,2.6,3.4)));hand(c,lerp(900,760,prog(lt,1.8,2.6)),1350,1.1,MAYA.skin);}},
 // receipt
 {a:52.2,b:56.4,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,700],[1.6,820],[3.0,880],[4.2,900]]),z:kf(lt,[[0,1.35],[4.2,1.5]])}),
  draw:(c,lt,T)=>{c.fillStyle='#2a1810';c.fillRect(-1000,-1000,3200,3200);receipt(c,540,960,1.0,0);
    if(lt>2.4){const p=eback(prog(lt,2.4,2.7));c.save();c.translate(540,850);c.scale(p,p);c.lineWidth=10;c.strokeStyle='#e5384f';c.beginPath();c.ellipse(0,0,330,70,-.03,0,7);c.stroke();c.restore();}}},
 // shock
 {a:56.4,b:59.6,cam:lt=>({x:540+Math.sin(lt*13)*6,y:1180,z:kf(lt,[[0,1.5],[3.2,1.85]])}),fx:lt=>({grey:.6,red:.15}),
  draw:(c,lt,T)=>{office(c,T,.6);person(c,{...MAYA,shirt:VAL.shirt,x:540,y:1700,s:1.2,expr:'shock',sweat:true,look:Math.sin(lt*3)*.5});}},
 // hospital flashback
 {a:59.6,b:63.8,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1150],[4.2,1250]]),z:kf(lt,[[0,1.0],[4.2,1.3]])}),fx:lt=>({grey:.4}),
  draw:(c,lt,T)=>{nursery(c,T);const sw=eio(prog(lt,1.2,3.2));
    c.save();c.globalAlpha=.95;hood(c,540,1900,1.1,0,1,0);c.restore();
    for(const [x0,x1,col] of [[300,780,'#ffd1e0'],[780,300,'#cfe6ff']]){const x=lerp(x0,x1,sw),y=1230-Math.sin(sw*Math.PI)*260;rr(c,x-90,y,180,110,50);fs(c,col,6);circ(c,x-40,y+30,34,'#f2c29b',5);}
    txt(c,'13 ANOS ATRÁS',540,300,64,'#fff',OL,10);}},
 // name field
 {a:63.8,b:67.2,cam:lt=>({x:kf(lt,[[0,540],[3.4,660]]),y:kf(lt,[[0,960],[3.4,1050]]),z:kf(lt,[[0,1.3],[3.4,2.4]],eio)}),
  draw:(c,lt,T)=>{c.fillStyle='#2a1810';c.fillRect(-1000,-1000,3200,3200);receipt(c,540,960,1.0,0);}},
 // reveal Célia Santos
 {a:67.2,b:71.0,cam:lt=>({x:660,y:1050,z:kf(lt,[[0,2.4],[.2,2.2],[3.8,2.3]],eo)}),fx:lt=>({flash:lt<.3?(1-lt/.3)*.6:0,flashCol:'255,60,80'}),
  draw:(c,lt,T)=>{c.fillStyle='#2a1810';c.fillRect(-1000,-1000,3200,3200);receipt(c,540,960,1.0,eo(prog(lt,0,.4)));}},
 // Bia Santos + door opens
 {a:71.0,b:75.6,cam:lt=>{const d=lt>3.0;return{x:540,y:d?1150:kf(lt,[[0,960],[3,920]]),z:d?kf(lt,[[3,1.0],[4.6,1.25]]):kf(lt,[[0,1.0],[3,1.25]])};},
  fx:lt=>({black:lt>4.4?prog(lt,4.4,4.6):0}),
  draw:(c,lt,T)=>{if(lt<3.0){c.fillStyle='#1a1028';c.fillRect(-1000,-1000,3200,3200);
      framePhoto(c,540,900,640,820,.03,cc=>{cc.fillStyle='#cfeefc';cc.fillRect(-400,-500,800,1000);person(cc,{...BIA,x:0,y:650,s:1.4,expr:lt>1.8?'smirk':'happy'});});
      rr(c,240,1380,600,110,14);fs(c,'#fffaf0',7);txt(c,'Bia ',430,1436,70,OL,OL,0,'Caveat',700);txt(c,'Santos',620,1436,70,'#e5384f',OL,0,'Caveat',700);
      if(lt>1.8){c.lineWidth=8;c.strokeStyle='#e5384f';c.beginPath();c.ellipse(620,1436,130,50,0,0,7);c.stroke();}}
    else{office(c,T,.85);const op=eo(prog(lt,3.0,3.6));rr(c,860,500,240,1100,4);fs(c,'#ffe9b0',0);c.fillStyle='#1a120e';c.fillRect(860,500,240*(1-op),1100);
      c.fillStyle='rgba(255,233,176,.25)';c.beginPath();c.moveTo(860,1600);c.lineTo(1100,1600);c.lineTo(700,2000);c.lineTo(200,2000);c.fill();
      if(op>.4){c.globalAlpha=.95;c.fillStyle='#0a0a10';c.beginPath();c.arc(980,900,90,0,7);c.fill();rr(c,880,980,200,620,40);c.fill();c.globalAlpha=1;}
      person(c,{...MAYA,shirt:VAL.shirt,x:420,y:1850,s:1.0,expr:'scared',look:1,sweat:true});}}},
 {a:75.6,b:79,cam:lt=>({x:540,y:960,z:kf(lt,[[0,1.08],[3.4,1]])}),draw:(c,lt,T)=>endCard(c,lt,'PARTE 3')}
);
