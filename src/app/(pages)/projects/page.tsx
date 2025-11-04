"use client";
import React, { useState } from "react";
import NavBar from "@/components/navBar";
import CreateProjects from "@/components/createProjects";
import UploadCadFile from "@/components/uploadCadFile";
import { ToastContainer, toast } from 'react-toastify';

const Page = () => {
    const [formSubmited, setFormSubmited]= useState<boolean>(false)
    return (
        <div className="w-full min-h-screen bg-gray-50">
        <ToastContainer />
        <NavBar />
        {
            formSubmited==false
            ?
            <CreateProjects setTogel={setFormSubmited} />
            :
            <UploadCadFile setTogel={setFormSubmited} />
        }
        </div>
    );
};

export default Page;
