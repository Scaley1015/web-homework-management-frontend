import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth.js'
import LoginPage from './views/login/LoginPage.vue'
import HomePage from './views/HomePage.vue'
import ClassManagePage from './views/class_student_manage/ClassManagePage.vue'
import StudentManagePage from './views/class_student_manage/StudentManagePage.vue'
import DepartmentManagePage from './views/system_information_manage/DepartmentManagePage.vue'
import StaffManagePage from './views/system_information_manage/StaffManagePage.vue'
import StaffInformationManagePage from './views/data_statistics_manage/StaffInformationManagePage.vue'
import ChangePasswordPage from './views/login/ChangePasswordPage.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
    meta: { requiresAuth: true } // 需要认证
  },
  {
    path: '/login',
    name: 'login',
    component: LoginPage,
    meta: { guestOnly: true }
  },
  {
    path: '/change-password',
    name: 'change',
    component: ChangePasswordPage,
    meta: { requiresAuth: true, guestOnly: true }
  },
  {
    path: '/class-student/class',
    name: 'class',
    component: ClassManagePage,
    meta: { requiresAuth: true }
  },
  {
    path: '/class-student/student',
    name: 'student',
    component: StudentManagePage,
    meta: { requiresAuth: true } // 需要认证
  },
  {
    path: '/system-information/department',
    name: 'department',
    component: DepartmentManagePage,
    meta: { requiresAuth: true } // 需要认证
  },
  {
    path: '/system-information/staff',
    name: 'staff',
    component: StaffManagePage,
    meta: { requiresAuth: true } // 需要认证
  },
  {
    path: '/data-statistics/staff-information',
    name: 'staff-information',
    component: StaffInformationManagePage,
    meta: { requiresAuth: true } // 需要认证
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return '/login'
  }
})

export default router