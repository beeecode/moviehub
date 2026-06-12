import axios from "axios";
import { TMDB_API_BASE_URL } from "./constants";

const accessToken = import.meta.env.VITE_TMDB_ACCESS_TOKEN;

const headers: Record<string, string> = {
  Accept: "application/json",
  "Content-Type": "application/json",
};

if (accessToken) {
  headers.Authorization = `Bearer ${accessToken}`;
}

export const tmdbClient = axios.create({
  baseURL: TMDB_API_BASE_URL,
  headers,
});
