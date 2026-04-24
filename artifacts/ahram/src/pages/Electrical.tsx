import React from "react";
import { SubcategoryGrid } from "@/components/SubcategoryGrid";
import { CategoryCard } from "@/components/CategoryCard";

export default function Electrical() {
  return (
    <SubcategoryGrid title="ادوات كهرباء" parentHref="/">
      <CategoryCard 
        title="تأسيس" 
        href="/electrical/installation" 
        imageSrc="/images/elec-install.png" 
        accentColor="bg-amber-500"
        delay={0.1}
      />
      <CategoryCard 
        title="تشطيب" 
        href="/electrical/finishing" 
        imageSrc="/images/elec-finish.png" 
        accentColor="bg-amber-500"
        delay={0.2}
      />
    </SubcategoryGrid>
  );
}
