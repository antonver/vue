<script setup lang="ts">
import { useServiceStore, type Service } from "../stores/services"

// Принимаем целый объект service
defineProps<{
  service: Service
}>();

const store = useServiceStore();
</script>

<template>
  <li style="border: 1px solid #ccc; padding: 10px; margin-bottom: 10px; list-style: none;">
    <p><strong>Name:</strong> {{ service.name }}</p>
    <p><strong>Status:</strong> {{ service.status }}</p>
    <p><strong>Version:</strong> {{ service.version }}</p>
    <button 
      @click="store.deployService(service.id)" 
      :disabled="service.status === 'Deploying'"
    >
      {{ service.status === 'Deploying' ? 'Deploying...' : 'Deploy' }}
    </button>
        <router-link :to="`/services/${service.id}`">
            details
        </router-link>

  </li>
</template>
