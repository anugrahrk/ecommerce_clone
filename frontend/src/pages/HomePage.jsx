import { useEffect, useState } from 'react'
import Card from '../components/Card'
import Header from '../components/Header'
import axios from 'axios'


function HomePage() {
  const [product,setProd]=useState([])
    const apiUrl="http://localhost:3000"
    const token=localStorage.getItem("token")
     const fetchProduct=async()=>{
    try{
      const productList=await axios.get(`${apiUrl}/product/view`)
      setProd(productList.data.product)
    }
    catch(e){
      console.log(e)
    }
    }
  useEffect(()=>{
   
    fetchProduct()
    },[])
  return (
    <div className='w-auto min-h-screen bg-gray-900'>{token!==null && <Header/>}
    <section class="bg-gray-50 py-8 antialiased dark:bg-gray-900 md:py-12">
  <div class="mx-auto max-w-screen-xl px-4 2xl:px-0">
    <div class="mb-4 grid gap-4 sm:grid-cols-2 md:mb-8 lg:grid-cols-3 xl:grid-cols-4">
    {product.map((item,index)=>item.quantity>0?(<Card key={index} fetch123={fetchProduct} id={item._id} name={item.ProductName} quantity={item.quantity} price={item.price}/>):null)}
    </div>
    </div>
    </section>
    </div>
  )
}

export default HomePage