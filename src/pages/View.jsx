import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { useParams } from "react-router-dom";
import { useSelector,useDispatch } from "react-redux"; 
import { addToWishList } from "../redux/WishListSlice";
import { addToCart } from "../redux/cartSlice";


function View() {

  const {id} = useParams()
  // console.log(id);
  const dispatch = useDispatch()
  const wishlistData = useSelector(state => state.WishListReducer)
  console.log(wishlistData);
  const cartData = useSelector(state => state.cartReducer)
  console.log(cartData);
  
  


  const [product,setProduct] = useState({})
  console.log(product);

  const handleAddWishlist = () =>{
    const existingProduct = wishlistData?.find(item => item.id == product.id)
    if(existingProduct){
      alert("Product already in Wishlist....add another")
    }else{
      dispatch(addToWishList(product))
    }
  }

  const handleAddCart = () => {
    // const existingProduct = cartData?.find(item => item.id == product.id)
    // if (existingProduct) {
    //   alert("Product already in Cart... Add Another!!!")
    // } else {
      dispatch(addToCart(product))
      alert("Product added to Cart!")
    // }
  }

  useEffect(()=>{
    const allProducts = JSON.parse(sessionStorage.getItem("allProducts"))
    setProduct(allProducts.find((item)=>item.id == id))
  },[])
  
  
  return (
    <>
      <Header />
      <div className="grid grid-cols-2 gap-4 pt-36">
        <div className="mx-50">
          <img
            className="h-[400px]"
            src={product?.thumbnail}
            alt=""
          />
          <div className="flex justify-between">
            <button onClick={handleAddWishlist} className="bg-blue-500 rounded p-3 mt-5 hover:bg-blue-700">
              ADD TO WISHLIST
            </button>
            <button onClick={handleAddCart} className="bg-green-500 rounded p-3 mt-5 hover:bg-green-600">
              ADD TO CART
            </button>
          </div>
        </div>
        <div className="mr-50">
          <h1 className="text-3xl font-bold">{product?.title}</h1>
          <p className="text-xl text-red-500">${product?.price}</p>
          <p className="mb-1">
            <span className="text-xl font-bold">Brand</span> : {product?.brand}
          </p>
          <p className="mb-1">
            <span className="text-xl font-bold">Category</span> : {product?.category}
          </p>
          <p>
            <span className="text-xl font-bold">Description</span> : {product?.description}
          </p>
          <p className="text-xl font-bold my-5">Client Reviews</p>

            {/* cards */}
          <div className="bg-white shadow-lg rounded-xl p-5 mb-4">
            <h3><span className="text-lg font-semibold">Eleanor Collins</span> : Would not recommend!!</h3>
            <p className="mt-1">
              Rating : 3 <span className="text-yellow-500 text-xl">★</span> 
            </p>
          </div>
          <div className="bg-white shadow-lg rounded-xl p-5 mb-4">
            <h3><span className="text-lg font-semibold">Lucas Gordon</span> : Very Satisfied!!</h3>
            <p className="mt-1">
              Rating : 4 <span className="text-yellow-500 text-xl">★</span> 
            </p>
          </div>
          <div className="bg-white shadow-lg rounded-xl p-5">
            <h3><span className="text-lg font-semibold">Jon Snow</span> : Highly Impressed!!</h3>
            <p className="mt-1">
              Rating : 5 <span className="text-yellow-500 text-xl">★</span> 
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default View;
