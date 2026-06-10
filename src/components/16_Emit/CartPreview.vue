<script setup>
    const props = defineProps({
        items: {
            type: Array,
            required: true,
        }
    });
</script>
<template>
    <aside class="box">
        <h3>Mon Panier ({{ items.length }})</h3>
        <p v-if="items.length === 0" class="empty">Panier Vide.</p>
        <ul v-else class="list">
            <li v-for="(i,idx) in items" :key="idx">
                {{ i.name }} - {{ i.price.toLocaleString() }} FCFA
            </li>
        </ul>
    </aside>
</template>
<style scoped>
.box{
    padding: 14px;
    border: 1px solid #eee;
    border-radius: 12px;
    background: #fafafa;
    color: #333;
}
.empty{
    color: #666;
}
.list{
    margin: 10px 0 0; padding-left: 18px;
}
</style>