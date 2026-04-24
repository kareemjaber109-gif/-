import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProductCard } from "./ProductCard";
import { SearchBar } from "./SearchBar";
import { BackButton } from "./BackButton";

interface ProductListPageProps {
  title: string;
  count: number;
  bgImage: string;
  category: "plumbing" | "electrical" | "construction";
  parentHref: string;
}

export function ProductListPage({ title, count, bgImage, category, parentHref }: ProductListPageProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const products = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i + 1,
      name: `منتج ${i + 1}`,
      category
    }));
  }, [count, category]);

  const filteredProducts = useMemo(() => {
    if (!searchQuery) return products;
    return products.filter(p => p.name.includes(searchQuery));
  }, [products, searchQuery]);

  return (
    <div className="min-h-screen relative pb-20">
      {/* Background with heavy blur and overlay */}
      <div className="fixed inset-0 z-0">
        <img src={bgImage} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-background/80 backdrop-blur-md" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/60 to-background" />
      </div>

      <div className="relative z-10 container mx-auto px-4 pt-8">
        <div className="mb-8">
          <BackButton href={parentHref} />
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <div>
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-4xl md:text-5xl font-bold mb-2 text-foreground"
            >
              {title}
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground"
            >
              يعرض {filteredProducts.length} من {count} منتج
            </motion.p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="w-full md:w-80"
          >
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
          </motion.div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            لا توجد منتجات تطابق بحثك
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            <AnimatePresence>
              {filteredProducts.map((product, index) => (
                <ProductCard 
                  key={product.id}
                  name={product.name}
                  category={product.category}
                  index={index}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
