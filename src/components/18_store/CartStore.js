import { computed, reactive } from "vue";

export const CART_KEY = Symbol('CART');

export function createCartStore(){
    const state = reactive({
        items: [], // { id, name, price, qty }
    });

    function add(prod){
        const found = state.items.find(i => i.id === prod.id);
        if(found){
            found.qty += 1;
        }else{
            state.items.push({...prod,qty:1})
        }
    }
    function remove(id){
        state.items = state.items.filter(i => i.id !== id);
    }
    const total = computed(() => 
        state.items.reduce((sum,i) => sum + i.qty* i.price,0))

    return {state, add, remove, total }
}