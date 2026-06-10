<script setup>
    const props = defineProps({
        product: { type: Object, required: true },
    });

    const emit = defineEmits(["add-to-cart","aly"])

    function add(){
        emit("aly",props.product)
    }
</script>


<template>
    <article class="card">
        <div>
            <h3 class="name">{{ product.name }}</h3>
            <p class="price">{{ product.price.toLocaleString() }} FCFA</p>
        </div>

        <button @click="add" class="btn">Ajouter</button>
    </article>
</template>

<style scoped>
    .card { padding: 14px; border: 1px solid #eee; border-radius: 12px; display: flex; justify-content: space-between; gap: 12px; align-items: center;}
    .name{
        margin: 0;
        font-size: 16px; 
    }
    .price{
        margin: 6px 0 0; font-weight: 700;
    }
    .btn{
        padding: 8px 10px; border: 1px solid #ddd; border-radius: 10px;
        cursor: pointer;
    }
</style>