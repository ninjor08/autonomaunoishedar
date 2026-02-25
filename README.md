# ACTIVIDAD AUTÓNOMA 1 - DARIO ALEXANDER HERRERA

## Desarrollo de Login con Autenticación Local y Protección de Rutas en Angular

### Descripción del Proyecto
Este proyecto consiste en el desarrollo de un componente de inicio de sesión (Login) en Angular que permite autenticar usuarios mediante una API local simulada utilizando JSON Server. 
Se implementó un sistema de protección de rutas mediante guardianes (Guards), garantizando que únicamente los usuarios autenticados puedan acceder a las secciones protegidas de la aplicación.

### Objetivo

Desarrollar un sistema de autenticación local en Angular que permita:
- Validar credenciales desde una API local.
- Proteger rutas mediante Guards.
- Gestionar el estado de autenticación del usuario.
- Consumir datos desde un único archivo JSON.
- Publicar el proyecto en GitHub.

### Estructura del Proyecto

- login → Componente de autenticación.
- auth.service.ts → Servicio para validación de credenciales.
- auth.guard.ts → Guard para proteger rutas.
- db.json → Base de datos local (usuarios y productos).
- catalogo-api → Consumo de productos desde la API local.
