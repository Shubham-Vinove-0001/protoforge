"use client";

import React, { useState } from 'react'
import { validateForm, validateFormField } from "../../../utils/validateForm";
import { useAppDispatch, RootState } from "../store/index";
import { newProject } from "../store/slices/otherAppFunctions";
import { toast, ToastContainer } from "react-toastify";
import Link from 'next/link';
import withAuth from "@/components/withAuth";

interface NewProjectProps {
  togel: boolean;
  setTogel: React.Dispatch<React.SetStateAction<boolean>>;
}

const CreateProjects: React.FC<NewProjectProps> = ({ togel, setTogel }) => {

  const [title, setTitle]= useState('')
  const [description, setDescription]= useState('')
  const [note, setNote]= useState('')
  const [date, setDate]= useState('')
  const [priority, setPriority]= useState('')
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const rules = 'create_project';
  const dispatch = useAppDispatch()

  const handleInputChange = (fieldName: string, value: string) => {
    if (fieldName === "title") setTitle(value);
    if (fieldName === "description") setDescription(value);
    if (fieldName === "note") setNote(value);
    if (fieldName === "date") setDate(value);
    if (fieldName === "priority") setPriority(value);

    const error = validateFormField(fieldName, value, rules);
    setErrors((prev) => ({
      ...prev,
      [fieldName]: error,
    }));
  };

  const formData = { title, description, note, date, priority };

  const submitForm = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(formData, rules);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      Object.values(validationErrors).forEach((msg:any) => toast.error(msg));
      return;
    }
    
    setErrors({}); 

    const payload = {
      title,
      description,
      note,
      date,
      priority
    };
    dispatch(newProject(payload))
      .unwrap()
      .then((res: any) => {
        if (res?.status == 'pending') {
           setTogel(true)
          
        } else {
          toast.error(res?.message);
        }
      })
      .catch((err: any) => {
        console.error("❌ Error submitting form:", err);
      });
  };

  return (
    <div className="min-h-screen bg-gray-100 w-full p-10">
        <div className=' shadow-sm bg-white rounded-2xl p-10'>
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              Create New Project
            </h1>
            <p className="text-gray-500 mt-2">
              Fill in the details to start your prototyping project
            </p>
          </div>

          
          <form className="space-y-6" onSubmit={submitForm} noValidate>
            
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                Project Title <span className="text-dark">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Aluminum Housing Prototype"
                className="w-full  bg-gray-100 text-gray-700 text-sm rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black focus:bg-white"
                value={title}
                onChange={(e) => handleInputChange("title", e.target.value)}
              />
              {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
            </div>
            
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                Description <span className="text-dark">*</span>
              </label>
              <textarea
                rows={3}
                placeholder="Describe Your Project Requirements, Specifications & Goals"
                className="w-full  bg-gray-100 text-gray-700 text-sm rounded-md px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-black focus:bg-white"
                value={description}
                onChange={(e) => handleInputChange("description", e.target.value)}
              ></textarea>
              {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
            </div>
            
            {/* <div>
              <label className="block text-gray-800 font-medium mb-2">
                Additional Notes (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="Any Special Instructions, Tolerance or Consideration"
                className="w-full  bg-gray-100 text-gray-700 text-sm rounded-md px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-black focus:bg-white"
                value={note}
                onChange={(e) => handleInputChange("note", e.target.value)}
              ></textarea>
              {errors.note && <p className="text-red-500 text-sm mt-1">{errors.note}</p>}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className='w-full'>
                <label className="block text-gray-800 font-medium mb-2">
                  Target Delivery Date <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="date"
                    className="w-full  bg-gray-100 text-gray-700 text-sm rounded-md px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-black focus:bg-white"
                    value={date}
                    onChange={(e) => handleInputChange("date", e.target.value)}
                  />
                  {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date}</p>}
                </div>
              </div>
                
              <div className='w-full'>
                <label className="block text-gray-800 font-medium mb-2">
                  Priority Level <span className="text-red-500">*</span>
                </label>
                <select
                  className="w-full  bg-gray-100 text-gray-700 text-sm rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black focus:bg-white"
                  value={priority}
                  onChange={(e) => handleInputChange("priority", e.target.value)}
                >
                  <option value="" disabled>
                    Select Priority
                  </option>
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
                {errors.priority && <p className="text-red-500 text-sm mt-1">{errors.priority}</p>}
              </div>
            </div> */}
            
            <div className="flex flex-col sm:flex-row justify-end gap-4 pt-6">
              <button
                type="submit"
                className="w-56 bg-black text-center text-white font-medium px-8 py-2.5 rounded-md hover:bg-gray-900 transition"
              >
                Save
              </button>
              <Link
                href="/dashboard"
                className="w-56 border text-center border-gray-300 text-gray-700 font-medium px-8 py-2.5 rounded-md hover:bg-gray-100 transition"
              >
                Cancel
              </Link>
          </div>
          </form>
        </div>
    </div>
    
  )
}

export default withAuth(CreateProjects);
