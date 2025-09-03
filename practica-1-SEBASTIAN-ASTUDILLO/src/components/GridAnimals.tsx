import { CardAnimal } from "./CardAnimal";
import type { Animal } from "../interfaces/animal.interface";

interface Props {
  animals: Animal[];
}

export const GridAnimals = ({ animals }: Props) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
      {animals.map((animal, idx) => (
        <CardAnimal key={idx} animal={animal} />
      ))}
    </div>
  );
};
