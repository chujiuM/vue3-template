<script lang="ts" setup name="antdx">
  const list = ref([
    {
      name: 'bubble',
      link: '/antdx/bubble',
    },
    {
      name: 'conversations',
      link: '/antdx/conversations',
    },
  ]);
</script>

<template>
  <div class="layout-container">
    <div class="layout-sidebar">
      <RouterLink
        v-for="(item, index) in list"
        :to="item.link"
        :class="['route-item', index > 0 ? 'route-item-not-first' : '']"
      >
        {{ item.name }}
      </RouterLink>
    </div>

    <div class="layout-content">
      <router-view />
    </div>
  </div>
</template>

<style scoped>
  .layout-container {
    display: flex;
    padding: 32px;
  }

  .layout-sidebar {
    width: 100px;
    margin-right: 20px;
    display: flex;
    flex-direction: column;
    font-size: 12px;
  }

  .layout-content {
    flex: 1;
    border: 1px solid #6b7280;
    padding: 20px;
  }

  .route-item {
    width: 100px;
    border: 1px solid #6b7280; /* border-gray-500 */
    transition: colors 200ms;
    cursor: pointer;
  }

  .router-link-active,
  .route-item:hover {
    background-color: #3b82f6; /* bg-blue-500 */
    color: #fff; /* text-white */
  }

  .route-item-not-first {
    border-top-width: 0;
  }
</style>
