import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  {
    path: '/',
    redirect: '/ai',
  },
  {
    path: '/ai',
    name: 'ai',
    component: () => import('../views/ai/index.vue'),
  },
];

export function createRouterInstance(base = import.meta.env.VITE_PUBLIC_PATH) {
  return createRouter({
    history: createWebHistory(base),
    routes,
  });
}
