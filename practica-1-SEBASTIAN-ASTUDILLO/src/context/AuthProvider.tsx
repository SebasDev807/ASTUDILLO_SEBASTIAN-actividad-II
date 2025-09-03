//El provider esparce las propiedades a los componentes hijos


import { useEffect, useReducer } from "react";
import { AuthContext } from "./AuthContext";
import { authReducer, type AuthState } from "./authReducer";

interface Props {
    children: React.ReactNode;
}


const initialState: AuthState = {
    isAuthenticated: false
}

const initStateFromLocalStorage = (initialArg: AuthState) => {
    const saved = localStorage.getItem('auth');
    return saved ? JSON.parse(saved) : initialArg;
}

export const AuthProvider = ({ children }: Props) => {

    const [state, dispatch] = useReducer(authReducer, initialState, initStateFromLocalStorage);

    useEffect(() => {
        localStorage.setItem('auth', JSON.stringify(state));
    }, [state])


    return (
        <AuthContext.Provider value={{ state, dispatch }}>
            {children}
        </AuthContext.Provider>
    )
}
