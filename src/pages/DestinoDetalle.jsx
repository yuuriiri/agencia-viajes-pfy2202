import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { obtenerDestino } from "../services/destinosService";
import { obtenerVuelosYHoteles } from "../services/viajesService";
import VueloCard from "../components/VueloCard";
import HotelCard from "../components/HotelCard";
import ResumenViaje from "../components/ResumenViaje";

function DetalleContenido({ id }) {
  const [destino, setDestino] = useState(null);
  const [vuelos, setVuelos] = useState([]);
  const [hoteles, setHoteles] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [soloDisponibles, setSoloDisponibles] = useState(false);
  const [vueloSeleccionado, setVueloSeleccionado] = useState(null);
  const [hotelSeleccionado, setHotelSeleccionado] = useState(null);

  useEffect(() => {
    Promise.all([obtenerDestino(id), obtenerVuelosYHoteles(id)])
      .then(([datosDestino, datosViajes]) => {
        setDestino(datosDestino);
        setVuelos(datosViajes.vuelos);
        setHoteles(datosViajes.hoteles);
      })
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false));
  }, [id]);

  function alternarVuelo(vuelo) {
    setVueloSeleccionado((actual) =>
      actual && actual.id === vuelo.id ? null : vuelo
    );
  }

  function alternarHotel(hotel) {
    setHotelSeleccionado((actual) =>
      actual && actual.id === hotel.id ? null : hotel
    );
  }

  if (cargando) return <p className="mensaje">Cargando destino...</p>;
  if (error) return <p className="mensaje error">{error}</p>;

  const vuelosVisibles = soloDisponibles
    ? vuelos.filter((vuelo) => vuelo.disponible)
    : vuelos;
  const hotelesVisibles = soloDisponibles
    ? hoteles.filter((hotel) => hotel.disponible)
    : hoteles;

  return (
    <section>
      <Link to="/destinos" className="volver">
        ← Volver a destinos
      </Link>

      <h1>
        {destino.nombre}, {destino.pais}
      </h1>
      <p>{destino.descripcion}</p>

      <h2 className="subtitulo">Actividades populares</h2>
      <ul className="actividades">
        {destino.actividades.map((actividad) => (
          <li key={actividad}>{actividad}</li>
        ))}
      </ul>

      <label className="filtro">
        <input
          type="checkbox"
          checked={soloDisponibles}
          onChange={(e) => setSoloDisponibles(e.target.checked)}
        />
        Mostrar solo disponibles
      </label>

      <h2 className="subtitulo">Vuelos</h2>
      <div className="grid">
        {vuelosVisibles.map((vuelo) => (
          <VueloCard
            key={vuelo.id}
            vuelo={vuelo}
            seleccionado={vueloSeleccionado?.id === vuelo.id}
            onSeleccionar={alternarVuelo}
          />
        ))}
      </div>

      <h2 className="subtitulo">Hoteles</h2>
      <div className="grid">
        {hotelesVisibles.map((hotel) => (
          <HotelCard
            key={hotel.id}
            hotel={hotel}
            seleccionado={hotelSeleccionado?.id === hotel.id}
            onSeleccionar={alternarHotel}
          />
        ))}
      </div>

      <ResumenViaje
        destino={destino}
        vuelo={vueloSeleccionado}
        hotel={hotelSeleccionado}
      />
    </section>
  );
}

function DestinoDetalle() {
  const { id } = useParams();
  // key={id}: al cambiar de destino, el componente se vuelve a montar
  // y todo el estado se reinicia sin necesidad de setState en el efecto.
  return <DetalleContenido key={id} id={id} />;
}

export default DestinoDetalle;