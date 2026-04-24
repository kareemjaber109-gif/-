import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "./ui/button";

export function BackButton({ href }: { href: string }) {
  return (
    <Link href={href}>
      <Button variant="outline" className="gap-2 rtl:flex-row-reverse bg-background/50 backdrop-blur-sm hover:bg-background/80">
        <ArrowRight className="h-4 w-4" />
        <span>رجوع</span>
      </Button>
    </Link>
  );
}
