<template>
  <div class="max-w-xl mx-auto px-4 py-10">
    <h2 class="text-3xl font-bold text-center text-gray-800 mb-6">Isi Data Customer</h2>

    <form @submit.prevent="submitForm" class="space-y-6">
      <div>
        <label class="block mb-2 text-sm font-medium text-gray-700">Nama</label>
        <input
          type="text"
          v-model="form.name"
          required
          class="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
        />
      </div>

      <div>
        <label class="block mb-2 text-sm font-medium text-gray-700">No HP</label>
        <input
          type="tel"
          v-model="form.phone"
          required
          pattern="^[0-9]{9,15}$"
          placeholder="08xxxxxxxxxx"
          class="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
        />
      </div>

      <div>
        <label class="block mb-2 text-sm font-medium text-gray-700">Email</label>
        <input
          type="email"
          v-model="form.email"
          required
          class="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
        />
      </div>

      <button
        type="submit"
        class="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
      >
        Lanjut ke Konfirmasi Booking
      </button>
    </form>
  </div>
</template>

<script>
export default {
  emits: ['next'],
  data() {
    return {
      form: {
        name: '',
        phone: '',
        email: ''
      }
    }
  },
  methods: {
    submitForm() {
      this.$emit('next', this.form)
    }
  }
}
</script>
