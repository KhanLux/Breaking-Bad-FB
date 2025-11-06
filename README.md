# Breaking Bad Fan Site

Aplicación web full-stack dedicada a Breaking Bad con funcionalidades de favoritos, calificaciones y visualización de personajes.

## Características

- 🎭 Visualización de personajes de Breaking Bad con información detallada
- ⭐ Sistema de calificaciones y comentarios
- ❤️ Sistema de favoritos personalizado
- 🔍 Búsqueda en tiempo real de personajes
- 📱 Diseño totalmente responsive
- 🎨 Tarjetas interactivas con efecto flip 3D
- 🔐 Autenticación con Auth0
- 🔥 Integración con Firebase

## Tecnologías

### Frontend
- React 17
- Wouter (routing)
- Bootstrap 5
- React Icons
- SweetAlert2
- Auth0 React
- Firebase

### Backend
- Node.js
- Express
- MySQL
- dotenv para variables de entorno
- CORS

## Instalación

### Requisitos Previos
- Node.js (v14 o superior)
- MySQL (v5.7 o superior)
- npm o yarn

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd Breaking-Bad-FB
```

### 2. Configurar Backend

```bash
cd backend
npm install
```

Crear archivo `.env` basado en `.env.example`:

```bash
cp .env.example .env
```

Editar `.env` con tus credenciales:

```env
PORT=9000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=breaking-bad-bd
```

### 3. Configurar Base de Datos

Crear la base de datos MySQL y las tablas necesarias:

```sql
CREATE DATABASE breaking_bad_bd;
USE breaking_bad_bd;

CREATE TABLE users_ratings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  rating INT NOT NULL,
  comment TEXT,
  user_info VARCHAR(255),
  quote_id INT,
  user_id VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE favs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id VARCHAR(255) NOT NULL,
  quote_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 4. Configurar Frontend

```bash
cd ../frotend
npm install
```

### 5. Ejecutar la Aplicación

Terminal 1 (Backend):
```bash
cd backend
npm start
```

Terminal 2 (Frontend):
```bash
cd frotend
npm start
```

La aplicación estará disponible en:
- Frontend: http://localhost:3000
- Backend: http://localhost:9000

## Mejoras Implementadas

### Seguridad
✅ Protección contra SQL Injection usando consultas parametrizadas
✅ Variables de entorno para credenciales sensibles
✅ Validación de datos en el backend
✅ Manejo adecuado de errores con códigos HTTP

### UX/UI
✅ Búsqueda case-insensitive mejorada
✅ Diseño responsive con breakpoints optimizados
✅ Transiciones y animaciones suaves
✅ Efectos hover mejorados en botones y tarjetas
✅ Input de búsqueda con focus visual mejorado
✅ Gradientes y sombras modernas

### Código
✅ Corrección de bugs en nombres con múltiples espacios
✅ Mejora en grid layout con auto-fit responsive
✅ Código más limpio y mantenible

## Estructura del Proyecto

```
Breaking-Bad-FB/
├── backend/
│   ├── routes.js          # Rutas de la API
│   ├── server.js          # Configuración del servidor
│   ├── package.json
│   ├── .env.example       # Plantilla de variables de entorno
│   └── .gitignore
├── frotend/
│   ├── public/
│   ├── src/
│   │   ├── components/    # Componentes React
│   │   ├── pages/         # Páginas principales
│   │   ├── api/          # Servicios API
│   │   ├── hooks/        # Custom hooks
│   │   └── helpers/      # Funciones auxiliares
│   └── package.json
└── README.md
```

## API Endpoints

### Ratings
- `GET /api/` - Obtener todos los ratings
- `GET /api/ratings/:quote` - Obtener ratings por frase
- `POST /api/` - Crear nuevo rating

### Favoritos
- `GET /api/favs/:user_id` - Obtener favoritos de usuario
- `POST /api/register_fav` - Agregar favorito
- `DELETE /api/favs/:id` - Eliminar favorito

## Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Licencia

Este proyecto es de código abierto y está disponible bajo la licencia ISC.

## Contacto

Para preguntas o sugerencias, por favor abre un issue en el repositorio.
