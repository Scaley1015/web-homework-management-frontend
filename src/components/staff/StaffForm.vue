<template>
  <div class="staff-form">
    <el-form 
      ref="staffFormRef" 
      :model="staffFormData" 
      :rules="rules"
      label-width="auto"
      style="max-width: 800px"
    >
      <el-form-item label="用户名" prop="username" label-position="right">
        <el-input 
          v-model="staffFormData.username"
          placeholder="请输入用户名"
          style="display: block;"
        />
      </el-form-item>
      <el-form-item label="员工姓名" prop="name" label-position="right">
        <el-input 
          v-model="staffFormData.name"
          placeholder="请输入员工姓名"
          style="display: block;"
        />
      </el-form-item>
      <el-form-item label="员工姓别" prop="gender" label-position="right">
        <el-select
          v-model="staffFormData.gender"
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
      <el-form-item label="员工头像" prop="avatar" label-position="right">
        <el-upload
          class="avatar-uploader"
          :show-file-list="false"
          :auto-upload="false"
          :before-upload="beforeAvatarUpload"
          :limit="1"
          :on-exceed="handleAvatarExceed"
          :on-change="handleAvatarChange"
          accept=".jpg,.jpeg,.png"
          style="height: 90px; width: 90px;"
        >
          <img v-if="staffFormData.avatar" :src="staffFormData.avatar" class="avatar">
          <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
        </el-upload>
        <div class="upload-tips">
          <p>支持格式: PNG/JPG/JPEG</p>
          <p>大小限制: ≤2MB</p>
          <p>建议尺寸: 200×200 或 300×300</p>
        </div>
      </el-form-item>
      <el-form-item label="员工职位" prop="profession" label-position="right">
        <el-select
          v-model="staffFormData.profession"
          placeholder="请选择职位"
          style="display: block;"
        >
          <el-option
            v-for="item in professionOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="入职日期" prop="date" label-position="right">
        <el-date-picker
          v-model="staffFormData.date"
          type="date"
          placeholder="请选择入职日期"
          format="YYYY/MM/DD"
          value-format="YYYY-MM-DD"
          style="display: block;"
        />
      </el-form-item>
      <el-form-item label="员工部门" prop="depart" label-position="right">
        <el-select
          v-model="staffFormData.depart"
          placeholder="请选择部门"
          style="display: block;"
        >
          <el-option
            v-for="item in departOptions"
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
import { Plus } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import departmentApi from '@/api/department.js'
import staffApi from '@/api/staff.js'

const props = defineProps({
  initialData: {
    type: Object,
    default: () => ({})
  }
})

const beforeAvatarUpload = (file) => {
  const isImage = ['image/jpg', 'image/jpeg', 'image/png'].includes(file.type)
  const isLt2M = file.size / 1024 / 1024 < 2

  if (!isImage) {
    ElMessage.error('只能上传 JPG/JPEG/PNG 格式的图片!')
    return false
  }
  if (!isLt2M) {
    ElMessage.error('图片大小不能超过 2MB!')
    return false
  }
  return true
}

const handleAvatarChange = async (file) => {
  try {
    const response = await staffApi.uploadAvatar(file.raw);
    staffFormData.value.avatar = response.url;
    ElMessage.success('头像上传成功');
  } catch (error) {
    ElMessage.error(error.message);
  }
};

const handleAvatarExceed = (files, fileList) => {
  fileList.splice(0, fileList.length);
  fileList.push(files[0]);
  
  ElMessage.warning('只能上传一个头像，新文件将替换当前文件');
};

// 然后定义数据和规则
const staffFormRef = ref(null)
const staffFormData = reactive({})

const initFormData = () => {
  Object.assign(staffFormData, {
    id: null,
    username: '',
    password: '123456',
    avatar: null,
    name: '',
    gender: '',
    profession: null,
    date: null,
    depart: null,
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

const professionOptions = ref([
  {
    label: '班主任',
    value: 'head_teacher',
  },
  {
    label: '讲师',
    value: 'lecturer',
  },
  {
    label: '学工主管',
    value: 'student_supervisor',
  },
  {
    label: '教研主管',
    value: 'teaching_research_supervisor',
  }
])

const departOptions = ref([])
const allStaff = ref([])

const fetchDepartOptions = async () => {
  try {
    const departments = await departmentApi.getAllDepartment();
    
    const departOptions = departments.map(dept => ({
      label: dept.name, 
      value: dept.name,
    }));
    
    return departOptions;
  } catch (error) {
    console.error('获取部门选项失败:', error);
    return [];
  }
}

const usernameValidator= (rule, value, callback) => {
  const exists = allStaff.value.some(staff => staff.username === value);
  if (props.initialData.username != value && exists) {
    callback(new Error('当前用户名已存在，请重新输入'));
  } else {
    callback();
  }
}

const rules = reactive({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 2, max: 20, message: '用户名长度需在2-20', trigger: 'change'},
    { pattern: /^[a-zA-Z0-9]+$/, message: '只能输入字母和数字', trigger: 'change' },
    { validator: usernameValidator, trigger: 'blur'},
  ],
  name: [
    { required: true, message: '请输入员工姓名', trigger: 'blur' },
    { min: 2, max: 10, message: '姓名长度需在2-10', trigger: 'change'},
    { pattern: /^[\u4e00-\u9fa5]+$/,  message: '只能输入汉字', trigger: 'change' },
  ],
  gender: [{ required: true, message: '请选择性别', trigger: 'blur' }],
  avatar: [
    { required: false, trigger: 'change' }
  ],
  date: [{ type: 'date', trigger: 'change' }]
})

nextTick(() => {
  initFormData()
  if (props.initialData) {
    Object.assign(staffFormData, props.initialData)
  }
})

defineExpose({
  validate: () => staffFormRef.value?.validate(),
  getStaffFormData: () => {
    const mStaffFormData = new FormData()
    Object.keys(staffFormData).forEach(key => {
      if (staffFormData[key] !== null) {
        mStaffFormData.append(key, staffFormData[key])
      }
    })
    return mStaffFormData
  },
  resetStaffForm: () => staffFormRef.value?.resetFields()
})

onMounted(async () => {
  departOptions.value = await fetchDepartOptions()
  allStaff.value = await staffApi.getAllStaff()
})
</script>
  
<style scoped>
.staff-form {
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