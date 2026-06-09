import { defineConfig } from '#q-app/wrappers';

export default defineConfig((/* ctx */) => {
  return {
    boot: ['axios'],

    css: ['app.scss'],

    extras: ['roboto-font', 'material-icons'],

    build: {
      target: { browser: ['es2022', 'firefox115', 'chrome115', 'safari14'] },
      vueRouterMode: 'history',
      typescript: { strict: false, vueShim: true },
      // อ่าน base URL ของ API จาก .env (ดู .env.example)
      env: {
        API_URL: process.env.API_URL || 'http://localhost:3000/api',
      },
    },

    devServer: {
      open: true,
      port: 9000,
    },

    framework: {
      config: {
        brand: {
          primary: '#5c9645',
          secondary: '#9a6a3a',
          accent: '#3f8fb0',
          dark: '#2c2a22',
          positive: '#4f9d56',
          negative: '#c0492f',
          info: '#3f8fb0',
          warning: '#d9a441',
        },
      },
      plugins: ['Notify', 'Loading'],
    },

    animations: [],
  };
});
