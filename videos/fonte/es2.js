// ===== "A Melhor Amiga Dela" — versão simples, no estilo do Noel =====
const S=[];const add=(d,o)=>S.push({d,...o});
const J=o=>Object.assign({},JS,o),A=o=>Object.assign({},AN,o),L=o=>Object.assign({},LV,o),K=(i,o)=>Object.assign({},KS[i%4],o);
const bgGrad=(c,a,b)=>{const g=c.createLinearGradient(0,-400,0,2300);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(-1600,-1600,4300,4800);};
const nightBg=(c,T)=>{bgGrad(c,'#141a44','#3a4a9a');for(let i=0;i<60;i++){c.globalAlpha=.4+.6*Math.abs(Math.sin(T*2+i));circ(c,-300+rnd(i)*1700,-200+rnd(i+7)*2300,3+rnd(i+3)*3,'#fff',0);}c.globalAlpha=1;};
// sentado numa carteira (pernas escondidas)
const atDesk=(c,o)=>{person(c,Object.assign({sit:'hide'},o));const s=o.s||1;rr(c,o.x-170*s,o.y-210*s,340*s,40*s,10);fs(c,'#c98a4e',6);rr(c,o.x-150*s,o.y-170*s,300*s,170*s,8);fs(c,'#b07842',6);};
const seated=(c,o,w)=>{const s=o.s||1;seatBack(c,o.x,o.y-560*s,w);person(c,Object.assign({sit:'hide'},o));seatFront(c,o.x,o.y-200*s,w);};
const phoneLit=(c,x,y,lit)=>{c.save();c.translate(x,y);c.rotate(-.15);rr(c,-36,-62,72,124,12);fs(c,'#1a1a22',5);rr(c,-28,-52,56,104,8);fs(c,lit?'#cfe0ff':'#333',0);c.restore();if(lit)glowDot(c,x,y,160,'#cfe0ff',.35);};

// 1 GANCHO — Lívia chorando no ônibus
add(3.4,{pk:[[0,.1],[2.2,.08]],cam:lt=>({x:540,y:1150,z:kf(lt,[[0,1.0],[3.4,1.22]],eo)}),fx:lt=>({flash:lt<.15?.8*(1-lt/.15):0}),
 draw:(c,lt,T)=>{busIn(c,T,{dusk:true,rain:true,speed:250});const Lv=L({x:540,y:1780,s:1.05,expr:'sad',look:-1,lookY:-.2,grey:.25});seated(c,Lv,560);tearStream(c,Lv,T,prog(lt,.4,1));}});
// 2 GANCHO — mensagens sem resposta
add(3.4,{whip:1,pk:[[.1,.06],[2.2,.12]],cam:lt=>({x:540,y:960,z:kf(lt,[[0,1.0],[3.4,1.1]])}),fx:lt=>({ghost:lt>2.8?14*prog(lt,2.8,3.4):0}),
 draw:(c,lt,T)=>{nightBg(c,T);bigPhone2(c,540,900,.95,{name:'Lívia',col:'#8a6ad6',msgs:[{t:'Lívia?',me:1,p:prog(lt,.2,.4)},{t:'tá brava comigo?',me:1,p:prog(lt,.9,1.1)},{t:'fala cmg pfv',me:1,p:prog(lt,1.6,1.8)}],foot:lt>2?'não visualizada':''});
   if(lt>2.2){const p=eback(prog(lt,2.2,2.5));c.save();c.translate(540,1150);c.scale(p,p);c.rotate(-.06);rr(c,-230,-50,460,100,50);fs(c,'#e8574a',7);txt(c,'SEM RESPOSTA',0,4,46,'#fff',OL,0);c.restore();}}});
// 3 Depois daquele dia
add(3.6,{whip:-1,pk:[[.1,.08]],cam:lt=>({x:540,y:1150,z:kf(lt,[[0,1.0],[3.6,1.1]])}),
 draw:(c,lt,T)=>{schoolRoom(c,T);atDesk(c,K(0,{x:880,y:1800,s:.8,expr:'happy',look:-1}));atDesk(c,K(1,{x:200,y:1800,s:.8,expr:'happyclosed',look:1}));atDesk(c,J({x:540,y:1900,s:.95,expr:'sad',lookY:.6}));
   tag(c,540,880,'Jesa','#4a6fb0',prog(lt,.3,.6));}});
// 4 Sorria no grupo, fazia piada
add(3.8,{whip:1,pk:[[.1,.06],[1.9,.1]],cam:lt=>({x:540,y:1200,z:kf(lt,[[0,1.0],[3.8,1.1]])}),
 draw:(c,lt,T)=>{outdoor(c,T);const laugh=lt>1.9;person(c,K(2,{x:140,y:1800,s:.85,expr:laugh?'happyclosed':'happy',look:1}));person(c,K(3,{x:340,y:1800,s:.85,expr:laugh?'happyclosed':'happy',look:1}));
   person(c,J({x:560,y:1800,s:.9,expr:laugh?'happyclosed':'happy',armR:laugh?2.4:.3}));person(c,K(0,{x:770,y:1800,s:.85,expr:laugh?'happyclosed':'happy',look:-1}));person(c,K(1,{x:960,y:1800,s:.85,expr:'happy',look:-1}));
   if(laugh)for(const x of [240,870])txt(c,'HAHA',x,1000-Math.abs(Math.sin(T*8))*16,56,'#ffd23f',OL,8);}});
// 5 Fingia que tava tudo bem
add(3.4,{whip:-1,pk:[[.1,.06],[2.0,.14]],cam:lt=>({x:540,y:1200,z:kf(lt,[[0,1.0],[3.4,1.15]])}),fx:lt=>({grey:lt>2.0?.45*prog(lt,2,2.6):0}),
 draw:(c,lt,T)=>{outdoor(c,T);const Jo=J({x:540,y:1850,s:1.2,expr:lt<2?'happy':'sad',lookY:lt>2?.5:0});person(c,Jo);if(lt>2.5)tearStream(c,Jo,T,prog(lt,2.5,3));}});
// 6 Os meses foram passando
add(3.4,{whip:1,pk:[[.1,.06]],cam:lt=>({x:540,y:960,z:kf(lt,[[0,1.0],[3.4,1.06]])}),
 draw:(c,lt,T)=>{bgGrad(c,'#ffd9a8','#f2a36a');const M=[['JULHO','#f2a33a'],['AGOSTO','#3aa17e'],['SETEMBRO','#8a6ad6']];const i=Math.min(2,Math.floor(lt/1.1)),f=(lt%1.1)/1.1;
   for(let k=0;k<8;k++){const p=(T*.25+k/8)%1;c.save();c.translate(rnd(k)*1080+Math.sin(T+k)*60,-100+p*2100);c.rotate(T*2+k);c.beginPath();c.ellipse(0,0,26,14,0,0,7);fs(c,['#e8574a','#c9a24a','#f2a33a'][k%3],3);c.restore();}
   calendarPage(c,540,900,1.1,M[i][0],M[i][1],f);}});
// 7 Numa noite, o celular vibrou
add(3.4,{whip:-1,pk:[[.1,.06],[1.6,.12]],cam:lt=>({x:540,y:1250,z:kf(lt,[[0,1.0],[3.4,1.12]]),r:lt>1.6&&lt<2.4?Math.sin(lt*70)*.006:0}),
 draw:(c,lt,T)=>{homeRoom(c,T,{night:true});const on=lt>1.6;rr(c,700,1520,260,30,8);fs(c,'#8a5a3a',6);rr(c,720,1550,220,240,8);fs(c,'#a86c3a',6);
   const bz=on?Math.sin(T*90)*8:0;c.save();c.translate(830+bz,1500);rr(c,-40,-20,80,26,8);fs(c,'#1a1a22',5);c.restore();if(on){glowDot(c,830,1490,200,'#cfe0ff',.5);for(let k=0;k<2;k++){c.lineWidth=6;c.strokeStyle='#cfe0ff';const r=60+k*30+((T*4)%1)*20;c.beginPath();c.arc(830,1490,r,-2.4,-.7);c.stroke();}}
   person(c,J({x:380,y:1800,s:1.0,expr:on?'shock':'neutral',look:on?1:0,blink:!on&&lt%1.4<.12}));}});
// 8 Era a Ana
add(3.2,{whip:1,pk:[[.1,.06],[1.0,.12]],cam:lt=>({x:540,y:960,z:kf(lt,[[0,1.0],[3.2,1.08]])}),
 draw:(c,lt,T)=>{nightBg(c,T);bigPhone2(c,540,900,.95,{lock:true,time:'23:41',notif:prog(lt,.9,1.2),name:'Ana',text:'oiii, tu é o Jesa né? 😊'});}});
// 9 A melhor amiga da Lívia
add(3.6,{whip:1,pk:[[.1,.1],[1.5,.08]],cam:lt=>({x:540,y:1200,z:kf(lt,[[0,1.08],[3.6,1.0]])}),
 draw:(c,lt,T)=>{hallS(c,T);sparkles(c,540,1100,500,T,18);person(c,A({x:540,y:1850,s:1.15,expr:'happy',armR:2.6}));
   tag(c,540,760,'Ana','#e85d8a',prog(lt,.3,.6));if(lt>1.4){const p=eback(prog(lt,1.4,1.8));c.save();c.translate(540,870);c.scale(p,p);rr(c,-290,-42,580,84,42);fs(c,'#ffd23f',6);txt(c,'melhor amiga da Lívia',0,4,42,'#2a2135','rgba(0,0,0,0)',0);c.restore();}}});
// 10 conversa boba
add(4.0,{whip:-1,pk:[[.1,.06]],cam:lt=>({x:540,y:960,z:kf(lt,[[0,1.0],[4,1.06]])}),
 draw:(c,lt,T)=>{nightBg(c,T);bigPhone2(c,540,900,.95,{name:'Ana',col:'#e85d8a',msgs:[{t:'oiii, tu é o Jesa né? 😊',p:1},{t:'sou kkk',me:1,p:prog(lt,.3,.5)},{t:'a Lívia fala de vc',p:prog(lt,1.1,1.3)},{t:'fala bem ou mal? kkk',me:1,p:prog(lt,1.9,2.1)},{t:'bem 👀',p:prog(lt,3.0,3.2)}],typing:lt>2.3&&lt<3?T:0});}});
// 11 fica mais um pouco
add(4.0,{whip:1,pk:[[.1,.06],[2.6,.08]],cam:lt=>({x:540,y:960,z:kf(lt,[[0,1.0],[4,1.06]])}),
 draw:(c,lt,T)=>{nightBg(c,T);bigPhone2(c,540,900,.95,{name:'Ana',col:'#e85d8a',msgs:[{t:'vou dormir',me:1,p:prog(lt,.1,.3)},{t:'jaaa?',p:prog(lt,.6,.8)},{t:'fica mais um pouco 🥺',p:prog(lt,1.3,1.5)},{t:'kkk tá bom',me:1,p:prog(lt,2.4,2.6)},{t:'😊😊',p:prog(lt,3.1,3.3)}]});if(lt>2.6)hearts(c,860,600,T,4,'#ff6b8a',200);}});
// 12 sentava do lado dele
add(3.8,{whip:-1,pk:[[.1,.06],[1.7,.1]],cam:lt=>({x:540,y:1200,z:kf(lt,[[0,1.0],[3.8,1.12]])}),
 draw:(c,lt,T)=>{outdoor(c,T,{trees:[[-60,1],[1140,1]]});const ax=lerp(1300,700,eo(prog(lt,.2,1.6)));person(c,J({x:400,y:1850,s:1.0,expr:lt>1.7?'shock':'happy',look:lt>1.7?1:0}));
   person(c,A({x:ax,y:1850,s:.95,expr:'happy',look:-1,walk:lt<1.6?T*7:null,bob:lt<1.6?-Math.abs(Math.sin(T*7))*10:0}));tableS(c,540,1640,700);
   if(lt>1.7){sweatDrop(c,500,1340,1.2);hearts(c,700,1200,T,3,'#ff6b8a',160);}}});
// 13 diferente da Lívia
add(4.0,{whip:1,pk:[[.1,.06],[2.2,.08]],cam:lt=>({x:540,y:1100,z:1.0}),
 draw:(c,lt,T)=>{c.save();c.beginPath();c.rect(-600,-600,1140,3000);c.clip();hallS(c,T);c.fillStyle='rgba(30,30,60,.25)';c.fillRect(-600,-600,1140,3000);person(c,L({x:280,y:1800,s:.95,expr:'sad',lookY:.6,look:1}));tag(c,280,1080,'Lívia','#8a6ad6',prog(lt,.3,.6));c.restore();
   c.save();c.beginPath();c.rect(540,-600,1700,3000);c.clip();bgGrad(c,'#ffc2d6','#ff8fb1');person(c,A({x:810,y:1800,s:.95,expr:'happy',armR:2.7}));hearts(c,810,1200,T,4,'#ff4d7a',220);tag(c,810,1080,'Ana','#e85d8a',prog(lt,1.2,1.5));c.restore();
   c.fillStyle='#fff';c.fillRect(530,-600,20,3000);}});
// 14 deixava bem claro
add(3.4,{whip:-1,pk:[[.1,.1],[1.5,.1]],cam:lt=>({x:540,y:1200,z:kf(lt,[[0,1.0],[3.4,1.12]])}),
 draw:(c,lt,T)=>{bgGrad(c,'#ffd0dc','#ff8fb1');hearts(c,540,1100,T,9,'#ff4d7a',650);person(c,A({x:540,y:1880,s:1.25,expr:lt>1.5&&lt<2.2?'happyclosed':'happy',armR:2.5,armL:.3}));}});
// 15 Ela gosta de mim?
add(3.6,{whip:1,pk:[[.1,.06],[2.0,.12]],cam:lt=>({x:540,y:1200,z:kf(lt,[[0,1.0],[3.6,1.14]])}),
 draw:(c,lt,T)=>{homeRoom(c,T,{night:true});const Jo=J({x:540,y:1850,s:1.15,expr:lt>2?'shock':'neutral',lookY:-.3,armR:1.9});person(c,Jo);if(lt>1)qmarks(c,540,950,T,3);}});
// 16 alguém escolhia ele
add(3.6,{whip:-1,pk:[[.1,.1],[1.8,.12]],cam:lt=>({x:540,y:1200,z:kf(lt,[[0,1.0],[3.6,1.12]])}),
 draw:(c,lt,T)=>{bgGrad(c,'#ffe08a','#ffb347');sunburst(c,540,1100,'rgba(255,255,255,.25)','rgba(255,255,255,0)',T*.6);sparkles(c,540,1000,600,T,26,'#fff');person(c,J({x:540,y:1880,s:1.25,expr:lt<1.8?'shock':'happy',armR:lt>1.8?2.5:.2,armL:lt>1.8?2.5:.2}));}});
// 17 começou a gostar disso
add(3.6,{whip:1,pk:[[.1,.06]],cam:lt=>({x:540,y:1250,z:kf(lt,[[0,1.0],[3.6,1.1]])}),
 draw:(c,lt,T)=>{homeRoom(c,T,{night:true});person(c,J({x:500,y:1850,s:1.05,expr:'happyclosed',armR:1.6}));phoneLit(c,680,1310,true);bubble(c,720,1020,'boa noite, Ana 😊',prog(lt,.6,.8),{size:42,bg:'#e85d8a'});hearts(c,640,1150,T,5,'#ff6b8a',260);}});
// 18 dia do passeio
add(3.8,{whip:-1,pk:[[.1,.06],[1.2,.08]],cam:lt=>({x:540,y:1200,z:kf(lt,[[0,1.0],[3.8,1.06]])}),
 draw:(c,lt,T)=>{outdoor(c,T,{trees:[[-80,1],[1180,1.1]]});c.fillStyle='#8a8a8a';c.fillRect(-1600,1620,4300,260);c.fillStyle='#fff';for(let x=-1600;x<2700;x+=200)c.fillRect(x,1740,110,14);
   const bx=lerp(-400,540,eo(prog(lt,0,2.4)));schoolBus(c,bx,1760,.9,T,{move:lt<2.4,banner:'PASSEIO DA ESCOLA',faces:[K(0,{expr:'happy'}),K(1,{expr:'happyclosed'}),J({expr:'happy'}),A({expr:'happy'}),K(2,{expr:'happy'}),K(3,{expr:'happy'})]});}});
// 19 Posso sentar aqui? / Pode sentar, ué.
add(4.2,{whip:1,pk:[[.1,.06],[2.2,.1]],cam:lt=>({x:540,y:1200,z:kf(lt,[[0,1.0],[4.2,1.1]])}),
 draw:(c,lt,T)=>{busIn(c,T,{speed:400});seated(c,J({x:360,y:1820,s:1.0,expr:lt>2.1?'happy':'shock',look:1}),520);const ax=lerp(1300,830,eo(prog(lt,.1,1.1)));person(c,A({x:ax,y:1900,s:1.0,expr:'happy',look:-1,armL:lt>1.2?.9:.2,walk:lt<1.1?T*7:null}));}});
// 20 passeio inteiro juntos
add(3.8,{whip:-1,pk:[[.1,.06]],cam:lt=>({x:540,y:1200,z:kf(lt,[[0,1.0],[3.8,1.08]])}),
 draw:(c,lt,T)=>{outdoor(c,T,{lake:true});const w=T*6,x=lerp(260,480,prog(lt,0,3.8));person(c,J({x:x,y:1880,s:.95,expr:'happyclosed',walk:w,bob:-Math.abs(Math.sin(w))*8}));person(c,A({x:x+210,y:1880,s:.92,expr:'happy',walk:w+1,look:-1,bob:-Math.abs(Math.sin(w+1))*8}));hearts(c,x+105,1300,T,3,'#ff6b8a',160);}});
// 21 dividiram o lanche, riram de tudo
add(3.8,{whip:1,pk:[[.1,.06],[.9,.06],[1.8,.06],[2.7,.06]],cam:lt=>({x:540,y:1000,z:kf(lt,[[0,1.0],[3.8,1.06]])}),fx:lt=>({flash:[.9,1.8,2.7].some(q=>lt>q&&lt<q+.12)?.6:0}),
 draw:(c,lt,T)=>{bgGrad(c,'#d9a06a','#b07842');
   const ph=(bg,fn)=>cc=>{cc.fillStyle=bg;cc.fillRect(-300,-300,600,600);fn(cc);};
   polaroid(c,330,620,-.1,.95,ph('#9fdcff',cc=>{person(cc,J({x:-70,y:300,s:.45,expr:'happyclosed',armR:1.2}));person(cc,A({x:70,y:300,s:.43,expr:'happy',armL:1.2}));}),prog(lt,.2,.5));
   polaroid(c,750,900,.1,.95,ph('#ffe08a',cc=>{person(cc,J({x:-70,y:320,s:.5,expr:'happyclosed'}));person(cc,A({x:70,y:320,s:.48,expr:'happyclosed',armR:2.6}));}),prog(lt,1.0,1.3));
   polaroid(c,400,1200,.05,.95,ph('#ffc2d6',cc=>{person(cc,A({x:0,y:330,s:.6,expr:'happy',armR:2.6,armL:2.6}));}),prog(lt,1.9,2.2));}});
// 22 Leve
add(4.0,{whip:-1,pk:[[.1,.06],[2.3,.1]],cam:lt=>({x:540,y:1200,z:kf(lt,[[0,1.0],[4,1.12]])}),
 draw:(c,lt,T)=>{if(lt<2.3)outdoor(c,T,{lake:true});else{bgGrad(c,'#ffe08a','#ffb347');sparkles(c,540,1000,650,T,26,'#fff');}person(c,J({x:540,y:1880,s:1.2,expr:lt<2.3?'happy':'happyclosed',armL:lt>2.3?.8:.2,armR:lt>2.3?.8:.2}));}});
// 23 alguém tava olhando
add(4.0,{whip:1,pk:[[.1,.06],[2.6,.12]],cam:lt=>({x:kf(lt,[[0,400],[2.2,400],[3.0,880],[4,900]],eio),y:kf(lt,[[0,1200],[2.2,1200],[3,1350]]),z:kf(lt,[[0,1.0],[2.2,1.0],[3.0,1.5],[4,1.55]],eio)}),fx:lt=>({grey:lt>2.6?.2:0}),
 draw:(c,lt,T)=>{outdoor(c,T,{lake:true,trees:[[-80,1]]});person(c,J({x:250,y:1880,s:.9,expr:'happyclosed'}));person(c,A({x:450,y:1880,s:.88,expr:'happy',look:-1}));
   person(c,L({x:880,y:1640,s:.6,expr:'sad',look:-1}));tree(c,980,1660,.9,T);}});
// 24 A Lívia
add(3.2,{pk:[[.1,.14]],cam:lt=>({x:540,y:1200,z:kf(lt,[[0,1.05],[3.2,1.18]])}),fx:lt=>({grey:.35}),
 draw:(c,lt,T)=>{outdoor(c,T);c.fillStyle='rgba(30,40,70,.3)';c.fillRect(-1600,-1600,4300,4800);const Lv=L({x:540,y:1880,s:1.25,expr:'sad',look:-.5});person(c,Lv);tearStream(c,Lv,T,prog(lt,.6,1.2));}});
// 25 na volta, olhando pela janela
add(4.0,{whip:-1,pk:[[.1,.06]],cam:lt=>({x:540,y:1150,z:kf(lt,[[0,1.0],[4,1.15]])}),fx:lt=>({grey:.3}),
 draw:(c,lt,T)=>{busIn(c,T,{dusk:true,rain:true,speed:250});seated(c,L({x:540,y:1780,s:1.05,expr:'sad',look:-1,lookY:-.2}),560);}});
// 26 Lívia? Tá tudo bem?
add(4.2,{whip:1,pk:[[.1,.06],[2.4,.12]],cam:lt=>({x:540,y:1200,z:kf(lt,[[0,1.0],[4.2,1.1]])}),
 draw:(c,lt,T)=>{hallS(c,T);const away=lt>2.4;const lx=away?lerp(740,1350,ei(prog(lt,2.6,4.2))):740;person(c,L({x:lx,y:1850,s:.95,expr:'sad',back:away,walk:away?T*6:null}));
   person(c,J({x:320,y:1850,s:.98,expr:away?'sad':'neutral',look:1,armR:lt<2.4?1.4:.2}));if(away)sweatDrop(c,420,1330,1);}});
// 27 nem naquele dia, nem nos outros
add(4.0,{whip:-1,pk:[[.1,.06],[2.0,.08],[3.0,.08]],cam:lt=>({x:540,y:960,z:kf(lt,[[0,1.0],[4,1.06]])}),
 draw:(c,lt,T)=>{nightBg(c,T);const d=lt<2?'SEXTA':lt<3?'SÁBADO':'DOMINGO';bigPhone2(c,540,980,.9,{name:'Lívia',col:'#8a6ad6',msgs:[{t:'Lívia?',me:1,p:1},{t:'tá brava comigo?',me:1,p:1},{t:'fala cmg pfv',me:1,p:1},{t:'oi?',me:1,p:prog(lt,2.1,2.3)},{t:'😔',me:1,p:prog(lt,3.1,3.3)}],foot:'não visualizada'});
   txt(c,d,540,380,74,'#ffd23f',OL,10);}});
// 28 não fazia ideia
add(3.6,{whip:1,pk:[[.1,.06],[1.6,.08]],cam:lt=>({x:540,y:1200,z:kf(lt,[[0,1.0],[3.6,1.12]])}),
 draw:(c,lt,T)=>{schoolRoom(c,T,{board:'POR QUÊ?'});c.fillStyle='rgba(30,30,60,.15)';c.fillRect(-1600,-1600,4300,4800);atDesk(c,J({x:540,y:1900,s:1.0,expr:'sad',lookY:-.4}));if(lt>.8)qmarks(c,540,1050,T,3);}});
// 29 o bilhete
add(5.2,{whip:-1,pk:[[.1,.06],[2.6,.18],[4.0,.1]],cam:lt=>({x:540,y:kf(lt,[[0,1200],[2.5,1250],[2.7,1150]]),z:kf(lt,[[0,1.0],[2.5,1.08],[2.7,1.3],[5.2,1.42]],eio),r:lt>4?Math.sin(lt*40)*.006:0}),fx:lt=>({flash:lt>2.6&&lt<2.8?.5:0,red:lt>4?.12*Math.abs(Math.sin(lt*6)):0}),
 draw:(c,lt,T)=>{schoolRoom(c,T);atDesk(c,L({x:170,y:1900,s:.85,expr:'sad',look:1,lookY:.3}));atDesk(c,A({x:910,y:1900,s:.85,expr:'happy',look:-1}));atDesk(c,J({x:540,y:1900,s:.95,expr:lt>2.6?'shock':'neutral',lookY:lt>2.6?.6:0}));
   const p=prog(lt,.8,2.2);if(lt<2.6){c.save();c.translate(lerp(170,540,eio(p)),lerp(1600,1690,eio(p))-Math.sin(p*Math.PI)*300);c.rotate(p*6);rr(c,-34,-22,68,44,4);fs(c,'#fff8d6',4);c.restore();}
   noteCard(c,540,1000,.75,-.04,['Jesa,','precisamos','conversar. — L'],prog(lt,2.6,2.9));}});
// 30 preto
add(1.4,{cam:lt=>({x:540,y:960,z:1}),fx:lt=>({black:1}),draw:(c)=>{c.fillStyle='#000';c.fillRect(-1600,-1600,4300,4800);}});

for(const sc of S){const cam0=sc.cam,ph=sc.d,P=[[0,.04],...(sc.pk||[])];sc.cam=lt=>{const r=Object.assign({r:0},cam0(lt));let k=0;for(const [t,a] of P){if(lt<t)continue;const d=lt-t;k+=a*Math.min(1,d/.07)*Math.exp(-d*5);}
  r.z*=1+k;r.x+=Math.sin(lt*1.3+ph)*4;r.y+=Math.cos(lt*1.1)*4;return r;};}
SC.length=0;{let t=0;for(const s of S){s.a=+t.toFixed(2);t+=s.d;s.b=+t.toFixed(2);delete s.d;SC.push(s);}}
