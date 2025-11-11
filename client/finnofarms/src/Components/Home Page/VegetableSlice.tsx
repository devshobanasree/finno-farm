import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { FishProduct } from 'src/types';
import { fetchProductByVeg } from './VegetableApi';
import { RootState } from 'src/app/store';

interface ProductState {
  products: FishProduct[];
  status: 'idle' | 'loading' | 'failed';
  totalItems: number;
}

interface ApiResponse {
  data: {
    success: boolean;
    products: FishProduct[];
  };
}

const initialState: ProductState = {
  products: [],
  status: 'idle',
  totalItems: 0,
};

export const fetchVegProductByIdAsync = createAsyncThunk(
  'fetchProductByVeg/fetchVegProductById',
  async () => {
    const response = (await fetchProductByVeg()) as ApiResponse;
    return response.data.products;
  }
);

const VegSlice = createSlice({
  name: 'fetchProductByVeg',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchVegProductByIdAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchVegProductByIdAsync.fulfilled, (state, action) => {
        state.status = 'idle';
        state.products = action.payload;
      })
      .addCase(fetchVegProductByIdAsync.rejected, (state) => {
        state.status = 'failed';
      });
  }
});

export const selectVegProductById = (state: RootState) => state.fetchProductByVeg.products;
export const selectVegProductListStatus = (state: RootState) => state.fetchProductByVeg.status;

export default VegSlice.reducer;
