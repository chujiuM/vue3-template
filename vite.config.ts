import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import VueDevTools from 'vite-plugin-vue-devtools';
import qiankun from 'vite-plugin-qiankun';
import { visualizer } from 'rollup-plugin-visualizer';
import AutoImport from 'unplugin-auto-import/vite';
import Components from 'unplugin-vue-components/vite';
import { AntDesignVueResolver } from 'unplugin-vue-components/resolvers';
import { resolve } from 'path'; // import basicSsl from '@vitejs/plugin-basic-ssl';

/** 与主应用 registerMicroApps 中的 name 保持一致 */
const QIANKUN_APP_NAME = 'vue app';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // 加载环境变量
  const env = loadEnv(mode, process.cwd(), '');
  const base = env.VITE_PUBLIC_PATH;

  return {
    base,
    plugins: [
      vue(),
      qiankun(QIANKUN_APP_NAME, { useDevMode: true }),
      VueDevTools(),
      visualizer({
        open: false,
        filename: 'dist/stats.html',
        gzipSize: true,
        brotliSize: true,
      }),
      AutoImport({
        imports: ['vue', 'vue-router', 'pinia'],
        dts: 'auto-imports.d.ts',
        eslintrc: {
          enabled: true,
        },
      }),
      Components({
        resolvers: [
          AntDesignVueResolver({
            importStyle: false, // 不自动导入样式，因为已经在 main.ts 中全局导入
          }),
        ],
        dts: 'components.d.ts',
      }),
    ],
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src'),
      },
    },
    css: {
      preprocessorOptions: {
        less: {
          javascriptEnabled: true,
          modifyVars: {
            // 主色调
            '@primary-color': '#2a65ff',
            '@primary-color-hover': '#407cff',
            '@primary-color-active': '#1c4ed8',
            '@primary-color-outline': '#2a65ff20',

            // 功能色
            '@success-color': '#52c41a',
            '@warning-color': '#faad14',
            '@error-color': '#f5222d',
            '@info-color': '#2a65ff',
          },
        },
      },
    },
    server: {
      proxy: {
        // 配置代理规则
        '/hr-agent-api': {
          target: env.VITE_API_BASE_URL, // 从环境变量读取后端服务地址，添加默认值
          changeOrigin: true, // 允许跨域
        },
      },
    },
  };
});
