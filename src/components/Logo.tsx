import { motion } from "motion/react";

export function Logo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <motion.div
        className="absolute inset-0 bg-accent-purple rounded-lg blur-sm opacity-50"
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <div className="relative z-10 w-full h-full bg-gradient-to-br from-accent-purple to-accent-cyan rounded-lg flex items-center justify-center">
        <span className="text-white font-bold text-xl leading-none">N</span>
      </div>
    </div>
  );
}
