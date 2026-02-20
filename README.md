# Cine-Keepers - Angular 21 Movie Tracker

**Cine-Keepers** es una aplicación web para gestionar una colección personal de películas, desarrollada con **Angular 21** y **Supabase** como backend.

##   Características
- **Autenticación JWT**: Registro e inicio de sesión gestionado por Supabase.
- **CRUD Completo**: Añadir, listar, actualizar estado (Visto/Pendiente) y eliminar películas de tu colección.
- **Gestión de Roles**: Distinción entre Usuario (gestiona su lista) y Administrador (acceso a panel de estadísticas).
- **Integración con TMDB**: Listado de películas populares en tiempo real.
- **Feedback Visual**: Spinner de carga y notificaciones tipo Toast para operaciones.

##  Instalación y Uso
1. Clonar el repositorio.
2. Ejecutar `npm install` para instalar las dependencias.
3. Configurar las variables en `src/environments/environment.ts` con tus claves de Supabase y TMDB.
4. Lanzar el servidor de desarrollo: `ng serve`.

## Cuentas de Prueba
- **Admin**: `ejemplo@dwes.com` / `contra`
- **Usuario**: `localhost.unspoiled290@passmail.com` / `111111`

##  Despliegue
La aplicación se encuentra desplegada en: **https://cine-keepers.vercel.app/login**
