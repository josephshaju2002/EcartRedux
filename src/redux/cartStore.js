import { configureStore } from "@reduxjs/toolkit";
import productSlice from "./productSlice"
import WishListSlice from "./WishListSlice"
import cartSlice from "./cartSlice"



const cartStore = configureStore({
    reducer : {
        productReducer : productSlice, 
        WishListReducer : WishListSlice,
        cartReducer : cartSlice
    }
})

export default cartStore