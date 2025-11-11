import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useDispatch } from 'react-redux';
import { addAddress, updateAddress } from '../../Pages/User/UserSlice'; 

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

type AddressmodalProps = {
  setaddmodal: React.Dispatch<React.SetStateAction<boolean>>;
  address: addressType | null;
  action: 'add' | 'update';
  onAddressChange: (updatedAddress: any) => void;
};

const Addressmodal: React.FC<AddressmodalProps> = ({ setaddmodal, address, action, onAddressChange }) => {
  const dispatch = useDispatch(); 

  window.scrollTo({
    top: 0,
    left: 0,
    behavior: 'smooth'
  });

  const [title, setTitle] = useState<string>("");
  const [houseAddress, setHouseAddress] = useState<string>("");
  const [landmark, setlandmark] = useState<string>("");
  const [city, setcity] = useState<string>("");
  const [pincode, setPincode] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [street, setstreet] = useState<string>("");
  const [state, setState] = useState<string>("");

  useEffect(() => {
    if (action === 'update') {
      setTitle(address?.title || "");
      setHouseAddress(address?.apartmentAddress || "");
      setlandmark(address?.landmark || "");
      setcity(address?.city || "");
      setPincode(address?.pincode || "");
      setPhone(address?.phoneNo?.toString() || "");
      setstreet(address?.street_address || "");
      setState(address?.state || "")
    }
  }, [address, action]);

  async function handleSaveChanges(event: React.FormEvent) {
    event.preventDefault();
  
    const AddnewAddress = {
      title: title,
      addressPhoneNo: phone,
      flatNo: houseAddress,
      street: street,  
      landmark: landmark,
      city: city,
      state: state,
      pincode: pincode,
    };
  
    const newAddress = {
      title: title,
      phoneNo: phone,
      apartmentAddress: houseAddress,
      street_address: street,  
      landmark: landmark,
      city: city,
      state: state,
      pincode: pincode,
      _id: address?._id
    };
  
    const oldAddress = action === 'update' ? {
      title: address?.title.toString() || "",
      phoneNo: address?.phoneNo?.toString() || "",
      apartmentAddress: address?.apartmentAddress.toString() || "",
      street: address?.street_address.toString() || "",  
      landmark: address?.landmark.toString() || "",
      city: address?.city.toString() || "",
      state: address?.state.toString() || "",
      pincode: address?.pincode.toString() || "",
      _id: address?._id.toString() || ""
    } : null;
  
    try {
      const mobileNo = localStorage.getItem("userMobileNo");
      if (!mobileNo) {
        console.error("Mobile number not found in local storage.");
        return;
      }
  
      const url = action === 'add'
        ? `${process.env.REACT_APP_BACKEND_URL}/add-addresses`
        : `${process.env.REACT_APP_BACKEND_URL}/update-addresses`;
  
      const body = action === 'update'
        ? { mobileNo, oldAddress, newAddress }
        : { mobileNo, ...AddnewAddress };
  
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });
  
      if (!response.ok) {
        throw new Error(action === 'add' ? 'Failed to add address' : 'Failed to update address');
      }

      if (action === 'add') {
        dispatch(addAddress(newAddress));
      } else if (action === 'update') {
        dispatch(updateAddress({ oldAddress, newAddress }));
      }
      onAddressChange(newAddress);

      setaddmodal(false);
  
    } catch (error) {
      console.error('Error saving address:', error);
    }
  }
  

  return (
    <motion.div 
      initial={{ scale: 1 }}
      animate={{ scale: 0.95 }}
      transition={{ duration: 0.5 }}
      className='z-[51] w-full flex flex-col gap-y-3'
    >
      <h2 className='font-[500] mb-3 -mt-1.5 text-brand-dark text-lg ml-2'>
        {action === 'add' ? 'Add Delivery Address' : 'Update Delivery Address'}
      </h2>
      <motion.div
        className="w-full flex flex-col gap-4"
        initial={{ scale: 1 }}
        animate={{ scale: 0.99 }}
        transition={{ duration: 0.2 }}
      >
        <form onSubmit={handleSaveChanges} className='grid grid-cols-2 gap-4'>
       
          <div className='flex flex-col'>
            <label htmlFor="title" className='leading-6 text-brand-muted mb-1'>
              Address Title <span className='text-red-500'>*</span>
            </label>
            <input 
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              type="text" 
              className='outline-none ring-0 py-2 px-4 w-full appearance-none border text-input text-13px lg:text-sm font-body rounded placeholder-[#B3B3B3] min-h-12 transition duration-200 ease-in-out focus:ring-0 text-brand-dark border-border-two focus:border-2 focus:outline-none focus:border-brand h-11 md:h-12' 
              required 
            />
          </div>
        
          <div className='flex flex-col'>
            <label htmlFor="houseAddress" className='leading-6 text-brand-muted mb-1'>
              Flat No. / House No. <span className='text-red-500'>*</span>
            </label>
            <input 
              id="houseAddress"
              value={houseAddress}
              onChange={(e) => setHouseAddress(e.target.value)}
              type="text" 
              className='outline-none ring-0 py-2 px-4 w-full appearance-none border text-input text-13px lg:text-sm font-body rounded placeholder-[#B3B3B3] min-h-12 transition duration-200 ease-in-out focus:ring-0 text-brand-dark border-border-two focus:border-2 focus:outline-none focus:border-brand h-11 md:h-12' 
              required 
            />
          </div>
        
          <div className='flex flex-col'>
            <label htmlFor="street" className='leading-6 text-brand-muted mb-1'>
              Street <span className='text-red-500'>*</span>
            </label>
            <input 
              id="street"
              value={street}
              onChange={(e) => setstreet(e.target.value)}
              type="text" 
              className='outline-none ring-0 py-2 px-4 w-full appearance-none border text-input text-13px lg:text-sm font-body rounded placeholder-[#B3B3B3] min-h-12 transition duration-200 ease-in-out focus:ring-0 text-brand-dark border-border-two focus:border-2 focus:outline-none focus:border-brand h-11 md:h-12' 
              required  
            />
          </div>
      
          <div className='flex flex-col'>
            <label htmlFor="landmark" className='leading-6 text-brand-muted mb-1'>
              Landmark <span className='text-red-500'>*</span>
            </label>
            <input 
              id="landmark"
              value={landmark}
              onChange={(e) => setlandmark(e.target.value)}
              type="text" 
              className='outline-none ring-0 py-2 px-4 w-full appearance-none border text-input text-13px lg:text-sm font-body rounded placeholder-[#B3B3B3] min-h-12 transition duration-200 ease-in-out focus:ring-0 text-brand-dark border-border-two focus:border-2 focus:outline-none focus:border-brand h-11 md:h-12' 
              required 
            />
          </div>
  
          <div className='flex flex-col'>
            <label htmlFor="city" className='leading-6 text-brand-muted mb-1'>
              City <span className='text-red-500'>*</span>
            </label>
            <input 
              id="city"
              value={city}
              onChange={(e) => setcity(e.target.value)}
              type="text" 
              className='outline-none ring-0 py-2 px-4 w-full appearance-none border text-input text-13px lg:text-sm font-body rounded placeholder-[#B3B3B3] min-h-12 transition duration-200 ease-in-out focus:ring-0 text-brand-dark border-border-two focus:border-2 focus:outline-none focus:border-brand h-11 md:h-12' 
              required 
            />
          </div>
         
          <div className='flex flex-col'>
            <label htmlFor="state" className='leading-6 text-brand-muted mb-1'>
              State <span className='text-red-500'>*</span>
            </label>
            <input 
              id="state"
              value={state}
              onChange={(e) => setState(e.target.value)}
              type="text" 
              className='outline-none ring-0 py-2 px-4 w-full appearance-none border text-input text-13px lg:text-sm font-body rounded placeholder-[#B3B3B3] min-h-12 transition duration-200 ease-in-out focus:ring-0 text-brand-dark border-border-two focus:border-2 focus:outline-none focus:border-brand h-11 md:h-12' 
              required 
            />
          </div>
          
          <div className='flex flex-col'>
            <label htmlFor="pincode" className='leading-6 text-brand-muted mb-1'>
              Pincode <span className='text-red-500'>*</span>
            </label>
            <input 
              id="pincode"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              type="text" 
              className='outline-none ring-0 py-2 px-4 w-full appearance-none border text-input text-13px lg:text-sm font-body rounded placeholder-[#B3B3B3] min-h-12 transition duration-200 ease-in-out focus:ring-0 text-brand-dark border-border-two focus:border-2 focus:outline-none focus:border-brand h-11 md:h-12' 
              required 
            />
          </div>
        
          <div className='flex flex-col'>
            <label htmlFor="phone" className='leading-6 text-brand-muted mb-1'>
              Phone Number <span className='text-red-500'>*</span>
            </label>
            <input 
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              type="text" 
              className='outline-none ring-0 py-2 px-4 w-full appearance-none border text-input text-13px lg:text-sm font-body rounded placeholder-[#B3B3B3] min-h-12 transition duration-200 ease-in-out focus:ring-0 text-brand-dark border-border-two focus:border-2 focus:outline-none focus:border-brand h-11 md:h-12' 
              required 
            />
          </div>
          <div className='col-span-2 flex justify-end'>
            <button
              type="submit"
              className="bg-brand text-white font-medium py-2 px-6 rounded">
              {action === 'add' ? 'Save' : 'Save'}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

export default Addressmodal;