const PRODUCTION_BACKEND_URL = 'https://minicord-sc84.onrender.com';

export const BACKEND_URL: string =
  import.meta.env.VITE_BACKEND_URL ||
  (import.meta.env.DEV ? 'http://localhost:8080' : PRODUCTION_BACKEND_URL);
