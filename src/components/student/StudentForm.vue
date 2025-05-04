<template>
  <div class="student-form">
    <el-form 
      ref="studentFormRef" 
      :model="studentFormData" 
      :rules="rules"
      label-width="auto"
      style="max-width: 800px"
    >
      <el-form-item label="学员姓名" prop="name" label-position="right">
        <el-input 
          v-model="studentFormData.name"
          placeholder="学员姓名"
          style="display: block;"
        />
      </el-form-item>
      <el-form-item label="学员学号" prop="student_id" label-position="right">
        <el-input 
          v-model="studentFormData.student_id"
          placeholder="学员学号"
          style="display: block;"
        />
      </el-form-item>
      <el-form-item label="学员姓别" prop="gender" label-position="right">
        <el-select
          v-model="studentFormData.gender"
          placeholder="选择性别"
          style="display: block;"
        >
          <el-option
            v-for="item in genderOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="手机号码" prop="phone_number" label-position="right">
        <el-input 
          v-model="studentFormData.phone_number"
          placeholder="手机号码"
          style="display: block;"
        />
      </el-form-item>
      <el-form-item label="最高学历" prop="level" label-position="right">
        <el-select
          v-model="studentFormData.level"
          placeholder="选择最高学历"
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
      <el-form-item label="所属班级" prop="class" label-position="right">
        <el-select
          v-model="studentFormData.class"
          placeholder="选择所属班级"
          style="display: block;"
        >
          <el-option
            v-for="item in classOptions"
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
import { ref, reactive, defineExpose, defineProps, nextTick} from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const props = defineProps({
  initialData: {
    type: Object,
    default: () => ({})
  }
})
  
// 然后定义数据和规则
const studentFormRef = ref(null)
const studentFormData = reactive({})

const initFormData = () => {
  Object.assign(studentFormData, {
    id: null,
    name: '',
    student_id: '',
    gender: '',
    phone_number: '',
    level: null,
    class: null,
    punish_times: 0,
    punish_points: 0,
  })
}
  
const genderOptions = ref([
  {
    label: '男',
    value: 'male'
  },
  {
    label: '女',
    value: 'female'
  }
])
  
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
  
const classOptions = ref([
  {
    label: '班主任',
    value: 'head_teacher',
  }
])
  
// const studentIdValidator= (rule, value, callback) => {
  
// }

const rules = reactive({
  name: [
    { required: true, message: '请输入学员姓名', trigger: 'blur' },
    { min: 2, max: 10, message: '姓名长度需在2-10', trigger: 'change'},
    { pattern: /^[\da-zA-Z\u4e00-\u9fa5]+$/, message: '只能输入汉字、字母和数字', trigger: 'change' }, 
  ],
  student_id: [
    { required: true, message: '请输入学号', trigger: 'blur' },
    { min: 10, max: 10, message: '学号长度为10', trigger: 'change'},
    { pattern: /^[a-zA-Z0-9]+$/,  message: '只能输入字母和数字', trigger: 'change' },
    // { validator: studentIdValidator, message: '当前学号已存在，请重新输入', trigger: 'blur'},
  ],
  gender: [{ required: true, message: '请选择性别', trigger: 'blur' }],
  phone_number: [
    { required: true, message: '请输入手机号码', trigger: 'blur' },
    { min: 11, max: 11, message: '手机号码非法', trigger: 'change'},
    { pattern: /^\d*$/,  message: '手机号码非法', trigger: 'change' },
  ],
  class: [
    { required: true, message: '请选择所属班级', trigger: 'change' }
  ],
})

nextTick(() => {
  initFormData()
  if (props.initialData) {
    Object.assign(studentFormData, props.initialData)
  }
})

defineExpose({
  validate: () => studentFormRef.value?.validate(),
  getStudentFormData: () => {
    const mStudentFormData = new FormData()
    Object.keys(studentFormData).forEach(key => {
      if (studentFormData[key] !== null) {
        mStudentFormData.append(key, studentFormData[key])
      }
    })
    return mStudentFormData
  },
  resetStudentForm: () => studentFormRef.value?.resetFields()
})
</script>
    
<style scoped>
.student-form {
  margin: 20px;
}
</style>