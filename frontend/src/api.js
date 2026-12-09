const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

let productsCache = null;

export async function fetchProducts() {
  if (productsCache) return productsCache;
  const res = await fetch(`${API_URL}/api/products`);
  if (!res.ok) throw new Error("Failed to fetch products");
  productsCache = await res.json();
  return productsCache;
}

export async function fetchProduct(id) {
  const res = await fetch(`${API_URL}/api/products/${id}`);
  if (!res.ok) throw new Error("Product not found");
  return res.json();
}

export async function fetchSettings() {
  const res = await fetch(`${API_URL}/api/settings/logo`);
  if (!res.ok) throw new Error("Failed to fetch settings");
  return res.json();
}

export function getImageUrl(path) {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return `${API_URL}${path}`;
}

export function getLogoUrl() {
  const envLogo = import.meta.env.VITE_LOGO_URL;
  if (envLogo)
    return envLogo.startsWith("http") ? envLogo : `${API_URL}${envLogo}`;
  return `${API_URL}/images/logo.png`;
}
