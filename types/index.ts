export type ProductSort = "popular" | "price_asc" | "price_desc" | "newest";

export type ProductFilters = {
  category?: string;
  brand?: string;
  search?: string;
  sort?: ProductSort;
  minPrice?: number;
  maxPrice?: number;
};

export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  brand: string;
  image: string;
  price: number;
  originalPrice: number;
  stock: number;
  quantity: number;
};
