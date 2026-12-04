import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const canvas = document.getElementById("velocity-3d-canvas");
const hero = document.querySelector(".cinematic-hero");
if (canvas && hero && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
  renderer.setSize(canvas.clientWidth || innerWidth, canvas.clientHeight || innerHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x07172c, 0.018);
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 180);
  camera.position.set(9, 5.1, 13);
  const ambient = new THREE.HemisphereLight(0xd9e9ff, 0x15233b, 2.1); scene.add(ambient);
  const key = new THREE.DirectionalLight(0xffffff, 3.3); key.position.set(-5, 9, 7); scene.add(key);
  const rim = new THREE.PointLight(0x2e78ff, 85, 30); rim.position.set(5, 4, -5); scene.add(rim);
  const blue = new THREE.MeshStandardMaterial({color:0x1457d9,metalness:.62,roughness:.28});
  const blueDark = new THREE.MeshStandardMaterial({color:0x0b347f,metalness:.55,roughness:.34});
  const white = new THREE.MeshStandardMaterial({color:0xeaf2fc,metalness:.28,roughness:.38});
  const glass = new THREE.MeshPhysicalMaterial({color:0x18314e,metalness:.25,roughness:.12,clearcoat:1,clearcoatRoughness:.08});
  const rubber = new THREE.MeshStandardMaterial({color:0x080d15,roughness:.88});
  const chrome = new THREE.MeshStandardMaterial({color:0x9fb5d0,metalness:.88,roughness:.2});
  const truck = new THREE.Group(); scene.add(truck);
  function box(parent, material, size, pos, bevel=0) {
    const geo = new THREE.BoxGeometry(...size);
    const mesh = new THREE.Mesh(geo,material); mesh.position.set(...pos); mesh.castShadow=true; mesh.receiveShadow=true; parent.add(mesh); return mesh;
  }
  // Trailer, with chamfer-like layered geometry and reflective edge strips.
  box(truck,white,[6.4,2.45,2.45],[-1.55,2.35,0]);
  box(truck,new THREE.MeshStandardMaterial({color:0xf8fbff,metalness:.25,roughness:.32}),[6.3,.08,2.4],[-1.55,3.62,0]);
  box(truck,blueDark,[6.25,.11,2.42],[-1.55,1.12,0]);
  for(let i=0;i<7;i++) box(truck,new THREE.MeshStandardMaterial({color:0xc3d3e8,metalness:.5,roughness:.38}),[.025,2.1,.025],[-4.55+i*.86,2.35,1.235]);
  // Cab: front-facing toward +Z.
  box(truck,blue,[1.85,1.95,2.05],[2.65,2.05,.05]);
  const bonnet=box(truck,blue,[1.85,.7,1.12],[2.65,1.35,1.38]); bonnet.rotation.x=-.08;
  const cabTop=box(truck,blueDark,[1.82,.18,1.55],[2.65,3.1,.0]);
  const wind=box(truck,glass,[1.56,.82,.09],[2.65,2.68,1.095]); wind.rotation.x=-.12;
  box(truck,glass,[.08,.9,1.2],[3.58,2.57,.02]);
  box(truck,white,[1.65,.12,.08],[2.65,1.03,1.96]);
  for(const x of [1.95,3.35]) {
    const lamp=new THREE.Mesh(new THREE.BoxGeometry(.32,.16,.07),new THREE.MeshBasicMaterial({color:0xd9edff})); lamp.position.set(x,1.32,1.96); truck.add(lamp);
  }
  // Chassis and axles.
  box(truck,blueDark,[8,.24,.72],[-.15,.95,0]);
  const wheels=[];
  function wheel(x,z) {
    const g=new THREE.Group(); g.position.set(x,.78,z); truck.add(g);
    const tire=new THREE.Mesh(new THREE.CylinderGeometry(.56,.56,.32,40),rubber); tire.rotation.z=Math.PI/2; tire.castShadow=true; g.add(tire);
    const rim=new THREE.Mesh(new THREE.CylinderGeometry(.31,.31,.335,32),chrome); rim.rotation.z=Math.PI/2; g.add(rim);
    const hub=new THREE.Mesh(new THREE.CylinderGeometry(.105,.105,.35,24),blueDark); hub.rotation.z=Math.PI/2; g.add(hub);
    for(let i=0;i<10;i++){const a=i*Math.PI/5;const spoke=new THREE.Mesh(new THREE.BoxGeometry(.035,.23,.035),white);spoke.position.set(0,Math.sin(a)*.2,Math.cos(a)*.2);g.add(spoke);}
    wheels.push(g);
  }
  [[-3.65,1.27],[-3.65,-1.27],[.25,1.27],[.25,-1.27],[3.35,1.27],[3.35,-1.27]].forEach(v=>wheel(v[0],v[1]));
  // Ground plane, road markings and distant abstract city skyline.
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(180,180),new THREE.MeshStandardMaterial({color:0x09182b,roughness:.95}));ground.rotation.x=-Math.PI/2;ground.position.y=-.05;scene.add(ground);
  const road=new THREE.Mesh(new THREE.PlaneGeometry(42,8),new THREE.MeshStandardMaterial({color:0x101d30,roughness:.92}));road.rotation.x=-Math.PI/2;road.position.set(0,.005,-1);scene.add(road);
  for(let i=-5;i<=5;i++) {const dash=new THREE.Mesh(new THREE.BoxGeometry(1.3,.025,.08),new THREE.MeshBasicMaterial({color:0x7caeff}));dash.position.set(i*3,.025,-1);scene.add(dash);}
  const city=new THREE.Group();scene.add(city);
  for(let i=0;i<22;i++){const h=1.8+((i*17)%7)*.65;const m=new THREE.Mesh(new THREE.BoxGeometry(1.1,h,1),new THREE.MeshStandardMaterial({color:0x142b49,metalness:.2,roughness:.8}));m.position.set(-22+i*2.1,h/2,-13-(i%3)*2);city.add(m);}
  const ring=new THREE.Mesh(new THREE.TorusGeometry(6.8,.012,8,140),new THREE.MeshBasicMaterial({color:0x327fff,transparent:true,opacity:.35}));ring.rotation.x=Math.PI/2;ring.position.y=.08;scene.add(ring);

  const clock=new THREE.Clock();
  let scroll=0, targetScroll=0, raf=0;
  function resize(){const w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
  const ro=new ResizeObserver(resize);ro.observe(canvas);resize();
  function onScroll(){const r=hero.getBoundingClientRect();targetScroll=Math.max(0,Math.min(1,-r.top/(hero.offsetHeight*.72)));}
  addEventListener("scroll",onScroll,{passive:true});onScroll();
  function frame(){
    raf=requestAnimationFrame(frame);const t=clock.getElapsedTime();scroll+=(targetScroll-scroll)*.045;
    truck.position.y=.04+Math.sin(t*1.7)*.025;
    truck.rotation.y=-.18+Math.sin(t*.22)*.045+scroll*.26;
    truck.position.x=-.2+Math.sin(t*.32)*.12-scroll*.55;
    wheels.forEach(w=>{w.rotation.x=t*2.4+scroll*3;});
    camera.position.x=8.6+Math.sin(t*.18)*.28-scroll*1.6;
    camera.position.y=4.9+scroll*1.15;
    camera.position.z=13.4-scroll*2.2;
    camera.lookAt(.1,1.55,0);
    ring.rotation.z=t*.025;
    renderer.render(scene,camera);
  }
  frame();
  document.addEventListener("visibilitychange",()=>{if(document.hidden)cancelAnimationFrame(raf);else frame();});
}