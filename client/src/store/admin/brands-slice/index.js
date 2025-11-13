import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  isLoading: false,
  data: [],
};

export const addBrand = createAsyncThunk(
  "/brand/addBrand",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/admin/brand/add",
        formData,
        { headers: { "Content-Type": "application/json" } }
      );
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to add brand"
      );
    }
  }
);

export const fetchBrand = createAsyncThunk(
  "/brand/fetchBrand",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/admin/brand/",
        {
          headers: { "Content-Type": "application/json" },
        }
      );
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch brand"
      );
    }
  }
);

export const deleteBrand = createAsyncThunk(
  "/brand/deleteBrand",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.delete(
        `http://localhost:5000/api/admin/brand/${id}`
      );
      return response.data; // You can return id or response.data depending on what you want to use in reducer
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to delete category"
      );
    }
  }
);


const AdminBrandSlice = createSlice({
  name: "adminBrand",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBrand.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchBrand.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload
      })
      .addCase(fetchBrand.rejected, (state, action) => {
        state.isLoading = false;
        console.error("Add brand error:", action.payload);
      });
  },
});

export default AdminBrandSlice.reducer;