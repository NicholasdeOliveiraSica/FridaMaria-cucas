export interface CartItem {
  id: number
  flavor: string
  price: number
  size: string
  img: string
  qty: number
}

export const useCart = () => {
  const cart = useState<CartItem[]>('cart', () => [])
  const isCartOpen = useState<boolean>('isCartOpen', () => false)

  // Track selected size for each product card
  const cardSelectedSizes = useState<Record<string, { size: string; price: number }>>('cardSelectedSizes', () => ({
    p1: { size: 'Pequena (10x20)', price: 20 },
    p2: { size: 'Pequena (10x20)', price: 20 },
    p3: { size: 'Pequena (10x20)', price: 20 },
    p4: { size: 'Pequena (10x20)', price: 20 },
    p5: { size: 'Pequena (10x20)', price: 20 },
    p6: { size: 'Pequena (10x20)', price: 20 },
    p7: { size: 'Pequena (10x20)', price: 20 },
    p8: { size: 'Pequena (10x20)', price: 20 },
    p9: { size: 'Pequena (10x20)', price: 20 }
  }))

  const toggleCartDrawer = (open?: boolean) => {
    if (typeof open === 'boolean') {
      isCartOpen.value = open
    } else {
      isCartOpen.value = !isCartOpen.value
    }
  }

  const updateCardPrice = (cardId: string, size: string, price: number) => {
    cardSelectedSizes.value[cardId] = { size, price }
  }

  const addToCart = (flavor: string, price: number, size: string, img: string) => {
    const existingIndex = cart.value.findIndex(item => item.flavor === flavor && item.size === size)
    if (existingIndex > -1) {
      cart.value[existingIndex].qty += 1
    } else {
      cart.value.push({
        id: Date.now() + Math.random(),
        flavor,
        price,
        size,
        img,
        qty: 1
      })
    }
    toggleCartDrawer(true)
  }

  const addSelectedToCart = (cardId: string, flavorName: string, imgPath: string) => {
    const selected = cardSelectedSizes.value[cardId] || { size: 'Pequena (10x20)', price: 20 }
    addToCart(flavorName, selected.price, selected.size, imgPath)
  }

  const quickAdd = (flavorName: string, price: number, size: string, imgPath: string) => {
    addToCart(flavorName, price, size, imgPath)
  }

  const changeQty = (index: number, delta: number) => {
    if (cart.value[index]) {
      cart.value[index].qty += delta
      if (cart.value[index].qty <= 0) {
        cart.value.splice(index, 1)
      }
    }
  }

  const removeItem = (index: number) => {
    cart.value.splice(index, 1)
  }

  const totalCount = computed(() => cart.value.reduce((acc, item) => acc + item.qty, 0))
  const totalPrice = computed(() => cart.value.reduce((acc, item) => acc + (item.price * item.qty), 0))

  const sendOrderToWhatsApp = (customer: { name: string; delivery: string; payment: string; address?: string }) => {
    if (cart.value.length === 0) {
      alert('Sua sacola está vazia! Escolha pelo menos uma cuca antes de enviar o pedido.')
      return
    }

    const name = customer.name.trim() || 'Não informado'
    const delivery = customer.delivery
    const payment = customer.payment
    const address = customer.address?.trim() || ''

    let itemsText = cart.value.map(i => `- ${i.qty}x *${i.flavor}* (${i.size}) -> R$ ${(i.price * i.qty).toFixed(2).replace('.', ',')}`).join('\n')
    const totalFormatted = totalPrice.value.toFixed(2).replace('.', ',')

    let msg = `*NOVO PEDIDO - FRIDA MARIA CUCAS* 🌻\n\n`
    msg += `*Itens do Pedido:*\n${itemsText}\n\n`
    msg += `*Total:* R$ ${totalFormatted}\n\n`
    msg += `*Cliente:* ${name}\n`
    msg += `*Opção de Entrega:* ${delivery}\n`
    if (delivery.includes('Entrega') && address) {
      msg += `*Endereço:* ${address}\n`
    }
    msg += `*Forma de Pagamento:* ${payment}\n\n`
    msg += `_Aguardo a confirmação e o prazo de preparo/entrega!_ ❤️`

    const encodedMsg = encodeURIComponent(msg)
    window.open(`https://wa.me/5547997115408?text=${encodedMsg}`, '_blank')
  }

  return {
    cart,
    isCartOpen,
    cardSelectedSizes,
    toggleCartDrawer,
    updateCardPrice,
    addToCart,
    addSelectedToCart,
    quickAdd,
    changeQty,
    removeItem,
    totalCount,
    totalPrice,
    sendOrderToWhatsApp
  }
}
