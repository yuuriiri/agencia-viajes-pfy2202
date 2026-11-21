import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { obtenerDestinos } from "../services/destinosService";

function Destinos() {
  const [destinos, setDestinos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    obtenerDestinos()
      .then((datos) => setDestinos(datos))
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false));
  }, []);

  if (cargando) return <p className="mensaje">Cargando destinos...</p>;
  if (error) return <p className="mensaje error">{error}</p>;

  return (
    <section>
      <h1>Destinos disponibles</h1>
      <div className="grid">
        {destinos.map((destino) => (
          <article key={destino.id} className="card">
            <h2>{destino.nombre}</h2>
            <p className="pais">{destino.pais}</p>
            <p>{destino.descripcion}</p>
            <ul className="actividades">
              {destino.actividades.map((actividad) => (
                <li key={actividad}>{actividad}</li>
              ))}
            </ul>
            <Link to={`/destinos/${destino.id}`} className="btn">
              Ver vuelos y hoteles
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Destinos;