// three-scene.js — Khởi tạo & quản lý scene Three.js cho hero section.
// Dùng biến toàn cục THREE (bản UMD nạp từ CDN trong index.html) để file://
// mở trực tiếp vẫn chạy được (ES module bị Chrome chặn khi mở bằng file://).
// Trả về một hàm dispose() để dọn dẹp geometry/material/renderer khi cần.
function initThreeScene(canvas) {
  if (!canvas) {
    return () => {};
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 8);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 768 ? 1.25 : 1.75));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const objects = [];
  const isMobile = window.matchMedia('(max-width: 768px)').matches;
  const objectCount = isMobile ? 3 : 4;

  const geometrySet = [
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.SphereGeometry(0.72, 32, 32),
    new THREE.TorusGeometry(0.6, 0.22, 18, 80),
    new THREE.IcosahedronGeometry(0.82, 0),
  ];

  const materialSet = [
    new THREE.MeshStandardMaterial({ color: 0x6366f1, metalness: 0.36, roughness: 0.28, emissive: 0x111122, emissiveIntensity: 0.25 }),
    new THREE.MeshStandardMaterial({ color: 0x00d4ff, metalness: 0.5, roughness: 0.18, emissive: 0x001318, emissiveIntensity: 0.3 }),
    new THREE.MeshStandardMaterial({ color: 0x1d4ed8, metalness: 0.42, roughness: 0.22, emissive: 0x08111f, emissiveIntensity: 0.2 }),
    new THREE.MeshStandardMaterial({ color: 0xa78bfa, metalness: 0.28, roughness: 0.35, emissive: 0x160b22, emissiveIntensity: 0.18 }),
  ];

  for (let index = 0; index < objectCount; index += 1) {
    const mesh = new THREE.Mesh(geometrySet[index], materialSet[index]);
    mesh.position.set((index - 1.5) * 1.8, (index % 2 === 0 ? 0.6 : -0.8) + index * 0.12, -1.2 - index * 0.25);
    mesh.rotation.set(index * 0.18, index * 0.14, index * 0.22);
    mesh.scale.setScalar(index === 0 ? 1.1 : 0.92 + index * 0.05);
    scene.add(mesh);
    objects.push(mesh);
  }

  const ambientLight = new THREE.AmbientLight(0xffffff, 1.7);
  const directionalLight = new THREE.DirectionalLight(0x99ccff, 2.4);
  directionalLight.position.set(3, 5, 7);
  const accentLight = new THREE.DirectionalLight(0x00d4ff, 1.5);
  accentLight.position.set(-4, 2, 4);

  scene.add(ambientLight, directionalLight, accentLight);

  let targetX = 0;
  let targetY = 0;
  let resizeId = 0;
  let animationFrameId = 0;
  let running = true;

  const updateMouse = (event) => {
    const x = (event.clientX / window.innerWidth) * 2 - 1;
    const y = -((event.clientY / window.innerHeight) * 2 - 1);
    targetX = x * 0.7;
    targetY = y * 0.5;
  };

  const onResize = () => {
    clearTimeout(resizeId);
    resizeId = window.setTimeout(() => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 768 ? 1.25 : 1.75));
    }, 100);
  };

  window.addEventListener('pointermove', updateMouse, { passive: true });
  window.addEventListener('resize', onResize);

  const clock = new THREE.Clock();

  const animate = () => {
    if (!running) {
      return;
    }

    const elapsed = clock.getElapsedTime();
    const parallaxX = THREE.MathUtils.lerp(camera.position.x, targetX * 0.6, 0.06);
    const parallaxY = THREE.MathUtils.lerp(camera.position.y, targetY * 0.45, 0.06);
    camera.position.x = parallaxX;
    camera.position.y = parallaxY;
    camera.lookAt(0, 0, 0);

    objects.forEach((mesh, index) => {
      mesh.rotation.x += 0.003 + index * 0.0008;
      mesh.rotation.y += 0.005 + index * 0.0012;
      mesh.position.y += Math.sin(elapsed * 0.8 + index) * 0.0009;
      mesh.position.x += Math.cos(elapsed * 0.6 + index) * 0.0007;
    });

    renderer.render(scene, camera);
    animationFrameId = window.requestAnimationFrame(animate);
  };

  animate();

  return () => {
    running = false;
    window.cancelAnimationFrame(animationFrameId);
    window.removeEventListener('pointermove', updateMouse);
    window.removeEventListener('resize', onResize);
    clearTimeout(resizeId);

    objects.forEach((mesh) => {
      mesh.geometry.dispose();
      if (Array.isArray(mesh.material)) {
        mesh.material.forEach((mat) => mat.dispose());
      } else {
        mesh.material.dispose();
      }
      scene.remove(mesh);
    });

    scene.remove(ambientLight, directionalLight, accentLight);
    renderer.dispose();
    renderer.forceContextLoss();
  };
}
