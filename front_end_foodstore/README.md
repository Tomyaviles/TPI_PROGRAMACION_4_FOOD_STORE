# Food Store — Frontend

Aplicación web en **React + TypeScript** para el sistema de pedidos de comida **Food Store**. Consume la API REST del backend FastAPI (`/api/v1`) usando cookies `HttpOnly` para la sesión.

## Stack tecnológico

* **Core:** React 19, TypeScript (`strict: true`), Vite
* **Estilos:** Tailwind CSS v4 (`@tailwindcss/vite`)
* **Estado del servidor:** TanStack Query v5
* **Formularios y tablas:** TanStack Form v1 y TanStack Table v8
* **Estado del cliente:** Zustand v5 (con `persist`)
* **Navegación y HTTP:** React Router v7 y Axios (`withCredentials: true`)

## Requisitos previos

* Node.js 20.19 o superior
* pnpm 9 o superior
* Backend corriendo en `http://localhost:8000` (con `FRONTEND_ORIGIN=http://localhost:5173`)


## Instalación y ejecución

`bash
cd frontend
pnpm install
cp .env.example .env
pnpm dev `

## Estructuctura del proyecto
src/
├── shared/    # Instancia de Axios, manejo de errores, QueryClient, UI base y Layout
├── store/     # authStore (sesión) y cartStore (carrito) con Zustand
├── routes/    # AppRouter y ProtectedRoute (protección por sesión y rol)
└── features/  # Módulos por dominio: auth, categorias, productos, pedidos, usuarios


## Variables de entorno
* Crear frontend/.env a partir de frontend/.env.example:
VITE_API_URL=http://localhost:8000/api/v1


## Pantallas principales
**Públicas:** Catálogo (/), Carrito (/carrito), Login (/login), Registro (/register), Acceso denegado (/unauthorized)

**Cliente (user / sesión):** Checkout (/checkout) y Mis pedidos (/mis-pedidos)

**Administración (admin):** Resumen (/admin/resumen), Categorías (/admin/categorias), Productos y stock (/admin/productos), Pedidos (/admin/pedidos) y Usuarios (/admin/usuarios)


## Usuario administrador (seed)
**Usuario:** admin

**Contraseña:** Admin1234!




