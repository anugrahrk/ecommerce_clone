import React, { useEffect, useState } from 'react'
import PublicHeader from '../components/PublicHeader'
import UserTable from '../components/UserTable'
import axios from 'axios'

function AdminPage() {
    const [user,setUser]=useState([])
  const apiUrl="http://localhost:3000"
  const token=localStorage.getItem("token")

    const fetchUser=async()=>{
        const UserDetails=await axios.get(`${apiUrl}/user/view`,{
            headers:{
                Authorization:token
            }
        })
        setUser(UserDetails.data.FindUser)
    }
    useEffect(()=>{
        
    fetchUser()
    },[])

  return (
    <div className='h-screen w-auto dark:bg-gray-800'>
        <PublicHeader/>
<div className='flex justify-center pt-15'>
<div class="relative overflow-x-auto shadow-md sm:rounded-lg">
     <div><table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
                <th scope="col" class="px-6 py-3">
                    first name
                </th>
                <th scope="col" class="px-6 py-3">
                    last name
                </th>
                <th scope="col" class="px-6 py-3">
                    username
                </th>
                <th scope="col" class="px-6 py-3">
                    Action
                </th>
            </tr>
        </thead>
    {user.map((item,index)=><UserTable key={index} userFetch={fetchUser} uname={item.username} lname={item.lastName} fname={item.firstName} uid={item._id}/>)}
    </table></div>
</div>
</div>
</div>
  )
}

export default AdminPage