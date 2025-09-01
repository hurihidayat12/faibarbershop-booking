<template>
  <div class="max-w-6xl mx-auto px-4 py-8">
    <h2 class="text-3xl font-bold mb-6 text-center text-gray-800">Pilih Barberman - {{ branch.name }}</h2>
    <div class="grid grid-cols-2 md:grid-cols-3 gap-6">
      <div
        v-for="barber in barbers"
        :key="barber.id"
        @click="$emit('next', barber)"
        class="bg-white rounded-2xl shadow-md hover:shadow-xl cursor-pointer overflow-hidden transition transform hover:-translate-y-1"
      >
        <img :src="barber.photo" alt="foto" class="w-full h-48 object-cover" />
        <div class="p-4 text-center">
          <h3 class="text-xl font-semibold">{{ barber.name }}</h3>
          <p class="text-sm text-green-600 mt-1">{{ barber.status }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: ['branch'],
  data() {
    return {
      barbers: Array.from({ length: 6 }, (_, i) => ({
        id: i + 1,
        name: `Barber ${i + 1}`,
        status: 'Available',
        photo: `https://source.unsplash.com/300x200/?barber,face,${i + 1}`
      }))
    }
  }
}
</script>
