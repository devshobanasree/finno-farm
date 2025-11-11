import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import MessIcon from './icons/MessIcon';

export default function SuppButton() {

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


  return (
    <div className='fixed bottom-4 right-4 z-[244]'>
      <Link 
        to={`/${login ? "chatSupport" : "signin"}`} 
        className='flex justify-center items-center bg-brand w-16 h-16 text-white p-2 rounded-full shadow-lg hover:bg-brand-dark transition duration-200'
        aria-label="Chat Support"
      >
        <MessIcon />
      </Link>
    </div>
  );
}


