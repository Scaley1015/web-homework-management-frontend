<template>
  <div class="class-form">
    <el-form 
      ref="classFormRef" 
      :model="classFormData" 
      :rules="rules"
      label-width="auto"
      style="max-width: 800px"
    >
      <el-form-item label="班级名称" prop="name" label-position="right">
        <el-input 
          v-model="classFormData.name"
          placeholder="请输入班级名称"
          style="display: block;"
        />
      </el-form-item>
      <el-form-item label="班级教室" prop="location" label-position="right">
        <el-input 
          v-model="classFormData.location"
          placeholder="请输入班级教室"
          style="display: block;"
        />
      </el-form-item>
      <el-form-item label="开课时间" prop="beginDate" label-position="right">
        <el-date-picker
          v-model="classFormData.beginDate"
          type="date"
          placeholder="请选择开课时间"
          format="YYYY/MM/DD"
          value-format="YYYY-MM-DD"
          style="display: block;"
        />
      </el-form-item>
      <el-form-item label="结课时间" prop="endDate" label-position="right">
        <el-date-picker
          v-model="classFormData.endDate"
          type="date"
          placeholder="请选择结课时间"
          format="YYYY/MM/DD"
          value-format="YYYY-MM-DD"
          style="display: block;"
        />
      </el-form-item>
      <el-form-item label="班主任" prop="headTeacher" label-position="right">
        <el-select
          v-model="classFormData.headTeacher"
          placeholder="请选择班主任"
          style="display: block;"
        >
          <el-option
            v-for="item in headTeacherOptions"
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
import staffApi from '@/api/staff.js'
import classApi from '@/api/class_name.js'

const props = defineProps({
  initialData: {
    type: Object,
    default: () => ({})
  }
})

// 然后定义数据和规则
const classFormRef = ref(null)
const classFormData = reactive({})

const initFormData = () => {
  Object.assign(classFormData, {
    id: null,
    name: '',
    location: null,
    beginDate: '',
    endDate: '',
    headTeacher: '',
  })
}

const headTeacherOptions = ref([])
const allClass = ref([])

const fetchHeadTeacherOptions = async () => {
  try {
    const staffs = await staffApi.getAllStaff();
    
    const headTeacherOptions = staffs.map(hete => ({
      label: hete.name, 
      value: hete.name,
    }));
    
    return headTeacherOptions;
  } catch (error) {
    console.error('获取员工选项失败:', error);
    return [];
  }
}

const nameValidator= (rule, value, callback) => {
  const exists = allClass.value.some(classes => classes.name === value);
  if (props.initialData.name != value && exists) {
    callback(new Error('当前班级名称已存在，请重新输入'));
  } else {
    callback();
  }
}

const rules = reactive({
  name: [
    { required: true, message: '请输入班级名称', trigger: 'blur' },
    { min: 4, max: 30, message: '班级名称长度需在4-30', trigger: 'change'},
    { pattern: /^[\da-zA-Z\u4e00-\u9fa5]+$/, message: '只能输入汉字、字母和数字', trigger: 'change' },
    { validator: nameValidator, trigger: 'blur'},
  ],
  location: [
    { min: 1, max: 20, message: '班级教室长度需在1-20', trigger: 'change'},
    { pattern: /^[\da-zA-Z\u4e00-\u9fa5]+$/,  message: '只能输入汉字、字母和数字', trigger: 'change' },
  ],
  beginDate: [
    { required: true, message: '请选择开课时间', trigger: 'change' },
    { type: 'date', trigger: 'change' }
  ],
  endDate: [
    { required: true, message: '请选择结课时间', trigger: 'change' },
    { type: 'date', trigger: 'change' }
  ],
  headTeacher: [
    { required: true, message: '请选择班主任', trigger: 'blur' }
  ]
})

nextTick(() => {
  initFormData()
  if (props.initialData) {
    Object.assign(classFormData, props.initialData)
  }
})

defineExpose({
  validate: () => classFormRef.value?.validate(),
  getClassFormData: () => {
    const mClassFormData = new FormData()
    Object.keys(classFormData).forEach(key => {
      if (classFormData[key] !== null) {
        mClassFormData.append(key, classFormData[key])
      }
    })
    return mClassFormData
  },
  resetClassForm: () => classFormRef.value?.resetFields()
})

onMounted(async () => {
  headTeacherOptions.value = await fetchHeadTeacherOptions()
  allClass.value = await classApi.getAllClass()
})
</script>
  
<style scoped>
.class-form {
  margin: 20px;
}

.avatar-uploader {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  width: 150px;
  height: 150px;
  display: flex;
  align-items: center;
  justify-content: center;
}
  
.avatar-uploader:hover {
  border-color: var(--el-color-primary);
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
}
  
.avatar {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.upload-tips {
  margin: 10px;
  color: var(--el-text-color-secondary);
  font-size: 12px;
  line-height: 1.5;
}
</style>