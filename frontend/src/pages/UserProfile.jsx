import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Modal from '../components/Modal'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function UserProfile() {
    const [edit,setEdit]=useState(false)
    const apiUrl="http://localhost:3000"
    const token=localStorage.getItem("token")
    const [user,setUser]=useState([])
    const navigate=useNavigate()
    useEffect(()=>{
        const UserDetails=async()=>{
            const UserP=await axios.get(`${apiUrl}/user/view/profile`,{
                headers:{
                    Authorization:token
                }
            })
            setUser(UserP.data)
        }
        UserDetails()
    },[])

  return (
    <div className='bg-gray-900 h-svh'>
        <Header/>
        <div className='flex justify-end px-10 py-5'>
            {/* <button type="button" onClick={()=>setEdit(!edit)} class="text-gray-900 hover:text-white border border-gray-800 hover:bg-gray-900 focus:ring-4 focus:outline-none focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 dark:border-gray-600 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-gray-800">Edit</button> */}

            <button type="button" onClick={()=>{localStorage.removeItem("token")
            navigate('/auth')
            }} class="text-red-700 hover:text-white border border-red-700 hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 dark:border-red-500 dark:text-red-500 dark:hover:text-white dark:hover:bg-red-600 dark:focus:ring-red-900">Logout</button></div>

        <div className='flex justify-center py-10'>
            {/* {edit && <Modal onClose={() => setEdit(false)} />} */}
            <div class="bg-white overflow-hidden shadow rounded-lg border">
    <div class="px-4 py-5 sm:px-6">
        <h3 class="text-lg leading-6 font-medium text-gray-900">
            User Profile
        </h3>
        <p class="mt-1 max-w-2xl text-sm text-gray-500">
            This is some information about the user.
        </p>
    </div>
    <div class="border-t border-gray-200 px-4 py-5 sm:p-0">
        <dl class="sm:divide-y sm:divide-gray-200">
            <div class="py-3 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt class="text-sm font-medium text-gray-500">
                    Frist name
                </dt>
                <dd class="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                    {user.firstName}
                </dd>
            </div>
            <div class="py-3 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt class="text-sm font-medium text-gray-500">
                    Last name
                </dt>
                <dd class="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                    {user.lastName}
                </dd>
            </div>
            <div class="py-3 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt class="text-sm font-medium text-gray-500">
                    Email Address
                </dt>
                <dd class="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                    {user.username}
                </dd>
            </div>
            {/* <div class="py-3 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt class="text-sm font-medium text-gray-500">
                    Address
                </dt>
                <dd class="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                    123 Main St<br/>
                     Anytown, USA 12345
                </dd>
            </div> */}
        </dl>
    </div>
</div>
        </div>
        </div>
  )
}

export default UserProfile