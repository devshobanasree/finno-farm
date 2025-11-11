interface SizePrice {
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
    description: string;
    country: string;
    view_more: string;
    calories: string;
    carbohydrate: string;
    protein: string;
    fat: string;
    images: string;
    unavailable_pincodes: string[];
}
