import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { FishProduct } from 'src/types'; // Adjust this import based on your type definitions
import { fetchProductByFruit } from './FruitApi'; // Adjust this import based on your API utility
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

export const fetchFruitProductByIdAsync = createAsyncThunk(
  'fetchFruitProductById', // Unique action type prefix
  async () => {
    const response = (await fetchProductByFruit()) as ApiResponse;
    return response.data.products;
  }
);

const fruitSlice = createSlice({
  name: 'fruit', // Name the slice 'fruit' to match the state key
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFruitProductByIdAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchFruitProductByIdAsync.fulfilled, (state, action) => {
        state.status = 'idle';
        state.products = action.payload;
      })
      .addCase(fetchFruitProductByIdAsync.rejected, (state) => {
        state.status = 'failed';
      });
  }
});

export const selectFruitProductById = (state: RootState) => state.fruit.products;
export const selectFruitProductListStatus = (state: RootState) => state.fruit.status;

export default fruitSlice.reducer;
