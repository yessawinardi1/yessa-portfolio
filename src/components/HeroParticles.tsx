"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function HeroParticles() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    const isSmall = window.innerWidth < 640;
    const count = isSmall ? 70 : 150;
    const linkDistance = isSmall ? 2.4 : 2.1;
    const bounds = { x: 9, y: 5, z: 3 };

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.z = 9;

    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() * 2 - 1) * bounds.x;
      positions[i * 3 + 1] = (Math.random() * 2 - 1) * bounds.y;
      positions[i * 3 + 2] = (Math.random() * 2 - 1) * bounds.z;
      velocities[i * 3] = (Math.random() - 0.5) * 0.006;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.006;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.004;
    }

    const pointGeometry = new THREE.BufferGeometry();
    pointGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    const pointMaterial = new THREE.PointsMaterial({
      color: 0x0a3d7a,
      size: 0.075,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(pointGeometry, pointMaterial);

    const maxSegments = count * 6;
    const linePositions = new Float32Array(maxSegments * 6);
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(linePositions, 3)
    );
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x1d5fb8,
      transparent: true,
      opacity: 0.16,
    });
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);

    const group = new THREE.Group();
    group.add(points, lines);
    scene.add(group);

    const resize = () => {
      const { clientWidth, clientHeight } = host;
      if (!clientWidth || !clientHeight) return;
      renderer.setSize(clientWidth, clientHeight);
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let frame = 0;
    let running = false;

    const tick = () => {
      for (let i = 0; i < count; i++) {
        const ix = i * 3;
        positions[ix] += velocities[ix];
        positions[ix + 1] += velocities[ix + 1];
        positions[ix + 2] += velocities[ix + 2];
        if (Math.abs(positions[ix]) > bounds.x) velocities[ix] *= -1;
        if (Math.abs(positions[ix + 1]) > bounds.y) velocities[ix + 1] *= -1;
        if (Math.abs(positions[ix + 2]) > bounds.z) velocities[ix + 2] *= -1;
      }
      pointGeometry.attributes.position.needsUpdate = true;

      let segment = 0;
      for (let i = 0; i < count && segment < maxSegments; i++) {
        for (let j = i + 1; j < count && segment < maxSegments; j++) {
          const dx = positions[i * 3] - positions[j * 3];
          const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
          const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
          if (dx * dx + dy * dy + dz * dz < linkDistance * linkDistance) {
            linePositions.set(positions.subarray(i * 3, i * 3 + 3), segment * 6);
            linePositions.set(
              positions.subarray(j * 3, j * 3 + 3),
              segment * 6 + 3
            );
            segment++;
          }
        }
      }
      lineGeometry.setDrawRange(0, segment * 2);
      lineGeometry.attributes.position.needsUpdate = true;

      group.rotation.y += (pointer.x * 0.25 - group.rotation.y) * 0.04;
      group.rotation.x += (pointer.y * 0.15 - group.rotation.x) * 0.04;

      renderer.render(scene, camera);
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !document.hidden) start();
      else stop();
    });
    visibilityObserver.observe(host);

    return () => {
      stop();
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      pointGeometry.dispose();
      pointMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="hero-particles pointer-events-none absolute inset-0"
    />
  );
}
