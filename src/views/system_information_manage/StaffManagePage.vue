<template>
  <div class="table-container">
    <!--  操作工具栏  -->
    <div class="table-tools">
      <el-button type="primary" :icon="Plus" @click="handleCreateStaff">新增员工</el-button>
      <el-button type="danger" :disabled="selectedRows.length === 0" :icon="Minus" @click="handleDeleteStaffs">批量删除 ({{ selectedRows.length }})</el-button>
    </div>
  
    <!--  表格  -->
    <el-table 
      ref="multipleTableRef"
      :data="staffData.slice((currentPage - 1) * pageSize, currentPage * pageSize)" 
      @selection-change="handleSelectionChange"
      row-key="id"
      v-loading="loading"
      class="center-table" 
      border style="width: 100%"
    >
      <el-table-column fixed="left" type="selection" reserve-selection width="40" header-align="center" align="center"/>
      <el-table-column fixed="left" type="index" :index="(currentPage - 1) * pageSize + 1" label="序号" width="60" header-align="center" align="center" />
      <el-table-column label="头像" width="70"  header-align="center" align="center">
        <template #default="{ row }">
          <el-avatar v-if="row" :size="35" :src="row.avatar || defaultAvatar">
            {{ row.name?.charAt(0) || '' }}
          </el-avatar>
      </template>
      </el-table-column>
      <el-table-column prop="name" label="姓名" width="100" header-align="center" align="center"/>
      <el-table-column prop="gender" label="性别" width="60" header-align="center" align="center"/>
      <el-table-column prop="profession" label="职位" width="100" header-align="center" align="center"/>
      <el-table-column prop="date" label="入职日期" width="100" header-align="center" align="center"/>
      <el-table-column prop="time" label="最后操作时间" width="200" header-align="center" align="center"/>
      <el-table-column fixed="right" label="操作" min-width="150" header-align="center" align="center">
        <template #default="scope">
          <el-button type="primary" size="small" plain @click="handleChangeStaff(scope.row.id)">编辑</el-button>
          <el-button color="#f00" type="primary" size="small" plain @click="handleDeleteStaff(scope.row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <!--  分页  -->
    <el-pagination background
      class="pagination-bottom"
      layout="prev, next, pager, jumper, total, ->"
      size="default"
      :total="staffData.length"
      @current-change="handleCurrentChange"
      :current-page="currentPage"
      :page-size="pageSize"
      style="text-align: center">
    </el-pagination>
  </div>
</template>
    
<script setup>
import { ElMessage, ElMessageBox } from 'element-plus'
import { ref, reactive, h } from 'vue'
import defaultAvatar from '@/assets/logo.png'
import StaffForm from '@/components/StaffForm.vue'
import staffApi from '@/api/staff.js';
import {
  Plus,
  Minus
} from '@element-plus/icons-vue'

const currentPage = ref(1)
const pageSize = ref(10)
const multipleTableRef = ref()
const selectedRows = ref([])
const staffData = ref([])
const loading = ref(false)
const staffFormDataRef = ref(null)

// 示例staff数据
const staff = reactive({
  id: '',
  username: '',
  password: '123456',
  avatar: '',
  name: '',
  gender: '',
  profession: '',
  date: '',
  depart: '',
  time: '',
})
  
const handleChangeStaff = () => {
  ElMessageBox({
    title: '编辑员工',
    message: h(StaffForm, {
      ref: staffFormDataRef,
      initialData: staff // 传递初始数据
    }),
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    // 关闭前验证
    beforeClose: async (action, instance, done) => {
      instance.confirmButtonLoading = true
      if (action === 'confirm') {
        try {
          // 验证表单
          await staffFormDataRef.value.validate()
          // const formData = staffFormDataRef.value.getStaffFormData()
          
          // 这里调用API提交表单
          // await staffApi.createStaff(formData)
          
          ElMessage.success('编辑员工成功')
          done()
        } 
        catch (error) {
          // 验证失败或API错误
          if (error?.errors) {
            // 表单验证错误
            return
          }
          ElMessage.error(error.message)
        }
        finally {
          instance.confirmButtonLoading = false
          staffFormDataRef.value?.resetForm()
        }
      } 
      else {
        done() // 直接关闭
      }
    }
  })
  .then(() => {
    // 用户点击了确认且验证通过
    console.log('编辑成功')
  })
  .catch(() => {
    ElMessage({
      type: 'info',
      message: '已取消编辑操作'
    })
  })
  console.log('编辑')
}

// 删除员工
const handleDeleteStaff = (id) => {
  ElMessageBox.confirm('您确定要删除该员工吗？', '删除员工',{
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
  .then(async () => {
    loading.value = true
    try {
      await staffApi.deleteStaff(id)
      ElMessage.success('删除成功')
      loadStaffData();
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

// 批量删除员工
const handleDeleteStaffs = () => {
  if (selectedRows.value.length === 0) return

  ElMessageBox.confirm('您确定要批量删除这些员工吗？', '批量删除员工',{
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
  .then(async () => {
    loading.value = true
    try {
      const selectedIds = selectedRows.value.map(item => item.id)
      await staffApi.batchDeleteStaff(selectedIds)
      multipleTableRef.value.clearSelection()
      selectedRows.value = []
      ElMessage({
        type: 'success',
        message: `批量删除${selectedIds.length}名员工成功`
      })
      loadStaffData();
    }
    catch(error) {
      ElMessage.error('批量删除失败: ' + error.message)
    }
    finally {
      loading.value = false
    }
  })
  .catch(() => {
    ElMessage({
      type: 'info',
      message: '已取消批量删除操作'
    })
  })
  console.log('批量删除')
}

// 处理新增员工操作
const handleCreateStaff = () => {
  ElMessageBox({
    title: '新增员工',
    message: h(StaffForm, {
      ref: staffFormDataRef
    }),
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    // 关闭前验证
    beforeClose: async (action, instance, done) => {
      if (action === 'confirm') {
        try {
          // 验证表单
          await staffFormDataRef.value.validate()
          const formData = staffFormDataRef.value.getStaffFormData()
          
          // 这里调用API提交表单
          await staffApi.createStaff(formData)
          
          ElMessage.success('新增员工成功')
          done()
        } 
        catch (error) {
          // 验证失败或API错误
          if (error?.errors) {
            // 表单验证错误
            return
          }
          ElMessage.error(error.message)
        }
      } 
      else {
        done() // 直接关闭
      }
    }
  })
  .then(() => {
    // 用户点击了确认且验证通过
    console.log('新增成功')
  })
  .catch(() => {
    ElMessage({
      type: 'info',
      message: '已取消新增操作'
    })
  })
  console.log('新增')
}

// 加载数据
const loadStaffData = async () => {
  try {
    loading.value = true
    
    const response = await staffApi.getAllStaff()
    staffData.value = response.data || response
  }
  catch (error) {
    ElMessage.error('获取员工数据失败: ' + (error.response?.data?.message || error.message))
  } 
  finally {
    loading.value = false
  }
};

// 异步加载员工数据
setTimeout(() => {
  loadStaffData();
}, 500)

// 以下为固定函数
const handleCurrentChange = (val) => {
  currentPage.value = val;
}

const handleSelectionChange = (val) => {
  selectedRows.value = val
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

.pagination-bottom {
   margin-top: 10px;
}
</style>