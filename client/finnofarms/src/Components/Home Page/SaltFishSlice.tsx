import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { FishProduct } from 'src/types';
import { fetchProductBySaltWater } from './SaltfishApi';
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

export const fetchSaltFishProductByIdAsync = createAsyncThunk(
  'fetchProductBySaltFish/fetchSaltFishProductById',
  async () => {
    const response = (await fetchProductBySaltWater()) as ApiResponse;
    return response.data.products;
  }
);

const SaltFishSlice = createSlice({
  name: 'fetchProductBySaltFish',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSaltFishProductByIdAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchSaltFishProductByIdAsync.fulfilled, (state, action) => {
        state.status = 'idle';
        state.products = action.payload;
      })
      .addCase(fetchSaltFishProductByIdAsync.rejected, (state) => {
        state.status = 'failed';
      });
  }
});

export const selectSaltFishProductById = (state: RootState) => state.saltfish.products;
export const selectSaltFishProductListStatus = (state: RootState) => state.saltfish.status;

export default SaltFishSlice.reducer;