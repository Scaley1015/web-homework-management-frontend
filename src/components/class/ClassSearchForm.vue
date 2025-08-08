<template>
  <div class="class-search-form">
    <el-form 
      ref="classSearchFormRef" 
      :model="classSearchFormData" 
      :rules="rules"
      label-width="auto"
    >
      <el-form-item label="班级名称" prop="name" label-position="right">
        <el-input 
          v-model="classSearchFormData.name"
          placeholder="请输入班级名称"
          style="display: block;"
        />
      </el-form-item>
      <el-form-item label="结课时间起始日期" prop="begin" label-position="right">
        <el-date-picker
          v-model="classSearchFormData.begin"
          type="date"
          placeholder="请选择起始日期"
          format="YYYY/MM/DD"
          value-format="YYYY-MM-DD"
          style="display: block;"
        />
      </el-form-item>
      <el-form-item label="结课时间终止日期" prop="end" label-position="right">
        <el-date-picker
          v-model="classSearchFormData.end"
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
const classSearchFormRef = ref(null)
const classSearchFormData = reactive({
  name: null,
  begin: null,
  end: null,
})
  
const rules = reactive({
  name: [
    { pattern: /^[\da-zA-Z\u4e00-\u9fa5]+$/,  message: '只能输入汉字、字母和数字', trigger: 'change' },
  ],
  begin: [{ type: 'date', trigger: 'change' }],
  end: [{ type: 'date', trigger: 'change' }]
})

defineExpose({
  validate: () => classSearchFormRef.value?.validate(),
  getClassSearchFormData: () => ({ ...classSearchFormData }),
  resetClassSearchForm: () => classSearchFormRef.value?.resetFields()
})
</script>
    
<style scoped>
.class-search-form {
  margin: 20px;
}
</style>