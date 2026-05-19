"use client";
import { motion } from "framer-motion";
import PatronCard from "./PatronCard";
import { Patron } from "@/lib/data";

type Props = { patrones: Patron[] };

export default function Patrones({ patrones }: Props) {
  return (
    <section
      id="patrones"
      className="relative z-[2] bg-bg2"
      style={{ padding: "5rem 1.5rem" }}
    >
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
          — TIENDA DIGITAL —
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
            PATRONES PDF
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
        <motion.p
          className="text-pixel-grey mt-2"
          style={{ fontSize: "14px" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Descarga el patrón, consigue las cuentas y crea tu propia obra
        </motion.p>
      </div>

      {/* Grid de patrones */}
      <div
        className="mx-auto grid gap-6"
        style={{
          maxWidth: "900px",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))",
        }}
      >
        {patrones.map((patron, i) => (
          <PatronCard key={patron.id} {...patron} index={i} />
        ))}
      </div>
    </section>
  );
}
