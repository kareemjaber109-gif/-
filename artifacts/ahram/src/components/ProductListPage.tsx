import { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProductCard } from "./ProductCard";
import { BackButton } from "./BackButton";

interface ProductListPageProps {
  title: string;
  count?: number;
  productNames?: string[];
  bgImage: string;
  category: "plumbing" | "electrical" | "construction";
  parentHref: string;
}

export function ProductListPage({ title, count = 0, productNames = [], bgImage, category, parentHref }: ProductListPageProps) {
  const products = useMemo(() => {
    const finalCount = productNames.length > 0 ? productNames.length : count;
    return Array.from({ length: finalCount }, (_, i) => ({
      id: i + 1,
      name: productNames[i] || `منتج ${i + 1}`,
      category
    }));
  }, [count, productNames, category]);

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

        <div className="mb-12 text-center md:text-right">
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
            {count} منتج
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          <AnimatePresence>
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                name={product.name}
                category={product.category}
                index={index}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
