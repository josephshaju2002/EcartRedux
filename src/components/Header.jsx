import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Link } from 'react-router-dom'
import { faCartShopping, faHeart, faTruckFast } from '@fortawesome/free-solid-svg-icons'
import { useDispatch, useSelector } from 'react-redux'
import { searchProducts } from '../redux/productSlice'

function Header({homeHeader}) {
    const wishlistData = useSelector(state => state.WishListReducer)
    const cartData = useSelector(state => state.cartReducer)
    const dispatch = useDispatch()


  return (
    <>
     <nav className='flex justify-between p-5 text-xl bg-violet-800 text-white font-bold fixed w-full'>
        <Link to={"/"} className='text-2xl'><FontAwesomeIcon icon={faTruckFast} className='ms-3'></FontAwesomeIcon>Daily Cart</Link>
        <ul className='flex'>
          {homeHeader &&<li className='mx-5'>
            <input onChange={(e)=>dispatch(searchProducts(e.target.value))} type="text" className='p-3 rounded border' placeholder='Search Products Here....' />

          </li>}

            <li className='mx-5 rounded-3 border-2 p-3'><Link to={"/wishlist"}><FontAwesomeIcon icon={faHeart} className='text-red-500'></FontAwesomeIcon>Wishlist<span className='p-3 bg-black rounded-full ms-1'>{wishlistData?.length}</span></Link></li>

             <li className='mx-5 rounded-3 border-2 p-3'><Link to={"/cart"}><FontAwesomeIcon icon={faCartShopping} className='text-green-500'></FontAwesomeIcon>Cart<span className='p-3 bg-black rounded-full ms-1'>{cartData?.length}</span></Link></li>
        </ul>
     </nav>
    </>
  )
}

export default Header
