// ===== cenários de "A Casa do Fim da Rua" =====
// ---- céu noturno com lua encoberta
function nightSky(c,T,o={}){c.fillStyle=grad(c,0,-300,0,1300,[[0,'#05070f'],[.6,o.dusk?'#3a3c55':'#141a30'],[1,o.dusk?'#6a6070':'#2a3048']]);c.fillRect(-2000,-2000,5000,4000);
  const mx=o.mx||780,my=o.my||300;glow(c,mx,my,380,'rgba(190,205,230,.35)');circ(c,mx,my,70,'#d9dde6',0);c.fillStyle='rgba(160,170,190,.25)';c.beginPath();c.arc(mx-20,my+10,18,0,7);c.arc(mx+24,my-18,11,0,7);c.fill();
  for(let i=0;i<5;i++){const x=((i*430+T*12)%2400)-700,y=180+rnd(i)*360;c.fillStyle='rgba(20,24,38,.75)';c.beginPath();c.ellipse(x,y,260,46,0,0,7);c.ellipse(x+140,y-24,170,40,0,0,7);c.fill();}
  for(let i=0;i<50;i++){c.fillStyle=`rgba(255,255,255,${.2+.4*Math.abs(Math.sin(T+i))})`;c.fillRect(rnd(i)*1600-260,rnd(i+3)*700-200,2,2);}}
function fog(c,y,T,a=.35,h=260){for(let k=0;k<4;k++){const x=((k*600+T*(18+k*6))%2600)-900;c.fillStyle=`rgba(170,180,200,${a*(.5+.2*k)})`;c.beginPath();c.ellipse(x,y+k*40,700,h*.4,0,0,7);c.fill();}}
// ---- casa velha (frente), x/y = base central
function oldHouse(c,x,y,s,T,o={}){c.save();c.translate(x,y);c.scale(s,s);
  const wall='#3b3e4a',wall2='#2c2f39';
  poly(c,[[-330,0],[-330,-520],[330,-520],[330,0]],wall,8);
  c.save();c.beginPath();c.rect(-330,-520,660,520);c.clip();for(let i=-330;i<330;i+=34){c.fillStyle=i%68?'rgba(0,0,0,.08)':'rgba(255,255,255,.03)';c.fillRect(i,-520,30,520);}
  for(let k=0;k<7;k++){c.fillStyle='rgba(120,110,100,.25)';c.beginPath();c.ellipse(-300+rnd(k)*600,-480+rnd(k+2)*440,30+rnd(k+4)*50,14+rnd(k+5)*30,rnd(k)*3,0,7);c.fill();}c.restore();
  poly(c,[[-380,-500],[0,-800],[380,-500]],'#23252e',8);poly(c,[[-380,-500],[0,-800],[30,-776],[-340,-500]],'rgba(255,255,255,.04)');
  rr(c,170,-820,60,180,4);fs(c,'#2a2c35',6);
  // janelas
  const win=(wx,wy,ww,wh,lit,board)=>{rr(c,wx,wy,ww,wh,4);fs(c,lit?'#e8c77a':'#0d0f16',8);if(lit)glow(c,wx+ww/2,wy+wh/2,ww,'rgba(255,200,120,.4)');c.strokeStyle=OL;c.lineWidth=6;c.beginPath();c.moveTo(wx+ww/2,wy);c.lineTo(wx+ww/2,wy+wh);c.moveTo(wx,wy+wh/2);c.lineTo(wx+ww,wy+wh/2);c.stroke();
    if(board){c.save();c.translate(wx+ww/2,wy+wh/2);c.rotate(.3);rr(c,-ww*.7,-14,ww*1.4,28,3);fs(c,'#5a4a3a',5);c.rotate(-.6);rr(c,-ww*.7,-14,ww*1.4,28,3);fs(c,'#4a3c30',5);c.restore();}};
  win(-260,-460,140,170,false,true);win(120,-460,140,170,o.lit2,false);win(-60,-720,120,120,false,false);
  if(o.face){c.save();c.globalAlpha=o.face;circ(c,0,-660,26,'#c9c4bb',0);c.fillStyle='#000';c.fillRect(-10,-668,5,10);c.fillRect(5,-668,5,10);c.restore();}
  // varanda e porta
  rr(c,-80,-250,160,250,6);fs(c,'#2a1e1a',8);circ(c,50,-120,8,'#a08a5a',4);rr(c,-30,-300,60,30,4);fs(c,'#c9b98a',4);txt(c,'33',0,-284,22,'#2a1e1a');
  poly(c,[[-200,-270],[200,-270],[230,-240],[-230,-240]],'#2a2c35',6);for(const px of[-190,190]){rr(c,px-8,-240,16,240,3);fs(c,'#2a2c35',5);}
  rr(c,-240,-14,480,24,4);fs(c,'#2a2c35',6);
  c.restore();}
// ---- rua em perspectiva com a casa no fim
function street(c,T,o={}){nightSky(c,T,{dusk:o.dusk,mx:300,my:260});const vx=540,vy=1000;
  fog(c,980,T,.25);oldHouse(c,vx,vy+20,.42,T,{lit2:false,face:o.face||0});
  c.fillStyle='#14161c';c.fillRect(-2000,vy+20,5000,3000);
  poly(c,[[vx-60,vy+20],[vx+60,vy+20],[1500,2400],[-420,2400]],'#22252d');
  for(let k=0;k<9;k++){const z=k/9,y1=vy+40+Math.pow(z,2)*1500;c.fillStyle='rgba(200,190,150,.35)';const w=4+z*30;c.fillRect(vx-w/2,y1,w,10+z*60);}
  // casas dos lados
  for(const sd of[-1,1])for(let k=0;k<4;k++){const z=1-k/4,hx=vx+sd*(120+z*z*780),hy=vy+20+z*z*720,sc=.18+z*z*.9;c.save();c.translate(hx,hy);c.scale(sc,sc);
    poly(c,[[-260*sd,0],[-260*sd,-420],[200*sd,-420],[200*sd,0]],k%2?'#2a2d38':'#262833',6);poly(c,[[-290*sd,-400],[-30*sd,-600],[230*sd,-400]],'#1b1d24',6);
    const lit=(k+ (sd>0?1:0))%3===0;rr(c,-170*sd-60,-330,120,130,4);fs(c,lit?'#d8b56a':'#0d0f16',6);if(lit)glow(c,-170*sd,-265,140,'rgba(255,200,120,.35)');
    if(lit&&o.curtain!==undefined&&k===1&&sd>0){c.fillStyle='#6a3a3a';rr(c,-170*sd-60,-330,120*o.curtain,130,4);c.fill();}
    c.restore();}
  // poste piscando
  const on=o.flicker?(Math.sin(T*23)>-.2||Math.sin(T*3.1)>.6):true;const px=870,py=1300;rr(c,px-10,py-700,20,700,6);fs(c,'#1a1b20',6);c.strokeStyle='#1a1b20';c.lineWidth=16;c.beginPath();c.moveTo(px,py-690);c.quadraticCurveTo(px-60,py-720,px-120,py-690);c.stroke();rr(c,px-160,py-700,80,30,8);fs(c,'#2a2b30',6);
  if(on){glow(c,px-120,py-670,200,'rgba(255,220,150,.8)');c.fillStyle='rgba(255,220,150,.13)';c.beginPath();c.moveTo(px-150,py-670);c.lineTo(px-90,py-670);c.lineTo(px+150,py+120);c.lineTo(px-420,py+120);c.fill();}
  c.strokeStyle='rgba(0,0,0,.8)';c.lineWidth=3;for(const yy of[560,600]){c.beginPath();c.moveTo(-200,yy);c.quadraticCurveTo(400,yy+120,px,py-650);c.stroke();}
  fog(c,1300,T,.18,400);}
// ---- parede com papel de parede descascando (retângulo)
function wallpaper(c,x,y,w,h,T,o={}){const base=o.col||'#4a5266',pat=o.pat||'rgba(255,255,255,.06)';c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle=base;c.fillRect(x,y,w,h);
  for(let i=x;i<x+w;i+=90){c.fillStyle=pat;c.fillRect(i,y,8,h);for(let j=y+30;j<y+h;j+=110){c.beginPath();c.ellipse(i+45,j+((i/90)%2)*55,12,20,0,0,7);c.fill();}}
  // manchas de umidade
  for(let k=0;k<6;k++){const g=c.createRadialGradient(0,0,0,0,0,1);c.fillStyle='rgba(30,25,20,.18)';c.beginPath();c.ellipse(x+rnd(k+o.seed||k)*w,y+rnd(k+7)*h,60+rnd(k+1)*90,40+rnd(k+2)*80,0,0,7);c.fill();}
  // tiras descascando
  for(let k=0;k<(o.peel||5);k++){const px=x+rnd(k*3+1)*w,py=y+rnd(k*5+2)*h*.7,pw=40+rnd(k)*70,ph=120+rnd(k+8)*200;
    c.fillStyle='#8a8170';c.beginPath();c.moveTo(px,py);c.lineTo(px+pw,py);c.lineTo(px+pw*.8,py+ph);c.lineTo(px+pw*.1,py+ph*.8);c.fill();
    c.fillStyle='rgba(0,0,0,.25)';c.fillRect(px+pw*.1,py+ph*.8,pw*.7,8);
    c.fillStyle=base;c.beginPath();c.moveTo(px+pw*.1,py+ph*.8);c.quadraticCurveTo(px+pw*.5,py+ph*1.25,px+pw*1.05+Math.sin(T+k)*4,py+ph*1.05);c.lineTo(px+pw*.8,py+ph);c.fill();c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=3;c.stroke();}
  c.restore();}
// ---- cômodo em perspectiva (parede de fundo bx0..bx1, by0..by1)
function room(c,T,o={}){const bx0=o.bx0||230,bx1=o.bx1||850,by0=o.by0||520,by1=o.by1||1320;const L=-300,R=1380,Tp=-400,B=2400;
  wallpaper(c,bx0,by0,bx1-bx0,by1-by0,T,{col:o.wall||'#4a5266',peel:o.peel||4,seed:1});
  poly(c,[[L,Tp],[R,Tp],[bx1,by0],[bx0,by0]],o.ceil||'#2a2e3a');
  for(const sd of[0,1]){const pts=sd?[[R,Tp],[bx1,by0],[bx1,by1],[R,B]]:[[L,Tp],[bx0,by0],[bx0,by1],[L,B]];c.save();c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.clip();c.fillStyle=o.wall2||'#3c4356';c.fillRect(-2000,-2000,5000,6000);
    for(let k=1;k<10;k++){const f=k/10;const ox=sd?lerp(bx1,R,f):lerp(bx0,L,f),oy0=lerp(by0,Tp,f),oy1=lerp(by1,B,f);c.strokeStyle='rgba(255,255,255,.05)';c.lineWidth=6+f*20;c.beginPath();c.moveTo(ox,oy0);c.lineTo(ox,oy1);c.stroke();}
    c.fillStyle='rgba(0,0,0,.18)';c.fillRect(-2000,-2000,5000,6000);c.restore();}
  poly(c,[[L,B],[R,B],[bx1,by1],[bx0,by1]],o.floor||'#3a2c26');
  for(let k=-8;k<=8;k++){c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=4;c.beginPath();c.moveTo(lerp(bx0,bx1,(k+8)/16),by1);c.lineTo(540+k*190,B);c.stroke();}
  c.strokeStyle='rgba(0,0,0,.4)';c.lineWidth=5;c.strokeRect(bx0,by0,bx1-bx0,by1-by0);
  rr(c,bx0,by1-30,bx1-bx0,30,0);c.fillStyle='#2a2220';c.fill();
  if(o.bulb!==false){const bx=(bx0+bx1)/2,by=by0-60+Math.sin(T*.9)*4;c.strokeStyle='#111';c.lineWidth=3;c.beginPath();c.moveTo(bx,Tp);c.lineTo(bx,by);c.stroke();circ(c,bx,by+18,18,o.bulbOn?'#ffe7a8':'#777',4);if(o.bulbOn)glow(c,bx,by+18,500,'rgba(255,220,150,.35)');}}
function box(c,x,y,w,h,label){rr(c,x,y,w,h,4);fs(c,'#8a6a48',6);c.fillStyle='rgba(0,0,0,.18)';c.fillRect(x+w*.6,y,w*.4,h);rr(c,x+w*.4,y,w*.2,h,0);c.fillStyle='rgba(220,200,150,.5)';c.fill();if(label)txt(c,label,x+w*.3,y+h*.55,22,'#3a2a20','Caveat',700);}
// ---- espelho coberto com lençol
function coveredMirror(c,x,y,s,T,lift=0){c.save();c.translate(x,y);c.scale(s,s);rr(c,-150,-420,300,520,20);fs(c,'#3a2a22',10);
  if(lift>0){c.save();rr(c,-130,-400,260,480,12);c.clip();c.fillStyle='#1a2230';c.fillRect(-140,-410,280,500);glow(c,0,-150,220,'rgba(150,170,200,.25)');c.restore();}
  const sw=Math.sin(T*1.3)*6;c.fillStyle='#d8d4cc';c.beginPath();c.moveTo(-170,-440+lift*300);c.quadraticCurveTo(0,-470+lift*300,170,-440+lift*300);c.lineTo(180+sw,130);for(let k=0;k<6;k++)c.lineTo(150-k*60+sw,110+(k%2)*30);c.lineTo(-180+sw,130);c.closePath();c.fill();c.strokeStyle=OL;c.lineWidth=7;c.stroke();
  c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=10;for(const fx of[-90,-20,60,120]){c.beginPath();c.moveTo(fx,-420+lift*300);c.quadraticCurveTo(fx+20+sw,-150,fx+sw,110);c.stroke();}c.restore();}
// ---- relógio digital 3:33
function alarmClock(c,x,y,s,T,time='3:33',blinkOn=true){c.save();c.translate(x,y);c.scale(s,s);rr(c,-220,-110,440,220,40);fs(c,'#141417',10);rr(c,-190,-80,380,160,20);fs(c,'#060606',0);
  const on=blinkOn||Math.floor(T*2)%2===0;if(on){glow(c,0,0,320,'rgba(255,40,40,.35)');txt(c,time,0,6,140,'#ff2a2a');c.globalAlpha=.4;txt(c,time,0,6,140,'#ff8080');c.globalAlpha=1;}c.restore();}
// ---- quarto do Theo (vista frontal com um pouco de perspectiva)
function bedroom(c,T,o={}){wallpaper(c,-300,-400,1700,1800,T,{col:'#3d465c',peel:6,seed:3});
  c.fillStyle='#2b2220';c.fillRect(-300,1380,1700,1200);for(let k=0;k<12;k++){c.fillStyle='rgba(0,0,0,.25)';c.fillRect(-300,1400+k*k*9,1700,4);}c.fillStyle='#1c1614';c.fillRect(-300,1360,1700,30);
  // janela com luar
  const wx=o.wx??80,wy=300;rr(c,wx,wy,300,380,6);fs(c,'#0c1424',10);c.save();rr(c,wx,wy,300,380,6);c.clip();nightSkyMini(c,wx,wy,300,380,T);c.restore();c.strokeStyle='#2a2220';c.lineWidth=14;c.beginPath();c.moveTo(wx+150,wy);c.lineTo(wx+150,wy+380);c.moveTo(wx,wy+190);c.lineTo(wx+300,wy+190);c.stroke();
  c.fillStyle='#5a3f4a';c.beginPath();c.moveTo(wx-40,wy-30);c.quadraticCurveTo(wx+20,wy+200,wx-20,wy+440);c.lineTo(wx-60,wy+440);c.lineTo(wx-60,wy-30);c.fill();
  // feixe de luar
  c.fillStyle='rgba(170,190,230,.08)';c.beginPath();c.moveTo(wx,wy);c.lineTo(wx+300,wy);c.lineTo(wx+700,1900);c.lineTo(wx+100,1900);c.fill();
  // armário embutido (direita)
  closetDoor(c,840,1380,T,o.door||0,o.fingers||0,o.knock||0);
  // criado-mudo e relógio
  if(o.nightstand!==false){rr(c,470,1160,180,220,8);fs(c,'#3a2a22',7);rr(c,490,1200,140,60,6);fs(c,'#2a1e18',5);alarmClock(c,560,1120,.32,T);}
  // cama
  if(o.bed!==false){rr(c,-200,1100,640,60,10);fs(c,'#2a1e1a',8);rr(c,-220,1180,690,200,20);fs(c,'#2d3c5a',8);}}
function nightSkyMini(c,x,y,w,h,T){c.fillStyle=grad(c,0,y,0,y+h,[[0,'#0a1020'],[1,'#2a3550']]);c.fillRect(x,y,w,h);circ(c,x+w*.7,y+h*.25,34,'#d9dde6',0);glow(c,x+w*.7,y+h*.25,120,'rgba(200,210,240,.4)');
  c.fillStyle='#0a0c12';for(let k=0;k<4;k++){c.beginPath();c.moveTo(x+k*90,y+h);c.lineTo(x+k*90+40,y+h-120-rnd(k)*60);c.lineTo(x+k*90+80,y+h);c.fill();}
  c.strokeStyle='#0a0c12';c.lineWidth=6;c.beginPath();c.moveTo(x+w,y+h*.4);c.quadraticCurveTo(x+w*.6,y+h*.5,x+w*.3,y+h*.3);c.moveTo(x+w*.6,y+h*.47);c.lineTo(x+w*.55,y+h*.25);c.stroke();}
function closetDoor(c,x,y,T,open=0,fingers=0,knock=0){c.save();c.translate(x,y);rr(c,-10,-900,400,900,4);fs(c,'#1e1814',10);
  c.fillStyle='#000';c.fillRect(0,-890,380,890);
  
  const dw=380*(1-open*.8);c.save();c.translate(0,0);rr(c,0,-890,dw,890,4);fs(c,'#4a3a30',8);c.fillStyle='rgba(255,255,255,.04)';for(let k=0;k<3;k++){rr(c,dw*.12,-850+k*280,dw*.76,240,6);c.lineWidth=5;c.strokeStyle='rgba(0,0,0,.35)';c.stroke();}
  circ(c,dw-40,-430,14,'#b8a070',5);c.restore();
  if(o_face(fingers))for(const sd of[-1,1]){c.fillStyle=`rgba(230,225,215,${o_face(fingers)})`;c.beginPath();c.ellipse(dw+70+sd*24,-640,9,15,0,0,7);c.fill();}
  if(fingers>0)for(let k=0;k<4;k++)finger(c,dw+110,-520+k*52+(k===3?16:0),-1.57+(k-1.5)*.04,40+fingers*120,17,-(.15+fingers*.35),T);
  if(knock>0){c.strokeStyle=`rgba(255,255,255,${knock*.5})`;c.lineWidth=4;for(let k=0;k<3;k++){c.beginPath();c.arc(190,-470,40+k*30+(1-knock)*40,0,7);c.stroke();}}
  c.restore();}
// ---- diário
function diaryCover(c,x,y,s,T){c.save();c.translate(x,y);c.scale(s,s);rr(c,-280,-380,560,760,24);fs(c,'#2c4a80',10);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(-280,-380,60,760);
  for(let k=0;k<12;k++){c.fillStyle='rgba(255,255,255,.06)';c.beginPath();c.ellipse(-200+rnd(k)*460,-340+rnd(k+3)*680,10+rnd(k)*30,4+rnd(k+1)*8,rnd(k)*3,0,7);c.fill();}
  rr(c,-160,-220,360,170,10);fs(c,'#e6dcc0',6);txt(c,'Clara',20,-160,78,'#2a2030','Caveat',700);txt(c,'1998',20,-90,52,'#6a2a2a','Caveat',700);
  c.strokeStyle='#e6dcc0';c.lineWidth=6;c.beginPath();c.arc(20,170,60,0,7);c.stroke();star(c,20,170,30,'#e6dcc0');c.restore();}
function star(c,x,y,r,col){c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,rr2=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2);}c.closePath();c.fillStyle=col;c.fill();}
function diaryPage(c,x,y,s,lines,p=1,o={}){c.save();c.translate(x,y);c.scale(s,s);c.rotate(o.rot||-.02);rr(c,-380,-520,760,1040,10);fs(c,'#e9dfc6',8);
  for(let k=0;k<11;k++){c.strokeStyle='rgba(80,110,160,.35)';c.lineWidth=2;c.beginPath();c.moveTo(-340,-340+k*86);c.lineTo(340,-340+k*86);c.stroke();}c.strokeStyle='rgba(200,80,80,.4)';c.beginPath();c.moveTo(-280,-520);c.lineTo(-280,520);c.stroke();
  for(let k=0;k<6;k++){c.fillStyle='rgba(120,90,50,.12)';c.beginPath();c.ellipse(-300+rnd(k+9)*600,-450+rnd(k+4)*900,40+rnd(k)*80,20+rnd(k+2)*50,0,0,7);c.fill();}
  if(o.date)txt(c,o.date,320,-460,36,'#6a4a3a','Caveat',700,'right');
  const all=lines.join('\n');const n=Math.floor(all.length*clamp(p));let shown=0;lines.forEach((ln,i)=>{const take=Math.max(0,Math.min(ln.length,n-shown));shown+=ln.length+1;if(take>0)txt(c,ln.slice(0,take),-260,-380+i*(o.lh||86)+(o.off||0),o.size||66,o.ink||'#2a2a4a','Caveat',700,'left');});
  if(o.tally){for(let k=0;k<o.tally;k++){const gx=-300+(k%5)*24+Math.floor(k/5)%6*120,gy=-420+Math.floor(k/30)*110;c.strokeStyle='#2a2a3a';c.lineWidth=5;c.beginPath();if(k%5===4){c.moveTo(gx-100,gy+10);c.lineTo(gx+4,gy+70);}else{c.moveTo(gx,gy);c.lineTo(gx+4,gy+80);}c.stroke();}}
  if(o.draw)o.draw(c);c.restore();}
// ---- cozinha
function kitchen(c,T,o={}){room(c,T,{wall:'#5a5a52',wall2:'#45463f',floor:'#3a3530',bulbOn:true,peel:3});
  rr(c,240,860,600,460,6);fs(c,'#6a6a62',6);for(let k=0;k<3;k++){rr(c,260+k*196,960,180,340,6);fs(c,'#7a6a58',6);circ(c,340+k*196,1120,8,'#333',3);}rr(c,230,840,620,40,6);fs(c,'#8a8a80',6);
  rr(c,640,560,180,220,6);fs(c,'#1a2232',8);c.fillStyle='rgba(255,255,255,.08)';c.fillRect(650,570,60,200);
  c.strokeStyle='#888';c.lineWidth=10;c.beginPath();c.moveTo(480,840);c.lineTo(480,780);c.lineTo(520,780);c.stroke();
  if(o.drip){const d=(T*1.2)%1;circ(c,520,800+d*40,6,'#9fd0ff',0);}}
// ---- dentro do armário: chão de tábuas, lanterna
function closetFloor(c,T,o={}){c.fillStyle='#120e0c';c.fillRect(-2000,-2000,5000,6000);
  for(let k=0;k<7;k++){const y=300+k*230;rr(c,-100,y,1280,220,4);fs(c,k===3?'#4a3a2c':'#3a2c22',6,'#120e0c');for(let j=0;j<6;j++){c.fillStyle='rgba(0,0,0,.2)';c.fillRect(-100+rnd(k*7+j)*1200,y+20+rnd(j)*170,60+rnd(j+k)*120,5);}c.fillStyle='#1a1410';circ(c,60,y+110,8,'#888',3);circ(c,1020,y+110,8,'#888',3);}
  // arranhões na parede (riscos de contagem)
  if(o.scratch){for(let k=0;k<o.scratch;k++){c.strokeStyle='rgba(220,210,190,.5)';c.lineWidth=4;c.beginPath();c.moveTo(80+k*26,140);c.lineTo(86+k*26,240);c.stroke();}}
  const lift=o.lift||0;if(lift>0){c.fillStyle='#050403';c.fillRect(-90,995,1260,210);if(o.book)diaryCover(c,540,1100,.2*o.book,T);c.save();c.translate(-100,1210);c.rotate(-lift*.35);c.translate(0,-220);rr(c,0,0,1280,220,4);fs(c,'#4a3a2c',6,'#120e0c');c.restore();}}

function o_face(f){return f>.85?(f-.85)/.15:0;}
