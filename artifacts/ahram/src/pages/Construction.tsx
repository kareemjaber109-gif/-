import React from "react";
import { ProductListPage } from "@/components/ProductListPage";

export default function Construction() {
  const products = Array.from({ length: 100 }, (_, i) => `منتج معمار ${i + 1}`);

  return (
    <ProductListPage 
      title="ادوات معمار"
      productNames={products}
      bgImage="/images/construction-bg.png"
      category="construction"
      parentHref="/"
    />
  );
}
