export interface Product {
  id: number;
  name: string;
  price: number;
  categoryId: number | null;
  category: {
    id: number;
    name: string;
  } | null;
}