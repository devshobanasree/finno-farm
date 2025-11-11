
import { useEffect, useState } from 'react';
import AccountLayout from 'src/Components/My-Account/account-layout';
import OrderTable from 'src/Components/Orders/order-table';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrders, selectOrdersStatus, selectOrdersError, selectOrders } from '../Reducers/PrevOrderSlice';
import { RootState, AppDispatch  } from '../../app/store';

export default function AccountOrdersTablePage() {

  const [mobile, setMobile] = useState<string | null>("");
 

  const dispatch: AppDispatch = useDispatch(); 
  const status = useSelector((state: RootState) => selectOrdersStatus(state));
  const error = useSelector((state: RootState) => selectOrdersError(state));

  useEffect(() => {
    const storedMobileNo = localStorage.getItem("userMobileNo");
    if (storedMobileNo) {
      const mobileNo = storedMobileNo.slice(-10);
      dispatch(fetchOrders(mobileNo));
    }
  }, [dispatch]);

  const data: any[] = useSelector(selectOrders);


  const isLoading = false;
  return (
    <>
      <AccountLayout>
        {!isLoading ? (
          <OrderTable orders={data} />
        ) : (
          <div>Loading...</div>
        )}
      </AccountLayout>
    </>
  );
}