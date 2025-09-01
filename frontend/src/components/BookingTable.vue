<template>
  <div class="overflow-x-auto">
    <table class="min-w-full border">
      <thead>
        <tr>
          <th class="border px-2 py-1">Nama</th>
          <th class="border px-2 py-1">Phone</th>
          <th class="border px-2 py-1">Barber</th>
          <th class="border px-2 py-1">Layanan</th>
          <th class="border px-2 py-1">Tanggal</th>
          <th class="border px-2 py-1">Jam</th>
          <th class="border px-2 py-1">Status</th>
          <th class="border px-2 py-1">Aksi</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="b in bookings" :key="b.id">
          <td class="border px-2 py-1">{{ b.name }}</td>
          <td class="border px-2 py-1">{{ b.phone }}</td>
          <td class="border px-2 py-1">{{ b.barber }}</td>
          <td class="border px-2 py-1">{{ b.service }}</td>
          <td class="border px-2 py-1">{{ b.date }}</td>
          <td class="border px-2 py-1">{{ b.time }}</td>
          <td class="border px-2 py-1">
            <select :value="b.status" @change="$emit('update-status', b.id, $event.target.value)">
              <option value="baru">baru</option>
              <option value="dikonfirmasi">dikonfirmasi</option>
              <option value="selesai">selesai</option>
              <option value="batal">batal</option>
            </select>
          </td>
          <td class="border px-2 py-1">
            <button @click="$emit('delete', b.id)">🗑 Hapus</button>
          </td>
        </tr>
        <tr v-if="!bookings?.length">
          <td colspan="8" class="text-center py-3">Belum ada data</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: 'BookingTable',
  props: { bookings: { type: Array, default: () => [] } },
}
</script>
