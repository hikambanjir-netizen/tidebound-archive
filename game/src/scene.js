// The room, drawn entirely in code: brass-and-teal tidal observatory archive at night.
// One frame, dense detail — every puzzle object is visible and labelled by hover glow.
const R = (c,x,y,w,h,r=6)=>{c.beginPath();c.roundRect(x,y,w,h,r);};
function grad(c,x0,y0,x1,y1,stops){const g=c.createLinearGradient(x0,y0,x1,y1);for(const[o,col]of stops)g.addColorStop(o,col);return g;}
function txt(c,s,x,y,size,col,align='center',font='Georgia'){c.fillStyle=col;c.font=`${size}px ${font}`;c.textAlign=align;c.fillText(s,x,y);}

export function drawRoom(c,S,t,hover){
  // ---- wall & floor ----
  c.fillStyle=grad(c,0,0,0,720,[[0,'#16424e'],[.62,'#0e333e'],[.63,'#3a2413'],[1,'#241407']]);
  c.fillRect(0,0,1280,720);
  // wall panels + rivets
  c.strokeStyle='#0a2831';c.lineWidth=3;
  for(let x=0;x<=1280;x+=160){c.beginPath();c.moveTo(x,44);c.lineTo(x,452);c.stroke();}
  c.beginPath();c.moveTo(0,452);c.lineTo(1280,452);c.stroke();
  c.fillStyle='#c9973f';
  for(let x=14;x<1280;x+=160)for(const y of[58,438]){c.beginPath();c.arc(x,y,3.5,0,7);c.fill();}
  // wainscot rail
  c.fillStyle='#5a3a18';c.fillRect(0,440,1280,14);c.fillStyle='#7c5322';c.fillRect(0,440,1280,4);
  // floor planks in perspective
  for(let i=0;i<9;i++){const y=454+i*i*3.4;c.fillStyle=i%2?'#4a2d14':'#553517';c.fillRect(0,y,1280,Math.max(4,i*i*3.4));}
  c.strokeStyle='#2c1a08';c.lineWidth=2;
  for(let x=-400;x<1700;x+=130){c.beginPath();c.moveTo(640+(x-640)*.35,454);c.lineTo(x,720);c.stroke();}
  // rug
  c.fillStyle='#6e2430';c.beginPath();c.moveTo(330,560);c.lineTo(880,560);c.lineTo(980,668);c.lineTo(240,668);c.closePath();c.fill();
  c.strokeStyle='#c9973f';c.lineWidth=3;c.stroke();
  c.strokeStyle='#8e3a46';c.lineWidth=2;c.beginPath();c.moveTo(370,578);c.lineTo(850,578);c.lineTo(920,650);c.lineTo(300,650);c.closePath();c.stroke();
  txt(c,'✦  ✦  ✦',610,622,20,'#c9973f');

  drawWindow(c,t); drawChart(c,S); drawShelf(c); drawClock(c,t);
  drawDesk(c,S); drawSafe(c,S); drawDoor(c,S); drawProps(c,t);

  // creeping water at the floor (drains when the crank bolt opens)
  const level=S.locks.crank?70:92+Math.sin(t/900)*3;
  c.fillStyle='#1d6f7acc';c.beginPath();c.moveTo(0,720);
  for(let x=0;x<=1280;x+=40)c.lineTo(x,720-level+Math.sin(x/55+t/500)*4);
  c.lineTo(1280,720);c.closePath();c.fill();
  c.strokeStyle='#9fe8dd99';c.lineWidth=2;c.beginPath();
  for(let x=0;x<=1280;x+=40){const y=720-level+Math.sin(x/55+t/500)*4;x?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();

  // lantern glow + vignette + dust motes
  const flick=1+Math.sin(t/130)*0.04+Math.sin(t/47)*0.02;
  let g=c.createRadialGradient(640,300,60,640,340,760);
  g.addColorStop(0,`rgba(255,196,96,${0.20*flick})`);g.addColorStop(.55,'rgba(255,170,70,0.05)');g.addColorStop(1,'rgba(0,0,0,0.52)');
  c.fillStyle=g;c.fillRect(0,0,1280,720);
  c.fillStyle='#ffe9b8';
  for(let i=0;i<46;i++){const x=(i*173+t*0.008*(1+i%3))%1280,y=80+((i*97)%520)+Math.sin(t/700+i)*8;
    c.globalAlpha=.12+.14*Math.abs(Math.sin(t/900+i*2));c.beginPath();c.arc(x,y,1.6,0,7);c.fill();}
  c.globalAlpha=1;
  // hover glow ring
  if(hover){c.strokeStyle='#ffd98a';c.lineWidth=3;c.setLineDash([8,6]);c.lineDashOffset=-t/40;
    R(c,hover.x,hover.y,hover.w,hover.h,10);c.stroke();c.setLineDash([]);}
}

function drawWindow(c,t){
  const x=640,y=196,r=104;
  c.fillStyle='#081c26';c.beginPath();c.arc(x,y,r+16,0,7);c.fill();
  c.strokeStyle='#c9973f';c.lineWidth=7;c.stroke();
  c.save();c.beginPath();c.arc(x,y,r,0,7);c.clip();
  c.fillStyle=grad(c,0,y-r,0,y+r,[[0,'#0b2a44'],[.6,'#123f5c'],[1,'#17607a']]);c.fillRect(x-r,y-r,2*r,2*r);
  for(let i=0;i<60;i++){c.fillStyle='#ffffff';c.globalAlpha=.35+.6*Math.abs(Math.sin(t/800+i));c.fillRect(x-r+(i*67)%(2*r),y-r+(i*41)%110,2,2);}
  c.globalAlpha=1;
  // moon + sea sparkle
  c.fillStyle='#f6ead0';c.beginPath();c.arc(x+38,y-44,27,0,7);c.fill();
  c.fillStyle='#e4d3ac';for(const[dx,dy,rr]of[[-8,-4,6],[10,8,4],[2,-14,3]]){c.beginPath();c.arc(x+38+dx,y-44+dy,rr,0,7);c.fill();}
  c.strokeStyle='#bfe9e0';c.lineWidth=2;
  for(let i=0;i<7;i++){const yy=y+34+i*10;c.beginPath();
    for(let xx=x-r;xx<x+r;xx+=16)c.lineTo(xx,yy+Math.sin(xx/22+t/420+i)*3);c.globalAlpha=.5;c.stroke();}
  c.globalAlpha=1;c.restore();
  // brass cross frame
  c.strokeStyle='#8a5f18';c.lineWidth=8;
  c.beginPath();c.moveTo(x-r,y);c.lineTo(x+r,y);c.moveTo(x,y-r);c.lineTo(x,y+r);c.stroke();
  c.fillStyle='#c9973f';c.beginPath();c.arc(x,y,10,0,7);c.fill();
  txt(c,'~ HIGH TIDE 23:59 ~',x,y+r+34,15,'#9fd8cf');
}

function drawChart(c,S){
  const x=56,y=86,w=252,h=216;
  c.fillStyle='#00000066';R(c,x+6,y+8,w,h,4);c.fill();
  c.fillStyle=grad(c,x,y,x,y+h,[[0,'#e8d9ae'],[1,'#d3bd83']]);R(c,x,y,w,h,4);c.fill();
  c.strokeStyle='#7c5322';c.lineWidth=4;c.stroke();
  txt(c,'TIDE & STAR CHART',x+w/2,y+28,17,'#4a2d14');
  txt(c,'anno 1897 · keeper E. Vane',x+w/2,y+47,12,'#7c5a2a');
  // tide curve with circled heights — the clue in plain sight: 4 · 1 · 7
  c.strokeStyle='#2c6472';c.lineWidth=3;c.beginPath();
  for(let i=0;i<=40;i++){const px=x+22+i*(w-44)/40,py=y+150-Math.sin(i/40*Math.PI*2.2)*42;i?c.lineTo(px,py):c.moveTo(px,py);}c.stroke();
  c.strokeStyle='#b8a06a';c.lineWidth=1;
  for(let i=0;i<5;i++){c.beginPath();c.moveTo(x+18,y+78+i*26);c.lineTo(x+w-18,y+78+i*26);c.stroke();}
  const pts=[[0.18,'4'],[0.5,'1'],[0.82,'7']];
  for(const[f,n]of pts){const px=x+22+f*(w-44),py=y+150-Math.sin(f*Math.PI*2.2)*42;
    c.strokeStyle='#a4232a';c.lineWidth=3;c.beginPath();c.arc(px,py-16,15,0,7);c.stroke();
    txt(c,n,px,py-9,19,'#a4232a');}
  txt(c,'circled heights, left → right',x+w/2,y+h-16,12.5,'#7c5a2a');
  if(S.lensUsed){ // hidden ink revealed by the lens
    c.fillStyle='#123f5cee';R(c,x+34,y+158,w-68,34,6);c.fill();
    txt(c,'hidden ink:  2 · 6 · 5',x+w/2,y+181,19,'#8ff5d2');
  }
  // pins
  c.fillStyle='#a4232a';for(const px of[x+12,x+w-12]){c.beginPath();c.arc(px,y+12,5,0,7);c.fill();}
}

function drawShelf(c){
  const x=356,y=96,w=196,h=196;
  c.fillStyle='#3a2413';R(c,x,y,w,h,4);c.fill();c.strokeStyle='#7c5322';c.lineWidth=3;c.stroke();
  const cols=['#7a2e35','#2c6472','#b8862e','#4a5d23','#5b3a6e','#8a5f18','#31556e','#6e2430','#2e6e5e','#93502a'];
  for(let shelf=0;shelf<2;shelf++){
    const sy=y+16+shelf*94;let bx=x+12;
    for(let i=0;i<9;i++){const bw=15+(i*7+shelf*3)%9,bh=66+(i*11)%14;
      c.fillStyle=cols[(i+shelf*4)%cols.length];c.fillRect(bx,sy+76-bh,bw,bh);
      c.fillStyle='#e8d9ae';c.fillRect(bx+2,sy+76-bh+7,bw-4,3);
      // numbered spines: crimson 8, ochre 3, teal 9 on the top shelf
      if(shelf===0&&[1,4,7].includes(i)){const n={1:'8',4:'3',7:'9'}[i];
        c.fillStyle='#fff3d6';c.beginPath();c.arc(bx+bw/2,sy+40,9,0,7);c.fill();
        txt(c,n,bx+bw/2,sy+45,13,'#4a2d14');}
      bx+=bw+3;}
    c.fillStyle='#5a3a18';c.fillRect(x+6,sy+76,w-12,8);
  }
  txt(c,'tide-books',x+w/2,y+h-8,12,'#c9a86a');
}

function drawClock(c,t){
  const x=900,y=150;
  c.fillStyle='#3a2413';R(c,x-52,y-66,104,196,10);c.fill();c.strokeStyle='#c9973f';c.lineWidth=3;c.stroke();
  c.fillStyle='#e8d9ae';c.beginPath();c.arc(x,y-18,42,0,7);c.fill();c.strokeStyle='#7c5322';c.stroke();
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2;c.strokeStyle='#4a2d14';c.lineWidth=i%3?1.5:3;
    c.beginPath();c.moveTo(x+Math.sin(a)*34,y-18-Math.cos(a)*34);c.lineTo(x+Math.sin(a)*39,y-18-Math.cos(a)*39);c.stroke();}
  // stopped at 4:17 — echoes the chart
  const hand=(ang,len,w)=>{c.strokeStyle='#241407';c.lineWidth=w;c.beginPath();c.moveTo(x,y-18);
    c.lineTo(x+Math.sin(ang)*len,y-18-Math.cos(ang)*len);c.stroke();};
  hand((4.28/12)*Math.PI*2,22,5);hand((17/60)*Math.PI*2,33,3.5);
  c.fillStyle='#a4232a';c.beginPath();c.arc(x,y-18,4,0,7);c.fill();
  // pendulum, still swinging
  const pa=Math.sin(t/620)*0.32;
  c.strokeStyle='#c9973f';c.lineWidth=3;c.beginPath();c.moveTo(x,y+30);
  c.lineTo(x+Math.sin(pa)*72,y+30+Math.cos(pa)*72);c.stroke();
  c.fillStyle='#c9973f';c.beginPath();c.arc(x+Math.sin(pa)*72,y+30+Math.cos(pa)*72,13,0,7);c.fill();
  txt(c,'stopped 4:17',x,y+124,13,'#c9a86a');
}

function drawDesk(c,S){
  const x=120,y=392,w=380,h=118;
  c.fillStyle='#00000055';c.beginPath();c.ellipse(x+w/2,y+h+16,w/2,16,0,0,7);c.fill();
  c.fillStyle=grad(c,x,y,x,y+h,[[0,'#6b4420'],[1,'#452a12']]);R(c,x,y,w,h,6);c.fill();
  c.strokeStyle='#2c1a08';c.lineWidth=3;c.stroke();
  c.fillStyle='#7c5322';c.fillRect(x-10,y-12,w+20,16); // desktop
  // papers, ink, candle, astrolabe on top
  c.fillStyle='#e8d9ae';c.save();c.translate(x+70,y-16);c.rotate(-.08);c.fillRect(-42,-8,84,26);c.restore();
  c.strokeStyle='#7c5a2a';c.lineWidth=1.5;for(let i=0;i<3;i++){c.beginPath();c.moveTo(x+38,y-22+i*7);c.lineTo(x+102,y-22+i*7);c.stroke();}
  c.fillStyle='#1b2a4a';R(c,x+128,y-30,20,20,3);c.fill();txt(c,'✒',x+138,y-14,14,'#e8d9ae');
  c.strokeStyle='#c9973f';c.lineWidth=3;c.beginPath();c.arc(x+300,y-30,20,0,7);c.stroke();
  c.beginPath();c.moveTo(x+280,y-30);c.lineTo(x+320,y-30);c.moveTo(x+300,y-50);c.lineTo(x+300,y-10);c.stroke();
  // drawer with keypad
  const dx=x+196,dy=y+22,dw=158,dh=74;
  c.fillStyle=S.drawerOpen?'#2c1a08':'#553517';R(c,dx,dy,dw,dh,5);c.fill();
  c.strokeStyle='#c9973f';c.lineWidth=2.5;c.stroke();
  if(S.drawerOpen){txt(c,'✦ empty ✦',dx+dw/2,dy+44,15,'#c9a86a');}
  else{
    c.fillStyle='#0d3039';R(c,dx+44,dy+10,70,40,5);c.fill();c.strokeStyle='#c9973f';c.stroke();
    c.fillStyle='#8ff5d2';for(let i=0;i<3;i++)c.fillRect(dx+56+i*20,dy+24,11,11);
    txt(c,'3-digit lock',dx+dw/2,dy+66,12,'#c9a86a');
  }
  // side drawers + knobs
  for(let i=0;i<2;i++){c.strokeStyle='#2c1a08';R(c,x+18,y+18+i*48,150,40,4);c.stroke();
    c.fillStyle='#c9973f';c.beginPath();c.arc(x+93,y+38+i*48,6,0,7);c.fill();}
  txt(c,"keeper's desk",x+93,y+h+24,13,'#c9a86a');
}

function drawSafe(c,S){
  const x=596,y=330,w=150,h=150;
  c.fillStyle='#00000055';R(c,x+6,y+8,w,h,12);c.fill();
  c.fillStyle=grad(c,x,y,x+w,y+h,[[0,'#1f5563'],[1,'#0d3039']]);R(c,x,y,w,h,12);c.fill();
  c.strokeStyle='#c9973f';c.lineWidth=4;c.stroke();
  c.strokeStyle='#c9973f88';c.lineWidth=2;R(c,x+12,y+12,w-24,h-24,9);c.stroke();
  // porthole dial
  const cx=x+w/2,cy=y+62;
  c.fillStyle='#081c26';c.beginPath();c.arc(cx,cy,40,0,7);c.fill();
  c.strokeStyle='#c9973f';c.lineWidth=5;c.stroke();
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2;c.fillStyle='#ffe2a0';
    txt(c,String(i),cx+Math.sin(a)*30,cy-Math.cos(a)*30+5,13,'#ffe2a0');}
  c.strokeStyle='#a4232a';c.lineWidth=4;c.beginPath();c.moveTo(cx,cy-40);c.lineTo(cx,cy-28);c.stroke();
  c.fillStyle='#c9973f';c.beginPath();c.arc(cx,cy,9,0,7);c.fill();
  // handle
  c.strokeStyle=S.safeOpen?'#8ff5d2':'#c9973f';c.lineWidth=7;c.beginPath();
  c.moveTo(cx-26,y+122);c.lineTo(cx+26,y+122);c.stroke();
  txt(c,S.safeOpen?'safe · open':'porthole safe',cx,y+h+22,13,'#c9a86a');
}

function drawDoor(c,S){
  const x=1006,y=104,w=218,h=404;
  c.fillStyle='#241407';R(c,x-14,y-16,w+28,h+16,10);c.fill();
  c.strokeStyle='#c9973f';c.lineWidth=4;c.stroke();
  const open=S.won?70:0;
  c.fillStyle=grad(c,x,y,x+w,y,[[0,'#5a3a18'],[.5,'#6b4420'],[1,'#452a12']]);
  R(c,x+open,y,w-open,h,6);c.fill();
  c.strokeStyle='#2c1a08';c.lineWidth=3;
  for(let i=1;i<4;i++){c.beginPath();c.moveTo(x+open+i*(w-open)/4,y+8);c.lineTo(x+open+i*(w-open)/4,y+h-8);c.stroke();}
  for(const py of[y+40,y+180,y+320]){c.strokeStyle='#7c5322';R(c,x+open+18,py,w-open-36,104,6);c.stroke();}
  if(S.won){c.fillStyle='#ffe9b8';c.fillRect(x,y,open,h);
    txt(c,'🌅',x+35,y+190,34,'#fff');}
  txt(c,'THE GREAT DOOR',x+w/2,y-26,17,'#ffd98a');
  // three locks, top to bottom: chain code, keyhole, crank bolt
  const lock=(ly,label,done,icon)=>{
    c.fillStyle=done?'#14532d':'#0d3039';R(c,x+52,ly,114,52,8);c.fill();
    c.strokeStyle=done?'#8ff5d2':'#c9973f';c.lineWidth=3;c.stroke();
    txt(c,icon,x+82,ly+36,24,'#ffe2a0');
    txt(c,done?'OPEN ✓':label,x+128,ly+33,14,done?'#8ff5d2':'#ffe2a0');
  };
  lock(y+58,'chain · code',S.locks.chain,'⛓');
  lock(y+168,'brass key',S.locks.key,'🗝');
  lock(y+278,'crank bolt',S.locks.crank,'⚙');
  // crank socket
  c.strokeStyle='#c9973f';c.lineWidth=4;c.beginPath();c.arc(x+36,y+304,15,0,7);c.stroke();
  txt(c,'3 locks',x+w/2,y+h+24,13,'#c9a86a');
}

function drawProps(c,t){
  // hanging lantern
  c.strokeStyle='#2c1a08';c.lineWidth=3;c.beginPath();c.moveTo(806,44);c.lineTo(806,104);c.stroke();
  const sway=Math.sin(t/1100)*5;
  c.fillStyle='#3a2413';R(c,782+sway,104,48,62,8);c.fill();c.strokeStyle='#c9973f';c.lineWidth=2.5;c.stroke();
  const g=c.createRadialGradient(806+sway,136,4,806+sway,136,44);
  g.addColorStop(0,'#fff3c8');g.addColorStop(.4,'#ffc45e');g.addColorStop(1,'#ff9a2e00');
  c.fillStyle=g;c.beginPath();c.arc(806+sway,136,44,0,7);c.fill();
  txt(c,'🕯',806+sway,146,24,'#fff');
  // pipes + valve
  c.strokeStyle='#8a5f18';c.lineWidth=13;c.beginPath();c.moveTo(28,60);c.lineTo(28,440);c.stroke();
  c.strokeStyle='#c9973f';c.lineWidth=4;c.beginPath();c.moveTo(24,60);c.lineTo(24,440);c.stroke();
  c.strokeStyle='#a4232a';c.lineWidth=5;c.beginPath();c.arc(28,330,19,0,7);c.stroke();
  for(let i=0;i<3;i++){const a=i/3*Math.PI;c.beginPath();
    c.moveTo(28-Math.cos(a)*19,330-Math.sin(a)*19);c.lineTo(28+Math.cos(a)*19,330+Math.sin(a)*19);c.stroke();}
  // crates, barrel, rope, globe stand
  c.fillStyle='#553517';R(c,540,470,86,72,4);c.fill();c.strokeStyle='#2c1a08';c.lineWidth=3;c.stroke();
  c.beginPath();c.moveTo(540,470);c.lineTo(626,542);c.moveTo(626,470);c.lineTo(540,542);c.stroke();
  txt(c,'CHARTS',583,512,13,'#c9a86a');
  c.fillStyle='#6b4420';c.beginPath();c.ellipse(676,506,34,40,0,0,7);c.fill();
  c.strokeStyle='#2c1a08';for(const dy of[-24,0,24]){c.beginPath();c.ellipse(676,506+dy,33,8,0,0,Math.PI);c.stroke();}
  c.strokeStyle='#c9a86a';c.lineWidth=4;c.beginPath();c.arc(880,492,26,0,7);c.stroke();
  c.beginPath();c.arc(880,492,17,0,7);c.stroke();
  // telescope by the window
  c.save();c.translate(770,420);c.rotate(-.5);
  c.fillStyle='#8a5f18';R(c,-8,-70,17,86,6);c.fill();c.fillStyle='#c9973f';R(c,-10,-78,21,16,4);c.fill();c.restore();
  c.strokeStyle='#3a2413';c.lineWidth=5;
  for(const dx of[-26,0,26]){c.beginPath();c.moveTo(770,428);c.lineTo(770+dx,502);c.stroke();}
  txt(c,'🔭',806,352,20,'#ffe2a0');
}
