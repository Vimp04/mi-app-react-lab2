/**
 * Ejercicio 8 — Componente reutilizable para tarjetas
 *
 * Demuestra cómo construir un componente "tarjeta" visualmente atractivo
 * que combina varios patrones: renderizado de listas, condicionales con
 * &&, y aplicación de estilos condicionales.
 *
 * Nota: En este ejercicio los datos son internos (aún sin props).
 */

// Objeto interno con los datos de la tarjeta
const datos = {
  titulo: 'Introducción a React',
  descripcion:
    'React es una librería de JavaScript para construir interfaces de usuario. ' +
    'Se basa en componentes, JSX y un flujo de datos unidireccional.',
  etiquetas: ['React', 'JavaScript', 'Frontend', 'JSX', 'Componentes'],
  destacado: true,
};

function Tarjeta() {
  return (
    <div
      className={`tarjeta ${datos.destacado ? 'tarjeta-destacada' : ''}`}
      style={{
        border: datos.destacado
          ? '2px solid #646cff'
          : '1px solid rgba(255,255,255,0.1)',
        backgroundColor: datos.destacado
          ? 'rgba(100, 108, 255, 0.08)'
          : 'rgba(255,255,255,0.04)',
        borderRadius: '12px',
        padding: '1.4rem',
        boxShadow: datos.destacado
          ? '0 6px 20px rgba(100, 108, 255, 0.25)'
          : '0 2px 8px rgba(0,0,0,0.15)',
      }}
    >
      {datos.destacado && (
        <span className="tarjeta-destacado-badge">⭐ Destacado</span>
      )}

      <h3 className="tarjeta-titulo">{datos.titulo}</h3>
      <p className="tarjeta-descripcion">{datos.descripcion}</p>

      <div className="tarjeta-etiquetas">
        {datos.etiquetas.map((etiqueta, index) => (
          <span key={index} className="etiqueta-badge">
            {etiqueta}
          </span>
        ))}
      </div>
    </div>
  );
}

export default Tarjeta;
