# La Cabaña de Don Víctor - Final

Abrir index.html con Live Server y en Carta (ingresar) para pedir.


## Lo nuevo implementado
- admin.html: tabla funcional. Con funciones de registrar, editar, y borrar.
- Productos con precio null muestran Consultar y no entran en el cálculo.
- No hay envío de pedidos, cobros, base de datos ni PHP.

## Actualización visual — edición campestre

- Se añadió una identidad visual rústica con madera cálida, tonos pergamino, verde oliva y acentos terracota.
- La textura de madera del encabezado y pie de página está en `img/textura-madera.jpg`.
- Se renovaron estilos de navegación, portada, botones, tarjetas de platos, formularios, tablas y panel administrativo sin reemplazar la estructura HTML del proyecto.
- En la carta, los productos sin fotografía propia muestran una fotografía referencial del grupo. Cuando se agregue una foto real del plato, basta con completar el campo `imagen` en `data/productos.json`; la foto propia tendrá prioridad.
- Las fotos referenciales reutilizan imágenes existentes del restaurante: no deben confundirse con fotografías reales de cada preparación.

Para probar el proyecto, abrir `index.html` mediante Live Server en Visual Studio Code.
