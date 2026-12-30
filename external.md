# Comprobación de destinos externos

Revisión del 30 de diciembre de 2026. La fuente de referencia es el [código publicado en GitHub](https://github.com/miguelproxx24/portfolio/commit/99090db8c5cf011951a846b32c3988a6deadc530). En el navegador se abrieron correctamente los perfiles de GitHub, LinkedIn e Instagram y la pantalla para compartir de WhatsApp. La prueba de correo se limitó al enlace.

Para repetir la comprobación local, ejecute `node verify.mjs` con Node 20.11 o posterior. El verificador contrasta los destinos, recursos y textos con la copia histórica en `base/` si está disponible. En su ausencia, o al usar `node verify.mjs --sin-base`, usa las plantillas de `src/`. Estas comprobaciones locales no necesitan red.

## Resultado adicional de la prueba desde consola

| Destino | Resultado de la comprobación desde la consola |
| --- | --- |
| [GitHub](https://github.com/miguelproxx24) | La API de GitHub confirmó al titular público del repositorio, `miguelproxx24`. No se recibió respuesta HTTP al consultar la página del perfil desde la consola. |
| [LinkedIn](https://www.linkedin.com/in/miguel-romero-2006ec/) | El entorno de consola no resolvió el dominio. |
| [Instagram](https://www.instagram.com/miguel.dev_2006/) | El entorno de consola no resolvió el dominio. |
| [WhatsApp](https://wa.me/593962986631) | El entorno de consola no resolvió el dominio. El número coincide con el teléfono publicado. |
| [Correo](mailto:miguelromcor60@gmail.com) | El enlace contiene la dirección original. La entrega del correo queda fuera de la prueba. |

Las cuatro consultas HTTPS mediante GET con seguimiento de redirecciones terminaron en el paso de DNS (`curl`, código 6), antes de recibir un estado HTTP. El segundo cliente de consulta web tampoco pudo acceder a estos destinos. Estos resultados describen las restricciones de la prueba y no demuestran que los perfiles estén inactivos. No se iniciaron sesiones ni se enviaron mensajes.

El CV y las cinco fotografías originales se cotejaron mediante sus identificadores de objeto Git con la rama pública. Los seis archivos coincidieron.
