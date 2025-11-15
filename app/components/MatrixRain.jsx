"use client";
import  { useEffect, useRef } from "react";
const MatrixRain = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const characters =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()アァカサタナハマヤラワガザダバパイキシチニヒミリヰギジヂビピウクスツヌフムユルグズヅブプエケセテネヘメレヱゲゼデベペオコソトノホモヨロヲゴゾドボポヴッン".split(
        ""
      );
    const fontSize = 16;
    let columns = Math.floor(window.innerWidth / fontSize);
    let drops = Array(columns).fill(1);
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      columns = Math.floor(canvas.width / fontSize);
      drops = Array(columns).fill(1);
    };

    window.addEventListener("resize", resizeCanvas);
    const draw = () => {

      ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text =
          characters[Math.floor(Math.random() * characters.length)];
        const rand = Math.random();
        if (rand > 0.98) {
          ctx.fillStyle = "#FFF"; // Brightest white
        } else if (rand > 0.9) {
          ctx.fillStyle = "#0F0"; // Bright green
        } else {
          ctx.fillStyle = "#0A0"; // Darker green (main color)
        }
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const intervalId = setInterval(draw, 40); // 25 FPS (1000ms / 40ms = 25)

    // --- Cleanup ---
    return () => {
      clearInterval(intervalId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []); // Empty dependency array ensures it runs once on mount

  return (
    <canvas
      ref={canvasRef}
      style={{
        display: "block",
        background: "black",
        width: "100vw",
        height: "100vh",
        position: "fixed", // Ensure it covers the whole viewport, regardless of other elements
        top: 0,
        left: 0,
        zIndex: -1, // Optional: keeps it behind regular content
      }}
    />
  );
};

export default MatrixRain;