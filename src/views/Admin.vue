<template>
  <div class="admin-page">
    <h1>Admin Dashboard</h1>
    <div v-if="bookings.length === 0">No bookings yet.</div>
    <table v-else>
      <thead>
        <tr><th>ID</th><th>Customer</th><th>Phone</th><th>Service</th><th>Date</th><th>Time</th><th>Status</th><th>Action</th></tr>
      </thead>
      <tbody>
        <tr v-for="booking in bookings" :key="booking.id">
          <td>{{ booking.id }}</td>
          <td>{{ booking.customer.name }}</td>
          <td>{{ booking.customer.phone }}</td>
          <td>{{ booking.service?.name }}</td>
          <td>{{ booking.date }}</td>
          <td>{{ booking.timeSlot }}</td>
          <td>
            <select v-model="booking.status" @change="updateStatus(booking.id, booking.status)">
              <option>pending</option>
              <option>confirmed</option>
              <option>completed</option>
              <option>cancelled</option>
            </select>
          </td>
          <td><button @click="deleteBooking(booking.id)">Delete</button></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const bookings = ref([]);

const loadBookings = () => {
  const stored = localStorage.getItem('salon_bookings');
  if (stored) {
    bookings.value = JSON.parse(stored).map(b => ({ ...b, status: b.status || 'pending' }));
  }
};

const updateStatus = (id, newStatus) => {
  const index = bookings.value.findIndex(b => b.id === id);
  if (index !== -1) {
    bookings.value[index].status = newStatus;
    localStorage.setItem('salon_bookings', JSON.stringify(bookings.value));
  }
};

const deleteBooking = (id) => {
  bookings.value = bookings.value.filter(b => b.id !== id);
  localStorage.setItem('salon_bookings', JSON.stringify(bookings.value));
};

onMounted(loadBookings);
</script>

<style scoped>
.admin-page {
  max-width: 1200px;
  margin: 2rem auto;
  padding: 1rem;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  border: 1px solid #ddd;
  padding: 8px;
  text-align: left;
}
th {
  background: var(--color-gold);
  color: white;
}
select, button {
  padding: 4px 8px;
}
</style>
