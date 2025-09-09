import { useEffect, useState } from "react";
import type { Categoria } from "../../model/Categorias";
import type { Produto } from "../../model/Produto";
import { buscarCategorias } from "../../services/CategoriasService";
import { atualizarProduto, criarProduto } from "../../services/ProdutoService";


interface Props {
  produtoEdit: Produto | null;
  onSave: () => void;
}

function FormProduto({ produtoEdit, onSave }: Props) {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [form, setForm] = useState<Produto>({
    id: 0,
    nome: "",
    preco: 0,
    validade: "",
    quantidade: 0,
    categoria: { id: 0, nome: "", descricao: "", produtos: [] },
  });

  // carregar categorias
  useEffect(() => {
    buscarCategorias().then((res) => setCategorias(res.data));
  }, []);

  // se editar, preenche o form
  useEffect(() => {
    if (produtoEdit) {
      setForm(produtoEdit);
    } else {
      setForm({
        id: 0,
        nome: "",
        preco: 0,
        validade: "",
        quantidade: 0,
        categoria: { id: 0, nome: "", descricao: "", produtos: [] },
      });
    }
  }, [produtoEdit]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (form.id === 0) {
      await criarProduto(form);
    } else {
      await atualizarProduto(form);
    }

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
      <input
        type="number"
        placeholder="Preço"
        value={form.preco}
        onChange={(e) => setForm({ ...form, preco: parseFloat(e.target.value) })}
        className="border p-2 w-full"
        required
      />
      <input
        type="date"
        value={form.validade}
        onChange={(e) => setForm({ ...form, validade: e.target.value })}
        className="border p-2 w-full"
        required
      />
      <input
        type="number"
        placeholder="Quantidade"
        value={form.quantidade}
        onChange={(e) =>
          setForm({ ...form, quantidade: parseInt(e.target.value) })
        }
        className="border p-2 w-full"
        required
      />

      {/* Selecionar categoria */}
      <select
        value={form.categoria.id}
        onChange={(e) => {
          const cat = categorias.find((c) => c.id === parseInt(e.target.value));
          if (cat) setForm({ ...form, categoria: cat });
        }}
        className="border p-2 w-full"
        required
      >
        <option value={0}>Selecione uma categoria</option>
        {categorias.map((c) => (
          <option key={c.id} value={c.id}>
            {c.nome}
          </option>
        ))}
      </select>

      <button type="submit" className="bg-blue-500 text-white px-4 py-2">
        {form.id === 0 ? "Cadastrar" : "Atualizar"}
      </button>
    </form>
  );
}

export default FormProduto;
