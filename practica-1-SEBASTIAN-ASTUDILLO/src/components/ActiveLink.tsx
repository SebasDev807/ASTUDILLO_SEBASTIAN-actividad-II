import { NavLink } from "react-router-dom";

interface Props {
    to: string;
    children: React.ReactNode;
}

//Ruta que cambia de color cuando una pagina esta activa
export const ActiveLink = ({ to, children, }: Props) => {
    return (
        <NavLink
            to={to}
            className={({ isActive }) =>
                `flex text-[14px] items-center justify-between p-3 rounded-lg transition-colors ${isActive
                    ? "bg-sky-500 text-white"
                    : "text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                }`
            }
        >
            <span>{children}</span>


        </NavLink>
    );
};
