import LogoutIcon from '../icons/account-logout';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from "react-toastify";

type Option = {
  name: string;
  slug: string;
  icon?: JSX.Element;
};

export default function AccountNav({ options }: { options: Option[] }) {
  const navigate = useNavigate();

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

  const location = useLocation();
  const { pathname } = location;
  const newPathname = pathname.split('/').slice(2, 3);
  const mainPath = `/${newPathname[0]}`;
  return (
    <nav className="flex flex-col pb-2 md:pb-6 border border-border-base rounded-md overflow-hidden">
      {options.map((item) => {
        const menuPathname = item.slug.split('/').slice(2, 3);
        const menuPath = `/${menuPathname[0]}`;

        return (
          <Link key={item.slug} to={item.slug}>
            <a
              className={`flex items-center cursor-pointer text-sm lg:text-15px text-brand-dark py-3.5 px-3.5 xl:px-4 2xl:px-5 mb-1 ${
                mainPath === menuPath
                  ? 'bg-fill-base font-medium'
                  : 'font-normal'
              }`}
            >
              <span className="w-9 xl:w-10 shrink-0 flex justify-center">
                {item.icon}
              </span>
              <span className="pl-1">{(item.name)}</span>
            </a>
          </Link>
        );
      })}
      <button
        className="flex items-center text-sm lg:text-15px text-brand-dark py-3.5 px-3.5 xl:px-4 2xl:px-5 mb-1 cursor-pointer focus:outline-none"
        onClick={() => logout()}
      >
        <span className="w-9 xl:w-10 shrink-0 flex justify-center">
          <LogoutIcon className="w-5 md:w-[22px] h-5 md:h-[22px]" />
        </span>
        <span className="pl-1">{'Logout'}</span>
      </button>
    </nav>
  );
}
