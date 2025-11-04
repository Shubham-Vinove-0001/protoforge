"use client";

import React, { useState } from "react";
import NewProject from "./newProject";
import Image from "next/image";
import Link from "next/link";
import ProjectDetails from "./projectDetails";
import { useSelector } from "react-redux";
import { ToastContainer, toast } from 'react-toastify';
import { RootState, useAppDispatch, useAppSelector } from "@/store/index";
import withAuth from "@/components/withAuth";

const Dashboard = () => {

  const [openProjectDetails, setOpenProjectDetails]= useState<boolean>(false)
  
  const allProjects= 
    [
      { label: "Total Projects", value: 75, color: "bg-yellow-400" },
      { label: "Pending Review", value: 60, color: "bg-purple-200" },
      { label: "Awaiting Approval", value: 46, color: "bg-blue-200" },
      { label: "Completed", value: 100, color: "bg-orange-300" },
    ]


  const projects = [
    {
      id: "PRJ-0001",
      name: "Aluminum Housing Prototype",
      date: "2024-01-15",
      files: 3,
      status: "Quote",
      statusColor: "bg-blue-500 ",
    },
    {
      id: "PRJ-0001",
      name: "Aluminum Housing Prototype",
      date: "2024-01-15",
      files: 3,
      status: "In Review",
      statusColor: "bg-yellow-500 ",
    },
    {
      id: "PRJ-0001",
      name: "Aluminum Housing Prototype",
      date: "2024-01-15",
      files: 3,
      status: "Awaiting",
      statusColor: "bg-green-500 ",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 w-full">
      <ToastContainer />
      {
        !openProjectDetails
        ?
        <div className="w-full px-4 sm:px-6 lg:px-10 py-8">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5  mb-10 w-full">
            {allProjects?.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm flex items-center gap-4 p-5 w-full"
              >
                <div
                  className={`${value.color} flex items-center justify-center rounded-full w-12 h-12`}
                >
                <Image
                  src={'/images/wallet.png'}
                  alt="ProtoForge Logo"
                  width={30}
                  height={30}
                  className="object-contain"
                />
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">{value.value}</p>
                  <p className="text-gray-500 text-sm">{value.label}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-10 pb-30 w-full">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
              <div>
                <h2 className=" text-2xl font-semibold text-gray-900">
                  Recent Projects
                </h2>
                <p className="text-gray-500 text-sm">
                  Your latest prototyping projects
                </p>
              </div>
              <Link
                href="/projects"
                className="mt-4 md:mt-0 bg-black text-white px-5 py-2.5 rounded-md hover:bg-gray-800 transition"
              >
                + New Project
              </Link>
            </div>

            <div className="space-y-4">
              {projects.map((project, idx) => (
                <div
                  key={idx}
                  onClick={()=>setOpenProjectDetails(true)}
                  className={`cursor-pointer flex flex-col md:flex-row justify-between items-start md:items-center rounded-lg p-5 ${
                    (project.status === "In Review" || project.status === "Awaiting") ? "bg-blue-50" : "bg-white"
                  }`}
                >
                  <div>
                    <p className={`text-sm text-gray-900 p-2 rounded-2xl w-1/2 text-center mb-3 ${(project.status === "In Review" || project.status === "Awaiting") ? "bg-white" : ""}`}>
                      {project.id}
                    </p>
                    <p className="text-lg font-semibold text-gray-800" >
                      {project.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      Submitted: {project.date} · {project.files} files
                    </p>
                  </div>

                  <button
                    className={`mt-3 md:mt-0 text-sm  text-white font-medium rounded-full px-4 py-1 ${project.statusColor}`}
                  >
                    {project.status}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
        :
        <ProjectDetails/>
      }
    </div>

  );
};

export default withAuth(Dashboard);
