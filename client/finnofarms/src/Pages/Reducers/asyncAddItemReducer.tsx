import { addItemToState, updateOnAddCartQuantity, updateItemQuantity } from './CartSlice';

export const asyncAddItem = (product: any) => async (dispatch: any, getState: any) => {
  const state = getState();
  const newItemId = product.id;
  const newItemCutType = product.cutType;
  const newItemPieceSize = product.pieceSize;
  const stateArray = state.cart.cartItems;
  
  let idx = -1;
  for (let i = 0; i < stateArray.length; i++) {
    let item = stateArray[i];
    if (item.id === newItemId && item.cutType === newItemCutType && item.pieceSize === newItemPieceSize) {
      idx = i;
      break;
    }
  }

  if (idx === -1) {
    dispatch(addItemToState(product));
    dispatch(updateOnAddCartQuantity());

    try {
      await fetch(`${process.env.REACT_APP_BACKEND_URL}/add-to-cart`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...product, userMobileNo: String(localStorage.getItem('userMobileNo')).slice(-10) }),
      });
    } catch (error) {
      console.error(error);
    }
  } else {
    dispatch(updateItemQuantity({ index: idx, quantity: product.quantity }));

    try {
      await fetch(`${process.env.REACT_APP_BACKEND_URL}/update-cart`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(product),
      });
    } catch (error) {
      console.error(error);
    }
  }
};
