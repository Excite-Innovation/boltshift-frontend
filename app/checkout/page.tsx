import { Metadata } from "next";

import { CheckoutPageClient } from "@/app/checkout/checkout-page-client";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),

  title: "Checkout",

  description:
    "Complete your Sellex order with delivery and payment details.",

  openGraph: {
    url: "/checkout",
    title: "Checkout | Sellex Shopper",
    description: "Complete your Sellex Shopper order securely.",
    siteName: "Sellex Shopper",
    images: [
      {
        url: "/opengraph-image.png",
        width: 7680,
        height: 4320,
        alt: "Sellex Checkout",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Checkout | Sellex Shopper",
    description: "Complete your Sellex order on Sellex.",
    images: ["/opengraph-image.png"],
  },
};

type CheckoutPageProps = {
  searchParams?: Promise<{
    items?: string | string[];
  }>;
};

export default async function CheckoutPage({
  searchParams,
}: CheckoutPageProps) {
  const params = await searchParams;
  const itemsParam = Array.isArray(params?.items)
    ? params.items[0]
    : params?.items;

  return <CheckoutPageClient itemsParam={itemsParam} />;
}
