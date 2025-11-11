import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  mobileNo: string;
}

interface Errors {
  firstName: string;
  lastName: string;
  email: string;
  mobileNo: string;
  otp: string;
}

const Signup: React.FC = () => {
  const pathname = useSelector((state: any) => state.redirect.redirectRoute);
  const navigate = useNavigate();

  const [otp, setOtp] = useState<string>("");
  const [inputOTP, setInputOTP] = useState<string>("");
  const [windowWidth, setWindowWidth] = useState<number>(window.innerWidth);
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    mobileNo: "",
  });
  const [errors, setErrors] = useState<Errors>({
    firstName: "",
    lastName: "",
    email: "",
    mobileNo: "",
    otp: "",
  });
  const [resendTimer, setResendTimer] = useState<number>(60);
  const [isTimerActive, setIsTimerActive] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });

    let error = "";

    if (!value) {
      error = "This field is required";
    } else if (name === "firstName" && !/^[a-zA-Z]+$/.test(value)) {
      error = "Enter a valid first name";
    } else if (name === "lastName" && !/^[a-zA-Z]+$/.test(value)) {
      error = "Enter a valid last name";
    } else if (
      name === "email" &&
      !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value)
    ) {
      error = "Enter a valid email address";
    } else if (name === "mobileNo" && !/^\d+$/.test(value)) {
      error = "Enter a valid phone number";
    }

    setErrors({ ...errors, [name]: error });
  };

  const handleOTPButtonClick = async (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.preventDefault();
    const { firstName, lastName, email, mobileNo } = formData;
    if (!firstName || !lastName || !email || !mobileNo) {
      toast.error(
        "Please enter all details!",
        {
          position: "bottom-right",
        }
      );
      return;
    }
    const otp_query = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/signup/verify`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          mobileNo,
        }),
      }
    );

    const response = await otp_query.json();
    if (!response.success) {
      const message = response.message;
      if (message === "Mobile No. already registered") {
        toast.error(`${message || "Error"} !`, {
          position: "bottom-right",
        });
        navigate("/signin");
      }
    } else {
      setOtp(response.token);
      startResendTimer();
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let isValid = true;

    if (!formData.firstName || !/^[a-zA-Z]+$/.test(formData.firstName)) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        firstName: "Enter a valid first name",
      }));
      isValid = false;
    }

    if (!formData.lastName || !/^[a-zA-Z]+$/.test(formData.lastName)) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        lastName: "Enter a valid last name",
      }));
      isValid = false;
    }

    if (
      !formData.email ||
      !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formData.email)
    ) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        email: "Enter a valid email address",
      }));
      isValid = false;
    }

    if (!formData.mobileNo || !/^\d+$/.test(formData.mobileNo)) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        mobileNo: "Enter a valid phone number",
      }));
      isValid = false;
    }

    if (!inputOTP) {
      setErrors((prevErrors) => ({ ...prevErrors, otp: "OTP is required" }));
      isValid = false;
    } else if (inputOTP.length !== 6) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        otp: "OTP must be 6 digits",
      }));
      isValid = false;
    }

    if (isValid) {
      const { firstName, lastName, email, mobileNo } = formData;
      const signup_success = await fetch(
        `${process.env.REACT_APP_BACKEND_URL}/signup`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            firstName,
            lastName,
            email,
            mobileNo,
            token: otp,
            inputOTP,
          }),
        }
      );
      const response = await signup_success.json();
      if (response.success) {
        localStorage.setItem("userToken", response.userToken);
        localStorage.setItem("userMobileNo", mobileNo);
        navigate(pathname);
        toast.success("Signed up !", {
          position: "bottom-right",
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

    window.addEventListener("resize", handleResize);

    let timer: NodeJS.Timeout;
    if (isTimerActive) {
      timer = setInterval(() => {
        setResendTimer((prevTimer) => (prevTimer > 0 ? prevTimer - 1 : 0));
      }, 1000);
    }
    if (resendTimer === 0) setIsTimerActive(false);

    return () => {
      clearInterval(timer);
      window.removeEventListener("resize", handleResize);
    };
  }, [isTimerActive, resendTimer]);

  return (
    <div className="w-full flex justify-center p-1 mb-10">
      <div className="grid lg:grid-cols-10 p-2 my-4 grid-cols-1 gap-4 lg:gap-6 h-auto mb-10">
        <div className="flex flex-col lg:col-span-5 items-center lg:items-end justify-center">
          <img
            src="/assets/images/signin.jpg"
            alt="Background"
            className="object-cover rounded-none lg:rounded-tl-lg lg:rounded-bl-lg w-full h-auto"
          />
        </div>
        <div className="flex flex-col lg:col-span-5 justify-center text-lg md:text-xl lg:text-[24px] text-brand-dark bg-transparent p-8 lg:w-3/4 w-full mx-auto">
          <h2 className="md:text-xl lg:text-[24px] text-center mb-3 text-xl font-semibold text-brand-dark sm:text-2xl sm:pt-3">
            Sign Up for free!
          </h2>
          <p className="text-sm font-normal leading-7 mb-4 text-center text-brand-dark text-opacity-70 lg:text-15px lg:leading-loose mt-3 sm:text-15px">
            Already registered?{" "}
            <Link to="/signin" className="text-[#02b290] font-semibold">
              Sign In Now
            </Link>
          </p>
          <form className="mt-3" onSubmit={handleSubmit}>
            <div className="mb-4">
              <label
                className="block font-normal text-sm leading-none mb-3 cursor-pointer text-brand-dark text-opacity-70"
                htmlFor="firstName"
              >
                First Name
                <span className="text-red-500 text-sm mx-1">*</span>
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                className="border border-border-two ring-0 focus:ring-2 focus:ring-brand outline-none w-full py-2 px-3 leading-tight text-sm placeholder:text-gray-300 h-12 appearance-none text-input text-13px lg:text-sm font-body rounded placeholder-[#B3B3B3] min-h-12 transition duration-200 ease-in-out text-brand-dark"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleChange}
              />
              <p className="error text-xs text-red-600 my-2">
                {errors.firstName}
              </p>
            </div>

            <div className="mb-4">
              <label
                className="block font-normal text-sm leading-none mb-3 cursor-pointer text-brand-dark text-opacity-70"
                htmlFor="lastName"
              >
                Last Name
                <span className="text-red-500 text-sm mx-1">*</span>
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                className="border border-border-two ring-0 focus:ring-2 focus:ring-brand outline-none w-full py-2 px-3 leading-tight text-sm placeholder:text-gray-300 h-12 appearance-none text-input text-13px lg:text-sm font-body rounded placeholder-[#B3B3B3] min-h-12 transition duration-200 ease-in-out text-brand-dark"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleChange}
              />
              <p className="error text-xs text-red-600 my-2">
                {errors.lastName}
              </p>
            </div>

            <div className="mb-4">
              <label
                className="block font-normal text-sm leading-none mb-3 cursor-pointer text-brand-dark text-opacity-70"
                htmlFor="email"
              >
                Email
                <span className="text-red-500 text-sm mx-1">*</span>
              </label>
              <input
                type="text"
                id="email"
                name="email"
                className="border border-border-two ring-0 focus:ring-2 focus:ring-brand outline-none w-full py-2 px-3 leading-tight text-sm placeholder:text-gray-300 h-12 appearance-none text-input text-13px lg:text-sm font-body rounded placeholder-[#B3B3B3] min-h-12 transition duration-200 ease-in-out text-brand-dark"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
              />
              <p className="error text-xs text-red-600 my-2">{errors.email}</p>
            </div>

            <div className="mb-4">
              <label
                className="block font-normal text-sm leading-none mb-3 cursor-pointer text-brand-dark text-opacity-70"
                htmlFor="mobileNo"
              >
                Mobile Number
                <span className="text-red-500 text-sm mx-1">*</span>
              </label>
              <input
                type="text"
                id="mobileNo"
                name="mobileNo"
                className="border border-border-two ring-0 focus:ring-2 focus:ring-brand outline-none w-full py-2 px-3 leading-tight text-sm placeholder:text-gray-300 h-12 appearance-none text-input text-13px lg:text-sm font-body rounded placeholder-[#B3B3B3] min-h-12 transition duration-200 ease-in-out text-brand-dark"
                placeholder="Mobile No"
                value={formData.mobileNo}
                onChange={handleChange}
              />
              <p className="error text-xs text-red-600 my-2">
                {errors.mobileNo}
              </p>
            </div>

            <div className="mb-4">
              <label
                className="block font-normal text-sm leading-none mb-3 cursor-pointer text-brand-dark text-opacity-70"
                htmlFor="otp"
              >
                OTP
              </label>
              <input
                type="text"
                id="otp"
                name="otp"
                className="border border-border-two ring-0 focus:ring-2 focus:ring-brand outline-none w-full py-2 px-3 leading-tight text-sm placeholder:text-gray-300 h-12 appearance-none text-input text-13px lg:text-sm font-body rounded placeholder-[#B3B3B3] min-h-12 transition duration-200 ease-in-out text-brand-dark"
                placeholder="Enter OTP"
                value={inputOTP}
                onChange={(e) => setInputOTP(e.target.value)}
              />
              <p className="error text-xs text-red-600 my-2">{errors.otp}</p>
            </div>

            <div className="mb-4">
              <button
                type="submit"
                disabled={isTimerActive || !(formData.mobileNo?.length == 10)}
                onClick={handleOTPButtonClick}
                className={`${
                  isTimerActive || !(formData.mobileNo?.length == 10)
                    ? "disabled bg-opacity-50 cursor-not-allowed"
                    : ""
                } w-full bg-[#02b290] transition-all duration-300 my-3 hover:bg-[#0f967b] text-white font-normal py-3 px-4 rounded focus:outline-none text-sm`}
              >
                Send OTP
              </button>
            </div>

            <div className="mb-4">
              <button
                type="submit"
                disabled={!(inputOTP.length == 6)}
                className={`${
                  !(inputOTP.length == 6)
                    ? "disabled bg-opacity-50 cursor-not-allowed"
                    : ""
                } w-full bg-[#02b290] transition-all duration-300 hover:bg-[#0f967b] text-white font-normal py-3 px-4 rounded focus:outline-none focus:shadow-outline text-sm`}
              >
                Sign Up
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
