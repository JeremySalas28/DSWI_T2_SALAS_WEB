--_Aplicación de Biblioteca (Libros + Préstamos)_--
Descripción rápida
Este proyecto está hecho con React y TypeScript, usando Vite para el frontend. Se conecta a una API REST hecha en .NET para manejar libros y préstamos. Usa axios para las llamadas HTTP y react-router para las rutas.

¿Qué necesito?
Tener instalado Node.js (versión 16 o superior)

Tener instalado el SDK de .NET

Tener npm disponible en la terminal

¿Cómo lo ejecuto?
1. Primero arranca el backend (.NET API)
Abre una terminal y ve al proyecto del backend. Ejecuta el siguiente comando para iniciar la API:

dotnet run --project src\Library.API\Library.API.csproj

Esto levanta la API en http://localhost:5185 por defecto.

2. Luego arranca el frontend (React + Vite)
Abre otra terminal y ve al proyecto del frontend. Ejecuta estos pasos:

Instala las dependencias con npm install

(Opcional) Copia el archivo .env.example a .env si necesitas cambiar la URL de la API

Si tu backend está en otro puerto, edita VITE_API_URL en .env

Ejecuta el servidor con npm run dev

Esto abrirá la app en http://localhost:5173

Notas útiles
Asegúrate de tener ambos servidores corriendo (API y frontend)

Si la app no carga, revisa que VITE_API_URL apunte bien al backend

Puedes editar .env con cualquier editor de texto como VSCode