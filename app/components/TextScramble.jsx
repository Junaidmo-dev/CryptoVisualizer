"use client";

import { useState, useEffect, useRef } from "react";

export default function TextScramble({
  encrypted,
  decrypted,
  chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%!",
  intervalSpeed = 50,
  step = 0.5,
  className = "font-mono text-2xl text-green-400 tracking-widest select-none cursor-pointer transition-all duration-300",
}) {
  const [display, setDisplay] = useState(encrypted);
  const [hovered, setHovered] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    let frame = 0;
    const target = hovered ? decrypted : encrypted;

    intervalRef.current = setInterval(() => {
      frame++;

      setDisplay(() =>
        target
          .split("")
          .map((c, i) =>
            i < frame * step
              ? c
              : chars[Math.floor(Math.random() * chars.length)]
          )
          .join("")
      );

      if (frame * step >= target.length) {
        clearInterval(intervalRef.current);
        setDisplay(target);
      }
    }, intervalSpeed);

    return () => clearInterval(intervalRef.current);
  }, [hovered, decrypted, encrypted, chars, intervalSpeed, step]);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={className}
    >
      {display}
    </div>
  );
}
