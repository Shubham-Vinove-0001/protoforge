"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ToastContainer, toast } from 'react-toastify';

const HomePage = () => {
  return (
    <main className="bg-gray-50 text-gray-900 overflow-x-hidden">
      <ToastContainer />
      <section
        className="relative flex flex-col items-center justify-center min-h-[90vh] md:min-h-screen text-center px-6 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/homebanner.jpeg')",
        }}
      >
        
        <div className="absolute top-6 right-6 flex items-center gap-4 z-20">
          <Link
            href="/signup"
            className="font-poppins  px-8 py-3 border-2 border-white text-white font-bold rounded-md bg-transparent hover:bg-white hover:text-black transition-all duration-300"
          >
            Sign Up
          </Link>
          <Link
            href="/login"
            className="px-8 py-3 bg-white text-gray-900 hover:border-2 font-semibold rounded-md shadow hover:bg-transparent hover:text-white transition-all duration-300"
          >
            Log in
          </Link>
        </div>


        <div className="relative z-10 max-w-3xl mx-auto w-full">
          
          <div className="flex  justify-center mb-6">
            <div className=" p-3 bg-white rounded-xl">
              <Image
                src="/images/darkLogo.png"
                alt="Chip Icon"
                width={60}
                height={60}
                className="object-contain "
              />
            </div>
          </div>
          
          <h1 className="text-4xl  sm:text-5xl md:text-6xl font-extrabold leading-tight text-white">
            Transform Your Hardware <br className="hidden sm:block" />
            Ideas Into <span className="text-yellow-400">Reality</span>
          </h1>
          
          <p className="mt-4 text-white font-extrabold text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            The ultimate platform for hardware prototyping and innovation. Design,
            build, and launch your next breakthrough product.
          </p>
          
          <div className="mt-8">
            <Link
              href="/signup"
              className="inline-block px-8 py-3 bg-white text-gray-900 font-semibold rounded-md shadow transition-all text-sm sm:text-base"
            >
              Get Started
            </Link>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8 mt-8 text-xs sm:text-sm text-gray-300">
            <div className="flex items-center gap-2">
              <span>🔒</span> Secure Platform
            </div>
            <div className="flex items-center gap-2">
              ⚡ Lightning Fast
            </div>
            <div className="flex items-center gap-2">
              🧩 10,000+ Components
            </div>
          </div>
        </div>
      </section>

      
      <section className="py-16 sm:py-20  bg-gray-100 text-center px-6">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">
          Everything You Need to Build
        </h2>
        <p className="text-gray-500 text-sm sm:text-base mb-12 max-w-2xl mx-auto">
          Powerful tools and features designed for hardware engineers and makers
        </p>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          
          <div className="p-6 rounded-xl bg-yellow-50 hover:shadow-lg transition-all text-left">
            <div className="flex items-center justify-center w-12 h-12 bg-[#8b5a05] rounded-lg mb-4">
              <Image
                src="/images/logo.png"
                alt="Smart Design Tools"
                width={30}
                height={30}
                className="invert brightness-0"
              />
            </div>
              <h3 className="font-bold mb-2">Smart Design Tools</h3>
            <p className="text-gray-600 text-sm sm:text-base">
              Advanced prototyping tools for circuit design and hardware development
            </p>
          </div>


          <div className="p-6 rounded-xl bg-sky-50 hover:shadow-lg transition-all text-left">
            <div className="flex items-center justify-center w-12 h-12 bg-[#254c98] rounded-lg mb-4">
              <Image
                src="/images/thunderlight.jpg"
                alt="Rapid Iteration"
                width={30}
                height={30}
                className="invert brightness-0"
              />
            </div>
            <h3 className="font-bold mb-2">Rapid Iteration</h3>
            <p className="text-gray-600 text-sm sm:text-base">
              Test and iterate your designs faster with real-time feedback
            </p>
          </div>
          
          <div className="p-6 rounded-xl bg-pink-50 hover:shadow-lg transition-all text-left">
            <div className="flex items-center justify-center w-12 h-12 bg-[#ae2791] rounded-lg mb-4">
              <Image
                src="/images/ligrary.png"
                alt="Component Library"
                width={30}
                height={30}
                className="invert brightness-0"
              />
            </div>
            <h3 className="font-bold mb-2">Component Library</h3>
            <p className="text-gray-600 text-sm sm:text-base">
              Access thousands of pre-built components and modules
            </p>
          </div>
          
          <div className="p-6 rounded-xl bg-orange-200 hover:shadow-lg transition-all text-left">
            <div className="flex items-center justify-center w-12 h-12 bg-[#954311] rounded-lg mb-4">
              <Image
                src="/images/secure.png"
                alt="Secure & Reliable"
                width={30}
                height={30}
                className="invert brightness-0"
              />
            </div>
            <h3 className="font-bold mb-2">Secure & Reliable</h3>
            <p className="text-gray-600 text-sm sm:text-base">
              Enterprise-grade security for your intellectual property
            </p>
          </div>
        </div>
      </section>

      
      <section className="py-16 sm:py-20 text-center bg-white px-6">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4">
          Ready to Start Prototyping?
        </h2>
        <p className="text-gray-500 mb-8 text-sm sm:text-base">
          Join thousands of engineers and makers building the future
        </p>
        <Link
          href="/signup"
          className="px-8 py-3 bg-black text-white rounded-md font-semibold hover:bg-yellow-400 hover:text-black transition-all text-sm sm:text-base"
        >
          Create Your Free Account
        </Link>
      </section>
    </main>
  );
};

export default HomePage;
