import { useEffect, useState } from "react";
import CardCategoria from "./CardCategoria";
import type { Categoria } from "../../model/Categorias";
import { buscarCategorias, deletarCategoria } from "../../services/CategoriasService";
import FormCategoria from "./FormCategoria";
import DeleteCategoria from "./DeleteCategoria";


function ListaCategorias() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [editando, setEditando] = useState<Categoria | null>(null);
  const [deletando, setDeletando] = useState<Categoria | null>(null);

  const carregarCategorias = () => {
    buscarCategorias().then((res) => setCategorias(res.data));
  };

  useEffect(() => {
    carregarCategorias();
  }, []);

  const handleDelete = async (id: number) => {
    await deletarCategoria(id);
    setDeletando(null);
    carregarCategorias();
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-center mb-6">Gerenciar Categorias</h1>

      {/* Formulário de cadastro/edição */}
      <FormCategoria
        categoriaEdit={editando}
        onSave={() => {
          setEditando(null);
          carregarCategorias();
        }}
      />

      {/* Lista */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        {categorias.map((c) => (
          <CardCategoria
            key={c.id}
            categoria={c}
            onEdit={(categoria) => setEditando(categoria)}
            onDelete={(id) => {
              const cat = categorias.find((cat) => cat.id === id) || null;
              setDeletando(cat);
            }}
          />
        ))}
      </div>

      {/* Modal de excluir */}
      {deletando && (
        <DeleteCategoria
          categoria={deletando}
          onConfirm={() => handleDelete(deletando.id)}
          onCancel={() => setDeletando(null)}
        />
      )}
    </div>
  );
}

export default ListaCategorias;
