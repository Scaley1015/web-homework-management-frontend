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
          placeholder="请输入学员姓名"
          style="display: block;"
        />
      </el-form-item>
      <el-form-item label="学员学号" prop="studentId" label-position="right">
        <el-input 
          v-model="studentFormData.studentId"
          placeholder="请输入学员学号"
          style="display: block;"
        />
      </el-form-item>
      <el-form-item label="学员姓别" prop="gender" label-position="right">
        <el-select
          v-model="studentFormData.gender"
          placeholder="请选择性别"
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
      <el-form-item label="手机号码" prop="phoneNumber" label-position="right">
        <el-input 
          v-model="studentFormData.phoneNumber"
          placeholder="请输入手机号码"
          style="display: block;"
        />
      </el-form-item>
      <el-form-item label="最高学历" prop="level" label-position="right">
        <el-select
          v-model="studentFormData.level"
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
          v-model="studentFormData.className"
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
import { ref, reactive, defineExpose, defineProps, nextTick, onMounted} from 'vue'
import classApi from '@/api/class_name.js'
import studentApi from '@/api/student.js'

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
    studentId: '',
    gender: '',
    phoneNumber: '',
    level: null,
    className: null,
    punishTimes: 0,
    punishPoints: 0,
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
  
const classNameOptions = ref([])
const allStudent = ref([])

const fetchClassNameOptions = async () => {
  try {
    const classes = await classApi.getAllClass();
    
    const classNameOptions = classes.map(clna => ({
      label: clna.name, 
      value: clna.name,
    }));
    
    return classNameOptions;
  } catch (error) {
    console.error('获取班级选项失败:', error);
    return [];
  }
}
  
const studentIdValidator= (rule, value, callback) => {
  const exists = allStudent.value.some(student => student.studentId === value);
  if (props.initialData.studentId != value && exists) {
    callback(new Error('当前学号已存在，请重新输入'));
  } else {
    callback();
  }
}

const phoneNumberValidator= (rule, value, callback) => {
  const exists = allStudent.value.some(student => student.phoneNumber === value);
  console.log("11111", props.initialData.phoneNumber);
  
  if (props.initialData.phoneNumber != value && exists) {
    callback(new Error('当前手机号码已存在，请重新输入'));
  } else {
    callback();
  }
}

const rules = reactive({
  name: [
    { required: true, message: '请输入学员姓名', trigger: 'blur' },
    { min: 2, max: 10, message: '姓名长度需在2-10', trigger: 'change'},
    { pattern: /^[\da-zA-Z\u4e00-\u9fa5]+$/, message: '只能输入汉字、字母和数字', trigger: 'change' }, 
  ],
  studentId: [
    { required: true, message: '请输入学号', trigger: 'blur' },
    { min: 10, max: 10, message: '学号长度为10', trigger: 'change'},
    { pattern: /^[a-zA-Z0-9]+$/,  message: '只能输入字母和数字', trigger: 'change' },
    { validator: studentIdValidator, trigger: 'blur'},
  ],
  gender: [{ required: true, message: '请选择性别', trigger: 'blur' }],
  phoneNumber: [
    { required: true, message: '请输入手机号码', trigger: 'blur' },
    { min: 11, max: 11, message: '手机号码非法', trigger: 'change'},
    { pattern: /^\d*$/,  message: '手机号码非法', trigger: 'change' },
    { validator: phoneNumberValidator, trigger: 'blur'},
  ],
  className: [
    { required: true, message: '请选择所属班级', trigger: 'blur' }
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

onMounted(async () => {
  classNameOptions.value = await fetchClassNameOptions()
  allStudent.value = await studentApi.getAllStudent()
})
</script>
    
<style scoped>
.student-form {
  margin: 20px;
}
</style>