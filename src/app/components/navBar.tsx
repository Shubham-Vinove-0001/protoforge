"use client";
import React, { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { FiSearch, FiSettings, FiBell, FiLogOut, FiMenu, FiX } from "react-icons/fi";
import { HiChip } from "react-icons/hi";
import { setLogedInUser } from "@/store/slices/loginRegister";
import { RootState, useAppDispatch, useAppSelector } from "@/store/index";

const NavBar = () => {
  const pathname = usePathname();
  const [showSearch, setShowSearch] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const dispatch = useAppDispatch()

  const logOutUser=()=>{
    const userDetails:any= {
      email:"",
    }

    dispatch(setLogedInUser(userDetails))
  }

  const isActive = (path: any) =>
    pathname === path
      ? "text-gray-900 font-semibold underline decoration-gray-900 underline-offset-4"
      : "text-gray-500 hover:text-gray-700";

  return (
    <header className="w-full bg-gray-100 h-20 shadow-sm relative">
     
      <div className="w-full flex items-center justify-between px-6 py-3">
       
        <div className="flex items-center space-x-4">
         
          <div className="bg-gray-300 col-2 rounded-md p-3 flex items-center justify-center">
            <Link href="/dashboard" className={isActive("/dashboard")}>
              <HiChip className="text-gray-800 w-5 h-5" />
            </Link>
          </div>
          <div className="rounded-md p-3 flex items-center justify-center">
            <nav className="hidden text-xl col-1 md:flex items-center space-x-8">
              <Link href="/dashboard" className={isActive("/dashboard")}>
                Dashboard
              </Link>
              <Link href="/projects" className={isActive("/projects")}>
                Projects
              </Link>
              <Link href="/profile" className={isActive("/profile")}>
                Profile
              </Link>
            </nav>
          </div>
        </div>
          
        <div className="hidden md:flex flex-1 justify-center px-6">
          <div className="relative w-full max-w-md">
            <input
              type="text"
              placeholder="Search here"
              className="w-full rounded-xl border h-12 border-gray-300 bg-white text-sm py-2 pl-4 pr-8 text-gray-700 focus:outline-none focus:ring-1 focus:ring-gray-300"
            />
            <FiSearch className="absolute right-3 top-2.5 text-gray-500 w-6 h-6" />
          </div>
        </div>
          
        <div className="flex items-center space-x-3">
         
          <button
            onClick={() => setShowSearch(!showSearch)}
            className="md:hidden text-gray-600 hover:text-gray-800 p-2"
          >
            <FiSearch className="w-10 h-10" />
          </button>
              
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="md:hidden text-gray-600 hover:text-gray-800 p-2"
          >
            {mobileMenu ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
          </button>
              
          <div className="hidden md:flex items-center space-x-2">
            <button
              className="bg-white p-2 rounded-md hover:bg-gray-100 text-gray-600"
              title="Profile Setting"
            >
              <FiSettings className="w-5 h-5" />
            </button>
                   <button
              className="bg-white p-2 rounded-md hover:bg-gray-100 text-gray-600"
              title="Notification!"
            >
              <FiBell className="w-5 h-5" />
            </button>
            <button
              className="bg-black text-white p-2 rounded-md hover:bg-gray-800"
              title="Logout"
              onClick={()=> logOutUser()}
            >
              <FiLogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
      
      {showSearch && (
        <div className="md:hidden px-6 pb-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Search here"
              className="w-full rounded-md border border-gray-300 bg-white text-sm py-2 pl-4 pr-8 text-gray-700 focus:outline-none focus:ring-1 focus:ring-gray-300"
            />
            <FiSearch className="absolute right-3 top-2.5 text-gray-500 w-4 h-4" />
          </div>
        </div>
      )}
      
      {mobileMenu && (
        <nav className="md:hidden bg-white border-t border-gray-200 px-6 pb-4 space-y-3 shadow-sm">
          <Link
            href="/dashboard"
            className={`${isActive("/dashboard")} block`}
            onClick={() => setMobileMenu(false)}
          >
            Dashboard
          </Link>
          <Link
            href="/projects"
            className={`${isActive("/projects")} block`}
            onClick={() => setMobileMenu(false)}
          >
            Projects
          </Link>
          <Link
            href="/profile"
            className={`${isActive("/profile")} block`}
            onClick={() => setMobileMenu(false)}
          >
            Profile
          </Link>
        </nav>
      )}
    </header>
  );
};

export default NavBar;
