import { Metadata } from "next";

import { WishlistPageClient } from "@/app/wishlist/wishlist-page-client";

// Page Metadata
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),

  title: "Wishlist",

  description:
    "Save products you love to your wishlist and revisit them anytime. Keep track of favorite items, compare options, and shop faster when you're ready to buy.",

  openGraph: {
    url: "/wishlist",
    title: "Wishlist | Sellex Shopper",
    description:
      "Explore a wide range of products on Sellex. Find the best deals across multiple categories.",
    siteName: "Sellex Shopper",
    images: [
      {
        url: "/opengraph-image.png",
        width: 7680,
        height: 4320,
        alt: "Sellex Shopper Wishlist",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Wishlist | Sellex Shopper",
    description:
      "Save products you love to your wishlist and revisit them anytime on Sellex Shopper.",
    images: ["/opengraph-image.png"],
  },
};

export default function WishlistPage() {
  return <WishlistPageClient />;
}
