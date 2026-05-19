"use client";
import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Config } from "@/lib/data";

type Props = { config: Config };

export default function Sobre({ config }: Props) {
  const fotoRef = useRef<HTMLDivElement>(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const el = fotoRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="sobre" className="relative z-[2]" style={{ padding: "5rem 1.5rem" }}>
      {/* Header */}
      <div className="text-center mb-12">
        <motion.span
          className="font-pixel text-cyan block mb-4"
          style={{ fontSize: "clamp(6px, 1.2vw, 9px)", letterSpacing: "4px" }}
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          — CHARACTER SELECT —
        </motion.span>
        <div className="inline-block relative">
          <motion.h2
            className="font-pixel"
            style={{ fontSize: "clamp(12px, 3vw, 26px)", lineHeight: 1.5 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            SOBRE LA ARTISTA
          </motion.h2>
          <motion.div
            className="absolute left-0 right-0 bg-magenta"
            style={{ bottom: "-8px", height: "3px", transformOrigin: "left" }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          />
        </div>
        <div className="pixel-divider mt-6">
          <span />
          <div className="diamond" />
          <span />
        </div>
      </div>

      {/* Contenido: foto + bio */}
      <div
        className="mx-auto grid grid-cols-1 md:grid-cols-[1fr_2fr] items-center gap-12 text-center md:text-left"
        style={{ maxWidth: "900px" }}
      >
        {/* Foto con bordes animados */}
        <div
          ref={fotoRef}
          className={`foto-wrap mx-auto w-full${animated ? " animated" : ""}`}
          style={{ maxWidth: "260px", aspectRatio: "1" }}
        >
          <div
            className="w-full h-full bg-card border-2 border-pixel-border flex items-center justify-center"
            style={{ fontSize: "80px", filter: "grayscale(0.3)" }}
          >
            🎨
          </div>
        </div>

        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3
            className="font-pixel text-magenta mb-4"
            style={{ fontSize: "clamp(10px, 2vw, 16px)", lineHeight: 1.6 }}
          >
            HOLA, SOY SENY
          </h3>
          {config.bio.map((parrafo, i) => (
            <p
              key={i}
              className="mb-6"
              style={{ fontSize: "15px", lineHeight: 1.8, color: "#a0a0b0" }}
            >
              {parrafo}
            </p>
          ))}

          {/* Stats */}
          <div className="flex flex-wrap gap-4 mt-6 justify-center md:justify-start">
            {config.stats.map(({ valor, label }) => (
              <div
                key={label}
                className="bg-card border border-pixel-border text-center"
                style={{ padding: "0.75rem 1rem", minWidth: "120px" }}
              >
                <span
                  className="font-pixel text-cyan block mb-1"
                  style={{ fontSize: "clamp(10px, 2vw, 16px)" }}
                >
                  {valor}
                </span>
                <span className="text-pixel-grey" style={{ fontSize: "11px" }}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
