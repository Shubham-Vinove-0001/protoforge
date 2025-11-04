"use client";
import React, { useEffect, useState } from "react";
import { validateForm, validateFormField } from "../../../utils/validateForm";
import { toast, ToastContainer } from "react-toastify";
import Link from "next/link";
import { useSelector } from "react-redux";
import { updateUserProfile } from "@/store/slices/otherAppFunctions";
import { RootState, useAppDispatch, useAppSelector } from "@/store/index";
import withAuth from "@/components/withAuth";

const UserProfileDetails = () => {
    
    const { value: list, loading, error, loginUsersDetails } = useSelector(
        (state: RootState) => state.callAPIs
    );

    const [fullName, setFullName] = useState("")
    const [phone, setPhone] = useState("")
    const [email, setEmail] = useState("");
    const [shippingAddress, setShippingAddress] = useState("");
    const [companyName, setCompanyName] = useState("")
    const [billingAddress, setBillingAddress] = useState("")
    const [companyAddress, setCompanyAddress] = useState("")
    const [loginUserDetails, setLoginUserDeatils] = useState<any>({})
    
    const formData:any = { fullName, phone, companyName, billingAddress, email, shippingAddress, companyAddress };

    
    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    const rules = 'updateUser';
    const dispatch = useAppDispatch()

    useEffect(()=>{
        if(loginUsersDetails){
            formData.email= loginUserDetails?.email
            setLoginUserDeatils(loginUsersDetails)
        }
    },[loginUsersDetails])
    
    const handleInputChange = (fieldName: string, value: string) => {
        if (fieldName === "fullName") setFullName(value);
        if (fieldName === "phone") setPhone(value);
        if (fieldName === "companyName") setCompanyName(value);
        if (fieldName === "companyAddress") setCompanyAddress(value);
        if (fieldName === "billingAddress") setBillingAddress(value);
        if (fieldName === "shippingAddress") setShippingAddress(value);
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

        const payload = {
            fullName,
            phone,
            companyName,
            billingAddress,
            email,
            companyAddress,
            shippingAddress
        };

        dispatch(updateUserProfile(payload))
            .unwrap()
            .then((res: any) => {
            if (res?.success) {
                console.log("profile update response")
            } else {
                toast.error(res?.message);
            }
        }).catch((err: any) => {
            console.error("Error submitting form:", err);
        });
    };
    return (
        <div className="min-h-screen bg-gray-100 w-full p-10">
            <div className="shadow-sm w-fill bg-white rounded-2xl p-10">
                
                <div className="mb-8 flex flex-col items-center sm:items-start text-center sm:text-left">
                    <h1 className="text-3xl font-bold text-gray-900">Profile Settings</h1>
                    <p className="text-gray-500 text-sm mt-1">
                        Manage your account information and company details
                    </p>
                </div>

                <form className="space-y-5" onSubmit={submitForm} noValidate>
                    <div className="bg-gray-100 p-6 rounded-xl mb-8">
                        <div className="mb-8 flex flex-col items-center sm:items-start text-center sm:text-left">
                            <h2 className="text-xl font-semibold text-gray-800 mb-1">
                                Personal Information
                            </h2>
                            <p className="text-gray-500 text-sm mb-5">
                                Your basic account details
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="flex flex-col items-center sm:items-start text-center sm:text-left md:col-span-2 w-full">
                                <label className="text-sm font-medium mb-1">Full Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter Name"
                                    className="bg-white rounded-lg px-4 py-2 w-full text-center sm:text-left text-sm sm:text-base focus:ring-2 focus:ring-black focus:outline-none"
                                    value={fullName}
                                    onChange={(e) => handleInputChange("fullName", e.target.value)}
                                />
                                {errors.fullName && <p className="text-red-400 text-sm mt-1">{errors.fullName}</p>}
                            </div>

                            <div className="flex flex-col items-center sm:items-start text-center sm:text-left md:col-span-2">
                                <label className="text-sm font-medium mb-1">Mobile Number</label>
                                <input
                                    type="tel"
                                    placeholder="Enter Mobile Number"
                                   className="bg-white rounded-lg px-4 py-2 w-full text-center sm:text-left text-sm sm:text-base focus:ring-2 focus:ring-black focus:outline-none"
                                    value={phone}
                                    onChange={(e) => handleInputChange("phone", e.target.value)}
                                />
                                {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone}</p>}
                            </div>
                            <div className="flex flex-col items-center sm:items-start text-center sm:text-left md:col-span-2">
                                <label className="text-sm font-medium mb-1">
                                    Email ID (Cannot be changed)
                                </label>
                                <p className=" bg-white rounded-lg px-4 py-2 focus:ring-2 focus:ring-black text-center sm:text-left focus:outline-none w-full  cursor-not-allowed" >
                                    {loginUserDetails?.email||'-'}
                                </p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-gray-100 p-6 rounded-xl">
                        <div className="mb-8 flex flex-col items-center sm:items-start text-center sm:text-left">
                            <h2 className="text-xl font-semibold text-gray-800 mb-1">
                                Company Details
                            </h2>
                            <p className="text-gray-500 text-sm mb-5">
                                Information about your organization (Required for shipping)
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="flex flex-col items-center sm:items-start text-center sm:text-left md:col-span-2">
                                <label className="text-sm font-medium mb-1">
                                    Company Name <span className="text-dark">*</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Enter Name"
                                   className="bg-white rounded-lg px-4 py-2 w-full text-center sm:text-left text-sm sm:text-base focus:ring-2 focus:ring-black focus:outline-none"
                                    value={companyName}
                                    onChange={(e) => handleInputChange("companyName", e.target.value)}
                                />
                                {errors.companyName && (
                                    <p className="text-red-400 text-sm mt-1">{errors.companyName}</p>
                                )}
                            </div>
                            
                            <div className="flex flex-col items-center sm:items-start text-center sm:text-left md:col-span-2">
                                <label className="text-sm font-medium mb-1">
                                    Company Address <span className="text-dark">*</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Enter Company Address"
                                   className="bg-white rounded-lg px-4 py-2 w-full text-center sm:text-left text-sm sm:text-base focus:ring-2 focus:ring-black focus:outline-none"
                                    value={companyAddress}
                                    onChange={(e) => handleInputChange("companyAddress", e.target.value)}
                                />
                                {errors.companyAddress && (
                                    <p className="text-red-400 text-sm mt-1">{errors.companyAddress}</p>
                                )}
                            </div>
                            
                            <div className="flex flex-col items-center sm:items-start text-center sm:text-left md:col-span-2">
                                <label className="text-sm font-medium mb-1">
                                    Billing Address <span className="text-dark">*</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Enter Billing Address"
                                   className="bg-white rounded-lg px-4 py-2 w-full text-center sm:text-left text-sm sm:text-base focus:ring-2 focus:ring-black focus:outline-none"
                                    value={billingAddress}
                                    onChange={(e) => handleInputChange("billingAddress", e.target.value)}
                                />
                                {errors.billingAddress && (
                                    <p className="text-red-400 text-sm mt-1">{errors.billingAddress}</p>
                                )}
                            </div>

                            <div className="flex flex-col items-center sm:items-start text-center sm:text-left md:col-span-2">
                                <label className="text-sm font-medium mb-1">
                                    Shipping Address (Optional - Company address will be used if left blank)
                                </label>
                                <input
                                    type="text"
                                    placeholder="Leave Blank To Use Company Address"
                                   className="bg-white rounded-lg px-4 py-2 w-full text-center sm:text-left text-sm sm:text-base focus:ring-2 focus:ring-black focus:outline-none"
                                    value={shippingAddress}
                                    onChange={(e) => handleInputChange("shippingAddress", e.target.value)}
                                />
                                {errors.shippingAddress && (
                                    <p className="text-red-400 text-sm mt-1">{errors.shippingAddress}</p>
                                )}
                            </div>

                        </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row justify-end items-center gap-4 mt-10">
                        <button className="w-full sm:w-auto bg-black text-white font-medium px-6 py-2 rounded-lg hover:bg-gray-800 transition">
                            Save Changes
                        </button>
                        <Link 
                            href="/dashboard"
                            className="w-full sm:w-auto border text-center border-gray-300 text-gray-700 font-medium px-6 py-2 rounded-lg hover:bg-gray-100 transition"
                        >
                            Cancel
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default withAuth(UserProfileDetails);
