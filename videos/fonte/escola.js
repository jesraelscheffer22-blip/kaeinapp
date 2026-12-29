// ===== Série escolar — personagens e cenários (estilo "Noel Substituto", mais detalhado) =====
const JESA={skin:'#a86b42',hair:'#1c1412',hs:'curly',shirt:'#2c3a5e',pants:'#252c45',iris:'#3a2414'};
const ANA={skin:'#f3cba9',hair:'#8a5530',hs:'pony',tie:'#ffd23f',shirt:'#6fcf9f',pants:'#2b3a5c',iris:'#5a3a1a'};
const LIVIA={skin:'#c98d62',hair:'#241816',hs:'long',shirt:'#efe4c8',pants:'#3a3f58',iris:'#3a2414'};
const KIDS2=[{skin:'#f1c6a2',hair:'#5a3a22',hs:'short',shirt:'#e8574a'},{skin:'#7b4a2e',hair:'#120d0c',hs:'bun',tie:'#ff7aa8',shirt:'#f2c14b'},{skin:'#e0a77e',hair:'#2a1d18',hs:'spiky',shirt:'#4aa3df'},
  {skin:'#f6d2b8',hair:'#d6a24a',hs:'long',shirt:'#c86ad6'},{skin:'#9a6040',hair:'#1a1210',hs:'curly',shirt:'#3aa17e'},{skin:'#e9b48f',hair:'#6a3d24',hs:'pony',tie:'#4aa3df',shirt:'#ff9f43'}];
const kid=(i,o)=>Object.assign({pants:'#33405e'},KIDS2[i%KIDS2.length],o);

function sunburst(c,cx,cy,c1,c2,t,n=18){c.fillStyle=c1;c.fillRect(-1600,-1600,4300,4800);c.save();c.translate(cx,cy);c.rotate(t*.15);c.fillStyle=c2;
  for(let i=0;i<n;i++){c.beginPath();c.moveTo(0,0);c.arc(0,0,3000,i*Math.PI*2/n,(i+.5)*Math.PI*2/n);c.closePath();c.fill();}c.restore();
  const g=c.createRadialGradient(cx,cy,100,cx,cy,1300);g.addColorStop(0,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(-1600,-1600,4300,4800);}
function cloud(c,x,y,s,col='#fff'){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=col;for(const [a,b,r] of [[-60,0,50],[0,-30,64],[60,-6,52],[110,10,40],[-110,12,36]]){c.beginPath();c.arc(a,b,r,0,7);c.fill();}c.fillRect(-140,10,290,42);c.restore();}
function tree(c,x,y,s,t,col='#4caf6a'){c.save();c.translate(x,y);c.scale(s,s);rr(c,-18,-160,36,170,10);fs(c,'#8a5a3a',6);c.rotate(Math.sin(t*1.2+x)*.03);
  for(const [a,b,r,k] of [[-70,-200,80,0],[70,-210,84,1],[0,-290,100,0],[-40,-330,70,1],[50,-340,66,0]]){circ(c,a,b,r,k?'#3f9d5c':col,6);}
  for(let i=0;i<6;i++){circ(c,(rnd(i+x)-.5)*200,-220-rnd(i+3)*140,8,'rgba(255,255,255,.25)',0);}c.restore();}
function dust(c,x,y,w,h,t,n=30,col='rgba(255,240,200,.6)'){for(let i=0;i<n;i++){const px=x+((rnd(i)*w+t*12*(rnd(i+1)-.5)*4)%w+w)%w,py=y+((rnd(i+2)*h-t*14*(.5+rnd(i+3)))%h+h)%h;c.globalAlpha=.4+.4*Math.sin(t*2+i);circ(c,px,py,2+rnd(i+4)*3,col,0);}c.globalAlpha=1;}
function beam(c,x1,w1,x2,w2,y1,y2,a){const g=c.createLinearGradient(0,y1,0,y2);g.addColorStop(0,`rgba(255,240,200,${a})`);g.addColorStop(1,'rgba(255,240,200,0)');c.fillStyle=g;c.beginPath();c.moveTo(x1,y1);c.lineTo(x1+w1,y1);c.lineTo(x2+w2,y2);c.lineTo(x2,y2);c.closePath();c.fill();}
function wallClock(c,x,y,r,t){circ(c,x,y,r,'#fffaf0',7);c.lineWidth=6;c.strokeStyle=OL;c.lineCap='round';const m=t*.6,h=m/12+2;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(h-1.57)*r*.5,y+Math.sin(h-1.57)*r*.5);c.moveTo(x,y);c.lineTo(x+Math.cos(m-1.57)*r*.75,y+Math.sin(m-1.57)*r*.75);c.stroke();circ(c,x,y,6,OL,0);}
function poster(c,x,y,w,h,col,text,r=0){c.save();c.translate(x,y);c.rotate(r);rr(c,-w/2,-h/2,w,h,6);fs(c,col,5);circ(c,0,-h/2+8,7,'#d6303a',3);if(text)txt(c,text,0,4,Math.min(34,w/text.length*1.6),'#fff',OL,6);c.restore();}
function windowOut(c,x,y,w,h,t,o={}){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,o.night?'#0e1838':o.dusk?'#ff9a6a':'#8fd3ff');g.addColorStop(1,o.night?'#2a3a7a':o.dusk?'#ffd6a0':'#dff4ff');c.fillStyle=g;c.fillRect(x,y,w,h);
  if(o.night){for(let i=0;i<20;i++){circ(c,x+rnd(i)*w,y+rnd(i+5)*h*.6,2,'#fff',0);}circ(c,x+w*.7,y+h*.25,30,'#fff3c8',0);}
  else for(let k=0;k<3;k++)cloud(c,x+((k*w*.6+t*20)%(w*1.6))-w*.3,y+40+k*50,.35,'rgba(255,255,255,.9)');
  for(let k=0;k<4;k++)circ(c,x+k*w/3,y+h+30,110,o.night?'#1d3a3a':'#5cb36c',0);
  if(o.rain)rainFx(c,t,40,'rgba(200,220,255,.6)');c.restore();rr(c,x,y,w,h,6);c.lineWidth=12;c.strokeStyle='#f4efe6';c.stroke();c.beginPath();c.moveTo(x+w/2,y);c.lineTo(x+w/2,y+h);c.moveTo(x,y+h/2);c.lineTo(x+w,y+h/2);c.lineWidth=8;c.stroke();}
function desk(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);rr(c,-150,-20,300,34,8);fs(c,'#c98a4e',6);rr(c,-140,14,280,90,6);fs(c,'#a86c3a',6);rr(c,-130,104,18,120,6);fs(c,'#6a6a7a',5);rr(c,112,104,18,120,6);fs(c,'#6a6a7a',5);c.restore();}
function deskKid(c,o,ds){const s=o.s||1;person(c,Object.assign({sit:'hide'},o));desk(c,o.x,(o.y||0)-150*s+40*s,ds||s*1.05);}
function chalkboard(c,x,y,w,h,text,t,o={}){rr(c,x-10,y-10,w+20,h+20,10);fs(c,'#a86c3a',6);rr(c,x,y,w,h,6);fs(c,'#2f5a46',0);c.fillStyle='rgba(255,255,255,.06)';for(let i=0;i<5;i++)c.fillRect(x+rnd(i)*w*.7,y+rnd(i+2)*h*.7,180,30);
  if(text)txt(c,text,x+w/2,y+h/2,o.size||70,'rgba(255,255,255,.9)','rgba(0,0,0,0)',0,'Caveat',700);rr(c,x+20,y+h,w-40,16,6);fs(c,'#8a5a32',4);rr(c,x+60,y+h-6,40,10,3);fs(c,'#fff',0);}
function classroom(c,t,o={}){const g=c.createLinearGradient(0,-400,0,1500);g.addColorStop(0,'#f3e6c8');g.addColorStop(1,'#e6d2a8');c.fillStyle=g;c.fillRect(-1600,-1600,4300,3200);
  c.fillStyle='rgba(0,0,0,.035)';for(let x=-1600;x<2700;x+=70)c.fillRect(x,-1600,30,3200);
  for(const wx of [-560,1260])windowOut(c,wx,250,380,520,t,o);
  chalkboard(c,170,300,740,360,o.board===undefined?'2 + 2 = ?':o.board,t);wallClock(c,540,190,58,t);
  poster(c,-200,420,150,200,'#e8574a','FEIRA',-.05);poster(c,1080,400,160,210,'#3aa17e','LEIA!',.06);poster(c,1290,420,120,160,'#8a6ad6','ARTE',-.04);
  rr(c,-1600,1460,4300,40,0);fs(c,'#b88a5a',0);const fg=c.createLinearGradient(0,1500,0,2600);fg.addColorStop(0,'#d7b98a');fg.addColorStop(1,'#b99566');c.fillStyle=fg;c.fillRect(-1600,1500,4300,1400);
  c.strokeStyle='rgba(0,0,0,.08)';c.lineWidth=4;for(let k=-20;k<30;k++){c.beginPath();c.moveTo(540+k*80,1500);c.lineTo(540+k*260,2700);c.stroke();}for(let y=1560;y<2700;y+=y*.06){c.beginPath();c.moveTo(-1600,y);c.lineTo(2700,y);c.stroke();}
  if(!o.night){beam(c,-560,380,-200,700,250,2000,.22);beam(c,1260,380,900,700,250,2000,.22);dust(c,-300,300,1700,1500,t,40);}
  if(o.dim){c.fillStyle=`rgba(20,25,45,${o.dim})`;c.fillRect(-1600,-1600,4300,4800);}}
function courtyard(c,t,o={}){const g=c.createLinearGradient(0,-500,0,900);g.addColorStop(0,'#7cc8ff');g.addColorStop(1,'#d8f0ff');c.fillStyle=g;c.fillRect(-1600,-1600,4300,3000);
  for(let k=0;k<4;k++)cloud(c,((k*520+t*25)%2400)-700,60+k*70,.8);
  rr(c,-200,120,1480,900,0);fs(c,'#f1d7a8',8);rr(c,-220,100,1520,60,10);fs(c,'#c9764a',7);rr(c,300,40,480,90,14);fs(c,'#3a5a9a',6);txt(c,'ESCOLA ESTADUAL',540,86,40,'#fff',OL,0);
  for(let r=0;r<2;r++)for(let k=0;k<7;k++){const wx=-120+k*200,wy=220+r*260;rr(c,wx,wy,130,170,8);fs(c,'#8fc8ee',6);c.fillStyle='rgba(255,255,255,.4)';c.fillRect(wx+12,wy+12,30,140);}
  wallClock(c,540,175,40,t);
  for(const [x,s] of [[-140,1.3],[1220,1.25],[120,.9],[960,.95]])tree(c,x,1150,s,t);
  c.lineWidth=5;c.strokeStyle='#5a4a6a';c.beginPath();c.moveTo(-200,560);c.quadraticCurveTo(540,700,1280,560);c.stroke();
  const cols=['#e8574a','#f2c14b','#4aa3df','#3aa17e','#c86ad6'];for(let k=0;k<17;k++){const u=k/16,x=lerp(-200,1280,u),y=560+Math.sin(u*Math.PI)*120+Math.sin(t*2+k)*6;circ(c,x,y,60,cols[k%5],6);c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(x-18,y-20,12,20,-.5,0,7);c.fill();}
  rr(c,330,630,420,90,45);fs(c,'#fff',6);txt(c,'JUNTOS',540,676,58,'#e8574a',OL,0);
  c.fillStyle='#e9e1d0';c.fillRect(-1600,1020,4300,2000);c.strokeStyle='rgba(0,0,0,.07)';c.lineWidth=4;for(let x=-1600;x<2700;x+=120){c.beginPath();c.moveTo(x,1020);c.lineTo(x+(x-540)*.8,2700);c.stroke();}}
function lunchTable(c,y,t,people){people.forEach(p=>person(c,Object.assign({sit:'hide'},p)));rr(c,-200,y,1480,60,14);fs(c,'#c98a4e',7);rr(c,-180,y+60,1440,40,6);fs(c,'#a86c3a',6);
  for(const lx of [-100,1180]){rr(c,lx,y+100,30,300,6);fs(c,'#6a6a7a',5);}
  people.forEach((p,i)=>{rr(c,p.x-50,y-14,100,26,10);fs(c,'#fff',4);circ(c,p.x-20,y-14,12,['#e8574a','#f2c14b','#3aa17e'][i%3],3);circ(c,p.x+14,y-16,10,'#c98a4e',3);});}
function bedroomNight(c,t,o={}){c.fillStyle='#1c2448';c.fillRect(-1600,-1600,4300,4800);c.fillStyle='rgba(255,255,255,.03)';for(let x=-1600;x<2700;x+=90)c.fillRect(x,-1600,40,3200);
  windowOut(c,120,260,360,440,t,{night:true});c.fillStyle='rgba(120,150,255,.12)';c.beginPath();c.moveTo(120,260);c.lineTo(480,260);c.lineTo(900,1900);c.lineTo(-200,1900);c.closePath();c.fill();
  c.save();c.translate(-300,330);rr(c,0,0,200,260,8);fs(c,'#d6303a',6);txt(c,'ROCK',100,200,46,'#fff',OL,0);circ(c,100,90,50,'#ffd23f',5);c.restore();
  c.save();c.translate(760,300);c.beginPath();c.moveTo(0,160);c.lineTo(90,0);c.lineTo(180,160);c.closePath();fs(c,'#2aa198',6);c.restore();
  rr(c,1000,350,330,1200,10);fs(c,'#2a3260',8);circ(c,1040,950,12,'#ffd23f',3);
  c.lineWidth=3;c.strokeStyle='#4a4a6a';c.beginPath();c.moveTo(-400,170);c.quadraticCurveTo(540,260,1500,170);c.stroke();for(let k=0;k<16;k++){const x=-400+k*120,y=170+Math.sin(k/15*Math.PI)*80;glowDot(c,x,y,40,['#ffd27a','#ff9ad6','#9fe8ff'][k%3],.5+.3*Math.sin(t*3+k));circ(c,x,y,8,['#ffd27a','#ff9ad6','#9fe8ff'][k%3],0);}
  c.fillStyle='#141a36';c.fillRect(-1600,1500,4300,1400);
  if(o.glow)glowDot(c,o.gx||540,o.gy||1250,o.gr||700,'#8fb8ff',o.glow);}
function bedFrame(c2,x,y,s,col='#3a5a9a'){const c=c2;c.save();c.translate(x,y);c.scale(s,s);rr(c,-420,-220,60,320,14);fs(c,'#6a4a3a',6);rr(c,-380,-40,800,140,20);fs(c,col,7);rr(c,-360,-110,240,90,40);fs(c,'#e9eef5',6);c.restore();}
function phone(c,x,y,s,o={}){c.save();c.translate(x,y);c.scale(s,s);c.save();c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=60;rr(c,-300,-560,600,1120,70);fs(c,'#121218',10);c.restore();
  c.save();rr(c,-270,-530,540,1060,50);c.clip();
  if(o.lock){const g=c.createLinearGradient(0,-530,0,530);g.addColorStop(0,'#2a2a6a');g.addColorStop(1,'#7a4ab0');c.fillStyle=g;c.fillRect(-300,-560,600,1120);txt(c,o.time||'23:41',0,-350,120,'#fff','rgba(0,0,0,0)',0);txt(c,'quinta-feira',0,-260,34,'rgba(255,255,255,.8)','rgba(0,0,0,0)',0);
    if(o.notif>0){const p=eback(clamp(o.notif));c.save();c.translate(0,-120);c.scale(p,p);rr(c,-240,-70,480,140,30);fs(c,'rgba(255,255,255,.95)',0);circ(c,-180,-10,34,'#3aa17e',0);txt(c,(o.name||'A')[0],-180,-6,34,'#fff',OL,0);
      txt(c,o.name||'Ana',-130,-30,32,'#111','rgba(0,0,0,0)',0,'Fredoka',700,'left');txt(c,o.notifText||'',-130,18,28,'#333','rgba(0,0,0,0)',0,'Fredoka',500,'left');c.restore();}}
  else{c.fillStyle='#f4f6fa';c.fillRect(-300,-560,600,1120);rr(c,-300,-560,600,170,0);fs(c,'#fff',0);c.fillStyle='rgba(0,0,0,.08)';c.fillRect(-300,-392,600,3);
    txt(c,o.clock||'23:52',-200,-505,24,'#111','rgba(0,0,0,0)',0);circ(c,-200,-440,30,o.col||'#3aa17e',0);txt(c,(o.name||'A')[0],-200,-436,30,'#fff','rgba(0,0,0,0)',0);txt(c,o.name||'Ana',-155,-440,36,'#111','rgba(0,0,0,0)',0,'Fredoka',700,'left');
    if(o.status)txt(c,o.status,-155,-410,22,'#3aa17e','rgba(0,0,0,0)',0,'Fredoka',500,'left');
    let yy=-340;(o.msgs||[]).forEach(m=>{const p=clamp(m.p);if(p<=0)return;c.font='600 30px Fredoka';const w=Math.min(400,c.measureText(m.t).width+48);const mx=m.me?250-w:-250;c.save();c.translate(mx+(m.me?w:0),yy+30);c.scale(eback(p),eback(p));c.translate(-(m.me?w:0),-30);
      rr(c,0,0,w,62,26);fs(c,m.me?'#3aa17e':'#fff',m.me?0:3,'#dde');txt(c,m.t,w/2,33,30,m.me?'#fff':'#222','rgba(0,0,0,0)',0,'Fredoka',600);if(m.read&&m.me)txt(c,'✓✓',w-10,80,20,'#4aa3df','rgba(0,0,0,0)',0);c.restore();yy+=92;});
    if(o.typing){rr(c,-250,yy,110,56,26);fs(c,'#fff',3,'#dde');for(let k=0;k<3;k++)circ(c,-222+k*28,yy+28-Math.abs(Math.sin(o.typing*6+k))*8,7,'#999',0);}
    if(o.unread){txt(c,o.unread,0,470,26,'#999','rgba(0,0,0,0)',0);}}
  c.restore();rr(c,-80,-525,160,30,15);fs(c,'#121218',0);c.restore();}
function calendarPage(c,x,y,s,month,col,p){c.save();c.translate(x,y);c.scale(s,s);rr(c,-260,-300,520,600,18);fs(c,'#fffaf0',8);rr(c,-260,-300,520,130,[18,18,0,0]);fs(c,col,8);txt(c,month,0,-232,66,'#fff',OL,8);
  for(let r=0;r<5;r++)for(let k=0;k<7;k++){const n=r*7+k+1;if(n>30)continue;rr(c,-230+k*66,-140+r*84,56,70,8);fs(c,'#fff',3,'#ccc');txt(c,String(n),-202+k*66,-100+r*84,26,'#555','rgba(0,0,0,0)',0);if(p>n/30)txt(c,'✕',-202+k*66,-104+r*84,50,'#e8574a','rgba(0,0,0,0)',0);}c.restore();}
function cityDay(c,t,o={}){const g=c.createLinearGradient(0,-500,0,1300);g.addColorStop(0,o.dusk?'#3a2a6a':'#79c4ff');g.addColorStop(1,o.dusk?'#ff9a7a':'#ffe7c4');c.fillStyle=g;c.fillRect(-1600,-1600,4300,3200);
  if(!o.dusk)for(let k=0;k<3;k++)cloud(c,((k*600+t*30)%2400)-700,140+k*80,.9);
  const B=[[-420,300,'#5a7ab0'],[-180,180,'#8a6ad6'],[60,380,'#4a6a9a'],[300,120,'#e8a05a'],[560,260,'#5a8aa0'],[820,160,'#9a5a7a'],[1060,320,'#4a7ab0'],[1300,200,'#7a8a5a']];
  B.forEach(([x,top,col],i)=>{rr(c,x,top,240,1400,6);fs(c,col,6);for(let r=0;r<12;r++)for(let k=0;k<3;k++){const lit=o.dusk&&rnd(i*50+r*3+k)>.4;rr(c,x+24+k*72,top+40+r*96,48,62,4);fs(c,lit?'#ffd27a':'rgba(210,235,255,.85)',3);}});
  const shops=[['PADARIA','#e8574a'],['FARMÁCIA','#3aa17e'],['MERCADO','#4aa3df'],['LIVRARIA','#c86ad6']];shops.forEach(([n,col],i)=>{const x=-260+i*420;rr(c,x,1020,400,340,8);fs(c,'#f4e6cc',6);rr(c,x+10,1040,380,70,8);fs(c,col,5);txt(c,n,x+200,1078,40,'#fff',OL,6);
    c.fillStyle=col;for(let k=0;k<8;k++){c.beginPath();c.moveTo(x+k*50,1120);c.lineTo(x+k*50+50,1120);c.lineTo(x+k*50+25,1160);c.fill();}rr(c,x+40,1180,140,170,6);fs(c,'#bfe3f7',5);rr(c,x+230,1180,120,180,6);fs(c,'#7a4a3a',5);});
  for(const x of [-60,620,1300]){rr(c,x,880,14,540,6);fs(c,'#4a4a5a',4);circ(c,x+7,880,26,o.dusk?'#ffe08a':'#e9e9f0',5);if(o.dusk)glowDot(c,x+7,880,160,'#ffd27a',.5);}
  for(const x of [-300,380,1100])tree(c,x,1430,.9,t);
  c.fillStyle='#bdb7c4';c.fillRect(-1600,1420,4300,80);c.fillStyle='#4a4a58';c.fillRect(-1600,1500,4300,1400);c.fillStyle='#f2f2f2';for(let x=-1600;x<2700;x+=220)c.fillRect(x-((t*300)%220)*(o.move?1:0),1720,120,18);}
function schoolBus(c,x,y,s,t,o={}){c.save();c.translate(x,y);c.scale(s,s);const b=Math.sin(t*20)*3*(o.move?1:0);c.translate(0,b);
  rr(c,-470,-380,940,330,40);fs(c,'#ffc62e',9);rr(c,-470,-120,940,40,0);fs(c,'#2a2135',0);
  for(let k=0;k<6;k++){rr(c,-430+k*130,-330,110,130,12);fs(c,'#bfe3f7',6);if(o.faces&&k<o.faces.length&&o.faces[k]){c.save();c.beginPath();c.roundRect(-430+k*130,-330,110,130,12);c.clip();person(c,Object.assign({x:-375+k*130,y:-170,s:.28},o.faces[k]));c.restore();}}
  rr(c,380,-330,70,200,10);fs(c,'#bfe3f7',6);rr(c,-300,-90,300,56,10);fs(c,'#fff',5);txt(c,'EXCURSÃO',-150,-60,40,'#2a2135','rgba(0,0,0,0)',0);
  circ(c,460,-90,24,'#fff3a0',5);if(o.move)glowDot(c,480,-90,160,'#fff3a0',.5);
  for(const wx of [-300,300]){c.save();c.translate(wx,-40);c.rotate(o.move?t*8:0);circ(c,0,0,70,'#2a2135',6);circ(c,0,0,30,'#bbb',5);rr(c,-4,-30,8,60,2);fs(c,'#888',0);c.restore();}
  if(o.banner){c.save();c.translate(0,-470);c.rotate(-.02);rr(c,-330,-46,660,92,16);fs(c,'#fff',7);txt(c,o.banner,0,4,48,'#e8574a',OL,0);c.restore();}c.restore();}
function busInterior(c,t,o={}){c.fillStyle=o.dusk?'#3a3a52':'#e8e4dc';c.fillRect(-1600,-1600,4300,4800);
  for(let k=-1;k<4;k++){const wx=k*380-40;c.save();c.beginPath();c.roundRect(wx,180,330,330,30);c.clip();const g=c.createLinearGradient(0,180,0,510);g.addColorStop(0,o.dusk?'#4a3a7a':'#8fd3ff');g.addColorStop(1,o.dusk?'#ff9a6a':'#e2f6ff');c.fillStyle=g;c.fillRect(wx,180,330,330);
    for(let m=0;m<6;m++){const tx=wx+((m*170-t*(o.speed||400))%1020+1020)%1020-200;circ(c,tx,470,90,o.dusk?'#2a4a3a':'#57b36a',0);rr(c,tx-8,470,16,60,4);fs(c,'#6a4a3a',0);}
    if(o.rain)rainFx(c,t,30,'rgba(200,220,255,.7)');c.restore();rr(c,wx,180,330,330,30);c.lineWidth=14;c.strokeStyle=o.dusk?'#5a5a72':'#cfcac0';c.stroke();}
  c.fillStyle=o.dusk?'#2a2a3e':'#d4cec2';c.fillRect(-1600,560,4300,40);c.fillStyle=o.dusk?'#24243a':'#b9b2a5';c.fillRect(-1600,1700,4300,1200);
  if(o.dim){c.fillStyle=`rgba(20,25,50,${o.dim})`;c.fillRect(-1600,-1600,4300,4800);}}
function busSeat(c,x,y,w,col='#3a64a8'){rr(c,x-w/2,y,w,520,40);fs(c,col,8);rr(c,x-w/2+20,y+30,w-40,90,26);fs(c,'rgba(255,255,255,.12)',0);rr(c,x-w/2-10,y-20,w+20,60,26);fs(c,'#2e548f',7);}
function park(c,t,o={}){const g=c.createLinearGradient(0,-500,0,900);g.addColorStop(0,'#78c6ff');g.addColorStop(1,'#e6f7ff');c.fillStyle=g;c.fillRect(-1600,-1600,4300,3000);
  for(let k=0;k<4;k++)cloud(c,((k*560+t*22)%2500)-700,40+k*90,.9);circ(c,1150,120,70,'#fff6b0',0);glowDot(c,1150,120,300,'#fff3a0',.5);
  c.fillStyle='#8fd18a';c.beginPath();c.moveTo(-1600,760);c.quadraticCurveTo(0,560,700,700);c.quadraticCurveTo(1300,560,2700,760);c.lineTo(2700,3000);c.lineTo(-1600,3000);c.fill();
  c.fillStyle='#6fc06f';c.beginPath();c.moveTo(-1600,880);c.quadraticCurveTo(300,760,1000,860);c.quadraticCurveTo(1600,800,2700,900);c.lineTo(2700,3000);c.lineTo(-1600,3000);c.fill();
  for(const [x,s] of [[-300,1.1],[80,.8],[900,.85],[1300,1.15]])tree(c,x,980,s,t);
  c.fillStyle='#5aa8e0';c.beginPath();c.ellipse(760,1050,620,130,0,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=5;for(let k=0;k<7;k++){const x=400+k*110+Math.sin(t*2+k)*20;c.beginPath();c.moveTo(x,1010+k*12);c.lineTo(x+60,1010+k*12);c.stroke();}
  for(let k=0;k<2;k++){const dx=600+k*160+Math.sin(t*.8+k)*60;c.save();c.translate(dx,1040);circ(c,0,0,22,'#fff',4);circ(c,22,-20,13,'#fff',4);c.beginPath();c.moveTo(33,-20);c.lineTo(46,-16);c.lineTo(33,-13);fs(c,'#f2a33a',2);c.restore();}
  c.fillStyle='#e9d3a0';c.beginPath();c.moveTo(380,760);c.lineTo(470,760);c.quadraticCurveTo(300,1400,620,2700);c.lineTo(-300,2700);c.quadraticCurveTo(260,1400,380,760);c.fill();
  for(const bx of [1000,-80]){rr(c,bx,1180,260,26,8);fs(c,'#a86c3a',5);rr(c,bx,1130,260,24,8);fs(c,'#a86c3a',5);rr(c,bx+20,1206,16,70,4);fs(c,'#5a5a6a',3);rr(c,bx+224,1206,16,70,4);fs(c,'#5a5a6a',3);}
  for(let i=0;i<70;i++){const x=-500+rnd(i)*2200,y=1150+rnd(i+1)*1400;if(Math.abs(x-(300-(y-1200)*.2))<300)continue;circ(c,x,y,8+rnd(i+2)*6,['#ff8ab0','#ffd23f','#fff','#c86ad6'][i%4],3);}
  for(let k=0;k<3;k++){const bx=200+k*380+Math.sin(t*1.3+k)*120,by=900+Math.cos(t*1.7+k)*80;const f=Math.abs(Math.sin(t*14+k));c.fillStyle=['#ffb347','#ff6b8a','#9fe8ff'][k];c.beginPath();c.ellipse(bx-10,by,14*f+3,18,0,0,7);c.ellipse(bx+10,by,14*f+3,18,0,0,7);c.fill();}
  if(o.grey){c.fillStyle=`rgba(90,100,120,${o.grey})`;c.fillRect(-1600,-1600,4300,4800);}}
function hallway(c,t,o={}){c.fillStyle='#e7e2d6';c.fillRect(-1600,-1600,4300,4800);c.fillStyle='#d8d1c0';c.fillRect(-1600,-1600,4300,300);
  for(let k=0;k<5;k++){rr(c,-300+k*460,40,240,24,8);fs(c,'#fff',4);glowDot(c,-180+k*460,60,180,'#fff8e0',.4);}
  rr(c,300,220,460,280,10);fs(c,'#b0784a',7);for(const [px,py,col] of [[340,260,'#ffd23f'],[470,250,'#ff8ab0'],[600,270,'#9fe8ff'],[400,380,'#b7f0a0'],[560,380,'#fff']]){rr(c,px,py,110,90,4);fs(c,col,3);}
  wallClock(c,540,130,50,t);poster(c,-60,330,150,200,'#e8574a','FEIRA',-.05);poster(c,1080,330,140,190,'#3aa17e','LEIA!',.05);
  for(let k=0;k<14;k++){const lx=-600+k*150;if(lx>780&&lx<1060)continue;rr(c,lx,600,140,880,6);fs(c,['#3a6ab8','#2f5ea8'][k%2],6);for(let r=0;r<3;r++){c.fillStyle='rgba(0,0,0,.25)';for(let v=0;v<4;v++)c.fillRect(lx+30,640+r*14+v*8,80,3);}rr(c,lx+110,960,12,60,4);fs(c,'#ccc',3);}
  rr(c,800,520,250,960,8);fs(c,'#b0784a',8);rr(c,840,580,170,220,6);fs(c,'#bfe3f7',5);circ(c,1015,1000,12,'#ffd23f',3);rr(c,840,470,170,46,10);fs(c,'#fff',4);txt(c,'SALA 2',925,494,28,'#333','rgba(0,0,0,0)',0);
  const fg=c.createLinearGradient(0,1480,0,2700);fg.addColorStop(0,'#cfc6b2');fg.addColorStop(1,'#a99f8a');c.fillStyle=fg;c.fillRect(-1600,1480,4300,1400);c.fillStyle='rgba(255,255,255,.15)';for(let k=0;k<6;k++)c.fillRect(-200+k*300,1540,120,900);
  if(o.dim){c.fillStyle=`rgba(30,35,55,${o.dim})`;c.fillRect(-1600,-1600,4300,4800);}}
function polaroid(c,x,y,r,s,fn,p=1){if(p<=0)return;const k=eback(clamp(p));c.save();c.translate(x,y);c.rotate(r);c.scale(s*k,s*k);c.save();c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=30;rr(c,-230,-250,460,520,8);fs(c,'#fffdf6',5);c.restore();
  c.save();c.beginPath();c.rect(-200,-220,400,400);c.clip();fn(c);c.restore();rr(c,-200,-220,400,400,2);c.lineWidth=4;c.strokeStyle='rgba(0,0,0,.2)';c.stroke();c.restore();}
function mirrorRoom(c,t){c.fillStyle='#cfe2e6';c.fillRect(-1600,-1600,4300,4800);c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=4;for(let x=-1600;x<2700;x+=110){c.beginPath();c.moveTo(x,-1600);c.lineTo(x,3200);c.stroke();}for(let y=-1600;y<3200;y+=110){c.beginPath();c.moveTo(-1600,y);c.lineTo(2700,y);c.stroke();}
  rr(c,280,160,520,40,10);fs(c,'#fff',4);glowDot(c,540,180,300,'#fff',.5);}
function hearts(c,x,y,t,n=6,col='#ff6b8a',spread=300){for(let i=0;i<n;i++){const p=(t*.5+i/n)%1;c.globalAlpha=Math.sin(p*Math.PI);txt(c,'♥',x+(rnd(i)-.5)*spread,y-p*400,40+rnd(i)*34,col,OL,5);}c.globalAlpha=1;}
function qmarks(c,x,y,t,n=3){for(let i=0;i<n;i++){const p=(t*.6+i/n)%1;c.globalAlpha=Math.sin(p*Math.PI);txt(c,'?',x+(i-1)*130+Math.sin(t*2+i)*14,y-p*160,80+i*10,'#ffd23f',OL,10);}c.globalAlpha=1;}
function sweatDrop(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.moveTo(0,-30);c.quadraticCurveTo(22,6,0,20);c.quadraticCurveTo(-22,6,0,-30);fs(c,'#9fd8ff',5);c.restore();}
function tearStream(c,o,t,k=1){const s=o.s||1,y=(o.y||0)-400*s;for(const sd of[-1,1]){for(let j=0;j<2;j++){const p=(t*1.1+j*.5+(sd>0?.25:0))%1;c.globalAlpha=(1-p)*k;const tx=o.x+sd*40*s+(o.look||0)*14*s,ty=y+28*s+p*120*s;c.beginPath();c.moveTo(tx,ty-14*s);c.quadraticCurveTo(tx+10*s,ty+4*s,tx,ty+10*s);c.quadraticCurveTo(tx-10*s,ty+4*s,tx,ty-14*s);fs(c,'#9fd8ff',3);}}c.globalAlpha=1;}
function noteCard(c,x,y,s,r,lines,p){if(p<=0)return;const k=eback(clamp(p));c.save();c.translate(x,y);c.rotate(r);c.scale(s*k,s*k);rr(c,-260,-180,520,360,8);fs(c,'#fff8d6',7);c.strokeStyle='rgba(120,160,220,.4)';c.lineWidth=3;for(let yy=-110;yy<170;yy+=56){c.beginPath();c.moveTo(-230,yy);c.lineTo(230,yy);c.stroke();}
  lines.forEach((l,i)=>txt(c,l,0,-120+i*62,48,'#3a3a8a','rgba(0,0,0,0)',0,'Caveat',700));c.restore();}
function tag(c,x,y,t,col,p){if(p<=0)return;const k=eback(clamp(p));c.save();c.translate(x,y);c.scale(k,k);c.rotate(-.04);c.font='700 44px Fredoka';const w=c.measureText(t).width+60;rr(c,-w/2,-38,w,76,38);fs(c,'#fffaf0',6);c.beginPath();c.arc(-w/2+20,0,7,0,7);fs(c,col,0);txt(c,t,8,3,44,col,OL,0);c.restore();}
