import React from "react";
import { SubcategoryGrid } from "@/components/SubcategoryGrid";
import { CategoryCard } from "@/components/CategoryCard";

export default function PlumbingDrainage() {
  return (
    <SubcategoryGrid title="صرف" parentHref="/plumbing">
      <CategoryCard 
        title="مواسير" 
        href="/plumbing/drainage/pipes" 
        imageSrc="/images/drainage.png" 
        accentColor="bg-blue-500"
        delay={0.1}
      />
      <CategoryCard 
        title="اكسسوارات" 
        href="/plumbing/drainage/accessories" 
        imageSrc="/images/plumbing-acc.png" 
        accentColor="bg-blue-500"
        delay={0.2}
      />
    </SubcategoryGrid>
  );
}
