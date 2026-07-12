<script lang="ts">
import { defineComponent } from 'vue'
import ProductCard from './components/ProductCard.vue'
import CartSummary from './components/CartSummary.vue'
import { Cart } from './models/Cart'
import type { Product } from './models/Product'
import type { Category } from './models/Category'

export default defineComponent({
  name: 'App',
  components: {
    ProductCard,
    CartSummary,
  },
  data() {
    return {
      products: [
        {
          id: 1,
          name: 'Teclado Mecânico Keychron K8',
          price: 650,
          category: { id: 'eletronicos', title: 'Eletrônicos' } as Category,
          image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=500&q=60'
        },
        {
          id: 2,
          name: 'Monitor UltraWide LG 29"',
          price: 1350,
          category: { id: 'eletronicos', title: 'Eletrônicos' } as Category,
          image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=500&q=60'
        },
        {
          id: 3,
          name: 'Cadeira Ergonômica ThunderX3',
          price: 1200,
          category: { id: 'moveis', title: 'Móveis' } as Category,
          image: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=500&q=60'
        },
        {
          id: 4,
          name: 'Mouse Sem Fio Logitech MX Master 3S',
          price: 580,
          category: { id: 'eletronicos', title: 'Eletrônicos' } as Category,
          image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c3f0b?auto=format&fit=crop&w=500&q=60'
        }
      ] as Product[],
      cart: new Cart(),
    }
  },
  methods: {
    addToCart(product: Product) {
      this.cart.addItem(product)
    },
    removeFromCart(productId: string | number) {
      this.cart.removeItem(productId)
    },
    removeUnit(productId: string | number) {
      this.cart.removeUnit(productId)
    },
    clearCart() {
      this.cart.clear()
    },
  },
})
</script>

<template>
  <div class="min-h-screen bg-zinc-50 dark:bg-zinc-950 p-4 md:p-8 font-sans selection:bg-emerald-500 selection:text-white">
    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      <!-- Lista de Produtos -->
      <main class="lg:col-span-2 space-y-6">
        <header class="mb-8">
          <h1 class="text-4xl md:text-5xl font-black text-zinc-900 dark:text-white tracking-tight">
            Tech<span class="text-emerald-500">Store</span>
          </h1>
          <p class="text-zinc-500 dark:text-zinc-400 font-medium text-lg mt-2">
            Os melhores produtos selecionados para o seu setup.
          </p>
        </header>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ProductCard 
            v-for="product in products" 
            :key="product.id"
            :product="product"
            @add-to-cart="addToCart"
          />
        </div>
      </main>

      <!-- Resumo do Carrinho -->
      <aside>
        <CartSummary 
          :cartItems="cart.getItems()"
          :totalItems="cart.getTotalItems()"
          :finalPrice="cart.getFinalPrice()"
          @remove-item="removeFromCart"
          @remove-unit="removeUnit"
          @add-unit="addToCart"
          @clear-cart="clearCart"
        />
      </aside>

    </div>
  </div>
</template>

<style>
body {
  margin: 0;
  overflow-x: hidden;
  background-color: #09090b; /* zinc-950 para fallback */
}
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background-color: #18181b; 
}
::-webkit-scrollbar-thumb {
  background-color: #3f3f46; 
  border-radius: 9999px;
}
::-webkit-scrollbar-thumb:hover {
  background-color: #10b981; 
}
</style>
