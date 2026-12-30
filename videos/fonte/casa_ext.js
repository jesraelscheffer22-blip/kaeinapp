// ===== fundos fotográficos (ruas) + o monstro desenhado (vistas recortadas) =====
// desenha a imagem cobrindo 1080x1920 e devolve o mapeamento imagem->mundo
function cover(c,name,o={}){const im=IMG[name];const sc=Math.max(1080/im.width,1920/im.height)*(o.zoom||1);const dx=(1080-im.width*sc)/2+(o.dx||0),dy=(1920-im.height*sc)/2+(o.dy||0);
  c.drawImage(im,dx,dy,im.width*sc,im.height*sc);return {sc,dx,dy,P:(ix,iy)=>[dx+ix*sc,dy+iy*sc]};}
// poste piscando: escurece a lâmpada e a poça de luz
function lampOff(c,M,ix,iy,r,k){if(k<=0)return;const [x,y]=M.P(ix,iy);const g=c.createRadialGradient(x,y,0,x,y,r*M.sc);g.addColorStop(0,`rgba(6,7,12,${.85*k})`);g.addColorStop(1,'rgba(6,7,12,0)');c.fillStyle=g;c.fillRect(x-r*M.sc,y-r*M.sc,2*r*M.sc,2*r*M.sc);}
const flick=(T,seed=0)=>{const a=Math.sin(T*19+seed)+Math.sin(T*7.3+seed*2);return a<-.9?1:(a<-.6?.5:0);};
// perspectiva da rua1 (nível do chão): horizonte e ponto de fuga em coordenadas do mundo
const R1={H:1067,VX:607,Y1:1960};
function walkerPos(Z,X){const y=R1.H+(R1.Y1-R1.H)/Z;const x=R1.VX+X*(y-R1.H)/(R1.Y1-R1.H);const s=(y-R1.H)*1.12/600;return {x,y,s};}
const NIGHT='brightness(.58) saturate(.75) contrast(1.05)';
function longShadow(c,x,y,s,dir=1){c.save();c.fillStyle='rgba(0,0,0,.42)';c.beginPath();c.moveTo(x-60*s,y);c.lineTo(x+60*s,y);c.lineTo(x+120*s*dir+80*s,y+420*s);c.lineTo(x+120*s*dir-80*s,y+420*s);c.closePath();c.fill();c.restore();}
function suitcase(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);rr(c,-40,-150,80,140,12);fs(c,'#5a2a2a',6);c.strokeStyle='#222';c.lineWidth=6;c.beginPath();c.moveTo(-14,-150);c.lineTo(-14,-260);c.lineTo(14,-260);c.lineTo(14,-150);c.stroke();circ(c,-26,-6,9,'#111',3);circ(c,26,-6,9,'#111',3);c.restore();}
// ----- o monstro (vistas: frente, lado, costas) -----
const MEYE={frente:[[210,60],[263,60]],lado:[[44,58]],costas:[]};
function monster(c,view,x,yFoot,h,T,o={}){const im=IMG['m_'+view];const sc=h/im.height,br=1+Math.sin(T*1.7)*.008;c.save();c.translate(x,yFoot);if(o.flip)c.scale(-1,1);c.scale(sc,sc*br);if(o.tilt)c.rotate(o.tilt);
  c.globalAlpha=o.alpha??1;if(o.filter)c.filter=o.filter;c.drawImage(im,-im.width/2+(o.jx||0),-im.height);c.filter='none';
  if(o.eyes!==false)for(const [ex,ey] of MEYE[view]){const gx=ex-im.width/2,gy=ey-im.height;glow(c,gx,gy,o.eyeGlow||22,'rgba(235,240,255,.6)');}
  c.restore();}

// escurece só o personagem (sem filtro de CSS, que é lento): desenha num canvas à parte e pinta por cima só onde tem pixel
let _off=null;
function nightDraw(c,k,fn){if(!_off){_off=document.createElement('canvas');_off.width=1080;_off.height=1920;}const o=_off.getContext('2d');o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,1080,1920);o.setTransform(c.getTransform());fn(o);
  o.setTransform(1,0,0,1,0,0);o.globalCompositeOperation='source-atop';o.fillStyle=`rgba(8,12,28,${k})`;o.fillRect(0,0,1080,1920);o.globalCompositeOperation='source-over';c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(_off,0,0);c.restore();}
