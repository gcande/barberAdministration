# Setup del panel administrativo

## 1. Variables de entorno

Copia `.env.example` a `.env` y completa:

```bash
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-anon-key
```

## 2. Base de datos y seguridad

Ejecuta `supabase/schema.sql` completo en el SQL Editor de Supabase.

El script crea:

- `landing_sections`
- `appointments`
- policies de Row Level Security
- funcion `public.is_admin()`
- usuario admin inicial si no existe

## 3. Admin inicial

Por defecto:

```text
Email: admin@admin.com
Password: 1234
```

Antes de produccion, cambia estos valores al inicio de `supabase/schema.sql`:

```sql
admin_email text := 'admin@admin.com';
admin_password text := '1234';
```

El rol admin se guarda en `raw_app_meta_data` como:

```json
{
  "role": "admin"
}
```

## 4. Acceso

```text
/admin/login
```

Si cambias el rol de un usuario que ya tenia sesion abierta, cierra sesion y vuelve a entrar para renovar el JWT.

## 5. Reglas de acceso

- La landing puede leer `landing_sections`.
- Solo admins pueden modificar secciones.
- Cualquier visitante puede crear una cita.
- Solo admins pueden ver o actualizar citas.
