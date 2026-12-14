# Incorporación de roles y administración en YourBaby

En esta migración añado dos campos a la tabla usuarios:

- rol: identifica los permisos de la cuenta. Los valores previstos son usuario y admin.
- activo: indica si la cuenta puede iniciar sesión y utilizar la aplicación.

## 1. Añadir los campos a MySQL

Ejecuto estas sentencias una sola vez desde phpMyAdmin, seleccionando la base de datos yourbaby:

    ALTER TABLE usuarios
    ADD COLUMN rol VARCHAR(20) NOT NULL DEFAULT 'usuario';

    ALTER TABLE usuarios
    ADD COLUMN activo TINYINT(1) NOT NULL DEFAULT 1;

Los usuarios que ya existen conservan sus cuentas y reciben automáticamente el rol usuario y el estado activo.

## 2. Elegir la primera cuenta administradora

Primero registro una cuenta normal desde YourBaby. Después, desde phpMyAdmin, promociono únicamente esa cuenta:

    UPDATE usuarios
    SET rol = 'admin'
    WHERE nombre_usuario = 'MI_NOMBRE_DE_USUARIO';

Sustituyo MI_NOMBRE_DE_USUARIO por el nombre exacto de la cuenta que quiero convertir en administradora. Compruebo después que solo esa cuenta tiene el rol admin.

No añado ningún campo de rol al formulario de registro: cualquier persona que se registre recibe siempre el rol usuario.

## 3. Comprobaciones recomendadas

- Inicio sesión con la cuenta administradora y compruebo que aparece el panel.
- Inicio sesión con una cuenta normal y compruebo que no aparece el panel.
- Intento acceder a /api/admin/usuarios con una cuenta normal y compruebo que el servidor responde 403.
- Desactivo una cuenta de prueba y compruebo que ya no puede iniciar sesión.
- Reactivo esa cuenta y compruebo que puede volver a entrar.
- Compruebo que el administrador no puede desactivarse a sí mismo ni desactivar al último administrador activo.

La administración no elimina cuentas físicamente. De esta forma conservo los registros asociados a cada usuario y puedo recuperar una cuenta desactivada.
