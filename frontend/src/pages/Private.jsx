import React from 'react'
import { Navigate } from 'react-router-dom'
import LoginPage from './LoginPage'

function Private({ children }) {
    const isAuth=localStorage.getItem("token")
  return isAuth? children : <Navigate to="/auth" replace/>
}

export default Private