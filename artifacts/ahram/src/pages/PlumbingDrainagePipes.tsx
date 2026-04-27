import React from "react";
import { ProductListPage } from "@/components/ProductListPage";

export default function PlumbingDrainagePipes() {
  const products = Array.from({ length: 60 }, (_, i) => `ماسورة صرف ${i + 1}`);

  return (
    <ProductListPage 
      title="مواسير صرف"
      productNames={products}
      bgImage="/images/plumbing-bg.png"
      category="plumbing"
      parentHref="/plumbing/drainage"
    />
  );
}
