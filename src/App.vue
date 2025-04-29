<template>
  <div class="app-container">
    <!--  侧边栏  -->
    <div class="sidebar">
      <Sidebar />
    </div>

    <!--  右侧主内容区  -->
    <div class="main-container">
      <!--  顶部导航栏  -->
      <div class="top-navbar">
        <TopNavbar />
      </div>
      
      <!--  页面内容区  -->
      <div class="content-view">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup>
import Sidebar from './components/TheSidebar.vue'
import TopNavbar from './components/TopNavbar.vue'
</script>

<style scoped>
.app-container {
  display: flex;
  height: 100vh;
  overflow: hidden;
  background: #f5f7fa;
}

.sidebar {
  width: 220px;
  min-height: 100vh;
  position: fixed;
  left: 0;
  top: 0;
  background: #304156;
  z-index: 1000;
  flex-shrink: 0;
}

/* 主内容区 */
.main-container {
  display: flex;
  flex: 1;
  margin-left: 220px;
  flex-direction: column;
  overflow: hidden;
  min-height: 100vh;
  min-width: 0;
}

/* 顶部导航栏 */
.top-navbar {
  position: fixed;
  top: 0;
  left: 220px;
  right: 0;
  height: 56px;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  z-index: 1000;
}

/* 内容区域 */
.content-view {
  margin-top: 56px;
  flex: 1;
  padding: 20px;
  overflow-y: auto;
}
</style>