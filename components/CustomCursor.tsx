"use client";

import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [mounted, setMounted] = useState(false);

  const [pos, setPos] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    setMounted(true);

    const move = (e: MouseEvent) => {
      setPos({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", move);

    return () =>
      window.removeEventListener("mousemove", move);
  }, []);

  if (!mounted) return null;

  return (
    <div
      className="
      pointer-events-none
      fixed
      z-999
      w-8
      h-8
      rounded-full
      border
      border-cyan-400
      shadow-[0_0_20px_#00d4ff]
      -translate-x-1/2
      -translate-y-1/2
      "
      style={{
        left: pos.x,
        top: pos.y,
      }}
    />
  );
}