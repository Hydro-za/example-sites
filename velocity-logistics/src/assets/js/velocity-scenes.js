import * as THREE from "three";

const canvas=document.getElementById("velocity-road-scene");
const section=document.querySelector(".cinematic-hero");
if(canvas&&section){
 try{
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:"high-performance"});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.12;
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  const scene=new THREE.Scene();
  scene.background=new THREE.Color(0x09182b);
  scene.fog=new THREE.Fog(0x09182b,38,110);
  const camera=new THREE.PerspectiveCamera(34,1,.1,180);
  scene.add(new THREE.HemisphereLight(0xdceaff,0x17263b,2.1));
  const key=new THREE.DirectionalLight(0xffedda,3.2);key.position.set(-9,16,12);key.castShadow=true;key.shadow.mapSize.set(1024,1024);scene.add(key);
  const rim=new THREE.DirectionalLight(0x4c8fff,2.6);rim.position.set(8,9,-13);scene.add(rim);
  const mat=(color,roughness=.65,metalness=.05)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
  const blue=mat(0x1457d9,.38,.28),darkBlue=mat(0x0b2d66,.48,.22),white=mat(0xe8edf3,.52,.12);
  const glass=new THREE.MeshStandardMaterial({color:0x182d43,roughness:.2,metalness:.35});
  const rubber=mat(0x11151b,.92),hub=mat(0x9da8b5,.34,.72),chrome=mat(0xb8c5d3,.28,.8);
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(180,180),mat(0x101d2d,.95));ground.rotation.x=-Math.PI/2;ground.position.y=-.04;ground.receiveShadow=true;scene.add(ground);
  const road=new THREE.Mesh(new THREE.PlaneGeometry(16,150),mat(0x242f3c,.94));road.rotation.x=-Math.PI/2;road.position.set(0,-.025,-20);road.receiveShadow=true;scene.add(road);
  const lineMat=new THREE.MeshBasicMaterial({color:0x8c9cad});
  for(const x of [-7.7,7.7]){const line=new THREE.Mesh(new THREE.PlaneGeometry(.08,150),lineMat);line.rotation.x=-Math.PI/2;line.position.set(x,-.012,-20);scene.add(line);}
  for(let z=-88;z<52;z+=12){const dash=new THREE.Mesh(new THREE.PlaneGeometry(.13,4.5),lineMat);dash.rotation.x=-Math.PI/2;dash.position.set(0,-.01,z);scene.add(dash);}
  const truck=new THREE.Group();scene.add(truck);
  const box=(parent,material,size,pos)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(...size),material);m.position.set(...pos);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;};
  box(truck,white,[9.1,3.25,2.72],[-1.45,2.55,0]);box(truck,mat(0xd0d8e2,.6),[9.12,.12,2.75],[-1.45,.94,0]);box(truck,blue,[8.95,.13,2.77],[-1.45,1.12,0]);
  for(const x of [-5.92,3.02])box(truck,chrome,[.08,3.2,2.78],[x,2.55,0]);
  box(truck,mat(0xf7f9fc,.5),[.08,3.1,2.76],[3.12,2.55,0]);
  box(truck,blue,[2.95,2.9,2.68],[4.65,2.35,0]);box(truck,darkBlue,[2.55,.48,2.72],[4.52,1.12,0]);
  box(truck,glass,[.12,1.34,2.38],[5.98,2.76,0]);box(truck,glass,[1.62,1.22,.045],[4.55,2.8,1.35]);box(truck,glass,[1.62,1.22,.045],[4.55,2.8,-1.35]);
  box(truck,chrome,[.12,.12,2.8],[6.13,1.16,0]);
  for(const z of [-1.47,1.47]){box(truck,darkBlue,[.16,.65,.14],[5.55,3,z]);box(truck,glass,[.28,.22,.16],[5.58,3.25,z*1.04]);box(truck,mat(0xf4f7fa,.3),[.18,.22,.12],[6.12,1.72,z*.78]);box(truck,mat(0xf2c86b,.35),[.16,.12,.12],[6.13,1.45,z*.78]);}
  box(truck,mat(0x182330,.6),[.12,.82,1.4],[6.16,2,0]);for(let y=1.72;y<2.35;y+=.14)box(truck,chrome,[.035,.035,1.18],[6.23,y,0]);
  box(truck,chrome,[.32,.22,1.9],[4,.78,0]);box(truck,mat(0x1b2838,.7),[1.25,.48,.62],[2.35,.95,0]);
  const wheels=[];
  for(const x of [-4.65,-2.45,2.15,5.05])for(const z of [-1.43,1.43]){
   const wheel=new THREE.Group();wheel.position.set(x,.79,z);truck.add(wheel);
   const tyre=new THREE.Mesh(new THREE.CylinderGeometry(.73,.73,.34,32),rubber);tyre.rotation.x=Math.PI/2;tyre.castShadow=true;wheel.add(tyre);
   const rimMesh=new THREE.Mesh(new THREE.CylinderGeometry(.39,.39,.355,24),hub);rimMesh.rotation.x=Math.PI/2;wheel.add(rimMesh);
   const cap=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.37,20),chrome);cap.rotation.x=Math.PI/2;wheel.add(cap);wheels.push(wheel);
  }
  const brand=document.createElement("canvas");brand.width=1024;brand.height=256;const ctx=brand.getContext("2d");
  ctx.fillStyle="#1457d9";ctx.fillRect(0,0,1024,256);ctx.fillStyle="#fff";ctx.font="800 112px Arial";ctx.fillText("VELOCITY",54,151);ctx.font="600 36px Arial";ctx.fillStyle="#dce9ff";ctx.fillText("LOGISTICS GROUP",60,205);
  const tex=new THREE.CanvasTexture(brand);tex.colorSpace=THREE.SRGBColorSpace;const signMat=new THREE.MeshBasicMaterial({map:tex});
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(5.9,1.48),signMat);sign.position.set(-1.5,2.6,1.371);truck.add(sign);
  const sign2=new THREE.Mesh(new THREE.PlaneGeometry(5.9,1.48),signMat);sign2.position.set(-1.5,2.6,-1.371);sign2.rotation.y=Math.PI;truck.add(sign2);
  const shadow=new THREE.Mesh(new THREE.CircleGeometry(5.8,48),new THREE.MeshBasicMaterial({color:0x020812,transparent:true,opacity:.38}));shadow.rotation.x=-Math.PI/2;shadow.scale.set(1.65,.55,1);shadow.position.y=.005;truck.add(shadow);
  const clock=new THREE.Clock();let raf=0,dirty=true,lastProgress=-1;
  const clamp=(v)=>Math.max(0,Math.min(1,v));
  const smooth=(a,b,v)=>{const x=clamp((v-a)/(b-a));return x*x*(3-2*x);};
  function progress(){const rect=section.getBoundingClientRect();return clamp(-rect.top/Math.max(1,section.offsetHeight-innerHeight));}
  function resize(){const w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();dirty=true;}
  const observer=new ResizeObserver(resize);observer.observe(canvas);resize();
  function render(){
   raf=0;
   const p=reduced?1:progress();
   const arrive=smooth(0,.2,p);
   const orbit=smooth(.16,.78,p);
   const exit=smooth(.78,1,p);
   const angle=-1.18+orbit*Math.PI*1.72;
   const radius=17.5-exit*5.2;
   const mobile=innerWidth<760;
   truck.position.set(-18+18*arrive,0,-exit*1.6);
   truck.rotation.y=-.2*(1-arrive)+Math.sin(orbit*Math.PI)*.08+exit*.38;
   wheels.forEach(w=>{w.rotation.z=-arrive*2.2;});
   camera.position.set(Math.sin(angle)*radius,mobile?7.8:6.8+Math.sin(orbit*Math.PI)*1.6,Math.cos(angle)*radius);
   camera.lookAt(0,2.0-exit*.4,0);
   camera.fov=34-exit*7;camera.updateProjectionMatrix();
   canvas.style.setProperty("--scene-progress",p);
   section.style.setProperty("--copy-reveal",String(smooth(.82,.98,p)));
   section.style.setProperty("--scene-exit",String(exit));
   section.classList.toggle("scene-complete",p>.98);
   renderer.render(scene,camera);
  }
  function schedule(){if(!raf)raf=requestAnimationFrame(render);}
  if(reduced){section.style.setProperty("--copy-reveal","1");render();}
  else{window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule);schedule();}
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)schedule();else if(raf){cancelAnimationFrame(raf);raf=0;}});
 }catch(err){console.error("Velocity scroll scene failed:",err);section.classList.add("scene-failed");section.style.height="100svh";section.style.setProperty("--copy-reveal","1");}
}
