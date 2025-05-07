<template>
  <div class="change-password-container">
    <div class="change-password-form">
      <el-form 
        ref="changePasswordFormRef"
        :model="changePasswordForm"
        class="change-password-form-data"
        label-width="auto"
        style="max-width: 600px"
      >
        <el-form-item><p class="change-password-title">培训管理系统</p></el-form-item>
        <el-form-item><p style="font-size: 18px; color:dimgrey; font-weight: bold;">
          修改密码&nbsp;&nbsp;<el-icon><EditPen /></el-icon></p>
        </el-form-item>
        <el-form-item label="原有密码" prop="oldPassword" label-position="right">
          <el-input
            v-model="changePasswordForm.oldPassword"
            type="password"
            placeholder="请输入原有密码"
            required
            :prefix-icon="Lock"
          />
        </el-form-item>
        <el-form-item label="新密码" prop="newPassword" label-position="right">
          <el-input
            v-model="changePasswordForm.newPassword"
            type="password"
            placeholder="请输入新密码"
            required
            :prefix-icon="Lock"
          />
        </el-form-item>
        <el-form-item label="确认新密码" prop="newPasswordAgain" label-position="right" style="display: flex; justify-content: flex-end;">
          <el-input
            v-model="changePasswordForm.newPasswordAgain"
            type="password"
            placeholder="请再次输入新密码"
            required
            :prefix-icon="Lock"
          />
        </el-form-item>
        <el-form-item class="change-password-button">
          <el-button type="primary" @click="onSubmit" :disabled="isLoading">确认</el-button>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          <el-button type="info" @click="onCancel">取消</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>
  
<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
import {
  Lock,
  EditPen
} from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import staffApi from '@/api/staff'
  
const authStore = useAuthStore()
const router = useRouter()
  
const changePasswordForm = ref({
  oldPassword: null,
  newPassword: null,
  newPasswordAgain: null
})
  
const isLoading = ref(false)
const error = ref('')

const onCancel = () => {
  ElMessage.info("已取消修改操作")
  router.push('/')
}

const onSubmit = async () => {
  try {
    isLoading.value = true
    error.value = ''
    
    if (!changePasswordForm.value.newPassword) {
      ElMessage.error("密码不能为空")
    }
    else if (changePasswordForm.value.newPassword != changePasswordForm.value.newPasswordAgain) {
      ElMessage.error("再次输入新密码与第一次输入密码不一致")
    }
    else {
      const currentStaff = await staffApi.getStaffById(authStore.staffId)
      if (currentStaff.password != changePasswordForm.value.oldPassword) {
        ElMessage.error("输入的原有密码错误")
      }
      else {
        const newItem = {
          ...currentStaff,
          password: changePasswordForm.value.newPassword
        }
        await staffApi.updateStaff(authStore.staffId, newItem)
        ElMessage.success("修改密码成功")
        router.push('/')
      }
    }
  } catch (err) {
    error.value = err
    ElMessage.error("修改密码错误" + error.value)
  } finally {
    isLoading.value = false
  }
}
</script>
  
<style scoped>
.change-password-title {
  font-size: 22px;
  margin-top: 30px;
  color: cornflowerblue;
  font-weight: bold;
  font-family: 'Courier New', Courier, monospace;
}
.change-password-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 97.1vh;
  background-image: url("@/assets/login_background_3.jpg");
  background-size: cover;
}

.change-password-form {
  padding: 0px 30px 30px 30px;
  margin-top: 10px;
  background-color: rgba(255, 255, 255, 0.800);
  border-radius: 12px;
  transition: all 0.4s;
  box-shadow: 0 5px 5px 0 grey;
}

.change-password-form:hover {
  background-color: rgba(255, 255, 255, 0.900);
  box-shadow: 0 8px 8px 0 grey;
  transform: translate(0, -3px);
}

.change-password-form-data {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.el-form-item {
  margin-bottom: 20px;
}

.change-password-button {
  margin-top: 50px;
}
</style>