<template>
  <div class="booking-container">
    <h1>Book an Appointment</h1>
    <div class="steps-indicator">
      <span v-for="i in 6" :key="i" :class="{ active: store.step === i }">
        Step {{ i }}
      </span>
    </div>

    <!-- Step 1: Category -->
    <div v-if="store.step === 1" class="step">
      <h2>Select Category</h2>
      <div class="category-buttons">
        <button class="category-btn men-btn" @click="store.setCategory('men'); store.nextStep()">
          👨 Men's Services
        </button>
        <button class="category-btn women-btn" @click="store.setCategory('women'); store.nextStep()">
          👩 Women's Services
        </button>
      </div>
    </div>

    <!-- Step 2: Service -->
    <div v-if="store.step === 2" class="step">
      <h2>Select Service</h2>
      <select v-model="selectedService" @change="store.setService(selectedService)" id="service-select" name="service">
        <option disabled value="">Choose a service</option>
        <option v-for="service in servicesList" :key="service.name" :value="service">
          {{ service.name }} - {{ service.duration }} - {{ service.price }}
        </option>
      </select>
      <div class="navigation">
        <button class="nav-btn back" @click="store.prevStep()">← Back</button>
        <button class="nav-btn next" @click="store.nextStep()" :disabled="!store.service">Next →</button>
      </div>
    </div>

    <!-- Step 3: Date -->
    <div v-if="store.step === 3" class="step">
      <h2>Select Date</h2>
      <input type="date" :min="minDate" v-model="store.date" @change="store.setDate(store.date)" id="booking-date" name="booking-date" />
      <div class="navigation">
        <button class="nav-btn back" @click="store.prevStep()">← Back</button>
        <button class="nav-btn next" @click="store.nextStep()" :disabled="!store.date">Next →</button>
      </div>
    </div>

    <!-- Step 4: Time Slot -->
    <div v-if="store.step === 4" class="step">
      <h2>Select Time</h2>
      <div class="time-slots">
        <button v-for="slot in timeSlots" :key="slot" class="time-btn" @click="store.setTimeSlot(slot); store.nextStep()">
          {{ slot }}
        </button>
      </div>
      <div class="navigation">
        <button class="nav-btn back" @click="store.prevStep()">← Back</button>
      </div>
    </div>

    <!-- Step 5: Customer Information -->
    <div v-if="store.step === 5" class="step">
      <h2>Your Information</h2>
      <div class="form-group">
        <label for="customer-name">Full Name</label>
        <input type="text" id="customer-name" name="name" placeholder="Full Name" v-model="store.customer.name" autocomplete="name" />
        
        <label for="customer-phone">Phone Number</label>
        <input type="tel" id="customer-phone" name="phone" placeholder="Phone (e.g., 923001234567)" v-model="store.customer.phone" autocomplete="tel" />
        
        <label for="customer-email">Email Address</label>
        <input type="email" id="customer-email" name="email" placeholder="Email" v-model="store.customer.email" autocomplete="email" />
      </div>
      <div class="navigation">
        <button class="nav-btn back" @click="store.prevStep()">← Back</button>
        <button class="nav-btn next" @click="handleNextStep" :disabled="!store.isStepValid">Next →</button>
      </div>
    </div>

    <!-- Step 6: Confirmation -->
    <div v-if="store.step === 6" class="step">
      <h2>Confirm Booking</h2>
      <div class="summary">
        <p><strong>Category:</strong> {{ store.category === 'men' ? 'Men\'s Services' : 'Women\'s Services' }}</p>
        <p><strong>Service:</strong> {{ store.service?.name }}</p>
        <p><strong>Date:</strong> {{ store.date }}</p>
        <p><strong>Time:</strong> {{ store.timeSlot }}</p>
        <p><strong>Name:</strong> {{ store.customer.name }}</p>
        <p><strong>Phone:</strong> {{ store.customer.phone }}</p>
        <p><strong>Email:</strong> {{ store.customer.email }}</p>
      </div>
      <div class="navigation">
        <button class="nav-btn back" @click="store.prevStep()">← Back</button>
        <button class="nav-btn confirm" @click="confirmBooking">✓ Confirm Booking</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useBookingStore } from '../store/bookingStore';
import { ref, computed } from 'vue';
import { menServices, womenServices } from '../data/services.js';

const store = useBookingStore();
const selectedService = ref(null);
const minDate = new Date().toISOString().split('T')[0];

const servicesList = computed(() => {
  if (!store.category) return [];
  const servicesObj = store.category === 'men' ? menServices : womenServices;
  return Object.values(servicesObj).flat();
});

const timeSlots = [];
for (let hour = 10; hour <= 20; hour++) {
  for (let minute of [0, 30]) {
    if (hour === 20 && minute === 30) continue;
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour;
    timeSlots.push(`${displayHour}:${minute.toString().padStart(2,'0')} ${period}`);
  }
}

const handleNextStep = () => {
  if (store.isStepValid) {
    store.nextStep();
  }
};

const confirmBooking = () => {
  store.saveBookingToLocalStorage();
  const customerEmail = store.customer.email;
  const serviceName = store.service?.name;
  console.log(`Sending email to ${customerEmail}: Your booking for ${serviceName} on ${store.date} at ${store.timeSlot} is confirmed.`);
  alert(`📧 Email sent to ${customerEmail} (simulated).\nBooking confirmed! We will contact you shortly.`);
  store.resetBooking();
};
</script>

<style scoped>
.booking-container {
  max-width: 800px;
  margin: 2rem auto;
  padding: 1rem;
}
h1 {
  text-align: center;
  color: var(--color-dark);
  margin-bottom: 2rem;
}
.steps-indicator {
  display: flex;
  justify-content: space-between;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.steps-indicator span {
  background: var(--color-secondary);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.85rem;
  color: var(--color-dark);
}
.steps-indicator span.active {
  background: var(--color-primary);
  color: var(--color-dark);
  font-weight: bold;
}
.step {
  background: var(--color-white);
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

/* Category Buttons - FIXED VISIBILITY */
.category-buttons {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
}
.category-btn {
  padding: 1rem 2rem;
  font-size: 1.1rem;
  font-weight: bold;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
}
.men-btn {
  background: linear-gradient(135deg, var(--color-tertiary), #3d5a73);
  color: white;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}
.men-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(0,0,0,0.2);
}
.women-btn {
  background: linear-gradient(135deg, var(--color-primary), #e6a94d);
  color: var(--color-dark);
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}
.women-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(0,0,0,0.2);
}

/* Time Slots */
.time-slots {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 0.75rem;
  margin: 1rem 0;
}
.time-btn {
  background: var(--color-secondary);
  border: 1px solid var(--color-tertiary);
  padding: 0.6rem;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 0.85rem;
}
.time-btn:hover {
  background: var(--color-primary);
  transform: scale(1.02);
}

/* Navigation Buttons */
.navigation {
  margin-top: 1.5rem;
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}
.nav-btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 30px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: bold;
}
.back {
  background: var(--color-secondary);
  color: var(--color-dark);
}
.back:hover {
  background: #ddd;
}
.next {
  background: var(--color-primary);
  color: var(--color-dark);
}
.next:hover {
  background: #e6a94d;
  transform: translateX(2px);
}
.confirm {
  background: linear-gradient(135deg, var(--color-primary), #e6a94d);
  color: var(--color-dark);
  font-size: 1.1rem;
}
.confirm:hover {
  transform: scale(1.02);
}
button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

/* Form Elements */
.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.form-group label {
  font-weight: bold;
  margin-top: 0.5rem;
  text-align: left;
  color: var(--color-dark);
}
input, select {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid var(--color-secondary);
  border-radius: 8px;
  font-size: 1rem;
  background: var(--color-white);
}
input:focus, select:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 2px rgba(255, 197, 112, 0.2);
}
.summary {
  text-align: left;
  margin: 1rem 0;
  padding: 1rem;
  background: var(--color-secondary);
  border-radius: 8px;
}
.summary p {
  margin: 0.5rem 0;
}
</style>
