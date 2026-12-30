import { Link } from "@tanstack/react-router";
import { Menu, ShoppingBag } from "lucide-react";
import { useState } from "react";

import { BrandMark } from "@/components/brand-mark";
import { useCart } from "@/components/cart-provider";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export const navigation = [
  { label: "Home", to: "/" },
  { label: "About Ivie", to: "/about" },
  { label: "My Crochet Creations", to: "/creations" },
  { label: "My Creative Journey", to: "/journey" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
] as const;

export function SiteHeader() {
  const { itemCount, setIsOpen } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="bg-brown px-4 py-2 text-center text-xs tracking-wide text-primary-foreground">
        Crochet bags, home pieces & gifts · Order directly with Ivie
      </div>
      <header className="sticky top-0 z-40 border-b bg-background">
        <div className="mx-auto flex h-24 max-w-[1440px] items-center justify-between gap-5 px-5 sm:px-8 lg:px-12">
          <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="Yarn & Wonder by Ivie, home">
            <BrandMark />
            <span className="min-w-0">
              <span className="block font-display text-xl font-semibold leading-none tracking-tight sm:text-2xl">
                Yarn <span className="font-normal italic">&</span> Wonder
              </span>
              <span className="mt-1 block text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
                by Ivie
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-5 xl:flex" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                className="whitespace-nowrap text-[13px] font-medium text-muted-foreground underline-offset-8 transition-colors hover:text-foreground"
                activeProps={{ className: "text-foreground underline decoration-1" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="relative rounded-full"
              onClick={() => setIsOpen(true)}
              aria-label={`Open shopping bag, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
            >
              <ShoppingBag className="size-5" />
              <span className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-secondary text-[10px] font-semibold text-secondary-foreground">
                {itemCount}
              </span>
            </Button>

            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full xl:hidden" aria-label="Open navigation menu">
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[88%] bg-cream p-0 sm:max-w-md">
                <SheetHeader className="border-b p-6 text-left">
                  <SheetTitle className="flex items-center gap-2 font-display text-2xl">
                    <BrandMark className="size-8" /> Yarn & Wonder
                  </SheetTitle>
                  <SheetDescription>Browse crochet creations and send an order request.</SheetDescription>
                </SheetHeader>
                <nav className="flex flex-col p-4" aria-label="Mobile navigation">
                  {navigation.map((item, index) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      activeOptions={{ exact: item.to === "/" }}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between rounded-xl px-4 py-4 font-display text-2xl transition-colors hover:bg-sage"
                      activeProps={{ className: "bg-sage" }}
                    >
                      {item.label}
                      <span className="font-sans text-xs text-muted-foreground">0{index + 1}</span>
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}
