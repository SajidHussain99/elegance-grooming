<template>
  <div id="app">
    <Navbar />
    <router-view />
    <Footer />
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue';
import Footer from './components/Footer.vue';
import { useBookingStore } from './store/bookingStore';
const store = useBookingStore();
console.log('Booking store:', store);
</script>

<style scoped>
#app {
  text-align: center;
}
</style>
