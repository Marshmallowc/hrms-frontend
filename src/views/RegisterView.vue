<template>
  <div class="auth-container">
    <div class="auth-card card">
      <div class="auth-header">
        <h1>HRMS Enterprise</h1>
        <p class="text-muted">Create your account</p>
      </div>

      <form @submit.prevent="handleRegister" class="auth-form">
        <FormInput
          v-model="formData.username"
          label="Username"
          type="text"
          placeholder="Choose a username"
          required
          id="username"
        />

        <FormInput
          v-model="formData.email"
          label="Email"
          type="email"
          placeholder="Enter your email"
          required
          id="email"
        />

        <FormInput
          v-model="formData.password"
          label="Password"
          type="password"
          placeholder="Choose a password"
          required
          id="password"
        />

        <FormInput
          v-model="formData.confirmPassword"
          label="Confirm Password"
          type="password"
          placeholder="Confirm your password"
          required
          id="confirmPassword"
        />

        <FormInput
          v-model="formData.full_name"
          label="Full Name (Optional)"
          type="text"
          placeholder="Enter your full name"
          id="full_name"
        />

        <FormInput
          v-model="formData.department"
          label="Department (Optional)"
          type="text"
          placeholder="e.g., Engineering, HR, Sales"
          id="department"
        />

        <FormInput
          v-model="formData.position"
          label="Position (Optional)"
          type="text"
          placeholder="e.g., Software Engineer, Manager"
          id="position"
        />

        <FormSelect
          v-model="formData.role"
          label="Role"
          :options="roleOptions"
          required
          id="role"
        />

        <div v-if="error" class="error-message">
          {{ error }}
        </div>

        <div v-if="success" class="success-message">
          Registration successful! Redirecting to login...
        </div>

        <button type="submit" class="btn btn-primary w-full" :disabled="loading">
          {{ loading ? 'Creating account...' : 'Register' }}
        </button>
      </form>

      <div class="auth-footer">
        <p class="text-sm text-muted">
          Already have an account?
          <router-link to="/login" class="link">Sign in here</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import FormInput from '../components/common/FormInput.vue';
import FormSelect from '../components/common/FormSelect.vue';

const router = useRouter();
const authStore = useAuthStore();

const formData = ref({
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
  full_name: '',
  department: '',
  position: '',
  role: ''
});

const roleOptions = [
  { value: 'employee', label: 'Employee' },
  { value: 'manager', label: 'Manager' },
  { value: 'admin', label: 'Administrator' }
];

const loading = ref(false);
const error = ref('');
const success = ref(false);

const handleRegister = async () => {
  error.value = '';
  success.value = false;

  // Validate passwords match
  if (formData.value.password !== formData.value.confirmPassword) {
    error.value = 'Passwords do not match';
    return;
  }

  loading.value = true;

  const result = await authStore.register({
    username: formData.value.username,
    email: formData.value.email,
    password: formData.value.password,
    full_name: formData.value.full_name,
    department: formData.value.department,
    position: formData.value.position,
    role: formData.value.role
  });

  loading.value = false;

  if (result.success) {
    success.value = true;
    setTimeout(() => {
      router.push('/login');
    }, 1500);
  } else {
    error.value = result.error;
  }
};
</script>

<style scoped>
.auth-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-lg);
}

.auth-card {
  width: 100%;
  max-width: 420px;
}

.auth-header {
  text-align: center;
  margin-bottom: var(--spacing-xl);
}

.auth-header h1 {
  color: var(--color-primary);
  margin-bottom: var(--spacing-sm);
}

.auth-form {
  margin-bottom: var(--spacing-lg);
}

.error-message {
  padding: var(--spacing-md);
  background: #fee2e2;
  color: #991b1b;
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  margin-bottom: var(--spacing-md);
}

.success-message {
  padding: var(--spacing-md);
  background: #d1fae5;
  color: #065f46;
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  margin-bottom: var(--spacing-md);
}

.auth-footer {
  text-align: center;
  padding-top: var(--spacing-lg);
  border-top: 1px solid var(--color-border);
}

.link {
  color: var(--color-primary);
  text-decoration: none;
  font-weight: 500;
}

.link:hover {
  text-decoration: underline;
}
</style>
