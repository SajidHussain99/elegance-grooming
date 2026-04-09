import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useLanguageStore = defineStore('language', () => {
  const currentLang = ref(localStorage.getItem('lang') || 'en');
  const translations = {
    en: {
      home: 'Home',
      menServices: 'Men Services',
      womenServices: 'Women Services',
      gallery: 'Gallery',
      booking: 'Book Appointment',
      about: 'About',
      contact: 'Contact',
      bookNow: 'Book Now',
      explore: 'Explore',
    },
    ur: {
      home: 'ہوم',
      menServices: 'مردوں کی خدمات',
      womenServices: 'خواتین کی خدمات',
      gallery: 'گیلری',
      booking: 'بکنگ',
      about: 'ہمارے بارے میں',
      contact: 'رابطہ کریں',
      bookNow: 'بک کریں',
      explore: 'دریافت کریں',
    }
  };

  function setLang(lang) {
    currentLang.value = lang;
    localStorage.setItem('lang', lang);
  }

  function t(key) {
    return translations[currentLang.value][key] || key;
  }

  return { currentLang, setLang, t };
});
