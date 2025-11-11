import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

interface addressType {
    title: string;
    phoneNo: number;
    apartmentAddress: string;
    street_address: string;
    landmark: string;
    city: string;
    state: string;
    pincode: string;
}

interface BillDetails {
    itemTotal: number;
    deliveryCharge: number;
    processingCharge: number;
    discount: number;
    totalAmount: number;
}

export interface OrderItem {
    product_id: string;
    product_name: string;
    fish_size: string;
    piece_size: string;
    cut_type: string;
    product_image: string;
    product_quantity: number;
    product_status?: string;
    product_price: number;
    _id?: any;
}

interface OrderData {
    _id?: string;
    order_id: string;
    products: OrderItem[];
    mobileNo: string;
    user?: any;          // give proper interface
    orderPlaced_date: string;
    delivery_address: addressType;
    pincode: string;
    bill_details: BillDetails;
    totalQty: number;
    status?: string;
    payment_id: string;
    paymentMode: string;
    timeSlot: string;
    deliveryTime?: string;
}

export interface PlaceOrderData {
    order_id?: string;
    products: OrderItem[];
    mobileNo: string;
    orderPlaced_date: string;
    delivery_address: addressType;
    pincode: string;
    bill_details: BillDetails;
    totalQty: number;
    status?: string;
    payment_id: string;
    paymentMode: string;
    timeSlot: string;
    deliveryTime?: string;
    rating ?: number
}

interface CurrentOrderData {
    delivery_address: addressType | null;
    timeSlot: string | null;
    paymentMode: string | null;
}

export interface OrderState {
    status: string;
    orders: OrderData[];
    currentOrder: CurrentOrderData | null;
    placeOrder: PlaceOrderData | null;
    totalOrders?: number;
}



const initialState: OrderState = {
    orders: [],
    status: 'idle',
    currentOrder: {
        delivery_address: null,
        timeSlot: null,
        paymentMode: null,
    },
    placeOrder: null,
    totalOrders: 0,
};

declare global {
    interface Window {
        Razorpay: any;
    }
}

async function createOrder(order: PlaceOrderData): Promise<OrderData> {
    try {
        if (order.paymentMode === "Pay on Delivery") {
            const resp = await fetch(`${process.env.REACT_APP_BACKEND_URL}/payment/generate_order_id`);
            const id_data = await resp.json();
            const orderData = { order_id: id_data.order_id, ...order };

            const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/order/place-order`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData),
            });

            const data = await response.json();
            if (data.message === "ok") {
                return data.order;
            } else {
                throw new Error("Order placement failed");
            }
        } else {

            // Handle Online Payment
            const checkout_data = await fetch(`${process.env.REACT_APP_BACKEND_URL}/payment/checkout?total=${order.bill_details.totalAmount}`);
            const { message, order: paymentOrder } = await checkout_data.json();
            if (message !== "ok") throw new Error("Checkout failed");

            const orderData = { order_id: paymentOrder.id, ...order };

            const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/order/place-online-order`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData),
            });

            const data = await response.json();
            
            if (data.message === "ok") {
                const options = {
                    key: process.env.REACT_APP_RAZORPAY_KEY_ID,
                    amount: order.bill_details.totalAmount * 100,
                    currency: "INR",
                    name: "",
                    description: "Order Transaction",
                    image: "https://drive.google.com/file/d/1UrlH1QdcnlSoBBMxmTZStHs2Kx4JTH4B/view?usp=drive_link",
                    order_id: paymentOrder.id,
                    callback_url: `${process.env.REACT_APP_BACKEND_URL}/payment/verify`,
                    prefill: { "contact": order.mobileNo },
                    theme: { "color": "#02b290" }
                };
                const razor = new window.Razorpay(options);
                razor.open();

                return data.order;
            } else {
                throw new Error("Order placement failed");
            }
        }
    } catch (error) {
        console.error('Error placing order:', error);
        throw error;
    }
}

export const createOrderAsync = createAsyncThunk(
    'order/createOrder',
    async (order: PlaceOrderData, { rejectWithValue }) => {
        try {
            const response = await createOrder(order) as OrderData;
            return response;
        } catch (error) {
            if (error instanceof Error) {
                return rejectWithValue(error.message);
            } else {
                return rejectWithValue('An unknown error occurred');
            }
        }
    }
);

export const orderSlice = createSlice({
    name: 'order',
    initialState,
    reducers: {
        setDeliveryAddress: (state, action: PayloadAction<addressType | null>) => {
            if (state.currentOrder) {
                state.currentOrder.delivery_address = action.payload;
            }
        },
        setTimeSlot: (state, action: PayloadAction<string>) => {
            if (state.currentOrder) {
                state.currentOrder.timeSlot = action.payload;
            }
        },
        setPaymentMode: (state, action: PayloadAction<string>) => {
            if (state.currentOrder) {
                state.currentOrder.paymentMode = action.payload;
            }
        },
        resetCurrentOrder: (state) => {
            state.currentOrder = {
                delivery_address: null,
                timeSlot: null,
                paymentMode: null,
            };
        },
        resetPlaceOrder: (state) => {
            state.placeOrder = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(createOrderAsync.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(createOrderAsync.fulfilled, (state, action) => {
                state.status = 'idle';
                state.orders.push(action.payload);
                state.placeOrder = action.payload;
            })
            .addCase(createOrderAsync.rejected, (state, action) => {
                state.status = 'failed';
                console.error('Order placement failed:', action.payload);
            });
    },
});


export const { setDeliveryAddress, setTimeSlot, setPaymentMode, resetCurrentOrder, resetPlaceOrder } = orderSlice.actions;

export const selectCurrentOrder = (state: OrderState) => state.placeOrder;
export default orderSlice.reducer;
