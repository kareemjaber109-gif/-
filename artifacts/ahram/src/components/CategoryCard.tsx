import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";

interface CategoryCardProps {
  title: string;
  href: string;
  imageSrc: string;
  accentColor?: string;
  delay?: number;
}

export function CategoryCard({ title, href, imageSrc, accentColor = "bg-primary", delay = 0 }: CategoryCardProps) {
  return (
    <Link href={href}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.4 }}
        className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer shadow-lg hover:shadow-xl transition-all"
      >
        <img
          src={imageSrc}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 flex items-center justify-between">
          <h3 className="text-2xl font-bold text-white">{title}</h3>
          <div className={`h-2 w-12 rounded-full ${accentColor} transition-all duration-300 group-hover:w-16`} />
        </div>
      </motion.div>
    </Link>
  );
}
