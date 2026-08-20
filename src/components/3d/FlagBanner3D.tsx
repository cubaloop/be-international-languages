import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface FlagBanner3DProps {
  className?: string;
}

export const FlagBanner3D: React.FC<FlagBanner3DProps> = ({ className = '' }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 420;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 24;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.8);
    dirLight.position.set(10, 15, 10);
    scene.add(dirLight);

    const blueLight = new THREE.PointLight(0x0c87eb, 2.5, 30);
    blueLight.position.set(-10, -5, 5);
    scene.add(blueLight);

    const coralLight = new THREE.PointLight(0xfa5a32, 2.0, 30);
    coralLight.position.set(12, 6, 8);
    scene.add(coralLight);

    // Flag Texture Generators (Canvas based for instant crisp rendering)
    const createFlagTexture = (type: 'uk' | 'usa' | 'spain' | 'mexico' | 'colombia' | 'uae' | 'canada' | 'australia'): THREE.CanvasTexture => {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 340;
      const ctx = canvas.getContext('2d');
      if (!ctx) return new THREE.CanvasTexture(canvas);

      if (type === 'spain') {
        // Red, Yellow (double), Red
        ctx.fillStyle = '#AA151B';
        ctx.fillRect(0, 0, 512, 340);
        ctx.fillStyle = '#F1BF00';
        ctx.fillRect(0, 85, 512, 170);
        // Stylized emblem circle
        ctx.fillStyle = '#AA151B';
        ctx.beginPath();
        ctx.arc(140, 170, 32, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F1BF00';
        ctx.beginPath();
        ctx.arc(140, 170, 22, 0, Math.PI * 2);
        ctx.fill();
      } else if (type === 'usa') {
        // 13 stripes
        const stripeH = 340 / 13;
        for (let i = 0; i < 13; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#B22234' : '#FFFFFF';
          ctx.fillRect(0, i * stripeH, 512, stripeH);
        }
        // Blue canton
        ctx.fillStyle = '#3C3B6E';
        ctx.fillRect(0, 0, 210, stripeH * 7);
        // Stars dots
        ctx.fillStyle = '#FFFFFF';
        for (let r = 1; r <= 5; r++) {
          for (let c = 1; c <= 6; c++) {
            ctx.beginPath();
            ctx.arc(c * 30 - 5, r * 28 - 6, 4, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else if (type === 'uk') {
        // Blue background
        ctx.fillStyle = '#012169';
        ctx.fillRect(0, 0, 512, 340);
        // White diagonal
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 48;
        ctx.beginPath();
        ctx.moveTo(0, 0); ctx.lineTo(512, 340);
        ctx.moveTo(0, 340); ctx.lineTo(512, 0);
        ctx.stroke();
        // Red diagonal
        ctx.strokeStyle = '#C8102E';
        ctx.lineWidth = 20;
        ctx.beginPath();
        ctx.moveTo(0, 0); ctx.lineTo(512, 340);
        ctx.moveTo(0, 340); ctx.lineTo(512, 0);
        ctx.stroke();
        // White cross
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(216, 0, 80, 340);
        ctx.fillRect(0, 130, 512, 80);
        // Red cross
        ctx.fillStyle = '#C8102E';
        ctx.fillRect(232, 0, 48, 340);
        ctx.fillRect(0, 146, 512, 48);
      } else if (type === 'uae') {
        // Green, White, Black with Red vertical stripe
        ctx.fillStyle = '#00732F';
        ctx.fillRect(0, 0, 512, 113);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 113, 512, 114);
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 227, 512, 113);
        // Red hoist
        ctx.fillStyle = '#FF0000';
        ctx.fillRect(0, 0, 130, 340);
      } else if (type === 'colombia') {
        // Yellow 50%, Blue 25%, Red 25%
        ctx.fillStyle = '#FCD116';
        ctx.fillRect(0, 0, 512, 170);
        ctx.fillStyle = '#003893';
        ctx.fillRect(0, 170, 512, 85);
        ctx.fillStyle = '#CE1126';
        ctx.fillRect(0, 255, 512, 85);
      } else if (type === 'mexico') {
        // Green, White, Red
        ctx.fillStyle = '#006847';
        ctx.fillRect(0, 0, 170, 340);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(170, 0, 172, 340);
        ctx.fillStyle = '#CE1126';
        ctx.fillRect(342, 0, 170, 340);
        // Eagle emblem gold dot
        ctx.fillStyle = '#8B5A2B';
        ctx.beginPath();
        ctx.arc(256, 170, 26, 0, Math.PI * 2);
        ctx.fill();
      } else if (type === 'canada') {
        ctx.fillStyle = '#FF0000';
        ctx.fillRect(0, 0, 128, 340);
        ctx.fillRect(384, 0, 128, 340);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(128, 0, 256, 340);
        // Maple leaf stylized
        ctx.fillStyle = '#FF0000';
        ctx.beginPath();
        ctx.arc(256, 170, 35, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Australia
        ctx.fillStyle = '#00008B';
        ctx.fillRect(0, 0, 512, 340);
        // Stars
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(120, 240, 18, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(380, 100, 10, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(440, 160, 10, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(360, 220, 10, 0, Math.PI * 2); ctx.fill();
      }

      const texture = new THREE.CanvasTexture(canvas);
      texture.wrapS = THREE.ClampToEdgeWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      return texture;
    };

    // Flag Mesh Data
    const flagConfigs = [
      { type: 'uk' as const, pos: [-11, 4, -2], rot: [0.1, 0.4, -0.1], speed: 1.8, label: 'English (UK)' },
      { type: 'spain' as const, pos: [-4, 6, 2], rot: [-0.1, -0.2, 0.15], speed: 2.2, label: 'Español (ES)' },
      { type: 'uae' as const, pos: [4, 5, 0], rot: [0.15, -0.3, -0.1], speed: 2.0, label: 'Dubai (UAE Base)' },
      { type: 'usa' as const, pos: [11, 3.5, -3], rot: [-0.1, 0.25, 0.05], speed: 1.9, label: 'English (USA)' },
      { type: 'colombia' as const, pos: [-8, -4, 1], rot: [0.2, 0.35, 0.1], speed: 2.4, label: 'Español (Latam)' },
      { type: 'mexico' as const, pos: [-0.5, -5.5, 3], rot: [-0.15, -0.1, -0.1], speed: 2.1, label: 'Español (MX)' },
      { type: 'canada' as const, pos: [7, -4.5, -1], rot: [0.1, 0.3, 0.05], speed: 1.7, label: 'English (CA)' },
    ];

    interface FlagItem {
      mesh: THREE.Mesh;
      initialPos: THREE.Vector3;
      initialRot: THREE.Euler;
      speed: number;
      phase: number;
      widthSegments: number;
      heightSegments: number;
    }

    const flagObjects: FlagItem[] = [];

    // Create curved plane geometry for realistic cloth waving
    const flagGeoWidth = 4.2;
    const flagGeoHeight = 2.8;
    const segmentsX = 24;
    const segmentsY = 16;

    flagConfigs.forEach((cfg, idx) => {
      const geometry = new THREE.PlaneGeometry(flagGeoWidth, flagGeoHeight, segmentsX, segmentsY);
      const texture = createFlagTexture(cfg.type);
      
      const material = new THREE.MeshStandardMaterial({
        map: texture,
        side: THREE.DoubleSide,
        roughness: 0.35,
        metalness: 0.15,
      });

      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      mesh.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      // Add a subtle golden/metallic flagpole border
      const poleGeo = new THREE.CylinderGeometry(0.06, 0.06, flagGeoHeight * 1.3, 12);
      const poleMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.8, roughness: 0.2 });
      const pole = new THREE.Mesh(poleGeo, poleMat);
      pole.position.set(-flagGeoWidth / 2 - 0.05, 0, 0);
      mesh.add(pole);

      scene.add(mesh);

      flagObjects.push({
        mesh,
        initialPos: new THREE.Vector3(cfg.pos[0], cfg.pos[1], cfg.pos[2]),
        initialRot: new THREE.Euler(cfg.rot[0], cfg.rot[1], cfg.rot[2]),
        speed: cfg.speed,
        phase: idx * 1.2,
        widthSegments: segmentsX,
        heightSegments: segmentsY
      });
    });

    // Ambient floating 3D dust particles
    const particleCount = 70;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 35;
      particlePositions[i + 1] = (Math.random() - 0.5) * 20;
      particlePositions[i + 2] = (Math.random() - 0.5) * 15;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x36a3fa,
      size: 0.18,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      targetX = x * 2.5;
      targetY = y * 1.5;
    };

    window.addEventListener('mousemove', onMouseMove);

    // Animation Loop
    let clock = new THREE.Clock();
    let animId: number;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth camera parallax
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;
      camera.position.x = mouseX * 1.5;
      camera.position.y = mouseY * 1.2;
      camera.lookAt(0, 0, 0);

      // Animate 3D Cloth Wave on each flag
      flagObjects.forEach((item) => {
        const { mesh, initialPos, initialRot, speed, phase } = item;
        const geom = mesh.geometry as THREE.PlaneGeometry;
        const positionAttr = geom.attributes.position;
        
        // Dynamic sine waves displacing vertices in Z
        for (let i = 0; i < positionAttr.count; i++) {
          const u = positionAttr.getX(i);
          const v = positionAttr.getY(i);
          const wave1 = Math.sin(u * 1.4 + elapsedTime * speed + phase) * 0.35 * (u + 2.1);
          const wave2 = Math.cos(v * 1.8 + elapsedTime * (speed * 0.8) + phase) * 0.15;
          positionAttr.setZ(i, (wave1 + wave2) * 0.4);
        }
        positionAttr.needsUpdate = true;
        geom.computeVertexNormals();

        // Gentle 3D floating translation
        mesh.position.y = initialPos.y + Math.sin(elapsedTime * 1.2 + phase) * 0.35;
        mesh.position.x = initialPos.x + Math.cos(elapsedTime * 0.9 + phase) * 0.25;
        mesh.rotation.y = initialRot.y + Math.sin(elapsedTime * 0.8 + phase) * 0.1;
        mesh.rotation.z = initialRot.z + Math.cos(elapsedTime * 0.7 + phase) * 0.05;
      });

      // Rotate particle cloud slowly
      particles.rotation.y = elapsedTime * 0.03;
      particles.rotation.x = elapsedTime * 0.015;

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', handleResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      scene.clear();
      renderer.dispose();
    };
  }, []);

  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      {/* Three.js Canvas Container */}
      <div ref={mountRef} className="w-full h-full min-h-[380px] md:min-h-[460px] cursor-grab active:cursor-grabbing" />
      
      {/* Floating Badge Indicator */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/60 dark:border-slate-800 shadow-sm text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2 pointer-events-none">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        <span>Interactive 3D Multilingual Global Canvas (Rotate & Tilt)</span>
      </div>
    </div>
  );
};
