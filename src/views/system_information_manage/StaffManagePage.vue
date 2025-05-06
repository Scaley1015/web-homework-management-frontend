<template>
  <div class="table-container">
    <!--  操作工具栏  -->
    <div class="table-tools">
      <el-button type="primary" :icon="Search" @click="handleSearchTable">查询员工</el-button>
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
      <el-table-column prop="gender" label="性别" width="60" header-align="center" align="center">
        <template #default="{ row }">
          {{ genderMap[row.gender] || row.gender }}
        </template>
      </el-table-column>
      <el-table-column prop="profession" label="职位" width="100" header-align="center" align="center">
        <template #default="{ row }">
          {{ professionMap[row.profession] || row.profession }}
        </template>
      </el-table-column>
      <el-table-column prop="date" label="入职日期" width="100" header-align="center" align="center"/>
      <el-table-column prop="time" label="最后操作时间" width="200" header-align="center" align="center"/>
      <el-table-column fixed="right" label="操作" min-width="150" header-align="center" align="center">
        <template #default="scope">
          <el-button type="primary" size="small" plain @click="handleChangeStaff(scope.row)">编辑</el-button>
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
import { defineComponent, ref, h } from 'vue'
import defaultAvatar from '@/assets/people.png'
import StaffForm from '@/components/staff/StaffForm.vue'
import StaffSearchForm from '@/components/staff/StaffSearchForm.vue'
import staffApi from '@/api/staff.js'
import { genderMap, professionMap } from '@/utils/dictionary'
import {
  Plus,
  Minus,
  Search
} from '@element-plus/icons-vue'

const currentPage = ref(1)
const pageSize = ref(10)
const multipleTableRef = ref()
const selectedRows = ref([])
const staffData = ref([])
const loading = ref(false)

// 按照formData来查询表格
const searchStaffData = async (formData) => {
  try {
    const originalStaffArray = await loadStaffData();
  
    const filteredStaff = originalStaffArray.filter(staff => {
      const nameMatch = formData.name ? staff.name.toLowerCase().includes(formData.name.toLowerCase()) : true;
      const genderMatch = formData.gender ? staff.gender === formData.gender : true;
      let dateMatch = true;
      if (formData.begin || formData.end) {
        const joinDate = new Date(staff.date);
        const beginDate = formData.begin ? new Date(formData.begin) : null;
        const endDate = formData.end ? new Date(formData.end) : null;
      
        if (beginDate && joinDate < beginDate) {
          dateMatch = false;
        }
        if (endDate && joinDate > endDate) {
          dateMatch = false;
        }
      }
      return nameMatch && genderMatch && dateMatch;
    });
    staffData.value = filteredStaff;
    console.log('筛选成功，结果:', staffData.value);
  } 
  catch (error) {
    console.error('筛选失败:', error);
    ElMessage.error('筛选失败');
  }
}

// 查询员工
const handleSearchTable = () => {
  const staffSearchFormDataRef = ref(null);
  
  const FormComponent = defineComponent({
    setup() {
      return () => h(StaffSearchForm, {
        ref: staffSearchFormDataRef,
      });
    }
  });

  ElMessageBox({
    title: '查询员工',
    message: h(FormComponent),
    showCancelButton: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    // 关闭前验证
    beforeClose: async (action, instance, done) => {
      if (action === 'confirm') {
        instance.confirmButtonLoading = true
        try {
          // 添加null检查
          if (!staffSearchFormDataRef.value) {
            throw new Error('表单未初始化')
          }

          await staffSearchFormDataRef.value.validate()
          const formData = staffSearchFormDataRef.value.getStaffSearchFormData()
          
          console.log('查询:', formData)
          searchStaffData(formData)

          ElMessage.success('查询员工成功')
          done()
        } 
        catch (error) {
          if (error?.errors) {
            ElMessage.error(error.message)
          }
          return
        }
        finally {
          instance.confirmButtonLoading = false
        }
      } 
      else {
        done()
      }
    }
  })
  .then(() => {
    console.log('查询成功')
  })
  .catch(() => {
    ElMessage({
      type: 'info',
      message: '已取消查询操作'
    })
  })
  console.log('查询')
}

// 处理更新员工操作
const handleChangeStaff = (rowData) => {
  const staffFormDataRef = ref(null);
  
  const FormComponent = defineComponent({
    setup() {
      return () => h(StaffForm, {
        ref: staffFormDataRef,
        initialData: rowData
      });
    }
  });

  ElMessageBox({
    title: '编辑员工',
    message: h(FormComponent),
    showCancelButton: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    // 关闭前验证
    beforeClose: async (action, instance, done) => {
      if (action === 'confirm') {
        instance.confirmButtonLoading = true
        try {
          // 添加null检查
          if (!staffFormDataRef.value) {
            throw new Error('表单未初始化')
          }

          await staffFormDataRef.value.validate()
          const formData = staffFormDataRef.value.getStaffFormData()
          await staffApi.updateStaff(rowData.id, formData)

          ElMessage.success('编辑员工信息成功')
          loadStaffData()
          done()
        } 
        catch (error) {
          if (error?.errors) {
            ElMessage.error(error.message)
          }
          return
        }
        finally {
          instance.confirmButtonLoading = false
        }
      } 
      else {
        done()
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
  const staffFormDataRef = ref(null);
  
  const FormComponent = defineComponent({
    setup() {
      return () => h(StaffForm, {
        ref: staffFormDataRef
      });
    }
  });

  ElMessageBox({
    title: '新增员工',
    message: h(FormComponent),
    showCancelButton: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    // 关闭前验证
    beforeClose: async (action, instance, done) => {
      if (action === 'confirm') {
        instance.confirmButtonLoading = true
        try {
          // 添加null检查
          if (!staffFormDataRef.value) {
            throw new Error('表单未初始化')
          }

          await staffFormDataRef.value.validate()
          const formData = staffFormDataRef.value.getStaffFormData()
          console.log(`新增${formData}`)

          await staffApi.createStaff(formData)

          ElMessage.success('新增员工成功')
          loadStaffData()
          done()
        } 
        catch (error) {
          if (error?.errors) {
            ElMessage.error(error.message)
          }
          return
        }
        finally {
          instance.confirmButtonLoading = false
        }
      } 
      else {
        done()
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

    // 对数据进行时间倒序排序
    staffData.value = (response.data || response).sort((a, b) => {
      return new Date(b.time) - new Date(a.time)
    })
    console.log('获取员工数据:', staffData)
    return staffData.value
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