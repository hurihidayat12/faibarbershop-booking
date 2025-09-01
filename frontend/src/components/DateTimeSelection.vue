<template>
  <div class="max-w-4xl mx-auto px-4 py-10">
    <h2 class="text-3xl font-bold text-center text-gray-800 mb-6">Pilih Tanggal & Jam</h2>

    <!-- Pilih Tanggal -->
    <div class="mb-8">
      <label for="tanggal" class="block mb-2 text-lg font-medium text-gray-700">Tanggal</label>
      <input
        type="date"
        id="tanggal"
        v-model="selectedDate"
        :min="today"
        class="w-full p-4 border border-gray-300 rounded-lg shadow-sm focus:ring focus:ring-blue-200"
      />
    </div>

    <!-- Pilih Jam -->
    <div v-if="selectedDate">
      <h3 class="text-xl font-semibold mb-4 text-gray-700">Pilih Jam:</h3>
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        <div
          v-for="slot in timeSlots"
          :key="slot.time"
          @click="selectTime(slot)"
          :class="[
            'rounded-xl p-4 text-center shadow cursor-pointer transition-all',
            slot.status === 'Available'
              ? 'bg-green-100 hover:bg-green-200 text-green-800'
              : slot.status === 'Full Book'
              ? 'bg-red-100 text-red-600 cursor-not-allowed'
              : 'bg-gray-200 text-gray-500 cursor-not-allowed',
            selectedTime === slot.time && slot.status === 'Available' ? 'ring-2 ring-blue-400' : ''
          ]"
        >
          <div class="text-lg font-medium">{{ slot.time }}</div>
          <div class="text-sm">{{ slot.status }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  emits: ['next'],
  data() {
    return {
      selectedDate: '',
      selectedTime: '',
      timeSlots: []
    }
  },
  computed: {
    today() {
      const date = new Date()
      return date.toISOString().split('T')[0]
    }
  },
  watch: {
    selectedDate(val) {
      if (val) {
        this.generateTimeSlots(val)
      }
    }
  },
  methods: {
    generateTimeSlots(date) {
      const times = [
        '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'
      ]
      this.timeSlots = times.map((time, index) => ({
        time,
        status:
          date.endsWith('5') ? 'Libur' :
          index % 3 === 0 ? 'Full Book' :
          'Available'
      }))
    },
    selectTime(slot) {
      if (slot.status !== 'Available') return
      this.selectedTime = slot.time
      this.$emit('next', {
        date: this.selectedDate,
        time: this.selectedTime
      })
    }
  }
}
</script>
