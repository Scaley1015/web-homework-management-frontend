<template>
  <div class="table-container">
    <!--  操作工具栏  -->
    <div class="table-tools">
      <el-button type="primary" :icon="Plus" @click="addDepart">新增部门</el-button>
    </div>

    <!--  表格  -->
    <el-table :data="tableData" class="center-table" border style="width: 100%">
      <el-table-column fixed="left" type="index" label="序号" width="60" :index="index" header-align="center" align="center"/>
      <el-table-column prop="name" label="部门名称" width="250" header-align="center" align="center"/>
      <el-table-column prop="time" label="最后操作时间" width="300" header-align="center" align="center"/>
      <el-table-column fixed="right" label="操作" min-width="150" header-align="center" align="center">
        <template #default>
          <el-button type="primary" size="small" plain @click="editClick">编辑</el-button>
          <el-button color="#f00" type="primary" size="small" plain @click="deleteClick">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>
  
<script setup>
import { ref } from 'vue'
import {
  Plus
} from '@element-plus/icons-vue'

const editClick = () => {
  console.log('编辑')
}

const deleteClick = () => {
  console.log('删除')
}

const addDepart = () => {
  const newItem = {
    name: '新部门',
    time: '2022-12-11 22:30:09',
  }
  tableData.value.push(newItem)
}

const tableData = ref([
  {
    name: '学工部',
    time: '2022-12-11 22:30:09',
  },
  {
    name: '教研部',
    time: '2022-12-11 22:30:09',
  },
  {
    name: '咨询部',
    time: '2022-12-11 22:30:09',
  },
  {
    name: '就业部',
    time: '2022-12-11 22:30:09',
  },
  {
    name: '人事部',
    time: '2022-12-11 22:30:09',
  },
  {
    name: '人事部',
    time: '2022-12-11 22:30:09',
  }
])
</script>

<style scoped>
.table-container {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  padding: 20px;
  width: 100%;
}

.center-table {
  margin: 0 auto;
  overflow-x: auto;
  overflow-y: auto;
}

.table-tools {
  margin-bottom: 15px;
  display: flex;
  justify-content: flex-end;
}
</style>