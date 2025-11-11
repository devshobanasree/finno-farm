import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { IoIosCloseCircle } from 'react-icons/io';
import { incrementItem, decrementItem, removeItem } from '../../Pages/Reducers/CartSlice'; 
import { asyncDeleteCartItem } from 'src/Pages/Reducers/asyncDeleteCartItem';
import { asyncUpdateItemReducer } from 'src/Pages/Reducers/asyncUpdateItemReducer';
import { AppDispatch } from 'src/app/store';

interface CartItem {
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

interface CartCardProps {
  items: CartItem;
  canCheckout: boolean
}

export default function CartCard({ items, canCheckout }: CartCardProps) {
  const { product_stock, price } = items;
  
  const [itemQuantity, setItemQuantity] = useState(items.quantity);
  const initialTotalAmount = items.fishSize === "NA" ? items.price * items.quantity : items.price * items.quantity * parseFloat(items.fishSize);
  const [totalAmount, setTotalAmount] = useState(initialTotalAmount);
  console.log(parseFloat(items.fishSize), initialTotalAmount);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    if (items.fishSize === "NA") {
      setTotalAmount(itemQuantity * price);
    } else {
      setTotalAmount(parseInt((itemQuantity * price * parseFloat(items.fishSize)).toString()));
    }
  }, [itemQuantity, price]);

  useEffect(() => {
    if (itemQuantity === 0) {
      dispatch(removeItem(items));
      dispatch(asyncDeleteCartItem(items));
    }
  }, [itemQuantity, dispatch, items]);

  const handleIncrement = () => {
    const newQuantity = itemQuantity + 1;
    if (newQuantity <= product_stock && newQuantity <= 10) {
      setItemQuantity(newQuantity);
      dispatch(incrementItem({ ...items, quantity: newQuantity }));
    }
  };

  const handleDecrement = () => {
    const newQuantity = itemQuantity - 1;
    setItemQuantity(newQuantity);

    if (newQuantity > 0) {
      dispatch(decrementItem({ ...items, quantity: newQuantity }));
    }
  };

  const deleteCartItem = () => {
    dispatch(removeItem(items));
    dispatch(asyncDeleteCartItem(items));
  };

  return (
    <div
      className={`group w-full lg:w-[96%] h-auto flex justify-center items-center text-brand-light py-4 md:py-7 border-b border-border-one border-opacity-70 relative last:border-b-0 bg-gray-100 px-5 lg:px-5 rounded-lg`}
      title={items.productName}
    >
      <div className="relative flex rounded overflow-hidden shrink-0 cursor-pointer w-[90px] md:w-[100px] h-[90px] md:h-[100px]">
        <img
          src={items.imageUrl}
          width={100}
          height={100}
          loading="eager"
          alt={items.productName}
          className="object-cover bg-fill-thumbnail"
        />
        <div
          className="absolute top-0 flex items-center justify-center w-full h-full transition duration-200 ease-in-out bg-black left-0 bg-opacity-30 md:bg-opacity-0 md:group-hover:bg-opacity-30"
          onClick={deleteCartItem}
          role="button"
        >
          <IoIosCloseCircle className="relative text-2xl text-white transition duration-300 ease-in-out transform md:scale-0 md:opacity-0 md:group-hover:scale-100 md:group-hover:opacity-100" />
        </div>
      </div>



      <div className="flex items-start justify-between w-full overflow-hidden">
        <div className="pl-3 md:pl-4">
          <div
            className="font-[500] mb-2 -mt-1 text-brand-dark text-sm lg:text-lg ml-6 hover:text-brand transition-all duration-300"
          >
            {items.productName}
          <div className='flex  flex-col w-[4rem] lg:w-full lg:right-20 mt-2 text-brand justify-start items-start'>


        {canCheckout 
          
          ?

          <p className='text-xs text-red-500 transition-all duration-300'>N/A in your area</p>

          :

          <>
          {!(items.fishSize === "NA" || items.fishSize == null) &&
            <span className="list-disc font-[500] mb-1 text-xs hover:text-brand transition-all duration-300">
            {items.fishSize}
            </span>
          }
          {!(items.cutType === "NA" || items.cutType == null) &&
            <span className="font-[500] list-disc mb-1 text-xs hover:text-brand transition-all duration-300">
              {items.cutType}
            </span>
          }
          {!(items.pieceSize === "NA" || items.pieceSize == null) &&
            <span className="font-[500] list-disc mb-1 text-xs hover:text-brand transition-all duration-300">
              {items.pieceSize}
            </span>
          }
          </>

        }
        </div>



          </div>
          <div className="leading-6 text-brand-muted text-sm px-2 ml-4 mb-1">
          {itemQuantity} X ₹{items.fishSize === "NA" ? items.price : parseInt((items.price * parseFloat(items.fishSize)).toString())} {items.fishSize === "NA" ? "" : `(${items.fishSize})`}
          </div>
          <div className="flex w-24 items-center justify-between space-x-2 ml-5 my-1">
            <button
              onClick={handleDecrement}
              disabled={itemQuantity < 1}
              className="flex items-center justify-center shrink-0 transition-all ease-in-out duration-300 focus:outline-none focus-visible:outline-none !w-6 !h-6 pr-0  border-border-three hover:bg-brand text-brand-muted hover:border-brand rounded-full hover:text-brand-light"
            >
              -
            </button>
            <span className='text-black'>{itemQuantity}</span>
            <button
              onClick={handleIncrement}
              disabled={itemQuantity >= product_stock || itemQuantity >= 10}
              className="group flex items-center justify-center shrink-0 transition-all ease-in-out duration-300 focus:outline-none focus-visible:outline-none !w-6 !h-6 text-brand-muted border-border-three hover:bg-brand hover:border-brand rounded-full hover:text-brand-light !pr-0"
            >
              +
            </button>
          </div>
        </div>

        <div className="flex font-semibold text-sm md:text-base text-brand-dark leading-5 shrink-0 min-w-[65px] md:min-w-[80px] justify-end">
        ₹{totalAmount}
        </div>
      </div>
    </div>
  );
}
