<template>
  <div class="services-page">
    <h1>Women's Services</h1>
    <div v-for="(category, catName) in womenServices" :key="catName" class="category">
      <h2>{{ capitalize(catName) }}</h2>
      <div class="services-grid">
        <div v-for="service in category" :key="service.name" class="service-card">
          <h3>{{ service.name }}</h3>
          <p>{{ service.duration }}</p>
          <p class="price">{{ service.price }}</p>
          <router-link :to="{ path: '/booking', query: { service: service.name, category: 'women' } }" class="book-btn">Book Now</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { womenServices } from '../data/services.js';

const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);
</script>

<style scoped>
.services-page {
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1rem;
}
h1 {
  text-align: center;
  color: var(--color-gold);
  margin-bottom: 2rem;
}
.category {
  margin-bottom: 3rem;
}
.category h2 {
  border-left: 5px solid var(--color-gold);
  padding-left: 1rem;
  margin-bottom: 1rem;
}
.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}
.service-card {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: transform 0.2s;
}
.service-card:hover {
  transform: translateY(-4px);
}
.service-card h3 {
  margin-bottom: 0.5rem;
  color: #333;
}
.price {
  font-weight: bold;
  color: var(--color-gold);
  margin: 0.5rem 0;
}
.book-btn {
  display: inline-block;
  background-color: var(--color-gold);
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  text-decoration: none;
  font-size: 0.9rem;
  margin-top: 0.5rem;
}
.book-btn:hover {
  background-color: #a07e1f;
}
</style>
