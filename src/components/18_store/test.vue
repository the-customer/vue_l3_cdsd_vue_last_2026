<script setup>
import { provide } from 'vue';
import CartPanelInject from './CartPanelInject.vue';
import { CART_KEY, createCartStore } from './CartStore.js';
import ProductListInject from './ProductListInject.vue';

const cartStore = createCartStore();
provide(CART_KEY,cartStore)
</script>
<template>
    <section>
        <h2>18 - Store : Provide & Inject</h2>
        <p>
            Le parent <strong>provide</strong> un store, les enfants <strong>inject</strong> et l'utilise sans passer par des PROPS
        </p>

        <div class="layout">
            <ProductListInject/>
            <CartPanelInject/>
        </div>
    </section>
</template>
<style scoped>
    .layout {
        display: grid;
        grid-template-columns: 2fr 1fr;
        gap: 20px;
    }
</style>