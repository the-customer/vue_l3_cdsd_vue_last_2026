<script setup>
import BaseCard from './BaseCard.vue';


</script>
<template>
    <h2>17 - Slots</h2>
    <p>Composant generique et on injecte du contenu depuis le parant</p>
    <div class="grid">
        <BaseCard>
            <template #header>Produit</template>
            <p>
                <strong>Stylo</strong> - 500 FCFA
            </p>
            <p style="color: #666;">Composant de presentaton reutilisable.</p>
            <template #actions>
                <button class="btn">Details</button>
                <button class="btn">Ajouter</button>
            </template>
        </BaseCard>

        <BaseCard>
            <template #header>Client</template>
            <p>
                <strong>Aly Tall</strong> - 500 FCFA
            </p>
            <p style="color: #666;">Exemple d'utilisateur.</p>
            <template #actions>
                <button class="btn">Modifier</button>
            </template>
        </BaseCard>
    </div>
    

    
</template>

<style scoped>
    .grid{
        display: grid;
        grid-template-columns: repeat(2,minmax(0,1fr));
        gap: 12px;
        margin-top: 12px;
    }
    .btn{
        padding: 8px 10px;
        border: 1px solid #ddd;
        border-radius: 10px;
        background: whilte;
        cursor: pointer;
    }
</style>