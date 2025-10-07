import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Modal from '../components/Modal'
import ProductEditCard from '../components/ProductEditCard'
import PublicHeader from '../components/PublicHeader'
import { set } from 'mongoose'
import axios from 'axios'

function ProductPage() {
  const [add,setAdd]=useState(false)
  const [prod,setProd]=useState([])
  const apiUrl="http://localhost:3000"
  const FetchProduct=async()=>{
      const ProductList=await axios.get(`${apiUrl}/product/view`)
    setProd(ProductList.data.product)
    }
  useEffect(()=>{
    FetchProduct()
  },[])
  return (
    <div className=' bg-gray-800'><PublicHeader/>
    <div className='flex justify-end px-20 py-5'>
        <button type="button" onClick={()=>setAdd(true)} class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">Add Product</button>
    </div>
    <div className='h-screen flex justify-around px-10 py-5 w-auto bg-gray-800'>
        {prod.map((item,index)=><ProductEditCard  key={index} fetch={FetchProduct} id={item._id} title={item.ProductName} desc={item.description} quantity={item.quantity} price={item.price} />)}
        {add && <Modal role="add" fetch={FetchProduct} onClose={()=>setAdd(false)}/>}
    </div>
    </div>
  )
}

export default ProductPage