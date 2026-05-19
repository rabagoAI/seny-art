"use client";
import { motion } from "framer-motion";
import GalleryCard from "./GalleryCard";
import { Creacion } from "@/lib/data";

type Props = { creaciones: Creacion[] };

export default function Gallery({ creaciones }: Props) {
  return (
    <section id="galeria" className="relative z-[2]" style={{ padding: "5rem 1.5rem" }}>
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
          — STAGE SELECT —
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
            ELIGE TU FAVORITA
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

      {/* Grid de creaciones */}
      <div
        className="mx-auto grid gap-6"
        style={{
          maxWidth: "1100px",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))",
        }}
      >
        {creaciones.map((item, i) => (
          <GalleryCard key={item.id} {...item} index={i} />
        ))}
      </div>
    </section>
  );
}
