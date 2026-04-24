import React from "react";
import { ProductListPage } from "@/components/ProductListPage";

export default function Construction() {
  return (
    <ProductListPage 
      title="ادوات معمار"
      count={100}
      bgImage="/images/construction-bg.png"
      category="construction"
      parentHref="/"
    />
  );
}
