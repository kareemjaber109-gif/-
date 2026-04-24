import { Link } from "wouter";
import { Home } from "lucide-react";
import { Button } from "./ui/button";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <div className="flex items-center gap-3 cursor-pointer group">
            <img
              src="/logo.jpeg"
              alt="شركة الاهرام الحديثة"
              className="h-10 w-10 rounded-lg object-cover ring-1 ring-primary/30 group-hover:ring-primary/60 transition"
            />
            <span className="hidden sm:inline-block font-bold text-lg text-primary">
              الاهرام الحديثة
            </span>
          </div>
        </Link>

        <Link href="/">
          <Button variant="ghost" size="icon" className="rounded-full">
            <Home className="h-5 w-5" />
          </Button>
        </Link>
      </div>
    </nav>
  );
}
