"use client";

import { useRef } from "react";

/**
 * TiltedImage wraps an image in a container that responds to mouse movement
 * with a subtle 3D tilt. This effect adds depth and interactivity without
 * additional framing or borders. The tilt resets when the mouse leaves the
 * image. An optional className can be passed to control sizing.
 */
export default function TiltedImage({ src, alt, className }: { src: string; alt?: string; className?: string; }) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement, MouseEvent>) {
    const card = ref.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotateX = -(y / rect.height) * 6;
    const rotateY = (x / rect.width) * 6;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }

  function resetTilt() {
    const card = ref.current;
    if (card) {
      card.style.transform = "";
    }
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      className={`relative overflow-hidden rounded-2xl transition-transform duration-300 ${className ?? ""}`}
    >
      {/* The image fills the container. Using object-cover keeps aspect ratio while covering the area. */}
      <img src={src} alt={alt ?? ""} className="h-full w-full object-cover" />
    </div>
  );
}