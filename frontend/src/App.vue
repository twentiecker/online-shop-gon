<script setup>
import { RouterView } from 'vue-router'
import { Transition } from 'vue'
</script>

<template>
  <Transition name="fade" mode="out-in">
    <RouterView />
  </Transition>
</template>