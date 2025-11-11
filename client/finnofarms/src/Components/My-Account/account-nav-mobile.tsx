import { Fragment, useState, useEffect } from 'react';
import { Listbox, ListboxButton, ListboxOption, ListboxOptions, Transition } from '@headlessui/react';
import { FaChevronDown } from 'react-icons/fa';
import AccountLogoutIcon from '../icons/account-logout';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from "react-toastify";
import axios from 'axios';
type Option = {
  name: string;
  slug: string;
  icon?: JSX.Element;
};

export default function AccountNavMobile({ options }: { options: Option[] }) {
  const location = useLocation();
  const { pathname } = location;
  const navigate = useNavigate();
  const currentSelectedItem = pathname
    ? options.find((o) => o.slug === pathname)!
    : options[0];
  const [selectedItem, setSelectedItem] = useState<Option>(currentSelectedItem);
  useEffect(() => {
    setSelectedItem(currentSelectedItem);
  }, [currentSelectedItem]);

  function handleItemClick(slugs: any) {
    setSelectedItem(slugs);
    navigate(slugs.slug);
  }
  const logout = async () => {
    
    const data = {
      userToken: localStorage.getItem('userToken'),
      mobileNo: localStorage.getItem('userMobileNo')
    };

    const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/signout`, data);
    const done = res?.data?.success || false;
    if (done) {
      localStorage.removeItem('userToken');
      localStorage.removeItem('userMobileNo');
      toast.error('Logged out !', {
        position: "bottom-right"
      });
      navigate('/')
    } else return;
  };

  return (
    <Listbox value={selectedItem} onChange={handleItemClick}>
      {({ open }) => (
        <div className="relative w-full font-body">
          <ListboxButton className="relative flex items-center w-full p-4 border rounded cursor-pointer text-brand-dark md:p-5 text-left focus:outline-none border-border-base">
            {selectedItem?.icon}
            <span className="flex truncate items-center text-sm md:text-15px font-medium pl-2.5 relative">
              {(selectedItem?.name)}
            </span>
            <span className="absolute inset-y-0 flex items-center pointer-events-none right-4 md:right-5">
              <FaChevronDown
                className="w-3 md:w-3.5 h-3 md:h-3.5 text-brand-dark text-opacity-70"
                aria-hidden="true"
              />
            </span>
          </ListboxButton>
          <Transition
            show={open}
            as={Fragment}
            leave="transition ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <ListboxOptions
              static
              className="absolute z-20 w-full py-2.5 mt-1.5 overflow-auto bg-brand-light rounded-md shadow-dropDown max-h-72 focus:outline-none text-sm md:text-15px"
            >
              {options?.map((option, index) => (
                <ListboxOption
                  key={index}
                  className={({ active }) =>
                    `cursor-pointer relative py-3 px-4 md:px-5 ${
                      active
                        ? 'text-brand-dark bg-fill-dropdown-hover'
                        : 'bg-brand-light'
                    }`
                  }
                  value={option}
                >
                  {({ selected, active }) => (
                    <span className="flex items-center">
                      {option?.icon}
                      <span
                        className={`block truncate pl-2.5 md:pl-3 ${
                          selected ? 'font-medium' : 'font-normal'
                        }`}
                      >
                        {(option?.name)}
                      </span>
                      {selected ? (
                        <span
                          className={`${active && 'text-amber-600'}
                                 absolute inset-y-0 left-0 flex items-center pl-3`}
                        />
                      ) : null}
                    </span>
                  )}
                </ListboxOption>
              ))}
              <button
                className="flex items-center w-full px-4 py-3 text-sm cursor-pointer lg:text-15px text-brand-dark md:px-5 focus:outline-none"
                onClick={() => logout()}
              >
                <span className="flex justify-center shrink-0">
                  <AccountLogoutIcon className="w-5 md:w-[22px] h-5 md:h-[22px]" />
                </span>
                <span className="block truncate pl-2.5 md:pl-3">
                  {'Logout'}
                </span>
              </button>
            </ListboxOptions>
          </Transition>
        </div>
      )}
    </Listbox>
  );
}
