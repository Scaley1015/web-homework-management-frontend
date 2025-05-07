import { ElMessage } from 'element-plus'
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import staffApi from '@/api/staff'

// Cookie操作工具函数
const setCookie = (name, value, days = 7) => {
  const expires = new Date(Date.now() + days * 864e5).toUTCString()
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/`
}

const getCookie = (name) => {
  return document.cookie.split('; ').reduce((r, v) => {
    const parts = v.split('=')
    return parts[0] === name ? decodeURIComponent(parts[1]) : r
  }, '')
}

const deleteCookie = (name) => {
  setCookie(name, '', -1)
}

const checkUser = async (credentials) => {
  const allStaff = await staffApi.getAllStaff()
  for (let key in allStaff) {
    if (allStaff[key].username === credentials.username) {
      if (allStaff[key].password === credentials.password) return allStaff[key]
      else {
        ElMessage.error("密码错误")
        return null
      }
    }
  }
  ElMessage.error("用户名不存在")
  return null
}

export const useAuthStore = defineStore('auth', () => {
  const router = useRouter()
  const user = ref(null)
  
  // 初始化时从Cookie读取状态
  const initUserFromCookie = () => {
    const username = getCookie('demo_username')
    const avatar = getCookie('demo_avatar')
    const staffId = getCookie('demo_id')
    if (username) user.value = { 
      username: username,
      avatar: avatar,
      staffId: staffId
    }
  }
  
  // 立即执行初始化
  initUserFromCookie()

  const username = computed(() => user.value?.username || null)
  const avatar = computed(() => user.value?.avatar || null)
  const staffId = computed(() => user.value?.staffId || null)

  const isAuthenticated = computed(() => {
    return !!user.value
  })

  const login = async (credentials) => {
    try {
      const getUser = await checkUser(credentials)
      if (getUser) {
        user.value = {
          username: getUser.username,
          avatar: getUser.avatar,
          staffId: getUser.id
        }
        // 设置Cookie（7天过期）
        setCookie('demo_username', getUser.username)
        setCookie('demo_avatar', getUser.avatar)
        setCookie('demo_id', getUser.id)
        setCookie('demo_logged_in', 'true')

        ElMessage.success("登录成功")
        router.push('/') // 跳转到首页
      }
    } catch (error) {
      console.error('登录错误:', error)
      throw error
    }
  }
  
  const logout = () => {
    user.value = null

    // 清除Cookie
    deleteCookie('demo_username')
    deleteCookie('demo_avatar')
    deleteCookie('demo_id')
    deleteCookie('demo_logged_in')

    router.push('/login') // 跳转到登录页
  }
  
  return {
    user,
    isAuthenticated,
    username,
    avatar,
    staffId,
    login,
    logout
  }
})