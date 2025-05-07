<template>
  <div class="login-container">
    <div class="login-form">
      <el-form 
        ref="loginFormRef"
        :model="loginForm"
        class="login-form-data"
        label-width="auto"
        style="max-width: 600px"
      >
        <el-form-item><p class="login-title">培训管理系统</p></el-form-item>
        <el-form-item><p style="font-size: 18px; color:dimgrey; font-weight: bold;">
          用户登录&nbsp;&nbsp;<el-icon><Promotion /></el-icon></p>
        </el-form-item>
        <el-form-item label="用户名" prop="username" label-position="right">
          <el-input
            v-model="loginForm.username"
            type="text"
            placeholder="请输入用户名"
            required
            :prefix-icon="User"
          />
        </el-form-item>
        <el-form-item label="密码" prop="password" label-position="right" style="display: flex; justify-content: flex-end;">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            required
            :prefix-icon="Lock"
          />
        </el-form-item>
        <el-form-item class="login-button">
          <el-button type="primary" @click="onSubmit" :disabled="isLoading">登录</el-button>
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
  User,
  Lock,
  Promotion
} from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const authStore = useAuthStore()
const router = useRouter()

const loginForm = ref({
  username: null,
  password: null
})

const isLoading = ref(false)
const error = ref('')

const onSubmit = async () => {
  try {
    isLoading.value = true
    error.value = ''
    await authStore.login(loginForm.value)
    router.push('/')
  } catch (err) {
    error.value = err
    ElMessage.error("登录错误" + error.value)
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.login-title {
  font-size: 22px;
  margin-top: 40px;
  color: cornflowerblue;
  font-weight: bold;
  font-family: 'Courier New', Courier, monospace;
}
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 97.1vh;
  background-image: url("@/assets/login_background_3.jpg");
  background-size: cover;
}

.login-form {
  padding: 0px 30px 60px 30px;
  margin-top: 13px;
  background-color: rgba(255, 255, 255, 0.800);
  border-radius: 12px;
  transition: all 0.4s;
  box-shadow: 0 5px 5px 0 grey;
}

.login-form:hover {
  background-color: rgba(255, 255, 255, 0.900);
  box-shadow: 0 8px 8px 0 grey;
  transform: translate(0, -3px);
}

.login-form-data {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.el-form-item {
  margin-bottom: 30px;
}

.login-button {
  margin-top: 50px;
}
</style>