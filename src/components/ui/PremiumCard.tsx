"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { cn } from "@/lib/utils";
import React from "react";

interface PremiumCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function PremiumCard({ children, className, delay = 0 }: PremiumCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 1.2, 
        delay, 
        ease: [0.16, 1, 0.3, 1] 
      }}
      onMouseMove={handleMouseMove}
      className={cn(
        "group relative overflow-hidden rounded-[32px]",
        "bg-white/80 dark:bg-stone-900/40 backdrop-blur-3xl",
        "border border-white/20 dark:border-white/5",
        "shadow-[0_20px_50px_rgba(0,0,0,0.05)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)]",
        "hover:shadow-[0_30px_70px_rgba(34,197,94,0.15)] transition-all duration-700",
        className
      )}
    >
      {/* Glare Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[32px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(34, 197, 94, 0.07),
              transparent 80%
            )
          `,
        }}
      />

      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
