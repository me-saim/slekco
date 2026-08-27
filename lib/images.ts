export const PRODUCT_PLACEHOLDER = "/placeholder-product.svg";

const DEAD_UNSPLASH_IDS: Record<string, string> = {
  "photo-1603006905003-be47521396fc": "photo-1760804876380-9a98aabb8ed4",
  "photo-1594938298603-c8148c381574": "photo-1487222477894-8943e31ef7b2",
  "photo-1548036328-c9fa89d12890": "photo-1553062407-98eeb64c6a62",
  "photo-1546435770-a3e426bf4723": "photo-1577174881658-0f30ed549adc",
};

export function catalogueImage(src?: string | null) {
  const value = src?.trim() ?? "";
  if (!value) return "";

  let next = value;
  for (const [dead, live] of Object.entries(DEAD_UNSPLASH_IDS)) {
    if (next.includes(dead)) next = next.replaceAll(dead, live);
  }
  return next;
}

export function isHttpUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}
