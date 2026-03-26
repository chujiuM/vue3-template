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
      component: () => import('@/views/ai/index.vue'),
    },
    {
      path: '/antdx',
      name: 'antdx',
      component: () => import('@/views/antdx/index.vue'),
      children: [
        {
          path: '/antdx/bubble',
          name: 'bubble',
          component: () => import('@/views/antdx/bubble.vue'),
        },
      ],
    },
    {
      path: '/agent',
      name: 'agent',
      component: () => import('@/views/agent/index.vue'),
    },
    {
      path: '/ts',
      name: 'ts',
      component: () => import('@/views/ts/index.vue'),
    },
  ],
});

export default router;
