import axios from "axios";

const FALLBACK_BFF_URL = "https://fiap-english-bff.onrender.com/api/vocabulary";

// EXPO_PUBLIC_* é embutida no bundle em tempo de build (precisa de novo deploy ao alterar).
// Aceita a variável com ou sem o sufixo "/vocabulary".
export const baseURL = (process.env.EXPO_PUBLIC_API_URL || FALLBACK_BFF_URL).trim().replace(/\/+$/, "");

export const api = axios.create({
  baseURL,
  timeout: 45000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});
