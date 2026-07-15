import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "../../hooks/useAuth"
import Loading from "../utils/Loading"

export default function ProtectedRoute(){
    const {user, isLoading} = useAuth()
    
    if (isLoading) {
        <Loading/>
    }
    if (!user) {
        return <Navigate to="/login" replace />
    }
    return (
        <Outlet/>
    )
}