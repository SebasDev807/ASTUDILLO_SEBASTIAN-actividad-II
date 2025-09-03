export const formatImageName = (filename: string) => {
    // 1. Quitar la extensión
    const nameWithoutExt = filename.split(".")[0];
    // 2. Reemplazar guiones por espacios
    const nameWithSpaces = nameWithoutExt.replace(/-/g, " ");
    // 3. Capitalizar cada palabra
    const capitalized = nameWithSpaces.replace(/\b\w/g, char => char.toUpperCase());
    return capitalized;
};