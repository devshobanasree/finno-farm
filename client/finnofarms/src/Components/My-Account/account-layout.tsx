import AccountNav from './account-nav';
import AccountNavMobile from './account-nav-mobile';
import SettingsIcon from '../icons/account-settings';
import OrdersIcon from '../icons/account-order';
import MapIcon from '../icons/account-address';
import HelpIcon from '../icons/account-help';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

const accountMenu = [
  {
    slug: "/my-account/account-settings",
    name: 'Account Settings',
    icon: <SettingsIcon className="w-5 md:w-[22px] h-5 md:h-[22px]" />,
  },
  {
    slug: "/my-account/orders",
    name: 'Orders',
    icon: <OrdersIcon className="w-5 md:w-[22px] h-5 md:h-[22px]" />,
  },
  {
    slug: "/my-account/address",
    name: 'Address',
    icon: <MapIcon className="w-5 md:w-[22px] h-5 md:h-[22px]" />,
  },
  {
    slug: "/faq",
    name: 'Help Center',
    icon: <HelpIcon className="w-5 md:w-[22px] h-5 md:h-[22px]" />,
  }
];

const AccountLayout: React.FunctionComponent<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="border-t border-b border-border-base">
      <div className=''>
        <div className="pt-10 2xl:pt-12 pb-12 lg:pb-14 xl:pb-16 2xl:pb-20 xl:max-w-screen-xl 2xl:max-w-[1300px] mx-auto">
          <div className="flex flex-col w-full lg:flex-row">
            <div className="lg:hidden">
              <AccountNavMobile options={accountMenu} />
            </div>
            <div className="hidden lg:block shrink-0 w-72 xl:w-[385px] mr-7 xl:mr-8">
              <AccountNav options={accountMenu} />
            </div>

            <div className="w-full p-4 mt-4 border rounded-md lg:mt-0 border-border-base sm:p-5 lg:py-8 2xl:py-10 lg:px-7 2xl:px-12">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountLayout;
