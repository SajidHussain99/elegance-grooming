<template>
  <div class="about-page">
    <h1>About Us</h1>
    <section class="story">
      <h2>Our Story</h2>
      <p>Founded in 2019, Elegance & Grooming has been providing premium salon services across Pakistan. We pride ourselves on hygiene, professional certified staff, and separate sections for men and women.</p>
    </section>

    <section class="team">
      <h2>Meet Our Experts</h2>
      <div class="team-grid">
        <div class="team-card">
          <img src="https://via.placeholder.com/200x200?text=Sarah+Khan" alt="Sarah Khan">
          <h3>Sarah Khan</h3>
          <p>Senior Stylist & Bridal Specialist</p>
        </div>
        <div class="team-card">
          <img src="https://via.placeholder.com/200x200?text=Ali+Raza" alt="Ali Raza">
          <h3>Ali Raza</h3>
          <p>Men's Grooming Expert</p>
        </div>
        <div class="team-card">
          <img src="https://via.placeholder.com/200x200?text=Fatima+Ahmed" alt="Fatima Ahmed">
          <h3>Fatima Ahmed</h3>
          <p>Makeup Artist & Hair Specialist</p>
        </div>
      </div>
    </section>

    <section class="hours">
      <h2>Working Hours</h2>
      <p>Monday - Saturday: 10:00 AM - 9:00 PM</p>
      <p>Sunday: 2:00 PM - 8:00 PM</p>
    </section>

    <section class="location">
      <h2>Our Location</h2>
      <div class="map-placeholder">
        <iframe src="https://maps.google.com/maps?q=Lahore&t=&z=13&ie=UTF8&iwloc=&output=embed" width="100%" height="300" style="border:0;" allowfullscreen="" loading="lazy"></iframe>
      </div>
      <p>DHA Phase 5, Lahore, Pakistan</p>
    </section>
  </div>
</template>

<script setup>
</script>

<style scoped>
.about-page {
  max-width: 1000px;
  margin: 2rem auto;
  padding: 0 1rem;
}
h1 {
  text-align: center;
  color: var(--color-gold);
  margin-bottom: 2rem;
}
section {
  margin-bottom: 3rem;
}
h2 {
  color: #333;
  border-left: 5px solid var(--color-gold);
  padding-left: 1rem;
  margin-bottom: 1rem;
}
.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 2rem;
  text-align: center;
}
.team-card img {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 1rem;
}
.hours, .location {
  text-align: center;
}
.map-placeholder {
  margin: 1rem 0;
}
</style>
