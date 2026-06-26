/**
 * Ejercicio 6 — Renderizado de lista con objetos
 *
 * Demuestra cómo renderizar un array de objetos en una tabla HTML,
 * aplicando formato y estilos en línea condicionales.
 */

// Array interno de productos
const productos = [
  { id: 1, nombre: 'Laptop Dell XPS 13',   precio: 1250.5,  disponible: true  },
  { id: 2, nombre: 'Mouse Logitech MX',    precio: 45.99,   disponible: true  },
  { id: 3, nombre: 'Teclado Mecánico',     precio: 89.90,   disponible: false },
  { id: 4, nombre: 'Monitor LG 27"',       precio: 320.00,  disponible: true  },
  { id: 5, nombre: 'Webcam HD 1080p',      precio: 55.50,   disponible: false },
];

// Utilidad para formatear el precio con $ y 2 decimales
function formatearPrecio(valor) {
  return `$${valor.toFixed(2)}`;
}

function ListaProductos() {
  return (
    <div className="lista-productos">
      <h3>Catálogo de productos</h3>
      <table className="productos-table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((producto) => (
            <tr key={producto.id}>
              <td>{producto.nombre}</td>
              <td className="precio">{formatearPrecio(producto.precio)}</td>
              <td
                style={{
                  color: producto.disponible ? '#2e7d32' : '#c62828',
                  fontWeight: 'bold',
                }}
              >
                {producto.disponible ? 'Disponible' : 'Agotado'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ListaProductos;
