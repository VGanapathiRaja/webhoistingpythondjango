import axios from "axios";

const Api = axios.create({
  baseURL: import.meta.url.VITE_API_UR,
});
export default Api;