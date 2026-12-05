import * as THREE from "three";
import { GLTFLoader } from "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js";

const canvas = document.getElementById("velocity-road-scene");
const section = document.querySelector(".cinematic-hero");
if (canvas && section) {
  try {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xc4ced0);
    scene.fog = new THREE.Fog(0xc4ced0, 48, 165);
    const camera = new THREE.PerspectiveCamera(34, 1, .1, 220);
    scene.add(new THREE.HemisphereLight(0xf4f5ee, 0x626b55, 2.35));
    scene.add(new THREE.AmbientLight(0xffffff, .42));
    const key = new THREE.DirectionalLight(0xfff0d8, 3.05);
    key.position.set(-12, 20, 14);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.left = -28; key.shadow.camera.right = 28;
    key.shadow.camera.top = 24; key.shadow.camera.bottom = -24;
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xffdfbd, 1.15);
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
    const roadMat = mat(0x34383b, .98);
    const groundMat = mat(0x68735a, 1);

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

    const edgeMat = new THREE.MeshStandardMaterial({ color: 0xe3e0d5, roughness: .82 });
    const roadEdges = [];
    for (const x of [-8.15, 8.15]) {
      const edge = new THREE.Mesh(new THREE.PlaneGeometry(.12, 240), edgeMat);
      edge.rotation.x = -Math.PI / 2;
      edge.position.set(x, -.012, -42);
      scene.add(edge);
      roadEdges.push(edge);
    }
    const dashMat = new THREE.MeshBasicMaterial({ color: 0xf0eee6 });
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
    const postMat = mat(0xaebdca, .48, .25);
    const reflectorMat = new THREE.MeshBasicMaterial({ color: 0xffd58a });
    const railMat = mat(0x71869b, .42, .42);
    const rails = [];
    const roadsideProps = [];
    for (let z = -150; z < 72; z += 18) {
      for (const side of [-1, 1]) {
        const post = new THREE.Group();
        post.position.set(side * 9.4, 0, z);
        const stem = new THREE.Mesh(new THREE.BoxGeometry(.14, 1.35, .14), postMat);
        stem.position.y = .67;
        stem.castShadow = true;
        post.add(stem);
        const reflector = new THREE.Mesh(new THREE.BoxGeometry(.2, .28, .07), reflectorMat);
        reflector.position.set(-side * .01, 1.05, -.09);
        post.add(reflector);
        scene.add(post);
        roadside.push(post);
      }
    }
    // Give the road a readable horizon: trees, hedges, light poles, signs and distant depots.
    const trunkMat = mat(0x70543a, .98);
    const leafMats = [mat(0x42613d, .98), mat(0x5d7544, .98), mat(0x304d35, .98)];
    const foliage = [];
    const lampMat = mat(0x9aa9b8, .42, .35);
    const signFace = mat(0x315b43, .65, .04);
    for (let z = -138; z <= 60; z += 22) {
      for (const side of [-1, 1]) {
        const group = new THREE.Group();
        group.position.set(side * (11.8 + (Math.abs(z / 22) % 3) * 1.25), 0, z);
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.13, .2, 2.5, 8), trunkMat);
        trunk.position.y = 1.25;
        trunk.castShadow = true;
        group.add(trunk);
        for (let tier = 0; tier < 3; tier++) {
          const crown = new THREE.Mesh(new THREE.ConeGeometry(1.15 - tier * .19, 1.8, 9), leafMats[(tier + (side > 0 ? 1 : 0)) % leafMats.length]);
          crown.position.set(0, 2.7 + tier * .78, 0);
          crown.castShadow = true;
          group.add(crown);
        }
        const hedge = new THREE.Mesh(new THREE.SphereGeometry(1.05, 10, 8), leafMats[1]);
        hedge.scale.set(1.55, .48, .8);
        hedge.position.set(-side * 1.3, .65, 1.4);
        group.add(hedge);
        scene.add(group);
        foliage.push(group);
      }
    }
    const lamps = [];
    for (let z = -132; z <= 60; z += 48) {
      for (const side of [-1, 1]) {
        const lamp = new THREE.Group();
        lamp.position.set(side * 10.8, 0, z);
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(.07, .1, 7.2, 10), lampMat);
        pole.position.y = 3.6;
        lamp.add(pole);
        const arm = new THREE.Mesh(new THREE.BoxGeometry(1.35, .09, .12), lampMat);
        arm.position.set(-side * .58, 7.05, 0);
        lamp.add(arm);
        const head = new THREE.Mesh(new THREE.BoxGeometry(.42, .16, .32), mat(0xe7f0ff, .3, .15));
        head.position.set(-side * 1.1, 6.98, 0);
        lamp.add(head);
        scene.add(lamp);
        lamps.push(lamp);
      }
    }
    const roadSigns = [];
    for (const z of [-96, -12, 72]) {
      for (const side of [-1, 1]) {
        const signGroup = new THREE.Group();
        signGroup.position.set(side * 10.6, 0, z);
        const post = new THREE.Mesh(new THREE.BoxGeometry(.13, 3.3, .13), lampMat);
        post.position.y = 1.65;
        signGroup.add(post);
        const face = new THREE.Mesh(new THREE.BoxGeometry(.16, 1.25, 2.7), signFace);
        face.position.set(0, 3.15, 0);
        signGroup.add(face);
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(.18, .1, 2.3), mat(0xf4f7fb, .5));
        stripe.position.set(.02, 3.2, 0);
        signGroup.add(stripe);
        scene.add(signGroup);
        roadSigns.push(signGroup);
      }
    }
    const depots = [];
    for (const z of [-110, -35, 40]) {
      for (const side of [-1, 1]) {
        const depot = new THREE.Group();
        depot.position.set(side * 18.5, 0, z);
        const building = new THREE.Mesh(new THREE.BoxGeometry(10, 6.5, 15), mat(0xb8b7ae, .92));
        building.position.y = 3.25;
        depot.add(building);
        const roof = new THREE.Mesh(new THREE.BoxGeometry(10.6, .45, 15.6), mat(0x666b6c, .82, .08));
        roof.position.y = 6.7;
        depot.add(roof);
        for (let bay = -1; bay <= 1; bay++) {
          const door = new THREE.Mesh(new THREE.BoxGeometry(.08, 3.4, 2.25), mat(0x777c7d, .82));
          door.position.set(5.05, 2.05, bay * 4.2);
          depot.add(door);
        }
        scene.add(depot);
        depots.push(depot);
      }
    }
    for (const side of [-1, 1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(.16, .2, 220), railMat);
      rail.position.set(side * 9.35, .68, -42);
      rail.castShadow = true;
      scene.add(rail);
      rails.push(rail);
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
    box(truck, mat(0xd5d9dc, .72, .08), [8.95, .13, 2.77], [-1.45, 1.12, 0]);
    for (const x of [-5.92, 3.02]) box(truck, chrome, [.08, 3.2, 2.78], [x, 2.55, 0]);
    box(truck, white, [.08, 3.1, 2.76], [3.12, 2.55, 0]);
    box(truck, white, [2.95, 2.9, 2.68], [4.65, 2.35, 0]);
    box(truck, darkBlue, [2.55, .48, 2.72], [4.52, 1.12, 0]);
    // Panoramic split windshield with a deep frame, realistic lower cowl and wipers.
    box(truck, glass, [.12, 1.34, 2.38], [5.98, 2.76, 0]);
    box(truck, darkBlue, [.15, .075, 2.48], [6.055, 3.45, 0]);
    box(truck, darkBlue, [.15, .075, 2.48], [6.055, 2.08, 0]);
    box(truck, chrome, [.16, 1.28, .055], [6.06, 2.76, 0]);
    for (const z of [-1.47, 1.47]) {
      box(truck, darkBlue, [.16, .65, .14], [5.55, 3, z]);
      box(truck, glass, [.28, .22, .16], [5.58, 3.25, z * 1.04]);
    }
    // Front fascia: sculpted grille, centered Velocity badge, bumper and lower air intake.
    box(truck, darkBlue, [.14, .76, 1.34], [6.13, 2.02, 0]);
    box(truck, mat(0x26394f, .42, .48), [.035, .58, 1.12], [6.215, 2.02, 0]);
    for (let y = 1.78; y <= 2.26; y += .08) {
      box(truck, chrome, [.045, .025, 1.08], [6.245, y, 0]);
    }
    box(truck, blue, [.055, .28, .42], [6.27, 2.02, 0]);
    box(truck, white, [.06, .17, .24], [6.31, 2.02, 0]);
    box(truck, darkBlue, [.13, .35, 1.62], [6.14, 1.35, 0]);
    for (const z of [-.91, .91]) {
      // Modern stacked LED headlamp units with a bright DRL signature.
      box(truck, darkBlue, [.18, .56, .48], [6.12, 1.78, z]);
      box(truck, mat(0xeaf4ff, .22, .25), [.08, .28, .34], [6.225, 1.86, z]);
      box(truck, mat(0x9bc2ff, .2, .25), [.085, .055, .37], [6.23, 1.61, z]);
      box(truck, mat(0xf2c86b, .28), [.08, .12, .18], [6.23, 1.42, z]);
    }
    // Broad two-stage bumper, corner caps and recovery points.
    box(truck, darkBlue, [.42, .28, 2.82], [6.05, .91, 0]);
    box(truck, chrome, [.16, .11, 2.58], [6.28, .98, 0]);
    for (const z of [-1.2, 1.2]) {
      box(truck, white, [.22, .25, .34], [6.19, .91, z]);
      box(truck, chrome, [.12, .13, .12], [6.32, .72, z]);
    }
    // Wipers sit against the lower edge of the windscreen.
    for (const z of [-.62, .62]) {
      const wiper = box(truck, mat(0x101b29, .55), [.035, .035, .7], [6.07, 2.12, z]);
      wiper.rotation.x = z < 0 ? -.18 : .18;
    }
    box(truck, chrome, [.32, .22, 1.9], [4, .78, 0]);
    box(truck, mat(0x1b2838, .7), [1.25, .48, .62], [2.35, .95, 0]);

    // Refined modern tractor cab: roof cap, aerodynamic visor, side steps and mirrors.
    box(truck, white, [1.95, .22, 2.56], [4.55, 3.86, 0]);
    box(truck, darkBlue, [1.35, .13, 2.58], [5.02, 3.97, 0]);
    box(truck, white, [.5, .13, 2.62], [5.65, 1.5, 0]);
    for (const side of [-1, 1]) {
      box(truck, chrome, [1.05, .13, .16], [4.2, 1.04, side * 1.42]);
      box(truck, darkBlue, [.16, .62, .16], [4.05, 1.35, side * 1.42]);
      box(truck, chrome, [.12, .12, .12], [5.45, 3.05, side * 1.55]);
      const mirrorArm = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .52, 8), chrome);
      mirrorArm.rotation.z = Math.PI / 2;
      mirrorArm.position.set(5.55, 2.94, side * 1.52);
      truck.add(mirrorArm);
      box(truck, darkBlue, [.2, .38, .12], [5.78, 2.98, side * 1.68]);
      box(truck, mat(0x17283d, .5), [.08, .12, .48], [3.7, 2.5, side * 1.39]);
      box(truck, mat(0xdce8f4, .35), [.12, .12, .42], [5.95, 1.55, side * 1.42]);
    }
    // Trailer seams, lower reflective tape and chassis details.
    for (let x = -5.55; x <= 2.75; x += 1.05) {
      box(truck, mat(0xd7e0ea, .65), [.025, 3.08, .025], [x, 2.55, 1.374]);
      box(truck, mat(0xd7e0ea, .65), [.025, 3.08, .025], [x, 2.55, -1.374]);
    }
    for (const side of [-1, 1]) {
      box(truck, mat(0xf0c65b, .4), [8.5, .09, .035], [-1.45, 1.35, side * 1.39]);
      box(truck, darkBlue, [8.2, .18, .16], [-1.45, .82, side * 1.3]);
      for (const x of [-5.1, -3.9, -2.7, -1.5, -.3, .9, 2.1]) {
        box(truck, chrome, [.035, .32, .035], [x, .91, side * 1.4]);
      }
    }
    // Exhaust stack behind the cab and rear mud flaps.
    for (const side of [-1, 1]) {
      const stack = new THREE.Mesh(new THREE.CylinderGeometry(.085, .11, 1.15, 12), chrome);
      stack.position.set(3.15, 2.2, side * 1.12);
      truck.add(stack);
      box(truck, darkBlue, [.22, .48, .08], [-5.5, .78, side * 1.45]);
    }

    const wheels = [];
    const treadMat = mat(0x080d13, .98);
    const boltMat = mat(0xd8e0e8, .3, .8);
    for (const x of [-4.65, -2.45, 2.15, 5.05]) {
      for (const side of [-1, 1]) {
        const tyreOffsets = x === 5.05 ? [side * 1.43] : [side * 1.18, side * 1.52];
        for (const z of tyreOffsets) {
          const wheel = new THREE.Group();
          wheel.position.set(x, .79, z);
          truck.add(wheel);
          const tyre = new THREE.Mesh(new THREE.CylinderGeometry(.72, .72, .29, 48), rubber);
          tyre.rotation.x = Math.PI / 2;
          tyre.castShadow = true;
          tyre.receiveShadow = true;
          wheel.add(tyre);
          // Fine circumferential shoulder grooves and a raised sidewall ring.
          for (const radius of [.61, .68]) {
            const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, .018, 6, 48), treadMat);
            ring.position.z = side * .145;
            wheel.add(ring);
          }
          const rim = new THREE.Mesh(new THREE.CylinderGeometry(.405, .405, .075, 32), hub);
          rim.rotation.x = Math.PI / 2;
          rim.position.z = side * .17;
          wheel.add(rim);
          const inset = new THREE.Mesh(new THREE.CylinderGeometry(.29, .29, .082, 32), darkBlue);
          inset.rotation.x = Math.PI / 2;
          inset.position.z = side * .19;
          wheel.add(inset);
          const cap = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .09, 24), chrome);
          cap.rotation.x = Math.PI / 2;
          cap.position.z = side * .205;
          wheel.add(cap);
          for (let bolt = 0; bolt < 8; bolt++) {
            const a = bolt / 8 * Math.PI * 2;
            const lug = new THREE.Mesh(new THREE.SphereGeometry(.035, 8, 8), boltMat);
            lug.position.set(Math.cos(a) * .32, Math.sin(a) * .32, side * .218);
            wheel.add(lug);
          }
          wheels.push(wheel);
        }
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
    ctx.beginPath();
    ctx.roundRect(34, 36, 220, 220, 28);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.moveTo(76, 82); ctx.lineTo(111, 82); ctx.lineTo(145, 177);
    ctx.lineTo(180, 82); ctx.lineTo(216, 82); ctx.lineTo(165, 213);
    ctx.lineTo(130, 213); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#9bc2ff";
    ctx.beginPath();
    ctx.moveTo(163, 82); ctx.lineTo(202, 82); ctx.lineTo(159, 145);
    ctx.lineTo(126, 145); ctx.closePath();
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

    // Replace the block-built placeholder with a detailed CC0 semi-truck model.
    // The procedural truck remains as a fallback until the GLB has loaded successfully.
    const modelRoot = new THREE.Group();
    const modelLoader = new GLTFLoader();
    modelLoader.load(
      "https://tevy.dev/models/semi-truck/v1/lod0.glb",
      (gltf) => {
        const model = gltf.scene;
        model.updateMatrixWorld(true);
        model.traverse((node) => {
          if (!node.isMesh) return;
          node.castShadow = true;
          node.receiveShadow = true;
          const materials = Array.isArray(node.material) ? node.material : [node.material];
          for (const material of materials) {
            if (!material) continue;
            if ("roughness" in material) material.roughness = Math.max(material.roughness ?? 0, .38);
            if ("metalness" in material) material.metalness = Math.min(material.metalness ?? 0, .55);
            if ("envMapIntensity" in material) material.envMapIntensity = .7;
            material.needsUpdate = true;
          }
        });
        const bounds = new THREE.Box3().setFromObject(model);
        const center = bounds.getCenter(new THREE.Vector3());
        const scale = .72;
        model.scale.setScalar(scale);
        model.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale);
        modelRoot.add(model);
        // Turn the tractor nose down the road toward the camera's final front view.
        modelRoot.rotation.y = Math.PI;

        // Apply the Velocity identity to both trailer sides without altering the source model.
        const decalMaterial = new THREE.MeshBasicMaterial({
          map: texture, transparent: true, side: THREE.DoubleSide,
          toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2
        });
        for (const side of [-1, 1]) {
          const decal = new THREE.Mesh(new THREE.PlaneGeometry(8, 2), decalMaterial);
          decal.position.set(side * 1.205, 2.12, 2.55);
          decal.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
          modelRoot.add(decal);
        }

        // Keep the loaded model in the existing animated truck rig.
        truck.children.forEach((child) => { child.visible = false; });
        truck.add(modelRoot);
        modelRoot.visible = true;
        console.info("Velocity detailed truck model loaded");
      },
      undefined,
      (error) => console.warn("Detailed truck model unavailable; using built-in fallback.", error)
    );

    const underShadow = new THREE.Mesh(new THREE.CircleGeometry(5.8, 56), new THREE.MeshBasicMaterial({ color: 0x020812, transparent: true, opacity: .42 }));
    underShadow.rotation.x = -Math.PI / 2;
    underShadow.scale.set(1.65, .55, 1);
    underShadow.position.y = .008;
    truck.add(underShadow);

    const clamp = v => Math.max(0, Math.min(1, v));
    const smooth = (a, b, v) => { const x = clamp((v - a) / (b - a)); return x * x * (3 - 2 * x); };
    const lerp = (a, b, t) => a + (b - a) * t;
    let target = 0, current = 0, raf = 0, elapsed = 0, lastFrame = 0;
    const reducedMotion = reduced;
    const mobile = () => innerWidth < 760;
    const roadTravel = 48;
    const cruiseSpeed = 2.15;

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

    function draw(p, time = 0) {
      const orbit = smooth(.12, .82, p);
      const transition = smooth(.78, 1, p);
      const heading = Math.PI / 2;
      // Scroll controls the camera story; a steady cruise continues even when scrolling stops.
      const travel = p * roadTravel + time * cruiseSpeed;
      truck.position.set(0, 0, -travel);
      truck.rotation.y = heading + Math.sin(orbit * Math.PI * 2) * .018;
      truck.position.y = Math.sin(p * Math.PI * 5) * .012;
      // Axles run across local Z, so the wheels must rotate around Z to roll forward.
      const wheelSpin = -travel / .72;
      wheels.forEach(w => { w.rotation.z = wheelSpin; });

      // Road paint and roadside reflectors slide towards camera as the truck advances.
      road.position.z = -travel - 42;
      ground.position.z = -travel - 35;
      roadEdges.forEach(edge => { edge.position.z = -travel - 42; });
      rails.forEach(rail => { rail.position.z = -travel - 42; });
      scene.children.forEach(child => {
        if (child.userData.followsRoad) child.position.z = -travel + child.userData.offset;
      });
      for (let i = 0; i < dashes.length; i++) {
        const base = -158 + i * 12;
        dashes[i].position.z = -travel + ((base + travel + 158) % 238) - 158;
      }
      roadside.forEach((post, i) => {
        const base = -150 + Math.floor(i / 2) * 18;
        post.position.z = -travel + ((base + travel + 150) % 222) - 150;
      });
      foliage.forEach((item, i) => {
        const base = -138 + Math.floor(i / 2) * 22;
        item.position.z = -travel + ((base + travel + 138) % 198) - 138;
      });
      lamps.forEach((item, i) => {
        const base = -132 + Math.floor(i / 2) * 48;
        item.position.z = -travel + ((base + travel + 132) % 192) - 132;
      });
      roadSigns.forEach((item, i) => {
        const base = [-96, -12, 72][Math.floor(i / 2)];
        item.position.z = -travel + ((base + travel + 96) % 168) - 96;
      });
      depots.forEach((item, i) => {
        const base = [-110, -35, 40][Math.floor(i / 2)];
        item.position.z = -travel + ((base + travel + 110) % 150) - 110;
      });

      // Finish squarely in front of the cab and hold that composed hero angle.
      const angle = lerp(-1.02, Math.PI, orbit);
      const radius = mobile() ? lerp(15.5, 14.5, transition) : lerp(18, 16.5, transition);
      const y = (mobile() ? 7.2 : 7.6) + Math.sin(orbit * Math.PI) * 1.1 - transition * .35;
      camera.position.set(
        truck.position.x + Math.sin(angle) * radius,
        y,
        truck.position.z + Math.cos(angle) * radius
      );
      const lookAhead = -travel - transition * 3.8;
      camera.lookAt(0, 2.15 - transition * .15, lookAhead);
      camera.fov = mobile() ? lerp(49, 51, transition) : lerp(41, 43, transition);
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

    function frame(now = performance.now()) {
      raf = 0;
      if (!reducedMotion) {
        target = getProgress();
        if (lastFrame) elapsed += Math.min((now - lastFrame) / 1000, .05);
        lastFrame = now;
      }
      current = reducedMotion ? 1 : lerp(current, target, .115);
      draw(current, reducedMotion ? 0 : elapsed);
      // Keep the truck, wheels and passing roadside scenery in motion continuously.
      if (!reducedMotion) raf = requestAnimationFrame(frame);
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
