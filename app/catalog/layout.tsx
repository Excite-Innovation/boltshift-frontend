import { Metadata } from "next";
import { Navbar, NavbarMobile } from "@/components/navigation/navbar";
import { Footer } from "@/components/footer/footer-section";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),

  title: "Product Catalog",

  description:
    "Browse our catalog of products on Sellex. Discover electronics, fashion, accessories, and more at great prices.",

  openGraph: {
    url: "/catalog",
    title: "Product Catalog | Sellex Shopper",
    description:
      "Explore a wide range of products on Sellex. Find the best deals across multiple categories.",
    siteName: "Sellex Shopper",
    images: [
      {
        url: "/opengraph-image.png",
        width: 7680,
        height: 4320,
        alt: "Sellex Catalog",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Product Catalog | Sellex Shopper",
    description:
      "Browse products across categories on Sellex and find what you need.",
    images: ["/opengraph-image.png"],
  },
};

export default function CatalogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden">
      {/* Navbar */}
      <div>
        <div className="hidden md:block">
          <Navbar />
        </div>
        <div className="block md:hidden">
          <NavbarMobile />
        </div>
      </div>

      {children}

      <Footer />
    </div>
  );
}
