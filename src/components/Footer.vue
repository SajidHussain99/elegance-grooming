<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="footer-section">
        <h3>Elegance & Grooming</h3>
        <p>Premium unisex salon in Pakistan</p>
      </div>
      <div class="footer-section">
        <h4>Quick Links</h4>
        <router-link to="/">Home</router-link>
        <router-link to="/men-services">Men Services</router-link>
        <router-link to="/women-services">Women Services</router-link>
        <router-link to="/gallery">Gallery</router-link>
        <router-link to="/booking">Booking</router-link>
        <router-link to="/about">About</router-link>
        <router-link to="/contact">Contact</router-link>
        <router-link to="/social">Social Hub</router-link>
        <router-link to="/admin">Admin</router-link>
      </div>
      <div class="footer-section">
        <h4>Follow Us</h4>
        <a href="https://www.instagram.com/elegancegrooming" target="_blank">📷 Instagram</a>
        <a href="https://www.facebook.com/elegancegrooming" target="_blank">📘 Facebook</a>
        <a href="https://www.tiktok.com/@elegancegrooming" target="_blank">🎵 TikTok</a>
        <a href="https://wa.me/923001234567" target="_blank">💬 WhatsApp</a>
      </div>
      <div class="footer-section">
        <h4>Newsletter</h4>
        <input type="email" placeholder="Your email" v-model="email" @keyup.enter="subscribe" />
        <button @click="subscribe">Subscribe</button>
      </div>
    </div>
    <div class="footer-bottom">
      &copy; 2026 Elegance & Grooming. All rights reserved.
    </div>
  </footer>
</template>

<script setup>
import { ref } from 'vue';
const email = ref('');
const subscribe = () => {
  if (email.value) {
    alert(`Subscribed with ${email.value}`);
    email.value = '';
  }
};
</script>

<style scoped>
.footer {
  background-color: var(--color-dark);
  color: var(--color-white);
  padding: 2rem 1rem 1rem;
  margin-top: 3rem;
}
.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}
.footer-section h3, .footer-section h4 {
  color: var(--color-primary);
  margin-bottom: 1rem;
}
.footer-section a {
  display: block;
  color: var(--color-white);
  text-decoration: none;
  margin: 0.5rem 0;
  transition: color 0.3s ease;
}
.footer-section a:hover {
  color: var(--color-primary);
}
.footer-section input {
  padding: 0.5rem;
  border: none;
  border-radius: 4px;
  width: 100%;
  margin-bottom: 0.5rem;
}
.footer-section button {
  background-color: var(--color-primary);
  color: var(--color-dark);
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
}
.footer-bottom {
  text-align: center;
  padding-top: 1rem;
  border-top: 1px solid var(--color-tertiary);
}
</style>
