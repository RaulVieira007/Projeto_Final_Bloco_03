
import type { Categoria } from "./Categoria";

export interface Produto {
    descricao: string;
    id: number;
    nome: string;
    preco: number;
    categoria?: Categoria;
}