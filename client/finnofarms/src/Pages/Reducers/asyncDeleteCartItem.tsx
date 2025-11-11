import { toast } from "react-toastify";

export const asyncDeleteCartItem = (item:any) => async (dispatch:any, getState:any) => {
    const state = getState();
    const data = {
        product_id: item.id,
        product_quantity: item.quantity,
        piece_size: item.pieceSize,
        cut_type: item.cutType,
    };
    try {
        const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/delete-cart`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ ...data, userMobileNo: String(localStorage.getItem('userMobileNo')).slice(-10) }),
        });
        toast.error('Item removed !', {
            position: "bottom-right"
          });
    } catch (error) {
        console.error(error);
    }
}