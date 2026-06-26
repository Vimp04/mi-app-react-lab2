/**
 * Ejercicio 9 — Componente con Fragment y múltiples secciones
 *
 * Demuestra el uso de <></> (Fragment) para retornar múltiples elementos
 * sin necesidad de envolverlos en un <div> adicional.
 *
 * Combina renderizado condicional, listas con map y el patrón
 * "lista vacía" en cada sección.
 */

// Datos internos del dashboard
const usuario = {
  nombre: 'Victor Medero',
  email: 'vmedero18@gmail.com',
  rol: 'admin',
};

const notificaciones = [
  { id: 1, mensaje: 'Nuevo comentario en tu repositorio',     leida: false },
  { id: 2, mensaje: 'Tu pull request fue aprobado',           leida: false },
  { id: 3, mensaje: 'Recordatorio: reunión mañana 10:00',     leida: true  },
  { id: 4, mensaje: 'Nuevo seguidor en GitHub',               leida: false },
];

const actividadReciente = [
  { id: 1, accion: 'Subiste el Laboratorio 1 a GitHub',  fecha: '2026-06-23' },
  { id: 2, accion: 'Creaste el repositorio mi-app-react', fecha: '2026-06-23' },
  { id: 3, accion: 'Configuraste el entorno Node.js',     fecha: '2026-06-22' },
];

function Dashboard() {
  // Calcular cuántas notificaciones no leídas hay
  const noLeidas = notificaciones.filter((n) => !n.leida);

  return (
    <>
      {/* ----- Sección 1: Información del usuario ----- */}
      <section className="dashboard-seccion">
        <h3>Información del usuario</h3>
        <p><strong>Nombre:</strong> {usuario.nombre}</p>
        <p><strong>Email:</strong> {usuario.email}</p>
        <p><strong>Rol:</strong> {usuario.rol}</p>
      </section>

      {/* ----- Sección 2: Notificaciones ----- */}
      <section className="dashboard-seccion">
        <h3>Notificaciones ({noLeidas.length} sin leer)</h3>

        {noLeidas.length === 0 && notificaciones.every((n) => n.leida) ? (
          <p className="dashboard-vacio">No tienes notificaciones pendientes ✅</p>
        ) : (
          <ul className="notificaciones-list">
            {notificaciones.map((notif) => (
              <li
                key={notif.id}
                className={notif.leida ? 'notificacion-leida' : 'notificacion-no-leida'}
                style={{
                  fontWeight: notif.leida ? 'normal' : 'bold',
                  opacity: notif.leida ? 0.5 : 1,
                }}
              >
                {notif.mensaje}
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ----- Sección 3: Actividad reciente ----- */}
      <section className="dashboard-seccion">
        <h3>Actividad reciente</h3>

        {actividadReciente.length === 0 ? (
          <p className="dashboard-vacio">No hay actividad reciente</p>
        ) : (
          <ul className="actividad-list">
            {actividadReciente.map((act) => (
              <li key={act.id} className="actividad-item">
                <span className="actividad-accion">{act.accion}</span>
                <span className="actividad-fecha">{act.fecha}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

export default Dashboard;
