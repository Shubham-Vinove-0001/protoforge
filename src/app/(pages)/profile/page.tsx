import React from 'react'
import NavBar from "@/components/navBar";
import UserProfileDetails from '@/components/userProfileDetails';
import { ToastContainer, toast } from 'react-toastify';

const page = () => {
  return (
    <div className="w-full min-h-screen bg-gray-50">
      <ToastContainer />
      <NavBar />
      <UserProfileDetails />
    </div>
  )
}

export default page
