"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag } from "lucide-react";
import { Badge } from "@/components/atoms/badge";
import { Button } from "@/components/atoms/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/atoms/dropdown-menu";
import { NAV_LINKS } from "@/constants/navigation";
import { BRAND_NAME } from "@/constants";
import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  cartCount: number;
  onOpenCart: () => void;
};

export function SiteHeader({ cartCount, onOpenCart }: SiteHeaderProps) {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href;

  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 lg:px-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold text-foreground">
          <span className="rounded-full bg-primary px-3 py-1 text-primary-foreground">{BRAND_NAME}</span>
        </Link>
        <nav className="hidden items-center gap-4 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium text-muted-foreground transition hover:text-foreground",
                isActive(link.href) && "text-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="icon" className="relative md:hidden" onClick={onOpenCart}>
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 ? <Badge className="absolute -right-2 -top-2 h-5 w-5 justify-center p-0">{cartCount}</Badge> : null}
          </Button>
          <Button className="relative hidden md:inline-flex" onClick={onOpenCart}>
            <ShoppingBag className="mr-2 h-4 w-4" />
            Cart
            {cartCount > 0 ? <Badge variant="secondary" className="ml-2">{cartCount}</Badge> : null}
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {NAV_LINKS.map((link) => (
                <DropdownMenuItem key={link.href} asChild>
                  <Link href={link.href}>{link.label}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
