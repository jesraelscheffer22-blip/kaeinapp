// A Troca – Parte 1
SC.length=0;SC.push(
 // birthday in the dark
 {a:0,b:3.5,cam:lt=>({x:540,y:kf(lt,[[0,1150],[3.5,1050]]),z:kf(lt,[[0,1.35],[2.8,1.15],[3.5,1.6]],eio)}),
  draw:(c,lt,T)=>{const out=lt>2.9;kitchen(c,T,1);
    const gl=c.createRadialGradient(540,1300,40,540,1250,out?200:800);gl.addColorStop(0,`rgba(255,190,90,${out?.05:.55})`);gl.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gl;c.fillRect(-1000,-1000,3200,3200);
    person(c,{...ROSA,x:200,y:1700,s:.95,expr:'happy',armL:.4,armR:.4});apron(c,200,1700,.95);
    person(c,{...TEO,x:880,y:1700,s:.7,expr:'happyclosed',armL:2.4,armR:2.4});
    person(c,{...MAYA,x:540,y:1760,s:1.1,expr:out?'neutral':'happy',lookY:.8,blink:lt>2.4&&lt<2.9});
    table(c,540,1460,900,'#a0643c');cake(c,540,1460,.9,!out,T);
    if(lt>2.4&&lt<3.0){c.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<6;i++){c.beginPath();c.ellipse(540+(i-2.5)*30,1320-(lt-2.4)*200,40,12,0,0,7);c.fill();}}
    if(out){c.fillStyle='rgba(0,0,0,.6)';c.fillRect(-1000,-1000,3200,3200);c.strokeStyle='rgba(200,200,200,.5)';c.lineWidth=8;for(let i=0;i<6;i++){c.beginPath();c.moveTo(430+i*40,1180);c.quadraticCurveTo(410+i*40,1100-(lt-2.9)*300,450+i*40,1000-(lt-2.9)*400);c.stroke();}}}},
 // cracked family photo
 {a:3.5,b:6.6,cam:lt=>({x:540,y:900,z:kf(lt,[[0,1.0],[1.5,1.15],[1.6,1.35],[3.1,1.45]])}),
  fx:lt=>({grey:lt>1.5?.5:0,red:lt>1.5?.15*(1-prog(lt,1.5,3)):0}),
  draw:(c,lt,T)=>{c.fillStyle='#1a1422';c.fillRect(-1000,-1000,3200,3200);
    const sp=c.createRadialGradient(540,900,50,540,900,700);sp.addColorStop(0,'rgba(255,230,180,.35)');sp.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=sp;c.fillRect(-1000,-1000,3200,3200);
    framePhoto(c,540,900,700,900,-.03,cc=>{cc.fillStyle='#ffe1b3';cc.fillRect(-400,-500,800,1000);
      person(cc,{...ROSA,x:-120,y:430,s:.8,expr:'happy',armR:.9});person(cc,{...MAYA,x:150,y:430,s:.72,expr:'happy'});person(cc,{...TEO,x:20,y:440,s:.5,expr:'happyclosed'});},prog(lt,1.5,1.7));
    if(lt>1.5){const p=prog(lt,1.5,2.2);txt(c,'?',540,500-p*60,160*eback(p),'#ff3b55',OL,16);}}},
 // title
 {a:6.6,b:8.8,cam:lt=>({x:540,y:900,z:kf(lt,[[0,1.05],[2.2,1]])}),draw:(c,lt,T)=>{},post:(c,lt)=>titleCard(c,lt,'PARTE 1','o segredo do aniversário')},
 // name card
 {a:8.8,b:11.3,cam:lt=>({x:540,y:1000,z:kf(lt,[[0,1.25],[2.5,1.1]],eo)}),draw:(c,lt,T)=>nameCard(c,lt,'Maya','#4aa3df','#5ab3ef',MAYA),post:(c,lt)=>nameTag(c,lt,'Maya')},
 // Rosa's cake stall
 {a:11.3,b:15.1,whip:1,cam:lt=>({x:kf(lt,[[0,380],[3.8,620]]),y:1180,z:1.2}),
  draw:(c,lt,T)=>{street(c,{t:T});
    rr(c,300,1080,440,90,16);fs(c,'#fff8ee',7);txt(c,'BOLOS DA ROSA ♥',520,1125,46,'#e85d4a',OL,0);
    person(c,{...ROSA,x:420,y:1640,s:1.0,expr:'happy',armR:lt>1?1.0+Math.sin(T*4)*.15:.4,look:1});apron(c,420,1640,1.0);
    person(c,{x:840,y:1660,s:.95,hs:'short',hair:'#7a4a2a',shirt:'#8ac6f2',expr:'happy',look:-1,armL:lerp(.2,1.0,prog(lt,1.5,2.2))});
    table(c,560,1430,520,'#e9c08a');rr(c,330,1420,460,20,6);fs(c,'#f4a6a0',0);
    for(let i=0;i<3;i++)cake(c,420+i*140,1430,.28,false,T);
    txt(c,'R$ 5',800,1500,40,'#fff',OL,8);
    if(lt>2.2){const p=prog(lt,2.2,3.2);c.globalAlpha=1-p;txt(c,'♥',640,1100-p*200,80,'#ff6b8a',OL,8);c.globalAlpha=1;}}},
 // Téo hug
 {a:15.1,b:18.3,whip:-1,cam:lt=>({x:540,y:kf(lt,[[0,1250],[3.2,1200]]),z:kf(lt,[[0,1.15],[3.2,1.45]])}),
  draw:(c,lt,T)=>{burst(c,'#ffd1e0','#ffe0ea',T,540,1100);
    person(c,{...MAYA,x:430,y:1760,s:1.1,expr:'happyclosed',armR:1.2,look:1});
    const run=eo(prog(lt,0,.7));person(c,{...TEO,x:lerp(1000,640,run),y:1760,s:.8,expr:'happy',armL:2.0,armR:2.0,look:-1,walk:run<1?T*12:null,bob:-Math.abs(Math.sin(T*8))*12});
    for(let i=0;i<10;i++){const p=(T*.5+rnd(i))%1;c.globalAlpha=Math.sin(p*Math.PI);txt(c,'♥',200+rnd(i+1)*700,1500-p*900,50+rnd(i+2)*40,'#ff6b8a',OL,6);}c.globalAlpha=1;}},
 // dinner
 {a:18.3,b:21.4,whip:1,cam:lt=>({x:540,y:1150,z:kf(lt,[[0,1.05],[3.1,1.2]])}),
  draw:(c,lt,T)=>{kitchen(c,T,0);const gl=c.createRadialGradient(540,900,40,540,1100,800);gl.addColorStop(0,'rgba(255,200,120,.35)');gl.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gl;c.fillRect(-1000,-1000,3200,3200);
    c.lineWidth=5;c.strokeStyle=OL;c.beginPath();c.moveTo(540,-200);c.lineTo(540,780);c.stroke();c.beginPath();c.moveTo(470,860);c.lineTo(610,860);c.lineTo(580,780);c.lineTo(500,780);c.closePath();fs(c,'#f2c84b',6);
    person(c,{...ROSA,x:240,y:1720,s:.95,expr:'happyclosed',look:1,armR:.6});
    person(c,{...TEO,x:540,y:1720,s:.7,expr:'happy',armL:1.8+Math.sin(T*8)*.3,armR:.4});
    person(c,{...MAYA,x:840,y:1720,s:.95,expr:'happyclosed',look:-1});
    table(c,540,1440,1000,'#c96a4a');for(let i=0;i<3;i++){c.beginPath();c.ellipse(260+i*290,1430,80,22,0,0,7);fs(c,'#fff',5);circ(c,260+i*290,1420,30,'#f2b43c',4);}
    txt(c,'haha!',300,950,46,'#fff',OL,8);}},
 // classroom
 {a:21.4,b:25.6,whip:1,cam:lt=>({x:kf(lt,[[0,540],[4.2,620]]),y:kf(lt,[[0,1000],[4.2,950]]),z:kf(lt,[[0,1.0],[2.6,1.0],[4.2,1.3]])}),
  draw:(c,lt,T)=>{classroom(c,T);
    person(c,{...PROF,x:880,y:1560,s:.95,expr:'neutral',armR:lerp(.2,2.0,eo(prog(lt,.4,1.0))),look:-1});
    person(c,{...BIA,x:300,y:1880,s:.95,back:true});desk(c,300,1880,.95);
    person(c,{...MAYA,x:700,y:1900,s:.95,back:true});desk(c,700,1900,.95);}},
 // notebook chart
 {a:25.6,b:31.6,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,900],[4,960],[4.1,1150]]),z:kf(lt,[[0,1.05],[4,1.15],[4.1,1.7],[6,1.8]],eo)}),
  draw:(c,lt,T)=>{c.fillStyle='#c98d60';c.fillRect(-1000,-1000,3200,3200);
    rr(c,120,240,840,1360,14);fs(c,'#fffdf5',8);c.strokeStyle='#bcd6f0';c.lineWidth=3;for(let y=340;y<1580;y+=60){c.beginPath();c.moveTo(130,y);c.lineTo(950,y);c.stroke();}
    c.strokeStyle='#f2a0a0';c.beginPath();c.moveTo(220,250);c.lineTo(220,1590);c.stroke();
    txt(c,'Tipo sanguíneo da família',560,330,58,'#2a2135',OL,0,'Caveat',700);
    const rows=[['Mãe','O',.3],['Pai','O',1.5],['Eu','',2.6]];
    rows.forEach(([n,v,t0],i)=>{if(lt<t0)return;const y=560+i*260;txt(c,n+':',360,y,90,'#2a2135',OL,0,'Caveat',700);
      if(v){const p=prog(lt,t0+.3,t0+.6);c.globalAlpha=p;txt(c,v,700,y,120,'#3b6fd9',OL,0,'Caveat',700);c.globalAlpha=1;}});
    if(lt>4.0){const p=eback(prog(lt,4.0,4.3));c.save();c.translate(700,1080);c.scale(p,p);txt(c,'AB',0,0,160,'#e5384f',OL,0,'Caveat',700);c.lineWidth=8;c.strokeStyle='#e5384f';c.beginPath();c.ellipse(0,0,170,110,-.1,0,7);c.stroke();c.restore();}
    const hx=lt<3.9?lerp(900,760,prog(lt,2.6,3.6)):lerp(760,980,prog(lt,3.9,4.2)),hy=lt<3.9?lerp(1500,1260,prog(lt,2.6,3.6)):lerp(1260,1480,prog(lt,3.9,4.2));hand(c,hx,hy,1,MAYA.skin);
    c.save();c.translate(hx-40,hy-60);c.rotate(-.6);rr(c,-12,-160,24,200,6);fs(c,'#f2c84b',5);c.restore();}},
 // shock + impossible
 {a:31.6,b:34.8,cam:lt=>({x:540+Math.sin(lt*13)*5,y:kf(lt,[[0,1180],[3.2,1160]]),z:kf(lt,[[0,1.5],[3.2,1.85]])}),
  fx:lt=>({grey:.5}),
  draw:(c,lt,T)=>{classroom(c,T,['O + O = O','nunca AB']);
    person(c,{...MAYA,x:540,y:1700,s:1.2,expr:'shock',sweat:true,look:Math.sin(lt*3)*.5});
    },
  post:(c,lt)=>{const p=eback(prog(lt,.2,.5));if(p<=0)return;c.save();c.translate(540,330);c.scale(p,p);rr(c,-400,-110,800,220,30);fs(c,'#2f5a46',10,'#8b5a3c');txt(c,'O + O = AB ?',0,4,110,'#fff',OL,0,'Caveat',700);c.restore();
    if(lt>1.4){const q=eback(prog(lt,1.4,1.7));c.save();c.translate(540,330);c.scale(q,q);c.lineWidth=34;c.strokeStyle='rgba(229,56,79,.95)';c.lineCap='round';c.beginPath();c.moveTo(-330,-120);c.lineTo(330,120);c.moveTo(330,-120);c.lineTo(-330,120);c.stroke();c.restore();}}},
 // Bia laughs, class laughs
 {a:34.8,b:41.2,whip:-1,cam:lt=>({x:kf(lt,[[0,380],[3.6,380],[3.9,540]]),y:kf(lt,[[0,1100],[3.6,1100],[3.9,1150]]),z:kf(lt,[[0,1.5],[3.6,1.6],[3.9,1.0],[6.4,1.2]],eo),r:lt>3.8?Math.sin(lt*1.5)*.06:0}),
  fx:lt=>({red:lt>3.8?.12+.06*Math.sin(lt*8):0}),
  draw:(c,lt,T)=>{classroom(c,T);const all=lt>3.8;
    if(all){[[120,'#5aa0e0','short','#1f1a1a','#8d5a3b'],[930,'#f2c84b','spiky','#c9892e','#f2c29b'],[760,'#6bbf59','long','#7a4a2a','#c98b5e'],[160,'#9a7bd6','bun','#2a1a14','#f2c29b']].forEach(([x,sh,hs,hr,sk],i)=>{
      person(c,{x,y:i>2?1560:1600,s:.8,shirt:sh,hs,hair:hr,skin:sk,expr:'happyclosed',bob:-Math.abs(Math.sin(T*9+i))*12,armL:.4+Math.abs(Math.sin(T*9+i))*.5});});}
    person(c,{...BIA,x:380,y:1720,s:1.05,expr:'happyclosed',armR:1.7,look:1,bob:-Math.abs(Math.sin(T*9))*10});
    if(lt>.3&&lt<4.2){const p=eback(prog(lt,.3,.6));c.save();c.translate(420,880);c.scale(p,p);rr(c,-260,-70,520,140,40);fs(c,'#fff');txt(c,'Você é adotada!',0,4,52,'#e5384f',OL,0);c.restore();}
    if(all)person(c,{...MAYA,x:820,y:1900,s:1.0,expr:'sad',lookY:1,sweat:true});
    if(all)for(let i=0;i<5;i++){const p=(T*.8+i*.2)%1;c.globalAlpha=1-p;txt(c,'HAHA',200+i*170,1100-p*300,40+i*4,'#fff',OL,8);}c.globalAlpha=1;}},
 // night box
 {a:41.2,b:45.2,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1150],[4,1350]]),z:kf(lt,[[0,1.0],[4,1.45]])}),
  draw:(c,lt,T)=>{room(c,{wall:'#252d4a',wain:'#1e2540'});rr(c,600,300,300,340,10);fs(c,'#0f1733',10,'#141a30');circ(c,780,420,36,'#eef0ff',0);
    c.fillStyle='#5a3e2b';c.fillRect(-1000,1600,3200,800);
    const fl=c.createRadialGradient(500,1500,20,540,1550,500);fl.addColorStop(0,'rgba(255,240,190,.55)');fl.addColorStop(1,'rgba(255,240,190,0)');c.fillStyle=fl;c.fillRect(-500,900,2000,1100);
    person(c,{...MAYA,x:380,y:1720,s:1.0,expr:'neutral',lookY:1,look:.6,armR:1.0});
    const op=eo(prog(lt,.6,1.6));rr(c,520,1480,360,200,8);fs(c,'#b5703c',7);c.save();c.translate(520,1480);c.rotate(-op*1.2);rr(c,0,-30,360,34,6);fs(c,'#c98d60',7);c.restore();
    for(let i=0;i<4;i++){if(lt<1.6+i*.25)continue;c.save();c.translate(600+i*60,1460-(i%2)*20);c.rotate((i-1.5)*.15);rr(c,-50,-60,100,120,4);fs(c,'#fff',5);rr(c,-40,-50,80,80,2);fs(c,['#ffe1b3','#cfeefc','#ffd0d0','#e0f0c0'][i],3);c.restore();}}},
 // bracelet
 {a:45.2,b:49.5,cam:lt=>({x:540,y:960,z:kf(lt,[[0,.9],[2.4,1.0],[2.5,1.25],[4.3,1.35]],eo)}),
  fx:lt=>({flash:lt>2.4&&lt<2.7?(1-prog(lt,2.4,2.7))*.6:0}),
  draw:(c,lt,T)=>{c.fillStyle='#141a30';c.fillRect(-1000,-1000,3200,3200);const fl=c.createRadialGradient(540,960,40,540,960,700);fl.addColorStop(0,'rgba(255,240,190,.35)');fl.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=fl;c.fillRect(-1000,-1000,3200,3200);
    hand(c,320,1150,1.1,MAYA.skin);hand(c,760,1150,1.1,MAYA.skin);
    bracelet(c,540,960,1.0,lt>2.4?'BEBÊ DE HELENA VASCONCELOS':'BEBÊ DE ...','12/03 · HOSP. SÃO LUCAS',lt>2.4?1:.3);}},
 // phone: richest woman
 {a:49.5,b:53.7,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1000],[4.2,880]]),z:kf(lt,[[0,1.0],[4.2,1.2]])}),
  draw:(c,lt,T)=>{c.fillStyle='#141a30';c.fillRect(-1000,-1000,3200,3200);
    phone(c,540,960,1.25,cc=>{cc.fillStyle='#fff';cc.fillRect(-240,-450,480,900);rr(cc,-235,-440,470,80,0);fs(cc,'#c0392b',0);txt(cc,'NOTÍCIAS',0,-400,40,'#fff',OL,0);
      txt(cc,'A mulher mais',0,-300,40,'#2a2135',OL,0);txt(cc,'rica da cidade',0,-250,40,'#2a2135',OL,0);
      rr(cc,-200,-200,400,460,10);fs(cc,'#e6eef5',4);cc.save();rr(cc,-200,-200,400,460,10);cc.clip();
      skyline(cc,260,'#9fc0d6','#c3dbe9',5,-220,220,200,380);person(cc,{...HELENA,x:0,y:330,s:.75,expr:'smirk',armL:.2,armR:.2});necklace(cc,0,330,.75);cc.restore();
      txt(cc,'Helena Vasconcelos',0,310,40,'#2a2135',OL,0);txt(cc,'R$ 9 bilhões',0,370,48,'#2fa37a',OL,0);
      const p=eback(prog(lt,1.0,1.3));if(p>0){cc.save();cc.translate(120,-120);cc.scale(p,p);txt(cc,'💎',0,0,90,'#fff',OL,0);cc.restore();}});
    hand(c,250,1700,1.2,MAYA.skin);}},
 // phone: baby born same day
 {a:53.7,b:58.3,whip:1,cam:lt=>({x:kf(lt,[[0,540],[2.2,540],[2.4,620]]),y:kf(lt,[[0,960],[2.2,960],[2.4,1210]]),z:kf(lt,[[0,1.2],[2.2,1.25],[2.4,2.1],[4.6,2.2]],eo)}),
  draw:(c,lt,T)=>{c.fillStyle='#141a30';c.fillRect(-1000,-1000,3200,3200);
    phone(c,540,960,1.25,cc=>{cc.fillStyle='#fff';cc.fillRect(-240,-450,480,900);rr(cc,-235,-440,470,80,0);fs(cc,'#c0392b',0);txt(cc,'ARQUIVO · 13 ANOS ATRÁS',0,-400,30,'#fff',OL,0);
      rr(cc,-200,-330,400,420,10);fs(cc,'#f4f0e8',4);cc.save();rr(cc,-200,-330,400,420,10);cc.clip();cc.fillStyle='#dfe9f2';cc.fillRect(-200,-330,400,420);
      person(cc,{...HELENA,x:0,y:200,s:.7,expr:'happy',armL:1.1,armR:1.1});rr(cc,-60,-60,120,70,30);fs(cc,'#ffd1e0',4);circ(cc,-30,-30,22,'#f2c29b',3);cc.restore();
      txt(cc,'Nasce Valentina',0,150,44,'#2a2135',OL,0);txt(cc,'12/03 · Hosp. São Lucas',0,210,32,'#5a6a7a',OL,0);
      if(lt>2.2){cc.lineWidth=7;cc.strokeStyle='#e5384f';cc.beginPath();cc.ellipse(0,210,200,40,0,0,7*clamp((lt-2.2)/.4));cc.stroke();}});
    hand(c,250,1700,1.2,MAYA.skin);}},
 // split: Valentina vs Rosa
 {a:58.3,b:62.1,whip:-1,cam:lt=>({x:540,y:960,z:kf(lt,[[0,1.0],[3.8,1.15]])}),
  draw:(c,lt,T)=>{c.fillStyle='#141a30';c.fillRect(-1000,-1000,3200,3200);
    framePhoto(c,290,850,420,620,-.04,cc=>{cc.fillStyle='#e8d5ff';cc.fillRect(-300,-400,600,800);person(cc,{...VAL,x:0,y:520,s:.85,expr:'smirk'});});
    const p=eo(prog(lt,1.2,1.8));if(p>0)framePhoto(c,lerp(1400,790,p),850,420,620,.04,cc=>{cc.fillStyle='#ffe1b3';cc.fillRect(-300,-400,600,800);person(cc,{...ROSA,x:0,y:520,s:.85,expr:'smirk'});});
    txt(c,'VALENTINA',290,1250,50,'#fff',OL,10);if(p>0)txt(c,'ROSA',lerp(1400,790,p),1250,50,'#fff',OL,10);
    if(lt>2.4){const q=eback(prog(lt,2.4,2.7));c.save();c.translate(540,300);c.scale(q,q);txt(c,'= MESMO ROSTO =',0,0,72,'#ffd23f',OL,12);c.restore();}}},
 // walk to mansion
 {a:62.1,b:65.4,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,600],[3.3,1250]],eio),z:kf(lt,[[0,.85],[3.3,1.05]])}),
  draw:(c,lt,T)=>{mansion(c,T,0,0);person(c,{...MAYA,x:540,y:lerp(2050,1900,lt/3.3),s:1.05,back:true,walk:T*8});}},
 // gate opens
 {a:65.4,b:68.6,cam:lt=>({x:540,y:kf(lt,[[0,1300],[3.2,1350]]),z:kf(lt,[[0,1.1],[3.2,1.5]])}),
  draw:(c,lt,T)=>{mansion(c,T,eo(prog(lt,.2,2.0)),0);const ap=eo(prog(lt,1.6,2.8));
    if(ap>0){c.globalAlpha=ap;person(c,{...VAL,x:540,y:lerp(1560,1640,ap),s:.9,expr:'smirk',grey:1-ap});c.globalAlpha=1;}
    person(c,{...MAYA,x:420,y:1980,s:1.15,back:true});}},
 // Valentina: "I knew you'd come"
 {a:68.6,b:73.3,cam:lt=>{const sm=lt>3.6;return{x:sm?kf(lt,[[3.6,700],[4.7,700]]):540,y:sm?1150:kf(lt,[[0,1250],[3.6,1150]]),z:sm?kf(lt,[[3.6,1.2],[3.9,2.4],[4.7,2.5]],eo):kf(lt,[[0,1.3],[3.6,1.8]],eio)};},
  fx:lt=>({flash:lt>3.6&&lt<3.9?(1-prog(lt,3.6,3.9))*.5:0,black:lt>4.4?prog(lt,4.4,4.7):0}),
  draw:(c,lt,T)=>{mansion(c,T,1,0);c.fillStyle='rgba(20,10,30,.25)';c.fillRect(-1500,-1500,4500,4000);
    person(c,{...VAL,x:420,y:1900,s:1.15,expr:'smirk',look:.7,armL:.3,armR:.3});
    person(c,{...MAYA,x:760,y:1960,s:1.1,expr:lt>3.6?'shock':'neutral',look:-.8,sweat:lt>3.6});}},
 {a:73.3,b:77,cam:lt=>({x:540,y:960,z:kf(lt,[[0,1.08],[3.7,1]])}),draw:(c,lt,T)=>endCard(c,lt,'PARTE 2')}
);
