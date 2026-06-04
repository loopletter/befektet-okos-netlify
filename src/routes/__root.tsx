import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Az oldal nem található</h2>
        <p className="mt-2 text-sm text-muted-foreground">A keresett oldal nem létezik vagy átkerült.</p>
        <div className="mt-6">
          <Link to="/" className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            Vissza a főoldalra
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">Hiba történt</h1>
        <p className="mt-2 text-sm text-muted-foreground">Próbáld újra, vagy térj vissza a főoldalra.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">Újra</button>
          <a href="/" className="rounded-md border border-input px-4 py-2 text-sm font-medium">Főoldal</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "ETFKompasz – ETF, TBSZ és bróker útmutató magyar kezdő befektetőknek" },
      { name: "description", content: "Magyar nyelvű ETF, TBSZ és bróker útmutató kezdőknek. Lightyear, XTB, IBKR összehasonlítás, kamatos kamat és TBSZ adó kalkulátor 2026-ra." },
      { name: "author", content: "ETFKompasz" },
      { name: "theme-color", content: "#0f4b50" },
      { property: "og:title", content: "ETFKompasz – ETF, TBSZ és bróker útmutató magyar kezdő befektetőknek" },
      { property: "og:description", content: "Magyar nyelvű ETF, TBSZ és bróker útmutató kezdőknek. Lightyear, XTB, IBKR összehasonlítás, kamatos kamat és TBSZ adó kalkulátor 2026-ra." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "ETFKompasz" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "ETFKompasz – ETF, TBSZ és bróker útmutató magyar kezdő befektetőknek" },
      { name: "twitter:description", content: "Magyar nyelvű ETF, TBSZ és bróker útmutató kezdőknek. Lightyear, XTB, IBKR összehasonlítás, kamatos kamat és TBSZ adó kalkulátor 2026-ra." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/f270b9ff-895b-4332-8294-93ff57eebd56/id-preview-bf7b6de4--ac9b4194-c8b4-4818-90f7-01dfd6ee9ef2.lovable.app-1780575334521.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/f270b9ff-895b-4332-8294-93ff57eebd56/id-preview-bf7b6de4--ac9b4194-c8b4-4818-90f7-01dfd6ee9ef2.lovable.app-1780575334521.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" },
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "ETFKompasz",
        description: "Független magyar nyelvű ETF és TBSZ útmutató kezdő befektetőknek.",
      }),
    }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="hu">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1"><Outlet /></main>
        <Footer />
      </div>
    </QueryClientProvider>
  );
}
