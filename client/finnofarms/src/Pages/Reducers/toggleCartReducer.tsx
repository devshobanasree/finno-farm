import { CartState } from './CartSlice';

export const toggleCartReducer = (state: CartState) => {
  state.isCartOpen = !state.isCartOpen;
};
