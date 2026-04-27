import React from "react";
import { ProductListPage } from "@/components/ProductListPage";

export default function PlumbingSupply() {
  const products = Array.from({ length: 60 }, (_, i) => `منتج تغذية ${i + 1}`);

  return (
    <ProductListPage 
      title="تغذية"
      productNames={products}
      bgImage="/images/supply.png"
      category="plumbing"
      parentHref="/plumbing"
    />
  );
}
