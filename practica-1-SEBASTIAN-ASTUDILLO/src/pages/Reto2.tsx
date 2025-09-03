import { useEffect, useState } from 'react'
import { MainLayout } from '../layout/MainLayout'
import { GridImages } from '../components/GridImages'

export const Reto2 = () => {

  const [images, setImages] = useState<string[] | undefined>([])


  const getImages = async () => {
    const response = await fetch('https://electiva5-api.apolobyte.top/list-images');
    const data = await response.json();
    setImages(data.images)
  }

  useEffect(() => {
    getImages();
  }, [])

  return (
    <MainLayout>
      <h1 className='text-3xl text-center'>Gestión de imagenes</h1>
      <GridImages images={images ?? []} />
    </MainLayout>
  )
}
