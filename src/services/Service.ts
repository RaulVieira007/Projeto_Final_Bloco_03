import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000", // depois você troca pela sua API
});

// Produtos
export const buscarProdutos = () => api.get("/produtos");
export const criarProduto = (produto: any) => api.post("/produtos", produto);
export const atualizarProduto = (produto: any) => api.put(`/produtos/${produto.id}`, produto);
export const deletarProduto = (id: number) => api.delete(`/produtos/${id}`);

// Categorias
export const buscarCategorias = () => api.get("/categorias");
export const criarCategoria = (categoria: any) => api.post("/categorias", categoria);
export const atualizarCategoria = (categoria: any) => api.put(`/categorias/${categoria.id}`, categoria);
export const deletarCategoria = (id: number) => api.delete(`/categorias/${id}`);
