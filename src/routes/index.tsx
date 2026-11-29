import { createFileRoute } from "@tanstack/react-router";
import CoffeeWebsite from "@/components/coffee/CoffeeWebsite";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MORNING BREW — Your Morning, Our Perfect Brew" },
      {
        name: "description",
        content:
          "Temukan kehangatan di setiap tegukan bersama MORNING BREW. Jelajahi menu specialty coffee, racikan signature, dan ruang untuk cerita yang berarti.",
      },
      { property: "og:title", content: "MORNING BREW — Your Morning, Our Perfect Brew" },
      {
        property: "og:description",
        content:
          "Wake Up. Slow Down. Brew Better. Temukan menu kopi dan momen hangat di MORNING BREW.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CoffeeWebsite,
});
