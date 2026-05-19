"use client";
import { motion } from "framer-motion";
import { Patron } from "@/lib/data";

type Props = Patron & { index: number };

export default function PatronCard({ titulo, descripcion, precio, nuevo, emoji, index }: Props) {
  return (
    <motion.div
      className="bg-card border-2 border-pixel-border relative"
      style={{ padding: "1.5rem", cursor: "none" }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{
        x: -4,
        y: -4,
        boxShadow: "8px 8px 0px #00f5ff",
        borderColor: "#00f5ff",
      }}
    >
      {nuevo && (
        <div
          className="absolute font-pixel text-white bg-magenta px-2 py-1 blink"
          style={{ top: "-1px", right: "16px", fontSize: "7px" }}
        >
          NEW!
        </div>
      )}

      {/* Emoji placeholder */}
      <div
        className="w-full flex items-center justify-center mb-4"
        style={{ height: "120px", fontSize: "40px" }}
      >
        {emoji}
      </div>

      <div
        className="font-pixel text-pixel-white mb-3"
        style={{ fontSize: "clamp(7px, 1.3vw, 9px)", lineHeight: 1.6 }}
      >
        {titulo}
      </div>

      <div
        className="text-pixel-grey mb-4"
        style={{ fontSize: "12px", lineHeight: 1.6 }}
      >
        {descripcion}
      </div>

      <div className="flex justify-between items-center">
        <span
          className="font-pixel text-yellow"
          style={{
            fontSize: "clamp(8px, 1.5vw, 11px)",
            textShadow: "0 0 8px rgba(255,215,0,0.4)",
          }}
        >
          💰 {precio}€
        </span>
        <motion.button
          className="font-pixel text-cyan border-2 border-cyan bg-transparent"
          style={{ fontSize: "7px", padding: "6px 12px", cursor: "none" }}
          whileHover={{ backgroundColor: "#00f5ff", color: "#000000" }}
          whileTap={{ scale: 0.95 }}
        >
          OBTENER
        </motion.button>
      </div>
    </motion.div>
  );
}
