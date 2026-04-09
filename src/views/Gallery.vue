<template>
  <div class="gallery-page">
    <h1>Our Gallery</h1>
    <div class="filter-tabs">
      <button v-for="tab in tabs" :key="tab" @click="activeTab = tab" :class="{ active: activeTab === tab }">
        {{ tab }}
      </button>
    </div>
    <div class="gallery-grid">
      <div v-for="(img, idx) in filteredImages" :key="idx" class="gallery-item" @click="openLightbox(idx)">
        <img :src="img.src" :alt="img.alt" loading="lazy" />
        <div class="overlay">{{ img.category }}</div>
      </div>
    </div>

    <!-- Lightbox Modal -->
    <div v-if="lightboxIndex !== null" class="lightbox" @click="closeLightbox">
      <span class="close">&times;</span>
      <img :src="filteredImages[lightboxIndex]?.src" alt="" />
      <button class="prev" @click.stop="prevImage">❮</button>
      <button class="next" @click.stop="nextImage">❯</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const tabs = ['All', 'Hair', 'Makeup', 'Mehndi', 'Nails', "Men's Grooming"];
const activeTab = ref('All');

// Placeholder images (replace with actual URLs later)
const images = [
  // { src: 'https://via.placeholder.com/400x300?text=Hair+Styling', category: 'Hair', alt: 'Hair styling' }
  // { src: './src/assets/images/menHairDesign.png', category: 'Hair', alt: 'Hair styling' },  
  { src: '/images/menHairDesign.jpeg', category: 'Hair', alt: 'Hair styling' },
  { src: '/images/menMakeup.jpeg', category: 'Makeup', alt: 'Makeup'},
  { src: '/images/mehndi.jpg', category: 'Mehndi', alt: 'Mehndi design' },
  { src: '/images/nails.jpeg', category: 'Nails', alt: 'Nail art' },
  { src: '/images/gromming.jpeg', category: "Men's Grooming", alt: 'Men haircut' },
  { src: '/images/menMakeup2.jpeg', category: 'Makeup', alt: 'Bridal makeup' },
  { src: '/images/menHairCut.jpg', category: 'Hair', alt: 'Hair color' },
  { src: '/images/mehndi2.jpg', category: 'Mehndi', alt: 'Party mehndi' },
];

const filteredImages = computed(() => {
  if (activeTab.value === 'All') return images;
  return images.filter(img => img.category === activeTab.value);
});

const lightboxIndex = ref(null);
const openLightbox = (idx) => { lightboxIndex.value = idx; };
const closeLightbox = () => { lightboxIndex.value = null; };
const prevImage = () => {
  if (lightboxIndex.value > 0) lightboxIndex.value--;
  else lightboxIndex.value = filteredImages.value.length - 1;
};
const nextImage = () => {
  if (lightboxIndex.value < filteredImages.value.length - 1) lightboxIndex.value++;
  else lightboxIndex.value = 0;
};
</script>

<style scoped>
.gallery-page {
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1rem;
}
h1 {
  text-align: center;
  color: var(--color-gold);
  margin-bottom: 2rem;
}
.filter-tabs {
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 2rem;
}
.filter-tabs button {
  background: #eee;
  border: none;
  padding: 8px 20px;
  border-radius: 30px;
  cursor: pointer;
  transition: 0.3s;
}
.filter-tabs button.active {
  background: var(--color-gold);
  color: white;
}
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}
.gallery-item {
  position: relative;
  cursor: pointer;
  overflow: hidden;
  border-radius: 12px;
}
.gallery-item img {
  width: 100%;
  height: 250px;
  object-fit: cover;
  transition: transform 0.3s;
}
.gallery-item:hover img {
  transform: scale(1.05);
}
.overlay {
  position: absolute;
  bottom: 0;
  background: rgba(0,0,0,0.6);
  color: white;
  width: 100%;
  text-align: center;
  padding: 8px;
  font-size: 0.9rem;
}
.lightbox {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.lightbox img {
  max-width: 90%;
  max-height: 80%;
}
.close {
  position: absolute;
  top: 20px;
  right: 30px;
  font-size: 40px;
  color: white;
  cursor: pointer;
}
.prev, .next {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(0,0,0,0.5);
  color: white;
  border: none;
  font-size: 30px;
  padding: 10px;
  cursor: pointer;
}
.prev { left: 20px; }
.next { right: 20px; }
</style>
