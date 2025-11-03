import { createSlice } from "@reduxjs/toolkit";

 const WishListSlice = createSlice({
    name : "wishlist",
    initialState:[],
    reducers:{
        // add to wishlist
        addToWishList : (state,action)=>{
            state.push(action.payload)
        },
         // remove from wishlist
        removeWishListItem : (state,action)=>{
            return state.filter(item=>item.id != action.payload)
        },
    }
})

export const {addToWishList,removeWishListItem} = WishListSlice.actions
export default WishListSlice.reducer