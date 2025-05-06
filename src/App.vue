<template>
  <div class="app-container"  v-if="!$route.meta.guestOnly">
    <!--  侧边栏  -->
    <div class="sidebar" v-if="authStore.isAuthenticated">
      <Sidebar />
    </div>

    <!--  右侧主内容区  -->
    <div class="main-container">
      <!--  顶部导航栏  -->
      <div class="top-navbar" v-if="authStore.isAuthenticated">
        <TopNavbar />
      </div>
      
      <!--  页面内容区  -->
      <div class="content-view">
        <router-view />
      </div>
    </div>
  </div>
  
  <router-view v-else />
</template>

<script setup>
import Sidebar from './components/TheSidebar.vue'
import TopNavbar from './components/TopNavbar.vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
</script>

<style scoped>
*{
  max-height: 100%;
  box-sizing: border-box;
}

html, body {
  margin: 0;
  padding: 0;
}

.app-container {
  display: flex;
  height: 97.1vh;
  overflow: hidden;
  background: #f5f7fa;
}

.sidebar {
  width: 220px;
  min-height: 100%;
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
  overflow: hidden !important;
  min-height: 100%;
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
  overflow: auto;
}
</style>