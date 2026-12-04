<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const router = useRouter()

const navigateToDetail = () => {
  router.push({ name: 'detail', params: { id: props.product.id } })
}
</script>

<template>
  <article
    class="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden cursor-pointer"
    @click="navigateToDetail"
  >
    <div class="aspect-square relative overflow-hidden bg-gray-100">
      <img
        :src="product.image"
        :alt="product.title"
        class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        loading="lazy"
      />
    </div>

    <div class="p-4">
      <h3 class="font-medium text-gray-900 text-sm line-clamp-2">
        {{ product.title }}
      </h3>
    </div>
  </article>
</template>