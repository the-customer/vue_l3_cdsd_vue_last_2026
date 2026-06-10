<script setup>
import { inject } from 'vue';
import { CART_KEY } from './CartStore';


    const cart = inject(CART_KEY);
    if(!cart) throw new Error("Cart store not provided");
</script>

<template>
    <div class="col">
        <h3>Panier</h3>
        <p v-if="cart.state.items.lenght === 0">Votre panier est vide.</p>
        <ul class="list">
            <li v-for="i in cart.state.items" :key="i.id">
                <div>
                    <strong>{{ i.name }}</strong>
                    <span class="muted">x {{ i.qty }}</span>
                </div>
                <div class="right">
                    {{ (i.price * i.qty).toLocaleString() }} FCFA
                </div>
                <button class="remove" @click="cart.remove(i.id)">X</button>
            </li>
        </ul>
        <div class="total">
            <span>Total</span>
            <strong>{{ cart.total }} FCFA</strong>
        </div>
    </div>
</template>
<style scoped>
    .list {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }
    .col {
        padding: 20px;
        border: 1px solid #ccc;
    }
    .muted {
        color: #888;
        font-size: 0.9em;
    }
    .right {
        margin-left: auto;
    }
    .total {
        display: flex;
        justify-content: space-between;
        margin-top: 20px;
        font-size: 1.2em;
    }
    .remove {
        background-color: transparent;
        border: none;
        color: red;
        cursor: pointer;
    }
</style>