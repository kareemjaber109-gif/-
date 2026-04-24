import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { CategoryCard } from "@/components/CategoryCard";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden flex flex-col items-center justify-center min-h-[60vh]">
        <div className="absolute inset-0 bg-background z-0" />
        
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 container mx-auto px-4 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <img 
              src="/logo.jpeg" 
              alt="شركة الاهرام الحديثة" 
              className="w-40 md:w-56 h-auto mx-auto rounded-xl shadow-2xl border-4 border-background"
            />
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-5xl md:text-7xl font-extrabold text-foreground mb-4 tracking-tight"
          >
            شركة الاهرام الحديثة
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            لادوات المعمار و السباكة و الكهرباء و التوريدات
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="w-full max-w-xl relative"
          >
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground" />
            <Input 
              type="search" 
              placeholder="ابحث عن منتج..." 
              className="w-full h-14 pl-4 pr-14 text-lg rounded-full shadow-lg border-primary/20 bg-background/80 backdrop-blur focus-visible:ring-primary"
            />
          </motion.div>
        </div>
      </section>

      {/* Main Categories Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">الأقسام الرئيسية</h2>
            <div className="h-1 w-24 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <CategoryCard 
              title="ادوات سباكة" 
              href="/plumbing" 
              imageSrc="/images/plumbing-bg.png" 
              accentColor="bg-blue-500"
              delay={0.1}
            />
            <CategoryCard 
              title="ادوات كهرباء" 
              href="/electrical" 
              imageSrc="/images/electrical-bg.png" 
              accentColor="bg-amber-500"
              delay={0.2}
            />
            <CategoryCard 
              title="ادوات معمار" 
              href="/construction" 
              imageSrc="/images/construction-bg.png" 
              accentColor="bg-orange-500"
              delay={0.3}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
