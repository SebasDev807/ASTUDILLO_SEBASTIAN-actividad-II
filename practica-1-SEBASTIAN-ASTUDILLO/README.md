# Retos React + TypeScript

Este documento resume de manera clara los ejercicios de la guía.

---

## 📌 Reto 1: Hooks, Interfaces y Estados

1. Crear un proyecto llamado **practica-1-NOMBRE-APELLIDO**.
2. Crear un componente en React que muestre un mensaje de bienvenida (TypeScript).
3. Crear una **interface Animal** con: `name`, `age`, `color`, `isPet`, `height`.
4. Crear una lista `animals` con al menos 5 objetos del tipo **Animal**.
5. Usar `.map` para mostrar los valores de cada animal.
6. Mostrar en pantalla el estado `isPet` usando un operador ternario.
7. Crear una función asíncrona que obtenga datos de:  
   👉 `https://electiva5-api.apolobyte.top/animals`
8. Convertir `animals` en un **useState**, actualizar los datos con la función asíncrona y mostrarlos en pantalla al dar clic en un botón.

---

## 📌 Reto 2: Gestión de imágenes

1. Crear un componente **ImageManager.tsx** e importarlo en `App.tsx`.
2. Crear un **useState** llamado `impages` con tipo `<string[] | undefined>`.
3. Crear una función asíncrona **fetchImageList** que obtenga los datos desde:  
   👉 `https://electiva5-api.apolobyte.top/list-images`
4. Actualizar el estado con `setImages` al recibir los datos.
5. Usar **useEffect** para ejecutar `fetchImageList()` una sola vez.
6. Listar imágenes con `.map`, mostrando nombre e imagen:  

   ```tsx
   <li key={index}>
     <h3>{value}</h3>
     <img src={`https://electiva5-api.apolobyte.top/uploads/${value}`} alt="" />
   </li>
   ```

---

## 📌 Reto 3: Inventario

1. Crear un componente con un **h1** que muestre "Inventario".
2. Crear interface **Category** con: `name`, `description`.
3. Crear interface **Product** con:  
   - `name`, `description`, `image_url`, `category` (tipo Category)  
   - `quantity`, `price`, `height`, `width`, `length`, `isEnabled`
4. Crear lista `products` de al menos 5 objetos (cada uno con categoría).
5. Usar `.map` para mostrar los valores de cada producto.
6. Convertir `products` en un **useState**.
7. Crear una función asíncrona que obtenga datos de:  
   👉 `https://electiva5-api.apolobyte.top/products`  
   y mostrarlos en consola.
8. Actualizar `products` con la función asíncrona y mostrar nombre, edad y color en pantalla al dar clic en un botón.
9. Validar con operador ternario que los productos solo se muestren si `isEnabled` es **true**.

---

## 📦 Entrega

1. Comprimir el proyecto sin incluir `node_modules`.
2. Nombrar el archivo: **NOMBRE-APELLIDO-reto-guia-2.7z**  
   Ejemplo: `beto-perez-reto-guia-2.7z`
3. Subir a Classroom.

---

## ✅ Nota final

- Verifica que las funciones asíncronas actualicen correctamente los estados.  
- Consulta la documentación oficial de React y TypeScript si tienes dudas.  
- El objetivo es **manejar estados, listas, interfaces y APIs externas** en un solo componente funcional.
