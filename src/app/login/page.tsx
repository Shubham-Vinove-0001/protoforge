"use client";
import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from "next/image";
import { useState } from "react"
import { useRouter } from "next/navigation"
import { validateForm, validateFormField } from "../../../utils/validateForm";
import { toast, ToastContainer } from "react-toastify";
import { loginUsers } from "../store/slices/loginRegister";
import { useAppDispatch, RootState } from "../store/index";
import { useSelector } from "react-redux";

const Login = () => {
  const { value: list, loading, error, loginUsersDetails } = useSelector(
      (state: RootState) => state.callAPIs
  );

  const router = useRouter()
  const dispatch = useAppDispatch()
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [passwordInputType, setPasswordInputType]= useState(true)

  const rules = 'login';

  useEffect(()=>{
      if(loginUsersDetails?.email){
          router.push("/dashboard")
      }
  },[loginUsersDetails])

  const handleInputChange = (fieldName: string, value: string) => {
    if (fieldName === "email") setEmail(value);
    if (fieldName === "password") setPass(value);

    const error = validateFormField(fieldName, value, rules);
    setErrors((prev) => ({
      ...prev,
      [fieldName]: error,
    }));
  };

  const formData = { email, password: pass };

  const submitForm = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(formData, rules);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      Object.values(validationErrors).forEach((msg:any) => toast.error(msg));
      return;
    }
    
    setErrors({}); 

    const payload = {
      email,
      password: pass
    };

    dispatch(loginUsers(payload))
      .unwrap()
      .then((res: any) => {
        router.push("/dashboard")
        // if (res?.success) {
        //   const userDetails= {
        //     referal: res?.data.referal,
        //     userId: res?.data.userId,
        //     phone: res?.data.phone,
        //     dob: res?.data.dob,
        //     gender: res?.data.gender,
        //     address: res?.data.address,
        //     city: res?.data.city,
        //     password: res?.data.password,
        //     country: res?.data.country,
        //     name:res?.data.name,
        //     email:res?.data.email,
        //     role: res?.data.role,
        //     created:res?.data.createdAt,
        //     updated:res?.data.updatedAt
        //   }
        
        //   Cookies.set("userData", JSON.stringify(userDetails));

          
        //   router.replace("/dashboard");
        //   setTimeout(() => {
        //     toast.success(res?.message);
        //     formReset();
        //   }, 2000);
        // } else {
        //   toast.error(res?.message);
        // }
      })
      .catch((err: any) => {
        console.error("❌ Error submitting form:", err);
      });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-linear-to-b from-gray-100 to-white px-4">
      <ToastContainer />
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
            <p className="text-gray-700 text-3xl   font-semibold mt-3">Welcome Back</p>
            <p className="text-gray-500 text-sm">
              Enter your Credentials to access your account
            </p>
          </div>
          
          <form className="space-y-5" onSubmit={submitForm} noValidate>
            <div>
              <label className="block text-gray-700 font-medium mb-1" htmlFor="email">
                User ID
              </label>
              <input
                type="email"
                id="email"
                placeholder="Enter User ID"
                className="w-full px-3 py-2 bg-gray-100 rounded-md focus:outline-none focus:ring-2"
                value={email}
                onChange={(e) => handleInputChange("email", e.target.value)}
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>
  
            <div>
              <label className="block text-gray-700 font-medium mb-1" htmlFor="password">
                Password
              </label>
              <input
                autoComplete=''
                type={passwordInputType?"password":"text"}
                id="password"
                placeholder="********"
                value={pass}
                onChange={(e) => handleInputChange("password", e.target.value)}
                className="w-full px-3 py-2 bg-gray-100 rounded-md focus:outline-none focus:ring-2"
              />
               {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
            </div>
            <div className="text-right mt-4 text-sm">
              <Link href="/forgotPassword" className="text-gray-900 font-bold hover:underline">
                Forgot Password?
              </Link>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-medium transition"
            >
              Log In
            </button>
          </form>
  
          <div className="text-center mt-2 text-sm">
            <span className="text-gray-600">Don’t have an account? </span>
            <Link href="/signup" className="text-dark font-bold hover:underline">
              Sign Up
            </Link>
          </div>
          
          <div className="text-center text-gray-400 text-xs mt-6">
            Demo credentials: <span className="text-gray-600">demo@protoforge.com / demo123</span>
          </div>
        </div>
      </div>
  );
};

export default Login;
