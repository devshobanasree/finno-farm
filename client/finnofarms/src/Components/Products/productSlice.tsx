import { FishProduct } from "src/types";
import { fetchProductById } from "./productApi";

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { RootState } from "src/app/store";

interface ProductState {
    products: FishProduct[];
    status: 'idle' | 'loading' | 'failed';
    totalItems: number;
    selectedProduct: FishProduct | null;
  }

interface ApiResponse {
    data: {
        success: boolean;
        productDetails: FishProduct
    }
  }

const initialState: ProductState = {
  products: [],
  status: "idle",
  totalItems: 0,
  selectedProduct: null,
};

export const fetchProductByIdAsync = createAsyncThunk(
  "product/fetchProductById",
  async ({
    id,
    category,
    productName,
  }: {
    id: string | undefined;
    category: string | undefined;
    productName: string | undefined;
  }) => {
    const response = (await fetchProductById(id, category, productName)) as ApiResponse;
    return response.data.productDetails;
  }
);

export const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    clearSelectedProduct: (state) => {
      state.selectedProduct = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductByIdAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProductByIdAsync.fulfilled, (state, action) => {
        state.status = 'idle';
        state.selectedProduct = action.payload;
      })
  }
});


export const { clearSelectedProduct } = productSlice.actions;

export const selectProductById = (state: RootState) => state.product.selectedProduct;
export const selectProductListStatus = (state: RootState) => state.product.status;


export default productSlice.reducer;