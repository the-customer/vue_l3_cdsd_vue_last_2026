<script setup>
import { inject } from 'vue';
import { CART_KEY } from './CartStore';


    const cart = inject(CART_KEY);
    if(!cart) throw new Error("Cart store not provided");

    const products = [
        { id: 1, name: 'Stylo', price: 100 },
        { id: 2, name: 'Cahier', price: 500 },
        { id: 3, name: 'Gomme', price: 50 },
    ];

</script>
<template>
    <div class="col">
        <h3>Liste des produits</h3>
        <div class="list">
            <button
                v-for="product in products"
                :key="product.id"
                class="item"
                @click="cart.add(product)"
                >
                {{ product.name }} - {{ product.price }} FCFA
            </button>
        </div>
    </div>
</template>
<style scoped>
    .list {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }
    .item {
        padding: 10px;
        background-color: #f0f0f0;
        border: none;
        cursor: pointer;
    }
    .col {
        padding: 20px;
        border: 1px solid #ccc;
    }
    button{
        color: #333;
    }
</style>