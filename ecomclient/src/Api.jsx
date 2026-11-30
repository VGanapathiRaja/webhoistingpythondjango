import axios from "axios";

const api = axios.create({
  baseURL: import.meta.url.VITE_API_UR,
});
export default api;