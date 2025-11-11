export const decrementItemReducer = (state: any, action: any) => {
  const newItemId = action.payload.id;
  const newItemPieceSize = action.payload.pieceSize;
  const newItemCuttingType = action.payload.cutType;  
  const stateArray: any[] = state.cartItems;

  let idx = -1;
  for (let i = 0; i < stateArray.length; i++) {
    let item = stateArray[i];
    if (item.id === newItemId && item.cutType === newItemCuttingType && item.pieceSize === newItemPieceSize) {
      idx = i;
      break;
    }
  }

  if (idx !== -1) {
    if (state.cartItems[idx].quantity > 0) {
      state.cartItems[idx].quantity--;
    }
  }
};
