<script setup>
import { useRouter } from "vue-router";
import { Icon } from "@iconify/vue";
import { getImageUrl } from "../api";
import { computed } from "vue";

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
});

const router = useRouter();

const navigateToDetail = () => {
  router.push({ name: "detail", params: { id: props.product.id } });
};

const imageSrc = computed(() => getImageUrl(props.product.images[0]));
</script>

<template>
  <article
    class="bg-white rounded-2xl shadow-(--shadow-card) border border-surface-200 overflow-hidden transition-all duration-300 hover:shadow-(--shadow-card-hover) hover:border-brand-100 hover:-translate-y-0.5 group animate-fade-in cursor-pointer"
    @click="navigateToDetail"
    tabindex="0"
    @keydown.enter="navigateToDetail"
    @keydown.space.prevent="navigateToDetail"
    role="button"
    :aria-label="`Lihat detail ${product.title}`"
  >
    <!-- Product Image -->
    <div class="relative aspect-square overflow-hidden bg-surface-100">
      <img
        :src="imageSrc"
        :alt="product.title"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        loading="lazy"
      />
      <!-- Quick View Badge -->
      <div
        class="absolute inset-0 bg-linear-to-t from-surface-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4"
      >
        <span
          class="w-full px-4 py-2 bg-white/95 backdrop-blur-sm rounded-xl text-center text-sm font-medium text-surface-900 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 shadow-lg"
        >
          Lihat Detail
        </span>
      </div>

      <!-- Image Count Badge -->
      <div v-if="product.images.length > 1" class="absolute top-3 right-3">
        <span
          class="px-2 py-1 bg-white/95 backdrop-blur-sm rounded-full text-xs font-medium text-surface-700 flex items-center gap-1 shadow-sm"
        >
          <Icon
            icon="mdi:image-multiple"
            class="w-3.5 h-3.5 text-brand-500"
          />
          {{ product.images.length }}
        </span>
      </div>
    </div>

    <!-- Product Info -->
    <div class="p-5">
      <h3
        class="font-display font-semibold text-surface-900 text-base line-clamp-2 group-hover:text-brand-600 transition-colors duration-200 mb-2"
      >
        {{ product.title }}
      </h3>

      <!-- Tags -->
      <div class="flex flex-wrap gap-1.5" v-if="product.technicalImage">
        <span
          class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-brand-50 text-brand-700 border border-brand-100"
        >
          <Icon icon="mdi:ruler" class="w-3 h-3 mr-1" />
          Petunjuk Ukuran
        </span>
      </div>
    </div>
  </article>
</template>
