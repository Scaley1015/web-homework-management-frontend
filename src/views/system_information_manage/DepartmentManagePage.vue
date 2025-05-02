<template>
  <div class="table-container">
    <!--  操作工具栏  -->
    <div class="table-tools">
      <el-button type="primary" :icon="Plus" @click="addDepart">新增部门</el-button>
    </div>

    <!--  表格  -->
    <el-table :data="tableData" class="center-table" border style="width: 100%">
      <el-table-column fixed="left" type="index" :index="1" label="序号" width="60" header-align="center" align="center"/>
      <el-table-column prop="name" label="部门名称" width="250" header-align="center" align="center"/>
      <el-table-column prop="time" label="最后操作时间" width="300" header-align="center" align="center"/>
      <el-table-column fixed="right" label="操作" min-width="150" header-align="center" align="center">
        <template #default="scope">
          <el-button type="primary" size="small" plain @click="editClick(scope.$index)">编辑</el-button>
          <el-button color="#f00" type="primary" size="small" plain @click="deleteClick(scope.$index)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>
  
<script setup>
import { ElMessage, ElMessageBox } from 'element-plus'
import { ref } from 'vue'
import {
  Plus
} from '@element-plus/icons-vue'

const editClick = (index) => {
  const currentIndex = index;
  ElMessageBox.prompt('请输入编辑部门名称(2-10个字符)', '编辑部门', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputPattern: /^.{2,10}$/,
    inputErrorMessage: '请输入2-10个字符'
  })
  .then(({value}) => {
    tableData.value.splice(currentIndex, 1, {
      ...tableData.value[currentIndex],
      name: value,
      time: formatTime(new Date())
    });
    ElMessage({
      type: 'success',
      message: '编辑成功'
    })
  })
  .catch(() => {
    ElMessage({
      type: 'info',
      message: '已取消编辑操作'
    })
  })
  console.log('编辑')
}

const deleteClick = (index) => {
  const currentIndex = index;
  ElMessageBox.confirm('您确定要删除该部门吗？', '删除部门',{
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
  .then(() => {
    tableData.value.splice(currentIndex, 1)
    ElMessage({
      type: 'success',
      message: '删除成功'
    })
  })
  .catch(() => {
    ElMessage({
      type: 'info',
      message: '已取消删除操作'
    })
  })
  console.log('删除')
}

const addDepart = () => {
  ElMessageBox.prompt('请输入新增部门名称(2-10个字符)', '新增部门', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputPattern: /^.{2,10}$/,
    inputErrorMessage: '请输入2-10个字符'
  })
  .then(({value}) => {
    const newItem = {
      name: value,
      time: formatTime(new Date()),
    }
    tableData.value.push(newItem)
    ElMessage({
      type: 'success',
      message: `新增部门成功`
    })
  })
  .catch(() => {
    ElMessage({
      type: 'info',
      message: '已取消新增部门操作'
    })
  })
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

// 获取时间函数
function formatTime(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  const seconds = String(date.getSeconds()).padStart(2, '0')
  
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
}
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