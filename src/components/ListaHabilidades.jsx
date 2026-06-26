/**
 * Ejercicio 5 — Renderizado de lista simple
 *
 * Demuestra cómo renderizar un array de strings usando el método map().
 * Cada elemento debe tener una propiedad key única.
 */

// Array interno de habilidades técnicas
const habilidades = [
  'React',
  'JavaScript',
  'CSS',
  'Node.js',
  'Git',
  'TypeScript',
];

function ListaHabilidades() {
  return (
    <div className="lista-habilidades">
      <h3>Habilidades técnicas</h3>
      <p className="lista-count">
        Total de habilidades: <strong>{habilidades.length}</strong>
      </p>
      <ul className="habilidades-list">
        {habilidades.map((habilidad, index) => (
          <li key={index} className="habilidad-item">
            {habilidad}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListaHabilidades;
