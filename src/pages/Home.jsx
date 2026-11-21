import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">
      <h1>Planifica tu próximo viaje</h1>
      <p>
        Explora destinos increíbles y encuentra los mejores vuelos y hoteles en
        un solo lugar.
      </p>
      <Link to="/destinos" className="btn">
        Ver destinos
      </Link>
    </section>
  );
}

export default Home;