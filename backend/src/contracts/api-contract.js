/**
 * API Contract for Online Shop Backend
 * This defines the data structure that the frontend expects
 * Frontend uses this structure from src/data/products.js
 */

// Product Schema
export const productSchema = {
  id: 'number',           // Unique identifier
  title: 'string',        // Product name/title
  price: 'number',        // Price in IDR (integer, e.g., 125000)
  image: 'string',        // Image URL
  description: 'string',  // Full product description
  whatsappNumber: 'string' // WhatsApp number for ordering (format: 628xxxxxxxxxx)
}

// API Endpoints
export const apiEndpoints = {
  // GET /api/products
  // Query params: search (optional), page (optional), limit (optional)
  // Response: { data: Product[], meta: { total, page, limit } }
  getProducts: 'GET /api/products',

  // GET /api/products/:id
  // Response: Product | 404
  getProductById: 'GET /api/products/:id'
}

// Example Response for GET /api/products
export const productsResponseExample = {
  data: [
    {
      id: 1,
      title: "Kaos Polos Premium Cotton",
      price: 125000,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
      description: "Kaos polos terbuat dari katun premium 100% combed cotton 30s...",
      whatsappNumber: "6281234567890"
    }
  ],
  meta: {
    total: 6,
    page: 1,
    limit: 10
  }
}

// Example Response for GET /api/products/:id
export const productDetailResponseExample = {
  id: 1,
  title: "Kaos Polos Premium Cotton",
  price: 125000,
  image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
  description: "Kaos polos terbuat dari katun premium 100% combed cotton 30s. Nyaman dipakai sehari-hari, menyerap keringat dengan baik, dan tidak mudah kusut. Tersedia dalam berbagai warna neutral yang cocok untuk segala kesempatan.",
  whatsappNumber: "6281234567890"
}