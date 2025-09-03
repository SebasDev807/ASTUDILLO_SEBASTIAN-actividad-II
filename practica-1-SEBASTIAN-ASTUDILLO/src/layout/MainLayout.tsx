import { Sidebar } from "../components/Sidebar";

export const MainLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="min-h-screen bg-red-50 flex">
            <Sidebar />

            {/* Contenido principal */}
            <main className="flex-1 ml-64 flex justify-center items-start p-6">
                <div className="w-full max-w-4xl">
                    {children}
                </div>
            </main>


        </div>
    );
};
