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
  
  interface CartState {
    cartItems: CartItem[];
    cartQuantity: number;
  }
  
  interface RemoveItemAction {
    type: string;
    payload: {
      id: string;
      pieceSize: string;
      cutType: string;
    };
  }
  
  export const removeItemReducer = (state: CartState, action: RemoveItemAction) => {
    const { id, pieceSize, cutType } = action.payload;
  
    state.cartItems = state.cartItems.filter((item: CartItem) => {
      return item.id !== id || item.pieceSize !== pieceSize || item.cutType !== cutType;
    });
  
    state.cartQuantity -= 1;
  };
  