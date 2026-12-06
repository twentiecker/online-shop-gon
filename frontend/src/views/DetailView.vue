<script setup>
import { products } from "../data/products";
import { ref, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Icon } from "@iconify/vue";

const route = useRoute();
const router = useRouter();

const product = ref(null);
const loading = ref(true);
const notFound = ref(false);
const selectedImageIndex = ref(0);
const isZoomed = ref(false);
const zoomPosition = ref({ x: 0, y: 0 });

onMounted(() => {
  const id = Number(route.params.id);
  const found = products.find((p) => p.id === id);
  if (found) {
    product.value = found;
  } else {
    notFound.value = true;
  }
  loading.value = false;
});

const emailLink = computed(() => {
  if (!product.value) return "#";
  const subject = encodeURIComponent(`Pemesanan: ${product.value.title}`);
  const body = encodeURIComponent(
    `Halo, saya ingin memesan:\n${product.value.title}`,
  );
  return `mailto:gardaoptima@gmail.com?subject=${subject}&body=${body}`;
});

const whatsappLink = computed(() => {
  if (!product.value) return "#";
  const message = encodeURIComponent(
    `Halo, saya ingin memesan: ${product.value.title}`,
  );
  return `https://wa.me/${product.value.whatsappNumber}?text=${message}`;
});

const productImages = computed(() => {
  if (!product.value) return [];
  const images = [...(product.value.images || [])];
  if (product.value.technicalImage) {
    images.push(product.value.technicalImage);
  }
  return images;
});

const goBack = () => {
  router.push({ name: "catalog" });
};

const selectImage = (index) => {
  selectedImageIndex.value = index;
  isZoomed.value = false;
};

const handleMouseMove = (e) => {
  if (!isZoomed.value) return;
  const rect = e.currentTarget.getBoundingClientRect();
  zoomPosition.value = {
    x: ((e.clientX - rect.left) / rect.width) * 100,
    y: ((e.clientY - rect.top) / rect.height) * 100,
  };
};

const toggleZoom = () => {
  isZoomed.value = !isZoomed.value;
  if (!isZoomed.value) {
    zoomPosition.value = { x: 50, y: 50 };
  }
};

const prevImage = () => {
  selectedImageIndex.value =
    (selectedImageIndex.value - 1 + productImages.value.length) %
    productImages.value.length;
};

const nextImage = () => {
  selectedImageIndex.value =
    (selectedImageIndex.value + 1) % productImages.value.length;
};

const touchStartX = ref(0);
const touchEndX = ref(0);

const touchStart = (e) => {
  touchStartX.value = e.changedTouches[0].screenX;
};

const touchMove = (e) => {
  touchEndX.value = e.changedTouches[0].screenX;
};

const touchEnd = () => {
  const diff = touchStartX.value - touchEndX.value;
  if (Math.abs(diff) > 50) {
    if (diff > 0) {
      nextImage();
    } else {
      prevImage();
    }
  }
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
          <button
            @click="goBack"
            class="p-2 rounded-xl bg-transparent text-surface-600 hover:bg-surface-100 hover:text-surface-900 active:bg-surface-200 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 transition-colors cursor-pointer"
            aria-label="Kembali ke katalog"
          >
            <Icon icon="mdi:arrow-left" class="w-5 h-5 text-surface-600" />
          </button>
          <h1
            class="font-display font-bold text-xl bg-gradient-to-r from-brand-600 to-brand-800 bg-clip-text text-transparent"
          >
            Detail Produk
          </h1>
          <div class="w-10"></div>
        </div>
      </div>
    </header>

    <main
      class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-18"
    >
      <!-- Loading Skeleton -->
      <div v-if="loading" class="animate-pulse space-y-6">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div
            class="bg-white rounded-2xl shadow-[var(--shadow-elevated)] border border-surface-100 overflow-hidden p-6"
          >
            <div
              class="aspect-square rounded-xl animate-shimmer bg-gradient-to-r from-surface-200 via-surface-100 to-surface-200"
              style="background-size: 200% 100%"
            ></div>
          </div>
          <div
            class="bg-white rounded-2xl shadow-[var(--shadow-elevated)] border border-surface-100 overflow-hidden p-6 space-y-4"
          >
            <div
              class="h-8 w-3/4 animate-shimmer bg-gradient-to-r from-surface-200 via-surface-100 to-surface-200 rounded-xl"
              style="background-size: 200% 100%"
            ></div>
            <div
              class="h-4 w-full animate-shimmer bg-gradient-to-r from-surface-200 via-surface-100 to-surface-200 rounded-xl"
              style="background-size: 200% 100%"
            ></div>
            <div
              class="h-4 w-full animate-shimmer bg-gradient-to-r from-surface-200 via-surface-100 to-surface-200 rounded-xl"
              style="background-size: 200% 100%"
            ></div>
            <div
              class="h-4 w-3/4 animate-shimmer bg-gradient-to-r from-surface-200 via-surface-100 to-surface-200 rounded-xl"
              style="background-size: 200% 100%"
            ></div>
            <div
              class="h-14 w-full animate-shimmer bg-gradient-to-r from-surface-200 via-surface-100 to-surface-200 rounded-xl"
              style="background-size: 200% 100%"
            ></div>
          </div>
        </div>
      </div>

      <!-- Not Found -->
      <div v-else-if="notFound" class="text-center py-16 animate-fade-in">
        <div
          class="w-24 h-24 mx-auto mb-6 bg-brand-50 rounded-2xl flex items-center justify-center"
        >
          <Icon icon="mdi:magnify" class="w-12 h-12 text-brand-500" />
        </div>
        <h2 class="font-display font-semibold text-2xl text-surface-900 mb-2">
          Produk tidak ditemukan
        </h2>
        <p class="text-surface-500 mb-6">
          Produk yang Anda cari tidak tersedia atau telah dihapus
        </p>
        <button
          @click="goBack"
          class="inline-flex items-center justify-center gap-2 px-5 py-2.5 font-medium rounded-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800 focus-visible:ring-brand-500 shadow-sm shadow-brand-500/20 hover:shadow-md hover:shadow-brand-500/30"
        >
          <Icon icon="mdi:arrow-left" class="w-4 h-4" />
          Kembali ke Katalog
        </button>
      </div>

      <!-- Product Detail -->
      <div v-else-if="product" class="animate-slide-up">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Image Gallery -->
          <section
            class="bg-white rounded-3xl shadow-[var(--shadow-elevated)] border border-surface-100 overflow-hidden p-6 relative"
          >
            <!-- Main Image -->
            <div
              class="relative aspect-square rounded-2xl overflow-hidden bg-surface-100 cursor-zoom-in group"
              @click="toggleZoom"
            >
              <img
                :src="productImages[selectedImageIndex]"
                :alt="`${product.title} - Gambar ${selectedImageIndex + 1}`"
                class="w-full h-full object-cover transition-transform duration-500"
                :class="{ 'scale-105': isZoomed }"
                :style="
                  isZoomed
                    ? {
                        transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                      }
                    : {}
                "
                @mousemove="handleMouseMove"
              />
              <!-- Overlay Gradient -->
              <div
                class="absolute inset-0 bg-gradient-to-t from-surface-900/30 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              />

              <!-- Counter Badge -->
              <div
                v-if="productImages.length > 1"
                class="absolute bottom-4 right-4"
              >
                <span
                  class="px-3 py-1.5 bg-white/95 backdrop-blur-sm rounded-full text-sm font-medium text-surface-900 flex items-center gap-1.5 shadow-lg"
                >
                  <Icon icon="mdi:magnify" class="w-4 h-4 text-brand-500" />
                  <span
                    >{{ selectedImageIndex + 1 }} /
                    {{ productImages.length }}</span
                  >
                </span>
              </div>

              <!-- Zoom Hint -->
              <div
                v-if="!isZoomed"
                class="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300"
              >
                <span
                  class="px-3 py-1.5 bg-white/95 backdrop-blur-sm rounded-full text-sm font-medium text-surface-900 flex items-center gap-1.5 shadow-lg"
                >
                  <Icon icon="mdi:magnify" class="w-4 h-4 text-brand-500" />
                  Klik untuk zoom
                </span>
              </div>
            </div>

            <!-- Thumbnail Strip -->
            <div
              v-if="productImages.length > 1"
              class="flex gap-3 mt-5 overflow-x-auto pb-3 scrollbar-hide px-3 pt-3"
            >
              <button
                v-for="(img, idx) in productImages"
                :key="idx"
                @click="selectImage(idx)"
                class="flex-shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden border-2 transition-all duration-300 relative p-1.5 cursor-pointer"
                :class="[
                  selectedImageIndex === idx
                    ? 'border-brand-500 ring-2 ring-brand-500/20 ring-offset-2 ring-offset-white scale-105'
                    : 'border-transparent hover:border-brand-200',
                ]"
                :aria-label="`Gambar ${idx + 1}`"
                :aria-current="selectedImageIndex === idx ? 'true' : 'false'"
              >
                <img
                  :src="img"
                  :alt="`Thumbnail ${idx + 1}`"
                  class="w-full h-full object-cover rounded-lg"
                />
                <!-- Technical Image Badge -->
                <span
                  v-if="
                    product.technicalImage && idx === productImages.length - 1
                  "
                  class="absolute bottom-1 left-1 right-1 bg-brand-600 text-white text-[10px] font-medium px-1.5 py-0.5 rounded text-center"
                >
                  Teknis
                </span>
              </button>
            </div>

            <!-- Fullscreen Zoom Modal -->
            <Teleport to="body">
              <div
                v-if="isZoomed"
                class="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4 animate-fade-in"
                @click.self="isZoomed = false"
              >
                <div class="relative max-w-full max-h-full">
                  <img
                    :src="productImages[selectedImageIndex]"
                    :alt="`Zoom ${product.title}`"
                    class="max-w-full max-h-[85vh] object-contain"
                    @click.stop
                    @touchstart.passive="touchStart"
                    @touchmove.passive="touchMove"
                    @touchend="touchEnd"
                  />
                  <button
                    @click="isZoomed = false"
                    class="absolute -top-14 right-0 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors backdrop-blur-sm cursor-pointer"
                    aria-label="Tutup zoom"
                  >
                    <Icon icon="mdi:close" class="w-6 h-6" />
                  </button>
                  <button
                    v-if="productImages.length > 1"
                    @click.stop="prevImage"
                    class="absolute left-0 top-1/2 -translate-y-1/2 -ml-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors backdrop-blur-sm lg:-ml-14 cursor-pointer"
                    aria-label="Gambar sebelumnya"
                  >
                    <Icon icon="mdi:chevron-left" class="w-6 h-6" />
                  </button>
                  <button
                    v-if="productImages.length > 1"
                    @click.stop="nextImage"
                    class="absolute right-0 top-1/2 -translate-y-1/2 -mr-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors backdrop-blur-sm lg:-mr-14 cursor-pointer"
                    aria-label="Gambar selanjutnya"
                  >
                    <Icon icon="mdi:chevron-right" class="w-6 h-6" />
                  </button>
                </div>
              </div>
            </Teleport>
          </section>

          <!-- Product Info -->
          <section
            class="bg-white rounded-3xl shadow-[var(--shadow-elevated)] border border-surface-100 overflow-hidden p-6 sm:p-8"
          >
            <h2
              class="font-display font-bold text-3xl sm:text-4xl text-surface-900 mb-4 leading-tight"
            >
              {{ product.title }}
            </h2>

            <!-- Technical Image Section -->
            <div
              v-if="product.technicalImage"
              class="mb-6 p-4 bg-brand-50 rounded-xl border border-brand-100"
            >
              <div
                class="flex items-center gap-2 text-brand-700 font-medium mb-3"
              >
                <Icon icon="mdi:ruler" class="w-5 h-5" />
                Petunjuk Ukuran & Teknis
              </div>
              <div class="rounded-lg overflow-hidden bg-white shadow-sm">
                <img
                  :src="product.technicalImage"
                  :alt="`Petunjuk teknis ${product.title}`"
                  class="w-full h-auto object-cover cursor-zoom-in hover:opacity-90 transition-opacity duration-200"
                  @click="selectImage(productImages.length - 1)"
                />
              </div>
            </div>

            <!-- Description -->
            <div class="mb-8">
              <h3
                class="font-display font-semibold text-lg text-surface-900 mb-3"
              >
                Deskripsi Produk
              </h3>
              <div class="prose-custom whitespace-pre-line">
                {{ product.description }}
              </div>
            </div>

            <!-- CTA Buttons -->
            <div class="border-t border-surface-200 pt-6 space-y-3">
              <a
                :href="whatsappLink"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2 px-5 py-2.5 font-medium rounded-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm w-full bg-accent-500 text-white hover:bg-accent-600 active:bg-accent-700 focus-visible:ring-accent-500 shadow-sm shadow-accent-500/20 hover:shadow-md hover:shadow-accent-500/30"
              >
                <Icon icon="mdi:whatsapp" class="w-5 h-5" />
                Hubungi via WhatsApp
              </a>
              <a
                :href="emailLink"
                class="inline-flex items-center justify-center gap-2 px-5 py-2.5 font-medium rounded-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm w-full bg-white text-surface-700 border border-surface-300 hover:bg-surface-50 active:bg-surface-100 focus-visible:ring-brand-500 hover:border-brand-300"
              >
                <Icon icon="mdi:email" class="w-5 h-5" />
                Hubungi via Email
              </a>
            </div>

            <!-- Share Section -->
            <div class="pt-6 border-t border-surface-200">
              <p class="text-sm text-surface-500 mb-3 text-center">
                Bagikan produk ini
              </p>
              <div class="flex justify-center gap-3">
                <button
                  class="p-3 rounded-xl bg-transparent text-accent-500 hover:bg-surface-100 hover:text-accent-600 active:bg-surface-200 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 transition-colors"
                  aria-label="Bagikan ke WhatsApp"
                >
                  <Icon icon="mdi:whatsapp" class="w-5 h-5 text-accent-500" />
                </button>
                <button
                  class="p-3 rounded-xl bg-transparent text-brand-500 hover:bg-surface-100 hover:text-brand-600 active:bg-surface-200 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 transition-colors"
                  aria-label="Bagikan ke Facebook"
                >
                  <Icon icon="mdi:facebook" class="w-5 h-5 text-brand-500" />
                </button>
                <button
                  class="p-3 rounded-xl bg-transparent text-surface-500 hover:bg-surface-100 hover:text-surface-600 active:bg-surface-200 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 transition-colors"
                  aria-label="Salin tautan"
                >
                  <Icon
                    icon="mdi:link-variant"
                    class="w-5 h-5 text-surface-500"
                  />
                </button>
              </div>
            </div>
          </section>
        </div>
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
</style>
