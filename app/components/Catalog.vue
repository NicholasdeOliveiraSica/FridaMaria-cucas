<template>
  <section id="sabores" class="py-14">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div class="text-center max-w-2xl mx-auto space-y-3 mb-12">
        <span class="text-xs font-extrabold uppercase tracking-widest text-brandGold bg-amber-100/80 px-3.5 py-1 rounded-full border border-amber-200">
          Monte o Seu Pedido
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-extrabold text-brandDark">Nosso Cardápio</h2>
        <p class="text-stone-600 text-sm">Selecione o tamanho desejado e adicione à sua sacola para enviar via WhatsApp.</p>
      </div>

      <!-- Catalog Grid (9 Cards in 3 Columns) -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
    id: 'p1',
    title: 'Cuca de Abacaxi',
    description: 'Recheio artesanal suculento de abacaxi fresco com farofa amanteigada dourada e crocante.',
    badge: '🍍 Abacaxi',
    img: '/fridamaria-cuca1.jpeg',
    isSpecial: false,
    sizes: [
      { label: 'Pequena 10x20', size: 'Pequena (10x20)', price: 20, value: 'Pequena (10x20)|20' },
      { label: 'Grande 20x25', size: 'Grande (20x25)', price: 30, value: 'Grande (20x25)|30' }
    ]
  },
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
    title: 'Cuca de Farofa',
    description: 'A tradicionalíssima cuca alemã com massa fofinha e uma camada generosa de farofa crocante amanteigada.',
    badge: '🥣 Tradicional',
    img: '/cuca.jpg',
    isSpecial: false,
    sizes: [
      { label: 'Pequena 10x20', size: 'Pequena (10x20)', price: 20, value: 'Pequena (10x20)|20' },
      { label: 'Grande 20x25', size: 'Grande (20x25)', price: 30, value: 'Grande (20x25)|30' }
    ]
  },
  {
    id: 'p4',
    title: 'Banana com farofa',
    description: 'Fatias de banana no ponto certo salpicadas com canela e cobertas com farofa artesanal crocante.',
    badge: '🍌 Favorita',
    img: '/frida-maria-cuca.jpg',
    isSpecial: false,
    sizes: [
      { label: 'Pequena 10x20', size: 'Pequena (10x20)', price: 20, value: 'Pequena (10x20)|20' },
      { label: 'Grande 20x25', size: 'Grande (20x25)', price: 30, value: 'Grande (20x25)|30' }
    ]
  },
  {
    id: 'p5',
    title: 'Banana com goiaba',
    description: 'Combinação irresistível de banana fatiada com recheio cremoso de goiabada artesanal e farofa crocante.',
    badge: '🍌🔴 Novidade',
    img: '/frida-maria-cuca.jpg',
    isSpecial: false,
    sizes: [
      { label: 'Pequena 10x20', size: 'Pequena (10x20)', price: 20, value: 'Pequena (10x20)|20' },
      { label: 'Grande 20x25', size: 'Grande (20x25)', price: 30, value: 'Grande (20x25)|30' }
    ]
  },
  {
    id: 'p6',
    title: 'Banana com doce de leite',
    description: 'Massa macia com banana fresquinha e uma camada generosa de doce de leite cremoso.',
    badge: '🍌🍯 Gourmet',
    img: '/fridamaria-cuca2-docedeleitecombanana.jpeg',
    isSpecial: false,
    sizes: [
      { label: 'Pequena 10x20', size: 'Pequena (10x20)', price: 20, value: 'Pequena (10x20)|20' },
      { label: 'Grande 20x25', size: 'Grande (20x25)', price: 30, value: 'Grande (20x25)|30' }
    ]
  },
  {
    id: 'p7',
    title: 'Bolo de fubá com coco',
    description: 'Bolo caseiro fofinho de fubá artesanal com bastante coco ralado fresco, perfeito para o café.',
    badge: '🍰 Bolo Caseiro',
    img: '/frida-maria-cuca.jpg',
    isSpecial: false,
    sizes: [
      { label: 'Pequena 10x20', size: 'Pequena (10x20)', price: 20, value: 'Pequena (10x20)|20' },
      { label: 'Grande 20x25', size: 'Grande (20x25)', price: 30, value: 'Grande (20x25)|30' }
    ]
  },
  {
    id: 'p8',
    title: 'Bolo de milho com coco',
    description: 'Receita tradicional de bolo de milho bem cremoso polvilhado com coco ralado fresquinho.',
    badge: '🌽 Bolo Caseiro',
    img: '/fridamaria-cuca3-milho.jpeg',
    isSpecial: false,
    sizes: [
      { label: 'Pequena 10x20', size: 'Pequena (10x20)', price: 20, value: 'Pequena (10x20)|20' },
      { label: 'Grande 20x25', size: 'Grande (20x25)', price: 30, value: 'Grande (20x25)|30' }
    ]
  },
  {
    id: 'p9',
    title: 'Bolo de fubá com goiabada',
    description: 'Bolo de fubá fofinho recheado com pedaços derretidos de goiabada caseira, o verdadeiro sabor da roça.',
    badge: '🍰 Bolo Caseiro',
    img: '/frida-maria-cuca.jpg',
    isSpecial: false,
    sizes: [
      { label: 'Pequena 10x20', size: 'Pequena (10x20)', price: 20, value: 'Pequena (10x20)|20' },
      { label: 'Grande 20x25', size: 'Grande (20x25)', price: 30, value: 'Grande (20x25)|30' }
    ]
  }
]
</script>
