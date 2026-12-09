<script setup>
import { ref, computed, onMounted } from "vue";
import { onBeforeRouteLeave } from "vue-router";
import ProductCard from "../components/ProductCard.vue";
import { Icon } from "@iconify/vue";
import { fetchProducts, fetchSettings, getLogoUrl, getImageUrl } from "../api";

const searchQuery = ref("");
const products = ref([]);
const loading = ref(true);
const error = ref(null);
const logoUrl = ref(getLogoUrl());

const CATALOG_SCROLL_KEY = "catalog-scroll-y";

onBeforeRouteLeave((to, from, next) => {
  sessionStorage.setItem(CATALOG_SCROLL_KEY, String(window.scrollY));
  next();
});

onMounted(async () => {
  try {
    products.value = await fetchProducts();
    const settings = await fetchSettings();
    logoUrl.value = getImageUrl(settings.logoUrl);
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
});

const filteredProducts = computed(() => {
  return products.value.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.value.toLowerCase()),
  );
});

const clearSearch = () => {
  searchQuery.value = "";
};
</script>

<template>
  <div class="min-h-screen bg-surface-50">
    <!-- Header -->
    <header
      class="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-surface-200"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <div class="flex items-center gap-3">
            <img
              v-if="logoUrl"
              :src="logoUrl"
              alt="Company Logo"
              class="h-8 w-auto rounded-md object-contain"
            />
            <h1
              class="font-display font-bold text-xl sm:text-2xl bg-linear-to-r from-brand-600 to-brand-800 bg-clip-text text-transparent"
            >
              Garda Optima Nusantara
            </h1>
          </div>
          <div class="hidden sm:flex items-center gap-4">
            <span class="text-sm text-surface-500"
              >{{ filteredProducts.length }} produk ditemukan</span
            >
          </div>
        </div>
      </div>
    </header>

    <main
      class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-18"
    >
      <!-- Hero Section -->
      <section class="mb-10 sm:mb-12 animate-slide-up">
        <div
          class="relative rounded-3xl overflow-hidden bg-linear-to-br from-brand-600 via-brand-700 to-brand-800"
        >
          <!-- Pattern overlay -->
          <div class="absolute inset-0 opacity-10 hero-pattern" />

          <!-- Decorative blobs -->
          <div
            class="absolute top-0 right-0 w-80 h-80 bg-brand-400/20 rounded-full blur-3xl"
          />
          <div
            class="absolute bottom-0 left-0 w-80 h-80 bg-accent-400/20 rounded-full blur-3xl"
          />

          <div class="relative z-10 p-6 sm:p-10 lg:p-14 max-w-3xl">
            <!-- Badge -->
            <span
              class="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur rounded-full text-white text-sm font-medium mb-4"
            >
              <span class="w-2 h-2 bg-accent-400 rounded-full animate-pulse" />
              Industrial Supply Solutions
            </span>

            <!-- Heading -->
            <h2
              class="font-display font-bold text-white text-3xl sm:text-4xl lg:text-5xl leading-tight mb-4"
            >
              Your Trusted Industrial &
              <br class="hidden sm:block" />
              <span
                class="bg-linear-to-r from-accent-500 to-accent-600 bg-clip-text text-transparent"
              >
                Procurement Partner
              </span>
            </h2>

            <!-- Description -->
            <p
              class="text-brand-100 text-base sm:text-lg mb-6 leading-relaxed max-w-xl"
            >
              Solusi terpercaya untuk kebutuhan pengadaan barang bagi
              perusahaan, industri, kontraktor, rumah sakit, instansi
              pemerintah, dan berbagai sektor usaha.
            </p>

            <!-- Highlights -->
            <div class="flex flex-wrap items-center gap-3">
              <span
                class="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur rounded-xl text-white text-sm font-medium"
              >
                <Icon icon="mdi:shield-check" class="w-4 h-4" />
                Reliable
              </span>

              <span
                class="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur rounded-xl text-white text-sm font-medium"
              >
                <Icon icon="mdi:currency-usd" class="w-4 h-4" />
                Competitive
              </span>

              <span
                class="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur rounded-xl text-white text-sm font-medium"
              >
                <Icon icon="mdi:briefcase" class="w-4 h-4" />
                Professional
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- Search Bar -->
      <div class="mb-8 sm:mb-10 animate-slide-up">
        <div class="relative max-w-2xl mx-auto sm:mx-0">
          <Icon
            icon="mdi:magnify"
            class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400"
          />
          <input
            type="text"
            v-model="searchQuery"
            placeholder="Cari produk favoritmu..."
            class="w-full px-5 py-4 pl-12 pr-4 bg-white/90 backdrop-blur shadow-sm border border-surface-300 rounded-xl text-surface-900 placeholder:text-surface-400 transition-all duration-200 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 hover:border-surface-400 text-base"
            @keydown.escape="clearSearch"
          />
          <div
            v-if="searchQuery"
            class="absolute right-3 top-1/2 -translate-y-1/2"
          >
            <button
              @click="clearSearch"
              class="p-1.5 text-surface-400 hover:text-surface-600 hover:bg-surface-100 rounded-lg transition-colors cursor-pointer"
              aria-label="Hapus pencarian"
            >
              <Icon icon="mdi:close" class="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <!-- Products Grid -->
      <div
        v-if="filteredProducts.length === 0"
        class="text-center py-16 animate-slide-up"
      >
        <div
          class="w-24 h-24 mx-auto mb-6 bg-brand-50 rounded-2xl flex items-center justify-center"
        >
          <Icon icon="mdi:magnify" class="w-12 h-12 text-brand-500" />
        </div>
        <h3 class="font-display font-semibold text-xl text-surface-900 mb-2">
          Tidak ada produk ditemukan
        </h3>
        <p class="text-surface-500 mb-6">
          Coba kata kunci lain atau lihat semua produk
        </p>
        <button
          @click="clearSearch"
          class="inline-flex items-center justify-center gap-2 px-5 py-2.5 font-medium rounded-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm bg-white text-surface-700 border border-surface-300 hover:bg-surface-50 active:bg-surface-100 focus-visible:ring-brand-500 hover:border-brand-300"
        >
          <Icon icon="mdi:filter-remove" class="w-4 h-4" />
          Hapus Filter
        </button>
      </div>

      <div
        v-else
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-slide-up"
        role="list"
      >
        <ProductCard
          v-for="product in filteredProducts"
          :key="product.id"
          :product="product"
        />
      </div>

      <!-- Footer CTA -->
      <section class="mt-16 animate-slide-up">
        <div
          class="bg-white rounded-3xl shadow-(--shadow-elevated) border border-surface-100 overflow-hidden p-8 sm:p-12 text-center"
        >
          <!-- Icon -->
          <div
            class="w-16 h-16 mx-auto mb-4 bg-brand-50 rounded-2xl flex items-center justify-center"
          >
            <Icon icon="mdi:factory" class="w-8 h-8 text-brand-600" />
          </div>

          <!-- Heading -->
          <h3
            class="font-display font-bold text-2xl sm:text-3xl text-surface-900 mb-3"
          >
            Tidak Menemukan Produk yang Anda Butuhkan?
          </h3>

          <!-- Description -->
          <p class="text-surface-500 mb-6 max-w-xl mx-auto leading-relaxed">
            Kami siap membantu memenuhi kebutuhan spare part dan komponen
            industri Anda. Hubungi tim kami untuk konsultasi produk, informasi
            ketersediaan, dan permintaan penawaran harga.
          </p>

          <!-- CTA Button -->
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2 px-5 py-2.5 font-medium rounded-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm bg-accent-500 text-white hover:bg-accent-600 active:bg-accent-700 focus-visible:ring-accent-500 shadow-sm shadow-accent-500/20 hover:shadow-md hover:shadow-accent-500/30"
          >
            <Icon icon="mdi:whatsapp" class="w-5 h-5" />
            Hubungi via WhatsApp
          </a>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="bg-white border-t border-surface-200 mt-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div
          class="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-surface-500"
        >
          <p class="font-medium text-surface-900">Online Shop</p>
          <p>&copy; 2026 Garda Optima Nusantara</p>
          <div class="flex items-center gap-4">
            <a href="#" class="hover:text-brand-600 transition-colors"
              >Kebijakan Privasi</a
            >
            <a href="#" class="hover:text-brand-600 transition-colors"
              >Syarat &amp; Ketentuan</a
            >
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>
