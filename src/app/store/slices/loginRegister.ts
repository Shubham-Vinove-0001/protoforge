import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

export const setLogedInUser = createAsyncThunk(
  "list/setLogedInUser",
  async (payload: {
    email: string;
  }) => {
    return payload; 
  }
);

export const loginUsers = createAsyncThunk(
  "list/loginUsers",
  async (val: any, {dispatch}) => {
    try {
      const formData = new FormData();
      
      formData.append("userID", val.email);
      formData.append("password", val.password);
      return {email: val.email};
      // const res = await fetch(`${apiUrl}/login`, {
      //   method: "POST",
      //   body: formData, 
      // });

      // const response = await res.json();
      // if (response.success === true) {
      //   let payload= {
      //     userID: response?.data?.userId,
      //     role: response?.data?.role
      //   }
      //   setLogedInUser(response?.data)
      //   // dispatch(usersDetails(payload))
      //   return response; 
      // }else{
      //   return response; 
      // } 
    } catch (err) {
      throw err;
    }
  }
);

export const forgotPass = createAsyncThunk(
  "list/loginUsers",
  async (val: any, {dispatch}) => {
    try {
      const formData = new FormData();
      
      formData.append("email", val.email);
      const res = await fetch(`${apiUrl}/forgotpass`, {
        method: "POST",
        body: formData, 
      });

      const response = await res.json();
      if (response.success === true) {
        let payload= {
          userID: response?.data?.userId,
          role: response?.data?.role
        }
        setLogedInUser(response?.data)
        // dispatch(usersDetails(payload))
        return response; 
      }else{
        return response; 
      } 
    } catch (err) {
      throw err;
    }
  }
);

export const registerUsers = createAsyncThunk(
  "list/addUsers",
  async (val: any) => {
    try {
      const formData = new FormData();
      formData.append("fullName", val.fullName);
      formData.append("phone", val.phone);
      formData.append("email", val.email);
      formData.append("companyName", val.companyName);
      formData.append("billingAddress", val.billingAddress);
      formData.append("password", val.password);
      const res = await fetch(`${apiUrl}/register`, {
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

const initialState: ListState = {
  value: [],
  loading: false,
  error: null,
  loginUsersDetails: null,
};


interface ListState {
  value: any[];
  loading: boolean;
  error: string | null;
  loginUsersDetails: {
    email: string;
  } | null;
}


const listSlice = createSlice({
  name: "list",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loginUsers.pending, (state:any) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.loginUsersDetails = action?.payload || '';
      })
      .addCase(loginUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to Login User";
      })
      .addCase(registerUsers.pending, (state:any) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.value = action.payload;
      })
      .addCase(registerUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to Register user";
      })
      .addCase(setLogedInUser.pending, (state:any) => {
        state.loading = true;
      })
      .addCase(setLogedInUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update user details';
      })
      .addCase(setLogedInUser.fulfilled, (state, action: PayloadAction<typeof initialState.loginUsersDetails>) => {
        state.loginUsersDetails = action.payload;
      });
  },
});

export default listSlice.reducer;