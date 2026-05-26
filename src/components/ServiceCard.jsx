function ServiceCard(props) {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body">
        <div className="text-center mb-3">
<i className={props.icono}></i></div>
        <h4 className="card-title">{props.titulo}</h4>

        <p className="card-text">
          {props.descripcion}
        </p>

        <a href="#contacto" className="btn btn-primary">
          Contáctanos
        </a>
      </div>
    </div>
  )
}

export default ServiceCard