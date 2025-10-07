import axios from 'axios'
import React from 'react'

function UserTable({fname,lname,uname,uid, userFetch}) {
  const token=localStorage.getItem("token")
  const apiUrl="http://localhost:3000"

    const removeUser=async()=>{
        await axios.delete(`${apiUrl}/user/delete/${uid}`,{
            headers:{
                Authorization:token
            }
        })
        userFetch()
    }
  return (
   
        <tbody>
            <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
                <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                    {fname}
                </th>
                <td class="px-6 py-4">
                    {lname}
                    
                </td>
                <td class="px-6 py-4">
                    {uname}
                    
                </td>
                <td class="px-6 py-4 text-right">
                    <a href="#" onClick={()=>removeUser()} class="font-medium text-red-600 dark:text-red-500 hover:underline">Remove</a>
                </td>
            </tr>
            
        </tbody>
    
  )
}

export default UserTable