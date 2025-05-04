<template>
  <div class="table-container">
    <!--  操作工具栏  -->
    <div class="table-tools">
      <el-button type="primary" :icon="Search" @click="handleSearchTable">查询班级</el-button>
      <el-button type="primary" :icon="Plus" @click="handleCreateClass">新增班级</el-button>
    </div>
    
    <!--  表格  -->
    <el-table 
      :data="classData.slice((currentPage - 1) * pageSize, currentPage * pageSize)" 
      row-key="id"
      v-loading="loading"
      class="center-table" 
      border style="width: 100%"
    >
      <el-table-column fixed="left" type="index" :index="(currentPage - 1) * pageSize + 1" label="序号" width="60" header-align="center" align="center" />
      <el-table-column prop="name" label="班级名称" width="130" header-align="center" align="center"/>
      <el-table-column prop="location" label="班级教室" width="90" header-align="center" align="center"/>
      <el-table-column prop="beginDate" label="开课时间" width="100" header-align="center" align="center"/>
      <el-table-column prop="endDate" label="结课时间" width="100" header-align="center" align="center"/>
      <el-table-column prop="headTeacher" label="班主任" width="90" header-align="center" align="center"/>
      <el-table-column prop="time" label="最后操作时间" width="150" header-align="center" align="center"/>
      <el-table-column fixed="right" label="操作" min-width="150" header-align="center" align="center">
        <template #default="scope">
          <el-button type="primary" size="small" plain @click="handleChangeClass(scope.row)">编辑</el-button>
          <el-button color="#f00" type="primary" size="small" plain @click="handleDeleteClass(scope.row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <!--  分页  -->
    <el-pagination background
      class="pagination-bottom"
      layout="prev, next, pager, jumper, total, ->"
      size="default"
      :total="classData.length"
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
import ClassForm from '@/components/class/ClassForm.vue'
import ClassSearchForm from '@/components/class/ClassSearchForm.vue'
import classApi from '@/api/class_name.js'
import {
  Plus,
  Search
} from '@element-plus/icons-vue'
 
const currentPage = ref(1)
const pageSize = ref(10)
const classData = ref([])
const loading = ref(false)

// 按照formData来查询表格
const searchClassData = async (formData) => {
  try {
    const originalClassArray = await loadClassData();
  
    const filteredClass = originalClassArray.filter(className => {
      const nameMatch = formData.name ? className.name.toLowerCase().includes(formData.name.toLowerCase()) : true;
      let dateMatch = true;
      if (formData.begin || formData.end) {
        const endClassDate = new Date(className.endDate);
        const beginDate = formData.begin ? new Date(formData.begin) : null;
        const endDate = formData.end ? new Date(formData.end) : null;
    
        if (beginDate && endClassDate < beginDate) {
          dateMatch = false;
        }
        if (endDate && endClassDate > endDate) {
          dateMatch = false;
        }
      }
      return nameMatch && dateMatch;
    });
    classData.value = filteredClass;
    console.log('筛选成功，结果:', classData.value);
  }
  catch (error) {
    console.error('筛选失败:', error);
    ElMessage.error('筛选失败');
  }
}
  
// 查询班级
const handleSearchTable = () => {
  const classSearchFormDataRef = ref(null);
      
  const FormComponent = defineComponent({
    setup() {
      return () => h(ClassSearchForm, {
        ref: classSearchFormDataRef,
      });
    }
  });
  
  ElMessageBox({
    title: '查询班级',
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
          if (!classSearchFormDataRef.value) {
            throw new Error('表单未初始化')
          }
  
          await classSearchFormDataRef.value.validate()
          const formData = classSearchFormDataRef.value.getClassSearchFormData()
              
          console.log('查询:', formData)
          searchClassData(formData)
    
          ElMessage.success('查询班级成功')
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
  
// 处理更新班级操作
const handleChangeClass = (rowData) => {
  const classFormDataRef = ref(null);
  
  const FormComponent = defineComponent({
    setup() {
      return () => h(ClassForm, {
        ref: classFormDataRef,
        initialData: rowData
      });
    }
  });
  
  ElMessageBox({
    title: '编辑班级',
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
          if (!classFormDataRef.value) {
            throw new Error('表单未初始化')
          }
    
          await classFormDataRef.value.validate()
          const formData = classFormDataRef.value.getClassFormData()
          await classApi.updateClass(rowData.id, formData)
    
          ElMessage.success('编辑班级信息成功')
          loadClassData()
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
  
// 删除班级
const handleDeleteClass = (id) => {
  ElMessageBox.confirm('您确定要删除该班级吗？', '删除班级',{
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
  .then(async () => {
    loading.value = true
    try {
      await classApi.deleteClass(id)
      ElMessage.success('删除成功')
      loadClassData();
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
    
// 处理新增班级操作
const handleCreateClass = () => {
  const classFormDataRef = ref(null);
  
  const FormComponent = defineComponent({
    setup() {
      return () => h(ClassForm, {
        ref: classFormDataRef
      });
    }
  });
  
  ElMessageBox({
    title: '新增班级',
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
          if (!classFormDataRef.value) {
            throw new Error('表单未初始化')
          }

          await classFormDataRef.value.validate()
          const formData = classFormDataRef.value.getClassFormData()
          console.log(`xinzeng${formData}`)
          await classApi.createClass(formData)
    
          ElMessage.success('新增班级成功')
          loadClassData()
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
const loadClassData = async () => {
  try {
    loading.value = true
    
    const response = await classApi.getAllClass()
  
    // 对数据进行时间倒序排序
    classData.value = (response.data || response).sort((a, b) => {
      return new Date(b.time) - new Date(a.time)
    })
  
    return classData.value
  }
  catch (error) {
    ElMessage.error('获取班级数据失败: ' + (error.response?.data?.message || error.message))
  } 
  finally {
    loading.value = false
  }
};
    
// 异步加载学员数据
setTimeout(() => {
  loadClassData();
}, 500)
    
// 以下为固定函数
const handleCurrentChange = (val) => {
  currentPage.value = val;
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