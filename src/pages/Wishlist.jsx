import React from 'react'
import Header from '../components/Header'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCartShopping, faHeartCircleXmark } from '@fortawesome/free-solid-svg-icons'
import { useDispatch, useSelector } from 'react-redux'
import { removeWishListItem } from '../redux/WishListSlice'
import { addToCart } from '../redux/cartSlice'



function Wishlist() {


  const wishlistData = useSelector(state => state.WishListReducer)
  const dispatch = useDispatch()
  const cartData = useSelector(state =>state.cartReducer)

  const handleAddToCart = (product)=>{
    dispatch(addToCart(product))
    dispatch(removeWishListItem(product?.id))
  }

  return (
    <>
       <Header/>
      <div className="pt-36 mx-5">
        <h1 className='text-3xl font-bold text-center text-red-500 my-5'>My Wishlist</h1>
        {wishlistData?.length > 0 ?
        <div className="grid grid-cols-4 gap-4">
          {wishlistData?.map((product)=>(
            <div className="rounded p-2 shadow">
                {/* image */}
                <img height={"200px"} src={product?.thumbnail} alt="" />
                <div className="text-center">
                    {/* title */}
                    <h3>{product?.title}</h3>
                    {/* action btns */}
                    <div className="flex justify-evenly text-2xl my-2">
                      <button onClick={()=>dispatch(removeWishListItem(product?.id))} className='text-red-500'><FontAwesomeIcon icon={faHeartCircleXmark} /></button>
                      <button onClick={()=>handleAddToCart(product)} className='text-green-500'><FontAwesomeIcon icon={faCartShopping} /></button>

                    </div>
                </div>
                

            </div>
            ))}
        </div>
        :
        <p>Your Wishlist is empty</p>
        }
      </div>
    </>
  )
}

export default Wishlist
