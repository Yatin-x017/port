import * as THREE from 'three';

// Hero WebGL scene: wireframe icosahedron core + particle field,
// reactive to mouse and scroll. Falls back gracefully without WebGL.
export function initScene(reduced) {
  const canvas = document.getElementById('webgl');
  if (!canvas) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    // No WebGL: hide the canvas, the typographic hero still carries the page
    canvas.remove();
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 100);
  camera.position.z = 7;

  const accent = new THREE.Color('#c8ff00');

  // Core group: outer wireframe + dark inner solid + inner wireframe
  const group = new THREE.Group();
  const outer = new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.2, 1),
    new THREE.MeshBasicMaterial({ color: accent, wireframe: true, transparent: true, opacity: 0.35 })
  );
  const inner = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.4, 0),
    new THREE.MeshBasicMaterial({ color: 0x101010 })
  );
  const innerWire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.41, 0),
    new THREE.MeshBasicMaterial({ color: accent, wireframe: true, transparent: true, opacity: 0.6 })
  );
  group.add(outer, inner, innerWire);
  scene.add(group);

  // Particle field
  const count = 500;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i++) positions[i] = (Math.random() - 0.5) * 16;
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const points = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({ color: 0xf2f2f0, size: 0.02, transparent: true, opacity: 0.5 })
  );
  scene.add(points);

  const mouse = { x: 0, y: 0 };
  window.addEventListener('pointermove', (e) => {
    mouse.x = (e.clientX / innerWidth - 0.5) * 2;
    mouse.y = (e.clientY / innerHeight - 0.5) * 2;
  });

  const resize = () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); // cap DPR for perf
  };
  resize();
  window.addEventListener('resize', resize);

  const clock = new THREE.Clock();
  let running = true;
  document.addEventListener('visibilitychange', () => {
    running = !document.hidden;
  });

  const render = () => {
    const t = clock.getElapsedTime();
    const scroll = window.scrollY || 0;

    group.rotation.y = t * 0.15 + scroll * 0.0012 + mouse.x * 0.3;
    group.rotation.x = Math.sin(t * 0.2) * 0.2 + scroll * 0.0008 + mouse.y * 0.3;
    inner.rotation.y = innerWire.rotation.y = -t * 0.3;
    group.position.y = Math.sin(t * 0.5) * 0.15;
    points.rotation.y = t * 0.02;

    camera.position.x += (mouse.x * 0.6 - camera.position.x) * 0.05;
    camera.position.y += (-mouse.y * 0.6 - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  };

  if (reduced) {
    // Static single frame for reduced-motion users
    render();
    return;
  }

  const tick = () => {
    requestAnimationFrame(tick);
    if (running) render();
  };
  tick();
}
