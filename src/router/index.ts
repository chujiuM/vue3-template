import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/ai',
    },
    {
      path: '/ai',
      name: 'ai',
      component: () => import('../views/ai/index.vue'),
    },
    {
      path: '/antdx',
      name: 'antdx',
      component: () => import('../views/ai/antdx.vue'),
    },
  ],
});

export default router;
