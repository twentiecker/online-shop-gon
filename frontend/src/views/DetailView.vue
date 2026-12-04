<script setup>
import { products } from '../data/products'
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const product = ref(null)
const loading = ref(true)
const notFound = ref(false)
const selectedImageIndex = ref(0)
const isZoomed = ref(false)
const zoomPosition = ref({ x: 0, y: 0 })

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

const whatsappLink = computed(() => {
  if (!product.value) return '#'
  const message = encodeURIComponent(`Halo, saya ingin memesan: ${product.value.title}`)
  return `https://wa.me/${product.value.whatsappNumber}?text=${message}`
})

const productImages = computed(() => {
  if (!product.value) return []
  const images = [...(product.value.images || [])]
  if (product.value.technicalImage) {
    images.push(product.value.technicalImage)
  }
  return images
})

const goBack = () => {
  router.push({ name: 'catalog' })
}

const selectImage = (index) => {
  selectedImageIndex.value = index
  isZoomed.value = false
}

const handleMouseMove = (e) => {
  if (!isZoomed.value) return
  const rect = e.currentTarget.getBoundingClientRect()
  zoomPosition.value = {
    x: ((e.clientX - rect.left) / rect.width) * 100,
    y: ((e.clientY - rect.top) / rect.height) * 100
  }
}

const toggleZoom = () => {
  isZoomed.value = !isZoomed.value
  if (!isZoomed.value) {
    zoomPosition.value = { x: 50, y: 50 }
  }
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 transition-colors duration-200">
    <header class="bg-white shadow-sm sticky top-0 z-50 transition-shadow duration-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <button
            @click="goBack"
            class="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-150 active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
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
      <!-- Loading Skeleton -->
      <div v-if="loading" class="animate-pulse space-y-6">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div class="bg-white rounded-xl shadow-sm p-6">
            <div class="aspect-square rounded-lg bg-gray-200"></div>
          </div>
          <div class="bg-white rounded-xl shadow-sm p-6 space-y-4">
            <div class="h-8 w-3/4 bg-gray-200 rounded"></div>
            <div class="h-4 w-full bg-gray-200 rounded"></div>
            <div class="h-4 w-full bg-gray-200 rounded"></div>
            <div class="h-4 w-3/4 bg-gray-200 rounded"></div>
            <div class="h-12 w-full bg-gray-200 rounded-lg mt-4"></div>
          </div>
        </div>
      </div>

      <div v-else-if="notFound" class="text-center py-12">
        <p class="text-gray-500 text-lg mb-4">Produk tidak ditemukan</p>
        <button
          @click="goBack"
          class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-150 active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Kembali ke Katalog
        </button>
      </div>

      <div v-else-if="product" class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Product Image Gallery -->
        <section class="bg-white rounded-xl shadow-sm p-6 relative">
          <!-- Main Image -->
          <div class="aspect-square rounded-lg overflow-hidden bg-gray-100 relative cursor-zoom-in" @click="toggleZoom">
            <img
              :src="productImages[selectedImageIndex]"
              :alt="`${product.title} - Gambar ${selectedImageIndex + 1}`"
              class="w-full h-full object-cover transition-transform duration-300 ease-out"
              :class="{ 'scale-105': isZoomed }"
              :style="isZoomed ? { transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%` } : {}"
              @mousemove="handleMouseMove"
            />
            <!-- Zoom Indicator -->
            <div v-if="productImages.length > 1" class="absolute bottom-3 right-3 bg-black/50 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
              <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span>{{ selectedImageIndex + 1 }} / {{ productImages.length }}</span>
            </div>
            <!-- Zoom Overlay Hint -->
            <div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </div>

          <!-- Thumbnail Strip -->
          <div v-if="productImages.length > 1" class="flex gap-3 mt-4 overflow-x-auto pb-2 scrollbar-hide">
            <button
              v-for="(img, idx) in productImages"
              :key="idx"
              @click="selectImage(idx)"
              class="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200"
              :class="[
                'border-transparent',
                selectedImageIndex === idx ? 'border-blue-500 scale-105' : 'border-transparent hover:border-gray-300'
              ]"
              :aria-label="`Gambar ${idx + 1}`"
              :aria-current="selectedImageIndex === idx ? 'true' : 'false'"
            >
              <img :src="img" :alt="`Thumbnail ${idx + 1}`" class="w-full h-full object-cover" />
            </button>
          </div>

          <!-- Fullscreen Zoom Modal -->
          <Teleport to="body">
            <div
              v-if="isZoomed"
              class="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
              @click="isZoomed = false"
            >
              <img
                :src="productImages[selectedImageIndex]"
                :alt="`Zoom ${product.title}`"
                class="max-w-full max-h-full object-contain cursor-zoom-out"
                @click.stop
              />
              <button
                @click="isZoomed = false"
                class="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                aria-label="Tutup zoom"
              >
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <button
                @click.stop="selectImage((selectedImageIndex - 1 + productImages.length) % productImages.length)"
                class="absolute left-4 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors hidden sm:block"
                aria-label="Gambar sebelumnya"
              >
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                @click.stop="selectImage((selectedImageIndex + 1) % productImages.length)"
                class="absolute right-4 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors hidden sm:block"
                aria-label="Gambar selanjutnya"
              >
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </Teleport>
        </section>

        <!-- Product Info -->
        <section class="bg-white rounded-xl shadow-sm p-6">
          <h2 class="text-2xl font-bold text-gray-900 mb-6">{{ product.title }}</h2>

          <!-- Technical Image Section -->
          <div v-if="product.technicalImage" class="mb-6">
            <h3 class="text-lg font-medium text-gray-900 mb-2">Petunjuk Ukuran & Teknis</h3>
            <div class="rounded-lg overflow-hidden bg-gray-100">
              <img
                :src="product.technicalImage"
                :alt="`Petunjuk teknis ${product.title}`"
                class="w-full h-auto object-cover cursor-zoom-in hover:opacity-90 transition-opacity duration-200"
                @click="selectImage(productImages.length - 1)"
              />
            </div>
          </div>

          <!-- Description -->
          <div class="mb-6">
            <h3 class="text-lg font-medium text-gray-900 mb-2">Deskripsi</h3>
            <p class="text-gray-600 leading-relaxed whitespace-pre-line">{{ product.description }}</p>
          </div>

          <!-- CTA Buttons -->
          <div class="border-t border-gray-200 pt-6 space-y-3">
            <a
              :href="whatsappLink"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center justify-center gap-2 w-full px-6 py-4 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 active:scale-[0.98] transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 shadow-sm shadow-green-600/20"
            >
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.433.198.778.317 1.071.354.282.038.583-.038.816-.172.23-.134.444-.299.635-.498.19-.198.398-.42.555-.67.158-.248.255-.48.305-.645.205-.658.06-1.316-.075-1.316-.317 0-.77.376-1.234 1.107-.432.687-.925 1.328-1.28 1.787-.355.457-.544.944-.71 1.425a5.514 5.514 0 01-1.872.075c-.367 0-.734-.11-1.058-.272-.323-.162-.692-.347-1.09-.52-.398-.174-.816-.27-.816-.27" />
              </svg>
              Hubungi via WhatsApp
            </a>
            <a
              :href="emailLink"
              class="flex items-center justify-center gap-2 w-full px-6 py-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 active:scale-[0.98] transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 shadow-sm shadow-blue-600/20"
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

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

button, a {
  transition: all 150ms ease-out;
}

:focus-visible {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}

.cursor-zoom-in {
  cursor: zoom-in;
}
.cursor-zoom-out {
  cursor: zoom-out;
}
</style>