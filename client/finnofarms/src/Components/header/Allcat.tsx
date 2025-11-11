import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu } from 'react-icons/fi';
import { IoIosArrowForward } from 'react-icons/io';
import { Link } from 'react-router-dom';

export default function Allcat({ setIsNavOpen }: { setIsNavOpen: React.Dispatch<React.SetStateAction<boolean>> }) {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const [isSubMenuOpen, setIsSubMenuOpen] = useState<boolean>(false);
  const subMenuRef = useRef<HTMLDivElement>(null);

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

  return (
    <>
      <div className="flex items-center justify-center">
        <button
          ref={buttonRef}
          className="flex gap-2 bg-gradient-to-b from-[#02B290] to-[#02B290] items-center justify-center p-2 w-full mt-1 mb-4 rounded-md text-white font-semibold"
          onClick={() => setIsModalOpen(!isModalOpen)}
        >
          <FiMenu />
          All Categories
        </button>
      </div>

      <div className="flex flex-col">
        <AnimatePresence>
          {isModalOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="z-10 bg-white mb-4 border border-border-base rounded-md"
              style={{
                top: buttonRef.current ? buttonRef.current.getBoundingClientRect().bottom + window.scrollY + 8 : 0,
                left: buttonRef.current ? buttonRef.current.getBoundingClientRect().left + window.scrollX : 0,
              }}
              ref={modalRef}
            >
              <ul className="">
                <li
                  onMouseEnter={() => setIsSubMenuOpen(true)}
                  onMouseLeave={() => setIsSubMenuOpen(false)}
                  className="p-2 border-b-2 hover:text-[#02B290] border-gray-200 hover:bg-gray-100 flex cursor-pointer items-center relative"
                >
                  <img src={"/fish.jpg"} className="w-10 mix-blend-multiply mx-4 border-gray-400 p-1 rounded-lg" alt="fish" />
                  Fresh Fishes
                  <IoIosArrowForward className="text-15px absolute right-5 fill-gray-500" />

                  <AnimatePresence>
                    {isSubMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute left-1/4 top-full mt-2 w-48 z-20 bg-white border rounded-md shadow-lg"
                        ref={subMenuRef}
                      >
                        <Link onClick={() => setIsNavOpen(false)} to="/freshfish" className="text-gray-700 text-sm px-2">
                          <li className="p-2 hover:bg-gray-100 cursor-pointer flex border-b-[1px] border-gray-300 justify-start items-center gap-x-2">
                            <img src="https://res.cloudinary.com/dqbxgjov1/image/upload/v1710354800/timoom2rt8qlasatvtyt.jpg" className="w-10 mix-blend-multiply" alt="" />
                            Freshwater fish
                          </li>
                          <Link onClick={() => setIsNavOpen(false)} to="/seafish" className="p-2 hover:bg-gray-100 cursor-pointer flex gap-x-2 justify-start items-center">
                            <img src="/seafish.jpg" className="w-10 mix-blend-multiply" alt="" />
                            Seawater fish
                          </Link>
                          <Link onClick={() => setIsNavOpen(false)} to="/shellfish" className="p-2 hover:bg-gray-100 cursor-pointer border-b-[1px] border-gray-300 flex gap-x-2 justify-start items-center">
                            <img src="/shellfish.jpg" className="w-10 mix-blend-multiply" alt="" />
                            Shell fish
                          </Link>
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
                <Link onClick={() => setIsNavOpen(false)} to="/fruit" className="p-2 border-b-2 hover:text-[#02B290] border-gray-200 hover:bg-gray-100 flex cursor-pointer items-center">
                  <img src="/fruits.jpg" className="w-10 mix-blend-multiply mx-4 border-gray-400 p-1 rounded-lg" alt="fruits" />
                  Healthy Fruits
                </Link>
                <Link onClick={() => setIsNavOpen(false)} to="/vegetable" className="p-2 border-b-2 hover:text-[#02B290] border-gray-200 hover:bg-gray-100 flex cursor-pointer items-center">
                  <img src="/vege.jpg" className="w-10 mix-blend-multiply mx-4 border-gray-400 p-1 rounded-lg" alt="veggies" />
                  Fresh Vegetables
                </Link>
                <Link onClick={() => setIsNavOpen(false)} to="/FinnoSpecial/Sunderban Honey/00051F" className="p-2 hover:bg-gray-100 hover:text-[#02B290] flex cursor-pointer items-center">
                  <img src="/hon.jpg" className="w-10 mix-blend-multiply mx-4 border-gray-400 p-1 rounded-lg" alt="honey" />
                  FinnoFarms Special
                </Link>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
