import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import MenServices from '../views/MenServices.vue';
import WomenServices from '../views/WomenServices.vue';
import Gallery from '../views/Gallery.vue';
import Booking from '../views/Booking.vue';
import About from '../views/About.vue';
import Contact from '../views/Contact.vue';
import Admin from '../views/Admin.vue';
import SocialHub from '../views/SocialHub.vue';

const routes = [
  { path: '/', component: Home },
  { path: '/men-services', component: MenServices },
  { path: '/women-services', component: WomenServices },
  { path: '/gallery', component: Gallery },
  { path: '/booking', component: Booking },
  { path: '/about', component: About },
  { path: '/contact', component: Contact },
  { path: '/admin', component: Admin },
  { path: '/social', component: SocialHub }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

export default router;
