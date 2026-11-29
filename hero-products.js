/* Home-page hero: 3D carousel of the Group's products (three.js). Replaces the earlier spacetime hero. */
(function(){
  var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var host=document.getElementById('prdHero');if(!host)return;var cv=host.querySelector('.prd-canvas');
  var r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});r.setClearColor(0x000000,0);
  r.setPixelRatio(Math.min(devicePixelRatio||1,innerWidth<820?1.5:2));
  r.outputEncoding=THREE.sRGBEncoding;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.05;
  r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;
  var scene=new THREE.Scene();scene.fog=new THREE.Fog(0x0a1426,40,160);
  function setBg(a,b,d){var c=document.createElement('canvas');c.width=512;c.height=512;var g=c.getContext('2d'),gr=g.createRadialGradient(256,256,10,256,256,470);
    gr.addColorStop(0,a);gr.addColorStop(.38,b);gr.addColorStop(.75,d);gr.addColorStop(1,'#03050d');g.fillStyle=gr;g.fillRect(0,0,512,512);
    var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;if(scene.background&&scene.background.dispose)scene.background.dispose();scene.background=t}
  setBg('#10264d','#0a1630','#050a18');
  var FX=typeof THREE.EffectComposer==='function'&&typeof THREE.UnrealBloomPass==='function';
  if(FX){r.toneMapping=THREE.NoToneMapping;r.outputEncoding=THREE.LinearEncoding}
  var cam=new THREE.PerspectiveCamera(38,1,0.1,240);

  /* reflections for the floor */
  (function(){
    var es=new THREE.Scene();es.add(new THREE.Mesh(new THREE.BoxGeometry(60,60,60),new THREE.MeshBasicMaterial({color:0x0a1224,side:THREE.BackSide})));
    function pn(w,h,col,k,x,y,z,ry,rx){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(col).multiplyScalar(k),side:THREE.DoubleSide}));m.position.set(x,y,z);m.rotation.y=ry||0;m.rotation.x=rx||0;es.add(m)}
    pn(46,46,0xffffff,1.22,0,28.5,0,0,Math.PI/2);pn(50,34,0xf2f6ff,1.15,0,4,28.5,Math.PI,0);pn(36,44,0xcfe0ff,.72,-28.5,0,0,Math.PI/2);pn(36,44,0xdfe6ff,.72,28.5,0,0,-Math.PI/2);
    var pm=new THREE.PMREMGenerator(r);scene.environment=pm.fromScene(es,0.03).texture;pm.dispose();
  })();
  scene.add(new THREE.AmbientLight(0x56739f,1.9));
  /* soft front light: wide, low and even (no hot spot) so the steel frames read with shape */
  scene.add(new THREE.HemisphereLight(0xf0f5ff,0x3f5580,2.6));
  var SL=new THREE.DirectionalLight(0xffffff,0);SL.castShadow=false;var sm=innerWidth<820?1024:2048;SL.shadow.mapSize.set(sm,sm);
  var sc=SL.shadow.camera;sc.left=-10;sc.right=10;sc.top=10;sc.bottom=-10;sc.near=1;sc.far=80;SL.shadow.bias=-.0005;scene.add(SL,SL.target);
  var front=new THREE.DirectionalLight(0xeaf1ff,0);front.position.set(0,4,30);scene.add(front);

  var root=new THREE.Group();scene.add(root);
  var floor=new THREE.Mesh(new THREE.CircleGeometry(70,96),new THREE.MeshStandardMaterial({color:0x0a1226,metalness:.2,roughness:.7,envMapIntensity:.15,transparent:true,opacity:.62,depthWrite:false}));
  floor.renderOrder=-1;floor.rotation.x=-Math.PI/2;floor.position.y=-4.4;root.add(floor);
  var tgrid=new THREE.GridHelper(90,90,0x6fb4ff,0x1d3b66);tgrid.material.transparent=true;tgrid.material.opacity=.28;tgrid.material.depthWrite=false;tgrid.position.y=-4.36;root.add(tgrid);
  var ringLine=new THREE.Mesh(new THREE.RingGeometry(10.9,11,160),new THREE.MeshBasicMaterial({color:0xe8bb55,side:THREE.DoubleSide,transparent:true,opacity:.65}));
  ringLine.rotation.x=-Math.PI/2;ringLine.position.y=-4.38;root.add(ringLine);

  /* baked dark-steel metal (matcap) for the central anchor */
  function matcap(hex){
    var R=(hex>>16)&255,G=(hex>>8)&255,B=hex&255;function sh(f){function c(v){return Math.max(0,Math.min(255,Math.round(v*f)))}return 'rgb('+c(R)+','+c(G)+','+c(B)+')'}
    var c=document.createElement('canvas');c.width=c.height=256;var g=c.getContext('2d');
    var v=g.createLinearGradient(0,0,0,256);v.addColorStop(0,sh(1.9));v.addColorStop(.4,sh(1.1));v.addColorStop(.5,sh(.3));v.addColorStop(.58,sh(.75));v.addColorStop(1,sh(.25));g.fillStyle=v;g.fillRect(0,0,256,256);
    var h=g.createLinearGradient(0,0,256,0);h.addColorStop(0,'rgba(111,216,255,.08)');h.addColorStop(.28,'rgba(0,0,0,0)');h.addColorStop(.72,'rgba(0,0,0,0)');h.addColorStop(1,'rgba(255,190,120,.32)');g.fillStyle=h;g.fillRect(0,0,256,256);
    var sp=g.createRadialGradient(92,76,0,92,76,56);sp.addColorStop(0,'rgba(255,255,255,1)');sp.addColorStop(.18,'rgba(255,255,255,.75)');sp.addColorStop(.5,'rgba(255,255,255,.18)');sp.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=sp;g.fillRect(0,0,256,256);
    var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;
  }
  var knot=new THREE.Mesh(new THREE.TorusKnotGeometry(1.7,.55,260,40,2,3),new THREE.MeshMatcapMaterial({matcap:matcap(0x4a7cc0)}));
  knot.position.y=.4;knot.scale.setScalar(1.35);root.add(knot);

  /* ---------- product panels (animated canvas textures) ---------- */
  var W=512,H=320,GOLD='#ffc43d',BLUE='#4aa8ff',TEAL='#2fe3c8',VIOLET='#a183ff';
  function rnd(i){var x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
  /* ---- flat vector illustration kit (drawn at 2x so edges stay razor sharp) ---- */
  var INK='#e8eef9',MUTE='#6f8fc0',DEEP='#24406b';
  function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
  function fillRR(g,x,y,w,h,r,col){rr(g,x,y,w,h,r);g.fillStyle=col;g.fill()}
  function ln(g,x1,y1,x2,y2,w,col){g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()}
  function circ(g,x,y,r,fill,stroke,w){g.beginPath();g.arc(x,y,r,0,Math.PI*2);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=w||3;g.stroke()}}
  var slabMat=new THREE.MeshStandardMaterial({color:0xc2cfe4,metalness:1,roughness:.32,envMapIntensity:1.22});
  function rrect(w,h,rd){var sh=new THREE.Shape(),x=-w/2,y=-h/2;sh.moveTo(x+rd,y);sh.lineTo(x+w-rd,y);sh.quadraticCurveTo(x+w,y,x+w,y+rd);sh.lineTo(x+w,y+h-rd);sh.quadraticCurveTo(x+w,y+h,x+w-rd,y+h);sh.lineTo(x+rd,y+h);sh.quadraticCurveTo(x,y+h,x,y+h-rd);sh.lineTo(x,y+rd);sh.quadraticCurveTo(x,y,x+rd,y);return sh}
  var slabGeo=new THREE.ExtrudeGeometry(rrect(6.7,4.35,.24),{depth:.2,bevelEnabled:true,bevelThickness:.06,bevelSize:.06,bevelSegments:5,curveSegments:14});slabGeo.translate(0,0,-.27);
  /* ---- colourful dashboard widgets (flat, multi-colour) ---- */
  var PAL=['#4aa8ff','#2fe3c8','#ffc43d','#ff7a59','#a183ff','#ff5fa8'];
  function lab(g,txt,x,y,col,sz){g.fillStyle=col||MUTE;g.font='500 '+(sz||10)+'px IBM Plex Mono, monospace';g.fillText(txt,x,y)}
  function panelW(g,x,y,w,h,title){fillRR(g,x,y,w,h,12,DEEP);rr(g,x+.5,y+.5,w-1,h-1,12);g.strokeStyle='rgba(150,180,220,.22)';g.lineWidth=1;g.stroke();lab(g,title,x+12,y+17,'#b9c8e3',10)}
  function grid(g,x,y,w,h){for(var i=0;i<=4;i++){var yy=y+h*i/4;g.strokeStyle='rgba(150,180,220,.14)';g.lineWidth=1;g.beginPath();g.moveTo(x,yy);g.lineTo(x+w,yy);g.stroke()}}
  function kpis(g,items,t){items.forEach(function(it,i){var x=24+i*158;fillRR(g,x,108,148,38,9,DEEP);fillRR(g,x,108,6,38,3,it[1]);lab(g,it[0],x+16,124,'#b9c8e3',10);fillRR(g,x+16,132,(110)*(.45+.4*Math.abs(Math.sin(t*.7+i*1.4))),6,3,it[1])})}
  function donut(g,cx,cy,R,th,segs,rot){var a0=rot||0;g.lineCap='butt';g.lineWidth=th;segs.forEach(function(sg){g.strokeStyle=sg[1];g.beginPath();g.arc(cx,cy,R,a0,a0+sg[0]*Math.PI*2-.05);g.stroke();a0+=sg[0]*Math.PI*2})}
  function bars(g,x,y,w,h,n,t,cols,seed){var bw=w/n;for(var i=0;i<n;i++){var v=.25+.7*rnd(i+(seed||0))*(.85+.15*Math.sin(t*1.3+i)),hh=h*v;fillRR(g,x+i*bw+2,y+h-hh,bw-6,hh,4,cols[i%cols.length])}}
  function line(g,x,y,w,h,col,ph,t,fill){var ly=y+h*.5;if(fill)grid(g,x,y,w,h);g.beginPath();for(var k=0;k<=w;k+=5){var yy=y+h*(.55-.28*Math.sin((k+t*40)*.035+ph)-.12*Math.sin((k+t*22)*.09+ph*2));ly=yy;k?g.lineTo(x+k,yy):g.moveTo(x+k,yy)}
    if(fill){g.save();g.lineTo(x+w,y+h);g.lineTo(x,y+h);g.closePath();g.globalAlpha=.22;g.fillStyle=col;g.fill();g.restore();g.beginPath();for(var k2=0;k2<=w;k2+=5){var y2=y+h*(.55-.28*Math.sin((k2+t*40)*.035+ph)-.12*Math.sin((k2+t*22)*.09+ph*2));k2?g.lineTo(x+k2,y2):g.moveTo(x+k2,y2)}}
    g.strokeStyle=col;g.lineWidth=3.5;g.lineCap='round';g.lineJoin='round';g.stroke();circ(g,x+w,ly,4.5,col);circ(g,x+w,ly,8,null,col,2)}
  function hbars(g,x,y,w,items,t){items.forEach(function(it,i){var yy=y+i*26;lab(g,it[0],x,yy+9,'#b9c8e3',10);fillRR(g,x+84,yy,w-84,12,6,DEEP);fillRR(g,x+84,yy,Math.max(12,(w-84)*it[1]*(.93+.07*Math.sin(t*1.5+i))),12,6,it[2])})}
  function heat(g,x,y,cols,rows,cs,t,sd){for(var r=0;r<rows;r++)for(var c=0;c<cols;c++){var v=(Math.sin(t*1.1+c*.6+r*1.1+(sd||0))+1)/2,col=PAL[(c+r*2)%PAL.length];g.globalAlpha=.3+.7*v;fillRR(g,x+c*cs,y+r*cs,cs-4,cs-4,4,col);g.globalAlpha=1}}
  /* ---- elegant instrument kit: chrome bezel, glass panels, glossy spheres, LCD (same craft as the speedometer) ---- */
  function dial(g,cx,cy,R){var b=g.createLinearGradient(cx-R-10,cy-R-10,cx+R+10,cy+R+10);b.addColorStop(0,'#f3f7ff');b.addColorStop(.22,'#8a98b3');b.addColorStop(.5,'#2b3752');b.addColorStop(.78,'#a9b6cd');b.addColorStop(1,'#e9eff9');
    circ(g,cx,cy,R+9,b);circ(g,cx,cy,R+4,'#0a1226');var f=g.createRadialGradient(cx-R*.15,cy-R*.22,R*.08,cx,cy,R+3);f.addColorStop(0,'#1b2f58');f.addColorStop(.7,'#0d1a36');f.addColorStop(1,'#070e20');circ(g,cx,cy,R+3,f)}
  function glass(g,x,y,w,h,r){r=r||12;var gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'rgba(40,66,112,.60)');gr.addColorStop(1,'rgba(14,26,52,.70)');rr(g,x,y,w,h,r);g.fillStyle=gr;g.fill();g.strokeStyle='rgba(150,180,230,.30)';g.lineWidth=1;g.stroke();g.strokeStyle='rgba(255,255,255,.10)';g.beginPath();g.moveTo(x+r,y+1.5);g.lineTo(x+w-r,y+1.5);g.stroke()}
  function sphere(g,x,y,r,col){var gr=g.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);gr.addColorStop(0,'#e8f0ff');gr.addColorStop(.38,col);gr.addColorStop(1,'rgba(10,18,40,.95)');circ(g,x,y,r,gr)}
  function lcd(g,x,y,w,h,txt,col){fillRR(g,x,y,w,h,6,'#050b18');rr(g,x,y,w,h,6);g.strokeStyle='rgba(111,180,255,.5)';g.lineWidth=1.2;g.stroke();g.fillStyle=col||'#7fe7ff';g.font='700 '+Math.round(h*.6)+'px IBM Plex Mono, monospace';g.textAlign='center';g.fillText(txt,x+w/2,y+h*.7);g.textAlign='left'}
  function meter(g,x,y,w,v,col){var tr=g.createLinearGradient(0,y,0,y+10);tr.addColorStop(0,'rgba(8,14,30,.9)');tr.addColorStop(1,'rgba(30,50,90,.7)');fillRR(g,x,y,w,10,5,tr);var f=g.createLinearGradient(x,0,x+w,0);f.addColorStop(0,col);f.addColorStop(1,'#ffffff');
    g.save();rr(g,x,y,Math.max(10,w*v),10,5);g.clip();g.fillStyle=col;g.fillRect(x,y,w,10);g.fillStyle='rgba(255,255,255,.22)';g.fillRect(x,y,w,4);g.restore()}
  /* ---- IGCSE Math Lab motion animation (ported from the igcse-mathlab project: car journey + distance-time and speed-time graphs) ---- */
  var MX={A:5,VMAX:25,T1:5,T2:11,T3:16,HOLD:2.5,DMAX:300,SMAX:30};MX.D1=.5*MX.A*MX.T1*MX.T1;MX.D2=MX.D1+MX.VMAX*(MX.T2-MX.T1);
  var MXC=['#fbbf24','#34d399','#fb7185','#94a3b8'],MXN=['ACCELERATION','CONSTANT SPEED','DECELERATION','STOPPED'];
  function mxAt(t){if(t<=MX.T1)return {v:MX.A*t,s:.5*MX.A*t*t,phase:0};if(t<=MX.T2)return {v:MX.VMAX,s:MX.D1+MX.VMAX*(t-MX.T1),phase:1};
    if(t<=MX.T3){var u=t-MX.T2;return {v:MX.VMAX-MX.A*u,s:MX.D2+MX.VMAX*u-.5*MX.A*u*u,phase:2}}return {v:0,s:MX.DMAX-25,phase:3}}
  function mxA(hex,a){var n=parseInt(hex.slice(1),16);return 'rgba('+((n>>16)&255)+','+((n>>8)&255)+','+(n&255)+','+a+')'}
  function mxGraph(g,r,kind,t){
    var yMax=kind==='dist'?MX.DMAX:MX.SMAX,f=function(tt){return kind==='dist'?mxAt(tt).s:mxAt(tt).v},cur=mxAt(Math.min(t,MX.T3));
    glass(g,r.x,r.y,r.w,r.h,12);
    var L=r.x+34,R=r.x+r.w-12,T=r.y+32,B=r.y+r.h-34;
    function X(tt){return L+(R-L)*tt/MX.T3}function Y(v){return B-(B-T)*v/yMax}
    g.textAlign='left';g.fillStyle='#fde68a';g.font='700 11px Playfair Display, Georgia, serif';g.fillText(kind==='dist'?'Distance\u2013time graph':'Speed\u2013time graph',r.x+12,r.y+17);
    var bands=[[0,MX.T1,0],[MX.T1,MX.T2,1],[MX.T2,MX.T3,2]];
    bands.forEach(function(b){g.fillStyle=mxA(MXC[b[2]],cur.phase===b[2]?.18:.07);g.fillRect(X(b[0]),T,X(b[1])-X(b[0]),B-T)});
    g.font='500 7.5px IBM Plex Mono, monospace';g.strokeStyle='rgba(255,255,255,.10)';g.fillStyle='rgba(203,213,225,.85)';g.lineWidth=1;g.textAlign='center';
    for(var tt=0;tt<=MX.T3;tt+=4){g.beginPath();g.moveTo(X(tt),T);g.lineTo(X(tt),B);g.stroke();g.fillText(String(tt),X(tt),B+10)}
    g.textAlign='right';var ys=kind==='dist'?100:10;for(var v=0;v<=yMax;v+=ys){g.beginPath();g.moveTo(L,Y(v));g.lineTo(R,Y(v));g.stroke();g.fillText(String(v),L-4,Y(v)+2.5)}
    g.strokeStyle='rgba(226,232,240,.7)';g.lineWidth=1.4;g.beginPath();g.moveTo(L,T-3);g.lineTo(L,B);g.lineTo(R+3,B);g.stroke();
    g.fillStyle='rgba(226,232,240,.85)';g.font='500 8px IBM Plex Mono, monospace';g.textAlign='center';g.fillText('Time (s)',(L+R)/2,B+21);
    g.save();g.translate(r.x+9,(T+B)/2);g.rotate(-Math.PI/2);g.fillText(kind==='dist'?'Distance (m)':'Speed (m/s)',0,0);g.restore();
    var tEnd=Math.min(t,MX.T3);
    if(kind==='speed'&&tEnd>0){g.fillStyle='rgba(122,162,255,.22)';g.beginPath();g.moveTo(X(0),B);for(var a=0;a<=tEnd;a+=.1)g.lineTo(X(a),Y(f(a)));g.lineTo(X(tEnd),Y(f(tEnd)));g.lineTo(X(tEnd),B);g.closePath();g.fill()}
    g.save();g.lineWidth=3;g.lineCap='round';g.lineJoin='round';
    bands.forEach(function(b){if(tEnd<=b[0])return;var end=Math.min(b[1],tEnd);g.strokeStyle=MXC[b[2]];g.shadowColor=mxA(MXC[b[2]],.7);g.shadowBlur=5;g.beginPath();
      for(var u=b[0];u<=end+1e-6;u+=.05){var px=X(Math.min(u,end)),py=Y(f(Math.min(u,end)));u===b[0]?g.moveTo(px,py):g.lineTo(px,py)}g.stroke()});g.restore();
    var px=X(tEnd),py=Y(f(tEnd)),col=MXC[cur.phase];
    g.setLineDash([3,3]);g.strokeStyle=mxA(col,.7);g.lineWidth=1;g.beginPath();g.moveTo(px,py);g.lineTo(px,B);g.moveTo(px,py);g.lineTo(L,py);g.stroke();g.setLineDash([]);
    var gl=g.createRadialGradient(px,py,0,px,py,11);gl.addColorStop(0,mxA(col,.85));gl.addColorStop(1,mxA(col,0));g.fillStyle=gl;g.beginPath();g.arc(px,py,11,0,7);g.fill();circ(g,px,py,3.4,'#ffffff');
    g.font='700 8.5px IBM Plex Mono, monospace';g.textAlign=px>(L+R)/2?'right':'left';g.fillStyle='#fff';
    g.fillText(kind==='dist'?f(tEnd).toFixed(0)+' m':f(tEnd).toFixed(1)+' m/s',px+(px>(L+R)/2?-7:7),py+(py>(T+B)/2?-9:12));
    var note=kind==='dist'?['curve gets steeper: speed increasing','straight line: constant speed','curve flattens: slowing down','total distance = '+(MX.DMAX-25)+' m']:['positive slope: acceleration','horizontal: no acceleration','negative slope: deceleration','area under graph = distance'];
    g.textAlign='center';g.font='700 8px IBM Plex Mono, monospace';g.fillStyle=MXC[cur.phase];g.fillText(note[cur.phase],r.x+r.w/2,r.y+r.h-7);g.textAlign='left'}
  function mxCar(g,gx,gy,k,v,s,braking){
    g.save();g.translate(gx,gy);g.scale(k,k);
    if(v>8){g.strokeStyle='rgba(190,215,255,'+(.5*Math.min(1,(v-8)/17))+')';g.lineWidth=3;for(var i=0;i<4;i++){var y=-14-i*12;g.beginPath();g.moveTo(-118,y);g.lineTo(-118-50-v*3,y);g.stroke()}}
    g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(0,1,112,6,0,0,7);g.fill();
    var body=g.createLinearGradient(0,-66,0,-17);body.addColorStop(0,'#eaf1ff');body.addColorStop(.35,'#8fa4cc');body.addColorStop(.6,'#3b4d73');body.addColorStop(1,'#1a2542');
    g.beginPath();g.moveTo(-106,-17);g.lineTo(-106,-34);g.quadraticCurveTo(-106,-40,-98,-41);g.lineTo(-74,-43);g.bezierCurveTo(-60,-44,-52,-63,-32,-66);g.lineTo(8,-66);g.bezierCurveTo(28,-65,42,-53,56,-46);g.lineTo(88,-42);g.quadraticCurveTo(104,-40,107,-30);g.lineTo(108,-17);g.closePath();g.fillStyle=body;g.fill();
    g.fillStyle='rgba(14,26,56,.9)';g.beginPath();g.moveTo(-46,-45);g.lineTo(-32,-61);g.lineTo(6,-61);g.lineTo(34,-48);g.lineTo(-46,-45);g.closePath();g.fill();
    g.fillStyle=braking?'#ff3b4e':'#a8283a';g.fillRect(-106,-32,7,8);g.fillStyle='#fff1b8';g.fillRect(100,-34,7,6);
    [-62,66].forEach(function(wx){g.fillStyle='#070b16';g.beginPath();g.arc(wx,-17,18,0,7);g.fill();g.fillStyle='#b9c4d8';g.beginPath();g.arc(wx,-17,11,0,7);g.fill();
      g.strokeStyle='#4a5878';g.lineWidth=3;for(var q=0;q<5;q++){var an=s/.5*.0+q*1.2566+s*.12;g.beginPath();g.moveTo(wx,-17);g.lineTo(wx+Math.cos(an)*10,-17+Math.sin(an)*10);g.stroke()}});
    g.restore()}
  var P=[
   {n:'ZULFIQUODE',t:'Predicting financial crises before they arrive',c:GOLD,d:function(g,t){
      var cx=172,cy=203,R=70,S0=Math.PI*5/6,SW=Math.PI*4/3,v=.68+.06*Math.sin(t*.8),ang=S0+v*SW;
      /* chrome bezel */
      var bz=g.createLinearGradient(cx-R-30,cy-R-30,cx+R+30,cy+R+30);bz.addColorStop(0,'#f3f7ff');bz.addColorStop(.22,'#8a98b3');bz.addColorStop(.5,'#2b3752');bz.addColorStop(.78,'#a9b6cd');bz.addColorStop(1,'#e9eff9');
      circ(g,cx,cy,R+33,bz);circ(g,cx,cy,R+27,'#0a1226');circ(g,cx,cy,R+25,null,'rgba(200,215,240,.35)',1.5);
      /* dial face */
      var face=g.createRadialGradient(cx-10,cy-16,6,cx,cy,R+24);face.addColorStop(0,'#1b2f58');face.addColorStop(.7,'#0d1a36');face.addColorStop(1,'#070e20');circ(g,cx,cy,R+24,face);
      g.save();g.beginPath();g.arc(cx,cy,R+24,0,Math.PI*2);g.clip();
      for(var rr2=R+22;rr2>10;rr2-=7){g.strokeStyle='rgba(255,255,255,.025)';g.lineWidth=1;g.beginPath();g.arc(cx,cy,rr2,0,Math.PI*2);g.stroke()}   /* fine machined rings */
      g.restore();
      /* coloured scale band (green > amber > red) */
      [[0,.55,'#2fe38a'],[.55,.8,'#ffc43d'],[.8,1,'#ff3d5a']].forEach(function(z){g.lineCap='butt';g.lineWidth=6;g.strokeStyle=z[2];g.beginPath();g.arc(cx,cy,R+14,S0+z[0]*SW+.01,S0+z[1]*SW-.01);g.stroke()});
      /* ticks and numerals */
      for(var i=0;i<=50;i++){var f=i/50,aa=S0+f*SW,maj=i%10===0,mid=i%5===0,r1=R+8,r2=R-(maj?7:mid?4:1);ln(g,cx+Math.cos(aa)*r1,cy+Math.sin(aa)*r1,cx+Math.cos(aa)*r2,cy+Math.sin(aa)*r2,maj?2.6:1.2,maj?'#ffffff':'rgba(220,230,250,.65)')}
      g.fillStyle='#ffffff';g.font='400 17px Bebas Neue, Impact, sans-serif';g.textAlign='center';
      for(var k=0;k<=5;k++){var ak=S0+k/5*SW;g.fillText(String(k*20),cx+Math.cos(ak)*(R-22),cy+Math.sin(ak)*(R-22)+5)}g.textAlign='left';
      /* needle with soft drop shadow */
      g.save();g.translate(cx+2,cy+3);g.rotate(ang);g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.moveTo(-16,-3);g.lineTo(R+6,-.8);g.lineTo(R+6,.8);g.lineTo(-16,3);g.closePath();g.fill();g.restore();
      g.save();g.translate(cx,cy);g.rotate(ang);
      var nd=g.createLinearGradient(0,-3,0,3);nd.addColorStop(0,'#ff6b6b');nd.addColorStop(.5,'#e01e37');nd.addColorStop(1,'#8e1022');
      g.beginPath();g.moveTo(-16,-3.2);g.lineTo(R+6,-.9);g.lineTo(R+8,0);g.lineTo(R+6,.9);g.lineTo(-16,3.2);g.closePath();g.fillStyle=nd;g.fill();g.restore();
      /* chrome hub */
      var hub=g.createLinearGradient(cx-12,cy-12,cx+12,cy+12);hub.addColorStop(0,'#ffffff');hub.addColorStop(.45,'#8b9bb8');hub.addColorStop(1,'#2d3a58');
      circ(g,cx,cy,13,hub);circ(g,cx,cy,13,null,'rgba(10,18,40,.7)',1.5);circ(g,cx,cy,4.5,'#e01e37');
      /* LCD read-out and warning lamp */
      fillRR(g,cx-30,cy+26,60,22,6,'#050b18');rr(g,cx-30,cy+26,60,22,6);g.strokeStyle='rgba(111,180,255,.5)';g.lineWidth=1.2;g.stroke();
      g.fillStyle='#7fe7ff';g.font='700 15px IBM Plex Mono, monospace';g.textAlign='center';g.fillText(Math.round(v*100)+'%',cx,cy+42);
      g.fillStyle='#8fa6cc';g.font='500 8px IBM Plex Mono, monospace';g.fillText('CRISIS INDEX',cx,cy-26);g.textAlign='left';
      circ(g,cx+34,cy+37,4,Math.sin(t*3)>0?'#ffb02e':'#6a4a12');
      /* soft glass reflection (very subtle) */
      g.save();g.beginPath();g.arc(cx,cy,R+24,0,Math.PI*2);g.clip();var gl=g.createLinearGradient(cx-R,cy-R,cx+R*.4,cy+R*.2);gl.addColorStop(0,'rgba(255,255,255,.10)');gl.addColorStop(1,'rgba(255,255,255,0)');
      g.beginPath();g.ellipse(cx-18,cy-30,R+10,R*.6,-.5,0,Math.PI*2);g.fillStyle=gl;g.fill();g.restore();
      /* right-hand panel */
      var x0=326;lab(g,'CRISIS PROBABILITY INDEX',x0,122,'#b9c8e3',10);
      fillRR(g,x0,130,150,22,11,'rgba(255,122,89,.18)');circ(g,x0+13,141,4.5,Math.sin(t*3)>0?'#ff7a59':'#8a4a3a');lab(g,'ELEVATED RISK',x0+24,145,'#ffb59f',11);
      [['CREDIT',.78,'#ff5f6d'],['LIQUIDITY',.62,'#ff9a4d'],['CONTAGION',.55,'#ffc43d'],['FX',.41,'#4cd6a0'],['SOVEREIGN',.71,'#ff8a5b']].forEach(function(it,i){
        var y=166+i*25;lab(g,it[0],x0,y+9,'#b9c8e3',10);fillRR(g,x0+66,y,96,11,5.5,DEEP);fillRR(g,x0+66,y,Math.max(11,96*it[1]*(.94+.06*Math.sin(t*1.5+i))),11,5.5,it[2])})}},
   {n:'BLACKIRON TIMES',t:'Financial news and intelligence for institutional audiences',c:BLUE,d:function(g,t){
      var S=[['GEOPOLITICAL','Nov 25, 2026',"Yemen's Houthis Threaten to Target Jeddah and Other Saudi Red Sea Ports"],
             ['ANALYSIS','Nov 21, 2026',"ZulfiQode Predictions: The AI Bubble Is Finally Cracking \u2014 Could the Collapse Trigger America's Next Financial Crisis?"],
             ['OPINION','Nov 12, 2026',"Nvidia's Chip Trail: The Alleged China Connection Behind a Complex Network of Companies"],
             ['ANALYSIS','Nov 12, 2026',"Polymarket and the Rise of Prediction Markets: Where People Trade on the Future"]];
      function wrapT(txt,maxW,maxL){var w=txt.split(' '),ls=[],cur='';w.forEach(function(x){var n=cur?cur+' '+x:x;if(g.measureText(n).width>maxW&&cur){ls.push(cur);cur=x}else cur=n});if(cur)ls.push(cur);return ls.slice(0,maxL)}
      g.fillStyle='#ffb02e';g.font='700 10px IBM Plex Mono, monospace';g.fillText('TOP STORIES',26,121);ln(g,104,117,372,117,1,'rgba(150,180,230,.3)');
      fillRR(g,420,108,64,18,9,'rgba(8,14,30,.9)');circ(g,432,117,4,Math.sin(t*4)>0?'#ff4d5e':'#7a2a33');lab(g,'LIVE',442,121,'#ffffff',9);
      var hl=Math.floor(t/2.2)%S.length;
      S.forEach(function(st,i){var y=130+i*42,on=i===hl;glass(g,24,y,464,38,10);
        if(on){fillRR(g,24,y,464,38,10,'rgba(74,168,255,.16)')}
        var bar=g.createLinearGradient(0,y,0,y+38);bar.addColorStop(0,'#ffcf5a');bar.addColorStop(1,'#ff8a2a');fillRR(g,24,y,4,38,2,on?bar:'#4a6a9c');
        g.fillStyle='#ffb02e';g.font='700 8.5px IBM Plex Mono, monospace';g.fillText(st[0],38,y+11);
        g.fillStyle='#8fa6cc';g.font='500 8.5px IBM Plex Mono, monospace';g.fillText(st[1],38+g.measureText(st[0]).width+10,y+11);
        g.fillStyle='#f4f7ff';g.font='700 11px Playfair Display, Georgia, serif';
        wrapT(st[2],436,2).forEach(function(l,k){g.fillText(l,38,y+23+k*11.5)})})}},
   {n:'GULF SWF INTELLIGENCE',t:'Sovereign wealth fund filing surveillance at institutional grade',c:TEAL,d:function(g,t){
      var cx=112,cy=206,R=62,a=(t*1.1)%(Math.PI*2);dial(g,cx,cy,R);
      g.strokeStyle='rgba(111,180,255,.28)';g.lineWidth=1;[.33,.66,1].forEach(function(f){g.beginPath();g.arc(cx,cy,R*f,0,7);g.stroke()});
      ln(g,cx-R,cy,cx+R,cy,1,'rgba(111,180,255,.22)');ln(g,cx,cy-R,cx,cy+R,1,'rgba(111,180,255,.22)');
      for(var k=0;k<26;k++){g.fillStyle='rgba(47,227,200,'+(.34*(1-k/26))+')';g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,R,a-(k+1)*.045,a-k*.045);g.closePath();g.fill()}
      ln(g,cx,cy,cx+Math.cos(a)*R,cy+Math.sin(a)*R,2,'#9ff5e3');
      var F=[['ADIA',.8,.62,'#4aa8ff'],['PIF',2.1,.45,'#2fe3c8'],['QIA',3.3,.7,'#ffc43d'],['MUBADALA',4.4,.55,'#ff7a59'],['ADQ',5.5,.38,'#a183ff']];
      F.forEach(function(f){var d=(((a-f[1])%(Math.PI*2))+Math.PI*2)%(Math.PI*2),al=.25+.75*Math.exp(-d*1.1),bx=cx+Math.cos(f[1])*R*f[2],by=cy+Math.sin(f[1])*R*f[2];
        g.globalAlpha=al;circ(g,bx,by,4,f[3]);circ(g,bx,by,8,null,f[3],1.5);g.globalAlpha=1});
      circ(g,cx,cy,3,'#9ff5e3');
      lab(g,'FUND FILINGS',214,122,'#b9c8e3',10);
      F.forEach(function(f,i){var y=132+i*33;glass(g,214,y,274,28,9);circ(g,230,y+14,5,f[3]);
        g.fillStyle='#f4f7ff';g.font='700 12px IBM Plex Mono, monospace';g.fillText(f[0],244,y+18);
        fillRR(g,356,y+8,56,12,6,'rgba(8,14,30,.85)');lab(g,'13D / 13G',362,y+17,'#8fd4ff',8);
        meter(g,422,y+9,54,.35+.55*Math.abs(Math.sin(t*.8+i*1.3)),f[3])})}},
   {n:'AI RESEARCH & LLM TRAINING',t:'Frontier model evaluation and STEM-grade training data engineering',c:VIOLET,d:function(g,t){
      glass(g,24,108,310,190,14);
      var L=[3,5,6,5,3],X0=62,DX=62,Y0=132,Y1=282,nodes=[];
      L.forEach(function(n,l){var col=[];for(var i=0;i<n;i++)col.push([X0+l*DX,Y0+(Y1-Y0)*(i+.5)/n]);nodes.push(col)});
      function act(l,i){return (Math.sin(t*1.5+l*1.3+i*.9)+1)/2}
      var cc=0;
      for(var l=0;l<L.length-1;l++){nodes[l].forEach(function(a,i){nodes[l+1].forEach(function(b,j){
        var w=(Math.sin(i*3.1+j*1.7+l)+1)/2;g.strokeStyle='rgba(161,131,255,'+(.06+.2*w*(act(l,i)*.6+.4))+')';g.lineWidth=1;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();
        var h=rnd(cc++);if(h>.64){var f=(t*.5+h*5)%1;g.fillStyle='rgba(159,245,255,.9)';g.beginPath();g.arc(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,1.9,0,7);g.fill()}})})}
      var cols=['#59d6ff','#a183ff','#ff7ad1'];
      nodes.forEach(function(col,l){col.forEach(function(n,i){var a=act(l,i),c=cols[Math.min(2,Math.floor(a*3))];circ(g,n[0],n[1],12,null,'rgba(200,215,255,.45)',1.2);sphere(g,n[0],n[1],8+a*2,c)})});
      g.textAlign='center';['INPUT','HIDDEN','HIDDEN','HIDDEN','OUTPUT'].forEach(function(n,l){lab(g,n,X0+l*DX,293,'#6f8fc0',8)});g.textAlign='left';
      glass(g,346,108,142,112,12);lab(g,'ATTENTION',358,125,'#b9c8e3',9);
      for(var r=0;r<6;r++)for(var c2=0;c2<8;c2++){var d=Math.abs(r-c2*.75),v=Math.max(0,1-d/3)*(.6+.4*Math.sin(t*1.2+c2*.8+r)),k=Math.max(0,Math.min(1,v));g.fillStyle='rgba('+Math.round(110+90*k)+','+Math.round(90+70*k)+',255,'+(.18+.8*k)+')';rr(g,358+c2*15,132+r*13,12,10,2);g.fill()}
      glass(g,346,228,142,70,12);lab(g,'TRAINING LOSS',358,245,'#b9c8e3',9);
      g.beginPath();for(var x=0;x<=118;x+=4){var y=262-(-30*Math.exp(-x/38))*-1+(-6*Math.sin((x+t*40)*.12)*Math.exp(-x/60));x?g.lineTo(358+x,y):g.moveTo(358+x,y)}
      g.strokeStyle='#2fe3c8';g.lineWidth=2.4;g.lineCap='round';g.lineJoin='round';g.stroke()}},
   {n:'QUANTITATIVE FINANCE',t:'Institutional-grade modeling for PSX, Gulf, and global markets',c:GOLD,d:function(g,t){
      glass(g,24,108,362,192,14);
      var N={rates:[62,146,'RATES',0],infl:[62,204,'INFLATION',0],oil:[62,262,'OIL',0],fx:[144,168,'FX',1],credit:[144,240,'CREDIT',1],eq:[226,144,'EQUITY',2],bond:[226,204,'BONDS',2],gold:[226,264,'GOLD',2],port:[322,204,'PORTFOLIO',3]};
      var POS='#2fe3c8',NEG='#ff6b6b';
      var E=[['rates','fx',1,.8],['rates','credit',-1,.6],['infl','fx',-1,.6],['infl','credit',1,.9],['oil','fx',-1,.45],['oil','credit',1,.5],['fx','eq',1,.7],['fx','gold',1,.6],['credit','eq',-1,.8],['credit','bond',-1,.7],['credit','gold',1,.5],['eq','port',1,1],['bond','port',1,.7],['gold','port',1,.5]];
      function pw(k){return k===3?88:k===2?62:k===1?52:66}
      function bez(a,b,f){var x0=a[0]+pw(a[3])/2,y0=a[1],x3=b[0]-pw(b[3])/2,y3=b[1],dx=(x3-x0)*.5,u=1-f;return [u*u*u*x0+3*u*u*f*(x0+dx)+3*u*f*f*(x3-dx)+f*f*f*x3,u*u*u*y0+3*u*u*f*y0+3*u*f*f*y3+f*f*f*y3]}
      E.forEach(function(e,i){var a=N[e[0]],b=N[e[1]],col=e[2]>0?POS:NEG,x0=a[0]+pw(a[3])/2,y0=a[1],x3=b[0]-pw(b[3])/2,y3=b[1],dx=(x3-x0)*.5;
        g.lineCap='round';g.strokeStyle=col;g.globalAlpha=.14;g.lineWidth=4+e[3]*3;g.beginPath();g.moveTo(x0,y0);g.bezierCurveTo(x0+dx,y0,x3-dx,y3,x3,y3);g.stroke();
        g.globalAlpha=.7;g.lineWidth=1+e[3]*1.6;g.beginPath();g.moveTo(x0,y0);g.bezierCurveTo(x0+dx,y0,x3-dx,y3,x3,y3);g.stroke();g.globalAlpha=1;
        var ah=bez(a,b,.985),ab=bez(a,b,.93),an=Math.atan2(ah[1]-ab[1],ah[0]-ab[0]);
        g.fillStyle=col;g.beginPath();g.moveTo(x3,y3);g.lineTo(x3-7*Math.cos(an-.45),y3-7*Math.sin(an-.45));g.lineTo(x3-7*Math.cos(an+.45),y3-7*Math.sin(an+.45));g.closePath();g.fill();
        var f=(t*.45+i*.17)%1,pt=bez(a,b,f);circ(g,pt[0],pt[1],2,'#e8f4ff')});
      var LC=['#4aa8ff','#a183ff','#ffc43d','#ffc43d'];
      for(var k in N){var n=N[k],w=pw(n[3]),h=n[3]===3?27:23,gr=g.createLinearGradient(0,n[1]-h/2,0,n[1]+h/2);gr.addColorStop(0,'#223a68');gr.addColorStop(1,'#0e1b3a');
        rr(g,n[0]-w/2,n[1]-h/2,w,h,h/2);g.fillStyle=gr;g.fill();g.strokeStyle=LC[n[3]];g.lineWidth=n[3]===3?2.2:1.5;g.stroke();
        g.fillStyle=n[3]===3?'#ffe9b0':'#e8f0ff';g.font='700 '+(n[3]===3?10:9)+'px IBM Plex Mono, monospace';g.textAlign='center';g.fillText(n[2],n[0],n[1]+3.5);g.textAlign='left'}
      circ(g,36,291,3.5,POS);lab(g,'POSITIVE',44,294,'#8fa6cc',8);circ(g,100,291,3.5,NEG);lab(g,'NEGATIVE',108,294,'#8fa6cc',8);
      dial(g,438,170,34);donut(g,438,170,26,12,[[.45,PAL[2]],[.3,PAL[0]],[.25,PAL[4]]],t*.3);
      g.fillStyle='#e8f0ff';g.font='400 14px Bebas Neue, Impact, sans-serif';g.textAlign='center';g.fillText('PORTFOLIO',438,174);g.textAlign='left';
      [['EQUITY',PAL[2]],['BONDS',PAL[0]],['GOLD',PAL[4]]].forEach(function(it,i){var y=236+i*20;circ(g,406,y,4.5,it[1]);lab(g,it[0],418,y+3.5,'#d6e4ff',10)})}},
   {n:'FERROQUANT CAPITAL',t:'Quantitative strategies and hedge fund management at institutional grade',c:GOLD,d:function(g,t){
      glass(g,24,108,300,190,14);grid(g,38,128,272,120);
      var NC=18,STEP=.34,BUILD=.32,HOLD=2.4,cyc=NC*STEP+BUILD+HOLD,ph=t%cyc,top=130,bot=248,H=bot-top,prev=.1,vol0=288,closes=[];
      function Y(v){return bot-v*H}
      for(var i=0;i<NC;i++){
        var target=.14+.66*(i/(NC-1))+.17*Math.sin(i*.85-.6)+(rnd(i+11)-.5)*.05,o=prev,c=Math.max(.06,Math.min(.94,target)),big=Math.abs(c-o)>.08,
            hi=Math.max(o,c)+.02+rnd(i+21)*(big?.06:.1),lo=Math.min(o,c)-.02-rnd(i+31)*(big?.06:.1);prev=c;
        var p=Math.max(0,Math.min(1,(ph-i*STEP)/BUILD));if(p<=0)continue;
        var e=1-Math.pow(1-p,3),up=c>o,base=up?'#2fe38a':'#ff5c70',lite=up?'#8bf5c0':'#ffa0ac',cx=40+i*14.8,cc=o+(c-o)*e,w0=up?lo:hi,w1=w0+((up?hi:lo)-w0)*e;
        ln(g,cx+4.5,Y(w0),cx+4.5,Y(w1),1.6,base);
        var yTop=Math.min(Y(o),Y(cc)),hgt=Math.max(2,Math.abs(Y(cc)-Y(o))),gr=g.createLinearGradient(0,yTop,0,yTop+hgt);gr.addColorStop(0,lite);gr.addColorStop(1,base);fillRR(g,cx,yTop,9,hgt,1.5,gr);
        var vh=(5+16*rnd(i+41)*(.5+Math.abs(c-o)*6))*e,vg=g.createLinearGradient(0,vol0-vh,0,vol0);vg.addColorStop(0,base);vg.addColorStop(1,'rgba(10,18,40,.4)');g.globalAlpha=.7;fillRR(g,cx,vol0-vh,9,vh,1.5,vg);g.globalAlpha=1;
        closes.push([cx+4.5,Y(cc)]);
      }
      if(closes.length>3){g.beginPath();closes.forEach(function(q,i){var s=0,n=0;for(var k=Math.max(0,i-3);k<=i;k++){s+=closes[k][1];n++}i?g.lineTo(q[0],s/n):g.moveTo(q[0],s/n)});g.strokeStyle='#ffc43d';g.lineWidth=2;g.lineJoin='round';g.lineCap='round';g.stroke()}
      glass(g,336,108,152,190,14);lab(g,'STRATEGY MIX',350,126,'#b9c8e3',9);
      [['EQ',.7,PAL[0]],['FX',.5,PAL[1]],['VOL',.62,PAL[2]],['RATES',.4,PAL[4]]].forEach(function(it,i){var y=146+i*34;lab(g,it[0],350,y+8,'#d6e4ff',10);meter(g,350,y+14,124,it[1]*(.94+.06*Math.sin(t*1.5+i)),it[2])})}},
   {n:'BLACK IRON FINTECH',t:'AI-powered accounting and finance software for modern enterprises',c:BLUE,d:function(g,t){
      function hx(sd,n){var s='';for(var i=0;i<n;i++)s+='0123456789ABCDEF'.charAt(Math.floor(rnd(sd*7.3+i*3.1+1.7)*16));return s}
      glass(g,24,108,300,190,14);lab(g,'BLOCKCHAIN LEDGER',38,126,'#b9c8e3',9);
      var PER=3.4,idx=Math.floor(t/PER),ph=(t%PER)/PER,sl=Math.max(0,(ph-.8)/.2);sl=sl*sl*(3-2*sl);
      g.save();rr(g,24,132,300,106,0);g.clip();
      var BW=78,BH=88,BY=140,GAP=20;
      function bx(k){return 40+(k-sl)*(BW+GAP)}
      /* chain links and travelling confirmation pulses */
      for(var k=0;k<3;k++){var x0=bx(k)+BW,x1=bx(k+1),cx=(x0+x1)/2,cy=BY+BH/2;
        g.strokeStyle='#8fb4e8';g.lineWidth=2.2;rr(g,cx-12,cy-5,15,10,5);g.stroke();rr(g,cx-3,cy-5,15,10,5);g.stroke();
        var f=((t*.9+k*.3)%1);circ(g,x0+(x1-x0)*f,cy,2.4,'#9ff5e3')}
      for(var k2=0;k2<4;k2++){
        var bi=idx-2+k2,x=bx(k2),mining=(k2===2&&sl===0)||k2===3,prog=k2===2?Math.min(1,ph/.78):0,done=!mining||prog>=1,acc=done?'#2fe3c8':'#ffc43d';
        var gr=g.createLinearGradient(0,BY,0,BY+BH);gr.addColorStop(0,'#26427a');gr.addColorStop(1,'#0d1a38');rr(g,x,BY,BW,BH,10);g.fillStyle=gr;g.fill();g.strokeStyle=acc;g.lineWidth=1.6;g.stroke();
        g.fillStyle='rgba(255,255,255,.10)';g.fillRect(x+8,BY+1.5,BW-16,1);
        lab(g,'BLOCK',x+8,BY+14,'#9fb2d4',7.5);g.fillStyle=acc;g.font='700 9px IBM Plex Mono, monospace';g.fillText('#'+hx(bi,3),x+42,BY+14);
        lab(g,'PREV',x+8,BY+30,'#6f8fc0',7);g.fillStyle='#cfe0ff';g.font='500 8.5px IBM Plex Mono, monospace';g.fillText(hx(bi-1,6),x+8,BY+40);
        lab(g,'HASH',x+8,BY+54,'#6f8fc0',7);g.fillStyle=done?'#e8f4ff':'#ffd98a';g.fillText(done?hx(bi,6):hx(Math.floor(t*16)+bi*3,6),x+8,BY+64);
        for(var q=0;q<4;q++)fillRR(g,x+8+q*16,BY+72,12,7,2,acc);
        if(mining&&!done){g.fillStyle='rgba(8,14,30,.8)';g.fillRect(x+6,BY+BH-5,BW-12,3);g.fillStyle='#ffc43d';g.fillRect(x+6,BY+BH-5,(BW-12)*prog,3)}}
      g.restore();
      /* peer network reaching consensus */
      lab(g,'CONSENSUS',38,254,'#9fb2d4',8);
      var NX=[78,132,186,240,294],NYv=[276,266,280,266,276];
      for(var a=0;a<4;a++){ln(g,NX[a],NYv[a],NX[a+1],NYv[a+1],1.4,'rgba(111,180,255,.5)');var f2=((t*.8+a*.27)%1);circ(g,NX[a]+(NX[a+1]-NX[a])*f2,NYv[a]+(NYv[a+1]-NYv[a])*f2,2,'#9ff5e3')}
      ln(g,NX[0],NYv[0],NX[2],NYv[2],1,'rgba(111,180,255,.25)');ln(g,NX[2],NYv[2],NX[4],NYv[4],1,'rgba(111,180,255,.25)');
      NX.forEach(function(x,i){var ok=((t*1.2+i*.5)%2.5)>.9;sphere(g,x,NYv[i],7,ok?'#2fe3c8':'#6f8fc0')});
      /* ledger feed */
      glass(g,336,108,152,190,14);lab(g,'LEDGER FEED',350,126,'#b9c8e3',9);
      g.save();rr(g,336,134,152,158,0);g.clip();
      var RH=34,off=(t*16)%RH,base=Math.floor(t*16/RH),L=['PAYMENT','INVOICE','TRANSFER','AUDIT','SETTLE','RECEIPT'],C=['#4aa8ff','#ffc43d','#2fe3c8','#a183ff','#ff7a59','#2fe3c8'];
      for(var r=0;r<6;r++){var y=140+r*RH-off,id=base+(5-r),ci=Math.floor(rnd(id)*6);if(y>290||y<130)continue;
        fillRR(g,346,y,132,28,9,'rgba(8,14,30,.6)');rr(g,346,y,132,28,9);g.strokeStyle='rgba(150,180,230,.25)';g.lineWidth=1;g.stroke();
        circ(g,360,y+14,5,C[ci]);g.fillStyle='#e8f0ff';g.font='700 9px IBM Plex Mono, monospace';g.fillText(L[ci],370,y+12);lab(g,'0x'+hx(id,5),370,y+23,'#7f9bc8',7.5);
        g.strokeStyle='#2fe3c8';g.lineWidth=1.8;g.lineCap='round';g.beginPath();g.moveTo(458,y+14);g.lineTo(462,y+18);g.lineTo(469,y+9);g.stroke()}
      g.restore()}},
   {n:'DATAVIZ INTELLIGENCE',t:'Interactive data visualization for product teams and commercial companies',c:VIOLET,d:function(g,t){
      glass(g,24,108,296,190,14);lab(g,'LIVE HEATMAP',38,126,'#b9c8e3',9);
      for(var y=0;y<5;y++)for(var x=0;x<9;x++){var v=(Math.sin(t*1.1+x*.6+y*1.1)+1)/2,col=PAL[(x+y*2)%PAL.length],gr=g.createLinearGradient(0,136+y*32,0,136+y*32+27);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(20,34,70,.9)');g.globalAlpha=.3+.7*v;fillRR(g,38+x*31,136+y*32,27,27,6,gr);g.globalAlpha=1}
      [[392,160,'LIVE',.62,'#2fe3c8'],[392,252,'OHLC',.45,'#ffc43d']].forEach(function(m,i){var cx=m[0],cy=m[1],R=30;dial(g,cx,cy,R);
        for(var k=0;k<=20;k++){var f=k/20,aa=Math.PI*.8+f*Math.PI*1.4;ln(g,cx+Math.cos(aa)*(R-1),cy+Math.sin(aa)*(R-1),cx+Math.cos(aa)*(R-(k%5?4:8)),cy+Math.sin(aa)*(R-(k%5?4:8)),k%5?1:1.8,'rgba(230,240,255,.7)')}
        var v=m[3]+.1*Math.sin(t*.9+i*2),ang=Math.PI*.8+v*Math.PI*1.4;g.save();g.translate(cx,cy);g.rotate(ang);g.fillStyle='#e01e37';g.beginPath();g.moveTo(-6,-2);g.lineTo(R-6,-.7);g.lineTo(R-6,.7);g.lineTo(-6,2);g.closePath();g.fill();g.restore();circ(g,cx,cy,4,'#cfd9ee');
        g.fillStyle=m[4];g.font='500 8px IBM Plex Mono, monospace';g.textAlign='center';g.fillText(m[2],cx,cy+R+22);g.textAlign='left'})}}
   ,{n:'ECONOMICS THINK TANK',t:'Independent macro research, policy analysis and economic modelling',c:GOLD,d:function(g,t){
      glass(g,24,108,300,190,14);lab(g,'MACRO INDICATORS',38,126,'#b9c8e3',9);grid(g,38,138,272,112);
      line(g,38,138,272,112,'#ffc43d',0,t,true);line(g,38,138,272,112,'#4aa8ff',1.9,t,false);line(g,38,138,272,112,'#2fe3c8',3.7,t,false);
      [['GROWTH','#ffc43d'],['INFLATION','#4aa8ff'],['RATES','#2fe3c8']].forEach(function(it,i){circ(g,46+i*88,274,4,it[1]);lab(g,it[0],56+i*88,277,'#d6e4ff',9)});
      glass(g,336,108,152,190,14);lab(g,'OUTPUT',350,126,'#b9c8e3',9);
      [['PAPERS','#ffc43d'],['POLICY BRIEFS','#4aa8ff'],['MODELS','#2fe3c8'],['DATASETS','#a183ff']].forEach(function(it,i){var y=146+i*37;lab(g,it[0],350,y+8,'#d6e4ff',10);meter(g,350,y+15,124,.35+.55*Math.abs(Math.sin(t*.7+i*1.4)),it[1])})}}
   ,{n:'IGCSE MATH LAB',t:'Cambridge IGCSE mathematics: visual lessons, practice and exam preparation',c:TEAL,d:function(g,t){
      var LOOPT=MX.T3+MX.HOLD,lt=t%LOOPT,m=mxAt(Math.min(lt,MX.T3)),col=MXC[m.phase];
      /* road + car strip */
      glass(g,24,104,464,44,12);
      g.save();rr(g,24,104,464,44,12);g.clip();
      g.fillStyle='#0a1226';g.fillRect(24,132,464,16);
      var off=(m.s*5)%34;g.fillStyle='rgba(255,255,255,.7)';for(var x=-34;x<500;x+=34)g.fillRect(24+x-off+34,139,18,2);
      mxCar(g,96,138,.2,m.v,m.s,m.phase===2);
      g.restore();
      fillRR(g,300,110,184,16,8,mxA(col,.16));circ(g,312,118,4,col);g.fillStyle=col;g.font='700 9px IBM Plex Mono, monospace';g.fillText(MXN[m.phase],322,121.5);
      lcd(g,388,110,92,16,m.v.toFixed(1)+' m/s',col);
      mxGraph(g,{x:24,y:154,w:228,h:146},'dist',lt);
      mxGraph(g,{x:260,y:154,w:228,h:146},'speed',lt)}}
   ,{n:'GRC: GOVERNANCE, RISK & COMPLIANCE',t:'Governance, risk and compliance frameworks, controls and reporting',c:VIOLET,d:function(g,t){
      glass(g,24,108,232,190,14);lab(g,'RISK MATRIX',38,126,'#b9c8e3',9);
      var X0=62,Y0=138,CW=36,CH=27;
      for(var r=0;r<5;r++)for(var c=0;c<5;c++){var v=((4-r)+c)/8,cr=Math.round(47+(255-47)*Math.min(1,v*2)),cg=Math.round(227-(227-61)*Math.max(0,v*2-1)+(196-227)*Math.min(1,v*2)*(v<.5?1:0)),cb=Math.round(138-(138-61)*Math.min(1,v*2));
        var col=v<.5?'rgb('+Math.round(47+(255-47)*v*2)+','+Math.round(227-(227-196)*v*2)+','+Math.round(138-(138-61)*v*2)+')':'rgb(255,'+Math.round(196-(196-61)*(v-.5)*2)+','+Math.round(61+(90-61)*(v-.5)*2)+')';
        g.globalAlpha=.35+.25*Math.sin(t*1.1+r+c);fillRR(g,X0+c*CW,Y0+r*CH,CW-4,CH-4,5,col);g.globalAlpha=1}
      g.save();g.translate(44,Y0+67);g.rotate(-Math.PI/2);lab(g,'LIKELIHOOD',-24,0,'#8fa6cc',8);g.restore();lab(g,'IMPACT',X0+66,Y0+138,'#8fa6cc',8);
      [[1.2,3.1,'R1'],[3.0,1.4,'R2'],[2.2,2.4,'R3']].forEach(function(k,i){var px=X0+(k[0]+.25*Math.sin(t*.7+i*2))*CW+(CW-4)/2,py=Y0+(k[1]+.2*Math.cos(t*.6+i))*CH+(CH-4)/2;
        circ(g,px,py,10,null,'rgba(255,255,255,.55)',1.2);sphere(g,px,py,6.5,'#a183ff');g.fillStyle='#ffffff';g.font='700 7px IBM Plex Mono, monospace';g.textAlign='center';g.fillText(k[2],px,py+2.5);g.textAlign='left'});
      [['GOVERNANCE','POLICIES / ROLES / OVERSIGHT','#a183ff',.82,'ON TRACK'],['RISK','IDENTIFY / ASSESS / MITIGATE','#ff9a4d',.58,'WATCH'],['COMPLIANCE','CONTROLS / AUDIT / REPORTING','#2fe3c8',.91,'COMPLIANT']].forEach(function(it,i){
        var y=108+i*64,v=it[3]*(.96+.04*Math.sin(t*.9+i*1.7));glass(g,264,y,224,58,12);
        dial(g,296,y+29,15);donut(g,296,y+29,15,7,[[v,it[2]],[1-v,'rgba(255,255,255,.08)']],-Math.PI/2);
        g.fillStyle='#e8f0ff';g.font='700 11px IBM Plex Mono, monospace';g.fillText(it[0],328,y+22);lab(g,it[1],328,y+36,'#7f9bc8',7);
        fillRR(g,328,y+42,86,7,3.5,'rgba(8,14,30,.8)');fillRR(g,328,y+42,86*v,7,3.5,it[2]);
        fillRR(g,424,y+16,56,20,10,'rgba(8,14,30,.8)');circ(g,435,y+26,3.5,it[2]);g.fillStyle=it[2];g.font='700 7px IBM Plex Mono, monospace';g.fillText(it[4],443,y+29)})}}
   ,{n:'AI INTERNAL AUDIT',t:'Independent AI assurance: continuous controls testing and anomaly detection',c:TEAL,d:function(g,t){
      var CY=7,cyc=Math.floor(t/CY),lt=t%CY;
      glass(g,24,108,250,190,14);lab(g,'CONTROLS UNDER TEST',38,126,'#b9c8e3',9);
      var T=['ACCESS CONTROLS','SEGREGATION OF DUTIES','JOURNAL ENTRIES','VENDOR PAYMENTS','CLOSE PROCESS'];
      T.forEach(function(n,i){var y=136+i*31,sc=lt>(i+1)*1.1,r=rnd(cyc*5+i+2),st=r>.78?2:r>.62?1:0,col=['#2fe3c8','#ffb02e','#ff5c70'][st];
        fillRR(g,34,y,230,26,8,'rgba(8,14,30,.6)');rr(g,34,y,230,26,8);g.strokeStyle=sc?col:'rgba(150,180,230,.25)';g.lineWidth=1;g.stroke();
        g.fillStyle='#e8f0ff';g.font='700 9px IBM Plex Mono, monospace';g.fillText(n,46,y+16);
        if(sc){circ(g,248,y+13,8,'rgba(8,14,30,.9)',col,1.6);g.strokeStyle=col;g.lineWidth=2;g.lineCap='round';g.beginPath();
          if(st===0){g.moveTo(244,y+13);g.lineTo(247,y+16);g.lineTo(253,y+9)}else if(st===1){g.moveTo(248,y+8);g.lineTo(248,y+14);g.moveTo(248,y+17);g.lineTo(248,y+17.5)}else{g.moveTo(244,y+9);g.lineTo(252,y+17);g.moveTo(252,y+9);g.lineTo(244,y+17)}g.stroke()}
        else{for(var k=0;k<3;k++){g.globalAlpha=.3+.7*Math.abs(Math.sin(t*5+k));circ(g,242+k*6,y+13,2,'#8fa6cc');g.globalAlpha=1}}});
      var sy=Math.min(136+5*31,136+(lt/1.1-.2)*31);if(lt<6.5){g.fillStyle='rgba(47,227,200,.8)';g.fillRect(34,sy,230,1.6);var sg=g.createLinearGradient(0,sy-16,0,sy);sg.addColorStop(0,'rgba(47,227,200,0)');sg.addColorStop(1,'rgba(47,227,200,.22)');g.fillStyle=sg;g.fillRect(34,sy-16,230,16)}
      glass(g,286,108,202,128,14);lab(g,'ANOMALY SCAN',300,126,'#b9c8e3',9);
      var X0=298,Y0=134,W=178,H=92,sw=((t*.55)%1.15)*W;grid(g,X0,Y0,W,H);
      for(var i=0;i<46;i++){var px=X0+8+rnd(i+90)*(W-16),out=i%11===3,py=Y0+H-10-(px-X0)/W*(H-34)*.7-rnd(i+130)*20-(out?30:0),tested=px-X0<sw;
        if(tested&&out){circ(g,px,py,3.6,'#ff5c70');circ(g,px,py,7+2*Math.sin(t*5+i),null,'rgba(255,92,112,.75)',1.3)}else circ(g,px,py,2.4,tested?'#2fe3c8':'rgba(150,180,230,.4)')}
      ln(g,X0+Math.min(sw,W),Y0,X0+Math.min(sw,W),Y0+H,1.4,'rgba(159,245,227,.8)');
      glass(g,286,244,202,54,14);lab(g,'AUDIT OPINION',300,261,'#b9c8e3',9);
      var ok=.5+.5*Math.sin(t*.4);fillRR(g,300,268,120,10,5,'rgba(8,14,30,.85)');var og=g.createLinearGradient(300,0,420,0);og.addColorStop(0,'#ff5c70');og.addColorStop(.5,'#ffb02e');og.addColorStop(1,'#2fe3c8');fillRR(g,300,268,120,10,5,og);
      circ(g,300+120*(.68+.08*ok),273,6,'#ffffff');circ(g,300+120*(.68+.08*ok),273,10,null,'rgba(255,255,255,.5)',1.2);
      fillRR(g,430,262,48,20,10,'rgba(47,227,200,.18)');g.fillStyle='#2fe3c8';g.font='700 7px IBM Plex Mono, monospace';g.fillText('EFFECTIVE',436,275)}}
   ,{n:'ERP SOLUTIONS',t:'Enterprise resource planning that connects finance, operations and people',c:BLUE,d:function(g,t){
      glass(g,24,108,300,190,14);lab(g,'CONNECTED MODULES',38,126,'#b9c8e3',9);
      var cx=174,cy=208,M=[['FINANCE','#ffc43d'],['SALES','#4aa8ff'],['INVENTORY','#2fe3c8'],['PRODUCTION','#a183ff'],['HR','#ff7a59'],['PURCHASING','#ff5fa8']];
      var P=M.map(function(m,i){var a=-Math.PI/2+i*Math.PI/3;return [cx+Math.cos(a)*108,cy+Math.sin(a)*62]});
      P.forEach(function(p,i){ln(g,cx,cy,p[0],p[1],1.6,'rgba(111,180,255,.4)');var f=((t*.7+i*.17)%1);circ(g,cx+(p[0]-cx)*f,cy+(p[1]-cy)*f,2.4,M[i][1]);var f2=((t*.7+i*.17+.5)%1);circ(g,p[0]+(cx-p[0])*f2,p[1]+(cy-p[1])*f2,2,'#e8f4ff')});
      P.forEach(function(p,i){var w=76;fillRR(g,p[0]-w/2,p[1]-11,w,22,11,'#102245');rr(g,p[0]-w/2,p[1]-11,w,22,11);g.strokeStyle=M[i][1];g.lineWidth=1.6;g.stroke();circ(g,p[0]-w/2+10,p[1],3.5,M[i][1]);
        g.fillStyle='#e8f0ff';g.font='700 8px IBM Plex Mono, monospace';g.fillText(M[i][0],p[0]-w/2+17,p[1]+3)});
      dial(g,cx,cy,24);g.fillStyle='#ffffff';g.font='400 26px Bebas Neue, Impact, sans-serif';g.textAlign='center';g.fillText('ERP',cx,cy+9);g.textAlign='left';
      circ(g,cx,cy,31,null,'rgba(111,180,255,'+(.25+.2*Math.sin(t*2))+')',1.5);
      glass(g,336,108,152,190,14);lab(g,'ORDER TO CASH',350,126,'#b9c8e3',9);
      var S=[['ORDER','#4aa8ff'],['DELIVERY','#2fe3c8'],['INVOICE','#ffc43d'],['PAYMENT','#a183ff']],tok=(t*.5)%1,ty=146+tok*(S.length-1)*42;
      ln(g,368,146,368,146+(S.length-1)*42,2,'rgba(111,180,255,.35)');
      S.forEach(function(s,i){var y=146+i*42,on=Math.abs(ty-y)<20;
        circ(g,368,y,on?9:7,null,s[1],on?2.4:1.6);sphere(g,368,y,on?5.5:4.5,s[1]);g.fillStyle=on?'#ffffff':'#cfe0ff';g.font='700 10px IBM Plex Mono, monospace';g.fillText(s[0],386,y+3.5);
        fillRR(g,386,y+9,86,5,2.5,'rgba(8,14,30,.8)');fillRR(g,386,y+9,86*(.35+.6*Math.abs(Math.sin(t*.6+i*1.3))),5,2.5,s[1])});
      circ(g,368,ty,4,'#ffffff')}}
   ,{n:'AI PAYROLL',t:'Automated payroll: attendance, overtime, tax and payslips verified by AI',c:GOLD,d:function(g,t){
      var PER=7,lt=t%PER;
      glass(g,24,108,250,190,14);lab(g,'ATTENDANCE',38,126,'#b9c8e3',9);
      ['M','T','W','T','F','S','S'].forEach(function(d,i){lab(g,d,92+i*24,138,'#8fa6cc',8)});
      for(var e=0;e<5;e++){var y=150+e*30;fillRR(g,34,y-9,230,26,8,'rgba(8,14,30,.55)');g.fillStyle='#e8f0ff';g.font='700 9px IBM Plex Mono, monospace';g.fillText('EMP-00'+(e+1),44,y+7);
        var ot=0;for(var d=0;d<7;d++){var r=rnd(e*7+d+5),st=r<.08?2:r>.85?1:0,on=lt>.3+d*.35+e*.05;if(!on){circ(g,100+d*24-4,y+3,3,'rgba(150,180,230,.25)');continue}
          var col=['#2fe3c8','#ffc43d','#ff5c70'][st];if(st===1)ot++;circ(g,100+d*24-4,y+3,5,col);if(st===0){g.strokeStyle='#04121a';g.lineWidth=1.6;g.lineCap='round';g.beginPath();g.moveTo(100+d*24-6.5,y+3);g.lineTo(100+d*24-4.5,y+5);g.lineTo(100+d*24-1.5,y+1);g.stroke()}}}
      circ(g,44,284,3.5,'#2fe3c8');lab(g,'PRESENT',52,287,'#8fa6cc',7.5);circ(g,106,284,3.5,'#ffc43d');lab(g,'OVERTIME',114,287,'#8fa6cc',7.5);circ(g,176,284,3.5,'#ff5c70');lab(g,'ABSENT',184,287,'#8fa6cc',7.5);
      glass(g,286,108,202,190,14);lab(g,'PAYSLIP',300,126,'#fde68a',10);
      fillRR(g,436,115,42,15,7.5,'rgba(255,196,61,.14)');g.fillStyle='#ffc43d';g.font='700 7px IBM Plex Mono, monospace';g.fillText('PDF',449,125.5);
      var R=[['BASIC',.8,'#4aa8ff',1],['OVERTIME',.22,'#ffc43d',1],['TAX',.18,'#ff7a59',-1],['DEDUCTIONS',.1,'#ff5c70',-1]];
      R.forEach(function(rw,i){var y=146+i*30,p=Math.max(0,Math.min(1,(lt-.6-i*.7)/.6)),e2=1-Math.pow(1-p,3);
        lab(g,(rw[3]<0?'- ':'+ ')+rw[0],300,y+8,'#d6e4ff',9);fillRR(g,300,y+14,174,8,4,'rgba(8,14,30,.85)');fillRR(g,300,y+14,Math.max(6,174*rw[1]*e2),8,4,rw[2])});
      ln(g,300,268,474,268,1.2,'rgba(150,180,230,.4)');
      var pn=Math.max(0,Math.min(1,(lt-3.6)/.7)),en=1-Math.pow(1-pn,3);
      lab(g,'NET PAY',300,262,'#ffe9b0',10);var ng=g.createLinearGradient(300,0,474,0);ng.addColorStop(0,'#ffc43d');ng.addColorStop(1,'#fff0b0');fillRR(g,300,273,174,12,6,'rgba(8,14,30,.85)');fillRR(g,300,273,Math.max(6,174*.74*en),12,6,ng);
      if(lt>4.6){var sp=Math.min(1,(lt-4.6)/.35),sc=1+.35*(1-sp);g.save();g.translate(430,236);g.rotate(-.12);g.scale(sc,sc);g.globalAlpha=sp;rr(g,-44,-12,88,24,6);g.strokeStyle='#2fe3c8';g.lineWidth=2;g.stroke();
        g.fillStyle='#2fe3c8';g.font='700 9px IBM Plex Mono, monospace';g.textAlign='center';g.fillText('AI VERIFIED',-2,3.5);g.beginPath();g.moveTo(-40,0);g.lineTo(-37,3);g.lineTo(-32,-3);g.stroke();g.textAlign='left';g.restore()}}}
   ,{n:'VISUAL LEARNING LAB',t:'Lecture notes turned into clear visuals that make hard topics easy',c:BLUE,d:function(g,t){
      var sx=38,sy=130,sw=222,sh=150,PER=8,lt=t%PER;
      glass(g,24,108,250,190,14);lab(g,'LECTURE NOTES',38,126,'#b9c8e3',9);
      fillRR(g,sx,sy,sw,sh,8,'rgba(244,239,228,.09)');rr(g,sx,sy,sw,sh,8);g.strokeStyle='rgba(180,200,235,.35)';g.lineWidth=1;g.stroke();
      for(var i=0;i<12;i++){var w=sw-26-rnd(i+3)*70;fillRR(g,sx+12,sy+13+i*11.3,w,3,1.5,'rgba(190,205,230,.34)')}
      var lx=sx+sw/2+Math.sin(t*.7)*56,ly=sy+sh/2+Math.cos(t*.5)*32,R=44;
      /* clear visual layer, revealed only inside the lens and magnified */
      g.save();g.beginPath();g.arc(lx,ly,R,0,7);g.clip();fillRR(g,lx-R,ly-R,2*R,2*R,0,'#0e1c3c');
      g.translate(lx,ly);g.scale(1.3,1.3);g.translate(-lx,-ly);
      var cx=sx+sw/2,cy=sy+sh/2,B=[[-62,-40,'IDEA','#4aa8ff'],[62,-40,'EXAMPLE','#2fe3c8'],[-62,44,'FORMULA','#ffc43d'],[62,44,'RESULT','#a183ff']];
      B.forEach(function(b){ln(g,cx,cy,cx+b[0],cy+b[1],2,mxA(b[3],.7))});
      B.forEach(function(b){var x=cx+b[0],y=cy+b[1];fillRR(g,x-27,y-9,54,18,9,'#14264d');rr(g,x-27,y-9,54,18,9);g.strokeStyle=b[3];g.lineWidth=1.6;g.stroke();g.fillStyle='#ffffff';g.font='700 8px IBM Plex Mono, monospace';g.textAlign='center';g.fillText(b[2],x,y+3);g.textAlign='left'});
      sphere(g,cx,cy,12,'#e8f0ff');g.fillStyle='#0b1630';g.font='700 7px IBM Plex Mono, monospace';g.textAlign='center';g.fillText('KEY',cx,cy+2.5);g.textAlign='left';
      g.restore();
      /* chrome lens rim and handle */
      var rim=g.createLinearGradient(lx-R,ly-R,lx+R,ly+R);rim.addColorStop(0,'#f3f7ff');rim.addColorStop(.3,'#8a98b3');rim.addColorStop(.6,'#2b3752');rim.addColorStop(1,'#cfd9ee');
      g.strokeStyle=rim;g.lineWidth=5;g.beginPath();g.arc(lx,ly,R,0,7);g.stroke();
      ln(g,lx+R*.72,ly+R*.72,lx+R*.72+17,ly+R*.72+17,8,'#4a5878');ln(g,lx+R*.72+2,ly+R*.72+2,lx+R*.72+15,ly+R*.72+15,3,'#b9c4d8');
      g.save();g.beginPath();g.arc(lx,ly,R-2,0,7);g.clip();var gl=g.createLinearGradient(lx-R,ly-R,lx,ly);gl.addColorStop(0,'rgba(255,255,255,.14)');gl.addColorStop(1,'rgba(255,255,255,0)');g.beginPath();g.ellipse(lx-12,ly-16,R*.8,R*.4,-.6,0,7);g.fillStyle=gl;g.fill();g.restore();
      /* concept map builds up, understanding rises */
      glass(g,286,108,202,190,14);lab(g,'KEY CONCEPTS',300,126,'#b9c8e3',9);
      var mx=387,my=190,S=[['DEFINITION','#4aa8ff'],['EXAMPLE','#2fe3c8'],['DIAGRAM','#ffc43d'],['FORMULA','#a183ff'],['SUMMARY','#ff7a59']];
      var P=S.map(function(s,k){var a=-Math.PI/2+k*Math.PI*2/5;return [mx+Math.cos(a)*64,my+Math.sin(a)*46]});
      S.forEach(function(s,k){var p=Math.max(0,Math.min(1,(lt-.8-k*.8)/.6));if(p<=0)return;var e=1-Math.pow(1-p,3);ln(g,mx,my,mx+(P[k][0]-mx)*e,my+(P[k][1]-my)*e,1.8,mxA(s[1],.75))});
      S.forEach(function(s,k){var p=Math.max(0,Math.min(1,(lt-1.2-k*.8)/.4));if(p<=0)return;var sc=.6+.4*(1-Math.pow(1-p,3)),x=P[k][0],y=P[k][1];g.save();g.translate(x,y);g.scale(sc,sc);g.globalAlpha=p;
        fillRR(g,-31,-10,62,20,10,'#14264d');rr(g,-31,-10,62,20,10);g.strokeStyle=s[1];g.lineWidth=1.6;g.stroke();g.fillStyle='#ffffff';g.font='700 8px IBM Plex Mono, monospace';g.textAlign='center';g.fillText(s[0],0,3);g.textAlign='left';g.restore()});
      sphere(g,mx,my,13,'#e8f0ff');g.fillStyle='#0b1630';g.font='400 12px Bebas Neue, Impact, sans-serif';g.textAlign='center';g.fillText('TOPIC',mx,my+4);g.textAlign='left';
      var up=Math.max(0,Math.min(1,(lt-1)/5)),ug=g.createLinearGradient(300,0,474,0);ug.addColorStop(0,'#4aa8ff');ug.addColorStop(1,'#2fe3c8');
      lab(g,'UNDERSTANDING',300,263,'#b9c8e3',8.5);fillRR(g,300,270,174,9,4.5,'rgba(8,14,30,.85)');fillRR(g,300,270,Math.max(8,174*up),9,4.5,ug);
      if(lt>6.2){var sp=Math.min(1,(lt-6.2)/.4);g.save();g.globalAlpha=sp;fillRR(g,424,254,50,14,7,'rgba(47,227,200,.2)');g.fillStyle='#2fe3c8';g.font='700 8px IBM Plex Mono, monospace';g.fillText('CLEAR',434,264);g.restore()}}}
  ];
  var fc=document.createElement('canvas');fc.width=4;fc.height=64;var fg=fc.getContext('2d'),fgr=fg.createLinearGradient(0,0,0,64);fgr.addColorStop(0,'#000');fgr.addColorStop(1,'#fff');fg.fillStyle=fgr;fg.fillRect(0,0,4,64);
  var fadeTex=new THREE.CanvasTexture(fc);   /* mirrored copies fade out downward (alpha map) */
  var hc=document.createElement('canvas');hc.width=hc.height=128;var hg=hc.getContext('2d'),hgr=hg.createRadialGradient(64,64,6,64,64,64);hgr.addColorStop(0,'rgba(255,255,255,.9)');hgr.addColorStop(.5,'rgba(255,255,255,.25)');hgr.addColorStop(1,'rgba(255,255,255,0)');hg.fillStyle=hgr;hg.fillRect(0,0,128,128);
  var haloTex=new THREE.CanvasTexture(hc);
  /* (3D object builders kept for reference, not used) */
  var CREAM=0xffffff,NAVY=0x5b7cb8,STEELC=0xa9bcdc,SOFT=0xc7d6ee;
  function Gloss(col,acc){var m=new THREE.MeshPhysicalMaterial({color:col,metalness:0,roughness:.2,clearcoat:1,clearcoatRoughness:.1,envMapIntensity:2.4});if(acc)acc.push(m);return m}
  function Clay(col){return new THREE.MeshPhysicalMaterial({color:col,metalness:0,roughness:.55,clearcoat:.25,clearcoatRoughness:.4,envMapIntensity:1.8})}
  function Mesh(geo,mat){var m=new THREE.Mesh(geo,mat);m.castShadow=true;return m}
  function RB(w,h,d,rd,mat){var g=new THREE.ExtrudeGeometry(rrect(w,h,rd),{depth:d,bevelEnabled:true,bevelThickness:Math.min(.07,d*.35),bevelSize:Math.min(.07,rd*.6),bevelSegments:5,curveSegments:12});g.translate(0,0,-d/2);return Mesh(g,mat)}
  var B=[
   function(acc){var g=new THREE.Group();   /* ZULFIQUODE: gauge */
      var track=Mesh(new THREE.TorusGeometry(1.15,.2,28,80,Math.PI),Clay(NAVY));g.add(track);
      var val=Mesh(new THREE.TorusGeometry(1.15,.24,28,80,Math.PI*.7),Gloss(0xffc43d,acc));val.scale.x=-1;g.add(val);
      var nd=new THREE.Group();var n=Mesh(new THREE.CylinderGeometry(.05,.08,1.0,20),Clay(CREAM));n.position.y=.5;nd.add(n);g.add(nd);
      g.add(Mesh(new THREE.SphereGeometry(.17,32,24),Gloss(CREAM)));
      var base=RB(3.5,.34,.8,.16,Clay(0x7f9bcf));base.position.y=-.32;g.add(base);
      return {g:g,tick:function(t){nd.rotation.z=(Math.PI*.3-Math.PI/2)+Math.sin(t*.9)*.14;g.rotation.y=Math.sin(t*.35)*.18}}},
   function(acc){var g=new THREE.Group();   /* BLACKIRON TIMES: newspaper */
      g.add(RB(2.5,1.8,.14,.16,Clay(CREAM)));
      var m=RB(2.1,.34,.07,.08,Gloss(0x4aa8ff,acc));m.position.set(0,.6,.1);g.add(m);
      var im=RB(.9,.72,.07,.08,Clay(STEELC));im.position.set(-.65,.02,.1);g.add(im);
      for(var i=0;i<4;i++){var l=RB(1.0-(i%2)*.22,.08,.05,.04,Clay(SOFT));l.position.set(.45-(i%2)*.1,.22-i*.2,.1);g.add(l)}
      for(var j=0;j<2;j++){var w=RB(2.1,.08,.05,.04,Clay(SOFT));w.position.set(0,-.55-j*.2,.1);g.add(w)}
      g.rotation.set(.1,-.38,.04);
      return {g:g,tick:function(t){g.rotation.y=-.38+Math.sin(t*.5)*.14;g.position.y=Math.sin(t*.8)*.06}}},
   function(acc){var g=new THREE.Group();   /* GULF SWF: globe with pins */
      var gl=Mesh(new THREE.SphereGeometry(.98,56,40),new THREE.MeshPhysicalMaterial({color:0x2a4a78,metalness:.1,roughness:.12,clearcoat:1,transparent:true,opacity:.82,envMapIntensity:1.6}));g.add(gl);
      var wf=new THREE.Mesh(new THREE.SphereGeometry(1.0,24,16),new THREE.MeshBasicMaterial({color:0x9fc4ff,wireframe:true,transparent:true,opacity:.35}));g.add(wf);
      var eq=Mesh(new THREE.TorusGeometry(1.12,.035,12,100),Clay(CREAM));eq.rotation.x=Math.PI/2;g.add(eq);
      for(var k=0;k<5;k++){var a=k*1.25,la=(k%2?.5:-.35),pr=new THREE.Group(),st=Mesh(new THREE.CylinderGeometry(.025,.025,.5,10),Clay(CREAM));st.position.y=.25;var hd=Mesh(new THREE.SphereGeometry(.12,24,18),Gloss(0x2fe3c8,acc));hd.position.y=.55;pr.add(st,hd);
        pr.position.set(Math.cos(la)*Math.sin(a)*.98,Math.sin(la)*.98,Math.cos(la)*Math.cos(a)*.98);pr.lookAt(pr.position.clone().multiplyScalar(3));pr.rotateX(Math.PI/2);gl.add(pr)}
      var stand=RB(1.6,.18,1.0,.09,Clay(0x7f9bcf));stand.position.y=-1.15;g.add(stand);
      return {g:g,tick:function(t){gl.rotation.y=t*.35;wf.rotation.y=t*.35}}},
   function(acc){var g=new THREE.Group();   /* AI RESEARCH: chip */
      var chip=RB(1.8,1.8,.34,.22,Mesh(new THREE.BoxGeometry(1,1,1),Clay(0x3d5688)).material);g.add(chip);
      var core=RB(1.0,1.0,.2,.14,Gloss(0xa183ff,acc));core.position.z=.2;g.add(core);
      for(var i=0;i<5;i++){var o=-.7+i*.35;[[o,1.03,0],[o,-1.03,0],[1.03,o,Math.PI/2],[-1.03,o,Math.PI/2]].forEach(function(q){var pn=RB(.14,.34,.08,.05,Clay(CREAM));pn.position.set(q[0],q[1],0);pn.rotation.z=q[2];g.add(pn)})}
      var orbs=[];for(var k=0;k<4;k++){var s=Mesh(new THREE.SphereGeometry(.1,20,14),Gloss(CREAM));g.add(s);orbs.push(s)}
      g.rotation.set(-.5,.4,0);
      return {g:g,tick:function(t){orbs.forEach(function(s,k){var a=t*.9+k*1.57;s.position.set(Math.cos(a)*1.45,Math.sin(a)*1.45,.3+Math.sin(a*2)*.2)});g.rotation.z=Math.sin(t*.4)*.1}}},
   function(acc){var g=new THREE.Group();   /* QUANTITATIVE FINANCE: bell curve */
      var sh=new THREE.Shape();sh.moveTo(-1.7,0);for(var x=-1.7;x<=1.701;x+=.1)sh.lineTo(x,1.55*Math.exp(-Math.pow(x/.72,2)));sh.lineTo(1.7,0);sh.closePath();
      var geo=new THREE.ExtrudeGeometry(sh,{depth:.7,bevelEnabled:true,bevelThickness:.08,bevelSize:.08,bevelSegments:5,curveSegments:8});geo.translate(0,0,-.35);
      var bell=Mesh(geo,Gloss(0xffc43d,acc));bell.position.y=-.2;g.add(bell);
      var base=RB(4.0,.2,1.3,.1,Clay(0x7f9bcf));base.position.y=-.42;g.add(base);
      [-.72,.72].forEach(function(x){var m=RB(.06,1.4,.06,.03,Clay(CREAM));m.position.set(x,.35,.5);g.add(m)});
      g.rotation.set(.1,-.3,0);
      return {g:g,tick:function(t){g.rotation.y=-.3+Math.sin(t*.5)*.18}}},
   function(acc){var g=new THREE.Group();   /* FERROQUANT: candlesticks */
      var cs=[];for(var i=0;i<7;i++){var up=rnd(i+3)>.4,h=.5+rnd(i+9)*1.1,c=new THREE.Group(),col=up?0x2fd67f:0xff5c70;
        var body=RB(.34,1,.34,.1,Gloss(col));var wick=Mesh(new THREE.CylinderGeometry(.04,.04,1,12),Clay(CREAM));c.add(body,wick);c.position.set(-1.5+i*.5,0,0);c.userData={h:h,b:body,w:wick,i:i};g.add(c);cs.push(c)}
      var base=RB(4.1,.2,1.1,.1,Clay(0x7f9bcf));base.position.y=-.55;g.add(base);
      g.rotation.set(.08,-.3,0);
      return {g:g,tick:function(t){cs.forEach(function(c){var d=c.userData,h=d.h*(.8+.2*Math.sin(t*1.2+d.i));d.b.scale.y=h;d.b.position.y=-.5+h/2;d.w.scale.y=h*1.5;d.w.position.y=-.5+h/2});g.rotation.y=-.3+Math.sin(t*.45)*.16}}},
   function(acc){var g=new THREE.Group();   /* BLACK IRON FINTECH: donut + coins */
      var d=new THREE.Group();[[0,.46,0x4aa8ff,true],[.5,.28,0x6f8fc0],[.82,.14,0xeef2fa]].forEach(function(q){var t=Mesh(new THREE.TorusGeometry(.8,.3,28,60,q[1]*Math.PI*2),Gloss(q[2],q[3]?acc:null));t.rotation.z=q[0]*Math.PI*2;d.add(t)});
      d.position.x=-.7;g.add(d);
      for(var i=0;i<5;i++){var c=Mesh(new THREE.CylinderGeometry(.5,.5,.14,40),Gloss(0xffc43d));c.rotation.x=Math.PI/2;c.position.set(1.2,-.55+i*.16,.0+ (i%2)*.04);g.add(c)}
      var base=RB(3.8,.2,1.2,.1,Clay(0x7f9bcf));base.position.y=-.9;g.add(base);
      g.rotation.set(.18,-.25,0);
      return {g:g,tick:function(t){d.rotation.z=t*.25;g.rotation.y=-.25+Math.sin(t*.4)*.12}}},
   function(acc){var g=new THREE.Group();   /* DATAVIZ: bar towers */
      var tw=[];for(var x=0;x<5;x++)for(var z=0;z<3;z++){var m=RB(.55,1,.55,.12,Gloss((x+z)%2?0x6f8fc0:0xa183ff,(x+z)%2?null:acc));m.position.set(-1.2+x*.6,0,-.6+z*.6);m.userData={x:x,z:z};g.add(m);tw.push(m)}
      var base=RB(3.6,.2,2.4,.1,Clay(0x7f9bcf));base.position.y=-.55;g.add(base);
      g.rotation.set(.35,-.5,0);
      return {g:g,tick:function(t){tw.forEach(function(m){var d=m.userData,h=.5+.55*(Math.sin(t*1.1+d.x*.7+d.z*1.1)+1)/2;m.scale.y=h;m.position.y=-.5+h/2});g.rotation.y=-.5+Math.sin(t*.4)*.14}}}
  ];
  var N=P.length,STEP=Math.PI*2/N,RAD=Math.max(11,N*1.1),ring=new THREE.Group();root.add(ring);ringLine.scale.setScalar(RAD/11);
  var panels=[];
  function drawPanel(p,i,t){
    var g=p.ctx;g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,W,H);
    var bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'rgba(30,50,86,.98)');bg.addColorStop(1,'rgba(14,26,50,.98)');g.fillStyle=bg;g.fillRect(0,0,W,H);
    g.strokeStyle='rgba(150,180,220,.55)';g.lineWidth=3;g.strokeRect(2,2,W-4,H-4);
    g.strokeStyle=p.def.c;g.lineWidth=4;g.beginPath();g.moveTo(2,34);g.lineTo(2,2);g.lineTo(34,2);g.moveTo(W-34,H-2);g.lineTo(W-2,H-2);g.lineTo(W-2,H-34);g.stroke();
    g.fillStyle=p.def.c;g.font='700 13px IBM Plex Mono, monospace';g.fillText(('0'+(i+1)).slice(-2)+' / '+('0'+N).slice(-2),24,36);
    if(p.def.big){g.fillStyle='#b9c8e3';g.font='400 18px Bebas Neue, Impact, sans-serif';g.fillText(p.def.small,24,56);g.fillStyle=p.def.c;g.font='400 48px Bebas Neue, Impact, sans-serif';g.fillText(p.def.big,24,88)}else{g.fillStyle='#f4efe4';var tf=40;g.font='400 '+tf+'px Bebas Neue, Impact, sans-serif';while(g.measureText(p.def.n).width>420&&tf>20){tf-=2;g.font='400 '+tf+'px Bebas Neue, Impact, sans-serif'}g.fillText(p.def.n,24,82)}
    g.fillStyle='rgba(150,180,220,.35)';g.fillRect(24,94,W-48,1);
    g.strokeStyle='rgba(111,180,255,.06)';g.lineWidth=1;for(var gx=0;gx<W;gx+=32){g.beginPath();g.moveTo(gx,100);g.lineTo(gx,H);g.stroke()}for(var gy=100;gy<H;gy+=32){g.beginPath();g.moveTo(0,gy);g.lineTo(W,gy);g.stroke()}
    g.fillStyle='#d6e4ff';g.font='700 11px IBM Plex Mono, monospace';g.textAlign='right';g.fillText('SYS:ONLINE  LAT '+(8+Math.floor(5*Math.abs(Math.sin(t*1.3+i))))+'ms',W-24,36);
    var hx='';for(var hq=0;hq<6;hq++)hx+=(Math.floor((Math.sin(t*3+i*7+hq*2.1)*.5+.5)*65535)).toString(16).toUpperCase().padStart(4,'0')+' ';
    g.fillText(hx,W-24,H-8);g.textAlign='left';
    var gl=g.createLinearGradient(0,0,W,H);gl.addColorStop(0,'rgba(255,255,255,.10)');gl.addColorStop(.35,'rgba(255,255,255,0)');gl.addColorStop(1,'rgba(111,180,255,.06)');g.fillStyle=gl;g.fillRect(0,0,W,H);
    g.save();p.def.d(g,t,p.def.c);g.restore();   /* flat vector illustration */
    
    p.tex.needsUpdate=true;
  }
  P.forEach(function(def,i){
    var c=document.createElement('canvas');c.width=W*2;c.height=H*2;var tex=new THREE.CanvasTexture(c);tex.encoding=THREE.sRGBEncoding;tex.anisotropy=4;
    var grp=new THREE.Group();
    var face=new THREE.Mesh(new THREE.PlaneGeometry(6.4,4),new THREE.MeshBasicMaterial({map:tex,transparent:true,toneMapped:false}));
    var trim=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(6.5,4.1)),new THREE.LineBasicMaterial({color:new THREE.Color(def.c),transparent:true,opacity:.2,toneMapped:false}));trim.position.z=.02;
    var mir=new THREE.Mesh(new THREE.PlaneGeometry(6.4,4),new THREE.MeshBasicMaterial({map:tex,transparent:true,opacity:.5,alphaMap:fadeTex,side:THREE.DoubleSide,depthWrite:false,toneMapped:false}));mir.scale.y=-1;mir.position.y=-10.1;
    var back=new THREE.Mesh(slabGeo,slabMat);
    var cam1=new THREE.Mesh(new THREE.CircleGeometry(.04,16),new THREE.MeshBasicMaterial({color:0x1b2a44}));cam1.position.set(0,2.12,.005);
    var glow=new THREE.Mesh(new THREE.PlaneGeometry(8.4,5.8),new THREE.MeshBasicMaterial({map:haloTex,color:new THREE.Color(def.c),transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));glow.position.z=-.06;
    grp.add(glow,back,face,trim,mir,cam1);
    var a=i*STEP;grp.position.set(Math.sin(a)*RAD,.6,Math.cos(a)*RAD);grp.rotation.y=a;
    ring.add(grp);face.userData.i=i;
    var p={def:def,ctx:c.getContext('2d'),tex:tex,grp:grp,face:face,glow:glow,trim:trim,acc:[],tick:function(){}};panels.push(p);
  });
  function drawAll(t){panels.forEach(function(p,i){drawPanel(p,i,t)})}
  drawAll(0);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){drawAll(0)});

  /* volumetric light beams behind the ring */
  var BU={uTime:{value:0}};
  function beam(x,z,col,rot){
    var m=new THREE.Mesh(new THREE.CylinderGeometry(.5,4.2,26,40,1,true),new THREE.ShaderMaterial({uniforms:{uTime:BU.uTime,uC:{value:new THREE.Color(col)}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
      vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:'uniform float uTime;uniform vec3 uC;varying vec2 vUv;void main(){float up=vUv.y;float st=.6+.4*sin(vUv.x*60.+uTime*.6);gl_FragColor=vec4(uC,up*up*.13*(.8+.2*st));}'}));
    m.position.set(x,6,z);m.rotation.z=rot;root.add(m);return m;
  }
  var beamsInit=[beam(-12,-12,0x3d8dff,.18),beam(13,-10,0xffb938,-.2),beam(0,-18,0x9a6bff,0)];
  var beams=beamsInit;beams.forEach(function(b){root.remove(b)});   /* rear light beams removed */
  /* glowing halo rings around the carousel */
  var halos=[[RAD+1.2,-4.2,0xe8bb55],[RAD+3,-4.25,0xa183ff]].map(function(c){
    var m=new THREE.Mesh(new THREE.TorusGeometry(c[0],.045,8,200),new THREE.MeshBasicMaterial({color:c[2],transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));
    m.rotation.x=Math.PI/2;m.position.y=c[1];root.add(m);return m});
  /* sparks racing around the ring */
  var SN=260,sp=new Float32Array(SN*3),sa=new Float32Array(SN),sr=new Float32Array(SN),sy=new Float32Array(SN),ss=new Float32Array(SN);
  for(var q=0;q<SN;q++){sa[q]=Math.random()*6.283;sr[q]=RAD+.5+Math.random()*4;sy[q]=-4+Math.random()*11;ss[q]=.15+Math.random()*.5}
  var sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(sp,3));
  var sparks=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffd98a,size:.11,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false}));root.add(sparks);

  /* dust */
  var DN=420,dp=new Float32Array(DN*3);for(var k=0;k<DN;k++){dp[k*3]=(Math.random()-.5)*60;dp[k*3+1]=Math.random()*22-4;dp[k*3+2]=(Math.random()-.5)*50}
  var dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(dp,3));
  var dust=new THREE.Points(dg,new THREE.PointsMaterial({color:0xffe6a8,size:.07,transparent:true,opacity:.65,depthWrite:false}));scene.add(dust);

  /* colour themes: accent roles G(old) B(lue) T(eal) V(iolet) per product, plus backdrop, steel, beams and halos */
  var ROLES=['G','B','T','V','G','G','B','V','G','T','V','T','B','G','B'];
  var THEMES=[
    {G:'#e8bb55',B:'#7fb0e8',T:'#7fd0c0',V:'#a9a3d8',bg:['#10264d','#0a1630','#050a18'],slab:0x56688a,beam:[0x4f8fe0,0xe8bb55,0x7f8fd8],halo:[0xe8bb55,0x7fb0e8,0x7fb0e8]},
    {G:'#7ef0ff',B:'#4cb8ff',T:'#9afff0',V:'#8aa8ff',bg:['#0b3447','#082030','#03090f'],slab:0x4f7f96,beam:[0x35c8ff,0x9afff0,0x4c9bff],halo:[0x7ef0ff,0x4cb8ff,0x9afff0]},
    {G:'#5dff9a',B:'#35d6b0',T:'#9cffc8',V:'#6fd0ff',bg:['#093528','#06201a','#020a08'],slab:0x4a8068,beam:[0x35e0a0,0x9cffc8,0x3fb6ff],halo:[0x5dff9a,0x35d6b0,0x9cffc8]},
    {G:'#ffc43d',B:'#4aa8ff',T:'#2fe3c8',V:'#a183ff',bg:['#173d80','#0d2250','#070f26'],slab:0x4a78c4,beam:[0x3d8dff,0xffb938,0x9a6bff],halo:[0xffc43d,0x4aa8ff,0xa183ff]}
  ];
  function setTheme(n){
    var T=THEMES[n];GOLD=T.G;BLUE=T.B;TEAL=T.T;VIOLET=T.V;
    P.forEach(function(d,i){d.c=T[ROLES[i]]});
    panels.forEach(function(pn){pn.trim.material.color.set(pn.def.c);pn.glow.material.color.set(pn.def.c);pn.acc.forEach(function(m){m.color.set(pn.def.c)})});
    setBg(T.bg[0],T.bg[1],T.bg[2]);slabMat.color.setHex(T.slab).multiplyScalar(1.9);
    beams.forEach(function(b,i){b.material.uniforms.uC.value.setHex(T.beam[i])});
    halos.forEach(function(h,i){h.material.color.setHex(T.halo[i])});
    [].forEach.call(document.querySelectorAll('.pals button'),function(b){b.classList.toggle('on',+b.dataset.c===n)});
    drawAll(clock.elapsedTime||0);
  }
  [].forEach.call(document.querySelectorAll('.pals button'),function(b){b.addEventListener('click',function(){setTheme(+b.dataset.c)})});

  /* selection / carousel */
  var sel=0,target=0,cur=0,lastUser=-9,dotsEl=document.getElementById('prdDots');
  P.forEach(function(_,i){var b=document.createElement('b');b.onclick=function(){go(i,true)};dotsEl.appendChild(b)});
  function show(){document.getElementById('prdCapK').textContent='Product '+('0'+(sel+1)).slice(-2)+' / '+('0'+N).slice(-2);var cn=document.getElementById('prdCapN');if(P[sel].nHtml)cn.innerHTML=P[sel].nHtml;else cn.textContent=P[sel].n;document.getElementById('prdCapT').textContent=P[sel].t;
    [].forEach.call(dotsEl.children,function(b,i){b.classList.toggle('on',i===sel)})}
  function go(i,user){i=(i+N)%N;var d=i-sel;if(d>N/2)d-=N;if(d<-N/2)d+=N;target+=d*STEP;sel=i;if(user)lastUser=clock.elapsedTime;show()}
  document.getElementById('prdNextBtn').onclick=function(){go(sel+1,true)};document.getElementById('prdPrevBtn').onclick=function(){go(sel-1,true)};
  addEventListener('keydown',function(e){if(!vis)return;var tg=e.target&&e.target.tagName;if(tg==='INPUT'||tg==='TEXTAREA'||tg==='SELECT')return;if(e.key==='ArrowRight')go(sel+1,true);if(e.key==='ArrowLeft')go(sel-1,true)});
  /* drag / swipe and click-to-select */
  var down=null,ray=new THREE.Raycaster(),m2=new THREE.Vector2();
  cv.addEventListener('pointerdown',function(e){down={x:e.clientX,y:e.clientY}});
  cv.addEventListener('pointerup',function(e){if(!down)return;var dx=e.clientX-down.x,dy=e.clientY-down.y;down=null;
    if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)){go(sel+(dx<0?1:-1),true);return}
    if(Math.abs(dx)<6&&Math.abs(dy)<6){var rc=cv.getBoundingClientRect();m2.set((e.clientX-rc.left)/rc.width*2-1,-((e.clientY-rc.top)/rc.height)*2+1);ray.setFromCamera(m2,cam);
      var hit=ray.intersectObjects(panels.map(function(p){return p.face}))[0];if(hit&&hit.object.userData.i!==sel)go(hit.object.userData.i,true)}});

  var tBase=new THREE.Vector3(),mx=0,my=0,tx=0,ty=0;
  host.addEventListener('pointermove',function(e){var rc=host.getBoundingClientRect();tx=((e.clientX-rc.left)/rc.width-.5)*2;ty=((e.clientY-rc.top)/rc.height-.5)*2},{passive:true});
  function size(){
    var w=host.clientWidth||innerWidth,h=host.clientHeight||innerHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if(typeof composer!=='undefined'&&composer){composer.setSize(w,h)}
    var wide=w/h>1.15&&w>820;
    root.position.set(wide?2.6:0,wide?0:2.2,wide?0:-4);root.scale.setScalar(wide?1:.7);
    SL.position.set(root.position.x-6,11,root.position.z+27);SL.target.position.set(root.position.x,0,root.position.z+11);
    cam.position.set(0,2.4,(wide?19.5:22)+(RAD-11));tBase.set(root.position.x,wide?.9:1.8,0);
  }
  size();addEventListener('resize',size);

  var composer=null,finalPass=null;
  if(FX){
    var FS={uniforms:{tDiffuse:{value:null},uTime:{value:0}},
      vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:'uniform sampler2D tDiffuse;uniform float uTime;varying vec2 vUv;'+
        'vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}'+
        'void main(){vec2 c=vUv-.5;float d=dot(c,c);vec2 o=c*d*.007;'+
        'vec3 col=vec3(texture2D(tDiffuse,vUv+o).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv-o).b);'+
        'col=aces(col*1.12);float l=dot(col,vec3(.299,.587,.114));col=mix(vec3(l),col,1.15);col=pow(col,vec3(1./2.2));col*=1.-d*.9;'+
        'float n=fract(sin(dot(vUv*vec2(1731.,911.)+uTime,vec2(12.9898,78.233)))*43758.5453);col+=(n-.5)*.03;'+
        'gl_FragColor=vec4(col,1.);}'};
    composer=new THREE.EffectComposer(r);
    composer.addPass(new THREE.RenderPass(scene,cam));
    composer.addPass(new THREE.UnrealBloomPass(new THREE.Vector2(innerWidth/2,innerHeight/2),innerWidth<820?.09:.117,1.1,.95));
    finalPass=new THREE.ShaderPass(FS);finalPass.renderToScreen=true;composer.addPass(finalPass);
  }
  function drawFrame(t){if(composer){finalPass.uniforms.uTime.value=t%100;composer.render()}else r.render(scene,cam)}
  var clock=new THREE.Clock(),acc=0,autoT=0,vis=true,running=false;
  function ease(x){return 1-Math.pow(1-x,3)}
  function loop(){
    if(!vis||window.biqEntryOpen){running=false;return}
    var dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;
    cur+=(target-cur)*Math.min(1,dt*4.2);ring.rotation.y=-cur;
    mx+=(tx-mx)*.05;my+=(ty-my)*.05;
    cam.position.x=tBase.x*.0+mx*3+Math.sin(t*.25)*.6;cam.position.y=2.4-my*1.2+Math.cos(t*.3)*.3;cam.lookAt(tBase.x+Math.sin(t*.2)*.3,tBase.y,0);
    knot.rotation.x+=dt*.25;knot.rotation.y+=dt*.4;knot.position.y=.4+Math.sin(t)*.25;
    /* the card that comes to the front lifts up and zooms in with a small spring overshoot */
    panels.forEach(function(p,i){var on=i===sel,s=on?1.26:.9,lift=on?.5:0;
      p.sv=(p.sv||0)+((s-p.grp.scale.x)*70-(p.sv||0)*7)*dt;p.grp.scale.x+=p.sv*dt;p.grp.scale.y=p.grp.scale.x;p.grp.scale.z=1;
      p.yo=p.yo||0;p.yv=(p.yv||0)+((lift-p.yo)*60-(p.yv||0)*7)*dt;p.yo+=p.yv*dt;
      p.glow.material.opacity=0;p.grp.position.y=.6+Math.sin(t*.9+i)*.12+p.yo});
    acc+=dt;if(acc>.09){acc=0;var near=[sel,(sel+1)%N,(sel+N-1)%N];near.forEach(function(i){drawPanel(panels[i],i,t)})}
    if(!reduce&&t-lastUser>7){autoT+=dt;if(autoT>4.2){autoT=0;go(sel+1,false)}}else autoT=0;
    panels.forEach(function(pn){pn.tick(t)});
    dust.rotation.y+=dt*.01;BU.uTime.value=t;
    beams.forEach(function(b,i){b.rotation.z=(i===2?0:(i?-.2:.18))+Math.sin(t*.3+i*2)*.05});
    halos.forEach(function(h,i){h.rotation.z+=dt*(.1+i*.05)});
    for(var q=0;q<SN;q++){sa[q]+=dt*ss[q];sp[q*3]=Math.sin(sa[q])*sr[q];sp[q*3+1]=sy[q]+Math.sin(t+q)*.3;sp[q*3+2]=Math.cos(sa[q])*sr[q]}sg.attributes.position.needsUpdate=true;
    drawFrame(t);requestAnimationFrame(loop);
  }
  show();setTheme(0);
  if(reduce){drawFrame(0)}else{running=true;requestAnimationFrame(loop)}
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!running&&!reduce){running=true;clock.getDelta();requestAnimationFrame(loop)}},{threshold:.02}).observe(host);
  window.addEventListener('biq-entered',function(){if(vis&&!running&&!reduce){running=true;clock.getDelta();requestAnimationFrame(loop)}});
  if('ResizeObserver' in window)new ResizeObserver(size).observe(host);
  var enter=host.querySelector('.prd-btn');if(enter)enter.addEventListener('click',function(e){e.preventDefault();var nx=host.nextElementSibling;if(nx)nx.scrollIntoView({behavior:'smooth',block:'start'})});
})();
