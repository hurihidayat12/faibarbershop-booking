<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Admin Dashboard</h1>

    <!-- Filter -->
    <div class="flex gap-3 mb-4">
      <input v-model="q.date" type="date" />
      <select v-model="q.barber">
        <option value="">Semua Barber</option>
        <option v-for="b in barberOptions" :key="b" :value="b">{{ b }}</option>
      </select>
      <button @click="fetchBookings">Refresh</button>
      <button @click="resetFilter">Reset</button>
    </div>

    <!-- Tabel -->
    <BookingTable
      :bookings="bookings"
      @update-status="updateStatus"
      @delete="deleteBooking"
    />
  </div>
</template>

<script>
import BookingTable from '../components/BookingTable.vue'

export default {
  name: 'AdminDashboardPage',
  components: { BookingTable },
  data() {
    return {
      bookings: [],
      q: { date: '', barber: '' },
      barberOptions: ['Barber 1', 'Barber 2', 'Barber 3'],
      loading: false,
    }
  },
  methods: {
    async fetchBookings() {
      this.loading = true
      const params = new URLSearchParams()
      if (this.q.date) params.append('date', this.q.date)
      if (this.q.barber) params.append('barber', this.q.barber)

      const res = await fetch(`/api/admin/bookings?${params.toString()}`)
      this.bookings = await res.json()
      this.loading = false
    },
    resetFilter() {
      this.q = { date: '', barber: '' }
      this.fetchBookings()
    },
    async updateStatus(id, status) {
      await fetch(`/api/admin/bookings/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      this.fetchBookings()
    },
    async deleteBooking(id) {
      if (!confirm('Hapus booking ini?')) return
      await fetch(`/api/admin/bookings/${id}`, { method: 'DELETE' })
      this.fetchBookings()
    },
  },
  mounted() {
    this.fetchBookings()
  },
}
</script>
