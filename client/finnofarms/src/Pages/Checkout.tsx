import { useState } from "react";
import CheckoutCard from "src/Components/Checkout/checkout-card";
import CheckoutDetails from "src/Components/Checkout/checkout-details";


export default function CheckoutPage() {

  const [couponDiscount, setCouponDiscount] = useState<number>(0);

  return (
    <>
      <div className="mx-auto max-w-[1920px] px-4 md:px-6 lg:px-8 2xl:px-10 py-10 border-t 2xl:py-12 border-border-base checkout">
        <div className="flex flex-col mx-auto xl:max-w-screen-xl">
          <div className="flex flex-col flex-wrap grid-cols-1 gap-x-7 xl:gap-x-8 lg:grid lg:grid-cols-12">
            <div className="w-full col-start-1 col-end-9">
              <CheckoutDetails couponDiscount={couponDiscount} setCouponDiscount={setCouponDiscount} />
            </div>
            <div className="w-full col-start-9 col-end-13 mt-7 lg:mt-0">
              <CheckoutCard couponDiscount={couponDiscount} />
            </div>
          </div>
        </div>
      </div>
      <div className='border-t border-border-base' />
    </>
  );
}
