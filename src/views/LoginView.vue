<template>
  <div class="auth-container">
    <div class="auth-card card">
      <div class="auth-header">
        <h1>HRMS Enterprise</h1>
        <p class="text-muted">Sign in to your account</p>
      </div>

      <form @submit.prevent="handleLogin" class="auth-form">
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
          placeholder="Enter your password"
          required
          id="password"
        />

        <div v-if="error" class="error-message">
          {{ error }}
        </div>

        <button type="submit" class="btn btn-primary w-full" :disabled="loading">
          {{ loading ? 'Signing in...' : 'Sign In' }}
        </button>
      </form>

      <div class="auth-footer">
        <p class="text-sm text-muted">
          Don't have an account?
          <router-link to="/register" class="link">Register here</router-link>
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

const router = useRouter();
const authStore = useAuthStore();

const formData = ref({
  email: '',
  password: ''
});

const loading = ref(false);
const error = ref('');

const handleLogin = async () => {
  error.value = '';
  loading.value = true;

  const result = await authStore.login(formData.value.email, formData.value.password);

  loading.value = false;

  if (result.success) {
    router.push('/');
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
