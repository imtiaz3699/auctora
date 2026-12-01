import { API_URL } from "@/lib/config";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";
interface DashboardUser {
    fullName:string,
    id:string,
    email:string,
    appName:[string]
}
interface DashboardAuthState {
  user: DashboardUser |null;
  accessToken: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

const user = Cookies.get("DashboardUser") ? JSON.parse(Cookies.get("DashboardUser")!) : null;
const initialState: DashboardAuthState = {
  user: user,
  accessToken: Cookies.get("dashboardAccessToken") || null,
  isAuthenticated: !!Cookies.get("dashboardAccessToken"),
  loading: false,
  error: null,
};

export const loginDashboard = createAsyncThunk(
  "auth/loginUser",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/api/v1/dashboard/auth/dashboard-login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
      });
      const data = await response.json();
      if (!response.ok) {
        return rejectWithValue(data.message || "Login failed.");
      }
      console.log(data,'fasldjfhalskdjfhalskdjfsd')
      Cookies.set("dashboardAccessToken", data.data.accessToken, {
        expires: 7,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
      });
      Cookies.set("DashboardUser",JSON.stringify(data.data.user),{
        expires:7,
        secure:process.env.NODE_ENV === "production"
      })
      return data.data;
    } catch (e: any) {
      console.log(e);
      return rejectWithValue(`Something went wrong ${e}.`);
    }
  },
);

const dashboardAuthSlice = createSlice({
  name: "dashboardAuth",
  initialState,
  reducers: {
    setDashboardCredentials: (state, action) => {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.isAuthenticated = true;
      state.loading = false;
      state.error = null;
    },
    clearDashboardCredentials: (state) => {
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
      state.loading = false;
    },
    setDashboardLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const {
  setDashboardCredentials,
  clearDashboardCredentials,
  setDashboardLoading,
} = dashboardAuthSlice.actions;

export default dashboardAuthSlice.reducer;
