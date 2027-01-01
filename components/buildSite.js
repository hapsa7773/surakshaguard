export function buildSite(T, el, cfg) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  el.appendChild(renderer.domElement);

  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(28, 1, 0.1, 100);
  const hemi = new T.HemisphereLight(0xffffff, 0x27406b, 1.7);
  const sun = new T.DirectionalLight(0xfff1de, 2.1);
  sun.position.set(6, 10, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7 });
  sun.shadow.bias = -0.001;
  scene.add(hemi, sun);

  const world = new T.Group();
  scene.add(world);
  const mats = {};
  const mat = (c, extra) => (mats[c + JSON.stringify(extra || '')] ||= new T.MeshStandardMaterial({ color: c, roughness: 0.75, ...extra }));
  const add = (geo, m, x, y, z, parent = world) => {
    const o = new T.Mesh(geo, m);
    o.position.set(x, y, z);
    o.castShadow = o.receiveShadow = true;
    parent.add(o);
    return o;
  };
  const box = (w, h, d, c, x, y, z, parent) => add(new T.BoxGeometry(w, h, d), mat(c), x, y, z, parent);
  const cyl = (r1, r2, h, c, x, y, z, parent, seg = 20) => add(new T.CylinderGeometry(r1, r2, h, seg), mat(c), x, y, z, parent);
  const glass = mat(0x2f6fb5, { roughness: 0.25, metalness: 0.4, emissive: 0xffb866, emissiveIntensity: 0 });

  // Base slab and survey grid
  box(10, 0.3, 8, 0x17355f, 0, -0.15, 0);
  const grid = new T.GridHelper(8, 16, 0x3c639a, 0x29497a);
  grid.scale.x = 10 / 8;
  grid.position.y = 0.005;
  world.add(grid);
  box(1.3, 0.02, 2.4, 0x51709c, 0.7 + 0.7, 0.012, 2.8); // driveway

  // Boundary wall with a gate gap at the front
  const wall = (w, d, x, z) => { box(w, 0.34, d, 0xc8d4e6, x, 0.17, z); box(w, 0.04, d + 0.02, 0xe27012, x, 0.36, z); };
  wall(9.4, 0.08, 0, -3.65);
  wall(0.08, 7.3, -4.7, 0);
  wall(0.08, 7.3, 4.7, 0);
  wall(5.2, 0.08, -2.1, 3.65);
  wall(2.5, 0.08, 3.45, 3.65);
  box(0.5, 0.65, 0.5, 0xe9eef6, 0.25, 0.32, 3.55); // guard cabin
  box(0.62, 0.08, 0.62, 0x1767b7, 0.25, 0.69, 3.55);
  const barrier = box(1.55, 0.06, 0.06, 0xe27012, 0, 0.42, 3.65);
  barrier.position.x = 1.35;

  (cfg.b || []).forEach(([x, z, w, d, h]) => {
    box(w, h, d, 0xe9eef6, x, h / 2, z);
    box(w + 0.08, 0.08, d + 0.08, 0xffffff, x, h + 0.04, z);
    for (let y = 0.45; y < h - 0.15; y += 0.5) {
      add(new T.BoxGeometry(w + 0.015, 0.2, d * 0.86), glass, x, y, z);
      add(new T.BoxGeometry(w * 0.86, 0.2, d + 0.015), glass, x, y, z);
    }
    box(w * 0.25, 0.18, d * 0.25, 0xc8d4e6, x - w * 0.2, h + 0.17, z - d * 0.15);
  });
  (cfg.sawtooth || []).forEach(([x, z, w, d, h]) => {
    for (let i = 0; i < 4; i++) {
      const r = box(w / 4.4, 0.3, d, 0xb9c7dc, x - w / 2 + (i + 0.5) * (w / 4), h + 0.12, z);
      r.rotation.z = 0.5;
    }
  });
  (cfg.columns || []).forEach(([x, z]) => cyl(0.08, 0.08, 1.4, 0xffffff, x, 0.7, z));
  (cfg.chimneys || []).forEach(([x, z, h]) => { cyl(0.14, 0.2, h, 0xc8d4e6, x, h / 2, z); cyl(0.15, 0.15, 0.2, 0xe27012, x, h - 0.2, z); });
  (cfg.tanks || []).forEach(([x, z]) => cyl(0.38, 0.38, 0.8, 0xc8d4e6, x, 0.4, z));
  (cfg.houses || []).forEach(([x, z]) => {
    box(1, 0.6, 0.9, 0xe9eef6, x, 0.3, z);
    const roof = add(new T.ConeGeometry(0.8, 0.45, 4), mat(0xcf6a1c), x, 0.82, z);
    roof.rotation.y = Math.PI / 4;
  });
  (cfg.trees || []).forEach(([x, z]) => {
    cyl(0.04, 0.05, 0.3, 0x8a6a4e, x, 0.15, z);
    add(new T.IcosahedronGeometry(0.27, 1), mat(0x4f8c76, { flatShading: true }), x, 0.48, z);
  });
  const vehicle = (x, z, rot, van) => {
    const g = new T.Group();
    box(0.5, van ? 0.42 : 0.18, van ? 1.15 : 0.9, van ? 0xf4f6fa : 0x7e9cc6, 0, van ? 0.31 : 0.19, 0, g);
    box(0.46, van ? 0.24 : 0.16, van ? 0.35 : 0.45, 0x2f6fb5, 0, van ? 0.24 : 0.35, van ? 0.75 : -0.05, g);
    [-0.25, 0.25].forEach((sx) => [-0.3, 0.35].forEach((sz) => { const w = cyl(0.1, 0.1, 0.08, 0x0a1428, sx, 0.1, sz, g, 14); w.rotation.z = Math.PI / 2; }));
    g.position.set(x, 0, z);
    g.rotation.y = rot;
    world.add(g);
  };
  const vans = cfg.vans || [];
  vans.forEach(([x, z]) => vehicle(x, z, 0, true));
  (cfg.cars || []).filter(([x, z]) => !vans.some(([a, b]) => a === x && b === z)).forEach(([x, z, r]) => vehicle(x, z, r, false));
  if (cfg.pool) { const [x, z, w, d] = cfg.pool; box(w + 0.2, 0.08, d + 0.2, 0xe9eef6, x, 0.04, z); add(new T.BoxGeometry(w, 0.1, d), mat(0x49a6d9, { roughness: 0.15 }), x, 0.06, z); }
  if (cfg.stage) { const [x, z] = cfg.stage; [-1.9, 1.9].forEach((dx) => cyl(0.05, 0.05, 2, 0xc8d4e6, x + dx, 1, z - 0.3)); box(3.9, 0.12, 0.12, 0xc8d4e6, x, 2, z - 0.3); [-1.2, 0, 1.2].forEach((dx) => box(0.22, 0.2, 0.2, 0xe27012, x + dx, 1.84, z - 0.3)); }
  (cfg.barriers || []).forEach(([x, z], i) => box(i < 4 ? 0.9 : 0.06, 0.28, i < 4 ? 0.06 : 0.62, 0xc8d4e6, x, 0.14, z));
  if (cfg.crowd) for (let i = 0; i < 46; i++) { const x = -1.9 + (i % 10) * 0.42 + ((i * 7) % 5) * 0.03; const z = -0.9 + Math.floor(i / 10) * 0.42 + ((i * 3) % 4) * 0.04; cyl(0.06, 0.09, 0.26, 0x8ca5c9, x, 0.13, z, world, 10); add(new T.SphereGeometry(0.065, 10, 8), mat(0xc8d4e6), x, 0.33, z); }

  // Guard figures in company uniform: light blue shirt, dark trousers, peaked cap
  const guard = () => {
    const g = new T.Group();
    [-0.055, 0.055].forEach((x) => cyl(0.045, 0.04, 0.26, 0x101826, x, 0.13, 0, g, 10));
    cyl(0.12, 0.09, 0.28, 0x9cc8ef, 0, 0.4, 0, g, 14);
    add(new T.SphereGeometry(0.075, 16, 12), mat(0xc4906b), 0, 0.62, 0, g);
    cyl(0.085, 0.075, 0.05, 0x0a1f3f, 0, 0.69, 0, g, 16);
    box(0.09, 0.012, 0.06, 0x0a1f3f, 0, 0.67, 0.08, g);
    g.scale.setScalar(1.15);
    world.add(g);
    return g;
  };
  const ringGeo = new T.RingGeometry(0.26, 0.34, 32);
  const markers = cfg.posts.map(([x, z]) => {
    const g = guard();
    g.position.set(x, 0, z);
    const ring = new T.Mesh(ringGeo, new T.MeshBasicMaterial({ color: 0xff8a26, transparent: true, side: T.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.03, z);
    const beam = new T.Mesh(new T.CylinderGeometry(0.3, 0.3, 1.6, 24, 1, true), new T.MeshBasicMaterial({ color: 0xff8a26, transparent: true, opacity: 0.25, side: T.DoubleSide, depthWrite: false }));
    beam.position.set(x, 0.8, z);
    beam.visible = false;
    world.add(ring, beam);
    return { g, ring, beam };
  });

  // Patrol route just inside the wall
  const route = [[-4.3, -3.25], [4.3, -3.25], [4.3, 3.2], [-4.3, 3.2]].map(([x, z]) => new T.Vector3(x, 0.02, z));
  const line = new T.Line(new T.BufferGeometry().setFromPoints([...route, route[0]]), new T.LineDashedMaterial({ color: 0xff8a26, dashSize: 0.22, gapSize: 0.18 }));
  line.computeLineDistances();
  world.add(line);
  const patroller = guard();
  const lamp = new T.PointLight(0xffc27a, 0, 3, 1.5);
  lamp.position.set(0, 0.8, 0.35);
  patroller.add(lamp);
  const lengths = route.map((p, i) => p.distanceTo(route[(i + 1) % 4]));
  const total = lengths.reduce((a, b) => a + b, 0);
  const place = (d) => {
    d %= total;
    let i = 0;
    while (d > lengths[i]) d -= lengths[i++];
    const a = route[i], b = route[(i + 1) % 4];
    patroller.position.lerpVectors(a, b, d / lengths[i]);
    patroller.position.y = 0;
    patroller.rotation.y = Math.atan2(b.x - a.x, b.z - a.z);
  };

  let yaw = -0.6, target = -0.6, drag = null, raf = 0, visible = true, state = { active: -1, night: false };
  const draw = (t = 0) => {
    const s = t / 1000;
    if (!reduce && !drag) target += Math.sin(s * 0.25) * 0.0006;
    yaw += (target - yaw) * 0.08;
    world.rotation.y = yaw;
    place(reduce ? 3 : s * 0.75);
    markers.forEach((m, i) => {
      const on = i === state.active;
      const pulse = reduce ? 1 : 1 + Math.sin(s * 2.4 + i) * 0.1;
      m.ring.scale.setScalar(on ? 1.6 : pulse);
      m.beam.visible = on;
    });
    renderer.render(scene, camera);
  };
  const loop = (t) => { draw(t); raf = requestAnimationFrame(loop); };
  const run = () => {
    cancelAnimationFrame(raf);
    if (reduce) draw();
    else if (visible && !document.hidden) raf = requestAnimationFrame(loop);
  };
  const resize = () => {
    const w = el.clientWidth, h = el.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Pull back far enough for the 10 x 8 slab to fit at any aspect ratio
    const half = Math.tan((camera.fov * Math.PI) / 360);
    const dist = Math.max(6.1 / (half * camera.aspect), 4.4 / half);
    camera.position.set(0, dist * 0.62, dist * 0.785);
    camera.lookAt(0, 0.25, 0);
    camera.updateProjectionMatrix();
    draw(performance.now());
  };
  const ro = new ResizeObserver(resize);
  ro.observe(el);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
  io.observe(el);
  const vis = () => run();
  document.addEventListener('visibilitychange', vis);

  const cv = renderer.domElement;
  const down = (e) => { drag = { x: e.clientX, yaw: target }; cv.setPointerCapture(e.pointerId); };
  const move = (e) => { if (drag) { target = drag.yaw + (e.clientX - drag.x) * 0.008; if (reduce) { yaw = target; draw(); } } };
  const up = () => { drag = null; };
  cv.addEventListener('pointerdown', down);
  cv.addEventListener('pointermove', move);
  cv.addEventListener('pointerup', up);
  cv.addEventListener('pointercancel', up);

  resize();
  run();

  return {
    update(next) {
      state = next;
      hemi.intensity = next.night ? 0.45 : 1.7;
      sun.intensity = next.night ? 0.35 : 2.1;
      sun.color.set(next.night ? 0x8fb0ff : 0xfff1de);
      glass.emissiveIntensity = next.night ? 0.75 : 0;
      lamp.intensity = next.night ? 3 : 0;
      draw(performance.now());
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', vis);
      scene.traverse((o) => { o.geometry?.dispose(); if (o.material) [].concat(o.material).forEach((m) => m.dispose()); });
      renderer.dispose();
      renderer.forceContextLoss();
      cv.remove();
    },
  };
}
