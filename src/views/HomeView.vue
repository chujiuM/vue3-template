<template>
  <div class="home">
    <a-layout>
      <a-layout-header>
        <div class="logo" />
        <a-menu
          mode="horizontal"
          :theme="'dark'"
          :selected-keys="[currentRoute]"
          @select="handleMenuSelect"
        >
          <a-menu-item key="/">
            <router-link to="/">Home</router-link>
          </a-menu-item>
          <a-menu-item key="/about">
            <router-link to="/about">About</router-link>
          </a-menu-item>
        </a-menu>
      </a-layout-header>
      <a-layout-content>
        <div class="site-layout-content">
          <a-card title="Welcome to Vue 3 Template">
            <p>
              This is a Vue 3 + TypeScript + Vite + Pinia + Vue Router + Ant
              Design Vue template project.
            </p>
            <a-button type="primary" @click="increment"
              >Count: {{ count }}</a-button
            >
          </a-card>
        </div>
      </a-layout-content>
      <a-layout-footer>
        Vue 3 Template ©{{ new Date().getFullYear() }} Created by Template
      </a-layout-footer>
    </a-layout>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue';
  import { useRoute } from 'vue-router';
  import { useCounterStore } from '../stores/counter';

  const route = useRoute();
  const counterStore = useCounterStore();

  const currentRoute = computed(() => route.path);

  const count = computed(() => counterStore.count);

  const increment = () => {
    counterStore.increment();
  };

  const handleMenuSelect = (_key: string) => {
    // Menu select logic if needed
  };
</script>

<style scoped>
  .home {
    min-height: 100vh;
  }

  .logo {
    float: left;
    width: 120px;
    height: 31px;
    margin: 16px 24px 16px 0;
    background: rgb(255 255 255 / 30%);
  }

  .site-layout-content {
    min-height: 280px;
    padding: 24px;
    background: #fff;
  }

  :deep(.ant-layout-footer) {
    text-align: center;
  }
</style>
