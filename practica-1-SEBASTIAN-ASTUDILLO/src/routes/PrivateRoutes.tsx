import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"


export default function PrivateRoutes() {

    //Esto se toma del contexto
    const { state } = useAuth();

    if (!state.isAuthenticated) return <Navigate to="/welcome" replace />

    return <Outlet />

}
