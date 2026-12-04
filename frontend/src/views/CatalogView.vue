<script setup>
import { products, formatPrice } from '../data/products'
import { ref } from 'vue'
import ProductCard from '../components/ProductCard.vue'

const searchQuery = ref('')

const filteredProducts = () => {
  return products.filter(product =>
    product.title.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
}
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <header class="bg-white shadow-sm sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <h1 class="text-2xl font-bold text-gray-900">Online Shop</h1>
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="mb-8">
        <input
          type="text"
          v-model="searchQuery"
          placeholder="Cari produk..."
          class="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div v-if="filteredProducts().length === 0" class="text-center py-12">
        <p class="text-gray-500 text-lg">Tidak ada produk ditemukan</p>
      </div>

      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <ProductCard
          v-for="product in filteredProducts()"
          :key="product.id"
          :product="product"
          :formatPrice="formatPrice"
        />
      </div>
    </main>
  </div>
</template>