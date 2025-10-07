import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import axios from 'axios'
import OrderCard from '../components/OrderCard'
import PublicHeader from '../components/PublicHeader'

function OrderPage() {
  const apiUrl="http://localhost:3000"
  const [order,setOrderDetails]=useState([])
  const userId=localStorage.getItem("userId")
  const token=localStorage.getItem("token")
  const role=localStorage.getItem("role")

  const Order=async()=>{
      const OrderDetails=await axios.get(`${apiUrl}/order/view/${userId}`,{
        headers:{
          Authorization:`${token}`
        }
      }) 
      setOrderDetails(OrderDetails.data.orderDetails)
    }

     const AllOrders=async()=>{
        const OrderDet=await axios.get(`${apiUrl}/order/view`,{
          headers:{
            Authorization:token
          }
        })
          setOrderDetails(OrderDet.data.OrderDetails)
  }

  useEffect(()=>{
  if(role==="user"){
    Order()}
    else if (role==="admin"){
     
  AllOrders()  }
  },[])
  const UserRole=localStorage.getItem("role")
  
  return (
    <div>
      {role==="user"?<Header/>:<PublicHeader/>}
      <section class="bg-white py-8 antialiased dark:bg-gray-900 md:py-16">
  <div class="mx-auto max-w-screen min-h-screen max-h-full px-4 2xl:px-0">
    <div class="mx-auto max-w-5xl">
      <div class="gap-4 sm:flex sm:items-center sm:justify-between">
        <h2 class="text-xl font-semibold text-gray-900 dark:text-white sm:text-2xl">My orders</h2>
      </div>
    
      {order.map((item,index)=><OrderCard key={index} all={AllOrders} id={item.orderId} token={token} od={item._id} odate={item.orderDate} edate={item.ExpectedDate} status={item.status} role={UserRole}/>)}

    </div>
  </div>
</section></div>
  )
}
export default OrderPage