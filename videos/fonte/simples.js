// ===== cenários simples no estilo do "Noel Substituto" =====
const JS={skin:'#f2c29b',hair:'#5a3a22',hs:'short',shirt:'#6fb3e0',pants:'#4a6fb0',iris:'#4b7a3a'};
const AN={skin:'#f5d0b0',hair:'#b5652e',hs:'pony',tie:'#ffd23f',shirt:'#ff8fb1',pants:'#4a5a8a',iris:'#3a8a5a'};
const LV={skin:'#e8b48c',hair:'#2a1c18',hs:'long',shirt:'#b7a6e8',pants:'#4a4a6a',iris:'#5a3a2a'};
const KS=[{skin:'#f1c6a2',hair:'#c9892e',hs:'short',shirt:'#f2c14b',pants:'#4a5a8a'},{skin:'#c98b5e',hair:'#2a1a14',hs:'bun',tie:'#e86fa0',shirt:'#3aa15a',pants:'#4a4a6a'},
  {skin:'#8d5a3b',hair:'#1f1a1a',hs:'spiky',shirt:'#e8574a',pants:'#3a4a6a'},{skin:'#f6d2b8',hair:'#e07a3a',hs:'long',shirt:'#9bd2c8',pants:'#4a4a6a'}];
function stripesWall(c,col){c.fillStyle=col;c.fillRect(-1600,-1600,4300,4800);c.fillStyle='rgba(255,255,255,.08)';for(let x=-1600;x<2700;x+=80)c.fillRect(x,-1600,36,4800);}
function woodFloor(c,y,col='#b07842'){c.fillStyle=col;c.fillRect(-1600,y,4300,2000);c.fillStyle='rgba(0,0,0,.08)';for(let yy=y+40;yy<y+1400;yy+=70)c.fillRect(-1600,yy,4300,6);c.fillStyle='rgba(0,0,0,.15)';c.fillRect(-1600,y,4300,16);}
function skyWin(c,x,y,w,h,t,o={}){rr(c,x,y,w,h,16);fs(c,o.night?'#20357a':'#9fdcff',12,'#fff');c.save();c.beginPath();c.roundRect(x,y,w,h,16);c.clip();
  if(o.night){for(let i=0;i<16;i++)circ(c,x+rnd(i)*w,y+rnd(i+4)*h*.7,3,'#fff',0);circ(c,x+w*.7,y+h*.3,40,'#fff6d0',0);}else{cloud(c,x+((t*30)%(w+300))-150,y+h*.3,.5);circ(c,x+w*.8,y+h*.25,36,'#fff3a0',0);}
  if(o.rain)for(let i=0;i<30;i++){const yy=((rnd(i)*h+t*900)%h);c.strokeStyle='rgba(220,235,255,.8)';c.lineWidth=4;c.beginPath();c.moveTo(x+rnd(i+2)*w,y+yy);c.lineTo(x+rnd(i+2)*w-8,y+yy+40);c.stroke();}
  c.restore();c.lineWidth=12;c.strokeStyle='#fff';c.beginPath();c.moveTo(x+w/2,y);c.lineTo(x+w/2,y+h);c.moveTo(x,y+h/2);c.lineTo(x+w,y+h/2);c.stroke();}
function homeRoom(c,t,o={}){stripesWall(c,o.night?'#4a3f7a':'#f2b38a');skyWin(c,620,300,380,420,t,{night:o.night});
  c.save();c.translate(170,420);rr(c,-90,-120,180,240,8);fs(c,'#fffaf0',6);circ(c,0,-20,50,o.night?'#ffd23f':'#e85d8a',5);c.restore();woodFloor(c,1500);
  c.beginPath();c.ellipse(540,1760,520,120,0,0,7);fs(c,'#e85d4a',0);c.beginPath();c.ellipse(540,1760,440,90,0,0,7);c.lineWidth=6;c.strokeStyle='#ffd23f';c.stroke();
  if(o.night){glowDot(c,540,1100,800,'#8fb8ff',.12);c.fillStyle='rgba(20,20,60,.25)';c.fillRect(-1600,-1600,4300,4800);}}
function schoolRoom(c,t,o={}){stripesWall(c,'#f6e2b8');skyWin(c,-230,320,330,420,t);skyWin(c,980,320,330,420,t);
  rr(c,170,300,740,380,14);fs(c,'#a86c3a',8);rr(c,190,320,700,340,8);fs(c,'#2f6a4e',0);txt(c,o.board||'2 + 2 = ?',540,490,72,'rgba(255,255,255,.9)','rgba(0,0,0,0)',0,'Caveat',700);
  wallClock(c,540,200,50,t);woodFloor(c,1450,'#c99a6a');}
function outdoor(c,t,o={}){const g=c.createLinearGradient(0,-500,0,1300);g.addColorStop(0,o.dusk?'#5a4a9a':'#7cc8ff');g.addColorStop(1,o.dusk?'#ffb08a':'#dff4ff');c.fillStyle=g;c.fillRect(-1600,-1600,4300,3200);
  circ(c,o.dusk?900:880,o.dusk?900:240,80,o.dusk?'#ffd08a':'#fff3a0',0);glowDot(c,880,o.dusk?900:240,320,'#fff3a0',.5);for(let k=0;k<3;k++)cloud(c,((k*640+t*25)%2400)-600,150+k*110,.8);
  c.fillStyle='#8fd18a';c.beginPath();c.moveTo(-1600,1250);c.quadraticCurveTo(0,1000,700,1180);c.quadraticCurveTo(1300,1020,2700,1250);c.lineTo(2700,3200);c.lineTo(-1600,3200);c.fill();
  c.fillStyle='#74c474';c.fillRect(-1600,1450,4300,1800);if(o.lake){c.fillStyle='#6ab8ee';c.beginPath();c.ellipse(820,1380,420,70,0,0,7);c.fill();}
  for(const [x,s] of (o.trees||[[-80,1.0],[1160,1.0]]))tree(c,x,1470,s,t);
  for(let i=0;i<24;i++)circ(c,-300+rnd(i)*1700,1600+rnd(i+1)*500,9,['#ff8ab0','#ffd23f','#fff'][i%3],3);}
function hallS(c,t){stripesWall(c,'#cfe3e0');for(let k=0;k<7;k++){const x=-300+k*170;if(k===4)continue;rr(c,x,700,150,800,8);fs(c,['#4aa3df','#3a8ac8'][k%2],7);rr(c,x+115,1050,12,50,4);fs(c,'#eee',3);}
  rr(c,370,620,240,880,8);fs(c,'#b07842',8);circ(c,580,1080,12,'#ffd23f',3);rr(c,400,540,180,56,12);fs(c,'#fff',5);txt(c,'SALA 2',490,570,30,'#333','rgba(0,0,0,0)',0);woodFloor(c,1500,'#b9c4c2');}
function busIn(c,t,o={}){stripesWall(c,o.dusk?'#5a5a7a':'#f0e6d0');const g=c.createLinearGradient(0,300,0,900);g.addColorStop(0,o.dusk?'#4a3a7a':'#8fd3ff');g.addColorStop(1,o.dusk?'#ff9a6a':'#e2f6ff');
  rr(c,60,300,960,560,30);fs(c,'#fff',12);c.save();c.beginPath();c.roundRect(60,300,960,560,30);c.clip();c.fillStyle=g;c.fillRect(60,300,960,560);for(let m=0;m<8;m++){const tx=((m*260-t*(o.speed||300))%2080+2080)%2080-200;circ(c,tx,860,140,o.dusk?'#3a5a4a':'#6fc06f',0);}
  if(o.rain)for(let i=0;i<40;i++){const yy=((rnd(i)*560+t*900)%560);c.strokeStyle='rgba(220,235,255,.8)';c.lineWidth=4;c.beginPath();c.moveTo(60+rnd(i+2)*960,300+yy);c.lineTo(52+rnd(i+2)*960,340+yy);c.stroke();}c.restore();
  c.fillStyle=o.dusk?'#3a3a52':'#9a9a9a';c.fillRect(-1600,1600,4300,1600);}
function seatBack(c,x,y,w){rr(c,x-w/2,y,w,420,40);fs(c,'#3a64a8',8);rr(c,x-w/2+20,y+20,w-40,60,24);fs(c,'rgba(255,255,255,.15)',0);}
function seatFront(c,x,y,w){rr(c,x-w/2-10,y,w+20,90,30);fs(c,'#2e548f',8);}
function bigPhone2(c,x,y,s,o){c.save();c.translate(x,y);c.scale(s,s);rr(c,-300,-500,600,1000,70);fs(c,'#1a1a22',10);rr(c,-270,-470,540,940,50);fs(c,o.lock?'#5a4ab0':'#f4f6fa',0);
  if(o.lock){txt(c,o.time||'23:41',0,-300,130,'#fff','rgba(0,0,0,0)',0);if(o.notif>0){const p=eback(clamp(o.notif));c.save();c.translate(0,-80);c.scale(p,p);rr(c,-250,-90,500,180,34);fs(c,'#fff',0);txt(c,o.name,-210,-40,44,'#111','rgba(0,0,0,0)',0,'Fredoka',700,'left');txt(c,o.text,-210,30,36,'#333','rgba(0,0,0,0)',0,'Fredoka',600,'left');c.restore();}}
  else{rr(c,-270,-470,540,130,[50,50,0,0]);fs(c,o.col||'#3aa17e',0);txt(c,o.name,0,-400,48,'#fff','rgba(0,0,0,0)',0);
    let yy=-300;(o.msgs||[]).forEach(m=>{const p=clamp(m.p);if(p<=0)return;c.font='700 40px Fredoka';const w=Math.min(500,c.measureText(m.t).width+60);const mx=m.me?240-w:-240;c.save();c.translate(mx+w/2,yy+40);c.scale(eback(p),eback(p));rr(c,-w/2,-40,w,80,34);fs(c,m.me?'#3aa17e':'#fff',m.me?0:4,'#ccd');txt(c,m.t,0,3,40,m.me?'#fff':'#222','rgba(0,0,0,0)',0);c.restore();yy+=110;});
    if(o.typing){rr(c,-240,yy,140,70,34);fs(c,'#fff',4,'#ccd');for(let k=0;k<3;k++)circ(c,-205+k*36,yy+35-Math.abs(Math.sin(o.typing*6+k))*10,9,'#999',0);}
    if(o.foot)txt(c,o.foot,0,420,34,'#999','rgba(0,0,0,0)',0);}
  c.restore();}
function chair(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);rr(c,-110,-380,220,260,20);fs(c,'#e8a05a',7);rr(c,-130,-150,260,50,16);fs(c,'#d08a4a',7);rr(c,-110,-100,20,100,6);fs(c,'#8a5a3a',5);rr(c,90,-100,20,100,6);fs(c,'#8a5a3a',5);c.restore();}
function tableS(c,x,y,w){rr(c,x-w/2,y,w,40,12);fs(c,'#c98a4e',7);rr(c,x-w/2+30,y+40,24,200,6);fs(c,'#8a5a3a',5);rr(c,x+w/2-54,y+40,24,200,6);fs(c,'#8a5a3a',5);}
