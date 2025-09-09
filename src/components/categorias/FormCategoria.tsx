import { useEffect, useState } from "react";
import type { Categoria } from "../../model/Categorias";
import { atualizarCategoria, criarCategoria } from "../../services/CategoriasService";

interface Props {
  categoriaEdit: Categoria | null;
  onSave: () => void;
}

function FormCategoria({ categoriaEdit, onSave }: Props) {
  const [form, setForm] = useState({ nome: "", descricao: "" });

  useEffect(() => {
    if (categoriaEdit) {
      setForm({ nome: categoriaEdit.nome, descricao: categoriaEdit.descricao });
    } else {
      setForm({ nome: "", descricao: "" });
    }
  }, [categoriaEdit]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (categoriaEdit) {
      await atualizarCategoria({ ...categoriaEdit, ...form });
    } else {
      await criarCategoria({ id: 0, produtos: [], ...form });
    }

    setForm({ nome: "", descricao: "" });
    onSave();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 border p-4 rounded shadow">
      <input
        type="text"
        placeholder="Nome"
        value={form.nome}
        onChange={(e) => setForm({ ...form, nome: e.target.value })}
        className="border p-2 w-full"
        required
      />
      <textarea
        placeholder="Descrição"
        value={form.descricao}
        onChange={(e) => setForm({ ...form, descricao: e.target.value })}
        className="border p-2 w-full"
        required
      />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2">
        {categoriaEdit ? "Atualizar" : "Cadastrar"}
      </button>
    </form>
  );
}

export default FormCategoria;
