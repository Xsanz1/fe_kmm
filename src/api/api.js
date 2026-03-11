import axios from "axios";

const api = axios.create({
  baseURL: "https://api.ttmt.my.id/api",
});

export default api;
