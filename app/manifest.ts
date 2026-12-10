import { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sellex Shopper",
    short_name: "Sellex Shopper",
    description: "Enjoy effortless shopping as you explore and discover your favorite stores in one convenient place.",
    id: "/",
    scope: "/",
    start_url: "/",
    display: "standalone",
    display_override: ["minimal-ui", "fullscreen"],
    background_color: "#ffffff",
    theme_color: "#FFFFFF",
    categories: ["shopping", "lifestyle"],
    launch_handler: {
      client_mode: "navigate-existing",
    } as any,
    shortcuts: [
      {
        name: "Cart",
        short_name: "Cart",
        description: "Open your shopping cart.",
        url: "/cart",
        icons: [
          {
            src: "/icons/icon-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
        ],
      },
      {
        name: "Wishlist",
        short_name: "Wishlist",
        description: "Open your saved items.",
        url: "/wishlist",
        icons: [
          {
            src: "/icons/icon-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
        ],
      },
      {
        name: "Catalog",
        short_name: "Catalog",
        description: "Open the product catalog.",
        url: "/catalog",
        icons: [
          {
            src: "/icons/icon-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
        ],
      },
    ],
    icons: [
            {
                src: "/icons/favicon-16x16.png",
                sizes: "16x16",
                type: "image/png",
            },
            {
                src: "/icons/favicon-32x32.png",
                sizes: "32x32",
                type: "image/png",
            },
            {
                src: "/icons/icon-48x48.png",
                sizes: "48x48",
                type: "image/png",
            },
            {
                src: "/icons/icon-64x64.png",
                sizes: "64x64",
                type: "image/png",
            },
            {
                src: "/icons/shortcut-96x96.png",
                sizes: "96x96",
                type: "image/png",
            },
            {
                src: "/icons/icon-128x128.png",
                sizes: "128x128",
                type: "image/png",
            },
            {
                src: "/icons/icon-144x144.png",
                sizes: "144x144",
                type: "image/png",
            },
            {
                src: "/icons/icon-152x152.png",
                sizes: "152x152",
                type: "image/png",
            },
            {
                src: "/icons/icon-167x167.png",
                sizes: "167x167",
                type: "image/png",
            },
            {
                src: "/icons/apple-touch-icon.png",
                sizes: "180x180",
                type: "image/png",
            },
            {
                src: "/icons/android-chrome-192x192.png",
                sizes: "192x192",
                type: "image/png",
            },
            {
                src: "/icons/icon-192x192.png",
                sizes: "192x192",
                type: "image/png",
            },
            {
                src: "/icons/icon-256x256.png",
                sizes: "256x256",
                type: "image/png",
            },
            {
                src: "/icons/icon-384x384.png",
                sizes: "384x384",
                type: "image/png",
            },
            {
                src: "/icons/android-chrome-512x512.png",
                sizes: "512x512",
                type: "image/png",
            },
            {
                src: "/icons/icon-512x512.png",
                sizes: "512x512",
                type: "image/png",
            },
            {
                src: "/icons/icon-192x192-maskable.png",
                sizes: "192x192",
                type: "image/png",
                purpose: "maskable",
            },
            {
                src: "/icons/icon-512x512-maskable.png",
                sizes: "512x512",
                type: "image/png",
                purpose: "maskable",
            },
        ],
    screenshots: [
            {
                src: "/screenshots/screenshot-desktop-1.png",
                sizes: "1920x1080",
                type: "image/png",
                form_factor: "wide",
                label: "Sellex Back Office desktop",
            },
            {
                src: "/screenshots/screenshot-desktop-2.png",
                sizes: "1920x1080",
                type: "image/png",
                form_factor: "wide",
                label: "Sellex Back Office desktop",
            },
            {
                src: "/screenshots/screenshot-desktop-3.png",
                sizes: "1920x1080",
                type: "image/png",
                form_factor: "wide",
                label: "Sellex Back Office desktop",
            },
            {
                src: "/screenshots/screenshot-desktop-4.png",
                sizes: "1920x1080",
                type: "image/png",
                form_factor: "wide",
                label: "Sellex Back Office desktop",
            },
            {
                src: "/screenshots/screenshot-desktop-5.png",
                sizes: "1920x1080",
                type: "image/png",
                form_factor: "wide",
                label: "Sellex Back Office desktop",
            },
            {
                src: "/screenshots/screenshot-mobile-1.png",
                sizes: "1080x1920",
                type: "image/png",
                form_factor: "narrow",
                label: "Sellex Back Office mobile",
            },
            {
                src: "/screenshots/screenshot-mobile-2.png",
                sizes: "1080x1920",
                type: "image/png",
                form_factor: "narrow",
                label: "Sellex Back Office mobile",
            },
            {
                src: "/screenshots/screenshot-mobile-3.png",
                sizes: "1080x1920",
                type: "image/png",
                form_factor: "narrow",
                label: "Sellex Back Office mobile",
            },
            {
                src: "/screenshots/screenshot-mobile-4.png",
                sizes: "1080x1920",
                type: "image/png",
                form_factor: "narrow",
                label: "Sellex Back Office mobile",
            },
            {
                src: "/screenshots/screenshot-mobile-5.png",
                sizes: "1080x1920",
                type: "image/png",
                form_factor: "narrow",
                label: "Sellex Back Office mobile",
            },
        ],
  }
}
