<template>
  <div class="lang-switcher">
    <button @click="setLang('en')" :class="{ active: store.currentLang === 'en' }">EN</button>
    <button @click="setLang('ur')" :class="{ active: store.currentLang === 'ur' }">اردو</button>
  </div>
</template>

<script setup>
import { useLanguageStore } from '../store/languageStore';
const store = useLanguageStore();
const setLang = (lang) => store.setLang(lang);
</script>

<style scoped>
.lang-switcher button {
  background: none;
  border: 1px solid var(--color-gold);
  margin: 0 4px;
  padding: 4px 8px;
  cursor: pointer;
  border-radius: 4px;
}
.lang-switcher button.active {
  background: var(--color-gold);
  color: white;
}
</style>
