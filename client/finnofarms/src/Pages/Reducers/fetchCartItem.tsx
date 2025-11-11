import { addItemToState } from './CartSlice';
export const fetchCartItems = () => async (dispatch:any, getState:any) => {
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
                products.forEach((item:any) => {
                    // console.log("Hi1",item)
                    dispatch(addItemToState(item));
                });
            }
        }


    } catch (error) {
        console.error('Error fetching cart items:', error);
    }
};