export const asyncResetCartReducer = () => async (dispatch: any, getState: any) => {
    const state = getState();
    
    const userMobileNo = JSON.parse(localStorage.getItem('userMobileNo') || 'null');
    
    if (!userMobileNo) {
        console.error('User mobile number is not found in localStorage');
        return;
    }

    try {
        const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/reset-cart`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ userMobileNo }),
        });

        if (response.ok) {
            state.cart.cartItems = [];
        } else {
            console.error('Failed to reset cart');
        }
    } catch (error) {
        console.error('Error resetting cart:', error);
    }
};
