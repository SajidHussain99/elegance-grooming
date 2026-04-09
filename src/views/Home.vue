<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <h1>Elegance & Grooming</h1>
        <p>Premium Unisex Salon in Pakistan</p>
        <router-link to="/booking" class="btn-primary">Book Appointment</router-link>
        <router-link to="/men-services" class="btn-secondary">Explore Services</router-link>
      </div>
    </section>

    <!-- About Preview -->
    <section class="about-preview">
      <div class="container">
        <h2>Welcome to Elegance & Grooming</h2>
        <p>Experience premium grooming and beauty services in a hygienic, professional environment. Our certified staff provides separate sections for men and women.</p>
        <div class="stats">
          <div><span>5000+</span><br>Happy Customers</div>
          <div><span>10+</span><br>Expert Stylists</div>
          <div><span>5</span><br>Years of Excellence</div>
        </div>
      </div>
    </section>

    <!-- Service Category Cards -->
    <section class="service-cards">
      <div class="container">
        <h2>Our Services</h2>
        <div class="card-grid">
          <div class="card">
            <div class="card-icon">💇‍♂️</div>
            <h3>Men's Services</h3>
            <p>Haircuts, beard grooming, facials, waxing & more.</p>
            <router-link to="/men-services" class="card-link">Explore →</router-link>
          </div>
          <div class="card">
            <div class="card-icon">💄</div>
            <h3>Women's Services</h3>
            <p>Hair, makeup, mehndi, waxing, bridal packages.</p>
            <router-link to="/women-services" class="card-link">Explore →</router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="testimonials">
      <div class="container">
        <h2>What Our Clients Say</h2>
        <div class="testimonial-grid">
          <div class="testimonial">
            <p>"Amazing service! The staff is very professional and friendly. Highly recommend their bridal makeup."</p>
            <h4>- Ayesha Khan</h4>
          </div>
          <div class="testimonial">
            <p>"Best haircut I've ever had. They really listen to what you want. Clean and hygienic environment."</p>
            <h4>- Ahmed Raza</h4>
          </div>
          <div class="testimonial">
            <p>"Their facial and waxing services are top-notch. Very reasonable prices for the quality."</p>
            <h4>- Fatima Ali</h4>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
</script>

<style scoped>
.home {
  font-family: 'Inter', sans-serif;
}
.hero {
  background: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://via.placeholder.com/1920x600?text=Salon+Image');
  background-size: cover;
  background-position: center;
  color: white;
  text-align: center;
  padding: 100px 20px;
}
.hero-content h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  font-family: 'Poppins', sans-serif;
}
.btn-primary, .btn-secondary {
  display: inline-block;
  margin: 10px;
  padding: 12px 30px;
  border-radius: 30px;
  text-decoration: none;
  font-weight: bold;
}
.btn-primary {
  background-color: var(--color-gold);
  color: white;
}
.btn-secondary {
  background-color: transparent;
  color: white;
  border: 2px solid white;
}
.about-preview {
  background-color: var(--color-softPink);
  padding: 60px 20px;
  text-align: center;
}
.container {
  max-width: 1200px;
  margin: 0 auto;
}
.stats {
  display: flex;
  justify-content: space-around;
  margin-top: 40px;
  flex-wrap: wrap;
}
.stats div {
  font-size: 1.2rem;
}
.stats span {
  font-size: 2rem;
  font-weight: bold;
  color: var(--color-gold);
}
.service-cards {
  padding: 60px 20px;
  text-align: center;
}
.card-grid {
  display: flex;
  justify-content: center;
  gap: 40px;
  flex-wrap: wrap;
  margin-top: 40px;
}
.card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  padding: 30px;
  width: 280px;
  transition: transform 0.3s;
}
.card:hover {
  transform: translateY(-5px);
}
.card-icon {
  font-size: 48px;
  margin-bottom: 20px;
}
.card-link {
  display: inline-block;
  margin-top: 15px;
  color: var(--color-gold);
  text-decoration: none;
  font-weight: bold;
}
.testimonials {
  background-color: #f9f9f9;
  padding: 60px 20px;
  text-align: center;
}
.testimonial-grid {
  display: flex;
  justify-content: center;
  gap: 30px;
  flex-wrap: wrap;
  margin-top: 40px;
}
.testimonial {
  background: white;
  border-radius: 12px;
  padding: 20px;
  width: 280px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
.testimonial p {
  font-style: italic;
}
.testimonial h4 {
  margin-top: 15px;
  color: var(--color-gold);
}
@media (max-width: 768px) {
  .hero-content h1 { font-size: 2rem; }
  .stats div { margin: 10px; }
}
</style>
