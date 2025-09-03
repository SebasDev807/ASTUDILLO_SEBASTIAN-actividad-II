import { useEffect, useState } from "react"
import type { Animal } from "../interfaces/animal.interface"
import { MainLayout } from "../layout/MainLayout"
import { GridAnimals } from "../components/GridAnimals"


const initialState: Animal[] = [{
    name: '',
    color: '',
    age: 0,
    height: 0,
    isPet: false
}]

export const Reto1 = () => {


    const [animals, setAnimals] = useState<Animal[]>(initialState);


    const getAnimals = async () => {
        try {

            const response = await fetch('https://electiva5-api.apolobyte.top/animals');
            const data = await response.json();
            setAnimals(data);
        } catch (error) {
            console.error(`Error al consumir api`);

        }
    }

    useEffect(() => {
        getAnimals();
    }, [])

    useEffect(() => {
        console.log(animals);
    }, [animals])



    return (
        <MainLayout>
            <h1 className="text-3xl text-center">Animales</h1>
            <GridAnimals animals={animals} />
        </MainLayout>
    )
}
