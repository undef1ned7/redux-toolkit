import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosApi from "../../../axiosApi";

export const getProducts = createAsyncThunk(
  "shop/getProducts",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosApi.get("/products");
      return data;
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);

export const createProduct = createAsyncThunk(
  "shop/createProduct",
  async (data, { rejectWithValue }) => {
    try {
      const { data: response } = await axiosApi.post("/products", data);
      return response;
    } catch (e) {
      return rejectWithValue(e);
    }
  }
);
