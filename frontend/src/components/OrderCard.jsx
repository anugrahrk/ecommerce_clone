import axios from 'axios'
import React, { useState } from 'react'

function OrderCard({id,odate,edate,status,role,token,od,all}) {
  const [open,setOpen]=useState(false)
  const apiUrl="http://localhost:3000"

  const editStatus=async(st)=>{
    await axios.put(`${apiUrl}/order/update/${od}`,{
        status:st
      },{
        headers:{
          Authorization:token
        }
      })
      all()
      setOpen(false)
    }
  return (
    <div><div class="mt-6 flow-root sm:mt-8 border-2 border-slate-800 px-5 hover:bg-gray-800 hover:outline-2 outline-slate-700 rounded-lg">
        <div class="divide-y divide-gray-200 dark:divide-gray-700">
          <div class="flex flex-wrap items-center gap-y-4 py-6">
            <dl class="w-1/2 sm:w-1/4 lg:w-auto lg:flex-1">
              <dt class="text-base font-medium text-gray-500 dark:text-gray-400">Order ID:</dt>
              <dd class="mt-1.5 text-base font-semibold text-gray-900 dark:text-white">
                <a href="#" class="hover:underline">#{id.split("-")[0]}</a>
              </dd>
            </dl>

            <dl class="w-1/2 sm:w-1/4 lg:w-auto lg:flex-1">
              <dt class="text-base font-medium text-gray-500 dark:text-gray-400">Ordered Date:</dt>
              <dd class="mt-1.5 text-base font-semibold text-gray-900 dark:text-white">{odate.split("T")[0]}</dd>
            </dl>


            <dl class="w-1/2 sm:w-1/4 lg:w-auto lg:flex-1">
              <dt class="text-base font-medium text-gray-500 dark:text-gray-400">Status:</dt>
              <dd class="me-2 mt-1.5 inline-flex items-center rounded bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-300">
                {status}
              </dd>
            </dl>

            <dl class="w-1/2 sm:w-1/4 lg:w-auto lg:flex-1">
              <dt class="text-base font-medium text-gray-500 dark:text-gray-400">Delivery Date:</dt>
              <dd class="mt-1.5 text-base font-semibold text-gray-900 dark:text-white">{edate.split("T")[0]}</dd>
            </dl>
          

{role==="user"?<div></div>:      
<button id="dropdownDefaultButton" onClick={()=>setOpen(!open)} data-dropdown-toggle="dropdown" class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800" type="button">Edit Status<svg class="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 4 4 4-4"/>
</svg>
</button>
}</div>

         </div>
      </div>

    {open && <div id="dropdown" class="z-50 absolute right-40 top-70  bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44 dark:bg-gray-700">
    <ul class="py-2 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownDefaultButton">
      <li>
        <a href="#" onClick={()=>editStatus("Processing")} class="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white" >Processing</a>
      </li>
      <li>
        <a href="#" onClick={()=>editStatus("Shipped")} class="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Shipped</a>
      </li>
      <li>
        <a href="#" onClick={()=>editStatus("Delivered")} class="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Delivered</a>
      </li>
      <li>
        <a href="#" onClick={()=>editStatus("Canceled")} class="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Canceled</a>
      </li>
    </ul>
</div>}</div>
  )
}

export default OrderCard