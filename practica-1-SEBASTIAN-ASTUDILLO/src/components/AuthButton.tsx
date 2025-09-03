import { useAuth } from "../hooks/useAuth";


interface Props {
    name: string;
}

export const AuthButton = ({ name }: Props) => {


    const { dispatch } = useAuth();

    const handleLogin = () => {
        dispatch({ type: 'LOGIN', payload: { name } })
    }


    return (
        <button
            className="btn-secondary"
            onClick={handleLogin}
        >
            Ingresar
        </button>
    )
}
