export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  thumbnail: string;

  // Product activation status
  isActive: boolean;

  // Stock availability status
  availabilityStatus: string;

  sku?: string;
  createdAt?: string;
}

export interface ProductResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}