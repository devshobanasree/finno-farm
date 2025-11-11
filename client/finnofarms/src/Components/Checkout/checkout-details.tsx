import { useCallback, useEffect, useState } from "react";
import AddressGrid from "../Address/address-grid";
import cn from 'classnames';
import DeliverySchedule from "./schedule";
import { Description, Label, Radio, RadioGroup } from '@headlessui/react';
import { useDispatch, useSelector } from "react-redux";
import { setDeliveryAddress, setPaymentMode } from "src/Pages/Reducers/OrderSlice";
import { CartItem } from "../Orders/Cart";
import axios from "axios";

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

const Address: React.FC = () => {
  const selectedAddress: addressType | null = useSelector((state: any) => state.user.selectedAddress);

  const [data, setData] = useState<addressType[] | null>([]);
  const dispatch = useDispatch();
  useEffect(() => {
    if (selectedAddress) {
      setData([selectedAddress]);
    }
    dispatch(setDeliveryAddress(selectedAddress));
  }, [selectedAddress]);

  return (
    <AddressGrid
      address={data}
      onSaveChanges={() => {}}
      onAddressSelect={() => {}}
      isCheckoutPage={true}
    />
  );
};

interface PaymentFormProps {
  subtotal: number; 
  setCouponDiscount: (discount: number) => void;
}

const PaymentForm: React.FC<PaymentFormProps> = ({ subtotal, setCouponDiscount }) => {
  const selectedPhone: string | null = useSelector((state: any) => state.user.mobileNo);
  const selectedAddress: addressType | null = useSelector((state: any) => state.user.selectedAddress);
  const pincodeSelected = selectedAddress?.pincode;

  const [code, setCode] = useState<string>("");
  const [couponSuccess, setCouponSuccess] = useState<boolean>(false);
  const [couponDiscounts, setCouponDiscounts] = useState<number>(0);
  const [errorcou, setErrorcou] = useState<string>("");

  const handleSubmit = async () => {
    const data = {
      phoneNumber: selectedPhone,
      currentPincode: pincodeSelected,
      userCode: code,
      totalOrderAmount: subtotal,
    };

    try {
      const response = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/coupons/validateCoupon`, data);

      if (response?.data?.success) {
        setCouponDiscount(response?.data?.discountAmount);
        setCouponDiscounts(response?.data?.discountAmount);
        setCouponSuccess(response?.data?.success);
        setErrorcou(response?.data?.message || "Coupon Applied Successfully!"); 
      } else {
        setErrorcou(response?.data?.message || "Failed to apply coupon.");
        setCouponSuccess(response?.data?.success);
        setCouponDiscount(0); 
        setTimeout(() => {
          setErrorcou("")
        }, 2200);
      }

    } catch (e: any) {
      setCouponSuccess(false);
      setErrorcou(e?.response?.data?.message || e?.message || "An error occurred while applying the coupon.");
      setTimeout(() => {
        setErrorcou("")
      }, 2200);
      setCouponDiscount(0); 
    }
  };

  const paymentOptions = ['Pay Online', 'Pay on Delivery'];
  const [paymentOption, setPaymentOption] = useState(paymentOptions[0]);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setPaymentMode(paymentOption));
  }, [paymentOption]);

  const filteredPaymentOptions = (subtotal > 2499)
  ? paymentOptions.filter(option => option !== 'Pay on Delivery')
  : paymentOptions;

  return (
    <>
      <div className="w-full bg-white rounded-xl xl:w-[500px]">
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full px-4 py-3 text-sm text-gray-800 placeholder-gray-500 border-2 border-gray-300 rounded-md focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand-light transition duration-20"
          placeholder="Enter your Coupon code..."
        />
        {errorcou && (
          <p className={`mt-5 ${couponSuccess ? "text-brand" : "text-red-500"} text-sm font-normal`}>{errorcou}</p>
        )}
        <button
          className="h-11 md:h-12 mt-5 bg-brand text-brand-light font-manrope px-5 lg:px-6 py-4 md:py-3.5 lg:py-4 hover:text-white hover:bg-opacity-90 focus:bg-opacity-70 group text-[13px] md:text-sm lg:text-15px leading-4 inline-flex items-center cursor-pointer transition ease-in-out duration-300 font-body font-semibold text-center justify-center tracking-[0.2px] rounded placeholder-white focus-visible:outline-none focus:outline-none"
          onClick={handleSubmit}
        >
          {"Apply Coupon"}
        </button>
      </div>
      <div className="w-full">
        <div className="w-full mx-auto">
          <RadioGroup
            className="mt-10"
            value={paymentOption}
            onChange={setPaymentOption}
          >
            <div className="flex flex-wrap justify-between grid-cols-2 gap-4 lg:grid sm:grid-cols-3 lg:grid-cols-3">
              {filteredPaymentOptions.map((option) => (
                <Radio
                  key={option}
                  value={option}
                  className="cursor-pointer focus:outline-none"
                >
                  {({ checked }) => (
                    <div className="flex items-center">
                      <span
                        className={`flex w-6 h-6 rounded-full ${
                          checked
                            ? "border-[6px] border-brand"
                            : "border-2 border-gray-200"
                        }`}
                      />
                      <Label as="p" className="text-sm text-black ml-2">
                        {option}
                      </Label>
                    </div>
                  )}
                </Radio>
              ))}
            </div>
          </RadioGroup>
        </div>

     
        {/* {couponDiscounts >= 0 && (
          <p className="mt-5 text-brand font-semibold">Discount Applied: ₹{couponDiscounts}</p>
        )} */}
        
      </div>
    </>
  );
};

interface CheckoutDetailsProps {
  couponDiscount: number;
  setCouponDiscount: (discount: number) => void;
}


const CheckoutDetails: React.FC<CheckoutDetailsProps> = ({ couponDiscount, setCouponDiscount }) => {
  const [bindIndex, setBindIndex] = useState(0);


  const changeItem = (itemIndex: any) => {
    if (itemIndex !== bindIndex) {
      setBindIndex(itemIndex);
    }
  };

  
  // useEffect(() => {
  //   console.log("Checkout Details coup dis: ",couponDiscount)
    
  // }, [couponDiscount]);

  const [subtotal, setSubtotal] = useState<number>(0);

  const cartItems: CartItem[] = useSelector((state: any) => state.cart.cartItems);
  useEffect(() => {
    let amount = 0;
    for (let i = 0; i < cartItems.length; i++) {
      amount += cartItems[i].quantity * cartItems[i].price;
    }
    setSubtotal(amount);
  }, [cartItems]);

  const data = [
    {
      id: 1,
      title: "Delivery Address",
      component: <Address />,
    },
    {
      id: 2,
      title: "Delivery Schedule",
      component: <DeliverySchedule />,
    },
    {
      id: 3,
      title: "Payment Option",
      component: <PaymentForm subtotal={subtotal} setCouponDiscount={setCouponDiscount} />,
    },
  ];

  const handleClick = (index:number) => {
    changeItem(index);
    window.scrollTo({
      top: 0,
      behavior: 'smooth', 
    });
  };

  return (
    <div className="border rounded-md border-border-base text-brand-light">
      {data?.map((item, index) => {
        return (
          <div
            key={index}
            className={`accordion__panel ${
              !(data?.length - 1 === index) ? "border-b border-border-base" : ""
            } ${bindIndex !== index ? "collapsed" : "expanded"}
            `}
            onClick={() => changeItem(index)}
          >
            <div
              id={`index_${index}`}
              className="flex items-center p-4 pb-6 cursor-pointer sm:p-8 accordion__button"
            >
              <span className="flex items-center justify-center font-semibold border-2 border-current rounded-full h-9 w-9 text-brand mr-3">
                {index + 1}
              </span>
              <h3 className="text-brand-dark text-15px sm:text-base font-semibold">
                {item?.title}
              </h3>
            </div>

            <div
              data-aria-label={`index_${index}`}
              className="pb-6 pl-5 sm:pl-9 lg:pl-20 sm:pr-9 pr-5 accordion__content"
            >
              <div className="mb-6">{item?.component}</div>
              {!(data?.length - 1 === index) ? (
                <div className="text-right">
                  <button
                    className="bg-brand text-brand-light rounded font-[14px] px-4 py-3 h-11 md:h-[50px] font-manrope lg:px-6 md:py-3.5 lg:py-4 hover:text-white hover:bg-opacity-90 focus:bg-opacity-70 group text-[13px] md:text-sm lg:text-15px leading-4 inline-flex items-center cursor-pointer transition ease-in-out duration-300 font-body text-center justify-center tracking-[0.2px] placeholder-white focus-visible:outline-none focus:outline-none"
                    onClick={() => handleClick(index + 1)}
                  >
                    {"Next Steps"}
                  </button>
                </div>
              ) : (
                <></>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CheckoutDetails;
