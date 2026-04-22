import { createApp } from 'vue';
import App from './App.vue';
import { createRouterInstance } from './router';
import { createPinia } from 'pinia';
import {
  renderWithQiankun,
  qiankunWindow,
} from 'vite-plugin-qiankun/es/helper';
import 'ant-design-vue/dist/reset.css';
import './assets/styles/tailwind.css';
import './styles/index.less';

let app = null;

function resolveMountEl(container) {
  if (container) {
    return container.querySelector('#app') ?? container;
  }
  return document.querySelector('#app');
}

function render(props = {}) {
  const el = resolveMountEl(props.container);
  if (!el) {
    throw new Error(
      '未找到挂载节点，请保证存在 #app 或有效的 qiankun container'
    );
  }

  app = createApp(App);
  const routerBase = qiankunWindow.__POWERED_BY_QIANKUN__
    ? '/vue/'
    : import.meta.env.VITE_PUBLIC_PATH;
  const router = createRouterInstance(routerBase);
  const pinia = createPinia();
  app.use(router);
  app.use(pinia);
  app.mount(el);
}

function destroy() {
  app?.unmount();
  app = null;
}

renderWithQiankun({
  async bootstrap() {},
  mount(props) {
    render(props);
  },
  unmount() {
    destroy();
  },
  async update() {},
});

if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
  render();
}
