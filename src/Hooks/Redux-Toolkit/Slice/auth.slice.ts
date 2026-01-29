import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import API from "../../../lib/axios.instance";
import Cookies from "js-cookie";
import type { AuthState } from "../../../typescript/interface/auth.interface";
import {
  COOKIE_EXPIRE_MINUTES,
  getErrorMessage,
} from "../../../service/helper/global.helper";

const token = Cookies.get("token") ?? null;
const role = Cookies.get("role") ?? null;

const userDetails = localStorage.getItem("userDetails");
const user = userDetails ? JSON.parse(userDetails) : null;

const initialState: AuthState = {
  loading: false,
  error: null,
  token: token,
  role: role,
  user: user,
};

export const register = createAsyncThunk<
  any,
  { name: string; email: string; password: string },
  { rejectValue: string }
>(
  "auth/regsiter",
  async (
    data: { name: string; email: string; password: string },
    { rejectWithValue },
  ) => {
    console.log("register slice data", data);
    try {
      const response = await API.post("/auth/register", data);
      console.log("respose from slice", response);
      return response?.data;
    } catch (error) {
      console.log("error", error);
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const login = createAsyncThunk<
  any, // success payload type
  { email: string; password: string },
  { rejectValue: string }
>(
  "auth/login",
  async (data: { email: string; password: string }, { rejectWithValue }) => {
    console.log("login slice data", data);
    try {
      const response = await API.post("/auth/login", data);
      console.log("respose from slice", response);
      return response?.data;
    } catch (error) {
      console.log("error", error);
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const loginwithRefreshtoken = createAsyncThunk<
  any, // success payload type
  { email: string; password: string },
  { rejectValue: string }
>("auth/loginwithRefreshtoken", async (data, { rejectWithValue }) => {
  console.log("login slice data", data);
  try {
    const response = await API.post("/auth/login-with-refresh", data);
    console.log("respose from slice", response);
    return response?.data;
  } catch (error) {
    console.log("error", error);
    return rejectWithValue(getErrorMessage(error));
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.loading = false;
      state.error = null;
      state.token = null;
      state.role = null;
      state.user = null;

      Cookies.remove("token");
      Cookies.remove("role");
      localStorage.removeItem("userDetails");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Registration failed";
      });
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        console.log("action from login slice", action);
        state.loading = false;
        state.error = null;
        state.token = action?.payload?.accessToken;
        state.user = action?.payload?.user;
        state.role = action?.payload?.user?.role;
        Cookies.set("token", action.payload.accessToken, {
          expires: COOKIE_EXPIRE_MINUTES,
        });

        Cookies.set("role", state.role ?? "", {
          expires: COOKIE_EXPIRE_MINUTES,
        });
        localStorage.setItem(
          "userDetails",
          JSON.stringify(action?.payload?.user),
        );
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Login failed";
      });
    builder
      .addCase(loginwithRefreshtoken.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginwithRefreshtoken.fulfilled, (state, action) => {
        console.log("action from login with refresh slice", action);
        state.loading = false;
        state.error = null;
      })
      .addCase(loginwithRefreshtoken.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Session expired";
      });
  },
});
export const { logout } = authSlice.actions;
export default authSlice.reducer;
