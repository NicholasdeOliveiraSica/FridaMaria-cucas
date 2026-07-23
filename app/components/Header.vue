<template>
  <header class="sticky top-0 z-40 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-stone-200/80">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
      
      <!-- Brand Logo -->
      <a href="#" class="flex items-center gap-3 group">
        <img src="/frida-maria-cuca.jpg" alt="Logo Frida Maria" class="w-12 h-12 rounded-full object-cover border-2 border-amber-300 shadow-sm group-hover:scale-105 transition-transform">
        <div>
          <span class="font-serif text-2xl font-bold text-brandDark tracking-tight block leading-none">Frida Maria</span>
          <span class="text-[11px] font-semibold tracking-widest text-brandGold uppercase">Cucas Artesanais</span>
        </div>
      </a>

      <!-- Navigation Links -->
      <nav class="hidden md:flex items-center gap-8 text-sm font-medium text-brandBrown">
        <a href="#sabores" class="hover:text-brandGold transition-colors">Sabores da Semana</a>
        <a href="#tradicao" class="hover:text-brandGold transition-colors">Nossa Tradição</a>
        <a href="#contato" class="hover:text-brandGold transition-colors">Contato</a>
      </nav>

      <!-- Actions & Cart Button -->
      <div class="flex items-center gap-4">
        <a href="https://wa.me/5547997115408" target="_blank" rel="noopener noreferrer" class="hidden sm:flex items-center gap-2 text-xs font-bold text-stone-600 hover:text-emerald-700">
          <i class="fa-brands fa-whatsapp text-emerald-600 text-base"></i>
          (47) 99711-5408
        </a>

        <!-- Shopping Bag Trigger -->
        <button @click="toggleCartDrawer(true)" class="relative bg-brandGold hover:bg-amber-700 text-white px-4 py-2.5 rounded-2xl font-semibold text-sm transition-all shadow-sm hover:shadow flex items-center gap-2.5 group">
          <i class="fa-solid fa-bag-shopping text-white text-base group-hover:scale-110 transition-transform"></i>
          <span class="hidden sm:inline">Sua Sacola</span>
          <span class="bg-white text-brandDark text-[11px] font-extrabold px-2 py-0.5 rounded-full min-w-[20px] text-center">{{ totalCount }}</span>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
const { toggleCartDrawer, totalCount } = useCart()
</script>
