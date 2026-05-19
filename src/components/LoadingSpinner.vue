<template>
  <div class="spinner-wrap" :style="{ minHeight }">
    <div class="spinner">
      <span class="spinner-ring"></span>
    </div>
    <p v-if="label" class="spinner-label">{{ label }}</p>
  </div>
</template>

<script setup>
defineProps({
  label: {
    type: String,
    default: 'Đang phân tích...',
  },
  minHeight: {
    type: String,
    default: '120px',
  },
})
</script>

<style scoped>
.spinner-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
}

.spinner {
  width: 44px;
  height: 44px;
  position: relative;
}

.spinner-ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-primary);
  animation: spin 0.75s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.spinner-label {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  font-weight: 500;
}
</style>
