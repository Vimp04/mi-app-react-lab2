/**
 * Ejercicio 2 — Lógica previa al return
 *
 * Demuestra cómo calcular valores derivados antes del return del componente,
 * dejando el JSX más limpio y legible.
 */

// Variable interna
const temperatura = 22;

// Cálculo de la sensación térmica según el rango
let sensacion;
let recomendacion;

if (temperatura < 15) {
  sensacion = 'frío';
  recomendacion = 'Lleva abrigo';
} else if (temperatura <= 25) {
  sensacion = 'agradable';
  recomendacion = 'Disfruta el día';
} else {
  sensacion = 'caluroso';
  recomendacion = 'Mantente hidratado';
}

function Clima() {
  return (
    <div className="clima">
      <h3>Clima actual</h3>
      <p className="clima-temp">
        Temperatura: <strong>{temperatura}°C</strong>
      </p>
      <p className="clima-sensacion">
        Sensación térmica: <strong>{sensacion}</strong>
      </p>
      <p className="clima-recomendacion">
        Recomendación: {recomendacion}
      </p>
    </div>
  );
}

export default Clima;
