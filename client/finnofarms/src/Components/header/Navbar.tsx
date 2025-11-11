import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "./Header";
import Allcat from "./Allcat";
import { Link, useNavigate } from "react-router-dom";
import Search from "./Search-box";
import UserIcon from "../icons/user-icon";
import CartIcon from "../icons/cart-icon";
import { FiMenu } from "react-icons/fi";
import { IoMdClose } from "react-icons/io";
import { MdGpsFixed } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { fetchCartItems } from "src/Pages/Reducers/fetchCartItem";
import { fetchCartQuantity } from "src/Pages/Reducers/fetchCartQuantity";
import { AppDispatch } from "src/app/store";

export default function Navbar() {
  const [storedValue, setStoredValue] = useState<string | null>(null);

  const [addName, setAddName] = useState<string>("");

  const updateStoredValue = () => {
    const storedAddress = localStorage.getItem("selectedAddress");
    if (storedAddress) {
      const parsedAddress = JSON.parse(storedAddress);
      setStoredValue(parsedAddress);
      setAddName(parsedAddress?.title || "");
    } else {
      setStoredValue(null);
      setAddName("");
    }
  };

  useEffect(() => {
    updateStoredValue();

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === "selectedAddress") {
        updateStoredValue();
      }
    };

    window.addEventListener("storage", handleStorageChange);

    const intervalId = setInterval(updateStoredValue, 1000);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(intervalId);
    };
  }, []);

  const [login, setLogin] = useState<boolean>(false);

  useEffect(() => {
    const checkToken = () => {
      if (localStorage.getItem("userToken")) {
        setLogin(true);
      } else {
        setLogin(false);
      }
    };

    checkToken();

    window.addEventListener("storage", checkToken);
    const intervalId = setInterval(checkToken, 1000);

    return () => {
      window.removeEventListener("storage", checkToken);
      clearInterval(intervalId);
    };
  }, []);

  const [isNavOpen, setIsNavOpen] = useState<boolean>(false);

  return (
    <>
      <div className="flex items-center justify-between h-16 py-3 border-b top-bar lg:h-auto border-border-base mx-auto max-w-[1920px] px-4 md:px-6 lg:px-8 2xl:px-10">
        <Link
          to="/"
          className="inline-flex focus:outline-none -mt-1.5 md:-mt-1 pl-3 lg:pl-0 lg:pr-0"
        >
          <img
            src="/logo2.png"
            className="lg:h-12 h-auto lg:w-[17rem] w-32 min-w-[90px] min-h-[30px]"
            alt="Logo"
          />
        </Link>

        <div className="hidden lg:flex w-full ml-28">
          <Search setIsNavOpen={setIsNavOpen} />
        </div>

        <div className="ml-40 p-1">
          <div className="flex shrink-0 -mx-2.5 xl:-mx-3.5">
            {login ? (
              <>
                <CartButton />

                <Link to="/my-account/account-settings">
                  <div className="items-center flex shrink-0 xl:mx-3.5 mx-2.5">
                    <UserIcon className="text-brand-dark text-opacity-40 cursor-pointer" />
                    <span className="text-sm hidden lg:block font-normal lg:text-[15px] text-brand-dark ml-2">
                      Account
                    </span>
                  </div>
                </Link>
              </>
            ) : (
              <Link to="/signin">
                <div className="items-center flex shrink-0 xl:mx-3.5 mx-2.5">
                  <UserIcon className="text-brand-dark text-opacity-40 cursor-pointer" />
                  <span className="text-sm hidden lg:block font-normal lg:text-[15px] text-brand-dark ml-2">
                    Signin
                  </span>
                </div>
              </Link>
            )}
          </div>
        </div>

        <button
          className="lg:hidden p-2"
          onClick={() => setIsNavOpen(!isNavOpen)}
        >
          <FiMenu className="text-brand-dark text-opacity-40 cursor-pointer text-[25px]" />
        </button>
        <AnimatePresence>
          {isNavOpen && (
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3 }}
              className="fixed top-0 right-0 bottom-0 w-screen h-screen overflow-y-auto bg-white shadow-lg z-50"
            >
              <div className="p-4">
                <button
                  className="mb-4 p-1 rounded-full"
                  onClick={() => setIsNavOpen(false)}
                >
                  <IoMdClose className="text-brand-dark text-opacity-80 cursor-pointer text-[25px]" />
                </button>
                <nav>
                  <Search setIsNavOpen={() => setIsNavOpen(false)} />

                  {login ? (
                    <Link
                      to="/my-account/address"
                      className="flex items-center m-5"
                      onClick={() => setIsNavOpen(!isNavOpen)}
                    >
                      <button className="p-2 border-2 border-gray-200 transition-all duration-200 hover:bg-gray-300 text-gray-500 mx-auto flex justify-center items-center rounded-md">
                        <MdGpsFixed className="w-3 mx-3 fill-gray-500" />

                        {addName || "Address"}
                      </button>
                    </Link>
                  ) : (
                    <Link
                      to={"/signin"}
                      className="flex items-center m-5"
                      onClick={() => setIsNavOpen(!isNavOpen)}
                    >
                      <button className="p-2 border-2 border-gray-200 transition-all duration-200 hover:bg-gray-300 text-gray-500 mx-auto flex justify-center items-center rounded-md">
                        <MdGpsFixed className="w-3 mx-3 fill-gray-500" />

                        {"Your Address"}
                      </button>
                    </Link>
                  )}

                  <Allcat setIsNavOpen={setIsNavOpen} />

                  <ul className="space-y-4">
                    <>
                      <Link
                        onClick={() => setIsNavOpen(false)}
                        to="/about-us"
                        className="relative font-medium hover:text-[#02B290] text-sm w-full bg-white border-b border-gray-300 flex items-center justify-start p-2 rounded-md"
                      >
                        About Us
                      </Link>
                      <Link
                        onClick={() => setIsNavOpen(false)}
                        to="/my-account/orders"
                        className="relative font-medium hover:text-[#02B290] text-sm w-full bg-white border-b border-gray-300 flex items-center justify-start p-2 rounded-md"
                      >
                        Past Orders
                      </Link>
                      <Link
                        onClick={() => setIsNavOpen(false)}
                        to="/privacy"
                        className="relative font-medium hover:text-[#02B290] text-sm w-full bg-white border-b border-gray-300 flex items-center justify-start p-2 rounded-md"
                      >
                        Privacy Policy
                      </Link>
                      <Link
                        onClick={() => setIsNavOpen(false)}
                        to="/contact-us"
                        className="relative font-medium hover:text-[#02B290] text-sm w-full bg-white border-b border-gray-300 flex items-center justify-start p-2 rounded-md"
                      >
                        Contact Us
                      </Link>
                    </>
                  </ul>
                </nav>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <Header />
    </>
  );
}

function CartButton() {
  const navigate = useNavigate();

  const dispatch = useDispatch<AppDispatch>();
  const cartQuantity: number = useSelector(
    (state: any) => state.cart.cartQuantity
    // (state: any) => state.cart.cartItems.length
  );

  const [userToken, setUserToken] = useState<string | null>(null);
  const [userMobileNo, setUserMobileNo] = useState<string | null>(null);
  const isDispatched = useRef(false);

  useEffect(() => {
    const token = localStorage.getItem("userToken");
    const mobileNo = localStorage.getItem("userMobileNo");

    setUserToken(token);
    setUserMobileNo(mobileNo);
  }, []);

  useEffect(() => {
    if (userToken && userMobileNo && !isDispatched.current) {
      isDispatched.current = true;
      dispatch(fetchCartQuantity());
    }
  }, [cartQuantity, dispatch, userToken, userMobileNo]);

  const handleCartOpen = () => {
    navigate("/cart");
  };

  return (
    <>
      <button
        className="items-center justify-center shrink-0 h-auto focus:outline-none transform flex xl:mx-3.5 mx-2.5"
        onClick={handleCartOpen}
        aria-label="cart-button"
      >
        <div className="relative flex items-center">
          <CartIcon className="text-brand-dark text-opacity-40" />
          <span className="min-w-[20px] min-h-[20px] p-0.5 rounded-[20px] flex items-center justify-center bg-brand text-brand-light absolute -top-2.5 left-2.5 text-10px font-bold">
            {cartQuantity}
          </span>
        </div>
        <span className="text-sm font-normal lg:text-[15px] text-brand-dark hidden lg:block ml-2">
          Cart
        </span>
      </button>
    </>
  );
}
