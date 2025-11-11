import { updateCartQuantity } from './CartSlice';
export const fetchCartQuantity = () => async (dispatch:any, getState:any) => {
    const state = getState();
    const userMobileNo = String(localStorage.getItem('userMobileNo')).slice(-10);

    try {
        const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/get-cart-items?userMobileNo=${userMobileNo}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        if (!response.ok) {
            // console.log("Empty cart");
        }
        else {
            const { message, products } = await response.json();
            if (message === "ok") {
                dispatch(updateCartQuantity(products.length));
            }
        }


    } catch (error) {
        console.error('Error fetching cart items:', error);
    }
};