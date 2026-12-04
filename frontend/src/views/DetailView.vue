<script setup>
import { products } from '../data/products'
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const product = ref(null)
const loading = ref(true)
const notFound = ref(false)

onMounted(() => {
  const id = Number(route.params.id)
  const found = products.find(p => p.id === id)
  if (found) {
    product.value = found
  } else {
    notFound.value = true
  }
  loading.value = false
})

const emailLink = computed(() => {
  if (!product.value) return '#'
  const subject = encodeURIComponent(`Pemesanan: ${product.value.title}`)
  const body = encodeURIComponent(`Halo, saya ingin memesan:\n${product.value.title}`)
  return `mailto:gardaoptima@gmail.com?subject=${subject}&body=${body}`
})

const goBack = () => {
  router.push({ name: 'catalog' })
}
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <header class="bg-white shadow-sm sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <button
            @click="goBack"
            class="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Kembali ke katalog"
          >
            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 class="text-xl font-bold text-gray-900">Detail Produk</h1>
          <div class="w-10"></div>
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div v-if="loading" class="flex justify-center items-center h-64">
        <div class="animate-spin rounded-full h-10 w-10 border-3 border-blue-500 border-t-transparent"></div>
      </div>

      <div v-else-if="notFound" class="text-center py-12">
        <p class="text-gray-500 text-lg mb-4">Produk tidak ditemukan</p>
        <button
          @click="goBack"
          class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Kembali ke Katalog
        </button>
      </div>

      <div v-else-if="product" class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section class="bg-white rounded-xl shadow-sm p-6">
          <div class="aspect-square rounded-lg overflow-hidden bg-gray-100">
            <img
              :src="product.image"
              :alt="product.title"
              class="w-full h-full object-cover"
            />
          </div>
        </section>

        <section class="bg-white rounded-xl shadow-sm p-6">
          <h2 class="text-2xl font-bold text-gray-900 mb-3">{{ product.title }}</h2>

          <div v-if="product.technicalImage" class="mb-6">
            <h3 class="text-lg font-medium text-gray-900 mb-2">Petunjuk Ukuran & Teknis</h3>
            <div class="rounded-lg overflow-hidden bg-gray-100">
              <img
                :src="product.technicalImage"
                :alt="`Petunjuk teknis ${product.title}`"
                class="w-full h-auto object-cover"
              />
            </div>
          </div>

          <div class="mb-6">
            <h3 class="text-lg font-medium text-gray-900 mb-2">Deskripsi</h3>
            <p class="text-gray-600 leading-relaxed whitespace-pre-line">{{ product.description }}</p>
          </div>

          <div class="border-t border-gray-200 pt-6">
            <a
              :href="emailLink"
              class="flex items-center justify-center gap-2 w-full px-6 py-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Hubungi via Email
            </a>
          </div>
        </section>
      </div>
    </main>
  </div>
</template>