import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setUser } from '../Pages/User/UserSlice';
import { toast } from "react-toastify";


const Signin: React.FC = () => {
  const user = useSelector((state: any) => state.user);
  const dispatch = useDispatch();
  const pathName = useSelector((state: any) => state.redirect.redirectRoute);
  const navigate = useNavigate();

  const [otp, setOtp] = useState<string | null>(null);
  const [inputOTP, setInputOTP] = useState<string>('');
  const [windowWidth, setWindowWidth] = useState<number>(window.innerWidth);
  const [formData, setFormData] = useState<{ mobileNo: string }>({ mobileNo: '' });
  const [errors, setErrors] = useState<{ mobileNo: string }>({ mobileNo: '' });
  const [resendTimer, setResendTimer] = useState<number>(60);
  const [isTimerActive, setIsTimerActive] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));
    setErrors((prevErrors) => ({ ...prevErrors, [name]: '' }));

    let error = '';

    if (!value) {
      error = 'This field is required';
    } else if (name === 'mobileNo' && !/^\d+$/.test(value)) {
      error = 'Enter a valid phone number';
    }

    setErrors((prevErrors) => ({ ...prevErrors, [name]: error }));
  };

  const handleOTPButtonClick = async (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    e.preventDefault();
    const { mobileNo } = formData;
    const otp_query = await fetch(`${process.env.REACT_APP_BACKEND_URL}/signin/verify`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ mobileNo }),
    });
    const response = await otp_query.json();
    if (!response.success) {
      alert(response.message);
    } else {
      setOtp(response.token);
      startResendTimer();
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let isValid = true;

    if (!formData.mobileNo || !/^\d+$/.test(formData.mobileNo)) {
      setErrors((prevErrors) => ({ ...prevErrors, mobileNo: 'Enter a valid phone number' }));
      isValid = false;
    }

    if (isValid) {
      const { mobileNo } = formData;
      const signin_success = await fetch(`${process.env.REACT_APP_BACKEND_URL}/signin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ mobileNo, token: otp, inputOTP }),
      });
      const response = await signin_success.json();
      if (response.success) {
        localStorage.setItem('userToken', response.userToken);
        localStorage.setItem('userMobileNo', response.mobileNo);
        dispatch(setUser({ username: response.userToken, mobileNo: response.mobileNo }));
        toast.success('Signed in !', {
          position: "bottom-right"
        });
        navigate(pathName);
      } else {
        toast.error('Error signing In !', {
          position: "bottom-right"
        });
      }
    }
  };

  const startResendTimer = () => {
    setIsTimerActive(true);
    setResendTimer(60);
  };

  const stopResendTimer = () => {
    setIsTimerActive(false);
  };

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);

    let timer: NodeJS.Timeout | undefined;
    if (isTimerActive) {
      timer = setInterval(() => {
        setResendTimer((prevTimer) => (prevTimer > 0 ? prevTimer - 1 : 0));
      }, 1000);
    }

    if (resendTimer === 0) {
      stopResendTimer();
    }

    return () => {
      if (timer) clearInterval(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, [isTimerActive, resendTimer]);

  return (
    <div className='w-full flex justify-center p-1 mb-10'>
      <div className="grid lg:grid-cols-10 p-2 my-4 grid-cols-1 gap-4 lg:gap-6 h-auto mb-10">
        <div className="flex flex-col lg:col-span-5 items-end justify-center">
          <img
            src='/assets/images/signin.jpg'
            alt="Food"
            className="object-cover rounded-none lg:rounded-tl-lg lg:rounded-bl-lg"
          />
        </div>
        <div className="flex flex-col lg:col-span-5 justify-center text-lg md:text-xl lg:text-[24px] text-brand-dark mb-4 lg:mb-7 bg-transparent p-8 lg:w-3/4 w-full mx-auto">
          <h2 className="md:text-xl lg:text-[24px] text-center mb-3 text-xl font-semibold text-brand-dark sm:text-2xl sm:pt-3 ">Welcome Back!</h2>
          <p className="text-sm font-normal leading-7 mb-4 text-center text-brand-dark text-opacity-70 lg:text-15px lg:leading-loose mt-3 sm:text-15px">
            Don't have an account? <Link to="/signup" className="text-[#02b290] font-semibold">Create Account</Link>
          </p>
          <form className='mt-3' onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block font-normal text-sm leading-none mb-3 cursor-pointer text-brand-dark text-opacity-70" htmlFor="mobileNo">
                Phone Number
                <span className="text-red-500 text-sm mx-1">*</span>
              </label>
              <input
                type="text"
                id="mobileNo"
                name="mobileNo"
                className="border border-border-two ring-0 focus:ring-2 focus:ring-brand outline-none w-full py-2 px-3 leading-tight text-sm placeholder:text-gray-300 h-12 appearance-none text-input text-13px lg:text-sm font-body rounded placeholder-[#B3B3B3] min-h-12 transition duration-200 ease-in-out text-brand-dark"
                placeholder='Enter 10 digit mobile number'
                value={formData.mobileNo}
                onChange={handleChange}
              />
              <p className="error text-xs text-red-600 my-2">{errors.mobileNo}</p>
            </div>

            <div className="mb-8">
              <label className="block font-normal text-sm leading-none mb-3 cursor-pointer text-brand-dark text-opacity-70" htmlFor="otp">
                OTP
              </label>
              <input
                type="text"
                id="otp"
                name="otp"
                className="border border-border-two ring-0 focus:ring-2 focus:ring-brand outline-none w-full py-2 px-3 leading-tight text-sm placeholder:text-gray-300 h-12 appearance-none text-input text-13px lg:text-sm font-body rounded placeholder-[#B3B3B3] min-h-12 transition duration-200 ease-in-out text-brand-dark"
                placeholder='Enter OTP'
                value={inputOTP}
                onChange={(e) => setInputOTP(e.target.value)}
              />
            </div>

            <div className='form-btn-group'>
              <button
                type='button'
                className={`${isTimerActive || !(formData.mobileNo?.length == 10) ? 'disabled bg-opacity-50 cursor-not-allowed' : ''} w-full bg-[#02b290] transition-all duration-300 my-3 hover:bg-[#0f967b] text-white font-normal py-3 px-4 rounded focus:outline-none text-sm`}
                onClick={handleOTPButtonClick}
                disabled={isTimerActive || !(formData.mobileNo?.length == 10)}
              >
                {isTimerActive ? `Resend OTP in ${resendTimer}s` : 'Send OTP'}
              </button>
              <button
                type='submit'
                disabled={!(inputOTP.length == 6)}
                className={`${!(inputOTP.length == 6) ? 'disabled bg-opacity-50 cursor-not-allowed' : ''} w-full bg-[#02b290] transition-all duration-300 hover:bg-[#0f967b] text-white font-normal py-3 px-4 rounded focus:outline-none focus:shadow-outline text-sm`}
              >
                Sign In
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signin;
