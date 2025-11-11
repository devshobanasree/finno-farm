import React from "react";
import Home from "./Pages/Home";
import Navbar from "./Components/header/Navbar";
import Footer from "./Components/Footer/Footer";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ErrorPage from "./Pages/404";
import Fruits from "./Pages/Categories/Fruits";
import Vegetables from "./Pages/Categories/Vegetables";
import PrivacyPage from "./Pages/privacy";
import ReturnPage from "./Pages/return";
import QualityPage from "./Pages/quality";
import FaQPage from "./Pages/Faq";
import About from "./Pages/About";
import CheckoutPage from "./Pages/Checkout";
import Contact from "./Pages/Contact";
import Terms from "./Pages/Terms";
import Signin from "./Pages/Signin";
import Signup from "./Pages/Signup";
import AccountSettingsPage from "./Pages/My-Account/account-settings";
import AccountAddressPage from "./Pages/My-Account/address";
import AccountOrdersTablePage from "./Pages/My-Account/orders";
import OrderdetNconfirm from "./Components/Orders/OrderdetNconfirm";
import ProductPage from "./Pages/product-details";
import Cart from "./Components/Orders/Cart";
import Fish from "./Pages/Categories/Fish";
import FreshFish from "./Pages/Categories/FreshFish";
import ShellFish from "./Pages/Categories/ShellFish";
import SeaFish from "./Pages/Categories/Seafish";
import UserAuthRoute from "./Pages/User/UserAuthRoute";
import SearchResult from "./Pages/SearchResult";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ScrollToTop from "./Components/Utils/ScrollToTop";
import UserChat from "./Pages/ChatSupportPage";
import SuppButton from "./Components/SuppButton";
import OrderDetails from "./Components/Orders/OrderDetails";
import PromoBanner from "./Components/CouponShow";

export default function Page() {

  return (
    <>
      <Router>
        <ScrollToTop />
        <PromoBanner />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/fruit" element={<Fruits />} />
          <Route path="/vegetable" element={<Vegetables />} />
          <Route path="/fish" element={<Fish />} />
          <Route path="/freshfish" element={<FreshFish />} />
          <Route path="/shellfish" element={<ShellFish />} />
          <Route path="/seafish" element={<SeaFish />} />
          <Route path="/:category/:productName/:id" element={<ProductPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/return" element={<ReturnPage />} />
          <Route path="/quality" element={<QualityPage />} />
          <Route path="/faq" element={<FaQPage />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/searchquery/:id" element={<SearchResult />} />
          <Route path="/chatSupport" element={<UserChat />} />


          <Route element={<UserAuthRoute />}>
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route
              path="/my-account/account-settings"
              element={<AccountSettingsPage />}
            />
            <Route
              path="/my-account/address"
              element={<AccountAddressPage />}
            />
            <Route
              path="/my-account/orders"
              element={<AccountOrdersTablePage />}
            />
            <Route path="/cart" element={<Cart />} />

            <Route path="/orders/order-complete/:id" element={<OrderdetNconfirm />} />
            <Route path="/orders/order-details/:id" element={<OrderDetails />} />
          </Route>

          <Route path="/contact-us" element={<Contact />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/*" element={<ErrorPage />} />
        </Routes>
        <SuppButton />
        <Footer />
        <ToastContainer />
      </Router>
    </>
  );
}
