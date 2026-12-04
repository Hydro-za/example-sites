import * as THREE from "three";

const canvas = document.getElementById("velocity-road-scene");
const section = document.querySelector(".cinematic-hero");
if (canvas && section) {
  try {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x09182b);
    scene.fog = new THREE.Fog(0x09182b, 42, 145);
    const camera = new THREE.PerspectiveCamera(34, 1, .1, 220);
    scene.add(new THREE.HemisphereLight(0xe5efff, 0x182538, 2.15));
    const key = new THREE.DirectionalLight(0xffe7d2, 3.25);
    key.position.set(-12, 20, 14);
    key.castShadow = true;
    key.shadow.mapSize.set(1536, 1536);
    key.shadow.camera.left = -28; key.shadow.camera.right = 28;
    key.shadow.camera.top = 24; key.shadow.camera.bottom = -24;
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x4c8fff, 2.5);
    rim.position.set(12, 10, -18);
    scene.add(rim);
    const mat = (color, roughness = .65, metalness = .05) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
    const blue = mat(0x1457d9, .36, .3);
    const darkBlue = mat(0x0b2d66, .42, .25);
    const white = mat(0xf1f4f8, .48, .12);
    const glass = new THREE.MeshStandardMaterial({ color: 0x142d45, roughness: .18, metalness: .38 });
    const rubber = mat(0x11151b, .94);
    const hub = mat(0x9da8b5, .32, .75);
    const chrome = mat(0xc5d0db, .25, .82);
    const roadMat = mat(0x252d38, .96);
    const groundMat = mat(0x101b29, 1);

    const ground = new THREE.Mesh(new THREE.PlaneGeometry(260, 260), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, -.11, -35);
    ground.receiveShadow = true;
    scene.add(ground);
    const road = new THREE.Mesh(new THREE.PlaneGeometry(17, 240), roadMat);
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, -.035, -42);
    road.receiveShadow = true;
    scene.add(road);

    const edgeMat = new THREE.MeshStandardMaterial({ color: 0xb8c4d0, roughness: .75 });
    for (const x of [-8.15, 8.15]) {
      const edge = new THREE.Mesh(new THREE.PlaneGeometry(.12, 240), edgeMat);
      edge.rotation.x = -Math.PI / 2;
      edge.position.set(x, -.012, -42);
      scene.add(edge);
    }
    const dashMat = new THREE.MeshBasicMaterial({ color: 0xd9e0e7 });
    const dashes = [];
    for (let z = -158; z < 80; z += 12) {
      const dash = new THREE.Mesh(new THREE.PlaneGeometry(.16, 5.4), dashMat);
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(0, -.008, z);
      scene.add(dash);
      dashes.push(dash);
    }

    // Repeating roadside reflectors and low guard rails make the road read as a real route.
    const roadside = [];
    const postMat = mat(0x8998a8, .55, .28);
    const reflectorMat = new THREE.MeshBasicMaterial({ color: 0xffd39a });
    for (let z = -150; z < 72; z += 18) {
      for (const side of [-1, 1]) {
        const post = new THREE.Group();
        post.position.set(side * 9.4, 0, z);
        const stem = new THREE.Mesh(new THREE.BoxGeometry(.12, 1.15, .12), postMat);
        stem.position.y = .57;
        stem.castShadow = true;
        post.add(stem);
        const reflector = new THREE.Mesh(new THREE.BoxGeometry(.14, .22, .055), reflectorMat);
        reflector.position.set(-side * .01, .9, -.075);
        post.add(reflector);
        scene.add(post);
        roadside.push(post);
      }
    }
    const railMat = mat(0x596a7d, .5, .45);
    for (const side of [-1, 1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(.14, .16, 220), railMat);
      rail.position.set(side * 9.35, .68, -42);
      rail.castShadow = true;
      scene.add(rail);
    }

    const truck = new THREE.Group();
    scene.add(truck);
    const box = (parent, material, size, pos) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
      mesh.position.set(...pos);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    };
    // The model's nose points along local +X; its world heading is set down the road.
    box(truck, white, [9.1, 3.25, 2.72], [-1.45, 2.55, 0]);
    box(truck, mat(0xd0d8e2, .6), [9.12, .12, 2.75], [-1.45, .94, 0]);
    box(truck, blue, [8.95, .13, 2.77], [-1.45, 1.12, 0]);
    for (const x of [-5.92, 3.02]) box(truck, chrome, [.08, 3.2, 2.78], [x, 2.55, 0]);
    box(truck, white, [.08, 3.1, 2.76], [3.12, 2.55, 0]);
    box(truck, blue, [2.95, 2.9, 2.68], [4.65, 2.35, 0]);
    box(truck, darkBlue, [2.55, .48, 2.72], [4.52, 1.12, 0]);
    box(truck, glass, [.12, 1.34, 2.38], [5.98, 2.76, 0]);
    box(truck, glass, [1.62, 1.22, .045], [4.55, 2.8, 1.35]);
    box(truck, glass, [1.62, 1.22, .045], [4.55, 2.8, -1.35]);
    box(truck, chrome, [.12, .12, 2.8], [6.13, 1.16, 0]);
    for (const z of [-1.47, 1.47]) {
      box(truck, darkBlue, [.16, .65, .14], [5.55, 3, z]);
      box(truck, glass, [.28, .22, .16], [5.58, 3.25, z * 1.04]);
      box(truck, mat(0xf4f7fa, .3), [.18, .22, .12], [6.12, 1.72, z * .78]);
      box(truck, mat(0xf2c86b, .35), [.16, .12, .12], [6.13, 1.45, z * .78]);
    }
    box(truck, mat(0x182330, .6), [.12, .82, 1.4], [6.16, 2, 0]);
    for (let y = 1.72; y < 2.35; y += .14) box(truck, chrome, [.035, .035, 1.18], [6.23, y, 0]);
    box(truck, chrome, [.32, .22, 1.9], [4, .78, 0]);
    box(truck, mat(0x1b2838, .7), [1.25, .48, .62], [2.35, .95, 0]);

    const wheels = [];
    for (const x of [-4.65, -2.45, 2.15, 5.05]) {
      for (const z of [-1.43, 1.43]) {
        const wheel = new THREE.Group();
        wheel.position.set(x, .79, z);
        truck.add(wheel);
        const tyre = new THREE.Mesh(new THREE.CylinderGeometry(.73, .73, .34, 32), rubber);
        tyre.rotation.x = Math.PI / 2;
        tyre.castShadow = true;
        wheel.add(tyre);
        const rim = new THREE.Mesh(new THREE.CylinderGeometry(.39, .39, .355, 24), hub);
        rim.rotation.x = Math.PI / 2;
        wheel.add(rim);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, .37, 20), chrome);
        cap.rotation.x = Math.PI / 2;
        wheel.add(cap);
        wheels.push(wheel);
      }
    }

    // A proper side livery: the brand mark plus the company name on both trailer sides.
    const brand = document.createElement("canvas");
    brand.width = 1200;
    brand.height = 300;
    const ctx = brand.getContext("2d");
    ctx.fillStyle = "#f7f9fc";
    ctx.fillRect(0, 0, brand.width, brand.height);
    ctx.fillStyle = "#1457d9";
    ctx.fillRect(34, 36, 220, 220);
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.moveTo(83, 88); ctx.lineTo(116, 88); ctx.lineTo(151, 184);
    ctx.lineTo(187, 88); ctx.lineTo(222, 88); ctx.lineTo(170, 210);
    ctx.lineTo(137, 210); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#1457d9";
    ctx.font = "800 108px Arial, sans-serif";
    ctx.fillText("VELOCITY", 292, 153);
    ctx.fillStyle = "#42566f";
    ctx.font = "700 43px Arial, sans-serif";
    ctx.letterSpacing = "10px";
    ctx.fillText("LOGISTICS GROUP", 300, 215);
    const texture = new THREE.CanvasTexture(brand);
    texture.colorSpace = THREE.SRGBColorSpace;
    const signMat = new THREE.MeshBasicMaterial({ map: texture });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(6.55, 1.64), signMat);
    sign.position.set(-1.5, 2.65, 1.371);
    truck.add(sign);
    const signBack = new THREE.Mesh(new THREE.PlaneGeometry(6.55, 1.64), signMat);
    signBack.position.set(-1.5, 2.65, -1.371);
    signBack.rotation.y = Math.PI;
    truck.add(signBack);

    const underShadow = new THREE.Mesh(new THREE.CircleGeometry(5.8, 56), new THREE.MeshBasicMaterial({ color: 0x020812, transparent: true, opacity: .42 }));
    underShadow.rotation.x = -Math.PI / 2;
    underShadow.scale.set(1.65, .55, 1);
    underShadow.position.y = .008;
    truck.add(underShadow);

    const clamp = v => Math.max(0, Math.min(1, v));
    const smooth = (a, b, v) => { const x = clamp((v - a) / (b - a)); return x * x * (3 - 2 * x); };
    const lerp = (a, b, t) => a + (b - a) * t;
    let target = 0, current = 0, raf = 0;
    const reducedMotion = reduced;
    const mobile = () => innerWidth < 760;
    const roadTravel = 48;

    function getProgress() {
      const rect = section.getBoundingClientRect();
      return clamp(-rect.top / Math.max(1, section.offsetHeight - innerHeight));
    }
    function resize() {
      const w = canvas.clientWidth || innerWidth;
      const h = canvas.clientHeight || innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      request();
    }
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    function draw(p) {
      const arrive = smooth(0, .13, p);
      const orbit = smooth(.12, .82, p);
      const transition = smooth(.78, 1, p);
      const heading = Math.PI / 2;
      const travel = p * roadTravel;
      truck.position.set(0, 0, -travel);
      truck.rotation.y = heading + Math.sin(orbit * Math.PI * 2) * .018;
      truck.position.y = Math.sin(p * Math.PI * 5) * .012;
      wheels.forEach(w => { w.rotation.x = -travel * .72; });

      // Road paint and roadside reflectors slide towards camera as the truck advances.
      for (let i = 0; i < dashes.length; i++) {
        const base = -158 + i * 12;
        dashes[i].position.z = ((base + travel * 1.15 + 158) % 238) - 158;
      }
      roadside.forEach((post, i) => {
        const base = -150 + Math.floor(i / 2) * 18;
        post.position.z = ((base + travel * 1.1 + 150) % 222) - 150;
      });

      const angle = lerp(-1.02, -1.02 + Math.PI * 1.68, orbit);
      const radius = lerp(19.5, 15.5, transition);
      const y = (mobile() ? 8.8 : 7.2) + Math.sin(orbit * Math.PI) * 1.7 - transition * 1.2;
      camera.position.set(
        truck.position.x + Math.sin(angle) * radius,
        y,
        truck.position.z + Math.cos(angle) * radius
      );
      const lookAhead = -travel - transition * 15;
      camera.lookAt(0, 2.1 - transition * .7, lookAhead);
      camera.fov = lerp(34, 30, transition);
      camera.updateProjectionMatrix();

      const reveal = smooth(.84, .985, p);
      section.style.setProperty("--copy-reveal", String(reveal));
      section.style.setProperty("--scene-exit", String(transition));
      section.classList.toggle("scene-complete", p > .985);
      canvas.style.opacity = String(1 - transition * .88);
      canvas.style.transform = `scale(${1 + transition * .055})`;
      canvas.style.transformOrigin = "center center";
      section.style.setProperty("--road-glow", String(transition));
      renderer.render(scene, camera);
    }

    function frame() {
      raf = 0;
      if (!reducedMotion) target = getProgress();
      current = reducedMotion ? 1 : lerp(current, target, .115);
      draw(current);
      if (!reducedMotion && Math.abs(target - current) > .00045) raf = requestAnimationFrame(frame);
    }
    function request() { if (!raf) raf = requestAnimationFrame(frame); }
    if (reducedMotion) {
      target = current = 1;
      draw(1);
      section.style.setProperty("--copy-reveal", "1");
    } else {
      window.addEventListener("scroll", request, { passive: true });
      window.addEventListener("resize", request, { passive: true });
      request();
    }
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) request();
      else if (raf) { cancelAnimationFrame(raf); raf = 0; }
    });
  } catch (error) {
    console.error("Velocity road scene failed:", error);
    section.classList.add("scene-failed");
    section.style.height = "100svh";
    section.style.setProperty("--copy-reveal", "1");
  }
}
