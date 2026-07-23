<template>
  <button 
    @click="toggleCartDrawer(true)" 
    class="fixed bottom-6 right-6 z-40 bg-brandGold hover:bg-amber-700 text-white p-4 rounded-full shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-2"
    title="Sua Sacola"
  >
    <i class="fa-solid fa-bag-shopping text-white text-2xl"></i>
    <span class="bg-white text-brandDark text-xs font-bold px-2 py-0.5 rounded-full">{{ totalCount }}</span>
  </button>
</template>

<script setup lang="ts">
const { toggleCartDrawer, totalCount } = useCart()
</script>
