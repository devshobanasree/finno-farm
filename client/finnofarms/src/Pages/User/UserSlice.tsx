import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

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

const initialState = {
  username: (localStorage.getItem("userToken") || "null") as string | null,
  mobileNo: (localStorage.getItem("userMobileNo") || "null") as string | null,
  addresses: [] as addressType[],
  selectedAddress: JSON.parse(
    localStorage.getItem("selectedAddress") || "null"
  ) as addressType | null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (
      state,
      action: PayloadAction<{ username: string; mobileNo: string }>
    ) => {
      state.username = action.payload.username;
      state.mobileNo = action.payload.mobileNo;
    },
    removeUser: (state) => {
      state.username = null;
      state.mobileNo = null;
      state.addresses = [];
      state.selectedAddress = null;
      localStorage.removeItem("selectedAddress");
    },
    setAddresses: (state, action: PayloadAction<addressType[]>) => {
      state.addresses = action.payload;
    },
    addAddress(state, action: PayloadAction<any>) {
      state.addresses.push(action.payload);
      toast.success("Address added!", {
        position: "bottom-right",
        toastId: "add-address-toast",
      });
    },
    updateAddress(
      state,
      action: PayloadAction<{ oldAddress: any; newAddress: any }>
    ) {
      const { oldAddress, newAddress } = action.payload;
      const index = state.addresses.findIndex(
        (address) => address._id === oldAddress._id
      );

      
      const localAddress = JSON.parse(
        localStorage.getItem("selectedAddress") || "null"
      );

      if (index !== -1) {
        if (localAddress?._id === oldAddress._id) {
          localStorage.setItem("selectedAddress", JSON.stringify(newAddress));
          state.selectedAddress = newAddress;
        }
        state.addresses[index] = newAddress;
        toast.success("Address updated!", {
          position: "bottom-right",
          toastId: "update-address-toast",
        });
      } else {
        console.error("Failed to update address: Address not found.");
        toast.error("Failed to update address. Please try again.", {
          position: "bottom-right",
          toastId: "update-address-error-toast",
        });
      }
    },
    deleteAddress(state, action: PayloadAction<string>) {
      const addressId = action.payload;
      const addressToDelete = state.addresses.find(
        (address) => address._id === addressId
      );

      state.addresses = state.addresses.filter(
        (address) => address._id !== addressId
      );

      if (addressToDelete) {
        const selectedAddress = JSON.parse(
          localStorage.getItem("selectedAddress") || "null"
        );
        if (selectedAddress && selectedAddress._id === addressId) {
          state.selectedAddress = null;
          localStorage.removeItem("selectedAddress");
          
        }

        toast.success("Address deleted!", {
          position: "bottom-right",
          toastId: "delete-address-toast",
        });
      } else {
        toast.error("Address not found for deletion.", {
          position: "bottom-right",
          toastId: "delete-address-error-toast",
        });
      }
    },
    setSelectedAddress: (state, action: PayloadAction<addressType | null>) => {
      state.selectedAddress = action.payload;
      if (action.payload) {
        localStorage.setItem("selectedAddress", JSON.stringify(action.payload));
        
      } else {
        localStorage.removeItem("selectedAddress");
      }
    },
    clearAddresses: (state) => {
      state.addresses = [];
      state.selectedAddress = null;
      localStorage.removeItem("selectedAddress");
      toast.error("Addresses cleared!", {
        position: "bottom-right",
        toastId: "clear-address-toast",
      });
    },
  },
});

export const {
  setUser,
  removeUser,
  setAddresses,
  addAddress,
  updateAddress,
  deleteAddress,
  setSelectedAddress,
  clearAddresses,
} = userSlice.actions;
export default userSlice.reducer;