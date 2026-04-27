import React from "react";
import { ProductListPage } from "@/components/ProductListPage";

export default function PlumbingAccessories() {
  const products = Array.from({ length: 60 }, (_, i) => `اكسسوار سباكة ${i + 1}`);

  return (
    <ProductListPage 
      title="اكسسوارات سباكة"
      productNames={products}
      bgImage="/images/plumbing-acc.png"
      category="plumbing"
      parentHref="/plumbing"
    />
  );
}
