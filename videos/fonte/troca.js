// "A Troca" – shared characters and sets
const MAYA={skin:'#e8b48c',hair:'#4a2f22',hs:'long',shirt:'#4aa3df',pants:'#3d4f7a',iris:'#4b7a3a'};
const ROSA={skin:'#c98b5e',hair:'#1f1a1a',hs:'bun',shirt:'#e85d4a',pants:'#5a4a6b',iris:'#5a3a22',tie:'#f2c84b'};
const TEO={skin:'#c98b5e',hair:'#1f1a1a',hs:'spiky',shirt:'#6bbf59',pants:'#3d4f7a',iris:'#5a3a22'};
const BIA={skin:'#f2c29b',hair:'#c9892e',hs:'bun',shirt:'#e07aa8',pants:'#4a3f6b',iris:'#3b82c4',tie:'#fff'};
const VAL={skin:'#c98b5e',hair:'#1f1a1a',hs:'long',shirt:'#b48af2',pants:'#6a4a8a',iris:'#5a3a22'};
const HELENA={skin:'#e8b48c',hair:'#4a2f22',hs:'long',shirt:'#2a2a3a',pants:'#2a2a3a',iris:'#4b7a3a'};
const RICARDO={skin:'#f2c29b',hair:'#2a2a2a',hs:'short',shirt:'#3a3f5a',pants:'#2a2e40',iris:'#3a3a3a'};
const JORGE={skin:'#8d5a3b',hair:'#ccc',hs:'bald',glasses:true,shirt:'#1f1f2a',pants:'#1f1f2a'};
const CELIA={skin:'#e8b48c',hair:'#d7d4de',hs:'bun',glasses:true,shirt:'#9bd2c8',pants:'#5b5b6b',tie:'#d7d4de'};
const PROF={skin:'#f2c29b',hair:'#7a4a2a',hs:'bun',glasses:true,shirt:'#2fa37a',pants:'#3d4f7a'};

function apron(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);rr(c,-62,-300,124,170,20);fs(c,'#fff8ee',6);rr(c,-36,-210,72,40,8);fs(c,'#ffd6dc',5);c.restore();}
function necklace(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);for(let i=0;i<9;i++){const a=Math.PI*(.15+.7*i/8);circ(c,Math.cos(a)*52,-318+Math.sin(a)*26,7,'#f2c14b',3);}c.restore();}
function suit(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#fff';c.beginPath();c.moveTo(-26,-318);c.lineTo(0,-240);c.lineTo(26,-318);c.fill();c.beginPath();c.moveTo(-8,-300);c.lineTo(8,-300);c.lineTo(12,-200);c.lineTo(0,-185);c.lineTo(-12,-200);c.closePath();fs(c,'#c0392b',4);c.restore();}

function cake(c,x,y,s,lit,t){c.save();c.translate(x,y);c.scale(s,s);
  c.beginPath();c.ellipse(0,0,230,40,0,0,7);fs(c,'#e9eef5',6);
  rr(c,-190,-150,380,150,24);fs(c,'#f4a6c0',7);rr(c,-130,-260,260,115,22);fs(c,'#ffd1e0',7);
  c.fillStyle='#fff';for(let i=0;i<8;i++){c.beginPath();c.arc(-165+i*47,-150,22,0,Math.PI);c.fill();}
  for(let i=0;i<6;i++)circ(c,-110+i*44,-262,12,'#e85d4a',4);
  for(let i=0;i<13;i++){const cx=-118+i*19.6,ch=60;rr(c,cx-5,-262-ch,10,ch,3);fs(c,['#8ac6f2','#ffd23f','#7cc576'][i%3],3);
    if(lit){const f=1+.2*Math.sin(t*20+i*2);c.shadowColor='#ffb347';c.shadowBlur=30;c.beginPath();c.ellipse(cx,-262-ch-14,7,15*f,0,0,7);c.fillStyle='#ffd27a';c.fill();c.shadowBlur=0;}}
  c.restore();}
function kitchen(c,t,dark=0){c.fillStyle='#f3d9b1';c.fillRect(-1000,-1000,3200,3200);
  c.fillStyle='#fff3e0';for(let y=760;y<1180;y+=60)for(let x=-1000;x<2200;x+=60){c.fillRect(x+2,y+2,56,56);}
  rr(c,-200,250,600,380,12);fs(c,'#c9a27a',7);rr(c,-180,270,270,340,8);fs(c,'#e0bc90',5);rr(c,110,270,270,340,8);fs(c,'#e0bc90',5);
  rr(c,620,240,360,420,14);fs(c,'#bfe6f7',9);c.lineWidth=8;c.beginPath();c.moveTo(800,240);c.lineTo(800,660);c.stroke();
  rr(c,600,220,400,30,10);fs(c,'#e85d4a',6);for(let i=0;i<8;i++){c.beginPath();c.arc(625+i*50,250,25,0,Math.PI);fs(c,i%2?'#fff':'#e85d4a',4);}
  rr(c,-200,1180,1500,500,0);fs(c,'#b77d52',7);for(let i=0;i<5;i++){rr(c,-170+i*300,1220,260,380,10);fs(c,'#c98d60',5);circ(c,-60+i*300,1400,10,'#f2c14b',3);}
  c.fillStyle='#8a5a3c';c.fillRect(-1000,1680,3200,800);
  for(let i=0;i<3;i++){c.lineWidth=5;c.strokeStyle=OL;c.beginPath();c.moveTo(80+i*120,640);c.lineTo(80+i*120,700);c.stroke();circ(c,80+i*120,720,22,['#e85d4a','#2fa37a','#3b8fd9'][i],5);}
  if(dark>0){c.fillStyle=`rgba(10,8,25,${.78*dark})`;c.fillRect(-1000,-1000,3200,3200);}}
function table(c,x,y,w,col='#a0643c'){rr(c,x-w/2,y,w,40,10);fs(c,col,7);rr(c,x-w/2+30,y+40,26,260,4);fs(c,'#7a4a2a',5);rr(c,x+w/2-56,y+40,26,260,4);fs(c,'#7a4a2a',5);}
function chalk(c,lines){rr(c,140,260,800,480,10);fs(c,'#2f5a46',14,'#8b5a3c');lines.forEach((l,i)=>txt(c,l,540,350+i*90,60,'#f2f2e6',OL,0,'Caveat',700));}
function classroom(c,t,lines=['TIPO SANGUÍNEO','O · A · B · AB']){c.fillStyle='#cfe8d8';c.fillRect(-1000,-1000,3200,3200);
  c.fillStyle='#b8d8c4';c.fillRect(-1000,1100,3200,1000);c.fillStyle='#d9b98e';c.fillRect(-1000,1620,3200,800);
  chalk(c,lines);rr(c,-260,260,300,380,10);fs(c,'#bfe6f7',9);rr(c,1040,260,300,380,10);fs(c,'#bfe6f7',9);
  circ(c,960,180,50,'#fff',7);c.lineWidth=5;c.beginPath();c.moveTo(960,180);c.lineTo(960,150);c.moveTo(960,180);c.lineTo(985,190);c.stroke();
  for(let i=0;i<5;i++){rr(c,60+i*190,800,150,190,6);fs(c,['#ffd23f','#7cc576','#f4a6a0','#8ac6f2','#b48af2'][i],5);txt(c,['A','B','O','AB','?'][i],135+i*190,895,70,'#fff',OL,8);}}
function desk(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);rr(c,-150,-230,300,40,8);fs(c,'#c98d60',6);rr(c,-130,-190,26,190,4);fs(c,'#6b7280',5);rr(c,104,-190,26,190,4);fs(c,'#6b7280',5);c.restore();}
function bracelet(c,x,y,s,l1,l2,glow=0){c.save();c.translate(x,y);c.scale(s,s);
  if(glow){c.shadowColor='#bfe6ff';c.shadowBlur=60*glow;}
  rr(c,-420,-80,840,160,60);fs(c,'#f4f7fb',8);c.shadowBlur=0;rr(c,-300,-58,600,116,12);fs(c,'#ffffff',5);
  txt(c,l1,0,-18,40,'#2a2135',OL,0);txt(c,l2,0,32,30,'#5a6a7a',OL,0);circ(c,-370,0,22,'#c9d4e2',5);circ(c,370,0,22,'#c9d4e2',5);c.restore();}
function phone(c,x,y,s,content){c.save();c.translate(x,y);c.scale(s,s);rr(c,-260,-480,520,960,60);fs(c,'#1d1d27',10);
  c.save();rr(c,-235,-440,470,880,30);c.clip();content(c);c.restore();rr(c,-60,-462,120,16,8);fs(c,'#333',0);c.restore();}
function hand(c,x,y,s=1,skin='#e8b48c'){c.save();c.translate(x,y);c.scale(s,s);rr(c,-70,-40,140,200,60);fs(c,skin,7);for(let i=0;i<3;i++){rr(c,-60+i*40,-90,36,80,18);fs(c,skin,6);}c.restore();}
function mansion(c,t,open=0,night=0){const g=c.createLinearGradient(0,-300,0,1300);g.addColorStop(0,night?'#0a0f24':'#7cc8ef');g.addColorStop(1,night?'#2a2246':'#e6f6fc');c.fillStyle=g;c.fillRect(-1500,-1500,4500,3500);
  if(!night)for(let i=0;i<4;i++)cloud(c,-200+i*420+(t*12)%420,120+rnd(i+300)*160,.9);
  rr(c,-120,330,1320,820,0);fs(c,'#fbf6ec',8);c.beginPath();c.moveTo(-160,330);c.lineTo(540,90);c.lineTo(1240,330);c.closePath();fs(c,'#d9d2c4',8);
  circ(c,540,230,56,'#f2c14b',6);
  for(let k=0;k<6;k++){rr(c,-40+k*230,360,50,780,6);fs(c,'#fff',6);}
  for(let r=0;r<2;r++)for(let k=0;k<5;k++){rr(c,30+k*230,420+r*330,130,210,[60,60,6,6]);fs(c,night?'#ffe27a':'#bfe6f7',6);}
  rr(c,450,880,180,270,[90,90,0,0]);fs(c,'#7b4f3a',7);
  c.fillStyle=night?'#1a2a1a':'#7cc576';c.fillRect(-1500,1150,4500,1200);rr(c,380,1150,320,900,0);fs(c,'#e7dac8',6);
  for(const x of[-140,900])bush(c,x,1300,320,night?'#2f4a30':'#5fb85a');
  tree(c,-200,1300,1.2);tree(c,1280,1300,1.2);
  // gate
  c.lineWidth=9;c.strokeStyle='#d9a63a';for(let x=-400;x<1500;x+=40){if(x>330&&x<750)continue;c.beginPath();c.moveTo(x,1700);c.lineTo(x,1400);c.stroke();circ(c,x,1394,9,'#f2c14b',4);}
  c.beginPath();c.moveTo(-400,1440);c.lineTo(330,1440);c.moveTo(750,1440);c.lineTo(1500,1440);c.stroke();
  for(const s of[-1,1]){const hx=s<0?340:740,w=200*(1-open*.8);for(let k=0;k<6;k++){const x=hx-s*(k*w/5);c.beginPath();c.moveTo(x,1700);c.lineTo(x,1360-Math.sin(k/5*Math.PI)*50);c.stroke();}}
  rr(c,300,1320,46,400,6);fs(c,'#c9922a',6);rr(c,734,1320,46,400,6);fs(c,'#c9922a',6);circ(c,323,1310,26,'#f2c14b',6);circ(c,757,1310,26,'#f2c14b',6);
  rr(c,400,1250,280,60,10);fs(c,'#2a2135',6);txt(c,'VASCONCELOS',540,1281,34,'#f2c14b',OL,0);
  c.fillStyle='#d8cbb6';c.fillRect(-1500,1700,4500,800);c.lineWidth=7;c.strokeStyle=OL;c.beginPath();c.moveTo(-1500,1700);c.lineTo(3000,1700);c.stroke();
  if(night){c.fillStyle='rgba(8,12,38,.35)';c.fillRect(-1500,-1500,4500,4000);}}
function framePhoto(c,x,y,w,h,rot,draw,crack=0){c.save();c.translate(x,y);c.rotate(rot);rr(c,-w/2-24,-h/2-24,w+48,h+48,8);fs(c,'#8b5a3c',8);
  c.save();rr(c,-w/2,-h/2,w,h,4);c.clip();draw(c);c.restore();rr(c,-w/2,-h/2,w,h,4);c.lineWidth=6;c.strokeStyle=OL;c.stroke();
  if(crack>0){c.lineWidth=6;c.strokeStyle='#fff';c.beginPath();const pts=[[-w*.05,-h/2],[w*.06,-h*.25],[-w*.04,-h*.05],[w*.08,h*.15],[-w*.02,h*.32],[w*.05,h/2]];
    const n=Math.max(1,Math.floor(crack*pts.length));c.moveTo(...pts[0]);for(let i=1;i<n;i++)c.lineTo(...pts[i]);c.stroke();}
  c.restore();}
function endCard(c,lt,label){c.fillStyle='#0b0a12';c.fillRect(-1000,-1000,3000,4000);
  const p=eback(prog(lt,0,.35));c.save();c.translate(540,820);c.scale(lerp(3,1,p),lerp(3,1,p));c.globalAlpha=clamp(p);txt(c,label,0,0,140,'#fff',OL,22);c.restore();c.globalAlpha=1;
  if(lt>.6){c.globalAlpha=prog(lt,.6,1);txt(c,'EM BREVE',540,980,90,'#ff3b55',OL,14);c.globalAlpha=1;}
  if(lt>1.2){c.globalAlpha=prog(lt,1.2,1.6);txt(c,'Siga pra não perder 👀',540,1180,60,'#ffd23f',OL,10);c.globalAlpha=1;}
  bracelet(c,540,1500,.7+.03*Math.sin(lt*4),'BEBÊ DE ?','12/03 · HOSP. SÃO LUCAS',.6);}
function titleCard(c,lt,part,sub){burst(c,'#2a1430','#3a1a40',lt);
  bracelet(c,540,1300+Math.sin(lt*3)*10,.6,'BEBÊ 1','12/03',.3);c.save();c.translate(540,1480);c.rotate(.08);bracelet(c,0,Math.cos(lt*3)*10,.6,'BEBÊ 2','12/03',.3);c.restore();
  const p=prog(lt,.1,.4);const sc=lerp(3,1,eo(p));c.save();c.translate(540,820);c.scale(sc,sc);c.globalAlpha=p;
  txt(c,part,0,-130,74,'#ffd23f',OL,12);txt(c,'A TROCA',0,20,190,'#fff',OL,24);if(sub)txt(c,sub,0,170,60,'#ff8fb0',OL,10);c.restore();c.globalAlpha=1;}
function nameCard(c,lt,name,col1,col2,who){burst(c,col1,col2,lt,540,1000);person(c,{...who,x:540,y:1700,s:1.35,expr:'happy',armR:lerp(.2,2.6,eback(prog(lt,.1,.5)))+Math.sin(lt*10)*.15});}
function nameTag(c,lt,name){const p=eo(prog(lt,.25,.6));c.save();c.translate(lerp(-500,540,p),470);c.rotate(-.06);c.shadowColor='rgba(0,0,0,.4)';c.shadowBlur=30;rr(c,-260,-110,520,220,16);fs(c,'#fffaf0',8);c.shadowBlur=0;txt(c,name,0,6,170,OL,OL,0,'Caveat',700);c.restore();}
