import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Destinos from "./pages/Destinos";
import DestinoDetalle from "./pages/DestinoDetalle";

function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destinos" element={<Destinos />} />
          <Route path="/destinos/:id" element={<DestinoDetalle />} />
          <Route path="*" element={<p className="mensaje">Página no encontrada</p>} />
        </Routes>
      </main>
    </>
  );
}

export default App;