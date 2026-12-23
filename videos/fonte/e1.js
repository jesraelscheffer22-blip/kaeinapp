// ===== ECO — Parte 1 =====
const ZK={...ZERO,s:.32};
function lying(c,x,floorY,s,o){c.save();c.translate(x,floorY-95*s);c.rotate(-Math.PI/2);person(c,Object.assign({},o,{x:0,y:0,s}));c.restore();}
function car(c,x,y,s,col){c.save();c.translate(x,y);c.scale(s,s);rr(c,-190,-70,380,110,34);fs(c,col,8);rr(c,-110,-130,220,76,26);fs(c,'#bfe4ff',7);c.fillStyle='rgba(255,255,255,.6)';c.fillRect(-90,-118,20,50);
  circ(c,-110,40,40,'#2a2a33',8);circ(c,110,40,40,'#2a2a33',8);circ(c,-110,40,14,'#aaa',4);circ(c,110,40,14,'#aaa',4);rr(c,160,-40,30,20,6);fs(c,'#fff3b0',4);c.restore();}
function handPos(o,side=1){const s=o.s||1,a=side>0?(o.armR||.12):(o.armL||.12);return[o.x+side*s*(76+148*Math.sin(a)),(o.y||0)+(o.bob||0)+s*(-292+148*Math.cos(a))];}
function tkRings(c,x,y,s,t,col,k=1){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<3;i++){c.lineWidth=10*s;c.strokeStyle=hexA(col,.6*k);c.beginPath();c.ellipse(x,y-(150+i*130)*s,190*s,50*s,Math.sin(t*3+i)*.25,t*4+i,t*4+i+4.6);c.stroke();}c.restore();}
function darken(c,a){c.fillStyle=`rgba(5,6,18,${a})`;c.fillRect(-1600,-1600,4300,4800);}
function bokeh(c,t,n=16,cols=['#ffd27a','#7fe7ff','#ff8ad8']){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const x=rnd(i)*1400-160+Math.sin(t*.3+i)*30,y=rnd(i+5)*2200-140,r=40+rnd(i+9)*90;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,hexA(cols[i%cols.length],.28));g.addColorStop(1,hexA(cols[i%cols.length],0));c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);}c.restore();}

SC.length=0;SC.push(
// 1 — HOOK: estádio grita LÉO
{a:0,b:1.9,cam:lt=>({x:540,y:kf(lt,[[0,1180],[1.9,1260]]),z:kf(lt,[[0,.95],[1.9,1.3]]),r:Math.sin(lt*7)*.01}),
 fx:lt=>({flash:lt<.15?.85*(1-lt/.15):0,bloom:.45}),
 draw:(c,lt,T)=>{stadium(c,T);const b=-eo(prog(lt,.1,1.7))*140;const L={...LEO,x:540,y:1680,s:.85,bob:b,expr:'happy',armL:2.7,armR:2.7};
   aura(c,540,1680+b,.85,'#ff9a2a',T,.6+lt*.25);hero(c,{...L,eco:lerp(2381200,2512400,lt/1.9),tag:{label:'VOO'}});
   if(lt>1.0)for(let k=0;k<3;k++)if(rnd(Math.floor(T*14)+k)>.4)bolt(c,540,1300+b,540+(rnd(k+Math.floor(T*14))-.5)*900,700+rnd(k*3)*500,Math.floor(T*14)+k,'#ffb040',7);
   for(let i=0;i<7;i++){const p=(lt*1.2+i*.15)%1;const sx=i%2?-150:1230;nameFly(c,'LÉO!',sx,900+i*120,540,1250+b,p,'#ff9a2a');}
   crowdBack(c,2350,.95,7,T,{arms:true,beat:2.4});}},
// 2 — close Léo: "FORTE!"
{a:1.9,b:3.6,cam:lt=>({x:540,y:1240,z:kf(lt,[[0,1.15],[.95,1.3],[1.0,1.62],[1.7,1.7]],eo),r:lt>1?Math.sin(lt*40)*.012*(1-prog(lt,1,1.5)):0}),
 fx:lt=>({flash:lt>1.0&&lt<1.25?.75*(1-prog(lt,1,1.25)):0,ghost:lt>1&&lt<1.35?16:0,bloom:.6,grey:prog(lt,1.42,1.7)*.9}),
 draw:(c,lt,T)=>{stadium(c,T);darken(c,.35);const L={...LEO,x:540,y:1900,s:1.6,expr:lt>1?'angry':'smirk',armL:2.5,armR:2.5};
   aura(c,540,1900,1.6,'#ff9a2a',T,1.1);person(c,L);glowEyes(c,L,'#ffb020',lt>.9?1:prog(lt,.3,.9)*.6);
   shockRing(c,540,1250,prog(lt,1,1.6),'#ffb040',1200);
   const v=lt<1?lerp(2512400,2600000,lt):3000000;ecoTag(c,540,430,v,{s:1.35,pop:lt>1?lerp(1.5,1,eo(prog(lt,1,1.2))):1,label:'VOO'});
   if(lt>.6)for(let k=0;k<4;k++)bolt(c,540,1300,540+(rnd(k+Math.floor(T*16))-.5)*1100,400+rnd(k*7+Math.floor(T*16))*1400,Math.floor(T*16)+k*5,'#ffc060',8);},
 over:(c,lt,T)=>{if(lt>1)speedLines(c,540,960,T,'#fff',70,.45*(1-prog(lt,1,1.6)));}},
// 3 — orfanato na chuva
{a:3.6,b:6.7,cam:lt=>({x:540,y:kf(lt,[[0,980],[3.1,1440]]),z:kf(lt,[[0,.92],[3.1,1.4]])}),
 fx:lt=>({bloom:.35,grey:.15}),
 draw:(c,lt,T)=>{const fl=lt>1.05&&lt<1.4?(1-prog(lt,1.05,1.4))*(Math.sin(lt*80)>0?1:.4):0;orphanage(c,T,{flash:fl});
   if(lt>1.6)ecoTag(c,540,1380,0,{s:.75,a:(.35+.25*Math.sin(T*9))*prog(lt,1.6,2),label:'APAGADO'});
   rainFx(c,T,220,'rgba(180,200,255,.4)',.15,80);}},
// 4 — etiqueta em branco
{a:6.7,b:9.4,cam:lt=>({x:540,y:kf(lt,[[0,940],[2.7,980]]),z:kf(lt,[[0,1.0],[2.7,1.18]]),r:kf(lt,[[0,-.04],[2.7,.02]])}),
 fx:lt=>({bloom:.4,grey:.2}),
 draw:(c,lt,T)=>{c.fillStyle='#070a16';c.fillRect(-1600,-1600,4300,4800);bokeh(c,T,18,['#ffc070','#6f8cff']);
   c.strokeStyle='#ddd';c.lineWidth=4;c.beginPath();c.moveTo(540,-200);c.lineTo(540+Math.sin(T*1.6)*30,770);c.stroke();
   c.save();c.translate(540+Math.sin(T*1.6)*30,990);c.rotate(Math.sin(T*1.6)*.05);rr(c,-330,-220,660,440,16);fs(c,'#efe6cc',10,'#2a1a10');
   c.globalAlpha=.18;for(let i=0;i<14;i++){circ(c,(rnd(i)-.5)*600,(rnd(i+3)-.5)*400,10+rnd(i+1)*30,'#7a6a4a',0);}c.globalAlpha=1;circ(c,0,-180,14,'#2a1a10',0);
   txt(c,'NOME:',-130,-40,120,'#2a1a10',OL,0,'Caveat',700);c.fillStyle='#2a1a10';c.fillRect(-20,10,290,6);
   txt(c,'nascido em 12/03',0,120,60,'#5a4a3a',OL,0,'Caveat',700);
   for(let i=0;i<6;i++){const p=(T*1.4+rnd(i))%1;c.globalAlpha=1-p;c.strokeStyle='rgba(120,140,200,.8)';c.lineWidth=3;c.beginPath();c.ellipse((rnd(i+Math.floor(T*1.4))-.5)*560,(rnd(i*3+Math.floor(T*1.4))-.5)*360,4+p*40,(4+p*40)*.5,0,0,7);c.stroke();}c.globalAlpha=1;c.restore();
   const gl=lt>1.4?lt:0;ecoTag(c,540,540,0,{s:1.1,a:lt>2.1?.25+.2*Math.sin(T*30):1,glitch:gl,label:'APAGADO'});
   rainFx(c,T,140,'rgba(190,210,255,.35)',.1,90);}},
// 5 — sistema: "Valeu, Tonho!"
{a:9.4,b:12.6,whip:1,cam:lt=>({x:kf(lt,[[0,520],[3.2,600]]),y:1250,z:kf(lt,[[0,1.0],[3.2,1.1]])}),
 fx:lt=>({bloom:.3}),
 draw:(c,lt,T)=>{megaCity(c,T,{pal:'day',ground:1750,par:lt*60,nw:7});
   hero(c,{...NEIDE,x:800,y:1600,s:.75,expr:'happy',armL:.9,look:-1,eco:2210,tag:{s:.55}});
   rr(c,600,1380,400,260,16);fs(c,'#f4ecd6',8);for(let k=0;k<5;k++){c.beginPath();c.moveTo(580+k*88,1290);c.lineTo(668+k*88,1290);c.lineTo(668+k*88,1370);c.quadraticCurveTo(624+k*88,1400,580+k*88,1370);c.closePath();fs(c,k%2?'#fff':'#e85d4a',6);}
   rr(c,640,1430,320,70,12);fs(c,'#e85d4a',6);txt(c,'PÃO QUENTE',800,1468,40,'#fff',OL,0);for(let k=0;k<4;k++){c.beginPath();c.ellipse(670+k*80,1560,34,22,0,0,7);fs(c,'#d9a05b',5);}
   const v=lt<1.95?340:341;hero(c,{...TONHO,x:400,y:1770,s:.95,expr:lt>2?'happyclosed':'happy',look:1,armR:.8,eco:v,tag:{pop:lt>1.95?lerp(1.6,1,eo(prog(lt,1.95,2.25))):1}});
   rr(c,470,1520,70,90,10);fs(c,'#c8a070',5);
   bubble(c,860,960,'Valeu, Tonho!',prog(lt,.35,.6),{tail:-60,tdx:-50});
   nameFly(c,'TONHO',860,960,400,1200,prog(lt,1.0,1.95),'#4fd8ff');plusOne(c,400,1150,prog(lt,1.95,2.9));
   if(lt>1.95&&lt<2.4)shockRing(c,400,1210,prog(lt,1.95,2.4),'#4fd8ff',300);}},
// 6 — 100 ecos: faísca
{a:12.6,b:14.3,whip:-1,cam:lt=>({x:540,y:1300,z:kf(lt,[[0,1.05],[1.7,1.2]])}),
 fx:lt=>({bloom:.5}),
 draw:(c,lt,T)=>{megaCity(c,T,{pal:'day',ground:1800,par:420+lt*40,nw:6});const K={skin:'#c98b5e',hair:'#1f1a1a',hs:'spiky',shirt:'#f2b84b',pants:'#2f3e66',x:540,y:1850,s:.95,expr:'happy',armR:lerp(.3,2.3,eo(prog(lt,.1,.4))),look:1};
   hero(c,{...K,eco:128,tag:{label:'FAÍSCA'}});const [hx,hy]=handPos(K);
   if(lt>.4){c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(hx,hy,0,hx,hy,180);g.addColorStop(0,'rgba(255,240,140,.9)');g.addColorStop(1,'rgba(255,240,140,0)');c.fillStyle=g;c.fillRect(hx-180,hy-180,360,360);c.restore();
     for(let k=0;k<5;k++)bolt(c,hx,hy,hx+(rnd(k+Math.floor(T*18))-.5)*320,hy+(rnd(k*3+Math.floor(T*18))-.5)*320,Math.floor(T*18)+k*9,'#ffe066',5);
     for(let i=0;i<20;i++){const p=(T*1.5+rnd(i))%1;c.globalAlpha=1-p;circ(c,hx+(rnd(i)-.5)*400*p,hy+(rnd(i+2)-.5)*400*p+p*p*200,5,'#fff6a0',0);}c.globalAlpha=1;}},
 post:(c,lt)=>tierHud(c,lt,'100','FAÍSCA','#ffe066')},
// 7 — 10.000: levanta um carro
{a:14.3,b:16.1,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1500],[1.8,1350]]),z:kf(lt,[[0,1.15],[1.8,1.0]])}),
 fx:lt=>({bloom:.4}),
 draw:(c,lt,T)=>{megaCity(c,T,{pal:'day',ground:1900,par:900+lt*40,nw:6});const up=eback(prog(lt,.15,.5));
   const Wm={skin:'#8d5a3b',hair:'#1f1a1a',hs:'bun',shirt:'#e85d4a',pants:'#2a2f45',x:540,y:1950,s:1.0,expr:up>.5?'smirk':'angry',armL:lerp(.3,2.9,up),armR:lerp(.3,2.9,up)};
   aura(c,540,1950,1.0,'#ff5a5a',T,.55*up);hero(c,{...Wm,eco:10450,tag:{label:'FORÇA',s:.85}});car(c,540,lerp(1880,1380,up),1.0,'#4aa3df');
   if(lt>.45&&lt<1.2){const p=prog(lt,.45,1.2);for(let i=0;i<16;i++){c.globalAlpha=1-p;circ(c,540+(rnd(i)-.5)*900*p,1950-rnd(i+1)*200*p,20+rnd(i+2)*30,'#d8cfc0',0);}c.globalAlpha=1;}},
 post:(c,lt)=>tierHud(c,lt,'10.000','FORÇA','#ff5a5a')},
// 8 — 1 milhão: voo
{a:16.1,b:18.7,whip:1,cam:lt=>({x:540,y:1000,z:1.0,r:-.03}),
 fx:lt=>({bloom:.5}),
 draw:(c,lt,T)=>{megaCity(c,T,{pal:'dusk',ground:1900,par:lt*900});const x=lerp(200,760,eio(prog(lt,0,2.6))),y=980+Math.sin(lt*3)*40;
   c.save();c.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const p=i/40;c.globalAlpha=(1-p)*.6;circ(c,x-p*900,y-150+Math.sin(lt*3-p*6)*40,(1-p)*28,'#ffd76a',0);}c.restore();
   c.save();c.translate(x,y);c.rotate(.95);const A={...AUREA,x:0,y:300,s:.75,expr:'smirk',armL:2.9,armR:.3};aura(c,0,300,.75,'#ffc83d',T,.7);person(c,A);c.restore();
   ecoTag(c,x,y-360,148000000,{s:.75,label:'LENDA'});},
 over:(c,lt,T)=>{c.save();c.globalAlpha=.35;c.strokeStyle='#fff';for(let i=0;i<26;i++){const y=rnd(i)*1920,x=((rnd(i+3)*2400-T*2600)%2400+2400)%2400-300;c.lineWidth=2+rnd(i)*5;c.beginPath();c.moveTo(x,y);c.lineTo(x+260,y);c.stroke();}c.restore();},
 post:(c,lt)=>tierHud(c,lt,'1.000.000','VOO','#4fd8ff')},
// 9 — os famosos viram deuses
{a:18.7,b:21.7,whip:-1,cam:lt=>({x:540,y:kf(lt,[[0,1750],[3,1300]]),z:kf(lt,[[0,1.05],[3,.95]])}),
 fx:lt=>({bloom:.4}),
 draw:(c,lt,T)=>{megaCity(c,T,{pal:'night',ground:1950,walkers:false});
   c.save();c.globalCompositeOperation='lighter';c.translate(540,820);for(let i=0;i<14;i++){c.rotate(Math.PI*2/14);c.fillStyle='rgba(255,210,110,.09)';c.beginPath();c.moveTo(0,0);c.lineTo(-60,-1600);c.lineTo(60,-1600);c.closePath();c.save();c.rotate(T*.15);c.fill();c.restore();}c.restore();
   const by=1480+Math.sin(T*1.5)*20;aura(c,540,by,1.6,'#ffc83d',T,.9);c.save();c.globalCompositeOperation='lighter';c.lineWidth=14;c.strokeStyle='rgba(255,220,120,.9)';c.beginPath();c.ellipse(540,by-1.6*560,150,36,0,0,7);c.stroke();c.restore();
   person(c,{...AUREA,x:540,y:by,s:1.6,expr:'smirk',armL:1.2,armR:1.2,lookY:.6});glowEyes(c,{x:540,y:by,s:1.6,look:0},'#ffd76a',.5);
   for(let i=0;i<8;i++){const p=(lt*1.1+i*.13)%1;nameFly(c,'ÁUREA!',i%2?100:980,2150,540,by-500,p,'#ffc83d');}
   crowdBack(c,2300,1.0,7,T,{arms:true,beat:1.6});},
 post:(c,lt)=>tierHud(c,lt,'100.000.000','LENDA','#ffc83d',1720)},
// 10 — quem ninguém chama, some
{a:21.7,b:24.9,whip:1,cam:lt=>({x:kf(lt,[[0,560],[3.2,440]]),y:kf(lt,[[0,1250],[3.2,1300]]),z:kf(lt,[[0,1.0],[3.2,1.35]])}),
 fx:lt=>({grey:.45,bloom:.25}),
 draw:(c,lt,T)=>{parkDusk(c,T);const a=lerp(.95,.2,prog(lt,.3,2.9))*(.8+.2*Math.sin(T*13));c.save();c.globalAlpha=a;person(c,{...OLD,x:400,y:1660,s:.8,expr:'sad',lookY:.8});c.restore();
   rr(c,120,1460,560,28,8);fs(c,'#8a5a3a',6);rr(c,120,1560,560,30,8);fs(c,'#8a5a3a',6);
   ecoTag(c,400,1170,0,{s:.7,a:a+.15,label:'ESQUECIDO'});
   for(let i=0;i<3;i++){const x=((T*90+i*500)%1700)-300;hero(c,{skin:SKINS[i+1],hair:HAIRS[i+2],hs:HSS[i],shirt:SHIRTS[i+3],x,y:1900,s:.75,walk:T*7+i,look:1,expr:'neutral',eco:[812,4300,129][i],tag:{s:.6}});}
   for(let i=0;i<20;i++){const p=(T*.3+rnd(i))%1;c.globalAlpha=(1-p)*a;circ(c,400+(rnd(i)-.5)*200,1500-p*500,4,'#fff',0);}c.globalAlpha=1;}},
// 11 — orfanato: "ei, você"
{a:24.9,b:28.3,whip:-1,cam:lt=>({x:540,y:kf(lt,[[0,1350],[2.0,1350],[3.4,1170]]),z:kf(lt,[[0,1.0],[2.0,1.02],[3.4,2.3]],eio)}),
 fx:lt=>({bloom:.3}),
 draw:(c,lt,T)=>{dining(c,T);
   hero(c,{...ZERO,x:540,y:1185,s:.3,expr:'sad',lookY:.6,eco:0,tag:{s:.55,a:.7}});
   const kids=[[.3,-1,'Pedro',212],[.62,-1,null,87],[.9,-1,null,340],[.25,1,'Ana',158],[.58,1,null,96],[.88,1,null,410]];
   kids.forEach(([u,sd,nm,v],i)=>{const x=sd<0?lerp(320,-80,u):lerp(760,1160,u),y=lerp(1200,2080,u),s=lerp(.34,1.0,u);const called=nm==='Pedro'?lt>.9:nm==='Ana'?lt>1.5:false;
     hero(c,{skin:SKINS[i],hair:HAIRS[i+1],hs:HSS[i],shirt:SHIRTS[i+2],pants:'#3d4f7a',x,y,s,expr:called?'happyclosed':'happy',look:sd<0?1:-1,eco:v+(called?1:0),tag:{s:Math.max(.45,s*.8),pop:called?lerp(1.5,1,eo(prog(lt,nm==='Pedro'?.9:1.5,(nm==='Pedro'?.9:1.5)+.3))):1}});
     if(nm){const t0=nm==='Pedro'?.3:.9;bubble(c,x+(sd<0?160:-160),y-s*900,nm+'!',prog(lt,t0,t0+.2)*(lt<t0+1.3?1:0),{size:44});plusOne(c,x,y-s*700,prog(lt,t0+.6,t0+1.5));}});
   bubble(c,540,830,'Ei, você!',prog(lt,1.9,2.1),{size:46,bg:'#ffe9a8'});}},
// 12 — 16 anos, zero ecos
{a:28.3,b:31.3,whip:1,cam:lt=>({x:540+Math.sin(lt*2)*8,y:1350,z:kf(lt,[[0,1.0],[3,1.12]])}),
 fx:lt=>({bloom:.3,grey:.2}),
 draw:(c,lt,T)=>{schoolHall(c,T,{});const k=eo(prog(lt,0,2.8));const bump=lt>1.7?Math.sin(prog(lt,1.7,2.2)*Math.PI)*40:0;
   hero(c,{...ZERO,x:540+bump,y:lerp(1350,1950,k),s:lerp(.45,1.0,k),walk:T*5,expr:lt>1.75&&lt<2.3?'scared':'sad',lookY:.6,eco:0,tag:{label:'APAGADO'}});
   const sx=lerp(-200,1300,prog(lt,1.3,2.3));hero(c,{skin:SKINS[3],hair:HAIRS[5],hs:'short',shirt:'#3aa17e',x:sx,y:1950,s:1.05,walk:T*9,look:1,expr:'happy',eco:5230,tag:{s:.7}});},
 post:(c,lt)=>nameCard(c,lt,'???','0 ECOS · SEM NOME','#8a90a6',300)},
// 13 — Breno
{a:31.3,b:34.7,whip:-1,cam:lt=>({x:540,y:kf(lt,[[0,1500],[3.4,1330]]),z:kf(lt,[[0,1.0],[3.4,1.12]])}),
 fx:lt=>({bloom:.4}),
 draw:(c,lt,T)=>{const op=lt>.9&&lt<1.8?1:0;schoolHall(c,T,{open:op});
   crowdFront(c,1500,.42,7,T,{x0:120,x1:960,expr:'happy',arms:true,beat:2.2,seed:3});
   for(let i=0;i<5;i++){const p=(lt*1.0+i*.2)%1;nameFly(c,'BRENO!',i%2?60:1020,1250,540,1450,p,'#ff5a5a');}
   const B={...BRENO,x:540,y:2000,s:1.05,expr:'smirk',armR:lt>.8?1.9:.3,walk:lt<.8?T*6:null};
   hero(c,{...GOON1,x:250,y:1960,s:.9,expr:'smirk'});hero(c,{...GOON2,x:830,y:1960,s:.9,expr:'smirk'});
   aura(c,540,2000,1.05,'#ff5a5a',T,.55);hero(c,{...B,eco:12400,tag:{label:'FORÇA'}});
   if(op){const [hx,hy]=handPos(B);for(let k=0;k<3;k++)bolt(c,hx,hy,k%2?-100:1180,900+k*200,Math.floor(T*16)+k,'#ff5a5a',6);}},
 post:(c,lt)=>nameCard(c,lt,'BRENO','12.400 ECOS · FORÇA','#ff5a5a',290)},
// 14 — levantou no ar
{a:34.7,b:37.9,whip:1,cam:lt=>({x:560,y:kf(lt,[[0,1400],[3.2,1300]]),z:kf(lt,[[0,1.0],[3.2,1.12]]),r:Math.sin(lt*1.4)*.02}),
 fx:lt=>({bloom:.45}),
 draw:(c,lt,T)=>{schoolHall(c,T,{banner:true});crowdFront(c,1480,.42,8,T,{x0:80,x1:1000,expr:'happy',seed:9});
   const up=eo(prog(lt,.2,1.2))*330;const B={...BRENO,x:290,y:1960,s:.95,expr:'smirk',armR:2.0,look:1};aura(c,290,1960,.95,'#ff5a5a',T,.6);hero(c,{...B,eco:12400,tag:{s:.7}});
   const Z={...ZERO,x:760,y:1880-up,s:.85,expr:'scared',sweat:true,armL:1.2+Math.sin(T*12)*.5,armR:1.2+Math.cos(T*11)*.5,look:-1};
   const [hx,hy]=handPos(B);c.save();c.globalCompositeOperation='lighter';c.lineWidth=26;c.strokeStyle='rgba(255,80,80,.35)';c.beginPath();c.moveTo(hx,hy);c.quadraticCurveTo(560,1300-up,760,1600-up);c.stroke();c.restore();
   tkRings(c,760,1880-up,.85,T,'#ff5a5a');hero(c,{...Z,eco:0,tag:{s:.65}});
   crowdBack(c,2400,1.05,6,T,{phones:true});}},
// 15 — "qual é o seu nome?"
{a:37.9,b:41.1,whip:-1,cam:lt=>({x:540,y:1260,z:kf(lt,[[0,1.0],[3.2,1.1]])}),
 fx:lt=>({bloom:.3}),
 draw:(c,lt,T)=>{schoolHall(c,T,{students:false});darken(c,.25);crowdFront(c,1350,.38,7,T,{x0:60,x1:1020,expr:lt>1.7?'happyclosed':'happy',seed:4,beat:lt>1.7?4:0});
   hero(c,{...ZERO,x:1000,y:1520,s:.8,expr:'scared',sweat:true,armL:1.4,armR:1.4,look:-1});tkRings(c,1000,1520,.8,T,'#ff5a5a',.7);
   person(c,{...BRENO,x:470,y:2120,s:1.55,expr:lt>1.7?'happy':'smirk',look:1,armR:1.9});
   bubble(c,560,760,'Qual é o seu nome?',prog(lt,.15,.35)*(lt<1.65?1:0),{size:50,tail:-80});
   bubble(c,540,760,'Ah, é... você não tem.',prog(lt,1.7,1.9),{size:50,tail:-80});}},
// 16 — "então eu vou te dar um"
{a:41.1,b:44.3,cam:lt=>({x:520,y:kf(lt,[[0,1350],[3.2,1300]]),z:kf(lt,[[0,1.45],[3.2,2.2]],ei)}),
 fx:lt=>({red:.06+.08*prog(lt,1,3),bloom:.35}),
 draw:(c,lt,T)=>{schoolHall(c,T,{students:false});darken(c,.35+.3*prog(lt,0,3));const B={...BRENO,x:520,y:1900,s:1.45,expr:'smirk',look:1};aura(c,520,1900,1.45,'#ff3a3a',T,.35+.4*prog(lt,0,3));person(c,B);glowEyes(c,B,'#ff4040',prog(lt,1.8,3)*.7);}},
// 17 — "ZERO!"
{a:44.3,b:46.7,cam:lt=>lt<.75?({x:520,y:1280,z:kf(lt,[[0,1.6],[.2,1.9]],eo),r:Math.sin(lt*60)*.02}):({x:540,y:kf(lt,[[.75,1550],[2.4,1500]]),z:kf(lt,[[.75,1.35],[.8,1.15],[2.4,1.05]],eo),r:Math.sin(lt*50)*.015*(1-prog(lt,.75,1.3))}),
 fx:lt=>({flash:lt<.12?.9*(1-lt/.12):(lt>.75&&lt<.95?.6*(1-prog(lt,.75,.95)):0),ghost:lt<.5?22*(1-lt/.5):(lt>.75&&lt<1.1?18:0),bloom:.45}),
 draw:(c,lt,T)=>{if(lt<.75){schoolHall(c,T,{students:false,open:1});darken(c,.4);const B={...BRENO,x:520,y:1900,s:1.45,expr:'shock',look:1,armR:2.4};aura(c,520,1900,1.45,'#ff3a3a',T,1);person(c,B);glowEyes(c,B,'#ff4040',.8);}
   else{schoolHall(c,T,{students:false});crowdFront(c,1500,.42,8,T,{x0:60,x1:1020,expr:'shock',seed:12});lying(c,560,1960,.95,{...ZERO,expr:'scared',sweat:true,armL:.6,armR:1.8});
     for(const [ix,iy,r] of [[360,1930,.4],[760,1950,-.3],[860,1910,.9]]){c.save();c.translate(ix,iy);c.rotate(r);rr(c,-40,-30,80,60,6);fs(c,['#4aa3df','#f2b84b','#e85d4a'][Math.floor(ix)%3],5);c.restore();}
     const p=prog(lt,.75,1.5);for(let i=0;i<18;i++){c.globalAlpha=1-p;circ(c,560+(rnd(i)-.5)*1100*p,1950-rnd(i+2)*250*p,18+rnd(i)*26,'#d8d2e6',0);}c.globalAlpha=1;}},
 over:(c,lt,T)=>{const p=lt<.75?eback(prog(lt,0,.22)):1;const a=lt<.75?1:1-prog(lt,1.3,1.7);if(a<=0)return;c.save();c.globalAlpha=a;c.translate(540+(lt<.6?Math.sin(T*90)*8:0),lt<.75?960:430);const k=lt<.75?lerp(3,1,p):.55;c.scale(k,k);c.rotate(-.06);
   c.shadowColor='#ff2a3a';c.shadowBlur=60;txt(c,'ZERO',0,0,300,'#ff3a4a','#1a0508',28);c.restore();if(lt<.75)speedLines(c,540,960,T,'#ff8080',60,.5);}},
// 18 — ZE-RO! ZE-RO!
{a:46.7,b:50.1,whip:1,cam:lt=>({x:540,y:1640,z:kf(lt,[[0,1.0],[3.4,1.16]]),r:lt*.03}),
 fx:lt=>({bloom:.35,red:.05}),
 draw:(c,lt,T)=>{schoolHall(c,T,{students:false});crowdFront(c,1430,.4,9,T,{x0:20,x1:1060,expr:'happy',arms:true,beat:2,seed:21});crowdFront(c,1600,.55,7,T,{x0:-40,x1:1120,expr:'happyclosed',arms:true,beat:2,seed:33});
   lying(c,560,1960,.95,{...ZERO,expr:'sad',armL:.6,armR:1.8});ecoTag(c,700,1720,0,{s:.6,a:.8});
   for(let i=0;i<10;i++){const p=(lt*.9+i*.1)%1;nameFly(c,'ZERO',rnd(i)*1100,1250+rnd(i+3)*300,560,1800,p,'#ff5a5a');}
   crowdBack(c,2420,1.1,6,T,{phones:true,beat:2,seed:5});},
 post:(c,lt,T)=>{const b=Math.abs(Math.sin(lt*Math.PI*2));c.save();c.translate(540,290);c.scale(1+b*.12,1+b*.12);c.rotate(Math.sin(lt*3)*.05);txt(c,'ZE-RO! ZE-RO!',0,0,96,'#fff','#c0182a',16);c.restore();}},
// 19 — Luna não riu
{a:50.1,b:53.1,whip:-1,cam:lt=>({x:kf(lt,[[0,540],[3,620]]),y:kf(lt,[[0,1500],[3,1420]]),z:kf(lt,[[0,1.0],[3,1.6]],eio)}),
 fx:lt=>({bloom:.35}),
 draw:(c,lt,T)=>{schoolHall(c,T,{students:false});c.save();c.filter='grayscale(1) brightness(.6)';crowdFront(c,1700,.75,6,T,{x0:-60,x1:1140,expr:'happyclosed',arms:true,beat:2,seed:40});c.restore();darken(c,.25);
   c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(620,1300,40,620,1400,600);g.addColorStop(0,'rgba(190,160,255,.35)');g.addColorStop(1,'rgba(190,160,255,0)');c.fillStyle=g;c.fillRect(0,600,1240,1600);c.restore();
   const Lu={...LUNA,x:620,y:1860,s:.95,expr:'sad',look:-1,lookY:.5,armR:lerp(2.4,.3,eio(prog(lt,.5,1.6)))};hero(c,{...Lu,eco:37,tag:{col:'#b08cff',s:.75}});
   const [hx,hy]=handPos(Lu);c.save();c.translate(hx,hy);rr(c,-26,-50,52,96,10);fs(c,'#1d1f2e',5);rr(c,-20,-42,40,78,6);c.fillStyle='#7fd7ff';c.fill();c.restore();},
 post:(c,lt)=>nameCard(c,lt,'LUNA','37 ECOS','#b08cff',300)},
// 20 — viralizou
{a:53.1,b:56.7,whip:1,cam:lt=>({x:540,y:960,z:kf(lt,[[0,1.05],[2.3,1.1],[3.5,.4]],eio),r:kf(lt,[[2.3,0],[3.5,-.08]])}),
 fx:lt=>({bloom:.4}),
 draw:(c,lt,T)=>{c.fillStyle='#0a0a18';c.fillRect(-2600,-3600,6300,9200);
   const views=Math.pow(10,lerp(4,6.477,eio(prog(lt,.2,2.6))));
   const scr=(cc,big)=>{cc.fillStyle='#101225';cc.fillRect(-270,-540,540,1080);cc.fillStyle='#ff3b5c';cc.fillRect(-270,-540,540,90);txt(cc,'#ZERO  🔥 EM ALTA',0,-495,34,'#fff',OL,0);
     cc.save();cc.beginPath();cc.rect(-250,-430,500,420);cc.clip();cc.fillStyle='#d9d2e9';cc.fillRect(-250,-430,500,420);crowdFront(cc,-120,.22,7,T,{x0:-240,x1:240,expr:'happyclosed',seed:21});lying(cc,0,-40,.4,{...ZERO,expr:'sad',armL:.6,armR:1.8});cc.restore();
     txt(cc,fmt(views)+' views',0,50,52,'#fff',OL,0);
     if(big){const cm=['ZERO kkkkkkk 😂','ZERO ZERO ZERO','coitado do Zero','alguém sabe o nome dele?','#ZERO','ZERO 💀💀','manda pro Zero kkk'];for(let i=0;i<cm.length;i++){const y=520-((T*140+i*110)%770);if(y<120)continue;rr(cc,-240,y-40,480,76,20);cc.fillStyle='rgba(255,255,255,.08)';cc.fill();txt(cc,cm[i],0,y,34,'#fff',OL,0);}}
     for(let i=0;i<6;i++){const p=(T*.8+rnd(i))%1;cc.globalAlpha=1-p;txt(cc,'♥',200+rnd(i)*40,300-p*500,50,'#ff3b5c',OL,0);}cc.globalAlpha=1;};
   for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){if(!i&&!j)continue;bigPhone(c,540+i*760,960+j*1300,1.0,cc=>scr(cc,false));}
   bigPhone(c,540,960,1.25,cc=>scr(cc,true));}},
// 21 — queimando por dentro
{a:56.7,b:59.9,whip:-1,cam:lt=>({x:540,y:kf(lt,[[0,1300],[3.2,1450]]),z:kf(lt,[[0,1.0],[3.2,1.4]])}),
 fx:lt=>({bloom:.4+.2*prog(lt,1.6,3)}),
 draw:(c,lt,T)=>{bedroom(c,T,{power:prog(lt,2.4,3.2)*.2});const ch=lt>1.6;const Z={...ZERO,x:540,y:1830,s:1.0,expr:ch?'scared':'sad',lookY:ch?0:.7,armR:ch?1.1:1.5,armL:ch?1.2:.2,sweat:ch};
   c.save();c.globalCompositeOperation='lighter';const pg=c.createRadialGradient(560,1500,0,560,1500,500);pg.addColorStop(0,'rgba(120,200,255,.35)');pg.addColorStop(1,'rgba(120,200,255,0)');c.fillStyle=pg;c.fillRect(0,1000,1100,1000);c.restore();
   person(c,Z);if(!ch){const [hx,hy]=handPos(Z);c.save();c.translate(hx,hy);rr(c,-26,-50,52,96,10);fs(c,'#1d1f2e',5);rr(c,-20,-42,40,78,6);c.fillStyle='#bfe9ff';c.fill();c.restore();}
   if(ch)cracks(c,540,1830,1.0,'#4fd8ff',prog(lt,1.6,3.0),T);
   const notes=['ZERO kkk 😂','@zero cadê vc','ZERO ZERO ZERO','#ZERO 3M','"ZERO!" 🔥','vi o vídeo do ZERO'];for(let i=0;i<notes.length;i++){const t0=.1+i*.22;const p=prog(lt,t0,t0+.2);if(p<=0)continue;const y=700+i*112-(lt>1.6?(lt-1.6)*60:0);
     c.save();c.globalAlpha=lt>1.6?1-prog(lt,1.6,2.4):1;c.translate(lerp(1300,690,eo(p)),y);rr(c,-300,-44,600,88,22);fs(c,'rgba(255,255,255,.92)',4);txt(c,notes[i],0,2,36,'#1d1f2e',OL,0);c.restore();}}},
// 22 — o contador acorda
{a:59.9,b:62.9,cam:lt=>({x:540+Math.sin(lt*30)*prog(lt,1.5,3)*6,y:kf(lt,[[0,1250],[3,1150]]),z:kf(lt,[[0,1.3],[3,1.5]])}),
 fx:lt=>({bloom:.5+.3*prog(lt,1,3),ghost:lt>2.2?6:0}),
 draw:(c,lt,T)=>{bedroom(c,T,{power:prog(lt,.5,3)*.6});const Z={...ZERO,x:540,y:2150,s:1.55,expr:'shock',sweat:true};person(c,Z);cracks(c,540,2150,1.55,'#4fd8ff',1,T);glowEyes(c,Z,'#4fd8ff',prog(lt,1.8,3)*.8);
   const steps=[[.35,0],[1.0,1],[1.35,27],[1.7,4120],[2.05,98300],[2.4,870000]];let v=null,t0=0;for(const [tt,vv] of steps)if(lt>=tt){v=vv;t0=tt;}
   if(v!==null)ecoTag(c,540,560,v,{s:1.4,pop:lerp(1.45,1,eo(prog(lt,t0,t0+.2))),glitch:lt>2.4?lt:0,a:lt<.6?prog(lt,.35,.6):1});
   for(let i=0;i<30;i++){const p=(T*.5+rnd(i))%1;c.globalAlpha=prog(lt,.8,2)*(1-p);circ(c,rnd(i)*1080,2000-p*1500,3+rnd(i)*5,'#9fefff',0);}c.globalAlpha=1;}},
// 23 — NOME É NOME (explosão)
{a:62.9,b:65.3,cam:lt=>({x:540,y:1320,z:kf(lt,[[0,1.45],[.25,1.0],[2.4,1.08]],eo),r:Math.sin(lt*45)*.02*(1-prog(lt,0,.8))}),
 fx:lt=>({flash:lt<.25?1-lt/.25:0,ghost:lt<.5?24*(1-lt/.5):0,bloom:.75}),
 draw:(c,lt,T)=>{bedroom(c,T,{power:1});const b=-70-Math.sin(T*2)*20;const Z={...ZERO,x:540,y:1850,s:1.0,bob:b,expr:'angry',armL:.6,armR:.6};
   aura(c,540,1850+b,1.0,'#4fd8ff',T,1.3);for(let k=0;k<4;k++)bolt(c,540,1500+b,540+(rnd(k+Math.floor(T*15))-.5)*1100,1000+rnd(k*5+Math.floor(T*15))*1000,Math.floor(T*15)+k*7,'#7fe9ff',7);
   person(c,Z);glowEyes(c,Z,'#4fd8ff',1);shockRing(c,540,1600,prog(lt,0,.7),'#7fe9ff',1300);shockRing(c,540,1600,prog(lt,.2,1.0),'#ffffff',1000);
   for(let i=0;i<24;i++){const p=prog(lt,0,1.4);const a=rnd(i)*Math.PI*2,d=p*(600+rnd(i+1)*900);c.save();c.translate(540+Math.cos(a)*d,600+Math.sin(a)*d*.7+p*p*500);c.rotate(p*8+i);c.globalAlpha=1-p;c.beginPath();c.moveTo(0,-30);c.lineTo(22,20);c.lineTo(-18,14);c.closePath();fs(c,'rgba(200,240,255,.7)',3,'#9fefff');c.restore();}c.globalAlpha=1;
   ecoTag(c,540,1850+b-640,3000000,{s:1.0,pop:lerp(1.7,1,eo(prog(lt,0,.3))),label:'VOO'});},
 over:(c,lt,T)=>{if(lt<1.2)speedLines(c,540,900,T,'#bff6ff',80,.5*(1-prog(lt,0,1.2)));}},
// 24 — o raio na cidade / Áurea sente
{a:65.3,b:68.7,whip:1,cam:lt=>lt<1.7?({x:540,y:kf(lt,[[0,1300],[1.7,1000]]),z:kf(lt,[[0,1.05],[1.7,.92]])}):({x:540,y:1250,z:kf(lt,[[1.7,1.0],[3.4,1.25]])}),
 fx:lt=>({bloom:lt<1.7?.7:.45,flash:lt>1.7&&lt<1.82?.5:0}),
 draw:(c,lt,T)=>{if(lt<1.7){megaCity(c,T,{pal:'night',ground:1800,walkers:false,holo:[['ZERO','#1 EM ALTA'],['ÁUREA','148.000.000']]});
     rr(c,400,1560,280,240,8);fs(c,'#3a3460',7,'#0d0b1e');c.beginPath();c.moveTo(380,1570);c.lineTo(540,1450);c.lineTo(700,1570);c.closePath();fs(c,'#2a2450',7,'#0d0b1e');rr(c,470,1640,80,80,4);fs(c,'#bff6ff',5,'#0d0b1e');
     c.save();c.globalCompositeOperation='lighter';const w=110+Math.sin(T*30)*20;const g=c.createLinearGradient(540-w,0,540+w,0);g.addColorStop(0,'rgba(79,216,255,0)');g.addColorStop(.5,'rgba(220,250,255,.95)');g.addColorStop(1,'rgba(79,216,255,0)');c.fillStyle=g;c.fillRect(540-w,-1600,2*w,3100);
     for(let k=0;k<3;k++){c.lineWidth=12;c.strokeStyle=`rgba(127,233,255,${.5-k*.12})`;c.beginPath();c.ellipse(540,-100+k*40,300+k*220,60+k*40,0,T*2+k,T*2+k+5);c.stroke();}c.restore();
     for(let k=0;k<2;k++)bolt(c,540,-200,540+(rnd(k+Math.floor(T*12))-.5)*1200,200+rnd(k+3)*300,Math.floor(T*12)+k,'#bff6ff',6);}
   else{penthouse(c,T);c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(120,230,255,.5)';c.fillRect(980,-400,40,1900);c.restore();
     const turn=lt>2.3;hero(c,{...AUREA,x:540,y:1950,s:1.05,back:!turn,expr:'angry',look:turn?.6:0,eco:lerp(148000000,147960000,prog(lt,2.2,3.4)),tag:{s:.8,glitch:lt>2.4?lt:0,col:lt>2.4&&Math.floor(T*10)%2?'#ff4a5a':undefined}});
     if(turn)glowEyes(c,{x:540,y:1950,s:1.05,look:.6},'#ffc83d',.5);}}},
// 25 — "E aí, ZERO!"
{a:68.7,b:71.7,whip:1,cam:lt=>({x:540,y:kf(lt,[[0,1350],[3,1300]]),z:kf(lt,[[0,1.0],[1.4,1.05],[1.5,1.2],[3,1.25]],eo),r:lt>1.45?Math.sin(lt*50)*.015*(1-prog(lt,1.45,2)):0}),
 fx:lt=>({flash:lt>1.45&&lt<1.6?.6:0,ghost:lt>1.45&&lt<1.8?12:0,bloom:.45}),
 draw:(c,lt,T)=>{schoolHall(c,T,{open:lt>1.45&&lt<2.1?1:0});crowdFront(c,1420,.38,7,T,{x0:120,x1:960,expr:lt>1.5?'shock':'happy',seed:61});
   const pushed=lt>1.5?eo(prog(lt,1.5,1.9))*-120:0;hero(c,{...BRENO,x:330+pushed,y:1950,s:1.0,expr:lt>1.5?'shock':'smirk',sweat:lt>1.5,look:1,armR:lt<1.4?1.3:.4,eco:12400,tag:{s:.7}});
   bubble(c,380,900,'E aí, ZERO!',prog(lt,.2,.4)*(lt<1.6?1:0),{size:54,tail:-40});
   nameFly(c,'ZERO',380,900,760,1600,prog(lt,.7,1.45),'#4fd8ff');
   const Z={...ZERO,x:760,y:1950,s:1.0,expr:'neutral',look:-1};if(lt>1.45)aura(c,760,1950,1.0,'#4fd8ff',T,.5);hero(c,{...Z,eco:lt>1.45?3000001:3000000,tag:{label:'VOO',pop:lt>1.45?lerp(1.6,1,eo(prog(lt,1.45,1.7))):1}});
   if(lt>1.45)glowEyes(c,Z,'#4fd8ff',.7);plusOne(c,760,1250,prog(lt,1.45,2.4));shockRing(c,760,1700,prog(lt,1.45,2.1),'#7fe9ff',1100);}},
// 26 — "pode falar de novo"
{a:71.7,b:74.3,cam:lt=>({x:540,y:1450,z:kf(lt,[[0,1.0],[2.5,1.3]])}),
 fx:lt=>({bloom:.55,black:lt>2.45?1:0}),
 draw:(c,lt,T)=>{schoolHall(c,T,{students:false});darken(c,.6);const Z={...ZERO,x:540,y:2400,s:2.2,expr:lt>1.2?'smirk':'neutral',look:0};
   c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(540,1450,100,540,1450,800);g.addColorStop(0,'rgba(79,216,255,.25)');g.addColorStop(1,'rgba(79,216,255,0)');c.fillStyle=g;c.fillRect(-300,500,1700,1900);c.restore();
   person(c,Z);glowEyes(c,Z,'#4fd8ff',.4+.6*prog(lt,0,2.2));}},
// 27 — preto
{a:74.3,b:75.6,cam:lt=>({x:540,y:960,z:1}),fx:lt=>({black:1}),draw:(c)=>{c.fillStyle='#000';c.fillRect(-1600,-1600,4300,4800);}}
);
