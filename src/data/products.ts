export interface Product {
  id: string;
  name: string;
  price: number;
  images: string[];
  hook: string;
  details: {
    material: string;
    fit: string;
    neckline: string;
    closure: string;
    length: string;
  };
  styleNotes: string;
  careInstructions: string[];
  colors: string[];
  sizes: string[];
  category: string;
}

export const products: Product[] = [
  {
    id: "p1",
    name: "Floral Midi Slip Dress",
    price: 10320.00,
    images: [
      "https://images.unsplash.com/photo-1515347619152-14115893a466?q=80&w=1200&h=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=1200&h=1800&auto=format&fit=crop"
    ],
    hook: "Effortlessly blend 90s nostalgia with modern elegance. This Floral Midi Dress features a sleek silhouette perfect for sunset dinners or city strolls.",
    details: {
      material: "100% Organic Silk",
      fit: "Slim fit",
      neckline: "Square neck",
      closure: "Hidden back zipper",
      length: "Midi"
    },
    styleNotes: "Pair with chunky loafers and a baguette bag for a full 199x aesthetic, or dress it down with clean white sneakers.",
    careInstructions: [
      "Machine wash cold on a gentle cycle.",
      "Hang to dry (do not tumble dry).",
      "Warm iron if needed."
    ],
    colors: ["Black Floral", "Cream Floral"],
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "Dresses"
  },
  {
    id: "p2",
    name: "Oversized Linen Blazer",
    price: 15120.00,
    images: [
      "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?q=80&w=1200&h=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1550639525-c97d455acf70?q=80&w=1200&h=1800&auto=format&fit=crop"
    ],
    hook: "The ultimate power piece with a relaxed attitude. This Oversized Linen Blazer drapes perfectly for that 'borrowed from the boys' look.",
    details: {
      material: "100% European Linen",
      fit: "Oversized",
      neckline: "Notch lapel",
      closure: "Single button front",
      length: "Below hip"
    },
    styleNotes: "Throw over a silk slip dress for evening contrast, or pair with vintage denim and a ribbed tank for weekend coffee runs.",
    careInstructions: [
      "Dry clean only.",
      "Cool iron on reverse."
    ],
    colors: ["Oatmeal", "Charcoal", "Olive"],
    sizes: ["S", "M", "L"],
    category: "Outerwear"
  },
  {
    id: "p3",
    name: "Ribbed Knit Halter Top",
    price: 4720.00,
    images: [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1200&h=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&h=1800&auto=format&fit=crop"
    ],
    hook: "A 90s staple reimagined. This Ribbed Knit Halter hugs the body and offers a flattering shoulder-baring silhouette.",
    details: {
      material: "95% Cotton, 5% Elastane",
      fit: "True to size, form-fitting",
      neckline: "Halter",
      closure: "Tie back",
      length: "Cropped"
    },
    styleNotes: "Tuck into high-waisted wide-leg trousers or style with low-rise denim for a true Y2K throwback.",
    careInstructions: [
      "Machine wash cold with like colors.",
      "Lay flat to dry.",
      "Do not bleach."
    ],
    colors: ["White", "Black", "Dusty Blue"],
    sizes: ["XS", "S", "M", "L"],
    category: "Tops"
  },
  {
    id: "p4",
    name: "Wide Leg Tailored Trousers",
    price: 11600.00,
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&h=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?q=80&w=1200&h=1800&auto=format&fit=crop"
    ],
    hook: "Fluid movement meets sharp tailoring. These Wide Leg Trousers elongate the leg and sit perfectly at the natural waist.",
    details: {
      material: "Wool Blend (70% Wool, 30% Recycled Polyester)",
      fit: "Relaxed wide leg",
      neckline: "N/A",
      closure: "Zip fly with hook-and-bar",
      length: "Full length"
    },
    styleNotes: "Style with a fitted bodysuit to balance the volume, or go full oversized with a chunky knit sweater.",
    careInstructions: [
      "Dry clean recommended.",
      "Machine wash cold on delicate.",
      "Line dry."
    ],
    colors: ["Navy", "Camel", "Black"],
    sizes: ["24", "25", "26", "27", "28", "29", "30", "31", "32"],
    category: "Bottoms"
  }
];
