'use strict';
if (Catalogo.acceso('admin')) {
  const tabla = document.getElementById('datos-admin');
  const estado = document.getElementById('estado');
  const form = document.getElementById('form-producto');
  const guardado = document.getElementById('estado-guardado');
  let productos = [];
  let cambiosPendientes = false;

  function marcarPendiente() {
    cambiosPendientes = true;
    guardado.textContent = 'Cambios pendientes de guardar';
    guardado.classList.add('pending');
  }
  function renderizar() {
    tabla.replaceChildren();
    productos.forEach(producto => {
      const fila = Catalogo.elemento('tr');
      [producto.id, producto.nombre, producto.categoria, producto.grupo,
        producto.precio === null ? 'Consultar' : Catalogo.dinero(producto.precio),
        producto.imagen || 'Sin fotografía'].forEach(valor => fila.append(Catalogo.elemento('td', valor)));
      const celdaAccion = Catalogo.elemento('td');
      const eliminar = Catalogo.elemento('button', 'Eliminar', 'button admin-delete');
      eliminar.type = 'button';
      eliminar.setAttribute('aria-label', 'Eliminar ' + producto.nombre);
      eliminar.addEventListener('click', () => {
        if (!confirm('¿Eliminar "' + producto.nombre + '" del catálogo?')) return;
        productos = productos.filter(item => item.id !== producto.id);
        renderizar(); marcarPendiente();
        estado.textContent = productos.length + ' registros · Hay cambios sin guardar.';
      });
      celdaAccion.append(eliminar); fila.append(celdaAccion); tabla.append(fila);
    });
  }
  form.addEventListener('submit', evento => {
    evento.preventDefault();
    const nombre = document.getElementById('producto-nombre').value.trim();
    const categoria = document.getElementById('producto-categoria').value;
    const grupo = document.getElementById('producto-grupo').value.trim();
    const precioTexto = document.getElementById('producto-precio').value;
    const imagen = document.getElementById('producto-imagen').value.trim();
    const precio = precioTexto === '' ? null : Number(precioTexto);
    if (!nombre || !grupo || (precio !== null && (!Number.isFinite(precio) || precio < 0))) return;
    const nuevoId = productos.length ? Math.max(...productos.map(item => Number(item.id) || 0)) + 1 : 1;
    productos.push({ id: nuevoId, nombre, categoria, grupo, precio, imagen });
    renderizar(); marcarPendiente();
    estado.textContent = productos.length + ' registros · Producto añadido, falta guardar.';
    form.reset();
  });
  document.getElementById('guardar-cambios').addEventListener('click', () => {
    try {
      localStorage.setItem('catalogo-admin', JSON.stringify(productos));
      cambiosPendientes = false;
      guardado.textContent = '✓ Cambios guardados en este navegador';
      guardado.classList.remove('pending');
      estado.textContent = productos.length + ' registros · Catálogo guardado.';
    } catch (_) {
      guardado.textContent = 'No se pudo guardar. Revisa el almacenamiento del navegador.';
    }
  });
  window.addEventListener('beforeunload', evento => {
    if (cambiosPendientes) { evento.preventDefault(); evento.returnValue = ''; }
  });
  Catalogo.cargar().then(datos => {
    productos = datos.map(item => ({...item}));
    renderizar();
    estado.textContent = productos.length + ' registros · Catálogo listo para gestionar.';
  }).catch(() => Catalogo.error());
}