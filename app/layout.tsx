import { ThemeProvider } from "@/components/theme-provider";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { inter } from "@/lib/fonts";
import { Toaster } from "@/components/ui/sonner";
import InstallPrompt from "@/components/install-prompt";
import Script from "next/script";
import { AppShell } from "@/components/app-shell";
import { ServiceWorkerBootstrap } from "@/components/service-worker-bootstrap";
import "./globals.css";

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

/* METADATA CONFIGURATION */
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),

  title: {
    default: "Sellex Shopper",
    template: "%s | Sellex Shopper",
  },

  description:
    "Modern e-commerce platform designed to help stores showcase, manage, and sell their products seamlessly.",

  icons: {
    apple: [
      {
        url: "/icons/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },

  appleWebApp: {
    capable: true,
    title: "Sellex Shopper",
    statusBarStyle: "default",
  },

  openGraph: {
    url: "/",
    title: "Sellex Shopper",
    description:
      "Modern e-commerce platform designed to help stores showcase, manage, and sell their products seamlessly.",
    siteName: "Sellex Shopper",
    images: [
      {
        url: "/opengraph-image.png",
        width: 7680,
        height: 4320,
        alt: "Sellex Shopper",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Sellex Shopper",
    description:
      "Modern e-commerce platform designed to help stores showcase, manage, and sell their products seamlessly.",
    images: ["/opengraph-image.png"],
  },
};

/* VIEWPORT CONFIGURATION */
export const viewport = {
  themeColor: "#F5F5F5",
};

/* ROOT LAYOUT COMPONENT */
export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <head>
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>

      <body>
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-L40XS5KNBN"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', 'G-L40XS5KNBN');
          `}
        </Script>

        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <ServiceWorkerBootstrap />
          <AppShell>{children}</AppShell>
        </ThemeProvider>
        <Toaster />
        <InstallPrompt />
      </body>
    </html>
  );
}
