import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const canvas = document.querySelector("#forge-3d-canvas");
const stage = canvas?.parentElement;
if (canvas && stage) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0, 0, 8.2);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0x000000, 0);
  const group = new THREE.Group();
  scene.add(group);

  scene.add(new THREE.AmbientLight(0xb8c4ff, 1.2));
  const key = new THREE.PointLight(0xc4f06a, 22, 18);
  key.position.set(3, 3, 4);
  scene.add(key);
  const violet = new THREE.PointLight(0x8e7bff, 19, 16);
  violet.position.set(-3, -2, 3);
  scene.add(violet);

  const coreGeometry = new THREE.IcosahedronGeometry(1.28, 2);
  const core = new THREE.Mesh(coreGeometry, new THREE.MeshPhysicalMaterial({
    color: 0x171e28, metalness: 0.72, roughness: 0.23,
    emissive: 0x28264c, emissiveIntensity: 0.55, clearcoat: 1, clearcoatRoughness: 0.18
  }));
  group.add(core);
  const wire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.31, 2),
    new THREE.MeshBasicMaterial({ color: 0xc4f06a, wireframe: true, transparent: true, opacity: 0.36 })
  );
  group.add(wire);

  const ringMaterial = new THREE.MeshBasicMaterial({ color: 0x9d91ff, transparent: true, opacity: 0.62 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.83, 0.012, 8, 150), ringMaterial);
  ring.rotation.set(1.12, 0.24, -0.3);
  group.add(ring);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.08, 0.008, 8, 150), new THREE.MeshBasicMaterial({ color: 0xc4f06a, transparent: true, opacity: 0.35 }));
  ring2.rotation.set(0.35, 1.08, 0.42);
  group.add(ring2);

  const particleCount = window.innerWidth < 650 ? 90 : 170;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    const radius = 2.35 + Math.random() * 1.55;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);
  }
  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const particles = new THREE.Points(particleGeometry, new THREE.PointsMaterial({ color: 0xc8d4e5, size: 0.018, transparent: true, opacity: 0.62, sizeAttenuation: true }));
  scene.add(particles);

  let width = 0, height = 0, visible = true, pointerX = 0, pointerY = 0, frame = 0;
  const resize = () => {
    const rect = stage.getBoundingClientRect();
    width = Math.max(1, rect.width); height = Math.max(1, rect.height);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.position.x = width < 360 ? 0 : 0.12;
    camera.updateProjectionMatrix();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(stage);
  const visibility = new IntersectionObserver(entries => { visible = entries[0]?.isIntersecting ?? true; });
  visibility.observe(stage);
  stage.addEventListener("pointermove", event => {
    const rect = stage.getBoundingClientRect();
    pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.45;
    pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.35;
  }, { passive: true });
  stage.addEventListener("pointerleave", () => { pointerX = 0; pointerY = 0; }, { passive: true });
  resize();

  const render = () => {
    frame = requestAnimationFrame(render);
    if (!visible || document.hidden) return;
    const t = performance.now() * 0.00035;
    if (!reducedMotion) {
      group.rotation.y += 0.0024;
      group.rotation.x = Math.sin(t * 1.2) * 0.12;
      group.position.y = Math.sin(t * 1.6) * 0.08;
      particles.rotation.y -= 0.00035;
      ring.rotation.z += 0.001;
      ring2.rotation.x += 0.0007;
    }
    group.rotation.y += (pointerX - group.rotation.y * 0.02) * 0.012;
    group.rotation.x += (pointerY - group.rotation.x * 0.02) * 0.012;
    renderer.render(scene, camera);
  };
  render();
  window.addEventListener("pagehide", () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    visibility.disconnect();
    renderer.dispose();
    coreGeometry.dispose();
    particleGeometry.dispose();
  }, { once: true });
}
