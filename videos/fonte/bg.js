// Detailed backgrounds (city, hill, alley, school, rooms)
const SIGNS=['PADARIA','CAFÉ','FARMÁCIA','MERCADO','LIVROS','SORVETES','FLORES','BARBEARIA','PIZZA','BRINQUEDOS'];
const AWN=[['#e85d4a','#fff4e6'],['#3b8fd9','#fff4e6'],['#2fa37a','#fff4e6'],['#f2b43c','#fff4e6'],['#8a6bd1','#fff4e6']];
const md=(a,m)=>((a%m)+m)%m;

function cloud(c,x,y,s,a=.9,col='#fff'){c.save();c.globalAlpha=a;c.fillStyle=col;c.beginPath();
  c.ellipse(x,y,110*s,42*s,0,0,7);c.ellipse(x+70*s,y-25*s,70*s,50*s,0,0,7);c.ellipse(x-60*s,y-15*s,60*s,40*s,0,0,7);c.fill();c.restore();}
function skyline(c,base,col,win,seed,x0,x1,hmin,hmax){
  for(let x=x0,i=0;x<x1;i++){const w=140+rnd(seed+i)*180,h=hmin+rnd(seed+i*3)*(hmax-hmin);
    c.fillStyle=col;c.fillRect(x,base-h,w,h);
    if(rnd(seed+i*5)>.6)c.fillRect(x+w/2-4,base-h-80,8,80);
    if(rnd(seed+i*7)>.7){c.beginPath();c.moveTo(x,base-h);c.lineTo(x+w/2,base-h-60);c.lineTo(x+w,base-h);c.fill();}
    if(win){c.fillStyle=win;for(let yy=base-h+30;yy<base-40;yy+=50)for(let xx=x+18;xx<x+w-24;xx+=34){if(rnd(xx*.13+yy*.7+seed)>.45)c.fillRect(xx,yy,16,24);}}
    x+=w+6;}}
function tree(c,x,y,s=1,col='#5fb85a',dk='#4a9a48'){c.save();c.translate(x,y);c.scale(s,s);
  rr(c,-18,-200,36,200,8);fs(c,'#8b5a3c',6);
  c.beginPath();c.arc(-60,-250,80,0,7);c.arc(60,-260,85,0,7);c.arc(0,-340,95,0,7);c.arc(0,-230,80,0,7);fs(c,col,7);
  c.fillStyle=dk;c.beginPath();c.arc(40,-220,40,0,7);c.arc(-50,-300,30,0,7);c.fill();
  c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.arc(-30,-370,30,0,7);c.fill();c.restore();}
function lamp(c,x,y,s=1,on=false){c.save();c.translate(x,y);c.scale(s,s);
  rr(c,-10,-640,20,640,6);fs(c,'#3f4a5c',6);rr(c,-30,-20,60,24,6);fs(c,'#3f4a5c',6);
  c.lineWidth=12;c.strokeStyle='#3f4a5c';c.beginPath();c.moveTo(0,-630);c.quadraticCurveTo(0,-690,70,-680);c.stroke();
  c.beginPath();c.moveTo(40,-690);c.lineTo(110,-690);c.lineTo(95,-650);c.lineTo(55,-650);c.closePath();fs(c,'#3f4a5c',6);
  circ(c,75,-645,14,on?'#ffe7a3':'#e6eef5',5);c.restore();}
function bush(c,x,y,w,col='#5fb85a'){c.beginPath();for(let k=0;k<w/60;k++)c.arc(x+30+k*60,y-30-(k%2)*12,46,0,7);fs(c,col,6);}
function bird(c,x,y,s=1){c.lineWidth=5*s;c.strokeStyle=OL;c.beginPath();c.moveTo(x-18*s,y);c.quadraticCurveTo(x-9*s,y-12*s,x,y);c.quadraticCurveTo(x+9*s,y-12*s,x+18*s,y);c.stroke();}
function sitBird(c,x,y){c.beginPath();c.ellipse(x,y-14,16,13,0,0,7);fs(c,'#4a4a5a',4);circ(c,x+10,y-24,8,'#4a4a5a',4);c.fillStyle='#f2b43c';c.beginPath();c.moveTo(x+17,y-25);c.lineTo(x+27,y-22);c.lineTo(x+17,y-19);c.fill();}

function building(c,i,x0,w,base){
  const fl=2+Math.floor(rnd(i*3+1)*2.99),gh=300,fh=180,h=gh+fl*fh+30,col=HOUSE[md(i,7)];
  rr(c,x0,base-h,w,h+10,0);fs(c,col,0);
  // brick hints
  c.fillStyle='rgba(0,0,0,.05)';for(let q=0;q<10;q++){const bx=x0+rnd(i*31+q)*(w-60),by=base-h+rnd(i*37+q)*(h-80);c.fillRect(bx,by,46,18);c.fillRect(bx+24,by+20,46,18);}
  c.fillStyle='rgba(0,0,0,.09)';c.fillRect(x0+w-28,base-h,28,h);
  c.fillStyle='rgba(0,0,0,.10)';for(let f=0;f<=fl;f++)c.fillRect(x0,base-gh-f*fh-6,w,10);
  const rt=Math.floor(rnd(i*7+2)*3);
  if(rt===0){rr(c,x0+w*.68,base-h-150,44,110,4);fs(c,'#a94b3c',6);
    c.beginPath();c.moveTo(x0-18,base-h);c.lineTo(x0+w/2,base-h-130);c.lineTo(x0+w+18,base-h);c.closePath();fs(c,'#d9574a');
    c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=4;for(let k=1;k<4;k++){c.beginPath();c.moveTo(x0-18+k*(w/2)/4,base-h-k*32);c.lineTo(x0+w+18-k*(w/2)/4,base-h-k*32);c.stroke();}
  }else if(rt===1){rr(c,x0-10,base-h-24,w+20,30,6);fs(c,'#7a6a8a');
    c.lineWidth=6;c.strokeStyle=OL;c.beginPath();c.moveTo(x0+55,base-h-24);c.lineTo(x0+55,base-h-60);c.moveTo(x0+115,base-h-24);c.lineTo(x0+115,base-h-60);c.stroke();
    rr(c,x0+40,base-h-150,90,92,12);fs(c,'#8fa3b8');
    c.lineWidth=5;c.beginPath();c.moveTo(x0+w-60,base-h-24);c.lineTo(x0+w-60,base-h-170);c.moveTo(x0+w-95,base-h-140);c.lineTo(x0+w-25,base-h-140);c.moveTo(x0+w-85,base-h-108);c.lineTo(x0+w-35,base-h-108);c.stroke();
  }else{c.beginPath();c.moveTo(x0-12,base-h);c.lineTo(x0+30,base-h-110);c.lineTo(x0+w-30,base-h-110);c.lineTo(x0+w+12,base-h);c.closePath();fs(c,'#4f6d8f');
    rr(c,x0+w/2-40,base-h-92,80,74,[40,40,0,0]);fs(c,'#cfeefc',5);}
  for(let f=0;f<fl;f++){const wy=base-gh-(f+1)*fh+35;
    for(let k=0;k<2;k++){const wx=x0+w*(k?0.57:0.15),ww=w*.28,wh=110;
      rr(c,wx-9,wy-9,ww+18,wh+18,8);fs(c,'rgba(255,255,255,.6)',0);
      rr(c,wx,wy,ww,wh,10);fs(c,'#bfe6f7',6);
      if(rnd(i*11+f*3+k)>.4){c.fillStyle=['#f28a8a','#8ac6f2','#f2d48a','#b48af2'][md(i+f+k,4)];c.beginPath();c.moveTo(wx+4,wy+4);c.lineTo(wx+ww*.4,wy+4);c.quadraticCurveTo(wx+ww*.2,wy+wh*.5,wx+4,wy+wh-4);c.fill();}
      c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.moveTo(wx+ww*.55,wy+wh-8);c.lineTo(wx+ww*.85,wy+8);c.lineTo(wx+ww*.95,wy+8);c.lineTo(wx+ww*.65,wy+wh-8);c.fill();
      c.lineWidth=5;c.strokeStyle=OL;c.beginPath();c.moveTo(wx+ww/2,wy);c.lineTo(wx+ww/2,wy+wh);c.stroke();
      if(f>0&&rnd(i*13+f*5+k)>.5){rr(c,wx-6,wy+wh,ww+12,22,6);fs(c,'#a0643c',5);for(let q=0;q<4;q++)circ(c,wx+10+q*ww/4,wy+wh-4,11,['#ff6b8a','#ffd23f','#ff9a52','#e86bd1'][q],4);}
    }
    if(f>0&&rnd(i*17+f)>.65){const by=wy+128;c.lineWidth=4;c.strokeStyle=OL;for(let q=0;q<=12;q++){c.beginPath();c.moveTo(x0+24+q*(w-48)/12,by);c.lineTo(x0+24+q*(w-48)/12,by-46);c.stroke();}
      rr(c,x0+16,by-52,w-32,10,4);fs(c,'#6b5a7a',4);rr(c,x0+16,by,w-32,14,4);fs(c,'#6b5a7a',5);}
    if(rnd(i*19+f)>.7){rr(c,x0+w-88,wy+58,62,44,5);fs(c,'#e6e9ee',5);c.lineWidth=3;for(let q=0;q<3;q++){c.beginPath();c.moveTo(x0+w-80,wy+68+q*11);c.lineTo(x0+w-34,wy+68+q*11);c.stroke();}}
  }
  // shop
  const [a1,a2]=AWN[md(i,5)];
  rr(c,x0+22,base-gh+95,w-150,gh-95,6);fs(c,'#cfeefc',6);
  for(let q=0;q<4;q++){rr(c,x0+40+q*48,base-70,36,50,6);fs(c,['#f2b43c','#e85d4a','#7cc576','#8ac6f2'][md(q+i,4)],4);}
  rr(c,x0+34,base-120,w-174,10,3);fs(c,'#a0643c',3);
  for(let q=0;q<3;q++)circ(c,x0+60+q*60,base-138,16,['#ffd23f','#ff9a52','#e86bd1'][md(q+i,3)],4);
  c.fillStyle='rgba(255,255,255,.45)';c.beginPath();c.moveTo(x0+w-200,base-10);c.lineTo(x0+w-160,base-gh+105);c.lineTo(x0+w-140,base-gh+105);c.lineTo(x0+w-180,base-10);c.fill();
  rr(c,x0+w-112,base-gh+110,86,gh-110,[34,34,0,0]);fs(c,'#7b4f3a');rr(c,x0+w-98,base-gh+130,58,70,[24,24,4,4]);fs(c,'#cfeefc',4);circ(c,x0+w-44,base-80,6,'#ffd23f',3);
  const ay=base-gh+30,ah=66,sw=(w-20)/8;
  for(let q=0;q<8;q++){c.beginPath();c.moveTo(x0+10+q*sw,ay);c.lineTo(x0+10+(q+1)*sw,ay);c.lineTo(x0+10+(q+1)*sw,ay+ah);c.lineTo(x0+10+q*sw,ay+ah);c.closePath();c.fillStyle=q%2?a2:a1;c.fill();}
  c.lineWidth=6;c.strokeStyle=OL;c.strokeRect(x0+10,ay,w-20,ah);
  for(let q=0;q<8;q++){c.beginPath();c.arc(x0+10+(q+.5)*sw,ay+ah,sw/2,0,Math.PI);c.fillStyle=q%2?a2:a1;c.fill();c.lineWidth=5;c.stroke();}
  rr(c,x0+36,ay-66,w-72,54,12);fs(c,'#fffaf0',6);txt(c,SIGNS[md(i,10)],x0+w/2,ay-38,34,OL,OL,0);
  // potted plant by door
  rr(c,x0+w-14,base-60,36,50,6);fs(c,'#c46a3c',5);c.beginPath();c.arc(x0+w+4,base-78,26,0,7);fs(c,'#5fb85a',5);
  c.lineWidth=7;c.strokeStyle=OL;c.strokeRect(x0,base-h,w,h);
}
function street(c,opt={}){
  const T=opt.t||0;
  const g=c.createLinearGradient(0,-400,0,1300);g.addColorStop(0,opt.sky0||'#6ec0ec');g.addColorStop(1,opt.sky1||'#dff4fc');
  c.fillStyle=g;c.fillRect(-1600,-1200,4400,2600);
  const sg=c.createRadialGradient(1150,0,20,1150,0,500);sg.addColorStop(0,'rgba(255,250,210,.9)');sg.addColorStop(1,'rgba(255,250,210,0)');c.fillStyle=sg;c.fillRect(600,-500,1200,1000);
  for(let i=0;i<7;i++)cloud(c,-700+i*480+(T*14)%480,120+rnd(i)*260,.8+rnd(i+2)*.5);
  for(let i=0;i<4;i++)bird(c,200+i*70+T*40,300+Math.sin(T*3+i)*10+i*14,.9);
  skyline(c,1100,'#b7d3e4','#d7e9f3',3,-1400,2600,700,1150);
  skyline(c,1180,'#9fc0d6','#c3dbe9',9,-1400,2600,450,850);
  // billboard
  c.lineWidth=7;rr(c,820,420,16,200,4);fs(c,'#5b6475');rr(c,1060,420,16,200,4);fs(c,'#5b6475');
  rr(c,720,220,460,220,16);fs(c,'#1d2b4f',8);rr(c,740,240,420,180,10);fs(c,'#24386a',0);
  txt(c,'SUAS AÇÕES =',950,290,44,'#fff',OL,0);txt(c,'SEUS PONTOS',950,345,50,'#ffd23f',OL,0);
  c.fillStyle='#3cb371';for(let q=0;q<5;q++){const hh=20+q*14+Math.sin(T*4+q)*6;c.fillRect(800+q*28,410-hh,20,hh);}
  txt(c,'★1000',1090,392,34,'#ffd23f',OL,0);
  for(let i=-4;i<8;i++)building(c,i+20,i*380,380,1340);
  // power lines + poles
  for(let k=-2;k<5;k++){const px=k*760+190;rr(c,px-9,560,18,800,4);fs(c,'#6b5444',5);rr(c,px-60,590,120,14,4);fs(c,'#6b5444',4);}
  c.lineWidth=4;c.strokeStyle='#2f2a36';
  for(const dy of[0,26])for(let k=-2;k<4;k++){const a=k*760+190,b=a+760;c.beginPath();c.moveTo(a-50,598+dy);c.quadraticCurveTo((a+b)/2,690+dy,b-50,598+dy);c.stroke();}
  for(let q=0;q<4;q++)sitBird(c,560+q*44,646+Math.abs(q-1.5)*4);
  // sidewalk
  c.fillStyle='#e7dac8';c.fillRect(-1600,1340,4400,440);
  c.strokeStyle='#d6c6b0';c.lineWidth=4;for(let y=1400;y<1780;y+=70){c.beginPath();c.moveTo(-1600,y);c.lineTo(2800,y);c.stroke();}
  for(let x=-1600;x<2800;x+=120){c.beginPath();c.moveTo(x,1340);c.lineTo(x,1780);c.stroke();}
  c.lineWidth=7;c.strokeStyle=OL;c.beginPath();c.moveTo(-1600,1340);c.lineTo(2800,1340);c.stroke();
  rr(c,-1600,1770,4400,30,0);fs(c,'#c9b9a3',6);
  c.fillStyle='#5d6470';c.fillRect(-1600,1800,4400,900);
  c.fillStyle='#f2f2f2';for(let x=-1600;x<2800;x+=220)c.fillRect(x,1980,120,18);
  // street furniture
  for(let k=-2;k<4;k++){const bx=k*760;
    tree(c,bx-120,1430,1.05);
    lamp(c,bx+280,1440,1.0);
    rr(c,bx+20,1350,26,90,6);fs(c,'#8a5a3c',5);}
  // bench
  rr(c,1000,1360,240,24,8);fs(c,'#b5703c',6);rr(c,1000,1395,240,20,8);fs(c,'#b5703c',6);rr(c,1020,1410,16,40,4);fs(c,'#3f4a5c',4);rr(c,1204,1410,16,40,4);fs(c,'#3f4a5c',4);
  // hydrant
  rr(c,-170,1370,50,70,12);fs(c,'#e85d4a',6);rr(c,-180,1360,70,18,8);fs(c,'#e85d4a',6);
  // bin
  rr(c,690,1350,70,90,10);fs(c,'#2fa37a',6);rr(c,684,1340,82,18,6);fs(c,'#2a8a66',5);
}

function hillPath(){const p=new Path2D();p.moveTo(-1500,1000);p.bezierCurveTo(-600,200,-300,-1450,200,-1450);p.lineTo(1100,-1450);p.bezierCurveTo(1500,-1450,1700,0,2500,1000);p.closePath();return p;}
const HILL=hillPath();const HC=document.createElement('canvas').getContext('2d');
function shack(c,x,y,w,h,col,roof,seed){
  rr(c,x,y-h,w,h,2);fs(c,col,6);
  c.fillStyle='rgba(0,0,0,.12)';for(let q=0;q<3;q++)c.fillRect(x+rnd(seed+q)*w*.7,y-h+rnd(seed*2+q)*h*.7,30,20);
  c.beginPath();c.moveTo(x-14,y-h+4);c.lineTo(x+w+14,y-h-22);c.lineTo(x+w+14,y-h-6);c.lineTo(x-14,y-h+20);c.closePath();fs(c,roof,5);
  c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=3;for(let q=1;q<6;q++){const xx=x-14+q*(w+28)/6;c.beginPath();c.moveTo(xx,y-h+4-q*(26/6)*1);c.lineTo(xx,y-h+18-q*(26/6));c.stroke();}
  const wx=x+w*.2,wy=y-h*.75;rr(c,wx,wy,w*.3,h*.3,3);fs(c,rnd(seed)>.5?'#e9c46a':'#2c2f38',5);
  if(rnd(seed+3)>.6){c.lineWidth=5;c.strokeStyle='#6b5444';c.beginPath();c.moveTo(wx,wy);c.lineTo(wx+w*.3,wy+h*.3);c.moveTo(wx+w*.3,wy);c.lineTo(wx,wy+h*.3);c.stroke();}
  rr(c,x+w*.62,y-h*.6,w*.26,h*.6,2);fs(c,['#8a5a5a','#5a6a8a','#6a7a5a'][md(seed,3)],5);
}
function hillWorld(c,t){
  const g=c.createLinearGradient(0,-2400,0,2000);
  g.addColorStop(0,'#ffcf6b');g.addColorStop(.25,'#ffb68a');g.addColorStop(.5,'#9aa3b8');g.addColorStop(.75,'#4b5060');g.addColorStop(1,'#2c303b');
  c.fillStyle=g;c.fillRect(-1500,-2600,4000,4800);
  c.save();c.translate(820,-2050);c.rotate(t*.2);c.globalAlpha=.25;c.fillStyle='#fff6c8';
  for(let i=0;i<14;i++){c.beginPath();c.moveTo(0,0);c.arc(0,0,1400,i*Math.PI/7,i*Math.PI/7+.12);c.closePath();c.fill();}
  c.restore();c.globalAlpha=1;circ(c,820,-2050,150,'#fff3b0',0);
  for(let i=0;i<6;i++)cloud(c,-500+i*420+(t*10)%420,-2250+rnd(i+40)*500,.9,.75,'#fff3e0');
  for(let i=0;i<5;i++)bird(c,150+i*60+t*30,-1900+Math.sin(t*3+i)*12+i*16,1);
  skyline(c,700,'#c0948a','#ffd9a0',21,-1500,2600,900,1700);
  skyline(c,900,'#a07c7c','#f2c48a',27,-1500,2600,500,1100);
  // hill body
  const hg=c.createLinearGradient(0,-1450,0,1000);hg.addColorStop(0,'#8fd47a');hg.addColorStop(.5,'#6a9a62');hg.addColorStop(1,'#4a5a4f');
  c.fillStyle=hg;c.fill(HILL);c.lineWidth=8;c.strokeStyle=OL;c.stroke(HILL);
  // zigzag road
  const road=[[540,1000],[-150,560],[1150,120],[60,-330],[1000,-820],[640,-1450]];
  c.lineCap='round';c.lineJoin='round';
  for(const [lw,col] of [[64,OL],[52,'#d9c9a8']]){c.lineWidth=lw;c.strokeStyle=col;c.beginPath();road.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y));c.stroke();}
  c.setLineDash([22,22]);c.lineWidth=5;c.strokeStyle='#fff';c.beginPath();road.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y));c.stroke();c.setLineDash([]);
  // terraced houses + trees
  for(let r=0;r<13;r++){const y=-1260+r*178;const lv=(y+1450)/2400;
    for(let k=0;k<10;k++){const x=-480+k*210+(r%2)*105+(rnd(r*31+k)-.5)*50;const sd=r*100+k;
      if(!HC.isPointInPath(HILL,x,y-60)||!HC.isPointInPath(HILL,x+150,y-60))continue;
      if(rnd(sd+7)>.72){tree(c,x+70,y,.45,lv<.5?'#5fb85a':'#5d7a55',lv<.5?'#4a9a48':'#4a6346');continue;}
      const w=130+rnd(sd)*50,h=100+rnd(sd+1)*60;
      if(lv<.35){const col=HOUSE[md(sd,7)];rr(c,x,y-h,w,h,4);fs(c,col,6);
        c.beginPath();c.moveTo(x-10,y-h);c.lineTo(x+w/2,y-h-60);c.lineTo(x+w+10,y-h);c.closePath();fs(c,'#d9574a',6);
        rr(c,x+w*.18,y-h*.75,w*.26,h*.32,4);fs(c,'#ffe9a8',4);rr(c,x+w*.58,y-h*.75,w*.26,h*.32,4);fs(c,'#ffe9a8',4);
        rr(c,x+w*.38,y-h*.4,w*.24,h*.4,[10,10,0,0]);fs(c,'#7b4f3a',4);}
      else if(lv<.7){shack(c,x,y,w,h,['#d8c3a5','#c2b49a','#b8a68c','#c9a98a'][md(sd,4)],'#9a7a6a',sd);}
      else shack(c,x,y,w*.9,h*.9,['#8a8478','#77736b','#6f6a66','#7a7068'][md(sd,4)],'#5b5b66',sd);
    }}
  // top: rich district
  c.fillStyle='#9be08a';c.fillRect(150,-1470,920,30);
  for(let i=0;i<5;i++){const x0=100+i*190,h=380+(i%2)*160;rr(c,x0,-1450-h,170,h,10);fs(c,'#fff2d6');
    c.fillStyle='rgba(0,0,0,.06)';c.fillRect(x0+140,-1450-h,30,h);
    c.beginPath();c.moveTo(x0-15,-1450-h);c.lineTo(x0+85,-1450-h-90);c.lineTo(x0+185,-1450-h);c.closePath();fs(c,'#f2b43c');
    for(let r=0;r<3;r++){rr(c,x0+45,-1450-h+60+r*110,80,70,10);c.shadowColor='#ffd75e';c.shadowBlur=25+10*Math.sin(t*3+i);fs(c,'#ffe27a',5);c.shadowBlur=0;}
    if(i===2){c.lineWidth=6;c.strokeStyle=OL;c.beginPath();c.moveTo(x0+85,-1450-h-90);c.lineTo(x0+85,-1450-h-210);c.stroke();
      c.fillStyle='#e85d4a';c.beginPath();c.moveTo(x0+85,-1450-h-210);for(let q=0;q<=10;q++)c.lineTo(x0+85+q*9,-1450-h-200+Math.sin(t*6+q*.6)*8);c.lineTo(x0+175,-1450-h-160);for(let q=10;q>=0;q--)c.lineTo(x0+85+q*9,-1450-h-160+Math.sin(t*6+q*.6)*8);c.fill();}}
  for(let q=0;q<5;q++)tree(c,40+q*240,-1440,.55,'#6ccf5f','#55b04a');
  bush(c,120,-1440,300,'#6ccf5f');bush(c,700,-1440,360,'#6ccf5f');
  // golden fence + gate
  c.lineWidth=6;c.strokeStyle='#c9922a';for(let x=60;x<1120;x+=30){c.beginPath();c.moveTo(x,-1440);c.lineTo(x,-1520);c.stroke();circ(c,x,-1524,6,'#f2c14b',3);}
  c.beginPath();c.moveTo(60,-1500);c.lineTo(1120,-1500);c.stroke();
  rr(c,425,-1640,240,70,14);fs(c,'#f2c14b',7);txt(c,'BAIRRO 1000+',545,-1604,36,OL,OL,0);
  for(let i=0;i<10;i++){const p=(t*.25+rnd(i))%1;c.globalAlpha=Math.sin(p*Math.PI)*.9;circ(c,100+rnd(i+3)*900,-1500-p*600,5,'#fff6c0',0);}c.globalAlpha=1;
  // ---- bottom: low zone ----
  c.fillStyle='#3d414d';c.fillRect(-1500,1000,4000,1300);
  for(let i=0;i<9;i++)shack(c,-400+i*230,1330,210,300,['#5b5f6b','#525663','#4a4e5a','#5a5550'][i%4],'#3a3d46',i+300);
  for(let i=0;i<8;i++)shack(c,-300+i*240,1700,230,340,['#61666f','#575b66','#50545e','#5e5852'][i%4],'#3c3f48',i+400);
  // laundry
  c.lineWidth=3;c.strokeStyle='#1c1e25';c.beginPath();c.moveTo(-100,1420);c.quadraticCurveTo(300,1470,700,1415);c.stroke();
  for(let q=0;q<6;q++){const x=40+q*100,y=1432+Math.sin(q/5*Math.PI)*28;rr(c,x,y,60,70+(q%2)*20,6);fs(c,['#8a5a6a','#5a7a8a','#8a8a5a','#6a5a8a'][q%4],4);}
  // cables
  c.lineWidth=4;c.strokeStyle='#15161c';for(let i=0;i<5;i++){c.beginPath();c.moveTo(-300,1050+i*30);c.quadraticCurveTo(540,1160+i*36,1400,1040+i*28);c.stroke();}
  // sign + gated stairs
  rr(c,840,1150,240,80,6);fs(c,'#8a6a3a',6);txt(c,'ZONA BAIXA',960,1192,40,'#2a2135',OL,0);
  c.lineWidth=6;c.strokeStyle='#22252e';for(let x=-80;x<160;x+=22){c.beginPath();c.moveTo(x,1340);c.lineTo(x,1700);c.stroke();}
  rr(c,-60,1430,200,64,8);fs(c,'#c0392b',6);txt(c,'MÍN. 100',40,1462,36,'#fff',OL,0);
  // ground
  c.fillStyle='#2a2d36';c.fillRect(-1500,1700,4000,700);c.lineWidth=7;c.strokeStyle='#15161c';c.beginPath();c.moveTo(-1500,1700);c.lineTo(2500,1700);c.stroke();
  c.lineWidth=3;c.strokeStyle='#1a1c22';for(let q=0;q<6;q++){const x=rnd(q+500)*1100;c.beginPath();c.moveTo(x,1720);c.lineTo(x+30,1760);c.lineTo(x+10,1800);c.stroke();}
  c.fillStyle='rgba(120,135,170,.35)';c.beginPath();c.ellipse(560,1830,160,20,0,0,7);c.ellipse(980,1880,110,16,0,0,7);c.fill();
  rr(c,980,1600,90,110,8);fs(c,'#3b4a3f',6);rr(c,970,1590,110,20,6);fs(c,'#2f3b32',5);
  rr(c,90,1640,90,70,4);fs(c,'#8a6a4a',5);rr(c,150,1660,70,50,4);fs(c,'#7a5a3a',5);
  // cat
  c.fillStyle='#14151a';c.beginPath();c.ellipse(1040,1572,30,18,0,0,7);c.fill();c.beginPath();c.arc(1066,1556,14,0,7);c.fill();
  c.beginPath();c.moveTo(1058,1546);c.lineTo(1062,1530);c.lineTo(1068,1544);c.moveTo(1070,1544);c.lineTo(1076,1530);c.lineTo(1078,1548);c.fill();
  c.lineWidth=5;c.strokeStyle='#14151a';c.beginPath();c.moveTo(1012,1572);c.quadraticCurveTo(990,1540,1000,1520);c.stroke();
  circ(c,1063,1555,3,'#f2e14b',0);circ(c,1071,1555,3,'#f2e14b',0);
}

function brick(c,x0,y0,w,h,col,line){c.fillStyle=col;c.fillRect(x0,y0,w,h);c.strokeStyle=line;c.lineWidth=4;
  for(let y=y0;y<y0+h;y+=56){c.beginPath();c.moveTo(x0,y);c.lineTo(x0+w,y);c.stroke();for(let x=x0+(((y-y0)/56)%2?0:48);x<x0+w;x+=96){c.beginPath();c.moveTo(x,y);c.lineTo(x,y+56);c.stroke();}}}
function nightAlley(c,t,light=0){
  // sky through gap
  const g=c.createLinearGradient(0,-400,0,1600);g.addColorStop(0,'#0a0f24');g.addColorStop(1,'#1f2a52');c.fillStyle=g;c.fillRect(-1500,-1000,4000,4000);
  for(let i=0;i<40;i++){c.globalAlpha=.4+.6*Math.abs(Math.sin(t*2+i));circ(c,300+rnd(i)*500,-200+rnd(i+9)*700,2+rnd(i+3)*2,'#fff',0);}c.globalAlpha=1;
  const mg=c.createRadialGradient(560,260,40,560,260,260);mg.addColorStop(0,'rgba(230,235,255,.5)');mg.addColorStop(1,'rgba(230,235,255,0)');c.fillStyle=mg;c.fillRect(200,-100,700,700);
  circ(c,560,260,80,'#eef0ff',0);circ(c,535,240,14,'#d5d9ee',0);circ(c,585,285,10,'#d5d9ee',0);
  cloud(c,470,380,.7,.25,'#8a94c0');
  skyline(c,1600,'#141a35','#f2c46a',51,300,800,500,1000);
  // left building
  brick(c,-700,-400,1060,2000,'#2b3150','#20253f');
  for(let f=0;f<6;f++)for(let k=0;k<2;k++){const wx=-60+k*220,wy=-260+f*260;const lit=rnd(f*7+k)>.5;
    rr(c,wx,wy,140,170,6);fs(c,lit?'#ffcf7a':'#151a2e',7,'#0c0f1e');
    if(lit){c.fillStyle='rgba(255,207,122,.15)';c.fillRect(wx-30,wy-30,200,230);c.fillStyle='#d9a24a';c.fillRect(wx+6,wy+6,50,158);}
    rr(c,wx-10,wy+170,160,14,3);fs(c,'#3a4060',4,'#0c0f1e');}
  // fire escape
  c.strokeStyle='#0b0d18';c.lineWidth=6;for(let f=0;f<5;f++){const y=-40+f*260;c.strokeRect(-80,y,400,10);
    for(let q=0;q<=10;q++){c.beginPath();c.moveTo(-80+q*40,y);c.lineTo(-80+q*40,y-60);c.stroke();}c.beginPath();c.moveTo(-80,y-60);c.lineTo(320,y-60);c.stroke();
    c.beginPath();c.moveTo(300,y);c.lineTo(20,y+250);c.stroke();}
  // right building
  brick(c,760,-400,1000,2000,'#2a2f4a','#1e2340');
  rr(c,760,-400,30,2000,0);fs(c,'#1a1e34',0);
  for(let f=0;f<5;f++){const wx=950,wy=-260+f*260,lit=rnd(f*13+40)>.55;rr(c,wx,wy,140,170,6);fs(c,lit?'#9ad0ff':'#151a2e',7,'#0c0f1e');
    if(lit){c.fillStyle='rgba(154,208,255,.15)';c.fillRect(wx-30,wy-30,200,230);}}
  // posters
  c.save();c.translate(1000,1180);c.rotate(.05);rr(c,-80,-110,160,220,4);fs(c,'#d8cfb6',5,'#0c0f1e');txt(c,'PROCURA-SE',0,-80,26,'#2a2135',OL,0);
  c.fillStyle='#1a1a22';c.beginPath();c.moveTo(-40,60);c.quadraticCurveTo(-50,-60,0,-60);c.quadraticCurveTo(50,-60,40,60);c.fill();circ(c,-14,-20,5,'#e5384f',0);circ(c,14,-20,5,'#e5384f',0);
  txt(c,'?',0,85,30,'#c0392b',OL,0);c.restore();
  c.save();c.translate(1150,1300);c.rotate(-.04);rr(c,-70,-80,140,160,4);fs(c,'#b9d3a0',5,'#0c0f1e');txt(c,'NÚMERO',0,-30,24,'#2a2135',OL,0);txt(c,'BAIXO?',0,0,24,'#2a2135',OL,0);txt(c,'✕',0,45,40,'#c0392b',OL,0);c.restore();
  // pipe + AC
  rr(c,1260,-400,26,2000,4);fs(c,'#3a4060',5,'#0c0f1e');
  rr(c,1110,700,110,80,6);fs(c,'#4a5070',5,'#0c0f1e');circ(c,1165,740,26,'#353b58',4);
  const dp=(t*1.3)%1;circ(c,1160,790+dp*800,5,'rgba(160,190,255,.6)',0);
  // back door + light
  rr(c,800,1180,150,260,[10,10,0,0]);fs(c,'#1a1e30',6,'#0c0f1e');circ(c,875,1160,10,'#ffd27a',0);
  // cables between buildings
  c.lineWidth=4;c.strokeStyle='#05070f';for(let q=0;q<3;q++){c.beginPath();c.moveTo(360,200+q*70);c.quadraticCurveTo(560,300+q*80,760,180+q*70);c.stroke();}
  // lamp
  c.lineWidth=7;rr(c,860,500,24,1100,6);fs(c,'#3a3f5a');rr(c,800,480,140,40,14);fs(c,'#3a3f5a');
  const flick=rnd(Math.floor(t*12))>.93?.5:1;
  const lg=c.createRadialGradient(820,520,10,820,1500,900);lg.addColorStop(0,`rgba(255,220,140,${.5*flick})`);lg.addColorStop(1,'rgba(255,220,140,0)');
  c.fillStyle=lg;c.beginPath();c.moveTo(820,520);c.lineTo(300,1650);c.lineTo(1340,1650);c.closePath();c.fill();
  circ(c,820,525,22,'#ffe7a3',0);
  // ground
  c.fillStyle='#11162a';c.fillRect(-1500,1600,4000,900);c.lineWidth=7;c.strokeStyle='#05070f';c.beginPath();c.moveTo(-1500,1600);c.lineTo(2500,1600);c.stroke();
  c.fillStyle='rgba(255,207,122,.18)';for(let k=0;k<2;k++)c.fillRect(-60+k*220,1660,140,40);
  c.globalAlpha=.3;c.fillStyle='#ffe2a0';c.beginPath();c.ellipse(820,1700,240,26,0,0,7);c.fill();
  c.fillStyle='#8aa0d0';c.beginPath();c.ellipse(420,1780,150,18,0,0,7);c.ellipse(1000,1850,120,14,0,0,7);c.fill();c.globalAlpha=1;
  c.beginPath();c.ellipse(260,1760,70,16,0,0,7);fs(c,'#1b2036',5,'#05070f');
  // dumpster + bags + boxes
  rr(c,1060,1430,300,190,10);fs(c,'#20402f',7,'#05070f');rr(c,1050,1410,320,34,8);fs(c,'#1a3527',6,'#05070f');
  c.beginPath();c.arc(1010,1590,40,0,7);c.arc(1050,1600,34,0,7);fs(c,'#15151d',5,'#05070f');
  rr(c,-40,1500,150,110,4);fs(c,'#5a4632',6,'#05070f');rr(c,40,1440,110,80,4);fs(c,'#4d3c2b',6,'#05070f');
  if(light>0){c.fillStyle=`rgba(200,215,255,${light*.5})`;c.fillRect(-1500,-1000,4000,4000);}
}

function schoolBg(c,t){
  const g=c.createLinearGradient(0,-400,0,1340);g.addColorStop(0,'#6ec0ec');g.addColorStop(1,'#dff4fc');c.fillStyle=g;c.fillRect(-1000,-1000,3000,3000);
  for(let i=0;i<4;i++)cloud(c,-300+i*450+(t*14)%450,40+rnd(i+70)*120,.9);
  skyline(c,700,'#b7d3e4','#d7e9f3',61,-1000,2200,500,900);
  // building
  rr(c,-300,260,1680,1100,0);fs(c,'#f2d48a');
  c.fillStyle='rgba(0,0,0,.05)';for(let q=0;q<30;q++)c.fillRect(-280+rnd(q+90)*1600,280+rnd(q+95)*1000,50,20);
  rr(c,-320,230,1720,40,6);fs(c,'#d9574a');
  c.beginPath();c.moveTo(230,240);c.lineTo(540,60);c.lineTo(850,240);c.closePath();fs(c,'#e9c06a');
  circ(c,540,170,58,'#fff',7);c.lineWidth=6;c.beginPath();c.moveTo(540,170);c.lineTo(540,128);c.moveTo(540,170);c.lineTo(570,182);c.stroke();
  for(let r=0;r<3;r++)for(let k=0;k<7;k++){if(k>=2&&k<=4&&r>0)continue;const wx=-240+k*230,wy=340+r*230;
    rr(c,wx-8,wy-8,166,166,16);fs(c,'#fff8e6',0);rr(c,wx,wy,150,150,14);fs(c,'#cfeefc',6);
    if(rnd(r*7+k+300)>.5){rr(c,wx+20,wy+40,50,60,4);fs(c,['#ff9a52','#7cc576','#e86bd1','#ffd23f'][md(r+k,4)],4);circ(c,wx+45,wy+65,10,'#fff',3);}
    c.lineWidth=5;c.beginPath();c.moveTo(wx+75,wy);c.lineTo(wx+75,wy+150);c.moveTo(wx,wy+75);c.lineTo(wx+150,wy+75);c.stroke();
    rr(c,wx-10,wy+150,170,16,4);fs(c,'#e0b860',5);}
  rr(c,290,560,500,800,[240,240,0,0]);fs(c,'#3b3046');
  rr(c,330,600,420,760,[210,210,0,0]);fs(c,'#2c2438',0);
  c.fillStyle='rgba(255,255,255,.07)';for(let q=0;q<5;q++)c.fillRect(380+q*80,900,40,460);
  rr(c,350,430,380,110,24);fs(c,'#e85d4a');txt(c,'ESCOLA',540,488,72,'#fff',OL,0);
  // flag pole
  c.lineWidth=8;c.strokeStyle=OL;c.beginPath();c.moveTo(1150,1340);c.lineTo(1150,0);c.stroke();circ(c,1150,-6,12,'#f2c14b',5);
  c.fillStyle='#3b8fd9';c.beginPath();c.moveTo(1150,20);for(let q=0;q<=12;q++)c.lineTo(1150+q*16,30+Math.sin(t*6+q*.7)*10);c.lineTo(1342,140);for(let q=12;q>=0;q--)c.lineTo(1150+q*16,130+Math.sin(t*6+q*.7)*10);c.closePath();c.fill();c.lineWidth=5;c.stroke();
  txt(c,'★',1240,80+Math.sin(t*6+5)*10,50,'#ffd23f',OL,0);
  // trees & bushes
  tree(c,-120,1360,1.3);tree(c,1260,1360,1.2,'#6ccf5f','#55b04a');
  bush(c,-200,1360,460);bush(c,960,1360,360);
  // ground
  c.fillStyle='#e7dac8';c.fillRect(-1000,1340,3000,1000);c.lineWidth=7;c.strokeStyle=OL;c.beginPath();c.moveTo(-1000,1340);c.lineTo(2000,1340);c.stroke();
  c.strokeStyle='#d6c6b0';c.lineWidth=4;for(let y=1400;y<2000;y+=70){c.beginPath();c.moveTo(-1000,y);c.lineTo(2000,y);c.stroke();}
  for(let x=-1000;x<2000;x+=120){c.beginPath();c.moveTo(x,1340);c.lineTo(x,2000);c.stroke();}
  rr(c,270,1340,540,30,4);fs(c,'#cdbca6',6);
  // fence sides
  c.lineWidth=6;c.strokeStyle='#4f5a6e';for(const [a,b] of [[-300,250],[930,1400]]){for(let x=a;x<b;x+=36){c.beginPath();c.moveTo(x,1420);c.lineTo(x,1300);c.stroke();}c.beginPath();c.moveTo(a,1320);c.lineTo(b,1320);c.moveTo(a,1400);c.lineTo(b,1400);c.stroke();}
}

function livingDecor(c,t){
  c.fillStyle='rgba(0,0,0,.04)';for(let x=-1000;x<2200;x+=80)c.fillRect(x,-1000,36,2180);
  // curtains
  for(const s of[-1,1]){const x=s<0?140:940;c.fillStyle='#c0504d';c.beginPath();c.moveTo(x-s*-0,190);c.lineTo(x+s*110,190);c.quadraticCurveTo(x+s*60,640,x+s*130,1060);c.lineTo(x-s*30,1060);c.closePath();fs(c,'#c0504d',7);
    c.strokeStyle='rgba(0,0,0,.15)';c.lineWidth=6;for(let q=1;q<3;q++){c.beginPath();c.moveTo(x+s*q*35,200);c.quadraticCurveTo(x+s*q*25,640,x+s*q*40,1050);c.stroke();}}
  rr(c,60,170,960,24,12);fs(c,'#8b5a3c',6);
  circ(c,540,95,50,'#fff',7);c.lineWidth=5;c.beginPath();c.moveTo(540,95);c.lineTo(540,62);c.moveTo(540,95);c.lineTo(562,105);c.stroke();
  // sill plants
  rr(c,120,1040,840,26,6);fs(c,'#8b5a3c',6);
  for(let q=0;q<3;q++){const x=260+q*260;rr(c,x-30,990,60,52,8);fs(c,'#c46a3c',5);for(let k=0;k<5;k++){c.beginPath();c.ellipse(x-20+k*10,970-Math.abs(k-2)*-6,9,26,(k-2)*.4,0,7);fs(c,'#5fb85a',4);}}
  // frames left/right walls
  rr(c,-120,420,180,220,6);fs(c,'#fff',8);rr(c,-100,440,140,180,2);fs(c,'#9bd2c8',4);circ(c,-30,510,30,'#ffd23f',4);
  rr(c,1000,380,160,200,6);fs(c,'#fff',8);rr(c,1018,398,124,164,2);fs(c,'#f4a6a0',4);
  // floor lamp & rug
  c.beginPath();c.ellipse(540,1760,520,70,0,0,7);fs(c,'#7a6bd1',7);c.beginPath();c.ellipse(540,1760,440,50,0,0,7);c.strokeStyle='#f2d48a';c.lineWidth=6;c.stroke();
  rr(c,1020,900,14,700,4);fs(c,'#3f4a5c',5);c.beginPath();c.moveTo(970,900);c.lineTo(1084,900);c.lineTo(1060,800);c.lineTo(994,800);c.closePath();fs(c,'#f2d48a',6);
  rr(c,-60,1420,140,180,10);fs(c,'#c46a3c',6);for(let k=0;k<6;k++){c.beginPath();c.ellipse(-30+k*14,1360,14,60,(k-2.5)*.35,0,7);fs(c,'#4a9a48',4);}
}
function bedroomDecor(c,lt){
  c.fillStyle='rgba(0,0,0,.035)';for(let x=-1000;x<2200;x+=70)c.fillRect(x,-1000,30,2180);
  // window frame + curtains
  c.lineWidth=10;c.strokeStyle='#8b5a3c';c.beginPath();c.moveTo(780,260);c.lineTo(780,640);c.moveTo(620,450);c.lineTo(940,450);c.stroke();
  for(const [x,s] of [[620,1],[940,-1]]){c.beginPath();c.moveTo(x-s*20,230);c.lineTo(x+s*60,230);c.quadraticCurveTo(x+s*20,450,x+s*70,680);c.lineTo(x-s*30,680);c.closePath();fs(c,'#7fa6d9',6);}
  rr(c,590,220,380,22,10);fs(c,'#8b5a3c',5);
  // poster rocket
  c.save();c.translate(260,450);c.rotate(-.05);rr(c,-130,-170,260,340,8);fs(c,'#24386a',7);
  for(let q=0;q<12;q++)circ(c,-110+rnd(q+800)*220,-150+rnd(q+810)*300,3,'#fff',0);
  c.beginPath();c.moveTo(0,-110);c.quadraticCurveTo(46,-40,34,60);c.lineTo(-34,60);c.quadraticCurveTo(-46,-40,0,-110);fs(c,'#f2f2f2',5);circ(c,0,-30,16,'#8ac6f2',4);
  c.beginPath();c.moveTo(-20,60);c.lineTo(0,110+Math.sin(lt*20)*8);c.lineTo(20,60);fs(c,'#ff9a52',4);c.restore();
  // shelf + books + trophy + alarm clock
  rr(c,60,760,500,20,4);fs(c,'#8b5a3c',6);
  for(let q=0;q<6;q++){rr(c,80+q*34,640+(q%2)*14,30,120-(q%2)*14,3);fs(c,['#e85d4a','#3b8fd9','#f2b43c','#2fa37a','#8a6bd1','#f4a6a0'][q],4);}
  c.beginPath();c.moveTo(340,700);c.lineTo(400,700);c.quadraticCurveTo(400,740,370,745);c.quadraticCurveTo(340,740,340,700);fs(c,'#f2c14b',5);rr(c,355,745,30,15,2);fs(c,'#c9922a',4);
  const ring=lt>.4&&lt<1.6;const wob=ring?Math.sin(lt*70)*.12:0;
  c.save();c.translate(480,715);c.rotate(wob);circ(c,0,0,40,'#e85d4a',6);circ(c,0,0,28,'#fff',4);circ(c,-26,-36,12,'#e85d4a',4);circ(c,26,-36,12,'#e85d4a',4);
  c.lineWidth=4;c.beginPath();c.moveTo(0,0);c.lineTo(0,-18);c.moveTo(0,0);c.lineTo(12,4);c.stroke();c.restore();
  if(ring){c.lineWidth=5;c.strokeStyle=OL;for(const s of[-1,1]){c.beginPath();c.arc(480,715,62,s<0?Math.PI*.8:-.4,s<0?Math.PI*1.2:.4);c.stroke();}}
  // headboard
  rr(c,20,1180,1040,230,30);fs(c,'#8b5a3c',7);
}
