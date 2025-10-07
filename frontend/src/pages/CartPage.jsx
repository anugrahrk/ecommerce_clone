import React, { useEffect, useState } from 'react'
import CartList from '../components/CartList'
import axios from 'axios'
import Header from '../components/Header'
import { useNavigate } from 'react-router-dom'
import PaymentPage from './PaymentPage'

function CartPage() {
    const apiUrl="http://localhost:3000"
    const userId=localStorage.getItem("userId")
    const token=localStorage.getItem("token")
    const [cart,setCart]=useState([])
    const [ttl,setTotal]=useState(0)
    const navigate=useNavigate()
    
    const CartOrder=async()=>{
            const product=await axios.get(`${apiUrl}/cart/view/${userId}`,{
                headers:{
                    Authorization:token
                }
            })
            const cartItem=product.data.cartRes
            const request=cartItem.map(item=> axios.get(`${apiUrl}/product/view/${item.productId}`))

            const responses = await Promise.all(request);
            const products = responses.map((res, i) => ({
                ...cartItem[i],
                ...res.data,
      }));
      console.log(products)

      setCart(products);
      const total=products.reduce((sum,item)=>sum+item.product.price,0)
        setTotal(total)
        }
    
    useEffect(()=>{
       CartOrder() 
    },[])

    
    
  return (
        <section class=" relative ">
            <Header/>
        <div class="w-full max-w-7xl px-4 md:px-5 lg-6 mx-auto">
            
                <h2 class="title font-manrope py-10 font-bold text-4xl leading-10 mb-8 text-center text-black">Shopping Cart
                </h2>
                {cart.map((item,index)=><CartList key={index} cartrefresh={CartOrder} title={item.product.ProductName} id={item.product._id} desc={item.product.description} quantity={item.product.quantity} price={item.product.price}/>)}
                <div class="flex flex-col md:flex-row items-center md:items-center justify-between lg:px-6 pb-6 border-b border-gray-200 max-lg:max-w-lg max-lg:mx-auto">
                    <h5 class="text-gray-900 font-manrope font-semibold text-2xl leading-9 w-full max-md:text-center max-md:mb-4">Subtotal</h5>

                    <div class="flex items-center justify-between gap-5 ">
                        
                        <h6 class="font-manrope font-bold text-3xl lead-10 text-indigo-600">{ttl}</h6>
                    </div>
                </div>
                <div class="max-lg:max-w-lg max-lg:mx-auto">
                    <p class="font-normal text-base leading-7 text-gray-500 text-center mb-5 mt-6">Shipping taxes, and discounts
                        calculated
                        at checkout</p>
                    <button onClick={()=> navigate("/pay",{state:{total:ttl}})}
                        class="rounded-full py-4 px-6 bg-indigo-600 text-white font-semibold text-lg w-full text-center transition-all duration-500 hover:bg-indigo-700 ">Checkout</button>
    
                </div>
        </div>
    </section>
                                            
  )
}

export default CartPage