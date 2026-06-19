import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeBackground = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // --- Scene Setup ---
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const scene = new THREE.Scene();
    // Dark space fog to merge with obsidian background
    scene.fog = new THREE.FogExp2('#050811', 0.015);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // --- State Variables ---
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const clickPulse = { active: false, x: 0, y: 0, radius: 0, maxRadius: 15, speed: 0.4 };
    let scrollSpeedFactor = 1.0;
    let targetScrollSpeedFactor = 1.0;

    // --- Particles Generation ---
    const particleCount = 120;
    const positions = new Float32Array(particleCount * 3);
    const initialPositions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    // Color definitions
    const colorCyan = new THREE.Color('#00f0ff');
    const colorPurple = new THREE.Color('#a855f7');

    for (let i = 0; i < particleCount; i++) {
      // Random coordinates in a sphere-like space
      const r = 15 + Math.random() * 15;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      initialPositions[i * 3] = x;
      initialPositions[i * 3 + 1] = y;
      initialPositions[i * 3 + 2] = z;

      // Slow velocities
      velocities[i * 3] = (Math.random() - 0.5) * 0.05;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.05;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.05;

      // Gradient colors between cyan and purple
      const mixedColor = colorCyan.clone().lerp(colorPurple, Math.random());
      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Custom circular particle texture (using Canvas API)
    const createCircleTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 32;
      canvas.height = 32;
      const ctx = canvas.getContext('2d');
      const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.3, 'rgba(255, 255, 255, 0.8)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 32, 32);
      return new THREE.CanvasTexture(canvas);
    };

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.8,
      map: createCircleTexture(),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      vertexColors: true
    });

    const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleSystem);

    // --- Line Segments (Constellation Connections) ---
    const lineMaterial = new THREE.LineBasicMaterial({
      color: '#00f0ff',
      transparent: true,
      opacity: 0.15,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const lineGeometry = new THREE.BufferGeometry();
    const maxLineConnections = 300;
    const linePositions = new Float32Array(maxLineConnections * 2 * 3);
    const lineColors = new Float32Array(maxLineConnections * 2 * 3);

    lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    lineGeometry.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));

    const lineSystem = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lineSystem);

    // --- Listeners ---
    const handleMouseMove = (event) => {
      // Normalized mouse coords (-1 to 1)
      mouse.targetX = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    const handleWindowResize = () => {
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const handleScroll = () => {
      const scrolled = window.scrollY;
      // Increase speed slightly when scrolling
      targetScrollSpeedFactor = 1.0 + Math.min(scrolled * 0.005, 4.0);
    };

    const handleClick = (event) => {
      // Convert click coordinates to 3D world space coordinates
      const clickX = (event.clientX / window.innerWidth) * 2 - 1;
      const clickY = -(event.clientY / window.innerHeight) * 2 + 1;
      
      const vector = new THREE.Vector3(clickX, clickY, 0.5);
      vector.unproject(camera);
      const dir = vector.sub(camera.position).normalize();
      const distance = -camera.position.z / dir.z;
      const pos = camera.position.clone().add(dir.multiplyScalar(distance));

      clickPulse.x = pos.x;
      clickPulse.y = pos.y;
      clickPulse.radius = 0;
      clickPulse.active = true;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleWindowResize);
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('click', handleClick);

    // --- Animation Loop ---
    let animationFrameId;
    const posAttr = particleGeometry.getAttribute('position');
    const linePosAttr = lineGeometry.getAttribute('position');

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Smooth mouse movements (lerp)
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Decay scroll speed factor back to 1.0
      scrollSpeedFactor += (targetScrollSpeedFactor - scrollSpeedFactor) * 0.05;
      targetScrollSpeedFactor += (1.0 - targetScrollSpeedFactor) * 0.03;

      // Handle click pulse expansion
      if (clickPulse.active) {
        clickPulse.radius += clickPulse.speed;
        if (clickPulse.radius > clickPulse.maxRadius) {
          clickPulse.active = false;
        }
      }

      // Update particle positions
      const tempPos = posAttr.array;
      const tempVel = velocities;

      // Position projection of mouse in 3D
      const mouseVec = new THREE.Vector3(mouse.x * 20, mouse.y * 12, 0);

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        
        // Dynamic drift + velocity
        tempPos[i3] += tempVel[i3] * scrollSpeedFactor;
        tempPos[i3 + 1] += tempVel[i3 + 1] * scrollSpeedFactor;
        tempPos[i3 + 2] += tempVel[i3 + 2] * scrollSpeedFactor;

        // Bounds check - slow boundary pull back
        const distFromCenter = Math.sqrt(
          tempPos[i3] * tempPos[i3] +
          tempPos[i3 + 1] * tempPos[i3 + 1] +
          tempPos[i3 + 2] * tempPos[i3 + 2]
        );
        if (distFromCenter > 35) {
          tempVel[i3] -= tempPos[i3] * 0.0005;
          tempVel[i3 + 1] -= tempPos[i3 + 1] * 0.0005;
          tempVel[i3 + 2] -= tempPos[i3 + 2] * 0.0005;
        }

        // Particle vector position
        const pVec = new THREE.Vector3(tempPos[i3], tempPos[i3 + 1], tempPos[i3 + 2]);

        // Mouse attraction/repulsion
        const distToMouse = pVec.distanceTo(mouseVec);
        if (distToMouse < 12) {
          // Attract towards cursor
          const force = (12 - distToMouse) * 0.002;
          const pull = mouseVec.clone().sub(pVec).normalize().multiplyScalar(force);
          tempPos[i3] += pull.x;
          tempPos[i3 + 1] += pull.y;
          tempPos[i3 + 2] += pull.z;
        }

        // Click shockwave push
        if (clickPulse.active) {
          const clickCenterVec = new THREE.Vector3(clickPulse.x, clickPulse.y, 0);
          const distToClick = pVec.distanceTo(clickCenterVec);
          const diff = Math.abs(distToClick - clickPulse.radius);
          if (diff < 2) {
            // Push outwards
            const pushForce = (2 - diff) * 0.6;
            const push = pVec.clone().sub(clickCenterVec).normalize().multiplyScalar(pushForce);
            tempPos[i3] += push.x;
            tempPos[i3 + 1] += push.y;
            tempPos[i3 + 2] += push.z;
          }
        }
      }

      posAttr.needsUpdate = true;

      // Update lines segments
      let lineIndex = 0;
      const linePositionsArray = linePosAttr.array;

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        const p1 = new THREE.Vector3(tempPos[i3], tempPos[i3 + 1], tempPos[i3 + 2]);

        for (let j = i + 1; j < particleCount; j++) {
          const j3 = j * 3;
          const p2 = new THREE.Vector3(tempPos[j3], tempPos[j3 + 1], tempPos[j3 + 2]);

          const dist = p1.distanceTo(p2);
          // Only draw connection lines if particles are close
          if (dist < 6.5 && lineIndex < maxLineConnections) {
            const lIdx = lineIndex * 6;

            linePositionsArray[lIdx] = p1.x;
            linePositionsArray[lIdx + 1] = p1.y;
            linePositionsArray[lIdx + 2] = p1.z;

            linePositionsArray[lIdx + 3] = p2.x;
            linePositionsArray[lIdx + 4] = p2.y;
            linePositionsArray[lIdx + 5] = p2.z;

            lineIndex++;
          }
        }
      }

      // Fill remaining line buffers with zero/infinity/invisible points to prevent drawing trash lines
      for (let k = lineIndex; k < maxLineConnections; k++) {
        const lIdx = k * 6;
        linePositionsArray[lIdx] = 0;
        linePositionsArray[lIdx + 1] = 0;
        linePositionsArray[lIdx + 2] = 0;
        linePositionsArray[lIdx + 3] = 0;
        linePositionsArray[lIdx + 4] = 0;
        linePositionsArray[lIdx + 5] = 0;
      }

      linePosAttr.needsUpdate = true;

      // Rotate camera gently
      const rotationSpeed = 0.0005 * scrollSpeedFactor;
      scene.rotation.y += rotationSpeed;
      scene.rotation.x += rotationSpeed * 0.5;

      renderer.render(scene, camera);
    };

    animate();

    // --- Cleanup ---
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleWindowResize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('click', handleClick);

      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none' // Don't steal clicks from the main document
      }}
    />
  );
};

export default ThreeBackground;
