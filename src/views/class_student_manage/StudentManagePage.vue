<template>
  <div class="table-container">
    <!--  操作工具栏  -->
    <div class="table-tools">
      <el-button type="primary" :icon="Search" @click="handleSearchTable">查询学员</el-button>
      <el-button type="primary" :icon="Plus" @click="handleCreateStudent">新增学员</el-button>
      <el-button type="danger" :disabled="selectedRows.length === 0" :icon="Minus" @click="handleDeleteStudents">批量删除 ({{ selectedRows.length }})</el-button>
    </div>
    
    <!--  表格  -->
    <el-table 
      ref="multipleTableRef"
      :data="studentData.slice((currentPage - 1) * pageSize, currentPage * pageSize)" 
      @selection-change="handleSelectionChange"
      row-key="id"
      v-loading="loading"
      class="center-table" 
      border style="width: 100%"
    >
      <el-table-column fixed="left" type="selection" reserve-selection width="40" header-align="center" align="center"/>
      <el-table-column fixed="left" type="index" :index="(currentPage - 1) * pageSize + 1" label="序号" width="60" header-align="center" align="center" />
      <el-table-column prop="name" label="姓名" width="80" header-align="center" align="center"/>
      <el-table-column prop="studentId" label="学号" width="100" header-align="center" align="center"/>
      <el-table-column prop="className" label="班级" width="140" header-align="center" align="center"/>
      <el-table-column prop="gender" label="性别" width="60" header-align="center" align="center">
        <template #default="{ row }">
          {{ genderMap[row.gender] || row.gender }}
        </template>
      </el-table-column>
      <el-table-column prop="phoneNumber" label="手机号码" width="105" header-align="center" align="center"/>
      <el-table-column prop="level" label="最高学历" width="90" header-align="center" align="center">
        <template #default="{ row }">
          {{ levelMap[row.level] || row.level }}
        </template>
      </el-table-column>
      <el-table-column prop="punishTimes" label="违纪次数" width="90" header-align="center" align="center"/>
      <el-table-column prop="punishPoints" label="违纪扣分" width="90" header-align="center" align="center"/>
      <el-table-column prop="time" label="最后操作时间" width="180" header-align="center" align="center"/>
      <el-table-column fixed="right" label="操作" min-width="200" header-align="center" align="center">
        <template #default="scope">
          <el-button type="primary" size="small" plain @click="handleChangeStudent(scope.row)">编辑</el-button>
          <el-button color="#FFAA33" type="primary" size="small" plain @click="handlePunishStudent(scope.row)">违纪</el-button>
          <el-button color="#f00" type="primary" size="small" plain @click="handleDeleteStudent(scope.row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <!--  分页  -->
    <el-pagination background
      class="pagination-bottom"
      layout="prev, next, pager, jumper, total, ->"
      size="default"
      :total="studentData.length"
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
import StudentForm from '@/components/student/StudentForm.vue'
import StudentSearchForm from '@/components/student/StudentSearchForm.vue'
import studentApi from '@/api/student.js'
import { genderMap, levelMap } from '@/utils/dictionary'
import {
  Plus,
  Minus,
  Search
} from '@element-plus/icons-vue'
  
const currentPage = ref(1)
const pageSize = ref(10)
const multipleTableRef = ref()
const selectedRows = ref([])
const studentData = ref([])
const loading = ref(false)
  
// 按照formData来查询表格
const searchStudentData = async (formData) => {
  try {
    const originalStudentArray = await loadStudentData();
    
    const filteredStudent = originalStudentArray.filter(student => {
      const nameMatch = formData.name ? student.name.toLowerCase().includes(formData.name.toLowerCase()) : true;
      const studentIdMatch = formData.studentId ? student.studentId.toLowerCase().includes(formData.studentId.toLowerCase()) : true;
      const classNameMatch = formData.className ? student.className === formData.className : true;
      const levelMatch = formData.level ? student.level === formData.level : true;
        
      return nameMatch && studentIdMatch && classNameMatch && levelMatch;
    });
    studentData.value = filteredStudent;
    console.log('筛选成功，结果:', studentData.value);
  } 
  catch (error) {
    console.error('筛选失败:', error);
    ElMessage.error('筛选失败');
  }
}

// 查询学员
const handleSearchTable = () => {
  const studentSearchFormDataRef = ref(null);
    
  const FormComponent = defineComponent({
    setup() {
      return () => h(StudentSearchForm, {
        ref: studentSearchFormDataRef,
      });
    }
  });

  ElMessageBox({
    title: '查询学员',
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
          if (!studentSearchFormDataRef.value) {
            throw new Error('表单未初始化')
          }
  
          await studentSearchFormDataRef.value.validate()
          const formData = studentSearchFormDataRef.value.getStudentSearchFormData()
            
          console.log('查询:', formData)
          searchStudentData(formData)
  
          ElMessage.success('查询学员成功')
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

// 处理更新学员操作
const handleChangeStudent = (rowData) => {
  const studentFormDataRef = ref(null);
    
  const FormComponent = defineComponent({
    setup() {
      return () => h(StudentForm, {
        ref: studentFormDataRef,
        initialData: rowData
      });
    }
  });

  ElMessageBox({
    title: '编辑学员',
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
          if (!studentFormDataRef.value) {
            throw new Error('表单未初始化')
          }
  
          await studentFormDataRef.value.validate()
          const formData = studentFormDataRef.value.getStudentFormData()
          await studentApi.updateStudent(rowData.id, formData)
  
          ElMessage.success('编辑学员信息成功')
          loadStudentData()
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

// 处理违纪操作
const handlePunishStudent = (rowData) => {
  ElMessageBox.prompt('请输入违纪扣分', '学员违纪处理', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputPattern: /^\d*$/, // 只允许数字
    inputErrorMessage: '只能输入数字', 
    inputValidator: (value) => {
      if (value === '') {
        return '不能为空'
      }
      return true
    }
  })
  .then( async ({value}) => {
    try {
      const newItem = rowData;
      newItem.punishTimes = newItem.punishTimes + 1
      newItem.punishPoints = Number(newItem.punishPoints) + Number(value),

      await studentApi.updateStudent(rowData.id, newItem)
  
      ElMessage.success('学员违纪处理成功')
      loadStudentData()
    } 
    catch (error) {
      if (error?.errors) {
        ElMessage.error(error.message)
      }
    }
    console.log('违纪处理成功')
  })
  .catch(() => {
    ElMessage({
      type: 'info',
      message: '已取消违纪操作'
    })
  })
  console.log('违纪')
}

// 删除学员
const handleDeleteStudent = (id) => {
  ElMessageBox.confirm('您确定要删除该学员吗？', '删除学员',{
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
  .then(async () => {
    loading.value = true
    try {
      await studentApi.deleteStudent(id)
      ElMessage.success('删除成功')
      loadStudentData();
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
  
// 批量删除学员
const handleDeleteStudents = () => {
  if (selectedRows.value.length === 0) return
  
  ElMessageBox.confirm('您确定要批量删除这些学员吗？', '批量删除学员',{
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
  .then(async () => {
    loading.value = true
    try {
      const selectedIds = selectedRows.value.map(item => item.id)
      await studentApi.batchDeleteStudent(selectedIds)
      multipleTableRef.value.clearSelection()
      selectedRows.value = []
      ElMessage({
        type: 'success',
        message: `批量删除${selectedIds.length}名学员成功`
      })
      loadStudentData();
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
  
// 处理新增学员操作
const handleCreateStudent = () => {
  const studentFormDataRef = ref(null);
  
  const FormComponent = defineComponent({
    setup() {
      return () => h(StudentForm, {
        ref: studentFormDataRef
      });
    }
  });

  ElMessageBox({
    title: '新增学员',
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
          if (!studentFormDataRef.value) {
            throw new Error('表单未初始化')
          }

          await studentFormDataRef.value.validate()
          const formData = studentFormDataRef.value.getStudentFormData()
          console.log(`xinzeng${formData}`)
          await studentApi.createStudent(formData)
  
          ElMessage.success('新增学员成功')
          loadStudentData()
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
const loadStudentData = async () => {
  try {
    loading.value = true
    
    const response = await studentApi.getAllStudent()
  
    // 对数据进行时间倒序排序
    studentData.value = (response.data || response).sort((a, b) => {
      return new Date(b.time) - new Date(a.time)
    })
  
    return studentData.value
  }
  catch (error) {
    ElMessage.error('获取员工数据失败: ' + (error.response?.data?.message || error.message))
  } 
  finally {
    loading.value = false
  }
};
  
// 异步加载学员数据
setTimeout(() => {
  loadStudentData();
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