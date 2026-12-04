import * as THREE from "three";

const canvas = document.getElementById("velocity-road-scene");
const section = document.querySelector(".cinematic-hero");
if (canvas && section && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  try {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x09182b);
    scene.fog = new THREE.Fog(0x09182b, 34, 100);
    const camera = new THREE.PerspectiveCamera(34, 1, .1, 180);
    camera.position.set(12, 7.2, 16);
    const hemi = new THREE.HemisphereLight(0xdceaff, 0x17263b, 2.1);
    scene.add(hemi);
    const key = new THREE.DirectionalLight(0xffedda, 3.2);
    key.position.set(-9, 16, 12); key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x4c8fff, 2.6);
    rim.position.set(8, 9, -13); scene.add(rim);

    const mat = (color, roughness=.65, metalness=.05) => new THREE.MeshStandardMaterial({color, roughness, metalness});
    const blue = mat(0x1457d9,.38,.28), darkBlue = mat(0x0b2d66,.48,.22);
    const white = mat(0xe8edf3,.52,.12), glass = new THREE.MeshStandardMaterial({color:0x182d43,roughness:.2,metalness:.35});
    const rubber = mat(0x11151b,.92), hub = mat(0x9da8b5,.34,.72), chrome = mat(0xb8c5d3,.28,.8);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(180,180),mat(0x101d2d,.95));
    ground.rotation.x=-Math.PI/2; ground.position.y=-.04; ground.receiveShadow=true; scene.add(ground);
    const road = new THREE.Mesh(new THREE.PlaneGeometry(16,150),mat(0x242f3c,.94));
    road.rotation.x=-Math.PI/2; road.position.set(0,-.025,-20); road.receiveShadow=true; scene.add(road);
    const lineMat = new THREE.MeshBasicMaterial({color:0x8c9cad});
    for(const x of [-7.7,7.7]){const line=new THREE.Mesh(new THREE.PlaneGeometry(.08,150),lineMat);line.rotation.x=-Math.PI/2;line.position.set(x,-.012,-20);scene.add(line);}
    for(let z=-88;z<52;z+=12){const dash=new THREE.Mesh(new THREE.PlaneGeometry(.13,4.5),lineMat);dash.rotation.x=-Math.PI/2;dash.position.set(0,-.01,z);scene.add(dash);}

    const truck = new THREE.Group(); scene.add(truck);
    const box=(parent,material,size,pos)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(...size),material);m.position.set(...pos);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;};
    // Trailer: white aluminium box, framed edges and subtle blue lower stripe.
    box(truck,white,[9.1,3.25,2.72],[-1.45,2.55,0]);
    box(truck,mat(0xd0d8e2,.6),[9.12,.12,2.75],[-1.45,.94,0]);
    box(truck,blue,[8.95,.13,2.77],[-1.45,1.12,0]);
    for(const x of [-5.92,3.02]) box(truck,chrome,[.08,3.2,2.78],[x,2.55,0]);
    box(truck,mat(0xf7f9fc,.5),[.08,3.1,2.76],[3.12,2.55,0]);
    // Cab, windscreen and side glass.
    box(truck,blue,[2.95,2.9,2.68],[4.65,2.35,0]);
    box(truck,darkBlue,[2.55,.48,2.72],[4.52,1.12,0]);
    box(truck,glass,[.12,1.34,2.38],[5.98,2.76,0]);
    box(truck,glass,[1.62,1.22,.045],[4.55,2.8,1.35]);
    box(truck,glass,[1.62,1.22,.045],[4.55,2.8,-1.35]);
    box(truck,chrome,[.12,.12,2.8],[6.13,1.16,0]);
    // Mirrors, lights, grille, steps and fuel tank.
    for(const z of [-1.47,1.47]){
      box(truck,darkBlue,[.16,.65,.14],[5.55,3.0,z]);
      box(truck,glass,[.28,.22,.16],[5.58,3.25,z*1.04]);
      box(truck,mat(0xf4f7fa,.3),[.18,.22,.12],[6.12,1.72,z*.78]);
      box(truck,mat(0xf2c86b,.35),[.16,.12,.12],[6.13,1.45,z*.78]);
    }
    box(truck,mat(0x182330,.6),[.12,.82,1.4],[6.16,2.0,0]);
    for(let y=1.72;y<2.35;y+=.14) box(truck,chrome,[.035,.035,1.18],[6.23,y,0]);
    box(truck,chrome,[.32,.22,1.9],[4.0,.78,0]);
    box(truck,mat(0x1b2838,.7),[1.25,.48,.62],[2.35,.95,.0]);
    // Axles, tyres and metallic hubs.
    const wheels=[];
    for(const x of [-4.65,-2.45,2.15,5.05]){
      for(const z of [-1.43,1.43]){
        const wheel=new THREE.Group();wheel.position.set(x,.79,z);truck.add(wheel);
        const tyre=new THREE.Mesh(new THREE.CylinderGeometry(.73,.73,.34,32),rubber);
        tyre.rotation.x=Math.PI/2;tyre.castShadow=true;wheel.add(tyre);
        const rim=new THREE.Mesh(new THREE.CylinderGeometry(.39,.39,.355,24),hub);
        rim.rotation.x=Math.PI/2;wheel.add(rim);
        const cap=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.37,20),chrome);
        cap.rotation.x=Math.PI/2;wheel.add(cap);
        for(let k=0;k<8;k++){const a=k*Math.PI/4;const bolt=new THREE.Mesh(new THREE.SphereGeometry(.035,8,8),darkBlue);bolt.position.set(Math.cos(a)*.28,Math.sin(a)*.28,z>0?.19:-.19);wheel.add(bolt);}
        wheels.push(wheel);
      }
    }
    // Side branding on both sides, drawn as a crisp texture.
    const brandCanvas=document.createElement("canvas");brandCanvas.width=1024;brandCanvas.height=256;
    const ctx=brandCanvas.getContext("2d");ctx.fillStyle="#1457d9";ctx.fillRect(0,0,1024,256);
    ctx.fillStyle="#ffffff";ctx.font="800 112px Arial";ctx.fillText("VELOCITY",54,151);
    ctx.font="600 36px Arial";ctx.fillStyle="#dce9ff";ctx.fillText("LOGISTICS GROUP",60,205);
    const texture=new THREE.CanvasTexture(brandCanvas);texture.colorSpace=THREE.SRGBColorSpace;
    const signMat=new THREE.MeshBasicMaterial({map:texture});
    const sign=new THREE.Mesh(new THREE.PlaneGeometry(5.9,1.48),signMat);sign.position.set(-1.5,2.6,1.371);truck.add(sign);
    const signBack=new THREE.Mesh(new THREE.PlaneGeometry(5.9,1.48),signMat);signBack.position.set(-1.5,2.6,-1.371);signBack.rotation.y=Math.PI;truck.add(signBack);
    const shadow=new THREE.Mesh(new THREE.CircleGeometry(5.8,48),new THREE.MeshBasicMaterial({color:0x020812,transparent:true,opacity:.38}));
    shadow.rotation.x=-Math.PI/2;shadow.scale.set(1.65,.55,1);shadow.position.y=.005;truck.add(shadow);

    const clock=new THREE.Clock(); let raf=0,started=0;
    const resize=()=>{const w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};
    const observer=new ResizeObserver(resize);observer.observe(canvas);resize();
    function frame(){
      if(document.hidden)return;
      raf=requestAnimationFrame(frame);
      const t=clock.getElapsedTime(),dt=Math.min(clock.getDelta(),.05);
      const arrival=Math.min(1,t/3.6),ease=1-Math.pow(1-arrival,3);
      truck.position.set(-17+17*ease,0,0);
      truck.rotation.y=-.22*(1-ease)-.025;
      wheels.forEach(w=>{if(arrival<1)w.rotation.z-=dt*3.4;});
      const mobile=innerWidth<760;
      camera.position.set(mobile?10.7:12.4,mobile?7.4:7.0,mobile?22:17);
      camera.lookAt(mobile?0:0,2.0,0);
      renderer.render(scene,camera);
    }
    frame();
    document.addEventListener("visibilitychange",()=>{if(!document.hidden&&raf===0)frame();else if(document.hidden){cancelAnimationFrame(raf);raf=0;}});
  } catch(error) {
    console.error("Velocity 3D scene could not start:",error);
    section.classList.add("scene-failed");
  }
}
