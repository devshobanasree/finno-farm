import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { toggleCartReducer } from './toggleCartReducer';
import { removeItemReducer } from './removeItemReducer';
import { incrementItemReducer } from './incrementItemReducer';
import { decrementItemReducer } from './decrementItemReducer';


interface CartItem {
  id: string;
  imageUrl: string;
  productName: string;
  price: number;
  quantity: number;
  fishSize: string;
  pieceSize: string;
  productType: string;
  product_stock: number;
  cutType: string;
}

export interface CartState {
  isCartOpen: boolean;
  cartItems: CartItem[];
  cartQuantity: number;
}

const initialState: CartState = {
  isCartOpen: false,
  cartItems: [],
  cartQuantity: 0,
};


const resetCartReducer = async() =>{
  const mobileno = localStorage.getItem('userMobileNo')
  try {
      const resp = await fetch(`${process.env.REACT_APP_BACKEND_URL}/reset-cart?userMobileNo=${mobileno}`, {
          method: 'GET',
          headers: {
              'Content-Type': 'application/json',
          },
      });
  }
  catch(error) {
      console.error(error);
  }
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    resetCart: (state: CartState) => {
      state.cartItems = [];
      state.cartQuantity = 0;
      resetCartReducer();
    },
    toggleCart: toggleCartReducer,
    removeItem: removeItemReducer,
    incrementItem: (state, action: PayloadAction<CartItem>) => incrementItemReducer(state, action),
    decrementItem: (state, action: PayloadAction<CartItem>) => decrementItemReducer(state, action),
    addItemToState: (state: CartState, action: PayloadAction<CartItem>) => {
      state.cartItems.push(action.payload);
    },
    updateCartQuantity: (state: CartState, action: PayloadAction<number>) => {
      state.cartQuantity = action.payload;
    },
    updateOnAddCartQuantity: (state: CartState) => {
      state.cartQuantity += 1;
    },
    updateItemQuantity: (
      state: CartState,
      action: PayloadAction<{ index: number; quantity: number }>
    ) => {
      const { index, quantity } = action.payload;
      if (state.cartItems[index]) {
        state.cartItems[index].quantity = quantity;
      }
    },
  },
});

export const {
  toggleCart,
  resetCart,
  removeItem,
  incrementItem,
  decrementItem,
  addItemToState,
  updateCartQuantity,
  updateOnAddCartQuantity,
  updateItemQuantity,
} = cartSlice.actions;

export default cartSlice.reducer;