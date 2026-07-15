# Citas Salud

Aplicación web para administrar pacientes, citas, doctores y usuarios.

## Tecnologías
- Frontend: React + Vite + Bootstrap
- Backend/API: Node.js + Express
- Base de datos: MySQL/MariaDB
- Seguridad: contraseñas con bcrypt y autenticación JWT

## 1. Importar la base de datos
1. Inicia MySQL desde XAMPP, Laragon o el servicio que utilices.
2. Abre phpMyAdmin.
3. Entra en **Importar** y selecciona `database.sql`.
4. Ejecuta la importación.

## 2. Ejecutar la API
Abre una terminal en `citas-salud-api`:

```bash
npm install
npm run dev
```

La API debe quedar en `http://localhost:3000/api`.

Si tu usuario de MySQL tiene contraseña, modifica `citas-salud-api/.env`:

```env
DB_PASSWORD=tu_contraseña
```

## 3. Ejecutar React
Abre otra terminal en `citas-salud-web`:

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`.

## Usuario de prueba
- Correo: `admin@citassalud.com`
- Contraseña: `Admin123`

## API disponible
- `POST /api/auth/login`
- `GET /api/pacientes`
- `POST /api/pacientes`
- `PUT /api/pacientes/:id`
- `DELETE /api/pacientes/:id`

Las rutas de pacientes requieren el token JWT enviado por el frontend.
