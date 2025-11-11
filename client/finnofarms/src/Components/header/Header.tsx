import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown } from 'react-icons/fa';
import { FiMenu } from "react-icons/fi";
import { RiArrowDropDownLine } from "react-icons/ri";
import { IoIosArrowForward } from "react-icons/io";
import LocationIcon from "../icons/location-icon";
import { Link, useNavigate } from "react-router-dom";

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

export default function Header() {

  const [selectedAddress, setSelectedAddress] = useState<addressType | null>(null);
  const [addName, setAddName] = useState<string>("Address");
  
  useEffect(() => {
    const updateSelectedAddress = () => {
      const storedAddress = localStorage.getItem("selectedAddress");
      if (storedAddress) {
        const parsedAddress = JSON.parse(storedAddress);
        setSelectedAddress(parsedAddress);
        setAddName(parsedAddress?.title || "");
      } else {
        setSelectedAddress(null);
        setAddName("Address");
      }
    };

    updateSelectedAddress();
  
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === "selectedAddress") {
        updateSelectedAddress();
      }
    };
  
    window.addEventListener("storage", handleStorageChange);
  
    const intervalId = setInterval(updateSelectedAddress, 1000);
  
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


  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isSubMenuOpen, setIsSubMenuOpen] = useState<boolean>(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const subMenuRef = useRef<HTMLDivElement>(null);
  const isAuthorized = false;
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        modalRef.current &&
        event.target instanceof Node &&
        !modalRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsModalOpen(false);
        setIsSubMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [modalRef, buttonRef]);

  
  function handleDeliveryView() {
    
    navigate("/my-account/address")
  }
  

  return (
    <>
      <nav className="hidden lg:flex ml-7 items-center p-3 gap-[4.5rem] border-gray-100 relative">
        <button
          ref={buttonRef}
          className="border border-border-base rounded-md focus:outline-none shrink-0 text-15px font-medium text-brand-dark px-[18px] py-3 flex items-center transition-all hover:border-border-four hover:bg-[#02B290] hover:text-white"
          onClick={() => setIsModalOpen(!isModalOpen)}
        >
          <FiMenu className="text-2xl mr-3" />
          <span className="ml-7 pr-3">All Categories</span>
        </button>

        <div className="flex items-center ml-auto shrink-0 lg:mr-8">

          <div className="delivery-address">
            {login 
            
            ? 


            <button
            className="inline-flex items-center text-15px text-brand-dark tracking-[0.1px]"
            onClick={handleDeliveryView}
            >
              <LocationIcon />
              <span className="pl-1.5">
                {"Delivery"}:
              </span>
              <span className="font-semibold text-brand relative top-[1px] pl-1">
                {addName}
              </span>
              <span className="pl-1.5">
                <FaChevronDown className="text-xs text-brand-dark text-opacity-40" />
              </span>
            </button>
            :
            <>
             <Link
             to={"/signin"}
            className="inline-flex items-center text-15px text-brand-dark tracking-[0.1px]"
            >
              <LocationIcon />
              <span className="pl-1.5">
                {"Delivery"}:
              </span>
              <span className="font-semibold text-brand relative top-[1px] pl-1">
                {"Address"}
              </span>
              <span className="pl-1.5">
                <FaChevronDown className="text-xs text-brand-dark text-opacity-40" />
              </span>
            </Link>
            </>
            }
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-10 bg-white w-1/5 border border-border-base rounded-md"
            style={{
              top: buttonRef.current
                ? buttonRef.current.getBoundingClientRect().bottom +
                  window.scrollY +
                  8
                : 0,
              left: buttonRef.current
                ? buttonRef.current.getBoundingClientRect().left +
                  window.scrollX
                : 0,
            }}
            ref={modalRef}
          >
            <ul className="text-sm">
              <li
                className="p-2 py-2 border-b-2 hover:text-[#02B290] border-gray-100 hover:bg-gray-100 flex cursor-pointer items-center justify-start relative"
                onMouseEnter={() => setIsSubMenuOpen(true)}
                onMouseLeave={() => setIsSubMenuOpen(false)}
              >
                <img
                  src="/fish.jpg"
                  className="w-10 mix-blend-multiply mx-4 border-gray-400 p-1 rounded-lg"
                  alt="fish"
                />
                Fresh Fish
                <IoIosArrowForward className="text-15px absolute right-5 fill-gray-500" />
                <AnimatePresence>
                  {isSubMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="absolute left-full top-0 ml-1 mt-2 w-48 z-20 bg-white border rounded-md shadow-lg"
                      ref={subMenuRef}
                    >
                      <ul className="text-gray-700 text-sm">
                        <Link to="/freshfish" className="p-2 py-2 hover:bg-gray-100 border-b-2 hover:text-[#02B290] border-gray-100 cursor-pointer flex justify-start items-center gap-x-2">
                          <img src="https://res.cloudinary.com/dqbxgjov1/image/upload/v1710354800/timoom2rt8qlasatvtyt.jpg" className="w-10 mix-blend-multiply mx-2" alt="" />
                          Freshwater fish
                        </Link>
                        <Link to="/seafish" className="p-2 py-2 hover:bg-gray-100 cursor-pointer hover:text-[#02B290] flex gap-x-2 justify-start items-center">
                          <img src="/seafish.jpg" className="w-10 mix-blend-multiply mx-2" alt="" />
                          Seawater fish
                        </Link>
                        <Link to="/shellfish" className="p-2 py-2 hover:bg-gray-100 border-b-2 hover:text-[#02B290] border-gray-100 cursor-pointer flex gap-x-2 justify-start items-center">
                          <img src="/shellfish.jpg" className="w-10 mix-blend-multiply mx-2" alt="" />
                          Shell fish
                        </Link>
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>

              <Link to="/fruit" className="p-2 py-2 border-b-2 hover:text-[#02B290] border-gray-100 hover:bg-gray-100 flex cursor-pointer items-center justify-start">
                <img
                  src="/fruits.jpg"
                  className="w-10 mix-blend-multiply mx-4 border-gray-400 p-1 rounded-lg"
                  alt="fruits"
                />
                Healthy Fruits
              </Link>
              <Link to="/vegetable" className="p-2 py-2 border-b-2 hover:text-[#02B290] border-gray-100 hover:bg-gray-100 flex cursor-pointer items-center">
                <img
                  src="/vege.jpg"
                  className="w-10 mix-blend-multiply mx-4 border-gray-400 p-1 rounded-lg"
                  alt="veggies"
                />
                Fresh Vegetables
              </Link>
              <Link to="/FinnoSpecial/Sunderban Honey/00051F" className="p-2 py-2 hover:bg-gray-100 hover:text-[#02B290] flex cursor-pointer items-center">
                <img
                  src="/hon.jpg"
                  className="w-10 mix-blend-multiply mx-4 border-gray-400 p-1 rounded-lg"
                  alt="honey"
                />
                FinnoFarms Special
              </Link>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

interface DropdownProps {
  label: React.ReactNode;
  content: React.ReactNode;
}

function Dropdown({ label, content }: DropdownProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button className="text-sm text-brand-dark font-normal flex gap-x-2 navitems transition-all duration-300 hover:text-[#02B290] hover:fill-[#02B290]">
        {label}
        <RiArrowDropDownLine className="text-[20px] font-normal" />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="absolute left-0 mt-2 w-48 z-[20] bg-white border rounded-md"
          >
            {content}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


