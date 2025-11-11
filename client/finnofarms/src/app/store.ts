import { configureStore } from '@reduxjs/toolkit';
import productReducer from '../Components/Products/productSlice';
import vegReducer from 'src/Components/Home Page/VegetableSlice';
import fruitReducer from 'src/Components/Home Page/FruitSlice';
import freshfishReducer from 'src/Components/Home Page/FreshFishSlice';
import saltfishReducer from 'src/Components/Home Page/SaltFishSlice';   
import ShellFish from 'src/Components/Home Page/ShellFishSlice';   
import RedirectSlice from 'src/Pages/User/RedirectSlice';
import UserSlice from 'src/Pages/User/UserSlice';
import CartSlice from 'src/Pages/Reducers/CartSlice';
import OrderSlice from 'src/Pages/Reducers/OrderSlice';
import PrevOrderSlice from 'src/Pages/Reducers/PrevOrderSlice';

const store = configureStore({
  reducer: {
    product: productReducer,
    fetchProductByVeg: vegReducer,
    fruit: fruitReducer,
    freshfish: freshfishReducer,
    saltfish: saltfishReducer,
    shellfish: ShellFish,
    redirect: RedirectSlice,
    user: UserSlice,
    cart: CartSlice,
    order: OrderSlice,
    prevOrders: PrevOrderSlice
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
