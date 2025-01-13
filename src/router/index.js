import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/pages/HomePage.vue'
import RecipesPage from '@/pages/RecipesPage.vue'
import BlogArticle from '@/pages/BlogArticle.vue'
import AboutUs from '@/pages/AboutUs.vue'
import ContactUs from '@/pages/ContactUs.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: HomePage,
    },
    {
      path: '/recipes',
      name: 'RecipesPage',
      component: RecipesPage,
    },
    {
      path: '/blog',
      name: 'BlogArticle',
      component: BlogArticle,
    },
    {
      path: '/about-us',
      name: 'AboutUs',
      component: AboutUs,
    },
    {
      path: '/contact-us',
      name: 'ContactUs',
      component: ContactUs,
    },
  ],
})

export default router
