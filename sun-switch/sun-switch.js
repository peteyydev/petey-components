/*! sun-switch: a dark mode switch. the sun doesn't always want to go to bed.
    <script src="sun-switch.js"></script>
    <sun-switch></sun-switch>
    stubborn        he fights you before he goes
    remember        keeps the choice for the next visit
    page="#id"      darkens that element instead of the whole page
    --night         your dark background, like #0b0b10, so the fade lands on it
    It sets data-theme="dark" or "light" on the page and sends a "change" event. CSS width sets the size. */
(()=>{if(customElements.get('sun-switch'))return;
const TW=216,TH=120,PX=130,PY=120,W=TW+PX*2,H=TH+PY*2,XL=50,XR=TW-52,R0=27.5,PI=Math.PI;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,io=t=>{t=cl(t);return t*t*(3-2*t)},out=t=>1-Math.pow(1-cl(t),3),back=t=>{t=cl(t);return 1+2.7*Math.pow(t-1,3)+1.7*Math.pow(t-1,2)};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),blend=(a,b,t)=>{const p=typeof a==='string'?rgb(a):a,q=typeof b==='string'?rgb(b):b;return p.map((v,i)=>mix(v,q[i],cl(t)))},css=c=>typeof c==='string'?c:`rgb(${c.map(Math.round)})`;
const INK='#3b2116',NINK='#160f33',NIGHT='#1d1638',DUSK='#ffdf9e';
const ground=x=>99-9*Math.sin(PI*cl(x/TW));

/* everything about him in numbers. x: where he stands, set: 0 sun up, 1 moon up */
class Sun{
 constructor(){Object.assign(this,{t:0,x:0,set:0,night:0,swell:0,heat:0,shake:0,hop:0,dip:0,behind:0,rot:0,sq:1,sv:0,walk:0,shades:0,act:null,at:0,tries:0,lost:0,blink:2,look:[0,0],face:{},zs:[],steam:[],flex:0,aim:null,burst:9});this.hand=[[0,0,0,0],[0,0,0,0]];this.goal=[[-1.3,.5],[1.3,.5]];this.px=0;this.fresh=1}
 get r(){return R0*(1+this.swell*.8)}
 get cx(){return mix(XL,XR,this.x)}
 get cy(){return ground(this.cx)-16-this.r*.95-this.hop+this.dip}
 play(a){this.act=a;this.at=0;this.from={x:this.x,heat:this.heat,swell:this.swell};this.once={}}
 did(k){if(this.once[k])return false;return this.once[k]=true}
 step(dt){const S=this;S.t+=dt;S.at+=dt;S.burst+=dt;const a=S.at,T=S.t,f=S.from||{};S.blink-=dt;if(S.blink<-.11)S.blink=1.8+(Math.sin(T*91.7)*.5+.5)*2.6;
  const to=(k,v,s=8)=>{S[k]+=(v-S[k])*(1-Math.exp(-dt*s))},sw=n=>Math.sin(T*n);
  let face={eye:'open',mouth:'smile'},L=[-1.34,.62+.06*sw(2.2)],Q=[1.34,.62+.06*sw(2.2)],rot=0,abs=0,front=0,stiff=260;S.shake=0;S.wag=0;S.fist=0;
  if(!S.act){
   if(!S.drag){to('x',S.set>.5?1:0,16);to('hop',0,18);to('dip',0,18)}to('heat',0,1.1);to('swell',0,5);
   if(S.set>.5)face={eye:'shut',mouth:sw(1.7)>.15?'o':'dot'};
   else if(S.drag&&S.stubborn){face={eye:'tight',mouth:'teeth'};S.shake=1.2;rot=.2;L=[3,44];Q=[5,72];abs=1;stiff=700}
   else if(S.drag){face={eye:'open',mouth:'open'};L=[-1.25,-.75];Q=[1.25,-.75];rot=.08*sw(14)}
   else if(S.shades){L=[-.92,.5];Q=[.92,.5];front=1;face={eye:'open',mouth:'smirk'}}
   else if(S.near&&S.tries){face={eye:'half',mouth:'flat',brow:.5};L=[-.92,.5];Q=[.92,.5];front=1}
   else if(S.near){face={eye:'open',mouth:'open'};Q=[1.5+.16*sw(15),-.8];rot=.05}}
  else if(S.act==='no'){
   if(a<.24){S.x=mix(f.x,.46,out(a/.24));face={eye:'wide',mouth:'o'};L=[-1.3,-.5];Q=[1.3,-.5];rot=.16}
   else if(a<1.3){S.x=.46;S.wag=Math.sin((a-.24)*17)*.2;face={eye:'half',mouth:'flat',brow:.55};L=[-1.2,.7];Q=[1.5+.3*Math.sin((a-.24)*17),-.85]}
   else{S.x=mix(.46,0,io((a-1.3)/.5));face={eye:'half',mouth:'flat',brow:.55};L=[-1.15,.55];Q=[1.15,.55]}
   if(a>1.95)S.end()}
  else if(S.act==='sneak'){
   if(a<.3){S.x=mix(f.x,1,out(a/.3));face={eye:'wide',mouth:'o'};L=[-1.3,-.5];Q=[1.3,-.5];rot=.16}
   else if(a<1.25){S.x=1;to('night',.55,7);rot=.2;face={eye:a<.88?'shut':'one',mouth:a<.88?'dot':'smirk'};L=[.3,.74];Q=[.62,.66];front=1}
   else if(a<1.62){S.x=mix(1,0,(a-1.25)/.37);to('night',0,12);face={eye:'open',mouth:'grin'};L=[-1.3,-.5+.4*sw(40)];Q=[1.3,-.5-.4*sw(40)];rot=-.2}
   else{S.x=0;S.night=0;face={eye:'open',mouth:'smirk'};S.shades=cl((a-1.8)/.2);L=[-.92,.5];Q=[.92,.5];front=1;if(a>2&&S.did('land')){S.sv=-3;S.glint=0}}
   if(S.did('off'))S.shades=0;if(a>2.7)S.end()}
  else if(S.act==='rage'){
   const aim=S.aim||(S.aim=[150,30]),side=aim[0]>TW*.5?0:1,k=side?0:1;
   if(a<.3){S.x=mix(f.x,.5,out(a/.3));face={eye:'tight',mouth:'teeth'};L=[-1.3,-.4];Q=[1.3,-.4];rot=.12}
   else if(a<1.55){const u=(a-.3)/1.25;S.shades=0;if(S.did('pop'))S.sv=-4;S.x=mix(.5,mix(.42,.58,side),io(u));S.swell=mix(f.swell,1,back(u*1.4));S.heat=mix(f.heat,1,io(u*1.3));S.shake=1+u*2.4;S.flex=1;S.fist=1;face={eye:u<.3?'tight':'fury',mouth:u<.3?'teeth':'roar',brow:1};L=[-1.42,-.55+.06*sw(30)];Q=[1.42,-.55-.06*sw(30)]}
   else if(a<1.82){const u=(a-1.55)/.27;S.x=mix(mix(.42,.58,side),side?.86:.10,out(u));rot=(side?1:-1)*.3*io(u);S.fist=1;face={eye:'fury',mouth:'teeth',brow:1};L=k?[-1.45,.1]:[-1.75,-.55];Q=k?[1.75,-.55]:[1.45,.1]}
   else if(a<2.15){S.fist=1;S.swell=1;S.heat=1;S.x=side?.86:.10;abs=2;stiff=1500;rot=(side?-1:1)*.26;face={eye:'fury',mouth:'roar',brow:1};front=1;S.punch=k;if(a>1.87&&S.did('hit')){S.burst=0;S.bx=aim[0];S.by=aim[1];S.onhit?.()}}
   else{const u=(a-2.15)/.7;S.punch=null;S.swell=mix(1,0,io(u));S.heat=mix(1,.3,io(u));S.x=mix(side?.86:.10,0,io(u*1.1));S.fist=0;face={eye:'half',mouth:'pant',brow:.3};L=[-.62,.98];Q=[.62,.98];front=1;S.sq+=.0025*sw(17);if(a>3.6)S.end()}}
  else if(S.act==='bed'){
   const wait=S.tries?.95:0;S.shades=0;
   if(a<wait){S.x=mix(f.x,0,io(a/.2));to('heat',0,6);to('swell',0,6);face={eye:'shut',mouth:a>.14&&a<.75?'yawn':'dot'};L=[-1.05,-.98];Q=[1.05,-.98];if(a>.72){L=[-1.3,.6];Q=[1.3,.6]}}
   else{const b=a-wait,u=cl(b/.36),x0=wait?0:f.x;to('heat',0,10);to('swell',0,10);S.x=mix(x0,1,io(u));S.hop=u<1?Math.sin(u*PI*.62)*20:Math.max(0,S.hop-dt*90);S.behind=u>.72?1:0;if(u>=1)S.dip=mix(S.dip,130,cl(dt*9));L=[-1.2,-.8];Q=[1.2,-.8];rot=.25*u;
    S.night=io((b-.12)/.55);face={eye:'half',mouth:'flat'};if(b>(wait?.2:.05)&&S.did('turn'))S.onturn?.('dark');
    if(b>.62){S.set=mix(.5,1,out((b-.62)/.5));S.hop=S.dip=0;S.behind=0;face={eye:'shut',mouth:'dot'}}
    if(b>1.15){S.end();S.set=S.night=1;S.tries=0}}}
  else if(S.act==='wake'){
   if(a<.3){S.set=1-.5*io((a-.1)/.2);face={eye:'wide',mouth:'o'}}
   else{S.set=0;S.night=1-io((a-.3)/.25);const u=cl((a-.3)/.42);S.behind=u<.42?1:0;S.x=mix(1,0,io(u*.6+u*u*.4));S.dip=(1-out(u/.4))*95;S.hop=Math.sin(u*PI)*26;face={eye:'open',mouth:'open'};L=[-1.2,-.95];Q=[1.2,-.95];rot=-.2*Math.sin(u*PI);if(S.did('turn'))S.onturn?.('light');if(u>=1&&S.did('land'))S.sv=-4.5}
   if(a>1.15){S.behind=S.hop=S.dip=0;S.end()}}
  if(!['rage'].includes(S.act))S.punch=null;S.front=front;
  // loose arms: each hand is on a spring
  S.sv+=((1-S.sq)*240-S.sv*13)*dt;S.sq=cl(S.sq+S.sv*dt,.7,1.25);S.rot+=(rot-S.rot)*(1-Math.exp(-dt*16));
  const r=S.r,cx=S.cx,cy=S.cy;[L,Q].forEach((g,i)=>{const h=S.hand[i];let gx=abs===1?g[0]-cx:g[0]*r,gy=abs===1?g[1]-cy:g[1]*r;if(abs===2){if(S.punch===i){gx=S.aim[0]-cx;gy=S.aim[1]-cy}else{gx=(i?1:-1)*1.35*r;gy=.1*r}}if(S.fresh){h[0]=gx;h[1]=gy}const n=4,d=dt/n,c=2*Math.sqrt(stiff)*.62;for(let j=0;j<n;j++){h[2]+=((gx-h[0])*stiff-h[2]*c)*d;h[3]+=((gy-h[1])*stiff-h[3]*c)*d;h[0]+=h[2]*d;h[1]+=h[3]*d}});S.fresh=0;
  const vx=(cx-S.px)/(dt||1);S.px=cx;S.vx=vx;S.walk+=Math.abs(cx-S.pw||0)*.13;S.pw=cx;S.sliding=S.drag||S.act&&a<.3&&S.act!=='bed'&&S.act!=='wake';
  if(S.blink<0&&face.eye==='open')face.eye='shut';S.face=face;S.glint=(S.glint??9)+dt;
  if(S.set>.95&&T%1.5<dt)S.zs.push(T);S.zs=S.set>.6?S.zs.filter(p=>T-p<2.8):[];if(S.heat>.75&&T%.13<dt)S.steam.push([T,Math.floor(T/.13)%2?1:-1]);S.steam=S.steam.filter(p=>T-p[0]<.7)}
 end(){this.act=null;this.shake=0;this.flex=0}

 draw(g,px=1){const S=this,T=S.t,n=S.night,h=S.heat,lw=Math.max(2.5,1.25/px),small=px<.25,sky=(d,k,hot)=>css(blend(blend(d,blend(DUSK,hot,cl((h-.35)*1.8)),io((h-.24)/.16)),k,n)),ink=css(blend(INK,NINK,n)),edge=css(blend(INK,'#7a62cf',n));g.lineJoin=g.lineCap='round';
  const pill=(e=0)=>{g.beginPath();g.roundRect(-e,-e,TW+2*e,TH+2*e,TH/2+e)},blob=(x,y,r,f)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=f;g.fill()};
  if(S.lost&&n>.5){pill();g.fillStyle=NIGHT;g.fill();return}
  // a thick lip under it, so it sits on the page
  g.save();g.translate(0,7);pill(lw*.6);g.fillStyle=css(blend(INK,'#4d3b96',n));g.fill();g.restore();
  g.save();pill();g.clip();
  g.fillStyle=sky('#7fd6ee','#3a2873','#ff5a3c');g.fillRect(0,0,TW,TH);
  g.fillStyle=sky('#a9e8ea','#55358c','#ff8748');g.beginPath();g.ellipse(TW*.5,TH*.98,TW*.72,56,0,0,7);g.fill();
  g.fillStyle=sky('#d9f6e0','#8a4fa3','#ffc05a');g.beginPath();g.ellipse(TW*.55,TH*1.02,TW*.6,36,0,0,7);g.fill();
  if(n>.3)for(const[x,y,s,p]of[[34,46,4,0],[62,24,5.5,1.7],[92,44,3,3.1],[118,20,4,4.4],[26,68,2.6,2]]){const k=s*(.75+.35*Math.sin(T*2+p))*cl((n-.3)*2);g.fillStyle='#fff3c4';g.beginPath();for(let i=0;i<8;i++){const q=i*PI/4,l=i%2?k*.32:k;g.lineTo(x+l*Math.sin(q),y-l*Math.cos(q))}g.fill()}
  // lumpy clouds
  const cloud=(x,y,s,c,u)=>{for(const[f,dy]of[[u,2.4*s],[c,0]]){g.fillStyle=f;g.beginPath();for(const[a,b,r]of[[-15,2,7],[-5,-3,10],[8,-1,8.5],[17,3,6]])g.moveTo(x+a*s+r*s,y+b*s+dy),g.arc(x+a*s,y+b*s+dy,r*s,0,7);g.rect(x-16*s,y+dy,33*s,8.6*s);g.fill()}},c1=sky('#ffffff','#7c56b4','#ffd9a0'),c2=sky('#f8d3e2','#5e3d97','#ff9a6a');
  cloud((T*3.2+150)%(TW+70)-35,28,.82,c1,c2);cloud((T*2+70)%(TW+70)-35,56,.6,c1,c2);
  // far hill with a candy tree
  g.lineWidth=lw*.8;g.strokeStyle=ink;g.fillStyle=sky('#b6e07a','#3f5f7a','#e0702e');g.beginPath();g.moveTo(-9,TH+9);g.lineTo(-9,86);g.bezierCurveTo(26,66,60,84,96,88);g.bezierCurveTo(130,92,150,72,TW+9,74);g.lineTo(TW+9,TH+9);g.closePath();g.fill();g.stroke();
  if(!small){const tx=108,ty=88,s=1+.02*Math.sin(T*1.6);g.fillStyle=sky('#fff2e2','#a78fc4','#ffd0a0');g.beginPath();g.rect(tx-3,ty-18,6,20);g.fill();g.stroke();g.fillStyle=sky('#ff9ec4','#a24f9c','#ff5a3c');g.beginPath();for(let i=0;i<=7;i++){const q=i/7*PI*2,p=(i+.5)/7*PI*2,x=tx+12*s*Math.cos(q),y=ty-26+11*Math.sin(q);if(!i)g.moveTo(x,y);else{const o=(i-.5)/7*PI*2;g.arc(tx+10.5*s*Math.cos(o),ty-26+9.5*Math.sin(o),6.2,o-1.25,o+1.25)}}g.closePath();g.fill();g.stroke()}
  g.restore();
  const clip=()=>{g.beginPath();g.rect(-PX,-PY,W,PY+TH*.5);g.roundRect(0,0,TW,TH,TH/2);g.clip()};
  if(S.set>=.5)(g.save(),pill(),g.clip(),this.moon(g,lw,ink,0),g.restore());else if(S.behind)(g.save(),pill(),g.clip(),this.sun(g,lw,ink),g.restore());
  // near hill, he stands on it or sinks behind it
  g.save();pill();g.clip();g.lineWidth=lw*.8;g.strokeStyle=ink;g.fillStyle=sky('#79c752','#2c4a63','#a83a1c');g.beginPath();g.moveTo(-9,TH+9);for(let x=-9;x<=TW+9;x+=9)g.lineTo(x,ground(x)-.5);g.lineTo(TW+9,TH+9);g.closePath();g.fill();g.stroke();
  if(!small){g.lineWidth=lw*.6;g.strokeStyle=sky('#4e9a35','#1d3350','#6e1f10');g.beginPath();for(const[x,y]of[[30,107],[70,103],[88,112],[128,102],[150,110],[182,104],[110,107]])g.moveTo(x-2.5,y),g.lineTo(x-3.5,y-4.5),g.moveTo(x+1,y),g.lineTo(x+1.5,y-5.5);g.stroke()}g.restore();
  if(S.set>=.5)(g.save(),pill(),g.clip(),this.moon(g,lw,ink,1),g.restore());
  pill();g.lineWidth=lw*1.5;g.strokeStyle=edge;g.stroke();
  if(S.set<.5&&!S.behind)this.sun(g,lw,ink);
  for(const p of S.zs){const a=T-p,x=S.cx+20+a*9+Math.sin(a*4)*2.5,y=S.cy-22-a*19,s=6+a*2.2;g.globalAlpha=Math.min(cl((2.8-a)*2),cl(a*4));const z=()=>{g.beginPath();g.moveTo(x,y);g.lineTo(x+s,y);g.lineTo(x,y+s);g.lineTo(x+s,y+s)};z();g.lineWidth=lw*2.3;g.strokeStyle=NINK;g.stroke();g.lineWidth=lw*.95;g.strokeStyle='#fff3c4';g.stroke();g.globalAlpha=1}
  if(S.burst<.22){const k=out(S.burst/.09)*38,q=S.burst>.16?.6:1;for(const[f,s]of[[INK,1.14],['#ffffff',1],['#ffe14d',.66]]){g.fillStyle=f;g.beginPath();for(let i=0;i<18;i++){const a=i/18*PI*2+.2,l=(i%2?.52:1+.22*Math.sin(i*5))*k*s*q;g.lineTo(S.bx+l*Math.cos(a),S.by+l*Math.sin(a))}g.closePath();g.fill()}}}

 limb(g,x0,y0,x1,y1,bend,w,lw,ink,fill,end){const mx=(x0+x1)/2,my=(y0+y1)/2,d=Math.hypot(x1-x0,y1-y0)||1,nx=-(y1-y0)/d*bend,ny=(x1-x0)/d*bend,p=()=>{g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(mx+nx,my+ny,x1,y1)};g.lineCap='butt';p();g.lineWidth=w+lw*1.7;g.strokeStyle=ink;g.stroke();end(lw*.85,ink);p();g.lineWidth=w;g.strokeStyle=fill;g.stroke();end(0,fill);g.lineCap='round'}
 sun(g,lw,ink){const S=this,T=S.t,h=S.heat,r=S.r,u=r/R0,sh=S.shake,cx=S.cx+Math.sin(T*77)*sh,cy=S.cy+Math.cos(T*93)*sh*.7,body=css(blend('#ffd83d','#ff6a35',h*1.05)),low=css(blend('#ffb92e','#e2341c',h*1.05)),ray=css(blend('#ffa62b','#ffd83d',h));
  const air=S.hop>3||S.behind,gy=ground(cx),arm=i=>{const s=i?1:-1,[hx,hy]=S.hand[i],sx=cx+s*r*.82,sy=cy+r*.22,x=cx+hx,y=cy+hy,far=Math.hypot(x-sx,y-sy),fr=(S.fist?7:4.6)*Math.min(1.35,u)*(S.punch===i?1.35:1);this.limb(g,sx,sy,x,y,far>r*2?0:s*(S.flex&&S.punch!==i?-1:hy<0?1:-1)*Math.max(0,r*.95-far*.38),4.4*Math.sqrt(u),lw,ink,body,(e,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,fr+e,0,7);if(!S.fist)g.moveTo(x-s*2,y-4),g.ellipse(x-s*3,y-4.4,2.2+e,3.6+e,-s*.5,0,7);g.fill()});if(S.fist){g.strokeStyle=ink;g.lineWidth=lw*.6;g.beginPath();for(const k of[-.35,.05,.45])g.moveTo(x+k*fr-1,y-fr*.55),g.lineTo(x+k*fr-1,y-fr*.05);g.stroke()}};
  g.save();g.translate(cx,cy+r);g.rotate(S.rot);g.scale(2-S.sq,S.sq);g.translate(0,-r);
  // rays
  const N=11,L=r*(1.31+.03*Math.sin(T*2.4)+h*.2),a0=T*(.2+h*1.4);g.beginPath();for(let i=0;i<N;i++){const a=a0+i/N*PI*2,l=L*(i%2?.95:1.03)*(1+(h>.3?.12*Math.sin(T*28+i*2.3)*h:0)),d=.19;g.moveTo(r*.93*Math.cos(a-d),r*.93*Math.sin(a-d));g.lineTo(l*Math.cos(a),l*Math.sin(a));g.lineTo(r*.93*Math.cos(a+d),r*.93*Math.sin(a+d))}g.lineWidth=lw*1.9;g.strokeStyle=ink;g.stroke();g.fillStyle=ray;g.fill();g.restore();
  for(const s of[-1,1]){const w=S.walk*1.5+(s>0?PI:0),mv=cl(Math.abs(S.vx)/60);let fx=cx+s*r*.36,fy=gy+1;if(air){fx+=s*3-S.vx*.03;fy=cy+r+9+Math.sin(T*20+s)*2}else if(S.sliding){fx+=cl(S.vx*.05,-10,12)*(S.drag?1.4:-.8)}else if(mv>.05){fx+=Math.cos(w)*9*mv;fy-=Math.max(0,Math.sin(w))*8*mv}
   this.limb(g,cx+s*r*.34,cy+r*.8,fx,fy-2,s*-1.5,4.6*Math.sqrt(u),lw,ink,body,(e,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(fx+s*2.6,fy-1.5,6*Math.sqrt(u)+e,3.1*Math.sqrt(u)+e,0,0,7);g.fill()})}
  if(!S.front){arm(0);arm(1)}
  g.save();g.translate(cx,cy+r);g.rotate(S.rot);g.scale(2-S.sq,S.sq);g.translate(0,-r);
  this.ball(g,r,lw,ink,body,low);
  this.look_(g,r,lw,ink,h);g.restore();
  if(S.front){arm(0);arm(1)}
  for(const[p,s]of S.steam){const a=S.t-p,x=cx+s*(r*.8+a*46),y=cy-r*.75-a*30,k=(4+a*12)*u*.8;g.globalAlpha=cl((.7-a)*4);g.fillStyle=ink;g.beginPath();g.arc(x,y,k+lw*.7,0,7);g.arc(x+s*k,y-k*.5,k*.7+lw*.7,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x,y,k,0,7);g.arc(x+s*k,y-k*.5,k*.7,0,7);g.fill();g.globalAlpha=1}}
 ball(g,r,lw,ink,body,low){g.beginPath();g.arc(0,0,r,0,7);g.fillStyle=low;g.fill();g.save();g.clip();g.beginPath();g.arc(-r*.1,-r*.16,r,0,7);g.fillStyle=body;g.fill();g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.ellipse(-r*.42,-r*.7,r*.17,r*.08,-.55,0,7);g.ellipse(-r*.67,-r*.47,r*.06,r*.05,-.6,0,7);g.fill();g.restore();g.beginPath();g.arc(0,0,r,0,7);g.lineWidth=lw;g.strokeStyle=ink;g.stroke()}
 // the face
 look_(g,r,lw,ink,h){const S=this,F=S.face,u=r/R0,T=S.t,D='#24120c',lx=(S.wag*r*1.1)+cl(S.look[0],-1,1)*r*.13,ly=cl(S.look[1],-1,1)*r*.09;g.save();g.translate(lx,ly);g.scale(u,u);const l=Math.max(2.3,lw/u*.85),ey=-1.5,ex=11.5,line=(p,w=l)=>{g.beginPath();p();g.lineWidth=w;g.strokeStyle=D;g.stroke()};
  g.fillStyle=h>.5?'#c92412':S.set>=.5?'#f08d9a':'#ff8f6b';g.globalAlpha=.85;g.beginPath();g.ellipse(-18,6.5,4.6,2.8,0,0,7);g.ellipse(18,6.5,4.6,2.8,0,0,7);g.fill();g.globalAlpha=1;
  for(const s of[-1,1]){const x=s*ex;let e=F.eye;if(e==='one')e=s<0?'open':'shut';
   if(e==='open'){g.fillStyle=D;g.beginPath();g.ellipse(x,ey,2.9,3.9,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x-.9,ey-1.5,1.1,0,7);g.fill()}
   else if(e==='shut')line(()=>{g.arc(x,ey-1.5,4.4,.25,PI-.25)});
   else if(e==='half'){g.fillStyle='#fff';g.beginPath();g.arc(x,ey,5.6,0,PI);g.closePath();g.fill();line(()=>g.arc(x,ey,5.6,0,PI),l*.8);line(()=>{g.moveTo(x-6.6,ey);g.lineTo(x+6.6,ey)});g.fillStyle=D;g.beginPath();g.arc(x+cl(S.look[0],-1,1)*1.6,ey+1.8,2.3,0,7);g.fill()}
   else if(e==='tight')line(()=>{g.moveTo(x-s*-4,ey-4.4);g.lineTo(x-s*3.6,ey);g.lineTo(x-s*-4,ey+4.4)});
   else if(e==='wide'){g.fillStyle='#fff';g.beginPath();g.arc(x,ey-1,7.6,0,7);g.fill();line(()=>g.arc(x,ey-1,7.6,0,7),l*.8);g.fillStyle=D;g.beginPath();g.arc(x,ey-1,2.3,0,7);g.fill()}
   else if(e==='fury'){g.fillStyle='#fff';g.beginPath();g.moveTo(x-s*7.5,ey+.5);g.lineTo(x+s*7.5,ey-7);g.quadraticCurveTo(x+s*7.5,ey+7,x,ey+6.4);g.quadraticCurveTo(x-s*6.5,ey+6,x-s*7.5,ey+.5);g.fill();g.lineWidth=l*.8;g.strokeStyle=D;g.stroke();g.fillStyle=D;g.beginPath();g.arc(x-s*1,ey+1.6,1.9,0,7);g.fill()}
   if(F.brow)line(()=>{g.moveTo(x-s*7,ey-5.5+F.brow*2.6);g.lineTo(x+s*7,ey-8.5-F.brow*2.2)},l*1.35)}
  const my=8.5,shape=(p,f=D)=>{g.beginPath();p();g.closePath();g.fillStyle=f;g.fill()};
  if(F.mouth==='smile')line(()=>g.arc(0,my-4.5,5.6,.45,PI-.45));else if(F.mouth==='flat')line(()=>{g.moveTo(-5,my);g.lineTo(5,my-.6)});else if(F.mouth==='dot')line(()=>{g.moveTo(-2,my);g.quadraticCurveTo(0,my+1.6,2,my)});else if(F.mouth==='smirk')line(()=>{g.moveTo(-5,my+.6);g.quadraticCurveTo(2,my+3,7,my-3)});
  else if(F.mouth==='o')shape(()=>g.ellipse(0,my+.8,2.9,3.6,0,0,7));
  else if(F.mouth==='open'||F.mouth==='yawn'||F.mouth==='pant'){const y=F.mouth==='yawn',o=y?9.5*Math.sin(cl((S.at-.14)/.61)*PI):F.mouth==='pant'?4+1.6*Math.sin(T*17):7.5,w=y?6.4:6.6,top=y?my-o*.55:my-2.5;g.save();g.beginPath();if(y)g.ellipse(0,my+1,w,Math.max(.5,o*.95),0,0,7);else{g.moveTo(-w,top);g.quadraticCurveTo(0,top+1.8,w,top);g.quadraticCurveTo(w*.8,top+o+1.5,0,top+o+1.5);g.quadraticCurveTo(-w*.8,top+o+1.5,-w,top);g.closePath()}g.fillStyle=D;g.fill();g.clip();g.fillStyle='#ff6f7d';g.beginPath();g.ellipse(0,y?my+o*.95+2:top+o+2,w*.72,o*.5,0,0,7);g.fill();g.restore()}
  else if(F.mouth==='teeth'||F.mouth==='grin'){g.beginPath();g.roundRect(-9,my-3.6,18,8,3.4);g.fillStyle='#fff';g.fill();g.lineWidth=l*.85;g.strokeStyle=D;g.stroke();line(()=>{g.moveTo(-9,my+.4);g.lineTo(9,my+.4);for(const x of[-4.4,0,4.4])g.moveTo(x,my-3.4),g.lineTo(x,my+4.2)},l*.5)}
  else if(F.mouth==='roar'){const o=11+2*Math.sin(T*42);g.save();g.beginPath();g.moveTo(-10,my-2);g.quadraticCurveTo(0,my-6,10,my-2);g.quadraticCurveTo(12,my+o,0,my+o);g.quadraticCurveTo(-12,my+o,-10,my-2);g.closePath();g.fillStyle='#5b0d0a';g.fill();g.clip();g.fillStyle='#ff6f7d';g.beginPath();g.ellipse(0,my+o,7,5,0,0,7);g.fill();g.fillStyle='#fff';g.fillRect(-9,my-6,18,5.4);g.restore();g.lineWidth=l*.85;g.strokeStyle=D;g.beginPath();g.moveTo(-10,my-2);g.quadraticCurveTo(0,my-6,10,my-2);g.quadraticCurveTo(12,my+o,0,my+o);g.quadraticCurveTo(-12,my+o,-10,my-2);g.closePath();g.stroke()}
  if(S.shades>0){const k=1-out(S.shades),y=ey-k*46;g.globalAlpha=cl(S.shades*4);g.fillStyle='#17131f';for(const s of[-1,1]){g.beginPath();g.roundRect(s*11.5-9.6,y-6.5,19.2,13.5,[3,3,7,7]);g.fill()}g.fillRect(-26,y-6.5,52,3.4);g.fillStyle='rgba(255,255,255,.55)';for(const s of[-1,1]){g.beginPath();g.moveTo(s*11.5-5,y-2);g.lineTo(s*11.5-1.5,y-2);g.lineTo(s*11.5-4.5,y+4);g.lineTo(s*11.5-7,y+3);g.fill()}g.globalAlpha=1;
   if(S.glint<.45){const q=Math.sin(S.glint/.45*PI)*11;g.fillStyle='#fff';g.strokeStyle=D;g.lineWidth=l*.5;g.beginPath();for(let i=0;i<8;i++){const a=i*PI/4+S.glint*2,z=i%2?q*.22:q;g.lineTo(21+z*Math.sin(a),y-6-z*Math.cos(a))}g.closePath();g.fill();g.stroke()}}
  g.restore()}
 // asleep, with the hill for a blanket
 moon(g,lw,ink,top){const S=this,T=S.t,r=R0*1.04,k=cl((S.set-.5)*2),x=S.cx,y=ground(x)-r*.5+(1-back(k))*66+Math.sin(T*1.7)*1.1,body='#f1f0cf',low='#cdcb9f';
  if(top){for(const s of[-1,1]){const hx=x+s*17,hy=ground(hx)+1+(1-back(k))*40;for(const[e,c]of[[lw*.85,ink],[0,body]]){g.fillStyle=c;g.beginPath();g.ellipse(hx,hy,6+e,4.6+e,0,0,7);g.fill()}g.strokeStyle=ink;g.lineWidth=lw*.5;g.beginPath();g.moveTo(hx-1.8,hy+1);g.lineTo(hx-1.8,hy+4);g.moveTo(hx+1.8,hy+1);g.lineTo(hx+1.8,hy+4);g.stroke()}return}
  g.save();g.translate(x,y);g.rotate(.09+Math.sin(T*.85)*.02);this.ball(g,r,lw,ink,body,low);g.fillStyle='#d9d7ae';for(const[a,b,w,q]of[[13,-12,4.2,3],[21,-2,2.4,3],[-21,-7,2.6,3.6],[2,-9,1.8,1.4]]){g.beginPath();g.ellipse(a,b,w,q,.3,0,7);g.fill()}
  this.look_(g,r,lw,ink,0);
  // nightcap
  const sw=Math.sin(T*1.7)*1.5;g.strokeStyle=ink;g.lineWidth=lw;g.fillStyle='#ff7fa8';g.beginPath();g.moveTo(-23,-19);g.bezierCurveTo(-18,-46,10,-52,28,-38);g.bezierCurveTo(36,-32,40,-22,39+sw,-13);g.bezierCurveTo(32,-24,27,-23,24,-17);g.closePath();g.fill();g.save();g.clip();g.fillStyle='#fff3e6';for(const[a,b]of[[-6,.35],[10,.7],[25,1.1]]){g.save();g.translate(a,-34);g.rotate(b);g.fillRect(-3,-26,6,52);g.restore()}g.restore();g.stroke();
  g.fillStyle='#fff';g.beginPath();g.arc(39+sw,-10,5.6,0,7);g.fill();g.stroke();g.beginPath();g.roundRect(-27,-24,54,9.5,4.7);g.fill();g.stroke();g.restore()}
}

/* the light he throws on the page. he's a cartoon, the page isn't: this part is glow, heat, embers and a soft fade */
class Light{
 constructor(root,fixed){const mk=(t,z)=>{const e=document.createElement(t);e.setAttribute('aria-hidden','true');e.style.cssText=`position:${fixed?'fixed':'absolute'};left:0;top:0;pointer-events:none;max-width:none;z-index:${z}`;root.append(e);return e};
  this.warm=mk('div',2147482999);this.warm.style.mixBlendMode='multiply';this.warm.style.opacity=0;this.cv=mk('canvas',2147483000);this.g=this.cv.getContext('2d');
  this.cur=mk('div',2147483002);this.cur.style.display='none';this.cur.innerHTML='<svg width="22" height="30" viewBox="-2 -2 18 25" style="display:block;overflow:visible;filter:drop-shadow(0 2px 3px #0005)"><path d="M0 0V17L4 13.4 6.8 20 9.7 18.8 6.9 12.3H12.3Z" fill="#111" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>';
  this.mode=null;this.fly=null;this.t=0;this.k=0;this.clean=true;this.bits=[];this.n=0}
 remove(){this.warm.remove();this.cv.remove();this.cur.remove()}
 size(w,h,d){if(this.w!==w||this.h!==h||this.d!==d){this.w=w;this.h=h;this.d=d;this.cv.width=w*d;this.cv.height=h*d;for(const e of[this.cv,this.warm]){e.style.width=w+'px';e.style.height=h+'px'}}}
 turn(mode,flip,night){this.mode=mode;this.k=0;this.flip=flip;this.p=0;this.q=1;this.night=night}
 rnd(i){const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)}
 step(dt){this.t+=dt;for(const b of this.bits){b.a+=dt;b.x+=(b.vx+Math.sin(b.a*3+b.s*9)*26)*dt;b.y+=b.vy*dt}this.bits=this.bits.filter(b=>b.a<b.l);
  if(!this.mode)return;this.k+=dt;const dark=this.mode==='dark',a=dark?.5:.16,hold=dark?.04:.2,b=dark?.45:.8;this.p=cl(this.k/a);if(this.k>=a&&this.flip){this.flip();this.flip=null}this.q=1-cl((this.k-a-hold)/b);if(this.q<=0)this.mode=null}
 draw(x,y,s,heat,dt){const{g,w,h}=this,k=cl((heat-.3)/.6),M=Math.hypot(Math.max(x,w-x),Math.max(y,h-y));
  const f=this.fly;this.cur.style.display=f?'':'none';if(f)this.cur.style.transform=`translate(${f.x-2}px,${f.y-2}px) rotate(${f.r}rad)`;
  if(k>0||this.lit){this.lit=k>0;const fl=.94+.06*Math.sin(this.t*31)*Math.sin(this.t*17);this.warm.style.opacity=(k*fl).toFixed(3);if(k>0)this.warm.style.background=`radial-gradient(circle ${M.toFixed(0)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px,#fff3c9 0%,#ffd07a ${(16+6*k).toFixed(1)}%,#ff8f3d 42%,#ee4a1c 72%,#a81c0c 100%)`}
  if(k>.25){this.n+=dt*k*Math.min(130,w*.16);while(this.n>1){this.n--;const i=this.c=(this.c||0)+1,r=q=>this.rnd(i*7+q);this.bits.push({x:r(1)*w,y:h+12,vx:(r(2)-.5)*60,vy:-(120+r(3)*420)*Math.min(1.2,h/700+.4),s:r(4),l:.9+r(5)*1.5,a:0,z:1.2+r(6)*r(6)*3.4})}}
  if(!this.mode&&!this.bits.length){if(!this.clean){g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,this.cv.width,this.cv.height);this.clean=true}return}
  this.clean=false;g.setTransform(this.d,0,0,this.d,0,0);g.clearRect(0,0,w,h);
  if(!this.dot){const c=this.dot=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d'),G=q.createRadialGradient(32,32,0,32,32,32);for(const[a,v]of[[0,'255,252,225,1'],[.13,'255,236,160,1'],[.3,'255,180,70,.5'],[.6,'255,130,40,.14'],[1,'255,110,30,0']])G.addColorStop(a,`rgba(${v})`);q.fillStyle=G;q.fillRect(0,0,64,64)}
  for(const b of this.bits){const z=b.z*5.2;g.globalAlpha=Math.min(1,b.a*8)*cl((b.l-b.a)*2)*cl(k*2.2);g.drawImage(this.dot,b.x-z,b.y-z*1.15,z*2,z*2.3)}g.globalAlpha=1;
  if(this.mode){const dark=this.mode==='dark';g.globalAlpha=io(this.q);if(this.p>=1){g.fillStyle=dark?this.night:'#fff';g.fillRect(0,0,w,h)}
   else{const F=dark?M*.42:M*.6,e=dark?1-io(this.p):out(this.p),r=e*(M+F)-F,c=dark?rgb(this.night).join():'255,255,255',G=g.createRadialGradient(x,y,Math.max(0,r),x,y,Math.max(1,r+F)),z=r<0?cl(-r/F):0,al=v=>io(v);for(let i=0;i<=8;i++){const v=mix(z,1,i/8);G.addColorStop(i/8,`rgba(${c},${dark?al(v):1-al(v)})`)}g.fillStyle=G;g.fillRect(0,0,w,h)}g.globalAlpha=1}}
}
const calm=matchMedia('(prefers-reduced-motion: reduce)');
class SunSwitch extends HTMLElement{
 constructor(){super();this.attachShadow({mode:'open'}).innerHTML=`<style>:host{display:inline-block;width:124px;aspect-ratio:${TW}/${TH};position:relative;vertical-align:middle;z-index:2147483001}button{all:unset;position:absolute;inset:0;border-radius:999px;cursor:default;box-shadow:0 18px 34px -14px #3b211655,0 4px 10px -4px #3b211630;touch-action:none;-webkit-tap-highlight-color:transparent}button:focus-visible{outline:3px solid #ff7fa8;outline-offset:8px}canvas{position:absolute;left:${-PX/TW*100}%;top:${-PY/TH*100}%;width:${W/TW*100}%;height:${H/TH*100}%;pointer-events:none}</style><canvas></canvas><button type=button role=switch aria-label="dark mode"></button>`;
  this.cv=this.shadowRoot.querySelector('canvas');this.g=this.cv.getContext('2d');this.sun=new Sun;this.b=this.shadowRoot.querySelector('button');this.f=this.f.bind(this)}
 get page(){return this.hasAttribute('page')?document.querySelector(this.getAttribute('page')):document.documentElement}
 get dark(){return this.page.dataset.theme==='dark'}
 set dark(v){this.theme(v?'dark':'light');this.snap()}
 theme(t){this.page.dataset.theme=t;this.page.style.colorScheme=t;this.b.setAttribute('aria-checked',t==='dark');if(this.hasAttribute('remember'))try{localStorage.theme=t}catch{}this.dispatchEvent(new CustomEvent('change',{bubbles:true,detail:{theme:t}}))}
 snap(){const s=this.sun,d=this.dark;s.act=null;s.set=s.night=s.x=d?1:0;s.heat=s.swell=s.hop=s.dip=s.behind=s.shades=s.tries=0;this.wake()}
 connectedCallback(){const s=this.sun,P=this.page,root=P===document.documentElement,off=(this.ac=new AbortController).signal;if(!P.dataset.theme){let t;try{t=this.hasAttribute('remember')&&localStorage.theme}catch{}this.theme(t||(matchMedia('(prefers-color-scheme: dark)').matches&&!this.hasAttribute('stubborn')?'dark':'light'))}else this.b.setAttribute('aria-checked',this.dark);
  this.light=new Light(root?document.body:P,root);
  s.onturn=t=>this.light.turn(t,()=>this.theme(t),getComputedStyle(P).getPropertyValue('--night').trim()||'#0b0b10');s.onhit=()=>this.punch();
  this.b.addEventListener('click',()=>{if(this.moved){this.moved=0;return}this.go()},{signal:off});let x0=null;
  this.b.addEventListener('pointerdown',e=>{if(s.act)return;x0=e.clientX;this.moved=0;this.b.setPointerCapture(e.pointerId)},{signal:off});
  this.b.addEventListener('pointermove',e=>{if(x0===null||s.act)return;const w=this.offsetWidth*.53,d=(e.clientX-x0)/w;if(Math.abs(d)>.12)s.drag=1;if(s.drag){const st=s.stubborn&&!this.dark&&s.tries<3,k=st?.62*(1-Math.exp(-Math.max(0,d)*1.5)):d;s.x=cl((this.dark?1:0)+k);if(st)s.heat=Math.max(s.heat,s.x*.4);this.wake()}},{signal:off});
  const up=()=>{x0=null;if(!s.drag)return;s.drag=0;this.moved=1;setTimeout(()=>this.moved=0,60);if(s.stubborn&&!this.dark&&s.tries<3?s.x>.2:this.dark?s.x<.5:s.x>.5)this.go();else this.wake()};this.b.addEventListener('pointerup',up,{signal:off});this.b.addEventListener('pointercancel',up,{signal:off});
  addEventListener('pointermove',e=>{const r=this.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,d=Math.hypot(dx,dy);this.ptr=[e.clientX,e.clientY];s.look=[cl(dx/r.width,-1,1),cl(dy/r.width,-1,1)];s.near=e.pointerType==='mouse'&&d<r.width*.85;this.wake()},{signal:off,passive:true});
  this.mo=new MutationObserver(()=>{const d=this.dark;this.b.setAttribute('aria-checked',d);if(!s.act&&!this.light.mode&&d!==s.set>.5)this.snap()});this.mo.observe(P,{attributes:true,attributeFilter:['data-theme']});this.io=new IntersectionObserver(([e])=>{this.seen=e.isIntersecting;this.wake()});this.io.observe(this);this.snap()}
 disconnectedCallback(){this.ac?.abort();this.mo?.disconnect();this.io?.disconnect();cancelAnimationFrame(this.raf);this.raf=0;this.light?.remove()}
 go(){const s=this.sun;if(s.act||this.light.mode)return;s.stubborn=this.hasAttribute('stubborn');if(calm.matches){this.dark=!this.dark;return}if(this.dark)s.play('wake');else if(s.stubborn&&s.tries<3){const a=['no','sneak','rage'][s.tries++];if(a==='rage')s.aim=this.at();s.play(a)}else s.play('bed');this.wake()}
 // where your mouse is, in his numbers
 at(){const a=this.getBoundingClientRect(),k=TW/a.width,p=this.ptr;if(!p)return null;const x=(p[0]-a.left)*k,y=(p[1]-a.top)*k;return x<-60||x>TW+60||y<-60||y>TH+60?null:[x,y]}
 // he hits it. it comes back
 punch(){if(!this.at())return;const r=this.page===document.documentElement?{left:0,top:0}:this.page.getBoundingClientRect(),[x,y]=this.ptr;this.fl={k:0,x:x-r.left,y:y-r.top,o:[r.left,r.top],d:this.at()[0]>TW/2?1:-1};this.page.style.cursor=this.b.style.cursor='none'}
 wake(){if(!this.raf&&this.isConnected){this.last=performance.now();this.raf=requestAnimationFrame(this.f)}}
 f(n){this.raf=0;if(this.seen===false&&!this.sun.act&&!this.light.mode)return;this.tick(Math.min(.05,(n-this.last)/1000));this.last=n;this.raf=requestAnimationFrame(this.f)}
 tick(dt){const s=this.sun,l=this.light,P=this.page,root=P===document.documentElement;s.stubborn=this.hasAttribute('stubborn');if(s.act==='rage'&&s.at<1.8)s.aim=this.at()||s.aim;s.step(dt);l.step(dt);
  const a=this.getBoundingClientRect(),r=root?{left:0,top:0}:P.getBoundingClientRect(),w=root?innerWidth:P.clientWidth,h=root?innerHeight:P.clientHeight;if(!w||!a.width)return;const d=Math.min(3,devicePixelRatio||1),k=a.width/TW,cw=Math.round(W*k*d),ch=Math.round(H*k*d),g=this.g;if(this.cv.width!==cw||this.cv.height!==ch){this.cv.width=cw;this.cv.height=ch}else{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cw,ch)}g.setTransform(k*d,0,0,k*d,PX*k*d,PY*k*d);s.draw(g,k);
  l.size(w,h,Math.min(d,w*h>1.2e6?1.5:2));const F=this.fl;if(F){F.k+=dt;const u=F.k/1.2,v=cl(u),e=Math.sin(PI*v),b=this.ptr;l.fly={x:mix(F.x,b[0]-F.o[0],io(v))+F.d*e*w*.36,y:mix(F.y,b[1]-F.o[1],io(v))-e*h*.34,r:u<1?F.d*io(v)*PI*6:0};if(u>=1){this.fl=l.fly=null;P.style.cursor=this.b.style.cursor=''}}
  l.draw(a.left-r.left+s.cx*k,a.top-r.top+Math.min(s.cy,TH*.6)*k,a.width,s.heat,dt)}
}
SunSwitch.Sun=Sun;SunSwitch.Light=Light;customElements.define('sun-switch',SunSwitch)})();
