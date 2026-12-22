// vu3框架提供的createApp方法，可以用来创建应用实例方法
import { createApp } from "vue";
// 引入根组件
import App from "@/App.vue";
// 利用createApp方法创建应用实例并
const app = createApp(App);
// 挂载
app.mount("#app");
