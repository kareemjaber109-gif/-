import React from "react";
import { ProductListPage } from "@/components/ProductListPage";

export default function ElectricalFinishing() {
  return (
    <ProductListPage 
      title="تشطيب كهرباء"
      count={60}
      bgImage="/images/elec-finish.png"
      category="electrical"
      parentHref="/electrical"
    />
  );
}
