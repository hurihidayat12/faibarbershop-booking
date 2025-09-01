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

    <!-- Step 6: Konfirmasi Booking (muncul SETELAH sukses simpan) -->
    <div v-else class="max-w-xl mx-auto px-4 py-10 text-center">
      <h2 class="text-3xl font-bold text-green-700 mb-4">
        ✅ Booking Sukses
        <span v-if="bookingId" class="text-gray-500 text-base">#{{ bookingId }}</span>
      </h2>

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

    <!-- Overlay Loading -->
    <div v-if="isSubmitting" class="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div class="bg-white p-6 rounded-xl shadow w-[260px] text-center">
        <div class="animate-spin h-6 w-6 border-2 border-blue-600 border-t-transparent rounded-full mx-auto mb-3"></div>
        <p class="font-medium text-gray-700">Menyimpan booking...</p>
      </div>
    </div>

    <!-- Error (ditampilkan di step form) -->
    <p v-if="submitError && !customerData" class="mt-4 text-red-600 text-sm text-center">❌ {{ submitError }}</p>
  </div>
</template>

<script>
import BranchSelection from '../components/BranchSelection.vue'
import BarberSelection from '../components/BarberSelection.vue'
import ServiceSelection from '../components/ServiceSelection.vue'
import DateTimeSelection from '../components/DateTimeSelection.vue'
import CustomerForm from '../components/CustomerForm.vue'

export default {
  name: 'CustomerFlow',
  components: { BranchSelection, BarberSelection, ServiceSelection, DateTimeSelection, CustomerForm },
  data() {
    return {
      selectedBranch: null,
      selectedBarber: null,
      selectedService: null,
      selectedDateTime: null,
      customerData: null,       // <-- akan di-set HANYA saat sukses simpan

      isSubmitting: false,
      submitError: '',
      bookingId: null
    }
  },
  methods: {
    handleBranchSelect(branch) {
      this.selectedBranch = branch
      this.selectedBarber = null
      this.selectedService = null
      this.selectedDateTime = null
      this.customerData = null
      this.submitError = ''
      this.bookingId = null
    },
    handleBarberSelect(barber) {
      this.selectedBarber = barber
      this.selectedService = null
      this.selectedDateTime = null
      this.customerData = null
      this.submitError = ''
      this.bookingId = null
    },
    handleServiceSelect(service) {
      this.selectedService = service
      this.selectedDateTime = null
      this.customerData = null
      this.submitError = ''
      this.bookingId = null
    },
    handleDateTimeSelect(datetime) {
      this.selectedDateTime = datetime
      this.customerData = null
      this.submitError = ''
      this.bookingId = null
    },

   async handleCustomerSubmit(data) {
  this.submitError = ''
  if (this.isSubmitting) return
  this.isSubmitting = true

  // helper aman (object {name:'..'} atau string)
  const pickName = (v) => (v && typeof v === 'object' ? (v.name || v.label || '') : (v || ''))
  const toYYYYMMDD = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : ''
  const toHHMM = (v) => /^\d{2}:\d{2}$/.test(v) ? v : ''

  const payload = {
    branch:  pickName(this.selectedBranch),
    barber:  pickName(this.selectedBarber),
    service: pickName(this.selectedService),
    date:    toYYYYMMDD(this.selectedDateTime?.date),
    time:    toHHMM(this.selectedDateTime?.time),
    // gunakan nama field standar yang dibaca backend
    name:  (data?.name  || '').trim(),
    phone: (data?.phone || '').trim(),
    email: (data?.email || '').trim(),

    // kirim juga alias customer_* supaya backend yang lama pun tetap lolos
    customer_name:  (data?.name  || '').trim(),
    customer_phone: (data?.phone || '').trim(),
    customer_email: (data?.email || '').trim()
  }

  console.table(payload) // pastikan tidak ada yang kosong/undefined

  // validasi cepat di FE
  const required = ['branch','barber','service','date','time','name','phone']
  const missing  = required.filter(k => !payload[k])
  if (missing.length) {
    this.isSubmitting = false
    this.submitError = `Field wajib: ${missing.join(', ')}`
    return
  }

  try {
    // PAKAI PATH RELATIF → biar lewat proxy ke :5000
    const res = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })

    // baca body error kalau bukan JSON
    const text = await res.text()
    const json = (() => { try { return JSON.parse(text) } catch { return { error: text } } })()

    if (!res.ok) throw new Error(json?.error || `Gagal menyimpan booking (status ${res.status}).`)

    this.customerData = { ...data }
    this.bookingId = json.id || json.booking?.id || json.booking_id || null
  } catch (err) {
    this.submitError = err.message || 'Terjadi kesalahan saat menyimpan booking.'
  } finally {
    this.isSubmitting = false
  }
  },

    resetBooking() {
      this.selectedBranch = null
      this.selectedBarber = null
      this.selectedService = null
      this.selectedDateTime = null
      this.customerData = null
      this.submitError = ''
      this.bookingId = null
      this.isSubmitting = false
    }
  }
}
</script>
