<template>
    <div class="card">
        <header class="header">
            <slot name="header" />
        </header>

        <div class="body">
            <slot />
        </div>

        <footer class="actions">
            <slot name="actions" />
        </footer>
    </div>
</template>
<style scopted>
    .card{
        border: 1px solid #eee;
        border-radius: 12px;
        overflow: hidden;
        background: #fff;
        color: #333;
    }
    .header{
        padding: 12px 14px;
        border-bottom: 1px solid #666;
        font-weight: 700;
    }
    .body{
        padding: 14px;
    }
    .actions{
        padding: 12px 14px;
        border-top: 1px solid #666;
        display: flex;
        gap: 10x;
        justify-content: flex-end;
    }
</style>