import type { Categoria } from "./Categorias";

export interface Produto {
  id: number;
  nome: string;
  preco: number;
  validade: string; 
  quantidade: number;
  categoria: Categoria; 
}
