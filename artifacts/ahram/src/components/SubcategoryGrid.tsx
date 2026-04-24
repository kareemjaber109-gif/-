import React from "react";
import { BackButton } from "./BackButton";

interface SubcategoryGridProps {
  title: string;
  parentHref: string;
  children: React.ReactNode;
}

export function SubcategoryGrid({ title, parentHref, children }: SubcategoryGridProps) {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <BackButton href={parentHref} />
      </div>
      <h1 className="text-4xl font-bold mb-12 text-primary">{title}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {children}
      </div>
    </div>
  );
}
