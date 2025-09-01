<template>
  <div class="min-h-screen bg-gray-50 px-4 py-6">
    <!-- Step 1: Pilih Cabang -->
    <BranchSelection
      v-if="!selectedBranch"
      @next="handleBranchSelect"
    />

    <!-- Step 2: Pilih Barberman -->
    <BarberSelection
      v-else-if="selectedBranch && !selectedBarber"
      :branch="selectedBranch"
      @next="handleBarberSelect"
    />

    <!-- Step 3: Pilih Layanan -->
    <ServiceSelection
      v-else-if="selectedBarber && !selectedService"
      :barber="selectedBarber"
      @next="handleServiceSelect"
    />

    <!-- Step 4: Pilih Tanggal & Jam -->
    <DateTimeSelection
      v-else-if="selectedService && !selectedDateTime"
      @next="handleDateTimeSelect"
    />

    <!-- Step 5: Isi Data Customer -->
    <CustomerForm
      v-else-if="selectedDateTime && !customerData"
      @next="handleCustomerSubmit"
    />

    <!-- Step 6: Konfirmasi Booking -->
    <div v-else class="max-w-xl mx-auto px-4 py-10 text-center">
      <h2 class="text-3xl font-bold text-green-700 mb-4">✅ Booking Sukses</h2>

      <div class="bg-white p-6 rounded-xl shadow text-left space-y-2 text-gray-800">
        <p><strong>Cabang:</strong> {{ selectedBranch.name }}</p>
        <p><strong>Barberman:</strong> {{ selectedBarber.name }}</p>
        <p><strong>Layanan:</strong> {{ selectedService.name }}</p>
        <p><strong>Jadwal:</strong> {{ selectedDateTime.date }} jam {{ selectedDateTime.time }}</p>
        <p><strong>Nama:</strong> {{ customerData.name }}</p>
        <p><strong>No HP:</strong> {{ customerData.phone }}</p>
        <p><strong>Email:</strong> {{ customerData.email }}</p>
      </div>

      <div class="mt-6">
        <button
          class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          @click="resetBooking"
        >
          Buat Booking Baru
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import BranchSelection from '../components/BranchSelection.vue'
import BarberSelection from '../components/BarberSelection.vue'
import ServiceSelection from '../components/ServiceSelection.vue'
import DateTimeSelection from '../components/DateTimeSelection.vue'
import CustomerForm from '../components/CustomerForm.vue'

export default {
  components: {
    BranchSelection,
    BarberSelection,
    ServiceSelection,
    DateTimeSelection,
    CustomerForm
  },
  data() {
    return {
      selectedBranch: null,
      selectedBarber: null,
      selectedService: null,
      selectedDateTime: null,
      customerData: null
    }
  },
  methods: {
    handleBranchSelect(branch) {
      this.selectedBranch = branch
      this.selectedBarber = null
      this.selectedService = null
      this.selectedDateTime = null
      this.customerData = null
    },
    handleBarberSelect(barber) {
      this.selectedBarber = barber
      this.selectedService = null
      this.selectedDateTime = null
      this.customerData = null
    },
    handleServiceSelect(service) {
      this.selectedService = service
      this.selectedDateTime = null
      this.customerData = null
    },
    handleDateTimeSelect(datetime) {
      this.selectedDateTime = datetime
      this.customerData = null
    },
    async handleCustomerSubmit(data) {
      this.customerData = data

      // Kirim ke backend Express + MySQL
      try {
        const response = await fetch('http://localhost:8080/api/bookings', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            branch: this.selectedBranch.name,
            barber: this.selectedBarber.name,
            service: this.selectedService.name,
            date: this.selectedDateTime.date,
            time: this.selectedDateTime.time,
            customer_name: data.name,
            customer_phone: data.phone,
            customer_email: data.email
          })
        })

        if (!response.ok) {
          throw new Error('Gagal menyimpan booking.')
        }

        const result = await response.json()
        console.log('Booking success:', result)

      } catch (error) {
        alert('Terjadi kesalahan saat menyimpan booking: ' + error.message)
        // Reset hanya data customer agar bisa coba ulang
        this.customerData = null
      }
    },
    resetBooking() {
      this.selectedBranch = null
      this.selectedBarber = null
      this.selectedService = null
      this.selectedDateTime = null
      this.customerData = null
    }
  }
}
</script>
