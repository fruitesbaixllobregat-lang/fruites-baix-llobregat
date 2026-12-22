# El día de la entrega

Se hace con la empresa delante, desde un ordenador. Todo queda a su nombre desde el principio.

## Antes de ir: que te pasen

- [x] Número de WhatsApp de ventas: 687 548 240
- [ ] NIF, datos del Registro Mercantil y domicilio social
- [ ] Confirmación de teléfono (933 350 096), correo (info@fruitesdelbaixllobregat.com) y puestos (5007, 5037, 5038)
- [ ] Logo en SVG, AI o PDF
- [ ] Quién tiene la cuenta de **Cloudflare** donde ya está `fruitesdelbaixllobregat.com` (registrado el 22/04/2025, caduca el 22/04/2027)
- [ ] Una cuenta de Google de la empresa, con acceso ese día (contraseña y móvil a mano)

Los datos van en `src/data/company.ts`. Conviene dejarlos puestos antes de ir.

## 1. Hoja de productos y fotos

1. Con la cuenta de la empresa, abrir https://sheets.new y ponerle nombre: «Productos web».
2. Extensiones → Apps Script. Borrar lo que haya, pegar `apps-script/Codigo.gs` y guardar.
3. Elegir la función `instalar` → Ejecutar → aceptar permisos. Google avisa de que la app no está verificada: es normal, el código es vuestro. Configuración avanzada → continuar.
4. Implementar → Nueva implementación → Aplicación web. Ejecutar como **Yo**, acceso **Cualquier usuario**.
5. Copiar la dirección que termina en `/exec`. Al abrirla deben verse letras con `"productos":[]`.
6. Volver a la hoja y recargar: aparece el menú **Web**. Marcar tres o cuatro productos de prueba.

Se crea solo en su Drive:

```text
Web Fruites del Baix Llobregat/
├── Productos web            la hoja (catálogo de 54 productos + instrucciones)
├── 1. Fotos web/            fotos de producto (visible con enlace)
├── 2. Logo/                 privada
└── 3. Datos de la empresa/  privada
```

## 2. Código a su nombre

1. Crear su cuenta en github.com con el correo de la empresa.
2. En el repositorio actual: Settings → Transfer ownership → su usuario. Aceptan desde el correo.
3. Que te inviten como colaborador (Settings → Collaborators).

## 3. Publicar en Cloudflare

1. Entrar en **la cuenta de Cloudflare que ya tiene el dominio**. No crear otra: el dominio y la web deben estar en la misma.
2. Workers & Pages → crear → importar repositorio → `fruites-baix-llobregat`.
3. Build: `npm run build` · Deploy: `npx wrangler deploy` · rama: `main`.
4. Settings → Variables and Secrets → `PRODUCTOS_URL` = la dirección `/exec`.
5. Abrir la dirección `*.workers.dev`: deben salir los productos marcados, sin el rótulo «Ejemplo».

## 4. Dominio

`fruitesdelbaixllobregat.com` ya está registrado en Cloudflare y usa sus nameservers: no hay que comprar, transferir ni cambiar nameservers.

1. DNS → Records: hacer una captura o exportar la lista antes de tocar nada.
2. Mirar el registro `mail`. El correo depende de él. Si es un CNAME que apunta al dominio principal, **parar**: hay que cambiarlo primero por la dirección IP actual o se cae el correo.
3. Mirar si hay ya una web en el dominio principal y en `www`, y confirmar que se puede sustituir.
4. Worker → Settings → Domains & Routes → añadir el dominio y `www`. Si avisa de que ya existen registros, sustituir **solo** esos dos. No tocar MX, `mail`, SPF, DKIM ni DMARC.
5. Variables de build: `NEXT_PUBLIC_SITE_URL=https://www.fruitesdelbaixllobregat.com` y `NEXT_PUBLIC_ALLOW_INDEXING=true` (exige tener puesto el NIF). Volver a publicar.
6. Desactivar la dirección `*.workers.dev`. Enviar y recibir un correo de prueba.

## 5. Comprobar juntos

- [ ] Desde un móvil: el botón de WhatsApp abre el chat correcto y «Llamar» marca el número correcto
- [ ] Ellos marcan un producto y suben una foto desde su móvil; sale en la web en uno o dos minutos
- [ ] Han enviado y recibido un correo después de tocar el dominio
- [ ] Google Search Console: alta del dominio y envío de `/sitemap.xml`
- [ ] Ficha de Google de la empresa: añadir la web
- [ ] Textos legales revisados por su gestor o abogado → `legal.reviewed: true`

## 6. Cerrar

- [ ] Darles `docs/GUIA-CLIENTE.md`
- [ ] Contraseñas en su gestor de contraseñas, no en la carpeta de Drive
- [ ] Borrar el proyecto de prueba de tu Vercel
