<template>
  <div class="about">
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
          <a-card title="About This Template">
            <p>This template includes the following technologies:</p>
            <a-list>
              <a-list-item>
                <a-tag color="blue">Vue 3</a-tag>
                <span style="margin-left: 8px">Composition API</span>
              </a-list-item>
              <a-list-item>
                <a-tag color="green">TypeScript</a-tag>
                <span style="margin-left: 8px">Static typing</span>
              </a-list-item>
              <a-list-item>
                <a-tag color="orange">Vite</a-tag>
                <span style="margin-left: 8px">Fast build tool</span>
              </a-list-item>
              <a-list-item>
                <a-tag color="purple">Pinia</a-tag>
                <span style="margin-left: 8px">State management</span>
              </a-list-item>
              <a-list-item>
                <a-tag color="red">Vue Router</a-tag>
                <span style="margin-left: 8px">Client-side routing</span>
              </a-list-item>
              <a-list-item>
                <a-tag color="cyan">Ant Design Vue</a-tag>
                <span style="margin-left: 8px">UI component library</span>
              </a-list-item>
            </a-list>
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

  const route = useRoute();
  const currentRoute = computed(() => route.path);

  const handleMenuSelect = (_key: string) => {
    // Menu select logic if needed
  };
</script>

<style scoped>
  .about {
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
