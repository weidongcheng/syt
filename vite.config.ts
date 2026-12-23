import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

// 引入node提供内置模块path:可以获取绝对路径

import path from "path";

export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
  plugins: [vue()],
  //src文件夹配置别名
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
    },
  },
  //配置代理跨域
  server: {
    proxy: {
      // 使用 proxy 实例
      "/api": {
        target: "http://syt.atguigu.com",
        changeOrigin: true,
      },
    },
  },
});
