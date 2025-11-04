import React from "react";
import Image from "next/image";

const Header = () => {
  return (
    <header className="w-full bg-linear-to-r from-[#f8fafc] to-[#f1f5f9] shadow-sm">
        <div className="flex items-center space-x-2">
          <div className="flex items-center justify-center p-2 rounded-md">
            <Image
              src={'/images/logo.png'}
              alt="ProtoForge Logo"
              width={40}
              height={40}
              className="object-contain"
            />
          </div>
          <span className="text-xl md:text-2xl font-bold text-gray-800">
            ProtoForge
          </span>
        </div>
    </header>
  );
};

export default Header;
