<template>
  <div class="theme-switcher-container">
    <button @click="showPanel = !showPanel" class="theme-toggle-btn" title="Change Theme">
      🎨
    </button>
    
    <div v-if="showPanel" class="theme-panel">
      <div class="theme-panel-header">
        <h3>Choose Your Theme</h3>
        <button @click="showPanel = false" class="close-btn">✕</button>
      </div>
      
      <!-- Light Themes Section -->
      <div class="theme-category">
        <h4>☀️ Light Themes</h4>
        <div class="theme-grid">
          <div 
            v-for="theme in lightThemes" 
            :key="theme.id"
            @click="changeTheme(theme.id)"
            class="theme-card"
            :class="{ active: currentTheme === theme.id }"
          >
            <div class="theme-preview" :style="{ backgroundColor: theme.previewColor }"></div>
            <div class="theme-info">
              <strong>{{ theme.name }}</strong>
              <small>{{ theme.description }}</small>
            </div>
            <div v-if="currentTheme === theme.id" class="active-badge">✓</div>
          </div>
        </div>
      </div>
      
      <!-- Dark Themes Section -->
      <div class="theme-category">
        <h4>🌙 Dark Themes</h4>
        <div class="theme-grid">
          <div 
            v-for="theme in darkThemes" 
            :key="theme.id"
            @click="changeTheme(theme.id)"
            class="theme-card"
            :class="{ active: currentTheme === theme.id }"
          >
            <div class="theme-preview" :style="{ backgroundColor: theme.previewColor }"></div>
            <div class="theme-info">
              <strong>{{ theme.name }}</strong>
              <small>{{ theme.description }}</small>
            </div>
            <div v-if="currentTheme === theme.id" class="active-badge">✓</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { themes, getSavedTheme, applyTheme, getThemesByCategory } from '../config/themes.js';

const currentTheme = ref(getSavedTheme());
const showPanel = ref(false);
const lightThemes = getThemesByCategory('light');
const darkThemes = getThemesByCategory('dark');

const changeTheme = (themeId) => {
  currentTheme.value = themeId;
  applyTheme(themeId);
  showPanel.value = false;
};

// Close panel when clicking outside
const handleClickOutside = (event) => {
  if (showPanel.value && !event.target.closest('.theme-switcher-container')) {
    showPanel.value = false;
  }
};

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
  applyTheme(currentTheme.value);
});
</script>

<style scoped>
.theme-switcher-container {
  position: relative;
  display: inline-block;
}

.theme-toggle-btn {
  background: var(--color-primary);
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 0.3rem 0.6rem;
  border-radius: 50%;
  transition: all 0.3s ease;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.theme-toggle-btn:hover {
  transform: scale(1.1);
}

.theme-panel {
  position: absolute;
  top: 45px;
  right: 0;
  width: 400px;
  max-width: 90vw;
  background: var(--color-white);
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.15);
  z-index: 1000;
  padding: 1rem;
  max-height: 80vh;
  overflow-y: auto;
}

.theme-panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid var(--color-primary);
}

.theme-panel-header h3 {
  margin: 0;
  color: var(--color-dark);
}

.close-btn {
  background: none;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
  color: var(--color-dark);
}

.theme-category {
  margin-bottom: 1.5rem;
}

.theme-category h4 {
  margin-bottom: 0.75rem;
  color: var(--color-tertiary);
}

.theme-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 0.75rem;
}

.theme-card {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
  border: 2px solid transparent;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  background: var(--color-light-gray);
  position: relative;
}

.theme-card:hover {
  transform: translateX(4px);
  border-color: var(--color-primary);
}

.theme-card.active {
  border-color: var(--color-primary);
  background: var(--color-secondary);
}

.theme-preview {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid var(--color-tertiary);
  flex-shrink: 0;
}

.theme-info {
  flex: 1;
}

.theme-info strong {
  display: block;
  font-size: 0.85rem;
  color: var(--color-dark);
}

.theme-info small {
  display: block;
  font-size: 0.7rem;
  color: var(--color-dark-gray);
}

.active-badge {
  position: absolute;
  top: -5px;
  right: -5px;
  background: var(--color-primary);
  color: var(--color-white);
  border-radius: 50%;
  width: 18px;
  height: 18px;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

@media (max-width: 768px) {
  .theme-panel {
    width: 320px;
    right: -20px;
  }
}
</style>
