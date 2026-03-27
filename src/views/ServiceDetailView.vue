<script setup lang="ts">
import { useServiceStore } from '@/stores/services';
import { storeToRefs } from 'pinia';
import { computed } from 'vue';
import  { useRoute } from 'vue-router';


const route = useRoute();
const serviceStore = useServiceStore();
const {services} = storeToRefs(serviceStore);

const service = computed(()=>(services.value.filter((s)=> s.id === Number(route.params.id))[0]))


</script>

<template>


<h1>Service detail page</h1>
<router-link to="/">Home</router-link>
<p>{{ service?.name }}</p>
<p>{{ service?.version }}</p>
<p>{{ service?.status }}</p>
</template>