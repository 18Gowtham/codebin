import axios from "axios";

const api = axios.create({
    baseURL: 'https://codebin-api.onrender.com/api',
});

export default api;