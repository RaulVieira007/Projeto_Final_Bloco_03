import type { Categoria } from "../../model/Categorias";

interface Props {
  categoria: Categoria;
  onEdit: (categoria: Categoria) => void;
  onDelete: (id: number) => void;
}

function CardCategoria({ categoria, onEdit, onDelete }: Props) {
  return (
    <div className="border p-4 rounded shadow">
      <h2 className="text-lg font-bold">{categoria.nome}</h2>
      <p>{categoria.descricao}</p>
      <div className="flex gap-2 mt-2">
        <button
          onClick={() => onEdit(categoria)}
          className="bg-yellow-500 text-white px-3 py-1"
        >
          Editar
        </button>
        <button
          onClick={() => onDelete(categoria.id)}
          className="bg-red-500 text-white px-3 py-1"
        >
          Excluir
        </button>
      </div>
    </div>
  );
}

export default CardCategoria;
