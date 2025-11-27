<template>
  <div class="leaves-view">
    <div class="page-header flex justify-between items-center mb-3">
      <div>
        <h2>{{ t('leaveManagement') }}</h2>
        <p class="text-muted">{{ t('requestAndManage') }}</p>
      </div>
      <button @click="showRequestModal = true" class="btn btn-primary">
        + {{ t('requestLeave') }}
      </button>
    </div>

    <div class="card">
      <div class="table-container">
        <table class="table">
          <thead>
            <tr>
              <th>{{ t('employee') }}</th>
              <th>{{ t('leaveType') }}</th>
              <th>{{ t('startDate') }}</th>
              <th>{{ t('endDate') }}</th>
              <th>{{ t('reason') }}</th>
              <th>{{ t('status') }}</th>
              <th v-if="authStore.isManager">{{ t('actions') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="leave in leaves" :key="leave.id">
              <td>{{ leave.full_name }}</td>
              <td>{{ formatLeaveType(leave.leave_type) }}</td>
              <td>{{ formatDate(leave.start_date) }}</td>
              <td>{{ formatDate(leave.end_date) }}</td>
              <td>{{ leave.reason || '-' }}</td>
              <td>
                <span class="badge" :class="`badge-${getStatusColor(leave.status)}`">
                  {{ t(leave.status) }}
                </span>
              </td>
              <td v-if="authStore.isManager && leave.status === 'pending'">
                <div class="flex gap-1">
                  <button @click="updateLeaveStatus(leave.id, 'approved')" class="btn btn-sm btn-primary">
                    {{ t('approve') }}
                  </button>
                  <button @click="updateLeaveStatus(leave.id, 'rejected')" class="btn btn-sm btn-danger">
                    {{ t('reject') }}
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="leaves.length === 0">
              <td :colspan="authStore.isManager ? 7 : 6" class="text-center text-muted">
                {{ t('noLeaveRequests') }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Request Leave Modal -->
    <div v-if="showRequestModal" class="modal" @click.self="closeModal">
      <div class="modal-content card">
        <h3 class="mb-3">{{ t('requestLeave') }}</h3>
        
        <form @submit.prevent="handleSubmit">
          <FormSelect
            v-model="formData.leave_type"
            :label="t('leaveType')"
            :options="leaveTypeOptions"
            required
            id="leave_type"
          />

          <FormInput
            v-model="formData.start_date"
            :label="t('startDate')"
            type="date"
            required
            id="start_date"
          />

          <FormInput
            v-model="formData.end_date"
            :label="t('endDate')"
            type="date"
            required
            id="end_date"
          />

          <div class="form-group">
            <label class="form-label">{{ t('reason') }}</label>
            <textarea
              v-model="formData.reason"
              class="form-textarea"
              :placeholder="t('reason')"
            ></textarea>
          </div>

          <div class="flex gap-2 mt-3">
            <button type="submit" class="btn btn-primary" :disabled="loading">
              {{ loading ? t('submitting') : t('submitRequest') }}
            </button>
            <button type="button" @click="closeModal" class="btn btn-secondary">
              {{ t('cancel') }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useI18n } from '../utils/i18n';
import { useToast } from '../utils/toast';
import api from '../utils/api';
import FormInput from '../components/common/FormInput.vue';
import FormSelect from '../components/common/FormSelect.vue';

const authStore = useAuthStore();
const { t } = useI18n();
const { success, error } = useToast();
const leaves = ref([]);
const showRequestModal = ref(false);
const loading = ref(false);

const formData = ref({
  leave_type: '',
  start_date: '',
  end_date: '',
  reason: ''
});

const leaveTypeOptions = computed(() => [
  { value: 'annual', label: t('annual') },
  { value: 'sick', label: t('sick') },
  { value: 'personal', label: t('personal') },
  { value: 'unpaid', label: t('unpaid') }
]);

const fetchLeaves = async () => {
  try {
    const response = await api.get('/leaves');
    leaves.value = response.data;
  } catch (error) {
    console.error('Error fetching leaves:', error);
  }
};

const handleSubmit = async () => {
  try {
    loading.value = true;
    await api.post('/leaves', formData.value);
    success(t('submitRequest') + ' ' + t('success'));
    closeModal();
    await fetchLeaves();
  } catch (err) {
    console.error('Error submitting leave request:', err);
    error(err.response?.data?.error || t('error'));
  } finally {
    loading.value = false;
  }
};

const updateLeaveStatus = async (id, status) => {
  try {
    await api.put(`/leaves/${id}`, { status });
    success(t(status) + ' ' + t('success'));
    await fetchLeaves();
  } catch (err) {
    console.error('Error updating leave status:', err);
    error(err.response?.data?.error || t('error'));
  }
};

const closeModal = () => {
  showRequestModal.value = false;
  formData.value = {
    leave_type: '',
    start_date: '',
    end_date: '',
    reason: ''
  };
};

const formatDate = (date) => {
  return new Date(date).toLocaleDateString();
};

const formatLeaveType = (type) => {
  return type.charAt(0).toUpperCase() + type.slice(1);
};

const getStatusColor = (status) => {
  const colors = {
    pending: 'warning',
    approved: 'success',
    rejected: 'error'
  };
  return colors[status] || 'info';
};

onMounted(fetchLeaves);
</script>

<style scoped>
.modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  width: 100%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
}
</style>
