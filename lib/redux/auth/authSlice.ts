import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Cookies from "js-cookie";
import { apiFetch } from "../api/apiFetch";

const API_URL = process.env.NEXT_PUBLIC_API_URI;

/**
 * @typedef {Object} LoginResponse
 * @property {string} token
 * @property {Object} user
 */

/**
 * @typedef {string} RejectValue
 */

export const signupUser = async (data:any): Promise<string> => {
  try {
    const response = await fetch("/api/v1/users/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Signup failed.");
    }

    return result.message || "Signup successful.";
  } catch (e) {
    throw new Error(e instanceof Error ? e.message : "Something went wrong.");
  }
};

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await apiFetch(`/api/v1/users/login`, {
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
      Cookies.set("accessToken", data.data.accessToken, {
        expires: 7,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
      });
      Cookies.set("user", JSON.stringify(data.data.user), {
        expires: 7,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
      });
      return data.data;
    } catch (e) {
      return rejectWithValue(`Something went wrong ${e}.`);
    }
  },
);

export const getRefreshedToken = async (): Promise<string> => {
  try {
    const response = await fetch(
      `${API_URL}/api/v1/users/get-refreshed-access-token`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Unable to refresh");
    }
    return data;
  } catch (e) {
    console.error("Token refresh failed:", e);
    throw e;
  }
};

const user = Cookies.get("user") ? JSON.parse(Cookies.get("user")!) : null;
const initialState = {
  user: user,
  token: Cookies.get("accessToken") || null,
  isAuthenticated: !!Cookies.get("accessToken"),
  loading: false,
  error: "",
};
export const logoutUser = async () => {
  const response = await fetch(`${API_URL}/api/v1/users/logout`, {
    method: "POST",
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message);
  }

  return data;
};
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      Cookies.remove("accessToken");
      Cookies.remove("user");
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.error = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.accessToken;
        state.isAuthenticated = true;
        state.error = "";
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Login failed";
      });
  },
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;
