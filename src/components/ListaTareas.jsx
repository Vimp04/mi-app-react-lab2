/**
 * Ejercicio 7 — Combinación de filter y map
 *
 * Demuestra cómo separar un array en dos listas según una condición
 * (tareas pendientes vs tareas completadas), aplicando estilos
 * diferentes a cada sublista y manejando el caso de lista vacía.
 */

// Array interno de tareas
const tareas = [
  { id: 1, titulo: 'Configurar entorno de desarrollo',  completada: true,  prioridad: 'alta'   },
  { id: 2, titulo: 'Crear componente Perfil',            completada: false, prioridad: 'alta'   },
  { id: 3, titulo: 'Estilizar la aplicación',            completada: false, prioridad: 'media'  },
  { id: 4, titulo: 'Documentar el código',               completada: false, prioridad: 'baja'   },
  { id: 5, titulo: 'Subir el proyecto a GitHub',         completada: true,  prioridad: 'alta'   },
  { id: 6, titulo: 'Revisar pull requests',              completada: false, prioridad: 'media'  },
  { id: 7, titulo: 'Escribir pruebas unitarias',         completada: false, prioridad: 'baja'   },
];

// Mapeo de prioridad → clases CSS y color
const prioridadEstilos = {
  alta:  { backgroundColor: '#ffebee', color: '#c62828', border: '1px solid #ef9a9a' },
  media: { backgroundColor: '#fff8e1', color: '#f57c00', border: '1px solid #ffcc80' },
  baja:  { backgroundColor: '#e8f5e9', color: '#2e7d32', border: '1px solid #a5d6a7' },
};

function ListaTareas() {
  // Separar en dos listas usando filter
  const pendientes = tareas.filter((t) => !t.completada);
  const completadas = tareas.filter((t) => t.completada);

  return (
    <div className="lista-tareas">
      <h3>Lista de tareas</h3>

      {/* ----- Tareas pendientes ----- */}
      <div className="tareas-seccion">
        <h4>
          Tareas pendientes <span className="contador">({pendientes.length})</span>
        </h4>

        {pendientes.length === 0 ? (
          <p className="tareas-vacia">No hay tareas pendientes 🎉</p>
        ) : (
          <ul className="tareas-list">
            {pendientes.map((tarea) => (
              <li key={tarea.id} className="tarea-item">
                <span className="tarea-titulo">{tarea.titulo}</span>
                <span
                  className="badge-prioridad"
                  style={prioridadEstilos[tarea.prioridad]}
                >
                  {tarea.prioridad}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* ----- Tareas completadas ----- */}
      <div className="tareas-seccion">
        <h4>
          Tareas completadas <span className="contador">({completadas.length})</span>
        </h4>

        {completadas.length === 0 ? (
          <p className="tareas-vacia">No hay tareas completadas</p>
        ) : (
          <ul className="tareas-list">
            {completadas.map((tarea) => (
              <li
                key={tarea.id}
                className="tarea-item tarea-completada"
                style={{ textDecoration: 'line-through', opacity: 0.7 }}
              >
                <span className="tarea-titulo">{tarea.titulo}</span>
                <span
                  className="badge-prioridad"
                  style={prioridadEstilos[tarea.prioridad]}
                >
                  {tarea.prioridad}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default ListaTareas;
