import type { Produto } from "../model/Produto";
import api from "./Api";

export const buscarProdutos = () => api.get<Produto[]>("/produtos");
export const criarProduto = (produto: Produto) => api.post("/produtos", produto);
export const atualizarProduto = (produto: Produto) => api.put(`/produtos/${produto.id}`, produto);
export const deletarProduto = (id: number) => api.delete(`/produtos/${id}`);
