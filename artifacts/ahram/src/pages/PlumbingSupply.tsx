import React from "react";
import { ProductListPage } from "@/components/ProductListPage";

export default function PlumbingSupply() {
  return (
    <ProductListPage 
      title="تغذية"
      count={60}
      bgImage="/images/supply.png"
      category="plumbing"
      parentHref="/plumbing"
    />
  );
}
