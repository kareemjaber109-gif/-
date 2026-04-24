import React from "react";
import { ProductListPage } from "@/components/ProductListPage";

export default function ElectricalInstallation() {
  return (
    <ProductListPage 
      title="تأسيس كهرباء"
      count={60}
      bgImage="/images/elec-install.png"
      category="electrical"
      parentHref="/electrical"
    />
  );
}
