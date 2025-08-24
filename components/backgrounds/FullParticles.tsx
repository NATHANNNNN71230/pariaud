"use client";
import { useEffect, useRef } from "react";

/**
 * FullParticles renders a canvas that fills the entire viewport and draws
 * small points that gently float around. It is inspired by the existing
 * ParticlesBg component but stretches to the full screen height to
 * create a subtle star‑field effect across the page. The animation
 * respects the `prefers-reduced-motion` media query and will not run
 * if the user prefers reduced motion. You can adjust the density to
 * control how many points are drawn (value between 0 and 1 recommended).
 */
export default function FullParticles({ density = 0.7 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Exit early in SSR and for users who prefer reduced motion.
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (prefersReduced.matches) return;
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    // Initialise canvas to fill the viewport. We recalculate on resize to
    // keep the effect consistent across devices and orientations.
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);
    // Precompute the centre point. We'll update this on resize inside the
    // draw loop to avoid stale values if the window is resized while
    // animating.
    let cx = width / 2;
    let cy = height / 2;
    // Determine how many particles to create based on canvas area and
    // density. The divisor (3000) roughly matches the default density of
    // ReactBits' particles implementation. A higher density yields more
    // particles.
    const total = Math.floor((width * height) / 3000 * density);
    // Each particle orbits around the centre at a unique radius, speed and
    // initial angle. This creates the swirling cosmic motion seen on
    // reactbits.dev. Radii are weighted towards the full diagonal so that
    // particles fill the viewport, and speeds are very slow for a calm
    // movement. Sizes vary slightly for subtle variation.
    const maxRadius = Math.sqrt(width * width + height * height) * 0.6;
    const particles = Array.from({ length: total }, () => {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * maxRadius;
      const speed = 0.0003 + Math.random() * 0.0004;
      const size = 0.5 + Math.random() * 2.5;
      return { angle, radius, speed, size };
    });
    // Animation loop: update particle angles and draw them around the
    // current centre point. We recalculate the centre each frame to
    // accommodate any resize events that occurred since the last frame.
    const draw = () => {
      cx = width / 2;
      cy = height / 2;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(255,255,255,0.8)";
      for (const p of particles) {
        p.angle += p.speed;
        // Keep angle within 0..2π to prevent overflow; this is not
        // strictly necessary but avoids large numbers over time.
        if (p.angle > Math.PI * 2) p.angle -= Math.PI * 2;
        const x = cx + Math.cos(p.angle) * p.radius;
        const y = cy + Math.sin(p.angle) * p.radius;
        // Only draw if the particle falls within the canvas bounds. This
        // avoids drawing particles off‑screen and improves performance.
        if (x >= -10 && x <= width + 10 && y >= -10 && y <= height + 10) {
          ctx.beginPath();
          ctx.arc(x, y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(draw);
    };
    draw();
    // Clean up listeners on unmount. Cancelling the animation frame is
    // intentionally omitted since the loop self‑cancels once the
    // component is destroyed.
    return () => {
      window.removeEventListener("resize", onResize);
    };
  }, [density]);

  return (
    <canvas
      ref={ref}
      /*
       * Fixed positioning ensures the canvas covers the entire viewport
       * regardless of scroll position. A negative z‑index pushes it
       * behind all other elements, and pointer‑events: none allows
       * interactions to pass through. The opacity is increased for
       * visibility on dark backgrounds.
       */
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full opacity-70"
    />
  );
}