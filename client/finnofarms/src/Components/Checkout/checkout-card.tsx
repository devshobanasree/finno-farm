import usePrice from "../Products/use-price";
import { isEmpty, orderBy } from "lodash";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate } from "react-router-dom";
import { fetchCartItems } from "src/Pages/Reducers/fetchCartItem";
import { fetchCartQuantity } from "src/Pages/Reducers/fetchCartQuantity";
import { CartItem } from "../Orders/Cart";
import { AppDispatch } from "src/app/store";
import { OrderItem } from "src/types";
import { createOrderAsync, PlaceOrderData, resetCurrentOrder, resetPlaceOrder } from "src/Pages/Reducers/OrderSlice";
import { resetCart } from "src/Pages/Reducers/CartSlice";

interface CheckoutCardProps {
  couponDiscount: number;  
}

const CheckoutCard: React.FC<CheckoutCardProps> = ({ couponDiscount }) => {

  const isEmpty = false;

  // console.log(couponDiscount)
  
  const Dispatch = useDispatch<AppDispatch>();
  const isDispatched = useRef(false);

  const cartItems: CartItem[] = useSelector((state: any) => state.cart.cartItems);
  
  const cartQuantity: number = useSelector((state: any) => state.cart.cartQuantity);


  if (cartItems.length > 0) {
    isDispatched.current = true;
  }

  const [userToken, setUserToken] = useState<string | null>(null);
  const [userMobileNo, setUserMobileNo] = useState<string | null>(null);
  const [onlinePay, setOnlinePay] = useState<boolean>(false);

  useEffect(() => {
    const token = localStorage.getItem('userToken');
    const mobileNo = localStorage.getItem('userMobileNo');
    
    setUserToken(token);
    setUserMobileNo(mobileNo);
  }, []);

  useEffect(() => {
    if (userToken && userMobileNo && !isDispatched.current) {
      isDispatched.current = true;
      Dispatch(fetchCartItems());
      Dispatch(fetchCartQuantity());
    }
  }, [cartItems, Dispatch, userToken, userMobileNo]);

  const [subtotal, setSubtotal] = useState<number>(0);
  const [discount, setDiscount] = useState<number>(0);
  const [thisCouponDiscount, setThisCouponDiscount] = useState<number>(0);
  const [shipping, setShipping] = useState<number>(0);
  const [processing, setProcessing] = useState<number>(0);

  const pincode = useSelector((state: any) => state.user.selectedAddress ? state.user.selectedAddress.pincode : null)

  const address = useSelector((state: any) => state.order.currentOrder.delivery_address)
  const timeSlot = useSelector((state: any) => state.order.currentOrder.timeSlot)
  const paymentMode = useSelector((state: any) => state.order.currentOrder.paymentMode)
  
  const placedOrder: PlaceOrderData = useSelector((state: any) => state.order.placeOrder);

  const mobileNo = useSelector((state: any) => state.user.mobileNo).slice(-10)
  
  const [serviceError, setServiceError] = useState<boolean>(false);

  const checkService = async () => {
    
      const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/service?pincode=${pincode}`);
      const data = await response.json();
      if (data.message === "ok") {
          // setShipping(data.data.DeliveryCharge);
          // setProcessing(data.data.ProcessingCharge);
          setShipping(49);
          setProcessing(5)
      }
      else {
          setServiceError(true)
      }
  }

  useEffect(() => {
    // console.log("Checkout card coup dis: ",couponDiscount)
    if (couponDiscount > 0) {
      setThisCouponDiscount(couponDiscount);
      setDiscount(discount + thisCouponDiscount);
    } else {
      setDiscount(discount - thisCouponDiscount);
      setThisCouponDiscount(0);
    }
    
  }, [couponDiscount, thisCouponDiscount]);


  useEffect(() => {
    let amount = 0;
    for (let i = 0; i < cartItems.length; i++) {
        if (cartItems[i].fishSize === "NA") {
          amount = amount + cartItems[i].quantity * cartItems[i].price;
        } else {
          amount = amount + parseInt((cartItems[i].quantity * cartItems[i].price * parseFloat(cartItems[i].fishSize)).toString());
        }
    }
    
    setSubtotal(amount);
    checkService();
    
  }, [cartItems]);

  useEffect(() => {
    if (placedOrder){
      if (placedOrder.paymentMode != "Pay on Delivery")
        setOnlinePay(true);
      // Dispatch(resetCart());     // to be called in order complete page
      Dispatch(resetCurrentOrder())
      setTimeout(() => Dispatch(resetPlaceOrder()), 3000)
    }
  }, [Dispatch, placedOrder]);

  useEffect(() => {
    if (subtotal > 1499) {
      setDiscount(shipping)
    }
  }, [subtotal, shipping, processing]);


  const handleOrder = () => {
    const order: PlaceOrderData = {
      products: cartItems.map(item => ({
        product_id: item.id,
        product_name: item.productName,
        fish_size: item.fishSize,
        piece_size: item.pieceSize,
        cut_type: item.cutType,
        product_image: item.imageUrl,
        product_quantity: item.quantity,
        product_price: item.price,
      })),
      mobileNo: mobileNo,
      orderPlaced_date: new Date().toLocaleDateString(),
      delivery_address: address,
      pincode: pincode,
      bill_details: {
        itemTotal: subtotal,
        deliveryCharge: shipping,
        processingCharge: processing,
        discount: discount,
        totalAmount: subtotal + shipping + processing - discount
      },
      totalQty: cartQuantity,
      status: "Placed",
      payment_id: paymentMode == "Pay Online" ? "Payment Not Complete" : ("Cash_" + Math.random() * 10000000000),
      paymentMode: paymentMode,
      timeSlot: timeSlot,
    };
    Dispatch(createOrderAsync(order));

    setDiscount(0);
    setShipping(0)
    setProcessing(0)
  };
  
  
  const checkoutFooter = [
    {
      id: 1,
      name: cartQuantity > 1 ? `Subtotal (${cartQuantity} items)` : `Subtotal (1 item)`,
      price: subtotal,
    },
    {
      id: 2,
      name: "Delivery Charge",
      price: shipping,
    },
    {
      id: 3,
      name: "Platform Fee",
      price: processing,
    },
    {
      id: 4,
      name: "Discount",
      price: discount,
    },
    {
      id: 5,
      name: "Total",
      price: subtotal + shipping + processing - discount,
    },
  ];
  return (
    <>
      {!cartItems.length && !placedOrder && !onlinePay && <Navigate to="/" replace={true}></Navigate>}
      {placedOrder &&  placedOrder.order_id && placedOrder.paymentMode == "Pay on Delivery" && (
        <Navigate
          to={`/orders/order-complete/${placedOrder.order_id.replace('order_', '')}`}
          replace={true}
        ></Navigate>
      )}
      
      <div className="px-4 py-1 border rounded-md border-border-base text-brand-light xl:py-6 xl:px-7">
        <div className="flex pb-2 text-sm font-semibold rounded-md text-heading">
          <span className="font-medium text-15px text-brand-dark">Product</span>
          <span className="font-medium ml-auto shrink-0 text-15px text-brand-dark">
            Subtotal
          </span>
        </div>
        {!isEmpty ? (
          cartItems.map((item) => <CheckoutItem item={item} key={item.id} />)
        ) : (
          <p className="py-4 text-brand-danger text-opacity-70">
            {"Your cart is empty."}
          </p>
        )}
        {checkoutFooter.map((item: any) => (
          <div
            key={item.id}
            className="flex items-center w-full py-4 text-sm font-medium border-b lg:py-5 border-border-base text-15px text-brand-dark last:border-b-0 last:text-base last:pb-0"
          >
            {item.name}
            <span className="font-normal ml-auto shrink-0 text-15px text-brand-dark">
              {item.name === "Discount" && item.price > 0 ? "- ₹"+item.price : "₹"+item.price}
            </span>
          </div>
        ))}
        {serviceError && <p className="py-4 text-brand-danger text-opacity-70">
            {"Service unavailable at your location."}
        </p>}
        <button
          className={`${(serviceError || !paymentMode || !timeSlot || !address) ? "opacity-40 cursor-not-allowed mt-2" : "cursor-pointer mt-8"} group text-[13px] md:text-sm lg:text-15px leading-4 inline-flex items-center ease-in-out duration-300 font-body  text-center justify-center tracking-[0.2px] placeholder-white focus-visible:outline-none focus:outline-none w-full mb-5 rounded font-semibold px-4 py-3 transition-all h-11 md:h-[50px] bg-brand text-brand-light font-manrope lg:px-6 md:py-3.5 lg:py-4 hover:text-white hover:bg-opacity-90 focus:bg-opacity-70`}
          onClick={handleOrder}
          disabled={serviceError || !paymentMode || !timeSlot || !address}
        >
          {"Order Now"}
        </button>
      </div>
      <p className="text-brand-muted text-sm leading-7 mt-8 lg:leading-[27px] lg:text-15px">
        {"By placing your order, you agree to be bound by the FinnoFarms"}{" "}
        <Link to="/terms">
          <a className="font-medium underline text-brand">
            {"Terms of Service"}{" "}
          </a>
        </Link>
        {"and"}{" "}
        <Link to="/privacy">
          <a className="font-medium underline text-brand">{"Privacy Policy"}</a>
        </Link>
        .
      </p>
    </>
  );
};


const CheckoutItem: React.FC<{ item: CartItem }> = ({ item }) => {
  
  return (
    <div className="flex items-center py-4 border-b border-border-base ">
      <div className="flex w-16 h-16 border rounded-md border-border-base shrink-0">
        <img
          src={item.imageUrl ?? "/assets/placeholder/order-product.svg"}
          alt={item.productName}
          className="rounded-md mr-5"
          width={64}
          height={64}
        />
      </div>
      <h6 className="font-normal text-15px text-brand-dark pl-3">
        {item.productName} X {item.quantity}
      </h6>
      <div className="flex font-normal ml-auto text-15px text-brand-dark pl-2 shrink-0">
      ₹{item.fishSize == "NA" ? item.price * item.quantity : parseInt((item.price * item.quantity * parseFloat(item.fishSize)).toString())}
      </div>
    </div>
  );
};

export default CheckoutCard;
