import type { Produto } from "../../../model/Produto";

interface CardProdutoProps {
  produto: Produto;
}

function CardProduto({ produto }: CardProdutoProps) {
  return (
    <div className="border border-slate-300 rounded shadow-md overflow-hidden flex flex-col justify-between">
      {/* Cabeçalho do card */}
      <div className="w-full bg-gradient-to-r from-blue-500 to-orange-500 py-2 px-4 text-white">
        <h1 className="font-bold text-lg">{produto.nome}</h1>
      </div>

      {/* Conteúdo */}
      <div className="p-4 flex flex-col gap-2">
        <p className="text-gray-700">{produto.descricao}</p>
        <p className="font-semibold text-indigo-700">
          💲 R$ {produto.preco.toFixed(2)}
        </p>
      </div>

      {/* Ações */}
      <div className="flex justify-around p-2 border-t">
        <button className="bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-500">
          Editar
        </button>
        <button className="bg-red-500 px-3 py-1 rounded text-white hover:bg-red-600">
          Deletar
        </button>
      </div>
    </div>
  );
}

export default CardProduto;
