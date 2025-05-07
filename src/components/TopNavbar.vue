<template>
  <div class="top-navbar">
    <!-- 左侧标题 -->
    <div class="navbar-left">
      <el-breadcrumb separator="/">
        <el-breadcrumb-item :to="{ path: '/' }">培训管理系统</el-breadcrumb-item>
        <el-breadcrumb-item>{{ currentRouteTitle }}</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    
    <!-- 右侧用户菜单 -->
    <div class="navbar-right">
      <el-dropdown class="user-dropdown" trigger="hover" @command="handleCommand">
        <div class="user-info">
          <el-avatar :size="32" :src="authStore.avatar" v-if="authStore.isAuthenticated"/>
          <el-avatar :size="32" :src="userAvatar" v-else/>
          <span class="user-name" v-if="authStore.isAuthenticated">
            {{ authStore.username }}
          </span>
          <span class="user-name" v-else>{{ userName }}</span>
          <el-icon><arrow-down /></el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="profile">
              <el-icon><user /></el-icon>
              <span>个人资料</span>
            </el-dropdown-item>
            <el-dropdown-item command="changePassword">
              <el-icon><edit /></el-icon>
              <span>修改密码</span>
            </el-dropdown-item>
            <el-dropdown-item divided command="logout">
              <el-icon><switch-button /></el-icon>
              <span>退出登录</span>
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>
  
<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  User,
  Edit,
  SwitchButton,
  ArrowDown
} from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const route = useRoute()
const router = useRouter()

const userName = ref('管理员')
const userAvatar = ref('https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png')

const routeTitles = {
  '/': '首页',
  '/class-student/class': '班级学员管理 / 班级管理',
  '/class-student/student': '班级学员管理 / 学员管理',
  '/system-information/department': '系统信息管理 / 部门管理',
  '/system-information/staff': '系统信息管理 / 员工管理',
  '/data-statistics/staff-information': '数据统计管理 / 员工信息管理'
}

const currentRouteTitle = computed(() => {
  return routeTitles[route.path] || '未知页面'
})

const handleCommand = (command) => {
  switch (command) {
    case 'profile':
      break
    case 'changePassword':
      openChangePasswordPage()
      break
    case 'logout':
      logout()
      break
  }
}
  
const openChangePasswordPage = () => {
  router.push('/change-password')
  console.log('打开修改密码界面')
}

const logout = () => {
  authStore.logout()
  console.log('执行退出登录')
}
</script>
  
<style scoped>
.top-navbar {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  background-color: #fff;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
  position: relative;
  z-index: 10;
}

.navbar-left {
  display: flex;
  align-items: center;
}

.page-title {
  margin-left: 16px;
  margin-bottom: 0;
  font-size: 20px;
}

.user-info {
  display: flex;
  align-items: center;
  cursor: pointer;
  padding: 0 8px;
}

.user-name {
  margin: 0 8px;
  font-size: 12px;
}

.el-dropdown-menu [class^=el-icon] {
  margin-right: 8px;
}

</style>