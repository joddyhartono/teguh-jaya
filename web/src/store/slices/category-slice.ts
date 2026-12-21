import type { Category, CategoryFormState } from "@/types/category";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

import * as categoryService from "@/services/category-service";

type CategoryState = {
  categories: Category[];
  status: string;
  error?: string;
};

const initialState: CategoryState = {
  categories: [],
  status: "idle",
};

export const fetchCategories = createAsyncThunk(
  "category/fetchCategories",
  async () => {
    try {
      const data = await categoryService.getCategories();
      return data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data.error ?? error.message);
      }
      throw error;
    }
  },
);

export const createCategory = createAsyncThunk(
  "category/createCategory",
  async (payload: CategoryFormState) => {
    try {
      const data = await categoryService.createCategory(payload);
      console.log(data);
      return data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data.error ?? error.message);
      }
      throw error;
    }
  },
);

export const deleteCategory = createAsyncThunk(
  "category/deleteCategory",
  async (id: string) => {
    try {
      await categoryService.deleteCategory(id);
      return id;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data.error ?? error.message);
      }
      throw error;
    }
  },
);

const categorySlice = createSlice({
  name: "category",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchCategories.pending, (state) => {
      state.status = "loading";
    });
    builder.addCase(fetchCategories.fulfilled, (state, action) => {
      state.status = "succeeded";
      state.categories = action.payload;
    });
    builder.addCase(fetchCategories.rejected, (state, action) => {
      state.status = "failed";
      state.error = action.error.message;
    });
    builder.addCase(createCategory.fulfilled, (state, action) => {
      state.categories = [...state.categories, action.payload];
    });
    builder.addCase(deleteCategory.fulfilled, (state, action) => {
      state.categories = state.categories.filter(
        (category) => category.id !== action.payload,
      );
    });
  },
});

export default categorySlice.reducer;
