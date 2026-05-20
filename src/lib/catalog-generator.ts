import heelFileNames from "@/data/heels.json";
import shoeFileNames from "@/data/shoes.json";
import { BRANDS_BY_CATEGORY, CATEGORIES } from "@/lib/constants";
import { roundRating, slugify } from "@/lib/utils";
import { Category, ProductRecord } from "@/types";

type ImageSet = {
  label: string;
  images: [string, string, string];
};

function encodePublicPath(folder: string, fileName: string) {
  return `/${folder}/${fileName.split("/").map((part) => encodeURIComponent(part)).join("/")}`;
}

function getLocalImageSets(folder: "shoes" | "heels", prefix: string, files: string[]): ImageSet[] {
  const sets: ImageSet[] = [];

  for (let index = 0; index < files.length; index += 1) {
    const first = files[index];
    const second = files[(index + 1) % files.length];
    const third = files[(index + 2) % files.length];

    if (!first || !second || !third) {
      continue;
    }

    sets.push({
      label: `${prefix} ${index + 1}`,
      images: [
        encodePublicPath(folder, first),
        encodePublicPath(folder, second),
        encodePublicPath(folder, third),
      ],
    });
  }

  return sets;
}

const localShoes = getLocalImageSets("shoes", "Shoe", shoeFileNames);
const localHeels = getLocalImageSets("heels", "Heel", heelFileNames);

const imageBank: Record<Category, ImageSet[]> = {
  Tops: [
    {
      label: "Mono",
      images: [
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      label: "Street",
      images: [
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      label: "Softline",
      images: [
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      label: "Studio",
      images: [
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      label: "Everyday",
      images: [
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      label: "Canvas",
      images: [
        "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&w=1200&q=80",
      ],
    },
  ],
  Jeans: [
    {
      label: "Indigo",
      images: [
        "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      label: "Raw",
      images: [
        "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1506629905607-d9f6e0f7f542?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      label: "Blueway",
      images: [
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      label: "Axis",
      images: [
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      label: "Harbor",
      images: [
        "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      label: "Forge",
      images: [
        "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=1200&q=80",
      ],
    },
  ],
  Dresses: [
    {
      label: "Runway",
      images: [
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      label: "Tailored",
      images: [
        "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1465406325903-9d93ee82f613?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      label: "Capsule",
      images: [
        "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      label: "Atelier",
      images: [
        "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      label: "Luxe",
      images: [
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      label: "Resort",
      images: [
        "https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1506629905607-d9f6e0f7f542?auto=format&fit=crop&w=1200&q=80",
      ],
    },
  ],
  Shoes: [
    ...(localShoes.length
      ? localShoes
      : [
          {
            label: "Shoe 1",
            images: [
              "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
              "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=80",
              "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1200&q=80",
            ] as [string, string, string],
          },
        ]),
  ],
  Heels: [
    ...(localHeels.length
      ? localHeels
      : [
          {
            label: "Heel 1",
            images: [
              "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1200&q=80",
              "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1200&q=80",
              "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?auto=format&fit=crop&w=1200&q=80",
            ] as [string, string, string],
          },
        ]),
  ],
  Outerwear: [
    {
      label: "Layered",
      images: [
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1506629905607-d9f6e0f7f542?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      label: "Tailored",
      images: [
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      label: "Studio",
      images: [
        "https://images.unsplash.com/photo-1465406325903-9d93ee82f613?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      label: "Winter",
      images: [
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      label: "Resort",
      images: [
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      label: "Minimal",
      images: [
        "https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=1200&q=80",
      ],
    },
  ],
};

const descriptors = [
  "Essential",
  "Signature",
  "Altitude",
  "Studio",
  "Prime",
  "Nova",
  "Apex",
  "Weekend",
  "Motion",
  "Core",
  "Edge",
  "Craft",
  "Select",
  "Heritage",
];

const editions = ["Edition", "Series", "Line", "Form", "Mode", "Cut", "Issue", "Class", "Wave"];

const nouns: Record<Category, string[]> = {
  Tops: ["Cotton Top", "Box Fit Top", "Graphic Top", "Everyday Blouse", "Soft Touch Shirt", "Oversized Top"],
  Jeans: ["Slim Jeans", "Relaxed Denim", "Classic Blue Jean", "Tapered Jean", "Wide Leg Denim", "Raw Denim"],
  Shoes: ["Runner", "Court Sneaker", "Trail Shoe", "Slip-On", "Street Trainer", "Leather Low"],
  Heels: ["Block Heel", "Stiletto Heel", "Evening Heel", "Strappy Heel", "Pump Heel", "Party Heel"],
  Dresses: ["Midi Dress", "Maxi Dress", "Evening Dress", "Wrap Dress", "Satin Dress", "Summer Dress"],
  Outerwear: ["Utility Jacket", "Tailored Coat", "Layered Blazer", "Longline Coat", "Winter Jacket", "Minimal Trench"],
};

export function generateCatalogProducts(countPerCategory = 84): ProductRecord[] {
  const products: ProductRecord[] = [];

  CATEGORIES.forEach((category) => {
    const brands = BRANDS_BY_CATEGORY[category];
    const totalForCategory =
      category === "Shoes" && localShoes.length ? localShoes.length :
      category === "Heels" && localHeels.length ? localHeels.length :
      countPerCategory;

    for (let index = 0; index < totalForCategory; index += 1) {
      const brand = brands[index % brands.length];
      const descriptor = descriptors[index % descriptors.length];
      const noun = nouns[category][index % nouns[category].length];
      const imageSet = imageBank[category][index % imageBank[category].length];
      const edition = editions[index % editions.length];
      const name = `${brand} ${descriptor} ${imageSet.label} ${noun} ${edition} ${index + 1}`;
      const slug = `${slugify(name)}-${index + 1}`;
      const priceBase =
        category === "Shoes" ? 78 :
        category === "Heels" ? 88 :
        category === "Dresses" ? 72 :
        category === "Outerwear" ? 96 :
        category === "Jeans" ? 58 :
        36;

      products.push({
        _id: `demo-${slug}`,
        name,
        slug,
        price: priceBase + (index % 14) * 6,
        description: `${name} is designed for shoppers who want a polished blend of comfort, functionality, and modern styling. It fits seamlessly into a premium digital catalog and works well as a hero product or collection staple.`,
        category,
        brand,
        images: imageSet.images,
        stock: 8 + (index % 28),
        rating: roundRating(4.1 + ((index % 9) * 0.1)),
        featured: index < 6,
        specs: [
          "Responsive merchandising-ready presentation",
          "Premium materials and quality-focused finish",
          "Fast-moving inventory slot with admin support",
        ],
      });
    }
  });

  return products;
}
