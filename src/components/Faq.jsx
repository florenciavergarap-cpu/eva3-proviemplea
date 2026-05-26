function Faq() {
  return (
    <section className="container py-5">
      <h2 className="text-center mb-4">Preguntas frecuentes</h2>

      <div className="accordion" id="faqAccordion">

        <div className="accordion-item">
          <h3 className="accordion-header">
            <button
              className="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#faq1"
            >
              ¿Qué es ProviEmplea?
            </button>
          </h3>
          <div id="faq1" className="accordion-collapse collapse show">
            <div className="accordion-body">
              Es una propuesta de plataforma digital para conectar empresas
              con talentos locales de Providencia.
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h3 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#faq2"
            >
              ¿Qué problema busca resolver?
            </button>
          </h3>
          <div id="faq2" className="accordion-collapse collapse">
            <div className="accordion-body">
              Busca disminuir procesos manuales realizados con planillas
              y correos, mejorando la rapidez y el orden de la información.
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h3 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#faq3"
            >
              ¿Cómo aporta a la inclusión laboral?
            </button>
          </h3>
          <div id="faq3" className="accordion-collapse collapse">
            <div className="accordion-body">
              Promueve una conexión más transparente entre empresas y talentos,
              evitando discriminación arbitraria en los procesos.
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Faq