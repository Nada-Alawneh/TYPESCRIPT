export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  brand?: string;
  price: number;
  discountPercentage?: number;
  rating: number;
  stock?: number;
  thumbnail: string;
  images: string[];
  sku?: string;
  weight?: number;
  dimensions?: { width: number; height: number; depth: number };
  warrantyInformation?: string;
}

export interface ProductsResponse {
  products: Product[];
}
