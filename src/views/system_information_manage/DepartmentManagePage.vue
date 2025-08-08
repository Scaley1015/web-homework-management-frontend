<template>
  <div class="table-container">
    <!--  操作工具栏  -->
    <div class="table-tools">
      <el-button type="primary" :icon="Plus" @click="handleCreateDepart">新增部门</el-button>
    </div>

    <!--  表格  -->
    <el-table 
      :data="departmentData" 
      row-key="id"
      v-loading="loading"
      class="center-table" 
      border style="width: 100%"
    >
      <el-table-column fixed="left" type="index" :index="1" label="序号" width="60" header-align="center" align="center"/>
      <el-table-column prop="name" label="部门名称" width="250" header-align="center" align="center"/>
      <el-table-column prop="time" label="最后操作时间" width="300" header-align="center" align="center"/>
      <el-table-column fixed="right" label="操作" min-width="150" header-align="center" align="center">
        <template #default="scope">
          <el-button type="primary" size="small" plain @click="handleChangeDepart(scope.row)">编辑</el-button>
          <el-button color="#f00" type="primary" size="small" plain @click="handleDeleteDepart(scope.row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>
  
<script setup>
import { ElMessage, ElMessageBox } from 'element-plus'
import { ref } from 'vue'
import departmentApi from '@/api/department.js'
import {
  Plus
} from '@element-plus/icons-vue'

const departmentData = ref([])
const loading = ref(false)
const allDepartment = ref([])

// 处理更新部门操作
const handleChangeDepart = (rowData) => {
  ElMessageBox.prompt('请输入部门名称', '编辑部门', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputValidator: (value) => {
      try {
        if (!value) {
          return '输入不能为空'
        }
        if (value.length < 2 || value.length > 10) {
          return '请输入2-10个字符'
        }
        const exists = allDepartment.value.some(department => department.name === value);
        if (exists) {
          return '该部门已存在，请重新输入'
        }
        return true
      } catch {
        return false
      }
    }
  })
  .then(async ({value}) => {
    try {
      const newItem = rowData;
      newItem.name = value

      await departmentApi.updateDepartment(rowData.id, newItem)
  
      ElMessage.success('编辑部门信息成功')
      loadDepartmentData()
    } 
    catch (error) {
      if (error?.errors) {
        ElMessage.error(error.message)
      }
    }
    console.log('编辑部门成功')
  })
  .catch(() => {
    ElMessage({
      type: 'info',
      message: '已取消编辑操作'
    })
  })
  console.log('编辑')
}

// 删除部门
const handleDeleteDepart = (id) => {
  ElMessageBox.confirm('您确定要删除该部门吗？', '删除部门',{
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
  .then(async () => {
    loading.value = true
    try {
      await departmentApi.deleteDepartment(id)
      ElMessage.success('删除成功')
      loadDepartmentData();
    }
    catch (error) {
      ElMessage.error('删除失败: ' + error.message)
    }
    finally {
      loading.value = false
    }
  })
  .catch(() => {
    ElMessage({
      type: 'info',
      message: '已取消删除操作'
    })
  })
  console.log('删除')
}

// 处理新增部门操作
const handleCreateDepart = async () => {
  allDepartment.value = await departmentApi.getAllDepartment()
  ElMessageBox.prompt('请输入新增部门名称', '新增部门', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputValidator: (value) => {
      try {
        if (!value) {
          return '输入不能为空'
        }
        if (value.length < 2 || value.length > 10) {
          return '请输入2-10个字符'
        }
        const exists = allDepartment.value.some(department => department.name === value);
        if (exists) {
          return '该部门已存在，请重新输入'
        }
        return true
      } catch {
        return false
      }
    }
  })
  .then(async ({value}) => {
    try {
      const newItem = {
        name: value,
        time: null,
      }

      await departmentApi.createDepartment(newItem)
  
      ElMessage.success('新增部门成功')
      loadDepartmentData()
    } 
    catch (error) {
      if (error?.errors) {
        ElMessage.error(error.message)
      }
    }
    console.log('新增部门成功')
  })
  .catch(() => {
    ElMessage({
      type: 'info',
      message: '已取消新增部门操作'
    })
  })
}

// 加载数据
const loadDepartmentData = async () => {
  try {
    loading.value = true
    
    const response = await departmentApi.getAllDepartment()
  
    // 对数据进行时间倒序排序
    departmentData.value = (response.data || response).sort((a, b) => {
      return new Date(b.time) - new Date(a.time)
    })
  
    return departmentData.value
  }
  catch (error) {
    ElMessage.error('获取部门数据失败: ' + (error.response?.data?.message || error.message))
  } 
  finally {
    loading.value = false
  }
};

// 异步加载部门数据
setTimeout(() => {
  loadDepartmentData();
}, 500)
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