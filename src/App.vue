<script setup lang="ts">
import { useServiceStore } from './stores/services';
import { storeToRefs } from 'pinia';
import ServiceCard from './components/ServiceCard.vue';

</script>

<template>
<header style="padding: 20px; background-color: aquamarine; ">
  Alteia Release portal
</header>
<main style="padding: 20px">
  <router-view></router-view>
</main>
</template>