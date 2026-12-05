export const business = {
  name: "Vixx Cakes",
  city: "Accra, Ghana",
  phoneDisplay: "+233 24 473 6998",
  phoneTel: "+233244736998",
  whatsapp: "233244736998",
  instagram: "https://www.instagram.com/vixxcakes/",
  instagramHandle: "@vixxcakes",
  facebook: "https://www.facebook.com/vixxcakes",
  facebookLabel: "facebook.com/vixxcakes",
  studio: "Pixel & Logic Studios",
};

export const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/collection", label: "Collection" },
  { to: "/custom-orders", label: "Custom orders" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export const occasions = [
  "Birthday",
  "Wedding",
  "Anniversary",
  "Engagement",
  "Baby celebration",
  "Corporate gathering",
  "Family gathering",
  "Other",
];

export const cakeSizes = [
  "Small",
  "Medium",
  "Large",
  "Tiered",
  "Loaf or bundt",
  "Not sure yet",
];

export function whatsappUrl(message) {
  const text = (
    message || "Hello Vixx Cakes, I would like to enquire about an order."
  ).trim();
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function productEnquiry(name) {
  return [
    `Hello Vixx Cakes, I would like to enquire about: ${name}.`,
    "",
    "Please share availability and pricing. This is an enquiry, not a confirmed order.",
  ].join("\n");
}

export function buildEnquiry(values) {
  const lines = ["Hello Vixx Cakes, I would like to enquire about a custom order.", ""];
  if (values.interest) lines.push(`Interest: ${values.interest}`);
  lines.push(`Name: ${values.name}`, `Phone: ${values.phone}`);
  if (values.email) lines.push(`Email: ${values.email}`);
  lines.push(
    `Occasion: ${values.occasion}`,
    `Preferred date: ${values.dateLabel}`,
    `Cake size: ${values.size}`,
    `Flavour: ${values.flavour}`,
    `Design: ${values.design}`,
    `Reference image: ${
      values.hasImage
        ? "I will send a reference image in this chat."
        : "No reference image."
    }`,
    "",
    "This is an enquiry only. Please let me know availability and pricing.",
  );
  return lines.join("\n");
}

const photos = {
  hero: {
    name: "hero",
    largeW: 1600,
    position: "center 42%",
    alt: "Placeholder photograph of a four-tier white cake with pale pink and cream roses",
  },
  weddingWhite: {
    name: "wedding-white",
    position: "center center",
    alt: "Placeholder photograph of a three-tier white cake with white roses and eucalyptus",
  },
  weddingReception: {
    name: "wedding-reception",
    position: "center 46%",
    alt: "Placeholder photograph of a white tiered cake on a reception table with flowers",
  },
  berry: {
    name: "celebration-berry",
    position: "center center",
    alt: "Placeholder photograph of a two-tier white cake topped with strawberries and blueberries",
  },
  cocoa: {
    name: "celebration-cocoa",
    position: "center center",
    alt: "Placeholder photograph of a round chocolate cake with piped swirls on a stand",
  },
  creamLayered: {
    name: "cream-layered",
    position: "center 58%",
    alt: "Placeholder photograph of a layered cream cake topped with red berries",
  },
  creamNaked: {
    name: "cream-naked",
    position: "center 68%",
    alt: "Placeholder photograph of a layered sponge and cream cake finished with fruit",
  },
  bundt: {
    name: "bundt",
    position: "center 58%",
    alt: "Placeholder photograph of a powdered bundt cake with almonds and berries",
  },
  loaf: {
    name: "loaf",
    position: "center center",
    alt: "Placeholder photograph of a glazed loaf cake on a wooden board",
  },
  creams: {
    name: "finger-creams",
    position: "center center",
    alt: "Placeholder photograph of small cream desserts in glass jars with strawberries",
  },
  minis: {
    name: "finger-minis",
    position: "center center",
    alt: "Placeholder photograph of small individual cakes arranged on a dark platter",
  },
  slice: {
    name: "gallery-slice",
    position: "center center",
    alt: "Placeholder photograph of a slice of layered cream cake with raspberries",
  },
};

function shot(key) {
  return photos[key];
}

export const categories = [
  {
    id: "wedding",
    name: "Wedding cakes",
    nav: "Wedding",
    index: "01",
    occasion: "Wedding",
    summary:
      "Tiered and finished cakes for weddings. Share the date, how many people you are hosting, and the finish you want — smooth icing, flowers, or something quieter.",
    feature: shot("weddingReception"),
    products: [
      {
        id: "floral-wedding",
        name: "Floral wedding cake",
        description:
          "A tall cake finished with flowers. Tell Vixx Cakes the palette, the number of tiers, and whether you would like fresh flowers or piped ones.",
        image: shot("hero"),
      },
      {
        id: "tiered-white",
        name: "White tiered cake",
        description:
          "Smooth white icing and a clean silhouette, with flowers only if you want them. A topper or monogram can be discussed in the enquiry.",
        image: shot("weddingWhite"),
      },
      {
        id: "reception-cake",
        name: "Reception cake",
        description:
          "A wedding cake styled for the reception table. Flowers around the cake, and any cakes for the guests, are agreed separately.",
        image: shot("weddingReception"),
      },
    ],
  },
  {
    id: "celebration",
    name: "Celebration cakes",
    nav: "Celebration",
    index: "02",
    summary:
      "Cakes for birthdays and other marked days. A theme, a colour, or a reference image is enough to start the conversation.",
    feature: shot("berry"),
    products: [
      {
        id: "fruit-celebration",
        name: "Fruit celebration cake",
        description:
          "A celebration cake finished with fruit. Share the occasion and any colours you would like to include or avoid.",
        image: shot("berry"),
      },
      {
        id: "cocoa-celebration",
        name: "Cocoa celebration cake",
        description:
          "A chocolate-finished cake for a birthday or another gathering. Flavour and size are confirmed when you enquire.",
        image: shot("cocoa"),
      },
    ],
  },
  {
    id: "cream",
    name: "Cream cakes",
    nav: "Cream",
    index: "03",
    summary:
      "Cream cakes with a softer finish, for celebrations that do not need a tall tier. Flavour and size are part of the enquiry.",
    feature: shot("creamNaked"),
    products: [
      {
        id: "layered-cream",
        name: "Layered cream cake",
        description:
          "Sponge and cream, with fruit on top if you would like it. Describe the flavour you have in mind, or say you are not sure yet.",
        image: shot("creamLayered"),
      },
      {
        id: "simple-cream",
        name: "Simple cream layers",
        description:
          "Visible layers of sponge and cream, finished simply. Useful when you want the cake itself, rather than a heavy decoration.",
        image: shot("creamNaked"),
      },
    ],
  },
  {
    id: "loaf-bundt",
    name: "Loaf & bundt cakes",
    nav: "Loaf & bundt",
    index: "04",
    summary:
      "Loaf and bundt cakes for gifting, an office, or a smaller table. Ask which flavours are being made when you message.",
    feature: shot("bundt"),
    products: [
      {
        id: "bundt-cake",
        name: "Bundt cake",
        description:
          "A ring cake with a straightforward finish. Pricing depends on flavour and how many you need.",
        image: shot("bundt"),
      },
      {
        id: "loaf-cake",
        name: "Loaf cake",
        description:
          "A loaf for gifting or a smaller gathering. Flavour is agreed on enquiry, so none is listed as a fixed menu item.",
        image: shot("loaf"),
      },
    ],
  },
  {
    id: "finger-foods",
    name: "Finger foods",
    nav: "Finger foods",
    index: "05",
    summary:
      "Small bites for a gathering, sweet or savoury. Say how many people you are hosting and what you would like on the table. These photographs are placeholders, not a fixed platter.",
    feature: shot("creams"),
    products: [
      {
        id: "sweet-bites",
        name: "Sweet bites",
        description:
          "Small desserts to serve with a cake or on their own. The selection is discussed before a price is given.",
        image: shot("creams"),
      },
      {
        id: "small-cakes",
        name: "Small cakes",
        description:
          "Individual pieces for a dessert table. Quantity, flavour, and finish are confirmed on WhatsApp.",
        image: shot("minis"),
      },
    ],
  },
];

export const gallery = [
  { ...shot("weddingWhite"), className: "g1" },
  { ...shot("cocoa"), className: "g2" },
  { ...shot("creamLayered"), className: "g3" },
  { ...shot("slice"), className: "g4" },
  { ...shot("loaf"), className: "g5" },
];

export function resolveInterest(value) {
  if (!value) return null;
  const needle = value.toLowerCase();
  for (const category of categories) {
    if (category.id === needle) {
      return { name: category.name, occasion: category.occasion || "" };
    }
    for (const product of category.products) {
      if (product.id === needle) {
        return { name: product.name, occasion: category.occasion || "" };
      }
    }
  }
  return null;
}

export function formatDate(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return iso;
  return new Date(year, month - 1, day).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function todayISO() {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}
