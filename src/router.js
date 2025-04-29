import { createRouter, createWebHistory } from 'vue-router'
import HomePage from './views/HomePage.vue'
import ClassManagePage from './views/class_student_manage/ClassManagePage.vue'
import StudentManagePage from './views/class_student_manage/StudentManagePage.vue'
import DepartmentManagePage from './views/system_information_manage/DepartmentManagePage.vue'
import StaffManagePage from './views/system_information_manage/StaffManagePage.vue'
import StaffInformationManagePage from './views/data_statistics_manage/StaffInformationManagePage.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage
  },
  {
    path: '/class-student/class',
    name: 'class',
    component: ClassManagePage
  },
  {
    path: '/class-student/student',
    name: 'student',
    component: StudentManagePage
  },
  {
    path: '/system-information/department',
    name: 'department',
    component: DepartmentManagePage
  },
  {
    path: '/system-information/staff',
    name: 'staff',
    component: StaffManagePage
  },
  {
    path: '/data-statistics/staff-information',
    name: 'staff-information',
    component: StaffInformationManagePage
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router