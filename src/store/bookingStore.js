// src/store/bookingStore.js
import { defineStore } from 'pinia';

export const useBookingStore = defineStore('booking', {
  state: () => ({
    step: 1,
    category: null,       // 'men' or 'women'
    service: null,        // selected service object
    date: null,
    timeSlot: null,
    customer: {
      name: '',
      phone: '',
      email: ''
    }
  }),
  actions: {
    setCategory(cat) {
      this.category = cat;
    },
    setService(serviceObj) {
      this.service = serviceObj;
    },
    setDate(dateStr) {
      this.date = dateStr;
    },
    setTimeSlot(slot) {
      this.timeSlot = slot;
    },
    setCustomer(info) {
      this.customer = { ...this.customer, ...info };
    },
    nextStep() {
      if (this.step < 6) this.step++;
    },
    prevStep() {
      if (this.step > 1) this.step--;
    },
    resetBooking() {
      this.step = 1;
      this.category = null;
      this.service = null;
      this.date = null;
      this.timeSlot = null;
      this.customer = { name: '', phone: '', email: '' };
    },
    saveBookingToLocalStorage() {
      const booking = {
        id: Date.now(),
        ...this.$state,
        createdAt: new Date().toISOString()
      };
      const existing = JSON.parse(localStorage.getItem('salon_bookings') || '[]');
      existing.push(booking);
      localStorage.setItem('salon_bookings', JSON.stringify(existing));
    }
  },
  getters: {
    isStepValid: (state) => {
      switch (state.step) {
        case 1: return !!state.category;
        case 2: return !!state.service;
        case 3: return !!state.date;
        case 4: return !!state.timeSlot;
        case 5:
          return state.customer.name && state.customer.phone && state.customer.email &&
                 /^92\d{10}$/.test(state.customer.phone) &&
                 /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.customer.email);
        default: return true;
      }
    }
  }
});