<script lang="ts" setup name="antdx">
  import { UserOutlined } from '@ant-design/icons-vue';
</script>

<template>
  <AXBubble content="hello world  !" />

  <AFlex>
    <AXBubble
      content="hello world  !"
      placement="start"
      :avatar="{
        icon: UserOutlined,
        style: { color: '#2f56a00', backgroundColor: '#fde3cf' },
      }"
    />
  </AFlex>
</template>

<style scoped></style>
