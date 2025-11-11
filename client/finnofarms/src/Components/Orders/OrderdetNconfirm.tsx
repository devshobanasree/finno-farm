import React, { useEffect, useState } from 'react'
import { IoCheckmarkCircle } from 'react-icons/io5';
import OrderDetails from './Orderdet';
import { useParams } from 'react-router-dom';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import { useDispatch } from 'react-redux';
import { AppDispatch } from 'src/app/store';
import { resetCart } from 'src/Pages/Reducers/CartSlice';

interface bill_total {
    itemTotal: number,
    deliveryCharge: number,
    processingCharge: number,
    discount: number,
    totalAmount: number
}

export default function OrderdetNconfirm({ className = '' }) {
    
  dayjs.extend(utc);
  dayjs.extend(customParseFormat);

  const [mobile, setMobile] = useState<string | null>("");
  const Dispatch = useDispatch<AppDispatch>();

  const [ordid, setOrdid] = useState<string>("");
  const [orddate, setOrddate] = useState<string>("");
  const [ordemail, setOrdemail] = useState<string>("");
  const [ordpay, setOrdpay] = useState<string>("");
  const [ordtotal, setOrdtotal] = useState<string>("");
  const [ordname, setOrdname] = useState<string>("");
  const [ordpaystatus, setOrdpaystatus] = useState<string>("");
  const [ordphn, setOrdphn] = useState<number>(0);
  const [products, setproducts] = useState<any[] | undefined>([])
  const [bill, setBill] = useState<bill_total>({
    itemTotal: 0,
    deliveryCharge: 0,
    processingCharge: 0,
    discount: 0,
    totalAmount: 0
  });
  const [ordstatus, setOrdstatus] = useState<string>("");
  const [ordaddress, setOrdaddress] = useState<string>("");
  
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

      if (dat2.order) {
        setOrdid((dat2.order.order_id).replace("order_",""))
        setOrddate(dayjs(dat2.order.orderPlaced_date, 'DD.MM.YYYY HH:mm:ss').format('DD.MM.YYYY HH:mm:ss'));
        setOrdemail(dat2?.order?.user?.email)
        setOrdphn(dat2?.order?.delivery_address?.phoneNo)
        setOrdname(`${dat2.order?.user.firstName} ${dat2.order?.user.lastName}`)
        setOrdpay(dat2.order?.paymentMode)
        setOrdpaystatus(dat2.order?.payment_id)
        setproducts(dat2.order?.products)
        setBill(dat2?.order?.bill_details)
        setOrdstatus(`${dat2?.order?.status} ${dat2.order.delivery_date ? dat2.order.delivery_date : ""}`)
        setOrdaddress(`${dat2?.order?.delivery_address?.apartmentAddress}, ${dat2?.order?.delivery_address?.street_address}, ${dat2?.order?.delivery_address?.city} - ${dat2?.order?.delivery_address?.pincode}`)
      }

      // console.log(dat2.order);
      await new Promise((resolve) => setTimeout(resolve, 1500));
    };
    fetchData();
  }, [id, mobile]);

  useEffect(() => {
    if (ordid !== "")
      Dispatch(resetCart());
    console.log(ordid);
  }, [Dispatch, ordid]);

  // console.log(ordaddress)

  const capitalizeFirstLetter = (str: string) => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  return (
    <>
     <div className={`border-t border-border-base ${className}`} />
     <div className='mx-auto max-w-[1920px] px-4 md:px-6 lg:px-8 2xl:px-10'>
        <div className="py-16 xl:px-32 2xl:px-44 3xl:px-56 lg:py-20">
        <div className="flex items-center justify-start px-4 py-4 mb-6 text-sm border rounded-md border-border-base bg-fill-secondary lg:px-5 text-brand-dark md:text-base lg:mb-8">
            <span className="flex items-center justify-center w-10 h-10 rounded-full mr-3 lg:mr-4 bg-brand bg-opacity-20 mx-4 shrink-0">
            <IoCheckmarkCircle className="w-5 h-5 text-brand" />
            </span>
            {('Thank you for ordering from us.')}
        </div>

        <ul className="flex flex-col border rounded-md border-border-base bg-fill-secondary md:flex-row mb-7 lg:mb-3 xl:mb-3">
            <li className="px-4 py-4 text-base font-semibold border-b border-dashed text-brand-dark md:border-b-0 md:border border-border-two lg:px-6 xl:px-8 md:py-5 lg:py-6 last:border-0">
            <span className="block text-xs font-normal leading-5 uppercase text-brand-muted">
                {('order id')}:
            </span>
            {ordid}
            </li>
            <li className="px-4 py-4 text-base font-semibold border-b border-gray-300 border-dashed text-brand-dark md:border-b-0 md:border lg:px-6 xl:px-8 md:py-5 lg:py-6 last:border-0">
            <span className="uppercase text-[11px] block text-brand-muted font-normal leading-5">
                {('Placed On')}:
            </span>
             {orddate}
            </li>
            <li className="px-4 py-4 text-base font-semibold border-b border-gray-300 border-dashed text-brand-dark md:border-b-0 md:border lg:px-6 xl:px-8 md:py-5 lg:py-6 last:border-0">
            <span className="uppercase text-[11px] block text-brand-muted font-normal leading-5">
                {('email')}:
            </span>
            {ordemail}
            </li>
            <li className="px-4 py-4 text-base font-semibold border-b border-gray-300 border-dashed text-brand-dark md:border-b-0 md:border lg:px-6 xl:px-8 md:py-5 lg:py-6 last:border-0">
            <span className="uppercase text-[11px] block text-brand-muted font-normal leading-5">
                {('Name')}:
            </span>
            {ordname}
            </li>
            <li className="px-4 py-4 text-base font-semibold border-b border-gray-300 border-dashed text-brand-dark md:border-b-0 md:border lg:px-6 xl:px-8 md:py-5 lg:py-6 last:border-0">
            <span className="uppercase text-[11px] block text-brand-muted font-normal leading-5">
                {('Contact No.')}:
            </span>
            {ordphn}
            </li>
        </ul>

        <ul className="flex flex-col border rounded-md border-border-base bg-fill-secondary md:flex-row mb-7 lg:mb-8 xl:mb-10">
            <li className="px-4 py-4 text-base font-semibold border-b border-dashed text-brand-dark md:border-b-0 md:border border-border-two lg:px-6 xl:px-8 md:py-5 lg:py-6 last:border-0">
            <span className="block text-xs font-normal leading-5 uppercase text-brand-muted">
                {('Payment method')}:
            </span>
             {ordpay} ({ordpaystatus})
            </li>
            <li className="px-4 py-4 text-base font-semibold border-b border-gray-300 border-dashed text-brand-dark md:border-b-0 md:border lg:px-6 xl:px-8 md:py-5 lg:py-6 last:border-0">
            <span className="uppercase text-[11px] block text-brand-muted font-normal leading-5">
                {('Order Status')}:
            </span>
            {capitalizeFirstLetter(ordstatus)}
            </li>
            <li className="px-4 py-4 text-base font-semibold border-b border-gray-300 border-dashed text-brand-dark md:border-b-0 md:border lg:px-6 xl:px-8 md:py-5 lg:py-6 last:border-0">
            <span className="uppercase text-[11px] block text-brand-muted font-normal leading-5">
                {('Delivery Address')}:
            </span>
            {ordaddress}
            </li>
        </ul>

        <OrderDetails 
        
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
  )
}
