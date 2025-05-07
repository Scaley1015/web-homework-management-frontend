<template>
  <div v-if="auth.isAuthenticated">
    欢迎, {{ auth.username }}!
  </div>
</template>
  
<script setup>
import { useAuthStore } from '@/stores/auth.js'
const auth = useAuthStore()
</script>
  