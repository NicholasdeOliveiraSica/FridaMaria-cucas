<template>
  <div :class="[
    'rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between group relative',
    isSpecial ? 'bg-gradient-to-b from-amber-50/90 via-white to-white border-2 border-brandGold shadow-md hover:shadow-lg' : 'bg-white border border-stone-200/90'
  ]">
    <div v-if="isSpecial" class="absolute top-3 right-3 z-10 bg-brandGold text-white text-[10px] font-extrabold px-3 py-1 rounded-full shadow-sm">
      🔥 Destaque da Casa
    </div>

    <div>
      <div :class="['h-52 overflow-hidden relative', isSpecial ? 'bg-amber-100' : 'bg-amber-50']">
        <img :src="img" :alt="title" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
        <span :class="[
          'absolute top-4 left-4 text-[11px] font-bold px-3 py-1 rounded-full shadow-xs',
          isSpecial ? 'bg-brandDark text-brandAmber' : 'bg-white/90 backdrop-blur-md text-brandDark'
        ]">
          {{ badge }}
        </span>
      </div>

      <div class="p-5 space-y-2">
        <h3 class="font-serif text-lg font-bold text-brandDark">{{ title }}</h3>
        <p class="text-xs text-stone-600 leading-relaxed">{{ description }}</p>
      </div>
    </div>

    <div class="p-5 pt-0 space-y-4">
      <!-- Size Radio Options -->
      <div class="grid grid-cols-2 gap-2">
        <label v-for="(opt, idx) in sizes" :key="idx" class="cursor-pointer">
          <input 
            type="radio" 
            :name="`size-${id}`" 
            :value="opt.value" 
            :checked="selectedSizeValue === opt.value" 
            class="peer hidden" 
            @change="onSizeChange(opt.size, opt.price, opt.value)"
          >
          <div :class="[
            'p-2.5 rounded-xl text-center transition-all',
            isSpecial 
              ? 'border border-amber-300 peer-checked:border-brandGold peer-checked:bg-brandGold peer-checked:text-white' 
              : 'border border-stone-200 peer-checked:border-brandGold peer-checked:bg-amber-50'
          ]">
            <span class="block text-[10px] font-bold uppercase opacity-80">{{ opt.label }}</span>
            <span class="text-xs font-extrabold" :class="!isSpecial ? 'text-brandDark' : ''">R$ {{ opt.price.toFixed(2).replace('.', ',') }}</span>
          </div>
        </label>
      </div>

      <!-- Add to Bag Button -->
      <button 
        @click="addSelectedToCart(id, title, img)" 
        class="w-full bg-brandGold hover:bg-amber-700 text-white font-bold text-xs py-3 px-3 rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
      >
        <i class="fa-solid fa-plus"></i>
        <span>Adicionar à Sacola (R$ {{ currentPrice.toFixed(2).replace('.', ',') }})</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  id: string
  title: string
  description: string
  badge: string
  img: string
  isSpecial?: boolean
  sizes: Array<{ label: string; size: string; price: number; value: string }>
}>()

const { cardSelectedSizes, updateCardPrice, addSelectedToCart } = useCart()

const selectedSizeValue = ref(props.sizes[0].value)

const currentPrice = computed(() => {
  return cardSelectedSizes.value[props.id]?.price || props.sizes[0].price
})

function onSizeChange(size: string, price: number, value: string) {
  selectedSizeValue.value = value
  updateCardPrice(props.id, size, price)
}
</script>
