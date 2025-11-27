<template>
  <div class="form-group">
    <label v-if="label" :for="id" class="form-label" :class="{ required }">
      {{ label }}
    </label>
    <select
      :id="id"
      :value="modelValue"
      :required="required"
      :disabled="disabled"
      class="form-select"
      :class="{ error: showError }"
      @change="handleChange"
      @blur="handleBlur"
    >
      <option value="" disabled>{{ placeholder || 'Select an option' }}</option>
      <option
        v-for="option in options"
        :key="option.value"
        :value="option.value"
      >
        {{ option.label }}
      </option>
    </select>
    <span v-if="showError" class="form-error">{{ errorMessage }}</span>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
  modelValue: [String, Number],
  label: String,
  options: {
    type: Array,
    required: true
  },
  placeholder: String,
  required: Boolean,
  disabled: Boolean,
  errorMessage: {
    type: String,
    default: 'Please select an option'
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

const handleChange = (event) => {
  isDirty.value = true;
  emit('update:modelValue', event.target.value);
};

const handleBlur = () => {
  touched.value = true;
};

const showError = computed(() => {
  return (touched.value || isDirty.value) && props.required && !props.modelValue;
});
</script>
