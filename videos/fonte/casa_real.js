// ===== cenários realistas + o Morador (substitui funções de casa_env.js) =====
// ---------- texturas procedurais ----------
const TX={};
function smoothNoise(w,h,cell,seed){const sw=Math.max(2,Math.ceil(w/cell)),sh=Math.max(2,Math.ceil(h/cell));const s=document.createElement('canvas');s.width=sw;s.height=sh;const g=s.getContext('2d');const im=g.createImageData(sw,sh);
  for(let i=0;i<sw*sh;i++){const v=rnd(i*1.37+seed*91.1)*255;im.data[i*4]=im.data[i*4+1]=im.data[i*4+2]=v;im.data[i*4+3]=255;}g.putImageData(im,0,0);
  const o=document.createElement('canvas');o.width=w;o.height=h;const oc=o.getContext('2d');oc.imageSmoothingEnabled=true;oc.imageSmoothingQuality='high';oc.drawImage(s,0,0,w,h);return o;}
function fbm(w,h,base,seed){const o=document.createElement('canvas');o.width=w;o.height=h;const c=o.getContext('2d');c.fillStyle='#808080';c.fillRect(0,0,w,h);
  [[base,.55],[base/2,.3],[base/4,.2],[base/8,.14],[3,.12]].forEach(([cl,a],k)=>{c.globalAlpha=a;c.drawImage(smoothNoise(w,h,cl,seed+k*7),0,0);});c.globalAlpha=1;return o;}
function T_(name){if(!TX[name]){if(name==='grime')TX[name]=fbm(512,512,96,3);if(name==='fine')TX[name]=fbm(512,512,16,9);if(name==='cloud')TX[name]=cloudTex();if(name==='skin')TX[name]=fbm(256,256,24,11);}return TX[name];}
function grime(c,x,y,w,h,a=.4,mode='overlay',name='grime'){c.save();c.globalCompositeOperation=mode;c.globalAlpha=a;c.drawImage(T_(name),x,y,w,h);c.restore();}
function texRect(c,x,y,w,h,col,a=.45){c.fillStyle=col;c.fillRect(x,y,w,h);grime(c,x,y,w,h,a,'overlay','grime');grime(c,x,y,w,h,a*.6,'overlay','fine');}
function cloudTex(){const w=1024,h=420;const n=fbm(w,h,180,5);const o=document.createElement('canvas');o.width=w;o.height=h;const c=o.getContext('2d');c.filter='contrast(2.6) brightness(.9)';c.drawImage(n,0,0);c.filter='none';
  const im=c.getImageData(0,0,w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;const v=im.data[i]/255;const ex=Math.min(1,x/180,(w-x)/180,y/110,(h-y)/110);const a=Math.max(0,v-.45)*2.2*ex;im.data[i]=im.data[i+1]=im.data[i+2]=40+v*60;im.data[i+3]=Math.min(255,a*255);}c.putImageData(im,0,0);return o;}
// ---------- céu, montanhas, neblina ----------
function nightSky(c,T,o={}){c.fillStyle=grad(c,0,-500,0,1300,[[0,'#02040a'],[.55,o.dusk?'#232638':'#0d1222'],[1,o.dusk?'#4a4656':'#232a3e']]);c.fillRect(-2000,-2000,5000,4000);
  for(let i=0;i<90;i++){c.fillStyle=`rgba(255,255,255,${.15+.4*Math.abs(Math.sin(T*.7+i))})`;c.fillRect(rnd(i)*1800-360,rnd(i+3)*900-300,1.6,1.6);}
  const mx=o.mx??780,my=o.my??260;glow(c,mx,my,520,'rgba(170,190,225,.28)');const mg=c.createRadialGradient(mx-18,my-18,6,mx,my,64);mg.addColorStop(0,'#f2f3f6');mg.addColorStop(1,'#a9b0bf');c.fillStyle=mg;c.beginPath();c.arc(mx,my,62,0,7);c.fill();
  c.fillStyle='rgba(120,128,145,.35)';for(const [dx,dy,r] of [[-20,10,14],[22,-16,9],[8,24,7],[-28,-20,6]]){c.beginPath();c.arc(mx+dx,my+dy,r,0,7);c.fill();}
  // nuvens texturizadas
  for(let k=0;k<5;k++){const x=((k*700+T*(8+k*4))%3200)-1300;c.save();c.globalAlpha=.75;c.drawImage(T_('cloud'),x,-280+k*130+(k%2)*60,1500,520);c.restore();}
  glow(c,mx,my,240,'rgba(200,210,235,.12)');}
function mountains(c,T,y=900,o={}){const L=[[y-240,'#1b2030',.0],[y-150,'#161a28',.3],[y-60,'#121520',.6]];L.forEach(([by,col,k],li)=>{c.fillStyle=col;c.beginPath();c.moveTo(-800,y+2000);for(let x=-800;x<=1900;x+=40){const h=Math.sin(x*.004+li*2)*70+Math.sin(x*.011+li)*36+Math.sin(x*.027)*12;c.lineTo(x,by-h);}c.lineTo(1900,y+2000);c.fill();
    fog(c,by+40,T,.12+li*.05,260);});}
function fog(c,y,T,a=.3,h=260){for(let k=0;k<4;k++){const x=((k*640+T*(14+k*5))%2800)-1000;const g=c.createRadialGradient(x,y+k*30,0,x,y+k*30,700);g.addColorStop(0,`rgba(150,160,182,${a})`);g.addColorStop(1,'rgba(150,160,182,0)');c.fillStyle=g;c.save();c.translate(x,y+k*30);c.scale(1,h/700);c.translate(-x,-(y+k*30));c.fillRect(x-700,y+k*30-700,1400,1400);c.restore();}}
// ---------- telhado de barro em fileiras ----------
function tiles(c,x,y,w,h,col='#6a3428',rows=6){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle=col;c.fillRect(x,y,w,h);const rh=h/rows;
  for(let r=0;r<rows;r++){const yy=y+r*rh;for(let xx=x-(r%2)*16;xx<x+w;xx+=32){const v=rnd(xx*.3+r*7);c.fillStyle=`rgba(${v>.7?'40,20,15':'255,200,170'},${v>.7?.25:.05+v*.06})`;c.beginPath();c.ellipse(xx+16,yy+rh*.55,15,rh*.55,0,0,Math.PI);c.fill();
    c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=2;c.beginPath();c.moveTo(xx,yy);c.lineTo(xx,yy+rh);c.stroke();if(v<.05){c.fillStyle='#120c0a';c.fillRect(xx+4,yy+4,24,rh-6);}}
    c.fillStyle='rgba(0,0,0,.35)';c.fillRect(x,yy+rh-4,w,4);}grime(c,x,y,w,h,.5);c.restore();}
// ---------- fachada de casa (coordenadas locais: base em 0, largura w, altura h) ----------
const WALLS=['#8a7a6a','#7a8a80','#8a6a6a','#6a7488','#8f8468','#7d6f80'];
function facade(c,w,h,seed,o={}){const col=o.col||WALLS[seed%WALLS.length];const lit=o.lit??(rnd(seed*3.1)>.55);
  texRect(c,-w/2,-h,w,h,col,.55);
  c.fillStyle='rgba(0,0,0,.35)';c.fillRect(-w/2,-60,w,60);c.fillStyle='rgba(0,0,0,.18)';for(let k=0;k<4;k++){c.fillRect(-w/2+rnd(seed+k)*w,-h,6+rnd(k)*10,h*.7*rnd(seed*k+1));}
  // escorridos de umidade
  for(let k=0;k<5;k++){const sx=-w/2+rnd(seed*7+k)*w;const g=c.createLinearGradient(0,-h,0,-h+300);g.addColorStop(0,'rgba(20,15,10,.35)');g.addColorStop(1,'rgba(20,15,10,0)');c.fillStyle=g;c.fillRect(sx,-h,20+rnd(k)*40,300);}
  // telhado na frente
  c.save();c.beginPath();c.moveTo(-w/2-40,-h);c.lineTo(w/2+40,-h);c.lineTo(w/2+10,-h-110);c.lineTo(-w/2-10,-h-110);c.closePath();c.clip();tiles(c,-w/2-40,-h-110,w+80,110,'#5a2c22',4);c.restore();
  c.fillStyle='#2a1a16';c.fillRect(-w/2-40,-h-6,w+80,14);c.fillStyle='rgba(0,0,0,.45)';c.fillRect(-w/2,-h+8,w,26);
  // janelas com grade
  const nw=w>420?2:1;for(let k=0;k<nw;k++){const wx=nw===1?-70:(k?w*.12:-w*.12-140),wy=-h+110,ww=140,wh=170;
    rr(c,wx-10,wy-10,ww+20,wh+20,3);fs(c,'rgba(230,220,200,.18)',0);
    if(lit&&k===0){const g=c.createLinearGradient(0,wy,0,wy+wh);g.addColorStop(0,'#f0c070');g.addColorStop(1,'#a8682a');c.fillStyle=g;c.fillRect(wx,wy,ww,wh);c.fillStyle='rgba(60,30,20,.55)';c.fillRect(wx+ww*.55,wy,ww*.45,wh);glow(c,wx+ww/2,wy+wh/2,220,'rgba(255,190,110,.35)');}
    else{c.fillStyle='#0b0d12';c.fillRect(wx,wy,ww,wh);c.fillStyle='rgba(140,160,200,.12)';c.beginPath();c.moveTo(wx,wy);c.lineTo(wx+50,wy);c.lineTo(wx,wy+80);c.fill();}
    c.strokeStyle='#15151a';c.lineWidth=5;for(let g=1;g<5;g++){c.beginPath();c.moveTo(wx+g*ww/5,wy-6);c.lineTo(wx+g*ww/5,wy+wh+6);c.stroke();}c.beginPath();c.moveTo(wx-6,wy+wh/2);c.lineTo(wx+ww+6,wy+wh/2);c.stroke();
    c.fillStyle='rgba(255,255,255,.12)';c.fillRect(wx-14,wy+wh+8,ww+28,10);c.fillStyle='rgba(0,0,0,.4)';c.fillRect(wx-14,wy+wh+18,ww+28,8);}
  // muro e portão de ferro
  const mh=o.muro??150;texRect(c,-w/2-20,-mh,w+40,mh,'#5a564e',.6);c.fillStyle='rgba(0,0,0,.3)';c.fillRect(-w/2-20,-mh,w+40,12);
  const gx=w*.18;c.fillStyle='#0c0c10';c.fillRect(gx,-mh-40,120,mh+40);c.strokeStyle='#26262c';c.lineWidth=6;for(let g=0;g<7;g++){c.beginPath();c.moveTo(gx+8+g*17,-mh-60);c.lineTo(gx+8+g*17,0);c.stroke();c.beginPath();c.moveTo(gx+8+g*17,-mh-60);c.lineTo(gx+2+g*17,-mh-48);c.lineTo(gx+14+g*17,-mh-48);c.closePath();c.fillStyle='#26262c';c.fill();}
  // caixa d'água e antena
  if(rnd(seed*5)>.5){rr(c,w*.18,-h-190,90,70,12);fs(c,'#2c4a6a',4,'#111');}
  c.strokeStyle='#111';c.lineWidth=3;c.beginPath();c.moveTo(-w*.3,-h-110);c.lineTo(-w*.3,-h-260);c.moveTo(-w*.3-50,-h-230);c.lineTo(-w*.3+50,-h-230);c.moveTo(-w*.3-36,-h-200);c.lineTo(-w*.3+36,-h-200);c.stroke();}
// ---------- paralelepípedo molhado em perspectiva ----------
function cobbles(c,vx,vy,T,o={}){const bottom=2300;c.fillStyle='#101114';c.fillRect(-2000,vy,5000,3000);
  for(let i=0;i<70;i++){const z0=1+i*.18,z1=z0+.18;const y0=vy+(bottom-vy)/z1,y1=vy+(bottom-vy)/z0;if(y1<vy+2)continue;const rw=(o.rw||900)/z0,sw=110/z0;
    for(let x=-rw-(i%2)*sw/2;x<rw;x+=sw){const v=rnd(i*31+x*.07);const sh=Math.floor(16+v*18);c.fillStyle=`rgb(${sh+4},${sh+4},${sh+8})`;rr(c,vx+x+2,y0+1,sw-4,Math.max(1,y1-y0-2),Math.min(6,(y1-y0)/3));c.fill();
      if(y1-y0>6){c.fillStyle=`rgba(255,255,255,${.04+v*.05})`;c.fillRect(vx+x+5,y0+2,sw-10,Math.max(1,(y1-y0)*.25));}}}
  grime(c,-600,vy,2300,bottom-vy,.35);}
// ---------- poste com luz de sódio ----------
function lampPost(c,x,y,s,T,on=true){c.save();c.translate(x,y);c.scale(s,s);texRect(c,-12,-760,24,760,'#2a2a2e',.4);c.strokeStyle='#202024';c.lineWidth=12;c.beginPath();c.moveTo(0,-740);c.quadraticCurveTo(-40,-790,-130,-770);c.stroke();
  rr(c,-170,-786,80,26,8);fs(c,'#1a1a1e',4,'#000');c.fillStyle='#1a1a1e';for(let k=0;k<4;k++)c.fillRect(-60+k*20,-700+k*90,40,6);
  if(on){glow(c,-130,-760,340,'rgba(255,170,80,.55)');glow(c,-130,-760,90,'rgba(255,230,180,.9)');c.fillStyle='rgba(255,170,90,.10)';c.beginPath();c.moveTo(-160,-765);c.lineTo(-100,-765);c.lineTo(260,0);c.lineTo(-520,0);c.fill();}
  c.restore();if(on){c.save();c.translate(x-130*s,y);c.scale(1,.18);glow(c,0,0,520*s,'rgba(255,160,80,.45)');c.restore();
    const g=c.createLinearGradient(0,y,0,y+600*s);g.addColorStop(0,'rgba(255,170,90,.25)');g.addColorStop(1,'rgba(255,170,90,0)');c.fillStyle=g;c.fillRect(x-150*s,y,40*s,600*s);}}
function wires(c,pts){c.strokeStyle='rgba(0,0,0,.85)';for(let k=0;k<3;k++){c.lineWidth=2+k*.5;c.beginPath();for(let i=0;i<pts.length-1;i++){const [a,b]=[pts[i],pts[i+1]];if(i===0)c.moveTo(a[0],a[1]+k*14);c.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+40+k*10,b[0],b[1]+k*14);}c.stroke();}}
// ---------- a casa do fim da rua (detalhada, apodrecida) ----------
function oldHouse(c,x,y,s,T,o={}){c.save();c.translate(x,y);c.scale(s,s);const w=640,h=560;
  // mato seco
  for(let k=0;k<140;k++){const gx=-520+rnd(k)*1040,gh=40+rnd(k+3)*110;c.strokeStyle=`rgba(${60+rnd(k)*30},${55+rnd(k)*20},40,.9)`;c.lineWidth=3;c.beginPath();c.moveTo(gx,0);c.quadraticCurveTo(gx+10,-gh*.5,gx+(rnd(k+1)-.5)*50,-gh);c.stroke();}
  // corpo: tábuas de madeira cinza podre
  c.save();c.beginPath();c.rect(-w/2,-h,w,h);c.clip();texRect(c,-w/2,-h,w,h,'#4b4a48',.6);for(let yy=-h;yy<0;yy+=28){c.fillStyle='rgba(0,0,0,.35)';c.fillRect(-w/2,yy,w,4);c.fillStyle='rgba(255,255,255,.05)';c.fillRect(-w/2,yy+4,w,3);}
  for(let k=0;k<6;k++){const bx=-w/2+rnd(k*9)*w,by=-h+rnd(k*5)*h;c.fillStyle='#16130f';c.fillRect(bx,by,40+rnd(k)*80,26);}
  const g=c.createLinearGradient(0,-h,0,0);g.addColorStop(0,'rgba(0,0,0,.1)');g.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=g;c.fillRect(-w/2,-h,w,h);c.restore();c.strokeStyle='#0c0b0a';c.lineWidth=6;c.strokeRect(-w/2,-h,w,h);
  // telhado torto com telhas faltando
  c.save();c.beginPath();c.moveTo(-w/2-60,-h+10);c.lineTo(0,-h-330);c.lineTo(w/2+60,-h-4);c.closePath();c.clip();tiles(c,-w/2-60,-h-330,w+120,345,'#3a2520',9);c.restore();
  c.strokeStyle='#0c0b0a';c.lineWidth=8;c.beginPath();c.moveTo(-w/2-60,-h+10);c.lineTo(0,-h-330);c.lineTo(w/2+60,-h-4);c.stroke();
  texRect(c,140,-h-300,70,200,'#2e2a28',.6);
  // sótão com rosto
  texRect(c,-75,-h-215,150,150,'#3a3632',.6);c.fillStyle='#050608';c.fillRect(-55,-h-195,110,110);c.strokeStyle='#2a2622';c.lineWidth=8;c.strokeRect(-55,-h-195,110,110);c.beginPath();c.moveTo(0,-h-195);c.lineTo(0,-h-85);c.moveTo(-55,-h-140);c.lineTo(55,-h-140);c.stroke();
  if(o.face>0){c.save();c.beginPath();c.rect(-55,-h-195,110,110);c.clip();c.globalAlpha=o.face;moradorHead(c,8,-h-150,.13,T,{mouth:.25,tilt:.35});c.restore();}
  // janelas: uma tapada com tábuas, uma quebrada, uma acesa fraca
  const win=(wx,wy,ww,wh,kind)=>{rr(c,wx-12,wy-12,ww+24,wh+24,2);fs(c,'#2a2622',5,'#0c0b0a');c.fillStyle='#07080b';c.fillRect(wx,wy,ww,wh);
    if(kind==='lit'){const gg=c.createLinearGradient(0,wy,0,wy+wh);gg.addColorStop(0,'rgba(200,150,90,.55)');gg.addColorStop(1,'rgba(90,50,20,.5)');c.fillStyle=gg;c.fillRect(wx,wy,ww,wh);glow(c,wx+ww/2,wy+wh/2,200,'rgba(255,170,90,.2)');}
    if(kind==='broken'){c.fillStyle='rgba(150,170,200,.18)';c.beginPath();c.moveTo(wx,wy);c.lineTo(wx+ww*.6,wy);c.lineTo(wx+ww*.3,wy+wh*.35);c.lineTo(wx+ww*.5,wy+wh*.5);c.lineTo(wx,wy+wh*.7);c.fill();}
    c.strokeStyle='#0c0b0a';c.lineWidth=6;c.beginPath();c.moveTo(wx+ww/2,wy);c.lineTo(wx+ww/2,wy+wh);c.moveTo(wx,wy+wh/2);c.lineTo(wx+ww,wy+wh/2);c.stroke();
    if(kind==='boards')for(const [a,yo] of [[.25,.3],[-.2,.62]]){c.save();c.translate(wx+ww/2,wy+wh*yo);c.rotate(a);texRect(c,-ww*.75,-16,ww*1.5,32,'#4a3a2a',.6);c.strokeStyle='#0c0b0a';c.lineWidth=4;c.strokeRect(-ww*.75,-16,ww*1.5,32);circ(c,-ww*.6,0,4,'#888',0);circ(c,ww*.6,0,4,'#888',0);c.restore();}};
  win(-250,-480,150,190,'boards');win(100,-480,150,190,o.lit2?'lit':'broken');
  // venezianas tortas
  c.save();c.translate(260,-480);c.rotate(.12);texRect(c,0,0,50,190,'#2c3a32',.5);for(let k=0;k<9;k++){c.fillStyle='rgba(0,0,0,.4)';c.fillRect(0,k*21,50,5);}c.restore();
  // varanda
  texRect(c,-w/2-30,-260,w+60,22,'#2a2622',.5);for(const px of [-w/2,-120,120,w/2-20]){texRect(c,px,-240,20,240,'#2e2a26',.5);}
  texRect(c,-80,-230,160,230,'#1c1410',.5);c.fillStyle='#000';c.fillRect(-80,-230,160*(o.door||0),230);circ(c,50,-110,7,'#7a6a40',2);
  rr(c,-34,-280,68,30,3);fs(c,'#bfb090',3,'#0c0b0a');txt(c,'33',0,-264,22,'#1a1410');
  for(let k=0;k<3;k++){texRect(c,-130+k*10,-30+k*-0+k*10-20,260-k*20,20,'#3a3430',.5);}
  // trepadeira seca
  c.strokeStyle='#14110d';c.lineWidth=4;for(let k=0;k<5;k++){c.beginPath();let vx=-w/2+20+k*12,vy=0;c.moveTo(vx,vy);for(let j=0;j<10;j++){vx+=(rnd(k*10+j)-.4)*40;vy-=50;c.lineTo(vx,vy);}c.stroke();}
  c.restore();}
// ---------- rua realista (nível do chão) ----------
function street(c,T,o={}){const vx=540,vy=930,B=2300;nightSky(c,T,{dusk:o.dusk,mx:300,my:220});mountains(c,T,vy-20);
  oldHouse(c,vx,vy+4,.3,T,{face:o.face||0});fog(c,vy-30,T,.25,180);
  // chão: rua de paralelepípedo, meio-fio e calçada
  const P=(xw,z)=>[vx+xw/z,vy+(B-vy)/z];
  cobbles(c,vx,vy+4,T,{rw:300});
  for(const sd of[-1,1]){const a=P(sd*300,40),b=P(sd*300,1),d=P(sd*620,1),e=P(sd*620,40);c.fillStyle='#2c2c30';poly(c,[a,b,d,e],'#2b2b30');grime(c,sd<0?-1200:540,vy,1700,B-vy,.45);
    c.strokeStyle='#4a4a50';c.lineWidth=10;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();
    for(let z=1.2;z<30;z*=1.35){const p1=P(sd*300,z),p2=P(sd*620,z);c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=3/z+1;c.beginPath();c.moveTo(p1[0],p1[1]);c.lineTo(p2[0],p2[1]);c.stroke();}}
  // poças com reflexo
  for(const [px,pz,pw] of [[-120,1.6,260],[180,2.6,200],[-60,4,140]]){const [x,y]=P(px,pz);c.save();c.translate(x,y);c.scale(1,.16);const g=c.createRadialGradient(0,0,0,0,0,pw/pz*1.6);g.addColorStop(0,'rgba(120,130,160,.35)');g.addColorStop(1,'rgba(120,130,160,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,pw/pz*1.6,0,7);c.fill();c.restore();}
  // casas dos lados (de trás pra frente)
  const Z=[12,9,7,5.2,4,3.1];for(const z of Z)for(const sd of[-1,1]){const w=900,hh=1050,s=1/z,[fx,fy]=P(sd*(620+w/2+20),z);
    c.save();c.translate(fx,fy);c.scale(s,s);
    c.fillStyle='#0d0d12';c.beginPath();c.moveTo(-sd*w/2,0);c.lineTo(-sd*w/2,-hh-30);c.lineTo(-sd*w/2-sd*200,-hh+10);c.lineTo(-sd*w/2-sd*200,-20);c.fill();grime(c,sd<0?w/2:-w/2-200,-hh,200,hh,.5,'overlay');
    facade(c,w,hh,Math.round(z*10+(sd>0?3:0)),{lit:(z===5.2&&sd>0)||(z===3.1&&sd<0)||(z===9&&sd<0)||(z===4&&sd>0),muro:200});
    const dk=Math.min(.75,(z-1)/9);c.fillStyle=`rgba(14,16,26,${dk})`;c.fillRect(-w/2-40,-hh-110,w+80,hh+110);
    c.restore();}
  for(const [z,sd] of [[7,1],[4,-1],[2.4,1]]){const [lx,ly]=P(sd*360,z);lampPost(c,lx,ly,1.6/z,T,!(o.flicker&&z===2.6&&(Math.sin(T*23)<-.2&&Math.sin(T*3.1)<.6)));}
  wires(c,[[-300,520],[P(-520,2.6)[0],P(-520,2.6)[1]-1250/2.6],[P(-520,9)[0],P(-520,9)[1]-1250/9]]);wires(c,[[1400,500],[P(520,4.8)[0],P(520,4.8)[1]-1250/4.8],[P(520,12)[0],P(520,12)[1]-1250/12]]);
  fog(c,vy+40,T,.2,240);fog(c,vy+300,T,.12,400);
  const g=c.createLinearGradient(0,vy,0,B);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=g;c.fillRect(-2000,vy,5000,1600);}
// ---------- vista aérea da cidade na neblina (abertura da mudança) ----------
function townWide(c,T){nightSky(c,T,{dusk:true,mx:820,my:200});mountains(c,T,640);
  const rows=[[700,.22],[780,.3],[880,.42],[1010,.58],[1180,.8],[1420,1.1]];rows.forEach(([y,s],ri)=>{for(let k=-4;k<9;k++){const x=k*260*s+((ri%2)*130*s)+540-260*s*2;
    c.save();c.translate(x,y);c.scale(s*.55,s*.55);
    texRect(c,-200,-260,400,260,WALLS[(k+ri*3+20)%6],.5);c.save();c.beginPath();c.moveTo(-240,-250);c.lineTo(0,-420);c.lineTo(240,-250);c.closePath();c.clip();tiles(c,-240,-420,480,170,'#5a2c22',5);c.restore();
    const lit=rnd(k*13+ri)>.6;rr(c,-130,-200,90,100,2);c.fillStyle=lit?'#e0a858':'#0b0d12';c.fill();if(lit)glow(c,-85,-150,160,'rgba(255,180,90,.35)');rr(c,50,-200,90,100,2);c.fillStyle='#0b0d12';c.fill();
    c.fillStyle='rgba(0,0,0,.35)';c.fillRect(-200,-260,400,260);c.restore();}
    fog(c,y+20,T,.22+ri*.02,200);});
  // poste e fios em primeiro plano
  c.fillStyle='#08080a';c.fillRect(930,500,26,1600);c.fillRect(860,560,170,14);wires(c,[[-200,700],[940,570],[1400,640]]);
  oldHouseMarker(c,T);}
function oldHouseMarker(c,T){}
// ---------- O MORADOR (rosto realista e asqueroso) ----------
function moradorHead(c,x,y,s,T,o={}){const mo=o.mouth??.4,tilt=o.tilt??0;c.save();c.translate(x,y);c.rotate(tilt);c.scale(s,s);
  // pescoço longo e fino com tendões
  const ng=c.createLinearGradient(-60,0,60,0);ng.addColorStop(0,'#2a2c26');ng.addColorStop(.5,'#6d7064');ng.addColorStop(1,'#25271f');c.fillStyle=ng;c.beginPath();c.moveTo(-55,200);c.quadraticCurveTo(-40,500,-70,900);c.lineTo(70,900);c.quadraticCurveTo(40,500,55,200);c.fill();
  c.strokeStyle='rgba(20,20,16,.6)';c.lineWidth=6;for(const sd of[-1,1]){c.beginPath();c.moveTo(sd*30,220);c.quadraticCurveTo(sd*10,500,sd*40,880);c.stroke();}
  // crânio alongado
  c.beginPath();c.moveTo(0,-330);c.bezierCurveTo(190,-330,210,-60,170,90);c.bezierCurveTo(140,230,70,300,0,300);c.bezierCurveTo(-70,300,-140,230,-170,90);c.bezierCurveTo(-210,-60,-190,-330,0,-330);c.closePath();
  const hg=c.createRadialGradient(-40,-90,30,0,0,340);hg.addColorStop(0,'#b9baa6');hg.addColorStop(.55,'#878a78');hg.addColorStop(1,'#2e3029');c.fillStyle=hg;c.fill();
  c.save();c.clip();
  grime(c,-220,-340,440,660,.85,'multiply','skin');grime(c,-220,-340,440,660,.5,'overlay','grime');
  // manchas e veias
  for(let k=0;k<14;k++){c.fillStyle=`rgba(${60+rnd(k)*30},${50},${55},${.18+rnd(k+1)*.2})`;c.beginPath();c.ellipse(-170+rnd(k*3)*340,-300+rnd(k*5)*560,10+rnd(k)*34,8+rnd(k+2)*24,rnd(k)*3,0,7);c.fill();}
  c.strokeStyle='rgba(60,30,70,.55)';for(let k=0;k<9;k++){let vx=-160+rnd(k*7)*320,vy=-320+rnd(k*11)*200;c.lineWidth=3;c.beginPath();c.moveTo(vx,vy);for(let j=0;j<8;j++){vx+=(rnd(k*20+j)-.5)*50;vy+=24+rnd(j+k)*20;c.lineTo(vx,vy);if(j===3){c.lineWidth=1.5;}}c.stroke();}
  // brilho úmido
  for(const [hx,hy,rx,ry] of [[-60,-200,40,14],[90,-120,18,8],[-110,40,14,7],[30,-280,30,8]]){c.fillStyle='rgba(240,250,230,.22)';c.beginPath();c.ellipse(hx,hy,rx,ry,-.4,0,7);c.fill();}
  c.restore();
  // cabelo ralo, molhado e grudado
  c.strokeStyle='rgba(8,8,8,.85)';for(let k=0;k<26;k++){c.lineWidth=1.5+rnd(k)*2.5;const sx=(k%2?-1:1)*(95+rnd(k*3)*70);c.beginPath();c.moveTo(sx,-300+Math.abs(sx)*.2);c.bezierCurveTo(sx+(rnd(k)-.5)*40,-150,sx*1.15+(rnd(k+2)-.5)*60,0,sx*1.3+(rnd(k+4)-.5)*30,120+rnd(k)*200);c.stroke();}
  // órbitas fundas
  for(const sd of[-1,1]){const ex=sd*70,ey=-40,er=sd>0?36:42;const og=c.createRadialGradient(ex,ey,er*.3,ex,ey,er*1.6);og.addColorStop(0,'rgba(10,8,8,.95)');og.addColorStop(.6,'rgba(30,24,24,.7)');og.addColorStop(1,'rgba(30,24,24,0)');c.fillStyle=og;c.beginPath();c.ellipse(ex,ey,er*1.6,er*1.4,0,0,7);c.fill();
    // olho leitoso
    const tw=(o.twitch&&sd>0)?Math.sin(T*40)*3:0;const eg=c.createRadialGradient(ex-er*.3,ey-er*.3,2,ex,ey,er*.9);eg.addColorStop(0,'#f4f2e6');eg.addColorStop(.7,'#c9c8b2');eg.addColorStop(1,'#7a6a5e');c.fillStyle=eg;c.beginPath();c.ellipse(ex+tw,ey,er*.82,er*.72,0,0,7);c.fill();c.fillStyle='rgba(40,36,30,.85)';c.beginPath();c.ellipse(ex+tw,ey-er*.55,er*.95,er*.45,sd*.15,0,7);c.fill();
    c.strokeStyle='rgba(170,40,40,.55)';c.lineWidth=1.5;for(let v=0;v<7;v++){const a=rnd(v*3+sd)*6.28;c.beginPath();c.moveTo(ex+Math.cos(a)*er*.8,ey+Math.sin(a)*er*.65);c.lineTo(ex+Math.cos(a+.2)*er*.45,ey+Math.sin(a+.2)*er*.35);c.stroke();}
    c.fillStyle='rgba(120,130,120,.35)';c.beginPath();c.arc(ex+tw+(o.lookX||0),ey,er*.38,0,7);c.fill();circ(c,ex+tw+(o.lookX||0),ey,er*.09,'#050505',0);
    c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.ellipse(ex-er*.3,ey-er*.3,er*.14,er*.08,-.5,0,7);c.fill();}
  // sem nariz: duas fendas
  c.fillStyle='#120c0c';for(const sd of[-1,1]){c.beginPath();c.ellipse(sd*14,50,5,16,sd*.2,0,7);c.fill();}
  // boca rasgada de orelha a orelha
  const mw=150,mt=120,mh=20+mo*170;
  c.save();c.beginPath();c.moveTo(-mw,mt);c.quadraticCurveTo(0,mt-30,mw,mt);c.quadraticCurveTo(0,mt+mh*1.2,-mw,mt);c.closePath();
  const mg=c.createRadialGradient(0,mt+mh*.4,4,0,mt+mh*.4,mw);mg.addColorStop(0,'#000');mg.addColorStop(.6,'#1a0608');mg.addColorStop(1,'#3a1418');c.fillStyle=mg;c.fill();c.clip();
  // gengiva
  c.fillStyle='#4a2226';c.beginPath();c.moveTo(-mw,mt);c.quadraticCurveTo(0,mt-30,mw,mt);c.lineTo(mw,mt+16);c.quadraticCurveTo(0,mt-8,-mw,mt+16);c.fill();
  c.fillStyle='#3a1a1e';c.beginPath();c.moveTo(-mw,mt+mh*.9);c.quadraticCurveTo(0,mt+mh*1.25,mw,mt+mh*.9);c.lineTo(mw,mt+mh*1.4);c.lineTo(-mw,mt+mh*1.4);c.fill();
  // dentes finos como agulhas (duas fileiras)
  const tooth=(tx,ty,len,dir,w)=>{const tg=c.createLinearGradient(tx,ty,tx,ty+len*dir);tg.addColorStop(0,'#5a4430');tg.addColorStop(.35,'#d6cba8');tg.addColorStop(1,'#f2ead0');c.fillStyle=tg;c.beginPath();c.moveTo(tx-w,ty);c.quadraticCurveTo(tx-w*.3,ty+len*dir*.6,tx+(rnd(tx)-.5)*6,ty+len*dir);c.quadraticCurveTo(tx+w*.3,ty+len*dir*.6,tx+w,ty);c.fill();};
  for(let k=0;k<26;k++){const f=k/25,tx=-mw*.95+f*mw*1.9,ty=mt-24*Math.sin(f*Math.PI)+10;tooth(tx,ty,26+rnd(k)*40*(.5+mo),1,5+rnd(k+1)*3);}
  for(let k=0;k<24;k++){const f=(k+.5)/24,tx=-mw*.9+f*mw*1.8,ty=mt+mh*(.85+.35*Math.sin(f*Math.PI));tooth(tx,ty,22+rnd(k+9)*34*(.5+mo),-1,5+rnd(k+3)*3);}
  for(let k=0;k<14;k++){const f=k/13,tx=-mw*.6+f*mw*1.2,ty=mt+8;c.globalAlpha=.6;tooth(tx,ty+10,14+rnd(k+40)*20,1,3);c.globalAlpha=1;}
  // baba em fios
  if(mo>.15)for(let k=0;k<5;k++){const sx=-mw*.7+rnd(k*5)*mw*1.4,sw=Math.sin(T*2+k)*6;const top=mt+10,bot=mt+mh*(.9+.3*Math.sin((sx/mw+1)/2*Math.PI))-10;c.strokeStyle='rgba(200,210,190,.45)';c.lineWidth=2+rnd(k)*2;c.beginPath();c.moveTo(sx,top);c.quadraticCurveTo(sx+sw,(top+bot)/2+20,sx+sw*.3,bot);c.stroke();c.fillStyle='rgba(220,230,210,.5)';c.beginPath();c.arc(sx+sw*.7,(top+bot)/2+16,3,0,7);c.fill();}
  c.restore();
  // lábios rachados
  c.strokeStyle='#2a2424';c.lineWidth=7;c.beginPath();c.moveTo(-mw-10,mt+4);c.quadraticCurveTo(0,mt-34,mw+10,mt+4);c.stroke();c.lineWidth=5;c.beginPath();c.moveTo(-mw,mt);c.quadraticCurveTo(0,mt+mh*1.2,mw,mt);c.stroke();
  for(let k=0;k<10;k++){const f=k/9,px=-mw+f*mw*2;c.strokeStyle='rgba(20,10,10,.7)';c.lineWidth=2;c.beginPath();c.moveTo(px,mt-22*Math.sin(f*Math.PI));c.lineTo(px+4,mt-22*Math.sin(f*Math.PI)-12);c.stroke();}
  for(const sd of[-1,1]){c.strokeStyle='rgba(20,10,10,.6)';c.lineWidth=3;c.beginPath();c.moveTo(sd*(mw+6),mt);c.lineTo(sd*(mw+40),mt-20);c.lineTo(sd*(mw+56),mt-8);c.stroke();}
  c.restore();}
// dedo realista: pele cinza úmida, juntas enrugadas, unha amarelada rachada
function finger(c,x,y,ang,len,w,curl,T){c.save();c.translate(x,y);c.rotate(ang);let px=0,py=0,a=0;const seg=4;
  for(let i=0;i<seg;i++){const l=len/seg,na=a+curl*(i+1)/seg+Math.sin(T*2.4+i)*.04,nx=px+Math.sin(na)*l,ny=py-Math.cos(na)*l,ww=w*(1-i*.12);
    c.lineCap='round';c.lineWidth=ww+5;c.strokeStyle='#0d0e0b';c.beginPath();c.moveTo(px,py);c.lineTo(nx,ny);c.stroke();
    c.lineWidth=ww;c.strokeStyle='#6e7163';c.beginPath();c.moveTo(px,py);c.lineTo(nx,ny);c.stroke();
    c.lineWidth=ww*.35;c.strokeStyle='rgba(200,205,190,.35)';c.beginPath();c.moveTo(px-Math.cos(na)*ww*.2,py-Math.sin(na)*ww*.2);c.lineTo(nx-Math.cos(na)*ww*.2,ny-Math.sin(na)*ww*.2);c.stroke();
    c.save();c.translate(nx,ny);c.rotate(na);c.fillStyle='#8a8c7c';c.beginPath();c.ellipse(0,0,ww*.62,ww*.5,0,0,7);c.fill();c.strokeStyle='rgba(30,28,24,.7)';c.lineWidth=1.6;for(let k=-1;k<=1;k++){c.beginPath();c.moveTo(-ww*.4,k*4);c.quadraticCurveTo(0,k*4-3,ww*.4,k*4);c.stroke();}c.restore();px=nx;py=ny;a=na;}
  c.save();c.translate(px,py);c.rotate(a);const ng=c.createLinearGradient(0,0,0,-w*1.4);ng.addColorStop(0,'#5a4a30');ng.addColorStop(1,'#cfc29a');c.fillStyle=ng;c.beginPath();c.moveTo(-w*.38,0);c.quadraticCurveTo(-w*.4,-w*.9,0,-w*1.5);c.quadraticCurveTo(w*.4,-w*.9,w*.38,0);c.closePath();c.fill();c.strokeStyle='#1a1408';c.lineWidth=2;c.stroke();
  c.beginPath();c.moveTo(-2,-w*.2);c.lineTo(3,-w*.8);c.lineTo(-1,-w*1.1);c.stroke();c.fillStyle='rgba(20,14,8,.6)';c.fillRect(-w*.3,-w*.12,w*.6,w*.12);c.restore();c.restore();}
function morador(c,x,y,s,T,o={}){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#08090a';c.beginPath();c.moveTo(-50,0);c.lineTo(-30,-760);c.quadraticCurveTo(0,-800,30,-760);c.lineTo(50,0);c.fill();c.restore();moradorHead(c,x+10*s,y-900*s,s*.35,T,{mouth:o.mouth??.3,tilt:o.tilt??.4});}
// ---------- terreno da casa (cenas da fachada) ----------
function yard(c,T,o={}){nightSky(c,T,{dusk:true,mx:860,my:230});mountains(c,T,1180);fog(c,1250,T,.25,260);
  texRect(c,-2000,1440,5000,1200,'#1d1c18',.6);for(let k=0;k<60;k++){c.fillStyle=`rgba(${30+rnd(k)*20},${28+rnd(k)*15},20,.8)`;c.beginPath();c.ellipse(rnd(k)*1400-160,1460+rnd(k+2)*500,30+rnd(k)*60,8+rnd(k)*10,0,0,7);c.fill();}
  // árvore seca
  c.save();c.translate(960,1470);c.strokeStyle='#0a0a0c';c.lineCap='round';const br=(x,y,a,l,w,d)=>{if(d>6||l<12)return;const nx=x+Math.sin(a)*l,ny=y-Math.cos(a)*l;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(nx,ny);c.stroke();br(nx,ny,a-.35-rnd(d*7+l)*.3,l*.72,w*.68,d+1);br(nx,ny,a+.3+rnd(d*3+l)*.3,l*.68,w*.66,d+1);};br(0,0,-.1,260,34,0);c.restore();
  oldHouse(c,470,1470,1.05,T,{face:o.face||0,lit2:o.lit2});
  // cerca torta
  for(let k=0;k<12;k++){const x=-120+k*110;c.save();c.translate(x,1640);c.rotate((rnd(k)-.5)*.25);texRect(c,-14,-190,28,190,'#3a3228',.6);c.beginPath();c.moveTo(-14,-190);c.lineTo(0,-215);c.lineTo(14,-190);c.fillStyle='#3a3228';c.fill();c.restore();}
  texRect(c,-200,1500,1500,16,'#2e2820',.6);texRect(c,-200,1580,1500,16,'#2e2820',.6);fog(c,1600,T,.2,300);}
// ---------- dentro do armário: fundo com riscos, roupas, Theo agachado ----------
function closetInside(c,T,o={}){c.fillStyle='#0b0908';c.fillRect(-2000,-2000,5000,6000);
  for(let k=0;k<8;k++)texRect(c,-100+k*165,-200,160,1500,k%2?'#3a2c22':'#33271e',.6);
  for(let k=0;k<(o.scratch||0);k++){c.strokeStyle='rgba(225,215,195,.7)';c.lineWidth=5;const x=200+(k%30)*22+Math.floor(k/5)%6*8,y=560+Math.floor(k/30)*130;c.beginPath();if(k%5===4){c.moveTo(x-96,y+20);c.lineTo(x+4,y+90);}else{c.moveTo(x,y);c.lineTo(x+5,y+100);}c.stroke();}
  c.strokeStyle='#777';c.lineWidth=10;c.beginPath();c.moveTo(-200,180);c.lineTo(1300,180);c.stroke();
  for(let k=0;k<5;k++){const x=60+k*230;c.strokeStyle='#666';c.lineWidth=4;c.beginPath();c.moveTo(x,180);c.lineTo(x,220);c.stroke();texRect(c,x-90,220,180,360+rnd(k)*120,['#2a2e3a','#3a2a2a','#2a3a2e','#3a3528','#25252a'][k],.6);}
  texRect(c,-200,1300,1500,900,'#2a2018',.6);for(let k=0;k<6;k++){c.fillStyle='rgba(0,0,0,.45)';c.fillRect(-200,1300+k*80+k*k*8,1500,5);}
  if(o.board){c.fillStyle='rgba(255,230,190,.08)';c.fillRect(300,1480,520,70);c.strokeStyle='rgba(0,0,0,.8)';c.lineWidth=6;c.strokeRect(300,1480,520,70);}}
