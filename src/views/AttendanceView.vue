<template>
  <div class="attendance-view">
    <div class="page-header flex justify-between items-center mb-3">
      <div>
        <h2>{{ t('attendanceTracking') }}</h2>
        <p class="text-muted">{{ isEmployee ? t('trackYourAttendance') : t('monitorEmployeeAttendance') }}</p>
      </div>
      <div v-if="isEmployee" class="flex gap-2">
        <button 
          v-if="todayStatus?.canClockIn" 
          @click="clockIn" 
          class="btn btn-primary"
          :disabled="loading"
        >
          🕐 {{ t('clockIn') }}
        </button>
        <button 
          v-if="todayStatus?.canClockOut" 
          @click="clockOut" 
          class="btn btn-success"
          :disabled="loading"
        >
          🕐 {{ t('clockOut') }}
        </button>
        <div v-if="todayStatus?.record" class="clock-status">
          <span class="text-sm text-muted">
            In: {{ todayStatus.record.clock_in }} 
            <span v-if="todayStatus.record.clock_out">| Out: {{ todayStatus.record.clock_out }}</span>
          </span>
        </div>
      </div>
    </div>

    <!-- Today's Summary (Employee) -->
    <div v-if="isEmployee && todayStatus?.record" class="card mb-3">
      <h3 class="mb-2">{{ t('todayAttendance') }}</h3>
      <div class="today-summary">
        <div class="summary-item">
          <span class="label">{{ t('clockInTime') }}:</span>
          <span class="value">{{ todayStatus.record.clock_in }}</span>
        </div>
        <div class="summary-item">
          <span class="label">{{ t('clockOutTime') }}:</span>
          <span class="value">{{ todayStatus.record.clock_out || t('notYet') }}</span>
        </div>
        <div class="summary-item">
          <span class="label">{{ t('totalHours') }}:</span>
          <span class="value">{{ todayStatus.record.total_hours || '-' }}</span>
        </div>
        <div class="summary-item">
          <span class="label">{{ t('status') }}:</span>
          <span class="badge" :class="`badge-${getStatusColor(todayStatus.record.status)}`">
            {{ t(todayStatus.record.status) }}
          </span>
        </div>
      </div>
    </div>

    <!-- Attendance Records Table -->
    <div class="card">
      <div class="table-container">
        <table class="table">
          <thead>
            <tr>
              <th v-if="!isEmployee">{{ t('employee') }}</th>
              <th>{{ t('date') }}</th>
              <th>{{ t('clockInTime') }}</th>
              <th>{{ t('clockOutTime') }}</th>
              <th>{{ t('totalHours') }}</th>
              <th>{{ t('status') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="record in records" :key="record.id">
              <td v-if="!isEmployee">{{ record.full_name }}</td>
              <td>{{ formatDate(record.date) }}</td>
              <td>{{ record.clock_in || '-' }}</td>
              <td>{{ record.clock_out || '-' }}</td>
              <td>{{ record.total_hours ? `${record.total_hours}h` : '-' }}</td>
              <td>
                <span class="badge" :class="`badge-${getStatusColor(record.status)}`">
                  {{ t(record.status) }}
                </span>
              </td>
            </tr>
            <tr v-if="records.length === 0">
              <td :colspan="isEmployee ? 5 : 6" class="text-center text-muted">
                {{ t('noAttendanceRecords') }}
              </td>
            </tr>
          </tbody>
        </table>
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
const records = ref([]);
const todayStatus = ref(null);
const loading = ref(false);

const isEmployee = computed(() => authStore.user?.role === 'employee');

const fetchRecords = async () => {
  try {
    const response = await api.get('/attendance');
    records.value = response.data;
  } catch (error) {
    console.error('Error fetching attendance records:', error);
  }
};

const fetchTodayStatus = async () => {
  if (isEmployee.value) {
    try {
      const response = await api.get('/attendance/today');
      todayStatus.value = response.data;
    } catch (error) {
      console.error('Error fetching today status:', error);
    }
  }
};

const clockIn = async () => {
  loading.value = true;
  try {
    await api.post('/attendance/clock-in');
    await fetchTodayStatus();
    await fetchRecords();
    alert('Clocked in successfully!');
  } catch (error) {
    console.error('Error clocking in:', error);
    alert(error.response?.data?.error || 'Failed to clock in');
  }
  loading.value = false;
};

const clockOut = async () => {
  loading.value = true;
  try {
    const response = await api.post('/attendance/clock-out');
    await fetchTodayStatus();
    await fetchRecords();
    alert(`Clocked out successfully! Total hours: ${response.data.totalHours}h`);
  } catch (error) {
    console.error('Error clocking out:', error);
    alert(error.response?.data?.error || 'Failed to clock out');
  }
  loading.value = false;
};

const formatDate = (date) => {
  return new Date(date).toLocaleDateString();
};

const getStatusColor = (status) => {
  const colors = {
    present: 'success',
    late: 'warning',
    absent: 'error',
    'half-day': 'info'
  };
  return colors[status] || 'info';
};

onMounted(() => {
  fetchRecords();
  fetchTodayStatus();
});
</script>

<style scoped>
.clock-status {
  display: flex;
  align-items: center;
  padding: 0.5rem 1rem;
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-md);
}

.today-summary {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-lg);
}

.summary-item {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.summary-item .label {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  font-weight: 500;
}

.summary-item .value {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--color-primary);
}

.btn-success {
  background: var(--color-success);
  color: white;
}

.btn-success:hover:not(:disabled) {
  background: #059669;
}
</style>
