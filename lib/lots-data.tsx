import type { Lot } from "@/components/LotCard";

// Replace with an API call. `cat` values must match CATEGORY_LABELS below.
const L = (lot: number, title: string, cat: string, bid: number, bids: number): Lot =>
  ({ lot, title, cat, bid, bids, ends: "2d 4h" });

export const ALL_LOTS: Lot[] = [
  L(5, "Datejust 36 126234, Jubilee bracelet", "Watch", 8900, 14),
  L(9, "Speedmaster Professional Moonwatch", "Watch", 5200, 17),
  L(12, "Submariner Date 126610LN", "Watch", 11800, 23),
  L(15, "Santos de Cartier, large model", "Watch", 6100, 11),
  L(19, "Neverfull MM, Monogram canvas", "Bag", 1250, 12),
  L(23, "Kelly 28 Epsom, Palladium hardware", "Bag", 17800, 26),
  L(27, "Birkin 30 Togo, Gold hardware", "Bag", 14200, 31),
  L(33, "Classic Flap Medium, Caviar leather", "Bag", 7400, 19),
  L(36, "Love bracelet, 18k yellow gold", "Jewelry", 5600, 15),
  L(41, "Royal Oak 15400ST", "Watch", 21500, 18),
  L(47, "Diamond solitaire ring, 2.01 ct", "Jewelry", 19800, 8),
  L(52, "Alhambra pendant, onyx, 18k", "Jewelry", 2100, 7),
  L(58, "Diamond tennis bracelet, 18k", "Jewelry", 6400, 9),
  L(63, "Meisterstuck 149 fountain pen", "Accessory", 480, 4),
  L(66, "Cartier cufflinks, 18k white gold", "Accessory", 1350, 6),
];

export const CATEGORY_LABELS = [
  { value: "Watch", label: "Watches" },
  { value: "Bag", label: "Bags" },
  { value: "Jewelry", label: "Jewelry" },
  { value: "Accessory", label: "Accessories" },
];

// URL slug (from the landing page category cards) -> category value
export const SLUG_TO_CAT: Record<string, string> = {
  watches: "Watch",
  bags: "Bag",
  jewelry: "Jewelry",
  accessories: "Accessory",
};

export const PRICE_MAX = 25000;