"use client";
import React, { useState } from 'react';
import Image from "next/image";
import Link from 'next/link';
import { validateForm, validateFormField } from "../../../utils/validateForm";
import { toast, ToastContainer } from "react-toastify";
import { useAppDispatch, RootState } from "../store/index";
import { forgotPass } from "../store/slices/loginRegister";

const ForgotPassword = () => {
  const [email, setEmail]= useState('')
  const formData = { email };
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const rules = 'forgotpassword';
  const dispatch = useAppDispatch()

  const handleInputChange = (fieldName: string, value: string) => {
    if (fieldName === "email") setEmail(value);

    const error = validateFormField(fieldName, value, rules);
    setErrors((prev) => ({
      ...prev,
      [fieldName]: error,
    }));
  };

  const submitForm = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(formData, rules);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      Object.values(validationErrors).forEach((msg:any) => toast.error(msg));
      return;
    }
    
    setErrors({}); 

    dispatch(forgotPass(formData))
      .unwrap()
      .then((res: any) => {
        if (res?.success) {
         
          // Cookies.set("userData", JSON.stringify(userDetails));

          
          // router.replace("/dashboard");
          // setTimeout(() => {
          //   toast.success(res?.message);
          //   formReset();
          // }, 2000);
        } else {
          toast.error(res?.message);
        }
      })
      .catch((err: any) => {
        console.error("❌ Error submitting form:", err);
      });
  };
  return (
    <div className="flex items-center justify-center min-h-screen bg-linear-to-b from-gray-100 to-white px-4">
      <div className="bg-white shadow-md rounded-md w-full max-w-md p-8">
        
        <div className="text-left mb-6">
          <div className="flex justify-left items-left mb-2">
            <div className="bg-gray-300 rounded-md flex items-left justify-left text-white font-bold">
                <Image
                    src={'/images/darkLogo.png'}
                    alt="ProtoForge Logo"
                    width={60}
                    height={60}
                    className="object-contain"
                />
            </div>
          </div>
          <p className="text-gray-700 text-3xl font-semibold mt-3">Forgot Password</p>
          <p className="text-gray-500 text-sm">
            Enter your registered email address and we'll send you instructions to reset your password.
          </p>
        </div>
        
        <form className="space-y-5" onSubmit={submitForm} noValidate>
          <div>
            <label className="block text-gray-700 font-bold mb-1" htmlFor="email">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              placeholder="Enter your User ID"
              className="w-full px-3 py-2 bg-gray-100 rounded-md focus:outline-none focus:ring-2"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          <button
            type="submit"
            className={`${email != ''? 'bg-blue-600':' bg-blue-300'} w-full  text-white py-2 rounded-md font-medium transition`}
          >
            Submit
          </button>
        </form>

        <div className="text-center mt-2 text-sm">
            <Link href="/login">
                <button
                    type="button"
                    className="w-full flex items-center justify-center gap-2 text-dark py-2 rounded-md font-bold transition bg-white hover:bg-orange-400 hover:text-white"
                >
                    <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="w-5 h-5"
                    >
                    <path
                        fillRule="evenodd"
                        d="M7.707 4.293a1 1 0 010 1.414L4.414 9H16a1 1 0 110 2H4.414l3.293 3.293a1 1 0 01-1.414 1.414l-5-5a1 1 0 010-1.414l5-5a1 1 0 011.414 0z"
                        clipRule="evenodd"
                    />
                    </svg>

                    Back to Login
                </button>
            </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
