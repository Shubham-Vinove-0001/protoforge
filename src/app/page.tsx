"use client";

import Image from "next/image";
import Header from "./components/header";
import HomePage from "./home/page";
import Signin from "./login/page";
import Signup from "./signup/page";
import { usePathname } from "next/navigation";

export default function Home() {
  const pathname = usePathname();

  const renderContent = () => {
    switch (pathname) {
      case "/login":
        return <Signin />;
      case "/signup":
        return <Signup />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="w-full min-h-screen bg-linear-to-r  from-[#f8fafc] to-[#f1f5f9] shadow-sm">
      <main className="w-full">{renderContent()}</main>
    </div>
  );
}
