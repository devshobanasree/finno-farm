import { useForm } from "react-hook-form";
import React, { InputHTMLAttributes, useEffect, useState } from "react";
import { ImSpinner2 } from "react-icons/im";
import { toast } from "react-toastify";

interface UpdateUserType {
  firstName: string;
  lastName: string;
  mobileNo: string;
  email: string;
}

const AccountDetails: React.FC = () => {
  const [mobile, setMobile] = useState<string>("");
  const [userDetails, setUserDetails] = useState<UpdateUserType>({
    firstName: "",
    lastName: "",
    email: "",
    mobileNo: "",
  });
  const [initialValues, setInitialValues] = useState<UpdateUserType>({
    firstName: "",
    lastName: "",
    email: "",
    mobileNo: "",
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSaveDisabled, setIsSaveDisabled] = useState<boolean>(true);

  useEffect(() => {
    const storedMobile = localStorage.getItem("userMobileNo");
    if (storedMobile) {
      setMobile(storedMobile);
    }
  }, []);

  useEffect(() => {
    if (mobile) {
      fetchUserDetails();
    }
  }, [mobile]);

  const { register, handleSubmit, formState: { errors }, watch, reset } = useForm<UpdateUserType>({
    defaultValues: initialValues,
  });

  const fetchUserDetails = async () => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_BACKEND_URL}/get/user-details?mobileNo=${mobile}`
      );
      const resp = await response.json();
      const data = resp.data;
      const fetchedUserDetails = {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        mobileNo: mobile,
      };
      setUserDetails(fetchedUserDetails);
      setInitialValues(fetchedUserDetails);
      reset(fetchedUserDetails); 
    } catch (error) {
      console.error("Error fetching user details:", error);
    }
  };

  const watchFields = watch();

  useEffect(() => {
    const hasChanges = () =>
      initialValues.firstName !== watchFields.firstName ||
      initialValues.lastName !== watchFields.lastName ||
      initialValues.email !== watchFields.email;

    setIsSaveDisabled(!hasChanges() || isLoading);
  }, [initialValues, watchFields, isLoading]);

  const onSubmit = async () => {
    setIsLoading(true);
    await handleSaveChanges();
    setIsLoading(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUserDetails((prevDetails) => ({ ...prevDetails, [name]: value }));
  };

  const handleSaveChanges = async () => {
    try {
      const resp = await fetch(
        `${process.env.REACT_APP_BACKEND_URL}/update/user-details`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(userDetails),
        }
      );
      if (resp.status === 200) {
        toast.success('User details updated successfully !', {
          position: "bottom-right"
        });
      }
    } catch (error) {
      console.error("Error updating user details:", error);
      toast.error('User details not updated !', {
        position: "bottom-right"
      });
    }
  };

  return (
    <div className="flex flex-col w-full">
      <h2 className="mb-5 md:mb-6 lg:mb-7 lg:-mt-1 text-base lg:text-lg xl:text-[20px] font-semibold xl:leading-8 text-brand-dark">
        {"Personal Information"}
      </h2>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col justify-center w-full mx-auto"
        noValidate
      >
        <div className="pb-7 md:pb-8 lg:pb-10">
          <div className="flex flex-col space-y-4 sm:space-y-5">
            <div className="flex flex-col sm:flex-row -mx-1.5 md:-mx-2.5 space-y-4 sm:space-y-0">
              <Input
                label={"First Name *"}
                {...register("firstName", { required: "First name is required" })}
                className="w-full sm:w-1/2 px-1.5 md:px-2.5"
                error={errors.firstName?.message}
                onChange={handleChange}
              />
              <Input
                label={"Last Name *"}
                {...register("lastName", { required: "Last name is required" })}
                className="w-full sm:w-1/2 px-1.5 md:px-2.5"
                error={errors.lastName?.message}
                onChange={handleChange}
              />
            </div>
            <div className="flex flex-col sm:flex-row -mx-1.5 md:-mx-2.5 space-y-4 sm:space-y-0">
              <Input
                type="tel"
                label={"Phone Number *"}
                className="w-full sm:w-1/2 px-1.5 md:px-2.5 opacity-60"
                {...register("mobileNo", { required: "Phone number is required" })}
                error={errors.mobileNo?.message}
                value={watchFields.mobileNo || ""}
                readOnly
              />
              <Input
                type="email"
                label={"Email *"}
                {...register("email", {
                  required: "Email address is required",
                  pattern: {
                    value:
                      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
                    message: "Please provide a valid email address",
                  },
                })}
                className="w-full sm:w-1/2 px-1.5 md:px-2.5"
                error={errors.email?.message}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>
        <div className="relative flex pb-2 mt-5 sm:ml-auto lg:pb-0">
          <button
            className={`w-full sm:w-auto h-11 md:h-[50px] bg-brand text-brand-light font-manrope px-5 lg:px-6 py-4 md:py-3.5 lg:py-4 hover:text-white focus:bg-opacity-70 group text-[13px] md:text-sm lg:text-15px leading-4 inline-flex items-center transition ease-in-out duration-300 font-body font-semibold text-center justify-center tracking-[0.2px] rounded placeholder-white focus-visible:outline-none focus:outline-none ${
              isSaveDisabled ? "bg-brand opacity-65 cursor-no-drop" : "bg-brand cursor-pointer"
            }`}
            disabled={isSaveDisabled}
          >
            {"Save Changes"}
            {isLoading && <ImSpinner2 className="w-5 h-5 animate-spin -mr-1 ml-3" />}
          </button>
        </div>
      </form>
    </div>
  );
};

export interface Props extends InputHTMLAttributes<HTMLInputElement> {
  className?: string;
  inputClassName?: string;
  labelClassName?: string;
  label?: string;
  placeholder?: string;
  name: string;
  error?: string;
  type?: string;
  shadow?: boolean;
  variant?: "normal" | "solid" | "outline";
}

const Input = React.forwardRef<HTMLInputElement, Props>(
  (
    {
      className = "block",
      label,
      name,
      error,
      placeholder,
      variant = "normal",
      shadow = false,
      type = "text",
      inputClassName,
      labelClassName,
      ...rest
    },
    ref
  ) => {
    const rootClassName =
      "w-full px-1.5 md:px-2.5 py-2 px-4 w-full appearance-none transition duration-150 ease-in-out border text-input text-13px lg:text-sm font-body rounded placeholder-[#B3B3B3] min-h-12 transition duration-200 ease-in-out text-brand-dark focus:ring-0 text-brand-dark border-border-two focus:border-2 focus:outline-none focus:border-brand h-11 md:h-12";
    return (
      <div className={className}>
        {label && (
          <label
            htmlFor={name}
            className={`block font-normal text-sm leading-none mb-3 cursor-pointer ${
              labelClassName || "text-brand-dark text-opacity-70"
            }`}
          >
            {label}
          </label>
        )}
        <input
          id={name}
          name={name}
          type={type}
          ref={ref}
          placeholder={placeholder}
          className={rootClassName}
          autoComplete="off"
          spellCheck="false"
          {...rest}
        />
        {error && <span className="text-red-600 text-sm">{error}</span>}
      </div>
    );
  }
);

Input.displayName = "Input";

export default AccountDetails;