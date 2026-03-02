import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import CryptoJS, { enc } from "crypto-js";
const APIPATH = import.meta.env.VITE_API_BASE_URL;
const ENCRYPTION_KEY =
  import.meta.env.VITE_ENCRYPTION_SECRET || "fallback-secret-key";

// ===============================
// ENCRYPTION HELPERS
// ===============================
const encryptData = (data) => {
  return CryptoJS.AES.encrypt(JSON.stringify(data), ENCRYPTION_KEY).toString();
};
const decryptData = (ciphertext) => {
  if (!ciphertext) return null;
  try {
    const bytes = CryptoJS.AES.decrypt(ciphertext, ENCRYPTION_KEY);
    const decryptedString = bytes.toString(CryptoJS.enc.Utf8);
    return JSON.parse(decryptedString);
  } catch (error) {
    console.error("Decryption failed", error);
    return null;
  }
};
// ===============================
// SIGNUP THUNK
// ===============================
export const SignupAsyncThunk = createAsyncThunk(
  "auth/signup",
  async (data, thunkAPI) => {
    try {
      const response = await axios.post(`${APIPATH}/api/v1/auth/signup`, data);
      localStorage.setItem("token", encryptData(response.data.token));
      localStorage.setItem("user", encryptData(response.data.user));
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || { message: "Signup Failed" },
      );
    }
  },
);

// ===============================
// LOGIN THUNK
// ===============================
export const LoginAsyncThunk = createAsyncThunk(
  "auth/login",
  async (data, thunkAPI) => {
    try {
      const response = await axios.post(`${APIPATH}/api/v1/auth/login`, data);
      localStorage.setItem("token", encryptData(response.data.token));
      localStorage.setItem("user", encryptData(response.data.user));
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || { message: "Login Failed" },
      );
    }
  },
);

// ===============================
// CHECK USER VERIFIED THUNK
// ===============================
export const CheckUserVerifyAsynkThunk = createAsyncThunk(
  "auth/check-user-verify",
  async (id, thunkAPI) => {
    try {
      const response = await axios.get(
        `${APIPATH}/api/v1/auth/user-verify/${id}`,
      );
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || { message: "Login Failed" },
      );
    }
  },
);
// ===============================
//  AUTH SLICE
// ===============================
const authSlice = createSlice({
  name: "auth",
  initialState: {
    isLoading: false,
    user: decryptData(localStorage.getItem("user")),
    token: decryptData(localStorage.getItem("token")),
    error: null,
  },
  reducers: {
    // Logout
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem("token");
    },

    // Reset User
    resetUser: (state, action) => {
      state.user = action.payload;
      localStorage.removeItem("user");
      localStorage.setItem(encryptData(action.payload));
    },
  },
  extraReducers: (builder) => {
    builder

      // ===============================
      // SIGNUP
      // ===============================
      .addCase(SignupAsyncThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(SignupAsyncThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(SignupAsyncThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.message || "Signup Failed";
      })

      // ===============================
      // LOGIN
      // ===============================
      .addCase(LoginAsyncThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(LoginAsyncThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(LoginAsyncThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.message || "Login Failed";
      });

    // ===============================
    // User Verified
    // ===============================
    builder
      .addCase(CheckUserVerifyAsynkThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(CheckUserVerifyAsynkThunk.fulfilled, (state, action) => {
        state.isLoading = false;
      })
      .addCase(CheckUserVerifyAsynkThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.message;
      });
  },
});

// ===============================
// EXPORTS
// ===============================
export const { logout, resetAuthState } = authSlice.actions;
export default authSlice.reducer;
