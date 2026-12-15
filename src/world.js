/* The cardboard world. One box, one belt, seven places. Uses $, bars, target, showAt... from ui.js */
/* stop: x on the belt, camera offset, look offset, side of the screen the box sits on (1 = right) */
const S=[[0,[-1.6,2.1,7.6],[0,.1,0],1]];
for(let i=0;i<7;i++)S.push([22+i*9,[i%2?3:-3,3+(i%3)*.5,11.5],[0,1.5,0],-1]);
S.push([100,[-7,4.4,19.5],[1,3.7,-4],1],[124,[4,3.6,14],[0,2.6,-3],-1],[146,[-2,3.4,10.5],[0,.8,-1],1],[170,[-10,3.1,2.6],[4,.9,-.6],-1],[192,[1,2.6,10.5],[0,1.4,-2],1],[218,[5,3.8,19],[0,4,-6],-1],[262,[14,16.5,45],[5,.4,-11],1],[262,[2.6,4.6,6.2],[0,.4,0],-1],[262,[-2.6,3.4,10.5],[0,1.5,-2],1]);

const MZ={0:1.3,13:1.15,14:1.32}; /* phones step back a little here */
function build(){
const T=THREE,cv=$('#world');
const R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const K={bg:0xd9b27c,floor:0xcfa46b,light:0xe2bd88,mid:0xc4935a,dark:0x93683a,ink:0x1c1914,white:0xf8f7f3,lime:0xc9ec1c,navy:0x1d2b3a,glass:0x5b86ad,grey:0xb9b4a8};
const sc=new T.Scene();sc.background=new T.Color(K.bg);sc.fog=new T.Fog(K.bg,30,82);
const cam=new T.PerspectiveCamera(36,1,.1,170);
sc.add(new T.HemisphereLight(0xffffff,0xcdb08a,2.1));
const sun=new T.DirectionalLight(0xffffff,2.3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-24,right:24,top:22,bottom:-16,near:1,far:70});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sc.add(sun,sun.target);

/* ---- kit: every object is cut card, flat colour with inked edges. y is the bottom ---- */
const M={},mat=c=>M[c]??=new T.MeshLambertMaterial({color:c});
const line=new T.LineBasicMaterial({color:K.ink}),G={},E={};
const geo=(k,f)=>G[k]??=f();
const add=(g,p,x=0,y=0,z=0)=>{g.position.set(x,y,z);p.add(g);return g};
const mesh=(g,c,p,x,y,z)=>{const m=new T.Mesh(g,c.isMaterial?c:mat(c));m.castShadow=m.receiveShadow=true;return add(m,p,x,y,z)};
const box=(p,w,h,d,c,x=0,y=0,z=0,e=1)=>{const k='b'+[w,h,d],g=geo(k,()=>new T.BoxGeometry(w,h,d)),m=mesh(g,c,p,x,y+h/2,z);if(e)m.add(new T.LineSegments(E[k]??=new T.EdgesGeometry(g),line));return m};
const cyl=(p,r1,r2,h,c,x=0,y=0,z=0,s=20)=>{const k='c'+[r1,r2,h,s],g=geo(k,()=>new T.CylinderGeometry(r1,r2,h,s)),m=mesh(g,c,p,x,y+h/2,z);m.add(new T.LineSegments(E[k]??=new T.EdgesGeometry(g,40),line));return m};
const strip=(p,w,d,c,x,z,y=.012)=>{const m=new T.Mesh(geo('p'+[w,d],()=>new T.PlaneGeometry(w,d).rotateX(-Math.PI/2)),mat(c));m.receiveShadow=true;return add(m,p,x,y,z)};
const seg=(p,pts)=>{const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pts,3)),l=new T.LineSegments(g,line);p.add(l);return l};
const tex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;draw(c.getContext('2d'),w,h);return t};
const img=n=>{const t=new T.TextureLoader().load(A[n],()=>wake());t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
const face=(p,t,w,h,x,y,z)=>add(new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:t,transparent:true,polygonOffset:true,polygonOffsetFactor:-2})),p,x,y,z);
const F=(px,w=800)=>`${w} ${px}px "Martian Mono",Consolas,monospace`;
const INK='#1c1914',PAP='#f8f7f3',LIM='#c9ec1c',PI=Math.PI;
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const D=new T.Object3D(),inst=(g,c,n,f)=>{const m=new T.InstancedMesh(g,mat(c),n);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;for(let i=0;i<n;i++){D.position.set(0,0,0);D.rotation.set(0,0,0);D.scale.set(1,1,1);f(D,i);D.updateMatrix();m.setMatrixAt(i,D.matrix)}return m};
const zones=[],zone=x=>{const g=new T.Group();g.position.x=x;sc.add(g);zones.push(g);return g};

const floor=new T.Mesh(new T.PlaneGeometry(420,200).rotateX(-PI/2),mat(K.floor));floor.receiveShadow=true;floor.position.x=130;sc.add(floor);

/* ---- belt ---- */
const X0=-26,X1=265.5,L=X1-X0,BY=.95;
for(const z of[-1.12,1.12])box(sc,L,.26,.12,K.mid,(X0+X1)/2,BY-.2,z);
sc.add(inst(new T.CylinderGeometry(.13,.13,2.12,10).rotateX(PI/2),K.grey,Math.floor(L/.5),(d,i)=>d.position.set(X0+.25+i*.5,BY-.12,0)));
sc.add(inst(new T.BoxGeometry(.14,BY-.2,.14),K.dark,Math.floor(L/4)*2,(d,i)=>d.position.set(X0+1+(i>>1)*4,(BY-.2)/2,i%2?1.12:-1.12)));

/* ---- the parcel ---- */
const P=new T.Group();sc.add(P);const W=2.5,H=1.75,DD=1.7,body=new T.Group();P.add(body);
box(body,W,.05,DD,K.light);
for(const s of[1,-1]){box(body,W,H,.04,K.light,0,0,s*(DD/2-.02));box(body,.04,H,DD-.08,K.light,s*(W/2-.02),0,0)}
const flaps=[];for(const s of[1,-1]){const h=add(new T.Group(),body,0,H,s*DD/2);box(h,W,.035,DD/2,K.light,0,0,-s*DD/4);box(h,W+.01,.012,.13,K.white,0,.036,-s*(DD/2-.065),0);flaps.push([h,s])}
const barsOn=(c,t,x,y,w,h)=>{const b=bars(t),k=w/b.w;c.fillStyle=INK;for(const[q,n]of b.r)c.fillRect(x+q*k,y,n*k,h)};
const label=tex(900,1000,(c,w,h)=>{c.fillStyle=PAP;c.fillRect(0,0,w,h);c.fillStyle=INK;c.fillRect(0,0,w,150);c.fillStyle=PAP;c.font=F(84);c.fillText('57070',34,108);c.fillStyle=LIM;c.fillRect(w-190,0,190,150);c.fillStyle=INK;c.font=F(80);c.fillText('i2L',w-172,106);
 c.font=F(40,600);c.fillText('To',34,216);c.font=F(66);c.fillText('Imrân Laissoub',34,296,w-68);c.font=F(44,500);c.fillText('2 rue Valentin Bousch',34,362,w-68);c.fillText('57070 Metz',34,420);
 c.fillRect(0,462,w,6);c.font=F(40,600);c.fillText('From',34,528);c.font=F(56);c.fillText('57270 Uckange',34,598,w-68);c.fillRect(0,636,w,6);
 barsOn(c,'57270-57070',60,676,w-120,220);c.font=F(44,600);c.fillText('57270-57070',60,964)});
face(body,label,1.16,1.29,-.56,.86,DD/2+.006).rotation.z=.035;
/* yes, the arrow is upside down */
const up=tex(512,512,c=>{c.fillStyle=INK;for(const x of[70,290]){c.beginPath();c.moveTo(x+76,360);c.lineTo(x,250);c.lineTo(x+46,250);c.lineTo(x+46,60);c.lineTo(x+106,60);c.lineTo(x+106,250);c.lineTo(x+152,250);c.closePath();c.fill()}c.fillRect(40,390,430,14);c.font=F(54);c.fillText('THIS WAY UP',40,470,430)});
for(const s of[1,-1])face(body,up,.95,.95,s*(W/2+.006),.86,0).rotation.y=s*PI/2;
const CR=['uckange','nancy','amneville','thionville','amneville','apm','uckange'].map(n=>{const t=img('c_'+n);t.apm=n=='apm';return t});
const round=t=>{const g=new T.Group(),r=new T.Mesh(geo('rs',()=>new T.RingGeometry(.47,.5,40)),mat(K.ink));r.position.z=.004;g.add(new T.Mesh(geo('cs',()=>new T.CircleGeometry(.5,40)),mat(K.white)),r);face(g,t,t.apm?.94:.68,t.apm?.94:.68,0,0,.008);return g};
const stk=[[.28,1.4,.1],[.82,1.34,-.2],[.55,.93,.14],[1,.86,-.1],[.22,.62,-.22],[.68,.42,.12],[1.02,.36,.3]].map(([x,y,r],i)=>{const g=round(CR[i]);g.position.set(x,y,DD/2+.008+i*.003);g.rotation.z=r;body.add(g);return{g,x:22+i*9,s:0,k:.46}});
const stamp=(t,bg,fg,x,w,y,r,z)=>{const f=face(body,tex(1024,220,(c,q,h)=>{c.fillStyle=bg;c.fillRect(0,0,q,h);c.fillStyle=fg;c.font=F(104);c.textAlign='center';c.textBaseline='middle';c.fillText(t,q/2,h/2+6,q-60)}),w,w*.215,0,y,DD/2+z);f.rotation.z=r;stk.push({g:f,x,s:0,k:1})};
stamp('RETURN TO SENDER',INK,PAP,77.5,1.75,.6,.13,.034);
stamp('FRAGILE',PAP,INK,124,.95,1.5,-.07,.04);
stamp('LUX 07.2026',PAP,INK,218,.8,.17,-.05,.04);
stamp('DELIVERED',LIM,INK,261,1.5,1.06,-.1,.046);
/* what is inside */
const ballG=r=>{const g=new T.Group(),b=new T.Mesh(geo('ball'+r,()=>new T.IcosahedronGeometry(r,3)),mat(K.white));b.castShadow=true;g.add(b);const ico=new T.IcosahedronGeometry(r,0).getAttribute('position'),seen={};
 for(let i=0;i<ico.count;i++){const v=new T.Vector3().fromBufferAttribute(ico,i),k=v.toArray().map(n=>Math.round(n*100)).join();if(seen[k])continue;seen[k]=1;const d=new T.Mesh(geo('pent'+r,()=>new T.CircleGeometry(r*.34,5)),mat(K.ink));d.position.copy(v).multiplyScalar(.985);d.lookAt(v.clone().multiplyScalar(3));g.add(d)}return g};
const hat=s=>{const g=new T.Group();mesh(geo('hd',()=>new T.SphereGeometry(1,24,12,0,PI*2,0,PI/2)),K.white,g,0,0,0);cyl(g,1.25,1.25,.1,K.white,.12,-.05,0,28);box(g,1.7,.16,.3,K.white,0,.9,0);g.scale.setScalar(s);return g};
const books=new T.Group();box(books,.62,.14,.46,K.lime);box(books,.56,.12,.42,K.white,.02,.14,.01);box(books,.6,.14,.44,K.ink,-.01,.26,0);
const items=[[ballG(.36),-.72,.15,1.55],[hat(.36),.05,-.1,2.15],[books,.75,.1,1.5]];
items.forEach(([g,x,z])=>{add(g,body,x,.4,z);g.visible=false});

/* ---- football ---- */
const ft=zone(49);
{strip(ft,74,30,0xbf9058,0,0,.006);
for(const z of[-13,13])strip(ft,72,.16,K.white,0,z);for(const x of[-36,0,36])strip(ft,.16,26,K.white,x,0,.014);
add(new T.Mesh(new T.RingGeometry(4.9,5.06,64).rotateX(-PI/2),mat(K.white)),ft,0,.016,0);
for(const s of[-1,1]){strip(ft,.16,16,K.white,s*27,0);strip(ft,9,.16,K.white,s*31.5,-8);strip(ft,9,.16,K.white,s*31.5,8)}
const goal=(x,z,ry)=>{const g=add(new T.Group(),ft,x,0,z);g.rotation.y=ry;for(const q of[-3,3])box(g,.18,3,.18,K.white,q,0,0);box(g,6.18,.18,.18,K.white,0,2.9,0);const p=[];for(let i=0;i<=12;i++){const a=-3+i*.5;p.push(a,2.95,0,a,2.4,-1,a,2.4,-1,a,0,-1.8)}for(let j=0;j<=5;j++){const y=2.4-j*.48,d=-1-j*.16;p.push(-3,y,d,3,y,d)}for(const q of[-3,3])p.push(q,0,0,q,0,-1.8);seg(g,p)};
goal(-20,-9,.25);goal(16,-10,-.2);
CR.forEach((t,i)=>{const g=add(new T.Group(),ft,-27+i*9,0,0);box(g,.34,4.2,.34,K.light,0,0,-1.75);box(g,2.2,.5,.42,K.light,0,3.5,-1.75);const s=round(t);s.scale.setScalar(2.5);add(s,g,0,5,-1.4);const b=cyl(g,1.25,1.25,.16,K.ink,0,0,0,40);b.rotation.x=PI/2;b.position.set(0,5,-1.52)});
const board=(n,x,z,w,h,ry)=>{const g=add(new T.Group(),ft,x,0,z);g.rotation.y=ry;box(g,w+.3,h+.3,.12,K.white,0,1.1,0);face(g,img(n),w,h,0,1.25+h/2,.07);for(const q of[-1,1])box(g,.16,1.2,.16,K.dark,q*w*.35,0,-.1)};
board('uckange',-23.4,-5.6,3,4.07,.22);board('nancy',-14,-5.8,3,4.09,-.16);board('apm1',15.6,-5.4,2.7,4.34,.2);board('apm2',20.6,-6,3,4.08,-.18);
/* the two cups from the photos */
const silver=new T.MeshPhongMaterial({color:0xd9d7cf,shininess:90,specular:0xffffff,side:2});
const cup=(p,s,x,y,z)=>mesh(new T.LatheGeometry([[.45,0],[.45,.1],[.14,.3],[.11,.8],[.2,.95],[.62,1.3],[.74,1.9],[.78,2.15],[.7,2.15],[.6,1.4],[0,1.1]].map(a=>new T.Vector2(a[0]*s,a[1]*s)),28),silver,p,x,y,z);
box(ft,2,1.1,2,K.light,-30.6,0,-4.6);box(ft,1,.5,1,K.ink,-30.6,1.1,-4.6);cup(ft,1.15,-30.6,1.6,-4.6);
box(ft,2,1,2,K.light,-18.6,0,-5);{const t=add(new T.Group(),ft,-18.6,1,-5);box(t,1.9,.18,1,K.ink);box(t,1.9,.16,1,K.ink,0,1.55,0);for(const q of[-.75,.75]){cyl(t,.08,.16,1.4,silver,q,.18,0);cup(t,.16,q,1.7,0)}add(ballG(.36),t,0,.62,0);cup(t,.62,0,1.7,0)}
for(const[x,z]of[[-25,4.2],[-9,5],[3,-5],[7,4.6],[25.5,4],[-2,6.5]]){const b=ballG(.42);b.rotation.set(x,z,0);add(b,ft,x,.42,z)}
for(const x of[-4,-1,2,9]){cyl(ft,.04,.34,.8,K.white,x,0,-3.6,16);box(ft,.8,.06,.8,K.ink,x,0,-3.6,0)}}

/* ---- building site ---- */
const vz=zone(100),jib=new T.Group(),load=new T.Group();
{for(let f=0;f<4;f++){box(vz,13,.35,7,K.light,5,f*3,-11);if(f<3)for(const x of[-1,3,7,11])for(const z of[-14,-8])box(vz,.4,2.65,.4,K.mid,x,f*3+.35,z)}
for(let i=0;i<9;i++)box(vz,.06,1.3,.06,K.ink,i*1.4-.4,9.35,-8.2,0);
for(let r=0;r<4;r++)for(let i=0;i<6-r;i++)box(vz,.9,.42,.45,K.mid,8+i*.93+r*.45,.35+r*.43,-7.8);
const tw=add(new T.Group(),vz,-6.5,0,-9),p=[],h=15;for(const[x,z]of[[-.6,-.6],[.6,-.6],[.6,.6],[-.6,.6]])box(tw,.16,h,.16,K.ink,x,0,z,0);
for(let y=0;y<h;y+=1.5)for(const s of[-.6,.6])p.push(-.6,y,s,.6,y+1.5,s,.6,y,s,-.6,y+1.5,s,s,y,-.6,s,y+1.5,.6,-.6,y,s,.6,y,s);seg(tw,p);
add(jib,tw,0,h,0);box(jib,1.3,1.4,1.3,K.white);box(jib,17,.2,.2,K.ink,6,1.5,.4,0);box(jib,17,.2,.2,K.ink,6,1.5,-.4,0);box(jib,17,.16,.16,K.ink,6,2.4,0,0);const q=[];for(let x=-2.5;x<14;x++)q.push(x,1.6,.4,x+.5,2.5,0,x+.5,2.5,0,x+1,1.6,.4,x,1.6,-.4,x+.5,2.5,0);seg(jib,q);box(jib,1.6,1.2,1.1,K.dark,-2.2,.6,0);
add(load,jib,9.5);seg(load,[0,1.5,0,0,-5,0,0,-5,0,-.7,-5.8,0,0,-5,0,.7,-5.8,0]);box(load,1.6,1.1,1.1,K.light,0,-6.9,0);box(load,1.62,.04,.16,K.white,0,-5.8,0,0);
box(vz,1.7,.9,1.7,K.light,-2.6,0,-3.4);const hh=hat(.82);add(hh,vz,-2.6,.96,-3.4);hh.rotation.y=-.5;
for(const x of[2.6,4.2,5.8])cyl(vz,.06,.3,.85,K.white,x,0,-2.6);
for(let i=0;i<5;i++)box(vz,.35,.12,5,K.dark,6+i*.4,0,-3.9)}

/* ---- classroom with a lighthouse ---- */
const sz=zone(124),beam=new T.Group();
{strip(sz,26,16,0xd7ae76,0,-5,.008);
const desk=(x,z)=>{const g=add(new T.Group(),sz,x,0,z);box(g,1.7,.1,.9,K.light,0,1.15,0);for(const a of[-.75,.75])for(const b of[-.35,.35])box(g,.07,1.15,.07,K.ink,a,0,b,0);box(g,.8,.08,.75,K.mid,0,.7,1);box(g,.8,.75,.07,K.mid,0,.85,1.36);for(const a of[-.33,.33])box(g,.06,.7,.06,K.ink,a,0,1,0);if(rnd()>.4)box(g,.5,.08,.36,rnd()>.5?K.white:K.dark,.2,1.25,0)};
for(const x of[-8,-5.2,3.6,6.4,9.2])for(const z of[-3.4,-6.4])desk(x,z);
box(sz,9,3.4,.16,K.ink,7,2,-11);face(sz,tex(1024,380,c=>{c.fillStyle=INK;c.fillRect(0,0,1024,380);c.strokeStyle=c.fillStyle=PAP;c.font=F(92,600);c.fillText('pHARe = phare',50,150,900);c.lineWidth=5;c.beginPath();c.moveTo(50,190);c.lineTo(800,196);c.stroke();c.font=F(58,500);c.fillText('(a lighthouse)',50,300)}),8.6,3.1,7,3.7,-10.9);
const lh=add(new T.Group(),sz,-1.2,0,-7.6);cyl(lh,2.2,2.5,.6,K.dark,0,0,0,10);let r=1.75;for(let i=0;i<5;i++){const r2=r-.16;cyl(lh,r2,r,1.5,i%2?K.ink:K.white,0,.6+i*1.5,0,28);r=r2}
cyl(lh,1.35,1.35,.2,K.ink,0,8.1,0,28);cyl(lh,.62,.62,1.1,K.lime,0,8.3,0,16);for(let i=0;i<6;i++)box(lh,.07,1.1,.07,K.ink,Math.cos(i*PI/3)*.8,8.3,Math.sin(i*PI/3)*.8,0);cyl(lh,.05,1.1,.9,K.ink,0,9.4,0,20);
add(beam,lh,0,8.85,0);for(const s of[1,-1]){const m=new T.Mesh(new T.ConeGeometry(1.5,11,24,1,true).rotateZ(s*PI/2),new T.MeshBasicMaterial({color:K.lime,transparent:true,opacity:.42,side:2,depthWrite:false,fog:false}));m.position.x=s*5.6;beam.add(m)}}

/* ---- donations ---- */
const dz=zone(146);
{const van=add(new T.Group(),dz,5.2,0,-7.6);van.rotation.y=-.12;box(van,6,3.1,2.7,K.white,0,.6,0);box(van,1.9,2,2.7,K.white,3.95,.6,0);box(van,1.1,.9,2.74,K.navy,4,1.6,0);for(const x of[-1.9,3.6])for(const z of[-1.25,1.25]){const w=cyl(van,.62,.62,.35,K.ink,x,0,z,20);w.rotation.x=PI/2;w.position.y=.62}
const crate=(x,y,z,f,ry=0)=>{const g=add(new T.Group(),dz,x,y,z);g.rotation.y=ry;for(const s of[-1,1]){box(g,1.9,.95,.07,K.light,0,0,s*.6);box(g,.07,.95,1.2,K.light,s*.95,0,0)}box(g,1.85,.06,1.2,K.dark,0,0,0,0);f(g)};
const tins=g=>{for(let i=0;i<4;i++)for(let j=0;j<2;j++)cyl(g,.19,.19,.55,(i+j)%3?K.white:K.ink,-.66+i*.44,.6,-.27+j*.54,14)};
const clothes=g=>[K.white,K.mid,K.ink,K.light,K.white].forEach((c,i)=>box(g,1.5-rnd()*.2,.16,.95,c,rnd()*.1,.5+i*.16,0));
const bread=g=>{for(let i=0;i<5;i++)mesh(geo('br',()=>new T.CapsuleGeometry(.14,.9,4,10)),K.mid,g,-.7+i*.33,1.1,0).rotation.set(.25,0,(i-2)*.12)};
box(dz,8.2,.12,1.7,K.light,0,1.5,-3.6);for(const x of[-3.8,0,3.8])for(const z of[-4.3,-2.9])box(dz,.12,1.5,.12,K.ink,x,0,z,0);
crate(-2.8,1.62,-3.6,tins);crate(0,1.62,-3.6,clothes,.1);crate(2.7,1.62,-3.6,bread,-.08);crate(5.6,0,-3.4,tins,-.2);crate(-5.6,0,-3.2,bread,.2);crate(-5.7,0,-5.6,tins,.1)}

/* ---- warehouse aisle ---- */
const az=zone(170);
{const rack=(x0,n,z,lv)=>{for(let i=0;i<=n;i++)for(const d of[-.7,.7])box(az,.14,lv*2+.6,.14,K.ink,x0+i*3,0,z+d,0);for(let l=0;l<lv;l++)box(az,n*3,.14,1.5,K.mid,x0+n*1.5,.35+l*2,z);
const B=[];for(let i=0;i<n;i++)for(let l=0;l<lv;l++){let u=.2;while(u<2.5){const w=.5+rnd()*.55;if(u+w>2.85)break;if(rnd()>.1)B.push([x0+i*3+u+w/2,.49+l*2,z+(rnd()-.5)*.2,w,.5+rnd(),1.1]);u+=w+.07}}
const m=inst(geo('u',()=>new T.BoxGeometry(1,1,1).translate(0,.5,0)),0xffffff,B.length,(d,i)=>{const b=B[i];d.position.set(b[0],b[1],b[2]);d.scale.set(b[3],b[4],b[5])}),C=[K.light,0xd3a56a,K.mid,K.dark,K.white];B.forEach((_,i)=>m.setColorAt(i,new T.Color(C[Math.floor(rnd()**1.5*5)])));az.add(m);
const p=[];for(const[x,y,z,w,h,d]of B){const a=x-w/2,b=x+w/2,t=y+h;for(const q of[z+d/2,z-d/2])p.push(a,y,q,b,y,q,a,t,q,b,t,q,a,y,q,a,t,q,b,y,q,b,t,q)}seg(az,p)};
rack(-12,10,-4.4,4);rack(-11,5,6.4,4);rack(-12,10,-9.5,4);
for(const z of[-2.6,2.4])strip(az,34,.14,K.white,2,z);
const cart=add(new T.Group(),az,1.5,0,3.3);box(cart,2,.12,1.1,K.grey,0,.35,0);box(cart,.08,1.3,1.1,K.ink,-1,.4,0,0);box(cart,.8,.6,.7,K.light,.3,.47,0);for(const x of[-.8,.8])for(const z of[-.4,.4])cyl(cart,.13,.13,.35,K.ink,x,0,z,10);
for(let i=0;i<4;i++)face(az,tex(256,256,c=>{c.fillStyle=PAP;c.fillRect(0,0,256,256);c.fillStyle=INK;c.font=F(150);c.textAlign='center';c.fillText('A'+(i+1),128,180)}),1.1,1.1,-9+i*7.5,8.2,-3.4).rotation.y=-.5}

/* ---- DIY shelf, one slot missing ---- */
const cz=zone(192);
{box(cz,15,6.6,.14,K.light,0,0,-4.9);for(const x of[-7.5,-2.5,2.5,7.5])box(cz,.16,6.8,1.5,K.dark,x,0,-4.1);
for(let l=0;l<4;l++){const y=.4+l*1.6;box(cz,15,.12,1.5,K.white,0,y,-4.1);for(let i=0;i<19;i++){const x=-7.05+i*.785;if([-7.5,-2.5,2.5,7.5].some(q=>Math.abs(q-x)<.3)||(l==2&&i==13))continue;
 if((l+Math.floor((x+7.5)/5))%2){cyl(cz,.28,.28,.72,[K.white,K.grey,K.ink,K.mid][(l*3+Math.floor(i/3))%4],x,y+.12,-3.85,16);cyl(cz,.3,.3,.07,K.grey,x,y+.84,-3.85,16)}else box(cz,.62,.45+((i*7+l)%4)*.18,.8,[K.mid,K.light,K.dark][(i+l)%3],x,y+.12,-3.9)}}
const ld=add(new T.Group(),cz,-5,0,-2.6);ld.rotation.x=-.13;for(const x of[-.5,.5])box(ld,.12,5.8,.14,K.white,x,0,0);for(let i=0;i<9;i++)box(ld,1,.08,.12,K.grey,0,.5+i*.6,0);
box(cz,1.4,.1,1.4,K.dark,6,0,2.8);for(let i=0;i<3;i++)cyl(cz,.3,.3,.75,i%2?K.ink:K.white,5.7+(i%2)*.65,.1,2.5+i*.32,16)}

/* ---- European Parliament, Luxembourg: glass front with coloured panes. The mop follows the scroll ---- */
const ez=zone(218),mop=new T.Group(),trail=new T.Group();
{const pane=[K.glass,0x7fa5c4,0x3f6388,0x9dbccf],tint=[0xb8472f,0xd98032,0xe3b93a,0x5f8f4e,0x2f5f9c];
const block=(x,z,w,h,dp)=>{const g=add(new T.Group(),ez,x,0,z);box(g,w,h,dp,K.white);const nx=Math.round(w/1.25),ny=Math.round(h/1.5),cw=(w-.3)/nx,ch=(h-.5)/ny,f=dp/2+.04,N=nx*ny;
 const m=inst(geo('pn',()=>new T.BoxGeometry(1,1,.08)),0xffffff,N,(d,i)=>{d.position.set(-w/2+.15+cw*(i%nx+.5),.25+ch*(Math.floor(i/nx)+.5),f);d.scale.set(cw-.12,ch-.2,1)});
 for(let i=0;i<N;i++)m.setColorAt(i,new T.Color(rnd()<.24?tint[Math.floor(rnd()*5)]:pane[Math.floor(rnd()*4)]));g.add(m);box(g,w+.5,.3,dp+.5,K.grey,0,h,0);return g};
block(-12,-17,9,9,7);const main=block(1.5,-15,17,13.5,8);block(14,-19,9,18,7);
/* entrance */
box(main,6,3.3,.5,K.navy,-1,0,4.2);for(let i=0;i<4;i++)box(main,1.2,2.7,.1,K.glass,-3.1+i*1.4,.1,4.48,0);box(main,7.4,.28,2.6,K.white,-1,3.3,5.2);for(const x of[-4.3,2.3])box(main,.14,3.3,.14,K.ink,x,0,6.3,0);
/* forecourt and the wiped strip */
strip(ez,32,8.6,0xddd2bf,0,-6.2,.02);const p=[];for(let x=-16;x<=16;x+=2)p.push(x,.03,-10.5,x,.03,-1.9);for(let z=-10.5;z<-1.8;z+=2.15)p.push(-16,.03,z,16,.03,z);seg(ez,p).material=new T.LineBasicMaterial({color:K.grey});
add(trail,ez,-9,.035,-3.6);const tr=strip(trail,12.2,1.5,K.white,6.1,0,0);tr.receiveShadow=false;
add(mop,ez,-9,.1,-3.6);box(mop,1.1,.16,.5,K.white,0,0,0);cyl(mop,.045,.045,3.6,K.ink,0,.15,0,8);cyl(mop,.07,.07,.5,K.white,0,3.4,0,8);
/* cleaning trolley */
const c=add(new T.Group(),ez,-4.6,0,-4.6);c.rotation.y=.2;box(c,2.4,.14,1.2,K.grey,0,.35,0);for(const x of[-1,1])for(const z of[-.45,.45]){cyl(c,.15,.15,.3,K.ink,x,0,z,10)}
cyl(c,.5,.4,.8,K.white,-.6,.5,0,20);cyl(c,.4,.4,.03,K.glass,-.6,1.27,0,20);box(c,.9,1.5,1,K.dark,.65,.5,0);box(c,1,.1,1.1,K.ink,.65,2,0);for(let i=0;i<3;i++){cyl(c,.11,.13,.42,i==1?K.ink:K.white,.35+i*.3,2.1,0,10);cyl(c,.04,.06,.14,K.grey,.35+i*.3,2.52,0,8)}
/* wet floor sign, in the two languages that matter that day */
const w=add(new T.Group(),ez,2.1,0,-5.2);w.rotation.y=.15;for(const s of[1,-1]){const q=add(new T.Group(),w,0,1.55,0);q.rotation.x=-s*.24;box(q,1,1.6,.05,K.white,0,-1.6,0);if(s>0)face(q,tex(300,480,c=>{c.fillStyle=PAP;c.fillRect(0,0,300,480);c.fillStyle=INK;c.beginPath();c.moveTo(150,40);c.lineTo(262,232);c.lineTo(38,232);c.closePath();c.fill();c.fillStyle=PAP;c.fillRect(140,104,20,72);c.fillRect(140,190,20,20);c.fillStyle=INK;c.textAlign='center';c.font=F(52);c.fillText('WET',150,310);c.fillText('FLOOR',150,366);c.font=F(34,600);c.fillText('sol mouillé',150,430,270)}),.96,1.54,0,-.8,.032)}
/* flag */
const st=tex(540,360,c=>{c.fillStyle='#1f3f94';c.fillRect(0,0,540,360);c.fillStyle='#f2c81e';for(let i=0;i<12;i++){const a=i*PI/6,x=270+120*Math.sin(a),y=180-120*Math.cos(a);c.beginPath();for(let k=0;k<10;k++){const r=k%2?7.6:20,b=k*PI/5;c.lineTo(x+r*Math.sin(b),y-r*Math.cos(b))}c.closePath();c.fill()}});
for(const x of[-10.4,-7.4]){cyl(ez,.07,.1,10.5,K.white,x,0,-8.4,10);const f=face(ez,st,2.7,1.8,x+1.42,9.4,-8.4);f.material.side=2;f.castShadow=true}}

/* ---- i2L, drawn from the photos: two white wings in a V, a low glass entrance with a terrace between them ---- */
const iz=zone(262);
{const BH=10.8,LW=19,DP=12.4,A=.66,Z0=-9,C2=0x2c4560,GL=0x44678a,ROOF=0x4a4a48,LEAF=[0x5f7a35,0x7c9445,0x4c6630],thin=new T.LineBasicMaterial({color:K.grey});
const sign=tex(700,440,c=>{c.fillStyle=INK;c.fillRect(0,0,700,440);c.strokeStyle=c.fillStyle='#fff';c.lineWidth=50;c.lineJoin=c.lineCap='round';c.beginPath();c.moveTo(120,150);c.lineTo(120,275);c.stroke();c.beginPath();c.arc(120,82,28,0,7);c.fill();c.beginPath();c.moveTo(215,90);c.lineTo(350,90);c.quadraticCurveTo(385,90,385,125);c.quadraticCurveTo(385,180,340,180);c.lineTo(260,180);c.quadraticCurveTo(215,180,215,225);c.lineTo(215,275);c.lineTo(385,275);c.stroke();c.beginPath();c.moveTo(475,80);c.lineTo(475,235);c.quadraticCurveTo(475,275,515,275);c.lineTo(600,275);c.stroke();c.font='700 52px "Instrument Sans",Arial';c.fillText('ÉCOLE D’INGÉNIEURS',84,380,530)});
const leaf=(p,x,y,z,s)=>{const m=mesh(geo('bu',()=>new T.IcosahedronGeometry(.8,0)),LEAF[Math.floor(rnd()*3)],p,x,y,z);m.scale.setScalar(s);m.rotation.set(rnd()*3,rnd()*3,0)};
const wing=s=>{const th=s*A,cx=-s*LW/2,cz=DP/2,g=add(new T.Group(),iz,s*8.5-(cx*Math.cos(th)+cz*Math.sin(th)),0,Z0-(-cx*Math.sin(th)+cz*Math.cos(th)));g.rotation.y=th;
 box(g,LW,BH,DP,K.white);box(g,LW-.7,.06,DP-.7,ROOF,0,BH,0,0);
 for(const q of[1,-1]){box(g,LW,.34,.3,K.white,0,BH,q*(DP/2-.15),0);box(g,.3,.34,DP,K.white,q*(LW/2-.15),BH,0,0)}
 /* plant on the roof */
 box(g,5.4,1.5,3.4,K.white,-s*1,BH+.06,-1.4);for(let i=0;i<5;i++)box(g,5.46,.05,3.46,K.grey,-s*1,BH+.3+i*.26,-1.4,0);box(g,1.6,.9,1.6,K.grey,s*5,BH+.06,1.4);for(let i=0;i<3;i++)box(g,1.3,.12,2,C2,-s*6.6,BH+.1,-3+i*2.4);
 /* street side: cladding joints, tall narrow windows, lime portal */
 const z=DP/2,p=[];for(const y of[3.7,7.3])p.push(-LW/2,y,z+.012,LW/2,y,z+.012);for(let x=-LW/2+1.58;x<LW/2-.2;x+=1.583)p.push(x,0,z+.012,x,BH,z+.012);seg(g,p).material=thin;
 for(let i=0;i<12;i++){const x=-LW/2+.79+i*1.583,mid=Math.abs(x)<3.4;box(g,.8,mid?2.5:9.9,.08,K.navy,x,mid?7.8:.4,z,0);for(let l=mid?2:0;l<3;l++){box(g,.64,1.25,.05,GL,x,1.5+l*3.5,z+.05,0);box(g,.64,.75,.05,C2,x,.6+l*3.5,z+.05,0)}}
 box(g,6.9,7.2,.4,K.lime,0,0,z+.1);box(g,3.5,5.5,.12,K.navy,-.75,0,z+.28);for(let i=0;i<3;i++){box(g,1,2.35,.06,GL,-1.85+i*1.1,2.95,z+.36,0);box(g,1,2.6,.06,C2,-1.85+i*1.1,.15,z+.36,0)}
 box(g,2.3,1.5,.14,K.ink,2.05,4.6,z+.36);face(g,sign,2.2,1.4,2.05,5.35,z+.45);
 /* terrace side: one big framed window with planted strips */
 const xf=-s*(LW/2+.01);box(g,.1,6.2,DP-1.5,K.navy,xf,3.9,0);const n=9,dw=(DP-1.7)/n;
 for(let i=0;i<n;i++){const q=-(DP-1.7)/2+dw*(i+.5);for(const l of[0,1]){box(g,.06,1.75,dw-.16,GL,xf-s*.06,5.1+l*3.05-.05,q,0);box(g,.06,.85,dw-.16,C2,xf-s*.06,4.1+l*3.05,q,0)}if(i%2)for(let k=0;k<15;k++)leaf(g,xf-s*(.12+rnd()*.16),4.2+k*.41,q+dw/2+(rnd()-.5)*.55,.3+rnd()*.3)}
 box(g,.1,3,3.4,K.navy,xf,.2,DP/2-2,0)};
wing(-1);wing(1);
/* the lime link at the back of the V */
box(iz,3.4,1,1.2,K.lime,0,BH-1.1,-18.2);box(iz,3,5.6,.8,K.navy,0,4,-18.8,0);for(const x of[-.8,.8])box(iz,1.3,5,.1,GL,x,4.3,-18.36,0);
/* low entrance building */
const sh=new T.Shape();[[-8.3,8],[8.3,8],[1.2,18.4],[-1.2,18.4]].forEach(([x,y],i)=>i?sh.lineTo(x,y):sh.moveTo(x,y));
const low=new T.ExtrudeGeometry(sh,{depth:3.9,bevelEnabled:false}).rotateX(-PI/2),lm=mesh(low,K.grey,iz,0,0,0);lm.add(new T.LineSegments(new T.EdgesGeometry(low),line));
box(iz,16.8,.75,.5,K.white,0,3.2,-7.95);box(iz,16.4,3.1,.1,K.navy,0,.05,-7.94,0);
for(let i=0;i<11;i++){box(iz,1.3,1.9,.06,GL,-7.4+i*1.48,1.2,-7.86,0);box(iz,1.3,.85,.06,C2,-7.4+i*1.48,.2,-7.86,0)}
/* terrace rail, a few plants */
const rail=[];for(let i=0;i<=16;i++)rail.push(-8.2+i*1.025,3.95,-7.9,-8.2+i*1.025,5,-7.9);rail.push(-8.2,5,-7.9,8.2,5,-7.9,-8.2,4.5,-7.9,8.2,4.5,-7.9);seg(iz,rail);
const gl=new T.Mesh(new T.PlaneGeometry(16.4,1),new T.MeshBasicMaterial({color:0xcfe0ea,transparent:true,opacity:.35,side:2,depthWrite:false}));add(gl,iz,0,4.5,-7.9);
for(const[x,z]of[[-4.6,-9.4],[4.9,-9.5],[.4,-13]]){box(iz,1,.6,1,K.dark,x,3.9,z);for(let i=0;i<4;i++)leaf(iz,x+(rnd()-.5)*.6,4.9+rnd()*.5,z+(rnd()-.5)*.6,.6)}
/* main door: lime frame */
for(const x of[-4.75,-.85])box(iz,.6,4.9,1,K.lime,x,0,-7.5);box(iz,4.5,1.15,1,K.lime,-2.8,4.3,-7.5);box(iz,3.3,1.05,.5,K.ink,-2.8,3.25,-7.4);box(iz,3.3,3.2,.1,K.navy,-2.8,0,-7.75,0);for(const x of[-3.6,-2])box(iz,1.4,2.9,.06,GL,x,.1,-7.66,0);
/* ground: lawn, paving, road, crossing, green cycle mark */
strip(iz,56,34,0xa9b46a,0,-13,.02);strip(iz,19,3.4,K.grey,0,-6.1,.03);strip(iz,4.6,4.4,K.grey,-2.8,-2.6,.032);
for(const s of[-1,1]){const w=add(new T.Group(),iz,s*17.5,0,-13.4);w.rotation.y=s*A;strip(w,19,2.6,K.grey,0,0,.034)}
strip(iz,64,8,0x6a6157,0,8,.02);strip(iz,64,.25,K.white,0,4.1,.03);for(let i=0;i<7;i++)strip(iz,.75,6.6,K.white,-6+i*1.4,8,.03);strip(iz,2.6,6.6,0x3d9a78,5.6,8,.03);for(let i=0;i<7;i++)if(Math.abs(-26+i*8.4)>8)strip(iz,3.4,.18,K.white,-26+i*8.4,8,.03);
for(const x of[-11,-8.6,8.6,11,13.4]){cyl(iz,.12,.12,.85,K.dark,x,0,3.1,10);cyl(iz,.13,.13,.18,K.white,x,.8,3.1,10)}
for(const[x,z]of[[-13.5,-3],[12.6,-2.6]]){cyl(iz,.07,.12,8.6,K.grey,x,0,z,10);box(iz,1.5,.12,.32,K.grey,x+.6,8.5,z)}
/* shrubs and the big tree on the right */
for(const[x,z,s]of[[9.6,-4.6,.8],[-10.5,-4.8,.7],[20,-7,1],[-20.5,-7.6,.9]])for(let i=0;i<6;i++)leaf(iz,x+(rnd()-.5)*2*s,.5*s+rnd()*s,z+(rnd()-.5)*s,s*(.7+rnd()*.5));
cyl(iz,.22,.42,4.6,K.dark,27,0,-13,10);for(let i=0;i<16;i++)leaf(iz,27+(rnd()-.5)*4.4,4+rnd()*6.4,-13+(rnd()-.5)*4,1.3+rnd()*.9);
/* the houses behind */
for(let i=0;i<13;i++){const x=-27+i*4.6+rnd(),z=-35-rnd()*9,h=2.2+rnd()*1.6;box(iz,3.4,h,3.4,i%3?K.white:K.light,x,0,z);if(i%2){const r=cyl(iz,.02,2.7,1.5,[0xa0522f,K.dark][i%4>1?1:0],x,h,z,4);r.rotation.y=PI/4}else box(iz,3.6,.2,3.6,ROOF,x,h,z)}}

/* ---- camera and loop: only draws when something moves ---- */
let w=0,h=0,run=false,last=0,hopT=1,op=0,ry=0,rx=0,vy=0,drag=null,pos=target();
const mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),v=new T.Vector3(),lk=new T.Vector3();
const size=()=>{w=innerWidth;h=cv.clientHeight||innerHeight;R.setPixelRatio(Math.min(devicePixelRatio||1,w<=860?1.6:1.75));R.setSize(w,h,false);cam.aspect=w/h;wake()};
function frame(now){
 const dt=Math.min(.05,Math.max(.001,(now-last)/1000));last=now;let busy=false;
 const tg=target();if(calm)pos=Math.round(tg);else{const d=tg-pos;pos+=d*(1-Math.exp(-dt*(Math.abs(d)>3?9:6)));if(Math.abs(d)>.0005)busy=true;else pos=tg}
 showAt(pos);
 const i=Math.min(15,Math.floor(pos)),t=ease(pos-i),a=S[i],b=S[i+1],px=mix(a[0],b[0],t),far=w<h?1+(1-w/h)*.42:1;
 hopT=Math.min(1,hopT+dt*2.1);if(hopT<1)busy=true;
 P.position.set(px,BY+.01+(calm?0:Math.sin(hopT*PI)*.6),0);
 /* drag it, let go, it settles back facing you */
 if(!drag){vy*=Math.exp(-dt*3);ry+=vy*dt;ry=mix(ry,Math.round(ry/(2*PI))*2*PI,1-Math.exp(-dt*1.6));rx=mix(rx,0,1-Math.exp(-dt*4));if(Math.abs(Math.sin(ry/2))>.002||Math.abs(rx)>.002)busy=true}else busy=true;
 P.rotation.set(rx,ry+(pos<1?-.32*(1-ease(pos)):0)+(hopT<1&&!calm?Math.sin(hopT*2*PI)*.12:0),0);
 for(const s of stk){const on=px>=s.x-.05?1:0;s.s=calm?on:mix(s.s,on,1-Math.exp(-dt*13));if(Math.abs(s.s-on)>.004)busy=true;s.g.visible=s.s>.02;s.g.scale.setScalar(Math.max(.001,s.k*(s.s+(on?(1-s.s)*s.s*2.4:0))))}
 const ot=opened&&pos>14.5?1:0;op=calm?ot:mix(op,ot,1-Math.exp(-dt*2.6));if(Math.abs(op-ot)>.003)busy=true;
 for(const[g,s]of flaps)g.rotation.x=s*Math.min(1,op*1.5)*2.25;
 items.forEach(([g,,,y],k)=>{const e=ease(Math.min(1,Math.max(0,op*1.6-.45-k*.05)));g.visible=op>.1;g.position.y=mix(.4,H+y-.9,e);g.rotation.y=e*(1.5+k)});
 v.set(mix(a[1][0],b[1][0],t),mix(a[1][1],b[1][1],t),mix(a[1][2],b[1][2],t)).multiplyScalar(far*(mob?mix(MZ[i]||1,MZ[i+1]||1,t):1));
 lk.set(mix(a[2][0],b[2][0],t),mix(a[2][1],b[2][1],t),mix(a[2][2],b[2][2],t));
 cam.position.set(px+v.x,BY+v.y,v.z);if(mob)lk.x+=1.5*ease(Math.max(0,1-Math.abs(pos-14)));cam.lookAt(px+lk.x,BY+.85+lk.y,lk.z);
 if(mob)cam.setViewOffset(w,h,0,h*(pos<1?mix(.06,.19,t):.19),w,h);else cam.setViewOffset(w,h,-mix(a[3],b[3],t)*w*.19,0,w,h);
 {const hi=Math.max(0,1-Math.abs(pos-14));sc.fog.near=mix(mob?48:30,78,hi);sc.fog.far=mix(mob?112:82,150,hi)}
 for(const g of zones)g.visible=Math.abs(g.position.x-px)<(g==ft?78:56);
 const wipe=Math.min(1,Math.max(0,(px-204)/14));mop.position.x=-9+wipe*12.2;mop.rotation.z=calm?.25:.25+Math.sin(px*2.2)*.16;trail.scale.x=Math.max(.001,wipe);jib.rotation.y=-.5+(px-100)*.035;load.position.x=8.5+Math.sin((px-100)*.12)*3;beam.rotation.y=(px-124)*.13+.5;
 sun.position.set(px-13,24,17);sun.target.position.set(px,0,-2);
 R.render(sc,cam);
 if(busy)requestAnimationFrame(frame);else run=false}
wake=()=>{if(!run){run=true;last=performance.now();requestAnimationFrame(frame)}};
hop=()=>{hopT=0;wake()};
cv.onpointerdown=e=>{drag=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId);wake()};
cv.onpointermove=e=>{if(!drag)return;const dx=e.clientX-drag[0];ry+=dx*.011;vy=dx*.4;if(e.pointerType=='mouse')rx=Math.max(-.5,Math.min(.6,rx+(e.clientY-drag[1])*.006));drag=[e.clientX,e.clientY]};
cv.onpointerup=cv.onpointercancel=()=>{drag=null;wake()};
addEventListener('resize',size);size();
}

{const fonts=Promise.all(['800 40px "Martian Mono"','600 40px "Martian Mono"','700 40px "Instrument Sans"'].map(f=>document.fonts.load(f)));
Promise.race([fonts,new Promise(r=>setTimeout(r,2500))]).catch(()=>{}).then(()=>{const w0=wake,h0=hop;try{if(window.THREE)build()}catch(e){wake=w0;hop=h0;console.warn('3D unavailable, text version only:',e)}measure()})}
