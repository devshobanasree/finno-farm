import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { FishProduct } from 'src/types';
import { fetchProductByShell } from './ShellfishApi';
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

export const fetchShellProductByIdAsync = createAsyncThunk(
  'fetchProductByShellFish/fetchShellFishProductById',
  async () => {
    const response = (await fetchProductByShell()) as ApiResponse;
    return response.data.products;
  }
);

const ShellFish = createSlice({
  name: 'fetchProductByVeg',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchShellProductByIdAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchShellProductByIdAsync.fulfilled, (state, action) => {
        state.status = 'idle';
        state.products = action.payload;
      })
      .addCase(fetchShellProductByIdAsync.rejected, (state) => {
        state.status = 'failed';
      });
  }
});

export const selectShellFishProductById = (state: RootState) => state.shellfish.products;
export const selectShellFishProductListStatus = (state: RootState) => state.shellfish.status;

export default ShellFish.reducer;
