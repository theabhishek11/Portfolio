import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

// A light canvas network: nearby particles connect, and particles in the
// pointer radius connect to the cursor while the whole field shifts in depth.
export default function NetworkBackground() {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return undefined;

    let width = 0;
    let height = 0;
    let frame = 0;
    let lastPaint = 0;
    let particles = [];
    const cursor = { x: -1000, y: -1000, active: false };
    const connectionDistance = 128;
    const cursorRadius = 185;

    function resize() {
      if (frame) window.cancelAnimationFrame(frame);
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      const amount = Math.max(30, Math.min(68, Math.round((width * height) / 24000)));
      const targetSpacing = Math.min(112, Math.max(42, Math.sqrt((width * height) / amount) * 0.52));
      particles = [];
      let placementAttempts = 0;
      while (particles.length < amount && placementAttempts < amount * 45) {
        placementAttempts += 1;
        const x = Math.random() * width;
        const y = Math.random() * height;
        const spacedOut = particles.every((particle) => Math.hypot(particle.x - x, particle.y - y) >= targetSpacing);
        if (!spacedOut) continue;

        // Each node gets its own heading and a faster, gentle drift.
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.24 + Math.random() * 0.42;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          depth: 0.35 + Math.random() * 0.65,
        });
      }
      paint();
    }

    function handlePointerMove(event) {
      if (reduceMotion || event.pointerType === 'touch') return;
      cursor.x = event.clientX;
      cursor.y = event.clientY;
      cursor.active = true;
    }

    function handlePointerLeave() {
      cursor.active = false;
    }

    function paint(timestamp = performance.now()) {
      if (!reduceMotion && timestamp - lastPaint < 30) {
        frame = window.requestAnimationFrame(paint);
        return;
      }
      lastPaint = timestamp;
      context.clearRect(0, 0, width, height);
      const projected = particles.map((particle) => {
        if (!reduceMotion) {
          particle.x += particle.vx;
          particle.y += particle.vy;
          if (particle.x < -10 || particle.x > width + 10) particle.vx *= -1;
          if (particle.y < -10 || particle.y > height + 10) particle.vy *= -1;
        }

        const dx = particle.x - width / 2;
        const dy = particle.y - height / 2;
        const pointerX = cursor.active ? (cursor.x / width - 0.5) : 0;
        const pointerY = cursor.active ? (cursor.y / height - 0.5) : 0;
        const perspective = 1 + particle.depth * 0.2 * pointerX;
        const parallaxX = cursor.active ? -pointerX * particle.depth * 80 : 0;
        const parallaxY = cursor.active ? -pointerY * particle.depth * 60 : 0;

        return {
          x: width / 2 + dx * perspective + parallaxX,
          y: height / 2 + dy * (1 - particle.depth * 0.1 * pointerY) + parallaxY,
          depth: particle.depth,
        };
      });

      // Let each node connect only to its two closest neighbors, keeping the field airy.
      const edges = new Map();
      for (let i = 0; i < projected.length; i += 1) {
        const neighbors = [];
        for (let j = 0; j < projected.length; j += 1) {
          if (i === j) continue;
          const a = projected[i];
          const b = projected[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance > connectionDistance) continue;
          neighbors.push({ index: j, distance });
        }

        neighbors
          .sort((first, second) => first.distance - second.distance)
          .slice(0, 2)
          .forEach(({ index, distance }) => {
            const key = `${Math.min(i, index)}:${Math.max(i, index)}`;
            if (!edges.has(key)) edges.set(key, distance);
          });
      }
      edges.forEach((distance, edge) => {
        const [firstIndex, secondIndex] = edge.split(':').map(Number);
        const a = projected[firstIndex];
        const b = projected[secondIndex];
        context.beginPath();
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
        context.strokeStyle = `rgba(139,109,255,${(1 - distance / connectionDistance) * 0.2})`;
        context.lineWidth = 0.7;
        context.stroke();
      });

      if (cursor.active && !reduceMotion) {
        // Connect the cursor to every nearby node, while distant network groups stay separate.
        const cursorNeighbors = projected
          .map((point) => ({ point, distance: Math.hypot(point.x - cursor.x, point.y - cursor.y) }))
          .filter(({ distance }) => distance <= cursorRadius);
        cursorNeighbors.forEach(({ point, distance }) => {
          const strength = 1 - distance / cursorRadius;
          context.beginPath();
          context.moveTo(cursor.x, cursor.y);
          context.lineTo(point.x, point.y);
          context.strokeStyle = `rgba(190,145,255,${strength * 0.42})`;
          context.lineWidth = 0.55 + strength * 0.65;
          context.stroke();
        });

        const glow = context.createRadialGradient(cursor.x, cursor.y, 1, cursor.x, cursor.y, 36);
        glow.addColorStop(0, 'rgba(204,170,255,.34)');
        glow.addColorStop(1, 'rgba(139,109,255,0)');
        context.fillStyle = glow;
        context.beginPath();
        context.arc(cursor.x, cursor.y, 36, 0, Math.PI * 2);
        context.fill();
      }

      projected.forEach((point) => {
        const distance = cursor.active ? Math.hypot(point.x - cursor.x, point.y - cursor.y) : Infinity;
        const nearCursor = distance < cursorRadius;
        context.beginPath();
        context.arc(point.x, point.y, nearCursor ? 2.1 + point.depth : 1 + point.depth, 0, Math.PI * 2);
        context.fillStyle = nearCursor ? 'rgba(210,180,255,.95)' : 'rgba(139,109,255,.62)';
        context.shadowColor = nearCursor ? '#b58aff' : '#7258da';
        context.shadowBlur = nearCursor ? 8 : 3;
        context.fill();
      });
      context.shadowBlur = 0;

      if (!reduceMotion) frame = window.requestAnimationFrame(paint);
    }

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);
    resize();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
    };
  }, [reduceMotion]);

  return (
    <div className="network-background" aria-hidden="true">
      <canvas className="neural-canvas" ref={canvasRef} />
    </div>
  );
}
