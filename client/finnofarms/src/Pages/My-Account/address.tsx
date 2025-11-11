import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../app/store";
import {
  setSelectedAddress,
  setAddresses,
  addAddress,
  updateAddress,
} from "../User/UserSlice";
import { useEffect, useState } from "react";
import AddressGrid from "src/Components/Address/address-grid";
import AccountLayout from "src/Components/My-Account/account-layout";
import { fetchAddresses as fetchAddressesApi } from "../../Pages/User/addressApi";
import { AiOutlinePlus } from "react-icons/ai";
import Addressmodal from "src/Components/Address/Addressmodal";
import CloseIcon from "src/Components/icons/close-icon";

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

export default function AccountAddressPage() {
  const addresses = useSelector((state: RootState) => state.user.addresses);
  const dispatch = useDispatch();
  const [addModal, setAddModal] = useState<boolean>(false);
  const [editedAddress, setEditedAddress] = useState<addressType | null>(null); 

  useEffect(() => {
    const fetchAndStoreAddresses = async () => {
      const storedMobileNo = localStorage.getItem("userMobileNo");
      if (storedMobileNo) {
        try {
          const fetchedAddresses = await fetchAddressesApi(storedMobileNo);
          dispatch(setAddresses(fetchedAddresses));
          if (fetchedAddresses.length > 0) {
            dispatch(setSelectedAddress(fetchedAddresses[0]));
          }
        } catch (error) {
          console.error("Failed to fetch addresses:", error);
        }
      } else {
        console.error("Mobile number not found in local storage.");
      }
    };

    fetchAndStoreAddresses();
  }, [dispatch, addresses.length]);

  const handleAddressSelect = (address: addressType | null) => {
    setEditedAddress(address); 
  };

  const handleAddressUpdate = (updatedAddress: addressType) => {
    const oldAddress = addresses.find(
      (address) => address._id === updatedAddress._id
    );
    if (oldAddress) {
      dispatch(updateAddress({ oldAddress, newAddress: updatedAddress }));
      dispatch(setSelectedAddress(editedAddress))
    } else {
      console.error("Old address not found for update.");
    }
  };

  const handleAddressAdd = (newAddress: addressType) => {
    dispatch(addAddress(newAddress));
    setAddModal(false); 
  };

  const handleSaveChanges = () => {
    if (editedAddress) {
      localStorage.setItem("selectedAddress", JSON.stringify(editedAddress));
      dispatch(setSelectedAddress(editedAddress));
    }
  };

  function handlePopupView() {
    setAddModal(true);
  }

  return (
    <AccountLayout>
      {addresses.length > 0 ? (
        <>
          <AddressGrid
            address={addresses}
            onSaveChanges={handleAddressUpdate}
            onAddressSelect={handleAddressSelect}
            onAddAddress={handleAddressAdd}
          />
        </>
      ) : (
        <>
          <button
            className="w-80 h-20 border-2 transition-all border-border-base rounded font-semibold p-5 px-10 cursor-pointer text-brand flex justify-start hover:border-brand items-center min-h-[112px]"
            onClick={handlePopupView}
          >
            <AiOutlinePlus size={18} className="mr-2" />
            {"Add Address"}
          </button>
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
                  address={null}
                  action={'add'}
                  onAddressChange={handleAddressAdd}
                />
              </div>
            </>
          )}
        </>
      )}
    </AccountLayout>
  );
}