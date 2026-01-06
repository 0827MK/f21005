import { createRouter, createWebHistory } from 'vue-router';
import EduSelection from '../pages/edu-selection.vue';
import DMSimulation from '../pages/edu/dm-simulation.vue';

const routes = [
  { path: '/edu-selection', name: 'edu-selection', component: EduSelection },
  { path: '/edu/dm-simulation', name: 'dm-simulation', component: DMSimulation },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});