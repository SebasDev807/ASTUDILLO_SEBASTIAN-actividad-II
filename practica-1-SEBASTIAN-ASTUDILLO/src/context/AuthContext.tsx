import React, { createContext } from "react";
import type { AuthAction, AuthState } from "./authReducer";


//El context de react permite compartir datos entre componentes sin oasar props manualmente a través de la jerarquía de componentes.
interface AuthContextType {
    state: AuthState;
    dispatch: React.Dispatch<AuthAction>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);
