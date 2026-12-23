// vu3框架提供的createApp方法，可以用来创建应用实例方法
import { createApp } from "vue";
// 引入清除默认样式
import "@/style/reset.scss";
//引入element-plus插件
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
//引入国际化语言
import zhCn from "element-plus/es/locale/lang/zh-cn";
// 引入根组件
import App from "@/App.vue";

// 引入全局组件--顶部、底部都是全局组件
import HospitalTop from "@/components/hospital_top/index.vue";
import HospitalBottom from "@/components/hospital_bottom/index.vue";
// 引入vue-router核心插件
import router from "@/router";

// 利用createApp方法创建应用实例并
const app = createApp(App);

// 注册全局组件
app.component("HospitalTop", HospitalTop);
app.component("HospitalBottom", HospitalBottom);
// 安装vue-router
app.use(router);
// 安装element-plus插件并配置国际化文件
app.use(ElementPlus, {
  locale: zhCn,
});
// 挂载
app.mount("#app");
