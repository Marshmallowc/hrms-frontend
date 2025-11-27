<template>
  <RouterView />
  <ToastNotification />
</template>

<script setup>
import { RouterView } from 'vue-router'
import ToastNotification from './components/common/ToastNotification.vue'
// Main app component - router handles all views
</script>

<style>
#app {
  min-height: 100vh;
}
</style>
