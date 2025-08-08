<template>
  <div class="sidebar-content">
    <el-menu
      :default-active="activeMenu"
      class="sidebar-menu"
      background-color="#304156"
      text-color="#bfcbd9"
      active-text-color="#409EFF"
      router
    >

      <div class="sidebar-header">
        <h3>培训管理系统</h3>
        <el-icon><Document /></el-icon>
      </div>
      
      <el-menu-item index="/">
        <el-icon><HomeFilled /></el-icon>
        <span>首页</span>
      </el-menu-item>
      
      <el-sub-menu index="1">
        <template #title>
          <el-icon><Tickets /></el-icon>
          <span>班级学员管理</span>
        </template>
        <el-menu-item index="/class-student/class">班级管理</el-menu-item>
        <el-menu-item index="/class-student/student">学员管理</el-menu-item>
      </el-sub-menu>
      
      <el-sub-menu index="2">
        <template #title>
          <el-icon><Setting /></el-icon>
          <span>系统信息管理</span>
        </template>
        <el-menu-item index="/system-information/department">部门管理</el-menu-item>
        <el-menu-item index="/system-information/staff">员工管理</el-menu-item>
      </el-sub-menu>

      <el-sub-menu index="3">
        <template #title>
          <el-icon><DataAnalysis /></el-icon>
          <span>数据统计管理</span>
        </template>
        <el-menu-item index="/data-statistics/staff-information">员工信息管理</el-menu-item>
      </el-sub-menu>
    </el-menu>
  </div>
</template>
  
<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import {
  HomeFilled,
  Document,
  Tickets,
  DataAnalysis,
  Setting
} from '@element-plus/icons-vue'

const route = useRoute()

const activeMenu = computed(() => route.path)

</script>
  
<style scoped>
.sidebar-menu {
  height: 100vh;
  border-right: none;
  overflow-y: auto;
  transition: width 0.3s;
}

.sidebar-menu:not(.el-menu--collapse) {
  width: 220px;
}

.sidebar-header {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  height: 25px;
  color: #fff;
  background-color: #263445;
  border-bottom: 1px solid #1f2d3d;
}

.sidebar-header h3 {
  margin: 0;
  font-size: 16px;
  white-space: nowrap;
}

.el-menu-item.is-active {
  background-color: #263445 !important;
}

.el-sub-menu .el-menu-item {
  min-width: auto !important;
}

</style>