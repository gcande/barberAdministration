# Royal Gentlemen - Barberia Premium

Landing premium para barberia con panel administrativo, reservas de clientes y backend seguro en Supabase.

## Funciones

- Landing publica responsive para servicios, barberos, precios, reservas, testimonios y contacto.
- Contenido editable desde `/admin`.
- Login administrativo en `/admin/login` con Supabase Auth.
- Proteccion de rutas en frontend para usuarios con `app_metadata.role = "admin"`.
- Seguridad real en base de datos con Row Level Security.
- Formulario publico de citas conectado a Supabase.
- Panel para consultar citas solicitadas y cambiar su estado.
- Datos base locales para que la landing siga renderizando aunque Supabase no este configurado.

## Stack

- React 19 + Vite
- React Router
- Tailwind CSS
- React Hook Form
- Lucide React
- Supabase Auth + Database + RLS

## Instalacion

```bash
npm install
npm run dev
```

La app local queda normalmente en:

```text
http://localhost:5173/
```

## Configuracion de Supabase

1. Crea un proyecto en Supabase.
2. Copia `.env.example` a `.env`.
3. Completa las variables:

```bash
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-anon-key
```

4. Ejecuta `supabase/schema.sql` completo en el SQL Editor de Supabase.
5. Entra al panel:

```text
http://localhost:5173/admin/login
```

## Usuario admin inicial

El script SQL crea o actualiza este usuario si no existe:

```text
Email: admin@admin.com
Password: 1234
Rol: admin
```

Consideracion importante: cambia esos valores al inicio de `supabase/schema.sql` antes de ejecutar en produccion:

```sql
admin_email text := 'admin@admin.com';
admin_password text := '1234';
```

Si el usuario ya existe, el script garantiza que tenga `raw_app_meta_data.role = "admin"`. Despues de cambiar el rol, cierra sesion y vuelve a iniciar sesion para renovar el JWT.

## Seguridad

- `landing_sections` permite lectura publica para mostrar la landing.
- `landing_sections` solo permite escritura a usuarios autenticados con rol admin.
- `appointments` permite `insert` publico para que un cliente solicite una cita.
- `appointments` no permite lectura publica.
- `appointments` solo permite lectura, actualizacion y gestion completa a admins.
- Las policies usan la funcion `public.is_admin()`, que revisa el rol dentro del JWT de Supabase.

## Estructura relevante

```text
src/
  components/
    Booking.jsx
    ProtectedRoute.jsx
  data/
    landingDefaults.js
  hooks/
    useLandingContent.js
  lib/
    supabase.js
  pages/
    AdminDashboard.jsx
    AdminLogin.jsx
    Home.jsx
supabase/
  schema.sql
```

## Comandos

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## Consideraciones

- No subas `.env` al repositorio.
- La `anon key` de Supabase puede estar en frontend; la seguridad depende de RLS, no de ocultar esa key.
- Para produccion, usa una contrasena admin fuerte.
- Si cambias el email o password del admin en SQL y el usuario ya existe, el script no reemplaza una contrasena existente por defecto; puedes cambiarla desde Supabase Auth o ajustar el bloque SQL si necesitas forzarla.
- Si ya tenias una tabla `appointments`, el script rellena campos faltantes antes de aplicar `NOT NULL`.
- Vite puede advertir sobre la version de Node. Usa Node `20.19+` o `22.12+`.
