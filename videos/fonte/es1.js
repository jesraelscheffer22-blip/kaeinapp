// ===== "A Melhor Amiga Dela" — parte única, refeita no estilo do Noel =====
const S=[];const add=(d,o)=>S.push({d,...o});
const J=(o)=>Object.assign({},JESA,o),A=(o)=>Object.assign({},ANA,o),L=(o)=>Object.assign({},LIVIA,o);
const GREYL=o=>L(Object.assign({grey:.55},o));

// 1 — GANCHO: Lívia chorando na janela do ônibus (chuva)
add(3.4,{pk:[[0,.12],[2.4,.1]],cam:lt=>({x:540,y:kf(lt,[[0,1150],[3.4,1000]]),z:kf(lt,[[0,1.0],[3.4,1.45]],eo)}),fx:lt=>({grey:.35,flash:lt<.15?.8*(1-lt/.15):0}),
 draw:(c,lt,T)=>{busInterior(c,T,{dusk:true,rain:true,speed:300,dim:.25});busSeat(c,540,1180,700,'#2e4a7a');
   const Lv=L({x:540,y:1470,s:1.05,expr:'sad',look:-1,lookY:-.3,blink:lt>2.5&&lt<2.65});c.save();c.beginPath();c.rect(-600,-600,2300,1780);c.clip();person(c,Lv);c.restore();tearStream(c,Lv,T,prog(lt,.3,.8));
   rr(c,160,1180,760,520,40);fs(c,'#2e4a7a',8);rainFx(c,T,60,'rgba(200,220,255,.35)');}});
// 2 — GANCHO: Jesa mandando mensagem sem resposta
add(3.4,{whip:1,pk:[[.2,.08],[2.2,.14]],cam:lt=>({x:540,y:900,z:kf(lt,[[0,1.0],[3.4,1.18]])}),fx:lt=>({flash:lt>3.0?.9*prog(lt,3.0,3.4):0,flashCol:'255,255,255',ghost:lt>2.8?14*prog(lt,2.8,3.4):0}),
 draw:(c,lt,T)=>{bedroomNight(c,T,{glow:.5,gx:540,gy:900});phone(c,540,900,1.05,{name:'Lívia 💛',col:'#d6a23a',clock:'00:12',msgs:[{t:'Lívia?',me:1,p:prog(lt,.2,.4)},{t:'tá brava comigo?',me:1,p:prog(lt,.9,1.1)},{t:'fala cmg pfv',me:1,p:prog(lt,1.6,1.8)}],unread:lt>2?'visto por último ontem':null});
   if(lt>2.2){const p=prog(lt,2.2,2.5);c.save();c.translate(540,1160);c.scale(eback(p),eback(p));rr(c,-200,-44,400,88,44);fs(c,'#e8574a',6);txt(c,'SEM RESPOSTA',0,4,42,'#fff',OL,0);c.restore();}}});
// 3 — "Depois daquele dia" (rebobina) — sala de aula
add(3.6,{whip:-1,pk:[[.1,.1]],cam:lt=>({x:kf(lt,[[0,420],[3.6,520]]),y:1150,z:kf(lt,[[0,1.15],[3.6,1.3]])}),fx:lt=>({ghost:lt<.4?18*(1-lt/.4):0}),
 draw:(c,lt,T)=>{classroom(c,T,{});
   deskKid(c,kid(3,{x:880,y:1700,s:.85,expr:'happy',look:-1}));deskKid(c,kid(1,{x:1120,y:1700,s:.85,expr:'happyclosed',look:-1}));
   deskKid(c,J({x:400,y:1750,s:.95,expr:'sad',lookY:.6}));
   bubble(c,1000,1000,'kkkkk',prog(lt,.5,.7),{size:40,bg:'#fff'});}});
// 4 — sorria no grupo, fazia piada (pátio)
add(3.8,{whip:1,pk:[[.1,.06],[1.9,.1]],cam:lt=>({x:kf(lt,[[0,420],[3.8,640]]),y:1100,z:kf(lt,[[0,1.2],[3.8,1.35]])}),
 draw:(c,lt,T)=>{courtyard(c,T);const y=1330;const ppl=[kid(0,{x:60,y:y+60,s:.85,expr:'happy',look:1}),kid(2,{x:300,y:y+60,s:.85,expr:'happyclosed',look:1}),J({x:540,y:y+60,s:.9,expr:lt>1.9?'happyclosed':'happy',armR:lt>1.9?2.4:.4}),kid(4,{x:780,y:y+60,s:.85,expr:'happyclosed',look:-1}),kid(5,{x:1020,y:y+60,s:.85,expr:'happy',look:-1})];
   lunchTable(c,y-130,T,ppl);if(lt>1.9){for(const x of [300,780])txt(c,'HAHA',x,950-Math.sin(T*8)*8,44,'#ffd23f',OL,8);}}});
// 5 — fingia que tava tudo bem (máscara que racha)
add(3.4,{whip:-1,pk:[[.1,.08],[2.0,.16]],cam:lt=>({x:540,y:kf(lt,[[0,1080],[3.4,1000]]),z:kf(lt,[[0,1.0],[3.4,1.18]])}),fx:lt=>({grey:lt>2.0?.5*prog(lt,2,2.6):0}),
 draw:(c,lt,T)=>{courtyard(c,T);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(-1600,-1600,4300,4800);const Jo=J({x:540,y:2550,s:2.6,expr:lt<2?'happy':'sad',lookY:lt>2?.5:0});person(c,Jo);
   if(lt>2.0){const p=prog(lt,2.0,2.4);c.strokeStyle=OL;c.lineWidth=7;c.beginPath();c.moveTo(540,1300);c.lineTo(520+20*p,1360);c.lineTo(560,1420*p+1360*(1-p));c.lineTo(530,1480*p+1400*(1-p));c.stroke();}
   if(lt>2.6)tearStream(c,Jo,T,prog(lt,2.6,3));}});
// 6 — os meses foram passando (calendário)
add(3.4,{whip:1,pk:[[.1,.06]],cam:lt=>({x:540,y:960,z:kf(lt,[[0,1.0],[3.4,1.08]])}),
 draw:(c,lt,T)=>{sunburst(c,540,960,'#dfe7f2','#eef3f9',T*.5);const M=[['JULHO','#f2a33a'],['AGOSTO','#3aa17e'],['SETEMBRO','#8a6ad6']];const i=Math.min(2,Math.floor(lt/1.1)),f=(lt%1.1)/1.1;
   for(let k=0;k<6;k++){const p=(T*.25+k/6)%1;c.save();c.translate(100+rnd(k)*900+Math.sin(T+k)*60,-100+p*2100);c.rotate(T*2+k);c.beginPath();c.ellipse(0,0,26,14,0,0,7);fs(c,['#f2a33a','#e8574a','#c9a24a'][k%3],3);c.restore();}
   calendarPage(c,540,900,1.15,M[i][0],M[i][1],f);if(i<2&&f>.75){c.save();c.translate(540,900-345*1.15);c.scale(1,1-(f-.75)*4);c.translate(-540,-(900-345*1.15));calendarPage(c,540,900,1.15,M[i][0],M[i][1],1);c.restore();}}});
// 7 — numa noite, o celular vibrou
add(3.4,{whip:-1,pk:[[.1,.06],[1.6,.12]],cam:lt=>({x:kf(lt,[[0,540],[3.4,640]]),y:1300,z:kf(lt,[[0,1.25],[3.4,1.5]]),r:lt>1.6&&lt<2.4?Math.sin(lt*70)*.006:0}),
 draw:(c,lt,T)=>{bedroomNight(c,T,{glow:lt>1.6?.6:0,gx:760,gy:1350,gr:500});bedFrame(c,540,1700,1.0);
   const Jo=J({x:420,y:1820,s:.9,expr:lt>1.6?'shock':'neutral',blink:lt<1.6,look:lt>1.6?1:0,lookY:.3,sit:'hide'});person(c,Jo);rr(c,0,1600,900,180,30);fs(c,'#4a6ab8',7);
   const buzz=lt>1.6?Math.sin(T*90)*8:0;c.save();c.translate(780+buzz,1560);c.rotate(-.2);rr(c,-46,-80,92,160,16);fs(c,'#121218',5);rr(c,-38,-70,76,140,10);fs(c,lt>1.6?'#9fb8ff':'#222',0);c.restore();
   if(lt>1.6)for(let k=0;k<2;k++){c.lineWidth=6;c.strokeStyle='#cfe0ff';const r=60+k*30+((T*4)%1)*20;c.beginPath();c.arc(780,1560,r,-.6,.6);c.stroke();c.beginPath();c.arc(780,1560,r,Math.PI-.6,Math.PI+.6);c.stroke();}}});
// 8 — era a Ana (tela bloqueada)
add(3.2,{whip:1,pk:[[.1,.06],[1.0,.14]],cam:lt=>({x:540,y:900,z:kf(lt,[[0,.95],[3.2,1.12]])}),
 draw:(c,lt,T)=>{c.fillStyle='#0b0e20';c.fillRect(-1600,-1600,4300,4800);glowDot(c,540,900,800,'#6a5ad0',.4);phone(c,540,900,1.05,{lock:true,time:'23:41',notif:prog(lt,.9,1.2),name:'Ana',notifText:'oiii, tu é o Jesa né? 😊'});}});
// 9 — a melhor amiga da Lívia (apresentação)
add(3.6,{whip:1,pk:[[.1,.1],[1.6,.1]],cam:lt=>({x:540,y:kf(lt,[[0,1150],[3.6,1080]]),z:kf(lt,[[0,1.2],[3.6,1.05]])}),
 draw:(c,lt,T)=>{sunburst(c,540,900,'#9fe0c4','#bdeedb',T);sparkles(c,540,900,600,T,24,'#fff');const Ao=A({x:540,y:2350,s:2.3,expr:lt<1.6?'happy':'happyclosed',armR:2.6,t:T});person(c,Ao);
   tag(c,540,560,'Ana','#3aa17e',prog(lt,.3,.6));if(lt>1.4){const p=eback(prog(lt,1.4,1.8));c.save();c.translate(540,660);c.scale(p,p);rr(c,-280,-40,560,80,40);fs(c,'#ffd23f',6);txt(c,'melhor amiga da Lívia',0,4,42,'#2a2135','rgba(0,0,0,0)',0);c.restore();}}});
// 10 — conversa boba
add(4.0,{whip:-1,pk:[[.1,.06]],cam:lt=>({x:540,y:kf(lt,[[0,820],[4,1020]]),z:kf(lt,[[0,1.05],[4,1.1]])}),
 draw:(c,lt,T)=>{c.fillStyle='#0b0e20';c.fillRect(-1600,-1600,4300,4800);glowDot(c,540,900,800,'#3aa17e',.25);
   phone(c,540,960,1.05,{name:'Ana',status:'online',clock:'23:44',msgs:[{t:'oiii, tu é o Jesa né? 😊',p:1},{t:'sou kkk',me:1,p:prog(lt,.3,.5)},{t:'a Lívia fala de vc',p:prog(lt,1.1,1.3)},{t:'fala bem ou mal? kkkk',me:1,p:prog(lt,1.9,2.1)},{t:'bem 👀',p:prog(lt,3.0,3.2)}],typing:lt>2.3&&lt<3?T:0});}});
// 11 — respondia rápido / puxava assunto
add(4.0,{whip:1,pk:[[.1,.06],[2.6,.1]],cam:lt=>({x:540,y:kf(lt,[[0,820],[4,1000]]),z:kf(lt,[[0,1.05],[4,1.12]])}),
 draw:(c,lt,T)=>{c.fillStyle='#0b0e20';c.fillRect(-1600,-1600,4300,4800);glowDot(c,540,900,800,'#ff6b8a',.2);
   phone(c,540,960,1.05,{name:'Ana',status:'digitando...',clock:'00:37',msgs:[{t:'vou dormir',me:1,p:prog(lt,.1,.3)},{t:'jaaa?',p:prog(lt,.6,.8)},{t:'fica mais um pouco 🥺',p:prog(lt,1.3,1.5)},{t:'kkk tá bom',me:1,p:prog(lt,2.4,2.6)},{t:'😊😊',p:prog(lt,3.1,3.3)}]});
   if(lt>2.6)hearts(c,860,700,T,4,'#ff6b8a',200);}});
// 12 — na escola, dava um jeito de sentar perto
add(3.8,{whip:-1,pk:[[.1,.06],[1.8,.12]],cam:lt=>({x:kf(lt,[[0,460],[3.8,560]]),y:1150,z:kf(lt,[[0,1.1],[3.8,1.3]])}),
 draw:(c,lt,T)=>{courtyard(c,T);const y=1330;const ax=lerp(1300,700,eo(prog(lt,.2,1.6)));const ppl=[J({x:420,y:y+40,s:.85,expr:lt>1.8?'shock':'neutral',look:lt>1.8?1:0}),A({x:ax,y:y+40+(lt<1.6?-Math.abs(Math.sin(T*10))*14:0),s:.82,expr:'happy',look:-1,t:T,armL:lt>1.6?1.0:.2})];
   lunchTable(c,y-130,T,ppl);if(lt>1.8)sweatDrop(c,520,960,1.2);if(lt>1.8)hearts(c,700,900,T,3,'#ff6b8a',160);}});
// 13 — diferente da Lívia (tela dividida)
add(4.0,{whip:1,pk:[[.1,.06],[2.2,.1]],cam:lt=>({x:540,y:1000,z:1.0}),
 draw:(c,lt,T)=>{c.save();c.beginPath();c.rect(-600,-600,1140,3000);c.clip();hallway(c,T,{dim:.25});c.save();c.translate(-160,0);person(c,GREYL({x:540,y:1700,s:.9,expr:'sad',lookY:.6,look:1,armL:.1,armR:.1}));c.restore();tag(c,380,800,'Lívia','#8a8aa0',prog(lt,.3,.6));c.restore();
   c.save();c.beginPath();c.rect(540,-600,1700,3000);c.clip();sunburst(c,810,1000,'#9fe0c4','#bdeedb',T);person(c,A({x:810,y:1700,s:.9,expr:'happy',armR:2.7,t:T}));hearts(c,810,1100,T,4,'#ff6b8a',220);tag(c,810,800,'Ana','#3aa17e',prog(lt,1.2,1.5));c.restore();
   c.fillStyle='#fff';c.fillRect(530,-600,20,3000);}});
// 14 — e deixava isso bem claro
add(3.4,{whip:-1,pk:[[.1,.1],[1.5,.12]],cam:lt=>({x:540,y:kf(lt,[[0,1100],[3.4,1050]]),z:kf(lt,[[0,1.1],[3.4,1.25]])}),
 draw:(c,lt,T)=>{sunburst(c,540,900,'#ffb3c8','#ffd0dc',T);hearts(c,540,1000,T,8,'#ff4d7a',700);const wink=lt>1.5&&lt<2.2;person(c,A({x:540,y:2350,s:2.3,expr:wink?'happyclosed':'happy',t:T,armL:.3,armR:.3}));
   for(const sd of[-1,1]){c.fillStyle='rgba(255,90,130,.35)';c.beginPath();c.ellipse(540+sd*150,2350-2.3*380,46,26,0,0,7);c.fill();}}});
// 15 — "Ela gosta... de mim?" (espelho)
add(3.6,{whip:1,pk:[[.1,.06],[2.0,.14]],cam:lt=>({x:540,y:kf(lt,[[0,1080],[3.6,1000]]),z:kf(lt,[[0,1.0],[3.6,1.2]])}),
 draw:(c,lt,T)=>{mirrorRoom(c,T);rr(c,190,280,700,900,20);fs(c,'#e9f4f7',10,'#9aa');c.save();c.beginPath();c.roundRect(190,280,700,900,20);c.clip();c.fillStyle='#bcd6db';c.fillRect(190,280,700,900);person(c,J({x:540,y:1420,s:1.1,expr:lt>2?'shock':'neutral',look:0}));c.fillStyle='rgba(255,255,255,.2)';c.beginPath();c.moveTo(220,300);c.lineTo(400,300);c.lineTo(220,600);c.fill();c.restore();
   rr(c,120,1180,840,120,20);fs(c,'#f4f6f8',8);person(c,J({x:540,y:2250,s:1.25,back:true}));if(lt>2)qmarks(c,540,560,T,3);}});
// 16 — pela primeira vez, alguém escolhia ele
add(3.6,{whip:-1,pk:[[.1,.1],[1.8,.14]],cam:lt=>({x:540,y:kf(lt,[[0,1100],[3.6,1040]]),z:kf(lt,[[0,1.05],[3.6,1.2]])}),
 draw:(c,lt,T)=>{sunburst(c,540,900,'#ffcf5a','#ffe08a',T);sparkles(c,540,900,700,T,30,'#fff');const Jo=J({x:540,y:2380,s:2.3,expr:lt<1.8?'shock':'happy'});person(c,Jo);if(lt>1.8)tearStream(c,Jo,T,.8);}});
// 17 — e o Jesa começou a gostar disso
add(3.6,{whip:1,pk:[[.1,.06]],cam:lt=>({x:kf(lt,[[0,500],[3.6,600]]),y:1250,z:kf(lt,[[0,1.05],[3.6,1.25]])}),
 draw:(c,lt,T)=>{bedroomNight(c,T,{glow:.6,gx:600,gy:1250,gr:600});bedFrame(c,540,1700,1.0);const Jo=J({x:520,y:1820,s:.9,expr:'happyclosed',sit:'hide',armR:2.2});person(c,Jo);rr(c,0,1600,900,180,30);fs(c,'#4a6ab8',7);
   c.save();c.translate(660,1380);rr(c,-46,-80,92,160,16);fs(c,'#121218',5);rr(c,-38,-70,76,140,10);fs(c,'#cfe0ff',0);c.restore();bubble(c,700,1080,'boa noite, Ana 😊',prog(lt,.6,.8),{size:40,bg:'#3aa17e'});hearts(c,600,1100,T,5,'#ff6b8a',300);}});
// 18 — o dia do passeio da escola (rua + ônibus)
add(3.8,{whip:-1,pk:[[.1,.06],[1.2,.1]],cam:lt=>({x:kf(lt,[[0,360],[3.8,700]]),y:1150,z:kf(lt,[[0,1.0],[3.8,1.08]])}),
 draw:(c,lt,T)=>{cityDay(c,T,{});schoolBus(c,lerp(-500,600,eo(prog(lt,0,2.6))),1620,.95,T,{move:lt<2.6,banner:'PASSEIO DA ESCOLA',faces:[kid(0,{expr:'happy'}),kid(1,{expr:'happyclosed'}),kid(2,{expr:'happy'}),J({expr:'happy'}),null,kid(4,{expr:'happy'})]});
   if(lt<2.6)for(let k=0;k<5;k++){c.globalAlpha=.4;circ(c,lerp(-500,600,eo(prog(lt,0,2.6)))-480-k*60,1600-k*10,30+k*10,'#ccc',0);c.globalAlpha=1;}}});
// 19 — no ônibus: "Posso sentar aqui?" / "Pode sentar, ué."
add(4.2,{whip:1,pk:[[.1,.06],[2.2,.12]],cam:lt=>({x:kf(lt,[[0,600],[4.2,500]]),y:1100,z:kf(lt,[[0,1.05],[4.2,1.22]])}),
 draw:(c,lt,T)=>{busInterior(c,T,{speed:500});busSeat(c,950,1000,520);const ax=lerp(1300,880,eo(prog(lt,.2,1.2)));person(c,A({x:ax,y:1660,s:.9,expr:'happy',look:-1,t:T,armL:lt>1.2?.9:.3}));
   busSeat(c,400,1080,620);c.save();c.beginPath();c.rect(-600,-600,2300,1660);c.clip();person(c,J({x:360,y:1290,s:.9,expr:lt>2.2?'happy':'neutral',look:1,lookY:lt<2.2?.2:0}));c.restore();rr(c,90,1060,620,560,40);fs(c,'#3a64a8',8);
   if(lt>1.4&&lt<2.2)qmarks(c,360,900,T,1);}});
// 20 — passaram o passeio inteiro juntos (parque)
add(3.8,{whip:-1,pk:[[.1,.06]],cam:lt=>({x:kf(lt,[[0,440],[3.8,560]]),y:1200,z:kf(lt,[[0,1.05],[3.8,1.15]])}),
 draw:(c,lt,T)=>{park(c,T);const w=T*6;const x=lerp(240,420,prog(lt,0,3.8));person(c,J({x:x,y:1800,s:.85,expr:'happyclosed',walk:w,armR:.5,bob:-Math.abs(Math.sin(w))*8}));person(c,A({x:x+190,y:1800,s:.82,expr:'happy',walk:w+1,t:T,look:-1,armL:.5,bob:-Math.abs(Math.sin(w+1))*8}));hearts(c,x+95,1300,T,3,'#ff6b8a',160);}});
// 21 — dividiram o lanche, riram de tudo (fotos)
add(3.8,{whip:1,pk:[[.1,.06],[.9,.06],[1.8,.06],[2.7,.06]],cam:lt=>({x:540,y:kf(lt,[[0,950],[3.8,1000]]),z:kf(lt,[[0,1.0],[3.8,1.08]])}),fx:lt=>({flash:[.9,1.8,2.7].some(q=>lt>q&&lt<q+.12)?.6:0}),
 draw:(c,lt,T)=>{c.fillStyle='#c98a4e';c.fillRect(-1600,-1600,4300,4800);c.fillStyle='rgba(0,0,0,.06)';for(let y=-600;y<2600;y+=70)c.fillRect(-1600,y,4300,5);
   polaroid(c,330,620,-.12,.95,cc=>{park(cc,T);person(cc,J({x:-60,y:300,s:.45,expr:'happyclosed',armR:1.2}));person(cc,A({x:70,y:300,s:.43,expr:'happy',armL:1.2}));cc.save();cc.translate(0,-40);rr(cc,-60,-14,120,28,10);fs(cc,'#f2c14b',3);cc.restore();},prog(lt,.2,.5));
   polaroid(c,740,880,.1,.95,cc=>{sunburst(cc,0,0,'#ffcf5a','#ffe08a',T);person(cc,J({x:-70,y:320,s:.5,expr:'happyclosed'}));person(cc,A({x:70,y:320,s:.48,expr:'happyclosed',armR:2.6}));},prog(lt,1.0,1.3));
   polaroid(c,420,1180,.05,.95,cc=>{cc.fillStyle='#bfe3f7';cc.fillRect(-300,-300,600,600);person(cc,A({x:20,y:330,s:.6,expr:'happy',armR:2.6,armL:2.6}));txt(cc,'HAHA',0,-150,60,'#ffd23f',OL,8);},prog(lt,1.9,2.2));
   polaroid(c,760,420,-.08,.8,cc=>{park(cc,T);person(cc,J({x:0,y:320,s:.55,expr:'happy',armR:2.4}));},prog(lt,2.8,3.1));}});
// 22 — fazia tempo que ele não se sentia assim. Leve.
add(4.0,{whip:-1,pk:[[.1,.06],[2.4,.1]],cam:lt=>({x:540,y:kf(lt,[[0,1100],[4,1020]]),z:kf(lt,[[0,1.05],[4,1.2]])}),
 draw:(c,lt,T)=>{if(lt<2.3)park(c,T);else{sunburst(c,540,1000,'#ffcf5a','#ffe08a',T*.5);sparkles(c,540,900,700,T,30,'#fff');}
   const Jo=J({x:540,y:2380,s:2.3,expr:lt<2.3?'happy':'happyclosed'});person(c,Jo);if(lt>2.3)for(let k=0;k<8;k++){const p=(T*.3+k/8)%1;c.globalAlpha=Math.sin(p*Math.PI)*.8;c.save();c.translate(200+k*100,1400-p*900);c.rotate(Math.sin(T+k));c.beginPath();c.ellipse(0,0,24,10,0,0,7);fs(c,'#fff',3);c.restore();}c.globalAlpha=1;}});
// 23 — mas ele não percebeu que alguém tava olhando
add(4.0,{whip:1,pk:[[.1,.06],[2.6,.14]],cam:lt=>({x:kf(lt,[[0,420],[2.2,420],[3.0,1080],[4,1120]],eio),y:kf(lt,[[0,1250],[2.2,1250],[3,1180]]),z:kf(lt,[[0,1.0],[2.2,1.0],[3.0,1.6],[4,1.7]],eio)}),fx:lt=>({grey:lt>2.6?.25:0}),
 draw:(c,lt,T)=>{park(c,T);person(c,J({x:240,y:1800,s:.8,expr:'happyclosed',armR:.6}));person(c,A({x:420,y:1800,s:.78,expr:'happy',look:-1,t:T}));
   c.save();c.translate(1180,1500);rr(c,-30,-560,60,560,14);fs(c,'#7a5236',6);c.restore();person(c,GREYL({x:1110,y:1380,s:.45,expr:'sad',look:-1,lookY:.1}));tree(c,1260,1390,.7,T,'#3f8d55');}});
// 24 — a Lívia
add(3.2,{pk:[[.1,.16]],cam:lt=>({x:540,y:kf(lt,[[0,1080],[3.2,1000]]),z:kf(lt,[[0,1.2],[3.2,1.38]])}),fx:lt=>({grey:.3}),
 draw:(c,lt,T)=>{park(c,T,{grey:.45});c.fillStyle='rgba(20,30,50,.25)';c.fillRect(-1600,-1600,4300,4800);const Lv=GREYL({x:540,y:2400,s:2.3,expr:'sad',lookY:.2,look:-.6});person(c,Lv);tearStream(c,Lv,T,prog(lt,.8,1.4));}});
// 25 — na volta, ela foi olhando pela janela
add(4.0,{whip:-1,pk:[[.1,.06]],cam:lt=>({x:540,y:kf(lt,[[0,1150],[4,1050]]),z:kf(lt,[[0,1.0],[4,1.25]])}),fx:lt=>({grey:.4}),
 draw:(c,lt,T)=>{busInterior(c,T,{dusk:true,rain:true,speed:260,dim:.3});busSeat(c,540,1180,700,'#2e4a7a');c.save();c.beginPath();c.rect(-600,-600,2300,1780);c.clip();person(c,L({x:540,y:1420,s:1.1,expr:'sad',look:-1,lookY:-.2}));c.restore();rr(c,160,1180,760,520,40);fs(c,'#2e4a7a',8);rainFx(c,T,60,'rgba(200,220,255,.3)');}});
// 26 — "Lívia? Tá tudo bem?" (corredor)
add(4.2,{whip:1,pk:[[.1,.06],[2.4,.14]],cam:lt=>({x:kf(lt,[[0,460],[4.2,560]]),y:1200,z:kf(lt,[[0,1.05],[4.2,1.22]])}),
 draw:(c,lt,T)=>{hallway(c,T,{dim:.1});const away=lt>2.4;const lx=away?lerp(720,1300,ei(prog(lt,2.6,4.2))):720;person(c,L({x:lx,y:1800,s:.9,expr:'sad',back:away,walk:away?T*6:null}));
   person(c,J({x:340,y:1800,s:.92,expr:away?'sad':'neutral',look:1,armR:lt<2.4?1.4:.3}));if(away)sweatDrop(c,440,1320,1);}});
// 27 — nem naquele dia, nem nos outros
add(4.0,{whip:-1,pk:[[.1,.06],[2.2,.1]],cam:lt=>({x:540,y:kf(lt,[[0,880],[4,1000]]),z:kf(lt,[[0,1.05],[4,1.15]])}),
 draw:(c,lt,T)=>{c.fillStyle='#0b0e20';c.fillRect(-1600,-1600,4300,4800);const d=lt<2?'SEXTA':lt<3?'SÁBADO':'DOMINGO';
   phone(c,540,960,1.05,{name:'Lívia 💛',col:'#d6a23a',clock:'21:0'+Math.floor(lt*2),msgs:[{t:'Lívia?',me:1,p:1},{t:'tá brava comigo?',me:1,p:1},{t:'fala cmg pfv',me:1,p:prog(lt,.3,.5)},{t:'oi?',me:1,p:prog(lt,2.2,2.4)},{t:'😔',me:1,p:prog(lt,3.0,3.2)}],unread:'não visualizada'});
   txt(c,d,540,330,70,'#ffd23f',OL,10);}});
// 28 — não fazia ideia do porquê
add(3.6,{whip:1,pk:[[.1,.06],[1.6,.1]],cam:lt=>({x:540,y:kf(lt,[[0,1150],[3.6,1100]]),z:kf(lt,[[0,1.15],[3.6,1.35]])}),
 draw:(c,lt,T)=>{classroom(c,T,{dim:.15});deskKid(c,J({x:540,y:1750,s:1.0,expr:'sad',lookY:-.4}));if(lt>.8)qmarks(c,540,1000,T,3);}});
// 29 — até aquele dia... na sala de aula (bilhete)
add(5.2,{whip:-1,pk:[[.1,.06],[2.6,.2],[4.0,.12]],cam:lt=>({x:540,y:kf(lt,[[0,1100],[2.4,1300],[2.6,1330],[5.2,1320]]),z:kf(lt,[[0,1.0],[2.4,1.1],[2.6,1.7],[5.2,1.9]],eio),r:lt>4?Math.sin(lt*40)*.008:0}),fx:lt=>({flash:lt>2.6&&lt<2.8?.6:0,red:lt>4?.15*Math.abs(Math.sin(lt*6)):0}),
 draw:(c,lt,T)=>{classroom(c,T,{});const row=(y,s,list)=>list.forEach((k,i)=>deskKid(c,Object.assign(k,{y,s})));
   row(1500,.62,[kid(0,{x:180,expr:'neutral'}),kid(3,{x:430,expr:'happy'}),kid(5,{x:680,expr:'neutral'}),kid(2,{x:930,expr:'happy'})]);
   deskKid(c,J({x:540,y:1900,s:.9,expr:lt>2.6?'shock':'neutral',lookY:lt>2.6?.8:0}));deskKid(c,L({x:150,y:1900,s:.85,expr:'sad',look:1,lookY:.4}));deskKid(c,A({x:930,y:1900,s:.85,expr:'happy',look:-1,t:T}));
   const p=prog(lt,.8,2.2);c.save();c.translate(lerp(150,540,eio(p)),lerp(1700,1790,eio(p))-Math.sin(p*Math.PI)*300);c.rotate(p*6);rr(c,-30,-20,60,40,4);fs(c,'#fff8d6',4);c.restore();
   noteCard(c,540,1150,.5,-.04,['Jesa,','precisamos','conversar. — L'],prog(lt,2.6,2.9));}});
// 30 — preto
add(1.4,{cam:lt=>({x:540,y:960,z:1}),fx:lt=>({black:1}),draw:(c)=>{c.fillStyle='#000';c.fillRect(-1600,-1600,4300,4800);}});

for(const sc of S){const cam0=sc.cam,ph=sc.d,P=[[0,.05],...(sc.pk||[])];sc.cam=lt=>{const r=Object.assign({r:0},cam0(lt));let k=0;for(const [t,a] of P){if(lt<t)continue;const d=lt-t;k+=a*Math.min(1,d/.07)*Math.exp(-d*5);}
  r.z*=1+k;r.x+=Math.sin(lt*1.3+ph)*6;r.y+=Math.cos(lt*1.1)*6;r.r+=Math.sin(lt*.8)*.004;return r;};}
SC.length=0;{let t=0;for(const s of S){s.a=+t.toFixed(2);t+=s.d;s.b=+t.toFixed(2);delete s.d;SC.push(s);}}
