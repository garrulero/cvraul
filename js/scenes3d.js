/**
 * ============================================================================
 *  SCENES3D.JS — 2 escenas 3D nítidas estilo Sums Lab (Hero + Proyectos)
 *  Encuadradas en sus propios contenedores sin tapar texto + fallback 2D.
 * ============================================================================
 */

let THREE = null;
let RoundedBoxGeometry = null;
let RoomEnvironment = null;

async function loadThree() {
  if (THREE) return true;
  try {
    const [threeMod, rbMod, envMod] = await Promise.all([
      import("three"),
      import("three/addons/geometries/RoundedBoxGeometry.js"),
      import("three/addons/environments/RoomEnvironment.js"),
    ]);
    THREE = threeMod;
    RoundedBoxGeometry = rbMod.RoundedBoxGeometry;
    RoomEnvironment = envMod.RoomEnvironment;
    return true;
  } catch {
    return false;
  }
}

function renderIsoFallback(canvas, dark = false) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  function drawCube(cx, cy, s, acc = false) {
    const dx = s * 0.866;
    const dy = s * 0.5;
    const top = acc ? "#1EA3C4" : dark ? "#454441" : "#F5F3EE";
    const left = acc ? "#0D7490" : dark ? "#353431" : "#DDDAD2";
    const right = acc ? "#09546A" : dark ? "#2C2B29" : "#CFCBC2";
    const st = acc ? "#2BB3D6" : dark ? "rgba(230,228,221,0.22)" : "rgba(39,38,37,0.18)";

    ctx.strokeStyle = st;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx, cy - s);
    ctx.lineTo(cx + dx, cy - dy);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx - dx, cy - dy);
    ctx.closePath();
    ctx.fillStyle = top;
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx - dx, cy - dy);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx, cy + s);
    ctx.lineTo(cx - dx, cy + dy);
    ctx.closePath();
    ctx.fillStyle = left;
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx + dx, cy - dy);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx, cy + s);
    ctx.lineTo(cx + dx, cy + dy);
    ctx.closePath();
    ctx.fillStyle = right;
    ctx.fill();
    ctx.stroke();
  }

  const paint = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || 420;
    const h = canvas.clientHeight || 340;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const cx = w * 0.5;
    const cy = h * 0.54;
    const s = 26;
    for (let z = -1; z <= 1; z++) {
      for (let x = -1; x <= 1; x++) {
        const px = cx + (x - z) * s * 0.95;
        const py = cy + (x + z) * s * 0.55;
        const isAcc = x === 0 && z === 0;
        drawCube(px, py + (isAcc ? -28 : 0), s * 0.84, isAcc);
      }
    }
  };
  paint();
  window.addEventListener("resize", paint);
}

function createBaseScene(canvas, { fov = 32, dark = false } = {}) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 100);

  const key = new THREE.DirectionalLight(0xfffdf8, 1.4);
  key.position.set(6, 9, 8);
  scene.add(key);

  const fill = new THREE.DirectionalLight(dark ? 0x7dd3fc : 0xdad6ce, dark ? 0.5 : 0.65);
  fill.position.set(-7, -3, 5);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0x22a7c7, dark ? 0.65 : 0.28);
  rim.position.set(0, 6, -8);
  scene.add(rim);

  const mats = {
    light: new THREE.MeshStandardMaterial({ color: 0xf4f2ec, roughness: 0.46, metalness: 0.04 }),
    lightSoft: new THREE.MeshStandardMaterial({ color: 0xe4e1d9, roughness: 0.54, metalness: 0.02 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x3b3a38, roughness: 0.46, metalness: 0.12 }),
    darkLight: new THREE.MeshStandardMaterial({ color: 0xd8d5ce, roughness: 0.44, metalness: 0.05 }),
    accent: new THREE.MeshStandardMaterial({
      color: dark ? 0x1689a8 : 0x0d7490,
      roughness: 0.34,
      metalness: 0.1,
      emissive: 0x062c3b,
      emissiveIntensity: dark ? 0.5 : 0.35,
    }),
    edgeAcc: new THREE.LineBasicMaterial({ color: dark ? 0x2bb3d6 : 0x0d7490, transparent: true, opacity: 0.9 }),
    edgeSubtle: new THREE.LineBasicMaterial({
      color: dark ? 0xe6e4dd : 0x272625,
      transparent: true,
      opacity: dark ? 0.14 : 0.11,
    }),
  };

  const resize = () => {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener("resize", resize);

  let visible = true;
  const io = new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? true;
  }, { rootMargin: "100px" });
  io.observe(canvas);

  return { renderer, scene, camera, mats, isVisible: () => visible };
}

function makeRoundedCube(size, radius, mat, edgeMat) {
  const geo = new RoundedBoxGeometry(size, size, size, 4, radius);
  const mesh = new THREE.Mesh(geo, mat);
  if (edgeMat) {
    const wire = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(size * 1.005, size * 1.005, size * 1.005)),
      edgeMat
    );
    mesh.add(wire);
  }
  return mesh;
}

export async function initAll3DScenes({ cvData, onAimUpdate }) {
  const heroCanvas = document.getElementById("hero3dCanvas");
  const archCanvas = document.getElementById("arch3dCanvas");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ok = !reduced && (await loadThree());

  const controllers = { setArchMode: () => {} };

  if (!ok) {
    if (heroCanvas) renderIsoFallback(heroCanvas, false);
    if (archCanvas) renderIsoFallback(archCanvas, true);
    return controllers;
  }

  /* ── 1. HERO 3D (Escultura centrada en la caja derecha del Hero) ──────── */
  if (heroCanvas) {
    const ctx = createBaseScene(heroCanvas, { fov: 30, dark: false });
    if (!ctx) {
      renderIsoFallback(heroCanvas, false);
    } else {
      const { renderer, scene, camera, mats, isVisible } = ctx;
      camera.position.set(4.9, 3.8, 5.8);
      camera.lookAt(0, 0, 0);

      const root = new THREE.Group();
      scene.add(root);

      const cubes = [];
      const tags = cvData.hero.cubeTags;
      let idx = 0;

      // Bloque 3×3×2 centrado limpio + cubos satélite conectados por hilo naranja
      for (let x = -1; x <= 1; x++) {
        for (let y = -1; y <= 1; y++) {
          for (let z = 0; z <= 1; z++) {
            if (x === -1 && y === 1 && z === 1) continue;
            const isAcc = (x === 0 && y === 0 && z === 1) || (x === 1 && y === 1 && z === 0);
            const m = makeRoundedCube(
              0.72,
              0.11,
              isAcc ? mats.accent : (x + y + z) % 2 === 0 ? mats.light : mats.lightSoft,
              isAcc ? mats.edgeAcc : mats.edgeSubtle
            );
            const bx = x * 0.84;
            const by = y * 0.84;
            const bz = (z - 0.5) * 0.84;
            m.position.set(bx, by, bz);
            m.userData = { base: new THREE.Vector3(bx, by, bz), phase: idx * 0.5, tag: tags[idx % tags.length] };
            root.add(m);
            cubes.push(m);
            idx++;
          }
        }
      }

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2(-9, -9);
      let targetRotY = 0;
      let targetRotX = 0;
      let hovered = null;

      heroCanvas.addEventListener("pointermove", (e) => {
        const rect = heroCanvas.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        targetRotY = pointer.x * 0.35;
        targetRotX = -pointer.y * 0.22;
      });
      heroCanvas.addEventListener("pointerleave", () => {
        pointer.set(-9, -9);
        hovered = null;
        onAimUpdate(null);
      });

      const tmp = new THREE.Vector3();
      const clock = new THREE.Clock();

      const loopHero = () => {
        requestAnimationFrame(loopHero);
        if (!isVisible()) return;
        const t = clock.getElapsedTime();

        root.rotation.y += (t * 0.18 + targetRotY - root.rotation.y) * 0.05;
        root.rotation.x += (targetRotX - root.rotation.x) * 0.06;

        for (const c of cubes) {
          c.position.y = c.userData.base.y + Math.sin(t * 1.05 + c.userData.phase) * 0.05;
          const sc = c === hovered ? 1.13 : 1.0;
          c.scale.lerp(new THREE.Vector3(sc, sc, sc), 0.14);
        }

        if (pointer.x > -2) {
          raycaster.setFromCamera(pointer, camera);
          const hits = raycaster.intersectObjects(cubes, false);
          hovered = hits[0]?.object || null;
          if (hovered) {
            hovered.getWorldPosition(tmp);
            tmp.project(camera);
            const rect = heroCanvas.getBoundingClientRect();
            onAimUpdate({
              x: rect.left + (tmp.x * 0.5 + 0.5) * rect.width,
              y: rect.top + (-tmp.y * 0.5 + 0.5) * rect.height,
              k: hovered.userData.tag.tag,
              v: hovered.userData.tag.sub,
            });
          } else {
            onAimUpdate(null);
          }
        }
        renderer.render(scene, camera);
      };
      loopHero();
    }
  }

  /* ── 2. PROYECTOS 3D (Escultura oscura que muta según proyecto activo) ── */
  if (archCanvas) {
    const ctx = createBaseScene(archCanvas, { fov: 30, dark: true });
    if (!ctx) {
      renderIsoFallback(archCanvas, true);
    } else {
      const { renderer, scene, camera, mats, isVisible } = ctx;
      camera.position.set(5.2, 4.2, 6.0);
      camera.lookAt(0, 0, 0);

      const root = new THREE.Group();
      scene.add(root);

      const cubes = [];
      for (let i = 0; i < 16; i++) {
        const isHero = i === 10;
        const m = makeRoundedCube(
          0.64,
          0.1,
          isHero ? mats.accent : i % 3 === 0 ? mats.darkLight : mats.dark,
          isHero ? mats.edgeAcc : mats.edgeSubtle
        );
        root.add(m);
        cubes.push(m);
      }

      const bridgeLine = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-1.3, 0, 0), new THREE.Vector3(1.3, 0, 0)]),
        new THREE.LineBasicMaterial({ color: 0x2bb3d6, transparent: true, opacity: 0 })
      );
      root.add(bridgeLine);

      const tetherLine = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0.42, -0.2, 0.42), new THREE.Vector3(0.42, 1.85, 0.42)]),
        new THREE.LineBasicMaterial({ color: 0x2bb3d6, transparent: true, opacity: 0 })
      );
      root.add(tetherLine);

      const layouts = { node: [], edge: [], time: [], source: [] };
      for (let i = 0; i < 16; i++) {
        const nx = (i % 2) - 0.5;
        const ny = (Math.floor(i / 4) % 2) - 0.5;
        const nz = (Math.floor(i / 2) % 2) - 0.5;
        const layer = Math.floor(i / 8);
        layouts.node.push(new THREE.Vector3((nx + (layer ? 1.15 : -1.15)) * 0.78, ny * 0.78, nz * 0.78));

        const side = i < 8 ? -1.5 : 1.5;
        const k = i % 8;
        layouts.edge.push(
          new THREE.Vector3(side + ((k % 2) - 0.5) * 0.74, (Math.floor(k / 2) % 2 - 0.5) * 0.74, (Math.floor(k / 4) - 0.5) * 0.74)
        );

        const slice = Math.floor(i / 4);
        const sidx = i % 4;
        layouts.time.push(new THREE.Vector3(((sidx % 2) - 0.5) * 0.85, (slice - 1.5) * 0.88, (Math.floor(sidx / 2) - 0.5) * 0.85));

        const sx = (i % 4 - 1.5) * 0.82;
        const sz = (Math.floor(i / 4) - 1.5) * 0.82;
        layouts.source.push(new THREE.Vector3(sx, i === 10 ? 1.85 : -0.2, sz));
      }

      let currentMode = "node";
      controllers.setArchMode = (mode) => {
        if (layouts[mode]) currentMode = mode;
      };

      const clock = new THREE.Clock();
      const loopArch = () => {
        requestAnimationFrame(loopArch);
        if (!isVisible()) return;
        const t = clock.getElapsedTime();

        root.rotation.y = t * 0.24;
        const targets = layouts[currentMode];
        cubes.forEach((c, i) => {
          c.position.lerp(targets[i], 0.09);
        });

        bridgeLine.material.opacity += ((currentMode === "edge" ? 0.95 : 0) - bridgeLine.material.opacity) * 0.1;
        tetherLine.material.opacity += ((currentMode === "source" ? 0.95 : 0) - tetherLine.material.opacity) * 0.1;

        renderer.render(scene, camera);
      };
      loopArch();
    }
  }

  return controllers;
}
