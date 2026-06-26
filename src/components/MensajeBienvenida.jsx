/**
 * Ejercicio 4 — Renderizado condicional con early return
 *
 * Demuestra el patrón "early return": si una condición no se cumple,
 * el componente retorna anticipadamente otro JSX.
 */

// Variable interna — puede ser null o un objeto { nombre, rol }
const usuario = {
  nombre: 'Victor Medero',
  rol: 'admin',
};

function MensajeBienvenida() {
  // Early return si el usuario no está logueado
  if (usuario === null) {
    return (
      <div className="bienvenida bienvenida-logout">
        <h3>Acceso restringido</h3>
        <p>Por favor, inicia sesión para continuar</p>
      </div>
    );
  }

  // Si llegamos aquí, usuario tiene un valor
  return (
    <div className="bienvenida bienvenida-login">
      <h3>Bienvenido, {usuario.nombre}</h3>
      <p>Rol: {usuario.rol}</p>

      {/* Mensaje adicional solo si el rol es 'admin' */}
      {usuario.rol === 'admin' && (
        <p className="bienvenida-admin">
          Tienes acceso completo al sistema
        </p>
      )}
    </div>
  );
}

export default MensajeBienvenida;
