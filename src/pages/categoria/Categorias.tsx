import { useEffect, useState } from "react";
import axios from "axios";

interface Categoria {
  id: number;
  nome: string;
}

function Categorias() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);

  // Buscar categorias da API
  useEffect(() => {
    axios
      .get("http://localhost:4000/categorias")
      .then((res) => setCategorias(res.data))
      .catch((err) => console.error("Erro ao buscar categorias:", err));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-center mb-6">Lista de Categorias</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categorias.length > 0 ? (
          categorias.map((categoria) => (
            <div
              key={categoria.id}
              className="border rounded-lg shadow-md p-4 hover:shadow-lg transition"
            >
              <h2 className="text-lg font-semibold">{categoria.nome}</h2>
            </div>
          ))
        ) : (
          <p className="col-span-3 text-center text-gray-500">
            Nenhuma categoria encontrada.
          </p>
        )}
      </div>
    </div>
  );
}

export default Categorias;
