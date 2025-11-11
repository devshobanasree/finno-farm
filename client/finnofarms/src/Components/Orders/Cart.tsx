import React, { useEffect, useRef, useState } from 'react';
import Breadcrumb from 'src/Components/Utils/breadcrumb';
import Cartcard from './Cartcard';
import { useDispatch, useSelector } from "react-redux";
import { fetchCartItems } from 'src/Pages/Reducers/fetchCartItem';
import { fetchCartQuantity } from 'src/Pages/Reducers/fetchCartQuantity';
import { AppDispatch } from 'src/app/store';
import CartIcon from '../icons/cart-icon';
import { Link } from 'react-router-dom';

export interface CartItem {
  productType: string;
  productName: string;
  product_stock: number;
  quantity: number;
  fishSize: string;
  cutType: string;
  pieceSize: string;
  imageUrl: string;
  id: string;
  price: number;
  unavailable_pincodes: (string | number)[];
}

export interface addressType {
  title: string;
  phoneNo: number;
  apartmentAddress: string;
  street_address: string;
  landmark: string;
  city: string;
  state: string;
  pincode: string;
  _id: string;
}

export default function Cart() {

  const backgroundThumbnail = "/assets/images/page-hero-bg.png";
  const mobileBackgroundThumbnail = "/assets/images/page-hero-bg-mobile.png";
  const width = window.innerWidth;

  const Dispatch = useDispatch<AppDispatch>();
  const isDispatched = useRef(false);

  const cartItems: CartItem[] = useSelector((state: any) => state.cart.cartItems);

  // console.log(cartItems);

  if (cartItems.length > 0) {
    isDispatched.current = true;
  }

  const [userToken, setUserToken] = useState<string | null>(null);
  const [userMobileNo, setUserMobileNo] = useState<string | null>(null);

  const selectedAddress: addressType = useSelector((state: any) => state.user.selectedAddress);

  
    const [selectedPincode, setSelectedPincode] = useState<string | null>(null);
    const [isCheckoutDisabled, setIsCheckoutDisabled] = useState<boolean>(false);

  useEffect(() => {
    const token = localStorage.getItem('userToken');
    const mobileNo = localStorage.getItem('userMobileNo');
    const pincode = selectedAddress?.pincode || null;

    setSelectedPincode(pincode);
    setUserToken(token);
    setUserMobileNo(mobileNo);
  }, [selectedAddress]);

  useEffect(() => {
    if (userToken && userMobileNo && !isDispatched.current) {
      isDispatched.current = true;
      Dispatch(fetchCartItems());
      Dispatch(fetchCartQuantity());
    }
  }, [cartItems, Dispatch, userToken, userMobileNo]);

  useEffect(() => {
    if (selectedPincode) {
      const isPincodeUnavailable = cartItems.some(item =>
        item?.unavailable_pincodes?.includes(selectedPincode as string)
      );
      setIsCheckoutDisabled(isPincodeUnavailable);
    }
    // console.log(isCheckoutDisabled)
  }, [cartItems, selectedPincode]);


  const [total, setTotal] = useState<number>(0);

  useEffect(() => {
    let amount = 0;
    for (let i = 0; i < cartItems.length; i++) {
        if (cartItems[i].fishSize === "NA") {
          amount = amount + cartItems[i].quantity * cartItems[i].price;
        } else {
          amount = amount + parseInt((cartItems[i].quantity * cartItems[i].price * parseFloat(cartItems[i].fishSize)).toString());
        }
    }
    setTotal(amount);
}, [cartItems]);

  return (
    <div className='relative'>
      <div
        className="flex justify-center md:min-h-[250px] lg:min-h-[288px] py-20 w-full bg-cover bg-no-repeat bg-center page-header-banner"
        style={{
          backgroundImage: `url(${
            width > 480 ? backgroundThumbnail : mobileBackgroundThumbnail
          })`,
        }}
      >
        <div className="relative flex flex-col items-center justify-center w-full">
          <h2 className="text-xl md:text-2xl lg:text-3xl 2xl:text-[40px] font-bold text-center text-brand-dark">
            <span className="block mb-3 font-bold font-manrope md:mb-4 lg:mb-5 2xl:mb-7">
              Your Finno Bag
            </span>
          </h2>
          <Breadcrumb />
        </div>
      </div>

      <div className='relative lg:-mt-10 mt-0 lg:px-10 px-4 mb-12 lg:mb-14 xl:mb-16'>

      {cartItems.length 

      ?

        
        <div className='bg-brand-light flex flex-col justify-center lg:py-16 py-10 items-center gap-y-3 shadow-contact rounded-lg p-6'>

          {cartItems && cartItems.length > 0 && cartItems.map(item => (
            <>
            <Cartcard
              key={item.id}
              items={item}
              canCheckout={isCheckoutDisabled}
            />
              </>
          ))}


          
          <div className="mt-10 w-5/6"></div>
          <div className='p-3 rounded-lg'>
            <div className='flex my-4 justify-between items-center'>
              <h1 className='font-bold text-brand-dark text-lg'>Subtotal :</h1>
              <h1 className='font-medium mx-2 text-brand-dark text-md mr-2'>
                ₹{total}
              </h1>
            </div>
            <p className='leading-6 text-brand-muted text-sm -px-2'>
              Final price and discounts will be determined at the time of payment processing.
            </p>
            <Link to={(!selectedAddress) ? "/my-account/address" : "/checkout"} className="flex mt-5 sm:justify-center md:mt-5 lg:mt-10 save-change-button">
              <button
                type='submit'
                className={`w-full h-12 md:h-14 bg-brand text-brand-light px-5 md:px-6 lg:px-8 py-4 md:py-3.5 lg:py-4 hover:text-white hover:bg-opacity-90 group text-[13px] md:text-sm lg:text-15px leading-4 inline-flex items-center ${(total < 500 || isCheckoutDisabled) ? "cursor-not-allowed opacity-50" : "cursor-pointer"} transition ease-in-out duration-300 font-body font-semibold text-center justify-center rounded placeholder-white focus-visible:outline-none focus:outline-none mb-2`}
                disabled={total < 500 || isCheckoutDisabled}
              >
                {!selectedAddress ? "Select Address First" : total < 500 ? "Add Items worth Rs. 500" : "Proceed To Checkout"}
              </button>
            </Link>
          </div>
        </div>


          :

          <>
          <div className="flex items-center justify-start px-4 py-4 mb-6 text-sm border rounded-md border-border-base bg-fill-secondary lg:px-5 text-brand-dark md:text-base lg:mb-8">
            <span className="flex items-center justify-center w-10 h-10 rounded-full mr-3 lg:mr-4 bg-brand bg-opacity-20 mx-4 shrink-0">
            <CartIcon />
            
            </span>
            {('Your Cart Is Empty.')}
        </div>
          </>

      }

      </div>
    </div>
  );
}