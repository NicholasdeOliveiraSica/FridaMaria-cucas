<template>
  <section id="tradicao" class="py-16 bg-white border-t border-stone-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-12 gap-12 items-center">
        <div class="lg:col-span-6 grid grid-cols-2 gap-4">
          <img src="/fridamaria-fornada.jpeg" alt="Fornada de Cucas Frida Maria" class="rounded-2xl h-64 object-cover w-full shadow-sm">
          <img src="/frida-maria-cuca.jpg" alt="Vovó Frida Maria" class="rounded-2xl h-64 object-cover w-full shadow-sm">
        </div>
        <div class="lg:col-span-6 space-y-5">
          <span class="text-xs font-extrabold uppercase tracking-widest text-brandGold">Carinho de Vovó</span>
          <h2 class="font-serif text-3xl sm:text-4xl font-bold text-brandDark">Nossa Tradição Familiar</h2>
          <p class="text-stone-600 text-sm leading-relaxed">
            A Frida Maria nasceu da vontade de resgatar o sabor acolhedor das cucas alemãs de família. Cada receita é feita manualmente com ovos caipiras, manteiga de qualidade e o carinho que transforma um café da tarde em um momento inesquecível.
          </p>
          <div class="pt-2 flex items-center gap-4">
            <button @click="toggleCartDrawer(true)" class="bg-brandGold hover:bg-amber-700 text-white text-xs font-bold px-6 py-3.5 rounded-xl shadow-sm transition-colors">
              Fazer Pedido Agora
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { toggleCartDrawer } = useCart()
</script>
