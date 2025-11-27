<template>
  <div class="employees-view">
    <div class="page-header flex justify-between items-center mb-3">
      <div>
        <h2>{{ t('employeeManagement') }}</h2>
        <p class="text-muted">{{ t('manageEmployeeRecords') }}</p>
      </div>
      <button 
        v-if="authStore.isManager" 
        @click="showAddModal = true" 
        class="btn btn-primary"
      >
        + {{ t('addEmployee') }}
      </button>
    </div>

    <div class="card">
      <div class="table-container">
        <table class="table">
          <thead>
            <tr>
              <th>{{ t('name') }}</th>
              <th>{{ t('department') }}</th>
              <th>{{ t('position') }}</th>
              <th>{{ t('hireDate') }}</th>
              <th>{{ t('status') }}</th>
              <th v-if="authStore.isManager">{{ t('actions') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="employee in employees" :key="employee.id">
              <td>{{ employee.full_name }}</td>
              <td>{{ employee.department }}</td>
              <td>{{ employee.position }}</td>
              <td>{{ formatDate(employee.hire_date) }}</td>
              <td>
                <span class="badge" :class="`badge-${getStatusColor(employee.status)}`">
                  {{ t(employee.status) }}
                </span>
              </td>
              <td v-if="authStore.isManager">
                <button @click="editEmployee(employee)" class="btn btn-sm btn-secondary">
                  {{ t('edit') }}
                </button>
              </td>
            </tr>
            <tr v-if="employees.length === 0">
              <td :colspan="authStore.isManager ? 6 : 5" class="text-center text-muted">
                {{ t('noEmployeesFound') }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Add/Edit Modal -->
    <div v-if="showAddModal" class="modal" @click.self="closeModal">
      <div class="modal-content card">
        <h3 class="mb-3">{{ isEditing ? t('editEmployee') : t('addEmployee') }}</h3>
        
        <form @submit.prevent="handleSubmit">
          <FormInput
            v-model="formData.full_name"
            :label="t('fullName')"
            required
            id="full_name"
          />

          <FormSelect
            v-model="formData.department"
            :label="t('department')"
            :options="departmentOptions"
            required
            id="department"
          />

          <FormInput
            v-model="formData.position"
            :label="t('position')"
            required
            id="position"
          />

          <FormInput
            v-model="formData.hire_date"
            :label="t('hireDate')"
            type="date"
            required
            id="hire_date"
          />

          <FormInput
            v-model="formData.salary"
            :label="t('salary')"
            type="number"
            id="salary"
          />

          <FormSelect
            v-model="formData.status"
            :label="t('status')"
            :options="statusOptions"
            required
            id="status"
          />
          <div class="flex gap-2 mt-3">
            <button type="submit" class="btn btn-primary" :disabled="loading">
              {{ loading ? t('saving') : t('save') }}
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
const { t, locale } = useI18n();
const { success, error } = useToast();
const employees = ref([]);
const showAddModal = ref(false);
const editingEmployee = ref(null);
const loading = ref(false);

const formData = ref({
  full_name: '',
  department: '',
  position: '',
  hire_date: '',
  salary: '',
  status: 'active'
});

const departmentOptions = [
  { value: 'Engineering', label: 'Engineering' },
  { value: 'Sales', label: 'Sales' },
  { value: 'Marketing', label: 'Marketing' },
  { value: 'HR', label: 'Human Resources' },
  { value: 'Finance', label: 'Finance' }
];

const statusOptions = computed(() => [
  { value: 'active', label: t('active') },
  { value: 'inactive', label: t('inactive') }
]);

const isEditing = computed(() => !!editingEmployee.value);

const fetchEmployees = async () => {
  try {
    const response = await api.get('/employees');
    employees.value = response.data;
  } catch (error) {
    console.error('Error fetching employees:', error);
  }
};

const handleSubmit = async () => {
  try {
    loading.value = true;
    if (editingEmployee.value) {
      await api.put(`/employees/${editingEmployee.value.id}`, formData.value);
      success(t('edit') + ' ' + t('employee') + ' ' + t('success'));
    } else {
      await api.post('/employees', formData.value);
      success(t('add') + ' ' + t('employee') + ' ' + t('success'));
    }
    closeModal();
    await fetchEmployees();
  } catch (err) {
    console.error('Error saving employee:', err);
    error(err.response?.data?.error || t('error'));
  } finally {
    loading.value = false;
  }
};

const editEmployee = (employee) => {
  editingEmployee.value = employee;
  formData.value = { ...employee };
  showAddModal.value = true;
};

const closeModal = () => {
  showAddModal.value = false;
  editingEmployee.value = null;
  formData.value = {
    full_name: '',
    department: '',
    position: '',
    hire_date: '',
    salary: ''
  };
};

const formatDate = (date) => {
  return new Date(date).toLocaleDateString();
};

const getStatusColor = (status) => {
  return status === 'active' ? 'success' : 'error';
};

onMounted(fetchEmployees);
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
