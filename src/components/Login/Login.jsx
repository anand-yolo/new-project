import React, { useState } from "react";
import { apiCall } from "../../api/Api";
import config from "../../config";

const Login = () => {
  const [isOtpSend, setIsOtpSend] = useState(false);
  const [number, setNumber] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false)


  // Phone Number Handler
  const handleNumberChnage = (e) => {
    const value = e.target.value.replace(/\D/g, "");

    if (value.length <= 10) {
      setNumber(value);
    }
  };

  // OTP Handler
  const handleOtpChange = (value, index) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);

    setOtp(newOtp);

    // Auto focus next input
    if (value && index < 3) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  // Send OTP

  const handleSubmit = async (e) => {
    setLoading(true)
    e.preventDefault();
    if (number.length !== 10) {
      alert("Enter valid 10 digit number");

    } else {
    }
    if (/^[6-9]\d{9}$/.test(number) && (/^\d*$/.test(number))) {
      const payload = {
        host: config.apiEndpoints.authLogin.host,
        url: config.apiEndpoints.authLogin.url,
        method: "POST",
        mode: "cors",
        credentials: "include",
        body: {
          phone_code: "+91",
          phone_number: +number,
        },
      }
      try {
        const response = await apiCall(payload)
        console.log("response...............",response)
        if (response.status.http_status_code === 200) {
          setIsOtpSend(true);

          // setLoading(false);
          // setIsOtpSent(true);
          // setDataSuccessMessage(true);
          // setSuccessMessage(response.data.message);
          // setIsDisabledResend(true)

          // setTimeout(() => {
          //   setSuccessMessage('');
          //   setDataSuccessMessage(false);
          // }, 1000);
        }
        else {
          // setDataErrorMessage(true);
          // setLoading(false);
          // setErrorMessage(response.errors[0].error.detail || `Something went wrong`);
          // setIsDisabledResend(false);

          // setTimeout(() => {
          //   setErrorMessage('');
          //   setDataErrorMessage(false);
          // }, 1000);
        }
      } catch (error) {
        console.log("error" , error)
        // setDataErrorMessage(true);
        // setLoading(false);
        // setErrorMessage("Something went wrong");
        // setIsDisabledResend(false);

        // setTimeout(() => {
        //   setErrorMessage('');
        //   setDataErrorMessage(false);
        // }, 1000);
        // console.log("Error: ", error)
      }
    } else {
      // setDataErrorMessage(true);
      // setErrorMessage("Please enter a valid 10-digit mobile number");
      // setLoading(false)
      // setTimeout(() => {
      //   setErrorMessage('');
      //   setDataErrorMessage(false);
      // }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6 ml-10">
      <div className="w-full max-w-[710px]">

        {/* Welcome Text */}
        <p className="text-[#22C55E] text-[20px] font-bold uppercase">
          Welcome Back
        </p>

        {/* Heading */}
        <h1 className="text-[50px] leading-[82px] font-bold text-[#0F172A] mt-8">
          Sign in to Dashboard
        </h1>

        {/* Subtitle */}
        <p className="text-[#6B7280] text-[20px] mt-10">
          Enter your details to continue
        </p>

        {/* Label */}
        <label className="block mt-14 text-[18px] font-bold text-[#374151] uppercase">
          Phone Number
        </label>

        {/* Number Input */}
        <input
          type="tel"
          value={number}
          onChange={handleNumberChnage}
          placeholder="9XXXXXXXXX"
          maxLength={10}
          className="w-full h-[72px] border border-black rounded-2xl mt-4 px-6 text-[24px] outline-none"
        />

        {/* SEND OTP Button */}
        {!isOtpSend && (
          <button
            onClick={handleSubmit}
            className="mt-16 w-[264px] h-[72px] border border-black rounded-xl text-[28px] font-bold"
          >
            SEND OTP
          </button>
        )}

        {/* OTP Section */}
        {isOtpSend && (
          <div className="mt-14">

            {/* OTP Title */}
            <h2 className="text-[20px] font-sm text-[#374151] mb-6">
              OTP
            </h2>

            {/* OTP Inputs */}
            <div className="flex items-center gap-5">
              {otp.map((digit, index) => (
                <div
                  key={index}
                  className="relative w-[72px] h-[72px] border border-black rounded-md bg-white flex items-center justify-center"
                >
                  {/* Show Circle Only When Empty */}
                  {!digit && (
                    <div className="absolute w-10 h-10 bg-[#A8A29E] rounded-full"></div>
                  )}

                  {/* Input */}
                  <input
                    id={`otp-${index}`}
                    type="text"
                    value={digit}
                    onChange={(e) =>
                      handleOtpChange(e.target.value, index)
                    }
                    maxLength={1}
                    className="w-full h-full text-center text-[20px] font-bold bg-transparent outline-none z-10"
                  />
                </div>
              ))}
            </div>

            {/* Bottom Row */}
            <div className="flex items-center justify-between mt-6">

              {/* Remember Me */}
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-5 h-5 accent-green-500"
                />

                <span className="text-[20px] text-[#4B5563]">
                  Remember me for 7 days
                </span>
              </label>

              {/* Resend OTP */}
              <button 
              onClick={handleSubmit}
              className="text-[#22C55E] text-[15px] font-sm">
                Resend OTP
        
              </button>
            </div>
          </div>
        )}

        {/* Login with Password */}
        <p className="mt-16 text-[#22C55E] text-[22px] font-semibold cursor-pointer">
          Login with Password
        </p>

        {/* Sign In Button */}
        <button className="w-full h-[76px] bg-[#22C55E] rounded-2xl mt-10 text-[25px] font-bold text-black">
          SIGN IN TO DASHBOARD
        </button>

        {/* Footer */}
        <p className="mt-10 text-[16px] text-[#5B5B5B] leading-8">
          By signing in you agree to Yolobus Internet Use Policy &
          Data Privacy Guidelines.
        </p>
      </div>
    </div>
  );
};

export default Login;