import { configureStore } from "@reduxjs/toolkit";
import shopReducer from "./reducers/shop/shopSlice";

export const store = configureStore({
  reducer: {
    shop: shopReducer,
  },
});
