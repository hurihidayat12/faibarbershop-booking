<template>
  <div class="max-w-3xl mx-auto px-4 py-8">
    <h2 class="text-3xl font-bold mb-6 text-center text-gray-800">Pilih Cabang</h2>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <div
        v-for="branch in branches"
        :key="branch.id"
        @click="$emit('next', branch)"
        class="bg-white p-6 rounded-xl shadow-md cursor-pointer hover:ring-2 ring-blue-500 transition">
        <h3 class="text-xl font-semibold text-center">{{ branch.name }}</h3>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      branches: [
        { id: 1, name: 'Cabang Selatpanjang' },
        { id: 2, name: 'Cabang Pekanbaru'}
      ]
    }
  }
}
</script>
