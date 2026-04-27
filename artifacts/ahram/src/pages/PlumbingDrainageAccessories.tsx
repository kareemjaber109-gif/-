import React from "react";
import { ProductListPage } from "@/components/ProductListPage";

export default function PlumbingDrainageAccessories() {
  const products = Array.from({ length: 60 }, (_, i) => `اكسسوار صرف ${i + 1}`);

  return (
    <ProductListPage 
      title="اكسسوارات صرف"
      productNames={products}
      bgImage="/images/drainage.png"
      category="plumbing"
      parentHref="/plumbing/drainage"
    />
  );
}
