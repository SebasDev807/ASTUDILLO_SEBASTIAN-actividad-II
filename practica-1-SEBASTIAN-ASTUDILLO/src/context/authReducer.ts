export interface AuthState {
    isAuthenticated: boolean;
    user?: { name: string };
}


export type AuthAction =
    | { type: "LOGIN"; payload: { name: string } }
    | { type: "LOGOUT" };

export const authReducer = (state: AuthState, action: AuthAction): AuthState => {


    switch (action.type) {

        case 'LOGIN':

            return { isAuthenticated: true, user: { name: action.payload.name } }

        case 'LOGOUT':

            return { isAuthenticated: false, user: { name: '' } }

        default:
            return state;
    }
}
