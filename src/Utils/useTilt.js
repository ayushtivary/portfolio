import { useRef } from "react";

// Tilts an element toward the pointer for a 3D hover effect.
// Attach ref, onPointerMove and onPointerLeave to the element.
export const useTilt = (max = 7) => {
  const ref = useRef(null);

  const onPointerMove = (event) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateX(${-y * max}deg) rotateY(${x * max}deg) translateZ(12px)`;
  };

  const onPointerLeave = () => {
    if (ref.current) {
      ref.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    }
  };

  return { ref, onPointerMove, onPointerLeave };
};
