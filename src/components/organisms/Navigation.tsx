import Link from "next/link";
import { Button } from "@/components/atoms/ui/button";

interface NavigationProps {
  currentPage?: string;
}

export function Navigation({ currentPage = "home" }: NavigationProps) {
  return (
    <nav className="flex justify-between items-center p-6">
      <Link href="/">
        <Button variant="ghost" className="text-2xl font-bold">
          Portfolio
        </Button>
      </Link>
      <div className="flex gap-4">
        <Link href="/">
          <Button variant={currentPage === "home" ? "default" : "ghost"}>
            Home
          </Button>
        </Link>
        <Link href="/portfolio">
          <Button variant={currentPage === "portfolio" ? "default" : "ghost"}>
            Portfolio
          </Button>
        </Link>
      </div>
    </nav>
  );
}