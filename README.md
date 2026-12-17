# Food Store

Aplicación web full-stack para la gestión y realización de pedidos de comida. El proyecto está dividido en dos partes independientes: una API REST desarrollada con **FastAPI** (backend) y una SPA construida con **React + TypeScript** (frontend).

## ¿Qué permite hacer?

* **Clientes:** explorar el catálogo con búsqueda y filtros por categoría, armar un carrito de compras, confirmar pedidos y consultar o cancelar sus pedidos desde su historial.
* **Administradores:** acceder a un panel de control con resumen de métricas del negocio, ABM de categorías y productos (incluyendo stock y disponibilidad), gestión de estados de pedidos y activación/desactivación de usuarios.
* **Autenticación:** registro e inicio de sesión con cookies `HttpOnly` y control de acceso por roles (`user` y `admin`).

## Estructura del repositorio

```text
.
├── back/     # API REST en FastAPI (ver back/README.md)
└── front/    # Aplicación web en React + TypeScript (ver front/README.md)
