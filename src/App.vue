<template>
  <a-watermark :content="watemarkContent">
    <div class="app">
      <a-config-provider :theme="{ token: { colorPrimary: '#2a65ff' } }">
        <router-view />
      </a-config-provider>
    </div>
  </a-watermark>
</template>

<script setup lang="ts" name="App">
  // App.vue is the root component that renders the current route
  const watemarkContent = ref('xxx');
  setTimeout(() => {
    watemarkContent.value = 'yyy';
  }, 1000);
</script>

<style>
  .app {
    width: 100vw;
    height: 100vh;
  }
</style>
