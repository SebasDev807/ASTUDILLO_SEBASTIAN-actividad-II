import { formatImageName } from "../common/utils/formatImageName";

interface Props {
  image: string;
}

export const ImageCard = ({ image }: Props) => {
  return (
    <div className="relative overflow-hidden rounded-lg shadow-lg cursor-pointer transform transition-transform hover:scale-105 animate__animated animate__fadeIn">
      
      <img
        src={`https://electiva5-api.apolobyte.top/uploads/${image}`}
        alt={formatImageName(image)}
        className="w-full h-48 object-cover"
      />

   
      <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
        <p className="text-white text-lg font-semibold text-center px-2">
          {formatImageName(image)}
        </p>
      </div>
    </div>
  );
};
