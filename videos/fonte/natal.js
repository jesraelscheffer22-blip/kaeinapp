// ===== NATAL — "O Noel Substituto": personagens e cenários =====
const BENTO={skin:'#f2c29b',hair:'#8a5a2a',hs:'short',shirt:'#6fb3e0',pants:'#4a6fb0',iris:'#4b7a3a'};
const BENTO_NOEL={...BENTO,shirt:'#d6303a',pants:'#d6303a'};
const NOEL={skin:'#f5cfa8',hair:'#f4f4f4',hs:'bald',shirt:'#d6303a',pants:'#d6303a',glasses:true,iris:'#4a7ab5'};
const DITA={skin:'#e8b48c',hair:'#ececec',hs:'bun',shirt:'#9b6fb0',pants:'#5a4a7a',glasses:true,tie:'#e85d8a',iris:'#6a4a2a'};
const NINA={skin:'#f5d0b0',hair:'#e07a3a',hs:'long',shirt:'#3aa15a',pants:'#d6303a',iris:'#3a8a5a'};
const LIA={skin:'#c98b5e',hair:'#3a2418',hs:'long',shirt:'#bfe0f0',pants:'#9fc6e0',iris:'#5a3a2a'};
const DAVI={skin:'#8d5a3b',hair:'#1f1a1a',hs:'spiky',shirt:'#8a7f6a',pants:'#4a4a5a',iris:'#3a2a1a'};

function star5(c,x,y,r,col,rot=0,lw=5){c.save();c.translate(x,y);c.rotate(rot);c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr_=i%2?r*.45:r;c.lineTo(Math.cos(a)*rr_,Math.sin(a)*rr_);}c.closePath();fs(c,col,lw);c.restore();}
function glowDot(c,x,y,r,col,a=1){c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,hexA(col,a));g.addColorStop(1,hexA(col,0));c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore();}
function sparkles(c,x,y,R,t,n=20,col='#fff3b0',k=1){for(let i=0;i<n;i++){const p=(t*.7+rnd(i))%1;const a=rnd(i+3)*Math.PI*2,d=R*(.3+p*.8);const sx=x+Math.cos(a)*d,sy=y+Math.sin(a)*d-p*60;c.save();c.globalAlpha=Math.sin(p*Math.PI)*k;c.translate(sx,sy);c.rotate(t*2+i);const r=8+rnd(i+5)*12;
  c.fillStyle=col;c.beginPath();c.moveTo(0,-r);c.quadraticCurveTo(0,0,r,0);c.quadraticCurveTo(0,0,0,r);c.quadraticCurveTo(0,0,-r,0);c.quadraticCurveTo(0,0,0,-r);c.fill();c.restore();}}
function snowFx(c,t,n=120,sz=1,sp=1,x0=-300,w=1700,y0=-400,h=2800){c.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<n;i++){const s=(2+rnd(i)*5)*sz,v=(60+rnd(i+1)*90)*sp;const y=((rnd(i*3)*h+t*v)%h)+y0,x=x0+((rnd(i*7)*w+Math.sin(t*.8+i)*30)%w);c.globalAlpha=.5+.5*rnd(i+9);c.beginPath();c.arc(x,y,s,0,7);c.fill();}c.globalAlpha=1;}

// --- acessórios ---
function headPos(o){const s=o.s||1;return [o.x,(o.y||0)+(o.bob||0)-410*s,s];}
function santaHat(c,o,col='#d6303a'){const [x,y,s]=headPos(o);const fl=o.flop===undefined?Math.sin((o.t||0)*3)*.15:o.flop;c.save();c.translate(x,y);c.scale(s,s);
  c.beginPath();c.moveTo(-104,-60);c.quadraticCurveTo(-70,-210,40,-245);c.quadraticCurveTo(150+fl*60,-230,175+fl*40,-110);c.quadraticCurveTo(110,-170,104,-60);c.closePath();fs(c,col,7);
  circ(c,178+fl*40,-98,30,'#fff',6);rr(c,-122,-104,244,58,29);fs(c,'#fff',7);c.restore();}
function beard(c,o){const [x,y,s]=headPos(o);c.save();c.translate(x,y);c.scale(s,s);
  c.beginPath();c.moveTo(-100,-4);c.quadraticCurveTo(-118,130,-60,196);c.quadraticCurveTo(0,250,60,196);c.quadraticCurveTo(118,130,100,-4);c.quadraticCurveTo(60,80,0,78);c.quadraticCurveTo(-60,80,-100,-4);c.closePath();fs(c,'#fbfbff',7);
  c.strokeStyle='rgba(160,170,200,.5)';c.lineWidth=4;for(const [a,b] of [[-50,120],[0,150],[50,120],[-25,190],[25,190]]){c.beginPath();c.arc(a,b,18,Math.PI*.1,Math.PI*.9);c.stroke();}
  if(o.mouth){c.beginPath();c.moveTo(-22,88);c.quadraticCurveTo(0,o.mouth==='open'?130:110,22,88);c.closePath();fs(c,'#7a2a3a',5);}
  c.beginPath();c.ellipse(-32,56,38,18,.28,0,7);fs(c,'#fff',6);c.beginPath();c.ellipse(32,56,38,18,-.28,0,7);fs(c,'#fff',6);c.restore();}
function suitTrim(c,o,beltCol='#2a2135'){const s=o.s||1,x=o.x,y=(o.y||0)+(o.bob||0);c.save();c.translate(x,y);c.scale(s,s);rr(c,-12,-316,24,150,10);fs(c,'#fff',5);
  rr(c,-84,-176,168,32,10);fs(c,beltCol,5);rr(c,-24,-182,48,44,8);fs(c,'#f2c14b',5);rr(c,-12,-170,24,20,4);fs(c,beltCol,0);c.restore();}
function drawNoel(c,o){person(c,Object.assign({},NOEL,o));suitTrim(c,o);beard(c,o);if(!o.noHat)santaHat(c,o);}
function drawBentoNoel(c,o){person(c,Object.assign({},BENTO_NOEL,o));suitTrim(c,o);santaHat(c,o);}
function elfGear(c,o){const [x,y,s]=headPos(o);c.save();c.translate(x,y);c.scale(s,s);for(const sd of[-1,1]){c.beginPath();c.moveTo(sd*88,-10);c.lineTo(sd*160,-60);c.lineTo(sd*92,30);c.closePath();fs(c,o.skin||NINA.skin,6);}
  c.beginPath();c.moveTo(-104,-60);c.lineTo(10,-280);c.quadraticCurveTo(60,-300,80,-250);c.lineTo(104,-60);c.closePath();fs(c,'#2f8f4a',7);circ(c,80,-246,20,'#f2c14b',5);rr(c,-118,-100,236,50,25);fs(c,'#d6303a',7);c.restore();}
function drawNina(c,o){person(c,Object.assign({},NINA,o));elfGear(c,Object.assign({},NINA,o));}

// --- rena ---
function reindeer(c,x,y,s,o={}){const t=o.t||0;c.save();c.translate(x,y);c.scale(s*(o.flip?-1:1),s);c.rotate(o.rot||0);c.lineJoin='round';
  for(const [lx,ph] of [[-90,0],[-50,Math.PI],[70,Math.PI],[110,0]]){c.save();c.translate(lx,-95);const a=o.fly?.7+Math.sin(t*10+ph)*.25:(o.run?Math.sin(t*14+ph)*.55:0);c.rotate(a);rr(c,-13,0,26,100,12);fs(c,'#8a5a3a',6);rr(c,-15,86,30,20,7);fs(c,'#3a2a2a',5);c.restore();}
  circ(c,-138,-160,20,'#fff',5);
  c.beginPath();c.ellipse(10,-140,145,72,0,0,7);fs(c,'#b07842',7);c.beginPath();c.ellipse(20,-112,95,34,0,0,7);c.fillStyle='#ecd0a8';c.fill();
  // cachecol
  c.save();c.translate(120,-185);c.rotate(o.headRot||-.12);rr(c,-34,-80,68,110,30);fs(c,'#b07842',7);rr(c,-44,-10,88,34,16);fs(c,'#d6303a',6);rr(c,-30,10,26,70,10);fs(c,'#d6303a',5);
  c.save();c.translate(30,-112);
  // galhadas
  c.lineCap='round';for(const [bx,dir] of [[-20,-1],[20,1]]){c.lineWidth=12;c.strokeStyle='#7a4a2a';c.beginPath();c.moveTo(bx,-40);c.quadraticCurveTo(bx+dir*30,-110,bx+dir*60,-150);c.stroke();c.lineWidth=9;c.beginPath();c.moveTo(bx+dir*22,-90);c.lineTo(bx+dir*-5,-130);c.moveTo(bx+dir*42,-128);c.lineTo(bx+dir*80,-140);c.stroke();
    if(o.glow){glowDot(c,bx+dir*60,-150,70,'#ffe27a',.9*o.glow);star5(c,bx+dir*60,-152,16,'#ffe27a',t,3);}}
  c.beginPath();c.ellipse(-60,-20,34,16,-.6,0,7);fs(c,'#b07842',5);
  c.beginPath();c.ellipse(0,0,78,62,0,0,7);fs(c,'#b07842',7);c.beginPath();c.ellipse(58,18,44,34,0,0,7);fs(c,'#d9a070',6);circ(c,94,8,15,'#5a2a2a',5);circ(c,98,3,5,'#fff',0);
  if(o.dizzy){c.lineWidth=4;c.strokeStyle=OL;c.beginPath();for(let a=0;a<12;a+=.3)c.lineTo(10+Math.cos(a+t*6)*a*1.6,-12+Math.sin(a+t*6)*a*1.6);c.stroke();
    for(let i=0;i<3;i++){const a=t*4+i*2.1;star5(c,Math.cos(a)*90,-90+Math.sin(a)*24,14,'#ffd23f',a,3);}}
  else{circ(c,12,-14,20,'#fff',5);circ(c,16,-12,11,'#2a1a14',0);circ(c,20,-16,4,'#fff',0);if(o.blink){c.fillStyle='#b07842';c.fillRect(-10,-36,46,24);c.lineWidth=4;c.beginPath();c.moveTo(-6,-14);c.quadraticCurveTo(12,-4,30,-14);c.stroke();}}
  c.globalAlpha=.35;circ(c,30,22,12,'#ff7f8a',0);c.globalAlpha=1;
  if(o.lick){c.save();c.translate(80,46);c.rotate(.4);rr(c,-10,0,26,50,13);fs(c,'#ff8aa0',4);c.restore();}
  c.restore();c.restore();c.restore();}

// --- trenó ---
function sleigh(c,x,y,s,o={}){c.save();c.translate(x,y);c.rotate(o.rot||0);c.scale(s,s);c.lineJoin='round';
  if(o.sack){c.save();c.translate(-150,-150);c.rotate(-.1);c.beginPath();c.moveTo(-110,40);c.quadraticCurveTo(-140,-120,-40,-180);c.quadraticCurveTo(40,-200,80,-150);c.quadraticCurveTo(140,-40,90,40);c.closePath();fs(c,'#9a5a3a',7);
    if(o.sackGlow){glowDot(c,-20,-80,260,'#ffe27a',o.sackGlow);}
    if(o.sack>1){gift(c,-70,-190,70,60,'#4aa3df');gift(c,10,-210,80,70,'#3aa15a');gift(c,-20,-250,60,50,'#f2b84b');}
    c.lineWidth=7;c.strokeStyle='#d6303a';c.beginPath();c.moveTo(-60,-150);c.quadraticCurveTo(-10,-130,50,-150);c.stroke();c.restore();}
  if(o.rider){window.SIT_HIDE=1;o.rider(c);window.SIT_HIDE=0;}
  c.lineWidth=12;c.strokeStyle='#e0b84a';c.lineCap='round';c.beginPath();c.moveTo(-270,20);c.lineTo(230,20);c.quadraticCurveTo(330,20,310,-60);c.quadraticCurveTo(300,-100,262,-84);c.stroke();
  for(const sx of[-200,-40,120]){c.beginPath();c.moveTo(sx,20);c.lineTo(sx+10,-40);c.stroke();}
  c.beginPath();c.moveTo(-250,-36);c.lineTo(180,-36);c.quadraticCurveTo(240,-56,240,-150);c.quadraticCurveTo(240,-196,196,-196);c.lineTo(196,-118);c.lineTo(-110,-118);c.quadraticCurveTo(-130,-268,-246,-258);c.quadraticCurveTo(-300,-256,-290,-204);c.quadraticCurveTo(-278,-140,-250,-36);c.closePath();fs(c,'#d6303a',8);
  c.lineWidth=8;c.strokeStyle='#f2c14b';c.beginPath();c.moveTo(-232,-70);c.lineTo(170,-70);c.stroke();c.beginPath();c.arc(-200,-180,30,0,5);c.stroke();c.beginPath();c.arc(60,-94,16,0,5);c.stroke();
  if(o.broken){c.lineWidth=6;c.strokeStyle=OL;c.beginPath();c.moveTo(-40,-110);c.lineTo(-20,-80);c.lineTo(-50,-60);c.stroke();}
  c.restore();}
function harness(c,x1,y1,x2,y2){c.lineWidth=5;c.strokeStyle='#8a5a2a';c.beginPath();c.moveTo(x1,y1);c.quadraticCurveTo((x1+x2)/2,(y1+y2)/2+40,x2,y2);c.stroke();for(let k=1;k<5;k++){const u=k/5;circ(c,lerp(x1,x2,u),lerp(y1,y2,u)+Math.sin(u*Math.PI)*30,7,'#f2c14b',3);}}

// --- presentes, árvore, carta, livro ---
function gift(c,x,y,w,h,col,rib='#ffd23f'){rr(c,x-w/2,y-h/2,w,h,6);fs(c,col,5);c.fillStyle=rib;c.fillRect(x-w*.08,y-h/2,w*.16,h);c.fillRect(x-w/2,y-h*.08,w,h*.16);
  c.beginPath();c.ellipse(x-w*.17,y-h/2-8,w*.18,h*.14,-.5,0,7);fs(c,rib,4);c.beginPath();c.ellipse(x+w*.17,y-h/2-8,w*.18,h*.14,.5,0,7);fs(c,rib,4);circ(c,x,y-h/2-4,w*.07,rib,4);}
const ORN=[[0,-150],[-110,-110],[100,-120],[-60,-250],[60,-230],[0,-340],[-40,-420],[50,-400],[-150,-160],[140,-150],[-80,-330],[80,-330],[0,-500],[-30,-560],[0,-230]];
function xtree(c,x,y,s,o={}){const t=o.t||0,n=o.orn===undefined?15:o.orn;c.save();c.translate(x,y);c.scale(s,s);
  rr(c,-28,-70,56,80,6);fs(c,'#7a4a2a',6);rr(c,-74,-20,148,80,12);fs(c,'#c0392b',6);
  for(let k=0;k<4;k++){const w=340-k*70,yb=-60-k*130;c.beginPath();c.moveTo(-w/2,yb);c.quadraticCurveTo(-w/4,yb+26,0,yb+10);c.quadraticCurveTo(w/4,yb+26,w/2,yb);c.lineTo(0,yb-220);c.closePath();fs(c,['#2f8f5a','#33a066','#3cae70','#44bb78'][k],7,'#1d3d2a');}
  if(o.lights){for(let k=0;k<26;k++){const u=k/25;const yy=lerp(-100,-560,u),xx=Math.sin(u*Math.PI*7)*lerp(140,30,u);const on=Math.sin(t*4+k*1.3)>-.2;const col=['#ff6b6b','#ffd23f','#7fe7ff','#9cff8a'][k%4];
    if(on)glowDot(c,xx,yy,26,col,.8*o.lights);circ(c,xx,yy,7,on?col:'#555',3);}}
  for(let i=0;i<Math.min(n,ORN.length);i++){const [ox,oy]=ORN[i];const sw=Math.sin(t*2+i)*.08;c.save();c.translate(ox,oy);c.rotate(sw);circ(c,0,18,18,['#e85d4a','#f2c14b','#4aa3df','#c86ad6','#ff8a3a'][i%5],5);c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.arc(-5,12,5,0,7);c.fill();c.restore();}
  const st=o.star===undefined?1:o.star;if(st){glowDot(c,0,-660,160*st,'#ffe27a',.8);star5(c,0,-660,48,'#ffd23f',Math.sin(t)*.1,6);}
  c.restore();}
function letterPaper(c,x,y,s,lines,rot=-.04,o={}){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);rr(c,-360,-470,720,940,10);fs(c,'#fffaf0',8);c.strokeStyle='#e8d8c0';c.lineWidth=3;for(let yy=-360;yy<440;yy+=76){c.beginPath();c.moveTo(-310,yy);c.lineTo(310,yy);c.stroke();}
  for(const [i,l] of lines.entries()){const p=o.write===undefined?1:clamp(o.write*lines.length-i);if(p<=0)continue;c.save();c.beginPath();c.rect(-330,-420+i*76-40,660*p,80);c.clip();txt(c,l,-300,-400+i*76,52,'#3a3a8a',OL,0,'Caveat',700,'left');c.restore();}
  star5(c,270,380,36,'#ffd23f',.2,4);c.restore();}
function goldBook(c,x,y,s,t,o={}){c.save();c.translate(x,y);c.scale(s,s);glowDot(c,0,0,700,'#ffe27a',.55*(o.glow||1));
  rr(c,-470,-330,940,660,24);fs(c,'#c99a2a',10,'#6a4a10');for(const sd of[-1,1]){c.beginPath();c.moveTo(0,-300);c.quadraticCurveTo(sd*200,-340,sd*440,-300);c.lineTo(sd*440,300);c.quadraticCurveTo(sd*200,270,0,300);c.closePath();fs(c,'#fff6dc',6,'#8a6a2a');}
  c.strokeStyle=OL;c.lineWidth=5;c.beginPath();c.moveTo(0,-300);c.lineTo(0,300);c.stroke();
  const names=o.names||['Sofia ✓','Miguel ✓','Ana Clara ✓','Pedro ✓','Helena ✓'];names.forEach((n,i)=>txt(c,n,-230,-200+i*80,46,'#6a5a3a',OL,0,'Caveat',700));
  if(o.flip!==undefined&&o.flip<1){const p=o.flip;c.save();c.scale(Math.cos(p*Math.PI),1);c.beginPath();c.moveTo(0,-300);c.quadraticCurveTo(200,-340,440,-300);c.lineTo(440,300);c.quadraticCurveTo(200,270,0,300);c.closePath();fs(c,'#fff1c8',6,'#8a6a2a');c.restore();}
  if(o.hl){c.save();c.globalAlpha=o.hl;glowDot(c,230,-40,320,'#ffd23f',.9);rr(c,40,-100,380,110,18);c.fillStyle='rgba(255,230,120,.5)';c.fill();txt(c,'JESA ★',230,-44,70,'#b03020',OL,0,'Caveat',700);c.globalAlpha=1;}
  txt(c,'Carta: "pra minha vó..."',230,90,36,'#6a5a3a',OL,0,'Caveat',700);
  c.restore();}
function bigClock(c,x,y,r,h,m){c.save();c.translate(x,y);circ(c,0,0,r,'#fffaf0',10);circ(c,0,0,r*.9,'#fff',0);for(let i=0;i<12;i++){const a=i/12*Math.PI*2;c.fillStyle=OL;c.save();c.rotate(a);rr(c,-5,-r*.86,10,r*.12,4);c.fill();c.restore();}
  c.lineCap='round';c.strokeStyle=OL;c.lineWidth=14;c.beginPath();c.moveTo(0,0);c.lineTo(Math.sin(h/12*Math.PI*2)*r*.5,-Math.cos(h/12*Math.PI*2)*r*.5);c.stroke();c.lineWidth=9;c.strokeStyle='#d6303a';c.beginPath();c.moveTo(0,0);c.lineTo(Math.sin(m/60*Math.PI*2)*r*.75,-Math.cos(m/60*Math.PI*2)*r*.75);c.stroke();circ(c,0,0,14,'#d6303a',5);c.restore();
  for(const sd of[-1,1])circ(c,x+sd*r*.6,y-r*.95,r*.22,'#f2c14b',8);}

// --- cenários ---
function nightSky(c,t,o={}){const g=c.createLinearGradient(0,-600,0,1700);g.addColorStop(0,o.c0||'#0a1438');g.addColorStop(.6,o.c1||'#20357a');g.addColorStop(1,o.c2||'#4d63ad');c.fillStyle=g;c.fillRect(-1600,-1600,4300,4800);
  for(let i=0;i<170;i++){c.globalAlpha=.35+.65*Math.abs(Math.sin(t*1.1+i*1.7));circ(c,rnd(i)*2800-860,rnd(i+9)*1500-500,1.4+rnd(i+4)*2.6,'#fff',0);}c.globalAlpha=1;
  if(o.aurora){c.save();c.globalCompositeOperation='lighter';for(let k=0;k<3;k++){c.beginPath();for(let x=-600;x<=1700;x+=40){const y=150+k*90+Math.sin(x*.004+t*.6+k)*80;x===-600?c.moveTo(x,y):c.lineTo(x,y);}for(let x=1700;x>=-600;x-=40){const y=420+k*90+Math.sin(x*.004+t*.6+k)*80;c.lineTo(x,y);}c.closePath();
    const ag=c.createLinearGradient(0,100,0,700);ag.addColorStop(0,hexA(['#6dffb0','#7fe7ff','#ff9ae0'][k],0));ag.addColorStop(.5,hexA(['#6dffb0','#7fe7ff','#ff9ae0'][k],.22*o.aurora));ag.addColorStop(1,hexA(['#6dffb0','#7fe7ff','#ff9ae0'][k],0));c.fillStyle=ag;c.fill();}c.restore();}
  const mx=o.moonX||820,my=o.moonY||330;glowDot(c,mx,my,380,'#fff3d0',.5);circ(c,mx,my,100,'#fff8e6',0);c.globalAlpha=.1;circ(c,mx-30,my-20,22,'#c9b48a',0);circ(c,mx+32,my+28,16,'#c9b48a',0);c.globalAlpha=1;}
function snowHouse(c,x,y,w,h,col,lit,t,i=0,o={}){rr(c,x,y-h,w,h,6);fs(c,col,7);const rh=h*.55;c.beginPath();c.moveTo(x-30,y-h+6);c.lineTo(x+w/2,y-h-rh);c.lineTo(x+w+30,y-h+6);c.closePath();fs(c,'#8a3a3a',7);
  c.beginPath();c.moveTo(x-38,y-h+8);c.quadraticCurveTo(x-20,y-h-20,x+w/2,y-h-rh-10);c.quadraticCurveTo(x+w+20,y-h-20,x+w+38,y-h+8);c.quadraticCurveTo(x+w/2,y-h-rh*.55,x-38,y-h+8);fs(c,'#ffffff',6);
  rr(c,x+w*.7,y-h-rh*.9,w*.16,rh*.6,4);fs(c,'#9a4a3a',6);rr(c,x+w*.68,y-h-rh*.95,w*.2,18,8);fs(c,'#fff',5);
  if(lit>0&&o.smoke!==false)for(let k=0;k<5;k++){const p=(t*.25+k/5+rnd(i))%1;c.globalAlpha=(1-p)*.5;circ(c,x+w*.78+Math.sin(p*5+i)*20,y-h-rh*.95-p*220,14+p*30,'#e8eefc',0);}c.globalAlpha=1;
  for(const [wx,wy] of [[.18,.35],[.6,.35]]){const X=x+w*wx,Y=y-h+h*wy;rr(c,X,Y,w*.22,h*.28,6);fs(c,lit>0?'#ffd98a':'#2a3256',6);if(lit>0)glowDot(c,X+w*.11,Y+h*.14,w*.4,'#ffc860',.45*lit);c.fillStyle=OL;c.fillRect(X+w*.105,Y,4,h*.28);}
  rr(c,x+w*.4,y-h*.42,w*.2,h*.42,[30,30,0,0]);fs(c,'#7a4a2a',6);if(o.wreath!==false){c.lineWidth=8;c.strokeStyle='#2f8f4a';c.beginPath();c.arc(x+w*.5,y-h*.3,16,0,7);c.stroke();circ(c,x+w*.5,y-h*.3+16,5,'#d6303a',0);}
  if(lit>0)for(let k=0;k<9;k++){const u=k/8,lx=lerp(x-20,x+w+20,u),ly=y-h+6+Math.sin(u*Math.PI*3)*8;const col=['#ff6b6b','#ffd23f','#7fe7ff','#9cff8a'][k%4];const on=Math.sin(t*4+k+i)>-.3;if(on)glowDot(c,lx,ly,22,col,.8*lit);circ(c,lx,ly,6,on?col:'#666',3);}}
function snowTown(c,t,o={}){const G=o.ground||1600;nightSky(c,t,o);
  c.fillStyle='#c9d6f2';c.beginPath();c.moveTo(-1600,G-220);for(let x=-1600;x<=2700;x+=100)c.lineTo(x,G-260-Math.sin(x*.003)*120-Math.sin(x*.011)*40);c.lineTo(2700,G);c.lineTo(-1600,G);c.closePath();c.fill();
  c.fillStyle='#e6eefc';c.beginPath();c.moveTo(-1600,G-120);for(let x=-1600;x<=2700;x+=100)c.lineTo(x,G-140-Math.sin(x*.005+1)*70);c.lineTo(2700,G);c.lineTo(-1600,G);c.closePath();c.fill();
  for(let k=0;k<9;k++){const x=-400+k*230+(o.par||0)*-.2;for(let j=0;j<3;j++){c.fillStyle='#4c7a8a';c.beginPath();c.moveTo(x+60,G-300-j*40);c.lineTo(x+20,G-180-j*40);c.lineTo(x+100,G-180-j*40);c.closePath();c.fill();}}
  const lit=o.lit===undefined?1:o.lit;
  if(o.houses!==false){const H=o.houseList||[[-60,320,300,'#f4a6a0'],[300,280,260,'#9bd2c8'],[600,300,300,'#f7d488'],[940,280,280,'#b7a6e8']];H.forEach(([x,w,h,col],i)=>snowHouse(c,x+(o.par||0)*-.5,G-20,w,h,col,i/H.length<lit?1:0,t,i,{}));}
  c.fillStyle='#f4f8ff';c.beginPath();c.moveTo(-1600,G);for(let x=-1600;x<=2700;x+=80)c.lineTo(x,G-10-Math.sin(x*.01)*14);c.lineTo(2700,3200);c.lineTo(-1600,3200);c.closePath();fs(c,'#f4f8ff',0);
  c.fillStyle='rgba(120,150,220,.18)';for(let i=0;i<8;i++){c.beginPath();c.ellipse(rnd(i)*1400-160,G+120+rnd(i+1)*500,140,24,0,0,7);c.fill();}
  if(o.lamp!==false)for(const lx of [o.lampX||980]){rr(c,lx-8,G-520,16,520,6);fs(c,'#3a3a5a',5);rr(c,lx-40,G-580,80,70,14);fs(c,'#ffe7a8',6);glowDot(c,lx,G-545,300,'#ffd27a',.45);}
  snowFx(c,t,o.snow||110,1,1);}
function livingRoom(c,t,o={}){const mor=o.morning;c.fillStyle=mor?'#fbe3c4':'#d9956a';c.fillRect(-1600,-1600,4300,4800);c.fillStyle='rgba(255,255,255,.07)';for(let x=-400;x<1500;x+=80)c.fillRect(x,-400,36,2000);
  // janela
  c.save();rr(c,620,260,340,420,[170,170,8,8]);c.clip();if(mor){const g=c.createLinearGradient(0,260,0,680);g.addColorStop(0,'#8fd0ff');g.addColorStop(1,'#ffe9c4');c.fillStyle=g;c.fillRect(600,240,380,460);glowDot(c,880,420,200,'#fff3b0',.9);}else{c.fillStyle='#1b2a5a';c.fillRect(600,240,380,460);circ(c,880,360,40,'#fff8e6',0);snowFx(c,t,40,.8,1,600,380,240,460);}
  c.fillStyle='#fff';c.beginPath();c.ellipse(790,690,200,50,0,0,7);c.fill();c.restore();rr(c,620,260,340,420,[170,170,8,8]);c.lineWidth=14;c.strokeStyle='#fff';c.stroke();c.fillStyle='#fff';c.fillRect(784,260,12,420);c.fillRect(620,470,340,10);
  // guirlanda
  c.lineWidth=18;c.strokeStyle='#2f8f4a';c.beginPath();c.moveTo(-100,140);c.quadraticCurveTo(270,260,540,150);c.quadraticCurveTo(810,260,1180,140);c.stroke();for(let k=0;k<14;k++){const u=k/13,x=lerp(-60,1140,u),y=150+Math.abs(Math.sin(u*Math.PI*2))*90;const col=['#ff6b6b','#ffd23f','#7fe7ff'][k%3];glowDot(c,x,y,24,col,.7);circ(c,x,y,7,col,3);}
  // chão
  c.fillStyle=mor?'#c98a55':'#9a5f3a';c.fillRect(-1600,1480,4300,1600);c.strokeStyle='rgba(0,0,0,.15)';c.lineWidth=3;for(let y=1480;y<2600;y+=70){c.beginPath();c.moveTo(-1600,y);c.lineTo(2700,y);c.stroke();}
  c.beginPath();c.ellipse(540,1800,520,130,0,0,7);fs(c,'#c0392b',0);c.beginPath();c.ellipse(540,1800,440,100,0,0,7);c.lineWidth=8;c.strokeStyle='#f2c14b';c.stroke();
  // lareira
  rr(c,40,860,470,640,10);fs(c,'#b5654a',8);c.strokeStyle='rgba(0,0,0,.2)';c.lineWidth=3;for(let y=890;y<1500;y+=40){c.beginPath();c.moveTo(40,y);c.lineTo(510,y);c.stroke();}rr(c,10,840,530,50,10);fs(c,'#7a4a2a',8);
  rr(c,130,1110,290,390,[140,140,0,0]);fs(c,'#2a1a1a',7);
  const fi=o.fire===undefined?1:o.fire;if(fi){for(let k=0;k<7;k++){const fx=170+k*36,h=90+Math.sin(t*12+k*2)*30+rnd(k)*40;c.beginPath();c.moveTo(fx-26,1480);c.quadraticCurveTo(fx-10,1480-h*.6,fx+Math.sin(t*9+k)*10,1480-h);c.quadraticCurveTo(fx+16,1480-h*.5,fx+26,1480);c.closePath();c.fillStyle=k%2?'#ffb347':'#ff7a3a';c.fill();}
    for(let k=0;k<5;k++){const fx=200+k*40,h=50+Math.sin(t*14+k)*16;c.beginPath();c.moveTo(fx-14,1480);c.quadraticCurveTo(fx,1480-h,fx+14,1480);c.fillStyle='#fff3a0';c.fill();}
    glowDot(c,275,1400,700,'#ffb050',.45*fi);rr(c,150,1470,250,30,10);fs(c,'#6a3a1a',5);}
  for(const [i,nm] of ['B','V'].entries()){const sx=140+i*160;c.save();c.translate(sx,890);rr(c,-30,0,60,110,10);fs(c,['#d6303a','#3aa15a'][i],6);rr(c,-30,90,90,50,24);fs(c,['#d6303a','#3aa15a'][i],6);rr(c,-36,-6,72,30,12);fs(c,'#fff',5);txt(c,nm,0,50,32,'#fff',OL,6);c.restore();}
  if(o.tree!==false)xtree(c,840,1640,o.treeS||.78,{t,orn:o.orn===undefined?15:o.orn,lights:o.lights===undefined?1:o.lights,star:o.star});
  if(o.gifts)for(const [gx,gy,gw,gh,gc] of [[720,1640,110,90,'#4aa3df'],[960,1650,90,80,'#e85d8a']])gift(c,gx,gy,gw,gh,gc);
  if(mor){c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,230,170,.12)';c.beginPath();c.moveTo(620,300);c.lineTo(960,300);c.lineTo(600,1900);c.lineTo(100,1900);c.closePath();c.fill();c.restore();}}
function hospital(c,t){c.fillStyle='#cfe8e4';c.fillRect(-1600,-1600,4300,4800);c.fillStyle='#b5d6d0';c.fillRect(-1600,1100,4300,400);c.fillStyle='#9fbfc8';c.fillRect(-1600,1500,4300,1600);
  c.save();rr(c,330,220,420,460,10);c.clip();c.fillStyle='#1b2a5a';c.fillRect(300,200,480,500);circ(c,640,330,44,'#fff8e6',0);snowFx(c,t,40,.8,1,330,420,200,500);c.restore();rr(c,330,220,420,460,10);c.lineWidth=14;c.strokeStyle='#fff';c.stroke();c.fillStyle='#fff';c.fillRect(534,220,12,460);
  for(let k=0;k<12;k++){const u=k/11,x=lerp(60,1020,u),y=140+Math.sin(u*Math.PI)*70;const col=['#ff6b6b','#ffd23f','#7fe7ff'][k%3];glowDot(c,x,y,24,col,.7);circ(c,x,y,7,col,3);}
  for(const [dx,dy,col] of [[90,520,'#ffd23f'],[860,480,'#7fe7ff'],[960,620,'#ff9ae0']]){c.save();c.translate(dx,dy);c.rotate(.05);rr(c,-70,-80,140,160,4);fs(c,'#fff',5);star5(c,0,-10,40,col,0,4);c.restore();}
  rr(c,820,900,140,110,10);fs(c,'#2a3a4a',6);c.lineWidth=5;c.strokeStyle='#5aff9a';c.beginPath();for(let i=0;i<=24;i++){const x=830+i*5,ph=(i+t*14)%24;c.lineTo(x,960-(ph>10&&ph<13?(ph-11.5)*-24:0));}c.stroke();
  xtree(c,950,1490,.35,{t,orn:8,lights:1});}
function bed(c,x,y,s,kid,o={}){c.save();c.translate(x,y);c.scale(s,s);rr(c,-260,-40,520,60,10);fs(c,'#e9eef5',7);rr(c,-250,20,24,140,6);fs(c,'#9fb0c0',5);rr(c,226,20,24,140,6);fs(c,'#9fb0c0',5);rr(c,-270,-200,30,240,8);fs(c,'#9fb0c0',6);
  rr(c,-220,-110,170,80,34);fs(c,'#fff',6);if(kid){c.save();c.beginPath();c.rect(-300,-420,560,360);c.clip();c.translate(-140,-80);person(c,Object.assign({},kid,{x:0,y:410*.55,s:.55,blink:o.sleep,expr:o.expr||'happy'}));c.restore();}
  rr(c,-200,-70,450,90,30);fs(c,o.blanket||'#8fc6ef',7);c.restore();}

// cartão final suave
function starText(c,text,x,y,size,t,a){c.save();c.globalAlpha=a;c.shadowColor='#ffe27a';c.shadowBlur=40;txt(c,text,x,y,size,'#fff8dc','#c9902a',10);c.restore();}
