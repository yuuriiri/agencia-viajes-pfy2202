function VueloCard({ vuelo, seleccionado, onSeleccionar }) {
  return (
    <article className={seleccionado ? "item-card seleccionado" : "item-card"}>
      <div className="item-header">
        <h3>{vuelo.aerolinea}</h3>
        <span className={vuelo.disponible ? "badge ok" : "badge agotado"}>
          {vuelo.disponible ? "Disponible" : "Agotado"}
        </span>
      </div>
      <p>Origen: {vuelo.origen}</p>
      <p>Salida: {vuelo.fechaSalida}</p>
      <p>Regreso: {vuelo.fechaRegreso}</p>
      <p>Asientos disponibles: {vuelo.asientosDisponibles}</p>
      <p className="precio">${vuelo.precio.toLocaleString("es-CL")}</p>
      <button
        className="btn"
        disabled={!vuelo.disponible}
        onClick={() => onSeleccionar(vuelo)}
      >
        {seleccionado ? "✓ Seleccionado" : "Seleccionar"}
      </button>
    </article>
  );
}

export default VueloCard;