import React, { useEffect, useState } from "react";
import { IoCheckmarkCircle } from "react-icons/io5";
import OrderDetailsSub from "./Orderdet";
import { useParams } from "react-router-dom";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import customParseFormat from "dayjs/plugin/customParseFormat";
import StarIcon from "../icons/star-icon";
import axios from "axios";

interface bill_total {
  itemTotal: number;
  deliveryCharge: number;
  processingCharge: number;
  discount: number;
  totalAmount: number;
}

export default function OrderDetails({ className = "" }) {
  dayjs.extend(utc);
  dayjs.extend(customParseFormat);

  const [mobile, setMobile] = useState<string | null>("");

  const [ordid, setOrdid] = useState<string>("");
  const [orddate, setOrddate] = useState<string>("");
  const [ordemail, setOrdemail] = useState<string>("");
  const [ordpay, setOrdpay] = useState<string>("");
  const [ordtotal, setOrdtotal] = useState<string>("");
  const [ordname, setOrdname] = useState<string>("");
  const [ordpaystatus, setOrdpaystatus] = useState<string>("");
  const [ordphn, setOrdphn] = useState<number>(0);
  const [products, setproducts] = useState<any[]>([]);

  const [ordstatushere, setOrdstatushere] = useState<string>("");
  const [ordreal, setOrdreal] = useState<string>("");

  const [bill, setBill] = useState<bill_total>({
    itemTotal: 0,
    deliveryCharge: 0,
    processingCharge: 0,
    discount: 0,
    totalAmount: 0,
  });
  const [ordstatus, setOrdstatus] = useState<string>("");
  const [ordaddress, setOrdaddress] = useState<string>("");

  const [forFetchData, setFetchData] = useState<boolean>(true);

  const [isRated, setIsrated] = useState<number>(0);

  const { id } = useParams();
  useEffect(() => {
    const fetchData = async () => {
      const storedMobileNo = localStorage.getItem("userMobileNo");
      if (storedMobileNo) {
        const mobileNo = storedMobileNo.slice(-10);
        setMobile(mobileNo);
      }
      const fetchedOrder = await fetch(
        `${process.env.REACT_APP_BACKEND_URL}/order/myorders/order_${id}`
      );
      const dat2 = await fetchedOrder.json();

      console.log(dat2);

      if (dat2.order) {
        setOrdid(dat2.order.order_id.replace("order_", ""));
        setOrdreal(dat2.order.order_id);
        setIsrated(dat2?.order?.rating || 0);
        setOrddate(
          dayjs(dat2.order.orderPlaced_date, "DD.MM.YYYY HH:mm:ss").format(
            "DD.MM.YYYY HH:mm:ss"
          )
        );
        setOrdemail(dat2?.order?.user?.email);
        setOrdphn(dat2?.order?.delivery_address?.phoneNo);
        setOrdname(
          `${dat2.order?.user.firstName} ${dat2.order?.user.lastName}`
        );
        setOrdpay(dat2.order?.paymentMode);
        setOrdpaystatus(dat2.order?.payment_id);
        setproducts(dat2.order?.products);
        setBill(dat2?.order?.bill_details);
        setOrdstatus(
          `${dat2?.order?.status} ${
            dat2.order.delivery_date ? `on ${dat2.order.delivery_date}` : ""
          }`
        );
        setOrdstatushere(dat2?.order?.status);
        setOrdaddress(
          `${dat2?.order?.delivery_address?.apartmentAddress}, ${dat2?.order?.delivery_address?.street_address}, ${dat2?.order?.delivery_address?.city} - ${dat2?.order?.delivery_address?.pincode}`
        );
      }

      // console.log(dat2.order);
      await new Promise((resolve) => setTimeout(resolve, 1500));
    };
    fetchData();
  }, [id, mobile, forFetchData]);

  // console.log(ordaddress)

  const [rating, setRating] = useState<number>(5);

  const handleRating = (value: number) => {
    setRating(value);
  };

  const capitalizeFirstLetter = (str: string) => {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  const dotheRatings = async (rate: number, products: any[]) => {
    const productIds = products.map((product) => product.product_id);
    const data = {
      productIds: productIds,
      rating: rate,
      order_id: ordreal,
    };
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}/ratings`,
        data
      );
      setFetchData(!forFetchData);
    } catch (e) {
      console.log(e);
    }
  };

  const handlePayNow = async (
    totalAmount: number,
    order_id: String,
    mobileNo: String | number
  ) => {
    const checkout_data = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/payment/checkout?total=${totalAmount}&order_id=${order_id}`
    );
    const { message, order: paymentOrder } = await checkout_data.json();
    if (message !== "ok") throw new Error("Checkout failed");

    const options = {
      key: process.env.REACT_APP_RAZORPAY_KEY_ID,
      amount: totalAmount * 100,
      currency: "INR",
      name: "",
      description: "Order Transaction",
      image:
        "https://drive.google.com/file/d/1UrlH1QdcnlSoBBMxmTZStHs2Kx4JTH4B/view?usp=drive_link",
      order_id: paymentOrder.id,
      callback_url: `${process.env.REACT_APP_BACKEND_URL}/payment/verify`,
      prefill: { contact: mobileNo },
      theme: { color: "#02b290" },
    };
    const razor = new window.Razorpay(options);
    razor.open();
  };

  return (
    <>
      <div className={`border-t border-border-base ${className}`} />
      <div className="mx-auto max-w-[1920px] px-4 md:px-6 lg:px-8 2xl:px-10">
        <div className="py-16 xl:px-32 2xl:px-44 3xl:px-56 lg:py-20">
          <div className="flex flex-col sm:flex-row items-start justify-between px-4 py-4 mb-6 text-sm border rounded-md border-border-base bg-fill-secondary lg:px-5 text-brand-dark md:text-base lg:mb-8">
            <div className="flex items-center mb-2 sm:mb-0">
              <span className="flex items-center justify-center w-10 h-10 rounded-full mr-3 lg:mr-4 bg-brand bg-opacity-20">
                <IoCheckmarkCircle className="w-5 h-5 text-brand" />
              </span>
              <span>{"Thank you for ordering from us."}</span>
            </div>

            {ordpay == "Pay on Delivery" && (!ordstatus.includes("Delivered") && ordstatus != "cancelled" && ordstatus != "Refunded") && <button
              className="h-11 md:h-12 bg-brand text-brand-light font-manrope px-5 lg:px-6 py-4 md:py-3.5 lg:py-4 hover:text-white hover:bg-opacity-90 focus:bg-opacity-70 group text-[13px] md:text-sm lg:text-15px leading-4 inline-flex items-center cursor-pointer transition ease-in-out duration-300 font-body font-semibold text-center justify-center tracking-[0.2px] rounded placeholder-white focus-visible:outline-none focus:outline-none mt-2 sm:mt-0"
              onClick={() => handlePayNow(bill.totalAmount, ordid, ordphn)}
            >
              {"Pay Now"}
            </button>}
          </div>

          <ul className="flex flex-col border rounded-md border-border-base bg-fill-secondary md:flex-row mb-7 lg:mb-3 xl:mb-3">
            <li className="px-4 py-4 text-base font-semibold border-b border-dashed text-brand-dark md:border-b-0 md:border border-border-two lg:px-6 xl:px-8 md:py-5 lg:py-6 last:border-0">
              <span className="block text-xs font-normal leading-5 uppercase text-brand-muted">
                {"order id"}:
              </span>
              {ordid}
            </li>
            <li className="px-4 py-4 text-base font-semibold border-b border-gray-300 border-dashed text-brand-dark md:border-b-0 md:border lg:px-6 xl:px-8 md:py-5 lg:py-6 last:border-0">
              <span className="uppercase text-[11px] block text-brand-muted font-normal leading-5">
                {"Placed On"}:
              </span>
              {orddate}
            </li>
            <li className="px-4 py-4 text-base font-semibold border-b border-gray-300 border-dashed text-brand-dark md:border-b-0 md:border lg:px-6 xl:px-8 md:py-5 lg:py-6 last:border-0">
              <span className="uppercase text-[11px] block text-brand-muted font-normal leading-5">
                {"email"}:
              </span>
              {ordemail}
            </li>
            <li className="px-4 py-4 text-base font-semibold border-b border-gray-300 border-dashed text-brand-dark md:border-b-0 md:border lg:px-6 xl:px-8 md:py-5 lg:py-6 last:border-0">
              <span className="uppercase text-[11px] block text-brand-muted font-normal leading-5">
                {"Name"}:
              </span>
              {ordname}
            </li>
            <li className="px-4 py-4 text-base font-semibold border-b border-gray-300 border-dashed text-brand-dark md:border-b-0 md:border lg:px-6 xl:px-8 md:py-5 lg:py-6 last:border-0">
              <span className="uppercase text-[11px] block text-brand-muted font-normal leading-5">
                {"Contact No."}:
              </span>
              {ordphn}
            </li>
          </ul>

          <ul className="flex flex-col border rounded-md border-border-base bg-fill-secondary md:flex-row mb-7 lg:mb-8 xl:mb-10">
            <li className="px-4 py-4 text-base font-semibold border-b border-dashed text-brand-dark md:border-b-0 md:border border-border-two lg:px-6 xl:px-8 md:py-5 lg:py-6 last:border-0">
              <span className="block text-xs font-normal leading-5 uppercase text-brand-muted">
                {"Payment method"}:
              </span>
              {ordpay} ({ordpaystatus})
            </li>
            <li className="px-4 py-4 text-base font-semibold border-b border-gray-300 border-dashed text-brand-dark md:border-b-0 md:border lg:px-6 xl:px-8 md:py-5 lg:py-6 last:border-0">
              <span className="uppercase text-[11px] block text-brand-muted font-normal leading-5">
                {"Order Status"}:
              </span>
              {capitalizeFirstLetter(ordstatus)}
            </li>
            <li className="px-4 py-4 text-base font-semibold border-b border-gray-300 border-dashed text-brand-dark md:border-b-0 md:border lg:px-6 xl:px-8 md:py-5 lg:py-6 last:border-0">
              <span className="uppercase text-[11px] block text-brand-muted font-normal leading-5">
                {"Delivery Address"}:
              </span>
              {ordaddress}
            </li>
          </ul>

          {(ordstatushere === "delivered" || ordstatushere === "Delivered") && (
            <>
              {!isRated ? (
                <div className="flex ml-2 items-center mb-6">
                  <div className="flex space-x-1">
                    {Array(5)
                      .fill(null)
                      .map((_, index) => (
                        <button
                          key={index}
                          onClick={() => handleRating(index + 1)}
                          className="cursor-pointer p-1"
                        >
                          <StarIcon
                            className={`${
                              index < rating
                                ? "text-yellow-500"
                                : "text-gray-300"
                            }`}
                          />
                        </button>
                      ))}
                  </div>
                  <span className="ml-4 text-sm">{rating ? `` : ""}</span>
                  <button
                    className="bg-brand p-3 ml-4 transition-all duration-150 hover:opacity-85 text-xs rounded-md font-semibold text-white"
                    onClick={() => dotheRatings(rating, products)}
                  >
                    Rate Your Order
                  </button>
                </div>
              ) : (
                <div className="flex gap-x-2 items-center mb-6">
                  <p className="text-brand-dark ml-1">Your rating : </p>
                  <div className="flex space-x-1">
                    {Array(5)
                      .fill(null)
                      .map((_, index) => (
                        <StarIcon
                          key={index}
                          className={`${
                            index < isRated
                              ? "text-yellow-500"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                  </div>
                </div>
              )}
            </>
          )}

          <OrderDetailsSub
            products={products}
            subtotal={bill.itemTotal}
            delivery={bill.deliveryCharge}
            processing={bill.processingCharge}
            discount={bill.discount}
            totalamount={bill.totalAmount}
          />
        </div>
      </div>
    </>
  );
}
