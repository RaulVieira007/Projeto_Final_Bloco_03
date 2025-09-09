import type { Produto } from "../../model/Produto";

interface Props {
  produto: Produto;
  onEdit: (produto: Produto) => void;
  onDelete: (id: number) => void;
}

function CardProduto({ produto, onEdit, onDelete }: Props) {
  return (
    <div className="border p-4 rounded shadow">
      <h2 className="text-lg font-bold">{produto.nome}</h2>
      <p> Preço: R$ {produto.preco}</p>
      <p> Validade: {produto.validade}</p>
      <p> Quantidade: {produto.quantidade}</p>
      <p> Categoria: {produto.categoria?.nome}</p>

      <div className="flex gap-2 mt-2">
        <button
          onClick={() => onEdit(produto)}
          className="bg-yellow-500 text-white px-3 py-1"
        >
          Editar
        </button>
        <button
          onClick={() => onDelete(produto.id)}
          className="bg-red-500 text-white px-3 py-1"
        >
          Excluir
        </button>
      </div>
    </div>
  );
}

export default CardProduto;
