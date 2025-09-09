import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Footer from "./components/footer/Footer";
import NavBar from "./components/navbar/Navbar";
import Home from "./pages/home/Home";
import Categorias from "./pages/categoria/Categorias";
import ListaProdutos from "./components/produtos/ListaProdutos";


function App() {
  return (
    <Router>
      <NavBar />
      <div className="min-h-screen p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/produtos" element={<ListaProdutos/>} />
          <Route path="/categorias" element={<Categorias />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
