import type { Produto } from "../../model/Produto";

interface Props {
  produto: Produto;
  onConfirm: () => void;
  onCancel: () => void;
}

function DeleteProduto({ produto, onConfirm, onCancel }: Props) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white p-6 rounded shadow w-96 text-center">
        <h2 className="text-xl font-bold mb-4">Excluir Produto</h2>
        <p>Tem certeza que deseja excluir <b>{produto.nome}</b>?</p>
        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={onConfirm}
            className="bg-red-500 text-white px-4 py-2"
          >
            Excluir
          </button>
          <button
            onClick={onCancel}
            className="bg-gray-500 text-white px-4 py-2"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteProduto;
