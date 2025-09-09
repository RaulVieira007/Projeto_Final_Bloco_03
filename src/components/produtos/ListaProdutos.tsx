import { useEffect, useState } from "react";
import type { Produto } from "../../model/Produto";
import { buscarProdutos, deletarProduto } from "../../services/ProdutoService";
import CardProduto from "./CardProdutos";
import DeleteProduto from "./DeleteProdutos";
import FormProduto from "./FormProdutos";


function ListaProdutos() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [editando, setEditando] = useState<Produto | null>(null);
  const [deletando, setDeletando] = useState<Produto | null>(null);

  const carregarProdutos = () => {
    buscarProdutos().then((res) => setProdutos(res.data));
  };

  useEffect(() => {
    carregarProdutos();
  }, []);

  const handleDelete = async (id: number) => {
    await deletarProduto(id);
    setDeletando(null);
    carregarProdutos();
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-center mb-6">Estoque Produtos</h1>

      {/* Formulário de cadastro/edição */}
      <FormProduto
        produtoEdit={editando}
        onSave={() => {
          setEditando(null);
          carregarProdutos();
        }}
      />

      {/* Lista */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        {produtos.map((p) => (
          <CardProduto
            key={p.id}
            produto={p}
            onEdit={(produto) => setEditando(produto)}
            onDelete={(id) => {
              const prod = produtos.find((prod) => prod.id === id) || null;
              setDeletando(prod);
            }}
          />
        ))}
      </div>

      {/* Modal de excluir */}
      {deletando && (
        <DeleteProduto
          produto={deletando}
          onConfirm={() => handleDelete(deletando.id)}
          onCancel={() => setDeletando(null)}
        />
      )}
    </div>
  );
}

export default ListaProdutos;
