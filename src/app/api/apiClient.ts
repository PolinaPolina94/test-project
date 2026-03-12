import axios from "axios";

export const apiClient = axios.create({
  baseURL: "https://dummyjson.com",
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response ? `Ошибка ${error.response.status}: ${error.response.data}` : error.message;
    return Promise.reject(new Error(message));
  },
);
