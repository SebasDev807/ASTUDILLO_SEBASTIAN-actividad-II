import { useAuth } from "../hooks/useAuth";
import { ActiveLink } from "./ActiveLink";
import { Home, Image, Warehouse } from "lucide-react"; // importa los iconos que quieras de lucide-react
import { LogoutButton } from "./LogoutButton";

interface MenuItem {
    name: string;
    to: string;
    icon: React.JSX.Element;
}

export const Sidebar = () => {

    const { state } = useAuth();

    const menuItems: MenuItem[] = [
        { name: "Hooks, interfaces y estados", to: "/reto_1", icon: <Home className="w-5 h-5" /> },
        { name: "Gestión de imágenes", to: "/reto_2", icon: <Image className="w-5 h-5" /> },
        { name: "Inventario", to: "/reto_3", icon: <Warehouse className="w-5 h-5" /> },
    ];

    return (
        <div className="flex">
            {/* Sidebar */}
            <aside className="fixed top-0 left-0 z-40 w-64 h-screen bg-gray-50 dark:bg-gray-800 shadow-md flex flex-col">
                {/* Header con nombre de usuario */}
                <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {state.user?.name ? `Hola, ${state.user.name}` : "Bienvenido"}
                    </h2>
                </div>

                {/* Menú */}
                <nav className="flex-1 px-4 py-6 overflow-y-auto font-light">
                    <ul className="space-y-3">
                        {menuItems.map((item, idx) => (
                            <li key={idx}>
                                <ActiveLink to={item.to}>
                                    <div className="flex items-center gap-3">
                                        {item.icon}
                                        <span>{item.name}</span>
                                    </div>
                                </ActiveLink>
                            </li>
                        ))}
                    </ul>

                    <LogoutButton />
                </nav>
            </aside>

        </div>
    );
};
