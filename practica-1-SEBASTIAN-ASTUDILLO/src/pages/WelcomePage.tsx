import React, { useState } from "react";
import { AuthButton } from "../components/AuthButton";
import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router-dom";

export default function WelcomePage() {

    const [name, setName] = useState("");

    const { state } = useAuth();

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setName(event.target.value);
    }



    //Si el usuario esta autenticado no es necesario autenticar de nuevo, por lo tanto redirige a la pagina de inicio
    return state.isAuthenticated ? <Navigate to='/reto_1' /> : (
        <main className="welcome-container text-slate-200 flex flex-col items-center gap-4 animate__animated animate__fadeIn animate__faster">
            <h1 className="text-4xl text-sky-600 font-bold">
                Bienvenido a mi aplicación
            </h1>

            <h2 className="text-xl text-center font-medium text-slate-200">
                Herramientas visuales de programación
            </h2>

            <p className="text-g text-gray-400 max-w-xs text-center">
                Esta es la segunda práctica del curso. Aquí trabajaremos con{" "}
                <span className="font-medium text-blue-500">React</span>.
            </p>

            {/* Input para el nombre */}
            <input
                type="text"
                placeholder="Escribe tu nombre..."
                value={name}
                onChange={handleChange}
                className="mt-4 px-3 py-2 rounded-lg border border-slate-600 bg-slate-800 text-slate-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />

            {/* Mensaje de validación */}
            {name.trim() === "" ? (
                <p className="text-red-400 text-sm">
                    ingresa tu nombre para continuar
                </p>
            ) : (
                <AuthButton name={name} />
            )}
        </main>
    );
}
