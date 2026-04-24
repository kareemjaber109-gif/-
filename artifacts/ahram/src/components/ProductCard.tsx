import React from "react";
import { motion } from "framer-motion";
import { Wrench, Zap, HardHat } from "lucide-react";

interface ProductCardProps {
  name: string;
  category: "plumbing" | "electrical" | "construction";
  index: number;
}

export function ProductCard({ name, category, index }: ProductCardProps) {
  const Icon = category === "plumbing" ? Wrench : category === "electrical" ? Zap : HardHat;
  const accentColor = category === "plumbing" ? "text-blue-500" : category === "electrical" ? "text-amber-500" : "text-orange-500";
  const bgAccent = category === "plumbing" ? "group-hover:bg-blue-500/10" : category === "electrical" ? "group-hover:bg-amber-500/10" : "group-hover:bg-orange-500/10";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05 > 1 ? 1 : index * 0.05, duration: 0.3 }}
      className={`group relative overflow-hidden rounded-lg border bg-card p-4 flex flex-col items-center justify-center text-center gap-3 shadow-sm hover:shadow-md transition-all cursor-pointer ${bgAccent}`}
    >
      <div className={`p-3 rounded-full bg-muted ${accentColor} transition-transform duration-300 group-hover:scale-110`}>
        <Icon className="w-6 h-6" />
      </div>
      <h4 className="font-semibold text-card-foreground group-hover:text-primary transition-colors">{name}</h4>
      <div className="text-xs text-muted-foreground mt-auto">رقم المرجع: #{1000 + index}</div>
    </motion.div>
  );
}
