<script setup>
import { ref } from 'vue';
import ProductCartEmit from './ProductCartEmit.vue'
import CartPreview from './CartPreview.vue'
const products = ref([
    { id: 1, name: 'Stylo', price: 100 },
    { id: 2, name: 'Cahier', price: 100 },
    { id: 3, name: 'Gomme', price: 10 },
    { id: 4, name: 'Crayon', price: 120 },
]);

const cart = ref([]);

function onAddToCart(prod){
    cart.value.push(prod);
}
</script>

<template>
    <h2>16. Components Even</h2>
    <p>Les <code>props</code> permettent de declencher un evenement a partir du composant fils</p>
    <div class="layout">
        <div class="col">
            <ProductCartEmit
                v-for="p in products" 
                :key="p.id"
                :product="p"
                @aly="onAddToCart"
                />
        </div>

        <CartPreview :items="cart"/>

    </div>
</template>

<style scoped>
    .layout{
        display: grid;
        grid-template-columns: 2fr 1fr;
        gap: 12px;
        margin-top: 12px;
        align-items: start;
    }

    .col{
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    @media (max-width: 900px){
        .layout{
            grid-template-columns: 1fr;
        }
    }
</style>