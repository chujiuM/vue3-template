import { MarkdownRender } from 'vue-renderer-markdown';

import type { BubbleListProps } from 'ant-design-x-vue';
import type { BubbleProps } from 'ant-design-x-vue';

export const renderLoading: BubbleProps['messageRender'] = (content) => {
  return h('div', null, content);
};

export const renderMarkdown: BubbleProps['messageRender'] = (content) => {
  return h(MarkdownRender, { content });
};

export const roles: BubbleListProps['roles'] = {
  user: {
    placement: 'end',
    styles: {
      content: {
        fontSize: '16px',
        backgroundColor: '#f5f5f5',
        whiteSpace: 'pre-wrap',
      },
    },
  },
  loading: {
    placement: 'start',
    classNames: {
      content: '',
    },
    messageRender: renderLoading,
  },
  ai: {
    placement: 'start',
    messageRender: renderMarkdown,
  },
};
