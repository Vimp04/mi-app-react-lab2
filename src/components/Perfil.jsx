/**
 * Ejercicio 1 — Componente con expresiones dinámicas
 *
 * Demuestra cómo insertar valores de variables JavaScript dentro de JSX
 * utilizando llaves { }.
 */

// Variables internas del componente
const nombre = 'Victor Medero';
const profesion = 'Desarrollador Web Frontend';
const experiencia = 3;
const disponible = true;

function Perfil() {
  return (
    <div className="perfil">
      <h2>{nombre}</h2>
      <p className="perfil-profesion">{profesion}</p>
      <p className="perfil-experiencia">
        {experiencia} {experiencia === 1 ? 'año' : 'años'} de experiencia
      </p>
      <p className={`perfil-disponible ${disponible ? 'disponible-true' : 'disponible-false'}`}>
        {disponible ? 'Disponible para contratar' : 'No disponible'}
      </p>
    </div>
  );
}

export default Perfil;
