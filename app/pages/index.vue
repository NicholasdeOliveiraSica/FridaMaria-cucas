<template>
  <div class="bg-[#FAF8F5] text-brandDark font-sans antialiased min-h-screen flex flex-col relative overflow-x-hidden">
    <Header />
    <main class="flex-grow">
      <Hero />
      <FlyerBanner />
      <Catalog />
      <Tradition />
    </main>
    <Footer />
    <CartDrawer />
    <FloatingCartButton />
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Frida Maria - Cucas Artesanais por Encomenda'
})
</script>
