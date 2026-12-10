/* The villa as an architect's paper model: plan lines are drawn, walls rise, the roof lands,
   water and light arrive, then the camera walks down to the front door.
   Same metres and axes as the Blender scene (x east, y north, z up). */
window.Villa3D=function(canvas){
 const T=THREE,R=new T.WebGLRenderer({canvas,antialias:true});R.localClippingEnabled=true;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.outputEncoding=T.sRGBEncoding;const C=h=>new T.Color(h).convertSRGBToLinear();
 const S=new T.Scene(),cam=new T.PerspectiveCamera(40,1,.1,400),bg=new T.Color(),c0=C('#4a1019'),c1=C('#a9b2cc');S.background=new T.Color();const b0=new T.Color('#5e1622'),b1=new T.Color('#aab4d0');S.fog=new T.Fog(0,60,150);
 const v=(x,y,z)=>new T.Vector3(x,z,-y),cl=(a,b,t)=>Math.max(0,Math.min(1,(t-a)/(b-a))),io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,out=t=>1-Math.pow(1-t,3);
 const hemi=new T.HemisphereLight(C('#fff4e6'),C('#b0705f'),.62),sun=new T.DirectionalLight(C('#fff0dc'),.62);sun.position.copy(v(-18,-16,30));sun.target.position.copy(v(12,8,0));sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-30,right:30,top:26,bottom:-26,near:1,far:90});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;S.add(hemi,sun,sun.target);
 const G0=C('#5e1622'),G1=C('#b9a6a8'),H0=C('#fff4e6'),H1=C('#d3d3ea');
 const planes={},plane=k=>planes[k]??=new T.Plane(new T.Vector3(0,-1,0),-.02);
 const mats={},mat=(k,col,g,o={})=>mats[k+g]??=new T.MeshStandardMaterial({color:C(col),roughness:.92,side:T.DoubleSide,clippingPlanes:g?[plane(g)]:[],clipShadows:true,...o});
 const lmat={},line=g=>lmat[g]??=new T.LineBasicMaterial({color:C('#6a1c26'),transparent:true,opacity:.6,clippingPlanes:g?[plane(g)]:[]});
 const IV='#f4e6d4',SAND='#dfc3a8',WOOD='#5b3626';
 const add=(geo,m,g,edge=true,par=S)=>{const o=new T.Mesh(geo,m);o.castShadow=o.receiveShadow=true;par.add(o);if(edge){const e=new T.LineSegments(new T.EdgesGeometry(geo,28),line(g));par.add(e);o.userData.e=e}return o};
 const box=(x0,x1,y0,y1,z0,z1)=>{const b=new T.BoxGeometry(x1-x0,z1-z0,y1-y0);b.translate((x0+x1)/2,(z0+z1)/2,-(y0+y1)/2);return b};
 const arch=(P,cx,w,z0,h)=>{const r=w/2;P.moveTo(cx-r,z0);P.lineTo(cx-r,z0+h-r);P.absarc(cx,z0+h-r,r,Math.PI,0,true);P.lineTo(cx+r,z0);P.lineTo(cx-r,z0);return P};
 /* wall on a plane x=const (along y) or y=const (along x), with openings */
 const wall=(axis,a0,a1,t0,t1,h,holes=[])=>{const s=new T.Shape();s.moveTo(a0,0);s.lineTo(a1,0);s.lineTo(a1,h);s.lineTo(a0,h);s.lineTo(a0,0);
  for(const o of holes){const p=new T.Path();if(o.r){p.moveTo(o.a,.001);p.lineTo(o.a,o.h);p.lineTo(o.b,o.h);p.lineTo(o.b,.001);p.lineTo(o.a,.001)}else arch(p,o.c,o.w,o.z||.001,o.h);s.holes.push(p)}
  const g=new T.ExtrudeGeometry(s,{depth:t1-t0,bevelEnabled:false,curveSegments:20});
  if(axis==='y')g.translate(0,0,-t1);else{g.applyMatrix4(new T.Matrix4().set(0,0,1,t0,0,1,0,0,-1,0,0,0,0,0,0,1))}return g};
 const DY=8.6,slits=[1.2,2.9,4.6,12.6,14.3,16].map(c=>({c,w:.62,z:.35,h:2.95}));
 /* ground and plot */
 const ground=new T.Mesh(new T.PlaneGeometry(400,400),new T.MeshStandardMaterial({color:C('#4b1019'),roughness:1}));ground.rotation.x=-Math.PI/2;ground.position.y=-.36;ground.receiveShadow=true;S.add(ground);
 const plot=add(box(-19.6,27.4,-8.6,25.6,-.35,-.02),new T.MeshStandardMaterial({color:C('#e6d2be'),roughness:1,transparent:true}),'',false);
 /* drawn plan: every footprint as thin strokes */
 const seg=[];const rect=(x0,x1,y0,y1,d)=>{seg.push([x0,y0,x1,y0,d],[x1,y0,x1,y1,d+.12],[x1,y1,x0,y1,d+.24],[x0,y1,x0,y0,d+.36])};
 rect(-1.35,26.8,-.9,19.3,0);rect(0,9,0,7,.5);rect(9.3,19.2,0,7,.65);rect(19.5,26,0,7,.8);rect(-.4,26.4,7.2,10,.95);rect(4,20,11,15,1.1);rect(-6.6,-1.35,-.9,6.9,1.2);rect(-6.6,-1.35,10.3,19.3,1.3);rect(-6.9,-1.35,7.18,10.02,1.35);
 for(let i=0;i<7;i++)rect(.45+i*3.8,2.75+i*3.8,18.2,18.7,1.2+i*.05);for(const x of[4.4,9.1,14.2,19.3])rect(x-.14,x+.14,9.7,9.98,1.4);
 const ring=(x,y,r,d)=>{for(let i=0;i<28;i++){const a=i/28*6.2832,b=(i+1)/28*6.2832;seg.push([x+r*Math.cos(a),y+r*Math.sin(a),x+r*Math.cos(b),y+r*Math.sin(b),d+i*.012])}};ring(22.8,13.6,1.5,1.2);ring(2,13,.58,1.3);ring(-4,14.6,1,1.3);ring(-3.9,2.2,1,1.35);ring(3.3,3.3,.66,1.4);ring(12.1,3.25,.63,1.4);
 const ink=new T.MeshBasicMaterial({color:C('#ffe9d2'),transparent:true}),strokes=new T.InstancedMesh(new T.BoxGeometry(1,.02,1),ink,seg.length),M4=new T.Matrix4(),Q=new T.Quaternion(),UP=new T.Vector3(0,1,0);strokes.frustumCulled=false;S.add(strokes);
 /* facade in three stepped layers */
 const W=g=>mat('wall',IV,g),W2=g=>mat('wall2',SAND,g);
 add(wall('x',-.9,19.3,-1.35,-1.22,4.7,[{c:DY,w:3.9,h:4.42},...slits]),W('f'),'f');add(wall('x',-.9,19.3,-1.22,-1.08,4.7,[{c:DY,w:3.05,h:3.88},...slits]),W('f'),'f',false);add(wall('x',-.9,19.3,-1.08,-.8,4.7,[{c:DY,w:2.2,h:3.32}]),W('f'),'f',false);
 add(box(-.8,26.4,-.5,0,0,3.5),W('s'),'s');for(const x of[9,19.2])add(wall('x',0,7,x,x+.3,3.5,[{r:1,a:2.2,b:4.8,h:2.85}]),W('i'),'i');add(box(26,26.4,0,7.2,0,3.5),W('s'),'s');
 add(wall('y',-.8,26.8,18.2,18.65,4,[...Array(7)].map((_,i)=>({c:1.6+i*3.8,w:2.3,h:3.15}))),W('n'),'n');add(box(-.8,26.8,18.65,18.9,0,4),W2('n'),'n',false);add(box(26.4,26.8,7.2,18.2,0,4),W('n'),'n');
 for(const x of[4.4,9.1,14.2,19.3])add(box(x-.14,x+.14,9.7,9.98,0,3.16),W2('c'),'c');
 for(const[a,b]of[[0,9],[9.3,19.2],[19.5,26]]){const n=Math.round((b-a)/1.55);for(let i=0;i<=n;i++)add(box(a+(b-a)*i/n-.03,a+(b-a)*i/n+.03,7,7.09,0,3.16),mat('post','#4a2a24','c'),'c',false)}
 const pane=new T.Mesh(box(0,26,7.04,7.05,0,3.14),new T.MeshStandardMaterial({color:C('#c8dfe2'),transparent:true,opacity:.22,roughness:.1,clippingPlanes:[plane('c')]}));S.add(pane);
 /* loose furniture, gone under the roof later */
 const pop=[],P=(g,c,d)=>{g.computeBoundingBox();const b=g.boundingBox,k=new T.Vector3((b.min.x+b.max.x)/2,b.min.y,(b.min.z+b.max.z)/2);g.translate(-k.x,-k.y,-k.z);const h=new T.Group();h.position.copy(k);S.add(h);add(g,mat('p'+c,c,''),'',true,h);h.userData.d=d;pop.push(h)};
 const cyl=(x,y,z0,z1,r)=>{const g=new T.CylinderGeometry(r,r,z1-z0,40);g.translate(x,(z0+z1)/2,-y);return g};
 P(box(1.4,7.3,.4,1.43,0,.5),'#fff7ec',0);P(box(1.5,6,5.44,6.46,0,.5),'#fff7ec',.08);P(cyl(3.3,3.3,0,.36,.66),'#c79a6b',.14);P(cyl(4.32,3.82,0,.47,.41),'#5b3626',.18);P(cyl(7.35,2.45,0,.6,.43),'#fff7ec',.22);P(cyl(7.35,4.75,0,.6,.43),'#fff7ec',.26);
 P(box(9.8,14.4,4.6,5.7,0,.5),'#fff7ec',.2);P(cyl(12.1,3.25,0,.34,.63),'#c79a6b',.26);P(box(10.2,14.6,0,.3,0,3.05),'#2f5a4a',.3);P(box(14.7,19.1,0,.36,0,3.05),WOOD,.34);P(box(16.28,17.72,2.2,5.2,0,.75),'#fff7ec',.38);
 P(box(21.7,23.8,.2,2.36,0,.6),'#fff7ec',.4);P(box(20.8,24.7,0,.16,0,1.5),'#8a5a44',.42);P(cyl(21.2,5.55,0,.6,.43),'#fff7ec',.46);P(cyl(23.6,5.65,0,.6,.43),'#fff7ec',.5);
 P(box(10.8,14.4,7.5,8.45,0,.5),'#fff7ec',.5);P(cyl(12.6,9.1,0,.34,.5),SAND,.54);for(const x of[7.6,9.6,15,17])P(box(x-.36,x+.36,15.55,17.45,0,.32),'#fff7ec',.5+x*.01);P(cyl(2,13,0,.4,.55),'#8a3f28',.6);for(let k=0;k<3;k++)P(cyl(2+1.55*Math.cos(2.3+k*1.35),13+1.55*Math.sin(2.3+k*1.35),0,.6,.43),'#fff7ec',.62+k*.04);
 /* olives */
 const tree=(x,y,z,s,d)=>{const h=new T.Group();h.position.copy(v(x,y,z));S.add(h);const t=new T.Mesh(new T.CylinderGeometry(.13,.26,1.7,9),mat('bark','#6b4a3c',''));t.position.y=.85;t.castShadow=true;h.add(t);let r=x*91+y*37|0;const rnd=()=>(r=Math.abs(r*16807%2147483647),r%1000/1000);
  for(let i=0;i<11;i++){const a=i/11*6.283+rnd(),q=.35+rnd()*.95,m=new T.Mesh(new T.IcosahedronGeometry(.5+rnd()*.42,1),mat('leaf'+i%2,i%2?'#8c9a66':'#6f8052','',{flatShading:true}));m.position.set(Math.cos(a)*q,1.9+rnd()*1.15,Math.sin(a)*q);m.castShadow=true;h.add(m)}h.userData={d,s};return h};
 const trees=[tree(22.8,13.6,0,1.45,0),tree(-4,14.6,.25,1.28,.18),tree(-3.9,2.2,.25,1.16,.26),tree(-17.2,.5,.3,1.35,.34),tree(-17,18.5,.3,1.42,.4)];
 for(const[x,y]of[[-4,14.6],[-3.9,2.2]])P(cyl(x,y,-.2,.3,1.02),SAND,.1);
 /* water */
 const wm=new T.MeshStandardMaterial({color:C('#2f93a0'),roughness:.12,metalness:.1,transparent:true,opacity:0}),wd=new T.MeshStandardMaterial({color:C('#2c3b48'),roughness:.1,metalness:.2,transparent:true,opacity:0});
 const pool=new T.Mesh(box(4,20,11,15,-.02,.01),wm),p2=new T.Mesh(box(-6.6,-1.35,-.9,6.9,-.02,.01),wd),p3=new T.Mesh(box(-6.6,-1.35,10.3,19.3,-.02,.01),wd);for(const p of[pool,p2,p3]){p.receiveShadow=true;S.add(p)}
 const path=[];for(let i=0;i<6;i++){const x=-1.38-i*.93,m=add(box(x-.86,x,7.18,10.02,-.02,.06),mat('path','#f3e6d6',''),'');path.push(m)}
 /* door leaves */
 for(const s of[-1,1]){const h=new T.Shape(),r=1.1;h.moveTo(.012*s,0);h.lineTo(r*s,0);h.lineTo(r*s,3.3-r);for(let i=1;i<=16;i++)h.lineTo(s*r*Math.cos(Math.PI/2*i/16)+(i===16?.012*s:0),3.3-r+r*Math.sin(Math.PI/2*i/16));h.lineTo(.012*s,0);const g=new T.ExtrudeGeometry(h,{depth:.08,bevelEnabled:false});g.applyMatrix4(new T.Matrix4().set(0,0,1,-1,0,1,0,0,-1,0,0,-DY,0,0,0,1));add(g,mat('door',WOOD,'f'),'f');
  const b=new T.Mesh(new T.CylinderGeometry(.018,.018,1.4,10),new T.MeshStandardMaterial({color:C('#d79a4c'),metalness:.7,roughness:.3,clippingPlanes:[plane('f')]}));b.position.copy(v(-1.1,DY+s*.1,1.45));S.add(b)}
 /* roofs come down together */
 const roof=new T.Group();S.add(roof);const rm=new T.MeshStandardMaterial({color:C('#f7ecdf'),roughness:.95,transparent:true});const re=new T.LineBasicMaterial({color:C('#6a1c26'),transparent:true});
 for(const g of[box(-.8,26.4,-.5,7.25,3.5,3.85),box(-.8,26.4,7.2,10,3.16,3.85)]){const m=new T.Mesh(g,rm);m.castShadow=m.receiveShadow=true;roof.add(m,new T.LineSegments(new T.EdgesGeometry(g),re))}
 /* light lines */
 const glow=new T.MeshBasicMaterial({color:C('#fff3de'),transparent:true,opacity:0,toneMapped:false}),tube=(pts,r=.022)=>{const c=new T.CurvePath();for(let i=0;i<pts.length-1;i++)c.add(new T.LineCurve3(pts[i],pts[i+1]));S.add(new T.Mesh(new T.TubeGeometry(c,pts.length*5,r,6),glow))};
 const arc=(x,w,h)=>{const a=w/2,p=[v(x,DY-a,.05),v(x,DY-a,h-a)];for(let i=1;i<24;i++)p.push(v(x,DY-a*Math.cos(Math.PI*i/24),h-a+a*Math.sin(Math.PI*i/24)));p.push(v(x,DY+a,h-a),v(x,DY+a,.05));return p};tube(arc(-1.23,3.8,4.37),.02);tube(arc(-1.09,2.95,3.83),.02);tube([v(0,9.62,3.14),v(26,9.62,3.14)],.02);for(const y of[7.15,10.05])tube([v(-6.8,y,.04),v(-1.4,y,.04)],.018);
 const warm=[];for(const s of slits){const m=new T.Mesh(new T.PlaneGeometry(.6,2.6),new T.MeshBasicMaterial({transparent:true,opacity:0,toneMapped:false,map:(()=>{const c=document.createElement('canvas');c.width=8;c.height=128;const x=c.getContext('2d'),g=x.createLinearGradient(0,128,0,0);g.addColorStop(0,'rgba(255,236,206,1)');g.addColorStop(.45,'rgba(255,204,150,.45)');g.addColorStop(1,'rgba(255,200,150,0)');x.fillStyle=g;x.fillRect(0,0,8,128);return new T.CanvasTexture(c)})()}));m.rotation.y=-Math.PI/2;m.position.copy(v(-1.085,s.c,1.65));S.add(m);warm.push(m.material)}
 /* camera track: [time, eye, look-at, vertical fov] */
 const E=[-7.8,8.6,1.6],K=[[0,[11,5,50],[11.5,8.7,0],34],[2.6,[2,-17,36],[11.5,8.5,0],34],[5.2,[-20,-19,20],[10.5,8,0],36],[7.6,[-31,1,11],[6,8.4,1],38],[9.6,[-19,8.4,2.7],[0,8.6,1.9],46],[11.2,E,[10,8.6,1.6],0]];
 const lerp3=(a,b,c,d,t)=>a.map((_,i)=>{const t2=t*t,t3=t2*t;return .5*(2*b[i]+(c[i]-a[i])*t+(2*a[i]-5*b[i]+4*c[i]-d[i])*t2+(3*b[i]-a[i]-3*c[i]+d[i])*t3)});
 const END=11.2,grow={f:[3,5.2,4.8],s:[2.5,4.5,3.6],i:[2.8,4.6,3.6],n:[3.2,5.2,4.1],c:[3.8,5.2,3.3]};let W_=0,H_=0;
 const frame=(t,spin=0,vfov=60)=>{const el=canvas,w=el.clientWidth,h=el.clientHeight;if(w!==W_||h!==H_){W_=w;H_=h;R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.setSize(w,h,false);cam.aspect=w/h}
  const dusk=io(cl(6.4,10.2,t));S.background.copy(b0).lerp(b1,dusk);S.fog.color.copy(S.background);ground.material.color.copy(G0).lerp(G1,dusk);hemi.intensity=.62-.08*dusk;hemi.color.copy(H0).lerp(H1,dusk);sun.intensity=.62-.42*dusk;
  let n=0;for(const[x0,y0,x1,y1,d]of seg){const p=out(cl(d,d+.75,t)),L=Math.hypot(x1-x0,y1-y0)*p,a=Math.atan2(y1-y0,x1-x0);Q.setFromAxisAngle(UP,a);M4.compose(v(x0+Math.cos(a)*L/2,y0+Math.sin(a)*L/2,.03),Q,new T.Vector3(Math.max(L,.0001),1,p>0?.11:.0001));strokes.setMatrixAt(n++,M4)}strokes.instanceMatrix.needsUpdate=true;ink.opacity=1-cl(4.6,6,t);strokes.visible=ink.opacity>0;
  plot.material.opacity=io(cl(1.9,3.2,t));plot.visible=plot.material.opacity>0;
  for(const k in grow){const[a,b,hh]=grow[k];planes[k]&&(planes[k].constant=-.02+io(cl(a,b,t))*hh)}for(const k in lmat)lmat[k].opacity=.55*(1-.75*dusk);
  for(const o of pop){const p=cl(3.4+o.userData.d*1.6,4.1+o.userData.d*1.6,t),q=p<=0?.0001:1+2.7*Math.pow(p-1,3)+1.7*Math.pow(p-1,2);o.scale.setScalar(q);o.visible=p>0}
  for(const o of trees){const p=cl(4.6+o.userData.d*2,5.7+o.userData.d*2,t),q=p<=0?.0001:1+2.7*Math.pow(p-1,3)+1.7*Math.pow(p-1,2);o.scale.setScalar(q*o.userData.s);o.visible=p>0}
  path.forEach((o,i)=>{const p=out(cl(4.4+(5-i)*.1,4.9+(5-i)*.1,t));o.visible=o.userData.e.visible=p>0;o.position.y=o.userData.e.position.y=(1-p)*1.2});
  const wa=io(cl(4.4,6,t));wm.opacity=.95*wa;wd.opacity=.95*wa;for(const p of[pool,p2,p3])p.visible=wa>0;
  const ro=io(cl(5.4,7.2,t));roof.position.y=(1-ro)*11;roof.visible=ro>0;rm.opacity=re.opacity=Math.min(1,ro*2.2);rm.transparent=rm.opacity<1;
  const li=cl(7.3,8.1,t)*(1-.0*t);glow.opacity=li;for(const m of warm)m.opacity=li;
  let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const A=K[Math.max(0,i-1)],B=K[i],C=K[i+1],D=K[Math.min(K.length-1,i+2)],q=Math.min(1,Math.max(0,(t-B[0])/(C[0]-B[0]))),p=lerp3(A[1],B[1],C[1],D[1],q),l=lerp3(A[2],B[2],C[2],D[2],q),f=x=>x||vfov;
  const nar=Math.max(1,1.25/cam.aspect),k=1-cl(8,11.2,t),far=1+(Math.min(nar,2.3)-1)*k,ex=l[0]+(p[0]-l[0])*far,ey=l[1]+(p[1]-l[1])*far,ez=l[2]+(p[2]-l[2])*far,cs=Math.cos(spin),sn=Math.sin(spin),dx=ex-l[0],dy=ey-l[1];
  cam.fov=f(B[3])+(f(C[3])-f(B[3]))*io(q);cam.position.copy(v(l[0]+dx*cs-dy*sn,l[1]+dx*sn+dy*cs,ez));cam.up.set(0,1,0);if(t<.01&&Math.abs(dy)<.1)cam.up.set(0,0,-1);cam.lookAt(v(...l));{const d=Math.hypot(ex-l[0],ey-l[1],ez-l[2]);S.fog.near=Math.max(26,d*1.15);S.fog.far=Math.max(90,d*3)}cam.updateProjectionMatrix();R.render(S,cam)};
 return{frame,END,dispose(){R.dispose();R.forceContextLoss&&R.forceContextLoss()}}};
