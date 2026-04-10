import { createRouter, createWebHistory } from 'vue-router'
import ConflictList from '../views/ConflictList.vue'
import ConflictDetail from '../views/ConflictDetail.vue'
import CountryList from '../views/CountryList.vue'
import About from '../views/About.vue'

const routes = [
  {
    path: '/',
    name: 'ConflictList',
    component: ConflictList
  },
  {
    path: '/conflicts/:id',
    name: 'ConflictDetail',
    component: ConflictDetail,
    props: true
  },
  {
    path: '/countries',
    name: 'CountryList',
    component: CountryList
  },
  {
    path: '/about',
    name: 'About',
    component: About
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
