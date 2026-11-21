function ResumenViaje({ destino, vuelo, hotel }) {
  const noches = vuelo
    ? Math.round(
        (new Date(vuelo.fechaRegreso) - new Date(vuelo.fechaSalida)) /
          (1000 * 60 * 60 * 24)
      )
    : 0;

  const totalHotel = hotel ? hotel.precioPorNoche * noches : 0;
  const total = (vuelo ? vuelo.precio : 0) + totalHotel;

  return (
    <aside className="resumen">
      <h2>Resumen de tu viaje a {destino.nombre}</h2>

      {vuelo ? (
        <p>
          ✈ {vuelo.aerolinea}: {vuelo.fechaSalida} al {vuelo.fechaRegreso} (
          {noches} noches) — ${vuelo.precio.toLocaleString("es-CL")}
        </p>
      ) : (
        <p>Aún no seleccionas un vuelo.</p>
      )}

      {hotel ? (
        <p>
          🏨 {hotel.nombre}:{" "}
          {vuelo
            ? `${noches} noches × $${hotel.precioPorNoche.toLocaleString("es-CL")} = $${totalHotel.toLocaleString("es-CL")}`
            : `$${hotel.precioPorNoche.toLocaleString("es-CL")} por noche`}
        </p>
      ) : (
        <p>Aún no seleccionas un hotel.</p>
      )}

      <p className="resumen-total">
        Total estimado: ${total.toLocaleString("es-CL")}
      </p>
    </aside>
  );
}

export default ResumenViaje;