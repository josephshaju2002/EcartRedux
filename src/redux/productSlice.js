import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchAllProducts = createAsyncThunk(
  "products/fetchAllProducts",
  async () => {
    const result = await axios.get("https://dummyjson.com/products");
    console.log(result.data.products);
    sessionStorage.setItem("allProducts", JSON.stringify(result.data.products));
    return result.data.products;
  }
);

const productSlice = createSlice({
  name: "products",

  initialState: {
    allProducts: [],
    dummyProducts: [],
    loading: true,
    error: "",
  },

  reducers: {
    //synchronous actions/function
    searchProducts: (state, action) => {
      state.allProducts = state.dummyProducts?.filter((product) =>
        product?.title.toLowerCase().includes(action.payload.toLowerCase())
      );
    },
  },

  extraReducers: (builder) => {
    //Asynchronous actions/function
    builder.addCase(fetchAllProducts.pending, (state, action) => {
      state.allProducts = [];
      state.dummyProducts = [];
      state.loading = true;
      state.error = "";
    }),
      builder.addCase(fetchAllProducts.fulfilled, (state, action) => {
        state.allProducts = action.payload;
        state.dummyProducts = action.payload;
        state.loading = false;
        state.error = "";
      }),
      builder.addCase(fetchAllProducts.rejected, (state, action) => {
        state.allProducts = [];
        state.dummyProducts = [];
        state.loading = false;
        state.error = "API CALL Failed";
      });
  },
});

export const {searchProducts} = productSlice.actions
export default productSlice.reducer;
