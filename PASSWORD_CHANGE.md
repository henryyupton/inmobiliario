# Cómo cambiar la contraseña del usuario administrador

Si necesitas cambiar la contraseña del usuario administrador en tu entorno de desarrollo, no puedes simplemente modificarla directamente en la base de datos. Esto se debe a que las contraseñas se almacenan de forma segura como *hashes* (cadenas de texto cifradas) y no como texto plano.

Para actualizar la contraseña, debes modificar el script de siembra (`seed.ts`) y volver a sembrar la base de datos. **¡Advertencia!** Este proceso eliminará y recreará tu base de datos de desarrollo, por lo que **perderás todos los datos existentes** (propiedades, configuraciones, etc.) que hayas añadido manualmente. Este método es adecuado solo para entornos de desarrollo.

## Pasos para cambiar la contraseña:

1.  **Detén el servidor backend** si está en ejecución. Puedes hacerlo cerrando la terminal donde lo iniciaste o presionando `Ctrl + C`.

2.  **Abre el archivo `backend/prisma/seed.ts`** en tu editor de código.

3.  **Localiza la línea donde se crea el usuario administrador.** Debería ser similar a esta:

    ```typescript
    await prisma.user.create({
      data: {
        email: 'newadmin@example.com',
        password: hashedPassword,
      },
    });
    ```

4.  **Modifica la contraseña en texto plano** dentro de la función `bcrypt.hash()`. Por ejemplo, si quieres que la nueva contraseña sea `miNuevaContraseñaSegura`:

    ```typescript
    const hashedPassword = await bcrypt.hash('miNuevaContraseñaSegura', 10);
    ```

    Asegúrate de que el `email` sea el mismo que deseas usar para el inicio de sesión.

5.  **Guarda los cambios** en el archivo `seed.ts`.

6.  **Abre tu terminal** y navega hasta el directorio `backend` de tu proyecto:

    ```bash
    cd C:\Users\danie\Desktop\kaluconstruye-inmobiliaria (2)\backend
    ```

7.  **Reinicia y vuelve a sembrar la base de datos.** Este comando eliminará la base de datos actual, aplicará las migraciones y luego ejecutará el script `seed.ts` con la nueva contraseña.

    ```bash
    npx cross-env PRISMA_USER_CONSENT_FOR_DANGEROUS_AI_ACTION="Please continue." npx prisma migrate reset --force
    ```

    Si te pide confirmación, escribe `y` y presiona Enter.

8.  **Inicia el servidor backend** nuevamente:

    ```bash
    npm run dev
    ```

Ahora podrás iniciar sesión en el panel de administración con el email `newadmin@example.com` y la nueva contraseña que especificaste en el paso 4 (`miNuevaContraseñaSegura`).
