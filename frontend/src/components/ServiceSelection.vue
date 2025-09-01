<template>
  <div class="max-w-2xl mx-auto px-4 py-8">
    <h2 class="text-3xl font-bold mb-6 text-center text-gray-800">Pilih Layanan</h2>
    <ul class="space-y-4">
      <li
        v-for="service in services"
        :key="service.id"
        @click="$emit('next', service)"
        class="bg-white p-5 rounded-xl shadow-md cursor-pointer hover:ring-2 ring-blue-400 transition"
      >
        <div class="flex justify-between items-center">
          <span class="text-xl font-medium text-gray-800">{{ service.name }}</span>
          <span class="text-sm text-gray-500">Rp{{ service.price.toLocaleString() }} · {{ service.duration }} menit</span>
        </div>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  props: ['barber'],
  data() {
    return {
      services: [
        { id: 1, name: 'Haircut', price: 50000, duration: 30 },
        { id: 2, name: 'Shave', price: 25000, duration: 15 },
        { id: 3, name: 'Haircut + Shave', price: 70000, duration: 45 },
        { id: 4, name: 'Hair Spa', price: 60000, duration: 35 }
      ]
    }
  }
}
</script>
