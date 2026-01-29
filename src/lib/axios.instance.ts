import axios from "axios";
import Cookies from "js-cookie";

const API = axios.create({
    baseURL: import.meta.env.VITE_SERVER_URL
});

API.interceptors.request.use(
  (config) => {
    const token = Cookies.get('token');
    // if (token) {
    //   config.headers["x-access-token"] = token;
    // }
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

API.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  }
);
export default API;