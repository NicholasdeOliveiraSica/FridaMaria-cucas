<template>
  <div>
    <!-- Drawer Overlay -->
    <div 
      @click="toggleCartDrawer(false)" 
      :class="[
        'fixed inset-0 bg-black/60 backdrop-blur-xs z-50 transition-opacity duration-300',
        isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      ]"
    ></div>

    <!-- Drawer Panel -->
    <aside 
      :class="[
        'fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl transition-transform duration-300 ease-out flex flex-col',
        isCartOpen ? 'translate-x-0' : 'translate-x-full'
      ]"
    >
      
      <!-- Drawer Header -->
      <div class="p-6 border-b border-stone-200 flex items-center justify-between bg-[#FAF8F5]">
        <div class="flex items-center gap-2">
          <i class="fa-solid fa-bag-shopping text-brandGold text-lg"></i>
          <h3 class="font-serif text-xl font-bold text-brandDark">Sua Sacola</h3>
          <span class="bg-amber-100 text-amber-900 text-xs font-bold px-2.5 py-0.5 rounded-full">{{ totalCount }} item{{ totalCount !== 1 ? 's' : '' }}</span>
        </div>
        <button @click="toggleCartDrawer(false)" class="w-8 h-8 rounded-full hover:bg-stone-200 text-stone-500 flex items-center justify-center transition-colors">
          <i class="fa-solid fa-xmark text-lg"></i>
        </button>
      </div>

      <!-- Drawer Body (Items List) -->
      <div class="flex-grow p-6 overflow-y-auto space-y-4">
        <!-- Empty State -->
        <div v-if="cart.length === 0" class="text-center py-16 space-y-4">
          <div class="w-16 h-16 rounded-full bg-stone-100 text-stone-400 flex items-center justify-center text-3xl mx-auto">
            🛍️
          </div>
          <h4 class="font-serif text-lg font-bold text-brandDark">Sua sacola está vazia</h4>
          <p class="text-xs text-stone-500 max-w-xs mx-auto">Adicione uma cuca deliciosa do nosso cardápio para finalizar seu pedido no WhatsApp.</p>
        </div>

        <!-- Itemized List -->
        <div v-else class="space-y-3">
          <div 
            v-for="(item, idx) in cart" 
            :key="item.id" 
            class="bg-stone-50 p-3.5 rounded-2xl border border-stone-200 flex items-center justify-between gap-3"
          >
            <img :src="item.img" :alt="item.flavor" class="w-14 h-14 rounded-xl object-cover border border-stone-200 shrink-0">
            <div class="flex-grow">
              <h4 class="font-serif font-bold text-sm text-brandDark">{{ item.flavor }}</h4>
              <span class="text-[10px] text-stone-500 block uppercase font-bold">{{ item.size }}</span>
              <span class="text-xs font-extrabold text-brandGold">R$ {{ (item.price * item.qty).toFixed(2).replace('.', ',') }}</span>
            </div>
            <div class="flex items-center gap-1.5 bg-white border border-stone-200 rounded-lg p-1">
              <button @click="changeQty(idx, -1)" class="w-6 h-6 rounded hover:bg-stone-100 text-stone-600 flex items-center justify-center text-xs font-bold">-</button>
              <span class="text-xs font-bold w-4 text-center">{{ item.qty }}</span>
              <button @click="changeQty(idx, 1)" class="w-6 h-6 rounded hover:bg-stone-100 text-stone-600 flex items-center justify-center text-xs font-bold">+</button>
            </div>
            <button @click="removeItem(idx)" class="text-stone-400 hover:text-red-500 p-1 text-xs transition-colors">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- Drawer Footer (Checkout Form & WhatsApp Trigger) -->
      <div class="p-6 border-t border-stone-200 bg-[#FAF8F5] space-y-4">
        
        <!-- Checkout Fields -->
        <div class="space-y-3">
          <div>
            <label class="block text-[11px] font-bold text-stone-600 uppercase mb-1">Seu Nome</label>
            <input v-model="customer.name" type="text" placeholder="Digite seu nome" class="w-full text-xs p-3 rounded-xl border border-stone-200 bg-white focus:outline-none focus:border-brandGold">
          </div>

          <div class="grid grid-cols-2 gap-2">
            <div>
              <label class="block text-[11px] font-bold text-stone-600 uppercase mb-1">Entrega / Retirada</label>
              <select v-model="customer.delivery" class="w-full text-xs p-3 rounded-xl border border-stone-200 bg-white focus:outline-none focus:border-brandGold">
                <option value="Retirada no Local">Retirada no Local</option>
                <option value="Entrega a Combinar">Entrega (+ Taxinha)</option>
              </select>
            </div>
            <div>
              <label class="block text-[11px] font-bold text-stone-600 uppercase mb-1">Pagamento</label>
              <select v-model="customer.payment" class="w-full text-xs p-3 rounded-xl border border-stone-200 bg-white focus:outline-none focus:border-brandGold">
                <option value="PIX">PIX</option>
                <option value="Cartão">Cartão</option>
                <option value="Dinheiro">Dinheiro</option>
              </select>
            </div>
          </div>

          <div v-if="customer.delivery.includes('Entrega')">
            <label class="block text-[11px] font-bold text-stone-600 uppercase mb-1">Endereço de Entrega</label>
            <input v-model="customer.address" type="text" placeholder="Rua, número e bairro" class="w-full text-xs p-3 rounded-xl border border-stone-200 bg-white focus:outline-none focus:border-brandGold">
          </div>
        </div>

        <!-- Subtotal & Total -->
        <div class="pt-2 border-t border-stone-200/80 flex items-center justify-between text-sm">
          <span class="font-bold text-stone-600">Total do Pedido:</span>
          <span class="font-serif text-2xl font-extrabold text-brandDark">R$ {{ totalPrice.toFixed(2).replace('.', ',') }}</span>
        </div>

        <!-- Send WhatsApp Button -->
        <button @click="onSendOrder" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-4 rounded-2xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2.5">
          <i class="fa-brands fa-whatsapp text-xl"></i>
          <span>Enviar Pedido para WhatsApp</span>
        </button>
      </div>

    </aside>
  </div>
</template>

<script setup lang="ts">
const { cart, isCartOpen, toggleCartDrawer, changeQty, removeItem, totalCount, totalPrice, sendOrderToWhatsApp } = useCart()

const customer = reactive({
  name: '',
  delivery: 'Retirada no Local',
  payment: 'PIX',
  address: ''
})

function onSendOrder() {
  sendOrderToWhatsApp(customer)
}
</script>
