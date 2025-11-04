"use client";
import React, { useState } from "react";
import { FiCalendar, FiClock, FiFileText, FiDownload } from "react-icons/fi";
import PreviewDoc from "./previewDoc";
import Image from "next/image";

const ProjectDetails = () => {
  const [previewDoc, setPreviewDock] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-gray-100 w-full p-4 sm:p-6 lg:p-10">
      {!previewDoc ? (
        <div className="bg-white rounded-2xl shadow-sm p-4 sm:p-8 lg:p-10 space-y-8">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900">
                  Aluminum Housing Prototype
                </h1>

                <span className="flex items-center gap-2 bg-blue-500 text-white text-sm font-medium px-4 py-1 rounded-xl self-start sm:self-auto">
                  <img
                    src="/images/square-icon.png"
                    alt="quote icon"
                    className="w-5 h-5"
                  />
                  Quote
                </span>
              </div>
              <p className="text-gray-500 text-sm mt-1">Project ID: PRJ-0001</p>
            </div>
          </div>

          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 bg-blue-50 p-5 rounded-2xl">
              <div className="bg-blue-200 rounded-full p-3 shadow-sm">
                <FiCalendar className="text-blue-500 text-2xl" />
              </div>
              <div>
                <p className="text-gray-500 font-semibold text-sm">
                  Submission Date
                </p>
                <p className="text-gray-900 font-semibold">2024-01-15</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-blue-50 p-5 rounded-2xl">
              <div className="bg-green-200 rounded-full p-3 shadow-sm">
                <FiClock className="text-green-900 text-2xl" />
              </div>
              <div>
                <p className="text-gray-500 font-semibold text-sm">
                  Target Delivery
                </p>
                <p className="text-gray-900 font-semibold">2024-02-15</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-blue-50 p-5 rounded-2xl">
              <div className="bg-red-200 rounded-full p-3 shadow-sm">
                <FiFileText className="text-red-500 text-2xl" />
              </div>
              <div>
                <p className="text-gray-500 font-semibold text-sm">Priority</p>
                <p className="text-gray-900 font-semibold">High</p>
              </div>
            </div>
          </div>

          
          <div className="bg-gray-100 hover:bg-gray-200 p-6 sm:p-8 rounded-xl">
            <p className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-2">
              Project Description
            </p>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Custom aluminum housing for electronic device prototype
            </p>
          </div>

          
          <div className="bg-gray-100 rounded-xl p-6 sm:p-8">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
              CAD Files (3)
            </h2>
            <p className="text-gray-500 text-sm mb-4">
              Uploaded design files with specifications
            </p>

            <div className="space-y-3">
              {["housing_top.stl", "housing_top.stl", "bracket.step"].map(
                (file, index) => (
                  <div
                    key={index}
                    className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 transition rounded-xl p-4 bg-white"
                  >
                    
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-400 flex items-center justify-center rounded-full w-12 h-12">
                        <Image
                          src="/images/wallet.png"
                          alt="ProtoForge Logo"
                          width={30}
                          height={30}
                          className="object-contain"
                        />
                      </div>
                      <div>
                        <p className="text-gray-900 font-medium">{file}</p>
                        <p className="text-gray-500 text-sm">
                          2.4 MB • CNC Machining • Aluminum 6061
                        </p>
                      </div>
                    </div>

                    
                    <button
                      className="w-full sm:w-auto font-medium text-gray-700 hover:text-white hover:bg-gray-900 p-2 rounded-xl flex items-center gap-2 justify-center transition"
                      onClick={() => setPreviewDock(true)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="w-5 h-5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.64 0 8.577 3.01 9.964 7.183a1.012 1.012 0 010 .639C20.577 16.49 16.64 19.5 12 19.5c-4.64 0-8.577-3.01-9.964-7.178z"
                        />
                        <circle
                          cx="12"
                          cy="12"
                          r="3"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                      </svg>
                      <span className="text-sm sm:text-base">Preview</span>
                    </button>
                  </div>
                )
              )}
            </div>
          </div>

          
          <div className="bg-gray-100 hover:bg-gray-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
                Quote Details
              </h2>
              <p className="text-gray-500 text-sm">
                Review pricing and terms before approval
              </p>
            </div>

            
            <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 pt-4">
                <div className="border-b sm:border-b-0 sm:border-r-2 border-[#dcdcdc] pb-3 sm:pb-0 sm:pr-4">
                    <p className="text-gray-500 text-sm mb-1">Total Cost</p>
                    <p className="text-2xl font-bold text-gray-900">$1,245.00</p>
                </div>

                <div className="sm:pl-4">
                    <p className="text-gray-500 text-sm mb-1">Lead Time</p>
                    <p className="text-lg sm:text-xl font-semibold text-gray-900">
                    10–12 business days
                    </p>
                </div>
            </div>

            <div className="bg-white border rounded-lg p-4">
              <div className="flex items-start gap-2">
                <FiFileText className="text-blue-600 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-800 text-sm">
                    Terms & Conditions
                  </p>
                  <p className="text-gray-500 text-sm mt-1">
                    Payment due upon approval. 50% deposit required for orders
                    over $1000.
                  </p>
                </div>
              </div>
            </div>

            
            <div className="flex flex-col sm:flex-row justify-end gap-3">
              <button className="w-full sm:w-auto bg-black text-white px-6 py-2 rounded-lg flex items-center justify-center gap-2 text-sm font-medium hover:bg-gray-800 transition">
                <FiDownload /> Download
              </button>
              <button className="w-full sm:w-auto border border-gray-300 text-gray-800 px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition">
                Approve Quote
              </button>
            </div>
          </div>
        </div>
      ) : (
        <PreviewDoc setPreview={setPreviewDock} />
      )}
    </div>
  );
};

export default ProjectDetails;
