import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { CartProvider } from "@/components/cart-provider";
import { CartDrawer } from "@/components/cart-drawer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Toaster } from "@/components/ui/sonner";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <main className="flex min-h-[65vh] items-center justify-center bg-blue px-4 py-20">
      <div className="max-w-lg text-center">
        <p className="font-display text-8xl italic">404</p>
        <h1 className="mt-4 font-display text-4xl">A loose thread.</h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">We couldn’t find that page. Return home to browse the collection.</p>
        <Link to="/" className="mt-7 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground">Return home</Link>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main className="flex min-h-[65vh] items-center justify-center bg-rose px-4 py-20">
      <div className="max-w-md text-center">
        <h1 className="font-display text-4xl">This page caught on a loose loop.</h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">Something went wrong while loading. You can try again or return home.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button onClick={() => { router.invalidate(); reset(); }} className="cursor-pointer rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground">Try again</button>
          <Link to="/" className="rounded-full border bg-background px-6 py-3 text-sm font-medium">Return home</Link>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Yarn & Wonder by Ivie" },
      { name: "description", content: "Crochet bags, blankets, toys and home pieces from Yarn & Wonder by Ivie. Browse and send an order request." },
      { name: "author", content: "Yarn & Wonder by Ivie" },
      { property: "og:title", content: "Yarn & Wonder by Ivie" },
      { property: "og:description", content: "Crochet bags, blankets, toys and home pieces from Yarn & Wonder by Ivie. Browse and send an order request." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500&display=swap" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <SiteHeader />
        <Outlet />
        <SiteFooter />
        <CartDrawer />
        <Toaster />
      </CartProvider>
    </QueryClientProvider>
  );
}
