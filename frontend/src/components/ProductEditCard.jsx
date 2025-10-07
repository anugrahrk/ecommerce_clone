import axios from 'axios'
import React, { useState } from 'react'
import Modal from './Modal'

function ProductEditCard({title,desc,quantity,price,id,fetch}) {
  const apiUrl="http://localhost:3000"
  const token=localStorage.getItem("token")
  const [edit,setEdit]=useState(false)
 
  const EditProd=async(name1,desc1,quant1,price1)=>{
    await axios.put(`${apiUrl}/product/edit/${id}`,{
      name:name1,
      description:desc1,
      quantity:quant1,
      price:price1
    },{
      headers:{
        Authorization:token
      }
    })
    setEdit(false)
    fetch()
  }
  const DeleteProd=async()=>{
    await axios.delete(`${apiUrl}/product/delete/${id}`,{
      headers:{
        Authorization:token
      }
    })
    fetch()
  }
  return (
    <>
    <div>
<div class="w-60 max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-700">
    <div class="flex flex-col items-center pt-10 pb-10">
        {/* <img class="w-auto h-auto mb-3 rounded-md shadow-lg" src="" alt="Bonnie image"/> */}
        <h5 class="mb-1 text-xl font-medium text-gray-900 dark:text-white">{title}</h5>
        <span class="text-sm text-gray-500 dark:text-gray-400">{desc}</span>
        <p className='text-white'>quantity: {quantity}</p>
        <h6 className='text-white'>$ {price}</h6>
        <div class="flex mt-4 md:mt-6 gap-10">
            <a href="#" onClick={()=>setEdit(true)} class="py-2 px-4 ms-2 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-600">Edit</a>
            <a href="#" onClick={()=>DeleteProd()} class="inline-flex items-center px-4 py-2 text-sm font-medium text-center text-white bg-red-700 rounded-lg hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-red-300 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-800">Delete</a>

        </div>
    </div>
</div>
</div>
{edit && <Modal role="edit" onClose={()=>setEdit(false)} editBtn={EditProd}/>}
</>
  )
}

export default ProductEditCard