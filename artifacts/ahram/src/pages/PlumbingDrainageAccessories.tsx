import React from "react";
import { ProductListPage } from "@/components/ProductListPage";

export default function PlumbingDrainageAccessories() {
  return (
    <ProductListPage 
      title="اكسسوارات صرف"
      count={60}
      bgImage="/images/drainage.png"
      category="plumbing"
      parentHref="/plumbing/drainage"
    />
  );
}
