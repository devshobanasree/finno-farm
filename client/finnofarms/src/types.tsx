
export interface SizePrice {
  size: string;
  price: number;
}


export type FishProduct = {
  _id: string;
  product_id: string;
  product_stock: number;
  product_name: string;
  product_category: string;
  product_type: string;
  isWhole: boolean;
  product_quantity: string;
  fish_sizes: string[];
  cuttings: string[];
  size_price: SizePrice[];
  price: number;
  description: string;
  country: string;
  view_more: string;
  calories: string;
  carbohydrate: string;
  protein: string;
  fat: string;
  images: string;
  fiber: string;
  sugar: string;
  unavailable_pincodes: string[];
  ratings ?: number[];
}


export type VegFruit = {
  _id: string;
  product_id: string;
  product_stock: number;
  product_name: string;
  product_category: string;
  product_type: string;
  product_quantity: string;
  price: number;
  description: string;
  country: string;
  view_more: string;
  calories: string;
  carbohydrate: string;
  protein: string;
  fat: string;
  fibre: string;
  sugar: string;
  images: string;
  unavailable_pincodes: string[];
}


/// template types:

export type Attachment = {
  id: string | number;
  thumbnail: string;
  original: string;
};

export type Brand = {
  id: number | string;
  name: string;
  slug: string;
  image?: Attachment;
  [key: string]: unknown;
};

export type Category = {
  id: number | string;
  name: string;
  slug: string;
  details?: string;
  image?: Attachment;
  icon?: string;
  children?: [Category];
  products?: Product[];
  productCount?: number;
  [key: string]: unknown;
};

export type Product = {
  id: number | string;
  name: string;
  slug: string;
  price: number | null;
  quantity: number;
  sold?: number;
  unit: string;
  sale_price?: number | null;
  min_price?: number;
  max_price?: number;
  image: Attachment;
  sku?: string;
  gallery?: Attachment[];
  category?: Category;
  tag?: Tag[];
  meta?: any[];
  brand?: Brand;
  description?: string;
  variations?: object;
  [key: string]: unknown;
};

export type Tag = {
  id: string | number;
  name: string;
  slug: string;
};

export type OrderItem = {
  id: number | string;
  name: string;
  price: number;
  quantity?: number;
  imgurl : string | undefined;
};


export interface UserState {
  username: string | null;
  mobileNo: string | null;
}

export interface SetUserPayload {
  username: string;
  mobileNo: string;
}

export interface RemoveUserPayload {}
