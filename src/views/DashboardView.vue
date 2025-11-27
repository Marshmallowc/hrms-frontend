<template>
  <div class="dashboard">
    <div class="page-header">
      <h2>{{ t('dashboard') }}</h2>
      <p class="text-muted">{{ t('welcomeBack') }}, {{ authStore.user?.fullName || authStore.user?.username }}!</p>
    </div>

    <div v-if="loading" class="text-center text-muted">{{ t('loading') }}</div>

    <!-- Employee Dashboard -->
    <div v-else-if="isEmployee && stats" class="stats-grid">
      <div class="stat-card card">
        <div class="stat-icon">📅</div>
        <div class="stat-content">
          <h3 class="stat-value">{{ stats.leaves?.pending || 0 }}</h3>
          <p class="stat-label">{{ t('pendingLeaveRequests') }}</p>
        </div>
      </div>

      <div class="stat-card card">
        <div class="stat-icon">✅</div>
        <div class="stat-content">
          <h3 class="stat-value">{{ stats.leaves?.approved || 0 }}</h3>
          <p class="stat-label">{{ t('approvedLeaves') }}</p>
        </div>
      </div>

      <div class="stat-card card">
        <div class="stat-icon">⭐</div>
        <div class="stat-content">
          <h3 class="stat-value">{{ stats.performance?.avgRating || 'N/A' }}</h3>
          <p class="stat-label">{{ t('avgPerformanceRating') }}</p>
        </div>
      </div>

      <div class="stat-card card">
        <div class="stat-icon">🕐</div>
        <div class="stat-content">
          <h3 class="stat-value">{{ stats.attendance?.daysWorked || 0 }}</h3>
          <p class="stat-label">{{ t('daysWorkedThisMonth') }}</p>
        </div>
      </div>
    </div>

    <!-- Manager/Admin Dashboard -->
    <div v-else-if="isManager && stats" class="stats-grid">
      <div class="stat-card card">
        <div class="stat-icon">👥</div>
        <div class="stat-content">
          <h3 class="stat-value">{{ stats.employees?.total || 0 }}</h3>
          <p class="stat-label">{{ t('totalEmployees') }}</p>
        </div>
      </div>

      <div class="stat-card card">
        <div class="stat-icon">📅</div>
        <div class="stat-content">
          <h3 class="stat-value">{{ stats.leaves?.pending || 0 }}</h3>
          <p class="stat-label">{{ t('pendingLeaveRequests') }}</p>
        </div>
      </div>

      <div class="stat-card card">
        <div class="stat-icon">⭐</div>
        <div class="stat-content">
          <h3 class="stat-value">{{ stats.performance?.avgRating || 'N/A' }}</h3>
          <p class="stat-label">{{ t('avgPerformanceRating') }}</p>
        </div>
      </div>

      <div class="stat-card card">
        <div class="stat-icon">🕐</div>
        <div class="stat-content">
          <h3 class="stat-value">{{ stats.attendance?.attendanceRate || 0 }}%</h3>
          <p class="stat-label">{{ t('todayAttendanceRate') }}</p>
        </div>
      </div>
    </div>

    <div v-if="!loading" class="quick-actions">
      <h3 class="mb-2">{{ t('quickActions') }}</h3>
      <div class="actions-grid">
        <router-link v-if="isManager" to="/employees" class="action-card card">
          <span class="action-icon">👥</span>
          <span class="action-label">{{ t('manageEmployees') }}</span>
        </router-link>

        <router-link to="/leaves" class="action-card card">
          <span class="action-icon">📅</span>
          <span class="action-label">{{ isEmployee ? t('myLeaves') : t('leaveRequests') }}</span>
        </router-link>

        <router-link to="/performance" class="action-card card">
          <span class="action-icon">⭐</span>
          <span class="action-label">{{ isEmployee ? t('myPerformance') : t('performanceReviews') }}</span>
        </router-link>

        <router-link to="/attendance" class="action-card card">
          <span class="action-icon">🕐</span>
          <span class="action-label">{{ isEmployee ? t('myAttendance') : t('attendanceTracking') }}</span>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useI18n } from '../utils/i18n';
import api from '../utils/api';

const authStore = useAuthStore();
const { t } = useI18n();

const stats = ref(null);
const loading = ref(true);

const isEmployee = computed(() => authStore.user?.role === 'employee');
const isManager = computed(() => authStore.user?.role === 'manager' || authStore.user?.role === 'admin');

onMounted(async () => {
  try {
    const response = await api.get('/stats');
    stats.value = response.data;
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-2xl);
}

.stat-card {
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
  padding: var(--spacing-xl);
}

.stat-icon {
  font-size: 3rem;
}

.stat-content {
  flex: 1;
}

.stat-value {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  color: var(--color-primary);
  margin: 0;
}

.stat-label {
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  margin: var(--spacing-xs) 0 0;
}

.quick-actions {
  margin-top: var(--spacing-2xl);
}

.actions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-md);
}

.action-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-xl);
  text-decoration: none;
  color: var(--color-text-primary);
  transition: all var(--transition-base);
}

.action-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
  border-color: var(--color-primary);
}

.action-icon {
  font-size: 2.5rem;
}

.action-label {
  font-weight: 600;
  text-align: center;
}
</style>
