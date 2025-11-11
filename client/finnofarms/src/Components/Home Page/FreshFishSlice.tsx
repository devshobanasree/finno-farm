import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { FishProduct } from 'src/types';
import { fetchProductByFreshFish } from './FreshfishApi';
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

export const fetchFreshFishProductByIdAsync = createAsyncThunk(
  'fetchProductByFreshFish/fetchFreshFishProductById',
  async () => {
    const response = (await fetchProductByFreshFish()) as ApiResponse;
    return response.data.products;
  }
);

const FreshFish = createSlice({
  name: 'fetchProductByFreshFish',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFreshFishProductByIdAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchFreshFishProductByIdAsync.fulfilled, (state, action) => {
        state.status = 'idle';
        state.products = action.payload;
      })
      .addCase(fetchFreshFishProductByIdAsync.rejected, (state) => {
        state.status = 'failed';
      });
  }
});

export const selectFreshFishProductById = (state: RootState) => state.freshfish.products;
export const selectFreshFishProductListStatus = (state: RootState) => state.freshfish.status;

export default FreshFish.reducer;
