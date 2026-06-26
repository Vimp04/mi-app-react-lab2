import Perfil from './components/Perfil.jsx';
import Clima from './components/Clima.jsx';
import EstadoPedido from './components/EstadoPedido.jsx';
import MensajeBienvenida from './components/MensajeBienvenida.jsx';
import ListaHabilidades from './components/ListaHabilidades.jsx';
import ListaProductos from './components/ListaProductos.jsx';
import ListaTareas from './components/ListaTareas.jsx';
import Tarjeta from './components/Tarjeta.jsx';
import Dashboard from './components/Dashboard.jsx';
import './App.css';

/**
 * Ejercicio 10 — Integración en App.jsx
 *
 * Este componente importa y renderiza todos los componentes creados
 * en los ejercicios 1-9, organizados visualmente en secciones con
 * títulos descriptivos.
 */
function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">
          <span className="brand-react">React</span>
          <span className="brand-plus"> + </span>
          <span className="brand-vite">Vite</span>
        </h1>
        <p className="app-subtitle">
          Laboratorio 2 — Primeros Componentes con JSX
        </p>
        <p className="app-course">Programación Web Avanzada</p>
      </header>

      <main className="app-main">
        {/* ====== Sección 1: Componentes con expresiones dinámicas ====== */}
        <section className="lab-section">
          <h2 className="section-title">Parte 1 — Expresiones dinámicas y lógica</h2>
          <div className="grid grid-2">
            <Perfil />
            <Clima />
          </div>
        </section>

        {/* ====== Sección 2: Renderizado condicional ====== */}
        <section className="lab-section">
          <h2 className="section-title">Parte 2 — Renderizado condicional</h2>
          <div className="grid grid-2">
            <EstadoPedido />
            <MensajeBienvenida />
          </div>
        </section>

        {/* ====== Sección 3: Renderizado de listas ====== */}
        <section className="lab-section">
          <h2 className="section-title">Parte 3 — Renderizado de listas</h2>
          <div className="grid grid-2">
            <ListaHabilidades />
            <ListaProductos />
          </div>
        </section>

        {/* ====== Sección 4: Combinación de filter y map ====== */}
        <section className="lab-section">
          <h2 className="section-title">Parte 4 — Combinación de filter y map</h2>
          <ListaTareas />
        </section>

        {/* ====== Sección 5: Componente reutilizable ====== */}
        <section className="lab-section">
          <h2 className="section-title">Parte 5 — Tarjeta reutilizable</h2>
          <Tarjeta />
        </section>

        {/* ====== Sección 6: Dashboard con Fragment ====== */}
        <section className="lab-section">
          <h2 className="section-title">Parte 6 — Dashboard con Fragment</h2>
          <Dashboard />
        </section>
      </main>

      <footer className="app-footer">
        <p>Módulo 2 — Programación Web Avanzada · Laboratorio Práctico 2</p>
      </footer>
    </div>
  );
}

export default App;
