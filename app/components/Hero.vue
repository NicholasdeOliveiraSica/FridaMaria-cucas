<template>
  <section class="py-12 lg:py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-12 gap-12 items-center">
        
        <!-- Hero Content -->
        <div class="lg:col-span-6 space-y-6 text-center lg:text-left">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/70 border border-amber-300/60 text-amber-900 text-xs font-bold">
            <span class="w-2 h-2 rounded-full bg-amber-500 animate-ping"></span>
            <span>Sabores da Semana Abertos para Encomendas</span>
          </div>

          <h1 class="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brandDark leading-[1.12]">
            O sabor caseiro da vovó na sua mesa.
          </h1>

          <p class="text-base sm:text-lg text-brandBrown font-normal max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Cucas fresquinhas com massa fofinha e a tradicional farofa crocante amanteigada. Faça seu pedido em segundos monte sua sacola e envie diretamente pro nosso WhatsApp.
          </p>

          <!-- Size & Price Pill Box -->
          <div class="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-xs max-w-md mx-auto lg:mx-0 flex items-center justify-around">
            <div class="text-center">
              <span class="text-[11px] uppercase font-extrabold tracking-wider text-stone-500 block">Pequena (10x20 cm)</span>
              <span class="font-serif text-2xl font-bold text-brandDark">R$ 20,00</span>
            </div>
            <div class="h-8 w-px bg-stone-200"></div>
            <div class="text-center">
              <span class="text-[11px] uppercase font-extrabold tracking-wider text-stone-500 block">Grande (20x25 cm)</span>
              <span class="font-serif text-2xl font-bold text-brandDark">R$ 30,00</span>
            </div>
          </div>

          <!-- CTA Actions -->
          <div class="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <a href="#sabores" class="w-full sm:w-auto bg-brandGold hover:bg-amber-700 text-white font-bold text-base px-7 py-3.5 rounded-2xl shadow-md hover:shadow-lg transition-all text-center flex items-center justify-center gap-2">
              <span>Montar Minha Sacola</span>
              <i class="fa-solid fa-arrow-down text-sm"></i>
            </a>

            <button @click="toggleCartDrawer(true)" class="w-full sm:w-auto bg-white hover:bg-stone-100 text-brandDark font-semibold text-base px-6 py-3.5 rounded-2xl border border-stone-300 transition-all text-center flex items-center justify-center gap-2">
              <i class="fa-solid fa-bag-shopping text-brandGold"></i>
              <span>Ver Sacola ({{ totalCount }})</span>
            </button>
          </div>
        </div>

        <!-- Hero Visual Image (Circular Seal) -->
        <div class="lg:col-span-6 flex justify-center">
          <div class="relative max-w-sm sm:max-w-md w-full flex justify-center">
            <div class="relative bg-white p-3 rounded-full border-4 border-amber-200/90 shadow-2xl overflow-hidden group aspect-square w-full">
              <img src="/frida-maria-cuca.jpg" alt="Frida Maria Cucas Artesanais" class="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-500 shadow-inner">
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { toggleCartDrawer, totalCount } = useCart()
</script>
