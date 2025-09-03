import { LogOut } from "lucide-react"
import { useAuth } from "../hooks/useAuth";

export const LogoutButton = () => {


    const { dispatch } = useAuth();

    const handleLogout = () => {
        dispatch({ type: 'LOGOUT' })
    }


    return (
        <div className="mt-50">
            <button
                onClick={handleLogout}
                className="flex items-center gap-3 w-full p-3 rounded-lg text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer"
            >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
            </button>
        </div>
    )
}
