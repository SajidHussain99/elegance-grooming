<template>
  <div class="contact-page">
    <h1>Contact Us</h1>
    <div class="contact-grid">
      <div class="contact-form">
        <h2>Send a Message</h2>
        <form @submit.prevent="submitForm">
          <input type="text" v-model="form.name" placeholder="Your Name" required />
          <input type="email" v-model="form.email" placeholder="Your Email" required />
          <input type="tel" v-model="form.phone" placeholder="Phone Number" />
          <textarea v-model="form.message" placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>
        <p v-if="submitted" class="success">Message sent! We'll get back to you soon.</p>
      </div>
      <div class="contact-info">
        <h2>Get in Touch</h2>
        <p><strong>📍 Address:</strong> DHA Phase 5, Lahore, Pakistan</p>
        <p><strong>📞 Phone:</strong> <a href="tel:+923001234567">+92 300 1234567</a></p>
        <p><strong>📧 Email:</strong> <a href="mailto:info@eleganceandgrooming.com">info@eleganceandgrooming.com</a></p>
        <p><strong>💬 WhatsApp:</strong> <a href="https://wa.me/923001234567" target="_blank">Click to chat</a></p>
        <div class="social">
          <a href="#" target="_blank">📷 Instagram</a>
          <a href="#" target="_blank">📘 Facebook</a>
          <a href="#" target="_blank">🎵 TikTok</a>
        </div>
      </div>
    </div>
    <!-- Floating WhatsApp button -->
    <a href="https://wa.me/923001234567" class="whatsapp-float" target="_blank">
      💬
    </a>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const form = ref({ name: '', email: '', phone: '', message: '' });
const submitted = ref(false);

const submitForm = () => {
  // Save to localStorage for demo
  const messages = JSON.parse(localStorage.getItem('contact_messages') || '[]');
  messages.push({ ...form.value, date: new Date().toISOString() });
  localStorage.setItem('contact_messages', JSON.stringify(messages));
  submitted.value = true;
  form.value = { name: '', email: '', phone: '', message: '' };
  setTimeout(() => (submitted.value = false), 3000);
};
</script>

<style scoped>
.contact-page {
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1rem;
}
h1 {
  text-align: center;
  color: var(--color-gold);
  margin-bottom: 2rem;
}
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}
.contact-form form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
input, textarea {
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-family: inherit;
}
button {
  background: var(--color-gold);
  color: white;
  border: none;
  padding: 12px;
  border-radius: 30px;
  cursor: pointer;
  font-weight: bold;
}
.success {
  color: green;
  margin-top: 1rem;
}
.contact-info p {
  margin: 1rem 0;
}
.social a {
  display: inline-block;
  margin-right: 1rem;
  color: var(--color-gold);
  text-decoration: none;
}
.whatsapp-float {
  position: fixed;
  bottom: 20px;
  right: 20px;
  background-color: #25D366;
  color: white;
  border-radius: 50%;
  width: 60px;
  height: 60px;
  text-align: center;
  line-height: 60px;
  font-size: 30px;
  text-decoration: none;
  box-shadow: 2px 2px 6px rgba(0,0,0,0.3);
  z-index: 100;
}
@media (max-width: 768px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }
}
</style>
