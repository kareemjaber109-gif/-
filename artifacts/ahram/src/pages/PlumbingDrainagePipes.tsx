import React from "react";
import { ProductListPage } from "@/components/ProductListPage";

export default function PlumbingDrainagePipes() {
  return (
    <ProductListPage 
      title="مواسير صرف"
      count={60}
      bgImage="/images/plumbing-bg.png"
      category="plumbing"
      parentHref="/plumbing/drainage"
    />
  );
}
