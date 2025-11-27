<template>
  <div class="form-group">
    <label v-if="label" :for="id" class="form-label" :class="{ required }">
      {{ label }}
    </label>
    <input
      :id="id"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :required="required"
      :disabled="disabled"
      class="form-input"
      :class="{ error: showError }"
      @input="handleInput"
      @blur="handleBlur"
    />
    <span v-if="showError" class="form-error">{{ errorMessage }}</span>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';

const props = defineProps({
  modelValue: [String, Number],
  label: String,
  type: {
    type: String,
    default: 'text'
  },
  placeholder: String,
  required: Boolean,
  disabled: Boolean,
  errorMessage: {
    type: String,
    default: 'This field is required'
  },
  id: String,
  validateOnMount: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['update:modelValue']);

const touched = ref(props.validateOnMount);
const isDirty = ref(false);

const handleInput = (event) => {
  isDirty.value = true;
  emit('update:modelValue', event.target.value);
};

const handleBlur = () => {
  touched.value = true;
};

const showError = computed(() => {
  // Show error if field has been touched or is dirty, is required, and has no value
  return (touched.value || isDirty.value) && props.required && !props.modelValue;
});

// Watch for external validation triggers
watch(() => props.modelValue, () => {
  if (isDirty.value && !props.modelValue && props.required) {
    touched.value = true;
  }
});
</script>
