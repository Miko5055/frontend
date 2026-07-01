import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LobbyView from '../views/LobbyView.vue'

const routes = [
  {
    path: '/',
    component: HomeView
  },
  {
    path: '/lobby/host/:code',
    component: LobbyView,
    props: { mode: 'host' }
  },
  {
    path: '/lobby/player/:code',
    component: LobbyView,
    props: { mode: 'player' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router