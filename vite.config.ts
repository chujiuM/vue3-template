import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
// import VueDevTools from 'vite-plugin-vue-devtools';
import { visualizer } from 'rollup-plugin-visualizer';
import AutoImport from 'unplugin-auto-import/vite';
import Components from 'unplugin-vue-components/vite';
import { AntDesignVueResolver } from 'unplugin-vue-components/resolvers';
import { resolve } from 'path'; // import basicSsl from '@vitejs/plugin-basic-ssl';
import { AntDesignXVueResolver } from 'ant-design-x-vue/resolver';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // 加载环境变量
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [
      vue(),
      // VueDevTools(),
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
        vueTemplate: true, // 支持在 Vue 模板中自动导入
      }),
      Components({
        resolvers: [
          AntDesignVueResolver({
            importStyle: false, // 不自动导入样式，因为已经在 main.ts 中全局导入
            resolveIcons: true, // 自动导入图标
          }),
          AntDesignXVueResolver(),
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
      sourcemap: true,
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
