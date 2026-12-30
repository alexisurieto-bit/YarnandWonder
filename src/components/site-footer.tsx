import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { BrandMark } from "@/components/brand-mark";
import { navigation } from "@/components/site-header";

export function SiteFooter() {
  return (
    <footer className="bg-brown text-primary-foreground">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 border-b border-primary-foreground/20 pb-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <BrandMark className="size-11" />
              <span className="font-display text-3xl">Yarn <span className="italic">&</span> Wonder</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-primary-foreground/75">
              Crochet bags, blankets, toys and home pieces. Choose your favourites and send an order request to Ivie.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary-foreground/60">Explore</p>
            <nav className="mt-5 grid gap-3" aria-label="Footer navigation">
              {navigation.slice(1, 4).map((item) => (
                <Link key={item.to} to={item.to} className="w-fit text-sm hover:underline hover:underline-offset-4">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary-foreground/60">Say hello</p>
            <p className="mt-5 max-w-xs text-sm leading-7 text-primary-foreground/75">
              Ask about a piece, a different colour or the size you need. Ivie will confirm the details before you pay.
            </p>
            <Link to="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline">
              Contact Ivie <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-7 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Yarn & Wonder by Ivie</p>
          <p>A crochet collection by Ivie.</p>
        </div>
      </div>
    </footer>
  );
}
