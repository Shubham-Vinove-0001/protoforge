'use client'
import React from 'react'
import Image from 'next/image'
import { useState } from "react"
import { useRouter } from "next/navigation"
import { validateForm, validateFormField } from "../../../utils/validateForm";
import { toast, ToastContainer } from "react-toastify";
import { registerUsers } from "../store/slices/loginRegister";
import { useAppDispatch, RootState } from "../store/index";

const SignupPage = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const [fullName, setFullName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("");
  const [termsAndCondition, setTermsAndCondition] = useState(false);
  const [password, setPassword] = useState("")
  const [companyName, setCompanyName] = useState("")
  const [billingAddress, setBillingAddress] = useState("")
  const [termsChecked, setTermsChecked] = useState("")
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const rules = 'registration';

  const handleInputChange = (fieldName: string, value: string) => {
      if (fieldName === "fullName") setFullName(value);
      if (fieldName === "phone") setPhone(value);
      if (fieldName === "companyName") setCompanyName(value);
      if (fieldName === "billingAddress") setBillingAddress(value);
      if (fieldName === "email") setEmail(value);
      if (fieldName === "password") setPassword(value);
  
      const error = validateFormField(fieldName, value, rules);
      setErrors((prev) => ({
        ...prev,
        [fieldName]: error,
      }));
    };

    const formData = { fullName, email, phone, companyName, billingAddress, password  };

    const submitForm = (e: React.FormEvent) => {
        e.preventDefault();
        const validationErrors = validateForm(formData, rules);
        if (Object.keys(validationErrors).length > 0) {
          setErrors(validationErrors);
          Object.values(validationErrors).forEach((msg:any) => toast.error(msg));
          return;
        }
        
        setErrors({}); 
        if(termsAndCondition == false){
          return setTermsChecked("Please check Terms and Condition to proceed.");
        }else{
          setTermsChecked("")
          dispatch(registerUsers(formData))
          .unwrap()
          .then((res: any) => {
            if (res?.success) {
              // const userDetails= {
              //   referal: res?.data.referal,
              //   userId: res?.data.userId,
              //   phone: res?.data.phone,
              //   dob: res?.data.dob,
              //   gender: res?.data.gender,
              //   address: res?.data.address,
              //   city: res?.data.city,
              //   password: res?.data.password,
              //   country: res?.data.country,
              //   name:res?.data.name,
              //   email:res?.data.email,
              //   role: res?.data.role,
              //   created:res?.data.createdAt,
              //   updated:res?.data.updatedAt
              // }
            
              // Cookies.set("userData", JSON.stringify(userDetails));
    
              
              // router.replace("/dashboard");
              // setTimeout(() => {
              //   toast.success(res?.message);
              //   FormReset()
              // }, 2000);
            } else {
              toast.error(res?.message);
            }
          })
          .catch((err: any) => {
            console.error("❌ Error submitting form:", err);
          });
        }
      };
    const FormReset = () => {
      setFullName('')
      setPhone('')
      setEmail('')
      setTermsAndCondition(false)
      setPassword('')
      setCompanyName('')
      setBillingAddress('')
      setTermsChecked('')
    };

  return (
    <div className="flex items-center justify-center min-h-screen bg-linear-to-b from-gray-100 to-white p-14">
      <div className="bg-white shadow-2xl rounded-md w-full max-w-xl p-10 ">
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
          <p className="text-gray-700 text-3xl   font-semibold mt-3">Create Your Account</p>
          <p className="text-gray-500 text-sm">
            Fill in your details to get started with hardware prototyping
          </p>
        </div>
        
        <form className="space-y-5" onSubmit={submitForm} noValidate>
          <div>
            <label className="block text-gray-700 font-medium mb-1" htmlFor="name">
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              placeholder="Enter Name"
              value={fullName}
              onChange={(e) => handleInputChange("fullName", e.target.value)}
              className="w-full px-3 py-2 bg-gray-100 rounded-md focus:outline-none focus:ring-2"
            />
            {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
          </div>
          
          <div>
            <label className="block text-gray-700 font-medium mb-1" htmlFor="email">
              Email *
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              placeholder="Enter Email"
              className="w-full px-3 py-2 bg-gray-100 rounded-md focus:outline-none focus:ring-2"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>
          
          <div>
            <label className="block text-gray-700 font-medium mb-1" htmlFor="mobile">
              Mobile Number *
            </label>
            <input
              type="tel"
              id="mobile"
              placeholder="Enter Phone Number"
              value={phone}
              onChange={(e) => handleInputChange("phone", e.target.value)}
              className="w-full px-3 py-2 bg-gray-100 rounded-md focus:outline-none focus:ring-2"
            />
            {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
          </div>
          
          <div>
            <label className="block text-gray-700 font-medium mb-1" htmlFor="password">
              Password *
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => handleInputChange("password", e.target.value)}
              placeholder="Minimum 8 characters"
              className="w-full px-3 py-2 bg-gray-100 rounded-md focus:outline-none focus:ring-2"
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
          </div>
          
          <div>
            <label className="block text-gray-700 font-medium mb-1" htmlFor="company">
              Company Name *
            </label>
            <input
              type="text"
              id="company"
              value={companyName}
              onChange={(e) => handleInputChange("companyName", e.target.value)}
              placeholder="Enter Company Name"
              className="w-full px-3 py-2 bg-gray-100 rounded-md focus:outline-none focus:ring-2"
            />
            {errors.companyName && <p className="text-red-500 text-sm mt-1">{errors.companyName}</p>}
          </div>
          
          <div>
            <label className="block text-gray-700 font-medium mb-1" htmlFor="billing">
              Billing Address *
            </label>
            <input
              type="text"
              id="billing"
              value={billingAddress}
              onChange={(e) => handleInputChange("billingAddress", e.target.value)}
              placeholder="Billing Address"
              className="w-full px-3 py-2 bg-gray-100 rounded-md focus:outline-none focus:ring-2"
            />
            {errors.billingAddress && <p className="text-red-500 text-sm mt-1">{errors.billingAddress}</p>}
          </div>
          
          <div className="flex items-start">
            <input
              type="checkbox"
              id="terms"
              onClick={()=>{
                setTermsAndCondition(!termsAndCondition)
                if(!termsAndCondition){
                  setTermsChecked('')
                }
              }}
              className="mt-1 mr-3 scale-180 accent-blue-600 cursor-pointer"
            />
            <label htmlFor="terms" className="text-sm text-gray-600">
              I agree to the Terms of Use and Privacy Policy
            </label>
          </div>
          <div className="flex items-start">
              {
              termsChecked != ''
              ?
              <p className="text-red-500 text-sm mt-1">{termsChecked}</p>
              :
              ''
            }
          </div>
          
          <button
            type="submit"
            className="w-full bg-gray-900 hover:bg-gray-600 text-white py-2 rounded-md font-medium transition"
          >
            Sign Up
          </button>
        </form>
        
        <div className="text-center text-sm mt-4">
          <span className="text-gray-600">Already have an account? </span>
          <a href="/login" className="text-gray-600 font-bold hover:underline">
            Log In
          </a>
        </div>
      </div>
    </div>
  )
}

export default SignupPage
