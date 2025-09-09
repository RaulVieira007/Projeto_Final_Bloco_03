import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import Home from "./pages/home/Home";
import ListaProduto from "./components/produto/listaproduto/ListaProduto";
import CardProduto from "./components/produto/cardproduto/CardProduto";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/produtos" element={<ListaProduto />} />
          <Route path="/categorias" element={<h2>Lista de Categorias 📦</h2>} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
