"use client" 

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import NavBar from "@/components/navBar";
import Dashboard from "@/components/dashboard";


const DashboardPage = () => {
  const router = useRouter();
  
  return (
    <div className="w-full min-h-screen bg-linear-to-r from-[#f8fafc] to-[#f1f5f9] shadow-sm">
      <NavBar />
      <Dashboard />
    </div>
  );
};

export default DashboardPage;
