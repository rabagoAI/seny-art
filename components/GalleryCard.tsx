"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Creacion } from "@/lib/data";

const GRADIENTS = [
  "linear-gradient(135deg, #ff2d78 0%, #ff8c42 50%, #ffd700 100%)",
  "linear-gradient(135deg, #00f5ff 0%, #0066ff 50%, #7b2fff 100%)",
  "linear-gradient(135deg, #ffd700 0%, #ff2d78 50%, #7b2fff 100%)",
  "linear-gradient(135deg, #00f5ff 0%, #00ff88 50%, #ffd700 100%)",
  "linear-gradient(135deg, #ff2d78 0%, #7b2fff 50%, #00f5ff 100%)",
  "linear-gradient(135deg, #00ff88 0%, #00f5ff 50%, #0066ff 100%)",
];

type Props = Creacion & { index: number };

export default function GalleryCard({ titulo, imagen, categoria, precio, index }: Props) {
  return (
    <motion.div
      className="group bg-card border border-pixel-border overflow-hidden"
      style={{ cursor: "none" }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{
        y: -6,
        boxShadow: "6px 6px 0px #ff2d78",
        borderColor: "#ff2d78",
      }}
    >
      {/* Imagen real o gradiente como fallback */}
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: "1" }}>
        {imagen ? (
          <Image
            src={imagen}
            alt={titulo}
            fill
            className="object-cover transition-transform duration-[400ms] ease-out group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div
            className="w-full h-full transition-transform duration-[400ms] ease-out group-hover:scale-105"
            style={{
              background: GRADIENTS[index % GRADIENTS.length],
              imageRendering: "pixelated",
            }}
          />
        )}
        {/* Pixel grid overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)",
            backgroundSize: "8px 8px",
          }}
        />
        {/* SELECT badge — visible en hover */}
        <span
          className="absolute top-[10px] right-[10px] font-pixel bg-cyan text-black px-2 py-1 z-[2] opacity-0 group-hover:opacity-100 transition-opacity duration-200 blink"
          style={{ fontSize: "7px" }}
        >
          ★ SELECT
        </span>
      </div>

      {/* Info */}
      <div className="p-4">
        <div
          className="font-pixel text-pixel-white mb-2"
          style={{ fontSize: "clamp(7px, 1.3vw, 9px)", lineHeight: 1.6 }}
        >
          {titulo}
        </div>
        <div className="flex justify-between items-center">
          <span
            className="text-cyan border border-cyan px-1.5 py-0.5"
            style={{ fontSize: "11px" }}
          >
            {categoria}
          </span>
          <span className="font-pixel text-yellow" style={{ fontSize: "9px" }}>
            {precio}€
          </span>
        </div>
      </div>
    </motion.div>
  );
}
