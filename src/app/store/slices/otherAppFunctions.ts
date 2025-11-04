import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { ToastContainer, toast } from 'react-toastify';

const apiUrl = process.env.NEXT_PUBLIC_API_URL;
const initialState: ListState = {
  value: [],
  loading: false,
  error: null,
  recentProject: null,
};

interface ListState {
  value: any[];
  loading: boolean;
  error: string | null;
  recentProject: {
    title: string;
    description: string;
  } | null;
}

// Action for creating a new project
export const newProject = createAsyncThunk(
  "list/newProject",  // Unique action type
  async (val: any) => {
    try {
      const projectDetails = {
        title: val.title,
        description: val.description,
        status: 'pending'
      };
      return projectDetails;
    } catch (err) {
      throw err;
    }
  }
);

// Action for updating the user profile
export const updateUserProfile = createAsyncThunk(
  "list/updateUserProfile",  // Unique action type
  async (val: any) => {
    try {
      const formData = new FormData();
      formData.append("fullName", val.fullName);
      formData.append("phone", val.phone);
      formData.append("companyName", val.companyName);
      formData.append("billingAddress", val.billingAddress);
      formData.append("email", val.email);
      formData.append("companyAddress", val.companyAddress);
      formData.append("shippingAddress", val.shippingAddress);

      const res = await fetch(`${apiUrl}/update_user_profile`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.success === true) {
        return data;
      } else {
        return data;
      }
    } catch (err) {
      throw err;
    }
  }
);

const listSlice = createSlice({
  name: "list",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Handle new project creation
      .addCase(newProject.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(newProject.fulfilled, (state, action) => {
        state.loading = false;
        state.recentProject = action.payload;
      })
      .addCase(newProject.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to create project";
      })

      // Handle user profile update
      .addCase(updateUserProfile.pending, (state) => {
        state.loading = true;
        // state.error = null;
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.value = action.payload;
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to update user profile";
      });
  },
});

export default listSlice.reducer;
