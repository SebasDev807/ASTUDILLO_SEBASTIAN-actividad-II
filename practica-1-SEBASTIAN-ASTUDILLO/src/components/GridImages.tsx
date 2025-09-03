import { ImageCard } from "./ImageCard";

interface Props {
    images: string[];
}

export const GridImages = ({ images }: Props) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">

            {images && images.map((image, idx) => (
                <ImageCard image={image} key={idx} />
            ))}
        </div>
    );
}
