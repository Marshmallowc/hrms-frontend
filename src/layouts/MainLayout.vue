<template>
  <div class="main-layout">
    <header class="app-header">
      <div class="header-content">
        <div class="header-left">
          <h1 class="app-title">HRMS Enterprise</h1>
        </div>
        <div class="header-right">
          <button @click="toggleLanguage" class="btn-lang" :title="locale === 'zh' ? '切换到英文' : 'Switch to Chinese'">
            {{ locale === 'zh' ? 'EN' : '中文' }}
          </button>
          <span class="user-info">{{ authStore.user?.fullName || authStore.user?.username }}</span>
          <button @click="handleLogout" class="btn btn-secondary btn-sm">{{ t('logout') }}</button>
        </div>
      </div>
    </header>

    <div class="layout-container">
      <aside class="sidebar">
        <nav class="sidebar-nav">
          <router-link to="/" class="nav-item" exact-active-class="active">
            <span>📊</span> {{ t('dashboard') }}
          </router-link>
          
          <!-- Employees - Only for managers/admins -->
          <router-link 
            v-if="authStore.isManager" 
            to="/employees" 
            class="nav-item" 
            active-class="active"
          >
            <span>👥</span> {{ t('employees') }}
          </router-link>
          
          <router-link to="/leaves" class="nav-item" active-class="active">
            <span>📅</span> {{ authStore.isEmployee ? t('myLeaves') : t('leaves') }}
          </router-link>
          
          <router-link to="/performance" class="nav-item" active-class="active">
            <span>⭐</span> {{ authStore.isEmployee ? t('myPerformance') : t('performance') }}
          </router-link>
          
          <router-link to="/attendance" class="nav-item" active-class="active">
            <span>🕐</span> {{ authStore.isEmployee ? t('myAttendance') : t('attendance') }}
          </router-link>
        </nav>
        
        <!-- User Role Badge -->
        <div class="role-badge">
          <span class="badge" :class="`badge-${getRoleBadgeColor()}`">
            {{ t(authStore.user?.role) }}
          </span>
        </div>
      </aside>

      <main class="main-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { useI18n } from '../utils/i18n';

const router = useRouter();
const authStore = useAuthStore();
const { t, locale, setLocale } = useI18n();

const handleLogout = () => {
  authStore.logout();
  router.push('/login');
};

const toggleLanguage = () => {
  setLocale(locale.value === 'zh' ? 'en' : 'zh');
};

const formatRole = (role) => {
  if (!role) return '';
  return role.charAt(0).toUpperCase() + role.slice(1);
};

const getRoleBadgeColor = () => {
  const role = authStore.user?.role;
  if (role === 'admin') return 'error';
  if (role === 'manager') return 'warning';
  return 'info';
};
</script>

<style scoped>
.main-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  background: var(--color-bg-primary);
  border-bottom: 1px solid var(--color-border);
  padding: 0 var(--spacing-xl);
  height: 64px;
  display: flex;
  align-items: center;
}

.header-content {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.app-title {
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--color-primary);
}

.header-right {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.user-info {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  font-weight: 500;
}

.layout-container {
  display: flex;
  flex: 1;
}

.sidebar {
  width: 240px;
  background: var(--color-bg-primary);
  border-right: 1px solid var(--color-border);
  padding: var(--spacing-lg);
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.nav-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: 0.75rem var(--spacing-md);
  border-radius: var(--radius-md);
  color: var(--color-text-secondary);
  text-decoration: none;
  font-size: var(--font-size-sm);
  font-weight: 500;
  transition: all var(--transition-base);
}

.nav-item:hover {
  background: var(--color-bg-tertiary);
  color: var(--color-text-primary);
}

.nav-item.active {
  background: var(--color-primary);
  color: white;
}

.nav-item span {
  font-size: 1.25rem;
}

.main-content {
  flex: 1;
  padding: var(--spacing-xl);
  overflow-y: auto;
}

.role-badge {
  margin-top: auto;
  padding-top: var(--spacing-lg);
  text-align: center;
}

.btn-lang {
  padding: 0.375rem 0.75rem;
  font-size: var(--font-size-sm);
  font-weight: 600;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg-primary);
  color: var(--color-primary);
  cursor: pointer;
  transition: all var(--transition-base);
}

.btn-lang:hover {
  background: var(--color-primary);
  color: white;
  border-color: var(--color-primary);
}
</style>
