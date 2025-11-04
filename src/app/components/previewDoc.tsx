"use client";
import React, { useEffect, useState } from "react";
import { FiArrowLeft, FiRefreshCw, FiZoomIn, FiZoomOut, FiDownload } from "react-icons/fi";
import Image from "next/image";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { Suspense, useRef } from "react";
import Model from "./Model"; 

interface controlsRef{
  current: any
}

interface current{
  object: any
}

interface PreviewDocProps {
  setPreview: React.Dispatch<React.SetStateAction<boolean>>;
}

const PreviewDoc: React.FC<PreviewDocProps> = ({ setPreview }) => {
  const controlsRef:controlsRef = useRef('');
  const [loading, setLoading]= useState(true)

  useEffect(()=>{
    setTimeout(()=>{
      setLoading(false)
    },1000)
  },[])

  const handleZoomIn = () => {
    if (controlsRef.current as any) {
      controlsRef.current.object.position.z -= 0.5; // move camera closer
    }
  };

  const handleZoomOut = () => {
    if (controlsRef.current) {
      console.log("controlsRef.current.object.position.z===",controlsRef.current.object.position.z)
      controlsRef.current.object.position.z += 0.5; // move camera farther
    }
  };

  const handleReset = () => {
    if (controlsRef.current) {
      controlsRef.current.reset(); // resets rotation and zoom
    }
  };
  return (
    <div className="min-h-screen bg-gray-50 w-full p-4 sm:p-6 ">
      <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-10 space-y-8">

        
        <div className="flex items-center gap-3">
          <button 
            className="p-2 rounded-full hover:bg-gray-100 transition"
            onClick={()=>setPreview(false)}
        >
            <FiArrowLeft className="text-xl text-gray-700" />
          </button>
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900">
              housing_bottom.stl
            </h1>
            <p className="text-sm text-gray-500 mt-1">CAD File Preview</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          
          <div className="bg-gray-50 rounded-xl p-4 sm:p-6 flex flex-col h-full">
            
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="text-2xl font-semibold text-gray-900">3D Model</p>
                <p className="text-sm text-gray-500">
                  Interactive CAD preview (read-only)
                </p>
              </div>
              <div className="flex items-center gap-2 text-gray-600 mb-4">
                <button onClick={handleReset} className="hover:text-black"><FiRefreshCw /></button>
                <button onClick={handleZoomOut} className="hover:text-black"><FiZoomOut /></button>
                <button onClick={handleZoomIn} className="hover:text-black"><FiZoomIn /></button>
              </div>
            </div>
            
            <div className="relative bg-white rounded-lg overflow-hidden border flex-1 max-h-[400px] min-h-[100px] h-1/2">
              {
                loading
                ?
                <div className="flex items-center justify-center h-64 w-full">
                  <Image
                    src="/images/Loading_icon.gif"
                    alt="PDF Icon"
                    width={200}
                    height={200}
                  />
                </div>
                :
                <Canvas camera={{ position: [0, 0, 5] }}>
                  <ambientLight intensity={0.8} />
                  <directionalLight position={[5, 5, 5]} />
                  <Suspense fallback={null}>
                    <Model file={"/files/geeeeeeeeeeee.glb"}/>
                  </Suspense>
                  <OrbitControls ref={controlsRef} enablePan enableZoom enableRotate />
                  <Environment preset="studio" />
                </Canvas>
              }
            </div>
            
            <div className="mt-3 sm:mt-4">
              <h3 className="font-bold text-gray-800 mb-1">Preview Controls</h3>
              <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                <li>Click and drag to rotate the model</li>
                <li>Scroll to zoom in/out</li>
                <li>Right-click and drag to pan</li>
              </ul>
            </div>
          </div>

          
          <div className="bg-gray-50 rounded-xl p-4 sm:p-6 flex flex-col h-full">
            <div className="flex flex-col flex-1">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="text-2xl font-semibold text-gray-900">2D Technical Drawing</p>
                  <p className="text-sm text-gray-500">
                    Attached PDF drawing (read-only)
                  </p>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <button className="hover:text-black"><FiRefreshCw /></button>
                  <button className="hover:text-black"><FiZoomOut /></button>
                  <button className="hover:text-black"><FiZoomIn /></button>
                </div>
              </div>

              <div className="bg-white rounded-lg flex flex-col items-center justify-center flex-1 py-10 sm:py-14">
                <Image
                  src="/images/pdfFileicon.png"
                  alt="PDF Icon"
                  width={100}
                  height={100}
                />
                <p className="text-sm text-gray-700 font-medium mt-2">
                  2D Drawing Preview
                </p>
                <p className="text-xs text-gray-500">PDF Format</p>
              </div>

              <div className="flex justify-center sm:justify-end mt-4">
                <button className="bg-black text-white px-6 py-2 rounded-lg flex items-center justify-center gap-2 text-sm font-medium hover:bg-gray-800 transition">
                  <FiDownload /> Download PPT
                </button>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="text-2xl font-semibold text-gray-900">Drawing Uploaded</p>
                  <p className="text-sm text-gray-500">This is uploaded by client</p>
                </div>
              </div>

              <div className="bg-white rounded-lg flex flex-col items-center justify-center py-10 sm:py-14">
                <Image
                  src="/images/motherborggraph.webp"
                  alt="Drawing Upload"
                  width={100}
                  height={100}
                  className="object-contain"
                />
              </div>

              <div className="flex justify-center sm:justify-end mt-4">
                <button className="bg-black text-white px-6 py-2 rounded-lg flex items-center justify-center gap-2 text-sm font-medium hover:bg-gray-800 transition">
                  <FiDownload /> Download
                </button>
              </div>

            </div>
          </div>
        </div>


        
        <div className="bg-gray-50 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            File Information
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center bg-white border rounded-full px-4 py-1.5 text-sm text-gray-700">
              <span className="font-bold text-gray-900 mr-1">File Format:</span> STL
            </div>
            <div className="flex items-center bg-white border rounded-full px-4 py-1.5 text-sm text-gray-700">
              <span className="font-bold text-gray-900 mr-1">File Size:</span> 2.4 MB
            </div>
            <div className="flex items-center bg-white border rounded-full px-4 py-1.5 text-sm text-gray-700">
              <span className="font-bold text-gray-900 mr-1">Upload Date:</span> 2024-01-15
            </div>
          </div>
        </div>

        
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
          <p className="font-semibold text-gray-800 mb-1">Note:</p>
          <p className="text-sm text-gray-600 leading-relaxed">
            This is a read-only preview of your CAD file. No editing, annotations, or
            collaboration features are available in this MVP version. You can view the
            3D model and associated 2D drawings for verification purposes.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PreviewDoc;
