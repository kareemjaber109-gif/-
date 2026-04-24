import React from "react";
import { SubcategoryGrid } from "@/components/SubcategoryGrid";
import { CategoryCard } from "@/components/CategoryCard";

export default function Plumbing() {
  return (
    <SubcategoryGrid title="ادوات سباكة" parentHref="/">
      <CategoryCard 
        title="صرف" 
        href="/plumbing/drainage" 
        imageSrc="/images/drainage.png" 
        accentColor="bg-blue-500"
        delay={0.1}
      />
      <CategoryCard 
        title="تغذية" 
        href="/plumbing/supply" 
        imageSrc="/images/supply.png" 
        accentColor="bg-blue-500"
        delay={0.2}
      />
      <CategoryCard 
        title="اكسسوارات" 
        href="/plumbing/accessories" 
        imageSrc="/images/plumbing-acc.png" 
        accentColor="bg-blue-500"
        delay={0.3}
      />
    </SubcategoryGrid>
  );
}
