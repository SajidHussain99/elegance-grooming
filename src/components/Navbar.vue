<template>
  <nav class="navbar">
    <div class="logo">Elegance & Grooming</div>
    <div class="nav-controls">
      <ThemeSwitcher />
      <LangSwitcher />
      <button @click="toggleMenu" class="hamburger-menu">☰</button>
    </div>
    <ul :class="{ 'active': menuActive }" class="menu">
      <li><router-link to="/">Home</router-link></li>
      <li><router-link to="/men-services">Men Services</router-link></li>
      <li><router-link to="/women-services">Women Services</router-link></li>
      <li><router-link to="/gallery">Gallery</router-link></li>
      <li><router-link to="/booking">Booking</router-link></li>
      <li><router-link to="/about">About</router-link></li>
      <li><router-link to="/contact">Contact</router-link></li>
      <li><router-link to="/social">Social Hub</router-link></li>
    </ul>
  </nav>
</template>

<script setup>
import { ref } from 'vue';
import ThemeSwitcher from './ThemeSwitcher.vue';
import LangSwitcher from './LangSwitcher.vue';

const menuActive = ref(false);
const toggleMenu = () => {
  menuActive.value = !menuActive.value;
};
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: var(--color-dark);
  flex-wrap: wrap;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}
.logo {
  font-size: 1.5rem;
  font-weight: bold;
  color: var(--color-primary);
}
.nav-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}
.hamburger-menu {
  display: none;
  background: none;
  border: none;
  color: var(--color-primary);
  font-size: 24px;
  cursor: pointer;
}
.menu {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  width: 100%;
  justify-content: center;
  margin-top: 0.5rem;
}
.menu li {
  margin-left: 1.5rem;
}
.menu li a {
  color: var(--color-white);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
}
.menu li a:hover {
  color: var(--color-primary);
}
@media (max-width: 768px) {
  .navbar {
    padding: 1rem;
  }
  .nav-controls {
    order: 1;
  }
  .hamburger-menu {
    display: block;
  }
  .menu {
    flex-direction: column;
    align-items: center;
    height: 0;
    overflow: hidden;
    transition: height 0.3s ease-out;
    margin-top: 0;
  }
  .menu.active {
    height: auto;
    padding: 1rem 0;
  }
  .menu li {
    margin: 0.5rem 0;
  }
}
</style>
