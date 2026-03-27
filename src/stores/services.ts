import { computed, ref } from "vue";
import { defineStore } from "pinia";

export enum Status {
  Healthy = "Healthy",
  Degraded = "Degraded",
  Deploying = "Deploying",
}

export interface Service {
  id: number;
  name: string;
  version: string;
  status: Status;
}

export const useServiceStore = defineStore("service", () => {
  const services = ref<Service[]>([
    { id: 1, name: 'Computation station', version: 'v1', status: Status.Healthy },
    { id: 2, name: 'Testing server', version: 'v2', status: Status.Degraded },
    { id: 44, name: 'Hardcore binaries storage', version: 'version 500', status: Status.Healthy },
  ]);

  const totalLength = computed(()=>(
    services.value.length
  ))

  const healthyServiceCount = computed(()=>(
    services.value.filter((t)=>t.status === Status.Healthy).length
  )
  )
  function deployService(id: number) {
    const service = services.value.find(s => s.id === id);
    if (service) {
      service.status = Status.Deploying;
      setTimeout(() => {
        service.status = Status.Healthy;
      }, 2000);
    }
  }

  return { services, deployService, totalLength, healthyServiceCount };
});
