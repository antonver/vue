<script setup lang="ts">
import { useServiceStore } from '../stores/services';
import { storeToRefs } from 'pinia';
import ServiceCard from '../components/ServiceCard.vue';

const store = useServiceStore();
const { services, totalLength, healthyServiceCount } = storeToRefs(store);
</script>

<template>
    <h1>Number of all services: {{ totalLength }}. Number of all healthy services: {{ healthyServiceCount }}</h1>
  <div>
    <h2>Release Portal</h2>
    <ul style="padding: 0;">
      <ServiceCard 
        v-for="service in services" 
        :key="service.id" 
        :service="service" 
      />
    </ul>
  </div>
</template>
