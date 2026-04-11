import { defineConfig } from '@vben/vite-config';

export default defineConfig(async () => {
  return {
    application: {},
    vite: {
      server: {
        allowedHosts: true,
        proxy: {
          '/admin-api': {
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\/admin-api/, '/admin-api'),
            // 开发环境代理到远端网关，与 VITE_BASE_URL 保持一致
            // 本地联调时改为：target: 'http://localhost:48080'
            target: 'https://gateway-in.dev.rosino.com/dev/biz-mit-gw',
            ws: true,
          },
        },
      },
    },
  };
});
