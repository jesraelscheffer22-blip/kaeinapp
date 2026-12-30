// ===== A CASA DO FIM DA RUA — Parte 1 =====
const S=[];
// câmera: só aproximação/afastamento lento e cortes secos
const add=(d,o)=>{const z=o.z||[1,1.06],cx=o.cx||540,cy=o.cy||960,cx2=o.cx2??cx,cy2=o.cy2??cy;S.push(Object.assign({d,cam:(lt,D)=>({x:lerp(cx,cx2,lt/D),y:lerp(cy,cy2,lt/D),z:lerp(z[0],z[1],lt/D)})},o));};
const Th=o=>Object.assign({},THEO,o),Ma=o=>Object.assign({},MARTA,o),Cl=o=>Object.assign({},CLARA,o),Vz=o=>Object.assign({},VIZINHA,o);
const blanket=(c,x,y,w)=>{rr(c,x,y,w,200,30);fs(c,'#3a4a6e',8);c.strokeStyle='rgba(0,0,0,.2)';c.lineWidth=8;for(let k=1;k<4;k++){c.beginPath();c.moveTo(x+k*w/4,y+10);c.quadraticCurveTo(x+k*w/4+20,y+100,x+k*w/4-10,y+190);c.stroke();}};
const theoBed=(c,T,o)=>{rr(c,-10,1090,270,110,36);fs(c,'#6f7686',6);chibi(c,Th(Object.assign({x:120,y:1440,s:1,T,legs:false,armL:.1,armR:.1},o)));blanket(c,-230,1230,700);};
const knockT=[0,.45,.9];
const knockFx=(lt,st)=>knockT.reduce((a,k)=>a+(lt>st+k&&lt<st+k+.15?.08:0),0);

// 1 GANCHO — 3:33
add(3.6,{z:[1.0,1.12],draw:(c,lt,T)=>{bedroom(c,T,{});shade(c,'rgba(2,3,10,.75)');alarmClock(c,540,920,1.5,T);dust(c,0,0,1080,1920,T,30);}});
// 2 Theo acordado
add(2.4,{z:[1.55,1.65],cx:300,cy:1000,draw:(c,lt,T)=>{bedroom(c,T,{});theoBed(c,T,{expr:'fear',look:1,lookY:-.2});dark(c,250,900,150,800,.8);}});
// 3 rua, a casa do fim
add(3.4,{z:[1.0,1.18],cy:960,cy2:1000,draw:(c,lt,T)=>{street(c,T,{dusk:true,flicker:true});}});
// 4 a casa mais barata
add(2.4,{z:[1.0,1.07],draw:(c,lt,T)=>{yard(c,T,{face:prog(lt,1.0,2.2)*.8});if(0){
  c.save();c.translate(940,1450);c.rotate(-.08);c.strokeStyle='#0d0d10';c.lineCap='round';c.lineWidth=30;c.beginPath();c.moveTo(0,0);c.lineTo(10,-500);c.stroke();c.lineWidth=12;for(let k=0;k<5;k++){c.beginPath();c.moveTo(6,-260-k*50);c.quadraticCurveTo(-60-k*20,-340-k*40,-130+k*10,-420-k*50);c.stroke();}c.restore();
  }}});
// 5 barata demais (placa)
add(1.8,{z:[1.25,1.32],cy:1180,draw:(c,lt,T)=>{yard(c,T,{face:.8});c.save();c.translate(540,1180);c.rotate(Math.sin(T*1.5)*.04-.05);c.strokeStyle='#222';c.lineWidth=4;c.beginPath();c.moveTo(-120,-120);c.lineTo(-90,-40);c.moveTo(120,-120);c.lineTo(90,-40);c.stroke();
  rr(c,-200,-40,400,180,8);fs(c,'#c9bfa0',8);txt(c,'ALUGA-SE',0,10,52,'#7a1a1a');txt(c,'R$ 300',0,80,62,'#2a1a1a');c.restore();}});
// 6 vizinhos evitam olhar (cortina)
add(2.6,{z:[1.0,1.06],draw:(c,lt,T)=>{c.fillStyle='#262a34';c.fillRect(-2000,-2000,5000,6000);for(let i=-400;i<1500;i+=60){c.fillStyle='rgba(0,0,0,.15)';c.fillRect(i,-400,4,2600);}
  rr(c,240,520,600,760,10);fs(c,'#e0b870',12);glow(c,540,900,500,'rgba(255,200,120,.35)');
  chibi(c,Vz({x:540,y:1640,s:1.15,T,expr:'serious',look:lt<1.2?1:0,headTilt:lt>1.2?-.1:0}));
  const cu=eio(prog(lt,1.0,2.2));c.fillStyle='#7a3a3a';c.fillRect(240,520,300*cu,760);c.fillRect(840-300*cu,520,300*cu,760);c.fillStyle='rgba(0,0,0,.2)';for(let k=0;k<6;k++){c.fillRect(240+k*50*cu,520,8,760);c.fillRect(840-k*50*cu,520,8,760);}
  c.strokeStyle=OL;c.lineWidth=12;c.strokeRect(240,520,600,760);c.beginPath();c.moveTo(540,520);c.lineTo(540,1280);c.stroke();rr(c,200,1280,680,40,6);fs(c,'#3a3a44',8);}});
// 7 sinal da cruz
add(2.8,{z:[1.1,1.2],cy:1050,draw:(c,lt,T)=>{street(c,T,{flicker:true});shade(c,'rgba(0,0,0,.35)');const a=kf(lt,[[0,.2],[.5,2.9],[1.0,2.2],[1.4,2.6],[1.8,2.0],[2.8,2.0]]);chibi(c,Vz({x:560,y:1620,s:1.15,T,expr:'fear',armR:a,bendR:1.5,look:-1}));dark(c,560,1100,200,800,.7);}});
// 8 papel de parede descascando
add(2.8,{z:[1.0,1.1],draw:(c,lt,T)=>{room(c,T,{peel:7});box(c,120,1420,260,200,'cozinha');box(c,700,1460,300,220,'Theo');box(c,760,1300,200,160);
  chibi(c,Th({x:430,y:1600,s:.8,T,expr:'worried',look:-1,lookY:-.4}));chibi(c,Ma({x:620,y:1590,s:.8,T,expr:'tired',look:1,armL:.6,armR:.6}));dark(c,540,600,200,1100,.65);dust(c,0,300,1080,1300,T,50);}});
// 9 espelhos cobertos
add(2.8,{z:[1.0,1.14],cy:900,draw:(c,lt,T)=>{room(c,T,{bx0:300,bx1:780,by0:520,by1:1400,peel:5,bulbOn:true});coveredMirror(c,540,1150,.9,T);coveredMirror(c,90,1250,.75,T);coveredMirror(c,990,1250,.75,T);dark(c,540,700,250,1100,.6);dust(c,0,300,1080,1300,T,40);}});
// 10 THEO: por que cobriram os espelhos?
add(2.4,{z:[1.45,1.52],cy:1080,draw:(c,lt,T)=>{room(c,T,{bx0:300,bx1:780,by0:520,by1:1400});coveredMirror(c,860,1300,.9,T);chibi(c,Th({x:440,y:1700,s:1.2,T,expr:'worried',look:1,armR:.4}));dark(c,440,1000,250,900,.6);}});
// 11 Dona Marta cansada
add(2.6,{z:[1.4,1.46],cy:1080,draw:(c,lt,T)=>{room(c,T,{bulbOn:true});box(c,700,1300,300,240,'frágil');chibi(c,Ma({x:480,y:1700,s:1.2,T,expr:'tired',lookY:.4,look:-.4,headTilt:.06}));dark(c,480,1000,250,900,.55);}});
// 12 primeira noite, sem dormir
add(2.6,{z:[1.0,1.08],draw:(c,lt,T)=>{bedroom(c,T,{});theoBed(c,T,{expr:'worried',lookY:-1,look:.3});dark(c,250,500,300,1300,.72);dust(c,100,300,700,1500,T,40,'190,210,255');}});
// 13 3:33
add(2.0,{z:[3.0,3.2],cx:560,cy:1120,draw:(c,lt,T)=>{bedroom(c,T,{});dark(c,560,1120,60,500,.92);}});
// 14 TOC TOC TOC (dentro da parede)
add(2.4,{z:[1.0,1.04],draw:(c,lt,T)=>{wallpaper(c,-300,-300,1700,2600,T,{col:'#3a4256',peel:5,seed:5});const k=knockT.filter(x=>lt>x+.2).length;
  for(let i=0;i<k;i++){const x=540+(i-1)*120,y=900+(i%2)*60;c.strokeStyle='rgba(20,15,15,.85)';c.lineWidth=5;c.beginPath();for(let a=0;a<6;a++){c.moveTo(x,y);c.lineTo(x+Math.cos(a)*90*(1+rnd(a+i)),y+Math.sin(a)*90*(1+rnd(a+i*2)));}c.stroke();}
  for(let i=0;i<k*14;i++){const p=((lt-.2)*1.6+rnd(i))%1;c.fillStyle='rgba(200,190,170,.7)';c.fillRect(440+rnd(i+3)*240,900+p*700,4,4);}dark(c,540,950,200,900,.7);}});
// 15 Theo: vinha de dentro da parede
add(2.2,{z:[1.5,1.6],cx:320,cy:1000,draw:(c,lt,T)=>{bedroom(c,T,{wx:700});theoBed(c,T,{expr:'shock',look:-1,flip:1});dark(c,200,950,150,700,.8);}});
// 16 noites seguintes
add(3.0,{z:[1.0,1.0],draw:(c,lt,T)=>{const i=Math.min(2,Math.floor(lt/1.0));c.fillStyle='#030305';c.fillRect(-2000,-2000,5000,6000);alarmClock(c,540,960,[1.2,1.5,1.85][i],T);txt(c,['TERÇA','QUARTA','QUINTA'][i],540,640-i*40,52,'rgba(255,255,255,.5)');}});
// 17 a mãe dizia que era o encanamento
add(2.6,{z:[1.0,1.08],draw:(c,lt,T)=>{kitchen(c,T,{drip:true});const mug=(c,x,y)=>{rr(c,x-26,y-70,52,60,8);fs(c,'#e8e0d0',5);c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=3;c.beginPath();c.moveTo(x,y-80);c.quadraticCurveTo(x+10+Math.sin(T*3)*8,y-120,x,y-150);c.stroke();};
  chibi(c,Ma({x:360,y:1700,s:1.0,T,expr:'tired',armR:2.0,bendR:1.6,itemR:mug,look:1}));chibi(c,Th({x:770,y:1700,s:.95,T,expr:'tired',tired:true,look:-1}));dark(c,540,700,300,1200,.5);}});
// 18 mas cano nenhum bate três vezes... e espera resposta (ouvido na parede, a parede respira)
add(3.0,{z:[1.15,1.28],cx:480,cy:1000,draw:(c,lt,T)=>{wallpaper(c,-300,-300,1700,2600,T,{col:'#2e3446',peel:3,seed:9});c.save();c.beginPath();c.moveTo(-300,-300);c.lineTo(330,200);c.lineTo(330,1800);c.lineTo(-300,2300);c.closePath();c.clip();wallpaper(c,-300,-300,700,2600,T,{col:'#3a4256',peel:4,seed:8});c.restore();c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=8;c.beginPath();c.moveTo(330,200);c.lineTo(330,1800);c.stroke();
  const b=prog(lt,1.3,2.8);if(b>0){for(let k=0;k<4;k++){c.fillStyle=`rgba(0,0,0,${.25*b})`;c.beginPath();c.ellipse(220-k*30,640+k*80,16,70*b,.5,0,7);c.fill();c.fillStyle=`rgba(255,255,255,${.08*b})`;c.beginPath();c.ellipse(230-k*30,630+k*80,8,60*b,.5,0,7);c.fill();}}
  chibi(c,Th({x:470,y:1700,s:1.2,T,expr:lt>2?'fear':'worried',look:-1,lean:-.1,headTilt:-.32,armL:2.5,bendL:.3}));dark(c,420,950,200,900,.78);}});
// 19 armário, tábua solta (lanterna)
add(3.4,{z:[1.0,1.08],cy:1100,cy2:1150,draw:(c,lt,T)=>{closetInside(c,T,{scratch:60,board:lt>1.8});const lx=kf(lt,[[0,450],[1.6,560],[3.4,560]]),ly=kf(lt,[[0,800],[1.6,1500],[3.4,1515]]);dark(c,lx,ly,220,760,.88);glow(c,lx,ly,420,'rgba(255,235,190,.25)');chibi(c,Th({x:860,y:2080,s:1.2,T,expr:'worried',look:-1,lookY:.6,armL:1.2,bendL:.9,itemL:lanterna}));}});
// 20 embaixo dela, um diário de capa azul
add(2.8,{z:[2.0,2.4],cy:1100,draw:(c,lt,T)=>{closetFloor(c,T,{lift:eio(prog(lt,.2,1.4)),book:1});dark(c,540,1100,160,560,.9);glow(c,540,1100,380,'rgba(255,235,190,.15)');dust(c,300,900,500,400,T,30);}});
// 21 Clara. 1998.
add(2.2,{z:[1.0,1.06],draw:(c,lt,T)=>{c.fillStyle='#0b0908';c.fillRect(-2000,-2000,5000,6000);diaryCover(c,540,930,1.2,T);dark(c,540,900,250,900,.85);}});
// 22 página 1
add(3.0,{z:[1.0,1.05],fx:lt=>({sepia:.55}),draw:(c,lt,T)=>{c.fillStyle='#120d0a';c.fillRect(-2000,-2000,5000,6000);diaryPage(c,540,900,1.15,['Toda noite, às 3:33,','ele bate na parede.','Sempre três vezes.'],prog(lt,.2,2.6),{date:'12 de março, 1998',size:62,lh:86});dark(c,540,850,300,950,.7);}});
// 23 lembrança: Clara e a mãe
add(2.4,{z:[1.0,1.06],fx:lt=>({sepia:.9,grey:.3}),draw:(c,lt,T)=>{bedroom(c,T,{door:0});theoBedClara(c,T);chibi(c,Object.assign({},MARTA,{x:760,y:1720,s:1.0,T,sil:'#1a1414',legs:true}));dark(c,300,1000,200,1000,.6);}});
// 24 página 2
add(2.8,{z:[1.0,1.06],fx:lt=>({sepia:.55}),draw:(c,lt,T)=>{c.fillStyle='#120d0a';c.fillRect(-2000,-2000,5000,6000);diaryPage(c,540,900,1.15,['A mamãe diz que é o cano.','','Mas ontem...','ele bateu de dentro','do armário.'],prog(lt,.1,2.4),{date:'19 de março',size:62});dark(c,540,850,300,950,.7);}});
// 25 riscos
add(2.8,{z:[1.0,1.1],fx:lt=>({sepia:.6}),draw:(c,lt,T)=>{c.fillStyle='#120d0a';c.fillRect(-2000,-2000,5000,6000);diaryPage(c,540,900,1.15,[],1,{tally:Math.floor(prog(lt,0,2.4)*120)});dark(c,540,850,300,950,.75);}});
// 26 última página
add(3.4,{z:[1.0,1.08],fx:lt=>({sepia:.55}),draw:(c,lt,T)=>{c.fillStyle='#120d0a';c.fillRect(-2000,-2000,5000,6000);diaryPage(c,540,900,1.15,['Se você está lendo isso,','ele já sabe','que você está aqui.'],prog(lt,.1,2.8),{ink:'#3a1a1a',size:66,off:60});dark(c,540,850,300,950,.75);}});
// 27 não abra
add(2.8,{z:[1.25,1.38],cy:1050,fx:lt=>({sepia:.5}),draw:(c,lt,T)=>{c.fillStyle='#120d0a';c.fillRect(-2000,-2000,5000,6000);diaryPage(c,540,900,1.15,['Se você está lendo isso,','ele já sabe','que você está aqui.','','Quando bater três vezes...'],1,{ink:'#3a1a1a',size:66,off:60});
  if(lt>1.2){const p=prog(lt,1.2,1.6);c.save();c.translate(540+Math.sin(T*40)*2,1300);c.globalAlpha=p;txt(c,'NÃO ABRA',0,80,150,'#7a0a0a','Caveat',700);c.strokeStyle='#7a0a0a';c.lineWidth=8;c.beginPath();c.moveTo(-250,150);c.lineTo(-250+500*p,156);c.stroke();c.restore();}dark(c,540,1050,250,850,.75);}});
// 28 THEO: isso é brincadeira, né?
add(2.2,{z:[1.6,1.66],cx:540,cy:1050,draw:(c,lt,T)=>{c.fillStyle='#08080c';c.fillRect(-2000,-2000,5000,6000);chibi(c,Th({x:540,y:1700,s:1.2,T,expr:'fear',armL:2.0,bendL:1.2,itemL:diarioMao,armR:.8,bendR:1.6,itemR:lanterna,lookY:.3}));glow(c,560,1260,500,'rgba(255,240,200,.35)');dark(c,560,1150,120,700,.9);}});
// 29 3:33
add(2.0,{z:[3.3,3.5],cx:560,cy:1120,draw:(c,lt,T)=>{bedroom(c,T,{});dark(c,560,1120,60,420,.95);}});
// 30 TOC TOC TOC no armário
add(3.0,{z:[1.0,1.06],cx:800,cy:960,draw:(c,lt,T)=>{bedroom(c,T,{knock:knockT.reduce((a,k)=>Math.max(a,lt>k+.3&&lt<k+.75?1-(lt-k-.3)/.45:0),0)});dark(c,1030,960,200,900,.85);}});
// 31 mas dessa vez não veio da parede
add(2.6,{z:[1.45,1.55],cx:320,cy:1000,draw:(c,lt,T)=>{bedroom(c,T,{wx:700});theoBed(c,T,{expr:lt<1.2?'fear':'shock',look:lt<1.2?-1:1});dark(c,200,950,150,700,.82);}});
// 32 veio de dentro do armário
add(2.4,{z:[1.1,1.28],cx:1030,cy:930,draw:(c,lt,T)=>{bedroom(c,T,{});dark(c,1030,900,150,700,.9);}});
// 33 THEO: ...Mãe?
add(1.8,{z:[1.7,1.75],cx:200,cy:1000,draw:(c,lt,T)=>{bedroom(c,T,{wx:700});theoBed(c,T,{expr:'scared',look:1,lookY:.1});dark(c,140,980,120,560,.9);}});
// 34 a porta abre sozinha
add(3.6,{z:[1.2,1.55],cx:1000,cy:900,draw:(c,lt,T)=>{bedroom(c,T,{door:eio(prog(lt,.3,3.0))*.55,fingers:prog(lt,1.0,3.5)});if(lt>2.3){const p=eo(prog(lt,2.3,3.4));c.save();c.beginPath();c.rect(1056,490,160,880);c.clip();moradorHead(c,1200-p*90,760,.42,T,{mouth:.15+p*.35,tilt:-1.3,twitch:1});c.restore();}glow(c,940,880,420,'rgba(170,190,230,.12)');dark(c,980,900,200,800,.85);}});
// 34b o rosto dele
add(1.7,{z:[1.05,1.18],fx:lt=>({flash:lt<.08?.5:0}),draw:(c,lt,T)=>{c.fillStyle='#050506';c.fillRect(-2000,-2000,5000,6000);glow(c,540,900,700,'rgba(120,140,170,.18)');moradorHead(c,540,940,1.55,T,{mouth:.35+eo(prog(lt,0,1.5))*.6,tilt:-.18+Math.sin(T*9)*.01,twitch:1});for(let k=0;k<4;k++)finger(c,150+k*36,1850,.15+k*.08,320,28,.6,T);dark(c,540,900,350,1000,.8);}});
// 35 preto
add(1.8,{draw:(c)=>{c.fillStyle='#000';c.fillRect(-2000,-2000,5000,6000);}});

function theoBedClara(c,T){chibi(c,Cl({x:120,y:1440,s:1,T,legs:false,sil:'#1a1414'}));blanket(c,-230,1230,700);}
SC.length=0;{let t=0;for(const s of S){s.a=+t.toFixed(2);t+=s.d;s.b=+t.toFixed(2);delete s.d;SC.push(s);}}
