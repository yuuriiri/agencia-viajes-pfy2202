function HotelCard({ hotel, seleccionado, onSeleccionar }) {
  return (
    <article className={seleccionado ? "item-card seleccionado" : "item-card"}>
      <div className="item-header">
        <h3>{hotel.nombre}</h3>
        <span className={hotel.disponible ? "badge ok" : "badge agotado"}>
          {hotel.disponible ? "Disponible" : "Agotado"}
        </span>
      </div>
      <p className="estrellas">{"★".repeat(hotel.estrellas)}</p>
      <p>Desde: {hotel.disponibleDesde}</p>
      <p>Hasta: {hotel.disponibleHasta}</p>
      <p>Habitaciones disponibles: {hotel.habitacionesDisponibles}</p>
      <p className="precio">
        ${hotel.precioPorNoche.toLocaleString("es-CL")} <small>por noche</small>
      </p>
      <button
        className="btn"
        disabled={!hotel.disponible}
        onClick={() => onSeleccionar(hotel)}
      >
        {seleccionado ? "✓ Seleccionado" : "Seleccionar"}
      </button>
    </article>
  );
}

export default HotelCard;