<template>
  <div class="performance-view">
    <div class="page-header flex justify-between items-center mb-3">
      <div>
        <h2>{{ t('performanceReviews') }}</h2>
        <p class="text-muted">{{ isEmployee ? t('viewYourPerformance') : t('manageEmployeePerformance') }}</p>
      </div>
      <button 
        v-if="authStore.isManager" 
        @click="showAddModal = true" 
        class="btn btn-primary"
      >
        + {{ t('addReview') }}
      </button>
    </div>

    <div class="card">
      <div class="table-container">
        <table class="table">
          <thead>
            <tr>
              <th v-if="!isEmployee">{{ t('employee') }}</th>
              <th>{{ t('period') }}</th>
              <th>{{ t('rating') }}</th>
              <th>{{ t('reviewer') }}</th>
              <th>{{ t('date') }}</th>
              <th>{{ t('actions') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="review in reviews" :key="review.id">
              <td v-if="!isEmployee">{{ review.employee_name }}</td>
              <td>{{ review.period }}</td>
              <td>
                <div class="rating-display">
                  <span v-for="i in 5" :key="i" class="star" :class="{ filled: i <= review.rating }">
                    ⭐
                  </span>
                  <span class="rating-number">{{ review.rating }}/5</span>
                </div>
              </td>
              <td>{{ review.reviewer_name }}</td>
              <td>{{ formatDate(review.created_at) }}</td>
              <td>
                <button @click="viewReview(review)" class="btn btn-sm btn-secondary">
                  {{ t('viewDetails') }}
                </button>
              </td>
            </tr>
            <tr v-if="reviews.length === 0">
              <td :colspan="isEmployee ? 5 : 6" class="text-center text-muted">
                {{ t('noPerformanceReviews') }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Add Review Modal -->
    <div v-if="showAddModal" class="modal" @click.self="closeModal">
      <div class="modal-content card">
        <h3 class="mb-3">{{ t('addPerformanceReview') }}</h3>
        
        <form @submit.prevent="handleSubmit">
          <FormSelect
            v-model="formData.employee_id"
            :label="t('employee')"
            :options="employeeOptions"
            required
            id="employee_id"
          />

          <FormInput
            v-model="formData.period"
            :label="t('reviewPeriod')"
            placeholder="e.g., Q1 2024, Jan-Mar 2024"
            required
            id="period"
          />

          <div class="form-group">
            <label class="form-label required">{{ t('rating') }} (1-5)</label>
            <div class="rating-input">
              <button
                v-for="i in 5"
                :key="i"
                type="button"
                class="star-btn"
                :class="{ active: formData.rating >= i }"
                @click="formData.rating = i"
              >
                ⭐
              </button>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">{{ t('goals') }}</label>
            <textarea
              v-model="formData.goals"
              class="form-textarea"
              :placeholder="t('goals')"
            ></textarea>
          </div>

          <div class="form-group">
            <label class="form-label">{{ t('feedback') }}</label>
            <textarea
              v-model="formData.feedback"
              class="form-textarea"
              :placeholder="t('feedback')"
            ></textarea>
          </div>

          <div class="flex gap-2 mt-3">
            <button type="submit" class="btn btn-primary" :disabled="loading">
              {{ loading ? t('saving') : t('saveReview') }}
            </button>
            <button type="button" @click="closeModal" class="btn btn-secondary">
              {{ t('cancel') }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- View Review Modal -->
    <div v-if="viewingReview" class="modal" @click.self="viewingReview = null">
      <div class="modal-content card">
        <h3 class="mb-3">{{ t('performanceReviewDetails') }}</h3>
        
        <div class="review-details">
          <div class="detail-row">
            <strong>{{ t('employee') }}:</strong>
            <span>{{ viewingReview.employee_name }}</span>
          </div>
          <div class="detail-row">
            <strong>{{ t('period') }}:</strong>
            <span>{{ viewingReview.period }}</span>
          </div>
          <div class="detail-row">
            <strong>{{ t('rating') }}:</strong>
            <span>{{ viewingReview.rating }}/5</span>
          </div>
          <div class="detail-row">
            <strong>{{ t('reviewer') }}:</strong>
            <span>{{ viewingReview.reviewer_name }}</span>
          </div>
          <div class="detail-row">
            <strong>{{ t('date') }}:</strong>
            <span>{{ formatDate(viewingReview.created_at) }}</span>
          </div>
          <div v-if="viewingReview.goals" class="detail-section">
            <strong>{{ t('goals') }}:</strong>
            <p>{{ viewingReview.goals }}</p>
          </div>
          <div v-if="viewingReview.feedback" class="detail-section">
            <strong>{{ t('feedback') }}:</strong>
            <p>{{ viewingReview.feedback }}</p>
          </div>
        </div>

        <button @click="viewingReview = null" class="btn btn-secondary mt-3">
          {{ t('close') }}
        </button>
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
const reviews = ref([]);
const employees = ref([]);
const showAddModal = ref(false);
const viewingReview = ref(null);
const loading = ref(false);

const isEmployee = computed(() => authStore.user?.role === 'employee');

const formData = ref({
  employee_id: '',
  period: '',
  rating: 0,
  goals: '',
  feedback: ''
});

const employeeOptions = computed(() => {
  return employees.value.map(emp => ({
    value: emp.id,
    label: `${emp.full_name} - ${emp.department}`
  }));
});

const fetchReviews = async () => {
  try {
    const response = await api.get('/performance');
    reviews.value = response.data;
  } catch (error) {
    console.error('Error fetching reviews:', error);
  }
};

const fetchEmployees = async () => {
  if (authStore.isManager) {
    try {
      const response = await api.get('/employees');
      employees.value = response.data;
    } catch (error) {
      console.error('Error fetching employees:', error);
    }
  }
};

const handleSubmit = async () => {
  if (formData.value.rating === 0) {
    error(t('selectRating')); // Assuming 'selectRating' is a translation key for "Please select a rating"
    return;
  }
  try {
    loading.value = true;
    await api.post('/performance', formData.value);
    success(t('saveReview') + ' ' + t('success'));
    closeModal(); // Use existing closeModal function
    await fetchReviews();
  } catch (err) {
    console.error('Error creating review:', err);
    error(err.response?.data?.error || t('error'));
  } finally {
    loading.value = false;
  }
};

const viewReview = (review) => {
  viewingReview.value = review;
};

const closeModal = () => {
  showAddModal.value = false;
  formData.value = {
    employee_id: '',
    period: '',
    rating: 0,
    goals: '',
    feedback: ''
  };
};

const formatDate = (date) => {
  return new Date(date).toLocaleDateString();
};

onMounted(() => {
  fetchReviews();
  fetchEmployees();
});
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
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
}

.rating-display {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.star {
  font-size: 1rem;
  opacity: 0.3;
}

.star.filled {
  opacity: 1;
}

.rating-number {
  margin-left: 0.5rem;
  font-weight: 600;
  color: var(--color-primary);
}

.rating-input {
  display: flex;
  gap: 0.5rem;
}

.star-btn {
  background: none;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  opacity: 0.3;
  transition: all var(--transition-base);
  padding: 0.25rem;
}

.star-btn:hover,
.star-btn.active {
  opacity: 1;
  transform: scale(1.1);
}

.review-details {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.detail-row {
  display: flex;
  justify-content: space-between;
  padding: var(--spacing-sm) 0;
  border-bottom: 1px solid var(--color-border-light);
}

.detail-section {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.detail-section p {
  color: var(--color-text-secondary);
  line-height: 1.6;
}
</style>
