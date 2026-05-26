function TestimonialCarousel() {
  return (
    <section className="container py-5">
      <h2 className="text-center mb-4">Testimonios</h2>

      <div id="carouselTestimonios" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">

          <div className="carousel-item active">
            <div className="card p-4 text-center shadow-sm">
              <p>
                “La plataforma permite acercar oportunidades laborales
                a personas de la comuna de forma más ordenada.”
              </p>
              <h5>Empresa colaboradora</h5>
            </div>
          </div>

          <div className="carousel-item">
            <div className="card p-4 text-center shadow-sm">
              <p>
                “ProviEmplea facilita la conexión entre empresas y talentos
                locales, mejorando los tiempos de búsqueda.”
              </p>
              <h5>Postulante local</h5>
            </div>
          </div>

          <div className="carousel-item">
            <div className="card p-4 text-center shadow-sm">
              <p>
                “El uso de una plataforma digital permite reducir procesos
                manuales y mejorar la gestión de información.”
              </p>
              <h5>Equipo de empleabilidad</h5>
            </div>
          </div>

        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselTestimonios"
          data-bs-slide="prev"
        >
 <span className="carousel-control-prev-icon bg-dark rounded-circle p-3"></span>        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselTestimonios"
          data-bs-slide="next"
        >
<span className="carousel-control-next-icon bg-dark rounded-circle p-3"></span>        </button>
      </div>
    </section>
  )
}

export default TestimonialCarousel