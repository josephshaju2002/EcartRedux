import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {fetchAllProducts} from '../redux/productSlice'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons'


function Home() {

  const dispatch = useDispatch()

  const {allProducts, loading, error} = useSelector(state=>state.productReducer)
  // console.log(allProducts, loading, error);

  const productsPerPage = 8
  const totalPage = Math.ceil(allProducts.length/productsPerPage)
  const [currentPage,setCurrentPage] = useState(1)
  const currentPageProductLastIndex = currentPage*productsPerPage
  const currentPageProductFirstIndex = currentPageProductLastIndex-productsPerPage

  const visibleProduct = allProducts?.slice(currentPageProductFirstIndex,currentPageProductLastIndex)

  const navigateNext = ()=>{
    if(currentPage!=totalPage){
      setCurrentPage(currentPage+1)
    }
  }

   const navigatePrev = ()=>{
    if(currentPage!=1){
      setCurrentPage(currentPage-1)
    }
  }
  

  useEffect(()=>{
    dispatch(fetchAllProducts())
  },[])


  return (
    <>
       <Header homeHeader={true}/>
      <div className="pt-36 mx-5">
        {loading ?
          <p>Loading....</p>
          :
          <div className="grid grid-cols-4 gap-4">
            {allProducts?.length > 0 ?
              visibleProduct?.map((product) => (
                <div key={product?.id} className="rounded p-2 shadow">
                  {/* image */}
                  <img height={"200px"} src={product?.thumbnail} alt="" />
                  <div className="text-center">
                    {/* title */}
                    <h3>{product?.title}</h3>
                    {/* link */}
                    <Link to={`/${product?.id}/view`} className='bg-violet-700 p-1 rounded text-white mt-3 inline-block'>View More...</Link>
                  </div>
                </div>
              ))
              :
              <p>No Products Found</p>
            }

          </div>
        }
        <div className="text-center mt-20 font-bold text-2xl">
          <button onClick={navigatePrev}><FontAwesomeIcon icon={faArrowLeft} /></button>
          <span className='mx-3'>{currentPage}of{totalPage}</span>
          <button onClick={navigateNext}><FontAwesomeIcon icon={faArrowRight} /></button>
        </div>

      </div>
    </>
  )
}

export default Home
