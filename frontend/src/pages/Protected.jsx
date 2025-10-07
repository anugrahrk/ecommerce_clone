import React from 'react'
import { Navigate } from 'react-router-dom'

function Protected({children,allowedRole}) {
  const user=localStorage.getItem("role")
    if(!user) return <Navigate to="/auth" replace></Navigate>
    if (!allowedRole.includes(user)) return <Navigate to="/" replace></Navigate>
    return children
}

export default Protected