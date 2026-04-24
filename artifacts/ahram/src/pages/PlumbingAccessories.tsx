import React from "react";
import { ProductListPage } from "@/components/ProductListPage";

export default function PlumbingAccessories() {
  return (
    <ProductListPage 
      title="اكسسوارات سباكة"
      count={60}
      bgImage="/images/plumbing-acc.png"
      category="plumbing"
      parentHref="/plumbing"
    />
  );
}
