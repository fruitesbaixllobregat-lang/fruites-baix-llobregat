# Revisión comercial

Para una vista previa local usa `npm ci`, `npm run build` y `npm run preview`. La compilación normal bloquea la indexación por defecto.

La rama main de Workers Builds activa la indexación automáticamente. Para compilar fuera de Workers Builds configura `NEXT_PUBLIC_ALLOW_INDEXING=true` durante la compilación o usa `npm run build:production`. No basta con cambiar la variable en el Worker después de compilar el HTML. Verifica en ambos dominios que la portada comercial permite indexar, que /robots.txt permite el acceso y que /sitemap.xml apunta a las URL canónicas. Las páginas legales siguen excluidas hasta su revisión.

## Mantenimiento

- Las campañas se agrupan en TodayProducts por estaciones meteorológicas de Madrid. Son orientativas. La fruta de temporada permanece en todos los filtros. Los nombres, variedades y orígenes están en products.items de los seis archivos de messages.
- Las cifras se muestran en HomeExperience. Para añadir toneladas anuales o productores colaboradores, registrar el dato confirmado y el periodo en src/data/company.ts y añadir su etiqueta en trade en cada idioma. No mostrar estimaciones.
- Registrar fotografías propias en src/data/images.ts y traducir sus textos alternativos en images. Sustituir las referencias de SiteImage una vez autorizado el material de puestos, almacén, equipo, recepción, palés, marcas, preparación y carga.
- Para vídeos, añadir a activity en src/components/home/Activity.tsx la ruta del vídeo, portada, subtítulos WebVTT y pies en los seis idiomas. Para redes usar entradas social con enlace y descripción traducida. No se cargan reproductores externos al abrir la página.
