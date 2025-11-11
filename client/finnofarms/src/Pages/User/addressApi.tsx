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
  

export const fetchAddresses = async (mobileNo: string): Promise<addressType[]> => {
  try {
    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/fetch-addresses?mobileNo=${mobileNo}`
    );
    if (!response.ok) {
      throw new Error("Failed to fetch addresses.");
    }

    const addressResponse: addressType[] = await response.json();
    return addressResponse || [];
  } catch (error) {
    console.error("Error fetching addresses:", error);
    return [];
  }
};
