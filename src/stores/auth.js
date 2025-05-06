import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import Cookies from 'js-cookie'

export const useAuthStore = defineStore('auth', () => {
  const router = useRouter()
  
  // 状态
  const user = ref(null)
  const token = ref(Cookies.get('token') || null)
  
  // 计算属性
  const isAuthenticated = computed(() => !!token.value)
  const username = computed(() => user.value?.username || '')
  
  // 设置认证信息
  const setAuth = (userData, authToken) => {
    user.value = userData
    token.value = authToken
    Cookies.set('token', authToken, { expires: 7 }) // 7天过期
    axios.defaults.headers.common['Authorization'] = `Bearer ${authToken}`
  }
  
  // 清除认证信息
  const clearAuth = () => {
    user.value = null
    token.value = null
    Cookies.remove('token')
    delete axios.defaults.headers.common['Authorization']
  }
  
  // 登录方法
  const login = async (credentials) => {
    try {
      const response = await axios.post('/api/auth/login', credentials)
      const { user, token } = response.data
      
      setAuth(user, token)
      router.push('/')
      return true
    } catch (error) {
      clearAuth()
      throw error.response?.data?.message || '登录失败'
    }
  }
  
  // 登出方法
  const logout = () => {
    clearAuth()
    router.push('/login')
  }
  
  // 检查认证状态
  const checkAuth = async () => {
    if (token.value) {
      try {
        const response = await axios.get('/api/auth/me')
        user.value = response.data.user
      } catch (error) {
        clearAuth()
      }
    }
  }
  
  // 初始化检查
  checkAuth()
  
  return {
    user,
    token,
    isAuthenticated,
    username,
    login,
    logout,
    checkAuth
  }
})