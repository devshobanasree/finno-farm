
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { RootState } from '../../app/store'; 


interface Order {
    _id: string;
    product_id: string;
    product_name: string;
    product_image: string;
    product_quantity: number;
    product_price: number;
    product_status: string;
    piece_size?: string;
    cut_type?: string;
  }
  
  interface OrdersState {
    orders: Order[];
    status: 'idle' | 'loading' | 'failed';
    error: string | null;
  }
  
  const initialState: OrdersState = {
    orders: [],
    status: 'idle',
    error: null,
  };
  
  export const fetchOrders = createAsyncThunk<Order[], string>('orders/fetchOrders', async (mobileNo: string) => {
    const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/order/myorders?mobileNo=${mobileNo}`);
    const data = await response.json();
    return data.orders;
  });
  
  const prevOrdersSlice = createSlice({
    name: 'prevOrders',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
      builder
        .addCase(fetchOrders.pending, (state) => {
          state.status = 'loading';
        })
        .addCase(fetchOrders.fulfilled, (state, action) => {
          state.status = 'idle';
          state.orders = action.payload;
        })
        .addCase(fetchOrders.rejected, (state, action) => {
          state.status = 'failed';
          state.error = action.error.message || 'Failed to fetch orders';
        });
    },
  });
  
  export const selectOrders = (state: RootState) => state.prevOrders.orders;
  export const selectOrdersStatus = (state: RootState) => state.prevOrders.status;
  export const selectOrdersError = (state: RootState) => state.prevOrders.error;
  
  export default prevOrdersSlice.reducer;