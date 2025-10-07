import { useEffect, useState } from 'react'
import PublicHeader from '../components/PublicHeader'
import axios from 'axios'
import { Navigate, useNavigate } from 'react-router-dom'

function LoginPage() {
    const [signup,SetSignup]=useState(false)
    const [username,setUsername]=useState("")
    const [password,setPassword]=useState("")
    const [firstName,setfirstName]=useState("")
    const [lastName,setlastName]=useState("")
    const apiUrl="http://localhost:3000"
    const navigate=useNavigate()
    const Submit=async(e)=>{
        e.preventDefault()
        try{
            if (!signup){
               const login = await axios.post(`${apiUrl}/user/signin`,{
                    username,
                    password
                })
                localStorage.setItem("token","Bearer "+ login.data.token)
                localStorage.setItem("role",login.data.role)
                localStorage.setItem("userId",login.data.userId)
        if(login.data.role==="user"){
            navigate("/")
        }
        else if(login.data.role==="admin"){
            navigate("/admin")
        }
        }
    else{
               const register= await axios.post(`${apiUrl}/user/register`,{
                    username,
                    password,
                    firstName,
                    lastName
                })
                localStorage.setItem("token","Bearer "+register.data.token)
                localStorage.setItem("role","user")
                localStorage.setItem("userId",register.data.user._id)
                navigate("/")
    }}
    catch(e){
        console.log(e)
    }

    }
    
  return (
    <div className='bg-gray-900 h-screen w-auto'>
        <section class="bg-gray-50 dark:bg-gray-900 py-10">
  <div class="flex flex-col items-center justify-center px-6  mx-auto lg:py-0">
      <div class="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
          <div class="p-6 space-y-4 md:space-y-6 sm:p-8">
              <h1 class="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                  Sign {signup?"up":"in"} to your account 
              </h1>
              <form class="space-y-4 md:space-y-6" action="POST" onSubmit={Submit}>
                {signup?(
                    <div className="space-y-4 md:space-y-6">
                        <div>
                      <label for="email" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">First Name *</label>
                      <input type="text" name="first" value={firstName} onChange={(e)=>setfirstName(e.target.value)} id="email" class="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Enter your First Name" required=""/>
                  </div>
                  <div>
                      <label for="email" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Last Name</label>
                      <input type="text" name="last" value={lastName} onChange={(e)=>setlastName(e.target.value)} id="email" class="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Enter your Last Name" required=""/>
                  </div>
                    </div>
                ):(<div></div>)}
                  <div>
                      <label for="email" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your email *</label>
                      <input type="email" name="email" id="email" value={username} onChange={(e)=>setUsername(e.target.value)} class="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="name@company.com" required=""/>
                  </div>
                  <div>
                      <label for="password" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Password *</label>
                      <input type="password" name="password" id="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="••••••••" class="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required=""/>
                  </div>
                  <button type="button" onClick={Submit} class="w-full text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">{signup?"Sign up":"Sign in"}</button>
                  <p class="text-sm font-light text-gray-500 dark:text-gray-400">
                      {signup?"Already have an Account?":"Don’t have an account yet?"} <a href="#" onClick={()=>SetSignup(!signup)} class="font-medium text-blue-600 hover:underline dark:text-blue-500">{signup?"Sign in":"Sign up"}</a>
                  </p>
              </form>
          </div>
      </div>
  </div>
</section>
</div>

  )
}

export default LoginPage