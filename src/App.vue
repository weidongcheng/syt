<template>
  <div class="container">
    <!-- 顶部全局组件 -->
    <HospitalTop />
    <!-- 展示路由组件区域 -->
    <div class="content">
      <!-- 展示路由组件区域 -->
      <router-view></router-view>
    </div>
    <HospitalBottom />
  </div>
</template>

<script setup lang="ts" name="App">
import request from "@/utils/request";
import { onMounted } from "vue";

onMounted(() => {
  request.get("/hosp/hospital/1/10").then((res) => {
    
  });
});
</script>

<style scoped lang="scss">
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  .content {
    margin-top: 70px;
    width: 1200px;
    min-height: 700px;
  }
}
</style>
