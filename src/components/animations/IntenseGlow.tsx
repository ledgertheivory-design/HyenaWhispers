"use client";
import { motion } from "framer-motion";

export default function IntenseGlow({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      whileHover={{ 
        scale: 1.05, 
        boxShadow: "0px 0px 25px 8px rgba(212, 175, 55, 0.7)" 
      }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="rounded-lg border border-goldPlated bg-obsidian p-1 cursor-pointer"
    >
      {children}
    </motion.div>
  );
}
