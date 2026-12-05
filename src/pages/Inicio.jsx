import { Link, Navigate } from "react-router-dom";
import { motion } from "motion/react";
import { ROLES } from "../data/catalogos";
import { useApp } from "../store/AppContext";
import Icono, { Logo } from "../components/Icono";
import { Lavadoras, Tienda } from "../components/Ilustraciones";
import { dur, ease } from "../ui/motion";

const FUNCIONES = [
  { icono: "check", titulo: "Pedidos con ticket", texto: "Registra cada prenda con su número de ticket, observaciones y opción express. El ticket se imprime en un clic." },
  { icono: "check", titulo: "Tablero de trabajo", texto: "Mira en qué estado está cada pedido —recibido, lavando, listo, entregado— y avanza con un solo botón." },
  { icono: "check", titulo: "Cobros y saldos", texto: "Adelantos, saldos pendientes y entrega bloqueada si el cliente aún debe. Sin errores de caja." },
  { icono: "check", titulo: "Clientes", texto: "Ficha con teléfono, historial de pedidos y saldo. Encuentra a cualquiera en segundos." },
  { icono: "check", titulo: "Recojo y entrega a domicilio", texto: "Agenda por día y franja horaria, con seguimiento “en camino” y confirmación de entrega." },
  { icono: "check", titulo: "Panel del día", texto: "Ingresos, ropa sin recoger y pedidos por estado para que el dueño decida con datos." },
];

const PASOS = [
  { n: 1, titulo: "Recibe la ropa", texto: "Busca al cliente por teléfono, elige el servicio (por kilo, tintorería o mixto) y registra las prendas." },
  { n: 2, titulo: "Seguimiento", texto: "El equipo mueve el pedido por el tablero: lavado, secado, planchado y listo." },
  { n: 3, titulo: "Cobra y entrega", texto: "Cobra el saldo, imprime el ticket y entrega en mostrador o a domicilio." },
];

const ROLES_INFO = [
  { rol: "Administrador", texto: "Panel del día, precios, clientes y control total del negocio." },
  { rol: "Mostrador", texto: "Crea pedidos, cobra y atiende clientes de forma rápida." },
  { rol: "Operario / repartidor", texto: "Tablero de trabajo y agenda de domicilio, desde el celular." },
];

const CIFRAS = [
  ["3", "roles de usuario"],
  ["8", "pantallas conectadas"],
  ["100%", "en tu navegador"],
  ["0", "papeles perdidos"],
];

const aparece = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: dur.lenta, ease: ease.salida },
};

export default function Inicio() {
  const { sesion } = useApp();
  if (sesion) return <Navigate to={ROLES[sesion.rol].inicio} replace />;

  return (
    <div className="landing">
      <header className="landing-barra">
        <a className="landing-marca" href="#arriba" aria-label="El Vapor Azul">
          <Logo tam={32} /> <span>El Vapor Azul</span>
        </a>
        <nav className="landing-nav" aria-label="Secciones">
          <a href="#funciones">Funciones</a>
          <a href="#como-funciona">Cómo funciona</a>
          <a href="#roles">Roles</a>
        </nav>
        <Link to="/login" className="landing-login">Iniciar sesión</Link>
      </header>

      <main id="arriba">
        <section className="landing-hero">
          <motion.div className="landing-hero-texto" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur.lenta, ease: ease.salida }}>
            <span className="landing-etiqueta">Sistema de pedidos para lavanderías</span>
            <h1>Tu ropa, <em>impecable.</em><br />Tu negocio, <em>ordenado.</em></h1>
            <p>
              El Vapor Azul controla cada pedido de principio a fin: registro de prendas, estado del lavado,
              cobros y entregas a domicilio. Todo en una sola pantalla, sin cuadernos ni confusiones.
            </p>
            <div className="landing-acciones">
              <Link to="/login" className="landing-cta">Ingresar al sistema</Link>
              <a href="#como-funciona" className="landing-cta secundario">Ver cómo funciona</a>
            </div>
          </motion.div>
          <motion.div className="landing-hero-imagen" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: ease.salida }}>
            <Tienda />
            <div className="landing-chip"><span className="landing-punto" /> Pedido #0142 · Listo para recoger</div>
          </motion.div>
        </section>

        <section className="landing-cifras" aria-label="En números">
          {CIFRAS.map(([v, t]) => (
            <motion.div key={t} {...aparece}><strong>{v}</strong><span>{t}</span></motion.div>
          ))}
        </section>

        <section id="funciones" className="landing-seccion">
          <motion.div {...aparece} className="landing-titulo">
            <h2>Todo lo que necesita tu lavandería</h2>
            <p>Pensado para el día a día del mostrador, el taller y el reparto.</p>
          </motion.div>
          <div className="landing-grilla">
            {FUNCIONES.map((f, i) => (
              <motion.article key={f.titulo} className="landing-tarjeta" {...aparece} transition={{ ...aparece.transition, delay: (i % 3) * 0.07 }}>
                <span className="landing-icono"><Icono nombre={f.icono} tam={20} grosor={3} /></span>
                <h3>{f.titulo}</h3>
                <p>{f.texto}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="como-funciona" className="landing-seccion landing-oscura">
          <div className="landing-dos">
            <motion.div {...aparece}>
              <div className="landing-titulo izq">
                <h2>Así funciona, en 3 pasos</h2>
                <p>Del mostrador a la entrega, sin perder ninguna prenda.</p>
              </div>
              <ol className="landing-pasos">
                {PASOS.map((p) => (
                  <li key={p.n}>
                    <span className="landing-num">{p.n}</span>
                    <div><h3>{p.titulo}</h3><p>{p.texto}</p></div>
                  </li>
                ))}
              </ol>
            </motion.div>
            <motion.div {...aparece} className="landing-imagen-lavadoras"><Lavadoras /></motion.div>
          </div>
        </section>

        <section id="roles" className="landing-seccion">
          <motion.div {...aparece} className="landing-titulo">
            <h2>Una vista para cada persona</h2>
            <p>Cada rol ve solo lo que necesita, también desde el celular.</p>
          </motion.div>
          <div className="landing-grilla tres">
            {ROLES_INFO.map((r) => (
              <motion.article key={r.rol} className="landing-tarjeta" {...aparece}>
                <h3>{r.rol}</h3>
                <p>{r.texto}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="landing-final">
          <motion.div {...aparece}>
            <h2>¿Listo para ordenar tu lavandería?</h2>
            <p>Entra con un usuario de prueba (PIN 1234) y recorre el sistema completo.</p>
            <Link to="/login" className="landing-cta claro">Iniciar sesión</Link>
          </motion.div>
        </section>
      </main>

      <footer className="landing-pie">© El Vapor Azul · Lavandería y Tintorería · Proyecto académico</footer>
    </div>
  );
}
