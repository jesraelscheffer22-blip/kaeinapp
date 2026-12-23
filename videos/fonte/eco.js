// ===== ECO — série: sistema, personagens e cenários =====
const fmt=n=>Math.floor(n).toLocaleString('pt-BR');
const TIERS=[[0,'APAGADO','#8a90a6'],[100,'FAÍSCA','#ffe066'],[10000,'FORÇA','#ff5a5a'],[1e6,'VOO','#4fd8ff'],[1e8,'LENDA','#ffc83d']];
function tierOf(n){let r=TIERS[0];for(const k of TIERS)if(n>=k[0])r=k;return r;}
function hexA(h,a){const n=parseInt(h.slice(1),16);return `rgba(${n>>16},${(n>>8)&255},${n&255},${a})`;}
const SKINS=['#f2c29b','#e8b48c','#c98b5e','#8d5a3b','#f5d0b0','#a86f4c'];
const HAIRS=['#1f1a1a','#4a2f22','#c9892e','#7a4a2a','#2a1a14','#e0b04a','#3a2418','#5a3a8a'];
const SHIRTS=['#4aa3df','#e85d4a','#3aa17e','#f2b84b','#8a6bd1','#e86fa0','#5b6b8a','#f08a4b','#2f9fb0'];
const HSS=['spiky','short','long','bun','short','spiky','long'];

// --- characters ---
const ZERO={skin:'#e8b48c',hair:'#1c1a24',hs:'spiky',shirt:'#5b6275',pants:'#2b2f3d',iris:'#8a90a0'};
const BRENO={skin:'#f2c29b',hair:'#e0b04a',hs:'short',shirt:'#c0392b',pants:'#2a2f45',iris:'#3b82c4'};
const LUNA={skin:'#f5d0b0',hair:'#2d1b4e',hs:'long',shirt:'#ffd166',pants:'#3a3f6b',iris:'#8b5cf6'};
const AUREA={skin:'#f2c29b',hair:'#fff1b8',hs:'long',shirt:'#fff7e0',pants:'#e0b84a',iris:'#f5b700'};
const LEO={skin:'#c98b5e',hair:'#2a1a14',hs:'spiky',shirt:'#ff7a1a',pants:'#1f2f5a',iris:'#ffb020'};
const TONHO={skin:'#8d5a3b',hair:'#ddd',hs:'bald',shirt:'#3aa17e',pants:'#4a4a5a',mustache:true};
const OLD={skin:'#e8b48c',hair:'#ccc',hs:'bald',shirt:'#8a7f6a',pants:'#4a4a4a',glasses:true};
const NEIDE={skin:'#c98b5e',hair:'#3a2418',hs:'bun',shirt:'#6d8fb0',pants:'#3d4f7a'};
const GOON1={skin:'#c98b5e',hair:'#1f1a1a',hs:'spiky',shirt:'#7a1f2a',pants:'#22263a'};
const GOON2={skin:'#f5d0b0',hair:'#7a4a2a',hs:'short',shirt:'#7a1f2a',pants:'#22263a'};

// generic person with eco tag
function hero(c,o){person(c,o);if(o.eco!==undefined){const s=o.s||1;ecoTag(c,o.x,(o.y||0)+(o.bob||0)-(o.tagDy||600)*s,o.eco,Object.assign({s:Math.max(.55,s)},o.tag||{}));}}
function ecoTag(c,x,y,val,o={}){const s=(o.s||1)*(o.pop||1),tr=tierOf(val),col=o.col||tr[2];c.save();c.translate(x,y);c.scale(s,s);c.globalAlpha=o.a===undefined?1:o.a;
  let str=o.text||fmt(val);if(o.glitch){str=str.split('').map((ch,i)=>/[0-9]/.test(ch)&&rnd(i*7+Math.floor(o.glitch*40))>.45?String(Math.floor(rnd(i+o.glitch*99)*10)):ch).join('');}
  c.font='700 58px Fredoka';const w=c.measureText(str).width+120;
  if(val>0||o.col){c.shadowColor=col;c.shadowBlur=40;}
  rr(c,-w/2,-42,w,84,42);fs(c,'rgba(12,14,32,.88)',6,col);c.shadowBlur=0;
  c.lineWidth=5;c.strokeStyle=col;for(let k=0;k<3;k++){c.beginPath();c.arc(-w/2+40,0,8+k*9,-.9,.9);c.stroke();}
  circ(c,-w/2+38,0,7,col,0);
  txt(c,str,20,3,58,'#fff',OL,0);
  if(o.label)txt(c,o.label,0,72,34,col,OL,9);
  c.restore();}
function plusOne(c,x,y,p,col='#4fd8ff',t='+1'){if(p<=0||p>=1)return;c.save();c.globalAlpha=Math.sin(p*Math.PI);c.translate(x,y-p*160);const k=eback(clamp(p*3));c.scale(k,k);c.shadowColor=col;c.shadowBlur=30;txt(c,t,0,0,70,col,OL,12);c.restore();}
// name letters flying from (x1,y1) to (x2,y2)
function nameFly(c,word,x1,y1,x2,y2,p,col){if(p<=0||p>=1.05)return;const n=word.length;for(let i=0;i<n;i++){const q=clamp(p*1.4-i*.08);if(q<=0||q>=1)continue;const e=eio(q);
  const x=lerp(x1,x2,e)+(i-n/2)*46*(1-e),y=lerp(y1,y2,e)-Math.sin(e*Math.PI)*180;c.save();c.translate(x,y);c.rotate((1-e)*(i%2?.3:-.3));c.scale(1-e*.6,1-e*.6);c.shadowColor=col;c.shadowBlur=30;txt(c,word[i],0,0,74,'#fff',col,10);c.restore();}}

// aura around a standing person
function aura(c,x,y,s,col,t,k=1){c.save();c.translate(x,y);c.scale(s,s);c.globalCompositeOperation='lighter';
  const g=c.createRadialGradient(0,-300,30,0,-300,480);g.addColorStop(0,hexA(col,.5*k));g.addColorStop(1,hexA(col,0));c.fillStyle=g;c.fillRect(-520,-820,1040,1060);
  for(let L=0;L<3;L++){c.beginPath();const N=26,rx=175+L*38,ry=520+L*70;
    for(let i=0;i<=N;i++){const u=i/N,th=Math.PI+u*Math.PI;const sp=i%2?1:1+.22*(.6+.4*Math.sin(t*14+i*1.7+L));const xx=Math.cos(th)*rx*sp,yy=-260+Math.sin(th)*ry*sp;if(!i)c.moveTo(xx,yy);else c.lineTo(xx,yy);}
    c.lineTo(rx*.8,40);c.lineTo(-rx*.8,40);c.closePath();c.fillStyle=hexA(col,(.2-L*.05)*k);c.fill();}
  for(let i=0;i<30;i++){const p=(t*.9+rnd(i))%1;c.globalAlpha=Math.sin(p*Math.PI)*k;circ(c,(rnd(i+3)-.5)*360+Math.sin(t*3+i)*20,-p*820,5+rnd(i+5)*9,col,0);}
  c.restore();}
function bolt(c,x1,y1,x2,y2,seed,col,w=10){const pts=[[x1,y1]];const n=10,dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l;
  for(let i=1;i<n;i++){const o=(rnd(seed+i)-.5)*l*.22;pts.push([x1+dx*i/n+nx*o,y1+dy*i/n+ny*o]);}pts.push([x2,y2]);
  c.save();c.globalCompositeOperation='lighter';c.lineCap='round';c.lineJoin='round';
  for(const [lw,cl] of [[w*3,hexA(col,.25)],[w,col],[w*.35,'#ffffff']]){c.lineWidth=lw;c.strokeStyle=cl;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();}c.restore();}
function shockRing(c,x,y,p,col,R=900){if(p<=0||p>=1)return;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=1-p;c.lineWidth=60*(1-p)+4;c.strokeStyle=col;c.beginPath();c.ellipse(x,y,R*eo(p),R*eo(p)*.45,0,0,7);c.stroke();c.restore();}
function glowEyes(c,o,col,k=1){const s=o.s||1;c.save();c.globalCompositeOperation='lighter';
  for(const sd of[-1,1]){const x=o.x+s*(sd*38+(o.look||0)*9),y=(o.y||0)+(o.bob||0)+s*(-403);
    const g=c.createRadialGradient(x,y,0,x,y,90*s);g.addColorStop(0,hexA(col,.95*k));g.addColorStop(.25,hexA(col,.5*k));g.addColorStop(1,hexA(col,0));c.fillStyle=g;c.fillRect(x-90*s,y-90*s,180*s,180*s);
    c.globalAlpha=k;c.fillStyle='#fff';c.beginPath();c.ellipse(x,y,16*s,20*s,0,0,7);c.fill();
    c.strokeStyle=hexA(col,.8*k);c.lineWidth=5*s;c.beginPath();c.moveTo(x-110*s,y);c.lineTo(x+110*s,y);c.stroke();c.globalAlpha=1;}
  c.restore();}
function cracks(c,x,y,s,col,k,t){c.save();c.translate(x,y);c.scale(s,s);c.globalCompositeOperation='lighter';c.lineCap='round';
  for(let i=0;i<9;i++){const a=rnd(i)*Math.PI*2;let px=0,py=-230;c.beginPath();c.moveTo(px,py);const L=(60+rnd(i+2)*120)*k;for(let j=1;j<=4;j++){px+=Math.cos(a+(rnd(i*5+j)-.5))*L/4;py+=Math.sin(a+(rnd(i*5+j)-.5))*L/4;c.lineTo(px,py);}
    c.lineWidth=14;c.strokeStyle=hexA(col,.35);c.stroke();c.lineWidth=5;c.strokeStyle='#e8fbff';c.stroke();}
  const g=c.createRadialGradient(0,-230,0,0,-230,150*k);g.addColorStop(0,hexA(col,.9));g.addColorStop(1,hexA(col,0));c.fillStyle=g;c.fillRect(-160,-390,320,320);c.restore();}
function speedLines(c,cx,cy,t,col='#fff',n=60,a=.5){c.save();c.globalAlpha=a;c.strokeStyle=col;for(let i=0;i<n;i++){const an=rnd(i*3+Math.floor(t*20))*Math.PI*2,r0=420+rnd(i+Math.floor(t*20))*260;c.lineWidth=3+rnd(i)*8;c.beginPath();c.moveTo(cx+Math.cos(an)*r0,cy+Math.sin(an)*r0);c.lineTo(cx+Math.cos(an)*1500,cy+Math.sin(an)*1500);c.stroke();}c.restore();}
function bubble(c,x,y,text,p,o={}){if(p<=0)return;const k=eback(clamp(p));c.save();c.translate(x,y);c.scale(k,k);if(o.rot)c.rotate(o.rot);c.font=`700 ${o.size||54}px Fredoka`;const w=c.measureText(text).width+90,h=(o.size||54)*1.9;
  rr(c,-w/2,-h/2,w,h,h/2);fs(c,o.bg||'#fff',7);c.beginPath();const tx=o.tail||0;c.moveTo(tx-20,h/2-4);c.lineTo(tx+(o.tdx||-30),h/2+46);c.lineTo(tx+24,h/2-4);c.closePath();fs(c,o.bg||'#fff',7);
  rr(c,-w/2+4,-h/2+4,w-8,h-8,h/2);c.fillStyle=o.bg||'#fff';c.fill();txt(c,text,0,4,o.size||54,o.col||OL,OL,0);c.restore();}
function hud(c,x,y,w,h,col,p){if(p<=0)return;const k=eo(p);c.save();c.translate(x,y);c.scale(1,k);c.shadowColor=col;c.shadowBlur=30;rr(c,-w/2,-h/2,w,h,18);c.fillStyle='rgba(8,12,30,.78)';c.fill();c.lineWidth=4;c.strokeStyle=col;c.stroke();c.shadowBlur=0;
  c.lineWidth=10;for(const [sx,sy] of [[-1,-1],[1,-1],[-1,1],[1,1]]){c.beginPath();c.moveTo(sx*w/2,sy*(h/2-30));c.lineTo(sx*w/2,sy*h/2);c.lineTo(sx*(w/2-30),sy*h/2);c.stroke();}
  c.globalAlpha=.08;c.fillStyle=col;for(let yy=-h/2;yy<h/2;yy+=8)c.fillRect(-w/2,yy,w,3);c.restore();}
function tierHud(c,lt,need,name,col,y=250){const p=prog(lt,.05,.35);if(p<=0)return;hud(c,540,y,760,190,col,p);if(p<.6)return;c.save();c.globalAlpha=prog(lt,.25,.45);
  txt(c,'SISTEMA DE ECO',540,y-52,32,'#ffffff',OL,0);txt(c,need+' ECOS',380,y+28,58,'#fff',OL,10);txt(c,'→',590,y+28,58,col,OL,0);txt(c,name,760,y+28,62,col,OL,10);c.restore();}
function nameCard(c,lt,name,sub,col,y=330){const p=eback(prog(lt,.1,.4));if(p<=0)return;c.save();c.translate(540,y);c.rotate(-.04);c.scale(p,p);
  rr(c,-360,-90,720,180,26);c.shadowColor=col;c.shadowBlur=40;fs(c,'#12142a',8,col);c.shadowBlur=0;txt(c,name,0,-14,96,'#fff',OL,12);txt(c,sub,0,58,36,col,OL,0);c.restore();}
function phoneHand(c,x,y,s,flash,t){c.save();c.translate(x,y);c.scale(s,s);rr(c,-40,-80,80,150,14);fs(c,'#1d1f2e',6);rr(c,-32,-70,64,120,8);fs(c,'#7fd7ff',0);
  if(flash){c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(0,-60,0,0,-60,160);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(-160,-220,320,320);c.restore();}
  circ(c,0,90,40,'#e8b48c',6);c.restore();}

// ===== crowds =====
function crowdFront(c,y,s,n,t,o={}){const x0=o.x0===undefined?-60:o.x0,x1=o.x1===undefined?1140:o.x1;
  for(let i=0;i<n;i++){const sd=i+(o.seed||0);const x=lerp(x0,x1,(i+.5)/n)+(rnd(sd*3)-.5)*40;const beat=o.beat?Math.max(0,Math.sin((t+rnd(sd))*o.beat*Math.PI)):0;
    person(c,{x,y:y+(rnd(sd*5)-.5)*30-beat*20,s:s*(.9+rnd(sd*7)*.2),skin:SKINS[Math.floor(rnd(sd*11)*6)],hair:HAIRS[Math.floor(rnd(sd*13)*8)],hs:HSS[Math.floor(rnd(sd*17)*7)],shirt:SHIRTS[Math.floor(rnd(sd*19)*9)],pants:'#33395a',
      expr:o.expr||'happy',look:(rnd(sd*23)-.5)*2,armL:o.arms?.3+beat*2.2:.15,armR:o.arms?.3+beat*2.4:.15,blink:o.blink&&rnd(sd)>.5,grey:o.grey||0});
    if(o.tags){ecoTag(c,x,y-600*s,Math.floor(rnd(sd*29)*900+20),{s:s*.8});}}}
function crowdBack(c,y,s,n,t,o={}){for(let i=0;i<n;i++){const sd=i+(o.seed||0)+50;const x=lerp(-80,1160,(i+.5)/n)+(rnd(sd*3)-.5)*50;const beat=o.beat?Math.max(0,Math.sin((t+rnd(sd))*o.beat*Math.PI)):0;
    person(c,{x,y:y+(rnd(sd*5)-.5)*40-beat*18,s:s*(.9+rnd(sd*7)*.2),skin:SKINS[Math.floor(rnd(sd*11)*6)],hair:HAIRS[Math.floor(rnd(sd*13)*8)],hs:HSS[Math.floor(rnd(sd*17)*7)],shirt:SHIRTS[Math.floor(rnd(sd*19)*9)],back:true,armL:o.arms?.3+beat*2.3:.15,armR:o.phones?2.5:(o.arms?.3+beat*2.1:.15)});
    if(o.phones&&rnd(sd*31)>.35){const px=x+s*150,py=y-s*560;phoneHand(c,px,py,s*1.1,rnd(sd+Math.floor(t*6))>.8,t);}}}
// tiny walking silhouettes with eco dots (street level)
function walkers(c,y,t,n,s=.32,o={}){for(let i=0;i<n;i++){const sp=(rnd(i*3)>.5?1:-1)*(40+rnd(i)*50);const x=((rnd(i*7)*1800+t*sp)%1800+1800)%1800-360;
  person(c,{x,y:y+rnd(i*5)*40,s:s*(.9+rnd(i)*.2),skin:SKINS[i%6],hair:HAIRS[i%8],hs:HSS[i%7],shirt:SHIRTS[i%9],pants:'#2f3450',walk:t*6+i,look:sp>0?1:-1,grey:o.grey||0});
  if(o.tags!==false){const v=Math.floor(rnd(i*13)*rnd(i*17)*30000);ecoTag(c,x,y+rnd(i*5)*40-600*s,v,{s:s*.9});}}}

// ===== mega city =====
const PAL={
 night:{sky:['#060920','#191450','#4b2a78'],far:'#1a1740',mid:['#211d4e','#28245c','#1d2858'],near:['#2c2858','#352c64'],win:['#ffd27a','#7fe7ff','#ff8ad8'],lit:.5,street:'#16142c',fog:'rgba(130,90,220,.28)',stars:1,ol:'#0d0b1e'},
 dusk:{sky:['#1b1d4a','#7b3f8f','#ff9a6b'],far:'#5a3a7a',mid:['#45336d','#3d3878','#523874'],near:['#3a2f60','#45336b'],win:['#ffe0a0','#ffd27a','#ffb0d0'],lit:.38,street:'#2a2140',fog:'rgba(255,150,120,.25)',stars:.35,ol:'#1d1533'},
 day:{sky:['#4aa8f5','#8fd0ff','#ffe6c4'],far:'#a9c3e6',mid:['#86a6d6','#93b2de','#a9bde6'],near:['#f4a6a0','#9bd2c8','#f7d488','#b7a6e8','#a7c7ef'],win:['#e3f5ff','#c4e6ff','#ffffff'],lit:0,street:'#565a70',fog:'rgba(255,255,255,.28)',stars:0,ol:OL}};
function megaCity(c,t,o={}){const P=PAL[o.pal||'night'],G=o.ground||1700,par=o.par||0,night=o.pal!=='day';
  const lay=(d,fn)=>{c.save();c.translate(-par*d,0);fn();c.restore();};
  const g=c.createLinearGradient(0,-600,0,G);g.addColorStop(0,P.sky[0]);g.addColorStop(.6,P.sky[1]);g.addColorStop(1,P.sky[2]);c.fillStyle=g;c.fillRect(-1600,-1600,4300,G+1600);
  if(P.stars)for(let i=0;i<140;i++){c.globalAlpha=P.stars*(.4+.6*Math.abs(Math.sin(t*1.3+i)));circ(c,rnd(i)*2600-760,rnd(i+9)*1100-400,1.5+rnd(i+4)*2.5,'#fff',0);}c.globalAlpha=1;
  lay(.05,()=>{const mx=o.moonX||820,my=o.moonY||330;const mg=c.createRadialGradient(mx,my,40,mx,my,420);mg.addColorStop(0,night?'rgba(255,240,220,.55)':'rgba(255,250,220,.9)');mg.addColorStop(1,'rgba(255,240,220,0)');c.fillStyle=mg;c.fillRect(mx-420,my-420,840,840);
    circ(c,mx,my,night?105:120,night?'#fff4dc':'#fff8e0',0);if(night){c.globalAlpha=.12;circ(c,mx-30,my-20,26,'#b9a98a',0);circ(c,mx+35,my+30,18,'#b9a98a',0);c.globalAlpha=1;}});
  for(let i=0;i<7;i++){const x=((rnd(i)*2600+t*(10+rnd(i+1)*14))%2800)-900,y=120+rnd(i+2)*620;c.globalAlpha=night?.16:.85;c.fillStyle=night?'#b9a8ff':'#fff';
    c.beginPath();c.ellipse(x,y,170,46,0,0,7);c.ellipse(x+90,y-30,110,50,0,0,7);c.ellipse(x-80,y-14,90,40,0,0,7);c.fill();}c.globalAlpha=1;
  // far skyline
  lay(.15,()=>{let x=-1000,i=0;while(x<2300){const w=60+rnd(i)*110,h=240+rnd(i+1)*520;c.fillStyle=P.far;c.fillRect(x,G-200-h,w,h+200);
      if(rnd(i+5)>.6){c.fillRect(x+w/2-3,G-200-h-90,6,90);if(Math.sin(t*3+i)>0){circ(c,x+w/2,G-200-h-92,6,'#ff4a5a',0);}}
      if(night)for(let yy=G-190-h;yy<G-210;yy+=20)for(let xx=x+8;xx<x+w-8;xx+=16){if(rnd(xx*.13+yy*.71)<P.lit*.7){c.fillStyle=P.win[Math.floor(rnd(xx+yy)*3)];c.globalAlpha=.55+.45*Math.sin(t*.7+xx);c.fillRect(xx,yy,6,9);c.globalAlpha=1;}}
      x+=w+4;i++;}});
  // haze
  const hz=c.createLinearGradient(0,G-700,0,G-150);hz.addColorStop(0,'rgba(0,0,0,0)');hz.addColorStop(1,P.fog);c.fillStyle=hz;c.fillRect(-1600,G-700,4300,560);
  // flying cars (far)
  lay(.3,()=>{for(let i=0;i<9;i++){const v=(rnd(i)>.5?1:-1)*(120+rnd(i+3)*160);const x=((rnd(i*7)*2600+t*v)%2600+2600)%2600-800,y=G-1250+rnd(i*5)*420;
    const tr=c.createLinearGradient(x,0,x-v*.9,0);tr.addColorStop(0,night?'rgba(127,231,255,.6)':'rgba(255,255,255,.7)');tr.addColorStop(1,'rgba(127,231,255,0)');c.fillStyle=tr;c.fillRect(Math.min(x,x-v*.9),y-3,Math.abs(v*.9),6);
    rr(c,x-26,y-10,52,20,10);fs(c,night?'#cfd6ff':'#4a5578',3,P.ol);circ(c,x+(v>0?24:-24),y,5,'#fff6c0',0);}});
  // mid towers with holograms
  lay(.35,()=>{const holo=o.holo||[['ÁUREA','148.000.000'],['LÉO','2.381.200'],['MC VULTO','912.040']];let x=-900,i=0;
    while(x<2300){const w=150+rnd(i+20)*120,h=650+rnd(i+21)*700,y0=G-120-h;const col=P.mid[i%3];
      const tg=c.createLinearGradient(0,y0,0,G);tg.addColorStop(0,col);tg.addColorStop(1,night?'#100e26':col);c.fillStyle=tg;
      c.beginPath();c.moveTo(x,G);c.lineTo(x,y0+30);c.lineTo(x+w*.5,y0-(rnd(i+22)>.5?60:0));c.lineTo(x+w,y0+30);c.lineTo(x+w,G);c.closePath();c.fill();
      if(!night){c.lineWidth=4;c.strokeStyle='rgba(42,33,53,.35)';c.stroke();}
      for(let yy=y0+60;yy<G-140;yy+=34)for(let xx=x+14;xx<x+w-18;xx+=26){const on=night?rnd(xx*.31+yy*.17+Math.floor(t*.2+i))<P.lit:true;c.fillStyle=on?P.win[Math.floor(rnd(xx*3+yy)*3)]:'rgba(0,0,0,.25)';c.globalAlpha=night?(on?.85:1):.5;c.fillRect(xx,yy,14,20);}c.globalAlpha=1;
      if(i%3===1&&o.holo!==false){const hh=holo[Math.floor(i/3)%holo.length];const hy=y0+170,hw=w-24;c.save();c.globalCompositeOperation='lighter';
        const fl=.75+.25*Math.sin(t*20+i)*(rnd(Math.floor(t*8)+i)>.9?1:0);c.globalAlpha=fl;rr(c,x+12,hy,hw,130,10);c.fillStyle='rgba(60,200,255,.18)';c.fill();c.lineWidth=4;c.strokeStyle='#5fe0ff';c.stroke();
        txt(c,hh[0],x+w/2,hy+44,Math.min(40,hw/5.5),'#bff4ff',OL,0);txt(c,hh[1],x+w/2,hy+96,Math.min(32,hw/7),'#ffe066',OL,0);c.restore();}
      if(night&&Math.sin(t*2.4+i*1.3)>.2)circ(c,x+w/2,y0-(rnd(i+22)>.5?64:4),7,'#ff4a5a',0);
      x+=w+30+rnd(i+23)*60;i++;}});
  // monorail
  if(o.rail!==false)lay(.55,()=>{const ry=G-430;c.fillStyle=night?'#2a2650':'#6f7fa8';c.fillRect(-1600,ry,4300,22);for(let x=-1600;x<2700;x+=380){c.fillRect(x,ry,26,430);}
    const tx=((t*520)%5200)-2200;rr(c,tx,ry-64,900,62,22);fs(c,night?'#d6dcff':'#eef2ff',5,P.ol);for(let k=0;k<12;k++){rr(c,tx+30+k*72,ry-52,50,26,6);c.fillStyle=night?'#ffe7a8':'#8fc6ef';c.fill();}});
  // near buildings
  if(o.near!==false)lay(.8,()=>{for(const side of[-1,1]){for(let k=0;k<2;k++){const bw=380,bx=side<0?-420-k*420:1120+k*420,bh=1500+k*200,by=G-bh;const col=P.near[(k+(side>0?1:0))%P.near.length];
      rr(c,bx,by,bw,bh+40,6);fs(c,col,8,P.ol);
      for(let yy=by+80;yy<G-120;yy+=130)for(let xx=bx+40;xx<bx+bw-60;xx+=110){rr(c,xx,yy,70,90,6);const on=night&&rnd(xx+yy)<.55;fs(c,on?P.win[Math.floor(rnd(xx*7+yy)*3)]:(night?'#1b1838':'#cfe9ff'),5,P.ol);if(!night){c.fillStyle='rgba(255,255,255,.6)';c.fillRect(xx+8,yy+8,12,60);}}
      if(k===0){const nx=side<0?bx+bw-30:bx+30,txtn=side<0?'ECO':'NOMES';c.save();c.globalCompositeOperation=night?'lighter':'source-over';const on=rnd(Math.floor(t*7)+side)>.08;
        rr(c,nx-34,by+260,68,90*txtn.length+30,14);fs(c,night?'rgba(255,60,160,.25)':'#e85d8a',5,night?'#ff5fb0':P.ol);c.globalAlpha=on?1:.3;
        for(let q=0;q<txtn.length;q++)txt(c,txtn[q],nx,by+320+q*90,64,night?'#ffd6f0':'#fff',night?'#ff3ea0':OL,night?6:8);c.restore();}}}});
  if(o.street===false)return;
  // street
  c.fillStyle=P.street;c.fillRect(-1600,G,4300,1200);c.fillStyle=night?'#2a2648':'#8b8fa3';c.fillRect(-1600,G,4300,70);c.lineWidth=6;c.strokeStyle=P.ol;c.beginPath();c.moveTo(-1600,G);c.lineTo(2700,G);c.stroke();
  c.fillStyle=night?'rgba(255,230,150,.5)':'#f5f0e0';for(let x=-1600+((-t*400)%260);x<2700;x+=260)c.fillRect(x,G+250,130,14);
  if(night){for(let i=0;i<6;i++){const x=rnd(i)*1400-150;const rg=c.createLinearGradient(0,G+80,0,G+600);rg.addColorStop(0,hexA(['#ff8ad8','#7fe7ff','#ffd27a'][i%3],.35));rg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=rg;c.fillRect(x,G+80,40+rnd(i+1)*60,520);}}
  for(let i=0;i<4;i++){const v=(i%2?1:-1)*(700+i*120);const x=((rnd(i)*3000+t*v)%3000+3000)%3000-900,y=G+160+(i%2)*170;rr(c,x-120,y-50,240,80,24);fs(c,SHIRTS[i*2%9],6,P.ol);rr(c,x-70,y-86,140,50,18);fs(c,night?'#28305a':'#bfe4ff',5,P.ol);
    circ(c,x-80,y+30,22,'#222',5);circ(c,x+80,y+30,22,'#222',5);if(night){c.save();c.globalCompositeOperation='lighter';const hx=x+(v>0?120:-120);const hg=c.createRadialGradient(hx,y-10,0,hx,y-10,160);hg.addColorStop(0,'rgba(255,245,200,.8)');hg.addColorStop(1,'rgba(255,245,200,0)');c.fillStyle=hg;c.fillRect(hx-160,y-170,320,320);c.restore();}}
  if(o.walkers!==false)walkers(c,G+20,t,o.nw||12,.3,{tags:o.tags});
  for(const lx of [80,1000]){rr(c,lx-9,G-560,18,600,6);fs(c,night?'#3a3660':'#4a4f66',5,P.ol);rr(c,lx-50,G-580,100,28,12);fs(c,night?'#3a3660':'#4a4f66',5,P.ol);
    if(night){c.save();c.globalCompositeOperation='lighter';const lg=c.createRadialGradient(lx,G-560,10,lx,G-500,420);lg.addColorStop(0,'rgba(255,220,150,.55)');lg.addColorStop(1,'rgba(255,220,150,0)');c.fillStyle=lg;c.fillRect(lx-420,G-980,840,900);c.restore();}}
  for(let i=0;i<40;i++){const p=(t*.15+rnd(i))%1;c.globalAlpha=Math.sin(p*Math.PI)*.6;circ(c,rnd(i+1)*1300-110,G-p*900,2+rnd(i)*3,night?'#c8b8ff':'#fff',0);}c.globalAlpha=1;}

// ===== stadium (hook) =====
function stadium(c,t,flash=0){const g=c.createLinearGradient(0,-400,0,1300);g.addColorStop(0,'#04040e');g.addColorStop(1,'#1d1240');c.fillStyle=g;c.fillRect(-1600,-1600,4300,4800);
  for(const [x,y] of [[-120,60],[1200,60],[200,-120],[880,-120]]){c.save();c.globalCompositeOperation='lighter';const on=.7+.3*Math.sin(t*9+x);
    const bg=c.createLinearGradient(x,y,540,1500);bg.addColorStop(0,`rgba(220,230,255,${.35*on})`);bg.addColorStop(1,'rgba(220,230,255,0)');c.fillStyle=bg;c.beginPath();c.moveTo(x-40,y);c.lineTo(x+40,y);c.lineTo(540+260,1700);c.lineTo(540-260,1700);c.closePath();c.fill();
    const fg=c.createRadialGradient(x,y,0,x,y,160);fg.addColorStop(0,'rgba(255,255,255,1)');fg.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=fg;c.fillRect(x-160,y-160,320,320);c.restore();}
  // tiers of crowd dots + phone lights
  for(let r=0;r<16;r++){const y=420+r*58,n=34+r*2;for(let i=0;i<n;i++){const x=-200+i*(1480/n)+(r%2)*12;const b=Math.sin(t*9+i*.7+r)*5;circ(c,x,y+b,10+r*.7,['#3a2d6b','#4a3a80','#2f2860'][(i+r)%3],0);
      if(rnd(i*31+r*7+Math.floor(t*5))>.93){c.save();c.globalCompositeOperation='lighter';circ(c,x,y+b-14,5,'#fff',0);c.restore();}}}
  // big screen
  rr(c,240,-40,600,330,16);fs(c,'#0a0a1a',10,'#333a66');c.save();c.globalCompositeOperation='lighter';rr(c,260,-20,560,290,8);c.fillStyle='rgba(255,140,40,.25)';c.fill();c.restore();
  // stage
  c.fillStyle='#1b1838';c.beginPath();c.moveTo(-200,1560);c.lineTo(1280,1560);c.lineTo(1400,2400);c.lineTo(-320,2400);c.closePath();c.fill();c.fillStyle='#ff7a1a';c.fillRect(-200,1556,1480,10);
  if(flash){c.fillStyle=`rgba(255,240,220,${flash})`;c.fillRect(-1600,-1600,4300,4800);}}

// ===== orphanage at night (rain) =====
function orphanage(c,t,o={}){const fl=o.flash||0;const g=c.createLinearGradient(0,-400,0,1700);g.addColorStop(0,'#03050d');g.addColorStop(1,'#16203a');c.fillStyle=g;c.fillRect(-1600,-1600,4300,4800);
  if(fl>0){c.fillStyle=`rgba(190,210,255,${fl*.8})`;c.fillRect(-1600,-1600,4300,4800);bolt(c,180,-300,330,420,Math.floor(t),'#cfe0ff',8);}
  c.fillStyle='#0b1022';let x=-900,i=0;while(x<2200){const w=90+rnd(i)*120,h=200+rnd(i+1)*380;c.fillRect(x,1000-h,w,h+400);x+=w+6;i++;}
  // facade
  rr(c,40,180,1000,1500,6);fs(c,'#5a3a36',8,'#140c10');c.save();c.beginPath();c.rect(40,180,1000,1500);c.clip();c.strokeStyle='rgba(0,0,0,.28)';c.lineWidth=3;for(let yy=200;yy<1680;yy+=34){c.beginPath();c.moveTo(40,yy);c.lineTo(1040,yy);c.stroke();for(let xx=40+((yy/34)%2)*40;xx<1040;xx+=80){c.beginPath();c.moveTo(xx,yy);c.lineTo(xx,yy+34);c.stroke();}}c.restore();
  c.beginPath();c.moveTo(0,200);c.lineTo(540,-60);c.lineTo(1080,200);c.closePath();fs(c,'#3a2226',8,'#140c10');
  rr(c,330,240,420,90,10);fs(c,'#e8dcc0',6,'#140c10');txt(c,'LAR ESPERANÇA',540,288,46,'#3a2226',OL,0);
  for(const [wx,wy] of [[120,420],[760,420],[120,860],[760,860]]){rr(c,wx,wy,200,260,[100,100,6,6]);const wl=.75+.25*Math.sin(t*2+wx);fs(c,`rgba(255,200,110,${wl})`,8,'#140c10');c.fillStyle='rgba(60,30,20,.55)';c.fillRect(wx+92,wy,16,260);c.fillRect(wx,wy+130,200,12);
    if(wx===760&&wy===420){person(c,{x:wx+100,y:wy+330,s:.3,skin:'#3a2a3a',hair:'#1a1018',shirt:'#2a1a28',back:false,expr:'sad',grey:1});}}
  // door
  rr(c,400,1100,280,480,[140,140,0,0]);fs(c,'#3d2418',8,'#140c10');c.lineWidth=4;c.strokeStyle='#26150e';c.beginPath();c.moveTo(540,1110);c.lineTo(540,1580);c.stroke();circ(c,505,1360,10,'#c9a24a',4);circ(c,575,1360,10,'#c9a24a',4);
  // lamp
  rr(c,690,1040,46,70,8);fs(c,'#ffd27a',6,'#140c10');c.save();c.globalCompositeOperation='lighter';const lg=c.createRadialGradient(713,1080,10,713,1300,640);lg.addColorStop(0,'rgba(255,210,120,.65)');lg.addColorStop(1,'rgba(255,210,120,0)');c.fillStyle=lg;c.beginPath();c.moveTo(690,1100);c.lineTo(736,1100);c.lineTo(1000,1800);c.lineTo(300,1800);c.closePath();c.fill();c.restore();
  // steps
  for(let k=0;k<3;k++){rr(c,330-k*40,1580+k*50,420+k*80,52,4);fs(c,'#4a4a58',6,'#140c10');}
  // ground wet
  const gg=c.createLinearGradient(0,1730,0,2400);gg.addColorStop(0,'#1c2236');gg.addColorStop(1,'#0a0d18');c.fillStyle=gg;c.fillRect(-1600,1730,4300,1200);
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,200,110,.18)';c.beginPath();c.ellipse(713,1900,260,40,0,0,7);c.fill();c.fillStyle='rgba(255,200,110,.12)';for(const [wx] of [[220],[860]]){c.fillRect(wx-50,1760,100,300);}c.restore();
  c.strokeStyle='rgba(200,220,255,.35)';c.lineWidth=2;for(let i=0;i<14;i++){const p=(t*1.2+rnd(i))%1;c.globalAlpha=1-p;c.beginPath();c.ellipse(rnd(i+3)*1200-60,1780+rnd(i+5)*500,8+p*60,(8+p*60)*.25,0,0,7);c.stroke();}c.globalAlpha=1;
  if(o.basket!==false)basket(c,540,1585,1,t);}
function basket(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.ellipse(0,-40,150,70,0,0,Math.PI);fs(c,'#a8743e',7,'#2a1a10');rr(c,-150,-90,300,60,26);fs(c,'#c08a4e',7,'#2a1a10');
  c.strokeStyle='rgba(60,30,10,.5)';c.lineWidth=4;for(let k=-130;k<140;k+=26){c.beginPath();c.moveTo(k,-86);c.lineTo(k+16,-34);c.stroke();}
  c.beginPath();c.ellipse(0,-100,120,40,0,Math.PI,0);fs(c,'#9fc6e8',6,'#2a1a10');circ(c,-30,-118,40,'#f2c29b',6);c.lineWidth=5;c.beginPath();c.arc(-44,-118,8,0,Math.PI);c.stroke();c.beginPath();c.arc(-16,-118,8,0,Math.PI);c.stroke();
  c.lineWidth=3;c.strokeStyle='#ddd';c.beginPath();c.moveTo(120,-70);c.lineTo(150,-10);c.stroke();c.save();c.translate(150,10);c.rotate(Math.sin(t*2)*.12);rr(c,-46,0,92,60,6);fs(c,'#f4ecd6',4,'#2a1a10');txt(c,'NOME:',0,20,18,'#2a1a10',OL,0);c.fillStyle='#2a1a10';c.fillRect(-32,42,64,3);c.restore();
  c.restore();}
function rainFx(c,t,n=160,col='rgba(180,200,255,.45)',ang=.18,len=70){c.save();c.strokeStyle=col;c.lineWidth=3;for(let i=0;i<n;i++){const sp=1600+rnd(i)*900;const y=((rnd(i*3)*2600+t*sp)%2600)-500,x=rnd(i*7)*1800-360+y*ang;c.beginPath();c.moveTo(x,y);c.lineTo(x-len*ang,y-len);c.stroke();}c.restore();}

// ===== orphanage dining hall =====
function dining(c,t){c.fillStyle='#caa679';c.fillRect(-1600,-1600,4300,4800);c.fillStyle='#8a5a3c';c.fillRect(-1600,1050,4300,1600);
  for(const wx of [120,760]){rr(c,wx,240,200,320,[100,100,6,6]);fs(c,'#1a2240',8);rainFx(c,t,0);c.save();c.beginPath();c.roundRect(wx,240,200,320,[100,100,6,6]);c.clip();for(let i=0;i<14;i++){const y=((rnd(i)*400+t*600)%400)+240;c.strokeStyle='rgba(180,200,255,.5)';c.lineWidth=2;c.beginPath();c.moveTo(wx+rnd(i+1)*200,y);c.lineTo(wx+rnd(i+1)*200-8,y-30);c.stroke();}c.restore();c.fillStyle='#5a3a26';c.fillRect(wx+94,240,12,320);}
  for(const lx of [300,780]){c.strokeStyle=OL;c.lineWidth=4;c.beginPath();c.moveTo(lx,-200);c.lineTo(lx,600);c.stroke();c.beginPath();c.moveTo(lx-70,660);c.lineTo(lx+70,660);c.lineTo(lx+30,600);c.lineTo(lx-30,600);c.closePath();fs(c,'#3a5a4a',5);
    c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(lx,680,10,lx,800,500);g.addColorStop(0,'rgba(255,210,130,.55)');g.addColorStop(1,'rgba(255,210,130,0)');c.fillStyle=g;c.fillRect(lx-500,600,1000,800);c.restore();}
  c.beginPath();c.moveTo(380,1080);c.lineTo(700,1080);c.lineTo(1200,2000);c.lineTo(-120,2000);c.closePath();fs(c,'#e9dcc0',8);
  for(let i=0;i<5;i++){const u=i/4;circ(c,lerp(400,40,u)+0,lerp(1130,1800,u),lerp(20,48,u),'#fff',4);circ(c,lerp(680,1040,u),lerp(1130,1800,u),lerp(20,48,u),'#fff',4);}}

// ===== school hallway (perspective) =====
function schoolHall(c,t,o={}){const VX=540,VY=1000;c.fillStyle='#e9e4f2';c.fillRect(-1600,-1600,4300,4800);
  // ceiling
  c.fillStyle='#d6d0e4';c.beginPath();c.moveTo(-1600,-400);c.lineTo(2700,-400);c.lineTo(720,760);c.lineTo(360,760);c.closePath();c.fill();
  for(let k=0;k<6;k++){const f=1/(1+k*.55);const y=lerp(VY-240,-300,f),w=lerp(60,900,f),h=lerp(6,60,f);c.save();c.globalCompositeOperation='lighter';c.shadowColor='#fff';c.shadowBlur=30;rr(c,VX-w/2,y,w,h,6);c.fillStyle='rgba(255,255,255,.95)';c.fill();c.restore();}
  // back wall + doors
  rr(c,360,760,360,420,4);fs(c,'#cfc6e2',6);rr(c,440,860,200,320,6);fs(c,'#8fb5d6',6);c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,250,220,.6)';c.fillRect(450,870,180,300);c.restore();
  // floor
  const fg=c.createLinearGradient(0,1180,0,2400);fg.addColorStop(0,'#b9b4cc');fg.addColorStop(1,'#8f88a8');c.fillStyle=fg;c.beginPath();c.moveTo(360,1180);c.lineTo(720,1180);c.lineTo(2700,3000);c.lineTo(-1600,3000);c.closePath();c.fill();
  c.strokeStyle='rgba(60,50,90,.18)';c.lineWidth=3;for(let k=-8;k<=8;k++){c.beginPath();c.moveTo(VX+k*22,1180);c.lineTo(VX+k*400,3000);c.stroke();}for(let k=0;k<12;k++){const f=1/(1+k*.4);const y=lerp(3000,1180,1-f);c.beginPath();c.moveTo(-1600,y);c.lineTo(2700,y);c.stroke();}
  // lockers both sides
  for(const sd of[-1,1]){const edge=sd<0?360:720;for(let k=0;k<9;k++){const f0=1/(1+k*.42),f1=1/(1+(k+1)*.42);
      const xa=lerp(edge,sd<0?-700:1780,f0),xb=lerp(edge,sd<0?-700:1780,f1);const ta=lerp(860,-120,f0),tb=lerp(860,-120,f1),ba=lerp(1180,2350,f0),bb=lerp(1180,2350,f1);
      const ma=lerp(ta,ba,.42),mb=lerp(tb,bb,.42);
      c.beginPath();c.moveTo(xa,ma);c.lineTo(xb,mb);c.lineTo(xb,bb);c.lineTo(xa,ba);c.closePath();fs(c,k%2?'#2f9fb0':'#3ab0c2',Math.max(2,6*f0),'#1d4a5a');
      const dOpen=o.open?Math.max(0,Math.sin(t*14+k))*o.open:0;if(dOpen>.3){c.fillStyle='#0f2c36';c.fill();}
      c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=3*f0;for(let q=1;q<4;q++){const y1=lerp(ma,ba,.08+q*.05),y2=lerp(mb,bb,.08+q*.05);c.beginPath();c.moveTo(lerp(xa,xb,.2),lerp(y1,y2,.2));c.lineTo(lerp(xa,xb,.8),lerp(y1,y2,.8));c.stroke();}
      circ(c,lerp(xa,xb,.8),lerp(lerp(ma,ba,.5),lerp(mb,bb,.5),.8),5*f0+2,'#cfd6e0',0);
      // upper wall: windows on left, posters right
      if(sd<0&&k%2===0){c.beginPath();c.moveTo(xa,lerp(ta,ba,.08));c.lineTo(xb,lerp(tb,bb,.08));c.lineTo(xb,lerp(tb,bb,.34));c.lineTo(xa,lerp(ta,ba,.34));c.closePath();fs(c,'#bfe6ff',Math.max(2,5*f0));}
      if(sd>0&&k%3===1){c.beginPath();c.moveTo(xa,lerp(ta,ba,.14));c.lineTo(xb,lerp(tb,bb,.14));c.lineTo(xb,lerp(tb,bb,.33));c.lineTo(xa,lerp(ta,ba,.33));c.closePath();fs(c,['#ff6b6b','#ffd166','#8ad'][k%3],Math.max(2,5*f0));}}}
  // light shafts from left windows
  c.save();c.globalCompositeOperation='lighter';for(let k=0;k<3;k++){const x0=-300+k*230;c.fillStyle='rgba(255,245,210,.12)';c.beginPath();c.moveTo(x0,300+k*120);c.lineTo(x0+140,260+k*120);c.lineTo(x0+900,2000);c.lineTo(x0+560,2000);c.closePath();c.fill();}
  for(let i=0;i<40;i++){const p=(t*.06+rnd(i))%1;c.globalAlpha=.5*Math.sin(p*Math.PI);circ(c,rnd(i+2)*900-100+p*80,500+rnd(i+4)*1200-p*100,2+rnd(i)*3,'#fff6d8',0);}c.restore();
  // banner
  if(o.banner!==false){c.strokeStyle=OL;c.lineWidth=4;c.beginPath();c.moveTo(380,380);c.lineTo(380,450);c.moveTo(700,380);c.lineTo(700,450);c.stroke();rr(c,330,440,420,110,10);fs(c,'#c0392b',7);txt(c,'★ BRENO 12.400 ★',540,498,40,'#fff',OL,0);}
  // far students
  if(o.students!==false)for(let i=0;i<6;i++){const sp=(i%2?1:-1)*30;const x=((rnd(i*5)*380+t*sp)%380+380)%380+350;person(c,{x,y:1200+rnd(i)*30,s:.26,skin:SKINS[i%6],hair:HAIRS[i%8],hs:HSS[i%7],shirt:SHIRTS[(i*2)%9],walk:t*5+i,look:sp>0?1:-1});}}

// ===== bedroom at night =====
function bedroom(c,t,o={}){const pw=o.power||0;c.fillStyle='#1c2142';c.fillRect(-1600,-1600,4300,4800);
  c.fillStyle='rgba(255,255,255,.03)';for(let x=-200;x<1300;x+=60)c.fillRect(x,-400,26,2400);
  // window with city
  c.save();rr(c,250,260,580,640,10);c.clip();c.translate(250,260);c.scale(.55,.55);megaCity(c,t,{pal:'night',ground:1250,street:false,near:false,rail:false,holo:[['ZERO','#viral'],['ÁUREA','148.000.000']]});c.restore();
  c.save();c.beginPath();c.roundRect(250,260,580,640,10);c.clip();for(let i=0;i<26;i++){const p=(t*.25+rnd(i))%1;const x=250+rnd(i+1)*580,y=260+p*680;c.fillStyle='rgba(200,220,255,.45)';c.beginPath();c.ellipse(x,y,6,9,0,0,7);c.fill();c.fillRect(x-1.5,y-40*p,3,40*p);}c.restore();
  rr(c,250,260,580,640,10);c.lineWidth=16;c.strokeStyle='#3a3060';c.stroke();c.fillStyle='#3a3060';c.fillRect(532,260,16,640);c.fillRect(250,570,580,14);
  c.fillStyle='#5a3a7a';c.beginPath();c.moveTo(200,230);c.quadraticCurveTo(250+40*Math.sin(t),600,190,940);c.lineTo(130,940);c.lineTo(130,230);c.fill();c.beginPath();c.moveTo(880,230);c.quadraticCurveTo(830,600,890,940);c.lineTo(950,940);c.lineTo(950,230);c.fill();
  // posters
  c.save();c.translate(70,560);c.rotate(-.06+(pw>.5?Math.sin(t*20)*.05:0));rr(c,-50,-90,130,180,4);fs(c,'#ff7a1a',5);txt(c,'LÉO',15,-50,34,'#fff',OL,6);person(c,{...LEO,x:15,y:85,s:.28,expr:'happy'});c.restore();
  // floor + bed
  c.fillStyle='#2a2548';c.fillRect(-1600,1500,4300,1500);rr(c,-40,1260,1160,90,30);fs(c,'#e9e6f5',7);rr(c,-40,1330,1160,260,20);fs(c,'#4a5a9a',7);rr(c,0,1220,220,90,40);fs(c,'#fff',6);
  // desk lamp & books (float when powered)
  const fl=k=>pw>0?-Math.sin(t*2+k)*60*pw-pw*120:0;
  rr(c,930,1120+fl(1),120,140,8);fs(c,'#7a5a3a',6);rr(c,900,1060+fl(2),60,70,6);fs(c,'#e85d4a',5);rr(c,970,1040+fl(3),40,90,6);fs(c,'#4aa3df',5);
  c.save();c.translate(-10,1120+fl(4));c.rotate(pw*Math.sin(t)*.4);rr(c,-30,-10,90,20,6);fs(c,'#ffd166',5);c.restore();
  if(pw>0){c.save();c.globalCompositeOperation='lighter';c.fillStyle=hexA('#4fd8ff',.25*pw);c.fillRect(-1600,-1600,4300,4800);c.restore();}}

// ===== penthouse (Áurea) =====
function penthouse(c,t,o={}){c.save();c.beginPath();c.rect(-1600,-1600,4300,3300);c.clip();c.translate(-300,-200);c.scale(1.4,1.4);megaCity(c,t,{pal:'night',ground:1900,street:false,near:false});c.restore();
  c.fillStyle='rgba(255,210,120,.06)';c.fillRect(-1600,-1600,4300,4800);c.strokeStyle='#c9a24a';c.lineWidth=14;for(let x=-200;x<1400;x+=360){c.beginPath();c.moveTo(x,-400);c.lineTo(x,1700);c.stroke();}
  c.fillStyle='#e8dcc2';c.fillRect(-1600,1700,4300,1400);c.fillStyle='rgba(255,255,255,.35)';for(let x=-400;x<1500;x+=200)c.fillRect(x,1700,6,1400);
  c.save();c.globalCompositeOperation='lighter';const g=c.createLinearGradient(0,1700,0,2200);g.addColorStop(0,'rgba(120,140,255,.25)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(-1600,1700,4300,500);c.restore();}

// ===== park dusk =====
function parkDusk(c,t){megaCity(c,t,{pal:'dusk',ground:1500,street:false,near:false,holo:[['ÁUREA','148.000.000']]});
  c.fillStyle='#4a6a3a';c.fillRect(-1600,1500,4300,1500);c.fillStyle='#c9b48a';c.beginPath();c.moveTo(-1600,1800);c.quadraticCurveTo(540,1640,2700,1800);c.lineTo(2700,2000);c.quadraticCurveTo(540,1840,-1600,2000);c.fill();
  rr(c,860,900,50,700,10);fs(c,'#5a3a2a',6);for(const [x,y,r] of [[885,820,200],[780,900,140],[990,880,150],[885,700,150]]){circ(c,x,y,r,'#c86a3a',7);}
  for(let i=0;i<18;i++){const p=(t*.12+rnd(i))%1;c.save();c.translate(700+rnd(i)*500+Math.sin(t*2+i)*40,800+p*1000);c.rotate(t*2+i);c.beginPath();c.ellipse(0,0,14,7,0,0,7);fs(c,['#e8803a','#c8502a','#f0a040'][i%3],3);c.restore();}
  rr(c,120,1560,560,30,8);fs(c,'#8a5a3a',6);rr(c,120,1460,560,28,8);fs(c,'#8a5a3a',6);for(const x of [160,640])rr(c,x,1590,20,120,4),fs(c,'#3a3a4a',5);}

// ===== big phone =====
function bigPhone(c,x,y,s,fn){c.save();c.translate(x,y);c.scale(s,s);c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=60;rr(c,-300,-580,600,1160,60);fs(c,'#14151f',10,'#000');c.shadowBlur=0;rr(c,-270,-540,540,1080,36);c.fillStyle='#0b0c14';c.fill();c.save();c.beginPath();c.roundRect(-270,-540,540,1080,36);c.clip();fn(c);c.restore();rr(c,-70,-560,140,26,13);c.fillStyle='#000';c.fill();c.restore();}
