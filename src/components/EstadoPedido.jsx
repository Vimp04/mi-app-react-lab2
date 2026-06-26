/**
 * Ejercicio 3 — Renderizado condicional con operadores ternarios
 *
 * Demuestra cómo usar el operador ternario (condicion ? a : b) dentro de JSX
 * para mostrar contenido diferente según el valor de una variable.
 * También usa el operador lógico && para contenido condicional adicional.
 */

// Variable interna — puede ser: 'pendiente' | 'enviado' | 'entregado' | 'cancelado'
const estado = 'enviado';

function EstadoPedido() {
  return (
    <div className="estado-pedido">
      <h3>Estado del pedido</h3>

      {/* Ícono y mensaje según el estado — operador ternario anidado */}
      <p className="estado-mensaje">
        <span className="estado-icono">
          {estado === 'pendiente' && '⏳'}
          {estado === 'enviado' && '🚚'}
          {estado === 'entregado' && '✅'}
          {estado === 'cancelado' && '❌'}
        </span>
        <span>
          {estado === 'pendiente' && 'Tu pedido está siendo procesado'}
          {estado === 'enviado' && 'Tu pedido está en camino'}
          {estado === 'entregado' && 'Tu pedido ha sido entregado'}
          {estado === 'cancelado' && 'Tu pedido fue cancelado'}
        </span>
      </p>

      {/* Mensaje adicional SOLO cuando el estado es 'enviado' — operador && */}
      {estado === 'enviado' && (
        <p className="estado-extra">
          Tiempo estimado de entrega: 2-3 días hábiles
        </p>
      )}
    </div>
  );
}

export default EstadoPedido;
