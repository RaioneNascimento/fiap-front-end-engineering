import axios from "axios";

const DEFAULT_BFF_URL = "https://one1aojr-bff.onrender.com/ask";

export const api = axios.create({
  baseURL: DEFAULT_BFF_URL,
  timeout: 45000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});
