import type { Produto } from "../../../model/Produto";
import CardProduto from "../cardproduto/CardProduto";


function ListaProduto() {
  // Mock de produtos (temporário, até conectar na API)
  const produtos: Produto[] = [
    {
      id: 1,
      nome: "Paracetamol",
      descricao: "500mg - Caixa com 20 comprimidos",
      preco: 12.5,
    },
    {
      id: 2,
      nome: "Ibuprofeno",
      descricao: "400mg - Caixa com 10 comprimidos",
      preco: 18.9,
    },
    {
      id: 3,
      nome: "Vitamina C",
      descricao: "1000mg - Frasco com 60 cápsulas",
      preco: 45.0,
    },
  ];

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {produtos.map((produto) => (
        <CardProduto key={produto.id} produto={produto} />
      ))}
    </div>
  );
}

export default ListaProduto;
