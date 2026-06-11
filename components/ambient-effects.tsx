"use client";

import { useEffect, useMemo } from "react";

export function AmbientEffects() {
  const particles = useMemo(
    () =>
      Array.from({ length: 34 }, (_, index) => ({
        id: index,
        left: `${(index * 29) % 100}%`,
        top: `${(index * 47) % 100}%`,
        size: `${2 + (index % 4)}px`,
        delay: `${(index % 9) * 0.7}s`,
        duration: `${8 + (index % 7)}s`,
      })),
    [],
  );

  useEffect(() => {
    const root = document.documentElement;

    const onPointerMove = (event: PointerEvent) => {
      root.style.setProperty("--spotlight-x", `${event.clientX}px`);
      root.style.setProperty("--spotlight-y", `${event.clientY}px`);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="aurora-field" />
      <div className="mouse-spotlight" />
      <div className="floating-gradient floating-gradient-a" />
      <div className="floating-gradient floating-gradient-b" />
      <div className="floating-gradient floating-gradient-c" />
      <div className="particle-field">
        {particles.map((particle) => (
          <span
            key={particle.id}
            className="particle"
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
      </div>
    </div>
  );
}
