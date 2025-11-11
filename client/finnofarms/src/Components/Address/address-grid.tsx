import { useEffect, useState } from "react";
import { TiPencil, TiDelete, TiArrowMaximiseOutline } from "react-icons/ti";
import { AiOutlinePlus } from "react-icons/ai";
import { RadioGroup, Radio } from "@headlessui/react";
import { motion } from 'framer-motion';
import Addressmodal from "./Addressmodal";
import CloseIcon from "../icons/close-icon";
import { addressType } from "../../Pages/User/UserSlice";
import { useDispatch } from "react-redux";
import { setSelectedAddress, deleteAddress } from "../../Pages/User/UserSlice";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import axios from 'axios'

export interface AddressGridProps {
  address: addressType[] | null;
  isCheckoutPage?: boolean;
  onSaveChanges: (updatedAddress: addressType) => void;
  onAddressSelect: (address: addressType | null) => void;
  onAddAddress?: (newAddress: addressType) => void;
}

function formatAddress(address: addressType) {
  return `${address.apartmentAddress}, ${address.street_address}, ${address.landmark}, ${address.city}, ${address.state} - ${address.pincode}`;
}

const AddressGrid: React.FC<AddressGridProps> = ({ address = [], onSaveChanges, onAddressSelect, onAddAddress, isCheckoutPage }) => {
  const dispatch = useDispatch();
  const [localSelectedAddress, setLocalSelectedAddress] = useState<addressType | null>(null);
  const [addModal, setAddModal] = useState<boolean>(false);
  
  const storedAddress = JSON.parse(localStorage.getItem("selectedAddress") || "null");
  useEffect(() => {
    setLocalSelectedAddress(null);
  }, []);

  const handlePopupView = (item: addressType | null) => {
    setLocalSelectedAddress(item);
    setAddModal(true);
  };

  const handleAddressChange = (updatedAddress: addressType) => {
    if (updatedAddress) {
      setLocalSelectedAddress(updatedAddress);
      onAddressSelect(updatedAddress); 
    }
  };

  const handleDeleteAddress = async (id: string) => {
    try {
      const userMobileNo = localStorage.getItem('userMobileNo');
      if (!userMobileNo) throw new Error('Mobile number is not available.');
   
      await axios.post(`${process.env.REACT_APP_BACKEND_URL}/delete-address`, {
        addressId: id,
        mobileNo: userMobileNo
      });

      dispatch(deleteAddress(id));

      if (localSelectedAddress?._id === id) {
        setLocalSelectedAddress(null);
        dispatch(setSelectedAddress(null));
      }

      toast.success('Address deleted successfully!', {
        position: 'bottom-right',
        toastId: 'delete-address-toast'
      });
    } catch (error) {
      console.error('Failed to delete address:', error);
      toast.error('Failed to delete address. Please try again.', {
        position: 'bottom-right',
        toastId: 'delete-address-error-toast'
      });
    }
  };

  const handleSaveChanges = () => {
    if (localSelectedAddress) {
      onSaveChanges(localSelectedAddress);
      localStorage.setItem("selectedAddress", JSON.stringify(localSelectedAddress));
      dispatch(setSelectedAddress(JSON.parse(
        localStorage.getItem("selectedAddress") || "null"
      )));
    }
  };

  return (
    <>
      <motion.div
        className="flex flex-col justify-between h-full -mt-4 text-15px md:mt-0"
        initial={{ scale: 1 }}
        animate={{ scale: 0.95 }}
        transition={{ duration: 0.5 }}
      >
        <RadioGroup
          value={localSelectedAddress}
          onChange={(item) => setLocalSelectedAddress(item)}
          className="space-y-4 md:grid md:grid-cols-2 md:gap-5 auto-rows-auto md:space-y-0"
        >
          {address && address.length > 0 ? (
            address.map((item, index) => (
              <Radio
                key={index}
                value={item}
                className={({ checked }) =>
                  `${checked || (storedAddress?._id === item._id) || isCheckoutPage ? "border-brand" : "border-border-base"} border-2 relative focus:outline-none rounded-md p-5 block mb-4 cursor-pointer min-h-[112px] h-full group address__box`
                }
              >
                <h3 className="mb-2 -mt-1 font-semibold text-brand-dark ">
                  {item.title}
                </h3>
                <div className="leading-6 text-brand-muted">
                  {formatAddress(item)}
                </div>
                {!isCheckoutPage && (
                  <div className="absolute z-10 flex transition-all right-3 top-3 lg:opacity-0 address__actions">
                    <button
                      onClick={() => handlePopupView(item)}
                      className="flex items-center justify-center w-6 h-6 text-base rounded-full bg-brand text-brand-light text-opacity-80"
                    >
                      <span className="sr-only">Edit</span>
                      <TiPencil />
                    </button>
                    <button
                      onClick={() => handleDeleteAddress(item._id)}
                      className="flex items-center justify-center w-6 h-6 text-base rounded-full bg-red-500 text-white text-opacity-80 ml-2"
                    >
                      <span className="sr-only">Delete</span>
                      <TiDelete />
                    </button>
                  </div>
                )}
              </Radio>
            ))
          ) : null}
          {isCheckoutPage ? (
            <Link to="/my-account/address">
              <button
                className="w-full border-2 transition-all border-border-base rounded font-semibold p-5 px-10 cursor-pointer text-brand flex justify-start hover:border-brand items-center min-h-[112px] h-full"
                onClick={() => handlePopupView(null)}
              >
                <TiPencil size={18} className="mr-2" />
                {localSelectedAddress ? "Change Address" : "Select Address"} 
              </button>
            </Link>
          ) : (
            <button
              className="w-full border-2 transition-all border-border-base rounded font-semibold p-5 px-10 cursor-pointer text-brand flex justify-start hover:border-brand items-center min-h-[112px] h-full"
              onClick={() => handlePopupView(null)}
            >
              <AiOutlinePlus size={18} className="mr-2" />
              Add Address
            </button>
          )}
        </RadioGroup>

        {!isCheckoutPage && (
          <button
            type='button'
            className='max-w-80 my-2 mt-5 sm:w-auto h-12 md:h-14 bg-brand text-brand-light tracking-widest px-5 md:px-6 lg:px-8 py-4 md:py-3.5 lg:py-4 hover:text-white hover:bg-opacity-90 group text-[13px] md:text-sm lg:text-15px leading-4 inline-flex items-center cursor-pointer transition ease-in-out duration-300 font-body font-semibold text-center justify-center rounded placeholder-white focus-visible:outline-none focus:outline-none'
            onClick={handleSaveChanges}
          >
            Save Changes
          </button>
        )}
      </motion.div>

      {addModal && (
        <>
          <div className="fixed inset-0 bg-black opacity-70 z-40"></div>
          <div className="absolute bg-white shadow-lg rounded-lg top-[15%] z-50 p-2 px-4 right-0 left-0 w-[90%] mx-auto lg:w-[60%]">
            <button 
              onClick={() => setAddModal(false)}
              className="flex flex-col items-end w-full mt-2"
            >
              <CloseIcon />
            </button>
            <Addressmodal 
              setaddmodal={setAddModal} 
              address={localSelectedAddress || null} 
              action={localSelectedAddress ? 'update' : 'add'} 
              onAddressChange={handleAddressChange} 
            />
          </div>
        </>
      )}
    </>
  );
};

export default AddressGrid;