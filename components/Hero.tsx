"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import HamaGrid from "./HamaGrid";

export default function Hero() {
  const [score, setScore] = useState(0);

  useEffect(() => {
    const target = 47;
    const interval = setInterval(() => {
      setScore((prev) => {
        if (prev >= target) {
          clearInterval(interval);
          return target;
        }
        return Math.min(prev + 2, target);
      });
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="min-h-screen flex flex-col items-center justify-center text-center relative z-[2]"
      style={{ padding: "6rem 1.5rem 3rem" }}
    >
      {/* Score badge */}
      <div
        className="score-badge font-pixel text-yellow border-2 border-yellow inline-block mb-8"
        style={{
          fontSize: "clamp(7px, 1.5vw, 10px)",
          padding: "0.4rem 1rem",
          boxShadow: "4px 4px 0px #c8a000",
        }}
      >
        🎮 OBRAS COMPLETADAS: {String(score).padStart(3, "0")}
      </div>

      <HamaGrid />

      {/* Título principal */}
      <h1
        className="font-pixel mb-4"
        style={{
          fontSize: "clamp(14px, 4vw, 42px)",
          lineHeight: 1.6,
          animation: "fadeSlideUp 0.8s ease 0.2s both",
        }}
      >
        <span className="text-pixel-white block">SENY ART</span>
        <span
          className="text-magenta block"
          style={{
            textShadow: "0 0 20px rgba(255,45,120,0.5), 4px 4px 0px #cc1155",
          }}
        >
          PIXEL ART CON ALMA
        </span>
      </h1>

      {/* Subtítulo */}
      <p
        className="text-pixel-grey mb-12 font-light"
        style={{
          fontSize: "clamp(13px, 2vw, 17px)",
          letterSpacing: "1px",
          animation: "fadeSlideUp 0.8s ease 0.4s both",
        }}
      >
        Creaciones únicas en hamabeads · Patrones digitales · Arte que puedes
        tocar
      </p>

      {/* CTA Button */}
      <motion.a
        href="#galeria"
        className="font-pixel text-white bg-magenta inline-block no-underline blink-cta"
        style={{
          fontSize: "clamp(8px, 1.8vw, 12px)",
          padding: "1rem 2rem",
          boxShadow: "4px 4px 0px #cc1155",
          cursor: "none",
        }}
        whileHover={{
          x: 2,
          y: 2,
          boxShadow: "2px 2px 0px #cc1155",
        }}
        whileTap={{
          x: 4,
          y: 4,
          boxShadow: "none",
        }}
      >
        ▶ VER CREACIONES
      </motion.a>
    </section>
  );
}
