import { useState } from "react";
import type { Animal } from "../interfaces/animal.interface";

interface Props {
    animal: Animal;
}

export const CardAnimal = ({ animal }: Props) => {

    const [showInfo, setShowInfo] = useState(false);

    const toggleInfo = () => setShowInfo(!showInfo);

    return (
        <div
            onClick={toggleInfo}
            className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-4 flex flex-col items-center text-center transition-transform hover:scale-105 cursor-pointer animate__animated animate__fadeIn">
        
            <div className="text-6xl mb-4">
                {animal.isPet ? "🐶" : "🐱"}
            </div>

    
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{animal.name}</h3>

       

            {showInfo && (
                <div className="mt-3 p-2 bg-gray-100 dark:bg-gray-700 rounded-lg w-full text-sm text-gray-700 dark:text-gray-200">
                    <p className="text-sm text-gray-500 dark:text-gray-300">Edad: {animal.age} años</p>
                    <p className="text-sm text-gray-500 dark:text-gray-300">Color: {animal.color}</p>

                    <p
                        className={`mt-2 text-sm font-medium ${animal.isPet ? "text-green-600" : "text-red-600"
                            }`}
                    >
                        {animal.isPet ? "Es una mascota" : "No es mascota"}
                    </p>
                </div>
            )}
        </div>

    );
};
