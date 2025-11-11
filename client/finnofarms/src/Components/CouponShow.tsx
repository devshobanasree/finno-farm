import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

interface Coupon {
  expiryDate: string;
  couponCode: string;
  discountAmount: number;
  activateAmount: number;
  selectUsers: Array<string>;
  selectPincodes: Array<string>;
  isFirstOrder: boolean;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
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

const PromoBanner: React.FC = () => {
  const location = useLocation();

  const selectedAddress: addressType | null = useSelector((state: any) => state.user.selectedAddress);

  const pincode = selectedAddress?.pincode

  const mobileNumber = localStorage.getItem("userMobileNo");

  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [currentCouponIndex, setCurrentCouponIndex] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const [isClosed, setIsClosed] = useState<boolean>(false);

  const fetchCoupons = async () => {

    try {
      const response = await axios.get(
        `${process.env.REACT_APP_BACKEND_URL}/coupons/showCoupons`
      );
      if (response.data.coupons.length > 0) {
        const filteredCoupons = response.data.coupons.filter((coupon: any) => {
        const isGeneralCoupon = 
          (coupon.selectUsers.length === 0 || !coupon.selectUsers) &&
          (coupon.selectPincodes.length === 0 || !coupon.selectPincodes) &&
          coupon.isFirstOrder === false;
        
        const isUserSpecificCoupon = 
          coupon.selectUsers && coupon.selectUsers.includes(mobileNumber);

        const isPincodeSpecificCoupon = 
          coupon.selectPincodes && coupon.selectPincodes.includes(pincode);

        if (mobileNumber || pincode) {
          return isGeneralCoupon || isUserSpecificCoupon || isPincodeSpecificCoupon;
        }

        return isGeneralCoupon;

      }).sort((a: any, b: any) => b.discountAmount - a.discountAmount);

      setCoupons(filteredCoupons);

      setCurrentCouponIndex(0);
      
      }
    } catch (e) {
      console.log("Error fetching coupons");
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  useEffect(() => {
    if (coupons.length > 0) {
      const calculateTimeLeft = () => {
        const coupon = coupons[currentCouponIndex];
        const difference =
          new Date(coupon.expiryDate).getTime() - new Date().getTime();
        if (difference > 0) {
          setTimeLeft({
            days: Math.floor(difference / (1000 * 60 * 60 * 24)),
            hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((difference / (1000 * 60)) % 60),
            seconds: Math.floor((difference / 1000) % 60),
          });
        } else {
          setIsVisible(false);
        }
      };

      const timer = setInterval(calculateTimeLeft, 1000);
      return () => clearInterval(timer);
    }
  }, [coupons, currentCouponIndex]);

  useEffect(() => {
    if (coupons.length > 1) {
      const interval = setInterval(() => {
        if (!isClosed) {
          setIsVisible(false);
            setCurrentCouponIndex((prevIndex) =>
              prevIndex === coupons.length - 1 ? 0 : prevIndex + 1
            );
            setIsVisible(true);
        }
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [coupons, isClosed]);

  const handleClose = () => {
    setIsClosed(true);
    setIsVisible(false);
  };

  if (coupons.length === 0 || !timeLeft || (!isVisible && isClosed))
    return null;

  const currentCoupon = coupons[currentCouponIndex];

  return (
    <>
      {(location.pathname === "/" || location.pathname === "/checkout") && (
        <div className="relative h-16 mb-2 lg:mb-0">
          <>
            {isVisible && (
              <div
                className="bg-brand min-h-16 flex items-center justify-between px-4 py-2 text-white"
                key={currentCoupon.couponCode}
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="flex items-center justify-center mx-auto"
                >
                  <div className="bg-white hidden md:block rounded-full p-1 mr-3">
                    🥳
                  </div>
                    <span className="md:text-sm text-xs text-center">
                      Use code <strong>{currentCoupon.couponCode}</strong> to get{" "}
                      <strong>₹{currentCoupon.discountAmount} OFF</strong> on orders above
                      ₹{currentCoupon.activateAmount || 500}. Expires in
                    </span>
                    <div className="flex ml-3 space-x-1 text-xs  md:text-sm">
                      <div className="bg-white text-black px-2 py-1 rounded">
                        {timeLeft.days.toString().padStart(2, "0")}
                      </div>
                      <span>:</span>
                      <div className="bg-white text-black px-2 py-1 rounded">
                        {timeLeft.hours.toString().padStart(2, "0")}
                      </div>
                      <span>:</span>
                      <div className="bg-white text-black px-2 py-1 rounded">
                        {timeLeft.minutes.toString().padStart(2, "0")}
                      </div>
                      <span>:</span>
                      <div className="bg-white text-black px-2 py-1 rounded">
                        {timeLeft.seconds.toString().padStart(2, "0")}
                      </div>
                    </div>
                  <div className="bg-white rounded-full hidden md:block p-1 ml-3">
                    🥳
                  </div>
                </motion.div>
                <button onClick={handleClose} className="text-white ml-2">
                  ✕
                </button>
              </div>
            )}
          </>
        </div>
      )}
    </>
  );
};

export default PromoBanner;
