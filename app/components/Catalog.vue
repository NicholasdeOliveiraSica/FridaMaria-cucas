<template>
  <section id="sabores" class="py-14">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div class="text-center max-w-2xl mx-auto space-y-3 mb-12">
        <span class="text-xs font-extrabold uppercase tracking-widest text-brandGold bg-amber-100/80 px-3.5 py-1 rounded-full border border-amber-200">
          Monte o Seu Pedido
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-extrabold text-brandDark">Sabores da Semana</h2>
        <p class="text-stone-600 text-sm">Selecione o tamanho desejado e adicione à sua sacola para enviar via WhatsApp.</p>
      </div>

      <!-- Catalog Grid (4 Cards) -->
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <ProductCard 
          v-for="item in products" 
          :key="item.id" 
          v-bind="item" 
        />
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
const products = [
  {
    id: 'p2',
    title: 'Abacaxi com Coco',
    description: 'Combinação perfeita do doce da fruta com o toque tropical do coco ralado e farofa amanteigada.',
    badge: '🍍🥥 Abacaxi com Coco',
    img: '/fridamaria-fornada.jpeg',
    isSpecial: false,
    sizes: [
      { label: 'Pequena 10x20', size: 'Pequena (10x20)', price: 20, value: 'Pequena (10x20)|20' },
      { label: 'Grande 20x25', size: 'Grande (20x25)', price: 30, value: 'Grande (20x25)|30' }
    ]
  },
  {
    id: 'p3',
    title: 'Farofa amanteigada crocante',
    description: 'A famosa farofa caseira amanteigada e super crocante da Frida Maria em porção especial para você polvilhar ou saborear purinha.',
    badge: '🥣 Pote Especial',
    img: '/frida-maria-cuca.jpg',
    isSpecial: true,
    sizes: [
      { label: 'Porção 100g', size: '100g', price: 20, value: '100g|20' },
      { label: 'Porção 200g', size: '200g', price: 30, value: '200g|30' }
    ]
  },
  {
    id: 'p4',
    title: 'Cuca de Milho',
    description: 'Saborosa cuca de milho artesanal quentinha com farofa amanteigada crocante por cima, perfeita para o seu café.',
    badge: '🌽 Cuca de Milho',
    img: '/fridamaria-cuca3-milho.jpeg',
    isSpecial: false,
    sizes: [
      { label: 'Pequena 10x20', size: 'Pequena (10x20)', price: 20, value: 'Pequena (10x20)|20' },
      { label: 'Grande 20x25', size: 'Grande (20x25)', price: 30, value: 'Grande (20x25)|30' }
    ]
  },
  {
    id: 'p5',
    title: 'Banana com Doce de Leite',
    description: 'Massa macia com banana fresquinha e uma camada generosa de doce de leite cremoso.',
    badge: '🍌🍯 Gourmet',
    img: '/fridamaria-cuca2-docedeleitecombanana.jpeg',
    isSpecial: false,
    sizes: [
      { label: 'Pequena 10x20', size: 'Pequena (10x20)', price: 20, value: 'Pequena (10x20)|20' },
      { label: 'Grande 20x25', size: 'Grande (20x25)', price: 30, value: 'Grande (20x25)|30' }
    ]
  }
]
</script>
