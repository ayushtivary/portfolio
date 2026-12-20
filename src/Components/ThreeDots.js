import React, { useEffect, useRef } from "react";
import * as THREE from "three";

// Three.js particle field: drifting glowing dots joined by faint lines.
// Rendered inside each desktop panel, behind its content.
const ThreeDots = ({ count = 90, className = "" }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;
    if (window.innerWidth < 768) return undefined; // phones skip WebGL

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, 1, 1, 3000);
    camera.position.z = 600;

    // Dots
    const positions = new Float32Array(count * 3);
    const velocities = [];
    const bounds = { x: 500, y: 350, z: 300 };
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * bounds.x * 2;
      positions[i * 3 + 1] = (Math.random() - 0.5) * bounds.y * 2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * bounds.z * 2;
      velocities.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 0.7,
          (Math.random() - 0.5) * 0.7,
          (Math.random() - 0.5) * 0.4
        )
      );
    }
    const pointsGeometry = new THREE.BufferGeometry();
    pointsGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    // Round sprite so each dot is a circle, not a square
    const dotCanvas = document.createElement("canvas");
    dotCanvas.width = dotCanvas.height = 64;
    const dotCtx = dotCanvas.getContext("2d");
    const dotGradient = dotCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
    dotGradient.addColorStop(0, "rgba(255,255,255,1)");
    dotGradient.addColorStop(0.45, "rgba(255,255,255,0.9)");
    dotGradient.addColorStop(1, "rgba(255,255,255,0)");
    dotCtx.fillStyle = dotGradient;
    dotCtx.fillRect(0, 0, 64, 64);
    const dotTexture = new THREE.CanvasTexture(dotCanvas);

    const points = new THREE.Points(
      pointsGeometry,
      new THREE.PointsMaterial({
        color: 0x67e8f9,
        size: 5,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.9,
        map: dotTexture,
        depthWrite: false,
      })
    );
    scene.add(points);

    // Lines between nearby dots
    const linePositions = new Float32Array(count * count * 3);
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(linePositions, 3)
    );
    lineGeometry.setDrawRange(0, 0);
    const lines = new THREE.LineSegments(
      lineGeometry,
      new THREE.LineBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.2,
      })
    );
    scene.add(lines);

    const linkDistance = 110;
    const linkDistanceSq = linkDistance * linkDistance;

    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    let frame = null;
    const step = () => {
      for (let i = 0; i < count; i++) {
        const v = velocities[i];
        const k = i * 3;
        positions[k] += v.x;
        positions[k + 1] += v.y;
        positions[k + 2] += v.z;
        if (Math.abs(positions[k]) > bounds.x) v.x *= -1;
        if (Math.abs(positions[k + 1]) > bounds.y) v.y *= -1;
        if (Math.abs(positions[k + 2]) > bounds.z) v.z *= -1;
      }
      pointsGeometry.attributes.position.needsUpdate = true;

      let n = 0;
      for (let i = 0; i < count; i++) {
        for (let j = i + 1; j < count; j++) {
          const dx = positions[i * 3] - positions[j * 3];
          const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
          const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
          if (dx * dx + dy * dy + dz * dz < linkDistanceSq) {
            linePositions.set(positions.subarray(i * 3, i * 3 + 3), n);
            linePositions.set(positions.subarray(j * 3, j * 3 + 3), n + 3);
            n += 6;
          }
        }
      }
      lineGeometry.setDrawRange(0, n / 3);
      lineGeometry.attributes.position.needsUpdate = true;

      points.rotation.y += 0.0006;
      lines.rotation.y += 0.0006;
      renderer.render(scene, camera);
      if (!reduceMotion) frame = requestAnimationFrame(step);
    };
    step();
    if (!reduceMotion) frame = requestAnimationFrame(step);

    return () => {
      window.removeEventListener("resize", resize);
      if (frame !== null) cancelAnimationFrame(frame);
      pointsGeometry.dispose();
      lineGeometry.dispose();
      points.material.dispose();
      dotTexture.dispose();
      lines.material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [count]);

  return (
    <div
      ref={mountRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      aria-hidden="true"
    />
  );
};

export default ThreeDots;
