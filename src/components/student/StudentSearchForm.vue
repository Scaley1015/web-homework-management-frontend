<template>
  <div class="student-search-form">
    <el-form 
      ref="studentSearchFormRef" 
      :model="studentSearchFormData" 
      :rules="rules"
      label-width="auto"
    >
      <el-form-item label="学员姓名" prop="name" label-position="right">
        <el-input 
          v-model="studentSearchFormData.name"
          placeholder="请输入学员姓名"
          style="display: block;"
        />
      </el-form-item>
      <el-form-item label="学员学号" prop="studentId" label-position="right">
        <el-input 
          v-model="studentSearchFormData.studentId"
          placeholder="请输入学员学号"
          style="display: block;"
        />
      </el-form-item>
      <el-form-item label="最高学历" prop="level" label-position="right">
        <el-select
          v-model="studentSearchFormData.level"
          placeholder="请选择最高学历"
          style="display: block;"
        >
          <el-option
            v-for="item in levelOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="所属班级" prop="className" label-position="right">
        <el-select
          v-model="studentSearchFormData.className"
          placeholder="请选择所属班级"
          style="display: block;"
        >
          <el-option
            v-for="item in classNameOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
    </el-form>
  </div>
</template>
      
<script setup>
import { ref, reactive, defineExpose} from 'vue'
  
// 然后定义数据和规则
const studentSearchFormRef = ref(null)
const studentSearchFormData = reactive({
  name: null,
  studentId: null,
  level: null,
  className: null,
})
  
const levelOptions = ref([
  {
    label: '初中',
    value: 'junior_high_school',
  },
  {
    label: '高中',
    value: 'high_school',
  },
  {
    label: '大专',
    value: 'junior_college',
  },
  {
    label: '本科',
    value: 'undergraduate',
  },
  {
    label: '硕士',
    value: 'master',
  },
  {
    label: '博士',
    value: 'doctor',
  }
])

const classNameOptions = ref([
  {
    label: '班主任',
    value: 'head_teacher',
  }
])
    
const rules = reactive({
  name: [
    { pattern: /^[\da-zA-Z\u4e00-\u9fa5]+$/, message: '只能输入汉字、字母和数字', trigger: 'change' }, 
  ],
  studentId: [
    { pattern: /^[a-zA-Z0-9]+$/,  message: '只能输入字母和数字', trigger: 'change' },
  ]
})
  
defineExpose({
  validate: () => studentSearchFormRef.value?.validate(),
  getStudentSearchFormData: () => ({ ...studentSearchFormData }),
  resetStudentSearchForm: () => studentSearchFormRef.value?.resetFields()
})
</script>
  
<style scoped>
.student-search-form {
  margin: 20px;
}
</style>