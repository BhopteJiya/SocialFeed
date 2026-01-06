import { useEffect, useRef } from "react";

export default function AirplaneTrail() {
  const canvasRef = useRef(null);
  const lastPos = useRef({ x: null, y: null });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;

      if (lastPos.current.x !== null) {
        // ✏️ Draw line
        ctx.beginPath();
        ctx.moveTo(lastPos.current.x, lastPos.current.y);
        ctx.lineTo(clientX, clientY);

        ctx.strokeStyle = "rgba(37, 99, 235, 0.6)";
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.setLineDash([6, 6]); // dashed line
        ctx.stroke();
      }

      lastPos.current = { x: clientX, y: clientY };
    };

    // 🌫️ Fading effect (this hides line after ~3 sec)
    const fadeTrail = () => {
      ctx.fillStyle = "rgba(255, 255, 255, 0.04)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      requestAnimationFrame(fadeTrail);
    };

    fadeTrail();
    window.addEventListener("mousemove", handleMouseMove);

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 z-0 pointer-events-none"
    />
  );
}
