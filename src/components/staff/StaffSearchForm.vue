<template>
  <div class="staff-search-form">
    <el-form 
      ref="staffSearchFormRef" 
      :model="staffSearchFormData" 
      :rules="rules"
      label-width="auto"
    >
      <el-form-item label="员工姓名" prop="name" label-position="right">
        <el-input 
          v-model="staffSearchFormData.name"
          placeholder="请输入员工姓名"
          style="display: block;"
        />
      </el-form-item>
      <el-form-item label="员工姓别" prop="gender" label-position="right">
        <el-select
          v-model="staffSearchFormData.gender"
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
      <el-form-item label="入职日期起始日期" prop="begin" label-position="right">
        <el-date-picker
          v-model="staffSearchFormData.begin"
          type="date"
          placeholder="请选择起始日期"
          format="YYYY/MM/DD"
          value-format="YYYY-MM-DD"
          style="display: block;"
        />
      </el-form-item>
      <el-form-item label="入职日期终止日期" prop="end" label-position="right">
        <el-date-picker
          v-model="staffSearchFormData.end"
          type="date"
          placeholder="请选择终止日期"
          format="YYYY/MM/DD"
          value-format="YYYY-MM-DD"
          style="display: block;"
        />
      </el-form-item>
    </el-form>
  </div>
</template>
    
<script setup>
import { ref, reactive, defineExpose} from 'vue'

// 然后定义数据和规则
const staffSearchFormRef = ref(null)
const staffSearchFormData = reactive({
  name: null,
  gender: null,
  begin: null,
  end: null,
})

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
  
const rules = reactive({
  name: [
    { pattern: /^[\u4e00-\u9fa5]+$/,  message: '只能输入汉字', trigger: 'change' },
  ],
  begin: [{ type: 'date', trigger: 'change' }],
  end: [{ type: 'date', trigger: 'change' }]
})

defineExpose({
  validate: () => staffSearchFormRef.value?.validate(),
  getStaffSearchFormData: () => ({ ...staffSearchFormData }),
  resetStaffSearchForm: () => staffSearchFormRef.value?.resetFields()
})
</script>
    
<style scoped>
.staff-search-form {
  margin: 20px;
}
</style>