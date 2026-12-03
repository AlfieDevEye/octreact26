import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const AuthGuard = ({token, redirectPath="/login", children}) => {
    if (!token) {
        return <Navigate to={redirectPath} />
    }
    return children?children:<Outlet />
}

export default AuthGuard