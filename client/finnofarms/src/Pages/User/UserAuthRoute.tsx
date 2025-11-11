import axios from "axios";
import React, { useEffect, useState, ReactNode } from "react";
import { Outlet, useNavigate, Navigate } from "react-router-dom";
import { toast } from "react-toastify";

interface UserAuthRouteProps {
  children?: ReactNode;
}

const UserAuthRoute: React.FC<UserAuthRouteProps> = ({ children, ...rest }) => {
  const [auth, setAuth] = useState<boolean | null>(null);

  const navigate = useNavigate();

  const verifyUserWithToken = async (
    userToken: string | null,
    mobileNo: string | null
  ) => {
    if (!userToken || !mobileNo) {
      console.log("Error: Missing token or mobile number");
      return false;
    }

    try {
      const data = {
        userToken: userToken,
        mobileNo: mobileNo,
      };

      const res = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}/checkAuth`,
        data
      );
      return res?.data?.success || false;
    } catch (e) {
      console.log("Error during verification:", e);
      return false;
    }
  };

  const serverLogout = async () => {
    try {
      const data = {
        mobileNo: localStorage.getItem("userMobileNo"),
      };

      const res = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}/signout-all`,
        data
      );
      const done = res?.data?.success || false;
      if (done) {
        localStorage.removeItem("userToken");
        localStorage.removeItem("userMobileNo");
        toast.error("Logged out !", {
          position: "bottom-right",
        });
        navigate("/");
      }
    } catch (e) {
      console.log(e);
      navigate("/my-account/account-setting");
    }
  };

  const checkAuth = async () => {
    const userToken = localStorage.getItem("userToken");
    const userMobileNo = localStorage.getItem("userMobileNo");

    console.log("Checking authentication...");
    const isVer = await verifyUserWithToken(userToken, userMobileNo);

    if (userToken && isVer) {
      setAuth(true);
      console.log("User authenticated");
    } else {
      setAuth(false);
      await serverLogout();
    }
  };

  useEffect(() => {
    
    checkAuth();
    const originalSetItem = localStorage.setItem;
    const originalRemoveItem = localStorage.removeItem;

    localStorage.setItem = async function (key: string, value: string) {
      originalSetItem.apply(this, [key, value]);
      if (key === "userToken" || key === "userMobileNo") {
        console.log("Programmatic change detected");
        navigate("/my-account/account-setting");
        await checkAuth();
      }
    };

    localStorage.removeItem = async function (key: string) {
      originalRemoveItem.apply(this, [key]);
      if (key === "userToken" || key === "userMobileNo") {
        console.log("Programmatic removal detected");
        navigate("/my-account/account-setting");
        await checkAuth();
      }
    };

    let previousToken = localStorage.getItem("userToken");
    let previousMobileNo = localStorage.getItem("userMobileNo");

    const pollChanges = async () => {
      const currentToken = localStorage.getItem("userToken");
      const currentMobileNo = localStorage.getItem("userMobileNo");

      if (
        currentToken !== previousToken ||
        currentMobileNo !== previousMobileNo
      ) {
        previousToken = currentToken;
        previousMobileNo = currentMobileNo;
        console.log("Manual change detected");
        await checkAuth();
      }
    };

    const intervalId = setInterval(pollChanges, 500);

    window.addEventListener("storage", checkAuth);

    return () => {
      clearInterval(intervalId);
      window.removeEventListener("storage", checkAuth);
      localStorage.setItem = originalSetItem;
      localStorage.removeItem = originalRemoveItem;
    };
  }, []);

  if (auth === null) {
    return <div>Loading...</div>;
  }

  return auth ? <Outlet /> : <Navigate to="/signin" />;
};

export default UserAuthRoute;
