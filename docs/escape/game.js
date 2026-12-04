import * as THREE from 'three';
const $=id=>document.getElementById(id);
/* 글과 정답은 암호화된 묶음에서 풀어 써요 (스포일러 방지) */
const BLOB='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';
const C=(()=>{const k=[83,97,110,116,97,50,52];const b=atob(BLOB);const u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i)^k[i%k.length];return JSON.parse(new TextDecoder().decode(u))})();
const F='"Jua","JuaLocal",sans-serif',HF='"Gaegu","Noto Sans KR",sans-serif';
const IN_APP=location.hostname==='appassets.androidplatform.net';
const MP=IN_APP?'/mp':'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.2.3';
const HMODEL=IN_APP?'/models/hand_landmarker.task':'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
const LIMIT=15*60,SAVE='santa-escape-practice-v1';

/* ---------- 상태 ---------- */
const fresh=()=>({items:[],clues:[],solved:{fuse:false,cab:false,door:false},drawerOpen:false,flashOn:false,lightsOn:false,elapsed:0,hints:0,hintLv:{fuse:0,cab:0,door:0},left:'도토리',right:'솔방울',photo:null,done:false,seen:{}});
let S=fresh();
function save(){try{localStorage.setItem(SAVE,JSON.stringify(S))}catch(e){}}
function loadSave(){try{const s=JSON.parse(localStorage.getItem(SAVE)||'null');return s&&s.solved?s:null}catch(e){return null}}

/* ---------- 렌더러 ---------- */
const canvas=$('c');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.6));renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.0;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x040302);scene.fog=new THREE.Fog(0x060403,7,14);
const camera=new THREE.PerspectiveCamera(68,1,.05,40);scene.add(camera);
function resize(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=w<h?82:66;camera.updateProjectionMatrix()}
addEventListener('resize',resize);resize();

let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
function tex(w,h,draw,rep){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g,w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rep)t.repeat.set(rep[0],rep[1]);t.anisotropy=renderer.capabilities.getMaxAnisotropy();return t}
const std=o=>new THREE.MeshStandardMaterial(o);
function box(w,h,d,mat,x,y,z,parent){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m}
function cyl(rt,rb,h,mat,x,y,z,seg,parent){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||20),mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m}
function plane(w,h,mat,x,y,z,parent){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.receiveShadow=true;parent.add(m);return m}
const part=(o,p,extra)=>{o.traverse(m=>{if(m.isMesh){m.userData.part=p;if(extra)Object.assign(m.userData,extra)}});return o};
const interact=[];function tag(o,id){o.traverse(m=>{if(m.isMesh)m.userData.id=id});interact.push(o);return o}

/* ---------- 소리 ---------- */
let ac=null,soundOn=true,lookInv=false;try{lookInv=localStorage.getItem('esc-look-invert')==='1'}catch(e){}
function audio(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.state==='suspended'&&ac.resume()}catch(e){}}
function tone(f,d,type='sine',v=.12,w=0){if(!ac||!soundOn)return;const t=ac.currentTime+w,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.02)}
function noise(d,v=.1,hp=800,w=0){if(!ac||!soundOn)return;const n=Math.floor(ac.sampleRate*d),b=ac.createBuffer(1,n,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/n,2);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='highpass';f.frequency.value=hp;g.gain.value=v;s.connect(f).connect(g).connect(ac.destination);s.start(ac.currentTime+w)}
const click=()=>{noise(.03,.25,2500);tone(1800,.03,'square',.03)};
const beep=f=>tone(f||880,.12,'square',.06);
const chime=()=>[784,988,1175,1568].forEach((f,i)=>tone(f,.6,'triangle',.1,i*.09));
const buzz=()=>{tone(150,.35,'sawtooth',.1);tone(110,.35,'sawtooth',.08,.05)};
const thunk=()=>{noise(.2,.3,120);tone(70,.25,'sine',.25)};
const creak=()=>{if(!ac||!soundOn)return;const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(90,t);o.frequency.linearRampToValueAtTime(150,t+.5);o.frequency.linearRampToValueAtTime(70,t+.9);g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.001,t+1);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+1)};
const paperS=()=>noise(.25,.12,2000);

/* ---------- 재질 ---------- */
const floorTex=tex(512,512,(g,w,h)=>{const n=6,ph=h/n;for(let i=0;i<n;i++){const off=(i%2)*w/2;for(let k=-1;k<2;k++){const x0=off+k*w;g.fillStyle=`hsl(25,42%,${18+rnd()*10}%)`;g.fillRect(x0,i*ph,w,ph);for(let l=0;l<14;l++){g.strokeStyle=`rgba(15,8,3,${.08+rnd()*.12})`;g.lineWidth=1+rnd()*1.5;g.beginPath();const y=i*ph+rnd()*ph;g.moveTo(x0,y);for(let x=0;x<=w;x+=16)g.lineTo(x0+x,y+Math.sin(x*.02+l)*2.5);g.stroke()}}g.fillStyle='rgba(8,4,2,.7)';g.fillRect(0,i*ph,w,2);g.fillRect(off,i*ph,2,ph)}},[4,3]);
const wallTex=tex(256,256,(g,w,h)=>{g.fillStyle='#1d2a3f';g.fillRect(0,0,w,h);g.fillStyle='rgba(201,150,46,.32)';const star=(x,y,r)=>{g.beginPath();for(let i=0;i<10;i++){const a=i/10*Math.PI*2-Math.PI/2,rr=i%2?r*.45:r;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}g.fill()};star(64,64,14);star(192,192,14);star(192,64,6);star(64,192,6);for(let i=0;i<2500;i++){g.fillStyle=`rgba(0,0,0,${rnd()*.1})`;g.fillRect(rnd()*w,rnd()*h,2,2)}},[8,2.4]);
const panelTex=tex(512,256,(g,w,h)=>{g.fillStyle='#34200f';g.fillRect(0,0,w,h);for(let i=0;i<4;i++){const x=i*w/4+14,y=24,pw=w/4-28,phh=h-48;g.fillStyle='#3e2715';g.fillRect(x,y,pw,phh);g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=4;g.strokeRect(x,y,pw,phh);g.strokeStyle='rgba(255,210,150,.1)';g.lineWidth=2;g.strokeRect(x+5,y+5,pw-10,phh-10)}},[4,1]);
const grain=tex(256,256,(g,w,h)=>{g.fillStyle='#3b2416';g.fillRect(0,0,w,h);for(let i=0;i<40;i++){g.strokeStyle=`rgba(0,0,0,${.1+rnd()*.15})`;g.beginPath();const y=rnd()*h;g.moveTo(0,y);g.bezierCurveTo(w*.3,y+rnd()*8-4,w*.6,y+rnd()*8-4,w,y);g.stroke()}});
const darkWood=std({map:grain,roughness:.6}),midWood=std({map:grain,color:0xc58a5a,roughness:.55});
const brass=std({color:0xb8862e,metalness:.9,roughness:.28}),metal=std({color:0x5a5f66,metalness:.7,roughness:.45}),black=std({color:0x0a0706,roughness:.9});
const paperMat=(lines,w,h,opt={})=>std({roughness:.9,map:tex(w,h,(g)=>{g.fillStyle=opt.bg||'#f6eccf';g.fillRect(0,0,w,h);g.fillStyle=opt.ink||'#2a3e6a';g.textAlign='center';g.textBaseline='middle';const fs=opt.fs||Math.floor(h/(lines.length+1.4));g.font=`700 ${fs}px ${HF}`;lines.forEach((l,i)=>g.fillText(l,w/2,(i+1)*h/(lines.length+1)))})});
function stripes(c1,c2){return std({roughness:.6,map:tex(128,128,(g,w,h)=>{g.fillStyle=c1;g.fillRect(0,0,w,h);g.fillStyle=c2;for(let i=-2;i<8;i++){g.save();g.translate(i*24,0);g.rotate(.5);g.fillRect(0,-20,10,200);g.restore()}})})}

/* ---------- 방: 선물 포장실 ---------- */
const W=8,D=6,H=3,room=new THREE.Group();scene.add(room);
const floor=plane(W,D,std({map:floorTex,roughness:.65}),0,0,0,room);floor.rotation.x=-Math.PI/2;floor.userData.floor=true;
const ceil=plane(W,D,std({color:0x1c140e,roughness:.95}),0,H,0,room);ceil.rotation.x=Math.PI/2;
for(let i=-1;i<=1;i++)box(.18,.16,D,darkWood,i*2.6,H-.08,0,room);
const wallMat=std({map:wallTex,roughness:.85}),panelMat=std({map:panelTex,roughness:.7});
function wall(w,x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;room.add(g);plane(w,H,wallMat,0,H/2,0,g);plane(w,1,panelMat,0,.5,.01,g);box(w,.06,.05,darkWood,0,1.02,.03,g);box(w,.12,.03,darkWood,0,.06,.02,g);box(w,.1,.06,darkWood,0,H-.05,.03,g);return g}
wall(W,0,-D/2,0);wall(W,0,D/2,Math.PI);wall(D,-W/2,0,Math.PI/2);wall(D,W/2,0,-Math.PI/2);
const rug=plane(2.8,1.9,std({roughness:1,map:tex(512,360,(g,w,h)=>{g.fillStyle='#5c1418';g.fillRect(0,0,w,h);g.strokeStyle='#c9962e';g.lineWidth=10;g.strokeRect(24,24,w-48,h-48);g.strokeStyle='#1f4a33';g.lineWidth=18;g.strokeRect(50,50,w-100,h-100);for(let i=0;i<4000;i++){g.fillStyle=`rgba(0,0,0,${rnd()*.12})`;g.fillRect(rnd()*w,rnd()*h,2,2)}})}),.3,.006,.6,room);rug.rotation.x=-Math.PI/2;rug.userData.floor=true;

// 작업대
const table=new THREE.Group();table.position.set(-1.6,0,-.8);room.add(table);
box(2.0,.06,.9,midWood,0,.9,0,table);for(const [x,z] of [[-.92,-.38],[.92,-.38],[-.92,.38],[.92,.38]])box(.07,.87,.07,darkWood,x,.435,z,table);
box(1.9,.12,.04,darkWood,0,.8,.43,table);
const drawer=new THREE.Group();drawer.position.set(.35,.79,.43);table.add(drawer);
box(.62,.13,.03,midWood,0,0,.01,drawer);box(.58,.02,.42,std({color:0x6a4a30,roughness:.9}),0,-.05,-.2,drawer);const dk=cyl(.02,.02,.03,brass,0,0,.035,12,drawer);dk.rotation.x=Math.PI/2;
part(drawer,'drawer');
const note1=plane(.26,.18,paperMat(C.list,312,216),0,-.035,-.18,drawer);note1.rotation.x=-Math.PI/2;note1.rotation.z=.15;part(note1,'note1');
const flashObj=new THREE.Group();flashObj.position.set(.45,.955,.12);flashObj.rotation.y=.4;table.add(flashObj);
const fb=cyl(.022,.022,.2,std({color:0x2a2e33,metalness:.6,roughness:.4}),0,0,0,16,flashObj);fb.rotation.z=Math.PI/2;const fh=cyl(.038,.026,.06,std({color:0x8a9099,metalness:.8,roughness:.3}),-.12,0,0,16,flashObj);fh.rotation.z=Math.PI/2;
const lens=new THREE.Mesh(new THREE.CircleGeometry(.034,16),new THREE.MeshBasicMaterial({color:0xfff6d8}));lens.position.set(-.151,0,0);lens.rotation.y=-Math.PI/2;flashObj.add(lens);const flashGlow=new THREE.PointLight(0xfff0c0,.6,1.2,2);flashGlow.position.set(-.2,.06,0);flashObj.add(flashGlow);part(flashObj,'flash');
[0x2b5a9a,0x2f8f4e,0xc0282f,0xf1ece3].forEach((c,i)=>{const s=cyl(.05,.05,.07,std({color:c,roughness:.5}),-.75+i*.14,.965,-.25,20,table);cyl(.018,.018,.075,darkWood,-.75+i*.14,.965,-.25,10,table)});
const r1=cyl(.045,.045,.7,stripes('#c0282f','#f6eccf'),-.15,.975,-.28,16,table);r1.rotation.z=Math.PI/2;
const r2=cyl(.045,.045,.6,stripes('#1f6b43','#f2c14e'),-.2,.975,-.18,16,table);r2.rotation.z=Math.PI/2;r2.rotation.y=.2;
const lantern=new THREE.Group();lantern.position.set(-.82,.93,.18);table.add(lantern);box(.14,.02,.14,black,0,0,0,lantern);box(.14,.02,.14,black,0,.2,0,lantern);
for(const [x,z] of [[-.065,-.065],[.065,-.065],[-.065,.065],[.065,.065]])box(.012,.2,.012,black,x,.1,z,lantern);
const lflame=new THREE.Mesh(new THREE.SphereGeometry(.018,8,6),new THREE.MeshBasicMaterial({color:0xffc56a}));lflame.scale.y=1.8;lflame.position.y=.08;lantern.add(lflame);
const lanternLight=new THREE.PointLight(0xffa850,1.5,3.4,1.8);lanternLight.position.set(0,.12,0);lantern.add(lanternLight);
tag(table,'table');

// 칠판
const chalk=new THREE.Group();chalk.position.set(-W/2+.02,1.65,.3);chalk.rotation.y=Math.PI/2;room.add(chalk);
box(2.12,1.32,.04,darkWood,0,0,0,chalk);
plane(2.0,1.2,std({roughness:.95,map:tex(800,480,(g,w,h)=>{g.fillStyle='#22382c';g.fillRect(0,0,w,h);for(let i=0;i<1500;i++){g.fillStyle=`rgba(255,255,255,${rnd()*.05})`;g.fillRect(rnd()*w,rnd()*h,3,2)}g.fillStyle='rgba(240,240,230,.92)';g.textAlign='left';g.textBaseline='middle';g.font=`48px ${F}`;g.fillText(C.chalk[0],50,70);g.fillRect(50,100,360,4);g.font=`40px ${F}`;C.chalk.slice(1).forEach((l,i)=>g.fillText(l,70,170+i*72))})}),0,0,.025,chalk);
box(1.9,.04,.08,darkWood,0,-.66,.05,chalk);box(.08,.025,.025,std({color:0xf6f3ea}),.3,-.63,.06,chalk);
tag(chalk,'chalk');

// 두꺼비집
const fuse=new THREE.Group();fuse.position.set(2.9,1.45,-D/2+.01);room.add(fuse);
box(.5,.62,.14,metal,0,0,.07,fuse);const lever=box(.05,.16,.05,std({color:0xc0282f,roughness:.5}),0,-.05,.13,fuse);lever.rotation.x=.6;
const fdoor=new THREE.Group();fdoor.position.set(-.25,0,.15);fuse.add(fdoor);box(.5,.62,.02,std({color:0x6b7178,metalness:.6,roughness:.4}),.25,0,0,fdoor);
plane(.24,.06,std({map:tex(240,60,(g,w,h)=>{g.fillStyle='#e8e2d2';g.fillRect(0,0,w,h);g.fillStyle='#1d1411';g.font=`36px ${F}`;g.textAlign='center';g.textBaseline='middle';g.fillText('전원 차단기',w/2,h/2+2)})}),.25,.25,.011,fdoor);
const BTN={red:0xc0282f,white:0xf1ece3,blue:0x2b5a9a,green:0x2f8f4e},btnPos={red:[-.09,.06],white:[.09,.06],blue:[-.09,-.12],green:[.09,-.12]},btnMesh={};
for(const k in BTN){const b=cyl(.045,.045,.03,std({color:BTN[k],roughness:.35,emissive:BTN[k],emissiveIntensity:.08}),.25+btnPos[k][0],btnPos[k][1],.025,24,fdoor);b.rotation.x=Math.PI/2;b.userData.base=.025;part(b,'btn',{color:k});btnMesh[k]=b}
const leds=[];for(let i=0;i<4;i++){const l=new THREE.Mesh(new THREE.SphereGeometry(.012,10,8),new THREE.MeshBasicMaterial({color:0x222222}));l.position.set(.25-.09+i*.06,.18,.015);fdoor.add(l);leds.push(l)}
const emer2=new THREE.PointLight(0xff3b30,.8,3,2);emer2.position.set(2.5,2.4,-2.5);room.add(emer2);
const elamp2=box(.16,.08,.08,new THREE.MeshBasicMaterial({color:0xff3b30}),2.9,2.55,-D/2+.06,room);
tag(fuse,'fuse');

// 선반 + 선물 상자 꼬리표
const shelf=new THREE.Group();shelf.position.set(W/2-.2,0,0);shelf.rotation.y=-Math.PI/2;room.add(shelf);
for(const y of [.55,1.05,1.55,2.05])box(2.3,.04,.4,darkWood,0,y,0,shelf);box(.04,2.1,.4,darkWood,-1.15,1.05,0,shelf);box(.04,2.1,.4,darkWood,1.15,1.05,0,shelf);
const wrapCols=[['#c0282f','#f6eccf'],['#1f6b43','#f2c14e'],['#2b5a9a','#f6eccf'],['#6a2c7a','#f2c14e'],['#c9962e','#7a1f2a']];
C.tags.forEach(([nm,num],i)=>{const x=-.88+i*.44,s=.26+(i%2)*.04;const g=new THREE.Group();g.position.set(x,1.07+s/2,0);shelf.add(g);box(s,s,s,stripes(...wrapCols[i]),0,0,0,g);box(s+.005,.03,s+.005,std({color:0xfff2d8}),0,0,0,g);
  const t=plane(.12,.08,paperMat([nm,num],180,120,{ink:'#2a1e19'}),0,-s/2+.06,s/2+.02,g);t.rotation.x=-.25;t.rotation.z=(i%2?-1:1)*.12});
for(let i=0;i<4;i++){const s=.2+rnd()*.15;box(s,s,s,stripes(...wrapCols[(i+2)%5]),-.8+i*.5,.57+s/2,0,shelf)}
for(let i=0;i<3;i++){const s=.18+rnd()*.1;box(s,s*1.3,s,stripes(...wrapCols[(i+1)%5]),-.6+i*.6,1.57+s*.65,0,shelf)}
tag(shelf,'shelf');

// 캐비닛 + 3자리 다이얼
const cab=new THREE.Group();cab.position.set(.4,0,-D/2+.27);room.add(cab);
box(1.0,1.3,.02,darkWood,0,.65,-.24,cab);box(.02,1.3,.5,darkWood,-.49,.65,0,cab);box(.02,1.3,.5,darkWood,.49,.65,0,cab);box(1.0,.03,.5,darkWood,0,.015,0,cab);box(1.04,.04,.54,darkWood,0,1.32,0,cab);
box(.9,.02,.42,darkWood,0,.62,-.02,cab);box(.9,1.18,.02,std({color:0x241509}),0,.66,-.23,cab);
const note2=plane(.24,.17,paperMat(C.note2,336,238,{fs:26}),0,.64,-.02,cab);note2.rotation.x=-Math.PI/2;part(note2,'note2');
const cdoor=new THREE.Group();cdoor.position.set(-.5,.65,.255);cab.add(cdoor);box(1.0,1.26,.03,midWood,.5,0,0,cdoor);
box(.86,1.1,.012,darkWood,.5,0,.018,cdoor);const ch=cyl(.015,.015,.18,brass,.9,0,.04,10,cdoor);
box(.26,.12,.012,brass,.5,.32,.025,cdoor);const mk=std({color:0xffe08a,metalness:.9,roughness:.2});box(.012,.006,.03,mk,.5-.13,.32,.04,cdoor);box(.012,.006,.03,mk,.5+.13,.32,.04,cdoor);
const digitMats=[...'0123456789'].map(ch=>std({roughness:.5,map:tex(64,64,g=>{g.fillStyle='#1b130f';g.fillRect(0,0,64,64);g.fillStyle='#f3e6c8';g.font='bold 46px serif';g.textAlign='center';g.textBaseline='middle';g.fillText(ch,32,35)})}));
const wheels=[],wv=[0,0,0];
for(let i=0;i<3;i++){const wg=new THREE.Group();wg.position.set(.5-.07+i*.07,.32,.055);cdoor.add(wg);const r=.032;const body=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.05,30),std({color:0x1b130f,metalness:.4,roughness:.4}));body.rotation.z=Math.PI/2;wg.add(body);
  for(let d=0;d<10;d++){const th=d/10*Math.PI*2,p=new THREE.Mesh(new THREE.PlaneGeometry(.044,.019),digitMats[d]);p.position.set(0,Math.sin(th)*(r+.001),Math.cos(th)*(r+.001));p.rotation.x=-th;wg.add(p)}
  part(wg,'wheel',{wheel:i});wheels.push({g:wg,target:0})}
const cabLight=new THREE.PointLight(0xffd9a0,0,1.6,2);cabLight.position.set(0,1.0,0);cab.add(cabLight);
tag(cab,'cab');

// 벽시계 (멈춤)
const clock=new THREE.Group();clock.position.set(.4,2.35,-D/2+.04);room.add(clock);
const [ch_,cm_]=C.clock;
const rim=cyl(.25,.25,.06,darkWood,0,0,0,40,clock);rim.rotation.x=Math.PI/2;
plane(.42,.42,new THREE.MeshStandardMaterial({transparent:true,roughness:.5,map:tex(256,256,g=>{g.fillStyle='#f3e6c8';g.beginPath();g.arc(128,128,124,0,7);g.fill();g.fillStyle='#2a1e19';g.font='bold 30px serif';g.textAlign='center';g.textBaseline='middle';
  for(let i=1;i<=12;i++){const a=i/12*Math.PI*2;g.fillText(['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'][i-1],128+Math.sin(a)*96,128-Math.cos(a)*96)}
  const ha=((ch_%12)+cm_/60)/12*Math.PI*2,ma=cm_/60*Math.PI*2;g.strokeStyle='#1d1411';g.lineCap='round';g.lineWidth=9;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.sin(ha)*58,128-Math.cos(ha)*58);g.stroke();g.lineWidth=5;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.sin(ma)*88,128-Math.cos(ma)*88);g.stroke();g.fillStyle='#8a5a2b';g.beginPath();g.arc(128,128,9,0,7);g.fill()})}),0,0,.032,clock);
tag(clock,'clock');

// 문 + 요정 확인 장치
const doorG=new THREE.Group();doorG.position.set(0,0,D/2-.02);doorG.rotation.y=Math.PI;room.add(doorG);
box(1.2,.08,.12,darkWood,0,2.16,0,doorG);box(.08,2.2,.12,darkWood,-.6,1.1,0,doorG);box(.08,2.2,.12,darkWood,.6,1.1,0,doorG);
const doorLeaf=new THREE.Group();doorLeaf.position.set(.55,0,.0);doorG.add(doorLeaf);
box(1.1,2.1,.06,std({roughness:.6,map:tex(256,512,(g,w,h)=>{g.fillStyle='#4a2c1a';g.fillRect(0,0,w,h);for(const [x,y,pw,phh] of [[24,24,92,200],[140,24,92,200],[24,260,92,228],[140,260,92,228]]){g.fillStyle='#55331f';g.fillRect(x,y,pw,phh);g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=6;g.strokeRect(x,y,pw,phh)}})}),-.55,1.05,0,doorLeaf);
const exitGlow=plane(1.1,2.1,new THREE.MeshBasicMaterial({color:0x050302}),0,1.08,.045,doorG);exitGlow.visible=false;const warmC=new THREE.Color(0xffe2b0);
const knob=new THREE.Mesh(new THREE.SphereGeometry(.035,16,12),brass);knob.position.set(-.98,1.0,.05);doorLeaf.add(knob);
tag(doorG,'door');
const dev=new THREE.Group();dev.position.set(-.88,1.3,.05);doorG.add(dev);
box(.3,.42,.06,std({color:0x2a2e33,metalness:.5,roughness:.4}),0,0,0,dev);
const devScreenTex=tex(240,280,g=>{g.fillStyle='#0b1a12';g.fillRect(0,0,240,280);g.fillStyle='#7ee0a1';g.font=`28px ${F}`;g.textAlign='center';g.fillText('요정 확인 장치',120,46);g.strokeStyle='#7ee0a1';g.lineWidth=4;g.strokeRect(30,90,80,110);g.strokeRect(130,90,80,110);g.font=`64px ${F}`;g.fillText('?',70,170);g.fillText('?',170,170);g.font='20px sans-serif';g.fillText('눌러서 켜기',120,245)});
plane(.24,.28,new THREE.MeshBasicMaterial({map:devScreenTex}),0,-.03,.031,dev);
const lensDev=new THREE.Mesh(new THREE.SphereGeometry(.018,12,10),new THREE.MeshBasicMaterial({color:0x111111}));lensDev.position.set(0,.17,.03);dev.add(lensDev);
tag(dev,'device');
const emer1=new THREE.PointLight(0xff3b30,.9,3.5,2);emer1.position.set(0,2.5,D/2-.4);room.add(emer1);box(.2,.08,.08,new THREE.MeshBasicMaterial({color:0xff3b30}),0,2.4,D/2-.06,room);

// 장식: 트리, 선물 더미, 포장지 통
const tree=new THREE.Group();tree.position.set(3.0,0,2.2);room.add(tree);cyl(.05,.07,.3,darkWood,0,.15,0,10,tree);
const needle=std({color:0x2f7a4c,roughness:.8,emissive:0x0c2a18,emissiveIntensity:.5});[[.55,.6,.55],[.43,.55,.95],[.3,.5,1.3],[.18,.4,1.6]].forEach(([r,h,y])=>{const c=new THREE.Mesh(new THREE.ConeGeometry(r,h,14),needle);c.position.y=y;c.castShadow=true;tree.add(c)});
const bulbs=[];const bc=[0xff4d4d,0xffd25e,0x5ad1ff,0x7dff8a,0xff7ae0];for(let i=0;i<36;i++){const t=i/36,y=.45+t*1.3,r=(1-t)*.53+.05,a=t*Math.PI*8;const b=new THREE.Mesh(new THREE.SphereGeometry(.016,8,6),new THREE.MeshBasicMaterial({color:bc[i%5]}));b.position.set(Math.cos(a)*r,y,Math.sin(a)*r);tree.add(b);bulbs.push({m:b,c:new THREE.Color(bc[i%5]),ph:rnd()*6})}
const treeLight=new THREE.PointLight(0xffc27a,.9,3,1.8);treeLight.position.set(-.5,1,-.4);tree.add(treeLight);
const pile=new THREE.Group();pile.position.set(-3.1,0,2.0);room.add(pile);[[0,0,.5],[.45,.1,.38],[-.3,.45,.32],[.2,-.4,.42],[.05,.05,.3]].forEach(([x,z,s],i)=>{box(s,s,s,stripes(...wrapCols[i%5]),x,s/2+(i===4?.5:0),z,pile)});
const barrel=new THREE.Group();barrel.position.set(-3.4,0,-2.4);room.add(barrel);cyl(.35,.32,.7,darkWood,0,.35,0,20,barrel);for(let i=0;i<5;i++){const r=cyl(.04,.04,.9,stripes(...wrapCols[i]),Math.cos(i)*.15,.75,Math.sin(i)*.15,12,barrel);r.rotation.z=(i-2)*.08}

/* ---------- 조명 ---------- */
const amb=new THREE.AmbientLight(0x506080,.06);scene.add(amb);
const hemi=new THREE.HemisphereLight(0x6a6080,0x2a1a10,.04);scene.add(hemi);
const lamps=[],shades=[];for(const [x,z] of [[-1.5,-.6],[1.5,.6]]){const l=new THREE.PointLight(0xffd9a0,0,9,1.6);l.position.set(x,2.35,z);room.add(l);lamps.push(l);const sh=new THREE.Mesh(new THREE.ConeGeometry(.26,.2,20,1,true),std({color:0x6e4a2a,roughness:.6,side:THREE.DoubleSide}));sh.position.set(x,2.5,z);room.add(sh);cyl(.006,.006,.3,black,x,2.75,z,6,room);const bm=new THREE.Mesh(new THREE.SphereGeometry(.055,12,10),new THREE.MeshBasicMaterial({color:0x3a3020}));bm.position.set(x,2.42,z);room.add(bm);shades.push(bm)}
lamps[0].castShadow=true;lamps[0].shadow.mapSize.set(512,512);lamps[0].shadow.bias=-.004;
const flash=new THREE.SpotLight(0xfff1d6,0,10,.42,.55,1.2);camera.add(flash);flash.position.set(.1,-.05,0);flash.target.position.set(0,0,-1);camera.add(flash.target);
function applyLights(){const on=S.lightsOn;amb.intensity=on?.55:.06;hemi.intensity=on?.5:.04;lamps.forEach(l=>l.intensity=on?4.8:0);shades.forEach(b=>b.material.color.set(on?0xfff0c8:0x3a3020));emer1.visible=emer2.visible=!on;elamp2.material.color.set(on?0x552222:0xff3b30);flash.intensity=S.flashOn?6:0}

/* ---------- 이동·시점 ---------- */
let yaw=0,pitch=-.06,pos=new THREE.Vector3(0,1.6,2.0),tgt=null,focus=null,prev=null,arrive=null;
const bounds={x0:-3.5,x1:3.5,z0:-2.4,z1:2.45};
const blocks=[[-2.75,-.45,-1.4,-.2],[-.25,1.05,-3,-2.35],[3.3,4,-1.3,1.3],[-3.8,-2.3,1.3,2.7],[2.4,3.6,1.6,2.8],[-3.9,-2.9,-2.9,-1.9]];
const blocked=(x,z)=>blocks.some(([a,b,c,d])=>x>a&&x<b&&z>c&&z<d);
const FOCUS={table:{p:[-1.25,1.75,.55],l:[-1.25,.85,-.6]},chalk:{p:[-2.3,1.6,.3],l:[-3.98,1.6,.3]},fuse:{p:[2.9,1.45,-2.28],l:[2.9,1.45,-2.97]},shelf:{p:[2.25,1.5,0],l:[3.8,1.25,0]},
  cab:{p:[.4,.97,-1.95],l:[.4,.97,-2.5]},cabOpen:{p:[.4,1.15,-1.85],l:[.4,.62,-2.7]},clock:{p:[.4,2.0,-1.75],l:[.4,2.35,-2.96]},door:{p:[0,1.6,1.4],l:[0,1.3,2.98]},device:{p:[.88,1.35,2.25],l:[.88,1.3,2.95]}};
const angTo=(p,l)=>{const d=new THREE.Vector3(l[0]-p[0],l[1]-p[1],l[2]-p[2]);return{yaw:Math.atan2(-d.x,-d.z),pitch:Math.atan2(d.y,Math.hypot(d.x,d.z))}};
function goPose(key,keepPrev){const f=FOCUS[key],a=angTo(f.p,f.l);tgt={pos:new THREE.Vector3(...f.p),yaw:a.yaw,pitch:a.pitch,speed:3}}
function goFocus(id){if(!FOCUS[id])return;if(!focus)prev={pos:pos.clone(),yaw,pitch};focus=id;goPose(id==='cab'&&S.solved.cab?'cabOpen':id);arrive=id;$('back').style.display='block';$('hint').textContent='물건의 부분을 눌러 조작해요 · 뒤로 버튼으로 돌아가요'}
function leaveFocus(){if(!focus)return;focus=null;arrive=null;tgt={pos:prev.pos,yaw:prev.yaw,pitch:prev.pitch,speed:3};$('back').style.display='none';$('hint').textContent='끌어서 둘러보기 · 바닥을 누르면 걷기 · 물건을 누르면 살펴보기'}
$('back').addEventListener('click',leaveFocus);
let tt=0;function toast(m,ms){const t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),ms||3400)}
const canSee=()=>S.lightsOn||S.flashOn;

/* ---------- UI ---------- */
const ICON={flash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 3h10l-2 6H9z"/><rect x="9" y="9" width="6" height="12" rx="1"/></svg>',
  note1:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h9l3 3v15H6z"/><path d="M9 10h6M9 14h6M9 18h4"/></svg>',
  note2:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 5h14v14H5z"/><path d="M8 9h8M8 13h5"/></svg>'};
const ITEMNAME={flash:'손전등',note1:'배달 명단',note2:'쪽지'};
function renderInv(){const inv=$('inv');inv.innerHTML='';for(let i=0;i<4;i++){const it=S.items[i];const b=document.createElement('button');b.className='slot'+(it?' full':'')+(it==='flash'&&S.flashOn?' on':'');b.setAttribute('aria-label',it?ITEMNAME[it]:'빈 칸');if(it){b.innerHTML=ICON[it];b.addEventListener('click',()=>useItem(it))}else b.disabled=true;inv.appendChild(b)}
  $('badge').textContent=S.clues.length;const L=$('locks');L.innerHTML='자물쇠 ';['fuse','cab','door'].forEach(k=>{L.insertAdjacentHTML('beforeend',`<svg viewBox="0 0 24 24" fill="none" stroke="${S.solved[k]?'#7ee0a1':'#c9b8a6'}" stroke-width="2" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="${S.solved[k]?'M8 11V7a4 4 0 0 1 7.5-2':'M8 11V7a4 4 0 0 1 8 0v4'}"/></svg>`)});L.insertAdjacentHTML('beforeend',`<b class="J" style="font-size:17px;color:#fff7ea">${['fuse','cab','door'].filter(k=>S.solved[k]).length} / 3</b>`)}
function useItem(it){audio();if(it==='flash'){S.flashOn=!S.flashOn;click();applyLights();toast(S.flashOn?'손전등을 켰어요. 보는 곳을 비춰요.':'손전등을 껐어요.');save();renderInv()}else if(it==='note1')readCard('배달 명단',C.list.join('\n'),'list');else if(it==='note2')readCard('캐비닛 속 쪽지',C.note2.join('\n'),'note2')}
function addClue(k){if(!S.clues.includes(k)){S.clues.push(k);save();renderInv()}}
function openM(id){$(id).classList.add('on')}function closeM(id){$(id).classList.remove('on')}
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>closeM(b.dataset.close)));
function readCard(t,body,clue){$('readT').textContent=t;$('readB').textContent=body;openM('read');paperS();if(clue)addClue(clue)}
const modalOpen=()=>!!document.querySelector('.modal.on');
$('bookBtn').addEventListener('click',()=>{audio();const L=$('bookList');L.innerHTML='';if(!S.clues.length)L.innerHTML='<p class="empty">아직 찾은 단서가 없어요. 방을 둘러보세요.</p>';S.clues.forEach(k=>{const d=document.createElement('div');d.className='clue';d.textContent=C.clues[k];L.appendChild(d)});openM('book')});
const HNAME={fuse:'전원 차단기',cab:'캐비닛',door:'요정 확인 장치'};
function renderHints(){const L=$('hintList');L.innerHTML='';['fuse','cab','door'].forEach(k=>{const d=document.createElement('div');d.className='hcard';const lv=S.hintLv[k];
  d.innerHTML=`<b>${HNAME[k]}</b>`;if(S.solved[k]){d.insertAdjacentHTML('beforeend','<p class="done">풀었어요</p>')}else{for(let i=0;i<lv;i++){const p=document.createElement('p');p.textContent=(i+1)+'. '+C.hints[k][i];d.appendChild(p)}
    if(lv<3){const b=document.createElement('button');b.className='btn gold';b.textContent=lv?'다음 힌트 보기':'힌트 보기';b.addEventListener('click',()=>{S.hintLv[k]++;S.hints++;save();renderHints()});d.appendChild(b)}}L.appendChild(d)})}
$('hintBtn').addEventListener('click',()=>{audio();renderHints();openM('hints')});
$('menuBtn').addEventListener('click',()=>openM('menu'));
const lookLabel=()=>$('lookBtn').textContent='화면 돌리기: '+(lookInv?'반대 방향':'기본');lookLabel();
$('lookBtn').addEventListener('click',()=>{lookInv=!lookInv;try{localStorage.setItem('esc-look-invert',lookInv?'1':'0')}catch(e){}lookLabel()});
$('sndBtn').addEventListener('click',()=>{soundOn=!soundOn;$('sndBtn').textContent=soundOn?'소리 끄기':'소리 켜기'});
$('restartBtn').addEventListener('click',()=>{try{localStorage.removeItem(SAVE)}catch(e){}location.reload()});

/* ---------- 퍼즐 ---------- */
let seq=[],ledLock=false;
function pressBtn(color){if(S.solved.fuse||ledLock)return;const b=btnMesh[color];b.position.z=.012;setTimeout(()=>b.position.z=.025,140);beep(color==='red'?660:color==='blue'?520:color==='green'?600:740);seq.push(color);leds[seq.length-1].material.color.set(0xffd25e);
  if(seq.length===4){ledLock=true;const ok=seq.every((c,i)=>c===C.fuseCode[i]);setTimeout(()=>{if(ok){leds.forEach(l=>l.material.color.set(0x7ee0a1));solveFuse(true)}else{leds.forEach(l=>l.material.color.set(0xff3b30));buzz();setTimeout(()=>{leds.forEach(l=>l.material.color.set(0x222222));seq=[];ledLock=false},700)}},350)}}
function solveFuse(anim){S.solved.fuse=true;S.lightsOn=true;save();renderInv();if(anim){thunk();setTimeout(()=>{applyLights();chime();toast(C.solved.fuse)},450)}else applyLights()}
function turnWheel(i){if(S.solved.cab)return;wv[i]=(wv[i]+1)%10;wheels[i].target+=Math.PI*2/10;click();if(wv.every((v,k)=>v===C.cabCode[k])){S.solved.cab=true;save();renderInv();setTimeout(()=>{thunk();creak();chime();toast(C.solved.cab);if(focus==='cab')goPose('cabOpen')},350)}}
function pickup(it,mesh,msg){if(S.items.includes(it))return;S.items.push(it);mesh.visible=false;save();renderInv();tone(988,.15,'triangle',.08);tone(1318,.2,'triangle',.08,.08);toast(msg)}
let doorOpenT=0;

/* ---------- 입력 ---------- */
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2();let down=null;
canvas.addEventListener('pointerdown',e=>{audio();if(modalOpen())return;down={x:e.clientX,y:e.clientY,t:performance.now(),yaw,pitch,moved:false};try{canvas.setPointerCapture(e.pointerId)}catch(_){}});
canvas.addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-down.x,dy=e.clientY-down.y;if(Math.hypot(dx,dy)>8)down.moved=true;if(down.moved&&!focus){if(tgt&&tgt.yaw!=null){if(tgt.pos){tgt.yaw=null;tgt.pitch=null}else tgt=null}const k=.0045*(lookInv?-1:1);yaw=down.yaw-dx*k;pitch=Math.max(-1.1,Math.min(.9,down.pitch-dy*k))}});
canvas.addEventListener('pointerup',e=>{if(!down)return;const d=down;down=null;if(d.moved||performance.now()-d.t>600)return;tap(e.clientX,e.clientY)});
function tap(x,y){if(modalOpen()||S.done)return;ndc.set(x/innerWidth*2-1,-(y/innerHeight)*2+1);ray.setFromCamera(ndc,camera);
  const hits=ray.intersectObjects(room.children,true).filter(h=>h.object.isMesh&&visibleChain(h.object));if(!hits.length)return;const h=hits[0],o=h.object,u=o.userData;
  if(focus){
    if(focus==='table'){if(u.part==='flash'&&!S.items.includes('flash')){pickup('flash',flashObj,'손전등을 주웠어요! 아래 아이템 칸에서 눌러 켜요.');return}
      if(u.part==='note1'&&S.drawerOpen&&!S.items.includes('note1')){pickup('note1',note1,'배달 명단을 주웠어요.');setTimeout(()=>readCard('배달 명단',C.list.join('\n'),'list'),400);return}
      if(u.part==='drawer'||u.part==='note1'){S.drawerOpen=!S.drawerOpen;save();noise(.25,.1,500);return}}
    if(focus==='fuse'&&u.part==='btn'){pressBtn(u.color);return}
    if(focus==='cab'){if(u.part==='wheel'){turnWheel(u.wheel);return}if(u.part==='note2'&&S.solved.cab&&!S.items.includes('note2')){pickup('note2',note2,'쪽지를 주웠어요.');setTimeout(()=>readCard('캐비닛 속 쪽지',C.note2.join('\n'),'note2'),400);return}}
    if(focus==='device'&&u.id==='device'){openCam();return}
    return}
  if(u.id){goFocus(u.id);return}
  if(u.floor){const p=h.point,X=Math.max(bounds.x0,Math.min(bounds.x1,p.x)),Z=Math.max(bounds.z0,Math.min(bounds.z1,p.z));if(blocked(X,Z)){toast('거기는 물건이 있어서 갈 수 없어요');return}tgt={pos:new THREE.Vector3(X,1.6,Z),speed:1.8};noise(.12,.04,300);noise(.12,.04,300,.35)}}
function visibleChain(o){while(o){if(!o.visible)return false;o=o.parent}return true}
function onArrive(id){
  if(id==='table'&&!S.seen.table){S.seen.table=1;toast('작업대예요. 물건을 눌러 줍거나 서랍을 열어 봐요.')}
  if(id==='chalk'){if(canSee())readCard(C.chalk[0],C.chalk.slice(1).join('\n'),'chalk');else toast(C.tooDark)}
  if(id==='shelf'){if(canSee())readCard('선물 꼬리표',C.tags.map(t=>t[0]+'  ·  '+t[1]).join('\n'),'tags');else toast(C.tooDark)}
  if(id==='clock'){if(canSee()){addClue('clock');toast('시계가 멈춰 있어요. 바늘 위치를 잘 보세요.')}else toast(C.tooDark)}
  if(id==='fuse'&&!S.solved.fuse)toast('색깔 버튼 4개를 순서대로 눌러야 하는 차단기예요.');
  if(id==='cab'&&!S.solved.cab)toast('숫자 바퀴 3개짜리 자물쇠예요. 바퀴를 눌러 돌려요.');
  if(id==='door')toast(S.solved.door?'문이 열려 있어요!':'잠겨 있어요. 문 옆에 요정 확인 장치가 있어요.');
  if(id==='device'&&!S.solved.door)toast('요정 확인 장치예요. 화면을 눌러 켜요.')}

/* ---------- 카메라 장치 (손가락 숫자) ---------- */
let handLm=null,camStream=null,camLoop=0,stable=0,padVal=[],camT0=0;
const vid=$('vid');
function setDigits(l,r,cls){const dl=$('dL'),dr=$('dR');dl.textContent=l==null?'?':l;dr.textContent=r==null?'?':r;dl.className=dr.className=cls||''}
function openCam(){if(S.solved.door){toast('이미 확인했어요.');return}$('nL').textContent=S.left+' (왼쪽)';$('nR').textContent=S.right+' (오른쪽)';$('labL').textContent=S.left;$('labR').textContent=S.right;setDigits(null,null);$('padWrap').style.display='none';$('camMsg').textContent='두 사람이 나란히 앉아 장치를 바라보고, 각자 숫자를 손가락으로 보여주세요.';openM('camp');camT0=performance.now();padVal=[]}
function closeCam(){closeM('camp');cancelAnimationFrame(camLoop);camLoop=0;if(camStream){camStream.getTracks().forEach(t=>t.stop());camStream=null}}
$('camClose').addEventListener('click',closeCam);
$('padBtn').addEventListener('click',()=>{$('padWrap').style.display='';$('camMsg').textContent='숫자 패드로 두 자리를 차례로 눌러요. (왼쪽 자리 → 오른쪽 자리)'});
$('pad').innerHTML=[1,2,3,4,5,6,7,8,9,0].map(n=>`<button data-n="${n}">${n}</button>`).join('');
$('pad').addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(!b)return;beep();padVal.push(+b.dataset.n);setDigits(padVal[0],padVal[1]);if(padVal.length===2){checkDoor(padVal[0],padVal[1],'pad');padVal=[]}});
async function loadHands(){const mp=await import(MP+'/vision_bundle.mjs');const fs=await mp.FilesetResolver.forVisionTasks(MP+'/wasm');const o=d=>({baseOptions:{modelAssetPath:HMODEL,delegate:d},runningMode:'VIDEO',numHands:4,minHandDetectionConfidence:.5,minHandPresenceConfidence:.5,minTrackingConfidence:.5});try{handLm=await mp.HandLandmarker.createFromOptions(fs,o('GPU'))}catch(e){handLm=await mp.HandLandmarker.createFromOptions(fs,o('CPU'))}}
$('camOn').addEventListener('click',async()=>{audio();const msg=$('camMsg');
  try{camStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:960},height:{ideal:720}},audio:false});vid.srcObject=camStream;await vid.play()}catch(e){msg.textContent='카메라를 켤 수 없어요. 숫자 패드로 입력해 주세요.';$('padWrap').style.display='';return}
  msg.textContent='손 인식을 준비하는 중이에요…';
  try{if(!handLm)await loadHands()}catch(e){console.error(e);msg.textContent='손 인식을 불러오지 못했어요. 숫자 패드로 입력해 주세요.';$('padWrap').style.display='';return}
  msg.textContent='손바닥을 장치 쪽으로 펴서 숫자만큼 손가락을 보여주세요. 1초 동안 유지하면 확인돼요.';stable=0;let last=-1;
  const loop=()=>{camLoop=requestAnimationFrame(loop);if(vid.readyState<2||vid.currentTime===last)return;last=vid.currentTime;let r;try{r=handLm.detectForVideo(vid,performance.now())}catch(e){return}
    let L=null,R=null;for(const lm of r.landmarks||[]){const n=countFingers(lm),sx=1-avgX(lm);if(sx<.5)L=(L||0)+n;else R=(R||0)+n}
    setDigits(L,R,'live');if(L===C.doorCode[0]&&R===C.doorCode[1]){stable++;if(stable>18){snapPhoto();checkDoor(L,R,'cam')}}else stable=0;
    if(performance.now()-camT0>25000&&$('padWrap').style.display==='none'){$('padWrap').style.display='';msg.textContent='인식이 잘 안 되면 숫자 패드로 입력해도 돼요.'}};loop()});
const avgX=lm=>(lm[0].x+lm[5].x+lm[17].x)/3;
function countFingers(lm){const d=(a,b)=>Math.hypot(lm[a].x-lm[b].x,lm[a].y-lm[b].y);let n=0;for(const [t,p] of [[8,6],[12,10],[16,14],[20,18]])if(d(0,t)>d(0,p)*1.12)n++;if(d(4,17)>d(2,17)*1.25)n++;return n}
function snapPhoto(){try{const c=document.createElement('canvas');c.width=480;c.height=360;const g=c.getContext('2d');g.translate(480,0);g.scale(-1,1);g.drawImage(vid,0,0,480,360);S.photo=c.toDataURL('image/jpeg',.8)}catch(e){}}
function checkDoor(l,r,how){if(S.solved.door)return;if(l===C.doorCode[0]&&r===C.doorCode[1]){setDigits(l,r,'ok');S.solved.door=true;save();renderInv();chime();toast(C.solved.door);setTimeout(()=>{closeCam();focus=null;arrive=null;$('back').style.display='none';const a=angTo([0,1.6,1.1],[0,1.4,3]);tgt={pos:new THREE.Vector3(0,1.6,1.1),yaw:a.yaw,pitch:a.pitch,speed:2};doorOpenT=0.001;creak()},900);setTimeout(finish,3600)}else{buzz();setDigits(l,r,'');$('camMsg').textContent='틀렸어요. 단서를 다시 확인해 보세요.'}}

/* ---------- 엔딩 ---------- */
const fmt=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
function finish(){S.done=true;save();const t=S.elapsed,over=t>LIMIT;const grade=over?'C':(t<=8*60&&S.hints===0)?'S':(S.hints<=1)?'A':'B';
  const E=$('end');E.innerHTML=`<p class="big">탈출 성공!</p><p class="endtxt"></p><div class="cert"><h2>연습 시험 합격증</h2><p style="margin:4px 0 0" id="certNames"></p><div class="meta"><div>걸린 시간<b>${fmt(t)}</b></div><div>힌트<b>${S.hints}번</b></div><div>등급<b>${grade}${over?' · 연장전':''}</b></div></div>${S.photo?'<img alt="요정 확인 장치 앞에서 찍힌 두 사람">':''}</div><div class="row" style="justify-content:center"><button class="btn solid" id="again">다시 하기</button><a class="btn gold" href="../index.html" style="display:inline-flex;align-items:center;text-decoration:none">게임 고르기</a></div>`;
  E.querySelector('.endtxt').textContent=C.ending.join('\n\n');$('certNames').textContent=`견습 요정 ${S.left} · ${S.right}`;if(S.photo)E.querySelector('img').src=S.photo;
  E.style.display='flex';[523,659,784,1047].forEach((f,i)=>tone(f,.5,'triangle',.14,i*.14));$('again').addEventListener('click',()=>{try{localStorage.removeItem(SAVE)}catch(e){}location.reload()})}

/* ---------- 상태 적용 ---------- */
function applyState(){flashObj.visible=!S.items.includes('flash');note1.visible=!S.items.includes('note1');note2.visible=!S.items.includes('note2');
  if(S.solved.fuse){leds.forEach(l=>l.material.color.set(0x7ee0a1));fdoor.rotation.y=-1.9;lever.rotation.x=-.6}
  if(S.solved.cab){C.cabCode.forEach((v,i)=>{wv[i]=v;wheels[i].target=v/10*Math.PI*2;wheels[i].g.rotation.x=wheels[i].target});cdoor.rotation.y=-1.7}
  applyLights();renderInv()}

/* ---------- 루프 ---------- */
let lastNow=performance.now(),el=0,saveT=0,running=false;const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));const doorLight=new THREE.PointLight(0xffd9a0,0,6,1.5);doorLight.position.set(0,1.8,D/2-.25);room.add(doorLight);
function frame(){const now=performance.now(),dt=Math.min(.05,(now-lastNow)/1000);lastNow=now;el+=dt;const t=el;
  if(running&&!S.done){S.elapsed+=dt;saveT+=dt;if(saveT>5){saveT=0;save()}}
  if(tgt){if(tgt.pos){const d=tgt.pos.clone().sub(pos),L=d.length(),step=tgt.speed*dt*(1+L);if(L<step||L<.002)pos.copy(tgt.pos);else pos.add(d.multiplyScalar(step/L))}
    if(tgt.yaw!=null){yaw+=wrap(tgt.yaw-yaw)*Math.min(1,dt*6);pitch+=(tgt.pitch-pitch)*Math.min(1,dt*6)}
    if((!tgt.pos||pos.distanceTo(tgt.pos)<.004)&&(tgt.yaw==null||Math.abs(wrap(tgt.yaw-yaw))<.003)){tgt=null;if(arrive){const a=arrive;arrive=null;onArrive(a)}}}
  const bob=tgt&&tgt.pos&&tgt.yaw==null?Math.sin(t*9)*.012:0;camera.position.set(pos.x,pos.y+bob,pos.z);camera.rotation.set(pitch,yaw,0,'YXZ');
  if(!S.lightsOn){const f=Math.sin(t*3)>.97?.2:1;emer1.intensity=.9*f;emer2.intensity=.8*f}
  lanternLight.intensity=1.5*(1+Math.sin(t*11)*.06+Math.sin(t*23)*.04);lflame.scale.y=1.8+Math.sin(t*15)*.2;
  bulbs.forEach(b=>{const k=.35+.65*Math.max(0,Math.sin(t*2+b.ph));b.m.material.color.copy(b.c).multiplyScalar(k)});
  wheels.forEach(w=>{w.g.rotation.x+=(w.target-w.g.rotation.x)*Math.min(1,dt*14)});
  drawer.position.z+=((S.drawerOpen?.72:.43)-drawer.position.z)*Math.min(1,dt*5);
  if(S.solved.fuse){fdoor.rotation.y+=(-1.9-fdoor.rotation.y)*Math.min(1,dt*3);lever.rotation.x+=(-.6-lever.rotation.x)*Math.min(1,dt*6)}
  if(S.solved.cab){cdoor.rotation.y+=(-1.7-cdoor.rotation.y)*Math.min(1,dt*2.5);cabLight.intensity=.9}
  if(doorOpenT){doorOpenT+=dt;doorLeaf.rotation.y+=(1.6-doorLeaf.rotation.y)*Math.min(1,dt*1.5);doorLight.intensity=Math.min(6,doorOpenT*3);exitGlow.visible=true;exitGlow.material.color.lerp(warmC,Math.min(1,dt*1.2))}
  const remain=LIMIT-S.elapsed,gm=Math.min(59,45+Math.floor(S.elapsed/60));$('clock').textContent=remain>0?`밤 11:${String(gm).padStart(2,'0')}`:'자정';
  const rm=$('remain');if(remain>0){rm.textContent='남은 시간 '+fmt(remain);rm.className=''}else{rm.textContent='연장전 +'+fmt(-remain);rm.className='over'}
  renderer.render(scene,camera);requestAnimationFrame(frame)}

/* ---------- 시작 ---------- */
async function boot(){try{await Promise.race([Promise.all([document.fonts.load(`40px Jua`),document.fonts.load(`40px JuaLocal`),document.fonts.load(`700 26px Gaegu`)]),new Promise(r=>setTimeout(r,2500))])}catch(e){}}
boot().then(()=>{
  $('introTxt').textContent=C.intro;const sv=loadSave();if(sv&&!sv.done)$('contBtn').style.display='';
  const seat=(a)=>{$('seatA').setAttribute('aria-pressed',a);$('seatB').setAttribute('aria-pressed',!a)};
  $('seatA').addEventListener('click',()=>seat(true));$('seatB').addEventListener('click',()=>seat(false));
  const begin=(st)=>{audio();S=st;applyState();$('start').style.display='none';running=true;toast(S.elapsed>1?'이어서 시작해요.':C.firstToast,4500)};
  $('goBtn').addEventListener('click',()=>{const a=$('seatA').getAttribute('aria-pressed')==='true';const s=fresh();s.left=a?'도토리':'솔방울';s.right=a?'솔방울':'도토리';begin(s);save()});
  $('contBtn').addEventListener('click',()=>begin(Object.assign(fresh(),sv)));
  renderer.compile(scene,camera);applyLights();renderInv();$('load').style.display='none';$('start').style.display='flex';requestAnimationFrame(frame)});
window.__esc={get S(){return S},goFocus,leaveFocus,tap,pressBtn,turnWheel,checkDoor,useItem,pickupFlash:()=>pickup('flash',flashObj,''),openDrawer:()=>{S.drawerOpen=true},pickNote1:()=>pickup('note1',note1,''),pickNote2:()=>pickup('note2',note2,''),onArrive};
