import { useState } from 'react'
import ServiceCard from './components/ServiceCard'
import TestimonialCarousel from './components/TestimonialCarousel'
import Faq from './components/Faq'
import servicios from './data/servicios'
function App() {
  const [mensajeEnviado, setMensajeEnviado] = useState(false)
  return (
    <div>

      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
        <div className="container-fluid">
          <a className="navbar-brand fw-bold" href="#">
            ProviEmplea
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#menu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="menu">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Inicio
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">
                  Nosotros
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">
                  Servicios
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">
                  Contacto
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="container text-center py-5">
        <h1 className="display-4 fw-bold">
          Conectamos empresas con talentos locales
        </h1>

        <p className="lead mt-3">
          Plataforma digital enfocada en mejorar la empleabilidad
          y fortalecer las oportunidades laborales en Providencia.
        </p>

        <button className="btn btn-primary btn-lg mt-3">
          Conocer más
        </button>
      </section>

      {/* NOSOTROS */}
      <section className="container py-5">
        <h2 className="text-center mb-4">Sobre ProviEmplea</h2>

        <p className="text-center">
          ProviEmplea busca modernizar la conexión entre empresas
          y personas en búsqueda de empleo, facilitando procesos
          más rápidos, transparentes y accesibles.
        </p>
      </section>

      {/* SERVICIOS */}
      <section className="container py-5">
        <h2 className="text-center mb-5">Servicios</h2>

        <div className="row">
        {servicios.map((servicio, index) => (
  <div className="col-md-4 mb-4" key={index}>
    <ServiceCard
      icono={servicio.icono}
      titulo={servicio.titulo}
      descripcion={servicio.descripcion}
    />
  </div>
))}
        </div>
      </section>

<TestimonialCarousel />
<Faq />
      {/* CONTACTO */}
      <section className="container py-5">
        <h2 className="text-center mb-4">Contacto</h2>

        <form
  className="w-50 mx-auto"
  onSubmit={(e) => {
    e.preventDefault()

    const nombre = e.target.nombre.value
    const correo = e.target.correo.value
    const mensaje = e.target.mensaje.value

    if (!nombre || !correo || !mensaje) {
      alert('Completa todos los campos')
      return
    }

    setMensajeEnviado(true)
  }}
>

          <input
            type="text"
            name="nombre"
            className="form-control mb-3"
            placeholder="Nombre"
          />

          <input
            type="email"
            name="correo"
            className="form-control mb-3"
            placeholder="Correo electrónico"
          />

          <textarea
            name="mensaje"
            className="form-control mb-3"
            rows="4"
            placeholder="Mensaje"
          ></textarea>

          <button
  className="btn btn-dark w-100"
  onClick={() => setMensajeEnviado(true)}
>
  Enviar
</button>

{
  mensajeEnviado && (
    <div className="alert alert-success mt-3">
      Mensaje enviado correctamente.
    </div>
  )
}

        </form>
      </section>
<footer>
  <p className="mb-1">
    ProviEmplea - Departamento de Empleo Providencia
  </p>
  <p className="mb-0">
    Plataforma de apoyo a la empleabilidad, inclusión y vinculación laboral.
  </p>
</footer> 
    </div>
  )
}

export default App