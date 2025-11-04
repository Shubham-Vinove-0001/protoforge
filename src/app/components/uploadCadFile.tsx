"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import withAuth from "@/components/withAuth";
import { validateForm, validateFormField } from "../../../utils/validateForm";
import { toast, ToastContainer } from "react-toastify";
import { useSelector } from 'react-redux';
import { RootState } from '@/store/index';

interface NewProjectProps {
  togel: boolean;
  setTogel: React.Dispatch<React.SetStateAction<boolean>>;
}

const UploadCadFile: React.FC<NewProjectProps> = ({ togel, setTogel }) => {


    const { recentProject } = useSelector((state: RootState) => state.otherAPIs);


    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [totalFileSize, setTotalFileSize]= useState(0);
    const [currentProject, setCurrentProject]= useState<any>({})

    const rules = 'project_files_data';
    
    const [fileDetails, setFileDetails] = useState<
        {
        name: string;
        process: string;
        material: string;
        finishing: string;
        quantity: string;
        }[]
    >([]);

    useEffect(()=>{
        if(recentProject){
            setCurrentProject(recentProject)
        }
    },[recentProject])
 
  const formatFileSize = (size: number) => {
    if (size < 1024) return `${size} B`;
    else if (size < 1048576) return `${(size / 1024).toFixed(1)} KB`;
    else return `${(size / 1048576).toFixed(1)} MB`;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files || [];
    let size= totalFileSize
    
    size = size + files[0].size
    
    if (size > 150 * 1024 * 1024) { 
        toast.warning(`Seledcted file is greater then 150 MB!`);
        return;
    }

    setTotalFileSize(size)
    
    if ((selectedFiles.length) < 25 && files) {
      const fileArray = Array.from(files);

     
      const uniqueFiles = fileArray.filter(
        (f) => !selectedFiles.some((sf) => sf.name === f.name)
      );

     
      setSelectedFiles((prev) => [...prev, ...uniqueFiles]);

     
      const newDetails = uniqueFiles.map((f) => ({
        name: f.name,
        process: "",
        material: "",
        finishing: "",
        quantity: "",
      }));

      setFileDetails((prev) => [...prev, ...newDetails]);
    }else{
        toast.warning("You are allowed to upload 25 file in total")
    }
  };

  useEffect(()=>{
    if(totalFileSize){
        if (totalFileSize > 150 * 1024 * 1024) { 
            toast.error(`Total file size should be less then equal to 150 MB.`);
            return;
        }
    }
  },[totalFileSize])
  
  const handleRemoveFile = (fileName: string) => {
    setSelectedFiles((prev) => prev.filter((file) => file.name !== fileName));
    setFileDetails((prev) => prev.filter((d) => d.name !== fileName));
  };
  
  const handleFileInputChange = (
    fileName: string,
    field: string,
    value: string
  ) => {
    setFileDetails((prev) =>
      prev.map((f) =>
        f.name === fileName ? { ...f, [field]: value } : f
      )
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fileDetails.forEach((data:any, index:number)=>{
        const validationErrors = validateForm(data, rules);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            Object.values(validationErrors).forEach((msg:any) => toast.error(msg));
            return;
        }
    })
    
    const submissionData = selectedFiles.map((file) => {
      const details = fileDetails.find((d) => d.name === file.name);
      return {
        fileName: file.name,
        size: formatFileSize(file.size),
        ...details,
      };
    });

    console.log("📦 Submitted Data:", submissionData);
  };

const handleDivClick = () => fileInputRef.current?.click();

    return (
        <div className="w-full min-h-screen bg-gray-50 flex justify-center items-start py-10 px-4 md:px-10">
            <div className="w-full max-w-5xl bg-white shadow-sm rounded-2xl p-8 md:p-10">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Upload CAD Files</h1>
                    <p className="text-gray-500 mt-2">
                        Upload up to 25 files (max 150 MB total) • Supported: STL, DXF, STEP, IGES
                    </p>
                </div>

                {
                    currentProject
                    ?
                    <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full">
                
                        <div className="bg-blue-50 rounded-md p-5 sm:p-6 md:p-8 w-full">
                            <div className="mb-4">
                                <h2 className="text-lg font-semibold text-gray-800">
                                    {currentProject.title}
                                </h2>
                                <p className="text-sm text-gray-600 mt-1">
                                    {selectedFiles.length} / 25 files •{" "}
                                    {(
                                    selectedFiles.reduce((acc, f) => acc + f.size, 0) / 1048576
                                    ).toFixed(2)}{" "}
                                    / 150 MB
                                </p>
                            </div>

                            
                            <div
                                onClick={handleDivClick}
                                className="border-2 border-dashed border-blue-300 bg-white/40 rounded-md flex flex-col justify-center items-center text-center py-14 sm:py-16 cursor-pointer hover:bg-blue-100/50 transition"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-10 w-10 text-gray-500 mb-3"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="1.5"
                                    d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2m-4-4l-4-4m0 0l-4 4m4-4v12"
                                    />
                                </svg>
                                <p className="text-gray-700 text-sm max-w-md">
                                    Click to browse or drag & drop your files
                                </p>
                                <input
                                    type="file"
                                    multiple
                                    ref={fileInputRef}
                                    onChange={handleFileChange}
                                    className="hidden"
                                    accept=".stl,.dxf,.step,.iges"
                                />
                            </div>

                            
                            {selectedFiles.length > 0 && (
                                <div className="mt-6 space-y-3 w-full">
                                    {selectedFiles.map((file, index) => (
                                        <div
                                            key={index}
                                            className="flex justify-between items-center bg-white border border-gray-200 rounded-md px-4 py-2 text-sm text-gray-700"
                                        >
                                            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                                                <p className="font-medium">{file.name}</p>
                                                <p className="text-gray-500 text-xs">
                                                    {formatFileSize(file.size)}
                                                </p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveFile(file.name)}
                                                className="text-gray-900 hover:text-red-600 text-sm font-medium transition"
                                            >
                                            Remove
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                        
                        {selectedFiles.length > 0 && (
                            <div className="w-full bg-white shadow-sm rounded-2xl p-5 sm:p-8 md:p-10">
                                <p className="text-xl font-bold text-gray-900">File Specification</p>
                                <p className="text-gray-500 text-sm">
                                    Configure machining details for each file
                                </p>

                                <div className="mt-6 space-y-8">
                                    {selectedFiles.map((file) => {
                                        const details = fileDetails.find((d) => d.name === file.name);

                                        return (
                                            <div key={file.name} className="space-y-4">
                                            
                                                <div className="flex items-center gap-3">
                                                    <Image
                                                        src="/images/file.png"
                                                        alt="ProtoForge Logo"
                                                        width={30}
                                                        height={30}
                                                        className="object-contain"
                                                    />
                                                    <div className="flex flex-col">
                                                        <p className="font-medium">{file.name}</p>
                                                        <p className="text-gray-500 text-xs">
                                                            {formatFileSize(file.size)}
                                                        </p>
                                                    </div>
                                                </div>

                                            
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                                                    <div className="flex flex-col">
                                                        <label className="text-gray-800 font-medium mb-2">
                                                            Machining Process <span className="text-gray-900">*</span>
                                                        </label>
                                                        <input
                                                            type="text"
                                                            placeholder="e.g. CNC Milling"
                                                            className="w-full bg-gray-100 text-gray-700 text-sm rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black focus:bg-white"
                                                            value={details?.process || ""}
                                                            onChange={(e) =>
                                                                handleFileInputChange(file.name, "process", e.target.value)
                                                            }
                                                        />
                                                    </div>

                                                    <div className="flex flex-col">
                                                        <label className="text-gray-800 font-medium mb-2">
                                                            Material <span className="text-gray-900">*</span>
                                                        </label>
                                                        <input
                                                            type="text"
                                                            placeholder="e.g. Stainless Steel"
                                                            className="w-full bg-gray-100 text-gray-700 text-sm rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black focus:bg-white"
                                                            value={details?.material || ""}
                                                            onChange={(e) =>
                                                            handleFileInputChange(file.name, "material", e.target.value)
                                                            }
                                                        />
                                                    </div>

                                                    <div className="flex flex-col">
                                                        <label className="text-gray-800 font-medium mb-2">
                                                            Finishing <span className="text-gray-900">*</span>
                                                        </label>
                                                        <input
                                                            type="text"
                                                            placeholder="e.g. Anodized"
                                                            className="w-full bg-gray-100 text-gray-700 text-sm rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black focus:bg-white"
                                                            value={details?.finishing || ""}
                                                            onChange={(e) =>
                                                            handleFileInputChange(file.name, "finishing", e.target.value)
                                                            }
                                                        />
                                                    </div>

                                                    <div className="flex flex-col">
                                                        <label className="text-gray-800 font-medium mb-2">
                                                            Required Quantity <span className="text-gray-900">*</span>
                                                        </label>
                                                        <input
                                                            type="number"
                                                            placeholder="e.g. 50"
                                                            className="w-full bg-gray-100 text-gray-700 text-sm rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black focus:bg-white no-spinner"
                                                            value={details?.quantity || ""}
                                                            onChange={(e) => handleFileInputChange(file.name, "quantity", e.target.value)}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        <div className="flex flex-col sm:flex-row justify-end gap-4 pt-8">
                            <button
                                type="submit"
                                disabled={selectedFiles.length > 0 ? false : true}
                                className={`${selectedFiles.length == 0?'bg-gray-400 hover:bg-gray-600':'bg-gray-800 hover:bg-gray-900'}w-full sm:w-auto  text-white font-medium px-8 py-2.5 rounded-md transition`}
                            >
                                Submit
                            </button>
                            <button
                                type="button"
                                onClick={() => setTogel(false)}
                                className="w-full sm:w-auto border border-gray-300 text-gray-700 font-medium px-8 py-2.5 rounded-md hover:bg-gray-100 transition"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                    :
                    ''
                }
            </div>
        </div>
    );
};

export default withAuth(UploadCadFile);
