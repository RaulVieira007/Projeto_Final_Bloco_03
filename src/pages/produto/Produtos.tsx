import { useEffect, useState } from "react";
import axios from "axios";

interface Produto {
  id: number;
  nome: string;
  preco: number;
  validade: string;
  quantidade: number;
}

function Produtos() {
  const [produtos, setProdutos] = useState<Produto[]>([]);

  useEffect(() => {
    axios
      .get("http://localhost:4000/produtos")
      .catch((err) => console.error("Erro ao buscar produtos:", err));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-center mb-6">Lista de Produtos</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {produtos.length > 0 ? (
          produtos.map((produto) => (
            <div
              key={produto.id}
              className="border rounded-lg shadow-md p-4 hover:shadow-lg transition"
            >
              <h2 className="text-lg font-semibold">{produto.nome}</h2>
              <p>Preço: R$ {produto.preco.toFixed(2)}</p>
              <p>Validade: {produto.validade}</p>
              <p>Quantidade: {produto.quantidade}</p>
            </div>
          ))
        ) : (
          <p className="col-span-3 text-center text-gray-500">
            Nenhum produto encontrado.
          </p>
        )}
      </div>
    </div>
  );
}

export default Produtos;
