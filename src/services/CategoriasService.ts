import type { Categoria } from "../model/Categorias";
import api from "./Api";

export const buscarCategorias = () => api.get<Categoria[]>("/categorias");
export const criarCategoria = (categoria: Categoria) => api.post("/categorias", categoria);
export const atualizarCategoria = (categoria: Categoria) => api.put(`/categorias/${categoria.id}`, categoria);
export const deletarCategoria = (id: number) => api.delete(`/categorias/${id}`);
