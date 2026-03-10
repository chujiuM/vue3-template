<script lang="ts" setup name="antdx">
  import {
    UserOutlined,
    SyncOutlined,
    CopyOutlined,
  } from '@ant-design/icons-vue';
  import { MarkdownRender } from 'vue-renderer-markdown';
  import type { BubbleProps } from 'ant-design-x-vue';
  import { ref, h, onMounted } from 'vue';
  import markdownContent from './text.md?raw';

  const onCopy = (content: string) => {
    console.log(content);
  };

  const loading = ref(false); //loading

  const text = ref('Ant Design X love you! ');
  const repeat = ref(1);

  const md = ref('');

  onMounted(() => {
    md.value = markdownContent;
  });
  const renderMarkdown: BubbleProps['messageRender'] = (content) => {
    return h(MarkdownRender, { content });
  };

  // BubbleList

  const tell = () => {
    console.log(123);
  };
</script>

<template>
  <div @click="tell">222</div>
  <a-button @click="tell">11</a-button>
  <a-flex class="p-[10px]">
    <AXBubble content="hello world  !" />
  </a-flex>

  <a-divider class="bg-black-600" />
  <a-flex class="p-[10px]" vertical>
    <AXBubble
      content="hello world  !"
      placement="start"
      :avatar="{
        icon: h(UserOutlined),
        style: { color: '#2f56a0', backgroundColor: '#fde3cf' },
      }"
    />
    <AXBubble
      placement="end"
      content="Hi, good morning, I'm fine!"
      :loading="loading"
    >
      <template #avatar>
        <a-avatar :icon="h(UserOutlined)" />
      </template>
      <template #footer="{ content }">
        <a-space :size="8">
          <a-button type="text" size="small" :icon="h(SyncOutlined)" />
          <a-button
            type="text"
            size="small"
            :icon="h(CopyOutlined)"
            @click="() => onCopy(content)"
          />
        </a-space>
      </template>
    </AXBubble>
  </a-flex>

  <a-divider class="bg-black-600" />
  <a-flex align="center" justify="space-between">
    <AXBubble
      :content="text.repeat(repeat)"
      :typing="{ step: 2, interval: 50, suffix: '💗' }"
      :avatar="{ icon: h(UserOutlined) }"
    />
    <a-button type="primary" class="ml-[12px]" @click="repeat++"
      >repeat</a-button
    >
  </a-flex>

  <a-divider class="bg-black-600" />
  <h2>markdown</h2>
  <a-flex>
    <AXBubble
      :typing="{ step: 2, interval: 50, suffix: '💗' }"
      :content="md"
      :messageRender="renderMarkdown"
      :avatar="{ icon: h(UserOutlined) }"
    />
  </a-flex>

  <a-divider class="bg-black-600" />
  <h2>BubbleList</h2>
</template>

<style scoped></style>
